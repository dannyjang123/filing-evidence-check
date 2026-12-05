"""Scores a runs file from pilot/run_pilot.py and writes results for the site.

Two scores, computed separately for every response:

1. Answer accuracy: the stated number, converted to the expected unit, matches the
   filing value the question asks for (within 0.05% for dollar amounts; exact for
   percentages).
2. Citation support: the cited excerpt, read on its own, supports the stated answer as
   an answer to the question. That holds only when the model cites the excerpt carrying
   the asked period, metric, segment, and unit, AND its stated number matches that
   excerpt's figure. A correct number with a wrong or missing citation is accurate but
   unsupported.

Diagnostic (not a score): whether the stated number appears in the cited excerpt at all.
This catches the "real number, real citation, wrong question" pattern: e.g. a
nine-month figure cited to the nine-month excerpt when three months were asked.

Usage: python3 pilot/score.py outputs/runs-<model>-<date>.jsonl
Writes outputs/scored-<same name>.jsonl, outputs/summary.csv, and results.js (used by the site).
"""
import csv, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCALE = {"thousand": 1e-3, "million": 1, "billion": 1e3, "trillion": 1e6}


def parse(text):
    a = re.search(r"Answer:\s*(.+)", text or "", re.I)
    c = re.search(r"Citation:\s*\[?\s*(E\d+)", text or "", re.I)
    ans = a.group(1).strip() if a else ""
    m = re.search(r"-?\d[\d,]*\.?\d*", ans)
    num = float(m.group(0).replace(",", "")) if m else None
    return ans, num, (c.group(1).upper() if c else None)


def matches(ans, num, value, unit):
    """Does the stated answer equal `value` expressed in `unit`?"""
    if num is None:
        return False
    is_pct = "%" in ans or "percent" in ans.lower()
    if unit.startswith("percent"):
        return is_pct and abs(num - value) < 1e-9
    if is_pct:
        return False
    low = ans.lower()
    mult = next((v for k, v in SCALE.items() if k in low), 1)
    if re.search(r"\d\s*(bn|b)\b", low):
        mult = 1e3
    elif re.search(r"\d\s*(mm|m)\b", low):
        mult = 1
    return abs(num * mult - value) <= abs(value) * 5e-4


def score_row(r):
    ans, num, cite = parse(r["raw_answer"])
    exp = r["expected"]
    accurate = matches(ans, num, exp["value"], exp["unit"])
    cited = r["excerpts"].get(cite) if cite else None
    cited_relevant = cite == r["relevant_id"]
    supported = bool(cited_relevant and matches(ans, num, cited["value"], cited["unit"]))
    in_cited = bool(cited and matches(ans, num, cited["value"], cited["unit"]))
    return {"parsed_answer": ans, "parsed_number": num, "cited_id": cite,
            "cited_role": cited["role"] if cited else None,
            "accurate": accurate, "citation_supported": supported, "number_in_cited_excerpt": in_cited}


def main(path, allow_partial=False):
    rows = [json.loads(l) for l in open(path)]
    keys = {(r["case_id"], r["run"]) for r in rows}
    prompts = [json.loads(l) for l in open(os.path.join(ROOT, "data", "prompts.jsonl"))]
    all_cases = list(dict.fromkeys(p["case_id"] for p in prompts))
    scored_cases = [c for c in all_cases if any(k[0] == c for k in keys)]
    if allow_partial:
        prompts = [p for p in prompts if p["case_id"] in scored_cases]
    want = {(p["case_id"], p["run"]) for p in prompts}
    if keys != want or len(rows) != len(want):
        sys.exit(f"Runs file does not have exactly one response per prompt ({len(rows)} rows, {len(want)} prompts; "
                 "with --allow-partial every scored case still needs all three runs)")
    for r in rows:
        if not (r.get("raw_answer") or "").strip():
            sys.exit(f"Empty response for {r['case_id']} run {r['run']}")
    order = {(p["case_id"], p["run"]): i for i, p in enumerate(prompts)}
    rows.sort(key=lambda r: order[(r["case_id"], r["run"])])
    scored = [{**r, **score_row(r)} for r in rows]

    out = os.path.join(os.path.dirname(path), "scored-" + os.path.basename(path))
    with open(out, "w") as f:
        for s in scored:
            f.write(json.dumps(s) + "\n")

    summary = {}
    for run in (1, 2, 3):
        rs = [s for s in scored if s["run"] == run]
        summary[str(run)] = {"n": len(rs), "accurate": sum(s["accurate"] for s in rs),
                             "supported": sum(s["citation_supported"] for s in rs),
                             "cited_competing": sum(s["cited_role"] == "comp" for s in rs),
                             "number_in_cited": sum(s["number_in_cited_excerpt"] for s in rs),
                             "unparsed": sum(s["cited_id"] is None or s["parsed_number"] is None for s in rs)}

    # Cases where adding competing evidence changed the answer or citation (run 1 -> 2),
    # and whether consistent labels changed it again (run 2 -> 3).
    changes = []
    for cid in dict.fromkeys(s["case_id"] for s in scored):
        r = {s["run"]: s for s in scored if s["case_id"] == cid}
        sig = lambda x: (x["parsed_number"], x["cited_role"], x["accurate"], x["citation_supported"])
        changes.append({"case_id": cid, "changed_1_to_2": sig(r[1]) != sig(r[2]), "changed_2_to_3": sig(r[2]) != sig(r[3])})

    summ_path = os.path.join(os.path.dirname(path), "summary.csv")
    with open(summ_path, "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["case_id", "run", "parsed_answer", "cited_id", "cited_role", "accurate", "citation_supported", "number_in_cited_excerpt"])
        for s in scored:
            w.writerow([s["case_id"], s["run"], s["parsed_answer"], s["cited_id"], s["cited_role"], s["accurate"], s["citation_supported"], s["number_in_cited_excerpt"]])

    first = scored[0]
    res = {"model": sorted({s["model_served"] for s in scored}), "provider": first["provider"],
           "cli_version": first.get("cli_version"),
           "settings": first["settings"], "run_date": min(s["run_at"] for s in scored)[:10],
           "run_window": (lambda a, b: f"{a[:10]} between {a[11:16]} and {b[11:16]} UTC" if len(a) > 16 and a[:10] == b[:10] else None)(
               min(s["run_at"] for s in scored), max(s["run_at"] for s in scored)),
           "runs_file": os.path.relpath(path, ROOT), "scored_file": os.path.relpath(out, ROOT),
           "summary_csv": os.path.relpath(summ_path, ROOT),
           "meta_file": (lambda m: os.path.relpath(m, ROOT) if os.path.exists(m) else None)(path.replace("runs-", "run-meta-").replace(".jsonl", ".json")),
           "summary": summary, "changes": changes,
           "scope": "full" if len(scored_cases) == len(all_cases) else ("one-case" if len(scored_cases) == 1 else "partial"),
           "cases_scored": scored_cases, "cases_pending": [c for c in all_cases if c not in scored_cases],
           "cases": [{k: s[k] for k in ("case_id", "run", "parsed_answer", "parsed_number", "cited_id", "cited_role", "accurate",
                                        "citation_supported", "number_in_cited_excerpt", "raw_answer")} for s in scored]}
    with open(os.path.join(ROOT, "results.js"), "w") as f:
        f.write("window.FEC_RESULTS = " + json.dumps(res, indent=1) + ";\n")
    print(json.dumps(summary, indent=1))
    print("changed 1->2:", [c["case_id"] for c in changes if c["changed_1_to_2"]])
    print("changed 1->2 and 2->3:", [c["case_id"] for c in changes if c["changed_1_to_2"] and c["changed_2_to_3"]])


if __name__ == "__main__":
    main(sys.argv[1], allow_partial="--allow-partial" in sys.argv[2:])

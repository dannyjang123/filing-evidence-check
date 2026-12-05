"""Scores a runs file from pilot/run_pilot.py and writes results for the site.

Answer accuracy: the stated number, converted to the expected unit, matches the
expected value (within 0.05% for dollar amounts; exact for percentages).
Citation support: the cited excerpt, read alone, contains the expected value for the
period, metric, segment, and unit the question asks about. By construction only the
relevant excerpt does, so support = the model cited the relevant excerpt ID.
The two scores are independent: a correct number can cite the wrong excerpt, and a
wrong number can cite the right one.

Usage: python3 pilot/score.py outputs/runs-<model>-<date>.jsonl
Writes outputs/scored-<same name>.jsonl and results.js (loaded by the site).
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCALE = {"thousand": 1e-3, "million": 1, "billion": 1e3, "trillion": 1e6}


def parse(text):
    a = re.search(r"Answer:\s*(.+)", text or "", re.I)
    c = re.search(r"Citation:\s*\[?(E\d+)\]?", text or "", re.I)
    ans = a.group(1).strip() if a else ""
    m = re.search(r"-?\d[\d,]*\.?\d*", ans)
    num = float(m.group(0).replace(",", "")) if m else None
    return ans, num, (c.group(1).upper() if c else None)


def accurate(ans, num, exp):
    if num is None:
        return False
    if exp["unit"].startswith("percent"):
        return abs(num - exp["value"]) < 1e-9 and ("%" in ans or "percent" in ans.lower())
    low = ans.lower()
    mult = next((v for k, v in SCALE.items() if k in low), 1)
    if re.search(r"\d\s*[bB]\b", ans):
        mult = 1e3
    val = num * mult
    return abs(val - exp["value"]) <= abs(exp["value"]) * 5e-4


def main(path):
    rows = [json.loads(l) for l in open(path)]
    scored = []
    for r in rows:
        ans, num, cite = parse(r["raw_answer"])
        acc = bool(accurate(ans, num, r["expected"]))
        sup = cite == r["relevant_id"]
        scored.append({**r, "parsed_answer": ans, "parsed_number": num, "cited_id": cite,
                       "accurate": acc, "citation_supported": sup})
    out = os.path.join(os.path.dirname(path), "scored-" + os.path.basename(path))
    with open(out, "w") as f:
        for s in scored:
            f.write(json.dumps(s) + "\n")
    summary = {}
    for run in (1, 2, 3):
        rs = [s for s in scored if s["run"] == run]
        summary[run] = {"n": len(rs), "accurate": sum(s["accurate"] for s in rs),
                        "supported": sum(s["citation_supported"] for s in rs),
                        "both": sum(s["accurate"] and s["citation_supported"] for s in rs)}
    first = scored[0] if scored else {}
    res = {"model": first.get("model_served"), "provider": first.get("provider"),
           "settings": first.get("settings"), "run_date": (first.get("run_at") or "")[:10],
           "runs_file": os.path.relpath(path, ROOT), "scored_file": os.path.relpath(out, ROOT),
           "summary": summary,
           "cases": [{k: s[k] for k in ("case_id", "run", "parsed_answer", "cited_id", "accurate",
                                        "citation_supported", "raw_answer")} for s in scored]}
    with open(os.path.join(ROOT, "results.js"), "w") as f:
        f.write("window.FEC_RESULTS = " + json.dumps(res, indent=1) + ";\n")
    print(json.dumps(summary, indent=1))


if __name__ == "__main__":
    main(sys.argv[1])

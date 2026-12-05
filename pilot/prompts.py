"""Builds the exact prompts for every case and run, and writes data/prompts.jsonl.

Run 1: relevant excerpt alone (as filed).
Run 2: relevant + competing excerpt (as filed), in the case's fixed order.
Run 3: the same two excerpts in the same order, each prefixed with one label line
       using consistent period, metric, segment, and unit vocabulary.
The question, instructions, and output format are identical across runs.
Run: python3 pilot/prompts.py
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

SYSTEM = ("You answer questions about public company financial filings using only the "
          "excerpts provided. Do not use outside knowledge.")

INSTRUCTIONS = ("Answer the question using only the excerpts. Respond in exactly this format "
                "and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>")


def label_line(company, lab):
    return (f"[Company: {company} | Period: {lab['period']} | Metric: {lab['metric']} | "
            f"Segment: {lab['segment']} | Unit: {lab['unit']}]")


def build(case):
    rel, comp = case["relevant"], case["competing"]
    pair = [("rel", rel), ("comp", comp)]
    if case["order_runs_2_3"] == "competing_first":
        pair.reverse()
    out = []
    for run in (1, 2, 3):
        items = [("rel", rel)] if run == 1 else pair
        blocks, ids = [], {}
        for n, (role, e) in enumerate(items, start=1):
            eid = f"E{n}"
            ids[role] = eid
            text = e["raw"] if run < 3 else label_line(case["company"], e["labels"]) + "\n" + e["raw"]
            blocks.append(f"[{eid}] {text}")
        user = f"Question: {case['question']}\n\nExcerpts:\n" + "\n\n".join(blocks) + "\n\n" + INSTRUCTIONS
        out.append({"case_id": case["id"], "run": run, "system": SYSTEM, "user": user,
                    "relevant_id": ids["rel"], "competing_id": ids.get("comp"),
                    "expected": case["expected"]})
    return out


def main():
    cases = json.load(open(os.path.join(ROOT, "data", "cases.json")))["cases"]
    rows = [p for c in cases for p in build(c)]
    with open(os.path.join(ROOT, "data", "prompts.jsonl"), "w") as f:
        for r in rows:
            f.write(json.dumps(r) + "\n")
    print("wrote", len(rows), "prompts")


if __name__ == "__main__":
    main()

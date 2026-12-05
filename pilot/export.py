"""Writes the site's data file (pilot-data.js) and the CSV download from data/cases.json.
Run: python3 pilot/export.py
"""
import csv, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from prompts import build

data = json.load(open(os.path.join(ROOT, "data", "cases.json")))
for c in data["cases"]:
    c["prompts"] = {p["run"]: p["user"] for p in build(c)}
    c["system"] = build(c)[0]["system"]
with open(os.path.join(ROOT, "pilot-data.js"), "w") as f:
    f.write("window.FEC_PILOT = " + json.dumps(data, indent=1) + ";\n")
with open(os.path.join(ROOT, "data", "cases.csv"), "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["id", "company", "form", "period_of_report", "confusion_type", "question", "expected_value",
                "expected_unit", "relevant_page", "relevant_excerpt", "competing_page", "competing_excerpt",
                "competing_value", "competing_unit", "order_runs_2_3", "source_url", "verified_on"])
    for c in data["cases"]:
        w.writerow([c["id"], c["company"], c["form"], c["period_of_report"], c["confusion_type"], c["question"],
                    c["expected"]["value"], c["expected"]["unit"], c["relevant"]["page"], c["relevant"]["raw"],
                    c["competing"]["page"], c["competing"]["raw"], c["competing"]["value"],
                    c["competing"]["labels"]["unit"], c["order_runs_2_3"], c["source_url"], c["verified_on"]])
print("exported")

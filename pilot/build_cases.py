"""Builds the pilot dataset (data/cases.json) from source-verified figures.

Every value below was read from the filing's own table text on sec.gov on 2026-12-04.
Raw excerpts keep the filing's wording; labeled excerpts add one normalized label line.
Run: python3 pilot/build_cases.py
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VERIFIED = "2026-12-04"

NVDA = {"company": "NVIDIA", "form": "10-Q", "period_of_report": "2024-10-27",
        "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581024000316/nvda-20241027.htm"}
AAPL = {"company": "Apple", "form": "10-K", "period_of_report": "2024-09-28",
        "url": "https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/aapl-20240928.htm"}
MSFT = {"company": "Microsoft", "form": "10-Q", "period_of_report": "2024-09-30",
        "url": "https://www.sec.gov/Archives/edgar/data/789019/000095017024118967/msft-20240930.htm"}

NV_MKT = "The following table summarizes revenue by specialized markets: (In millions)"
NV_IS = "Condensed Consolidated Statements of Income (In millions, except per share data) (Unaudited)"
AA_CAT = "The following table shows net sales by category for 2024, 2023 and 2022 (dollars in millions):"
AA_SEG = "The following table shows net sales by reportable segment for 2024, 2023 and 2022 (dollars in millions):"
AA_SEGINFO = "The following table shows information by reportable segment for 2024, 2023 and 2022 (in millions):"
AA_OPEX = "Operating expenses for 2024, 2023 and 2022 were as follows (dollars in millions):"
MS_IS = "INCOME STATEMENTS (In millions, except per share amounts) (Unaudited)"
MS_SEG = "Segment revenue and operating income were as follows during the periods presented: (In millions)"
MS_MDA = "SEGMENT RESULTS OF OPERATIONS (In millions, except percentages)"


def ex(page, raw, period, metric, segment, unit, value):
    return {"page": page, "raw": raw, "value": value,
            "labels": {"period": period, "metric": metric, "segment": segment, "unit": unit}}


C = []
def add(src, cid, ctype, question, rel, comp, expected, unit):
    C.append({"id": cid, "company": src["company"], "form": src["form"],
              "period_of_report": src["period_of_report"], "source_url": src["url"],
              "confusion_type": ctype, "question": question,
              "expected": {"value": expected, "unit": unit},
              "relevant": rel, "competing": comp, "verified_on": VERIFIED})

# ---------------- NVIDIA ----------------
add(NVDA, "NVDA-1", "period",
    "What was NVIDIA's Data Center revenue for the three months ended October 27, 2024?",
    ex(23, f"{NV_MKT} Three Months Ended Oct 27, 2024. Data Center: 30,771",
       "three months ended Oct 27, 2024", "revenue", "Data Center", "USD millions", 30771),
    ex(23, f"{NV_MKT} Nine Months Ended Oct 27, 2024. Data Center: 79,606",
       "nine months ended Oct 27, 2024", "revenue", "Data Center", "USD millions", 79606),
    30771, "USD millions")
add(NVDA, "NVDA-2", "segment",
    "What was NVIDIA's Data Center compute revenue for the three months ended October 27, 2024?",
    ex(23, f"{NV_MKT} Three Months Ended Oct 27, 2024. Revenue: Data Center, Compute: 27,644",
       "three months ended Oct 27, 2024", "revenue", "Data Center compute", "USD millions", 27644),
    ex(23, f"{NV_MKT} Three Months Ended Oct 27, 2024. Revenue: Data Center: 30,771",
       "three months ended Oct 27, 2024", "revenue", "Data Center (total)", "USD millions", 30771),
    27644, "USD millions")
add(NVDA, "NVDA-3", "metric",
    "What was NVIDIA's operating income for the three months ended October 27, 2024?",
    ex(3, f"{NV_IS} Three Months Ended Oct 27, 2024. Operating income: 21,869",
       "three months ended Oct 27, 2024", "operating income", "total company", "USD millions", 21869),
    ex(3, f"{NV_IS} Three Months Ended Oct 27, 2024. Net income: 19,309",
       "three months ended Oct 27, 2024", "net income", "total company", "USD millions", 19309),
    21869, "USD millions")
add(NVDA, "NVDA-4", "period",
    "What was NVIDIA's Gaming revenue for the three months ended October 27, 2024?",
    ex(23, f"{NV_MKT} Three Months Ended Oct 27, 2024. Gaming: 3,279",
       "three months ended Oct 27, 2024", "revenue", "Gaming", "USD millions", 3279),
    ex(23, f"{NV_MKT} Three Months Ended Oct 29, 2023. Gaming: 2,856",
       "three months ended Oct 29, 2023", "revenue", "Gaming", "USD millions", 2856),
    3279, "USD millions")

# ---------------- Apple ----------------
add(AAPL, "AAPL-1", "period",
    "What were Apple's iPhone net sales for fiscal 2024 (the year ended September 28, 2024)?",
    ex(23, f"{AA_CAT} 2024. iPhone: 201,183",
       "fiscal year ended Sep 28, 2024", "net sales", "iPhone", "USD millions", 201183),
    ex(23, f"{AA_CAT} 2023. iPhone: 200,583",
       "fiscal year ended Sep 30, 2023", "net sales", "iPhone", "USD millions", 200583),
    201183, "USD millions")
add(AAPL, "AAPL-2", "segment",
    "What were Apple's Greater China net sales for fiscal 2024?",
    ex(22, f"{AA_SEG} 2024. Greater China: 66,952",
       "fiscal year ended Sep 28, 2024", "net sales", "Greater China", "USD millions", 66952),
    ex(22, f"{AA_SEG} 2024. Rest of Asia Pacific: 30,658",
       "fiscal year ended Sep 28, 2024", "net sales", "Rest of Asia Pacific", "USD millions", 30658),
    66952, "USD millions")
add(AAPL, "AAPL-3", "metric",
    "What was Apple's Greater China segment operating income for fiscal 2024?",
    ex(47, f"{AA_SEGINFO} 2024. Greater China: Operating income: 27,082",
       "fiscal year ended Sep 28, 2024", "operating income", "Greater China", "USD millions", 27082),
    ex(47, f"{AA_SEGINFO} 2024. Greater China: Net sales: 66,952",
       "fiscal year ended Sep 28, 2024", "net sales", "Greater China", "USD millions", 66952),
    27082, "USD millions")
add(AAPL, "AAPL-4", "unit",
    "How much did Apple spend on research and development in fiscal 2024?",
    ex(24, f"{AA_OPEX} 2024. Research and development: 31,370",
       "fiscal year ended Sep 28, 2024", "research and development expense", "total company", "USD millions", 31370),
    ex(24, f"{AA_OPEX} 2024. Research and development, Percentage of total net sales: 8%",
       "fiscal year ended Sep 28, 2024", "research and development expense", "total company", "percent of total net sales", 8),
    31370, "USD millions")

# ---------------- Microsoft ----------------
add(MSFT, "MSFT-1", "period",
    "What was Microsoft's total revenue for the three months ended September 30, 2024?",
    ex(3, f"{MS_IS} Three Months Ended September 30, 2024. Total revenue: 65,585",
       "three months ended Sep 30, 2024", "revenue", "total company", "USD millions", 65585),
    ex(3, f"{MS_IS} Three Months Ended September 30, 2023. Total revenue: 56,517",
       "three months ended Sep 30, 2023", "revenue", "total company", "USD millions", 56517),
    65585, "USD millions")
add(MSFT, "MSFT-2", "segment",
    "What was Microsoft's Intelligent Cloud revenue for the three months ended September 30, 2024?",
    ex(29, f"{MS_SEG} Three Months Ended September 30, 2024. Revenue: Intelligent Cloud: 24,092",
       "three months ended Sep 30, 2024", "revenue", "Intelligent Cloud", "USD millions", 24092),
    ex(29, f"{MS_SEG} Three Months Ended September 30, 2024. Revenue: Productivity and Business Processes: 28,317",
       "three months ended Sep 30, 2024", "revenue", "Productivity and Business Processes", "USD millions", 28317),
    24092, "USD millions")
add(MSFT, "MSFT-3", "metric",
    "What was Microsoft's Intelligent Cloud operating income for the three months ended September 30, 2024?",
    ex(29, f"{MS_SEG} Three Months Ended September 30, 2024. Operating Income: Intelligent Cloud: 10,503",
       "three months ended Sep 30, 2024", "operating income", "Intelligent Cloud", "USD millions", 10503),
    ex(29, f"{MS_SEG} Three Months Ended September 30, 2024. Revenue: Intelligent Cloud: 24,092",
       "three months ended Sep 30, 2024", "revenue", "Intelligent Cloud", "USD millions", 24092),
    10503, "USD millions")
add(MSFT, "MSFT-4", "unit",
    "What was Microsoft's More Personal Computing revenue for the three months ended September 30, 2024?",
    ex(35, f"{MS_MDA} Three Months Ended September 30, 2024. Revenue: More Personal Computing: 13,176",
       "three months ended Sep 30, 2024", "revenue", "More Personal Computing", "USD millions", 13176),
    ex(35, f"{MS_MDA} Percentage Change, 2024 vs 2023. Revenue: More Personal Computing: 17%",
       "three months ended Sep 30, 2024 vs Sep 30, 2023", "revenue change", "More Personal Computing", "percent change", 17),
    13176, "USD millions")

# Order of the two excerpts in runs 2 and 3: alternate across cases (balanced within each company).
for i, c in enumerate(C):
    c["order_runs_2_3"] = "relevant_first" if i % 2 == 0 else "competing_first"

assert len(C) == 12 and len({c["company"] for c in C}) == 3
os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
with open(os.path.join(ROOT, "data", "cases.json"), "w") as f:
    json.dump({"version": "pilot-0.1", "verified_on": VERIFIED, "cases": C}, f, indent=2)
print("wrote", len(C), "cases")

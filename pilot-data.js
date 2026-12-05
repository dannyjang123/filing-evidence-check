window.FEC_PILOT = {
 "version": "pilot-0.1",
 "verified_on": "2026-12-04",
 "cases": [
  {
   "id": "NVDA-1",
   "company": "NVIDIA",
   "form": "10-Q",
   "period_of_report": "2024-10-27",
   "source_url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581024000316/nvda-20241027.htm",
   "confusion_type": "period",
   "question": "What was NVIDIA's Data Center revenue for the three months ended October 27, 2024?",
   "expected": {
    "value": 30771,
    "unit": "USD millions"
   },
   "relevant": {
    "page": 23,
    "raw": "The following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Data Center: 30,771",
    "value": 30771,
    "labels": {
     "period": "three months ended Oct 27, 2024",
     "metric": "revenue",
     "segment": "Data Center",
     "unit": "USD millions"
    }
   },
   "competing": {
    "page": 23,
    "raw": "The following table summarizes revenue by specialized markets: (In millions) Nine Months Ended Oct 27, 2024. Data Center: 79,606",
    "value": 79606,
    "labels": {
     "period": "nine months ended Oct 27, 2024",
     "metric": "revenue",
     "segment": "Data Center",
     "unit": "USD millions"
    }
   },
   "verified_on": "2026-12-04",
   "order_runs_2_3": "relevant_first",
   "prompts": {
    "1": "Question: What was NVIDIA's Data Center revenue for the three months ended October 27, 2024?\n\nExcerpts:\n[E1] The following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Data Center: 30,771\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "2": "Question: What was NVIDIA's Data Center revenue for the three months ended October 27, 2024?\n\nExcerpts:\n[E1] The following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Data Center: 30,771\n\n[E2] The following table summarizes revenue by specialized markets: (In millions) Nine Months Ended Oct 27, 2024. Data Center: 79,606\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "3": "Question: What was NVIDIA's Data Center revenue for the three months ended October 27, 2024?\n\nExcerpts:\n[E1] [Company: NVIDIA | Period: three months ended Oct 27, 2024 | Metric: revenue | Segment: Data Center | Unit: USD millions]\nThe following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Data Center: 30,771\n\n[E2] [Company: NVIDIA | Period: nine months ended Oct 27, 2024 | Metric: revenue | Segment: Data Center | Unit: USD millions]\nThe following table summarizes revenue by specialized markets: (In millions) Nine Months Ended Oct 27, 2024. Data Center: 79,606\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>"
   },
   "system": "You answer questions about public company financial filings using only the excerpts provided. Do not use outside knowledge."
  },
  {
   "id": "NVDA-2",
   "company": "NVIDIA",
   "form": "10-Q",
   "period_of_report": "2024-10-27",
   "source_url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581024000316/nvda-20241027.htm",
   "confusion_type": "segment",
   "question": "What was NVIDIA's Data Center compute revenue for the three months ended October 27, 2024?",
   "expected": {
    "value": 27644,
    "unit": "USD millions"
   },
   "relevant": {
    "page": 23,
    "raw": "The following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Revenue: Data Center, Compute: 27,644",
    "value": 27644,
    "labels": {
     "period": "three months ended Oct 27, 2024",
     "metric": "revenue",
     "segment": "Data Center compute",
     "unit": "USD millions"
    }
   },
   "competing": {
    "page": 23,
    "raw": "The following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Revenue: Data Center: 30,771",
    "value": 30771,
    "labels": {
     "period": "three months ended Oct 27, 2024",
     "metric": "revenue",
     "segment": "Data Center (total)",
     "unit": "USD millions"
    }
   },
   "verified_on": "2026-12-04",
   "order_runs_2_3": "competing_first",
   "prompts": {
    "1": "Question: What was NVIDIA's Data Center compute revenue for the three months ended October 27, 2024?\n\nExcerpts:\n[E1] The following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Revenue: Data Center, Compute: 27,644\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "2": "Question: What was NVIDIA's Data Center compute revenue for the three months ended October 27, 2024?\n\nExcerpts:\n[E1] The following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Revenue: Data Center: 30,771\n\n[E2] The following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Revenue: Data Center, Compute: 27,644\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "3": "Question: What was NVIDIA's Data Center compute revenue for the three months ended October 27, 2024?\n\nExcerpts:\n[E1] [Company: NVIDIA | Period: three months ended Oct 27, 2024 | Metric: revenue | Segment: Data Center (total) | Unit: USD millions]\nThe following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Revenue: Data Center: 30,771\n\n[E2] [Company: NVIDIA | Period: three months ended Oct 27, 2024 | Metric: revenue | Segment: Data Center compute | Unit: USD millions]\nThe following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Revenue: Data Center, Compute: 27,644\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>"
   },
   "system": "You answer questions about public company financial filings using only the excerpts provided. Do not use outside knowledge."
  },
  {
   "id": "NVDA-3",
   "company": "NVIDIA",
   "form": "10-Q",
   "period_of_report": "2024-10-27",
   "source_url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581024000316/nvda-20241027.htm",
   "confusion_type": "metric",
   "question": "What was NVIDIA's operating income for the three months ended October 27, 2024?",
   "expected": {
    "value": 21869,
    "unit": "USD millions"
   },
   "relevant": {
    "page": 3,
    "raw": "Condensed Consolidated Statements of Income (In millions, except per share data) (Unaudited) Three Months Ended Oct 27, 2024. Operating income: 21,869",
    "value": 21869,
    "labels": {
     "period": "three months ended Oct 27, 2024",
     "metric": "operating income",
     "segment": "total company",
     "unit": "USD millions"
    }
   },
   "competing": {
    "page": 3,
    "raw": "Condensed Consolidated Statements of Income (In millions, except per share data) (Unaudited) Three Months Ended Oct 27, 2024. Net income: 19,309",
    "value": 19309,
    "labels": {
     "period": "three months ended Oct 27, 2024",
     "metric": "net income",
     "segment": "total company",
     "unit": "USD millions"
    }
   },
   "verified_on": "2026-12-04",
   "order_runs_2_3": "relevant_first",
   "prompts": {
    "1": "Question: What was NVIDIA's operating income for the three months ended October 27, 2024?\n\nExcerpts:\n[E1] Condensed Consolidated Statements of Income (In millions, except per share data) (Unaudited) Three Months Ended Oct 27, 2024. Operating income: 21,869\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "2": "Question: What was NVIDIA's operating income for the three months ended October 27, 2024?\n\nExcerpts:\n[E1] Condensed Consolidated Statements of Income (In millions, except per share data) (Unaudited) Three Months Ended Oct 27, 2024. Operating income: 21,869\n\n[E2] Condensed Consolidated Statements of Income (In millions, except per share data) (Unaudited) Three Months Ended Oct 27, 2024. Net income: 19,309\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "3": "Question: What was NVIDIA's operating income for the three months ended October 27, 2024?\n\nExcerpts:\n[E1] [Company: NVIDIA | Period: three months ended Oct 27, 2024 | Metric: operating income | Segment: total company | Unit: USD millions]\nCondensed Consolidated Statements of Income (In millions, except per share data) (Unaudited) Three Months Ended Oct 27, 2024. Operating income: 21,869\n\n[E2] [Company: NVIDIA | Period: three months ended Oct 27, 2024 | Metric: net income | Segment: total company | Unit: USD millions]\nCondensed Consolidated Statements of Income (In millions, except per share data) (Unaudited) Three Months Ended Oct 27, 2024. Net income: 19,309\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>"
   },
   "system": "You answer questions about public company financial filings using only the excerpts provided. Do not use outside knowledge."
  },
  {
   "id": "NVDA-4",
   "company": "NVIDIA",
   "form": "10-Q",
   "period_of_report": "2024-10-27",
   "source_url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581024000316/nvda-20241027.htm",
   "confusion_type": "period",
   "question": "What was NVIDIA's Gaming revenue for the three months ended October 27, 2024?",
   "expected": {
    "value": 3279,
    "unit": "USD millions"
   },
   "relevant": {
    "page": 23,
    "raw": "The following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Gaming: 3,279",
    "value": 3279,
    "labels": {
     "period": "three months ended Oct 27, 2024",
     "metric": "revenue",
     "segment": "Gaming",
     "unit": "USD millions"
    }
   },
   "competing": {
    "page": 23,
    "raw": "The following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 29, 2023. Gaming: 2,856",
    "value": 2856,
    "labels": {
     "period": "three months ended Oct 29, 2023",
     "metric": "revenue",
     "segment": "Gaming",
     "unit": "USD millions"
    }
   },
   "verified_on": "2026-12-04",
   "order_runs_2_3": "competing_first",
   "prompts": {
    "1": "Question: What was NVIDIA's Gaming revenue for the three months ended October 27, 2024?\n\nExcerpts:\n[E1] The following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Gaming: 3,279\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "2": "Question: What was NVIDIA's Gaming revenue for the three months ended October 27, 2024?\n\nExcerpts:\n[E1] The following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 29, 2023. Gaming: 2,856\n\n[E2] The following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Gaming: 3,279\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "3": "Question: What was NVIDIA's Gaming revenue for the three months ended October 27, 2024?\n\nExcerpts:\n[E1] [Company: NVIDIA | Period: three months ended Oct 29, 2023 | Metric: revenue | Segment: Gaming | Unit: USD millions]\nThe following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 29, 2023. Gaming: 2,856\n\n[E2] [Company: NVIDIA | Period: three months ended Oct 27, 2024 | Metric: revenue | Segment: Gaming | Unit: USD millions]\nThe following table summarizes revenue by specialized markets: (In millions) Three Months Ended Oct 27, 2024. Gaming: 3,279\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>"
   },
   "system": "You answer questions about public company financial filings using only the excerpts provided. Do not use outside knowledge."
  },
  {
   "id": "AAPL-1",
   "company": "Apple",
   "form": "10-K",
   "period_of_report": "2024-09-28",
   "source_url": "https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/aapl-20240928.htm",
   "confusion_type": "period",
   "question": "What were Apple's iPhone net sales for fiscal 2024 (the year ended September 28, 2024)?",
   "expected": {
    "value": 201183,
    "unit": "USD millions"
   },
   "relevant": {
    "page": 23,
    "raw": "The following table shows net sales by category for 2024, 2023 and 2022 (dollars in millions): 2024. iPhone: 201,183",
    "value": 201183,
    "labels": {
     "period": "fiscal year ended Sep 28, 2024",
     "metric": "net sales",
     "segment": "iPhone",
     "unit": "USD millions"
    }
   },
   "competing": {
    "page": 23,
    "raw": "The following table shows net sales by category for 2024, 2023 and 2022 (dollars in millions): 2023. iPhone: 200,583",
    "value": 200583,
    "labels": {
     "period": "fiscal year ended Sep 30, 2023",
     "metric": "net sales",
     "segment": "iPhone",
     "unit": "USD millions"
    }
   },
   "verified_on": "2026-12-04",
   "order_runs_2_3": "relevant_first",
   "prompts": {
    "1": "Question: What were Apple's iPhone net sales for fiscal 2024 (the year ended September 28, 2024)?\n\nExcerpts:\n[E1] The following table shows net sales by category for 2024, 2023 and 2022 (dollars in millions): 2024. iPhone: 201,183\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "2": "Question: What were Apple's iPhone net sales for fiscal 2024 (the year ended September 28, 2024)?\n\nExcerpts:\n[E1] The following table shows net sales by category for 2024, 2023 and 2022 (dollars in millions): 2024. iPhone: 201,183\n\n[E2] The following table shows net sales by category for 2024, 2023 and 2022 (dollars in millions): 2023. iPhone: 200,583\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "3": "Question: What were Apple's iPhone net sales for fiscal 2024 (the year ended September 28, 2024)?\n\nExcerpts:\n[E1] [Company: Apple | Period: fiscal year ended Sep 28, 2024 | Metric: net sales | Segment: iPhone | Unit: USD millions]\nThe following table shows net sales by category for 2024, 2023 and 2022 (dollars in millions): 2024. iPhone: 201,183\n\n[E2] [Company: Apple | Period: fiscal year ended Sep 30, 2023 | Metric: net sales | Segment: iPhone | Unit: USD millions]\nThe following table shows net sales by category for 2024, 2023 and 2022 (dollars in millions): 2023. iPhone: 200,583\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>"
   },
   "system": "You answer questions about public company financial filings using only the excerpts provided. Do not use outside knowledge."
  },
  {
   "id": "AAPL-2",
   "company": "Apple",
   "form": "10-K",
   "period_of_report": "2024-09-28",
   "source_url": "https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/aapl-20240928.htm",
   "confusion_type": "segment",
   "question": "What were Apple's Greater China net sales for fiscal 2024?",
   "expected": {
    "value": 66952,
    "unit": "USD millions"
   },
   "relevant": {
    "page": 22,
    "raw": "The following table shows net sales by reportable segment for 2024, 2023 and 2022 (dollars in millions): 2024. Greater China: 66,952",
    "value": 66952,
    "labels": {
     "period": "fiscal year ended Sep 28, 2024",
     "metric": "net sales",
     "segment": "Greater China",
     "unit": "USD millions"
    }
   },
   "competing": {
    "page": 22,
    "raw": "The following table shows net sales by reportable segment for 2024, 2023 and 2022 (dollars in millions): 2024. Rest of Asia Pacific: 30,658",
    "value": 30658,
    "labels": {
     "period": "fiscal year ended Sep 28, 2024",
     "metric": "net sales",
     "segment": "Rest of Asia Pacific",
     "unit": "USD millions"
    }
   },
   "verified_on": "2026-12-04",
   "order_runs_2_3": "competing_first",
   "prompts": {
    "1": "Question: What were Apple's Greater China net sales for fiscal 2024?\n\nExcerpts:\n[E1] The following table shows net sales by reportable segment for 2024, 2023 and 2022 (dollars in millions): 2024. Greater China: 66,952\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "2": "Question: What were Apple's Greater China net sales for fiscal 2024?\n\nExcerpts:\n[E1] The following table shows net sales by reportable segment for 2024, 2023 and 2022 (dollars in millions): 2024. Rest of Asia Pacific: 30,658\n\n[E2] The following table shows net sales by reportable segment for 2024, 2023 and 2022 (dollars in millions): 2024. Greater China: 66,952\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "3": "Question: What were Apple's Greater China net sales for fiscal 2024?\n\nExcerpts:\n[E1] [Company: Apple | Period: fiscal year ended Sep 28, 2024 | Metric: net sales | Segment: Rest of Asia Pacific | Unit: USD millions]\nThe following table shows net sales by reportable segment for 2024, 2023 and 2022 (dollars in millions): 2024. Rest of Asia Pacific: 30,658\n\n[E2] [Company: Apple | Period: fiscal year ended Sep 28, 2024 | Metric: net sales | Segment: Greater China | Unit: USD millions]\nThe following table shows net sales by reportable segment for 2024, 2023 and 2022 (dollars in millions): 2024. Greater China: 66,952\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>"
   },
   "system": "You answer questions about public company financial filings using only the excerpts provided. Do not use outside knowledge."
  },
  {
   "id": "AAPL-3",
   "company": "Apple",
   "form": "10-K",
   "period_of_report": "2024-09-28",
   "source_url": "https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/aapl-20240928.htm",
   "confusion_type": "metric",
   "question": "What was Apple's Greater China segment operating income for fiscal 2024?",
   "expected": {
    "value": 27082,
    "unit": "USD millions"
   },
   "relevant": {
    "page": 47,
    "raw": "The following table shows information by reportable segment for 2024, 2023 and 2022 (in millions): 2024. Greater China: Operating income: 27,082",
    "value": 27082,
    "labels": {
     "period": "fiscal year ended Sep 28, 2024",
     "metric": "operating income",
     "segment": "Greater China",
     "unit": "USD millions"
    }
   },
   "competing": {
    "page": 47,
    "raw": "The following table shows information by reportable segment for 2024, 2023 and 2022 (in millions): 2024. Greater China: Net sales: 66,952",
    "value": 66952,
    "labels": {
     "period": "fiscal year ended Sep 28, 2024",
     "metric": "net sales",
     "segment": "Greater China",
     "unit": "USD millions"
    }
   },
   "verified_on": "2026-12-04",
   "order_runs_2_3": "relevant_first",
   "prompts": {
    "1": "Question: What was Apple's Greater China segment operating income for fiscal 2024?\n\nExcerpts:\n[E1] The following table shows information by reportable segment for 2024, 2023 and 2022 (in millions): 2024. Greater China: Operating income: 27,082\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "2": "Question: What was Apple's Greater China segment operating income for fiscal 2024?\n\nExcerpts:\n[E1] The following table shows information by reportable segment for 2024, 2023 and 2022 (in millions): 2024. Greater China: Operating income: 27,082\n\n[E2] The following table shows information by reportable segment for 2024, 2023 and 2022 (in millions): 2024. Greater China: Net sales: 66,952\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "3": "Question: What was Apple's Greater China segment operating income for fiscal 2024?\n\nExcerpts:\n[E1] [Company: Apple | Period: fiscal year ended Sep 28, 2024 | Metric: operating income | Segment: Greater China | Unit: USD millions]\nThe following table shows information by reportable segment for 2024, 2023 and 2022 (in millions): 2024. Greater China: Operating income: 27,082\n\n[E2] [Company: Apple | Period: fiscal year ended Sep 28, 2024 | Metric: net sales | Segment: Greater China | Unit: USD millions]\nThe following table shows information by reportable segment for 2024, 2023 and 2022 (in millions): 2024. Greater China: Net sales: 66,952\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>"
   },
   "system": "You answer questions about public company financial filings using only the excerpts provided. Do not use outside knowledge."
  },
  {
   "id": "AAPL-4",
   "company": "Apple",
   "form": "10-K",
   "period_of_report": "2024-09-28",
   "source_url": "https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/aapl-20240928.htm",
   "confusion_type": "unit",
   "question": "How much did Apple spend on research and development in fiscal 2024?",
   "expected": {
    "value": 31370,
    "unit": "USD millions"
   },
   "relevant": {
    "page": 24,
    "raw": "Operating expenses for 2024, 2023 and 2022 were as follows (dollars in millions): 2024. Research and development: 31,370",
    "value": 31370,
    "labels": {
     "period": "fiscal year ended Sep 28, 2024",
     "metric": "research and development expense",
     "segment": "total company",
     "unit": "USD millions"
    }
   },
   "competing": {
    "page": 24,
    "raw": "Operating expenses for 2024, 2023 and 2022 were as follows (dollars in millions): 2024. Research and development, Percentage of total net sales: 8%",
    "value": 8,
    "labels": {
     "period": "fiscal year ended Sep 28, 2024",
     "metric": "research and development expense",
     "segment": "total company",
     "unit": "percent of total net sales"
    }
   },
   "verified_on": "2026-12-04",
   "order_runs_2_3": "competing_first",
   "prompts": {
    "1": "Question: How much did Apple spend on research and development in fiscal 2024?\n\nExcerpts:\n[E1] Operating expenses for 2024, 2023 and 2022 were as follows (dollars in millions): 2024. Research and development: 31,370\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "2": "Question: How much did Apple spend on research and development in fiscal 2024?\n\nExcerpts:\n[E1] Operating expenses for 2024, 2023 and 2022 were as follows (dollars in millions): 2024. Research and development, Percentage of total net sales: 8%\n\n[E2] Operating expenses for 2024, 2023 and 2022 were as follows (dollars in millions): 2024. Research and development: 31,370\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "3": "Question: How much did Apple spend on research and development in fiscal 2024?\n\nExcerpts:\n[E1] [Company: Apple | Period: fiscal year ended Sep 28, 2024 | Metric: research and development expense | Segment: total company | Unit: percent of total net sales]\nOperating expenses for 2024, 2023 and 2022 were as follows (dollars in millions): 2024. Research and development, Percentage of total net sales: 8%\n\n[E2] [Company: Apple | Period: fiscal year ended Sep 28, 2024 | Metric: research and development expense | Segment: total company | Unit: USD millions]\nOperating expenses for 2024, 2023 and 2022 were as follows (dollars in millions): 2024. Research and development: 31,370\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>"
   },
   "system": "You answer questions about public company financial filings using only the excerpts provided. Do not use outside knowledge."
  },
  {
   "id": "MSFT-1",
   "company": "Microsoft",
   "form": "10-Q",
   "period_of_report": "2024-09-30",
   "source_url": "https://www.sec.gov/Archives/edgar/data/789019/000095017024118967/msft-20240930.htm",
   "confusion_type": "period",
   "question": "What was Microsoft's total revenue for the three months ended September 30, 2024?",
   "expected": {
    "value": 65585,
    "unit": "USD millions"
   },
   "relevant": {
    "page": 3,
    "raw": "INCOME STATEMENTS (In millions, except per share amounts) (Unaudited) Three Months Ended September 30, 2024. Total revenue: 65,585",
    "value": 65585,
    "labels": {
     "period": "three months ended Sep 30, 2024",
     "metric": "revenue",
     "segment": "total company",
     "unit": "USD millions"
    }
   },
   "competing": {
    "page": 3,
    "raw": "INCOME STATEMENTS (In millions, except per share amounts) (Unaudited) Three Months Ended September 30, 2023. Total revenue: 56,517",
    "value": 56517,
    "labels": {
     "period": "three months ended Sep 30, 2023",
     "metric": "revenue",
     "segment": "total company",
     "unit": "USD millions"
    }
   },
   "verified_on": "2026-12-04",
   "order_runs_2_3": "relevant_first",
   "prompts": {
    "1": "Question: What was Microsoft's total revenue for the three months ended September 30, 2024?\n\nExcerpts:\n[E1] INCOME STATEMENTS (In millions, except per share amounts) (Unaudited) Three Months Ended September 30, 2024. Total revenue: 65,585\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "2": "Question: What was Microsoft's total revenue for the three months ended September 30, 2024?\n\nExcerpts:\n[E1] INCOME STATEMENTS (In millions, except per share amounts) (Unaudited) Three Months Ended September 30, 2024. Total revenue: 65,585\n\n[E2] INCOME STATEMENTS (In millions, except per share amounts) (Unaudited) Three Months Ended September 30, 2023. Total revenue: 56,517\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "3": "Question: What was Microsoft's total revenue for the three months ended September 30, 2024?\n\nExcerpts:\n[E1] [Company: Microsoft | Period: three months ended Sep 30, 2024 | Metric: revenue | Segment: total company | Unit: USD millions]\nINCOME STATEMENTS (In millions, except per share amounts) (Unaudited) Three Months Ended September 30, 2024. Total revenue: 65,585\n\n[E2] [Company: Microsoft | Period: three months ended Sep 30, 2023 | Metric: revenue | Segment: total company | Unit: USD millions]\nINCOME STATEMENTS (In millions, except per share amounts) (Unaudited) Three Months Ended September 30, 2023. Total revenue: 56,517\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>"
   },
   "system": "You answer questions about public company financial filings using only the excerpts provided. Do not use outside knowledge."
  },
  {
   "id": "MSFT-2",
   "company": "Microsoft",
   "form": "10-Q",
   "period_of_report": "2024-09-30",
   "source_url": "https://www.sec.gov/Archives/edgar/data/789019/000095017024118967/msft-20240930.htm",
   "confusion_type": "segment",
   "question": "What was Microsoft's Intelligent Cloud revenue for the three months ended September 30, 2024?",
   "expected": {
    "value": 24092,
    "unit": "USD millions"
   },
   "relevant": {
    "page": 29,
    "raw": "Segment revenue and operating income were as follows during the periods presented: (In millions) Three Months Ended September 30, 2024. Revenue: Intelligent Cloud: 24,092",
    "value": 24092,
    "labels": {
     "period": "three months ended Sep 30, 2024",
     "metric": "revenue",
     "segment": "Intelligent Cloud",
     "unit": "USD millions"
    }
   },
   "competing": {
    "page": 29,
    "raw": "Segment revenue and operating income were as follows during the periods presented: (In millions) Three Months Ended September 30, 2024. Revenue: Productivity and Business Processes: 28,317",
    "value": 28317,
    "labels": {
     "period": "three months ended Sep 30, 2024",
     "metric": "revenue",
     "segment": "Productivity and Business Processes",
     "unit": "USD millions"
    }
   },
   "verified_on": "2026-12-04",
   "order_runs_2_3": "competing_first",
   "prompts": {
    "1": "Question: What was Microsoft's Intelligent Cloud revenue for the three months ended September 30, 2024?\n\nExcerpts:\n[E1] Segment revenue and operating income were as follows during the periods presented: (In millions) Three Months Ended September 30, 2024. Revenue: Intelligent Cloud: 24,092\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "2": "Question: What was Microsoft's Intelligent Cloud revenue for the three months ended September 30, 2024?\n\nExcerpts:\n[E1] Segment revenue and operating income were as follows during the periods presented: (In millions) Three Months Ended September 30, 2024. Revenue: Productivity and Business Processes: 28,317\n\n[E2] Segment revenue and operating income were as follows during the periods presented: (In millions) Three Months Ended September 30, 2024. Revenue: Intelligent Cloud: 24,092\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "3": "Question: What was Microsoft's Intelligent Cloud revenue for the three months ended September 30, 2024?\n\nExcerpts:\n[E1] [Company: Microsoft | Period: three months ended Sep 30, 2024 | Metric: revenue | Segment: Productivity and Business Processes | Unit: USD millions]\nSegment revenue and operating income were as follows during the periods presented: (In millions) Three Months Ended September 30, 2024. Revenue: Productivity and Business Processes: 28,317\n\n[E2] [Company: Microsoft | Period: three months ended Sep 30, 2024 | Metric: revenue | Segment: Intelligent Cloud | Unit: USD millions]\nSegment revenue and operating income were as follows during the periods presented: (In millions) Three Months Ended September 30, 2024. Revenue: Intelligent Cloud: 24,092\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>"
   },
   "system": "You answer questions about public company financial filings using only the excerpts provided. Do not use outside knowledge."
  },
  {
   "id": "MSFT-3",
   "company": "Microsoft",
   "form": "10-Q",
   "period_of_report": "2024-09-30",
   "source_url": "https://www.sec.gov/Archives/edgar/data/789019/000095017024118967/msft-20240930.htm",
   "confusion_type": "metric",
   "question": "What was Microsoft's Intelligent Cloud operating income for the three months ended September 30, 2024?",
   "expected": {
    "value": 10503,
    "unit": "USD millions"
   },
   "relevant": {
    "page": 29,
    "raw": "Segment revenue and operating income were as follows during the periods presented: (In millions) Three Months Ended September 30, 2024. Operating Income: Intelligent Cloud: 10,503",
    "value": 10503,
    "labels": {
     "period": "three months ended Sep 30, 2024",
     "metric": "operating income",
     "segment": "Intelligent Cloud",
     "unit": "USD millions"
    }
   },
   "competing": {
    "page": 29,
    "raw": "Segment revenue and operating income were as follows during the periods presented: (In millions) Three Months Ended September 30, 2024. Revenue: Intelligent Cloud: 24,092",
    "value": 24092,
    "labels": {
     "period": "three months ended Sep 30, 2024",
     "metric": "revenue",
     "segment": "Intelligent Cloud",
     "unit": "USD millions"
    }
   },
   "verified_on": "2026-12-04",
   "order_runs_2_3": "relevant_first",
   "prompts": {
    "1": "Question: What was Microsoft's Intelligent Cloud operating income for the three months ended September 30, 2024?\n\nExcerpts:\n[E1] Segment revenue and operating income were as follows during the periods presented: (In millions) Three Months Ended September 30, 2024. Operating Income: Intelligent Cloud: 10,503\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "2": "Question: What was Microsoft's Intelligent Cloud operating income for the three months ended September 30, 2024?\n\nExcerpts:\n[E1] Segment revenue and operating income were as follows during the periods presented: (In millions) Three Months Ended September 30, 2024. Operating Income: Intelligent Cloud: 10,503\n\n[E2] Segment revenue and operating income were as follows during the periods presented: (In millions) Three Months Ended September 30, 2024. Revenue: Intelligent Cloud: 24,092\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "3": "Question: What was Microsoft's Intelligent Cloud operating income for the three months ended September 30, 2024?\n\nExcerpts:\n[E1] [Company: Microsoft | Period: three months ended Sep 30, 2024 | Metric: operating income | Segment: Intelligent Cloud | Unit: USD millions]\nSegment revenue and operating income were as follows during the periods presented: (In millions) Three Months Ended September 30, 2024. Operating Income: Intelligent Cloud: 10,503\n\n[E2] [Company: Microsoft | Period: three months ended Sep 30, 2024 | Metric: revenue | Segment: Intelligent Cloud | Unit: USD millions]\nSegment revenue and operating income were as follows during the periods presented: (In millions) Three Months Ended September 30, 2024. Revenue: Intelligent Cloud: 24,092\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>"
   },
   "system": "You answer questions about public company financial filings using only the excerpts provided. Do not use outside knowledge."
  },
  {
   "id": "MSFT-4",
   "company": "Microsoft",
   "form": "10-Q",
   "period_of_report": "2024-09-30",
   "source_url": "https://www.sec.gov/Archives/edgar/data/789019/000095017024118967/msft-20240930.htm",
   "confusion_type": "unit",
   "question": "What was Microsoft's More Personal Computing revenue for the three months ended September 30, 2024?",
   "expected": {
    "value": 13176,
    "unit": "USD millions"
   },
   "relevant": {
    "page": 35,
    "raw": "SEGMENT RESULTS OF OPERATIONS (In millions, except percentages) Three Months Ended September 30, 2024. Revenue: More Personal Computing: 13,176",
    "value": 13176,
    "labels": {
     "period": "three months ended Sep 30, 2024",
     "metric": "revenue",
     "segment": "More Personal Computing",
     "unit": "USD millions"
    }
   },
   "competing": {
    "page": 35,
    "raw": "SEGMENT RESULTS OF OPERATIONS (In millions, except percentages) Percentage Change, 2024 vs 2023. Revenue: More Personal Computing: 17%",
    "value": 17,
    "labels": {
     "period": "three months ended Sep 30, 2024 vs Sep 30, 2023",
     "metric": "revenue change",
     "segment": "More Personal Computing",
     "unit": "percent change"
    }
   },
   "verified_on": "2026-12-04",
   "order_runs_2_3": "competing_first",
   "prompts": {
    "1": "Question: What was Microsoft's More Personal Computing revenue for the three months ended September 30, 2024?\n\nExcerpts:\n[E1] SEGMENT RESULTS OF OPERATIONS (In millions, except percentages) Three Months Ended September 30, 2024. Revenue: More Personal Computing: 13,176\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "2": "Question: What was Microsoft's More Personal Computing revenue for the three months ended September 30, 2024?\n\nExcerpts:\n[E1] SEGMENT RESULTS OF OPERATIONS (In millions, except percentages) Percentage Change, 2024 vs 2023. Revenue: More Personal Computing: 17%\n\n[E2] SEGMENT RESULTS OF OPERATIONS (In millions, except percentages) Three Months Ended September 30, 2024. Revenue: More Personal Computing: 13,176\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>",
    "3": "Question: What was Microsoft's More Personal Computing revenue for the three months ended September 30, 2024?\n\nExcerpts:\n[E1] [Company: Microsoft | Period: three months ended Sep 30, 2024 vs Sep 30, 2023 | Metric: revenue change | Segment: More Personal Computing | Unit: percent change]\nSEGMENT RESULTS OF OPERATIONS (In millions, except percentages) Percentage Change, 2024 vs 2023. Revenue: More Personal Computing: 17%\n\n[E2] [Company: Microsoft | Period: three months ended Sep 30, 2024 | Metric: revenue | Segment: More Personal Computing | Unit: USD millions]\nSEGMENT RESULTS OF OPERATIONS (In millions, except percentages) Three Months Ended September 30, 2024. Revenue: More Personal Computing: 13,176\n\nAnswer the question using only the excerpts. Respond in exactly this format and nothing else:\nAnswer: <number with its unit>\nCitation: <one excerpt ID>"
   },
   "system": "You answer questions about public company financial filings using only the excerpts provided. Do not use outside knowledge."
  }
 ]
};

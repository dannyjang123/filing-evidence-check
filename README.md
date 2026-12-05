# Filing Evidence Check

**Can an AI cite the right filing and still use the wrong number?**

An independent research demo by Danny Jang, built as a follow-up to [BigFinanceBench](https://bigfinancebench.com/).

Live site: https://dannyjang123.github.io/filing-evidence-check/

## What it shows

One illustrative case from NVIDIA's Form 10-Q for the quarter ended October 27, 2024. The question asks for Data Center revenue for the three months ended October 27, 2024. The same table also reports the nine-month figure. Both numbers are real; only one answers the question.

- Three months ended October 27, 2024: $30,771 million (correct)
- Nine months ended October 27, 2024: $79,606 million

Source: https://www.sec.gov/Archives/edgar/data/1045810/000104581024000316/nvda-20241027.htm

## Pilot (awaiting results)

Twelve source-verified cases across NVIDIA (10-Q, quarter ended Oct 27, 2024), Apple (10-K, fiscal 2024), and Microsoft (10-Q, quarter ended Sep 30, 2024). Each case pairs the excerpt that answers the question with a real competing figure from the same filing: a different period, segment, metric, or unit.

Three runs per case:

1. Relevant excerpt alone, as filed.
2. Relevant plus competing excerpt, as filed.
3. The same two excerpts in the same order, each with a label line giving period, metric, segment, and unit in consistent vocabulary.

Question, instructions, and settings (temperature 0, 200 max tokens) are fixed. Each prompt is a separate request. Excerpt order alternates across cases and is the same in runs 2 and 3.

Scores: answer accuracy and citation support (the cited excerpt alone contains the right figure) are recorded separately.

**No model runs have been executed yet. No results are published.**

### Files

- `pilot/build_cases.py` → `data/cases.json` (source of truth; every figure checked on sec.gov, with page numbers)
- `pilot/prompts.py` → `data/prompts.jsonl` (the exact 36 prompts)
- `pilot/export.py` → `pilot-data.js` and `data/cases.csv`
- `pilot/run_pilot.py` executes all prompts against one model and saves exact prompts, raw answers, model, settings, and timestamps to `outputs/`
- `pilot/score.py` scores a runs file and writes `results.js`, which the site displays

### Running it

```
python3 pilot/build_cases.py && python3 pilot/prompts.py && python3 pilot/export.py
export OPENAI_API_KEY=...   # or ANTHROPIC_API_KEY with --provider anthropic
python3 pilot/run_pilot.py --provider openai --model <model-name>
python3 pilot/score.py outputs/runs-<model-name>-<date>.jsonl
```

Commit `outputs/` and `results.js` together so the published scores always trace to raw outputs.

## Adding cases

Pilot cases: add an entry in `pilot/build_cases.py`, then rerun the three build scripts. The interactive example at the top of the page is in `cases.js`.

## Running locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

The site is static HTML, CSS, and JavaScript with no build step, backend, or runtime dependencies.

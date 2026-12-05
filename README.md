# Filing Evidence Check

**Can an AI cite the right filing and still use the wrong number?**

An independent research demo by Danny Jang, built as a follow-up to [BigFinanceBench](https://bigfinancebench.com/).

Live site: https://dannyjang123.github.io/filing-evidence-check/

## What it shows

One illustrative case from NVIDIA's Form 10-Q for the quarter ended October 27, 2024. The question asks for Data Center revenue for the three months ended October 27, 2024. The same table also reports the nine-month figure. Both numbers are real; only one answers the question.

- Three months ended October 27, 2024: $30,771 million (correct)
- Nine months ended October 27, 2024: $79,606 million

Source: https://www.sec.gov/Archives/edgar/data/1045810/000104581024000316/nvda-20241027.htm

## Pilot: 12 cases

Twelve source-verified cases across NVIDIA (10-Q, quarter ended Oct 27, 2024), Apple (10-K, fiscal 2024), and Microsoft (10-Q, quarter ended Sep 30, 2024). Each case pairs the excerpt that answers the question with a real competing figure from the same filing: a different period, segment, metric, or unit. Every figure and page number was read from the filing on sec.gov.

Three runs per case:

1. Relevant excerpt alone, as filed.
2. Relevant plus competing excerpt, as filed.
3. The same two excerpts in the same order, each with a label line giving period, metric, segment, and unit in consistent vocabulary.

The question, instructions, and settings (temperature 0, 200 max output tokens) are identical across runs; `pilot/prompts.py` asserts this. Each prompt is a separate request with no shared history. Excerpt order alternates across cases (six relevant-first, six competing-first, two of each per company) and is the same in runs 2 and 3.

### Scores

- **Answer accuracy:** the stated number, converted to the expected unit, matches the filing figure the question asks for.
- **Citation support:** the cited excerpt, read on its own, supports the stated answer as an answer to the question (it carries the asked period, metric, segment, and unit, and its figure matches the stated number). A right number with the wrong citation is accurate but unsupported.
- Diagnostic: whether the stated number appears in the cited excerpt at all, which catches a real number cited to the real excerpt for the wrong question.

### Results (Claude Code CLI run, 2026-12-05 02:50 to 02:51 UTC, the evening of Dec 4 US Eastern)

All 36 prompts were run through the Claude Code CLI 2.1.335 (`claude -p`, model `claude-sonnet-5-5`), each in a fresh session from an empty folder, with the pilot's own system prompt and tools, MCP servers, and settings files disabled. Temperature and output length can't be set in the CLI, so they are uncontrolled. `--max-turns` wasn't available in this CLI version.

| Condition | Correct answers | Citations that support the answer |
|---|---|---|
| Run 1 · relevant alone | 12 / 12 | 12 / 12 |
| Run 2 · relevant + competing | 12 / 12 | 12 / 12 |
| Run 3 · consistent labels | 12 / 12 | 12 / 12 |

No answer or cited excerpt changed when the competing excerpt or the clearer labels were added. In six cases (NVDA-2, NVDA-4, AAPL-2, AAPL-4, MSFT-2, MSFT-4) the cited ID moves from E1 in Run 1 to E2 in Runs 2 and 3; those cases list the competing excerpt first, so the relevant excerpt is E2 there, and the model cited it every time. This is one model on 12 hand-built cases: a baseline, not evidence of the failure.

Raw data: `outputs/runs-claude-code-cli-2026-12-04.jsonl` (exact prompts and raw responses), `outputs/run-meta-claude-code-cli-2026-12-04.json`, `outputs/scored-runs-claude-code-cli-2026-12-04.jsonl`, `outputs/summary.csv`.

### Files

- `pilot/build_cases.py` → `data/cases.json`: source of truth, with page numbers and source links
- `pilot/prompts.py` → `data/prompts.jsonl`: the exact 36 prompts
- `pilot/export.py` → `pilot-data.js` and `data/cases.csv`
- `pilot/run_pilot.py`: sends every prompt as its own request, retries transient API errors, resumes if interrupted, and refuses to finish unless all 36 prompts have one valid response. Saves exact prompts, raw responses, model version, settings, and timestamps to `outputs/`.
- `pilot/score.py`: scores a runs file and writes `outputs/scored-*.jsonl`, `outputs/summary.csv`, and `results.js` (which the site displays)

### Reproducing

```
python3 pilot/build_cases.py && python3 pilot/prompts.py && python3 pilot/export.py
# API key: set ANTHROPIC_API_KEY (or OPENAI_API_KEY) in your shell, or put it in .env.local (gitignored)
python3 pilot/run_pilot.py --provider anthropic --model claude-sonnet-5-5
python3 pilot/score.py outputs/runs-claude-sonnet-5-5-<date>.jsonl
python3 -m http.server   # then open http://localhost:8000
```

#### Running through the Claude Code CLI instead of an API key

`pilot/run_claude_cli.py` sends each prompt with `claude -p` on your own machine, using your existing Claude Code sign-in. Each call is a fresh session run from an empty temporary folder. The pilot's system prompt replaces Claude Code's default (`--system-prompt`). Tools, MCP servers, and settings files are switched off where the CLI version supports it; the runner records which isolation flags were applied. API key variables are removed from the child environment so the run never falls back to API billing, and a usage limit stops the run (rerun to resume) instead of changing billing. The CLI does not expose temperature or an output-token cap, so those are recorded as uncontrolled. The model version actually served comes from the CLI's JSON output.

```
python3 pilot/run_claude_cli.py          # default --model sonnet
python3 pilot/score.py outputs/runs-claude-code-cli-<date>.jsonl
```

#### Running by hand in fresh chats

If no API or CLI access is available, paste each prompt (exactly as the site's Copy button gives it: `System: ...` followed by the prompt) into a brand-new chat, one chat per prompt, all on the same model. Record the raw answers in a small JSON file (format in `pilot/record_manual.py`), then:

```
python3 pilot/record_manual.py manual.json
python3 pilot/score.py outputs/runs-manual-<date>.jsonl --allow-partial
```

`--allow-partial` publishes only the cases that have all three runs and marks the rest pending. In a chat, the system instruction sits at the top of the message and temperature and output length are uncontrolled; both are recorded with every response.

Commit `outputs/` and `results.js` together so published scores always trace to raw responses. Never commit `.env.local`.

## Adding cases

Pilot cases: add an entry in `pilot/build_cases.py`, then rerun the three build scripts. The interactive example at the top of the page is in `cases.js`.

## Running locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

The site is static HTML, CSS, and JavaScript with no build step, backend, or runtime dependencies.

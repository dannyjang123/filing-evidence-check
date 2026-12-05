# Filing Evidence Check

**Can an AI cite the right filing and still use the wrong number?**

An independent research demo by Danny Jang, built as a follow-up to [BigFinanceBench](https://bigfinancebench.com/).

Live site: https://dannyjang123.github.io/filing-evidence-check/

## What it shows

One illustrative case from NVIDIA's Form 10-Q for the quarter ended October 27, 2024. The question asks for Data Center revenue for the three months ended October 27, 2024. The same table also reports the nine-month figure. Both numbers are real; only one answers the question.

- Three months ended October 27, 2024: $30,771 million (correct)
- Nine months ended October 27, 2024: $79,606 million

Source: https://www.sec.gov/Archives/edgar/data/1045810/000104581024000316/nvda-20241027.htm

## Proposed experiment

1. Run A: ask the question with only the relevant filing excerpt.
2. Run B: ask the same question with the relevant excerpt and a plausible competing excerpt.
3. Score answer accuracy and citation support (does the cited passage alone support the answer) separately.

No measured results are published yet. Results will be added only from an executed, documented experiment.

## Adding cases

Edit `cases.js`. Each case is one object with a question, source, options (one marked `correct: true`), answer text, and a takeaway.

## Running locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

The site is static HTML, CSS, and JavaScript with no build step, backend, or runtime dependencies.

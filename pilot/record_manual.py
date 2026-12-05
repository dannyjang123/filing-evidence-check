"""Records answers collected by hand (e.g. pasted into fresh chat sessions) in the same
format as the automated runners, so pilot/score.py can score them.

Input: a JSON file like
{
  "interface": "claude.ai web chat, one new chat per prompt",
  "model": "<model name shown in the chat>",
  "run_date": "YYYY-MM-DD",
  "notes": "custom instructions / memory / style settings in effect, if any",
  "answers": {"NVDA-1": {"1": "<raw answer>", "2": "<raw answer>", "3": "<raw answer>"}}
}
Each prompt must have been pasted exactly as "System: <system>\\n\\n<user>" from
data/prompts.jsonl (the site's Copy button produces this text).

Usage: python3 pilot/record_manual.py manual.json
Writes outputs/runs-manual-<date>.jsonl; then:
       python3 pilot/score.py outputs/runs-manual-<date>.jsonl --allow-partial
"""
import hashlib, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main(src):
    m = json.load(open(src))
    prompts = {(p["case_id"], p["run"]): p for p in map(json.loads, open(os.path.join(ROOT, "data", "prompts.jsonl")))}
    rows = []
    for cid, runs in m["answers"].items():
        if sorted(runs) != ["1", "2", "3"]:
            sys.exit(f"{cid}: need answers for runs 1, 2 and 3")
        for run in ("1", "2", "3"):
            text = runs[run]
            if not text or not text.strip():
                sys.exit(f"{cid} run {run}: empty answer")
            p = prompts[(cid, int(run))]
            pasted = "System: " + p["system"] + "\n\n" + p["user"]
            rows.append({**p, "pasted_prompt": pasted,
                         "prompt_sha256": hashlib.sha256((p["system"] + "\n\n" + p["user"]).encode()).hexdigest(),
                         "provider": m["interface"], "model_requested": m["model"], "model_served": m["model"],
                         "settings": {"temperature": "uncontrolled (chat interface)",
                                      "max_tokens": "uncontrolled (chat interface)",
                                      "system_prompt": "not settable in chat; system line pasted at the top of the message",
                                      "fresh_session_per_prompt": True, "notes": m.get("notes", "")},
                         "run_at": m["run_date"], "raw_answer": text})
    os.makedirs(os.path.join(ROOT, "outputs"), exist_ok=True)
    out = os.path.join(ROOT, "outputs", f"runs-manual-{m['run_date']}.jsonl")
    with open(out, "w") as f:
        for r in rows:
            f.write(json.dumps(r) + "\n")
    print("wrote", len(rows), "records to", os.path.relpath(out, ROOT))


if __name__ == "__main__":
    main(sys.argv[1])

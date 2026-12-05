"""Executes every prompt in data/prompts.jsonl against one model and saves raw outputs.

- Each prompt is its own request with no shared history (a fresh session per run).
- Settings are fixed for the whole run and saved with every record.
- Transient failures (rate limits, server errors, timeouts) are retried with backoff.
  A response is never retried because of what it says: format problems are scored as-is.
- The run resumes if interrupted: prompts already saved are skipped.
- The script stops with an error unless every prompt ends with exactly one valid
  (successful, non-empty) response.

The API key is read from the environment or from a local .env.local file (gitignored).
It is never printed or written anywhere.

Usage:
  python3 pilot/run_pilot.py --provider anthropic --model claude-sonnet-5-5
  python3 pilot/run_pilot.py --provider openai --model <model-name>

Output: outputs/runs-<model>-<date>.jsonl (exact prompt, raw answer, model, settings,
timestamp per prompt) and outputs/run-meta-<model>-<date>.json. Then run pilot/score.py.
No third-party packages are needed.
"""
import argparse, datetime, hashlib, json, os, re, sys, time, urllib.error, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SETTINGS = {"temperature": 0, "max_tokens": 200}
KEYS = {"anthropic": "ANTHROPIC_API_KEY", "openai": "OPENAI_API_KEY"}


def load_key(provider):
    name = KEYS[provider]
    if os.environ.get(name):
        return os.environ[name]
    path = os.path.join(ROOT, ".env.local")
    if os.path.exists(path):
        for line in open(path):
            line = line.strip()
            if line.startswith(name + "="):
                return line.split("=", 1)[1].strip().strip('"').strip("'")
    sys.exit(f"No {name} found in the environment or in .env.local")


def post(url, body, headers):
    req = urllib.request.Request(url, data=json.dumps(body).encode(), headers=headers)
    return json.load(urllib.request.urlopen(req, timeout=120))


def call_openai(key, model, system, user):
    r = post("https://api.openai.com/v1/chat/completions",
             {"model": model, "temperature": SETTINGS["temperature"], "max_tokens": SETTINGS["max_tokens"],
              "messages": [{"role": "system", "content": system}, {"role": "user", "content": user}]},
             {"Authorization": "Bearer " + key, "Content-Type": "application/json"})
    return r["choices"][0]["message"]["content"], r.get("model", model), {"finish_reason": r["choices"][0].get("finish_reason"), "usage": r.get("usage")}


def call_anthropic(key, model, system, user):
    r = post("https://api.anthropic.com/v1/messages",
             {"model": model, "temperature": SETTINGS["temperature"], "max_tokens": SETTINGS["max_tokens"],
              "system": system, "messages": [{"role": "user", "content": user}]},
             {"x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json"})
    text = "".join(b.get("text", "") for b in r["content"] if b.get("type") == "text")
    return text, r.get("model", model), {"stop_reason": r.get("stop_reason"), "usage": r.get("usage"), "response_id": r.get("id")}


def with_retries(fn, *a, tries=6):
    for attempt in range(1, tries + 1):
        try:
            return fn(*a) + (attempt,)
        except urllib.error.HTTPError as e:
            if e.code in (408, 409, 429, 500, 502, 503, 504, 529) and attempt < tries:
                time.sleep(min(60, 2 ** attempt)); continue
            body = e.read().decode(errors="replace")[:300]
            raise SystemExit(f"HTTP {e.code} (not retried): {body}")
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            if attempt < tries:
                time.sleep(min(60, 2 ** attempt)); continue
            raise SystemExit(f"Network error after {tries} tries: {e}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--provider", choices=list(KEYS), required=True)
    ap.add_argument("--model", required=True)
    ap.add_argument("--out", help="resume into this runs file")
    a = ap.parse_args()
    key = load_key(a.provider)
    call = call_openai if a.provider == "openai" else call_anthropic
    prompts = [json.loads(l) for l in open(os.path.join(ROOT, "data", "prompts.jsonl"))]
    os.makedirs(os.path.join(ROOT, "outputs"), exist_ok=True)
    day = datetime.date.today().isoformat()
    tag = re.sub(r"[^A-Za-z0-9._-]", "_", a.model)
    path = a.out or os.path.join(ROOT, "outputs", f"runs-{tag}-{day}.jsonl")
    done = {}
    if os.path.exists(path):
        for l in open(path):
            r = json.loads(l)
            if r.get("raw_answer", "").strip():
                done[(r["case_id"], r["run"])] = r
    with open(path, "w") as f:
        for r in done.values():
            f.write(json.dumps(r) + "\n")
        for p in prompts:
            k = (p["case_id"], p["run"])
            if k in done:
                continue
            text, served, extra, attempts = with_retries(call, key, a.model, p["system"], p["user"])
            if not text.strip():
                text2, served, extra, attempts2 = with_retries(call, key, a.model, p["system"], p["user"])
                text, attempts = text2, attempts + attempts2
            rec = {**p, "prompt_sha256": hashlib.sha256((p["system"] + "\n\n" + p["user"]).encode()).hexdigest(),
                   "provider": a.provider, "model_requested": a.model, "model_served": served,
                   "settings": SETTINGS, "run_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
                   "attempts": attempts, "api_meta": extra, "raw_answer": text}
            f.write(json.dumps(rec) + "\n"); f.flush()
            done[k] = rec
            print(p["case_id"], "run", p["run"], "->", text.replace("\n", " | ")[:90])
            time.sleep(0.3)
    missing = [(p["case_id"], p["run"]) for p in prompts if not done.get((p["case_id"], p["run"]), {}).get("raw_answer", "").strip()]
    if missing or len(done) != len(prompts):
        sys.exit(f"Incomplete: {len(done)}/{len(prompts)} valid responses; missing {missing}")
    served = sorted({r["model_served"] for r in done.values()})
    meta = {"provider": a.provider, "model_requested": a.model, "model_served": served, "settings": SETTINGS,
            "prompts": len(prompts), "valid_responses": len(done), "runs_file": os.path.relpath(path, ROOT),
            "first_request": min(r["run_at"] for r in done.values()), "last_request": max(r["run_at"] for r in done.values())}
    with open(os.path.join(ROOT, "outputs", f"run-meta-{tag}-{day}.json"), "w") as f:
        json.dump(meta, f, indent=2)
    print(f"OK: {len(done)}/{len(prompts)} valid responses saved to {path}")


if __name__ == "__main__":
    main()

"""Executes every prompt in data/prompts.jsonl against one model and saves raw outputs.

Each prompt is sent as its own request with no shared history (a fresh session per run).
Settings are fixed for the whole run and saved with every record.

Usage (pick one provider; the key comes from your environment, never from this repo):
  export OPENAI_API_KEY=...      python3 pilot/run_pilot.py --provider openai --model <model-name>
  export ANTHROPIC_API_KEY=...   python3 pilot/run_pilot.py --provider anthropic --model <model-name>

Output: outputs/runs-<model>-<date>.jsonl, one record per prompt with the exact prompt,
raw answer, model name, settings, and timestamp. Then run pilot/score.py on that file.
No third-party packages are needed.
"""
import argparse, datetime, json, os, re, time, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SETTINGS = {"temperature": 0, "max_tokens": 200}


def call_openai(model, system, user):
    body = {"model": model, "temperature": SETTINGS["temperature"], "max_tokens": SETTINGS["max_tokens"],
            "messages": [{"role": "system", "content": system}, {"role": "user", "content": user}]}
    req = urllib.request.Request("https://api.openai.com/v1/chat/completions", data=json.dumps(body).encode(),
                                 headers={"Authorization": "Bearer " + os.environ["OPENAI_API_KEY"],
                                          "Content-Type": "application/json"})
    r = json.load(urllib.request.urlopen(req, timeout=120))
    return r["choices"][0]["message"]["content"], r.get("model", model)


def call_anthropic(model, system, user):
    body = {"model": model, "temperature": SETTINGS["temperature"], "max_tokens": SETTINGS["max_tokens"],
            "system": system, "messages": [{"role": "user", "content": user}]}
    req = urllib.request.Request("https://api.anthropic.com/v1/messages", data=json.dumps(body).encode(),
                                 headers={"x-api-key": os.environ["ANTHROPIC_API_KEY"],
                                          "anthropic-version": "2023-06-01", "content-type": "application/json"})
    r = json.load(urllib.request.urlopen(req, timeout=120))
    return "".join(b.get("text", "") for b in r["content"]), r.get("model", model)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--provider", choices=["openai", "anthropic"], required=True)
    ap.add_argument("--model", required=True)
    a = ap.parse_args()
    call = call_openai if a.provider == "openai" else call_anthropic
    prompts = [json.loads(l) for l in open(os.path.join(ROOT, "data", "prompts.jsonl"))]
    os.makedirs(os.path.join(ROOT, "outputs"), exist_ok=True)
    day = datetime.date.today().isoformat()
    path = os.path.join(ROOT, "outputs", f"runs-{re.sub(r'[^A-Za-z0-9._-]', '_', a.model)}-{day}.jsonl")
    with open(path, "w") as f:
        for p in prompts:
            text, served = call(a.model, p["system"], p["user"])
            f.write(json.dumps({**p, "provider": a.provider, "model_requested": a.model, "model_served": served,
                                "settings": SETTINGS, "run_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
                                "raw_answer": text}) + "\n")
            print(p["case_id"], "run", p["run"], "->", text.replace("\n", " | ")[:80])
            time.sleep(0.5)
    print("saved", path)


if __name__ == "__main__":
    main()

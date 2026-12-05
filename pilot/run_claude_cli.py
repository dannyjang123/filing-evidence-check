"""Runs all 36 pilot prompts through the Claude Code CLI (`claude -p`) on your own machine,
using your existing Claude Code sign-in. Standalone: Python 3 standard library only.

What it does
- One `claude -p` call per prompt, each a fresh session (no --continue/--resume; session
  persistence is turned off where the CLI supports it).
- The pilot's system prompt replaces Claude Code's default one (--system-prompt).
- Tools, MCP servers, and settings files are disabled where the CLI supports it, and every
  call runs from an empty temporary folder so no project context (CLAUDE.md etc.) loads.
- The model is pinned for the whole run (--model, default "sonnet"); the exact model
  version actually served is read from the CLI's JSON output and saved.
- Temperature and output-token cap cannot be set through the CLI; they are recorded as
  uncontrolled.
- ANTHROPIC_API_KEY / ANTHROPIC_AUTH_TOKEN are removed from the child environment so the
  run uses your Claude Code sign-in, not pay-as-you-go API billing. Nothing is printed
  about your account or credentials.
- Transient failures are retried with backoff. If the CLI reports a usage limit, the run
  stops and can be resumed later with the same command; it never switches billing.
- Finishes only when every prompt has exactly one genuine, non-empty response.

Usage (from the repo folder):
  python3 pilot/run_claude_cli.py            # resumes automatically if interrupted
  python3 pilot/run_claude_cli.py --model opus
Output: outputs/runs-claude-code-cli-<date>.jsonl and outputs/run-meta-claude-code-cli-<date>.json
Then: python3 pilot/score.py outputs/runs-claude-code-cli-<date>.jsonl
"""
import argparse, datetime, glob, hashlib, json, os, shutil, subprocess, sys, tempfile, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIMIT_WORDS = ("usage limit", "rate limit reached", "limit reached", "out of extra usage", "credit balance")


def help_text(claude):
    try:
        return subprocess.run([claude, "--help"], capture_output=True, text=True, timeout=60).stdout
    except Exception:
        return ""


def build_flags(h, model):
    """Use each isolation flag only if this CLI version lists it."""
    wanted = [
        ("--output-format", ["--output-format", "json"]),
        ("--model", ["--model", model]),
        ("--system-prompt", None),  # added per prompt
        ("--tools", ["--tools", ""]),
        ("--max-turns", ["--max-turns", "1"]),
        ("--no-session-persistence", ["--no-session-persistence"]),
        ("--strict-mcp-config", ["--strict-mcp-config"]),
        ("--setting-sources", ["--setting-sources", ""]),
    ]
    applied, missing = [], []
    for name, args in wanted:
        if name in h:
            applied.append(name)
        else:
            missing.append(name)
    flags = []
    for name, args in wanted:
        if name in applied and args:
            flags += args
    return flags, applied, missing


def call(claude, flags, system, user, env, cwd):
    cmd = [claude, "-p", user] + flags + (["--system-prompt", system] if system else [])
    p = subprocess.run(cmd, capture_output=True, text=True, timeout=300, env=env, cwd=cwd)
    out = (p.stdout or "").strip()
    try:
        j = json.loads(out)
    except Exception:
        j = None
    return p.returncode, j, out, (p.stderr or "").strip()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", default="sonnet")
    ap.add_argument("--claude", default=shutil.which("claude") or "claude")
    a = ap.parse_args()
    if not shutil.which(a.claude) and not os.path.exists(a.claude):
        sys.exit("Claude Code CLI not found on PATH. Install it or pass --claude /path/to/claude.")

    version = subprocess.run([a.claude, "--version"], capture_output=True, text=True).stdout.strip()
    h = help_text(a.claude)
    flags, applied, missing = build_flags(h, a.model)
    if "--system-prompt" not in applied or "--output-format" not in applied:
        sys.exit("This Claude Code version lacks --system-prompt or --output-format json; please update Claude Code.")

    env = {k: v for k, v in os.environ.items() if k not in ("ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN")}
    workdir = tempfile.mkdtemp(prefix="fec-empty-")
    prompts = [json.loads(l) for l in open(os.path.join(ROOT, "data", "prompts.jsonl"))]
    os.makedirs(os.path.join(ROOT, "outputs"), exist_ok=True)

    existing = sorted(glob.glob(os.path.join(ROOT, "outputs", "runs-claude-code-cli-*.jsonl")))
    path = existing[-1] if existing else os.path.join(ROOT, "outputs", f"runs-claude-code-cli-{datetime.date.today().isoformat()}.jsonl")
    done = {}
    if os.path.exists(path):
        for l in open(path):
            r = json.loads(l)
            if r.get("raw_answer", "").strip():
                done[(r["case_id"], r["run"])] = r

    settings = None
    _settings = lambda: {"temperature": "uncontrolled (not settable in Claude Code CLI)",
                "max_tokens": "uncontrolled (not settable in Claude Code CLI)",
                "model_flag": a.model, "cli_flags_applied": applied, "cli_flags_unavailable": missing,
                "fresh_session_per_prompt": True, "cwd": "empty temporary folder",
                "billing": "Claude Code sign-in (API key variables removed from environment)"}

    # Smoke test one real prompt; if an optional isolation flag is rejected, drop it and record that.
    optional = ["--setting-sources", "--strict-mcp-config", "--no-session-persistence", "--max-turns", "--tools"]
    first = prompts[0]
    while True:
        code, j, out, err = call(a.claude, flags, first["system"], first["user"], env, workdir)
        if j and not j.get("is_error") and (j.get("result") or "").strip():
            break
        if any(w in (out + " " + err).lower() for w in LIMIT_WORDS):
            sys.exit("Stopped before starting: Claude Code reported a usage limit. Try again later.")
        drop = next((o for o in optional if o in applied and o in (out + " " + err)), None) or next((o for o in optional if o in applied), None)
        if not drop:
            sys.exit(f"Smoke test failed (exit {code}): {(err or out)[:300]}")
        applied.remove(drop); missing.append(drop + " (rejected by this CLI version)")
        flags, _, _ = build_flags(" ".join(applied), a.model)
    settings = _settings()
    print(f"Claude Code {version}. Flags applied: {', '.join(applied)}" + (f". Not available: {', '.join(missing)}" if missing else ""))
    print(f"Saving to {os.path.relpath(path, ROOT)}  ({len(done)}/{len(prompts)} already done)")

    with open(path, "w") as f:
        for r in done.values():
            f.write(json.dumps(r) + "\n")
        for p in prompts:
            k = (p["case_id"], p["run"])
            if k in done:
                continue
            rec = None
            for attempt in range(1, 6):
                code, j, out, err = call(a.claude, flags, p["system"], p["user"], env, workdir)
                text = (j or {}).get("result", "") if j else ""
                blob = (out + " " + err).lower()
                if j and not j.get("is_error") and text.strip():
                    usage = j.get("modelUsage") or {}
                    rec = {**p, "prompt_sha256": hashlib.sha256((p["system"] + "\n\n" + p["user"]).encode()).hexdigest(),
                           "provider": "Claude Code CLI", "model_requested": a.model,
                           "model_served": ", ".join(sorted(usage)) or j.get("model") or "unknown",
                           "cli_version": version, "settings": settings,
                           "run_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
                           "attempts": attempt, "session_id": j.get("session_id"),
                           "api_meta": {"num_turns": j.get("num_turns"), "duration_ms": j.get("duration_ms"),
                                        "usage": j.get("usage"), "subtype": j.get("subtype")},
                           "raw_answer": text}
                    break
                if any(w in blob for w in LIMIT_WORDS):
                    f.flush()
                    sys.exit(f"Stopped: Claude Code reported a usage limit after {len(done)}/{len(prompts)} prompts. "
                             "Run the same command again later to resume. No billing settings were changed.")
                time.sleep(min(60, 3 * 2 ** attempt))
            if rec is None:
                sys.exit(f"Stopped: {p['case_id']} run {p['run']} failed 5 times (exit {code}). Run again to resume.")
            f.write(json.dumps(rec) + "\n"); f.flush()
            done[k] = rec
            print(f"{len(done):2d}/36 {p['case_id']} run {p['run']} -> {rec['raw_answer'].strip().replace(chr(10), ' | ')[:70]}")

    missing_resp = [k for k in ((p["case_id"], p["run"]) for p in prompts) if not done.get(k, {}).get("raw_answer", "").strip()]
    if missing_resp:
        sys.exit(f"Incomplete: missing {missing_resp}")
    served = sorted({r["model_served"] for r in done.values()})
    meta = {"provider": "Claude Code CLI", "cli_version": version, "model_requested": a.model, "model_served": served,
            "settings": settings, "prompts": len(prompts), "valid_responses": len(done),
            "runs_file": os.path.relpath(path, ROOT),
            "first_request": min(r["run_at"] for r in done.values()), "last_request": max(r["run_at"] for r in done.values())}
    with open(path.replace("runs-", "run-meta-").replace(".jsonl", ".json"), "w") as f:
        json.dump(meta, f, indent=2)
    print(f"Done: {len(done)}/{len(prompts)} genuine responses. Model served: {', '.join(served)}. Tell Claude 'done'.")


if __name__ == "__main__":
    main()

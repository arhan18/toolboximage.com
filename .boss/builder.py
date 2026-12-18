#!/usr/bin/env python3
"""Boss Mode builder: run a free OpenCode model on a brief, write only allowlisted files.

Usage:
  python3 .boss/builder.py <brief.md> --only a.ts,b.ts --primary-model <id>
      [--fallback-model <id> --fallback2-model <id> --fallback3-model <id>] [--timeout 90] [--ignore-cooldown]
  With no --primary-model the chain comes from .boss/chain.txt.
  A model that hits a usage limit (6h), times out (20min), is rate-limited (10min) or drops the connection (5min)
  is skipped by later runs until its cooldown ends (.boss/runs/cooldown.json).
"""
import argparse, json, os, re, subprocess, sys, tempfile, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RUNS = ROOT / ".boss" / "runs"
ANSI = re.compile(r"\x1b\[[0-9;]*[A-Za-z]")
BLOCK = re.compile(r"^=== FILE: (.+?) ===\n(.*?)\n?^=== END ===", re.S | re.M)
COOLDOWN_FILE = RUNS / "cooldown.json"
LIMIT = re.compile(r"usage limit|limit reached|quota|exceeded your", re.I)
RATE = re.compile(r"429|rate.?limit|too many requests", re.I)
CONN = re.compile(r"ECONNRESET|ETIMEDOUT|ENOTFOUND|socket connection was closed", re.I)


def load_cooldowns():
    try:
        d = json.loads(COOLDOWN_FILE.read_text())
    except Exception:
        return {}
    now = time.time()
    return {m: t for m, t in d.items() if t > now}


def save_cooldowns(d):
    RUNS.mkdir(parents=True, exist_ok=True)
    COOLDOWN_FILE.write_text(json.dumps(d))


def cooldown_seconds(out, rc):
    if rc == "TIMEOUT":
        return 1200
    if LIMIT.search(out):
        return 21600
    if RATE.search(out):
        return 600
    if CONN.search(out):
        return 300
    return 0


FALLBACK_HINT = re.compile(
    r"429|rate.?limit|usage limit|quota|too many requests|promo|unavailable|overloaded|Error:",
    re.I,
)


FENCE = re.compile(r"\A```[\w+-]*\n(.*?)\n?```\s*\Z", re.S)


def unfence(body):
    m = FENCE.match(body.strip("\n"))
    return m.group(1) if m else body


def safe_path(rel, allow):
    rel = rel.strip().replace("\\", "/")
    if rel not in allow:
        return None
    p = (ROOT / rel).resolve()
    if ROOT not in p.parents:
        return None
    return p


LEAN = Path(__file__).resolve().parent / "xdg"  # lean opencode config: providers only, about 63 KB request instead of 457 KB
LEAN_ENV = dict(os.environ, XDG_CONFIG_HOME=str(LEAN), OPENCODE_DISABLE_CLAUDE_CODE="1") if (LEAN / "opencode/opencode.json").exists() else None


def with_effort(model, effort):
    """Append #low / #medium when the lean config defines that variant for the model."""
    if not effort or LEAN_ENV is None or model.startswith(("agy:", "freellmapi/")):
        return model
    try:
        cfg = json.loads((LEAN / "opencode/opencode.json").read_text())
        prov, name = model.split("/", 1)
        if effort in (cfg["provider"][prov]["models"][name].get("variants") or {}):
            return f"{model}#{effort}"
    except Exception:
        pass
    return model


def run_model(model, text, timeout, title, effort="medium"):
    # empty temp cwd: worker cannot see or touch the project
    with tempfile.TemporaryDirectory() as d:
        if model.startswith("agy:"):  # Gemini via Antigravity CLI, read-only plan mode, same FILE-block protocol
            return subprocess.run(
                ["agy", "-p", text, "--model", model[4:], "--effort", "medium", "--mode", "plan"],
                capture_output=True, text=True, timeout=timeout, cwd=d,
            )
        return subprocess.run(
            ["opencode", "run"] + (["--standalone"] if model.startswith("freellmapi/") or LEAN_ENV else []) + ["--model", with_effort(model, effort), "--title", title, text],
            capture_output=True, text=True, timeout=timeout, cwd=d, env=LEAN_ENV,
        )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("brief")
    ap.add_argument("--only", required=True)
    ap.add_argument("--primary-model")
    ap.add_argument("--chain-file", default=str(Path(__file__).resolve().parent / "chain.txt"))
    ap.add_argument("--fallback-model")
    ap.add_argument("--fallback2-model")
    ap.add_argument("--fallback3-model")
    ap.add_argument("--timeout", type=int, default=90)
    ap.add_argument("--ignore-cooldown", action="store_true")
    ap.add_argument("--effort", choices=["low", "medium"], default="medium", help="reasoning level for models with variants (default medium; low only for trivial verbatim files; never high)")
    a = ap.parse_args()

    allow = {x.strip() for x in a.only.split(",") if x.strip()}
    brief = Path(a.brief).read_text()
    if a.primary_model:
        chain = [m for m in (a.primary_model, a.fallback_model, a.fallback2_model, a.fallback3_model) if m]
    else:  # default: the global worker order from chain.txt
        chain = [l.strip() for l in Path(a.chain_file).read_text().splitlines() if l.strip() and not l.lstrip().startswith("#")]
    # "model @150" in chain.txt gives that model its own timeout in seconds
    tmo = {}
    for i, m in enumerate(chain):
        if " @" in m:
            m, t = m.split(" @", 1)
            chain[i] = m.strip()
            tmo[chain[i]] = int(t)
    RUNS.mkdir(parents=True, exist_ok=True)
    name = Path(a.brief).stem
    cool = {} if a.ignore_cooldown else load_cooldowns()
    skipped = [m for m in chain if m in cool]
    if skipped:
        live = [m for m in chain if m not in cool]
        if live:
            for m in skipped:
                print(f"SKIP {m} (cooldown {round((cool[m] - time.time()) / 60)}m left)", file=sys.stderr)
            chain = live
        else:
            print("All models are cooling down; trying the full chain anyway", file=sys.stderr)

    for attempt, model in enumerate(chain, 1):
        t0 = time.time()
        try:
            r = run_model(model, brief, tmo.get(model, a.timeout), f"boss-{name}", a.effort)
            out, rc = ANSI.sub("", (r.stdout or "") + "\n" + (r.stderr or "")), r.returncode
        except subprocess.TimeoutExpired as e:
            out, rc = ANSI.sub("", ((e.stdout or b"").decode() if isinstance(e.stdout, bytes) else (e.stdout or ""))) + "\nTIMEOUT", "TIMEOUT"
        secs = round(time.time() - t0, 1)
        (RUNS / f"{name}-{attempt}-{int(time.time())}.txt").write_text(f"model={model} rc={rc} secs={secs}\n\n{out}")

        blocks = BLOCK.findall(out)
        if blocks:
            written = 0
            for rel, body in blocks:
                p = safe_path(rel, allow)
                if p is None:
                    print(f"REFUSED {rel.strip()} (not in --only)", file=sys.stderr)
                    continue
                p.parent.mkdir(parents=True, exist_ok=True)
                body = unfence(body)
                p.write_text(body.rstrip("\n") + "\n")
                print(f"WROTE {p.relative_to(ROOT)} ({body.count(chr(10)) + 1} lines)")
                written += 1
            if written:
                print(f"STATS model={model} seconds={secs} files={written}")
                return 0
        # fallback only on quota/rate-limit/timeout/provider error
        cs = cooldown_seconds(out, rc)
        if cs:
            cool = load_cooldowns()
            cool[model] = time.time() + cs
            save_cooldowns(cool)
        reason = "timeout" if rc == "TIMEOUT" else ("provider error" if FALLBACK_HINT.search(out) or rc != 0 else "no FILE blocks")
        print(f"FALLBACK from {model}: {reason}", file=sys.stderr)

    print("ALL MODELS FAILED. See .boss/runs/", file=sys.stderr)
    return 1


if __name__ == "__main__":
    sys.exit(main())

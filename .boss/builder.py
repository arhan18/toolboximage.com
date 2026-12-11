#!/usr/bin/env python3
"""Boss Mode builder: run a free OpenCode model on a brief, write only allowlisted files.

Usage:
  python3 .boss/builder.py <brief.md> --only a.ts,b.ts --primary-model <id>
      [--fallback-model <id> --fallback2-model <id> --fallback3-model <id>] [--timeout 180]
"""
import argparse, os, re, subprocess, sys, tempfile, time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RUNS = ROOT / ".boss" / "runs"
ANSI = re.compile(r"\x1b\[[0-9;]*[A-Za-z]")
BLOCK = re.compile(r"^=== FILE: (.+?) ===\n(.*?)\n?^=== END ===", re.S | re.M)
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


def run_model(model, text, timeout, title):
    # empty temp cwd: worker cannot see or touch the project
    with tempfile.TemporaryDirectory() as d:
        return subprocess.run(
            ["opencode", "run", "--model", model, "--title", title, text],
            capture_output=True, text=True, timeout=timeout, cwd=d,
        )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("brief")
    ap.add_argument("--only", required=True)
    ap.add_argument("--primary-model", required=True)
    ap.add_argument("--fallback-model")
    ap.add_argument("--fallback2-model")
    ap.add_argument("--fallback3-model")
    ap.add_argument("--timeout", type=int, default=180)
    a = ap.parse_args()

    allow = {x.strip() for x in a.only.split(",") if x.strip()}
    brief = Path(a.brief).read_text()
    chain = [m for m in (a.primary_model, a.fallback_model, a.fallback2_model, a.fallback3_model) if m]
    RUNS.mkdir(parents=True, exist_ok=True)
    name = Path(a.brief).stem

    for attempt, model in enumerate(chain, 1):
        t0 = time.time()
        try:
            r = run_model(model, brief, a.timeout, f"boss-{name}")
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
        reason = "timeout" if rc == "TIMEOUT" else ("provider error" if FALLBACK_HINT.search(out) or rc != 0 else "no FILE blocks")
        print(f"FALLBACK from {model}: {reason}", file=sys.stderr)

    print("ALL MODELS FAILED. See .boss/runs/", file=sys.stderr)
    return 1


if __name__ == "__main__":
    sys.exit(main())

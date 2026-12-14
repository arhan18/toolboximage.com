#!/usr/bin/env python3
"""Hydrogen writes, Neon reviews (read-only, own reasoning), loop until Neon approves (max 3 rounds).
Usage: run-loop.py <brief-basename> <only-file> [--verify "<shell cmd>"] [--simple]
--simple: Hydrogen only, no Neon review (verbatim/config files)."""
import argparse, re, subprocess, tempfile, time
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
BLOCK = re.compile(r"^=== FILE: (.+?) ===\n(.*?)\n?^=== END ===", re.S | re.M)
FENCE = re.compile(r"\A```[\w+-]*\n(.*?)\n?```\s*\Z", re.S)
W, R = "gemini-4-hydrogen", "gemini-4-neon"
ap = argparse.ArgumentParser(); ap.add_argument("name"); ap.add_argument("only")
ap.add_argument("--verify", default=""); ap.add_argument("--simple", action="store_true"); ap.add_argument("--rounds", type=int, default=3)
a = ap.parse_args()
B = ROOT / ".boss/briefs"; RUNS = ROOT / ".boss/runs"; RUNS.mkdir(exist_ok=True)
brief = (B / "_rules.md").read_text() + "\n\n" + (B / f"{a.name}.md").read_text()

def agy(model, prompt, tag):
    with tempfile.TemporaryDirectory() as d:
        try:
            r = subprocess.run(["agy", "-p", prompt, "--model", model, "--effort", "medium", "--mode", "plan"],
                               capture_output=True, text=True, timeout=480, cwd=d)
            out = r.stdout + "\n" + r.stderr
        except subprocess.TimeoutExpired:
            out = "TIMEOUT"
    (RUNS / f"{a.name}.{tag}.txt").write_text(out); return out

def extract(out):
    for path, body in BLOCK.findall(out):
        if path.strip() == a.only:
            m = FENCE.match(body.strip("\n")); return (m.group(1) if m else body).rstrip("\n") + "\n"
    return None

def verify():
    if not a.verify: return "(no verify command)"
    r = subprocess.run(a.verify, shell=True, capture_output=True, text=True, cwd=ROOT, timeout=300)
    txt = re.sub(r"\x1b\[[0-9;]*m", "", r.stdout + r.stderr)
    return f"exit={r.returncode}\n" + txt[-3500:]

def log(msg):
    with open(ROOT / ".boss/LOG.md", "a") as f: f.write(msg + "\n")

NOTOOLS = "Do not use tools, do not delegate to subagents or other models, do not read or write files. Write the code yourself.\n\n"
feedback, t0 = "", time.time()
for rnd in range(1, a.rounds + 1):
    p = NOTOOLS + brief
    if feedback:
        prev = (ROOT/a.only).read_text() if (ROOT/a.only).exists() else "(none)"
        p += f"\n\n# Your previous attempt\n=== FILE: {a.only} ===\n{prev}=== END ===\n\n# Reviewer findings to fix (fix only these, keep everything else)\n{feedback}\n"
    code = extract(agy(W, p, f"r{rnd}.hydrogen"))
    if code is None:
        feedback = feedback or "Previous reply had no === FILE block. Reply with exactly one === FILE: " + a.only + " === block."
        print(f"round {rnd}: hydrogen gave no block"); continue
    out = ROOT / a.only; out.parent.mkdir(parents=True, exist_ok=True); out.write_text(code)
    v = verify()
    if a.simple:
        status = "ok" if v.startswith("exit=0") or not a.verify else "verify-fail"
        log(f"| {a.name} | hydrogen | {rnd} | {status} | {round(time.time()-t0)} | {a.only} | simple |"); print(f"{status} {a.only}\n{v[-600:]}"); raise SystemExit(0 if status == "ok" else 1)
    rp = ("You are the reviewer. Review with your own reasoning only. Do not delegate to subagents, OpenCode, or other models. Do not use tools.\n"
          "Check the file against the brief: correctness, every requirement and exact value in the brief, types, edge cases, security. "
          "If the verify output shows failures, they are findings.\n"
          "Reply with the single word APPROVED on the first line if it is correct and complete. Otherwise reply FIX on the first line, then at most 8 findings, one line each: [high/med/low] location - problem - exact fix. No praise.\n\n"
          f"# Brief\n{brief}\n\n# File\n=== FILE: {a.only} ===\n{code}=== END ===\n\n# Verify output\n{v}\n")
    rev = agy(R, rp, f"r{rnd}.neon").strip()
    first = rev.splitlines()[0].strip() if rev else ""
    if first.startswith("APPROVED") and (not a.verify or v.startswith("exit=0")):
        log(f"| {a.name} | hydrogen+neon | {rnd} | approved | {round(time.time()-t0)} | {a.only} | loop |")
        print(f"APPROVED round {rnd} {a.only} {round(time.time()-t0)}s"); raise SystemExit(0)
    feedback = rev if not first.startswith("APPROVED") else "Verify failed:\n" + v
    print(f"round {rnd}: neon -> FIX\n{feedback[:800]}")
log(f"| {a.name} | hydrogen+neon | {a.rounds} | NOT approved | {round(time.time()-t0)} | {a.only} | loop |")
print(f"NOT APPROVED after {a.rounds} rounds: {a.only}\nlast findings:\n{feedback[:1500]}"); raise SystemExit(1)

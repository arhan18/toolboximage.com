#!/usr/bin/env bash
# Read-only Neon review. Usage: bash .boss/neon.sh "<focused review prompt naming the files>"
set -eu
cd "$(dirname "$0")/.."
RULES="Rules for this review: do the review yourself with your own reasoning. Do not delegate to subagents, other models, OpenCode, or any external tool. Only read files; do not edit, create, or run anything. Report at most 12 findings, most severe first, one line each: [high/med/low] file:section - problem - fix. No praise."
agy -p "$RULES

$1" --model gemini-4-neon --effort medium --mode plan

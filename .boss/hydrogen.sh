#!/usr/bin/env bash
# Gemini 4 Hydrogen (Medium) worker via agy. Edits exactly one file named in the brief.
# Usage: bash .boss/hydrogen.sh <brief.md> <out/path>
set -u
cd "$(dirname "$0")/.."
RULES="You are a code worker. Edit ONLY the file $2 in this project. Do not create, edit, delete or run anything else. Do not delegate to subagents or other models. Do not install packages. Follow the brief exactly; change nothing it does not ask for."
agy -p "$RULES

$(cat "$1")" --model gemini-4-hydrogen-medium --mode accept-edits
find . -name '._*' -not -path './node_modules/*' -delete 2>/dev/null

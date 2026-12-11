#!/usr/bin/env bash
# 0-token sanity checks. Exit non-zero on failure. Extend per project.
set -u
cd "$(dirname "$0")/.."
fail=0
files=$(git ls-files -m -o --exclude-standard 2>/dev/null | grep -Ev '^\.boss/|\.md$|\.lock$' || true)
for f in $files; do
  [ -f "$f" ] || continue
  if grep -nEi 'lorem ipsum|TODO|FIXME|placeholder|your text here' "$f" >/dev/null 2>&1; then
    echo "PLACEHOLDER in $f"; grep -nEi 'lorem ipsum|TODO|FIXME|placeholder|your text here' "$f" | head -3; fail=1
  fi
done
[ $fail -eq 0 ] && echo "check.sh OK"
exit $fail

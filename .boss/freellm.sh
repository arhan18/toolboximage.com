#!/usr/bin/env bash
# FreeLLMAPI local router (last-resort worker models). Usage: bash .boss/freellm.sh start|stop|status
D=/Volumes/Arhan/Claude/tools/freellmapi
export PATH="$HOME/.nvm/versions/node/v22.23.1/bin:$PATH"
case "${1:-status}" in
  start) cd "$D" && { curl -s -o /dev/null http://127.0.0.1:3001/v1/models && echo "already running" || { nohup npm run dev > run.log 2>&1 & sleep 20; echo "started; dashboard http://localhost:5173"; }; } ;;
  stop) for p in 3001 5173; do for pid in $(lsof -tiTCP:$p -sTCP:LISTEN 2>/dev/null); do case "$(lsof -p $pid -a -d cwd -Fn | grep '^n' | cut -c2-)" in $D*) kill $pid;; esac; done; done; echo stopped ;;
  status) lsof -iTCP -sTCP:LISTEN -P 2>/dev/null | grep -E ':3001|:5173' || echo "not running" ;;
esac

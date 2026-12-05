#!/bin/bash
# install-freeze-recorder.sh — switch the freeze recorder (scripts/ops/freeze-recorder.js) on or off
# in the live website process.
#
# Run on the server from the git checkout:  bash scripts/ops/install-freeze-recorder.sh
#   --remove   switch it off (deletes the installed copy, reloads)
#
# How it loads: frontend/next.config.js requires /usr/local/lib/lcs/freeze-recorder.js when that
# file exists and the process is the pm2-run `next start`. The copy lives OUTSIDE the repo so a
# later git pull can never break a start. (NODE_OPTIONS does not work: in pm2 cluster mode the
# app env reaches process.env after Node has started.) A plain `pm2 reload` (zero downtime)
# applies either change. Records go to /var/log/lcs-freeze/.
set -euo pipefail
SRC="$(cd "$(dirname "$0")" && pwd)"
LIB=/usr/local/lib/lcs
APP=lessoncraftstudio
LIVE_CFG=/opt/lessoncraftstudio/frontend/releases/current/next.config.js

if [ "${1:-}" = "--remove" ]; then
  rm -f "$LIB/freeze-recorder.js" "$LIB/freeze-recorder-worker.js"
  pm2 reload "$APP" --kill-timeout 3000
  echo "freeze recorder switched off (logs kept in /var/log/lcs-freeze)"
  exit 0
fi

if ! grep -q "freeze-recorder.js" "$LIVE_CFG"; then
  echo "!!! the live release's next.config.js has no freeze-recorder hook yet — it arrives with the next deploy" >&2
  exit 1
fi
mkdir -p "$LIB" /var/log/lcs-freeze
cp "$SRC/freeze-recorder.js" "$SRC/freeze-recorder-worker.js" "$LIB/"
node -e "require('$LIB/freeze-recorder.js')"   # syntax check; inert outside pm2 (no pm_id)

pm2 reload "$APP" --kill-timeout 3000
sleep 10
PID=$(pm2 pid "$APP")
if grep -q "pid=$PID recorder on" /var/log/lcs-freeze/freeze.log 2>/dev/null; then
  echo "OK freeze recorder running in pid $PID"
else
  echo "!!! recorder did not report in from pid $PID — check: tail /var/log/lcs-freeze/freeze.log" >&2
  exit 1
fi
CODE=$(curl -s -o /dev/null -w "%{http_code}" -m 15 --resolve www.lessoncraftstudio.com:443:127.0.0.1 https://www.lessoncraftstudio.com/en)
echo "site /en -> $CODE"
[ "$CODE" = "200" ] || { echo "!!! site not answering 200 — run: bash $0 --remove" >&2; exit 1; }

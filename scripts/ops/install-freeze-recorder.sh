#!/bin/bash
# install-freeze-recorder.sh — load scripts/ops/freeze-recorder.js into the live website process.
#
# Run on the server from the git checkout:  bash scripts/ops/install-freeze-recorder.sh
#   --remove   take it out again (reload without NODE_OPTIONS)
#
# The files are copied OUTSIDE the repo (/usr/local/lib/lcs) so a later git pull that moves or
# deletes them can never make `node --require` fail at the next start. pm2 keeps NODE_OPTIONS in
# the app's stored env, so deploy.sh's own `pm2 reload --update-env` carries it forward.
# Records go to /var/log/lcs-freeze/ (freeze.log + freeze-<time>.txt/.cpuprofile).
set -euo pipefail
SRC="$(cd "$(dirname "$0")" && pwd)"
LIB=/usr/local/lib/lcs
APP=lessoncraftstudio

if [ "${1:-}" = "--remove" ]; then
  pm2 unset "$APP" NODE_OPTIONS >/dev/null 2>&1 || true
  env -u NODE_OPTIONS pm2 reload "$APP" --kill-timeout 3000
  echo "freeze recorder removed from the running process (files left in $LIB)"
  exit 0
fi

mkdir -p "$LIB" /var/log/lcs-freeze
cp "$SRC/freeze-recorder.js" "$SRC/freeze-recorder-worker.js" "$LIB/"
node -e "require('$LIB/freeze-recorder.js')" # syntax check; inert outside pm2 (no pm_id)

NODE_OPTIONS="--require $LIB/freeze-recorder.js" pm2 reload "$APP" --update-env --kill-timeout 3000
sleep 8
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

#!/bin/bash
# run-seo-watch.sh — the daily cron entry of scripts/seo/seo-watch.js (05:40). Loads the mail settings, keeps its log short.
#   install (once, idempotent):  bash scripts/seo/run-seo-watch.sh --install
set -u
ROOT=/opt/lessoncraftstudio
LOG=/var/log/lcs-seo-watch.log
if [ "${1:-}" = "--install" ]; then
    LINE="40 5 * * * bash $ROOT/scripts/seo/run-seo-watch.sh"
    crontab -l | grep -qF "scripts/seo/run-seo-watch.sh" || { crontab -l > /root/crontab-before-seo-watch.txt; { crontab -l; echo "$LINE"; } | crontab -; }
    crontab -l | grep -F "run-seo-watch.sh"
    exit $?
fi
cd "$ROOT" || exit 1
set -a; . "$ROOT/frontend/.env.production"; set +a
flock -n /var/lock/lcs-seo-watch.lock node "$ROOT/scripts/seo/seo-watch.js" "$@" 2>&1 | tee -a "$LOG"
RC=${PIPESTATUS[0]}
[ "$(stat -c %s "$LOG" 2>/dev/null || echo 0)" -gt 2097152 ] && tail -n 3000 "$LOG" > "$LOG.tmp" && mv "$LOG.tmp" "$LOG"
exit "$RC"

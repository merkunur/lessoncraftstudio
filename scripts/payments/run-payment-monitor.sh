#!/bin/bash
# run-payment-monitor.sh <--quick|--reconcile|--checkout> — the cron entry for scripts/payments/payment-monitor.js.
# Loads the site's settings, runs the check, appends to /var/log/lcs-payment-monitor.log and keeps that log short
# (the newest 3,000 lines once it passes 2 MB: every file a script writes has an expiry, CLAUDE.md §A.14.12).
# Installed by server-scripts/install-payment-monitor.sh.
set -u
ROOT=/opt/lessoncraftstudio
LOG=/var/log/lcs-payment-monitor.log
cd "$ROOT" || exit 1
set -a; . "$ROOT/frontend/.env.production"; set +a
node "$ROOT/scripts/payments/payment-monitor.js" "$@" >> "$LOG" 2>&1
RC=$?
if [ "$(stat -c %s "$LOG" 2>/dev/null || echo 0)" -gt 2097152 ]; then
    tail -n 3000 "$LOG" > "$LOG.tmp" && mv "$LOG.tmp" "$LOG"
fi
exit $RC

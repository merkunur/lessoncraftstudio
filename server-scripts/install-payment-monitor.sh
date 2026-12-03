#!/bin/bash
# install-payment-monitor.sh — put the payment monitor on root's crontab (idempotent; 2026-12-03 payment review).
#   every 15 min  --quick      webhook reachable, site up, key + prices right, clock, failed events
#   hourly (:07)  --reconcile  compare every live Stripe subscription with the database and repair
#   daily 06:23   --checkout   open + close a live checkout page per plan
# Re-running replaces the block (between the BEGIN/END markers) and changes nothing else.
#   bash server-scripts/install-payment-monitor.sh            install / update
#   bash server-scripts/install-payment-monitor.sh --remove   take it off again
set -eu
RUN="bash /opt/lessoncraftstudio/scripts/payments/run-payment-monitor.sh"
BEGIN="# BEGIN lcs-payment-monitor"
END="# END lcs-payment-monitor"
CURRENT=$(crontab -l 2>/dev/null || true)
CLEAN=$(printf '%s\n' "$CURRENT" | sed "/^$BEGIN\$/,/^$END\$/d")
if [ "${1:-}" = "--remove" ]; then
    printf '%s\n' "$CLEAN" | crontab -
    echo "payment monitor removed from root's crontab"
    exit 0
fi
BLOCK="$BEGIN
*/15 * * * * $RUN --quick
7 * * * * $RUN --reconcile
23 6 * * * $RUN --checkout
$END"
printf '%s\n%s\n' "$CLEAN" "$BLOCK" | sed '/^$/N;/^\n$/D' | crontab -
mkdir -p /var/lib/lcs-alerts
echo "payment monitor installed:"
crontab -l | sed -n "/^$BEGIN\$/,/^$END\$/p"

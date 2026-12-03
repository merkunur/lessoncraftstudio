#!/bin/bash
# preflip-payment-gate.sh — test the payment system on the NEW release BEFORE it goes live (deploy.sh, pre-switch).
#
# The old after-switch canary could only warn: by then the new code was already serving real buyers. This starts the
# staged release on 127.0.0.1:3099 (not reachable from outside; the live site keeps serving on 3000), runs the full
# payment canary against it (Lemon Squeezy + Stripe webhooks, renewals, failed payments, cancellations, the LS
# shutdown guard, the sandbox limit, the live webhook secret) and opens + closes a live checkout page for each plan
# at the price the pricing page shows. Any failure (after one retry) = exit 1, and deploy.sh does NOT switch.
#
#   bash scripts/payments/preflip-payment-gate.sh <release-dir>     exit 0 = pass, 1 = do not switch
set -u
REL="${1:?usage: preflip-payment-gate.sh <release-dir>}"
PORT=3099
ROOT=/opt/lessoncraftstudio
LOG=/tmp/lcs-preflip-server.log

stop_server() {
    if [ -n "${PGID:-}" ]; then kill -- "-$PGID" 2>/dev/null; sleep 2; kill -9 -- "-$PGID" 2>/dev/null; fi
    # backstop: whatever still listens on the gate port
    local P
    P=$(ss -ltnpH "sport = :$PORT" 2>/dev/null | grep -o 'pid=[0-9]*' | cut -d= -f2 | sort -u)
    [ -n "$P" ] && kill $P 2>/dev/null
    return 0
}
trap stop_server EXIT

# a leftover from an interrupted run
P=$(ss -ltnpH "sport = :$PORT" 2>/dev/null | grep -o 'pid=[0-9]*' | cut -d= -f2 | sort -u)
[ -n "$P" ] && { echo "   (stopping a leftover test server on :$PORT)"; kill $P 2>/dev/null; sleep 2; }

cd "$REL" || { echo "⛔ preflip: $REL does not exist"; exit 1; }
echo "   → starting the new release on 127.0.0.1:$PORT (not public)"
NODE_ENV=production setsid node node_modules/next/dist/bin/next start -p "$PORT" -H 127.0.0.1 > "$LOG" 2>&1 &
PGID=$!

UP=0
for i in $(seq 1 90); do
    if curl -sf --max-time 5 "http://127.0.0.1:$PORT/api/health/database" > /dev/null 2>&1; then UP=1; echo "   → up after ${i}s"; break; fi
    kill -0 "$PGID" 2>/dev/null || break
    sleep 1
done
if [ $UP -ne 1 ]; then
    echo "⛔ preflip: the new release did not start on :$PORT. Last lines of its log:"
    tail -20 "$LOG" | sed 's/^/     /'
    exit 1
fi

run_checks() {
    ( set -a; . "$REL/.env.production"; set +a
      PORT=$PORT node "$ROOT/scripts/payments/smoke-payment-webhook.js" && \
      node "$ROOT/scripts/payments/probe-checkout.js" --port=$PORT )
}

if run_checks; then
    echo "✅ Payment gate PASSED on the new release — safe to switch"
    exit 0
fi
echo "   ⚠ payment gate failed once; trying again in 10 s (a passing database or network hiccup)"
sleep 10
if run_checks; then
    echo "✅ Payment gate PASSED on the new release (second try) — safe to switch"
    exit 0
fi
echo "⛔ Payment gate FAILED twice on the new release. The live site was NOT switched and keeps running the old code."
echo "   The new release's server log: $LOG"
exit 1

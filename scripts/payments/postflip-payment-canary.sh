#!/bin/bash
# postflip-payment-canary.sh — the payment canary against the LIVE site right after the switch (deploy.sh).
#
# The pre-switch gate already tested the new code on :3099; this repeats it on :3000 because the live process is a
# different process (pm2 reload, its own env), and checks checkout too. A failure cannot un-deploy, so it is retried
# once, then printed loudly AND e-mailed to the operator (scripts/ops/notify-operator.js, key payment-canary).
# A pass clears an open alert with one "back to normal" e-mail. Always exits 0 (deploy.sh continues).
set -u
ROOT=/opt/lessoncraftstudio
ENV_FILE="$ROOT/frontend/.env.production"

run_checks() {
    ( set -a; . "$ENV_FILE"; set +a
      PORT=3000 node "$ROOT/scripts/payments/smoke-payment-webhook.js" && \
      node "$ROOT/scripts/payments/probe-checkout.js" --port=3000 ) > /tmp/lcs-postflip-canary.txt 2>&1
}

if run_checks || { sleep 15; run_checks; }; then
    tail -3 /tmp/lcs-postflip-canary.txt
    ( set -a; . "$ENV_FILE"; set +a; node "$ROOT/scripts/ops/notify-operator.js" --clear=payment-canary --subject="Payments work again after the latest deploy" ) > /dev/null 2>&1
    exit 0
fi

cat /tmp/lcs-postflip-canary.txt | tail -20
echo "   !!! PAYMENT CANARY FAILED on the live site — real purchases may NOT be working. The operator has been e-mailed."
DETAIL=$(grep -E "^\s+- |FAILED" /tmp/lcs-postflip-canary.txt | head -6 | tr '\n' ' ')
( set -a; . "$ENV_FILE"; set +a
  node "$ROOT/scripts/ops/notify-operator.js" --key=payment-canary \
    --subject="Payments may be broken after the latest deploy" \
    --line="The automatic payment test failed twice on the live site right after a deploy, so a real purchase or renewal may not be recorded." \
    --line="What it found: ${DETAIL:-see /tmp/lcs-postflip-canary.txt on the server}" \
    --line="What to do: ask Claude to look at it now. If needed, the previous version can be put back in one step (server-scripts/rollback-release.sh)." ) || \
  echo "   !!! and the alert e-mail could not be sent either"
exit 0

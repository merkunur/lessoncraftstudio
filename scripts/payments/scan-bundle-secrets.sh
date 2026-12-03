#!/bin/bash
# scan-bundle-secrets.sh — no payment secret may end up in the files browsers download (deploy.sh, after the build).
#
# Everything under .next/static is public: any visitor can read it. Next.js copies a server variable into those files
# only if client code names it (or someone prefixes it NEXT_PUBLIC_), so this never happens on purpose — but one
# careless import would publish the Stripe key or the webhook secrets to everyone. Two checks:
#   1. anything shaped like a Stripe secret key or webhook secret (rk_/sk_ live/test, whsec_),
#   2. the actual values of the server-only secrets in frontend/.env.production.
# Prints only file names, never a secret.
#
#   bash scripts/payments/scan-bundle-secrets.sh <static-dir> <env-file>    exit 0 = clean, 1 = a secret found
#   bash scripts/payments/scan-bundle-secrets.sh --poison                   proves both checks can fail
set -u

scan() {
    local DIR="$1" ENV_FILE="$2" FOUND=0
    if [ ! -d "$DIR" ]; then echo "scan-bundle-secrets: $DIR does not exist"; return 1; fi
    local HITS
    HITS=$(grep -r -l -E '(rk|sk)_(live|test)_[A-Za-z0-9]{20,}|whsec_[A-Za-z0-9]{20,}' "$DIR" 2>/dev/null | head -5)
    if [ -n "$HITS" ]; then echo "⛔ a Stripe secret key or webhook secret is in the browser files:"; echo "$HITS" | sed 's/^/     /'; FOUND=1; fi
    if [ -f "$ENV_FILE" ]; then
        for V in LCS_STRIPE_SECRET_KEY LCS_STRIPE_WEBHOOK_SECRET LCS_STRIPE_TEST_SECRET_KEY LCS_STRIPE_TEST_WEBHOOK_SECRET LEMONSQUEEZY_API_KEY LEMONSQUEEZY_WEBHOOK_SECRET SMTP_PASSWORD DATABASE_URL JWT_SECRET NEXTAUTH_SECRET; do
            VAL=$(grep -m1 "^${V}=" "$ENV_FILE" | sed "s/^${V}=//; s/^[\"']//; s/[\"']$//")
            [ ${#VAL} -lt 12 ] && continue
            HITS=$(grep -r -l -F -- "$VAL" "$DIR" 2>/dev/null | head -3)
            if [ -n "$HITS" ]; then echo "⛔ the value of ${V} is in the browser files:"; echo "$HITS" | sed 's/^/     /'; FOUND=1; fi
        done
    else
        echo "scan-bundle-secrets: $ENV_FILE not found"; return 1
    fi
    return $FOUND
}

if [ "${1:-}" = "--poison" ]; then
    T=$(mktemp -d); BAD=0
    mkdir -p "$T/static/chunks"
    printf 'LCS_STRIPE_WEBHOOK_SECRET=myownsecretvalue12345\n' > "$T/env"
    echo 'var a="hello world";' > "$T/static/chunks/a.js"
    if scan "$T/static" "$T/env" > /dev/null; then echo "PASS  clean files pass"; else echo "FAIL  clean files were flagged"; BAD=1; fi
    # a fake key, assembled here so the source never holds one key-shaped literal (GitHub push protection)
    printf 'var k="%s_%s_%s";\n' rk live ABCDEFGHIJKLMNOPQRSTUVWXYZ > "$T/static/chunks/b.js"
    if scan "$T/static" "$T/env" > /dev/null; then echo "FAIL  a key-shaped secret was not found"; BAD=1; else echo "PASS  a key-shaped secret is found"; fi
    rm -f "$T/static/chunks/b.js"
    echo 'var w="myownsecretvalue12345";' > "$T/static/chunks/c.js"
    if scan "$T/static" "$T/env" > /dev/null; then echo "FAIL  an env secret value was not found"; BAD=1; else echo "PASS  an env secret value is found"; fi
    rm -rf "$T"
    [ $BAD -eq 0 ] && echo "scan-bundle-secrets --poison: both checks catch their secret" || echo "scan-bundle-secrets --poison: a check cannot fail"
    exit $BAD
fi

scan "${1:-.next/static}" "${2:-.env.production}"
RC=$?
[ $RC -eq 0 ] && echo "✅ No payment secret in the browser files"
exit $RC

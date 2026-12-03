#!/bin/bash
# rollback-release.sh — put the previous release back live in one step (2026-12-03, payment review).
#
# deploy.sh keeps the live release + 2 previous ones under frontend/releases/. This points releases/current at the
# newest one that is not live (or the one named), reloads pm2 the same zero-downtime way deploy.sh does, waits for
# the site, then runs the payment canary against it. Nothing is deleted; run deploy.sh again to go forward.
# ⚠ An older release runs older code against today's database: fine unless a database migration happened in between.
#
#   bash server-scripts/rollback-release.sh             roll back to the newest previous release
#   bash server-scripts/rollback-release.sh <BUILD_ID>  roll back to that release
#   bash server-scripts/rollback-release.sh --list      show the releases
set -u
cd /opt/lessoncraftstudio/frontend || exit 1
CUR=$(readlink -f releases/current)

if [ "${1:-}" = "--list" ]; then
    for r in $(ls -1dt releases/*/); do
        r="${r%/}"; [ "$(basename "$r")" = "current" ] && continue
        mark=""; [ "$(readlink -f "$r")" = "$CUR" ] && mark="  ← live"
        echo "$(date -r "$r" '+%Y-%m-%d %H:%M')  $(basename "$r")$mark"
    done
    exit 0
fi

TARGET=""
if [ -n "${1:-}" ]; then
    TARGET="releases/$1"
else
    for r in $(ls -1dt releases/*/); do
        r="${r%/}"
        [ "$(basename "$r")" = "current" ] && continue
        [ "$(readlink -f "$r")" = "$CUR" ] && continue
        TARGET="$r"; break
    done
fi
if [ -z "$TARGET" ] || [ ! -f "$TARGET/.next/BUILD_ID" ]; then
    echo "⛔ no release to roll back to (${TARGET:-none found}); see --list"
    exit 1
fi

echo "Live now:    $(basename "$CUR")"
echo "Rolling back to: $(basename "$TARGET")"
ABS="$(cd "$TARGET" && pwd)"
ln -s "$ABS" releases/current.tmp
mv -T releases/current.tmp releases/current
pm2 reload lessoncraftstudio --update-env --kill-timeout 3000
pm2 save > /dev/null

for i in $(seq 1 60); do
    if curl -sf --max-time 10 http://127.0.0.1:3000/api/health/database > /dev/null 2>&1; then echo "✅ site up after ${i}s on $(basename "$TARGET")"; break; fi
    sleep 1
done
bash /opt/lessoncraftstudio/scripts/payments/postflip-payment-canary.sh

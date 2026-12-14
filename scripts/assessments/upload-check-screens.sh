#!/usr/bin/env bash
# (Stage F, T3) Uploads the SCREEN FORMS of the checks of one language from the PC to the server:
#   out/check-screens/<loc>/<check id>/<a|b>.json  →  /var/www/lcs-media/check-screens/<loc>/…  (= CHECK_SCREENS_DIR)
#
# The folder is OUTSIDE everything nginx serves: the forms hold their answers. They are read from disk by the class
# results (frontend/lib/class-results/check-screens.ts), which hand a child the form WITHOUT its answers.
#
#   bash scripts/units/upload-check-screens.sh en            upload
#   bash scripts/units/upload-check-screens.sh en --check    compare what is on the server with the PC (sizes), upload nothing
#
# Built by: node scripts/assessments/build-checks.js --loc=<loc> --screen [--year | --placement]  (needs screen-recover-index.js first)
set -euo pipefail
# one sort order on both machines: Git Bash and the server collate differently
export LC_ALL=C
LOC="${1:?usage: upload-check-screens.sh <locale> [--check]}"
MODE="${2:-}"
[[ "$LOC" =~ ^[a-z]{2}$ ]] || { echo "not a locale: $LOC"; exit 1; }
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
SRC="$ROOT/out/check-screens/$LOC"
[ -d "$SRC" ] || { echo "nothing built for $LOC ($SRC)"; exit 1; }
KEY="${USERPROFILE:-$HOME}/.ssh/id_ed25519"
HOST="root@65.108.5.250"
DEST="/var/www/lcs-media/check-screens/$LOC"

LOCAL="$(cd "$SRC" && find . -type f -name '*.json' -printf '%P %s\n' | sort)"
[ -n "$LOCAL" ] || { echo "no screen form under $SRC"; exit 1; }
remote_list() { ssh -i "$KEY" "$HOST" "if [ -d '$DEST' ]; then cd '$DEST' && find . -type f -name '*.json' -printf '%P %s\n' | LC_ALL=C sort; fi"; }

if [ "$MODE" = "--check" ]; then
  if [ "$LOCAL" = "$(remote_list)" ]; then echo "$LOC: the server holds the same $(echo "$LOCAL" | wc -l) file(s) as the PC"; exit 0; fi
  echo "$LOC: the server and the PC differ"; diff <(echo "$LOCAL") <(remote_list) || true; exit 1
fi

# pack on the PC, unpack on the server into a new folder, then swap: a reader never sees a half-written tree
TAR="$(mktemp -u).tar"
tar -C "$SRC" -cf "$TAR" $(cd "$SRC" && find . -type f -name '*.json' -printf '%P\n')
scp -q -i "$KEY" "$TAR" "$HOST:/tmp/check-screens-$LOC.tar"
rm -f "$TAR"
ssh -i "$KEY" "$HOST" "set -e; mkdir -p /var/www/lcs-media/check-screens; N='$DEST.new'; rm -rf \"\$N\"; mkdir -p \"\$N\"; tar -C \"\$N\" -xf /tmp/check-screens-$LOC.tar; rm -f /tmp/check-screens-$LOC.tar; chown -R lcs-media:lcs-media \"\$N\"; find \"\$N\" -type d -exec chmod 755 {} +; find \"\$N\" -type f -exec chmod 644 {} +; if [ -d '$DEST' ]; then mv '$DEST' '$DEST.old'; fi; mv \"\$N\" '$DEST'; rm -rf '$DEST.old'"
if [ "$LOCAL" = "$(remote_list)" ]; then echo "$LOC: $(echo "$LOCAL" | wc -l) file(s) uploaded to $DEST"; else echo "FAIL: the server does not hold what was sent"; exit 1; fi

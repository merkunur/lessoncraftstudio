#!/usr/bin/env bash
# Uploads the screenshots of the class-links page (frontend/app/[locale]/class-links) from the PC:
#   out/class-links-looks/<loc>/*.webp  →  /var/www/lcs-media/teaching-looks/classes/<loc>/
# served at /teaching-looks/classes/<loc>/ by the existing nginx location ^~ /teaching-looks/
# (scripts/units/patch-nginx-teaching-looks.py). Built by scripts/class-results/class-links-shots.js, which also writes
# frontend/content/class-links/looks.json (the names the page asks for). Upload BEFORE the deploy that ships looks.json.
#
#   bash scripts/class-results/upload-class-looks.sh all            every language built
#   bash scripts/class-results/upload-class-looks.sh de             one language
#   bash scripts/class-results/upload-class-looks.sh de --check     every picture of the PC is on the server, same size
#   bash scripts/class-results/upload-class-looks.sh de --prune     AFTER the deploy: remove pictures looks.json no longer names
set -euo pipefail
ARG="${1:?usage: upload-class-looks.sh <locale|all> [--check|--prune]}"
MODE="${2:-}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
if [ "$ARG" = "all" ]; then
  for d in "$ROOT"/out/class-links-looks/*/; do bash "$0" "$(basename "$d")" "$MODE"; done
  exit 0
fi
LOC="$ARG"
[[ "$LOC" =~ ^[a-z]{2}$ ]] || { echo "not a locale: $LOC"; exit 1; }
SRC="$ROOT/out/class-links-looks/$LOC"
[ -d "$SRC" ] || { echo "nothing built for $LOC ($SRC)"; exit 1; }
KEY="${USERPROFILE:-$HOME}/.ssh/id_ed25519"
HOST="root@65.108.5.250"
DEST="/var/www/lcs-media/teaching-looks/classes/$LOC"

LOCAL="$(cd "$SRC" && find . -maxdepth 1 -type f -name '*.webp' -printf '%P %s\n' | sort)"
[ -n "$LOCAL" ] || { echo "no picture under $SRC"; exit 1; }
remote_list() { ssh -i "$KEY" "$HOST" "if [ -d '$DEST' ]; then cd '$DEST' && find . -maxdepth 1 -type f -name '*.webp' -printf '%P %s\n' | sort; fi"; }

if [ "$MODE" = "--check" ]; then
  MISSING="$(comm -23 <(echo "$LOCAL") <(remote_list))"
  if [ -z "$MISSING" ]; then echo "$LOC: the server holds all $(echo "$LOCAL" | wc -l) class-links picture(s) of the PC"; exit 0; fi
  echo "$LOC: not on the server (or another size):"; echo "$MISSING"; exit 1
fi
if [ "$MODE" = "--prune" ]; then
  KEEP="$(cd "$SRC" && find . -maxdepth 1 -type f -name '*.webp' -printf '%P\n' | sort)"
  OLD="$(comm -13 <(echo "$KEEP") <(remote_list | cut -d' ' -f1))"
  [ -n "$OLD" ] || { echo "$LOC: nothing to remove"; exit 0; }
  for f in $OLD; do [[ "$f" =~ ^[a-z0-9.-]+\.webp$ ]] || { echo "refusing an unexpected name: $f"; exit 1; }; done
  ssh -i "$KEY" "$HOST" "cd '$DEST' && rm -f $(echo $OLD | tr '\n' ' ')"
  echo "$LOC: removed $(echo "$OLD" | wc -l) old picture(s)"; exit 0
fi

TAR="$(mktemp -u).tar"
tar -C "$SRC" -cf "$TAR" $(cd "$SRC" && find . -maxdepth 1 -type f -name '*.webp' -printf '%P\n')
scp -q -i "$KEY" "$TAR" "$HOST:/tmp/class-looks-$LOC.tar"
rm -f "$TAR"
ssh -i "$KEY" "$HOST" "set -e; mkdir -p '$DEST'; tar -C '$DEST' -xf /tmp/class-looks-$LOC.tar; rm -f /tmp/class-looks-$LOC.tar; chown -R lcs-media:lcs-media /var/www/lcs-media/teaching-looks; find /var/www/lcs-media/teaching-looks -type d -exec chmod 755 {} +; find /var/www/lcs-media/teaching-looks -type f -exec chmod 644 {} +"
MISSING="$(comm -23 <(echo "$LOCAL") <(remote_list))"
if [ -z "$MISSING" ]; then echo "$LOC: $(echo "$LOCAL" | wc -l) picture(s) on the server at $DEST"; else echo "FAIL: the server does not hold what was sent"; echo "$MISSING"; exit 1; fi

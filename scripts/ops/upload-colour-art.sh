#!/usr/bin/env bash
#
# upload-colour-art.sh — puts the accepted round-10 overlay drawings (the redrawn and new library pictures: art-src/colour
# and art-src/bw, locked by tools/art-guard.js --set=colour|bw) into the server's isolated, immutable storage
# (server-scripts/protect-colour-art.sh). Runs on the PC (Git Bash). Cloned from upload-flagship-art.sh. The drawings never
# go through git (operator 2026-11-08: "images should never be pushed to git"); they travel by ssh.
#
#   1. checks the PC's drawings against both locks (art-guard.js --set=colour / --set=bw --verify)
#   2. streams drawn/<set>/<theme>/<noun>.svg + art-lock-colour.json + art-lock-bw.json to
#      /var/www/lcs-media/_staging/colour-art
#   3. runs protect-colour-art.sh on the server (it verifies the stage again, installs only new masters, locks them and
#      removes the stage)
# The store holds the MASTERS only: nothing is served from it (the makers serve the overlay renders of their release,
# scripts/makers/release-pack.js). deploy.sh checks the masters by SHA-1 before and after every deploy once it exists.
#
# Usage: upload-colour-art.sh [--dry-run]
#
set -euo pipefail
DRY=0; [ "${1:-}" = "--dry-run" ] && DRY=1
REPO="$(cd "$(dirname "$0")/../.." && pwd)"
HOST="root@65.108.5.250"; KEY="$HOME/.ssh/id_ed25519"
SSH="ssh -o BatchMode=yes -i $KEY $HOST"
GUARD="$REPO/scripts/worksheet-gen/tools/art-guard.js"
WORK=$(mktemp -d); trap 'rm -rf "$WORK"' EXIT

node "$GUARD" --set=colour --verify
node "$GUARD" --set=bw --verify
for set in colour bw; do
  cp "$REPO/docs/makers/art-lock-$set.json" "$WORK/art-lock-$set.json"
  node -e 'for (const k of Object.keys(require(process.argv[1]).files)) console.log(k)' "$(cygpath -m "$WORK/art-lock-$set.json" 2>/dev/null || echo "$WORK/art-lock-$set.json")" \
    | while IFS= read -r k; do
        mkdir -p "$WORK/drawn/$set/$(dirname "$k")"
        cp "$REPO/scripts/worksheet-gen/art-src/$set/$k.svg" "$WORK/drawn/$set/$k.svg"
      done
done
echo "upload-colour-art: $(find "$WORK/drawn" -name '*.svg' | wc -l) drawings (colour $(find "$WORK/drawn/colour" -name '*.svg' 2>/dev/null | wc -l), bw $(find "$WORK/drawn/bw" -name '*.svg' 2>/dev/null | wc -l))"
if [ $DRY = 1 ]; then echo "dry run: nothing sent"; exit 0; fi

$SSH 'rm -rf /var/www/lcs-media/_staging/colour-art && mkdir -p /var/www/lcs-media/_staging/colour-art'
tar -C "$WORK" -cf - drawn art-lock-colour.json art-lock-bw.json | $SSH 'tar -xf - -C /var/www/lcs-media/_staging/colour-art'
$SSH 'bash /opt/lessoncraftstudio/server-scripts/protect-colour-art.sh'

#!/bin/bash
# protect-colour-art.sh — the round-10 overlay drawings (the redrawn and new library pictures) get the image library's
# protection, like the flagship drawings (server-scripts/protect-flagship-art.sh, which this is cloned from). Operator
# 2026-11-08: "you should also protect all the new images in the same way you protect the image library images".
#
# The PC uploads a stage (scripts/ops/upload-colour-art.sh) to /var/www/lcs-media/_staging/colour-art:
#   drawn/<set>/<theme>/<noun>.svg   the accepted masters, set = colour | bw (never in git)
#   art-lock-colour.json             their SHA-1 (docs/makers/art-lock-colour.json; keys "<theme>/<noun>")
#   art-lock-bw.json                 the same for the black-and-white line art
#
# This script, run as root (idempotent; safe to re-run):
#   1. verifies every staged drawing against the staged locks — a partial or corrupted upload installs nothing; a staged
#      drawing no lock lists is refused
#   2. isolated storage: copies each drawing into /var/www/lcs-media/colour-art/drawn/<set>/<theme>/ when it is NOT there yet;
#      one already there must be byte-identical, else it refuses (a deliberate fix: chattr -i that master by hand with the
#      operator's approval, then re-run — there is no update script yet)
#   3. owner lcs-media, files 444 / folders 755, chattr +i on every master
#   4. keeps the locks beside the masters and writes colour-art/masters.sha1 (`sha1  <set>/<theme>/<noun>.svg`), which deploy.sh
#      checks before and after every deploy with plain sha1sum -c; removes the stage (CLAUDE.md §A.14.12)
# Nothing is served from this store: the makers serve the overlay renders of their release (scripts/makers/release-pack.js).
#
# Usage: protect-colour-art.sh [--stage=DIR] [--dry-run]
set -u
MEDIA="${COLOUR_ART_MEDIA:-/var/www/lcs-media}"   # COLOUR_ART_MEDIA: local tests only
STAGE=$MEDIA/_staging/colour-art
DRY=0
for a in "$@"; do case "$a" in --stage=*) STAGE="${a#--stage=}" ;; --dry-run) DRY=1 ;; esac; done
HOME_DIR=$MEDIA/colour-art
DEST=$HOME_DIR/drawn
say() { echo "colour-art: $*"; }
die() { echo "colour-art: REFUSED — $*"; exit 1; }
imm() { lsattr -d "$1" 2>/dev/null | awk '{print $1}' | grep -q i; }

[ -d "$STAGE/drawn" ] || die "no stage at $STAGE (upload it from the PC: scripts/ops/upload-colour-art.sh)"
for set in colour bw; do [ -f "$STAGE/art-lock-$set.json" ] || die "the stage has no art-lock-$set.json"; done
id lcs-media >/dev/null 2>&1 || die "the lcs-media user does not exist"

# 1. verify the stage: every locked drawing present and matching; nothing staged that the locks do not list
LOCKLIST=$(for set in colour bw; do node -e 'const l=require(process.argv[1]);for(const [k,h] of Object.entries(l.files))console.log(h+"  "+process.argv[2]+"/"+k+".svg")' "$STAGE/art-lock-$set.json" "$set" || exit 1; done) \
  || die "cannot read the staged locks"
WANT=$(printf '%s\n' "$LOCKLIST" | grep -c .)
( cd "$STAGE/drawn" && printf '%s\n' "$LOCKLIST" | sha1sum -c --quiet - ) || die "a staged drawing is missing or differs from its lock"
STRAY=$(cd "$STAGE/drawn" && find . -type f -name '*.svg' | sed 's#^\./##' | grep -vxF -f <(printf '%s\n' "$LOCKLIST" | sed 's/^[0-9a-f]*  //') || true)
[ -z "$STRAY" ] || die "staged drawings the locks do not list: $(echo "$STRAY" | head -3 | tr '\n' ' ')"
say "stage verified: $WANT drawings"

# 2. existing masters must be identical; new ones are copied
NEW=0; SAME=0
[ $DRY = 1 ] || mkdir -p "$DEST"
while IFS= read -r line; do
  [ -n "$line" ] || continue
  h=${line%%  *}; f=${line#*  }
  if [ -f "$DEST/$f" ]; then
    got=$(sha1sum "$DEST/$f" | cut -d' ' -f1)
    [ "$got" = "$h" ] || die "$f is already installed and differs (a deliberate fix needs the operator)"
    SAME=$((SAME+1))
  else
    [ $DRY = 1 ] || { mkdir -p "$(dirname "$DEST/$f")"; cp "$STAGE/drawn/$f" "$DEST/$f"; }
    NEW=$((NEW+1))
  fi
done <<< "$LOCKLIST"
say "masters: $NEW new, $SAME already installed (identical)"
[ $DRY = 1 ] && { say "dry run: nothing written"; exit 0; }

# 3. ownership, modes, immutability (masters)
chown lcs-media:lcs-media "$HOME_DIR"; chmod 755 "$HOME_DIR"
find "$DEST" -type d -exec chown lcs-media:lcs-media {} + -exec chmod 755 {} +
while IFS= read -r -d '' f; do
  imm "$f" && continue
  chown lcs-media:lcs-media "$f"; chmod 444 "$f"; chattr +i "$f"
done < <(find "$DEST" -type f -name '*.svg' -print0)
for set in colour bw; do cp "$STAGE/art-lock-$set.json" "$HOME_DIR/art-lock-$set.json.tmp" && mv "$HOME_DIR/art-lock-$set.json.tmp" "$HOME_DIR/art-lock-$set.json"; done
printf '%s\n' "$LOCKLIST" > "$HOME_DIR/masters.sha1"
chown lcs-media:lcs-media "$HOME_DIR"/art-lock-*.json "$HOME_DIR/masters.sha1"; chmod 644 "$HOME_DIR"/art-lock-*.json "$HOME_DIR/masters.sha1"
IMM=$(find "$DEST" -type f -name '*.svg' -exec lsattr {} + 2>/dev/null | awk '$1 ~ /i/' | wc -l)
say "masters immutable: $IMM of $(find "$DEST" -type f -name '*.svg' | wc -l)"

# 4. the stage goes
rm -rf "$STAGE"
say "done: $(grep -c . "$HOME_DIR/masters.sha1") masters in $DEST"

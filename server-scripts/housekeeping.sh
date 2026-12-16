#!/bin/bash
#
# LessonCraftStudio weekly housekeeping — the ONE place that expires the file classes
# our own scripts create and never remove. Origin: the 2026-09-11 disk audit (309/436 GB
# used; ~145 GB of it was these classes — see memory project_server_disk_cleanup_2026_09).
#
# Cron (root):  30 4 * * 0 /opt/lessoncraftstudio/server-scripts/housekeeping.sh >> /var/log/lessoncraftstudio-housekeeping.log 2>&1
#               (Sunday 04:30 — after backup-decks.sh 01:00 and the 04:00 DB-dump prunes)
#
# Usage:  housekeeping.sh            real run
#         housekeeping.sh --dry-run  print what would be removed, remove nothing
#
# What it expires, and why each window:
#   1. decks/**/deck.html.bak.*   > 14 d  — write-once safety copies from the 8 retrofit scripts
#                                           (rewrite-deck-html-*.js, inject-deck-teaching-block.js,
#                                           reconcile-deck-canonicals.js, strip-deck-hreflang.js).
#                                           Never read back; publish-wave step 4 adds one per deck
#                                           on EVERY wave. 14 d keeps a rollback window.
#   1c. _staging/*.preband-backup > 7 d — publish-wave preband copies of each staged wave.
#   2. .publish-cli-staging/batch-* > 7 d — dry-run extraction dirs (bulk.js prunes them itself
#                                           after a REAL publish since 6f7c9e04; dry-run-only
#                                           batches are inspection output and expire here).
#                                           The _*.txt reports + _failures/ are KEPT.
#   3. /root/.pm2/logs/*.log      > 14 d  — pm2-logrotate's retain=7 is per process-index, so
#                                           logs from a dead index (-0, -2) never rotate out.
#   4. /root/*.log                > 30 d  — session deploy captures (nt20-deploy.log style).
#   5. releases/current/.next/cache/images entries > 14 d — the resized-image cache deploy.sh
#                                           now carries forward across releases.
#   6. /tmp is NOT handled here — /etc/tmpfiles.d/lcs-tmp-age.conf (14 d) does it daily.
#   7. NOT a cleanup — a weekly REPORT: cf-origin-firewall.sh --check (the origin must answer
#      80/443 only from Cloudflare's current ranges; it never changes the firewall here).
#
# Never touches: live deck dirs/symlinks, image-library*, worksheet-generators, admin-panels,
# design-elements, backups/*.tar.gz|*.sql.gz (their own crons), releases/ (except the live
# release's image cache, section 5), the DB, nginx.
#
set -u
DRY=0; [ "${1:-}" = "--dry-run" ] && DRY=1
DECKS=/var/www/lcs-media/decks
STAGING=/opt/lessoncraftstudio/.publish-cli-staging
PM2LOGS=/root/.pm2/logs

echo "=========================================="
echo "LessonCraftStudio housekeeping — $(date -u '+%Y-%m-%d %H:%M UTC')${DRY:+ }$([ $DRY = 1 ] && echo '[DRY RUN]')"
echo "=========================================="
echo "before: $(df -h / | tail -1)"

# Sum bytes of a file list on stdin (NUL-separated); prints "N files, X MB".
sum_files() { awk 'BEGIN{RS="\0"} {n++; s+=$0} END {printf "%d files, %.0f MB", n, s/1048576}'; }

# 1. deck.html.bak.* older than 14 days
echo ""
echo "1. deck.html.bak.* > 14 d in $DECKS"
find "$DECKS" -type f -name 'deck.html.bak.*' -mtime +14 -printf '%s\0' | sum_files; echo
if [ $DRY = 0 ]; then
  find "$DECKS" -type f -name 'deck.html.bak.*' -mtime +14 -delete
fi

# 1b. deck.html.precanonical-bak older than 14 days — the rollback copy repoint-deck-canonical.js
#     writes on first touch (one per landing-bearing deck; 9,409 of them by 2026-09-20, the
#     nt20-C Phase 7 repoint). A repoint is proven by the audit + the live canonical within the
#     day, so the copy has served its purpose after two weeks (§A.14.12: every class expires).
echo ""
echo "1b. deck.html.precanonical-bak > 14 d in $DECKS"
find "$DECKS" -type f -name 'deck.html.precanonical-bak' -mtime +14 -printf '%s\0' | sum_files; echo
if [ $DRY = 0 ]; then
  find "$DECKS" -type f -name 'deck.html.precanonical-bak' -mtime +14 -delete
fi

# 1c. *.preband-backup dirs in the wave staging root older than 7 days — publish-wave STEP 1 (preband) copies every
#     staged wave folder before re-banding it, beside the folder, and nothing removed them: 35 of them (2.4 GB) had
#     piled up in _staging by 2026-10-08 (Level Set waves dh / ff / d2d / …). The published decks are the record.
STAGE_ROOT=/var/www/lcs-media/_staging
echo ""
echo "1c. *.preband-backup > 7 d in $STAGE_ROOT"
if [ -d "$STAGE_ROOT" ]; then
  find "$STAGE_ROOT" -mindepth 1 -maxdepth 1 -type d -name '*.preband-backup' -mtime +7 -print0 |
  while IFS= read -r -d '' b; do
    echo "   $(basename "$b"): $(du -sm "$b" 2>/dev/null | cut -f1) MB"
    if [ $DRY = 0 ]; then rm -rf -- "$b"; fi
  done
fi

# 2. stale publish-cli staging batches — remove extraction dirs, keep reports
echo ""
echo "2. .publish-cli-staging/batch-* > 7 d (extraction dirs only; _* reports kept)"
if [ -d "$STAGING" ]; then
  find "$STAGING" -mindepth 1 -maxdepth 1 -type d -name 'batch-*' -mtime +7 -print0 |
  while IFS= read -r -d '' b; do
    n=$(find "$b" -mindepth 1 -maxdepth 1 -type d ! -name '_*' | wc -l)
    [ "$n" -gt 0 ] || continue
    sz=$(find "$b" -mindepth 1 -maxdepth 1 -type d ! -name '_*' -exec du -sb {} + 2>/dev/null | awk '{s+=$1} END {printf "%.0f", s/1048576}')
    echo "   $(basename "$b"): $n extraction dir(s), ${sz} MB"
    if [ $DRY = 0 ]; then
      find "$b" -mindepth 1 -maxdepth 1 -type d ! -name '_*' -exec rm -rf {} +
    fi
  done
else
  echo "   (no staging root)"
fi
# 2b (2026-12-16): the per-wave working copies publish-wave leaves beside the batches (<wave>-<loc>-<idx|noidx>[-dry]):
# 18 GB of them had piled up since October with no expiry. The published decks live in the decks root; these copies
# are never read again after their wave, so they expire like the batches.
echo "2b. .publish-cli-staging/<wave>-<loc>-* > 7 d (per-wave working copies)"
if [ -d "$STAGING" ]; then
  find "$STAGING" -mindepth 1 -maxdepth 1 -type d ! -name 'batch-*' ! -name '_*' -mtime +7 -print0 |
  while IFS= read -r -d '' w; do
    echo "   $(basename "$w"): $(du -sm "$w" 2>/dev/null | cut -f1) MB"
    if [ $DRY = 0 ]; then rm -rf "$w"; fi
  done
fi

# 3. pm2 logs older than 14 days
echo ""
echo "3. $PM2LOGS/*.log > 14 d"
find "$PM2LOGS" -maxdepth 1 -type f -name '*.log' -mtime +14 -printf '%s\0' 2>/dev/null | sum_files; echo
if [ $DRY = 0 ]; then
  find "$PM2LOGS" -maxdepth 1 -type f -name '*.log' -mtime +14 -delete 2>/dev/null
fi

# 4. session logs dropped in /root
echo ""
echo "4. /root/*.log > 30 d"
find /root -maxdepth 1 -type f -name '*.log' -mtime +30 -printf '%s\0' | sum_files; echo
if [ $DRY = 0 ]; then
  find /root -maxdepth 1 -type f -name '*.log' -mtime +30 -delete
fi

# 5. the live release's resized-image cache, entries older than 14 days. Since 2026-10-28
#    deploy.sh carries this cache forward into each new release (hard links), so it no
#    longer resets on deploy and would grow without end (~3.1 GB per 8 days, measured
#    2026-09-11). Each entry is <key>/<maxAge>.<expireAt>.<etag>.<ext>; an expired entry
#    is simply re-resized on its next request. Only the LIVE release — retired releases'
#    caches are already emptied by deploy.sh.
echo ""
IMGCACHE="$(readlink -f /opt/lessoncraftstudio/frontend/releases/current 2>/dev/null)/.next/cache/images"
echo "5. $IMGCACHE entries > 14 d"
if [ -d "$IMGCACHE" ]; then
  find "$IMGCACHE" -mindepth 2 -maxdepth 2 -type f -mtime +14 -printf '%s\0' | sum_files; echo
  if [ $DRY = 0 ]; then
    find "$IMGCACHE" -mindepth 2 -maxdepth 2 -type f -mtime +14 -delete
    find "$IMGCACHE" -mindepth 1 -maxdepth 1 -type d -empty -delete
  fi
else
  echo "   (no live image cache)"
fi

# 8. (2026-11-30, operator: "Don't keep the garbage anywhere. Neither on the server nor on the pc.") Four more classes
#    our own work creates and nothing removed; a one-off clean that day freed 6 GB of them.
#    8a. decks/.archived/<loc>/<slug>-unpublished-*|-pruned-*  > 14 d — unpublish.js and KEEP_VERSIONS pruning move
#        folders here; no script reads them back (scan-lost-tails / restore-update-identity use the retained
#        versions beside the live deck, not this tree).
#    8b. /root/staging/<tag> > 14 d and loose /root files (not dotfiles) > 30 d — chain records, one-off scripts,
#        lists; the PLAN.md entry is the record. Dotfiles hold credentials and shell state: never touched.
#    8c. /root/nginx-backups: the newest backup of each file kind is kept (the patch-nginx-*.py rollback point);
#        the live config's off-server copy is on the PC (lcs-backups/server-config).
#    8d. untracked docs/audit-results/* > 14 d — reports the deploy-time audits write into the server checkout.
echo ""
echo "8a. decks/.archived entries > 14 d"
find "$DECKS/.archived" -mindepth 2 -maxdepth 2 -mtime +14 -print0 2>/dev/null |
while IFS= read -r -d '' a; do echo "   $a"; if [ $DRY = 0 ]; then rm -rf -- "$a"; fi; done | wc -l | sed 's/^/   entries: /'
echo "8b. /root/staging/* > 14 d; /root loose files > 30 d"
find /root/staging -mindepth 1 -maxdepth 1 -mtime +14 -print0 2>/dev/null |
while IFS= read -r -d '' a; do if [ $DRY = 0 ]; then rm -rf -- "$a"; fi; echo x; done | wc -l | sed 's/^/   staging entries: /'
find /root -maxdepth 1 -type f ! -name '.*' -mtime +30 -printf '%s\0' | sum_files; echo
if [ $DRY = 0 ]; then find /root -maxdepth 1 -type f ! -name '.*' -mtime +30 -delete; fi
echo "8c. /root/nginx-backups: newest of each kind kept"
if [ -d /root/nginx-backups ]; then
  for k in $(ls -1 /root/nginx-backups | sed -E 's/\.[0-9]{8}T[0-9]{6}Z\.bak$//' | sort -u); do
    # newest by the UTC stamp in the name, never by mtime (a copy made today of an old backup would win by mtime)
    ls -1 /root/nginx-backups/"$k".*.bak 2>/dev/null | sort -r | tail -n +2 | while read -r f; do echo "   $f"; if [ $DRY = 0 ]; then rm -f -- "$f"; fi; done
  done
fi
echo "8d. untracked docs/audit-results/* > 14 d"
( cd /opt/lessoncraftstudio && git ls-files --others -z -- docs/audit-results |
  while IFS= read -r -d '' f; do if [ -n "$(find "$f" -maxdepth 0 -mtime +14 2>/dev/null)" ]; then echo x; if [ $DRY = 0 ]; then rm -f -- "$f"; fi; fi; done | wc -l | sed 's/^/   files: /' )

echo ""
echo "7. origin firewall (80/443 only from Cloudflare) — report only"
bash /opt/lessoncraftstudio/server-scripts/cf-origin-firewall.sh --check 2>&1 | tail -3 | sed 's/^/   /'

echo ""
echo "after:  $(df -h / | tail -1)"
echo "backups: $(ls /opt/lessoncraftstudio/backups/decks_*.tar.gz 2>/dev/null | wc -l) deck tarball(s), $(du -sh /opt/lessoncraftstudio/backups 2>/dev/null | cut -f1) total"
echo ""

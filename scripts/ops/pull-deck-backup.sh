#!/bin/bash
#
# pull-deck-backup.sh — the OFF-HOST deck backup: the PC pulls the live deck tree from Hetzner.
# Runs on the PC (Git Bash), weekly via Task Scheduler (scripts/ops/install-pull-deck-backup-task.ps1).
#
# Why this shape (2026-09-11, CLAUDE.md §A.14.6 / §A.14.12):
#   - The old backup-decks.sh wrote a ~67 GB tarball ON THE SERVER's own disk — same disk as the data
#     it protected, 67 GB of production disk, permanently. The PC (1.2 TB free) IS the second machine
#     of the two-machine system, so it is the off-host location.
#   - tar streams straight over SSH: ZERO bytes are ever written on the server.
#   - The ZIPs already on the PC are NOT a backup of the catalog (~27% coverage, all pre-retrofit);
#     the live deck.html / slugs / OG images / DB rows exist only on the server — hence this pull.
#
# What it does (2026-11-30: a full base + weekly INCREMENTS; operator: "It shouldn't take the whole day"):
#   1. the images (backup-images.sh, incremental), then the db_*.sql.gz / studio_*.tar.gz dumps the PC does not have
#      yet, pruned to the newest studio archive, the newest 7 db dumps and the first db dump of each month. These go
#      BEFORE the deck stream: the runs of 22 and 29 Nov were killed during the stream and carried no dump.
#   2. the decks. The full tree is 267 GB on the server (174 GB compressed, 6-9 hours), so a normal run copies only
#      what changed since the start of the previous good run (tar --newer: data OR status changed, so a re-pointed
#      <slug> symlink and a renamed folder come along) → decks-inc_<UTC>.tar.gz. A full copy → decks_<UTC>.tar.gz
#      is taken with --full, when there is no base, or by itself when the increments since the base hold more than
#      70% of its size.
#   3. verify: gzip -t + full tar listing (a full copy also: its deck.html count vs the server's live count); only then
#      .part → .tar.gz. After a new full base passed, the older base and every increment are removed. A failed pull
#      leaves the good copies untouched and its .part removed; a .part a KILLED run left behind (no writes for 2 h)
#      is removed at the start of the next run.
#   The job runs WITHOUT a window (scripts/ops/pull-deck-backup-hidden.vbs, started by the Task Scheduler job).
#
# Restore: the base, then every increment newer than it, oldest first: docs/ops/server-access.md ("Deck backup").
#
# Usage: pull-deck-backup.sh [--dry-run | --full | --dumps-only | --prune-only]
#        env: LCS_BACKUP_DIR (default /c/Users/rkgen/lcs-backups)
#
set -u
DRY=0; [ "${1:-}" = "--dry-run" ] && DRY=1
FULL=0; [ "${1:-}" = "--full" ] && FULL=1
HOST="root@65.108.5.250"
KEY="$HOME/.ssh/id_ed25519"
SSH="ssh -o BatchMode=yes -o ServerAliveInterval=30 -o ServerAliveCountMax=10 -i $KEY $HOST"
BACKUP_DIR="${LCS_BACKUP_DIR:-/c/Users/rkgen/lcs-backups}"
STAMP=$(date -u +%Y%m%d_%H%M%S)
OUT="$BACKUP_DIR/decks_$STAMP.tar.gz"
LOG="$BACKUP_DIR/pull.log"
mkdir -p "$BACKUP_DIR"
exec > >(tee -a "$LOG") 2>&1
say() { printf '[%s] %s\n' "$(date -u '+%Y-%m-%d %H:%M:%S')" "$*"; }
fail() { say "FAIL: $*"; rm -f "$OUT.part"; exit 1; }
# keep: the newest studio archive; the newest 7 db dumps; the first db dump of every month (db_YYYYMMDD.sql.gz)
prune_dumps() {
  ls -1 "$BACKUP_DIR"/studio_*.tar.gz 2>/dev/null | sort | head -n -1 | while read -r f; do say "prune: rm $(basename "$f")"; rm -f "$f"; done
  local all keep
  all=$(ls -1 "$BACKUP_DIR"/db_*.sql.gz 2>/dev/null | sort)
  keep=$( { echo "$all" | tail -n 7; echo "$all" | awk -F'db_' '{m=substr($2,1,6)} !(m in s){s[m]=1; print}'; } | sort -u)
  for f in $all; do echo "$keep" | grep -qxF "$f" || { say "prune: rm $(basename "$f")"; rm -f "$f"; }; done
}
[ "${1:-}" = "--prune-only" ] && { prune_dumps; exit 0; }
# The small companions, BEFORE the long deck stream (2026-11-30: the runs of 22 and 29 Nov were killed by the
# task time limit in the stream, so no dump reached the PC for two weeks). Also alone: pull-deck-backup.sh --dumps-only
pull_dumps() {
  # Small companions. The server keeps only 7 days of daily DB dumps (operator rule: the server hosts
  # only what it serves — CLAUDE.md §A.14.12 rule 6). Copy every db_*.sql.gz / studio_*.tar.gz the PC does not have
  # yet, then prune (prune_dumps below): weekly studio archives are byte-identical most weeks, and 74 daily DB dumps
  # were 2.3 GB of near-copies.
  for f in $($SSH "ls /opt/lessoncraftstudio/backups/studio_*.tar.gz 2>/dev/null"); do
    [ -f "$BACKUP_DIR/$(basename "$f")" ] && continue
    scp -q -o BatchMode=yes -i "$KEY" "$HOST:$f" "$BACKUP_DIR/" && say "copied $(basename "$f")"
  done
  # Database dumps: CLASS ROWS NEVER LEAVE THE SERVER (legal decision of 2026-11-14, condition E8). The server makes a
  # copy of the dump in a folder of its own, takes the rows of the four class tables out of the copy
  # (strip-class-data.js --all; counts only), and the PC fetches that copy. The server's own dump is not changed.
  # only the dumps the PC keeps (prune_dumps): the newest 7 and the first of a month; an older one would be copied
  # and pruned again on every run
  for f in $($SSH "cd /opt/lessoncraftstudio/backups && { ls db_*.sql.gz 2>/dev/null | sort | tail -n 7; ls db_??????01.sql.gz 2>/dev/null; } | sort -u | sed 's|^|/opt/lessoncraftstudio/backups/|'"); do
    b=$(basename "$f")
    [ -f "$BACKUP_DIR/$b" ] && continue
    T=$($SSH "set -e; T=\$(mktemp -d /opt/lessoncraftstudio/backups/.pull.XXXXXX); cp '$f' \"\$T/\"; node /opt/lessoncraftstudio/scripts/class-results/strip-class-data.js \"\$T\" --all > \"\$T/strip.log\" 2>&1 && test -f \"\$T/$b.noclass\" && echo \"\$T\"") || T=""
    case "$T" in
      /opt/lessoncraftstudio/backups/.pull.??????)
        scp -q -o BatchMode=yes -i "$KEY" "$HOST:$T/$b" "$BACKUP_DIR/" && cp /dev/null "$BACKUP_DIR/$b.noclass" && say "copied $b (class rows left on the server)"
        $SSH "rm -rf '$T'" ;;
      *) say "NOT copied: $b (the server could not make a copy without class rows)" ;;
    esac
  done
  # a copy folder a broken run left behind (older than an hour) goes
  $SSH 'find /opt/lessoncraftstudio/backups -maxdepth 1 -type d -name ".pull.??????" -mmin +60 -exec rm -rf {} +'

  prune_dumps
  pull_server_env
  # Class results (Daily Teaching System, Part 9): a dump kept longer than 35 days holds no class data, so what a teacher
  # deleted is gone from every copy within five weeks (scripts/class-results/strip-class-data.js; counts only).
  node "$(dirname "$0")/../class-results/strip-class-data.js" "$BACKUP_DIR" || { say "FAIL: class data could not be removed from the old database copies"; DUMPS_FAILED=1; }
}


# The server's settings files (2026-12-03 payment review): the Stripe / Lemon Squeezy keys, webhook secrets, SMTP and
# database passwords exist only on the server; a lost or damaged file would stop payments until each secret is found
# again in four dashboards. A copy goes to the PC's secrets folder (never to git, never to the backup folder): the
# current one, plus the previous one when it changed (no duplicates).
pull_server_env() {
  local DEST="$HOME/.lcs-secrets/server-env"
  mkdir -p "$DEST"
  for f in /opt/lessoncraftstudio/frontend/.env.production /opt/lessoncraftstudio/.deploy-env; do
    local name; name=$(basename "$f")
    if ! scp -q -o BatchMode=yes -i "$KEY" "$HOST:$f" "$DEST/$name.new"; then say "WARN: could not copy the server's $name"; rm -f "$DEST/$name.new"; continue; fi
    if [ -f "$DEST/$name" ] && cmp -s "$DEST/$name" "$DEST/$name.new"; then rm -f "$DEST/$name.new"; continue; fi
    [ -f "$DEST/$name" ] && mv -f "$DEST/$name" "$DEST/$name.previous"
    mv -f "$DEST/$name.new" "$DEST/$name" && say "copied the server's $name to $DEST"
  done
}

say "=== deck backup pull start (dry-run=$DRY) → $OUT"
# a .part a KILLED run left behind (a killed run cannot reach fail(), which removes it): 297 GB of them on 2026-11-30
# (only a .part nothing has written to for 2 hours: a pull that is streaming writes all the time)
find "$BACKUP_DIR" -maxdepth 1 -name "decks*.tar.gz.part" -mmin +120 | while read -r p; do say "remove the unfinished $(basename "$p") of an earlier run"; [ $DRY = 1 ] || rm -f "$p"; done
[ "${1:-}" = "--dumps-only" ] && { pull_dumps; exit "${DUMPS_FAILED:-0}"; }
$SSH 'true' || fail "cannot reach $HOST with $KEY"

# Every image of the site, before the deck stream so a failed deck pull never skips them (operator 2026-11-08: "all
# the images should also backed up locally on this computer"). Incremental: only new or changed pictures travel.
if [ $DRY = 1 ]; then bash "$(dirname "$0")/backup-images.sh" --dry-run; else bash "$(dirname "$0")/backup-images.sh"; fi \
  || say "WARN: the image backup reported a problem (see $BACKUP_DIR/images/images.log); the deck pull goes on"

if [ $DRY = 1 ]; then say "[dry-run] copy the new db_/studio_ dumps, then prune"; else pull_dumps; fi

# ---- the decks: a full base or an increment
LIVE_DECKS=$($SSH 'find /var/www/lcs-media/decks -type f -name deck.html | wc -l' | tr -dc '0-9')
LIVE_GB=$($SSH 'du -sb --exclude="deck.html.bak.*" /var/www/lcs-media/decks | cut -f1' | awk '{printf "%.1f", $1/1e9}')
say "server: $LIVE_DECKS deck.html files, ~${LIVE_GB} GB (excl. .bak copies)"
stamp_of() { basename "$1" | sed -E 's/^decks(-inc)?_([0-9]{8}_[0-9]{6})\.tar\.gz$/\2/'; }
BASE=$(ls -1 "$BACKUP_DIR"/decks_*.tar.gz 2>/dev/null | sort | tail -1)
BASE_STAMP=$([ -n "$BASE" ] && stamp_of "$BASE")
incs() { ls -1 "$BACKUP_DIR"/decks-inc_*.tar.gz 2>/dev/null | sort | while read -r f; do [[ "$(stamp_of "$f")" > "$BASE_STAMP" ]] && echo "$f"; done; }
MODE=inc
[ $FULL = 1 ] && MODE=full
[ -n "$BASE" ] || { MODE=full; say "no full base on the PC: a full copy"; }
if [ $MODE = inc ]; then
  BASE_B=$(stat -c %s "$BASE"); INC_B=0
  for f in $(incs); do INC_B=$((INC_B + $(stat -c %s "$f"))); done
  if [ $((INC_B * 10)) -gt $((BASE_B * 7)) ]; then MODE=full; say "the increments since $(basename "$BASE") hold $((INC_B/1073741824)) GB (> 70% of the base): a new full base"; fi
fi
if [ $MODE = inc ]; then
  LAST=$( { echo "$BASE"; incs; } | tail -1); LS=$(stamp_of "$LAST")
  SINCE="${LS:0:4}-${LS:4:2}-${LS:6:2} ${LS:9:2}:${LS:11:2}:${LS:13:2} UTC"
  OUT="$BACKUP_DIR/decks-inc_$STAMP.tar.gz"
  NEWER="--newer='$SINCE'"; NEED_GB=30
  say "increment: everything changed since $SINCE (the start of $(basename "$LAST"))"
else
  OUT="$BACKUP_DIR/decks_$STAMP.tar.gz"; NEWER=""; NEED_GB=$(( $([ -n "$BASE" ] && stat -c %s "$BASE" || echo 200000000000) / 1073741824 + 30 ))
fi
FREE_GB=$(df -BG "$BACKUP_DIR" | awk 'NR==2 {print $4}' | tr -dc '0-9')
[ "${FREE_GB:-0}" -gt "$NEED_GB" ] || fail "only ${FREE_GB} GB free in $BACKUP_DIR (a $MODE copy needs more than $NEED_GB GB)"

# The stream. pipefail so tar's own exit code comes back through ssh (1 = "file changed as we read it", which a
# concurrent publish can cause: tolerated; 2 = fatal). gzip -6 (default) measured ~0.65 ratio on this tree.
REMOTE="set -o pipefail; cd /var/www/lcs-media && nice -n 10 tar --warning=no-file-changed $NEWER --exclude='deck.html.bak.*' --exclude='decks/.pre-mode-rewrite-*' -czf - decks"
if [ $DRY = 1 ]; then
  say "[dry-run] $MODE: $SSH \"$REMOTE\" > $OUT.part"
  exit 0
fi

T0=$(date +%s)
$SSH "$REMOTE" > "$OUT.part"; RC=$?
T1=$(date +%s)
[ $RC -le 1 ] || fail "remote tar exited $RC"
SIZE=$(stat -c %s "$OUT.part")
say "stream done ($MODE): $((SIZE/1048576)) MB in $(( (T1-T0)/60 )) min ($(( SIZE / (T1-T0+1) / 1048576 )) MB/s), tar rc=$RC"
[ $MODE = inc ] || [ "$SIZE" -gt 1073741824 ] || fail "stream is only $SIZE bytes: not a full copy"

say "verify: gzip -t ..."
gzip -t "$OUT.part" || fail "gzip -t failed (truncated or corrupt stream)"
say "verify: tar listing ..."
GOT=$(tar -tzf "$OUT.part" | grep -c '/deck\.html$'); RCL=${PIPESTATUS[0]}
[ "$RCL" = 0 ] || fail "tar listing failed"
if [ $MODE = full ]; then
  say "verify: $GOT deck.html in the archive vs $LIVE_DECKS live"
  [ "$GOT" -ge $((LIVE_DECKS - 50)) ] || fail "archive has $GOT deck.html but the server has $LIVE_DECKS"
else
  say "verify: $GOT changed deck.html in the increment"
fi

mv "$OUT.part" "$OUT"
say "OK: $OUT ($((SIZE/1048576)) MB)"
if [ $MODE = full ]; then
  # the new base supersedes every older base and every increment
  for old in $(ls -1 "$BACKUP_DIR"/decks_*.tar.gz "$BACKUP_DIR"/decks-inc_*.tar.gz 2>/dev/null); do
    [ "$old" = "$OUT" ] && continue; say "rotate: rm $(basename "$old")"; rm -f "$old"
  done
fi

[ "${DUMPS_FAILED:-0}" = 1 ] && say "(the class-data step above FAILED: see its line)"
say "=== done. copies on disk (restore: the base, then the increments oldest first):"
ls -lh "$BACKUP_DIR"/decks_*.tar.gz "$BACKUP_DIR"/decks-inc_*.tar.gz 2>/dev/null | awk '{print "   " $5 "  " $9}'
exit "${DUMPS_FAILED:-0}"

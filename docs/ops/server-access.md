# Server access + secrets (credential rotation 2026-07-03)

Both production credentials that previously lived in plaintext in this repo
(DB password in deploy.sh/docs; root SSH password in runbooks/CLAUDE.md) were
**rotated on 2026-07-03** and removed from every tracked file. The old values
are dead. This doc is the current access contract — it contains NO secrets.

## SSH — key auth (the standard channel)

```
ssh  -i %USERPROFILE%/.ssh/id_ed25519 root@65.108.5.250 "<command>"
scp  -i %USERPROFILE%/.ssh/id_ed25519 <local> root@65.108.5.250:<remote>
```
- The ed25519 public key is installed in `/root/.ssh/authorized_keys`.
- Host key (unchanged): `SHA256:zGvE6IIIBmoCYDkeCqseB4CHA9Uxdl0d1Wh31QAY1jU` (pinned in known_hosts).
- plink/pscp `-pw` password auth is retired (the .ppk copy of the key is
  passphrase-protected; use Windows OpenSSH). Historical docs showing
  `plink -pw REDACTED-ROTATED-…` are dead examples — translate to the ssh form.

## Root password (console/fallback only)

Rotated 2026-07-03. Stored ONLY at:
- PC: `%USERPROFILE%\.lcs-secrets\hetzner-root-password.txt`
- Server: `/root/.root-password-rotated-2026-07-03` (600)
Never put it in a command line, doc, or commit. Password auth remains enabled
on sshd purely as a lockout fallback.

## DB credentials — server-side env include

- **File:** `/opt/lessoncraftstudio/.deploy-env` (root:root **600**, gitignored)
  containing `export LCS_DB_PASSWORD='…'`.
- **Consumers:** `deploy.sh` (sources it and FAILS FAST if missing),
  `server-scripts/post-deploy-smoke.sh`, the nightly pg_dump crontab line,
  `scripts/final-regression.sh`, and the diacritics maintenance scripts
  (`server-scripts/*-db-diacritics*.js` read `process.env.LCS_DB_PASSWORD`).
- The Next.js app + publish-cli read `DATABASE_URL` from
  `frontend/.env.production` (server-side file, not in git) — updated at
  rotation; each release carries its own copy (`frontend/releases/<id>/.env.production`).
- **Manual psql:** `source /opt/lessoncraftstudio/.deploy-env && PGPASSWORD="$LCS_DB_PASSWORD" psql -U lcs_user -d lessoncraftstudio_prod`

## Rotating again (runbook)

1. `NEW=$(openssl rand -hex 20)`
2. Update `/opt/lessoncraftstudio/.deploy-env` + `frontend/.env.production` +
   `frontend/.env` + every `frontend/releases/*/.env.production` (sed the old value).
3. `sudo -u postgres psql -c "ALTER USER lcs_user WITH PASSWORD '<NEW>';"`
4. `pm2 reload lessoncraftstudio --update-env` immediately (window between 3
   and 4 is the only moment new DB connections could fail).
5. Verify: fresh psql with new password; old refused; site 200; nightly cron
   line references the env include (no inline secret).
Root password: `echo "root:<NEW>" | chpasswd` via a key-auth session; update
the two storage locations above; verify key auth still works BEFORE closing
the session.

## Disk hygiene — hand-installed pieces (2026-09-11; CLAUDE.md §A.14.12)

Two things live outside git on the server. If the box is ever rebuilt, reinstall both.

1. **Weekly housekeeping cron** (root crontab; Sun 04:30, after the 01:00 deck backup and
   the 04:00 DB-dump prunes):
   ```
   30 4 * * 0 /opt/lessoncraftstudio/server-scripts/housekeeping.sh >> /var/log/lessoncraftstudio-housekeeping.log 2>&1
   ```
   Preview any time with `bash server-scripts/housekeeping.sh --dry-run`.
2. **`/tmp` expiry** — Ubuntu's default (`D /tmp 1777 root root -`) cleans `/tmp` only at boot,
   and this server goes months between reboots. `/etc/tmpfiles.d/lcs-tmp-age.conf`:
   ```
   # LCS 2026-09-11: expire /tmp entries untouched for 14 days (systemd-tmpfiles-clean.timer runs daily)
   D /tmp 1777 root root 14d
   ```
   Nothing long-lived uses `/tmp` (pm2 → `/root/.pm2`, Postgres socket → `/var/run`). Stage
   wave ZIPs under `/var/www/lcs-media/_staging/<wave>/`, not `/tmp`.

Also hand-set the same day: `journald` `SystemMaxUse=300M` (`/etc/systemd/journald.conf`).
The one-shot backlog cleanup that preceded these is `/root/lcs-disk-cleanup-2026-09-11.sh`
(dry-run by default, `--apply` to run); `deploy.sh` now refuses to build below 20 GB free.

## Deck backup — the PC pulls it (2026-09-11)

**No deck tarball lives on the server any more.** Every Sunday 03:00 (local) the PC's Task Scheduler job
`LCS deck backup pull` runs `scripts/ops/pull-deck-backup.sh` (Git Bash, started hidden), which streams `tar` over
SSH straight into `C:/Users/rkgen/lcs-backups/` (shape below), verifies it (`gzip -t` + full listing; a full copy
also its deck.html count vs the server), and copies the new `db_*.sql.gz` + `studio_*.tar.gz` alongside. Log:
`C:/Users/rkgen/lcs-backups/pull.log`. Re-register the task with
`powershell -ExecutionPolicy Bypass -File scripts/ops/install-pull-deck-backup-task.ps1`. `backup-decks.sh` on the
server is retired (manual use only).

**Since 2026-11-30: one full base + weekly increments, run without a window.** A full stream of the tree (267 GB,
174 GB compressed) took 6-9 hours; the operator closed the terminal and the runs of 22 and 29 Nov were killed (no
dump reached the PC for two weeks). Now the task starts `scripts/ops/pull-deck-backup-hidden.vbs` (wscript, no
window, 12 h limit). The script copies the DB dumps and the studio archive FIRST, then pulls only what changed since
the start of the previous good run (`tar --newer`: data or status changed) into `decks-inc_<UTC>.tar.gz`. A new full
base `decks_<UTC>.tar.gz` is taken with `--full`, or by itself when the increments since the base hold more than 70%
of its size; after it passes its checks the older base and every increment are removed. `--dumps-only` copies just
the dumps. A `.part` a killed run left (no writes for 2 h) is removed at the next start.

**Restore** (a lost deck tree; the DB rows are in the daily `db_*.sql.gz`): the base first, then every increment
newer than it, oldest first (each overwrites what changed; a folder deleted on the server after the base comes back,
which is harmless: the `<slug>` symlinks of the newest increment decide what is served):
```
scp -i %USERPROFILE%/.ssh/id_ed25519 C:/Users/rkgen/lcs-backups/decks_<stamp>.tar.gz C:/Users/rkgen/lcs-backups/decks-inc_*.tar.gz root@65.108.5.250:/tmp/
ssh -i %USERPROFILE%/.ssh/id_ed25519 root@65.108.5.250 "cd /var/www/lcs-media && tar -xzf /tmp/decks_<stamp>.tar.gz && for f in $(ls /tmp/decks-inc_*.tar.gz | sort); do tar -xzf $f; done && chown -R lcs-media:lcs-media decks && rm /tmp/decks_*.tar.gz /tmp/decks-inc_*.tar.gz && find decks -maxdepth 2 -xtype l | wc -l"
```
(The last command counts dangling symlinks — expect 0 or 1; the archive preserves the `<slug> → <slug>-vN`
symlinks.) A single deck can be pulled out with `tar -xzf … decks/<locale>/<slug>-vN`. The archive
excludes `deck.html.bak.*` retrofit copies and `.pre-mode-rewrite-*` snapshots on purpose.

## Server disk rule — what lives where (2026-09-11, CLAUDE.md §A.14.12 rule 6)

The server hosts only what it serves or builds. Everything else is on the PC:
- `C:\Users\rkgen\lcs-backups\` — the weekly catalog pull + EVERY daily `db_*.sql.gz` (the server keeps
  7 days: crontab `-mtime +7` on both dump-prune lines).
- `C:\Users\rkgen\lcs-archive\` — cold archives made by
  `scripts/ops/archive-from-server.sh <name> <abs-path>… --delete` (absolute paths inside; restore on the
  server with `tar -xzPf`). Archived 2026-09-11: `samples_*` (the orphaned `/samples` tree),
  `root-leftovers_*` (session staging/logs/nginx+env backups from /root), `publish-inbound_*`
  (+ `backups/staging-reports`), `decks-archived_*` (`decks/.archived`), `server-audit-results_*`
  (server-generated audit reports). The 1,811 superseded `<slug>-vN` deck dirs were deleted outright —
  they are inside `decks_20260911_144618.tar.gz`.
- The server's git checkout **excludes `docs/audit-results`** (11k QA PNGs, 3.5 GB) via
  `git sparse-checkout set --no-cone '/*' '!/docs/audit-results/'`. `git pull`/`deploy.sh` are unaffected.
  Undo: `git sparse-checkout disable`. Scripts that write reports there still work (the dir is simply
  untracked on the server) — archive + remove with the tool above when they pile up.

## Class data — nobody reads the rows (2026-11-14; legal decision, condition E10)

The four class tables (`class_rooms`, `class_seats`, `class_assignments`, `class_attempts`) hold what children did in a
class. The rule for support, debugging and every script:

- **No person, no script and no AI coding session reads rows of these tables, prints them, copies them to the PC
  or sends them to any outside service.** An outside service that received such rows would be a processor nobody
  was told about.
- **Scripts print counts only** (as `scripts/class-results/retention.js` and `live-db-check.js` do). A new script that
  touches these tables follows the same rule and says so in its header.
- A teacher's question about her class is answered from what she sees on her own screen, or by her deleting and
  remaking the class; never by looking the class up in the database.
- A fault that can only be found in the rows is reproduced on the local preview (`scripts/class-results/dev-server.js`,
  made-up children), not on production data.

#!/usr/bin/env bash
# The LIVE LIST of a language's readers, for build-hubs.js: one JSON line per published page (loc, slug, deck_id, type).
#   bash scripts/readers/live-list.sh <loc> > <file.jsonl>        run on the PC; reads the server, changes nothing
# The slugs come from the database (published pages only), the deck id from the page's own manifest.
set -euo pipefail
LOC="${1:?usage: live-list.sh <loc>}"; [[ "$LOC" =~ ^[a-z]{2}$ ]] || { echo "not a language: $LOC" >&2; exit 1; }
ssh -i "${USERPROFILE:-$HOME}/.ssh/id_ed25519" root@65.108.5.250 "LOC=$LOC bash -s" <<'REMOTE'
set -euo pipefail
. /opt/lessoncraftstudio/.deploy-env
PGPASSWORD="$LCS_DB_PASSWORD" psql -U lcs_user -h localhost lessoncraftstudio_prod -At -c "SELECT slug FROM decks WHERE status='published' AND language='$LOC' AND content_language IS NULL AND slug ~ '-k(628|629|630|631)-' ORDER BY slug" > "/tmp/readers-$LOC.txt"
LOC="$LOC" node -e '
const fs = require("fs"); const loc = process.env.LOC; let bad = 0;
for (const slug of fs.readFileSync("/tmp/readers-" + loc + ".txt", "utf8").split("\n").filter(Boolean)) {
  const dir = "/var/www/lcs-media/decks/" + loc + "/";
  const f = [dir + slug + "/manifest.json", dir + slug + "-v1/manifest.json"].find((x) => fs.existsSync(x));
  const t = f ? fs.readFileSync(f, "utf8") : "";
  const id = (t.match(/"deck_id"\s*:\s*"([^"]+)"/) || [])[1];
  if (!id) { bad++; process.stderr.write("no deck id: " + slug + "\n"); continue; }
  console.log(JSON.stringify({ loc, slug, deck_id: id, type: "K-" + slug.match(/-k(6\d\d)-/)[1] }));
}
process.exit(bad ? 1 : 0);'
rm -f "/tmp/readers-$LOC.txt"
REMOTE

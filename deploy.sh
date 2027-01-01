#!/bin/bash

# LessonCraftStudio Deployment Script
# This script handles the complete deployment process for Next.js standalone mode
#
# CRITICAL: Next.js standalone mode requires manual copying of static files!
# After building, we MUST copy:
# 1. .next/static → .next/standalone/.next/static (CSS, JS, fonts, etc.)
# 2. public → .next/standalone/public (images, static files)
#
# Without these copies, the website will have NO CSS/JavaScript!
#
# ============================================
# SAMPLE PROTECTION
# ============================================
# This script NEVER touches /opt/lessoncraftstudio/samples/
# Samples are served directly by nginx and survive all deployments
# See CLAUDE.md for sample management procedures

set -e  # Exit on any error

# ============================================
# SECRETS — server-side env include (NOT in git)
# ============================================
# Credential rotation 2026-07-03: DB credentials live in
# /opt/lessoncraftstudio/.deploy-env (root:root 600, gitignored), created by
# the rotation runbook. This script and the cron jobs source it; no secret is
# hardcoded in the repo anymore.
DEPLOY_ENV="/opt/lessoncraftstudio/.deploy-env"
if [ ! -f "$DEPLOY_ENV" ]; then
    echo "FATAL: $DEPLOY_ENV missing — create it (export LCS_DB_PASSWORD='...') before deploying."
    exit 1
fi
# shellcheck disable=SC1090
source "$DEPLOY_ENV"
if [ -z "${LCS_DB_PASSWORD:-}" ]; then
    echo "FATAL: LCS_DB_PASSWORD not set by $DEPLOY_ENV."
    exit 1
fi

echo "=========================================="
echo "LessonCraftStudio Deployment Script"
echo "=========================================="
echo ""

# Deploy lock (2026-12-03, payment review): two deploys at once would build into the same .next, stage the same
# release and switch twice — the second could put half-built files live. The lock is released when this script ends.
exec 9>/var/lock/lcs-deploy.lock
if ! flock -n 9; then
    echo "⛔ FATAL: another deploy is running (lock /var/lock/lcs-deploy.lock). Wait for it to finish, then deploy again."
    exit 1
fi

# ============================================
# SAMPLE PROTECTION - ISOLATED STORAGE
# ============================================
# Samples are stored in /var/www/lcs-media/samples/ - COMPLETELY ISOLATED
# from this deployment. This script CANNOT touch them.
echo "🔒 Sample protection: files in /var/www/lcs-media/samples/ (isolated)"
SAMPLE_COUNT=$(find /var/www/lcs-media/samples -name "*.jpeg" 2>/dev/null | wc -l)
WEBP_COUNT=$(find /var/www/lcs-media/samples -name "*.webp" 2>/dev/null | wc -l)
echo "   Found $SAMPLE_COUNT JPEG files, $WEBP_COUNT WebP files"
echo "   (Samples are managed via content manager - zero is valid)"
echo "✅ Samples are protected in isolated storage"
echo ""

# ============================================
# IMAGE LIBRARY PROTECTION - ISOLATED STORAGE
# ============================================
# Source PNG images are stored in /var/www/lcs-media/image-library/
# This is COMPLETELY ISOLATED from the code repository
echo "🔒 Image library protection check..."
IMAGE_LIB_COUNT=$(find /var/www/lcs-media/image-library -type f -name "*.png" 2>/dev/null | wc -l)
if [ "$IMAGE_LIB_COUNT" -lt 3000 ]; then
    echo ""
    echo "⛔ CRITICAL: Image library protection check FAILED!"
    echo "   Expected: 3000+ PNG files"
    echo "   Found: $IMAGE_LIB_COUNT files"
    echo ""
    echo "   The source image library may be missing or corrupted."
    echo "   Check: /var/www/lcs-media/image-library/"
    echo "   Or run: /opt/lessoncraftstudio/server-scripts/protect-image-library.sh"
    echo ""
    exit 1
fi
echo "   Found $IMAGE_LIB_COUNT PNG files in isolated storage"
echo "✅ Image library protected"
echo ""

# ============================================
# FLAGSHIP DRAWINGS PROTECTION - ISOLATED STORAGE (operator 2026-11-08)
# ============================================
# The accepted flagship drawings get the image library's protection: isolated masters in
# /var/www/lcs-media/flagship-art/drawn (never in git), lcs-media-owned, chattr +i, and their served renders
# (makers-assets/themes-512/...) chattr +i. Every protected file is checked by SHA-1 here and again after the deploy.
# Installed by scripts/ops/upload-flagship-art.sh → server-scripts/protect-flagship-art.sh; a deliberate fix:
# server-scripts/update-flagship-art.sh.
FA_DIR=/var/www/lcs-media/flagship-art
FA_COUNT=0; FA_RENDERS=0
if [ -f "$FA_DIR/masters.sha1" ]; then
    echo "🔒 Flagship drawings protection check..."
    FA_COUNT=$(grep -c . "$FA_DIR/masters.sha1")
    ( cd "$FA_DIR/drawn" && sha1sum -c --quiet ../masters.sha1 ) || { echo "⛔ CRITICAL: a protected flagship drawing is missing or changed in $FA_DIR/drawn"; exit 1; }
    if [ -s "$FA_DIR/renders.protected.sha1" ]; then
        FA_RENDERS=$(grep -c . "$FA_DIR/renders.protected.sha1")
        ( cd /var/www/lcs-media && sha1sum -c --quiet flagship-art/renders.protected.sha1 ) || { echo "⛔ CRITICAL: a protected flagship render is missing or changed under /var/www/lcs-media/makers-assets"; exit 1; }
    fi
    echo "✅ Flagship drawings protected: $FA_COUNT masters, $FA_RENDERS served renders"
else
    echo "   (flagship drawings not installed on the server yet — scripts/ops/upload-flagship-art.sh)"
fi
echo ""

# ============================================
# ROUND-10 LIBRARY DRAWINGS (redrawn + new) - ISOLATED STORAGE (2026-12-06)
# ============================================
# The accepted redrawn and new library drawings (scripts/worksheet-gen/lib/colour-art.js) get the same protection as the
# flagship drawings: masters in /var/www/lcs-media/colour-art/drawn/<set>/<theme>/<noun>.svg (never in git), lcs-media-owned,
# chattr +i, checked here by SHA-1 and again after the deploy. Installed by scripts/ops/upload-colour-art.sh →
# server-scripts/protect-colour-art.sh. Skips quietly until it is installed.
CA_DIR=/var/www/lcs-media/colour-art
CA_COUNT=0
if [ -f "$CA_DIR/masters.sha1" ]; then
    echo "🔒 Round-10 library drawings protection check..."
    CA_COUNT=$(grep -c . "$CA_DIR/masters.sha1")
    ( cd "$CA_DIR/drawn" && sha1sum -c --quiet ../masters.sha1 ) || { echo "⛔ CRITICAL: a protected round-10 library drawing is missing or changed in $CA_DIR/drawn"; exit 1; }
    echo "✅ Round-10 library drawings protected: $CA_COUNT masters"
fi
echo ""

# ============================================
# WORKSHEET & CONTENT MANAGER PROTECTION - ISOLATED STORAGE
# ============================================
echo "🔒 Worksheet generator protection check..."
WG_HTML_COUNT=$(find /var/www/lcs-media/worksheet-generators -maxdepth 1 -name "*.html" -type f 2>/dev/null | wc -l)
WG_JS_COUNT=$(find /var/www/lcs-media/worksheet-generators/js -name "*.js" -type f 2>/dev/null | wc -l)
ADMIN_COUNT=$(find /var/www/lcs-media/admin-panels -maxdepth 1 -name "*.html" -type f 2>/dev/null | wc -l)

# 16 files since the 33 old apps were removed (2026-11-06): the content managers, admin pages, cvc-words, blog pages.
if [ "$WG_HTML_COUNT" -lt 10 ]; then
    echo ""
    echo "⛔ CRITICAL: Worksheet generator protection check FAILED!"
    echo "   Expected: 10+ HTML files"
    echo "   Found: $WG_HTML_COUNT files"
    echo ""
    echo "   Check: /var/www/lcs-media/worksheet-generators/"
    echo "   Or run: /opt/lessoncraftstudio/server-scripts/setup-worksheet-isolation.sh"
    echo ""
    exit 1
fi

if [ "$WG_JS_COUNT" -lt 30 ]; then
    echo ""
    echo "⛔ CRITICAL: Translation JS protection check FAILED!"
    echo "   Expected: 30+ JS files"
    echo "   Found: $WG_JS_COUNT files"
    echo ""
    echo "   Check: /var/www/lcs-media/worksheet-generators/js/"
    echo ""
    exit 1
fi

echo "   Found $WG_HTML_COUNT HTML apps, $WG_JS_COUNT JS translations, $ADMIN_COUNT admin panels"

# ============================================
# DESIGN ELEMENTS PROTECTION - ISOLATED STORAGE
# ============================================
echo "🔒 Design elements protection check..."
DE_SVG_COUNT=$(find /var/www/lcs-media/design-elements -name "*.svg" -type f 2>/dev/null | wc -l)

if [ "$DE_SVG_COUNT" -lt 70 ]; then
    echo ""
    echo "⛔ CRITICAL: Design elements protection check FAILED!"
    echo "   Expected: 70+ SVG files"
    echo "   Found: $DE_SVG_COUNT files"
    echo ""
    echo "   Check: /var/www/lcs-media/design-elements/"
    echo "   Or run: /opt/lessoncraftstudio/server-scripts/setup-design-elements-protection.sh"
    echo ""
    exit 1
fi

echo "   Found $DE_SVG_COUNT design-element SVGs"
echo "✅ Worksheet generators protected"
echo ""

# ============================================
# DATABASE PROTECTION - PRE-DEPLOYMENT BACKUP
# ============================================
echo "🗄️  Checking database and creating backup..."
mkdir -p /opt/lessoncraftstudio/backups

# Get pre-deployment database counts
PRE_DB_PRODUCT_SAMPLES=$(PGPASSWORD="${LCS_DB_PASSWORD}" psql -U lcs_user -d lessoncraftstudio_prod -t -c "SELECT COUNT(*) FROM product_samples;" 2>/dev/null | tr -d ' ' || echo "0")
PRE_DB_SAMPLE_WORKSHEETS=$(PGPASSWORD="${LCS_DB_PASSWORD}" psql -U lcs_user -d lessoncraftstudio_prod -t -c "SELECT COUNT(*) FROM sample_worksheets;" 2>/dev/null | tr -d ' ' || echo "0")

echo "   Pre-deployment database: $PRE_DB_PRODUCT_SAMPLES product samples, $PRE_DB_SAMPLE_WORKSHEETS sample worksheets"

# Create database backup before deployment
BACKUP_FILE="/opt/lessoncraftstudio/backups/pre-deploy-$(date +%Y%m%d-%H%M%S).sql.gz"
PGPASSWORD="${LCS_DB_PASSWORD}" pg_dump -U lcs_user lessoncraftstudio_prod 2>/dev/null | gzip > "$BACKUP_FILE"
if [ -f "$BACKUP_FILE" ] && [ -s "$BACKUP_FILE" ]; then
    echo "   Database backup created: $BACKUP_FILE"
else
    echo "   ⚠️  Database backup may have failed (continuing deployment)"
fi
echo ""

# Navigate to project root
cd /opt/lessoncraftstudio

# 1. Pull latest code
echo "📥 Pulling latest code from repository..."
git pull

# 1b. Regenerate the static worksheet LANDINGS (plan rev 4, 2026-07-05): the ~30k
# /[locale]/worksheets/[slug] pages are nginx-served static HTML generated from
# content/seo-landing/*.json — NOT part of the Next build (content stays out of the
# webpack graph; a full regeneration is ~13s). Runs after git pull so landing-content
# commits deploy through the same command. Non-fatal on error (landings already on
# disk keep serving; the build below is independent).
# 1b-i. Refresh the real-content AUGMENT (Unit 3 "differentiate in place", 2026-07-06):
# manifest-derived word banks / sample problems / stats / dates per landing, written to
# /var/www/lcs-media/landings-augment/<locale>.json. NON-FATAL by design — the renderer
# tolerates a missing/stale augment file and renders the landing without the sections.
echo "📄 Refreshing landing real-content augment..."
node scripts/seo-landing/augment-landings-real-content.js --locales=all \
  && echo "   ✅ landing augment refreshed" \
  || echo "   ⚠️  landing augment failed (landings render without real-content sections)"

# 1b-ii. Refresh the LEVEL SET augment (Level Sets v2, 2026-10-15): per landing, the easy / core / hard
# pages of its worksheet face, read from the deck manifests on disk, written to
# /var/www/lcs-media/landings-augment/levels-<locale>.json. NON-FATAL like 1b-i — absent file ⇒ no block.
echo "📄 Refreshing landing Level Set augment..."
node scripts/seo-landing/augment-landings-levels.js --locales=all \
  && echo "   ✅ landing Level Set augment refreshed" \
  || echo "   ⚠️  landing Level Set augment failed (landings render without the three-levels block)"

# 1b-iii. Level Set HUB pages (2026-10-28): one indexable page per searched topic over noindex decks
# (frontend/content/seo-landing-hubs/, rendered by the same script below). HARD gate: a hub that fails
# the landing similarity / genericness / free-claim / deck-count checks must never be written to disk.
node scripts/seo-landing/verify-level-set-hubs.js || { echo "ERROR: a Level Set hub page fails its content gate — see scripts/seo-landing/verify-level-set-hubs.js"; exit 1; }

echo "📄 Regenerating static worksheet landings..."
node scripts/seo-landing/render-landing-html.js --out=/var/www/lcs-media/landings \
  && echo "   ✅ static landings regenerated" \
  || echo "   ⚠️  landing regeneration failed (existing static landings keep serving)"

# 1c. WORKSHEET MAKERS (2026-11-01, docs/makers/ARCHITECTURE.md §5.2 / §13, handoff 03-release-wiring):
# the makers are built + gated on the PC and uploaded as ONE release to /var/www/lcs-media/_staging/makers-release/
# (scripts/makers/release-pack.js); the server never builds a maker. install-release.js verifies every sha256,
# copies version folders only where absent (immutable per version), writes the pointers last, removes the stage.
# A no-op while nothing is staged — the makers stay unreleased until all 60 are built (operator 2026-10-31).
# Runs BEFORE the Next build (§20.4). Then gate 13 `registration` over the SERVED tree, HARD once a tree exists.
echo "🧩 Worksheet makers release..."
node scripts/makers/install-release.js || { echo "ERROR: the staged worksheet-makers release did not install — see scripts/makers/install-release.js"; exit 1; }
# the flagship renders this release just brought are locked in the same deploy (server-scripts/protect-flagship-art.sh)
if [ -f /var/www/lcs-media/flagship-art/renders.wanted.sha1 ]; then
    bash server-scripts/protect-flagship-art.sh --renders-only || echo "⚠️  WARNING: a served flagship render differs from its accepted drawing — install the right one with server-scripts/update-flagship-art.sh"
fi
if [ -f /var/www/lcs-media/makers/versions.json ]; then
    echo "🔎 Worksheet makers registration check..."
    node scripts/makers/gates/registration.js --served=/var/www/lcs-media/makers || { echo "ERROR: a released worksheet maker is incompletely registered — see scripts/makers/gates/registration.js"; exit 1; }
    # the makers' public pages: 647 pairs, unique metadata, no raw token, no near-duplicate page, old landings' words unchanged
    echo "🔎 Worksheet maker landings check..."
    node scripts/makers/gates/landings.js || { echo "ERROR: a worksheet maker landing fails its gate — see scripts/makers/gates/landings.js"; exit 1; }
fi

# 2. Navigate to frontend
cd frontend

# 3. Refresh Prisma client against any schema changes pulled in
#
# [ARC][SEO][DECK-PAGE] Phase 4a Checkpoint 2 fix per Adjudication 1 (α):
# `prisma generate` MUST run after `git pull` to refresh the Prisma client
# against any schema changes pulled in. Without this step, Prisma client
# consumers (publish-cli/db.js, frontend/lib/prisma.ts) silently fail with
# "Unknown argument" errors when accessing schema-migration-introduced
# columns (e.g., titleHash + descriptionHash from migration
# 20260509083000_add_seo_hash_columns).
#
# Phase 4a Checkpoint 1 reference retrofit surfaced this empirically: the
# DB row was found via findExistingBySlug, but deck.update({titleHash,
# descriptionHash}) failed with stale-client errors until manual
# `npx prisma generate` ran on Hetzner. See §A.5.1 doctrine for the
# parallel `prisma migrate deploy` two-step requirement.
#
# Phase 6 fold-cycle: §A.5.1 doctrinal extension absorbs this as TWO-STEP
# → THREE-STEP: deploy.sh now runs `prisma generate` automatically; only
# `prisma migrate deploy` remains manual (per §A.5.1's existing prose).
echo ""
echo "🔧 Generating Prisma client..."
npx prisma generate || { echo "ERROR: prisma generate failed"; exit 1; }
echo "✅ Prisma client regenerated"

# 4. Build the application — ZERO-DOWNTIME releases/current model (commission #1, 2026-07-03)
# The live server serves frontend/releases/current/server.js (symlink → releases/<BUILD_ID>/).
# It NEVER serves from .next/, so the build can wipe/rewrite .next/ freely while the site
# stays up — no pm2 stop, no ISR-writer-vs-rm race (ISR cache is written inside the release
# dir the worker realpathed at spawn, not .next/standalone).
# One-time migration: server-scripts/migrate-to-releases.sh (guard below enforces it ran).
echo ""
if [ ! -L releases/current ]; then
    echo "FATAL: frontend/releases/current symlink missing — the pm2 process still serves .next/standalone."
    echo "       Run server-scripts/migrate-to-releases.sh once, then re-run deploy.sh."
    exit 1
fi

# Guard: hreflang CJS mirror must match the TS SoT (drift breaks deck hreflang emission)
echo "🔎 hreflang mirror parity check..."
node /opt/lessoncraftstudio/scripts/publish-cli/hreflang-codes.test.js || { echo "ERROR: hreflang-codes.js has drifted from frontend/lib/seo/hreflang.ts — fix before deploying"; exit 1; }

# Guard: the static site header/footer baked into ~40,000 nginx-served pages
# (30,078 worksheet landings + ~9,752 deck players). Nine route segments are
# frozen into those files with NO build-time reference, so a route rename would
# orphan every one of them silently. This asserts each still resolves to a
# page.tsx, that all 11 locales are genuinely localized and escaped, that the
# three hide states (print / embed / landscape-fit) are present, and that
# --rewrite is byte-idempotent. Browser-free, ~1s.
echo "🔎 site-chrome route + locale guard..."
node /opt/lessoncraftstudio/scripts/publish-cli/site-chrome.test.js || { echo "ERROR: the static site chrome is broken — a renamed route would orphan ~40k baked links, or a locale lost its strings. See scripts/lib/site-chrome.js"; exit 1; }

# Guard: the deck action strip [Download PDF][Answer key][Make your own] baked
# into every deck.html + the landings' "Make your own" hero button. Strings ×11,
# maker landing slugs ×11×29, the /tools/ + /api/quota/dl routes, and a
# byte-exact inject/remove round trip on a real production deck. Browser-free.
echo "🔎 deck-actions strip guard..."
node /opt/lessoncraftstudio/scripts/publish-cli/deck-actions.test.js || { echo "ERROR: the deck action strip is broken — a locale lost its deckActions strings, a maker landing slug vanished, or /tools/ or /api/quota/dl moved. See scripts/lib/deck-actions.js"; exit 1; }
node /opt/lessoncraftstudio/scripts/publish-cli/deck-ladder.test.js || { echo "ERROR: the deck ladder strip is broken — a locale lost its deckLadder/levelSets strings, the set route moved, or the injector no longer round-trips. See scripts/lib/deck-ladder.js"; exit 1; }
# the Level Set PATHWAY (phase 3): every strand named x11, every type placed once (ladder-export coverage is measured on the PC)
node /opt/lessoncraftstudio/scripts/verify-level-set-pathways.js > /tmp/lcs-pathway-gate.log 2>&1 || { cat /tmp/lcs-pathway-gate.log | grep FAIL; echo "ERROR: the Level Set pathway is broken — a strand lost a locale name or a type is placed twice. See content/level-set-pathways/sequence.json"; exit 1; }
# the free-tier policy on every deck page (2026-10-01): metered PDF links, no "free" label, the play wall on screen versions
node /opt/lessoncraftstudio/scripts/publish-cli/deck-metering.test.js || { echo "ERROR: deck metering is broken — a deck page could give its PDF or screen version away unlimited. See scripts/lib/deck-metering.js"; exit 1; }

# Guard: the do-not-index marker (Level Set programme 2026-09-27). Decks published
# with manifest.indexable=false are visible to teachers but must never be offered
# to search engines. Browser-free, DB-free.
echo "🔎 do-not-index marker guard..."
node /opt/lessoncraftstudio/scripts/publish-cli/noindex-marker.test.js || { echo "ERROR: the do-not-index marker is broken — see scripts/publish-cli/noindex-marker.js"; exit 1; }

# Guard: CLAUDE.md §10 indexable-route rule. Every text/html surface must declare a
# canonical or a robots directive (nginx X-Robots-Tag counts). Ratcheted against a
# frozen baseline of pre-existing debt, so this fails only on NEWLY-ungated surfaces.
echo "🔎 Indexable-route rule check..."
node /opt/lessoncraftstudio/scripts/preflight-indexable-routes.js || { echo "ERROR: a text/html surface would ship with no robots/canonical directive — see CLAUDE.md §10"; exit 1; }

# Guard: a tool must be COMPLETELY registered. The two points that were never on
# the §21.5/§23.5 checklist both fail SILENTLY — a missing TOOL_CATEGORY files the
# tool in the wrong hub section, and a missing tool-previews/<key>.webp swaps its
# card picture for a generic glyph. Tool #38 shipped with both. The preview check
# is self-disabling where no previews exist (they are gitignored).
echo "🔎 Tool registration completeness check..."
node /opt/lessoncraftstudio/scripts/preflight-tool-registration.js || { echo "ERROR: a tool is incompletely registered — see the registration points in CLAUDE.md §23.5"; exit 1; }

# Guard: activity route resolution + card thumbnails. ⚠ CLAUDE.md §21.5 has called
# this "a BUILD-FAILING preflight gate" since E3 #1 — but NOTHING EVER RAN IT. It was
# a checklist wearing a gate's name, which is precisely how a missing card thumbnail
# reached the operator twice. It runs here now.
echo "🔎 Activity route + thumbnail check..."
node /opt/lessoncraftstudio/scripts/preflight-activity-routes.js || { echo "ERROR: an activity would 404 or ship with no card thumbnail — see CLAUDE.md §21.5"; exit 1; }
# WARN-only: do the activities still cover every worksheet type? (docs/activities-rebuild/coverage/) — a worksheet type added without a teaching point is reported, never blocks the deploy.
# answer-position tell: no activity may let one option RANK (smallest/middle/largest) win > half its rounds (2026-10-17;
# "the right answer is always the middle value" had shipped in 12 activities). Browser-free static pass.
node /opt/lessoncraftstudio/scripts/audit-activity-answer-rank.js || { echo "ERROR: an activity's right answer always sits at the same rank among its options — node scripts/audit-activity-answer-rank.js"; exit 1; }
node /opt/lessoncraftstudio/scripts/audit-activity-coverage.js > /tmp/lcs-activity-coverage.txt 2>&1 && tail -6 /tmp/lcs-activity-coverage.txt || { echo "⚠️  WARNING: activity coverage map out of date — node scripts/audit-activity-coverage.js"; tail -12 /tmp/lcs-activity-coverage.txt; }
# WARN-only (Daily Teaching System, Part 1): the content graph — every worksheet type under a teaching point, the
# authored order and prerequisites consistent, every tool, activity and landing the 11 language indexes name exists.
# It becomes a hard gate when units ship (Part 3). docs/daily-teaching-system/graph/README.md
node /opt/lessoncraftstudio/scripts/teaching-graph/gates.js --warn > /tmp/lcs-teaching-graph.txt 2>&1 || { tail -20 /tmp/lcs-teaching-graph.txt; echo "ERROR: the content-graph gate crashed (it does not fail on warnings). Most likely a page type reads the picture cache while it loads, and the server has none: node scripts/worksheet-gen/tools/check-types-load-without-cache.js"; exit 1; }; tail -4 /tmp/lcs-teaching-graph.txt
# HARD since Part 4.4 (2026-11-11: live unit pages show national objectives; it was WARN-only in Part 2): the
# curriculum registries — every node cites its source, every crosswalk row names an existing objective and can be
# shown without an invented id. It reads committed files only. docs/daily-teaching-system/curricula/README.md
node /opt/lessoncraftstudio/scripts/curricula/gates.js > /tmp/lcs-curricula.txt 2>&1 || { tail -12 /tmp/lcs-curricula.txt; echo "ERROR: a curriculum registry fails its gates — node scripts/curricula/gates.js"; exit 1; }
tail -3 /tmp/lcs-curricula.txt
# PC ONLY, before a deploy (it compiles a TypeScript module with esbuild, which the server does not have; on the
# server the call failed and, under set -e, stopped the deploy of 2026-11-11):
#   node scripts/class-results/build-skill-index.js --check   the skill index of class results is the build of today's sources
# HARD (Daily Teaching System, Part 3): units and sub packs — shape, teaching points, the filler lints (a teacher note
# names a mistake and gives words to use; no two points share a note; a lesson has two real assets), the guest
# teacher's script, tier truth (no string says free), the pages' strings. Committed files only; poison: --poison.
node /opt/lessoncraftstudio/scripts/units/gates.js || { echo "ERROR: a unit or a sub pack fails its gates — node scripts/units/gates.js (PLAN.md Parts 3-5)"; exit 1; }
# the coverage of the English school year (PLAN.md §13, item 2): a RATCHET — no new gap, and a closed gap leaves the list
node /opt/lessoncraftstudio/scripts/units/coverage.js --loc=en --gate --poison || { echo "ERROR: the coverage of the English school year moved — node scripts/units/coverage.js --loc=en --gate (a new gap: fix it; a closed gap: take it off scripts/units/coverage-known.en.json)"; exit 1; }
node /opt/lessoncraftstudio/scripts/units/coverage.js --loc=de --gate --poison || { echo "ERROR: the coverage of the German school year moved — node scripts/units/coverage.js --loc=de --gate (a new gap: fix it; a closed gap: take it off scripts/units/coverage-known.de.json)"; exit 1; }
# HARD (Part 4.8): the weeks a unit's definition and description name are the weeks counted from its lessons' class days
node /opt/lessoncraftstudio/scripts/units/apply-pacing-to-defs.js --check || { echo "ERROR: a unit definition names weeks that are not the counted ones — node scripts/units/apply-pacing-to-defs.js"; exit 1; }
# HARD (Part 11.6): every picture of a real plan page that a looks file names is on the server (a looks file committed
# without its upload would show broken pictures on every topic page of the language). Poison: --poison.
node /opt/lessoncraftstudio/scripts/units/check-looks-served.js || { echo "ERROR: a picture of the teaching looks is not on the server — bash scripts/units/upload-looks.sh <loc> (on the PC)"; exit 1; }
# HARD (Daily Teaching System, Part 6): the curriculum pages are what assemble.js writes from the curriculum registry
# and the units; every lesson and worksheet a line names exists; no line quotes the wording of an objective; no page
# is thin, says free or claims an approval. Committed files only; poison: --poison.
node /opt/lessoncraftstudio/scripts/curriculum-pages/gates.js || { echo "ERROR: a curriculum page fails its gates — node scripts/curriculum-pages/gates.js (PLAN.md Part 6)"; exit 1; }
node /opt/lessoncraftstudio/scripts/schools/gates.js || { echo "ERROR: the For schools page fails its gates — node scripts/schools/gates.js (PLAN.md Part 6)"; exit 1; }
node /opt/lessoncraftstudio/scripts/assessments/gates.js || { echo "ERROR: a unit check fails its gates — node scripts/assessments/gates.js (PLAN.md Part 7)"; exit 1; }
# the panel that explains the Teacher plan and the pricing lines (Part 11.2): strings complete, no free claim, no price in a string
node /opt/lessoncraftstudio/scripts/teacher-gate/gates.js || { echo "ERROR: the Teacher-plan panel fails its gates — node scripts/teacher-gate/gates.js (PLAN.md Part 11.2)"; exit 1; }
# what the site says about free use matches lib/quota.ts, no word has lost its accents, the English is American (all 11 languages)
node /opt/lessoncraftstudio/scripts/teacher-gate/free-texts-gate.js || { echo "ERROR: a text promises more free use than there is, or is misspelled — node scripts/teacher-gate/free-texts-gate.js"; exit 1; }
# HARD (Part 4.5): the German teacher notes address the teacher with "du", as the German site does; a formal
# "Sie" or "Ihre" left by a draft fails. Committed files only.
node /opt/lessoncraftstudio/scripts/units/notes/de-address.js --check > /tmp/lcs-de-address.txt 2>&1 || { tail -8 /tmp/lcs-de-address.txt; echo "ERROR: a German teacher note addresses the teacher formally — node scripts/units/notes/de-address.js"; exit 1; }
# HARD (Part 5): the guest teacher scripts the site holds are the merge of their text files (a correction made in
# scripts/sub-plans/texts/ and not merged would be reviewed and never shown). Committed files only.
node /opt/lessoncraftstudio/scripts/sub-plans/apply-texts.js --check > /tmp/lcs-sub-texts.txt 2>&1 || { tail -8 /tmp/lcs-sub-texts.txt; echo "ERROR: the guest teacher scripts are not the merge of their text files — node scripts/sub-plans/apply-texts.js"; exit 1; }
# PC ONLY, before a deploy (it reads the deck catalog dump out/teaching-graph/decks.tsv, which the server does not have):
#   node scripts/units/assemble.js --loc=<loc> --check   the committed units file is what the assembler writes today

# Guard: no false price claim in the activity BODY prose. verify-activity-serp-copy
# gates page_title + page_intro — the search-results surface — and nothing gated the
# body, so when "free" was removed from the 939 landing meta fields, 1,261 body strings
# and 88 `templates` strings kept it. Plays are metered (frontend/lib/quota.ts), so the
# claim is false. This also bans the claim's SECOND carrier ("frei zugänglich",
# "vrij toegankelijk"), which two native panels found and no pattern check had.
echo "🔎 Activity prose price-claim check..."
node /opt/lessoncraftstudio/scripts/verify-activity-prose-claims.js || { echo "ERROR: an activity claims to be free, but plays are metered — see frontend/lib/quota.ts"; exit 1; }

# Guard: the clock activity's screen-reader strings. A missing key does NOT throw — txt()
# falls back to English and then to the KEY NAME, so the defect ships as the literal string
# "srReadOffMark" read aloud to a blind child, and nothing reports it. This also asserts that
# no hand description states a time (which is the answer) and that four native-panel
# invariants hold — the Dutch "één" acutes, the German accusative, the Italian "numero".
# Browser-free, so it belongs in the deploy rather than in a dev run.
echo "🔎 Clock activity screen-reader strings..."
node /opt/lessoncraftstudio/scripts/verify-clock-digital-strings.js || { echo "ERROR: a clock screen-reader string is missing, dead, or states the answer"; exit 1; }

# Guard: a printable VARIATION must differ from the deck its base already
# publishes. A variation spec spreads base.difficulty[src] and applies an
# override; when that override is empty and src is the level the base wave itself
# ships, the two resolve to a byte-identical generator config and the "variation"
# is the published base deck with a new theme and title. Nothing else could see
# it — the specs compile, the decks build, the titles ARE distinct so every SEO
# gate passes, and the similarity gate scores prose rather than configuration.
# Measured on nt20-B-VAR wave 2: five of thirteen proposed faces, caught by two
# native panels reading the render rather than by any gate. Browser-free.
echo "🔎 Printable variation distinctness check..."
node /opt/lessoncraftstudio/scripts/worksheet-gen/tools/gate-variation-distinct.js || { echo "ERROR: a worksheet variation resolves to the same config as the deck its base publishes"; exit 1; }

# Letter/word tracing glyph set. Browser-free, pure geometry. Guards the defect
# class the whole dataset exists to kill — a traced letter drawn as a stroked
# FONT OUTLINE, i.e. two parallel dashed contours per stem instead of one
# centreline. Also guards coverage (a locale's own capital resolving to nothing)
# and the refuse-don't-guess contract (an unknown glyph must throw, never fall
# back to printing some other letter). Every check is poison-tested both ways.
echo "🔎 Letter-tracing glyph check..."
node /opt/lessoncraftstudio/scripts/verify-letter-strokes.js || { echo "ERROR: the letter tracing glyph set is broken — see scripts/worksheet-gen/data/tracing/letter-strokes.js"; exit 1; }

# Worksheets hub sidebar: every printable family must list EXACTLY its expected
# rows under its type (docs/worksheet-gen/b3-designs/hub-expectations.json), and
# the key must reach the rail at all — apps.<key> with a legal default_subject,
# slug/name in all 11 locales, absent from the interactive set. Measured
# 2026-09-13: past batches vanished because a key without apps.<key> renders
# NOWHERE in the rail while ?type= still works. Runs the hub's OWN
# expandHubRows + applyLandingFilters + taxonomy.ts (transpiled), no stubs;
# poison-tested 12/12. Browser-free, DB-free. --warn-missing-keys until the
# nt20-C landings are committed (then dropped: CLAUDE.md §25).
echo "🔎 Worksheets hub type-row check..."
node /opt/lessoncraftstudio/scripts/verify-hub-type-rows.js || { echo "ERROR: a printable family is missing or mis-counted on /worksheets — see docs/worksheet-gen/b3-designs/hub-expectations.json + scripts/verify-hub-type-rows.js"; exit 1; }
# nt10-D (b4): the same gate over the b4 matrix; --warn-missing-keys until the b4 landings are committed (then dropped: CLAUDE.md §26).
node /opt/lessoncraftstudio/scripts/verify-hub-type-rows.js --expect=docs/worksheet-gen/b4-designs/hub-expectations.json || { echo "ERROR: an nt10-D family is missing or mis-counted on /worksheets — see docs/worksheet-gen/b4-designs/hub-expectations.json"; exit 1; }
# nt10-E (b5): the same gate over the b5 matrix (0 cells = the rail must show NOTHING for that key there);
# --warn-missing-keys until the b5 landings are committed (then dropped at close-out).
node /opt/lessoncraftstudio/scripts/verify-hub-type-rows.js --expect=docs/worksheet-gen/b5-designs/hub-expectations.json || { echo "ERROR: an nt10-E family is missing or mis-counted on /worksheets — see docs/worksheet-gen/b5-designs/hub-expectations.json"; exit 1; }
# nt5-F (b6): the same gate over the b6 matrix (cursive-writing sv/fi = 0 rows, refused);
# HARD since 2026-09-25 (all 318 b6 landings + decks live).
node /opt/lessoncraftstudio/scripts/verify-hub-type-rows.js --expect=docs/worksheet-gen/b6-designs/hub-expectations.json || { echo "ERROR: an nt5-F family is missing or mis-counted on /worksheets — see docs/worksheet-gen/b6-designs/hub-expectations.json"; exit 1; }
# nt2-G (b7): the two flagship families (find-the-differences + how-to-draw), 11 rows per key per locale;
# HARD from the first deploy that carries the b7 landings (all 11 locales composed before deploy, 2026-10-09).
node /opt/lessoncraftstudio/scripts/verify-hub-type-rows.js --expect=docs/worksheet-gen/b7-designs/hub-expectations.json || { echo "ERROR: an nt2-G family is missing or mis-counted on /worksheets — see docs/worksheet-gen/b7-designs/hub-expectations.json"; exit 1; }
# b8 Handmade Mazes (maze-puzzles): base + 19 faces = 20 rows per locale ×11; HARD from the first deploy that
# carries the b8 landings (all 11 locales composed before that deploy, 2026-10-12).
node /opt/lessoncraftstudio/scripts/verify-hub-type-rows.js --expect=docs/worksheet-gen/b8-designs/hub-expectations.json || { echo "ERROR: the b8 maze family is missing or mis-counted on /worksheets — see docs/worksheet-gen/b8-designs/hub-expectations.json"; exit 1; }
# b9 Picture Tracing (picture-tracing): base + 19 faces = 20 rows per locale ×11; HARD from the first deploy that
# carries the b9 landings (all 11 locales composed before that deploy, 2026-10-22).
node /opt/lessoncraftstudio/scripts/verify-hub-type-rows.js --expect=docs/worksheet-gen/b9-designs/hub-expectations.json || { echo "ERROR: the b9 picture-tracing family is missing or mis-counted on /worksheets — see docs/worksheet-gen/b9-designs/hub-expectations.json"; exit 1; }
# Hub theme truth (2026-10-18): every theme the /worksheets rail offers opens ONLY that theme, by each
# deck's own tag (Level Set copies and collapsed sheets used to borrow their landing's theme — 38% wrong
# in en). Reads the DB, so it sources .env.production; --poison proves the pre-fix shape still fails.
( set -a; . /opt/lessoncraftstudio/frontend/.env.production 2>/dev/null; set +a; node /opt/lessoncraftstudio/scripts/verify-hub-theme-truth.js --poison ) || { echo "ERROR: a /worksheets theme filter shows worksheets of another theme — see scripts/verify-hub-theme-truth.js"; exit 1; }
# Sitemap integrity (2026-10-18, "make sure the sitemap is flawless"): topic slugs unique per locale
# (sv feelings/emotions shared one URL), landing + deck-family hreflang reciprocal (18,603 one-way pairs
# before), the static-landing port in sync. Static, poison-tested.
node /opt/lessoncraftstudio/scripts/verify-sitemap-integrity.js --poison || { echo "ERROR: the sitemap would carry a duplicate topic URL or one-way hreflang — see scripts/verify-sitemap-integrity.js"; exit 1; }
# The judge of the post-flip sitemap URL check (noindex / redirect / status / canonical), both directions. Pure.
node /opt/lessoncraftstudio/scripts/seo/build-robots.js --self-test > /dev/null || { echo "ERROR: scripts/seo/build-robots.js --self-test failed"; exit 1; }
node /opt/lessoncraftstudio/scripts/seo/build-pdf-canonical.js --self-test > /dev/null || { echo "ERROR: scripts/seo/build-pdf-canonical.js --self-test failed"; exit 1; }
# SEO is guarded like the payments (operator 2026-12-24): these STOP a release. The rules: header of seo-rules-gate.js; the daily watch: seo-watch.js.
node /opt/lessoncraftstudio/scripts/seo/seo-rules-gate.js --self-test > /dev/null || { echo "ERROR: scripts/seo/seo-rules-gate.js --self-test failed"; exit 1; }
node /opt/lessoncraftstudio/scripts/seo/seo-rules-gate.js || { echo "ERROR: this release breaks an SEO rule — see the lines above"; exit 1; }
# a topic page shows the complete variety, never a page full of one template (operator 2027-01-01)
node /opt/lessoncraftstudio/scripts/seo/check-topic-kinds.js --poison || { echo "ERROR: scripts/seo/check-topic-kinds.js failed"; exit 1; }
node /opt/lessoncraftstudio/scripts/seo/seo-watch.js --self-test > /dev/null || { echo "ERROR: scripts/seo/seo-watch.js --self-test failed"; exit 1; }
node /opt/lessoncraftstudio/scripts/seo/seo-watch.js --lock || [ "${SEO_OVERRIDE:-0}" = "1" ] || { echo "ERROR: an SEO fault has been open for two days or more: repair it first"; exit 1; }
node /opt/lessoncraftstudio/scripts/seo/check-sitemap-urls.js --self-test > /dev/null || { echo "ERROR: scripts/seo/check-sitemap-urls.js --self-test failed"; exit 1; }

# Guard: a `font:` shorthand with an UNQUOTED family whose identifier starts with a
# digit — `Baloo 2` — is INVALID CSS, and an invalid component invalidates the WHOLE
# shorthand: the size and the weight go down with the family. Measured in a browser:
# `font:700 22px Baloo 2,...` computes to 16px/400/Times. It is invisible three ways
# (nothing errors, the family still looks right under an inherited Baloo, and SVG text
# still SCALES correctly off the wrong base), which is how 37 of them accumulated and
# how unroll-tape shipped 27%-small numerals. Ratcheted: the baseline may only shrink.
echo "🔎 Dropped font-shorthand check..."
node /opt/lessoncraftstudio/scripts/audit-font-shorthand.js || { echo "ERROR: a \`font:\` shorthand with an unquoted family is dropped whole — write it longhand, family QUOTED"; exit 1; }
# The readers (Daily Teaching System, Part 8): no book with a word its set has not taught, and the word list is what its recorded parses say
node /opt/lessoncraftstudio/scripts/readers/gate.js --poison || { echo "ERROR: a reader holds a word its set has not taught, or the word list and its parses disagree — see scripts/readers/gate.js"; exit 1; }
node /opt/lessoncraftstudio/scripts/readers/gate.de.js --poison || { echo "ERROR: a German Leseheft holds a word its stage has not taught, or a word the German rules cannot read — see scripts/readers/gate.de.js"; exit 1; }
node /opt/lessoncraftstudio/scripts/readers/gate.sv.js --poison || { echo "ERROR: a Swedish småbok holds a word its stage has not taught, or a word the Swedish rules cannot read — see scripts/readers/gate.sv.js"; exit 1; }
node /opt/lessoncraftstudio/scripts/readers/gate.no.js --poison || { echo "ERROR: a Norwegian småbok holds a word its steg has not taught, or a word the Norwegian rules cannot read — see scripts/readers/gate.no.js"; exit 1; }
node /opt/lessoncraftstudio/scripts/readers/gate.nl.js --poison || { echo "ERROR: a Dutch leesboekje holds a word its stap has not taught, or a word the Dutch rules cannot read — see scripts/readers/gate.nl.js"; exit 1; }
node /opt/lessoncraftstudio/scripts/readers/gate.fr.js --poison || { echo "ERROR: a French petit livre holds a word its étape has not taught, or a word the French rules cannot read — see scripts/readers/gate.fr.js"; exit 1; }
node /opt/lessoncraftstudio/scripts/readers/gate.fi.js --poison || { echo "ERROR: a Finnish minikirja holds a word its vaihe has not taught, or a word the Finnish syllable rules cannot read — see scripts/readers/gate.fi.js"; exit 1; }
node /opt/lessoncraftstudio/scripts/readers/gate.da.js --poison || { echo "ERROR: a Danish minibog holds a word its trin has not taught, or a word the Danish rules cannot read — see scripts/readers/gate.da.js"; exit 1; }
node /opt/lessoncraftstudio/scripts/readers/gate.it.js --poison || { echo "ERROR: an Italian libretto holds a word its tappa has not taught, or a word the Italian syllable rules cannot read — see scripts/readers/gate.it.js"; exit 1; }
node /opt/lessoncraftstudio/scripts/readers/gate.es.js --poison || { echo "ERROR: a Mexican minilibro holds a word its etapa has not taught, or a word the Spanish syllable rules cannot read — see scripts/readers/gate.es.js"; exit 1; }
node /opt/lessoncraftstudio/scripts/readers/gate.pt.js --poison || { echo "ERROR: a Brazilian livrinho holds a word its etapa has not taught, or a word the Portuguese syllable rules cannot read — see scripts/readers/gate.pt.js"; exit 1; }
node /opt/lessoncraftstudio/scripts/readers/gate-homepage-room.js || { echo "ERROR: a language has live readers but no Reading Room on its homepage — add it to READERS_ROOM_TEXT in frontend/app/[locale]/page.tsx"; exit 1; }
# Gate (Daily Teaching System, PLAN §0 rule 9b): every product a language has live is on its homepage, menu, hubs and sitemap
node /opt/lessoncraftstudio/scripts/daily/gate-visible.js || { echo "ERROR: something live is hidden (homepage door, menu, hub list or sitemap) — see the HIDDEN lines above"; exit 1; }
# The readers hubs (/en/readers, Part 8.2): every live book on its set or level page, no hub lists a deck that is not
# live, a page exactly when a group has 3 or more books, unique titles and descriptions (scripts/readers/gate-hubs.js)
node /opt/lessoncraftstudio/scripts/readers/gate-hubs.js --decks-root=/var/www/lcs-media/decks --poison || { echo "ERROR: the readers hubs disagree with the live reader decks — node scripts/readers/build-hubs.js <live list>, see scripts/readers/gate-hubs.js"; exit 1; }

# Guard: image-library WebP mirrors must be uniform per directory. A HALF-mirrored
# directory lets a worksheet bake its palette art from a variant and crop its reveal
# art from the raw file; the two disagree and a child sees puzzle pieces change
# picture on drop. That shipped on 2026-08-02 (animals theme, Grid Match). Nothing
# errors when it happens — the apps fall back silently — so only this check sees it.
echo "🔎 Image-library variant-mirror uniformity..."
( cd /opt/lessoncraftstudio/frontend && node /opt/lessoncraftstudio/scripts/audit-theme-webp-coverage.js ) \
  || { echo "ERROR: an image directory is half-mirrored — see CLAUDE.md §A.7.2"; exit 1; }

# Guard: the hosted-worksheet CSP must keep granting allow-modals. Saved worksheets
# are served sandboxed so teacher HTML gets an opaque origin and can never read the
# site's auth token — but the HTML spec's sandboxed-modals flag ALSO silences
# window.print(), so without that one token the celebration's "Print my worksheet"
# fires its listener and the browser discards the call. It shipped that way and read
# as a dead button. --contract-only because Hetzner has no Chromium (measured); the
# browser half of this gate is a dev run.
echo "🔎 Hosted-worksheet print CSP contract..."
node /opt/lessoncraftstudio/scripts/audit-tool-print-sheets.js --contract-only \
  || { echo "ERROR: hosted worksheets would ship with Print dead — see CLAUDE.md §7 / play/w route"; exit 1; }

# Guard: the settings drawer's contract. The shell renders exactly three field
# types and has no else branch, so an unknown type ships as a labelled row with
# no control; a key absent from `defaults` starts undefined, so no chip reads as
# selected; and commitSettings guards BOTH render() and onSettings(), so a tool
# with neither -- or one that spells the hook onSettingsChange -- has 100% dead
# settings by construction. All silent.
# --contract-only because Hetzner has no Chromium. The half that measures
# whether an option actually CHANGES THE BOARD is a dev run
# (audit-settings-efficacy.js --all / --all-activities) and belongs in the
# per-tool and per-activity definition of done, not here.
echo "🔎 Settings-drawer contract..."
node /opt/lessoncraftstudio/scripts/audit-settings-efficacy.js --contract-only \
  || { echo "ERROR: a settings field would ship inert — see lcs-shell.js:590-637"; exit 1; }

# ============================================
# PAYMENT-SYSTEM PROTECTION (pre-build FAIL)
# ============================================
# The LEMONSQUEEZY_* env in source frontend/.env.production is copied into every release
# (line ~"cp .env.production"). If the webhook secret (or API key / store id) is ever lost
# or emptied, live purchases 401 silently and NO subscription activates. Refuse to build so
# a broken payment env can never ship. See CLAUDE.md §A "Payment-system protection".
echo "💳 Payment env guard (LEMONSQUEEZY_* present)..."
PAY_ENV="/opt/lessoncraftstudio/frontend/.env.production"
for V in LEMONSQUEEZY_WEBHOOK_SECRET LEMONSQUEEZY_API_KEY LEMONSQUEEZY_STORE_ID; do
    VAL=$(grep -m1 "^${V}=" "$PAY_ENV" | sed "s/^${V}=//")
    if [ -z "$VAL" ]; then
        echo ""
        echo "⛔ FATAL: payment env var ${V} is missing/empty in ${PAY_ENV}"
        echo "   Refusing to deploy — a purchase would not activate a subscription."
        echo "   Restore it before deploying (see CLAUDE.md §A payment protection)."
        echo ""
        exit 1
    fi
done
echo "✅ Payment env present (webhook secret + API key + store id)"

# Stripe Managed Payments (2026-12; LS closed to new orders on 2 Dec 2026 and stops processing on 31 Mar 2027).
# Stripe sells since 3 Dec 2026: every live var is required -> FATAL when any is missing (a deploy without them would
# leave the pricing page unable to sell and every Stripe renewal unrecorded). LCS_-prefixed on purpose: the seller
# era left stale STRIPE_* values in this file. The sandbox set (LCS_STRIPE_TEST_*) is optional (admin tests + canary).
STRIPE_LIVE_VARS="LCS_STRIPE_SECRET_KEY LCS_STRIPE_WEBHOOK_SECRET LCS_STRIPE_PRICE_YEARLY LCS_STRIPE_PRICE_MONTHLY LCS_STRIPE_PRODUCT_IDS"
STRIPE_MISSING=""
for V in $STRIPE_LIVE_VARS; do
    VAL=$(grep -m1 "^${V}=" "$PAY_ENV" | sed "s/^${V}=//")
    [ -z "$VAL" ] && STRIPE_MISSING="$STRIPE_MISSING $V"
done
if [ -n "$STRIPE_MISSING" ]; then
    echo ""
    echo "⛔ FATAL: the live Stripe env is incomplete in ${PAY_ENV}; missing:${STRIPE_MISSING}"
    echo "   Refusing to deploy — checkout or the Stripe webhook would fail for real buyers."
    echo ""
    exit 1
else
    echo "✅ Stripe env present (secret key + webhook secret + prices + products)"
fi

# Payment protection (2026-12-03 payment review, docs/ops/payments-runbook.md). Before the build:
#  - the payment settings have the right SHAPE (no quotes, live key in the live slot, written once, e-mail on, mode 600);
#  - the payment wiring is intact (an unrelated edit to middleware, Cloudflare rules, schema, routes or this script
#    could stop payments being recorded): payment-contract.test.js;
#  - the Stripe helper functions still compute the right answers (signature, status, periods, paying-twice rule).
echo "💳 Payment settings shape, payment wiring contract, Stripe helper tests..."
node /opt/lessoncraftstudio/scripts/payments/check-payment-env.js --file="$PAY_ENV" || { echo "⛔ FATAL: the payment settings are malformed (see above). Refusing to deploy."; exit 1; }
node /opt/lessoncraftstudio/scripts/payments/payment-contract.test.js || { echo "⛔ FATAL: a change would break the payment system (see above). Refusing to deploy."; exit 1; }
# the checks themselves still work: each must FAIL on a deliberately broken copy
node /opt/lessoncraftstudio/scripts/payments/payment-contract.test.js --poison > /dev/null || { echo "⛔ FATAL: payment-contract.test.js --poison: a payment check can no longer fail"; exit 1; }
node /opt/lessoncraftstudio/scripts/payments/check-payment-env.js --poison > /dev/null || { echo "⛔ FATAL: check-payment-env.js --poison: a settings check can no longer fail"; exit 1; }
bash /opt/lessoncraftstudio/scripts/payments/scan-bundle-secrets.sh --poison > /dev/null || { echo "⛔ FATAL: scan-bundle-secrets.sh --poison: the secret scan can no longer find a secret"; exit 1; }
node --experimental-transform-types /opt/lessoncraftstudio/scripts/payments/test-stripe-lib.mts 2>/dev/null | tail -1
[ "${PIPESTATUS[0]}" -eq 0 ] || { echo "⛔ FATAL: the Stripe helper tests fail (scripts/payments/test-stripe-lib.mts). Refusing to deploy."; exit 1; }

# Disk-space guard (added 2026-09-11 after the disk audit). A Next build writes several GB
# (.next/cache alone is ~2.6 GB) and the 2026-06-16 full disk crashed Postgres. Abort well
# before that; warn early so the weekly housekeeping/backup trend is visible at every deploy.
# Override the floor for a genuine emergency deploy: DEPLOY_MIN_FREE_GB=5 bash deploy.sh
DEPLOY_MIN_FREE_GB="${DEPLOY_MIN_FREE_GB:-20}"
DEPLOY_WARN_FREE_GB="${DEPLOY_WARN_FREE_GB:-60}"
FREE_GB=$(df --output=avail -BG / | tail -1 | tr -dc '0-9')
echo "💽 Disk guard: ${FREE_GB} GB free on / (abort < ${DEPLOY_MIN_FREE_GB}, warn < ${DEPLOY_WARN_FREE_GB})"
if [ "${FREE_GB:-0}" -lt "$DEPLOY_MIN_FREE_GB" ]; then
    echo ""
    echo "⛔ FATAL: only ${FREE_GB} GB free — a build needs headroom and a full disk takes Postgres down."
    echo "   Run server-scripts/housekeeping.sh, check /opt/lessoncraftstudio/backups, then redeploy."
    echo ""
    exit 1
elif [ "${FREE_GB:-0}" -lt "$DEPLOY_WARN_FREE_GB" ]; then
    echo "⚠️  WARNING: ${FREE_GB} GB free is below the ${DEPLOY_WARN_FREE_GB} GB comfort line — see CLAUDE.md §A.14.12"
fi

echo ""
echo "🧹 Cleaning stale build output to force full regeneration..."
echo "   (safe while live: the running server serves releases/current/, not .next/)"
rm -rf .next/server .next/standalone
echo "🔨 Building Next.js application (nice -n 10 so the live server keeps CPU)..."
export BUILD_DATE=$(date -u +%Y-%m-%dT%H:%M:%SZ)
echo "   BUILD_DATE=${BUILD_DATE}"
# Heap 50GB + 4h-timeout (2026-07-05 incident, measured across 5 instrumented builds — see
# memory/project_build_incident_2026_07_05.md for the falsification table):
#  - This app's COLD webpack seal genuinely needs ~35-40GB heap and ~30-50min. Below that it
#    either V8-heap-OOMs (24GB: FATAL NewConsString) or GC-thrash-pins at the cap forever
#    (20/32GB: RSS pinned, mu→0.04, zero progress). The ONLY builds that ever completed on
#    2026-07-05 ran at 40-50GB. WARM builds need far less, but the cap must cover the cold
#    case or the first invalidating commit (taxonomy/topic/sitemap touch) bricks deploys.
#  - vm.max_map_count=65530 (default) was a SECOND independent killer (std::bad_alloc at
#    ~17-19GB RSS regardless of heap). FIXED: 1048576, persisted in /etc/sysctl.conf.
#  - Landings are on-demand ISR (generateStaticParams → [], setRequestLocale in the page);
#    SSG-enumerating the ~30k landings is NOT the compile cost (compile runs before params),
#    but ISR keeps the generation phase light. Do NOT revert landings to SSG.
#  - Do not delete a MATCHING warm .next/cache; a mismatched one may be reset deliberately
#    ONCE after code stabilizes. deploy.sh only removes .next/server + .next/standalone.
# Google Fonts now and then answers with /l/font?kit= URLs, which next/font cannot read: "Cannot read properties of null
# (reading '1')" in google/loader.js (measured 2026-11-06: about 1 reply in 30, two failed deploys in a row). Only that
# failure is built again; anything else stops at once.
BUILD_LOG="$(mktemp)"
BUILD_RC=1
for BUILD_TRY in 1 2 3 4; do
  NODE_OPTIONS="--max-old-space-size=8192" nice -n 10 timeout 1800 npm run build 2>&1 | tee "$BUILD_LOG" || true
  BUILD_RC=${PIPESTATUS[0]}
  [ "$BUILD_RC" -eq 0 ] && break
  grep -q 'An error occurred in `next/font`' "$BUILD_LOG" || break
  echo "⚠ next/font could not read a Google Fonts reply. Building again (try $BUILD_TRY of 4)."
done
rm -f "$BUILD_LOG"
[ "$BUILD_RC" -eq 0 ] || { echo "BUILD FAILED (OOM or >90 min) — check the log for 'heap out of memory' vs a genuine hang. Aborting."; exit 1; }

# No payment secret may be in the files browsers download (2026-12-03 payment review).
echo "🔎 Payment secrets in the browser files..."
bash /opt/lessoncraftstudio/scripts/payments/scan-bundle-secrets.sh .next/static .env.production || { echo "⛔ FATAL: a secret would be published to every visitor (see above). Refusing to deploy."; exit 1; }

# 4b. Stage new release under releases/<BUILD_ID> (zero-downtime)
# The running server continues serving from releases/current/ while we prepare
echo ""
echo "📂 Staging new release..."
NEW_BUILD_ID="$(cat .next/BUILD_ID 2>/dev/null || echo "unknown-$(date +%s)")"
mkdir -p releases
RELEASE_DIR="releases/${NEW_BUILD_ID}"
rm -rf "$RELEASE_DIR"
# 2026-07-06 NEXT-START RELEASE MODEL (replaces standalone — outputFileTracing is off,
# so Next emits no standalone dir; build #14 proved compile drops 90min/50GB → 4min/2.3GB
# without the tracer). A release = a full .next copy + symlinks to the shared checkout
# (node_modules, public) + its own config/env copies. pm2 runs `next start` with
# cwd=releases/current; the symlink flip keeps the same zero-downtime semantics.
if [ ! -f .next/BUILD_ID ]; then
    echo "FATAL: .next/BUILD_ID missing — build did not produce output. Aborting."
    exit 1
fi
mkdir -p "$RELEASE_DIR"
echo "   → Copying .next into staged release (next-start model)"
cp -a .next "$RELEASE_DIR/.next"
rm -rf "$RELEASE_DIR/.next/cache"   # build cache stays in frontend/.next only; releases stay slim
# Carry the live release's resized-image cache forward (2026-10-28). Each release
# used to start with an EMPTY .next/cache/images, so for hours after every deploy
# Next re-resized every hub card (~8,600 in the first 2.5 h of the #143 deploy, on
# top of ~420k /_next/image requests a day) — exactly when the server is busiest.
# Entries are keyed by image URL + width + quality, not by build, so they stay valid.
# Hard links (cp -al): instant, no extra disk; the old release's copy is still
# emptied by the retired-release cleanup below without touching these.
PREV_IMAGES="$(readlink -f releases/current 2>/dev/null)/.next/cache/images"
if [ -d "$PREV_IMAGES" ]; then
    mkdir -p "$RELEASE_DIR/.next/cache"
    if cp -al "$PREV_IMAGES" "$RELEASE_DIR/.next/cache/images" 2>/dev/null; then
        echo "   → Carried $(ls "$RELEASE_DIR/.next/cache/images" | wc -l) resized images forward from the live release"
    else
        rm -rf "$RELEASE_DIR/.next/cache/images"
        echo "   WARN: could not carry the image cache forward (the new release starts empty)"
    fi
fi
echo "   → Linking shared node_modules + public into staged release"
ln -s /opt/lessoncraftstudio/frontend/node_modules "$RELEASE_DIR/node_modules"
ln -s /opt/lessoncraftstudio/frontend/public "$RELEASE_DIR/public"
echo "   → Copying config + env into staged release"
cp package.json "$RELEASE_DIR/package.json"
cp next.config.js "$RELEASE_DIR/next.config.js"
cp .env.production "$RELEASE_DIR/.env.production"
chmod 600 "$RELEASE_DIR/.env.production"   # it holds the payment secrets: root only (2026-12-03)
[ -f .env ] && cp .env "$RELEASE_DIR/.env" && chmod 600 "$RELEASE_DIR/.env"
if [ ! -L "$RELEASE_DIR/public" ] || [ ! -L "$RELEASE_DIR/node_modules" ]; then
    echo "FATAL: release symlinks missing"; rm -rf "$RELEASE_DIR"; exit 1
fi
echo "   ✅ Release staged (next-start model)"

# NOTE: No symlinks needed! Samples are served directly by nginx from
# /var/www/lcs-media/samples/ - this deployment CANNOT affect them

# 5. Static chunk retention BEFORE the flip: merge previous builds' hashed chunks
#    into the STAGED release so clients/Cloudflare holding pre-deploy HTML never 404
#    on old chunk names (§A.14.11; the nginx no-store-on-404 layer stays as backstop).
#    Done pre-flip so old chunks are servable the instant the symlink swaps. KEEP=5.
ARCHIVE="/opt/lcs-static-archive"   # OUT of frontend/ (2026-07-06): keeps the retained-chunks tree out of the nft trace walk; survives cleanDistDir; never served
KEEP=5
STAGED_STATIC="$RELEASE_DIR/.next/static"
echo "🧩 Static chunk retention (build ${NEW_BUILD_ID}, keep ${KEEP})..."
mkdir -p "$ARCHIVE"
rm -rf "${ARCHIVE:?}/${NEW_BUILD_ID}"
cp -r "$STAGED_STATIC" "$ARCHIVE/$NEW_BUILD_ID"          # snapshot THIS build PRISTINE, before any merge
RETAINED=0
for prev in $(ls -1dt "$ARCHIVE"/*/ 2>/dev/null); do
  prev="${prev%/}"
  [ "$(basename "$prev")" = "$NEW_BUILD_ID" ] && continue   # never merge self (mtime-tie safe)
  [ "$RETAINED" -ge "$((KEEP-1))" ] && break
  cp -rn "$prev/." "$STAGED_STATIC/" 2>/dev/null || true     # -n: current build wins
  RETAINED=$((RETAINED+1)); echo "   ↩︎ merged previous build $(basename "$prev")"
done
for old in $(ls -1dt "$ARCHIVE"/*/ 2>/dev/null | tail -n +$((KEEP+1))); do rm -rf "${old%/}"; done
echo "   ✅ staged static = current + ${RETAINED} previous build(s)"

# 5a. Homepage pictures (operator 2026-12-21: the check card of the German homepage hung an empty frame, not for the
#     first time): the NEW release is started on 127.0.0.1:3098 and every card of the homepage in all 11 languages must
#     hold a picture that answers. A failure means the switch does NOT happen.
echo ""
echo "🖼️  Homepage pictures on the new release..."
node /opt/lessoncraftstudio/scripts/homepage/check-homepage-pictures.js --release="$(cd "$RELEASE_DIR" && pwd)" --poison 9>&- || { echo "⛔ FATAL: a homepage card has no picture — NOT switched. The live site keeps the previous release. (German/other look pictures: scripts/units/build-looks.js, scripts/units/upload-looks.sh)"; exit 1; }

# 5b. Pre-switch payment gate (2026-12-03 payment review): the NEW release is started on 127.0.0.1:3099 and the full
#     payment canary + a live checkout probe run against it. A failure means the switch does NOT happen: the live site
#     keeps the old code, and the operator is e-mailed. A genuine emergency during a Stripe outage (checkout cannot
#     open, so the gate fails for a reason outside our code): PAYMENT_GATE_OVERRIDE=1 bash deploy.sh — warns instead.
echo ""
echo "💳 Pre-switch payment gate (the new release on 127.0.0.1:3099)..."
if bash /opt/lessoncraftstudio/scripts/payments/preflip-payment-gate.sh "$(cd "$RELEASE_DIR" && pwd)" 9>&-; then
    ( set -a; . ./.env.production; set +a; node /opt/lessoncraftstudio/scripts/ops/notify-operator.js --clear=payment-preflip --subject="Deploys pass the payment test again" ) > /dev/null 2>&1 || true
elif [ "${PAYMENT_GATE_OVERRIDE:-0}" = "1" ]; then
    echo "   !!! PAYMENT GATE FAILED but PAYMENT_GATE_OVERRIDE=1 — switching anyway (emergency)."
else
    ( set -a; . ./.env.production; set +a
      node /opt/lessoncraftstudio/scripts/ops/notify-operator.js --key=payment-preflip         --subject="A deploy was stopped: the new version failed the payment test"         --line="The new version of the website was tested before going live and payments did not work in it, so it was NOT put live. The website keeps running the previous version; buyers are not affected."         --line="What to do: ask Claude to look at the deploy output and fix it." ) || true
    echo "⛔ FATAL: the new release failed the payment gate — NOT switched. The live site keeps the previous release."
    exit 1
fi

# 6. Atomic flip: releases/current → the new release (symlink+rename, kernel-atomic —
#    the §15.5 pattern; NOT ln -sfn). Old pm2 workers keep serving the old realpath
#    until reload replaces them, so there is no window with mismatched files.
echo ""
echo "🔄 Flipping releases/current → ${NEW_BUILD_ID}..."
RELEASE_ABS="$(cd "$RELEASE_DIR" && pwd)"
ln -s "$RELEASE_ABS" releases/current.tmp
mv -T releases/current.tmp releases/current
echo "   ✅ Flip complete"

# 6b. Graceful zero-downtime reload: cluster-mode reload starts a new worker (which
#     realpaths releases/current to the NEW release), waits for it to listen, then
#     kills the old worker. No stop window.
echo ""
echo "🔄 Reloading PM2 application (graceful, zero-downtime)..."
# 2026-07-06 next-start model: the pm2 process must run `next start` (cwd=releases/current),
# not the old standalone server.js. One-time migration path below; thereafter plain reload.
if pm2 describe lessoncraftstudio 2>/dev/null | grep -q "dist/bin/next"; then
    pm2 reload lessoncraftstudio --update-env --kill-timeout 3000
else
    echo "   → One-time migration: standalone server.js → next start (cluster x1)"
    pm2 delete lessoncraftstudio 2>/dev/null || true
    PORT=3000 NODE_ENV=production pm2 start /opt/lessoncraftstudio/frontend/releases/current/node_modules/next/dist/bin/next \
        --name lessoncraftstudio -i 1 --cwd /opt/lessoncraftstudio/frontend/releases/current -- start -p 3000
fi
pm2 save

# 7. Health check with retry loop
echo ""
echo "⏳ Waiting for server to become ready..."
SERVER_UP=false
for i in $(seq 1 30); do
    if curl -sf --max-time 15 http://localhost:3000 > /dev/null 2>&1; then
        echo "   ✅ Server up after ${i}s"
        SERVER_UP=true
        break
    fi
    sleep 1
done

if [ "$SERVER_UP" = false ]; then
    echo "   ⚠️  Server did not respond within 30s - checking PM2 status..."
    pm2 status lessoncraftstudio
fi

# 8. Prune old releases: keep the current release + 2 previous (KEEP_RELEASES=3).
#    Never deletes the release `current` points at (compared by realpath).
KEEP_RELEASES=3
CURRENT_TARGET="$(readlink -f releases/current 2>/dev/null || true)"
PRUNED=0
KEPT=0
RETIRED_CACHE=0
for rel in $(ls -1dt releases/*/ 2>/dev/null); do
  rel="${rel%/}"
  [ "$(basename "$rel")" = "current" ] && continue
  if [ "$(readlink -f "$rel")" = "$CURRENT_TARGET" ]; then KEPT=$((KEPT+1)); continue; fi
  KEPT=$((KEPT+1))
  if [ "$KEPT" -gt "$KEEP_RELEASES" ]; then rm -rf "$rel"; PRUNED=$((PRUNED+1)); continue; fi
  # A RETIRED release keeps the image-optimizer cache it grew while it was live
  # (.next/cache/images — 3.1 GB in 8 days, measured 2026-09-11). Rollback to it still
  # works; the cache regrows. Never touch the current release (compared by realpath above).
  if [ -d "$rel/.next/cache/images" ]; then rm -rf "$rel/.next/cache/images"; RETIRED_CACHE=$((RETIRED_CACHE+1)); fi
done
echo "🧹 Release pruning: kept $((KEPT - PRUNED)), pruned ${PRUNED}, retired image caches emptied ${RETIRED_CACHE}"

# 8b. Cleanup legacy pre-releases-model dirs if still present
rm -rf .next-old

# 9. Verify application is running
echo ""
echo "📊 Application status:"
pm2 status lessoncraftstudio

# ============================================
# SAMPLE VERIFICATION (ISOLATED STORAGE)
# ============================================
# Samples are in /var/www/lcs-media/samples/ - deployment cannot affect them
# This is just a verification step to confirm they're still accessible
echo ""
echo "🔒 Verifying sample images in isolated storage..."
POST_SAMPLE_COUNT=$(find /var/www/lcs-media/samples -name "*.jpeg" 2>/dev/null | wc -l)
POST_WEBP_COUNT=$(find /var/www/lcs-media/samples -name "*.webp" 2>/dev/null | wc -l)
echo "   Found $POST_SAMPLE_COUNT JPEG files, $POST_WEBP_COUNT WebP files"

if [ "$POST_SAMPLE_COUNT" -lt "$SAMPLE_COUNT" ]; then
    echo ""
    echo "⚠️  WARNING: Sample count dropped from $SAMPLE_COUNT to $POST_SAMPLE_COUNT"
    echo "    This should NOT happen - samples are in isolated storage!"
    echo "    Investigate immediately."
else
    echo "✅ Samples verified in isolated storage"
fi

# ============================================
# IMAGE LIBRARY VERIFICATION (ISOLATED STORAGE)
# ============================================
echo ""
echo "🔒 Verifying image library in isolated storage..."
POST_IMAGE_LIB_COUNT=$(find /var/www/lcs-media/image-library -type f -name "*.png" 2>/dev/null | wc -l)
echo "   Found $POST_IMAGE_LIB_COUNT PNG files"

if [ "$POST_IMAGE_LIB_COUNT" -lt "$IMAGE_LIB_COUNT" ]; then
    echo ""
    echo "⚠️  WARNING: Image library count dropped from $IMAGE_LIB_COUNT to $POST_IMAGE_LIB_COUNT"
    echo "    This should NOT happen - image library is in isolated storage!"
    echo "    Investigate immediately."
else
    echo "✅ Image library verified in isolated storage"
fi

# FLAGSHIP DRAWINGS VERIFICATION (ISOLATED STORAGE) — the same SHA-1 check as before the deploy
if [ -f "$FA_DIR/masters.sha1" ]; then
    echo ""
    echo "🔒 Verifying flagship drawings in isolated storage..."
    if ( cd "$FA_DIR/drawn" && sha1sum -c --quiet ../masters.sha1 ) && { [ ! -s "$FA_DIR/renders.protected.sha1" ] || ( cd /var/www/lcs-media && sha1sum -c --quiet flagship-art/renders.protected.sha1 ); }; then
        echo "✅ Flagship drawings verified: $(grep -c . "$FA_DIR/masters.sha1") masters (was $FA_COUNT), $(grep -c . "$FA_DIR/renders.protected.sha1" 2>/dev/null || echo 0) served renders (was $FA_RENDERS)"
    else
        echo ""
        echo "⚠️  WARNING: a protected flagship drawing or render is missing or changed after this deploy!"
        echo "    This should NOT happen - they are immutable in isolated storage. Investigate immediately."
    fi
fi

# ROUND-10 LIBRARY DRAWINGS VERIFICATION (ISOLATED STORAGE) — the same SHA-1 check as before the deploy
if [ -f "$CA_DIR/masters.sha1" ]; then
    if ( cd "$CA_DIR/drawn" && sha1sum -c --quiet ../masters.sha1 ); then
        echo "✅ Round-10 library drawings verified: $(grep -c . "$CA_DIR/masters.sha1") masters (was $CA_COUNT)"
    else
        echo "⚠️  WARNING: a protected round-10 library drawing is missing or changed after this deploy! Investigate immediately."
    fi
fi

# ============================================
# WORKSHEET & CONTENT MANAGER VERIFICATION
# ============================================
echo ""
echo "🔒 Verifying worksheet generators in isolated storage..."
POST_WG_HTML=$(find /var/www/lcs-media/worksheet-generators -maxdepth 1 -name "*.html" -type f 2>/dev/null | wc -l)
POST_WG_JS=$(find /var/www/lcs-media/worksheet-generators/js -name "*.js" -type f 2>/dev/null | wc -l)
POST_ADMIN=$(find /var/www/lcs-media/admin-panels -maxdepth 1 -name "*.html" -type f 2>/dev/null | wc -l)
echo "   Found $POST_WG_HTML HTML apps, $POST_WG_JS JS translations, $POST_ADMIN admin panels"

if [ "$POST_WG_HTML" -lt "$WG_HTML_COUNT" ]; then
    echo "   ⚠️  WARNING: Worksheet HTML count dropped from $WG_HTML_COUNT to $POST_WG_HTML"
    echo "      This should NOT happen - worksheets are in isolated storage!"
elif [ "$POST_WG_JS" -lt "$WG_JS_COUNT" ]; then
    echo "   ⚠️  WARNING: Translation JS count dropped from $WG_JS_COUNT to $POST_WG_JS"
    echo "      This should NOT happen - translations are in isolated storage!"
else
    echo "✅ Worksheet generators verified in isolated storage"
fi

# ============================================
# DESIGN ELEMENTS VERIFICATION
# ============================================
echo ""
echo "🔒 Verifying design elements in isolated storage..."
POST_DE_SVG=$(find /var/www/lcs-media/design-elements -name "*.svg" -type f 2>/dev/null | wc -l)
echo "   Found $POST_DE_SVG design-element SVGs"

if [ "$POST_DE_SVG" -lt "$DE_SVG_COUNT" ]; then
    echo "   ⚠️  WARNING: Design-element SVG count dropped from $DE_SVG_COUNT to $POST_DE_SVG"
    echo "      This should NOT happen - design elements are in isolated storage!"
else
    echo "✅ Design elements verified in isolated storage"
fi

# Quick HTTP test for sample accessibility (via nginx)
echo ""
echo "🌐 Testing sample HTTP access via nginx..."
SAMPLE_TEST=$(curl -s --max-time 15 -o /dev/null -w "%{http_code}" "https://localhost/samples/english/addition/sample-1.jpeg" 2>/dev/null || echo "000")
if [ "$SAMPLE_TEST" = "200" ]; then
    echo "✅ Samples accessible via nginx"
else
    echo "ℹ️  Sample HTTP test returned: $SAMPLE_TEST (check nginx config for /samples/)"
fi

# ============================================
# DATABASE PROTECTION - POST-DEPLOYMENT CHECK
# ============================================
echo ""
echo "🗄️  Verifying database after deployment..."
POST_DB_PRODUCT_SAMPLES=$(PGPASSWORD="${LCS_DB_PASSWORD}" psql -U lcs_user -d lessoncraftstudio_prod -t -c "SELECT COUNT(*) FROM product_samples;" 2>/dev/null | tr -d ' ' || echo "0")
POST_DB_SAMPLE_WORKSHEETS=$(PGPASSWORD="${LCS_DB_PASSWORD}" psql -U lcs_user -d lessoncraftstudio_prod -t -c "SELECT COUNT(*) FROM sample_worksheets;" 2>/dev/null | tr -d ' ' || echo "0")

echo "   Post-deployment database: $POST_DB_PRODUCT_SAMPLES product samples, $POST_DB_SAMPLE_WORKSHEETS sample worksheets"

if [ "$POST_DB_PRODUCT_SAMPLES" -lt "$PRE_DB_PRODUCT_SAMPLES" ] 2>/dev/null; then
    echo "   ⚠️  WARNING: Product sample count dropped from $PRE_DB_PRODUCT_SAMPLES to $POST_DB_PRODUCT_SAMPLES"
else
    echo "✅ Database integrity maintained"
fi

# ============================================
# SITEMAP REVALIDATION
# ============================================
echo ""
echo "🗺️  Revalidating sitemap..."
sleep 3  # Wait for PM2 to fully start
SITEMAP_RESULT=$(curl -s --max-time 120 -X POST http://localhost:3000/api/revalidate-sitemap 2>/dev/null || echo '{"status":"error"}')
echo "   Sitemap revalidation: $SITEMAP_RESULT"

# ============================================
# POST-DEPLOYMENT SMOKE TESTS
# ============================================
echo ""
echo "Running post-deployment smoke tests..."
sleep 5  # Wait for PM2 to fully start

if [ -f /opt/lessoncraftstudio/server-scripts/post-deploy-smoke.sh ]; then
    bash /opt/lessoncraftstudio/server-scripts/post-deploy-smoke.sh
    SMOKE_RESULT=$?
    if [ $SMOKE_RESULT -ne 0 ]; then
        echo ""
        echo "Some smoke tests failed - check logs above"
    fi
else
    echo "   Smoke test script not found (skipping)"
fi

# ============================================
# DIACRITICS PROTECTION - POST-DEPLOYMENT CHECK
# ============================================
echo ""
echo "🔤 Checking image translation diacritics..."
BROKEN=$(PGPASSWORD="${LCS_DB_PASSWORD}" psql -U lcs_user -d lessoncraftstudio_prod -t -c \
  "SELECT COUNT(*) FROM image_library_items WHERE
   translations->>'sv' IN ('Bjorn','Dorr','Fonster','Kylskap','Sang') OR
   translations->>'de' IN ('Bar','Tur','Kuhlschrank','Lowe','Schildkrote') OR
   translations->>'fr' IN ('Elephant','Reveil','Ane','Chevre','Meduse');" 2>/dev/null | tr -d ' ')

if [ "$BROKEN" -gt 0 ] 2>/dev/null; then
    echo "  ⚠️  Found $BROKEN rows with stripped diacritics - auto-fixing..."
    if [ -f /opt/lessoncraftstudio/server-scripts/fix-db-diacritics.js ]; then
        cd /opt/lessoncraftstudio/frontend
        node /opt/lessoncraftstudio/server-scripts/fix-db-diacritics.js 2>&1 | tail -5
        node /opt/lessoncraftstudio/server-scripts/fix-db-diacritics-numbered.js 2>&1 | tail -5
        echo "  ✅ Diacritics auto-fix complete"
    else
        echo "  ⛔ Fix script not found at /opt/lessoncraftstudio/server-scripts/fix-db-diacritics.js"
        echo "     Upload from local: server-scripts/fix-db-diacritics.js"
    fi
else
    echo "  ✅ All diacritics correct"
fi

# Verify every static chunk referenced by live HTML actually resolves (retention/sync sanity).
# WARN-only: runs AFTER the live swap; failing cannot un-deploy and must NOT abort the
# remaining steps (set -e is active). Surfaces loudly in the deploy output.
echo ""
echo "🧪 Verifying referenced static chunks resolve..."
CHUNK_FAIL=0; CHUNK_TOTAL=0
for route in /en/auth/signin /en; do
  HTML="$(curl -sf --max-time 15 "http://localhost:3000${route}" 2>/dev/null || true)"
  [ -z "$HTML" ] && { echo "   ⚠️  could not fetch ${route} (skipping)"; continue; }
  for asset in $(printf '%s' "$HTML" | grep -oE '/_next/static/[^"'"'"' ]+\.(js|css)' | sort -u); do
    CHUNK_TOTAL=$((CHUNK_TOTAL+1))
    code="$(curl -s --max-time 15 -o /dev/null -w '%{http_code}' "http://localhost:3000${asset}")"
    [ "$code" != "200" ] && { echo "   ❌ ${code} ${asset}"; CHUNK_FAIL=$((CHUNK_FAIL+1)); }
  done
done
[ "$CHUNK_FAIL" -gt 0 ] && echo "   ⚠️  WARN: ${CHUNK_FAIL}/${CHUNK_TOTAL} chunk(s) != 200 — investigate retention/nginx" \
                        || echo "   ✅ all ${CHUNK_TOTAL} referenced chunks return 200"
# do NOT exit non-zero here

echo ""
echo "🛡️  Verifying nginx contract (rate-limit carve-outs, static aliases)..."
# Self-healing (broken-thumbnails fix 2026-07-06): a nginx-config rebuild that
# drops the /_next/image carve-out silently re-breaks thumbnails with random
# per-refresh 429s. verify-nginx-contract.sh asserts the load-bearing blocks
# (config greps + a 48-concurrent behavioral probe) and --heal re-applies any
# missing block via its idempotent patch script. lcs-status runs the same
# checker read-only every 5 min (watchdog alerts on its "!!!" lines).
# WARN-only here: runs after the live swap; must not abort remaining steps.
( set +e
  bash /opt/lessoncraftstudio/scripts/ops/verify-nginx-contract.sh --heal
  [ $? -ne 0 ] && echo "   ⚠️  WARN: nginx contract violated — see !!! lines above (watchdog will keep alerting)"
) || true

echo ""
echo "🔎 Checking deck URL-column drift (at-rest only; live links are slug-derived)..."
# WARN-only recurrence guard (SEO-recovery 2026-06-25): the script always exits 0;
# live deck links derive from slug (canonicalDeckAssets) so any drift here is at-rest
# cosmetic. Isolated subshell (set +e + env) so it can never abort the deploy.
# Fix surfaced drift with scripts/publish-cli/fix-deck-url-columns.js.
( set +e
  set -a; . /opt/lessoncraftstudio/frontend/.env.production 2>/dev/null; set +a
  node /opt/lessoncraftstudio/scripts/publish-cli/check-deck-url-drift.js 2>&1 | tail -15
) || true

echo ""
echo "💳 Payment webhook canary (signed activation + tier-bridge + bad-sig rejection)..."
# Post-flip WARN-only self-test of the LIVE payment path — proves a real purchase would
# still activate a subscriber after THIS deploy (signature verify + product allowlist +
# subscription upsert + subscriptionTier bridge). Sources .env.production for the webhook
# secret + DATABASE_URL; runs from frontend/ so @prisma/client resolves. Cleans up its own
# smoke rows (leaves only a bare internal user deploy-smoke@lcs.internal). Cannot un-deploy
# post-flip, so WARN + loud "!!!" (never silent). See CLAUDE.md §A payment protection.
# 2026-12-03: the canary + a checkout probe, retried once, and a failure is e-mailed to the operator.
bash /opt/lessoncraftstudio/scripts/payments/postflip-payment-canary.sh 9>&- || true

# The sitemaps are served from an nginx cache (scripts/publish-cli/patch-nginx-sitemap-cache.py, 2026-11-25) that keeps
# a copy for 30 minutes, so a crawler never waits on Next.js during a deploy. The new release is serving by now: its
# copies are dropped here, so the sitemaps name the new pages at once (deploy 63 showed 31 new unit pages missing from
# the sitemap for half an hour). The next request fills the cache from the new release.
if [ -d /var/cache/nginx/lcs-sitemaps ]; then
  find /var/cache/nginx/lcs-sitemaps -type f -delete 2>/dev/null || true
  echo "Sitemap cache emptied (filled again from the new release on the next request)"
fi
# The stored copies of the topic, unit and hub pages go too: otherwise the first visitor of every page after a release still
# gets the old one, and Cloudflare keeps that for five more minutes (2027-01-01: the new topic pages looked unchanged).
if [ -d /var/cache/nginx/lcs-hubs ]; then
  find /var/cache/nginx/lcs-hubs -type f -delete 2>/dev/null || true
  echo "Hub page cache emptied"
fi
# (Emptied BEFORE the two checks below since 2026-12-24: they read the old list and reported pages that had already left it.)

# Post-flip (Daily Teaching System, PLAN.md §5 rule 1): did an EXISTING indexed page keep its search identity? The
# script fetches a fixed sample of about 280 live URLs (every sitemap shard + the hubs) from nginx directly and compares
# title, meta description, canonical, robots, h1 and hreflang, and the URL count of every shard, with the committed
# baseline. Cannot un-deploy post-flip, so loud "!!!" (never silent). Exit 3 = a URL could not be measured (not a
# difference). nginx caches static landings for up to an hour: a landing change shows on the next run at the latest.
# After an INTENDED change (operator sign-off): node scripts/seo/identity-snapshot.js --capture --out=docs/SEO/daily-system-baseline/baseline.json
( set +e
  node /opt/lessoncraftstudio/scripts/seo/identity-snapshot.js --compare=/opt/lessoncraftstudio/docs/SEO/daily-system-baseline/baseline.json --origin=127.0.0.1 > /tmp/lcs-identity.txt 2>&1
  rc=$?; tail -6 /tmp/lcs-identity.txt
  [ $rc -eq 1 ] && echo "   !!! SEARCH IDENTITY CHANGED on an existing indexed page (or a sitemap shard lost URLs) — see /tmp/lcs-identity.txt and PLAN.md §5 rule 1."
  [ $rc -eq 3 ] && echo "   ⚠️  identity snapshot inconclusive (a URL could not be measured) — run it again."
) || true

# Post-flip WARN-only (2026-11-26): every URL the sitemap submits must be 200, indexable and self-canonical. Search
# Console reported 711 submitted URLs "Excluded by 'noindex' tag"; the identity snapshot cannot see that class (a page
# already noindex in its baseline passes it). A sample of 4 URLs per shard x section, read through nginx. The full run
# (every URL, rendered pages one at a time) is: node scripts/seo/check-sitemap-urls.js --origin=127.0.0.1 --full --out=<file>
( set +e
  node /opt/lessoncraftstudio/scripts/seo/check-sitemap-urls.js --origin=127.0.0.1 > /tmp/lcs-sitemap-check.txt 2>&1
  rc=$?; tail -4 /tmp/lcs-sitemap-check.txt
  [ $rc -eq 1 ] && echo "   !!! THE SITEMAP SUBMITS A URL GOOGLE MAY NOT INDEX (noindex, redirect, error or foreign canonical) — see /tmp/lcs-sitemap-check.txt"
  [ $rc -eq 3 ] && echo "   ⚠️  sitemap check inconclusive (a shard could not be read) — run it again."
) || true

# Post-flip WARN-only: every SERVABLE saved worksheet must be free of the publish-only
# __PLACEHOLDER__ tokens. Those leaked for the life of the feature — into the browser tab
# title, the screen-reader alt/aria text, the og: unfurl, and the share panel's clipboard —
# because publish-cli substitution never ran on the save path. WARN not FAIL, and post-flip
# for the same reason as the payment canary: it needs the DB, and a DB-dependent gate that
# can abort a deploy is exactly how the webp check took every deploy down on 2026-08-03.
echo ""
echo "🔎 Hosted-worksheet placeholder residue..."
( set +e
  cd /opt/lessoncraftstudio/frontend
  set -a; . ./.env.production 2>/dev/null; set +a
  node ../scripts/ops/backfill-hosted-placeholders.js --verify
  [ $? -ne 0 ] && echo "   !!! SAVED WORKSHEETS LEAK PLACEHOLDER TOKENS — run scripts/ops/backfill-hosted-placeholders.js --apply"
) || true

echo ""
echo "📡 Submitting recrawl signals (IndexNow → Bing/Yandex)..."
# NOTE: Google RETIRED its sitemap-ping endpoint in 2023 — the old
# google.com/ping?sitemap= call was a no-op. Google recrawl is driven by the
# GSC console + accurate sitemap lastmod. BUILD_DATE (set above) is NOT a page's lastmod
# since 2026-11-26 — a deploy date on unchanged pages taught Google to ignore lastmod
# (app/sitemap.ts); it only dates the sitemap index's child files. See
# docs/seo/index-recovery-runbook.md. IndexNow notifies Bing/Yandex (+Seznam)
# for near-real-time recrawl of the post-pivot clean pages.
node /opt/lessoncraftstudio/scripts/indexnow-submit.js || true
# robots.txt closes the noindex worksheet copies to Googlebot and Bingbot (2026-12-24). It is built from the published decks,
# so it follows every publish; it is written only when no page for search is closed, else the old file stays.
node /opt/lessoncraftstudio/scripts/seo/build-robots.js --out=/var/www/lcs-media/seo/robots.txt || echo "   WARN: robots.txt not renewed, the earlier file stays: see the line above"
echo ""
echo "Deployment complete!"
echo ""
echo "Website should now be accessible with all CSS/JavaScript working!"
echo "Sample images: $POST_SAMPLE_COUNT JPEG + $POST_WEBP_COUNT WebP files (isolated)"
echo "Image library: $POST_IMAGE_LIB_COUNT PNG files (isolated)"
echo "Worksheets: $POST_WG_HTML HTML + $POST_WG_JS JS + $POST_ADMIN admin (isolated)"
echo "Database: $POST_DB_PRODUCT_SAMPLES product samples, $POST_DB_SAMPLE_WORKSHEETS sample worksheets"
echo ""

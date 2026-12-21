# Daily Teaching System: handoff (rewritten 2026-12-13 for cost; history in LOG.md, traps in TRAPS.md)

## START HERE (2026-12-21, Swedish NOSO-2 live) — replace this section at the end of every step; never stack notes

1. **Measure:** `node scripts/daily/status.js` → `STATUS.md` (measured rows per language + the document index). The
   measurement wins over any prose.
2. **Read PLAN.md §0 first** (cost discipline, the per-language recipe and budgets), then §13 and only the Part section of
   what you build (offset/limit). Never read `LOG.md` beyond its last entry; never read the old memory archive.
3. **One step per session** (PLAN §0.3). End it deployed, verified live, `node scripts/daily/session-cost.js` run, one LOG
   line (≤ 10 lines, units against budget), this section replaced. The long build (DEFECT-QUEUE batch + one maker release,
   `build-bundles.js` ~2 h) runs once, after nl is complete — never per language.
4. **Reuse prepared work:** `C:\Users\rkgen\lcs-stage-d\stage-f\` (briefs, designs, dumps per language),
   `scripts/readers/scope.<loc>.js`, `frontend/content/curricula/<loc>*`, `docs/daily-teaching-system/year/`.
5. **State (2026-12-21, evening).** The bar is PLAN §0 rule 9b + 9c: zero coverage gaps + readers 300 + every STATUS row +
   visible (`gate-visible.js`) + each language its own curriculum exhaustively (`curriculum-breadth.js`, STATUS rows
   "Breadth like English" / "Curriculum lines"). **ENGLISH COMPLETE (2026-12-16, `ee935be81`)** — the reference: 203
   units / 1327 lessons, curriculum lines 1867/1867 in 12 frameworks.
   **GERMAN COMPLETE (2026-12-21, `c58e41ad7` + `d6428cba1` data banks, deployed + verified live).** Every German STATUS row ✅:
   202 units (Kita 36, Vorschule 40, Klasse 1-3 126; 1458 lessons), curriculum lines **1657/1657** in 14 frameworks, 166
   unit + 33 year + 9 placement checks (screen forms 416 files uploaded), 412 sub packs, 1706 teacher files, 17 curriculum
   pages (0 open), readers 300, coverage 0 gaps, gate-visible clean. G6 = triage of 201 open lines (173 taught by live
   lessons → crosswalk rows, 12 ruled out) + 25 new types for the last 28 (K-183/184, G1-161/162, G2-412…417,
   G3-200…214; Level Set **ygi**, 298 noindex pages; 18 new drawings locked) placed as 24 lessons in 19 units.
   - Lesson: `git add` stops on an ignored path BEFORE a chained `git add -f` runs → the data banks of a new batch were
     missing and the deploy's content-graph gate crashed (no release switched). Stage `git add -f` FIRST, then check
     every file the new types `require` is tracked (`Module._load` hook over the type files) before the commit.
   **Order (PLAN §0.4): SWEDISH NOW** → French → Norwegian → Dutch → the long build (DEFECT-QUEUE batch + ONE maker
   release) → fi, da, it, es-MX, pt-BR. Swedish today: 65 units (math 32, literacy 33) / 407 lessons; missing K/1-3
   world (NO/SO), P theme, thinking; curriculum lines 64/143 (no units: lgr22-no, -so, -teknik, -idrott).
   Recipes of the English + German batches (reuse for every language): Level Set publish (item 6); TRAPS "Adding a lesson
   to a live unit"; German G6 chain = `lcs-stage-d\stage-f\vorschule-de\g6\` (place-add, kita-defs, notes apply,
   cites-from-list, assemble, apply-pacing-to-defs, units gates, `build-checks --unit=` for each T3 fail, `--screen` +
   upload-check-screens, build-guide `--unit=` / build-pack `--pack=` for changed ones + upload-teacher-files).
   **Cost:** G6 143 units (main 57, 13 agents 86); German total ≈ 920 against ≈ 500-650 for a whole language: over
   budget. Swedish must be leaner: adapt the German/English types (never build what exists), one builder per subject.
   **Readers publish recipe (any language):** generate `wave-rdr-<l>` → screen gate (a protocol-timeout crash = a busy
   machine, rerun) → scp to `/var/www/lcs-media/_staging/rdr/` → publish-wave dry run → delete the ZIPs named in the
   batch's `_collisions.txt` (already-live books) → `--noindex --confirm` → `bash scripts/units/year/after-publish.sh rdr
   <codes>` FROM THE PC → live list on the server (deck folders `decks/<l>/readers-k6xx-<unit>` WITHOUT `-vN`) →
   `build-hubs.js <live>` → `gate-hubs --live --locale=<l>` (+`--poison`) → gate-homepage-room → commit, deploy, verify
   hubs 200 + indexable + sitemap.
   **Tracking (Part 9) — LIVE since 2026-12-14.** Every new language's checks need their screen forms:
   `build-checks.js --screen` + `bash scripts/assessments/upload-check-screens.sh <l>` (rebuild + re-upload whenever a
   check changes). Open for the owner: the live walk with his own account (PART-9 §9 step 5). Numbers-only.
   **SEO of every new page (standing rule):** hubs indexable with unique titles; single books noindex under their hubs;
   new unit descriptions final at first publish; `scripts/daily/gate-visible.js` per product × language.
   **SWEDISH items, in this order (NEXT = d; a, b, c are done):**
   - (a) DONE 2026-12-13 (`d7a0d736e`, live): vikarielektioner svenska åk 3, 32 lessons, 14 units against a 25 budget.
     Reusable for any language: `byPack` (one lesson's own script text) and `scripts/sub-plans/skip-pages-lessons.json`
     (pages one year's lessons skip while their defect waits in DEFECT-QUEUE).
   - (b+c) DONE 2026-12-21 (`1a03f2bed`, live): NOSO-2, 33 types (14 new G2-742…755, 12 with a Swedish mode, 7 English
     types made Swedish), 239 noindex pages, Level Set **yfu**, 48 drawings locked on the PC. The lessons are NOT placed yet:
     no NO/SO unit exists for any grade; item (e) places all grades at once.
     Reusable: `data/noso/noso-sv-2-swedish.js` (an English type made Swedish) and the mode pattern in
     `types/_shared/noso-sv-2-modes.js`. Traps: 8 German types build from the Swedish bank and translate by the EXACT
     Swedish sentence (`data/sach/su-de-2c-dk.js`, `su-de-3d-tx.js`): a reworded Swedish sentence needs its German key; the
     gate's part A builds both. `build-waves.js` takes the config NAME (`year-noso-sv2`), not its path.
     The server's spare copy of the drawings is complete again (617 of 617, 2026-12-21, unlocked with the owner's yes). After
     drawings change: `bash scripts/ops/upload-colour-art.sh`. It refuses when a REDRAWN picture is already locked there;
     each such unlock (`chattr -i` on that one file) needs the owner's yes first.
   - (d) **NEXT — NOSO-3** (åk 3): map the åk 3 lessons of `YEAR-DESIGN.sv.noso.md` / `match.sv.{no,so}.json` to existing
     English science/social/health types made Swedish (`noso-sv-2-swedish.js` pattern); new types only for NEEDS rows.
   - (e) **NO/SO units F–3** (`design.sv.{no,so}.json`: 42 units, 157 lessons), then their sub plans, unit checks, checks
     of the year, checklist pages (the Sachunterricht order).
   - (f) **Part 11.8 Swedish** native audit of the product-page strings (German precedent `5db08306f`).
   - (g) Swedish readers 60 → 300; förskoleklass svenska 17/28 weeks; placement multiplication facts (the G1 ruling);
     sub-plans hubLead (as G3); Swedish defect items go in the six-language batch after nl.
6. **Level Set publish recipe:** config `tools/level-set/<name>.config.js` + `check-zips-<prefix>.js` →
   `node tools/level-set/build-waves.js <config>` → `node cli.js generate --wave waves/wave-<prefix>-<loc>.json` →
   `node tools/level-set/drop-same-pages.js <prefix>` → `node tools/level-set/check-zips-<prefix>.js` →
   `node scripts/publish-cli/scan-staged-desc-band.js scripts/worksheet-gen/out/staging/wave-<prefix>-<loc>` → scp to
   `/var/www/lcs-media/_staging/<prefix>/` → publish-wave `--locales=<loc> --noindex` (dry run, then `--confirm`) →
   `bash scripts/units/year/after-publish.sh <prefix> <codes>` → on a screen-rule FAIL add the codes to
   `LEVEL_SET_PRINT_ONLY_VARIATIONS` (`frontend/config/interactive-level-set-types.ts`),
   `node scripts/teaching-graph/build-assets.js`, check `out/teaching-graph/screen-rule.txt` has 0 lines for the batch.
   Prefixes used: yfa…yfu; next free **yfv**. Long jobs (generate, publish) run in the background from the main session.
7. **Rules:** CLAUDE.md + MEMORY.md + PLAN §0. At most 2 opus agents at a time, each with its own files and a PRIMER;
   decide, do not flag; best SEO always; no tests of self-evident things; worksheet landings ↔ lesson plans are linked at
   render; in-place republish → TRAPS.md "Republish" chain, then `inject-deck-ladder.js --locale=<l> --check` must say
   missing 0 · stale 0; delete leftovers. Local deploy gates:
   `grep -o "^node /opt/lessoncraftstudio/scripts/[^|]*|| {[^}]*exit 1" deploy.sh` — on the PC only check-looks-served,
   readers gate-hubs, check-payment-env and check-homepage-pictures fail (they need the server). Write patch scripts with the Write tool (bash
   heredocs strip backslashes). Never stage `docs/audit-results/mobile/*` or `scripts/worksheet-gen/i18n/.draft-*`. Unit
   checks show on the unit page (`/<loc>/units/<slug>`); year checks at `/<loc>/assessments/<slug>`, placement at
   `/<loc>/assessments/placement/<slug>`. A language that gets units also gets my-teaching + teacher-gate strings + looks
   (build-looks + upload-looks) in the same deploy.

## Not without the owner

Touch auth routes or `lib/email.ts`; regenerate app decks; any destructive server action outside a
republish cleanup; removing live content the operator did not name.

## Files kept on the PC

`C:\Users\rkgen\lcs-skip-types.txt` (used as `WSG_SKIP_TYPES`); `C:\Users\rkgen\lcs-stage-d\` (per-batch folders,
`stage-ids.js`, `print-only.js`, `run-deploy-gates.js`); `C:\Users\rkgen\lcs-handoff-1118\` (republish tools
`unresolved*.js`, `live-position-words.js`).

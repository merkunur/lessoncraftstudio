# Daily Teaching System: handoff (rewritten 2026-12-13 for cost; history in LOG.md, traps in TRAPS.md)

## START HERE (2026-12-16) — replace this section at the end of every step; never stack notes

1. **Measure:** `node scripts/daily/status.js` → `STATUS.md` (measured rows per language + the document index). The
   measurement wins over any prose.
2. **Read PLAN.md §0 first** (cost discipline, the per-language recipe and budgets), then §13 and only the Part section of
   what you build (offset/limit). Never read `LOG.md` beyond its last entry; never read the old memory archive.
3. **One step per session** (PLAN §0.3). End it deployed, verified live, `node scripts/daily/session-cost.js` run, one LOG
   line (≤ 10 lines, units against budget), this section replaced. The long build (DEFECT-QUEUE batch + one maker release,
   `build-bundles.js` ~2 h) runs once, after nl is complete — never per language.
4. **Reuse prepared work:** `C:\Users\rkgen\lcs-stage-d\stage-f\` (briefs, designs, dumps per language),
   `scripts/readers/scope.<loc>.js`, `frontend/content/curricula/<loc>*`, `docs/daily-teaching-system/year/`.
5. **State (2026-12-16).** The bar is PLAN §0 rule 9b + 9c: zero coverage gaps + readers 300 + every STATUS row +
   visible (`gate-visible.js`) + each language its own curriculum exhaustively (`curriculum-breadth.js`, STATUS rows
   "Breadth like English" / "Curriculum lines"). **ENGLISH IS COMPLETE AGAINST THE WHOLE BAR (2026-12-16, `ee935be81`,
   live):** every STATUS row ✅ — 203 units / 1327 lessons, curriculum lines 1867/1867 in 12 frameworks (CCSS, NGSS,
   C3, NHES, ELOF, Texas TEKS math/ELAR/science/social/health, Texas PreK Guidelines 116 taught + 12 ruled), 173 unit
   checks, 48 checks of the year, 9 placement checks, sub days every week, 34 checklist pages, readers 303, coverage 0
   gaps. English is the reference: German must reach ≥ 80 % of it per band and subject group.
   **Order (PLAN §0.4): GERMAN NOW** → Swedish → French → Norwegian → Dutch → the long build (DEFECT-QUEUE batch + ONE
   maker release) → fi, da, it, es-MX, pt-BR.
   Recipes of the English batches (reuse for every language): Level Set publish `tx-c2\tx3\place\` + `tx7\`
   (checks.sh, year-place.sh, screens.sh, remap-placement2.js); TRAPS "Adding a lesson to a live unit" (placement
   ladders by KEY, year rulings after splits, split units' checks before `--unit-tasks`, `assemble --year/--placement`
   separately, looseOfYear when a ladder skips a step, screen forms rebuilt after any check change).
   German breadth today (status.js): 77 of 203 units, 443 of 1327 lessons; short K literacy 0/96, K math 0/64, 1-3
   literacy 181/282, K world 0/100, 1-3 world 103/375, P theme 0/204, K thinking 0/6, 1-3 thinking 0/14; curriculum
   lines 870 of 1494 in 11 frameworks; readers 120 of 300.
   **GERMAN — after E5, in this order:**
   - (G1) DONE 2026-12-14 (`8304c629a`, live): Einstufungstest Einmaleins (6 steps, the harder row of each lesson) and
     Buchstaben und Laute (14 steps, every Fibel block); rulings looseOfYear/looseOfUnits (placement/de.json, gates
     T17/T19 honour only a ruled check); placement teacher pages fixed in en/de/sv; coverage de 0 gaps. Worksheet-type
     wording items from the review are in DEFECT-QUEUE (batch after nl).
   - (G2) **Readers 60 → 300** — plan `stage-f\readers-de\PLAN-300.md`. G2a DONE 2026-12-14 (`6c3d646f3`, 120 books,
     Stufen 15-19 + Lesestufen D/E, LEVELS D-I set: H 17 / I 18 words measured). NEXT G2b (stages 4-14 to 6 each +
     A/B/C to 12 + F 18), G2c, G2d. Brief pattern: `readers-de\b2a\{BRIEF-G2a, REVIEW-BRIEF-G2a, BRIEF-G2a-FIX}.md`;
     a FRESH fixer when the builder's context > 250K. Publish: HANDOFF readers recipe (`publish-wave.js <dir>
     --locales=de --noindex`; live list = scratch live-readers.js, `build-hubs.js <live> --locale=de`).
   - (G3) DONE 2026-12-14: sub-plans hub lead + meta name the lesson for every school week (`b1b34478e`).
   - (G5) **BREADTH LIKE ENGLISH (operator 2026-12-14: "English has 158 units and 803 lessons. German has only 77 units
     and 443 lessons.")** German has no Vorschule (English K: 33 units), no Kita themes (English P: 30), no Denken (4),
     and a thinner Sachunterricht (25 units/103 lessons vs English science+social+health 1-3: 37/186). coverage.js said
     "0 gaps" only because German's plan stopped at Klasse 1: complete for German now means this breadth too. Recipe
     PLAN §0.3 (adapt the English year, never design; the German K types exist): (G5a) Vorschule Mathe + Denken — adapt
     brief `year/ADAPT-BRIEF.de.vorschule-math.md` — lists DONE 2026-12-14 (`units/lists/de-math-vorschule.json` 9 units/47 lessons, `de-thinking.json` 4 units; `draft-defs --repeat` passes; next: notes → review on filled pages → units); (G5b) Vorschule Deutsch (Vorläuferfähigkeiten:
     Anlaute, Reime, Silben, Schwungübungen) from English K literacy; (G5c) Sachunterricht: Vorschule Sachthemen from
     English K science/social/health + the English 1-3 topics German lacks (Schall, Wärme, Kräfte, Tag und Nacht,
     Lebenszyklen, Geld und Einkaufen, Freundschaft und Streit, Deutschland/Bundesland) to ~37 units; (G5d) Kita-Themen
     from English P (30 theme units). Each: adapt → draft-defs → notes → review → units/guides/year plans → unit checks
     + sub plans → looks/visible → deploy. Estimate ≈ 900-1,000 units for G5 + ≈ 120 for G2b-d.
   - (G4) Re-measure: status.js, coverage, gate-visible, judge the German homepage + hubs at 360-1366; LOG; START HERE.
   **Readers publish recipe (any language):** generate `wave-rdr-<l>` → screen gate (a protocol-timeout crash = a busy
   machine, rerun) → scp to `/var/www/lcs-media/_staging/rdr/` → publish-wave dry run → delete the ZIPs named in the
   batch's `_collisions.txt` (already-live books) → `--noindex --confirm` → `bash scripts/units/year/after-publish.sh rdr
   <codes>` FROM THE PC → live list on the server (deck folders `decks/<l>/readers-k6xx-<unit>` WITHOUT `-vN`) →
   `build-hubs.js <live>` → `gate-hubs --live --locale=<l>` (+`--poison`) → gate-homepage-room → commit, deploy, verify
   hubs 200 + indexable + sitemap. English LEVELS H/I: 21/22 words, 4 sentences, 5 lines a page (gate T4 ≥ 140 px).
   **Tracking (Part 9) — LIVE since 2026-12-14** (`CLASS_RESULTS_ENABLED=1` in the server's `frontend/.env.production`,
   backup `/root/.env.production.before-class-results-2026-12-14`). Every new language's checks need their screen forms:
   `build-checks.js --screen` + `bash scripts/assessments/upload-check-screens.sh <l>` (rebuild + re-upload whenever a
   check changes). Open for the owner: the live walk with his own account (PART-9 §9 step 5); `tests/all.js --live` and
   live-hosts (browser headers against www) are refused by this session's safety check. First week: read
   `/var/log/lcs-class-retention.log`. Numbers-only: first names stay off (legal decision).
   **SEO of every new page (standing rule):** hubs indexable with unique titles; single books noindex under their hubs;
   new unit descriptions final at first publish; `scripts/daily/gate-visible.js` per product × language.
   **SWEDISH items (after German), in this order:**
   - (a) DONE 2026-12-13 (`d7a0d736e`, live): vikarielektioner svenska åk 3, 32 lessons, 14 units against a 25 budget.
     Reusable for any language: `byPack` (one lesson's own script text) and `scripts/sub-plans/skip-pages-lessons.json`
     (pages one year's lessons skip while their defect waits in DEFECT-QUEUE).
   - (b) **PARKED: review DONE** — `noso-sv\REVIEW-NOSO2-sv.tsv` (15 must, 48 should, 7 slot lines); config
     `tools/level-set/year-noso-sv2.config.js` + `check-zips-yfu.js` ready. Apply every finding at the source, rerun
     `qa/verify-noso-sv-2.js`, then publish every complete type as Level Set **yfu** (`after-publish.sh yfu <codes>`),
     commit, deploy, verify. NOSO-2 (åk 2 NO/SO) is BUILT, committed `d34f09215`, teaching points DONE. Budget ≈ 40 units.
   - (c) **Drawings for the 7 named slots only:** G2-746, G2-750, G2-751, G2-752, G2-754, G2-755, G3-712 (slots in
     `noso-sv\PICTURES.json`). One artist (copy `noso-sv\BRIEF-ART-NOSO1.md`), judged beside the library, installed like
     batch 1 (colour-art overlay + lock); then publish those types.
   - (d) **NOSO-3** (åk 3): map the åk 3 lessons of `YEAR-DESIGN.sv.noso.md` / `match.sv.{no,so}.json` to existing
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
   Prefixes used: yfa…yft; next free **yfu**. Long jobs (generate, publish) run in the background from the main session.
7. **Rules:** CLAUDE.md + MEMORY.md + PLAN §0. At most 2 opus agents at a time, each with its own files and a PRIMER;
   decide, do not flag; best SEO always; no tests of self-evident things; worksheet landings ↔ lesson plans are linked at
   render; in-place republish → TRAPS.md "Republish" chain, then `inject-deck-ladder.js --locale=<l> --check` must say
   missing 0 · stale 0; delete leftovers. Local deploy gates:
   `grep -o "^node /opt/lessoncraftstudio/scripts/[^|]*|| {[^}]*exit 1" deploy.sh` — on the PC only check-looks-served,
   readers gate-hubs and check-payment-env fail (they need server files). Write patch scripts with the Write tool (bash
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

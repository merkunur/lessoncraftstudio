# Daily Teaching System: handoff (rewritten 2026-12-13 for cost; history in LOG.md, traps in TRAPS.md)

## START HERE (2026-12-20) — replace this section at the end of every step; never stack notes

1. **Measure:** `node scripts/daily/status.js` → `STATUS.md` (measured rows per language + the document index). The
   measurement wins over any prose.
2. **Read PLAN.md §0 first** (cost discipline, the per-language recipe and budgets), then §13 and only the Part section of
   what you build (offset/limit). Never read `LOG.md` beyond its last entry; never read the old memory archive.
3. **One step per session** (PLAN §0.3). End it deployed, verified live, `node scripts/daily/session-cost.js` run, one LOG
   line (≤ 10 lines, units against budget), this section replaced. The long build (DEFECT-QUEUE batch + one maker release,
   `build-bundles.js` ~2 h) runs once, after nl is complete — never per language.
4. **Reuse prepared work:** `C:\Users\rkgen\lcs-stage-d\stage-f\` (briefs, designs, dumps per language),
   `scripts/readers/scope.<loc>.js`, `frontend/content/curricula/<loc>*`, `docs/daily-teaching-system/year/`.
5. **State (2026-12-20).** The bar is PLAN §0 rule 9b + 9c: zero coverage gaps + readers 300 + every STATUS row +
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
   **GERMAN — state 2026-12-20 (commit `c6442274f`, pushed, NOT deployed).** Done earlier: G1 placement (`8304c629a`),
   G3 sub-plans hub lead (`b1b34478e`), G5 Kita/Vorschule/Sachunterricht/C2/C3 built (`ec5f39747`…`219fe3574`).
   - **The server runs `04e10fd4d`.** Seven commits wait for the next deploy: ec5f39747, e6c0a8913, cfe8657e2,
     219fe3574, e7ff570c9 (G2c readers), 167e3041e (reader hubs 240 books, Lesestufe G/H), c6442274f. All their
     worksheet pages are ALREADY live noindex; what waits is the units/checks/sub-plans/hubs code + content files.
   - **Deploy is blocked until steps 1-4 below are done:** units gates show 25 × P8 (Klasse 1-2 Sachunterricht sub
     weeks s1-woche-{5,8,9,10,11,12,17,20,24,28}, s2-woche-{6,10,11,12,14,17,19,22,25,27,29,31,34} use K:* points that no
     longer count as taught since plan-k-sachunterricht became a `choice` plan); assessments T11 (15 lines) until the
     pilot units go live. Never deploy before both are 0.
   - **Readers:** 240 of 300 live (G2c `e7ff570c9`; wordsOf in gate.de.js prints the mid-sentence form, so nouns are
     capitalised on the word chips). G2d (60 books) is still owed: plan `stage-f\readers-de\PLAN-300.md`, brief pattern
     `readers-de\b2c\`.
   - **C4 (the last open curriculum lines):** LIT-C4 50 types (ygh, 356 pages) + MATH-C4 34 types (ygg, 114 pages)
     reviewed, fixed, published noindex, after-publish + print-only + build-assets done (screen rule = the known 143).
     Their unit lists `frontend/content/units/lists/de-lit-c4-add.json` + `de-math-c4-add.json` are NOT placed yet.
   - **Units:** units.de.json 200 units: 77 live, 123 pilot = the 83 of `stage-f\vorschule-de\checks-g5\live83.txt`
     (Vorschule, Sachunterricht 1-3 additions, C2/C3) + 40 (36 Kita-Themen dep-*, 4 Denken). Sub-plan packs vk-woche-1..40
     (Vorschule, reviewed, 26 rows applied) are `pilot` too → coverage "subday 40" closes when they go live.
   - **Checks (`stage-f\vorschule-de\checks-g5\`, brief BRIEF-CHECKS-G5.md):** 75 unit checks (pilot), 6 Vorschule year
     checks, all 33 year + 9 placement checks rebuilt; placement ladder now names lessons by KEY. With the 83 units live:
     assessment gates all pass (77 poisons caught), coverage 41 = subday 40 + weeks 1 (plan-k-math 27 weeks).
     OPEN: 176 type files without the de-checks hook (`unhooked-types.txt`) → 141 lessons in 63 units missing from their
     unit check; 10 lessons not fitted (`notfit.txt`). 117 teacher PDFs are in `out/teacher-files/de/checks/` (not uploaded).
   **NEXT, in this order (one checks rebuild at the end, never one per step):**
   1. DONE 2026-12-20 (brief `checks-g5\BRIEF-CHECKS-G5b.md`): 154 of the 176 types hooked (items in
      `de-check-items-g5{k,s,g}.js`, 420 hooked types in all); 22 left unhooked on purpose (pen-control tracing K-236,
      K-247, K-248, K-418, K-422-K-431, G1-430; open/personal answers K-323, K-342, K-750, K-978, K-919, G1-700, G3-690,
      G3-982; K-628 book-bound). notfit: items added for G2-826, G3-425, K-693, K-813, K-924, K-975 (proven only by the
      step-4 rebuild); G1-495, K-535, K-352, K-043 fail in the cutter. Proofs: no-cache load + poison, identity 65,025
      pages + 16,354 string sets unchanged, smoke d1-3 all 1260. Its items get the step-4 German review with the checks.
   2. PARTLY DONE 2026-12-20 (`scripts/units/year/add-units-c4.de.js --write` wrote de2-lesestrategien +
      de2-daten-kombinieren as pilot; `place-add.de.js --plans --write` placed 72 C4 lessons into 45 units + the two units
      into plan-2-literacy/plan-2-math). STILL OPEN in step 2: Kita K-795/K-796 (add them to `lists/de-kita-themen.json`
      dep-weltall/dep-baecker, then `kita-defs.de.js`), notes for the ~80 new lessons, pacing, assemble. Original item:
      Place the C4 lists into units (`scripts/units/year/place-add.de.js` pattern): de2-lesestrategien,
      de2-daten-kombinieren (new unit), Kita K-795 → dep-weltall, K-796 → dep-baecker, plan-k-math to ≥ 28 weeks (closes
      "weeks 1"); notes for the new lessons (writer + ONE German reviewer), pacing, `assemble.js`, units gates.
   3. Rebuild the s1/s2 Sachunterricht sub weeks: in `scripts/sub-plans/lists/de-weeks-pools.js` the 1./2.sachunterricht
      pools take points taught by that week (not K:*); `build-de-weeks.js`, `apply-texts.js --loc=de`, `assemble.js`,
      units gates P8 = 0. Then the FULL sub-plans assemble (Klasse 1-3 packs pick up the shared-script changes:
      `block_sprache`, maze text), `fetch-pages`, `page-pictures`, `build-pack.js --loc=de`.
   4. Rebuild the checks of every unit touched by 1-2 + the year/placement checks (`assemble --year`, `--placement`,
      `--unit-tasks` separately; TRAPS "Adding a lesson to a live unit"); ONE German reviewer over the check dump
      (`checks-g5\dump.js`) + my own read; fix; screen forms `build-checks.js --screen` + `upload-check-screens.sh de`.
   5. Flip live: the 83 + 40 units and vk-woche-1..40 (`status: live` in defs/de.json + sub-plans defs), assemble,
      coverage.js --loc=de = 0 gaps, assessments gates 0, units gates 0.
   6. Teacher files: `build-guide.js --loc=de`, `upload-teacher-files.sh de` (+ `--check`), `build-looks.js --loc=de` +
      `upload-looks.sh de`. Local deploy gates (`node C:/Users/rkgen/lcs-stage-d/run-deploy-gates.js`; PC-only fails:
      check-looks-served, gate-hubs --decks-root, check-payment-env, verify-level-set-pathways). Commit (explicit paths),
      push, deploy, `upload-looks.sh de --prune`, verify live (units hub, a Vorschule unit, a check, a sub week, reader
      hubs Lesestufe G/H: 200 + indexable).
   7. G2d readers 240 → 300 (one writer + one reviewer, publish recipe below), hubs, deploy.
   8. (G4) Re-measure: `status.js` (breadth + curriculum lines with the pilots live; the 3 Kita frameworks get units when
      dep-* go live), `gate-visible.js`, judge the German homepage + hubs at 360-1366. German done only when every STATUS
      row is ✅. Then LOG + this section → SWEDISH.
   **Cost so far for German G5 (session-cost since 2026-12-16 20:00): 702 units (main 95, 46 agents 608)** against the
   §0.3 recipe of ≈ 500-650 per whole language. Keep the remaining German steps lean: one builder at a time, one
   reviewer per content task, fixes to the same agent when its context < 250K, no re-review rounds.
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

**2026-12-17 (later):** Sachunterricht Klasse 2 LIVE: Level Set `ygc`, 732 noindex pages, 67 types (G2-900…915 +
51 made German). The review (48 rows) was applied: 46 rows, plus 2 left on purpose (a fixed mix would be a tell; a
crossing count would be ambiguous). German math C2 LIVE: Level Set `ygd`, 275 noindex pages, 45 types (K-952…959,
G1-960…962, G2-960…974, G3-850…855, G3-987…999). The review (57 rows) was applied in full. Print-only codes for both
were added to `interactive-level-set-types.ts`; screen-rule is back to 143. **NOT YET COMMITTED:** the shared files
(strings, level-instructions, teaching-graph, `lists/de-sachunterricht-add.json`) carry the in-progress entries of the
two running builders, so one commit follows when they finish. RUNNING: SU-D (Klasse 3 Sachunterricht, ids G3-860+,
`vorschule-de/sud/`) and LIT-C2 (111 Deutsch + Kita lines + 23 teach rows, ids K-777+/G1-963+/G2-975+/G3-423+,
`vorschule-de/litc2/`, list `lists/de-lit-c2-add.json`). Then: their reviews and publishes; place de-math-c2-add +
de-lit-c2-add + the 34 SU units (one notes round); the readers G2c/G2d; P8 weeks; visible; deploy.
  Evening: math PLACED (`draft-defs --repeat --routines --write` for 3 new units dek-dazu-und-weg, de2-zeit-geld-
  umwandeln, g3-raum-und-form; `place-add.de.js --plans --write`: 44 rows, PLAN_PLACES entry added); notes wait for the
  one round. SU-D reviewed (A 98 rows/14 must, B 55/8): fix brief `sud/BRIEF-SUD-FIX.md` (not yet sent). LIT-C2
  reviewed (57/11): fixer RUNNING (`litc2/BRIEF-LITC2-FIX.md`). Illustrator RUNNING: 24 drawings (`litc2/BRIEF-ART-LIT.md`,
  20 Deutsch/Kita slots + G2-746 gungbrada/kapsylopnare/spett/ramp, which the Swedish noso bank also waits for).
  Night: ALL FOUR BATCHES LIVE + COMMITTED (`cfe8657e2`): ygc 732, ygd 275, yge 210, ygf 795 = 2,012 pages; 24
  drawings locked; crosswalks with the grade-band rule (teach only at the page's grade): 276 teach / 133 needs / 49
  ruled of 458 (the 133 need a builder batch before G4). PLACED (not yet committed): de-sachunterricht-add (34 SU units,
  64 rows; 7 US-shaped originals swapped for their German twins G3-860…866), de-lit-c2-add (3 units, 69 rows; its 7
  Kita rows moved into `lists/de-kita-themen.json` with exact pages, `kita-defs.de.js` rebuilt: 36 units, 220
  lessons), math +2 rows (dek-dazu-und-weg K-273, de2-zeit-geld-umwandeln G2-290: each unit ≥ 4 lessons). German: 200
  units, 1,352 lessons. NOTES ROUND RUNNING: brief `stage-f/vorschule-de/notes-c3/BRIEF-NOTES-C3.md`, Writer SU (251,
  `notes/de-sachunterricht-c3.js`) + Writer DM (134, `notes/de-{literacy,math,theme}-c3.js`); then ONE reviewer, apply,
  assemble + gates, commit. NEXT: readers G2c (brief ready `readers-de/b2c/BRIEF-G2c.md`), P8 weeks
  (`build-de-weeks.js` after assemble), the needs batch (133), G2d, visible, deploy, G4.


## Not without the owner

Touch auth routes or `lib/email.ts`; regenerate app decks; any destructive server action outside a
republish cleanup; removing live content the operator did not name.

## Files kept on the PC

`C:\Users\rkgen\lcs-skip-types.txt` (used as `WSG_SKIP_TYPES`); `C:\Users\rkgen\lcs-stage-d\` (per-batch folders,
`stage-ids.js`, `print-only.js`, `run-deploy-gates.js`); `C:\Users\rkgen\lcs-handoff-1118\` (republish tools
`unresolved*.js`, `live-position-words.js`).

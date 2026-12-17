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
   - (G5) **BREADTH LIKE ENGLISH** (operator 2026-12-14). State 2026-12-16 (stage folder `stage-f\vorschule-de\`):
     - **C1 DONE (uncommitted):** Kita plans registered — de/jfmk-gemeinsamer-rahmen, de-nw/bildungsgrundsaetze-nrw,
       de-sn/saechsischer-bildungsplan (`scripts/curricula/kita-de.js`, crosswalk-preschool-authored.json); Bavaria ruled
       (CURRICULUM-PLAN.md table).
     - **G5a Vorschule-Mathe + Denken (uncommitted):** 12 units in defs/de.json (dek-* 8 math, 4 Denken), plan-k-math, notes
       `notes/de-math-k.js` + `de-thinking-all.js` written, reviewed (REVIEW-K.tsv, 46 rows applied), gates pass.
       dek-dazu-und-weg out until symbol-free pages exist (NEEDS de-math-k-1..3, YEAR-ADAPT.de.vorschule-math.md).
       Vorschule math 44 lessons (bar 52).
     - **Adaptations DONE (lists, not yet units):** `lists/de-literacy-vorschule.json` (14 units, 85) + `de-literacy-add.json`
       (Klasse 1-3 +59 → 240); `de-sachunterricht-vorschule.json` (16 units, 104) + `de-sachunterricht-add.json` (Klasse 1-3
       +241 → 344); `de-kita-themen.json` (36 units, 197). Records `year/YEAR-ADAPT.de.{literacy,sachunterricht,kita-themen}.md`
       (NEEDS tables, sibling lists, proposed rulings).
     - **Build (step 2), one builder + one reviewer each, in order:** LIT-A Vorschule Deutsch pages (RUNNING,
       `vorschule-de\lit\BUILD-BRIEF-LITA.md`); LIT-B Klasse 1-3 siblings + de-lit-6..11; SU-A Vorschule (66 sibling, 18
       NEEDS); SU-1/2/3 Klasse 1-3 (157 sibling, 54 NEEDS); KITA (18 sibling, 15 NEEDS, secular Feste pictures); de-math-k-1..3.
       Then step 3 drawings for named slots, step 4 draft-defs --write + notes + review, step 5 checks/sub plans, deploy.
     - **G2b readers DONE** (`04e10fd4d`, 180 live). Live list for build-hubs: query decks (language de, slug ~ '-k6(28|29|30|31)-')
       → JSONL {loc, slug, deck_id:'x-u<unit>', type, title} (`readers-de\b2b\live-de.jsonl`); German book pages are
       `/de/decks/lesehefte-k6xx-<unit>/` (served by nginx: check with --resolve to 127.0.0.1:443). NEXT G2c, then G2d.
     - **G5 build state 2026-12-16 evening (all uncommitted, all noindex pages LIVE):** published ydt (LIT-A 257), ydu
       (SU-A 764), ydv (LIT-A2 309), ydw (K-563 5), ydx (KITA 300; K-985 waits for 5 Sankt Martin drawings, brief
       `vorschule-de\kita\BRIEF-ART-KITA1.md`). Units WRITTEN in defs/de.json: de-literacy-vorschule (14/85) +
       de-sachunterricht-vorschule (16/104) + plan-k-literacy, plan-k-sachunterricht (draft-defs `--routines`: a one-page
       Angebot's routine is its second asset). Notes WRITTEN (notes/de-literacy-k.js 85, de-sachunterricht-k.js 104),
       cites added (`vorschule-de\fix-defs-g5bc.js`), assembled: units.de.json 119 units / 693 lessons, unit gates pass.
       Review RUNNING (`REVIEW-BRIEF-G5BC.md` → REVIEW-G5BC.tsv; also rules on 10 page defects the writer found) → one fixer.
       Kita units: draft-defs clean except K-985 (write after the art); Kita list: K-541/K-547 (writing) swapped for
       K-234/K-064. LIT-B builder RUNNING (`litb\BUILD-BRIEF-LITB.md`, G1-903…949, G2-887+, G3-970+). NEXT builders:
       SU-B Klasse 1 (`sub\BUILD-BRIEF-SUB.md`, G1-950+), then SU-C (Kl. 2), SU-D (Kl. 3) by copy; de-math-k-1..3.
       C2 after the units are assembled (breadth today: Kita 20-63 %, SN-SU 28 %, 0 rulings anywhere).
       **Later 2026-12-16:** Vorschule review fixed (59 rows) + 47 live pages republished in place (de 45, sv K-745 2;
       chain clean, identity PASS). LIT-B built, reviewed (39 rows), fixed; published ydy (323) with G1-493/495; K-985 drawn
       (art KITA-1 installed, locked, backed up), published ydz (3); print-only map + assets rebuilt (143 = the known 13/locale).
       Units: de-literacy-add placed (`scripts/units/year/place-add.de.js --plans --write`: 33 rows + 5 new units in the plans);
       Kita units rebuilt by `scripts/units/year/kita-defs.de.js` (month, blocks, plan-p-theme) — 16 units lack a block:
       Kita notes writer RUNNING (`kita\BRIEF-NOTES-KITA.md`: step 1 completes the blocks in the list, step 2 notes with
       week/check). NEXT: LIT-add notes (`BRIEF-NOTES-LITADD.md`, 59 lessons) when a slot frees; SU-B builder RUNNING.
       defs/de.json now 160 units; units.de.json still the 119-unit assembly until the notes are in.
       **Evening 2026-12-16:** notes in for all (Kita 213 via `notes/de-theme-p.js`, LIT-add 58 via `notes/de-literacy-add.js`);
       Kita pages chosen per lesson (`scripts/units/year/kita-pages.de.js` into the list, `kita-defs.de.js` rebuilds; never
       4-juli/erntedankfest/farm_animals_bw); Kita review 357 rows + LIT-add notes applied; assemble 160 units / 964 lessons,
       0 problems; units/gates: only P8 (43 sub-day packs: rebuild German week subs after SU-B/C/D place their lessons).
       Live fixes republished in place today: K-989 «1 Punkt» (4), G2-311/G2-281 instructions + G1-375 no animal under
       Was?/Cosa?/Quoi? (de 43, it 16, fr 16); chains clean, identity PASS. Server .publish-cli-staging cleaned (18 GB),
       housekeeping step 2b expires per-wave copies. G2-384/386 (Lateinische Ausgangsschrift) taken out of de2-schreibschrift.
       RUNNING: SU-B fixer (REVIEW-SUB.tsv 87 rows, `sub\BRIEF-SUB-FIX.md`; G1-953 swimwear only, never unclothed).
       NEXT: SU-B drawings (slots) → publish SU-B Level Set → place SU-B rows (place-add.de.js pattern for de-sachunterricht-add
       grade 1) → SU-C (`suc\BUILD-BRIEF-SUC.md` drafted) → SU-D → C2 rulings → German week subs + checks → visible → deploy.
       NOTHING of G5 committed yet: commit with the SU-B fix (explicit paths; never .draft-*, never audit-results/mobile).
       ⚠ Never re-run the adaptation's `lit/build.js`: the lists now point at the built German types; it would undo that.
       **2026-12-17:** G5 committed (`ec5f39747`, `e6c0a8913`). SU-B fixed (87 rows), 14 drawings (art SUB-1/SUB-2,
       `vorschule-de\sub\art\`) installed + wired; published ygb (461, G1-950..959 + 45 made German; G1-956 print-only).
       C2 done for Deutsch/Mathe/Kita (`stage-f\curr-de\c2\`: TRIAGE-de.json 179 teach / 230 needs / 49 ruled,
       curriculum-rulings/de*.json, teach rows in the authored crosswalks via `apply-teach-de.js`; the 49 new points of
       the week have rows in all four registries). Breadth with pilots counted (`curr-de\c2\breadth-all.js --loc=de`):
       only K math 43/64 and 1-3 world 103/375 short. RUNNING: SU-C builder (Klasse 2), MATH-C2 builder
       (`vorschule-de\mathc2\BUILD-BRIEF-MATHC2.md`: 119 math needs + de-math-k-1..3 + 18 teach rows → list
       `de-math-c2-add.json`). NEXT: SU-C review/fix/publish → SU-D → place SU 1-3 (draft-defs --write for the 34 new
       units of de-sachunterricht-add + place-add) with ONE notes round → math C2 review/publish/place → literacy needs
       (92) + Kita/SU-K needs (19) batch → week subs + checks → visible → deploy. Units are `pilot` until visible.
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

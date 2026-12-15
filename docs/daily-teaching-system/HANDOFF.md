# Daily Teaching System: handoff (rewritten 2026-12-13 for cost; history in LOG.md, traps in TRAPS.md)

## START HERE (2026-12-15) — replace this section at the end of every step; never stack notes

1. **Measure:** `node scripts/daily/status.js` → `STATUS.md` (measured rows per language + the document index). The
   measurement wins over any prose.
2. **Read PLAN.md §0 first** (cost discipline, the per-language recipe and budgets), then §13 and only the Part section of
   what you build (offset/limit). Never read `LOG.md` beyond its last entry; never read the old memory archive.
3. **One step per session** (PLAN §0.3). End it deployed, verified live, `node scripts/daily/session-cost.js` run, one LOG
   line (≤ 10 lines, units against budget), this section replaced. The long build (DEFECT-QUEUE batch + one maker release,
   `build-bundles.js` ~2 h) runs once, after nl is complete — never per language.
4. **Reuse prepared work:** `C:\Users\rkgen\lcs-stage-d\stage-f\` (briefs, designs, dumps per language),
   `scripts/readers/scope.<loc>.js`, `frontend/content/curricula/<loc>*`, `docs/daily-teaching-system/year/`.
5. **State (2026-12-14).** The bar is PLAN §0 rule 9b: zero coverage gaps (frozen `coverage-known.<l>.json` = open
   work) + readers 300 + every STATUS row + visible (`gate-visible.js`). **ENGLISH IS COMPLETE** (2026-12-14: every
   STATUS row ✅, coverage 0 gaps, readers 303, class results ON; LOG.md). **Order (PLAN §0.4): GERMAN NOW** → Swedish
   → French → Norwegian → Dutch → the long build (DEFECT-QUEUE batch + ONE maker release) → fi, da, it, es-MX, pt-BR.
   **THE BAR CHANGED 2026-12-14 (PLAN §0 rule 9c, `CURRICULUM-PLAN.md`): each language = its own curriculum,
   exhaustively.** `node scripts/daily/curriculum-breadth.js` + STATUS rows "Breadth like English" / "Curriculum lines".
   **ENGLISH REOPENED FIRST (E5):** (C1) register the P framework (Head Start ELOF; Texas Prekindergarten Guidelines for
   en-tx); (C2) triage every open national objective (CCSS ELA 102, NGSS, C3, NHES, CCSS math 9 — many 3-5 band lines
   are rulings; the rest lessons added to existing units); TEKS layer: map or rule; (C3) units for what C2 adds; (C4)
   re-measure. Then German (below) continues.
   **E5 state 2026-12-14:** C2 DONE (`stage-f\curr-en\TRIAGE-en.{json,md}`; 181 open → 30 teach (29 crosswalk rows
   written into `crosswalk-overrides.json`, uncommitted until the registry rebuild; K:draw-shapes → new lesson in
   k-shapes), 36 ruled (`curriculum-rulings/en.json`), 115 NEEDS types). C1 ELOF: agent running (`curr-en\BRIEF-C1-EN.md`).
   C3 types: T1 math/science/social/health (45 lines, `curr-en\t1\BUILD-BRIEF-T1.md`) RUNNING; T2 literacy K-1
   (`t2\LINES-T2.md`, 38) and T3 literacy 2-3 (`t3\LINES-T3.md`, 32) next — same brief pattern; each batch: one US
   reviewer → fix → publish (Level Set) → lesson adds + 3 new grade-3 units (community economy; health decisions,
   goals, speaking up; historical sources) → notes → assemble → gates → deploy. TEKS layer (657 open, mostly unmapped):
   map or rule after the national lines.
   **E5 update 2026-12-14 (later):** C1 ELOF + C2b DONE (854/1700; commits 86a5acf07, 368de44e1). Batches: T1 (45)
   running, T2 literacy K-1 (39, `t2\BUILD-BRIEF-T2.md`) running, T3 literacy 2-3 (37, lines ready), T4 preschool +
   leftovers (15, `t4\LINES-T4.md`). 14 lesson adds already decided (13 preschool themes in TRIAGE-en-c2b.json teach
   with inUnitAlready=false + K:draw-shapes → k-shapes): place them TOGETHER with the new types in ONE place-ready
   script (pattern `scripts/units/year/place-ready-e5.en.science.js`: notes file, descriptions, chain), preschool pages
   chosen in the unit's theme. TEKS: 401 points never read → `curr-en\BRIEF-TX.md` (dumps out/curricula/en-tx/
   author-tx-{sss,lit}.md) — launch when an agent slot frees; merge TX-AUTHORED.json over the "not yet read" entries
   of en-tx/crosswalk-authored.json, `build-en-tx.js`. Then C1: register the Texas Prekindergarten Guidelines (TEA).
   **E5 state 2026-12-15 (evening):** T1-T4 + Texas TX1 DONE and live (`14f46a876`; Level Sets yca/ycb/ycc/ycd/yce,
   noindex, PDF only). English = 175 units / 1002 lessons; coverage en 0 gaps; every check/unit/graph/curricula gate
   passes; 285 unit checks live; teacher files (1976) + looks uploaded. National lines: CCSS, NGSS, C3, NHES 0 open;
   ELOF 55/59 taught + 4 ruled, 0 open; Texas health 151/152. STATUS "Curriculum lines" 1436/1700 ❌ — the rest is
   Texas. English health pacing: a lesson = one period, two a week (pacing.js ONE_SESSION_LESSON; K-3 16/19/24/33
   weeks). New gate T20 (a card type needs its check part line in scripts/assessments/lists/en.json: TRAPS).
   TX2 DONE 2026-12-15 (`39bf34630`, live): 45 social types (ycf, 546 pages), Texas social studies 177/177, new unit
   g2-celebrations-landmarks-symbols; English social paced 2.25/2.75/3.25/3.75 sessions a week (K-3: 29/30/32/30 weeks).
   TX3 DONE 2026-12-15 (`785765027`, live): 71 math/science types (ycg), 6 new/split units (English 182 units / 1119
   lessons), Texas math 185/187, science 169/169; curriculum lines 1593/1700. The placement recipe of TX2/TX3 is in
   `tx-c2\tx3\place\` (helpers: apply-notes-review.js for backtick notes, swap-loop.sh, fetch-p4.sh, try-pace.py,
   no-tx4.js preload while a builder writes check items).
   TX4 DONE 2026-12-15 (`b0abdbe17`, live): 69 ELAR types (ych, 867 pages), 9 literacy splits (English 191 units /
   1188 lessons), literacy paced 7/8/7/7.75 a week (30/30/29/29 weeks); Texas ELAR 339/345, 0 open; curriculum lines
   1696/1700. Recipe + helpers in `tx-c2\tx4\` and `tx3\place\` (swap-loop.sh, fetch-p4.sh, try-pace.py).
   NEXT, in order (all English, then the STATUS rows must be ✅): (1) the 2 G3 health units without a check
   (g3-wellness-and-health-care, g3-decisions-goals-speaking-up: find why build-checks makes none, then fix); (2) the
   checklist pages STATUS says are owed: en-tx teks-science, teks-social-studies, teks-health
   (`scripts/curriculum-pages/lists/build-en-defs.js`, pattern teks-math/teks-elar; then assemble, gates, review);
   (3) the 4 Texas lines left (CURRICULUM-BREADTH.md: teks-math 1 near + 1 open, ELAR.3.2.D cursive near, health
   1 open); (4) the 44 teach rows (TRIAGE-en-tx.json inUnitAlready=false); (5) (TX-C1) the Texas Prekindergarten
   Guidelines; re-measure until every English STATUS row is ✅. Decided: G3-878 keeps its "two moms" card (families of more than one shape).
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

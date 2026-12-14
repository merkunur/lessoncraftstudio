# Daily Teaching System: handoff (rewritten 2026-12-13 for cost; history in LOG.md, traps in TRAPS.md)

## START HERE (2026-12-13) — replace this section at the end of every step; never stack notes

1. **Measure:** `node scripts/daily/status.js` → `STATUS.md` (measured rows per language + the document index). The
   measurement wins over any prose.
2. **Read PLAN.md §0 first** (cost discipline, the per-language recipe and budgets), then §13 and only the Part section of
   what you build (offset/limit). Never read `LOG.md` beyond its last entry; never read the old memory archive.
3. **One step per session** (PLAN §0.3). End it deployed, verified live, `node scripts/daily/session-cost.js` run, one LOG
   line (≤ 10 lines, units against budget), this section replaced. The long build (DEFECT-QUEUE batch + one maker release,
   `build-bundles.js` ~2 h) runs once, after nl is complete — never per language.
4. **Reuse prepared work:** `C:\Users\rkgen\lcs-stage-d\stage-f\` (briefs, designs, dumps per language),
   `scripts/readers/scope.<loc>.js`, `frontend/content/curricula/<loc>*`, `docs/daily-teaching-system/year/`.
5. **State (corrected 2026-12-13 by the operator: no language is complete yet).** The bar is PLAN §0 rule 9b: zero
   coverage gaps (frozen `coverage-known.<l>.json` = open work) + readers 300 + every STATUS row. Measured: en readers
   63/300 + 5 week gaps (literacy G1 26, G2 27, G3 24 weeks; science G1 27, G3 25); de readers 60/300 + placement
   letters-sounds (pilot) and multiplication facts; sv readers 60/300 + förskoleklass svenska 17/28 weeks + placement
   multiplication facts. **Order (PLAN §0.4):** **English to the full bar NOW** → **German** → Swedish
   (c)-(g) + its gaps + readers → French … Swedish items, in this order:
   - (a) DONE 2026-12-13 (`d7a0d736e`, live): vikarielektioner svenska åk 3, 32 lessons, 14 units against a 25 budget.
     Reusable for any language: `byPack` (one lesson's own script text) and `scripts/sub-plans/skip-pages-lessons.json`
     (pages one year's lessons skip while their defect waits in DEFECT-QUEUE).
   - (b) **PARKED 2026-12-13 (English first): review DONE** — `noso-sv\REVIEW-NOSO2-sv.tsv` (15 must, 48 should, 7 slot
     lines); config `tools/level-set/year-noso-sv2.config.js` + `check-zips-yfu.js` ready. When Swedish resumes: apply
     every finding at the source, rerun `qa/verify-noso-sv-2.js`, then publish yfu. **NOSO-2** (åk 2 NO/SO): BUILT, committed `d34f09215`, not published — 14 types G2-742…755 + 19
     German/English types made Swedish; gate `scripts/worksheet-gen/qa/verify-noso-sv-2.js` 0 failures. Their teaching
     points are DONE (`add-points-noso2.sv.js`, in `d7a0d736e`). ONE native + pedagogical reviewer over
     `noso-sv\nos2-TEXT-DUMP.md` + `nos2-sheets\` (copy `noso-sv\REVIEW-BRIEF-NOSO1.md`, shortened, with the §0 PRIMER),
     fix at the source, then publish **every complete type** as Level Set **yfu** (clone
     `tools/level-set/year-noso-sv1.config.js` + `check-zips-yfs.js`), `bash scripts/units/year/after-publish.sh yfu
     <codes>`, screen-rule print-only codes if it FAILs, commit, deploy, verify. Budget ≈ 40 units.
   - (c) **Drawings for the 7 named slots only:** G2-746, G2-750, G2-751, G2-752, G2-754, G2-755, G3-712 (slots in
     `noso-sv\PICTURES.json`). One artist (copy `noso-sv\BRIEF-ART-NOSO1.md`), judged beside the library, installed like
     batch 1 (colour-art overlay + lock); then publish those types. The 78 + 142 inventory in `PICTURES.md` is DROPPED.
   - (d) **NOSO-3** (åk 3): first map the åk 3 lessons of `YEAR-DESIGN.sv.noso.md` / `match.sv.{no,so}.json` to existing
     English science/social/health types made Swedish (`noso-sv-2-swedish.js` pattern); new types only for NEEDS rows.
   - (e) **NO/SO units F–3** (`design.sv.{no,so}.json`: 42 units, 157 lessons), then their sub plans, unit checks, checks of
     the year, checklist pages (the Sachunterricht order).
   - (f) **Part 11.8 Swedish** native audit of the product-page strings (German precedent `5db08306f`).
   - (g) **Swedish defect items: in the six-language batch after nl** (was: Swedish defect batch) (`DEFECT-QUEUE.md` sv items, incl. «Hjärteorden» → «hjärtord» and the G3-779/G3-781
     sheet items), then the in-place republish chain (TRAPS.md "Republish").
   **ENGLISH — CURRENT (measured 2026-12-13 against §13, the full bar), in this order:**
   - (E1) DONE 2026-12-13 (`b3d0371cc`, `82ec6bbcc`): 34-set scope (US grade-1 order after review), Levels D-I in
     LEVELS (G-I = two-sheet booklets), grade per book; 123 books, 261 pages live noindex, hubs sets 1-10, 15-18, A-F.
     Plan to 303: `C:\Users\rkgen\lcs-stage-d\stage-f\readers-en\b120\PLAN-300.md` (batches, topics, rules).
     Live list for build-hubs: deck folders `decks/en/readers-k6xx-<unit>` WITHOUT `-vN` (those are old versions).
     Readers publish: generate wave-rdr-en → screen gate → scp `_staging/rdr` → dry run → delete the collided ZIPs
     (already-live books) → `--noindex --confirm` → `after-publish.sh rdr k628,k629,k630,k631` → build-hubs → deploy.
   - (E2) DONE 2026-12-14 (`f249e2c20`, live): booklet format (G-I), 183 books, 385 pages noindex, 27 hubs indexable +
     in the sitemap; the book card carries "Assign to my class". G books run 97-110 words.
   - (E3) DONE 2026-12-14 (`1141bf5ce`, hubs live): 243 books, 506 pages, hubs sets 21-27 + Level H; LEVELS H/I 21/22
     words, 4 sentences, 5 lines a page (measured fit), gate T4 (booklet picture ≥ 140 px).
   - (E4) **B4 builder RUNNING** (`stage-f\readers-en\b4\BRIEF-E4.md`, 243 → 303: sets 28-34 x 3, Level H 14, I 25);
     then one US early-reading reviewer (`b3\REVIEW-BRIEF-E3.md` pattern) → a FRESH fixer if the builder's context is
     > 250K (`b3\BRIEF-E3-FIX.md` pattern) → full wave + publish recipe below. Screen gate: a protocol timeout crash = a
     busy machine, rerun.
   - (E5) DONE 2026-12-13 (`5d4371df8`, `b023dc640`): 9 lessons, coverage en 0 gaps, US review applied, live.
   - (E6) DONE 2026-12-14 (`ff512de28`, `2f85261e2`, live): every English day offers half day AM/PM, math lesson,
     reading-writing lesson (versions on the day page, `scripts/sub-plans/versions.js`); 30 preschool theme days
     (`build-en-preschool.js`, indexable); 754 teacher PDFs uploaded; US review 61 findings applied. Science lesson: no
     day has 30 min of science (needs science blocks in the days, not code). The hub count now includes week days.
     **For German/Swedish:** their sub-plans hubLead names only start/middle/end lessons — add the week lessons in their
     own steps; the versions code is generic (offer it there if their lessons have parts).
   - (T) **The tracking system to 100 % (operator 2026-12-13: "Even the tracking system should be complete before you move
     on to the next language")** — Part 9 is BUILT (release 1 + 2, all 13 legal conditions met 2026-11-14); the owner's go
     is given. (T1, LAST: in the same deploy as V's class-links page, assign buttons and homepage door, and after T2/T3 — a launch
     teachers cannot misread) `CLASS_RESULTS_ENABLED=1` in the server's `frontend/.env.production`, deploy, `node
     scripts/class-results/tests/all.js --live`, the launch walk (PART-9-DESIGN §9 steps 5-6: a numbers-only class with
     a Level Set, a single page, a maker link, an activity, a reader; dashboard; delete; `tests/live-dark.js` must FAIL
     at step 1). Numbers-only: first names stay off (legal decision). **T1 SWITCHED ON 2026-12-14** (server
     `frontend/.env.production` CLASS_RESULTS_ENABLED=1, backup `/root/.env.production.before-class-results-2026-12-14`;
     /class-links 200 + indexable ×11 + sitemap 11; homepage door, assign buttons on units/checks/readers live; tables
     and the retention cron in place; judged with real pictures through nginx at 360/1366; `1762e55ef` icon/chip fix).
     Open: the live walk with a real subscriber account (PART-9 §9 step 5) — the operator's own account; the browser-
     header tests against www (`all.js --live`, live-hosts) are refused by the session's safety check: run them from a
     session where the operator allows it. First week: read `/var/log/lcs-class-retention.log`. **T2 DONE** (`84d391f3e`), **T3 DONE**
     (`c1aee6218`, behind the switch; 786 screen forms uploaded to `/var/www/lcs-media/check-screens/<loc>` by
     `scripts/assessments/upload-check-screens.sh <loc>` — rebuild + re-upload whenever a check changes; write boxes:
     a capital first letter is right, a missing capital is not). Was: (T2) the 167 activities that judge their own tries
     report marks: `api.track('task:try', { ok })` at their own Check (PART-9-DESIGN §11 contract), activity regression.
     (T3) §13 Assessments "results in the class dashboard when taken on screen": unit checks, year checks and placement
     on screen through a class link, reported by the same contract.
   - (V) **Visible, top-quality design (operator 2026-12-13, PLAN §0 rule 9b):** the English homepage, hubs, menu and
     related pages show every product, incl. the class links (a designed homepage room + the Teacher-plan/pricing pages,
     tier-true), the grade 1-3 readers on the readers hubs and homepage room, the new units. **Class links must be crystal
     clear (operator 2026-12-13: "They shouldn't get confused about what they can track and how can they do it"):** a
     public page `/<loc>/class-links` with (1) WHAT can be tracked, per content kind, and what the teacher sees for it
     (marks per item / level reached on a ladder / finished; after T2 and T3 every kind gives marks where it has items;
     readers: opened and finished), (2) HOW, in numbered steps with real screens (make a class → seats with animal
     pictures → assign from any page's "Assign to class" → show the QR code → children tap their animal → the dashboard by
     child, by level, by curriculum; print for a parent meeting), (3) what is never stored; the same words in the
     workspace's empty states; and an **"Assign to my class" button on every assignable page** (deck, Level Set, maker
     worksheet, activity, reader, unit lesson; a picker of the teacher's classes; signed-out/free → what it is + the plan),
     because today a teacher must PASTE an address into the workspace. **SEO of every new page (standing rule, operator
     reminder 2026-12-13):** /class-links indexable (title/description by search demand: tracking student progress on
     worksheets, class results dashboard; hreflang only where live; WebPage + HowTo + BreadcrumbList JSON-LD; linked from
     homepage door, pricing, workspace, assign buttons, sitemap); new reader hubs per set/level indexable with unique
     titles cut by phonics skill/level; single books noindex under their hubs; new unit descriptions final at first
     publish (indexed descriptions never change later); one gate
     (`scripts/daily/gate-visible.js`, from gate-homepage-room.js) per product × language; judged at 360-1366.
   Then **German** (placement letters-sounds + multiplication, readers to 300, the same §13 sub-plan/assessment items),
   then the rest of Swedish, then **French** by the PLAN §0.3 recipe.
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

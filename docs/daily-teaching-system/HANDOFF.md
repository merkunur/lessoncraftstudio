# Daily Teaching System: handoff (rewritten 2026-12-13 for cost; history in LOG.md, traps in TRAPS.md)

## START HERE (2026-12-23, after round 20: Swedish complete, French complete by every measured row, Norwegian world 1. + 2. trinn + preschool themes live, Dutch world groep 3 + 4 + preschool themes live) — replace this section at the end of every step; never stack notes

0. **THE 2x USAGE PERIOD IS ON (operator 2026-12-21): PLAN §0.0 first.** Swedish, French, Norwegian and Dutch in parallel, up to
   12 Opus agents (12 render places). Where a line below says "2 agents" or "Swedish only / next language after", §0.0 wins.
   Ready: `scripts/daily/shared-put.js` (tested), `lcs-stage-d/stage-p/` (RESERVED.md, PRIMER-COMMON.md, folders per language).
   **State after round 20 (LOG 2026-12-23 (6)): SWEDISH + FRENCH: every STATUS row met; both still owe renewals of older pages (batch sv-fr-defects-3, in review: sv 1,119, fr 798, de 998, en 908; French checks round 3 ready). DUTCH: open are the world units of groep 5 (being placed) and groep 2 (fix round, placed next), signal words + cited texts in the checks, corrected pages (3,487, being built) + 25,121 titles/descriptions (nl/defects/LEAD.md). NORWEGIAN: open are the world units of the last barnehage year and 3. trinn (builders at work; pages yqi live, yql being built), then the pages Rammeplan / LK20 naturfag + samfunnsfag, then no-defects (fix round, ~3,700 pages + 15,997 heads). The final maker release is being prepared in `stage-p/closing/`. Who does what now: `stage-p/publish/AGENTS.md`.
   (read it first, also its sections "Owed"); briefs `stage-p/briefs/`, progress `stage-p/progress/<batch>.md`, review findings `stage-p/<loc>/<batch>/REVIEW*.tsv`.
   - **Readers: COMPLETE, 300 live in each of sv, fr, no, nl.** Publishing recipe (also for Finnish): `stage-p/publish/pubq-own.sh "<name> <loc> <READY-ids> <zip folder>"` (own server folder, trial, then live only when
     the trial is clean; in place: `updman.js` + `pub-upd-own.sh`; `wait-idle.sh` before every queue) → in the clean copy `C:/Users/rkgen/lcs-wt` `after-publish.sh rdx k628,k629,k630,k631` (NOT the prefix rdr) → `live-list.sh <loc>`
     → `build-hubs.js <live> --locale=` → `gate-hubs.js --live= --locale=` → deploy. To do then: `stage-p/progress/publish-todo.md`.
   - **Pages ONLINE:** sv complete; fr GS to CE2 language, maths gaps, world of all classes, theme year; nl groep 2 to 5 taal, groep 2 maths, world groep 3 + 4; no norsk K to 3. trinn, world 1. + 2. trinn (yqk).
     All Dutch waves live (yqe, yqh, yqo, yqr); no themes yqp, no gaps yqs live. In the making: yqi (no barnehage world, 1,215); after its fix round yql (no 3. trinn). **Typeface fault:** `typo()` of three kits (nl-world-3, fr-world-2, fr-world-3) broke the font line in `<style>`: yqh, yqc, yqd (5,055 pages) print in Arial; repair + renewal in place once (`FONT-sel.*.jsonl`).
   - **Curriculum rows of old points** (LOG 2026-12-22 (4)): `stage-p/crosswalk-3/`; and 69 new points wait for their place in order.json (then build-points.js).
   - **Units:** sv ONLINE, last lessons + open goals: sv-units-last (almost closed). fr language, maths, themes online, world GS + CP in work, CE1 + CE2 next (their pages are live); nl taal groep 3 → 4 → 2 → 5 are placed one after the other, then ONE Dutch release; no norsk 1. + 2. trinn online, K and 3. next. Then world units nl, no.
   - **Checks:** fr, nl, no maths checks, sub days, checklists, interface texts in their last fix rounds (`progress/<l>-math-checks.md`). OWED on the server: `progress/publish-todo.md` (Swedish teacher files + screen forms).
   - **Then:** units with notes and guides, checks, sub lessons, checklist pages per subject (HOWTO.md), native review of `stage-p/platform/STRINGS.{fr,nl,no}.md`, preschool themes ×4, defects per language, the one maker release, the Finnish prompt.
   - A commit during parallel work: a clean worktree with only the finished files (`stage-p/publish/wt-files.sh` is the example), gates there, commit, `git reset --mixed <sha>` in the main folder, push. The copy needs
     `out/teaching-graph/decks.tsv`, `out/curricula/<l>` and, of `out/makers`, `versions.json` + each maker's current `templates.json`: without them `build-assets.js` gives hundreds of lessons a wrong maker link.
1. **Measure:** `node scripts/daily/status.js` → `STATUS.md` (measured rows per language + the document index). The
   measurement wins over any prose.
2. **Read PLAN.md §0 first** (cost discipline, the per-language recipe and budgets), then §13 and only the Part section of
   what you build (offset/limit). Never read `LOG.md` beyond its last entry; never read the old memory archive.
3. **ONE SESSION = ONE WHOLE LANGUAGE; quality and completeness before cost** (operator 2026-12-21, standing; PLAN §0 rules
   6 + 10). The items below are milestones: finish one (reviewed, deployed, verified live, one LOG entry ≤ 10 lines with its
   units, this section current), then go straight on to the next. Stop only when every STATUS row of the language is ✅.
   Unit figures are estimates, never limits. The long build (one maker release, `build-bundles.js` ~2 h) runs once, after
   nl is complete; the language's own worksheet-page defects are its last milestone.
4. **Reuse prepared work:** `C:\Users\rkgen\lcs-stage-d\stage-f\` (briefs, designs, dumps per language),
   `scripts/readers/scope.<loc>.js`, `frontend/content/curricula/<loc>*`, `docs/daily-teaching-system/year/`.
5. **State (2026-12-21, evening).** The bar is PLAN §0 rule 9b + 9c: zero coverage gaps + readers 300 + every STATUS row +
   visible (`gate-visible.js`) + each language its own curriculum exhaustively (`curriculum-breadth.js`, STATUS rows
   "Breadth like English" / "Curriculum lines"). **ENGLISH COMPLETE (2026-12-16, `ee935be81`)** — the reference: 203
   units / 1327 lessons, curriculum lines 1867/1867. **GERMAN COMPLETE (2026-12-21, `c58e41ad7` + `d6428cba1`)**: 202 units /
   1458 lessons, curriculum lines 1657/1657, readers 300 (record: LOG 2026-12-21).
   - Trap: stage the ignored data banks with `git add -f` FIRST, then check that every file the new types `require` is
     tracked (`Module._load` hook over the type files), then commit.
   **Order (PLAN §0.4): SWEDISH NOW** → French → Norwegian → Dutch → the long build (DEFECT-QUEUE batch + ONE maker
   release) → fi, da, it, es-MX, pt-BR. Swedish today: 102 units (math 32, literacy 33, NO 18, SO 19) / 565 lessons;
   Lgr22 lines taught: NO 14/14, SO 27/27, teknik 9/9, idrott 2/10; missing: NO/SO checks + sub days (e2), P theme, thinking.
   Recipes of the English + German batches (reuse for every language): Level Set publish (item 6); TRAPS "Adding a lesson
   to a live unit"; German G6 chain = `lcs-stage-d\stage-f\vorschule-de\g6\` (place-add, kita-defs, notes apply,
   cites-from-list, assemble, apply-pacing-to-defs, units gates, `build-checks --unit=` for each T3 fail, `--screen` +
   upload-check-screens, build-guide `--unit=` / build-pack `--pack=` for changed ones + upload-teacher-files).
   **Cost (to know, not to stop):** German ≈ 920 units in all; NOSO-2 finish 18, NOSO-3 33, NO/SO units 17. Adapt, never build
   what exists.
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
   **SWEDISH items, in this order (TWO LANES IN THE SAME SESSION: lane R = the readers, from the first hour; lane U = e2, then f to m; a to e are done):**
   - (R) **READERS 60 → 300 — STARTS FIRST, runs beside everything below until 300 are live** (operator 2026-12-21: the readers
     are a core part, never forgotten). Four batches of 60: one writer + one native reviewer each, decodability gate
     `scripts/readers/gate.sv.js`, my own read of a sample, publish by the recipe above, hubs + homepage room. Same stories
     and pictures as the German set rewritten natively in the Swedish scope: `stage-f\readers-de\PLAN-300.md`,
     `scripts/readers/books.de.js` → `books.sv.js`, `scope.sv.js`, `lexicon.sv.json`; brief `stage-f\readers-sv\BRIEF-RDR-SV.md`,
     `readers-de\BRIEF-60.md`. German police/fire/school pictures get Swedish ones where the story shows the country.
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
   - (d) DONE 2026-12-21 (`03ca7aaf2`, live): NOSO-3, åk 3: 26 new types (G3-215…228, 230…241), ten existing types made
     Swedish, 15 drawings (server copy complete, 632), 26 teaching points, Level Set **yfv** 449 noindex pages (PDF only).
     Reusable: factory `types/_shared/noso-sv-3.js` (`makeNoso3Type`, `withSwedish3`), modes in `noso-sv-3-{no,so}.js`,
     gate `qa/verify-noso-sv-3.js`. Trap: a cloned points script keeps the old id range in its coverage check.
   - (e) DONE 2026-12-21 (`c1ee874a2`, live): NO/SO units F–3: 37 units (NO 18, SO 19), 158 lessons, 8 year plans, guides and
     plan PDFs uploaded (866 files). 17 units against 80. Subjects `science` = "NO", `social` = "SO". Placement =
     `scripts/units/year/place-ready-noso.sv.js` (`--replace` writes the units again; then `apply-pacing-to-defs.js`,
     `assemble.js --loc=sv`), notes `scripts/units/notes/sv-{no,so}-{k,1,2,3}.js`, taught lines
     `scripts/units/year/crosswalk-noso.sv.js` (idempotent; then `build-sv.js`). Author sheets with the text every page
     prints: `lcs-stage-d\stage-f\noso-sv\units\SHEET-{no,so}.md` (use them for the check items and the sub-day scripts).
   - (e2) **NEXT — NO/SO unit checks, checks of the year, sub days, checklist pages** (≈ 40 units). `coverage-known.sv.json` lists the exact gaps; at the end only
     `placement:multiplication-facts` and `weeks:plan-k-literacy` may stand there.
     1. 37 unit checks: `scripts/assessments/lists/sv.json` (part directions per type) → `assemble.js` → `build-checks.js
        --loc=sv` (+ `--screen`, `build-teacher-pages.js`) → `upload-check-screens.sh sv` + `upload-teacher-files.sh sv`. A unit
        needs 3 lessons with check cards. German precedent: LOG 2026-12-08, commit `4a76e565b`, `stage-f\sach-de\BRIEF-CHECKS.md`.
     2. 24 checks of the year (K-3 × NO/SO × start, middle, end): `scripts/assessments/year/draft.js --loc=sv`. The page texts for
        NO/SO stand in `assessments/ui.sv.json` already (yearMeta_*, yearLeadEntry_*, yearPageMetaTitle_*): make them true to the built checks.
     3. Sub days for NO and SO per week (precedent commit `087a8cd01`, `texts/de-sach-weeks.js`, `BRIEF-SUBDAYS.md`; Swedish pattern
        `texts/sv-3-weeks.js`), incl. the four weeks without any: K week 30, åk 2 weeks 32-34.
     4. Checklist pages lgr22-no, -so, -teknik (`curriculum-pages/lists/build-sv-defs.js` → `assemble.js` → gates).
     5. When live, name NO and SO in the hub texts that still say "matematik och svenska": `sub-plans/ui.sv.json` hubMetaTitle,
        hubMetaDescription, hubWeeksLead (+ hubWeeksSubject_science/_social); `assessments/ui.sv.json` hubMetaDescription.
   - **What is missing (measured 2026-12-21; the bar is ≥ 80 % of the English lessons in every band and subject group):**
     preschool themes 0 of 204 lessons (bar 164) · förskoleklass svenska 35 of 96 (77), matematik 34 of 64 (52), world 24 of
     100 (80), thinking 0 of 6 (5) · åk 1-3 svenska 176 of 282 (226), world 134 of 375 (300), thinking 0 of 14 (12) · 20 open
     Lgr22 lines (förskoleklass 6, matematik 4+1, svenska 1, idrott 8) · readers 60 of 300. Every new unit gets notes,
     guide, check with screen form, sub days and its place in a year plan, like (e) and (e2).
   - (f) **Förskoleklass and åk 1-3 thinking, and the open Lgr22 lines** (matematik, svenska, förskoleklass; most need a
     crosswalk row or one lesson: German precedent G6a, LOG 2026-12-21).
   - (g) **Förskoleklass to the bar:** svenska (its plan holds 17 of 28 weeks), matematik, world. Precedent: German Vorschule,
     `stage-f\vorschule-de\`.
   - (h) **Åk 1-3 svenska to the bar**, every week of the plans filled.
   - (i) **Åk 1-3 world to the bar:** more NO/SO/teknik and **idrott och hälsa** (its 8 open lines, health lessons from the
     English and German health units made Swedish). A lesson only where Lgr22 owns the content; what Sweden does not teach
     is ruled out in `curriculum-rulings/sv.json`, never filled with padding.
   - (j) **Förskola 3-5 (preschool themes, Lpfö 18):** register the framework, theme weeks with four daily blocks and
     observation checklists. Precedent: German Kita/Vorschule themes (36 units), English theme units (30).
   - (k) = lane R above.
   - (l) **Part 11.8** native audit of the Swedish product-page strings (precedent `5db08306f`); placement multiplication
     facts (the G1 ruling); sub-plans hubLead (as G3); looks rebuilt; every product visible (`gate-visible.js`).
   - (m) **Swedish page defects** of DEFECT-QUEUE.md in one republish batch (first: G2-749, the map without Gotland and Öland,
     handed out in `sv-2-so-sverige-pa-kartan`), TRAPS "Republish" chain. Then STATUS all ✅ → write the prompt for FRENCH.
6. **Level Set publish recipe:** config `tools/level-set/<name>.config.js` + `check-zips-<prefix>.js` →
   `node tools/level-set/build-waves.js <config>` → `node cli.js generate --wave waves/wave-<prefix>-<loc>.json` →
   `node tools/level-set/drop-same-pages.js <prefix>` → `node tools/level-set/check-zips-<prefix>.js` →
   `node scripts/publish-cli/scan-staged-desc-band.js scripts/worksheet-gen/out/staging/wave-<prefix>-<loc>` → scp to
   `/var/www/lcs-media/_staging/<prefix>/` → publish-wave `--locales=<loc> --noindex` (dry run, then `--confirm`) →
   `bash scripts/units/year/after-publish.sh <prefix> <codes>` → on a screen-rule FAIL add the codes to
   `LEVEL_SET_PRINT_ONLY_VARIATIONS` (`frontend/config/interactive-level-set-types.ts`),
   `node scripts/teaching-graph/build-assets.js`, check `out/teaching-graph/screen-rule.txt` has 0 lines for the batch.
   Prefixes used: yfa…yfv; next free **yfw**. Long jobs (generate, publish) run in the background from the main session.
7. **Rules:** CLAUDE.md + MEMORY.md + PLAN §0. Agents: §0.0 (2x period: up to 12; otherwise 2), each with its own files and a PRIMER;
   decide, do not flag; best SEO always; no tests of self-evident things; worksheet landings ↔ lesson plans are linked at
   render; in-place republish → TRAPS.md "Republish" chain, then `inject-deck-ladder.js --locale=<l> --check` must say
   missing 0 · stale 0; delete leftovers. Local deploy gates:
   `grep -o "^node /opt/lessoncraftstudio/scripts/[^|]*|| {[^}]*exit 1" deploy.sh` — on the PC only check-looks-served,
   readers gate-hubs, check-payment-env and check-homepage-pictures fail (they need the server). Write patch scripts with the Write tool (bash
   heredocs strip backslashes). Never stage `docs/audit-results/mobile/*` or `scripts/worksheet-gen/i18n/.draft-*`. Unit
   checks show on the unit page (`/<loc>/units/<slug>`); year checks at `/<loc>/assessments/<slug>`, placement at
   `/<loc>/assessments/placement/<slug>`. A language that gets units also gets my-teaching + teacher-gate strings + looks
   (build-looks + upload-looks) in the same deploy.

## The prompt for the next session

**The operator writes this one himself (2026-12-21).** His prompt decides the goal. If he only writes "continue", run this:

```
/goal Complete the WHOLE "indispensable daily teaching system" transformation for SWEDISH, FRENCH, NORWEGIAN and DUTCH, in parallel, under the 2x usage period rules: every STATUS.md row of the four languages done, live and verified, INCLUDING THE 300 READERS of each (Swedish has 60, the others none). Quality, completeness and speed come before cost.

1. Start: run `node scripts/daily/status.js`. Read STATUS.md (sv, fr, no, nl), PLAN.md §0 (§0.0 first), HANDOFF.md START HERE and the last LOG.md entry. The measurement wins. Do not re-plan and do not redo what exists.
2. Up to 12 Opus agents at a time, at most 5 rendering, each with its own files, reserved numbers and a brief that opens with PRIMER-COMMON.md. Shared files only through scripts/daily/shared-put.js.
3. The readers of all four languages start in the first hour and run until 300 are live in each. Beside them: curriculum, years, pages, units, checks, sub plans and checklist pages. Norwegian literacy and NO/SO follow the finished Swedish subjects.
4. Quality first: native-speaker check and pedagogical check before every publish, one right answer, no answer tells, the picture shows what the word says, every gate run, sample pages read by you. No padding, no duplicate work, one review and one fix round per batch.
5. Each finished subject goes live at once. A language is complete only at the full bar of PLAN §0 rules 9b and 9c: every row ✅, visible everywhere, no known mistake on a live page.
6. All rules of CLAUDE.md, MEMORY.md and PLAN §0 apply. Decide technical things yourself and report in plain words; ask me only for what the rules reserve for me, and go on with the rest while you wait.
7. After every round: LOG.md, HANDOFF, STATUS, DEFECT-QUEUE and memory updated, committed, pushed, deployed, checked live, leftovers deleted. If usage stops, continue exactly where HANDOFF stands.
8. When all four are complete: the one long maker release, then the normal rules return. Write me the prompt for FINNISH (its 300 readers named first) and tell me plainly what is done and what is left.
```

## Not without the owner

Touch auth routes or `lib/email.ts`; regenerate app decks; any destructive server action outside a
republish cleanup; removing live content the operator did not name.

## Files kept on the PC

`C:\Users\rkgen\lcs-skip-types.txt` (used as `WSG_SKIP_TYPES`); `C:\Users\rkgen\lcs-stage-d\` (per-batch folders,
`stage-ids.js`, `print-only.js`, `run-deploy-gates.js`); `C:\Users\rkgen\lcs-handoff-1118\` (republish tools
`unresolved*.js`, `live-position-words.js`).

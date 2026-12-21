# Daily Teaching System: handoff (rewritten 2026-12-13 for cost; history in LOG.md, traps in TRAPS.md)

## START HERE (2026-12-21, Swedish NO/SO units live) — replace this section at the end of every step; never stack notes

1. **Measure:** `node scripts/daily/status.js` → `STATUS.md` (measured rows per language + the document index). The
   measurement wins over any prose.
2. **Read PLAN.md §0 first** (cost discipline, the per-language recipe and budgets), then §13 and only the Part section of
   what you build (offset/limit). Never read `LOG.md` beyond its last entry; never read the old memory archive.
3. **One step per session** (PLAN §0.3; operator confirmed 2026-12-21: substantial steps, small ones combined). End it deployed, verified live, `node scripts/daily/session-cost.js` run, one LOG
   line (≤ 10 lines, units against budget), this section replaced. The long build (DEFECT-QUEUE batch + one maker release,
   `build-bundles.js` ~2 h) runs once, after nl is complete — never per language.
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
   **Cost:** German ran ≈ 920 units against ≈ 500-650 for a whole language. Swedish must stay inside: adapt, never build
   what exists, one builder per subject. NOSO-2 finish cost 18 units against 65; NOSO-3 cost 33 against 60.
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
   **SWEDISH items, in this order (NEXT = e2; a, b, c, d, e are done):**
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
   - (e2) **NEXT — NO/SO unit checks, checks of the year, sub days, checklist pages. Budget ≤ 40 units** (one writer ≈ 15,
     one reviewer ≈ 8, main ≈ 17). `coverage-known.sv.json` lists the exact gaps; at the end only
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
   Prefixes used: yfa…yfv; next free **yfw**. Long jobs (generate, publish) run in the background from the main session.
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

## The prompt for the next session (operator 2026-12-21: written at the end of EVERY session, and given to him in the last message)

```
/goal Complete the next step of the "indispensable daily teaching system": SWEDISH item (e2) — the CHECKS and SUB DAYS for NO and SO, förskoleklass to åk 3 (37 unit checks with their screen forms, 24 checks of the year, NO and SO lessons for the substitute teacher, the Lgr22 checklist pages for NO, SO and teknik), live, verified and logged. The goal is met when this ONE step is finished and the prompt for the next session is written; the whole transformation is not this session's goal.

1. Start: run `node scripts/daily/status.js`. Read docs/daily-teaching-system/STATUS.md (Swedish), PLAN.md §0, HANDOFF.md START HERE and the last LOG.md entry, nothing more. Where they disagree, the measurement wins. Do not re-plan and do not redo what exists.
2. Do the step as HANDOFF item (e2) describes it. Everything it needs exists: the 37 units, their notes, their worksheets and the sheets with every printed text. No new worksheet batch and no new drawings. Reuse the German Sachunterricht recipes for checks and sub days and the Swedish mathematics/svenska ones. One review (Swedish teacher + pedagogy) over all checks and sub-day scripts together, one round of fixes, one build. At the end the Swedish coverage list holds only its two old rulings, and the hub pages for checks and sub lessons name NO and SO.
3. Budget: at most 40 units for the step. State the cost in one line before any large job. At most 2 opus agents at a time, each with its own files and a PRIMER; no fan-outs. Measure with `node scripts/daily/session-cost.js` halfway and at the end. If the step is heading over budget, stop, take the cheaper way and tell me.
4. Quality never drops: native-speaker check and pedagogical check before publishing, one right answer, no answer tells, the picture shows what the word says, every gate run, sample pages read by you.
5. All rules of CLAUDE.md, MEMORY.md and PLAN §0 apply. Decide technical things yourself and report in plain words. Ask me first only for what the rules reserve for me (unlocking protected files, removing live content, sign-in or e-mail code).
6. End of session, always: everything deployed and checked live; LOG.md (max 10 lines, units against budget), HANDOFF START HERE, STATUS.md, DEFECT-QUEUE.md and the memory notes updated; everything committed and pushed; your own leftovers deleted. Then write me the prompt for the next session in the same form as this one, with its step and its budget, and tell me plainly what is done and what is left.
```

## Not without the owner

Touch auth routes or `lib/email.ts`; regenerate app decks; any destructive server action outside a
republish cleanup; removing live content the operator did not name.

## Files kept on the PC

`C:\Users\rkgen\lcs-skip-types.txt` (used as `WSG_SKIP_TYPES`); `C:\Users\rkgen\lcs-stage-d\` (per-batch folders,
`stage-ids.js`, `print-only.js`, `run-deploy-gates.js`); `C:\Users\rkgen\lcs-handoff-1118\` (republish tools
`unresolved*.js`, `live-position-words.js`).

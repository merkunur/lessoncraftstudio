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
   After (b): **English** (literacy plans G1-3 and science G1/G3 to 28 weeks with new lessons/units, empty
   `coverage-known.en.json`; readers 63 → 300 in batches of 60, `scripts/readers/books.en.js` + `gate.js`), then
   **German**, then the rest of Swedish, then **French** by the PLAN §0.3 recipe.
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

Switch Part 9 on; touch auth routes or `lib/email.ts`; regenerate app decks; any destructive server action outside a
republish cleanup; removing live content the operator did not name.

## Files kept on the PC

`C:\Users\rkgen\lcs-skip-types.txt` (used as `WSG_SKIP_TYPES`); `C:\Users\rkgen\lcs-stage-d\` (per-batch folders,
`stage-ids.js`, `print-only.js`, `run-deploy-gates.js`); `C:\Users\rkgen\lcs-handoff-1118\` (republish tools
`unresolved*.js`, `live-position-words.js`).

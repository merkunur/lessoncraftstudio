# Daily Teaching System: handoff (rewritten 2026-12-24; history in LOG.md, traps in TRAPS.md)

## START HERE (2026-12-24, after round 23: ENGLISH, GERMAN, SWEDISH, FRENCH, NORWEGIAN and DUTCH are complete; FINNISH is next) — replace this section at the end of every step; never stack notes

**UP TO 12 AGENTS AGAIN (27 December 2026, the operator: "My weekly usage limit has been reset. You can launch as many agents as you need."), until 3 January. The Finnish lanes run side by side: brief `stage-p/briefs/FI-UNITS-LANES.md`, who does what in `stage-p/publish/AGENTS-FI.md` (last lines).**
- LIVE: readers 300; maths and language pages of all bands; nature pages of esiopetus, 2. and 3. luokka; social pages of 2. and 3. luokka; theme pages of varhaiskasvatus. Every Finnish page of the defect list renewed (5,181), Finnish credit line on 8,353 pages, 9,556 titles and descriptions.
- LESSON PLANS LIVE: maths and thinking of 1., 2. and 3. luokka (43 units, 236 lessons) and language of 1. luokka (16 units, 145 lessons), with checks, year and placement checks, 164 substitute packs, guides, year plans, screen forms, menu entry, homepage room, curriculum page ops2014-matematiikka. OPEN: a check for `fi1-ai-juhla` (the only unit without one; every other language has 100 %): part 1 the greeting that fits the situation, part 2 a card written with a rubric; the next language lane builds it. A next unit batch: write a script like `publish/place-lit1.sh` (curriculum-pages/assemble.js --loc=fi AFTER the units), file list like `publish/rel-files4.txt`, then lcs-wt, strip-held.js, build-points.js, `publish/release.sh fi "<title>"`, live check `publish/livecheck.sh fi <grade> <n-luokka>`.
- How a unit batch is placed: its PLACE.txt; `publish/place-checks.sh`, `place-subs.sh` (weeks need `--reuse=5 --fresh`; page-pictures.js again AFTER assemble), `checks-live.js fi`, `clash-all.js fi` = 0, guides, year plan, screen forms, `screen-pictures.js --pack`, then after the release `upload-teacher-files.sh fi`, `upload-check-screens.sh fi`, `build-looks.js --loc=fi` + `upload-looks.sh fi`.
- ALL Finnish page batches are LIVE (last: fi-world-1 yrf 1,395 decks, fi-world-ky yrn 735 decks); nothing is held in the working tree any more, only the pages in `stage-p/HELD-MINORITIES.md` wait for members of the groups. A new page batch: mkids.sh, mkbatch.js, loadtest.js, commit, then `publish/after-pages.sh <prefix> <batch> "<title>"` (publish + release). UNIT LANES, one after another (`stage-p/briefs/FI-UNITS.md`, last section = lessons of the first four): lit-1 and lit-2 LIVE (75 units, 522 lessons, every unit with its check); world of 1. luokka placed and released 27 December; themes of varhaiskasvatus LIVE 27 December (40 units, 242 activities, page Vasu 2022); world of 2. luokka LIVE 27 December (151 units, 1,002 lessons in all). BUILDING or in review side by side since 27 December: lit-3 (with the OPS page of äidinkieli), math-k, lit-k, world-k, world-3 (placed, being released); placed together with `publish/place-lanes.sh` (esiopetus packs WITHOUT --fresh), then `rel-units.sh`. Pages of `fi/defects-final` (539) go live with `publish/defects-live.sh`; then its PLACE.txt step 5 (checks, packs, units) and step 4 (Finnish foot line in 13,258 PDFs).
- THEN: units-math-k, units-lit-2, -3, -k, ymparistooppi/social of all bands, varhaiskasvatus themes (`stage-p/briefs/FI-UNITS.md`), owed objectives (`stage-p/fi/crosswalk/OWED.md` B), 11.8 texts, checklist pages.
- Main folder holds uncommitted work (held points in order, points, crosswalks; the two unreviewed page batches): do not reset it.

**First, every session: `ssh root@65.108.5.250 cat /var/lib/lcs-seo/latest.txt`. An open SEO fault is repaired before other work (it blocks releases after two days).**

0. **NEXT: FINNISH, one whole language, its 300 readers first.** One language per session (operator, confirmed 2026-12-24); then da, it, es-MX,
   pt-BR. Until 3 January 2027 (2x usage) up to 12 Opus agents work on that one language, at most 6 rendering: PLAN §0.0; afterwards 2.
   After pt-BR the second and last maker release (the first, postponed until after Dutch, went live on 24 December).
   `node scripts/daily/status.js` names every open language and row; the measurement wins over any prose.
   **Google visibility:** the three steps are live since 24 December (LOG entries (2) and (3); `seo-standard-and-landings.md` §21.9). What is known to help
   is done at once with the data at hand, never postponed for a measurement or a new export (operator 24 December). The crawl report is only a figure for LOG.
   **FINNISH IS IN WORK since 24 December.** What runs, what is done and what the lead owes: `lcs-stage-d/stage-p/publish/AGENTS-FI.md` (running log, last lines
   first) and `stage-p/progress/fi-*.md`. Readers: ALL 300 LIVE. Pages live: maths of all bands (yri, yrl), language of esiopetus (yra). Publishing in
   this order, all committed: yrc (2. luokka), yrb (1. luokka), yrd + yrm (3. luokka): `stage-p/publish/next.sh` and `pubpages.sh`; after each
   `publish/printonly.js all` + `build-assets.js` (screen-rule.txt 0 lines). World pages: yre + yrg in their fix round; yrf, yrh, yrn, yro, yrp and
   varhaiskasvatus (yrj) being built, each still needs ONE reviewer and ONE fix round. Curriculum rows: maths in, the rest with fi-crosswalk.
   Units: maths of 1. and 2. luokka begun (`fi/units-math-1`, `-2`); then 3. luokka, esiopetus, language, ympäristöoppi, themes (`briefs/FI-UNITS.md`).
   Owed: a site release (the last one was before the maths-2 pages), counting pages with a false key in ALL 11 languages
   (`fi/defects/COUNT-RENEW.tsv` when written), checks, sub plans, checklists, visibility, renewal of live pages (`fi/defects/LEAD.md`).
1. **Read** PLAN.md §0, the Finnish rows of STATUS.md, the last LOG entry, TRAPS.md. Of LOG.md never more than the last entry.
2. **ONE SESSION = ONE WHOLE LANGUAGE; quality and completeness before cost.** Finish a milestone (reviewed, deployed, checked live, one LOG
   entry of at most 10 lines, this section current), then go straight on. Stop only when every STATUS row of the language is ✅.
   The language's own page defects (DEFECT-QUEUE §8) are its last milestone.
3. **The way that worked four times (`B` = `C:/Users/rkgen/lcs-stage-d/stage-p/briefs`):**
   - Every brief opens with `stage-p/PRIMER-COMMON.md`. Readers: `B/RDR-FOUNDATION.md` (reading order, word list, gate), `B/RDR-NEXT.md` (each
     batch of 60), `B/REVIEW-READERS.md`. Curriculum: `B/C1-PRESCHOOL.md`, `B/CROSSWALK.md`. Pages and units: `B/ADAPT.md`,
     `B/ADAPT-WORLD-THEMES.md`, `B/BUILD-PAGES.md`, `B/BUILD-UNITS.md`, `B/MATH-GAPS.md`. Checks: `B/CHECKS-FAULTS.md`. Reviews: `B/REVIEW-PAGES.md`,
     `B/REVIEW-UNITS.md`. Product texts: `B/PLATFORM.md` + `stage-p/platform/HOWTO.md`. **The fault lists in them are the most valuable part:
     read them before building, not at the review.**
   - Shared JSON files only through `scripts/daily/shared-put.js`; numbers and prefixes from `stage-p/RESERVED.md`; pages are rendered through
     `scripts/daily/render-slot.js -- <command>`.
   - Finnish is written for Finland, never translated: closest finished siblings are Swedish (school start at 7, seasons, Nordic customs) and
     Norwegian; the word "natively" also means Finnish reading instruction (syllables, long and short sounds, one letter = one sound).
4. **Publishing readers:** `stage-p/publish/pubq-own.sh "<name> <loc> <READY-ids> <zip folder>"` (own server folder, trial, live only when the trial is
   clean) → `after-publish.sh rdx k628,k629,k630,k631` (NOT the prefix rdr) → `live-list.sh <loc>` → `build-hubs.js <live> --locale=` →
   `gate-hubs.js --live= --locale=` → deploy.
5. **Renewing live pages in place (`P` = `C:/Users/rkgen/lcs-stage-d/stage-p/publish`):** list of pages → `ren/setvis.js` (live visibility) →
   `ren/run2.sh` → `ren/pub.sh` → server `/root/chain.sh "<since UTC>" <loc>` twice (second pass 0) → `stale.js` (stored page copies older than the
   live page) → `after-lang.sh` → `build-lang.sh <loc> <guides> <packs> <n>` → titles `headdiff.sh`, then `headgo.sh`, second run "to change 0".
   Before every release: `offlinks.js` (links to pages that are not live: 0) and `unittitles.js <loc>` (lesson names against the live headings).
6. **Release:** clean copy `C:/Users/rkgen/lcs-wt` at origin's commit, only finished files, gates there, commit, push, `git reset --mixed <sha>` in the
   main folder, deploy, then `upload-teacher-files.sh` + `upload-check-screens.sh` per language, live checks. The copy needs
   `out/teaching-graph/decks.tsv`, `out/curricula/<l>` and, of `out/makers`, `versions.json` + each maker's current `templates.json`.
   **The next maker release** (after pt-BR) follows `lcs-stage-d/stage-p/closing/MAKER-RELEASE.md`, plus `node scripts/makers/build-play.js` before
   the pack. Nobody edits `scripts/worksheet-gen` or `scripts/makers` while it is built and checked. A browser timeout in a gate is a finding.
**Held until a member of the group has read them:** 15 pages about Sami life and the minorities (`stage-p/HELD-MINORITIES.md`). Three LK20 goals on
this are taught by research lessons (G2-149, G3-168, G3-169): the class takes its answers from Sami sources.
**24 December:** every replaced page version is deleted on the server (118,000 folders, owner's order) and among the PC's ZIPs; the PC
backup is a new full copy. After every in-place renewal: `prune-superseded-versions.js` for that batch.
`/var/www/lcs-media/backups/makers-pointers-before-release.tgz` can go after 31 December.
**Tracking (Part 9)** is live; open for the owner: the live walk with their own account (PART-9 §9 step 5).

7. **Level Set publish recipe:** config `tools/level-set/<name>.config.js` + `check-zips-<prefix>.js` →
   `node tools/level-set/build-waves.js <config>` → `node cli.js generate --wave waves/wave-<prefix>-<loc>.json` →
   `node tools/level-set/drop-same-pages.js <prefix>` → `node tools/level-set/check-zips-<prefix>.js` →
   `node scripts/publish-cli/scan-staged-desc-band.js scripts/worksheet-gen/out/staging/wave-<prefix>-<loc>` → scp to
   `/var/www/lcs-media/_staging/<prefix>/` → publish-wave `--locales=<loc> --noindex` (dry run, then `--confirm`) →
   `bash scripts/units/year/after-publish.sh <prefix> <codes>` → on a screen-rule FAIL add the codes to
   `LEVEL_SET_PRINT_ONLY_VARIATIONS` (`frontend/config/interactive-level-set-types.ts`),
   `node scripts/teaching-graph/build-assets.js`, check `out/teaching-graph/screen-rule.txt` has 0 lines for the batch.
   Prefixes: `lcs-stage-d/stage-p/RESERVED.md` (used up to yqt; next free **yra**). Long jobs (generate, publish) run in the background from the main session.
8. **Rules:** CLAUDE.md + MEMORY.md + PLAN §0. Agents: PLAN §0.0 until 3 January 2027, then at most 2 at a time, on Opus, each with its own files and a PRIMER;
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

```
/goal Complete the WHOLE "indispensable daily teaching system" transformation for FINNISH: every STATUS.md row done, live and verified, INCLUDING THE 300 FINNISH READERS. Quality, completeness and speed come before cost (2x usage period until 3 January 2027).

1. Start: run `node scripts/daily/status.js` and read the Finnish rows one by one. Read PLAN.md §0 (§0.0 first), HANDOFF.md START HERE and the last LOG.md entry. The measurement wins. Do not re-plan and do not redo what exists.
2. One language only: Finnish. Until 3 January up to 12 Opus agents at a time work on it, at most 6 rendering, each with its own files, reserved numbers and a brief that opens with PRIMER-COMMON.md; from 4 January at most 2. Shared files only through scripts/daily/shared-put.js.
3. THE 300 READERS FIRST, from the first hour until 300 are live: the Finnish reading order (syllables and long sounds first, as Finnish schools teach it), the word list, the gate, then batches. Beside them: curriculum lines, years, pages, units, checks, sub plans and checklist pages.
4. Finnish is written for Finland, never translated: the national core curricula for preschool education and grades 1-2 and 3, Finnish seasons, customs, names and school day. Build from the finished sibling years, and draw only what a built page needs.
5. Quality first: a native-speaker check and a pedagogical check before every publish, one right answer, no answer tells, the picture shows what the word says, every gate run, sample pages read by you. One review and one fix round per batch. Read the fault lists in the briefs (BUILD-UNITS, BUILD-PAGES, CHECKS-FAULTS) before building.
6. Each finished subject goes live at once and is visible everywhere. Finnish is complete only at the full bar of PLAN §0 rules 9b and 9c, with no known mistake left on a live page.
7. All rules of CLAUDE.md, MEMORY.md and PLAN §0 apply. Decide technical things yourself and report in plain words; ask me only for what the rules reserve for me, and go on with the rest while you wait.
8. After every round: LOG.md, HANDOFF, STATUS, DEFECT-QUEUE and memory updated, committed, pushed, deployed, checked live, leftovers and replaced page versions deleted. If usage stops, continue exactly where HANDOFF stands.
9. Google visibility is part of the goal: follow the standing rule in CLAUDE.md (one search = one page, copies closed to Google, strengthen before adding) and end with the crawl report, its figures in LOG.md.
10. At the end, write me the prompt for DANISH (its 300 readers named first) and tell me plainly what is done and what is left.
```

## Not without the owner

Touch auth routes or `lib/email.ts`; regenerate app decks; any destructive server action outside a
republish cleanup; removing live content the operator did not name.

## Files kept on the PC

`C:\Users\rkgen\lcs-skip-types.txt` (used as `WSG_SKIP_TYPES`); `C:\Users\rkgen\lcs-stage-d\` (per-batch folders,
`stage-ids.js`, `print-only.js`, `run-deploy-gates.js`); `C:\Users\rkgen\lcs-handoff-1118\` (republish tools
`unresolved*.js`, `live-position-words.js`).

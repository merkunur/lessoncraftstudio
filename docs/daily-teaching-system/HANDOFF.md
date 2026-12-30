# Daily Teaching System: handoff (rewritten 2026-12-24; history in LOG.md, traps in TRAPS.md)

## START HERE (2026-12-27: ENGLISH, GERMAN, SWEDISH, FRENCH, NORWEGIAN, DUTCH and FINNISH are complete; DANISH is next) — replace this section at the end of every step; never stack notes

**First, every session: `ssh root@65.108.5.250 cat /var/lib/lcs-seo/latest.txt`. An open SEO fault is repaired before other work (it blocks releases after two days).**

0. **NEXT: THE HOLIDAY RUN, `HOLIDAY-RUN.md` (read it first).** Until Sunday 3 January 15:00: DANISH complete, its 300 readers first, and Italian, Spanish, Portuguese prepared,
   up to 3 Opus agents, one rehearsal with about 20. Sunday 15:00 to Monday 01:00: it, es, pt written side by side by 20 to 24 agents. Then at most 2 agents; what is not
   complete is finished one language at a time (it, es-MX, pt-BR) **under the same goal: it is reached only when all four are complete in status.js.** After pt-BR the second and last maker release.
   `node scripts/daily/status.js` names every open row, `usage-pace.js` the limit that is left; the measurement wins over any prose.
   **State on 28 December, 05:10 (`stage-p/publish/AGENTS-DA.md` is the running log, newest at the end):** all Danish lists stand, preschool to 3. klasse, crosswalk entered. ALL 300 READERS LIVE. A set of another language goes live with `RDR_SKIP_PARTS=<unfinished> LC=da bash m/readers-live.sh <name> <READY-ids>`, then `release.sh da "<title>"`. About 700 worksheet types to make native, cut into 13 packages in
   **Since then (06:40):** first Danish page batch LIVE (0. klasse, dansk: 89 types, 1,376 copies; `m/mkids.sh`, then `NEWPOINTS=1 LC=da bash m/after-pages.sh <prefix> <batch> "<title>"`, NEWPOINTS only when the batch brings teaching points of its own; it publishes AND releases). da-lit-1 LIVE too (70 types, 1,050 copies). da-lit-2 LIVE (87 types, 1,305 copies); **first unit lane LIVE (13:30): dansk 0. klasse, 19 units**; its STYLE.da.md, TOOLS.md, REVIEW.tsv and FIXED.tsv in `da/units-lit-k/` are the model of the others, placed with `LC=da m/place-lanes.sh <units afterwards> <lane>`, released with `m/rel-units.sh`. da-lit-3 LIVE (18:30, 117 types, 1,755 copies): all dansk pages are out. **Units dansk 0. to 3. klasse LIVE (71 units, 29 December, 02:20), matematik pages 0. to 3. klasse LIVE (29 December, 01:00).** Placement checks dansk LIVE. Units matematik 0. and 1. klasse LIVE (29 December, 06:00; 97 units). Curriculum page dansk and pages da-math-4 (ten types) LIVE (06:42). Symmetry pages of 11 languages renewed, guides and packs too. Pages da-world-k LIVE (97 types, 29 December, 10:05). **Units matematik 2. and 3. klasse and Tænk og ræsonnér LIVE (32 units; Danish 129 units, 829 lessons), curriculum page matematik LIVE: Danish dansk and matematik are whole.** Italian trial subject (`packages/it/it-trial.md`): written, reviewed, fix round; then publish its pages (prefix yuq, `LC=it bash m/after-pages.sh yuq trial "<title>"`), pull-decks, place with `it/units-trial/PLACE.txt`, release. **NEXT: the rehearsal, `stage-p/packages/REHEARSAL.md`, early on Wednesday 30 December, all 20 packages ready (Danish: pages world-1, -2n, -2s, -3n, -3s, p-pages; units themes-a, -b, world-k; defects).** Year plans done: Italian whole (`stage-p/it/PACKAGES-SUNDAY.md`), Mexican whole (`stage-p/es/PACKAGES-SUNDAY.md`), Brazilian whole (`stage-p/pt/PACKAGES-SUNDAY.md`), -p. Next pages: da-math-k1, da-math-23, da-world-*, da-p-pages. Units: twelve packages `packages/da/units/da-u-*.md` (model of a call: AGENTS-DA.md); a lane starts when the pages it hands out are written. Curricula of it, es, pt DONE; their year plans (`packages/<loc>/<loc>-adapt-*.md`) and reading series (`<loc>-rdr-1.md`) are the next packages, it-rdr-1, es-rdr-1 and pt-rdr-1 LIVE (60 books each); books 61 to 300 wait for Sunday (`stage-p/{it,es,pt}/PLAN-300.md`). A check with curl from the PC gets Cloudflare's 403: ask the server itself (`curl --resolve www.lessoncraftstudio.com:443:127.0.0.1`), address `/da/decks/<slug>/`.
   **Now (30 December, 11:50):** ALL Danish worksheets LIVE; 228 Danish units LIVE (2. klasse included); ALL 300 ITALIAN BOOKS LIVE; es and pt have their first 2 units LIVE. In work: `da/units-world-3` (22 units, fix round) and `it/lit-1` (package PI2, first Italian pages). **Left for Danish:** place world-3 (`LC=da bash m/place-lanes.sh 250 world-3:world-3`; EXCL of rel-units.sh must not name `native/_?da`), rebuild guides whose notes changed today (in da-lit-1d, da-lit-1e, da-nat-2b, da-themesa-1), curriculum pages børnehaveklassen, natur/teknologi, kristendom-historie, emner (`build-da-defs.js --only=` ALL ready pages), new overview titles (written in the four ui.da.json, go out with world-3), coverage.js --loc=da to 0. Strings review is in. Then Italian: PI1, PI3 to PI5, PM1 …, order in `it/PACKAGES-SUNDAY.md`. **Google:** look at latest.txt every day. State at 05:15:  rehearsal over, result in HOLIDAY-RUN.md; max 3 agents again. State of every batch: last lines of `stage-p/publish/AGENTS-DA.md` and `stage-p/progress/*.md`. Italian books 1 to 240 LIVE. Danish preschool units ready to place after da-p-pages is live.  Danish maths complete and live. **Italian: the first two units LIVE** (the whole way is proved; how: `stage-p/platform/HOWTO.md`). Before the next Italian lanes: `node scripts/daily/hub-texts.js it full`. da-world-1 (nature, society, 1. klasse, 83 types) LIVE, and its 18 units LIVE (4db87cdd4, 147 Danish units). da-defects DONE and LIVE (3,014 pages, 70 guides, 201 packs, 6cf1da0cc). da-u-world-k (17 units of 0. klasse) LIVE (e275760e2): 164 Danish units, 516 packs. **Rehearsal done 05:06, 15 agents (names in `P/publish/AGENTS-DA.md`, start sheet `P/packages/START.md`), pause about 05:07.** Open for Danish: pages and units world-2 and world-3, preschool pages and themes, curriculum pages, COVERAGE.da.md. Rehearsal Wed 30 Dec 05:13 (`P/packages/REHEARSAL.md`). Rehearsal with 20 agents early on 30 December: `P/packages/REHEARSAL.md` (es and pt trials with two units each).
   `stage-p/packages/da/` (da-lit-k written, under review; da-lit-1 in work; it-c1 in work). Then units (`B/UNITS.md`), checks, substitutes, defects (`B/DEFECTS.md`, `da/defects/KNOWN.md`), strings review (`platform/STRINGS.da.md`).
   Programs open for da, it, es, pt (`stage-p/platform/HOWTO.md`). Briefs of this run: `B/PAGES.md`, `B/UNITS.md`, `B/DEFECTS.md`, `B/{DA,IT,ES,PT}-COMMON.md`, `B/RDR-FOUNDATION-4.md`; curriculum packages of the others:
   `packages/{it,es,pt}/*-c1.md`. General scripts for every language: `P/m/*.sh` with `LC=<loc>`, `P/inventory.js`, `P/crosswalk-in.js`, `scripts/units/year/place-ready-units.js --loc=`.
1. **Read** PLAN.md §0, the Danish rows of STATUS.md, the last LOG entry, TRAPS.md. Of LOG.md never more than the last entry.
2. **Quality and completeness before cost.** Finish a milestone (reviewed, deployed, checked live, one LOG entry, this section current), then go
   straight on. Stop only when every STATUS row of the language is ✅.
3. **Danish curricula:** Fælles Mål are in force (børnehaveklassen, dansk, matematik, natur/teknologi, historie, kristendomskundskab, færdselslære,
   sundhed) and den pædagogiske læreplan for ages 3 to 5. **New fagplaner replace Fælles Mål on 1 August 2027**; the second draft is public
   (fagplaner.dk, uvm.dk), the final text comes in spring 2027. Build on what is in force, look at the draft for order and content, name the
   framework and its year on every page, and leave the change of codes for the day the final text is published.
   Closest finished siblings: Norwegian and Swedish. Danish decides alone in: reading instruction (lydprincip, soft d, stød, silent letters, 120 hyppige
   ord), numbers (halvtreds, tres, halvfjerds), school start in børnehaveklassen at 6, kroner and øre (only the 50-øre coin), names, feasts, nature.
4. **The way that worked five times (`B` = `C:/Users/rkgen/lcs-stage-d/stage-p/briefs`):**
   - Every brief opens with `stage-p/PRIMER-COMMON.md`. Readers: `B/RDR-FOUNDATION.md`, `B/RDR-NEXT.md` (each batch of 60), `B/REVIEW-READERS.md`.
     Curriculum: `B/C1-PRESCHOOL.md`, `B/CROSSWALK.md`. Pages: `B/ADAPT.md`, `B/ADAPT-WORLD-THEMES.md`, `B/BUILD-PAGES.md`, `B/FI-PAGES.md` (39 faults with their cure).
     Units: `B/FI-UNITS.md` (the newest and fullest list), `B/FI-UNITS-LANES.md` (several lanes side by side), `B/CHECKS-FAULTS.md`, reviews `B/FI-REVIEW-LANES.md`,
     `B/REVIEW-PAGES.md`. Product texts: `B/PLATFORM.md` + `stage-p/platform/HOWTO.md`. **The fault lists are the most valuable part: read them before building.**
   - Order that kept twelve agents busy: readers + word list + curriculum crosswalk + renewal list of the live pages on the first day; pages per subject
     and band; units as soon as their pages are live; ALL unit lanes side by side, each rehearsing its placing in a copy; the lead places them.
   - Shared JSON only through `scripts/daily/shared-put.js`; numbers and prefixes from `stage-p/RESERVED.md`; pages rendered through `scripts/daily/render-slot.js`.
5. **Placing units (`P` = `C:/Users/rkgen/lcs-stage-d/stage-p/publish`):** `P/place-lanes.sh <units afterwards> <lane>…` puts lanes in, builds substitute packs, checks,
   checks of the year, guides, screen forms and runs every gate. It is written for fi (paths `stage-p/fi`, `place-ready-fi-units.js`, `build-fi.js`): copy it for da.
   `packs-same.js` (no live pack changed) and `clash-all.js` (no sheet twice) must say 0. Substitute weeks: `--reuse=5`, NEVER `--fresh`.
   A group of substitute lessons that is added goes LAST in the order, or live packs move.
6. **Release:** `P/rel-units.sh "<title>"` (clean copy `C:/Users/rkgen/lcs-wt`, all gates, commit, push, deploy, teacher files, screens, drawings), then `P/livecheck.sh <l> <grade> <slug>` and
   `node scripts/audit-text-fit.js https://www.lessoncraftstudio.com <out> 360,768,1100,1440 <file of paths>` (text that runs out of its card; Danish compounds: add the
   word borders to `frontend/lib/soft-breaks.ts`). While a release runs, the next lane may already be placed.
   With the FIRST unit release of Danish, heading and title of the homepage name the lessons (`messages/da.json`: homepageV6.hero.h1, homepage.meta.title); gate-visible.js asks for it.
7. **Publishing readers:** `P/pubq-own.sh "<name> <loc> <READY-ids> <zip folder>"` → `after-publish.sh rdx k628,k629,k630,k631` (NOT the prefix rdr) → `live-list.sh <loc>` →
   `build-hubs.js <live> --locale=` → `gate-hubs.js --live= --locale=` → deploy. Page batches: `mkids.sh`, `mkbatch.js`, `loadtest.js`, commit, `after-pages.sh <prefix> <batch> "<title>"`.
8. **Renewing live pages in place:** source first → list (`fi/defects-7/ls.py` shows how) → `P/renew-small.sh <tag> <folder>` → look → `P/small-live.sh <tag> <folder>` → guides and packs it names
   with `P/build-lang.sh <loc> <guides> <packs> <n>`. Many pages: `ren/setvis.js`, `ren/run2.sh`, `ren/pub.sh`, server `bash /root/chain.sh "<since UTC>" <loc>` twice (second pass 0), `headdiff.sh` / `headgo.sh`.
   Danish pages carry the English foot line: put the Danish wording into `ATTRIBUTION_BY_LOC` (`scripts/worksheet-gen/page/shell.js`) first; `P/foot-go.sh` shows how the
   line alone is changed in old PDFs. The faults Finnish found for the other languages: DEFECT-QUEUE §8 and `stage-p/fi/*/OTHER-LANGUAGES.tsv`.
**Held until a member of the group has read them:** `stage-p/HELD-MINORITIES.md` and `stage-p/fi/defects-final/HELD-FOUND.tsv` (Sámi, Karelian, Roma, and others).
**Finnish left-overs:** none open; the pages above wait for readers from the groups. Running log of the session: `P/AGENTS-FI.md`.
**Tracking (Part 9)** is live; open for the owner: the live walk with their own account (PART-9 §9 step 5).
`/var/www/lcs-media/backups/makers-pointers-before-release.tgz` can go after 31 December.

## The prompt for the next session

```
/goal Complete the WHOLE "indispensable daily teaching system" transformation for FOUR languages: DANISH, ITALIAN, SPANISH (Mexico) and PORTUGUESE (Brazil), each with its 300 READERS. The goal is reached ONLY when scripts/daily/status.js shows all four as complete, every row done, live and verified. It is NOT reached when Danish is complete, when the ten hours on Sunday are over, when a usage limit is reached, or when open work is listed in HANDOFF: then go on with the next stage. Quality first, always.

1. Start: read docs/daily-teaching-system/HOLIDAY-RUN.md (timetable, work packages, brakes), PLAN.md §0, HANDOFF.md START HERE and the last LOG.md entry. Run status.js and usage-pace.js in scripts/daily. The measurement wins. All times are Swedish; check the clock and the usage often.
2. STAGE 1, until Sunday 3 January 15:00, up to 3 Opus agents: complete DANISH, THE 300 DANISH READERS FIRST. Beside it prepare the other three languages until every line of the ready list in HOLIDAY-RUN.md is done, with one small subject each tried all the way to live. If all this is done before Sunday, start writing Italian, its readers first.
3. On Wednesday or Thursday: a rehearsal of one to two hours with about 20 agents on real Danish writing. Measure speed, waiting and faults, and set Sunday's number of agents by it.
4. Use this week's limit completely by Sunday 15:00, but not much before: about 5 % left on Saturday evening. I will tell you when 50 % and 10 % are left.
5. STAGE 2, Sunday 15:00 to Monday 01:00: 20 to 24 agents write and review Italian, Spanish and Portuguese side by side from ready packages, readers first, at most 6 jobs with a browser. No agent without its own package. Aim at about 85 % of the new weekly limit; then start nothing new. If faults rise, repair the brief before adding agents.
6. STAGE 3, from Monday 01:00, at most 2 agents: first build, check and publish everything written on Sunday; then set the rules back as HOLIDAY-RUN.md lists and finish Italian, Spanish and Portuguese one after the other, until all four are complete. If the weekly limit runs out, go on after the next reset.
7. Every language is written for its own country and the curriculum in force there, never translated. Native-speaker check and pedagogical check before every publish, one right answer, no answer tells, the picture shows what the word says, every gate run, sample pages read by you, text measured inside its box. One review and one fix round per batch.
8. No waste and no double work: reuse the finished languages, one owner per file, shared files only through shared-put.js, numbers from RESERVED.md.
9. All rules of CLAUDE.md, MEMORY.md and PLAN §0 apply, Google visibility included; HOLIDAY-RUN.md names the only exceptions. Decide technical things yourself and report in plain words; ask me only what the rules reserve for me, and go on meanwhile.
10. After every round: LOG, HANDOFF, STATUS, DEFECT-QUEUE and memory updated, committed, pushed, deployed, checked live, leftovers deleted. If usage stops, continue where HANDOFF stands.
11. After each stage and each finished language tell me plainly what is done and what is left, and go on without waiting. When all four are complete, give me the final report and the prompt for what comes next in the plan.
```

## Not without the owner

Touch auth routes or `lib/email.ts`; regenerate app decks; any destructive server action outside a
republish cleanup; removing live content the operator did not name.

## Files kept on the PC

`C:\Users\rkgen\lcs-skip-types.txt` (used as `WSG_SKIP_TYPES`); `C:\Users\rkgen\lcs-stage-d\` (per-batch folders,
`stage-ids.js`, `print-only.js`, `run-deploy-gates.js`); `C:\Users\rkgen\lcs-handoff-1118\` (republish tools
`unresolved*.js`, `live-position-words.js`).

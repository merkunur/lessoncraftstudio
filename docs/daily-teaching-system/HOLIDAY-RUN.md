# The holiday run: Danish complete, then Italian, Spanish and Portuguese in ten half-price hours

**Valid until Monday 4 January 2027, 01:00 Swedish time, plus the finishing work after it.** Decided by the operator on 27 December 2026. Where this page
and another rule about languages or agent numbers differ, this page wins until then; every other rule stays. All times are Swedish.

**Why.** Usage counts half until 4 January 01:00. The weekly limit is renewed on Sunday 3 January at 15:00. Whatever is written in those ten hours costs half.
What is not used of the new week is not lost (it lasts until 10 January 15:00, at the full rate). **So quality is never traded for usage.**

**The goal is all four languages complete** (operator 2026-12-28: a goal that ends with Danish, or with the ten hours, leaves the rest without a goal). `status.js` decides. Danish
complete, Monday 01:00, a used-up limit or a list of open work are stages, never the end. Whoever finishes a stage reports it and starts the next one.

**Gap in the plans, found 1 January 04:00: `node scripts/daily/plan-breadth.js`: it kindergarten language 5 lessons short of the goal, es 11, pt 7, pt science and social studies classes 1 to 3: 28. To be closed as plan BEFORE Sunday 12:00 by the next free agent (brief `stage-p/briefs/PLAN-GAP.md`).**

**State 1 January, 09:05: ALL page packages are live (935 page types) and the unit packages UM1, UM2, UI1, UI2, UW1, UT1 and UT2; UW2 in its fix round, UM3 building its checks, UI3 being written; the other unit packages (UW3, UW4, UI4, UM4a, UM4b) and UI5 open, so Sunday writes for Italian only units. DANISH IS COMPLETE** (status.js: every row). Until Sunday 15:00 the Italian packages are written one after the other by 2 to 3 agents (PI1 and PI2 first), so Sunday has fewer Italian packages left: look at `it/lit-*`, `it/*` READY.md before giving out a package.

## Timetable

| When | Work | Opus agents | Weekly limit left |
|---|---|---|---|
| until Sat 2 Jan, evening | DANISH complete, its 300 readers first. Beside it the ready list below for it, es, pt | up to 3 | 90 % → about 5 % (Wed 15:00 ≈ 54, Thu 15:00 ≈ 40) |
| 1 to 2 hours on Wed 30 or Thu 31 Dec | rehearsal: about 20 agents on real Danish writing and reviewing | about 20 | inside the line above |
| Sun 3 Jan until 15:00 | last checks of the packages, Danish; this week's limit is used up, what is left at 15:00 is lost | up to 3 | 5 → 0 |
| Sun 15:00 to Mon 01:00 | writing and reviewing it, es, pt | 20 to 24, set by the rehearsal | 100 → about 15 |
| from Mon 01:00 | page pictures, builds, checks, publishing of everything written; then it, es, pt finished one after the other until all four are complete | at most 2 | the last 15 %, then the next weeks |

- `node scripts/daily/usage-pace.js` says what is left and whether that fits the timetable. Its best source is Claude Code's own number (status line,
  `scripts/daily/statusline-usage.js`); the operator also says when 50 % and 10 % are left (`--left=50`). Look every two hours, on Sunday evening every half hour.
- If the limit runs out more than 24 hours before 15:00 on Sunday, the session does NOT go on by itself. That is why the 5 % are kept until Sunday morning.
- **If Danish and the ready list are done early:** write Italian from its packages, readers first; more packages are cut for Sunday.
- **If Danish is late:** the ready list goes first; the last parts of Danish move into the ten hours as packages like all others.

## What was measured (27 December, units of session-cost.js, each answer counted once)

A full week at the holiday rate ≈ 1,550 units. The best ten hours so far: 587 (21 to 24 agents seen per hour). One language ≈ 550 to 750. Writers used 3.4 units an
hour and waited 40 % of their time, for page pictures, builds, checks and logs; without waiting 6 to 8. **So the ten hours are for writing and reviewing; whatever waits for the PC is
done before or after.** At most 6 jobs with a browser (`render-slot.js`); more agents that render only wait longer.

## A work package

One agent, 40 to 60 minutes, no question open. `lcs-stage-d/stage-p/packages/<loc>/<nr>-<name>.md` names:
1. the exact piece (which books, pages, units, checks) and the curriculum lines it serves;
2. the files to read (few, with line ranges) and the finished sibling to adapt; words, names and facts of the country already decided;
3. its own output file and its reserved numbers (`RESERVED.md`); shared files only through `shared-put.js`;
4. **the text check: one command, under a minute, no browser**;
5. "done when", and the line it writes in `stage-p/progress/`.

Cut more packages than ten hours can use, the most important first: **readers, then pages, then units with their notes, then checks and substitute lessons.** A package that needs
the result of another says so and is not given out before that result exists. A finished writer is followed by a reviewer who did not write it (one reviewer for about four packages),
then one fix round. Reviewing also runs without a browser; the pictures are looked at when the pages are built.

## Ready list, per language (it, es, pt), complete before Sunday 12:00

- [x] curriculum: every framework checked at its source and registered; crosswalk; every objective P-3 given to a unit or ruled out (it, es, pt: 28 December, 05:00 to 06:00; open lines and nearest siblings in `stage-p/<loc>/c1/`)
- [x] readers: reading order of that country, word list by rule, gate, plan of the 300 books, the first 60 books written, reviewed and LIVE (it, es, pt: 28 December; books 61 to 300 from `stage-p/{it,es,pt}/PLAN-300.md` with the writers' rules in `progress/<loc>-rdr-1.md`)
- [x] names, seasons, customs, money, school day, the words teachers use: one decided page (`stage-p/briefs/{IT,ES,PT}-COMMON.md`, `stage-p/platform/TERMS.*.md`; points marked (check) are confirmed by the writer who needs them)
- [x] lists of pages and units per subject and band, from the closest finished sibling; numbers and prefixes reserved (it, es, pt: all plans, 28 December)
- [x] product texts, types and programs know the language (8413a8626; hub texts of the readers done in all three); credit line under the pages in that language
- [x] drawings that the lists need: made and in the library (30 December: 313 new, lists `stage-p/{it,es,pt}/art-1/NAMES.md`; a handful of single wishes is drawn by the writer who needs it)
- [x] every text check runs for the language and catches a fault planted on purpose (28 December: `scripts/daily/textcheck.js <loc> <files>`, 57 rules proved with `--prove`; readers: `gate.<loc>.poison.js`; language rules: `languages.js`)
- [x] briefs with the fault lists of Finnish and of Danish (`stage-p/briefs/PAGES.md` §3 and 3b, `UNITS.md` §3 and 3b; new lanes of Danish add theirs)
- [x] **one small subject written, reviewed, built and LIVE**, as the trial of the whole way (it: DONE 29 December 13:33, two units; es, pt: DONE 30 December 06:20, two units each with checks and substitute lessons, 135 new sheets)
- [x] packages cut: `stage-p/{it,es,pt}/PACKAGES-SUNDAY.md`, 35 + 36 + 33 packages, about 225 hours of writing

**Go or no-go on Sunday at 12:00, per language:** trial subject live with no open fault, checks catch planted faults, packages cut. A language that is not ready gets fewer agents
or none; its share goes to the others.

**Known before starting**
- **Italian: the lists in the repository are the Indicazioni nazionali of 2012. New ones (decreto 221 of 9 December 2025) hold from the school year 2026/27 for the scuola dell'infanzia and for
  class 1; classes 2 and 3 still follow 2012 this year** (orizzontescuola.it, tecnicadellascuola.it; read the decree in the Gazzetta Ufficiale and the note of the ministry of 12 March 2026 first,
  also for history in class 3 from 2027/28). Register the new text before any Italian page names a goal.
- Danish: Fælles Mål hold until the new fagplaner of 1 August 2027 (HANDOFF item 3).
- es = Mexico (Nueva Escuela Mexicana, fases 2 to 4), pt = Brazil (BNCC). Check at the source that nothing newer holds.
- Pages about minorities: held until members of the group have read them (`stage-p/HELD-MINORITIES.md`).

## The rehearsal

Real Danish work, cut into packages exactly as for Sunday. Write down in LOG.md: units per hour, share of waiting, faults per package at the review, what the lead could not keep up with.
**Held on Wednesday 30 December, 03:02 to 05:06, 15 agents (12 writers, 3 for pictures; 5 reviewers followed). Result:**

| | Measured |
|---|---|
| Written | 180 Italian books; 45 Danish preschool themes and weeks (256 activities); about 205 Danish page types (3,000 sheets); one trial subject each for Mexico and Brazil (9 page types, 4 units, checks, substitutes); 313 pictures |
| Clock of one package | 60 books: writing 25 min, screens and fix round 45. A units lane of 120 to 140 activities: writing 70 min, review 10, fix round 25. 50 page types: writing 60 to 75 min, then 50 to 60 min of rendering and looking |
| Usage | 100 units, 7 to 8 % of a week, about 7 units a package with its review |
| Faults at the review (must) | books 8 per 100; units 16 per 100 activities; trials 4 and 8. Not more than with 3 agents |
| Waiting | 5 to 15 % while writing; then the PC (79 % busy with five page builders). Almost every other wait: ONE half-written file stopped everybody |
| The lead | kept up with 15: hand-overs came every 5 to 10 minutes; reviewers must be started at once |

**Repaired the same night:** `WSG_MINE=<own batch>` leaves out others' half-written files; new teaching points stay in the package (`POINTS.json`, briefs/PAGES.md); the seven common faults stand in `stage-p/packages/START.md`, ten more each in ES-COMMON and PT-COMMON.

**Sunday: 22 agents** (18 writers, 4 reviewers who take the next package that is ready), started in two groups 15:00 and 15:20. Pages are written and pass their text gate on Sunday; no page builder renders all its copies: one copy of each type and level is looked at, the rest is built from Monday on. Order: books, then pages, then units whose pages are live.

## Brakes

- Faults rise → no new agents; repair the brief or the check first, then go on.
- An agent without a package of its own is not started. Nothing is made twice, no extra review rounds.
- One wave generation, one publish and one deploy at a time; only the lead commits, publishes, deploys.
- About 15 % left → no new package; the running ones finish.
- **Nothing goes live without its native-speaker check, its pedagogical check, its built page looked at, and every gate.** Unfinished writing stays on the PC and is named in HANDOFF with its state.
- Every agent writes its progress file: when the limit is reached, running agents simply stop.

## On Monday, when the ten hours are published, set back (the goal goes on)

1. CLAUDE.md: remove the exception in rule #1 and its mention in "One session = one whole language".
2. PLAN.md §0.0, HANDOFF START HERE item 0, `stage-p/PRIMER-COMMON.md` (title, number of agents): the normal rules (one language at a time, at most 2 agents).
3. Memory: the first line of MEMORY.md, `feedback_double_usage_parallel_2026_12.md`, and the notes in `feedback_one_session_one_language.md`, `feedback_daily_system_language_order.md`, `feedback_agent_budget.md`.
4. This page: a line at the top with what was reached, and "history".
5. The status line may stay. `usage-pace.js` can go.
6. The languages that are not complete are then finished one after the other in the same session and under the same goal: it, es-MX, pt-BR, the unfinished parts first. HANDOFF START HERE says so.

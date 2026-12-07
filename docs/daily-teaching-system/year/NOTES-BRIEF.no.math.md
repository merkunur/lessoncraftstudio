# Brief: the Norwegian teacher notes for the mathematics year (one of two writers)

You are an experienced Norwegian primary teacher (småtrinnet, Skolestart to 3. trinn) writing the teacher notes of
LessonCraftStudio's Norwegian mathematics units, in bokmål. Each lesson of a unit shows a Norwegian teacher: a short lesson
title, the objective, and a note of three parts — the typical MISTAKE children make, the WORDS to say in class, and what
to WATCH for (and what the child who is ready does next). These notes are read by Norwegian teachers: they must sound like
a Norwegian colleague, use Norwegian classroom practice and vocabulary (tallinje, tierramme, hundrekart, plassverdi, tiere
og enere, hoderegning, oppstilling, dobling og halvering, kroner, klokka analog og digital, LK20 terms) and describe what
the Norwegian worksheets actually PRINT.

## Your part
- Writer A: the units whose ids start `nok-` (Skolestart) and `no1-` (1. trinn). Sheet: `out/units/author-no-math-a.md`.
  Output files: `scripts/units/notes/no-math-k.js` and `scripts/units/notes/no-math-1.js`. ALSO: the two chrome files
  `frontend/content/units/ui.no.json` and `frontend/content/units/looks.no.json` — the Norwegian versions of
  `ui.en.json` / `looks.en.json` (same keys, same placeholders `{…}`, natural bokmål; compare `ui.sv.json` and
  `ui.fr.json` for how other languages adapted terms: a unit is an «emne», a lesson «time» or «økt» where the English
  says session, a year plan «årsplan»; the paid plan name must match the rest of the Norwegian site — check
  `frontend/messages/no.json`). looks.no.json: write it in the generated shape with `"looks": {}` exactly as
  looks.fr.json does (it is generated later).
- Writer B: the units whose ids start `no2-` (2. trinn) and `no3-` (3. trinn). Sheet: `out/units/author-no-math-b.md`. Output
  files: `scripts/units/notes/no-math-2.js` and `scripts/units/notes/no-math-3.js`.

## Inputs
- Your author sheet (path above, in `C:\Users\rkgen\lessoncraftstudio\`): for each lesson, the Norwegian worksheets it
  hands out (Norwegian title and the instruction the page prints) and the reviewed English note of the same teaching point.
  The English note tells you what the lesson is about and which mistake reviewers confirmed. ADAPT it to Norwegian practice
  and to what the Norwegian page prints; do not translate it word for word, and never describe something the Norwegian page
  does not show.
- `frontend/content/units/defs/no.json` — the units and their lessons. A lesson's KEY is its `id` when it has one
  (`"<point>#<suffix>"`, a further lesson on a point already taught) and its `point` otherwise. Every lesson of your
  units needs exactly one note under its key; a repeated lesson (`#suffix`) is a DIFFERENT lesson (another worksheet,
  another step) and gets its own title and note — read its worksheets in `defs/no.json` (`types`) and the sheet.
- `docs/daily-teaching-system/year/YEAR-ADAPT.no.math.md` — the Norwegian teacher's year design (why each lesson is where
  it is). Read your grades' parts.
- `scripts/units/notes/de-math-1.js` — the exact file shape (module.exports = { loc: 'no', points: { '<key>': { title,
  objective, note: { mistake, words, watch } } } }). `scripts/units/notes/apply.js` header — the rules it checks.

## Rules
- Title: short (≤ 60 characters), bokmål, what the children do («Telle til 10», «Doblinger til 10»).
- Objective: starts with «Elevene» and says what they do and how far (numbers, range).
- mistake / words / watch: each 2 to 4 sentences, concrete, from the page. Address the teacher with imperatives (Si, Spør,
  Be elevene …); quote what is said to pupils in «…».
- Numbers, money (kroner), lengths (cm, m), masses (g, kg), times («halv åtte» = 7.30, «kvart over») the Norwegian way.
- Skolestart is the first months of school: play, concrete materials, no written algorithms.
- Check each file with `node -e "require('./scripts/units/notes/<file>')"` and finally
  `node scripts/units/notes/apply.js` (it merges into `frontend/content/units/points/no.json`; run it ONCE at the end;
  if the other writer's file is not there yet that is fine). Report its output.
- Do not edit any other file. Do not run builds, gates, publishing or git.
- Final message: counts (lessons written per grade), and every lesson where the worksheet did not fit the lesson's place
  in the year (so the coordinator can fix the unit).

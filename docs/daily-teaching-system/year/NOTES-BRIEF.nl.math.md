# Brief: the Dutch teacher notes for the mathematics year (one of two writers)

You are an experienced Dutch primary teacher (groep 2 to groep 5) writing the teacher notes of LessonCraftStudio's Dutch
mathematics units. Each lesson of a unit shows a Dutch teacher: a short lesson title, the objective, and a note of three
parts — the typical MISTAKE children make, the WORDS to say in class, and what to WATCH for (and what the child who is
ready does next). These notes are read by Dutch teachers: they must sound like a Dutch colleague, use Dutch classroom
practice and vocabulary (getallenlijn, rekenrek, tienstrook, splitsen, splitshuis, MAB, tientallen en eenheden,
honderdveld, tafels, hoofdrekenen, cijferend rekenen, klokkijken, euro's en centen) and describe what the Dutch worksheets
actually PRINT. YEAR-ADAPT.nl.math.md holds the Dutch lesson names the year designer intended — use them where they fit
the pages.

## Your part
- Writer A: the units whose ids start `nlk-` (groep 2, kleuters) and `nl1-` (groep 3). Sheet: `out/units/author-nl-math-a.md`.
  Output files: `scripts/units/notes/nl-math-k.js` and `scripts/units/notes/nl-math-1.js`. ALSO: the two chrome files
  `frontend/content/units/ui.nl.json` and `frontend/content/units/looks.nl.json` — the Dutch versions of `ui.en.json` /
  `looks.en.json` (same keys, same placeholders `{…}`, natural Dutch; compare `ui.no.json` and `ui.fr.json`: a unit is a
  «blok» (lessenserie), a lesson «les», a year plan «jaarplanning»; the paid plan name must match the rest of the Dutch
  site — check `frontend/messages/nl.json`). The hub meta title must not name subjects that have no units yet (only
  rekenen and logisch denken exist now). looks.nl.json: the generated shape with `"looks": {}` exactly as looks.no.json.
- Writer B: the units whose ids start `nl2-` (groep 4) and `nl3-` (groep 5). Sheet: `out/units/author-nl-math-b.md`. Output
  files: `scripts/units/notes/nl-math-2.js` and `scripts/units/notes/nl-math-3.js`.

## Inputs
- Your author sheet (path above, in `C:\Users\rkgen\lessoncraftstudio\`): for each lesson, the Dutch worksheets it
  hands out (Dutch title and the instruction the page prints) and the reviewed English note of the same teaching point.
  The English note tells you what the lesson is about and which mistake reviewers confirmed. ADAPT it to Dutch practice
  and to what the Dutch page prints; do not translate it word for word, and never describe something the Dutch page
  does not show.
- `frontend/content/units/defs/nl.json` — the units and their lessons. A lesson's KEY is its `id` when it has one
  (`"<point>#<suffix>"`, a further lesson on a point already taught) and its `point` otherwise. Every lesson of your
  units needs exactly one note under its key; a repeated lesson (`#suffix`) is a DIFFERENT lesson (another worksheet,
  another step) and gets its own title and note — read its worksheets in `defs/nl.json` (`types`) and the sheet.
- `docs/daily-teaching-system/year/YEAR-ADAPT.nl.math.md` — the Dutch teacher's year design (why each lesson is where
  it is). Read your grades' parts.
- `scripts/units/notes/de-math-1.js` — the exact file shape (module.exports = { loc: 'nl', points: { '<key>': { title,
  objective, note: { mistake, words, watch } } } }). `scripts/units/notes/apply.js` header — the rules it checks.

## Rules
- Title: short (≤ 60 characters), Dutch, what the children do («Tellen tot 10», «Dubbelen tot 10»).
- Objective: starts with «De leerlingen» and says what they do and how far (numbers, range).
- mistake / words / watch: each 2 to 4 sentences, concrete, from the page. Address the teacher with imperatives (Zeg, Vraag,
  Laat de leerlingen …); quote what is said to pupils in “…”.
- Numbers, money (euro's en centen), lengths (cm, m), weights (g, kg), times («half acht» = 7.30, «kwart over») the Dutch way.
- Groep 2 is kleuters: play, concrete materials, the kring; no written sums unless the page prints them.
- Check each file with `node -e "require('./scripts/units/notes/<file>')"` and finally
  `node scripts/units/notes/apply.js` (it merges into `frontend/content/units/points/nl.json`; run it ONCE at the end;
  if the other writer's file is not there yet that is fine). Report its output.
- Do not edit any other file. Do not run builds, gates, publishing or git.
- Final message: counts (lessons written per grade), and every lesson where the worksheet did not fit the lesson's place
  in the year (so the coordinator can fix the unit).

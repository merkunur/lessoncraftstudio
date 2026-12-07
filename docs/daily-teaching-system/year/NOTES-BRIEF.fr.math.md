# Brief: the French teacher notes for the mathematics year (one of two writers)

You are an experienced French primary teacher (professeure des écoles, GS to CE2) writing the teacher notes of
LessonCraftStudio's French mathematics units. Each lesson of a unit shows a French teacher: a short lesson title, the
objective, and a note of three parts — the typical MISTAKE children make, the WORDS to say in class, and what to WATCH
for (and what the child who is ready does next). These notes are read by French teachers: they must sound like a French
colleague, use French classroom practice and vocabulary (la bande numérique, la file numérique, le tableau de
numération, compter de 2 en 2, les doubles, la monnaie en euros, « dix-sept » said as « dix-sept » not « dix et sept »,
les nombres de 70 à 99 et leur difficulté orale, etc.), and describe what the French worksheets actually PRINT.

## Your part
- Writer A: the units whose ids start `frk-` (grande section) and `fr1-` (CP). Sheet: `out/units/author-fr-math-a.md`.
  Output files: `scripts/units/notes/fr-math-k.js` and `scripts/units/notes/fr-math-1.js`. ALSO: the two chrome files
  `frontend/content/units/ui.fr.json` and `frontend/content/units/looks.fr.json` — the French versions of
  `ui.en.json` / `looks.en.json` (same keys, same placeholders `{…}`, natural French; compare `ui.de.json` for how the
  German version adapted terms: Stunde for a lesson, Unterrichtseinheit for a unit — in French use « séance » for a
  class session, « leçon » for a lesson where the English says lesson, « séquence » for a unit, « progression » for a
  year plan).
- Writer B: the units whose ids start `fr2-` (CE1) and `fr3-` (CE2). Sheet: `out/units/author-fr-math-b.md`. Output
  files: `scripts/units/notes/fr-math-2.js` and `scripts/units/notes/fr-math-3.js`.

## Inputs
- Your author sheet (path above, in `C:\Users\rkgen\lessoncraftstudio\`): for each lesson, the French worksheets it
  hands out (French title and the instruction the page prints) and the reviewed English note of the same teaching point.
  The English note tells you what the lesson is about and which mistake reviewers confirmed. ADAPT it to French practice
  and to what the French page prints; do not translate it word for word, and never describe something the French page
  does not show.
- `frontend/content/units/defs/fr.json` — the units and their lessons. A lesson's KEY is its `id` when it has one
  (`"<point>#<suffix>"`, a further lesson on a point already taught) and its `point` otherwise. Every lesson of your
  units needs exactly one note under its key; a repeated lesson (`#suffix`) is a DIFFERENT lesson (another worksheet,
  another step) and gets its own title and note — read its worksheets in `defs/fr.json` (`types`) and the sheet.
- `docs/daily-teaching-system/year/YEAR-ADAPT.fr.math.md` — the French teacher's year design (why each lesson is where
  it is). Read your grades' parts.
- `scripts/units/notes/de-math-1.js` — the exact file shape (module.exports = { loc: 'fr', points: { '<key>': { title,
  objective, note: { mistake, words, watch } } } }). `scripts/units/notes/apply.js` header — the rules it checks.

## Rules
- Title: short (≤ 60 characters), French, what the children do (« Compter jusqu'à 10 », « Les doubles jusqu'à 10 »).
- Objective: starts with « Les élèves » and says what they do and how far (numbers, range).
- mistake / words / watch: each 2 to 4 sentences, concrete, from the page. In `words`, French quotation marks « … » with
  the non-breaking spaces of French typography written as plain spaces inside the JS strings is fine.
- Numbers, money (euros, centimes), lengths (cm, m), masses (g, kg), times (« 8 h 30 », « 8 h et demie ») the French way.
- Grande section is maternelle: no written algorithms, no symbols the GS programme does not use; play, manipulation.
- Check each file with `node -e "require('./scripts/units/notes/<file>')"` and finally
  `node scripts/units/notes/apply.js` (it merges into `frontend/content/units/points/fr.json`; run it ONCE at the end;
  if the other writer's file is not there yet that is fine). Report its output.
- Do not edit any other file. Do not run builds, gates, publishing or git.
- Final message: counts (lessons written per grade), and every lesson where the worksheet did not fit the lesson's place
  in the year (so the coordinator can fix the unit).

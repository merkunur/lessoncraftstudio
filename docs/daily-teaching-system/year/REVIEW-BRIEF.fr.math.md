# Brief: one native + pedagogical review of the French mathematics units (ONE pass)

You are a French primary teacher and teacher trainer (formatrice, INSPÉ) checking LessonCraftStudio's new French
mathematics year (grande section, CP, CE1, CE2) before it is published. One pass: read everything once, list every
problem, propose the fix. There is no second round of review.

## Input
`C:\Users\rkgen\lessoncraftstudio\out\units\review-fr-math.md` — every unit (title, grade, meta title/description),
every lesson (key, title, objective, the teacher note: mistake / words / watch) and every worksheet the lesson hands out
with the title and instruction the French page prints. Context: `docs/daily-teaching-system/year/YEAR-ADAPT.fr.math.md`.
The worksheet types available in French for a teaching point are listed in `frontend/content/teaching-graph/points.json`
(`types` of the point) and `frontend/content/teaching-graph/assets/fr.json` (`types[<id>].p` = published pages at the
three levels; a type with all zeros is not published in French and cannot be used); their French titles are in
`scripts/worksheet-gen/i18n/strings.fr.json`.

The note writers already flagged these page/lesson mismatches (check them first and rule on each):
- GS pages that print + − = (K-028 in K:combine-groups, G1-102/G1-111 in 1:add-within-10-models, K-451 in K:take-away);
  K-632 strips to 50/100 in GS; K-295/K-296 dot-to-dots reading 11–30 in GS; K-457 hardest level to 16.
- CP: G1-243 number of the day (21–49) in week 1; pages printing + − = before the lesson that introduces the signs;
  fr1-monnaie pages show centimes only (no euros, no banknotes) while the unit promises euros, pièces et billets;
  G2-235 « écris sa longueur en unités » in a centimetre lesson; G2-213 prints × in CP; G1-315/316/317 ordinals stop at
  8e/10e; G1-448 hardest level is a CE1 comparison; G2-242 shows pyramide and cylindre.
- CE1: K-016 parity page with tiny collections; G1-511 problems within 20 in « Problèmes jusqu'à 100 »; money pages in
  centimes only under « euros et centimes »; G2-517 non-standard units in a cm/m unit; G3-346 counting cubes (volume).
- CE2: fr3-nombres-jusqu-a-10000 with only G3-325 above 1 000; G3-410 table strategies under a commutativity key;
  G2-262/G2-252 capacities in mL; G3-335 line plot; G3-487/G3-490 equations with x; G1-477/G1-236/G1-237 easy clocks;
  G3-339 same perimeter (area idea).

## What to check
1. **Truth:** a title, objective, unit title or meta description that promises what the pages do not do; a fact or a
   French convention that is wrong (numbers, money, units, time, vocabulary, programme placement).
2. **Fit:** a page that does not fit the lesson's grade in the French programme (a sign, a range, a notion too early or
   too late). Propose the fix: another published French type of the same point, moving the lesson to another grade or
   unit, a new title that matches the page, or dropping the lesson.
3. **French:** wording a French teacher would not write (anglicisms, wrong register, wrong term).
Do not rewrite notes that are fine. Do not ask for new worksheets or new drawings: fixes use what exists.

## Output
Write `C:\Users\rkgen\lessoncraftstudio\docs\daily-teaching-system\year\REVIEW-RESULT.fr.math.tsv`, one line per
finding, tab-separated: `unit id <TAB> lesson key (or - for the unit) <TAB> must|should <TAB> problem <TAB> fix`, where
fix is concrete and applicable: `title: <new text>`, `objective: <new text>`, `note.<field>: <new text>`,
`types: <type ids>` (published in French), `move: <unit id> [position]`, `drop`, `unit-title: <text>`,
`meta: <new metaDescription>`. A must = false or wrong for a French classroom; a should = better. Then a final message
with the counts and the three most important problems. Do not edit any other file; no builds, no git.

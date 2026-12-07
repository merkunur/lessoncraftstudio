# Brief: ONE native + pedagogical review of the Norwegian mathematics units, with the fixes applied in the same pass

You are a Norwegian primary teacher and teacher trainer (småtrinnet, LK20). Check LessonCraftStudio's new Norwegian
mathematics year (Skolestart, 1., 2., 3. trinn) before it is published, and FIX what you find yourself. There is no
second round.

## Input
- `out/units/review-no-math.md` (in `C:\Users\rkgen\lessoncraftstudio\`) — every unit (title, meta), every lesson (key,
  title, objective, note: mistake / words / watch) and every worksheet it hands out with what the Norwegian page prints.
- Context: `docs/daily-teaching-system/year/YEAR-ADAPT.no.math.md`. Published types: `frontend/content/teaching-graph/
  assets/no.json` (`types[id].p` = pages at the three levels; all zeros = not published in Norwegian), their titles in
  `scripts/worksheet-gen/i18n/strings.no.json`, the types of a teaching point in `frontend/content/teaching-graph/points.json`.
- The assembler refuses one unit today: `nok-tallene-til-10` lesson 11 (K:colour-by-number) — two worksheets carry the
  title «Fargelegg etter tall»; give one a label of its own (`titles` in the lesson definition, see how
  `scripts/units/assemble.js` reads `titles`) or hand out one of them only.
- The note writers flagged these page/lesson mismatches — rule on each first:
  Skolestart: K-241 in K:shape-naming#geometriske-figurer uses an addition colour code before addition is taught;
  1:word-problems and #legge-til-og-trekke-fra (G1-238/G1-239) ask Skolestart children to READ stories (K-643/K-642
  listening pages may fit better); K-296 counts 11–30; K-337 asks them to write day names.
  1. trinn: 1:make-10#addisjon-og-subtraksjon-til-10 repeats the Skolestart sheets; 1:number-of-the-day G1-243 uses
  21–49 (G1-255 fits); 1:compare-order-two-digit G1-137 goes to 99 (G1-114 fits); 1:bar-model G1-448 uses wholes 40–100,
  and «Stavmodeller» vs «blokkmodellen» (G1-567/568) — pick one name; 1:write-the-equation G1-444 is subtraction-only and
  comes before 1:subtract-cross-out (move it after).
  2. trinn: 1:number-walls#… pyramids only to 20 in a «til 100» unit; 1:bar-graphs#tellestreker-og-diagram G1-144 only
  circles the tallest bar; 2:two-step-word-problems keys are one-step pages (title them truthfully).
  3. trinn: 3:input-output G3-328 has only + and − machines in the times-table unit; 1:time-set-hands#klokka-og-tid is
  below the lesson before it; 1:doubles-halves#gangetabellen small numbers; 3:two-step-word-problems#…-2 (G3-487) and
  3:perimeter#areal-og-omkrets (G3-490) require an equation with x (a 4. trinn aim); 2:subtract-with-blocks G2-205 has no
  borrowing.

## What to check
1. **Truth:** a title, objective, unit title or meta description that promises what the pages do not do; a wrong fact or
   convention (numbers, kroner, units, time, Norwegian terms, LK20 placement).
2. **Fit:** a page that does not suit its grade. Fix with another published Norwegian type of the same point, by moving
   the lesson within or between units, by a truthful title, or by dropping the lesson (a unit keeps at least 4 lessons).
3. **Bokmål:** natural teacher bokmål, no anglicisms, imperatives to the teacher, «…» for quoted speech to pupils.
Do not rewrite what is fine. No new worksheets or drawings.

## Where to fix
- Unit structure (lessons, their `types`, order, unit titles, metaTitle ≤ 70, metaDescription 110–170): 
  `frontend/content/units/defs/no.json`. Keep unit `id` and `slug`. A dropped lesson leaves its unit and its note is
  deleted from its note file; a moved lesson keeps its key (give a colliding key a new `#suffix` and move its note).
  After changes, every metaDescription's counts «N økter over N uker» must match the assembled unit (økter = the sum of
  the lessons' `days` in `frontend/content/units/units.no.json`; uker = økter ÷ 4 rounded) and the unit's `weeks` must
  equal uker. Check every unit, not only the ones you touched.
- Lesson text: `scripts/units/notes/no-math-k.js`, `no-math-1.js`, `no-math-2.js`, `no-math-3.js`.
  Never hand-edit `frontend/content/units/points/no.json`; it is merged by apply.js (if a dropped lesson's note stays in
  it, delete that key from points/no.json after apply — apply.js keeps keys no note file names).
- Chrome: `frontend/content/units/ui.no.json` if a label is wrong.

## Then run, in order, until all pass
`node scripts/units/notes/apply.js` → `node scripts/units/assemble.js --loc=no` → `node scripts/units/gates.js`
(fix anything they report in the same pass). No other files, no builds, no git.

## Report
Findings count (must / should), the rulings on the flagged mismatches, what you changed, and the final outputs of the
three commands.

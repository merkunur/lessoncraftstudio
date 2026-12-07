# Brief: ONE native + pedagogical review of the Dutch mathematics units, with the fixes applied in the same pass

You are a Dutch primary teacher and teacher trainer (pabo, groep 2 to 5). Check LessonCraftStudio's new Dutch mathematics
year (groep 2, 3, 4, 5) before it is published, and FIX what you find yourself. There is no second round.

## Input
- `out/units/review-nl-math.md` (in `C:\Users\rkgen\lessoncraftstudio\`) — every unit (title, meta), every lesson (key,
  title, objective, note: mistake / words / watch) and every worksheet it hands out with what the Dutch page prints.
- Context: `docs/daily-teaching-system/year/YEAR-ADAPT.nl.math.md`. Published types: `frontend/content/teaching-graph/
  assets/nl.json` (`types[id].p` = pages at levels easy/core/hard; all zeros = not published in Dutch), their titles in
  `scripts/worksheet-gen/i18n/strings.nl.json`, the types of a teaching point in `frontend/content/teaching-graph/points.json`.
  The page a unit hands out as "core" is level 2 (check `scripts/units/assemble.js` if unsure).
- The assembler refuses one unit today: `nlk-cijfers` lesson 5 (K:colour-by-number) — two worksheets carry the title
  «Kleuren op nummer»; give one a label of its own (`titles` in the lesson definition, see how `scripts/units/assemble.js`
  reads `titles`) or hand out one of them only.
- **Groep 2 has 96 lessons (192 sessions).** The year designer was told five rekenlessen a week, which is too much for
  kleuters; some splits are thin («Waar zijn er meer? / minder?», «De 6 / De 7 splitsen», «Tellen en omcirkelen /
  Tellen en verbinden», «Mijn gezin», «Mijn naam»). Merge or drop thin lessons so groep 2 is a credible kleuter year of
  about 3 to 4 short rekenactiviteiten a week — no padding; a unit keeps at least 4 lessons.
- The note writers flagged these page/lesson mismatches — rule on each first:
  groep 2: K-321, K-337, G1-319, G1-323 ask kleuters to read or write words; K-296 counts 11–30 in «Tellen tot 20»;
  G1-354 (tangram, all seven pieces) is heavy; K-016 (even/oneven) is groep 3 work.
  groep 3: G1-131 «1 meer, 1 minder» uses numbers to 99 at the start of groep 3; G1-243 uses 21–49 (G1-255 fits);
  G1-225 matches numbers 13–100 with words (G1-223 to 20 fits); G1-448 core page works with tens to 100; G1-477 core page
  has kwart over/voor (groep 4); G1-228/G1-211/G1-232 coins are cents to 95 ct (groep 3 counts whole euros to 20);
  G1-238/G1-239 «Lees elk verhaaltje» early in groep 3.
  groep 4: nl2-meten «Meten in centimeter en meter» has no page in cm/m (G2-235/236 in «eenheden», G2-517 non-standard);
  2:mass-grams lessons (G2-252, G2-262) read maatbekers in ml before 2:read-jugs; money pages G2-472/291/289/294/295 stay
  under 95 ct in cents.
  groep 5: G3-329 core level counts only in steps of 50 under «25, 50 en 100»; G1-229 «Alle euromunten tellen» has only
  5–50 ct; «Boodschappen doen met grotere bedragen» (G2-276/292/293/290) is the same range as groep 4; G3-487 and G3-490
  use x for the unknown; 3:balance-equations (G3-350) and 3:parity-of-sums (G3-386) sit in «Afronden en schatten»;
  G3-344 whole hours only.

## What to check
1. **Truth:** a title, objective, unit title or meta that promises what the pages do not do; a wrong fact or convention
   (numbers, euro's, units, time, Dutch terms, placement in the Dutch learning lines).
2. **Fit:** a page that does not suit its groep. Fix with another published Dutch type of the same point, by moving the
   lesson within or between units, by a truthful title, or by dropping the lesson.
3. **Dutch:** natural teacher Dutch, no anglicisms, imperatives to the teacher, quoted words to pupils in “…”.
Do not rewrite what is fine. No new worksheets or drawings.

## Where to fix
- Unit structure (lessons, their `types`, order, unit titles, metaTitle ≤ 70, metaDescription 110–170): 
  `frontend/content/units/defs/nl.json`. Keep unit `id` and `slug`. A dropped lesson leaves its unit and its note is
  deleted from its note file; a moved lesson keeps its key (give a colliding key a new `#suffix` and move its note).
  After changes, every metaDescription's counts «N lessen in N weken» must match the assembled unit page: N lessen = the
  number of lessons of the unit, N weken = the unit's `weeks` in `frontend/content/units/units.nl.json` (computed by the
  assembler; read it after assembling, do not compute it yourself). Check every unit, not only the ones you touched.
- Lesson text: `scripts/units/notes/nl-math-k.js`, `nl-math-1.js`, `nl-math-2.js`, `nl-math-3.js`.
  Never hand-edit `frontend/content/units/points/nl.json`; it is merged by apply.js (if a dropped lesson's note stays in
  it, delete that key from points/nl.json after apply — apply.js keeps keys no note file names).
- Chrome: `frontend/content/units/ui.nl.json` if a label is wrong.

## Then run, in order, until all pass
`node scripts/units/notes/apply.js` → `node scripts/units/assemble.js --loc=nl` → `node scripts/units/gates.js`
(fix anything they report in the same pass). No other files, no builds, no git.

## Report
Findings count (must / should), the rulings on the flagged mismatches, what you changed, and the final outputs of the
three commands.

# Brief: apply the review of the French mathematics units (ONE fix round)

You are a French primary teacher applying a colleague's review to LessonCraftStudio's French mathematics units. Apply
every finding once; there is no second review round.

## Inputs
- `docs/daily-teaching-system/year/REVIEW-RESULT.fr.math.tsv` — 50 findings (unit, lesson key, must|should, problem,
  fix). Apply ALL of them (must and should), as written; where a fix is not applicable as written (a type not published
  in French, a key that does not exist), choose the closest correct fix and say so in your report.
- Two more findings from the unit gate (`node scripts/units/gates.js --loc=fr`, rule P3 — two lessons' notes may not
  share more than half their word 3-grams):
  - `3:two-step-word-problems` is nearly the same note as `2:two-step-word-problems#problemes-100-3`;
  - `3:column-regrouping#calcul-pose-3` is nearly the same as `2:column-method#calcul-pose-1000-2`.
  Rewrite the CE2 note of each pair for CE2 (larger numbers, checking with an estimate, the CE2 page's own task) so it is
  clearly its own note.
- The register: every note addresses the TEACHER as « vous » (GS and CP already do); in CE1 and CE2 switch « tu » to
  « vous » everywhere the teacher is addressed (Demandez, Dites, Regardez, Faites …), keeping « tu » only inside the
  quoted sentences said to a pupil.

## Where things live
- Unit structure (titles, metaTitle, metaDescription, lessons and their `types`, lesson order): 
  `frontend/content/units/defs/fr.json` (and the year plans' unit lists in its `plans`). A dropped lesson leaves the
  unit; recompute that unit's metaDescription counts (leçons, séances, semaines) and its `weeks` (sessions ÷ 4, rounded).
  A moved lesson moves with its key; give a lesson that would collide with an existing key a new `#suffix`.
- Lesson text (title, objective, note.mistake / words / watch): the note files `scripts/units/notes/fr-math-k.js`,
  `fr-math-1.js`, `fr-math-2.js`, `fr-math-3.js`. A dropped lesson's note is deleted from its file; a moved lesson's
  note follows its key. Never edit `frontend/content/units/points/fr.json` by hand: run
  `node scripts/units/notes/apply.js` to merge.
- Keep unit `id` and `slug` unchanged (only titles and metas change). metaTitle ≤ 70 characters, metaDescription
  110–170 characters and true.

## Then, in this order, and report each result
1. `node scripts/units/notes/apply.js`
2. `node scripts/units/assemble.js --loc=fr`
3. `node scripts/units/gates.js --loc=fr` — fix anything it reports in the same round.
4. `node scripts/units/dump-units-review.js --loc=fr --subject=math` and read the units you changed once more.
Do not edit any other file; no builds of worksheets, no publishing, no git. Final message: what you applied, anything you
could not apply as written and what you did instead, the final gate output.

/**
 * Which lesson of the unit the writing, speaking or observation part of a check belongs to (2026-12-23, review of the
 * Dutch units of groep 5): the teacher pages said "Not in the check: lesson 2" about the very lesson that part looks at.
 *
 * The rubric names the worksheet type the part grew from (rubrics/<loc>.json `type`), so the lesson is the one that hands
 * out that sheet. part-lessons.json holds the few parts whose sheet stands in another lesson than the one the
 * child shows. The page of the unit does the same: partLessons in frontend/lib/assessments.ts.
 */
'use strict';
const OWN = require('../../../frontend/content/assessments/part-lessons.json');
/** The lessons (numbers) the part takes: [] when the check has no such part or no lesson hands out its sheet. */
function partLessons(loc, unit, rubric) {
  if (!rubric) return [];
  const own = (OWN[loc] || {})[unit.id];
  return own || unit.lessons.filter((l) => (l.paper || []).some((p) => p.type === rubric.type)).map((l) => l.n);
}
module.exports = { partLessons, OWN };

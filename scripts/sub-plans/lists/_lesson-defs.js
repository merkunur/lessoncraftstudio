/**
 * The engine of the lessons of the THREE TIMES OF YEAR (early, middle, late) of a language whose sub packs are lessons
 * (Daily Teaching System, Part 5.3 in the lesson form). Made on 2026-12-21 from lists/build-sv-defs.js; French, Dutch and
 * Norwegian share it. The lessons themselves (LESSONS) and every name stand in <loc>-lessons.js; build-<loc>-defs.js starts
 * it, then run build-<loc>-weeks.js, which puts the file in its final order.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const { planWeeks, refused, packShape } = require('../position.js');
const readJson = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

/** cfg: scripts/sub-plans/lists/<loc>-lessons.js */
module.exports = function buildDefs(cfg) {
const loc = cfg.locale;
const OUT = path.join(REPO, 'frontend', 'content', 'sub-plans', 'defs', loc + '.json');
const { SUBJECTS, GRADES, POSITIONS, LESSONS } = cfg;
const points = new Map(readJson(path.join(REPO, 'frontend', 'content', 'teaching-graph', 'points.json')).points.map((p) => [p.id, p]));
const unitsFile = readJson(path.join(REPO, 'frontend', 'content', 'units', 'units.' + loc + '.json'));
const weeks = planWeeks(unitsFile);
const before = fs.existsSync(OUT) ? readJson(OUT).packs : [];
const packs = [], problems = [];
for (const grade of Object.keys(GRADES)) for (const subject of Object.keys(SUBJECTS)) {
  const L = (LESSONS[grade] || {})[subject];
  if (!L) continue;
  if (!unitsFile.plans.some((p) => p.id === 'plan-' + grade.toLowerCase() + '-' + subject) && !(cfg.beforePlan && cfg.beforePlan(grade, subject))) { problems.push(grade + ' ' + subject + ': no plan in units.' + loc + '.json'); continue; }
  for (const [position, P] of Object.entries(POSITIONS)) {
    if (!L[position]) { problems.push(grade + ' ' + subject + ': no lesson for ' + position); continue; }
    const S = SUBJECTS[subject], G = GRADES[grade], blocks = L[position];
    const id = S.id + G.id + '-' + position;
    for (const [key, , point, type] of blocks) {
      const p = points.get(point);
      if (!p) { problems.push(id + ': no teaching point ' + point); continue; }
      if (!p.types.includes(type)) problems.push(id + ': ' + type + ' is no type of ' + point);
      const no = refused(p, grade, position, weeks);
      if (no) problems.push(id + ' ' + key + ' (' + point + '): ' + no);
    }
    const shape = packShape('lesson', blocks.map(([key, minutes]) => ({ key, minutes })));
    if (shape) problems.push(id + ': ' + shape);
    packs.push({
      id, slug: cfg.slug(S, G) + '-' + P.slug, status: (before.find((x) => x.id === id) || {}).status || 'live', grade, position, form: 'lesson', subject,
      ...cfg.fixed(S, G, P, blocks.length),
      blocks: blocks.map(([key, minutes, point, type]) => { const together = cfg.oral ? cfg.oral(grade, subject, position, key) : null, pause = cfg.pause ? cfg.pause(grade, subject, position, key) : null; return { key, minutes, point, type, ...(together ? { spare: true, together } : {}), ...(pause ? { pause } : {}) }; }),
    });
  }
}
for (const p of packs) { if (p.metaTitle.length > 60) problems.push(p.id + ': metaTitle has ' + p.metaTitle.length + ' characters'); if (p.metaDescription.length < 120 || p.metaDescription.length > 160) problems.push(p.id + ': the meta description has ' + p.metaDescription.length + ' characters'); }
if (problems.length) { for (const p of problems) console.log('FAIL  ' + p); console.log(problems.length + ' problem(s); nothing written'); process.exit(1); }
const comment = "The sub packs of this language: ONE 45-minute lesson of REVIEW for one subject and one school year, for one time of year (written by scripts/sub-plans/lists/build-" + loc + "-defs.js) or for one week of a plan (position 'week', written by scripts/sub-plans/lists/build-" + loc + "-weeks.js, which also sets the order of this file). Everything else is filled by scripts/sub-plans/assemble.js. status 'pilot' = noindex and linked from nowhere.";
if (!packs.length) { console.log(loc + ': no lessons yet (fill LESSONS in lists/' + loc + '-lessons.js); nothing written'); return; }
// the week lessons stay as they are; lists/build-<loc>-weeks.js puts the file in its final order
const kept = before.filter((x) => x.position === 'week');
fs.writeFileSync(OUT, JSON.stringify({ $comment: comment, packs: packs.concat(kept) }, null, 1) + '\n');
console.log(loc + ': ' + packs.length + ' lessons (+ ' + kept.length + ' week lessons kept) → ' + path.relative(REPO, OUT) + '; now run lists/build-' + loc + '-weeks.js');
};

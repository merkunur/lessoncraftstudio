#!/usr/bin/env node
/**
 * "Allt är repetition" in the Swedish NO and SO vikarielektioner, computed from the plans (2026-12-22, native review).
 *
 * scripts/sub-plans/position.js lets a point of an earlier school year through whatever the plans do, and it looks at the
 * point only. Swedish classes meet the phases of the moon (an åk 1 point) in åk 3, and «Hitta felet i programmet» (a page
 * of the map point) in åk 2. Here frontend/content/units/units.sv.json decides, read anew each time, so a longer or moved
 * year is judged as it stands:
 *   - a teaching point the plans teach: from the week its first lesson is done (the class days of position.js), never before;
 *   - a worksheet type a lesson hands out: from the week of THAT lesson as well, for it may bring something new to its point;
 *   - a page no plan hands out, of a point no plan teaches: only when it is named below, as a PUZZLE (nothing to know
 *     beforehand: a labyrinth, a picture search, a drawing) or under NEEDS (the points that must have been taught).
 * And in åk 3 (the same review): no page from förskoleklass, at most one from åk 1 in a lesson; in förskoleklass and up
 * the main page is always a NO or SO page of the plans, never a puzzle.
 *
 * lists/build-sv-weeks.js chooses by it; assemble.js refuses a live lesson that breaks it (a pilot lesson is a note).
 *
 *   node scripts/sub-plans/sv-taught.js [--units=<file>]   every NO and SO week lesson of defs/sv.json
 *   node scripts/sub-plans/sv-taught.js --poison           lessons broken on purpose; each must be refused
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..');
const J = (f) => JSON.parse(fs.readFileSync(path.isAbsolute(f) ? f : path.join(REPO, f), 'utf8'));
const YEAR = { K: 0, 1: 1, 2: 2, 3: 3 };
const UNIT_END = 3;                                               // (the three days a unit ends with, as in position.js)

// pages with nothing to know beforehand: the eye and the pencil do the work (type → the first school year it suits)
const PUZZLE = new Map(Object.entries({
  'K-039': 0, 'K-057': 0, 'K-068': 0, 'K-069': 0, 'K-061': 0, 'K-062': 0, 'K-078': 0, 'K-242': 0, 'K-270': 0, 'K-271': 0, 'K-272': 0, 'K-395': 0, 'K-397': 0, 'K-399': 0, 'K-405': 0, 'K-406': 0, 'K-407': 0, 'K-408': 0, 'K-413': 0,
  'K-396': 1, 'K-401': 1, 'K-402': 1, 'K-403': 1, 'G1-157': 1, 'G1-158': 1, 'G1-412': 1, 'G1-413': 1, 'G1-415': 1, 'G1-420': 1, 'G1-421': 1, 'G1-422': 1, 'G1-417': 1, 'G1-418': 1, 'G1-419': 1, 'G1-423': 1, 'G1-424': 1, 'G1-425': 1,
  'G2-388': 2, 'G2-389': 2, 'G2-390': 2, 'G2-391': 2, 'G2-319': 2, 'G3-348': 3, 'G3-351': 3, 'G3-353': 3, 'G3-378': 3,
}));
// type → the points a class must have been taught before the page is review (the page's own point is in no plan)
const NEEDS = {
  'K-404': ['1:phoneme-boxes'], 'K-409': ['K:alphabet-order'], 'G1-414': ['K:sight-words-reading'],
  'G1-207': ['1:plate-model-lunch'], 'G1-362': ['K:weather-temperature'], 'G1-363': ['K:weather-temperature', 'K:sight-words-reading'],
  'G1-391': ['2:moon-phases'], 'G1-378': ['2:day-and-night', '3:planets'],
  'G2-348': ['1:materials-recycling'], 'G2-363': ['1:plant-parts'], 'G2-364': ['1:plant-parts'], 'G2-383': ['1:sink-float'],
};

/** point → [{ y, w }] and type → { y, w }: where each is first done, over every plan of the units file */
function taught(unitsFile) {
  const units = new Map(unitsFile.units.map((u) => [u.id, u]));
  const byPoint = new Map(), byType = new Map();
  const put = (m, k, v) => { const o = m.get(k); if (!o || v.y < o.y || (v.y === o.y && v.w < o.w)) m.set(k, v); };
  for (const plan of unitsFile.plans.filter((p) => !p.choice)) {
    const y = YEAR[plan.grade];
    if (y === undefined) continue;
    const rows = plan.units.map((r) => units.get(r.id)).filter(Boolean);
    const ofDays = rows.reduce((n, u) => n + u.lessons.reduce((m, l) => m + (l.days || 2), 0) + UNIT_END, 0);
    let day = 0;
    for (const u of rows) {
      for (const l of u.lessons) {
        day += l.days || 2;
        let w = 1;
        while (w < plan.weeks && Math.max(1, Math.round(ofDays * w / plan.weeks)) < day) w++;
        put(byPoint, l.point, { y, w });
        for (const pg of l.paper || []) put(byType, pg.type, { y, w });
      }
      day += UNIT_END;
    }
  }
  return { byPoint, byType };
}

/** (school year, week, point, type) → null, or why the page is no review in that week */
function judge(T) {
  const later = (a, y, w) => a.y > y || (a.y === y && a.w > w);
  const at = (a) => (a.y ? 'åk ' + a.y : 'förskoleklass') + ' vecka ' + a.w;
  return (grade, w, point, type) => {
    const y = YEAR[grade], p = T.byPoint.get(point), t = T.byType.get(type);
    if (NEEDS[type]) {
      for (const n of NEEDS[type]) { const q = T.byPoint.get(n); if (!q) return type + ' needs ' + n + ', which no plan teaches'; if (later(q, y, w)) return type + ' needs ' + n + ', first taught in ' + at(q); }
    } else if (!p && !t) {
      if (!PUZZLE.has(type)) return 'no plan teaches ' + point + ' or hands out ' + type + ' (name it in PUZZLE or NEEDS of scripts/sub-plans/sv-taught.js, or take another page)';
      if (PUZZLE.get(type) > y) return type + ' is for åk ' + PUZZLE.get(type) + ' and up';
    }
    if (p && later(p, y, w)) return point + ' is first taught in ' + at(p);
    if (t && later(t, y, w)) return type + ' is first handed out in ' + at(t);
    return null;
  };
}
/** the whole lesson: every block, and what holds for the lesson together */
function judgeLesson(T, d) {
  const j = judge(T), out = [];
  for (const b of d.blocks) { const no = j(d.grade, d.week, b.point, b.type); if (no) out.push(b.key + ': ' + no); }
  const main = d.blocks[1];
  if (main && (!T.byPoint.has(main.point) && !NEEDS[main.type])) out.push(main.key + ': the main page is a page of the plans, not ' + main.type);
  if (String(d.grade) === '3') {
    for (const b of d.blocks) if (b.type.startsWith('K-')) out.push(b.key + ': ' + b.type + ' is a page for förskoleklass');
    if (d.blocks.filter((b) => b.type.startsWith('G1-')).length > 1) out.push('more than one page from åk 1');
  }
  return out;
}
module.exports = { taught, judge, judgeLesson, PUZZLE, NEEDS };

if (require.main === module) {
  const arg = (process.argv.find((a) => a.startsWith('--units=')) || '').slice(8);
  const T = taught(J(arg || 'frontend/content/units/units.sv.json'));
  if (process.argv.includes('--poison')) {
    const L = (grade, week, ...b) => ({ grade, week, blocks: b.map(([key, point, type]) => ({ key, point, type })) });
    const M = ['science', '2:food-chains', 'G2-698'];
    const cases = [
      ['the phases of the moon in åk 1', L('1', 13, ['morning', 'K:seasons', 'K-322'], ['science', '1:body-parts', 'G1-356'], ['logic', '1:sun-earth-moon', 'G1-391'])],
      ['a page of a later lesson of its point', L('1', 20, ['morning', '1:road-signs', 'G1-384'], ['social', '1:map-key', 'G2-505'])],
      ['a point taught later in the year', L('2', 5, ['morning', 'K:seasons', 'K-322'], ['science', '3:magnet-poles', 'G3-722'])],
      ['a puzzle as the main page', L('2', 20, ['morning', 'K:seasons', 'K-322'], ['science', 'K:spot-the-difference', 'K-395'])],
      ['a page nobody has named', L('2', 20, ['morning', '2:road-signs', 'G2-360'], M)],
      ['a förskoleklass page in åk 3', L('3', 20, ['morning', 'K:seasons', 'K-322'], M)],
      ['two åk 1 pages in åk 3', L('3', 20, ['morning', '1:tree-parts', 'G1-754'], M, ['writing', '1:body-parts', 'G1-356'])],
    ];
    let bad = 0;
    if (judgeLesson(T, L('3', 20, ['morning', '1:tree-parts', 'G1-754'], M)).length) { bad++; console.log('FAIL  a good lesson is refused: ' + judgeLesson(T, L('3', 20, ['morning', '1:tree-parts', 'G1-754'], M))); }
    for (const [name, d] of cases) { const no = judgeLesson(T, d); if (no.length) console.log('caught: ' + name + ' (' + no[0] + ')'); else { bad++; console.log('FAIL  not caught: ' + name); } }
    process.exit(bad ? 1 : 0);
  }
  let n = 0, bad = 0;
  for (const d of J('frontend/content/sub-plans/defs/sv.json').packs) {
    if (d.position !== 'week' || !['science', 'social'].includes(d.subject)) continue;
    n++;
    for (const no of judgeLesson(T, d)) { bad++; console.log('FAIL  ' + d.id + ' ' + no); }
  }
  console.log(n + ' NO and SO week lessons, ' + bad + ' problem(s)');
  process.exit(bad ? 1 : 0);
}

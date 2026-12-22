#!/usr/bin/env node
/**
 * Daily Teaching System, Swedish NO (with teknik, idrott och hälsa) and SO, årskurs 1 to 3 (2026-12-22, batch
 * sv-units-noso): the rest of the year, from frontend/content/units/lists/sv-{science,social}-add.json into
 * frontend/content/units/defs/sv.json: 17 new units, the lessons added to the live units, their descriptions and the
 * year plans in the order of the lists.
 *
 *  - A lesson hands out only pages of its own point; `needs` names the new type that was made for it (NEEDS below).
 *  - An added lesson stands after the lesson the list names; no live lesson leaves its unit and no address changes.
 *  - A lesson shows the Lgr22 lines its point TEACHES in the Swedish crosswalk (of the lines the list names); a line the
 *    crosswalk does not hold is left out and printed. A lesson whose point only PREPARES for a line says so
 *    (`cites.prepares`), and never claims it.
 *  - The words of a lesson (title, objective, note, routine) are in scripts/units/notes/sv-{no,so}-{1,2,3}b.js.
 *
 *   node scripts/units/year/place-ready-sv-units-noso.js                 writes; refuses a second run
 *   … --replace          takes out what it wrote and writes it again
 *   … --grades=1,3       only these grades (default 1,2,3)
 *   … --defs=<file>      reads and writes this copy instead of defs/sv.json (the proof runs on a copy)
 *   … --list             the lessons, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(REPO, f), 'utf8'));
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const has = (k) => process.argv.includes('--' + k);
const SUBJECTS = ['science', 'social'];
const GRADES = new Set(arg('grades', '1,2,3').split(','));
const NEEDS = {
  'sv-science-7': 'G1-011', 'sv-science-8': 'G1-012', 'sv-science-9': 'G1-013', 'sv-science-16': 'G2-016', 'sv-science-17': 'G2-017', 'sv-science-20': 'G2-020',
  'sv-science-21': 'G2-021', 'sv-science-23': 'G2-023', 'sv-science-29': 'G3-023', 'sv-science-32': 'G3-026', 'sv-science-34': 'G3-028', 'sv-science-10': 'G1-014',
  'sv-science-11': 'G1-015', 'sv-science-12': 'G1-016', 'sv-science-13': 'G1-017', 'sv-science-14': 'G1-018', 'sv-science-15': 'G1-019', 'sv-science-18': 'G2-018',
  'sv-science-19': 'G2-019', 'sv-science-22': 'G2-022', 'sv-science-24': 'G2-024', 'sv-science-25': 'G2-025', 'sv-science-26': 'G2-026', 'sv-science-27': 'G3-021',
  'sv-science-28': 'G3-022', 'sv-science-30': 'G3-024', 'sv-science-31': 'G3-025', 'sv-science-33': 'G3-027', 'sv-science-35': 'G3-029', 'sv-science-36': 'G3-030',
  'sv-science-37': 'G3-031', 'sv-social-6': 'G1-022', 'sv-social-15': 'G2-028', 'sv-social-16': 'G2-029', 'sv-social-17': 'G2-030', 'sv-social-18': 'G2-031',
  'sv-social-19': 'G2-032', 'sv-social-20': 'G2-033', 'sv-social-21': 'G2-034', 'sv-social-22': 'G2-035', 'sv-social-23': 'G3-032', 'sv-social-24': 'G3-033',
  'sv-social-25': 'G3-034', 'sv-social-26': 'G3-035', 'sv-social-32': 'G3-041', 'sv-social-33': 'G3-042', 'sv-social-4': 'G1-020', 'sv-social-5': 'G1-021',
  'sv-social-7': 'G1-023', 'sv-social-8': 'G1-024', 'sv-social-9': 'G1-025', 'sv-social-10': 'G1-026', 'sv-social-11': 'G1-027', 'sv-social-12': 'G1-028',
  'sv-social-13': 'G1-029', 'sv-social-14': 'G2-027', 'sv-social-27': 'G3-036', 'sv-social-28': 'G3-037', 'sv-social-29': 'G3-038', 'sv-social-30': 'G3-039',
  'sv-social-31': 'G3-040', 'sv-social-34': 'G3-043', 'sv-social-35': 'G3-044',
};
/** what a lesson needs beside its types: a classroom tool or a screen activity that fits it, its level, its own labels */
const OPT = {
  '2:pocket-money': { tool: 'money-mat' },
  '2:habitats-adaptations#anpassad-till-sin-plats-fotter': { activity: 'mims-baskets.category-sort.l-k-5-a' },
};
/** types that replace the list's: a page made after the list was written (G2-036: Swedish animals' feet, fur and beak; the
 *  older G2-380 has animals of other continents and stays as the lesson's second page) */
const TYPES = { '2:habitats-adaptations#anpassad-till-sin-plats-fotter': ['G2-036', 'G2-380'] };
/** a lesson that teaches a line and also visibly prepares for the subject's own line: both are shown (native review 2026-12-22) */
const ALSO = {
  '1:weather': ['NO.1-3.1.1'],
  '3:electric-circuit': ['TK.1-3.2.1', 'TK.1-3.1.2'],
  '3:bridge-types': ['TK.1-3.2.3'],
  '2:water-skills': ['IDH.1-3.1.4'],
};
const DF = path.resolve(arg('defs', path.join(REPO, 'frontend/content/units/defs/sv.json')));
const defs = JSON.parse(fs.readFileSync(DF, 'utf8'));
const points = new Map(J('frontend/content/teaching-graph/points.json').points.map((p) => [p.id, p]));
const cw = J('frontend/content/curricula/sv/crosswalk.json').points;
const lineNodes = new Set(J('frontend/content/curricula/sv/framework.json').nodes.map((n) => n.id));
const rowsOf = (point, rel) => ((cw[point] || {}).rows || []).filter((r) => r.rel === rel).map((r) => r.id);
const keyOf = (l) => l.id || l.point;
const planKey = (p) => (p.id ? p.point + '#' + p.id : p.point);
const gradeOf = (unit) => (/^sv-([123])-/.exec(unit) || [])[1];
const dropped = [], noTaught = [], listed = [];
// "6 lektioner på 4 veckor." → "{L} lektioner, cirka {W} veckor.": assemble.js fills the counted lessons and the measured
// weeks, so no number is typed by hand (a unit of one week keeps the words)
const lengthPhrase = (t) => t.replace(/(\d+) lektioner på (\d+) (vecka|veckor)/, (m, l, n) => '{L} lektioner, cirka ' + (n === '1' ? 'en vecka' : '{W} veckor')).replace(/(\d+) lektioner(?! på)/, '{L} lektioner');

function lessonOf(unit, p) {
  const l = { point: p.point }, key = planKey(p), P = points.get(p.point);
  if (p.id) l.id = key;
  if (!P) throw new Error('no teaching point ' + p.point);
  const types = TYPES[key] || p.types || [NEEDS[p.needs]];
  for (const t of types) if (!t || (!P.types.includes(t) && !(P.sharedTypes || []).includes(t))) throw new Error(key + ': type ' + (t || p.needs) + ' is not of this point');
  l.types = types.slice();
  Object.assign(l, OPT[key] || {});
  if (!('tool' in l)) l.tool = null;
  const taught = new Set(rowsOf(p.point, 'teaches')), want = String(p.line || '').split(' ').filter(Boolean);
  const keep = want.filter((x) => taught.has(x));
  for (const x of want) if (!taught.has(x)) dropped.push(key + ' ' + x);
  l.cites = { lgr22: keep.length ? keep : [...taught].filter((x) => lineNodes.has(x)).slice(0, 1) };
  if (!l.cites.lgr22.length) {
    // the point teaches no line of Lgr22: the lesson shows what it prepares for, or no line at all
    const prep = rowsOf(p.point, 'prepares').filter((x) => lineNodes.has(x));
    l.cites.prepares = prep.slice().sort((a, b) => want.includes(b) - want.includes(a)).slice(0, 2);
    noTaught.push(key + (l.cites.prepares.length ? ' prepares ' + l.cites.prepares.join(' ') : ' no line'));
  }
  if (ALSO[key]) {
    const prep = rowsOf(p.point, 'prepares').filter((x) => lineNodes.has(x));
    for (const x of ALSO[key]) if (!prep.includes(x)) throw new Error(key + ': ' + x + ' is no line the point prepares for');
    l.cites.prepares = ALSO[key].slice();
  }
  listed.push({ unit, key, title: p.title, types: l.types });
  return l;
}

const lists = Object.fromEntries(SUBJECTS.map((s) => [s, J('frontend/content/units/lists/sv-' + s + '-add.json')]));
const newUnits = SUBJECTS.flatMap((s) => lists[s].units.filter((u) => GRADES.has(u.grade)));
const adds = SUBJECTS.flatMap((s) => lists[s].add.filter((a) => GRADES.has(gradeOf(a.unit))));
const newIds = new Set(newUnits.map((u) => u.id));
const mine = new Set([...adds.map((a) => a.unit + '|' + planKey(a)), ...newUnits.flatMap((u) => u.points.map((p) => u.id + '|' + planKey(p)))]);
if (defs.units.some((u) => newIds.has(u.id)) && !has('replace') && !has('list')) throw new Error('the units exist: this script ran before (--replace)');
defs.units = defs.units.filter((u) => !newIds.has(u.id));
for (const u of defs.units) u.lessons = u.lessons.filter((l) => !mine.has(u.id + '|' + keyOf(l)));
const seen = new Map(defs.units.flatMap((u) => u.lessons.map((l) => [keyOf(l), u.id])));
const claim = (key, unit) => { if (seen.has(key)) throw new Error(key + ' is a lesson of ' + seen.get(key) + ' already'); seen.set(key, unit); };
const slugs = new Set(defs.units.map((u) => u.slug));

for (const a of adds) {
  const u = defs.units.find((x) => x.id === a.unit); if (!u) throw new Error('no live unit ' + a.unit);
  const l = lessonOf(a.unit, a); claim(keyOf(l), a.unit);
  const at = a.after == null ? -1 : u.lessons.findIndex((x) => keyOf(x) === a.after);
  if (a.after != null && at < 0) throw new Error(keyOf(l) + ': the lesson before it (' + a.after + ') is not in ' + a.unit);
  u.lessons.splice(at + 1, 0, l);
}
for (const s of SUBJECTS) {
  for (const x of lists[s].liveUnits || []) { if (!GRADES.has(gradeOf(x.unit))) continue; const u = defs.units.find((y) => y.id === x.unit); if (!u) throw new Error('no live unit ' + x.unit); u.metaDescription = lengthPhrase(x.metaDescription); }
  for (const lu of lists[s].units) {
    if (!GRADES.has(lu.grade)) continue;
    if (slugs.has(lu.slug)) throw new Error(lu.id + ': the address exists');
    slugs.add(lu.slug);
    const u = { id: lu.id, slug: lu.slug, status: 'live', grade: lu.grade, subject: lu.subject, title: lu.title, metaTitle: lu.metaTitle, metaDescription: lengthPhrase(lu.metaDescription), weeks: lu.weeks, lessons: [] };
    u.lessons = lu.points.map((p) => { const l = lessonOf(u.id, p); claim(keyOf(l), u.id); return l; });
    if (u.lessons.length < 4) throw new Error(u.id + ': fewer than four lessons');
    defs.units.push(u);
  }
  for (const [g, order] of Object.entries(lists[s].plans || {})) {
    if (!GRADES.has(g)) continue;
    const plan = defs.plans.find((p) => p.id === 'plan-' + g + '-' + s); if (!plan) throw new Error('no plan plan-' + g + '-' + s);
    for (const id of plan.units) if (!order.includes(id)) throw new Error('the list leaves ' + id + ' out of ' + plan.id);
    for (const id of order) if (!defs.units.some((u) => u.id === id)) throw new Error(plan.id + ' names ' + id + ', which is no unit');
    plan.units = order.slice();
  }
}
// no worksheet page twice in a child's year
for (const g of GRADES) {
  const users = new Map();
  for (const u of defs.units) if (u.grade === g) for (const l of u.lessons) for (const t of l.types || []) users.set(t, (users.get(t) || []).concat(keyOf(l)));
  for (const [t, us] of users) if (us.length > 1 && us.some((k) => listed.some((x) => x.key === k))) console.log('åk ' + g + ': type ' + t + ' in ' + us.length + ' lessons: ' + us.join(' · '));
}
if (dropped.length) console.log('lines the crosswalk does not hold as taught, left out (' + dropped.length + '): ' + dropped.join(' · '));
if (noTaught.length) console.log('lessons that teach no line of Lgr22 (' + noTaught.length + '): ' + noTaught.join(' · '));
if (has('list')) { console.log(JSON.stringify(listed, null, 1)); process.exit(0); }
fs.writeFileSync(DF, JSON.stringify(defs, null, 1) + '\n');
console.log(listed.length + ' lessons written, ' + newUnits.length + ' new units (åk ' + [...GRADES].join(', ') + ')');

#!/usr/bin/env node
/**
 * Daily Teaching System, French mathematics GS to CE2 (2026-12-22, batch fr-math-gaps): the lessons for the goals of the
 * 2024/2025 programmes that had none, placed in the live units, and two new CE2 units, in frontend/content/units/defs/fr.json.
 *
 *  - A lesson hands out only pages of its own teaching point. Where one page holds three steps, each a lesson of its own
 *    (the CP money unit, the CE2 solids), the lessons take one level each and no copy twice.
 *  - The CP money unit works with whole euros: the 2024 programme brings centimes in CE1, and the × sign too.
 *  - No address changes. Titles and descriptions follow what the units now hold; {L} and {W} are counted by assemble.js.
 *  - The order, the pages and the descriptions stand in place-ready-fr-math-gaps.options.js, the words of the lessons in
 *    scripts/units/notes/fr-math-gap*.js, the weeks in scripts/units/pacing.js (GRADE_SESSIONS, CALENDAR).
 *
 *   node scripts/units/year/place-ready-fr-math-gaps.js             writes; refuses a second run
 *   node scripts/units/year/place-ready-fr-math-gaps.js --replace   writes the same lessons again
 *   … --list                                                        the lessons and their pages, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(REPO, f), 'utf8'));
const DF = 'frontend/content/units/defs/fr.json';
const { ORDER, OUT, META, NEW, DAYS } = require('./place-ready-fr-math-gaps.options.js');
const points = new Map(J('frontend/content/teaching-graph/points.json').points.map((p) => [p.id, p]));
const crosswalk = J('frontend/content/curricula/fr/crosswalk-authored.json').points;
const GOALS = require('./place-ready-fr-math-gaps.goals.json');   // page → the goals of the programme it was made for
const { CALENDAR } = require('../pacing.js');
const keyOf = (l) => (typeof l === 'string' ? l : l.id || l.point);
const list = process.argv.includes('--list'), again = process.argv.includes('--replace');
const defs = J(DF), unit = new Map(defs.units.map((u) => [u.id, u]));
if (!list && !again && defs.units.some((u) => NEW[u.id])) throw new Error('this script ran before (--replace)');
const fresh = new Set(Object.values(ORDER).flat().filter((l) => typeof l === 'object').map(keyOf));

for (const [id, n] of Object.entries(NEW)) {
  if (unit.has(id)) continue;
  if (defs.units.some((u) => u.slug === n.slug)) throw new Error(id + ': the address exists');
  const { after, ...rest } = n, u = { id, slug: n.slug, status: 'live', grade: n.grade, subject: 'math', ...rest, weeks: 1, lessons: [] };
  defs.units.splice(defs.units.findIndex((x) => x.id === after) + 1, 0, u); unit.set(id, u);
}
for (const [id, order] of Object.entries(ORDER)) {
  const u = unit.get(id); if (!u) throw new Error('no unit ' + id);
  const old = new Map(u.lessons.map((l) => [keyOf(l), l])), out = new Set(OUT[id] || []);
  const named = new Set(order.map(keyOf)), rest = [...old.keys()].filter((k) => !named.has(k) && !out.has(k));
  if (rest.length && !order.includes('*')) throw new Error(id + ': the order loses ' + rest.join(', '));
  u.lessons = order.flatMap((l) => {
    if (l === '*') return rest.map((k) => old.get(k));
    if (typeof l === 'string') { if (!old.has(l)) throw new Error(id + ': no lesson ' + l); return [old.get(l)]; }
    const P = points.get(l.point); if (!P) throw new Error('no teaching point ' + l.point);
    for (const t of l.types) if (!P.types.includes(t) && !(P.sharedTypes || []).includes(t)) throw new Error(keyOf(l) + ': type ' + t + ' is not of this point');
    // the lesson shows the goals its own page was made for, where the point's registry row names them
    const goals = l.types.flatMap((t) => GOALS[t] || []), rows = ((crosswalk[l.point] || {}).rows || []).map((r) => r.id), own = goals.filter((g) => rows.includes(g));
    return [{ ...l, ...(own.length ? { standards: own } : {}) }];
  });
}
for (const [id, days] of Object.entries(DAYS || {})) for (const [k, n] of Object.entries(days)) { const l = unit.get(id).lessons.find((x) => keyOf(x) === k); if (!l) throw new Error(id + ': no lesson ' + k); l.planDays = n; }
for (const [id, m] of Object.entries(META)) { if (!unit.has(id)) throw new Error('no unit ' + id); Object.assign(unit.get(id), m); }
const seen = new Map(); for (const u of defs.units) for (const l of u.lessons) { const k = keyOf(l); if (seen.has(k)) throw new Error(k + ' stands in ' + seen.get(k) + ' and ' + u.id); seen.set(k, u.id); }
// the plans name their units in the order of their first week
for (const p of defs.plans.filter((x) => /^plan-[k123]-math$/.test(x.id))) {
  for (const [id, n] of Object.entries(NEW)) if (n.grade === p.grade && !p.units.includes(id)) p.units.push(id);
  if (p.units.every((id) => CALENDAR[id])) p.units.sort((a, b) => CALENDAR[a][0] - CALENDAR[b][0] || CALENDAR[a][1] - CALENDAR[b][1]);
}
if (list) { for (const id of Object.keys(ORDER)) for (const l of unit.get(id).lessons) if (fresh.has(keyOf(l))) console.log(id + ' | ' + keyOf(l) + ' | ' + l.types.join(',') + ' | ' + (l.tool || '-') + ' | ' + (l.standards || []).join(' ')); process.exit(0); }
fs.writeFileSync(path.join(REPO, DF), JSON.stringify(defs, null, 1) + '\n');
console.log(fresh.size + ' lessons in ' + Object.keys(ORDER).length + ' units written, ' + Object.keys(NEW).length + ' units new');

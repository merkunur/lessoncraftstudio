#!/usr/bin/env node
/**
 * Daily Teaching System, Swedish förskoleklass (2026-12-22, batch sv-units-k): the whole year, from the five lists
 * frontend/content/units/lists/sv-{literacy-k,math-k,thinking,science-k,social-k}.json into frontend/content/units/defs/sv.json:
 * 10 units of svenska, 5 of matematik, 1 of thinking (grade K only), 4 of NO and 3 of SO, the lessons added to the six live
 * NO/SO units, the two live lessons that change their page, and the year plans in the order of the lists.
 *
 *  - A lesson hands out only pages of its own point; `needs` names the new type that was made for it (NEEDS below).
 *  - An added lesson stands after the lesson the list names; no live lesson leaves its unit and no address changes.
 *  - NO and SO show the Lgr22 lines of the lesson (`line` of the list), and only those the Swedish crosswalk holds as
 *    taught by that point; a line the crosswalk does not hold is left out and printed.
 *  - The words of a lesson (title, objective, note, routine) are in scripts/units/notes/sv-*-fk*.js, never here.
 *
 *   node scripts/units/year/place-ready-sv-units-k.js                       writes; refuses a second run
 *   node scripts/units/year/place-ready-sv-units-k.js --replace             takes out what it wrote and writes it again
 *   … --subjects=literacy,math,thinking                                     only these subjects (default: all five)
 *   … --list                                                                the lessons, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const file = (f) => path.join(REPO, f);
const J = (f) => JSON.parse(fs.readFileSync(file(f), 'utf8'));
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const LISTS = { literacy: 'literacy-k', math: 'math-k', thinking: 'thinking', science: 'science-k', social: 'social-k' };
const NEEDS = { 'sv-literacy-1': 'K-081', 'sv-literacy-2': 'K-082', 'sv-literacy-3': 'K-083', 'sv-literacy-4': 'K-084', 'sv-literacy-5': 'K-085', 'sv-literacy-6': 'K-086',
  'sv-math-1': 'K-087', 'sv-math-2': 'K-088', 'sv-science-1': 'K-097', 'sv-science-2': 'K-098', 'sv-science-3': 'K-099', 'sv-science-4': 'K-100', 'sv-science-5': 'K-101', 'sv-science-6': 'K-102',
  'sv-social-1': 'K-103', 'sv-social-2': 'K-104', 'sv-social-3': 'K-105' };
/** what a lesson needs beside its types: a tool or activity that fits it (null: none), its level, its own page labels */
const OPT = require('./place-ready-sv-units-k.options.js');
const subjects = arg('subjects', Object.keys(LISTS).join(',')).split(',');
const DF = 'frontend/content/units/defs/sv.json';
const defs = J(DF);
const points = new Map(J('frontend/content/teaching-graph/points.json').points.map((p) => [p.id, p]));
const cw = J('frontend/content/curricula/sv/crosswalk.json').points;
const taught = (point) => new Set(((cw[point] || {}).rows || []).filter((r) => r.rel === 'teaches').map((r) => r.id));
const keyOf = (l) => l.id || l.point;
const dropped = [], listed = [];
const lessonOf = (unit, subject, p) => {
  const l = { point: p.point };
  if (p.id) l.id = p.point + '#' + p.id;
  const key = keyOf(l), types = p.types || [NEEDS[p.needs]], P = points.get(p.point);
  if (!P) throw new Error('no teaching point ' + p.point);
  for (const t of types) if (!t || (!P.types.includes(t) && !(P.sharedTypes || []).includes(t))) throw new Error(key + ': type ' + t + ' is not of this point');
  l.types = types.slice();
  Object.assign(l, OPT.lessons[key] || {});
  if (subject === 'science' || subject === 'social') {
    if (!('tool' in l)) l.tool = null;
    const have = taught(p.point), want = (OPT.lines[key] || p.line).split(' ').filter(Boolean), keep = want.filter((x) => have.has(x));
    for (const x of want) if (!have.has(x)) dropped.push(key + ' ' + x);
    l.cites = { lgr22: keep };
  }
  listed.push({ unit, key, title: p.title, types: l.types });
  return l;
};
const newIds = new Set();
const lists = Object.fromEntries(subjects.map((s) => [s, J('frontend/content/units/lists/sv-' + LISTS[s] + '.json')]));
for (const s of subjects) for (const u of lists[s].units) if (u.grade === 'K') newIds.add(u.id);
const addKeys = new Map();   // unit id → the keys this script adds to a live unit
for (const s of subjects) for (const a of lists[s].add || []) { const k = a.id ? a.point + '#' + a.id : a.point; addKeys.set(a.unit, (addKeys.get(a.unit) || new Set()).add(k)); }
const there = defs.units.some((u) => newIds.has(u.id));
if (there && !process.argv.includes('--replace') && !process.argv.includes('--list')) throw new Error('the units exist: this script ran before (--replace)');
defs.units = defs.units.filter((u) => !newIds.has(u.id));
// a lesson of the list that stands in another unit (OPT.moves, the native review's order of the school year): written there as an addition
for (const m of OPT.moves) addKeys.set(m.to, (addKeys.get(m.to) || new Set()).add(m.key));
for (const u of defs.units) if (addKeys.has(u.id)) u.lessons = u.lessons.filter((l) => !addKeys.get(u.id).has(keyOf(l)));
const seen = new Map(defs.units.flatMap((u) => u.lessons.map((l) => [keyOf(l), u.id])));
const claim = (key, unit) => { if (seen.has(key)) throw new Error(key + ' is a lesson of ' + seen.get(key) + ' already'); seen.set(key, unit); };
for (const s of subjects) {
  const L = lists[s];
  for (const a of L.add || []) {
    const u = defs.units.find((x) => x.id === a.unit); if (!u) throw new Error('no live unit ' + a.unit);
    const l = lessonOf(a.unit, s, a); claim(keyOf(l), a.unit);
    const at = a.after == null ? -1 : u.lessons.findIndex((x) => keyOf(x) === a.after);
    if (a.after != null && at < 0) throw new Error(keyOf(l) + ': the lesson before it (' + a.after + ') is not in ' + a.unit);
    u.lessons.splice(at + 1, 0, l);
  }
  for (const x of L.liveLessons || []) {
    const u = defs.units.find((y) => y.id === x.unit), l = u.lessons.find((y) => keyOf(y) === x.point);
    l.types = x.types.slice(); if (OPT.lessons[x.point]) Object.assign(l, OPT.lessons[x.point]);
  }
  for (const x of L.liveUnits || []) { const u = defs.units.find((y) => y.id === x.unit); u.metaDescription = (OPT.units[u.id] || {}).metaDescription || x.metaDescription; }
  for (const lu of L.units) {
    if (lu.grade !== 'K') continue;
    const u = { id: lu.id, slug: lu.slug, status: 'live', grade: 'K', subject: lu.subject, title: lu.title, metaTitle: lu.metaTitle, metaDescription: lu.metaDescription, weeks: lu.weeks, ...(OPT.units[lu.id] || {}) };
    if (defs.units.some((x) => x.slug === u.slug)) throw new Error(u.id + ': the address exists');
    u.lessons = lu.points.map((p) => { const l = lessonOf(u.id, s, p); claim(keyOf(l), u.id); return l; });
    // new units stand beside the live units of their grade and subject, in the order of the plan
    defs.units.push(u);
  }
  const plan = defs.plans.find((p) => p.id === 'plan-k-' + s);
  if (plan && L.plans && L.plans.K) plan.units = L.plans.K.slice();
}
for (const [id, o] of Object.entries(OPT.units)) { const u = defs.units.find((x) => x.id === id); if (u && subjects.includes(u.subject) && o.metaDescription) u.metaDescription = o.metaDescription; }
for (const m of OPT.moves) {
  const from = defs.units.find((u) => u.id === m.from), to = defs.units.find((u) => u.id === m.to), i = from ? from.lessons.findIndex((l) => keyOf(l) === m.key) : -1;
  if (i < 0 && !subjects.includes(m.subject)) continue;
  if (!to || i < 0) throw new Error(m.key + ' is not in ' + m.from);
  const [l] = from.lessons.splice(i, 1);
  to.lessons.splice(m.after == null ? 0 : to.lessons.findIndex((x) => keyOf(x) === m.after) + 1, 0, l);
}
// no worksheet page twice in a child's year: a type stands in one lesson, or the lessons share it by level or by copy
const users = new Map();
for (const u of defs.units) if (u.grade === 'K') for (const l of u.lessons) for (const t of l.types || []) users.set(t, (users.get(t) || []).concat([[keyOf(l), l]]));
for (const [t, us] of users) if (us.length > 1) console.log('type ' + t + ' in ' + us.length + ' lessons: ' + us.map((x) => x[0]).join(' · '));
if (dropped.length) console.log('lines the crosswalk does not hold as taught, left out (' + dropped.length + '): ' + dropped.join(' · '));
if (process.argv.includes('--list')) { console.log(JSON.stringify(listed, null, 1)); process.exit(0); }
fs.writeFileSync(file(DF), JSON.stringify(defs, null, 1) + '\n');
console.log(listed.length + ' lessons written (' + subjects.join(', ') + ')');

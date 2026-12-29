#!/usr/bin/env node
/**
 * Daily Teaching System (2026-12-28, every language; made from the Finnish one): puts the units of ONE batch from frontend/content/units/lists/<loc>-*.json into defs/<loc>.json.
 * One program for every batch of --loc=; what a batch decides stands in place-ready-<loc>-<batch>.options.js beside it:
 *   lists   the list files (without .json); grade: only the units of this school year are taken
 *   only    [unit ids]: this batch places just these units of the lists (2026-12-29); the others belong to another batch or have no notes yet. A plan may
 *           then name units another batch has placed
 *   before  <unit id>: the batch's units stand in front of this one (2026-12-29); while a class has no plan of the year, the hub shows its units in this order
 *   UNITS   { <unit id>: { title, metaTitle, metaDescription, slug, endDays, order } }   words that differ from the list ({L} lessons, {W} weeks: counted)
 *   PLANS   the year plans, `units` in teaching order, `free` = the weeks of a planned school year that hold no unit (pacing.js)
 *   OPT     { <lesson key: the id's part after #, or the point>: { types, core, noEasy, noHard, prefer, avoid, tool, activity, planDays, titles, standards … } }
 *
 *  - A lesson hands out only pages of its own teaching point (types or sharedTypes of points.json).
 *  - Every lesson says its class hours (planDays 1 or 2), every unit how many hours its end takes (endDays 2).
 *  - A tool or an activity stands in a lesson only where OPT names it (else null).
 *
 *   node scripts/units/year/place-ready-units.js --loc=<loc> --batch=math-1             writes; refuses a second run
 *   … --replace   takes out what the batch wrote and writes it again     … --list   shows, writes nothing
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(REPO, f), 'utf8'));
const has = (k) => process.argv.includes('--' + k);
const loc = (process.argv.find((a) => a.startsWith('--loc=')) || '').slice(6);
if (!/^[a-z]{2}$/.test(loc)) throw new Error('--loc=<language>');
const batch = (process.argv.find((a) => a.startsWith('--batch=')) || '').slice(8);
if (!batch) throw new Error('--batch=<name> (place-ready-<loc>-<name>.options.js)');
const { lists, grade, only, before, UNITS = {}, PLANS = [], OPT = {} } = require('./place-ready-' + loc + '-' + batch + '.options.js');
const { pagesOf } = require(path.join(REPO, 'scripts', 'units', 'catalog.js'));
const DF = 'frontend/content/units/defs/' + loc + '.json';
const points = new Map(J('frontend/content/teaching-graph/points.json').points.map((p) => [p.id, p]));
const pages = pagesOf(loc);
const all = (t) => ['core', 'easy', 'hard'].flatMap((r) => (pages.get(t) || { core: [], easy: [], hard: [] })[r].map((x) => x.slug));

const keyOf = (p) => p.id || p.point;
const lessonOf = (p) => {
  const key = p.point + (p.id ? '#' + p.id : ''), l = { point: p.point, ...(p.id ? { id: key } : {}) }, P = points.get(p.point), o = OPT[keyOf(p)] || {};
  if (!P) throw new Error('no teaching point ' + p.point);
  l.types = (o.types || p.types || []).slice();
  if (!l.types.length) throw new Error(key + ': no worksheet type');
  for (const t of l.types) if (!P.types.includes(t) && !(P.sharedTypes || []).includes(t)) throw new Error(key + ': type ' + t + ' is not of this point');
  // a page is named whole, or by the end of its address ("g1116-4")
  const full = (x) => { const s = l.types.flatMap(all), y = s.includes(x) ? x : s.filter((z) => z.endsWith('-' + x))[0]; if (!y) throw new Error(key + ': ' + x + ' is not a page of the lesson'); return y; };
  Object.assign(l, { tool: null, activity: null, planDays: 1 }, o, { types: l.types });
  for (const k of ['prefer', 'avoid']) if (o[k]) l[k] = o[k].map(full);
  return l;
};
const defs = J(DF), listed = lists.flatMap((f) => J('frontend/content/units/lists/' + f + '.json').units).filter((u) => String(u.grade) === String(grade) && (!only || only.includes(u.id)));
for (const id of only || []) if (!listed.some((u) => u.id === id)) throw new Error('only: ' + id + ' is not in the lists');
const newIds = new Set(listed.map((u) => u.id)), keys = new Set(listed.flatMap((u) => u.points.map(keyOf)));
for (const k of Object.keys(OPT)) if (!keys.has(k)) throw new Error('options for a lesson the list does not hold: ' + k);
for (const k of Object.keys(UNITS)) if (!newIds.has(k)) throw new Error('words for a unit the list does not hold: ' + k);
if (defs.units.some((u) => newIds.has(u.id)) && !has('replace') && !has('list')) throw new Error('the units exist: this script ran before (--replace)');
defs.units = defs.units.filter((u) => !newIds.has(u.id));
defs.plans = defs.plans.filter((p) => !PLANS.some((q) => q.id === p.id));
const seen = new Set(defs.units.flatMap((u) => u.lessons.map((l) => l.id || l.point))), slugs = new Set(defs.units.map((u) => u.slug));
const rank = new Map(PLANS.flatMap((p) => p.units).map((id, i) => [id, i]));
for (const p of PLANS) for (const id of p.units) if (!newIds.has(id) && !(only && defs.units.some((u) => u.id === id))) throw new Error(p.id + ': ' + id + ' is not in the lists');
const made = listed.map((lu) => {
  const m = UNITS[lu.id] || {};
  const u = { id: lu.id, slug: m.slug || lu.slug, status: 'live', grade: String(lu.grade), subject: lu.subject, title: m.title || lu.title, metaTitle: m.metaTitle || lu.metaTitle, metaDescription: m.metaDescription || lu.metaDescription, endDays: m.endDays || 2, lessons: lu.points.map(lessonOf) };
  if (slugs.has(u.slug)) throw new Error(u.id + ': the address exists'); slugs.add(u.slug);
  // order: [lesson keys] teaching order inside the unit, where it differs from the list
  if (m.order) { const k = (l) => (l.id ? l.id.split('#')[1] : l.point), at = (l) => m.order.indexOf(k(l)); if (m.order.length !== u.lessons.length || u.lessons.some((l) => at(l) < 0)) throw new Error(u.id + ': order does not name every lesson once'); u.lessons.sort((x, y) => at(x) - at(y)); }
  for (const l of u.lessons) { const k = l.id || l.point; if (seen.has(k)) throw new Error(k + ' is a lesson already'); seen.add(k); }
  return u;
}).sort((a, b) => (rank.has(a.id) ? rank.get(a.id) : 999) - (rank.has(b.id) ? rank.get(b.id) : 999));
if (has('list')) { for (const u of made) for (const l of u.lessons) console.log(u.id + ' | ' + (l.id || l.point) + ' | ' + l.types.join(',') + ' | ' + l.planDays + ' | ' + (l.tool || '-') + ' | ' + (l.activity || '-')); process.exit(0); }
// the units stand by school year, inside it by subject as the batches came
const YEARS = ['P', 'K', '1', '2', '3'], at = defs.units.reduce((n, u, i) => (YEARS.indexOf(u.grade) <= YEARS.indexOf(String(grade)) ? i + 1 : n), 0), bf = before ? defs.units.findIndex((u) => u.id === before) : -1;
if (before && bf < 0) throw new Error('before: ' + before + ' is not placed');
defs.units.splice(before ? bf : at, 0, ...made);
const pt = defs.plans.reduce((n, p, i) => (YEARS.indexOf(p.grade) <= YEARS.indexOf(String(grade)) ? i + 1 : n), 0);
defs.plans.splice(pt, 0, ...PLANS);
fs.writeFileSync(path.join(REPO, DF), JSON.stringify(defs, null, 1) + '\n');
console.log(made.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + made.length + ' units, ' + PLANS.length + ' plan(s) written');

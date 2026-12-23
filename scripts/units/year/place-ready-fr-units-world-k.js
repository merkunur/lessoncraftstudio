#!/usr/bin/env node
/**
 * Daily Teaching System, French grande section, explorer le monde and vivre ensemble (2026-12-22, batch fr-units-world-k): the 21
 * units and the two year plans of frontend/content/units/lists/fr-science-k.json and fr-social-k.json into defs/fr.json.
 *
 *  - A lesson hands out only pages of its own teaching point (types or sharedTypes of points.json); `needs` of the list
 *    names the new type that was made for it (NEEDS below).
 *  - The order of the units is the calendar's (scripts/units/pacing.js), not the list's: my body first (September, before the leaves
 *    fall), sowing after the spring holidays, « dire non » before the last unit on the Earth.
 *  - The programme lines come first in the crosswalk (crosswalk rows of this batch): place them before this script.
 *  - No live unit is touched. The words of a lesson are in scripts/units/notes/fr-science-k*.js and fr-social-k*.js.
 *
 *   node scripts/units/year/place-ready-fr-units-world-k.js             writes; refuses a second run
 *   node scripts/units/year/place-ready-fr-units-world-k.js --replace   takes out what it wrote and writes it again
 *   … --list                                                            the lessons and their pages, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(REPO, f), 'utf8'));
const { pagesOf } = require(path.join(REPO, 'scripts', 'units', 'catalog.js'));
const { CALENDAR } = require(path.join(REPO, 'scripts', 'units', 'pacing.js'));
const DF = 'frontend/content/units/defs/fr.json';
const LISTS = { science: J('frontend/content/units/lists/fr-science-k.json'), social: J('frontend/content/units/lists/fr-social-k.json') };
const points = new Map(J('frontend/content/teaching-graph/points.json').points.map((p) => [p.id, p]));
const pages = pagesOf('fr');
const all = (t) => ['core', 'easy', 'hard'].flatMap((r) => (pages.get(t) || { core: [], easy: [], hard: [] })[r].map((x) => x.slug));
const number = (codes, name) => Object.fromEntries(codes.split(' ').map((t, i) => [name + '-' + (i + 1), t]));
/** fr-science-1 … 11 and fr-social-1 … 13 of the lists, in the order the types were made */
const NEEDS = { ...number('K-001 K-003 K-026 K-297 K-041 K-045 K-051 K-054 K-055 K-056 K-071', 'fr-science'), ...number('K-072 K-073 K-074 K-089 K-090 K-091 K-092 K-093 K-138 K-095 K-103 K-292 K-293', 'fr-social') };
const CW = J('frontend/content/curricula/fr/crosswalk.json').points;
/** the lines of the programme a lesson shows: those of the grande section (from 5 years on), taught before prepared, three at most;
 *  a lesson whose point has none shows what the crosswalk gives it */
const linesOf = (point) => ((CW[point] || {}).rows || []).filter((r) => String(r.grade) === 'K' && ['teaches', 'prepares'].includes(r.rel)).sort((a, b) => (a.rel === 'teaches' ? 0 : 1) - (b.rel === 'teaches' ? 0 : 1)).slice(0, 3).map((r) => r.id);
const OPT = require('./place-ready-fr-units-world-k.options.js');
const META = require('./place-ready-fr-units-world-k.meta.js');

const lessonOf = (p) => {
  const key = p.point + '#' + p.id, l = { point: p.point, id: key }, P = points.get(p.point), o = OPT[p.id] || {};
  if (!P) throw new Error('no teaching point ' + p.point);
  if (p.needs && !NEEDS[p.needs]) throw new Error(key + ': no type for ' + p.needs);
  l.types = (o.types || (p.types && p.types.length ? p.types : [NEEDS[p.needs]])).slice();
  for (const t of l.types) if (!P.types.includes(t) && !(P.sharedTypes || []).includes(t)) throw new Error(key + ': type ' + t + ' is not of this point');
  // a page is named whole, or by its number alone (« k379-2 »): the page whose address ends in it
  const full = (x) => { const s = l.types.flatMap(all), y = s.includes(x) ? x : s.filter((z) => z.endsWith('-' + x))[0]; if (!y) throw new Error(key + ': ' + x + ' is not a page of the lesson'); return y; };
  Object.assign(l, { tool: null, activity: null }, o, { types: l.types });
  const lines = o.standards || linesOf(p.point);
  if (lines.length) l.standards = lines;
  for (const k of ['prefer', 'avoid']) if (o[k]) l[k] = o[k].map(full);
  return l;
};
const defs = J(DF), units = Object.values(LISTS).flatMap((L) => L.units), newIds = new Set(units.map((u) => u.id));
const ids = new Set(units.flatMap((u) => u.points.map((p) => p.id)));
for (const k of Object.keys(OPT)) if (!ids.has(k)) throw new Error('options for a lesson the list does not hold: ' + k);
if (defs.units.some((u) => newIds.has(u.id)) && !process.argv.includes('--replace') && !process.argv.includes('--list')) throw new Error('the units exist: this script ran before (--replace)');
defs.units = defs.units.filter((u) => !newIds.has(u.id));
defs.plans = defs.plans.filter((p) => !META.PLANS.some((q) => q.id === p.id));
const seen = new Set(defs.units.flatMap((u) => u.lessons.map((l) => l.id || l.point)));
const made = [];
for (const [subject, L] of Object.entries(LISTS)) for (const lu of L.units) {
  if (!CALENDAR[lu.id]) throw new Error(lu.id + ' has no weeks in the calendar of pacing.js');
  const m = META.UNITS[lu.id] || {};
  const u = { id: lu.id, slug: m.slug || lu.slug, status: 'live', grade: 'K', subject, title: m.title || lu.title, metaTitle: m.metaTitle || lu.metaTitle, metaDescription: m.metaDescription.replace('{S}', String(2 * lu.points.length)), lessons: lu.points.map(lessonOf) };
  if (defs.units.concat(made).some((x) => x.slug === u.slug)) throw new Error(u.id + ': the address exists');
  for (const l of u.lessons) { if (seen.has(l.id)) throw new Error(l.id + ' is a lesson already'); seen.add(l.id); }
  made.push(u);
}
const order = (s) => made.filter((u) => u.subject === s).sort((a, b) => CALENDAR[a.id][0] - CALENDAR[b.id][0] || CALENDAR[a.id][1] - CALENDAR[b.id][1]).map((u) => u.id);
const placed = ['science', 'social'].flatMap(order).map((id) => made.find((u) => u.id === id));
if (process.argv.includes('--list')) { for (const u of placed) for (const l of u.lessons) console.log(u.id.slice(8) + ' | ' + l.id + ' | ' + l.types.join(',') + ' | ' + (l.tool || '-') + ' | ' + (l.prefer || []).slice(0, 2).join(' ')); process.exit(0); }
// after the last grande section unit that is there (français and maths of the same year stay first)
const at = defs.units.reduce((n, u, i) => (u.grade === 'K' ? i + 1 : n), 0);
defs.units.splice(at, 0, ...placed);
const pt = defs.plans.reduce((n, p, i) => (p.grade === 'K' ? i + 1 : n), 0);
defs.plans.splice(pt, 0, ...META.PLANS.map((p) => ({ ...p, grade: 'K', units: order(p.subject) })));
fs.writeFileSync(path.join(REPO, DF), JSON.stringify(defs, null, 1) + '\n');
console.log(placed.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + placed.length + ' units written');

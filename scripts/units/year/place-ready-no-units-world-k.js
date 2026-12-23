#!/usr/bin/env node
/**
 * Daily Teaching System, the last year of the Norwegian barnehage (rammeplanen), nature and society (2026-12-23, batch
 * no-units-world-k): the 16 units and the two year plans of frontend/content/units/lists/no-science-k.json and no-social-k.json into defs/no.json.
 *
 *  - A lesson hands out only pages of its own teaching point (types or sharedTypes of points.json).
 *  - The order of the units is the calendar's (scripts/units/pacing.js): units with the same weeks run side by side. A lesson is one
 *    samling with all and one stretch with a small group.
 *  - The two Sami lessons (sami-national-day, sami-everyday-life) wait for a Sami reader (`held` in the list): they are not placed.
 *  - No live unit is touched. The words of a lesson are in scripts/units/notes/no-science-k*.js and no-social-k*.js.
 *
 *   node scripts/units/year/place-ready-no-units-world-k.js             writes; refuses a second run
 *   node scripts/units/year/place-ready-no-units-world-k.js --replace   takes out what it wrote and writes it again
 *   … --list                                                            the lessons and their pages, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(REPO, f), 'utf8'));
const { pagesOf } = require(path.join(REPO, 'scripts', 'units', 'catalog.js'));
const { CALENDAR } = require(path.join(REPO, 'scripts', 'units', 'pacing.js'));
const DF = 'frontend/content/units/defs/no.json';
const LISTS = { science: J('frontend/content/units/lists/no-science-k.json'), social: J('frontend/content/units/lists/no-social-k.json') };
const points = new Map(J('frontend/content/teaching-graph/points.json').points.map((p) => [p.id, p]));
const pages = pagesOf('no');
const all = (t) => ['core', 'easy', 'hard'].flatMap((r) => (pages.get(t) || { core: [], easy: [], hard: [] })[r].map((x) => x.slug));
const OPT = require('./place-ready-no-units-world-k.options.js');
const META = require('./place-ready-no-units-world-k.meta.js');

const lessonOf = (p) => {
  const key = p.point + (p.id ? '#' + p.id : ''), l = { point: p.point, ...(p.id ? { id: key } : {}) }, P = points.get(p.point), o = OPT[p.id || p.point] || {};
  if (!P) throw new Error('no teaching point ' + p.point);
  l.types = (o.types || p.types).slice();
  for (const t of l.types) if (!P.types.includes(t) && !(P.sharedTypes || []).includes(t)) throw new Error(key + ': type ' + t + ' is not of this point');
  // a page is named whole, or by its number alone (« k379-2 »): the page whose address ends in it
  const full = (x) => { const s = l.types.flatMap(all), y = s.includes(x) ? x : s.filter((z) => z.endsWith('-' + x))[0]; if (!y) throw new Error(key + ': ' + x + ' is not a page of the lesson'); return y; };
  Object.assign(l, { tool: null, activity: null }, o, { types: l.types });
  for (const k of ['prefer', 'avoid']) if (o[k]) l[k] = o[k].map(full);
  return l;
};
const defs = J(DF), units = Object.values(LISTS).flatMap((L) => L.units), newIds = new Set(units.map((u) => u.id));
const ids = new Set(units.flatMap((u) => u.points.map((p) => p.id || p.point)));
for (const k of Object.keys(OPT)) if (!ids.has(k)) throw new Error('options for a lesson the list does not hold: ' + k);
if (defs.units.some((u) => newIds.has(u.id)) && !process.argv.includes('--replace') && !process.argv.includes('--list')) throw new Error('the units exist: this script ran before (--replace)');
defs.units = defs.units.filter((u) => !newIds.has(u.id));
defs.plans = defs.plans.filter((p) => !META.PLANS.some((q) => q.id === p.id));
const seen = new Set(defs.units.flatMap((u) => u.lessons.map((l) => l.id || l.point)));
const made = [];
for (const [subject, L] of Object.entries(LISTS)) for (const lu of L.units) {
  if (!CALENDAR[lu.id]) throw new Error(lu.id + ' has no weeks in the calendar of pacing.js');
  const m = META.UNITS[lu.id] || {};
  const u = { id: lu.id, slug: m.slug || lu.slug, status: 'live', grade: 'K', subject, title: m.title || lu.title, metaTitle: m.metaTitle || lu.metaTitle, metaDescription: m.metaDescription || lu.metaDescription, lessons: lu.points.map(lessonOf) };
  if (defs.units.concat(made).some((x) => x.slug === u.slug)) throw new Error(u.id + ': the address exists');
  for (const l of u.lessons) { const k = l.id || l.point; if (seen.has(k)) throw new Error(k + ' is a lesson already'); seen.add(k); }
  made.push(u);
}
const order = (s) => made.filter((u) => u.subject === s).sort((a, b) => CALENDAR[a.id][0] - CALENDAR[b.id][0] || CALENDAR[a.id][1] - CALENDAR[b.id][1]).map((u) => u.id);
const placed = ['science', 'social'].flatMap(order).map((id) => made.find((u) => u.id === id));
if (process.argv.includes('--list')) { for (const u of placed) for (const l of u.lessons) console.log(u.id.slice(4) + ' | ' + (l.id || l.point) + ' | ' + l.types.join(',') + ' | ' + (l.tool || '-') + ' | ' + (l.prefer || []).slice(0, 2).join(' ')); process.exit(0); }
// after the last barnehage unit that is there (language and mathematics stay first)
const at = defs.units.reduce((n, u, i) => (u.grade === 'K' ? i + 1 : n), 0);
defs.units.splice(at, 0, ...placed);
const pt = defs.plans.reduce((n, p, i) => (p.grade === 'K' ? i + 1 : n), 0);
defs.plans.splice(pt, 0, ...META.PLANS.map((p) => ({ ...p, grade: 'K', units: order(p.subject) })));
fs.writeFileSync(path.join(REPO, DF), JSON.stringify(defs, null, 1) + '\n');
console.log(placed.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + placed.length + ' units written');

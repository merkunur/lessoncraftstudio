#!/usr/bin/env node
/**
 * Daily Teaching System, Norwegian 1. trinn, norsk (2026-12-22, batch no-units-1): the 14 units and the year plan of
 * frontend/content/units/lists/no-literacy-1.json into frontend/content/units/defs/no.json.
 *
 *  - A lesson hands out only pages of its own teaching point (types or sharedTypes of points.json); `needs` of the list
 *    names the new type that was made for it (NEEDS below).
 *  - A lesson with one of the new types gives copy 1 to everyone, copy 6 as the easier and 11 as the harder page, copy 2 as the
 *    check-up and copy 3 on the screen. The older types: place-ready-no-units-1.options.js, page by page.
 *  - No live unit is touched. The words of a lesson (title, objective, routine, note) are in scripts/units/notes/no-literacy-1*.js.
 *
 *   node scripts/units/year/place-ready-no-units-1.js             writes; refuses a second run
 *   node scripts/units/year/place-ready-no-units-1.js --replace   takes out what it wrote and writes it again
 *   ... --list                                                    the lessons and their pages, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(REPO, f), 'utf8'));
const { pagesOf } = require(path.join(REPO, 'scripts', 'units', 'catalog.js'));
const DF = 'frontend/content/units/defs/no.json';
const LIST = J('frontend/content/units/lists/no-literacy-1.json');
const points = new Map(J('frontend/content/teaching-graph/points.json').points.map((p) => [p.id, p]));
const pages = pagesOf('no');
const all = (t) => ['core', 'easy', 'hard'].flatMap((r) => (pages.get(t) || { core: [], easy: [], hard: [] })[r].map((x) => x.slug));
/** the number of a copy in its address (the first copy carries none): level 2 is 1-5, level 1 is 6-10, level 3 is 11-15 */
const numberOf = (slug) => Number((slug.match(/-(?:k|g1|g2)\d{3}-(\d+)(?=-|$)/) || [0, 1])[1]);

/** no-literacy-4 to 7 of the list, in the order the types were made */
const NEEDS = { 'no-literacy-4': 'G1-803', 'no-literacy-5': 'G1-804', 'no-literacy-6': 'G1-805', 'no-literacy-7': 'G1-806' };
const NEW_ORDER = [1, 6, 11, 2, 3];
const OPT = require('./place-ready-no-units-1.options.js');

const lessonOf = (p) => {
  const key = p.id ? p.point + '#' + p.id : p.point, l = Object.assign({ point: p.point }, p.id ? { id: key } : {}), P = points.get(p.point), o = OPT[p.id || p.point] || {};
  if (!P) throw new Error('no teaching point ' + p.point);
  if (p.needs && !NEEDS[p.needs]) throw new Error(key + ': no type for ' + p.needs);
  const listed = Array.isArray(p.types) ? p.types : String(p.types || '').split(',').filter(Boolean);
  l.types = (listed.length ? listed : [NEEDS[p.needs]]).slice();
  for (const t of l.types) if (!P.types.includes(t) && !(P.sharedTypes || []).includes(t)) throw new Error(key + ': type ' + t + ' is not of this point');
  const newPages = (t) => {
    const own = all(t).sort((a, b) => numberOf(a) - numberOf(b));
    if (own.length !== 15 || new Set(own.map(numberOf)).size !== 15) throw new Error(key + ': ' + own.length + ' pages of ' + t + ' and none named');
    return NEW_ORDER.map((n) => own.find((x) => numberOf(x) === n));
  };
  if (!o.prefer && l.types.length > 1) throw new Error(key + ': two types and no pages named');
  // a type named in `prefer` stands for the pages of a new type in their own order
  const prefer = (o.prefer || l.types).flatMap((x) => (l.types.includes(x) ? newPages(x) : [x]));
  for (const k of ['prefer', 'avoid']) for (const x of (k === 'prefer' ? prefer : o[k]) || []) if (!l.types.some((t) => all(t).includes(x))) throw new Error(key + ': ' + x + ' (' + k + ') is not a page of the lesson');
  return Object.assign(l, { tool: null, activity: null }, o, { types: l.types, prefer });
};

const ids = new Set(LIST.units.flatMap((u) => u.points.map((p) => p.id || p.point)));
for (const k of Object.keys(OPT)) if (!ids.has(k)) throw new Error('options for a lesson the list does not hold: ' + k);
const defs = J(DF), newIds = new Set(LIST.units.map((u) => u.id)), PLAN = 'plan-1-literacy';
if (defs.units.some((u) => newIds.has(u.id)) && !process.argv.includes('--replace') && !process.argv.includes('--list')) throw new Error('the units exist: this script ran before (--replace)');
defs.units = defs.units.filter((u) => !newIds.has(u.id));
defs.plans = defs.plans.filter((p) => p.id !== PLAN);
const seen = new Set(defs.units.flatMap((u) => u.lessons.map((l) => l.id || l.point)));
const order = LIST.plans['1'].slice();
const made = LIST.units.map((lu) => {
  const u = { id: lu.id, slug: lu.slug, status: 'live', grade: '1', subject: 'literacy', title: lu.title, metaTitle: lu.metaTitle, metaDescription: lu.metaDescription, weeks: lu.weeks, lessons: lu.points.map(lessonOf) };
  if (defs.units.some((x) => x.slug === u.slug)) throw new Error(u.id + ': the address exists');
  for (const l of u.lessons) { const id = l.id || l.point; if (seen.has(id)) throw new Error(id + ' is a lesson already'); seen.add(id); }
  return u;
});
if (order.length !== made.length || order.some((id) => !newIds.has(id))) throw new Error('the plan of the list does not hold its units');
// the units of norsk and their plan stand before the other units and plans of 1. trinn
const at = (list) => { const i = list.findIndex((x) => x.grade === '1'); return i < 0 ? list.length : i; };
defs.units.splice(at(defs.units), 0, ...order.map((id) => made.find((u) => u.id === id)));
defs.plans.splice(at(defs.plans), 0, { id: PLAN, slug: 'arsplan-norsk-1-trinn', grade: '1', subject: 'literacy', title: 'Norsk 1. trinn: årsplan for {weeks} uker', metaTitle: 'Norsk 1. trinn: årsplan med {units} emner',
  metaDescription: 'Årsplan i norsk for 1. trinn: {units} emner over {weeks} uker, fra samtale og de første bokstavene til egne tekster, med økter og arbeidsark i hvert emne.', units: order.slice() });
if (process.argv.includes('--list')) { for (const u of made) for (const l of u.lessons) console.log(u.id.slice(9) + ' | ' + (l.id || l.point) + ' | ' + l.types.join(',') + ' | ' + (l.tool || '-') + ' | ' + (l.activity || '-') + ' | ' + (l.prefer || []).slice(0, 2).join(' ')); process.exit(0); }
fs.writeFileSync(path.join(REPO, DF), JSON.stringify(defs, null, 1) + '\n');
console.log(made.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + made.length + ' units written');

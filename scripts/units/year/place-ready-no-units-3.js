#!/usr/bin/env node
/**
 * Daily Teaching System, Norwegian 3. trinn, norsk (2026-12-23, batch no-units-3): the 15 units and the year plan of
 * frontend/content/units/lists/no-literacy-3.json into frontend/content/units/defs/no.json.
 *
 *  - A lesson hands out only pages of its own teaching point (types or sharedTypes of points.json).
 *  - A lesson with one of the new types gives copy 1 to everyone, copy 6 as the easier and 11 as the harder page, copy 2 as the
 *    check-up and copy 3 on the screen. The older types: place-ready-no-units-3.options.js, page by page.
 *  - No live unit is touched. The words of a lesson (title, objective, routine, note) are in scripts/units/notes/no-literacy-3*.js.
 *
 *   node scripts/units/year/place-ready-no-units-3.js             writes; refuses a second run
 *   node scripts/units/year/place-ready-no-units-3.js --replace   takes out what it wrote and writes it again
 *   ... --list                                                    the lessons and their pages, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(REPO, f), 'utf8'));
const { pagesOf } = require(path.join(REPO, 'scripts', 'units', 'catalog.js'));
const DF = 'frontend/content/units/defs/no.json';
const LIST = J('frontend/content/units/lists/no-literacy-3.json');
const points = new Map(J('frontend/content/teaching-graph/points.json').points.map((p) => [p.id, p]));
const pages = pagesOf('no');
const all = (t) => ['core', 'easy', 'hard'].flatMap((r) => (pages.get(t) || { core: [], easy: [], hard: [] })[r].map((x) => x.slug));
/** the number of a copy in its address (the first copy carries none): level 2 is 1-5, level 1 is 6-10, level 3 is 11-15 */
const numberOf = (slug) => Number((slug.match(/-(?:k|g[123])\d{3}-(\d+)(?=-|$)/) || [0, 1])[1]);

const NEW_ORDER = [1, 6, 11, 2, 3];
const OPT = require('./place-ready-no-units-3.options.js');

const lessonOf = (p) => {
  const key = p.point + (p.id ? '#' + p.id : ''), l = p.id ? { point: p.point, id: key } : { point: p.point }, P = points.get(p.point), o = OPT[p.id || p.point] || {};
  if (!P) throw new Error('no teaching point ' + p.point);
  const listed = Array.isArray(p.types) ? p.types : String(p.types || '').split(',').filter(Boolean);
  l.types = listed.slice();
  if (!l.types.length) throw new Error(key + ': no type');
  for (const t of l.types) if (!P.types.includes(t) && !(P.sharedTypes || []).includes(t)) throw new Error(key + ': type ' + t + ' is not of this point');
  const prefer = [];
  if (!o.prefer) {
    if (l.types.length > 1) throw new Error(key + ': two types and no pages named');
    const own = all(l.types[0]).sort((a, b) => numberOf(a) - numberOf(b));
    if (own.length === 15 && new Set(own.map(numberOf)).size === 15) prefer.push(...NEW_ORDER.map((n) => own.find((x) => numberOf(x) === n)));
    else throw new Error(key + ': ' + own.length + ' pages of ' + l.types[0] + ' and none named');
  }
  for (const k of ['prefer', 'avoid']) for (const x of o[k] || []) if (!l.types.some((t) => all(t).includes(x))) throw new Error(key + ': ' + x + ' (' + k + ') is not a page of the lesson');
  return Object.assign(l, { tool: null, activity: null }, o, { types: l.types }, prefer.length ? { prefer } : {});
};

const ids = new Set(LIST.units.flatMap((u) => u.points.map((p) => p.id || p.point)));
for (const k of Object.keys(OPT)) if (!ids.has(k)) throw new Error('options for a lesson the list does not hold: ' + k);
const defs = J(DF), newIds = new Set(LIST.units.map((u) => u.id)), PLAN = 'plan-3-literacy';
if (defs.units.some((u) => newIds.has(u.id)) && !process.argv.includes('--replace') && !process.argv.includes('--list')) throw new Error('the units exist: this script ran before (--replace)');
defs.units = defs.units.filter((u) => !newIds.has(u.id));
defs.plans = defs.plans.filter((p) => p.id !== PLAN);
const seen = new Set(defs.units.flatMap((u) => u.lessons.map((l) => l.id || l.point)));
const order = LIST.plans['3'].slice();
const made = LIST.units.map((lu) => {
  const u = { id: lu.id, slug: lu.slug, status: 'pilot', grade: '3', subject: 'literacy', title: lu.title, metaTitle: lu.metaTitle, metaDescription: lu.metaDescription, weeks: lu.weeks, lessons: lu.points.map(lessonOf) };
  if (defs.units.some((x) => x.slug === u.slug)) throw new Error(u.id + ': the address exists');
  for (const l of u.lessons) { const k = l.id || l.point; if (seen.has(k)) throw new Error(k + ' is a lesson already'); seen.add(k); }
  return u;
});
if (order.length !== made.length || order.some((id) => !newIds.has(id))) throw new Error('the plan of the list does not hold its 15 units');
// the units of norsk and their plan stand before the other units and plans of 3. trinn
const at = (list) => { const i = list.findIndex((x) => x.grade === '3'); return i < 0 ? list.length : i; };
defs.units.splice(at(defs.units), 0, ...order.map((id) => made.find((u) => u.id === id)));
defs.plans.splice(at(defs.plans), 0, { id: PLAN, slug: 'arsplan-norsk-3-trinn', grade: '3', subject: 'literacy', title: 'Norsk 3. trinn: årsplan for {weeks} uker', metaTitle: 'Norsk 3. trinn: årsplan med {units} emner',
  metaDescription: 'Årsplan i norsk for 3. trinn: {units} emner over {weeks} uker med lesestrategier, fortelling, bøyning, rettskriving, faktatekst, presentasjon og nynorsk.', units: order.slice() });
if (process.argv.includes('--list')) { for (const u of made) for (const l of u.lessons) console.log(u.id.slice(9) + ' | ' + (l.id || l.point) + ' | ' + l.types.join(',') + ' | ' + (l.tool || '-') + ' | ' + (l.activity || '-') + ' | ' + (l.prefer || []).slice(0, 2).join(' ')); process.exit(0); }
fs.writeFileSync(path.join(REPO, DF), JSON.stringify(defs, null, 1) + '\n');
console.log(made.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + made.length + ' units written');

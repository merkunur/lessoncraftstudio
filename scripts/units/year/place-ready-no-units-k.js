#!/usr/bin/env node
/**
 * Daily Teaching System, Norwegian, last year in barnehage, language (2026-12-22, batch no-units-k): the 15 units and the year plan of
 * frontend/content/units/lists/no-literacy-k.json into frontend/content/units/defs/no.json.
 *
 *  - A lesson hands out only pages of its own teaching point (types or sharedTypes of points.json).
 *  - A lesson with one of the new types gives copy 1 to everyone, copy 6 as the easier and 11 as the harder page, copy 2 as the
 *    check-up and copy 3 on the screen. The older types: place-ready-no-units-k.options.js, page by page.
 *  - No live unit is touched. The words of a lesson (title, objective, routine, note) are in scripts/units/notes/no-literacy-k*.js.
 *
 *   node scripts/units/year/place-ready-no-units-k.js             writes; refuses a second run
 *   node scripts/units/year/place-ready-no-units-k.js --replace   takes out what it wrote and writes it again
 *   ... --list                                                    the lessons and their pages, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(REPO, f), 'utf8'));
const { pagesOf } = require(path.join(REPO, 'scripts', 'units', 'catalog.js'));
const DF = 'frontend/content/units/defs/no.json';
const LIST = J('frontend/content/units/lists/no-literacy-k.json');
const points = new Map(J('frontend/content/teaching-graph/points.json').points.map((p) => [p.id, p]));
const pages = pagesOf('no');
const all = (t) => ['core', 'easy', 'hard'].flatMap((r) => (pages.get(t) || { core: [], easy: [], hard: [] })[r].map((x) => x.slug));
/** the number of a copy in its address (the first copy carries none): level 2 is 1-5, level 1 is 6-10, level 3 is 11-15 */
const numberOf = (slug) => Number((slug.match(/-(?:k|g[123])\d{3}-(\d+)(?=-|$)/) || [0, 1])[1]);

const NEW_ORDER = [1, 6, 11, 2, 3];
const OPT = require('./place-ready-no-units-k.options.js');

const lessonOf = (p) => {
  const key = p.point + '#' + p.id, l = { point: p.point, id: key }, P = points.get(p.point), o = OPT[p.id] || {};
  if (!P) throw new Error('no teaching point ' + p.point);
  const listed = Array.isArray(p.types) ? p.types : String(p.types || '').split(',').filter(Boolean);
  l.types = listed.slice();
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

const ids = new Set(LIST.units.flatMap((u) => u.points.map((p) => p.id)));
for (const k of Object.keys(OPT)) if (!ids.has(k)) throw new Error('options for a lesson the list does not hold: ' + k);
const defs = J(DF), newIds = new Set(LIST.units.map((u) => u.id)), PLAN = 'plan-k-literacy';
if (defs.units.some((u) => newIds.has(u.id)) && !process.argv.includes('--replace') && !process.argv.includes('--list')) throw new Error('the units exist: this script ran before (--replace)');
defs.units = defs.units.filter((u) => !newIds.has(u.id));
defs.plans = defs.plans.filter((p) => p.id !== PLAN);
const seen = new Set(defs.units.flatMap((u) => u.lessons.map((l) => l.id || l.point)));
const order = LIST.plans.K.slice();
const made = LIST.units.map((lu) => {
  const u = { id: lu.id, slug: lu.slug, status: 'pilot', grade: 'K', subject: 'literacy', title: lu.title, metaTitle: lu.metaTitle, metaDescription: lu.metaDescription, weeks: lu.weeks, lessons: lu.points.map(lessonOf) };
  if (defs.units.some((x) => x.slug === u.slug)) throw new Error(u.id + ': the address exists');
  for (const l of u.lessons) { if (seen.has(l.id)) throw new Error(l.id + ' is a lesson already'); seen.add(l.id); }
  return u;
});
if (order.length !== made.length || order.some((id) => !newIds.has(id))) throw new Error('the plan of the list does not hold its 15 units');
// the language units of barnehage and their plan stand before the other units and plans of that year
const at = (list) => { const i = list.findIndex((x) => x.grade === 'K'); return i < 0 ? list.length : i; };
defs.units.splice(at(defs.units), 0, ...order.map((id) => made.find((u) => u.id === id)));
defs.plans.splice(at(defs.plans), 0, { id: PLAN, slug: 'arsplan-sprak-siste-ar-i-barnehagen', grade: 'K', subject: 'literacy', title: 'Språk siste år i barnehagen: årsplan for {weeks} uker', metaTitle: 'Årsplan for språk siste år i barnehagen: {units} temaer',
  metaDescription: 'Årsplan for førskolegruppa: {units} temaer over {weeks} uker med språkleker, rim, eventyr, høytlesing, samtaler og lekeskriving, etter rammeplanen.', units: order.slice() });
if (process.argv.includes('--list')) { for (const u of made) for (const l of u.lessons) console.log(u.id.slice(8) + ' | ' + l.id + ' | ' + l.types.join(',') + ' | ' + (l.tool || '-') + ' | ' + (l.activity || '-') + ' | ' + (l.prefer || []).slice(0, 2).join(' ')); process.exit(0); }
fs.writeFileSync(path.join(REPO, DF), JSON.stringify(defs, null, 1) + '\n');
console.log(made.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + made.length + ' units written');

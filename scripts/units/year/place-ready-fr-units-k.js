#!/usr/bin/env node
/**
 * Daily Teaching System, French grande section, français (2026-12-22, batch fr-units-k): the 13 units and the year plan of
 * frontend/content/units/lists/fr-literacy-k.json into frontend/content/units/defs/fr.json.
 *
 *  - A lesson hands out only pages of its own teaching point (types or sharedTypes of points.json); `needs` of the list
 *    names the new type that was made for it (NEEDS below) and SHEET the sheet of a type that has several.
 *  - No page twice in a child's year: where two lessons hand out one type, SHARE gives each its copies.
 *  - No live unit is touched. The words of a lesson (title, objective, routine, note) are in scripts/units/notes/fr-literacy-k*.js.
 *  - LESSON_ORDER: the order inside a unit where the list's own hint asks for another one.
 *
 *   node scripts/units/year/place-ready-fr-units-k.js             writes; refuses a second run
 *   node scripts/units/year/place-ready-fr-units-k.js --replace   takes out what it wrote and writes it again
 *   … --list                                                      the lessons and their pages, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(REPO, f), 'utf8'));
const { pagesOf } = require(path.join(REPO, 'scripts', 'units', 'catalog.js'));
const DF = 'frontend/content/units/defs/fr.json';
const LIST = J('frontend/content/units/lists/fr-literacy-k.json');
const points = new Map(J('frontend/content/teaching-graph/points.json').points.map((p) => [p.id, p]));
const pages = pagesOf('fr');
const all = (t) => ['core', 'easy', 'hard'].flatMap((r) => (pages.get(t) || { core: [], easy: [], hard: [] })[r].map((x) => x.slug));
/** the number of a copy in its address (the first copy carries none): level 2 is 1-5, level 1 is 6-10, level 3 is 11-15 */
const numberOf = (slug) => Number((slug.match(/-(?:k|g1)\d{3}-(\d+)(?=-|$)/) || [0, 1])[1]);
const inOrder = (xs) => xs.sort((a, b) => numberOf(a) - numberOf(b));
const copyOf = (slug) => ((numberOf(slug) - 1) % 5) + 1;

/** fr-literacy-1 … 15 of the list, in the order the types were made */
const NEEDS = Object.fromEntries(Array.from({ length: 15 }, (_, i) => ['fr-literacy-' + (i + 1), 'K-' + (111 + i)]));
/** a type with several sheets: the end of the page address, and the label of the lesson's page */
const SHEET = {
  'consonnes-proches': ['consonnesproches', 'Deux sons proches : f ou v, s ou z, p ou b, t ou d, k ou g'],
  's-ch-j-et-br-cr-bl': ['schjetbrcrbl', 'Deux sons proches : ch ou s, ch ou j, br ou cr, bl ou pl'],
  'a-ou-an-o-ou-on': ['aouanoouon', 'Deux sons proches : a ou an, o ou on, é ou in'],
  'les-boucles-e-l': ['lesbouclesel', 'J’écris les lettres à boucles : e, l'],
  'les-pointes-i-u-t': ['lespointesiut', 'J’écris les lettres à pointes : i, u, t'],
  'les-rondes-c-a-o-d': ['lesrondescaod', 'J’écris les lettres rondes : c, a, o, d'],
  'les-ponts-m-n-p': ['lespontsmnp', 'J’écris les lettres à ponts : m, n, p'],
  'attacher-deux-lettres': ['attacherdeuxlettres', 'J’attache deux lettres'],
  'mon-prenom-en-cursive': ['monprenomencursive', 'Mon prénom et mes premiers mots attachés'],
};
/** two lessons with one type: which copies (1 to 5 of a level) each hands out, first the core/easy/hard page, then the check-up page */
const SHARE = {
  'je-dicte-tu-ecris': { 'K-907': [1, 2] }, 'un-mot-dit-un-mot-ecrit': { 'K-918': [1, 2] },
  'la-phrase-ecrite': { 'K-918': [3, 4], 'K-907': [3, 4] },
};
/** the hint of the list: where the sound is (K-326) comes after the counters (K-916) */
const LESSON_ORDER = { 'frk-lit-entendre-les-sons': ['le-meme-premier-son', 'l-ou-r', 'ou-ou-on', 'a-ou-an-o-ou-on', 'je-l-entends-dans-le-mot', 'fusionner-avec-des-jetons', 'debut-milieu-fin', 'un-point-par-son'] };
const OPT = require('./place-ready-fr-units-k.options.js');

const lessonOf = (p) => {
  const key = p.point + '#' + p.id, l = { point: p.point, id: key }, P = points.get(p.point), o = OPT[p.id] || {};
  if (!P) throw new Error('no teaching point ' + p.point);
  if (p.needs && !NEEDS[p.needs]) throw new Error(key + ': no type for ' + p.needs);
  l.types = (o.types || (p.types && p.types.length ? p.types : [NEEDS[p.needs]])).slice();
  if (p.types && p.types.length) for (const t of l.types) if (!p.types.includes(t)) throw new Error(key + ': ' + t + ' is not in the list');
  for (const t of l.types) if (!P.types.includes(t) && !(P.sharedTypes || []).includes(t)) throw new Error(key + ': type ' + t + ' is not of this point');
  const prefer = [], avoid = [], sh = SHEET[p.id];
  if (sh) {
    const own = inOrder(all(l.types[0]).filter((x) => x.endsWith('-' + sh[0])));
    if (own.length !== 15) throw new Error(key + ': ' + own.length + ' pages of ' + l.types[0]);
    prefer.push(...own); l.titles = { [l.types[0]]: sh[1] };
  }
  for (const [t, copies] of Object.entries(SHARE[p.id] || {})) {
    const own = inOrder(all(t));
    if (own.length !== 15) throw new Error(key + ': ' + own.length + ' pages of ' + t);
    prefer.push(...copies.flatMap((c) => own.filter((x) => copyOf(x) === c)));
    avoid.push(...own.filter((x) => !copies.includes(copyOf(x))));
  }
  for (const k of ['prefer', 'avoid']) for (const x of o[k] || []) if (!l.types.some((t) => all(t).includes(x))) throw new Error(key + ': ' + x + ' (' + k + ') is not a page of the lesson');
  Object.assign(l, { tool: null, activity: null }, o, { types: l.types }, (prefer.length || o.prefer) ? { prefer: prefer.concat(o.prefer || []) } : {}, (avoid.length || o.avoid) ? { avoid: avoid.concat(o.avoid || []) } : {});
  if (l.titles || o.titles) l.titles = Object.assign({}, sh ? { [l.types[0]]: sh[1] } : {}, o.titles || {});
  return l;
};

const ids = new Set(LIST.units.flatMap((u) => u.points.map((p) => p.id)));
for (const k of [...Object.keys(OPT), ...Object.keys(SHEET), ...Object.keys(SHARE)]) if (!ids.has(k)) throw new Error('options for a lesson the list does not hold: ' + k);
const defs = J(DF), newIds = new Set(LIST.units.map((u) => u.id)), PLAN = 'plan-k-literacy';
if (defs.units.some((u) => newIds.has(u.id)) && !process.argv.includes('--replace') && !process.argv.includes('--list')) throw new Error('the units exist: this script ran before (--replace)');
defs.units = defs.units.filter((u) => !newIds.has(u.id));
defs.plans = defs.plans.filter((p) => p.id !== PLAN);
const seen = new Set(defs.units.flatMap((u) => u.lessons.map((l) => l.id || l.point)));
// the calendar (scripts/units/pacing.js) starts the talk unit (week 18) before the sounds (week 20): a plan lists its units by their first week
const order = LIST.plans.K.slice(), SONS = 'frk-lit-entendre-les-sons', DIRE = 'frk-lit-dire-raconter';
if (order.indexOf(DIRE) > order.indexOf(SONS)) { order.splice(order.indexOf(DIRE), 1); order.splice(order.indexOf(SONS), 0, DIRE); }
const made = LIST.units.map((lu) => {
  const lo = LESSON_ORDER[lu.id], ps = lo ? lo.map((id) => lu.points.find((p) => p.id === id)) : lu.points;
  if (ps.length !== lu.points.length || ps.some((p) => !p)) throw new Error(lu.id + ': LESSON_ORDER does not hold its lessons');
  const u = { id: lu.id, slug: lu.slug, status: 'live', grade: 'K', subject: 'literacy', title: lu.title, metaTitle: lu.metaTitle, metaDescription: lu.metaDescription, weeks: lu.weeks, lessons: ps.map(lessonOf) };
  if (defs.units.some((x) => x.slug === u.slug)) throw new Error(u.id + ': the address exists');
  for (const l of u.lessons) { if (seen.has(l.id)) throw new Error(l.id + ' is a lesson already'); seen.add(l.id); }
  return u;
});
if (order.length !== made.length || order.some((id) => !newIds.has(id))) throw new Error('the plan of the list does not hold its 13 units');
defs.units.unshift(...order.map((id) => made.find((u) => u.id === id)));
defs.plans.unshift({ id: PLAN, slug: 'progression-francais-grande-section', grade: 'K', subject: 'literacy', title: 'Français grande section : progression sur {weeks} semaines', metaTitle: 'Français GS : progression annuelle en {units} séquences',
  metaDescription: 'Progression de français en GS : {units} séquences sur {weeks} semaines ; langage oral, phonologie, geste d’écriture, cursive et histoires avancent côte à côte.', units: order.slice() });
if (process.argv.includes('--list')) { for (const u of made) for (const l of u.lessons) console.log(u.id.slice(8) + ' | ' + l.id + ' | ' + l.types.join(',') + ' | ' + (l.tool || '-') + ' | ' + (l.activity || '-') + ' | ' + (l.prefer || []).slice(0, 2).join(' ')); process.exit(0); }
fs.writeFileSync(path.join(REPO, DF), JSON.stringify(defs, null, 1) + '\n');
console.log(made.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + made.length + ' units written');

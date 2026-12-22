#!/usr/bin/env node
/**
 * Daily Teaching System, French CE2, français (2026-12-22, batch fr-units-3): the 15 units and the year plan of
 * frontend/content/units/lists/fr-literacy-3.json into frontend/content/units/defs/fr.json.
 *
 *  - A lesson hands out only pages of its own teaching point (types or sharedTypes of points.json); `needs` of the list
 *    names the new type that was made for it (NEEDS below) and SHEET the sheet of a type that has several.
 *  - TYPES: « Je raconte, je demande, j'ordonne » hands out G2-062, the page made for it; the list named G2-638, whose page
 *    a class met in CP.
 *  - No page twice in a child's school years: the pages the CP units hand out are left out, and so are the copies about one
 *    feast (Noël, Pâques, Thanksgiving, 4 juillet, Saint-Valentin).
 *  - No live unit is touched. The words of a lesson (title, objective, routine, note) are in scripts/units/notes/fr-literacy-ce2-*.js.
 *
 *   node scripts/units/year/place-ready-fr-units-3.js             writes; refuses a second run
 *   node scripts/units/year/place-ready-fr-units-3.js --replace   takes out what it wrote and writes it again
 *   … --list                                                      the lessons and their pages, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(REPO, f), 'utf8'));
/** (review 2026-12-22) être and avoir are written by the child in the imparfait, the futur and the passé composé: three short lessons
 *  the list does not name, each after the lesson given here. Their sheets are the être-et-avoir sheets of G2-059 no CE1 lesson takes. */
const MORE = {
  'fr3-lit-imparfait-et-futur': [['imparfait-revision', { point: '2:verb-tenses', needs: 'fr-literacy-38', id: 'etre-avoir-imparfait' }], ['futur-revision', { point: '2:verb-tenses', needs: 'fr-literacy-38', id: 'etre-avoir-futur' }]],
  'fr3-lit-passe-compose': [['avoir-ou-etre', { point: '2:verb-tenses', needs: 'fr-literacy-38', id: 'etre-avoir-passe-compose' }]],
};
const { pagesOf } = require(path.join(REPO, 'scripts', 'units', 'catalog.js'));
const DF = 'frontend/content/units/defs/fr.json';
const LIST = J('frontend/content/units/lists/fr-literacy-3.json');
for (const u of LIST.units) for (const [after, p] of MORE[u.id] || []) { const i = u.points.findIndex((x) => x.id === after); if (i < 0) throw new Error(u.id + ': no lesson ' + after); u.points.splice(i + 1, 0, p); }
const points = new Map(J('frontend/content/teaching-graph/points.json').points.map((p) => [p.id, p]));
const pages = pagesOf('fr');
const all = (t) => ['core', 'easy', 'hard'].flatMap((r) => (pages.get(t) || { core: [], easy: [], hard: [] })[r].map((x) => x.slug));
/** the number of a copy in its address (the first copy carries none): level 2 is 1-5, level 1 is 6-10, level 3 is 11-15 */
const numberOf = (slug) => Number((slug.match(/-g\d{4}-(\d+)(?=-|$)/) || [0, 1])[1]);
const inOrder = (xs) => xs.sort((a, b) => numberOf(a) - numberOf(b));

/** fr-literacy-41 … 54 of the list, in the order the types were made; fr-literacy-38 is the CE1 page of the four tenses */
const NEEDS = Object.assign({ 'fr-literacy-38': 'G2-059' }, Object.fromEntries(Array.from({ length: 14 }, (_, i) => ['fr-literacy-' + (i + 41), 'G3-' + String(i + 51).padStart(3, '0')])));
const RENAME = {};
const TYPES = {};
/** a type with several sheets: the end of the page address, and the label of the lesson's page */
const SHEET = {
  'present-faire-dire': ['fairedire', 'Faire et dire au présent'],
  'present-aller-venir': ['allervenir', 'Aller et venir au présent'],
  'present-voir-prendre': ['voirprendre', 'Voir et prendre au présent'],
  'present-pouvoir-vouloir': ['pouvoirvouloir', 'Pouvoir et vouloir au présent'],
  'imparfait-verbes-irreguliers': ['imparfait', 'L’imparfait des verbes fréquents'],
  'futur-verbes-irreguliers': ['futur', 'Le futur des verbes fréquents'],
  'j-ai-fait-j-ai-pris': ['pcavoir', 'Le passé composé avec avoir'],
  'elle-est-allee': ['pcetre', 'Le passé composé avec être'],
  'imparfait-revision': ['imparfaitverbesener', 'L’imparfait des verbes en -er'],
  'futur-revision': ['futurverbesener', 'Le futur des verbes en -er'],
  'etre-avoir-imparfait': ['imparfaitetreavoir', 'Être et avoir à l’imparfait'],
  'etre-avoir-futur': ['futuretreavoir', 'Être et avoir au futur'],
  'etre-avoir-passe-compose': ['passecomposeetreavoir', 'Être et avoir au passé composé'],
  'dictee-present': ['present', 'Dictée préparée : les verbes au présent'],
  'dictee-accords': ['accords', 'Dictée préparée : les accords'],
  'des-journaux-des-bijoux': ['pluriel', 'Les pluriels difficiles'],
  'les-feminins-difficiles': ['feminin', 'Les féminins difficiles'],
  'le-verbe-et-son-sujet': ['sujets', 'Un sujet ou plusieurs sujets'],
  'le-sujet-se-cache': ['cache', 'Le sujet se cache'],
  'a-a-et-est': ['aest', 'Homophones : a ou à, et ou est'],
  'son-sont-on-ont': ['sonon', 'Homophones : son ou sont, on ou ont'],
};
/** copies about one feast are for that week, not for a lesson of the year */
const FEAST = /thanksgiving|4-juillet|noel|paques|saint-valentin|halloween/;
/** every page a CP or a CE1 class has been handed (the assembled units) */
const CP = new Set();
{ const walk = (o) => { if (typeof o === 'string') CP.add(o); else if (o && typeof o === 'object') Object.values(o).forEach(walk); };
  for (const u of J('frontend/content/units/units.fr.json').units) if (/^fr[12]-lit-/.test(u.id)) for (const l of u.lessons) walk([l.paper, l.exit, l.screen]); }
const OPT = require('./place-ready-fr-units-3.options.js');

const lessonOf = (p) => {
  const key = p.point + '#' + (RENAME[p.id] || p.id), l = { point: p.point, id: key }, P = points.get(p.point), o = OPT[p.id] || {};
  if (!P) throw new Error('no teaching point ' + p.point);
  if (p.needs && !NEEDS[p.needs]) throw new Error(key + ': no type for ' + p.needs);
  l.types = (o.types || TYPES[p.id] || (p.types && p.types.length ? p.types : [NEEDS[p.needs]])).slice();
  for (const t of l.types) if (!P.types.includes(t) && !(P.sharedTypes || []).includes(t)) throw new Error(key + ': type ' + t + ' is not of this point');
  const prefer = [], avoid = [], sh = SHEET[p.id];
  if (sh) {
    const own = inOrder(all(l.types[0]).filter((x) => x.endsWith('-' + sh[0])));
    if (own.length !== 15) throw new Error(key + ': ' + own.length + ' pages of ' + l.types[0]);
    prefer.push(...own); l.titles = { [l.types[0]]: sh[1] };
    avoid.push(...all(l.types[0]).filter((x) => !own.includes(x)));
  }
  for (const t of l.types) avoid.push(...all(t).filter((x) => FEAST.test(x) || CP.has(x)));
  for (const k of ['prefer', 'avoid']) for (const x of o[k] || []) if (!l.types.some((t) => all(t).includes(x))) throw new Error(key + ': ' + x + ' (' + k + ') is not a page of the lesson');
  Object.assign(l, { tool: null, activity: null }, o, { types: l.types }, (prefer.length || o.prefer) ? { prefer: prefer.concat(o.prefer || []) } : {}, (avoid.length || o.avoid) ? { avoid: [...new Set(avoid.concat(o.avoid || []))] } : {});
  if (l.titles || o.titles) l.titles = Object.assign({}, sh ? { [l.types[0]]: sh[1] } : {}, o.titles || {});
  return l;
};

const META = OPT.META; delete OPT.META;
const ids = new Set(LIST.units.flatMap((u) => u.points.map((p) => p.id)));
for (const k of [...Object.keys(OPT), ...Object.keys(SHEET), ...Object.keys(TYPES)]) if (!ids.has(k)) throw new Error('options for a lesson the list does not hold: ' + k);
const defs = J(DF), newIds = new Set(LIST.units.map((u) => u.id)), PLAN = 'plan-3-literacy';
if (defs.units.some((u) => newIds.has(u.id)) && !process.argv.includes('--replace') && !process.argv.includes('--list')) throw new Error('the units exist: this script ran before (--replace)');
defs.units = defs.units.filter((u) => !newIds.has(u.id));
defs.plans = defs.plans.filter((p) => p.id !== PLAN);
const seen = new Set(defs.units.flatMap((u) => u.lessons.map((l) => l.id || l.point)));
const { CALENDAR } = require('../pacing.js');   // units run side by side: the plan names them in order of their first week
const order = LIST.plans['3'].slice().sort((a, b) => CALENDAR[a][0] - CALENDAR[b][0]);
const made = LIST.units.map((lu) => {
  const u = { id: lu.id, slug: lu.slug, status: 'live', grade: '3', subject: 'literacy', title: lu.title, ...Object.assign({ metaTitle: lu.metaTitle, metaDescription: lu.metaDescription.replace('{W} semaine pour', '{W} semaines pour') }, META[lu.id]), weeks: lu.weeks, lessons: lu.points.map(lessonOf) };
  if (defs.units.some((x) => x.slug === u.slug)) throw new Error(u.id + ': the address exists');
  for (const l of u.lessons) { if (seen.has(l.id)) throw new Error(l.id + ' is a lesson already'); seen.add(l.id); }
  return u;
});
if (order.length !== made.length || order.some((id) => !newIds.has(id))) throw new Error('the plan of the list does not hold its 15 units');
// after the CE1 units and plan, before the maths of CE2
const at = (xs, re) => { const i = xs.map((x) => re.test(x.id)).lastIndexOf(true); return i < 0 ? xs.length : i + 1; };
defs.units.splice(at(defs.units, /^fr2-lit-/), 0, ...order.map((id) => made.find((u) => u.id === id)));
defs.plans.splice(at(defs.plans, /^plan-2-literacy/), 0, { id: PLAN, slug: 'progression-francais-ce2', grade: '3', subject: 'literacy', title: 'Français CE2 : progression sur {weeks} semaines', metaTitle: 'Français CE2 : progression annuelle en {units} séquences',
  metaDescription: 'Progression de français au CE2 : {units} séquences sur {weeks} semaines ; lecture, grammaire, conjugaison, orthographe et écriture avancent côte à côte.', units: order.slice() });
if (process.argv.includes('--list')) { for (const u of made) for (const l of u.lessons) console.log(u.id.slice(8) + ' | ' + l.id + ' | ' + l.types.join(',') + ' | ' + (l.tool || '-') + ' | ' + (l.activity || '-') + ' | ' + (l.prefer || []).slice(0, 2).join(' ')); process.exit(0); }
fs.writeFileSync(path.join(REPO, DF), JSON.stringify(defs, null, 1) + '\n');
console.log(made.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + made.length + ' units written');

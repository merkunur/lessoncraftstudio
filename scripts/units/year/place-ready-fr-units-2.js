#!/usr/bin/env node
/**
 * Daily Teaching System, French CE1, français (2026-12-22, batch fr-units-2): the 15 units and the year plan of
 * frontend/content/units/lists/fr-literacy-2.json into frontend/content/units/defs/fr.json.
 *
 *  - A lesson hands out only pages of its own teaching point (types or sharedTypes of points.json); `needs` of the list
 *    names the new type that was made for it (NEEDS below) and SHEET the sheet of a type that has several.
 *  - TYPES: « Je raconte, je demande, j'ordonne » hands out G2-062, the page made for it; the list named G2-638, whose page
 *    a class met in CP.
 *  - No page twice in a child's school years: the pages the CP units hand out are left out, and so are the copies about one
 *    feast (Noël, Pâques, Thanksgiving, 4 juillet, Saint-Valentin).
 *  - No live unit is touched. The words of a lesson (title, objective, routine, note) are in scripts/units/notes/fr-literacy-ce1-*.js.
 *
 *   node scripts/units/year/place-ready-fr-units-2.js             writes; refuses a second run
 *   node scripts/units/year/place-ready-fr-units-2.js --replace   takes out what it wrote and writes it again
 *   … --list                                                      the lessons and their pages, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(REPO, f), 'utf8'));
const { pagesOf } = require(path.join(REPO, 'scripts', 'units', 'catalog.js'));
const DF = 'frontend/content/units/defs/fr.json';
const LIST = J('frontend/content/units/lists/fr-literacy-2.json');
const points = new Map(J('frontend/content/teaching-graph/points.json').points.map((p) => [p.id, p]));
const pages = pagesOf('fr');
const all = (t) => ['core', 'easy', 'hard'].flatMap((r) => (pages.get(t) || { core: [], easy: [], hard: [] })[r].map((x) => x.slug));
/** the number of a copy in its address (the first copy carries none): level 2 is 1-5, level 1 is 6-10, level 3 is 11-15 */
const numberOf = (slug) => Number((slug.match(/-g\d{4}-(\d+)(?=-|$)/) || [0, 1])[1]);
const inOrder = (xs) => xs.sort((a, b) => numberOf(a) - numberOf(b));

/** fr-literacy-30 … 40 of the list, in the order the types were made */
const NEEDS = Object.fromEntries(Array.from({ length: 11 }, (_, i) => ['fr-literacy-' + (i + 30), 'G2-' + String(i + 51).padStart(3, '0')]));
/** a lesson of the CP units carries this name already */
const RENAME = { 'les-contraires': 'les-contraires-ce1' };
const TYPES = { 'les-trois-types-de-phrases': ['G2-062'] };
/** a type with several sheets: the end of the page address, and the label of the lesson's page */
const SHEET = {
  'e-ferme-e-ouvert': ['efermeeouvert', 'Un son, plusieurs écritures : [é] ou [è]'],
  'o-et-in': ['oetin', 'Un son, plusieurs écritures : [o] et [in]'],
  'ail-eil-euil': ['aileileuil', 'Un son, plusieurs écritures : ail, eil, euil'],
  'dictee-preparee-de-mots': ['mots', 'Dictée préparée : les mots'],
  'dictee-de-phrases': ['accords', 'Dictée préparée : les accords'],
  'dictee-bilan': ['bilan', 'Dictée bilan'],
  'le-feminin': ['feminin', 'Les accords : le féminin'],
  'le-pluriel': ['pluriel', 'Les accords : le pluriel'],
  'la-chaine-d-accords': ['chaine', 'La chaîne d’accords'],
  'imparfait-verbes-en-er': ['imparfaitverbesener', 'L’imparfait des verbes en -er'],
  'imparfait-etre-avoir': ['imparfaitetreavoir', 'Être et avoir à l’imparfait'],
  'futur-verbes-en-er': ['futurverbesener', 'Le futur des verbes en -er'],
  'futur-etre-avoir': ['futuretreavoir', 'Être et avoir au futur'],
  'un-temps-en-deux-mots': ['passecomposeverbesener', 'Le passé composé des verbes en -er'],
  'j-ai-ete-j-ai-eu': ['passecomposeetreavoir', 'Être et avoir au passé composé'],
  'changer-le-temps': ['imparfaitfutur', 'Je change le temps : imparfait et futur'],
  'du-present-au-passe-compose': ['presentpassecompose', 'Je change le temps : du présent au passé composé'],
};
/** copies about one feast are for that week, not for a lesson of the year */
const FEAST = /thanksgiving|4-juillet|noel|paques|saint-valentin|halloween/;
/** every page a CP class has been handed (the assembled CP units) */
const CP = new Set();
{ const walk = (o) => { if (typeof o === 'string') CP.add(o); else if (o && typeof o === 'object') Object.values(o).forEach(walk); };
  for (const u of J('frontend/content/units/units.fr.json').units) if (/^fr1-lit-/.test(u.id)) for (const l of u.lessons) walk([l.paper, l.exit, l.screen]); }
const OPT = require('./place-ready-fr-units-2.options.js');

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
const defs = J(DF), newIds = new Set(LIST.units.map((u) => u.id)), PLAN = 'plan-2-literacy';
if (defs.units.some((u) => newIds.has(u.id)) && !process.argv.includes('--replace') && !process.argv.includes('--list')) throw new Error('the units exist: this script ran before (--replace)');
defs.units = defs.units.filter((u) => !newIds.has(u.id));
defs.plans = defs.plans.filter((p) => p.id !== PLAN);
const seen = new Set(defs.units.flatMap((u) => u.lessons.map((l) => l.id || l.point)));
const { CALENDAR } = require('../pacing.js');   // units run side by side: the plan names them in order of their first week
const order = LIST.plans['2'].slice().sort((a, b) => CALENDAR[a][0] - CALENDAR[b][0]);
const made = LIST.units.map((lu) => {
  const u = { id: lu.id, slug: lu.slug, status: 'live', grade: '2', subject: 'literacy', title: lu.title, ...Object.assign({ metaTitle: lu.metaTitle, metaDescription: lu.metaDescription.replace('{W} semaine pour', '{W} semaines pour') }, META[lu.id]), weeks: lu.weeks, lessons: lu.points.map(lessonOf) };
  if (defs.units.some((x) => x.slug === u.slug)) throw new Error(u.id + ': the address exists');
  for (const l of u.lessons) { if (seen.has(l.id)) throw new Error(l.id + ' is a lesson already'); seen.add(l.id); }
  return u;
});
if (order.length !== made.length || order.some((id) => !newIds.has(id))) throw new Error('the plan of the list does not hold its 15 units');
// after the CP units and plan, before the maths of CE1
const at = (xs, re) => { const i = xs.map((x) => re.test(x.id)).lastIndexOf(true); return i < 0 ? xs.length : i + 1; };
defs.units.splice(at(defs.units, /^fr1-lit-/), 0, ...order.map((id) => made.find((u) => u.id === id)));
defs.plans.splice(at(defs.plans, /^plan-1-/), 0, { id: PLAN, slug: 'progression-francais-ce1', grade: '2', subject: 'literacy', title: 'Français CE1 : progression sur {weeks} semaines', metaTitle: 'Français CE1 : progression annuelle en {units} séquences',
  metaDescription: 'Progression de français au CE1 : {units} séquences sur {weeks} semaines ; lecture, grammaire, conjugaison, orthographe et écriture avancent côte à côte.', units: order.slice() });
if (process.argv.includes('--list')) { for (const u of made) for (const l of u.lessons) console.log(u.id.slice(8) + ' | ' + l.id + ' | ' + l.types.join(',') + ' | ' + (l.tool || '-') + ' | ' + (l.activity || '-') + ' | ' + (l.prefer || []).slice(0, 2).join(' ')); process.exit(0); }
fs.writeFileSync(path.join(REPO, DF), JSON.stringify(defs, null, 1) + '\n');
console.log(made.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + made.length + ' units written');

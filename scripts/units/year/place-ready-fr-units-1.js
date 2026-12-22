#!/usr/bin/env node
/**
 * Daily Teaching System, French CP, français (2026-12-22, batch fr-units-1): the 14 units and the year plan of
 * frontend/content/units/lists/fr-literacy-1.json into frontend/content/units/defs/fr.json.
 *
 *  - A lesson hands out only pages of its own teaching point (types or sharedTypes of points.json); `needs` of the list
 *    names the new type that was made for it (NEEDS below) and `unit` its sound or its sheet.
 *  - No page twice in a child's year: where two lessons hand out sheets of the same sound, SHARE gives each its copies.
 *  - No live unit is touched. The words of a lesson (title, objective, routine, note) are in scripts/units/notes/fr-literacy-c*.js.
 *
 *   node scripts/units/year/place-ready-fr-units-1.js             writes; refuses a second run
 *   node scripts/units/year/place-ready-fr-units-1.js --replace   takes out what it wrote and writes it again
 *   … --list                                                      the lessons and their pages, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(REPO, f), 'utf8'));
const { pagesOf } = require(path.join(REPO, 'scripts', 'units', 'catalog.js'));
const DF = 'frontend/content/units/defs/fr.json';
const LIST = J('frontend/content/units/lists/fr-literacy-1.json');
const points = new Map(J('frontend/content/teaching-graph/points.json').points.map((p) => [p.id, p]));
const pages = pagesOf('fr');
const all = (t) => ['core', 'easy', 'hard'].flatMap((r) => (pages.get(t) || { core: [], easy: [], hard: [] })[r].map((x) => x.slug));
/** the number of a copy in its address (the first copy carries none): the first copy is handed out first */
const numberOf = (slug) => Number((slug.match(/g10[56]\d-(\d+)-/) || [0, 1])[1]);
const inOrder = (xs) => xs.sort((a, b) => numberOf(a) - numberOf(b));

const NEEDS = { 16: 'G1-051', 17: 'G1-052', 18: 'G1-053', 19: 'G1-054', 20: 'G1-055', 21: 'G1-056', 22: 'G1-057', 23: 'G1-058', 24: 'G1-059', 25: 'G1-060', 26: 'G1-061', 27: 'G1-062', 28: 'G1-063', 29: 'G1-064' };
/** the sounds of each « Fiche de son » / « Je lis avec … » lesson: the end of the page address, and the name on the page */
const SOUND = {
  'son-a-i-o': ['aio', 'a, i, o'], 'son-u-e-accent': ['ueaccent', 'u, é'], 'son-l-r': ['lr', 'l, r'], 'son-s-m': ['sm', 's, m'], 'son-f-e': ['fe', 'f, e'],
  'son-ch-ou': ['chou', 'ch, ou'], 'son-v-j': ['vj', 'v, j'], 'premiers-mots-outils': ['vj', 'v, j'],
  'son-n-p': ['np', 'n, p'], 'son-t': ['t', 't'], 'son-d': ['d', 'd'], 'son-on': ['onom', 'on, om'], 'son-b': ['b', 'b'], 'son-an': ['anam', 'an, am'],
  'des-mots-outils-dans-un-texte': ['anam', 'an, am'], 'je-lis-une-petite-histoire': ['b', 'b'], 'lettres-attachees-on-ou-ch': ['onom', 'on, om'],
  'son-k': ['ckqu', 'c, k, qu'], 'son-g': ['ggu', 'g, gu'], 'son-e-ouvert': ['eouvert', 'è, ê'], 'son-oi': ['oi', 'oi'], 'son-eu': ['euoeu', 'eu, œu'], 'son-b-ou-d': ['boud', 'b ou d'], 'son-z': ['zsy', 'z, s, y'],
  'son-in': ['inimun', 'in, im, un'], 'son-ain-ein': ['ainein', 'ain, ein'], 'son-o-au-eau': ['aueau', 'au, eau'], 'son-en-em': ['enem', 'en, em'], 'son-ai-ei': ['aieih', 'ai, ei, h'], 'c-doux': ['ccedille', 'c, ç'], 'g-doux': ['gge', 'g, ge'],
  'son-er-ez-et': ['erezet', 'er, ez, et'], 'son-gn': ['gn', 'gn'], 'son-ill': ['ill', 'ill'], 'son-ail-eil-euil': ['aileileuil', 'ail, eil, euil'], 'son-ien-oin-ph': ['ienoinph', 'ien, oin, ph'], 'y-x-w-tion': ['yxwtion', 'y, x, w, tion'],
};
/** two lessons with sheets of one sound: which copies (1 to 5 of a level) each hands out, first the core/easy/hard page, then the exit page */
const SHARE = {
  'son-v-j': { 'G1-052': [1, 2] }, 'premiers-mots-outils': { 'G1-052': [3, 4] },
  'son-an': { 'G1-052': [1, 2] }, 'des-mots-outils-dans-un-texte': { 'G1-052': [3, 4] },
  'son-b': { 'G1-052': [1, 2] }, 'je-lis-une-petite-histoire': { 'G1-052': [3, 4] },
  'son-on': { 'G1-051': [1, 2] }, 'lettres-attachees-on-ou-ch': { 'G1-051': [3, 4] },
};
/** the sheet of a type that has two (…-mots, …-phrase) */
const SHEET = { 'dictee-de-syllabes': ['syllabes', 'Dictée de syllabes'], 'dictee-de-mots': ['mots', 'Dictée de mots'], 'copier-des-mots': ['mots', 'Copier sans erreur : des mots'], 'copier-une-phrase': ['phrase', 'Copier sans erreur : une phrase'],
  'qui-fait-quoi': ['sujet', 'Autour du verbe : qui fait quoi ?'], 'le-verbe-change': ['temps', 'Autour du verbe : hier, aujourd’hui, demain'], 'etre-au-present': ['etre', 'Le verbe être au présent'], 'avoir-au-present': ['avoir', 'Le verbe avoir au présent'] };
/** what a lesson needs beside its types; every lesson names its tool and its activity here (none unless named) */
const OPT = require('./place-ready-fr-units-1.options.js');

const copyOf = (slug) => ((numberOf(slug) - 1) % 5) + 1;
const lessonOf = (p) => {
  const key = p.point + '#' + p.id, l = { point: p.point, id: key }, P = points.get(p.point);
  if (!P) throw new Error('no teaching point ' + p.point);
  const s = SOUND[p.id], sh = SHEET[p.id], n = p.needs && NEEDS[p.needs.replace('fr-literacy-', '')];
  if (p.needs && !n) throw new Error(key + ': no type for ' + p.needs);
  // a sound lesson of the code hands out the sheet of the sound and the reading page of the sound
  l.types = p.types ? p.types.slice() : p.point === '1:letter-sound-intro' ? ['G1-051', 'G1-052'] : [n];
  for (const t of l.types) if (!P.types.includes(t) && !(P.sharedTypes || []).includes(t)) throw new Error(key + ': type ' + t + ' is not of this point');
  const prefer = [], avoid = [];
  if (s) for (const t of l.types) {
    const own = inOrder(all(t).filter((x) => new RegExp('g105[12](?:-\\d+)?-' + s[0] + '$').test(x)));
    if (own.length !== 15) throw new Error(key + ': ' + own.length + ' pages of ' + t + ' for ' + s[0]);
    const share = (SHARE[p.id] || {})[t];
    prefer.push(...(share ? share.flatMap((c) => own.filter((x) => copyOf(x) === c)) : own));
    // nothing of this type beyond the lesson's own pages: a page of another sound is never handed out by accident
    if (share) avoid.push(...own.filter((x) => !share.includes(copyOf(x))));
    l.titles = Object.assign(l.titles || {}, { [t]: (t === 'G1-051' ? 'Fiche de son : ' : 'Je lis avec ') + s[1] });
  }
  if (sh) { const own = inOrder(all(l.types[0]).filter((x) => x.endsWith('-' + sh[0]))); if (own.length !== 15) throw new Error(key + ': ' + own.length + ' sheets'); prefer.push(...own); l.titles = { [l.types[0]]: sh[1] }; }
  const o = OPT[p.id] || {};
  for (const x of o.prefer || []) if (!l.types.some((t) => all(t).includes(x))) throw new Error(key + ': ' + x + ' is not a page of the lesson');
  for (const x of o.avoid || []) if (!l.types.some((t) => all(t).includes(x))) throw new Error(key + ': ' + x + ' (avoid) is not a page of the lesson');
  Object.assign(l, { tool: null, activity: null }, o, (prefer.length || o.prefer) ? { prefer: prefer.concat(o.prefer || []) } : {}, (avoid.length || o.avoid) ? { avoid: avoid.concat(o.avoid || []) } : {});
  if (o.titles) l.titles = Object.assign({}, l.titles, o.titles);
  return l;
};

const ids = new Set(LIST.units.flatMap((u) => u.points.map((p) => p.id)));
for (const k of Object.keys(OPT)) if (!ids.has(k)) throw new Error('options for a lesson the list does not hold: ' + k);
const defs = J(DF), newIds = new Set(LIST.units.map((u) => u.id)), PLAN = 'plan-1-literacy';
if (defs.units.some((u) => newIds.has(u.id)) && !process.argv.includes('--replace') && !process.argv.includes('--list')) throw new Error('the units exist: this script ran before (--replace)');
defs.units = defs.units.filter((u) => !newIds.has(u.id));
defs.plans = defs.plans.filter((p) => p.id !== PLAN);
const seen = new Set(defs.units.flatMap((u) => u.lessons.map((l) => l.id || l.point)));
const order = LIST.plans['1'];
// the numbers stand in the text as numbers (nothing fills "{L}" and "{W}" on the page); apply-pacing-to-defs.js then puts
// the counted weeks into "sur N semaines"
const said = (lu) => lu.metaDescription.replace('{L}', String(lu.points.length)).replace(/(?:en|sur) \{W\} semaines?/, 'sur ' + lu.weeks + ' semaines');
const made = LIST.units.map((lu) => {
  const u = { id: lu.id, slug: lu.slug, status: 'live', grade: '1', subject: 'literacy', title: lu.title, metaTitle: lu.metaTitle, metaDescription: said(lu), weeks: lu.weeks, lessons: lu.points.map(lessonOf) };
  if (defs.units.some((x) => x.slug === u.slug)) throw new Error(u.id + ': the address exists');
  for (const l of u.lessons) { if (seen.has(l.id)) throw new Error(l.id + ' is a lesson already'); seen.add(l.id); }
  return u;
});
if (order.length !== made.length || order.some((id) => !newIds.has(id))) throw new Error('the plan of the list does not hold its 14 units');
const at = defs.units.findIndex((u) => u.grade === '1');
defs.units.splice(at < 0 ? defs.units.length : at, 0, ...order.map((id) => made.find((u) => u.id === id)));
const before = defs.plans.findIndex((p) => p.grade === '1');
defs.plans.splice(before < 0 ? defs.plans.length : before, 0, { id: PLAN, slug: 'progression-francais-cp', grade: '1', subject: 'literacy', title: 'Français CP : progression sur {weeks} semaines', metaTitle: 'Français CP : progression annuelle en {units} séquences',
  metaDescription: 'Progression de français au CP : {units} séquences sur {weeks} semaines, des premiers sons aux premiers textes. Lecture, écriture cursive, dictées, vocabulaire, grammaire.', units: order.slice() });
if (process.argv.includes('--list')) { for (const u of made) for (const l of u.lessons) console.log(u.id.slice(8) + ' | ' + l.id + ' | ' + l.types.join(',') + ' | ' + (l.tool || '-') + ' | ' + (l.activity || '-') + ' | ' + (l.prefer || []).slice(0, 2).join(' ')); process.exit(0); }
fs.writeFileSync(path.join(REPO, DF), JSON.stringify(defs, null, 1) + '\n');
console.log(made.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + made.length + ' units written');

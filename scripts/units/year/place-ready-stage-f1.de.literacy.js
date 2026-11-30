#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-4 (2026-11-30): German Deutsch Klasse 1 to the whole year. The 42 new lessons of the
 * German year design (scripts/units/year/design.de.literacy.json, grade 1) whose pages are published: 30 on the pages
 * of batch DE-1 (Level Set yfa, G1-679 … G1-709), 12 on pages that were already published in German (the "exact"
 * matches of match.de.literacy.json).
 *
 * Where a lesson goes (the Stage E rule, PLAN.md 2026-11-26): into the unit of its design. A design unit that is not
 * live becomes a NEW unit (each has at least four lessons and takes no lesson out of a live unit): "Ankommen", "Die
 * ersten Buchstaben", "Neue Buchstaben bis Weihnachten", "Neue Laute nach Weihnachten", "Umlaute, Zwielaute und seltene
 * Buchstaben". The three live units keep every lesson where it is and get theirs appended (a live unit's check names
 * its lessons by number: no number moves); their descriptions change only their count of Stunden.
 * Every lesson has two real assets (units/gates.js P3): two pages, or a page and the classroom tool that models its
 * point, or a page and the hands-on routine of its teacher note (routine: true; notes/de-literacy-f1.js).
 * The letter lessons stand on 1:letter-sound-intro (one point, a lesson per pair of letters: #ids); Magnetbuchstaben,
 * Buchstabenwerkstatt and Diktat-Pult model it (added to tools.json here). The points come first:
 * scripts/units/year/add-points-f3a.literacy.js.
 *
 *   node scripts/units/year/place-ready-stage-f1.de.literacy.js            (refuses to run twice)
 *   node scripts/units/year/place-ready-stage-f1.de.literacy.js --list     (the lessons as JSON, for the note writer)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const file = (f) => path.join(REPO, f);
const read = (f) => fs.readFileSync(file(f), 'utf8');
const writeJsonLike = (f, raw, obj) => {   // keeps the file's indent and line ends
  const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
  let out = JSON.stringify(obj, null, indent); if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
  fs.writeFileSync(file(f), out + (raw.endsWith('\n') ? (raw.includes('\r\n') ? '\r\n' : '\n') : ''));
};
const LOC = 'de';
// L(key, types, tool, opts): key = point or point#id; tool = a key of tools.json or null (then routine: true)
const L = (key, types, tool, o = {}) => ({ key, types, tool, ...o });
const R = (key, types, design) => L(key, types, null, { routine: true, design });
const F = (id, type, tool, design) => L('1:letter-sound-intro#' + id, [type], tool, { design });
const TILES = 'letter-tiles', STUDIO = 'letter-studio';

// the live units: lessons appended at the END, in design order
const PLACE = {
  'g1-sounds-spelling-syllables': [R('1:syllable-vowel', ['G1-329'], 'Silbenkönige: Jede Silbe hat einen Selbstlaut')],
  'g1-reading-sentences-and-stories': [
    L('K:story-sequencing', ['K-379', 'K-381'], 'story-line', { design: 'Erzählen: zuerst, dann, zum Schluss' }),
    R('1:write-a-sentence', ['G1-708'], 'Einen Satz zu einem Bild schreiben'),
  ],
  'g1-words-and-how-they-work': [R('1:capital-nouns', ['G1-709'], 'Nomen schreibt man groß')],
};
const NEW_UNITS = [
  { before: 'g1-sounds-spelling-syllables', unit: { id: 'de1-ankommen', slug: 'ankommen-zuhoeren-erzaehlen-und-laute-hoeren-klasse-1', status: 'live', grade: '1', subject: 'literacy',
    title: 'Ankommen: zuhören, erzählen und Laute hören', metaTitle: 'Deutsch Klasse 1: Ankommen – zuhören, erzählen und Laute hören',
    metaDescription: 'Drei Wochen Deutsch Klasse 1: 7 Stunden zu Gesprächsregeln, dem Sprachenporträt, Schwungübungen, Reimen, Silben und Anlauten, jede mit Lehrerhinweis.', weeks: 3 },
    lessons: [
      R('1:talk-rules', ['G1-679'], 'Gesprächsregeln für unsere Klasse'),
      L('K:all-about-me-personal', ['K-323', 'K-345'], null, { design: 'Das bin ich: sich vorstellen' }),
      R('1:language-portrait', ['G1-680'], 'Meine Sprachen: das Sprachenporträt'),
      L('K:pre-writing-strokes', ['K-245', 'K-246'], null, { design: 'Schwungübungen: Linien, Bögen und Schleifen' }),
      L('K:rhyme', ['K-352', 'K-232'], null, { design: 'Reime hören und finden' }),
      L('K:count-syllables', ['K-233', 'K-234'], 'syllable-splitter', { design: 'Silben klatschen und zählen' }),
      L('K:beginning-sounds', ['K-221', 'K-228'], null, { design: 'Anlaute hören: die Anlauttabelle' }),
    ] },
  { before: 'g1-sounds-spelling-syllables', unit: { id: 'de1-erste-buchstaben', slug: 'die-ersten-buchstaben-m-a-l-i-o-s-e-r-klasse-1', status: 'live', grade: '1', subject: 'literacy',
    title: 'Die ersten Buchstaben: M, A, L, I, O, S, E und R', metaTitle: 'Deutsch Klasse 1: Die ersten Buchstaben M, A, L, I, O, S, E und R',
    metaDescription: 'Vier Wochen Deutsch Klasse 1: 8 Stunden zu den Buchstaben M, A, L, I, O, S, E und R, zu den ersten Silben, Merkwörtern und zum Zuhören bei einer Geschichte.', weeks: 4 },
    lessons: [
      F('m-und-a', 'G1-681', TILES, 'Die Buchstaben M m und A a'),
      F('l-und-i', 'G1-682', STUDIO, 'Die Buchstaben L l und I i'),
      L('1:word-families-syllable-reading#ma-mi-la-li', ['G1-683'], null, { routine: true, design: 'Ma, mi, la, li: die ersten Silben lesen' }),   // a routine, not the Lesemaschine: its Silbenteppich card set is Premium
      F('o-und-s', 'G1-684', TILES, 'Die Buchstaben O o und S s'),
      R('K:spoken-written-words', ['G1-685'], 'Buchstabe, Wort und Satz'),
      F('e-und-r', 'G1-686', STUDIO, 'Die Buchstaben E e und R r'),
      L('K:sight-words-reading', ['K-389', 'K-392'], 'heart-words', { design: 'Die ersten Merkwörter: ist, und, der, die, das',
        prefer: ['lernwoerter-k389-102-und', 'lernwoerter-leicht-k389-7-ist', 'lernwoerter-schwer-k389-205-das', 'lernwoerter-k392-104-die', 'lernwoerter-leicht-k392-3-der', 'lernwoerter-schwer-k392-207-ist'] }),   // only the five Merkwörter of the lesson (the first copies would hand out «mit», 2026-11-30 notes writer)
      R('K:story-questions', ['G1-687'], 'Eine Geschichte hören und verstehen'),
    ] },
  { before: 'g1-sounds-spelling-syllables', unit: { id: 'de1-buchstaben-bis-weihnachten', slug: 'neue-buchstaben-bis-weihnachten-klasse-1', status: 'live', grade: '1', subject: 'literacy',
    title: 'Neue Buchstaben bis Weihnachten: U, N, T, Ei, F, H, W und D', metaTitle: 'Deutsch Klasse 1: Neue Buchstaben bis Weihnachten',
    metaDescription: 'Vier Wochen Deutsch Klasse 1: 8 Stunden zu den Buchstaben U, N, T, Ei, F, H, W und D, zu lauttreuen Wörtern, einem Gedicht und zur Druckschrift auf der Lineatur.', weeks: 4 },
    lessons: [
      F('u-und-n', 'G1-688', TILES, 'Die Buchstaben U u und N n'),
      L('K:cvc-build', ['G1-689'], TILES, { design: 'Lauttreue Wörter bauen' }),
      F('t-und-ei', 'G1-690', STUDIO, 'Die Buchstaben T t und Ei ei'),
      L('K:word-picture-match', ['K-324'], 'picture-word-wall', { design: 'Wörter lesen: Wort und Bild verbinden', prefer: ['bildkarten-bauernhoftiere-k324-140', 'bildkarten-leicht-bauernhoftiere-k324-42', 'bildkarten-schwer-bauernhoftiere-k324-232'] }),   // farm animals at every level; K-347's first set (Grapefruit, Papaya …) is too hard for Klasse 1
      F('f-und-h', 'G1-691', TILES, 'Die Buchstaben F f und H h'),
      L('1:recite-poem', ['G1-692'], null, { routine: true, design: 'Ein Gedicht auswendig sprechen', prefer: ['reimwoerter-g1692', 'reimwoerter-leicht-g1692-9', 'reimwoerter-schwer-g1692-11'] }),   // one poem («Winter») at every level: the copies carry two poems (read from the live PDFs 2026-11-30)
      F('w-und-d', 'G1-693', STUDIO, 'Die Buchstaben W w und D d'),
      L('K:letter-formation', ['K-238'], STUDIO, { design: 'Druckschrift: Buchstaben auf der Lineatur', prefer: ['buchstaben-nachspuren-k238-14-m', 'buchstaben-nachspuren-leicht-k238-43-l', 'buchstaben-nachspuren-schwer-k238-65-d'] }),   // letters taught by then (the first copies show A–F and K-283 a, b, c, d: B and C come after Christmas)
    ] },
  { before: 'g1-sounds-spelling-syllables', unit: { id: 'de1-neue-laute-nach-weihnachten', slug: 'neue-laute-nach-weihnachten-klasse-1', status: 'live', grade: '1', subject: 'literacy',
    title: 'Neue Laute nach Weihnachten: Au, P, K, B, Sch, G, ch und Z', metaTitle: 'Deutsch Klasse 1: Neue Laute nach Weihnachten',
    metaDescription: 'Vier Wochen Deutsch Klasse 1: 7 Stunden zu Au, P, K, B, Sch, G, ch und Z, zum Bilderbuchkino, zum deutlichen Sprechen und zum Malen zu einer Geschichte.', weeks: 4 },
    lessons: [
      F('au-und-p', 'G1-694', TILES, 'Die Buchstaben Au au und P p'),
      F('k-und-b', 'G1-695', STUDIO, 'Die Buchstaben K k und B b'),
      R('K:pictures-and-words', ['G1-696'], 'Bilderbuchkino: Bild, Text und Ton'),
      F('sch-und-g', 'G1-697', TILES, 'Die Buchstaben Sch sch und G g'),
      F('ch-und-z', 'G1-698', STUDIO, 'Die Buchstabengruppe ch und der Buchstabe Z z'),
      R('1:similar-sounds', ['G1-699'], 'Deutlich sprechen: b oder p, d oder t, g oder k?'),
      R('K:story-who-where', ['G1-700'], 'Zu einer Geschichte malen: So stelle ich mir das vor'),
    ] },
  { before: 'g1-reading-sentences-and-stories', unit: { id: 'de1-umlaute-und-seltene-buchstaben', slug: 'umlaute-buchstabengruppen-und-seltene-buchstaben-klasse-1', status: 'live', grade: '1', subject: 'literacy',
    title: 'Umlaute, Buchstabengruppen und seltene Buchstaben', metaTitle: 'Deutsch Klasse 1: Umlaute, Buchstabengruppen und seltene Buchstaben',   // German review 2026-11-30: only eu/äu are Zwielaute
    metaDescription: 'Vier Wochen Deutsch Klasse 1: 8 Stunden zu Ä, Ö und Ü, eu, äu und J, ie und V, St und Sp, Pf und ck, ß, ng und nk, den seltenen Buchstaben und dem ganzen Abc.', weeks: 4 },
    lessons: [
      F('umlaute', 'G1-701', TILES, 'Die Umlaute Ä ä, Ö ö und Ü ü'),
      F('eu-aeu-und-j', 'G1-702', STUDIO, 'Eu eu, äu und J j'),
      F('ie-und-v', 'G1-703', TILES, 'ie und V v'),
      L('1:letter-sound-intro#st-und-sp', ['G1-704'], null, { routine: true, design: 'St st und Sp sp am Wortanfang' }),   // a routine: the Diktat-Pult's own word lists are Premium
      F('pf-und-ck', 'G1-705', STUDIO, 'Pf pf und ck'),
      F('ss-ng-und-nk', 'G1-706', TILES, 'ß, ng und nk'),
      F('x-y-qu-und-c', 'G1-707', STUDIO, 'Seltene Buchstaben: X x, Y y, Qu qu und C c'),
      L('K:alphabet-order', ['K-223', 'K-309'], null, { design: 'Das Abc: alle Buchstaben der Reihe nach' }),
    ] },
];
// the order of the plan's units after placing (the design's order)
const PLAN_ORDER = ['de1-ankommen', 'de1-erste-buchstaben', 'de1-buchstaben-bis-weihnachten', 'de1-neue-laute-nach-weihnachten', 'g1-sounds-spelling-syllables', 'de1-umlaute-und-seltene-buchstaben', 'g1-reading-sentences-and-stories', 'g1-words-and-how-they-work'];
// the tools that model a point they did not model before
const TOOLS = { 'letter-tiles': ['1:letter-sound-intro'], 'letter-studio': ['1:letter-sound-intro'] };
const COUNT_RE = /(\b)\d+( Stunden\b)/;

const toLesson = (x) => {
  const [point] = x.key.split('#');
  const l = { point };
  if (x.key !== point) l.id = x.key;
  l.types = x.types;
  if (x.prefer) l.prefer = x.prefer;
  l.tool = x.tool; l.activity = null;
  return l;
};
const allLessons = () => [...Object.entries(PLACE).flatMap(([u, list]) => list.map((x) => ({ loc: LOC, unit: u, ...x }))),
  ...NEW_UNITS.flatMap((n) => n.lessons.map((x) => ({ loc: LOC, unit: n.unit.id, newUnit: true, ...x })))];
if (process.argv.includes('--list')) { console.log(JSON.stringify(allLessons(), null, 1)); process.exit(0); }

const out = [];
const points = new Set(JSON.parse(read('frontend/content/teaching-graph/points.json')).points.map((p) => p.id));
{
  const f = 'frontend/content/teaching-graph/tools.json', raw = read(f), j = JSON.parse(raw);
  for (const [k, ps] of Object.entries(TOOLS)) { if (!j.tools[k]) throw new Error('no tool ' + k); for (const p of ps) { if (j.tools[k].points.includes(p)) throw new Error(k + ' models ' + p + ' already: this script ran before'); j.tools[k].points.push(p); } }
  out.push([f, raw, j]);
}
const f = 'frontend/content/units/defs/' + LOC + '.json'; const raw = read(f); const defs = JSON.parse(raw);
const keyOf = (l) => l.id || l.point;
const all = new Set(defs.units.flatMap((u) => u.lessons.map(keyOf)));
const fresh = (l) => { if (all.has(keyOf(l))) throw new Error(keyOf(l) + ' is placed already: this script ran before'); all.add(keyOf(l)); if (!points.has(l.point)) throw new Error(l.point + ' is no teaching point (run add-points-f3a.literacy.js first)'); return l; };
for (const [uid, list] of Object.entries(PLACE)) {
  const u = defs.units.find((x) => x.id === uid); if (!u) throw new Error('no unit ' + uid);
  for (const x of list) u.lessons.push(fresh(toLesson(x)));
  const t = u.metaDescription.replace(COUNT_RE, '$1' + u.lessons.length + '$2');
  if (t === u.metaDescription || !t.includes(' ' + u.lessons.length + ' ')) throw new Error(uid + ': the count of "' + u.metaDescription + '" did not change');
  if (t.length < 110 || t.length > 170) throw new Error(uid + ': a description of ' + t.length + ' characters: ' + t);
  u.metaDescription = t;
}
for (const n of NEW_UNITS) {
  if (defs.units.some((x) => x.id === n.unit.id)) throw new Error(n.unit.id + ' exists: this script ran before');
  const u = { ...n.unit, lessons: n.lessons.map((x) => fresh(toLesson(x))) };
  if (u.lessons.length < 4) throw new Error(u.id + ': fewer than four lessons');
  const m = u.metaDescription;
  if (!m.includes(' ' + u.lessons.length + ' Stunden') || m.length < 110 || m.length > 170 || u.metaTitle.length > 70) throw new Error(u.id + ': its description (' + m.length + ') or meta title (' + u.metaTitle.length + ')');
  const at = defs.units.findIndex((x) => x.id === n.before); if (at < 0) throw new Error('no unit ' + n.before);
  defs.units.splice(at, 0, u);
}
const plan = defs.plans.find((p) => p.subject === 'literacy' && p.grade === '1'); if (!plan) throw new Error('no literacy plan of Klasse 1');
for (const id of plan.units) if (!PLAN_ORDER.includes(id)) throw new Error('plan unit ' + id + ' is not in PLAN_ORDER');
plan.units = PLAN_ORDER.slice();
out.push([f, raw, defs]);
// the design rows
const marks = new Map(allLessons().map((x) => [x.design, x.key]));
const df = 'scripts/units/year/design.' + LOC + '.literacy.json'; const draw = read(df); const d = JSON.parse(draw);
let marked = 0;
for (const u of d['1'].units) for (const l of u.lessons) if (l.new && !l.placed && marks.has(l.title)) { l.placed = marks.get(l.title); marked++; }
if (marked !== marks.size) throw new Error('marked ' + marked + ' design rows of ' + marks.size + ' (a design title differs)');
out.push([df, draw, d]);
for (const [ff, r, obj] of out) writeJsonLike(ff, r, obj);
console.log(LOC + ': ' + defs.units.reduce((n, u) => n + u.lessons.length, 0) + ' lessons in ' + defs.units.length + ' units; Klasse 1 Deutsch: ' + plan.units.length + ' units, ' + plan.units.reduce((n, id) => n + defs.units.find((x) => x.id === id).lessons.length, 0) + ' lessons');

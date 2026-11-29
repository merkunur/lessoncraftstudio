#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-3 (2026-11-29): the teaching points of the German and Swedish literacy pages of the
 * first two batches (DE-1: German Klasse 1, Level Set yfa; SV-A: Swedish förskoleklass and åk 1, Level Set yfb).
 * Every worksheet type sits under a point (content-graph gate G2), so a batch maps its types when it is committed;
 * the lessons on these points are placed with the grade's units (F-4).
 *
 * New points (cross-language; a lesson hands out only pages of its own point, so each point is the one the lesson of
 * the year design will stand on):
 *   1:talk-rules           G1-679 Gesprächsregeln für unsere Klasse
 *   1:language-portrait    G1-680 Meine Sprachen: das Sprachenporträt
 *   1:letter-sound-intro   the 19 German Fibel sheets (G1-681 … G1-707) and the 9 Swedish åk 1 letter sheets
 *                          (G1-710, 711, 714, 716, 719, 720, 724, 725, 727): letters one by one in the order of the
 *                          class's reading scope (scripts/readers/scope.{de,sv}.js)
 *   1:recite-poem          G1-692 Ein Gedicht auswendig sprechen
 *   1:similar-sounds       G1-699 Deutlich sprechen: b oder p, d oder t, g oder k?
 *   1:write-a-sentence     G1-708 Einen Satz zu einem Bild schreiben
 *   1:capital-nouns        G1-709 Nomen schreibt man groß
 * Existing points take the other types (MAP below): each is the point whose skill the page practises exactly.
 *
 * Curriculum rows: the language's national framework gets the line the native designer gave the lesson (KMK Deutsch
 * for German, Lgr22 svenska for Swedish), "teaches". The German state curricula (de-by, de-nw, de-sn) and every other
 * language say "not yet read against this curriculum": the F-4 note writers read them with the units.
 *
 *   node scripts/units/year/add-points-f3a.literacy.js      (refuses to run twice)
 * Then: node scripts/teaching-graph/build-points.js · every scripts/curricula/build-<x>.js · scripts/teaching-graph/gates.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const file = (f) => path.join(REPO, f);
const read = (f) => fs.readFileSync(file(f), 'utf8');
const jsonLike = (raw, obj) => {   // keeps the file's indent and line ends
  const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
  let out = JSON.stringify(obj, null, indent); if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
  return out + (/\r?\n$/.test(raw) ? (raw.includes('\r\n') ? '\r\n' : '\n') : '');
};
const SL = 'Speaking and Listening', RF = 'Reading: Foundational Skills', PA = 'Phonological Awareness', W = 'Writing', L = 'Language';
const DE_FIBEL = ['G1-681', 'G1-682', 'G1-684', 'G1-686', 'G1-688', 'G1-690', 'G1-691', 'G1-693', 'G1-694', 'G1-695', 'G1-697', 'G1-698', 'G1-701', 'G1-702', 'G1-703', 'G1-704', 'G1-705', 'G1-706', 'G1-707'];
const SV_LETTERS = ['G1-710', 'G1-711', 'G1-714', 'G1-716', 'G1-719', 'G1-720', 'G1-724', 'G1-725', 'G1-727'];
// rows: per language, the framework line of the lesson (the designer's standard)
const POINTS = [
  { tp: '1:talk-rules', grade: '1', strand: SL, code: 'SL.1.1.a', types: ['G1-679'], after: '1:book-talk', rows: { de: 'D.1.3.2' },
    skill: 'Agree on rules for talking in a group (raise a hand, look at and listen to the speaker, let others finish, speak quietly), keep them in a talking circle, and judge how well the class kept them' },
  { tp: '1:language-portrait', grade: '1', strand: SL, code: 'READINESS:language-awareness', types: ['G1-680'], after: '1:talk-rules', rows: { de: 'D.5.3.1' },
    skill: 'Show the languages one speaks in a language portrait (a colour for each language in a body outline), tell about them, and learn which languages the class speaks' },
  { tp: '1:letter-sound-intro', grade: '1', strand: RF, code: 'RF.K.3.a (G1)', types: DE_FIBEL.concat(SV_LETTERS), after: '1:rhyming', rows: { de: 'D.3.1.3', sv: 'SV.1-3.1.1' },
    skill: 'Learn new letters and letter groups one by one in the order of the class\'s reading scope: the sound, the capital and the small letter, pictures that begin with or hold the sound, and syllables and words made only of letters taught so far' },
  { tp: '1:recite-poem', grade: '1', strand: SL, code: 'READINESS:recite', types: ['G1-692'], after: '1:language-portrait', rows: { de: 'D.4.5.2' },
    skill: 'Learn a short poem by heart, line by line with picture cues, and say it aloud' },
  { tp: '1:similar-sounds', grade: '1', strand: PA, code: 'READINESS:sound-pairs', types: ['G1-699'], after: '1:first-middle-last-sound', rows: { de: 'D.5.7.1' },
    skill: 'Hear and say apart the sound pairs b and p, d and t, g and k at the start and in the middle of a word' },
  { tp: '1:write-a-sentence', grade: '1', strand: W, code: 'L.1.1.j (G1)', types: ['G1-708'], after: '1:story-writing', rows: { de: 'D.2.4.1' },
    skill: 'Write one complete sentence about a picture, with a capital letter at the start and an end mark' },
  { tp: '1:capital-nouns', grade: '1', strand: L, code: 'READINESS:capital-nouns', types: ['G1-709'], after: '1:capitals-names-days-months', rows: { de: 'D.2.2.4' },
    skill: 'Tell nouns from other words with the article test (der, die, das) and write every noun with a capital letter' },
];
const MAP = {
  'G1-683': '1:word-families-syllable-reading', 'G1-685': 'K:spoken-written-words', 'G1-687': 'K:story-questions', 'G1-689': 'K:cvc-build',
  'G1-696': 'K:pictures-and-words', 'G1-700': 'K:story-who-where',
  'K-729': 'K:onset-rime-blend', 'K-730': 'K:beginning-sounds', 'K-731': 'K:beginning-sounds', 'K-733': 'K:beginning-sounds',
  'K-732': 'K:segment-phonemes', 'K-734': 'K:cvc-build',
  'G1-712': '1:tricky-words-said-was-of-could', 'G1-717': '1:tricky-words-said-was-of-could', 'G1-721': '1:tricky-words-said-was-of-could', 'G1-728': '1:tricky-words-said-was-of-could',
  'G1-713': 'K:word-picture-match', 'G1-715': '1:blends-start', 'G1-718': 'K:capital-letter', 'G1-722': 'K:read-decodable-text',
  'G1-723': '1:spell-picture-words', 'G1-726': 'K:letter-identification', 'G1-729': '1:long-or-short-vowel', 'G1-730': 'K:spaces-between-words',
};
const UNREAD = 'not yet read against this curriculum';
const REVIEW = 'Stage F-3, 2026-11-29: the line the native designer of the year gave the lesson (design.<loc>.literacy.json); the F-4 note writer reads it again with the unit';

const out = [];
const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) { if (existing.has(p.tp) || j.points.some((x) => x.tp === p.tp)) throw new Error(p.tp + ' exists: this script ran before'); j.points.push({ tp: p.tp, grade: p.grade, strand: p.strand, code: p.code, skill: p.skill }); }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    const list = j.subjects.literacy[p.grade]; if (!Array.isArray(list)) throw new Error('order: no literacy list of grade ' + p.grade);
    const i = list.indexOf(p.after); if (i < 0) throw new Error('order: grade ' + p.grade + ' has no ' + p.after);
    list.splice(i + 1, 0, p.tp);
  }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) all[t] = p.tp;
  for (const [t, tp] of Object.entries(all)) { if (j.types[t]) throw new Error(t + ' is listed already'); j.types[t] = tp; }
  out.push([f, jsonLike(raw, j)]);
}
const curricula = fs.readdirSync(file('frontend/content/curricula')).filter((d) => fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)));
for (const c of curricula) {
  const f = `frontend/content/curricula/${c}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  const fw = JSON.parse(read(`frontend/content/curricula/${c}/framework.json`));
  const ids = new Set(JSON.stringify(fw).match(/"id":\s*"[^"]+"/g).map((x) => x.replace(/"id":\s*"/, '').slice(0, -1)));
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(c + ': ' + p.tp + ' is authored already');
    const line = p.rows[c];   // only the national framework of the language (de, sv) gets a row now
    if (line) {
      if (!ids.has(line)) throw new Error(c + ' ' + p.tp + ': ' + line + ' is not in framework.json');
      holder[p.tp] = { rows: [{ id: line, rel: 'teaches' }], why: 'The ' + (c === 'de' ? 'German' : 'Swedish') + ' year design of literacy teaches this point with a lesson on ' + line + '.', review: REVIEW };
    } else {
      holder[p.tp] = { none: UNREAD, why: 'The point was added on 2026-11-29 for the German and Swedish literacy year designs (Stage F-3); ' + (c.startsWith('de-') ? 'the German note writer reads this state curriculum with the units (F-4).' : 'no unit of this language teaches it yet. Read it again when one does.'), review: REVIEW };
    }
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + POINTS.length + ' (' + POINTS.map((p) => p.tp).join(', ') + '); types mapped: ' + (Object.keys(MAP).length + POINTS.reduce((a, p) => a + p.types.length, 0)) + '; curricula: ' + curricula.length);

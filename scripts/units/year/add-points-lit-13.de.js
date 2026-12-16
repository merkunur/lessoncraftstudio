#!/usr/bin/env node
/**
 * Daily Teaching System, German Deutsch Klasse 1-3 (Batch DE-LIT-B, G5b, 2026-12-16): the teaching points of the German
 * pages G1-903, G2-887 … G2-892 and G3-970 … G3-986 (types/_shared/lit-de-litb.js). Same shape as add-points-lit-k.de.js.
 * Every page goes to ONE point:
 *
 *   NEW   the six points the adapted German year needed and the graph did not have (YEAR-ADAPT.de.literacy.md §5, NEEDS
 *         de-lit-6 … de-lit-11): unstressed endings -el/-er/-en, the Erweiterungsprobe, the Elfchen, adjectives with -ig
 *         and -lich, the Nomentreppe, comparing languages;
 *   MAP   each German twin onto the point of the English page it stands in for (G2-888 for G2-576/G2-577 under
 *         2:story-beginning-ending, …).
 *
 * It writes extra-points.json and type-additions.json (each read and written in one pass, at the moment of writing, so a
 * builder working beside it keeps its own entries). The curriculum lines of the six NEW points are not written here
 * (frontend/content/curricula/ is outside this batch): the crosswalks get them with the next curriculum pass.
 *
 *   node scripts/units/year/add-points-lit-13.de.js      (refuses to run twice)
 * Then: node scripts/teaching-graph/build-points.js · scripts/teaching-graph/gates.js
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
const LA = 'Language', WR = 'Writing';
const P = (tp, strand, code, type, skill) => ({ tp, grade: tp.split(':')[0], strand, code, types: [type], skill });
const POINTS = [
  P('2:unstressed-endings', LA, 'L.2.2', 'G2-891', 'Spell words that end in an unstressed syllable with -el, -er or -en (Tafel, Eimer, Besen): swing the syllables and speak the last one clearly, because the e is hardly heard'),
  P('2:expansion-test', LA, 'L.2.1.F', 'G2-892', 'Make a short sentence more exact with the Erweiterungsprobe: ask where, when and how, add a word group that answers, and find those word groups in a longer sentence'),
  P('3:elfchen', WR, 'L.3.3.A', 'G3-983', 'Write an Elfchen, a poem of eleven words in five lines (1-2-3-4-1: a colour, a thing, where or how it is, what I think or do, a closing word), and check a poem against that plan'),
  P('3:adjective-suffixes-ig-lich', LA, 'L.3.4.B', 'G3-984', 'Make adjectives from nouns with -ig and -lich (sonnig, freundlich), use them in a sentence, and decide between g and ch at the end by lengthening the word (der hungrige Hund)'),
  P('3:noun-staircase', LA, 'L.3.1.A', 'G3-985', 'Find nouns, feelings and ideas too, with the Nomentreppe: a word that takes an article and an adjective in front is a noun and starts with a capital letter'),
  P('3:compare-languages', LA, 'DE:compare-languages', 'G3-986', 'Compare a word in German with English, Dutch, Swedish and the family language: find the words that look alike and tell what is the same and what is different'),
];
const MAP = {
  'G1-903': '1:finger-spaces-neat-printing',    // twin of G1-883
  'G2-887': '1:story-or-information',           // twin of G1-792
  'G2-888': '2:story-beginning-ending',         // twin of G2-576 / G2-577
  'G2-889': '2:two-versions-of-a-tale',         // twin of G2-580 / G2-581
  'G2-890': '2:check-spelling-in-a-dictionary', // twin of G2-775
  'G3-970': '3:literal-nonliteral',             // twin of G3-576
  'G3-971': '3:joining-words',                  // twin of G3-520 / G3-521
  'G3-972': '3:abc-order-third-letter',         // twin of G3-937
  'G3-973': '3:context-clues',                  // twin of G3-540 / G3-541
  'G3-974': '3:take-notes-and-sort',            // twin of G3-556 / G3-557
  'G3-975': '3:maps-diagrams-photos',           // twin of G3-510 / G3-511
  'G3-976': '3:listen-for-main-idea',           // twin of G3-833
  'G3-977': '3:time-words-in-stories',          // twin of G3-568 / G3-569
  'G3-978': '2:fable-lesson',                   // twin of G2-528 / G2-529
  'G3-979': '3:kinds-of-traditional-tales',     // twin of G3-943
  'G3-980': '3:setting-shapes-plot',            // twin of G3-942
  'G3-981': '3:two-books-one-author',           // twin of G3-577 / G3-578
  'G3-982': '3:chapter-book-log',               // twin of G3-950
};

const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json');
const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
const want = ['G1-903']; for (let n = 887; n <= 892; n++) want.push('G2-' + n); for (let n = 970; n <= 986; n++) want.push('G3-' + n);
const missing = want.filter((t) => !all[t]); if (missing.length || Object.keys(all).length !== want.length) throw new Error('types not covered exactly: ' + missing.join(' '));
// read-modify-write, each file at once
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) { if (existing.has(p.tp) || j.points.some((x) => x.tp === p.tp)) throw new Error(p.tp + ' exists: this script ran before'); j.points.push({ tp: p.tp, grade: p.grade, strand: p.strand, code: p.code, skill: p.skill }); }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  for (const [t, tp] of Object.entries(all)) { if (j.types[t]) throw new Error(t + ' is listed already'); j.types[t] = tp; }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
console.log('points added: ' + POINTS.length + '; types mapped: ' + Object.keys(all).length + ' (' + Object.keys(MAP).length + ' onto existing points)');

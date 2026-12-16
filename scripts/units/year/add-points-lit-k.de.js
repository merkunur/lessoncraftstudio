#!/usr/bin/env node
/**
 * Daily Teaching System, German Vorschule Deutsch (Batch DE-LIT-A, G5b, 2026-12-16): the teaching points of the German
 * Vorschule pages K-903 … K-920 (types/_shared/vk-de-lit.js). Same shape as add-points-su.de.js. Every page goes to ONE
 * point:
 *
 *   NEW   the four points the adapted Vorschule year needed and the graph did not have (YEAR-ADAPT.de.literacy.md §4:
 *         de-lit-1, de-lit-2, de-lit-3, de-lit-5): listening to noises, long and short words, print around us, dictating
 *         a story;
 *   MAP   de-lit-4 onto K:bilingual-cards, and each German twin onto the point of the English page it stands in for
 *         (K-908 for K-681 under K:onset-rime-blend, …).
 *
 * It writes extra-points.json and type-additions.json (each read and written in one pass, at the moment of writing, so a
 * builder working beside it keeps its own entries). The curriculum lines of the four NEW points are not written here
 * (frontend/content/curricula/ is outside this batch): the crosswalks get them with the next curriculum pass.
 *
 *   node scripts/units/year/add-points-lit-k.de.js      (refuses to run twice)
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
const PA = 'Phonological Awareness', RF = 'Reading: Foundational Skills', WR = 'Writing';
const P = (tp, strand, type, skill) => ({ tp, grade: 'K', strand, types: [type], skill });
const POINTS = [
  P('K:listening-to-noises', PA, 'K-903', 'Listen closely to everyday noises (animals, instruments, vehicles, things at home), tell what makes a noise and the order of two noises heard one after the other'),
  P('K:long-and-short-words', PA, 'K-904', 'Clap the syllables of two or three picture words and tell which word is longer, even when the longer word names the smaller thing'),
  P('K:print-around-us', RF, 'K-905', 'Find writing in the child\'s world (signs, packages, letters, books), tell what it is for, and make a shopping list in scribble or first letters'),
  P('K:dictate-a-story', WR, 'K-907', 'Draw an experience or a story, tell it, and watch an adult write it word for word; point along as it is read back (beginning, middle and end)'),
];
const MAP = {
  'K-906': 'K:bilingual-cards',                 // de-lit-4: a thing in German and in the family language
  'K-908': 'K:onset-rime-blend',                // twin of K-681
  'K-909': 'K:two-meanings',                    // twin of K-684 (Teekesselchen)
  'K-910': 'K:rhyme-and-beat-in-poems',         // twin of K-834
  'K-911': 'K:how-many-words',                  // twin of K-835
  'K-912': 'K:syllable-blend-take-away-swap',   // twin of K-836
  'K-913': 'K:picture-dictionary',              // twin of K-838
  'K-914': 'K:same-or-different-words',         // twin of K-876
  'K-915': 'K:two-words-make-one',              // twin of K-877
  'K-916': 'K:push-the-sounds',                 // twin of K-878
  'K-917': 'K:left-to-right',                   // twin of K-667
  'K-918': 'K:spoken-written-words',            // twin of K-669
  'K-919': 'K:opinion-favorite-why',            // twin of K-674
  'K-920': 'K:small-moment-draw-write',         // twin of K-678
};
const code = (tp) => 'READINESS:' + tp.split(':')[1];

const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json');
const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
const want = []; for (let n = 903; n <= 920; n++) want.push('K-' + n);
const missing = want.filter((t) => !all[t]); if (missing.length || Object.keys(all).length !== want.length) throw new Error('types not covered exactly: ' + missing.join(' '));
// read-modify-write, each file at once
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) { if (existing.has(p.tp) || j.points.some((x) => x.tp === p.tp)) throw new Error(p.tp + ' exists: this script ran before'); j.points.push({ tp: p.tp, grade: p.grade, strand: p.strand, code: code(p.tp), skill: p.skill }); }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  for (const [t, tp] of Object.entries(all)) { if (j.types[t]) throw new Error(t + ' is listed already'); j.types[t] = tp; }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
console.log('points added: ' + POINTS.length + '; types mapped: ' + Object.keys(all).length + ' (' + Object.keys(MAP).length + ' onto existing points)');

#!/usr/bin/env node
/**
 * Daily Teaching System, German Kita Themen (Batch DE-KITA, G5, 2026-12-16): the teaching points of the fifteen German
 * Kita pages K-984 … K-998 (types/_shared/kita-de.js; the NEEDS rows de-p-1 … de-p-15 of
 * docs/daily-teaching-system/year/YEAR-ADAPT.de.kita-themen.md). Same shape as add-points-su-k.de.js. Every page goes to
 * ONE new point, the point the German Kita list frontend/content/units/lists/de-kita-themen.json already names
 * ("P:harvest-table-count" …). The points are Kita (pre-school) lessons: the graph's grades are K, 1, 2, 3, so they carry
 * grade K, like the Vorschule points of DE-SU-A.
 *
 * The fifteen English types made German in this batch (K-768 … K-890, a German page added to the same type) keep their
 * points: nothing to write.
 * It writes extra-points.json, type-additions.json and order.json (each read and written in one pass, at the moment of
 * writing, so a builder working beside it keeps its own entries): order.json lists every point of a subject per grade,
 * so each new point is added at the end of the K list of its subject. The curriculum lines of the new points are not
 * written here (frontend/content/curricula/ is outside this batch): they are in the list (field "line").
 *
 *   node scripts/units/year/add-points-kita.de.js      (refuses to run twice)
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
const P = (tp, strand, type, skill) => ({ tp, grade: 'K', strand, types: [type], skill });
const POINTS = [
  P('P:harvest-table-count', 'Counting & Cardinality', 'K-984', 'Count up to five things of one kind on the harvest table (Erntedank), count one kind among two, and tell which of two baskets holds more'),
  P('P:saint-martin-story', 'Reading: Literature', 'K-985', 'Retell the legend of Saint Martin in order from three to five pictures (Martin rides, sees the freezing man, shares his cloak, the man is warm; the lantern walk)'),
  P('P:lantern-patterns', 'Patterning', 'K-986', 'Continue a pattern of lanterns (AB, then ABC, AAB, ABB, AABB) by naming what comes next, and make up a pattern of their own'),
  P('P:baking-steps', 'Science', 'K-987', 'Put the steps of baking biscuits in order (wash hands, knead, roll out, cut out, bake), say why only an adult opens the oven, and count the biscuits on the tray'),
  P('P:advent-wreath-count', 'Counting & Cardinality', 'K-988', 'Count the burning candles of the Advent wreath (1 to 4), draw as many flames as a die shows, and say how many burn next Sunday (one more)'),
  P('P:boot-pairs', 'Measurement & Data', 'K-989', 'Find the two boots of a pair by colour, pattern, number of marks and cuff (Nikolaus: the boots put out on 5 December)'),
  P('P:snow-tracks', 'Science — Animals', 'K-990', 'Tell who left a track in the snow (bird, hare, fox, cat, deer, child) from the shape of the prints, and follow a trail with a finger'),
  P('P:dressing-order', 'Science / Health', 'K-991', 'Put clothes on in the order that works (underpants before trousers before shoes; vest, jumper, jacket, gloves) and choose clothes for cold weather'),
  P('P:carnival-mask-mirror', 'Geometry', 'K-992', 'Find the half that mirrors a carnival mask (colours, shapes, squares of a grid) and colour the other half the same way'),
  P('P:carnival-word-cards', 'Vocabulary', 'K-993', 'Name the things of Fasching on picture cards with their article (die Maske, der Umhang), tell them from the things of other festivals, and play memory'),
  P('P:fire-brigade-kit', 'Science', 'K-994', 'Tell what the fire brigade needs (ladder, hose, extinguisher, helmet), sort tools to the fire brigade, the bakery and the doctor, and know that fire is for adults and 112 calls help'),
  P('P:easter-egg-patterns', 'Patterning', 'K-995', 'Continue the pattern on an Easter egg (AB, then ABC, AAB, ABB), find the two eggs that are the same, and design a pattern of their own'),
  P('P:caterpillar-to-butterfly', 'Science — Animals', 'K-996', 'Put the life cycle of a butterfly in order (eggs, caterpillar, pupa, butterfly) as a line and as a circle, and say what a real caterpillar eats'),
  P('P:be-seen', 'Physical Science', 'K-997', 'Tell who a driver sees better in the dark (light clothes, a reflector) and what helps to be seen (safety vest, reflector, torch)'),
  P('P:forest-bingo', 'Life Science', 'K-998', 'Look for and tick what they find on a forest day (cone, oak leaf, moss, beetle, snail …), keep a tally, and know that mushrooms are only looked at'),
];
const code = (tp) => 'READINESS:' + tp.split(':')[1];

const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json');
const all = {}; for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
const want = []; for (let n = 984; n <= 998; n++) want.push('K-' + n);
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
{
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    const subject = strands[p.strand][1];
    const list = (j.subjects[subject] || {})[p.grade];
    if (!list) throw new Error(p.tp + ': order.json has no ' + subject + ' ' + p.grade + ' list');
    if (list.includes(p.tp)) throw new Error(p.tp + ' is in order.json already');
    list.push(p.tp);
  }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
console.log('points added: ' + POINTS.length + '; types mapped: ' + Object.keys(all).length);

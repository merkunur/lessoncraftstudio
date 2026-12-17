#!/usr/bin/env node
/**
 * Daily Teaching System, German Sachunterricht Klasse 2 (Batch DE-SU-C, G5, 2026-12-17): the teaching points of the ten
 * German Klasse-2 Sachunterricht pages G2-900 … G2-909 (types/_shared/su-de-2c.js; the NEEDS rows de-su-24, de-su-25,
 * de-su-36 … de-su-42 and de-su-52 of frontend/content/units/lists/de-sachunterricht-add.json) and of the six German twins
 * G2-910 … G2-915 (an English page whose content is US-shaped, made again for Germany: New Year's Eve for New Year's Day,
 * German history for US history on the timeline and in past-present-future, the hand as a portion measure, euros for
 * dollars). Same shape as add-points-su-1.de.js. Every page goes to ONE point:
 *
 *   NEW   the six points the German Klasse-2 year needed and the graph did not have; their ids are the ones the list rows
 *         already name (2:clean-air, 2:famous-buildings, 2:thermometer-celsius, 2:doctor-or-dentist, 2:class-flea-market,
 *         2:german-holidays);
 *   MAP   the four NEEDS rows whose point the graph already has (the list row names it: 2:plants-light-water,
 *         1:prices-market, 1:folktales-and-legends, 1:test-two-rafts), and each twin onto the point of the English page it
 *         stands in for (G2-910 under 1:family-celebrations-traditions, …).
 *
 * The made-German grade-2 pages (a German page added to an existing type) keep their points: nothing to write.
 * It writes extra-points.json, type-additions.json and order.json (each read and written in one pass, at the moment of
 * writing, so a builder working beside it keeps its own entries). The curriculum lines of the NEW points are not written
 * here (frontend/content/curricula/ is outside this batch): each list row carries its lines ("line"), and the crosswalks
 * get them with the next curriculum pass.
 *
 *   node scripts/units/year/add-points-su-2.de.js      (refuses to run twice)
 * It also places each new point in the grade-2 teaching order (order.json, ORDER below).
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
const SS = 'Social Studies', HE = 'Health', ES = 'Earth Science', PS = 'Physical Science';
const P = (tp, strand, type, skill) => ({ tp, grade: '2', strand, types: [type], skill });
const POINTS = [
  P('2:clean-air', ES, 'G2-900', 'Sort everyday actions into those that make the air dirty (car exhaust, burning leaves, wood or coal, an engine left running) and those that keep it clean (cycling, walking, planting trees, wind and solar power), and tell why clean air matters for people, animals and plants'),
  P('2:famous-buildings', SS, 'G2-901', 'Match old buildings of the home region (castle, town wall, town hall, mill, bridge) to what they were built for, name the parts of a castle (battlements, moat, drawbridge, keep) and tell what an old building tells us about life long ago'),
  P('2:thermometer-celsius', PS, 'G2-902', 'Read a thermometer in degrees Celsius, including below zero, match known temperatures (0 °C water freezes, about 20 °C in the classroom, 37 °C a healthy body, 100 °C water boils) and record and order a week of readings'),
  P('2:doctor-or-dentist', HE, 'G2-904', 'Tell when a child goes to the paediatrician, when to the dentist and when grown-ups help at home, name what to bring (health insurance card, vaccination record, the yellow check-up booklet) and put the steps of a visit in order'),
  P('2:class-flea-market', SS, 'G2-906', 'Run a class flea market: read price tags in euros, find the cheapest and the dearest thing, add prices, give change from 5 € or 10 € and agree on what the class spends the money on'),
  P('2:german-holidays', SS, 'G2-908', 'Put the public holidays of the year in order (New Year, Easter, 1 May, Whitsun, 3 October, Christmas), match each to its date and to why it is celebrated, and know that some holidays differ between the Länder'),
];
const MAP = {
  'G2-903': '2:plants-light-water',              // de-su-37: Der Kresse-Versuch
  'G2-905': '1:prices-market',                   // de-su-39: Einkaufen auf dem Wochenmarkt
  'G2-907': '1:folktales-and-legends',           // de-su-41: Der Rattenfänger von Hameln
  'G2-909': '1:test-two-rafts',                  // de-su-52: Flöße im Test
  'G2-910': '1:family-celebrations-traditions',  // twin of G1-845 (Silvester)
  'G2-911': '2:past-present-future',             // twin of G2-831
  'G2-912': '2:make-a-timeline',                 // twin of G2-832
  'G2-913': '1:portion-size',                    // twin of G1-832 (the hand as a measure)
  'G2-914': '1:choices-when-we-buy',             // twin of G1-901 (euros)
  'G2-915': '1:saving-goal',                     // twin of G1-668 (euros)
};
// where each new point goes in the grade-2 teaching order: [subject, point, the point it follows]
const ORDER = [
  ['science', '2:clean-air', '2:save-water-energy'],
  ['science', '2:thermometer-celsius', '2:natural-or-human-made'],
  ['social', '2:famous-buildings', '2:landmarks'],
  ['social', '2:class-flea-market', '2:class-market'],
  ['social', '2:german-holidays', '2:why-we-celebrate'],
  ['health', '2:doctor-or-dentist', '2:nurse-doctor-dentist'],
];
if (ORDER.length !== POINTS.length || POINTS.some((p) => !ORDER.some((o) => o[1] === p.tp))) throw new Error('ORDER does not place every new point once');
const code = (tp) => 'DE:' + tp.split(':')[1];

const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json');
const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
const want = []; for (let n = 900; n <= 915; n++) want.push('G2-' + n);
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
  // the teaching order (order.json, grade 2 of the subject each strand belongs to): each new point after the point it follows
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  for (const [sub, tp, after] of ORDER) {
    const row = j.subjects[sub] && j.subjects[sub]['2']; if (!row) throw new Error('order.json: no ' + sub + ' grade 2');
    if (row.includes(tp)) throw new Error(tp + ' is in order.json already');
    const i = row.indexOf(after); if (i < 0) throw new Error('order.json ' + sub + '/2: no ' + after);
    row.splice(i + 1, 0, tp);
  }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
console.log('points added: ' + POINTS.length + '; types mapped: ' + Object.keys(all).length + ' (' + Object.keys(MAP).length + ' onto existing points)');

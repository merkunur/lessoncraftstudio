#!/usr/bin/env node
/**
 * Daily Teaching System, German Sachunterricht Klasse 1 (Batch DE-SU-B, G5, 2026-12-16): the teaching points of the nine
 * German Klasse-1 Sachunterricht pages G1-951 … G1-959 (types/_shared/su-de-1b.js; the NEEDS rows de-su-19 … de-su-23 and
 * de-su-32 … de-su-35 of frontend/content/units/lists/de-sachunterricht-add.json) and of the German twin G1-950 (G1-839
 * "My Emergency Card" made again for Germany: 112, the Vorwahl). Same shape as add-points-su-k.de.js. Every page goes to
 * ONE point:
 *
 *   NEW   the nine points the German Klasse-1 year needed and the graph did not have; their ids are the ones the list rows
 *         already name (1:conifers, 1:migrating-birds, … 1:our-town-places);
 *   MAP   the twin onto the point of the English page it stands in for (G1-950 under 1:grown-ups-phone-number).
 *
 * The made-German grade-1 pages (a German page added to an existing type) keep their points: nothing to write.
 * It writes extra-points.json, type-additions.json and order.json (each read and written in one pass, at the moment of writing, so a
 * builder working beside it keeps its own entries). The curriculum lines of the NEW points are not written here
 * (frontend/content/curricula/ is outside this batch): each list row carries its lines ("line"), and the crosswalks get
 * them with the next curriculum pass.
 *
 *   node scripts/units/year/add-points-su-1.de.js      (refuses to run twice)
 * It also places each new point in the grade-1 teaching order (order.json, ORDER below).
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
const SAFE = 'Social Studies / Safety', HE = 'Health', NU = 'Health — Nutrition', PL = 'Science — Plants', AN = 'Science — Animals',
  SS = 'Social Studies';
const P = (tp, strand, type, skill) => ({ tp, grade: '1', strand, types: [type], skill });
const POINTS = [
  P('1:conifers', PL, 'G1-951', 'Tell spruce, pine and fir apart by their needles (short and prickly, long in pairs, soft with two white stripes underneath), their cones (hanging, upright) and their trunk, and match twig and cone to the tree'),
  P('1:migrating-birds', AN, 'G1-952', 'Sort native birds into those that fly south in autumn (stork, swallow, cuckoo, crane) and those that stay through the winter (blackbird, blue tit, sparrow, magpie), and tell why the migrants leave (no insects in winter)'),
  P('1:my-body-belongs-to-me', SAFE, 'G1-953', 'Name the parts of the body with the right words, including the private parts; know that my body belongs to me, that I may say no, that a secret that feels bad is told, and whom I can tell'),
  P('1:healthy-lunchbox', NU, 'G1-954', 'Pack a healthy school snack box from the food groups (grain, vegetables and fruit, milk products, a drink of water), tell sweets and sweet drinks from everyday food and tell why a full breakfast break keeps you fit'),
  P('1:sow-and-plant', PL, 'G1-955', 'Name the garden tools (spade, rake, watering can, trowel, gloves) and what each does, keep the rake rule, and put the steps of sowing radishes in order (make a groove, put in the seeds, cover with soil, water, harvest)'),
  P('1:advent-nikolaus', SS, 'G1-956', 'Put the days of Advent, St Nicholas and Christmas in their order in December and match customs (the Advent wreath, the Advent calendar, the boots on 6 December, the crib, presents) to their festival; tell about a festival of the own family'),
  P('1:winter-birds', AN, 'G1-957', 'Name the birds at the winter bird feeder (blackbird, blue tit, sparrow, robin) from their marks, tell good winter food from food that makes birds ill (bread, cake, biscuits), and count the visitors for ten minutes'),
  P('1:media-in-my-day', SS, 'G1-958', 'Sort the media of the own day into those we listen to, those we read on paper and those with a screen, keep a media diary for one day and tell which medium one likes best and why'),
  P('1:our-town-places', SS, 'G1-959', 'Match the places of the own town (town hall, library, bakery, post office, doctor\'s surgery, station, bus stop, playground, swimming pool, forest) to what people do there and tick which ones the own town has'),
];
const MAP = {
  'G1-950': '1:grown-ups-phone-number',   // twin of G1-839 (112, the Vorwahl)
};
// where each new point goes in the grade-1 teaching order: [subject, point, the point it follows]
const ORDER = [
  ['science', '1:conifers', '1:tree-leaves-fruits'],
  ['science', '1:migrating-birds', '1:mushrooms-look-never-taste'],
  ['science', '1:sow-and-plant', '1:seedlings-and-parent'],
  ['science', '1:winter-birds', '1:animal-tracks'],
  ['health', '1:my-body-belongs-to-me', '1:say-no-go-tell'],
  ['health', '1:healthy-lunchbox', '1:find-the-added-sugar'],
  ['social', '1:advent-nikolaus', '1:advent-lucia-christmas'],
  ['social', '1:our-town-places', '1:explore-the-neighbourhood'],
  ['social', '1:media-in-my-day', '1:my-day'],
];
if (ORDER.length !== POINTS.length || POINTS.some((p) => !ORDER.some((o) => o[1] === p.tp))) throw new Error('ORDER does not place every new point once');
const code = (tp) => 'DE:' + tp.split(':')[1];

const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json');
const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
const want = []; for (let n = 950; n <= 959; n++) want.push('G1-' + n);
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
  // the teaching order (order.json, grade 1 of the subject each strand belongs to): each new point after the point it follows
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  for (const [sub, tp, after] of ORDER) {
    const row = j.subjects[sub] && j.subjects[sub]['1']; if (!row) throw new Error('order.json: no ' + sub + ' grade 1');
    if (row.includes(tp)) throw new Error(tp + ' is in order.json already');
    const i = row.indexOf(after); if (i < 0) throw new Error('order.json ' + sub + '/1: no ' + after);
    row.splice(i + 1, 0, tp);
  }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
console.log('points added: ' + POINTS.length + '; types mapped: ' + Object.keys(all).length + ' (' + Object.keys(MAP).length + ' onto existing points)');

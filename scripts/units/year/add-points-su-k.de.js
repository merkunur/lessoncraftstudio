#!/usr/bin/env node
/**
 * Daily Teaching System, German Vorschule Sachthemen (Batch DE-SU-A, G5, 2026-12-16): the teaching points of the German
 * Vorschule Sachthemen pages K-960 … K-977 (types/_shared/su-de-k.js; the NEEDS rows de-su-1 … de-su-18 of
 * docs/daily-teaching-system/year/YEAR-ADAPT.de.sachunterricht.md) and of the six German twins K-978 … K-983 (an
 * English page whose content is US-shaped, made again for Germany). Same shape as add-points-lit-k.de.js. Every page
 * goes to ONE point:
 *
 *   NEW   the sixteen points the adapted Vorschule year needed and the graph did not have (the NEEDS rows marked
 *         "new point": Gruppenregeln, unser Baum, Erntedank, Feste, Kinderkonferenz, Schattenspiel, Notruf 112 …);
 *   MAP   de-su-2 onto K:school-helpers and de-su-15 onto K:boat-compare (the NEEDS table names these points), and each
 *         twin onto the point of the English page it stands in for (K-978 for K-715 under K:family-traditions, …).
 *
 * The made-German English pages (K-687 … K-902, a German page added to the same type) keep their points: nothing to write.
 * It writes extra-points.json and type-additions.json (each read and written in one pass, at the moment of writing, so a
 * builder working beside it keeps its own entries). The curriculum lines of the NEW points are not written here
 * (frontend/content/curricula/ is outside this batch): the lines of each page are in data/sach/su-de-k.js LINES and the
 * German list frontend/content/units/lists/de-sachunterricht-vorschule.json; the crosswalks get them with the next
 * curriculum pass.
 *
 *   node scripts/units/year/add-points-su-k.de.js      (refuses to run twice)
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
const SS = 'Social Studies', SEL = 'Social-Emotional Learning', SAFE = 'Social Studies / Safety', RS = 'Road Safety', HE = 'Health',
  NU = 'Health — Nutrition', PL = 'Science — Plants', AN = 'Science — Animals', SEA = 'Science — Seasons', PS = 'Physical Science';
const P = (tp, strand, type, skill) => ({ tp, grade: 'K', strand, types: [type], skill });
const POINTS = [
  P('K:kita-group-rules', SEL, 'K-960', 'Tell the rules the group agreed on for the moments of the Kita day (circle time, play, tidying up, meals, washing, the playground), tell a rule from its breaking, and agree on a new rule together'),
  P('K:our-tree-through-the-year', SEA, 'K-962', 'Visit the same tree in every season, draw it and tell what it shows (green, coloured or no leaves, blossoms, fruits); match a tree picture to its season'),
  P('K:animals-prepare-for-winter', AN, 'K-963', 'Tell how native animals get through the winter: collecting stores (squirrel), hibernating (hedgehog, bat) or flying south (stork, swallow)'),
  P('K:harvest-festival', PL, 'K-964', 'Sort harvest foods by where they grew (on a tree, in the ground, grain from the field) and tell what the harvest festival (Erntedank) celebrates'),
  P('K:festivals-of-the-world', SS, 'K-965', 'Match the symbols of festivals families celebrate (Sankt Martin, Christmas, Easter, carnival, Hanukkah, Eid al-Fitr, birthdays, New Year) to their festival and tell about one\'s own festival'),
  P('K:children-conference', SS, 'K-966', 'Take part in a children\'s conference: vote with one dot per child, count the votes, find the choice with the most votes and keep to what the group decided'),
  P('K:flashlight-shadows', PS, 'K-967', 'Make shadows with a flashlight and a toy: tell that the shadow falls on the side away from the light and grows bigger when the toy moves closer to the light'),
  P('K:tooth-brushing', HE, 'K-968', 'Put the steps of brushing teeth in order (a pea-sized bit of toothpaste, brush, spit out, rinse the brush), brush morning and evening for a week and tell which snacks are good for the teeth'),
  P('K:shared-meal', NU, 'K-969', 'Put the steps of making a sandwich in order and set a place at the table (fork left, knife right, plate in the middle, cup top right) for a shared meal'),
  P('K:emergency-112', SAFE, 'K-970', 'Tell an emergency (fire, a person who does not move) from a small problem, know that 112 calls the fire brigade and ambulance, and practise the call (where, what, who) on a toy phone'),
  P('K:caring-for-animals', AN, 'K-971', 'Choose the gentle way to treat small animals and pets (look, do not hold tight, put back where found, give water and food) and look after a group animal or plant'),
  P('K:kita-garden', PL, 'K-972', 'Sow seeds in the Kita bed in order (hole, seed, cover with soil, water), keep a watering calendar and watch the plant grow'),
  P('K:garden-minibeasts', AN, 'K-973', 'Look at small garden animals with a magnifier and tell how many legs each has (worm and snail none, insects six, spiders eight)'),
  P('K:electricity-detectives', PS, 'K-975', 'Find things that need electricity from a socket or a battery and things that work without it, and tell how to save electricity and stay safe near sockets'),
  P('K:repair-not-throw-away', SS, 'K-976', 'Match broken things to what mends them (needle and thread, tape, a pump, a screwdriver) and make something new out of something old'),
  P('K:school-way-practice', RS, 'K-977', 'Practise the way to school before school starts: tell the safe places to cross (crosswalk, a green light) from unsafe ones and the steps at the curb (stop, look left, right, left)'),
];
const MAP = {
  'K-961': 'K:school-helpers',            // de-su-2: Wer hilft uns in der Kita?
  'K-974': 'K:boat-compare',              // de-su-15: Welches Boot trägt mehr? (marbles, not pennies)
  'K-978': 'K:family-traditions',         // twin of K-715
  'K-979': 'K:goods-and-services',        // twin of K-718
  'K-980': 'K:land-and-water',            // twin of K-722
  'K-981': 'K:places-on-the-school-map',  // twin of K-812 (a Kita plan)
  'K-982': 'K:what-is-this-place-like',   // twin of K-899
  'K-983': 'K:my-home-address',           // twin of K-805
};
const code = (tp) => 'READINESS:' + tp.split(':')[1];

const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json');
const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
const want = []; for (let n = 960; n <= 983; n++) want.push('K-' + n);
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

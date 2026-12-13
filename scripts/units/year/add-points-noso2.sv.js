#!/usr/bin/env node
/**
 * Daily Teaching System, Swedish NO/SO (2026-12-13): the teaching points of the new Swedish NO/SO pages of batch
 * NOSO-2 (åk 2: G2-742 … G2-755), cloned from add-points-noso1.sv.js. Every page goes to ONE NEW point (no point of the
 * graph teaches these Swedish åk 2 skills; the close English types sit under grade-3 or different skills). The
 * curriculum line of each point is the Lgr22 cite the Swedish designer gave its lesson (design.sv.no.json /
 * design.sv.so.json), written into the sv crosswalk; every other registry marks it unread.
 *
 *   node scripts/units/year/add-points-noso2.sv.js      (refuses to run twice)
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
const PL = 'Science — Plants', AN = 'Science — Animals', LS = 'Life Science', PS = 'Physical Science', SC = 'Science',
  SS = 'Social Studies', NU = 'Health — Nutrition';
// tp, strand, the page, the design lesson key, its Lgr22 rows (cites.lgr22 of that lesson), the skill
const P = (tp, strand, type, lesson, rows, skill) => ({ tp, grade: tp.split(':')[0], strand, types: [type], lesson, rows, skill });
const POINTS = [
  P('2:forest-species-hunt', LS, 'G2-742', 'sv-no-2-039', ['NO.1-3.5.1', 'NO.1-3.1.2'], 'On a field study in the forest, find and tick off plants and animals with a picture key, and draw and name one species one found'),
  P('2:small-animals-in-the-grass', AN, 'G2-743', 'sv-no-2-054', ['NO.1-3.5.1', 'NO.1-3.1.2'], 'Catch small animals in the grass with a net and look at them with a magnifier, tick them off with a picture key and count their legs'),
  P('2:evaporation-diary', PS, 'G2-744', 'sv-no-2-042', ['NO.1-3.4.2', 'NO.1-3.4.3', 'NO.1-3.5.1'], 'Keep a measuring diary of a dish of water: put the pictures in order from full to empty, draw the dish day by day, and tell that the water evaporates into the air'),
  P('2:filter-water', PS, 'G2-745', 'sv-no-2-043', ['NO.1-3.4.2', 'NO.1-3.5.1'], 'Name the layers of a simple water filter (gravel, sand, coffee filter), guess and draw the water before and after, and know filtered water is still not for drinking'),
  P('2:simple-machines', SC, 'G2-746', 'sv-no-2-051', ['TK.1-3.2.1'], 'Find the lever, the wheel and the slope (inclined plane) in everyday things and tell how each makes work easier'),
  P('2:majority-decides-vote', SS, 'G2-747', 'sv-so-2-036', ['SO.1-3.3.9', 'SO.1-3.1.3'], 'Read the result of a class vote, tell what the majority decided, and think about how the others who voted differently can be heard'),
  P('2:equal-worth', SS, 'G2-748', 'sv-so-2-038', ['SO.1-3.3.8', 'SO.1-3.1.3'], 'Tell that every person has equal worth, and choose what one can do when someone is treated badly (say stop, help, tell a grown-up)'),
  P('2:sweden-nordic-map', SS, 'G2-749', 'sv-so-2-041', ['SO.1-3.3.3', 'SO.1-3.4.2'], 'Find Sweden on a map of the Nordic countries, tell which country lies to the west of Sweden, and draw something one knows about a Nordic country'),
  P('2:bible-stories-order', SS, 'G2-750', 'sv-so-2-043', ['SO.1-3.3.7'], 'Put the pictures of well-known Bible stories (the Creation, Noah\'s ark …) in order and draw a picture from the story'),
  P('2:religions-symbols-places', SS, 'G2-751', 'sv-so-2-044', ['SO.1-3.3.7'], 'Match symbols, holy buildings and objects to Christianity, Islam and Judaism (cross and church, prayer mat and crescent, the Torah), and draw a building where people pray'),
  P('2:local-church-long-ago', SS, 'G2-752', 'sv-so-2-046', ['SO.1-3.2.3', 'SO.1-3.2.2'], 'On a visit to the local church, find what shows it is old and tell what the church meant for people in the old days'),
  P('2:natural-cultural-landscape', SS, 'G2-753', 'sv-so-2-056', ['SO.1-3.2.1'], 'Sort what one sees round the school into natural landscape (forest, lake, rock) and cultural landscape that people made (field, road, house)'),
  P('2:money-then-now', SS, 'G2-754', 'sv-so-2-051', ['SO.1-3.3.10'], 'Put the ways of paying in order from barter to coins, notes, card and mobile, and tell what money is for'),
  P('2:ice-age-traces', SS, 'G2-755', 'sv-so-2-057', ['SO.1-3.2.1'], 'Tell that ice once covered Sweden and find the traces it left in the landscape (large boulders, scratched rock, eskers, lakes)'),
];
const MAP = {};
const UNREAD = 'not yet read against this curriculum';
const REVIEW = 'Swedish NO/SO åk 2, 2026-12-13: the Lgr22 lines the Swedish designer of the year gave the lesson (design.sv.no.json / design.sv.so.json `cites.lgr22`); read again by the Swedish note writer with the unit';
const code = (tp) => 'READINESS:' + tp.split(':')[1];
const out = [];
const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json');
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) { if (existing.has(p.tp) || j.points.some((x) => x.tp === p.tp)) throw new Error(p.tp + ' exists: this script ran before'); j.points.push({ tp: p.tp, grade: p.grade, strand: p.strand, code: code(p.tp), skill: p.skill }); }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
  for (const [t, tp] of Object.entries(all)) { if (j.types[t]) throw new Error(t + ' is listed already'); j.types[t] = tp; }
  const want = []; for (let n = 742; n <= 755; n++) want.push('G2-' + n);
  const missing = want.filter((t) => !all[t]); if (missing.length || Object.keys(all).length !== want.length) throw new Error('types not covered exactly: ' + missing.join(' '));
  out.push([f, jsonLike(raw, j)]);
}
const curricula = fs.readdirSync(file('frontend/content/curricula')).filter((d) => fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)));
let rowsWritten = 0;
for (const c of curricula) {
  const f = `frontend/content/curricula/${c}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  const ids = new Set(JSON.parse(read(`frontend/content/curricula/${c}/framework.json`)).nodes.map((n) => n.id));
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(c + ': ' + p.tp + ' is authored already');
    if (c === 'sv') {
      for (const id of p.rows) if (!ids.has(id)) throw new Error('sv ' + p.tp + ': ' + id + ' is not in framework.json');
      holder[p.tp] = { rows: p.rows.map((id) => ({ id, rel: 'teaches' })), why: 'The Swedish year design of NO/SO teaches this point with the lesson ' + p.lesson + ' on ' + p.rows.join(' and ') + '.', review: REVIEW };
      rowsWritten += p.rows.length;
    } else {
      holder[p.tp] = { none: UNREAD, why: 'The point was added on 2026-12-13 for the Swedish NO/SO year design (batch NOSO-2); no unit of this language teaches it yet. Read it again when one does.', review: REVIEW };
    }
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + POINTS.length + '; types mapped: ' + (Object.keys(MAP).length + POINTS.length) + ' (' + Object.keys(MAP).length + ' onto existing points); sv rows written: ' + rowsWritten + '; curricula: ' + curricula.length);

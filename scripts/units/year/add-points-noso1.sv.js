#!/usr/bin/env node
/**
 * Daily Teaching System, Swedish NO/SO (2026-12-10): the teaching points of the new Swedish NO/SO pages of batch
 * NOSO-1 (förskoleklass and åk 1, Level Set yfs: K-745 … K-751, G1-769 … G1-778). Same shape as add-points-su.de.js:
 * every page goes to ONE point, MAP onto the point that already teaches its skill, or NEW where no point of the graph
 * teaches it (most of them: the Swedish school's own topics, e.g. allemansrätten, tallriksmodellen, advent and lucia).
 * The curriculum line of a NEW point is the Lgr22 cite the Swedish designer of the year gave its lesson
 * (design.sv.no.json / design.sv.so.json `cites.lgr22`), written into the sv crosswalk; every other registry marks it
 * unread. The NO/SO pages already published before this batch were mapped with their own types.
 *
 *   node scripts/units/year/add-points-noso1.sv.js      (refuses to run twice)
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
  P('K:autumn-finds-sort', LS, 'K-745', 'sv-no-k-001', ['F.4.7', 'F.4.1'], 'Collect leaves, cones and seeds on a walk outside, tick off what one found and sort the finds by colour, shape or the tree they come from'),
  P('K:right-of-public-access', SS, 'K-746', 'sv-no-k-005', ['F.5.3', 'F.4.11'], 'Tell what one may and may not do in nature under the right of public access (allemansrätten): do not disturb, do not destroy, leave no rubbish'),
  P('K:snow-ice-melt', PS, 'K-747', 'sv-no-k-009', ['F.4.8', 'F.4.1'], 'Guess where snow melts fastest (indoors, outdoors, by the window), look after a while, and tell that it melts fastest where it is warmest'),
  P('K:what-things-are-for', SC, 'K-748', 'sv-no-k-010', ['F.4.9'], 'Match everyday objects (scissors, a spade, a lamp, an umbrella, a tap …) to what they are for'),
  P('K:build-towers-bridges', SC, 'K-749', 'sv-no-k-011', ['F.4.10'], 'Build a tower and a bridge, test what makes them stand steady and hold, and draw how one built them'),
  P('K:me-and-a-friend', SS, 'K-750', 'sv-so-k-001', ['F.4.5'], 'Tell and draw what one is like, and find what one has in common with a friend and what is different'),
  P('K:rights-of-every-child', SS, 'K-751', 'sv-so-k-005', ['F.4.4'], 'Match pictures to the rights every child has under the Convention on the Rights of the Child (to play, to go to school, to be safe, to be heard …)'),
  P('1:mushrooms-look-never-taste', LS, 'G1-769', 'sv-no-1-016', ['NO.1-3.1.2'], 'Name the parts of a mushroom (cap, gills or pores, stem) and some common forest mushrooms, and know one looks but never tastes'),
  P('1:plate-model-lunch', NU, 'G1-771', 'sv-no-1-022', ['NO.1-3.2.3'], 'Put a lunch on a plate after the Swedish plate model: half vegetables and fruit, a quarter potato, pasta or bread, a quarter fish, meat, egg or beans'),
  P('1:animal-tracks', AN, 'G1-772', 'sv-no-1-025', ['NO.1-3.1.2'], 'Match tracks in the snow to the animal that made them (deer, squirrel, hare, crow, fox, dog) and draw a track one has seen'),
  P('1:advent-lucia-christmas', SS, 'G1-775', 'sv-so-1-020', ['SO.1-3.3.7'], 'Tell what belongs to Advent, Lucia and Christmas (the Advent calendar and candlestick, the Lucia crown, buns and star boy, the Christmas tree and presents)'),
  P('1:christmas-story', SS, 'G1-776', 'sv-so-1-021', ['SO.1-3.3.7'], 'Put the pictures of the Christmas story in order, from the angel visiting Mary to the wise men at the stable'),
  P('1:my-way-to-school-map', SS, 'G1-777', 'sv-so-1-024', ['SO.1-3.4.3', 'SO.1-3.1.5'], 'Draw one\'s way to school as a map with the places one passes, and mark a dangerous and a safe place on the way'),
  P('1:explore-the-neighbourhood', SS, 'G1-778', 'sv-so-1-032', ['SO.1-3.2.1', 'SO.1-3.4.1', 'SO.1-3.2.2'], 'Walk round the neighbourhood, tick off the buildings and places one sees (church, library, bridge, playground, shop …) and tell what each is for'),
];
// the pages whose skill a point of the graph already teaches
const MAP = {
  'G1-770': '1:five-senses',          // senses stations: which sense for each thing
  'G1-773': '1:class-meeting',        // class council: talk, decide together, write the minutes
  'G1-774': '1:ask-someone-older',    // interview a grown-up at home: a festival, and when they were small
};
const UNREAD = 'not yet read against this curriculum';
const REVIEW = 'Swedish NO/SO, 2026-12-10: the Lgr22 lines the Swedish designer of the year gave the lesson (design.sv.no.json / design.sv.so.json `cites.lgr22`); read again by the Swedish note writer with the unit';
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
  const want = []; for (let n = 745; n <= 751; n++) want.push('K-' + n); for (let n = 769; n <= 778; n++) want.push('G1-' + n);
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
      holder[p.tp] = { none: UNREAD, why: 'The point was added on 2026-12-10 for the Swedish NO/SO year design (batch NOSO-1); no unit of this language teaches it yet. Read it again when one does.', review: REVIEW };
    }
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + POINTS.length + '; types mapped: ' + (Object.keys(MAP).length + POINTS.length) + ' (' + Object.keys(MAP).length + ' onto existing points); sv rows written: ' + rowsWritten + '; curricula: ' + curricula.length);

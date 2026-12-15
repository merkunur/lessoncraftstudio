#!/usr/bin/env node
/**
 * English C3 batch T4 (2026-12-15): the teaching points of the 14 new English page types the curriculum triage asked for
 * last (lcs-stage-d/stage-f/curr-en: LINES-T4.md; the pages are Level Set ycd): seven preschool pages for the Head
 * Start ELOF goals the preschool theme weeks did not teach yet, and seven Kindergarten to Grade 3 pages for the last
 * open national lines (CCSS K.CC.B.4.a, NHES 3.2.1, C3 D2.His.1.K-2, D2.Geo.6.K-2, D2.Geo.7.K-2, D2.Geo.2.3-5, NGSS
 * 3-5-ETS1-3). One point per new type, except where an existing point teaches the same skill:
 *   G1-802 → 1:my-timeline (D2.His.1.K-2: its first US row)
 *   K-776  → K:describe-and-say-more (describe so a partner can find it, add a detail: P-LC 3 joins its SL.K.4)
 * Line 15 of LINES-T4.md (ELOF P-LC 4) is met by the existing K-761 of K:talk-rules: that point gains its ELOF row.
 *
 *   The preschool pages are K points that the preschool theme weeks use, as the existing p-theme lessons do. Their
 *   school crosswalk row says why there is no K-12 counterpart (crosswalk-overrides.json, `none`); their ELOF rows are
 *   written by hand into curricula/en/crosswalk-preschool-authored.json, judged against each goal's indicators
 *   "By 60 Months". Every other point carries its school code; every row is authored into
 *   curricula/en/crosswalk-overrides.json. Every other curriculum, Texas included, is marked "not yet read" for the new
 *   points (English-only pages).
 *
 *   node scripts/units/year/add-points-t4.en.js        (refuses to run twice)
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
const REVIEW = 'curr-en T4 2026-12-15';
const VP = 'Visual Perception', SEL = 'Social-Emotional Learning', ART = 'Art', SCI = 'Science', CC = 'Counting & Cardinality',
  HE = 'Health', SL = 'Speaking and Listening', SS = 'Social Studies';
// pre: true = a preschool page (ELOF codes; no K-12 counterpart, said in `none`)
const P = (tp, grade, strand, type, codes, skill, why, pre) => ({ tp, grade, strand, type, codes, skill, why, pre: pre || null });
const POINTS = [
  // ---- preschool pages (Head Start ELOF), K points the theme weeks use
  P('K:what-is-missing', 'K', VP, 'K-768', ['P-ATL 8'], 'Look at a row of pictures and remember them; with the row folded away, tell which picture is gone, and later which two changed places',
    'Naming a row of three or four baking pictures, folding the row under and circling the one that is gone, then the two that changed places, holds information in mind and uses it to do a task (ELOF P-ATL 8).',
    'Working memory games are a goal of the Head Start ELOF (P-ATL 8); the Common Core and the other K-12 documents name no such goal.'),
  P('K:plan-do-review', 'K', SEL, 'K-769', ['P-ATL 10'], 'Choose a center before play and plan what to do there, play, then tell a friend what one did and whether the plan worked (plan, do, review)',
    'Circling the center one chooses, drawing the plan, playing, and then telling a friend what one did and whether one kept or changed the plan shows initiative and independence (ELOF P-ATL 10).',
    'Planning one\'s own center time is a goal of the Head Start ELOF (P-ATL 10); the K-12 documents name no such goal.'),
  P('K:turn-a-shape-into-a-picture', 'K', ART, 'K-770', ['P-ATL 12'], 'Turn a starter shape (a circle, a wavy line, a spiral, a triangle) into a picture of one\'s own and tell what it is; the same shape twice becomes two different things',
    'Turning a circle, a wavy line or a spiral into a picture of one\'s own, telling what it is, and making the same shape into two different things expresses creativity in thinking and communication (ELOF P-ATL 12).',
    'Creativity in thinking is a goal of the Head Start ELOF (P-ATL 12); the national arts standards name no Kindergarten counterpart for an open drawing starter.'),
  P('K:predict-and-observe', 'K', SCI, 'K-771', ['P-SCI 2'], 'Say what one thinks will happen to a planted bean (predict), draw what one sees day by day (observe), and tell what one found out',
    'Circling what one thinks will happen to the class bean, drawing what one sees on the test days and telling what one found out, with the teacher saying predict and observe aloud, engages the child in scientific talk (ELOF P-SCI 2).',
    'Scientific talk (predict, observe, tell what we found out) is a goal of the Head Start ELOF (P-SCI 2); NGSS sets no Kindergarten performance expectation for it.'),
  P('K:whole-body-listening', 'K', SL, 'K-774', ['P-LC 1'], 'Listen with the whole body at story time (eyes look, ears listen, mouth quiet, hands and feet still) and find the children in a picture who are listening',
    'Naming and acting out whole-body listening before a read-aloud and circling the children in a story-time picture who listen attends to communication and language from others (ELOF P-LC 1).',
    'Attending to the speaker at story time is a goal of the Head Start ELOF (P-LC 1); in the K-12 documents it sits inside the discussion rules of SL.K.1.a, which K:talk-rules teaches.'),
  P('K:listen-and-follow-directions', 'K', SL, 'K-775', ['P-LC 2'], 'Listen to spoken directions with color, size and position words, one, two or three steps at a time, and carry them out on a page of clothes',
    'Hearing a direction once ("Color the big hat red, then draw a line under the socks") and carrying out each step on the page of clothes understands and responds to increasingly complex language (ELOF P-LC 2).',
    'Following spoken directions of one to three steps is a goal of the Head Start ELOF (P-LC 2); the Common Core names no Kindergarten standard for it.'),
  // ---- Kindergarten to Grade 3
  P('K:count-and-mark', 'K', CC, 'K-772', ['K.CC.B.4.a'], 'Count a group by touching each picture and writing its counting number in its box, one number for each, none skipped or counted twice; the last number tells how many',
    'Touching each picture of a row or a scatter, writing 1, 2, 3 ... in its box so that none is skipped or counted twice, and circling the last number as how many pairs each object with one and only one number name (K.CC.B.4.a).'),
  P('K:what-makes-a-grown-up-trusted', 'K', HE, 'K-773', ['NHES.3.2.1'], 'Tell what a trusted grown-up does (keeps you safe, helps when you are hurt or scared, tells the truth, never asks you to keep a worrying secret) and draw one of one\'s own trusted grown-ups',
    'Deciding for each line whether a trusted grown-up does it (keeps you safe, tells you the truth, asks you to keep a worrying secret) and drawing one of one\'s own trusted grown-ups identifies characteristics of trusted adults (NHES 3.2.1).'),
  P('2:places-and-ways-of-life', '2', SS, 'G2-777', ['D2.Geo.6.K-2'], 'Find three places of the world on a map (Utqiaġvik in Alaska, Hilo in Hawaii, Oaxaca in Mexico) and match facts about their land and weather and about how people live there',
    'Finding Utqiaġvik, Hilo and Oaxaca on the map and matching sentences about their land and weather and about homes, food and celebrations to each place identifies cultural and environmental characteristics of specific places (D2.Geo.6.K-2).'),
  P('2:how-things-move', '2', SS, 'G2-778', ['D2.Geo.7.K-2'], 'Tell whether people, goods or ideas move, how they travel (a car, a train, a ship, an airplane, a mail truck, the internet) and why they move',
    'Circling whether people, goods or ideas move, how each travels (a family by car to a new job, orange juice by train, news in a letter, a song on the internet) and why it moves explains why and how people, goods and ideas move from place to place (D2.Geo.7.K-2).'),
  P('3:fair-test-a-model', '3', SCI, 'G3-841', ['3-5-ETS1-3'], 'Test a model house in fan wind fairly (same fan, distance and speed; only the house changes), record what fails first, and choose the one change that fixes it',
    'Judging which tests keep the fan at the same distance and speed, testing a model house three times, recording what fails first and planning the one change that fixes it plans and carries out fair tests in which variables are controlled and failure points are considered (3-5-ETS1-3).'),
  P('3:map-and-photos', '3', SS, 'G3-842', ['D2.Geo.2.3-5'], 'Use a world map to find where photos of a desert, a rain forest, a mountain and a coast were taken, and explain from the map why each place looks that way',
    'Finding on a world map where photos of the Sahara, the Amazon rain forest, the Himalaya and the California coast were taken and explaining from the map why each looks that way (on the equator, high up, deep inside the land, by the ocean) uses maps and photographs to explain relationships between locations and environmental characteristics (D2.Geo.2.3-5).'),
];
const JOIN = { 'G1-802': '1:my-timeline', 'K-776': 'K:describe-and-say-more' };
// a joined point gains its US school row (crosswalk-overrides.json) or, for a preschool goal, its ELOF row (below)
const EXISTING_ROWS = {
  '1:my-timeline': { add: ['D2.His.1.K-2'], why: 'G1-802 and G1-756 put pictures of a child\'s life (a baby, first steps, a third birthday, preschool, first grade) in time order on a timeline and then make a timeline of one\'s own life: creating a chronological sequence of multiple events (D2.His.1.K-2).' },
};
// ELOF rows written by hand (crosswalk-preschool-authored.json), judged against each goal's indicators "By 60 Months"
const PRESCHOOL_ROWS = {
  'K:what-is-missing': { rows: [['P-ATL 8', 'teaches']], why: 'Remembering a row of pictures, folding it away and telling which one is gone (and which two changed places) is the P-ATL 8 indicator of holding information in mind and using it to do a task.' },
  'K:plan-do-review': { rows: [['P-ATL 10', 'teaches']], why: 'Choosing a center, making a plan before play and saying afterwards what one did and whether one kept or changed the plan is the P-ATL 10 indicator of taking initiative and carrying out one\'s own plans.' },
  'K:turn-a-shape-into-a-picture': { rows: [['P-ATL 12', 'teaches']], why: 'Turning the same starter shape into two different pictures of one\'s own and telling what each is shows new ideas in thinking and communication, the P-ATL 12 goal; there is no wrong answer.' },
  'K:predict-and-observe': { rows: [['P-SCI 2', 'teaches']], why: 'Saying what one thinks will happen to the bean, describing what one sees day by day and telling what one found out, with the words predict and observe used aloud, is the scientific talk of P-SCI 2.' },
  'K:whole-body-listening': { rows: [['P-LC 1', 'teaches']], why: 'Showing whole-body listening at story time (looking at the speaker, quiet mouth, still hands and feet) and telling who listens is the P-LC 1 indicator of attending to a speaker.' },
  'K:listen-and-follow-directions': { rows: [['P-LC 2', 'teaches']], why: 'Carrying out spoken directions of one, two and three steps with color, size and position words, heard once, is the P-LC 2 indicator of responding to increasingly complex language.' },
  'K:describe-and-say-more': { rows: [['P-LC 3', 'teaches']], why: 'Describing a secret animal or a familiar thing so a partner can find it, and adding a detail when the partner is not sure, varies the amount of information to meet the listener\'s need (P-LC 3).' },
  'K:talk-rules': { rows: [['P-LC 4', 'teaches']], why: 'Keeping the talking-circle rules (listen, look at the one who talks, raise a hand and wait for a turn, do not talk over a friend) in a real talk follows and uses conversational rules (P-LC 4).' },
};

// ---- everything is read and checked first
const out = [];
const allPts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const fwNodes = JSON.parse(read('frontend/content/curricula/en/framework.json')).nodes;
const enNodes = new Set(fwNodes.map((n) => n.id));
const elofGoal = (id) => fwNodes.some((n) => n.id === id && n.f === 'elof-preschool' && n.kind === 'standard');
for (const p of POINTS) for (const c of p.codes) if (!enNodes.has(c)) throw new Error(c + ' is not a node of the en registry');
for (const p of POINTS) if (p.pre ? !p.codes.every(elofGoal) : p.codes.some(elofGoal)) throw new Error(p.tp + ': a preschool point carries ELOF goals, a school point never');
for (const [tp, x] of Object.entries(PRESCHOOL_ROWS)) {
  for (const [id, rel] of x.rows) { if (!elofGoal(id)) throw new Error(id + ' is not an ELOF goal'); if (!['teaches', 'prepares'].includes(rel)) throw new Error(tp + ': ' + rel); }
  if (!POINTS.some((p) => p.tp === tp) && !allPts.some((p) => p.id === tp)) throw new Error('no point ' + tp);
}
for (const p of POINTS.filter((x) => x.pre)) if (!PRESCHOOL_ROWS[p.tp] || PRESCHOOL_ROWS[p.tp].rows.map((r) => r[0]).join() !== p.codes.join()) throw new Error(p.tp + ': its ELOF row is not its code');
const typeDir = (t) => `scripts/worksheet-gen/types/${t[0] === 'K' ? 'k' : 'g' + t[1]}`;
for (const t of POINTS.map((p) => p.type).concat(Object.keys(JOIN))) if (!fs.readdirSync(file(typeDir(t))).some((x) => x.startsWith(t + '-'))) throw new Error('no type file ' + t);
if (new Set(POINTS.map((p) => p.tp)).size !== POINTS.length || new Set(POINTS.map((p) => p.type).concat(Object.keys(JOIN))).size !== POINTS.length + Object.keys(JOIN).length) throw new Error('a point or a type twice');
for (const [t, tp] of Object.entries(JOIN)) { const p = allPts.find((x) => x.id === tp); if (!p) throw new Error('no point ' + tp + ' to join'); if (p.grade !== (t[0] === 'K' ? 'K' : t[1])) throw new Error(t + ' joins ' + tp + ' of another grade'); if (!EXISTING_ROWS[tp] && !PRESCHOOL_ROWS[tp]) throw new Error('no new row for ' + tp); }
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points.some((x) => x.tp === p.tp) || allPts.some((x) => x.id === p.tp)) throw new Error(p.tp + ' exists: this script ran before');
    j.points.push({ tp: p.tp, grade: p.grade, strand: p.strand, code: p.codes.join(' / '), skill: p.skill });
  }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) { if (j.types[p.type]) throw new Error(p.type + ' is listed already'); j.types[p.type] = p.tp; }
  for (const [t, tp] of Object.entries(JOIN)) { if (j.types[t]) throw new Error(t + ' is listed already'); j.types[t] = tp; }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/curricula/en/crosswalk-overrides.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points[p.tp]) throw new Error('en override ' + p.tp + ' exists');
    j.points[p.tp] = p.pre ? { none: p.pre, why: p.why, review: REVIEW } : { rows: p.codes.map((id) => ({ id, rel: 'teaches' })), why: p.why, review: REVIEW };
  }
  for (const [tp, x] of Object.entries(EXISTING_ROWS)) {
    for (const c of x.add) if (!enNodes.has(c)) throw new Error(c + ' is not a node');
    if (j.points[tp]) throw new Error('en override ' + tp + ' exists');
    j.points[tp] = { rows: x.add.map((id) => ({ id, rel: 'teaches' })), why: x.why, review: REVIEW };
  }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/curricula/en/crosswalk-preschool-authored.json', raw = read(f), j = JSON.parse(raw);
  for (const [tp, x] of Object.entries(PRESCHOOL_ROWS)) {
    if (j.points[tp]) throw new Error('preschool row of ' + tp + ' exists: this script ran before');
    j.points[tp] = { rows: x.rows.map(([id, rel]) => ({ id, rel })), why: x.why };
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const loc of fs.readdirSync(file('frontend/content/curricula')).filter((d) => fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)))) {
  const f = `frontend/content/curricula/${loc}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(loc + ': ' + p.tp + ' is authored already');
    holder[p.tp] = { none: 'not yet read against this curriculum', why: 'The point was added on 2026-12-15 for a new English-only page (curriculum batch T4); read it against this curriculum when its language gets the page.' };
  }
  out.push([f, jsonLike(raw, j)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('added ' + POINTS.length + ' teaching points, ' + Object.keys(JOIN).length + ' types joined, ' + Object.keys(EXISTING_ROWS).length + ' point with a new school row, ' + Object.keys(PRESCHOOL_ROWS).length + ' points with an ELOF row; files: ' + out.length);

#!/usr/bin/env node
/**
 * English C3 batch T1 (2026-12-14): the teaching points of the 41 new English page types the curriculum triage asked for
 * (lcs-stage-d/stage-f/curr-en: TRIAGE-en.json `needs`, LINES-T1.md, the US review REVIEW-T1.tsv applied). One point
 * per new type, except G2-756 (hundreds as 1-9 hundreds), which joins 2:read-build-3-digit. Three existing points gain
 * the objectives their pages already teach (1:tens-and-ones: 1.NBT.B.2.b/c by G1-564/G1-563; 2:read-build-3-digit:
 * 2.NBT.A.1.b by G2-756).
 *
 *   Each point carries its national code (CCSS, NGSS, C3 D2, NHES). build-en.js reads CCSS and NGSS codes; the C3 and
 *   NHES rows (and every row here, for clarity) are authored into curricula/en/crosswalk-overrides.json.
 *   Every other curriculum, Texas included, is marked "not yet read" (English-only pages; Texas is read in C1-TX).
 *
 *   node scripts/units/year/add-points-t1.en.js        (refuses to run twice)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const REPO = path.join(__dirname, '..', '..', '..');
const file = (f) => path.join(REPO, f);
const read = (f) => fs.readFileSync(file(f), 'utf8');
const jsonLike = (raw, obj) => {   // keeps the file's indent and line ends
  const indent = (/^\{\r?\n(\s+)"/.exec(raw) || [, ' '])[1];
  let out = JSON.stringify(obj, null, indent); if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
  return out + (/\r?\n$/.test(raw) ? (raw.includes('\r\n') ? '\r\n' : '\n') : '');
};
const REVIEW = 'curr-en T1 2026-12-14';
const M = 'Measurement & Data', S = 'Science', SS = 'Social Studies', H = 'Health';
const P = (tp, grade, strand, type, codes, skill, why) => ({ tp, grade, strand, type, code: codes[0], codes, skill, why });
const POINTS = [
  P('3:unit-squares', '3', M, 'G3-785', ['3.MD.C.5.a', '3.MD.C.5.b'], 'Find the unit square, count the unit squares that cover a figure, and tell a covering with no gaps or overlaps',
    'Choosing the 1-by-1 tile, writing each area as n square units and crossing out coverings with gaps or overlaps are what 3.MD.C.5.a and b ask.'),
  P('3:area-split-rectangle', '3', M, 'G3-786', ['3.MD.C.7.c'], 'Split a rectangle into two rectangles, find both areas and add them (a × (b + c) = a × b + a × c)',
    'Splitting an a by (b + c) rectangle on grid paper, finding a × b and a × c and checking the sum against the whole area is the area model of the distributive property (3.MD.C.7.c).'),
  P('K:boat-problem', 'K', S, 'K-752', ['K-2-ETS1-1'], 'Ask what a boat must do (hold, float, carry) and what would make it work: a problem a new object can solve',
    'Asking what the boat must do for the toy bear and which change would solve it is "ask questions … to gather information about a situation people want to change" (K-2-ETS1-1).'),
  P('2:who-does-what-in-town', '2', SS, 'G2-757', ['D2.Civ.6.K-2'], 'Match people in town to how they work together to make the community better',
    'Matching the people of a town to the jobs they share and how they cooperate describes how communities work to accomplish common tasks (D2.Civ.6.K-2).'),
  P('3:citizens-take-part', '3', SS, 'G3-787', ['D2.Civ.2.3-5'], 'Tell the ways citizens take part in a democracy (vote, serve, speak at a meeting, volunteer)',
    'Sorting what citizens do in a democracy and how each act changes their community explains how a democracy relies on people\'s responsible participation (D2.Civ.2.3-5).'),
  P('3:working-together-benefits-challenges', '3', SS, 'G3-788', ['D2.Civ.6.3-5'], 'Tell the benefits and the challenges when people work together on a community job',
    'Sorting each card of a community job into a benefit or a challenge of working together describes ways people benefit from and are challenged by working together (D2.Civ.6.3-5).'),
  P('3:see-a-question-differently', '3', SS, 'G3-789', ['D2.Civ.10.3-5'], 'Explain why people see a town question differently (their place, their needs, what they value)',
    'Matching each neighbor to why they see the town question as they do identifies the beliefs, experiences and values behind a point of view (D2.Civ.10.3-5).'),
  P('3:benefits-and-costs', '3', SS, 'G3-790', ['D2.Eco.1.3-5'], 'Name the benefit and the cost of each choice (what you give up when you choose)',
    'Marking what Mia gains and what she gives up with each choice compares the benefits and costs of individual choices (D2.Eco.1.3-5).'),
  P('3:incentives', '3', SS, 'G3-791', ['D2.Eco.2.3-5'], 'Tell positive and negative incentives and how they change what people choose',
    'Sorting rewards and penalties and saying how each changes a choice identifies positive and negative incentives that influence decisions (D2.Eco.2.3-5).'),
  P('3:workers-specialize', '3', SS, 'G3-792', ['D2.Eco.4.3-5'], 'Compare one worker doing every step with workers who specialize, and tell why specialized work makes more',
    'Counting what one worker makes alone against a team where each does one step explains how specialization makes producing more efficient (D2.Eco.4.3-5).'),
  P('3:barter-or-money', '3', SS, 'G3-793', ['D2.Eco.5.3-5'], 'Follow a chain of trades and tell why money makes trading easier than barter',
    'Tracing Sam\'s chain of trades to the thing he wants and explaining why money is easier identifies the role of money in making exchange easier (D2.Eco.5.3-5).'),
  P('3:profit-at-the-fair', '3', SS, 'G3-794', ['D2.Eco.7.3-5'], 'Find profit (money in minus costs), compare two stands, and tell why sellers care about profit',
    'Finding each stand\'s profit and what a seller would make more of next time explains why people who produce goods want to earn more than it costs (D2.Eco.7.3-5).'),
  P('3:living-with-the-land', '3', SS, 'G3-795', ['D2.Geo.4.3-5'], 'Tell how people where they live use and change the land and how the land shapes their lives',
    'Matching each place to how people build, farm and dress there explains how culture influences the way people modify and adapt to their environments (D2.Geo.4.3-5).'),
  P('3:why-climates-differ', '3', SS, 'G3-796', ['D2.Geo.10.3-5'], 'Tell why climates differ around the world (near the equator, near the poles, mountains, near the sea)',
    'Placing the climates on the globe and telling why each place is hot, cold, wet or dry explains why environmental characteristics vary among world regions (D2.Geo.10.3-5).'),
  P('3:questions-about-change-makers', '3', SS, 'G3-797', ['D2.His.3.3-5'], 'Ask questions about people who made a change and what they did, why and with whom',
    'Writing who, what, why and how questions about each person who made a change generates questions about individuals and groups who have shaped significant historical changes (D2.His.3.3-5).'),
  P('3:two-sources-one-event', '3', SS, 'G3-798', ['D2.His.10.3-5'], 'Compare two sources about one event: what both tell, what only one tells',
    'Sorting the facts both sources give and the facts only one gives compares information provided by different historical sources about the past (D2.His.10.3-5).'),
  P('3:who-made-a-source', '3', SS, 'G3-799', ['D2.His.11.3-5'], 'Tell who made an old source, for whom and why',
    'Matching each old source to its maker, audience and purpose infers the intended audience and purpose of a historical source (D2.His.11.3-5).'),
  P('3:three-sources-ask-answer', '3', SS, 'G3-800', ['D2.His.12.3-5'], 'Use three sources about a flood to answer questions and ask new ones',
    'Choosing which source answers each question and writing a question the sources raise generates questions about multiple historical sources (D2.His.12.3-5).'),
  P('3:claim-about-the-past', '3', SS, 'G3-801', ['D2.His.16.3-5'], 'Make a claim about the past and back it with evidence from maps and sources',
    'Choosing the claim the 1870 and 1890 maps support and writing the evidence constructs an argument about the past using evidence from sources (D2.His.16.3-5).'),
  P('2:sway-health-choices', '2', H, 'G2-758', ['NHES.2.2.3'], 'Tell how friends, family and TV sway health choices',
    'Sorting who or what sways each health choice (a friend, a grown-up, a show on TV) explains how various influences affect health (NHES 2.2.3).'),
  P('2:steps-to-a-health-goal', '2', H, 'G2-759', ['NHES.6.2.4'], 'Plan the steps to a short-term health goal and who can help',
    'Putting the steps to a health goal in order and naming who helps describes actions that support reaching a health-related goal (NHES 6.2.4).'),
  P('3:strengths-and-supports', '3', H, 'G3-802', ['NHES.1.5.1'], 'Tell my strengths and supports and how they help my health',
    'Naming what I do well and who supports me, and how each helps me stay healthy, explains how to build upon strengths and assets to support health (NHES 1.5.1).'),
  P('3:parts-of-wellness', '3', H, 'G3-803', ['NHES.1.5.2'], 'Sort healthy habits into the parts of wellness (body, feelings, friends and family)',
    'Sorting each habit into the part of wellness it builds describes health-promoting behaviors for the dimensions of wellness (NHES 1.5.2).'),
  P('3:health-conditions', '3', H, 'G3-804', ['NHES.1.5.4'], 'Tell how a classmate with asthma or a food allergy stays healthy and how a friend can help',
    'Telling which actions help a classmate with asthma or a peanut allergy stay safe explains ways to engage in health-promoting behaviors, including how to manage health conditions (NHES 1.5.4).'),
  P('3:surroundings-and-health', '3', H, 'G3-805', ['NHES.1.5.6'], 'Tell how our surroundings (air, water, noise, sun) affect health',
    'Matching each place or condition to how it affects the body examines how the environment affects personal and community health (NHES 1.5.6).'),
  P('3:when-to-get-care', '3', H, 'G3-806', ['NHES.1.5.7'], 'Tell when to get health care, from whom (a trusted adult, a nurse, a doctor, 911)',
    'Choosing who to tell for each problem, from a grown-up to 911, explains when and why it is important to seek health care (NHES 1.5.7).'),
  P('3:handle-health-influences', '3', H, 'G3-807', ['NHES.2.5.4'], 'Tell how media and friends influence health choices and what to do about it',
    'Telling how each ad or friend tries to sway a choice and what I can do uses strategies to manage influences that impact health (NHES 2.5.4).'),
  P('3:trust-a-health-claim', '3', H, 'G3-808', ['NHES.3.5.3'], 'Tell whether a health claim can be trusted (who says it, how they know)',
    'Checking each health claim for who says it and how they know determines the validity and reliability of health information (NHES 3.5.3).'),
  P('3:active-listening', '3', H, 'G3-813', ['NHES.4.5.2'], 'Show active listening (eyes, nod, ask, say back) and tell why it helps',
    'Choosing what a good listener does and saying back what a friend said uses active listening skills and strategies (NHES 4.5.2).'),
  P('3:ask-and-offer-help', '3', H, 'G3-814', ['NHES.4.5.3'], 'Ask for help and offer help in words that work',
    'Writing how to ask for help and how to offer it demonstrates how to ask for and offer assistance to support the health of self and others (NHES 4.5.3).'),
  P('3:boundaries', '3', H, 'G3-815', ['NHES.4.5.4'], 'Set a boundary and respect someone else\'s',
    'Choosing the words that set a boundary and the act that respects one demonstrates boundary-setting skills (NHES 4.5.4).'),
  P('3:kind-words-online', '3', H, 'G3-816', ['NHES.4.5.7'], 'Use kind words in person and online, and know what to do when words hurt',
    'Telling kind from unkind words, in person and online, and what to do when words hurt demonstrates effective ways to communicate with kindness and compassion (NHES 4.5.7).'),
  P('3:quick-or-careful-decision', '3', H, 'G3-817', ['NHES.5.5.1'], 'Tell a quick choice from a decision that needs thinking',
    'Sorting choices that can be quick from decisions that need careful thought determines situations that require a thoughtful decision-making process (NHES 5.5.1).'),
  P('3:decide-alone-or-ask', '3', H, 'G3-818', ['NHES.5.5.2'], 'Tell when to decide alone and when to ask a grown-up',
    'Choosing for each situation whether I decide or ask a trusted grown-up determines whether assistance is needed in making a health-related decision (NHES 5.5.2).'),
  P('3:options-and-outcomes', '3', H, 'G3-819', ['NHES.5.5.3', 'NHES.5.5.4'], 'List the options of a health decision and the outcome of each, then choose',
    'Writing each option and what would happen, then choosing, compares options and potential outcomes and chooses a health-promoting option (NHES 5.5.3, 5.5.4).'),
  P('3:look-back-on-a-decision', '3', H, 'G3-820', ['NHES.5.5.5'], 'Look back on a decision: what happened, was it healthy, what next time',
    'Telling what happened after a decision and what I would do next time reflects on the results of a health-related decision on self and others (NHES 5.5.5).'),
  P('3:supports-and-barriers', '3', H, 'G3-809', ['NHES.6.5.4'], 'Tell what helps and what gets in the way of a health goal',
    'Sorting what helps and what gets in the way of a health goal identifies supports and barriers that affect progress toward a health-related goal (NHES 6.5.4).'),
  P('3:when-to-speak-up', '3', H, 'G3-810', ['NHES.8.5.1'], 'Tell when to speak up for health and what to say',
    'Choosing when to speak up recognizes situations in which advocacy supports the health and well-being of self and others (NHES 8.5.1).'),
  P('3:team-up-for-health', '3', H, 'G3-811', ['NHES.8.5.2'], 'Team up with others to speak up for a health choice',
    'Choosing who to team up with and how to ask explains how collaboration and communication support advocacy (NHES 8.5.2).'),
  P('3:health-message', '3', H, 'G3-812', ['NHES.8.5.3', 'NHES.8.5.4'], 'Make a health message for an audience',
    'Making a message with a fact, a reason and a call to action for a chosen audience identifies advocacy strategies and demonstrates how to advocate for health (NHES 8.5.3, 8.5.4).'),
];
const JOIN = { 'G2-756': '2:read-build-3-digit' };
const EXISTING_ROWS = {
  '1:tens-and-ones': { add: ['1.NBT.B.2.b', '1.NBT.B.2.c'], why: 'G1-564 builds each teen number as 1 ten and some ones (16 = 1 ten and 6 ones) and G1-563 writes the decade numbers as 1-9 tens and 0 ones: 1.NBT.B.2.b and c (curriculum triage 2026-12-14).' },
  '2:read-build-3-digit': { add: ['2.NBT.A.1.b'], why: 'G2-756 counts hundred flats and writes 100 … 900 as 1 … 9 hundreds, 0 tens, 0 ones: 2.NBT.A.1.b.' },
};

// ---- everything is read and checked first
const out = [];
const allPts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const enNodes = new Set(JSON.parse(read('frontend/content/curricula/en/framework.json')).nodes.map((n) => n.id));
for (const p of POINTS) for (const c of p.codes) if (!enNodes.has(c)) throw new Error(c + ' is not a node of the en registry');
for (const k of Object.keys(EXISTING_ROWS)) for (const c of EXISTING_ROWS[k].add) if (!enNodes.has(c)) throw new Error(c + ' is not a node');
for (const p of POINTS) if (!fs.readdirSync(file(`scripts/worksheet-gen/types/${p.type[0] === "K" ? "k" : "g" + p.type[1]}`)).some((x) => x.startsWith(p.type + "-"))) throw new Error('no type file ' + p.type);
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
    j.points[p.tp] = { rows: p.codes.map((id) => ({ id, rel: 'teaches' })), why: p.why, review: REVIEW };
  }
  const head = JSON.parse(execSync('git show HEAD:frontend/content/curricula/en/crosswalk.json', { cwd: REPO, maxBuffer: 1 << 28 }).toString());
  for (const [tp, x] of Object.entries(EXISTING_ROWS)) {
    const cur = j.points[tp] || { rows: ((head.points[tp] && head.points[tp].rows) || []).filter((r) => !/^P-/.test(r.id)).map((r) => ({ id: r.id, rel: r.rel })), why: '' };
    for (const id of x.add) { const r = cur.rows.find((y) => y.id === id); if (r) r.rel = 'teaches'; else cur.rows.push({ id, rel: 'teaches' }); }
    cur.why = (cur.why ? cur.why + ' ' : '') + x.why; cur.review = cur.review || REVIEW;
    j.points[tp] = cur;
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const loc of fs.readdirSync(file('frontend/content/curricula')).filter((d) => fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)))) {
  const f = `frontend/content/curricula/${loc}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(loc + ': ' + p.tp + ' is authored already');
    holder[p.tp] = { none: 'not yet read against this curriculum', why: 'The point was added on 2026-12-14 for a new English-only page (curriculum batch T1); read it against this curriculum when its language gets the page.' };
  }
  out.push([f, jsonLike(raw, j)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('added ' + POINTS.length + ' teaching points, ' + Object.keys(JOIN).length + ' type joined, ' + Object.keys(EXISTING_ROWS).length + ' points with new rows; files: ' + out.length);

#!/usr/bin/env node
/**
 * Daily Teaching System, Swedish svenska, bild and problem solving, årskurs 1 to 3 (2026-12-22, batch sv-units-last): the
 * rest of the year, from frontend/content/units/lists/sv-literacy-add.json and sv-thinking.json (åk 1 to 3) into
 * frontend/content/units/defs/sv.json, with two units of picture lessons (BILD below) that close the lines of Bild.
 *
 *  - A lesson hands out only pages of its own point; `needs` names the new type that was made for it (NEEDS below).
 *  - An added lesson stands after the lesson the list names; no live lesson leaves its unit and no address changes.
 *  - A lesson shows the Lgr22 lines its point TEACHES in the Swedish crosswalk; of these the lines of its own class when
 *    there are any. A lesson whose point only PREPARES for a line says so (`cites.prepares`), and never claims it.
 *  - The thinking units belong to no year plan, like the one of the förskoleklass: problem solving for those who want more.
 *  - The words of a lesson (title, objective, note, routine) are in scripts/units/notes/sv-last-{1,2,3}.js.
 *
 *   node scripts/units/year/place-ready-sv-units-last.js                 writes; refuses a second run
 *   … --replace          takes out what it wrote and writes it again
 *   … --grades=1,3       only these grades (default 1,2,3)
 *   … --defs=<file>      reads and writes this copy instead of defs/sv.json (the proof runs on a copy)
 *   … --crosswalk=<file> reads this copy of the crosswalk (the proof)
 *   … --points=<file>    reads this copy of the points (the proof)
 *   … --list             the lessons, nothing written
 */
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.join(__dirname, '..', '..', '..');
const J = (f) => JSON.parse(fs.readFileSync(path.join(REPO, f), 'utf8'));
const arg = (k, d) => { const a = process.argv.find((x) => x.startsWith('--' + k + '=')); return a ? a.split('=').slice(1).join('=') : d; };
const has = (k) => process.argv.includes('--' + k);
const SUBJECTS = ['literacy', 'thinking'];
const GRADES = new Set(arg('grades', '1,2,3').split(','));
const NEEDS = {
  'sv-literacy-7': 'G2-001', 'sv-literacy-8': 'G3-001', 'sv-literacy-9': 'G3-002', 'sv-literacy-10': 'G3-003', 'sv-literacy-11': 'G3-004', 'sv-literacy-12': 'G3-005',
  'sv-thinking-1': 'G2-002', 'sv-thinking-2': 'G3-006', 'sv-thinking-3': 'G3-007', 'sv-thinking-4': 'G3-008',
};
/** two units of Bild inside the svenska year: Lgr22 Bild has no year of its own here, and every page also reads or writes */
const BILD = [
  { id: 'sv-2-sv-bild-text', slug: 'bilder-som-berattar-ak-2', title: 'Bilder som berättar', grade: '2', subject: 'literacy', after: 'sv-2-sv-langa-korta-vokaler',
    metaTitle: 'Bild och berättande: lektionsplanering åk 2',
    metaDescription: 'Lektionsplanering i bild och svenska för åk 2: rita steg för steg, rita till en saga, välj material och gör ett kollage. {L} lektioner med arbetsblad.',
    weeks: 1, points: [
      { point: '2:drawing', types: ['G2-390', 'G2-391'] },
      { point: '2:draw-a-story-picture', types: ['G2-037'] },
      { point: '2:art-materials-what-for', types: ['G2-038'] },
      { point: '2:collage-from-old-pictures', types: ['G2-039'] },
    ] },
  { id: 'sv-3-sv-bilder-berattar', slug: 'foton-bilder-och-normer-ak-3', title: 'Foton, bilder och normer', grade: '3', subject: 'literacy', after: 'sv-3-sv-samtal-pjas-meddelanden',
    metaTitle: 'Foton, bilder och normer: lektionsplanering åk 3',
    metaDescription: 'Lektionsplanering i bild för åk 3: fotouppdrag, bilder då och nu, normer i reklam och frågan om du får använda en bild. {L} lektioner med arbetsblad.',
    weeks: 1, points: [
      { point: '3:photo-assignment', types: ['G3-009'] },
      { point: '3:pictures-then-and-now', types: ['G3-010'] },
      { point: '3:pictures-and-norms', types: ['G3-011'] },
      { point: '3:may-i-use-the-picture', types: ['G3-012'] },
    ] },
];
/** what a lesson needs beside its types: a classroom tool or a screen activity that fits it, its level, its own labels */
const OPT = {
  '1:rhyming#rimkedjor': { activity: 'rhyme-shop.rhyme.rf-k-2-a' },
  '1:syllables-split#stavelsepussel': { tool: 'syllable-splitter' },
  '1:word-families-syllable-reading#lasa-ord-i-delar': { tool: 'blending-board' },
  'K:letter-formation#sma-bokstaver-g-till-z': { tool: 'letter-studio' },
  'K:letter-formation#stora-bokstaver-g-till-z': { tool: 'letter-studio' },
  'K:segment-phonemes#ljuda-och-skriva-i-rutor': { tool: 'sound-boxes' },
  '1:spell-picture-words#ordbank-och-rutor': { tool: 'letter-tiles' },
  '1:story-sequencing#borjan-mitten-och-slutet': { tool: 'story-line' },
  '3:two-attribute-sort': { tool: 'sorting-hoops', activity: null }, // the activity of the point sorts by one thing only
  '2:sentence-boundaries#punkt-eller-fragetecken': { activity: 'sentence-clinic.fix-it.l-2-1' }, // not the names with a capital
  '2:logic-grid': { activity: null }, // its own clue page is on screen; "which does not belong" has no clues
};
const TYPES = {};
/** pages whose own title carries a placeholder (one page, many words or animals): the name the lesson shows */
const TITLES = {
  'G2-341': 'Faktablad om ett djur: skriv tre meningar', 'G2-318': 'Eget faktablad om ett djur', 'K-629': 'Läs en liten bok', 'K-631': 'En liten bok: läs och prata',
  'G2-324': 'En eller två bokstäver? Välj rätt', 'G2-325': 'Regeldetektiven: ringa in de dubbla bokstäverna', 'G2-390': 'Rita steg för steg och skriv om djuret', 'G2-391': 'Rita ett djur ur minnet',
  'K-391': 'Spåra och skriv meningar', 'K-388': 'Dagens ord: läs, spåra och skriv',
};
/** a lesson that teaches a line and also visibly prepares for another: both are shown */
const ALSO = {};
const DF = path.resolve(arg('defs', path.join(REPO, 'frontend/content/units/defs/sv.json')));
const defs = JSON.parse(fs.readFileSync(DF, 'utf8'));
const points = new Map(JSON.parse(fs.readFileSync(path.resolve(arg('points', path.join(REPO, 'frontend/content/teaching-graph/points.json'))), 'utf8')).points.map((p) => [p.id, p]));
const cw = JSON.parse(fs.readFileSync(path.resolve(arg('crosswalk', path.join(REPO, 'frontend/content/curricula/sv/crosswalk.json'))), 'utf8')).points;
const lineNodes = new Set(J('frontend/content/curricula/sv/framework.json').nodes.map((n) => n.id));
const rowsOf = (point, rel) => ((cw[point] || {}).rows || []).filter((r) => r.rel === rel).map((r) => r.id);
const keyOf = (l) => l.id || l.point;
const planKey = (p) => (p.id ? p.point + '#' + p.id : p.point);
const gradeOf = (unit) => (/^sv-([123])-/.exec(unit) || [])[1];
const dropped = [], noTaught = [], listed = [];
// "6 lektioner på 4 veckor." → "{L} lektioner, cirka {W} veckor.": assemble.js fills the counted lessons and the measured
// weeks, so no number is typed by hand (a unit of one week keeps the words)
const lengthPhrase = (t) => t.replace(/(\d+) lektioner på (\d+) (vecka|veckor)/, (m, l, n) => '{L} lektioner, cirka ' + (n === '1' ? 'en vecka' : '{W} veckor')).replace(/(\d+) lektioner(?! på)/, '{L} lektioner');

function lessonOf(unit, p) {
  const l = { point: p.point }, key = planKey(p), P = points.get(p.point);
  if (p.id) l.id = key;
  if (!P) throw new Error('no teaching point ' + p.point);
  const types = TYPES[key] || p.types || [NEEDS[p.needs]];
  for (const t of types) if (!t || (!P.types.includes(t) && !(P.sharedTypes || []).includes(t))) throw new Error(key + ': type ' + (t || p.needs) + ' is not of this point');
  l.types = types.slice();
  const tt = types.filter((t) => TITLES[t]); if (tt.length) l.titles = Object.fromEntries(tt.map((t) => [t, TITLES[t]]));
  Object.assign(l, OPT[key] || {});
  if (!('tool' in l)) l.tool = null;
  const taught = new Set(rowsOf(p.point, 'teaches')), want = String(p.line || '').split(' ').filter(Boolean);
  const own = [...taught].filter((x) => lineNodes.has(x) && !/^(F|LPFO)\./.test(x));
  const keep = want.filter((x) => taught.has(x));
  for (const x of want) if (!taught.has(x)) dropped.push(key + ' ' + x);
  l.cites = { lgr22: keep.length ? keep : own.slice(0, 2) };
  if (!l.cites.lgr22.length) {
    // the point teaches no line of Lgr22: the lesson shows what it prepares for, or no line at all
    const prep = rowsOf(p.point, 'prepares').filter((x) => lineNodes.has(x) && !/^(F|LPFO)\./.test(x));
    l.cites.prepares = prep.slice().sort((a, b) => want.includes(b) - want.includes(a)).slice(0, 2);
    noTaught.push(key + (l.cites.prepares.length ? ' prepares ' + l.cites.prepares.join(' ') : ' no line'));
  }
  if (ALSO[key]) {
    const prep = rowsOf(p.point, 'prepares').filter((x) => lineNodes.has(x));
    for (const x of ALSO[key]) if (!prep.includes(x)) throw new Error(key + ': ' + x + ' is no line the point prepares for');
    l.cites.prepares = ALSO[key].slice();
  }
  listed.push({ unit, key, title: p.title, types: l.types });
  return l;
}

const lists = { literacy: J('frontend/content/units/lists/sv-literacy-add.json'), thinking: J('frontend/content/units/lists/sv-thinking.json') };
lists.literacy.units = lists.literacy.units.concat(BILD);
for (const b of BILD) { const o = lists.literacy.plans[b.grade]; if (!o.includes(b.id)) o.splice(o.indexOf(b.after) + 1, 0, b.id); }
// the two live units that get lessons: the counts are filled in by assemble.js
lists.literacy.liveUnits = [
  { unit: 'sv-1-sv-bokstaver-ljud-3', metaDescription: 'Svenska åk 1: k, ä, v, h, j och d, hjärtorden med, vad, hon, mig och dig, ljudrutor, en liten text att läsa och diktamen. {L} lektioner, cirka {W} veckor.' },
  { unit: 'sv-2-sv-faktatexter-instruktioner', metaDescription: 'Svenska åk 2: lektionsplanering om djurgåtor, att jämföra djur, faktablad, faktaböcker, faktatexter och instruktioner. {L} lektioner med lärarkommentar och arbetsblad.' },
];
lists.thinking.add = lists.thinking.add || [];
lists.thinking.plans = {}; // no year plan for problem solving
const newUnits = SUBJECTS.flatMap((s) => lists[s].units.filter((u) => GRADES.has(u.grade)));
const adds = SUBJECTS.flatMap((s) => lists[s].add.filter((a) => GRADES.has(gradeOf(a.unit))));
const newIds = new Set(newUnits.map((u) => u.id));
const mine = new Set([...adds.map((a) => a.unit + '|' + planKey(a)), ...newUnits.flatMap((u) => u.points.map((p) => u.id + '|' + planKey(p)))]);
if (defs.units.some((u) => newIds.has(u.id)) && !has('replace') && !has('list')) throw new Error('the units exist: this script ran before (--replace)');
defs.units = defs.units.filter((u) => !newIds.has(u.id));
for (const u of defs.units) u.lessons = u.lessons.filter((l) => !mine.has(u.id + '|' + keyOf(l)));
const seen = new Map(defs.units.flatMap((u) => u.lessons.map((l) => [keyOf(l), u.id])));
const claim = (key, unit) => { if (seen.has(key)) throw new Error(key + ' is a lesson of ' + seen.get(key) + ' already'); seen.set(key, unit); };
const slugs = new Set(defs.units.map((u) => u.slug));

for (const a of adds) {
  const u = defs.units.find((x) => x.id === a.unit); if (!u) throw new Error('no live unit ' + a.unit);
  const l = lessonOf(a.unit, a); claim(keyOf(l), a.unit);
  const at = a.after == null ? -1 : u.lessons.findIndex((x) => keyOf(x) === a.after);
  if (a.after != null && at < 0) throw new Error(keyOf(l) + ': the lesson before it (' + a.after + ') is not in ' + a.unit);
  u.lessons.splice(at + 1, 0, l);
}
for (const s of SUBJECTS) {
  for (const x of lists[s].liveUnits || []) { if (!GRADES.has(gradeOf(x.unit))) continue; const u = defs.units.find((y) => y.id === x.unit); if (!u) throw new Error('no live unit ' + x.unit); u.metaDescription = lengthPhrase(x.metaDescription); }
  for (const lu of lists[s].units) {
    if (!GRADES.has(lu.grade)) continue;
    if (slugs.has(lu.slug)) throw new Error(lu.id + ': the address exists');
    slugs.add(lu.slug);
    const u = { id: lu.id, slug: lu.slug, status: 'live', grade: lu.grade, subject: lu.subject, title: lu.title, metaTitle: lu.metaTitle, metaDescription: lengthPhrase(lu.metaDescription), weeks: lu.weeks, lessons: [] };
    u.lessons = lu.points.map((p) => { const l = lessonOf(u.id, p); claim(keyOf(l), u.id); return l; });
    if (u.lessons.length < 4) throw new Error(u.id + ': fewer than four lessons');
    defs.units.push(u);
  }
  for (const [g, order] of Object.entries(lists[s].plans || {})) {
    if (!GRADES.has(g)) continue;
    const plan = defs.plans.find((p) => p.id === 'plan-' + g + '-' + s); if (!plan) throw new Error('no plan plan-' + g + '-' + s);
    for (const id of plan.units) if (!order.includes(id)) throw new Error('the list leaves ' + id + ' out of ' + plan.id);
    for (const id of order) if (!defs.units.some((u) => u.id === id)) throw new Error(plan.id + ' names ' + id + ', which is no unit');
    plan.units = order.slice();
  }
}
// no worksheet page twice in a child's year
for (const g of GRADES) {
  const users = new Map();
  for (const u of defs.units) if (u.grade === g) for (const l of u.lessons) for (const t of l.types || []) users.set(t, (users.get(t) || []).concat(keyOf(l)));
  for (const [t, us] of users) if (us.length > 1 && us.some((k) => listed.some((x) => x.key === k))) console.log('åk ' + g + ': type ' + t + ' in ' + us.length + ' lessons: ' + us.join(' · '));
}
if (dropped.length) console.log('lines the crosswalk does not hold as taught, left out (' + dropped.length + '): ' + dropped.join(' · '));
if (noTaught.length) console.log('lessons that teach no line of Lgr22 (' + noTaught.length + '): ' + noTaught.join(' · '));
if (has('list')) { console.log(JSON.stringify(listed, null, 1)); process.exit(0); }
fs.writeFileSync(DF, JSON.stringify(defs, null, 1) + '\n');
console.log(listed.length + ' lessons written, ' + newUnits.length + ' new units (åk ' + [...GRADES].join(', ') + ')');

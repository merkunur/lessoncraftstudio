#!/usr/bin/env node
/**
 * English E5, Texas social studies batch TX2 (2026-12-15): the 45 new social studies page types K-810..814,
 * G1-845..855, G2-820..837 and G3-890..900 (Level Set ycf; points by scripts/units/year/add-points-tx2.en.js, 44 new
 * points and G3-893 joined to 3:timeline-decades) go into the English social studies units of the year plans
 * plan-k-social .. plan-3-social. A type counts only once a lesson of a live unit hands it out. Every lesson has its
 * teacher note and its hands-on routine: scripts/units/notes/en-curriculum-tx2.js (notes/apply.js merges it).
 *
 *   Each type is a NEW lesson right after the lesson it builds on, else at the end of its unit. The Texas-only pages
 *   (the pledges, Sam Houston, the state song and motto, Texas on the map, Marshall and Rangel, the capitals, the
 *   heroes) sit in the units the table names: they are taught to every English class, and their notes say how a class
 *   outside Texas uses them.
 *     k-our-country-being-fair      K-811 the two pledges and K-810 patriotic holidays after Our Flag (4 -> 6)
 *     k-me-and-my-school            K-813 helpers who keep rules after School Helpers, K-812 the school map after
 *                                   Bird's-Eye View (4 -> 6)
 *     k-helpers-needs-wants         K-814 how needs and wants are met after Wants and Needs (4 -> 5)
 *     g1-families-long-ago-and-today  G1-845 celebrations and G1-846 meeting needs after Family Generations, G1-847
 *                                   inventions after School and Play Long Ago (5 -> 8)
 *     g1-our-country-symbols-stories  G1-849 the two pledges and G1-850 anthems and mottoes after U.S. Symbols, G1-848
 *                                   Houston and Washington after Washington and Lincoln, G1-851 folktales at the end (4 -> 8)
 *     g1-maps-and-places            G1-852 the classroom map, G1-853 Texas on a map and globe, G1-854 landforms after
 *                                   Map Key (4 -> 7)
 *     g1-goods-services-money       G1-855 many jobs, one good after Goods and Services (4 -> 5)
 *     g2-our-class-and-community    G2-826 a class vote after Class Agreement, G2-822 mayor, governor, president after
 *                                   Levels of Government, G2-823 service at the end (5 -> 8)
 *       + g2-celebrations-landmarks-symbols  G2-820 why we celebrate, G2-821 landmarks, G2-824 the two pledges, G2-825
 *                                   patriotic songs, G2-827 symbols of freedom (5); in plan-2-social right after it
 *     g2-history-of-our-community   G2-831 past, present, future, G2-832 timelines, G2-830 technology, G2-828 Marshall,
 *                                   Rangel and Roosevelt, G2-829 good citizens in history after Why the Town Changed (4 -> 9)
 *     g2-maps-and-our-world         G2-833 a map with a route and G2-834 capitals and neighbors after Directions (4 -> 6)
 *     g2-producers-consumers-money  G2-835 producers and consumers and G2-837 resource to product after Tools and
 *                                   Skills, G2-836 earn, spend, save after What Banks Do (4 -> 7)
 *     g3-our-community-then-and-now  G3-893 decades and centuries after the Double Timeline, G3-890 community builders
 *                                   and G3-892 breakthroughs after Then and Now, G3-891 celebrations at the end (5 -> 9)
 *     g3-money-choices-and-work     G3-895 supply and demand after Benefits and Costs, G3-894 a budget after Barter or
 *                                   Money, G3-896 business founders at the end (5 -> 8)
 *     g3-how-our-government-works   G3-897 consent of the governed after Ways to Decide (6 -> 7)
 *     g3-citizens-rules-and-laws    G3-899 heroes after Civic Virtues, G3-898 nonprofits after Working Together (6 -> 8)
 *     g3-maps-world-and-state       G3-900 how communities meet needs after Where People Live (8 -> 9)
 *
 *   Lesson numbers after an inserted lesson move up by one; every lesson keeps its key (point / id), its definition and
 *   its order among the old lessons (proved below). Weeks of the new unit: 2 days a lesson + 3, two social studies
 *   sessions a week (apply-pacing-to-defs sets every unit's weeks again).
 *
 *   node scripts/units/year/place-ready-e5.en.curriculum-tx2.js        (refuses to run twice; checks before it writes)
 * Then: notes/apply.js · assemble --loc=en · apply-pacing-to-defs · assemble --loc=en · gates · coverage --loc=en ·
 * curriculum-breadth · status.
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
const NOTES_FILE = 'scripts/units/notes/en-curriculum-tx2.js';
const TYPES_TABLE = 'C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx-c2/tx2/work/types-table.js';
const L = (point, type) => ({ point, types: [type] });
const MAX_LESSONS = 9;
const SU = 'A Kindergarten social studies unit: ', S1 = 'A Grade 1 social studies unit: ', S2 = 'A Grade 2 social studies unit: ', S3 = 'A Grade 3 social studies unit: ';

// ---- a new lesson after the lesson it builds on (`after`: its key, or the key of a lesson added just before), or at
//      the end (`after: null`), and the unit's description (was -> now)
const INSERT = {
  'k-our-country-being-fair': { add: [{ after: 'K:our-flag', lesson: L('K:the-two-pledges', 'K-811') }, { after: 'K:the-two-pledges', lesson: L('K:patriotic-holidays', 'K-810') }],
    was: SU + '4 lessons on the United States and its flag, Martin Luther King Jr., being fair to everyone, and a class vote.',
    now: SU + '6 lessons on our flag, the two pledges, patriotic holidays, Martin Luther King Jr., being fair, and a class vote.' },
  'k-me-and-my-school': { add: [{ after: 'K:school-helpers', lesson: L('K:helpers-who-keep-rules', 'K-813') }, { after: 'K:birds-eye-view', lesson: L('K:places-on-the-school-map', 'K-812') }],
    was: SU + '4 lessons on our class rules, taking turns and sharing, the helpers at our school, and our classroom seen from above.',
    now: SU + '6 lessons on class rules, taking turns, school helpers, who keeps the rules, our classroom from above, and a school map.' },
  'k-helpers-needs-wants': { add: [{ after: 'K:wants-needs', lesson: L('K:how-needs-and-wants-are-met', 'K-814') }],
    was: SU + '4 lessons on community helpers and their tools, needs and wants, making a choice, and goods and services.',
    now: SU + '5 lessons on community helpers, needs and wants, how families meet them, making a choice, and goods and services.' },
  'g1-families-long-ago-and-today': { add: [{ after: '1:family-generations', lesson: L('1:family-celebrations-traditions', 'G1-845') }, { after: '1:family-celebrations-traditions', lesson: L('1:how-families-meet-needs', 'G1-846') }, { after: '1:school-play-long-ago', lesson: L('1:inventions-changed-family-life', 'G1-847') }],
    was: S1 + '5 lessons on family generations, my own timeline, clues in an old postcard, asking someone older, and school long ago and today.',
    now: S1 + '8 lessons on generations, traditions, meeting needs, my timeline, an old postcard, interviews, school long ago, and inventions.' },
  'g1-our-country-symbols-stories': { add: [{ after: '1:us-symbols', lesson: L('1:the-two-pledges', 'G1-849') }, { after: '1:the-two-pledges', lesson: L('1:anthems-mottoes-customs', 'G1-850') }, { after: '1:washington-lincoln', lesson: L('1:houston-and-washington', 'G1-848') }, { after: null, lesson: L('1:folktales-and-legends', 'G1-851') }],
    was: S1 + '4 lessons on the symbols of the United States, Washington and Lincoln, the Fourth of July, and people who made life fairer.',
    now: S1 + '8 lessons on U.S. symbols, the pledges, anthems and mottoes, Washington, Lincoln and Houston, July Fourth, fairness, and legends.' },
  'g1-maps-and-places': { add: [{ after: '1:map-key', lesson: L('1:where-in-the-classroom', 'G1-852') }, { after: '1:where-in-the-classroom', lesson: L('1:texas-us-map-globe', 'G1-853') }, { after: '1:texas-us-map-globe', lesson: L('1:landforms-water-weather', 'G1-854') }],
    was: S1 + '4 lessons on reading a map key and making a map, city, suburb and small town, work that fits the land, and caring for places.',
    now: S1 + '7 lessons on map keys, a classroom map, maps and globes, landforms and weather, city and town, work and land, and caring.' },
  'g1-goods-services-money': { add: [{ after: '1:goods-services-near-far', lesson: L('1:many-jobs-one-good', 'G1-855') }],
    was: S1 + '4 lessons on goods and services near and far, jobs and earning money, prices at the market, and saving for a goal.',
    now: S1 + '5 lessons on goods and services, the many jobs behind one good, earning money, prices at the market, and saving for a goal.' },
  'g2-our-class-and-community': { add: [{ after: '2:class-agreement', lesson: L('2:class-vote-tally', 'G2-826') }, { after: '2:levels-of-government', lesson: L('2:mayor-governor-president', 'G2-822') }, { after: null, lesson: L('2:service-to-community', 'G2-823') }],
    was: S2 + '5 lessons on a class agreement, community laws, local, state and national government, its services, and working together in town.',
    now: S2 + '8 lessons on a class agreement, a class vote, laws, levels of government, our leaders, services, teamwork, and serving others.' },
  'g2-history-of-our-community': { add: [{ after: '2:why-town-changed', lesson: L('2:past-present-future', 'G2-831') }, { after: '2:past-present-future', lesson: L('2:make-a-timeline', 'G2-832') }, { after: '2:make-a-timeline', lesson: L('2:technology-then-now', 'G2-830') }, { after: '2:technology-then-now', lesson: L('2:marshall-rangel-roosevelt', 'G2-828') }, { after: '2:marshall-rangel-roosevelt', lesson: L('2:good-citizens-in-history', 'G2-829') }],
    was: S2 + '4 lessons on aunts, cousins and grandparents, two stories of the same day, an old photograph, and why a town changed.',
    now: S2 + '9 lessons on family, two accounts, an old photo, a changing town, past and future, timelines, technology, and good citizens.' },
  'g2-maps-and-our-world': { add: [{ after: '2:cardinal-directions', lesson: L('2:map-key-route', 'G2-833') }, { after: '2:map-key-route', lesson: L('2:capitals-and-neighbors', 'G2-834') }],
    was: S2 + '4 lessons on north, south, east and west, the seven continents, how places change, and getting ready when disaster strikes.',
    now: S2 + '6 lessons on cardinal directions, a map with a route, capitals and neighbors, continents, how places change, and disasters.' },
  'g2-producers-consumers-money': { add: [{ after: '2:tools-and-skills', lesson: L('2:producers-consumers', 'G2-835') }, { after: '2:producers-consumers', lesson: L('2:resource-to-product', 'G2-837') }, { after: '2:what-banks-do', lesson: L('2:earn-spend-save', 'G2-836') }],
    was: S2 + '4 lessons on tools and skills for the job, what it costs to make something, what banks do, and a three-session class market day.',
    now: S2 + '7 lessons on tools and skills, producers and consumers, resources to products, costs, banks, earning and saving, and a market.' },
  'g3-our-community-then-and-now': { add: [{ after: '3:double-timeline', lesson: L('3:timeline-decades', 'G3-893') }, { after: '3:then-and-now', lesson: L('3:community-builders', 'G3-890') }, { after: '3:community-builders', lesson: L('3:breakthroughs', 'G3-892') }, { after: null, lesson: L('3:cultural-celebrations', 'G3-891') }],
    was: S3 + '5 lessons on primary and secondary sources, timelines, life then and now, resources and jobs, and cause and effect in history.',
    now: S3 + '9 lessons on sources, timelines, decades, then and now, community builders, breakthroughs, resources, causes, and celebrations.' },
  'g3-money-choices-and-work': { add: [{ after: '3:benefits-and-costs', lesson: L('3:supply-demand-scarcity', 'G3-895') }, { after: '3:barter-or-money', lesson: L('3:budget', 'G3-894') }, { after: null, lesson: L('3:business-founders', 'G3-896') }],
    was: S3 + '5 lessons on the benefits and costs of a choice, incentives, why workers specialize, barter and money, and profit at a fair.',
    now: S3 + '8 lessons on costs and benefits, supply and demand, incentives, specializing, money, a budget, profit, and business founders.' },
  'g3-how-our-government-works': { add: [{ after: '3:ways-to-decide', lesson: L('3:consent-of-the-governed', 'G3-897') }],
    was: S3 + '6 lessons on local, state and national government, the three branches, taxes, ways to decide, a community problem, and citizens.',
    now: S3 + '7 lessons on government levels, three branches, taxes, deciding, consent of the governed, a community problem, and citizens.' },
  'g3-citizens-rules-and-laws': { add: [{ after: '3:civic-virtues', lesson: L('3:heroes', 'G3-899') }, { after: '3:working-together-benefits-challenges', lesson: L('3:nonprofits-civic-groups', 'G3-898') }],
    was: S3 + '6 lessons on civic virtues, the Constitution, deciding together, changing laws, working together, and differing points of view.',
    now: S3 + '8 lessons on civic virtues, heroes, the Constitution, deciding together, changing laws, teamwork, nonprofits, and points of view.' },
  'g3-maps-world-and-state': { add: [{ after: '3:where-people-live', lesson: L('3:communities-meet-needs', 'G3-900') }],
    was: S3 + '8 lessons on continents and oceans, map scale, grid maps, where people live, resources, the land, climates, and maps and photos.',
    now: S3 + '9 lessons on continents and oceans, map scale, grid maps, where people live, meeting needs, resources, land, climate, and photos.' },
};

// ---- the second unit of a split: right after `after` in defs.units and in its plan; `of`: the unit it is split from
const S = (after, of, id, slug, title, metaTitle, metaDescription, lessons) => ({ after, of,
  def: { id, slug, status: 'live', grade: null, subject: 'social', title, metaTitle, metaDescription, lessons, weeks: Math.round((lessons.length * 2 + 3) / 2) } });
const SPLIT = [
  S('g2-our-class-and-community', 'g2-our-class-and-community', 'g2-celebrations-landmarks-symbols', 'celebrations-landmarks-and-symbols-grade-2-social-studies-unit',
    'Celebrations, Landmarks and Symbols',
    'Celebrations, Landmarks, Symbols: Grade 2 Social Studies',
    S2 + '5 lessons on why we celebrate our holidays, landmarks and monuments, the two pledges, patriotic songs, and symbols of freedom.',
    [L('2:why-we-celebrate', 'G2-820'), L('2:landmarks', 'G2-821'), L('2:the-two-pledges', 'G2-824'), L('2:patriotic-songs', 'G2-825'), L('2:symbols-of-freedom', 'G2-827')]),
];
const PLANS = ['plan-k-social', 'plan-1-social', 'plan-2-social', 'plan-3-social'];

// ---- everything is read and checked first
const notes = require(file(NOTES_FILE)).points;
const keyOf = (l) => l.id || l.point;
const newLessons = [].concat(Object.values(INSERT).flatMap((a) => a.add.map((x) => x.lesson)), SPLIT.flatMap((s) => s.def.lessons));
const TYPES = require(TYPES_TABLE);
{ // every TX2 type is handed out exactly once, in the unit its row names or a split of it
  const given = new Map();
  const home = (unitId) => { const s = SPLIT.find((x) => x.def.id === unitId); return s ? [unitId, s.of] : [unitId]; };
  for (const [id, a] of Object.entries(INSERT)) for (const x of a.add) { if (given.has(x.lesson.types[0])) throw new Error(x.lesson.types[0] + ' placed twice'); given.set(x.lesson.types[0], home(id)); }
  for (const s of SPLIT) for (const l of s.def.lessons) { if (given.has(l.types[0])) throw new Error(l.types[0] + ' placed twice'); given.set(l.types[0], home(s.def.id)); }
  if (given.size !== TYPES.length) throw new Error(given.size + ' TX2 types placed; the table has ' + TYPES.length);
  for (const t of TYPES) { const g = given.get(t.id); if (!g) throw new Error(t.id + ' is not placed'); if (!g.includes(t.unit)) throw new Error(t.id + ' is placed in ' + g.join('/') + ', its row names ' + t.unit); }
}
const TICK_AS_MARK = /\btick(ed|ing)?\b(?! (bite|check|hides|bit))(?=\s+(the|a|an|each|every|one|all|what|your|it|them|off|box|mark)\b)|\bticked\b|\bticking\b|\btick marks?\b/i;
for (const l of newLessons) {
  const k = keyOf(l), n = notes[k];
  if (!n || !n.title || !n.objective || !n.routine || !n.note || !n.note.mistake || !n.note.words || !n.note.watch) throw new Error('no whole teacher note of ' + k + ' in ' + NOTES_FILE);
  const all = [n.title, n.objective, n.routine, n.note.mistake, n.note.words, n.note.watch].join(' ');
  if (/[‘’“”]/.test(all)) throw new Error('the note of ' + k + ' has curly quotation marks');
  if (/\bfree\b|Premium/i.test(all) || TICK_AS_MARK.test(all)) throw new Error('the note of ' + k + ' says free, Premium or tick as a mark');
  if (n.routine.length < 120 || n.routine.length > 450) throw new Error('the routine of ' + k + ': ' + n.routine.length + ' characters (120 to 450)');
  const len = n.objective.length + n.note.mistake.length + n.note.words.length + n.note.watch.length + n.routine.length;
  if (len > 1900) throw new Error('the note of ' + k + ' has ' + len + ' letters');
  if (n.week || n.check) throw new Error(k + ': only a theme lesson has a week and a checklist line');
}
if (Object.keys(notes).length !== newLessons.length) throw new Error(NOTES_FILE + ' holds ' + Object.keys(notes).length + ' notes for ' + newLessons.length + ' lessons');
for (const [id, a] of Object.entries(INSERT)) {
  if (a.now.length < 110 || a.now.length > 160) throw new Error('description of ' + id + ': ' + a.now.length + ' characters');
  const was = /: (\d+) lessons/.exec(a.was), now = /: (\d+) lessons/.exec(a.now);
  if (!was || !now || Number(now[1]) !== Number(was[1]) + a.add.length) throw new Error('the new description of ' + id + ' counts ' + (now && now[1]) + ' lessons');
}
for (const s of SPLIT) {
  const d = s.def;
  if (d.metaTitle.length > 60) throw new Error('meta title of ' + d.id + ': ' + d.metaTitle.length);
  if (d.metaDescription.length < 110 || d.metaDescription.length > 160) throw new Error('description of ' + d.id + ': ' + d.metaDescription.length + ' characters');
  const m = /: (\d+) lessons/.exec(d.metaDescription); if (!m || Number(m[1]) !== d.lessons.length) throw new Error('the description of ' + d.id + ' does not count its lessons');
  if (d.lessons.length < 4 || d.lessons.length > MAX_LESSONS) throw new Error(d.id + ' has ' + d.lessons.length + ' lessons');
}
const allPts = new Map(JSON.parse(read('frontend/content/teaching-graph/points.json')).points.map((p) => [p.id, p]));
const assets = JSON.parse(read('frontend/content/teaching-graph/assets/en.json'));
for (const l of newLessons) {
  const p = allPts.get(l.point); if (!p) throw new Error('no teaching point ' + l.point);
  if (p.subject !== 'social') throw new Error(l.point + ' is not a social studies point');
  for (const t of l.types) { if (!p.types.includes(t)) throw new Error(t + ' is not a type of ' + l.point); const a = assets.types[t]; if (!a || !(a.p || []).reduce((x, y) => x + y, 0)) throw new Error(t + ' has no published English page'); }
}
const out = [];
{
  const f = 'frontend/content/units/defs/en.json', raw = read(f), defs = JSON.parse(raw);
  const unit = (id) => { const u = defs.units.find((x) => x.id === id); if (!u) throw new Error('no unit ' + id); return u; };
  const taught = new Set(defs.units.flatMap((u) => u.lessons.map(keyOf)));
  for (const l of newLessons) if (taught.has(keyOf(l))) throw new Error(keyOf(l) + ' is taught already: this script ran before');
  const plan = (id) => { const p = (defs.plans || []).find((x) => x.id === id); if (!p) throw new Error('no plan ' + id); return p; };
  const planWeeks = () => Object.fromEntries(PLANS.map((id) => [id, plan(id).units.reduce((s, u) => s + (unit(u).weeks || 0), 0)]));
  const weeksBefore = planWeeks();
  for (const id of Object.keys(INSERT)) if (!PLANS.some((p) => plan(p).units.includes(id))) throw new Error(id + ' is in no social studies year plan');
  const before = new Map(defs.units.map((u) => [u.id, JSON.stringify(u.lessons)]));
  const beforeKeys = new Map(defs.units.map((u) => [u.id, u.lessons.map(keyOf)]));
  // lessons into existing units
  for (const [id, a] of Object.entries(INSERT)) {
    const u = unit(id); if (u.subject !== 'social') throw new Error(id + ' is not a social studies unit');
    if (u.metaDescription !== a.was) throw new Error('the description of ' + id + ' is not the one this script replaces: ' + u.metaDescription);
    for (const x of a.add) {
      const l = JSON.parse(JSON.stringify(x.lesson));
      if (x.after == null) u.lessons.push(l);
      else { const at = u.lessons.findIndex((y) => keyOf(y) === x.after); if (at < 0) throw new Error(id + ' has no lesson ' + x.after); u.lessons.splice(at + 1, 0, l); }
    }
    u.metaDescription = a.now;
    if (u.lessons.length > MAX_LESSONS) throw new Error(id + ' has ' + u.lessons.length + ' lessons');
  }
  // the second units of the splits: after their first unit in defs.units and in the plan that holds it
  for (const s of SPLIT) {
    const of = unit(s.of);
    const named = TYPES.filter((t) => t.unit === s.of).length;
    if (beforeKeys.get(s.of).length + named <= MAX_LESSONS) throw new Error(s.of + ' needs no split');
    if (defs.units.some((x) => x.id === s.def.id || x.slug === s.def.slug)) throw new Error('the unit ' + s.def.id + ' exists already');
    const d = JSON.parse(JSON.stringify(s.def)); d.grade = of.grade;
    defs.units.splice(defs.units.indexOf(unit(s.after)) + 1, 0, d);
    const holders = (defs.plans || []).filter((p) => (p.units || []).includes(s.after));
    if (holders.length !== 1) throw new Error(s.after + ' is in ' + holders.length + ' plans');
    holders[0].units.splice(holders[0].units.indexOf(s.after) + 1, 0, d.id);
    console.log(d.id + ' joins ' + holders[0].id + ': ' + holders[0].units.join(', '));
  }
  // proof: every lesson that was there keeps its key, its definition and its order among the old lessons
  const addedKeys = new Set(newLessons.map(keyOf));
  for (const u of defs.units) {
    if (!before.has(u.id)) { console.log(u.id + ' (new, ' + u.weeks + ' weeks): ' + u.lessons.map((l, i) => (i + 1) + ' ' + keyOf(l)).join(' · ')); continue; }
    const old = u.lessons.filter((l) => !addedKeys.has(keyOf(l)));
    if (JSON.stringify(old) !== before.get(u.id)) throw new Error('a lesson of ' + u.id + ' changed');
    if (u.lessons.length !== beforeKeys.get(u.id).length) {
      const moved = beforeKeys.get(u.id).map((k, i) => [i + 1, u.lessons.findIndex((l) => keyOf(l) === k) + 1]).filter(([a, b]) => a !== b);
      console.log(u.id + ': ' + u.lessons.map((l, i) => (i + 1) + ' ' + keyOf(l) + (addedKeys.has(keyOf(l)) ? ' (new)' : '')).join(' · ') + (moved.length ? '\n  lesson numbers: ' + moved.map(([a, b]) => a + '->' + b).join(' ') : ''));
    }
  }
  console.log('plan weeks before: ' + JSON.stringify(weeksBefore) + ' (after: run apply-pacing-to-defs, then read the plans)');
  out.push([f, jsonLike(raw, defs)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log(newLessons.length + ' lessons placed (' + SPLIT.length + ' new unit, ' + Object.keys(INSERT).length + ' units with new lessons)');

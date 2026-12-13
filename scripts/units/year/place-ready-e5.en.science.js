#!/usr/bin/env node
/**
 * Stage E-5, English science (2026-12-13): the Grade 1 and Grade 3 science plans reach their teaching weeks
 * (design.en.science.json: 28 and 26) with two real lessons, each appended to the END of a unit (no unit changes its
 * address, title, or lesson numbers).
 *
 *   Grade 1 (27 → 28 weeks)
 *     Materials and Rafts      L5  Heavy or Light? Does Heavy Always Sink?   G1-408 (published, unused) + a balance-and-
 *                                  water test (hands-on routine)       1:sink-float#heavy-or-light   (the point's rows)
 *   Grade 3 (25 → 26 weeks)
 *     Life Cycles and Traits   L6  Peas in a Pod: Not All the Same            led + Class Graph: the class's own data on
 *                                  variation within a group of one kind of living thing
 *                                  NEW 3:variation-in-a-group                                     NGSS 3-LS3-1
 *
 * No unused English Grade 3 science page exists (the planet pages stay out, as the year design ruled), so the Grade 3
 * lesson is one the teacher leads: real pea pods, counted and measured, graphed on the Class Graph. Units whose
 * description counts their lessons get the new count (operator ruling 2026-11-25).
 *
 *   node scripts/units/year/place-ready-e5.en.science.js        (refuses to run twice; checks before it writes)
 * Then the chain of place-ready-e5.en.literacy.js (build-checks --unit=g1-materials-and-rafts).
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
const REVIEW = 'Stage E-5 2026-12-13';
const LESSONS = [
  { unit: 'g1-materials-and-rafts', def: { point: '1:sink-float', id: '1:sink-float#heavy-or-light', types: ['G1-408'] } },
  { unit: 'g3-life-cycles-and-traits', def: { point: '3:variation-in-a-group', led: true } },
];
const NEWPOINTS = [
  { tp: '3:variation-in-a-group', grade: '3', strand: 'Science', code: 'NGSS:3-LS3-1', tool: 'class-graph',
    skill: 'Collect and graph data from a group of living things of one kind (the peas in pea pods) and use it as evidence that traits vary within a group',
    tx: [['SCI.3.1.E', 'teaches'], ['SCI.3.1.F', 'teaches']],
    txWhy: 'Counting the peas and measuring the pods is «collect observations and measurements as evidence»; the class bar graph and the line of pods from shortest to longest are «construct appropriate graphic organizers to collect data, including tables, bar graphs». The Grade 3 TEKS name no standard on inherited traits, so no content row is claimed.' },
];
const DESCRIPTIONS = {
  'g1-materials-and-rafts': ['A Grade 1 science and engineering unit: 4 lessons on what things are made of, testing what sinks or floats, designing a raft, and testing two rafts.',
    'A Grade 1 science and engineering unit: 5 lessons on what things are made of, testing what sinks or floats, designing and testing rafts, and heavy or light.'],
  'g3-life-cycles-and-traits': ['A Grade 3 science unit: 5 lessons on butterfly and frog life cycles, flowers and seeds, raising mealworms, and traits from parents and from the environment.',
    'A Grade 3 science unit: 6 lessons on butterfly and frog life cycles, flowers and seeds, raising mealworms, traits from parents and the environment, and variation.'],
};
const NOTES_FILE = 'scripts/units/notes/en-science-e5.js';

// ---- everything is read and checked first
const notes = require(file(NOTES_FILE)).points;
for (const L of LESSONS) {
  const key = L.def.id || L.def.point, n = notes[key];
  if (!n || !n.title || !n.objective || !n.note || !n.note.mistake || !n.note.words || !n.note.watch) throw new Error('no whole teacher note of ' + key + ' in ' + NOTES_FILE);
  const all = [n.title, n.objective, n.routine || '', n.note.mistake, n.note.words, n.note.watch].join(' ');
  if (/[‘’“”]/.test(all)) throw new Error('the note of ' + key + ' has curly quotation marks');
  if (/\bfree\b|Premium/i.test(all)) throw new Error('the note of ' + key + ' says free or Premium');
  if (!n.routine || n.routine.length < 120 || n.routine.length > 450) throw new Error('the lesson ' + key + ' needs its hands-on routine of 120 to 450 characters (' + (n.routine || '').length + ')');
  const len = n.objective.length + n.note.mistake.length + n.note.words.length + n.note.watch.length + n.routine.length;
  if (len > 1900) throw new Error('the note of ' + key + ' has ' + len + ' letters (its sheet holds about 1,850)');
}
for (const [u, [, now]] of Object.entries(DESCRIPTIONS)) if (now.length < 110 || now.length > 168) throw new Error('description of ' + u + ': ' + now.length + ' characters');
const out = [];
const allPts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const has = (tp) => allPts.some((x) => x.id === tp);
{
  const assets = JSON.parse(read('frontend/content/teaching-graph/assets/en.json'));
  for (const L of LESSONS) for (const t of L.def.types || []) {
    const p = allPts.find((x) => x.id === L.def.point); if (!p || !p.types.includes(t)) throw new Error(t + ' is not a type of ' + L.def.point);
    const a = assets.types[t]; if (!a || !(a.p || []).reduce((x, y) => x + y, 0)) throw new Error(t + ' has no published English page');
  }
}
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of NEWPOINTS) {
    if (j.points.some((x) => x.tp === p.tp) || has(p.tp)) throw new Error(p.tp + ' exists: this script ran before');
    j.points.push({ tp: p.tp, grade: p.grade, strand: p.strand, code: p.code, skill: p.skill, led: true });   // taught by the teacher without a page
  }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/tools.json', raw = read(f), j = JSON.parse(raw);
  for (const p of NEWPOINTS) { const t = j.tools[p.tool]; if (!t) throw new Error('no tool ' + p.tool); if (t.points.includes(p.tp)) throw new Error(p.tool + ' lists ' + p.tp + ' already'); t.points.push(p.tp); }
  out.push([f, jsonLike(raw, j)]);
}
{
  const txNodes = new Set(JSON.parse(read('frontend/content/curricula/en-tx/framework.json')).nodes.map((n) => n.id));
  for (const p of NEWPOINTS) for (const [id] of p.tx) if (!txNodes.has(id)) throw new Error(id + ' is not a TEKS node');
}
for (const loc of fs.readdirSync(file('frontend/content/curricula')).filter((d) => fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)))) {
  const f = `frontend/content/curricula/${loc}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  for (const p of NEWPOINTS) {
    if (holder[p.tp]) throw new Error(loc + ': ' + p.tp + ' is authored already');
    holder[p.tp] = loc === 'en-tx'
      ? { rows: p.tx.map(([id, rel]) => ({ id, rel })), why: p.txWhy, review: REVIEW }
      : { none: 'not yet read against this curriculum', why: 'The point was added on 2026-12-13 for the English science of Grade 3 (Stage E-5: a data investigation the teacher leads, with real pea pods and the Class Graph); no unit of this language teaches it yet. Read it against the wording when one does.', review: REVIEW };
  }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/units/defs/en.json', raw = read(f), defs = JSON.parse(raw);
  const keys = new Set(defs.units.flatMap((u) => u.lessons.map((l) => l.id || l.point)));
  for (const L of LESSONS) {
    const u = defs.units.find((x) => x.id === L.unit); if (!u) throw new Error('no unit ' + L.unit);
    const key = L.def.id || L.def.point; if (keys.has(key)) throw new Error(key + ' is taught already: this script ran before');
    u.lessons.push(Object.assign({}, L.def));
    if (DESCRIPTIONS[u.id]) { const [was, now] = DESCRIPTIONS[u.id]; if (u.metaDescription !== was) throw new Error('the description of ' + u.id + ' is not the one this script replaces: ' + u.metaDescription); u.metaDescription = now; }
    console.log(u.id + ': ' + u.lessons.length + ' lessons, the last ' + key);
  }
  out.push([f, jsonLike(raw, defs)]);
}

// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + NEWPOINTS.map((p) => p.tp).join(', ') + '; ' + LESSONS.length + ' lessons appended');

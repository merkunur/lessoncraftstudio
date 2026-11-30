#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-3 (2026-11-30): the teaching points of the German Klasse-2 literacy pages of batch
 * DE-2a (Satzarten, Begleiter, Schreibschrift, Abschreiben, Rechtschreibstrategien, Oberbegriffe, Teekesselchen,
 * Leseflüssigkeit; Level Set yfd). Same shape as add-points-f3b.literacy.js; the KMK row is the German designer's line.
 *
 *   node scripts/units/year/add-points-f3d.literacy.js      (refuses to run twice)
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
const RF = 'Reading: Foundational Skills', L = 'Language', W = 'Writing', HW = 'Handwriting', SL = 'Speaking and Listening';
const POINTS = [
  { tp: '2:sentence-types', grade: '2', strand: L, types: ['G2-638'], after: '2:sentence-boundaries', de: 'D.2.2.5',
    skill: 'Tell the three kinds of sentence (statement, question, exclamation or request) by their meaning and their melody, end each with its mark (. ? !) and write one of each' },
  { tp: '2:articles-definite-indefinite', grade: '2', strand: L, types: ['G2-639'], after: '2:word-classes', de: 'D.5.4.5',
    skill: 'Name the article of a noun, definite (der, die, das) and indefinite (ein, eine), and use it in a short text: first a, then the' },
  { tp: '2:copy-correctly', grade: '2', strand: W, types: ['G2-642'], after: '2:cursive-writing', de: 'D.2.2.6',
    skill: 'Copy words and sentences correctly in steps (read, remember, cover, write, check), count the words and correct one\'s own mistakes' },
  { tp: '2:lengthen-to-spell', grade: '2', strand: RF, types: ['G2-643'], after: '2:spelling-rules', de: 'D.2.2.1',
    skill: 'Decide the letter at the end of a word (d or t, b or p, g or k) by making the word longer: the plural, the adjective before a noun, the verb in the we-form' },
  { tp: '2:derive-to-spell', grade: '2', strand: RF, types: ['G2-644'], after: '2:lengthen-to-spell', de: 'D.2.2.1',
    skill: 'Decide ä or e, äu or eu by finding the related word with a or au (Bäume from Baum, Häuser from Haus)' },
  { tp: '2:spelling-talk', grade: '2', strand: SL, types: ['G2-650'], after: '2:derive-to-spell', de: 'D.5.6.2',
    skill: 'Talk with a partner about how to spell a word: name the strategy (say it in syllables, lengthen, derive, remember) and agree on the spelling' },
  { tp: '2:reading-in-phrases', grade: '2', strand: RF, types: ['G2-653'], after: '2:read-and-answer', de: 'D.3.1.4',
    skill: 'Read across the end of a line in meaningful phrases and stop at the end of a sentence, not at the end of the line' },
  { tp: '2:partner-reading', grade: '2', strand: RF, types: ['G2-654'], after: '2:reading-in-phrases', de: 'D.3.1.6',
    skill: 'Read a short text again and again in a reading tandem (one reads, one coaches), count the words read in a minute and see the reading grow' },
];
const MAP = {
  'G2-640': '2:cursive-writing', 'G2-641': '2:cursive-writing',
  'G2-645': '2:spelling-rules', 'G2-646': '2:spelling-rules', 'G2-647': '2:spelling-rules', 'G2-649': '2:spelling-rules',
  'G2-648': '2:tricky-words-could-would-should', 'G2-651': '1:words-by-category', 'G2-652': 'K:two-meanings',
};
const UNREAD = 'not yet read against this curriculum';
const REVIEW = 'Stage F-3, 2026-11-30: the line the German designer of the year gave the lesson (design.de.literacy.json); the F-4 note writer reads it again with the unit';
const code = (tp) => 'READINESS:' + tp.split(':')[1];

const out = [];
const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) { if (existing.has(p.tp) || j.points.some((x) => x.tp === p.tp)) throw new Error(p.tp + ' exists: this script ran before'); j.points.push({ tp: p.tp, grade: p.grade, strand: p.strand, code: code(p.tp), skill: p.skill }); }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {   // in POINTS order, so a point placed after a new one finds it
    const list = j.subjects.literacy[p.grade]; if (!Array.isArray(list)) throw new Error('order: no literacy list of grade ' + p.grade);
    const i = list.indexOf(p.after); if (i < 0) throw new Error('order: grade ' + p.grade + ' has no ' + p.after);
    list.splice(i + 1, 0, p.tp);
  }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) all[t] = p.tp;
  for (const [t, tp] of Object.entries(all)) { if (j.types[t]) throw new Error(t + ' is listed already'); j.types[t] = tp; }
  out.push([f, jsonLike(raw, j)]);
}
const curricula = fs.readdirSync(file('frontend/content/curricula')).filter((d) => fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)));
for (const c of curricula) {
  const f = `frontend/content/curricula/${c}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  const fw = JSON.parse(read(`frontend/content/curricula/${c}/framework.json`));
  const ids = new Set(JSON.stringify(fw).match(/"id":\s*"[^"]+"/g).map((x) => x.replace(/"id":\s*"/, '').slice(0, -1)));
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(c + ': ' + p.tp + ' is authored already');
    if (c === 'de') {
      if (!ids.has(p.de)) throw new Error('de ' + p.tp + ': ' + p.de + ' is not in framework.json');
      holder[p.tp] = { rows: [{ id: p.de, rel: 'teaches' }], why: 'The German year design of literacy teaches this point with a lesson on ' + p.de + '.', review: REVIEW };
    } else {
      holder[p.tp] = { none: UNREAD, why: 'The point was added on 2026-11-30 for the German literacy year design (Stage F-3); ' + (c.startsWith('de-') ? 'the German note writer reads this state curriculum with the units (F-4).' : 'no unit of this language teaches it yet. Read it again when one does.'), review: REVIEW };
    }
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + POINTS.length + '; types mapped: ' + (Object.keys(MAP).length + POINTS.reduce((a, p) => a + p.types.length, 0)) + '; curricula: ' + curricula.length);

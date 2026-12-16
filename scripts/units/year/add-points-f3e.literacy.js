#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-4 (2026-12-07): the teaching points of the German Klasse-2 literacy pages of batch
 * DE-2b (Miteinander sprechen und zuhören, Sachtext und Tierplakat, Bücherei und Märchen, Erlebnis, Überarbeiten,
 * Einladung und Brief, Gedichte; Level Set yfe). Same shape as add-points-f3d.literacy.js; the KMK row is the German
 * designer's line (design.de.literacy.json). A new point only where no point of the graph fits; the other pages are
 * mapped onto the point that already teaches their skill (MAP).
 *
 *   node scripts/units/year/add-points-f3e.literacy.js      (refuses to run twice)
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
const L = 'Language', W = 'Writing', SL = 'Speaking and Listening', RL = 'Reading: Literature';
const POINTS = [
  { tp: '2:ask-to-clarify', grade: '2', strand: SL, types: ['G2-655'], after: '2:build-on-others-talk', de: 'D.1.2.1',
    skill: 'Notice when one has not understood what someone said (too fast, too quiet, an unknown word, no place named) and ask back with the fitting question' },
  { tp: '2:listen-with-a-purpose', grade: '2', strand: SL, types: ['G2-656'], after: '2:ask-to-clarify', de: 'D.1.2.3',
    skill: 'Read a listening task before a text is read aloud, listen twice with it in mind, note what it asked for and tell what helped one listen' },
  { tp: '2:discussion-roles', grade: '2', strand: SL, types: ['G2-657'], after: '2:listen-with-a-purpose', de: 'D.1.3.4',
    skill: 'Take a role in a group talk (talk leader, timekeeper, rule keeper, listener) with a role card, and keep a tally of how the talk rules were kept' },
  { tp: '2:voice-and-effect', grade: '2', strand: SL, types: ['G2-658'], after: '2:discussion-roles', de: 'D.1.1.6',
    skill: 'Say a sentence loud or soft, fast or slow, glad, sad or afraid as its situation needs, and hear how the voice changes what the listener understands' },
  { tp: '2:polite-requests', grade: '2', strand: L, types: ['G2-659'], after: '2:voice-and-effect', de: 'D.5.1.1',
    skill: 'Tell an order from a polite request, say how each one makes the listener feel, and turn orders into requests with please, could you and thank you' },
  { tp: '2:animal-poster', grade: '2', strand: SL, types: ['G2-661'], after: '2:animal-fact-file', de: 'D.1.4.2',
    skill: 'Plan a poster about an animal with a big title, a labelled picture and short keywords that can be read from afar, and check it against a list' },
  { tp: '2:present-with-cue-cards', grade: '2', strand: SL, types: ['G2-662'], after: '2:animal-poster', de: 'D.1.4.1',
    skill: 'Present an animal freely from three keyword cards and a poster, loud and clear, looking at the listeners, while a partner ticks a talk checklist' },
  { tp: '2:library-visit', grade: '2', strand: RL, types: ['G2-663'], after: '2:two-versions-of-a-tale', de: 'D.4.2.2',
    skill: 'Find one\'s way in a library by its plan and its shelf signs, find books by topic, copy a title and read the lending rules' },
  { tp: '2:book-profile', grade: '2', strand: RL, types: ['G2-664'], after: '2:library-visit', de: 'D.4.1.1',
    skill: 'Find the title, the author and the illustrator on a book cover and write a book profile with the main character, the setting and what the book is about' },
  { tp: '2:reading-journal', grade: '2', strand: RL, types: ['G2-665'], after: '2:book-profile', de: 'D.4.3.1',
    skill: 'Choose a just-right book (the five-finger test, what one likes) and keep a reading log or journal: the date, the title, the pages and minutes read, what happened, and what one noticed or wonders' },
  { tp: '2:fairy-tale-features', grade: '2', strand: RL, types: ['G2-666'], after: '2:reading-journal', de: 'D.4.1.4',
    skill: 'Recognise a fairy tale by its features (the opening and closing formula, magic, good and bad characters, the numbers three and seven, talking animals, a good ending)' },
  { tp: '2:poem-parts', grade: '2', strand: RL, types: ['G2-674'], after: '2:fairy-tale-features', de: 'D.4.3.7',
    skill: 'Name the parts of a poem, stanza, line and rhyme, count them, mark the rhyming words and add a stanza with rhyming words' },
  { tp: '2:write-an-invitation', grade: '2', strand: W, types: ['G2-672'], after: '2:friendly-letter', de: 'D.2.3.4',
    skill: 'Write an invitation that answers the five questions (who invites, what for, when, where, what to bring) with a greeting and a closing' },
];
// the pages whose skill a point of the graph already teaches
const MAP = {
  'G2-660': '2:text-features',           // a Sachtext with headings and captioned pictures, answers found by heading
  'G2-667': '2:retell-with-starters',    // Rotkäppchen retold from picture cards with Zuerst, Dann, Danach, Plötzlich, Zum Schluss
  'G2-668': '1:opinion-and-reason',      // my opinion of a story: stars, a word box and «weil»
  'G2-669': '2:true-story-plan-draft',   // an Erlebnis planned (Anfang, Mitte, Schluss) and written with time words and a feeling
  'G2-670': '2:revise-edit-story',       // a draft read aloud and revised by a checklist
  'G2-671': '2:revise-edit-story',       // feedback to a partner's text (two stars and a wish)
  'G2-673': '2:friendly-letter',         // the five parts of a letter, a letter and an envelope
  'G2-675': '1:recite-poem',             // a poem learnt by heart on the learning stairs
};
const UNREAD = 'not yet read against this curriculum';
const REVIEW = 'Stage F-4, 2026-12-07: the line the German designer of the year gave the lesson (design.de.literacy.json); read again by the German note writer with the unit';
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
      holder[p.tp] = { none: UNREAD, why: 'The point was added on 2026-12-07 for the German literacy year design (Stage F-4, Klasse 2); ' + (c.startsWith('de-') ? 'read this state curriculum with the German units.' : 'no unit of this language teaches it yet. Read it again when one does.'), review: REVIEW };
    }
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + POINTS.length + '; types mapped: ' + (Object.keys(MAP).length + POINTS.reduce((a, p) => a + p.types.length, 0)) + ' (' + Object.keys(MAP).length + ' onto existing points); curricula: ' + curricula.length);

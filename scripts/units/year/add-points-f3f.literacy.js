#!/usr/bin/env node
/**
 * Daily Teaching System, Stage F-4 (2026-12-08): the teaching points of the German Klasse-3 literacy pages of batches
 * DE-3a (G3-653 … G3-669, Level Set yff: Wortbildung, Zeitformen und Steigerung, Satzglieder, Komma und wörtliche Rede,
 * Wörterbuch und Rechtschreibung), DE-3b (G3-670 … G3-690, Level Set yfg: Sachtexte und Lesestrategien, Bücher,
 * Vortrag und Interview, Gedichte, Vorlesen und Theater) and DE-3c (G3-691 … G3-707: Gespräche führen, die Erzählung,
 * Berichten und Beschreiben). Same shape as add-points-f3e.literacy.js; the KMK row is the German designer's line
 * (design.de.literacy.json; for the Vorgangsbeschreibung, whose line names only the area "Texte verfassen — Texte
 * formulieren", the row of that area that lists instructions as a text type: D.2.4.3). A new point only where no
 * point of the graph fits; the other pages are mapped onto the point that already teaches their skill (MAP).
 *
 *   node scripts/units/year/add-points-f3f.literacy.js      (refuses to run twice)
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
const L = 'Language', W = 'Writing', SL = 'Speaking and Listening', RL = 'Reading: Literature', RI = 'Reading: Informational Text',
  RF = 'Reading: Foundational Skills', V = 'Vocabulary Acquisition and Use';
const POINTS = [
  // ── Gespräche führen (DE-3c) ──────────────────────────────────────────────────────────────────────────────────────
  { tp: '3:class-council', grade: '3', strand: SL, types: ['G3-691'], after: '3:story-discussion', de: 'D.1.1.4',
    skill: 'Prepare a concern for the class council (praise, a problem or a suggestion) with notes on what happened and what one wishes, present it and look for a solution together' },
  { tp: '3:i-messages', grade: '3', strand: SL, types: ['G3-692'], after: '3:class-council', de: 'D.1.3.3',
    skill: 'Turn a you-message in a quarrel into an I-message (how I feel, why, what I wish for) and answer one in a way that shows one has listened' },
  { tp: '3:discussion-stay-on-topic', grade: '3', strand: SL, types: ['G3-693'], after: '3:i-messages', de: 'D.1.3.1',
    skill: 'Take part in a discussion on one question: stay on the topic, link one\'s turn to what someone said with a sentence starter, give a reason, and observe how a group discussion goes' },
  { tp: '3:ask-and-summarize', grade: '3', strand: SL, types: ['G3-695'], after: '3:discussion-stay-on-topic', de: 'D.1.3.6',
    skill: 'Sum up in one\'s own words exactly what someone told, ask a question about it and give friendly feedback' },
  { tp: '3:du-or-sie', grade: '3', strand: L, types: ['G3-696'], after: '3:ask-and-summarize', de: 'D.5.1.2',
    skill: 'Choose between the familiar and the polite form of address (du or Sie) by whom one speaks to, and turn a request into the polite form' },
  { tp: '3:short-talk', grade: '3', strand: SL, types: ['G3-681'], after: '3:du-or-sie', de: 'D.1.4.3',
    skill: 'Prepare a short talk on a topic: ask questions about it, collect information, write keyword cards, plan what to show, and practise the talk' },
  { tp: '3:feedback-on-a-talk', grade: '3', strand: SL, types: ['G3-682'], after: '3:short-talk', de: 'D.1.1.7',
    skill: 'Listen to a talk with a checklist, mark how loud, clear and free it was, and give praise and one concrete tip for the next time' },
  { tp: '3:interview', grade: '3', strand: SL, types: ['G3-683'], after: '3:feedback-on-a-talk', de: 'D.1.3.5',
    skill: 'Tell open questions from yes-no questions, write interview questions in the polite form, take keyword notes of the answers and write them up' },
  // ── Wortbildung, Wortarten, Sätze (DE-3a) ─────────────────────────────────────────────────────────────────────────
  { tp: '3:noun-suffixes-ung-heit-keit', grade: '3', strand: V, types: ['G3-653'], after: '3:root-words-in-context', de: 'D.5.4.1',
    skill: 'Form nouns from verbs and adjectives with the suffixes -ung, -heit and -keit, write them with their article and a capital letter, and use them in sentences' },
  { tp: '3:perfect-tense', grade: '3', strand: L, types: ['G3-656'], after: '3:past-tense-verbs', de: 'D.5.4.3',
    skill: 'Form the spoken past (Perfekt) with haben or sein and the participle, choose sein for verbs of movement, and turn sentences into it' },
  { tp: '3:sentence-parts', grade: '3', strand: L, types: ['G3-659'], after: '3:perfect-tense', de: 'D.5.4.4',
    skill: 'Find the parts of a sentence by moving them around (the words that stay together are one part, the verb stays in second place) and start a sentence with the part that answers a question' },
  { tp: '3:predicate', grade: '3', strand: L, types: ['G3-660'], after: '3:sentence-parts', de: 'D.5.4.4',
    skill: 'Find the predicate of a sentence, also when it has two parts, name its base form, and tell where it stands in a statement and in a question' },
  { tp: '3:subject', grade: '3', strand: L, types: ['G3-661'], after: '3:predicate', de: 'D.5.4.3',
    skill: 'Find the subject of a sentence with the question who or what, also when it does not stand first, and make the verb fit the subject' },
  { tp: '3:abstract-nouns', grade: '3', strand: L, types: ['G3-658'], after: '3:parts-of-speech', de: 'D.2.2.4',
    skill: 'Recognise nouns for feelings and ideas that one cannot touch (joy, courage, idea) with the article test, and write them with a capital letter' },
  { tp: '3:commas-in-lists', grade: '3', strand: L, types: ['G3-662'], after: '3:capitals-in-titles', de: 'D.2.2.5',
    skill: 'Separate the items of a list of things or of actions with commas, with no comma before and or or' },
  { tp: '3:look-up-base-form', grade: '3', strand: L, types: ['G3-666'], after: '3:dictionary-glossary', de: 'D.2.2.7',
    skill: 'Find the base form of a word as it stands in a text (the singular of a noun, the infinitive of a verb, the plain form of an adjective) and look that form up in a dictionary' },
  { tp: '3:proofread-own-text', grade: '3', strand: L, types: ['G3-668'], after: '3:look-up-base-form', de: 'D.2.2.8',
    skill: 'Check a text for mistakes with a checklist of steps (capitals, punctuation, syllables, lengthening or deriving, the dictionary), correct each word and name the step that found it' },
  { tp: '3:prefixes-ver-vor', grade: '3', strand: L, types: ['G3-669'], after: '3:suffixes-able-ment-ness-ful-less', de: 'D.2.2.1',
    skill: 'Build verbs with the prefixes ver- and vor-, always spelled with v, and tell f from v at the start of other words' },
  // ── Die Erzählung, Berichten und Beschreiben (DE-3c) ──────────────────────────────────────────────────────────────
  { tp: '3:story-arc', grade: '3', strand: W, types: ['G3-697'], after: '3:commas-in-lists', de: 'D.2.4.1',
    skill: 'Put the parts of a story on a tension curve (introduction, build-up, high point, ending) and write a missing introduction' },
  { tp: '3:revise-a-story', grade: '3', strand: W, types: ['G3-700', 'G3-701'], after: '3:words-for-effect', de: 'D.2.5.1',
    skill: 'Check a story draft against a checklist, give helpful feedback in a writing conference, and decide as the author what to change' },
  { tp: '3:final-copy', grade: '3', strand: W, types: ['G3-702'], after: '3:revise-a-story', de: 'D.2.1.3',
    skill: 'Write a fair copy of a text with a title, a margin and paragraphs for its beginning, middle and end' },
  { tp: '3:write-a-report', grade: '3', strand: W, types: ['G3-703'], after: '3:final-copy', de: 'D.2.4.3',
    skill: 'Write a report of an event that answers who, what, when, where, how and why, in the past and in order, without words of feeling or exaggeration' },
  { tp: '3:write-for-a-reader', grade: '3', strand: W, types: ['G3-704'], after: '3:write-a-report', de: 'D.2.3.3',
    skill: 'Think about what a reader wants to know and write about the same event differently for different readers' },
  { tp: '3:describe-an-object', grade: '3', strand: W, types: ['G3-705'], after: '3:write-for-a-reader', de: 'D.2.4.3',
    skill: 'Describe an object so exactly (colour, pattern, shape, size, material, what is special) that a reader can tell it from similar objects' },
  { tp: '3:write-instructions', grade: '3', strand: W, types: ['G3-706'], after: '3:describe-an-object', de: 'D.2.4.3',
    skill: 'Put the pictures of a process in order and write instructions step by step with order words, and describe a game one knows' },
  { tp: '3:spoken-and-written', grade: '3', strand: L, types: ['G3-707'], after: '3:write-instructions', de: 'D.5.2.1',
    skill: 'Tell words one only says when speaking from words that fit a written text, and write spoken sentences as one writes them in a report' },
  // ── Sachtexte erschließen (DE-3b) ─────────────────────────────────────────────────────────────────────────────────
  { tp: '3:prior-knowledge', grade: '3', strand: RI, types: ['G3-670'], after: '3:answer-with-evidence', de: 'D.3.4.1',
    skill: 'Before reading, set a reading goal from the title and the pictures, note what one already knows and wants to know, and after reading check what the text says' },
  { tp: '3:mark-key-words', grade: '3', strand: RI, types: ['G3-671'], after: '3:prior-knowledge', de: 'D.3.4.2',
    skill: 'While reading, mark only the words that answer one\'s reading goal, mark unknown words and explain them, and note what each paragraph is about' },
  { tp: '3:text-purposes', grade: '3', strand: RI, types: ['G3-673'], after: '3:events-cause-effect', de: 'D.4.1.3',
    skill: 'Tell texts that inform, instruct or set rules apart by their features (facts, numbered steps and command words, must and may)' },
  { tp: '3:information-sources', grade: '3', strand: RI, types: ['G3-674'], after: '3:text-purposes', de: 'D.4.2.3',
    skill: 'Choose the source that answers a question (a children\'s encyclopaedia, a non-fiction book, a timetable, a person to ask, the internet), look an answer up and name the source' },
  // ── Bücher lesen und vorstellen (DE-3b) ───────────────────────────────────────────────────────────────────────────
  { tp: '3:choose-a-book', grade: '3', strand: RL, types: ['G3-676'], after: '3:characters-actions', de: 'D.4.2.1',
    skill: 'Choose a book by what one likes to read, by its cover and its blurb, tell fiction from non-fiction and give a reason for the choice' },
  { tp: '3:book-presentation', grade: '3', strand: SL, types: ['G3-677'], after: '3:choose-a-book', de: 'D.4.5.3',
    skill: 'Present a book to the class from keyword cards (title, author, characters, what happens, a passage, an opinion) and practise with a checklist' },
  { tp: '3:audiobook-log', grade: '3', strand: RL, types: ['G3-680'], after: '3:book-presentation', de: 'D.4.1.5',
    skill: 'Listen to an audiobook with a listening log (characters, place, what happens, sounds), draw a favourite scene and tell how listening differs from reading' },
  // ── Gedichte, Vorlesen und Theater (DE-3b) ────────────────────────────────────────────────────────────────────────
  { tp: '3:poem-rhyme-simile-repetition', grade: '3', strand: RL, types: ['G3-685'], after: '3:chapters-scenes-stanzas', de: 'D.5.5.2',
    skill: 'Find the rhyme scheme of a poem (couplets or alternate rhyme), a comparison with like and a repetition, and write comparisons of one\'s own' },
  { tp: '3:prepare-reading-aloud', grade: '3', strand: RF, types: ['G3-686'], after: '3:poem-rhyme-simile-repetition', de: 'D.3.1.5',
    skill: 'Prepare a text for reading aloud with reading marks (pauses, stressed words, the voice going up, louder and softer) and practise it' },
  { tp: '3:read-aloud-to-an-audience', grade: '3', strand: SL, types: ['G3-687'], after: '3:prepare-reading-aloud', de: 'D.4.5.1',
    skill: 'Choose a favourite text, plan a short introduction, read it aloud to listeners and take their feedback' },
  { tp: '3:freeze-frames', grade: '3', strand: SL, types: ['G3-688'], after: '3:read-aloud-to-an-audience', de: 'D.1.4.4',
    skill: 'Plan and build a freeze frame of a scene that shows each character\'s feeling with face and posture, and give each character a thought' },
  { tp: '3:perform-a-play', grade: '3', strand: RL, types: ['G3-689'], after: '3:freeze-frames', de: 'D.4.5.5',
    skill: 'Read a short play, find one\'s role and its lines, mark the words to stress, plan the props and perform the play' },
  { tp: '3:reflect-on-learning', grade: '3', strand: SL, types: ['G3-690'], after: '3:two-texts-one-topic', de: 'D.1.3.7',
    skill: 'Look back on a school year with a learning map: mark what one can do well, what one is proud of and what one still practises, and tell others about it' },
];
// the pages whose skill a point of the graph already teaches
const MAP = {
  'G3-654': '3:past-tense-verbs',             // Präsens und Präteritum regelmäßiger Verben (ich spiele, ich spielte)
  'G3-655': '3:past-tense-verbs',             // unregelmäßige Verben im Präteritum (ging, sah, kam): Memory und Lückengeschichte
  'G3-657': '3:comparing-adjectives-adverbs', // groß, größer, am größten; Vergleiche mit als und so … wie
  'G3-663': '3:dialogue-and-description',     // wörtliche Rede: Redezeichen setzen
  'G3-664': '3:dialogue-and-description',     // wörtliche Rede: Begleitsatz vorn und hinten, Wortfeld „sagen“
  'G3-665': '3:dictionary-glossary',          // das Wörterbuch: Abc bis zum dritten Buchstaben, Daumenregister, Leitwörter
  'G3-667': '3:tricky-words-enough-though-ocean', // Fremdwörter als Merkwörter (lesen, zudecken, schreiben, vergleichen)
  'G3-672': '3:main-idea-key-details',        // Zwischenüberschriften, das Wichtigste unterstreichen, Stichwortzettel
  'G3-675': '3:introduce-and-group',          // ein Sachtext vom Cluster: Karten an Äste, ein Absatz je Ast mit Zwischenüberschrift
  'G3-678': '3:story-discussion',             // das literarische Gespräch mit Gesprächskarten, vorbereitet und nachbereitet
  'G3-679': '3:characters-actions',           // wie sich Lotta fühlt, woran man es im Text merkt, ein Brief an sie
  'G3-684': '3:chapters-scenes-stanzas',      // Geschichte, Gedicht oder Theaterszene an ihren Merkmalen erkennen
  'G3-694': '3:opinion-and-reasons',          // Meinung, Gründe, Beispiel und Schluss im Argumente-Burger
  'G3-698': '3:plan-a-story',                 // gemeinsam eine Geschichte zu einem Reizwort planen
  'G3-699': '3:words-for-effect',             // neue Satzanfänge und treffende Verben statt eines langweiligen Textes
};
const UNREAD = 'not yet read against this curriculum';
const REVIEW = 'Stage F-4, 2026-12-08: the line the German designer of the year gave the lesson (design.de.literacy.json); read again by the German note writer with the unit';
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
  const want = []; for (let n = 653; n <= 707; n++) want.push('G3-' + n);
  const missing = want.filter((t) => !all[t]); if (missing.length || Object.keys(all).length !== want.length) throw new Error('types not covered exactly: ' + missing.join(' '));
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
      holder[p.tp] = { none: UNREAD, why: 'The point was added on 2026-12-08 for the German literacy year design (Stage F-4, Klasse 3); ' + (c.startsWith('de-') ? 'read this state curriculum with the German units.' : 'no unit of this language teaches it yet. Read it again when one does.'), review: REVIEW };
    }
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('points added: ' + POINTS.length + '; types mapped: ' + (Object.keys(MAP).length + POINTS.reduce((a, p) => a + p.types.length, 0)) + ' (' + Object.keys(MAP).length + ' onto existing points); curricula: ' + curricula.length);

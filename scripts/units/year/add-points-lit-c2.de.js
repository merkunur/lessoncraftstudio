#!/usr/bin/env node
/**
 * Daily Teaching System, German Deutsch Klasse 1-3 and Kita/Vorschule themes (Batch DE-LIT-C2, G5, 2026-12-17): the
 * teaching points of the German pages K-777 … K-788, G1-963 … G1-965, G2-975 … G2-985 and G3-444 … G3-469
 * (types/_shared/lit-de-c2*.js). Same shape as add-points-math-c2.de.js. Every page goes to ONE point:
 *
 *   NEW   the points the German curricula (BG Bayern, NRW Bildungsgrundsätze, LehrplanPLUS, KMK, Sachsen) asked for and
 *         the graph did not have (LIT-NEEDS.md): town and country, good for tomorrow, food from around the world, places of
 *         faith, planning, picture signs, building instruments, big questions, helping; pictures/numbers/letters,
 *         sitting and holding the pencil; reading a children's web page, observing and guessing, body language and
 *         opinions, playing a character, precise adjectives, the r after a vowel; checking sources, media as tools,
 *         reading strategies, checking statements, story cards, handwriting check, collecting ideas, text types,
 *         endings that agree, word parts, double consonant or ie, word stems, hyphenation, the word card file;
 *   MAP   the pages that teach a point the graph has already (K:birds-eye-view, 3:search-words, …).
 *
 * It writes extra-points.json, order.json (the subject of each point's strand) and type-additions.json (each read and
 * written in one pass, at the moment of writing, so a builder working beside it keeps its own entries). The curriculum
 * lines are not written here (frontend/content/curricula/ is outside this batch).
 *
 *   node scripts/units/year/add-points-lit-c2.de.js      (keeps what it wrote before; stops on a foreign entry)
 * Then: node scripts/teaching-graph/build-points.js · scripts/teaching-graph/gates.js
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
const SS = 'Social Studies', SCM = 'Science — Materials & Recycling', MD = 'Measurement & Data', LR = 'Logical Reasoning';
const FS = 'Reading: Foundational Skills', HW = 'Handwriting', RI = 'Reading: Informational Text', SL = 'Speaking and Listening', LA = 'Language', WR = 'Writing';
const P = (tp, strand, code, type, skill) => ({ tp, grade: tp.split(':')[0], strand, code, types: [type], skill });
const POINTS = [
  P('K:town-and-country', SS, 'DE BG 9.4.1', 'K-777', 'Tell what belongs to the town (high-rise, tram, taxi, traffic light) and what to the country (tractor, cows, combine harvester) and say where one lives'),
  P('K:good-for-tomorrow', SCM, 'DE GR 3.2.7.4', 'K-778', 'Tell from everyday scenes what helps the earth (saving water, sun and wind power) and what harms it (litter in a stream, oil and paint down the drain, exhaust)'),
  P('K:food-from-around-the-world', SS, 'DE BG 3.6.5', 'K-779', 'Know that people around the world eat with different things (spoon, fork, chopsticks, hands) and that every way is right'),
  P('K:special-places-of-faith', SS, 'DE BG 6.6.1 / 6.2.2', 'K-780', 'Know places where people pray (church, mosque, synagogue) and a sign of each (bells, minaret, the Hanukkah lamp), and speak of every faith with respect'),
  P('K:plan-count-measure', MD, 'DE BG 7.1.6 / 8.3.2 / 7.2.7', 'K-781', 'Plan with quantities in daily life: one cup for each child, the dot card that matches a recipe, the longest or shortest paper chain'),
  P('K:picture-signs-for-order', LR, 'DE BG 7.5.6', 'K-782', 'Read picture signs on boxes and tidy each thing into the box whose sign shows where it belongs'),
  P('K:build-instruments', SCM, 'DE BG 8.4.3', 'K-784', 'Build simple instruments from household things (a pot as a drum, rice in a can, rubber bands over a box) and say how they sound'),
  P('K:big-questions', SS, 'DE BG 6.1.2 / 6.1.3 / 6.5.2', 'K-785', 'Wonder about big questions (friendship, fear, where the wind goes), share a thought in a picture and listen to the thoughts of others'),
  P('K:helping-others', SS, 'DE BG 4.2.1 / 6.4.4', 'K-786', 'See who needs help and what helps, collect for an animal shelter with a tally, and help a younger child'),
  P('1:pictures-numbers-letters', FS, 'DE DE.1-2.3.1.2', 'G1-963', 'Tell pictures, numbers and letters apart, and letters, words and numbers: letters make words, digits make numbers'),
  P('1:sit-and-hold-the-pencil', HW, 'DE D1/2.3.1.5 / D.2.1.s1 / DE.1-2.2.1.2', 'G1-964', 'Sit upright with both feet on the floor, hold the pencil loosely with three fingers, and draw even swings on lines'),
  P('2:read-a-kids-web-page', RI, 'DE D.3.3.s5 / s6 / D.3.3.3 / D.4.1.6', 'G2-975', 'Find the parts of a children\'s web page (menu, search box, link, back arrow, caption), read its text, and ask an adult before clicking something odd'),
  P('2:observe-guess-conclude', SL, 'DE D1/2.1.4.1 / D3/4.1.4.1', 'G2-976', 'Tell what one sees from what one guesses, choose the best guess with a reason, and solve a puzzle by drawing conclusions from clues'),
  P('2:body-language-and-views', SL, 'DE D.4.1.s1 / s2 / k1 / DE.3.5.2.1', 'G2-979', 'Read what gestures and faces say without words, give an opinion with a reason, and respect a different opinion'),
  P('2:play-a-character', SL, 'DE D1/2.1.5.1 / .2 / .4', 'G2-982', 'Play a character: choose a voice, a way of moving and a feeling that fit, and say a line so the feeling shows'),
  P('2:describe-precisely-with-adjectives', LA, 'DE D1/2.4.3.6', 'G2-983', 'Read and write riddles in which every adjective counts (size, colour, shape), and choose precise adjectives over vague ones'),
  P('2:hear-r-after-vowel', FS, 'DE D1/2.4.4.a.6', 'G2-984', 'Hear and write the r after a vowel (Garten, Korb) and the -er ending that sounds like -a (Eimer, Fenster)'),
  P('3:check-sources', RI, 'DE D.4.2.4 / D.3.3.k9 / DE.3.4.5.1', 'G3-468', 'Tell information, advertising and opinion apart, compare two sources and say whom to believe and why'),
  P('3:media-and-what-they-are-for', RI, 'DE D.5.1.4 / D3/4.2.1.6', 'G3-467', 'Choose the medium or device that helps with a task and tell what a programme wants (inform, entertain, sell)'),
  P('3:choose-a-reading-strategy', RI, 'DE D.3.2.g4 / g5 / D3/4.1.1.5 / D1/2.2.3.9', 'G3-466', 'Notice where reading gets stuck (a technical word, a dialect word, a long sentence) and choose a strategy that helps'),
  P('3:check-statements-against-text', RI, 'DE DE.3.3.3.3', 'G3-465', 'Check statements against a text: true, not true, or not in the text, find the sentence that proves it, and tell what one can infer'),
  P('3:tell-with-a-story-card', SL, 'DE DE.3.1.1.1 / D.1.2.g2', 'G3-464', 'Tell a story with a story card: beginning, climax and ending in key words, and plan an own story the same way'),
  P('3:check-my-handwriting', HW, 'DE D3/4.3.1.1 / DE.3.2.1.1 / .3 / D3/4.3.1.3 / D.2.1.k1 / D3/4.3.1.2', 'G3-459', 'Check handwriting for size, slant, spacing and the line, choose the script and the pen for a task, and copy neatly'),
  P('3:collect-ideas-before-writing', WR, 'DE D3/4.3.2.2 / DE.3.5.7.2 / D.2.2.g5', 'G3-458', 'Collect ideas before writing in a cluster and a word bank sorted by word class, and use them in a text'),
  P('3:story-report-opinion', WR, 'DE D3/4.4.3.14', 'G3-456', 'Tell a story, a report and an opinion text apart by their features and write a sentence of each'),
  P('3:endings-that-agree', LA, 'DE D3/4.4.4.c.3 / DE.3.5.5.3', 'G3-452', 'Write verb endings that agree with the person (ich spiele, du spielst, wir spielen) and article words that agree with the noun (mein Ball, meine Mütze, dieses Haus)'),
  P('3:prefix-stem-suffix', LA, 'DE D3/4.4.3.1', 'G3-450', 'Find the word stem in a word, build words from prefix, stem and suffix, and write nouns made with -ung, -heit, -keit, -er, -in with a capital'),
  P('3:double-consonant-or-ie', FS, 'DE D3/4.4.4.a.2', 'G3-447', 'Hear whether a vowel is short or long and write a double consonant after a short vowel and ie after a long i'),
  P('3:derive-from-the-word-stem', FS, 'DE D3/4.4.4.b.1', 'G3-446', 'Find word families by their stem and write ä or äu when a related word has a or au (Fähre – fahren, Häuser – Haus)'),
  P('3:hyphenate-at-line-end', FS, 'DE D3/4.4.4.a.1', 'G3-445', 'Split words at the end of a line by syllables: one consonant goes on, ck stays together, st is split'),
  P('3:practise-with-a-word-card-file', FS, 'DE D3/4.4.4.1 / .4.4 / DE.3.2.5.1 / .5.2 / D3/4.4.4.5', 'G3-444', 'Practise spelling alone: copy in five steps, find the mistake in a copy, choose a strategy, and move cards through a word card file'),
];
const MAP = {
  'K-783': 'K:birds-eye-view',          // twin of K-377
  'K-787': 'K:what-to-share-online',    // twin of K-740
  'K-788': 'K:books-screens-sounds',    // twin of K-845
  'G1-965': 'K:spell-first-words',      // twin of K-837
  'G2-977': '3:reflect-on-learning',    // twin of G3-690
  'G2-978': '3:feedback-on-a-talk',
  'G2-980': '2:listen-with-a-purpose',
  'G2-981': '2:give-oral-instructions',
  'G2-985': '2:spelling-talk',
  'G3-469': '3:search-words',
  'G3-463': '3:spoken-and-written',
  'G3-462': '3:perform-a-play',
  'G3-461': '3:class-survey',
  'G3-460': '2:present-with-cue-cards',
  'G3-457': '3:write-a-letter-or-invitation',
  'G3-455': '3:comics-and-picture-books',
  'G3-454': '3:parts-of-speech',
  'G3-453': '1:verb-tense',
  'G3-451': '2:sentence-types',
  'G3-449': '2:compound-words',
  'G3-448': '2:lengthen-to-spell',
};

const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json');
const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
const want = [];
for (let n = 777; n <= 788; n++) want.push('K-' + n);
for (let n = 963; n <= 965; n++) want.push('G1-' + n);
for (let n = 975; n <= 985; n++) want.push('G2-' + n);
for (let n = 444; n <= 469; n++) want.push('G3-' + n);
const missing = want.filter((t) => !all[t]); if (missing.length || Object.keys(all).length !== want.length) throw new Error('types not covered exactly: ' + missing.join(' '));
// where each NEW point goes in the teaching order of its grade and subject: after this point
const AFTER = {
  'K:town-and-country': 'K:neighborhood-map', 'K:special-places-of-faith': 'K:family-traditions', 'K:food-from-around-the-world': 'K:festivals-of-the-world',
  'K:big-questions': 'K:children-conference', 'K:helping-others': 'K:community-helpers',
  'K:good-for-tomorrow': 'K:natural-made', 'K:build-instruments': 'K:good-for-tomorrow',
  'K:plan-count-measure': 'K:compare-groups', 'K:picture-signs-for-order': 'K:matrix-logic',
  '1:pictures-numbers-letters': '1:rhyming', '1:sit-and-hold-the-pencil': '1:letter-sound-intro',
  '2:read-a-kids-web-page': '2:print-web-infographic', '2:observe-guess-conclude': '2:listen-with-a-purpose', '2:body-language-and-views': '2:polite-requests',
  '2:play-a-character': '2:character-voices', '2:describe-precisely-with-adjectives': '2:compare-with-adjectives', '2:hear-r-after-vowel': '2:spelling-rules',
  '3:check-sources': '3:information-sources', '3:media-and-what-they-are-for': '3:comic-web-page-audiobook', '3:choose-a-reading-strategy': '3:read-mark-and-fix',
  '3:check-statements-against-text': '3:answer-with-evidence', '3:tell-with-a-story-card': '3:short-talk', '3:check-my-handwriting': '3:cursive-sentences',
  '3:collect-ideas-before-writing': '3:plan-a-story', '3:story-report-opinion': '3:text-purposes', '3:endings-that-agree': '3:subject-verb-agreement',
  '3:prefix-stem-suffix': '3:root-words-in-context', '3:double-consonant-or-ie': '3:spell-common-words', '3:derive-from-the-word-stem': '3:double-consonant-or-ie',
  '3:hyphenate-at-line-end': '3:syllable-types-split-and-spell', '3:practise-with-a-word-card-file': '3:proofread-and-publish',
};
for (const p of POINTS) if (!AFTER[p.tp]) throw new Error(p.tp + ': no place in the teaching order');
const subjectOf = (p) => strands[p.strand][1];
// read-modify-write, each file at once. An entry this script wrote before is kept as it is (the script can run again);
// an entry of someone else under the same name stops it.
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    const row = { tp: p.tp, grade: p.grade, strand: p.strand, code: p.code, skill: p.skill }, had = j.points.find((x) => x.tp === p.tp);
    if (had) { if (!same(had, row)) throw new Error(p.tp + ' exists with other content'); continue; }
    if (existing.has(p.tp)) throw new Error(p.tp + ' is a point already');
    j.points.push(row);
  }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
{
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  // a point placed after another new point waits for it
  const todo = POINTS.slice(); let guard = 0;
  while (todo.length && guard++ < 200) {
    const p = todo.shift(), list = (j.subjects[subjectOf(p)] || {})[p.grade];
    if (!Array.isArray(list)) throw new Error('order: no ' + subjectOf(p) + ' list of grade ' + p.grade);
    if (list.includes(p.tp)) continue;
    const i = list.indexOf(AFTER[p.tp]);
    if (i < 0) { if (POINTS.some((q) => q.tp === AFTER[p.tp])) { todo.push(p); continue; } throw new Error('order: ' + subjectOf(p) + ' grade ' + p.grade + ' has no ' + AFTER[p.tp]); }
    list.splice(i + 1, 0, p.tp);
  }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  for (const [t, tp] of Object.entries(all)) { if (j.types[t]) { if (j.types[t] !== tp) throw new Error(t + ' is listed already'); continue; } j.types[t] = tp; }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
console.log('points: ' + POINTS.length + ' new; types mapped: ' + Object.keys(all).length + ' (' + Object.keys(MAP).length + ' onto existing points)');

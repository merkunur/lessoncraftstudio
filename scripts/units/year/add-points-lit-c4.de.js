#!/usr/bin/env node
/**
 * Daily Teaching System, German Deutsch Klasse 1-3 and Kita/Vorschule (Batch DE-LIT-C4, G5, 2026-12-17): the teaching
 * points of the German pages K-789 … K-796, G1-966 … G1-970, G2-916 … G2-931, G3-433 … G3-443 and G3-260 … G3-269
 * (types/_shared/lit-de-c4*.js). Same shape as add-points-lit-c2.de.js. Every page goes to ONE point:
 *
 *   NEW   the points the German curricula asked for and the graph did not have at the line's grade (c4/NEEDS-lit.md):
 *         favourite media, many answers to big questions, songs of the world, measuring craft material, pictures of the
 *         great (P), the kitchen as a lab (P); my reading story, flash words, writing little words, writing tells
 *         something; talking about my learning, the practice plan, feedback and a writing goal, the fair copy, practising
 *         learning words, frequent words, before and after, everyday and school language, pens and legible script,
 *         reading aloud with marks, word groups; comparing solutions and team feedback, words by heart, thinking steps,
 *         lengthening in every case, compound nouns with linking letters, umbrella terms, sentence types and effect,
 *         dialect and standard, misunderstandings, reading speed, the reading tandem, finding a book in the library;
 *   MAP   the pages that teach a point the graph has already at the right grade.
 *
 * It writes extra-points.json, order.json (the subject of each point's strand) and type-additions.json (each read and
 * written in one pass, at the moment of writing, so a builder working beside it keeps its own entries).
 *
 *   node scripts/units/year/add-points-lit-c4.de.js      (keeps what it wrote before; stops on a foreign entry)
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
const SS = 'Social Studies', MD = 'Measurement & Data';
const FS = 'Reading: Foundational Skills', HW = 'Handwriting', RI = 'Reading: Informational Text', RL = 'Reading: Literature', SL = 'Speaking and Listening', LA = 'Language', WR = 'Writing';
// a P: point (Vorschule) lives in the K lists, as the P: points already in the graph do
const P = (tp, strand, code, type, skill) => ({ tp, grade: tp.startsWith('P:') ? 'K' : tp.split(':')[0], strand, code, types: [type], skill });
const POINTS = [
  P('K:my-favourite-media', SL, 'DE BG 10.2.4', 'K-789', 'Show and tell which picture books, audio plays, films and games one likes, how often one uses them, and listen to what another child likes'),
  P('K:many-answers-to-big-questions', SS, 'DE BG 6.2.2', 'K-790', 'Hear how Christian, Muslim, Jewish and non-religious families answer the same big question, point to each answer and draw what one thinks oneself'),
  P('K:songs-from-around-the-world', SS, 'DE BG 6.6.3', 'K-791', 'Learn a children’s song from another country, follow its picture song card, find the missing picture and tell what comes next in the song'),
  P('K:measure-material-for-crafts', MD, 'DE BG 7.2.7', 'K-792', 'Measure craft material with paper strips: compare two chains, count the strips of a chain and work out how many strips a longer chain or two crowns need'),
  P('P:pictures-of-the-great', SS, 'READINESS:pictures-of-the-great', 'K-795', 'Draw what one thinks of when looking at the sky and what is very important or precious to oneself, and tell about the picture'),
  P('P:kitchen-lab', MD, 'READINESS:kitchen-lab', 'K-796', 'Read a picture recipe, count the ingredients on a dot card, tell which of two things is heavier on a balance and how much is needed for two doughs'),
  P('1:my-reading-story', RL, 'DE D1/2.2.1.1', 'G1-966', 'At the start of school, draw and name one’s favourite picture book, audiobook or film from kindergarten and compare it with another child’s'),
  P('1:flash-words', FS, 'DE D.3.1.s2 / DE.1-2.3.2.4', 'G1-967', 'Read frequent little words (und, ist, die, ein …) at a glance from flash cards and find them again in a short text'),
  P('1:write-function-words', FS, 'DE DE.1-2.2.7', 'G1-968', 'Write the little words und, ist, der, die, das, ein, nicht and mit correctly with read, cover, write and compare'),
  P('1:writing-tells-something', FS, 'DE DE.1-2.3.1.1', 'G1-970', 'Understand that writing tells something: what signs, notes and invitations say, and write a sign of one’s own'),
  P('2:talk-about-my-learning', SL, 'DE D1/2.1.4.2 / D1/2.1.4.4 / D1/2.1.4.7', 'G2-916', 'Say what one can already do, what one still practises and what helped, and choose a way of practising that really helps'),
  P('2:my-practice-plan', SL, 'DE D1/2.1.4.6 / D1/2.1.4.3', 'G2-917', 'Read and keep a practice plan with a goal, a way of practising, practice days and a result, and compare two results of the same task'),
  P('2:feedback-and-writing-goal', WR, 'DE D1/2.1.2.6 / D1/2.3.3.1 / D1/2.3.3.2 / D1/2.3.3.4', 'G2-918', 'Give friendly feedback with praise and a tip, check what went well in a story, choose the tip that fits and set oneself a writing goal'),
  P('2:fair-copy', HW, 'DE D1/2.3.3.6', 'G2-919', 'Read revision marks (crossed out and corrected, inserted word) and copy the revised text neatly and without mistakes as a fair copy'),
  P('2:practise-learning-words', LA, 'DE D1/2.4.4.1 / DE.1-2.2.6.1 / DE.1-2.2.6.2', 'G2-920', 'Practise learning words with copying in five steps and partner dictation, and sort words by spelling strategy (syllables, lengthening, remembering)'),
  P('2:spell-frequent-words', FS, 'DE D1/2.4.4.6', 'G2-921', 'Write frequent words such as sind, sie, hat, war and sehr correctly with read, cover, write and check'),
  P('2:what-i-knew-what-i-learned', RI, 'DE D1/2.2.4.2 / D1/2.2.3.9', 'G2-924', 'Compare what one knew before reading with what the text adds, check what the text really says and tell what helped understanding'),
  P('2:everyday-and-school-language', LA, 'DE D1/2.4.2.1 / DE.1-2.1.1.4 / DE.1-2.5.2.1', 'G2-926', 'Turn vague everyday sentences (das Ding, macht) into precise school-language sentences and write a told scene down properly'),
  P('2:writing-tools-and-legible-script', HW, 'DE D1/2.3.1.6 / DE.1-2.2.1.3 / DE.1-2.2.2.2', 'G2-929', 'Try pencil, crayon, fountain pen and felt pen, choose the pen for a job and check handwriting for size, slant, spacing and the line'),
  P('2:read-aloud-with-marks', FS, 'DE D1/2.2.4.7 / DE.1-2.4.6.2', 'G2-930', 'Prepare reading aloud: find sound words, clap on the stressed syllable and read a sentence softly, loudly or asking as its speech verb says'),
  P('2:word-groups', LA, 'DE DE.1-2.5.7.3', 'G2-931', 'Cut sentences into word groups and move them: a word group stays together and the verb stays in second place'),
  P('3:compare-solutions-and-team-feedback', SL, 'DE D3/4.1.4.2 / D3/4.1.4.3', 'G3-434', 'Compare two solutions of the same task, tell learning path, solution and teamwork apart and give one’s team helpful feedback'),
  P('3:frequent-words-by-heart', FS, 'DE DE.3.2.6', 'G3-436', 'Write words by heart (nämlich, vielleicht, plötzlich) and the joining words denn, wenn, dann and weil correctly'),
  P('3:describe-thinking-steps', SL, 'DE D3/4.1.4.1', 'G3-437', 'Tell observation, guess and conclusion apart, solve a logic puzzle from clues and describe the thinking steps with sentence starters'),
  P('3:lengthen-for-every-case', FS, 'DE D3/4.4.4.2 / D3/4.4.4.d.2', 'G3-440', 'Decide the last letter by lengthening (Hund – Hunde, kalt – kälter) and the double consonant after a short vowel, mixed, and give the reason'),
  P('3:compound-nouns-and-linking-letters', LA, 'DE D3/4.4.3.4 / DE.3.5.6.1 / D3/4.4.4.d.1', 'G3-441', 'Build compound nouns, take the article from the head word, name the word class of the first word and set linking letters (Geburtstagskuchen)'),
  P('3:superordinate-words', LA, 'DE DE.3.5.7.3', 'G3-442', 'Find the umbrella term for a group of words, spot the word that does not belong and write members for an umbrella term'),
  P('3:sentence-types-and-effect', LA, 'DE D3/4.4.3.9', 'G3-443', 'Tell statements, questions, exclamations and commands apart, set the matching punctuation mark and say how a sentence works'),
  P('3:dialect-colloquial-standard', LA, 'DE DE.3.1.2.3', 'G3-262', 'Sort Saxon dialect, colloquial and standard words for the same thing, translate dialect words and say where standard German matters'),
  P('3:clear-up-misunderstandings', SL, 'DE D.4.1.k1 / DE.3.5.2.1', 'G3-263', 'Notice when words, tone and face mean something other than the words alone, say what is meant and clear it up with a friendly question'),
  P('3:measure-reading-fluency', FS, 'DE D3/4.2.2.5 / D3/4.2.2.6', 'G3-267', 'Measure reading speed in words per minute, subtract the mistakes, compare with last week and read progress in a reading passport with columns'),
  P('3:read-aloud-in-tandem', FS, 'DE D.3.1.k1 / DE.3.3.1.2', 'G3-268', 'Know the roles of the reading tandem, tell choral, echo, tandem and silent reading apart and judge one’s fluency before and after practice'),
  P('3:find-a-book-in-the-library', RI, 'DE D3/4.2.1.10', 'G3-269', 'Read a library plan, find the shelf with the shelf sign and call number and the place on the shelf by the alphabet of the authors'),
];
// pages that teach a point the graph already has at the line's grade
const MAP = {
  'K-793': 'K:what-to-share-online',
  'K-794': 'K:birds-eye-view',
  'G1-969': '1:meet-tell-share-feelings',
  'G2-922': '2:predict-and-check',
  'G2-923': '2:hard-words-detective',
  'G2-925': '2:research-questions-and-sources',
  'G2-927': '2:give-oral-instructions',
  'G2-928': '2:listen-with-a-purpose',
  'G3-433': '3:book-presentation',
  'G3-435': '3:reflect-on-learning',
  'G3-438': '3:perform-a-play',
  'G3-439': '3:class-survey',
  'G3-260': '3:parts-of-speech',
  'G3-261': '3:past-tense-verbs',
  'G3-264': '3:search-words',
  'G3-265': '3:write-a-letter-or-invitation',
  'G3-266': '3:comics-and-picture-books',
};

const pts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const existing = new Set(pts.map((p) => p.id));
for (const [t, tp] of Object.entries(MAP)) if (!existing.has(tp)) throw new Error(t + ': no point ' + tp);
const strands = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
for (const p of POINTS) if (!strands[p.strand]) throw new Error(p.tp + ': strand "' + p.strand + '" is not in strand-map.json');
const all = Object.assign({}, MAP); for (const p of POINTS) for (const t of p.types) { if (all[t]) throw new Error(t + ' twice'); all[t] = p.tp; }
const want = [];
for (let n = 789; n <= 796; n++) want.push('K-' + n);
for (let n = 966; n <= 970; n++) want.push('G1-' + n);
for (let n = 916; n <= 931; n++) want.push('G2-' + n);
for (let n = 433; n <= 443; n++) want.push('G3-' + n);
for (let n = 260; n <= 269; n++) want.push('G3-' + n);
const missing = want.filter((t) => !all[t]); if (missing.length || Object.keys(all).length !== want.length) throw new Error('types not covered exactly: ' + missing.join(' '));
// where each NEW point goes in the teaching order of its grade and subject: after this point
const AFTER = {
  'K:my-favourite-media': 'K:books-screens-sounds', 'K:many-answers-to-big-questions': 'K:big-questions', 'K:songs-from-around-the-world': 'K:festivals-of-the-world',
  'K:measure-material-for-crafts': 'K:measure-fair', 'P:pictures-of-the-great': 'K:many-answers-to-big-questions', 'P:kitchen-lab': 'P:harvest-table-count',
  '1:my-reading-story': '1:book-talk', '1:flash-words': '1:tricky-words-said-was-of-could', '1:write-function-words': '1:flash-words', '1:writing-tells-something': '1:read-picture-instructions',
  '2:talk-about-my-learning': '2:body-language-and-views', '2:my-practice-plan': '2:talk-about-my-learning', '2:feedback-and-writing-goal': '2:revise-edit-story', '2:fair-copy': '2:copy-correctly',
  '2:practise-learning-words': '2:spelling-talk', '2:spell-frequent-words': '2:tricky-words-could-would-should', '2:what-i-knew-what-i-learned': '2:predict-and-check',
  '2:everyday-and-school-language': '2:spoken-and-written-language', '2:writing-tools-and-legible-script': '2:cursive-writing', '2:read-aloud-with-marks': '2:read-cursive', '2:word-groups': '2:sentence-boundaries',
  '3:compare-solutions-and-team-feedback': '3:feedback-on-a-talk', '3:frequent-words-by-heart': '3:spell-common-words', '3:describe-thinking-steps': '3:compare-solutions-and-team-feedback',
  '3:lengthen-for-every-case': '3:derive-from-the-word-stem', '3:compound-nouns-and-linking-letters': '3:compound-contractions-abbreviations', '3:superordinate-words': '3:prefix-stem-suffix',
  '3:sentence-types-and-effect': '3:simple-compound-complex', '3:dialect-colloquial-standard': '3:spoken-and-written', '3:clear-up-misunderstandings': '3:describe-thinking-steps',
  '3:measure-reading-fluency': '3:read-aloud-to-an-audience', '3:read-aloud-in-tandem': '3:prepare-reading-aloud', '3:find-a-book-in-the-library': '3:choose-a-book',
};
for (const p of POINTS) if (!AFTER[p.tp]) throw new Error(p.tp + ': no place in the teaching order');
const subjectOf = (p) => strands[p.strand][1];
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
  const todo = POINTS.slice(); let guard = 0;
  while (todo.length && guard++ < 200) {
    const p = todo.shift(), list = (j.subjects[subjectOf(p)] || {})[p.grade];
    if (!Array.isArray(list)) throw new Error('order: no ' + subjectOf(p) + ' list of grade ' + p.grade);
    if (list.includes(p.tp)) continue;
    const i = list.indexOf(AFTER[p.tp]);
    if (i < 0) { if (POINTS.some((q) => q.tp === AFTER[p.tp])) { todo.push(p); continue; } throw new Error('order: ' + subjectOf(p) + ' grade ' + p.grade + ' has no ' + AFTER[p.tp]); }
    list.splice(i + 1, 0, p.tp);
  }
  if (todo.length) throw new Error('order: could not place ' + todo.map((p) => p.tp).join(' '));
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  for (const [t, tp] of Object.entries(all)) { if (j.types[t]) { if (j.types[t] !== tp) throw new Error(t + ' is listed already'); continue; } j.types[t] = tp; }
  fs.writeFileSync(file(f), jsonLike(raw, j));
}
console.log('points: ' + POINTS.length + ' new; types mapped: ' + Object.keys(all).length + ' (' + Object.keys(MAP).length + ' onto existing points)');

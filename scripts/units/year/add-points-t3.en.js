#!/usr/bin/env node
/**
 * English C3 batch T3 (2026-12-15): the teaching points of the 37 new English Grade 2 and Grade 3 literacy page types
 * the curriculum triage asked for (lcs-stage-d/stage-f/curr-en: LINES-T3.md; the pages are Level Set ycc). One point
 * per new type, except where an existing point teaches the same skill: nine types JOIN that point, and the point gains
 * its US row (the readiness points of the German and Swedish years, read against Common Core here for the first time):
 *   G2-770 → 2:discussion-roles (SL.2.1.a)     G2-771 → 2:ask-to-clarify (SL.2.1.c)   G2-772 → 2:listen-and-comment (SL.2.3)
 *   G3-821 → 3:abstract-nouns (L.3.1.c)        G3-823 → 3:spoken-and-written (L.3.3.b)
 *   G3-832 → 3:discussion-stay-on-topic (SL.3.1.c)   G3-834 → 3:interview (SL.3.3)   G3-835 → 3:short-talk (SL.3.4)
 *   G3-838 → 3:write-for-a-reader (W.3.4)
 * G2-763 (repeated reading, RF.2.4.b) is a point of its own, like 1:repeated-reading.
 *
 *   Each point carries its Common Core code; every row is authored into curricula/en/crosswalk-overrides.json.
 *   Every other curriculum, Texas included, is marked "not yet read" for the new points (English-only pages).
 *
 *   node scripts/units/year/add-points-t3.en.js        (refuses to run twice)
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
const REVIEW = 'curr-en T3 2026-12-15';
const LA = 'Language', VO = 'Vocabulary Acquisition and Use', RL = 'Reading: Literature', RI = 'Reading: Informational Text',
  RF = 'Reading: Foundational Skills', SL = 'Speaking and Listening', WR = 'Writing';
const P = (tp, grade, strand, type, codes, skill, why) => ({ tp, grade, strand, type, codes, skill, why });
const POINTS = [
  // ---- Grade 2
  P('2:collective-nouns', '2', LA, 'G2-760', ['L.2.1.a'], 'Choose the group word that names a group as one (a flock of birds, a herd of cows, a team of players) and use one in a sentence',
    'Circling or writing a school of fish, a herd of elephants or a band of musicians and writing a sentence with a group word uses collective nouns (L.2.1.a).'),
  P('2:reflexive-pronouns', '2', LA, 'G2-761', ['L.2.1.c'], 'Find who a sentence is about and choose myself, yourself, himself, herself, itself, ourselves or themselves',
    'Finding who each sentence is about and choosing himself, ourselves or themselves to point back to it uses reflexive pronouns (L.2.1.c).'),
  P('2:formal-and-informal-english', '2', LA, 'G2-762', ['L.2.3.a'], 'Tell friend talk (hey, gonna, super) from letter English (Dear, please, complete sentences) and rewrite an informal sentence formally',
    'Sorting sentences into friend talk and letter English for the principal and rewriting "Guess what? We won!" for a letter compares formal and informal uses of English (L.2.3.a).'),
  P('2:repeated-reading', '2', RF, 'G2-763', ['RF.2.4.b'], 'Read the same Grade 2 text aloud three times, record the words read in a minute, and sound smoother and more expressive each time',
    'Reading one Grade 2 passage aloud three times to a partner, recording the words read in a minute and checking smooth reading and expression reads grade-level text orally with accuracy, appropriate rate and expression on successive readings (RF.2.4.b).'),
  P('2:wh-questions-in-a-text', '2', RI, 'G2-764', ['RI.2.1'], 'Answer who, what, where, when, why and how questions about an informational text and show the sentence that gives each answer',
    'Answering who, what, where, when, why and how questions about a short informational text and underlining the sentence that gives each answer asks and answers such questions to demonstrate understanding of key details (RI.2.1).'),
  P('2:bold-words-in-a-text', '2', RI, 'G2-765', ['RI.2.4'], 'Work out what the bold science words of a text mean from the sentences around them, then check in the glossary',
    'Working out habitat, sprout or evaporates from the sentences around each bold word and then checking the glossary determines the meaning of words and phrases in a text relevant to a Grade 2 topic (RI.2.4).'),
  P('2:authors-purpose', '2', RI, 'G2-766', ['RI.2.6'], 'Tell whether the author of a short text wants to answer a question, explain how, or describe',
    'Checking whether each short text answers a question, explains how or describes, and saying what the author wants to do, identifies the main purpose of a text, including what the author wants to answer, explain or describe (RI.2.6).'),
  P('2:reasons-support-a-point', '2', RI, 'G2-767', ['RI.2.8'], 'Find the author\'s point, test each sentence with because, and draw an arrow from each reason to the point',
    'Testing each sentence with "because", drawing an arrow from each reason to the author\'s point and crossing out what is not a reason describes how reasons support specific points the author makes (RI.2.8).'),
  P('2:rhyme-repeat-and-beat', '2', RL, 'G2-768', ['RL.2.4'], 'Clap the beat of a poem and find its rhymes, its repeated line and the words that start with the same sound, and tell what the repeated line adds',
    'Clapping the beat, finding the rhymes, the repeated line and the words that start with the same sound, and telling what the repeated line adds describes how words and phrases supply rhythm and meaning in a poem or song (RL.2.4).'),
  P('2:what-the-picture-tells', '2', RL, 'G2-769', ['RL.2.7'], 'Tell what the picture of a story page shows about the character, the setting or the plot that the words do not say',
    'Checking what the picture shows that the words do not say (what the character rides or wears, where the character is) uses information from the illustrations and words to understand characters, setting and plot (RL.2.7).'),
  P('2:answer-in-a-complete-sentence', '2', LA, 'G2-773', ['SL.2.6'], 'Answer a question in a complete sentence that gives the detail that was asked for',
    'Choosing and writing complete-sentence answers that give the detail asked for (Where did you go? I went to the lake with my aunt.) produces complete sentences when appropriate to task and situation in order to provide requested detail or clarification (SL.2.6).'),
  P('2:two-texts-important-points', '2', RI, 'G2-774', ['RI.2.9'], 'Find the most important point of each of two texts on one topic and sort their facts: both texts, only the first, only the second',
    'Finding the most important point of each of two texts on one topic and sorting the facts into Text 1, both or Text 2 compares and contrasts the most important points presented by two texts on the same topic (RI.2.9).'),
  P('2:check-spelling-in-a-dictionary', '2', LA, 'G2-775', ['L.2.2.e'], 'Find a misspelled word of a draft in a beginning dictionary by ABC order and guide words and write it correctly',
    'Finding each misspelled word of a draft on a beginning dictionary page by its first sounds and the guide words and writing it correctly consults reference materials, including beginning dictionaries, to check and correct spellings (L.2.2.e).'),
  P('2:dictionary-and-glossary-meanings', '2', VO, 'G2-776', ['L.2.4.e'], 'Find a word in a beginning dictionary or a glossary and choose the numbered meaning that fits the sentence',
    'Finding bat, light or wave in a beginning dictionary, choosing the numbered meaning that fits the sentence and checking a word in a book\'s glossary uses glossaries and beginning dictionaries to determine or clarify the meaning of words (L.2.4.e).'),
  // ---- Grade 3
  P('3:commas-in-addresses', '3', LA, 'G3-822', ['L.3.2.b'], 'Put the comma between the city and the state of an address (none before the ZIP code), and after the street and the city in a sentence',
    'Checking and writing city lines such as Tulsa, Oklahoma 74103 and sentences such as "Grandma lives at 7 Pine Road, Boise, Idaho." uses commas in addresses (L.3.2.b).'),
  P('3:words-for-real-people', '3', VO, 'G3-824', ['L.3.5.b'], 'Choose the word that tells what a person is like from what the person does (friendly, helpful, patient, honest) and write about a real person',
    'Choosing friendly, helpful, patient or generous for what each person does and writing about a real person who is like that identifies real-life connections between words and their use (L.3.5.b).'),
  P('3:shades-of-certainty', '3', VO, 'G3-825', ['L.3.5.c'], 'Order knew, believed, suspected, guessed and wondered from most to least sure and choose the one that fits the clue in a sentence',
    'Ordering knew, believed, suspected, guessed and wondered from most to least sure and choosing the word the clue in each sentence fits distinguishes shades of meaning among related words that describe states of mind or degrees of certainty (L.3.5.c).'),
  P('3:reread-to-self-correct', '3', RF, 'G3-826', ['RF.3.4.c'], 'Notice a word that does not make sense, reread, and fix it with the word that looks almost the same and makes sense',
    'Finding the word that does not make sense (horse for house), rereading and writing the word that does uses context to confirm or self-correct word recognition and understanding, rereading as necessary (RF.3.4.c).'),
  P('3:domain-words-in-a-text', '3', RI, 'G3-827', ['RI.3.4'], 'Work out subject words (tadpole, pollination) and words for any subject (process, estimate) from a text, and check them in the glossary',
    'Working out tadpole, photosynthesis or estimate from the text, checking the glossary and sorting each into a subject word or a word for any subject determines the meaning of general academic and domain-specific words in a text relevant to a Grade 3 topic (RI.3.4).'),
  P('3:author-view-and-my-view', '3', RI, 'G3-828', ['RI.3.6'], 'Find what the author of a text thinks, tell it from the facts, and write what I think and why',
    'Finding what the author thinks (good zoos help animals), sorting it from the facts and then writing what I think and why distinguishes one\'s own point of view from that of the author of a text (RI.3.6).'),
  P('3:how-sentences-connect', '3', RI, 'G3-829', ['RI.3.8'], 'Tell how sentences and paragraphs connect (compare, cause and effect, order) from their meaning and signal words',
    'Checking whether each pair of sentences, and two paragraphs, compare, tell cause and effect or tell an order, and circling the signal word, describes the logical connection between particular sentences and paragraphs in a text (RI.3.8).'),
  P('3:what-the-picture-adds', '3', RL, 'G3-830', ['RL.3.7'], 'Tell what a story illustration adds to the words: the setting, how a character looks or feels, and the mood',
    'Checking what each picture adds to the words (how happy a character is, a fall tree, a storm) and how it makes the page feel explains how aspects of a story\'s illustrations contribute to what is conveyed by the words, creating mood and emphasizing character or setting (RL.3.7).'),
  P('3:discussion-rules', '3', SL, 'G3-831', ['SL.3.1.b'], 'Gain the floor with respect, listen with care and speak one at a time in a group discussion of a story, and check what I did',
    'Judging which students follow the rules, keeping an observer\'s tally and checking one\'s own turns in a story discussion follows agreed-upon rules for discussions: gaining the floor in respectful ways, listening with care, speaking one at a time (SL.3.1.b).'),
  P('3:listen-for-main-idea', '3', SL, 'G3-833', ['SL.3.2'], 'Listen to a text read aloud, or read a bar chart, and tell its main idea and the details it gave',
    'Listening to a text read aloud (or reading a bar chart), choosing the main idea and checking which details were really given determines the main ideas and supporting details of a text read aloud or information presented visually and quantitatively (SL.3.2).'),
  P('3:complete-sentences-with-detail', '3', LA, 'G3-836', ['SL.3.6'], 'Answer a classmate\'s question for detail or clarification in a complete sentence that gives exactly what was asked',
    'Choosing and writing complete-sentence answers that give the detail a classmate asked for (When does the chess club meet?) speaks in complete sentences when appropriate to task and situation in order to provide requested detail or clarification (SL.3.6).'),
  P('3:story-endings', '3', WR, 'G3-837', ['W.3.3.d'], 'Choose the story ending that solves the problem and shows how the character feels, and write such an ending',
    'Checking which ending solves the problem and shows the character\'s feeling, and writing such an ending for a story that has none, provides a sense of closure (W.3.3.d).'),
  P('3:adding-endings-spelling', '3', LA, 'G3-839', ['L.3.2.f'], 'Add -ed, -ing, -er, -est and -es by the ending rules: double after a short vowel, drop the silent e, change y to i, or just add',
    'Naming the rule of each word (double, drop the e, change y to i, just add) and adding endings to base words in sentences uses spelling patterns and generalizations, ending rules, in writing words (L.3.2.f).'),
  P('3:root-clue-to-new-word', '3', VO, 'G3-840', ['L.3.4.c'], 'Find a known root inside a new word (bake in bakery, honest in dishonest) and use it to work out what the word means',
    'Finding the known root inside bakery, dishonest or signature and choosing or writing the meaning it points to uses a known root word as a clue to the meaning of an unknown word with the same root (L.3.4.c).'),
];
const JOIN = {
  'G2-770': '2:discussion-roles', 'G2-771': '2:ask-to-clarify', 'G2-772': '2:listen-and-comment',
  'G3-821': '3:abstract-nouns', 'G3-823': '3:spoken-and-written', 'G3-832': '3:discussion-stay-on-topic',
  'G3-834': '3:interview', 'G3-835': '3:short-talk', 'G3-838': '3:write-for-a-reader',
};
const EXISTING_ROWS = {
  '2:discussion-roles': { add: ['SL.2.1.a'], why: 'G2-770 and G2-657 give the group role cards and the rules (gain the floor, listen with care, one at a time, stay on the topic), judge which children keep them and keep a tally during the talk: following agreed-upon rules for discussions (SL.2.1.a).' },
  '2:ask-to-clarify': { add: ['SL.2.1.c'], why: 'G2-771 and G2-655 find what was not understood (too soft, an unknown word, which one, where) and ask the question that clears it up: asking for clarification and further explanation as needed about the topics under discussion (SL.2.1.c).' },
  '2:listen-and-comment': { add: ['SL.2.3'], why: 'G2-772 and G2-731 listen to a classmate\'s talk, note a fact and what was done well, and ask a question that asks for more: asking and answering questions about what a speaker says to gather additional information or deepen understanding (SL.2.3).' },
  '3:abstract-nouns': { add: ['L.3.1.c'], why: 'G3-821 and G3-658 sort nouns into things one can touch and ideas or feelings, form abstract nouns (kindness, childhood, freedom) and use them in sentences: using abstract nouns (L.3.1.c).' },
  '3:spoken-and-written': { add: ['L.3.3.b'], why: 'G3-823 and G3-707 tell spoken forms (gonna, \'cause, you know, stuff) from written standard English and rewrite spoken sentences for a report: recognizing and observing differences between the conventions of spoken and written standard English (L.3.3.b).' },
  '3:discussion-stay-on-topic': { add: ['SL.3.1.c'], why: 'G3-832 and G3-693 sort turns of a story discussion into checking questions, linked comments and off-topic talk and use talk starters (Do you mean ...? I agree with ... because ...): asking questions to check understanding, staying on topic and linking comments to the remarks of others (SL.3.1.c).' },
  '3:interview': { add: ['SL.3.3'], why: 'G3-834 and G3-683 plan open questions for a guest speaker, take keyword notes of the answers and ask a follow-up for more detail: asking and answering questions about information from a speaker, offering appropriate elaboration and detail (SL.3.3).' },
  '3:short-talk': { add: ['SL.3.4'], why: 'G3-835, G3-681 and G3-776 plan a short report or an experience on keyword cards with facts that belong and a detail, then give it and check a clear voice and an understandable pace: reporting on a topic or recounting an experience with appropriate facts and descriptive details, speaking clearly at an understandable pace (SL.3.4).' },
  '3:write-for-a-reader': { add: ['W.3.4'], why: 'G3-838, G3-704 and G3-784 write about one event for different readers, sorting what belongs in a newspaper report and in a letter to a friend and putting the report in order: producing writing in which the development and organization are appropriate to task and purpose (W.3.4).' },
};

// ---- everything is read and checked first
const out = [];
const allPts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const enNodes = new Set(JSON.parse(read('frontend/content/curricula/en/framework.json')).nodes.map((n) => n.id));
for (const p of POINTS) for (const c of p.codes) if (!enNodes.has(c)) throw new Error(c + ' is not a node of the en registry');
const typeDir = (t) => `scripts/worksheet-gen/types/${t[0] === 'K' ? 'k' : 'g' + t[1]}`;
for (const t of POINTS.map((p) => p.type).concat(Object.keys(JOIN))) if (!fs.readdirSync(file(typeDir(t))).some((x) => x.startsWith(t + '-'))) throw new Error('no type file ' + t);
if (new Set(POINTS.map((p) => p.tp)).size !== POINTS.length || new Set(POINTS.map((p) => p.type).concat(Object.keys(JOIN))).size !== POINTS.length + Object.keys(JOIN).length) throw new Error('a point or a type twice');
for (const [t, tp] of Object.entries(JOIN)) { const p = allPts.find((x) => x.id === tp); if (!p) throw new Error('no point ' + tp + ' to join'); if (p.grade !== t[1]) throw new Error(t + ' joins ' + tp + ' of another grade'); if (!EXISTING_ROWS[tp]) throw new Error('no US row for ' + tp); }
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
  for (const [tp, x] of Object.entries(EXISTING_ROWS)) {
    for (const c of x.add) if (!enNodes.has(c)) throw new Error(c + ' is not a node');
    if (j.points[tp]) throw new Error('en override ' + tp + ' exists');
    j.points[tp] = { rows: x.add.map((id) => ({ id, rel: 'teaches' })), why: x.why, review: REVIEW };
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const loc of fs.readdirSync(file('frontend/content/curricula')).filter((d) => fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)))) {
  const f = `frontend/content/curricula/${loc}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(loc + ': ' + p.tp + ' is authored already');
    holder[p.tp] = { none: 'not yet read against this curriculum', why: 'The point was added on 2026-12-15 for a new English-only page (curriculum batch T3); read it against this curriculum when its language gets the page.' };
  }
  out.push([f, jsonLike(raw, j)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('added ' + POINTS.length + ' teaching points, ' + Object.keys(JOIN).length + ' types joined, ' + Object.keys(EXISTING_ROWS).length + ' points with a new row; files: ' + out.length);

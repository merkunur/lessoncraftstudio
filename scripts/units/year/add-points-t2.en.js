#!/usr/bin/env node
/**
 * English C3 batch T2 (2026-12-14): the teaching points of the 38 new English K-1 literacy page types the curriculum
 * triage asked for (lcs-stage-d/stage-f/curr-en: TRIAGE-en.json `needs`, LINES-T2.md; the US review REVIEW-T2.tsv
 * and my own read applied). One point per new type; G1-798 teaches two objectives (SL.1.4, SL.1.5). K-761 (talk rules)
 * joins K:talk-rules, the readiness point of the German and Swedish years (K-735), which gains its US row SL.K.1.a.
 *
 *   Each point carries its Common Core code; every row is authored into curricula/en/crosswalk-overrides.json.
 *   Every other curriculum, Texas included, is marked "not yet read" (English-only pages; Texas is read in its triage).
 *
 *   node scripts/units/year/add-points-t2.en.js        (refuses to run twice)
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
const REVIEW = 'curr-en T2 2026-12-14';
const LA = 'Language', VO = 'Vocabulary Acquisition and Use', RL = 'Reading: Literature', RI = 'Reading: Informational Text',
  RF = 'Reading: Foundational Skills', SL = 'Speaking and Listening', WR = 'Writing', HW = 'Handwriting';
const P = (tp, grade, strand, type, codes, skill, why) => ({ tp, grade, strand, type, codes, skill, why });
const POINTS = [
  // ---- Kindergarten
  P('K:word-parts-s-un-less', 'K', VO, 'K-753', ['L.K.4.b'], 'Hear a word with -s, un- or -less and use the part to tell what it means (more than one, not, without)',
    'Hearing cats, unhappy or shoeless and circling the picture the word part points to uses frequently occurring inflections and affixes as a clue to the meaning of an unknown word (L.K.4.b).'),
  P('K:real-life-word-connections', 'K', VO, 'K-754', ['L.K.5.c'], 'Find the things at school a word fits (soft, noisy, colorful) and draw one in our classroom',
    'Circling the soft and noisy things in a school picture and drawing one from the classroom identifies real-life connections between words and their use (L.K.5.c).'),
  P('K:new-word-in-a-story', 'K', RL, 'K-755', ['RL.K.4'], 'Ask what a new word in a story means and use the story to find the picture that shows it',
    'Stopping at the underlined word of a story read aloud, asking what it means and choosing the picture the story points to is asking and answering questions about unknown words in a text (RL.K.4).'),
  P('K:new-word-in-a-fact-text', 'K', RI, 'K-756', ['RI.K.4'], 'Ask what a new word in a fact text means and use the text to find the picture that shows it',
    'Asking what the underlined word of a fact text means and choosing the picture the text describes is asking and answering questions about unknown words in a text, with prompting and support (RI.K.4).'),
  P('K:author-illustrator-story', 'K', RL, 'K-757', ['RL.K.6'], 'Find the author and the illustrator on a storybook cover and tell who wrote the words and who drew the pictures',
    'Circling the author\'s and the illustrator\'s names on a storybook cover and matching each to the words or the pictures names the author and illustrator and defines the role of each in telling the story (RL.K.6).'),
  P('K:author-illustrator-fact-book', 'K', RI, 'K-758', ['RI.K.6'], 'Find the author and the illustrator on a fact book cover and tell what each one did',
    'Circling the author and the illustrator on a fact book cover and matching each to the words or the pictures names the author and illustrator and defines the role of each in presenting the information (RI.K.6).'),
  P('K:authors-reasons', 'K', RI, 'K-759', ['RI.K.8'], 'Find the reasons an author gives for a point in a short fact text',
    'Hearing a fact text that makes one point and circling the pictures of the reasons it gives identifies the reasons an author gives to support points in a text, with prompting and support (RI.K.8).'),
  P('K:types-of-texts', 'K', RL, 'K-760', ['RL.K.5'], 'Tell a storybook, a poem and a fact book apart, and what tells you (a character, rhymes, facts)',
    'Sorting short pages into storybook, poem and fact book and checking what tells you recognizes common types of texts (RL.K.5).'),
  P('K:keep-a-conversation-going', 'K', SL, 'K-762', ['SL.K.1.b'], 'Talk with a partner: ask, answer and ask again for three turns',
    'Asking, answering and asking again about a picture, a dot for each turn until three back-and-forth turns are done, continues a conversation through multiple exchanges (SL.K.1.b).'),
  P('K:ask-for-help', 'K', SL, 'K-763', ['SL.K.3'], 'Choose who can help and what to ask when I did not hear, cannot find something or do not understand',
    'Choosing whom to ask and the question to ask in each school situation asks and answers questions in order to seek help, get information or clarify something that is not understood (SL.K.3).'),
  P('K:describe-and-say-more', 'K', SL, 'K-764', ['SL.K.4'], 'Describe a familiar person, place or thing and add one more detail',
    'Drawing something familiar, describing it and adding one more detail when asked describes familiar people, places, things and events and provides additional detail (SL.K.4).'),
  P('K:speak-clearly', 'K', SL, 'K-765', ['SL.K.6'], 'Speak loud enough, look at the listeners and say one idea clearly: I feel ... because ...',
    'Saying "I feel ... because ..." loud enough, looking at the listeners, one idea at a time, is speaking audibly and expressing thoughts, feelings and ideas clearly (SL.K.6).'),
  P('K:author-study', 'K', WR, 'K-766', ['W.K.7'], 'Take part in a class author study: books by one author and our opinion of them',
    'Hearing several books by one author as a class and drawing and telling which one we like best and why participates in shared research and writing projects (W.K.7).'),
  P('K:find-the-answer', 'K', WR, 'K-767', ['W.K.8'], 'Answer a class question with a fact card the teacher reads',
    'Finding the answer to the class question on a fact card the teacher reads and drawing it gathers information from provided sources to answer a question, with guidance and support (W.K.8).'),
  // ---- Grade 1
  P('1:print-every-letter', '1', HW, 'G1-779', ['L.1.1.a'], 'Print every lowercase letter and every capital from the right start point',
    'Printing the lowercase letters by family from the right start point and direction, then the capitals, prints all upper- and lowercase letters (L.1.1.a).'),
  P('1:common-proper-possessive-nouns', '1', LA, 'G1-780', ['L.1.1.b'], 'Tell common and proper nouns apart, write proper nouns with a capital, and write the owner\'s \'s',
    'Sorting nouns into common and proper, writing the proper ones with a capital and choosing the dog\'s bone uses common, proper and possessive nouns (L.1.1.b).'),
  P('1:noun-verb-agreement', '1', LA, 'G1-781', ['L.1.1.c'], 'Choose hops or hop by whether the sentence tells about one or more (He hops; We hop)',
    'Choosing hops or hop, runs or run for one or more uses singular and plural nouns with matching verbs in basic sentences (L.1.1.c).'),
  P('1:prepositions', '1', LA, 'G1-782', ['L.1.1.i'], 'Choose the word that tells which way or when (toward, through, beyond, during, across)',
    'Choosing toward, through, beyond, during or across to fit the picture and finish the sentence uses frequently occurring prepositions (L.1.1.i).'),
  P('1:commas-dates-lists', '1', LA, 'G1-783', ['L.1.2.c'], 'Put commas in dates and between the words of a list',
    'Writing the comma in May 4, 2026 and between red, blue, and green, and fixing the ones missing, uses commas in dates and to separate single words in a series (L.1.2.c).'),
  P('1:word-parts-un-re-ful-s-ed', '1', VO, 'G1-784', ['L.1.4.b'], 'Use un-, re-, -ful, -s and -ed to tell what a word means',
    'Matching unhappy to not happy, replay to play again and jumped to in the past uses frequently occurring affixes as a clue to the meaning of a word (L.1.4.b).'),
  P('1:real-life-word-connections', '1', VO, 'G1-785', ['L.1.5.c'], 'Find the places at home a word fits (cozy, noisy, hot) and name one of my own',
    'Circling the cozy, noisy or hot places in a home picture and naming one at my own home identifies real-life connections between words and their use (L.1.5.c).'),
  P('1:repeated-reading', '1', RF, 'G1-786', ['RF.1.4.b'], 'Read the same short text three times, more smoothly and with expression each time',
    'Reading one short passage three times, aloud to a partner, and marking how it sounded reads grade-level text orally with accuracy, appropriate rate and expression on successive readings (RF.1.4.b).'),
  P('1:connect-two-things', '1', RI, 'G1-787', ['RI.1.3'], 'Tell how two things in a fact text are connected (because, so)',
    'Joining two things in a fact text with because or so describes the connection between two individuals, events, ideas or pieces of information in a text (RI.1.3).'),
  P('1:word-meaning-in-a-text', '1', RI, 'G1-788', ['RI.1.4'], 'Ask what a word in a fact text means and use the text to find out',
    'Finding the underlined word, asking what it means and using the sentences around it to choose its meaning asks and answers questions to determine the meaning of words and phrases (RI.1.4).'),
  P('1:picture-or-words', '1', RI, 'G1-789', ['RI.1.6'], 'Tell whether a fact comes from the picture or from the words',
    'Checking for each fact whether the picture or the words told it distinguishes information provided by pictures from information provided by the words (RI.1.6).'),
  P('1:key-idea-from-pictures', '1', RI, 'G1-790', ['RI.1.7'], 'Use the picture, its caption and the words to tell the key idea of each page',
    'Using a photo, its caption and the details of the text to write the key idea of each page uses the illustrations and details in a text to describe its key ideas (RI.1.7).'),
  P('1:authors-point-and-reasons', '1', RI, 'G1-791', ['RI.1.8'], 'Find the author\'s point in a fact text and the reasons the author gives',
    'Finding the author\'s point and underlining the reasons given for it identifies the reasons an author gives to support points in a text (RI.1.8).'),
  P('1:story-or-information', '1', RL, 'G1-792', ['RL.1.5'], 'Tell a book that tells a story from a book that gives information, and what tells you',
    'Sorting short texts and covers into story or information and naming what tells you explains major differences between books that tell stories and books that give information (RL.1.5).'),
  P('1:compare-two-characters', '1', RL, 'G1-793', ['RL.1.9'], 'Compare what happened to two characters in two stories: alike and different',
    'Filling a two-circle chart with what happened to each character and what was the same compares and contrasts the adventures and experiences of characters in stories (RL.1.9).'),
  P('1:compare-two-texts', '1', RI, 'G1-794', ['RI.1.9'], 'Tell how two fact texts on one topic are alike and how they are different',
    'Checking what two texts about one animal both tell and what only one tells identifies basic similarities in and differences between two texts on the same topic (RI.1.9).'),
  P('1:ask-to-clear-it-up', '1', SL, 'G1-795', ['SL.1.1.c'], 'Ask a question to clear up what I did not understand in a class talk',
    'Choosing the question that clears up each moment of confusion in a class talk (What does ... mean? Can you say that again?) asks questions to clear up any confusion about the topics and texts under discussion (SL.1.1.c).'),
  P('1:key-details-read-aloud', '1', SL, 'G1-796', ['SL.1.2'], 'Listen to a text read aloud and answer questions about its key details',
    'Listening to a text the teacher reads and answering who, what, where and why asks and answers questions about key details in a text read aloud (SL.1.2).'),
  P('1:ask-the-speaker', '1', SL, 'G1-797', ['SL.1.3'], 'Ask a speaker a question to find out more or to understand',
    'Writing a question for a classmate\'s show and tell to find out more asks and answers questions about what a speaker says to gather additional information (SL.1.3).'),
  P('1:describe-with-a-drawing', '1', SL, 'G1-798', ['SL.1.4', 'SL.1.5'], 'Describe something with relevant details and a labeled drawing that makes the idea clear',
    'Planning a show and tell (what it is, where it comes from, why I like it) and drawing a labeled picture to go with it describes things with relevant details and adds drawings to clarify ideas (SL.1.4, SL.1.5).'),
  P('1:complete-sentences', '1', LA, 'G1-799', ['SL.1.6'], 'Tell a complete sentence from a part of one, and finish the part',
    'Checking the complete sentences, adding the missing part to the others and saying a complete sentence about a picture produces complete sentences when appropriate to task and situation (SL.1.6).'),
  P('1:class-how-to-book', '1', WR, 'G1-800', ['W.1.7'], 'Read how-to texts with the class and write the steps of a how-to in order',
    'Reading how-to texts on one topic as a class and writing the steps in order participates in shared research and writing projects (W.1.7).'),
  P('1:research-card', '1', WR, 'G1-801', ['W.1.8'], 'Find the answer to a question on a fact card and write it',
    'Finding the answer to a question on a provided fact card and writing it gathers information from provided sources to answer a question, with guidance and support (W.1.8).'),
];
const JOIN = { 'K-761': 'K:talk-rules' };
const EXISTING_ROWS = {
  'K:talk-rules': { add: ['SL.K.1.a'], why: 'K-761 and K-735 find the children who listen, wait their turn and stay on the topic, and keep the class talk rules in a talking circle: following agreed-upon rules for discussions (SL.K.1.a).' },
};

// ---- everything is read and checked first
const out = [];
const allPts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const enNodes = new Set(JSON.parse(read('frontend/content/curricula/en/framework.json')).nodes.map((n) => n.id));
for (const p of POINTS) for (const c of p.codes) if (!enNodes.has(c)) throw new Error(c + ' is not a node of the en registry');
for (const p of POINTS) if (!fs.readdirSync(file(`scripts/worksheet-gen/types/${p.type[0] === 'K' ? 'k' : 'g' + p.type[1]}`)).some((x) => x.startsWith(p.type + '-'))) throw new Error('no type file ' + p.type);
if (new Set(POINTS.map((p) => p.tp)).size !== POINTS.length || new Set(POINTS.map((p) => p.type)).size !== POINTS.length) throw new Error('a point or a type twice');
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
    holder[p.tp] = { none: 'not yet read against this curriculum', why: 'The point was added on 2026-12-14 for a new English-only page (curriculum batch T2); read it against this curriculum when its language gets the page.' };
  }
  out.push([f, jsonLike(raw, j)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('added ' + POINTS.length + ' teaching points, ' + Object.keys(JOIN).length + ' type joined, ' + Object.keys(EXISTING_ROWS).length + ' point with a new row; files: ' + out.length);

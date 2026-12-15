#!/usr/bin/env node
/**
 * English E5, Texas reading, writing, speaking and listening batch TX4 (2026-12-15): the 69 new page types K-830..848,
 * G1-880..894, G2-865..880 and G3-930..948 (Level Set ych; points by scripts/units/year/add-points-tx4.en.js, 66 new
 * points, G1-880 joined to 1:follow-oral-instructions, G2-865 to 2:give-oral-instructions, G3-930 to
 * 3:give-and-follow-directions) go into the English units of the literacy year plans. A type counts only once a lesson
 * of a live unit hands it out. Every lesson has its teacher note and its hands-on routine:
 * scripts/units/notes/en-curriculum-tx4.js (notes/apply.js merges it).
 *
 *   Each type is a NEW lesson right after the lesson it builds on, else at the end of its unit.
 *   Three rows named a unit outside the literacy year plans, or one whose lessons are another subject:
 *     K-848 (greet, ask and tell; TEKS ELAR K.1.E) and G1-893 (meet, tell, share feelings; ELAR 1.1.E) named the health
 *       units k-feelings-and-friends and g1-feelings-and-friendships, which sit in no year plan: they join the talk
 *       lessons of k-talking-about-books (after partner talk) and g1-comparing-stories-listening-asking (at the end);
 *     G3-930 (follow a walk on the town map, said once; ELAR 3.1.B listen, ask, follow and give directions) named the
 *       social studies unit g3-maps-world-and-state: it is a listening lesson, so it closes the listening lesson of
 *       g3-reading-to-learn-informational-texts (after 3:listen-for-main-idea).
 *   Nine units would pass 9 lessons and are split: the lessons from a natural break to the end (old and new, in their
 *   order) form a second unit of the same plan right after the first; the first unit keeps its id and slug, and its
 *   title where the title stays true:
 *     k-talking-about-books            "Talking About Books" (7) + k-storybooks-tales-and-rhymes (4)
 *     k-reading-to-learn-fact-texts    "Reading to Learn: Fact Texts" (6) + k-fact-texts-authors-and-research (6)
 *     g2-stories-beginnings-endings-and-versions (4) + g2-talking-listening-and-poems (7)
 *     g2-sentences-and-grammar          (5) + g2-verbs-pronouns-and-questions (7)
 *     g2-stories-facts-and-writing      "Reading Stories: Strategies and Characters" (7) + g2-cursive-fluency-and-dictionary (5)
 *     g3-sentences-and-conventions      (6) + g3-capitals-commas-and-proofreading (6)
 *     g3-words-and-their-meanings       (5) + g3-dictionary-and-exact-words (5)
 *     g3-stories-evidence-lessons-characters (9) + g3-discussing-stories-and-reading-aloud (4)
 *     g3-reading-to-learn-informational-texts (6) + g3-informational-texts-structure-and-listening (6)
 *
 *   Lesson numbers after an inserted lesson move up by one; every lesson keeps its key (point / id), its definition and
 *   its order among the old lessons, across a split too (proved below). Weeks: apply-pacing-to-defs sets every unit's
 *   weeks again (a split first copies the weeks of the unit it came from).
 *
 *   node scripts/units/year/place-ready-e5.en.curriculum-tx4.js        (refuses to run twice; checks before it writes)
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
const NOTES_FILE = 'scripts/units/notes/en-curriculum-tx4.js';
const TYPES_TABLE = 'C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx-c2/tx4/work/types-table.js';
const L = (point, type) => ({ point, types: [type] });
const MAX_LESSONS = 9;
const MIN_SPLIT = 3;
// the rows whose unit is outside the literacy year plans, or a lesson of another subject (header)
const TYPE_MOVED = { 'K-848': 'k-talking-about-books', 'G1-893': 'g1-comparing-stories-listening-asking', 'G3-930': 'g3-reading-to-learn-informational-texts' };

// ---- a new lesson after the lesson it builds on (`after`: its key, or the key of a lesson added just before), at the
//      end (`after: null`) or first (`after: '^'`), and the unit's description (was -> now; `now` counts the lessons the
//      unit holds at the end, after a split); `title`: [was, now] and `metaTitle`: [was, now] where a split changes them
const INSERT = {
  // ---------------------------------------------------------------- Kindergarten
  'k-talking-about-books': { add: [
      { after: 'K:keep-a-conversation-going', lesson: L('K:greet-ask-and-tell', 'K-848') },
      { after: 'K:greet-ask-and-tell', lesson: L('K:follow-steps-in-order', 'K-830') },
      { after: 'K:author-illustrator-story', lesson: L('K:why-read-why-write', 'K-831') },
      { after: 'K:types-of-texts', lesson: L('K:fairy-tale-fable-rhyme', 'K-833') },
      { after: 'K:fairy-tale-fable-rhyme', lesson: L('K:rhyme-and-beat-in-poems', 'K-834') },
      { after: 'K:rhyme-and-beat-in-poems', lesson: L('K:story-reminds-me-of', 'K-832') }],
    was: 'A Kindergarten read-aloud unit: 5 lessons on talk rules, partner talk, new words in a story, authors and illustrators, and storybooks, poems, and fact books.',
    now: 'A Kindergarten talk and read-aloud unit: 7 lessons on talk rules, partner talk, greetings, following steps, new words, authors, and why we read and write.' },
  'k-hearing-sounds-in-words': { add: [
      { after: 'K:rhyme', lesson: L('K:how-many-words', 'K-835') },
      { after: 'K:count-syllables', lesson: L('K:syllable-blend-take-away-swap', 'K-836') }],
    was: 'A three-week Kindergarten unit: 7 lessons from rhyme and syllables to sound boxes and CVC words, the last two for children who know most letter sounds.',
    now: 'A Kindergarten unit: 9 lessons from rhyme, counting words, and syllable play to sound boxes and CVC words, the last two for children who know most letters.' },
  'k-first-words-to-read': { add: [
      { after: 'K:sight-words-reading', lesson: L('K:spell-first-words', 'K-837') },
      { after: 'K:spell-first-words', lesson: L('K:picture-dictionary', 'K-838') }],
    was: 'A Kindergarten unit: 5 lessons on matching words to pictures, sight words, a first little book, one and many, and a or an, each with a teacher note.',
    now: 'A Kindergarten unit: 7 lessons on words and pictures, sight words, spelling first words, a picture dictionary, a first book, one and many, and a or an.' },
  'k-reading-stories': { add: [
      { after: 'K:story-who-where', lesson: L('K:characters-in-a-play', 'K-841') },
      { after: 'K:story-questions', lesson: L('K:predict-and-find-clues', 'K-839') },
      { after: 'K:predict-and-find-clues', lesson: L('K:fix-up-tools', 'K-840') }],
    was: 'A Kindergarten read-aloud unit: 5 lessons on characters and setting, retelling in order, questions and answers, pictures and words, and comparing two stories.',
    now: 'A Kindergarten read-aloud unit: 8 lessons on characters, a puppet play, retelling, questions, predicting, fix-up tools, pictures and words, and two stories.' },
  'k-reading-to-learn-fact-texts': { add: [
      { after: 'K:first-then', lesson: L('K:numbered-steps-how-to', 'K-843') },
      { after: 'K:authors-reasons', lesson: L('K:posters-persuade', 'K-842') },
      { after: 'K:find-the-answer', lesson: L('K:class-research-plan', 'K-844') }],
    was: 'A Kindergarten unit on short fact texts: 9 lessons on key details, the main topic, pictures, order, two texts, new words, authors, reasons, and finding answers.',
    now: 'A Kindergarten unit on short fact texts: 6 lessons on key details, the main topic, pictures and text, order words, how-to steps, and two texts on one topic.' },
  'k-how-books-and-print-work': { add: [{ after: null, lesson: L('K:books-screens-sounds', 'K-845') }],
    was: 'Kindergarten print concepts: the parts of a book, reading left to right and top to bottom, one written word for each spoken word, and the spaces between words.',
    now: 'Kindergarten print concepts: 5 lessons on the parts of a book, left to right, one written word for each spoken word, spaces, and texts on paper and screens.' },
  'k-draw-and-write-opinions-facts-and-stories': { add: [{ after: 'K:authors-chair-add-detail', lesson: L('K:fix-the-spelling', 'K-846') }],
    was: 'Kindergarten writing and speaking lessons: what you like best and why, a fact, a small moment, adding a detail, speaking clearly, and a class author study.',
    now: 'Kindergarten writing and speaking: 7 lessons on a favorite and why, a fact, a small moment, a detail, fixing spelling, speaking clearly, and an author study.' },
  'k-words-and-sentences': { add: [{ after: 'K:naming-and-action-words', lesson: L('K:pronouns-i-me-my', 'K-847') }],
    was: 'A Kindergarten language unit: 7 lessons on naming and action words, place words, capitals, end marks, longer sentences, word parts, and asking for help.',
    now: 'A Kindergarten unit: 8 lessons on naming and action words, I, me, and my, place words, capitals, end marks, longer sentences, word parts, and asking for help.' },
  // ---------------------------------------------------------------- Grade 1
  'g1-comparing-stories-listening-asking': { add: [
      { after: '1:story-or-information', lesson: L('1:tales-fables-folktales-rhymes', 'G1-881') },
      { after: '1:key-details-read-aloud', lesson: L('1:follow-oral-instructions', 'G1-880') },
      { after: null, lesson: L('1:meet-tell-share-feelings', 'G1-893') }],
    was: 'A Grade 1 reading and listening unit: 5 lessons on story or information, comparing two characters, asking to clear things up, key details, and asking a speaker.',
    now: 'A Grade 1 reading and listening unit: 8 lessons on kinds of stories, comparing characters, asking questions, key details, directions, and meeting and sharing.' },
  'g1-sounds-spelling-syllables': { add: [
      { after: '1:first-middle-last-sound', lesson: L('1:add-change-take-away-a-sound', 'G1-882') },
      { after: '1:print-every-letter', lesson: L('1:finger-spaces-neat-printing', 'G1-883') }],
    was: 'A Grade 1 unit on short-vowel words: 6 lessons on rhymes, word families, sound boxes, first, middle, and last sounds, spelling words, and printing letters.',
    now: 'A Grade 1 unit on short-vowel words: 8 lessons on rhymes, sound boxes, sounds in words, changing a sound, word families, spelling, and neat printing.' },
  'g1-reading-sentences-and-stories': { add: [
      { after: '1:story-sequencing', lesson: L('1:purpose-and-prediction', 'G1-884') },
      { after: '1:purpose-and-prediction', lesson: L('1:mind-pictures-and-fix-ups', 'G1-885') }],
    was: 'A two-week Grade 1 unit: 6 lessons on reading and following a sentence, missing words, mixed-up sentences, question words, story order, and repeated reading.',
    now: 'A Grade 1 unit: 8 lessons on following a sentence, missing words, mixed-up sentences, question words, story order, predicting, mind pictures, and rereading.' },
  'g1-reading-stories-characters-and-lessons': { add: [
      { after: '1:story-key-details', lesson: L('1:clues-and-smart-guesses', 'G1-887') },
      { after: '1:characters-setting-events', lesson: L('1:characters-and-setting-in-a-play', 'G1-888') },
      { after: '1:book-talk', lesson: L('1:connections-and-comments', 'G1-886') }],
    was: 'A Grade 1 reading unit on short stories: 6 lessons on key details, characters and setting, retelling and the lesson, feeling words, and who tells the story.',
    now: 'A Grade 1 unit on short stories: 9 lessons on key details, smart guesses, characters and setting, a play, the lesson, feeling words, narrators, and connections.' },
  'g1-reading-informational-texts-closely': { add: [
      { after: '1:connect-two-things', lesson: L('1:time-order-or-describing', 'G1-889') },
      { after: '1:picture-or-words', lesson: L('1:parts-of-digital-texts', 'G1-890') }],
    was: 'A Grade 1 unit on short informational texts: 6 lessons on because and so, word meanings, pictures and words, key ideas, the author\'s reasons, and two texts.',
    now: 'A Grade 1 unit on short informational texts: 8 lessons on because and so, time order, word meanings, pictures, digital texts, key ideas, reasons, and two texts.' },
  'g1-writing-stories-opinions-and-facts': { add: [{ after: '1:revise-and-edit-checklist', lesson: L('1:fix-spelling-and-publish', 'G1-891') }],
    was: 'Grade 1 writing lessons: a true story, an opinion with a reason, an All About page, revising, a show and tell, a class how-to book, and a research card.',
    now: 'Grade 1 writing: 8 lessons on a true story, an opinion and reason, an All About page, revising, spelling and publishing, show and tell, a how-to, and research.' },
  'g1-reading-to-learn-informational-texts': { add: [{ after: null, lesson: L('1:my-research-plan', 'G1-892') }],
    was: 'A two-week Grade 1 reading unit with short informational texts: 5 lessons on key details, the main topic, text features, two animal fact files, and written directions.',
    now: 'A Grade 1 reading unit with short informational texts: 6 lessons on key details, the main topic, text features, two fact files, directions, and a research plan.' },
  'g1-words-and-how-they-work': { add: [{ after: '1:verb-tense', lesson: L('1:time-words', 'G1-894') }],
    was: 'A Grade 1 grammar unit: 7 lessons on ABC order, nouns, verbs, and adjectives, pronouns, a and an, capitals for names and dates, joining words, and verb tense.',
    now: 'A Grade 1 grammar unit: 8 lessons on ABC order, nouns, verbs, and adjectives, pronouns, a and an, capitals, joining words, verb tense, and time words.' },
  // ---------------------------------------------------------------- Grade 2
  'g2-stories-beginnings-endings-and-versions': { add: [
      { after: '2:story-beginning-ending', lesson: L('2:why-the-setting-matters', 'G2-867') },
      { after: '2:rhyme-repeat-and-beat', lesson: L('2:how-poems-look', 'G2-866') },
      { after: '2:ask-to-clarify', lesson: L('2:give-oral-instructions', 'G2-865') }],
    was: 'A Grade 2 unit on story beginnings and endings, character voices, two versions of a tale, book talk, rhyme in poems, discussion rules, and clarifying questions.',
    now: 'A Grade 2 story unit: 4 lessons on how a story begins and ends, why the setting matters, character voices, and two versions of the same tale.' },
  'g2-sentences-and-grammar': { add: [
      { after: '2:sentence-boundaries', lesson: L('2:join-with-and-or', 'G2-870') },
      { after: '2:word-classes', lesson: L('2:when-and-where-words', 'G2-869') },
      { after: '2:question-words', lesson: L('2:asking-or-telling', 'G2-868') }],
    was: 'A Grade 2 grammar unit: 9 lessons on capitals and end marks, parts of speech, plurals, collective nouns, verb forms, reflexive pronouns, questions, and answers.',
    now: 'A Grade 2 grammar unit: 5 lessons on capitals and end marks, joining sentences with and or or, parts of speech, when and where words, and plural nouns.' },
  'g2-long-vowels-and-vowel-teams': { add: [{ after: '2:short-or-long-vowel', lesson: L('2:add-take-away-change-sound', 'G2-871') }],
    was: 'A Grade 2 phonics unit: 4 lessons that review the digraph sh, then teach short and long vowels, the vowel teams ai, ay, ee, ea, oa, ow, and oo, ou, ow, oi, oy.',
    now: 'A Grade 2 phonics unit: 5 lessons on the digraph sh, short and long vowels, changing a sound, the vowel teams ai, ay, ee, ea, oa, ow, and oo, ou, ow, oi, oy.' },
  'g2-bossy-r-and-longer-words': { add: [
      { after: '2:er-ir-ur', lesson: L('2:silent-letters', 'G2-872') },
      { after: '2:long-vowels-two-syllable-words', lesson: L('2:spell-by-syllables', 'G2-873') }],
    was: 'A Grade 2 phonics unit: 4 lessons on bossy r (ar, or, er, ir, ur), long vowels in two-syllable words, and the heart words could, would, and should.',
    now: 'A Grade 2 phonics unit: 6 lessons on bossy r (ar, or, er, ir, ur), silent letters, long vowels in longer words, spelling by syllables, and could, would, should.' },
  'g2-stories-facts-and-writing': { add: [
      { after: '2:read-and-answer', lesson: L('2:before-during-after-reading', 'G2-874') },
      { after: '2:before-during-after-reading', lesson: L('2:movie-in-my-mind', 'G2-875') },
      { after: '2:movie-in-my-mind', lesson: L('2:self-text-world-connections', 'G2-876') }],
    title: ['Reading Stories and Writing', 'Reading Stories: Strategies and Characters'],
    metaTitle: ['Grade 2 Lesson Plans: Reading Stories and Writing', 'Grade 2 Lesson Plans: Reading Stories and Characters'],
    was: 'A Grade 2 reading unit: 9 lessons on story questions, context clues, characters, fables, cursive, repeated reading, story pictures, and using a dictionary.',
    now: 'A Grade 2 reading unit: 7 lessons on story questions, a reading plan, a movie in my mind, connections, context clues, characters, and the lesson of a fable.' },
  'g2-informational-texts-questions-words-reasons': { add: [
      { after: '2:bold-words-in-a-text', lesson: L('2:print-web-infographic', 'G2-877') },
      { after: '2:authors-purpose', lesson: L('2:text-structure-and-purpose', 'G2-878') }],
    was: 'A Grade 2 informational text unit: 5 lessons on who, what, where, when, why, and how questions, bold words, author\'s purpose, reasons, and comparing two texts.',
    now: 'A Grade 2 informational text unit: 7 lessons on question words, bold words, print and web texts, author\'s purpose, text structure, reasons, and two texts.' },
  'g2-writing-stories': { add: [{ after: null, lesson: L('2:publish-and-share', 'G2-879') }],
    was: 'Grade 2 narrative writing lessons: describe a picture, retell a story, plan and draft a true story with time words, then revise and edit it with a partner.',
    now: 'Grade 2 narrative writing: 5 lessons on describing a picture, retelling a story, a true story with time words, revising with a partner, and publishing it.' },
  'g2-writing-to-inform': { add: [{ after: '2:research-class-report', lesson: L('2:research-questions-and-sources', 'G2-880') }],
    was: 'Grade 2 informative writing lessons: an animal fact file, a plan with headings, a draft with a closing, a class report, and a listener card for a talk.',
    now: 'Grade 2 informative writing: 6 lessons on an animal fact file, a plan with headings, a draft and closing, a class report, research sources, and a listener card.' },
  // ---------------------------------------------------------------- Grade 3
  'g3-reading-long-words': { add: [
      { after: '3:syllable-types-e-team-le', lesson: L('3:syllable-types-split-and-spell', 'G3-932') },
      { after: null, lesson: L('3:compound-contractions-abbreviations', 'G3-931') }],
    was: 'A Grade 3 phonics unit: 6 lessons on syllable types, suffixes, heart words such as enough, rereading to fix a word, and the rules for adding endings.',
    now: 'A Grade 3 phonics unit: 8 lessons on syllable types, spelling long words, suffixes, heart words, rereading, endings, contractions, and abbreviations.' },
  'g3-sentences-and-conventions': { add: [
      { after: '3:comparing-adjectives-adverbs', lesson: L('3:prepositional-phrases', 'G3-934') },
      { after: '3:possessive-nouns', lesson: L('3:homophones', 'G3-933') },
      { after: '3:capitals-in-titles', lesson: L('3:capitals-titles-holidays-places', 'G3-936') },
      { after: null, lesson: L('3:proofread-and-publish', 'G3-935') }],
    was: 'A Grade 3 grammar unit: 8 lessons on joining words, kinds of sentences, -er and -est, possessives, capitals, addresses, spoken vs. written English, and answers.',
    now: 'A Grade 3 grammar unit: 6 lessons on joining words, kinds of sentences, -er and -est, prepositional phrases, possessive nouns, and homophones.' },
  'g3-words-and-their-meanings': { add: [{ after: '3:word-fields', lesson: L('3:abc-order-third-letter', 'G3-937') }],
    was: 'A Grade 3 unit: 9 lessons on prefixes, person words, root words, context clues, exact words, the dictionary, character traits, shades of certainty, and roots.',
    now: 'A Grade 3 vocabulary unit: 5 lessons on prefixes, words for people, root words in context, context clues, and choosing exact words from a word field.' },
  'g3-stories-evidence-lessons-characters': { add: [
      { after: '3:story-evidence', lesson: L('3:purpose-predict-check', 'G3-938') },
      { after: '3:purpose-predict-check', lesson: L('3:mental-images-sketch', 'G3-939') },
      { after: '3:mental-images-sketch', lesson: L('3:connections-self-text-world', 'G3-940') },
      { after: '3:central-message', lesson: L('3:kinds-of-traditional-tales', 'G3-943') },
      { after: '3:characters-actions', lesson: L('3:major-minor-characters', 'G3-941') },
      { after: '3:major-minor-characters', lesson: L('3:setting-shapes-plot', 'G3-942') }],
    was: 'A Grade 3 unit on fables and folktales: 7 lessons on evidence, central message, characters, story talk, reading aloud, discussion rules, and linked comments.',
    now: 'A Grade 3 story unit: 9 lessons on evidence, predicting, mental images, connections, the central message, kinds of tales, characters, and setting.' },
  'g3-reading-to-learn-informational-texts': { add: [
      { after: '3:text-features-search-tools', lesson: L('3:comic-web-page-audiobook', 'G3-944') },
      { after: '3:how-sentences-connect', lesson: L('3:text-structure-and-purpose', 'G3-945') },
      { after: '3:listen-for-main-idea', lesson: L('3:give-and-follow-directions', 'G3-930') }],
    was: 'A Grade 3 nonfiction unit: 9 lessons on evidence, main idea, text features, cause and effect, content words, point of view, text structure, and listening.',
    now: 'A Grade 3 nonfiction unit: 6 lessons on evidence, the main idea, text features, comics, web pages, and audiobooks, maps and photos, and cause and effect.' },
  'g3-point-of-view-and-comparing-texts': { add: [
      { after: '3:point-of-view', lesson: L('3:audience-purpose-message', 'G3-946') },
      { after: '3:literal-nonliteral', lesson: L('3:voice-and-hyperbole', 'G3-947') }],
    was: 'Grade 3 reading lessons: chapters, scenes and stanzas, point of view, nonliteral language, two stories by one author, two texts, and what pictures add.',
    now: 'A Grade 3 reading unit: 8 lessons on chapters and stanzas, point of view, audience and purpose, nonliteral language, voice and hyperbole, and comparing texts.' },
  'g3-informative-writing-and-research': { add: [{ after: '3:short-research-report', lesson: L('3:paraphrase-and-works-cited', 'G3-948') }],
    was: 'Grade 3 informative writing and research: notes from two sources, headings, a topic, definitions, a report, an interview, a short talk, and a reader in mind.',
    now: 'Grade 3 informative writing and research: 9 lessons on notes, headings, definitions, a report, paraphrase and works cited, a survey, an interview, and a talk.' },
};

// ---- a split: the lessons `from` (a key) to the end of `of`, after the inserts, form a new unit right after it in
//      defs.units and in its plan
const SPLIT = [
  { of: 'k-talking-about-books', from: 'K:types-of-texts', def: { id: 'k-storybooks-tales-and-rhymes', slug: 'storybooks-tales-and-rhymes-kindergarten-unit', title: 'Storybooks, Tales, and Rhymes',
    metaTitle: 'Kindergarten Lesson Plans: Storybooks, Tales, and Rhymes',
    metaDescription: 'A Kindergarten read-aloud unit: 4 lessons on storybooks, poems, and fact books, fairy tales and fables, rhyme and beat, and stories that remind us of our lives.' } },
  { of: 'k-reading-to-learn-fact-texts', from: 'K:new-word-in-a-fact-text', def: { id: 'k-fact-texts-authors-and-research', slug: 'fact-texts-authors-and-research-kindergarten-unit', title: 'Fact Texts: Authors, Reasons, and Research',
    metaTitle: 'Kindergarten Lesson Plans: Fact Texts and Class Research',
    metaDescription: 'A Kindergarten unit on fact texts: 6 lessons on new words, authors and illustrators, an author\'s reasons, posters, finding answers, and a class research plan.' } },
  { of: 'g2-stories-beginnings-endings-and-versions', from: '2:build-on-others-talk', def: { id: 'g2-talking-listening-and-poems', slug: 'talking-listening-and-poems-grade-2-unit', title: 'Talking, Listening, and Poems',
    metaTitle: 'Grade 2 Lesson Plans: Talking, Listening, and Poems',
    metaDescription: 'A Grade 2 speaking and listening unit: 7 lessons on book talk, telling an event, rhyme and beat, how poems look, discussion roles, clarifying, and directions.' } },
  { of: 'g2-sentences-and-grammar', from: '2:verb-forms', def: { id: 'g2-verbs-pronouns-and-questions', slug: 'verbs-pronouns-and-questions-grade-2-unit', title: 'Verbs, Pronouns, and Questions',
    metaTitle: 'Grade 2 Grammar Lesson Plans: Verbs, Pronouns, Questions',
    metaDescription: 'A Grade 2 grammar unit: 7 lessons on verb forms, pronouns, question words, asking or telling, collective nouns, reflexive pronouns, and full answers.' } },
  { of: 'g2-stories-facts-and-writing', from: '2:cursive-writing', def: { id: 'g2-cursive-fluency-and-dictionary', slug: 'cursive-fluent-reading-and-the-dictionary-grade-2-unit', title: 'Cursive, Fluent Reading, and the Dictionary',
    metaTitle: 'Grade 2 Lesson Plans: Cursive, Fluency, and the Dictionary',
    metaDescription: 'A Grade 2 unit: 5 lessons on cursive letters, repeated reading for fluency, what a story picture tells, checking spelling, and dictionary and glossary meanings.' } },
  { of: 'g3-sentences-and-conventions', from: '3:capitals-in-titles', def: { id: 'g3-capitals-commas-and-proofreading', slug: 'capitals-commas-and-proofreading-grade-3-unit', title: 'Capitals, Commas, and Proofreading',
    metaTitle: 'Grade 3 Lesson Plans: Capitals, Commas, and Proofreading',
    metaDescription: 'A Grade 3 conventions unit: 6 lessons on capitals in titles and place names, commas in addresses, spoken and written English, full answers, and proofreading.' } },
  { of: 'g3-words-and-their-meanings', from: '3:abc-order-third-letter', def: { id: 'g3-dictionary-and-exact-words', slug: 'the-dictionary-and-exact-words-grade-3-unit', title: 'The Dictionary and Exact Words',
    metaTitle: 'Grade 3 Vocabulary Lesson Plans: The Dictionary',
    metaDescription: 'A Grade 3 vocabulary unit: 5 lessons on ABC order to the third letter, the dictionary and glossary, words for real people, shades of certainty, and roots.' } },
  { of: 'g3-stories-evidence-lessons-characters', from: '3:story-discussion', def: { id: 'g3-discussing-stories-and-reading-aloud', slug: 'discussing-stories-and-reading-aloud-grade-3-unit', title: 'Discussing Stories and Reading Aloud',
    metaTitle: 'Grade 3 Lesson Plans: Discussing Stories, Reading Aloud',
    metaDescription: 'A Grade 3 speaking and listening unit: 4 lessons on talking about a story, preparing to read aloud, discussion rules, and comments that stay on the topic.' } },
  { of: 'g3-reading-to-learn-informational-texts', from: '3:domain-words-in-a-text', def: { id: 'g3-informational-texts-structure-and-listening', slug: 'informational-texts-structure-and-listening-grade-3-unit', title: 'Informational Texts: Words, Structure, and Listening',
    metaTitle: 'Grade 3 Lesson Plans: Text Structure and Listening',
    metaDescription: 'A Grade 3 nonfiction unit: 6 lessons on content words, the author\'s view and mine, linked sentences, text structure and purpose, listening, and directions.' } },
];
const PLANS = ['plan-k-literacy', 'plan-1-literacy', 'plan-2-literacy', 'plan-3-literacy'];

// ---- everything is read and checked first
const notes = require(file(NOTES_FILE)).points;
const keyOf = (l) => l.id || l.point;
const newLessons = Object.values(INSERT).flatMap((a) => a.add.map((x) => x.lesson));
const TYPES = require(TYPES_TABLE);
{ // every TX4 type is handed out exactly once, in the unit its row names (or where TYPE_MOVED sends it)
  const given = new Map();
  for (const [id, a] of Object.entries(INSERT)) for (const x of a.add) { if (given.has(x.lesson.types[0])) throw new Error(x.lesson.types[0] + ' placed twice'); given.set(x.lesson.types[0], id); }
  if (given.size !== TYPES.length) throw new Error(given.size + ' TX4 types placed; the table has ' + TYPES.length);
  for (const t of TYPES) { const g = given.get(t.id); if (!g) throw new Error(t.id + ' is not placed'); const want = TYPE_MOVED[t.id] || t.unit; if (g !== want) throw new Error(t.id + ' is placed in ' + g + ', its row names ' + t.unit); }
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
const descCheck = (where, d) => { if (d.length < 110 || d.length > 160) throw new Error('description of ' + where + ': ' + d.length + ' characters'); const m = /: (\d+) lessons/.exec(d); if (!m) throw new Error('the description of ' + where + ' counts no lessons'); return Number(m[1]); };
for (const [id, a] of Object.entries(INSERT)) descCheck(id, a.now);
for (const s of SPLIT) { if (s.def.metaTitle.length > 60) throw new Error('meta title of ' + s.def.id + ': ' + s.def.metaTitle.length); descCheck(s.def.id, s.def.metaDescription); }
for (const [id, a] of Object.entries(INSERT)) if (a.metaTitle && a.metaTitle[1].length > 60) throw new Error('meta title of ' + id);
const allPts = new Map(JSON.parse(read('frontend/content/teaching-graph/points.json')).points.map((p) => [p.id, p]));
const assets = JSON.parse(read('frontend/content/teaching-graph/assets/en.json'));
for (const l of newLessons) {
  const p = allPts.get(l.point); if (!p) throw new Error('no teaching point ' + l.point);
  if (p.subject !== 'literacy') throw new Error(l.point + ' is ' + p.subject + ', not literacy');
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
  for (const id of Object.keys(INSERT)) if (!PLANS.some((p) => plan(p).units.includes(id))) throw new Error(id + ' is in no literacy year plan');
  const before = new Map(defs.units.map((u) => [u.id, JSON.stringify(u.lessons)]));
  const beforeKeys = new Map(defs.units.map((u) => [u.id, u.lessons.map(keyOf)]));
  // lessons into existing units
  for (const [id, a] of Object.entries(INSERT)) {
    const u = unit(id);
    if (u.metaDescription !== a.was) throw new Error('the description of ' + id + ' is not the one this script replaces: ' + u.metaDescription);
    for (const k of ['title', 'metaTitle']) if (a[k]) { if (u[k] !== a[k][0]) throw new Error('the ' + k + ' of ' + id + ' is ' + u[k]); u[k] = a[k][1]; }
    for (const x of a.add) {
      const l = JSON.parse(JSON.stringify(x.lesson));
      if (x.after == null) u.lessons.push(l);
      else if (x.after === '^') u.lessons.unshift(l);
      else { const at = u.lessons.findIndex((y) => keyOf(y) === x.after); if (at < 0) throw new Error(id + ' has no lesson ' + x.after); u.lessons.splice(at + 1, 0, l); }
    }
    u.metaDescription = a.now;
  }
  // the splits: from `from` to the end into the new unit, right after its first unit in defs.units and in its plan
  const splitOf = new Map();
  for (const s of SPLIT) {
    const of = unit(s.of);
    if (of.lessons.length <= MAX_LESSONS) throw new Error(s.of + ' needs no split');
    if (defs.units.some((x) => x.id === s.def.id || x.slug === s.def.slug)) throw new Error('the unit ' + s.def.id + ' exists already');
    const at = of.lessons.findIndex((l) => keyOf(l) === s.from); if (at < MIN_SPLIT) throw new Error(s.of + ' has no lesson ' + s.from + ' to split at, or keeps fewer than ' + MIN_SPLIT);
    const d = { id: s.def.id, slug: s.def.slug, status: of.status, grade: of.grade, subject: of.subject, title: s.def.title, metaTitle: s.def.metaTitle, metaDescription: s.def.metaDescription, weeks: of.weeks, lessons: of.lessons.splice(at) };
    if (d.lessons.length < MIN_SPLIT) throw new Error(d.id + ' has ' + d.lessons.length + ' lessons');
    if (descCheck(d.id, d.metaDescription) !== d.lessons.length) throw new Error('the description of ' + d.id + ' counts another number than its ' + d.lessons.length + ' lessons');
    defs.units.splice(defs.units.indexOf(of) + 1, 0, d);
    const holders = (defs.plans || []).filter((p) => (p.units || []).includes(s.of));
    if (holders.length !== 1) throw new Error(s.of + ' is in ' + holders.length + ' plans');
    holders[0].units.splice(holders[0].units.indexOf(s.of) + 1, 0, d.id);
    splitOf.set(s.of, d);
    console.log(d.id + ' joins ' + holders[0].id + ' after ' + s.of);
  }
  // every unit of the inserts: no more than 9 lessons, and its description counts what it holds
  for (const id of Object.keys(INSERT)) { const u = unit(id); if (u.lessons.length > MAX_LESSONS) throw new Error(id + ' has ' + u.lessons.length + ' lessons'); if (descCheck(id, u.metaDescription) !== u.lessons.length) throw new Error('the description of ' + id + ' counts another number than its ' + u.lessons.length + ' lessons'); }
  // proof: every lesson that was there keeps its key, its definition and its order among the old lessons (a unit and
  // its split read together)
  const addedKeys = new Set(newLessons.map(keyOf));
  for (const u of defs.units) {
    if (!before.has(u.id)) continue;
    const whole = u.lessons.concat(splitOf.has(u.id) ? splitOf.get(u.id).lessons : []);
    const old = whole.filter((l) => !addedKeys.has(keyOf(l)));
    if (JSON.stringify(old) !== before.get(u.id)) throw new Error('a lesson of ' + u.id + ' changed');
    if (u.lessons.length !== beforeKeys.get(u.id).length || splitOf.has(u.id)) {
      const show = (x) => x.lessons.map((l, i) => (i + 1) + ' ' + keyOf(l) + (addedKeys.has(keyOf(l)) ? ' (new)' : '')).join(' · ');
      console.log(u.id + ': ' + show(u) + (splitOf.has(u.id) ? '\n  + ' + splitOf.get(u.id).id + ': ' + show(splitOf.get(u.id)) : ''));
    }
  }
  console.log('plan weeks before: ' + JSON.stringify(weeksBefore) + ' (after: run apply-pacing-to-defs, then read the plans)');
  out.push([f, jsonLike(raw, defs)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log(newLessons.length + ' lessons placed (' + SPLIT.length + ' splits, ' + Object.keys(INSERT).length + ' units with new lessons)');

#!/usr/bin/env node
/**
 * English E5, Texas batch TX5 (2026-12-16): three parts, one placement (lcs-stage-d/stage-f/curr-en/tx5/
 * PLACE-BRIEF-TX5.md). A type counts only once a lesson of a live unit hands it out. Every new lesson has its teacher
 * note and its hands-on routine: scripts/units/notes/en-curriculum-tx5.js (notes/apply.js merges it).
 *
 *   1. TX5: the 20 new page types K-849..854, G1-895..897, G2-881..884 and G3-949..955 (Level Set yci; points by
 *      scripts/units/year/add-points-tx5.en.js) go into the units their rows name (TX5 work/types-table.js): math,
 *      science, social studies and literacy units of the year plans, and the health units (which sit in no year plan).
 *   2. 20 Texas lines taught only in a higher grade (tx5/TEACH-ROWS-20.txt; K.9.A and SS.K.6.B share one lesson): the
 *      existing point becomes a new lesson (`<point>#<name>`) in the named unit of the line's own grade and hands out
 *      its published pages at the easiest level (`core` 1, no harder page), each page read for a child of that grade.
 *   3. 24 Texas pre-K rows (txc1/TRIAGE-PREK.tsv, `place`): 19 new theme lessons at the named position, the Listen
 *      and Color lesson of p-theme-clothes hands out its level 2 and level 3 pages too (a second and a third page:
 *      the one older lesson this script changes, by design), and a Letter of the Week (K:beginning-sounds, K-317 level
 *      1) in 19 more theme units, done the way p-theme-space hands out R: 20 letters in all. Not given a letter: e and
 *      k pages exist, but the K page sets car (/k/ spelled c) among the wrong pictures; zoo has none (its literacy
 *      block is full: two lessons and the Texas batch TX6 still to come), and so have school, all-about-me, feelings,
 *      pets, friendship, pond, weather, post-office and cooking-baking (their blocks are full or wait for TX6).
 *      A block holds at most three lessons (assemble.js, 2026-12-16); school's class vote (K-726) goes to the
 *      science block (after the class rules) because its literacy block holds three lessons with the word clap.
 *
 *   Each K-3 lesson is NEW, right after the lesson it builds on, else at the end of its unit. Eight units would pass
 *   9 lessons, or pass it by the teach rows, and are split: the lessons from a natural break to the end (old and new, in
 *   their order) form a second unit right after the first, in the same plan (health units: in no plan, as before);
 *   each half keeps 3 or more lessons with check cards; the first unit keeps its id and slug, and its title where it
 *   stays true. Every older lesson keeps its key, its definition and its order (proved below; the clothes lesson is
 *   the one declared change). Weeks: apply-pacing-to-defs sets every unit's weeks again.
 *
 *   node scripts/units/year/place-ready-e5.en.curriculum-tx5.js        (refuses to run twice; checks before it writes)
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
const NOTES_FILE = 'scripts/units/notes/en-curriculum-tx5.js';
const TYPES_TABLE = 'C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx5/work/types-table.js';
const L = (point, type) => ({ point, types: [type] });
// a teach-row lesson: a further lesson on a point of a higher grade, its pages at the easiest level
const E = (point, name, types) => ({ point, id: point + '#' + name, types, core: Object.fromEntries(types.map((t) => [t, 1])), noHard: types.slice() });
const MAX_LESSONS = 9;
const MIN_SPLIT = 3;
const MAX_BLOCK = 3;

// ---- K-3: a new lesson after the lesson it builds on (`after`: its key, or the key of a lesson added just before) or
//      at the end (`after: null`); the unit's description (was -> now; `now` counts the lessons the unit holds at the
//      end, after a split); `title` / `metaTitle`: [was, now] where a split changes them
const INSERT = {
  // ---------------------------------------------------------------- Kindergarten
  'k-teen-numbers-and-counting-to-100': { add: [{ after: null, lesson: L('K:name-the-coins', 'K-849') }],
    title: ['Teen Numbers and Counting to 100', 'Teen Numbers and Comparing to 20'],
    metaTitle: ['Teen Numbers and Counting to 100: Kindergarten Lesson Plans', 'Teen Numbers and Comparing to 20: Kindergarten Lesson Plans'],
    was: 'A four-week Kindergarten math unit: 9 lessons on teen numbers as ten and some more, comparing numbers to 20, counting to 100, counting on, and counting by tens.',
    now: 'A Kindergarten math unit: 5 lessons on teen numbers as ten and some more, building and drawing teen numbers, ten and how many more, and comparing numbers to 20.' },
  'k-sunlight-and-earth-care': { add: [{ after: 'K:observe-rocks', lesson: L('K:uses-of-rocks-soil-water', 'K-850') }],
    was: 'A Kindergarten science unit: 7 lessons on day and night, sun and shade, natural or made by people, rocks up close, inventions, scientists, and recycling.',
    now: 'A Kindergarten science unit: 8 lessons on day and night, sun and shade, natural or made, rocks, using rocks, soil, and water, inventions, and recycling.' },
  'k-our-country-being-fair': { add: [{ after: 'K:patriotic-holidays', lesson: L('K:helped-shape-texas', 'K-851') }],
    was: 'A Kindergarten social studies unit: 6 lessons on our flag, the Pledge of Allegiance, patriotic holidays, Martin Luther King Jr., being fair, and a class vote.',
    now: 'A Kindergarten social studies unit: 7 lessons on our flag, the Pledge, holidays, people who shaped Texas, Martin Luther King Jr., fairness, and a vote.' },
  'k-feelings-and-friends': { add: [{ after: 'K:kind-words', lesson: L('K:everyone-learns-their-way', 'K-852') }],
    was: 'A Kindergarten health unit: 6 lessons on naming feelings, calm-down tools, what I am good at, kind words and kind hands, making a new friend, and asking first.',
    now: 'A Kindergarten health unit: 7 lessons on feelings, calm-down tools, what I am good at, kind words, friends who learn their own way, new friends, and asking.' },
  'k-healthy-and-safe': { add: [
      { after: 'K:healthy-food', lesson: L('K:foods-that-help-me-grow', 'K-853') },
      { after: 'K:sleep-play', lesson: E('1:habit-to-grow', 'k-habit-goal', ['G1-647']) },
      { after: 'K:what-makes-a-grown-up-trusted', lesson: E('1:say-no-go-tell', 'k-say-no-go-tell', ['G1-651']) }],
    title: ['Healthy and Safe Me', 'Healthy Habits for Me'],
    metaTitle: ['Kindergarten Health Lesson Plans: Healthy and Safe Me', 'Kindergarten Health Lesson Plans: Healthy Habits for Me'],
    was: 'A Kindergarten health unit: 9 lessons on body care, washing hands, bug bites, everyday foods, water, sleep and play, trusted grown-ups, and crossing the street.',
    now: 'A Kindergarten health unit: 8 lessons on body care, washing hands, bug bites, everyday foods, foods that help me grow, water, sleep and play, and a habit goal.' },
  'k-keeping-safe': { add: [{ after: null, lesson: L('K:screen-feels-bad-get-help', 'K-854') }],
    was: 'A Kindergarten health unit: 6 lessons on food allergies, safety gear, safe places to play, my home address, harmful things to keep away from, and bullying.',
    now: 'A Kindergarten health unit: 7 lessons on food allergies, safety gear, safe places to play, my address, harmful things, bullying, and getting help with screens.' },
  'k-helpers-needs-wants': { add: [{ after: null, lesson: E('1:jobs-earning-money', 'k-jobs-and-pay', ['G1-667']) }],
    was: 'A Kindergarten social studies unit: 6 lessons on community helpers, needs and wants, how families meet them, choices, goods and services, and income or gifts.',
    now: 'A Kindergarten social studies unit: 7 lessons on community helpers, needs and wants, how families meet them, choices, goods and services, income, and jobs.' },
  'k-hearing-sounds-in-words': { add: [{ after: 'K:segment-phonemes', lesson: E('1:phoneme-boxes', 'k-blend-the-sounds', ['G1-314']) }],
    was: 'A Kindergarten unit: 9 lessons from rhyme, counting words, and syllable play to sound boxes and CVC words, the last two for children who know most letters.',
    now: 'A Kindergarten sound unit: 5 lessons on rhyme, counting the words in a sentence, counting syllables, syllable play, and blending a first sound and the rest.' },
  'k-reading-stories': { add: [
      { after: 'K:retell-beginning-middle-end', lesson: E('1:retell-and-lesson', 'k-retell-and-lesson', ['G1-581']) },
      { after: 'K:pictures-and-words', lesson: E('1:feeling-and-sense-words', 'k-words-we-can-picture', ['G1-582']) }],
    was: 'A Kindergarten read-aloud unit: 8 lessons on characters, a puppet play, retelling, questions, predicting, fix-up tools, pictures and words, and two stories.',
    now: 'A Kindergarten read-aloud unit: 5 lessons on characters and setting, a puppet play, retelling in order, the lesson of a story, and questions and answers.' },
  'k-my-family': { add: [
      { after: 'K:long-ago-today', lesson: E('1:washington-lincoln', 'k-coins-as-sources', ['G1-663']) },
      { after: '1:washington-lincoln#k-coins-as-sources', lesson: E('1:ask-someone-older', 'k-ask-someone-older', ['G1-657']) }],
    was: 'A Kindergarten social studies unit: 4 lessons on who is in my family, the many kinds of families, family traditions, and life long ago and today.',
    now: 'A Kindergarten social studies unit: 6 lessons on my family, kinds of families, traditions, long ago and today, coins and letters as sources, and interviews.' },
  // ---------------------------------------------------------------- Grade 1
  'g1-whats-in-our-food': { add: [{ after: '1:find-the-added-sugar', lesson: L('1:health-messages-in-media', 'G1-895') }],
    was: 'A Grade 1 health unit: 4 lessons on vitamins and minerals, portion sizes compared to things you know, finding the added sugar, and common food allergies.',
    now: 'A Grade 1 health unit: 5 lessons on vitamins and minerals, portion sizes, finding the added sugar, health messages in the media, and common food allergies.' },
  'g1-staying-safe': { add: [
      { after: '1:ask-a-grown-up', lesson: L('1:poisoning-look-get-help', 'G1-897') },
      { after: '1:say-no-go-tell', lesson: L('1:online-feels-wrong-get-help', 'G1-896') }],
    was: 'A Grade 1 health unit: 6 lessons on whole-body listening, road signs, fire safety and 911, a grown-up\'s phone number, medicine, and say no, go away, tell.',
    now: 'A Grade 1 health unit: 8 lessons on listening, road signs, fire safety and 911, a phone number, medicine, poisoning, say no, go, tell, and help online.' },
  'g1-words-and-how-they-work': { add: [{ after: '1:alphabetical-order', lesson: E('2:dictionary-and-glossary-meanings', 'g1-dictionary-meanings', ['G2-776']) }],
    was: 'A Grade 1 grammar unit: 8 lessons on ABC order, nouns, verbs, and adjectives, pronouns, a and an, capitals, joining words, verb tense, and time words.',
    now: 'A Grade 1 grammar unit: 9 lessons on ABC order, a dictionary page, nouns, verbs, adjectives, pronouns, a and an, capitals, joining words, tense, and time words.' },
  'g1-comparing-stories-listening-asking': { add: [{ after: '1:tales-fables-folktales-rhymes', lesson: E('2:rhyme-repeat-and-beat', 'g1-rhyme-and-repeat', ['G2-768']) }],
    was: 'A Grade 1 reading and listening unit: 8 lessons on kinds of stories, comparing characters, asking questions, key details, directions, and meeting and sharing.',
    now: 'A Grade 1 reading and listening unit: 9 lessons on kinds of stories, rhyme in poems, comparing characters, questions, key details, directions, and sharing.' },
  'g1-reading-informational-texts-closely': { add: [
      { after: '1:authors-point-and-reasons', lesson: E('2:authors-purpose', 'g1-authors-purpose', ['G2-766']) },
      { after: '2:authors-purpose#g1-authors-purpose', lesson: E('2:ad-detective', 'g1-ad-detective', ['G2-607']) }],
    was: 'A Grade 1 unit on short informational texts: 8 lessons on because and so, time order, word meanings, pictures, digital texts, key ideas, reasons, and two texts.',
    now: 'A Grade 1 unit on short informational texts: 4 lessons on because and so, time order or describing, word meanings in a text, and what pictures and words tell.' },
  'g1-writing-stories-opinions-and-facts': { add: [{ after: '1:fix-spelling-and-publish', lesson: E('2:friendly-letter', 'g1-friendly-letter', ['G2-561', 'G2-562']) }],
    was: 'Grade 1 writing: 8 lessons on a true story, an opinion and reason, an All About page, revising, spelling and publishing, show and tell, a how-to, and research.',
    now: 'Grade 1 writing: 9 lessons on a true story, an opinion, an All About page, revising, publishing, a friendly letter, show and tell, a how-to, and research.' },
  'g1-reading-stories-characters-and-lessons': { add: [{ after: '1:characters-setting-events', lesson: E('2:character-challenge', 'g1-characters-and-reasons', ['G2-526']) }],
    title: ['Reading Stories: Characters and Lessons', 'Reading Stories: Characters and Setting'],
    metaTitle: ['Grade 1 Lesson Plans: Stories, Characters, and Lessons', 'Grade 1 Lesson Plans: Stories, Characters, and Setting'],
    was: 'A Grade 1 unit on short stories: 9 lessons on key details, smart guesses, characters and setting, a play, the lesson, feeling words, narrators, and connections.',
    now: 'A Grade 1 unit on short stories: 5 lessons on key details, smart guesses, characters, setting, and events, why characters act, and characters in a play.' },
  'g1-time-calendar-coins': { add: [{ after: '1:days-months-seasons', lesson: E('2:calendar', 'g1-calendar', ['G2-277']) }],
    was: 'A three-week Grade 1 math unit: 6 lessons on time to the hour and half hour, matching clocks, the calendar, ordinal numbers, and counting coins.',
    now: 'A Grade 1 math unit: 7 lessons on time to the hour and half hour, matching clocks, days, months, and seasons, reading a calendar, ordinal numbers, and coins.' },
  // ---------------------------------------------------------------- Grade 2
  'g2-stories-facts-and-writing': { add: [{ after: '2:self-text-world-connections', lesson: L('2:reading-journal', 'G2-881') }],
    was: 'A Grade 2 reading unit: 7 lessons on story questions, a reading plan, a movie in my mind, connections, context clues, characters, and the lesson of a fable.',
    now: 'A Grade 2 reading unit: 8 lessons on story questions, a reading plan, a movie in my mind, connections, a reading log, context clues, characters, and fables.' },
  'g2-celebrations-landmarks-symbols': { add: [{ after: null, lesson: L('2:individualism-and-inventiveness', 'G2-882') }],
    was: 'A Grade 2 social studies unit: 5 lessons on our holidays, landmarks and monuments, the Pledge of Allegiance, patriotic songs, and symbols of freedom.',
    now: 'A Grade 2 social studies unit: 6 lessons on holidays, landmarks, the Pledge, songs, symbols of freedom, and Amelia Earhart and George Washington Carver.' },
  'g2-staying-safe-and-telling': { add: [{ after: '2:medicines-and-saying-no', lesson: L('2:poisoning-what-to-do', 'G2-883') }],
    was: 'A Grade 2 health unit: 6 lessons on two trusted adults, strangers and unsafe situations, online requests, medicines, weapons, and reporting or tattling.',
    now: 'A Grade 2 health unit: 7 lessons on trusted adults, strangers, online requests, medicines, poisoning and whom to call, weapons, and reporting or tattling.' },
  'g2-healthy-body-and-mind': { add: [{ after: '2:germs-and-vaccines', lesson: L('2:protect-five-senses', 'G2-884') }],
    was: 'A Grade 2 health unit: 6 lessons on nutrients, portions of each food group, germs and vaccines, asthma, diabetes, and epilepsy, food allergy signs, and stress.',
    now: 'A Grade 2 health unit: 7 lessons on nutrients, portions, germs and vaccines, the five senses, asthma, diabetes, and epilepsy, food allergies, and stress.' },
  'g2-measurement-time-money': { add: [{ after: null, lesson: E('3:unit-squares', 'g2-cover-with-unit-squares', ['G3-785']) }],
    was: 'A three-week Grade 2 math unit: 6 lessons on measuring with a ruler and in two units, inches, feet, and centimeters, estimating, and length stories.',
    now: 'A Grade 2 math unit: 7 lessons on measuring with a ruler and in two units, inches, feet, and centimeters, estimating, length stories, and unit squares.' },
  'g2-opinion-writing-and-letters': { add: [{ after: null, lesson: E('3:opinion-and-reasons', 'g2-fact-or-opinion', ['G3-548']) }],
    was: 'Grade 2 opinion writing and letters: plan and draft an opinion with reasons, write a friendly letter, capitalize names, and use formal English for a principal.',
    now: 'Grade 2 opinion writing and letters: 6 lessons on planning and drafting an opinion, a friendly letter, capital names, formal English, and fact or opinion.' },
  'g2-writing-to-inform': { add: [{ after: '2:research-questions-and-sources', lesson: E('3:primary-secondary', 'g2-primary-secondary', ['G3-624']) }],
    was: 'Grade 2 informative writing: 6 lessons on an animal fact file, a plan with headings, a draft and closing, a class report, research sources, and a listener card.',
    now: 'Grade 2 informative writing: 7 lessons on a fact file, a plan, a draft and closing, a class report, research sources, primary and secondary sources, and talks.' },
  'g2-bossy-r-and-longer-words': { add: [{ after: '2:long-vowels-two-syllable-words', lesson: E('3:closed-open-syllables', 'g2-closed-open-syllables', ['G3-512', 'G3-513']) }],
    was: 'A Grade 2 phonics unit: 6 lessons on bossy r (ar, or, er, ir, ur), silent letters, long vowels in longer words, spelling by syllables, and could, would, should.',
    now: 'A Grade 2 phonics unit: 7 lessons on bossy r, silent letters, long vowels in longer words, closed and open syllables, spelling by syllables, and could, would.' },
  // ---------------------------------------------------------------- Grade 3
  'g3-time-temperature-mass-volume': { add: [{ after: null, lesson: L('3:liquid-volume-or-weight', 'G3-949') }],
    was: 'A three-week Grade 3 math unit: 6 lessons on time to the minute, elapsed time, adding and subtracting time, a thermometer, grams on a scale, and milliliters.',
    now: 'A Grade 3 math unit: 7 lessons on time to the minute, elapsed time, adding and subtracting time, a thermometer, grams, milliliters, and liquid volume or weight.' },
  'g3-discussing-stories-and-reading-aloud': { add: [{ after: '3:connections-self-text-world', lesson: L('3:chapter-book-log', 'G3-950') }],
    was: 'A Grade 3 speaking and listening unit: 5 lessons on talking about a story, connections to self, text, and world, reading aloud, and discussion rules.',
    now: 'A Grade 3 reading and discussion unit: 6 lessons on story talk, connections, choosing a chapter book, a reading log, reading aloud, and discussion rules.' },
  'g3-sentences-and-conventions': { add: [{ after: null, lesson: L('3:cursive-sentences', 'G3-951') }],
    was: 'A Grade 3 grammar unit: 6 lessons on joining words, kinds of sentences, -er and -est, prepositional phrases, possessive nouns, and homophones.',
    now: 'A Grade 3 grammar unit: 7 lessons on joining words, kinds of sentences, -er and -est, prepositional phrases, possessives, homophones, and answers in cursive.' },
  'g3-our-community-then-and-now': { add: [{ after: null, lesson: L('3:writers-artists-heritage', 'G3-952') }],
    was: 'A Grade 3 social studies unit: 9 lessons on sources, timelines, decades, then and now, community builders, breakthroughs, resources, causes, and celebrations.',
    now: 'A Grade 3 social studies unit: 4 lessons on primary and secondary sources, a double timeline, timelines by decades, and how our community changed over time.' },
  'g3-wellness-and-health-care': { add: [{ after: '3:when-to-get-care', lesson: L('3:signs-of-poisoning', 'G3-953') }],
    was: 'A Grade 3 health unit: 8 lessons on wellness, strengths, our surroundings, asthma and allergies, getting care, health claims, and finding health information.',
    now: 'A Grade 3 health unit: 9 lessons on wellness, strengths, surroundings, health conditions, getting care, signs of poisoning, health claims, and information.' },
  'g3-healthy-body-and-brain': { add: [{ after: '3:your-growing-brain', lesson: L('3:four-body-systems', 'G3-954') }],
    was: 'A Grade 3 health unit: 4 lessons on diseases not caused by germs, checking for ticks, keeping a growing brain healthy, and when stress can help.',
    now: 'A Grade 3 health unit: 5 lessons on diseases not caused by germs, checking for ticks, a growing brain, four body systems, and when stress can help.' },
  'g3-friendships-and-staying-safe': { add: [{ after: '3:body-systems-and-saying-no', lesson: L('3:harm-to-mental-social-health', 'G3-955') }],
    was: 'A Grade 3 health unit: 9 lessons on healthy friendships, acceptance, online safety, a safety plan, safe places, what every child needs, medicine, and saying no.',
    now: 'A Grade 3 health unit: 6 lessons on healthy friendships, acceptance, media safety, a personal safety plan, safe places, and the care every child deserves.' },
};

// ---- a split: the lessons `from` (a key) to the end of `of`, after the inserts, form a new unit right after it in
//      defs.units and in its plan (a health unit sits in no plan)
const SPLIT = [
  { of: 'k-teen-numbers-and-counting-to-100', from: '1:hundreds-chart#count-to-50', def: { id: 'k-counting-to-100-and-coins', slug: 'counting-to-100-and-naming-coins-kindergarten-unit', title: 'Counting to 100 and Naming Coins',
    metaTitle: 'Counting to 100 and Naming Coins: Kindergarten Lesson Plans',
    metaDescription: 'A Kindergarten math unit: 5 lessons on counting to 50 and to 100, counting on from any number, counting by tens, and the penny, nickel, dime, and quarter.' } },
  { of: 'k-healthy-and-safe', from: 'K:trusted-adults', def: { id: 'k-trusted-adults-and-staying-safe', slug: 'trusted-adults-and-staying-safe-kindergarten-unit', title: 'Trusted Adults and Staying Safe',
    metaTitle: 'Kindergarten Health Lesson Plans: Trusted Adults and Safety',
    metaDescription: 'A Kindergarten health unit: 4 lessons on trusted grown-ups, what makes a grown-up trusted, "Say no, go away, tell," and crossing the street safely.' } },
  { of: 'k-hearing-sounds-in-words', from: 'K:beginning-sounds', def: { id: 'k-first-sounds-and-sound-boxes', slug: 'first-sounds-and-sound-boxes-kindergarten-unit', title: 'First Sounds, Sound Boxes, and CVC Words',
    metaTitle: 'Kindergarten Lesson Plans: First Sounds and Sound Boxes',
    metaDescription: 'A Kindergarten unit: 5 lessons on first sounds, where a sound is in a word, sound boxes, blending sounds into words, and building CVC words with letters.' } },
  { of: 'k-reading-stories', from: 'K:predict-and-find-clues', def: { id: 'k-stories-predict-picture-compare', slug: 'stories-predict-picture-and-compare-kindergarten-unit', title: 'Stories: Predict, Picture, and Compare',
    metaTitle: 'Kindergarten Read-Aloud Lesson Plans: Predict and Compare',
    metaDescription: 'A Kindergarten read-aloud unit: 5 lessons on predicting with clues, fix-up tools, pictures and words, words that help us picture a story, and two stories.' } },
  { of: 'g1-reading-informational-texts-closely', from: '1:parts-of-digital-texts', def: { id: 'g1-informational-texts-purpose-and-ads', slug: 'informational-texts-purpose-and-ads-grade-1-unit', title: 'Informational Texts: Key Ideas, Purpose, and Ads',
    metaTitle: 'Grade 1 Lesson Plans: Key Ideas, Author\'s Purpose, Ads',
    metaDescription: 'A Grade 1 unit on informational texts: 6 lessons on digital texts, key ideas from pictures, the author\'s point, why authors write, ads, and comparing two texts.' } },
  { of: 'g1-reading-stories-characters-and-lessons', from: '1:retell-and-lesson', def: { id: 'g1-story-lessons-narrators-and-book-talk', slug: 'story-lessons-narrators-and-book-talk-grade-1-unit', title: 'Story Lessons, Narrators, and Book Talk',
    metaTitle: 'Grade 1 Lesson Plans: Story Lessons and Book Talk',
    metaDescription: 'A Grade 1 unit on short stories: 5 lessons on retelling and the lesson, feeling and sense words, who tells the story, book talk, and connections and comments.' } },
  { of: 'g3-our-community-then-and-now', from: '3:community-builders', def: { id: 'g3-community-builders-and-heritage', slug: 'community-builders-and-heritage-grade-3-social-studies-unit', title: 'Community Builders, Resources, and Heritage',
    metaTitle: 'Community Builders and Heritage: Grade 3 Social Studies',
    metaDescription: 'A Grade 3 social studies unit: 6 lessons on community builders, breakthroughs, economic resources, causes and effects, celebrations, and writers and artists.' } },
  { of: 'g3-friendships-and-staying-safe', from: '3:medicine-use-and-misuse', def: { id: 'g3-medicine-drugs-and-saying-no', slug: 'medicine-drugs-and-saying-no-grade-3-unit', title: 'Medicine, Drugs, and Saying No',
    metaTitle: 'Grade 3 Health Lesson Plans: Medicine Safety and Saying No',
    metaDescription: 'A Grade 3 health unit: 4 lessons on using medicine safely, body systems and saying no, how drugs harm thinking and getting along, and pressure from friends.' } },
];
const PLANS = ['plan-k-math', 'plan-k-science', 'plan-k-social', 'plan-k-literacy', 'plan-1-math', 'plan-1-literacy', 'plan-2-math', 'plan-2-social', 'plan-2-literacy', 'plan-3-math', 'plan-3-social', 'plan-3-literacy'];

// ---- preschool theme weeks: a new lesson of a block after the lesson the triage names (`after`), or the Letter of the
//      Week after the block's last literacy lesson (`after: 'literacy-end'`); exact pages, id <point>#p-<theme>
const T = (unit, strand, point, pages, after, titles) => ({ unit, after, lesson: Object.assign({ strand, point, id: point + '#' + unit.replace(/^p-theme-/, 'p-'), pages }, titles ? { titles } : {}) });
const LETTER = (unit, n, letter) => { const slug = 'letter-of-the-week-easy-k317-' + n + '-' + letter; return T(unit, 'literacy', 'K:beginning-sounds', [slug], 'literacy-end', { [slug]: 'Letter of the Week: ' + letter.toUpperCase() + letter }); };
const THEME = [
  T('p-theme-all-about-me', 'literacy', 'K:i-can', ['all-about-me-k705'], 'K:all-about-me-personal#p-all-about-me'),
  T('p-theme-feelings', 'science', 'K:calm-down', ['feelings-easy-k708-2'], 'K:feelings#p-feelings'),
  T('p-theme-friendship-valentines', 'science', 'K:greet-ask-and-tell', ['all-about-me-easy-k848-4'], 'K:take-turns-share#p-friendship-valentines'),
  T('p-theme-pets', 'literacy', 'K:period-or-question-mark', ['capitals-punctuation-easy-k656-8'], 'K:word-picture-match#p-pets'),
  T('p-theme-school', 'literacy', 'K:how-many-words', ['phonological-awareness-easy-k835-6'], 'K:story-questions#p-school'),
  T('p-theme-school', 'science', 'K:class-vote', ['graphing-data-easy-k726-6'], 'K:class-rules#p-school'),
  T('p-theme-weather', 'literacy', 'K:syllable-blend-take-away-swap', ['syllable-split-k836'], 'K:make-the-sentence-longer#p-weather'),
  T('p-theme-pond', 'literacy', 'K:rhyme', ['phonological-awareness-k232'], 'K:word-picture-match#p-pond'),
  T('p-theme-bugs', 'literacy', 'K:onset-rime-blend', ['phonological-awareness-easy-k681-6'], 'K:word-picture-match#p-bugs'),
  T('p-theme-bugs', 'math', 'K:number-bonds-k', ['counting-frames-easy-k454-6'], 'K:subitize#p-bugs'),
  T('p-theme-farm', 'science', 'K:fact-text-key-details', ['reading-comprehension-k645-3'], 'K:animal-groups-homes#p-farm'),
  T('p-theme-winter', 'science', 'K:predict-and-find-clues', ['reading-comprehension-easy-k839-6'], 'K:hot-cold-places#p-winter'),
  T('p-theme-post-office', 'literacy', 'K:spoken-written-words', ['sentence-building-easy-k669-6'], 'K:left-to-right#p-post-office'),
  T('p-theme-community-helpers', 'science', 'K:safe-places-to-play', ['healthy-habits-easy-k804-7'], 'K:community-helpers#p-community-helpers'),
  T('p-theme-construction', 'math', 'K:draw-shapes', ['2d-shapes-easy-k372-7'], 'K:shape-naming#p-construction'),
  T('p-theme-healthy-food', 'science', 'K:make-a-picture-graph', ['graphing-data-easy-k823-9'], 'K:healthy-food#p-healthy-food'),
  T('p-theme-camping', 'science', 'K:observe-rocks', ['science-sort-easy-k829-5'], 'K:day-night#p-camping'),
  T('p-theme-plants-gardens', 'science', 'K:recycling', ['recycling-k366-4'], 'K:predict-and-observe#p-plants-gardens'),
  T('p-theme-family', 'science', 'K:how-needs-and-wants-are-met', ['money-easy-k814-6'], 'K:many-kinds-of-families#p-family'),
  // the Letter of the Week (R in p-theme-space is live): a letter whose pictures suit the theme
  LETTER('p-theme-apples-fruits', 38, 'p'), LETTER('p-theme-fall-forest', 22, 's'), LETTER('p-theme-thanksgiving', 25, 'a'),
  LETTER('p-theme-toys', 28, 'e'), LETTER('p-theme-bugs', 35, 'l'), LETTER('p-theme-ocean', 37, 'o'),
  LETTER('p-theme-winter', 30, 'g'), LETTER('p-theme-clothes', 33, 'j'), LETTER('p-theme-transportation', 26, 'c'),
  LETTER('p-theme-doctors-healthy-habits', 36, 'n'), LETTER('p-theme-community-helpers', 31, 'h'),
  LETTER('p-theme-spring-babies-birds', 27, 'd'), LETTER('p-theme-farm', 29, 'f'), LETTER('p-theme-plants-gardens', 23, 't'),
  LETTER('p-theme-healthy-food', 24, 'b'), LETTER('p-theme-beach-summer', 32, 'i'), LETTER('p-theme-construction', 40, 'v'),
  LETTER('p-theme-family', 41, 'w'), LETTER('p-theme-camping', 21, 'm'),
];
// the Listen and Color lesson of p-theme-clothes: day 1 at level 2, a second day at level 3 (PK4.II.D.2, II.A.2)
const CLOTHES = { unit: 'p-theme-clothes', id: 'K:listen-and-follow-directions#p-clothes', was: ['read-and-color-easy-k775-6'],
  add: ['read-and-color-k775', 'read-and-color-hard-k775-11'],
  titles: { 'read-and-color-k775': 'Listen and Color: Line Under, Circle Around, X', 'read-and-color-hard-k775-11': 'Listen and Color: Three Steps' } };
const THEME_STRANDS = ['literacy', 'math', 'science', 'motor'];
// the check part lines (gate T20): each TX5 type with check cards
const CHECK_TYPES = ['K-849', 'K-850', 'K-851', 'K-852', 'K-853', 'K-854', 'G1-895', 'G1-896', 'G1-897', 'G2-881', 'G2-882', 'G2-883', 'G2-884', 'G3-949', 'G3-950', 'G3-952', 'G3-953', 'G3-954', 'G3-955'];
const INSTRUCTION = { K: 'Listen as your teacher reads each question and its answers. Circle the right answer.', G: 'Read each question and its answers. Circle the right answer.' };

// ---- everything is read and checked first
const notes = require(file(NOTES_FILE)).points;
const keyOf = (l) => l.id || l.point;
const newK3 = Object.values(INSERT).flatMap((a) => a.add.map((x) => x.lesson));
const newTheme = THEME.map((x) => x.lesson);
const TYPES = require(TYPES_TABLE);
{ // every TX5 type is handed out exactly once, in the unit its row names
  const given = new Map();
  for (const [id, a] of Object.entries(INSERT)) for (const x of a.add) if (!x.lesson.id) { const t = x.lesson.types[0]; if (given.has(t)) throw new Error(t + ' placed twice'); given.set(t, id); }
  if (given.size !== TYPES.length) throw new Error(given.size + ' TX5 types placed; the table has ' + TYPES.length);
  for (const t of TYPES) if (given.get(t.id) !== t.unit) throw new Error(t.id + ' is placed in ' + given.get(t.id) + ', its row names ' + t.unit);
}
const TICK_AS_MARK = /\btick(ed|ing)?\b(?! (bite|check|hides|bit))(?=\s+(the|a|an|each|every|one|all|what|your|it|them|off|box|mark)\b)|\bticked\b|\bticking\b|\btick marks?\b/i;
for (const l of newK3.concat(newTheme)) {
  const k = keyOf(l), n = notes[k];
  if (!n || !n.title || !n.objective || !n.routine || !n.note || !n.note.mistake || !n.note.words || !n.note.watch) throw new Error('no whole teacher note of ' + k + ' in ' + NOTES_FILE);
  const all = [n.title, n.objective, n.routine, n.note.mistake, n.note.words, n.note.watch].concat(n.week || [], n.check || []).join(' ');
  if (/[‘’“”]/.test(all)) throw new Error('the note of ' + k + ' has curly quotation marks');
  if (/\bfree\b|Premium/i.test(all) || TICK_AS_MARK.test(all)) throw new Error('the note of ' + k + ' says free, Premium or tick as a mark');
  if (n.routine.length < 120 || n.routine.length > 450) throw new Error('the routine of ' + k + ': ' + n.routine.length + ' characters (120 to 450)');
  const len = n.objective.length + n.note.mistake.length + n.note.words.length + n.note.watch.length + n.routine.length;
  if (len > 1900) throw new Error('the note of ' + k + ' has ' + len + ' letters');
  const theme = newTheme.includes(l);
  if (!theme && (n.week || n.check)) throw new Error(k + ': only a theme lesson has a week and a checklist line');
  if (theme && (!n.week || !n.check || n.check.length > 90 || n.week.some((s) => s.length > 110))) throw new Error(k + ': a theme lesson needs its week (lines of 110 or fewer) and its check (90 or fewer)');
}
if (Object.keys(notes).length !== newK3.length + newTheme.length) throw new Error(NOTES_FILE + ' holds ' + Object.keys(notes).length + ' notes for ' + (newK3.length + newTheme.length) + ' lessons');
const descCheck = (where, d) => { if (d.length < 110 || d.length > 160) throw new Error('description of ' + where + ': ' + d.length + ' characters'); const m = /: (\d+) lessons/.exec(d); if (!m) throw new Error('the description of ' + where + ' counts no lessons'); return Number(m[1]); };
for (const [id, a] of Object.entries(INSERT)) descCheck(id, a.now);
for (const s of SPLIT) { if (s.def.metaTitle.length > 60) throw new Error('meta title of ' + s.def.id + ': ' + s.def.metaTitle.length); descCheck(s.def.id, s.def.metaDescription); }
for (const [id, a] of Object.entries(INSERT)) if (a.metaTitle && a.metaTitle[1].length > 60) throw new Error('meta title of ' + id + ': ' + a.metaTitle[1].length);
const allPts = new Map(JSON.parse(read('frontend/content/teaching-graph/points.json')).points.map((p) => [p.id, p]));
const assets = JSON.parse(read('frontend/content/teaching-graph/assets/en.json'));
for (const l of newK3) {
  const p = allPts.get(l.point); if (!p) throw new Error('no teaching point ' + l.point);
  for (const t of l.types) { if (!p.types.includes(t)) throw new Error(t + ' is not a type of ' + l.point); const a = assets.types[t]; if (!a || !(a.p || []).reduce((x, y) => x + y, 0)) throw new Error(t + ' has no published English page'); if (l.core && !(a.p || [])[0]) throw new Error(t + ' has no page at level 1'); }
}
// theme pages: published English pages of a type of the lesson's point, handed out by no theme lesson yet
const published = new Set(read('out/teaching-graph/decks.tsv').split(/\r?\n/).filter((r) => r.startsWith('en\t')).map((r) => r.split('\t')[1]));
const typeOfPage = (slug) => { const m = /-(k|g\d)(\d{3})(?:-\d+)?(?:-[a-z])?$/.exec(slug); return m && (m[1] === 'k' ? 'K' : 'G' + m[1][1]) + '-' + m[2]; };
for (const l of newTheme.concat([{ point: 'K:listen-and-follow-directions', pages: CLOTHES.add }])) for (const s of l.pages) {
  if (!published.has(s)) throw new Error(s + ' is not a published English page');
  const p = allPts.get(l.point); if (!p || !p.types.includes(typeOfPage(s))) throw new Error(s + ' is not a page of ' + l.point);
}
const out = [];
{
  const f = 'frontend/content/units/defs/en.json', raw = read(f), defs = JSON.parse(raw);
  const unit = (id) => { const u = defs.units.find((x) => x.id === id); if (!u) throw new Error('no unit ' + id); return u; };
  const taught = new Set(defs.units.flatMap((u) => u.lessons.map(keyOf)));
  for (const l of newK3.concat(newTheme)) if (taught.has(keyOf(l))) throw new Error(keyOf(l) + ' is taught already: this script ran before');
  const themeUsed = new Map(defs.units.filter((u) => u.subject === 'theme').flatMap((u) => u.lessons.flatMap((l) => (l.pages || []).map((s) => [s, u.id]))));
  for (const l of newTheme) for (const s of l.pages) if (themeUsed.has(s)) throw new Error(s + ' is handed out by ' + themeUsed.get(s));
  for (const s of CLOTHES.add) if (themeUsed.has(s)) throw new Error(s + ' is handed out by ' + themeUsed.get(s));
  const plan = (id) => { const p = (defs.plans || []).find((x) => x.id === id); if (!p) throw new Error('no plan ' + id); return p; };
  const planWeeks = () => Object.fromEntries(PLANS.map((id) => [id, plan(id).units.reduce((s, u) => s + (unit(u).weeks || 0), 0)]));
  const weeksBefore = planWeeks();
  for (const id of Object.keys(INSERT)) { const u = unit(id); if (u.subject !== 'health' && !PLANS.some((p) => plan(p).units.includes(id))) throw new Error(id + ' is in none of the year plans named here'); }
  const before = new Map(defs.units.map((u) => [u.id, JSON.stringify(u.lessons)]));
  const beforeKeys = new Map(defs.units.map((u) => [u.id, u.lessons.map(keyOf)]));
  // K-3 lessons into existing units
  for (const [id, a] of Object.entries(INSERT)) {
    const u = unit(id);
    if (u.metaDescription !== a.was) throw new Error('the description of ' + id + ' is not the one this script replaces: ' + u.metaDescription);
    for (const k of ['title', 'metaTitle']) if (a[k]) { if (u[k] !== a[k][0]) throw new Error('the ' + k + ' of ' + id + ' is ' + u[k]); u[k] = a[k][1]; }
    for (const x of a.add) {
      const l = JSON.parse(JSON.stringify(x.lesson));
      if (x.after == null) u.lessons.push(l);
      else { const at = u.lessons.findIndex((y) => keyOf(y) === x.after); if (at < 0) throw new Error(id + ' has no lesson ' + x.after); u.lessons.splice(at + 1, 0, l); }
    }
    u.metaDescription = a.now;
  }
  // the splits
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
    if (holders.length > 1 || (!holders.length && of.subject !== 'health')) throw new Error(s.of + ' is in ' + holders.length + ' plans');
    if (holders.length) holders[0].units.splice(holders[0].units.indexOf(s.of) + 1, 0, d.id);
    splitOf.set(s.of, d);
    console.log(d.id + (holders.length ? ' joins ' + holders[0].id : ' (a health unit, in no plan)') + ' after ' + s.of);
  }
  for (const id of Object.keys(INSERT)) { const u = unit(id); if (u.lessons.length > MAX_LESSONS) throw new Error(id + ' has ' + u.lessons.length + ' lessons'); if (descCheck(id, u.metaDescription) !== u.lessons.length) throw new Error('the description of ' + id + ' counts another number than its ' + u.lessons.length + ' lessons'); }
  // preschool theme lessons
  for (const x of THEME) {
    const u = unit(x.unit); if (u.subject !== 'theme') throw new Error(x.unit + ' is no theme unit');
    const l = JSON.parse(JSON.stringify(x.lesson));
    let at;
    if (x.after === 'literacy-end') { at = u.lessons.map((y) => y.strand).lastIndexOf('literacy'); if (at < 0) throw new Error(x.unit + ' has no literacy block'); if (u.lessons.some((y) => y.point === 'K:beginning-sounds')) throw new Error(x.unit + ' has a letter already'); }
    else { at = u.lessons.findIndex((y) => keyOf(y) === x.after); if (at < 0) throw new Error(x.unit + ' has no lesson ' + x.after); if (u.lessons[at].strand !== l.strand) throw new Error(x.unit + ': ' + keyOf(l) + ' joins the ' + l.strand + ' block, but ' + x.after + ' is ' + u.lessons[at].strand); }
    u.lessons.splice(at + 1, 0, l);
  }
  { // the clothes lesson: its first page stays, the level 2 and level 3 pages follow
    const u = unit(CLOTHES.unit), l = u.lessons.find((y) => keyOf(y) === CLOTHES.id);
    if (!l || JSON.stringify(l.pages) !== JSON.stringify(CLOTHES.was) || l.titles) throw new Error('the clothes lesson is not the one this script changes');
    l.pages = CLOTHES.was.concat(CLOTHES.add); l.titles = CLOTHES.titles;
  }
  for (const u of defs.units.filter((y) => y.subject === 'theme')) {
    const strands = u.lessons.map((y) => y.strand), idx = strands.map((s) => THEME_STRANDS.indexOf(s));
    if (!idx.every((v, i) => v >= 0 && (i === 0 || v >= idx[i - 1]))) throw new Error(u.id + ': the blocks are out of order: ' + strands.join(', '));
    if (THEME_STRANDS.some((s) => strands.filter((y) => y === s).length > MAX_BLOCK)) throw new Error(u.id + ': a block with more than ' + MAX_BLOCK + ' lessons: ' + strands.join(', '));
  }
  const letters = defs.units.filter((u) => u.subject === 'theme' && u.lessons.some((y) => y.point === 'K:beginning-sounds'));
  if (letters.length < 20) throw new Error('only ' + letters.length + ' theme units have a letter of the week');
  // proof: every lesson that was there keeps its key, its definition and its order among the old lessons (a unit and
  // its split read together); the clothes lesson is the one declared change
  const addedKeys = new Set(newK3.concat(newTheme).map(keyOf));
  for (const u of defs.units) {
    if (!before.has(u.id)) continue;
    const whole = u.lessons.concat(splitOf.has(u.id) ? splitOf.get(u.id).lessons : []);
    const old = whole.filter((l) => !addedKeys.has(keyOf(l))).map((l) => (keyOf(l) === CLOTHES.id ? Object.assign({}, l, { pages: l.pages.slice(0, CLOTHES.was.length), titles: undefined }) : l));
    if (JSON.stringify(old) !== before.get(u.id)) throw new Error('a lesson of ' + u.id + ' changed');
    if (u.lessons.length !== beforeKeys.get(u.id).length || splitOf.has(u.id)) {
      const show = (x) => x.lessons.map((l, i) => (i + 1) + ' ' + keyOf(l).replace(/#p-[a-z-]+$/, '') + (addedKeys.has(keyOf(l)) ? ' (new)' : '')).join(' · ');
      console.log(u.id + ': ' + show(u) + (splitOf.has(u.id) ? '\n  + ' + splitOf.get(u.id).id + ': ' + show(splitOf.get(u.id)) : ''));
    }
  }
  console.log('plan weeks before: ' + JSON.stringify(weeksBefore) + ' (after: run apply-pacing-to-defs, then read the plans)');
  out.push([f, jsonLike(raw, defs)]);
}
{ // the check part lines: added after the last line of `instruction`, the file's own indent and line ends
  const f = 'scripts/assessments/lists/en.json', raw = read(f), j = JSON.parse(raw);
  for (const t of CHECK_TYPES) if (j.instruction[t]) throw new Error('the check part line of ' + t + ' is there already');
  const keys = Object.keys(j.instruction), last = keys[keys.length - 1];
  const nl = raw.includes('\r\n') ? '\r\n' : '\n';
  const m = new RegExp('(\\n([ \\t]*)"' + last + '": ' + JSON.stringify(j.instruction[last]).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(\\r?\\n)').exec(raw);
  if (!m) throw new Error('the last instruction line of ' + f + ' is not found');
  const lines = CHECK_TYPES.map((t) => m[2] + JSON.stringify(t) + ': ' + JSON.stringify(INSTRUCTION[t[0] === 'K' ? 'K' : 'G'])).join(',' + nl);
  const text = raw.slice(0, m.index) + m[1] + ',' + nl + lines + m[3] + raw.slice(m.index + m[0].length);
  const back = JSON.parse(text); if (Object.keys(back.instruction).length !== keys.length + CHECK_TYPES.length) throw new Error('the check part lines did not land');
  out.push([f, text]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log(newK3.length + ' K-3 lessons and ' + newTheme.length + ' theme lessons placed, the clothes lesson given 2 pages (' + SPLIT.length + ' splits, ' + Object.keys(INSERT).length + ' units with new K-3 lessons); ' + CHECK_TYPES.length + ' check part lines');

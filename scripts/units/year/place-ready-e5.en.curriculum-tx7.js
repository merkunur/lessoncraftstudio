#!/usr/bin/env node
/**
 * English E5, Texas batch TX7 (2026-12-16): two parts, one placement (lcs-stage-d/stage-f/curr-en/tx7/
 * PLACE-BRIEF-TX7.md). A type counts only once a lesson of a live unit hands it out. Every new lesson has its teacher
 * note and its hands-on routine: scripts/units/notes/en-curriculum-tx7.js (notes/apply.js merges it).
 *
 *   1. TX7: the 32 new page types K-892..902, G1-898..902, G2-885, G2-886 and G3-956..969 (Level Set yck; points by
 *      scripts/units/year/add-points-tx7.en.js) go into the units their rows name (TX7 a/ and b/ work/types-table.js).
 *      A type whose row names a second unit for a higher level (K-900, K-901, G1-902, G2-885, G2-886) gets a second
 *      lesson there (`<point>#<name>`) that hands out only those levels. One declared exception: G3-968 (say no to
 *      unhealthy eating) goes into g3-safe-kind-and-ready-to-help, right after "Say No and Walk Away", not into
 *      g3-medicine-drugs-and-saying-no: the bullying lesson G3-969 takes safe-kind past 9 lessons, its lessons 6 to 9
 *      have no check cards, and only this lesson gives the first half of the split 4 lessons and the second 3 lessons
 *      with check cards.
 *   2. TEACH.tsv: K-669 task 1 as "Letter or Word?" (K:letter-or-word) in k-how-books-and-print-work after left to
 *      right, level 1 only; K-644 level 1 as "Construction: Name a Solid Shape" (K:name-solid-shapes) in the math block
 *      of p-theme-construction. Both points hand out a type at home in another point (`sharedTypes`).
 *
 *   Each K-3 lesson is NEW, right after the lesson it builds on, else at the end of its unit. Four units pass 9
 *   lessons and are split: the lessons from a natural break to the end (old and new, in their order) form a second
 *   unit right after the first, in the same plan (health units: in no plan); each half keeps 4 or more lessons and 3
 *   or more with check cards; the first unit keeps its id and slug. Every older lesson keeps its key, its definition
 *   and its order (proved below). Weeks: apply-pacing-to-defs sets every unit's weeks again.
 *
 *   node scripts/units/year/place-ready-e5.en.curriculum-tx7.js        (refuses to run twice; checks before it writes)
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
const NOTES_FILE = 'scripts/units/notes/en-curriculum-tx7.js';
const TX7 = 'C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx7';
const L = (point, type, extra) => Object.assign({ point, types: [type] }, extra || {});
// a lesson at one end of the type's levels: `lv` the core level, no easier page (above level 1) and no harder one
const AT = (point, name, type, lv, both) => Object.assign({ point, types: [type], core: { [type]: lv } }, name ? { id: point + '#' + name } : {},
  lv > 1 ? { noEasy: [type] } : {}, both ? {} : { noHard: [type] });
const MAX_LESSONS = 9;
const MIN_LESSONS = 4;      // assemble.js: a unit holds 4 lessons or more
const MIN_CARDS = 3;        // each half of a split: 3 lessons or more with check cards
const MAX_BLOCK = 4;
const DECLARED = { 'G3-968': 'g3-safe-kind-and-ready-to-help' };   // see the header

const INSERT = {
  // ---------------------------------------------------------------- Kindergarten
  'k-short-vowels-and-cvc-words': { add: [{ after: 'K:words-one-letter-apart', lesson: L('K:spell-blend-words', 'K-892') }],
    was: 'A Kindergarten phonics unit: 7 lessons on short a and i, short o, u, and e, changing one sound to make a new word, look-alike words, and sh and ch.',
    now: 'A Kindergarten phonics unit: 8 lessons on short a and i, short o, u, and e, changing one sound, look-alike words, spelling crab and flag, and sh and ch.' },
  'k-reading-stories': { add: [{ after: 'K:retell-beginning-middle-end', lesson: L('K:problem-and-solution', 'K-893') }],
    was: 'A Kindergarten read-aloud unit: 5 lessons on characters and setting, a puppet play, retelling in order, the lesson of a story, and questions and answers.',
    now: 'A Kindergarten read-aloud unit: 6 lessons on characters and setting, a puppet play, retelling in order, problem and solution, the lesson, and questions.' },
  'k-talking-about-books': { add: [{ after: null, lesson: L('K:choose-a-book-and-read', 'K-894') }],
    was: 'A Kindergarten talk and read-aloud unit: 7 lessons on talk rules, partner talk, greetings, following steps, new words, authors, and why we read and write.',
    now: 'A Kindergarten talk and read-aloud unit: 8 lessons on talk rules, partner talk, greetings, steps, new words, authors, why we read, and choosing a book.' },
  'k-pushes-and-pulls': { add: [{ after: 'K:compare-ramps', lesson: L('K:magnets-push-and-pull', 'K-897') }],
    was: 'A Kindergarten science unit: 6 lessons on pushes and pulls, harder pushes, changing direction, building and testing ramps, and listening to what a friend found.',
    now: 'A Kindergarten science unit: 7 lessons on pushes and pulls, harder pushes, changing direction, building and testing ramps, magnets, and listening to a friend.' },
  'k-senses-and-body': { add: [{ after: 'K:five-senses', lesson: L('K:light-helps-us-see', 'K-898') }],
    was: 'A Kindergarten science unit: 5 lessons on the five senses, being a safe scientist, body parts, what a body needs to live, and living or not living.',
    now: 'A Kindergarten science unit: 6 lessons on the five senses, light that helps us see, being a safe scientist, body parts, what a body needs, and living things.' },
  'k-maps-places-getting-around': { add: [{ after: 'K:land-and-water', lesson: L('K:what-is-this-place-like', 'K-899') }],
    was: 'A Kindergarten social studies unit: 4 lessons on land and water on the globe, a neighborhood map, travel on land, water and air, and hot and cold places.',
    now: 'A Kindergarten social studies unit: 5 lessons on land and water on the globe, what a place is like, a neighborhood map, travel, and hot and cold places.' },
  'k-our-country-being-fair': { add: [{ after: 'K:fair-for-everyone', lesson: AT('K:solve-it-in-six-steps', null, 'K-900', 1) }],
    was: 'A Kindergarten social studies unit: 7 lessons on our flag, the Pledge, holidays, people who shaped Texas, Martin Luther King Jr., fairness, and a vote.',
    now: 'A Kindergarten social studies unit: 8 lessons on our flag, the Pledge, holidays, Texas leaders, Martin Luther King Jr., fairness, solving a problem, and a vote.' },
  'k-healthy-and-safe': { add: [{ after: 'K:germ-busters', lesson: AT('K:germs-spread-vaccines-help', null, 'K-901', 1) }],
    was: 'A Kindergarten health unit: 8 lessons on body care, washing hands, bug bites, everyday foods, foods that help me grow, water, sleep and play, and a habit goal.',
    now: 'A Kindergarten health unit: 9 lessons on body care, washing hands, germs and vaccines, bug bites, everyday foods, foods for growing, water, sleep, and a goal.' },
  'k-keeping-safe': { add: [{ after: 'K:keep-away-from-harmful-things', lesson: L('K:sharp-and-dangerous-things', 'K-902') }],
    was: 'A Kindergarten health unit: 7 lessons on food allergies, safety gear, safe places to play, my address, harmful things, bullying, and getting help with screens.',
    now: 'A Kindergarten health unit: 8 lessons on food allergies, safety gear, safe places to play, my address, harmful things, sharp things, bullying, and screens.' },
  'k-how-books-and-print-work': { add: [{ after: 'K:left-to-right', lesson: AT('K:letter-or-word', null, 'K-669', 1) }],
    was: 'Kindergarten print concepts: 5 lessons on the parts of a book, left to right, one written word for each spoken word, spaces, and texts on paper and screens.',
    now: 'Kindergarten print concepts: 6 lessons on the parts of a book, left to right, a letter or a word, one written word for each spoken word, spaces, and screens.' },
  // ---------------------------------------------------------------- Grade 1
  'g1-materials-and-rafts': { add: [
      { after: '1:materials-recycling', lesson: L('1:sort-by-property', 'G1-898') },
      { after: '1:rocks-soil-water-uses', lesson: L('1:puddle-to-ocean', 'G1-899') }],
    title: ['Materials and Rafts', 'Materials, Soil, and Water'],
    metaTitle: ['Grade 1 Science Lesson Plans: Materials and Rafts', 'Grade 1 Science Lesson Plans: Materials, Soil, and Water'],
    was: 'A Grade 1 science and engineering unit: 8 lessons on what things are made of, soil, rocks and water, sink or float, rafts, evidence, and heavy or light.',
    now: 'A Grade 1 science unit: 5 lessons on what things are made of, sorting objects by their properties, soil, how we use rocks and water, and puddles to oceans.' },
  'g1-plants-and-young': { add: [{ after: '1:life-cycles', lesson: L('1:life-cycles-bird-mammal-fish', 'G1-900') }],
    was: 'A Grade 1 science unit: 4 lessons on the parts of a plant, life cycles in order, young animals like their parents, and seedlings compared with the grown plant.',
    now: 'A Grade 1 science unit: 5 lessons on the parts of a plant, life cycles in order, a bird, a mammal, and a fish, young animals like their parents, and seedlings.' },
  'g1-goods-services-money': { add: [{ after: '1:prices-market', lesson: L('1:choices-when-we-buy', 'G1-901') }],
    was: 'A Grade 1 social studies unit: 6 lessons on goods and services, jobs behind a good, earning money, prices, saving for a goal, and spend, save, or give.',
    now: 'A Grade 1 social studies unit: 7 lessons on goods and services, jobs behind a good, earning money, prices, choices when we buy, saving, and spend or save.' },
  'g1-our-country-symbols-stories': { add: [{ after: '1:us-symbols', lesson: AT('1:symbols-of-texas-and-the-us', null, 'G1-902', 1, true) }],
    was: 'A Grade 1 social studies unit: 8 lessons on U.S. symbols, the pledges, anthems and mottoes, Washington, Lincoln, Sam Houston, July 4, fairness, and legends.',
    now: 'A Grade 1 social studies unit: 9 lessons on U.S. symbols, Texas symbols, the pledges, anthems, Washington, Lincoln, Sam Houston, July 4, and legends.' },
  'g1-rules-and-good-citizens': { add: [{ after: '1:class-meeting', lesson: AT('K:solve-it-in-six-steps', 'g1-solve-it-in-six-steps', 'K-900', 2) }],
    was: 'A Grade 1 social studies unit: 4 lessons on rules in different places, a class meeting with talking rules, being a good citizen, and leaders and their jobs.',
    now: 'A Grade 1 social studies unit: 5 lessons on rules in different places, a class meeting, solving a problem in six steps, good citizens, and leaders and jobs.' },
  'g1-healthy-habits-food': { add: [{ after: '1:healthy-habits', lesson: AT('K:germs-spread-vaccines-help', 'g1-germs-and-vaccines', 'K-901', 2, true) }],
    was: 'A Grade 1 health unit: 7 lessons on MyPlate food groups, a MyPlate lunch, a habit to grow, teeth and germs, biting bugs, helping a friend, and health helpers.',
    now: 'A Grade 1 health unit: 8 lessons on MyPlate food groups, a MyPlate lunch, a habit, teeth and germs, germs and vaccines, biting bugs, friends, and helpers.' },
  // ---------------------------------------------------------------- Grade 2
  'g2-properties-of-materials': { add: [{ after: '2:materials', lesson: AT('2:reduce-reuse-recycle-replant', null, 'G2-885', 1, true) }],
    was: 'A Grade 2 science unit: 8 lessons on materials, safe tests, properties, clay that floats, the best material, inventions, and natural or human-made.',
    now: 'A Grade 2 science unit: 9 lessons on materials, reduce, reuse, recycle, safe tests, properties, clay boats, the best material, inventions, and natural or made.' },
  'g2-maps-and-our-world': { add: [
      { after: '2:places-change', lesson: AT('2:people-change-the-land', null, 'G2-886', 1, true) },
      { after: '2:people-change-the-land', lesson: AT('2:reduce-reuse-recycle-replant', 'g2-conserve-and-replenish', 'G2-885', 3) }],
    was: 'A Grade 2 social studies unit: 6 lessons on cardinal directions, a map with a route, capitals and neighbors, continents, how places change, and disasters.',
    now: 'A Grade 2 social studies unit: 8 lessons on directions, a map route, capitals, continents, how places change, changing the land, resources, and disasters.' },
  'g2-our-class-and-community': { add: [{ after: '2:class-vote-tally', lesson: AT('K:solve-it-in-six-steps', 'g2-solve-it-in-six-steps', 'K-900', 3) }],
    was: 'A Grade 2 social studies unit: 8 lessons on a class agreement, a class vote, laws, levels of government, our leaders, services, teamwork, and serving others.',
    now: 'A Grade 2 social studies unit: 9 lessons on a class agreement, a vote, solving a problem, laws, levels of government, leaders, services, teamwork, and service.' },
  'g2-celebrations-landmarks-symbols': { add: [{ after: '2:symbols-of-freedom', lesson: AT('1:symbols-of-texas-and-the-us', 'g2-state-and-national-symbols', 'G1-902', 3) }],
    was: 'A Grade 2 social studies unit: 6 lessons on holidays, landmarks, the Pledge, songs, symbols of freedom, and Amelia Earhart and George Washington Carver.',
    now: 'A Grade 2 social studies unit: 7 lessons on holidays, landmarks, the Pledge, songs, symbols of freedom, state birds and flowers, and Earhart and Carver.' },
  // ---------------------------------------------------------------- Grade 3
  'g3-words-and-their-meanings': { add: [{ after: '3:context-clues', lesson: L('3:word-partners-in-a-text', 'G3-956') }],
    was: 'A Grade 3 vocabulary unit: 5 lessons on prefixes, words for people, root words in context, context clues, and choosing exact words from a word field.',
    now: 'A Grade 3 vocabulary unit: 6 lessons on prefixes, words for people, root words in context, context clues, synonyms, homographs and idioms, and word fields.' },
  'g3-discussing-stories-and-reading-aloud': { add: [{ after: '3:connections-self-text-world', lesson: L('3:read-mark-and-fix', 'G3-957') }],
    was: 'A Grade 3 reading and discussion unit: 6 lessons on story talk, connections, choosing a chapter book, a reading log, reading aloud, and discussion rules.',
    now: 'A Grade 3 reading and discussion unit: 7 lessons on story talk, connections, fixing what I miss, a reading log, reading aloud, and discussion rules.' },
  'g3-point-of-view-and-comparing-texts': { add: [
      { after: '3:chapters-scenes-stanzas', lesson: L('3:rhyme-scheme-and-sound-devices', 'G3-958') },
      { after: '3:point-of-view', lesson: L('3:first-or-third-person', 'G3-960') },
      { after: '3:literal-nonliteral', lesson: L('3:authors-tools', 'G3-959') }],
    title: ['Point of View and Comparing Texts', 'Poems, Stanzas, and Point of View'],
    metaTitle: ['Point of View and Comparing Texts: Grade 3 Reading', 'Poems, Stanzas, and Point of View: Grade 3 Reading'],
    was: 'A Grade 3 reading unit: 8 lessons on chapters and stanzas, point of view, audience and purpose, nonliteral language, voice and hyperbole, and comparing texts.',
    now: 'A Grade 3 reading unit: 4 lessons on chapters, scenes, and stanzas, rhyme scheme and sound devices, point of view, and first or third person in a story.' },
  'g3-narrative-writing': { add: [{ after: null, lesson: L('3:write-poems-with-craft', 'G3-961') }],
    was: 'A Grade 3 narrative writing unit: plan a story, write dialogue, show feelings, order events with time words, revise tired words, and write an ending.',
    now: 'A Grade 3 narrative and poetry writing unit: 7 lessons on planning a story, dialogue, time words, words for effect, recording a story, endings, and a poem.' },
  'g3-sentences-and-conventions': { add: [{ after: '3:possessive-nouns', lesson: L('3:pronoun-cases', 'G3-962') }],
    was: 'A Grade 3 grammar unit: 7 lessons on joining words, kinds of sentences, -er and -est, prepositional phrases, possessives, homophones, and answers in cursive.',
    now: 'A Grade 3 grammar unit: 8 lessons on joining words, kinds of sentences, -er and -est, prepositional phrases, possessives, pronouns, homophones, and cursive.' },
  'g3-surviving-in-a-changing-world': { add: [
      { after: '3:survive-well-or-not', lesson: L('3:drought-and-flood', 'G3-963') },
      { after: '3:fossils', lesson: L('3:texas-fossils', 'G3-964') }],
    was: 'A Grade 3 science unit: 7 lessons on groups, camouflage, surviving in a habitat, migration and dormancy, fossils, a changing habitat, and food chains.',
    now: 'A Grade 3 science unit: 9 lessons on groups, camouflage, survival, drought and flood, migration, fossils, Texas fossils, habitat change, and food chains.' },
  'g3-maps-world-and-state': { add: [
      { after: '3:where-people-live', lesson: L('3:people-goods-ideas-move', 'G3-967') },
      { after: '3:living-with-the-land', lesson: L('3:adapt-or-modify', 'G3-965') },
      { after: '3:adapt-or-modify', lesson: AT('2:people-change-the-land', 'g3-people-change-the-land', 'G2-886', 3) }],
    was: 'A Grade 3 social studies unit: 9 lessons on continents and oceans, map scale, grid maps, where people live, meeting needs, resources, land, climate, and photos.',
    now: 'A Grade 3 social studies unit: 5 lessons on continents and oceans, map scale, grid maps, where people live, and how people, goods, and ideas move.' },
  'g3-community-builders-and-heritage': { add: [{ after: '3:community-builders', lesson: L('3:why-communities-formed', 'G3-966') }],
    was: 'A Grade 3 social studies unit: 6 lessons on community builders, breakthroughs, economic resources, causes and effects, celebrations, and writers and artists.',
    now: 'A Grade 3 social studies unit: 7 lessons on community builders, why communities formed, breakthroughs, resources, causes and effects, celebrations, and artists.' },
  'g3-safe-kind-and-ready-to-help': { add: [
      { after: '3:say-no-walk-away', lesson: L('3:say-no-to-unhealthy-eating', 'G3-968') },
      { after: null, lesson: L('3:respond-to-bullying', 'G3-969') }],
    title: ['Safe, Kind and Ready to Help', 'Feelings, Conflicts, and Saying No'],
    metaTitle: ['Grade 3 Health Lesson Plans: Safe, Kind and Ready to Help', 'Grade 3 Health Lesson Plans: Feelings, Conflicts, Saying No'],
    was: 'A Grade 3 health unit: 9 lessons on feelings, conflicts, saying no, a fire escape plan, trusted adults, listening, asking for help, boundaries, and kind words.',
    now: 'A Grade 3 health unit: 4 lessons on big feelings, solving a conflict, saying no and walking away, and saying no to unhealthy eating with a reason.' },
};

// ---- a split: the lessons `from` (a key) to the end of `of`, after the inserts, form a new unit right after it in
//      defs.units and in its plan (a health unit sits in no plan)
const SPLIT = [
  { of: 'g1-materials-and-rafts', from: '1:sink-float', def: { id: 'g1-sink-float-and-rafts', slug: 'sink-or-float-and-rafts-grade-1-science-unit', title: 'Sink or Float and Rafts',
    metaTitle: 'Grade 1 Science Lesson Plans: Sink or Float and Rafts',
    metaDescription: 'A Grade 1 science and engineering unit: 5 lessons on sink or float, designing a raft, testing two rafts, evidence about materials, and heavy or light.' } },
  { of: 'g3-point-of-view-and-comparing-texts', from: '3:audience-purpose-message', def: { id: 'g3-authors-craft-and-comparing-texts', slug: 'authors-craft-and-comparing-texts-grade-3-reading-unit', title: 'Author\'s Craft and Comparing Texts',
    metaTitle: 'Author\'s Craft and Comparing Texts: Grade 3 Reading',
    metaDescription: 'A Grade 3 reading unit: 7 lessons on audience and purpose, nonliteral language, an author\'s tools, voice and hyperbole, and comparing texts and pictures.' } },
  { of: 'g3-maps-world-and-state', from: '3:communities-meet-needs', def: { id: 'g3-land-resources-and-ways-of-life', slug: 'land-resources-and-ways-of-life-grade-3-social-studies-unit', title: 'Land, Resources, and Ways of Life',
    metaTitle: 'Land, Resources, and Ways of Life: Grade 3 Social Studies',
    metaDescription: 'A Grade 3 social studies unit: 7 lessons on meeting needs, towns near resources, adapting to or changing the land, why climates differ, and maps and photos.' } },
  { of: 'g3-safe-kind-and-ready-to-help', from: '3:fire-escape-plan', def: { id: 'g3-ready-to-help-and-stop-bullying', slug: 'ready-to-help-and-stop-bullying-grade-3-health-unit', title: 'Ready to Help and Standing Up to Bullying',
    metaTitle: 'Grade 3 Health Lesson Plans: Ready to Help, Stop Bullying',
    metaDescription: 'A Grade 3 health unit: 7 lessons on a fire escape plan, who can help, active listening, asking and offering help, boundaries, kind words online, and bullying.' } },
];
const PLANS = ['plan-k-literacy', 'plan-k-science', 'plan-k-social', 'plan-p-theme', 'plan-1-science', 'plan-1-social', 'plan-2-science', 'plan-2-social', 'plan-3-literacy', 'plan-3-science', 'plan-3-social'];
// ---- preschool theme weeks: a new lesson at the end of its block (`after`), exact pages, id <point>#p-<theme>
const T = (unit, strand, point, pages, after, titles) => ({ unit, after, lesson: Object.assign({ strand, point, id: point + '#' + unit.replace(/^p-theme-/, 'p-'), pages }, titles ? { titles } : {}) });
const THEME = [
  T('p-theme-zoo', 'literacy', 'K:my-new-words', ['picture-vocabulary-easy-k895-4', 'picture-vocabulary-k895'], 'K:count-syllables#p-zoo',
    { 'picture-vocabulary-easy-k895-4': 'My New Words: Circle the Picture', 'picture-vocabulary-k895': 'My New Words: Tell a Sentence' }),
  T('p-theme-bugs', 'science', 'K:scientist-tools', ['science-match-easy-k896-6', 'science-match-k896'], 'K:animal-groups-homes#p-bugs',
    { 'science-match-easy-k896-6': 'Scientist Tools: Which Tool Helps?', 'science-match-k896': 'Scientist Tools: Look Closer and Weigh' }),
  T('p-theme-construction', 'math', 'K:name-solid-shapes', ['geometry-easy-k644-7'], 'K:draw-shapes#p-construction',
    { 'geometry-easy-k644-7': 'Construction: Name a Solid Shape' }),
];
const THEME_STRANDS = ['literacy', 'math', 'science', 'motor'];
// the check part lines (gate T20): each TX7 type with check cards (K-894, the reading record, has none)
const CHECK_TYPES = ['K-892', 'K-893', 'K-895', 'K-896', 'K-897', 'K-898', 'K-899', 'K-900', 'K-901', 'K-902', 'G1-898', 'G1-899', 'G1-900', 'G1-901', 'G1-902',
  'G2-885', 'G2-886', 'G3-956', 'G3-957', 'G3-958', 'G3-959', 'G3-960', 'G3-961', 'G3-962', 'G3-963', 'G3-964', 'G3-965', 'G3-966', 'G3-967', 'G3-968', 'G3-969'];
const INSTRUCTION = { K: 'Listen as your teacher reads each question and its answers. Circle the right answer.', G: 'Read each question and its answers. Circle the right answer.' };

// ---- everything is read and checked first
const notes = require(file(NOTES_FILE)).points;
const keyOf = (l) => l.id || l.point;
const newK3 = Object.values(INSERT).flatMap((a) => a.add.map((x) => x.lesson));
const newTheme = THEME.map((x) => x.lesson);
const TYPES = require(TX7 + '/a/work/types-table.js').concat(require(TX7 + '/b/work/types-table.js'));
{ // every TX7 type is handed out once in the first unit its row names (DECLARED: the one exception), and again only in
  // the further units the row names for its higher levels
  const first = new Map(), more = new Map();
  for (const [id, a] of Object.entries(INSERT)) for (const x of a.add) {
    const t = x.lesson.types[0]; if (!TYPES.some((r) => r.id === t)) continue;
    if (x.lesson.id) { if (!more.has(t)) more.set(t, []); more.get(t).push(id); }
    else { if (first.has(t)) throw new Error(t + ' placed twice'); first.set(t, id); }
  }
  for (const x of THEME) { const t = { 'K:my-new-words': 'K-895', 'K:scientist-tools': 'K-896' }[x.lesson.point]; if (t) first.set(t, x.unit); }
  if (first.size !== TYPES.length) throw new Error(first.size + ' TX7 types placed; the tables have ' + TYPES.length);
  for (const t of TYPES) {
    const units = t.unit.split(/\s*;\s*/).map((s) => s.replace(/\s*\(.*\)$/, ''));
    if (first.get(t.id) !== (DECLARED[t.id] || units[0])) throw new Error(t.id + ' is placed in ' + first.get(t.id) + ', its row names ' + units[0]);
    if (JSON.stringify(more.get(t.id) || []) !== JSON.stringify(units.slice(1))) throw new Error(t.id + ': further lessons in ' + (more.get(t.id) || []).join(', ') + ', its row names ' + units.slice(1).join(', '));
  }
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
  if (theme && (!n.week || n.week.length !== 5 || !n.check || n.check.length > 90 || n.week.some((s) => s.length > 110))) throw new Error(k + ': a theme lesson needs its week (5 lines of 110 or fewer) and its check (90 or fewer)');
}
if (Object.keys(notes).length !== newK3.length + newTheme.length) throw new Error(NOTES_FILE + ' holds ' + Object.keys(notes).length + ' notes for ' + (newK3.length + newTheme.length) + ' lessons');
const descCheck = (where, d) => { if (d.length < 120 || d.length > 160) throw new Error('description of ' + where + ': ' + d.length + ' characters'); const m = /: (\d+) lessons/.exec(d); if (!m) throw new Error('the description of ' + where + ' counts no lessons'); return Number(m[1]); };
for (const [id, a] of Object.entries(INSERT)) descCheck(id, a.now);
for (const s of SPLIT) { if (s.def.metaTitle.length > 60) throw new Error('meta title of ' + s.def.id + ': ' + s.def.metaTitle.length); descCheck(s.def.id, s.def.metaDescription); }
for (const [id, a] of Object.entries(INSERT)) if (a.metaTitle && a.metaTitle[1].length > 60) throw new Error('meta title of ' + id + ': ' + a.metaTitle[1].length);
const allPts = new Map(JSON.parse(read('frontend/content/teaching-graph/points.json')).points.map((p) => [p.id, p]));
const typesOf = (p) => (p.types || []).concat(p.sharedTypes || []);
const assets = JSON.parse(read('frontend/content/teaching-graph/assets/en.json'));
for (const l of newK3) {
  const p = allPts.get(l.point); if (!p) throw new Error('no teaching point ' + l.point);
  for (const t of l.types) {
    if (!typesOf(p).includes(t)) throw new Error(t + ' is not a type of ' + l.point);
    const a = assets.types[t], lv = (l.core || {})[t] || 2, pp = (a && a.p) || [];
    if (!pp[lv - 1]) throw new Error(t + ' has no English page at level ' + lv);
  }
}
// theme pages: published English pages of a type of the lesson's point, handed out by no theme lesson yet
const published = new Set(read('out/teaching-graph/decks.tsv').split(/\r?\n/).filter((r) => r.startsWith('en\t')).map((r) => r.split('\t')[1]));
const typeOfPage = (slug) => { const m = /-(k|g\d)(\d{3})(?:-\d+)?(?:-[a-z])?$/.exec(slug); return m && (m[1] === 'k' ? 'K' : 'G' + m[1][1]) + '-' + m[2]; };
for (const l of newTheme) for (const s of l.pages) {
  if (!published.has(s)) throw new Error(s + ' is not a published English page');
  const p = allPts.get(l.point); if (!p || !typesOf(p).includes(typeOfPage(s))) throw new Error(s + ' is not a page of ' + l.point);
}
{
  const cards = read('scripts/worksheet-gen/types/_shared/en-check-items-tx7a.js') + read('scripts/worksheet-gen/types/_shared/en-check-items-tx7b.js');
  for (const t of CHECK_TYPES) if (!cards.includes("'" + t + "'")) throw new Error(t + ' has no check cards');
  if (cards.includes("'K-894'")) throw new Error('K-894 has check cards: add its part line');
}
const out = [];
{
  const f = 'frontend/content/units/defs/en.json', raw = read(f), defs = JSON.parse(raw);
  const unit = (id) => { const u = defs.units.find((x) => x.id === id); if (!u) throw new Error('no unit ' + id); return u; };
  const taught = new Set(defs.units.flatMap((u) => u.lessons.map(keyOf)));
  for (const l of newK3.concat(newTheme)) if (taught.has(keyOf(l))) throw new Error(keyOf(l) + ' is taught already: this script ran before');
  const themeUsed = new Map(defs.units.filter((u) => u.subject === 'theme').flatMap((u) => u.lessons.flatMap((l) => (l.pages || []).map((s) => [s, u.id]))));
  for (const l of newTheme) for (const s of l.pages) if (themeUsed.has(s)) throw new Error(s + ' is handed out by ' + themeUsed.get(s));
  const plan = (id) => { const p = (defs.plans || []).find((x) => x.id === id); if (!p) throw new Error('no plan ' + id); return p; };
  const planWeeks = () => Object.fromEntries(PLANS.map((id) => [id, plan(id).units.reduce((s, u) => s + (unit(u).weeks || 0), 0)]));
  const weeksBefore = planWeeks();
  for (const id of Object.keys(INSERT)) { const u = unit(id); if (u.subject !== 'health' && !PLANS.some((p) => plan(p).units.includes(id))) throw new Error(id + ' is in none of the year plans named here'); }
  const before = new Map(defs.units.map((u) => [u.id, JSON.stringify(u.lessons)]));
  const beforeKeys = new Map(defs.units.map((u) => [u.id, u.lessons.map(keyOf)]));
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
  // lessons that print no check cards: the older ones checks.en.json lists as not covered (lesson numbers before this
  // placement), and K-894 (the reading record); every other new lesson has cards
  const NO_CARDS = new Set(['K:choose-a-book-and-read']);
  for (const c of JSON.parse(read('frontend/content/assessments/checks.en.json')).checks) for (const n of c.notCovered || []) NO_CARDS.add((beforeKeys.get(c.unit) || [])[n - 1]);
  const cardLessons = (lessons) => lessons.filter((l) => !NO_CARDS.has(keyOf(l))).length;
  for (const s of SPLIT) {
    const of = unit(s.of);
    if (of.lessons.length <= MAX_LESSONS) throw new Error(s.of + ' needs no split');
    if (defs.units.some((x) => x.id === s.def.id || x.slug === s.def.slug)) throw new Error('the unit ' + s.def.id + ' exists already');
    const at = of.lessons.findIndex((l) => keyOf(l) === s.from); if (at < MIN_LESSONS) throw new Error(s.of + ' has no lesson ' + s.from + ' to split at, or keeps fewer than ' + MIN_LESSONS);
    const d = { id: s.def.id, slug: s.def.slug, status: of.status, grade: of.grade, subject: of.subject, title: s.def.title, metaTitle: s.def.metaTitle, metaDescription: s.def.metaDescription, weeks: of.weeks, lessons: of.lessons.splice(at) };
    if (d.lessons.length < MIN_LESSONS) throw new Error(d.id + ' has ' + d.lessons.length + ' lessons');
    for (const x of [of, d]) if (cardLessons(x.lessons) < MIN_CARDS) throw new Error(x.id + ' keeps ' + cardLessons(x.lessons) + ' lessons with check cards');
    if (descCheck(d.id, d.metaDescription) !== d.lessons.length) throw new Error('the description of ' + d.id + ' counts another number than its ' + d.lessons.length + ' lessons');
    defs.units.splice(defs.units.indexOf(of) + 1, 0, d);
    const holders = (defs.plans || []).filter((p) => (p.units || []).includes(s.of));
    if (holders.length > 1 || (!holders.length && of.subject !== 'health')) throw new Error(s.of + ' is in ' + holders.length + ' plans');
    if (holders.length) holders[0].units.splice(holders[0].units.indexOf(s.of) + 1, 0, d.id);
    splitOf.set(s.of, d);
    console.log(d.id + (holders.length ? ' joins ' + holders[0].id : ' (a health unit, in no plan)') + ' after ' + s.of);
  }
  for (const id of Object.keys(INSERT)) { const u = unit(id); if (u.lessons.length > MAX_LESSONS) throw new Error(id + ' has ' + u.lessons.length + ' lessons'); if (descCheck(id, u.metaDescription) !== u.lessons.length) throw new Error('the description of ' + id + ' counts another number than its ' + u.lessons.length + ' lessons'); }
  // preschool theme lessons: at the end of their block
  for (const x of THEME) {
    const u = unit(x.unit); if (u.subject !== 'theme') throw new Error(x.unit + ' is no theme unit');
    const l = JSON.parse(JSON.stringify(x.lesson));
    const at = u.lessons.findIndex((y) => keyOf(y) === x.after); if (at < 0) throw new Error(x.unit + ' has no lesson ' + x.after);
    if (u.lessons[at].strand !== l.strand) throw new Error(x.unit + ': ' + keyOf(l) + ' joins the ' + l.strand + ' block, but ' + x.after + ' is ' + u.lessons[at].strand);
    u.lessons.splice(at + 1, 0, l);
  }
  for (const u of defs.units.filter((y) => y.subject === 'theme')) {
    const strands = u.lessons.map((y) => y.strand), idx = strands.map((s) => THEME_STRANDS.indexOf(s));
    if (!idx.every((v, i) => v >= 0 && (i === 0 || v >= idx[i - 1]))) throw new Error(u.id + ': the blocks are out of order: ' + strands.join(', '));
    for (const s of THEME_STRANDS) { const n = strands.filter((y) => y === s).length; if (n > MAX_BLOCK) throw new Error(u.id + ': the ' + s + ' block has ' + n + ' lessons'); }
  }
  // proof: every lesson that was there keeps its key, its definition and its order among the old lessons (a unit and
  // its split read together)
  const addedKeys = new Set(newK3.concat(newTheme).map(keyOf));
  for (const u of defs.units) {
    if (!before.has(u.id)) continue;
    const whole = u.lessons.concat(splitOf.has(u.id) ? splitOf.get(u.id).lessons : []);
    const old = whole.filter((l) => !addedKeys.has(keyOf(l)));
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
console.log(newK3.length + ' K-3 lessons and ' + newTheme.length + ' theme lessons placed (' + SPLIT.length + ' splits, ' + Object.keys(INSERT).length + ' units with new K-3 lessons); ' + CHECK_TYPES.length + ' check part lines');

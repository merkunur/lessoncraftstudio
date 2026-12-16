#!/usr/bin/env node
/**
 * English Texas batch TX6 (2026-12-16): the teaching points of the 22 new English pre-K page types K-870 to K-891
 * (lcs-stage-d/stage-f/curr-en/tx6: LINES-TX6.md, the 2022 Texas Prekindergarten Guidelines (PK4) outcomes no pre-K
 * lesson taught yet, and the U.S. and Texas flags PK4.VII.D.1; the pages are Level Set ycj, noindex). They are K points
 * that the preschool theme weeks use, as the existing p-theme lessons do. One point per new type, except where an
 * existing point teaches the same skill and had no English page yet:
 *   K-882 → K:write-my-name    (write one's name, find its letters, know it from a friend's: PK4.IV.C.1, IV.C.2)
 *   K-887 → K:me-and-a-friend  (what one shares with a friend and what is different: PK4.VII.A.1)
 * Not joined: K-885 (which holds more, order three) and K:compare-capacity, whose skill also counts the cups that fill
 * a jar; K-875 (one or more, yesterday, her or his said aloud) and K:singular-plural (written plural nouns); K-878
 * (blend and segment sounds, no letters) and K:segment-phonemes (sound boxes with digraphs).
 *
 *   As in batch T4, a preschool point's school row says why there is no K-12 counterpart (curricula/en/
 *   crosswalk-overrides.json, `none`); its Head Start ELOF rows are written by hand into curricula/en/
 *   crosswalk-preschool-authored.json, judged against each goal's indicators "By 60 Months". Where the ELOF names no
 *   goal (sharing and celebrating work, the times of the day, the two flags) the point carries no ELOF row. Each point
 *   gets `teaches` rows to its PK4 outcomes in curricula/en-tx/crosswalk-authored.json (a joined point gains them
 *   beside its Kindergarten rows); every other curriculum is marked "not yet read" for the new points (English-only
 *   pages). The teaching order (order.json): each new point right after the point it builds on, in the order of its
 *   subject; the social-emotional points stay out of it, as the earlier ones do (order.json lists no sel subject).
 *   K-891 is a Texas-only page; its point is taught to every English class (its note says how a class outside Texas
 *   uses it), as the Texas-only lessons of batch TX2 are.
 *
 *   node scripts/units/year/add-points-tx6.en.js        (refuses to run twice)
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
const REVIEW = 'curr-en TX6 2026-12-16';
const SEL = 'Social-Emotional Learning', SL = 'Speaking and Listening', LANG = 'Language', PA = 'Phonological Awareness',
  WR = 'Writing', CC = 'Counting & Cardinality', MD = 'Measurement & Data', TIME = 'Measurement & Data (time)',
  SS = 'Social Studies', SAFE = 'Social Studies / Safety', SCI = 'Science';
const TYPES = require('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx6/work/types-table.js');
const linesOf = (t) => TYPES.find((x) => x.id === t).line.split(/,\s*/);
// P(point, type, strand, ELOF goals, skill, why, after, none): `after` = the point it builds on in the teaching order
// of its subject (null: a subject order.json does not list); `none` = why no K-12 standard is its counterpart.
const P = (tp, type, strand, elof, skill, why, after, none) => ({ tp, grade: 'K', type, strand, elof, skill, why, after, none });
const POINTS = [
  P('K:keep-trying', 'K-870', SEL, ['P-ATL 7'], 'Keep trying when a task is hard: say "Not yet" or "I can try another way," try again or ask for help, and tell about a hard thing one kept at',
    'Listening to the four-picture story of a tower that falls, circling "Not yet." and "I can try another way." over "I give up." and drawing a hard thing one kept at shows initiative in trying again and perseverance with a challenge (Texas PreK PK4.I.A.4; ELOF P-ATL 7, persists in tasks).', null,
    'Keeping at a hard task is a goal of the Head Start ELOF (P-ATL 7); no Kindergarten standard of the Common Core or the national health standards names it.'),
  P('K:put-materials-back', 'K-871', SEL, ['P-ATL 3'], 'Take care of classroom materials: put each thing back where it lives (paint brushes, glue, books, blocks, crayons) at clean-up time, and carry scissors safely, walking with the points down',
    'Drawing a line from paint brushes, glue, books and blocks to the bin each one lives in, and circling the child who walks with the scissors points down, takes care of and manages classroom materials (Texas PreK PK4.I.B.1.b; ELOF P-ATL 3).', null,
    'Caring for classroom materials is a goal of the Head Start ELOF (P-ATL 3); no Kindergarten standard of the Common Core or the national health standards names it.'),
  P('K:feelings-and-what-helps', 'K-872', SEL, ['P-SE 6', 'P-SE 8'], 'Tell how two children feel about the same moment (one happy, one scared) and why, and choose what helps with a big feeling (tell a grown-up, hold a hand, take a big breath) over what hurts',
    'Circling happy for Sam and scared for Mia when a big dog runs up, and "tell a grown-up" over throwing the toys when sad, connects emotions with behaviors and shows that others can feel differently about the same thing (Texas PreK PK4.I.B.2.a and PK4.I.D.1; ELOF P-SE 6 and P-SE 8).', null,
    'Seeing that others feel differently and choosing what helps with a feeling are goals of the Head Start ELOF (P-SE 6, P-SE 8); the national health standards name them from Kindergarten on only as health behaviors.'),
  P('K:solve-a-toy-problem', 'K-873', SEL, ['P-SE 5'], 'When two friends want one toy, choose a fair way (take turns, use a sand timer, ask a grown-up for help) over grabbing it or yelling "Mine!", and act it out with a partner',
    'Circling the sand timer over grabbing the toy and "ask a grown-up" over yelling "Mine!", then acting out a fair way with a partner, starts problem-solving strategies in a conflict and seeks adult support when needed (Texas PreK PK4.I.C.5; ELOF P-SE 5).', null,
    'Solving a conflict with another child is a goal of the Head Start ELOF (P-SE 5); no Kindergarten standard of the Common Core or C3 names it.'),
  P('K:voice-that-fits', 'K-874', SL, ['P-LC 4'], 'Choose the voice that fits the place and the listener (a whisper by a sleeping baby or in the library, an inside voice in class, an outside voice on the playground), and greet a friend and the principal in different words',
    'Circling a whisper for a sleeping baby, an outside voice for cheering at a soccer game and an inside voice with the teacher, then "Hi, Sam! Want to play?" for a friend and "Good morning, Mr. Diaz." for the principal, matches language to social contexts (Texas PreK PK4.II.B.4; ELOF P-LC 4).', 'K:talk-rules',
    'Matching one\'s voice and words to the place and the listener is a goal of the Head Start ELOF (P-LC 4); the Common Core names no Kindergarten standard for it (SL.K.6 asks to speak audibly).'),
  P('K:say-it-right', 'K-875', LANG, ['P-LC 5'], 'Say the right word forms aloud: one and more than one (dog, dogs; mouse, mice; foot, feet), what happened yesterday (jumps, jumped), her or his, and he or they',
    'Circling one mouse or more mice as the teacher says it, finishing "Today she bakes. Yesterday she ..." with "baked", and circling the girl for "her car" and two children for "They jump" uses regular and irregular plurals, the regular past tense, pronouns and subject-verb agreement (Texas PreK PK4.II.E.2; ELOF P-LC 5).', 'K:singular-plural',
    'Saying plurals, the past tense and pronouns aloud is a goal of the Head Start ELOF (P-LC 5); the Common Core takes up written plural nouns in Kindergarten (L.K.1.c, taught by K:singular-plural).'),
  P('K:same-or-different-words', 'K-876', PA, ['P-LIT 1'], 'Hear whether two spoken words are the same or different (hen, hen; van, fan), and circle the picture of the word heard when two words differ in one sound (hat or bat, coat or goat)',
    'Circling "the same" for hen ... hen and "different" for van ... fan with the teacher\'s mouth hidden, then the goat and not the coat when the teacher says one word, distinguishes differences between similar-sounding words (Texas PreK PK4.III.B.2; ELOF P-LIT 1).', 'K:rhyme',
    'Hearing that two words differ in one sound is a goal of the Head Start ELOF (P-LIT 1); the Common Core names no Kindergarten standard for it (RF.K.2 works with the sounds of one word).'),
  P('K:two-words-make-one', 'K-877', PA, ['P-LIT 1'], 'Put two spoken words together into a compound word with pictures and gestures (rain + coat, raincoat; sun + flower, sunflower) and circle its picture',
    'Hearing "rain ... coat", bringing two fists together for "raincoat" and circling its picture among three uses two familiar base words to form a compound word with pictorial and gestural support (Texas PreK PK4.III.B.3; ELOF P-LIT 1).', 'K:syllable-blend-take-away-swap',
    'Forming a compound word from two spoken words is a goal of the Head Start ELOF (P-LIT 1); the Common Core names no Kindergarten standard for compound words (L.2.4.d reads them in grade 2).'),
  P('K:push-the-sounds', 'K-878', PA, ['P-LIT 1'], 'Blend the sounds the teacher says into a word (/s/ /u/ /n/, sun), and say a picture word slowly, pushing a counter or coloring one box for each sound (shoe: 2, kite: 3), with no letters',
    'Circling the sun after hearing /s/ ... /u/ ... /n/ and the key after /k/ ... /ee/, then coloring two boxes for shoe and three for kite, blends and segments one-syllable words by phonemes with visual and gestural support (Texas PreK PK4.III.B.9; ELOF P-LIT 1).', 'K:onset-rime-blend',
    'Blending and segmenting sounds with counters and no letters is a goal of the Head Start ELOF (P-LIT 1); the Kindergarten standards RF.K.2.b to RF.K.2.d are taught by the Kindergarten sound points.'),
  P('K:write-for-a-reason', 'K-879', WR, ['P-LIT 6', 'P-LIT 2'], 'Write with marks or letters for a reason (a card, a sign, a list, a label), starting at the green dot and going left to right, end with a period or a question mark, and tell what it says',
    'Making a card for a friend and a sign for the bakery with marks or letters from the green start dot, circling one\'s end mark and telling the teacher what it says records language with marks or letters, draws and writes for many purposes, writes left to right and top to bottom and tries punctuation (Texas PreK PK4.IV.A.1, PK4.IV.A.2, PK4.IV.C.4 and PK4.IV.C.5; ELOF P-LIT 6 and P-LIT 2).', 'K:left-to-right',
    'Writing with marks or letters for many purposes is a goal of the Head Start ELOF (P-LIT 6, P-LIT 2); the Kindergarten writing standards (W.K.1 to W.K.3) ask for a whole opinion, fact or story text.'),
  P('K:class-thank-you-note', 'K-880', WR, ['P-LIT 6'], 'Help the class write a thank-you note: give an idea by drawing or saying it, then help make the note better (add a word, take one out, change the order, fix a capital letter)',
    'Drawing one\'s idea for the class note to the cafeteria cook, then circling what the class did to make the note to the school nurse better (added a word, took one out, changed the order, fixed a capital) and the name that starts with a capital, contributes ideas to a shared draft and suggests revisions and edits (Texas PreK PK4.IV.B.1 and PK4.IV.B.2; ELOF P-LIT 6).', 'K:authors-chair-add-detail',
    'Shared writing with the class is a goal of the Head Start ELOF (P-LIT 6); the Common Core\'s W.K.5 (add details with guidance) is taught by K:authors-chair-add-detail.'),
  P('K:share-and-celebrate', 'K-881', WR, [], 'Share one\'s own page from the author\'s chair, look at a friend\'s or an artist\'s work, and say what one likes in it and why ("I like ___ because ___.")',
    'Sitting in the author\'s chair to share one\'s page, circling what one likes in a friend\'s work (the colors, the shapes, the story) and saying "I like ___ because ___." shares and celebrates written products and shows appreciation for the creative work of others (Texas PreK PK4.IV.B.3 and PK4.VIII.A.3).', 'K:authors-chair-add-detail',
    'The Head Start ELOF names no goal for sharing written work or for appreciating the art of others (it has no creative arts domain); the Common Core names no Kindergarten standard for it.'),
  P('K:label-first-sounds', 'K-883', WR, ['P-LIT 3', 'P-LIT 6'], 'Say a picture word, hear its first sound and write that letter as a label (M for moon), then also the last sound (moon: M ... N), and label one\'s own drawing',
    'Writing A under the astronaut, M under the moon, R under the rocket and S under the sun from the class letter bank, then the first and the last letter of a word, begins to write familiar words with letter-sound correspondences, using the letters of the first and last sounds (Texas PreK PK4.IV.C.3; ELOF P-LIT 3 and P-LIT 6).', 'K:beginning-sounds',
    'Labeling a picture with the letter of its first sound is a goal of the Head Start ELOF (P-LIT 3, P-LIT 6); the Kindergarten standard W.K.2 asks for a whole fact text.'),
  P('K:count-to-30', 'K-884', CC, ['P-MATH 1'], 'Count aloud from 1 to 30 with the class, touching one circle for each number, and count on from a number other than 1 (from 11, from 15)',
    'Counting the path of circles aloud to 20 and then to 30 with the teacher, touching each one and coloring 10, 20 and 30, rote counts from 1 to 30 (Texas PreK PK4.V.A.1; ELOF P-MATH 1).', 'K:patterns',
    'Counting to 30 is a goal of the Head Start ELOF (P-MATH 1); the Kindergarten standard K.CC.A.1 (count to 100) is taught by the Kindergarten counting points.'),
  P('K:which-holds-more', 'K-885', MD, ['P-MATH 8'], 'Tell which of two containers holds more (a swimming pool or a cup, a bucket or a bowl) after pouring sand and water, and order three from the one that holds the least to the one that holds the most',
    'Pouring water from a cup into a bucket at the water table, then circling the swimming pool over the cup and the bucket over the bowl, recognizes and compares capacity by how much space is inside an object (Texas PreK PK4.V.D.2; ELOF P-MATH 8).', 'K:measurable-attributes',
    'Comparing what containers hold by pouring is a goal of the Head Start ELOF (P-MATH 8); the Kindergarten standard K.MD.A.2 is taught by K:compare-capacity, which also counts the cups that fill a jar.'),
  P('K:my-day', 'K-886', TIME, [], 'Tell when in the day one does things (breakfast in the morning, the park after school in the afternoon, bed at night), what comes before and after lunch, and one\'s birthday month',
    'Circling morning for eating breakfast, afternoon for the park after school and night for looking at the moon, then what comes before lunch and one\'s own birthday month, uses language for the passing of time within a day and connects one\'s life to events, time and routines (Texas PreK PK4.V.D.4 and PK4.VII.A.3).', 'K:days-of-week',
    'The Head Start ELOF names no goal for the times of the day; the Common Core takes up time in grade 1 (1.MD.B.3, time in hours).'),
  P('K:pretend-bakery', 'K-888', SS, ['P-ATL 13'], 'Play store in the class bakery: take a role (baker, shopper, cashier), choose, pay one play coin for each dot, and tell a need (milk) from a want (a cookie)',
    'Circling one\'s role, coloring one coin for each dot of the cupcake and the bread and circling milk as the need over a cookie, while acting out a trip to the bakery, shows what it means to be a consumer and recreates an experience through dramatic play (Texas PreK PK4.VII.B.2 and PK4.VIII.C.1; ELOF P-ATL 13, imagination in play).', 'K:how-needs-and-wants-are-met',
    'Pretend play is a goal of the Head Start ELOF (P-ATL 13); C3 names buying and choosing in grades K-2 (D2.Eco.1.K-2) as a choice, not as play.'),
  P('K:digital-tools-safely', 'K-889', SAFE, ['P-PMP 6'], 'Name digital tools and what they help us do (headphones: listen to a story; a computer: type letters; a camera; a tablet), follow the tablet steps (ask a grown-up, open only what the teacher opens, tap and drag, close), and tell a grown-up when something scary pops up',
    'Drawing a line from headphones to "listen to a story" and from the computer to "type letters", coloring a star for each tablet step and circling "tell a grown-up" when something scary pops up, then opening the class sheet on a tablet with the teacher, opens and moves through a learning app, uses and names digital tools and practices safe behavior with them (Texas PreK PK4.X.A.1, PK4.X.A.2 and PK4.X.A.5; ELOF P-PMP 6, personal safety).', 'K:screen-feels-bad-get-help',
    'Using a tablet safely with the teacher is a Texas pre-K outcome; the Head Start ELOF names it only as personal safety (P-PMP 6), and no Kindergarten standard names digital tools.'),
  P('K:we-found-out', 'K-890', SCI, ['P-SCI 4'], 'Look up the answer to a class question with the teacher (on a tablet, in a book, on a computer, from a grown-up who knows), draw what we found out for the class digital book, and tell the class',
    'Circling how the class found out how big a whale is (a tablet, a book, a computer, a grown-up) and drawing what we learned for the class book on the computer uses technology with adult help to find information and contributes to a class-made digital product (Texas PreK PK4.X.A.3 and PK4.X.A.4; ELOF P-SCI 4, gathers information).', 'K:predict-and-observe',
    'Looking up a class question with an adult is a goal of the Head Start ELOF (P-SCI 4); the Kindergarten standard W.K.8 (recall or gather information) is taught by K:class-research-plan.'),
  P('K:our-two-flags', 'K-891', SS, [], 'Tell the United States flag (many stars and stripes) from the Texas flag (one big star; blue, white and red), and say where one sees them',
    'Circling the flag the teacher names, the United States flag and then the Texas flag, among four flags and telling where one sees the two flags (at school, at the post office) recognizes the United States flag and the Texas flag (Texas PreK PK4.VII.D.1).', 'K:our-flag',
    'The Texas flag is a Texas pre-K outcome; the Head Start ELOF names no social studies goal, and C3 D2.Civ.5.K-2 (the United States flag) is taught by K:our-flag.'),
];
const JOIN = { 'K-882': 'K:write-my-name', 'K-887': 'K:me-and-a-friend' };
// the joined points: no en override yet (taught only in other languages), no ELOF row yet
const JOIN_EN = {
  'K:write-my-name': { none: 'Writing one\'s own name is a goal of the Head Start ELOF (P-LIT 6); the Common Core names no standard for it (L.K.1.a prints letters).',
    why: 'Tracing, copying and then writing one\'s own name, coloring its first letter and finding its letters in an alphabet bank writes one\'s first name with legible letters in the proper sequence (English page K-882, 2026-12-16).' },
  'K:me-and-a-friend': { none: 'Telling how one is like a friend and different is a goal of the Head Start ELOF (P-SE 9); C3 names no Kindergarten standard for it.',
    why: 'Circling the same or different for the hair and the shirts of two children, how one says hello at home and what one eats for breakfast, and drawing oneself and a friend, finds similarities and differences between oneself and others (English page K-887, 2026-12-16).' },
};
// ELOF rows written by hand (crosswalk-preschool-authored.json), judged against each goal's indicators "By 60 Months"
const PRESCHOOL_ROWS = {
  'K:keep-trying': { rows: [['P-ATL 7', 'teaches']], why: 'Trying again another way when the tower falls, and saying "Not yet." instead of "I give up.", is the P-ATL 7 indicator of persisting with a difficult task.' },
  'K:put-materials-back': { rows: [['P-ATL 3', 'teaches']], why: 'Putting each material back in its labeled bin at clean-up and carrying scissors with the points down is the P-ATL 3 goal of handling and caring for classroom materials.' },
  'K:feelings-and-what-helps': { rows: [['P-SE 6', 'teaches'], ['P-SE 8', 'prepares']], why: 'Naming how two children feel about the same moment and why is the P-SE 6 indicator of recognizing emotions in others; choosing what helps with a big feeling readies managing one\'s own emotions (P-SE 8), practiced in the calm-down routine.' },
  'K:solve-a-toy-problem': { rows: [['P-SE 5', 'teaches']], why: 'Choosing and acting out a fair way when two children want one toy (take turns, a sand timer, ask an adult) is the P-SE 5 indicator of using basic problem-solving skills to resolve a conflict.' },
  'K:voice-that-fits': { rows: [['P-LC 4', 'teaches']], why: 'Using a whisper, an inside or an outside voice and a greeting that fits the listener is the P-LC 4 indicator of using social rules of communication.' },
  'K:say-it-right': { rows: [['P-LC 5', 'teaches']], why: 'Saying plurals (mice, feet), the past tense (jumped) and pronouns (her, they) in whole sentences after the teacher is the P-LC 5 indicator of using increasingly complex grammar.' },
  'K:same-or-different-words': { rows: [['P-LIT 1', 'teaches']], why: 'Telling whether two spoken words are the same or differ in one sound is an awareness that words are made of smaller sounds (P-LIT 1).' },
  'K:two-words-make-one': { rows: [['P-LIT 1', 'teaches']], why: 'Putting two spoken words together into a compound word is the P-LIT 1 indicator of combining parts of words.' },
  'K:push-the-sounds': { rows: [['P-LIT 1', 'teaches']], why: 'Blending sounds into a word and pushing one counter for each sound of a short word is the P-LIT 1 awareness of the smallest sounds of words.' },
  'K:write-for-a-reason': { rows: [['P-LIT 6', 'teaches'], ['P-LIT 2', 'teaches']], why: 'Writing a card, a sign, a list or a label with marks or letters is P-LIT 6 (writes for a variety of purposes); starting at the green dot and going left to right, top to bottom, is the P-LIT 2 rule of how print works.' },
  'K:class-thank-you-note': { rows: [['P-LIT 6', 'teaches']], why: 'Giving an idea for a class note and seeing the teacher write and change it is writing for a purpose with adult support (P-LIT 6).' },
  'K:label-first-sounds': { rows: [['P-LIT 3', 'teaches'], ['P-LIT 6', 'teaches']], why: 'Writing the letter of a word\'s first sound as a label joins a letter to its sound (P-LIT 3) and uses letters to write (P-LIT 6).' },
  'K:count-to-30': { rows: [['P-MATH 1', 'teaches']], why: 'Counting aloud to 20 and then to 30 with the class, and counting on from 11, is the P-MATH 1 indicator of knowing the number names and the count sequence.' },
  'K:which-holds-more': { rows: [['P-MATH 8', 'teaches']], why: 'Pouring and telling which container holds more, then ordering three, compares objects by an attribute (capacity), the P-MATH 8 goal.' },
  'K:pretend-bakery': { rows: [['P-ATL 13', 'teaches']], why: 'Taking a role in the class bakery and acting out buying and paying is the P-ATL 13 indicator of using imagination in play with others.' },
  'K:digital-tools-safely': { rows: [['P-PMP 6', 'prepares']], why: 'Telling a grown-up when something scary pops up on a screen is a personal safety routine (P-PMP 6); naming the tools and the tablet steps go beyond the goal.' },
  'K:we-found-out': { rows: [['P-SCI 4', 'teaches']], why: 'Looking up a class question with the teacher and drawing what we found out is the P-SCI 4 indicator of gathering information to answer a question.' },
  'K:write-my-name': { rows: [['P-LIT 6', 'teaches']], why: 'Tracing, copying and then writing one\'s own name, from scribbles and mock letters to letters, is the P-LIT 6 indicator of writing one\'s name.' },
  'K:me-and-a-friend': { rows: [['P-SE 9', 'teaches']], why: 'Telling and drawing how one is like a friend and how one is different (hair, clothes, the language one speaks at home, breakfast) recognizes oneself as a unique individual (P-SE 9).' },
};

// ---- everything is read and checked first
const out = [];
const allPts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const strandMap = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
const fwNodes = JSON.parse(read('frontend/content/curricula/en/framework.json')).nodes;
const elofGoal = (id) => fwNodes.some((n) => n.id === id && n.f === 'elof-preschool' && n.kind === 'standard');
const txNodes = new Set(JSON.parse(read('frontend/content/curricula/en-tx/framework.json')).nodes.map((n) => n.id));
for (const p of POINTS) for (const c of p.elof) if (!elofGoal(c)) throw new Error(c + ' is not an ELOF goal');
for (const p of POINTS) if (!p.none) throw new Error(p.tp + ': no reason for its school row');
for (const p of POINTS) if (!strandMap[p.strand]) throw new Error(p.tp + ': strand ' + p.strand);
for (const [tp, x] of Object.entries(PRESCHOOL_ROWS)) for (const [id, rel] of x.rows) { if (!elofGoal(id)) throw new Error(id + ' is not an ELOF goal'); if (!['teaches', 'prepares'].includes(rel)) throw new Error(tp + ': ' + rel); }
for (const p of POINTS) if ((PRESCHOOL_ROWS[p.tp] ? PRESCHOOL_ROWS[p.tp].rows.map((r) => r[0]).join() : '') !== p.elof.join()) throw new Error(p.tp + ': its ELOF rows are not its codes');
for (const tp of Object.values(JOIN)) if (!PRESCHOOL_ROWS[tp] || !JOIN_EN[tp]) throw new Error(tp + ': a joined point needs its ELOF row and its en override');
for (const t of TYPES) for (const l of linesOf(t.id)) if (!txNodes.has(l)) throw new Error(l + ' is not a node of the en-tx registry');
{ // the 33 outcomes of LINES-TX6.md and the flags (PK4.VII.D.1) are each met by a type of the batch
  const want = new Set([...fs.readFileSync('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx6/LINES-TX6.md', 'utf8').matchAll(/^\d+\. \*\*([^*]+)\*\*/gm)].map((m) => m[1]).concat('PK4.VII.D.1'));
  const got = new Set(TYPES.flatMap((t) => linesOf(t.id)));
  const miss = [...want].filter((x) => !got.has(x)), extra = [...got].filter((x) => !want.has(x));
  if (want.size !== 34 || miss.length || extra.length) throw new Error('lines: ' + want.size + ' wanted, missing ' + miss.join(' ') + ', extra ' + extra.join(' '));
}
for (const t of TYPES.map((x) => x.id)) if (!fs.readdirSync(file('scripts/worksheet-gen/types/k')).some((x) => x.startsWith(t + '-'))) throw new Error('no type file ' + t);
if (new Set(POINTS.map((p) => p.tp)).size !== POINTS.length || new Set(POINTS.map((p) => p.type).concat(Object.keys(JOIN))).size !== POINTS.length + Object.keys(JOIN).length) throw new Error('a point or a type twice');
if (POINTS.length + Object.keys(JOIN).length !== TYPES.length) throw new Error(POINTS.length + Object.keys(JOIN).length + ' types placed; the table has ' + TYPES.length);
for (const [t, tp] of Object.entries(JOIN)) { const p = allPts.find((x) => x.id === tp); if (!p) throw new Error('no point ' + tp + ' to join'); if (p.grade !== 'K') throw new Error(tp + ' is no K point'); }
for (const p of POINTS) for (const l of linesOf(p.type)) if (!new RegExp(l.replace(/\./g, '\\.') + '(?![.0-9A-Za-z])').test(p.why)) throw new Error(p.tp + ': the why does not name ' + l);
for (const p of POINTS) if (/[‘’“”]/.test(p.skill + p.why + p.none)) throw new Error(p.tp + ': curly quotation marks');
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points.some((x) => x.tp === p.tp) || allPts.some((x) => x.id === p.tp)) throw new Error(p.tp + ' exists: this script ran before');
    j.points.push({ tp: p.tp, grade: p.grade, strand: p.strand, code: p.elof.length ? p.elof.join(' / ') : 'TX PreK ' + linesOf(p.type).join(' / '), skill: p.skill });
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
  for (const p of POINTS) { if (j.points[p.tp]) throw new Error('en override ' + p.tp + ' exists'); j.points[p.tp] = { none: p.none, why: p.why, review: REVIEW }; }
  for (const [tp, x] of Object.entries(JOIN_EN)) { if (j.points[tp]) throw new Error('en override ' + tp + ' exists: this script ran before'); j.points[tp] = { none: x.none, why: x.why, review: REVIEW }; }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/curricula/en/crosswalk-preschool-authored.json', raw = read(f), j = JSON.parse(raw);
  for (const [tp, x] of Object.entries(PRESCHOOL_ROWS)) {
    if (j.points[tp]) throw new Error('preschool row of ' + tp + ' exists: this script ran before');
    j.points[tp] = { rows: x.rows.map(([id, rel]) => ({ id, rel })), why: x.why };
  }
  out.push([f, jsonLike(raw, j)]);
}
{ // Texas: `teaches` rows from each point to its PK4 outcomes; a joined point keeps its rows and gains these
  const f = 'frontend/content/curricula/en-tx/crosswalk-authored.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points[p.tp]) throw new Error('en-tx: ' + p.tp + ' is authored already');
    j.points[p.tp] = { rows: linesOf(p.type).map((id) => ({ id, rel: 'teaches' })), why: p.why, review: REVIEW };
  }
  for (const [t, tp] of Object.entries(JOIN)) {
    const q = j.points[tp]; if (!q || !q.rows) throw new Error('en-tx: ' + tp + ' has no rows to join');
    for (const id of linesOf(t)) { if (q.rows.some((r) => r.id === id)) throw new Error('en-tx: ' + tp + ' has ' + id + ' already'); q.rows.push({ id, rel: 'teaches' }); }
    q.why = q.why + ' Texas PreK (English pre-K page ' + t + ', ' + REVIEW + '): ' + JOIN_EN[tp].why.replace(/ \(English page [^)]*\)\.$/, '') + ' (' + linesOf(t).join(', ') + ').';
    q.review = REVIEW;
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const loc of fs.readdirSync(file('frontend/content/curricula')).filter((d) => d !== 'en-tx' && fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)))) {
  const f = `frontend/content/curricula/${loc}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(loc + ': ' + p.tp + ' is authored already');
    holder[p.tp] = { none: 'not yet read against this curriculum', why: 'The point was added on 2026-12-16 for a new English-only pre-K page (Texas batch TX6); read it against this curriculum when its language gets the page.' };
  }
  out.push([f, jsonLike(raw, j)]);
}
{ // the teaching order: each new point right after the point it builds on, in the order of its subject
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  const ordered = POINTS.filter((p) => p.after);
  for (const p of ordered) {
    const subject = strandMap[p.strand][1];
    const list = (j.subjects[subject] || {})[p.grade]; if (!list) throw new Error('order.json lists no ' + subject + ' ' + p.grade);
    if (list.includes(p.tp)) throw new Error('order.json lists ' + p.tp + ' already');
    if (!list.includes(p.after)) throw new Error('order: ' + p.after + ' is not in the ' + subject + ' K order');
    list.splice(list.indexOf(p.after) + 1, 0, p.tp);
  }
  for (const p of POINTS.filter((x) => !x.after)) if (j.subjects[strandMap[p.strand][1]]) throw new Error(p.tp + ': its subject has an order, give it an `after`');
  out.push([f, jsonLike(raw, j)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
const by = {}; for (const p of POINTS) { const s = strandMap[p.strand][1]; by[s] = (by[s] || 0) + 1; }
console.log('added ' + POINTS.length + ' teaching points (' + Object.entries(by).map(([s, n]) => n + ' ' + s).join(', ') + '; ' + POINTS.filter((p) => !p.elof.length).length + ' with no ELOF goal), ' + Object.keys(JOIN).length + ' types joined (' + Object.entries(JOIN).map(([t, p]) => t + ' -> ' + p).join(', ') + '); ELOF rows for ' + Object.keys(PRESCHOOL_ROWS).length + ' points; Texas rows for ' + TYPES.length + ' types; files: ' + out.length);

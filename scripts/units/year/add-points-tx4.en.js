#!/usr/bin/env node
/**
 * English Texas batch TX4 (2026-12-15): the teaching points of the 69 new Texas reading, writing, speaking and
 * listening page types K-830 to K-848, G1-880 to G1-894, G2-865 to G2-880 and G3-930 to G3-948
 * (lcs-stage-d/stage-f/curr-en/tx-c2: LINES-TX4.md, 103 open TEKS ELAR lines; the pages are Level Set ych, noindex).
 * One point per new type, except where an existing point teaches the same skill (each already carries the Texas
 * `teaches` row of the type's line, from the C1 Texas triage):
 *   G1-880 → 1:follow-oral-instructions (listen to spoken steps, do them in order, give a classmate directions: TEKS
 *            ELAR.1.1.B)
 *   G2-865 → 2:give-oral-instructions (follow and give spoken directions of several steps with order and position
 *            words, check the partner's work: TEKS ELAR.2.1.B)
 *   G3-930 → 3:give-and-follow-directions (follow spoken directions on a map and give a friend directions: TEKS
 *            ELAR.3.1.B)
 * The three joined points were taught in Swedish only; they had no row in the en crosswalk overrides, so each gets one
 * (the Common Core has no standard for spoken directions).
 *
 *   Every new point carries the Common Core code that fits it honestly (a grade above or below where the Common Core
 *   places the skill, said in the why); its row is authored into curricula/en/crosswalk-overrides.json. Where no
 *   national standard describes the page (connections to one's life, kinds of tales in grade 1, mental images, the
 *   picture dictionary, print and screen texts in Kindergarten, the setting shaping the plot) the override says so
 *   (`none`). Each point gets a `teaches` row to its TEKS line(s) in curricula/en-tx/crosswalk-authored.json; every other
 *   curriculum is marked "not yet read" for the new points (English-only pages). Strands are the literacy strands the
 *   units already use. The teaching order: literacy has an authored order in order.json; each new point goes right
 *   after the point it builds on.
 *
 *   node scripts/units/year/add-points-tx4.en.js        (refuses to run twice)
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
const REVIEW = 'curr-en TX4 2026-12-15';
const SL = 'Speaking and Listening', RL = 'Reading: Literature', RI = 'Reading: Informational Text', RF = 'Reading: Foundational Skills',
  PA = 'Phonological Awareness', LA = 'Language', WR = 'Writing', HW = 'Handwriting', VO = 'Vocabulary Acquisition and Use';
const TYPES = require('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx-c2/tx4/work/types-table.js');
const linesOf = (t) => TYPES.find((x) => x.id === t).line.split(/,\s*/);
// P(point, type, strand, national codes, skill, why, after, none): `after` = the point it builds on in the literacy
// teaching order. No code: `none` says why no national standard describes the page.
const P = (tp, type, strand, codes, skill, why, after, none) => ({ tp, grade: tp.split(':')[0], type, strand, subject: 'literacy', codes, skill, why, after, none: none || null });
const NO_CONNECTIONS = 'The Common Core names no K-3 standard for connections to one\'s own life, to other texts and to the world.';
const NO_IMAGES = 'The Common Core names no standard for making mental images while reading; RL.3.7 asks the reverse, what pictures add to words.';
const POINTS = [
  // ---------------------------------------------------------------- Kindergarten
  P('K:greet-ask-and-tell', 'K-848', SL, ['SL.K.6'], 'Greet someone, say my name, ask a new friend\'s name, invite a friend to play and ask politely for what I need',
    'Checking "Good morning!" for the teacher, "Hi! My name is Ana." for a new friend and "May I have some water, please?" for being thirsty, then practicing the frames with a partner, develops social communication: introducing oneself, common greetings and expressing needs and wants (TEKS ELAR.K.1.E; CCSS SL.K.6, speak audibly and express thoughts, feelings and ideas clearly).', 'K:keep-a-conversation-going'),
  P('K:follow-steps-in-order', 'K-830', SL, [], 'Listen to two or three spoken directions, do them in order (first, then, last) and say the steps back',
    'Coloring the box under the apple first and then putting an X on the banana, one row of two or three spoken steps at a time, and saying the steps back to a partner restates and follows oral directions that involve a short, related sequence of actions (TEKS ELAR.K.1.B).', 'K:greet-ask-and-tell',
    'The Common Core names no Kindergarten standard for following spoken directions; the Head Start ELOF goal P-LC 2 ends at age five.'),
  P('K:why-read-why-write', 'K-831', RL, ['RL.K.10', 'RL.K.5'], 'Tell why we read a book (for a story, for facts, to learn how) and why its author wrote it (to tell a story, to teach facts, to make us laugh)',
    'Circling "for a story" for The Duck Who Lost Her Hat and "to learn how" for How to Build a Sandcastle, and "make us laugh" for The Silliest Jokes About Dogs, establishes a purpose for reading with adult assistance and discusses the author\'s purpose for writing (TEKS ELAR.K.5.A and ELAR.K.9.A; CCSS RL.K.10, group reading with purpose, and RL.K.5, common types of texts).', 'K:author-illustrator-story'),
  P('K:fairy-tale-fable-rhyme', 'K-833', RL, ['RL.K.5'], 'Tell a fairy tale (once upon a time, magic, a king), a fable (talking animals and a lesson) and a nursery rhyme (short rhyming lines to clap) from their beginnings',
    'Circling fable for the greedy goat whose lesson is to share, nursery rhyme for "Rain on the roof" and fairy tale for the king with a magic mirror demonstrates knowledge of the distinguishing characteristics of fables, fairy tales and nursery rhymes (TEKS ELAR.K.8.A; CCSS RL.K.5, recognize common types of texts).', 'K:types-of-texts'),
  P('K:rhyme-and-beat-in-poems', 'K-834', RL, ['RF.K.2.a'], 'Clap the beat of a nursery rhyme or poem read aloud and find its rhyming words and pictures',
    'Clapping the beat of "Little frog, little frog, jump up on the log" and circling fog for log, hen for pen and sock for clock discusses rhyme and rhythm in nursery rhymes and poems (TEKS ELAR.K.8.B; CCSS RF.K.2.a, recognize and produce rhyming words).', 'K:fairy-tale-fable-rhyme'),
  P('K:story-reminds-me-of', 'K-832', RL, [], 'Tell how a story read aloud reminds me of my own life, choose a real connection over a story detail, and draw and tell my own',
    'Checking "I lost my ball at the park too" for Mia\'s kite that flew away, not "Mia\'s kite is red," and drawing and telling a moment of one\'s own life describes personal connections to a variety of sources (TEKS ELAR.K.6.A).', 'K:rhyme-and-beat-in-poems', NO_CONNECTIONS),
  P('K:how-many-words', 'K-835', PA, ['RF.K.2'], 'Hear a spoken sentence, clap once for each word, color one box per word and say how many words',
    'Clapping "The cat is big," coloring one box for each word and circling 4 identifies the individual words in a spoken sentence (TEKS ELAR.K.2.A.iii; CCSS RF.K.2, understanding of spoken words, syllables and sounds).', 'K:rhyme'),
  P('K:syllable-blend-take-away-swap', 'K-836', PA, ['RF.K.2.b'], 'Blend spoken syllables into a word (ti ... ger, tiger), say a word without one part (cupcake without cup) and swap a part for a new one (firetruck to dump truck)',
    'Circling the tiger for "ti ... ger" and the kangaroo for "kan ... ga ... roo," the cake for cupcake without cup and the starfish when jelly becomes star blends syllables to form multisyllabic words and manipulates syllables within them (TEKS ELAR.K.2.A.v and ELAR.K.2.A.ix; CCSS RF.K.2.b, blend and segment syllables).', 'K:count-syllables'),
  P('K:spell-first-words', 'K-837', RF, ['RF.K.3.c', 'L.K.2.d'], 'Spell high-frequency words (and, the, she, me, see, can) from memory: read, cover, write, check',
    'Reading and, she, the and me, covering each, writing it from memory and checking it, and at the top level writing words the teacher says, spells high-frequency words from a research-based list (TEKS ELAR.K.2.C.iii; CCSS RF.K.3.c, high-frequency words, and L.K.2.d, spell simple words).', 'K:sight-words-reading'),
  P('K:picture-dictionary', 'K-838', VO, [], 'Find a word in a picture dictionary: say the word, hear its first sound, turn to that letter page, and copy the word',
    'Circling the s page for the sun, the p page for the pen and copying moon and star from a dictionary page in ABC order uses a resource such as a picture dictionary to find words (TEKS ELAR.K.3.A).', 'K:spell-first-words',
    'The Common Core sets the use of a beginning dictionary in grade 2 (L.2.2.e, L.2.4.e) and names no picture dictionary in Kindergarten.'),
  P('K:characters-in-a-play', 'K-841', RL, ['RL.K.3'], 'Listen to a short puppet play, tell its characters and its main character, and who says each line',
    'Circling the duck as the main character of "Duck Finds Her Mom" and the cow for "Moo!", then coloring each character\'s lines, discusses main characters in drama (TEKS ELAR.K.8.C; CCSS RL.K.3, identify characters in a story).', 'K:story-who-where'),
  P('K:predict-and-find-clues', 'K-839', RL, ['RL.K.1'], 'Guess what a story will be about from its title and picture, listen to check the guess, and answer from the clues in the story',
    'Drawing a guess from the title "The Snow Day" and its picture, checking it after listening and circling "red and cold" as the words that tell Tom\'s hand was cold makes and confirms predictions and uses evidence to support understanding with adult assistance (TEKS ELAR.K.5.C and ELAR.K.5.F; CCSS RL.K.1, questions about key details).', 'K:story-questions'),
  P('K:fix-up-tools', 'K-840', RL, ['SL.K.3'], 'When I do not understand a story, use a fix-up tool: listen or read again, look at the picture, ask a question, use what I already know',
    'Circling "listen again" for "I did not hear what the bear said," "ask a question" for why the fox ran away and "use the picture" for the word enormous monitors comprehension and makes adjustments when understanding breaks down, with adult assistance (TEKS ELAR.K.5.I; CCSS SL.K.3, ask questions to clarify what is not understood).', 'K:predict-and-find-clues'),
  P('K:numbered-steps-how-to', 'K-843', RI, ['RI.K.3'], 'Tell why a how-to has numbered steps (to show the order) and why its author wrote it (to teach how), and tell a how-to from a story',
    'Circling "to show the order" for the numbered steps of How to Plant a Seed, "to teach how" for why the author wrote it, and "a story" for "Long ago, a tiny bug lived in a shoe" discusses how text structure contributes to the author\'s purpose (TEKS ELAR.K.9.B; CCSS RI.K.3, the connection between steps of a text).', 'K:first-then'),
  P('K:posters-persuade', 'K-842', RI, ['RI.K.8'], 'Listen to a poster and tell what it wants us to do or think, who it is for, and the reason it gives',
    'Circling "eat apples" for what the poster wants and "kids" for whom it is for, and "before you ride" for the helmet poster, recognizes characteristics of persuasive text and states what the author is trying to persuade the reader to do (TEKS ELAR.K.8.E; CCSS RI.K.8, the reasons an author gives for a point).', 'K:authors-reasons'),
  P('K:class-research-plan', 'K-844', WR, ['W.K.7', 'W.K.8'], 'Choose a question we can find out about, plan where to look (a book, a person who knows, a video), draw what we found and share it',
    'Checking "How do bees make honey?" over "Bees are little and fuzzy," filling in the class plan of where to look and what we found, and choosing to draw, write or tell it generates questions for inquiry, develops and follows a research plan and presents results with adult assistance (TEKS ELAR.K.12.A, ELAR.K.12.B and ELAR.K.12.E; CCSS W.K.7, shared research, and W.K.8, gather information to answer a question).', 'K:find-the-answer'),
  P('K:books-screens-sounds', 'K-845', RI, [], 'Tell what a text uses: words and pictures on paper, only sounds, or moving pictures and sound on a screen, and which one shows moving pictures or can be clicked',
    'Checking "only sounds" for music on the radio, "moving pictures and sound" for a whale video on a tablet and circling the computer as the one we click with a mouse recognizes the characteristics of multimodal and digital texts (TEKS ELAR.K.8.F).', 'K:book-parts',
    'The Common Core names no Kindergarten standard on what print, sound and screen texts use; SL.K.2 asks only to understand information presented through media.'),
  P('K:fix-the-spelling', 'K-846', LA, ['L.K.2.d'], 'Find the word spelled wrong in a sentence (lik, hav, sed) and write it right, with short-vowel words and heart words',
    'Circling lik in "I lik my pig" and writing like, then bs for bus and sed for said, corrects the spelling of words with grade-appropriate patterns and high-frequency words (TEKS ELAR.K.10.D.ix; CCSS L.K.2.d, spell simple words phonetically).', 'K:authors-chair-add-detail'),
  P('K:pronouns-i-me-my', 'K-847', LA, ['L.1.1.d'], 'Choose I, me or my and he, him or his to fit a sentence, and the pronoun (he, she) that takes the place of a name',
    'Circling me for "Give the ball to ____," I for "____ have a red kite," him for "Look at Tom! I see ____" and She for Ana edits for subjective, objective and possessive pronouns (TEKS ELAR.K.10.D.vi; CCSS L.1.1.d, personal and possessive pronouns, a grade up).', 'K:naming-and-action-words'),
  // ---------------------------------------------------------------- Grade 1
  P('1:tales-fables-folktales-rhymes', 'G1-881', RL, [], 'Tell a fairy tale, a fable, a folktale and a nursery rhyme from their beginnings and say what each kind has',
    'Circling fable for the thirsty crow whose lesson is to keep trying, nursery rhyme for Humpty Dumpty, fairy tale for the frog prince and folktale for the story told around the fire demonstrates knowledge of the distinguishing characteristics of folktales, fables, fairy tales and nursery rhymes (TEKS ELAR.1.9.A).', '1:story-or-information',
    'The Common Core names no grade 1 standard on kinds of tales; it reads fables and folktales for their message in grade 2 (RL.2.2).'),
  P('1:add-change-take-away-a-sound', 'G1-882', PA, ['RF.K.2.e'], 'Change, add or take away one sound in a spoken word (ship to sheep, an to pan, cat to at) and say the new word',
    'Circling the sheep when /i/ in ship changes to /ē/, pan when /p/ is added to an and at when /k/ is taken from cat recognizes the change in a spoken word when a phoneme is added, changed or removed and manipulates phonemes within base words (TEKS ELAR.1.2.A.iv and ELAR.1.2.A.vi; CCSS RF.K.2.e, add or substitute sounds, a grade below).', '1:first-middle-last-sound'),
  P('1:finger-spaces-neat-printing', 'G1-883', HW, ['L.1.1.a'], 'Print words and sentences legibly with a finger space between words, a capital at the start and an end mark',
    'Checking "The dog can run." over "Thedog canrun." and copying "The sun is hot." with finger spaces, then answering in two sentences of one\'s own, develops handwriting by printing words, sentences and answers legibly with spaces between words (TEKS ELAR.1.2.F; CCSS L.1.1.a, print all letters).', '1:print-every-letter'),
  P('1:purpose-and-prediction', 'G1-884', RL, ['RL.1.1'], 'Before reading, say why I will read a story and draw what I think will happen from its title and picture; after, check the guess',
    'Circling "to enjoy a story" as the reason to read The Big Race, drawing a guess from the title and the turtle and checking it after reading establishes a purpose for reading and makes and confirms predictions with adult assistance (TEKS ELAR.1.6.A and ELAR.1.6.C; CCSS RL.1.1, key details).', '1:story-sequencing'),
  P('1:mind-pictures-and-fix-ups', 'G1-885', RL, ['RL.1.4'], 'Make a picture in my mind from the words that help me see, hear and smell, draw it, and use a fix-up tool when the reading stops making sense',
    'Circling "blue, zoomed" as the words that help us see the dragonfly and "Splash!" for the jump, drawing the mind picture, and checking "read it again" or "look at the picture" when reading stops making sense creates mental images and monitors comprehension (TEKS ELAR.1.6.D and ELAR.1.6.I; CCSS RL.1.4, words that appeal to the senses).', '1:purpose-and-prediction'),
  P('1:clues-and-smart-guesses', 'G1-887', RL, ['RL.1.1'], 'Make a smart guess from the clues in a story and what I know (an apron, eggs and a hot pan: Mom is cooking breakfast) and name the clue',
    'Circling cooking and breakfast from the apron, the eggs and the hot pan, and "a big yellow bus" as the clue that Ana is going to school, makes inferences and uses evidence to support understanding (TEKS ELAR.1.6.F; CCSS RL.1.1, key details).', '1:story-key-details'),
  P('1:characters-and-setting-in-a-play', 'G1-888', RL, ['RL.1.3'], 'Read a short play and tell its characters, its setting (where and when), who says each line, and write one more line for a character',
    'Checking "Fox, Owl and Bear" as the characters and "a snowy forest" as the setting of The Lost Mitten, and "on Friday afternoon" for The Class Pet, discusses elements of drama such as characters and setting (TEKS ELAR.1.9.C; CCSS RL.1.3, describe characters and setting).', '1:characters-setting-events'),
  P('1:connections-and-comments', 'G1-886', RL, [], 'Tell a connection to my own life, another book or the world, write a short comment about a story, and draw my connection',
    'Checking "I lost a tooth eating corn" as a connection to The Lost Tooth and "Many families grow food in gardens" as a world connection, writing "This story reminds me of ..." and drawing the connection makes connections to experiences, texts and society, describes personal connections, writes brief comments and interacts with the text by illustrating and writing (TEKS ELAR.1.6.E, ELAR.1.7.A, ELAR.1.7.B and ELAR.1.7.E).', '1:book-talk', NO_CONNECTIONS),
  P('1:time-order-or-describing', 'G1-889', RI, ['RI.1.3'], 'Tell a text in time order (first, next, then, last) from one that describes, and why the author used time order',
    'Circling "in time order" for How a Frog Grows and "to show how it grows" as the author\'s reason, and "to show the steps" for Making a Sandwich, recognizes chronological order and description and discusses how text structure contributes to the author\'s purpose (TEKS ELAR.1.9.D.iii and ELAR.1.10.B; CCSS RI.1.3, the connection between events and steps).', '1:connect-two-things'),
  P('1:parts-of-digital-texts', 'G1-890', RI, ['RI.1.5'], 'Tell what the parts of a digital text are for: a heading, a caption, a link or button to click, and a video',
    'Circling "under a picture" for a caption, "click it" for a link and "what a part is about" for a heading, and matching a video to "shows moving pictures," recognizes the characteristics of multimodal and digital texts (TEKS ELAR.1.9.F; CCSS RI.1.5, text features including electronic menus and icons).', '1:picture-or-words'),
  P('1:fix-spelling-and-publish', 'G1-891', WR, ['L.1.2.d', 'W.1.5'], 'Find and fix a misspelled word in a sentence, choose who would enjoy the writing, and check a final copy before publishing it',
    'Circling tre and writing tree, jumpp and fluffee fixed to jump and fluffy, choosing the bus driver for a thank-you note and checking the publishing list corrects spelling with adult assistance and publishes and shares writing (TEKS ELAR.1.11.D.x and ELAR.1.11.E; CCSS L.1.2.d, conventional spelling, and W.1.5, revise and edit).', '1:revise-and-edit-checklist'),
  P('1:my-research-plan', 'G1-892', WR, ['W.1.7', 'W.1.8'], 'Ask a good research question about a topic, choose where to look (a book, an expert, a video or website), write what I found and choose how to share it',
    'Checking "How do bees make honey?" over "I like bees," choosing a book about sharks or a vet to ask, and filling in the plan with what was found and a way to share it generates questions, develops and follows a research plan and presents results (TEKS ELAR.1.13.A, ELAR.1.13.B and ELAR.1.13.E; CCSS W.1.7, shared research, and W.1.8, gather information to answer a question).', '1:research-card'),
  P('1:meet-tell-share-feelings', 'G1-893', SL, ['SL.1.4', 'SL.1.6'], 'Introduce myself and a friend, tell a friend about something I did in order, say how I feel and why, and ask politely for what I need',
    'Checking "Sam, this is my cousin Ella." to introduce a friend, "I went to the zoo and saw a lion!" to tell about a weekend and "I feel sad. My dog is sick." for a feeling, then talking with the frames, develops social communication: introducing oneself and others, relating experiences and expressing needs and feelings (TEKS ELAR.1.1.E; CCSS SL.1.4, describe events with details, and SL.1.6, complete sentences).', '1:ask-the-speaker'),
  P('1:time-words', 'G1-894', LA, ['L.1.1.e'], 'Choose the time word that fits (yesterday, today, now, soon, tomorrow) and sort time words into already happened and has not happened yet',
    'Circling yesterday for "____ I had a bad cold, but today I feel fine," tomorrow for "I will see Grandma ____," and sorting "last week" as already happened and "next summer" as not yet edits for adverbs that convey time (TEKS ELAR.1.11.D.v; CCSS L.1.1.e, verbs for past, present and future).', '1:verb-tense'),
  // ---------------------------------------------------------------- Grade 2
  P('2:why-the-setting-matters', 'G2-867', RL, ['RL.1.3'], 'Tell where and when a story happens, how the setting makes the problem (snow so thick Ana could not see the barn), and how the story would change in another setting',
    'Checking "on a farm," "Snow fell so fast" and "They could not see in the snow" for The Lamb in the Snow, and writing how the night hike would change at noon, describes the importance of the setting (TEKS ELAR.2.8.D; CCSS RL.1.3, describe the setting, a grade below).', '2:story-beginning-ending'),
  P('2:how-poems-look', 'G2-866', RL, ['RL.2.4', 'RL.3.5'], 'Tell how a poem looks on the page: count its lines and stanzas, find its rhymes, and tell why a shape poem\'s lines make the shape of its topic',
    'Circling 2 stanzas for Snow Day, "a tree" for the shape of The Tree and "to make the trunk" for why its last lines are short explains visual patterns and structures in poems (TEKS ELAR.2.9.B; CCSS RL.2.4, rhymes and repeated lines, and RL.3.5, stanzas, a grade up).', '2:rhyme-repeat-and-beat'),
  P('2:join-with-and-or', 'G2-870', LA, ['L.2.1.f'], 'Join two short sentences with and or or into one with a compound subject or predicate (Mom and Dad sang; the cat ate and slept)',
    'Checking "Mom and Dad sang." for "Mom sang. Dad sang." and "The cat ate and slept." for "The cat ate. The cat slept." edits for coordinating conjunctions that form compound subjects and predicates (TEKS ELAR.2.11.D.viii; CCSS L.2.1.f, produce and expand compound sentences).', '2:sentence-boundaries'),
  P('2:when-and-where-words', 'G2-869', LA, ['L.2.1.e', 'L.1.1.i'], 'Tell words and phrases that say when (yesterday, later, before bed) from words that say where (upstairs, outside, under the bed), and find and add a prepositional phrase',
    'Circling where for upstairs and when for yesterday, then circling "under the bed" and "during the party" as prepositional phrases and adding one to "The dog sleeps," edits for adverbs of time and place and for prepositions and prepositional phrases (TEKS ELAR.2.11.D.v and ELAR.2.11.D.vi; CCSS L.2.1.e, adverbs, and L.1.1.i, prepositions, a grade below).', '2:word-classes'),
  P('2:asking-or-telling', 'G2-868', SL, ['SL.2.6'], 'Tell an asking sentence (it waits for an answer) from a telling sentence (news or what to do), and turn a bossy telling into a polite question',
    'Circling asking for "What time is lunch?" and telling for "Line up at the door," and checking "May I have the glue, please?" for "Give me the glue," develops social communication by distinguishing between asking and telling (TEKS ELAR.2.1.E; CCSS SL.2.6, complete sentences fit to the task and situation).', '2:question-words'),
  P('2:add-take-away-change-sound', 'G2-871', PA, ['RF.K.2.e'], 'Add, take away or change one sound in a spoken word with blends (lap to flap, clap to lap, stop to step) and make a word chain',
    'Circling flap when /f/ is added to lap, lap when /k/ is taken from clap and step when /o/ in stop changes to /e/, then changing cat one sound at a time, recognizes the change when a phoneme is added, changed or removed and manipulates phonemes within base words (TEKS ELAR.2.2.A.iii and ELAR.2.2.A.iv; CCSS RF.K.2.e, add or substitute sounds, taught in Kindergarten).', '2:short-or-long-vowel'),
  P('2:silent-letters', 'G2-872', RF, ['RF.2.3.e'], 'Read and spell words with a silent letter: kn (knife), gn (gnat), wr (write), mb (lamb)',
    'Circling the b of lamb, the k of knife, the g of gnat and the w of write, then writing wreath, wrist, write and comb from clues, decodes and spells words with silent letters (TEKS ELAR.2.2.B.ii and ELAR.2.2.C.ii; CCSS RF.2.3.e, words with inconsistent but common spelling-sound correspondences).', '2:er-ir-ur'),
  P('2:spell-by-syllables', 'G2-873', RF, ['L.2.2.d', 'RF.2.3.c'], 'Split a two-syllable word between double consonants (rab-bit, mit-ten) or between two small words (cup-cake), clap it and spell it one syllable at a time',
    'Circling mit-ten, lad-der and rab-bit, then clapping and writing hammer, ladder, ribbon and cupcake from clues spells multisyllabic words with several sound-spelling patterns and by syllable division, including double consonants in the middle (TEKS ELAR.2.2.C.iv and ELAR.2.2.C.v; CCSS L.2.2.d, spelling patterns, and RF.2.3.c, two-syllable words).', '2:long-vowels-two-syllable-words'),
  P('2:before-during-after-reading', 'G2-874', RL, ['RL.2.1'], 'Before reading, write why I will read and a prediction; while reading, ask a question; after reading, check the prediction with what the text says',
    'Writing a purpose and a prediction for The Missing Cookies, checking "four" and "paw prints," and filling in the reading plan (I will read to ..., I predict ..., while I read I ask ..., the text says ...) establishes purpose, generates questions before, during and after reading and corrects or confirms predictions (TEKS ELAR.2.6.A, ELAR.2.6.B and ELAR.2.6.C; CCSS RL.2.1, ask and answer questions about key details).', '2:read-and-answer'),
  P('2:movie-in-my-mind', 'G2-875', RL, ['RF.2.4.c'], 'Make a movie in my mind from the words that help me see, hear and smell, draw and label it, and choose the best fix-up when a word stops me (reread and use the clues)',
    'Checking "red and yellow" for the giant wheel, "night" for the time and "laughed and screamed" for the sounds of The Fair, drawing the mind picture, and checking "Reread the sentence and use the clues" for lumbered creates mental images and monitors comprehension (TEKS ELAR.2.6.D and ELAR.2.6.I; CCSS RF.2.4.c, reread to confirm and self-correct).', '2:before-during-after-reading'),
  P('2:self-text-world-connections', 'G2-876', RL, [], 'Tell a text-to-self, a text-to-text and a text-to-world connection from a statement that is not one, and write a comment that shows what the text says and what I think',
    'Checking text-to-text for "I read another book where a class grew a pumpkin," text-to-world for food banks, "not a connection" for "I read this story on a Friday," and writing a comment on the garden club makes connections to experiences, texts and society, describes personal connections and writes brief comments that show understanding (TEKS ELAR.2.6.E, ELAR.2.7.A and ELAR.2.7.B).', '2:movie-in-my-mind', NO_CONNECTIONS),
  P('2:print-web-infographic', 'G2-877', RI, ['RI.2.5'], 'Tell a print article, a web page and an infographic apart and what their parts do: a video, an icon, a chart, a caption, a link',
    'Checking "moving pictures" for what a video adds, "plays sound" for a speaker icon, "a print article" for the text one cannot click and matching a chart to "shows numbers" recognizes the characteristics of multimodal and digital texts (TEKS ELAR.2.9.F; CCSS RI.2.5, text features including electronic menus and icons).', '2:bold-words-in-a-text'),
  P('2:text-structure-and-purpose', 'G2-878', RI, ['RI.2.6', 'RI.2.3'], 'Tell whether a text is steps in order, compare and contrast, or problem and solution, find its signal words (both, but, first) and tell why the author chose that structure',
    'Checking "compare and contrast" for Frogs and Toads, "But" as the word that shows a difference and "to show how frogs and toads are alike and different" as the reason, and "problem and solution" for The Crowded Bike Rack, discusses how text structure contributes to the author\'s purpose (TEKS ELAR.2.10.B; CCSS RI.2.6, the main purpose of a text, and RI.2.3, connections in a text).', '2:authors-purpose'),
  P('2:publish-and-share', 'G2-879', WR, ['W.2.5', 'W.2.6'], 'Choose the best audience for a piece of writing, check off a final copy (title, spelling, capitals, end marks, neat spacing, a matching picture), share it and note what readers said',
    'Checking Grandpa for a birthday poem and "kids and families" for bike safety facts, checking off the final copy and writing what two readers said publishes and shares writing (TEKS ELAR.2.11.E; CCSS W.2.5, strengthen writing by revising and editing, and W.2.6, produce and publish writing).', '2:revise-edit-story'),
  P('2:research-questions-and-sources', 'G2-880', WR, ['W.2.7', 'W.2.8'], 'Choose a research question one can find out about (how do rainbows form?), read a book cover for its title and author, and write the book in a sources list',
    'Checking "How do rainbows form?" over "Did you ever see a rainbow?", circling Maria Delgado as the author of Sea Turtles of the Gulf and writing Ocean Animals A to Z by Lily Chen in a sources list generates questions for inquiry and cites sources (TEKS ELAR.2.13.A and ELAR.2.13.F; CCSS W.2.7, shared research, and W.2.8, gather information to answer a question).', '2:research-class-report'),
  // ---------------------------------------------------------------- Grade 3
  P('3:syllable-types-split-and-spell', 'G3-932', RF, ['RF.3.3.c', 'L.3.2.f'], 'Split a long word by its pattern (nap-kin VCCV, ro-bot VCV, hun-dred VCCCV), name each syllable type and spell the word one syllable at a time',
    'Circling nap-kin, hun-dred and ro-bot, naming the VCe part of cupcake and the open part of paper, and writing raincoat, turtle, market and sixteen one syllable at a time spells multisyllabic words by syllable type and by the division patterns VCCV, VCV and VCCCV (TEKS ELAR.3.2.B.i, ELAR.3.2.B.iv and ELAR.3.2.B.v; CCSS RF.3.3.c, decode multisyllable words, and L.3.2.f, syllable patterns).', '3:syllable-types-e-team-le'),
  P('3:compound-contractions-abbreviations', 'G3-931', RF, ['L.2.2.c', 'L.2.4.d'], 'Read and spell compound words, contractions (would not, wouldn\'t) and abbreviations (St., Jan., Dr.) and tell what each stands for',
    'Circling "would not" for wouldn\'t and "they are" for they\'re, Street for St. and Doctor for Dr., and writing I\'m, we\'ll, Feb., Mr. and rainbow from dictation decodes and spells compound words, contractions and abbreviations (TEKS ELAR.3.2.A.iii and ELAR.3.2.B.iii; CCSS L.2.2.c, contractions, and L.2.4.d, compound words, a grade below).', '3:adding-endings-spelling'),
  P('3:prepositional-phrases', 'G3-934', LA, ['L.4.1.e'], 'Find the prepositional phrase in a sentence, tell whether it says where, when or how, and add one to make a sentence more exact',
    'Checking "by bus," "After the storm" and "behind the couch," circling where for "under the oak tree," when for "after school" and how for "with a big grin," and adding phrases to "The squirrel buried the nut" edits for prepositions and prepositional phrases (TEKS ELAR.3.11.D.vi; CCSS L.4.1.e, form and use prepositional phrases, a grade up).', '3:comparing-adjectives-adverbs'),
  P('3:homophones', 'G3-933', LA, ['L.4.1.g'], 'Choose the homophone that fits a sentence (their, there, they\'re; to, too, two; hear, here) and write the right one for flower, right and see',
    'Circling They\'re for "___ going to the game," there and their, and writing flour, write and sea where flower, right and see sound right but are spelled wrong spells homophones (TEKS ELAR.3.2.B.ii; CCSS L.4.1.g, frequently confused words such as to, too, two and there, their, a grade up).', '3:possessive-nouns'),
  P('3:capitals-titles-holidays-places', 'G3-936', LA, ['L.2.2.a'], 'Capitalize titles before a name (Mayor Lopez, Dr. Patel), holidays (Labor Day) and the names of places (Austin, Texas; the Rio Grande), and fix a word that needs a capital',
    'Checking "We met Mayor Lopez today." and "My aunt lives in Austin, Texas.", then fixing governor Reyes, labor Day, the rio Grande and the alamo, edits for the capitalization of official titles of people, holidays and geographical names and places (TEKS ELAR.3.11.D.ix; CCSS L.2.2.a, capitalize holidays and geographic names, a grade below).', '3:capitals-in-titles'),
  P('3:proofread-and-publish', 'G3-935', LA, ['L.3.2.e', 'W.3.5'], 'Proofread for misspelled words (ponys, bakeing, runing), fix each by the rule it breaks (change y to i, drop the silent e, double the consonant), and check a final copy before publishing',
    'Circling ponys, bakeing and runing, writing ponies, baking and running, checking "change the y at the end to i" and "drop the silent e at the end," and checking off the final copy for a class book or a display corrects spelling with orthographic rules and publishes written work for an audience (TEKS ELAR.3.11.D.xi and ELAR.3.11.E; CCSS L.3.2.e, spelling when adding suffixes, and W.3.5, revise and edit).', '3:adding-endings-spelling'),
  P('3:abc-order-third-letter', 'G3-937', LA, ['L.3.4.d'], 'Put words in ABC order to the third letter (cab, can, cat) and number a list of four words that share their first two letters',
    'Circling tree before trot and truck, shark before she and shut, and numbering chew, chirp, chop, chug by their third letters alphabetizes a series of words to the third letter (TEKS ELAR.3.2.C; CCSS L.3.4.d, use glossaries and beginning dictionaries).', '3:word-fields'),
  P('3:purpose-predict-check', 'G3-938', RL, ['RL.3.1'], 'Set a purpose for reading, predict from the title, the picture and the kind of text, then quote the text to confirm or correct the prediction',
    'Writing a purpose and a prediction for the folktale Why the Owl Stays Up at Night, checking "why owls stay up at night" as what it explains, and quoting The Science Fair Mystery to test the prediction establishes purpose and makes and corrects or confirms predictions using genre and structure (TEKS ELAR.3.6.A and ELAR.3.6.C; CCSS RL.3.1, refer to the text for answers).', '3:story-evidence'),
  P('3:mental-images-sketch', 'G3-939', RL, [], 'Make a picture in my mind from the words that help me see, hear, smell and feel (like dirty cotton balls, echoed), sketch it and label it with words from the text',
    'Circling "like dirty cotton balls" for the clouds of The Thunderstorm, "in the corral" for the horses and "echoed" for the footsteps in The Cave, then sketching and labeling the mind picture, creates mental images to deepen understanding (TEKS ELAR.3.6.D).', '3:purpose-predict-check', NO_IMAGES),
  P('3:connections-self-text-world', 'G3-940', RL, [], 'Tell a text-to-self, a text-to-text and a text-to-world connection, name the part of the text it connects to, and keep a connections chart that includes a book I chose',
    'Checking text-to-text for "In another book I read, kids cleaned up a beach," writing a connection that names a part of The Recycling Team, and filling in a chart with a self-selected book makes connections to experiences, texts and society and describes personal connections, including to self-selected texts (TEKS ELAR.3.6.E and ELAR.3.7.A).', '3:mental-images-sketch', NO_CONNECTIONS),
  P('3:kinds-of-traditional-tales', 'G3-943', RL, ['RL.3.2'], 'Tell a fable, a fairy tale, a folktale, a legend and a myth apart by their clues (a lesson, magic, a trickster, a hero who may have been real, something in nature explained)',
    'Checking fairy tale for the talking magic mirror, legend for the brave ranger who rode a thousand miles, fable for the hare and the tortoise, and "It explains something in nature" as the clue to a myth demonstrates knowledge of the characteristics of folktales, fables, fairy tales, legends and myths (TEKS ELAR.3.9.A; CCSS RL.3.2, fables, folktales and myths from diverse cultures).', '3:central-message'),
  P('3:major-minor-characters', 'G3-941', RL, ['RL.3.3'], 'Tell the major character of a story from the minor ones and how each minor character helps or troubles the major character, in a character web',
    'Checking Marco as the major character of The Spelling Bee, "He tries to make him nervous" for Trent and Elena\'s words as the help on stage, then filling in the character web for The Class Play, explains the relationships among the major and minor characters (TEKS ELAR.3.8.B; CCSS RL.3.3, describe characters and how their actions shape events).', '3:characters-actions'),
  P('3:setting-shapes-plot', 'G3-942', RL, [], 'Tell where and when a story happens and what happens because of the place or the time (a blue norther ends the picnic), and explain how another setting would change the plot',
    'Checking "The cold wind makes them leave the park" for The Blue Norther and "the dinosaur skeletons" as what made the shadows at the museum sleepover, then explaining how the setting changes the plot with words from the text, explains the influence of the setting on the plot (TEKS ELAR.3.8.D).', '3:major-minor-characters',
    'The Common Core asks how characters\' actions shape events (RL.3.3) but names no standard on how the setting shapes the plot before grade 5 (RL.5.3, compare settings).'),
  P('3:comic-web-page-audiobook', 'G3-944', RI, ['RI.3.5'], 'Tell what a comic (panels, speech bubbles, captions), a web page (links, a search bar, video) and an audiobook (a reader\'s voice, sound effects, music) use, and choose one for a purpose',
    'Checking "with a sound effect" for how an audiobook shows a slammed door, "a speech bubble" for a character\'s words and matching a search bar to a web page recognizes the characteristics of multimodal and digital texts (TEKS ELAR.3.9.F; CCSS RI.3.5, text features and search tools such as hyperlinks).', '3:text-features-search-tools'),
  P('3:text-structure-and-purpose', 'G3-945', RI, ['RI.3.8'], 'Name a text\'s structure from its signal words (sequence, compare and contrast, cause and effect, problem and solution) and explain how it helps the author\'s purpose',
    'Checking "cause and effect" and "so, because, as a result" for Why Leaves Fall, and "sequence" and "to teach the steps in order" for Making Tortillas, explains how the use of text structure contributes to the author\'s purpose (TEKS ELAR.3.10.B; CCSS RI.3.8, the logical connection between sentences and paragraphs).', '3:how-sentences-connect'),
  P('3:audience-purpose-message', 'G3-946', RI, ['RI.2.6'], 'Tell who a text was written for, whether it informs, entertains or persuades, and the message the author wants us to remember (an ad, a sign)',
    'Checking "thirsty neighbors" as the audience of the lemonade ad, "Come to Maya\'s Lemonade Stand!" as the clue to its purpose and "Buy lemonade to help the class." as its message, then writing the audience, purpose and message of the pool sign, identifies the intended audience and explains the author\'s purpose and message (TEKS ELAR.3.9.E.iii and ELAR.3.10.A; CCSS RI.2.6, the main purpose of a text, a grade below).', '3:author-view-and-my-view'),
  P('3:voice-and-hyperbole', 'G3-947', RL, ['RL.3.4', 'L.3.5.a'], 'Tell how a narrator sounds (worried, excited, grumpy) from the words the author chose, find a hyperbole and say what it really means',
    'Checking "I have a million things to do today" as a hyperbole and "It is very cold." for "my teeth turned to ice," and worried for the narrator of The Science Test with "What if I forget everything?" as the words that show it, discusses how language contributes to voice and identifies and explains hyperbole (TEKS ELAR.3.10.F and ELAR.3.10.G; CCSS RL.3.4 and L.3.5.a, literal and nonliteral language).', '3:literal-nonliteral'),
  P('3:paraphrase-and-works-cited', 'G3-948', WR, ['W.3.8', 'W.4.8'], 'Tell a paraphrase (the fact in my own words) from a copied note, and list sources on a works cited page by the author\'s last name',
    'Checking "An armadillo can stay without air for around six minutes." as the paraphrase of the source, not the copied sentence, and writing three sources in ABC order by last name on a works cited page recognizes the difference between paraphrasing and plagiarism and creates a works cited page (TEKS ELAR.3.13.F and ELAR.3.13.G; CCSS W.3.8, notes on sources, and W.4.8, paraphrase and list sources, a grade up).', '3:short-research-report'),
];
const JOIN = { 'G1-880': '1:follow-oral-instructions', 'G2-865': '2:give-oral-instructions', 'G3-930': '3:give-and-follow-directions' };
// the joined points had no en override (they were taught in Swedish only): each gets one
const NO_DIRECTIONS = 'The Common Core names no K-3 standard for following and giving spoken directions.';
const JOIN_EN = {
  '1:follow-oral-instructions': 'Listening to three spoken steps per row, doing them in order and giving a partner directions is TEKS ELAR.1.1.B (English page G1-880, 2026-12-15).',
  '2:give-oral-instructions': 'Saying three or four spoken steps back to a partner, doing them in order and writing First, Next, Last steps for a partner to follow is TEKS ELAR.2.1.B (English page G2-865, 2026-12-15).',
  '3:give-and-follow-directions': 'Restating a walk of blocks east, west, north and south, following it on a town map and writing directions for a partner is TEKS ELAR.3.1.B (English page G3-930, 2026-12-15).',
};

// ---- everything is read and checked first
const out = [];
const allPts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const strandMap = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
const enNodes = new Set(JSON.parse(read('frontend/content/curricula/en/framework.json')).nodes.map((n) => n.id));
const txNodes = new Set(JSON.parse(read('frontend/content/curricula/en-tx/framework.json')).nodes.map((n) => n.id));
for (const p of POINTS) for (const c of p.codes) if (!enNodes.has(c)) throw new Error(c + ' is not a node of the en registry');
for (const p of POINTS) if (!p.codes.length && !p.none) throw new Error(p.tp + ': no national code and no reason');
for (const p of POINTS) if (!strandMap[p.strand] || strandMap[p.strand][1] !== p.subject) throw new Error(p.tp + ': strand ' + p.strand);
for (const p of POINTS) for (const l of linesOf(p.type)) if (!txNodes.has(l)) throw new Error(l + ' is not a node of the en-tx registry');
{ // the 103 lines of LINES-TX4.md are each met by a type of the batch
  const want = new Set([...fs.readFileSync('C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx-c2/LINES-TX4.md', 'utf8').matchAll(/\*\*(ELAR\.[K0-9]\.\d+\.[A-Z](?:\.[ivx]+)?)\*\*/g)].map((m) => m[1]));
  const got = new Set(TYPES.flatMap((t) => linesOf(t.id)));
  const miss = [...want].filter((x) => !got.has(x)), extra = [...got].filter((x) => !want.has(x));
  if (want.size !== 103 || miss.length || extra.length) throw new Error('lines: ' + want.size + ' wanted, missing ' + miss.join(' ') + ', extra ' + extra.join(' '));
}
const typeDir = (t) => `scripts/worksheet-gen/types/${t[0] === 'K' ? 'k' : 'g' + t[1]}`;
for (const t of POINTS.map((p) => p.type).concat(Object.keys(JOIN))) if (!fs.readdirSync(file(typeDir(t))).some((x) => x.startsWith(t + '-'))) throw new Error('no type file ' + t);
if (new Set(POINTS.map((p) => p.tp)).size !== POINTS.length || new Set(POINTS.map((p) => p.type).concat(Object.keys(JOIN))).size !== POINTS.length + Object.keys(JOIN).length) throw new Error('a point or a type twice');
if (POINTS.length + Object.keys(JOIN).length !== TYPES.length) throw new Error(POINTS.length + Object.keys(JOIN).length + ' types placed; the table has ' + TYPES.length);
const txAuthored = JSON.parse(read('frontend/content/curricula/en-tx/crosswalk-authored.json')).points;
for (const [t, tp] of Object.entries(JOIN)) {
  const p = allPts.find((x) => x.id === tp); if (!p) throw new Error('no point ' + tp + ' to join');
  if (p.grade !== (t[0] === 'K' ? 'K' : t[1])) throw new Error(t + ' joins ' + tp + ' of another grade');
  if (p.subject !== 'literacy') throw new Error(tp + ' is no literacy point');
  const q = txAuthored[tp]; for (const l of linesOf(t)) if (!q || !(q.rows || []).some((r) => r.id === l && r.rel === 'teaches')) throw new Error('en-tx: ' + tp + ' does not teach ' + l);
}
for (const p of POINTS) if (p.grade !== (p.type[0] === 'K' ? 'K' : p.type[1])) throw new Error(p.tp + ' is not of the grade of ' + p.type);
for (const p of POINTS) if (!/TEKS ELAR\.[K1-3]\.\d+\.[A-Z]/.test(p.why)) throw new Error(p.tp + ': the why names no TEKS line');
for (const p of POINTS) for (const l of linesOf(p.type)) if (!new RegExp(l.replace(/\./g, '\\.') + '(?![.a-z])').test(p.why)) throw new Error(p.tp + ': the why does not name ' + l);
for (const p of POINTS) if (/[‘’“”]/.test(p.skill + p.why + (p.none || ''))) throw new Error(p.tp + ': curly quotation marks');
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points.some((x) => x.tp === p.tp) || allPts.some((x) => x.id === p.tp)) throw new Error(p.tp + ' exists: this script ran before');
    j.points.push({ tp: p.tp, grade: p.grade, strand: p.strand, code: p.codes.length ? p.codes.join(' / ') : 'TEKS ' + linesOf(p.type).join(' / '), skill: p.skill });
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
    j.points[p.tp] = p.codes.length ? { rows: p.codes.map((id) => ({ id, rel: 'teaches' })), why: p.why, review: REVIEW } : { none: p.none, why: p.why, review: REVIEW };
  }
  for (const [tp, why] of Object.entries(JOIN_EN)) {
    if (j.points[tp]) throw new Error('en override ' + tp + ' exists: this script ran before');
    j.points[tp] = { none: NO_DIRECTIONS, why, review: REVIEW };
  }
  out.push([f, jsonLike(raw, j)]);
}
{ // Texas: a `teaches` row from each point to its TEKS line(s) (the merge rule of apply-teach-tx.js)
  const f = 'frontend/content/curricula/en-tx/crosswalk-authored.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points[p.tp]) throw new Error('en-tx: ' + p.tp + ' is authored already');
    j.points[p.tp] = { rows: linesOf(p.type).map((id) => ({ id, rel: 'teaches' })), why: p.why, review: REVIEW };
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const loc of fs.readdirSync(file('frontend/content/curricula')).filter((d) => d !== 'en-tx' && fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)))) {
  const f = `frontend/content/curricula/${loc}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(loc + ': ' + p.tp + ' is authored already');
    holder[p.tp] = { none: 'not yet read against this curriculum', why: 'The point was added on 2026-12-15 for a new English-only page (Texas reading, writing, speaking and listening batch TX4); read it against this curriculum when its language gets the page.' };
  }
  out.push([f, jsonLike(raw, j)]);
}
{ // the teaching order: literacy is authored; each new point goes right after the point it builds on
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  if (!j.subjects.literacy) throw new Error('order.json lists no literacy');
  for (const g of Object.keys(j.subjects.literacy)) {
    const list = j.subjects.literacy[g];
    if (POINTS.some((p) => list.includes(p.tp))) throw new Error('order.json literacy ' + g + ' lists a new point already');
    let pending = POINTS.filter((p) => p.grade === g);
    while (pending.length) {
      const next = pending.filter((p) => list.includes(p.after));
      if (!next.length) throw new Error('order: ' + pending.map((p) => p.tp + ' after ' + p.after).join(', ') + ' cannot be placed (no such literacy point of grade ' + g + ')');
      for (const p of next) list.splice(list.indexOf(p.after) + 1, 0, p.tp);
      pending = pending.filter((p) => !next.includes(p));
    }
  }
  for (const p of POINTS) if (!j.subjects.literacy[p.grade] || !j.subjects.literacy[p.grade].includes(p.tp)) throw new Error('order: ' + p.tp + ' was not placed');
  for (const tp of Object.values(JOIN)) { const g = tp.split(':')[0]; if (!j.subjects.literacy[g].includes(tp)) throw new Error('order: the joined point ' + tp + ' is not in the literacy order'); }
  out.push([f, jsonLike(raw, j)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
console.log('added ' + POINTS.length + ' teaching points (' + POINTS.filter((p) => !p.codes.length).length + ' with no national standard), ' + Object.keys(JOIN).length + ' types joined (' + Object.entries(JOIN).map(([t, p]) => t + ' -> ' + p).join(', ') + '); Texas rows for ' + POINTS.length + ' points; en overrides for the ' + Object.keys(JOIN_EN).length + ' joined points; files: ' + out.length);

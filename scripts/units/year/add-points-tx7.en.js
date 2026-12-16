#!/usr/bin/env node
/**
 * English Texas batch TX7 (2026-12-16): the teaching points of the 32 new page types K-892 to K-902, G1-898 to G1-902,
 * G2-885, G2-886 and G3-956 to G3-969 (lcs-stage-d/stage-f/curr-en/tx7: LINES-TX7.md, the Texas lines a review of the
 * checklist pages found only partly taught; the pages are Level Set yck, noindex), and the two points of TEACH.tsv,
 * where an existing page teaches a line as a lesson of its own:
 *   K:letter-or-word     K-669 task 1 (a word, a letter, a scribble): TEKS ELAR.K.2.D.iv (K-669 stays the type of
 *                        K:spoken-written-words, whose Texas row the review demoted to `prepares`)
 *   K:name-solid-shapes  K-644 level 1 (sphere, cube, cylinder, cone): Texas PreK PK4.V.C.1 (K-644 stays the type of
 *                        2:solids-in-real-life)
 * Those two points hand out a type whose home is another point: they list it as `sharedTypes` in extra-points.json
 * (build-points.js keeps it there; a type has one home).
 *
 * One point per new type. None joined: 2:avoid-waste (no English page) teaches only part of G2-885 (no replenishing)
 * and its Texas rows stay `prepares`, as the review left them; 3:prior-knowledge sets a reading goal before reading,
 * G3-957 fixes understanding while reading; 3:write-a-poem (Swedish pages, G3-756) writes one short poem, G3-961 plans and writes stanzas against a craft list; 3:poem-rhyme-simile-repetition asks for similes and one's own
 * comparisons, G3-958 for stanzas and sound devices; 3:magnet-poles and 3:choose-a-book are grade 3, their pages K.
 *
 *   Every K-3 point carries the national code that fits it honestly (CCSS, NGSS, C3, NHES; a grade up or down is said
 *   in the why) in curricula/en/crosswalk-overrides.json, else `none` says why no standard describes the page. The
 *   three pre-K points (K-895, K-896, K-644) follow batch TX6: the school row says why (`none`), the Head Start ELOF
 *   rows go into crosswalk-preschool-authored.json. Each point gets `teaches` rows to its TEKS and PK4 lines in
 *   curricula/en-tx/crosswalk-authored.json (G3-967's line D2.Geo.7.3-5 is a C3 line: its row is in the en override;
 *   en-tx says so); every other curriculum is marked "not yet read" (English-only pages). The teaching order
 *   (order.json): each new point right after the point it builds on, in the order of its subject.
 *
 *   node scripts/units/year/add-points-tx7.en.js        (refuses to run twice)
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
const REVIEW = 'curr-en TX7 2026-12-16';
const RFS = 'Reading: Foundational Skills', RL = 'Reading: Literature', RI = 'Reading: Informational Text', LANG = 'Language',
  VOC = 'Language / Vocabulary', WR = 'Writing', GEO = 'Geometry', SCI = 'Science', SS = 'Social Studies', HE = 'Health';
const TX7 = 'C:/Users/rkgen/lcs-stage-d/stage-f/curr-en/tx7';
const TYPES = require(TX7 + '/a/work/types-table.js').concat(require(TX7 + '/b/work/types-table.js'));
const C3_LINES = new Set(['D2.Geo.7.3-5']);   // a C3 line of LINES-TX7: its row is in the en override, not in en-tx
// P(point, type, strand, national codes, skill, why, after, none, extra): `after` = the point it builds on in the
// teaching order of its subject; no code: `none` says why no national standard describes the page. extra: { elof:
// [[goal, rel]], elofWhy } for a pre-K point; { shared, lines } for a point that hands out another point's type.
const P = (tp, type, strand, codes, skill, why, after, none, extra) => Object.assign({ tp, grade: tp.split(':')[0], type, strand, codes, skill, why, after, none: none || null }, extra || {});
const POINTS = [
  // ---------------------------------------------------------------- Kindergarten
  P('K:spell-blend-words', 'K-892', RFS, ['L.K.2.d'], 'Spell short-vowel words that start with a blend (crab, drum, flag, sled), one letter for each sound, and hear whether a word starts with one sound or two (sun, bus)',
    'Tracing the gray blend (c r, f l) and writing the vowel and the last letter under crib, drum, flag and sled, then writing all four sounds alone and leaving a box empty for sun and bus, spells words with VC, CVC and CCVC patterns (TEKS ELAR.K.2.C.i; CCSS L.K.2.d, spell simple words phonetically).', 'K:words-one-letter-apart'),
  P('K:problem-and-solution', 'K-893', RL, ['RL.K.3'], 'Tell the problem of a story read aloud and how it was solved, and put its main events in order (first, next, then)',
    'Listening to Kit\'s Kite and circling the kite stuck in the tree as the problem and Dad with the ladder as how it was solved, numbering the events of Max and the Mud, and drawing the problem and the solution of Ana and the Rain describes the main events, the problem and the resolution of a text read aloud (TEKS ELAR.K.7.C; CCSS RL.K.3, major events in a story).', 'K:retell-beginning-middle-end'),
  P('K:choose-a-book-and-read', 'K-894', RL, [], 'Choose a book for oneself (the cover, a topic I like, an author I know, a librarian\'s help) and read or look at it alone with the timer for a little longer each week',
    'Circling how one chose a book (the cover, a topic I like, an author I know, a librarian helped) and coloring the minutes read alone each day for one or two weeks, from 3 to 10 minutes, self-selects text and interacts independently with text for increasing periods of time (TEKS ELAR.K.4).', 'K:why-read-why-write',
    'The Common Core names no Kindergarten standard for choosing one\'s own book and reading alone for longer; RL.K.10 asks for group reading activities.'),
  P('K:my-new-words', 'K-895', VOC, [], 'Understand new words from the week\'s read-aloud (enormous, striped, prickly, frightened) by finding their pictures, and use them in a sentence and in play',
    'Circling the elephant for enormous and the zebra for striped after the read-aloud, telling a sentence with prickly, spotted and frightened, and coloring a star each time one uses furious, tiny or delighted in play understands and uses new vocabulary acquired through books, conversations and play (Texas PreK PK4.II.D.3; ELOF P-LC 6).', 'K:describe-and-say-more',
    'Using new words from a read-aloud is a goal of the Head Start ELOF (P-LC 6); the Common Core asks it of Kindergarten (L.K.6).',
    { elof: [['P-LC 6', 'teaches']], elofWhy: 'Finding the picture of a new word from the read-aloud, saying a sentence with it and using it in play is the P-LC 6 indicator of understanding and using a wide variety of words.' }),
  P('K:scientist-tools', 'K-896', SCI, [], 'Use simple science tools to learn about things: a hand lens to look closer, a balance for which is heavier, a ruler for how long, a measuring cup for how much',
    'Circling the balance for which rock is heavier, the hand lens for a tiny bug, the measuring cup for how much water and the ruler for how long a worm is, then looking at a leaf with a real hand lens and putting two things on a real balance, uses simple scientific tools to learn about objects (Texas PreK PK4.VI.A.3; ELOF P-SCI 1).', 'K:safe-scientists',
    'Using a hand lens, a balance, a ruler and a measuring cup is a goal of the Head Start ELOF (P-SCI 1); NGSS sets no Kindergarten performance expectation for using tools.',
    { elof: [['P-SCI 1', 'teaches']], elofWhy: 'Looking at a leaf through a hand lens, weighing two things on a balance and choosing the tool for a question is the P-SCI 1 indicator of observing and describing with tools.' }),
  P('K:magnets-push-and-pull', 'K-897', SCI, [], 'Guess, then test, what a magnet pulls (iron or steel: a nail, a paper clip, a safety pin) and what it does not (wood, plastic, rubber, cloth), and that two magnets push apart or pull together',
    'Circling yes for a nail, a safety pin and a bobby pin and no for a ball, a feather and an eraser, guessing and then testing with a real magnet, and circling push apart for N and N and pull together for N and S describes and predicts how a magnet interacts with various materials and how magnets can push or pull (TEKS SCI.K.7).', 'K:compare-ramps',
    'NGSS takes up magnets in grade 3 (3-PS2-3, taught by 3:what-magnets-pull); K-PS2-1 compares pushes and pulls of different strengths.'),
  P('K:light-helps-us-see', 'K-898', SCI, ['1-PS4-2'], 'Tell that we see things only when there is light: bright colors in bright light, gray and hard to see in dim light, nothing in the dark; tell what gives light (the sun, a lamp, a flashlight)',
    'Circling the sunny room where the teddy bear looks bright, the dim room where it looks gray and the dark closet where one cannot see it, and circling the sun, a lamp, a flashlight and a candle as things that give light, communicates that objects can be seen only when a light source is present and compares different amounts of light (TEKS SCI.K.8.A; NGSS 1-PS4-2, objects seen only when illuminated, a grade up).', 'K:five-senses'),
  P('K:what-is-this-place-like', 'K-899', SS, ['D2.Geo.6.K-2'], 'Name what a place is like: its land (a mountain, a hill, a plain, an island), its water (a river, a lake, the ocean), its weather, and things from the earth people use (soil, water, trees, rocks)',
    'Circling the mountain, the lake, the island and the hill the teacher names, sorting a river and the ocean as water, a hill as land, cloudy as weather and soil as a thing people use, and telling a desert town from a beach town identifies the physical characteristics of a place: landforms, bodies of water, Earth\'s resources and weather (TEKS SS.K.4.A; C3 D2.Geo.6.K-2, environmental characteristics of places).', 'K:land-and-water'),
  P('K:solve-it-in-six-steps', 'K-900', SS, [], 'Solve a class problem in six steps: name the problem, find out more, list ideas, think what is good and bad about each, choose and try one, check whether it worked',
    'Circling "only one ball" as the problem of One Ball at Recess and numbering the six steps (name the problem, find out more, list ideas, think good and bad, choose and try, check), matching a good and a bad thing to each of three ideas, and writing all six steps for The Long Line uses a problem-solving and decision-making process (TEKS SS.K.15.B, SS.1.18.B and SS.2.17.B).', 'K:fair-for-everyone',
    'C3 names the steps of solving a problem only in its dimension Taking Informed Action (D4), which the registry does not hold; no K-2 standard of its dimension 2 names them.'),
  P('K:germs-spread-vaccines-help', 'K-901', HE, ['NHES.1.2.3'], 'Tell how germs spread (dirty hands, sneezes and coughs, shared cups), the habit that stops each, and that vaccines help the body fight some germs so friends and family stay well too',
    'Circling "stops germs" for washing hands before snack, drinking from one\'s own cup and getting vaccines at the doctor\'s office and "spreads germs" for sharing a cup, matching each way germs spread to the habit that stops it, and circling true for "A vaccine helps your body fight some germs" discusses how germs are transmitted, how to prevent their spread and why immunization matters (TEKS HE.K.2.C and HE.1.2.C; NHES 1.2.3, prevent or reduce risks for illnesses).', 'K:germ-busters'),
  P('K:sharp-and-dangerous-things', 'K-902', HE, ['NHES.1.2.3'], 'Name things that can hurt (a knife, a saw, a nail, scissors, a screwdriver, a hot iron) and how (cut, poke, hit, burn), and the safe thing to do: leave it for a grown-up, tell a grown-up',
    'Circling "can hurt" for a saw, a knife and a nail and "safe" for a teddy bear and a crayon, matching a screwdriver to poke, scissors to cut, a hammer to hit and a hot iron to burn, and choosing to leave a knife for a grown-up and to tell a grown-up about broken glass names objects that may be dangerous and explains how they can harm (TEKS HE.K.10.B; NHES 1.2.3, prevent or reduce risks for injuries).', 'K:keep-away-from-harmful-things'),
  P('K:letter-or-word', null, RFS, ['RF.K.1.b'], 'Tell a printed word from a single letter (and from a scribble): a word is a group of letters with no spaces inside it (a and I, the one-letter words, come later)',
    'Sorting big cards (cat, s, mop, b) into a letter hoop and a word hoop and circling the word in each row of a word, one letter and a scribble recognizes the difference between a letter and a printed word (TEKS ELAR.K.2.D.iv; CCSS RF.K.1.b, spoken words are written with a sequence of letters).', 'K:left-to-right', null,
    { shared: ['K-669'], lines: ['ELAR.K.2.D.iv'] }),
  P('K:name-solid-shapes', null, GEO, [], 'Name the solid shapes sphere, cube, cylinder and cone, and find each in a thing of the same shape (a ball, a number cube, a can, a party hat)',
    'Feeling a ball, a block, a can and a party hat in a bag and naming them sphere, cube, cylinder and cone, drawing a line from each solid to the thing of the same shape and coloring the solids by their spoken names names at least one solid 3D shape (Texas PreK PK4.V.C.1; ELOF P-MATH 9).', 'K:draw-shapes',
    'Naming solid shapes is a goal of the Head Start ELOF (P-MATH 9); the Common Core asks it of Kindergarten (K.G.A.2), where the lesson Name the Solid Shapes of k-shapes teaches it.',
    { shared: ['K-644'], lines: ['PK4.V.C.1'], elof: [['P-MATH 9', 'teaches']], elofWhy: 'Naming a sphere, a cube, a cylinder and a cone and matching each to a ball, a number cube, a can and a party hat is the P-MATH 9 indicator of identifying and describing shapes.' }),
  // ---------------------------------------------------------------- Grade 1
  P('1:sort-by-property', 'G1-898', SCI, ['2-PS1-1'], 'Sort objects by one property at a time (shape, color, texture, size against a crayon, weight against a block on a balance) and tell the rule of a finished sort',
    'Circling round or not round for a block, an orange and a feather, red or yellow, rough, smooth or soft for a rock, a pillow and a marble, larger or smaller than a crayon and heavier or lighter than a block on a balance, and naming the rule of Sam\'s sort classifies objects by observable physical properties (TEKS SCI.1.6.A; NGSS 2-PS1-1, classify materials by their observable properties, a grade up).', '1:materials-recycling'),
  P('1:puddle-to-ocean', 'G1-899', SCI, ['2-ESS2-3'], 'Compare puddles, ponds, streams, rivers, lakes and the ocean by size, shape, color, clearness and fresh or salt water',
    'Ordering a puddle, a pond, a lake and the ocean from smallest to biggest, filling in a chart of size, shape and fresh or salt water for six bodies of water, and circling the color of the water and whether one can see the bottom of the ocean, a stream, a pond and a muddy puddle compares the properties of puddles, ponds, streams, rivers, lakes and oceans (TEKS SCI.1.10.C; NGSS 2-ESS2-3, where water is found on Earth, a grade up).', '1:rocks-soil-water-uses'),
  P('1:life-cycles-bird-mammal-fish', 'G1-900', SCI, [], 'Put the life cycles of a bird (chicken), a mammal (horse) and a fish in order and compare them: hatched from an egg or born alive, the baby\'s name, milk or no milk',
    'Numbering the stages of a fish (egg, fry, young fish, adult), a chicken and a horse (a foal born alive that drinks its mother\'s milk), and filling in a chart of how each baby is born, its name and whether it drinks milk records and describes the life cycles of a bird, a mammal and a fish (TEKS SCI.1.13.B).', '1:life-cycles',
    'NGSS takes up diverse life cycles in grade 3 (3-LS1-1); grade 1 (1-LS3-1) compares young animals with their parents.'),
  P('1:choices-when-we-buy', 'G1-901', SS, ['D2.Eco.1.K-2'], 'Tell the choices families make when they buy goods and services: a need before a want, what fits the money they have, the cheaper of two that do the same job, buy now or save',
    'Circling new shoes over a video game and milk over a toy car when a family can buy one thing, telling a good (a bag of apples) from a service (a bus ride), choosing the two things that fit $5 and $8, and choosing to save for a kite that costs more than one has identifies examples of choices families make when buying goods and services (TEKS SS.1.8.C; C3 D2.Eco.1.K-2, scarcity makes us decide).', '1:prices-market'),
  P('1:symbols-of-texas-and-the-us', 'G1-902', SS, [], 'Tell the symbols of Texas (the Texas flag, the Alamo, the mockingbird, the bluebonnet) from those of the United States (its flag, the Liberty Bell, the Statue of Liberty, the bald eagle, the rose, Uncle Sam) and what each stands for',
    'Sorting the Alamo, the mockingbird and the Texas flag as Texas and the rose and the flag of the United States as the nation, checking what the Liberty Bell (freedom), the Statue of Liberty (a welcome) and the Alamo (the 1836 fight for Texas independence) stand for, and naming the bald eagle, the bluebonnet and Uncle Sam explains state and national patriotic symbols and identifies state and national birds and flowers and Uncle Sam (TEKS SS.1.13.A and SS.2.11.D).', '1:us-symbols',
    'C3 names no K-2 standard on state and national symbols; 1:us-symbols carries D2.Civ.8.K-2 for the national ones.'),
  // ---------------------------------------------------------------- Grade 2
  P('2:reduce-reuse-recycle-replant', 'G2-885', SCI, ['K-ESS3-3'], 'Tell reduce (use less), reuse (use again) and recycle (made into something new) for paper, plastic and metal, choose the better choice, and tell conserving a resource from replenishing it',
    'Circling reduce for printing on both sides, reuse for buttons in an old cookie tin and recycle for cans melted into new cans, naming paper, plastic or metal and the better choice (a cloth bag, the recycling bin), and sorting planting grass seed and compost as replenish and a short shower as conserve describes how reducing, reusing and recycling paper, plastic and metal limit human impact and identifies ways people conserve and replenish Earth\'s resources (TEKS SCI.2.11.B and SS.2.5.C; NGSS K-ESS3-3, solutions that reduce human impact, two grades down).', '2:avoid-waste'),
  P('2:people-change-the-land', 'G2-886', SS, ['D2.Geo.5.K-2'], 'Tell how people change the land (clear it, build roads and homes, farm it, drill for oil, build a dam) and why, and sort changes into building new homes, conservation and pollution',
    'Circling building homes for a field that became rows of houses, farming for grassland that became cotton, clearing land, building a dam and drilling for oil, then why people made each change (food, fuel, homes, travel), and sorting changes as building new homes, conservation or pollution identifies ways people have modified the physical environment and describes the effects of human processes in shaping the landscape (TEKS SS.2.5.A and SS.3.3.C; C3 D2.Geo.5.K-2, how human activities affect places).', '2:places-change'),
  // ---------------------------------------------------------------- Grade 3
  P('3:word-partners-in-a-text', 'G3-956', LANG, ['L.3.5.a'], 'Find antonyms, synonyms, homophones, homographs and idioms in a text, tell what each pair means there, use a homograph both ways and say an idiom in plain words',
    'Circling idiom for "under the weather", antonyms for won and lost, homographs for a tear and the tear, homophones for ate and eight and synonyms for glad and happy, writing the kind and the meaning of each numbered pair of a story, a sentence for each meaning of row and "Hold your horses" in plain words identifies, uses and explains antonyms, synonyms, idioms, homophones and homographs in a text (TEKS ELAR.3.3.D; CCSS L.3.5.a, literal and nonliteral meanings).', '3:context-clues'),
  P('3:read-mark-and-fix', 'G3-957', RI, ['RF.3.4.c'], 'Notice when understanding breaks down and fix it: reread, read on, use what I know or ask a question; mark the text as I read and correct a wrong idea with the text',
    'Circling "read on" for a word the next sentence explains, "reread" for a fact told earlier and "ask a question" for what the text does not say, marking a story in the margin (I knew this, I wonder, surprising, I reread this), writing and answering one\'s own question, and fixing a wrong idea about a camel\'s hump with words from the text monitors comprehension and makes adjustments (TEKS ELAR.3.6.I; CCSS RF.3.4.c, reread to confirm and self-correct understanding).', '3:connections-self-text-world'),
  P('3:rhyme-scheme-and-sound-devices', 'G3-958', RL, ['RL.3.5', 'RL.2.4'], 'Name the rhyme scheme of a poem (AABB, ABAB, ABCB), count its stanzas and lines, and find its sound devices: onomatopoeia, alliteration and a repeated line',
    'Writing A or B after each line of Rainy Day and circling AABB, counting its two stanzas and eight lines, naming the ABAB and ABCB schemes of two more poems, and finding the onomatopoeia (tap, buzz), the alliteration (Pancakes pile up high) and the repeated line explains rhyme scheme, sound devices and structural elements such as stanzas in a variety of poems (TEKS ELAR.3.9.B; CCSS RL.3.5, stanzas, and RL.2.4, rhymes, alliteration and repeated lines, a grade down).', '3:chapters-scenes-stanzas'),
  P('3:authors-tools', 'G3-959', RL, ['RL.3.4'], 'Tell the tool an author used (imagery, a simile, onomatopoeia) and why (to help us see, hear or feel something, to show how quiet or how fast), and write a simile of one\'s own',
    'Circling simile for "my legs felt like wet noodles", onomatopoeia for "buzz" and imagery for "hot, golden sand", checking why the author used each (to help us hear the bacon, to show how quiet it was), explaining one tool of a paragraph and rewriting "The baby was small." with a simile describes how the author\'s use of imagery, similes and onomatopoeia achieves specific purposes (TEKS ELAR.3.10.D; CCSS RL.3.4, literal and nonliteral language).', '3:literal-nonliteral'),
  P('3:first-or-third-person', 'G3-960', RL, ['RL.4.6'], 'Tell first person (I, me, my, we: the narrator is in the story) from third person (he, she, they and names: the narrator is outside), looking outside the quotation marks, and rewrite a sentence in the third person',
    'Circling first person for "We went to the county fair" and third person for "The twins, Ben and Ella, found a turtle", circling the clue words and who tells each passage, looking outside the quotation marks when a character says "I", and rewriting "I lost my mitten at recess." about Sam identifies first- and third-person point of view (TEKS ELAR.3.10.E; CCSS RL.4.6, first- and third-person narrations, a grade up).', '3:point-of-view'),
  P('3:write-poems-with-craft', 'G3-961', WR, ['L.3.3.a'], 'Plan a poem with sense words and a rhyme pattern, then write two or three stanzas (rhyming or free verse) with a title, a simile and a sound word, checked against a craft list',
    'Planning a poem with sense words (I see, I hear, I smell, I feel), finishing couplets with the bank word that rhymes and makes sense (plate, hot, asleep), and writing two or three stanzas with a simile and a sound word, rhyming or in free verse, with a title and a craft checklist composes poetry using genre characteristics and craft (TEKS ELAR.3.12.A; CCSS L.3.3.a, choose words and phrases for effect).', '3:story-endings'),
  P('3:pronoun-cases', 'G3-962', LANG, ['L.3.1.a'], 'Choose the pronoun case that fits (she or her, they or them, we or us, his) by its job: doing the action, receiving it, or showing who owns something, and fix wrong cases in a draft (Jake and me ran)',
    'Circling They, him, her and us for the blanks of The Lemonade Stand and Grandpa\'s Photos, sorting We, us, She, theirs and her as doing the action, receiving it or showing who owns it, and fixing "Jake and me ran", "Him fell", "for Jake and I" and "them gave" in the Field Day draft edits drafts for subjective, objective and possessive pronoun cases (TEKS ELAR.3.11.D.vii; CCSS L.3.1.a, the function of pronouns).', '3:possessive-nouns'),
  P('3:drought-and-flood', 'G3-963', SCI, ['3-LS4-3'], 'Tell which living things thrive, perish or move to a new place when a drought or a flood changes their home, and explain why with "because"',
    'Circling perished for the fish, moved for the ducks and thrived for the mesquite and the prickly pear in The Pond in the Drought, perished for the young corn and thrived for the crawfish in Flood on the Bayou, and explaining with "because" why the fish died describes how floods and droughts cause some organisms to thrive and others to perish or move to new locations (TEKS SCI.3.12.C; NGSS 3-LS4-3, some organisms survive well, some less well, some not at all).', '3:survive-well-or-not'),
  P('3:texas-fossils', 'G3-964', SCI, ['3-LS4-1'], 'Tell what common Texas fossils came from (dinosaur tracks at Glen Rose, the devil\'s toenail oyster, petrified palmwood, a mammoth tooth, ammonites) and what each shows Texas was like long ago',
    'Checking that a Glen Rose track came from a giant reptile that walked on mud, the devil\'s toenail from an oyster and petrified palmwood from a tree of a warm, wet forest, matching each site to a muddy shore, a shallow sea, a grassland or a forest, and writing what one site on a map of Texas tells about long ago identifies fossils as evidence of past living organisms and environments, including common Texas fossils (TEKS SCI.3.12.D; NGSS 3-LS4-1, fossils as evidence of the organisms and environments of long ago).', '3:fossils'),
  P('3:adapt-or-modify', 'G3-965', SS, ['D2.Geo.4.3-5'], 'Tell how people adapt to a desert, mountains, a wetland or the plains (adobe walls, houses on stilts, storm shelters) or modify them (canals, tunnels, levees), and compare two communities',
    'Circling mountains for a tunnel through rock, plains for rows of trees against the wind, desert for canals and wetland for houses on stilts, sorting thick adobe walls and storm shelters as adapting and levees and canals as modifying, and comparing El Paso with a Gulf Coast town identifies and compares how people in different communities adapt to or modify deserts, mountains, wetlands and plains (TEKS SS.3.3.B; C3 D2.Geo.4.3-5, how people modify and adapt to their environments).', '3:living-with-the-land'),
  P('3:why-communities-formed', 'G3-966', SS, [], 'Tell why people formed communities: security and laws, religious freedom, or material well-being (land, food, jobs), from true stories of Texas and the United States',
    'Circling material well-being for families who settled the rich soil of the Brazos River, security and laws for Stephen F. Austin\'s rules for his colony and religious freedom for the Pilgrims at Plymouth, sorting more examples and writing which reason helped one\'s own community begin identifies reasons people have formed communities (TEKS SS.3.2.A).', '3:community-builders',
    'C3 names no 3-5 standard on why people formed communities; D2.Geo.6.3-5 asks what shapes where people live.'),
  P('3:people-goods-ideas-move', 'G3-967', SS, ['D2.Geo.7.3-5'], 'Tell whether people, goods or ideas move, what helps or blocks the movement (rivers, coasts and flat land; mountains, deserts, a new language) and how a good and an idea came to our community',
    'Circling goods for the ships at the Port of Houston, people for a family moving from Mexico to San Antonio and ideas for the kolaches Czech settlers brought, circling whether a flat plain, a wide desert or a shared language helps movement or makes it harder, and writing how one good and one idea came to our community explains how cultural and environmental characteristics affect the distribution and movement of people, goods and ideas (C3 D2.Geo.7.3-5).', '3:where-people-live',
    null, { txNone: 'The TEKS of grade 3 name no line on the movement of people, goods and ideas; the C3 line D2.Geo.7.3-5 this page teaches is in the en registry (crosswalk-overrides.json).' }),
  P('3:say-no-to-unhealthy-eating', 'G3-968', HE, ['NHES.4.5.5'], 'Refuse an unhealthy eating choice in three steps (say no, give a reason, suggest something else) and tell the body part a habit affects most (milk: bones, salty chips: heart, skipped breakfast: brain)',
    'Checking "No, thanks, two is plenty. Want to dance?" for a third cupcake and "No, I need breakfast to think. Let\'s play after." for skipping breakfast, circling the body part each habit affects most (milk and yogurt: bones, salty chips: heart, a skipped breakfast: brain) and writing a refusal script describes how healthy and unhealthy behaviors affect body systems and demonstrates refusal skills in unhealthy eating situations (TEKS HE.3.8.B; NHES 4.5.5, refusal skills).', '3:say-no-walk-away'),
  P('3:respond-to-bullying', 'G3-969', HE, ['NHES.4.5.3'], 'Respond to bullying in person and online, of oneself or of others: say stop, walk away, do not answer, save, block, stand by the target, tell a trusted adult; tell bullying from an accident',
    'Circling helpful for reporting to a teacher and standing by a child who is bullied and not helpful for hitting back or sending a mean message, checking the best response to a group chat that makes fun of a classmate and to name-calling on the bus, telling bullying from an accident and writing a plan for online and in-person bullying describes how to respond effectively to bullying and cyberbullying of oneself or others (TEKS HE.3.13.A; NHES 4.5.3, ask for and offer help).', '3:kind-words-online'),
];
const linesOfType = (t) => TYPES.find((x) => x.id === t).line.split(/,\s*/);
const linesOf = (p) => p.lines || linesOfType(p.type);
const txLines = (p) => linesOf(p).filter((l) => !C3_LINES.has(l));
const PRE_K = POINTS.filter((p) => p.elof);

// ---- everything is read and checked first
const out = [];
const allPts = JSON.parse(read('frontend/content/teaching-graph/points.json')).points;
const strandMap = JSON.parse(read('frontend/content/teaching-graph/strand-map.json')).strands;
const fwNodes = JSON.parse(read('frontend/content/curricula/en/framework.json')).nodes;
const enNodes = new Set(fwNodes.map((n) => n.id));
const elofGoal = (id) => fwNodes.some((n) => n.id === id && n.f === 'elof-preschool' && n.kind === 'standard');
const txNodes = new Set(JSON.parse(read('frontend/content/curricula/en-tx/framework.json')).nodes.map((n) => n.id));
for (const p of POINTS) for (const c of p.codes) if (!enNodes.has(c)) throw new Error(c + ' is not a node of the en registry');
for (const p of POINTS) if (!p.codes.length && !p.none) throw new Error(p.tp + ': no national code and no reason');
for (const p of PRE_K) { if (p.codes.length || !p.none) throw new Error(p.tp + ': a pre-K point gives the reason of its school row (`none`), as TX6'); for (const [g, rel] of p.elof) if (!elofGoal(g) || !['teaches', 'prepares'].includes(rel)) throw new Error(p.tp + ': ' + g + ' ' + rel); }
for (const p of POINTS) if (!strandMap[p.strand]) throw new Error(p.tp + ': strand ' + p.strand);
for (const p of POINTS) for (const l of txLines(p)) if (!txNodes.has(l)) throw new Error(l + ' is not a node of the en-tx registry');
for (const p of POINTS) for (const l of linesOf(p)) if (C3_LINES.has(l) && !p.codes.includes(l)) throw new Error(p.tp + ': the C3 line ' + l + ' must be its national code');
{ // the 40 lines of LINES-TX7.md: each met by a point of the batch, except the two of line 30 (no page was built)
  const want = new Set([...fs.readFileSync(TX7 + '/LINES-TX7.md', 'utf8').matchAll(/\*\*((?:ELAR|SCI|SS|HE|PK4|D2)[^*]+)\*\*/g)].map((m) => m[1]));
  const got = new Set(POINTS.flatMap(linesOf));
  const notBuilt = ['PK4.I.B.3.a', 'PK4.I.C.4'];
  const miss = [...want].filter((x) => !got.has(x) && !notBuilt.includes(x)), extra = [...got].filter((x) => !want.has(x) && !['ELAR.K.2.D.iv', 'PK4.V.C.1'].includes(x));
  if (want.size !== 40 || miss.length || extra.length) throw new Error('lines: ' + want.size + ' wanted, missing ' + miss.join(' ') + ', extra ' + extra.join(' '));
}
const typeDir = (t) => `scripts/worksheet-gen/types/${t[0] === 'K' ? 'k' : 'g' + t[1]}`;
const typed = POINTS.filter((p) => p.type);
for (const p of typed) if (!fs.readdirSync(file(typeDir(p.type))).some((x) => x.startsWith(p.type + '-'))) throw new Error('no type file ' + p.type);
if (new Set(POINTS.map((p) => p.tp)).size !== POINTS.length || new Set(typed.map((p) => p.type)).size !== typed.length) throw new Error('a point or a type twice');
if (typed.length !== TYPES.length || TYPES.some((t) => !typed.some((p) => p.type === t.id))) throw new Error(typed.length + ' types placed; the tables have ' + TYPES.length);
for (const p of typed) if (p.grade !== (p.type[0] === 'K' ? 'K' : p.type[1])) throw new Error(p.tp + ' is not of the grade of ' + p.type);
for (const p of POINTS.filter((x) => x.shared)) for (const t of p.shared) { const home = allPts.find((x) => x.types.includes(t)); if (!home) throw new Error(t + ' has no home point'); if (home.id === p.tp) throw new Error(t + ' is at home in ' + p.tp); }
for (const p of POINTS) for (const l of linesOf(p)) if (!new RegExp('(TEKS|Texas PreK|C3)[^)]*' + l.replace(/\./g, '\\.') + '(?![.0-9A-Za-z])').test(p.why)) throw new Error(p.tp + ': the why does not name ' + l);
for (const p of POINTS) if (/[‘’“”]/.test(p.skill + p.why + (p.none || '') + (p.elofWhy || '') + (p.txNone || ''))) throw new Error(p.tp + ': curly quotation marks');
{
  const f = 'frontend/content/teaching-graph/extra-points.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points.some((x) => x.tp === p.tp) || allPts.some((x) => x.id === p.tp)) throw new Error(p.tp + ' exists: this script ran before');
    const code = p.elof ? p.elof.map((x) => x[0]).join(' / ') : p.codes.length ? p.codes.join(' / ') : 'TEKS ' + linesOf(p).join(' / ');
    j.points.push(Object.assign({ tp: p.tp, grade: p.grade, strand: p.strand, code, skill: p.skill }, p.shared ? { sharedTypes: p.shared } : {}));
  }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/teaching-graph/type-additions.json', raw = read(f), j = JSON.parse(raw);
  for (const p of typed) { if (j.types[p.type]) throw new Error(p.type + ' is listed already'); j.types[p.type] = p.tp; }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/curricula/en/crosswalk-overrides.json', raw = read(f), j = JSON.parse(raw);
  for (const p of POINTS) {
    if (j.points[p.tp]) throw new Error('en override ' + p.tp + ' exists');
    j.points[p.tp] = p.codes.length ? { rows: p.codes.map((id) => ({ id, rel: 'teaches' })), why: p.why, review: REVIEW } : { none: p.none, why: p.why, review: REVIEW };
  }
  out.push([f, jsonLike(raw, j)]);
}
{
  const f = 'frontend/content/curricula/en/crosswalk-preschool-authored.json', raw = read(f), j = JSON.parse(raw);
  for (const p of PRE_K) {
    if (j.points[p.tp]) throw new Error('preschool row of ' + p.tp + ' exists: this script ran before');
    j.points[p.tp] = { rows: p.elof.map(([id, rel]) => ({ id, rel })), why: p.elofWhy };
  }
  out.push([f, jsonLike(raw, j)]);
}
{ // Texas: a `teaches` row from each point to its TEKS and PK4 lines (the merge rule of apply-teach-tx.js); the 17 rows
  // of the TX7 mapping (review tx7-2026-12-16, on older points) stay as they are
  const f = 'frontend/content/curricula/en-tx/crosswalk-authored.json', raw = read(f), j = JSON.parse(raw);
  const mapped = Object.values(j.points).filter((x) => x.review === 'tx7-2026-12-16').length;
  if (mapped !== 17) throw new Error('en-tx holds ' + mapped + ' rows of the TX7 mapping, not 17');
  for (const p of POINTS) {
    if (j.points[p.tp]) throw new Error('en-tx: ' + p.tp + ' is authored already');
    const rows = txLines(p).map((id) => ({ id, rel: 'teaches' }));
    j.points[p.tp] = rows.length ? { rows, why: p.why, review: REVIEW } : { none: 'no TEKS line', why: p.txNone, review: REVIEW };
  }
  out.push([f, jsonLike(raw, j)]);
}
for (const loc of fs.readdirSync(file('frontend/content/curricula')).filter((d) => d !== 'en-tx' && fs.existsSync(file(`frontend/content/curricula/${d}/crosswalk-authored.json`)))) {
  const f = `frontend/content/curricula/${loc}/crosswalk-authored.json`, raw = read(f), j = JSON.parse(raw);
  const holder = j.points || j;
  for (const p of POINTS) {
    if (holder[p.tp]) throw new Error(loc + ': ' + p.tp + ' is authored already');
    holder[p.tp] = { none: 'not yet read against this curriculum', why: 'The point was added on 2026-12-16 for a new English-only lesson (Texas batch TX7); read it against this curriculum when its language gets the page.' };
  }
  out.push([f, jsonLike(raw, j)]);
}
{ // the teaching order: each new point right after the point it builds on, in the order of its subject
  const f = 'frontend/content/teaching-graph/order.json', raw = read(f), j = JSON.parse(raw);
  const subjectOf = (p) => strandMap[p.strand][1];
  for (const p of POINTS) {
    const list = (j.subjects[subjectOf(p)] || {})[p.grade]; if (!list) throw new Error('order.json lists no ' + subjectOf(p) + ' ' + p.grade);
    if (list.includes(p.tp)) throw new Error('order.json lists ' + p.tp + ' already');
  }
  let pending = POINTS.slice();
  while (pending.length) {
    const next = pending.filter((p) => j.subjects[subjectOf(p)][p.grade].includes(p.after));
    if (!next.length) throw new Error('order: ' + pending.map((p) => p.tp + ' after ' + p.after).join(', ') + ' cannot be placed');
    for (const p of next) { const list = j.subjects[subjectOf(p)][p.grade]; list.splice(list.indexOf(p.after) + 1, 0, p.tp); }
    pending = pending.filter((p) => !next.includes(p));
  }
  out.push([f, jsonLike(raw, j)]);
}
// ---- then everything is written
for (const [f, text] of out) fs.writeFileSync(file(f), text);
const by = {}; for (const p of POINTS) { const s = strandMap[p.strand][1]; by[s] = (by[s] || 0) + 1; }
console.log('added ' + POINTS.length + ' teaching points (' + Object.entries(by).map(([s, n]) => n + ' ' + s).join(', ') + '; ' + POINTS.filter((p) => !p.codes.length).length + ' with no national standard, ' + PRE_K.length + ' pre-K with ELOF rows, ' + POINTS.filter((p) => p.shared).length + ' with a shared type); Texas rows for ' + POINTS.filter((p) => txLines(p).length).length + ' points; files: ' + out.length);

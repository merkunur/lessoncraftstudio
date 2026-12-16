/**
 * tx7a-k.js — Kindergarten and pre-K of the English Texas batch TX7a (K-892 … K-896): spelling words that start with a
 * blend in sound boxes (ELAR.K.2.C.i), the problem and solution of a read-aloud story (ELAR.K.7.C), choosing a book and
 * reading alone for longer and longer (ELAR.K.4), new words from a read-aloud (PK4.II.D.3) and simple scientist tools
 * (PK4.VI.A.3). The teacher reads every box, card, question and answer aloud; the child circles, colors, writes or draws.
 * Pictures: library pictures 'theme/noun' (all color), or drawings in code 'x7art:<name>' (curr-en-tx7a-art.js).
 */
'use strict';

/* a story picture: [library picture, left, top, size] in hundredths of the square */
const P = (id, s, pics) => ({ id, s, pics });
const GIRL = 'toys/girl', KITE = 'toys/kite', OAK = 'tree/oak', DOG = 'pets/dog', BALL = 'toys/ball', BOOK = 'classroom/book';

const STORIES = [
  { id: 'kite', title: 'Kit’s Kite', problem: 1, solution: 2, panels: [
    P('kite-1', 'Kit has a new kite. She runs to the park with it.', [[GIRL, 0, 10, 80], [KITE, 58, 50, 42]]),
    P('kite-2', 'Whoosh! The wind blows the kite into a tall tree. It is stuck!', [[OAK, 0, 0, 100], [KITE, 52, 6, 34]]),
    P('kite-3', 'Kit’s dad brings a ladder. He climbs up and gets the kite down.', [[OAK, 0, 0, 78], [`tools/ladder`, 42, 22, 58], [KITE, 66, 66, 34]]),
    P('kite-4', 'Kit flies her kite far away from the trees. Up, up it goes!', [['weather/sunny', 0, 0, 36], [GIRL, 0, 40, 60], [KITE, 58, 0, 42]]),
  ] },
  { id: 'mud', title: 'Max and the Mud', problem: 1, solution: 2, panels: [
    P('mud-1', 'Max the dog plays with his ball in the yard.', [[DOG, 0, 26, 70], [BALL, 64, 56, 36]]),
    P('mud-2', 'Splash! Max jumps in a big mud puddle. Now he is all muddy!', [[DOG, 0, 0, 62], ['x7art:mud-spots', 0, 0, 62], ['x7art:mud-puddle', 36, 40, 60]]),
    P('mud-3', 'Sam fills the bathtub and gives Max a bath.', [['around the house/bathtub', 0, 30, 70], [DOG, 46, 0, 54]]),
    P('mud-4', 'Max is clean again. He takes a nap on his bed.', [['furniture/bed', 0, 34, 66], [DOG, 44, 0, 56]]),
  ] },
  { id: 'rain', title: 'Ana and the Rain', problem: 1, solution: 2, panels: [
    P('rain-1', 'Ana walks to the school bus with her backpack.', [[GIRL, 0, 22, 70], ['classroom/backpack', 62, 46, 38]]),
    P('rain-2', 'Drip, drop! It starts to rain, and Ana is getting wet.', [['weather/rainy', 36, 0, 64], [GIRL, 0, 32, 68]]),
    P('rain-3', 'Ana takes out her umbrella and opens it. Now she stays dry.', [['weather/umbrella', 34, 0, 62], [GIRL, 0, 36, 64]]),
    P('rain-4', 'Ana gets on the school bus, nice and dry.', [['vehicles/school_bus', 0, 26, 74], [GIRL, 62, 0, 38]]),
  ] },
  { id: 'lights', title: 'Mia’s Flashlight', problem: 1, solution: 2, panels: [
    P('lights-1', 'Mia reads her book in bed at night.', [['furniture/bed', 0, 36, 64], [BOOK, 58, 4, 42], ['space/moon', 0, 0, 34]]),
    P('lights-2', 'Boom! A storm comes, and the lights go out. It is too dark to read!', [['weather/thunderstorm', 0, 0, 68], [BOOK, 56, 56, 44]]),
    P('lights-3', 'Mia gets her flashlight. Now she can see the words again.', [['tools/flashlight', 0, 8, 60], [BOOK, 50, 46, 50]]),
    P('lights-4', 'In the morning, the storm is over. The sun is out!', [['weather/sunny', 18, 0, 64], ['miscellaneous/house', 0, 56, 44]]),
  ] },
  { id: 'couch', title: 'Jo’s Red Ball', problem: 1, solution: 2, panels: [
    P('couch-1', 'Jo plays catch with her red ball.', [[GIRL, 0, 16, 72], [BALL, 62, 8, 36]]),
    P('couch-2', 'Oops! The ball rolls under the couch. Jo cannot reach it.', [['around the house/couch', 0, 8, 90], [BALL, 38, 70, 30]]),
    P('couch-3', 'Jo gets a broom. She sweeps the ball out from under the couch.', [['around the house/couch', 0, 0, 70], ['around the house/broom', 56, 18, 44], [BALL, 26, 70, 30]]),
    P('couch-4', 'Jo and her dog play catch in the yard.', [[GIRL, 0, 20, 62], [DOG, 54, 46, 46], [BALL, 46, 0, 30]]),
  ] },
  { id: 'shelf', title: 'The Dinosaur Book', problem: 1, solution: 2, panels: [
    P('shelf-1', 'Ben loves dinosaurs. He takes his backpack to the library.', [['toys/dinosaur', 0, 24, 66], ['classroom/backpack', 58, 48, 42]]),
    P('shelf-2', 'The dinosaur book is on the top shelf. Ben cannot reach it.', [['classroom/shelf', 0, 12, 88], [BOOK, 30, 0, 36]]),
    P('shelf-3', 'Ben asks the librarian for help. She gets the book down for him.', [['classroom/librarian', 0, 0, 74], [BOOK, 60, 56, 40]]),
    P('shelf-4', 'Ben reads all about dinosaurs at home.', [[BOOK, 0, 34, 62], ['toys/dinosaur', 46, 0, 54]]),
  ] },
];

/* the tools of a scientist (pre-K) */
const LENS = 'x7art:lens=hand lens', BAL = 'x7art:balance=balance', RULER = 'classroom/ruler=ruler', CUP = 'x7art:mcup=measuring cup';
const BUG = 'insects and bugs/ladybug', ANT = 'insects and bugs/ant', ROCKS = ['beach/rock', 'camping/rock'], WORM = 'insects and bugs/worm', JUG = 'kitchen tools/jug', LEAF = 'spring/leaf',
  APPLE = 'fruits/apple', FEATHER = 'easter/feather', FLOWER = 'flowers/sunflower', SAND = 'summer/sand', PAIL = 'beach/bucket';
/** each question with the thing it is about (cue pictures: the teacher reads the question, the child sees the thing) */
const TOOL_JOBS = [
  { q: 'Which tool helps us look closer at a tiny bug?', cue: [BUG], right: LENS, wrong: [RULER] },
  { q: 'Which tool tells us which rock is heavier?', cue: ROCKS, right: BAL, wrong: [CUP] },
  { q: 'Which tool tells us how long a worm is?', cue: [WORM], right: RULER, wrong: [LENS] },
  { q: 'Which tool tells us how much water we pour?', cue: [JUG], right: CUP, wrong: [LENS] },
  { q: 'Which tool helps us see the tiny lines on a leaf?', cue: [LEAF], right: LENS, wrong: [CUP] },
  { q: 'Which tool tells us if the apple or the feather is heavier?', cue: [APPLE, FEATHER], right: BAL, wrong: [RULER] },
  { q: 'Which tool tells us how tall our sunflower is?', cue: [FLOWER], right: RULER, wrong: [BAL] },
  { q: 'Which tool tells us how much sand fits in the pail?', cue: [SAND, PAIL], right: CUP, wrong: [LENS] },
];

module.exports = {
  /* ---------------------------------------------------------------- k-short-vowels-and-cvc-words */
  'K-892': {
    lines: 'ELAR.K.2.C.i spelling words with VC, CVC, and CCVC;',
    teach: 'Say each picture’s name slowly and stretch the sounds: /f/ /r/ /ŏ/ /g/. The children touch one box for each sound they hear, then write one letter in each box. A word that starts with a blend has two sounds before the vowel, so it needs two boxes there. Level 1: trace the two gray letters of the blend, then write the vowel and the last sound. Level 2: only the first letter is printed. Level 3: all the boxes are empty, and two short words (three sounds) are mixed in: the child listens for one sound or two at the start. Every row has four boxes, so the boxes never tell how many sounds a word has: a word with three sounds leaves the last box empty.',
    note: 'Say each word for the children (the “Read aloud” list above), so that every child spells the same word for each picture. Every word has a short vowel and one letter for each sound; none has a digraph such as sh or ck.',
    sensitive: false,
    plan: { 1: ['x7sbox1:6'], 2: ['x7sbox2:6'], 3: ['x7sbox3:6'] },
    x7sbox1: { lead: 'Trace the gray letters. Write the other two sounds.', trace: 2, ccvc: null },
    x7sbox2: { lead: 'Write one letter in each box.', trace: 1, ccvc: null },
    x7sbox3: { lead: 'Write one letter for each sound. Leave a box empty if the word has fewer sounds.', boxes: 4, trace: 0, ccvc: null, cvcN: 2, cvc: [
      ['pets/cat', 'cat'], ['weather/sun', 'sun'], ['farm animals/pig', 'pig'], ['vehicles/bus', 'bus'], ['clothing/hat', 'hat'], ['pets/dog', 'dog'],
      ['furniture/bed', 'bed'], ['classroom/map', 'map'], ['around the house/mop', 'mop'], ['camping/log', 'log'], ['vehicles/van', 'van'], ['around the house/fan', 'fan'],
    ] },
  },

  /* ---------------------------------------------------------------- k-reading-stories */
  'K-893': {
    lines: 'ELAR.K.7.C describe the elements of plot development, including the main events, the problem, and the resolution for texts read aloud with adult assistance; and',
    teach: 'Read the story aloud twice, pointing to each picture. Then ask: “What went wrong in the story? That is the problem.” and “How did they fix it? That is how the problem was solved.” Level 1: the four pictures stand in order with their sentences; the child circles the picture that shows the problem, then the one that shows how it was solved. Level 2: the pictures are mixed up; the child numbers the first three events 1, 2, 3, then circles the problem and the solution. Level 3: the child numbers all four pictures, then draws the problem and the solution; write the child’s words under each drawing.',
    note: 'In every story the problem picture shows only the problem, and the next picture shows how it was solved. If a child picks the last picture for “how it was solved”, ask: “Which picture shows them fixing it?”',
    sensitive: false,
    stories: STORIES,
    plan: { 1: ['x7strip', 'x7prob1:2'], 2: ['x7text', 'x7ord1:3', 'x7prob2:3'], 3: ['x7text', 'x7ord2:4', 'x7two'] },
    x7prob1: { lead: 'Listen. Circle the right picture.', askProblem: 'Which picture shows the problem?', askSolution: 'Which picture shows how the problem was solved?' },
    x7prob2: { lead: 'Listen. Circle the right picture.', askProblem: 'Which picture shows the problem?', askSolution: 'Which picture shows how the problem was solved?' },
    x7ord1: { leads: { 3: 'What happened first, next and then? Write {n} in the boxes.' } },
    x7ord2: { leads: { 4: 'Put the story in order. Write {n} in the boxes.' } },
    x7two: { lead: 'Draw the problem. Then draw how it was solved.', labels: ['The problem', 'How it was solved'] },
  },

  /* ---------------------------------------------------------------- k-talking-about-books */
  'K-894': {
    lines: 'ELAR.K.4 The student reads grade-appropriate texts independently. The student is expected to self-select text and interact independently with text for increasing periods of time.',
    teach: 'This page stays in the child’s book box for one or two weeks. First, talk about how readers choose a book: the cover looks interesting, it is about something they like, they know the author, or the librarian helped them find it. The child circles how they chose. Each day of reading on their own, set a timer for the minutes the star shows (the goal grows in week 2). Afterward the child colors the little book, colors one box for each minute read (Level 3: one bigger box for every 2 minutes), and circles a face: I liked it, it was OK, or I did not like it.',
    note: 'This is a record page: there is no right or wrong answer. Check that the child chose the book and looked at it or read it alone for the time. A child who stops early colors only the minutes read; praise the minutes, not the goal.',
    sensitive: false,
    performance: true,
    plan: { 1: ['x7why1', 'x7log', 'x7fav1'], 2: ['x7why1', 'x7log'], 3: ['x7why2', 'x7log', 'x7fav2'] },
    x7why1: { lead: 'How did you choose your book? Circle.', accept: 'any way the child chose, circled (one or more)', ways: [['classroom/book', 'the cover'], ['toys/dinosaur', 'a topic I like'], ['occupations/author', 'an author I know'], ['classroom/librarian', 'a librarian helped']] },
    x7why2: { pic: 52, lead: 'How did you choose your book? Circle. Tell your teacher why.', accept: 'any way the child chose, circled (one or more), and the reason told', ways: [['classroom/book', 'the cover'], ['toys/dinosaur', 'a topic I like'], ['occupations/author', 'an author I know'], ['classroom/librarian', 'a librarian helped']] },
    x7log: { lv: {
      1: { lead: 'My reading week. Read with the timer, then color.', weeks: [3], max: 5, cw: 42, rh: 52, face: 38, book: 42, day: 18, accept: 'one row a day: the book colored, one box colored for each minute read, a face circled' },
      2: { lead: 'My two reading weeks. Read with the timer, then color and write.', weeks: [3, 5], max: 5, cw: 34, rh: 40, face: 30, title: true, accept: 'one row a day: the book colored, the minutes colored, the first word of the book’s title copied, a face circled' },
      // level 3: the two weeks side by side; five big boxes a day, one box for every 2 minutes (6 minutes a day, then 10)
      3: { lead: 'My two reading weeks. Read with the timer. Color one box for every 2 minutes.', weeks: [6, 10], per: 2, max: 5, cols: true, cw: 30, rh: 38, face: 22, book: 22, day: 15, accept: 'one row a day: the book colored, one box colored for every 2 minutes read (3 boxes a day in week 1, 5 in week 2), a face circled' },
    } },
    x7fav1: { lead: 'Draw the cover of the book you liked best.', h: 110, accept: 'any drawing of a book the child read this week' },
    x7fav2: { lead: 'My favorite book this week: draw it.', h: 220, w: 360, sentence: true, accept: 'a drawing of the child’s favorite book, or one sentence about it said aloud and written by the teacher' },
  },

  /* ---------------------------------------------------------------- p-theme-zoo (pre-K) */
  'K-895': {
    lines: 'PK4.II.D.3 Child consistently understands (receptive) and uses (expressive) new vocabulary acquired through books, conversations, and play.',
    teach: 'Read the little story on this page aloud (it stands under “Read aloud”). Stop at each new word, say what it means, and show it with your body: stretch your arms wide for enormous, yawn for sleepy. Then read each word card: the child says the word, then circles the picture that shows it. Level 2: each child tells a sentence with the word; write it on the line. Level 3: during the week, color a star each time you hear the child use the word in play or talk.',
    note: 'Pre-K: the child does not read the words; you read them. The sentence the child tells is recorded, not graded: any sentence that uses the word with its meaning is a success. Use the words again at the zoo center and with the block zoo.',
    sensitive: false,
    vsets: [
      { book: 'Ellie Visits the Zoo', story: 'Ellie and her dad go to the zoo. First they see an elephant. It is enormous, so very big! Next they see a zebra. Its coat is striped, with black and white stripes. At the end of the day, Ellie is sleepy. She yawns all the way home.', words: [
        { w: 'enormous', means: 'very, very big', right: 'zoo animals/elephant', wrong: 'pets/mouse' },
        { w: 'striped', means: 'with long lines of color', right: 'zoo animals/zebra', wrong: 'zoo animals/hippopotamus' },
        { w: 'sleepy', means: 'so tired you want to sleep', right: 'emotions/tired', wrong: 'emotions/excited' },
      ] },
      { book: 'Pip the Porcupine', story: 'Pip the porcupine is prickly. His back is covered with sharp quills. One day a leopard walks by. Its fur is spotted, with dark spots all over. Pip is frightened! When Pip is scared, he raises his sharp quills. The leopard just walks away, and Pip feels safe again.', words: [
        { w: 'prickly', means: 'covered with sharp points', right: 'forest creatures/porcupine', wrong: 'zoo animals/panda' },
        { w: 'spotted', means: 'covered with spots', right: 'zoo animals/leopard', wrong: 'zoo animals/zebra' },
        { w: 'frightened', means: 'scared', right: 'emotions/scared', wrong: 'emotions/happy' },
      ] },
      { book: 'Gus Finds His Ball', story: 'Gus the lion cannot find his ball. He is furious! He stomps and roars. A tiny ant comes by. “Look under the tree,” says the ant. There is the ball! Now Gus is delighted. He smiles and plays all day.', words: [
        { w: 'furious', means: 'very, very angry', right: 'emotions/angry', wrong: 'emotions/happy' },
        { w: 'tiny', means: 'very, very small', right: 'insects and bugs/ant', wrong: 'zoo animals/elephant' },
        { w: 'delighted', means: 'very happy', right: 'emotions/happy', wrong: 'emotions/sad' },
      ] },
    ],
    // a size word is shown by size: the elephant always stands beside a small child, the ant always sits on a shoe
    scenes: {
      'zoo animals/elephant': [['zoo animals/elephant', 20, 18, 82], [GIRL, 0, 62, 38]],
      'insects and bugs/ant': [['clothing/shoe', 0, 4, 96], ['insects and bugs/ant', 30, 9, 26]],
    },
    plan: { 1: ['x7vocab1:2', 'draw1'], 2: ['x7vocab2:3'], 3: ['x7vocab3:3', 'draw2'] },
    x7vocab1: { lead: 'New words from our story. Listen. Circle the picture that shows the word.', size: 130 },
    x7vocab2: { lead: 'New words from our story. Circle the picture. Then tell a sentence with the word.', size: 96, say: true },
    x7vocab3: { lead: 'New words from our story. Circle the picture. Color a star each time you use the word.', size: 88, stars: true },
    draw1: { frames: [{ prompt: 'Draw one of the new words. Tell your teacher which word it is.', accept: 'any drawing that shows one of the page’s new words, named by the child', h: 150 }] },
    draw2: { frames: [{ prompt: 'Draw yourself using one of the new words when you play.', caption: 'Your teacher writes what you said:', accept: 'any drawing of the child at play, with a sentence that uses one of the new words', h: 130 }] },
  },

  /* ---------------------------------------------------------------- p-theme-bugs (pre-K) */
  'K-896': {
    lines: 'PK4.VI.A.3 Child uses simple scientific tools to learn about objects.',
    teach: 'Put a real hand lens, a pan balance, a ruler and a measuring cup on the science table. Show what each one does: the hand lens makes things look bigger, the balance shows which thing is heavier (that side goes down), the ruler shows how long something is, the measuring cup shows how much we pour. Read each question aloud; the child circles the tool. Level 2: the child uses a real hand lens and a real balance, then draws what they found. Level 3: one question for each tool, three tools to choose from.',
    note: 'Pre-K: read every question aloud (they stand under “Read aloud”); the child answers with the pictures. Let each child hold and try every tool before the page, and talk about what they find: “It looks bigger! This side went down!”',
    sensitive: false,
    plan: { 1: ['x7tools', 'x7tq1:4'], 2: ['x7lens', 'x7bal', 'x7tq2:2'], 3: ['x7tq3:4', 'draw'] },
    x7tools: { lead: 'Scientists use tools. Listen to the name of each tool.', tools: [LENS, BAL, RULER, CUP] },
    x7tq1: { lead: 'Listen to each question. Circle the tool.', size: 84, cue: 84, items: TOOL_JOBS },
    x7tq2: { lead: 'Listen to each question. Circle the tool.', size: 84, cue: 84, items: TOOL_JOBS },
    x7tq3: { lead: 'Listen to each question. Circle the tool that helps us find out.', size: 76, cue: 76, items: [
      { q: 'Which rock is heavier? Which tool tells us?', cue: ROCKS, right: BAL, wrong: [RULER, LENS, CUP] },
      { q: 'Which is heavier, the apple or the feather? Which tool tells us?', cue: [APPLE, FEATHER], right: BAL, wrong: [RULER, LENS, CUP] },
      { q: 'What does an ant’s leg look like up close? Which tool helps us see?', cue: [ANT], right: LENS, wrong: [BAL, CUP, RULER] },
      { q: 'What do the lines on a leaf look like up close? Which tool helps us see?', cue: [LEAF], right: LENS, wrong: [BAL, CUP, RULER] },
      { q: 'How long is the worm? Which tool tells us?', cue: [WORM], right: RULER, wrong: [LENS, BAL, CUP] },
      { q: 'How tall is our sunflower? Which tool tells us?', cue: [FLOWER], right: RULER, wrong: [LENS, BAL, CUP] },
      { q: 'How much water do we pour into the jug? Which tool tells us?', cue: [JUG], right: CUP, wrong: [RULER, LENS] },
      { q: 'How much sand do we put in the pail? Which tool tells us?', cue: [SAND, PAIL], right: CUP, wrong: [RULER, LENS] },
    ] },
    x7lens: { lead: 'Look at a leaf or a bug with a hand lens. Draw what you see, big!', accept: 'any big drawing of a leaf or a bug looked at with a hand lens' },
    x7bal: { lead: 'Put two things on a balance. Draw them. Circle the thing that went down.', accept: 'the two things the child put on the balance drawn, with the heavier one (the side that went down) circled' },
    draw: { frames: [{ prompt: 'Choose a tool. Use it on something in our room. Draw what you found out.', caption: 'Your teacher writes what you found out:', accept: 'any drawing of a tool used on a real thing, with what the child found out (bigger, heavier, longer, how much) told to the teacher', h: 110 }] },
  },
};

// K-892: the blend words (one-syllable, short vowel, one letter for each sound, a picture the child names one way)
const CCVC = [['beach/crab', 'crab'], ['furniture/crib', 'crib'], ['music/drum', 'drum'], ['4th of July/flag', 'flag'], ['spring/frog', 'frog'], ['fruits/plum', 'plum'], ['winter/sled', 'sled']];
for (const k of ['x7sbox1', 'x7sbox2', 'x7sbox3']) module.exports['K-892'][k].ccvc = CCVC;

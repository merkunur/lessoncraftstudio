/**
 * tx3-g1.js — Grade 1 of the English Texas batch TX3 (G1-860 … G1-877): math TEKS 111.3 and science TEKS 112.3.
 * The child reads. Facts are teacher-confirmable; the numbers of the math parts come from the seed (curr-en-tx3.js
 * computes every key).
 */
'use strict';
const PEOPLE = [{ n: 'Maya', p: 'She' }, { n: 'Leo', p: 'He' }, { n: 'Ana', p: 'She' }, { n: 'Ben', p: 'He' }, { n: 'Mia', p: 'She' }, { n: 'Sam', p: 'He' }];
module.exports = {
  'G1-860': {
    subject: 'math',
    lines: '1.3.E explain strategies used to solve addition and subtraction problems up to 20 using spoken words, objects, pictorial models, and number sentences.',
    teach: 'Each fact comes with a picture of one strategy: a ten-frame that makes a ten, two rows that show a double, or hops on a number line. The child solves the fact and names the strategy the picture shows. Ask: “How does the picture help?”',
    note: 'Make a ten: 8 + 5 = 8 + 2 + 3 = 13. Use a double: 6 + 7 = 6 + 6 + 1 = 13. Count on or back: start at the bigger number and hop. On level 3 any correct way is right.',
    plan: { 1: ['learn', 'strat'], 2: ['strat'], 3: ['strat'] },
    learn: { title: 'Ways to solve', lines: ['Make a ten: 8 + 5 = 8 + 2 + 3.', 'Use a double: 6 + 7 = 6 + 6 + 1.', 'Count on or count back with hops.'] },
    strat: {
      lead: 'Solve each fact. Circle the strategy the picture shows.',
      lv: {
        1: { models: ['ten', 'double', 'on'] },
        2: { models: ['ten', 'double', 'on', 'back'] },
        3: { models: ['ten', 'back', 'own', 'own'], lead: 'Solve each fact. Name the strategy, or circle your own way and draw it.' },
      },
    },
  },

  'G1-861': {
    subject: 'math',
    lines: '1.3.F generate and solve problem situations when given a number sentence involving addition or subtraction of numbers within 20.',
    teach: 'Read a number sentence together and tell a story that fits it. Then the child chooses the story that fits each sentence, and writes stories of their own.',
    note: 'A story fits when it uses the same numbers and the same action: putting together or adding to for +, taking away or comparing for −.',
    plan: { 1: ['learn', 'storyfit'], 2: ['storyfit'], 3: ['storyfit'] },
    learn: { title: 'A story for a number sentence', lines: ['8 + 3 = 11: Ben has 8 shells. He finds 3 more. Now he has 11.', '9 − 4 = 5: Ana has 9 grapes. She eats 4. She has 5 left.'] },
    storyfit: {
      lead: 'Check the story that fits each number sentence.',
      people: PEOPLE,
      stories: [
        { add: '{N} has {a} stickers. {P} gets {b} more. How many does {p} have now?', sub: '{N} has {a} stickers. {P} gives away {b}. How many are left?' },
        { add: '{N} sees {a} birds. Then {b} more birds come. How many birds are there?', sub: '{N} sees {a} birds. Then {b} birds fly away. How many birds are left?' },
        { add: '{N} picks {a} apples. Then {p} picks {b} more. How many apples are there?', sub: '{N} picks {a} apples. {P} gives {b} to a friend. How many are left?' },
        { add: '{N} has {a} blocks. {P} adds {b} more to the tower. How many blocks are in it?', sub: '{N} has {a} blocks in a tower. {b} blocks fall off. How many are still in it?' },
        { add: 'There are {a} kids on the bus. {b} more kids get on. How many kids are on the bus?', sub: 'There are {a} kids on the bus. {b} kids get off. How many kids are still on it?' },
        { add: '{N} reads {a} pages. Then {p} reads {b} more pages. How many pages in all?', sub: 'A book has {a} pages. {N} has read {b}. How many pages are left?' },
      ],
      lv: {
        1: { fit: 3, own: 0, ops: ['+', '−'], range: 20 },
        2: { fit: 2, own: 1, ops: ['+', '−'], range: 20, lead: 'Check the story that fits. Then write your own story and solve it.' },
        3: { fit: 1, own: 2, mid: true, ops: ['+', '−'], range: 20, lead: 'Check the story that fits. Then write your own stories and solve them.' },
      },
    },
  },

  'G1-862': {
    subject: 'math',
    lines: '1.7.C measure the same object/distance with units of two different lengths and describe how and why the measurements differ.',
    teach: 'Measure one object twice: with cubes and with paper clips (or craft sticks). Ask: “Why did we need more cubes?” The child counts both rows of units, then tells which unit was needed more (or fewer) of and why.',
    note: 'The shorter the unit, the more of it you need. Units lie end to end with no gaps, from one end of the object to the other.',
    plan: { 1: ['learn', 'msr'], 2: ['msr'], 3: ['msr', 'write'] },
    learn: { title: 'Two units, two numbers', lines: ['Lay the units end to end, with no gaps.', 'A short unit: you need more of it.', 'A long unit: you need fewer of it.'] },
    msr: {
      lead: 'Count the units in each row. Write the numbers.',
      why: [
        { s: 'Ana measured a ribbon with cubes and with craft sticks. She needed more cubes. Why?', right: 'A cube is shorter than a craft stick.', wrong: ['A cube is longer than a craft stick.', 'The ribbon got longer while she measured it.'] },
        { s: 'Ben measured a pencil with paper clips and with craft sticks. He needed fewer craft sticks. Why?', right: 'A craft stick is longer than a paper clip.', wrong: ['A craft stick is shorter than a paper clip.', 'He measured a different pencil the second time.'] },
        { s: 'Mia measured a straw with cubes and with paper clips. She got two different numbers. Why?', right: 'The cubes and the clips are not the same length.', wrong: ['She made a mistake when she counted the cubes.', 'The straw changed size between the two tries.'] },
      ],
      lv: {
        1: { n: 2, pairs: ['cube/clip', 'cube/stick', 'clip/stick'], ask: 'more', px: 20, maxW: 520, maxK: 6, lead: 'Count the units in each row. Then circle the unit it took more of.' },
        2: { n: 2, pairs: ['cube/clip', 'cube/stick', 'clip/stick'], ask: 'fewer', why: true, px: 20, maxW: 520, maxK: 6, lead: 'Count the units in each row. Then circle the unit it took fewer of.' },
        3: { n: 2, pairs: ['cube/stick', 'clip/stick'], ask: 'fewer', px: 18, maxW: 540, maxK: 7, lead: 'Count the units. Circle the unit it took fewer of.' },
      },
    },
    write: {
      frames: [
        { prompt: 'Look at row 1. Write why you needed fewer of one unit than the other.', accept: 'the craft stick is longer than the other unit, so fewer craft sticks cover the same length (the shorter unit is needed more times)', rows: 2 },
        { prompt: 'Look at row 2. Write why the two numbers are different.', accept: 'the units are different lengths: the craft stick is longer, so fewer craft sticks cover the same length, and more of the shorter unit', rows: 2 },
      ],
    },
  },

  'G1-863': {
    subject: 'math',
    lines: '1.6.C create two-dimensional figures, including circles, triangles, rectangles, and squares, as special rectangles, rhombuses, and hexagons.',
    teach: 'Make shapes on a geoboard or dot paper. Talk about why a square is a special rectangle (4 square corners and 4 equal sides) and a special rhombus (4 equal sides and 4 square corners). The child finds shapes by their sides and draws shapes on the dots.',
    note: 'Any drawing with the right number of straight sides, closed, is right. A circle on dot paper is drawn freehand around one dot.',
    plan: { 1: ['learn', 'shapes'], 2: ['shapes', 'choose:2'], 3: ['shapes', 'choose:2'] },
    learn: { title: 'Sides and vertices', lines: ['A side is a straight line. A vertex is a corner.', 'A square is a special rectangle: all 4 sides are the same length.', 'A hexagon has 6 sides and 6 vertices.'], pic: 'art:hexagon' },
    shapes: {
      lead: 'Find each shape and circle its name. Then draw on the dot paper.',
      lv: {
        1: { clue: 3, set: ['triangle', 'square', 'rectangle', 'hexagon'], draw: 2 },
        2: { clue: 2, set: ['triangle', 'rhombus', 'hexagon', 'pentagon'], draw: 2, dotH: 110 },
        3: { clue: 2, set: ['triangle', 'rhombus', 'hexagon', 'octagon'], draw: 3, dotH: 110 },
      },
      draws: [
        [{ prompt: 'Draw a square.', accept: 'a square: 4 equal sides and 4 square corners' }, { prompt: 'Draw a hexagon.', accept: 'any closed shape with 6 straight sides' }, { prompt: 'Draw a triangle.', accept: 'any closed shape with 3 straight sides' }],
        [{ prompt: 'Draw a rectangle that is not a square.', accept: 'a rectangle with 2 long and 2 short sides' }, { prompt: 'Draw a rhombus.', accept: 'any shape with 4 equal straight sides' }, { prompt: 'Draw a circle around a dot.', accept: 'a round closed curve' }],
      ],
    },
    choose: {
      lead: 'Read each question. Circle the best answer.',
      items: [
        { s: 'A square has 4 square corners.', q: 'Why is a square a special rectangle?', right: 'All 4 sides are the same length.', wrong: ['It has only 3 sides.', 'It has no corners at all.'] },
        { s: 'A rhombus has 4 sides.', q: 'What is true about its sides?', right: 'All 4 sides are the same length.', wrong: ['It has 3 long sides.', 'It has 6 short sides.'] },
        { s: 'A rectangle has 4 square corners.', q: 'What is true about its sides?', right: 'Opposite sides are the same length.', wrong: ['It has 5 sides.', 'It has no straight sides.'] },
        { s: 'A hexagon is a flat shape.', q: 'How many sides does it have?', right: '6 sides', wrong: ['5 sides', '8 sides'] },
        { s: 'A triangle is a flat shape.', q: 'How many vertices does it have?', right: '3', wrong: ['4', '6'] },
        { s: 'A circle is a flat shape.', q: 'How many straight sides does it have?', right: '0', wrong: ['1', '4'] },
        { s: 'A square and a rhombus both have 4 equal sides.', q: 'Which one always has 4 square corners?', right: 'a square', wrong: ['a rhombus', 'a triangle'] },
      ],
    },
  },

  'G1-864': {
    subject: 'math',
    lines: '1.9.D consider charitable giving.',
    teach: 'Talk about three things we can do with money: spend it, save it, or give it to help others. Read the cards together. Ask: “Who does this help?”',
    note: 'Charitable giving is giving money, things or time to help others, such as a food bank, an animal shelter or a neighbor in need.',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:4', 'choose:2'], 3: ['sort:3', 'choose:2', 'write'] },
    learn: { title: 'Spend, save, or give', lines: ['Spend: buy something now.', 'Save: keep money for later.', 'Give: help others with money, things or time.'], pic: 'accessories/wallet' },
    sort: {
      cols: ['spend', 'save', 'give'], chips: true,
      lead: 'Read each card. Circle “spend,” “save” or “give.”',
      cards: [
        ['Buy a snack at the fair.', 0, null],
        ['Buy a new book at the store.', 0, null],
        ['Pay for a ticket to the movies.', 0, null],
        ['Buy a ball at the toy store.', 0, null],
        ['Put $2 in your piggy bank for a bike.', 1, null],
        ['Keep your birthday money for later.', 1, null],
        ['Put money in the bank for a new game.', 1, null],
        ['Keep $1 each week for a big toy.', 1, null],
        ['Give $1 to help the animal shelter.', 2, null],
        ['Bring a can of soup for the food drive.', 2, null],
        ['Give your old coat to a coat drive.', 2, null],
        ['Put coins in a box to help a sick child.', 2, null],
      ],
    },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'The animal shelter needs help.', q: 'Which one is a way to give?', right: 'Donate old towels for the dogs.', wrong: ['Buy a new toy for yourself at the store.', 'Save for a video game.'], g: 'shelter' },
        { s: 'A family lost their home in a flood.', q: 'Which one is charitable giving?', right: 'Give clothes to the family.', wrong: ['Buy a big bag of candy for yourself.', 'Keep all of your money.'], g: 'flood' },
        { s: 'Your class has a food drive.', q: 'How can you help?', right: 'Bring a can of soup.', wrong: ['Eat your lunch fast.', 'Buy a new game.'], g: 'food' },
        { s: 'Mia gives $1 to the food bank.', q: 'Why does she give?', right: 'to help people who need food', wrong: ['to get a new toy for herself', 'to buy a snack for later'], g: 'why' },
        { s: 'You can give without money.', q: 'Which one is giving your time?', right: 'Help pick up trash at the park.', wrong: ['Stay home and watch TV all afternoon.', 'Buy a new ball at the store.'], g: 'time' },
        { s: 'Leo has $5.', q: 'Which choice is giving?', right: 'He puts $1 in the toy drive box.', wrong: ['He spends all $5 on a toy car for himself.', 'He keeps all $5 in his bank.'], g: 'leo' },
      ],
    },
    write: {
      frames: [
        { prompt: 'You get $10. How much will you spend, save and give? Who will you help?', accept: 'any three amounts that add to $10, with a giving amount and someone it helps', rows: 2 },
        { prompt: 'Write one way you could give to help others. Who would it help?', accept: 'any way to give money, things or time, and who it helps', rows: 2 },
      ],
    },
  },

  'G1-865': {
    subject: 'math',
    lines: '1.2.A recognize instantly the quantity of structured arrangements.',
    teach: 'Cover the page. Show one picture for two seconds, then cover it again. Ask: “How many? How did you see it?” Then the child writes the number and circles how they saw it.',
    note: 'Children see a full row of 5 or a full ten-frame of 10 at once, then add the rest. “5 and 3” on a ten-frame means a full row of 5 and 3 more.',
    plan: { 1: ['learn', 'quick'], 2: ['quick'], 3: ['quick'] },
    learn: { title: 'Quick looks', lines: ['A full ten-frame is 10. A full row is 5.', 'Look fast. Do not count one by one.', 'Tell how you saw it: “5 and 3 is 8.”'] },
    quick: {
      lead: 'Look quickly. Write how many. Circle how you saw it.',
      lv: {
        1: { n: 4, kinds: ['frame', 'dice'] },
        2: { n: 4, kinds: ['frame', 'double', 'twodice', 'dice'] },
        3: { n: 4, kinds: ['frame', 'double'], ask: 'more', lead: 'Look quickly. Write how many. Then circle how many more make 10 or 20.' },
      },
    },
  },

  'G1-866': {
    subject: 'math',
    lines: '1.5.A recite numbers forward and backward from any given number between 1 and 120.',
    teach: 'Count aloud forward and backward from different numbers, with the hundreds chart in view. Then the child fills in the missing numbers on each strip, reading the arrow to count on or count back.',
    note: 'Watch the new ten: 29, 30, 31 forward and 41, 40, 39 back. After 100 the numbers go 101, 102 … up to 120.',
    plan: { 1: ['learn', 'countstrip'], 2: ['countstrip'], 3: ['countstrip'] },
    learn: { title: 'Count on, count back', lines: ['Count on: 38, 39, 40, 41.', 'Count back: 72, 71, 70, 69.', 'After 100: 99, 100, 101, 102.'] },
    countstrip: {
      lead: 'Fill in the missing numbers.',
      lv: {
        1: { n: 5, lo: 3, hi: 60, blanks: 2 },
        2: { n: 6, lo: 40, hi: 114, blanks: 3, decade: true },
        3: { n: 6, cross: 100, reach: true, blanks: 4 },
      },
    },
  },

  'G1-867': {
    subject: 'science',
    lines: 'SCI.1.1.C identify, describe, and demonstrate safe practices during classroom and field investigations as outlined in Texas Education Agency-approved safety standards.',
    teach: 'Before the sound investigations, read each card together and act out the safe ones. The child circles “safe” or “not safe.”',
    note: 'Sound tests use rubber bands, drums, jars of water and tuning forks: goggles for rubber bands, gentle taps, walk with glass, never put anything in an ear.',
    plan: { 1: ['learn', 'sort:5'], 2: ['sort:4', 'pick:2'], 3: ['sort:4', 'order'] },
    learn: { title: 'Safe sound tests', lines: ['Wear goggles when you stretch rubber bands.', 'Never put anything in your ear.', 'Cover your ears when a sound is too loud.'], pic: 'accessories/goggles' },
    sort: {
      cols: ['safe', 'not safe'], chips: true,
      lead: 'Read each card. Circle “safe” or “not safe.”',
      cards: [
        ['Wear goggles when you stretch rubber bands.', 0, null],
        ['Cover your ears when a sound is too loud.', 0, null],
        ['Tap the drum gently with your hand.', 0, null],
        ['Let your teacher carry the glass jars.', 0, null],
        ['Tell the teacher if a jar breaks.', 0, null],
        ['Wash your hands after the test.', 0, null],
        ['Shout into a friend’s ear.', 1, null],
        ['Put a bead in your ear to hear better.', 1, null],
        ['Carry a glass jar across the room yourself.', 1, null],
        ['Pick up broken glass with your hands.', 1, null],
        ['Blow a whistle next to a friend’s ear.', 1, null],
        ['Snap a rubber band at a friend.', 1, null],
      ],
    },
    pick: {
      lead: 'Read each question. Circle the right picture.',
      size: 66,
      items: [
        { q: 'What keeps your eyes safe in a rubber band test?', right: 'accessories/goggles', wrong: ['accessories/mitten', 'accessories/party_hat'], g: 'eyes' },
        { q: 'What keeps your ears safe from a very loud sound?', right: 'accessories/earmuffs', wrong: ['accessories/necklace', 'accessories/scarf'], g: 'ears' },
        { q: 'Where do you wash your hands after a test?', right: 'around the house/sink', wrong: ['around the house/stove', 'around the house/refrigerator'], g: 'wash' },
        { q: 'Water spills on the table. What do you use to wipe it up?', right: 'kitchen tools/sponge', wrong: ['kitchen tools/spoon', 'toys/ball'], g: 'spill' },
      ],
    },
    order: {
      lists: [
        { head: 'How do you test a rubber band guitar safely?', steps: ['Put on your goggles before you start.', 'Stretch the rubber band over the box.', 'Pluck the band gently and listen.', 'Put the box away and wash your hands.'] },
        { head: 'How do you test sounds with jars of water safely?', steps: ['Your teacher sets the glass jars on a tray.', 'Your teacher pours a different amount of water into each jar.', 'Tap each jar gently with a spoon.', 'Wipe up spills and wash your hands.'] },
      ],
    },
  },

  'G1-868': {
    subject: 'science',
    lines: 'SCI.1.2.A identify basic advantages and limitations of models such as their size, properties, and materials.',
    teach: 'Show a globe, a flashlight and a ball. Ask: “What can this model show? What can it not show?” The child chooses answers about models of Earth, the Sun, the Moon and the sky.',
    note: 'A model is good because it is small, safe and easy to see all at once. Its limits: it is not the real size, distance or material, so it cannot do everything the real thing does.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:4'], 3: ['choose:3', 'draw'] },
    learn: { title: 'Models of the sky', lines: ['A model shows a real thing in a smaller or simpler way.', 'It can be smaller than the real thing and made of other materials.', 'So a model cannot show everything.'], pic: 'art:sun-earth-moon' },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'A globe is a model of Earth.', q: 'What can a globe show?', right: 'where land and oceans are', wrong: ['how hot the Sun is at noon today', 'what the weather is now'], g: 'globe1' },
        { s: 'A globe is much smaller than Earth.', q: 'Why is that good?', right: 'You can hold it and turn it to see every part of Earth.', wrong: ['It makes the real Earth spin faster.', 'It shows the real size of Earth.'], g: 'globe2' },
        { s: 'A model of the Sun, Earth and Moon uses three balls.', q: 'What is a limit of this model?', right: 'The balls are not the real sizes.', wrong: ['It shows the Sun, Earth and the Moon together.', 'It is small enough to hold.'], g: 'sem' },
        { s: 'A flashlight and a ball can model the Sun and the Moon.', q: 'What does the flashlight stand for?', right: 'the Sun', wrong: ['the Moon', 'Earth'], g: 'flash' },
        { s: 'A picture of the night sky is a model.', q: 'What can the picture NOT show?', right: 'the stars moving across the sky', wrong: ['where some of the bright stars are', 'that the sky is dark'], g: 'night' },
        { s: 'A paper Moon is a model of the Moon.', q: 'What can it NOT show?', right: 'how far away the Moon is', wrong: ['the Moon’s gray color', 'the round outline of the Moon'], g: 'moon' },
        { s: 'A model cloud is made of cotton balls.', q: 'What is a limit of this model?', right: 'Real clouds are water, not cotton.', wrong: ['The cotton is white and puffy like clouds.', 'Cotton is soft to hold.'], g: 'cloud' },
      ],
    },
    draw: {
      frames: [
        { prompt: 'Draw a model of the Sun, Earth and Moon. Write one thing your model cannot show.', accept: 'a drawing of the three, with one true limit (real sizes, real distances, real heat or light)', h: 170 },
        { prompt: 'Draw a model of the night sky. Write one thing your model cannot show.', accept: 'a drawing of the sky, with one true limit (how far the stars are, how they move, how bright they are)', h: 170 },
      ],
    },
  },

  'G1-869': {
    subject: 'science',
    lines: 'SCI.1.3.C listen actively to others’ explanations to identify important evidence and engage respectfully in scientific discussion.',
    teach: 'After testing rafts, each child tells what happened. The others listen for the evidence: what the speaker saw or measured. Then the child chooses the evidence in each friend’s words, and the respectful answer.',
    note: 'Evidence is what someone observed: floated, sank, held 8 pennies, got soggy. Opinions (“it is pretty”) are not evidence.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:2', 'choose2:2'], 3: ['choose:1', 'choose2:1', 'talk'] },
    learn: { title: 'Listen for evidence', lines: ['Evidence is what someone saw, felt or measured.', 'Listen, then ask: “How do you know?”', 'Say: “I think something different because …”'] },
    choose: {
      lead: 'Read what each friend says. Check the evidence.',
      items: [
        { s: 'Ana says: “Foil floats. I put it in the tub and it stayed on top.”', q: 'What is Ana’s evidence?', right: 'It stayed on top of the water.', wrong: ['Foil is shiny and silver.', 'Ana likes to play with boats.'], g: 'foil' },
        { s: 'Leo says: “The clay raft sank. It went to the bottom of the tub.”', q: 'What is Leo’s evidence?', right: 'It went to the bottom.', wrong: ['Clay is soft and brown.', 'Leo made the raft fast.'], g: 'clay' },
        { s: 'Mia says: “The sponge soaked up water. It got heavy and dripped.”', q: 'What is Mia’s evidence?', right: 'It got heavy and dripped.', wrong: ['The sponge is yellow and soft.', 'Mia has a sponge at home.'], g: 'sponge' },
        { s: 'Sam says: “The cork raft is strong. It held 8 pennies before it sank.”', q: 'What is Sam’s evidence?', right: 'It held 8 pennies.', wrong: ['Cork is brown.', 'Sam can count to 100.'], g: 'cork' },
        { s: 'Ben says: “Wood is better than paper. The paper got soggy, but the wood stayed dry on top.”', q: 'What is Ben’s evidence?', right: 'The wood stayed dry on top.', wrong: ['Ben likes wood the best.', 'The paper is white and thin.'], g: 'wood' },
        { s: 'Eli says: “The plastic lid floated. It held 3 blocks and stayed on top.”', q: 'What is Eli’s evidence?', right: 'It held 3 blocks and stayed on top.', wrong: ['Plastic lids come in many colors.', 'Eli used a big blue lid from home.'], g: 'lid' },
      ],
    },
    choose2: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'Your friend says the foil boat will float. You think it will sink.', q: 'What is a respectful thing to say?', right: '“I think something different because …”', wrong: ['“That is a silly idea, so I am right.”', '“Stop talking now. It is my turn.”'], g: 'differ' },
        { s: 'A friend is sharing a test result.', q: 'What should you do?', right: 'Look at your friend and listen.', wrong: ['Talk to someone else at your table.', 'Start your own test right away.'], g: 'listen' },
        { s: 'You do not understand a friend’s idea.', q: 'What can you ask?', right: '“Can you tell me more?”', wrong: ['“Why are you wrong?”', '“Can I go first?”'], g: 'more' },
        { s: 'A friend says: “Clay sinks.”', q: 'Which question asks for evidence?', right: '“How do you know?”', wrong: ['“Do you like clay?”', '“Is clay fun to use?”'], g: 'how' },
      ],
    },
    talk: {
      cards: [
        { title: 'Talk with a partner about your raft test.', starters: ['My raft held … pennies.', 'I noticed …', 'How do you know?', 'I agree with you because …'], note: 'Write one piece of evidence your partner gave.', rows: 1, accept: 'any observation the partner shared (floated, sank, held a number of pennies, got wet)' },
        { title: 'Talk with a partner about which material floats best.', starters: ['I saw that …', 'My evidence is …', 'I think something different because …', 'Can you tell me more?'], note: 'Write one piece of evidence your partner gave.', rows: 1, accept: 'any observation the partner shared (floated, sank, stayed dry, got soggy)' },
      ],
    },
  },

  'G1-870': {
    subject: 'science',
    lines: 'SCI.1.4.A explain how science or an innovation can help others.',
    teach: 'Look at light inventions in the room and outside: a lamp, a flashlight, a reflector, a traffic light. Ask: “Who does this help? How?” The child chooses and matches how each invention helps people.',
    note: 'Light inventions help people see in the dark, stay safe on roads and at sea, and send signals.',
    plan: { 1: ['learn', 'choose:3'], 2: ['match:5'], 3: ['match:3', 'write'] },
    learn: { title: 'Light helps people', lines: ['Long ago people used fire and candles for light.', 'Now inventions like lamps and flashlights help us see.', 'Some lights send signals that keep people safe.'], pic: 'tools/flashlight' },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'Long ago, people used candles for light.', q: 'How did electric lights help?', right: 'People could see well at night.', wrong: ['People needed more candles.', 'The nights got much shorter.'], g: 'bulb' },
        { s: 'A lighthouse shines a bright light at night.', q: 'Who does it help?', right: 'sailors on ships', wrong: ['bees in a hive', 'kids in bed'], g: 'lighthouse' },
        { s: 'A bike has a reflector on the back.', q: 'How does it help?', right: 'Drivers can see the bike at night.', wrong: ['It makes the bike go faster.', 'It keeps the rider warm.'], g: 'reflector' },
        { s: 'A traffic light turns red.', q: 'How does it help?', right: 'It tells cars when to stop.', wrong: ['It lights up the sky at night.', 'It makes the wet road dry.'], g: 'traffic' },
        { s: 'A flashlight runs on batteries.', q: 'Why is it helpful when the power goes out?', right: 'It gives light without a plug.', wrong: ['It makes the power come back.', 'It turns off the lights.'], g: 'flash' },
        { s: 'A fire truck has flashing lights.', q: 'How do the lights help?', right: 'They tell cars to move out of the way.', wrong: ['They help the truck carry water.', 'They make the truck look new.'], g: 'firetruck' },
      ],
    },
    match: {
      lead: 'Check how each invention helps people.',
      items: [
        // each job belongs to one invention only (a flashlight or a lantern would fit several jobs, so they stay out)
        ['a lighthouse', 'warns ships about rocks', null],
        ['a reading lamp', 'lets people read at night', null],
        ['a bike reflector', 'helps drivers see a rider', null],
        ['a traffic light', 'tells cars when to stop and go', null],
        ['a fire truck’s flashing light', 'tells cars to move out of the way', null],
      ],
    },
    write: {
      frames: [
        { prompt: 'Pick a light invention. Write how it helps people.', accept: 'any light invention and a true way it helps (see in the dark, stay safe, send a signal)', rows: 2 },
        { prompt: 'Imagine a new light invention. Write who it would help and how.', accept: 'any invented light and a sensible way it helps someone', rows: 2 },
      ],
    },
  },

  'G1-871': {
    subject: 'science',
    lines: 'SCI.1.4.B identify scientists and engineers such as Katherine Johnson, Sally Ride, and Ernest Just and explore what different scientists and engineers do.',
    teach: 'Read the box about three scientists. Talk about what each one did. The child chooses the scientist for each sentence.',
    note: 'Katherine Johnson was a NASA mathematician who checked the math for space flights. Sally Ride was the first American woman in space. Ernest Just was a biologist who studied cells and the eggs of sea animals.',
    plan: { 1: ['learn', 'choose:3'], 2: ['learn', 'choose:4'], 3: ['learn', 'choose:3', 'write'] },
    learn: { title: 'Three scientists', lines: ['Katherine Johnson was a mathematician at NASA. She checked the math for space flights.', 'Sally Ride was the first American woman to fly into space.', 'Ernest Just was a biologist. He studied cells and the eggs of sea animals.'] },
    choose: {
      lead: 'Read each sentence. Circle the scientist.',
      items: [
        { s: 'This scientist checked the math so astronauts could fly safely.', q: 'Who is it?', right: 'Katherine Johnson', wrong: ['Sally Ride', 'Ernest Just'], g: 'math' },
        { s: 'This scientist was the first American woman in space.', q: 'Who is it?', right: 'Sally Ride', wrong: ['Katherine Johnson', 'Ernest Just'], g: 'ride' },
        { s: 'This scientist studied how the eggs of sea animals grow.', q: 'Who is it?', right: 'Ernest Just', wrong: ['Sally Ride', 'Katherine Johnson'], g: 'just' },
        { s: 'This mathematician worked at NASA.', q: 'Who is it?', right: 'Katherine Johnson', wrong: ['Ernest Just', 'Sally Ride'], g: 'johnson' },
        { s: 'This scientist was also an astronaut.', q: 'Who is it?', right: 'Sally Ride', wrong: ['Ernest Just', 'Katherine Johnson'], g: 'astro' },
        { s: 'This biologist studied cells.', q: 'Who is it?', right: 'Ernest Just', wrong: ['Katherine Johnson', 'Sally Ride'], g: 'cells' },
      ],
    },
    write: {
      frames: [
        { prompt: 'Which scientist would you like to meet? Write one question you would ask.', accept: 'one of the three scientists and any question about their work', rows: 2 },
        { prompt: 'What would you like to study as a scientist? Write why.', accept: 'any topic to study and a reason', rows: 2 },
      ],
    },
  },

  'G1-872': {
    subject: 'science',
    lines: 'SCI.1.7.B plan and conduct a descriptive investigation that predicts how pushes and pulls can start, stop, or change the speed or direction of an object’s motion.',
    teach: 'Use a toy car, a ball and a wagon. Before each push or pull, the children predict what will happen, then try it and talk about the result. On the page the child predicts, then puts the steps of a test in order.',
    note: 'A push or pull can start a still object moving, stop a moving one, make it faster or slower, or change its direction.',
    plan: { 1: ['learn', 'choose:3'], 2: ['choose:2', 'order'], 3: ['choose:1', 'order', 'write'] },
    learn: { title: 'Pushes and pulls change motion', lines: ['A push or pull can start or stop an object.', 'It can make an object go faster or slower.', 'It can change the way an object moves.'], pic: 'toys/car' },
    choose: {
      lead: 'Predict. Check what will happen.',
      items: [
        { s: 'A toy car is not moving. You push it.', q: 'What will happen?', right: 'It starts to move.', wrong: ['It gets heavier.', 'It changes color.'], g: 'start', pic: 'toys/car' },
        { s: 'A ball is rolling to you. You push it from the side.', q: 'What will happen?', right: 'It changes direction.', wrong: ['It gets bigger.', 'It turns into a cube.'], g: 'dir', pic: 'toys/ball' },
        { s: 'A wagon is rolling. Your friend pulls back on the handle.', q: 'What will happen?', right: 'It slows down.', wrong: ['It goes faster.', 'It floats up.'], g: 'slow', pic: 'art:wagon' },
        { s: 'A ball is rolling away. You kick it the same way it is going.', q: 'What will happen?', right: 'It speeds up.', wrong: ['It stops at once.', 'It rolls back to you.'], g: 'fast', pic: 'toys/ball' },
        { s: 'A swing is moving toward you. You hold it still.', q: 'What will happen?', right: 'It stops.', wrong: ['It swings higher.', 'It goes faster.'], g: 'stop', pic: 'toys/swing' },
        { s: 'A wagon is on the sidewalk. Your friend pulls the handle.', q: 'What will happen?', right: 'The wagon moves toward your friend.', wrong: ['The wagon moves away from your friend.', 'The wagon sinks into the sidewalk.'], g: 'pull', pic: 'art:wagon' },
      ],
    },
    order: {
      lists: [
        { head: 'How do you test pushes on a toy car?', steps: ['Predict how far the car will go.', 'Push the car gently and mark where it stops.', 'Push the car harder and mark where it stops.', 'Compare the marks with your prediction.'] },
        { head: 'How do you test pulls on a wagon?', steps: ['Predict what a pull will do to the wagon.', 'Pull the handle gently and watch the wagon.', 'Pull the handle harder and watch the wagon.', 'Compare what happened with your prediction.'] },
      ],
    },
    write: {
      frames: [
        { prompt: 'You pushed a ball softly, then hard. Write what happened each time.', accept: 'the soft push moved it a short way or slowly; the hard push moved it farther or faster', rows: 2 },
        { prompt: 'You pulled a wagon, then stopped pulling. Write what happened each time.', accept: 'the pull started or kept the wagon moving; without the pull it slowed down and stopped', rows: 2 },
      ],
    },
  },

  'G1-873': {
    subject: 'science',
    lines: 'SCI.1.8.A investigate and describe applications of heat in everyday life such as cooking food or using a clothes dryer.',
    teach: 'Walk through a home and a school: where do people use heat? Talk about safety: only grown-ups use hot things. The child sorts things that use heat and tells how heat helps.',
    note: 'Heat cooks food (oven, stove, toaster), dries clothes (dryer), warms rooms (heater, fireplace), boils water (kettle) and smooths clothes (iron).',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:4', 'choose:2'], 3: ['sort:3', 'choose:1', 'write'] },
    learn: { title: 'Heat helps us', lines: ['Heat cooks our food and dries our clothes.', 'Heat warms our homes in winter.', 'Only grown-ups use things that get hot.'], pic: 'around the house/stove' },
    sort: {
      cols: ['uses heat', 'does not use heat'], chips: true,
      lead: 'Read each card. Circle “uses heat” or “does not use heat.”',
      cards: [
        ['an oven', 0, 'around the house/oven'],
        ['a toaster', 0, 'around the house/toaster'],
        ['a clothes dryer', 0, 'around the house/dryer'],
        ['an iron', 0, 'around the house/iron'],
        ['a heater', 0, 'around the house/heater'],
        ['a kettle', 0, 'kitchen tools/kettle'],
        ['a kite', 1, 'toys/kite'],
        ['a broom', 1, 'around the house/broom'],
        ['an umbrella', 1, 'accessories/umbrella'],
        ['scissors', 1, 'classroom/scissors'],
        ['a bicycle', 1, 'vehicles/bicycle'],
        ['a fan', 1, 'around the house/fan'],
      ],
    },
    choose: {
      lead: 'Read each question. Check the best answer.',
      items: [
        { s: 'A clothes dryer uses heat.', q: 'What does the heat do?', right: 'It dries the wet clothes.', wrong: ['It makes the clothes wet.', 'It makes the clothes dirty.'], g: 'dryer' },
        { s: 'An oven uses heat.', q: 'What does the heat do?', right: 'It cooks the food.', wrong: ['It keeps the food cold.', 'It washes the food.'], g: 'oven' },
        { s: 'A heater uses heat.', q: 'What does the heat do?', right: 'It warms a cold room.', wrong: ['It cools a hot room.', 'It lights a dark room.'], g: 'heater' },
        { s: 'An iron uses heat.', q: 'What does the heat do?', right: 'It smooths out wrinkles.', wrong: ['It makes new wrinkles.', 'It makes clothes smaller.'], g: 'iron' },
        { s: 'A kettle uses heat.', q: 'What does the heat do?', right: 'It boils the water.', wrong: ['It freezes the water.', 'It makes the water dirty.'], g: 'kettle' },
        { s: 'A campfire gives off heat.', q: 'How does the heat help campers?', right: 'It keeps them warm.', wrong: ['It keeps them dry in the rain.', 'It helps them sleep.'], g: 'campfire' },
      ],
    },
    write: {
      frames: [
        { prompt: 'Write two ways your family uses heat at home.', accept: 'any two true uses of heat (cooking, drying clothes, warming the house, warm bath water)', rows: 2 },
        { prompt: 'Write two ways people use heat at school or in a store.', accept: 'any two true uses of heat (cafeteria ovens, heaters, hand dryers, baking bread)', rows: 2 },
      ],
    },
  },

  'G1-874': {
    subject: 'science',
    lines: 'SCI.1.10.A investigate and document the properties of particle size, shape, texture, and color and the components of different types of soils such as topsoil, clay, and sand.',
    teach: 'Put sand, clay and topsoil on white paper. Look with a hand lens, rub between fingers, add a few drops of water. The child reads the clues and names the soil.',
    note: 'Sand: big grains, gritty, light tan, water runs through fast. Clay: tiny particles, smooth and sticky when wet, red, gray or brown. Topsoil: dark brown, soft, with bits of leaves, roots and tiny rocks.',
    plan: { 1: ['learn', 'choose:4'], 2: ['learn', 'choose:3', 'choose2:2'], 3: ['choose:3', 'write'] },
    learn: { title: 'Three kinds of soil', lines: ['Sand has big grains. It feels gritty.', 'Clay has tiny particles. It feels sticky when wet.', 'Topsoil is dark. It has bits of leaves and roots.'] },
    choose: {
      lead: 'Read each clue. Circle the soil.',
      items: [
        { s: 'This soil feels gritty. You can see its grains.', q: 'Which soil is it?', right: 'sand', wrong: ['clay', 'topsoil'], g: 'gritty' },
        { s: 'This soil feels smooth and sticky when it is wet.', q: 'Which soil is it?', right: 'clay', wrong: ['sand', 'topsoil'], g: 'sticky' },
        { s: 'This soil is dark and has bits of leaves and roots.', q: 'Which soil is it?', right: 'topsoil', wrong: ['sand', 'clay'], g: 'dark' },
        { s: 'This soil has the biggest grains.', q: 'Which soil is it?', right: 'sand', wrong: ['clay', 'topsoil'], g: 'big' },
        { s: 'This soil has the tiniest particles.', q: 'Which soil is it?', right: 'clay', wrong: ['sand', 'topsoil'], g: 'tiny' },
        { s: 'Water runs through this soil the fastest.', q: 'Which soil is it?', right: 'sand', wrong: ['clay', 'topsoil'], g: 'drain' },
        { s: 'You can roll this wet soil into a snake.', q: 'Which soil is it?', right: 'clay', wrong: ['sand', 'topsoil'], g: 'roll' },
        { s: 'Garden plants grow well in this soft, dark soil.', q: 'Which soil is it?', right: 'topsoil', wrong: ['sand', 'clay'], g: 'garden' },
      ],
    },
    choose2: {
      lead: 'Read each question. Check the best tool.',
      items: [
        { s: 'You want to see the tiny grains up close.', q: 'Which tool helps?', right: 'a hand lens', wrong: ['a ruler', 'a thermometer'], g: 'lens' },
        { s: 'You want to find out how much water the soil holds.', q: 'Which tool helps?', right: 'a measuring cup', wrong: ['a hand lens', 'a magnet'], g: 'cup' },
        { s: 'You want to keep your hands clean while you dig.', q: 'Which tool helps?', right: 'gloves', wrong: ['goggles', 'a ruler'], g: 'gloves' },
        { s: 'You want to write down what each soil looks like.', q: 'Which tool helps?', right: 'a science notebook', wrong: ['a thermometer', 'a magnet'], g: 'notebook' },
      ],
    },
    write: {
      frames: [
        { prompt: 'Look at a soil sample. Write its color, how it feels, and what you find in it.', accept: 'a color, a texture word (gritty, smooth, sticky, soft) and any part seen (grains, roots, leaves, rocks)', rows: 2 },
        { prompt: 'Compare sand and clay. Write one way they are different.', accept: 'any true difference (grain size, gritty vs. sticky, how water moves through, color)', rows: 2 },
      ],
    },
  },

  'G1-875': {
    subject: 'science',
    lines: 'SCI.1.11.A identify and describe how plants, animals, and humans use rocks, soil, and water. SCI.1.11.B explain why water conservation is important. SCI.1.11.C describe ways to conserve water such as turning off the faucet when brushing teeth and protect natural sources of water such as keeping trash out of bodies of water.',
    teach: 'Talk about how living things use rocks, soil and water. Then talk about why we save water and keep it clean. The child chooses what each one uses, then sorts actions that are good or bad for water.',
    note: 'All living things need water, and only a little of Earth’s water is fresh water people can drink. Saving water and keeping trash out of rivers and lakes protects it.',
    plan: { 1: ['learn', 'choose:5'], 2: ['choose:3', 'sort:4'], 3: ['choose:2', 'sort:4', 'write'] },
    learn: { title: 'Rocks, soil, and water', lines: ['People, plants and animals use rocks, soil and water.', 'Everyone needs clean water to live.', 'We save water and keep it clean.'], pic: 'around the house/faucet' },
    choose: {
      lead: 'Read each card. Circle what it uses.',
      items: [
        { s: 'A farmer grows corn in it.', q: 'What does the farmer use?', right: 'soil', wrong: ['rocks', 'water'], g: 'farm' },
        { s: 'A fish lives and swims in it.', q: 'What does the fish use?', right: 'water', wrong: ['rocks', 'soil'], g: 'fish' },
        { s: 'People cut it into big blocks to build a strong wall.', q: 'What do the people use?', right: 'rocks', wrong: ['soil', 'water'], g: 'wall' },
        { s: 'A rabbit digs its home in it.', q: 'What does the rabbit use?', right: 'soil', wrong: ['rocks', 'water'], g: 'rabbit' },
        { s: 'A lizard warms itself on it in the sun.', q: 'What does the lizard use?', right: 'rocks', wrong: ['soil', 'water'], g: 'lizard' },
        { s: 'People drink it every day.', q: 'What do the people use?', right: 'water', wrong: ['rocks', 'soil'], g: 'drink' },
        { s: 'A tree holds on with its roots in it.', q: 'What does the tree use?', right: 'soil', wrong: ['rocks', 'water'], g: 'tree' },
        { s: 'People make a stepping-stone path with it.', q: 'What do the people use?', right: 'rocks', wrong: ['soil', 'water'], g: 'path' },
      ],
    },
    sort: {
      cols: ['good for water', 'bad for water'], chips: true,
      lead: 'Read each card. Circle “good for water” or “bad for water.”',
      cards: [
        ['Turn off the faucet while you brush your teeth.', 0, null],
        ['Take a short shower.', 0, null],
        ['Tell a grown-up about a dripping faucet.', 0, null],
        ['Pick up trash near the river.', 0, null],
        ['Use a bucket to wash the car.', 0, null],
        ['Leave the hose running.', 1, null],
        ['Throw trash in the creek.', 1, null],
        ['Let the faucet run while you brush your teeth.', 1, null],
        ['Take a very long shower.', 1, null],
        ['Pour paint into the storm drain.', 1, null],
      ],
    },
    write: {
      frames: [
        { prompt: 'Why is it important to save water? Write two reasons.', accept: 'any two of: people, plants and animals need water to live; there is only a little fresh water; clean water must last for everyone', rows: 2 },
        { prompt: 'Why should we keep trash out of rivers and lakes? Write two reasons.', accept: 'any two of: fish and animals live there; people drink that water; trash makes the water dirty', rows: 2 },
      ],
    },
  },

  'G1-876': {
    subject: 'science',
    lines: 'SCI.1.12.A classify living and nonliving things based upon whether they have basic needs and produce young. SCI.1.12.B describe and record examples of interactions and dependence between living and nonliving components in terrariums or aquariums.',
    teach: 'Build or look at a terrarium. Ask: “What is living? How do you know? What does each living thing need from the other parts?” The child sorts living and nonliving and chooses how the parts depend on each other.',
    note: 'Living things need food, water and air and make young. Nonliving things do not. In a terrarium, plants need soil, water and light; animals eat plants and hide under rocks.',
    plan: { 1: ['learn', 'sort:6'], 2: ['sort:4', 'choose:2'], 3: ['sort:3', 'choose:1', 'write'] },
    learn: { title: 'Living and nonliving', lines: ['Living things need food, water and air.', 'Living things make young.', 'Nonliving things do not need food, water or air.'], pic: 'art:terrarium' },
    sort: {
      cols: ['living', 'nonliving'], chips: true,
      lead: 'Read each card. Circle “living” or “nonliving.”',
      cards: [
        ['a frog', 0, 'reptiles and Amphibians/frog'],
        ['a snail', 0, 'insects and bugs/snail'],
        ['a worm', 0, 'insects and bugs/worm'],
        ['an ant', 0, 'insects and bugs/ant'],
        ['a sunflower', 0, 'flowers/sunflower'],
        ['a ladybug', 0, 'insects and bugs/ladybug'],
        ['a rock', 1, 'camping/rock'],
        ['a ball', 1, 'toys/ball'],
        ['a jar', 1, 'kitchen tools/jar'],
        ['a spoon', 1, 'kitchen tools/spoon'],
        ['a toy robot', 1, 'toys/robot'],
        ['a bucket', 1, 'toys/bucket'],
      ],
    },
    choose: {
      lead: 'Read about the terrarium. Check the best answer.',
      items: [
        { s: 'A plant grows in the terrarium.', q: 'What does it need from the nonliving parts?', right: 'water, light and soil', wrong: ['toys, spoons and plastic cups', 'only the glass'], g: 'plant' },
        { s: 'The snail eats the plant’s leaves.', q: 'Which one depends on the other for food?', right: 'The snail depends on the plant.', wrong: ['The plant depends on the snail.', 'The rock depends on the snail.'], g: 'snail' },
        { s: 'The frog hides under a rock.', q: 'How does the frog use the rock?', right: 'as a place to hide', wrong: ['as a snack to eat for lunch', 'as water to drink'], g: 'frog' },
        { s: 'The worm digs in the soil.', q: 'How does the worm help the soil?', right: 'It mixes the soil and lets air in.', wrong: ['It turns the soil into rock.', 'It takes all of the water out of the soil.'], g: 'worm' },
        { s: 'A frog lays eggs.', q: 'Why does that show a frog is living?', right: 'Living things make young.', wrong: ['Eggs are round and smooth like rocks.', 'Frogs are green and wet.'], g: 'eggs' },
        { s: 'A rock does not eat, drink or grow.', q: 'What is a rock?', right: 'nonliving', wrong: ['living', 'a baby animal'], g: 'rock' },
      ],
    },
    write: {
      frames: [
        { prompt: 'Write how two parts of a terrarium depend on each other.', accept: 'any true link (the plant needs soil and water; the snail eats the plant; the frog hides under the rock)', rows: 2 },
        { prompt: 'Write what the animals in a terrarium need from the plants.', accept: 'food (leaves to eat), a place to hide, or fresh air', rows: 2 },
      ],
    },
  },

  'G1-877': {
    subject: 'science',
    lines: 'SCI.1.12.C identify and illustrate how living organisms depend on each other through food chains.',
    teach: 'Act out a food chain: a child is the grass, one is the rabbit, one is the fox. Ask: “Who eats whom? Which way does the arrow go?” The child answers questions about food chains and puts food chains in order.',
    note: 'A food chain starts with a plant. The arrow points from the food to the animal that eats it: grass → rabbit → fox.',
    plan: { 1: ['learn', 'choose:4'], 2: ['learn', 'order', 'order2'], 3: ['order', 'draw'] },
    learn: { title: 'Food chains', lines: ['A food chain shows who eats what.', 'Every food chain starts with a plant.', 'The arrow points to the one that eats: grass → rabbit → fox.'] },
    choose: {
      lead: 'Read each food chain. Circle the best answer.',
      items: [
        { s: 'grass → rabbit → fox', q: 'What does the rabbit eat?', right: 'grass', wrong: ['fox', 'rocks'], g: 'rabbit' },
        { s: 'leaf → caterpillar → bird', q: 'What eats the caterpillar?', right: 'the bird', wrong: ['the leaf', 'the sun'], g: 'cat' },
        { s: 'corn → mouse → owl', q: 'What does the mouse eat?', right: 'corn', wrong: ['the owl', 'water'], g: 'mouse' },
        { s: 'grass → grasshopper → frog', q: 'What eats the grasshopper?', right: 'the frog', wrong: ['the grass', 'the rain'], g: 'frog' },
        { s: 'seaweed → fish → seal', q: 'What does the seal eat?', right: 'fish', wrong: ['seaweed', 'sand'], g: 'seal' },
        { s: 'acorn → squirrel → hawk', q: 'What does the chain start with?', right: 'a plant part', wrong: ['a hawk', 'a rock'], g: 'acorn' },
        { s: 'grass → rabbit → fox', q: 'What would the fox lose if there were no rabbits?', right: 'its food', wrong: ['its fur', 'its den'], g: 'fox' },
      ],
    },
    order: {
      lists: [
        { head: 'Start with the plant.', what: 'food chain', steps: ['The grass grows in the sun.', 'The rabbit eats the grass.', 'The fox eats the rabbit.'], pics: ['spring/grass', 'animals/rabbit', 'animals/fox'] },
        { head: 'Start with the plant.', what: 'food chain', steps: ['The corn grows in the field.', 'The mouse eats the corn.', 'The owl eats the mouse.'], pics: ['vegetables/corn', 'farm animals/mouse', 'forest creatures/owl'] },
      ],
    },
    order2: {
      lists: [
        { head: 'Here is another food chain. Start with the plant.', what: 'food chain', steps: ['The leaf grows on a tree.', 'The caterpillar eats the leaf.', 'The bird eats the caterpillar.'], pics: ['spring/leaf', 'insects and bugs/caterpillar', 'birds 2/robin'] },
        { head: 'Here is another food chain. Start with the plant.', what: 'food chain', steps: ['The acorn falls from an oak tree.', 'The squirrel eats the acorn.', 'The hawk eats the squirrel.'], pics: ['miscellaneous/acorn', 'forest creatures/squirrel', 'birds 2/hawk'] },
      ],
    },
    draw: {
      frames: [
        { prompt: 'Draw a food chain with a plant and two animals. Draw arrows from the food to the eater.', accept: 'a plant first, then an animal that eats it, then an animal that eats that one, with arrows pointing to the eater', h: 190 },
        { prompt: 'Draw a pond food chain with a plant and two animals. Draw arrows from the food to the eater.', accept: 'a pond plant first (algae, water plants), then two animals in eating order, arrows to the eater', h: 190 },
      ],
    },
  },
};

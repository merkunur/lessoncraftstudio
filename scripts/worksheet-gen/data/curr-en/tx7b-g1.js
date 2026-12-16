/**
 * tx7b-g1.js — grade 1 of the English Texas batch TX7b (G1-898 … G1-902; factory types/_shared/curr-en-tx7b.js):
 * sorting objects by observable properties (SCI.1.6.A), puddles to oceans (SCI.1.10.C), the life cycles of a bird, a
 * mammal and a fish (SCI.1.13.B), choices families make when buying goods and services (SS.1.8.C) and the symbols of
 * Texas and the United States (SS.1.13.A, with SS.2.11.D at level 3). The child reads; the teacher reads the box aloud.
 */
'use strict';

const BALL = 'toys/ball', MARBLE = 'tx7b:marble=a marble', BUTTON = 'tx7b:button=a button', BLOCK = 'tx7b:block=a block';
const PUDDLE = 'tx7b:puddle-muddy=a puddle', POND = 'tx7b:pond=a pond', STREAM = 'tx7b:stream=a stream', OCEAN = 'tx7b:ocean=the ocean';
const TXFLAG = 'tx7b:tx2-texas-flag=the Texas flag', USFLAG = 'tx7b:tx2-us-flag=the flag of the United States', BELL = 'tx7b:tx2-liberty-bell=the Liberty Bell';
const BONNET = 'tx7b:tx2-bluebonnet=the bluebonnet', ALAMO = 'tx7b:alamo=the Alamo', MOCK = 'tx7b:mockingbird=the mockingbird';

module.exports = {
  /* ---------------------------------------------------------------- g1-materials-and-rafts */
  'G1-898': {
    lines: 'SCI.1.6.A classify objects by observable physical properties, including shape, color, and texture, and attributes such as larger and smaller and heavier and lighter.',
    teach: 'Put a tray of real things on the table: a ball, a marble, a button, a block, a crayon, a feather, a rock, a pinecone, a book. Sort them together one way (round or not round), then mix them and sort them another way (rough, smooth or soft). Read the box aloud. Level 1: shape and color. Level 2: texture, and larger or smaller than a crayon (hold up a crayon). Level 3: read the balances (the heavier side goes down), then find the rule of a finished sort.',
    plan: { 1: ['learn', 'sort:3', 'sort2:3'], 2: ['sort3:5', 'sort4:3'], 3: ['x7bbal:2', 'x7brule:2'] },
    learn: { title: 'Properties', lines: ['A property is something you can see or feel.', 'Shape: round or not round. Color: red, yellow, blue and more.', 'Texture: how it feels: rough, smooth or soft.', 'Size: larger or smaller. Weight: heavier or lighter.'] },
    sort: { lead: 'Sort by shape. Circle “round” or “not round.”', cols: ['round', 'not round'],
      cards: [['a ball', 0, BALL], ['a marble', 0, MARBLE], ['a button', 0, BUTTON], ['an orange', 0, 'fruits/orange'],
        ['a book', 1, 'classroom/book'], ['a block', 1, BLOCK], ['a crayon', 1, 'classroom/crayon'], ['a feather', 1, 'easter/feather'], ['a pinecone', 1, 'camping/pinecone']] },
    sort2: { lead: 'Sort by color. Circle “red” or “yellow.”', cols: ['red', 'yellow'],
      cards: [['an apple', 0, 'fruits/apple'], ['a strawberry', 0, 'fruits/strawberry'], ['a tomato', 0, 'vegetables/tomato'], ['a die', 0, 'toys/dice'],
        ['a lemon', 1, 'fruits/lemon'], ['a banana', 1, 'fruits/banana'], ['a chick', 1, 'farm animals/chick']] },
    sort3: { lead: 'Sort by texture. How does it feel? Circle “rough,” “smooth,” or “soft.”', cols: ['rough', 'smooth', 'soft'],
      cards: [['a rock', 0, 'camping/rock'], ['a pinecone', 0, 'camping/pinecone'], ['a pineapple', 0, 'fruits/pineapple'],
        ['a marble', 1, MARBLE], ['an apple', 1, 'fruits/apple'], ['a button', 1, BUTTON],
        ['a feather', 2, 'easter/feather'], ['a pillow', 2, 'around the house/pillow'], ['a teddy bear', 2, 'toys/teddy_bear']] },
    sort4: { lead: 'Sort by size. Is it larger or smaller than a crayon? Circle.', cols: ['larger than a crayon', 'smaller than a crayon'],
      cards: [['a book', 0, 'classroom/book'], ['a pillow', 0, 'around the house/pillow'], ['a teddy bear', 0, 'toys/teddy_bear'], ['a pineapple', 0, 'fruits/pineapple'],
        ['a button', 1, BUTTON], ['a marble', 1, MARBLE], ['a paper clip', 1, 'tx7b:paper-clip=a paper clip'], ['a die', 1, 'toys/dice']] },
    x7bbal: {
      lead: 'Look at each balance. The heavier side goes down. Is the thing heavier or lighter than the block? Circle.',
      ref: BLOCK,
      items: [
        { pic: 'camping/rock', name: 'rock', heavier: true }, { pic: 'classroom/book', name: 'book', heavier: true }, { pic: 'fruits/apple', name: 'apple', heavier: true }, { pic: 'fruits/pineapple', name: 'pineapple', heavier: true },
        { pic: 'easter/feather', name: 'feather', heavier: false }, { pic: 'tx7b:paper-clip=a paper clip', name: 'paper clip', heavier: false }, { pic: BUTTON, name: 'button', heavier: false }, { pic: 'miscellaneous/leaf', name: 'leaf', heavier: false },
      ],
    },
    x7brule: {
      lead: 'Sam sorted some things into two groups. What did Sam sort by? Circle.',
      opts: ['shape', 'texture', 'size'],
      sorts: [
        { rule: 'shape', a: [BALL, MARBLE, 'fruits/orange'], b: ['classroom/book', BLOCK, 'classroom/crayon'] },
        { rule: 'shape', a: [BUTTON, 'fruits/orange', BALL], b: ['toys/dice', 'classroom/book', 'easter/feather'] },
        { rule: 'texture', a: ['camping/rock', 'camping/pinecone', 'fruits/pineapple'], b: ['easter/feather', 'around the house/pillow', 'toys/teddy_bear'] },
        { rule: 'texture', a: ['toys/teddy_bear', 'easter/feather', 'around the house/pillow'], b: ['camping/pinecone', 'camping/rock', 'fruits/pineapple'] },
        { rule: 'size', a: ['classroom/book', 'around the house/pillow', 'fruits/pineapple'], b: [BUTTON, MARBLE, 'toys/dice'] },
        { rule: 'size', a: ['tx7b:paper-clip=a paper clip', BUTTON, 'classroom/eraser'], b: ['fruits/pineapple', BALL, 'classroom/book'] },
      ],
    },
  },

  /* ---------------------------------------------------------------- g1-materials-and-rafts (beside Rocks, Soil, and Water Help Us) */
  'G1-899': {
    lines: 'SCI.1.10.C compare the properties of puddles, ponds, streams, rivers, lakes, and oceans, including color, clarity, size, shape, and whether it is freshwater or saltwater.',
    teach: 'Show photos of a puddle, a pond, a stream, a river, a lake and the ocean. Ask: Which is biggest? Which water flows? Can you see the bottom? Read the box aloud. Level 1: the child orders four of them from smallest to biggest, then answers two questions. Level 2: the child fills a chart: small or big, round or long, fresh or salt. Level 3: the child reads the color of the water and whether the bottom shows in each picture, then writes how the ocean is different from a lake.',
    note: 'Only the ocean is salt water: puddles, ponds, streams, rivers and lakes on the page are fresh water. The shape of the ocean is too big to see from the shore, so its shape box is printed, not asked. Use the picture: this lake is round. Accept “long” if the child names a long lake.',
    plan: { 1: ['learn', 'x7border', 'choose:2'], 2: ['x7bgrid:6'], 3: ['x7bgrid2:4', 'write'] },
    learn: { title: 'Water on the land', lines: ['A puddle is a little water left after rain. A pond is small and still.', 'A stream is a small river. Streams and rivers are long, and their water flows.', 'A lake is much bigger than a pond, with land all around it.', 'The ocean is the biggest of all, and its water is salty. The others have fresh water.'] },
    x7border: { pic: 68, lists: [{ head: 'Put them in order from smallest to biggest.', what: 'bodies of water', steps: ['a puddle', 'a pond', 'a lake', 'the ocean'], pics: [PUDDLE, POND, 'camping/lake', OCEAN] }] },
    choose: {
      lead: 'Read each question. Circle the better answer.',
      items: [
        { s: 'Which one has salty water?', right: 'the ocean', wrong: ['a big lake'], g: 'salt' },
        { s: 'Which one dries up on a sunny day?', right: 'a puddle', wrong: ['a big lake'], g: 'dry' },
        { s: 'Which is bigger: a pond or a lake?', right: 'a lake', wrong: ['a pond'], g: 'big' },
        { s: 'Which is smaller: a stream or a river?', right: 'a stream', wrong: ['a river'], g: 'small' },
        { s: 'Which one flows along a long, narrow path?', right: 'a stream', wrong: ['the ocean'], g: 'flow' },
        { s: 'Which one has land all around it?', right: 'a lake', wrong: ['a river'], g: 'land' },
      ],
    },
    x7bgrid: {
      pic: 84, lead: 'Look at each one. Circle small or big, round or long, and fresh or salt water.',
      cols: [{ h: 'Size', opts: ['small', 'big'] }, { h: 'Shape', opts: ['round', 'long'] }, { h: 'Water', opts: ['fresh', 'salt'] }],
      rows: [
        { pic: PUDDLE, name: 'a puddle', ans: ['small', 'round', 'fresh'] },
        { pic: POND, name: 'a pond', ans: ['small', 'round', 'fresh'] },
        { pic: STREAM, name: 'a stream', ans: ['small', 'long', 'fresh'] },
        { pic: 'camping/river', name: 'a river', ans: ['big', 'long', 'fresh'] },
        { pic: 'camping/lake', name: 'a lake', ans: ['big', 'round', 'fresh'] },
        { pic: OCEAN, name: 'the ocean', ans: ['big', null, 'salt'], notes: [null, 'too big to see', null] },
      ],
    },
    x7bgrid2: {
      pic: 104, lead: 'Look at the water in each picture. Circle its color, whether you can see the bottom, and fresh or salt.',
      cols: [{ h: 'Color', opts: ['brown', 'green', 'blue'] }, { h: 'Can you see the bottom?', opts: ['yes', 'no'] }, { h: 'Water', opts: ['fresh', 'salt'] }],
      rows: [
        { pic: PUDDLE, name: 'a muddy puddle', ans: ['brown', 'no', 'fresh'] },
        { pic: POND, name: 'a pond', ans: ['green', 'no', 'fresh'] },
        { pic: STREAM, name: 'a stream', ans: ['blue', 'yes', 'fresh'] },
        { pic: OCEAN, name: 'the ocean', ans: ['blue', 'no', 'salt'] },
      ],
    },
    write: { frames: [
      { prompt: 'Write one way the ocean is different from a lake.', rows: 2, accept: 'a true difference: the ocean is salt water and a lake is fresh; the ocean is much bigger; the ocean has big waves; you cannot see across the ocean' },
      { prompt: 'Write one way a stream is different from a pond.', rows: 2, accept: 'a true difference: a stream’s water flows and a pond’s is still; a stream is long and narrow, a pond is round; you can often see the bottom of a stream' },
    ] },
  },

  /* ---------------------------------------------------------------- g1-plants-and-young */
  'G1-900': {
    lines: 'SCI.1.13.B record observations of and describe basic life cycles of animals, including a bird, a mammal, and a fish.',
    teach: 'Show pictures or a video of a chick hatching, a foal being fed by its mother, and fish eggs hatching into tiny fry. Read the box aloud. Level 1: the child numbers the stages of a fish and of a chicken. Level 2: the child numbers the stages of a horse, then fills a chart: how each baby is born, what it is called, and whether the baby drinks its mother’s milk. Level 3: the child answers questions that compare the three life cycles, then writes one way two of them differ.',
    note: 'A horse is a mammal: its baby, a foal, is born alive and drinks its mother’s milk. A chick hatches from an egg; a baby fish (a fry) hatches from a tiny egg in the water. Chicks and fry do not drink milk.',
    plan: { 1: ['learn', 'order', 'order2'], 2: ['order3', 'x7bgrid:3'], 3: ['choose:5', 'write'] },
    learn: { title: 'Animals grow and change', lines: ['A bird starts as an egg. A chick hatches and grows into a hen or a rooster.', 'A fish starts as an egg too. A tiny fry hatches and grows into a young fish, then an adult.', 'A mammal, like a horse, is born alive. The baby, a foal, drinks its mother’s milk.'] },
    order: { lists: [{ head: 'How does a fish grow?', what: 'stages',
      steps: ['A fish starts as a tiny egg in the water.', 'A tiny fish called a fry hatches from the egg.', 'The fry grows into a young fish.', 'The young fish grows into an adult fish.'],
      pics: ['tx7b:fish-eggs=fish eggs', 'tx7b:fish-fry=a fry', 'tx7b:young-fish=a young fish', 'animals/fish'] }] },
    order2: { lists: [{ head: 'How does a chicken grow?', what: 'stages', steps: ['A hen lays an egg.', 'A chick hatches from the egg.', 'The chick grows up into a hen.'], pics: ['bakery/egg', 'farm animals/chick', 'farm animals/hen'] }] },
    order3: { lists: [{ head: 'How does a horse grow?', what: 'stages', steps: ['A foal is born alive.', 'The foal drinks its mother’s milk.', 'The foal grows into a young horse and eats grass.', 'The horse grows up and can have a foal of its own.'] }] },
    choose: {
      lead: 'Think about the three life cycles. Which animal is it? Circle.',
      items: [
        { s: 'Which one is born alive?', right: 'a horse', wrong: ['a chicken', 'a fish'], g: 'born' },
        { s: 'Which baby drinks its mother’s milk?', right: 'a horse', wrong: ['a chicken', 'a fish'], g: 'milk' },
        { s: 'Which one hatches from an egg in the water?', right: 'a fish', wrong: ['a chicken', 'a horse'], g: 'water' },
        { s: 'Which baby is called a fry?', right: 'a fish', wrong: ['a chicken', 'a horse'], g: 'fry' },
        { s: 'Which baby lives in the water?', right: 'a fish', wrong: ['a chicken', 'a horse'], g: 'swim' },
        { s: 'Which baby is called a chick?', right: 'a chicken', wrong: ['a horse', 'a fish'], g: 'chick' },
        { s: 'Which one lays eggs that hatch on land?', right: 'a chicken', wrong: ['a horse', 'a fish'], g: 'land' },
      ],
    },
    x7bgrid: {
      lead: 'Fill in the chart. Circle one answer in each box.', nameW: 84,
      cols: [{ h: 'How is the baby born?', opts: ['hatches from an egg', 'born alive'], w: 206 }, { h: 'Its baby is a', opts: ['chick', 'foal', 'fry'], w: 88 }, { h: 'Drinks its mother’s milk?', opts: ['yes', 'no'] }],
      rows: [
        { pic: 'farm animals/hen', name: 'a chicken', ans: ['hatches from an egg', 'chick', 'no'] },
        { pic: 'farm animals/horse', name: 'a horse', ans: ['born alive', 'foal', 'yes'] },
        { pic: 'animals/fish', name: 'a fish', ans: ['hatches from an egg', 'fry', 'no'] },
      ],
    },
    write: { frames: [
      { prompt: 'Write one way the life cycle of a horse is different from the life cycle of a fish.', rows: 2, accept: 'a true difference: a foal is born alive but a fish hatches from an egg; a foal drinks its mother’s milk and a fry does not; the baby horse is a foal and the baby fish is a fry' },
      { prompt: 'Write one way the life cycle of a chicken is different from the life cycle of a horse.', rows: 2, accept: 'a true difference: a chick hatches from an egg but a foal is born alive; a foal drinks its mother’s milk and a chick does not; the babies have different names (chick, foal)' },
    ] },
  },

  /* ---------------------------------------------------------------- g1-goods-services-money */
  'G1-901': {
    lines: 'SS.1.8.C identify examples of choices families make when buying goods and services.',
    teach: 'Talk about a trip to the store: families cannot buy everything, so they choose. Needs (food, clothes, a doctor) come first; wants can wait. Goods are things; services are jobs people do for us. Read the box aloud. Level 1: the need first, then goods or services. Level 2: price tags: which two things fit the money the family has. Level 3: save or buy now, the cheaper of two that do the same job, and one choice a family makes.',
    note: 'Every price is in whole dollars, and on each budget card exactly one pair of things fits the money.',
    plan: { 1: ['learn', 'choose:2', 'sort:4'], 2: ['x7bbudget:2', 'sort:4'], 3: ['choose2:4', 'write'] },
    learn: { title: 'Goods, services and choices', lines: ['Goods are things we buy, like bread or shoes.', 'Services are jobs people do for us, like a haircut or a bus ride.', 'Families cannot buy everything, so they choose. Needs come first; wants can wait.'] },
    choose: {
      lead: 'The family has money for only one thing. Which should they buy first? Circle the need.',
      items: [
        { s: 'The baby needs milk. Lee wants a toy car.', right: 'milk', wrong: ['a toy car'], g: 'milk' },
        { s: 'Mia’s shoes are too small. Mia wants a video game.', right: 'new shoes', wrong: ['a video game'], g: 'shoes' },
        { s: 'There is no bread for lunch. Sam wants a kite.', right: 'bread', wrong: ['a kite'], g: 'bread' },
        { s: 'Dad needs a bus ride to work. Max wants a balloon.', right: 'a bus ride', wrong: ['a new balloon'], g: 'bus' },
        { s: 'Jo is sick and needs to see a doctor. Jo wants stickers.', right: 'a doctor visit', wrong: ['a pack of stickers'], g: 'doctor' },
      ],
    },
    sort: { lead: 'Is it a good or a service? Circle.', cols: ['a good', 'a service'],
      cards: [['a loaf of bread', 0], ['a pair of shoes', 0], ['a toy car', 0], ['a bike', 0], ['a bag of apples', 0], ['a backpack', 0],
        ['a haircut', 1], ['a visit to the doctor', 1], ['fixing the car', 1], ['a bus ride', 1], ['a car wash', 1], ['a checkup for the dog', 1]] },
    x7bbudget: {
      lead: 'The family has some money. Which two can they buy with it? Check one answer.',
      budgets: [5, 6, 7, 8, 9, 10],
      items: [
        { name: 'a loaf of bread', lo: 1, hi: 4 }, { name: 'a haircut', lo: 3, hi: 9 }, { name: 'a bus ride', lo: 1, hi: 3 }, { name: 'a car wash', lo: 3, hi: 8 },
        { name: 'a bag of apples', lo: 2, hi: 5 }, { name: 'a kite', lo: 3, hi: 9 }, { name: 'a book', lo: 2, hi: 7 }, { name: 'a toy truck', lo: 4, hi: 9 },
      ],
    },
    choose2: {
      lead: 'Read each one. Check the best choice.',
      items: [
        { s: 'Ana has $3. The kite she wants costs $8. What can she do?', right: 'save money for it', wrong: ['buy the kite today'], g: 'save1' },
        { s: 'Lily has $5. The doll she wants costs $15. What can she do?', right: 'save money for it', wrong: ['buy the doll right now'], g: 'save2' },
        { s: 'Two backpacks hold the same books. One costs $12 and one costs $9. Which saves money?', right: 'the $9 backpack', wrong: ['the $12 backpack'], g: 'backpack' },
        { s: 'Two stores sell the same milk. One costs $4 and one costs $3. Which saves money?', right: 'the $3 milk', wrong: ['the $4 milk'], g: 'milk' },
        { s: 'Two buses go to the same park. One ride costs $2 and one costs $4. Which saves money?', right: 'the $2 bus ride', wrong: ['the $4 bus ride'], g: 'bus' },
        { s: 'The family car is broken, and Mom needs it to get to work. What should the family pay for first?', right: 'fixing the car', wrong: ['a wash for the car'], g: 'car' },
      ],
    },
    write: { frames: [
      { prompt: 'Write one choice a family makes when buying goods or services. It can be your family or a family in a story.', rows: 2, accept: 'a real choice about goods or services: buying a need before a want, saving for something, picking the cheaper of two, choosing a service (a haircut at home or at a barber shop)' },
    ] },
  },

  /* ---------------------------------------------------------------- g1-our-country-symbols-stories (level 3: g2-celebrations-landmarks-symbols) */
  'G1-902': {
    lines: 'SS.1.13.A explain state and national patriotic symbols, including the United States and Texas flags, the Liberty Bell, the Statue of Liberty, and the Alamo. SS.2.11.D identify symbols such as state and national birds and flowers and Uncle Sam (level 3).',
    teach: 'Show the two flags in your classroom and photos of the Liberty Bell, the Statue of Liberty and the Alamo. Tell what each one stands for. Read the box aloud. Level 1: the child sorts the symbols into Texas and the United States. Level 2: the child checks what each symbol stands for. Level 3 (grade 2): the state and national birds and flowers, Uncle Sam and one more symbol, then why the Alamo (copy 1) or the Liberty Bell (copy 2) is a symbol.',
    note: 'The bluebonnet is the state flower of Texas and the mockingbird its state bird; the rose is the national flower and the bald eagle the national bird. Uncle Sam stands for the United States government.',
    plan: { 1: ['learn', 'sort:5'], 2: ['match:4'], 3: ['choose:6', 'write'] },
    learn: { title: 'Symbols', lines: ['A symbol is a picture or a thing that stands for a place or an idea.', 'Some symbols stand for our state, Texas. Some stand for our whole country, the United States.'] },
    sort: { lead: 'Is it a symbol of Texas or of the United States? Circle.', cols: ['Texas', 'United States'],
      cards: [['the Texas flag', 0, TXFLAG], ['the Alamo', 0, ALAMO], ['the bluebonnet', 0, BONNET], ['the mockingbird', 0, MOCK],
        ['the flag of the United States', 1, USFLAG], ['the Liberty Bell', 1, BELL], ['the Statue of Liberty', 1, '4th of July/statue'], ['the bald eagle', 1, 'birds 2/eagle'], ['the rose', 1, 'flowers/rose'], ['Uncle Sam', 1, '4th of July/uncle_sam']] },
    match: {
      lead: 'Read each symbol. Check what it stands for.',
      items: [
        { a: 'the Liberty Bell', b: 'freedom (liberty)', pic: BELL, also: [] },
        { a: 'the Statue of Liberty', b: 'a welcome to people coming to America', pic: '4th of July/statue', also: ['freedom (liberty)'] },
        { a: 'the Alamo', b: 'the 1836 fight for Texas independence', pic: ALAMO, also: ['Texas, the Lone Star State', 'freedom (liberty)'] },
        { a: 'the flag of the United States', b: 'our 50 states and the first 13 colonies', pic: USFLAG, also: ['freedom (liberty)'] },
        { a: 'the Texas flag', b: 'Texas, the Lone Star State', pic: TXFLAG, also: ['the 1836 fight for Texas independence', 'freedom (liberty)'] },
        { a: 'Uncle Sam', b: 'the government of the United States', pic: '4th of July/uncle_sam', also: [] },
      ],
      // never right: the longest answer, so the right one is never the longest on a card
      extra: ['the first President of the United States'],
    },
    choose: {
      lead: 'Read each question. Check the right answer.',
      // copy 1 asks the first six, copy 2 the next six: both ask the Texas state bird and Uncle Sam (SS.2.11.D)
      items: [
        { s: 'What is the state bird of Texas?', right: 'the mockingbird', wrong: ['the northern cardinal', 'the bald eagle'], g: 'txbird' },
        { s: 'Which symbol stands for the United States government?', right: 'Uncle Sam', wrong: ['the Alamo', 'the bluebonnet'], g: 'sam' },
        { s: 'What is the national bird of the United States?', right: 'the bald eagle', wrong: ['the mockingbird', 'the robin'], g: 'usbird' },
        { s: 'What is the state flower of Texas?', right: 'the bluebonnet', wrong: ['the black-eyed Susan', 'the rose'], g: 'txflower' },
        { s: 'What is the national flower of the United States?', right: 'the rose', wrong: ['the bluebonnet', 'the tulip'], g: 'usflower' },
        { s: 'Which symbol stands for a welcome to people coming to America?', right: 'the Statue of Liberty', wrong: ['the Washington Monument', 'the Liberty Bell'], g: 'statue' },
        { s: 'What is the state bird of Texas?', right: 'the mockingbird', wrong: ['the northern cardinal', 'the bald eagle'], g: 'txbird' },
        { s: 'Which symbol stands for the United States government?', right: 'Uncle Sam', wrong: ['the Alamo', 'the bluebonnet'], g: 'sam' },
        { s: 'Which bird is the national bird of our country?', right: 'the bald eagle', wrong: ['the mockingbird', 'the robin'], g: 'usbird' },
        { s: 'Which flower is the state flower of Texas?', right: 'the bluebonnet', wrong: ['the black-eyed Susan', 'the rose'], g: 'txflower' },
        { s: 'Which flower is the national flower of our country?', right: 'the rose', wrong: ['the bluebonnet', 'the tulip'], g: 'usflower' },
        { s: 'Which symbol reminds Texans of the fight for Texas independence in 1836?', right: 'the Alamo', wrong: ['the Liberty Bell', 'the Statue of Liberty'], g: 'alamo' },
      ],
    },
    write: { frames: [
      { prompt: 'Why is the Alamo a symbol of Texas? Write one or two sentences.', rows: 2, accept: 'in 1836 Texans fought at the Alamo for Texas to be free (independence); it reminds Texans of that fight (“Remember the Alamo!”)' },
      { prompt: 'Why is the Liberty Bell a symbol of the United States? Write one or two sentences.', rows: 2, accept: 'it stands for freedom (liberty); it is an old bell from the time the United States became free, kept in Philadelphia' },
    ] },
  },
};

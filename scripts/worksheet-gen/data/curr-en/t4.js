/**
 * data/curr-en/t4.js — the bank of the English C3 batch T4 (Daily Teaching System, 2026-12-15): preschool Head Start
 * ELOF lines (K-768 … K-771, K-774 … K-776), Kindergarten K-772 (counting) and K-773 (trusted grown-ups), Grade 1
 * G1-802 (my timeline), Grade 2 G2-777 (places around the world) and G2-778 (people, goods and ideas move), Grade 3
 * G3-841 (a fair test of a model) and G3-842 (map and photos). American English; every text is original. Facts are ones
 * a teacher can confirm in a reference book; places are named as they are named today. Library pictures 'theme/noun'.
 */
'use strict';

/* ================================================================ K-768 what is missing (P-ATL 8; cooking and baking) */
/** [picture, the word the teacher says]; ALIKE: pictures a preschooler could take for each other never share a page */
const BAKE = [
  ['bakery/cake', 'cake'], ['bakery/cookie', 'cookie'], ['bakery/cupcake', 'cupcake'], ['bakery/bread', 'bread'], ['bakery/pie', 'pie'],
  ['bakery/doughnut', 'doughnut'], ['bakery/pretzel', 'pretzel'], ['bakery/muffin', 'muffin'], ['bakery/egg', 'egg'], ['bakery/whisk', 'whisk'],
  ['bakery/apron', 'apron'], ['kitchen tools/bowl', 'bowl'], ['kitchen tools/spoon', 'spoon'], ['kitchen tools/rolling_pin', 'rolling pin'],
  ['kitchen tools/oven_mitt', 'oven mitt'], ['kitchen tools/cup', 'cup'], ['kitchen tools/fork', 'fork'], ['kitchen tools/teapot', 'teapot'],
  ['kitchen tools/frying_pan', 'frying pan'], ['kitchen tools/measuring_cup', 'measuring cup'], ['kitchen tools/plate', 'plate'],
];
const BAKE_ALIKE = [['bakery/cupcake', 'bakery/muffin'], ['kitchen tools/cup', 'kitchen tools/measuring_cup', 'kitchen tools/teapot'], ['bakery/cake', 'bakery/pie'],
  ['kitchen tools/bowl', 'kitchen tools/plate'], ['kitchen tools/spoon', 'kitchen tools/fork'], ['bakery/cookie', 'kitchen tools/plate']];

/* ================================================================ K-769 my plan (P-ATL 10; school) */
/** the centers of a preschool room: [picture, name on the card] */
const CENTERS = [['toys/blocks', 'blocks'], ['activities/painting', 'art'], ['classroom/book', 'books'], ['activities/puzzle', 'puzzles'], ['toys/sandbox', 'sand table'], ['toys/doll', 'house corner'],
  ['music/drum', 'music'], ['activities/science', 'science']];

/* ================================================================ K-770 what could it be (P-ATL 12; all about me) */
/** starters by copy: each copy its own set (level 3: the first one comes twice, "make it something different") */
const STARTERS = [['circle', 'wavy', 'triangle', 'zigzag'], ['halfcircle', 'spiral', 'square', 'loop'], ['oval', 'line', 'dots', 'cross'], ['triangle', 'circle', 'zigzag', 'halfcircle'], ['wavy', 'square', 'oval', 'spiral']];
/** what children have made of the starters (for the teacher's page: ideas to model, never the answer) */
const STARTER_IDEAS = { circle: 'a sun, a ball, a face, a cookie', wavy: 'a snake, the sea, hair, a worm', triangle: 'a slice of pizza, a tent, a roof, a party hat',
  zigzag: 'a crown, teeth, a mountain, lightning', spiral: 'a snail shell, a lollipop, a whirlpool', halfcircle: 'a rainbow, a bridge, a turtle, a hill',
  square: 'a window, a present, a robot head, a house', line: 'a slide, a kite string, a stick, a rain drop falling', dots: 'two eyes, two buttons, two ladybug spots',
  loop: 'a roller coaster, a lasso, a tail, a road', oval: 'an egg, a balloon, a fish, a face', cross: 'a plus sign, a kite, a window, a crossroads' };

/* ================================================================ K-772 count and mark (K.CC.B.4.a) */
/** pictures to count: [picture, the word for one, the word for more] */
const COUNT = [['fruits/apple', 'apple', 'apples'], ['fruits/strawberry', 'strawberry', 'strawberries'], ['insects and bugs/ladybug', 'ladybug', 'ladybugs'], ['farm animals/chick', 'chick', 'chicks'],
  ['ocean life/fish', 'fish', 'fish'], ['fruits/banana', 'banana', 'bananas'], ['bakery/cupcake', 'cupcake', 'cupcakes'], ['toys/teddy_bear', 'teddy bear', 'teddy bears'],
  ['zoo animals/snake', 'snake', 'snakes'], ['fruits/pineapple', 'pineapple', 'pineapples'], ['bakery/cookie', 'cookie', 'cookies'], ['beach/palm_tree', 'palm tree', 'palm trees']];

/* ================================================================ K-773 trusted grown-ups (NHES.3.2.1) */
/** [what a grown-up does, true = a trusted grown-up does this]. Kind and calm, worded as US health lessons word it. */
const TRUSTED = [
  ['listens to you when you talk.', true], ['helps you when you are hurt.', true], ['keeps you safe.', true],
  ['tells you the truth.', true], ['uses kind words with you.', true], ['helps you when you feel sad or scared.', true], ['checks with your family before taking you somewhere new.', true],
  ['asks you to keep a secret that makes you feel worried.', false], ['asks you to go somewhere without telling your family.', false],
  ['calls you mean names.', false], ['tells you not to tell your family when you get hurt.', false], ['asks you to keep a secret about touching.', false, 3],
];
/** level 3: what can you do? [the situation, the right answer, two wrong] */
const TRUSTED_DO = [
  ['Someone asks you to keep a secret, and it makes you feel worried. What can you do?', 'Tell a trusted grown-up.', ['Keep the secret, and do not tell anyone.', 'Try to forget about it.']],
  ['Grandpa asks you to keep a surprise: a birthday present for your aunt. Is it OK to keep this surprise until her birthday?', 'Yes, a happy surprise is OK.', ['No, never keep a surprise from her.', 'No, tell her right away.']],
  ['You fell off the swing and your knee hurts. Who can you tell?', 'A teacher on the playground.', ['Nobody. Wait until it stops hurting.', 'A squirrel in a tree.']],
];

/* ================================================================ K-775 listen and color (P-LC 2; clothes) */
/** black-and-white clothes to color: [picture, word] (never a colour picture on this page) */
const CLOTHES = [['apparel bw/cap', 'cap'], ['apparel bw/boots', 'boots'], ['apparel bw/coat', 'coat'], ['apparel bw/hat', 'sun hat'], ['apparel bw/hat_2', 'winter hat'],
  ['apparel bw/mittens', 'mittens'], ['apparel bw/jacket', 'jacket'], ['apparel bw/scarf_2', 'scarf'], ['apparel bw/shorts', 'shorts'], ['apparel bw/shirt', 'sweater'],
  ['apparel bw/sock', 'sock'], ['apparel bw/sunglasses', 'sunglasses'], ['apparel bw/t-shirt', 'T-shirt'], ['apparel bw/dress', 'dress']];
/** clothes a preschooler could take for each other: never two on one page */
const CLOTHES_ALIKE = [['apparel bw/coat', 'apparel bw/jacket'], ['apparel bw/shirt', 'apparel bw/t-shirt'], ['apparel bw/cap', 'apparel bw/hat', 'apparel bw/hat_2']];
const COLORS = ['red', 'blue', 'yellow', 'green', 'orange', 'purple'];
/** marks a direction asks for: [verb phrase, the word the key prints] */
const MARKS = [['Draw a line under', 'line under'], ['Draw a circle around', 'circle around'], ['Put an X on', 'X on']];

/* ================================================================ K-776 describe and find (P-LC 3; zoo) */
/** zoo animals: [picture, name, a group of look-alikes or null, size for level 1 (big | small | null: not on a level 1
 *  page), a detail that tells a look-alike apart]. Level 1 asks only for color and size: its big animals are drawn in
 *  different colors from each other (elephant gray, giraffe yellow, hippo purple, polar bear white, gorilla black), so are
 *  its small ones (snake green, koala gray, monkey brown). No rhino: the library's only color rhino is drawn red-brown, so
 *  a child who says "gray" would lead the partner to the elephant (review 2026-12-15). */
const ZOO = [['zoo animals/lion', 'lion', 'cats', null, 'It has a big furry mane around its head'], ['zoo animals/tiger', 'tiger', 'cats', null, 'It is orange with black stripes'],
  ['zoo animals/leopard', 'leopard', 'cats', null, 'It has spots, and it climbs trees'], ['zoo animals/cheetah', 'cheetah', 'cats', null, 'It has spots, and it runs very fast'],
  ['zoo animals/bear', 'bear', 'bears', null, 'It is brown and furry'], ['zoo animals/panda', 'panda', 'bears', null, 'It is black and white, and it eats bamboo'], ['zoo animals/polar_bear', 'polar bear', 'bears', 'big', 'It is white, and it lives where it is cold'],
  ['zoo animals/elephant', 'elephant', null, 'big'], ['zoo animals/giraffe', 'giraffe', null, 'big'], ['zoo animals/zebra', 'zebra', null, null], ['zoo animals/monkey', 'monkey', 'apes', 'small', 'It is small, and it has a long tail'], ['zoo animals/gorilla', 'gorilla', 'apes', 'big', 'It is big and black, and it has no tail'],
  ['zoo animals/kangaroo', 'kangaroo', null, null], ['zoo animals/hippopotamus', 'hippo', null, 'big'], ['zoo animals/snake', 'snake', null, 'small'], ['zoo animals/koala', 'koala', null, 'small'], ['zoo animals/seal', 'seal', null, null]];

/* ================================================================ G1-802 my timeline (D2.His.1.K-2) */
/** the five times of a child's life, in order: [id, label on the card] */
const STAGES = [['baby', 'a baby'], ['steps', 'first steps'], ['birthday', 'third birthday'], ['preschool', 'preschool'], ['firstgrade', 'first grade']];

/* ================================================================ G2-777 places around the world (D2.Geo.6.K-2) */
/** three places; facts: [kind, what the place card says, what the item says (other words), picture or null]. The card is
 *  the text the child reads; an item never copies its card sentence, so the child reads for the meaning. */
const PLACES = {
  arctic: { name: 'Utqiaġvik, Alaska', short: 'Utqiaġvik', lon: -156.8, lat: 71.3,
    intro: 'Utqiaġvik is a town in the far north of Alaska, by the Arctic Ocean.',
    facts: [['land', 'The land is flat, no trees grow, and deep down the ground stays frozen all year.', 'There are no trees, and deep down the ground is frozen all year.', null],
      ['weather', 'Winters are long, dark, and very cold. For about two months, the sun does not come up.', 'In winter, the sun stays down for about two months.', null],
      ['home', 'Houses stand on posts, so the warm house does not melt the frozen ground.', 'Homes are built up on posts above the ground.', null],
      ['food', 'Families hunt whales and share the meat with their neighbors.', 'People share whale meat after a hunt.', 'ocean life/whale'],
      ['celebration', 'After a good whale hunt, the town has a summer festival with a blanket toss.', 'At a summer festival, people bounce high on a big blanket.', null]] },
  oaxaca: { name: 'Oaxaca, Mexico', short: 'Oaxaca', lon: -96.7, lat: 17.1,
    intro: 'Oaxaca is a city in the south of Mexico.',
    facts: [['land', 'The city sits in a valley with tall mountains all around it.', 'Mountains stand all around the city.', null],
      ['weather', 'It is warm and sunny most of the year. The rainy months are in the summer.', 'It is warm and sunny, and the rain comes in summer.', 'weather/sun'],
      ['home', 'Many houses and buildings are painted bright colors, like yellow, pink, and blue.', 'Many buildings are bright yellow, pink, or blue.', null],
      ['food', 'People eat tortillas made from corn with many meals.', 'Corn tortillas are part of many meals.', 'At the Supermarket/corn'],
      ['celebration', 'For the Day of the Dead, families decorate with orange marigold flowers to remember people they loved.', 'Families use orange marigolds to remember people they loved.', 'flowers/marigold']] },
  hilo: { name: 'Hilo, Hawaii', short: 'Hilo', lon: -155.1, lat: 19.7,
    intro: 'Hilo is a town on the Island of Hawaii, in the middle of the Pacific Ocean.',
    facts: [['land', 'The island has big volcanoes, and the sea is all around it.', 'The town is on an island with volcanoes.', 'beach/island'],
      ['weather', 'It is never cold, and rain falls on most days, so the land is very green.', 'It is warm all year, and it rains on most days.', null],
      ['home', 'Many houses have a lanai, a covered porch, for sitting outside in the warm air.', 'Many homes have a covered porch called a lanai.', null],
      ['food', 'People eat poke, a dish of fresh fish from the ocean.', 'Poke is made from fresh fish from the ocean.', 'ocean life/fish'],
      ['celebration', 'On Lei Day, May 1, people give each other leis, necklaces made of flowers.', 'On May 1, people give each other flower necklaces.', null]] },
};
/** level 3: why a way of life fits the place: [the place, the sentence to finish, the key, the card facts it needs] */
const PLACES_WHY = [
  ['arctic', 'In Utqiaġvik, houses stand on posts because', 'a warm house would melt the frozen ground', ['land', 'home']],
  ['hilo', 'In Hilo, the land is very green because', 'it is warm all year and it rains on most days', ['weather']],
  ['oaxaca', 'In Oaxaca, families decorate with orange marigolds on the Day of the Dead because', 'they remember people they loved', ['celebration']],
];

/* ================================================================ G2-778 people, goods, and ideas move (D2.Geo.7.K-2) */
/** what moves; kind people | goods | ideas; how: [right picture, label]; howWrong: pictures that cannot carry it; why + whyWrong */
const MOVES = [
  { id: 'family', what: 'The Lee family drives to a new town. Mom will work at the hospital there.', short: 'the Lee family', kind: 'people', pic: null,
    how: ['vehicles/car', 'a car'], howWrong: ['classroom/tablet', 'vehicles/ship'], why: 'Mom has a new job in that town.' },
  { id: 'bananas', what: 'Bananas grown in Ecuador come to stores in the United States.', short: 'the bananas', kind: 'goods', pic: 'fruits/banana',
    how: ['vehicles/ship', 'a ship'], howWrong: ['classroom/tablet', 'vehicles/mail_truck'], why: 'Bananas need warm weather, and Ecuador is warm.' },
  { id: 'letter', what: 'Maya sends her news to her grandpa in a letter. The news rides in a mail truck to the next town.', short: 'Maya’s news', kind: 'ideas', pic: 'post office/letter',
    how: ['vehicles/mail_truck', 'a mail truck'], howWrong: ['vehicles/ship', 'classroom/tablet'], why: 'Maya wants to tell Grandpa her news.' },
  { id: 'song', what: 'A singer shares a new song online, and kids far away listen on a screen.', short: 'the song', kind: 'ideas', pic: 'music/note',
    how: ['classroom/tablet', 'the internet'], howWrong: ['vehicles/truck', 'vehicles/ship'], why: 'The singer wants far-away kids to hear it.' },
  { id: 'grandma', what: 'Grandma flies across the country to visit her grandchildren.', short: 'Grandma', kind: 'people', pic: null,
    how: ['vehicles/airplane', 'an airplane'], howWrong: ['vehicles/mail_truck', 'classroom/tablet'], why: 'Grandma wants to see her family.' },
  { id: 'juice', what: 'Orange juice from Florida rides north on a train to stores in New Jersey.', short: 'the orange juice', kind: 'goods', pic: 'fruits/orange',
    how: ['vehicles/train', 'a train'], howWrong: ['classroom/tablet', 'vehicles/mail_truck'], why: 'Oranges grow in warm Florida, not in cold New Jersey.' },
];
const KINDS = ['people', 'goods', 'ideas'];
/** two reasons about warm weather never stand side by side as a right and a wrong answer */
const WARMTH = ['bananas', 'juice'];

/* ================================================================ G3-841 a fair test of a model (3-5-ETS1-3) */
/** a class tests its model house with a fan. Each test: fan distance (cm), fan speed (1-3), what the class changed
 *  before it, and the first part that failed (or 'nothing'). fair = only the house changed between tests. */
const MODELS = [
  { id: 'cards', name: 'index-card house', tests: [{ d: 50, sp: 3, change: null, fail: 'the roof blew off' }, { d: 50, sp: 3, change: 'taped the roof to the walls', fail: 'the house slid off the table' }, { d: 50, sp: 3, change: 'glued the house to a heavy base', fail: 'nothing failed' }],
    next: 'Keep the taped roof and the heavy base, and test it with the fan on speed 3 again.' },
  { id: 'cup', name: 'paper-cup house', tests: [{ d: 40, sp: 2, change: null, fail: 'the house tipped over' }, { d: 40, sp: 2, change: 'put clay in the bottom of the cup', fail: 'the paper roof tore' }, { d: 40, sp: 2, change: 'made the roof from thicker paper', fail: 'nothing failed' }],
    next: 'Keep the clay and the thick roof, and test it again.' },
  { id: 'straw', name: 'straw-frame house', tests: [{ d: 60, sp: 3, change: null, fail: 'the walls bent over' }, { d: 60, sp: 3, change: 'added straws across the walls', fail: 'a wall came loose' }, { d: 60, sp: 3, change: 'taped every corner twice', fail: 'nothing failed' }],
    next: 'Keep the cross straws and the taped corners, and test it again.' },
];
/** tests a child judges fair or not fair (only the house may change; distance, speed and the fan stay the same) */
const FAIR = [
  ['Ana tested the house with the fan 50 cm away. For the next test, she moved the fan closer, to 20 cm.', false],
  ['Ben added tape to the roof. He tested again with the same fan, at the same speed and the same distance.', true],
  ['Kai tested on speed 1. After adding a heavier base, he tested again on speed 3.', false],
  ['Lucy changed the walls to thicker paper. She kept the fan at the same distance and speed.', true],
  ['Omar used a bigger fan for his second test.', false],
  ['Zoe glued the house to a heavy base. Then she tested it again with the same fan, at the same distance and speed.', true],
  ['Max changed the roof and also moved the fan farther away.', false],
  ['Rosa made the door smaller. She tested again with everything else the same.', true],
];

/* ================================================================ G3-842 map and photos (D2.Geo.2.3-5) */
/** four places, each with its photo, its spot, a map clue, the reason it looks that way, and a sentence for the key */
const PHOTO_PLACES = [
  { id: 'desert', photo: 'desert', name: 'the Sahara', where: 'in the north of Africa', lon: 12, lat: 23, look: 'dry sand and a hot sun',
    clue: 'This place is in the north of Africa, deep inside the land.', reason: 'deep inside the land', why: 'It is in a dry part of the world, deep inside the land, so little rain falls there.', accept: 'little rain falls there' },
  { id: 'rainforest', photo: 'rainforest', name: 'the Amazon rain forest', where: 'in South America', lon: -62, lat: -3, look: 'tall green trees and rain',
    clue: 'This place is on the equator, in South America.', reason: 'on the equator', why: 'It is on the equator, so it is hot all year, and it rains almost every day.' },
  { id: 'mountain', photo: 'mountain', name: 'the Himalaya mountains', where: 'in Asia', lon: 87, lat: 28, look: 'snow on a tall mountain', mountain: true,
    clue: 'This place is high up in the mountains of Asia.', reason: 'high up', why: 'It is high up, and the air high up is cold, so snow stays all year.' },
  { id: 'coast', photo: 'coast', name: 'the coast of California', where: 'in North America', lon: -122, lat: 36.5, look: 'waves, a beach, and a lighthouse', dx: -18, dy: -14,
    clue: 'This place is in North America, where the land meets the Pacific Ocean.', reason: 'by the ocean', why: 'It is by the ocean, so waves wash the beach and ships need a lighthouse.' },
];
/** the reasons of level 2 (several can fit a spot on the map: the child checks the best one and uses each once) */
const REASONS = ['deep inside the land', 'on the equator', 'high up', 'by the ocean'];

module.exports = { WARMTH, BAKE, BAKE_ALIKE, CENTERS, STARTERS, STARTER_IDEAS, COUNT, TRUSTED, TRUSTED_DO, CLOTHES, CLOTHES_ALIKE, COLORS, MARKS, ZOO, STAGES, PLACES, PLACES_WHY, MOVES, KINDS, MODELS, FAIR, PHOTO_PLACES, REASONS };

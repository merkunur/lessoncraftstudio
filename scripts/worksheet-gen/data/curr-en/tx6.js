/**
 * data/curr-en/tx6.js — the bank of the English Texas batch TX6 (Daily Teaching System, 2026-12-15): the 22 pre-K pages
 * K-870 … K-891 for the Texas Prekindergarten Guidelines (TEA 2022, PK4) that no pre-K lesson taught yet
 * (lcs-stage-d/stage-f/curr-en/tx6/LINES-TX6.md). Every story, word, picture and fact the pages print stands here; the
 * factory (types/_shared/curr-en-tx6.js) and its modes only lay them out. The teacher reads every word to the child.
 * Pictures are library pictures 'theme/noun' (all colour) or drawings in code (curr-en-tx6-art.js).
 */
'use strict';

/* ================================================================ K-870 I keep trying (PK4.I.A.4) */
// a four-picture story: the art draws each step (curr-en-tx6-art.js tryFrame); the teacher reads the lines
const TRY_STORIES = [
  { id: 'tower', name: 'Mia', he: 'she', lines: ['Mia builds a tall tower.', 'Oh no! The tower falls down.', 'Mia tries another way: big blocks at the bottom.', 'The tower stands. Mia did it!'] },
  { id: 'bridge', name: 'Leo', he: 'he', lines: ['Leo builds a bridge for his car.', 'Oh no! The bridge falls down.', 'Leo tries another way: he moves the blocks closer.', 'The bridge stands. The car can go over!'] },
  { id: 'puzzle', name: 'Ana', he: 'she', lines: ['Ana does a puzzle.', 'Oh no! The piece does not fit.', 'Ana tries another way: she turns the piece.', 'The piece fits. Ana did it!'] },
];
// what a child can say to keep trying (right) and what makes a child stop (wrong)
const TRY_WORDS = ['Not yet.', 'I can try again.', 'I can ask for help.', 'I can try another way.'];
const STOP_WORDS = ['I give up.', 'I can’t do it.', 'I quit.'];

/* ================================================================ K-871 where does it live (PK4.I.B.1.b) */
// a classroom thing, the word the teacher says, the bin it goes back to (labelled with the same picture)
const MATERIALS = [
  ['toys/crayons', 'crayons', 'the crayon bin'],
  ['classroom/scissors', 'scissors', 'the scissors cup'],
  ['classroom/glue', 'glue', 'the glue box'],
  ['toys/blocks', 'blocks', 'the block bin'],
  ['classroom/book', 'books', 'the book bin'],
  ['tools/paint_brush', 'paint brushes', 'the paint cup'],
  ['classroom/marker', 'markers', 'the marker box'],
  ['classroom/paper', 'paper', 'the paper tray'],
];

/* ================================================================ K-872 one moment, two feelings (PK4.I.B.2.a, PK4.I.D.1) */
// one event, two children who feel differently; feel = a picture of emotions/; options are happy / sad / scared
const FEEL_FACES = { happy: 'emotions/happy', sad: 'emotions/sad', scared: 'emotions/scared' };
const SCENES = [
  { id: 'rain', event: 'weather/rainy', eventWord: 'rain', story: 'It is raining.', kids: [
    { name: 'Leo', g: 'm', feel: 'happy', why: 'Leo loves to jump in puddles.', pic: 'spring/puddle' },
    { name: 'Ana', g: 'f', feel: 'sad', why: 'Ana wanted to play at the park, but the park is closed in the rain.', pic: 'activities/playground' }] },
  { id: 'dog', event: 'pets/dog', eventWord: 'a big dog', story: 'A big dog runs up to say hello.', kids: [
    { name: 'Sam', g: 'm', feel: 'happy', why: 'Sam loves dogs. He wants to pet it.', pic: null },
    { name: 'Mia', g: 'f', feel: 'scared', why: 'Mia runs to hide behind the teacher.', pic: null }] },
  { id: 'slide', event: 'activities/playground', eventWord: 'the big slide', story: 'The class goes to the big, tall slide.', kids: [
    { name: 'Kim', g: 'f', feel: 'happy', why: 'Kim loves to go fast down the slide.', pic: null },
    { name: 'Ben', g: 'm', feel: 'scared', why: 'Ben thinks the slide is too high.', pic: null }] },
  { id: 'balloon', event: 'toys/balloon', eventWord: 'a balloon', story: 'The wind takes a balloon up into the sky.', kids: [
    { name: 'Zoe', g: 'f', feel: 'sad', why: 'It was Zoe’s balloon. Now it is gone.', pic: null },
    { name: 'Max', g: 'm', feel: 'happy', why: 'Max did not see whose balloon it was. He says: “Wow, look how high it flies!”', pic: null }] },
];
// a feeling, then a helpful and a hurtful thing to do (the art draws each action)
const FEEL_ACTIONS = [
  { feel: 'angry', face: 'emotions/angry', good: ['breathe', 'Take a big breath.'], bad: ['knock', 'Kick and knock the tower down.'] },
  { feel: 'sad', face: 'emotions/sad', good: ['tell', 'Tell a grown-up, “I feel sad.”'], bad: ['throw', 'Throw all the toys on the floor.'] },
  { feel: 'scared', face: 'emotions/scared', good: ['hold', 'Hold a grown-up’s hand.'], bad: ['run', 'Run away and hide alone.'] },
];

/* ================================================================ K-873 two friends, one toy (PK4.I.C.5) */
const TOYS = [['toys/car', 'toy car'], ['toys/ball', 'ball'], ['toys/teddy_bear', 'teddy bear'], ['toys/swing', 'swing'], ['toys/train', 'toy train']];
// the ways to solve it: fair or not (the art draws each one with the toy)
const FIXES = [
  { id: 'turns', short: 'Take turns', fair: true, say: 'Take turns: one plays, then the other.' },
  { id: 'timer', short: 'Use a timer', fair: true, say: 'Use a sand timer. When the sand runs out, switch.' },
  { id: 'adult', short: 'Ask a grown-up', fair: true, say: 'Ask a grown-up to help.' },
  { id: 'grab', short: 'Grab the toy', fair: false, say: 'Grab the toy away.' },
  { id: 'mine', short: 'Yell “Mine!”', fair: false, say: 'Yell, “Mine!” and keep it.' },
];

/* ================================================================ K-874 inside voice, outside voice (PK4.II.B.4) */
const VOICES = ['whisper', 'inside voice', 'outside voice'];
// where (and who): the voice that fits
const VOICE_PLACES = [
  { pic: 'classroom/librarian', said: 'In the library, at story time', key: 'whisper' },
  { pic: 'art:baby-asleep', said: 'A baby is sleeping', key: 'whisper' },
  { pic: 'activities/playground', said: 'Calling a friend far away on the playground', key: 'outside voice' },
  { pic: 'activities/soccer', said: 'Cheering at a soccer game outside', key: 'outside voice' },
  { pic: 'classroom/teacher', said: 'Talking with your teacher in the classroom', key: 'inside voice' },
  { pic: 'classroom/lunchbox', said: 'Talking with a friend at lunch', key: 'inside voice' },
  { pic: 'activities/reading', said: 'A friend is reading a book next to you in the library', key: 'whisper' },
];
// who and where together (level 3): the place alone does not tell the voice
const VOICE_WHO_WHERE = [
  { pic: 'activities/playground', said: 'Your teacher is right next to you on the playground.', key: 'inside voice' },
  { pic: 'activities/playground', said: 'Your friend is far away on the playground.', key: 'outside voice' },
  { pic: 'art:library-friends', said: 'Your friend is next to you in the library.', key: 'whisper' },
  { pic: 'art:baby-asleep', said: 'Your baby brother is asleep. You talk to your mom or dad.', key: 'whisper' },
  { pic: 'classroom/lunchbox', said: 'Your friend sits next to you at lunch.', key: 'inside voice' },
];
// the words that fit the listener: a friend at play or the principal
const GREETINGS = [
  { casual: 'Hi, Sam! Want to play?', polite: 'Good morning, Mr. Diaz.', pg: 'm', fg: 'm' },
  { casual: 'Hey, Lily! Look at this!', polite: 'Good morning, Mrs. Lee.', pg: 'f', fg: 'f' },
];

/* ================================================================ K-875 say it right (PK4.II.E.2) */
// one and more: [picture, one, more]; the teacher says one of the two words, the child circles that picture
const PLURALS = [
  ['pets/cat', 'cat', 'cats'], ['pets/dog', 'dog', 'dogs'], ['pets/rabbit', 'rabbit', 'rabbits'], ['pets/turtle', 'turtle', 'turtles'],
  ['pets/mouse', 'mouse', 'mice', true], ['body parts/foot', 'foot', 'feet', true], ['body parts/tooth', 'tooth', 'teeth', true], ['birds 2/goose', 'goose', 'geese', true],
];
// today and yesterday: the child says the past
const PAST = [
  ['activities/jumping', 'She jumps.', 'Yesterday she', 'jumped'],
  ['activities/painting', 'He paints.', 'Yesterday he', 'painted'],
  ['activities/baking', 'She bakes.', 'Yesterday she', 'baked'],
  ['activities/dancing', 'She dances.', 'Yesterday she', 'danced'],
  ['activities/soccer', 'He kicks the ball.', 'Yesterday he', 'kicked the ball'],
];
// his / her (two drawn children, each with a thing); they / he (one or two children)
const OWN_THINGS = [['toys/ball', 'ball'], ['accessories/hat', 'hat'], ['toys/teddy_bear', 'teddy bear'], ['toys/car', 'car']];

/* ================================================================ K-876 same or different (PK4.III.B.2) */
const SAME_WORDS = ['cat', 'pig', 'hen', 'cow', 'goat', 'sheep', 'duck', 'horse', 'bat', 'pen'];
// two words that differ in ONE sound (never a pair a Texas speaker may hear alike: no pin/pen, tin/ten, him/hem)
const DIFF_PAIRS = [['cat', 'cap'], ['bug', 'bag'], ['pig', 'big'], ['hen', 'ten'], ['goat', 'coat'], ['sheep', 'ship'], ['map', 'mop'], ['bat', 'hat'], ['fan', 'van'], ['sun', 'bun'], ['cake', 'rake'], ['bee', 'key']];
// pictured pairs (level 3): the teacher says one word, the child circles it
const PIC_PAIRS = [
  [['pets/cat', 'cat'], ['clothing/cap', 'cap']], [['farm animals/bee', 'bee'], ['around the house/key', 'key']], [['classroom/map', 'map'], ['around the house/mop', 'mop']],
  [['farm animals/goat', 'goat'], ['clothing/coat', 'coat']], [['farm animals/hen', 'hen'], ['classroom/pen', 'pen']], [['fruits/pear', 'pear'], ['forest creatures/bear', 'bear']],
  [['animals/bat', 'bat'], ['accessories/hat', 'hat']], [['bakery/cake', 'cake'], ['around the house/rake', 'rake']],
];

/* ================================================================ K-877 two words make one (PK4.III.B.3) */
// [first word, its picture, second word, its picture, the new word, its picture]
const COMPOUNDS = [
  ['sun', 'weather/sun', 'flower', 'spring/flower', 'sunflower', 'flowers/sunflower'],
  ['rain', 'weather/raindrop', 'bow', 'christmas/ribbon', 'rainbow', 'weather/rainbow'],
  ['star', 'christmas/star', 'fish', 'ocean life/fish', 'starfish', 'beach/starfish'],
  ['cup', 'kitchen tools/cup', 'cake', 'bakery/cake', 'cupcake', 'bakery/cupcake'],
  ['pan', 'around the house/pan', 'cake', 'bakery/cake', 'pancake', 'breakfast/pancake'],
  ['tooth', 'body parts/tooth', 'brush', 'around the house/brush', 'toothbrush', 'At the Supermarket/toothbrush'],
  ['foot', 'body parts/foot', 'ball', 'toys/ball', 'football', 'activities/football'],
  ['rain', 'weather/raindrop', 'coat', 'clothing/coat', 'raincoat', 'clothing/raincoat'],
  ['bird', 'spring/bird', 'house', 'miscellaneous/house', 'birdhouse', 'spring/birdhouse'],
  ['basket', 'At the Supermarket/basket', 'ball', 'toys/ball', 'basketball', 'activities/basketball'],
];

/* ================================================================ K-878 push the sounds (PK4.III.B.9) */
// [picture, word, its sounds as the teacher says them]
const SOUND_WORDS = [
  ['farm animals/bee', 'bee', ['b', 'ee']], ['around the house/key', 'key', ['k', 'ee']], ['clothing/shoe', 'shoe', ['sh', 'oo']],
  ['farm animals/cow', 'cow', ['k', 'ow']], ['bakery/pie', 'pie', ['p', 'ie']],
  ['weather/sun', 'sun', ['s', 'u', 'n']], ['pets/cat', 'cat', ['k', 'a', 't']], ['ocean life/fish', 'fish', ['f', 'i', 'sh']],
  ['classroom/map', 'map', ['m', 'a', 'p']], ['beach/boat', 'boat', ['b', 'oa', 't']], ['beach/kite', 'kite', ['k', 'ie', 't']],
  ['beach/net', 'net', ['n', 'e', 't']], ['beach/hat', 'hat', ['h', 'a', 't']], ['vehicles/bus', 'bus', ['b', 'u', 's']],
  ['pets/dog', 'dog', ['d', 'o', 'g']], ['farm animals/goat', 'goat', ['g', 'oa', 't']],
];

/* ================================================================ K-879 write it my way (PK4.IV.A.1, A.2, C.4, C.5) */
const PURPOSES = [
  { id: 'card', pic: 'post office/envelope', name: 'a card', for: 'A card for a friend', idea: 'Write to a friend: Happy birthday to you. Will you play with me?', mark: true },
  { id: 'list', pic: 'At the Supermarket/basket', name: 'a list', for: 'A list for the store', idea: 'Write what to buy: milk, bread, eggs.' },
  { id: 'sign', art: 'open-sign', name: 'a sign', for: 'A sign for our bakery', idea: 'Write a sign: OPEN, Cookies, Bread.' },
  { id: 'label', pic: 'kitchen tools/jar', name: 'a label', for: 'A label for a jar', idea: 'Write what is inside: cookies, buttons, crayons.' },
];
// short sentences to copy (level 3): the teacher reads each with its voice; the child adds the end mark
const END_SENTENCES = [
  ['I made a cake', '.'], ['We are open', '.'], ['I love you', '.'], ['The bread is hot', '.'],
  ['Do you like bread', '?'], ['Can you come to my party', '?'], ['Is it hot', '?'], ['Do you want a cookie', '?'],
];

/* ================================================================ K-880 our class thank-you note (PK4.IV.B.1, B.2) */
// [picture, who, what for, the name the note is written to (its title matches the person the picture shows)]
const THANK_WHO = [
  ['occupations/cook', 'our cafeteria cook', 'the yummy lunches', 'Mr. Lopez'],
  ['occupations/janitor', 'our school custodian', 'keeping our school clean', 'Mr. Diaz'],
  ['occupations/nurse', 'our school nurse', 'helping us when we get hurt', 'Ms. Kim'],
  ['classroom/librarian', 'our librarian', 'reading us stories', 'Ms. Ruiz'],
];
// the capital fix (level 3): the start of a line or a name gets a capital letter (the page adds two more from the name
// the note goes to: "To Ms. Kim" / "to Ms. Kim" and "Ms. Kim" / "ms. Kim")
const CAPITALS = [['Thank you', 'thank you'], ['From Room 4', 'from Room 4']];

/* ================================================================ K-883 label it (PK4.IV.C.3) */
// [picture, word, first letter, last letter]
const SPACE_WORDS = [
  ['weather/sun', 'sun', 'S', 'N'], ['space/moon', 'moon', 'M', 'N'], ['christmas/star', 'star', 'S', 'R'],
  ['space/rocket', 'rocket', 'R', 'T'], ['space/jupiter', 'planet', 'P', 'T'], ['space/astronaut', 'astronaut', 'A', 'T'],
];

/* ================================================================ K-885 which holds more (PK4.V.D.2) */
// [picture, word, how much it holds (a rank: a pair is asked only when the ranks are 2 or more apart)]
const CONTAINERS = [
  ['kitchen tools/spoon', 'spoon', 0], ['kitchen tools/cup', 'cup', 1], ['kitchen tools/bowl', 'bowl', 2], ['kitchen tools/pitcher', 'pitcher', 3],
  ['beach/bucket', 'bucket', 4], ['around the house/sink', 'sink', 4], ['around the house/bathtub', 'bathtub', 6], ['summer/pool', 'swimming pool', 8],
];

/* ================================================================ K-886 my day (PK4.V.D.4, PK4.VII.A.3) */
const DAY = [
  ['around the house/alarm_clock', 'Leo wakes up.', 'morning'],
  ['breakfast/cereal', 'Leo eats breakfast.', 'morning'],
  ['vehicles/school_bus', 'Leo rides the bus to school.', 'morning'],
  ['activities/playground', 'After school, Leo plays at the park.', 'afternoon'],
  ['toys/ball', 'After school, Leo plays ball with Grandpa.', 'afternoon'],
  ['toys/bicycle', 'After school, Leo rides his bike.', 'afternoon'],
  ['clothing/pajamas', 'Leo puts on his pajamas for bed.', 'night'],
  ['around the house/bed', 'Leo sleeps in his bed all night.', 'night'],
  ['space/moon', 'Leo looks at the moon from his window.', 'night'],
];
const TIMES = ['morning', 'afternoon', 'night'];
// before and after lunch (level 3)
const LUNCH_ORDER = [
  // each a list: one right and one wrong are drawn, so the right one is not always the longer name
  { q: 'Which comes before lunch?', right: [['breakfast/cereal', 'eating breakfast'], ['around the house/alarm_clock', 'waking up']], wrong: [['around the house/bed', 'going to bed']] },
  { q: 'Which comes after lunch?', right: [['around the house/bed', 'going to bed']], wrong: [['around the house/alarm_clock', 'waking up'], ['breakfast/cereal', 'eating breakfast']] },
];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/* ================================================================ K-887 like me, different from me (PK4.VII.A.1) */
// two friends of the same gender (the drawn children match the names); boys compare pants, girls hair style
const FRIEND_NAMES = [['Ana', 'Rosa', 'f'], ['Ben', 'Omar', 'm'], ['Mia', 'Lily', 'f'], ['Sam', 'Kai', 'm']];
// ways to say hello (the languages Texas classrooms hear most)
const HELLOS = [['Hello!', 'English'], ['¡Hola!', 'Spanish'], ['Xin chào!', 'Vietnamese'], ['Marhaba!', 'Arabic'], ['Nǐ hǎo!', 'Chinese'], ['Namaste!', 'Hindi']];
const BREAKFASTS = [['breakfast/cereal', 'cereal'], ['breakfast/pancake', 'pancakes'], ['breakfast/toast', 'toast'], ['breakfast/fried_egg', 'eggs'], ['breakfast/oatmeal', 'oatmeal'], ['breakfast/banana', 'a banana']];

/* ================================================================ K-888 our pretend bakery (PK4.VII.B.2, PK4.VIII.C.1) */
// [picture, word, price in coins (dots), need or want]
const BAKERY = [
  ['bakery/bread', 'bread', 2, 'need'], ['breakfast/milk', 'milk', 1, 'need'], ['At the Supermarket/apple', 'apple', 1, 'need'],
  ['bakery/cupcake', 'cupcake', 2, 'want'], ['bakery/cookie', 'cookie', 1, 'want'], ['bakery/doughnut', 'doughnut', 3, 'want'], ['bakery/pie', 'pie', 3, 'want'],
];
const ROLES = [['occupations/baker', 'baker'], ['At the Supermarket/basket', 'shopper'], ['occupations/cashier', 'cashier']];

/* ================================================================ K-889 our tablet time (PK4.X.A.1, A.2, A.5) */
// a digital tool, its name, what it helps us do (the art draws the doing)
const TOOLS = [
  ['classroom/tablet', 'tablet', 'tap', 'play a learning game'],
  ['activities/photography', 'camera', 'photo', 'take a photo'],
  ['classroom/computer', 'computer', 'type', 'type letters'],
  ['art:headphones', 'headphones', 'listen', 'listen to a story'],
];
const TABLET_STEPS = [
  ['ask', 'Ask a grown-up first.'],
  ['open', 'Open only what the teacher opens.'],
  ['tap', 'Tap and drag with one finger.'],
  ['close', 'When we are done, close it.'],
];
const SAFE_STEP = ['tell', 'Something scary or strange pops up? Tell a grown-up right away.'];

/* ================================================================ K-890 we found out (PK4.X.A.3, A.4) */
const WONDER = [
  { q: 'How big is a whale?', pic: 'ocean life/whale', found: 'A blue whale can be as long as two school buses.' },
  { q: 'What does an octopus eat?', pic: 'ocean life/octopus', found: 'An octopus eats crabs, clams and fish.' },
  { q: 'How many arms does a starfish have?', pic: 'beach/starfish', found: 'Most starfish have five arms.' },
  { q: 'How does a dolphin breathe?', pic: 'ocean life/dolphin', found: 'A dolphin swims up and breathes air through a hole on its head.' },
];
const LOOK_WHERE = [['classroom/tablet', 'a tablet'], ['classroom/book', 'a book'], ['occupations/teacher', 'ask a grown-up'], ['classroom/computer', 'a computer']];

module.exports = {
  TRY_STORIES, TRY_WORDS, STOP_WORDS, MATERIALS, FEEL_FACES, SCENES, FEEL_ACTIONS, TOYS, FIXES, VOICES, VOICE_PLACES, VOICE_WHO_WHERE, GREETINGS,
  PLURALS, PAST, OWN_THINGS, SAME_WORDS, DIFF_PAIRS, PIC_PAIRS, COMPOUNDS, SOUND_WORDS, PURPOSES, END_SENTENCES, THANK_WHO, CAPITALS, SPACE_WORDS,
  CONTAINERS, DAY, TIMES, LUNCH_ORDER, MONTHS, FRIEND_NAMES, HELLOS, BREAKFASTS, BAKERY, ROLES, TOOLS, TABLET_STEPS, SAFE_STEP, WONDER, LOOK_WHERE,
};

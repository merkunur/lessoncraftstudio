#!/usr/bin/env node
/**
 * The gate of batch curr-en T2 (2026-12-14): the 38 English K and grade-1 types K-753 … K-767 and G1-779 … G1-801
 * (factory types/_shared/curr-en-t2.js, modes in curr-en-t2-k.js / curr-en-t2-g1.js, bank data/curr-en/t2.js).
 *
 *   node qa/verify-curr-en-t2.js [--seeds=400] [--sweep=N] [--quick] [--no-render] [--no-poison] [--only=K-753,...]
 *   node qa/verify-curr-en-t2.js --poison      the poisons alone, each against its clean control
 *
 *   1  registry   every type loads from its own file (types/k or types/g1), English only, three levels, a slug no other
 *                 type uses, its title and three different level instructions in the English strings
 *   2  the bank   the factory's own bank check is clean, and the gate's OWN answer tables (written apart from the bank:
 *                 grammar by rule, judgement items by table) agree with every right answer the bank holds
 *   3  pages      seeds 1..SEEDS of every level: every closed item has one right option (a multi item: its 1/0 key), the
 *                 key is that option, the gate's own answer agrees, no option twice, a record part has no key, every
 *                 picture is in the library, colour and black-and-white never mixed, the teacher page carries a key
 *   4  tells      over all seeds of a type: the right place of shuffled options spread over every place; the right
 *                 option not mostly the longest; no column of a sorting table mostly right; copies 1 and 2 (and every
 *                 later pair of copies) never carry the same key pattern
 *   5  render     every type x level x copies 1-2 rendered and measured (its verify: stack 620-740, no collision, nothing
 *                 out of its card, pictures and words big enough), then every distinct page of seeds 1..SWEEP swapped
 *                 into the rendered page and measured
 *   6  poisons    every check spoiled in both directions (a right answer made wrong AND a wrong answer made right; a page
 *                 too tall AND too short; ...), each must fail with its own message, each against its clean control
 */
'use strict';
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const WG = path.join(__dirname, '..');
const cheerio = require(require.resolve('cheerio', { paths: [WG] }));
const { makeRng, instanceSeed } = require(path.join(WG, 'lib', 'rng.js'));
const { loadType } = require(path.join(WG, 'lib', 'load-types.js'));
const { resolveStrings, withLevelInstruction } = require(path.join(WG, 'i18n', 'strings.js'));
const resolve = require(path.join(WG, 'image-cache', 'resolve.js'));
const F = require(path.join(WG, 'types', '_shared', 'curr-en-t2.js'));
const B0 = require(path.join(WG, 'data', 'curr-en', 't2.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
// --poison: the poisons alone (with the 40-seed page checks they need for their clean controls), no render sweep
const POISON_ONLY = args.includes('--poison');
const SEEDS = Number(opt('seeds', QUICK || POISON_ONLY ? 40 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 8 : SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);

const MODE = {
  'K-753': 'kparts', 'K-754': 'real:k', 'K-755': 'knew:story', 'K-756': 'knew:fact', 'K-757': 'kcover:story', 'K-758': 'kcover:fact',
  'K-759': 'kreasons', 'K-760': 'kkinds', 'K-761': 'ktalkrules', 'K-762': 'kturns', 'K-763': 'kaskhelp', 'K-764': 'kdescribe',
  'K-765': 'kstars', 'K-766': 'kauthor', 'K-767': 'kfind',
  'G1-779': 'letters', 'G1-780': 'nouns', 'G1-781': 'agree', 'G1-782': 'preps', 'G1-783': 'commas', 'G1-784': 'affixes',
  'G1-785': 'real:g1', 'G1-786': 'reread', 'G1-787': 'connect', 'G1-788': 'meaning', 'G1-789': 'picwords', 'G1-790': 'keyidea',
  'G1-791': 'greasons', 'G1-792': 'gkinds', 'G1-793': 'compare:stories', 'G1-794': 'compare:texts', 'G1-795': 'clarify',
  'G1-796': 'listen', 'G1-797': 'askspeaker', 'G1-798': 'showtell', 'G1-799': 'sentences', 'G1-800': 'howto', 'G1-801': 'research',
};
const IDS = Object.keys(MODE).filter((id) => !ONLY.length || ONLY.includes(id));
// speaking-and-listening and writing pages that are open by design: no right answer anywhere on them
const OPEN = new Set(['K-762', 'K-764', 'K-765', 'K-766', 'G1-779', 'G1-786', 'G1-797', 'G1-798']);
// a closed type whose top level is the child's own writing (no right answer on it)
const OPEN_LEVEL = { 'G1-800': [3] };
// open template pages whose two copies may be the same page (the child's own content fills them)
const SAME_COPIES_OK = { 'K-766': [1, 2, 3], 'G1-779': [3], 'G1-798': [1, 2, 3] };
// a template page has no content words to tell its pages apart in a level set
const TEMPLATE = new Set(['G1-798']);

let pass = 0;
const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const norm = (s) => String(s).replace(/[\s⁠]+/g, ' ').trim();
const lc = (s) => norm(s).toLowerCase();

/* ================================================================ the gate's own answers (written apart from the bank) */
// kparts: a word ending in -s means more than one picture; the un-/-less/-y words by table
const OWN_KPARTS = { unhappy: 'one:emotions/sad', happy: 'one:emotions/happy', 'a cloudless sky': 'one:weather/sunny', 'a cloudy sky': 'one:weather/cloudy', 'a sleeveless shirt': 'one:clothing/tank_top' };
// things that are soft / noisy (school) and cozy / noisy / hot (home): the yes-nouns
const OWN_REAL = {
  soft: ['teddy_bear', 'sweater', 'mitten', 'scarf'], noisy_k: ['drum', 'whistle', 'trumpet', 'bell', 'xylophone', 'cymbals'],
  cozy: ['bed', 'armchair', 'couch', 'fireplace', 'slippers', 'sweater'], noisy_g1: ['vacuum_cleaner', 'blender', 'washing_machine', 'alarm_clock', 'lawn_mower', 'telephone'],
  hot: ['oven', 'stove', 'toaster', 'iron', 'heater', 'fireplace'],
};
// new words in a story or a fact text: the picture that shows the word
const OWN_NEWWORD = { drowsy: 'emotions/tired', terrified: 'emotions/scared', delighted: 'emotions/happy', furious: 'emotions/angry', glum: 'emotions/sad', startled: 'emotions/surprised',
  lantern: 'camping/lantern', ladle: 'kitchen tools/ladle', binoculars: 'camping/binoculars', icicle: 'winter/icicle', cocoa: 'winter/cocoa', hammock: 'camping/hammock', whisk: 'kitchen tools/whisk',
  stethoscope: 'hospital/stethoscope', thermometer: 'weather/thermometer', telescope: 'space/telescope', acorn: 'miscellaneous/acorn', igloo: 'winter/igloo', canoe: 'vehicles/canoe',
  crane: 'vehicles/crane', bud: 'spring/bud', compass: 'camping/compass' };
// the author's reasons (every other sentence about the topic is no reason)
const OWN_REASONS = new Set(['Bees make honey for us to eat.', 'Bees help flowers make seeds.', 'Milk helps your bones grow strong.', 'Milk helps keep your teeth strong.',
  'Brushing gets food off your teeth.', 'Brushing keeps your mouth fresh and clean.', 'Trees give us fruit to eat.', 'We use wood from trees to build houses.',
  'Sleep helps you learn at school.', 'Sleep gives you energy to run and play.', 'Running makes your heart strong.', 'Playing outside makes your muscles strong.']);
const OWN_POINTS = new Set(['Bees are helpful.', 'Milk is good for you.', 'We should brush our teeth.', 'Trees help us.', 'Sleep is good for you.', 'Moving your body is good for you.']);
// what kind of text: its first line
const OWN_KIND_K = { 'Bea the bee was lost.': 'story', 'A busy bee': 'poem', 'Bees make honey.': 'fact', 'Sam put on his boots.': 'story', 'The rain goes drip,': 'poem', 'Rain falls from clouds.': 'fact',
  'Ana made a snowman.': 'story', 'Snow on my hat,': 'poem', 'Snow is made of tiny bits of ice.': 'fact', 'Kit the cat saw a ball of yarn.': 'story', 'My cat is soft,': 'poem', 'Cats have soft fur.': 'fact',
  'Fox lost his red hat.': 'story', 'Owls hunt at night.': 'fact', 'The sun is up,': 'poem', 'Frogs live near ponds.': 'fact' };
const OWN_KIND_G1 = { 'Jen found a lost pup in the rain.': 'story', 'A pup is a baby dog.': 'info', 'Tad the frog wanted to sing.': 'story', 'A frog starts life as an egg.': 'info',
  'When Max woke up, the yard was white.': 'story', 'Snow falls when it is very cold.': 'info', 'Lin planted a seed in a cup.': 'story', 'Plants need sun and water.': 'info' };
// talk rules: the rule and its picture; children who keep a rule
const OWN_RULE_PIC = { 'Look at the one who is talking.': 'body parts/eye', 'Listen with your ears.': 'body parts/ear', 'Raise your hand and wait for your turn.': 'body parts/hand', 'One person talks at a time.': 'body parts/mouth', 'Talk about the story (stay on the topic).': 'classroom/book' };
const OWN_KEEPS = new Set(['Mia looks at Ben when he talks.', 'Ava raises her hand and waits.', 'Zoe listens to her friend.', 'Kim waits for her turn to talk.']);
// who can help, and what to ask
const OWN_HELP = { 'You did not hear what your teacher said.': ['classroom/teacher', 'Can you say that again, please?'], 'You fell at school and hurt your knee.': ['occupations/nurse', 'Can you help me? My knee hurts.'],
  'You want a book about sharks at the library.': ['occupations/librarian', 'Where are the books about sharks?'], 'You are lost at the park and cannot find your grown-up.': ['occupations/police_officer', 'Can you help me find my grown-up?'],
  'Your dog is sick.': ['occupations/veterinarian', 'Can you help my sick dog?'], 'You spilled water on the floor at school.': ['occupations/janitor', 'Can you help me clean it up, please?'] };
// our question and the fact that answers it (K: its picture; G1: the fact)
const OWN_FIND_K = { 'What do frogs eat?': 'insects and bugs/cricket', 'What do cows give us?': 'breakfast/milk', 'What do bees make?': 'breakfast/honey', 'What does a caterpillar turn into?': 'insects and bugs/butterfly',
  'What do squirrels eat?': 'miscellaneous/acorn', 'Where do birds keep their eggs?': 'spring/nest' };
const OWN_FIND_G1 = { 'What do owls eat?': 'Owls eat mice and bugs.', 'Where do turtles lay their eggs?': 'Turtles lay their eggs on land, in holes they dig.', 'What do cows eat?': 'Cows eat grass and hay.',
  'What do bees make honey from?': 'Bees make honey from nectar.', 'What do caterpillars eat?': 'Caterpillars eat leaves.',
  // level 3 asks in other words than the fact
  'What food do owls hunt for?': 'Owls eat mice and bugs.', 'Where do mother turtles put their eggs?': 'Turtles lay their eggs on land, in holes they dig.', 'What food do cows need?': 'Cows eat grass and hay.',
  'What do bees turn into honey?': 'Bees make honey from nectar.', 'What food does a caterpillar need?': 'Caterpillars eat leaves.' };
// which way: the sentence and its word
const OWN_PREP = { 'The dog runs|the ball.': 'toward', 'The cat runs|the dog.': 'away from', 'The bird flies|the tree.': 'over', 'The boat goes|the bridge.': 'under', 'The duck swims|the pond.': 'across',
  'The frog jumps|the pond.': null /* into or out of: by the scene */, 'The dog runs|the tree.': 'around', 'The dog runs far|the house.': 'beyond', 'The mouse runs|the tunnel.': 'through', 'The train goes|the tunnel.': 'through' };
const OWN_DURING = ['We sit still|the story.', 'It rained|recess.', 'Nobody talked|the puppet show.', 'The baby slept|the long car ride.'];
// word parts: a sentence and its word
const OWN_AFFIX_S = { 'Sam lost his kite. He was|.': 'unhappy', 'Dad will|the door with his key.': 'unlock', 'It is|to push a friend.': 'unkind', 'We liked the song, so we will|it.': 'replay',
  'I love this book. I will|it.': 'reread', 'My cup is empty. Can you|it?': 'refill', 'Ben picked up the toys. He was|.': 'helpful', 'Be|when you carry the eggs.': 'careful',
  'The|pup ran after its tail.': 'playful', 'Yesterday, the frog|into the pond.': 'jumped', 'Mom put three|on the table.': 'cups' };
// un- that undoes an action rather than meaning "not"
const OWN_UNDO = { unlock: 'open the lock' };
// because and so: the start and its ending
const OWN_CONNECT = { 'The flower can make seeds because': 'a bee brought pollen to it.', 'Pollen sticks to the bees’ legs, so': 'the bees carry it to the next flower.',
  'Puddles form because': 'rain fills low spots in the ground.', 'The sun comes out, so': 'the puddles dry up.', 'The snow melts because': 'the air gets warm.', 'The sun warms the snow, so': 'the snow turns to water.',
  'The caterpillar grows bigger because': 'it eats leaves all day.', 'The caterpillar changes inside the case, so': 'a butterfly comes out.' };
// what does the word mean
const OWN_MEANING = { hatch: 'come out of an egg', nectar: 'a sweet drink made by flowers', herd: 'a big group of animals', gills: 'the parts a fish breathes with', nocturnal: 'awake at night',
  migrate: 'travel far when the season changes', shelter: 'a place that keeps you safe', harvest: 'pick the crops when they are ready', den: 'an animal’s home in a cave or a hole' };
// from the picture, the words, or both
const OWN_PICWORDS = { 'A giraffe has a long neck.': 'both', 'A giraffe has spots.': 'the picture', 'Giraffes live in Africa.': 'the words', 'A baby giraffe is called a calf.': 'the words', 'Giraffes eat leaves from tall trees.': 'the words',
  'A zebra has black and white stripes.': 'both', 'A zebra has four legs.': 'the picture', 'Zebras eat grass.': 'the words', 'Zebras live in herds.': 'the words', 'A zebra can run very fast.': 'the words',
  'A penguin has a white belly.': 'both', 'A penguin has orange feet.': 'the picture', 'Penguins catch fish.': 'the words', 'Penguins cannot fly.': 'the words', 'Most penguins live where it is cold.': 'the words',
  'A turtle has a hard shell.': 'both', 'This turtle is green.': 'the picture', 'Turtles can live a long time.': 'the words', 'Baby flamingos are gray.': 'the words', 'A hedgehog sleeps in the day.': 'the words', 'Turtles lay their eggs on land, in holes they dig.': 'the words', 'A turtle can pull its head into its shell.': 'the words',
  'A flamingo has long, thin legs.': 'both', 'A flamingo is pink.': 'the picture', 'Flamingos eat tiny shrimp.': 'the words', 'Flamingos stand in shallow water.': 'the words',
  'A hedgehog has spines on its back.': 'both', 'A hedgehog has a little black nose.': 'the picture', 'A hedgehog eats bugs and worms.': 'the words', 'A hedgehog rolls into a ball when it is scared.': 'the words' };
// the key idea of a page: its caption
const OWN_KEYIDEA = { 'Apples grow on trees.': 'how apples grow on trees', 'Apples can be red, green, or yellow.': 'the colors and tastes of apples', 'We can bake an apple pie.': 'ways people eat apples',
  'A bee visits a flower.': 'bees visit flowers', 'Bees make honey.': 'how bees make honey', 'A bee has four wings.': 'how bees fly',
  'Penguins are birds.': 'penguins are birds that cannot fly', 'Penguins eat fish.': 'what penguins eat', 'Many penguins live on the ice.': 'where penguins live',
  // the captions of levels 2-3
  'From flower to apple': 'how apples grow on trees', 'Looking for nectar': 'bees visit flowers', 'Sweet and sticky': 'how bees make honey', 'Wings for swimming': 'penguins are birds that cannot fly',
  'Time to dive': 'what penguins eat', 'A cold, icy home': 'where penguins live' };
// two stories / two texts: who did it, which text tells it
const OWN_COMPARE = {
  'Who went to the park?': 'both', 'Who ran after a ball?': 'Pip', 'Who ran after a bug?': 'Kit', 'Who swam in the pond?': 'Pip', 'Who got stuck in a tree?': 'Kit', 'Who was glad at the end?': 'both', 'Who got help from Dad?': 'Kit',
  'Who put on boots?': 'both', 'Who made a snowman?': 'Ana', 'Who jumped in puddles?': 'Ben', 'Who played with a brother?': 'Ana', 'Who played with a sister?': 'Ben', 'Who went inside at the end?': 'both', 'Who had hot soup?': 'Ben',
  'Who got out of a pen?': 'both', 'Who ate grass?': 'Gus', 'Who took a nap?': 'Meg', 'Who was scared in the dark?': 'Gus', 'Who went into the barn?': 'Meg', 'Who got back home?': 'both', 'Who was found by Farmer Jo?': 'Gus',
  'A frog has long back legs.': 'both', 'A frog has smooth, wet skin.': 'Text 1', 'Frogs live near ponds.': 'Text 2', 'Frogs catch bugs to eat.': 'Text 2', 'A frog has big eyes.': 'Text 1',
  'Penguins can swim.': 'both', 'A penguin cannot fly.': 'Text 1', 'Penguins slide on their bellies.': 'Text 2', 'Penguins live where it is icy.': 'Text 2', 'A penguin catches fish with its beak.': 'Text 1',
  'A bee has black and yellow stripes.': 'both', 'A bee has four wings.': 'Text 1', 'A bee can sting.': 'Text 1', 'Bees make honey.': 'Text 2', 'Bees fly from flower to flower.': 'Text 2',
  'Which text has a picture with labels?': 'Text 1',
  // the level 3 pairs
  'Who lived by a garden?': 'both', 'Who ran from a barking dog?': 'both', 'Who dug under the fence?': 'Bun', 'Who wanted a carrot?': 'Bun', 'Who went home with no food?': 'Bun', 'Who found a nut?': 'Sid', 'Who ran up a tree?': 'Sid', 'Who hid food in a nest?': 'Sid',
  'Who was at the pond?': 'both', 'Who looked by the rocks?': 'both', 'Who was looking for friends?': 'Dot', 'Who heard a quack?': 'Dot', 'Who swam home with friends?': 'Dot', 'Who wanted a bug to eat?': 'Hop', 'Who jumped at a fly?': 'Hop', 'Who did not get what he wanted?': 'Hop',
  'Owls catch food to eat.': 'both', 'An owl has soft feathers.': 'Text 1', 'An owl can turn its head to look behind it.': 'Text 1', 'Most owls sleep in the day.': 'Text 2', 'Owls can fly without a sound.': 'Text 2',
  'A turtle has a hard shell.': 'both', 'A turtle can pull its head inside.': 'Text 1', 'Turtles move slowly on land.': 'Text 1', 'Some turtles live in the sea.': 'Text 2', 'A sea turtle lays its eggs in the sand.': 'Text 2' };
// ask to clear it up: what you hear and the question
const OWN_CLARIFY = { 'The pup was drenched after the rain.': 'What does “drenched” mean?', 'Hang your coat on the third hook by the door.': 'Can you say that again, please?',
  'Lin and Rosa were at the pond. Then she ran to get help.': 'Who ran to get help?', 'The bear did not come out of its den all winter.': 'Why did the bear stay in its den?',
  'The kids ate lunch in the gazebo.': 'What is a gazebo?', 'Our class will go to the zoo soon.': 'What day will we go to the zoo?' };
// listen and answer: the question and its picture (the text read aloud is on the teacher page)
const OWN_LISTEN = { 'What do they put on their feet?': 'clothing/boots', 'What do they ride?': 'vehicles/fire_truck', 'What does the truck have?': 'tools/ladder', 'What do they spray water with?': 'around the house/hose',
  'Where did the class go?': 'miscellaneous/orchard', 'What did the class pick?': 'fruits/apple', 'What did the class eat?': 'bakery/doughnut', 'How did the class get back to school?': 'vehicles/school_bus',
  'What did the child build by the water?': 'beach/sandcastle', 'What did the sister find?': 'beach/starfish', 'What did the family eat?': 'fruits/watermelon', 'What did the family sit under?': 'beach/beach_umbrella',
  'What did the class dig with?': 'spring/shovel', 'What did the class water the seeds with?': 'spring/watering_can', 'Who watched the class?': 'birds 2/robin', 'What did the class pick in June?': 'vegetables/carrot' };
// complete sentences; the part that makes a sentence complete
const OWN_COMPLETE = new Set(['The dog runs.', 'Mom made soup.', 'We play tag.', 'The bird sings.', 'Sam has a red hat.', 'The sun is hot.', 'My cat naps.', 'Dad reads to me.']);
const OWN_FIX = { '|jumps over the log.': 'The frog', 'The big red ball|': 'rolls away.', 'My mom and dad|': 'went to the store.', '|ran to the park.': 'Ben', 'A little gray cat|': 'sat on the mat.', '|swims in the pond.': 'The duck',
  'My little brother|': 'ate his lunch.', '|played in the snow all day.': 'The kids next door', 'The big brown dog|': 'dug a hole in the yard.', '|flew over the tall trees.': 'A red kite' };
// how-to: the steps in order (page A), and which page tells it
const OWN_STEPS = [['Wet your hands with water.', 'Rub your hands with soap.', 'Rinse off the soap.', 'Dry your hands with a towel.'], ['Fill a cup with soil.', 'Poke a hole with your finger.', 'Drop in a seed and cover it.', 'Give it a little water.'],
  ['Get two slices of bread.', 'Put a slice of cheese on one slice.', 'Put the other slice on top.', 'Cut it in half.']];
const OWN_HOWTO_PAGE = { 'Use soap.': 'both', 'Sing a song while you rub.': 'Page B', 'Use a towel.': 'Page A', 'Water the seed.': 'both', 'Set it in a sunny window.': 'Page B', 'Poke a hole with your finger.': 'Page A',
  'Put cheese on the bread.': 'both', 'Add lettuce.': 'Page B', 'Cut it in half.': 'Page A' };
const OWN_KIND_TELL = { story: 'a character', poem: 'it rhymes', fact: 'facts' };
const OWN_KIND_LABEL = { story: 'storybook', poem: 'poem', fact: 'fact book' };

// grammar by rule
const SING_SUBJ = /^(he|she|it)$/i, PLUR_SUBJ = /^(i|you|we|they)$/i;
function agreeAnswer(subject, a, b) {
  const base = a.length <= b.length ? a : b, sform = base === a ? b : a;
  const s = norm(subject);
  if (SING_SUBJ.test(s)) return sform;
  if (PLUR_SUBJ.test(s)) return base;
  const m = /^the (\w+)$/i.exec(s);
  if (!m) return null;
  return /s$/.test(m[1]) ? base : sform;
}
const POSS = (owner) => `${owner}’s`;
// the proper nouns of the noun page (levels 2-3 print them in lowercase)
const OWN_PROPER = new Set(['maya', 'ben', 'boston', 'rex', 'monday', 'july', 'texas', 'ms. lee', 'main street', 'tab', 'elm park', 'mill pond']);
const capWords = (s) => s.replace(/(^|\s)([a-z])/g, (m0, a, c) => a + c.toUpperCase());
function affixMeaning(word) {   // the meaning of a word from its parts (L1 items)
  let m;
  if (OWN_UNDO[word]) return OWN_UNDO[word];
  if ((m = /^un(\w+)$/.exec(word))) return 'not ' + m[1];
  if ((m = /^re(\w+)$/.exec(word))) return m[1] + ' again';
  if ((m = /^(\w+)ful$/.exec(word))) return 'full of ' + m[1];
  if ((m = /^(\w+)ed$/.exec(word))) return m[1] + ' in the past';
  if ((m = /^(\w+)s$/.exec(word))) return 'more than one ' + m[1];
  return null;
}
function affixWord(meaning) {   // the word built from its meaning (L3 items)
  let m;
  if ((m = /^not (\w+)$/.exec(meaning))) return 'un' + m[1];
  if ((m = /^(\w+) again$/.exec(meaning))) return 're' + m[1];
  if ((m = /^full of (\w+)$/.exec(meaning))) return m[1] + 'ful';
  if ((m = /^more than one (\w+)$/.exec(meaning))) return m[1] + 's';
  return null;
}
const MONTHS = /^(January|February|March|April|May|June|July|August|September|October|November|December)$/;
const isDateRight = (s) => /^[A-Z][a-z]+ \d{1,2}, \d{4}$/.test(s);
const isListRight = (s) => { const m = /(\w+), (\w+), and (\w+)/.exec(s); return !!m && (s.match(/,/g) || []).length === 2; };

/* ================================================================ 2. the bank against the own tables */
function bankFaults(B) {
  const f = [];
  const need = (c, m) => { if (!c) f.push(m); };
  for (const k of B.KPARTS) {
    const own = OWN_KPARTS[k.word] || (k.kind === 's' ? (/s$/.test(k.word) ? 'many:' : 'one:') + String(k.right).replace(/^(one|many):/, '') : null);
    need(own === k.right, `KPARTS ${k.word}: the bank says ${k.right}, the gate ${own}`);
    need(k.wrong !== k.right, `KPARTS ${k.word}: the wrong picture is the right one`);
  }
  for (const [rowWord, ownKey] of [['soft', 'soft'], ['noisy', 'noisy_k']]) {
    const r = B.REAL.k.rows[rowWord];
    for (const p of r.yes) need(OWN_REAL[ownKey].includes(p.split('/')[1]), `REAL k ${rowWord}: ${p} is not ${rowWord} for the gate`);
    for (const p of r.no) need(!OWN_REAL[ownKey].includes(p.split('/')[1]), `REAL k ${rowWord}: ${p} is ${rowWord} for the gate but stands with the no`);
  }
  for (const [rowWord, ownKey] of [['cozy', 'cozy'], ['noisy', 'noisy_g1'], ['hot', 'hot']]) {
    const r = B.REAL.g1.rows[rowWord];
    for (const p of r.yes) need(OWN_REAL[ownKey].includes(p.split('/')[1]), `REAL g1 ${rowWord}: ${p} is not ${rowWord} for the gate`);
    for (const p of r.no) need(!OWN_REAL[ownKey].includes(p.split('/')[1]), `REAL g1 ${rowWord}: ${p} is ${rowWord} for the gate but stands with the no`);
  }
  for (const x of B.NEWWORD_STORY.concat(B.NEWWORD_FACT)) { need(OWN_NEWWORD[x.word] === x.right, `NEWWORD ${x.word}: the bank says ${x.right}, the gate ${OWN_NEWWORD[x.word]}`); need(!x.wrong.includes(OWN_NEWWORD[x.word]) && !(x.close || []).includes(OWN_NEWWORD[x.word]), `NEWWORD ${x.word}: the right picture stands among the wrong`); }
  for (const p of B.POINTS) { need(OWN_POINTS.has(p.point), `POINTS ${p.id}: "${p.point}" is no point for the gate`); for (const r of p.reasons) need(OWN_REASONS.has(r[0]), `POINTS ${p.id}: "${r[0]}" is no reason for the gate`); for (const r of p.others) need(!OWN_REASONS.has(r[0]), `POINTS ${p.id}: "${r[0]}" is a reason for the gate but stands with the others`); }
  for (const k of B.KINDS_K) need(OWN_KIND_K[k.lines[0]] === k.kind, `KINDS_K ${k.id}: the bank says ${k.kind}, the gate ${OWN_KIND_K[k.lines[0]]}`);
  for (const k of B.KINDS_G1) need(OWN_KIND_G1[k.lines[0]] === k.kind, `KINDS_G1 ${k.id}: the bank says ${k.kind}, the gate ${OWN_KIND_G1[k.lines[0]]}`);
  for (const [r, p] of B.TALKRULES.rules.concat([B.TALKRULES.topic])) need(OWN_RULE_PIC[r] === p, `TALKRULES "${r}": the bank says ${p}, the gate ${OWN_RULE_PIC[r]}`);
  for (const [a, keeps] of B.TALKRULES.acts) need(OWN_KEEPS.has(a) === keeps, `TALKRULES act "${a}": the bank says ${keeps}`);
  for (const h of B.ASKHELP) { const o = OWN_HELP[h.text] || []; need(o[0] === h.who && o[1] === h.q, `ASKHELP ${h.id}: the bank says ${h.who} / ${h.q}, the gate ${o.join(' / ')}`); need(!h.whoWrong.includes(h.who) && !h.qWrong.includes(h.q), `ASKHELP ${h.id}: the right answer stands among the wrong`); }
  for (const r of B.RESEARCH) need(r.facts[r.answer] && r.facts[r.answer][1] === OWN_FIND_K[r.q], `RESEARCH ${r.id}: the bank answers ${r.facts[r.answer] && r.facts[r.answer][1]}, the gate ${OWN_FIND_K[r.q]}`);
  for (const r of B.RESEARCH_G1) need(r.facts[r.answer] === OWN_FIND_G1[r.q], `RESEARCH_G1 ${r.id}: the bank answers "${r.facts[r.answer]}", the gate "${OWN_FIND_G1[r.q]}"`);
  for (const p of B.PREPS) { const o = OWN_PREP[p.s.join('|')]; const own = o === null ? { into: 'into', outof: 'out of' }[p.path] : o; need(own === p.right, `PREPS ${p.id}: the bank says ${p.right}, the gate ${own}`); need(!p.wrong.includes(p.right), `PREPS ${p.id}: the right word stands among the wrong`); }
  for (const p of B.PREPS_TIME) { need(OWN_DURING.includes(p.s.join('|')) && p.right === 'during', `PREPS_TIME ${p.id}: the bank says ${p.right}`); need(!p.wrong.includes('during'), `PREPS_TIME ${p.id}: "during" stands among the wrong`); }
  for (const [n, v1, v2] of B.AGREE.nouns.map((x) => [x[0], x[2], x[3]])) need((v2 === v1 + 's' || v2 === v1 + 'es') && agreeAnswer('The ' + n, v1, v2) === v2 && agreeAnswer('The ' + n + 's', v1, v2) === v1, `AGREE ${n}: ${v1}/${v2} is no base and -s pair`);
  for (const [common, proper] of B.NOUNS.pairs) need(/^[a-z]/.test(common) && /^[A-Z]/.test(proper), `NOUNS ${common}/${proper}: a common noun with a capital or a proper noun without one`);
  for (const x of B.AFFIXES) {
    need(affixMeaning(x.word) === x.means, `AFFIXES ${x.word}: the bank means "${x.means}", the gate "${affixMeaning(x.word)}"`);
    const own = OWN_AFFIX_S[x.s.filter(Boolean).join('|')];
    need(own === x.word, `AFFIXES ${x.word}: the sentence "${x.s.join(' __ ')}" takes "${own}" for the gate`);
    need(!(x.foils || []).includes(affixMeaning(x.word)), `AFFIXES ${x.word}: its meaning stands among the foils`);
  }
  for (const c of B.CONNECT) for (const l of c.links) { need(OWN_CONNECT[l.a] === l.right, `CONNECT "${l.a}": the bank says "${l.right}"`); need(!l.wrong.includes(l.right), `CONNECT "${l.a}": the right ending stands among the wrong`); }
  for (const w of B.WORDMEANING) { need(OWN_MEANING[w.id] === w.right, `WORDMEANING ${w.id}: the bank says "${w.right}"`); need(!w.wrong.includes(w.right), `WORDMEANING ${w.id}: the right meaning stands among the wrong`); }
  for (const p of B.PICWORDS) for (const [s, k] of p.facts) need(OWN_PICWORDS[s] === { pic: 'the picture', words: 'the words', both: 'both' }[k], `PICWORDS "${s}": the bank says ${k}, the gate ${OWN_PICWORDS[s]}`);
  for (const t of B.KEYIDEA) for (const p of t.pages) for (const c of [p.caption, p.cap2].filter(Boolean)) need(OWN_KEYIDEA[c] === p.key, `KEYIDEA "${c}": the bank says "${p.key}"`);
  for (const p of B.TWOSTORIES.concat(B.TWOSTORIES_L3 || [])) for (const [s, k] of p.s) { const own = OWN_COMPARE['Who ' + s.replace(/\.$/, '?')]; need(own === (k === 'both' ? 'both' : k === 'a' ? p.a.name : p.b.name), `TWOSTORIES "${s}": the bank says ${k}, the gate ${own}`); }
  for (const p of B.TWOTEXTS.concat(B.TWOTEXTS_L3 || [])) for (const [s, k] of p.s) need(OWN_COMPARE[s] === { a: 'Text 1', b: 'Text 2', both: 'both' }[k], `TWOTEXTS "${s}": the bank says ${k}, the gate ${OWN_COMPARE[s]}`);
  for (const c of B.CLARIFY) { need(OWN_CLARIFY[c.heard] === c.right, `CLARIFY "${c.heard}": the bank says "${c.right}"`); need(!c.wrong.includes(c.right) && !(c.near || []).includes(c.right), `CLARIFY ${c.id}: the right question stands among the wrong`); }
  for (const l of B.LISTEN) for (const [q, r, w] of l.qs) { need(OWN_LISTEN[q] === r, `LISTEN "${q}": the bank says ${r}, the gate ${OWN_LISTEN[q]}`); need(!w.includes(r), `LISTEN "${q}": the right picture stands among the wrong`); }
  for (const s of B.SENTENCES.complete) need(OWN_COMPLETE.has(s), `SENTENCES "${s}" is not complete for the gate`);
  for (const s of B.SENTENCES.notComplete) need(!OWN_COMPLETE.has(s), `SENTENCES "${s}" is complete for the gate but stands with the not complete`);
  for (const x of B.SENTENCES.fix.concat(B.SENTENCES.fixL3 || [])) { need(OWN_FIX[x.s.join('|')] === x.right, `SENTENCES fix "${x.s.join('__')}": the bank says "${x.right}"`); need(!x.wrong.includes(x.right), 'SENTENCES fix: the right part stands among the wrong'); }
  for (const h of B.HOWTO) { need(OWN_STEPS.some((st) => st.join('|') === h.a.join('|')), `HOWTO ${h.id}: page A is not in the gate's order`); for (const [s, k] of h.d) need(OWN_HOWTO_PAGE[s] === { a: 'Page A', b: 'Page B', both: 'both' }[k], `HOWTO "${s}": the bank says ${k}, the gate ${OWN_HOWTO_PAGE[s]}`); }
  for (const d of B.COMMAS.dates) need(MONTHS.test(d[0]) && Number.isInteger(d[1]) && d[1] >= 1 && d[1] <= 31 && d[2] >= 2024, `COMMAS date ${d.join(' ')} is no date`);
  for (const l of B.COMMAS.lists) need(Array.isArray(l[1]) && l[1].length === 3, `COMMAS list "${l[0]}" is not a list of three`);
  return f;
}

/* ================================================================ 3. one page */
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'en', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: b.extraPages || [] };
}
const PIC_OK = new Map();
function picExists(p) {
  if (!PIC_OK.has(p)) { const [th, ...n] = p.split('/'); let okp = false; try { okp = !!resolve.fileUri(th, n.join('/')); } catch (e) { okp = false; } PIC_OK.set(p, okp); }
  return PIC_OK.get(p);
}
const FIXED_LABELS = [['common noun', 'proper noun'], ['a reason', 'not a reason'], ['complete', 'not complete'], ['a story', 'gives information'], ['characters', 'facts'], ['storybook', 'poem', 'fact book'],
  ['a character', 'it rhymes', 'facts'], ['the picture', 'the words'], ['the picture', 'the words', 'both'], ['Page A', 'both', 'Page B'], ['Text 1', 'both', 'Text 2'], ['good', 'not'], ['activities/writing', 'occupations/artist']];
const isFixed = (opts) => FIXED_LABELS.some((l) => l.join('|') === opts.join('|')) || (opts.length === 3 && opts[1] === 'both');
/** the text of an element without its options and without nested items */
function bare$($, el, dropItems = true) { const c = $(el).clone(); c.find('style,svg').remove(); if (dropItems) c.find('[data-c3-item]').remove(); c.find('[data-c3-opt]').remove(); return norm(c.text()); }

/** the gate's own answer of one item, or undefined when the gate holds none (null: the item has no right answer to check) */
function ownAnswer(mode, $, it, opts) {
  const id = $(it).attr('data-c3-item');
  if (/^own/.test(id)) return null;
  const card = $(it).closest('.l2-card');
  const ctx = bare$($, card.length ? card : $(it).parent());
  const self = bare$($, it, false);
  const hasAll = (s) => ctx.includes(s);
  const m = mode.split(':')[0];
  if (m === 'kparts') { const w = ctx.replace(/^\d+\s*/, ''); return OWN_KPARTS[w] || (/s$/.test(w) ? opts.find((o) => o.startsWith('many:')) : opts.find((o) => o.startsWith('one:'))); }
  if (m === 'real') {
    const word = (/that is (\w+)\./.exec(ctx) || [])[1];
    const set = OWN_REAL[word === 'noisy' ? (mode === 'real:k' ? 'noisy_k' : 'noisy_g1') : word];
    return set ? opts.map((p) => (set.includes(p.split('/')[1]) ? 1 : 0)).join('') : undefined;
  }
  if (m === 'knew') { const w = (/What does “([^”]+)” mean\?/.exec(ctx) || [])[1]; return OWN_NEWWORD[w]; }
  if (m === 'kcover') {
    const name = norm($(it).parent().children('span').first().text());
    const jobs = {};
    $(it).closest('[data-t2-cover]').find('[data-t2-bookcover] .t2-read').each((i, e) => {
      const line = norm($(e).text()), who = norm($(e).find('b').text());
      if (/^Written and illustrated by/.test(line)) jobs[who] = '11';
      else if (/^Written by/.test(line)) jobs[who] = 'activities/writing';
      else if (/^Illustrated by/.test(line)) jobs[who] = 'occupations/artist';
    });
    return jobs[name];
  }
  if (m === 'kreasons') {
    const byPic = {}; for (const p of B0.POINTS) for (const r of p.reasons.concat(p.others)) byPic[r[1]] = r[0];
    return opts.map((p) => (OWN_REASONS.has(byPic[p]) ? 1 : 0)).join('');
  }
  if (m === 'kkinds' || m === 'gkinds') {
    const table = m === 'kkinds' ? OWN_KIND_K : OWN_KIND_G1;
    const first = Object.keys(table).find((l) => hasAll(l));
    if (!first) return undefined;
    const kind = table[first];
    if (m === 'kkinds') return /^k/.test(id) ? OWN_KIND_LABEL[kind] : OWN_KIND_TELL[kind];
    return /^k/.test(id) ? (kind === 'story' ? 'a story' : 'gives information') : (kind === 'story' ? 'characters' : 'facts');
  }
  if (m === 'ktalkrules') {
    if (/^r/.test(id)) { const r = Object.keys(OWN_RULE_PIC).find((x) => self.includes(x)); return r ? OWN_RULE_PIC[r] : undefined; }
    const a = [...OWN_KEEPS].concat(B0.TALKRULES.acts.map((x) => x[0])).find((x) => ctx.includes(x));
    return a ? (OWN_KEEPS.has(a) ? 'good' : 'not') : undefined;
  }
  if (m === 'kaskhelp') { const p = Object.keys(OWN_HELP).find((x) => hasAll(x)); return p ? OWN_HELP[p][/^who/.test(id) ? 0 : 1] : undefined; }
  if (m === 'kfind') { if (id === 'draw') return null; const q = Object.keys(OWN_FIND_K).find((x) => $.root().text().includes(x)); return q ? OWN_FIND_K[q] : undefined; }
  if (m === 'nouns') {
    if (/^r/.test(id)) return /^[A-Z]/.test(ctx) || OWN_PROPER.has(lc(ctx)) ? 'proper noun' : 'common noun';
    if (id === 'cap') { const names = []; $('[data-c3-item]').each((i, e) => { if (!/^r\d/.test($(e).attr('data-c3-item'))) return; const c = $(e).closest('.l2-card'); const t = bare$($, c.length ? c : $(e).parent()); if (OWN_PROPER.has(lc(t))) names.push(capWords(lc(t))); }); return names.join(', '); }
    const mm = /^\d*\s*(.+?) has an? (\w+)\./.exec(ctx);
    if (!mm) return undefined;
    const owner = mm[1].replace(/^The /, 'the ');
    return opts.length ? `${POSS(owner)} ${mm[2]}` : POSS(owner.replace(/^the /, ''));
  }
  if (m === 'agree') { const s = ctx.replace(/^\d+\s*/, '').replace(/\..*$/, '').replace(/ or .*$/, ''); const pair = opts.length ? opts : ((/(\w+) or (\w+)\?/.exec(ctx) || []).slice(1)); return pair.length === 2 ? agreeAnswer(s, pair[0], pair[1]) : undefined; }
  if (m === 'preps') {
    const k = Object.keys(OWN_PREP).find((x) => { const [a, b] = x.split('|'); return ctx.includes(a + ' ') && ctx.endsWith(b) && ctx.replace(/^\d+\s*/, '').startsWith(a); });
    if (k) { if (OWN_PREP[k] !== null) return OWN_PREP[k]; const sc = $(it).closest('[data-t2-prep]').attr('data-t2-prep'); return sc ? { into: 'into', outof: 'out of' }[sc] : undefined; }
    if (OWN_DURING.some((x) => { const [a, b] = x.split('|'); return ctx.includes(a) && ctx.includes(b); })) return 'during';
    return undefined;
  }
  if (m === 'commas') {
    if (!$(it).attr('data-c3-multi')) { const r = opts.find((o) => isDateRight(o) || isListRight(o)); return r; }
    const c = $(it).clone(); c.find('[data-c3-opt]').replaceWith(' | '); const seg = norm(c.text()).split('|').map(norm);
    const boxes = seg.length - 1;
    const want = Array(boxes).fill(0);
    if (MONTHS.test(seg[0])) want[1] = 1;
    else { const and = seg.indexOf('and'); if (and >= 2) { want[and - 2] = 1; want[and - 1] = 1; } }
    return want.join('');
  }
  if (m === 'affixes') {
    if (/^m/.test(id)) return affixMeaning(ctx.replace(/^\d+\s*/, ''));
    if (/^b/.test(id)) return affixWord(ctx.replace(/^\d+\s*/, '').replace(/\s*=\s*$/, ''));
    const k = Object.keys(OWN_AFFIX_S).find((x) => x.split('|').every((p) => ctx.includes(p)));
    return k ? OWN_AFFIX_S[k] : undefined;
  }
  if (m === 'connect') { const k = Object.keys(OWN_CONNECT).find((x) => ctx.includes(x)); return k ? OWN_CONNECT[k] : undefined; }
  if (m === 'meaning') { const w = (/What does “([^”]+)” mean\?/.exec(ctx) || [])[1]; return OWN_MEANING[w]; }
  if (m === 'picwords') { const s = Object.keys(OWN_PICWORDS).find((x) => ctx === x || ctx.startsWith(x)); return s ? OWN_PICWORDS[s] : undefined; }
  if (m === 'keyidea') { if (!opts.length && /^k/.test(id)) { /* the written key idea */ } const k = Object.keys(OWN_KEYIDEA).find((x) => ctx.includes(x)); return k ? OWN_KEYIDEA[k] : undefined; }
  if (m === 'greasons') { if (id === 'point') return opts.find((o) => OWN_POINTS.has(o)); return OWN_REASONS.has(ctx) ? 'a reason' : 'not a reason'; }
  if (m === 'compare') { const k = Object.keys(OWN_COMPARE).find((x) => ctx === x || ctx.includes(x)); return k ? OWN_COMPARE[k] : undefined; }
  if (m === 'clarify') { const k = Object.keys(OWN_CLARIFY).find((x) => ctx.includes(x)); return k ? OWN_CLARIFY[k] : undefined; }
  if (m === 'listen') { const k = Object.keys(OWN_LISTEN).find((x) => ctx.includes(x)); return k ? OWN_LISTEN[k] : undefined; }
  if (m === 'sentences') { if (/^s/.test(id)) return OWN_COMPLETE.has(ctx) ? 'complete' : 'not complete'; const k = Object.keys(OWN_FIX).find((x) => x.split('|').filter(Boolean).every((p) => ctx.includes(p))); return k ? OWN_FIX[k] : undefined; }
  if (m === 'howto') {
    if (/^o/.test(id)) { const st = OWN_STEPS.find((s) => s.some((x) => ctx.includes(x))); return st ? String(st.findIndex((x) => ctx.includes(x)) + 1) : undefined; }
    if (/^d/.test(id)) { const k = Object.keys(OWN_HOWTO_PAGE).find((x) => ctx.includes(x)); return k ? OWN_HOWTO_PAGE[k] : undefined; }
    return null;
  }
  if (m === 'research') {
    if (id !== 'fact') return null;
    const q = Object.keys(OWN_FIND_G1).find((x) => $.root().text().includes(x));
    if (!q) return undefined;
    let n;
    $('[data-t2-factpage] [data-t2-line]').each((i, e) => { if (norm($(e).text()).endsWith(OWN_FIND_G1[q])) n = $(e).attr('data-t2-line'); });
    return n;
  }
  return undefined;
}

/** every fault of one built page; `items` (out) collects the closed items for the tells */
function pageFaults(id, lv, built, items) {
  const f = [];
  const P = `${id} L${lv}`;
  const mode = MODE[id];
  const $ = cheerio.load(built.html, null, false);
  const root = $('[data-dk^="c3-t2-"]');
  if (root.length !== 1) return [`${P}: no page root`];
  if (Number(root.attr('data-c3-level')) !== lv) f.push(`${P}: the root says level ${root.attr('data-c3-level')}`);
  // pictures: in the library; colour and black-and-white never mixed
  const pics = $('[data-c3-pic]').map((i, e) => $(e).attr('data-c3-pic')).get();
  for (const p of new Set(pics)) if (!picExists(p)) f.push(`${P}: the picture ${p} is not in the library`);
  const bw = new Set(pics.map((p) => / bw/.test(p.split('/')[0])));
  if (bw.size > 1) f.push(`${P}: colour and black-and-white pictures mixed`);
  let keyed = 0;
  $('[data-c3-item]').each((i, it) => {
    const iid = $(it).attr('data-c3-item');
    const key = $(it).attr('data-c3-key');
    const multi = !!$(it).attr('data-c3-multi');
    const optEls = $(it).find('[data-c3-opt]').toArray();
    const opts = optEls.map((o) => $(o).attr('data-c3-opt'));
    const rights = optEls.map((o) => ($(o).attr('data-c3-right') === '1' ? 1 : 0));
    if ($(it).closest('[data-t2-record]').length) { f.push(`${P} ${iid}: an item inside a record part`); return; }
    if (key === undefined || key === '') { f.push(`${P} ${iid}: no key`); return; }
    keyed++;
    if (new Set(opts).size !== opts.length) f.push(`${P} ${iid}: an option twice`);
    if (opts.length) {
      if (opts.length < 2) f.push(`${P} ${iid}: one option only`);
      if (multi) { if (rights.join('') !== key) f.push(`${P} ${iid}: the multi key ${key} is not its right options ${rights.join('')}`); if (!rights.includes(1)) f.push(`${P} ${iid}: no right option`); }
      else {
        const r = rights.reduce((a, b) => a + b, 0);
        if (r !== 1) f.push(`${P} ${iid}: not one right option (${r})`);
        else if (opts[rights.indexOf(1)] !== key) f.push(`${P} ${iid}: the key "${key}" is not the right option "${opts[rights.indexOf(1)]}"`);
      }
    }
    const own = ownAnswer(mode, $, it, opts);
    if (own === undefined) f.push(`${P} ${iid}: the gate holds no answer for this item (${norm($(it).closest('.l2-card').text()).slice(0, 40)})`);
    else if (own !== null && String(own) !== key) f.push(`${P} ${iid}: the key "${key}" is not the gate's answer "${own}"`);
    if (items && opts.length && !multi) items.push({ opts, right: rights.indexOf(1), fixed: isFixed(opts), page: 0 });
  });
  $('[data-t2-record] [data-c3-right]').each(() => { f.push(`${P}: a record part carries a right answer`); });
  if (OPEN.has(id) && keyed) f.push(`${P}: an open page carries ${keyed} keyed items`);
  if (!OPEN.has(id) && !(OPEN_LEVEL[id] || []).includes(lv) && !keyed) f.push(`${P}: no keyed item on a closed page`);
  // the teacher page: present, with a key where the page has keyed items
  const X = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  if (!X('[data-c3-teacherpage]').length) f.push(`${P}: no teacher page`);
  else if (keyed && !X('[data-c3-teacherlabel]').filter((i, e) => /^Key/.test(norm(X(e).text()))).length) f.push(`${P}: the teacher page has no key`);
  if (OPEN.has(id) && !/no wrong answer/i.test(X.root().text()) && /^K-76[2-5]|^G1-79[78]/.test(id)) f.push(`${P}: the teacher strip of an open speaking page does not say there is no wrong answer`);
  return f;
}
/** the answer pattern of a page: every key with the place of its right option(s) */
const keyVector = (html) => { const $ = cheerio.load(html, null, false); return $('[data-c3-item]').map((i, e) => $(e).attr('data-c3-key') + '@' + $(e).find('[data-c3-opt]').map((j, o) => $(o).attr('data-c3-right') || '0').get().join('')).get().join('|'); };
// consecutive later copies may share a pattern by chance on a page of few two-way items; more often than this is no chance
const LATER_SAME_MAX = 0.35;

/* ================================================================ 4. the tells over many pages */
function tellFaults(id, items, pairs) {
  const f = [];
  // the place of the right option among shuffled options
  const byK = {};
  for (const it of items.filter((x) => !x.fixed)) { const k = it.opts.length; (byK[k] = byK[k] || Array(k).fill(0))[it.right]++; }
  for (const [k, c] of Object.entries(byK)) {
    const n = c.reduce((a, b) => a + b, 0);
    if (n < 60) continue;
    c.forEach((x, i) => { const share = x / n; if (share < 0.5 / k || share > 1.6 / k) f.push(`${id}: the right option sits at place ${i + 1} of ${k} in ${Math.round(share * 100)} % of ${n} items`); });
  }
  // the right option the longest (text options)
  for (const two of [false, true]) {
    const its = items.filter((x) => !x.fixed && !x.opts.some((o) => o.includes('/')) && (two ? x.opts.length === 2 : x.opts.length >= 3) && x.opts.every((o) => o.length > 3));
    if (its.length < 60) continue;
    const longest = its.filter((x) => x.opts[x.right].length > Math.max(...x.opts.filter((o, i) => i !== x.right).map((o) => o.length))).length;
    const lim = two ? 0.7 : 0.55;
    if (longest / its.length > lim) f.push(`${id}: the right option is the longest in ${Math.round((100 * longest) / its.length)} % of ${its.length} items (${two ? 'two' : 'three or more'} options)`);
  }
  // a column of a sorting table that is mostly right
  const fixed = items.filter((x) => x.fixed);
  if (fixed.length >= 60) {
    const cnt = {}; for (const x of fixed) { const lab = x.opts[x.right]; cnt[lab] = (cnt[lab] || 0) + 1; }
    for (const [lab, c] of Object.entries(cnt)) if (c / fixed.length > 0.8) f.push(`${id}: "${lab}" is right in ${Math.round((100 * c) / fixed.length)} % of ${fixed.length} sorting rows`);
  }
  // copies: 1 and 2 never alike; later pairs of copies alike at most 5 %
  for (const [lv, list] of Object.entries(pairs)) {
    if (!list.length) continue;
    const [first, ...rest] = list;
    const sameOk = (SAME_COPIES_OK[id] || []).includes(Number(lv));
    if (!sameOk && first.same) f.push(`${id} L${lv}: copies 1 and 2 carry the same ${first.keyed ? 'key pattern' : 'page'}`);
    const same = rest.filter((x) => x.same).length;
    if (!sameOk && rest.length && same / rest.length > LATER_SAME_MAX) f.push(`${id} L${lv}: ${same} of ${rest.length} later pairs of copies carry the same ${first.keyed ? 'key pattern' : 'page'}`);
  }
  return f;
}

// levels that rise by their content, not by their amount: the reason, and a test on the pages that proves it
const pageText = (h) => norm(cheerio.load(h, null, false).root().text());
const keysOf = (h) => { const $ = cheerio.load(h, null, false); return $('[data-c3-item]').map((i, e) => $(e).attr('data-c3-key')).get(); };
const CONTENT_RISE = {
  'G1-779': { 2: ['level 1 prints capitals, level 2 the small letters with their harder shapes', (A, Z) => A.every((h) => /data-t2-letter="[A-Z]"/.test(h) && !/data-t2-letter="[a-z]"/.test(h)) && Z.every((h) => /data-t2-letter="[a-z]"/.test(h) && !/data-t2-letter="[A-Z]"/.test(h))] },
  'G1-781': { 2: ['level 2 adds the subjects I, you, we, they (no -s) to the nouns', (A, Z) => A.every((h) => !/(^|[^A-Za-z])(I|You|We|They)\b/.test(pageText(h))) && Z.some((h) => /(^|[^A-Za-z])(I|You|We|They)\b/.test(pageText(h)))] },
  'G1-782': { 2: ['level 1 toward, away from, over, under; level 2 across, through, around, into, out of, beyond', (A, Z) => A.every((h) => keysOf(h).every((k) => ['toward', 'away from', 'over', 'under'].includes(k))) && Z.every((h) => keysOf(h).every((k) => ['across', 'through', 'around', 'into', 'out of', 'beyond'].includes(k)))] },
  'K-764': { 3: ['level 3 tells about a past event (who, where, how it felt) and answers a partner\'s question', (A, Z) => Z.every((h) => /Who was there\?/.test(pageText(h)) && /asks you one question/.test(pageText(h))) && A.every((h) => !/Who was there\?/.test(pageText(h)))] },
};
/** a level that does not rise: from each level to the next the page must ask more (items, options, words to read, own parts) */
function riseFaults(id, sig) {
  const f = [];
  const M = ['choose', 'produce', 'words', 'own', 'open'];
  for (const lv of [1, 2]) {
    const a = sig[lv], z = sig[lv + 1];
    const d = (CONTENT_RISE[id] || {})[lv + 1];
    if (d && d[1](a.pages || [], z.pages || [])) continue;
    if (d) { f.push(`${id}: level ${lv + 1} should rise by its content (${d[0]}) but the pages do not show it`); continue; }
    if (!M.some((m) => z[m] / z.n > 1.1 * (a[m] / a.n) + 0.01)) f.push(`${id}: level ${lv + 1} asks no more than level ${lv} (${M.map((m) => `${m} ${(a[m] / a.n).toFixed(1)}→${(z[m] / z.n).toFixed(1)}`).join(', ')})`);
  }
  return f;
}

/* ================================================================ run */
(async () => {
  const t0 = Date.now();
  // 1. registry
  const STR = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'strings.en.json'), 'utf8'));
  const LVL = JSON.parse(fs.readFileSync(path.join(WG, 'i18n', 'level-instructions.json'), 'utf8'));
  const slugsElsewhere = new Map();
  for (const dir of ['k', 'g1', 'g2', 'g3', 'pre-k', 'prek', 'p']) {
    const d = path.join(WG, 'types', dir);
    if (!fs.existsSync(d)) continue;
    for (const fn of fs.readdirSync(d).filter((x) => x.endsWith('.js'))) {
      const txt = fs.readFileSync(path.join(d, fn), 'utf8');
      const m = /slug:\s*["']([^"']+)["']/.exec(txt);
      if (m) { const owner = fn.replace(/\.js$/, ''); if (!slugsElsewhere.has(m[1])) slugsElsewhere.set(m[1], []); slugsElsewhere.get(m[1]).push(owner); }
    }
  }
  const types = {};
  for (const id of IDS) {
    let t;
    try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    types[id] = t;
    const dir = id.startsWith('K-') ? 'k' : 'g1';
    const file = fs.readdirSync(path.join(WG, 'types', dir)).find((x) => x.startsWith(id + '-') || x === id + '.js');
    ok(!!file, `${id}: no file in types/${dir}`);
    ok(t.id === id, `${id}: the module says ${t.id}`);
    ok(JSON.stringify(t.onlyLocales) === '["en"]', `${id}: not English only`);
    ok([1, 2, 3].every((l) => t.difficulty && t.difficulty[l] !== undefined), `${id}: not three levels`);
    ok((slugsElsewhere.get(t.slug) || []).length === 1, `${id}: the slug ${t.slug} is used by ${(slugsElsewhere.get(t.slug) || []).join(', ')}`);
    ok(STR[id] && STR[id].title && STR[id].instruction, `${id}: no title or instruction in strings.en.json`);
    ok(STR[id] && STR[id].title && STR[id].title.length <= 70, `${id}: the title is longer than 70 characters`);
    const L = LVL[id] && (LVL[id].en || LVL[id]);
    const lvTexts = [1, 2, 3].map((l) => { try { return withLevelInstruction(resolveStrings(id, 'en', t), id, l, 'en').instruction; } catch (e) { return ''; } });
    ok(L && [1, 2, 3].every((l) => L[l] && L[l].en) && lvTexts.filter(Boolean).length === 3, `${id}: not three level instructions`);
    ok(lvTexts[0] !== lvTexts[2], `${id}: level 3 prints the instruction of level 1`);
    let threw = false; try { t.build({ theme: null, difficulty: 1, locale: 'de', unit: null }, { rng: makeRng(1), variant: 1 }); } catch (e) { threw = true; }
    ok(threw, `${id}: builds a page in another locale`);
  }
  console.log(`registry: ${Object.keys(types).length} types`);

  // 2. the bank
  const bf = F.bankFaults();
  ok(!bf.length, `the factory's bank check: ${bf.slice(0, 4).join(' | ')}`);
  const ob = bankFaults(B0);
  ok(!ob.length, `the bank against the gate's own answers: ${ob.slice(0, 6).join(' | ')}`);
  console.log(`bank: ${bf.length + ob.length} faults`);

  // 3 + 4. pages and tells
  let pages = 0;
  const TELL = {};
  for (const id of Object.keys(types)) {
    const t = types[id];
    const items = []; const pairs = {}; const sig = {};
    for (const lv of [1, 2, 3]) {
      const faults = []; let prev = null; pairs[lv] = [];
      sig[lv] = { choose: 0, produce: 0, words: 0, own: 0, open: 0, n: 0, pages: [] };
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { faults.push(`seed ${s}: ${e.message}`); continue; }
        pages++;
        { const $ = cheerio.load(b.html, null, false); const g = sig[lv]; g.n++;
          $('[data-c3-item]').each((i, e) => { const o = $(e).find('[data-c3-opt]'); if (!o.length) g.produce += 1; else g.choose += $(e).attr('data-c3-multi') ? 0.5 * o.length : o.length; });
          g.words += norm($('.t2-read, .t2-word, .t2-title').map((i, e) => $(e).text()).get().join(' ')).split(' ').filter(Boolean).length;
          g.own += $('[data-dk-writerow], [data-c3-draw]').length; g.open += $('[data-t2-record]').length; if (g.pages.length < 20) g.pages.push(b.html); }
        for (const x of pageFaults(id, lv, b, items)) faults.push(`seed ${s}: ${x}`);
        let words = []; try { words = t.levelSetWords(b.meta) || []; } catch (e) { faults.push(`seed ${s}: levelSetWords throws`); }
        if (!words.length && !TEMPLATE.has(id)) faults.push(`seed ${s}: no level-set words`);
        const kv = keyVector(b.html);
        const cur = { kv, html: b.html };
        if (s % 2 === 0 && prev) pairs[lv].push({ same: kv ? kv === prev.kv : b.html === prev.html, keyed: !!kv });
        prev = cur;
      }
      ok(!faults.length, `${id} L${lv} pages (${SEEDS} seeds): ${[...new Set(faults.map((x) => x.replace(/^seed \d+: /, '')))].slice(0, 4).join(' | ')} [${faults.length}]`);
    }
    // the level rises: from each level to the next, the page asks more (items, options, words to read, or parts of the child's own)
    const rf = riseFaults(id, sig);
    ok(!rf.length, rf.join(' | '));
    TELL[id] = { items, pairs, sig };
    const tf = tellFaults(id, items, pairs);
    ok(!tf.length, tf.join(' | '));
  }
  console.log(`pages: ${pages} built and checked`);

  // 6a. poisons that need no browser (bank, page, tells), each against its clean control
  let poisons = 0, killed = 0;
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  const clean = (name, faults) => ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 2).join(' | ')}`);
  if (!NO_POISON) {
    const BB = () => JSON.parse(JSON.stringify(B0));
    clean('C0 the bank', bankFaults(BB()));
    // a right answer made wrong, and a wrong answer made right, in each kind of table
    let b = BB(); { const x = b.CLARIFY[0]; [x.right, x.wrong[0]] = [x.wrong[0], x.right]; } judge('B1 a right question made wrong', bankFaults(b), /CLARIFY .*the bank says/);
    b = BB(); b.CLARIFY[0].wrong[0] = b.CLARIFY[0].right; judge('B2 a wrong question made right', bankFaults(b), /CLARIFY .*stands among the wrong/);
    b = BB(); b.PREPS[0].right = b.PREPS[0].wrong[0]; judge('B3 a preposition made wrong', bankFaults(b), /PREPS .*the bank says/);
    b = BB(); b.PREPS[0].wrong[0] = b.PREPS[0].right; judge('B4 a wrong preposition made right', bankFaults(b), /PREPS .*stands among the wrong/);
    b = BB(); b.REAL.k.rows.soft.yes.push('classroom/stapler'); judge('B5 a hard thing made soft', bankFaults(b), /REAL k soft: classroom\/stapler is not soft/);
    b = BB(); b.REAL.k.rows.noisy.no.push('music/drum'); judge('B6 a noisy thing made quiet', bankFaults(b), /REAL k noisy: music\/drum is noisy/);
    b = BB(); b.POINTS[0].reasons.push(b.POINTS[0].others.shift()); judge('B7 a sentence that is no reason made a reason', bankFaults(b), /is no reason for the gate/);
    b = BB(); b.POINTS[0].others.push(b.POINTS[0].reasons.shift()); judge('B8 a reason made no reason', bankFaults(b), /is a reason for the gate but stands/);
    b = BB(); b.AGREE.nouns[0][3] = b.AGREE.nouns[0][2]; judge('B9 a verb that does not agree', bankFaults(b), /AGREE .*no base and -s pair/);
    b = BB(); b.NOUNS.pairs[0][1] = b.NOUNS.pairs[0][1].toLowerCase(); judge('B10 a proper noun without its capital', bankFaults(b), /NOUNS .*without one/);
    b = BB(); b.TWOTEXTS[0].s[0][1] = 'a'; judge('B11 a "both" fact given to one text', bankFaults(b), /TWOTEXTS .*the bank says a/);
    b = BB(); b.TWOSTORIES[0].s[1][1] = 'both'; judge('B12 a one-character deed given to both', bankFaults(b), /TWOSTORIES .*the bank says both/);
    b = BB(); b.LISTEN[0].qs[0][1] = b.LISTEN[0].qs[0][2][0]; judge('B13 a listening answer made wrong', bankFaults(b), /LISTEN .*the bank says/);
    b = BB(); b.SENTENCES.complete.push(b.SENTENCES.notComplete[0]); judge('B14 a fragment called complete', bankFaults(b), /SENTENCES .*is not complete for the gate/);
    b = BB(); b.KINDS_K[0].kind = 'poem'; judge('B15 a story called a poem', bankFaults(b), /KINDS_K .*the bank says poem/);
    b = BB(); b.AFFIXES[0].means = 'again happy'; judge('B16 a word part given the wrong meaning', bankFaults(b), /AFFIXES .*the bank means/);
    b = BB(); b.RESEARCH_G1[0].answer = 0; judge('B17 a fact that does not answer the question', bankFaults(b), /RESEARCH_G1 .*the bank answers/);
    b = BB(); b.HOWTO[0].a.reverse(); judge('B18 how-to steps out of order', bankFaults(b), /HOWTO .*not in the gate's order/);
    // the page checks
    const page = (id, lv, s = 1) => buildPage(types[id] || loadType(id), lv, s);
    const spoil = (built, fn) => { const $ = cheerio.load(built.html, null, false); fn($); return { ...built, html: $.html() }; };
    const PF = (id, lv, built) => pageFaults(id, lv, built, null);
    const cl = page('G1-795', 1); clean('C1 G1-795 L1', PF('G1-795', 1, cl));
    judge('P1 a wrong option made right (two right options)', PF('G1-795', 1, spoil(cl, ($) => { $('[data-c3-item]').first().find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); })), /not one right option \(2\)/);
    judge('P2 the right option made wrong (no right option)', PF('G1-795', 1, spoil(cl, ($) => { $('[data-c3-item]').first().find('[data-c3-right="1"]').attr('data-c3-right', '0'); })), /not one right option \(0\)/);
    judge('P3 a key that is not the right option', PF('G1-795', 1, spoil(cl, ($) => { $('[data-c3-item]').first().attr('data-c3-key', 'Is it my turn?'); })), /is not the right option/);
    judge('P4 a wrong answer marked right, key and all', PF('G1-795', 1, spoil(cl, ($) => { const it = $('[data-c3-item]').first(); const w = it.find('[data-c3-right="0"]').first(); it.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); })), /is not the gate's answer/);
    judge('P5 an item without its key', PF('G1-795', 1, spoil(cl, ($) => { $('[data-c3-item]').first().attr('data-c3-key', ''); })), /no key/);
    judge('P6 an option twice', PF('G1-795', 1, spoil(cl, ($) => { const o = $('[data-c3-item]').first().find('[data-c3-opt]'); $(o[1]).attr('data-c3-opt', $(o[2]).attr('data-c3-opt')); })), /an option twice/);
    const cm = page('K-754', 1); clean('C2 K-754 L1', PF('K-754', 1, cm));
    judge('P7 a multi key that drops a right picture', PF('K-754', 1, spoil(cm, ($) => { const it = $('[data-c3-item]').first(); const k = it.attr('data-c3-key'); const i = k.indexOf('1'); it.attr('data-c3-key', k.slice(0, i) + '0' + k.slice(i + 1)); })), /multi key/);
    judge('P8 a picture not in the library', PF('K-754', 1, spoil(cm, ($) => { $('[data-c3-pic]').first().attr('data-c3-pic', 'animals/unicornus'); })), /not in the library/);
    judge('P9 a black-and-white picture among colour', PF('K-754', 1, spoil(cm, ($) => { $('[data-c3-pic]').first().attr('data-c3-pic', 'animals bw/hippopotamus'); })), /colour and black-and-white/);
    const co = page('K-764', 1); clean('C3 K-764 L1 (open)', PF('K-764', 1, co));
    judge('P10 a record part with a right answer', PF('K-764', 1, spoil(co, ($) => { $('[data-t2-record]').first().append('<span data-c3-opt="x" data-c3-right="1"></span>'); })), /record part carries a right answer/);
    judge('P11 an open page whose teacher strip does not say "no wrong answer"', PF('K-764', 1, { ...co, extra: co.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/no wrong answer/gi, 'one answer') })) }), /does not say there is no wrong answer/);
    const cg = page('G1-781', 3); clean('C4 G1-781 L3 (written answers)', PF('G1-781', 3, cg));
    judge('P12 a written key that does not agree', PF('G1-781', 3, spoil(cg, ($) => { const it = $('[data-c3-item]').first(); const k = it.attr('data-c3-key'); it.attr('data-c3-key', /s$/.test(k) ? k.replace(/e?s$/, '') : k + 's'); })), /is not the gate's answer/);
    // the tells
    const tc = TELL[IDS.find((x) => TELL[x] && TELL[x].items.length >= 200)] || { items: [], pairs: {} };
    clean('C5 the tells of a clean type', tellFaults('T', tc.items, tc.pairs));
    judge('T1 the right option always first', tellFaults('T', tc.items.map((x) => ({ ...x, right: 0, fixed: false })), {}), /sits at place 1 of/);
    judge('T2 the right option never first', tellFaults('T', tc.items.map((x) => ({ ...x, right: x.opts.length - 1, fixed: false })), {}), /sits at place 1 of .* in 0 %/);
    const longItems = Array.from({ length: 120 }, (_, i) => ({ opts: ['a short one', 'a much longer right answer here', 'tiny'].map((o, j) => o + ' ' + j), right: 1, fixed: false }));
    judge('T3 the right option always the longest', tellFaults('T', longItems, {}), /is the longest in 100 %/);
    judge('T4 one sorting column nearly always right', tellFaults('T', Array.from({ length: 100 }, () => ({ opts: ['complete', 'not complete'], right: 0, fixed: true })), {}), /"complete" is right in 100 %/);
    judge('T5 copies 1 and 2 alike', tellFaults('T', [], { 1: [{ same: true, keyed: true }, { same: false, keyed: true }] }), /copies 1 and 2 carry the same key pattern/);
    judge('T6 later copies alike', tellFaults('T', [], { 2: [{ same: false, keyed: true }].concat(Array.from({ length: 20 }, (_, i) => ({ same: i < 10, keyed: true }))) }), /later pairs of copies/);
    const cs = (TELL['G1-795'] || tc).sig;
    if (cs) {
      clean('C6 the levels of a clean type', riseFaults('T', cs));
      judge('T7 level 2 the same page as level 1', riseFaults('T', { ...cs, 2: cs[1] }), /level 2 asks no more than level 1/);
      const ps = TELL['G1-782'] && TELL['G1-782'].sig;
      if (ps) { clean('C7 the content rise of G1-782', riseFaults('G1-782', ps)); judge('T9 a content level whose pages are the level below', riseFaults('G1-782', { ...ps, 2: ps[1] }), /should rise by its content/); }
      judge('T8 level 3 asks less than level 2', riseFaults('T', { ...cs, 3: { choose: 0, produce: 0, words: 0, own: 0, open: 0, n: 1 } }), /level 3 asks no more than level 2/);
    }
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-curr-en-t2');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    const swap = async (html, extra) => {
      await page.evaluate((h, xs) => { document.querySelector('main.ws-body').innerHTML = h; const ex = [...document.querySelectorAll('[data-lcs-extra-page]')]; ex.forEach((e, i) => { const body = e.querySelector('main') || e; if (xs[i] != null && body) body.innerHTML = xs[i]; }); }, html, extra || []);
      await page.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; })))));
      await page.evaluate(() => document.fonts.ready.then(() => 1));
    };
    const strsOf = (id, t, lv) => withLevelInstruction(resolveStrings(id, 'en', t), id, lv, 'en');
    try {
      for (const id of POISON_ONLY ? [] : Object.keys(types)) {
        const t = types[id];
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= 2; v++) {
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || []);
            ok(!bad.length, `${base}: ${bad.slice(0, 3).join(' | ')}`);
            for (const x of fs.readdirSync(OUTD).filter((n) => n.startsWith(base))) try { fs.unlinkSync(path.join(OUTD, x)); } catch (e) {}
          }
          const seen = new Set(); const faults = [];
          for (let s = 1; s <= SWEEP; s++) {
            const b = buildPage(t, lv, s);
            const h = crypto.createHash('sha1').update(b.html + JSON.stringify(b.extra.map((x) => x.bodyHtml))).digest('hex');
            if (seen.has(h)) continue; seen.add(h);
            await swap(b.html, b.extra.map((x) => x.bodyHtml));
            for (const x of await t.verify(page)) faults.push(`seed ${s}: ${x}`);
          }
          swept += seen.size;
          ok(!faults.length, `${id} L${lv} layout sweep (${seen.size} distinct): ${faults.slice(0, 4).join(' | ')}`);
        }
        process.stdout.write(id + ' ');
      }
      // 6b. render poisons: a page spoiled in the browser must fail its verify, each against the clean page
      if (!NO_POISON) {
        let t, base, baseX;
        const set = async (id, lv) => { t = types[id] || loadType(id); await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'en', strings: strsOf(id, t, lv), variant: 1, page, outDir: OUTD, baseName: 'poison-' + id }); base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML); baseX = await page.evaluate(() => [...document.querySelectorAll('[data-lcs-extra-page]')].map((e) => (e.querySelector('main') || e).innerHTML)); clean(`R0 the clean ${id} L${lv} page`, await t.verify(page)); };
        const RP = async (name, fn, re) => { await swap(base, baseX); await page.evaluate(fn); judge(name, await t.verify(page), re); };
        await set('K-755', 2);
        await RP('R1 a picture shrunk to 30 px', () => { const im = document.querySelector('[data-c3-pic]'); im.style.width = '30px'; im.style.height = '30px'; }, /picture 30 px wide|picture option below/);
        await RP('R2 the page too tall (a part grown by 200 px)', () => { const c = document.querySelector('[data-dk-box]'); c.style.marginTop = '200px'; }, /stack is \d+ px|exceeds|footer/);
        await RP('R4 a reading line below its size', () => { document.querySelector('.t2-read').style.fontSize = '11px'; }, /reading line below/);
        await set('G1-789', 1);
        await RP('R3 the page too short (everything drawn below 400 px hidden)', () => { const top = document.querySelector('[data-dk^="c3-t2-"]').getBoundingClientRect().top; [...document.querySelectorAll('[data-dk^="c3-t2-"] [data-dk-box], [data-dk^="c3-t2-"] svg, [data-dk^="c3-t2-"] img')].forEach((e) => { if (e.getBoundingClientRect().bottom > top + 400) e.style.visibility = 'hidden'; }); document.querySelectorAll('[style*="visibility: hidden"]').forEach((e) => { e.style.display = 'none'; }); }, /stack is \d+ px/);
        await set('G1-795', 2);
        await RP('R5 a box run out of its card', () => { const s = document.querySelector('.l2-card [data-dk-box]'); s.style.width = '1200px'; s.style.minWidth = '1200px'; s.style.flexShrink = '0'; }, /out of its card|runs out|overflow|wider|beyond/);
        await RP('R6 a tick box below 22 px', () => { document.querySelector('.c3-opt svg').style.width = '12px'; }, /tick box below 22/);
        await RP('R7 an option twice in one item', () => { const o = document.querySelectorAll('[data-c3-item]')[0].querySelectorAll('[data-c3-opt]'); o[1].dataset.c3Opt = o[0].dataset.c3Opt; }, /an option twice/);
        await set('K-761', 2);
        await RP('R8 a record part with a right answer', () => { const r = document.querySelector('[data-t2-record]'); r.dataset.c3Right = '1'; }, /record part carries a right answer/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  if (!NO_POISON) console.log(`poisons: ${killed} of ${poisons} killed`);
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 40))) console.log('  x ' + String(x).slice(0, 400));
  process.exit(fails.length ? 1 : 0);
})();

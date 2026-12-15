#!/usr/bin/env node
/**
 * The gate of batch curr-en T3 (2026-12-14): the 37 English grade-2 and grade-3 types G2-760 … G2-776 and G3-821 …
 * G3-840 (factory types/_shared/curr-en-t3.js, modes in curr-en-t3-g2.js / curr-en-t3-g3.js, kit curr-en-t3-kit.js,
 * banks data/curr-en/t3-g2.js and t3-g3.js).
 *
 *   node qa/verify-curr-en-t3.js [--seeds=400] [--sweep=N] [--quick] [--no-render] [--no-poison] [--only=G2-760,...]
 *   node qa/verify-curr-en-t3.js --poison      the poisons alone, each against its clean control
 *
 *   1  registry   every type loads from its own file (types/g2 or types/g3), English only, three levels, a slug no other
 *                 type uses, its title (70 or fewer) and three different level instructions in the English strings
 *   2  the bank   the factory's own bank check is clean, and the gate's OWN answers (grammar and spelling by rule,
 *                 judgement items by tables written apart from the bank) agree with every right answer the bank holds
 *   3  pages      seeds 1..SEEDS of every level: every closed item has one right option, the key is that option, the
 *                 gate's own answer agrees, no option twice, a record part has no key, every picture is in the library,
 *                 colour and black-and-white never mixed, the teacher page carries a key, an open page says so
 *   4  tells      over all seeds of a type: the right place spread over every place; the right option not mostly the
 *                 longest; no sorting column mostly right; copies 1 and 2 (and later pairs) never the same key pattern;
 *                 every level asks more than the level below
 *   5  render     every type x level x copies 1-2 rendered and measured, then every distinct page of seeds 1..SWEEP
 *                 swapped into the rendered page and measured (stack 620-740, nothing out of its card, sizes)
 *   6  poisons    every check spoiled in both directions, each must fail with its own message, each against its clean
 *                 control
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
const F = require(path.join(WG, 'types', '_shared', 'curr-en-t3.js'));
const B2 = require(path.join(WG, 'data', 'curr-en', 't3-g2.js'));
const B3 = require(path.join(WG, 'data', 'curr-en', 't3-g3.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const POISON_ONLY = args.includes('--poison');
const SEEDS = Number(opt('seeds', QUICK || POISON_ONLY ? 40 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 8 : SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);

const MODE = {
  'G2-760': 'collective', 'G2-761': 'reflexive', 'G2-762': 'register', 'G2-763': 'reread', 'G2-764': 'wh', 'G2-765': 'bold', 'G2-766': 'purpose', 'G2-767': 'reasons', 'G2-768': 'poem',
  'G2-769': 'illus', 'G2-770': 'rules', 'G2-771': 'clarify', 'G2-772': 'listener', 'G2-773': 'fullsent', 'G2-774': 'twotexts', 'G2-775': 'dictspell', 'G2-776': 'lookup',
  'G3-821': 'abstract', 'G3-822': 'address', 'G3-823': 'spoken', 'G3-824': 'traits', 'G3-825': 'certainty', 'G3-826': 'misread', 'G3-827': 'bold3', 'G3-828': 'pov', 'G3-829': 'connect3',
  'G3-830': 'illus3', 'G3-831': 'rules3', 'G3-832': 'talkmoves', 'G3-833': 'listen3', 'G3-834': 'interview', 'G3-835': 'talkplan', 'G3-836': 'fullsent', 'G3-837': 'closure', 'G3-838': 'task',
  'G3-839': 'suffix', 'G3-840': 'rootclue',
};
const IDS = Object.keys(MODE).filter((id) => !ONLY.length || ONLY.includes(id));
// a page with no closed item (the child records his or her own reading or writing): it must say so on the teacher page
const OPEN = new Set(['G2-763']);
const OPEN_LEVEL = { 'G2-773': [3], 'G3-836': [3] };

let pass = 0; const fails = [];
const ok = (c, m) => { if (c) pass++; else fails.push(m); };
const norm = (s) => String(s).replace(/[­⁠]/g, '').replace(/\s+/g, ' ').trim();
const low = (s) => norm(s).toLowerCase().replace(/[’']/g, "'");

/* ================================================================ the gate's own answers (written apart from the bank) */
const OWN_COLLECTIVE = { birds: 'flock', cows: 'herd', fish: 'school', bees: 'swarm', wolves: 'pack', elephants: 'herd', grapes: 'bunch', players: 'team', cards: 'deck', books: 'stack', flowers: 'bouquet', students: 'class', ants: 'colony', lions: 'pride', musicians: 'band', puppies: 'litter' };
// the reflexive pronoun by its subject (the first subject the sentence names)
const SUBJECTS = [[/^\w+, you\b/, 'yourself'], [/\b\w+ and I\b/, 'ourselves'], [/\bI\b/, 'myself'], [/\b[Ww]e\b/, 'ourselves'], [/\b[Yy]ou\b/, 'yourself'], [/\b(Ben|Tom|Grandpa|Mr\. Brown|Sam|Leo|Max)\b/, 'himself'], [/\b(Maya|Lily|Emma|Grandma|Mia|Ms\. \w+)\b/, 'herself'],
  [/\b(kids|sisters|brothers|Mom and Dad|children|friends)\b/, 'themselves'], [/\b(cat|puppy|dog|bird)\b/, 'itself']];
function ownReflexive(sentence) {
  let best = null;
  for (const [re, v] of SUBJECTS) { const m = re.exec(sentence); if (m && (!best || m.index < best.i)) best = { i: m.index, v }; }
  return best && best.v;
}
const INFORMAL = /!|\b(hey|hi there|gonna|wanna|gotta|kinda|dunno|super|awesome|cool|yummy|bunch|busted|like(?=,)|totally|guess what|nope|see ya|no joke|you know|check out|thing|stuff|um|’cause|bye for now)\b/i;
const STOP = new Set('the a an and or of to in on at is are was were it its by for with from that this these those as be has have had do does did you your our we they he she his her their my me i not no so but if then than there what who where when why how which can could will would about into out up down very many much more most some any all one two three each every new also just only'.split(' '));
const content = (s) => low(s).replace(/[^a-z0-9' -]/g, ' ').split(/\s+/).filter((w) => w.length >= 3 && !STOP.has(w));
const stem = (w) => w.replace(/'s$/, '').replace(/(ies)$/, 'y').replace(/(es|s|ed|ing)$/, '');
/** the share of an answer's content words found in a text (a stem match counts) */
function support(answer, text) {
  const t = new Set(content(text).map(stem));
  const a = content(answer).map(stem);
  return a.length ? a.filter((w) => t.has(w)).length / a.length : 0;
}
// the meaning of a bold word: words a right meaning holds (written apart from the bank's glossary)
const OWN_MEANING = {
  habitat: ['place', 'lives'], predator: ['hunts'], hibernate: ['sleep', 'winter'], community: ['group', 'people'], mayor: ['leader', 'town'], vote: ['choice', 'counted'],
  scatter: ['spread'], breeze: ['soft', 'wind'], sprout: ['begin', 'grow'], root: ['under', 'ground'], custodian: ['cleans'], cafeteria: ['meals'], volunteer: ['without', 'paid'], schedule: ['plan', 'when'],
  evaporates: ['gas'], vapor: ['gas'], condenses: ['drops'], precipitation: ['falls', 'sky'], laws: ['rules'], citizen: ['belongs'], litter: ['trash'], pedestrian: ['walking'],
  stages: ['steps', 'order'], tadpole: ['young', 'frog'], gills: ['breathe'], sediment: ['bits', 'rock'], erosion: ['wearing', 'away'], observe: ['look', 'carefully'], process: ['steps'], photosynthesis: ['food', 'sunlight'],
  compare: ['alike', 'different'], oxygen: ['gas', 'breathe'], reservoir: ['lake', 'store'], 'treatment plant': ['clean'], supply: ['give', 'need'], reduce: ['less'],
  nectar: ['sweet', 'liquid'], pollen: ['yellow', 'dust'], pollination: ['moving', 'pollen'], depend: ['need'], estimate: ['careful', 'guess'],
  council: ['group', 'decisions'], discuss: ['talk'], opinion: ['think', 'feel'], taxes: ['money', 'pay'], benefit: ['help', 'good'],
};
const OWN_ANY = new Set(['stages', 'observe', 'process', 'compare', 'supply', 'reduce', 'depend', 'estimate', 'discuss', 'opinion', 'benefit']);
function ownMeaning(word, opts) {
  const keys = OWN_MEANING[word];
  if (!keys) return undefined;
  const hit = opts.filter((o) => keys.every((k) => low(o).includes(k)));
  return hit.length === 1 ? hit[0] : `(no single meaning holds ${keys.join('+')})`;
}
// the author's purpose: from the text itself
const STEPS = /\b(First|Next|Then|After that|Last|Finally)\b/;
function ownKind(title, text) { return /\?$/.test(norm(title)) ? 'answer a question' : STEPS.test(text) ? 'explain how' : 'describe'; }
const OWN_POINTS = new Set(['A helmet keeps bike riders safe.', 'Washing your hands keeps you healthy.', 'Owls are skilled night hunters.', 'Earthworms are good for gardens.', 'Recycling helps our Earth.', 'Walking to school is good for you.']);
const OWN_NOT_REASON = new Set(['Helmets come in many colors.', 'Some bikes have a bell.', 'Some soap smells like lemons.', 'The sink in our room is white.', 'Baby owls are called owlets.', 'Some owls have feathers on their heads that look like ears.',
  'An earthworm has no legs.', 'Robins like to eat earthworms.', 'Our recycling bin is blue.', 'The recycling truck comes on Mondays.', 'Our school is on Elm Street.', 'Some children ride a yellow bus.']);
const OWN_RHYMES = [['kite', 'night'], ['day', 'away'], ['mat', 'hat'], ['dish', 'swish'], ['log', 'fog'], ['song', 'long'], ['slow', 'grow'], ['bo', 'show'], ['street', 'beat'], ['stamp', 'lamp'], ['flower', 'hour'], ['tree', 'me']];
const OWN_POEM_ADDS = { 'The Wind': 'hear the sound the wind makes', 'Nap, Little Cat': 'soft song', 'Five Green Frogs': 'what each frog does', 'Snow Day': 'keeps falling', 'The Big Bass Drum': 'beat of the drum', 'The Busy Bee': 'bee buzzing' };
// level 1: one detail the picture alone shows; level 2: one that leaves out the place; level 3: two details (OWN_HALF3: the option that gets one wrong)
const OWN_PICONLY2 = { 'winter/sledding': 'Ben is riding a red sled.', 'activities/soccer': 'Rosa is kicking a ball.', 'activities/camping': 'Max is sitting on a log by a fire.', 'activities/swimming': 'Tom is wearing a yellow swim cap.', 'activities/tennis': 'Zoe is hitting a ball with a racket.' };
const OWN_PICONLY3 = { 'winter/sledding': 'yellow hat and riding a red sled', 'activities/reading': 'big pillow and reading', 'activities/soccer': 'red shirt and kicking', 'activities/biking': 'red shirt and riding a red bike', 'winter/skating': 'ice skates and a red hat', 'activities/camping': 'campfire and a tent', 'activities/swimming': 'yellow swim cap and swimming', 'activities/tennis': 'white headband' };
const OWN_PICONLY = { 'winter/sledding': 'Ben is riding a sled.', 'activities/reading': 'Nina is sitting on a big pillow.', 'activities/soccer': 'Rosa is kicking a soccer ball at a goal.', 'activities/biking': 'Sam is riding a red bike.',
  'winter/skating': 'Ella is wearing ice skates.', 'activities/camping': 'Max is sitting by a campfire next to a tent.', 'activities/swimming': 'Tom is swimming in a pool.', 'activities/tennis': 'Zoe is playing tennis with a racket.' };
const OWN_WHERE = { 'winter/sledding': 'on a snowy hill', 'activities/soccer': 'on a grassy field with a goal', 'activities/camping': 'at a campsite', 'activities/swimming': 'in a swimming pool', 'activities/tennis': 'on a tennis court' };
const OWN_BREAKS2 = new Set(['Leo talks while Mia is talking.', 'Max talks about his new shoes during the book talk.', 'Zoe plays with her pencil and does not listen.', 'Jay shouts his idea over everyone.', 'Two children talk at the same time.', 'Ella turns away while Ben is talking.']);
const OWN_CLARIFY = { 'talks very fast': 'Can you say that again more slowly, please?', nocturnal: 'What does “nocturnal” mean?', 'over there': 'Where should I put my work?', 'what day': 'What day is your party?', 'when it is': 'What day is your party?', 'very soft': 'Can you read it a little louder, please?',
  'bean plant': 'Why do you think your plant died?', 'three books': 'Which book should I take?', 'how to fold': 'Can you show me how to fold it?', 'does not look like your partner': 'Can you show me how to fold it?' };
const OWN_LISTENER = { 'Owls hunt': 'What do owls eat when they hunt?', 'farm with three cows': 'What do you do when you visit the farm?', 'Sea turtles lay': 'What happens when the eggs hatch?', 'ride a bike': 'Who helped you learn to ride?', 'Penguins cannot fly': 'How fast can penguins swim?', 'made pancakes': 'What did you put on your pancakes?' };
const OWN_MAIN = { 'Sunflowers Grow Tall': 'grow from small seeds into tall plants', 'Sunflower Seeds': 'food and grow new plants', 'Tiny Birds': 'tiny birds with very fast wings', 'Flower Drinkers': 'drink nectar', 'Inside a Volcano': 'pushes out of a volcano', 'Living Near a Volcano': 'stay safe',
  'An Apple Grows': 'grows from a flower', 'Apple Orchards': 'used in many ways', 'Shark Teeth': 'keep growing back', 'The Gentle Whale Shark': 'huge, gentle fish', 'What Is Snow?': 'frozen water', 'Animals in the Snow': 'ways to live in the snow' };
const OWN_LOOKUP = { 'At the Park': { park: 1, bark: 1, bat: 2 }, 'A Fall Walk': { fall: 2, duck: 1, wave: 1 }, 'A Day at the Beach': { wave: 2, seal: 1, light: 1, duck: 2 }, 'Game Day': { match: 1, ring: 2, spring: 1, plant: 2 },
  'Camping by the Lake': { bark: 2, trunk: 3, bat: 1, light: 3, wave: 2 }, 'Grandpa’s Farm': { trunk: 3, plant: 2, match: 2, pitcher: 1, fall: 2 } };
/** the edit distance of two words */
function dist(a, b) { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; }
// Grade 3
const OWN_ABSTRACT = new Set(['childhood', 'courage', 'friendship', 'kindness', 'happiness', 'honesty', 'fear', 'freedom', 'joy', 'patience', 'sadness', 'bravery', 'trust', 'peace', 'darkness', 'weakness', 'leadership', 'love', 'hope', 'pride', 'anger']);
const OWN_MAKE = { kind: 'kindness', brave: 'bravery', child: 'childhood', friend: 'friendship', happy: 'happiness', free: 'freedom', honest: 'honesty', sad: 'sadness', dark: 'darkness', weak: 'weakness', leader: 'leadership' };
const CITY_LINE = /^[A-Z][A-Za-z .]+, [A-Z][A-Za-z ]+ \d{5}$/;
const ADDR_SENT = /^[A-Z].* \d+ [A-Z][A-Za-z ]+ (Street|Road|Avenue|Lane|Drive|Way|Court|Place|Boulevard), [A-Z][A-Za-z .]+, [A-Z][A-Za-z ]+\.$/;
const OWN_SPOKEN = { gonna: 'going to', wanna: 'want to', gotta: 'have to', kinda: 'kind of', dunno: 'do not know', '’cause': 'because', 'me and Ty went': 'Ty and I went', 'real fast': 'very fast', 'lots of stuff': 'many things' };
const OWN_TRAITS = { 'waited calmly': 'patient', 'said hello to the new': 'friendly', 'carried the heavy box': 'helpful', 'found a wallet': 'honest', 'climbed back on her bike': 'brave', '“please” and “thank you”': 'polite', 'asks a lot of questions': 'curious', 'shared half of her': 'generous', 'looked both ways': 'careful' };
const OWN_RANK = { knew: 1, believed: 2, suspected: 3, guessed: 4, wondered: 5 };
const OWN_CERTAIN = { 'checked it twice': 'knew', 'last cookie': 'suspected', 'fifty': 'guessed', 'what was inside': 'wondered', 'grandpa told': 'believed', 'was on Friday': 'knew', 'a mouse lived there': 'suspected', 'sky turns orange': 'wondered' };
const OWN_MISREAD = { horse: 'house', brunch: 'branch', mile: 'milk', crab: 'crib', trail: 'tail', glow: 'glove', shop: 'ship', bridge: 'fridge', meet: 'melt', backed: 'baked', pound: 'pond', both: 'bath', gold: 'cold', boats: 'boots', bran: 'barn', tee: 'tree', harpy: 'happy', fork: 'fort', soap: 'soup', paddle: 'puddle' };
const OPINION = /\b(I think|I believe|In my view|should|best|most important|not enough|would be better|great idea)\b/i;
const OWN_VIEW = { 'Zoos Help Animals': 'Good zoos help animals.', 'Every School Needs a Garden': 'Every school should have a garden.', 'Every Child Should Learn to Swim': 'Every child should learn to swim.', 'Recess Should Be Longer': 'Recess should be longer.',
  'Summer Break Should Be Shorter': 'Summer break should be shorter.', 'A Class Pet Is a Great Idea': 'Every classroom should have a class pet.' };
const SIGNAL = [[/\b(however|on the other hand|both|like|but|unlike|while)\b/i, 'compare'], [/\b(because|so|as a result)\b/i, 'cause and effect'], [/\b(first|next|then|after|before|finally|last)\b/i, 'order']];
function ownConnect(s) { const hits = SIGNAL.map(([re, k]) => { const m = re.exec(s); return m ? { i: m.index, k } : null; }).filter(Boolean); if (!hits.length) return undefined; hits.sort((a, b) => a.i - b.i); return hits[0].k; }
const OWN_ADDS3 = { 'weather/thunderstorm': 'lightning and dark clouds', 'winter/cabin': 'snow on the log cabin', 'winter/fireplace': 'warm fire is burning', 'summer/beach': 'sunny day at the beach', 'weather/moon': 'moon and stars are out', 'activities/jumping': 'arms up', 'miscellaneous/autumn': 'red and orange leaves', 'winter/sledding': 'grinning' };
const OWN_MOOD = { 'weather/thunderstorm': 'scary', 'winter/fireplace': 'cozy', 'summer/beach': 'cheerful', 'weather/moon': 'quiet', 'winter/sledding': 'excited' };
const OWN_BREAKS3 = new Set(['Ben starts talking while Ava is still speaking.', 'Owen tells the group about his new video game.', 'Kim looks out the window while Leo shares.', 'Two group members talk at the same time.', 'Ray rolls his eyes at Mia’s idea and keeps talking.', 'Zoe interrupts to say what she thinks before Jay is done.']);
const CHECKS = /^(Do you mean|So are you saying|Can you explain|Did you say)/;
const LINKS = /(I agree with|Building on what|I see it differently|connects to what)/;
const OWN_NOTSAID = new Set(['Pine trees lose their needles in the fall.', 'Leaves turn blue in the winter.', 'Bears eat fish in the winter.', 'Frogs sing loudly all winter.', 'The Moon is covered with tall trees.', 'The Moon is bigger than the Sun.',
  'Paper is made from rocks.', 'Recycled paper is only used for books.', 'More children ride in a car than ride the bus.', 'Nobody rides a bike.', 'In week 2, the class read the most books.', 'The class read 50 books in week 4.']);
const OWN_MAIN3 = { 'Why Leaves Change Color': 'because the green fades', 'Animals in Winter': 'different ways to get through', 'Our Moon': 'seems to change shape', 'A New Life for Old Paper': 'recycled into new paper', 'How Our Class Gets to School': 'ride the bus', 'Books Our Class Read in March': 'more books each week' };
const OWN_UNSOLVED = ['wait until next week', 'more worried than ever', 'stomped off', 'walked back inside alone', 'only got more tangled', 'went back inside before sunrise'];
const OWN_ORDER = [['On May 3', 'First, a guide', 'After lunch', 'Third graders thank'], ['Field Day was held', 'The day began', 'In the afternoon', 'The school thanks'], ['On Thursday night', 'The play began', 'At the end, the actors', 'Room 12 thanks'], ['In November', 'Every class set up', 'At the end of the month', 'The food bank thanks']];
const OWN_OFF = new Set(['My uncle has a pet lizard.', 'Sharks have many rows of teeth.', 'My sister has a loose tooth.', 'Next week we have a spelling test.', 'Goldfish live in a tank of water.', 'My favorite color is green.', 'I want a puppy for my birthday.', 'Our school has a new art teacher.']);
const LETTER = /\b(I|you|You|me|my|we|We|us|our)\b|!|\?/;
const OWN_RULE = (base, suf) => {
  if (/[^aeiou]y$/.test(base)) return suf === 'ing' ? 'justAdd' : 'yToI';
  if (/e$/.test(base) && /^[aeiou]/.test(suf)) return 'dropE';
  if (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(base) && /^[aeiou]/.test(suf)) return 'double';
  return 'justAdd';
};
const RULE_LABEL = { double: 'double', dropE: 'drop e', yToI: 'y to i', justAdd: 'just add' };
const SPELL = (rule, b, s) => (rule === 'double' ? b + b.slice(-1) + s : rule === 'dropE' ? b.slice(0, -1) + s : rule === 'yToI' ? b.slice(0, -1) + 'i' + s : b + s);
const OWN_ROOT = { magician: 'magic', musician: 'music', careless: 'care', playful: 'play', uncomfortable: 'comfort', dishonest: 'honest', signature: 'sign', bakery: 'bake', explorer: 'explore', painter: 'paint', harmless: 'harm', inventor: 'invent' };
const OWN_ROOT_MEANS = { magician: 'magic tricks', musician: 'plays music', careless: 'without enough care', playful: 'likes to play', uncomfortable: 'not comfortable', dishonest: 'not honest', signature: 'name written by you', bakery: 'baked and sold', explorer: 'explores new places', painter: 'paints pictures', harmless: 'not able to hurt', inventor: 'makes something new' };
const OWN_END = { 'The Spelling Bee': 'proud of her practice', 'Where Is Biscuit?': 'so glad to have him back', 'The Volcano Project': 'Sofia felt proud', 'The New Kid': 'laughing with her new friends', 'The Stuck Kite': 'so relieved', 'Who Ate the Lettuce?': 'proud of her plan' };

/* ================================================================ 2. the bank against the own tables */
function bankFaults(G2, G3) {
  const f = [];
  for (const x of G2.COLLECTIVE) { const n = x.s.join(' ').split(/[^A-Za-z]+/).find((w) => OWN_COLLECTIVE[w]); if (OWN_COLLECTIVE[n] !== x.right) f.push(`COLLECTIVE ${n}: the gate says ${OWN_COLLECTIVE[n]}, the bank says ${x.right}`); if (x.wrong.includes(OWN_COLLECTIVE[n])) f.push(`COLLECTIVE ${n}: the gate's word stands among the wrong`); }
  for (const x of G2.REFLEXIVE) { const s = `${x.s[0]} ___ ${x.s[1]}`; const o = ownReflexive(s); const b = { I: 'myself', we: 'ourselves', 'Sam and I': 'ourselves', you: 'yourself' }[x.subj] || null; if (!o) f.push(`REFLEXIVE "${s}": the gate finds no subject`); else if (b && o !== b) f.push(`REFLEXIVE "${s}": the gate says ${o}, the bank's subject ${x.subj}`); }
  for (const x of G2.REGISTER) { if (INFORMAL.test(x.formal)) f.push(`REGISTER ${x.id}: the formal "${x.formal}" reads informal to the gate`); for (const i of x.informal) if (!INFORMAL.test(i)) f.push(`REGISTER ${x.id}: the informal "${i}" reads formal to the gate`); }
  for (const x of G2.PURPOSE) { const k = ownKind(x.title, x.s.join(' ')); const b = { answer: 'answer a question', explain: 'explain how', describe: 'describe' }[x.kind]; if (k !== b) f.push(`PURPOSE ${x.title}: the gate says ${k}, the bank says ${x.kind}`); }
  for (const lv of [1, 2, 3]) for (const p of G2.REASONS[lv]) { if (!OWN_POINTS.has(p.point)) f.push(`REASONS: "${p.point}" is no point for the gate`); for (const r of p.reasons) if (OWN_NOT_REASON.has(r)) f.push(`REASONS: "${r}" is no reason for the gate but stands as a reason`); for (const o of p.other) if (!OWN_NOT_REASON.has(o)) f.push(`REASONS: "${o}" is a reason for the gate but stands among the others`); }
  for (const lv of [1, 2, 3]) for (const p of G2.POEMS[lv]) {
    for (const [a, b] of p.rhymes) if (!OWN_RHYMES.some(([x, y]) => (x === low(a) && y === low(b)) || (x === low(b) && y === low(a)))) f.push(`POEMS ${p.title}: ${a}/${b} is no rhyme for the gate`);
    const groups = p.allit.map((g) => new Set(g.map((w) => low(w)[0])).size === 1); if (!groups[0] || groups.slice(1).some(Boolean)) f.push(`POEMS ${p.title}: the alliteration is not the first group alone`);
    if (!p.adds[0].includes(OWN_POEM_ADDS[p.title] || '#')) f.push(`POEMS ${p.title}: the gate's "what it adds" is not the bank's first`);
  }
  // G2-776: each glossary word has its own sentence, and the sentence holds the word
  for (const lv of [1, 2, 3]) for (const t of G2.LOOKUP[lv]) if (t.gloss) { const ws = t.gloss.entries.map((e) => e[0]); if (Object.keys(t.gloss.qs).join('|') !== ws.slice().sort().join('|') && Object.keys(t.gloss.qs).sort().join('|') !== ws.slice().sort().join('|')) f.push(`LOOKUP ${t.id}: the glossary questions are not one per entry`); for (const [w, q] of Object.entries(t.gloss.qs)) if (!q.includes(w)) f.push(`LOOKUP ${t.id}: "${q}" does not hold ${w}`); }
  for (const x of G2.ILLUS2) { if (x.where && OWN_PICONLY2[x.pic] !== x.picOnly2) f.push(`ILLUS2 ${x.pic}: level 2, the gate says "${OWN_PICONLY2[x.pic]}", the bank says "${x.picOnly2}"`); if (!String(x.picOnly3).includes(OWN_PICONLY3[x.pic] || '#') || String(x.half3).includes(OWN_PICONLY3[x.pic] || '#')) f.push(`ILLUS2 ${x.pic}: level 3, the gate's two details are not the bank's right option alone`);
    if (OWN_PICONLY[x.pic] !== x.picOnly) f.push(`ILLUS2 ${x.pic}: the gate says "${OWN_PICONLY[x.pic]}", the bank says "${x.picOnly}"`); if (x.where && OWN_WHERE[x.pic] !== x.where[0]) f.push(`ILLUS2 ${x.pic}: the place is "${x.where[0]}" for the bank, "${OWN_WHERE[x.pic]}" for the gate`); }
  for (const s of G2.RULES2.keeps) if (OWN_BREAKS2.has(s)) f.push(`RULES2: "${s}" breaks a rule for the gate but stands as kept`);
  for (const s of G2.RULES2.breaks) if (!OWN_BREAKS2.has(s)) f.push(`RULES2: "${s}" keeps the rules for the gate but stands as broken`);
  for (const x of G2.CLARIFY2) { const k = Object.keys(OWN_CLARIFY).find((c) => x.sit.includes(c)); if (!k || OWN_CLARIFY[k] !== x.right) f.push(`CLARIFY2 "${x.sit.slice(0, 30)}": the gate says ${k ? OWN_CLARIFY[k] : 'nothing'}, the bank says ${x.right}`); if (k && x.wrong.includes(OWN_CLARIFY[k])) f.push('CLARIFY2: the gate\'s question stands among the wrong'); }
  for (const x of G2.LISTENER2) { const k = Object.keys(OWN_LISTENER).find((c) => x.said.includes(c)); if (!k || OWN_LISTENER[k] !== x.right) f.push(`LISTENER2 "${x.said.slice(0, 30)}": the gate says ${k ? OWN_LISTENER[k] : 'nothing'}, the bank says ${x.right}`); }
  for (const x of G2.FULL2.concat(G3.FULL3)) { const o = ownFullOf(x.q, [x.right, ...x.wrong]); if (o !== x.right) f.push(`FULL "${x.q}": the gate says "${o}", the bank says "${x.right}"`); }
  for (const lv of [1, 2, 3]) for (const t of G2.TWOTEXTS[lv]) {
    if (!t.mainA.includes(OWN_MAIN[t.a.title] || '#') || !t.mainB.includes(OWN_MAIN[t.b.title] || '#')) f.push(`TWOTEXTS ${t.a.title}: the most important points are not the gate's`);
    for (const [s, w] of t.s) { const own = { both: 'both', 'Text 1': 'one', 'Text 2': 'two' }[ownWhich(s, t.a.s.join(' '), t.b.s.join(' '))] || '?'; if (own !== w) f.push(`TWOTEXTS ${t.a.title}: "${s}" is ${own} for the gate, the bank says ${w}`); }
  }
  for (const lv of [1, 2, 3]) for (const d of G2.DICTSPELL[lv]) { const words = d.dict || [].concat(...d.pages.map((p) => p.words)); for (const [bad, good] of d.fix) { const o = nearest(bad, words); if (o !== good) f.push(`DICTSPELL ${d.id}: the nearest word to ${bad} is ${o} for the gate, the bank says ${good}`); } }
  for (const lv of [1, 2, 3]) for (const t of G2.LOOKUP[lv]) for (const [w, n] of Object.entries(t.keys)) if ((OWN_LOOKUP[t.title] || {})[w] !== n) f.push(`LOOKUP ${t.title} ${w}: the gate says ${(OWN_LOOKUP[t.title] || {})[w]}, the bank says ${n}`);
  for (const lv of [1, 2, 3]) for (const t of G2.BOLD[lv]) for (const [w, m, wr] of t.words) { const o = ownMeaning(w, [m, ...(wr || [])]); if (o !== m) f.push(`BOLD ${w}: the gate's meaning is ${o}, the bank says ${m}`); }
  // Grade 3
  for (const w of G3.ABSTRACT.abstract) if (!OWN_ABSTRACT.has(w)) f.push(`ABSTRACT: ${w} is not abstract for the gate`);
  for (const w of G3.ABSTRACT.concrete) if (OWN_ABSTRACT.has(w)) f.push(`ABSTRACT: ${w} is abstract for the gate but stands as concrete`);
  for (const x of G3.ABSTRACT.fill) { if (!OWN_ABSTRACT.has(x.right)) f.push(`ABSTRACT fill: ${x.right} is not abstract for the gate`); for (const w of x.wrong) if (OWN_ABSTRACT.has(w)) f.push(`ABSTRACT fill: the wrong ${w} is abstract for the gate`); }
  for (const [b, n] of G3.ABSTRACT.make) if (OWN_MAKE[b] !== n) f.push(`ABSTRACT make ${b}: the gate says ${OWN_MAKE[b]}, the bank says ${n}`);
  for (const a of G3.ADDRESS) if (!CITY_LINE.test(`${a.city}, ${a.state} ${a.zip}`) || !/^\d+ /.test(a.street)) f.push(`ADDRESS ${a.name}: not an address for the gate`);
  for (const [s, w] of G3.SPOKEN) if (OWN_SPOKEN[s] !== w) f.push(`SPOKEN ${s}: the gate says ${OWN_SPOKEN[s]}, the bank says ${w}`);
  for (const x of G3.SPOKEN_SENT) { if (SAID.test(x.written)) f.push(`SPOKEN_SENT ${x.id}: the written sentence reads spoken to the gate`); for (const s of x.said) if (!SAID.test(s)) f.push(`SPOKEN_SENT ${x.id}: "${s}" reads written to the gate`); }
  for (const x of G3.TRAITS) { const k = Object.keys(OWN_TRAITS).find((c) => x.s.includes(c)); if (!k || OWN_TRAITS[k] !== x.right) f.push(`TRAITS "${x.s.slice(0, 30)}": the gate says ${k ? OWN_TRAITS[k] : 'nothing'}, the bank says ${x.right}`); }
  G3.CERTAIN.forEach(([w], i) => { if (OWN_RANK[w] !== i + 1) f.push(`CERTAIN: ${w} is ${OWN_RANK[w]} for the gate, ${i + 1} for the bank`); });
  for (const x of G3.CERTAIN_FILL) { const k = Object.keys(OWN_CERTAIN).find((c) => x.s.join(' ').includes(c)); if (!k || OWN_CERTAIN[k] !== x.right) f.push(`CERTAIN_FILL "${x.s[1].slice(0, 30)}": the gate says ${k ? OWN_CERTAIN[k] : 'nothing'}, the bank says ${x.right}`); }
  for (const x of G3.MISREAD) if (OWN_MISREAD[x.bad] !== x.right) f.push(`MISREAD ${x.bad}: the gate says ${OWN_MISREAD[x.bad]}, the bank says ${x.right}`);
  for (const x of G3.MISREAD_PARA) x.bad.forEach((b, i) => { if (OWN_MISREAD[b] !== x.right[i]) f.push(`MISREAD_PARA ${b}: the gate says ${OWN_MISREAD[b]}, the bank says ${x.right[i]}`); });
  for (const lv of [1, 2, 3]) for (const t of G3.BOLD3[lv]) for (const [w, kind, m, wr] of t.words) { if (OWN_ANY.has(w) !== (kind === 'any')) f.push(`BOLD3 ${w}: the gate says ${OWN_ANY.has(w) ? 'any subject' : 'a subject word'}, the bank says ${kind}`); const o = ownMeaning(w, [m, ...(wr || [])]); if (o !== m) f.push(`BOLD3 ${w}: the gate's meaning is ${o}, the bank says ${m}`); }
  for (const lv of [1, 2, 3]) for (const p of G3.POV[lv]) { for (const [s, k] of p.s) if (OPINION.test(s) !== (k === 'view')) f.push(`POV ${p.title}: "${s}" is ${OPINION.test(s) ? 'a view' : 'a fact'} for the gate, the bank says ${k}`); if (!OPINION.test(p.view) && !/^[A-Z][a-z]+ (zoos|gardens?)/i.test(p.view) && false) f.push('POV view'); }
  for (const x of G3.CONNECT3) { const o = ownConnect(x.s); const b = { compare: 'compare', cause: 'cause and effect', sequence: 'order' }[x.kind]; if (o !== b) f.push(`CONNECT3 "${x.s.slice(0, 40)}": the gate says ${o}, the bank says ${x.kind}`); if (x.ce && !low(ownCause(x.s) || '').includes(low(x.ce[0]))) f.push(`CONNECT3 "${x.s.slice(0, 40)}": the cause is "${ownCause(x.s)}" for the gate, "${x.ce[0]}" for the bank`); }
  for (const x of G3.CONNECT3_PARA) { const o = ownConnect(x.p[1]); const b = { compare: 'compare', cause: 'cause and effect', sequence: 'order' }[x.kind]; if (o !== b) f.push(`CONNECT3_PARA ${x.id}: the gate says ${o}, the bank says ${x.kind}`); }
  for (const x of G3.ILLUS3) { if (!x.adds[0].includes(OWN_ADDS3[x.pic] || '#')) f.push(`ILLUS3 ${x.pic}: the gate's addition is not the bank's first`); if (x.mood && OWN_MOOD[x.pic] !== x.mood[0]) f.push(`ILLUS3 ${x.pic}: the mood is ${OWN_MOOD[x.pic]} for the gate, ${x.mood[0]} for the bank`); }
  for (const s of G3.RULES3.keeps) if (OWN_BREAKS3.has(s)) f.push(`RULES3: "${s}" breaks a rule for the gate but stands as kept`);
  for (const s of G3.RULES3.breaks) if (!OWN_BREAKS3.has(s)) f.push(`RULES3: "${s}" keeps the rules for the gate but stands as broken`);
  for (const s of G3.TALKMOVES.check) if (!CHECKS.test(s)) f.push(`TALKMOVES: "${s}" does not check for the gate`);
  for (const s of G3.TALKMOVES.link) if (!LINKS.test(s)) f.push(`TALKMOVES: "${s}" does not link for the gate`);
  for (const s of G3.TALKMOVES.off) if (CHECKS.test(s) || LINKS.test(s)) f.push(`TALKMOVES: "${s}" is on the topic for the gate`);
  for (const lv of [1, 2, 3]) for (const t of G3.LISTEN3[lv]) { for (const s of t.said) if (OWN_NOTSAID.has(s)) f.push(`LISTEN3 ${t.title}: "${s}" was not said for the gate`); for (const s of t.notSaid) if (!OWN_NOTSAID.has(s)) f.push(`LISTEN3 ${t.title}: "${s}" was said for the gate`);
    if (t.read) for (const s of t.said) if (support(s, t.read) < 0.6) f.push(`LISTEN3 ${t.title}: "${s}" is hardly in the text read aloud (${support(s, t.read).toFixed(2)})`);
    if (t.chart) for (const s of t.said) { const m = /(\d+) (?:children|books)/.exec(s); if (m && !t.chart.some((c) => c[1] === Number(m[1]))) f.push(`LISTEN3 ${t.title}: "${s}" names ${m[1]}, no bar of the chart`); } }
  for (const s of G3.INTERVIEW.open) if (!/^(What|How|Why|Where|Which|Tell)\b/.test(s)) f.push(`INTERVIEW: "${s}" is no open question for the gate`);
  for (const s of G3.INTERVIEW.yesno) if (!/^(Do|Does|Did|Is|Are|Was|Can|Have|Has|Will)\b/.test(s)) f.push(`INTERVIEW: "${s}" is no yes-or-no question for the gate`);
  for (const x of G3.INTERVIEW.follow) { const o = ownFollow([x.right, ...x.wrong]); if (o !== x.right) f.push(`INTERVIEW follow "${x.said}": the gate says ${o}`); }
  for (const p of G3.TALKPLAN) { for (const s of p.on) if (OWN_OFF.has(s)) f.push(`TALKPLAN ${p.topic}: "${s}" is off the topic for the gate`); for (const s of p.off) if (!OWN_OFF.has(s)) f.push(`TALKPLAN ${p.topic}: "${s}" belongs for the gate`); }
  for (const c of G3.CLOSURE) { const r = c.endings.find((e) => e[1] && e[2]); if (!r || !r[0].includes(OWN_END[c.title] || '#')) f.push(`CLOSURE ${c.title}: the gate's ending is not the bank's`); for (const e of c.endings) if (!e[1] !== OWN_UNSOLVED.some((u) => e[0].includes(u))) f.push(`CLOSURE ${c.title}: "${e[0].slice(0, 40)}" ${e[1] ? 'solves' : 'does not solve'} the problem for the bank, not for the gate`); }
  for (let lv = 1; lv <= 3; lv++) for (const p of G3.POV[lv]) if (OWN_VIEW[p.title] !== p.view) f.push(`POV ${p.title}: the gate's view is "${OWN_VIEW[p.title]}", the bank's "${p.view}"`);
  for (let lv = 1; lv <= 3; lv++) for (const t of G3.LISTEN3[lv]) if (!t.main[0].includes(OWN_MAIN3[t.title] || '#')) f.push(`LISTEN3 ${t.title}: the gate's main idea is not the bank's`);
  for (const t of G3.TASK) OWN_ORDER.forEach((o) => { if (t.order[0].startsWith(o[0])) o.forEach((x, i) => { if (!t.order[i].startsWith(x)) f.push(`TASK ${t.id}: sentence ${i + 1} is not the gate's`); }); });
  for (const t of G3.TASK) { for (const [s, k] of t.sents) if (LETTER.test(s) !== (k === 'friend')) f.push(`TASK ${t.id}: "${s}" is ${LETTER.test(s) ? 'a letter' : 'a report'} for the gate, the bank says ${k}`); if (!/^(On |In |Field Day was)/.test(t.order[0]) || !/thank/i.test(t.order[3])) f.push(`TASK ${t.id}: the order does not start with when and end with the thanks`); }
  for (const [r, list] of Object.entries(G3.SUFFIX)) for (const [b, s] of list) if (OWN_RULE(b, s) !== r) f.push(`SUFFIX ${b}+${s}: the gate's rule is ${OWN_RULE(b, s)}, the bank says ${r}`);
  for (const k of Object.keys(G3.SUFFIX_SENT)) { const [b, s] = k.split(':'); if (!G3.SUFFIX_SENT[k].includes('___')) f.push(`SUFFIX_SENT ${k}: no gap`); if (!Object.values(G3.SUFFIX).some((l) => l.some((x) => x[0] === b && x[1] === s))) f.push(`SUFFIX_SENT ${k}: not in the word lists`); }
  for (const x of G3.ROOTS) { if (OWN_ROOT[x.word] !== x.root) f.push(`ROOTS ${x.word}: the gate's root is ${OWN_ROOT[x.word]}, the bank says ${x.root}`); if (!x.right.includes(OWN_ROOT_MEANS[x.word] || '#')) f.push(`ROOTS ${x.word}: the gate's meaning is not the bank's`); for (const w of x.wrong) if (w.includes(OWN_ROOT_MEANS[x.word] || '#')) f.push(`ROOTS ${x.word}: the gate's meaning stands among the wrong`); }
  return f;
}
/** a complete sentence that answers the question: four words or more, a capital, an end mark, and a content word of the question */
function ownFull(q, opts) {
  const qw = new Set(content(q).map(stem));
  const cand = opts.filter((o) => o.split(/\s+/).length >= 4 && /^[A-Z]/.test(o) && /[.!?]$/.test(o) && content(o).map(stem).some((w) => qw.has(w)));
  return cand.length === 1 ? cand[0] : `(${cand.length} answers fit)`;
}
/** the cause of a cause-and-effect sentence: the part after "because", before ", so", or the first sentence before "As a result" */
function ownCause(s) {
  let m = /^Because (.+?), (.+)\.$/.exec(s); if (m) return m[1];
  m = /^(.+?) because (.+)\.$/.exec(s); if (m) return m[2];
  m = /^(.+?)(?:,)? so (.+)\.$/.exec(s); if (m) return m[1].replace(/^./, (c) => c.toLowerCase());
  m = /^(.+?)\. As a result, (.+)\.$/.exec(s); if (m) return m[1].replace(/^./, (c) => c.toLowerCase());
  return undefined;
}
/** the follow-up that asks for more: an open question (what, how, why, which) */
function ownFollow(opts) { const c = opts.filter((o) => /^(What|How|Why|Which|Where|Who)\b/.test(o) && /\?$/.test(o)); return c.length === 1 ? c[0] : `(${c.length} fit)`; }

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
const FIXED_LABELS = [['friend talk (informal)', 'letter English (formal)'], ['subject word', 'any subject'], ['a reason', 'not a reason'], ['keeps the rules', 'breaks a rule'], ['Text 1', 'both', 'Text 2'], ['1', '2'], ['1', '2', '3'],
  ['you can see or touch it', 'an idea or a feeling'], ['how we talk', 'how we write'], ['the author thinks', 'a fact'], ['compare', 'cause and effect', 'order'], ['follows the rules', 'breaks a rule'], ['checks', 'links', 'off topic'],
  ['I heard it', 'not said'], ['the chart shows it', 'not true'], ['gets details', 'gets yes or no'], ['belongs', 'does not belong'], ['solves it + feeling', 'only solves it', 'does not solve it'], ['newspaper report', 'letter to a friend'],
  ['double', 'drop e', 'y to i', 'just add'], ['science', 'any subject'], ['social studies', 'any subject'], ['answer a question', 'explain how', 'describe']];
const isFixed = (opts) => FIXED_LABELS.some((l) => l.join('|') === opts.join('|')) || /^\d+$/.test(opts[0]);
function bare$($, el) { const c = $(el).clone(); c.find('style,svg').remove(); c.find('[data-c3-opt]').remove(); return norm(c.text()); }
/** the text of the card around an item, without the options */
const ctxOf = ($, it) => bare$($, $(it).closest('.l2-card').length ? $(it).closest('.l2-card') : $(it).parent());
/** the sentences of the numbered text on the page */
function numbered($) {
  const p = $('[data-t3-para]').first();
  if (!p.length) return [];
  return p.html().split(/<span class="t3-num">\d+<\/span>/).slice(1).map((h) => norm(cheerio.load(h, null, false).root().text()));
}

/** the part of the page that belongs to one item alone (the highest box holding no other item) */
function scopeOf($, it) {
  let el = $(it);
  while (el.parent().length && !el.parent().is('[data-dk]') && el.parent().find('[data-c3-item]').length === 1) el = el.parent();
  return el;
}
/** the nearest box around an item that holds a match of a selector, and that match */
function upFind($, it, sel) { let el = $(it); while (el.length && !el.is('[data-dk]')) { const f = el.find(sel); if (f.length) return f.first(); el = el.parent(); } return $(); }
/** the nearest box around an item whose text matches a pattern, and the match */
function upText($, it, re) { let el = $(it); while (el.length && !el.is('[data-dk]')) { const m = re.exec(bare$($, el)); if (m) return m; el = el.parent(); } return null; }
const one = (list, what) => (list.length === 1 ? list[0] : `(${list.length} ${what})`);
const OWN_FULL = { 'last weekend': 'went to the lake', 'eat for lunch': 'ate a turkey', 'best friend': 'best friend is', birthday: 'birthday is in', 'wearing a coat': 'because it is cold', 'get to school': 'rode the bus', 'favorite animal': 'favorite animal is', 'like best': 'liked the book',
  'do you mean?': 'mean the blue book', fossil: 'found the fossil', bridge: 'built my bridge out', 'grew faster': 'grew faster because', chess: 'meets on Tuesdays', poster: 'helped me make', pages: 'read twenty pages', 'huge': 'as long as a school bus' };
function ownFullOf(q, opts) {
  const k = Object.keys(OWN_FULL).find((x) => q.includes(x));
  if (!k) return undefined;
  return one(opts.filter((o) => o.split(/\s+/).length >= 5 && /^[A-Z]/.test(o) && /[.!?]$/.test(o) && o.includes(OWN_FULL[k])), 'complete answers');
}

/** the gate's own answer of one item, or undefined when the gate holds none (null: nothing to check) */
function ownAnswer(mode, $, it, opts, lv, all) {
  const id = $(it).attr('data-c3-item');
  const key = $(it).attr('data-c3-key');
  const S = bare$($, scopeOf($, it)).replace(/^\d+\s*/, '');
  const row = S;
  const word = () => norm(upFind($, it, '.t2-word').text());
  const find = (table, text = S) => { const k = Object.keys(table).find((c) => text.includes(c)); return k === undefined ? undefined : table[k]; };
  switch (mode) {
    case 'collective': {
      const ns = S.split(/[^A-Za-z]+/).filter((n) => OWN_COLLECTIVE[n]);
      if (ns.length) return OWN_COLLECTIVE[ns[0]];
      const pic = upFind($, it, '[data-c3-pic]').attr('data-c3-pic') || '';
      const k = Object.keys(OWN_COLLECTIVE).find((n) => pic.toLowerCase().includes(n.replace(/s$/, '').replace(/ve$/, 'f')));
      return k ? OWN_COLLECTIVE[k] : undefined;
    }
    case 'reflexive': { const o = ownReflexive(S); return o === 'itself' && opts.some((x) => /^h(im|er)self$/.test(x)) ? '(an animal can be he or she: himself or herself offered beside itself)' : o; }
    case 'register': if (/^r\d/.test(id)) return INFORMAL.test(row) ? 'friend talk (informal)' : 'letter English (formal)';
      return one(opts.filter((o) => !INFORMAL.test(o)), 'formal options');
    case 'wh': {
      const sents = numbered($);
      if (/^a\d/.test(id)) {
        const text = sents.join(' ');
        if (!opts.length) return support(key, text) >= 0.99 ? key : '(the written answer is not in the text)';
        const qq = bare$($, scopeOf($, it));
        const s = opts.map((o) => Math.max(...sents.map((x) => { const v = support(o, x); return v >= 0.99 ? 1 + 0.5 * support(qq, x) : v; }))); const best = Math.max(...s);
        return best > 0.5 && s.filter((x) => x === best).length === 1 ? opts[s.indexOf(best)] : '(no single option is in the text)';
      }
      const n = id.slice(1); const ans = $(`[data-c3-item="a${n}"]`).attr('data-c3-key');
      const q = bare$($, scopeOf($, $(`[data-c3-item="a${n}"]`)));
      const s = sents.map((x) => support(ans, x) + 0.3 * support(q, x)); const best = Math.max(...s);
      return s.filter((x) => x === best).length === 1 ? String(s.indexOf(best) + 1) : '(no single sentence)';
    }
    case 'bold': case 'bold3': {
      const w = word().replace(/ means$/, '');
      if (/^k\d/.test(id)) return OWN_ANY.has(w) ? 'any subject' : opts.find((o) => o !== 'any subject');
      if (!opts.length) { const k = OWN_MEANING[w]; return k && k.every((x) => low(key).includes(x)) ? key : `(the written meaning of ${w} lacks ${k})`; }
      return ownMeaning(w, opts);
    }
    case 'purpose': {
      const card = $(it).closest('.l2-card'); const title = norm(card.find('.t2-title').first().text()); const kind = ownKind(title, norm(card.find('.t2-read').text()));
      if (/^k\d/.test(id)) return kind;
      return one(opts.filter((o) => o.startsWith('The author wants to ' + kind.split(' ')[0])), 'aims of the kind');
    }
    case 'reasons': if (id === 'point') return one(opts.filter((o) => OWN_POINTS.has(o)), 'points'); return OWN_NOT_REASON.has(row) ? 'not a reason' : 'a reason';
    case 'poem': {
      if (/^r\d/.test(id)) { const w = (/rhymes with “([^”]+)”/.exec(S) || [])[1] || ''; return one(opts.filter((o) => OWN_RHYMES.some(([x, y]) => (x === low(w) && y === low(o)) || (y === low(w) && x === low(o)))), 'rhymes'); }
      const lines = $('[data-c3-verse]').map((i, e) => norm($(e).text()).replace(/^\d+\s*/, '').replace(/[.,!?]+$/, '')).get();
      if (id === 'rep') return one(opts.filter((o) => lines.filter((l) => l === o).length >= 2), 'repeated lines');
      if (id === 'allit') return one(opts.filter((o) => new Set(o.split(', ').map((w) => low(w)[0])).size === 1), 'same-sound groups');
      if (id === 'adds') { const title = Object.keys(OWN_POEM_ADDS).find((x) => all.includes(x)); return opts.find((o) => o.includes(OWN_POEM_ADDS[title] || '#')); }
      return undefined;
    }
    case 'illus': { const pic = $(it).closest('.l2-card').find('[data-c3-pic]').first().attr('data-c3-pic'); if (!/^p\d/.test(id)) return OWN_WHERE[pic]; if (lv === 3) return one(opts.filter((o) => o.includes(OWN_PICONLY3[pic] || '#')), 'options with both details'); return (lv === 2 ? OWN_PICONLY2 : OWN_PICONLY)[pic]; }
    case 'illus3': { const pic = $(it).closest('.l2-card').find('[data-c3-pic]').first().attr('data-c3-pic'); return /^a\d/.test(id) ? opts.find((o) => o.includes(OWN_ADDS3[pic] || '#')) : OWN_MOOD[pic]; }
    case 'rules': return OWN_BREAKS2.has(row) ? 'breaks a rule' : 'keeps the rules';
    case 'rules3': return OWN_BREAKS3.has(row) ? 'breaks a rule' : 'follows the rules';
    case 'clarify': return find(OWN_CLARIFY);
    case 'listener': return find(OWN_LISTENER);
    case 'fullsent': return ownFullOf(S, opts);
    case 'twotexts': {
      const texts = $('[data-t2-text]').map((i, e) => norm($(e).find('.t2-read').text())).get();
      const titles = $('[data-t2-text]').map((i, e) => norm($(e).find('.t2-title').text()).replace(/^Text \d: /, '')).get();
      if (/^m\d/.test(id)) { const n = Number(id[1]) - 1; if (!opts.length) return support(key, texts[n]) >= 0.5 ? key : '(the written point is not in the text)'; return opts.find((o) => o.includes(OWN_MAIN[titles[n]] || '#')); }
      return ownWhich(row, texts[0], texts[1]);
    }
    case 'dictspell': {
      const dict = $('[data-c3-zone="dict"]').find('.t2-word').map((i, e) => norm($(e).text())).get();
      const bad = word() || S.split(' ')[0];
      const own = nearest(bad, dict);
      if (!/^p\d/.test(id)) return own;
      const guides = []; $('[data-c3-zone="dict"]').each((i, e) => { const l = $(e).find('.c3-label').map((j, x) => norm($(x).text())).get().filter((x) => !/^Page/.test(x)); if (l.length) guides.push(l); });
      const pg = guides.findIndex(([a, z]) => own.localeCompare(a) >= 0 && own.localeCompare(z) <= 0); return String(pg + 1);
    }
    case 'lookup': {
      if (id === 'g') { const w = (/What is a (.+?) in “/.exec(S) || [])[1]; if (opts.length < 3) return '(no glossary of three words)'; if (opts.join('|') !== opts.slice().sort((x, y) => x.localeCompare(y)).join('|')) return '(the glossary is not in ABC order)'; return one(opts.filter((o) => o.startsWith(w + ': ')), 'glossary entries of the word'); }
      const title = Object.keys(OWN_LOOKUP).find((x) => all.includes(x)); const w = word();
      const n = (OWN_LOOKUP[title] || {})[w]; return n === undefined ? undefined : String(n);
    }
    case 'abstract': if (/^r\d/.test(id)) return OWN_ABSTRACT.has(row) ? 'an idea or a feeling' : 'you can see or touch it';
      if (/^m\d/.test(id)) return OWN_MAKE[S.replace(/→.*$/, '').trim()];
      if (!opts.length) return OWN_ABSTRACT.has(key) ? key : '(not an abstract noun)';
      return one(opts.filter((o) => OWN_ABSTRACT.has(o)), 'abstract nouns');
    case 'address':
      if (/^c\d/.test(id)) return one(opts.filter((o) => CITY_LINE.test(o)), 'city lines');
      if (/^s\d/.test(id) && opts.length) return one(opts.filter((o) => ADDR_SENT.test(o)), 'address sentences');
      if (id === 'e1') return /^(Mr|Ms|Mrs|Dr)\. /.test(key) ? key : '(no name)';
      if (id === 'e2') return /^\d+ [A-Z]/.test(key) ? key : '(no street)';
      if (id === 'e3' || /^w\d/.test(id)) return CITY_LINE.test(key) ? key : '(no city line)';
      if (/^s\d/.test(id)) return ADDR_SENT.test(key) ? key : '(no address sentence)';
      return undefined;
    case 'spoken': if (/^w\d/.test(id)) return OWN_SPOKEN[S.replace(/[“”]/g, '').trim()];
      if (isFixed(opts)) return SAID.test(row) ? 'how we talk' : 'how we write';
      if (!opts.length) return SAID.test(key) ? '(the written sentence reads spoken)' : key;
      return one(opts.filter((o) => !SAID.test(o)), 'written sentences');
    case 'traits': return find(OWN_TRAITS);
    case 'certainty': if (/^o\d/.test(id)) return String(OWN_RANK[word()]); return find(OWN_CERTAIN);
    case 'misread': {
      if (/^m\d/.test(id)) return one(Object.keys(OWN_MISREAD).filter((b) => new RegExp(`\\b${b}\\b`).test(S)).map((b) => OWN_MISREAD[b]), 'misread words');
      const para = norm($('[data-t3-para]').text()); const found = Object.keys(OWN_MISREAD).map((b) => ({ b, i: para.search(new RegExp(`\\b${b}\\b`)) })).filter((x) => x.i >= 0).sort((a, b) => a.i - b.i);
      const k = Number(id.slice(1)) - 1; return found[k] ? OWN_MISREAD[found[k].b] : undefined;
    }
    case 'pov': if (id === 'view') { const t = Object.keys(OWN_VIEW).find((x) => all.includes(x)); return OWN_VIEW[t]; }
      return OPINION.test(row) ? 'the author thinks' : 'a fact';
    case 'connect3': if (/^r\d/.test(id)) return ownConnect(row);
      if (id === 'para') { const p2 = norm($('[data-t2-text] .t2-read').eq(1).text()); const k = ownConnect(p2); return opts.find((o) => o.startsWith('Paragraph 2 ' + { compare: 'compares', 'cause and effect': 'tells an effect', order: 'tells the next' }[k])); }
      { const c = ownCause(S); if (!c) return undefined; return one(opts.filter((o) => low(c).includes(low(o))), 'causes'); }
    case 'talkmoves': return CHECKS.test(row) ? 'checks' : LINKS.test(row) ? 'links' : 'off topic';
    case 'listen3': if (id === 'main') { const t = Object.keys(OWN_MAIN3).find((x) => all.includes(x)); return t ? opts.find((o) => o.includes(OWN_MAIN3[t])) : undefined; }
      return OWN_NOTSAID.has(row) ? opts[1] : opts[0];
    case 'interview': if (/^r\d/.test(id)) return /^(What|How|Why|Where|Which|Tell)\b/.test(row) ? 'gets details' : 'gets yes or no'; return ownFollow(opts);
    case 'talkplan': return OWN_OFF.has(row) ? 'does not belong' : 'belongs';
    case 'closure': if (/^end\d/.test(id)) { const title = norm($(it).closest('.l2-card').find('.t2-title').first().text()); return opts.find((o) => o.includes(OWN_END[title] || '#')); }
      { const title = norm($('.t2-title').first().text()); if (row.includes(OWN_END[title] || '#')) return 'solves it + feeling'; return OWN_UNSOLVED.some((u) => row.includes(u)) ? 'does not solve it' : 'only solves it'; }
    case 'task': if (/^r\d/.test(id)) return LETTER.test(row) ? 'letter to a friend' : 'newspaper report';
      for (const o of OWN_ORDER) { const i = o.findIndex((x) => S.startsWith(x)); if (i >= 0) return String(i + 1); } return undefined;
    case 'suffix': {
      const m = upText($, it, /([a-z]+) \+ ([a-z]+)/); if (!m) return undefined;
      const r = OWN_RULE(m[1], m[2]);
      if (isFixed(opts)) return RULE_LABEL[r];
      return SPELL(r, m[1], m[2]);
    }
    case 'rootclue': { const w = norm(upFind($, it, 'b.t3-b').text()); if (/^r\d/.test(id)) return OWN_ROOT[w]; if (!opts.length) return key.includes(OWN_ROOT_MEANS[w] || '#') ? key : '(the written meaning is not the gate\'s)'; return opts.find((o) => o.includes(OWN_ROOT_MEANS[w] || '#')); }
    default: return undefined;
  }
}
/** where a fact stands: in Text 1, Text 2 or both (most of its words found in the text; three facts the gate judged by hand) */
const OWN_WHICH = { 'A hummingbird can stay in one place in the air.': 'both', 'A lost shark tooth is replaced by a new one.': 'Text 1', 'Most sharks hunt fish.': 'Text 1' };
function ownWhich(s, a, b) {
  if (OWN_WHICH[s]) return OWN_WHICH[s];
  const x = support(s, a) >= 0.6, y = support(s, b) >= 0.6;
  return x && y ? 'both' : x ? 'Text 1' : y ? 'Text 2' : '(in neither text)';
}
/** the dictionary word a misspelling stands for: the most letters kept in order */
function lcs(a, b) { const d = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0)); for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = a[i - 1] === b[j - 1] ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]); return d[a.length][b.length]; }
function nearest(bad, words) { const sc = (w) => (2 * lcs(bad, w)) / (bad.length + w.length); return words.slice().sort((x, y) => sc(y) - sc(x))[0]; }
const SAID = new RegExp(INFORMAL.source + '|^Me and|\\breal (fast|good)\\b|\\blots of\\b|^So\\b|’cause|\\bkinda\\b|\\bdunno\\b', 'i');

function pageFaults(id, lv, built, items) {
  const f = [];
  const P = `${id} L${lv}`;
  const mode = MODE[id];
  const $ = cheerio.load(built.html, null, false);
  const root = $('[data-dk^="c3-t3-"]');
  if (root.length !== 1) return [`${P}: no page root`];
  if (Number(root.attr('data-c3-level')) !== lv) f.push(`${P}: the root says level ${root.attr('data-c3-level')}`);
  const pics = $('[data-c3-pic]').map((i, e) => $(e).attr('data-c3-pic')).get();
  for (const p of new Set(pics)) if (!picExists(p.replace(/^(many:|one:)/, ''))) f.push(`${P}: the picture ${p} is not in the library`);
  const bw = new Set(pics.map((p) => / bw/.test(p.split('/')[0])));
  if (bw.size > 1) f.push(`${P}: colour and black-and-white pictures mixed`);
  if (/undefined|NaN|\[object/.test($.root().text())) f.push(`${P}: a missing value printed on the page`);
  let keyed = 0;
  const ALL = norm($.root().text() + ' ' + cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false).root().text());
  $('[data-c3-item]').each((i, it) => {
    const iid = $(it).attr('data-c3-item');
    const key = $(it).attr('data-c3-key');
    const optEls = $(it).find('[data-c3-opt]').toArray();
    const opts = optEls.map((o) => $(o).attr('data-c3-opt'));
    const rights = optEls.map((o) => ($(o).attr('data-c3-right') === '1' ? 1 : 0));
    if ($(it).closest('[data-t2-record]').length) { f.push(`${P} ${iid}: an item inside a record part`); return; }
    if (key === undefined || key === '') { f.push(`${P} ${iid}: no key`); return; }
    keyed++;
    if (new Set(opts).size !== opts.length) f.push(`${P} ${iid}: an option twice`);
    if (opts.length) {
      if (opts.length < 2) f.push(`${P} ${iid}: one option only`);
      const r = rights.reduce((a, b) => a + b, 0);
      if (r !== 1) f.push(`${P} ${iid}: not one right option (${r})`);
      else if (opts[rights.indexOf(1)] !== key) f.push(`${P} ${iid}: the key "${key}" is not the right option "${opts[rights.indexOf(1)]}"`);
    }
    const own = ownAnswer(mode, $, it, opts, lv, ALL);
    if (own === undefined) f.push(`${P} ${iid}: the gate holds no answer for this item (${norm($(it).closest('.l2-card').text()).slice(0, 50)})`);
    else if (own !== null && String(own) !== key) f.push(`${P} ${iid}: the key "${key}" is not the gate's answer "${own}"`);
    if (items && opts.length) items.push({ opts, right: rights.indexOf(1), fixed: isFixed(opts) });
  });
  $('[data-t2-record] [data-c3-right], [data-t2-record][data-c3-right]').each(() => { f.push(`${P}: a record part carries a right answer`); });
  // G2-760: "a bunch of flowers" is also right, so bunch never stands in the word box beside the flowers sentence
  if (mode === 'collective' && /\bof flowers\b/.test($.root().text()) && $('[data-c3-zone="box"] *').filter((i, e) => !$(e).children().length).map((i, e) => norm($(e).text())).get().includes('bunch')) f.push(`${P}: bunch stands in the word box beside the flowers`);
  // G2-762: the sentence to rewrite is a sentence (no greeting, no closing) whose formal version is printed nowhere on the page
  if (mode === 'register') $('[data-t2-record]').each((i, e) => {
    const m = /formal English, for a letter to the principal: “(.+)”/.exec(norm($(e).text())); if (!m) return;
    const msg = B2.REGISTER.find((x) => x.informal.includes(m[1]));
    if (!msg) f.push(`${P}: the rewrite "${m[1]}" is no message of the bank`);
    else if (['hello', 'bye'].includes(msg.id)) f.push(`${P}: the rewrite "${m[1]}" is a greeting or a closing, not a sentence`);
    else if (norm($.root().text()).includes(msg.formal)) f.push(`${P}: the formal version of the rewrite "${m[1]}" is printed on the page`);
  });
  const open = OPEN.has(id) || (OPEN_LEVEL[id] || []).includes(lv);
  if (open && keyed) f.push(`${P}: an open page carries ${keyed} keyed items`);
  if (!open && !keyed) f.push(`${P}: no keyed item on a closed page`);
  const Xp = cheerio.load(built.extra.map((p) => p.bodyHtml).join(''), null, false);
  if (!Xp('[data-c3-teacherpage]').length) f.push(`${P}: no teacher page`);
  else if (keyed && !Xp('[data-c3-teacherlabel]').filter((i, e) => /^Key/.test(norm(Xp(e).text()))).length) f.push(`${P}: the teacher page has no key`);
  if (open && !/no wrong answer|no single right/i.test(Xp.root().text())) f.push(`${P}: the teacher page of an open page does not say there is no wrong answer`);
  if (/\btick(s|ed)?\b/i.test($.root().text() + Xp.root().text())) f.push(`${P}: British "tick" on the page`);
  return f;
}
const keyVector = (html) => { const $ = cheerio.load(html, null, false); return $('[data-c3-item]').map((i, e) => $(e).attr('data-c3-key') + '@' + $(e).find('[data-c3-opt]').map((j, o) => $(o).attr('data-c3-right') || '0').get().join('')).get().join('|'); };
const LATER_SAME_MAX = 0.35;

/* ================================================================ 4. the tells over many pages */
function tellFaults(id, items, pairs) {
  const f = [];
  const byK = {};
  for (const it of items.filter((x) => !x.fixed)) { const k = it.opts.length; (byK[k] = byK[k] || Array(k).fill(0))[it.right]++; }
  for (const [k, c] of Object.entries(byK)) {
    const n = c.reduce((a, b) => a + b, 0);
    if (n < 60) continue;
    c.forEach((x, i) => { const share = x / n; if (share < 0.5 / k || share > 1.6 / k) f.push(`${id}: the right option sits at place ${i + 1} of ${k} in ${Math.round(share * 100)} % of ${n} items`); });
  }
  for (const two of [false, true]) {
    const its = items.filter((x) => !x.fixed && (two ? x.opts.length === 2 : x.opts.length >= 3) && x.opts.every((o) => o.length > 3));
    if (its.length < 60) continue;
    const longest = its.filter((x) => x.opts[x.right].length > Math.max(...x.opts.filter((o, i) => i !== x.right).map((o) => o.length))).length;
    const lim = two ? 0.7 : 0.55;
    if (longest / its.length > lim) f.push(`${id}: the right option is the longest in ${Math.round((100 * longest) / its.length)} % of ${its.length} items (${two ? 'two' : 'three or more'} options)`);
  }
  const fixed = items.filter((x) => x.fixed && !/^\d+$/.test(x.opts[0]));
  if (fixed.length >= 60) {
    const cnt = {}; for (const x of fixed) { const lab = x.opts[x.right]; cnt[lab] = (cnt[lab] || 0) + 1; }
    for (const [lab, c] of Object.entries(cnt)) if (c / fixed.length > 0.8) f.push(`${id}: "${lab}" is right in ${Math.round((100 * c) / fixed.length)} % of ${fixed.length} sorting rows`);
  }
  for (const [lv, list] of Object.entries(pairs)) {
    if (!list.length) continue;
    const [first, ...rest] = list;
    if (first.same) f.push(`${id} L${lv}: copies 1 and 2 carry the same ${first.keyed ? 'key pattern' : 'page'}`);
    const same = rest.filter((x) => x.same).length;
    if (rest.length && same / rest.length > LATER_SAME_MAX) f.push(`${id} L${lv}: ${same} of ${rest.length} later pairs of copies carry the same ${first.keyed ? 'key pattern' : 'page'}`);
  }
  return f;
}
const pageText = (h) => norm(cheerio.load(h, null, false).root().text());
// levels that rise by their content (a longer or harder text, a new kind of task), not by their amount
const CONTENT_RISE = {
  'G2-763': { 2: ['level 2 reads a longer text than level 1', (A, Z) => avgRead(Z) > avgRead(A) * 1.08], 3: ['level 3 reads a longer text than level 2', (A, Z) => avgRead(Z) > avgRead(A) * 1.08] },
  'G2-772': { 2: ['level 2 adds a question', (A, Z) => itemsOf(Z) > itemsOf(A)] },
  'G2-762': { 2: ['level 2 rewrites an informal message in formal English', (A, Z) => Z.every((h) => h.includes('Write it in formal English')) && A.every((h) => !h.includes('Write it in formal English'))] },
  'G2-766': { 2: ['level 2 names the author’s exact aim, not only its kind', (A, Z) => Z.every((h) => h.includes('data-c3-item="p1"')) && A.every((h) => !h.includes('data-c3-item="p1"'))] },
  'G2-770': { 2: ['level 2 adds discussion roles and a rule-checker tally', (A, Z) => Z.every((h) => h.includes('Role cards')) && A.every((h) => !h.includes('Role cards'))] },
  'G3-833': { 2: ['level 2 listens to a longer, harder text and writes a detail', (A, Z) => Z.every((h) => /data-dk-writerow/.test(h)) && A.every((h) => !/data-dk-writerow/.test(h))], 3: ['level 3 reads a bar chart (information shown in numbers)', (A, Z) => Z.every((h) => /data-t3-chart/.test(h)) && A.every((h) => !/data-t3-chart/.test(h))] },
};
const avgRead = (L) => L.reduce((a, h) => a + norm(cheerio.load(h, null, false)('.t2-read, [data-t3-para]').text()).split(' ').length, 0) / Math.max(1, L.length);
const avgWords = (L) => L.reduce((a, h) => a + pageText(h).split(' ').length, 0) / Math.max(1, L.length);
const itemsOf = (L) => L.reduce((a, h) => a + (h.match(/data-c3-item=/g) || []).length, 0) / Math.max(1, L.length);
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
      const m = /slug:\s*["']([^"']+)["']/.exec(fs.readFileSync(path.join(d, fn), 'utf8'));
      if (m) { if (!slugsElsewhere.has(m[1])) slugsElsewhere.set(m[1], []); slugsElsewhere.get(m[1]).push(fn); }
    }
  }
  const types = {};
  for (const id of IDS) {
    let t;
    try { t = loadType(id); } catch (e) { ok(false, `${id}: does not load (${e.message})`); continue; }
    types[id] = t;
    const dir = id.startsWith('G2-') ? 'g2' : 'g3';
    ok(fs.readdirSync(path.join(WG, 'types', dir)).some((x) => x.startsWith(id + '-')), `${id}: no file in types/${dir}`);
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
    ok(!lvTexts.some((x) => /\btick/i.test(x)), `${id}: an instruction says "tick"`);
    let threw = false; try { t.build({ theme: null, difficulty: 1, locale: 'de', unit: null }, { rng: makeRng(1), variant: 1 }); } catch (e) { threw = true; }
    ok(threw, `${id}: builds a page in another locale`);
  }
  console.log(`registry: ${Object.keys(types).length} types`);

  // 2. the bank
  const bf = F.bankFaults();
  ok(!bf.length, `the factory's bank check: ${bf.slice(0, 4).join(' | ')}`);
  const ob = bankFaults(B2, B3);
  ok(!ob.length, `the bank against the gate's own answers: ${ob.slice(0, 8).join(' | ')} [${ob.length}]`);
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
          $('[data-c3-item]').each((i, e) => { const o = $(e).find('[data-c3-opt]'); if (!o.length) g.produce += 1; else g.choose += o.length; });
          g.words += norm($('.t2-read, .t2-word, .t2-title, .t3-verse').map((i, e) => $(e).text()).get().join(' ')).split(' ').filter(Boolean).length;
          g.own += $('[data-dk-writerow]').length; g.open += $('[data-t2-record]').length; if (g.pages.length < 20) g.pages.push(b.html); }
        for (const x of pageFaults(id, lv, b, items)) faults.push(`seed ${s}: ${x}`);
        let words = []; try { words = t.levelSetWords(b.meta) || []; } catch (e) { faults.push(`seed ${s}: levelSetWords throws`); }
        if (!words.length) faults.push(`seed ${s}: no level-set words`);
        const kv = keyVector(b.html);
        if (s % 2 === 0 && prev) pairs[lv].push({ same: kv ? kv === prev.kv : b.html === prev.html, keyed: !!kv });
        prev = { kv, html: b.html };
      }
      ok(!faults.length, `${id} L${lv} pages (${SEEDS} seeds): ${[...new Set(faults.map((x) => x.replace(/^seed \d+: /, '')))].slice(0, 4).join(' | ')} [${faults.length}]`);
    }
    const rf = riseFaults(id, sig);
    ok(!rf.length, rf.join(' | '));
    TELL[id] = { items, pairs, sig };
    const tf = tellFaults(id, items, pairs);
    ok(!tf.length, tf.join(' | '));
  }
  console.log(`pages: ${pages} built and checked`);

  // 6a. poisons that need no browser, each against its clean control
  let poisons = 0, killed = 0;
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  const clean = (name, faults) => ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 2).join(' | ')}`);
  if (!NO_POISON) {
    const C2 = () => JSON.parse(JSON.stringify(B2)), C3 = () => JSON.parse(JSON.stringify(B3));
    clean('C0 the bank', bankFaults(C2(), C3()));
    let b = C2(); b.COLLECTIVE[0].right = b.COLLECTIVE[0].wrong[0]; judge('B1 a group word made wrong', bankFaults(b, C3()), /COLLECTIVE .*the bank says/);
    b = C2(); b.COLLECTIVE[0].wrong[0] = 'flock'; judge('B2 the right group word among the wrong', bankFaults(b, C3()), /COLLECTIVE .*among the wrong/);
    b = C2(); b.REGISTER[0].formal = b.REGISTER[0].informal[0]; judge('B3 an informal sentence called formal', bankFaults(b, C3()), /REGISTER .*reads informal/);
    b = C2(); b.REGISTER[0].informal[0] = 'Thank you for the books.'; judge('B4 a formal sentence called informal', bankFaults(b, C3()), /REGISTER .*reads formal/);
    b = C2(); b.REASONS[1][0].reasons.push(b.REASONS[1][0].other.shift()); judge('B5 a sentence that is no reason made a reason', bankFaults(b, C3()), /no reason for the gate/);
    b = C2(); b.REASONS[1][0].other.push(b.REASONS[1][0].reasons.shift()); judge('B6 a reason made no reason', bankFaults(b, C3()), /is a reason for the gate but stands/);
    b = C2(); b.TWOTEXTS[1][0].s[0][1] = b.TWOTEXTS[1][0].s[0][1] === 'both' ? 'one' : 'both'; judge('B7 a fact given to the wrong text', bankFaults(b, C3()), /TWOTEXTS .*the bank says/);
    b = C2(); b.LOOKUP[1][0].keys.park = 2; judge('B8 a dictionary meaning that does not fit', bankFaults(b, C3()), /LOOKUP .*the bank says 2/);
    b = C2(); b.DICTSPELL[1][0].fix[0][1] = b.DICTSPELL[1][0].dict[0]; judge('B9 a misspelling corrected to another word', bankFaults(b, C3()), /DICTSPELL .*nearest word/);
    b = C2(); b.CLARIFY2[0].right = b.CLARIFY2[0].wrong[0]; judge('B10 a clarifying question made wrong', bankFaults(b, C3()), /CLARIFY2 .*the bank says/);
    b = C2(); b.BOLD[1][0].words[0][1] = b.BOLD[1][0].words[0][2][0]; judge('B11 a bold word given a wrong meaning', bankFaults(b, C3()), /BOLD .*the bank says/);
    b = C2(); b.POEMS[1][0].rhymes[0][1] = 'hat'; judge('B12 a word that does not rhyme', bankFaults(b, C3()), /no rhyme for the gate/);
    b = C2(); b.PURPOSE[0].kind = 'describe'; judge('B13 a question text called a description', bankFaults(b, C3()), /PURPOSE .*the bank says describe/);
    b = C2(); b.FULL2[0].right = b.FULL2[0].wrong[0]; judge('B14 a fragment called the complete answer', bankFaults(b, C3()), /FULL .*the bank says/);
    let g = C3(); g.ABSTRACT.abstract.push('kitten'); judge('B15 a concrete noun called abstract', bankFaults(C2(), g), /ABSTRACT: kitten is not abstract/);
    g = C3(); g.ABSTRACT.concrete.push('courage'); judge('B16 an abstract noun called concrete', bankFaults(C2(), g), /courage is abstract for the gate/);
    g = C3(); g.TRAITS[0].right = g.TRAITS[0].wrong[0]; judge('B17 a trait that does not fit', bankFaults(C2(), g), /TRAITS .*the bank says/);
    g = C3(); [g.CERTAIN[0], g.CERTAIN[4]] = [g.CERTAIN[4], g.CERTAIN[0]]; judge('B18 the certainty scale out of order', bankFaults(C2(), g), /CERTAIN: .* for the bank/);
    g = C3(); g.MISREAD[0].right = g.MISREAD[0].alike[0]; judge('B19 a misread word fixed to a look-alike', bankFaults(C2(), g), /MISREAD .*the bank says/);
    g = C3(); g.POV[1][0].s[1][1] = 'view'; judge('B20 a fact called a view', bankFaults(C2(), g), /POV .*the bank says view/);
    g = C3(); g.POV[1][0].s[0][1] = 'fact'; judge('B21 a view called a fact', bankFaults(C2(), g), /POV .*the bank says fact/);
    g = C3(); g.CONNECT3[0].kind = 'cause'; judge('B22 a comparison called cause and effect', bankFaults(C2(), g), /CONNECT3 .*the bank says cause/);
    g = C3(); g.RULES3.keeps.push(g.RULES3.breaks[0]); judge('B23 a broken rule called kept', bankFaults(C2(), g), /RULES3: .*stands as kept/);
    g = C3(); g.LISTEN3[1][0].said.push(g.LISTEN3[1][0].notSaid[0]); judge('B24 a detail not said called said', bankFaults(C2(), g), /LISTEN3 .*was not said for the gate/);
    g = C3(); g.SUFFIX.double.push(['bake', 'ed']); judge('B25 a silent-e word in the doubling list', bankFaults(C2(), g), /SUFFIX bake\+ed: .*the bank says double/);
    g = C3(); g.ROOTS[0].root = 'man'; judge('B26 the wrong root', bankFaults(C2(), g), /ROOTS magician: .*the bank says man/);
    g = C3(); g.TASK[0].sents[0][1] = 'friend'; judge('B27 a news sentence called a letter', bankFaults(C2(), g), /TASK .*the bank says friend/);
    g = C3(); g.TALKPLAN[0].on.push(g.TALKPLAN[0].off[0]); judge('B28 an off-topic fact in the talk', bankFaults(C2(), g), /TALKPLAN .*off the topic for the gate/);
    // the page checks
    const page = (id, lv, s = 1) => buildPage(types[id] || loadType(id), lv, s);
    const spoil = (built, fn) => { const $ = cheerio.load(built.html, null, false); fn($); return { ...built, html: $.html() }; };
    const PF = (id, lv, built) => pageFaults(id, lv, built, null);
    const cl = page('G2-771', 1); clean('C1 G2-771 L1', PF('G2-771', 1, cl));
    judge('P1 a wrong option made right (two right options)', PF('G2-771', 1, spoil(cl, ($) => { $('[data-c3-item]').first().find('[data-c3-right="0"]').first().attr('data-c3-right', '1'); })), /not one right option \(2\)/);
    judge('P2 the right option made wrong (no right option)', PF('G2-771', 1, spoil(cl, ($) => { $('[data-c3-item]').first().find('[data-c3-right="1"]').attr('data-c3-right', '0'); })), /not one right option \(0\)/);
    judge('P3 a key that is not the right option', PF('G2-771', 1, spoil(cl, ($) => { $('[data-c3-item]').first().attr('data-c3-key', 'Is it lunchtime?'); })), /is not the right option/);
    judge('P4 a wrong answer marked right, key and all', PF('G2-771', 1, spoil(cl, ($) => { const it = $('[data-c3-item]').first(); const w = it.find('[data-c3-right="0"]').first(); it.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); })), /is not the gate's answer/);
    judge('P5 an item without its key', PF('G2-771', 1, spoil(cl, ($) => { $('[data-c3-item]').first().attr('data-c3-key', ''); })), /no key/);
    judge('P6 an option twice', PF('G2-771', 1, spoil(cl, ($) => { const o = $('[data-c3-item]').first().find('[data-c3-opt]'); $(o[1]).attr('data-c3-opt', $(o[2]).attr('data-c3-opt')); })), /an option twice/);
    const cp = page('G2-760', 1); clean('C2 G2-760 L1', PF('G2-760', 1, cp));
    judge('P7 a picture not in the library', PF('G2-760', 1, spoil(cp, ($) => { $('[data-c3-pic]').first().attr('data-c3-pic', 'animals/unicornus'); })), /not in the library/);
    judge('P8 a black-and-white picture among colour', PF('G2-760', 1, spoil(cp, ($) => { $('[data-c3-pic]').first().attr('data-c3-pic', 'animals bw/hippopotamus'); })), /colour and black-and-white/);
    judge('P9 a missing value printed', PF('G2-760', 1, spoil(cp, ($) => { $('.t2-read').first().append(' undefined'); })), /missing value/);
    const co = page('G2-763', 1); clean('C3 G2-763 L1 (open)', PF('G2-763', 1, co));
    judge('P10 a record part with a right answer', PF('G2-763', 1, spoil(co, ($) => { $('[data-t2-record]').first().append('<span data-c3-opt="x" data-c3-right="1"></span>'); })), /record part carries a right answer/);
    judge('P11 an open page whose teacher page does not say "no wrong answer"', PF('G2-763', 1, { ...co, extra: co.extra.map((p) => ({ ...p, bodyHtml: p.bodyHtml.replace(/no wrong answer/gi, 'one answer') })) }), /does not say there is no wrong answer/);
    judge('P12 British "tick" on the page', PF('G2-763', 1, spoil(co, ($) => { $('.t2-read').first().append(' Tick the box.'); })), /British "tick"/);
    const cs = page('G3-839', 2); clean('C4 G3-839 L2 (written words)', PF('G3-839', 2, cs));
    judge('P13 a written spelling that breaks the rule', PF('G3-839', 2, spoil(cs, ($) => { const it = $('[data-c3-item^="w"]').first(); it.attr('data-c3-key', it.attr('data-c3-key') + 'x'); })), /is not the gate's answer/);
    const ct = page('G3-829', 1); clean('C5 G3-829 L1 (table)', PF('G3-829', 1, ct));
    judge('P14 a sorting row ticked in the wrong column', PF('G3-829', 1, spoil(ct, ($) => { const it = $('[data-c3-item]').first(); const w = it.find('[data-c3-right="0"]').first(); it.find('[data-c3-right="1"]').attr('data-c3-right', '0'); w.attr('data-c3-right', '1'); it.attr('data-c3-key', w.attr('data-c3-opt')); })), /is not the gate's answer/);
    // the review checks of 2026-12-14 (each against a clean page)
    let fs760 = 0; for (let s = 1; s <= 400 && !fs760; s++) { const b760 = page('G2-760', 3, s); if (/\bof flowers\b/.test(b760.html)) fs760 = s; }
    const cf = page('G2-760', 3, fs760 || 1); clean('C9 G2-760 L3 with the flowers', PF('G2-760', 3, cf));
    judge('P15 bunch in the word box beside the flowers', PF('G2-760', 3, spoil(cf, ($) => { $('[data-c3-zone="box"]').append('<span>bunch</span>'); })), /bunch stands in the word box/);
    const cr = page('G2-762', 2); clean('C10 G2-762 L2', PF('G2-762', 2, cr));
    judge('P16 the formal version of the rewrite printed on the page', PF('G2-762', 2, spoil(cr, ($) => { const m = /letter to the principal: “(.+)”/.exec(norm($('[data-t2-record]').text())); const msg = B2.REGISTER.find((x) => m && x.informal.includes(m[1])); $('[data-dk^="c3-t3-"]').append(`<span>${msg ? msg.formal : ''}</span>`); })), /formal version of the rewrite/);
    judge('P17 a greeting given to rewrite', PF('G2-762', 2, spoil(cr, ($) => { const h = $('[data-t2-record]').filter((i, e) => /letter to the principal: “/.test($(e).text())).first(); h.html(h.html().replace(/principal: “[^”]+”/, 'principal: “Hey, Mrs. Lopez!”')); })), /greeting or a closing/);
    const cg = page('G2-776', 2); clean('C11 G2-776 L2', PF('G2-776', 2, cg));
    judge('P18 a glossary of one word (nothing to find)', PF('G2-776', 2, spoil(cg, ($) => { $('[data-c3-zone="gloss"] [data-c3-opt]').slice(1).remove(); })), /no glossary of three words/);
    // the tells
    const tc =TELL[Object.keys(TELL).find((x) => TELL[x].items.filter((i) => !i.fixed).length >= 200)] || { items: [], pairs: {} };
    clean('C6 the tells of a clean type', tellFaults('T', tc.items, tc.pairs));
    judge('T1 the right option always first', tellFaults('T', tc.items.map((x) => ({ ...x, right: 0, fixed: false })), {}), /sits at place 1 of/);
    judge('T2 the right option never first', tellFaults('T', tc.items.map((x) => ({ ...x, right: x.opts.length - 1, fixed: false })), {}), /sits at place 1 of .* in 0 %/);
    const longItems = Array.from({ length: 120 }, () => ({ opts: ['a short one', 'a much longer right answer here', 'tiny one'], right: 1, fixed: false }));
    judge('T3 the right option always the longest', tellFaults('T', longItems, {}), /is the longest in 100 %/);
    judge('T4 one sorting column nearly always right', tellFaults('T', Array.from({ length: 100 }, () => ({ opts: ['a reason', 'not a reason'], right: 0, fixed: true })), {}), /"a reason" is right in 100 %/);
    judge('T5 copies 1 and 2 alike', tellFaults('T', [], { 1: [{ same: true, keyed: true }, { same: false, keyed: true }] }), /copies 1 and 2 carry the same key pattern/);
    judge('T6 later copies alike', tellFaults('T', [], { 2: [{ same: false, keyed: true }].concat(Array.from({ length: 20 }, (_, i) => ({ same: i < 10, keyed: true }))) }), /later pairs of copies/);
    const sg = (TELL['G2-760'] || tc).sig;
    if (sg) {
      clean('C7 the levels of a clean type', riseFaults('T', sg));
      judge('T7 level 2 the same page as level 1', riseFaults('T', { ...sg, 2: sg[1] }), /level 2 asks no more than level 1/);
      judge('T8 level 3 asks less than level 2', riseFaults('T', { ...sg, 3: { choose: 0, produce: 0, words: 0, own: 0, open: 0, n: 1 } }), /level 3 asks no more than level 2/);
      const ls = TELL['G3-833'] && TELL['G3-833'].sig;
      if (ls) { clean('C8 the content rise of G3-833', riseFaults('G3-833', ls)); judge('T9 a content level whose pages are the level below', riseFaults('G3-833', { ...ls, 3: ls[2] }), /should rise by its content/); }
    }
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-curr-en-t3');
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
        await set('G2-760', 1);
        await RP('R1 a picture shrunk to 20 px', () => { const im = document.querySelector('[data-dk^="c3-t3-"] img'); im.style.width = '20px'; im.style.height = '20px'; im.style.minWidth = '0'; }, /a picture 20 px wide/);
        await RP('R2 the page too tall (a part grown by 200 px)', () => { const c = document.querySelector('[data-dk-box]'); c.style.marginTop = '200px'; }, /stack is \d+ px|exceeds|footer/);
        await set('G2-764', 2);
        await RP('R3 the page too short (only its first part left)', () => { const r = document.querySelector('[data-dk^="c3-t3-"]'); let s = [...r.children].find((c) => c.tagName !== 'STYLE'); while (s && [...s.children].length === 1) s = s.children[0]; [...s.children].slice(1).forEach((c) => c.remove()); }, /stack is \d+ px/);
        await RP('R4 a reading line below its size', () => { document.querySelector('.t2-read').style.fontSize = '11px'; }, /reading line below/);
        await RP('R5 a box run out of its card', () => { const s = document.querySelector('.l2-card [data-dk-box]'); s.style.width = '1200px'; s.style.minWidth = '1200px'; s.style.flexShrink = '0'; }, /out of its card|runs out|overflow|wider|beyond/);
        await RP('R6 a tick box below 22 px', () => { document.querySelector('.c3-opt svg').style.width = '12px'; }, /tick box below 22/);
        await RP('R7 an option twice in one item', () => { const o = document.querySelectorAll('[data-c3-item]')[0].querySelectorAll('[data-c3-opt]'); o[1].dataset.c3Opt = o[0].dataset.c3Opt; }, /an option twice/);
        await set('G2-763', 2);
        await RP('R8 a record part with a right answer', () => { const r = document.querySelector('[data-t2-record]'); r.dataset.c3Right = '1'; }, /record part carries a right answer/);
        await set('G3-833', 3);
        await RP('R9 a bar that does not match its number', () => { const b = document.querySelector('[data-t3-bar]'); b.style.width = '20px'; }, /bar does not match/);
        await set('G3-821', 3);
        await RP('R10 a writing row too low for a child', () => { const r = document.querySelector('[data-dk-writerow]'); r.style.height = '20px'; r.style.overflow = 'hidden'; }, /writing row \d+ px tall/);
        await set('G2-765', 1);
        await RP('R11 an item inside the fold strip', () => { document.querySelector('[data-t3-fold]').insertAdjacentHTML('beforeend', '<span data-c3-item="x" data-c3-key="y"></span>'); }, /item inside the fold strip/);
      }
    } finally { await browser.close(); try { fs.rmSync(OUTD, { recursive: true, force: true }); } catch (e) {} }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  if (!NO_POISON) console.log(`poisons: ${killed} of ${poisons} killed`);
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 40))) console.log('  x ' + String(x).slice(0, 400));
  process.exit(fails.length ? 1 : 0);
})();

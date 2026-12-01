/**
 * sv-a.js — the bank of Batch SV-A (Daily Teaching System Stage F-3, 2026-11-29): the Swedish letter, sound, hjärteord
 * and first-reading pages of förskoleklass and årskurs 1 (types K-729 … K-734, G1-710 … G1-730).
 *
 * GIT-IGNORED (data/): commit with `git add -f`.
 *
 * PICS: the Swedish word a six-year-old says for each library picture (theme/noun of a COLOUR theme). Every picture
 * was opened on the builder's contact sheets at print size; the pictures a child names otherwise were left out:
 *   anka / ankunge (every library duck is a yellow duckling: "kyckling"), oxe (a calf: "ko"), orangutang ("apa"),
 *   olja, ostron, orkidé, oval (a flat shape), elefant (its first sound is a short e, said as ä in much of Sweden),
 *   eldfluga (a wasp), ugn and spis (the library oven is a whole stove), utter, åra (a kayak paddle: "paddel"),
 *   åskväder ("blixt"), ren (a spotted fawn: "rådjur"), trana (a gull), nät (a hand net: "håv"), mugg ("kopp"),
 *   mun ("läppar"), mygga, boll (a football: "fotboll"), björn (a teddy: "nalle"), gås (a white goose: "anka"),
 *   påse ("kasse"), is (a hole in the ice), sy (a sewing machine), bo (two chicks in a nest), kub, kon, cirkel (shapes),
 *   salt (prints the word SALT), örn ("fågel"), öronvärmare ("hörlurar").
 * The Swedish teacher's review (2026-11-29) refused as well: ris (a paper carton: "mjöl"), tå (the foot drawing with an
 *   arrow: "fot"), docka (a girl with pigtails: "flicka"), näsa (a lone cone), potatis ("bulle"), byrå ("låda"), domino
 *   ("tärningar"), slang ("rep"), stövlar (fur-lined: "kängor"), the Christmas jumper (tröja is now the plain winter
 *   sweater), xylofon (its x says s), vas (an urn: "kruka"), kanin ("hare"), taxi (a yellow car: "bil").
 * RESTRICTED (a child may name them otherwise, so never where the child names them): bi ("humla": blending only),
 *   hund (a puppy, "valp": blending and text questions only), lama ("alpacka": never in a hunt or a sort), lykta
 *   ("lampa": only in the l hunt, where both say l), får ("lamm": only beside a sentence that names it).
 * A picture word may hold letters the page does not teach: it is SAID, never read, unless it stands in a READ list.
 */
'use strict';

/** word → library picture (colour themes only) */
const PICS = {
  // s, o, l, a
  sol: 'weather/sun', säl: 'ocean life/seal', sax: 'classroom/scissors', sko: 'clothing/shoe', soffa: 'furniture/couch',
  snigel: 'forest creatures/snail', svan: 'animals/swan', säng: 'around the house/bed', ost: 'At the Supermarket/cheese',
  lampa: 'around the house/lamp', lejon: 'zoo animals/lion', lök: 'At the Supermarket/onion', lim: 'classroom/glue',
  larv: 'insects and bugs/caterpillar', löv: 'miscellaneous/leaf', lås: 'around the house/lock', lykta: 'camping/lantern',
  lama: 'farm animals/llama', apa: 'zoo animals/monkey', apelsin: 'fruits/orange', ananas: 'fruits/pineapple',
  ambulans: 'vehicles/ambulance', astronaut: 'space/astronaut',
  // r, i, m
  ros: 'flowers/rose', räv: 'animals/fox', raket: 'vehicles/rocket', robot: 'toys/robot', räka: 'ocean life/shrimp',
  ring: 'accessories/ring', rädisa: 'vegetables/radish', ram: 'around the house/picture_frame', broccoli: 'vegetables/broccoli',
  igelkott: 'forest creatures/hedgehog', isbjörn: 'zoo animals/polar_bear', istapp: 'winter/icicle', igloo: 'winter/igloo',
  mus: 'forest creatures/mouse', mössa: 'accessories/beanie', morot: 'vegetables/carrot', majs: 'vegetables/corn',
  måne: 'shapes/moon', myra: 'forest creatures/ant',
  // n, e, t
  nyckel: 'around the house/key', nalle: 'toys/teddy_bear', noshörning: 'zoo animals/rhinoceros', nyckelpiga: 'forest creatures/ladybug',
  ekorre: 'forest creatures/squirrel', ekollon: 'miscellaneous/acorn', sten: 'camping/rock', ben: 'body parts/leg', get: 'farm animals/goat',
  tåg: 'vehicles/train', tält: 'camping/tent', tand: 'body parts/tooth', tomat: 'vegetables/tomato', tiger: 'zoo animals/tiger',
  tårta: 'At the Supermarket/cake', tröja: 'winter/sweater', tulpan: 'flowers/tulip', traktor: 'vehicles/tractor', trumma: 'music/drum',
  stol: 'classroom/chair',
  // u, f, å
  uggla: 'forest creatures/owl', ubåt: 'vehicles/submarine', duva: 'birds 2/pigeon', hus: 'miscellaneous/house', buss: 'vehicles/bus', hund: 'pets/dog',
  gurka: 'vegetables/cucumber', pumpa: 'vegetables/pumpkin',
  fisk: 'pets/fish', fot: 'body parts/foot', fjäril: 'summer/butterfly', får: 'farm animals/sheep', flygplan: 'toys/airplane',
  fönster: 'around the house/window', fyr: 'beach/lighthouse', flamingo: 'birds 2/flamingo',
  åsna: 'farm animals/donkey', båt: 'vehicles/boat',
  // k, ä, v
  ko: 'farm animals/cow', katt: 'pets/cat', kaka: 'bakery/cookie', kopp: 'kitchen tools/cup',
  kotte: 'camping/pinecone', kniv: 'kitchen tools/knife', kvast: 'around the house/broom', krona: 'accessories/crown', korv: 'breakfast/sausage',
  äpple: 'fruits/apple', älg: 'zoo animals/moose', ägg: 'At the Supermarket/egg', ängel: 'christmas/angel', ärtor: 'At the Supermarket/peas',
  val: 'animals/whale', vante: 'clothing/mitten', våffla: 'bakery/waffle',
  vattenmelon: 'fruits/watermelon', våg: 'beach/wave', väst: 'clothing/vest',
  // h, j, d
  häst: 'farm animals/horse', hatt: 'accessories/hat', hand: 'body parts/hand', haj: 'ocean life/shark', hammare: 'tools/hammer',
  hink: 'toys/bucket', höna: 'farm animals/hen',
  jacka: 'clothing/jacket', jordgubbe: 'fruits/strawberry', julkula: 'christmas/ornament', jordglob: 'classroom/globe',
  dörr: 'around the house/door', delfin: 'ocean life/dolphin', drake: 'toys/kite', druvor: 'At the Supermarket/grapes',
  // g, y, p
  gris: 'farm animals/pig', groda: 'forest creatures/frog', gaffel: 'kitchen tools/fork', gunga: 'toys/swing', glas: 'kitchen tools/glass',
  gräs: 'spring/grass', cykel: 'toys/bicycle', byxor: 'clothing/trousers', sylt: 'breakfast/jam',
  päron: 'fruits/pear', penna: 'classroom/pencil', panda: 'zoo animals/panda', paraply: 'weather/umbrella', piano: 'music/piano',
  pingvin: 'animals/penguin',
  // b, ö
  banan: 'fruits/banana', bil: 'vehicles/car', bok: 'classroom/book', bi: 'farm animals/bee', blomma: 'spring/flower', bord: 'classroom/table',
  öra: 'body parts/ear', öga: 'body parts/eye', ö: 'beach/island', ödla: 'forest creatures/lizard',
  // c, x, z
  citron: 'fruits/lemon', zebra: 'zoo animals/zebra',
  // the vowel-length page
  glass: 'desserts and sweets/ice_cream', mössan: null,
};
delete PICS.mössan;

/**
 * The hunts: for each letter the pictures whose word BEGINS with its sound (mode 'initial') or, for a vowel the library
 * has fewer than three clear initial pictures of, the pictures whose word HAS the sound (mode 'hear': the child rings
 * every picture where it hears the vowel; the hits are words where the letter says its own sound, never o read as å).
 * `near`: letters a foil may not contain beside this letter (a sound or a shape a child mixes up with it).
 * `reserve` (live fix round 8, 2026-12-01): words drawn only when the refusals leave the pool short of a page's hits — REVIEW-10
 *   refused the ship-like boat («båt»); våg (a wave) and ben (a leg) were read and passed in the letter role (REVIEW-10).
 */
const HUNT = {
  s: { mode: 'initial', pool: ['säl', 'sax', 'soffa', 'snigel', 'svan', 'säng'], near: ['s', 'z', 'c', 'x'] },
  o: { mode: 'hear', pool: ['ost', 'sol', 'ko', 'ros', 'sko', 'bok', 'fot', 'stol'], near: ['o', 'u', 'å', 'ö'] },
  l: { mode: 'initial', pool: ['lampa', 'lejon', 'lök', 'lim', 'larv', 'löv', 'lås', 'lykta'], near: ['l'] },
  a: { mode: 'initial', pool: ['apa', 'apelsin', 'ananas', 'ambulans', 'astronaut'], near: ['a', 'å', 'ä'] },
  r: { mode: 'initial', pool: ['ros', 'räv', 'raket', 'robot', 'räka', 'ring', 'rädisa'], near: ['r'] },
  i: { mode: 'initial', pool: ['igelkott', 'isbjörn', 'istapp', 'igloo'], near: ['i', 'y', 'e'] },
  m: { mode: 'initial', pool: ['mus', 'mössa', 'morot', 'majs', 'måne', 'myra'], near: ['m', 'n'] },
  n: { mode: 'initial', pool: ['nyckel', 'nalle', 'noshörning', 'nyckelpiga'], near: ['n', 'm'] },
  e: { mode: 'hear', pool: ['ekorre', 'ekollon', 'sten', 'ben', 'get'], near: ['e', 'ä', 'i'] },
  t: { mode: 'initial', pool: ['tåg', 'tält', 'tand', 'tomat', 'tiger', 'tårta', 'tröja', 'tulpan', 'traktor', 'trumma'], near: ['t', 'd'] },
  u: { mode: 'hear', pool: ['uggla', 'ubåt', 'mus', 'hus', 'buss', 'duva', 'gurka', 'pumpa'], near: ['u', 'o', 'y', 'å', 'ö'] },
  f: { mode: 'initial', pool: ['fisk', 'fot', 'fjäril', 'flygplan', 'fönster', 'fyr', 'flamingo'], near: ['f', 'v'] },
  å: { mode: 'hear', pool: ['åsna', 'båt', 'tåg', 'lås', 'tårta', 'måne'], reserve: ['våg'], near: ['å', 'o', 'a'] },
  k: { mode: 'initial', pool: ['ko', 'katt', 'kaka', 'kopp', 'kotte', 'kvast', 'krona', 'korv'], near: ['k', 'g', 'c'] },
  ä: { mode: 'initial', pool: ['äpple', 'älg', 'ägg', 'ängel', 'ärtor'], near: ['ä', 'e', 'a'] },
  v: { mode: 'initial', pool: ['val', 'vante', 'väst', 'våffla', 'vattenmelon', 'våg'], near: ['v', 'f', 'w'] },
  h: { mode: 'initial', pool: ['hus', 'häst', 'hatt', 'hand', 'haj', 'hammare', 'hink', 'höna'], near: ['h'] },
  j: { mode: 'initial', pool: ['jacka', 'jordgubbe', 'julkula', 'jordglob'], near: ['j', 'g'] },
  d: { mode: 'initial', pool: ['dörr', 'delfin', 'drake', 'druvor', 'duva'], near: ['d', 'b', 'p', 't'] },
  g: { mode: 'initial', pool: ['gurka', 'gris', 'groda', 'gaffel', 'gunga', 'glas', 'gräs'], near: ['g', 'k', 'j'] },
  y: { mode: 'hear', pool: ['fyr', 'cykel', 'nyckel', 'flygplan', 'nyckelpiga', 'myra'], near: ['y', 'i', 'u', 'ö'] },
  p: { mode: 'initial', pool: ['päron', 'pumpa', 'penna', 'panda', 'paraply', 'piano', 'pingvin'], near: ['p', 'b', 'd'] },
  b: { mode: 'initial', pool: ['banan', 'bil', 'buss', 'båt', 'bok', 'blomma', 'bord'], reserve: ['ben'], near: ['b', 'd', 'p'] },
  ö: { mode: 'initial', pool: ['öra', 'öga', 'ö', 'ödla'], near: ['ö', 'o', 'u', 'y'] },
};
/** the foils a hunt may draw (every one a clear picture; a hunt drops those that hold a letter of the page or its near letters) */
const FOILS = ['bil', 'buss', 'båt', 'bok', 'banan', 'blomma', 'bord', 'katt', 'kopp', 'ko', 'kotte', 'kvast', 'krona',
  'kaka', 'hus', 'häst', 'hatt', 'hand', 'haj', 'hammare', 'hink', 'tåg', 'tält', 'tand', 'tomat', 'tiger', 'tulpan', 'trumma',
  'fisk', 'fot', 'fjäril', 'flygplan', 'fönster', 'gurka', 'gris', 'groda', 'gaffel', 'gunga', 'glas', 'päron', 'pumpa', 'penna',
  'panda', 'paraply', 'piano', 'val', 'vante', 'våffla', 'våg', 'dörr', 'delfin', 'drake', 'druvor',
  'jacka', 'jordgubbe', 'julkula', 'mus', 'mössa', 'morot', 'majs', 'måne', 'myra', 'nyckel', 'räv', 'ros', 'raket', 'robot',
  'igelkott', 'uggla', 'äpple', 'ägg', 'öra', 'öga', 'apa', 'ananas', 'lampa', 'lejon', 'lök', 'lim', 'lås', 'sol', 'säl', 'sax',
  'sko', 'soffa', 'säng', 'ost', 'cykel', 'citron', 'zebra'];

/**
 * Where the sound is heard (the position task: först, i mitten, sist). Each word holds the letter's sound ONCE; the gate
 * re-derives the place from its own cut of the word into sounds. o: only words where o says o (never o read as å).
 */
const POSITION = {
  s: ['säl', 'soffa', 'svan', 'säng', 'snigel', 'glas', 'hus', 'mus', 'ros', 'ost', 'häst', 'fisk', 'kvast'],
  o: ['ost', 'sol', 'ros', 'bok', 'fot', 'stol', 'tomat', 'ko', 'sko'],
  l: ['lampa', 'lejon', 'lök', 'lim', 'larv', 'löv', 'lås', 'lykta', 'glas', 'blomma', 'sol', 'säl', 'bil', 'val'],
  a: ['apelsin', 'katt', 'hatt', 'haj', 'glas', 'hand', 'tand', 'majs', 'sax', 'gurka', 'myra', 'mössa', 'groda', 'pumpa', 'tårta'],
  r: ['ros', 'räv', 'raket', 'robot', 'räka', 'ring', 'rädisa', 'gris', 'groda', 'krona', 'tårta', 'trumma', 'fjäril', 'fyr', 'tiger', 'dörr'],
  i: ['igelkott', 'isbjörn', 'istapp', 'igloo', 'bil', 'gris', 'fisk', 'kniv', 'tiger', 'lim', 'broccoli'],
  m: ['mus', 'mössa', 'morot', 'majs', 'måne', 'myra', 'lampa', 'tomat', 'pumpa', 'trumma', 'blomma', 'lim'],
};

/** pictures a child may name otherwise: used only where the page names them in print (a sentence), never where the child names them (hunts, blending, sorts) — the sheep is drawn as a lamb */
const UNSURE = ['får', 'bi', 'hund', 'lama', 'lykta'];

/** names (read on the pages, never pictured: a name is no picture) */
const NAMES = ['Ola', 'Mia', 'Lisa', 'Nils', 'Vera', 'Tim', 'Sara', 'Rami', 'Ali', 'Elin', 'Omar', 'Lina', 'Nora', 'Moa', 'Sam', 'Tea', 'Ella'];

/** the letter pages (bokstavsblad): which letters, the scope stage, the reading and building lists, the sorts */
const SHEETS = {
  'K-730': { stage: 1, letters: ['s', 'o'], grade: 'F' },
  'K-731': { stage: 1, letters: ['l', 'a'], grade: 'F', syll: ['la', 'lo', 'sa', 'so', 'al', 'os'] },
  'K-733': { stage: 2, letters: ['r', 'i', 'm'], grade: 'F', read3: ['ros', 'lim', 'sol', 'lama', 'ram'] },
  'G1-710': { stage: 1, letters: ['s', 'o', 'l', 'a'], grade: '1', drawRead: ['sol', 'sal', 'Ola', 'sola'], dict: ['Ola', 'sol', 'sola', 'sal'] },
  'G1-711': { stage: 2, letters: ['r', 'i', 'm'], grade: '1', build: ['ros', 'lim', 'ram', 'lama', 'sol'], change: [['ris', 'ros'], ['sol', 'sal'], ['mor', 'mos'], ['mos', 'mor'], ['ram', 'rim'], ['lim', 'rim'], ['mos', 'ros'], ['sil', 'sal']] },
  'G1-714': { stage: 3, letters: ['n', 'e', 't'], grade: '1', read: ['sten', 'stol', 'tomat', 'ost'] },
  'G1-716': { stage: 4, letters: ['u', 'f', 'å'], grade: '1', sort: { opts: ['u', 'o', 'å'], u: ['mus', 'hus', 'duva'], o: ['sol', 'ros', 'bok', 'fot', 'stol', 'ko'], å: ['båt', 'tåg', 'åsna', 'lås', 'måne'] }, build: ['fot', 'mus', 'lås', 'åsna', 'ros', 'ost', 'sol', 'sten', 'stol', 'tomat'], buildMust: ['fot'] },
  'G1-719': { stage: 5, letters: ['k', 'ä', 'v'], grade: '1', read: ['ko', 'val', 'räv', 'säl', 'kvast', 'kaka', 'krona'], sort: { opts: ['e', 'ä'], e: ['sten', 'ben', 'get'], ä: ['räv', 'säl', 'päron', 'ärtor'] } },
  'G1-720': { stage: 6, letters: ['h', 'j', 'd'], grade: '1', build: ['hus', 'hand', 'tand', 'druvor', 'duva', 'räv', 'säl', 'val', 'mus', 'kaka', 'ros', 'sol'], buildPick: [['hus', 'hand'], ['duva', 'druvor']], change: [['hus', 'mus'], ['mus', 'hus'], ['hand', 'tand'], ['tand', 'hand'], ['sand', 'hand'], ['dal', 'val']] },
  'G1-724': { stage: 7, letters: ['g', 'y', 'p'], grade: '1', sort: { opts: ['i', 'y'], i: ['bil', 'gris', 'fisk', 'tiger'], y: ['fyr', 'myra', 'cykel', 'nyckel', 'flygplan', 'byxor', 'sylt'] }, build: ['gris', 'fyr', 'apa', 'panda', 'groda', 'piano', 'pumpa'] },
  'G1-725': { stage: 8, letters: ['b', 'ö'], grade: '1', build: ['bil', 'båt', 'ben', 'lök', 'öra', 'bok', 'öga', 'ödla', 'banan'], sort: { opts: ['o', 'ö'], o: ['sol', 'ros', 'bok', 'fot', 'stol', 'ko', 'ost'], ö: ['lök', 'löv', 'höna', 'mössa'] } },
  'G1-727': { stage: 9, letters: ['c', 'x', 'z', 'w', 'q'], grade: '1' },
};
/** the rare letters (G1-727): a picture or a sign for each, and words with c, x and z to ring the letter that says s or ks */
const RARE = {
  c: { pics: ['cykel', 'citron'] },
  x: { pics: ['sax'] },
  z: { pics: ['zebra'] },
  w: { sign: ['Wilma', 'William', 'Wille', 'Edwin'] },
  q: { sign: ['Lindqvist', 'Almqvist', 'Sandqvist', 'Bergqvist'] },
  ring: [['citron', 'c', 's'], ['cykla', 'c', 's'], ['cirkus', 'c', 's'], ['zebra', 'z', 's'], ['sax', 'x', 'ks'], ['taxi', 'x', 'ks'], ['lax', 'x', 'ks'], ['sex', 'x', 'ks'], ['Max', 'x', 'ks'], ['Felix', 'x', 'ks']],
};

/** oral blending (K-729): the words the teacher says sound by sound, each with its sounds; levels 1 (2 sounds) to 3 */
const ORAL = {
  two: [['ko', 'k o'], ['bi', 'b i'], ['ägg', 'ä g']],
  three: [['sol', 's o l'], ['bil', 'b i l'], ['hus', 'h u s'], ['mus', 'm u s'], ['ros', 'r o s'], ['fot', 'f o t'], ['bok', 'b o k'],
    ['lök', 'l ö k'], ['båt', 'b å t'], ['säl', 's ä l'], ['val', 'v a l'], ['räv', 'r ä v'], ['katt', 'k a t'], ['hatt', 'h a t'],
    ['haj', 'h a j'], ['tåg', 't å g'], ['ost', 'o s t'], ['öra', 'ö r a'], ['öga', 'ö g a'], ['apa', 'a p a']],
  four: [['fisk', 'f i s k'], ['hand', 'h a n d'], ['tand', 't a n d'], ['hund', 'h u n d'], ['tält', 't ä l t'], ['sax', 's a k s'],
    ['gris', 'g r i s'], ['glas', 'g l a s'], ['häst', 'h ä s t'], ['korv', 'k o r v'], ['stol', 's t o l'], ['sten', 's t e n'],
    ['lama', 'l a m a'], ['kaka', 'k a k a'], ['soffa', 's o f a'], ['mössa', 'm ö s a'], ['lampa', 'l a m p a']],
};

/** K-732 Ljuda ihop sol, sal och Ola; G1-713 the reading mat (stages 1-2) */
const BLEND = {
  syll: ['so', 'sa', 'lo', 'la', 'os', 'as', 'ol', 'al'],
  three: ['sol', 'sal', 'Ola'],
  four: ['sol', 'sal', 'Ola', 'sola'],
};
const MAT = {
  three: ['sol', 'sal', 'ris', 'ros', 'mor', 'lim', 'sil', 'ram', 'Mia', 'Ola', 'mos', 'rim', 'Ali'],
  four: ['lama', 'rosa', 'Lisa', 'sola', 'lila', 'mosa', 'Mira', 'Rami'],
  // level 3 only: the long words with unstressed vowels
  long: ['Maria', 'salami'],
  match3: ['sol', 'ros', 'lim', 'ram'],
  match4: ['lama'],
  sentences: ['Det är ris.', 'Ola solar.', 'Ola ror.', 'Det är rosor.', 'Jag och Mia ror.', 'Mor och Ola ror.', 'Det är lim.', 'Mia ror.', 'Det är Ali och Mia.', 'Jag är Lisa.'],
};

/** K-734 / G1-711 build words with the letters s o l a r i m */
const BUILD2 = {
  words: ['ros', 'lim', 'ram', 'lama', 'sol'],
  tiles: ['s', 'o', 'l', 'a', 'a', 'r', 'i', 'm'],
};

/** G1-715 two consonants at the start */
const CLUSTER = {
  // the picture word, its first two letters, and whether the word can be written at stage 3 (to write it whole)
  pics: [['sten', 'st'], ['stol', 'st'], ['stege', 'st'], ['staket', 'st'], ['tröja', 'tr'], ['trumma', 'tr'], ['traktor', 'tr'],
    ['snigel', 'sn'], ['snögubbe', 'sn'], ['snäcka', 'sn'], ['slips', 'sl']],
  options: ['st', 'tr', 'sn', 'sm', 'sl'],
  dict: ['tre', 'trasa', 'tron', 'trana', 'smal', 'sten', 'stol', 'snor', 'slem', 'slita'],
};
Object.assign(PICS, { stege: 'tools/ladder', staket: 'around the house/fence', snögubbe: 'winter/snowman',
  snäcka: 'beach/seashell', slips: 'clothing/tie' });

/** G1-723 dictation (stage 6): the teacher's words; every word is ljudningsbar at stage 6 (the gate re-checks it) */
const DICT6 = {
  three: ['hus', 'val', 'duk', 'sol', 'mus', 'fot', 'räv', 'säl', 'ros', 'lim', 'får', 'vas', 'mor', 'kul', 'sur', 'fin'],
  four: ['hand', 'sand', 'hund', 'tand', 'fisk', 'stol', 'sten', 'kaka', 'mjuk', 'land', 'vind', 'stor'],
  five: ['kvast', 'stark'],
  sentences: ['Ola har fiskar.', 'Vi har kul.', 'Det är sol.', 'Mia har tre kakor.', 'Ola ser rävar.'],
};

/**
 * The hjärteord pages: each word in its sound boxes (the letters as they stand in the boxes) and the boxes with a heart
 * over them (the part learned by heart), with the teacher's note on why (scope.sv.js and the line's designer).
 */
const HEART_WORDS = {
  och: { boxes: ['o', 'c', 'h'], hearts: [0, 1, 2], why: 'hela ordet – vi säger å (ibland ock)' },
  jag: { boxes: ['j', 'a', 'g'], hearts: [2], why: 'g hörs inte' },
  // 2026-11-30 (native review): a word with no heart reads as soundable; är, på and och are learned whole — hearts over
  // every letter, as on och — and till takes its heart over the double l
  'är': { boxes: ['ä', 'r'], hearts: [0, 1], why: 'hela ordet – vi säger ä, r hörs sällan, och ä är inte infört än' },
  det: { boxes: ['d', 'e', 't'], hearts: [2], why: 't hörs inte' },
  de: { boxes: ['d', 'e'], hearts: [1], why: 'uttalas dom' },
  som: { boxes: ['s', 'o', 'm'], hearts: [1], why: 'o låter som å' },
  'på': { boxes: ['p', 'å'], hearts: [0, 1], why: 'hela ordet – p är inte infört än' },
  till: { boxes: ['t', 'i', 'll'], hearts: [2], why: 'två l (dubbelteckning)' },
  med: { boxes: ['m', 'e', 'd'], hearts: [2], why: 'd hörs ofta inte' },
  vad: { boxes: ['v', 'a', 'd'], hearts: [2], why: 'd hörs ofta inte' },
  hon: { boxes: ['h', 'o', 'n'], hearts: [1], why: 'o är kort, som i ost, fast det bara står ett n efter' },
  mig: { boxes: ['m', 'i', 'g'], hearts: [1, 2], why: 'uttalas mej (ig låter som ej)' },
  dig: { boxes: ['d', 'i', 'g'], hearts: [1, 2], why: 'uttalas dej (ig låter som ej)' },
  kom: { boxes: ['k', 'o', 'm'], hearts: [1], why: 'o låter som å' },
  hade: { boxes: ['h', 'a', 'd', 'e'], hearts: [1], why: 'a är kort' },
  dem: { boxes: ['d', 'e', 'm'], hearts: [1], why: 'uttalas dom (e låter som å)' },
  mycket: { boxes: ['m', 'y', 'ck', 'e', 't'], hearts: [4], why: 'sista t hörs oftast inte (ck är inte infört än)' },
  'också': { boxes: ['o', 'ck', 's', 'å'], hearts: [0], why: 'o låter som å (ck är inte infört än)' },
  'någon': { boxes: ['n', 'å', 'g', 'o', 'n'], hearts: [2, 3], why: 'vi säger oftast nån – o låter som å, och i nån hörs inte g' },
};
/** the four hjärteord sets: the words, the scope stage of the page, the sentences (with the heart words they hold) */
const HEART_SETS = {
  'G1-712': {
    stage: 2, words: ['och', 'jag', 'är', 'det'],
    // decodable foils for the colour grid: stage-2 words that look like heart words or are read beside them
    foils: ['sol', 'ris', 'ros', 'mor', 'lim', 'sil', 'ram', 'mos', 'Mia', 'Ola', 'sal', 'rim'],
    sentences: ['Det är ris.', 'Jag och Mia ror.', 'Det är Ola och jag.', 'Jag är Lisa.', 'Det är sol.', 'Mia och Ola ror.', 'Det är rosor.', 'Mor och jag ror.', 'Jag ror.', 'Det är Mia och mor.'],
  },
  'G1-717': {
    stage: 4, words: ['de', 'som', 'på', 'till'],
    // one sentence per word for level 1 (the word in it), and the gap sentences of level 2: exactly one of the four fits
    l1: { de: 'De är ute.', som: 'Det är Nils som ror.', 'på': 'Ola står på stenen.', till: 'Lisa tar rosen till mor.' },
    gaps: [
      { s: '__ är ute.', a: 'De', pic: null },
      { s: 'Ola står __ stenen.', a: 'på', pic: 'sten' },
      { s: 'Rosen är __ mor.', a: 'till', pic: 'ros' },
      { s: 'Det är Ola __ ror.', a: 'som', pic: null },
      { s: 'Mia står __ stolen.', a: 'på', pic: 'stol' },
      { s: '__ ror ut.', a: 'De', pic: null },
      { s: 'Det är mor __ står.', a: 'som', pic: null },
    ],
  },
  'G1-721': {
    stage: 6, words: ['med', 'vad', 'hon', 'mig', 'dig'],
    gaps: [
      { s: '__ heter du?', a: 'Vad' },
      { s: 'Nils är __ .', a: 'med' },
      { s: 'Ser du __ ? Här är jag!', a: 'mig' },
      { s: 'Vilar du __ på stolen?', a: 'dig' },
      { s: '__ har hästar.', a: 'Hon' },
      { s: 'Ola tar __ ost.', a: 'med' },
      { s: '__ är det?', a: 'Vad' },
      { s: '__ heter Lisa.', a: 'Hon' },
      { s: 'Jag ser __ , Ola!', a: 'dig' },
      { s: 'Jag vilar __ på stolen.', a: 'mig', pic: 'stol' },
    ],
  },
  'G1-728': {
    stage: 9, words: ['kom', 'hade', 'dem', 'mycket', 'också', 'någon'],
    sentences: { kom: ['Kom och se!', 'Kom till mig!'], hade: ['Vi hade kul.', 'Mia hade röda byxor.'], dem: ['Jag ser dem.', 'Där är skorna. Jag tar dem.'], mycket: ['Det är mycket snö.', 'Det är mycket vind.'], 'också': ['Jag är också här.', 'Pia läser också.'], 'någon': ['Är det någon där?', 'Någon är ute.'] },
  },
};

/** G1-718 sentences with a capital letter and a full stop (stage 4): each names ONE thing, the picture of its line */
const SENT4 = [
  { s: 'Lisa tar rosen.', pic: 'ros' }, { s: 'Rosen är till mor.', pic: 'ros' }, { s: 'Ola står på stenen.', pic: 'sten' }, { s: 'Stenen är stor.', pic: 'sten' },
  { s: 'Mia ser musen.', pic: 'mus' }, { s: 'Musen är liten.', pic: 'mus' }, { s: 'Rami tar osten.', pic: 'ost' }, { s: 'Nils står på stolen.', pic: 'stol' },
  { s: 'Lisa ser solen.', pic: 'sol' }, { s: 'Solen är stor.', pic: 'sol' }, { s: 'Mor tar tomaten.', pic: 'tomat' }, { s: 'Tomaten är fin.', pic: 'tomat' },
  { s: 'Ola ser laman.', pic: 'lama' }, { s: 'Nils ser fåret.', pic: 'får' }, { s: 'De ser fåret.', pic: 'får' },
];

/** G1-722 the fluency texts (stage 6): the sentences with their läsbågar ("|"), the picture questions, the open question */
const TEXTS6 = [
  {
    id: 'vera', lines: ['Vera har | hästen Raja.', 'Raja står | vid huset.', 'Vera rider | på Raja.', 'De rider | till ån.', 'Vid ån | ser de | fiskar.', 'Vad kul | det är!'],
    q: [{ q: 'Vad är Raja?', right: 'häst', wrong: ['hund', 'ko'] }, { q: 'Var står Raja?', right: 'hus', wrong: ['tält', 'båt'] }],
    // the question about the later sentences (levels 2 and 3)
    late: { q: 'Vad ser de vid ån?', right: 'fisk', wrong: ['katt', 'mus'] },
    open: { q: 'Vilka rider till ån?', a: 'Vera och Raja rider till ån.' },
  },
  {
    id: 'doris', lines: ['Mia har | hunden Doris.', 'Mia och Doris | är ute | med draken.', 'Draken | är stor.', 'Det är sol | ute.', 'Doris tar | draken!', 'Mia får | draken | av Doris.'],
    q: [{ q: 'Vad är Doris?', right: 'hund', wrong: ['katt', 'häst'] }, { q: 'Vad är de ute med?', right: 'drake', wrong: ['båt', 'cykel'] }],
    late: { q: 'Vad tar Doris?', right: 'drake', wrong: ['båt', 'cykel'] },
    open: { q: 'Hur är draken?', a: 'Draken är stor.' },
  },
];

/** G1-726 b, d and p (stage 8) */
const BDP = {
  gap: { b: ['bil', 'båt', 'bok', 'ben', 'banan', 'bord'], d: ['delfin', 'drake', 'druvor', 'duva'], p: ['päron', 'pumpa', 'panda', 'piano'] },
  sort: { b: ['bra', 'bär', 'bo', 'bil', 'bok', 'ben'], d: ['dra', 'du', 'då', 'dal', 'dag', 'där'], p: ['pil', 'pris', 'par', 'pip', 'puma', 'pumpa'] },
  pairs: { bd: [['bra', 'dra'], ['bär', 'där']], bdp: [['bil', 'pil'], ['bar', 'par'], ['bär', 'där'], ['bra', 'dra']] },
  // the dictation: three b, three d and two p words a page
  // (live fix round 6, REVIEW-6: «dop» is rare in a child's speech and heard as «dopp»; «bad» holds b and d in one word,
  // written by sound — in «dop»'s place, so a page that drew neither keeps its draw)
  dict: { b: ['bil', 'båt', 'bok', 'ben', 'bra'], d: ['dal', 'dra', 'du', 'bad'], p: ['pil', 'pris', 'par'] },
};

/** G1-729 long or short vowel (stage 10, heard): the pictures whose stressed vowel is long, and those where it is short */
const LENGTH = {
  long: ['sol', 'hus', 'bil', 'glas', 'ko', 'fot', 'mus', 'ros', 'båt', 'bok', 'val', 'lök', 'säl', 'räv', 'tåg', 'ben', 'lim', 'gris'],
  short: ['katt', 'glass', 'buss', 'hatt', 'mössa', 'kopp', 'fisk', 'häst', 'tand', 'sax', 'hand', 'tält', 'ägg', 'kotte', 'korv'],
  clear: { long: ['sol', 'hus', 'bil', 'glas', 'ko', 'båt', 'ros', 'fot'], short: ['katt', 'glass', 'buss', 'hatt', 'kopp', 'mössa'] },
};

/** G1-730 run-together sentences (stage 9): the sentence and its picture */
const SPACES = {
  three: [{ s: 'Musen är grå.', pic: 'mus' }, { s: 'Bilen är grön.', pic: 'bil' }, { s: 'Solen är gul.', pic: 'sol' }, { s: 'Båten är stor.', pic: 'båt' },
    { s: 'Grisen är rosa.', pic: 'gris' }, { s: 'Fisken har fenor.', pic: 'fisk' }, { s: 'Apan äter banan.', pic: 'apa' }, { s: 'Kon äter hö.', pic: 'ko' }, { s: 'Rosen är röd.', pic: 'ros' }],
  five: [{ s: 'Musen äter ost på bordet.', pic: 'mus' }, { s: 'Grisen är ute i leran.', pic: 'gris' }, { s: 'Ola åker bil till mor.', pic: 'bil' },
    { s: 'Båten är ute på ån.', pic: 'båt' }, { s: 'Kon står ute på fältet.', pic: 'ko' }, { s: 'Ola ser fisken i ån.', pic: 'fisk' }, { s: 'Solen är gul och varm.', pic: 'sol' }],
};

module.exports = { UNSURE, PICS, HUNT, FOILS, POSITION, NAMES, SHEETS, RARE, ORAL, BLEND, MAT, BUILD2, CLUSTER, DICT6, HEART_WORDS, HEART_SETS, SENT4, TEXTS6, BDP, LENGTH, SPACES };

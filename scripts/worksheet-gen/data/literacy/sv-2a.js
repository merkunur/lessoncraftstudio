/**
 * sv-2a.js — the bank of Batch SV-2a (Daily Teaching System Stage F-3, 2026-12-08): the Swedish årskurs-2 pages
 * G2-703 … G2-724 (long and short vowels and dubbelteckning, ng / sj / tj / j, word classes, word knowledge and the
 * reading strategies). The stories and texts are in sv-2a-texts.js.
 *
 * GIT-IGNORED (data/): commit with `git add -f`.
 *
 * Every word a CHILD reads is within the reading scope (scripts/readers/scope.sv.js) of the stage its lesson reaches
 * (STAGE): the autumn units (vowel length and dubbelteckning, läsfixarna, word classes) read up to stage 11 — no ng, sj,
 * tj or j-ljud spelled g / gj / hj / dj / lj, no soft k, g or sk; the spring units read up to stage 15. Texts the TEACHER
 * reads (dictation, answers) print on the teacher's page.
 *
 * Vowel length is the length a Swede in a standard school accent HEARS: no word whose length differs between common
 * accents, no r + consonant after the vowel (bord, kort, korv: the length varies), no loanword spelling. In the sort
 * pages every word has ONE right bin.
 *
 * PICS: the Swedish word an eight-year-old says for each library COLOUR picture (theme/noun); every one was opened at
 * print size on the builder's contact sheets (lcs-stage-d/stage-f/batch-sv-2a/work/cand*.png). Pictures Batch SV-A and SV-B
 * refused stay out. Refused by this batch's own sheets: hök (both hawks read "örn" / "fågel"), lock (the lid is a green
 * cake dome), lamm (a sheep: "får"), kalv (reads "ko" or "rådjur"), hylla, pall ("stol"), kanna ("vas"), läpp ("mun"),
 * gips (a boy with a broken arm), hjort (a spotted fawn: "rådjur"), sjögräs ("tång"). Kept for FRAME items only (the
 * printed rest of the word settles the name, the child never names them freely): tjur (may read "ko"), skepp (may read
 * "båt"). Drawn by the page (no library picture): the numerals sju and tjugo, a wheel (hjul), a bone (ben), a coin (krona).
 */
'use strict';

/** the reading stage each lesson has reached (the year design design.sv.literacy.json, åk 2) */
const STAGE = {
  'G2-703': 11, 'G2-704': 11, 'G2-705': 11, 'G2-706': 11, 'G2-707': 11, 'G2-708': 11, 'G2-709': 11,
  'G2-710': 11, 'G2-711': 11, 'G2-712': 11, 'G2-713': 11, 'G2-714': 11, 'G2-715': 11, 'G2-716': 11,
  'G2-717': 11, 'G2-718': 11,
  'G2-719': 15, 'G2-720': 13, 'G2-721': 14, 'G2-722': 15, 'G2-723': 14, 'G2-724': 15,
};

/** word → library colour picture */
const PICS = {
  // reviewed by SV-A / SV-B
  sol: 'weather/sun', hus: 'miscellaneous/house', bil: 'vehicles/car', ko: 'farm animals/cow', glas: 'kitchen tools/glass',
  bok: 'classroom/book', fot: 'body parts/foot', ros: 'flowers/rose', mus: 'forest creatures/mouse', gris: 'farm animals/pig',
  'båt': 'vehicles/boat', 'tåg': 'vehicles/train', 'lök': 'At the Supermarket/onion', 'räv': 'animals/fox', 'säl': 'ocean life/seal',
  val: 'animals/whale', sko: 'clothing/shoe', kaka: 'bakery/cookie', apa: 'zoo animals/monkey', 'måne': 'shapes/moon',
  'päron': 'fruits/pear', 'räka': 'ocean life/shrimp', tiger: 'zoo animals/tiger', lejon: 'zoo animals/lion', banan: 'fruits/banana',
  fisk: 'pets/fish', ost: 'At the Supermarket/cheese', hand: 'body parts/hand', tand: 'body parts/tooth', svamp: 'At the Supermarket/mushroom',
  'tält': 'camping/tent', 'häst': 'farm animals/horse', penna: 'classroom/pencil', kotte: 'camping/pinecone', nyckel: 'around the house/key',
  'snäcka': 'beach/seashell', trumma: 'music/drum', uggla: 'forest creatures/owl', jacka: 'clothing/jacket', lampa: 'around the house/lamp',
  pumpa: 'vegetables/pumpkin', panda: 'zoo animals/panda', vante: 'clothing/mitten', 'mjölk': 'At the Supermarket/milk', 'mössa': 'accessories/beanie',
  buss: 'vehicles/bus', katt: 'pets/cat', 'ägg': 'At the Supermarket/egg', 'äpple': 'fruits/apple', bord: 'classroom/table',
  'öra': 'body parts/ear', 'öga': 'body parts/eye', krona: 'accessories/crown', ben: 'body parts/leg', kran: 'around the house/faucet',
  'våg': 'beach/wave', get: 'farm animals/goat', julkula: 'christmas/ornament', jordglob: 'classroom/globe', jordgubbe: 'fruits/strawberry',
  gunga: 'toys/swing', gaffel: 'kitchen tools/fork', gurka: 'vegetables/cucumber', 'skål': 'kitchen tools/bowl', 'sjö': 'camping/lake',
  'stjärna': 'shapes/star', kvast: 'around the house/broom', sylt: 'breakfast/jam', ekollon: 'miscellaneous/acorn', duva: 'birds 2/pigeon',
  myra: 'forest creatures/ant', 'höna': 'farm animals/hen', groda: 'forest creatures/frog', spade: 'beach/spade', ram: 'around the house/picture_frame',
  sten: 'camping/rock', svan: 'animals/swan', stol: 'classroom/chair', nalle: 'toys/teddy_bear', igelkott: 'forest creatures/hedgehog',
  lykta: 'camping/lantern', 'löv': 'miscellaneous/leaf', istapp: 'winter/icicle', 'snögubbe': 'winter/snowman', 'mås': 'beach/seagull',
  hatt: 'accessories/hat', kopp: 'kitchen tools/cup', tomat: 'vegetables/tomato', raket: 'vehicles/rocket', staket: 'around the house/fence',
  glass: 'desserts and sweets/ice_cream', 'hjärta': 'shapes/heart', skog: 'camping/forest',
  // opened on this batch's sheets (cand1, cand2)
  'säck': 'christmas/sack', kudde: 'around the house/cushion', kam: 'around the house/comb', tupp: 'farm animals/rooster',
  klocka: 'classroom/clock', 'klocka-bjällra': 'christmas/bell', matta: 'furniture/rug', mopp: 'around the house/mop',
  spik: 'tools/nail', kock: 'occupations/chef', paket: 'christmas/present', 'låda': 'post office/package', tumme: 'body parts/thumb', stekpanna: 'kitchen tools/pan',
  tjur: 'farm animals/bull', kyrka: 'christmas/church', kjol: 'clothing/skirt', 'kök': 'around the house/kitchen', 'kälke': 'winter/sled',
  kyckling: 'farm animals/chick', 'kylskåp': 'around the house/fridge', 'känguru': 'zoo animals/kangaroo', sked: 'kitchen tools/spoon',
  'sköldpadda': 'animals/turtle', skepp: 'vehicles/ship', skjorta: 'clothing/shirt', 'sjöstjärna': 'beach/starfish', sjunga: 'activities/singing',
  skata: 'birds 2/magpie', ljus: 'christmas/candle', korg: 'bakery/basket', mask: 'insects and bugs/worm', 'mask-ansikte': 'accessories/mask',
  'kran-lyft': 'vehicles/crane', 'våg-väga': 'kitchen tools/kitchen_scale', sjöhäst: 'ocean life/sea_horse', skinka: 'At the Supermarket/ham', 'körsbär': 'fruits/cherry', kikare: 'camping/binoculars', skidor: 'activities/skiing', manet: 'beach/jellyfish',
};

/* ================================================================ G2-703 lång eller kort vokal */
/** one-syllable picture words: [word, 'lang' | 'kort'] */
const LEN1 = [
  ['sol', 'lang'], ['hus', 'lang'], ['bil', 'lang'], ['ko', 'lang'], ['glas', 'lang'], ['bok', 'lang'], ['fot', 'lang'], ['ros', 'lang'],
  ['mus', 'lang'], ['gris', 'lang'], ['båt', 'lang'], ['tåg', 'lang'], ['lök', 'lang'], ['räv', 'lang'], ['säl', 'lang'], ['sko', 'lang'], ['spik', 'lang'],
  ['katt', 'kort'], ['buss', 'kort'], ['hatt', 'kort'], ['säck', 'kort'], ['glass', 'kort'], ['kopp', 'kort'], ['fisk', 'kort'], ['ost', 'kort'],
  ['hand', 'kort'], ['tand', 'kort'], ['tält', 'kort'], ['häst', 'kort'], ['kam', 'kort'], ['tupp', 'kort'], ['kock', 'kort'], ['mopp', 'kort'],
];
/** two-syllable picture words, stress on the first syllable */
const LEN2 = [
  ['kaka', 'lang'], ['apa', 'lang'], ['måne', 'lang'], ['päron', 'lang'], ['spade', 'lang'], ['räka', 'lang'], ['tiger', 'lang'], ['lejon', 'lang'],
  ['duva', 'lang'], ['myra', 'lang'], ['höna', 'lang'], ['groda', 'lang'],
  ['mössa', 'kort'], ['kudde', 'kort'], ['klocka', 'kort'], ['penna', 'kort'], ['matta', 'kort'], ['tumme', 'kort'], ['kotte', 'kort'], ['nyckel', 'kort'],
  ['snäcka', 'kort'], ['trumma', 'kort'], ['uggla', 'kort'], ['jacka', 'kort'], ['lampa', 'kort'], ['pumpa', 'kort'], ['vante', 'kort'],
];
/** words without pictures (level 3: read, then mark) */
const LEN3 = [
  ['mat', 'lang'], ['tak', 'lang'], ['väg', 'lang'], ['ful', 'lang'], ['vit', 'lang'], ['fin', 'lang'], ['dag', 'lang'], ['glad', 'lang'], ['söt', 'lang'],
  ['läsa', 'lang'], ['hare', 'lang'], ['vila', 'lang'], ['måla', 'lang'], ['baka', 'lang'], ['åka', 'lang'], ['resa', 'lang'], ['leka', 'lang'], ['rosa', 'lang'],
  ['tack', 'kort'], ['vägg', 'kort'], ['full', 'kort'], ['vitt', 'kort'], ['kall', 'kort'], ['lätt', 'kort'], ['tunn', 'kort'], ['sill', 'kort'],
  ['sitta', 'kort'], ['hoppa', 'kort'], ['dricka', 'kort'], ['flicka', 'kort'], ['pappa', 'kort'], ['mamma', 'kort'], ['nalle', 'kort'], ['ramla', 'kort'],
];

/* ================================================================ G2-704 dubbelteckning: one letter or two */
/** [word, before, the letters of the gap, after, the letter set] */
const DUB = [
  ['fot', 'fo', 't', '', 't'], ['tomat', 'toma', 't', '', 't'], ['raket', 'rake', 't', '', 't'], ['paket', 'pake', 't', '', 't'], ['staket', 'stake', 't', '', 't'],
  ['katt', 'ka', 'tt', '', 't'], ['hatt', 'ha', 'tt', '', 't'], ['matta', 'ma', 'tt', 'a', 't'], ['kotte', 'ko', 'tt', 'e', 't'],
  ['glas', 'gla', 's', '', 's'], ['hus', 'hu', 's', '', 's'], ['mus', 'mu', 's', '', 's'], ['gris', 'gri', 's', '', 's'], ['ros', 'ro', 's', '', 's'],
  ['buss', 'bu', 'ss', '', 's'], ['mössa', 'mö', 'ss', 'a', 's'], ['glass', 'gla', 'ss', '', 's'],
  ['sol', 'so', 'l', '', 'l'], ['säl', 'sä', 'l', '', 'l'], ['val', 'va', 'l', '', 'l'], ['stol', 'sto', 'l', '', 'l'], ['nalle', 'na', 'll', 'e', 'l'],
  ['ram', 'ra', 'm', '', 'm'], ['tumme', 'tu', 'mm', 'e', 'm'], ['trumma', 'tru', 'mm', 'a', 'm'],
  ['måne', 'må', 'n', 'e', 'n'], ['banan', 'bana', 'n', '', 'n'], ['svan', 'sva', 'n', '', 'n'], ['sten', 'ste', 'n', '', 'n'], ['penna', 'pe', 'nn', 'a', 'n'], ['stekpanna', 'stekpa', 'nn', 'a', 'n'],
  ['apa', 'a', 'p', 'a', 'p'], ['kopp', 'ko', 'pp', '', 'p'], ['tupp', 'tu', 'pp', '', 'p'], ['mopp', 'mo', 'pp', '', 'p'],
];
/** pairs that differ only in vowel length (both real, common words): [long, short] */
const PAIRS = [['glas', 'glass'], ['tak', 'tack'], ['ful', 'full'], ['vit', 'vitt'], ['väg', 'vägg'], ['dam', 'damm'], ['hat', 'hatt'], ['tal', 'tall'], ['söt', 'sött'], ['mat', 'matt'], ['bus', 'buss']];
/** level 3: the dictation (teacher's page) */
const DUB_DICT = ['katt', 'glas', 'buss', 'sol', 'mössa', 'måne', 'penna', 'apa', 'kopp', 'tumme', 'matta', 'hus', 'nalle', 'stol', 'glass', 'fot', 'trappa', 'svan'];

/* ================================================================ G2-705 dubbel eller två olika konsonanter */
/** [word, kind ('dubbel' | 'tva'), the vowel + consonants the child rings] */
const TWO = [
  ['tält', 'tva', 'ält'], ['häst', 'tva', 'äst'], ['fisk', 'tva', 'isk'], ['ost', 'tva', 'ost'], ['hand', 'tva', 'and'], ['tand', 'tva', 'and'],
  ['svamp', 'tva', 'amp'], ['lampa', 'tva', 'amp'], ['pumpa', 'tva', 'ump'], ['panda', 'tva', 'and'], ['vante', 'tva', 'ant'], ['mjölk', 'tva', 'ölk'], ['kvast', 'tva', 'ast'],
  ['katt', 'dubbel', 'att'], ['buss', 'dubbel', 'uss'], ['hatt', 'dubbel', 'att'], ['mössa', 'dubbel', 'öss'], ['kudde', 'dubbel', 'udd'], ['kotte', 'dubbel', 'ott'],
  ['tupp', 'dubbel', 'upp'], ['penna', 'dubbel', 'enn'], ['matta', 'dubbel', 'att'], ['trumma', 'dubbel', 'umm'], ['glass', 'dubbel', 'ass'], ['kopp', 'dubbel', 'opp'],
  ['uggla', 'dubbel', 'ugg'], ['tumme', 'dubbel', 'umm'],
];
/** level 3: sentences with two spellings to choose from [before, right, wrong, after] */
const TWO_SENT = [
  ['Vi har en svart', 'hund', 'hunnd', 'som heter Bus.'],
  ['Mamma tänder en', 'lampa', 'lamppa', 'i rummet.'],
  ['Katten dricker', 'mjölk', 'mjöllk', 'ur en skål.'],
  ['Vi sover i ett', 'tält', 'tällt', 'i skogen.'],
  ['En brun', 'häst', 'hässt', 'står i stallet.'],
  ['Vi ser en', 'fisk', 'fissk', 'i dammen.'],
  ['Jag har en röd', 'mössa', 'mösa', 'på huvudet.'],
  ['Pappa ritar med en', 'penna', 'pena', 'på ett papper.'],
  ['Vår', 'katt', 'kat', 'sover i soffan.'],
  ['Ekorren hittar en', 'kotte', 'kote', 'under en gran.'],
];

/* ================================================================ G2-706 ordpar */
/** level 1: [the picture, the long word, the short word]; two pictures of a long vowel and two of a short one on a page (the right word is the longer one only half the time) */
const PAIR_PICS = [['glas', 'glas', 'glass'], ['bok', 'bok', 'bock'], ['räka', 'räka', 'räcka'], ['glass', 'glas', 'glass'], ['hatt', 'hat', 'hatt'], ['buss', 'bus', 'buss']];
/** level 1: pairs to read and mark */
const PAIR_MARK = [['tak', 'tack'], ['ful', 'full'], ['vit', 'vitt'], ['väg', 'vägg'], ['mat', 'matt'], ['tal', 'tall']];
/** sentences with a gap [before, after, the pair, the right word] */
const PAIR_SENT = [
  ['Pappa häller mjölk i ett', '.', ['glas', 'glass'], 'glas'],
  ['Jag äter en', 'med jordgubbar.', ['glas', 'glass'], 'glass'],
  ['Säg', 'när du får en present.', ['tak', 'tack'], 'tack'],
  ['Katten sitter uppe på husets', '.', ['tak', 'tack'], 'tak'],
  ['Koppen är', 'av te.', ['ful', 'full'], 'full'],
  ['Den gamla tröjan är', 'och har hål.', ['ful', 'full'], 'ful'],
  ['Tavlan sitter på en', '.', ['väg', 'vägg'], 'vägg'],
  ['Bilen åker på en smal', '.', ['väg', 'vägg'], 'väg'],
  ['Det finns', 'under soffan.', ['dam', 'damm'], 'damm'],
  ['En', 'med väska kliver på bussen.', ['dam', 'damm'], 'dam'],
  ['Han har en svart', 'på huvudet.', ['hat', 'hatt'], 'hatt'],
  ['En hög', 'växer i skogen.', ['tal', 'tall'], 'tall'],
];
/** level 3: pairs for the child's own sentences (a page takes two that none of its sentences offers) */
const PAIR_OWN = [['glas', 'glass'], ['tak', 'tack'], ['ful', 'full'], ['väg', 'vägg'], ['vila', 'villa'], ['mat', 'matt'], ['hal', 'hall']];

/* ================================================================ G2-707 k eller ck */
const KCK = [
  ['bok', 'bo', 'k', ''], ['kaka', 'ka', 'k', 'a'], ['räka', 'rä', 'k', 'a'], ['spik', 'spi', 'k', ''], ['lök', 'lö', 'k', ''], ['ekollon', 'e', 'k', 'ollon'],
  ['säck', 'sä', 'ck', ''], ['nyckel', 'ny', 'ck', 'el'], ['jacka', 'ja', 'ck', 'a'], ['klocka', 'klo', 'ck', 'a'], ['snäcka', 'snä', 'ck', 'a'], ['kock', 'ko', 'ck', ''],
];
/** level 3: k / ck pairs the child writes a sentence with */
const KCK_PAIRS = [['tak', 'tack'], ['baka', 'backa'], ['bok', 'bock'], ['räka', 'räcka']];

/* ================================================================ G2-708 m eller mm */
/** [the word that ends in m, the form with an ending] */
const MM_PAIRS = [['rum', 'rummet'], ['hem', 'hemma'], ['kam', 'kammen'], ['dum', 'dumma'], ['tom', 'tomma'], ['glöm', 'glömma'], ['lim', 'limmet'], ['dröm', 'drömmar']];
/** sentences with an m-gap [before, word-before-gap, answer, word-after-gap, after] */
const MM_SENT = [
  ['Vi är', 'he', 'mm', 'a', 'hela dagen.'],
  ['Nu går jag', 'he', 'm', '', '.'],
  ['Mitt', 'ru', 'm', '', 'har blå väggar.'],
  ['', 'Ru', 'mm', 'et', 'är fullt av leksaker.'],
  ['', 'Ka', 'mm', 'en', 'ligger på hyllan.'],
  ['Var är min', 'ka', 'm', '', '?'],
  ['', 'Glö', 'm', '', 'inte din mössa!'],
  ['Jag får inte', 'glö', 'mm', 'a', 'boken.'],
  ['Lådan är', 'to', 'm', '', '.'],
  ['Vi har två', 'to', 'mm', 'a', 'lådor.'],
  ['', 'Li', 'mm', 'et', 'är kladdigt.'],
  ['Jag har', 'li', 'm', '', 'på handen.'],
  ['I natt hade jag en rolig', 'drö', 'm', '', '.'],
];
/** level 3: a short text with three misspelled words [the text, the three wrong words, their right spelling] */
const MM_FIX = [
  { text: 'Leo är hema. Han letar efter sin kam i rumet. Kamen ligger inte på byrån. Den ligger under en tom låda. Leo glömmer ofta var han lägger saker.', wrong: ['hema', 'rumet', 'Kamen'], right: ['hemma', 'rummet', 'Kammen'] },
  { text: 'Ella har ett eget rumm. På golvet står en tomm låda. Ella ska limma fast ett papper i lådan. Men hon glömde limet i skolan. Hon går hem och hämtar det.', wrong: ['rumm', 'tomm', 'limet'], right: ['rum', 'tom', 'limmet'] },
  { text: 'Det är tyst i rumet. Ali drömer att han flyger. När han vaknar är han glad. Han kammar håret med sin kam. Sedan går han hemm till Bo.', wrong: ['rumet', 'drömer', 'hemm'], right: ['rummet', 'drömmer', 'hem'] },
];

/* ================================================================ G2-709 diktamen */
const DICT = {
  1: ['glas', 'glass', 'tak', 'tack', 'vit', 'vitt', 'hus', 'buss', 'bok', 'katt', 'sol', 'hatt', 'fot', 'ful', 'full', 'väg', 'vägg', 'mat', 'dag', 'sill', 'säl', 'tall', 'kam', 'ros'],
  2: ['kaka', 'klocka', 'läsa', 'mössa', 'måne', 'matta', 'apa', 'pappa', 'vila', 'villa', 'hare', 'nalle', 'åka', 'sitta', 'baka', 'backa', 'räka', 'räcka', 'tiger', 'flicka', 'leka', 'lampa'],
  3: ['glass', 'tack', 'mössa', 'kotte', 'klocka', 'nalle', 'flicka', 'vägg', 'tumme', 'rummet', 'hemma', 'säck'],
};
const DICT_SENT = {
  1: ['Katten är glad.', 'Vi åker buss.', 'Jag har en hatt.', 'Solen är het.', 'Glaset är fullt.', 'Mamma säger tack.'],
  2: ['Pappa ska baka en kaka.', 'Min mössa är röd.', 'Vi vill åka buss till stan.', 'Klockan är fem.', 'Nallen sitter på stolen.', 'Apan äter en banan.'],
  3: ['Katten sitter uppe på taket.', 'Mamma har en ny mössa och en jacka.', 'Vi äter glass i solen.', 'Bussen kommer klockan tre.', 'Flickan har en kotte i handen.', 'Jag är hemma i mitt rum.'],
};

/* ================================================================ G2-717 obestämd och bestämd form */
/** [indefinite, definite, plural, definite plural, gender] */
const NOUNS = [
  ['katt', 'katten', 'katter', 'katterna', 'en'], ['bil', 'bilen', 'bilar', 'bilarna', 'en'], ['sol', 'solen', null, null, 'en'],
  ['båt', 'båten', 'båtar', 'båtarna', 'en'], ['buss', 'bussen', 'bussar', 'bussarna', 'en'], ['hatt', 'hatten', 'hattar', 'hattarna', 'en'],
  ['apa', 'apan', 'apor', 'aporna', 'en'], ['räv', 'räven', 'rävar', 'rävarna', 'en'], ['säl', 'sälen', 'sälar', 'sälarna', 'en'],
  ['mössa', 'mössan', 'mössor', 'mössorna', 'en'], ['kudde', 'kudden', 'kuddar', 'kuddarna', 'en'], ['klocka', 'klockan', 'klockor', 'klockorna', 'en'],
  ['penna', 'pennan', 'pennor', 'pennorna', 'en'], ['jacka', 'jackan', 'jackor', 'jackorna', 'en'], ['uggla', 'ugglan', 'ugglor', 'ugglorna', 'en'],
  ['lampa', 'lampan', 'lampor', 'lamporna', 'en'], ['fisk', 'fisken', 'fiskar', 'fiskarna', 'en'], ['kopp', 'koppen', 'koppar', 'kopparna', 'en'],
  ['gris', 'grisen', 'grisar', 'grisarna', 'en'], ['ros', 'rosen', 'rosor', 'rosorna', 'en'], ['tomat', 'tomaten', 'tomater', 'tomaterna', 'en'],
  ['banan', 'bananen', 'bananer', 'bananerna', 'en'],
  ['hus', 'huset', 'hus', 'husen', 'ett'], ['tåg', 'tåget', 'tåg', 'tågen', 'ett'], ['glas', 'glaset', 'glas', 'glasen', 'ett'],
  ['äpple', 'äpplet', 'äpplen', 'äpplena', 'ett'], ['ägg', 'ägget', 'ägg', 'äggen', 'ett'], ['tält', 'tältet', 'tält', 'tälten', 'ett'],
  ['bord', 'bordet', 'bord', 'borden', 'ett'], ['päron', 'päronet', 'päron', 'päronen', 'ett'], ['lejon', 'lejonet', 'lejon', 'lejonen', 'ett'],
  ['paket', 'paketet', 'paket', 'paketen', 'ett'], ['öra', 'örat', null, null, 'ett'], ['öga', 'ögat', null, null, 'ett'],
];
/** two-sentence pairs [the first sentence, the definite form that starts the second, the rest of the second] */
const DEF_SENT = [
  ['Jag ser en katt.', 'Katten', 'sover.', 'en'], ['Där står en bil.', 'Bilen', 'är blå.', 'en'], ['Pappa har en hatt.', 'Hatten', 'är svart.', 'en'],
  ['Ida har en mössa.', 'Mössan', 'är röd.', 'en'], ['Det sitter en ekorre i trädet.', 'Ekorren', 'tittar på oss.', 'en'], ['Jag ser en räv.', 'Räven', 'har en yvig svans.', 'en'],
  ['Där går en ko.', 'Kon', 'äter gräs.', 'en'],
  ['Vi har ett hus.', 'Huset', 'är rött.', 'ett'], ['Jag äter ett äpple.', 'Äpplet', 'är grönt.', 'ett'], ['På bordet står ett glas.', 'Glaset', 'är fullt.', 'ett'],
  ['Vi åker med ett tåg.', 'Tåget', 'är snabbt.', 'ett'], ['Vi har ett tält.', 'Tältet', 'är grönt.', 'ett'], ['Vi ser ett får.', 'Fåret', 'är vitt och mjukt.', 'ett'],
];
const DEF_SENT_PL = [
  ['Jag ser två katter.', 'Katterna', 'leker.'], ['Det står tre bilar här.', 'Bilarna', 'är nya.'], ['Vi har fem ägg.', 'Äggen', 'ligger i en skål.'],
  ['Där sitter två ugglor.', 'Ugglorna', 'sover.'], ['Mia har tre pennor.', 'Pennorna', 'är röda.'],
];

/* ================================================================ G2-718 stor, större, störst */
/** [adjective, comparative, superlative, group ('are' | 're' | 'oregelbunden'), drawing] */
const ADJ = [
  ['kort', 'kortare', 'kortast', 'are', 'pencil'], ['smal', 'smalare', 'smalast', 'are', 'ribbon-thin'], ['bred', 'bredare', 'bredast', 'are', 'ribbon-wide'],
  ['tunn', 'tunnare', 'tunnast', 'are', 'book'], ['varm', 'varmare', 'varmast', 'are', 'thermo-up'], ['kall', 'kallare', 'kallast', 'are', 'thermo-down'],
  ['mörk', 'mörkare', 'mörkast', 'are', 'shade'], ['glad', 'gladare', 'gladast', 'are', 'face'],
  ['stor', 'större', 'störst', 're', 'pic-up'], ['hög', 'högre', 'högst', 're', 'tower-up'], ['låg', 'lägre', 'lägst', 're', 'tower-down'],
  ['liten', 'mindre', 'minst', 'oregelbunden', 'pic-down'], ['bra', 'bättre', 'bäst', 'oregelbunden', 'medals'],
];
/** the drawings that show the same thing (never two of a group on one page) */
const ADJ_CLASH = [['smal', 'bred'], ['varm', 'kall'], ['hög', 'låg'], ['stor', 'liten']];
/** pictures for the size rows (stor, liten) */
const ADJ_PICS = ['äpple', 'katt', 'båt', 'hus', 'bil', 'päron'];

/* ================================================================ G2-719 hårda och mjuka vokaler */
/** [word, the first letter(s), 'hard' | 'soft', picture?] */
const HS = [
  ['katt', 'k', 'hard', 1], ['kudde', 'k', 'hard', 1], ['kopp', 'k', 'hard', 1], ['kotte', 'k', 'hard', 1], ['kaka', 'k', 'hard', 1], ['kam', 'k', 'hard', 1], ['korg', 'k', 'hard', 1],
  ['kyrka', 'k', 'soft', 1], ['kök', 'k', 'soft', 1], ['kälke', 'k', 'soft', 1], ['kyckling', 'k', 'soft', 1], ['kylskåp', 'k', 'soft', 1], ['känguru', 'k', 'soft', 1],
  ['gurka', 'g', 'hard', 1], ['gunga', 'g', 'hard', 1], ['gaffel', 'g', 'hard', 1], ['gata', 'g', 'hard', 0], ['god', 'g', 'hard', 0],
  ['get', 'g', 'soft', 1], ['gilla', 'g', 'soft', 0], ['göra', 'g', 'soft', 0], ['gäst', 'g', 'soft', 0], ['gissa', 'g', 'soft', 0], ['gömma', 'g', 'soft', 0],
  ['skål', 'sk', 'hard', 1], ['skata', 'sk', 'hard', 1], ['skog', 'sk', 'hard', 1], ['skola', 'sk', 'hard', 0],
  ['sked', 'sk', 'soft', 1], ['sköldpadda', 'sk', 'soft', 1], ['skepp', 'sk', 'soft', 1], ['skina', 'sk', 'soft', 0],
];

/* ================================================================ G2-720 sj-ljudet, G2-721 tj-ljudet, G2-723 sj eller tj */
/** [word, spelling of the sound, the rest of the word, picture key ('#7' a drawn numeral)] */
const SJ = [
  ['sjö', 'sj', 'ö', 'sjö'], ['sju', 'sj', 'u', '#7'], ['sjunga', 'sj', 'unga', 'sjunga'], ['sjöstjärna', 'sj', 'östjärna', 'sjöstjärna'],
  ['sked', 'sk', 'ed', 'sked'], ['sköldpadda', 'sk', 'öldpadda', 'sköldpadda'], ['skepp', 'sk', 'epp', 'skepp'], ['skidor', 'sk', 'idor', 'skidor'],
  ['skjorta', 'skj', 'orta', 'skjorta'], ['stjärna', 'stj', 'ärna', 'stjärna'],
];
const SJ_DICT = ['sju', 'sjö', 'sjunga', 'sjuk', 'sked', 'skepp', 'skina', 'skjorta', 'skjuta', 'stjärna', 'stjäla', 'sköldpadda'];
const TJ = [
  ['tjur', 'tj', 'ur', 'tjur'], ['tjugo', 'tj', 'ugo', '#20'], ['kyrka', 'k', 'yrka', 'kyrka'], ['kälke', 'k', 'älke', 'kälke'], ['kök', 'k', 'ök', 'kök'],
  ['kyckling', 'k', 'yckling', 'kyckling'], ['kylskåp', 'k', 'ylskåp', 'kylskåp'], ['känguru', 'k', 'änguru', 'känguru'], ['kjol', 'kj', 'ol', 'kjol'],
];
/** a tj-word and an sj-word that sound alike: ring the tj-word [tj, sj] */
const TJ_SJ_PAIRS = [['kära', 'skära'], ['kyckling', 'skinka'], ['kind', 'skinn'], ['kjol', 'sjal'], ['käpp', 'skepp'], ['kärna', 'stjärna'],
  ['kikare', 'skida'], ['körsbär', 'sköld'], ['kärra', 'skär']];
/** level 3 of G2-721: words to sort into the sj-ljud and the tj-ljud [word, 'sj' | 'tj'] */
const SJTJ_WORDS = [
  ['tjugo', 'tj'], ['tjur', 'tj'], ['kyrka', 'tj'], ['kök', 'tj'], ['kjol', 'tj'], ['kära', 'tj'], ['kälke', 'tj'], ['tjock', 'tj'], ['kind', 'tj'], ['tjej', 'tj'],
  ['sju', 'sj'], ['sjö', 'sj'], ['sked', 'sj'], ['skepp', 'sj'], ['skjorta', 'sj'], ['stjärna', 'sj'], ['sjuk', 'sj'], ['skära', 'sj'], ['skinn', 'sj'], ['sjunga', 'sj'],
];
/** G2-723: pictures the child names freely (no tjur, no skepp: they may read ko, båt; no kälke, skjorta, kök: pulka, blus, rum;
 *  no sjuksköterska: doktor) */
const SJTJ_PICS = [
  ['sju', 'sj', '#7'], ['sjöstjärna', 'sj', 'sjöstjärna'], ['sked', 'sj', 'sked'], ['sköldpadda', 'sj', 'sköldpadda'],
  ['stjärna', 'sj', 'stjärna'], ['skidor', 'sj', 'skidor'], ['sjöhäst', 'sj', 'sjöhäst'], ['skinka', 'sj', 'skinka'],
  ['tjugo', 'tj', '#20'], ['kyrka', 'tj', 'kyrka'], ['kyckling', 'tj', 'kyckling'], ['kylskåp', 'tj', 'kylskåp'],
  ['känguru', 'tj', 'känguru'], ['kjol', 'tj', 'kjol'], ['körsbär', 'tj', 'körsbär'], ['kikare', 'tj', 'kikare'],
];
const SJTJ_DICT_WORDS = ['sju', 'sjö', 'sked', 'skjorta', 'stjärna', 'tjugo', 'kyrka', 'kök', 'kjol', 'tjur', 'kälke', 'sjunga'];
const SJTJ_DICT_SENT = ['Det står sju koppar i köket.', 'Tjugo barn sjunger i kyrkan.', 'Skjortan och kjolen ligger på stolen.', 'Vi åker kälke vid sjön.'];

/* ================================================================ G2-722 j-ljudet */
/** [word, spelling, before, after, picture or null, clue sentence or null ({} = the gap)] */
const JL = [
  ['jacka', 'j', '', 'acka', 'jacka', null], ['jordgubbe', 'j', '', 'ordgubbe', 'jordgubbe', null], ['julkula', 'j', '', 'ulkula', 'julkula', null],
  ['jordglob', 'j', '', 'ordglob', 'jordglob', null], ['get', 'g', '', 'et', 'get', null], ['hjärta', 'hj', '', 'ärta', 'hjärta', null],
  ['ljus', 'lj', '', 'us', 'ljus', null],
  ['hjälpa', 'hj', 'Kan du', 'älpa mig?', null, 1], ['gillar', 'g', 'Jag', 'illar glass.', null, 1], ['göra', 'g', 'Vad ska vi', 'öra nu?', null, 1],
  ['djur', 'dj', 'En katt är ett', 'ur.', null, 1], ['djup', 'dj', 'Sjön är', 'up här.', null, 1], ['gjorde', 'gj', 'Vad', 'orde du i går?', null, 1],
  ['ljud', 'lj', 'Hör du ett konstigt', 'ud?', null, 1], ['jul', 'j', 'Nu är det snart', 'ul.', null, 1],
];
/** sound-alike pairs linked to their meaning: [word, its meaning (picture key or a drawn sign)] */
const JL_PAIRS = [
  { a: ['jul', 'julkula'], b: ['hjul', '#hjul'] },
  { a: ['jord', 'Blomman växer i'], b: ['gjord', 'Kakan är'], sentences: { jord: ['Blomman växer i', '.'], gjord: ['Kakan är', 'av mjöl och ägg.'] } },
];
const JL_DICT = ['jacka', 'jul', 'get', 'göra', 'hjärta', 'hjälpa', 'ljus', 'ljud', 'djur', 'gjorde', 'gilla', 'jord'];
const JL_DICT_SENT = ['Djuren i skogen har varma pälsar.', 'Kan du hjälpa mig med jackan?', 'Vi gjorde ett ljus i skolan.', 'Geten gillar att äta gräs.'];

/* ================================================================ G2-724 ord med två betydelser */
/** [word, meaning 1 picture, meaning 2 picture, sentences for meaning 1, sentences for meaning 2] */
const TWO_MEAN = [
  { w: 'våg', n: ['en våg i havet', 'en våg att väga på'], p: ['våg', 'våg-väga'], s1: ['Vågen slår mot stranden.', 'En stor våg sköljer över sanden.'], s2: ['Vi väger äpplen på vågen.', 'Vågen visar att paketet väger ett kilo.'] },
  { w: 'mask', n: ['en mask i jorden', 'en mask för ansiktet'], p: ['mask', 'mask-ansikte'], s1: ['Masken kryper i jorden.', 'Fågeln har en mask i näbben.'], s2: ['På festen har jag en mask på mig.', 'Bakom masken ser ingen vem jag är.'] },
  { w: 'kran', n: ['en kran för vatten', 'en kran som lyfter'], p: ['kran', 'kran-lyft'], s1: ['Vattnet rinner ur kranen.', 'Stäng kranen när du har tvättat händerna.'], s2: ['Kranen lyfter stora stenar vid bygget.', 'Föraren sitter högt uppe i kranen.'] },
  { w: 'klocka', n: ['en klocka som visar tiden', 'en klocka som pinglar'], p: ['klocka', 'klocka-bjällra'], s1: ['Klockan visar att det är dags att äta.', 'Klockan på väggen tickar.'], s2: ['Tomten har en liten klocka som pinglar.', 'Kon har en klocka runt halsen.'] },
  { w: 'krona', n: ['en krona på huvudet', 'en krona att betala med'], p: ['krona', '#mynt'], s1: ['Kungen har en krona på huvudet.', 'Prinsessan bär en krona med röda stenar.'], s2: ['Jag lägger en krona i spargrisen.', 'Glassen kostar tjugo kronor.'] },
  { w: 'ben', n: ['ett ben att stå på', 'ett ben som hunden gnager på'], p: ['ben', '#ben'], s1: ['Jag står på ett ben.', 'Flamingon har långa, smala ben.'], s2: ['Hunden gnager på ett ben.', 'Hunden gräver ner sitt ben i trädgården.'] },
];

module.exports = {
  STAGE, PICS, LEN1, LEN2, LEN3, DUB, PAIRS, DUB_DICT, TWO, TWO_SENT, PAIR_PICS, PAIR_MARK, PAIR_SENT, PAIR_OWN, KCK, KCK_PAIRS,
  MM_PAIRS, MM_SENT, MM_FIX, DICT, DICT_SENT, NOUNS, DEF_SENT, DEF_SENT_PL, ADJ, ADJ_CLASH, ADJ_PICS, HS, SJ, SJ_DICT, TJ, TJ_SJ_PAIRS,
  SJTJ_WORDS, SJTJ_PICS, SJTJ_DICT_WORDS, SJTJ_DICT_SENT, JL, JL_PAIRS, JL_DICT, JL_DICT_SENT, TWO_MEAN,
  ...require('./sv-2a-texts.js'),
};

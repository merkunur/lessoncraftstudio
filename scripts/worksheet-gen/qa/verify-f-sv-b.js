#!/usr/bin/env node
/**
 * verify-f-sv-b.js — the gate of Batch SV-B (Daily Teaching System Stage F-3, 2026-11-29): the 29 Swedish talk,
 * listening, book, story, writing and fact-text pages of förskoleklass (K-735 … K-744) and årskurs 1 (G1-731 … G1-749).
 *
 *   node qa/verify-f-sv-b.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=K-735,...] [--no-poison]
 *
 * It never trusts the factories: it reads the Swedish reading scope (scripts/readers/scope.sv.js) with ITS OWN parser
 * (and its own list of words confirmed read with a long vowel), and holds its own facts: what each library picture
 * shows, the pictures refused, who and what is in each story, which situations are okay to share, which bear sentences
 * are real, which hare sentences are saga and which fact, which fox sentence answers which question, which caption goes
 * with which animal, the order of the tooth-brushing steps and of Guldlock, the rhymes of each ramsa. It judges the pages
 * built from the factories against them.
 *   1  registry  29 types; onlyLocales ['sv'], another locale refuses; a Swedish title (at most 70 characters) and an
 *                instruction per level in Swedish and English, the three levels' instructions different
 *   2  bank      every picture a colour library picture whose Swedish name is the gate's own; no refused picture; every
 *                text a child reads readable at its stage; the stories' answers in the stories; the rhymes rhyme; the
 *                K-738 sentences have the word counts of their level; the facts are the gate's
 *   3  pages     SEEDS seeds a level of every type: no word for a förskoleklass child to read; every printed word
 *                readable at the page's stage; the drawn strokes of every word equal its stamp; every stamped answer the
 *                gate's own; one right answer in every closed group (two in the two-answer rows); the levels differ;
 *                enough distinct pages
 *   4  tells     pooled over the seeds: where the right answers sit, how many there are, the line straight across, a
 *                cut strip already in order
 *   5  render    every type x level x 2 copies through the print pipeline (lints, the page checks of dk-kinder.js and
 *                sv-b-kit.js), then every distinct page of seeds 1..SWEEP swapped into the page and judged
 *   6  poisons   every check spoiled once (bank, page, tells both ways, render, parser), each against a clean control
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
const SCOPE = require(path.join(WG, '..', 'readers', 'scope.sv.js'));
const B = require(path.join(WG, 'data', 'literacy', 'sv-b.js'));
const letterStrokes = require(path.join(WG, 'data', 'tracing', 'letter-strokes.js'));
const MANIFEST = require(path.join(WG, 'cache', 'manifest.json'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const SEEDS = Number(opt('seeds', QUICK ? 60 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 15 : 60));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);

/* ================================================================ the types: id → [mode, stage] */
const TYPES = {
  'K-735': ['regler', 0], 'K-736': ['namn', 0], 'K-737': ['hand', 0], 'K-738': ['ordrad', 0], 'K-739': ['meddelande', 0], 'K-740': ['dela', 0],
  'K-741': ['framsida', 0], 'K-742': ['vemvar', 0], 'K-743': ['sagotre', 0], 'K-744': ['faktasaga', 0],
  'G1-731': ['handstil', 2], 'G1-732': ['samtalskort', 4], 'G1-733': ['boksamtal', 4], 'G1-734': ['personer', 4], 'G1-735': ['aterberatta', 4],
  'G1-736': ['dikt', 4], 'G1-737': ['visa', 4], 'G1-738': ['instruktion', 4], 'G1-739': ['berattelse', 6], 'G1-740': ['ommig', 9], 'G1-741': ['lista', 9], 'G1-750': ['tre', 9],
  'G1-742': ['lagga', 9], 'G1-743': ['tangent', 9], 'G1-744': ['sortera', 9], 'G1-745': ['faktatext', 9], 'G1-746': ['bildtext', 9], 'G1-747': ['lasfixare', 9],
  'G1-748': ['fakta', 9], 'G1-749': ['bildinstr', 9],
};
const IDS = Object.keys(TYPES).filter((id) => !ONLY.length || ONLY.includes(id));
/** the fewest distinct pages a level must give over the seeds (frames and routine cards are one page by design) */
const DMIN = { 'K-743': 5, 'K-736': 1, 'K-737': 1, 'G1-733': 1, 'G1-737': 1, 'G1-748': 1, 'G1-732': 4, 'G1-736': 3, 'G1-747': 2, 'K-741': 6, 'G1-739': 2, 'G1-743': 1, 'G1-749': 3, 'K-735': 5, 'G1-731': 1, 'K-742': 2, 'G1-735': 2, 'G1-742': 5, 'G1-750': 1 };

/* ================================================================ the gate's own reading parser (from scope.sv.js) */
const LET = new Map(); for (const s of SCOPE.stages) if (s.n <= 9) for (const g of s.gpc) { const sp = g.split(':')[0]; if (sp.length === 1 && !LET.has(sp)) LET.set(sp, s.n); }
const HEART = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) HEART.set(h, s.n);
const VOW = new Set(['a', 'e', 'i', 'o', 'u', 'y', 'å', 'ä', 'ö']);
const SHORT = new Set(['han', 'kan', 'den', 'man', 'hon', 'som', 'kom', 'vem', 'hem', 'fem', 'kam', 'rum', 'dum', 'tom', 'om', 'in', 'en', 'hej', 'nej', 'sin', 'din', 'min', 'sig', 'hade', 'lem', 'tum', 'dom',
  'tim', 'hit', 'haj', 'paj', 'kaj', 'maj', 'cykel', 'fram', 'sen', 'men', 'mer', 'ner']);
SHORT.delete('mer'); SHORT.delete('ner');
const STRESS2 = new Set(['banan', 'bananer', 'tomat', 'citron', 'salami', 'piano', 'maria', 'delfin', 'apelsin', 'ananas', 'kanin', 'kaninen', 'naturen']);
/** the gate's own words confirmed read with a long stressed vowel before at most one consonant */
const LONG = new Set(('al ali apa bar ben bil bo bok bra bär båt dag dal du då fin fina fot får glas gris grå gul har heter hur hus huset här hö i kaka kakor ko kon ' +
  'lisa liten lo lås lök mia mira mor mos mus musen ola rosa ros rosen rosor rosorna räv rävar räven sa sal se ser sol solen stol stolen sten stenen stor står tar ' +
  'tre ut ute var vi vid vilar äter åker ån öga öra lusen lus nosen nos mot hos slutade sedan såg låg åt lejon lejonet zoo kaninen kanin vit dagen skog skogen ' +
  'klor bröd mina kvar säker rusar råmar kliar ler rider havet badade vilade läste kramar hela ner måla läsa rita baka vet så nu tur ena renen te ' +
  'hare haren harar bananer från ida bus öron år stora gräs fyra bor naturen hugo bakade stan skrev för ritade blåbär saga jagar när hör blå hönan badar ' +
  'går granar ta ha spola lyser stenarna måsar grisen hästen fyren segelbåtar läser ritar lisa mira ris lim ror sur där tomat päron röd grön av grisar grisarna fåret lite granarna säger bä').split(' '));
const OAA = new Set(['som', 'kom', 'sova', 'sover', 'morgon', 'son', 'kol', 'lov', 'tolv', 'tom', 'boll', 'dom', 'hon', 'sov']);
function stressed(w) {
  const groups = [];
  for (let i = 0; i < w.length; i++) if (VOW.has(w[i])) { let j = i; while (j + 1 < w.length && VOW.has(w[j + 1])) j++; groups.push([i, j]); i = j; }
  if (!groups.length) return null;
  const [a, b] = groups[STRESS2.has(w) && groups.length > 1 ? 1 : 0];
  let k = b + 1, c = '';
  while (k < w.length && !VOW.has(w[k])) c += w[k++];
  return { at: a, end: b, after: c.replace(/ck/g, 'kk').replace(/x/g, 'ks') };
}
/** the stage at which a word is read (99 = not in åk 1) and why */
function stageOf(word) {
  const w = String(word).normalize('NFC').toLowerCase().replace(/[-.,!?:]/g, '');
  if (!w) return { stage: 0, why: '' };
  if (HEART.has(w)) return { stage: HEART.get(w), why: 'hjärteord' };
  if (!/^[a-zåäö]+$/.test(w)) return { stage: 99, why: 'not a Swedish word of åk 1' };
  let st = 0; const why = [];
  const up = (n, r) => { if (n > st) st = n; if (r) why.push(r); };
  if (/ch/.test(w)) up(99, 'ch');
  if (/c(?![eiy])/.test(w.replace(/ck/g, '__'))) up(99, 'c spoken k');
  if (/ck|(bb|dd|ff|gg|kk|ll|mm|nn|pp|rr|ss|tt|vv)/.test(w)) up(11, 'doubled consonant');
  if (/ng|nk|gn/.test(w)) up(12, 'ng');
  if (/sj|skj|stj|^sk[eiyäö]/.test(w)) up(13, 'sj');
  if (/tj|kj|^k[eiyäö]/.test(w)) up(14, 'tj');
  if (/^g[eiyäö]|gj|^hj|^dj|^lj|[lr]g/.test(w)) up(15, 'j-ljud');
  if (SHORT.has(w)) up(10, 'a short vowel before one consonant');
  else { const s2 = stressed(w); if (s2 && s2.after.length <= 1 && !LONG.has(w)) up(99, 'the vowel length is not confirmed'); }
  if (OAA.has(w)) up(10, 'o read as å');
  for (let i = 1; i < w.length; i++) if (!VOW.has(w[i]) && !VOW.has(w[i - 1]) && w[i] !== w[i - 1]) { up(3, 'two consonants'); break; }
  for (const ch of w) { const s = LET.get(ch); if (!s) up(99, `"${ch}" not taught`); else up(s); }
  return { stage: st, why: why.join(', ') };
}
const wordsOf = (t) => String(t).normalize('NFC').split(/[^A-Za-zÅÄÖåäö]+/).filter(Boolean);
const readableAt = (t, N) => wordsOf(t).every((w) => stageOf(w).stage <= N);
const unreadable = (t, N) => wordsOf(t).filter((w) => stageOf(w).stage > N).map((w) => `${w} (${stageOf(w).why || stageOf(w).stage})`);

/* ================================================================ the gate's own facts */
/** what each library picture shows: theme/noun → the word a six-year-old Swede says (read on the contact sheets) */
const SHOWS = {
  'body parts/ear': 'öra', 'body parts/eye': 'öga', 'body parts/hand': 'hand', 'body parts/tooth': 'tand', 'shapes/heart': 'hjärta', 'shapes/star': 'stjärna',
  'shapes/moon': 'måne', 'weather/sun': 'sol', 'miscellaneous/house': 'hus', 'classroom/paper': 'lapp', 'post office/letter': 'brev', 'post office/envelope': 'kuvert',
  'post office/stamp': 'frimärke', 'around the house/telephone': 'telefon', 'classroom/tablet': 'surfplatta', 'classroom/computer': 'dator', 'classroom/book': 'bok',
  'activities/photography': 'kamera', 'activities/biking': 'cykla', 'activities/reading': 'läsa', 'activities/painting': 'måla', 'activities/dancing': 'dansa',
  'activities/baking': 'baka', 'forest creatures/rabbit': 'hare', 'farm animals/rabbit': 'kanin', 'forest creatures/squirrel': 'ekorre', 'animals/fox': 'räv',
  'forest creatures/owl': 'uggla', 'forest creatures/mouse': 'mus', 'forest creatures/hedgehog': 'igelkott', 'forest creatures/bear': 'björn', 'farm animals/goat': 'get',
  'farm animals/pig': 'gris', 'farm animals/cow': 'ko', 'farm animals/horse': 'häst', 'farm animals/hen': 'höna', 'farm animals/donkey': 'åsna', 'pets/cat': 'katt',
  'pets/dog': 'hund', 'pets/fish': 'fisk', 'forest creatures/frog': 'groda', 'spring/bird': 'fågel', 'beach/seagull': 'mås', 'forest creatures/ant': 'myra',
  'zoo animals/moose': 'älg', 'camping/forest': 'skog', 'camping/pine_tree': 'gran', 'tree/elm': 'träd', 'camping/lake': 'sjö', 'camping/river': 'å',
  'summer/beach': 'strand', 'beach/wave': 'hav', 'camping/mountain': 'berg', 'camping/rock': 'sten', 'camping/tent': 'tält', 'spring/grass': 'gräs',
  'winter/snowflake': 'snöflinga', 'miscellaneous/leaf': 'löv', 'accessories/beanie': 'mössa', 'accessories/crown': 'krona', 'camping/flashlight': 'ficklampa',
  'toys/balloon': 'ballong', 'desserts and sweets/ice_cream': 'glass', 'vegetables/carrot': 'morot', 'toys/bicycle': 'cykel', 'vehicles/car': 'bil',
  'vehicles/boat': 'båt', 'vehicles/sailboat': 'segelbåt', 'beach/lighthouse': 'fyr', 'toys/kite': 'drake', 'vehicles/bus': 'buss', 'winter/snowman': 'snögubbe',
  'fruits/apple': 'äpple', 'fruits/banana': 'banan', 'bakery/cookie': 'kaka', 'At the Supermarket/cake': 'tårta', 'At the Supermarket/blueberry': 'blåbär',
  'kitchen tools/teapot': 'tekanna', 'music/guitar': 'gitarr', 'accessories/party_hat': 'partyhatt', 'kitchen tools/bowl': 'skål', 'classroom/chair': 'stol',
  'furniture/bed': 'säng', 'flowers/rose': 'ros', 'weather/umbrella': 'paraply', 'At the Supermarket/milk': 'mjölk', 'At the Supermarket/bread': 'bröd',
  'At the Supermarket/cheese': 'ost', 'vegetables/tomato': 'tomat', 'vegetables/cucumber': 'gurka', 'fruits/pear': 'päron', 'At the Supermarket/onion': 'lök',
  'around the house/toothbrush': 'tandborste', 'around the house/toothpaste': 'tandkräm', 'around the house/faucet': 'kran',
  'occupations/construction_worker': 'byggarbetare', 'camping/bear': 'brunbjörn', 'farm animals/sheep': 'får', 'around the house/plate': 'tallrik',
  'At the Supermarket/mushroom': 'svamp', 'emotions/scared': 'rädd', 'emotions/sad': 'ledsen', 'emotions/happy': 'glad',
};
/** a bank word may be a picture's word in another form (the bank names the activity, the food in the plural) */
const WORD_OF = { cykla: 'cykla', 'läsa': 'läsa', 'måla': 'måla', dansa: 'dansa', baka: 'baka' };
/** the pictures refused (a child names them otherwise), Batch SV-A's list and this batch's own */
const REFUSED = ['animals/duck', 'farm animals/duck', 'farm animals/duckling', 'farm animals/ox', 'zoo animals/orangutan', 'At the Supermarket/oil', 'shapes/oval', 'toys/ball',
  'zoo animals/bear', 'farm animals/goose', 'At the Supermarket/bag', 'winter/ice', 'spring/nest', 'At the Supermarket/rice', 'body parts/toe', 'toys/doll', 'body parts/nose',
  'vegetables/potato', 'furniture/dresser', 'toys/domino', 'around the house/hose', 'clothing/boots', 'music/xylophone', 'around the house/vase', 'pets/rabbit', 'vehicles/taxi',
  'clothing/sweater', 'body parts/mouth', 'animals/reindeer', 'christmas/reindeer', 'zoo animals/reindeer', 'kitchen tools/mug',
  // this batch: both library butters read "ost"; the swimmer reads "simma"; the foal reads "häst"
  'At the Supermarket/butter', 'breakfast/butter', 'summer/swimming', 'farm animals/foal',
  // fix round: the striped donkeys read as a zebra; every blueberry picture is one big ball (a ball, a plum)
  'farm animals/donkey', 'animals/donkey', 'At the Supermarket/blueberry', 'fruits/blueberry', 'breakfast/blueberry'];
/** K-738: the picture each sentence is about (the subject the teacher's sentence names) */
const SENT_PIC = { Fisken: 'fisk', Solen: 'sol', Ugglan: 'uggla', Grodan: 'groda', Hunden: 'hund', Draken: 'drake', 'Fågeln': 'fågel', Katten: 'katt', Bilen: 'bil', 'Äpplet': 'äpple',
  Kon: 'ko', 'Snögubben': 'snögubbe', Glassen: 'glass', Ekorren: 'ekorre', Pojken: 'glass', Mormor: 'kaka', Flickan: 'mössa' };
/** K-740: the gate's own judgement: may a child do this without stopping to ask first */
const SHARE_OK = { 'visa-mormor': true, 'bild-teckning': true, 'film-pappa': true, 'ringa-mormor': true, 'saga-platta': true, 'teckning-farmor': true,
  'bild-kompis': false, 'okand-adress': false, 'laskigt': false, 'spel-namn': false, 'ladda-spel': false, 'bild-pa-dig': false };
/** K-742: who, where and what is in each story */
const STORY_F = {
  kanin: { vem: ['kanin', 'ekorre'], var: ['skog', 'gran'], vad: ['mössa', 'morot'] },
  gris: { vem: ['gris', 'mås'], var: ['strand', 'hav'], vad: ['ballong', 'glass'] },
};
/** K-742: what happened (the event, not a detail), the level-1 answer of the vad row */
const STORY_EVENT = { kanin: 'mössa', gris: 'ballong' };
/** K-744: real (fakta) or make-believe (saga), the gate's own */
const BEAR_BOOK = { fisk: 'fakta', 'blåbär': 'fakta', myra: 'fakta', 'snöflinga': 'fakta', 'träd': 'fakta', cykel: 'saga', tekanna: 'saga', 'tårta': 'saga', gitarr: 'saga', bok: 'saga' };
const BEAR_SENT_BOOK = { 'Björnen sover hela vintern.': 'fakta', 'Björnen bakar en tårta.': 'saga', 'Björnen har tjock päls.': 'fakta', 'Björnen åker skidor.': 'saga',
  'Björnen äter blåbär och lingon.': 'fakta', 'Björnen går till skolan.': 'saga', 'Björnungarna föds på vintern.': 'fakta', 'Björnen ringer till sin mormor.': 'saga',
  'Björnen kan klättra i träd.': 'fakta', 'Björnen tar på sig en mössa.': 'saga' };
/** K-743: the order of Guldlock's things, and the three sizes */
const GULDLOCK = ['hus', 'skål', 'stol', 'säng'];
/** G1-734: the words that describe Sam, and the feeling of each moment */
const SAM_FITS = { 'rädd': 1, modig: 1, 'snäll': 1, glad: 1, arg: 0, elak: 0, lat: 0, 'tråkig': 0 };
const SAM_MOMENT = { borjan: 'rädd', mitten: 'ledsen', slut: 'glad' };
/** G1-735: the pictured parts of each saga in order, and the picture that is not in it */
const SAGA_SEQ = { grodan: [['sjö', 'å', 'strand'], 'bil'], draken: [['drake', 'träd', 'måne'], 'båt'] };
const SAGA_TITLE = { grodan: 'Grodan som ville se havet', draken: 'Draken som flög iväg' };
/** G1-739: the right picture of each question */
const Q6 = { 'Vad är Hilda?': 'hare', 'Var står räven?': 'å', 'Vart rusar Hilda?': 'hus', 'Vad har de till sist?': 'kaka', 'Vad är Mira?': 'ko', 'Var står Mira?': 'å', 'Vad äter Mira?': 'ros', 'Vad rider Ali på?': 'häst' };
/** G1-744: saga or fakta (the gate's own reading of each sentence) */
const HARE_OF = {
  'Hugo bakade kakor.': 'saga:kakor', 'Hugo åkte bil till stan.': 'saga:bil', 'Hugo skrev till mormor.': 'saga:brev', 'Hugo var på fest.': 'saga:fest', 'Hugo läste för Lisa.': 'saga:las',
  'Hugo ritade solen.': 'saga:sol', 'Hugo och Lisa dansade.': 'saga:fest', 'Hugo åt blåbär vid ån.': 'saga:blabar', 'På dagen åkte Hugo bil till stan.': 'saga:bil',
  'Lisa och Hugo dansade på festen.': 'saga:fest', 'Mormor och Hugo åt blåbär.': 'saga:blabar', 'Sedan ritade Hugo solen.': 'saga:sol',
  'Harar har stora öron.': 'fakta:oron', 'Harar äter gräs.': 'fakta:gras', 'Harar har päls.': 'fakta:pals', 'Harar har fyra ben.': 'fakta:ben', 'Harar äter bark på vintern.': 'fakta:bark',
  'Harar bor i skogen och på fälten.': 'fakta:bor', 'På vintern äter harar bark.': 'fakta:bark', 'I skogen bor harar.': 'fakta:bor',
  'Harar hör bra.': 'fakta:hor', 'Harar har kort svans.': 'fakta:svans' };
const HARE_KIND = (s) => (HARE_OF[s] ? HARE_OF[s].split(':')[0] : null);
const HARE_GROUP = (s) => (HARE_OF[s] ? HARE_OF[s].split(':')[1] : null);
/** G1-745: which question each fox sentence answers */
const FOX_Q = { 'Räven bor ofta i skogen.': 'bor', 'Räven har rödbrun päls.': 'ser', 'Räven äter sorkar och fåglar.': 'äter', 'Räven jagar oftast när det är mörkt.': null, 'Räven hör bra.': null, 'Räven är släkt med hunden.': null };
/** G1-746: the animal each caption is about */
const CAP_PIC = { Grisen: 'gris', Kon: 'ko', 'Hästen': 'häst', 'Hönan': 'höna', 'Fåret': 'får' };
/** G1-746: the sheep's caption is about the sheep (it says bä), never its coat (a sheep has wool, not päls) */
const CAP_SHEEP = 'Fåret säger bä.';
/** G1-746 level 2: the animals whose caption a child writes (named for sure) */
const WRITE_CAP = ['höna', 'ko', 'gris', 'häst'];
/** G1-745: the sign of «Vad äter räven?» shows no food (an apple says: fruit) */
const NEUTRAL_FOOD = ['tallrik', 'skål'];
/** G1-740: what each starter takes, and the word class of each bank word (the gate's own) */
const TAKES = { 'Jag heter': 'namn', 'Jag är bra på att': 'verb', 'Det bästa jag vet är': 'noun' };
const POS = { cykla: 'verb', 'läsa': 'verb', 'måla': 'verb', dansa: 'verb', baka: 'verb', kakor: 'noun', bananer: 'noun', 'päron': 'noun' };
/** the words a teacher reads for the child on a page (above the page's stage), the gate's own */
const TEACHER_READS = { 'G1-740': ['att'] };
/** G1-742: the describing words are plural forms, so the word after the arrow is a plural noun */
const PLURAL_NOUNS = ['grisar', 'fiskar', 'öron'];
/** K-735 / G1-732: the cue of each rule scene */
const CUE_OF = { listen: 'ora', hand: 'hand', wait: 'timglas', look: 'oga' };
/** G1-750: the starters of the three pictures */
const THREE_START = { borjan: 'Först', mitten: 'Sedan', slutet: 'Sist' };
/** G1-749: the step of each picture */
const STEP_OF = { tandborste: 1, 'tandkräm': 2, tand: 3, kran: 4 };
/** G1-731: the letter families of the letters taught by stage 2 */
const FAMILY_OF = { o: 'runda', a: 'runda', l: 'raka', i: 'raka', r: 'bage', m: 'bage' };
/** the rule of each talk scene (K-735) */
const RULE_SCENE = { lyssna: 'listen', handen: 'hand', tur: 'wait', titta: 'look' };

/** a rhyme: the same letters from the stressed vowel to the end (the gate's own cut) */
function rhymeKey(w) { const x = w.toLowerCase().replace(/[^a-zåäö]/g, ''); const st = stressed(x); return st ? x.slice(st.at) : x; }
/** the syllables of a word: its vowel groups */
const syllables = (w) => (String(w).toLowerCase().match(/[aeiouyåäö]+/g) || []).length;

/* ================================================================ the bank */
function bankFaults(Bk) {
  const f = [];
  // pictures
  for (const [w, p] of Object.entries(Bk.PICS)) {
    const [theme, noun] = [p.slice(0, p.lastIndexOf('/')), p.slice(p.lastIndexOf('/') + 1)];
    if (/\bbw\b/i.test(theme)) f.push(`${w}: ${p} is no colour picture`);
    if (!MANIFEST.themes[theme] || !MANIFEST.themes[theme].nouns[noun]) f.push(`${w}: ${p} is not in the library`);
    if (REFUSED.includes(p)) f.push(`${w}: ${p} is a refused picture`);
    if (!SHOWS[p]) f.push(`${w}: ${p} was never read by the gate`);
    else if (SHOWS[p] !== w) f.push(`${w}: the picture ${p} shows "${SHOWS[p]}"`);
  }
  // texts a child reads, each at its stage
  const S = Bk.STAGE;
  const R = (t, st, where) => { const u = unreadable(t, st); if (u.length) f.push(`${where}: "${t}" is not readable at stage ${st}: ${u.join(', ')}`); };
  for (const w of Bk.COPY_WORDS.concat(Bk.COPY_PAIRS)) R(w, S['G1-731'], 'G1-731 copy');
  for (const p of Bk.POEMS) for (const l of p.lines) R(l, S['G1-736'], 'G1-736 poem ' + p.id);
  for (const st of Bk.STORIES6) { R(st.title, S['G1-739'], 'G1-739'); for (const l of st.lines) R(l, S['G1-739'], 'G1-739 ' + st.id); for (const q of st.q) R(q.q, S['G1-739'], 'G1-739 question'); }
  for (const s of Bk.ME_STARTERS) R(s.split(' ').filter((w) => !(TEACHER_READS['G1-740'] || []).includes(w)).join(' '), S['G1-740'], 'G1-740 starter');
  for (const s of Bk.ME_STARTERS) if (!TAKES[s]) f.push(`G1-740: the starter "${s}" takes nothing the gate knows (no sentence)`);
  for (const x of Bk.ME_BANK) if (POS[x.w] !== x.pos) f.push(`G1-740: ${x.w} filed as ${x.pos}, the gate's word class ${POS[x.w]}`);
  for (const t of Bk.PUPIL_TEXTS) if (!PLURAL_NOUNS.includes(t.add[1])) f.push(`G1-742 ${t.id}: "${t.add[1]}" after the arrow is not a plural noun (the describing words are plural)`);
  if (Bk.SAGAS.length < 2) f.push('G1-735: fewer than two sagas (the copies would not differ)');
  for (const p of Bk.THREE_PARTS) R(p.starter, S['G1-750'], 'G1-750 starter');
  for (const x of Bk.ME_BANK) R(x.w, S['G1-740'], 'G1-740 bank');
  for (const w of Bk.SHOP) R(w, S['G1-741'], 'G1-741 shop');
  for (const w of ['Lista', 'Till', 'Från']) R(w, S['G1-741'], 'G1-741');
  for (const t of Bk.PUPIL_TEXTS) for (const s of t.s) R(s, S['G1-742'], 'G1-742 ' + t.id);
  for (const t of Bk.PUPIL_TEXTS) R(t.add[2], S['G1-742'], 'G1-742 describing word');
  for (const s of Bk.KEY_SENTENCES) R(s, S['G1-743'], 'G1-743');
  for (const x of Bk.HARE_SAGA.concat(Bk.HARE_FACT)) R(x.s, S['G1-744'], 'G1-744');
  for (const w of ['Haren Hugo', 'Harar']) R(w, S['G1-744'], 'G1-744 card');
  R(Bk.FOX.title, S['G1-745'], 'G1-745'); for (const x of Bk.FOX.facts) R(x.s, S['G1-745'], 'G1-745'); for (const q of Bk.FOX.questions) { R(q.text, S['G1-745'], 'G1-745 question'); R(q.color, S['G1-745'], 'G1-745 colour'); }
  R(Bk.FARM.heading, S['G1-746'], 'G1-746'); for (const c of Bk.FARM.captions) R(c.s, S['G1-746'], 'G1-746');
  for (const t of Bk.FIX_TEXTS) for (const l of t.lines) R(l, S['G1-747'], 'G1-747 ' + t.id);
  for (const x of Bk.FACT_STARTERS) R(x.s, S['G1-748'], 'G1-748'); R(Bk.WONDER, S['G1-748'], 'G1-748'); for (const w of Bk.FACT_BANK) R(w, S['G1-748'], 'G1-748 bank');
  R(Bk.BRUSH.title, S['G1-749'], 'G1-749'); for (const s of Bk.BRUSH.steps) R(s.s, S['G1-749'], 'G1-749');
  // K-738: the subject of every sentence is its picture; the level classes have enough sentences of six pictures
  for (const x of Bk.WORD_SENTENCES) { const subj = x.s.split(' ')[0]; if (SENT_PIC[subj] !== x.pic) f.push(`K-738: "${x.s}" stands with ${x.pic}, the gate says ${SENT_PIC[subj] || '?'}`); }
  const n2 = new Set(Bk.WORD_SENTENCES.filter((x) => wordsOf(x.s).length <= 3).map((x) => x.pic)).size, n4 = new Set(Bk.WORD_SENTENCES.filter((x) => wordsOf(x.s).length >= 4 && wordsOf(x.s).length <= 5).map((x) => x.pic)).size;
  if (n2 < 8 || n4 < 8) f.push(`K-738: too few pictures for a level (${n2} short, ${n4} long)`);
  for (const x of Bk.WORD_SENTENCES) if (wordsOf(x.s).length < 2 || wordsOf(x.s).length > 5) f.push(`K-738: "${x.s}" has ${wordsOf(x.s).length} words`);
  // K-740, K-742, K-744: the facts
  for (const s of Bk.SHARE) if (SHARE_OK[s.id] === undefined || SHARE_OK[s.id] !== s.ok) f.push(`K-740: ${s.id} is ${s.ok ? 'okay' : 'stop'} in the bank, the gate says ${SHARE_OK[s.id]}`);
  for (const st of Bk.STORIES_F) {
    const G = STORY_F[st.id]; if (!G) { f.push(`K-742: the gate does not know the story ${st.id}`); continue; }
    for (const [k, b] of [['vem', 'who'], ['var', 'where'], ['vad', 'what']]) {
      if (st[b].right.slice().sort().join() !== G[k].slice().sort().join()) f.push(`K-742 ${st.id}: ${k} right ${st[b].right}, the gate ${G[k]}`);
      for (const p of st[b].foils) if (G.vem.concat(G.var, G.vad).includes(p)) f.push(`K-742 ${st.id}: the foil ${p} is in the story`);
    }
  }
  for (const x of Bk.BEAR) if (BEAR_BOOK[x.pic] !== x.book) f.push(`K-744: ${x.pic} is ${x.book}, the gate says ${BEAR_BOOK[x.pic]}`);
  for (const x of Bk.BEAR_SENT) if (BEAR_SENT_BOOK[x.s] !== x.book) f.push(`K-744: "${x.s}" is ${x.book}, the gate says ${BEAR_SENT_BOOK[x.s]}`);
  // G1-734, G1-735
  for (const w of Bk.SAM.bank.right) if (SAM_FITS[w] !== 1) f.push(`G1-734: ${w} filed as fitting Sam`);
  for (const w of Bk.SAM.bank.wrong) if (SAM_FITS[w] !== 0) f.push(`G1-734: ${w} filed as not fitting Sam`);
  for (const m of Bk.SAM.moments) if (SAM_MOMENT[m.id] !== m.face) f.push(`G1-734: ${m.id} is ${m.face}, the gate says ${SAM_MOMENT[m.id]}`);
  for (const sg of Bk.SAGAS) { const G = SAGA_SEQ[sg.id]; if (!G || G[0].join() !== sg.seq.join() || G[1] !== sg.foil) f.push(`G1-735 ${sg.id}: the sequence ${sg.seq} / ${sg.foil}, the gate ${G ? G[0] + ' / ' + G[1] : '?'}`); if (new Set(sg.seq.concat(sg.foil)).size !== 4) f.push(`G1-735 ${sg.id}: a picture twice`); }
  // G1-736: the rhyme pairs rhyme, the line ends are the rhymes, the syllables of line 1
  for (const p of Bk.POEMS) {
    for (const [a, b] of p.pairs) if (rhymeKey(a) !== rhymeKey(b)) f.push(`G1-736 ${p.id}: ${a} and ${b} do not rhyme`);
    const ends = p.lines.map((l) => wordsOf(l).pop().toLowerCase());
    for (const [a, b] of p.pairs) if (!ends.includes(a.toLowerCase()) || !ends.includes(b.toLowerCase())) f.push(`G1-736 ${p.id}: ${a}/${b} do not end lines`);
    const s1 = wordsOf(p.lines[0]).reduce((n, w) => n + syllables(w), 0);
    if (p.syll.flat().length !== s1) f.push(`G1-736 ${p.id}: line 1 has ${s1} syllables, the bank says ${p.syll.flat().length}`);
  }
  // G1-739: every answer stands in the story, in the line the bank names, and in the level-1 sentences
  for (const st of Bk.STORIES6) for (const q of st.q) {
    if (Q6[q.q] !== q.pics[0]) f.push(`G1-739: ${q.q} → ${q.pics[0]}, the gate says ${Q6[q.q]}`);
    if (!st.l1.includes(q.line)) f.push(`G1-739: the answer to ${q.q} is not in the level-1 text`);
  }
  // G1-741: one bank word for each first letter
  if (new Set(Bk.SHOP.map((w) => w[0])).size !== Bk.SHOP.length) f.push('G1-741: two shop words share a first letter');
  // G1-742: the describing word's place
  for (const t of Bk.PUPIL_TEXTS) if (!wordsOf(t.s[t.add[0]]).includes(t.add[1])) f.push(`G1-742 ${t.id}: no "${t.add[1]}" in sentence ${t.add[0]}`);
  // G1-744: saga sentences tell what happened to Hugo, fact sentences hold for all hares
  for (const x of Bk.HARE_SAGA) if (HARE_KIND(x.s) !== 'saga') f.push(`G1-744: "${x.s}" is no saga sentence`);
  for (const x of Bk.HARE_FACT) if (HARE_KIND(x.s) !== 'fakta') f.push(`G1-744: "${x.s}" is no fact sentence`);
  for (const x of Bk.HARE_FACT) { if (/^Haren\b/.test(x.s)) f.push(`G1-744: the fact "${x.s}" starts with «Haren» (the story card is «Haren Hugo»)`); if (x.pic === 'hare') f.push(`G1-744: the fact "${x.s}" shows the story card's single hare`); }
  { const sh = Bk.FARM.captions.find((c) => c.pic === 'får'); if (sh && sh.s !== CAP_SHEEP) f.push(`G1-746: the sheep's caption is "${sh.s}"`); }
  for (const x of Bk.HARE_SAGA.concat(Bk.HARE_FACT)) if (HARE_GROUP(x.s) && HARE_GROUP(x.s) !== x.g) f.push(`G1-744: "${x.s}" filed in the group ${x.g}, the gate's group ${HARE_GROUP(x.s)}`);
  // G1-745: each question answered by exactly one sentence
  for (const q of ['bor', 'äter', 'ser']) { const n = Bk.FOX.facts.filter((x) => FOX_Q[x.s] === q).length; if (n !== 1) f.push(`G1-745: ${n} sentences answer ${q}`); }
  for (const x of Bk.FOX.facts) if (FOX_Q[x.s] === undefined || FOX_Q[x.s] !== x.q) f.push(`G1-745: "${x.s}" answers ${x.q}, the gate says ${FOX_Q[x.s]}`);
  // G1-746: each caption names its animal
  for (const c of Bk.FARM.captions) if (CAP_PIC[c.s.split(' ')[0]] !== c.pic) f.push(`G1-746: "${c.s}" stands with ${c.pic}`);
  // G1-749: the steps in order
  Bk.BRUSH.steps.forEach((s, k) => { if (STEP_OF[s.pic] !== k + 1) f.push(`G1-749: step ${k + 1} pictured by ${s.pic}`); });
  return f;
}

/* ================================================================ the drawn word equals the data */
const _paths = new Map();
function expectedPaths(text) {
  if (_paths.has(text)) return _paths.get(text);
  const g = letterStrokes.textGlyphs(text);
  const out = [];
  for (const it of g.items) for (const s of it.strokes) out.push(s.d);
  _paths.set(text, out);
  return out;
}

/* ================================================================ the pages */
let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const t0 = Date.now();
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'sv', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  // (BRIEF-3 item 8: the dictation words and answers live on the teacher's page — the checks read it too, cheerio only)
  const tp = (b.extraPages || []).map((x) => x.bodyHtml).join('');
  return { html: b.bodyHtml, gateHtml: b.bodyHtml + (tp ? '<div data-gate-tpage="1">' + tp + '</div>' : ''), meta: b.meta };
}
const picOfSrc = (src) => { const m = /cache\/(?:themes-512|themes)\/([^/]+)\/([^/?]+?)(?:@\dx)?\.(?:png|webp|jpg)/.exec(decodeURIComponent(String(src).replace(/\\/g, '/'))); return m ? m[1] + '/' + m[2] : null; };
/** the pictures a page may show twice (a bear in each row, the sign of a question, a cover) */
const TWICE_OK = { 'K-743': ['björn', 'get', 'skål', 'stol', 'säng'], 'K-744': ['björn'], 'G1-744': ['hare', 'krona'], 'K-735': ['öra', 'hand', 'öga'] };
function pageFaults(id, lv, html, instruction = '') {
  const f = [];
  const [mode, stage] = TYPES[id];
  const $ = cheerio.load(html, null, false);
  const root = $('[data-dk]');
  if (Number(root.attr('data-svb-stage')) !== stage) f.push(`the page says stage ${root.attr('data-svb-stage')}, the gate ${stage}`);
  // förskoleklass: nothing for the child to read
  if (stage === 0 && $('[data-sv-read], [data-sv-sentence]').length) f.push(`a förskoleklass page prints ${$('[data-sv-read], [data-sv-sentence]').length} words for the child to read`);
  // every printed word readable at the page's stage
  $('[data-sv-read], [data-sv-sentence]').each((i, e) => { const tr = $(e).attr('data-svb-teacherreads'); if (tr !== undefined && (TEACHER_READS[id] || []).includes(tr) && $(e).attr('data-sv-read') === tr) return; for (const a of ['data-sv-read', 'data-sv-sentence']) { const v = $(e).attr(a); if (v === undefined) continue; if (!readableAt(v, stage)) f.push(`"${v}" printed for ${a.slice(8)} is not readable at stage ${stage}: ${unreadable(v, stage).join(', ')}`); } });
  // the drawn word equals the data
  $('[data-sv-read]').each((i, e) => {
    const stamp = $(e).attr('data-sv-read');
    const own = $(e).find('svg').first().find('path').toArray().filter((p) => !$(p).attr('data-sv-arc') && !$(p).attr('data-sv-under')).map((p) => $(p).attr('d'));
    const want = expectedPaths(stamp);
    const tail = own.slice(want.length);
    const punct = tail.length ? (expectedPaths(stamp + '.').slice(want.length).join() === tail.join() ? '.' : expectedPaths(stamp + ',').slice(want.length).join() === tail.join() ? ',' : expectedPaths(stamp + '!').slice(want.length).join() === tail.join() ? '!' : expectedPaths(stamp + '?').slice(want.length).join() === tail.join() ? '?' : null) : '';
    if (own.slice(0, want.length).join('|') !== want.join('|') || punct === null) f.push(`the strokes drawn for "${stamp}" are not the word`);
  });
  // pictures: every one read by the gate, none refused, none twice (unless the page shows a thing in sizes or as a sign)
  const seen = new Map();
  $('img').each((i, e) => {
    const p = picOfSrc($(e).attr('src')), w = $(e).attr('data-svb-pic');
    if (!p) { f.push('a picture outside the library'); return; }
    if (REFUSED.includes(p)) f.push(`a refused picture: ${p}`);
    if (!SHOWS[p]) f.push(`a picture the gate never read: ${p}`);
    else if (w && SHOWS[p] !== w) f.push(`the picture stamped ${w} shows ${SHOWS[p]}`);
    if (!$(e).attr('data-svb-signpic')) seen.set(SHOWS[p] || p, (seen.get(SHOWS[p] || p) || 0) + 1);
  });
  for (const [w, n] of seen) if (n > 1 && !(TWICE_OK[id] || []).includes(w)) f.push(`a picture twice on the page (${w})`);
  // closed groups
  $('[data-svb-one]').each((i, e) => { const a = $(e).find('[data-svb-answer]').toArray().map((x) => $(x).attr('data-svb-answer')); const n = a.filter((x) => x === 'right').length; if (n !== 1 || a.length < 2) f.push(`${$(e).attr('data-svb-one')}: ${n} right of ${a.length}`); });
  $('[data-svb-two]').each((i, e) => { const a = $(e).find('[data-svb-answer]').toArray().map((x) => $(x).attr('data-svb-answer')); const n = a.filter((x) => x === 'right').length; if (n !== 2 || a.length !== 4) f.push(`${$(e).attr('data-svb-two')}: ${n} right of ${a.length} (two of four)`); });
  const txt = (sel) => $(sel).toArray().map((e) => $(e).attr(sel.slice(1, -1)));
  // per mode: the answers are the gate's own
  if (mode === 'regler') {
    const rules = $('[data-svb-rule], [data-svb-left]').length;
    if (rules !== 4) f.push(`${rules} rules`);
    if (lv === 2) { const left = txt('[data-svb-left]'), right = $('[data-svb-right]').toArray().map((e) => $(e).find('[data-svb-scene]').attr('data-svb-scene')); if (left.map((r) => RULE_SCENE[r]).slice().sort().join() !== right.slice().sort().join()) f.push('the scenes are not the rules\' scenes'); if (left.every((r, k) => RULE_SCENE[r] === right[k])) f.push('every rule straight across from its scene'); }
    else $('[data-svb-rule]').each((i, e) => { if ($(e).find('[data-svb-scene]').attr('data-svb-scene') !== RULE_SCENE[$(e).attr('data-svb-rule')]) f.push(`rule ${$(e).attr('data-svb-rule')} with another scene`); });
    const cues = $('svg[data-svb-scene]').toArray().map((sv) => { const k = $(sv).attr('data-svb-scene'); const c = $(sv).find('[data-svb-cue]').toArray().map((x) => $(x).attr('data-svb-cue')); if (c.length !== 1) f.push(`the ${k} scene has ${c.length} cues (one)`); else if (c[0] !== CUE_OF[k]) f.push(`the ${k} scene shows the cue ${c[0]}`); return c[0]; });
    if (new Set(cues).size !== cues.length) f.push('two scenes show the same cue');
  }
  if (mode === 'namn') { const L = txt('[data-svb-letter]'); if (L.join('') !== 'abcdefghijklmnopqrstuvwxyzåäö') f.push('the alphabet is not a-ö'); if (lv === 3 && !$('[data-svb-friendrow]').length) f.push('no row for a friend\'s name'); }
  if (mode === 'hand') { if (!/det som barnet berättade/.test($('[data-sv-teacher], [data-gate-tpage]').text())) f.push('the teacher\'s part: the friend asks about what the child told'); if (lv === 3 && !$('[data-svb-thumbjoin]').length) f.push('level 3: the thumb\'s row is not joined to the thumb'); const open = $('[data-svb-open="1"]').length; if (open !== (lv === 1 ? 3 : 5)) f.push(`${open} open fingers`); if (lv === 1 && $('[data-svb-finger-sign="nar"]').attr('data-svb-open') !== '0') f.push('level 1: när is open'); if (lv === 3 && $('[data-svb-fingerwrite]').length !== 5) f.push('level 3: not a row in every finger'); }
  if (mode === 'ordrad') {
    const cells = $('[data-svb-sent]').toArray();
    if (cells.length !== 6) f.push(`${cells.length} sentences`);
    const n = cells.map((e) => wordsOf($(e).attr('data-svb-sent')).length);
    cells.forEach((e, k) => { const s = $(e).attr('data-svb-sent'); if (Number($(e).attr('data-svb-words')) !== n[k]) f.push(`"${s}" stamped ${$(e).attr('data-svb-words')} words`); if ($(e).find('[data-svb-wordbox]').length <= n[k]) f.push(`"${s}": no more boxes than words`); if (SENT_PIC[s.split(' ')[0]] !== $(e).find('img').attr('data-svb-pic')) f.push(`"${s}" beside another picture`); });
    if (lv === 1 && n.some((x) => x > 3)) f.push('level 1 with a sentence of more than three words');
    if (lv === 2 && n.some((x) => x < 4)) f.push('level 2 with a sentence of fewer than four words');
    if (lv === 3) { const mx = Math.max(...n); if (n.filter((x) => x === mx).length !== 1) f.push('level 3: two longest sentences'); cells.forEach((e, k) => { if (($(e).attr('data-svb-answer') === 'right') !== (n[k] === mx)) f.push('level 3: the longest stamped wrong'); }); }
    // the sentences are never printed for the child (the teacher reads them)
    if ($('[data-sv-read]').length) f.push('a sentence printed for the child');
  }
  if (mode === 'meddelande') { const s = $('[data-svb-situation]').length, m = txt('[data-svb-means]'); if (s !== 3) f.push(`${s} situations`); if (m.length !== (lv === 1 ? 3 : 6)) f.push(`${m.length} ways`); if (lv === 1 && m.slice().sort().join() !== 'lapp,prata,telefon') f.push('level 1 ways ' + m); if (lv === 3 && !$('[data-svb-bubble]').length) f.push('no speech bubble'); }
  if (mode === 'dela') {
    const cards = $('[data-svb-share]').toArray();
    if (cards.length !== (lv === 1 ? 4 : lv === 2 ? 8 : 6)) f.push(`${cards.length} situations`);
    for (const e of cards) { const sid = $(e).attr('data-svb-share'); if (SHARE_OK[sid] === undefined) f.push('an unknown situation ' + sid); const right = $(e).find('[data-svb-answer="right"]').attr('data-svb-colorbox'); if (right !== (SHARE_OK[sid] ? 'grön' : 'röd')) f.push(`${sid}: the right box is ${right}`); }
    if (lv === 3 && $('[data-svb-instead]').length !== 2) f.push('level 3: not two boxes for what to do instead');
    if (lv === 3 && cards.filter((e) => !SHARE_OK[$(e).attr('data-svb-share')]).length < 2) f.push('level 3: fewer than two red situations');
    if (!/säg nej och berätta för en vuxen/.test($('[data-sv-teacher], [data-gate-tpage]').text())) f.push('the safety line (never to a stranger: say no and tell a grown-up) is not in the teacher\'s part');
    if (!/stanna och fråga först, eller berätta för en vuxen/.test($('[data-sv-teacher], [data-gate-tpage]').text())) f.push('the teacher\'s part does not say «stanna och fråga först, eller berätta för en vuxen»');
    if (instruction && lv < 3 && !/Ska du stanna och fråga först, eller berätta för en vuxen\?/.test(instruction)) f.push('the instruction does not ask «Ska du stanna och fråga först, eller berätta för en vuxen?»');
    if (/vill ett spel något av dig/.test($('[data-sv-teacher], [data-gate-tpage]').text())) f.push('«vill ett spel något av dig»');
    if (instruction && !/^Lyssna när din lärare läser om bilden/.test(instruction)) f.push('the instruction does not start with the teacher\'s reading');
  }
  if (mode === 'framsida') {
    if (!$('[data-svb-cover]').length) f.push('no cover');
    for (const p of ['titel', 'forfattare', 'illustrator']) if ($('[data-svb-cover] [data-svb-part="' + p + '"]').length !== 1) f.push('the cover has no ' + p);
    if (lv === 1) { const c = { titel: 'rött', forfattare: 'blått', illustrator: 'grönt' }; $('[data-svb-colorbox]').each((i, e) => { if ($(e).attr('data-svb-answer-color') !== c[$(e).attr('data-svb-colorbox')]) f.push('an arrow box with the wrong colour'); }); if ($('[data-svb-colorbox]').length !== 3) f.push('not three arrow boxes'); }
    if (lv === 3 && !$('[data-svb-owncover]').length) f.push('level 3 without a cover of one\'s own');
  }
  if (mode === 'vemvar') {
    const story = $('[data-sv-teacher], [data-gate-tpage]').text(); const sid = /Kaninen och mössan/.test(story) ? 'kanin' : /Grisen och ballongen/.test(story) ? 'gris' : null;
    if (!sid) f.push('the teacher\'s part holds no known story');
    $('[data-svb-row]').each((i, e) => { const k = $(e).attr('data-svb-row'); $(e).find('[data-svb-option]').each((j, o) => { const p = $(o).attr('data-svb-option'), r = $(o).attr('data-svb-answer') === 'right'; if (sid && r !== STORY_F[sid][k].includes(p)) f.push(`${k}: ${p} stamped ${r ? 'right' : 'wrong'}`); }); });
    if (lv < 3 && $('[data-svb-option]').length !== 12) f.push('not four pictures a row');
    if (lv === 1 && sid) { const r = $('[data-svb-row="vad"] [data-svb-answer="right"]').attr('data-svb-option'); if (r !== STORY_EVENT[sid]) f.push(`level 1: the event of «Vad hände?» is ${r}, the story's event ${STORY_EVENT[sid]}`); }
    if (lv === 3 && $('[data-svb-draw]').length !== 3) f.push('level 3: not three boxes to draw in');
  }
  if (mode === 'sagotre') {
    if (lv === 1) { const cut = txt('[data-svb-cutsize]'); if (cut.join() === 'liten,mellan,stor') f.push('the goats are cut in order already'); if (txt('[data-svb-gluesize]').join() !== 'liten,mellan,stor') f.push('the glue boxes are not small to big'); const gs = $('[data-svb-gluesize]').toArray().map((e) => $(e).attr('style')); if (new Set(gs).size !== 1) f.push('the glue boxes are not of one size (the size would tell)'); if (!$('[data-svb-label="mellanstor"]').length) f.push('no «mellanstor»'); }
    if (lv === 2) { if ($('[data-svb-owner]').length !== 9) f.push('not nine things'); if ($('[data-svb-bearsign]').length !== 3) f.push('not three bears'); }
    if (lv === 3) { const o = txt('[data-svb-order]').map(Number); const shown = $('[data-svb-number] img').toArray().map((e) => $(e).attr('data-svb-pic')); shown.forEach((p, k) => { if (GULDLOCK.indexOf(p) + 1 !== o[k]) f.push(`${p} stamped ${o[k]}`); }); if (shown.join() === GULDLOCK.join()) f.push('the pictures are in order already'); }
  }
  if (mode === 'faktasaga') {
    if ($('[data-svb-book="fakta"] img[data-svb-pic="björn"]').length || !$('[data-svb-book="fakta"] img[data-svb-pic="brunbjörn"]').length) f.push('the fact book shows the story book\'s teddy');
    if (lv < 3) $('[data-svb-bear]').each((i, e) => { const p = $(e).attr('data-svb-bear'); if (BEAR_BOOK[p] !== $(e).attr('data-svb-book-answer')) f.push(`${p} stamped ${$(e).attr('data-svb-book-answer')}`); });
    else { const sents = ($('[data-sv-teacher], [data-gate-tpage]').text().match(/\d\. ([^.]+\.)/g) || []).map((x) => x.replace(/^\d\. /, '')); $('[data-svb-sentrow]').each((i, e) => { const s = sents[i]; const r = $(e).find('[data-svb-answer="right"]').find('[data-svb-minibook]').attr('data-svb-minibook'); if (BEAR_SENT_BOOK[s] !== r) f.push(`"${s}": the right book is ${r}`); }); }
  }
  if (mode === 'personer') {
    if (/ändrades/.test($.root().text() + instruction)) f.push('«ändrades» about a person');
    if (lv === 3 && !$('[data-svb-label="Först var Sam … men till sist …"]').length) f.push('level 3 without «Först var Sam … men till sist …»');
    $('[data-svb-bankword]').each((i, e) => { const w = $(e).attr('data-svb-bankword'); if (SAM_FITS[w] === undefined || String(SAM_FITS[w]) !== $(e).attr('data-svb-fits')) f.push(`${w} stamped fits ${$(e).attr('data-svb-fits')}`); });
    const n = $('[data-svb-bankword]').length; if (n !== (lv === 1 ? 4 : lv === 2 ? 6 : 8)) f.push(`${n} words in the bank`);
    $('[data-svb-moment]').each((i, e) => { if (SAM_MOMENT[$(e).attr('data-svb-moment')] !== $(e).attr('data-svb-moment-face')) f.push('a moment with the wrong feeling'); });
  }
  if (mode === 'aterberatta') {
    if (/\bsag(a|an|or)\b/i.test($('[data-sv-teacher], [data-gate-tpage]').text() + ' ' + instruction)) f.push('«saga» about a story (G1-735 tells berättelser)');
    const story = $('[data-sv-teacher], [data-gate-tpage]').text(); const sid = Object.keys(SAGA_SEQ).find((k) => story.includes(SAGA_TITLE[k]));
    const cut = txt('[data-svb-cutpic]');
    if (!sid) f.push('the teacher\'s part holds no known saga');
    else { const [seq, foil] = SAGA_SEQ[sid]; const want = lv === 1 ? seq : lv === 2 ? seq.concat(foil) : seq.slice(0, 2); if (cut.slice().sort().join() !== want.slice().sort().join()) f.push(`the pictures to cut ${cut}`); if (cut.filter((p) => seq.includes(p)).join() === seq.filter((p) => cut.includes(p)).join()) f.push('the pictures to cut are in order already'); }
  }
  if (mode === 'dikt') {
    const lines = txt('[data-svb-poemline]'); if (lines.length !== 4) f.push(`${lines.length} lines`);
    $('[data-svb-rhyme]').each((i, e) => { const w = $(e).attr('data-sv-read'); const others = $('[data-svb-rhyme="' + $(e).attr('data-svb-rhyme') + '"]').toArray().map((x) => $(x).attr('data-sv-read')).filter((x) => x !== w); if (others.length && !others.every((o) => rhymeKey(o) === rhymeKey(w))) f.push(`${w} stamped a rhyme of ${others}`); });
    if (lv === 1 && $('[data-svb-bold]').length !== $('[data-svb-rhyme]').length) f.push('level 1: the bold words are not the rhymes');
    if (lv !== 1 && $('[data-svb-bold]').length) f.push('bold words after level 1');
    if (lv === 3 && $('[data-svb-gapword]').length !== 1) f.push('level 3 without the missing rhyme');
  }
  if (mode === 'berattelse') {
    $('[data-svb-one]').each((i, e) => { const q = $(e).attr('data-svb-one'); const r = $(e).find('[data-svb-answer="right"]').attr('data-svb-option'); if (Q6[q] !== r) f.push(`${q}: the right picture is ${r}`); });
    const n = (($('[data-svb-story]').attr('data-sv-sentence') || '').match(/[.!?]/g) || []).length; if (n !== (lv === 1 ? 6 : 10)) f.push(`the story has ${n} sentences`);
    if (lv === 3 && $('[data-svb-answerline]').length !== 4) f.push('level 3: not four answer lines');
  }
  if (mode === 'ommig') {
    $('[data-svb-bankfor]').each((i, e) => { const st = $(e).attr('data-svb-bankfor'); const want = TAKES[st]; if (!want) f.push(`a bank under "${st}", a starter the gate does not know`); $(e).find('[data-svb-bankword]').each((j, x) => { const w = $(x).attr('data-svb-bankword'); if (POS[w] !== want) f.push(`"${st} ${w}" does not make a sentence (word class ${POS[w]}, the starter takes ${want})`); }); });
    $('[data-svb-starter]').each((i, e) => { if (!TAKES[$(e).attr('data-svb-starter')]) f.push(`the starter "${$(e).attr('data-svb-starter')}" makes no sentence`); });
  }
  if (mode === 'lista') { if (lv === 1) { const L = txt('[data-svb-firstletter]'); if (L.length !== 6 || L.some((x) => !B.SHOP.some((w) => w[0] === x))) f.push('level 1 first letters ' + L); } else if ($('[data-svb-firstletter]').length) f.push('a first letter after level 1'); }
  if (mode === 'lagga') {
    const at = Number($('[data-svb-practice]').attr('data-svb-stop')); const sents = $('[data-svb-sentence-at]').toArray();
    sents.forEach((e, i) => { const s = $(e).find('[data-sv-sentence]').toArray().map((x) => $(x).attr('data-sv-sentence')).join(' '); if (i === at && /[.!?]$/.test(s)) f.push('the missing full stop is there'); if (i !== at && !/[.!?]$/.test(s)) f.push(`sentence ${i} has no full stop`); });
    if (at >= sents.length - 1) f.push('the missing full stop is the last');
    if (lv >= 2 && $('[data-svb-insert]').length !== 1) f.push('no insertion arrow');
    if (lv === 1 && $('[data-svb-insert]').length) f.push('an insertion arrow on level 1');
    if ($('[data-svb-check]').length !== (lv === 1 ? 3 : 4)) f.push('the checklist');
  }
  if (mode === 'tangent') { const keys = txt('[data-svb-key]'); for (const L of 'QWERTYUIOPÅASDFGHJKLÖÄZXCVBNM.') if (!keys.includes(L)) f.push('no key ' + L); if (keys.filter((k) => k === 'skift').length !== 2 || !keys.includes('mellanslag')) f.push('no shift or space'); }
  if (mode === 'sortera') {
    $('[data-svb-strip]').each((i, e) => { const s = $(e).attr('data-svb-strip'); if (HARE_KIND(s) !== $(e).attr('data-svb-kind')) f.push(`"${s}" stamped ${$(e).attr('data-svb-kind')}`); });
    const n = $('[data-svb-strip]').length; if (n !== (lv === 2 ? 7 : 5)) f.push(`${n} sentences`);
    for (const k of ['saga', 'fakta']) { const m = $(`[data-svb-strip][data-svb-kind="${k}"]`).length; if (m > 5) f.push(`${m} ${k} strips (five at most a side)`); }
    const first = (k) => $(`[data-svb-strip][data-svb-kind="${k}"]`).toArray().map((e) => $(e).attr('data-svb-strip').split(' ')[0]);
    if (first('saga').every((w) => w === 'Hugo') || first('fakta').every((w) => w === 'Harar')) f.push('the first word sorts the page (every story strip starts with Hugo or every fact strip with Harar)');
    if (/Saga|saga/.test($('[data-svb-sortcard]').text() + $('[data-svb-ownsentence]').text())) f.push('a saga card on the story-or-fact page');
    $('[data-svb-stripkind="fakta"]').each((i, e) => { const s = $(e).find('[data-svb-strip]').attr('data-svb-strip') || ''; if (/^Haren\b/.test(s)) f.push(`a fact strip starts with «Haren»: ${s}`); $(e).find('img[data-svb-pic="hare"]').each((j, im) => { if (!$(im).closest('[data-svb-hares="3"]').length) f.push('a fact strip shows the story card\'s single hare'); }); });
    const groups = $('[data-svb-strip]').toArray().map((e) => HARE_GROUP($(e).attr('data-svb-strip'))); if (new Set(groups).size !== groups.length) f.push('two strips say the same thing (' + groups.join(',') + ')');
  }
  if (mode === 'faktatext') { if ($('[data-svb-q="äter"] img').length || $('[data-svb-q="äter"] svg[data-svb-sign="mat"]').length !== 1) f.push('the sign of «Vad äter räven?» is not the plate with knife and fork'); $('[data-svb-fact]').each((i, e) => { const s = $(e).attr('data-svb-fact'); if ((FOX_Q[s] || '') !== ($(e).attr('data-svb-answers') || '')) f.push(`"${s}" stamped as answering ${$(e).attr('data-svb-answers')}`); }); if ($('[data-svb-fact]').length !== (lv === 1 ? 4 : 6)) f.push('the number of sentences'); for (const q of ['bor', 'äter', 'ser']) if ($('[data-svb-answers="' + q + '"]').length !== 1) f.push(`not one answer to ${q}`); }
  if (mode === 'bildtext') { if (lv === 2) { const m = $('[data-svb-missing]').attr('data-svb-missing'); if (!WRITE_CAP.includes(m)) f.push(`the caption to write is for ${m}`); } $('[data-svb-paircap]').each((i, e) => { const s = $(e).find('[data-sv-sentence]').attr('data-sv-sentence'); if (CAP_PIC[s.split(' ')[0]] !== $(e).attr('data-svb-paircap')) f.push(`"${s}" stamped for ${$(e).attr('data-svb-paircap')}`); }); }
  if (mode === 'lasfixare') { const u = $('[data-svb-under]').toArray().map((e) => $(e).attr('data-sv-read')); const rows = txt('[data-svb-hardrow]'); if (u.slice().sort().join() !== rows.slice().sort().join()) f.push('the underlined words are not the rows'); if (u.length !== (lv === 1 ? 3 : 4)) f.push(`${u.length} underlined words`); }
  if (mode === 'bildinstr') { $('[data-svb-stepno]').each((i, e) => { const p = $(e).closest('div').find('img').attr('data-svb-pic') || $(e).parent().find('img').attr('data-svb-pic'); if (p && STEP_OF[p] !== Number($(e).attr('data-svb-stepno'))) f.push(`${p} stamped step ${$(e).attr('data-svb-stepno')}`); }); if (lv === 3 && !$('[data-svb-missingstep]').length) f.push('level 3 without the missing step'); if (lv === 3 && $('[data-svb-dot]').length) f.push('level 3 with dots (the task asks for numbers only)'); }
  if (mode === 'handstil') { if (/Alla bokstäver blir lika höga|skrivs på samma sätt/.test($('[data-sv-teacher], [data-gate-tpage]').text())) f.push('the teacher\'s part says every letter is as tall (l is not) or written alike'); $('[data-svb-lane]').each((i, e) => { const L = $(e).attr('data-svb-lane'); if (!FAMILY_OF[L]) f.push('a letter not taught by stage 2: ' + L); const fam = $(e).closest('[data-svb-family]').attr('data-svb-family'); if (fam !== 'all' && FAMILY_OF[L] !== fam) f.push(`${L} in the family ${fam}`); }); }
  if (mode === 'tre') {
    const parts = txt('[data-svb-three]'); if (parts.join() !== 'borjan,mitten,slutet') f.push('the three pictures are not början, mitten, slutet: ' + parts);
    if ($('[data-svb-part3]').length !== 3) f.push('not three picture boxes');
    const st = $('[data-svb-partstarter]').toArray().map((e) => [$(e).attr('data-svb-partstarter'), $(e).attr('data-svb-starter')]);
    if (lv === 1 && (st.length || $('[data-svb-partword]').length !== 3)) f.push('level 1: one row a picture, no starter');
    if (lv > 1) { if (st.length !== 3 || st.some(([p, w]) => THREE_START[p] !== w)) f.push('the starters of the pictures ' + st.map((x) => x.join(':'))); const rows = $('[data-svb-partrows] [data-svb-write]').length; if (rows !== 6) f.push(`${rows} rows after the starters`); const lw = $('[data-svb-partrows] [data-svb-write] svg').first().attr('width'); if (lv === 3 && !(Number(lw) > 360)) f.push(`level 3 lines ${lw} px (longer than level 2: two sentences)`); }
    if ($('[data-svb-part3]').toArray().some((e) => !$(e).attr('data-svb-landscape'))) f.push('a picture box not marked landscape');
  }
  // the instruction: a förskoleklass instruction asks the child to read nothing
  if (stage === 0 && /\bLäs\b/.test(instruction)) f.push('a förskoleklass instruction asks the child to read');
  return f;
}
/** pooled measures for the tells */
function collect(id, lv, html, acc) {
  const $ = cheerio.load(html, null, false);
  const add = (k, v) => (acc[k] = acc[k] || []).push(v);
  const [mode] = TYPES[id];
  $('[data-svb-one]').each((i, e) => { const a = $(e).find('[data-svb-answer]').toArray(); const k = a.findIndex((x) => $(x).attr('data-svb-answer') === 'right'); for (let j = 0; j < a.length; j++) add(`pos${j}of${a.length}`, k === j ? 1 : 0); });
  $('[data-svb-two]').each((i, e) => { $(e).find('[data-svb-answer]').each((j, x) => add('twoPos' + j, $(x).attr('data-svb-answer') === 'right' ? 1 : 0)); });
  if (mode === 'dela') { const c = $('[data-svb-share]').toArray(); add('okCount' + c.length, c.filter((e) => $(e).attr('data-svb-ok') === '1').length); c.forEach((e, k) => add('okSlot' + k, $(e).attr('data-svb-ok') === '1' ? 1 : 0)); }
  if (mode === 'faktasaga' && lv < 3) $('[data-svb-bear]').each((i, e) => add('bearSlot' + i, $(e).attr('data-svb-book-answer') === 'fakta' ? 1 : 0));
  if (mode === 'sortera') { const s = $('[data-svb-strip]').toArray(); add('sagaCount' + s.length, s.filter((e) => $(e).attr('data-svb-kind') === 'saga').length); s.forEach((e, k) => add('stripSaga' + k, $(e).attr('data-svb-kind') === 'saga' ? 1 : 0)); }
  if (mode === 'framsida') add('authorFirst', $('[data-svb-cover] [data-svb-part]').toArray().map((e) => $(e).attr('data-svb-part')).filter((p) => p !== 'titel')[0] === 'forfattare' ? 1 : 0);
  if (mode === 'personer') { const w = $('[data-svb-bankword]').toArray(); w.forEach((e, k) => add('bankFits' + k, $(e).attr('data-svb-fits') === '1' ? 1 : 0)); const fc = $('[data-svb-faces] img').toArray().map((e) => $(e).attr('data-svb-pic')); ['rädd', 'ledsen', 'glad'].forEach((f, k) => add('faceStraight', fc[k] === f ? 1 : 0)); }
  if (mode === 'lagga') add('stopAt' + $('[data-svb-sentence-at]').length + '_' + $('[data-svb-practice]').attr('data-svb-stop'), 1);
  if (mode === 'ordrad' && lv === 3) $('[data-svb-sent]').each((i, e) => add('longSlot' + i, $(e).attr('data-svb-answer') === 'right' ? 1 : 0));
  if (mode === 'sagotre' && lv === 1) txt$($, '[data-svb-cutsize]').forEach((s, k) => add('goatBig' + k, s === 'stor' ? 1 : 0));
  if (mode === 'bildinstr') $('[data-svb-stepno]').each((i, e) => add('stepStraight', Number($(e).attr('data-svb-stepno')) === i + 1 ? 1 : 0));
  if (mode === 'regler' && lv === 2) { const left = txt$($, '[data-svb-left]'), right = $('[data-svb-right]').toArray().map((e) => $(e).attr('data-svb-right')); left.forEach((r, k) => add('ruleStraight', r === right[k] ? 1 : 0)); }
  if (mode === 'bildtext' && lv < 3) { const p = txt$($, '[data-svb-pairpic]'), c = txt$($, '[data-svb-paircap]'); p.forEach((x, k) => add('capStraight', x === c[k] ? 1 : 0)); }
  if (mode === 'faktatext') $('[data-svb-fact]').each((i, e) => add('factAnswerSlot' + i, $(e).attr('data-svb-answers') ? 1 : 0));
}
const txt$ = ($, sel) => $(sel).toArray().map((e) => $(e).attr(sel.slice(1, -1)));
function tellFaults(acc) {
  const f = [];
  const share = (k) => (acc[k] && acc[k].length ? acc[k].reduce((a, b) => a + b, 0) / acc[k].length : null);
  const inRange = (k, lo, hi) => { const s = share(k); if (s !== null && acc[k].length >= 30 && (s < lo || s > hi)) f.push(`${k} ${(s * 100).toFixed(1)} % (${(lo * 100).toFixed(0)}-${(hi * 100).toFixed(0)})`); };
  for (const k of Object.keys(acc)) {
    const m = /^pos(\d)of(\d)$/.exec(k); if (m) { const n = Number(m[2]); inRange(k, 1 / n - 0.13, 1 / n + 0.13); }
    if (/^twoPos\d$/.test(k)) inRange(k, 0.35, 0.65);
    if (/^okSlot\d$/.test(k) || /^bearSlot\d$/.test(k) || /^stripSaga\d+$/.test(k) || /^bankFits\d$/.test(k)) inRange(k, 0.28, 0.72);
    if (/^longSlot\d$/.test(k)) inRange(k, 0.06, 0.3);
    if (/^goatBig\d$/.test(k)) inRange(k, 0.2, 0.47);
    if (/^factAnswerSlot\d$/.test(k)) inRange(k, 0.25, 0.85);
    if (/^(okCount|sagaCount)\d+$/.test(k) && acc[k].length >= 30 && new Set(acc[k]).size < 2) f.push(`${k}: the same count on every page (${acc[k][0]})`);
  }
  inRange('authorFirst', 0.35, 0.65);
  inRange('faceStraight', 0, 0.5); inRange('stepStraight', 0, 0.45); inRange('ruleStraight', 0, 0.4); inRange('capStraight', 0, 0.45);
  // the missing full stop: not always the same sentence
  const stops = Object.keys(acc).filter((k) => k.startsWith('stopAt')), sN = stops.reduce((a, k) => a + acc[k].length, 0);
  for (const k of stops) if (sN >= 30 && acc[k].length / sN > 0.6) f.push(`${k} ${(acc[k].length / sN * 100).toFixed(1)} % of the pages`);
  return f;
}

/* ================================================================ main */
(async () => {
  // 1. registry
  for (const id of IDS) {
    const t = loadType(id);
    ok(JSON.stringify(t.onlyLocales) === '["sv"]', `${id}: onlyLocales ${JSON.stringify(t.onlyLocales)}`);
    ok(t.gradeBand === (id.startsWith('K-') ? 'K' : 'G1'), `${id}: grade band ${t.gradeBand}`);
    for (const other of ['en', 'de', 'no', 'da']) { let refused = false; try { t.build({ theme: null, difficulty: 2, locale: other, unit: null }, { rng: makeRng('x'), variant: 1 }); } catch (e) { refused = true; } ok(refused, `${id}: builds a ${other} page`); }
    const s = resolveStrings(id, 'sv', t);
    ok(s.source === 'locale', `${id}: no Swedish title and instruction`);
    ok(s.title.length <= 70 && (!s.printTitle || s.printTitle.length <= 70), `${id}: the title has ${s.title.length} characters (70 at most)`);
    const ins = [];
    for (const lv of [1, 2, 3]) for (const L of ['sv', 'en']) { let x; try { x = withLevelInstruction(resolveStrings(id, L, t), id, lv, L); } catch (e) { x = null; } ok(x && x.instruction && x.instruction.length > 20, `${id} L${lv}: no ${L} level instruction`); if (L === 'sv' && x) ins.push(x.instruction); }
    ok(new Set(ins).size >= 2, `${id}: the levels share one instruction`);
  }
  // 2. bank
  const bf = bankFaults(B);
  ok(!bf.length, 'bank: ' + bf.slice(0, 14).join(' | '));
  // 3 + 4. pages and tells
  const pools = {}, sigs = {};
  let built = 0;
  for (const id of IDS) {
    const t = loadType(id);
    for (const lv of [1, 2, 3]) {
      const acc = {}, seen = new Set();
      const instr = withLevelInstruction(resolveStrings(id, 'sv', t), id, lv, 'sv').instruction;
      for (let s = 1; s <= SEEDS; s++) {
        let pg; try { pg = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message}`); continue; }
        built++;
        const pf = pageFaults(id, lv, pg.gateHtml, instr);
        ok(!pf.length, `${id} L${lv} seed ${s}: ${pf.slice(0, 4).join(' | ')}`);
        collect(id, lv, pg.html, acc);
        // distinct DECKS: the child's page + the teacher's page (BRIEF-3 item 8 moved what the teacher reads aloud there —
        // G1-738's instructions are the whole of its variety; the scene the child draws on is one page by design)
        seen.add(crypto.createHash('sha1').update(pg.gateHtml).digest('hex'));
        if (s === 1) { pools[id + lv] = pg; pg.instruction = instr; const $s = cheerio.load(pg.html, null, false); sigs[id + lv] = $s('[data-svb-zone], [data-svb-part], [data-svb-q], [data-svb-row]').toArray().map((e) => Object.keys(e.attribs).filter((a) => a.startsWith('data-svb-')).join('.')).join(',') + '|' + ['[data-svb-draw]', '[data-svb-write]', '[data-sv-read]', '[data-svb-answer]', 'img', '[data-svb-tick]', '[data-svb-glue]'].map((q) => $s(q).length).join('.'); }
      }
      // G1-742: copy 1 and copy 2 of a level never print one text (a class hands out two copies)
      if (id === 'G1-742') { const px = (s) => cheerio.load(buildPage(t, lv, s).html, null, false)('[data-svb-practice]').attr('data-svb-practice'); ok(px(1) !== px(2), `${id} L${lv}: copies 1 and 2 print one text`); }
      const tf = tellFaults(acc);
      ok(!tf.length, `${id} L${lv} tells: ${tf.join(' | ')}`);
      const dmin = Math.min(SEEDS, DMIN[id] !== undefined ? DMIN[id] : 20);
      ok(seen.size >= dmin, `${id} L${lv}: only ${seen.size} distinct pages in ${SEEDS} (at least ${dmin})`);
    }
    ok(new Set([1, 2, 3].map((lv) => sigs[id + lv] + withLevelInstruction(resolveStrings(id, 'sv', t), id, lv, 'sv').instruction)).size === 3, `${id}: the three levels do not differ`);
    process.stdout.write(id + ' ');
  }
  console.log(`\nbuild sweep: ${built} pages (${SEEDS} seeds a level), ${((Date.now() - t0) / 1000).toFixed(0)} s`);

  // 6. poisons (bank, page, tells, parser), each against a clean control
  let killed = 0, poisons = 0;
  const clean = (name, faults) => { poisons++; if (!faults.length) killed++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON) {
    const clone = (o) => JSON.parse(JSON.stringify(o));
    clean('PB0 the bank as it is', bankFaults(B));
    const PB = (name, spoil, re) => { const b = clone(B); spoil(b); judge(name, bankFaults(b), re); };
    PB('PB1 a refused picture (the butter that reads ost)', (b) => { b.PICS.smör = 'At the Supermarket/butter'; }, /refused picture/);
    PB('PB2 a picture under another word', (b) => { b.PICS.räv = 'forest creatures/squirrel'; }, /shows "ekorre"/);
    PB('PB3 a black-and-white picture', (b) => { b.PICS.mus = 'animals bw/mouse'; }, /no colour picture/);
    PB('PB4 a doubled consonant in a stage-9 text (katten)', (b) => { b.FOX.facts[4].s = 'Katten hör bra.'; }, /"Katten hör bra\." is not readable at stage 9/);
    PB('PB5 en (a short vowel) in a stage-9 text', (b) => { b.BRUSH.steps[0].s = 'Ta en tandborste.'; }, /"en"|en \(/);
    PB('PB6 an untaught letter at stage 4 (v in a ramsa)', (b) => { b.POEMS[0].lines[1] = 'Lisa vilar på stolen.'; }, /not readable at stage 4/);
    PB('PB7 a short vowel nobody confirmed (Tim)', (b) => { b.STORIES6[0].lines[0] = 'Haren Tim är ute.'; }, /Tim/);
    PB('PB8 a pair that does not rhyme', (b) => { b.POEMS[1].pairs[1] = ['rosen', 'musen']; }, /do not rhyme/);
    PB('PB9 a K-738 sentence with the wrong picture', (b) => { b.WORD_SENTENCES[0].pic = 'sol'; }, /stands with sol/);
    PB('PB10 a K-738 sentence of six words', (b) => { b.WORD_SENTENCES.push({ s: 'Katten sitter på den röda mattan.', pic: 'katt' }); }, /has 6 words/);
    PB('PB11 a screen situation flipped', (b) => { b.SHARE.find((s) => s.id === 'laskigt').ok = true; }, /laskigt is okay/);
    PB('PB12 a bear picture in the wrong book', (b) => { b.BEAR[0].book = 'saga'; }, /fisk is saga/);
    PB('PB13 a foil that is in the story', (b) => { b.STORIES_F[0].who.foils[0] = 'ekorre'; }, /the foil ekorre is in the story/);
    PB('PB14 a fact sentence with Hugo', (b) => { b.HARE_FACT.push({ s: 'Hugo har päls.', pic: null }); }, /is no fact sentence/);
    PB('PB15 two fox sentences answer one question', (b) => { b.FOX.facts[4] = { s: 'Räven bor i en lya.', q: 'bor' }; }, /sentences answer bor|answers bor|not readable/);
    PB('PB16 a caption beside another animal', (b) => { b.FARM.captions[0].pic = 'ko'; }, /stands with ko/);
    PB('PB17 the tooth-brushing steps swapped', (b) => { const s = b.BRUSH.steps; [s[1], s[2]] = [s[2], s[1]]; }, /step 2 pictured by tand/);
    PB('PB18 a saga picture sequence the gate does not hold', (b) => { b.SAGAS[0].seq = ['snöflinga', 'löv', 'träd']; }, /the sequence/);
    PB('PB19 a word that fits Sam filed as not fitting', (b) => { b.SAM.bank.wrong.push('modig'); }, /modig filed as not fitting/);
    PB('PB20 two shop words with one first letter', (b) => { b.SHOP[0] = 'mos'; b.SHOP.push('mjölk'); }, /share a first letter/);
    PB('PB21 a question answer outside the level-1 text', (b) => { b.STORIES6[0].l1 = [0, 1, 2, 4, 6, 8]; }, /not in the level-1 text/);
    PB('PB22 the striped donkey back', (b) => { b.PICS['åsna'] = 'farm animals/donkey'; }, /refused picture/);
    PB('PB23 a blueberry picture back', (b) => { b.PICS['blåbär'] = 'At the Supermarket/blueberry'; }, /refused picture/);
    PB('PB24 «Jag är bra på» without att', (b) => { b.ME_STARTERS[1] = 'Jag är bra på'; }, /takes nothing the gate knows/);
    PB('PB25 a bank verb filed as a noun', (b) => { b.ME_BANK[0].pos = 'noun'; }, /cykla filed as noun/);
    PB('PB26 a plural describing word before a singular noun', (b) => { b.PUPIL_TEXTS[0].s[1] = 'Vi såg lejon.'; b.PUPIL_TEXTS[0].add = [1, 'lejon', 'stora']; }, /not a plural noun/);
    PB('PB27 the squirrel saga back', (b) => { b.SAGAS.push({ id: 'ekorren', title: 'Ekorren och nötterna', text: 'x', seq: ['löv', 'snöflinga', 'träd'], foil: 'glass', partText: {} }); }, /G1-735 ekorren: the sequence/);
    PB('PB28 one saga left', (b) => { b.SAGAS.length = 1; }, /fewer than two sagas/);
    PB('PB29 a hare sentence the gate never read', (b) => { b.HARE_FACT.push({ s: 'Harar är fina.', pic: null, g: 'x' }); }, /is no fact sentence/);
    PB('PB30 a hare sentence filed under another group', (b) => { b.HARE_FACT[0].g = 'gras'; }, /group/);
    // page poisons: a real page, spoiled once
    const $do = (h, fn) => { const $ = cheerio.load(h, null, false); fn($); return $.html(); };
    const PA = (name, id, lv, fn, re, instr) => { if (!pools[id + lv]) return; const h = $do(pools[id + lv].gateHtml, fn); if (h === pools[id + lv].gateHtml && instr === undefined) { judge(name, ['the spoil changed nothing'], /^$/); return; } judge(name, pageFaults(id, lv, h, instr === undefined ? pools[id + lv].instruction : instr), re); };
    for (const [id, lv] of [['K-735', 2], ['K-738', 3], ['K-740', 2], ['K-742', 2], ['G1-736', 1], ['G1-739', 2], ['G1-742', 2], ['G1-744', 2], ['G1-745', 2], ['G1-749', 2], ['K-742', 1], ['K-743', 1], ['G1-740', 1], ['G1-746', 2], ['G1-749', 3], ['G1-750', 2], ['K-737', 3], ['G1-734', 3], ['G1-744', 1], ['G1-735', 2]]) if (pools[id + lv]) clean(`PA0 ${id} L${lv} as built`, pageFaults(id, lv, pools[id + lv].gateHtml, pools[id + lv].instruction));
    PA('PA1 an untaught word printed for reading', 'G1-739', 2, ($) => { $('[data-sv-read]').first().attr('data-sv-read', 'katten'); }, /"katten" printed for read is not readable/);
    PA('PA2 a stamp that is not the drawn word', 'G1-745', 2, ($) => { $('[data-sv-read]').eq(2).attr('data-sv-read', 'mus'); }, /strokes drawn for "mus" are not the word/);
    PA('PA3 a word for a förskoleklass child to read', 'K-742', 1, ($) => { $('[data-svb-row]').first().append('<div data-sv-read="sol"></div>'); }, /a förskoleklass page prints/);
    PA('PA4 a picture twice', 'K-742', 2, ($) => { const im = $('img[data-svb-option], [data-svb-option] img'); im.eq(1).attr('src', im.eq(0).attr('src')).attr('data-svb-pic', im.eq(0).attr('data-svb-pic')); }, /a picture twice|stamped/);
    PA('PA5 a refused picture', 'G1-739', 1, ($) => { const im = $('img[data-svb-pic]').first(); im.attr('src', String(im.attr('src')).replace(/[^/]+\/[^/]+@3x\.webp$/, 'pets/rabbit@3x.webp')); }, /refused picture/);
    PA('PA6 a picture under another word', 'G1-740', 1, ($) => { $('img[data-svb-pic]').first().attr('data-svb-pic', 'katt'); }, /stamped katt shows/);
    PA('PA7 a group with two right answers', 'G1-739', 2, ($) => { $('[data-svb-one]').first().find('[data-svb-answer]').attr('data-svb-answer', 'right'); }, /3 right of 3/);
    PA('PA8 a story question with the wrong picture right', 'G1-739', 2, ($) => { const e = $('[data-svb-one]').first(); const r = e.find('[data-svb-answer="right"]'); const o = e.find('[data-svb-answer="no"]').first(); r.attr('data-svb-answer', 'no'); o.attr('data-svb-answer', 'right'); }, /the right picture is/);
    PA('PA9 a story row with the wrong picture right', 'K-742', 2, ($) => { const e = $('[data-svb-row]').first(); const o = e.find('[data-svb-answer="no"]').first(); o.attr('data-svb-answer', 'right'); }, /stamped right|3 right of 4/);
    PA('PA10 a screen situation with the green box right that should be red', 'K-740', 2, ($) => { const e = $('[data-svb-share]').filter((i, x) => $(x).attr('data-svb-ok') === '0').first(); e.find('[data-svb-colorbox="grön"]').attr('data-svb-answer', 'right'); e.find('[data-svb-colorbox="röd"]').attr('data-svb-answer', 'no'); }, /the right box is grön/);
    PA('PA11 the longest sentence stamped on another', 'K-738', 3, ($) => { $('[data-svb-sent]').attr('data-svb-answer', 'no'); $('[data-svb-sent]').first().attr('data-svb-answer', 'right'); }, /longest stamped wrong|right of/);
    PA('PA12 a sentence with as many boxes as words', 'K-738', 1, ($) => { const e = $('[data-svb-sent]').first(); const n = Number(e.attr('data-svb-words')); e.find('[data-svb-wordbox]').slice(n).remove(); }, /no more boxes than words/);
    PA('PA13 a rhyme stamped on a word that does not rhyme', 'G1-736', 1, ($) => { $('[data-sv-read]').first().attr('data-svb-rhyme', '0'); }, /stamped a rhyme|bold words are not/);
    PA('PA14 a hare sentence stamped as the wrong kind', 'G1-744', 2, ($) => { const e = $('[data-svb-strip]').first(); e.attr('data-svb-kind', e.attr('data-svb-kind') === 'saga' ? 'fakta' : 'saga'); }, /stamped (saga|fakta)/);
    PA('PA15 a fox sentence stamped as an answer it is not', 'G1-745', 2, ($) => { $('[data-svb-fact]').filter((i, x) => !$(x).attr('data-svb-answers')).first().attr('data-svb-answers', 'bor'); }, /stamped as answering bor|not one answer to bor/);
    PA('PA16 the missing full stop put back', 'G1-742', 2, ($) => { $('[data-svb-practice]').attr('data-svb-stop', '9'); }, /missing full stop is the last|has no full stop/);
    PA('PA17 a step picture stamped with another step', 'G1-749', 2, ($) => { const e = $('[data-svb-stepno]').first(); e.attr('data-svb-stepno', String((Number(e.attr('data-svb-stepno')) % 4) + 1)); }, /stamped step/);
    PA('PA18 the rules straight across from their scenes', 'K-735', 2, ($) => { const r = $('[data-svb-right]').toArray(); const left = $('[data-svb-left]').toArray().map((x) => $(x).attr('data-svb-left')); r.forEach((x, k) => { $(x).attr('data-svb-right', left[k]); $(x).find('[data-svb-scene]').attr('data-svb-scene', RULE_SCENE[left[k]]); }); }, /straight across/);
    PA('PA19 a förskoleklass instruction that asks the child to read', 'K-742', 1, () => {}, /asks the child to read/, 'Läs orden och ringa in rätt bild.');
    PA('PA20 a rule scene without its cue', 'K-735', 2, ($) => { $('svg[data-svb-scene="listen"] [data-svb-cue]').remove(); }, /listen scene has 0 cues/);
    PA('PA21 a rule scene with another rule\'s cue', 'K-735', 2, ($) => { $('svg[data-svb-scene="look"] [data-svb-cue]').attr('data-svb-cue', 'ora'); }, /look scene shows the cue ora|same cue/);
    PA('PA22 a verb under «Det bästa jag vet är»', 'G1-740', 1, ($) => { $('[data-svb-bankfor="Det bästa jag vet är"] [data-svb-bankword]').first().attr('data-svb-bankword', 'dansa'); }, /does not make a sentence/);
    PA('PA23 a teacher-read stamp on a word the gate does not list', 'G1-740', 1, ($) => { $('[data-svb-teacherreads]').first().attr('data-svb-teacherreads', 'katten').attr('data-sv-read', 'katten'); }, /"katten" printed for read is not readable/);
    PA('PA24 the caption to write on the sheep', 'G1-746', 2, ($) => { $('[data-svb-missing]').attr('data-svb-missing', 'får'); }, /caption to write is for får/);
    PA('PA25 the carrot as the event of level 1', 'K-742', 1, ($) => { const r = $('[data-svb-row="vad"]'); r.find('[data-svb-answer="right"]').attr('data-svb-option', 'morot'); }, /event of «Vad hände\?» is morot/);
    PA('PA26 glue boxes in three sizes', 'K-743', 1, ($) => { $('[data-svb-gluesize="liten"]').attr('style', 'width:96px;height:96px'); }, /not of one size/);
    PA('PA33 two strips that say the same thing', 'G1-744', 2, ($) => { const f2 = $('[data-svb-strip][data-svb-kind="fakta"]').toArray(); $(f2[0]).attr('data-svb-strip', 'Harar äter bark på vintern.'); $(f2[1]).attr('data-svb-strip', 'På vintern äter harar bark.'); }, /say the same thing/);
    PA('PA27 the first word sorts the page', 'G1-744', 2, ($) => { $('[data-svb-strip][data-svb-kind="saga"]').attr('data-svb-strip', 'Hugo var på fest.'); }, /first word sorts the page|stamped/);
    PA('PA28 dots on level 3 of the picture instruction', 'G1-749', 3, ($) => { $('[data-svb-step]').first().append('<span data-svb-dot="1"></span>'); }, /level 3 with dots/);
    PA('PA29 the teacher\'s part without the safety line', 'K-740', 2, ($) => { const t = $('[data-sv-teacher]'); t.html(t.html().replace('säg nej och berätta för en vuxen', 'fråga en kompis')); }, /safety line/);
    PA('PA34 a fact strip that starts with «Haren»', 'G1-744', 1, ($) => { $('[data-svb-stripkind="fakta"] [data-svb-strip]').first().attr('data-svb-strip', 'Haren har stora öron.'); }, /fact strip starts with «Haren»/);
    PA('PA35 a fact strip with the story card\'s single hare', 'G1-744', 1, ($) => { $('[data-svb-stripkind="fakta"]').first().prepend('<img class="ws-icon" data-svb-pic="hare" src="' + $('[data-svb-sortcard="saga"] img').first().attr('src') + '">'); }, /single hare/);
    PA('PA36 «sagan» about the kite story', 'G1-735', 2, ($) => { const t = $('[data-gate-tpage]'); t.html(t.html().replace('Läs berättelsen', 'Läs sagan')); }, /«saga» about a story/);
    PA('PA37 the food sign back to a picture', 'G1-745', 2, ($) => { $('[data-svb-q="äter"] [data-svb-sign="mat"]').replaceWith('<img class="ws-icon" data-svb-pic="äpple" data-svb-signpic="1" src="' + $('img[data-svb-pic="räv"]').attr('src') + '">'); }, /plate with knife and fork/);
    PA('PA38 the K-740 instruction without «först»', 'K-740', 2, () => {}, /does not ask «Ska du stanna och fråga först/, 'Lyssna när din lärare läser om bilden. Är det okej? Färglägg rutan med det glada ansiktet grön. Ska du stanna och fråga eller berätta för en vuxen? Färglägg rutan med stoppskylten röd.');
    PB('PB31 a generic singular fact back', (b) => { b.HARE_FACT.push({ s: 'Haren hör bra.', pic: null, g: 'hor' }); }, /starts with «Haren»/);
    PB('PB32 the sheep\'s coat back', (b) => { b.FARM.captions.find((c) => c.pic === 'får').s = 'Fåret har vit päls.'; }, /sheep's caption/);
    PA('PA30 a picture of the three without its starter', 'G1-750', 2, ($) => { $('[data-svb-partstarter]').first().attr('data-svb-starter', 'Sen'); }, /starters of the pictures/);
    PA('PA31 the thumb\'s row loose', 'K-737', 3, ($) => { $('[data-svb-thumbjoin]').remove(); }, /not joined to the thumb/);
    PA('PA32 «ändrades» about Sam', 'G1-734', 3, ($) => { $('[data-svb-changed] [data-svb-label]').first().attr('data-svb-label', 'Så ändrades Sam:').text('Så ändrades Sam:'); }, /ändrades|without «Först var Sam/);
    // tells, both ways: a too-high and a too-low share must fail; a share in the middle must pass
    const T = (name, acc, re) => judge(name, tellFaults(acc), re);
    T('PT1 the right picture always first of three', { pos0of3: Array(100).fill(1), pos1of3: Array(100).fill(0), pos2of3: Array(100).fill(0) }, /pos0of3 100/);
    T('PT2 the right picture never first of three', { pos0of3: Array(100).fill(0), pos1of3: Array(50).fill(1).concat(Array(50).fill(0)), pos2of3: Array(50).fill(0).concat(Array(50).fill(1)) }, /pos0of3 0\.0/);
    T('PT3 every step picture straight across', { stepStraight: Array(100).fill(1) }, /stepStraight 100/);
    T('PT4 the same number of okay situations on every page', { okCount8: Array(60).fill(4) }, /okCount8: the same count/);
    T('PT5 the author always first', { authorFirst: Array(100).fill(1) }, /authorFirst 100/);
    T('PT6 the author never first', { authorFirst: Array(100).fill(0) }, /authorFirst 0\.0/);
    T('PT7 the missing full stop always after the same sentence', { stopAt4_1: Array(80).fill(1), stopAt4_0: Array(20).fill(1) }, /stopAt4_1 80/);
    T('PT8 the longest sentence always first', { longSlot0: Array(100).fill(1) }, /longSlot0 100/);
    clean('PT0 a pooled measure in the middle', tellFaults({ pos0of3: Array(33).fill(1).concat(Array(67).fill(0)), pos1of3: Array(34).fill(1).concat(Array(66).fill(0)), pos2of3: Array(33).fill(1).concat(Array(67).fill(0)), authorFirst: Array(50).fill(1).concat(Array(50).fill(0)), stepStraight: Array(20).fill(1).concat(Array(80).fill(0)), okCount8: [3, 4, 5].concat(Array(57).fill(4)) }));
    // the parser itself: a clean control and its poisons
    judge('PS1 sol is a stage-1 word (control must NOT fail)', stageOf('sol').stage === 1 ? ['control clean'] : ['control broken'], /control clean/);
    judge('PS2 katt waits for stage 11', stageOf('katt').stage === 11 ? ['katt 11'] : [], /katt 11/);
    judge('PS3 en waits for stage 10', stageOf('en').stage === 10 ? ['en 10'] : [], /en 10/);
    judge('PS4 räven is a stage-5 word, hästen stage 6', stageOf('räven').stage === 5 && stageOf('hästen').stage === 6 ? ['ok'] : [], /^ok$/);
    judge('PS5 ljuda (lj at the start) waits for stage 15', stageOf('ljuda').stage >= 15 && /j-ljud/.test(stageOf('ljuda').why) ? ['lj 15'] : [], /lj 15/);
    judge('PS6 an unconfirmed word (lus is confirmed, lös is not)', stageOf('lus').stage === 4 && stageOf('lös').stage === 99 ? ['ok'] : [], /^ok$/);
    judge('PS7 rhymes: solen/stolen rhyme, rosen/musen do not', rhymeKey('solen') === rhymeKey('stolen') && rhymeKey('rosen') !== rhymeKey('musen') ? ['ok'] : [], /^ok$/);
    console.log(`poisons: ${killed}/${poisons} killed`);
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-f-sv-b');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    try {
      for (const id of IDS) {
        const t = loadType(id);
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= (QUICK ? 1 : 2); v++) {
            const strings = withLevelInstruction(resolveStrings(id, 'sv', t), id, lv, 'sv');
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'sv', strings, variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || []);
            ok(!bad.length, `${base}: ${bad.slice(0, 3).join(' | ')}`);
            for (const x of ['.pdf', '.png', '.html']) try { fs.unlinkSync(path.join(OUTD, base + x)); } catch (e) {}
          }
          // the layout sweep: every distinct page of seeds 1..SWEEP in the rendered page, judged by the type's verify
          const strings = withLevelInstruction(resolveStrings(id, 'sv', t), id, lv, 'sv');
          await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'sv', strings, variant: 1, page, outDir: OUTD, baseName: 'sweep' });
          const seen = new Set(); const faults = [];
          for (let s = 1; s <= SWEEP; s++) {
            const b = buildPage(t, lv, s); const h = crypto.createHash('sha1').update(b.html).digest('hex'); if (seen.has(h)) continue; seen.add(h);
            await page.evaluate((html) => { document.querySelector('main.ws-body').innerHTML = html; }, b.html);
            await page.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; })))));
            for (const x of await t.verify(page)) faults.push(`seed ${s}: ${x}`);
          }
          swept += seen.size;
          ok(!faults.length, `${id} L${lv} layout sweep (${seen.size} distinct): ${faults.slice(0, 4).join(' | ')}`);
        }
        process.stdout.write(id + ' ');
      }
      // render poisons: a page spoiled in the browser must fail its verify
      if (!NO_POISON) {
        const t = loadType('G1-739');
        const strings = withLevelInstruction(resolveStrings('G1-739', 'sv', t), 'G1-739', 2, 'sv');
        await renderInstance({ type: t, theme: null, difficulty: 2, locale: 'sv', strings, variant: 1, page, outDir: OUTD, baseName: 'poison' });
        const base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const RP = async (name, fn, re) => { await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base); await page.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; }))))); await page.evaluate(fn); judge(name, await t.verify(page), re); };
        { await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base); await page.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; }))))); clean('PR0 the clean page', await t.verify(page)); }
        await RP('PR1 a picture shrunk to 30 px', () => { const im = document.querySelector('img[data-svb-pic]:not([data-svb-signpic])'); im.style.width = '30px'; im.style.height = '30px'; }, /a picture 30 px/);
        await RP('PR2 the teacher\'s text at 10 px', () => { document.querySelector('[data-sv-teacher]').style.fontSize = '10px'; }, /teacher's text is 10 px/);
        await RP('PR3 the teacher\'s part above the child\'s part', () => { const t2 = document.querySelector('[data-sv-teacher]'); t2.parentNode.insertBefore(t2, t2.parentNode.firstChild); }, /not under the child's part|collide/);
        await RP('PR4 a writing row 30 px high', () => { const r = document.querySelector('[data-svb-write]'); r.style.height = '30px'; r.style.overflow = 'hidden'; }, /a writing row 30 px high|runs out/);
        await RP('PR5 a text outside a label', () => { const d = document.createElement('div'); d.textContent = 'Läs mer'; document.querySelector('[data-svb-child]').appendChild(d); }, /text outside a label/);
        await RP('PR6 a box pushed off the page', () => { const c = document.querySelector('[data-svb-q]'); c.style.position = 'relative'; c.style.left = '500px'; }, /runs off the page|collide|out of its card/);
        await RP('PR7 a printed word 12 px high', () => { const e = document.querySelector('[data-sv-read] svg'); e.setAttribute('height', '12'); e.setAttribute('width', '20'); }, /printed word only 1\d px high/);
        await RP('PR8 an empty band', () => { const z = document.querySelector('[data-svb-zone="questions"]'); z.style.marginTop = '200px'; }, /empty band|stack|below the body|under the footer/);
        const t2 = loadType('K-742');
        const s2 = withLevelInstruction(resolveStrings('K-742', 'sv', t2), 'K-742', 3, 'sv');
        await renderInstance({ type: t2, theme: null, difficulty: 3, locale: 'sv', strings: s2, variant: 1, page, outDir: OUTD, baseName: 'poison2' });
        clean('PR9 the clean drawing page', await t2.verify(page));
        await page.evaluate(() => { const d = document.querySelector('[data-svb-draw]'); d.style.minHeight = '0'; d.style.height = '40px'; d.style.flex = 'none'; });
        judge('PR10 a draw box too small for a hand', await t2.verify(page), /a draw box \d+x40 px/);
        // the new in-page rules, each against its clean page
        const onPage = async (id, lv, base) => { const ty = loadType(id); const st = withLevelInstruction(resolveStrings(id, 'sv', ty), id, lv, 'sv'); await renderInstance({ type: ty, theme: null, difficulty: lv, locale: 'sv', strings: st, variant: 1, page, outDir: OUTD, baseName: base }); return { ty, html: await page.evaluate(() => document.querySelector('main.ws-body').innerHTML) }; };
        const RP2 = async (P, name, fn, re) => { await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, P.html); await page.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; }))))); if (fn) await page.evaluate(fn); const v = await P.ty.verify(page); if (re) judge(name, v, re); else clean(name, v); };
        const P1 = await onPage('K-735', 2, 'poison3');
        await RP2(P1, 'PR11 the rule scenes as built');
        await RP2(P1, 'PR12 a rule scene without its cue', () => { document.querySelector('svg[data-svb-scene="hand"] [data-svb-cue]').remove(); }, /hand has 0 cues/);
        await RP2(P1, 'PR13 a cue shrunk', () => { const c = document.querySelector('svg[data-svb-scene="listen"] [data-svb-cue]'); const b = c.getBBox(); c.setAttribute('transform', `translate(${b.x + b.width / 2} ${b.y + b.height / 2}) scale(0.4) translate(${-(b.x + b.width / 2)} ${-(b.y + b.height / 2)})`); }, /the cue ora is \d+ px, the hourglass/);
        const P2 = await onPage('K-741', 1, 'poison4');
        await RP2(P2, 'PR14 the arrows as built');
        await RP2(P2, 'PR15 an arrow that stops short', () => { const a = document.querySelector('[data-svb-arrowto="titel"] svg'); a.setAttribute('width', String(Number(a.getAttribute('width')) - 60)); }, /arrow to titel ends \d+ px from it/);
        const P3 = await onPage('G1-742', 2, 'poison5');
        await RP2(P3, 'PR16 the practice text as built');
        await RP2(P3, 'PR17 the missing full stop moved to a line end', () => { const pr = document.querySelector('[data-svb-practice]'); const sents = [...pr.querySelectorAll('[data-svb-sentence-at]')]; const last = sents[sents.length - 1]; document.querySelectorAll('[data-svb-nostop]').forEach((e) => e.removeAttribute('data-svb-nostop')); last.setAttribute('data-svb-nostop', '1'); }, /end of a printed line/);
        const P5 = await onPage('G1-750', 3, 'poison7');
        await RP2(P5, 'PR20 the three pictures as built');
        await RP2(P5, 'PR21 an upright picture box', () => { const d = document.querySelector('[data-svb-part3]'); d.style.width = '90px'; d.style.minHeight = '160px'; }, /stands upright/);
        const P4 = await onPage('G1-744', 2, 'poison6');
        await RP2(P4, 'PR18 the glue boxes as built');
        await RP2(P4, 'PR19 a glue box too low for its strips', () => { const g = document.querySelector('[data-svb-sortglue]'); g.style.minHeight = '60px'; g.style.height = '60px'; g.style.flex = 'none'; }, /glue box for \w+ is \d+ px, its strips need/);
      }
    } finally { await browser.close(); }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  const groups = new Map();
  for (const x of fails) { const k = x.replace(/seed \d+/g, 'seed N'); groups.set(k, (groups.get(k) || 0) + 1); }
  for (const [k, n] of [...groups].slice(0, 80)) console.log('  ✗ ' + (n > 1 ? '(' + n + 'x) ' : '') + k);
  process.exit(fails.length ? 1 : 0);
})();

#!/usr/bin/env node
/**
 * verify-f-sv-2a.js — the gate of Batch SV-2a (Daily Teaching System, 2026-12-09): the 22 Swedish pages of årskurs 2
 * (G2-703 … G2-724): vowel length, doubled consonants, k/ck, m/mm, dictation, fluent reading, reading strategies, word
 * meaning, the definite form, comparison, hard and soft vowels, the sj-, tj- and j-ljud, words with two meanings.
 *
 *   node qa/verify-f-sv-2a.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=G2-703,...] [--no-poison]
 *
 * It never trusts the factories. It reads the Swedish reading scope (scripts/readers/scope.sv.js) with ITS OWN parser and
 * holds its own facts: what each library picture shows, the pictures refused, which words have a long and which a short
 * vowel, the spelling rules of the lessons (a doubled consonant after a short vowel, ck after a short vowel, mm before an
 * ending, the soft vowels, how the sj-, tj- and j-ljud are spelled at the start of a word), the definite forms and the
 * comparison of the adjectives, the right explanation of every word in the detective texts, which story questions are
 * answered in the text, the four lasso answers of each story, the role of every book creator, which meaning each sentence
 * of the two-meaning words has. It judges the bank and the pages built from the factories against them.
 *   1  registry  22 types; onlyLocales ['sv'], another locale refuses; a Swedish title (at most 70 characters) and an
 *                instruction per level in Swedish and English, the three levels' instructions different
 *   2  bank      every picture a colour library picture whose Swedish name is the gate's own; no refused picture; every
 *                text a child reads readable at its stage; every bank answer the gate's own
 *   3  pages     SEEDS seeds a level of every type: every printed word readable at the page's stage; the drawn strokes
 *                of every word equal its stamp; every gap the gate's own; one right answer in every closed group and it
 *                is the gate's; every sort box holds its words (two a row); no answer twice on a page; the levels differ;
 *                copies 1 and 2 differ; enough distinct pages
 *   4  tells     pooled over the seeds: where the right answers sit, the right answer the longest or the shortest, the
 *                only capital, how the words split between the sort boxes and where the doubled gap sits, the word
 *                straight across from its meaning
 *   5  render    every type x level x 2 copies through the print pipeline (lints, the page checks of dk-kinder.js,
 *                sv-b-kit.js and kit-sv-2a.js, the teacher's page at 11-12 pt), then every distinct page of seeds
 *                1..SWEEP swapped into the page and judged
 *   6  poisons   every check spoiled once (bank, page, tells both ways, parser, render), each against a clean control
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
const B = require(path.join(WG, 'data', 'literacy', 'sv-2a.js'));
const letterStrokes = require(path.join(WG, 'data', 'tracing', 'letter-strokes.js'));
// the library as the generator sees it: the cache plus the redrawn and new drawings that passed their read (resolve.js)
const MANIFEST = require(path.join(WG, 'image-cache', 'resolve.js')).manifest();

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const SEEDS = Number(opt('seeds', QUICK ? 60 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 12 : 40));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);

/* ================================================================ the types: id → [mode, stage] */
const TYPES = {
  'G2-703': ['langkort', 11], 'G2-704': ['dubbel', 11], 'G2-705': ['tvaolika', 11], 'G2-706': ['ordpar', 11], 'G2-707': ['kck', 11],
  'G2-708': ['mm', 11], 'G2-709': ['diktamen', 11], 'G2-710': ['flyt', 11], 'G2-711': ['spa', 11], 'G2-712': ['detektiv', 11],
  'G2-713': ['konstnar', 11], 'G2-714': ['fragor', 11], 'G2-715': ['sammanfatta', 11], 'G2-716': ['skapare', 11], 'G2-717': ['bestamd', 11],
  'G2-718': ['jamfor', 11], 'G2-719': ['hardmjuk', 15], 'G2-720': ['sjljud', 13], 'G2-721': ['tjljud', 14], 'G2-722': ['jljud', 15],
  'G2-723': ['sjtj', 14], 'G2-724': ['tvabetydelser', 15],
};
const IDS = Object.keys(TYPES).filter((id) => !ONLY.length || ONLY.includes(id));
/** the fewest distinct pages (child's page + teacher's page) a level must give over the seeds; a text-led page has as
 * many as its bank has texts (measured: the gate's run prints the real numbers) */
const DMIN = { 'G2-710': 5, 'G2-711': 2, 'G2-712': 3, 'G2-713': 4, 'G2-714': 3, 'G2-715': 3, 'G2-716': 1 };
/** the levels whose copy 1 and copy 2 may be one page (the page is the child's own frame, no bank item on it) */
const ONE_COPY = { 'G2-716': [2, 3] };

/* ================================================================ the gate's own reading parser (from scope.sv.js) */
const LET = new Map(); for (const s of SCOPE.stages) if (s.n <= 9) for (const g of s.gpc) { const sp = g.split(':')[0]; if (sp.length === 1 && !LET.has(sp)) LET.set(sp, s.n); }
const HEART = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) HEART.set(h, s.n);
const VOW = new Set(['a', 'e', 'i', 'o', 'u', 'y', 'å', 'ä', 'ö']);
const SOFTV = new Set(['e', 'i', 'y', 'ä', 'ö']);
/** the stage at which a word is read in åk 1-2. Every page of this batch is at stage 11 or later, where both vowel
 * lengths are taught (stage 10): a vowel length is no longer a reason to refuse a word; a spelling is. */
function stageOf(word) {
  const w = String(word).normalize('NFC').toLowerCase().replace(/[-.,!?:;]/g, '');
  if (!w) return { stage: 0, why: '' };
  if (HEART.has(w)) return { stage: HEART.get(w), why: 'hjärteord' };
  if (!/^[a-zåäö]+$/.test(w)) return { stage: 99, why: 'not a Swedish word of åk 1-2' };
  let st = 0; const why = [];
  const up = (n, r) => { if (n > st) st = n; if (r) why.push(r); };
  if (/ch/.test(w)) up(99, 'ch');
  if (/c(?![eiy])/.test(w.replace(/ck/g, '__'))) up(99, 'c spoken k');
  if (/ck|(bb|dd|ff|gg|kk|ll|mm|nn|pp|rr|ss|tt|vv)/.test(w)) up(11, 'doubled consonant');
  if (/ng|nk|gn/.test(w)) up(12, 'ng');
  if (/sj|skj|stj|^sk[eiyäö]/.test(w)) up(13, 'sj');
  if (/(?<!s)tj|(?<!s)kj|^k[eiyäö]/.test(w)) up(14, 'tj');
  if (/^g[eiyäö]|gj|^hj|^dj|^lj|[lr]g/.test(w)) up(15, 'j-ljud');
  for (let i = 1; i < w.length; i++) if (!VOW.has(w[i]) && !VOW.has(w[i - 1]) && w[i] !== w[i - 1]) { up(3, 'two consonants'); break; }
  up(10, 'a vowel length');
  for (const ch of w) { const s = LET.get(ch); if (!s) up(99, `"${ch}" not taught`); else up(s); }
  return { stage: st, why: why.join(', ') };
}
const wordsOf = (t) => String(t).normalize('NFC').split(/[^A-Za-zÅÄÖåäö]+/).filter(Boolean);
const readableAt = (t, N) => wordsOf(t).every((w) => stageOf(w).stage <= N);
const unreadable = (t, N) => wordsOf(t).filter((w) => stageOf(w).stage > N).map((w) => `${w} (${stageOf(w).why || stageOf(w).stage})`);

/* ================================================================ the gate's own facts */
/** what each library picture shows: theme/noun → the word an eight-year-old Swede says (read on the contact sheets);
 * the -lyft, -väga, -ansikte, -bjällra names are the second meaning of a two-meaning word */
const SHOWS = {
  'weather/sun': 'sol', 'miscellaneous/house': 'hus', 'vehicles/car': 'bil', 'farm animals/cow': 'ko', 'kitchen tools/glass': 'glas', 'classroom/book': 'bok',
  'body parts/foot': 'fot', 'flowers/rose': 'ros', 'forest creatures/mouse': 'mus', 'farm animals/pig': 'gris', 'vehicles/boat': 'båt', 'vehicles/train': 'tåg',
  'At the Supermarket/onion': 'lök', 'animals/fox': 'räv', 'ocean life/seal': 'säl', 'animals/whale': 'val', 'clothing/shoe': 'sko', 'bakery/cookie': 'kaka',
  'zoo animals/monkey': 'apa', 'shapes/moon': 'måne', 'fruits/pear': 'päron', 'ocean life/shrimp': 'räka', 'zoo animals/tiger': 'tiger', 'zoo animals/lion': 'lejon',
  'fruits/banana': 'banan', 'pets/fish': 'fisk', 'At the Supermarket/cheese': 'ost', 'body parts/hand': 'hand', 'body parts/tooth': 'tand',
  'At the Supermarket/mushroom': 'svamp', 'camping/tent': 'tält', 'farm animals/horse': 'häst', 'classroom/pencil': 'penna', 'camping/pinecone': 'kotte',
  'around the house/key': 'nyckel', 'beach/seashell': 'snäcka', 'music/drum': 'trumma', 'forest creatures/owl': 'uggla', 'clothing/jacket': 'jacka',
  'around the house/lamp': 'lampa', 'vegetables/pumpkin': 'pumpa', 'zoo animals/panda': 'panda', 'clothing/mitten': 'vante', 'At the Supermarket/milk': 'mjölk',
  'accessories/beanie': 'mössa', 'vehicles/bus': 'buss', 'pets/cat': 'katt', 'At the Supermarket/egg': 'ägg', 'fruits/apple': 'äpple', 'classroom/table': 'bord',
  'body parts/ear': 'öra', 'body parts/eye': 'öga', 'accessories/crown': 'krona', 'body parts/leg': 'ben', 'around the house/faucet': 'kran', 'beach/wave': 'våg',
  'farm animals/goat': 'get', 'christmas/ornament': 'julkula', 'classroom/globe': 'jordglob', 'fruits/strawberry': 'jordgubbe', 'toys/swing': 'gunga',
  'kitchen tools/fork': 'gaffel', 'vegetables/cucumber': 'gurka', 'kitchen tools/bowl': 'skål', 'camping/lake': 'sjö', 'shapes/star': 'stjärna',
  'around the house/broom': 'kvast', 'breakfast/jam': 'sylt', 'miscellaneous/acorn': 'ekollon', 'birds 2/pigeon': 'duva', 'forest creatures/ant': 'myra',
  'farm animals/hen': 'höna', 'forest creatures/frog': 'groda', 'beach/spade': 'spade', 'around the house/picture_frame': 'ram', 'camping/rock': 'sten',
  'animals/swan': 'svan', 'classroom/chair': 'stol', 'toys/teddy_bear': 'nalle', 'forest creatures/hedgehog': 'igelkott', 'camping/lantern': 'lykta',
  'miscellaneous/leaf': 'löv', 'winter/icicle': 'istapp', 'winter/snowman': 'snögubbe', 'beach/seagull': 'mås', 'accessories/hat': 'hatt', 'kitchen tools/cup': 'kopp',
  'vegetables/tomato': 'tomat', 'vehicles/rocket': 'raket', 'around the house/fence': 'staket', 'desserts and sweets/ice_cream': 'glass', 'shapes/heart': 'hjärta',
  'camping/forest': 'skog', 'christmas/sack': 'säck', 'around the house/cushion': 'kudde', 'around the house/comb': 'kam', 'farm animals/rooster': 'tupp',
  'classroom/clock': 'klocka', 'christmas/bell': 'klocka-bjällra', 'furniture/rug': 'matta', 'around the house/mop': 'mopp',
  'tools/nail': 'spik', 'occupations/chef': 'kock', 'christmas/present': 'paket', 'post office/package': 'låda', 'body parts/thumb': 'tumme', 'kitchen tools/pan': 'stekpanna',
  'farm animals/bull': 'tjur', 'christmas/church': 'kyrka', 'clothing/skirt': 'kjol', 'around the house/kitchen': 'kök', 'winter/sled': 'kälke',
  'farm animals/chick': 'kyckling', 'around the house/fridge': 'kylskåp', 'zoo animals/kangaroo': 'känguru', 'kitchen tools/spoon': 'sked',
  'animals/turtle': 'sköldpadda', 'vehicles/ship': 'skepp', 'clothing/shirt': 'skjorta', 'beach/starfish': 'sjöstjärna', 'activities/singing': 'sjunga',
  'birds 2/magpie': 'skata', 'christmas/candle': 'ljus', 'bakery/basket': 'korg', 'insects and bugs/worm': 'mask', 'accessories/mask': 'mask-ansikte',
  'vehicles/crane': 'kran-lyft', 'kitchen tools/kitchen_scale': 'våg-väga', 'ocean life/sea_horse': 'sjöhäst', 'At the Supermarket/ham': 'skinka',
  'fruits/cherry': 'körsbär', 'camping/binoculars': 'kikare', 'activities/skiing': 'skidor', 'beach/jellyfish': 'manet',
};
/** the pictures refused (a child names them otherwise): Batch SV-A's and SV-B's lists and this batch's own */
const REFUSED = ['animals/duck', 'farm animals/duck', 'birds 2/duck', 'Things That Fly/duck', 'farm animals/duckling', 'easter/duckling', 'spring/duckling', 'farm animals/ox',
  'zoo animals/orangutan', 'animals/orangutan', 'At the Supermarket/oil', 'ocean life/oyster', 'flowers/orchid', 'shapes/oval', 'animals/elephant', 'zoo animals/elephant',
  'camping/firefly', 'forest creatures/firefly', 'around the house/oven', 'kitchen tools/oven', 'zoo animals/otter', 'camping/oar', 'weather/thunderstorm',
  'animals/reindeer', 'christmas/reindeer', 'zoo animals/reindeer', 'birds 2/crane', 'beach/net', 'kitchen tools/mug', 'body parts/mouth', 'insects and bugs/mosquito',
  'toys/ball', 'forest creatures/bear', 'zoo animals/bear', 'farm animals/goose', 'At the Supermarket/bag', 'winter/ice', 'activities/sewing', 'spring/nest',
  'shapes/cube', 'shapes/cone', 'shapes/circle', 'At the Supermarket/salt', 'birds/eagle', 'birds 2/eagle', 'accessories/earmuffs', 'winter/earmuffs', 'tree/oak',
  'At the Supermarket/rice', 'body parts/toe', 'toys/doll', 'body parts/nose', 'vegetables/potato', 'furniture/dresser', 'toys/domino', 'around the house/hose',
  'clothing/boots', 'music/xylophone', 'around the house/vase', 'pets/rabbit', 'vehicles/taxi', 'clothing/sweater', 'At the Supermarket/butter', 'breakfast/butter',
  'summer/swimming', 'farm animals/foal', 'farm animals/donkey', 'animals/donkey', 'At the Supermarket/blueberry', 'fruits/blueberry', 'breakfast/blueberry',
  // this batch's contact sheets: both hawks read "örn", the lid is a cake dome, the lamb a sheep, the calf a cow or a deer, the stool a chair, the jug a
  // vase, the lip a mouth, the cast a boy with a broken arm, the fawn a deer, the seaweed "tång"
  'birds 2/hawk', 'forest creatures/hawk', 'Things That Fly/hawk', 'kitchen tools/lid', 'farm animals/lamb', 'easter/lamb', 'spring/lamb', 'farm animals/calf',
  'classroom/shelf', 'furniture/shelf', 'furniture/stool', 'kitchen tools/jug', 'kitchen tools/pitcher', 'body parts/lip', 'hospital/cast', 'camping/deer',
  'forest creatures/deer', 'ocean life/seaweed',
  // the Swedish review: the pillow reads as a book or a bar of soap, the stairs as toy blocks, the post-office scale as a lamp or a post
  'around the house/pillow', 'around the house/stairs', 'post office/scale'];
/** pictures a child may name otherwise, so they stand only where the printed word settles the name (a gap frame or the
 * word printed beside it): the lake ("damm"), the singing girl ("tjej"), the bull ("ko"), the ship ("båt"); the Swedish
 * review: the sled ("pulka", "släde"), the short-sleeved shirt ("blus"), the kitchen ("rum") */
const NAMED_BY_WORD = ['camping/lake', 'activities/singing', 'farm animals/bull', 'vehicles/ship', 'winter/sled', 'clothing/shirt', 'around the house/kitchen'];
/** the B&W markers of the library's theme names (localized) */
const BW_RE = /(^|\s)(bw|sw|bn|nb|zw|sh|pb|mv|sv)(\s|\d|$)/i;

/** the gate's own vowel lengths (each word read aloud on the contact sheets and in the dictation lists) */
const LANG = new Set(('sol hus bil ko glas bok fot ros mus gris båt tåg lök räv säl sko spik kaka apa måne päron spade räka tiger lejon duva myra höna groda ' +
  'mat tak väg ful vit fin dag glad söt läsa hare vila måla baka åka resa leka rosa tomat raket paket staket val stol ram banan svan sten dam hat tal bus ekollon').split(' '));
const KORT = new Set(('katt buss hatt säck glass kopp fisk ost hand tand tält häst kam tupp kock mopp mössa kudde klocka penna matta tumme kotte nyckel snäcka ' +
  'trumma uggla jacka lampa pumpa vante trappa tack vägg full vitt kall lätt tunn sill sitta hoppa dricka flicka pappa mamma nalle ramla stekpanna damm tall sött ' +
  'matt svamp panda mjölk kvast backa bock räcka hund').split(' '));
const lenOf = (w) => { const x = String(w).toLowerCase(); return LANG.has(x) ? 'lang' : KORT.has(x) ? 'kort' : null; };
/** a doubled consonant or ck (the spelling of a short vowel before one consonant sound) */
const hasDouble = (w) => /ck|(bb|dd|ff|gg|kk|ll|mm|nn|pp|rr|ss|tt|vv)/.test(String(w).toLowerCase());
/** G2-705: a word has a doubled consonant or two different consonants after its short vowel */
const twoKind = (w) => (hasDouble(w) ? 'dubbel' : 'tva');
/** the words of the lessons that are spelled right (the sentence and fix pages print a wrong spelling beside them) */
const SPELLED = new Set([...LANG, ...KORT, 'hemma', 'rummet', 'kammen', 'rum', 'hem', 'tom', 'limmet', 'drömmer', 'glömma', 'tomma', 'dumma', 'drömmar']);
/** G2-708: m at the end of a word, mm when an ending that starts with a vowel follows (lamm and damm are learned whole) */
const mmGap = (after) => (/^[aeiouyåäö]/i.test(after) ? 'mm' : 'm');
/** G2-708 level 3: the gate's own correction of a misspelled m-word */
const mmFix = (w) => { const lo = w.toLowerCase(); const m = /^(.*?[aeiouyåäö])(m+)(.*)$/.exec(lo); if (!m) return null; const fixed = m[1] + mmGap(m[3]) + m[3]; return w[0] === w[0].toUpperCase() ? fixed[0].toUpperCase() + fixed.slice(1) : fixed; };
/** the ett-words of the lessons (every other noun of the lessons is an en-word) */
const ETT = new Set(['hus', 'tåg', 'glas', 'äpple', 'ägg', 'tält', 'bord', 'päron', 'lejon', 'paket', 'öra', 'öga', 'får', 'barn']);
/** the definite form: an en-word takes -n after a vowel, else -en; an ett-word -t after a vowel, else -et */
const defSing = (w) => { const x = w.toLowerCase(); const v = VOW.has(x[x.length - 1]); return ETT.has(x) ? x + (v ? 't' : 'et') : x + (v ? 'n' : 'en'); };
/** the plural forms the lessons teach (the gate's own table: the plural is learned, not derived) */
const PLURAL = { katt: 'katter', bil: 'bilar', båt: 'båtar', buss: 'bussar', hatt: 'hattar', apa: 'apor', räv: 'rävar', säl: 'sälar', mössa: 'mössor', kudde: 'kuddar',
  klocka: 'klockor', penna: 'pennor', jacka: 'jackor', uggla: 'ugglor', lampa: 'lampor', fisk: 'fiskar', kopp: 'koppar', gris: 'grisar', ros: 'rosor', tomat: 'tomater',
  banan: 'bananer', hus: 'hus', tåg: 'tåg', glas: 'glas', äpple: 'äpplen', ägg: 'ägg', tält: 'tält', bord: 'bord', päron: 'päron', lejon: 'lejon', paket: 'paket' };
/** the definite plural: -na after an r plural, -a after an -en plural, else -en */
const defPl = (pl) => (/r$/.test(pl) ? pl + 'na' : /en$/.test(pl) ? pl + 'a' : pl + 'en');
/** comparison: -are / -ast, five learned whole */
const ADJ_IRR = { stor: ['större', 'störst'], hög: ['högre', 'högst'], låg: ['lägre', 'lägst'], liten: ['mindre', 'minst'], bra: ['bättre', 'bäst'] };
const compare = (a) => ADJ_IRR[a] || [a + 'are', a + 'ast'];
/** hard and soft: the vowel after k, g or sk at the start */
const hsKind = (w) => { const m = /^(sk|k|g)(.)/.exec(w.toLowerCase()); return m ? (SOFTV.has(m[2]) ? 'soft' : 'hard') : null; };
const hsFirst = (w) => { const m = /^(sk|k|g)/.exec(w.toLowerCase()); return m ? m[1] : null; };
/** how a sound is spelled at the start of a word (the longest spelling first) */
const SJ_START = (w) => { const m = /^(skj|stj|sj|sk(?=[eiyäö]))/.exec(w.toLowerCase()); return m ? m[1] : null; };
const TJ_START = (w) => { const m = /^(tj|kj|k(?=[eiyäö]))/.exec(w.toLowerCase()); return m ? m[1] : null; };
const J_START = (w) => { const m = /^(hj|dj|lj|gj|g(?=[eiyäö])|j)/.exec(w.toLowerCase()); return m ? m[1] : null; };
const sjtjKind = (w) => (TJ_START(w) ? 'tj' : SJ_START(w) ? 'sj' : null);
/** the drawn numerals of the sj- and tj-pages */
const NUMERAL_WORD = { 7: 'sju', 20: 'tjugo' };
/** G2-706: the word each sentence takes (the gate's own reading) */
const PAIR_ANSWER = { 'Pappa häller mjölk i ett': 'glas', 'Jag äter en': 'glass', 'Säg': 'tack', 'Katten sitter uppe på husets': 'tak', 'Koppen är': 'full',
  'Den gamla tröjan är': 'ful', 'Tavlan sitter på en': 'vägg', 'Bilen åker på en smal': 'väg', 'Det finns': 'damm', 'En': 'dam', 'Han har en svart': 'hatt', 'En hög': 'tall' };
/** G2-712: the right explanation of each detective word, and the explanations that are wrong */
const DETECT = { lykta: 'en lampa att bära', glänta: 'en öppen plats', prasslar: 'låter som torra löv', darrar: 'skakar lite', nyfiken: 'vill veta mer', taggar: 'vassa spetsar',
  brusar: 'låter starkt', snäcka: 'ett hårt skal', skrovlig: 'sträv och ojämn', mås: 'en havsfågel', dyker: 'går ner i vattnet', manet: 'något som lever i havet',
  glittrar: 'glimmar och lyser', vantar: 'varma handskar', knarrar: 'låter när man går', snögubbe: 'en figur av snö', istapp: 'en spets av is', huttrar: 'fryser och skakar' };
/** G2-714: is the answer in the text, or does the child think for herself */
const Q_KIND = {
  'Vem fiskar med Ella?': 'text', 'Var fiskar de?': 'text', 'Vad har de i burken?': 'text', 'Hur ser abborrens fenor ut?': 'text', 'Vad händer med abborren till sist?': 'text',
  'Varför sitter de tysta på stenen?': 'think', 'Hur mår Ella när flötet åker ner?': 'think', 'Varför släpper de tillbaka fisken?': 'think', 'Vad tror du att mormor säger?': 'think',
  'Vem går hem med Ali?': 'text', 'Hur ser Alis mössa ut?': 'text', 'Var landar mössan?': 'text', 'Vad hämtar Olle?': 'text', 'Vem fick Ali mössan av i present?': 'text',
  'Hur mår Ali när mössan sitter i trädet?': 'think', 'Varför håller Ali i mössan på vägen hem?': 'think', 'Varför vill farmor sy ett band under mössan?': 'think',
  'Hur tror du att Ali mår när Olle kommer med mössan?': 'think',
  'Vad ser Maja i trädgården?': 'text', 'Vad äter en igelkott?': 'text', 'Vad är farligt för en igelkott?': 'text', 'Var ställer Maja skålarna?': 'text',
  'Vad bygger igelkottarna sitt bo av?': 'text', 'Varför väntar Maja vid fönstret?': 'think', 'Varför kommer igelkotten tillbaka varje kväll?': 'think',
  'Hur mår Maja när hon ser de små igelkottarna?': 'think', 'Varför sover igelkottarna hela vintern?': 'think' };
/** G2-714: a think question is never answered in the text: the words that would answer it (the gate's own reading) */
const THINK_TELL = {
  'Varför sitter de tysta på stenen?': /skrämm/iu, 'Hur mår Ella när flötet åker ner?': /spänd|nervös|pirrig/iu, 'Varför släpper de tillbaka fisken?': /få leva|ska leva/iu,
  'Vad tror du att mormor säger?': null, 'Hur mår Ali när mössan sitter i trädet?': /ledsen|orolig/iu, 'Varför håller Ali i mössan på vägen hem?': /iväg igen|så att den inte/iu,
  'Varför vill farmor sy ett band under mössan?': /sitter fast|så att den/iu, 'Hur tror du att Ali mår när Olle kommer med mössan?': /(?<!\p{L})(glad|lycklig|glatt)(?!\p{L})/iu,
  'Varför väntar Maja vid fönstret?': /vill se|för att se/iu, 'Varför kommer igelkotten tillbaka varje kväll?': /vet att|för att den/iu,
  'Hur mår Maja när hon ser de små igelkottarna?': /(?<!\p{L})(glad|lycklig|glatt)(?!\p{L})/iu, 'Varför sover igelkottarna hela vintern?': /kallt|ingen mat/iu };
/** G2-708: the rule labels the gate reads, and the number of m each keeps after a vowel (next: the letter after the m's) */
const RULE_READ = [
  { name: 'två m när en vokal kommer efter', re: /Ett m i slutet av ordet.*Två m när en vokal kommer efter/, want: (next) => (/[aeiouyåäö]/.test(next) ? 2 : 1) },
  { name: 'mm när ordet får en ändelse', re: /Mm när ordet får en ändelse/, want: (next) => (next ? 2 : 1) },
];
/** G2-720: the spellings of the four boxes, read anywhere in a word (a word that holds two fits two boxes) */
const SJ_SPELL = { sj: /sj/, sk: /sk(?=[eiyäö])/, skj: /skj/, stj: /stj/ };
/** G2-715: the right lasso answers of the three stories */
const LASSO_RIGHT = new Set(['Ella och morfar', 'vid ån', 'Ella får en stor abborre', 'De släpper tillbaka fisken', 'Ali, Sara och Olle', 'på vägen hem från skolan',
  'Vinden tar Alis mössa', 'Olle tar ner mössan', 'Maja och igelkottarna', 'i trädgården', 'Maja ställer fram mat', 'Igelkottarna sover i ett bo av löv']);
/** G2-716: who writes, who draws, who does both */
const ROLE = { 'Gunilla Bergström': 'Både och', 'Sven Nordqvist': 'Både och', 'Astrid Lindgren': 'Författare', 'Ilon Wikland': 'Illustratör' };
/** G2-713: the words of each kind the artist underlines */
const COLOR_W = new Set(['blå', 'röd', 'röda', 'rött', 'svart', 'svarta', 'gul', 'gula', 'grön', 'gröna', 'vit', 'vita', 'vitt', 'brun', 'grå']);
const SIZE_W = new Set(['stor', 'stora', 'stort', 'liten', 'litet', 'små', 'mindre', 'hög', 'höga', 'högt', 'låg']);
const PLACE_W = new Set(['framför', 'på', 'bakom', 'under', 'bredvid', 'ovanför', 'i', 'uppe', 'ute']);
/** G2-722: the meaning each linked word has (a picture, a drawn wheel, a sentence) */
const J_MEAN = { jul: 'julkula', hjul: '#hjul', jord: 'Blomman växer i', gjord: 'Kakan är' };
/** G2-724: which meaning each sentence has: the picture (or the drawn coin, the drawn bone) */
const SENSE = {
  'Vågen slår mot stranden.': 'våg', 'En stor våg sköljer över sanden.': 'våg', 'Vi väger äpplen på vågen.': 'våg-väga', 'Vågen visar att paketet väger ett kilo.': 'våg-väga',
  'Masken kryper i jorden.': 'mask', 'Fågeln har en mask i näbben.': 'mask', 'På festen har jag en mask på mig.': 'mask-ansikte', 'Bakom masken ser ingen vem jag är.': 'mask-ansikte',
  'Vattnet rinner ur kranen.': 'kran', 'Stäng kranen när du har tvättat händerna.': 'kran', 'Kranen lyfter stora stenar vid bygget.': 'kran-lyft', 'Föraren sitter högt uppe i kranen.': 'kran-lyft',
  'Klockan visar att det är dags att äta.': 'klocka', 'Klockan på väggen tickar.': 'klocka', 'Tomten har en liten klocka som pinglar.': 'klocka-bjällra', 'Kon har en klocka runt halsen.': 'klocka-bjällra',
  'Kungen har en krona på huvudet.': 'krona', 'Prinsessan bär en krona med röda stenar.': 'krona', 'Jag lägger en krona i spargrisen.': '#mynt', 'Glassen kostar tjugo kronor.': '#mynt',
  'Jag står på ett ben.': 'ben', 'Flamingon har långa, smala ben.': 'ben', 'Hunden gnager på ett ben.': '#ben', 'Hunden gräver ner sitt ben i trädgården.': '#ben' };

/* ================================================================ the bank */
function bankFaults(Bk) {
  const f = [];
  // pictures: a colour library picture, the gate's own name, never refused
  for (const [w, p] of Object.entries(Bk.PICS)) {
    const [th, n] = [p.slice(0, p.indexOf('/')), p.slice(p.indexOf('/') + 1)];
    if (BW_RE.test(th)) f.push(`${w}: ${p} is no colour picture`);
    else if (!MANIFEST.themes[th] || !MANIFEST.themes[th].nouns[n]) f.push(`${w}: ${p} is not in the library`);
    if (REFUSED.includes(p)) f.push(`${w}: ${p} is a refused picture`);
    if (SHOWS[p] !== w) f.push(`${w}: ${p} shows "${SHOWS[p] || 'a picture the gate never read'}"`);
  }
  const chk = (where, text, N) => { if (!readableAt(text, N)) f.push(`${where}: "${String(text).slice(0, 50)}" is not readable at stage ${N}: ${unreadable(text, N).join(', ')}`); };
  const S = Bk.STAGE;
  // vowel length
  for (const [w, l] of [...Bk.LEN1, ...Bk.LEN2, ...Bk.LEN3]) { if (lenOf(w) !== l) f.push(`${w} filed as ${l} (the gate: ${lenOf(w)})`); chk('LEN', w, S['G2-703']); }
  for (const [w, b, g, a] of Bk.DUB) { if (b + g + a !== w) f.push(`${w}: the parts are not the word`); if ((g.length === 2) !== (lenOf(w) === 'kort')) f.push(`${w}: the gap ${g} after a ${lenOf(w)} vowel`); }
  for (const [a, b] of Bk.PAIRS) if (lenOf(a) !== 'lang' || lenOf(b) !== 'kort') f.push(`the pair ${a}/${b} is not long/short`);
  for (const w of Bk.DUB_DICT) if (!lenOf(w)) f.push(`the dictation word ${w} has no vowel length the gate knows`);
  // two consonants
  for (const [w, k] of Bk.TWO) if (twoKind(w) !== k) f.push(`${w} filed as ${k}`);
  for (const [s, right, wrong, after] of Bk.TWO_SENT) { if (!SPELLED.has(right)) f.push(`${right}: not a word the gate knows is spelled right`); if (SPELLED.has(wrong) || wrong === right) f.push(`${wrong}: the wrong spelling is a word`); chk('TWO_SENT', s + ' ' + right + ' ' + after, S['G2-705']); }
  // word pairs
  for (const [a, b, c] of Bk.PAIR_PICS) if (![b, c].includes(a)) f.push(`the picture pair ${a} without its word`);
  for (const [s, after, opts, ans] of Bk.PAIR_SENT) { if (PAIR_ANSWER[s] !== ans) f.push(`"${s} … ${after}" answered ${ans} (the gate: ${PAIR_ANSWER[s]})`); if (!opts.includes(ans)) f.push(`"${s}": the answer is not an option`); chk('PAIR_SENT', s + ' ' + ans + ' ' + after, S['G2-706']); }
  // k / ck
  for (const [w, b, g, a] of Bk.KCK) { if (b + g + a !== w) f.push(`${w}: the parts are not the word`); if ((g === 'ck') !== (lenOf(w) === 'kort')) f.push(`${w}: ${g} after a ${lenOf(w)} vowel`); }
  for (const [a, b] of Bk.KCK_PAIRS) if (lenOf(a) !== 'lang' || lenOf(b) !== 'kort') f.push(`the k/ck pair ${a}/${b}`);
  // m / mm
  for (const [a, b] of Bk.MM_PAIRS) { if (!b.startsWith(a)) f.push(`${a}/${b} is no word and its form`); else if (!b.startsWith(a + 'm')) f.push(`${b}: the form of ${a} without mm`); }
  for (const [s, b, g, a, after] of Bk.MM_SENT) { if (mmGap(a) !== g) f.push(`"${b}${g}${a}": ${g} (the gate: ${mmGap(a)})`); chk('MM_SENT', `${s} ${b}${g}${a} ${after}`, S['G2-708']); }
  for (const t of Bk.MM_FIX) { t.wrong.forEach((w, i) => { if (mmFix(w) !== t.right[i]) f.push(`the fix of ${w} is ${t.right[i]} (the gate: ${mmFix(w)})`); if (!new RegExp(`(?<!\\p{L})${w}(?!\\p{L})`, 'u').test(t.text)) f.push(`${w} is not in the text`); }); const rest = wordsOf(t.text).filter((w) => !t.wrong.includes(w) && /m/i.test(w) && mmFix(w) && mmFix(w) !== w && !/^(lamm|damm)$/i.test(w)); if (rest.length) f.push(`the fix text misspells more words: ${rest.join(', ')}`); }
  // the definite form
  for (const [w, d, pl, dpl, g] of Bk.NOUNS) { if (defSing(w) !== d) f.push(`${w}: ${d} (the gate: ${defSing(w)})`); if ((g === 'ett') !== ETT.has(w)) f.push(`${w} filed as an ${g}-word`); if (pl && PLURAL[w] !== pl) f.push(`${w}: the plural ${pl} (the gate: ${PLURAL[w]})`); if (pl && defPl(pl) !== dpl) f.push(`${w}: ${dpl} (the gate: ${defPl(pl)})`); }
  for (const [s1, gap, after, g] of Bk.DEF_SENT) { const m = /(en|ett) (\p{L}+)\s*(?:i \p{L}+)?\.$/u.exec(s1); const want = m ? defSing(m[2]) : null; if (!m || gap.toLowerCase() !== want || m[1] !== g) f.push(`"${s1}" → ${gap} (the gate: ${want})`); chk('DEF', `${s1} ${gap} ${after}`, S['G2-717']); }
  for (const [s1, gap, after] of Bk.DEF_SENT_PL) { const m = /(\p{L}+)(?: här)?\.$/u.exec(s1); const want = m ? defPl(m[1]) : null; if (gap.toLowerCase() !== want) f.push(`"${s1}" → ${gap} (the gate: ${want})`); chk('DEF', `${s1} ${gap} ${after}`, S['G2-717']); }
  // comparison
  for (const [a, c, s] of Bk.ADJ) { const [wc, ws] = compare(a); if (c !== wc || s !== ws) f.push(`${a}: ${c}, ${s} (the gate: ${wc}, ${ws})`); }
  // hard and soft
  for (const [w, first, kind] of Bk.HS) { if (hsKind(w) !== kind) f.push(`${w} filed as ${kind}`); if (hsFirst(w) !== first) f.push(`${w}: starts with ${first}`); chk('HS', w, S['G2-719']); }
  // sj, tj, j
  for (const [w, g, rest] of Bk.SJ) { if (SJ_START(w) !== g || g + rest !== w) f.push(`${w}: the sj-spelling ${g}`); }
  for (const [w, g, rest] of Bk.TJ) { if (TJ_START(w) !== g || g + rest !== w) f.push(`${w}: the tj-spelling ${g}`); }
  for (const [w, k] of Bk.SJTJ_WORDS) { if (sjtjKind(w) !== k) f.push(`${w} filed as ${k}-ljud`); chk('SJTJ', w, S['G2-723']); }
  for (const [w, k] of Bk.SJTJ_PICS) if (sjtjKind(w) !== k) f.push(`${w} filed as ${k}-ljud`);
  for (const [a, b] of Bk.TJ_SJ_PAIRS) { if (sjtjKind(a) !== 'tj' || sjtjKind(b) !== 'sj') f.push(`the pair ${a}/${b} is not tj/sj`); if (/^tj/.test(a)) f.push(`the pair ${a}/${b}: the spelling tj shows the answer (the review: pairs where the spelling does not show it)`); }
  for (const j of Bk.JL) { if (J_START(j[0]) !== j[1]) f.push(`${j[0]}: the j-spelling ${j[1]}`); }
  // two meanings
  for (const m of Bk.TWO_MEAN) { m.s1.forEach((s) => { if (SENSE[s] !== m.p[0]) f.push(`"${s}" filed as ${m.p[0]} (the gate: ${SENSE[s]})`); chk('TWO_MEAN', s, S['G2-724']); }); m.s2.forEach((s) => { if (SENSE[s] !== m.p[1]) f.push(`"${s}" filed as ${m.p[1]} (the gate: ${SENSE[s]})`); chk('TWO_MEAN', s, S['G2-724']); }); }
  // the texts
  for (const t of Bk.FLOW) for (const s of t.text) chk('FLOW ' + t.title, s.replace(/\|/g, ' '), 11);
  for (const t of Bk.PREDICT) t.parts.forEach((s, i) => chk(`PREDICT ${t.title} ${i + 1}`, s, 11));
  for (const t of Bk.DETECT) { for (const s of t.text) chk('DETECT ' + t.title, s, 11); for (const w of t.words) { if (DETECT[w.w] !== w.right) f.push(`${w.w} explained as "${w.right}" (the gate: "${DETECT[w.w]}")`); if (w.wrong.includes(DETECT[w.w])) f.push(`${w.w}: the right explanation among the wrong`); if (!t.text.join(' ').includes(w.w)) f.push(`${w.w} is not in the text ${t.title}`); } }
  for (const t of Bk.DESCRIBE) { for (const s of t.text) chk('DESCRIBE ' + t.title, s, 11); for (const c of t.color) if (!COLOR_W.has(c.toLowerCase())) f.push(`${t.title}: ${c} filed as a colour`); for (const c of t.size) if (!SIZE_W.has(c.toLowerCase())) f.push(`${t.title}: ${c} filed as a size`); for (const c of t.place) { if (!PLACE_W.has(c.split(' ')[0].toLowerCase())) f.push(`${t.title}: ${c} filed as a place`); if (!t.text.some((s) => s.toLowerCase().includes(c.toLowerCase()))) f.push(`${t.title}: the place ${c} is in no sentence`); } }
  for (const t of Bk.DETECT) for (const w of t.words) if (t.text.join(' ').toLowerCase().includes(w.right.toLowerCase())) f.push(`${w.w}: the text prints its explanation "${w.right}"`);
  for (const t of Bk.STORIES) for (const q of t.q) if (q.kind === 'think') { if (!(q.q in THINK_TELL)) f.push(`the think question "${q.q}" is one the gate never read`); else if (THINK_TELL[q.q] && THINK_TELL[q.q].test(t.text.join(' '))) f.push(`"${q.q}" is answered in the text (${t.text.join(' ').match(THINK_TELL[q.q])[0]})`); }
  for (const t of Bk.STORIES) { for (const s of t.text) chk('STORY ' + t.title, s, 11); for (const q of t.q) { if (Q_KIND[q.q] !== q.kind) f.push(`"${q.q}" filed as ${q.kind} (the gate: ${Q_KIND[q.q]})`); chk('Q', q.q, 11); } for (const k of ['vem', 'var', 'vad', 'slut']) { const [r, ...w] = t.lasso[k]; if (!LASSO_RIGHT.has(r) || w.some((x) => LASSO_RIGHT.has(x))) f.push(`${t.title} ${k}: the lasso answer "${r}"`); t.lasso[k].forEach((x) => chk('LASSO', x, 11)); } }
  for (const c of Bk.CREATORS) { const want = ROLE[c.name]; const has = { både: 'Både och', författare: 'Författare', illustratör: 'Illustratör' }[c.role]; if (want !== has) f.push(`${c.name} filed as ${c.role}`); }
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
  const ex = b.extraPages || [];
  const child = ex.filter((x) => x.title !== 'Till läraren').map((x) => x.bodyHtml).join('');
  const tp = ex.filter((x) => x.title === 'Till läraren').map((x) => x.bodyHtml).join('');
  return { html: b.bodyHtml, gateHtml: b.bodyHtml + (child ? '<div data-gate-story="1">' + child + '</div>' : '') + (tp ? '<div data-gate-tpage="1">' + tp + '</div>' : ''), meta: b.meta, nExtra: ex.length };
}
const picOfSrc = (src) => { const m = /cache\/(?:overlay\/)?(?:themes-512|themes)\/([^/]+)\/([^/?]+?)(?:@\dx)?\.(?:png|webp|jpg)/.exec(decodeURIComponent(String(src).replace(/\\/g, '/'))); return m ? m[1] + '/' + m[2] : null; };
/** the words the teacher reads aloud for the child to write (a numbered list after Diktamen: or Ord:) */
function dictation($) {
  const t = tpageText($);
  const m = /(?:Diktamen|Ord):\s*((?:\d+\.\s*[a-zåäöA-ZÅÄÖ]+\s*)+)/.exec(t);
  return m ? [...m[1].matchAll(/\d+\.\s*([a-zåäöA-ZÅÄÖ]+)/g)].map((x) => x[1]) : [];
}
/** the teacher's page, line by line (a line break is a gap between words) */
const tpageText = ($) => $('[data-gate-tpage] [data-sv-tpage-line]').toArray().map((e) => $(e).text().replace(/\s+/g, ' ').trim()).join(' | ');
/** the text of an option (a word, a phrase drawn in school print) */
const optText = ($, e) => { const o = $(e).attr('data-s2a-opt'); if (o !== undefined) return o; const s = $(e).find('[data-sv-sentence]').first().attr('data-sv-sentence'); if (s) return s; return $(e).find('[data-sv-read]').toArray().map((x) => $(x).attr('data-sv-read')).join(' '); };
/** the pictures a page may show twice (the meaning rows of the two-meaning words, the j-pictures that link) */
const TWICE_OK = { 'G2-724': true }; // 724: the key strip shows each picture once more on purpose
/** the key each item sorts by, per mode (the gate's own rule) */
function sortKey(mode, w) {
  if (mode === 'langkort') return lenOf(w);
  if (mode === 'tvaolika') return twoKind(w);
  if (mode === 'kck') return lenOf(w) === 'kort' ? 'ck' : lenOf(w) === 'lang' ? 'k' : null;
  if (mode === 'sjljud') return SJ_START(w) === 'sk' ? 'sk' : SJ_START(w);
  if (mode === 'tjljud' || mode === 'sjtj') return sjtjKind(w);
  return null;
}
function pageFaults(id, lv, html, instruction = '') {
  const f = [];
  const [mode, stage] = TYPES[id];
  const $ = cheerio.load(html, null, false);
  const root = $('[data-dk="sv-2a"]');
  if (Number(root.attr('data-s2a-stage')) !== stage) f.push(`the page says stage ${root.attr('data-s2a-stage')}, the gate ${stage}`);
  if (root.attr('data-s2a-type') !== id) f.push('the page is stamped ' + root.attr('data-s2a-type'));
  const notTeacher = (e) => !$(e).closest('[data-gate-tpage]').length;
  // every printed word readable at the page's stage (the child's page and the story pages; the misspellings of the
  // fix-it pages are readable spellings too, so nothing is exempt)
  $('[data-sv-read], [data-sv-sentence], [data-s2a-frame], [data-s2a-markword], [data-s2a-opt]').filter((i, e) => notTeacher(e)).each((i, e) => {
    for (const a of ['data-sv-read', 'data-sv-sentence', 'data-s2a-frame', 'data-s2a-markword', 'data-s2a-opt']) { const v = $(e).attr(a); if (v === undefined) continue; if (!readableAt(v, stage)) f.push(`"${v}" printed for ${a.slice(5)} is not readable at stage ${stage}: ${unreadable(v, stage).join(', ')}`); }
  });
  const dict = dictation($);
  for (const w of dict) if (stageOf(w).stage > stage) f.push(`the dictation word ${w} is not written at stage ${stage}`);
  if (new Set(dict.map((w) => w.toLowerCase())).size !== dict.length) f.push('a dictation word twice');
  // the drawn word equals the data
  $('[data-sv-read]').each((i, e) => {
    const stamp = $(e).attr('data-sv-read');
    const own = $(e).find('svg').first().find('path').toArray().filter((p) => !$(p).attr('data-sv-arc') && !$(p).attr('data-sv-under')).map((p) => $(p).attr('d'));
    const want = expectedPaths(stamp);
    const tail = own.slice(want.length);
    const punct = tail.length ? (['.', ',', '!', '?', ':'].find((c) => expectedPaths(stamp + c).slice(want.length).join() === tail.join()) || null) : '';
    if (own.slice(0, want.length).join('|') !== want.join('|') || punct === null) f.push(`the strokes drawn for "${stamp}" are not the word`);
  });
  // pictures: every one read by the gate, colour, none refused, the stamp its name, none twice
  const seen = new Map();
  $('img').each((i, e) => {
    const p = picOfSrc($(e).attr('src')), w = $(e).attr('data-svb-pic') || $(e).attr('data-s2a-pic');
    if (!p) { f.push('a picture outside the library'); return; }
    if (BW_RE.test(p.split('/')[0])) f.push(`a black-and-white picture: ${p}`);
    if (REFUSED.includes(p)) f.push(`a refused picture: ${p}`);
    if (!SHOWS[p]) f.push(`a picture the gate never read: ${p}`);
    else if (w && SHOWS[p] !== w) f.push(`the picture stamped ${w} shows ${SHOWS[p]}`);
    if (NAMED_BY_WORD.includes(p)) { const it = $(e).closest('[data-s2a-item]'); const word = SHOWS[p]; const named = it.find(`[data-s2a-frame="${word}"], [data-sv-read="${word}"]`).length; if (!named) f.push(`the picture of ${word} stands without its printed word (a child names it otherwise)`); }
    if ($(e).attr('data-svb-pic') && !$(e).closest('[data-gate-story]').length) seen.set(SHOWS[p] || p, (seen.get(SHOWS[p] || p) || 0) + 1);
  });
  if (!TWICE_OK[id]) for (const [w, n] of seen) if (n > 1) f.push(`a picture twice on the page (${w})`);
  // closed groups: one right answer, two choices at least; the options of a group all start alike (no only capital)
  $('[data-svb-one]').each((i, e) => {
    const a = $(e).find('[data-svb-answer]').toArray();
    const n = a.filter((x) => $(x).attr('data-svb-answer') === 'right').length;
    if (n !== 1 || a.length < 2) f.push(`${$(e).attr('data-svb-one')}: ${n} right of ${a.length}`);
    const caps = a.map((x) => optText($, x)).filter(Boolean).map((t) => /^\p{Lu}/u.test(t));
    if (caps.length === a.length && caps.filter(Boolean).length === 1) f.push(`${$(e).attr('data-svb-one')}: one option alone starts with a capital`);
    const texts = a.map((x) => optText($, x)).filter(Boolean);
    if (new Set(texts).size !== texts.length) f.push(`${$(e).attr('data-svb-one')}: an option twice`);
  });
  // gap frames: the frame is its parts and its gap
  $('[data-s2a-frame]').each((i, e) => {
    const parts = $(e).children().toArray().map((c) => ($(c).attr('data-s2a-gap') !== undefined ? $(c).attr('data-s2a-gap') : $(c).attr('data-s2a-part') || '')).join('');
    if (parts !== $(e).attr('data-s2a-frame')) f.push(`the frame ${$(e).attr('data-s2a-frame')} is printed as ${parts}`);
    if ($(e).find('[data-s2a-gap]').length !== 1) f.push(`the frame ${$(e).attr('data-s2a-frame')} has ${$(e).find('[data-s2a-gap]').length} gaps`);
  });
  const frames = $('[data-s2a-frame]').toArray().map((e) => ({ el: e, word: $(e).attr('data-s2a-frame'), lo: $(e).attr('data-s2a-frame').toLowerCase().replace(/[.,!?]/g, ''), gap: $(e).find('[data-s2a-gap]').attr('data-s2a-gap'), before: $(e).find('[data-s2a-gap]').prevAll('[data-s2a-part]').toArray().reverse().map((c) => $(c).attr('data-s2a-part')).join(''), after: (() => { const g = $(e).find('[data-s2a-gap]'); const nx = g.next('[data-s2a-part]'); return nx.length ? nx.attr('data-s2a-part') : ''; })() }));
  // no answer twice on a page
  const fw = frames.map((x) => x.lo); if (new Set(fw).size !== fw.length) f.push('a gap word twice on the page');
  const items = $('[data-s2a-item]').filter((i, e) => notTeacher(e)).toArray().map((e) => $(e).attr('data-s2a-item')).filter((w) => w !== 'eget');
  if (new Set(items).size !== items.length) f.push('an item twice on the page');
  // the sort boxes: every box holds its words, one a row
  const bins = $('[data-s2a-bin]').toArray();
  if (bins.length) {
    let words = $('[data-s2a-child] [data-s2a-item]').toArray().map((e) => $(e).attr('data-s2a-item')).filter((w) => /^\p{L}+$/u.test(w));
    if (!words.length) words = dict;
    const need = {};
    for (const w of words) { const k = sortKey(mode, w); if (k) need[k] = (need[k] || 0) + 1; }
    for (const b of bins) { const k = $(b).attr('data-s2a-bin'), rows = Number($(b).attr('data-s2a-binrows')), wr = $(b).find('[data-svb-write]').length; if (wr !== rows) f.push(`the box ${k} draws ${wr} rows, stamped ${rows}`); const own = mode === 'kck' && lv === 2 ? 1 : 0; if ((need[k] || 0) + own > rows) f.push(`the box ${k} has ${rows} rows for ${(need[k] || 0) + own} words`); }
    const keys = bins.map((b) => $(b).attr('data-s2a-bin'));
    for (const k of Object.keys(need)) if (!keys.includes(k)) f.push(`no box for the ${k}-words`);
  }
  // the word a frame must spell is the picture's word (the item), never the frame's own text
  const WORD_MODES = new Set(['dubbel', 'kck', 'sjljud', 'tjljud', 'jljud']);
  for (const x of frames) { x.item = (x.el && $(x.el).closest('[data-s2a-item]').attr('data-s2a-item')) || ''; if (WORD_MODES.has(mode) && x.item && !/\s/.test(x.item)) { if (x.lo !== x.item.toLowerCase()) f.push(`${x.word}: the frame spells another word than the picture (${x.item})`); x.lo = x.item.toLowerCase(); } }
  const grp = (re) => $('[data-svb-one]').filter((i, e) => re.test($(e).attr('data-svb-one'))).toArray();
  const right = (g) => $(g).find('[data-svb-answer="right"]').first();
  // per mode: the answers are the gate's own
  if (mode === 'langkort' || mode === 'ordpar') $('[data-s2a-markword]').each((i, e) => { const w = $(e).attr('data-s2a-markword'); if (lenOf(w) !== $(e).attr('data-s2a-len')) f.push(`${w} stamped ${$(e).attr('data-s2a-len')} (the gate: ${lenOf(w)})`); });
  if (mode === 'dubbel') for (const x of frames) if ((x.gap.length === 2) !== (lenOf(x.lo) === 'kort') || x.gap[0] !== x.gap[x.gap.length - 1]) f.push(`${x.word}: the gap ${x.gap} after a ${lenOf(x.lo)} vowel`);
  // the word pairs: the right word has the vowel the sign asks for (dubbel: a sign before every pair; ordpar: the short one)
  if (mode === 'dubbel' || mode === 'ordpar') for (const g of grp(/^par /)) { const r = optText($, right(g)); const wEl = $(g).closest('[data-s2a-want]'); const want = wEl.attr('data-s2a-want'); if (mode === 'dubbel' && !want) f.push(`${$(g).attr('data-svb-one')}: no sign says which word to ring`); if (want && wEl.find('[data-s2a-sign]').first().attr('data-s2a-sign') !== want) f.push(`${$(g).attr('data-svb-one')}: the sign drawn is not the sign asked for`); const need = want || 'kort'; if (lenOf(r) !== need) f.push(`${$(g).attr('data-svb-one')}: the right word ${r} has a ${lenOf(r)} vowel (the sign: ${need})`); }
  if (mode === 'tvaolika') {
    $('[data-s2a-ring]').each((i, e) => { const k = $(e).attr('data-s2a-kind'); const w = $(e).closest('[data-s2a-item]').attr('data-s2a-item'); if (k && w && twoKind(w) !== k) f.push(`${w} ringed as ${k}`); });
    for (const g of grp(/^mening /)) { const it = $(g).closest('[data-s2a-item]').attr('data-s2a-item'); const r = optText($, right(g)); if (r !== it || !SPELLED.has(r)) f.push(`${$(g).attr('data-svb-one')}: the right spelling is ${r}`); $(g).find('[data-svb-answer="wrong"]').each((j, x) => { if (SPELLED.has(optText($, x))) f.push(`${$(g).attr('data-svb-one')}: the wrong spelling ${optText($, x)} is a word`); }); }
  }
  if (mode === 'ordpar') {
    for (const g of grp(/^bild /)) { const p = picOfSrc($(g).closest('[data-s2a-item]').find('img').first().attr('src')); const r = optText($, right(g)); if (SHOWS[p] !== r) f.push(`${$(g).attr('data-svb-one')}: the right word ${r}, the picture shows ${SHOWS[p]}`); }
    for (const g of grp(/^mening /)) { const s = $(g).closest('[data-s2a-item]').find('[data-sv-sentence]').first().attr('data-sv-sentence'); const r = optText($, right(g)); if (PAIR_ANSWER[s] !== r) f.push(`${$(g).attr('data-svb-one')}: "${s}" answered ${r} (the gate: ${PAIR_ANSWER[s]})`); }
  }
  if (mode === 'kck') for (const x of frames) if (x.gap !== (lenOf(x.lo) === 'kort' ? 'ck' : 'k')) f.push(`${x.word}: ${x.gap} after a ${lenOf(x.lo)} vowel`);
  if (mode === 'mm') {
    for (const x of frames) if (x.gap !== mmGap(x.after)) f.push(`${x.word}: ${x.gap} before "${x.after}" (the gate: ${mmGap(x.after)})`);
    $('[data-s2a-given]').each((i, e) => { const [a, b] = $(e).attr('data-s2a-item').split('/'); if (!b.startsWith(a + 'm') || !/^[aeiouyåäö]/.test(b.slice(a.length + 1))) f.push(`${a}/${b}: not a word and its form with mm`); const end = $(e).find('[data-s2a-ending] , [data-s2a-ending="1"]').first().attr('data-sv-read') || $(e).find('[data-s2a-ending]').attr('data-sv-read'); if (end !== undefined && end !== b.slice(a.length + 1)) f.push(`${a}/${b}: the ending printed is ${end}`); });
    $('[data-s2a-fixtext]').each((i, e) => { const wrong = $(e).attr('data-s2a-fixtext').split(','); const text = $(e).find('[data-sv-sentence]').toArray().map((x) => $(x).attr('data-sv-sentence')).join(' '); for (const w of wrong) { if (!new RegExp(`(?<!\\p{L})${w}(?!\\p{L})`, 'u').test(text)) f.push(`the misspelled ${w} is not in the text`); if (!mmFix(w) || mmFix(w) === w) f.push(`${w} is not misspelled by the m-rule`); } const more = wordsOf(text).filter((w) => !wrong.includes(w) && /m/i.test(w) && mmFix(w) && mmFix(w) !== w && !/^(lamm|damm)$/i.test(w)); if (more.length) f.push(`the text misspells more words than it says: ${more.join(', ')}`); if (wrong.length !== 3) f.push(`${wrong.length} misspelled words (three)`); });
  }
  if (mode === 'diktamen') { const nw = $('[data-s2a-item^="ord "]').length, ns = $('[data-s2a-item^="mening "]').length; const t = tpageText($); const sents = (/Meningar:\s*(.*?)(?:$|\||Facit)/.exec(t) || [, ''])[1].split(/(?:^|\s)[A-E]\.\s/).filter((x) => /\p{L}/u.test(x)); if (nw !== dict.length) f.push(`${nw} word rows for ${dict.length} dictation words`); if (ns !== sents.length) f.push(`${ns} sentence rows for ${sents.length} sentences`); for (const s of sents) if (!readableAt(s, stage)) f.push(`the dictation sentence "${s}" is not written at stage ${stage}`); if ($('[data-s2a-markbox]').length !== nw) f.push('not one box to mark a word in each row'); }
  if (mode === 'detektiv') for (const g of grp(/^ord /)) { const w = $(g).attr('data-svb-one').slice(4); const r = optText($, right(g)); if (DETECT[w] !== r) f.push(`${w}: the right explanation "${r}" (the gate: "${DETECT[w]}")`); }
  if (mode === 'konstnar') $('[data-s2a-child] [data-sv-sentence]').each((i, e) => { const s = $(e).attr('data-sv-sentence'); const ws = wordsOf(s).map((w) => w.toLowerCase()); if (!ws.some((w) => COLOR_W.has(w) || SIZE_W.has(w))) f.push(`"${s}" has no colour and no size to underline`); });
  if (mode === 'fragor') for (const g of grp(/^fråga /)) { const it = $(g).closest('[data-s2a-item]'); const q = it.attr('data-s2a-item'); if (Q_KIND[q] !== it.attr('data-s2a-kind')) f.push(`"${q}" stamped ${it.attr('data-s2a-kind')} (the gate: ${Q_KIND[q]})`); if (right(g).find('[data-s2a-icon]').attr('data-s2a-icon') !== Q_KIND[q]) f.push(`"${q}": the right box is ${right(g).find('[data-s2a-icon]').attr('data-s2a-icon')}`); }
  if (mode === 'sammanfatta') { for (const g of grp(/\?$/)) { const r = optText($, right(g)); if (!LASSO_RIGHT.has(r)) f.push(`${$(g).attr('data-svb-one')}: the right answer "${r}"`); $(g).find('[data-svb-answer="wrong"]').each((j, x) => { if (LASSO_RIGHT.has(optText($, x))) f.push(`${$(g).attr('data-svb-one')}: a right answer among the wrong`); }); } if (!$('[data-gate-story]').length) f.push('no story page'); }
  if (mode === 'skapare') for (const g of grp(/^roll /)) { const n = $(g).attr('data-svb-one').slice(5); const r = right(g).find('[data-svb-label]').first().attr('data-svb-label'); if (ROLE[n] !== r) f.push(`${n}: the right role ${r} (the gate: ${ROLE[n]})`); }
  if (mode === 'bestamd') {
    $('[data-s2a-answer]').each((i, e) => { const w = $(e).attr('data-s2a-item'); const a = $(e).attr('data-s2a-answer').split(','); const want = a.length === 1 ? [defSing(w)] : [defSing(w), PLURAL[w], PLURAL[w] && defPl(PLURAL[w])]; if (a.join() !== want.join()) f.push(`${w}: ${a.join(', ')} (the gate: ${want.join(', ')})`); });
    $('[data-s2a-item^="mening"]').each((i, e) => { const s1 = $(e).find('[data-sv-sentence]').first().attr('data-sv-sentence') || ''; const gap = $(e).find('[data-s2a-gap]').attr('data-s2a-gap') || ''; const m = /(en|ett|två|tre|fem) (\p{L}+)(?: i \p{L}+| här)?\.$/u.exec(s1); const want = !m ? null : ['en', 'ett'].includes(m[1]) ? defSing(m[2]) : defPl(m[2]); if (!want || gap.toLowerCase() !== want || !/^\p{Lu}/u.test(gap)) f.push(`"${s1}" → ${gap} (the gate: ${want})`); });
  }
  if (mode === 'jamfor') $('[data-s2a-answer]').each((i, e) => { const a = $(e).attr('data-s2a-item'); if ($(e).attr('data-s2a-answer') !== compare(a).join(',')) f.push(`${a}: ${$(e).attr('data-s2a-answer')} (the gate: ${compare(a).join(', ')})`); const d = $(e).find('[data-s2a-adjdraw]').length + $(e).find('img[data-s2a-pic]').length; if (d !== 3) f.push(`${a}: ${d} drawings (three: ordet, ännu mer, allra mest)`); });
  if (mode === 'hardmjuk') {
    $('[data-s2a-child] [data-s2a-item]').each((i, e) => { const w = $(e).attr('data-s2a-item'); const g = $(e).find('[data-svb-one]'); if (!g.length) return; const r = right(g).find('[data-svb-label]').first().attr('data-svb-label'); if ((r === 'mjukt' ? 'soft' : 'hard') !== hsKind(w)) f.push(`${w}: the right box ${r} (the gate: ${hsKind(w)})`); });
    $('[data-sv-read][data-s2a-kind]').each((i, e) => { const w = $(e).attr('data-sv-read'); if ($(e).attr('data-s2a-kind') !== hsKind(w) || $(e).attr('data-s2a-first') !== hsFirst(w)) f.push(`${w} stamped ${$(e).attr('data-s2a-first')} ${$(e).attr('data-s2a-kind')}`); });
  }
  const startOk = (fn) => { for (const x of frames) { if (x.before) { f.push(`${x.word}: the gap is not at the start`); continue; } if (fn(x.lo) !== x.gap.toLowerCase()) f.push(`${x.word}: the gap ${x.gap} (the gate: ${fn(x.lo)})`); } };
  if (mode === 'sjljud') startOk(SJ_START);
  if (mode === 'tjljud') { startOk((w) => TJ_START(w) || (/^k/.test(w) ? 'k' : null)); for (const g of grp(/^par /)) { const r = optText($, right(g)); if (sjtjKind(r) !== 'tj') f.push(`${$(g).attr('data-svb-one')}: the right word ${r} has no tj-ljud`); } }
  if (mode === 'jljud') {
    startOk(J_START);
    const links = $('[data-s2a-link]').toArray().map((e) => $(e).attr('data-s2a-link')), means = $('[data-s2a-mean]').toArray().map((e) => $(e).attr('data-s2a-mean'));
    if (links.slice().sort().join() !== means.slice().sort().join()) f.push('the linked words are not the meanings');
    $('[data-s2a-mean]').each((i, e) => { const k = $(e).attr('data-s2a-mean'); const shown = $(e).find('img').length ? SHOWS[picOfSrc($(e).find('img').attr('src'))] : $(e).find('[data-s2a-drawn]').length ? '#' + $(e).find('[data-s2a-drawn]').attr('data-s2a-drawn') : $(e).find('[data-sv-sentence]').first().attr('data-sv-sentence'); if (J_MEAN[k] !== shown) f.push(`${k} links to ${shown} (the gate: ${J_MEAN[k]})`); const gw = $(e).find('[data-svb-gapword]').attr('data-svb-gapword'); if (gw !== undefined && gw !== k) f.push(`the sentence of ${k} takes ${gw}`); });
  }
  if (mode === 'sjtj' || mode === 'tjljud') $('[data-s2a-item][data-s2a-kind]').each((i, e) => { const w = $(e).attr('data-s2a-item'); if (sjtjKind(w) !== $(e).attr('data-s2a-kind')) f.push(`${w} stamped ${$(e).attr('data-s2a-kind')}-ljud`); });
  if (mode === 'sjljud' || mode === 'tjljud' || mode === 'sjtj') $('[data-s2a-numeral]').each((i, e) => { const n = $(e).attr('data-s2a-numeral'); const it = $(e).closest('[data-s2a-item]').attr('data-s2a-item'); if (NUMERAL_WORD[n] !== it) f.push(`the numeral ${n} drawn for ${it}`); });
  // a mark goes UNDER the vowel: no instruction, label or teacher line asks for one over it
  for (const t of [instruction, tpageText($)].concat($('[data-svb-label]').toArray().map((e) => $(e).attr('data-svb-label')))) if (/(?<!\p{L})(streck|prick)(?!\p{L})[^.]*?(?<!\p{L})över(?!\p{L})/iu.test(t || '')) f.push(`a mark asked for over the vowel: "${String(t).slice(0, 70)}"`);
  // a word that fits two sort boxes (sjöstjärna: sj and stj)
  if (mode === 'sjljud' && bins.length) { const keys = bins.map((b) => $(b).attr('data-s2a-bin')); let ws = $('[data-s2a-child] [data-s2a-item]').toArray().map((e) => $(e).attr('data-s2a-item')).filter((w) => /^\p{L}+$/u.test(w)); if (!ws.length) ws = dict; for (const w of ws) { const fit = keys.filter((k) => SJ_SPELL[k] && SJ_SPELL[k].test(w.toLowerCase())); if (fit.length > 1) f.push(`${w} fits two boxes (${fit.join(', ')})`); } }
  // the rule label is one the gate reads, and every right m-word on the page keeps it
  if (mode === 'mm' && $('[data-s2a-rule]').length) { const r = $('[data-s2a-rule]').attr('data-s2a-rule'); const rule = RULE_READ.find((x) => x.re.test(r || '')); if (!rule) f.push(`a rule the gate cannot read: "${r}"`); else { const wrong = new Set(($('[data-s2a-fixtext]').attr('data-s2a-fixtext') || '').split(',').filter(Boolean)); const ws = []; $('[data-sv-sentence], [data-sv-read]').filter((i, e) => notTeacher(e)).each((i, e) => { ws.push(...wordsOf($(e).attr('data-sv-sentence') || $(e).attr('data-sv-read') || '')); }); for (const x of frames) ws.push(x.word.replace(/[.,!?]/g, '')); for (const w of new Set(ws)) { if (wrong.has(w)) continue; const lo = w.toLowerCase(); if (/^(lamm|damm)$/.test(lo)) continue; for (const m of lo.matchAll(/(?<=[aeiouyåäö])m+/g)) { const want = rule.want(lo[m.index + m[0].length] || ''); if (m[0].length !== want) f.push(`the rule "${rule.name}" wants ${want} m in ${w}`); } } } }
  // an answer the page prints elsewhere: the word pairs (a sentence, a mark pair, an own word), the box examples, the explanations, the definite forms
  if (mode === 'ordpar') { const printed = []; $('[data-s2a-item]').filter((i, e) => notTeacher(e)).each((i, e) => { const own = e; $(e).find('[data-sv-sentence]').each((j, x) => printed.push([own, $(x).attr('data-sv-sentence')])); $(e).find('[data-s2a-markword]').each((j, x) => printed.push([own, $(x).attr('data-s2a-markword')])); }); $('[data-s2a-own]').each((i, e) => printed.push([e, $(e).attr('data-s2a-own')])); const opts = new Set(); for (const g of grp(/^(bild|mening) /)) { $(g).find('[data-svb-answer]').each((j, x) => opts.add(optText($, x).toLowerCase())); const it = $(g).closest('[data-s2a-item]')[0]; const r = optText($, right(g)).toLowerCase(); for (const [own, t] of printed) if (own !== it && wordsOf(t).some((w) => w.toLowerCase() === r)) f.push(`the answer ${r} is printed elsewhere on the page ("${t}")`); } $('[data-s2a-own]').each((i, e) => { if (opts.has($(e).attr('data-s2a-own').toLowerCase())) f.push(`the own word ${$(e).attr('data-s2a-own')} is offered above`); }); }
  if (mode === 'tvaolika') $('[data-s2a-example]').each((i, e) => { if (items.includes($(e).attr('data-s2a-example'))) f.push(`the box example ${$(e).attr('data-s2a-example')} is an item of the page`); });
  if (mode === 'detektiv') { const text = $('[data-s2a-child] [data-sv-sentence]').first().attr('data-sv-sentence') || $('[data-sv-sentence]').first().attr('data-sv-sentence') || ''; for (const g of grp(/^ord /)) { const r = optText($, right(g)); if (r && text.toLowerCase().includes(r.toLowerCase())) f.push(`the text prints the explanation "${r}"`); } }
  if (mode === 'bestamd') { const ans = new Map(); $('[data-s2a-answer]').each((i, e) => ans.set($(e).attr('data-s2a-item'), $(e).attr('data-s2a-answer').split(',')[0])); const iw = new Set(wordsOf(instruction || '').map((w) => w.toLowerCase())); for (const [w, a] of ans) if (iw.has(a.toLowerCase())) f.push(`the instruction shows the answer of ${w} (${a})`); if (lv < 3 && ans.has('katt')) f.push('the title (en katt och katten) shows the answer of the picture katt'); $('[data-s2a-item^="mening"] [data-s2a-gap]').each((i, e) => { const g = $(e).attr('data-s2a-gap').toLowerCase(); for (const [w, a] of ans) if (a.toLowerCase() === g) f.push(`the sentence asks for ${g}, the answer of the picture ${w}`); }); }
  if (mode === 'diktamen') $('[data-s2a-check]').each((i, e) => { if (!$(e).find('circle').length) f.push('the tick box is not a ring (it looks like the mark box)'); });
  if (mode === 'tvabetydelser') $('[data-s2a-child] [data-svb-one]').each((i, e) => { const s = $(e).attr('data-svb-one'); const r = right(e); const sense = r.find('img').length ? r.find('img').attr('data-svb-pic') : '#' + r.find('[data-s2a-drawn]').attr('data-s2a-drawn'); if (SENSE[s] !== sense) f.push(`"${s}": the right picture ${sense} (the gate: ${SENSE[s]})`); });
  return f;
}
/** pooled measures for the tells */
const FIXED_ORDER = new Set(['fragor', 'skapare', 'hardmjuk']);
function collect(id, lv, html, acc) {
  const $ = cheerio.load(html, null, false);
  const add = (k, v) => (acc[k] = acc[k] || []).push(v);
  const [mode] = TYPES[id];
  $('[data-svb-one]').each((i, e) => {
    const a = $(e).find('[data-svb-answer]').toArray(); const k = a.findIndex((x) => $(x).attr('data-svb-answer') === 'right');
    if (!FIXED_ORDER.has(mode)) for (let j = 0; j < a.length; j++) add(`pos${j}of${a.length}`, k === j ? 1 : 0);
    const L = a.map((x) => optText($, x).length);
    if (L.every((x) => x > 0) && a.length >= 2 && new Set(L).size > 1) { const mx = Math.max(...L), mn = Math.min(...L); add(`rightLongest${a.length}`, L[k] === mx && L.filter((x) => x === mx).length === 1 ? 1 : 0); add(`rightShortest${a.length}`, L[k] === mn && L.filter((x) => x === mn).length === 1 ? 1 : 0); }
  });
  if (mode === 'hardmjuk') $('[data-s2a-child] [data-s2a-item]').each((i, e) => { const r = $(e).find('[data-svb-answer="right"] [data-svb-label]').first().attr('data-svb-label'); if (r) add('softSlot' + i, r === 'mjukt' ? 1 : 0); });
  if (mode === 'fragor') $('[data-s2a-item][data-s2a-kind]').each((i, e) => add('thinkSlot' + i, $(e).attr('data-s2a-kind') === 'think' ? 1 : 0));
  // the sort split: not the same count on every page, and every slot of either kind
  const bins = $('[data-s2a-bin]').toArray().map((b) => $(b).attr('data-s2a-bin'));
  if (bins.length) { const words = $('[data-s2a-child] [data-s2a-item]').toArray().map((e) => $(e).attr('data-s2a-item')).filter((w) => /^\p{L}+$/u.test(w)); if (words.length) { const k0 = bins[0]; add(`split_${bins.length}_${words.length}`, words.filter((w) => sortKey(mode, w) === k0).length); words.forEach((w, i) => add('firstBinSlot' + i, sortKey(mode, w) === k0 ? 1 : 0)); } }
  // where the doubled (or the second) spelling sits among the gaps
  if (['dubbel', 'kck', 'mm'].includes(mode)) $('[data-s2a-frame] [data-s2a-gap]').each((i, e) => add('doubleSlot' + i, String($(e).attr('data-s2a-gap')).length === 2 ? 1 : 0));
  if (mode === 'jljud') { const links = $('[data-s2a-link]').toArray().map((e) => $(e).attr('data-s2a-link')), means = $('[data-s2a-mean]').toArray().map((e) => $(e).attr('data-s2a-mean')); for (let p = 0; p + 1 < links.length; p += 2) add('linkStraight', links[p] === means[p] ? 1 : 0); }
  if (mode === 'langkort') $('[data-s2a-markword]').each((i, e) => add('longSlot' + i, $(e).attr('data-s2a-len') === 'lang' ? 1 : 0));
}
function tellFaults(acc) {
  const f = [];
  const share = (k) => (acc[k] && acc[k].length ? acc[k].reduce((a, b) => a + b, 0) / acc[k].length : null);
  const inRange = (k, lo, hi) => { const s = share(k); if (s !== null && acc[k].length >= 30 && (s < lo || s > hi)) f.push(`${k} ${(s * 100).toFixed(1)} % (${(lo * 100).toFixed(0)}-${(hi * 100).toFixed(0)})`); };
  for (const k of Object.keys(acc)) {
    const m = /^pos(\d)of(\d)$/.exec(k); if (m) { const n = Number(m[2]); inRange(k, 1 / n - 0.13, 1 / n + 0.13); }
    const L = /^right(?:Longest|Shortest)(\d)$/.exec(k); if (L) inRange(k, 0, 1 / Number(L[1]) + 0.2);
    if (/^(softSlot|thinkSlot|firstBinSlot|doubleSlot|longSlot)\d+$/.test(k)) inRange(k, 0.15, 0.85);
    if (/^split_/.test(k) && acc[k].length >= 30 && new Set(acc[k]).size < 2) f.push(`${k}: the same split on every page (${acc[k][0]})`);
  }
  inRange('linkStraight', 0.2, 0.8);
  return f;
}

/* ================================================================ main */
(async () => {
  // 1. registry
  for (const id of IDS) {
    const t = loadType(id);
    ok(JSON.stringify(t.onlyLocales) === '["sv"]', `${id}: onlyLocales ${JSON.stringify(t.onlyLocales)}`);
    ok(t.gradeBand === 'G2', `${id}: grade band ${t.gradeBand}`);
    for (const other of ['en', 'de', 'no', 'da']) { let refused = false; try { t.build({ theme: null, difficulty: 2, locale: other, unit: null }, { rng: makeRng('x'), variant: 1 }); } catch (e) { refused = true; } ok(refused, `${id}: builds a ${other} page`); }
    const s = resolveStrings(id, 'sv', t);
    ok(s.source === 'locale', `${id}: no Swedish title and instruction`);
    ok(s.title.length <= 70 && (!s.printTitle || s.printTitle.length <= 70), `${id}: the title has ${s.title.length} characters (70 at most)`);
    const ins = [];
    for (const lv of [1, 2, 3]) for (const L of ['sv', 'en']) { let x; try { x = withLevelInstruction(resolveStrings(id, L, t), id, lv, L); } catch (e) { x = null; } ok(x && x.instruction && x.instruction.length > 20, `${id} L${lv}: no ${L} level instruction`); if (L === 'sv' && x) ins.push(x.instruction); }
    ok(new Set(ins).size === 3, `${id}: the levels share an instruction`);
  }
  // 2. bank
  const bf = bankFaults(B);
  ok(!bf.length, 'bank: ' + bf.slice(0, 14).join(' | '));
  // 3 + 4. pages and tells
  const pools = {}, sigs = {}, distinct = {}, pooled = {};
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
        { const $p = cheerio.load(pg.html, null, false); const P = (pooled[id + lv] = pooled[id + lv] || new Set()); $p('[data-s2a-item], [data-s2a-gap], [data-s2a-first], [data-s2a-opt], [data-sv-sentence]').each((i, e) => { for (const a of ['data-s2a-item', 'data-s2a-gap', 'data-s2a-first', 'data-s2a-opt', 'data-sv-sentence']) if (e.attribs[a] !== undefined) P.add(a + '=' + e.attribs[a]); }); for (const w of dictation(cheerio.load(pg.gateHtml, null, false))) P.add('dict=' + w); }
        seen.add(crypto.createHash('sha1').update(pg.gateHtml).digest('hex'));
        if (s === 1) { pools[id + lv] = pg; pg.instruction = instr; const $s = cheerio.load(pg.html, null, false); sigs[id + lv] = $s('[data-s2a-item], [data-svb-one], [data-s2a-bin], [data-s2a-frame]').toArray().map((e) => Object.keys(e.attribs).filter((a) => /^data-(s2a|svb)-/.test(a)).join('.')).join(',') + '|' + ['[data-svb-draw]', '[data-svb-write]', '[data-sv-read]', '[data-svb-answer]', 'img', '[data-svb-tick]', '[data-s2a-gap]'].map((q) => $s(q).length).join('.') + '|' + crypto.createHash('sha1').update($s('*').toArray().map((e) => e.name + '[' + Object.keys(e.attribs).filter((a) => a.startsWith('data-')).sort().join(',') + ']').join('>')).digest('hex'); }
      }
      // a class hands out two copies: copy 1 and copy 2 of a level are not one page
      if (!(ONE_COPY[id] || []).includes(lv)) { const h = (s) => crypto.createHash('sha1').update(buildPage(t, lv, s).gateHtml).digest('hex'); ok(h(1) !== h(2), `${id} L${lv}: copies 1 and 2 are one page`); }
      const tf = tellFaults(acc);
      ok(!tf.length, `${id} L${lv} tells: ${tf.join(' | ')}`);
      const dmin = Math.min(SEEDS, DMIN[id] !== undefined ? DMIN[id] : 20);
      distinct[id + ' L' + lv] = seen.size;
      ok(seen.size >= dmin, `${id} L${lv}: only ${seen.size} distinct pages in ${SEEDS} (at least ${dmin})`);
    }
    // the levels differ: in the shape of the page, or in what the child reads and writes over the seeds
    const key = (lv) => sigs[id + lv] + '#' + [...(pooled[id + lv] || [])].sort().join('|');
    ok(new Set([1, 2, 3].map(key)).size === 3, `${id}: two levels print the same page shape with the same words`);
    process.stdout.write(id + ' ');
  }
  console.log(`\nbuild sweep: ${built} pages (${SEEDS} seeds a level), ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  console.log('distinct pages: ' + Object.entries(distinct).map(([k, v]) => `${k} ${v}`).join(', '));

  // 6. poisons (bank, page, tells, parser), each against a clean control
  let killed = 0, poisons = 0;
  const clean = (name, faults) => { poisons++; if (!faults.length) killed++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON) {
    const clone = (o) => JSON.parse(JSON.stringify(o));
    clean('PB0 the bank as it is', bankFaults(B));
    const PB = (name, spoil, re) => { const b = clone(B); spoil(b); judge(name, bankFaults(b), re); };
    PB('PB1 a refused picture (the lamb that reads får)', (b) => { b.PICS.lamm = 'farm animals/lamb'; }, /refused picture/);
    PB('PB2 a picture under another word', (b) => { b.PICS.räv = 'pets/cat'; }, /räv: pets\/cat shows "katt"/);
    PB('PB3 a black-and-white picture', (b) => { b.PICS.mus = 'animals bw/mouse'; }, /no colour picture/);
    PB('PB4 sol filed with a short vowel', (b) => { b.LEN1.find((x) => x[0] === 'sol')[1] = 'kort'; }, /sol filed as kort/);
    PB('PB5 katt with one t in the gap', (b) => { const d = b.DUB.find((x) => x[0] === 'katt'); d[2] = 't'; d[1] = 'kat'; }, /katt: the gap t|parts are not/);
    PB('PB6 hand filed as a doubled consonant', (b) => { b.TWO.find((x) => x[0] === 'hand')[1] = 'dubbel'; }, /hand filed as dubbel/);
    PB('PB7 a sentence answered with the other word of its pair', (b) => { b.PAIR_SENT[0][3] = 'glass'; }, /answered glass \(the gate: glas\)/);
    PB('PB8 bok with ck', (b) => { const d = b.KCK.find((x) => x[0] === 'bok'); d[2] = 'ck'; d[1] = 'bo'; }, /bok: ck after a lang vowel|parts are not/);
    PB('PB9 hemma with one m in the gap', (b) => { b.MM_SENT[0][2] = 'm'; }, /m \(the gate: mm\)/);
    PB('PB10 katten spelled katen', (b) => { b.NOUNS[0][1] = 'katen'; }, /katt: katen/);
    PB('PB11 stor compared storare', (b) => { b.ADJ.find((a) => a[0] === 'stor')[1] = 'storare'; }, /stor: storare/);
    PB('PB12 kyrka filed as hard', (b) => { b.HS.find((x) => x[0] === 'kyrka')[2] = 'hard'; }, /kyrka filed as hard/);
    PB('PB13 a detective word with a wrong explanation', (b) => { b.DETECT[0].words[0].right = 'en stor sten'; }, /lykta explained as "en stor sten"/);
    PB('PB14 a think question filed as in the text', (b) => { b.STORIES[0].q[5].kind = 'text'; }, /Varför sitter de tysta på stenen\?" filed as text/);
    PB('PB15 a wave sentence filed under the scale', (b) => { const m = b.TWO_MEAN[0]; [m.s1[0], m.s2[0]] = [m.s2[0], m.s1[0]]; }, /filed as våg/);
    PB('PB16 ng in a stage-11 text (en ung ekorre)', (b) => { b.FLOW[0].text[0] = 'I parken | bor en ung ekorre.'; }, /ung \(ng[,)]/);
    PB('PB17 Astrid Lindgren filed as both', (b) => { b.CREATORS.find((c) => c.name === 'Astrid Lindgren').role = 'både'; }, /Astrid Lindgren filed as både/);
    PB('PB18 a wrong lasso answer put first', (b) => { const l = b.STORIES[0].lasso.vem; [l[0], l[1]] = [l[1], l[0]]; }, /the lasso answer "Ella och mormor"/);
    PB('PB19 kyrka filed as sj-ljud', (b) => { b.SJTJ_WORDS.find((x) => x[0] === 'kyrka')[1] = 'sj'; }, /kyrka filed as sj-ljud/);
    PB('PB20 get spelled with j', (b) => { b.JL.find((x) => x[0] === 'get')[1] = 'j'; }, /get: the j-spelling j/);
    PB('PB21 a misspelling that is a word', (b) => { b.TWO_SENT[0][2] = 'hand'; }, /the wrong spelling is a word/);
    PB('PB22 a fix text with a fourth misspelling', (b) => { b.MM_FIX[0].text = b.MM_FIX[0].text.replace('glömmer', 'glömer'); }, /misspells more words: glömer/);
    PB('PB23 a colour filed as a size', (b) => { b.DESCRIBE[0].size.push('blå'); }, /blå filed as a size/);
    PB('PB24 the lake picture under sjö kept, the singing girl renamed', (b) => { b.PICS.tjej = 'activities/singing'; }, /tjej: activities\/singing shows "sjunga"/);
    PB('PB25 a think question answered in the text (Ali blir glad)', (b) => { b.STORIES[1].text.push('Ali blir glad.'); }, /"Hur tror du att Ali mår när Olle kommer med mössan\?" is answered in the text/);
    PB('PB26 an explanation printed in the text', (b) => { b.DETECT[0].text[3] = 'Snart kommer de fram till en glänta, en öppen plats.'; }, /glänta: the text prints its explanation/);
    PB('PB28 a tj/sj pair whose spelling shows the answer (tjock/sjuk)', (b) => { b.TJ_SJ_PAIRS.push(['tjock', 'sjuk']); }, /tjock\/sjuk: the spelling tj shows the answer/);
    PB('PB27 the pillow picture back under kudde', (b) => { b.PICS.kudde = 'around the house/pillow'; }, /kudde: around the house\/pillow is a refused picture/);
    // page poisons: a real page, spoiled once
    const $do = (h, fn) => { const $ = cheerio.load(h, null, false); fn($); return $.html(); };
    const PA = (name, id, lv, fn, re) => { if (!pools[id + lv]) return; const h = $do(pools[id + lv].gateHtml, fn); if (h === pools[id + lv].gateHtml) { judge(name, ['the spoil changed nothing'], /^$/); return; } judge(name, pageFaults(id, lv, h, pools[id + lv].instruction), re); };
    for (const id of IDS) for (const lv of [1, 2, 3]) if (pools[id + lv]) clean(`PA0 ${id} L${lv} as built`, pageFaults(id, lv, pools[id + lv].gateHtml, pools[id + lv].instruction));
    PA('PA1 a word with ng printed on a stage-11 page', 'G2-711', 1, ($) => { $('[data-sv-read]').first().attr('data-sv-read', 'ingen'); }, /"ingen" printed for sv-read is not readable at stage 11/);
    PA('PA2 a stamp that is not the drawn word', 'G2-712', 1, ($) => { $('[data-sv-read]').eq(3).attr('data-sv-read', 'mus'); }, /strokes drawn for "mus" are not the word/);
    PA('PA3 a refused picture', 'G2-703', 1, ($) => { const im = $('img[data-svb-pic]').first(); im.attr('src', String(im.attr('src')).replace(/[^/]+\/[^/]+@\dx\.(webp|png)$/, 'farm animals/lamb@3x.webp')); }, /refused picture: farm animals\/lamb/);
    PA('PA4 a picture stamped with another word', 'G2-703', 1, ($) => { $('img[data-svb-pic]').first().attr('data-svb-pic', 'katt'); }, /stamped katt shows/);
    PA('PA5 a word marked with the wrong vowel length', 'G2-703', 1, ($) => { const e = $('[data-s2a-markword]').first(); e.attr('data-s2a-len', e.attr('data-s2a-len') === 'lang' ? 'kort' : 'lang'); }, /stamped (lang|kort) \(the gate/);
    PA('PA6 a doubled gap after a long vowel', 'G2-704', 1, ($) => { $('[data-s2a-frame]').each((i, e) => { const g = $(e).find('[data-s2a-gap]'); if (g.attr('data-s2a-gap').length === 1) { g.attr('data-s2a-gap', g.attr('data-s2a-gap').repeat(2)); $(e).attr('data-s2a-frame', $(e).find('[data-s2a-part]').first().attr('data-s2a-part') + g.attr('data-s2a-gap') + ($(e).find('[data-s2a-part]').eq(1).attr('data-s2a-part') || '')); return false; } return true; }); }, /the gap (\w)\1 after a lang vowel/);
    PA('PA7 the long word of a pair stamped right', 'G2-704', 1, ($) => { const g = $('[data-svb-one]').first(); const r = g.find('[data-svb-answer="right"]'), w = g.find('[data-svb-answer="wrong"]'); r.attr('data-svb-answer', 'wrong'); w.attr('data-svb-answer', 'right'); }, /the right word \S+ has a (lang|kort) vowel/);
    PA('PA8 a group with two right answers', 'G2-712', 2, ($) => { $('[data-svb-one]').first().find('[data-svb-answer]').attr('data-svb-answer', 'right'); }, /\d right of \d/);
    PA('PA9 k after a short vowel', 'G2-707', 1, ($) => { $('[data-s2a-gap="ck"]').first().attr('data-s2a-gap', 'k'); }, /k after a kort vowel|is printed as/);
    PA('PA10 mm at the end of a word', 'G2-708', 2, ($) => { $('[data-s2a-gap="m"]').first().attr('data-s2a-gap', 'mm'); }, /mm before|is printed as/);
    PA('PA11 a fix text that names a word spelled right', 'G2-708', 3, ($) => { const e = $('[data-s2a-fixtext]'); e.attr('data-s2a-fixtext', e.attr('data-s2a-fixtext').split(',').slice(0, 2).concat(['Ella']).join(',')); }, /Ella is not misspelled|misspells more words/);
    PA('PA12 a sort box with too few rows', 'G2-705', 2, ($) => { const b = $('[data-s2a-bin]').first(); b.attr('data-s2a-binrows', '1'); b.find('[data-svb-write]').slice(1).remove(); }, /has 1 rows for \d+ words/);
    PA('PA13 a story question stamped as in the text', 'G2-714', 2, ($) => { $('[data-s2a-kind="think"]').first().attr('data-s2a-kind', 'text'); }, /stamped text \(the gate: think\)/);
    PA('PA14 a wrong lasso answer stamped right', 'G2-715', 1, ($) => { const g = $('[data-svb-one]').first(); g.find('[data-svb-answer="right"]').attr('data-svb-answer', 'wrong'); g.find('[data-svb-answer="wrong"]').first().attr('data-svb-answer', 'right'); }, /the right answer "/);
    PA('PA15 an illustrator stamped as the writer', 'G2-716', 1, ($) => { const g = $('[data-svb-one]').first(); const r = g.find('[data-svb-answer="right"]'), w = g.find('[data-svb-answer="wrong"]').first(); r.attr('data-svb-answer', 'wrong'); w.attr('data-svb-answer', 'right'); }, /the right role/);
    PA('PA16 a definite form misspelled', 'G2-717', 1, ($) => { const e = $('[data-s2a-answer]').first(); e.attr('data-s2a-answer', e.attr('data-s2a-answer') + 'n'); }, /\(the gate: /);
    PA('PA17 a comparison misspelled', 'G2-718', 3, ($) => { const e = $('[data-s2a-item="bra"], [data-s2a-item="liten"]').first().length ? $('[data-s2a-item="bra"], [data-s2a-item="liten"]').first() : $('[data-s2a-answer]').first(); e.attr('data-s2a-answer', 'bra' + 'are,braast'); }, /\(the gate: /);
    PA('PA18 a soft word with the hard box right', 'G2-719', 1, ($) => { const it = $('[data-s2a-child] [data-s2a-item]').filter((i, e) => /^(k[eiyäö]|g[eiyäö])/.test($(e).attr('data-s2a-item'))).first(); const g = it.find('[data-svb-one]'); g.find('[data-svb-answer]').attr('data-svb-answer', 'wrong'); g.find('[data-svb-answer]').first().attr('data-svb-answer', 'right'); }, /the right box hårt \(the gate: soft\)/);
    PA('PA19 sk in the gap of an sj-word', 'G2-720', 1, ($) => { const g = $('[data-s2a-gap="sj"]').first(); g.attr('data-s2a-gap', 'sk'); g.closest('[data-s2a-frame]').attr('data-s2a-frame', 'sk' + (g.next('[data-s2a-part]').attr('data-s2a-part') || '')); }, /the gap sk \(the gate: sj\)/);
    PA('PA20 the sj-word of a pair stamped right', 'G2-721', 1, ($) => { const g = $('[data-svb-one]').first(); const r = g.find('[data-svb-answer="right"]'), w = g.find('[data-svb-answer="wrong"]'); r.attr('data-svb-answer', 'wrong'); w.attr('data-svb-answer', 'right'); }, /has no tj-ljud/);
    PA('PA21 jul linked to the wheel', 'G2-722', 1, ($) => { const m = $('[data-s2a-mean]'); const a = m.eq(0).attr('data-s2a-mean'), b = m.eq(1).attr('data-s2a-mean'); m.eq(0).attr('data-s2a-mean', b); m.eq(1).attr('data-s2a-mean', a); }, /links to .* \(the gate: /);
    PA('PA22 a tj-word stamped sj', 'G2-723', 1, ($) => { $('[data-s2a-item][data-s2a-kind="tj"]').first().attr('data-s2a-kind', 'sj'); }, /stamped sj-ljud/);
    PA('PA23 a sentence with the other meaning right', 'G2-724', 1, ($) => { const g = $('[data-s2a-child] [data-svb-one]').first(); const r = g.find('[data-svb-answer="right"]'), w = g.find('[data-svb-answer="wrong"]'); r.attr('data-svb-answer', 'wrong'); w.attr('data-svb-answer', 'right'); }, /the right picture .* \(the gate: /);
    PA('PA24 a picture twice', 'G2-703', 1, ($) => { const im = $('img[data-svb-pic]'); im.eq(1).attr('src', im.eq(0).attr('src')).attr('data-svb-pic', im.eq(0).attr('data-svb-pic')); }, /a picture twice/);
    PA('PA25 the lake picture without its word', 'G2-720', 1, ($) => { const it = $('[data-s2a-item]').filter((i, e) => $(e).find('img').length && !$(e).find('img[data-svb-pic="sjö"]').length).first(); const im = it.find('img').first(); im.attr('src', String(im.attr('src')).replace(/[^/]+\/[^/]+@\dx\.(webp|png)$/, 'camping/lake@3x.webp')).attr('data-svb-pic', 'sjö'); }, /the picture of sjö stands without its printed word/);
    PA('PA26 one option alone with a capital', 'G2-715', 1, ($) => { const o = $('[data-svb-one]').eq(1).find('[data-s2a-opt]').first(); o.attr('data-s2a-opt', o.attr('data-s2a-opt').replace(/^./, (c) => c.toUpperCase())); }, /one option alone starts with a capital|not readable/);
    PA('PA27 a dictation word twice', 'G2-704', 3, ($) => { const t = $('[data-gate-tpage]'); t.html(t.html().replace(/2\. (\p{L}+)/u, (m, w) => '2. ' + (/1\. (\p{L}+)/u.exec(t.text()) || [, w])[1])); }, /a dictation word twice/);
    PA('PA29 the sign of a pair asks for the other word', 'G2-704', 2, ($) => { const e = $('[data-s2a-want]').first(); e.attr('data-s2a-want', e.attr('data-s2a-want') === 'lang' ? 'kort' : 'lang'); }, /the sign drawn is not the sign asked for/);
    PA('PA30 a pair without its sign', 'G2-704', 1, ($) => { $('[data-s2a-want]').first().removeAttr('data-s2a-want'); }, /no sign says which word to ring/);
    PA('PA32 a box with fewer rows than its words', 'G2-723', 2, ($) => { const b = $('[data-s2a-bin]').first(); const n = Number(b.attr('data-s2a-binrows')); b.attr('data-s2a-binrows', String(n - 4)); b.find('[data-svb-write]').slice(n - 4).remove(); }, /has \d+ rows for \d+ words/);
    PA('PA33 a mark asked for over the vowel', 'G2-703', 1, ($) => { $('[data-svb-label]').filter((i, e) => /Lång vokal/.test($(e).attr('data-svb-label'))).first().attr('data-svb-label', 'Streck över lång vokal'); }, /a mark asked for over the vowel/);
    if (pools['G2-7031']) judge('PA33b the old instruction (a stroke over the vowel)', pageFaults('G2-703', 1, pools['G2-7031'].gateHtml, 'Säg ordet till bilden. Sätt ett streck över vokalen om den är lång och en prick om den är kort.'), /a mark asked for over the vowel/);
    PA('PA34 a sentence that prints the answer of another', 'G2-706', 2, ($) => { const g = $('[data-svb-one]').filter((i, e) => /^mening /.test($(e).attr('data-svb-one'))); const r = g.first().find('[data-svb-answer="right"]').attr('data-s2a-opt'); const s = g.eq(1).closest('[data-s2a-item]').find('[data-sv-sentence]').first(); s.attr('data-sv-sentence', s.attr('data-sv-sentence') + ' ' + r); }, /the answer \S+ is printed elsewhere/);
    if (pools['G2-7171']) judge('PA34c the old example (en katt, katten) on a page with that picture', pageFaults('G2-717', 1, pools['G2-7171'].gateHtml, (() => { const $q = cheerio.load(pools['G2-7171'].gateHtml, null, false)('[data-s2a-answer]').first(); return 'Skriv ordet i bestämd form: en ' + $q.attr('data-s2a-item') + ', ' + $q.attr('data-s2a-answer') + '.'; })()), /the instruction shows the answer of/);
    PA('PA34d a box example that is an item', 'G2-705', 1, ($) => { $('[data-s2a-example]').first().attr('data-s2a-example', $('[data-s2a-child] [data-s2a-item]').first().attr('data-s2a-item')); }, /the box example \S+ is an item/);
    PA('PA35 a word that fits two sort boxes (sjöstjärna)', 'G2-720', 2, ($) => { $('[data-s2a-child] [data-s2a-item]').filter((i, e) => /^sj/.test($(e).attr('data-s2a-item'))).first().attr('data-s2a-item', 'sjöstjärna'); }, /sjöstjärna fits two boxes \(sj, stj\)/);
    PA('PA36 a rule label that the page\'s own words contradict', 'G2-708', 2, ($) => { $('[data-s2a-rule]').attr('data-s2a-rule', 'Ett m i slutet av ordet: rum, hem, kam. Mm när ordet får en ändelse: rummet, hemma, kammen.'); const s = $('[data-sv-sentence]').first(); s.attr('data-sv-sentence', s.attr('data-sv-sentence') + ' Hon glömde limet.'); }, /the rule "mm när ordet får en ändelse" wants 2 m in glömde/);
    PA('PA37 the tick ring drawn as a box', 'G2-709', 1, ($) => { $('[data-s2a-check]').first().find('circle').replaceWith('<rect x="1" y="1" width="26" height="26"/>'); }, /the tick box is not a ring/);
    PA('PA31 a frame that spells another word than its picture', 'G2-707', 1, ($) => { const e = $('[data-s2a-frame]').first(); e.attr('data-s2a-frame', e.attr('data-s2a-frame') + 'a'); }, /the frame spells another word than the picture/);
    PA('PA28 a page stamped with another stage', 'G2-721', 2, ($) => { $('[data-dk="sv-2a"]').attr('data-s2a-stage', '11'); }, /the page says stage 11/);
    // tells, both ways: a too-high and a too-low share must fail; a share in the middle must pass
    const T = (name, acc, re) => judge(name, tellFaults(acc), re);
    const ones = (n, k) => Array(k).fill(1).concat(Array(n - k).fill(0));
    T('PT1 the right word always first of two', { pos0of2: ones(100, 100), pos1of2: ones(100, 0) }, /pos0of2 100/);
    T('PT2 the right word never first of three', { pos0of3: ones(100, 0), pos1of3: ones(100, 50), pos2of3: ones(100, 50) }, /pos0of3 0\.0/);
    T('PT3 the right explanation always the longest', { rightLongest3: ones(100, 90) }, /rightLongest3 90/);
    T('PT4 the same split on every page', { split_2_8: Array(60).fill(4) }, /split_2_8: the same split/);
    T('PT5 the doubled gap always in the first row', { doubleSlot0: ones(100, 95) }, /doubleSlot0 95/);
    T('PT6 the doubled gap never in the first row', { doubleSlot0: ones(100, 5) }, /doubleSlot0 5\.0/);
    T('PT7 every word straight across from its meaning', { linkStraight: ones(100, 100) }, /linkStraight 100/);
    T('PT8 no word straight across from its meaning', { linkStraight: ones(100, 0) }, /linkStraight 0\.0/);
    clean('PT0 pooled measures in the middle', tellFaults({ pos0of2: ones(100, 50), pos1of2: ones(100, 50), rightLongest3: ones(100, 40), split_2_8: [3, 4, 5].concat(Array(57).fill(4)), doubleSlot0: ones(100, 50), linkStraight: ones(100, 50) }));
    // the parser itself: a clean control and its poisons
    judge('PS1 sol is read before stage 11 (control must NOT fail)', stageOf('sol').stage <= 10 ? ['control clean'] : ['control broken'], /control clean/);
    judge('PS2 katt waits for stage 11', stageOf('katt').stage === 11 ? ['katt 11'] : [], /katt 11/);
    judge('PS3 ung waits for stage 12', stageOf('ung').stage === 12 ? ['ung 12'] : [], /ung 12/);
    judge('PS4 sked (sk before e) waits for stage 13, skola does not', stageOf('sked').stage === 13 && stageOf('skola').stage <= 11 ? ['ok'] : [], /^ok$/);
    judge('PS5 kyrka (k before y) waits for stage 14, katt does not', stageOf('kyrka').stage === 14 && stageOf('katt').stage === 11 ? ['ok'] : [], /^ok$/);
    judge('PS6 göra and hjärta wait for stage 15, gata does not', stageOf('göra').stage === 15 && stageOf('hjärta').stage === 15 && stageOf('gata').stage <= 10 ? ['ok'] : [], /^ok$/);
    judge('PS7 chans is no word of the scope', stageOf('chans').stage === 99 ? ['ch 99'] : [], /ch 99/);
    judge('PS8 the rules: kotte has a doubled consonant, hand two; mm before -et, m at the end', twoKind('kotte') === 'dubbel' && twoKind('hand') === 'tva' && mmGap('et') === 'mm' && mmGap('') === 'm' && mmFix('rumet') === 'rummet' ? ['ok'] : [], /^ok$/);
    judge('PS9 the forms: äpple → äpplet, mössa → mössan, katter → katterna, hög → högre', defSing('äpple') === 'äpplet' && defSing('mössa') === 'mössan' && defPl('katter') === 'katterna' && compare('hög')[0] === 'högre' ? ['ok'] : [], /^ok$/);
    console.log(`poisons (bank, page, tells, parser): ${killed}/${poisons} killed`);
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-f-sv-2a');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    /** the teacher's page: every line at 11-12 pt (14.6-16 px) */
    const teacherFont = () => page.evaluate(() => { const f = []; document.querySelectorAll('[data-lcs-extra-page] [data-sv-tpage-line]').forEach((l) => { l.querySelectorAll('*').forEach((e) => { if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return; const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 14.5 || fs > 16.1) f.push(`the teacher's page text is ${fs} px (11-12 pt)`); }); }); return [...new Set(f)]; });
    try {
      for (const id of IDS) {
        const t = loadType(id);
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= (QUICK ? 1 : 2); v++) {
            const strings = withLevelInstruction(resolveStrings(id, 'sv', t), id, lv, 'sv');
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'sv', strings, variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || [], await teacherFont());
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
            for (const x of await t.verify(page)) if (!/^extra page/.test(x)) faults.push(`seed ${s}: ${x}`);
          }
          swept += seen.size;
          ok(!faults.length, `${id} L${lv} layout sweep (${seen.size} distinct): ${faults.slice(0, 4).join(' | ')}`);
        }
        process.stdout.write(id + ' ');
      }
      // render poisons: a page spoiled in the browser must fail its check
      if (!NO_POISON) {
        const onPage = async (id, lv, baseName) => { const ty = loadType(id); const st = withLevelInstruction(resolveStrings(id, 'sv', ty), id, lv, 'sv'); await renderInstance({ type: ty, theme: null, difficulty: lv, locale: 'sv', strings: st, variant: 1, page, outDir: OUTD, baseName }); return { ty, html: await page.evaluate(() => document.querySelector('main.ws-body').innerHTML) }; };
        const RP = async (P, name, fn, re, extra) => { await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, P.html); await page.evaluate(() => Promise.all([...document.images].map((im) => (im.complete ? 1 : new Promise((r) => { im.onload = im.onerror = r; }))))); if (fn) await page.evaluate(fn); const v = (await P.ty.verify(page)).concat(extra ? await extra() : []); if (re) judge(name, v, re); else clean(name, v); };
        const P1 = await onPage('G2-704', 1, 'poison1');
        await RP(P1, 'PR0 the gap page as built', null, null, teacherFont);
        await RP(P1, 'PR1 a gap box narrower than the others', () => { const g = document.querySelector('[data-s2a-gap]'); g.style.width = '30px'; }, /a gap box 30x|gap boxes of 2 widths/);
        await RP(P1, 'PR2 the teacher\'s page at 10 px', () => { document.querySelectorAll('[data-lcs-extra-page] [data-sv-tpage-line] *').forEach((e) => { e.style.fontSize = '10px'; }); }, /the teacher's page text is 10 px/, teacherFont);
        const P2 = await onPage('G2-705', 2, 'poison2');
        await RP(P2, 'PR3 the sort page as built');
        await RP(P2, 'PR4 a writing row 30 px high', () => { const r = document.querySelector('[data-svb-write]'); r.style.height = '30px'; r.style.minHeight = '0'; r.style.overflow = 'hidden'; }, /a writing row 30 px high|runs out/);
        await RP(P2, 'PR5 a picture shrunk to 30 px', () => { const im = document.querySelector('img[data-svb-pic]'); im.style.width = '30px'; im.style.height = '30px'; }, /a picture 30 px/);
        const P3 = await onPage('G2-703', 2, 'poison3');
        await RP(P3, 'PR6 the mark page as built');
        await RP(P3, 'PR7 no room under a word to mark (the mark goes under the vowel)', () => { const m = document.querySelector('[data-s2a-markword]'); m.style.paddingBottom = '0'; }, /no room to mark under/);
        const P4 = await onPage('G2-711', 1, 'poison4');
        await RP(P4, 'PR8 the story pages as built');
        await RP(P4, 'PR9 a story page that runs past its body', () => { const pg = document.querySelector('[data-lcs-extra-page] .ws-body'); const d = document.createElement('div'); d.style.height = '900px'; d.style.flexShrink = '0'; pg.appendChild(d); }, /extra page 1: the content runs \d+ px past its body/);
      }
    } finally { await browser.close(); }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
    if (!NO_POISON) console.log(`poisons in all: ${killed}/${poisons} killed`);
  }
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  const groups = new Map();
  for (const x of fails) { const k = x.replace(/seed \d+/g, 'seed N'); groups.set(k, (groups.get(k) || 0) + 1); }
  for (const [k, n] of [...groups].slice(0, 80)) console.log('  ✗ ' + (n > 1 ? '(' + n + 'x) ' : '') + k);
  process.exit(fails.length ? 1 : 0);
})();

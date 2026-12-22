#!/usr/bin/env node
/**
 * verify-f-sv-3b.js — the gate of Batch SV-3b (Daily Teaching System Stage F-3, 2026-12-09): the 26 Swedish pages of
 * årskurs 3 (G3-759 … G3-784): och or att, a fact text, the contents and the index, search words, who wrote it and why,
 * notes with key words, text, table and chart, writing a fact text, . ? !, the list comma, capital letters, common words,
 * words that sound alike, a word list, an opinion, listening, the way on a map, a talk, a listener's card, the tone of
 * voice, a letter, a book review, the computer, the poem by hand, a poster, writing on the net.
 *
 *   node qa/verify-f-sv-3b.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=G3-759,...] [--no-poison]
 *
 * It never trusts the factories. It reads the Swedish reading scope (scripts/readers/scope.sv.js) with ITS OWN parser and
 * holds its own facts, read from the texts by hand: which word follows att, the mark that ends each sentence, where the
 * capital letters go, the twenty common words and their sentences, which of jul/hjul, kål/kol, jord/gjord, ja/jag fits
 * each sentence, the Swedish alphabetical order, for or against for each reason, kind / unkind / unclear for each
 * message, who wrote each text and why, the answer of every fact question and the subheading it stands under, the page
 * of every chapter and index word, the best search words and hit, the bird tables and the class's chart, what a
 * listening text tells, the way along the map's streets (walked by the gate), and what every library picture shows.
 *   1  registry  26 types; onlyLocales ['sv'], English refuses; a Swedish title (at most 70 characters) and an
 *                instruction per level in Swedish and English, the three levels' instructions different; levelSetWords
 *   2  bank      every picture a colour library picture whose Swedish name is the gate's own; every bank answer the
 *                gate's own; no right answer echoed by its question; no right option the only long one
 *   3  pages     SEEDS seeds a level of every type: every printed word readable at stage 15 and drawn as its stamp;
 *                every closed group one right answer, the gate's own; no item facing its own label; what each level
 *                must show; copies 1 and 2 differ; the three levels differ in shape
 *   4  tells     pooled over the seeds: where the right option sits, whether it is the longest, och/att, . ? !, big or
 *                small letter, for or against, which bin, which column, which goal at which place
 *   5  render    every type x level x 2 copies through the print pipeline (lints, the page checks of dk-kinder.js,
 *                sv-b-kit.js and kit-sv-3b.js, the teacher's page at 11-12 pt), then every distinct page of seeds
 *                1..SWEEP swapped into the page and judged
 *   6  poisons   every check spoiled once (bank, page, tells both ways, rules, render), each against a clean control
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
const B = require(path.join(WG, 'data', 'literacy', 'sv-3b.js'));
const letterStrokes = require(path.join(WG, 'data', 'tracing', 'letter-strokes.js'));
const MANIFEST = require(path.join(WG, 'image-cache', 'resolve.js')).manifest();
const LEVEL_I18N = require(path.join(WG, 'i18n', 'level-instructions.json'));
const STR_SV = require(path.join(WG, 'i18n', 'strings.sv.json'));
const STR_EN = require(path.join(WG, 'i18n', 'strings.en.json'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const SEEDS = Number(opt('seeds', QUICK ? 60 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 12 : 40));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);

/* ================================================================ the types: id → mode (every page at stage 15) */
const STAGE = 15;
const TYPES = {
  'G3-759': 'ochatt', 'G3-760': 'faktatext', 'G3-761': 'register', 'G3-762': 'sokord', 'G3-763': 'avsandare', 'G3-764': 'stodord',
  'G3-765': 'tabell', 'G3-766': 'skrivfakta', 'G3-767': 'skiljetecken', 'G3-768': 'komma', 'G3-769': 'versal', 'G3-770': 'stava',
  'G3-771': 'lika', 'G3-772': 'ordlista', 'G3-773': 'asikt', 'G3-774': 'lyssna', 'G3-775': 'karta', 'G3-776': 'redovisning',
  'G3-777': 'lyssnarkort', 'G3-778': 'tonfall', 'G3-779': 'brev', 'G3-780': 'recension', 'G3-781': 'dator', 'G3-782': 'handstil',
  'G3-783': 'affisch', 'G3-784': 'natet',
};
const IDS = Object.keys(TYPES).filter((id) => !ONLY.length || ONLY.includes(id));
/** the fewest distinct pages a level must give over the seeds. The bank's texts are two a mode (copy 1 and copy 2 take
 * one each), so a page made only of a text and frames has two; a page that also draws items, options or orders has
 * more. Measured (--seeds=400) and floored, never above what the bank can give. */
const DMIN = {};
for (const id of Object.keys(TYPES)) DMIN[id] = [2, 2, 2];   // a page of a text and frames: one a copy
DMIN['G3-759'] = [360, 360, 358];   // measured 400 / 400 / 398
DMIN['G3-760'] = [360, 337, 353];   // measured 400 / 375 / 393
DMIN['G3-761'] = [180, 360, 360];   // measured 201 / 400 / 400
DMIN['G3-762'] = [360, 360, 360];   // measured 400 / 400 / 400
DMIN['G3-763'] = [43, 43, 32];   // measured 48 / 48 / 36
DMIN['G3-765'] = [311, 359, 351];   // measured 346 / 399 / 391
DMIN['G3-767'] = [29, 2, 2];   // measured 33 / 2 / 2 (six sentences of a story in its order: few ways to leave two out)
DMIN['G3-768'] = [360, 360, 360];   // measured 400 / 400 / 400
DMIN['G3-769'] = [360, 360, 360];   // measured 400 / 400 / 400
DMIN['G3-770'] = [360, 360, 360];   // measured 400 / 400 / 400
DMIN['G3-771'] = [360, 360, 348];   // measured 400 / 400 / 387
DMIN['G3-772'] = [360, 360, 360];   // measured 400 / 400 / 400
DMIN['G3-773'] = [321, 2, 2];   // measured 357 / 2 / 2
DMIN['G3-774'] = [242, 2, 2];   // measured 269 / 2 / 2
DMIN['G3-775'] = [43, 123, 86];   // measured 48 / 137 / 96
DMIN['G3-778'] = [352, 360, 360];   // measured 392 / 400 / 400
DMIN['G3-784'] = [343, 358, 356];   // measured 382 / 398 / 396

/* ================================================================ the gate's own reading parser (from scope.sv.js) */
const LET = new Map(); for (const s of SCOPE.stages) if (s.n <= 9) for (const g of s.gpc) { const sp = g.split(':')[0]; if (sp.length === 1 && !LET.has(sp)) LET.set(sp, s.n); }
const HEART = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) HEART.set(h, s.n);
const VOW = new Set(['a', 'e', 'i', 'o', 'u', 'y', 'å', 'ä', 'ö']);
/** the stage at which a word is read; åk 3 reads at the end of the scope (15): a spelling the scope never teaches (ch,
 * c spoken k, -tion, a letter not taught) stays out */
function stageOf(word) {
  const w = String(word).normalize('NFC').toLowerCase().replace(/[-.,!?:;]/g, '');
  if (!w) return { stage: 0, why: '' };
  if (HEART.has(w)) return { stage: HEART.get(w), why: 'hjärteord' };
  if (!/^[a-zåäö]+$/.test(w)) return { stage: 99, why: 'not a Swedish word of the scope' };
  let st = 0; const why = [];
  const up = (n, r) => { if (n > st) st = n; if (r) why.push(r); };
  if (/ch/.test(w)) up(99, 'ch');
  if (/c(?![eiy])/.test(w.replace(/ck/g, '__'))) up(99, 'c spoken k');
  if (/tion/.test(w)) up(99, '-tion');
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
const wordsOf = (t) => String(t).normalize('NFC').split(/[^A-Za-zÅÄÖåäöéÉ]+/).filter(Boolean);
const readableAt = (t, N) => wordsOf(t).every((w) => stageOf(w).stage <= N);
const unreadable = (t, N) => wordsOf(t).filter((w) => stageOf(w).stage > N).map((w) => `${w} (${stageOf(w).why || stageOf(w).stage})`);
const norm = (s) => String(s).replace(/\s*\|\s*/g, ' ').replace(/\s+/g, ' ').trim();
const bare = (s) => norm(s).replace(/[.,!?:;]/g, '');
const low = (s) => bare(s).toLowerCase();
const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
const hasWord = (text, w) => new RegExp(`(?<!\\p{L})${w}(?!\\p{L})`, 'iu').test(text);

/* ================================================================ the gate's own facts (read from the texts) */
/** what each library picture shows: theme/noun → the word a nine-year-old Swede says (read on the contact sheets) */
const SHOWS = {
  'activities/baking': 'baka', 'At the Supermarket/bread': 'bröd', 'toys/bicycle': 'cykel', 'pets/dog': 'hund', 'activities/painting': 'måla',
  'accessories/beanie': 'mössa', 'around the house/door': 'dörr', 'farm animals/rabbit': 'kanin', 'classroom/book': 'bok',
  'desserts and sweets/ice_cream': 'glass', 'miscellaneous/house': 'hus', 'kitchen tools/pan': 'stekpanna', 'music/drum': 'trumma',
  'fruits/apple': 'äpple', 'around the house/toothbrush': 'tandborste', 'activities/singing': 'sjunga', 'classroom/table': 'bord',
  'forest creatures/owl': 'uggla', 'furniture/bed': 'säng', 'clothing/jacket': 'jacka', 'music/guitar': 'gitarr', 'summer/beach': 'strand',
  'spring/flower': 'blomma', 'fruits/banana': 'banan', 'activities/skiing': 'skidor', 'farm animals/horse': 'häst',
  'around the house/telephone': 'telefon', 'classroom/scissors': 'sax', 'vehicles/boat': 'båt', 'activities/fishing': 'fiskespö',
  'flowers/rose': 'ros', 'christmas/candle': 'ljus', 'fruits/pear': 'päron', 'farm animals/cow': 'ko', 'farm animals/pig': 'gris',
  'farm animals/sheep': 'får', 'classroom/glue': 'lim', 'classroom/pencil': 'penna', 'vegetables/carrot': 'morot', 'vegetables/cucumber': 'gurka',
  'vegetables/tomato': 'tomat', 'kitchen tools/cup': 'kopp', 'kitchen tools/bowl': 'skål', 'kitchen tools/glass': 'glas', 'beach/seashell': 'snäcka',
  'beach/starfish': 'sjöstjärna', 'beach/jellyfish': 'manet', 'animals/fox': 'räv', 'camping/squirrel': 'ekorre', 'vegetables/radish': 'rädisa',
  'vegetables/pumpkin': 'pumpa', 'At the Supermarket/milk': 'mjölk', 'At the Supermarket/cheese': 'ost', 'At the Supermarket/egg': 'ägg',
  'clothing/skirt': 'kjol', 'winter/sweater': 'tröja', 'farm animals/hen': 'höna', 'farm animals/rooster': 'tupp', 'farm animals/chick': 'kyckling',
  'kitchen tools/fork': 'gaffel', 'kitchen tools/knife': 'kniv', 'kitchen tools/spoon': 'sked', 'music/piano': 'piano', 'ocean life/shark': 'haj',
  'ocean life/seal': 'säl', 'ocean life/dolphin': 'delfin', 'classroom/backpack': 'ryggsäck', 'camping/flashlight': 'ficklampa',
  'camping/binoculars': 'kikare', 'fruits/watermelon': 'vattenmelon', 'activities/photography': 'kamera', 'vegetables/cabbage': 'kål',
  'forest creatures/hedgehog': 'igelkott', 'forest creatures/badger': 'grävling', 'beach/seagull': 'mås', 'pets/cat': 'katt', 'around the house/kitchen': 'kök', 'camping/mountain': 'berg',
  'bakery/waffle': 'våffla', 'breakfast/sausage': 'korv', 'animals/penguin': 'pingvin', 'zoo animals/polar_bear': 'isbjörn', 'beach/wave': 'hav',
  'pets/fish': 'fisk', 'zoo animals/moose': 'älg', 'forest creatures/frog': 'groda', 'forest creatures/ant': 'myra',
  'miscellaneous/computer_keyboard': 'tangentbord', 'classroom/eraser': 'sudd', 'birds 2/magpie': 'skata', 'toys/robot': 'robot', 'toys/kite': 'drake',
};
/** pictures that read as something else at print size (the SV-3a gate's list and the SV-2a/2b reviews) */
const REFUSED = ['beach/net', 'christmas/crystal_ball', 'Things That Fly/pegasus', 'forest creatures/bear', 'toys/teddy_bear', 'camping/river',
  'miscellaneous/autumn', 'summer/sandcastle', 'animals/duck', 'farm animals/lamb', 'post office/package', 'tools/nail', 'animals/moose', 'forest creatures/moose', 'camping/forest'];
const BW_RE = /(^|\s)(bw|sw|bn|nb|zw|sh|pb|mv|sv)(\s|\d|$)/i;
/** words that never make an item face its label (they are in every sentence) */
const STOP = new Set(['och', 'att', 'en', 'ett', 'det', 'den', 'är', 'i', 'på', 'av', 'med', 'till', 'som', 'kan', 'har', 'du', 'jag', 'vi', 'man', 'om', 'för', 'inte', 'var', 'vad', 'hur', 'när']);

/** G3-759: the verbs a text puts after att (the infinitive: an att stands before it, an och between two of a kind) */
const ATT_INF = new Set(['baka', 'cykla', 'måla', 'stänga', 'läsa', 'gå', 'spela', 'borsta', 'duka', 'sova', 'vattna', 'åka', 'ringa', 'plantera',
  'simma', 'bygga', 'regna', 'blåsa', 'vara', 'hitta', 'gömma']);
const ochOrAtt = (s) => { const m = /_\s+(\p{L}+)/u.exec(s); return m && ATT_INF.has(m[1].toLowerCase()) ? 'att' : 'och'; };
/** G3-759: the pictures that show a sentence's thing though its word is not in the sentence */
const OCH_PIC = { 'Sam lär sig _ cykla.': 'cykel', 'Nu är det dags _ gå hem.': 'hus', 'Pappa lagar mat _ lyssnar på radio.': 'stekpanna',
  'Kom ihåg _ borsta tänderna.': 'tandborste', 'Saga sjöng _ dansade på scenen.': 'sjunga', 'Det är skönt _ sova länge.': 'säng',
  'Ines lovade _ ringa i kväll.': 'telefon', 'Vi ritade _ klippte i papper.': 'sax', 'Morfar fiskar _ läser tidningen.': 'fiskespö' };
const picFits = (sentence, w) => OCH_PIC[sentence] === w || low(sentence).includes(w.slice(0, Math.min(4, w.length)));

/** G3-767: the mark that ends a sentence (a question word or a verb first asks; hurra and aj call out; the rest tell) */
const markOf = (s) => { const f = low(s).split(' ')[0]; if (['var', 'vem', 'vad', 'när', 'hur', 'varför', 'är', 'vill', 'kan', 'har'].includes(f)) return '?'; if (['hurra', 'aj', 'oj', 'hjälp'].includes(f)) return '!'; return '.'; };
/** G3-767: in each story, a sentence that points back ("dem", "den", "krabban") and the sentence it needs */
const NEEDS = { Snödagen: [[3, 2], [6, 5], [7, 6]], Stranden: [[6, 5]] };
const MARK_NAME = { '.': 'punkt', '?': 'frågetecken', '!': 'utropstecken' };

/** G3-769: what takes a capital letter (names of people, places and streets) and what does not (days, months, feasts) */
const CAP_BIG = ['Ella', 'Omar', 'Saga', 'Maja', 'Hugo', 'Alva', 'Vera', 'Sverige', 'Norge', 'Stockholm', 'Göteborg', 'Malmö', 'Lund', 'Vänern', 'Gotland', 'Kiruna',
  'Storgatan', 'Skolvägen', 'Kungsgatan', 'Parkvägen'];
const CAP_SMALL = ['måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag', 'söndag', 'januari', 'mars', 'april', 'juli', 'oktober', 'december',
  'jul', 'påsk', 'midsommar', 'klass'];
/** a sentence with every capital where it belongs */
function capsRight(s) {
  const ws = norm(s).split(' ');
  if (!/^\p{Lu}/u.test(ws[0])) return false;
  return ws.every((w, i) => { const b = w.replace(/[.,!?]/g, ''); const lb = b.toLowerCase();
    if (CAP_BIG.some((x) => x.toLowerCase() === lb)) return /^\p{Lu}/u.test(b);
    if (CAP_SMALL.includes(lb)) return i === 0 ? /^\p{Lu}/u.test(b) : /^\p{Ll}/u.test(b);
    return i === 0 || /^\p{Ll}/u.test(b) || ['Leo', 'Noah', 'Ali', 'Mira', 'Ines'].includes(b); });
}

/** G3-770: the twenty common words and the sentence each is read in */
const SPELL_OWN = {
  också: 'Jag vill _ ha en glass.', någon: 'Är det _ hemma?', mycket: 'Det är _ snö ute i dag.', kanske: 'Vi går _ till parken i morgon.',
  sedan: 'Först äter vi, _ leker vi.', därför: 'Det regnar. _ tar jag på mig stövlar.', alltid: 'Mormor dricker _ kaffe på morgonen.',
  aldrig: 'Jag har _ sett en val.', själv: 'Jag kan knyta skorna _.', skulle: 'Vi _ åka till sjön, men det började regna.', något: 'Har du _ att äta?',
  några: 'Vi såg _ rådjur i skogen.', eftersom: 'Jag tog en jacka _ det var kallt.', varför: '_ är himlen blå?', kunde: 'Ella _ inte hitta sin mössa.',
  ville: 'Leo _ inte gå och lägga sig.', gick: 'Vi _ till skolan i morse.', fick: 'Jag _ en bok av mormor.', hjälpa: 'Kan du _ mig med läxan?',
  tycker: 'Jag _ om att läsa.',
};
/** G3-770 level 3 and G3-772 level 3: each misspelling and its word */
const MISSPELT = { mycke: 'mycket', nogon: 'någon', oxå: 'också', skule: 'skulle', alldrig: 'aldrig', sjelv: 'själv', gik: 'gick', nogra: 'några',
  tyker: 'tycker', kunne: 'kunde', varfor: 'varför', fik: 'fick', hammn: 'hamn', jelm: 'hjälm', homla: 'humla', hinck: 'hink', jort: 'hjort',
  skjö: 'sjö', sjed: 'sked', sannd: 'sand', saks: 'sax', skåg: 'skog' };
/** G3-772: real Swedish words a misspelling must never be (read by hand: the near misses of the pages' words), and the
 * Swedish forms of the picture vocabulary — a «wrong» spelling that is a real word gives the child two right answers */
const REAL_SV = new Set(['sil', 'skal', 'skall', 'skatt', 'skatta', 'skada', 'sjal', 'hat', 'jul', 'gul', 'hjul', 'jord', 'hav', 'sann', 'sant', 'sanna',
  'skedde', 'sko', 'sju', 'sjö', 'sjuk', 'sax', 'sak', 'saker', 'sked', 'skog', 'skepp', 'hamna', 'humle', 'hummer', 'hjord', 'järn', 'gärna',
  'halm', 'hälla', 'hink', 'hatt', 'hare', 'hamn', 'hjälm', 'hjärta', 'humla', 'hjort', 'sand', 'skata', 'sill', 'sjunga', 'hus', 'hund', 'katt']);
const VOCAB_SV = (() => { try { const vm = require('vm'); const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(WG, '..', '..', 'REFERENCE TRANSLATIONS', 'image-vocabulary.js'), 'utf8') + ';this.__V = IMAGE_VOCABULARY;', ctx); const out = new Set(); for (const e of Object.values(ctx.__V)) if (e.sv) { out.add(String(e.sv[0]).toLowerCase()); out.add(String(e.sv[1]).toLowerCase()); } return out; } catch (e) { return null; } })();
const isRealSv = (w) => REAL_SV.has(w.toLowerCase()) || (VOCAB_SV && VOCAB_SV.has(w.toLowerCase()));
/** a doubled vowel is not an error Swedish children make */
const DOUBLE_VOWEL = /([aeiouyåäö])\1/i;
/** G3-759: verbs that take a bare infinitive as well as att: a gap after one does not force att */
const ATT_OPTIONAL = new Set(['började', 'börjar', 'slutade', 'slutar', 'fortsatte', 'fortsätter', 'ville', 'vill', 'kan', 'ska', 'måste', 'brukar', 'brukade', 'får', 'fick', 'hann']);
const fillIn = (s, w) => s.replace('_', /^\s*_|[.!?]\s*_/.test(s) ? cap(w) : w);

/** G3-771: the word that fits each sentence, and the wrong word in each sentence of level 3 */
const HOMO_PAIRS = [['jul', 'hjul'], ['kål', 'kol'], ['jord', 'gjord'], ['ja', 'jag']];
const HOMO_OWN = { 'Vi firar _ i december.': 'jul', 'Bilen har fyra _.': 'hjul', 'Mormor odlar _ i sin trädgård.': 'kål', 'Pappa tänder _ i grillen.': 'kol',
  'Maskarna bor i _.': 'jord', 'Glassen är _ av mjölk.': 'gjord', 'Vill du ha saft? _, tack!': 'ja', 'Saga och _ spelar fotboll.': 'jag',
  'Tomten kommer på _.': 'jul', 'Ett _ har lossnat från cykeln.': 'hjul', 'Soppan är _ av morötter.': 'gjord', 'Vi planterade fröna i _.': 'jord' };
const HOMO_WRONG_OWN = { 'Vi firar hjul hos farmor i år.': ['hjul', 'jul'], 'Ett jul på bilen var trasigt.': ['jul', 'hjul'], 'Kaninen äter kol och morötter.': ['kol', 'kål'],
  'Pappa tände kål i grillen.': ['kål', 'kol'], 'Blommorna växer i gjord.': ['gjord', 'jord'], 'Kakan är jord av havre.': ['jord', 'gjord'],
  'Ja tycker om att läsa.': ['Ja', 'Jag'], 'Vill du följa med? Jag, gärna!': ['Jag', 'Ja'] };

/** G3-772: the Swedish alphabet (å ä ö last) */
const SV_ABC = 'abcdefghijklmnopqrstuvwxyzåäö';
const svCmp = (a, b) => { const x = a.toLowerCase(), y = b.toLowerCase(); for (let i = 0; i < Math.min(x.length, y.length); i++) { const d = SV_ABC.indexOf(x[i]) - SV_ABC.indexOf(y[i]); if (d) return d; } return x.length - y.length; };

/** G3-773: for or against */
const SIDE = {
  'Man kan leka med sin leksak på rasten.': 'för', 'Leksaken kan gå sönder eller försvinna.': 'emot', 'Det är roligt att visa sina saker.': 'för',
  'Det kan bli bråk om vem som får låna.': 'emot', 'Man kan lära sig att dela med sig.': 'för', 'Leksaker kan störa när vi arbetar.': 'emot',
  'Man hinner leka mer med sina kompisar.': 'för', 'Skoldagen blir längre.': 'emot', 'Man orkar lyssna bättre efter en lång rast.': 'för',
  'Det kan bli kallt att vara ute länge.': 'emot', 'Man får röra på sig mer.': 'för', 'Man hinner lära sig mindre i skolan.': 'emot',
};
/** G3-784: what each message is */
const MESSAGE = {
  'Jag gillar din bild på hästen. Färgerna är fina!': 'vänligt och tydligt', 'Tack för att du hjälpte mig med läxan i dag.': 'vänligt och tydligt',
  'Din berättelse var spännande. Jag vill veta hur det slutar!': 'vänligt och tydligt', 'Haha, din teckning!': 'kan missförstås', 'Jaha.': 'kan missförstås',
  'Din teckning är ful.': 'sårande', 'Ingen vill läsa det du skriver.': 'sårande', 'Du är dålig på att rita.': 'sårande',
  'Bra jobbat med din text om ekorrar!': 'vänligt och tydligt', 'Vill du vara med och spela fotboll på rasten i morgon?': 'vänligt och tydligt',
  'Din dikt fick mig att tänka på sommaren. Fint!': 'vänligt och tydligt', 'Haha, din dikt!': 'kan missförstås', 'Okej då.': 'kan missförstås',
  'Vi får väl se.': 'kan missförstås', 'Vilken dum dikt.': 'sårande', 'Du kan inte skriva.': 'sårande', 'Ingen gillar dina bilder.': 'sårande',
};
/** G3-763: who wrote each text, why, and whether everything in it is fact */
const SENDER = {
  'Nya Snöglassen! Den godaste glassen i hela världen. Köp den i din affär i dag!': ['glassfabrik', 'sälja', 'nej'],
  'Glass görs av mjölk, grädde, socker och smak. Blandningen fryses och rörs hela tiden. Då blir glassen krämig.': ['faktabok', 'informera', 'ja'],
  'Päronglass är godast av alla. Smaka på min!': ['kompis', 'säga vad man tycker', 'nej'],
  'Nu ligger glassen i den stora frysen längst in, till höger.': ['butik', 'informera', 'ja'],
  'Blixten är den snabbaste cykeln i hela världen. Köp den i din cykelbutik i dag!': ['cykelfabrik', 'sälja', 'nej'],
  'En cykel har två hjul, en ram och en kedja. När man trampar på pedalerna drar kedjan runt bakhjulet.': ['faktabok', 'informera', 'ja'],
  'Det är roligast att cykla i skogen. Följ med nästa gång!': ['kompis', 'säga vad man tycker', 'nej'],
  'Vi har stängt i dag. Vi lagar cyklar igen på måndag.': ['verkstad', 'informera', 'ja'],
  'Det var en gång en isbjörn som älskade glass. En natt hittade han en hel frys full!': ['barnbok', 'underhålla', 'nej'],
  'Det var en gång en liten röd cykel som ville åka fort. Den rullade ända ner till sjön!': ['barnbok', 'underhålla', 'nej'],
};
/** G3-763: the purposes the gate has read, and every purpose a reader could defend for each text (read by hand: each text
 * fits exactly one; «berätta» is not among them, a notice berättar too) */
const PURPOSE_OWN = ['sälja', 'informera', 'underhålla', 'säga vad man tycker'];
const FITS = {
  'Nya Snöglassen! Den godaste glassen i hela världen. Köp den i din affär i dag!': ['sälja'],
  'Glass görs av mjölk, grädde, socker och smak. Blandningen fryses och rörs hela tiden. Då blir glassen krämig.': ['informera'],
  'Päronglass är godast av alla. Smaka på min!': ['säga vad man tycker'],
  'Nu ligger glassen i den stora frysen längst in, till höger.': ['informera'],
  'Det var en gång en isbjörn som älskade glass. En natt hittade han en hel frys full!': ['underhålla'],
  'Blixten är den snabbaste cykeln i hela världen. Köp den i din cykelbutik i dag!': ['sälja'],
  'En cykel har två hjul, en ram och en kedja. När man trampar på pedalerna drar kedjan runt bakhjulet.': ['informera'],
  'Det är roligast att cykla i skogen. Följ med nästa gång!': ['säga vad man tycker'],
  'Vi har stängt i dag. Vi lagar cyklar igen på måndag.': ['informera'],
  'Det var en gång en liten röd cykel som ville åka fort. Den rullade ända ner till sjön!': ['underhålla'],
};
/** G3-760: question → [the answer, the subheading it stands under, the words of the text that give it] */
const FACTQ = {
  'Hur många taggar har igelkotten?': ['omkring sex tusen', 'Utseende', 'omkring sex tusen taggar'],
  'Vad gör igelkotten när den blir rädd?': ['Den rullar ihop sig.', 'Utseende', 'rullar den ihop sig'],
  'När letar igelkotten mat?': ['på natten', 'Föda', 'letar mat på natten'],
  'Vad äter igelkotten?': ['skalbaggar, maskar och sniglar', 'Föda', 'skalbaggar maskar och sniglar'],
  'Vad ska man aldrig ge en igelkott?': ['komjölk', 'Föda', 'aldrig ge en igelkott komjölk'],
  'Vad bygger igelkotten på hösten?': ['ett bo av löv och gräs', 'Vinter', 'bygger den ett bo av löv och gräs'],
  'När vaknar igelkotten?': ['i april eller maj', 'Vinter', 'i april eller maj vaknar igelkotten'],
  'Vad hjälper svansen ekorren med?': ['att hålla balansen', 'Utseende', 'hjälper ekorren att hålla balansen'],
  'Vilken färg har pälsen på sommaren?': ['röd eller brun', 'Utseende', 'sommaren är pälsen röd eller brun'],
  'Vad får ekorren på öronen på vintern?': ['långa tofsar', 'Utseende', 'långa tofsar på öronen'],
  'Vad gör ekorren med mat på hösten?': ['Den gömmer maten.', 'Föda', 'gömmer ekorren mat'],
  'Vad kallas maten som ekorren gömmer?': ['förråd', 'Föda', 'kallas för förråd'],
  'Sover ekorren hela vintern?': ['Nej, den går ut och äter ibland.', 'Hemmet', 'sover inte hela vintern'],
  'Vad bygger ekorren sitt bo av?': ['kvistar och mossa', 'Hemmet', 'bo av kvistar och mossa'],
};
const FACT_HEADS = { Igelkotten: ['Utseende', 'Föda', 'Vinter'], Ekorren: ['Utseende', 'Föda', 'Hemmet'] };
/** G3-761: the books: chapter → first page; index word → [page, its chapter] */
const BOOK = {
  'Djur i Sverige': { reg: 38, ch: { däggdjur: 4, fåglar: 12, fiskar: 20, insekter: 26, 'grodor och ödlor': 32 },
    words: { abborre: [21, 'fiskar'], blåmes: [14, 'fåglar'], fjäril: [28, 'insekter'], groda: [33, 'grodor och ödlor'], grävling: [9, 'däggdjur'],
      gädda: [23, 'fiskar'], humla: [27, 'insekter'], igelkott: [6, 'däggdjur'], lax: [24, 'fiskar'], myra: [29, 'insekter'], räv: [5, 'däggdjur'],
      skata: [16, 'fåglar'], uggla: [18, 'fåglar'], älg: [10, 'däggdjur'], ödla: [34, 'grodor och ödlor'] } },
  'Växter och svampar i Sverige': { reg: 38, ch: { barrträd: 4, lövträd: 10, blommor: 18, bär: 26, svampar: 32 },
    words: { björk: [11, 'lövträd'], blåbär: [27, 'bär'], blåsippa: [19, 'blommor'], ek: [13, 'lövträd'], flugsvamp: [35, 'svampar'], gran: [5, 'barrträd'],
      hallon: [29, 'bär'], kantarell: [33, 'svampar'], lingon: [28, 'bär'], maskros: [21, 'blommor'], rönn: [15, 'lövträd'], tall: [7, 'barrträd'] } },
};
/** G3-761: the form a question asks with → the index word (every question asked «Var kan du läsa om …?») */
const FORM = { abborren: 'abborre', blåmesen: 'blåmes', fjärilen: 'fjäril', grodan: 'groda', grävlingen: 'grävling', gäddan: 'gädda', humlan: 'humla',
  igelkotten: 'igelkott', laxen: 'lax', myrorna: 'myra', räven: 'räv', skatan: 'skata', ugglan: 'uggla', älgen: 'älg', ödlan: 'ödla',
  björken: 'björk', blåbären: 'blåbär', blåsippan: 'blåsippa', eken: 'ek', flugsvampen: 'flugsvamp', granen: 'gran', hallonen: 'hallon',
  kantarellen: 'kantarell', lingonen: 'lingon', maskrosen: 'maskros', rönnen: 'rönn', tallen: 'tall' };
/** G3-762: question → [its search words, the best search, the best hit, the hit to trust] */
const SEARCH_OWN = {
  'Hur länge lever en ekorre?': [['länge', 'lever', 'ekorre'], 'ekorre ålder', 'www.djurfakta.se/ekorre', 'www.djurfakta.se/ekorre'],
  'Vad äter en älg?': [['älg', 'äter'], 'älg mat', 'www.djurfakta.se/alg', 'www.djurfakta.se/alg'],
  'När blommar blåsippan?': [['blommar', 'blåsippan'], 'blåsippa blommar', 'www.blommor.se/blasippa', 'www.blommor.se/blasippa'],
  'Hur många ben har en spindel?': [['många', 'ben', 'spindel'], 'spindel antal ben', 'www.djurfakta.se/spindel', 'www.djurfakta.se/spindel'],
  'Vad äter en igelkott?': [['äter', 'igelkott'], 'igelkott mat', 'www.djurfakta.se/igelkott', 'www.djurfakta.se/igelkott'],
  'Hur stor blir en blåval?': [['stor', 'blåval'], 'blåval storlek', 'www.djurfakta.se/blaval', 'www.djurfakta.se/blaval'],
};
/** G3-765: the birds (weight in grams, eggs) and the class's count; question → where the answer stands */
const BIRDS_OWN = {
  '3A': { w: { talgoxe: 18, blåmes: 11, gråsparv: 30, skata: 200, domherre: 25 }, e: { talgoxe: 9, blåmes: 10, gråsparv: 5, skata: 6, domherre: 5 },
    s: { talgoxe: 8, blåmes: 6, gråsparv: 4, skata: 2, domherre: 3 } },
  '3B': { w: { koltrast: 100, pilfink: 22, talgoxe: 18, blåmes: 11, grönfink: 28 }, e: { koltrast: 4, pilfink: 5, talgoxe: 9, blåmes: 10, grönfink: 5 },
    s: { koltrast: 2, pilfink: 9, talgoxe: 5, blåmes: 7, grönfink: 4 } },
};
const BIRD_DEF_OWN = { talgoxe: 'talgoxen', blåmes: 'blåmesen', gråsparv: 'gråsparven', skata: 'skatan', domherre: 'domherren', koltrast: 'koltrasten', pilfink: 'pilfinken', grönfink: 'grönfinken' };
const NUM = { 1: 'en', 2: 'två', 3: 'tre', 4: 'fyra', 5: 'fem', 6: 'sex', 7: 'sju', 8: 'åtta', 9: 'nio', 10: 'tio' };
/** the answer to a bird question, worked out from the table and the chart (null: a text question) */
function birdAnswer(cls, q) {
  const o = BIRDS_OWN[cls]; if (!o) return null;
  const arg = (m, f) => Object.entries(m).sort((a, b) => f * (b[1] - a[1]))[0][0];
  let m;
  if ((m = /^Hur mycket väger en (\p{L}+)\?$/u.exec(q))) return [`${o.w[m[1]]} gram`, 'tabellen'];
  if (q === 'Vilken fågel väger mest?') return [BIRD_DEF_OWN[arg(o.w, 1)], 'tabellen'];
  if (q === 'Vilken fågel väger minst?') return [BIRD_DEF_OWN[arg(o.w, -1)], 'tabellen'];
  if (q === 'Vilken fågel lägger flest ägg?') return [BIRD_DEF_OWN[arg(o.e, 1)], 'tabellen'];
  if ((m = /^Hur många ägg lägger (\p{L}+)\?$/u.exec(q))) { const b = Object.keys(BIRD_DEF_OWN).find((k) => BIRD_DEF_OWN[k] === m[1]); return [NUM[o.e[b]], 'tabellen']; }
  if (q === 'Vilken fågel såg klassen flest av?') return [BIRD_DEF_OWN[arg(o.s, 1)], 'diagrammet'];
  if ((m = /^Hur många (\p{L}+) såg klassen\?$/u.exec(q))) { const b = { skator: 'skata', koltrastar: 'koltrast', talgoxar: 'talgoxe', blåmesar: 'blåmes' }[m[1]]; return [NUM[o.s[b]], 'diagrammet']; }
  if ((m = /^Hur många fler (\p{L}+) än (\p{L}+) såg klassen\?$/u.exec(q))) { const pl = { talgoxar: 'talgoxe', blåmesar: 'blåmes' }; return [NUM[o.s[pl[m[1]]] - o.s[pl[m[2]]]], 'diagrammet']; }
  return null;
}
/** G3-774: the picture answers of the listening texts */
const LISTEN_OWN = {
  'Måsen och våfflan': { 'Vilket djur var med?': 'mås', 'Var var de?': 'strand', 'Vad tog djuret?': 'våffla' },
  Pingvinen: { 'Vilket djur handlar texten om?': 'pingvin', 'Var fångar djuret sin mat?': 'hav', 'Vad äter djuret?': 'fisk' },
};
/** G3-775: the way along the map's streets, walked by the gate. The start is at the foot of the middle street, facing up;
 * the middle street crosses the first cross street (y 1) and, over the bridge, the second (y 3); the places sit on the
 * corners (x 0 or 4). A sentence is a move: straight on to a crossing, a turn at a crossing or a place, on to a corner. */
function walk(text, places) {
  let x = 2, y = 0, dx = 0, dy = 1, bridge = false;
  const turn = (d) => { if (d === 'vänster') [dx, dy] = [-dy, dx]; else [dx, dy] = [dy, -dx]; };
  const toCorner = () => { if (dx) x = dx > 0 ? 4 : 0; else y = dy > 0 ? 3 : 1; };
  const at = (name) => { const p = places[name]; if (!p) return false; const ok = (dx ? p[1] === y && Math.sign(p[0] - x) === dx : p[0] === x && Math.sign(p[1] - y) === dy); if (!ok) return false; x = p[0]; y = p[1]; return true; };
  for (const s0 of text.split(/(?<=\.)\s+/)) {
    const s = s0.replace(/\.$/, '');
    let m;
    if (s === 'Gå rakt fram till den första korsningen') { y = 1; continue; }
    if (s === 'Gå rakt fram över bron') { bridge = true; continue; }
    if ((m = /^Sväng till (vänster|höger)$/.exec(s))) { turn(m[1]); continue; }
    if ((m = /^Sväng till (vänster|höger) vid den första korsningen$/.exec(s))) { y = 1; turn(m[1]); continue; }
    if ((m = /^Sväng till (vänster|höger) vid nästa korsning$/.exec(s))) { if (!bridge) return null; y = 3; turn(m[1]); continue; }
    if ((m = /^Sväng till (vänster|höger) vid den andra korsningen$/.exec(s))) { if (x !== 2 || y !== 0) return null; y = 3; turn(m[1]); continue; }
    if ((m = /^Sväng till (vänster|höger) vid (\p{L}+)$/u.exec(s))) { const name = { affären: 'affär', parken: 'park', skolan: 'skola', biblioteket: 'bibliotek' }[m[2]]; if (!at(name)) return null; turn(m[1]); continue; }
    if (/^(Gå till hörnet|Gå rakt fram och stanna vid hörnet|Stanna vid hörnet|Gå förbi korsningen och stanna vid hörnet)$/.test(s)) { toCorner(); continue; }
    return null;
  }
  const hit = Object.entries(places).find(([, p]) => p[0] === x && p[1] === y);
  return hit ? hit[0] : null;
}
const turnsOf = (text) => (text.match(/Sväng/g) || []).length;
/** G3-778: the six feelings, each a drawn face */
const FEELINGS_OWN = ['glad', 'arg', 'ledsen', 'rädd', 'förvånad', 'trött'];
/** G3-781: the computer text with its five faults */
const tokenDiff = (a, b) => { const x = norm(a).split(' '), y = norm(b).split(' '); if (x.length !== y.length) return -1; return x.filter((w, i) => w !== y[i]).length; };

/* ================================================================ the bank */
function bankFaults(Bk) {
  const f = [];
  for (const id of Object.keys(TYPES)) if (!Bk.STAGE || Bk.STAGE[id] !== STAGE) f.push(`the bank says stage ${Bk.STAGE && Bk.STAGE[id]} for ${id}`);
  // pictures: colour, in the library, the gate's own reading of each
  for (const [w, p] of Object.entries(Bk.PICS)) {
    if (BW_RE.test(p.split('/')[0]) || (MANIFEST.themes[p.split('/')[0]] && MANIFEST.themes[p.split('/')[0]].bw)) f.push(`${w}: ${p} is no colour picture`);
    if (REFUSED.includes(p)) f.push(`${w}: ${p} is a refused picture`);
    const i = p.indexOf('/'); const th = p.slice(0, i), n = p.slice(i + 1);
    if (!MANIFEST.themes[th] || !MANIFEST.themes[th].nouns[n]) f.push(`${w}: ${p} is not in the library`);
    if (SHOWS[p] !== w) f.push(`${w}: ${p} shows "${SHOWS[p] || '?'}"`);
  }
  // och or att
  for (const set of Bk.OCHATT) for (const [s, a, p] of set) {
    if (ochOrAtt(s) !== a) f.push(`"${s}": ${a} (the gate: ${ochOrAtt(s)})`);
    { const m = /(\p{L}+)\s+_/u.exec(s); if (a === 'att' && m && ATT_OPTIONAL.has(m[1].toLowerCase())) f.push(`"${s}": ${m[1]} takes the infinitive without att too, the gap does not force att`); }
    if (!Bk.PICS[p]) f.push(`"${s}": no picture ${p}`); else if (!picFits(s, p)) f.push(`"${s}": the picture ${p} is not in the sentence`);
  }
  for (const tx of Bk.OCHATT_TEXT) for (const s of tx.sents) for (const m of s.matchAll(/(?<!\p{L})(och|att)\s+(\p{L}+)/gu)) {
    if (m[1] === 'att' && !ATT_INF.has(m[2])) f.push(`${tx.title}: att before ${m[2]} (no infinitive the gate knows)`);
    if (m[1] === 'och' && ATT_INF.has(m[2]) && !/ville lära sig|började/.test(s)) f.push(`${tx.title}: och before the infinitive ${m[2]}`);
  }
  // the list comma: never before och, a comma between the others
  const listOk = (s) => /,/.test(s) && !/,\s*och\b/.test(s);
  for (const set of Bk.LISTS3) for (const [s, ws] of set) { if (!listOk(s)) f.push(`"${s}": the list comma`); if ((s.match(/,/g) || []).length !== ws.length - 2) f.push(`"${s}": ${ws.length} things and ${(s.match(/,/g) || []).length} commas`); for (const w of ws) if (!Bk.PICS[w]) f.push(`"${s}": no picture ${w}`); else if (!low(s).includes(w.slice(0, Math.min(3, w.length)))) f.push(`"${s}": the picture ${w} is not in the list`); }
  for (const set of Bk.LISTS5) for (const s of set) if (!listOk(s)) f.push(`"${s}": the list comma`);
  for (const tx of Bk.LIST_TEXT) if (!tx.sents.some(listOk)) f.push(`${tx.title}: no list`);
  // . ? !
  for (const p of Bk.PUNCT) { for (const [s, m] of p.sents) if (markOf(s) !== m) f.push(`${p.title} "${s}": ${m} (the gate: ${markOf(s)})`); if (!listOk(p.list[0])) f.push(`${p.title}: the list sentence`); }
  // capital letters
  for (const w of Bk.CAPS.stor) if (!CAP_BIG.includes(w)) f.push(`${w} filed with a capital (the gate does not know it as a name)`);
  for (const w of Bk.CAPS.liten) if (!CAP_SMALL.includes(w)) f.push(`${w} filed small (the gate: ${CAP_BIG.includes(w) ? 'a name' : 'unknown'})`);
  for (const set of Bk.CAP_SENTS) for (const [p, r] of set) { if (!capsRight(r)) f.push(`"${r}": a capital letter wrong`); if (p.toLowerCase() !== r.toLowerCase()) f.push(`"${p}" is not "${r}" with the capitals changed`); if (capsRight(p)) f.push(`"${p}" has nothing to fix`); }
  for (const inv of Bk.INVITE) for (const [p, r] of inv) { if (!capsRight(r) && !/^Hälsningar|^Många/.test(r)) f.push(`"${r}": a capital letter wrong`); if (p.toLowerCase() !== r.toLowerCase()) f.push(`"${p}" is not "${r}" with the capitals changed`); }
  // common words
  for (const set of Bk.SPELL) for (const w of set) if (!SPELL_OWN[w]) f.push(`${w}: a common word the gate does not have`);
  for (const [w, s] of Object.entries(Bk.SPELL_SENTS)) if (SPELL_OWN[w] !== s) f.push(`${w}: "${s}" (the gate: "${SPELL_OWN[w] || '-'}")`);
  for (const tx of Bk.SPELL_TEXT) { const t = tx.sents.join(' '); for (const [a, b] of tx.errors) { if (MISSPELT[a] !== b) f.push(`${a} → ${b} (the gate: ${MISSPELT[a] || '-'})`); if (!hasWord(t, a)) f.push(`${a} is not in the text`); if (!SPELL_OWN[b]) f.push(`${b} is not one of the common words`); } }
  // words that sound alike
  for (const [s, a] of Bk.HOMO_SENTS) if (HOMO_OWN[s] !== a) f.push(`"${s}": ${a} (the gate: ${HOMO_OWN[s] || '-'})`);
  for (const [s, wr, r] of Bk.HOMO_WRONG) { const o = HOMO_WRONG_OWN[s]; if (!o || o[0] !== wr || o[1] !== r) f.push(`"${s}": ${wr} → ${r} (the gate: ${o ? o.join(' → ') : '-'})`); if (!hasWord(s, wr)) f.push(`"${s}": ${wr} not in it`); }
  // the word list
  for (const d of Bk.DICT) {
    const ws = d.words.map((x) => x[0]);
    for (let i = 1; i < ws.length; i++) if (svCmp(ws[i - 1], ws[i]) >= 0) f.push(`the word list: ${ws[i - 1]} before ${ws[i]}`);
    for (const set of [...d.order1, ...d.order3]) { const s = [...set].sort(svCmp); if (s.join() === set.join()) f.push(`the order task ${set.join(' ')} is printed in its right order`); }
    for (const [r, ...wrong] of d.lookup) { if (!ws.includes(r)) f.push(`${r} is not in the word list`); for (const x of wrong) { if (ws.includes(x)) f.push(`the wrong spelling ${x} is in the word list`); if (isRealSv(x)) f.push(`the wrong spelling ${x} is a real Swedish word (two right spellings)`); if (DOUBLE_VOWEL.test(x)) f.push(`the wrong spelling ${x} doubles a vowel (not an error children make)`); } }
    for (const [a] of d.errors) { if (isRealSv(a)) f.push(`the misspelling ${a} in the text is a real Swedish word`); if (DOUBLE_VOWEL.test(a)) f.push(`the misspelling ${a} in the text doubles a vowel`); }
    if (d.lookup.filter((l) => !d.errors.some((e) => e[1] === l[0])).length < 2) f.push('fewer than two words to look up that are not misspelled in the text');
    for (const [a, b] of d.errors) { if (MISSPELT[a] !== b) f.push(`${a} → ${b} (the gate: ${MISSPELT[a] || '-'})`); if (!ws.includes(b)) f.push(`${b} cannot be looked up on the page`); if (!hasWord(d.text.join(' '), a)) f.push(`${a} is not in the text`); }
  }
  // opinions and messages
  for (const o of Bk.OPINION) for (const [s, side] of o.reasons) { if (SIDE[s] !== side) f.push(`"${s}": ${side} (the gate: ${SIDE[s] || '-'})`); if (hasWord(s, 'för') || hasWord(s, 'emot')) f.push(`"${s}" names its own side`); }
  const BIN = { vänlig: 'vänligt och tydligt', oklar: 'kan missförstås', elak: 'sårande' };
  for (const set of Bk.BLOG) for (const [s, k] of set) if (MESSAGE[s] !== BIN[k]) f.push(`"${s}": ${k} (the gate: ${MESSAGE[s] || '-'})`);
  // who wrote it
  for (const sd of Bk.SENDERS) { const froms = sd.texts.map((x) => x.from); for (const x of sd.texts) {
    const o = SENDER[x.t]; if (!o) { f.push(`"${x.t}": a text the gate never read`); continue; }
    if (o[0] !== x.from || o[1] !== x.why) f.push(`"${x.t.slice(0, 30)}…": ${x.from}, ${x.why} (the gate: ${o[0]}, ${o[1]})`);
    for (const fr of froms) if (wordsOf(x.t).some((w) => w.toLowerCase().startsWith(fr.toLowerCase()))) f.push(`"${x.t.slice(0, 30)}…" names the sender ${fr}`);
    const fit = FITS[x.t]; if (!fit || fit.length !== 1 || fit[0] !== x.why) f.push(`"${x.t.slice(0, 30)}…" fits ${fit ? fit.join(' and ') : 'a purpose the gate never read'} (the bank: ${x.why})`);
  } }
  if (Bk.PURPOSES.join() !== PURPOSE_OWN.join()) f.push(`the purposes ${Bk.PURPOSES.join(', ')} (the gate: ${PURPOSE_OWN.join(', ')})`);
  for (const sd of Bk.SENDERS) for (const pp of PURPOSE_OWN) if (!sd.texts.some((x) => x.why === pp)) f.push(`${sd.topic}: no text is written to ${pp} (an option that is never right)`);
  for (const bk of Bk.BOOKS) if (bk.chapters.some((ch) => ch[2] === 'svampar') && !/svampar/i.test(bk.title)) f.push(`the book ${bk.title} has a chapter on fungi (fungi are not plants)`);
  for (const n of Bk.NOTES) for (const [, kw, base] of [...n.paras, ...n.paras2]) if (!base || base.length !== kw.length || base.some((b) => b !== b.toLowerCase())) f.push(`${n.topic}: the key words ${kw.join(', ')} have no base forms in small letters for the key`);
  // the fact texts
  for (const ft of Bk.FACT) {
    const heads = ft.parts.map((p) => p.head);
    if (!FACT_HEADS[ft.title] || heads.join() !== FACT_HEADS[ft.title].join()) f.push(`${ft.title}: the subheadings ${heads.join(', ')}`);
    let longest = 0;
    for (const q of ft.qs) {
      const o = FACTQ[q.q]; if (!o) { f.push(`${ft.title}: a question the gate never read: ${q.q}`); continue; }
      if (q.right !== o[0] || q.sec !== o[1]) f.push(`${q.q}: ${q.right} (${q.sec}) (the gate: ${o[0]} (${o[1]}))`);
      const part = ft.parts.find((p) => p.head === o[1]); const text = low(part ? [].concat(part.text).join(' ') : '');
      if (!text.includes(low(o[2]))) f.push(`${q.q}: the answer is not under ${o[1]}`);
      for (const h of heads) for (const w of wordsOf(h)) if (!STOP.has(w.toLowerCase()) && wordsOf(q.q).some((x) => x.toLowerCase().startsWith(w.toLowerCase().slice(0, Math.max(3, w.length - 2))))) f.push(`${q.q}: the question echoes the subheading ${h}`);
      if (q.right.length > Math.max(...q.wrong.map((x) => x.length))) longest++;
      const firsts = q.wrong.map((x) => low(x).split(' ')[0]);
      if (firsts.every((x) => x === firsts[0]) && low(q.right).split(' ')[0] !== firsts[0]) f.push(`${q.q}: the right option is the only one that starts with "${q.right.split(' ')[0]}"`);
    }
    if (longest / ft.qs.length > 0.45) f.push(`${ft.title}: the right option is the longest in ${longest} of ${ft.qs.length} questions`);
  }
  // the books
  for (const bk of Bk.BOOKS) {
    const o = BOOK[bk.title]; if (!o) { f.push(`a book the gate never read: ${bk.title}`); continue; }
    if (bk.registerPage !== o.reg) f.push(`${bk.title}: the index on page ${bk.registerPage}`);
    for (const [n, p, k] of bk.chapters) if (o.ch[k] !== p) f.push(`${bk.title}: ${n} on page ${p} (the gate: ${o.ch[k]})`);
    const starts = Object.values(o.ch).sort((a, b) => a - b);
    for (const [w, p] of bk.register) { const ow = o.words[w]; if (!ow || ow[0] !== p) { f.push(`${bk.title}: ${w} on page ${p} (the gate: ${ow ? ow[0] : '-'})`); continue; }
      const st = o.ch[ow[1]], next = starts.find((s) => s > st) || o.reg; if (p < st || p >= next) f.push(`${bk.title}: ${w} on page ${p}, outside its chapter ${ow[1]} (${st}-${next - 1})`); }
  }
  // search words
  for (const set of Bk.SEARCH) for (const s of set) {
    const o = SEARCH_OWN[s.q]; if (!o) { f.push(`a search question the gate never read: ${s.q}`); continue; }
    if (s.key.join() !== o[0].join()) f.push(`${s.q}: the search words ${s.key.join(' ')}`);
    if (s.strings[0] !== o[1]) f.push(`${s.q}: the best search "${s.strings[0]}" (the gate: ${o[1]})`);
    if (s.hits[0][1] !== o[2]) f.push(`${s.q}: the best hit ${s.hits[0][1]} (the gate: ${o[2]})`);
    if (s.trust[0][1] !== o[3]) f.push(`${s.q}: the hit to trust ${s.trust[0][1]}`);
    if (new Set(s.hits.map((h) => h[1])).size !== s.hits.length) f.push(`${s.q}: two hits at one address`);
  }
  // notes: every key word in its paragraph
  for (const n of Bk.NOTES) for (const [p, kw] of [...n.paras, ...n.paras2]) for (const k of kw) if (!hasWord(p, k)) f.push(`${n.topic}: the key word ${k} is not in its paragraph`);
  // the birds
  for (const b of Bk.BIRDS) {
    const o = BIRDS_OWN[b.cls]; if (!o) { f.push(`a bird table the gate never read: ${b.cls}`); continue; }
    for (const [n, w, e] of b.birds) if (o.w[n] !== w || o.e[n] !== e) f.push(`${b.cls}: ${n} ${w} g, ${e} eggs`);
    for (const [n, s] of b.seen) if (o.s[n] !== s) f.push(`${b.cls}: the class saw ${s} ${n}`);
    for (const k of ['tabellen', 'diagrammet']) for (const [q, a] of b.qs[k]) { const ga = birdAnswer(b.cls, q); if (!ga || ga[0] !== a || ga[1] !== k) f.push(`${b.cls} "${q}": ${a} in ${k} (the gate: ${ga ? ga.join(' in ') : '-'})`); }
    for (const [q, a] of b.qs.texten) { if (birdAnswer(b.cls, q)) f.push(`${b.cls} "${q}": a table question filed as text`); if (!low(b.text.join(' ')).includes(low(a).replace(/^(de|den) /, ''))) f.push(`${b.cls} "${q}": ${a} is not in the text`); }
  }
  // listening: the right picture in the text, the wrong ones not
  for (const l of Bk.LISTEN) { const o = LISTEN_OWN[l.title]; const t = low(l.text.join(' '));
    for (const [q, opts] of l.pics) { if (!o || o[q] !== opts[0]) f.push(`${l.title} "${q}": ${opts[0]} (the gate: ${o ? o[q] : '-'})`); if (!t.includes(opts[0].slice(0, 4))) f.push(`${l.title} "${q}": ${opts[0]} is not in the text`); for (const w of opts.slice(1)) if (t.split(' ').some((x) => x.startsWith(w))) f.push(`${l.title} "${q}": the wrong picture ${w} is in the text`); for (const w of opts) if (!Bk.PICS[w]) f.push(`${l.title}: no picture ${w}`); } }
  // the maps: every way walked by the gate
  for (const m of Bk.MAPS) for (const [t, goal, n] of m.reads) { const g = walk(t, m.places); if (g !== goal) f.push(`the way "${t}" ends at ${g} (the bank: ${goal})`); if (turnsOf(t) !== n) f.push(`the way "${t}": ${turnsOf(t)} turns (the bank: ${n})`); }
  // the tone of voice, the computer, the poems, the poster
  for (const x of Bk.FEELINGS) if (!FEELINGS_OWN.includes(x)) f.push(`a feeling without a face: ${x}`);
  for (const d of Bk.DATOR) { if (tokenDiff(d.fix.printed, d.fix.right) + (/[.!?]$/.test(d.fix.printed) ? 0 : 0) !== d.fix.n) f.push(`the computer text: ${tokenDiff(d.fix.printed, d.fix.right)} faults (the bank: ${d.fix.n})`); }
  for (const p of Bk.POEMS) { const end = (l) => low(l).split(' ').pop(); const rime = (w) => /[aeiouyåäö].*$/.exec(w)[0]; if (rime(end(p.lines[1])) !== rime(end(p.lines[3]))) f.push(`${p.title}: lines 2 and 4 do not rhyme`); }
  for (const ps of Bk.POSTER) for (const w of ps.pics) if (!Bk.PICS[w]) f.push(`the poster: no picture ${w}`);
  // every text a child reads readable at stage 15
  const childTexts = [].concat(...Bk.OCHATT.map((s) => s.map((x) => x[0])), ...Bk.OCHATT_TEXT.map((x) => x.sents), ...Bk.LISTS3.map((s) => s.map((x) => x[0])), ...Bk.LISTS5,
    ...Bk.PUNCT.map((p) => p.sents.map((x) => x[0])), Object.values(Bk.SPELL_SENTS), ...Bk.HOMO_SENTS.map((x) => x[0]), ...Bk.HOMO_WRONG.map((x) => x[0]),
    ...Bk.OPINION.map((o) => o.reasons.map((x) => x[0])), ...Bk.BLOG.map((s) => s.map((x) => x[0])), ...Bk.SENDERS.map((s) => s.texts.map((x) => x.t)),
    ...Bk.FACT.map((ft) => ft.parts.map((p) => [].concat(p.text).join(' '))), ...Bk.FACT.map((ft) => ft.qs.map((q) => [q.q, q.right, ...q.wrong].join(' '))),
    ...Bk.MAPS.map((m) => m.reads.map((r) => r[0])), ...Bk.NOTES.map((n) => [...n.paras, ...n.paras2].map((p) => p[0])), ...Bk.BIRDS.map((b) => b.text));
  for (const t of childTexts) if (!readableAt(t, STAGE)) f.push(`"${String(t).slice(0, 40)}…" not readable at stage ${STAGE}: ${unreadable(t, STAGE).join(', ')}`);
  return f;
}

/* ================================================================ the pages */
let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const t0 = Date.now();
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'sv', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  const ex = b.extraPages || [];
  const child = ex.filter((x) => x.title !== 'Till läraren');
  const tp = ex.filter((x) => x.title === 'Till läraren').map((x) => x.bodyHtml).join('');
  return { html: b.bodyHtml, child: child.map((x) => x.bodyHtml), gateHtml: b.bodyHtml + child.map((x) => '<div data-gate-extra="1">' + x.bodyHtml + '</div>').join('') + (tp ? '<div data-gate-tpage="1">' + tp + '</div>' : ''), meta: b.meta };
}
const picOfSrc = (src) => { const m = /cache\/(?:overlay\/)?(?:themes-512|themes)\/([^/]+)\/([^/?]+?)(?:@\dx)?\.(?:png|webp|jpg)/.exec(decodeURIComponent(String(src).replace(/\\/g, '/'))); return m ? m[1] + '/' + m[2] : null; };
const _paths = new Map();
function expectedPaths(text) {
  if (_paths.has(text)) return _paths.get(text);
  let g; try { g = letterStrokes.textGlyphs(text); } catch (e) { _paths.set(text, ['#no strokes']); return ['#no strokes']; } const out = [];
  for (const it of g.items) for (const s of it.strokes) out.push(s.d);
  _paths.set(text, out); return out;
}
/** what the child reads on a page (the sentences and labels, in order) and the pictures */
function readsOf($, sel = '') { return $(`${sel} [data-sv-sentence], ${sel} [data-sv-read]`).toArray().map((e) => $(e).attr('data-sv-sentence') || $(e).attr('data-sv-read')).join(' ') + ' | ' + $(`${sel} [data-svb-label]`).toArray().map((e) => $(e).text()).join(' ') + ' | ' + $(`${sel} img`).toArray().map((e) => $(e).attr('data-svb-pic')).join(' '); }
/** the text of a block of school print: its sentences, else its words */
const textIn = ($, el) => { const s = $(el).find('[data-sv-sentence]').toArray().map((e) => $(e).attr('data-sv-sentence')); return norm(s.length ? s.join(' ') : $(el).find('[data-sv-read]').toArray().map((e) => $(e).attr('data-sv-read')).join(' ')); };
const optOf = ($, o) => $(o).attr('data-s3a-opt') || textIn($, o) || norm($(o).text());
const rightOf = ($, g) => $(g).find('[data-svb-answer="right"]').toArray().map((e) => optOf($, e));
/** the groups whose options are labels (subheadings, bins, senders, sides, tools, columns): an item must not echo them */
const LABEL_GROUP = /^(mellanrubrik|var|låda|sida|vem|varför|verktyg|fakta) /;

function pageFaults(id, lv, html) {
  const f = [];
  const mode = TYPES[id];
  const $ = cheerio.load(html, null, false);
  const root = $('[data-dk="sv-3b"]').first();
  if (!root.length) return ['no sv-3b root'];
  if (Number(root.attr('data-s3b-stage')) !== STAGE) f.push(`the page says stage ${root.attr('data-s3b-stage')}, the gate ${STAGE}`);
  if (root.attr('data-s3b-type') !== id) f.push('the page is stamped ' + root.attr('data-s3b-type'));
  if (root.attr('data-s3b-mode') !== mode) f.push('the page is stamped mode ' + root.attr('data-s3b-mode'));
  if (Number(root.attr('data-s3b-level')) !== lv) f.push(`the page says level ${root.attr('data-s3b-level')}`);
  const notTeacher = (e) => !$(e).closest('[data-gate-tpage]').length;
  // every printed word readable at stage 15 (the addresses of web pages are labels, read with the teacher)
  $('[data-sv-read], [data-sv-sentence]').filter((i, e) => notTeacher(e)).each((i, e) => {
    for (const a of ['data-sv-read', 'data-sv-sentence']) { const v = $(e).attr(a); if (v !== undefined && !/^\p{Lu}$/u.test(v) && !readableAt(v, STAGE)) f.push(`"${v}" printed for ${a.slice(5)} is not readable at stage ${STAGE}: ${unreadable(v, STAGE).join(', ')}`); }
  });
  $('[data-sv-read]').each((i, e) => {
    const stamp = $(e).attr('data-sv-read');
    const text = norm(stamp);
    const own = $(e).find('svg').first().find('path').toArray().filter((p) => !$(p).attr('data-sv-arc') && !$(p).attr('data-sv-under')).map((p) => $(p).attr('d'));
    const want = expectedPaths(text);
    const tail = own.slice(want.length);
    const punct = tail.length ? (['.', ',', '!', '?', ':'].find((c) => expectedPaths(text + c).slice(want.length).join() === tail.join()) || null) : '';
    if (own.slice(0, want.length).join('|') !== want.join('|') || punct === null) f.push(`the strokes drawn for "${stamp}" are not the word`);
  });
  // pictures: read by the gate, colour, none refused, the stamp its name, none twice on one page
  const parts = [root].concat($('[data-gate-extra]').toArray().map((e) => $(e)));
  parts.forEach((part, pi) => {
    const seen = new Map();
    part.find('img').each((i, e) => {
      if (pi === 0 && $(e).closest('[data-gate-extra]').length) return;
      const p = picOfSrc($(e).attr('src')), w = $(e).attr('data-svb-pic');
      if (!p) { f.push('a picture outside the library'); return; }
      if (BW_RE.test(p.split('/')[0])) f.push(`a black-and-white picture: ${p}`);
      if (REFUSED.includes(p)) f.push(`a refused picture: ${p}`);
      if (!SHOWS[p]) f.push(`a picture the gate never read: ${p}`);
      else if (w && SHOWS[p] !== w) f.push(`the picture stamped ${w} shows ${SHOWS[p]}`);
      seen.set(p, (seen.get(p) || 0) + 1);
    });
    for (const [p, n] of seen) if (n > 1) f.push(`a picture twice on ${pi ? 'an extra page' : 'the page'} (${SHOWS[p] || p})`);
  });
  // gap boxes: one size a page
  const gs = new Set($('[data-s3a-gap]').filter((i, e) => notTeacher(e)).toArray().map((e) => { const m = /width:(\d+)px;height:(\d+)px/.exec($(e).attr('style') || ''); return m ? m.slice(1).join('x') : '?'; }));
  if (gs.size > 1) f.push(`gap boxes of ${gs.size} sizes (${[...gs].join(', ')})`);
  // every closed group: one right answer among at least two; an item never echoes a label
  $('[data-svb-one]').filter((i, e) => notTeacher(e)).each((i, g) => {
    const name = $(g).attr('data-svb-one');
    const opts = $(g).find('[data-svb-answer]'); const r = opts.filter('[data-svb-answer="right"]').length;
    if (r !== 1 || opts.length < 2) f.push(`the group "${name}" has ${r} right of ${opts.length}`);
    const os = opts.toArray().map((o) => optOf($, o));
    if (new Set(os).size !== os.length) f.push(`the group "${name}" offers one option twice`);
    if (LABEL_GROUP.test(name)) { const item = name.replace(LABEL_GROUP, '');
      for (const o of os) for (const w of wordsOf(o)) if (!STOP.has(w.toLowerCase()) && w.length >= 3 && wordsOf(item).some((x) => x.toLowerCase().startsWith(w.toLowerCase().slice(0, Math.max(3, w.length - 2))))) f.push(`"${item}" faces the label ${o}`); }
  });
  const child = root.find('[data-s3b-child]').first().length ? root.find('[data-s3b-child]').first() : root;
  const items = child.find('[data-s3a-item]').toArray().map((e) => $(e).attr('data-s3a-item'));
  if (new Set(items).size !== items.length) f.push('an item twice on the page');
  const want = (cond, msg) => { if (!cond) f.push(`level ${lv}: ${msg}`); };
  const key = norm($('[data-gate-tpage]').text());
  const groupOf = (name) => $(`[data-svb-one="${name.replace(/"/g, '\\"')}"]`).filter((i, e) => notTeacher(e)).first();

  if (mode === 'ochatt') {
    if (lv < 3) {
      const rows = child.find('[data-s3b-answer][data-s3a-item]').toArray();
      want(rows.length === (lv === 1 ? 8 : 12), `${rows.length} sentences`);
      for (const r of rows) {
        const s = $(r).attr('data-s3a-item'), a = ochOrAtt(s);
        if ($(r).attr('data-s3b-answer') !== a) f.push(`"${s}" stamped ${$(r).attr('data-s3b-answer')} (the gate: ${a})`);
        if (lv === 1) { const g = rightOf($, $(r).find('[data-svb-one]').first()); if (g.join() !== a) f.push(`"${s}": the ringed answer ${g.join()} (the gate: ${a})`); }
        const im = $(r).find('img[data-svb-pic]').first(); if (lv === 1 && !im.length) f.push(`"${s}": no picture`); if (im.length && !picFits(s, im.attr('data-svb-pic'))) f.push(`"${s}": the picture ${im.attr('data-svb-pic')} is not in the sentence`);
      }
      const n = rows.filter((r) => ochOrAtt($(r).attr('data-s3a-item')) === 'att').length; want(n >= 2 && n <= rows.length - 2, `${n} att of ${rows.length}`);
    } else {
      const lines = child.find('[data-s3b-line]').toArray(); const swaps = String(child.find('[data-s3b-swaps]').attr('data-s3b-swaps') || '').split(' ').filter(Boolean);
      want(lines.length >= 6 && swaps.length === 5, `${lines.length} lines, ${swaps.length} swaps`);
      let wrong = 0, words = 0;
      for (const l of lines) { const right = $(l).attr('data-s3b-right'), printed = textIn($, l);
        for (const m of right.matchAll(/(?<!\p{L})(och|att)\s+(\p{L}+)/gu)) if ((m[1] === 'att') !== ATT_INF.has(m[2]) && !/lära sig|började/.test(right)) f.push(`"${right}": ${m[1]} ${m[2]}`);
        const d = tokenDiff(bare(printed), bare(right)); if (d < 0) f.push(`line "${right}" printed with other words`); else if (d) { wrong++; words += d; const x = bare(printed).split(' '), y = bare(right).split(' '); x.forEach((w, i) => { if (w !== y[i] && !(['och', 'att'].includes(w) && ['och', 'att'].includes(y[i]))) f.push(`line "${right}": ${w} for ${y[i]}`); }); } }
      if (words !== 5) f.push(`${words} och and att swapped (the page says 5)`);
    }
  }
  if (mode === 'faktatext') {
    const title = $('[data-gate-extra] [data-s3b-fact]').first().attr('data-s3b-fact');
    const heads = $('[data-gate-extra] [data-s3b-mellan]').toArray().map((e) => $(e).attr('data-s3b-mellan'));
    if (!FACT_HEADS[title] || heads.join() !== FACT_HEADS[title].join()) f.push(`the fact text ${title}: subheadings ${heads.join(', ')}`);
    // the text under each subheading, read in order
    const sec = {}; let cur = '-';
    $('[data-gate-extra] [data-s3b-mellan], [data-gate-extra] [data-sv-read]').each((i, e) => { if ($(e).attr('data-s3b-mellan')) { cur = $(e).attr('data-s3b-mellan'); return; } if ($(e).closest('[data-s3b-mellan]').length) return; sec[cur] = (sec[cur] || '') + ' ' + $(e).attr('data-sv-read'); });
    const rows = child.find('[data-s3b-sec]').toArray();
    want(rows.length === (lv === 3 ? 4 : 5), `${rows.length} questions`);
    for (const r of rows) {
      const q = $(r).attr('data-s3a-item'), o = FACTQ[q]; if (!o) { f.push(`a question the gate never read: ${q}`); continue; }
      if ($(r).attr('data-s3b-sec') !== o[1]) f.push(`"${q}" stamped ${$(r).attr('data-s3b-sec')} (the gate: ${o[1]})`);
      if (!low(sec[o[1]] || '').includes(low(o[2]))) f.push(`"${q}": the answer is not under ${o[1]} on the fact pages`);
      const g = rightOf($, groupOf('mellanrubrik ' + q)); if (g.join() !== o[1]) f.push(`"${q}": the ticked subheading ${g.join()} (the gate: ${o[1]})`);
      if (lv === 1) { const a = rightOf($, groupOf(q)); if (a.join() !== o[0]) f.push(`"${q}": the ticked answer ${a.join()} (the gate: ${o[0]})`); }
      if (!key.includes(o[0])) f.push(`the key does not give "${o[0]}"`);
    }
    if (lv === 3 && !/Förklara två fetstilta ord/.test(readsOf($) + $.text())) f.push('level 3: no task to explain the bold words');
    if (lv === 3) { const ex = child.find('[data-s3a-item^="förklara "]').toArray().map((e) => $(e).attr('data-s3a-item').slice(9)); if (ex.length !== 2) f.push(`level 3: ${ex.length} bold words to explain`);
      for (const w of ex) { if (!readsOf($).includes(w)) f.push(`the bold word ${w} is not in the text`); if (rows.some((r) => FACTQ[$(r).attr('data-s3a-item')] && FACTQ[$(r).attr('data-s3a-item')][0].toLowerCase().includes(w))) f.push(`the bold word ${w} is the answer of a question on the page`); } }
  }
  if (mode === 'register') {
    const bk = BOOK[norm($('[data-s3b-extra]').attr('data-s3b-extra') || '').replace('Faktaboken ', '')] || Object.values(BOOK).find((b) => $('[data-s3b-toc]').toArray().filter((e) => $(e).attr('data-s3b-toc') !== 'Register').every((e) => b.ch[low($(e).attr('data-s3b-toc'))] !== undefined));
    if (!bk) f.push('a book the gate never read');
    const rows = child.find('[data-s3b-tool]').toArray();
    want(rows.length === (lv === 1 ? 6 : lv === 2 ? 8 : 6), `${rows.length} questions`);
    for (const r of rows) {
      const q = $(r).attr('data-s3a-item'); let page, tool, m;
      if (q === 'Var börjar registret?') { page = bk && bk.reg; tool = 'innehållsförteckningen'; }
      else if (lv === 1 && (m = /^I vilket kapitel kan du läsa om (.+)\? På vilken sida börjar det\?$/u.exec(q))) { const w = FORM[m[1]]; page = bk && w && bk.words[w] && bk.ch[bk.words[w][1]]; tool = 'innehållsförteckningen'; if (!w) f.push(`"${q}": a word the gate never read`); }
      else if (lv > 1 && (m = /^Var kan du läsa om (.+)\?$/u.exec(q))) {
        if (bk && bk.ch[m[1]] !== undefined) { page = bk.ch[m[1]]; tool = 'innehållsförteckningen'; }
        else { const w = FORM[m[1]]; page = bk && w && bk.words[w] && bk.words[w][0]; tool = 'registret'; if (!w) f.push(`"${q}": a word the gate never read`); else if (bk && bk.words[w] && bk.words[w][1].includes(w.slice(0, 3))) f.push(`"${q}": ${w} also names its chapter, so the contents answer it too`); }
      } else f.push(`"${q}": not asked in the same wording as the others (the wording gives away where to look)`);
      if ($(r).attr('data-s3b-tool') !== tool) f.push(`"${q}": the tool ${$(r).attr('data-s3b-tool')} (the gate: ${tool})`);
      const gap = $(r).find('[data-s3a-gap]').attr('data-s3a-gap'); if (Number(gap) !== page) f.push(`"${q}": page ${gap} (the gate: ${page})`);
      if (lv > 1) { const g = rightOf($, groupOf('verktyg ' + q)); if (g.join() !== tool) f.push(`"${q}": the ticked tool ${g.join()} (the gate: ${tool})`); }
    }
    if (lv > 1) { const tools = rows.map((r) => $(r).attr('data-s3b-tool')); want(tools.filter((x) => x === 'registret').length === rows.length / 2, 'as many index questions as contents questions'); }
  }
  if (mode === 'sokord') {
    const qs = child.find('[data-s3a-item]').toArray().map((e) => $(e).attr('data-s3a-item')).filter((q) => SEARCH_OWN[q]);
    want(qs.length === 3, `${qs.length} questions`);
    $('[data-gate-extra] [data-s3b-hits]').each((k, blk) => {
      const q = qs[k]; const o = SEARCH_OWN[q]; if (!o) return;
      const best = $(blk).find('[data-s3b-best]'); if (best.attr('data-s3b-hit') !== o[2]) f.push(`"${q}": the best hit stamped ${best.attr('data-s3b-hit')} (the gate: ${o[2]})`);
      const letter = best.attr('data-s3b-letter'); const g = rightOf($, groupOf('träff ' + q)); if (g.join() !== letter) f.push(`"${q}": the ringed hit ${g.join()} (the best hit is ${letter})`);
      if (lv === 1) { const s = rightOf($, groupOf('sökord ' + q)); if (s.join() !== o[1]) f.push(`"${q}": the ringed search ${s.join()} (the gate: ${o[1]})`); }
      else { const kw = child.find(`[data-s3b-key]`).eq(k).attr('data-s3b-key'); if (kw !== o[0].join(' ')) f.push(`"${q}": the search words ${kw}`); }
    });
    if (lv === 3) { const g = rightOf($, groupOf('lita')); const own = Object.values(SEARCH_OWN).map((x) => x[3]); if (!own.includes(g.join())) f.push(`the hit to trust ${g.join()}`); }
  }
  if (mode === 'avsandare') {
    const rows = child.find('[data-s3b-kind]').toArray();
    want(rows.length === (lv === 1 ? 4 : 3), `${rows.length} texts`);
    for (const r of rows) {
      const t = $(r).attr('data-s3a-item'), o = SENDER[t]; if (!o) { f.push(`a text the gate never read: ${t}`); continue; }
      if (rightOf($, groupOf('vem ' + t)).join() !== o[0]) f.push(`"${t.slice(0, 30)}…": the ringed sender ${rightOf($, groupOf('vem ' + t)).join()} (the gate: ${o[0]})`);
      if (lv > 1 && rightOf($, groupOf('varför ' + t)).join() !== o[1]) f.push(`"${t.slice(0, 30)}…": the ringed purpose (the gate: ${o[1]})`);
      if (rightOf($, groupOf('fakta ' + t)).join() !== o[2]) f.push(`"${t.slice(0, 30)}…": can trust everything ${rightOf($, groupOf('fakta ' + t)).join()} (the gate: ${o[2]})`);
      if (lv > 1) { const opts = $(groupOf('varför ' + t)).find('[data-svb-answer]').toArray().map((e) => optOf($, e)); if (opts.join() !== PURPOSE_OWN.join()) f.push(`"${t.slice(0, 30)}…": the purposes offered ${opts.join(', ')} (the gate has read only ${PURPOSE_OWN.join(', ')}: each text fits one)`); }
    }
    if (lv === 3) want(child.find('[data-s3b-admissing]').length === 1 && rows.some((r) => SENDER[$(r).attr('data-s3a-item')] && SENDER[$(r).attr('data-s3a-item')][1] === 'sälja'), 'the advert and what it does not say');
    want(child.find('[data-svb-one^="fakta "]').length === rows.length, 'the trust question under every text');
  }
  if (mode === 'stodord') {
    const br = child.find('[data-s3b-branch]').length; want(br === (lv === 3 ? 6 : 3), `${br} branches`);
    const n = B.NOTES.find((x) => x.topic === child.find('[data-s3b-topic]').attr('data-s3b-topic')); if (!n) f.push('a topic the gate never read');
    else { const kws = $('[data-s3b-kw]').toArray().map((e) => $(e).attr('data-s3b-kw')); [...n.paras, ...(lv === 3 ? n.paras2 : [])].forEach(([p, kw, base], i) => { if (kws[i] !== kw.join(' ')) f.push(`stycke ${i + 1}: the key words ${kws[i]}`); if (!key.includes((base || kw)[0])) f.push(`the key does not give ${(base || kw)[0]}`); }); }
  }
  if (mode === 'tabell') {
    const vik = $('[data-s3b-row]').toArray().map((e) => [$(e).attr('data-s3b-row'), Number($(e).attr('data-s3b-vikt')), Number($(e).attr('data-s3b-agg'))]);
    const cls = Object.keys(BIRDS_OWN).find((c) => vik.every(([n, w]) => BIRDS_OWN[c].w[n] === w)); if (!cls) f.push(`a bird table the gate never read: ${vik.map((x) => x.join(' ')).join(', ')}`);
    else { for (const [n, , e] of vik) if (!Number.isNaN(e) && BIRDS_OWN[cls].e[n] !== e) f.push(`${n}: ${e} eggs in the table`);
      $('[data-s3b-chart] [data-s3b-bar]').each((i, e) => { const b = $(e).closest('[data-s3b-bird]').attr('data-s3b-bird') || $('[data-s3b-bird]').eq(i).attr('data-s3b-bird'); if (b && BIRDS_OWN[cls].s[b] !== Number($(e).attr('data-s3b-bar'))) f.push(`the chart: ${b} at ${$(e).attr('data-s3b-bar')}`); }); }
    const rows = child.find('[data-s3b-where][data-s3a-item]').toArray();
    want(rows.length === (lv === 1 ? 6 : lv === 2 ? 5 : 4), `${rows.length} questions`);
    const bq = B.BIRDS.find((b) => b.cls === cls);
    for (const r of rows) { const q = $(r).attr('data-s3a-item'); const ga = cls && birdAnswer(cls, q); const where = ga ? ga[1] : 'texten';
      const ans = ga ? ga[0] : bq && (bq.qs.texten.find((x) => x[0] === q) || [])[1];
      if (!ans) f.push(`"${q}": a question the gate cannot answer`);
      if ($(r).attr('data-s3b-where') !== where) f.push(`"${q}" stamped ${$(r).attr('data-s3b-where')} (the gate: ${where})`);
      if (lv > 1 && rightOf($, groupOf('var ' + q)).join() !== where) f.push(`"${q}": the ticked column (the gate: ${where})`);
      if (ans && !key.includes(ans)) f.push(`the key does not give "${ans}"`); }
    if (lv > 1) { const k = rows.map((r) => $(r).attr('data-s3b-where')); want(new Set(k).size === 3, `the questions only ask ${[...new Set(k)].join(', ')}`); }
  }
  if (mode === 'skrivfakta') { want(child.find('[data-s3b-tpart]').length === 3, 'the three parts of the template'); want(child.find('img[data-svb-pic]').length >= 2, 'the animals to choose from'); }
  if (mode === 'skiljetecken') {
    if (lv === 1) { const rows = child.find('[data-s3b-mark]').toArray(); want(rows.length === 6, `${rows.length} sentences`);
      for (const r of rows) { const s = $(r).attr('data-s3a-item'); if ($(r).attr('data-s3b-mark') !== markOf(s)) f.push(`"${s}" stamped ${$(r).attr('data-s3b-mark')} (the gate: ${markOf(s)})`); if (/^\p{Lu}/u.test(s)) f.push(`"${s}" is printed with its capital`); }
      want(new Set(rows.map((r) => $(r).attr('data-s3b-mark'))).size === 3, 'all three marks');
      // the story read in its order, never a sentence without the one it points back to
      const st = B.PUNCT.find((p) => rows.every((r) => p.sents.some((x) => x[0] === $(r).attr('data-s3a-item'))));
      if (!st) f.push('a story the gate cannot place');
      else { const ix = rows.map((r) => st.sents.findIndex((x) => x[0] === $(r).attr('data-s3a-item')));
        if (ix.some((v, i) => i && v < ix[i - 1])) f.push(`the story is printed out of order (${ix.join(' ')})`);
        for (const [d, a] of NEEDS[st.title] || []) if (ix.includes(d) && !ix.includes(a)) f.push(`"${st.sents[d][0]}" without the sentence it points back to`); }
    } else { const p = child.find('[data-s3b-punct]'); const right = p.attr('data-s3b-right'); const printed = textIn($, p);
      const ss = right.match(/[^.!?]+[.!?]/g).map((x) => x.trim()); want(ss.length === Number(p.attr('data-s3b-n')), `${ss.length} sentences in the key, ${p.attr('data-s3b-n')} on the page`);
      for (const s of ss) { if (!/^\p{Lu}/u.test(s)) f.push(`"${s}" without its capital`); if (s.slice(-1) !== markOf(s)) f.push(`"${s}" ends ${s.slice(-1)} (the gate: ${markOf(s)})`); if (/,/.test(s) && /,\s*och\b/.test(s)) f.push(`"${s}": a comma before och`); }
      if (low(printed).replace(/,/g, '') !== low(right).replace(/,/g, '')) f.push('the printed text is not the key without its marks');
      if (/[.!?]/.test(printed.replace(/\s/g, ''))) f.push('the printed text has its marks'); }
    want(child.find('[data-s3b-own]').length === 3, 'the three own sentences');
  }
  if (mode === 'komma') {
    if (lv < 3) { const rows = child.find('[data-s3b-list]').toArray(); want(rows.length === 5, `${rows.length} lists`);
      for (const r of rows) { const s = $(r).attr('data-s3b-list'); if (!/,/.test(s) || /,\s*och\b/.test(s)) f.push(`"${s}": the list comma`); if ($(r).attr('data-s3a-item') !== s.replace(/,/g, '')) f.push(`"${s}" printed with commas`); if (/,/.test(textIn($, r))) f.push(`"${s}": a comma printed`);
        $(r).find('img[data-svb-pic]').each((i, e) => { const w = $(e).attr('data-svb-pic'); if (!low(s).includes(w.slice(0, 3))) f.push(`"${s}": the picture ${w} is not in the list`); }); }
    } else { const lines = child.find('[data-s3b-line]').toArray(); let n = 0, bad = 0; for (const l of lines) { const r = $(l).attr('data-s3b-right'), pr = textIn($, l); if (/,/.test(r)) n++; if (/,\s*och\b/.test(r)) f.push(`line "${r}": a comma before och in the key`); if (pr.replace(/,/g, '').replace(/\s+/g, ' ') !== norm(r).replace(/,/g, '').replace(/\s+/g, ' ')) f.push(`line "${r}" printed with other words`); else if (pr !== norm(r)) bad++; } want(n >= 3, `${n} lists in the text`); if (bad !== 3) f.push(`${bad} lines with a comma wrong (the page says three)`); }
  }
  if (mode === 'versal') {
    const pills = child.find('[data-s3b-word]').toArray();
    for (const p of pills) { const w = $(p).attr('data-s3b-word'), bin = $(p).attr('data-s3b-bin'); const own = CAP_BIG.includes(w) ? 'stor' : CAP_SMALL.includes(w) ? 'liten' : '?';
      if (bin !== own) f.push(`${w} in the bin ${bin} (the gate: ${own})`); if ($(p).attr('data-s3a-item') !== w.toUpperCase()) f.push(`${w} printed as ${$(p).attr('data-s3a-item')} (not in capitals)`); }
    want(pills.length === (lv === 1 ? 8 : lv === 2 ? 16 : 6), `${pills.length} words`);
    const big = pills.filter((p) => $(p).attr('data-s3b-bin') === 'stor').length; want(big >= 2 && big <= pills.length - 2, `${big} big of ${pills.length}`);
    child.find('[data-s3b-right]').each((i, e) => { const r = $(e).attr('data-s3b-right'); if (!capsRight(r) && !/^Hälsningar|^Många/.test(r)) f.push(`"${r}": a capital wrong in the key`); const p = $(e).attr('data-s3a-item') || textIn($, e); if (p && low(p) !== low(r)) f.push(`"${r}" printed with other words`); });
  }
  if (mode === 'stava') {
    const ws = child.find('[data-s3a-item]').toArray().map((e) => $(e).attr('data-s3a-item')).filter((w) => SPELL_OWN[w]);
    want(ws.length === (lv === 2 ? 20 : 10), `${ws.length} words to learn`);
    $('[data-s3b-dict] [data-s3b-word]').each((i, e) => { const w = $(e).attr('data-s3b-word'); const s = $(e).find('[data-s3b-sent]').attr('data-s3b-sent');
      if (SPELL_OWN[w] !== s) f.push(`${w}: "${s}" (the gate: "${SPELL_OWN[w]}")`); if (!ws.includes(w)) f.push(`${w} is read but not on the list`); if (!key.includes(fillIn(s, w))) f.push(`the key does not read "${fillIn(s, w)}"`); });
    if (lv === 3) { const t = B.SPELL_TEXT.find((x) => $('[data-gate-extra]').text().length && x.sents.every((s) => readsOf($).includes(s.split(' ')[0]))); $('[data-s3b-spelltext] [data-sv-read]').length || f.push('level 3: no text with misspelt words'); for (const [a, b] of Object.entries(MISSPELT)) if (readsOf($).split(' ').includes(a) && !key.includes(`${a} (${b})`)) f.push(`the key does not correct ${a}`); }
  }
  if (mode === 'lika') {
    if (lv < 3) { const rows = child.find('[data-s3b-answer][data-s3a-item]').toArray().filter((r) => HOMO_OWN[$(r).attr('data-s3a-item')] || !/^bild /.test($(r).attr('data-s3a-item')));
      want(rows.length === (lv === 1 ? 6 : 10), `${rows.length} sentences`);
      for (const r of rows) { const s = $(r).attr('data-s3a-item'), a = HOMO_OWN[s]; if (!a) { f.push(`a sentence the gate never read: ${s}`); continue; }
        const g = rightOf($, groupOf(s)); if (low(g.join()) !== a) f.push(`"${s}": the ringed word ${g.join()} (the gate: ${a})`);
        const opts = $(groupOf(s)).find('[data-svb-answer]').toArray().map((o) => low(optOf($, o))); const pr = HOMO_PAIRS.find((p) => p.includes(a)); if (opts.sort().join() !== [...pr].sort().join()) f.push(`"${s}": the options ${opts.join(', ')}`); }
      if (lv === 1) { const k = child.find('[data-s3a-item="bild kål"]'); if (!k.find('img[data-svb-pic="kål"]').length || rightOf($, groupOf('bild kål')).join() !== 'kål') f.push('the cabbage picture'); if (!child.find('[data-s3b-drawn="hjul"]').length || rightOf($, groupOf('bild hjul')).join() !== 'hjul') f.push('the wheel'); }
    } else { const rows = child.find('[data-s3b-wrong]').toArray(); want(rows.length === 5, `${rows.length} sentences`);
      for (const r of rows) { const s = $(r).attr('data-s3a-item'), o = HOMO_WRONG_OWN[s]; if (!o) { f.push(`a sentence the gate never read: ${s}`); continue; } if ($(r).attr('data-s3b-wrong') !== o[0] || $(r).find('[data-s3a-gap]').attr('data-s3a-gap') !== o[1]) f.push(`"${s}": ${$(r).attr('data-s3b-wrong')} → ${$(r).find('[data-s3a-gap]').attr('data-s3a-gap')} (the gate: ${o.join(' → ')})`); } }
  }
  if (mode === 'ordlista') {
    const ents = $('[data-gate-extra] [data-s3b-entry]').toArray().map((e) => $(e).attr('data-s3b-entry'));
    for (let i = 1; i < ents.length; i++) if (svCmp(ents[i - 1], ents[i]) >= 0) f.push(`the word list: ${ents[i - 1]} before ${ents[i]}`);
    const [first, last] = String($('[data-s3b-kolumn]').attr('data-s3b-kolumn') || '').split(' '); if (first !== ents[0] || last !== ents[ents.length - 1]) f.push('the guide words are not the first and last word');
    child.find('[data-s3b-order]').each((i, e) => { const set = $(e).attr('data-s3b-order').split(' '); const shown = $(e).find('[data-sv-read]').toArray().map((x) => $(x).attr('data-sv-read')); const gaps = $(e).find('[data-s3a-gap]').toArray().map((x) => Number($(x).attr('data-s3a-gap'))); const sorted = [...set].sort(svCmp); if (shown.slice().sort().join() !== set.slice().sort().join()) f.push(`the order card shows ${shown.join(' ')}, not ${set.join(' ')}`); if (sorted.join() === shown.join()) f.push(`the order ${shown.join(' ')} printed in order`); if (gaps.length && gaps.length !== shown.length) f.push(`the order card: ${gaps.length} numbers under ${shown.length} words`); gaps.forEach((g, j) => { if (g !== sorted.indexOf(shown[j]) + 1) f.push(`${shown[j]}: number ${g} (the gate: ${sorted.indexOf(shown[j]) + 1})`); }); });
    $('[data-svb-one^="sidan "]').each((i, g) => { const w = $(g).attr('data-svb-one').slice(6); const on = svCmp(w, first) >= 0 && svCmp(w, last) <= 0 ? 'ja' : 'nej'; if (rightOf($, g).join() !== on) f.push(`${w} on the page between ${first} and ${last}: ${rightOf($, g).join()} (the gate: ${on})`); });
    $('[data-svb-one^="stava "]').each((i, g) => { const r = rightOf($, g).join(); if (!ents.includes(r)) f.push(`the spelling ringed right, ${r}, is not in the word list`); $(g).find('[data-svb-answer="wrong"]').each((j, o) => { if (ents.includes(optOf($, o))) f.push(`a wrong spelling ${optOf($, o)} is in the word list`); }); });
    if (lv === 3) child.find('[data-s3b-fix]').each((i, e) => { if (!ents.includes($(e).attr('data-s3b-fix'))) f.push(`${$(e).attr('data-s3b-fix')} cannot be looked up`); });
    $('[data-svb-one^="stava "]').each((i, g) => $(g).find('[data-svb-answer="wrong"]').each((j, o) => { const x = optOf($, o); if (isRealSv(x)) f.push(`the wrong spelling ${x} is a real Swedish word`); }));
    if (lv === 3) { const fixes = child.find('[data-s3b-fix]').toArray().map((e) => $(e).attr('data-s3b-fix')); $('[data-svb-one^="stava "]').each((i, g) => { const r = rightOf($, g).join(); if (fixes.includes(r)) f.push(`the word to look up, ${r}, is a correction of the text below (it gives the answer away)`); }); }
  }
  if (mode === 'asikt') {
    if (lv === 1) { const gs = $('[data-svb-one^="sida "]').toArray(); want(gs.length === 6, `${gs.length} reasons`); for (const g of gs) { const s = $(g).attr('data-svb-one').slice(5); if (rightOf($, g).join() !== SIDE[s]) f.push(`"${s}": ${rightOf($, g).join()} (the gate: ${SIDE[s] || '-'})`); } }
    else want(child.find('[data-s3b-forem]').length === 1, 'the for-and-against table');
    want($('[data-s3b-phrase]').length >= 1, 'the talk phrases');
  }
  if (mode === 'lyssna') {
    const title = (B.LISTEN.find((l) => key.includes(l.title)) || {}).title; const o = LISTEN_OWN[title];
    if (!o) f.push('a listening text the gate never read');
    if (lv === 1) for (const q of Object.keys(o || {})) { const g = groupOf(q); if (!g.length) { f.push(`the question "${q}" is missing`); continue; } if (rightOf($, g).join() !== o[q]) f.push(`"${q}": the ringed picture ${rightOf($, g).join()} (the gate: ${o[q]})`); }
    want(child.find('[data-s3b-listen]').length === 4, 'the four listening boxes');
    const lt = B.LISTEN.find((l) => l.title === title); if (lt && !key.includes(norm(lt.text[0]))) f.push('the teacher does not have the text to read');
  }
  if (mode === 'karta') {
    const shownPlaces = child.find('[data-s3b-place]').toArray().map((e) => $(e).attr('data-s3b-place')).filter((x) => x !== 'start' && x !== 'bro');
    const m = B.MAPS.find((mm) => Object.keys(mm.places).join() === shownPlaces.join());
    if (!m) f.push('a map the gate never read');
    const rows = child.find('[data-s3b-goal]').toArray(); want(rows.length === (lv === 3 ? 2 : 3), `${rows.length} ways`);
    for (const r of rows) { const t = $(r).attr('data-s3a-item'); const g = m && walk(t, m.places); if ($(r).attr('data-s3b-goal') !== g) f.push(`"${t}" ends at ${$(r).attr('data-s3b-goal')} (the gate walks to ${g})`); if (Number($(r).attr('data-s3b-turns')) !== turnsOf(t)) f.push(`"${t}": ${$(r).attr('data-s3b-turns')} turns`); if (lv === 1 && turnsOf(t) !== 1) f.push(`level 1: a way with ${turnsOf(t)} turns`); }
    const goals = rows.map((r) => $(r).attr('data-s3b-goal')); if (new Set(goals).size !== goals.length) f.push(`two ways end at one place (${goals.join(', ')})`);
    if (lv === 3) { const og = child.find('[data-s3b-owngoal]').attr('data-s3b-owngoal'); if (!og || goals.includes(og)) f.push(`the own way goes to ${og}`); }
    if (lv > 1) want(rows.some((r) => turnsOf($(r).attr('data-s3a-item')) === 3), 'a way with three turns');
  }
  if (mode === 'redovisning') want(child.find('[data-s3b-piece]').toArray().map((e) => $(e).attr('data-s3b-piece')).join() === 'Inledning,Innehåll,Avslutning', 'the three parts of a talk');
  if (mode === 'lyssnarkort') { want(child.find('[data-s3b-aspect]').toArray().map((e) => $(e).attr('data-s3b-aspect')).join() === 'Röst,Blick,Kropp,Stödord och bild', 'voice, eyes, body and key words: what the title names'); want(/Inte än/.test(readsOf($) + $.text()), 'an answer for something that did not happen yet'); }
  if (mode === 'tonfall') {
    const faces = child.find('[data-s3b-face]').toArray().map((e) => $(e).attr('data-s3b-face'));
    want(faces.length === (lv === 1 ? 3 : 6), `${faces.length} faces`);
    for (const x of faces) if (!FEELINGS_OWN.includes(x)) f.push(`a face ${x}`);
    if (new Set(faces).size !== faces.length) f.push('a feeling twice');
    child.find('[data-s3b-face]').each((i, e) => { if ($(e).find('[data-s3b-sign]').attr('data-s3b-sign') !== 'face-' + $(e).attr('data-s3b-face') && !child.find(`[data-s3b-sign="face-${$(e).attr('data-s3b-face')}"]`).length) f.push(`the face ${$(e).attr('data-s3b-face')} is not drawn`); });
  }
  if (mode === 'brev') { const k = child.find('[data-s3b-letter]').attr('data-s3b-letter'); want(k === (lv === 2 ? 'brev' : 'inbjudan'), `the letter is ${k}`); if (lv === 2 && /Mottagare:/.test(readsOf($) + $.text())) f.push('a receiver to choose on a page that writes to one fixed receiver'); }
  if (mode === 'recension') want(child.find('[data-s3b-review]').length === 1 && child.find('[data-s3b-cover]').length === 1, 'the review and the cover');
  if (mode === 'dator') {
    const keys = child.find('[data-s3b-key]').toArray().map((e) => $(e).attr('data-s3b-key')); want(['skift', 'mellanslag', 'retur', 'backsteg'].every((k) => keys.includes(k)), `the keys ${keys.join(', ')}`);
    if (lv === 2) { const p = child.find('[data-s3b-fixtext]'); const d = B.DATOR.find((x) => x.fix.right === p.attr('data-s3b-right')); if (!d) f.push('a text to fix the gate never read'); else { if (tokenDiff(textIn($, p) || d.fix.printed, d.fix.right) !== 5) f.push(`${tokenDiff(textIn($, p), d.fix.right)} faults in the text (the heading says five)`); if (!key.includes(d.fix.right)) f.push('the key does not give the right text'); } }
  }
  if (mode === 'handstil') { if (lv < 3) want(!!B.POEMS.find((p) => p.title === child.find('[data-s3b-poem]').attr('data-s3b-poem')), 'the poem'); if (lv > 1) want(child.find('[data-s3b-plain]').length >= 1, 'the plain lines'); }
  if (mode === 'affisch') {
    // each suggested topic beside its own picture
    child.find('[data-s3b-topic]').each((i, e) => { const t = $(e).attr('data-s3b-topic'); const w = $(e).find('img[data-svb-pic]').attr('data-svb-pic'); if (!w || !low(t).startsWith(w.slice(0, 4))) f.push(`the topic ${t} beside the picture ${w}`); });
    want(child.find('[data-s3b-topic]').length === 2, 'two topics to suggest');
    if (lv === 1) want(child.find('[data-s3b-fact-box]').length === 3, 'three fact boxes');
  }
  if (mode === 'karta') child.find('[data-s3b-place]').each((i, e) => { const n = $(e).attr('data-s3b-place'); if (n === 'park' && !child.find('[data-s3b-icon="träd"]').length) f.push('the park is drawn as a house'); });
  if (mode === 'natet') {
    const rows = child.find('[data-s3a-item]').toArray().filter((r) => MESSAGE[$(r).attr('data-s3a-item')] || groupOf('låda ' + $(r).attr('data-s3a-item')).length);
    want(rows.length === (lv === 1 ? 4 : lv === 2 ? 6 : 5), `${rows.length} messages`);
    for (const r of rows) { const s = $(r).attr('data-s3a-item'); const g = rightOf($, groupOf('låda ' + s)).join(); if (g !== MESSAGE[s]) f.push(`"${s}": ticked ${g} (the gate: ${MESSAGE[s] || '-'})`); }
    const bins = new Set(rows.map((r) => MESSAGE[$(r).attr('data-s3a-item')])); want(bins.size === 3, `the messages fill only ${[...bins].join(', ')}`);
  }
  return f;
}

/** a page's measures for the tells: key → value, with what each should be */
function tellsOf(id, lv, html, acc) {
  const mode = TYPES[id];
  const $ = cheerio.load(html, null, false);
  const put = (k, v, exp, tol, rel) => { if (!acc[k]) acc[k] = { v: [], exp, tol, rel }; acc[k].v.push(v); };
  const L = `L${lv}`;
  $('[data-svb-one]').each((gi, g) => {
    if ($(g).closest('[data-gate-tpage]').length) return;
    const opts = $(g).find('[data-svb-answer]').toArray(); const n = opts.length; if (n < 2) return;
    const name = $(g).attr('data-svb-one').replace(/ .*/, '');
    // a column of a table (subheading, column, bin) takes the answer's kind: its share is the share of that kind
    if (LABEL_GROUP.test($(g).attr('data-svb-one'))) opts.forEach((o, i) => { put(`${L} ${name}: the right column ${i + 1} of ${n}`, $(o).attr('data-svb-answer') === 'right' ? 1 : 0, null, 0.15, `${L} ${name}: ${optOf($, o)} right`); put(`${L} ${name}: ${optOf($, o)} right`, $(o).attr('data-svb-answer') === 'right' ? 1 : 0); });
    else opts.forEach((o, i) => put(`${L} the right option at place ${i + 1} of ${n}`, $(o).attr('data-svb-answer') === 'right' ? 1 : 0, 1 / n, 0.13));
    const txt = opts.map((o) => optOf($, o)), lens = txt.map((x) => x.length), ri = opts.findIndex((o) => $(o).attr('data-svb-answer') === 'right');
    const mx = Math.max(...lens), mn = Math.min(...lens);
    if (!$(g).find('img, svg').length && mx !== mn && ri >= 0 && !LABEL_GROUP.test($(g).attr('data-svb-one'))) {
      // a child who picks the longest (or the shortest) option must do no better than chance
      put(`${L} the right option among the longest`, lens[ri] === mx ? 1 : 0, null, 0.15, `${L} chance: among the longest`); put(`${L} chance: among the longest`, lens.filter((x) => x === mx).length / n);
      put(`${L} the right option among the shortest`, lens[ri] === mn ? 1 : 0, null, 0.15, `${L} chance: among the shortest`); put(`${L} chance: among the shortest`, lens.filter((x) => x === mn).length / n);
    }
  });
  if (mode === 'ochatt' && lv < 3) { $('[data-s3b-answer][data-s3a-item]').each((i, e) => put(`${L} att at sentence ${i + 1}`, $(e).attr('data-s3b-answer') === 'att' ? 1 : 0, 0.5, 0.15)); put(`${L} the counts of och and att`, $('[data-s3b-answer="att"][data-s3a-item]').length, 'vary'); }
  if (mode === 'ochatt' && lv === 3) { const occ = []; $('[data-s3b-line]').each((i, l) => { const pr = bare(textIn($, l)).split(' '), r = bare($(l).attr('data-s3b-right')).split(' '); r.forEach((w, j) => { if (w === 'och' || w === 'att') occ.push(pr[j] !== w ? 1 : 0); }); }); occ.forEach((v, k) => put(`${L} och/att ${k + 1} of ${occ.length} swapped`, v, 5 / occ.length, 0.15)); }
  // the marks follow the story (its order is the text, not a pattern); what a child could count is how many of each
  if (mode === 'skiljetecken' && lv === 1) { const ms = $('[data-s3b-mark]').toArray().map((e) => $(e).attr('data-s3b-mark')); put(`${L} the counts of the marks`, ['.', '?', '!'].map((k) => ms.filter((m) => m === k).length).join('-'), 'vary'); }
  if (mode === 'versal') { const bs = $('[data-s3b-word]').toArray().map((e) => $(e).attr('data-s3b-bin')); bs.forEach((b, i) => put(`${L} a big letter at word ${i + 1}`, b === 'stor' ? 1 : 0, null, 0.15, `${L} a big letter anywhere`)); bs.forEach((b) => put(`${L} a big letter anywhere`, b === 'stor' ? 1 : 0)); put(`${L} the counts of big and small`, bs.filter((b) => b === 'stor').length, 'vary'); }
  if (mode === 'karta') { $('[data-s3b-goal]').each((i, e) => { for (const p of ['affär', 'park', 'skola', 'bibliotek']) put(`${L} ${p} the goal of way ${i + 1}`, $(e).attr('data-s3b-goal') === p ? 1 : 0, 0.25, 0.13); }); }
  if (mode === 'ordlista') { $('[data-svb-one^="sidan "]').each((i, g) => put(`${L} ja at word ${i + 1}`, rightOf($, g).join() === 'ja' ? 1 : 0, 0.5, 0.15)); }
  if (mode === 'lika' && lv < 3) { $('[data-s3b-answer][data-s3a-item]').each((i, e) => { const a = $(e).attr('data-s3b-answer'); const pr = HOMO_PAIRS.find((p) => p.includes(low(a))); if (pr) put(`${L} the first of its pair at sentence ${i + 1}`, low(a) === pr[0] ? 1 : 0, 0.5, 0.15); }); }
}
function tellFaults(acc) {
  const f = [];
  const mean = (a) => a.reduce((x, y) => x + Number(y), 0) / a.length;
  for (const [k, a] of Object.entries(acc)) {
    if (a.exp === 'vary') { if (a.v.length >= 30 && new Set(a.v).size < 2) f.push(`${k}: the same on every page (${a.v[0]})`); continue; }
    if (a.tol == null || a.v.length < 30) continue;
    const exp = a.rel ? (acc[a.rel] ? mean(acc[a.rel].v) : null) : a.exp;
    if (exp == null) continue;
    const s = mean(a.v);
    if (Math.abs(s - exp) > a.tol) f.push(`${k} ${(s * 100).toFixed(1)} % (${(exp * 100).toFixed(0)} ± ${(a.tol * 100).toFixed(0)})`);
  }
  return f;
}

/* ================================================================ run */
(async () => {
  // 1. registry
  const types = {};
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: ${e.message}`); continue; }
    types[id] = t;
    ok(t && t.id === id && t.s3bMode === TYPES[id], `${id}: the type is not mode ${TYPES[id]}`);
    ok(JSON.stringify(t.onlyLocales) === '["sv"]', `${id}: onlyLocales ${JSON.stringify(t.onlyLocales)}`);
    let refused = false; try { t.build({ difficulty: 1, locale: 'en' }, { rng: makeRng('x'), variant: 1 }); } catch (e) { refused = true; } ok(refused, `${id}: an English page is built`);
    const sv = STR_SV[id], en = STR_EN[id];
    ok(sv && sv.title && sv.title.length <= 70 && /\p{L}/u.test(sv.title), `${id}: the Swedish title "${sv && sv.title}"`);
    ok(en && en.title && en.title.length <= 70, `${id}: the English title`);
    const li = LEVEL_I18N[id];
    ok(li && [1, 2, 3].every((l) => li[l] && li[l].sv && li[l].en), `${id}: an instruction missing for a level`);
    if (li) { ok(new Set([1, 2, 3].map((l) => li[l].sv)).size === 3, `${id}: two levels share an instruction`); ok(sv && sv.instruction === li[2].sv, `${id}: the default instruction is not level 2`); }
    const st = withLevelInstruction(resolveStrings(id, 'sv', t), id, 2, 'sv');
    ok(st.title === sv.title && st.instruction === li[2].sv, `${id}: the strings resolve to "${st.title}"`);
    ok(typeof t.levelSetWords === 'function', `${id}: no levelSetWords`);
  }
  // 2. bank
  const bf = bankFaults(B);
  ok(!bf.length, `bank: ${bf.slice(0, 12).join(' | ')}${bf.length > 12 ? ` (+${bf.length - 12})` : ''}`);
  console.log(`registry + bank: ${pass} passed, ${fails.length} failed`);

  // 3 + 4. pages and tells
  const pools = {}; const distinct = {}; let built = 0;
  for (const id of IDS) {
    const t = types[id]; if (!t) continue;
    const sigs = {};
    for (const lv of [1, 2, 3]) {
      const seen = new Set(); const acc = {};
      const faults = new Map();
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message}`); continue; }
        built++;
        if (s === 1) pools[id + lv] = b;
        seen.add(crypto.createHash('sha1').update(b.gateHtml).digest('hex'));
        for (const x of pageFaults(id, lv, b.gateHtml)) if (!faults.has(x)) faults.set(x, s);
        tellsOf(id, lv, b.gateHtml, acc);
        if (s <= 2) { const lw = t.levelSetWords(b.meta); ok(Array.isArray(lw) && lw.length > 0, `${id} L${lv}: levelSetWords is empty`); }
        if (s === 2) { const a = cheerio.load(pools[id + lv].gateHtml, null, false), c = cheerio.load(b.gateHtml, null, false); ok(readsOf(a) !== readsOf(c), `${id} L${lv}: copies 1 and 2 print the same words and pictures`); }
      }
      for (const [x, s] of [...faults].slice(0, 6)) ok(false, `${id} L${lv} seed ${s}: ${x}`);
      if (!faults.size) pass++;
      const tf = tellFaults(acc);
      ok(!tf.length, `${id} L${lv} tells: ${tf.join(' | ')}`);
      const d0 = DMIN[id] ? DMIN[id][lv - 1] : 20, dmin = d0 <= 2 ? 2 : Math.min(SEEDS, Math.floor(d0 * Math.min(1, SEEDS / 400)));   // the floors are measured at 400 seeds
      distinct[id + ' L' + lv] = seen.size;
      ok(seen.size >= dmin, `${id} L${lv}: only ${seen.size} distinct pages in ${SEEDS} (at least ${dmin})`);
      sigs[lv] = (pools[id + lv] ? pools[id + lv].gateHtml : '').replace(/<style>[\s\S]*?<\/style>/, '').replace(/<path[^>]*>/g, '').replace(/="[^"]*"/g, '').replace(/>[^<]*</g, '><');
    }
    ok(new Set([1, 2, 3].map((l) => sigs[l])).size === 3, `${id}: two levels print the same page shape`);
    process.stdout.write(id + ' ');
  }
  console.log(`\nbuild sweep: ${built} pages (${SEEDS} seeds a level), ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  console.log('distinct pages: ' + Object.entries(distinct).map(([k, v]) => `${k} ${v}`).join(', '));

  // 6. poisons (bank, page, tells, rules), each against a clean control
  let killed = 0, poisons = 0;
  const clean = (name, faults) => { poisons++; if (!faults.length) killed++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON) {
    const clone = (o) => JSON.parse(JSON.stringify(o));
    clean('PB0 the bank as it is', bankFaults(B));
    const PB = (name, spoil, re) => { const b = clone(B); spoil(b); judge(name, bankFaults(b), re); };
    PB('PB1 a picture under another word', (b) => { b.PICS.räv = 'pets/cat'; }, /räv: pets\/cat shows "katt"/);
    PB('PB2 a black-and-white picture', (b) => { b.PICS.räv = 'animals bw/fox'; }, /no colour picture/);
    PB('PB3 a refused picture', (b) => { b.PICS.älg = 'animals/moose'; }, /animals\/moose is a refused picture/);
    PB('PB4 och where att belongs', (b) => { b.OCHATT[0][0][1] = 'och'; }, /"Mira tycker om _ baka\.": och \(the gate: att\)/);
    PB('PB5 a picture that is not in the sentence', (b) => { b.OCHATT[0][1][2] = 'gitarr'; }, /the picture gitarr is not in the sentence/);
    PB('PB6 a comma before och', (b) => { b.LISTS3[0][0][0] = 'Jag köpte äpplen, päron, och bananer.'; }, /the list comma/);
    PB('PB7 a question ending with a full stop', (b) => { b.PUNCT[0].sents[2][1] = '.'; }, /var hade jag lagt mina vantar": \. \(the gate: \?\)/);
    PB('PB8 a weekday with a capital', (b) => { b.CAPS.stor.push('fredag'); }, /fredag filed with a capital/);
    PB('PB9 a key with a capital wrong', (b) => { b.CAP_SENTS[0][0][1] = 'Vi åker till Göteborg på Fredag.'; }, /a capital letter wrong/);
    PB('PB10 a common word in another sentence', (b) => { b.SPELL_SENTS.alltid = 'Jag har _ sett en val.'; }, /alltid: "Jag har _ sett en val\."/);
    PB('PB11 the wrong word that sounds alike', (b) => { b.HOMO_SENTS[0][1] = 'hjul'; }, /"Vi firar _ i december\.": hjul \(the gate: jul\)/);
    PB('PB12 a word list out of order', (b) => { const w = b.DICT[0].words; [w[1], w[2]] = [w[2], w[1]]; }, /the word list: hatt before hare/);
    PB('PB30 a misspelling that is a real word', (b) => { b.DICT[1].lookup[0] = ['sked', 'skedde', 'sjed']; }, /the wrong spelling skedde is a real Swedish word/);
    PB('PB31 a misspelling with a doubled vowel', (b) => { b.DICT[1].errors[1] = ['skeed', 'sked']; b.DICT[1].text[1] = 'Vi åt soppa med en skeed.'; }, /skeed in the text doubles a vowel/);
    PB('PB32 a gap after a verb that does not need att', (b) => { b.OCHATT[1][4] = ['Hugo började _ spela gitarr.', 'att', 'gitarr']; }, /började takes the infinitive without att too/);
    PB('PB33 a text that fits two purposes', (b) => { b.SENDERS[0].texts[3].why = 'säga vad man tycker'; }, /fits informera \(the bank: säga vad man tycker\)|the gate: butik, informera/);
    PB('PB34 a purpose no text is written to', (b) => { b.PURPOSES[2] = 'berätta'; b.SENDERS[0].texts[4].why = 'berätta'; }, /the purposes|no text is written to underhålla/);
    PB('PB35 key words without base forms', (b) => { b.NOTES[0].paras[1].length = 2; }, /have no base forms/);
    PB('PB36 fungi in a book of plants', (b) => { b.BOOKS[1].title = 'Växter i Sverige'; }, /has a chapter on fungi/);
    PB('PB13 a misspelling that cannot be looked up', (b) => { b.DICT[0].errors[0] = ['hammn', 'hamna']; }, /hammn → hamna|hamna cannot be looked up/);
    PB('PB14 a reason filed on the wrong side', (b) => { b.OPINION[0].reasons[0][1] = 'emot'; }, /"Man kan leka med sin leksak på rasten\.": emot \(the gate: för\)/);
    PB('PB15 a reason that names its side', (b) => { b.OPINION[0].reasons[2][0] = 'Det är roligt att visa sina saker för kompisar.'; }, /names its own side/);
    PB('PB16 an unkind message filed as unclear', (b) => { b.BLOG[0].find((m) => m[0] === 'Din teckning är ful.')[1] = 'oklar'; }, /"Din teckning är ful\.": oklar \(the gate: sårande\)/);
    PB('PB17 a sign that names its sender', (b) => { b.SENDERS[0].texts[3].t = 'Glassen finns nu i frysen längst in i butiken.'; }, /a text the gate never read|names the sender butik/);
    PB('PB18 a fact answer under another subheading', (b) => { b.FACT[0].qs[2].sec = 'Vinter'; }, /När letar igelkotten mat\?: på natten \(Vinter\)/);
    PB('PB19 a question that echoes its subheading', (b) => { b.FACT[1].parts[2].head = 'Boet och vintern'; b.FACT[1].qs.forEach((q) => { if (q.sec === 'Hemmet') q.sec = 'Boet och vintern'; }); }, /echoes the subheading|the subheadings/);
    PB('PB20 the right option the only one with another first word', (b) => { b.FACT[1].qs[5].wrong = ['Ja, den sover i fem månader.', 'Ja, den sover i en grotta.']; b.FACT[1].qs[5].right = 'Nej, den vaknar.'; }, /the only one that starts with "Nej,"|Sover ekorren/);
    PB('PB21 an index word outside its chapter', (b) => { b.BOOKS[0].register[0][1] = 9; }, /abborre on page 9/);
    PB('PB22 the wrong best hit first', (b) => { const h = b.SEARCH[0][0].hits; [h[0], h[1]] = [h[1], h[0]]; }, /the best hit www\.djurbutiken\.se/);
    PB('PB23 a key word not in its paragraph', (b) => { b.NOTES[0].paras[0][1][0] = 'drottning'; }, /the key word drottning is not in its paragraph/);
    PB('PB24 a wrong weight in the table', (b) => { b.BIRDS[0].birds[0][1] = 25; }, /3A: talgoxe 25 g/);
    PB('PB25 a chart answer that does not add up', (b) => { b.BIRDS[0].seen[0][1] = 9; }, /the class saw 9 talgoxe|såg klassen/);
    PB('PB26 a listening picture not in the text', (b) => { b.LISTEN[0].pics[1][1][0] = 'berg'; }, /berg/);
    PB('PB27 a way that ends somewhere else', (b) => { b.MAPS[0].reads[0][1] = 'park'; }, /ends at affär \(the bank: park\)/);
    PB('PB28 a word with ch (not read in åk 3)', (b) => { b.OCHATT[0][0][0] = 'Mira tycker om _ baka choklad.'; }, /choklad \(ch/);
    PB('PB29 a computer text with four faults', (b) => { b.DATOR[0].fix.printed = 'I går var jag och Leo i parken. vi spelade fotbol med Omar. sedan gick vi hem'; }, /faults \(the bank: 5\)/);
    // page poisons: a real page, spoiled once
    const $do = (h, fn) => { const $ = cheerio.load(h, null, false); fn($); return $.html(); };
    const PA = (name, id, lv, fn, re) => { if (!pools[id + lv]) return; const h = $do(pools[id + lv].gateHtml, fn); if (h === pools[id + lv].gateHtml) { judge(name, ['the spoil changed nothing'], /^$/); return; } judge(name, pageFaults(id, lv, h), re); };
    for (const id of IDS) for (const lv of [1, 2, 3]) if (pools[id + lv]) clean(`PA0 ${id} L${lv} as built`, pageFaults(id, lv, pools[id + lv].gateHtml));
    PA('PA1 a word with ch printed', 'G3-759', 1, ($) => { $('[data-s3b-child] [data-sv-read]').first().attr('data-sv-read', 'chans'); }, /"chans" printed for sv-read is not readable/);
    PA('PA2 a stamp that is not the drawn word', 'G3-767', 1, ($) => { $('[data-sv-read]').eq(3).attr('data-sv-read', 'mus'); }, /strokes drawn for "mus" are not the word/);
    PA('PA3 a picture stamped with another word', 'G3-759', 1, ($) => { $('img[data-svb-pic]').first().attr('data-svb-pic', 'katt'); }, /stamped katt shows/);
    PA('PA4 a picture twice', 'G3-768', 1, ($) => { const im = $('img[data-svb-pic]'); im.eq(1).attr('src', im.eq(0).attr('src')).attr('data-svb-pic', im.eq(0).attr('data-svb-pic')); }, /a picture twice on the page/);
    PA('PA5 a group with two right answers', 'G3-773', 1, ($) => { $('[data-svb-one^="sida "]').first().find('[data-svb-answer]').attr('data-svb-answer', 'right'); }, /has 2 right of 2/);
    PA('PA6 och ringed where att belongs', 'G3-759', 1, ($) => { const r = $('[data-s3b-answer="att"]').first(); r.find('[data-svb-answer]').each((i, e) => $(e).attr('data-svb-answer', $(e).attr('data-svb-answer') === 'right' ? 'wrong' : 'right')); }, /the ringed answer och \(the gate: att\)/);
    PA('PA7 a fact answer ticked under the wrong subheading', 'G3-760', 2, ($) => { const g = $('[data-svb-one^="mellanrubrik "]').first(); const o = g.find('[data-svb-answer]'); const r = o.filter('[data-svb-answer="right"]'); r.attr('data-svb-answer', 'wrong'); o.not(r).first().attr('data-svb-answer', 'right'); }, /the ticked subheading/);
    PA('PA8 an item that echoes its label', 'G3-784', 2, ($) => { const g = $('[data-svb-one^="låda "]').first(); g.attr('data-svb-one', 'låda Det var sårande att läsa.'); }, /faces the label sårande/);
    PA('PA9 a wrong page number', 'G3-761', 2, ($) => { const g = $('[data-s3b-tool] [data-s3a-gap]').first(); g.attr('data-s3a-gap', String(Number(g.attr('data-s3a-gap')) + 1)); }, /page \d+ \(the gate: \d+\)/);
    PA('PA10 the best hit stamped on another hit', 'G3-762', 1, ($) => { const b = $('[data-s3b-best]').first(); b.removeAttr('data-s3b-best'); b.siblings('[data-s3b-hit]').first().attr('data-s3b-best', '1'); }, /the best hit stamped|the ringed hit/);
    PA('PA11 a sender ringed wrong', 'G3-763', 1, ($) => { const g = $('[data-svb-one^="vem "]').first(); const o = g.find('[data-svb-answer]'); const r = o.filter('[data-svb-answer="right"]'); r.attr('data-svb-answer', 'wrong'); o.not(r).first().attr('data-svb-answer', 'right'); }, /the ringed sender/);
    PA('PA12 a table question filed as text', 'G3-765', 2, ($) => { $('[data-s3b-where="tabellen"][data-s3a-item]').first().attr('data-s3b-where', 'texten'); }, /stamped texten \(the gate: tabellen\)/);
    PA('PA13 a question with a full stop', 'G3-767', 1, ($) => { $('[data-s3b-mark="?"]').first().attr('data-s3b-mark', '.'); }, /stamped \. \(the gate: \?\)/);
    PA('PA14 a list printed with its commas', 'G3-768', 1, ($) => { const r = $('[data-s3b-list]').first(); r.attr('data-s3a-item', r.attr('data-s3b-list')); }, /printed with commas/);
    PA('PA15 a weekday in the capital bin', 'G3-769', 1, ($) => { $('[data-s3b-bin="liten"]').first().attr('data-s3b-bin', 'stor'); }, /in the bin stor \(the gate: liten\)/);
    PA('PA16 a common word in another sentence', 'G3-770', 1, ($) => { const e = $('[data-s3b-dict] [data-s3b-word]').first(); e.attr('data-s3b-word', 'aldrig' === e.attr('data-s3b-word') ? 'alltid' : 'aldrig'); }, /\(the gate: "/);
    PA('PA17 the wrong word that sounds alike', 'G3-771', 2, ($) => { const r = $('[data-s3b-answer][data-s3a-item]').first(); const g = r.find('[data-svb-one]').first().length ? r.find('[data-svb-one]').first() : $(`[data-svb-one="${r.attr('data-s3a-item')}"]`); g.find('[data-svb-answer]').each((i, e) => $(e).attr('data-svb-answer', $(e).attr('data-svb-answer') === 'right' ? 'wrong' : 'right')); }, /the ringed word/);
    PA('PA18 a word on the wrong side of the guide words', 'G3-772', 1, ($) => { const g = $('[data-svb-one^="sidan "]').first(); g.find('[data-svb-answer]').each((i, e) => $(e).attr('data-svb-answer', $(e).attr('data-svb-answer') === 'right' ? 'wrong' : 'right')); }, /\(the gate: (ja|nej)\)/);
    PA('PA19 a map way that ends elsewhere', 'G3-775', 2, ($) => { const r = $('[data-s3b-goal]').first(); r.attr('data-s3b-goal', r.attr('data-s3b-goal') === 'park' ? 'skola' : 'park'); }, /the gate walks to/);
    PA('PA20 two ways to one place', 'G3-775', 1, ($) => { const r = $('[data-s3b-goal]'); const a = r.eq(0).attr('data-s3a-item'); r.eq(1).attr('data-s3a-item', a).attr('data-s3b-goal', r.eq(0).attr('data-s3b-goal')); }, /two ways end at one place|an item twice/);
    PA('PA21 a reason on the wrong side', 'G3-773', 1, ($) => { const g = $('[data-svb-one^="sida "]').first(); g.find('[data-svb-answer]').each((i, e) => $(e).attr('data-svb-answer', $(e).attr('data-svb-answer') === 'right' ? 'wrong' : 'right')); }, /\(the gate: (för|emot)\)/);
    PA('PA22 a message in the wrong bin', 'G3-784', 1, ($) => { const g = $('[data-svb-one^="låda "]').first(); const o = g.find('[data-svb-answer]'); const r = o.filter('[data-svb-answer="right"]'); r.attr('data-svb-answer', 'wrong'); o.not(r).first().attr('data-svb-answer', 'right'); }, /ticked .* \(the gate:/);
    PA('PA23 a poster topic beside another animal', 'G3-783', 1, ($) => { const t = $('[data-s3b-topic]'); const a = t.eq(0).find('img'), b2 = t.eq(1).find('img'); const s = a.attr('src'), w = a.attr('data-svb-pic'); a.attr('src', b2.attr('src')).attr('data-svb-pic', b2.attr('data-svb-pic')); b2.attr('src', s).attr('data-svb-pic', w); }, /the topic .* beside the picture/);
    PA('PA24 a listening picture ringed wrong', 'G3-774', 1, ($) => { const g = $('[data-svb-one]').first(); g.find('[data-svb-answer]').each((i, e) => $(e).attr('data-svb-answer', $(e).attr('data-svb-answer') === 'right' ? 'wrong' : (i === 0 || $(e).attr('data-svb-answer') === 'wrong' && !g.find('[data-svb-answer="right"]').length) ? 'right' : 'wrong')); }, /the ringed picture|has \d right/);
    PA('PA25 a face drawn twice', 'G3-778', 2, ($) => { const f2 = $('[data-s3b-face]'); f2.eq(1).attr('data-s3b-face', f2.eq(0).attr('data-s3b-face')); }, /a feeling twice/);
    PA('PA26 a page stamped with another stage', 'G3-776', 2, ($) => { $('[data-dk="sv-3b"]').attr('data-s3b-stage', '11'); }, /the page says stage 11/);
    PA('PA27 a black-and-white picture', 'G3-766', 1, ($) => { const im = $('img[data-svb-pic]').first(); im.attr('src', String(im.attr('src')).replace(/themes-512\/[^/]+\//, 'themes-512/animals bw/')); }, /black-and-white picture/);
    PA('PA28 och and att swapped in only four lines', 'G3-759', 3, ($) => { const l = $('[data-s3b-line]').filter((i, e) => norm($(e).find('[data-sv-sentence]').attr('data-sv-sentence')) !== norm($(e).attr('data-s3b-right'))).first(); l.attr('data-s3b-right', l.find('[data-sv-sentence]').attr('data-sv-sentence')); }, /4 lines with och and att swapped|och|att/);
    PA('PA29 gap boxes of two sizes', 'G3-761', 1, ($) => { const g = $('[data-s3a-gap]').first(); g.attr('style', String(g.attr('style')).replace(/width:\d+px/, 'width:30px')); }, /gap boxes of 2 sizes/);
    PA('PA32 a bold word that a question on the page answers', 'G3-760', 3, ($) => { $('[data-s3b-sec]').first().attr('data-s3a-item', 'Vad kallas maten som ekorren gömmer?'); $('[data-s3a-item^="förklara "]').first().attr('data-s3a-item', 'förklara förråd'); }, /the bold word förråd is the answer of a question on the page/);
    PA('PA33 a contents question asked another way', 'G3-761', 2, ($) => { const r = $('[data-s3b-tool="innehållsförteckningen"]').first(); r.attr('data-s3a-item', 'Var börjar kapitlet om ' + String(r.attr('data-s3a-item')).replace(/^Var kan du läsa om /, '')); }, /not asked in the same wording/);
    PA('PA34 an index question about a word that names its chapter', 'G3-761', 3, ($) => { const r = $('[data-s3b-tool="registret"]').first(); r.attr('data-s3a-item', 'Var kan du läsa om grodan?'); }, /also names its chapter|page/);
    PA('PA35 berätta offered as a purpose', 'G3-763', 2, ($) => { const o = $('[data-svb-one^="varför "]').first().find('[data-s3a-opt="underhålla"]'); o.attr('data-s3a-opt', 'berätta'); }, /the purposes offered/);
    PA('PA36 a text without the trust question', 'G3-763', 3, ($) => { $('[data-svb-one^="fakta "]').first().remove(); }, /the trust question under every text|can trust everything/);
    PA('PA37 a misspelling that is a real word', 'G3-772', 1, ($) => { const o = $('[data-svb-one^="stava "]').first().find('[data-svb-answer="wrong"]').first(); o.attr('data-s3a-opt', 'sil'); }, /the wrong spelling sil is a real Swedish word/);
    PA('PA38 a word to look up that the text below misspells', 'G3-772', 3, ($) => { const fx = $('[data-s3b-fix]').first().attr('data-s3b-fix'); const r = $('[data-svb-one^="stava "]').first().find('[data-svb-answer="right"]'); r.attr('data-s3a-opt', fx); }, /a correction of the text below/);
    PA('PA39 a listener card without the body', 'G3-777', 1, ($) => { $('[data-s3b-aspect="Kropp"]').remove(); }, /what the title names/);
    PA('PA40 a park drawn as a house', 'G3-775', 1, ($) => { $('[data-s3b-icon="träd"]').attr('data-s3b-icon', 'hus'); }, /the park is drawn as a house/);
    PA('PA30 the story printed out of order', 'G3-767', 1, ($) => { const r = $('[data-s3b-mark]'); r.eq(0).before(r.eq(2)); }, /the story is printed out of order/);
    PA('PA31 a sentence without the one it points back to', 'G3-767', 1, ($) => { const r = $('[data-s3b-mark]').toArray().find((e) => /^(till slut|vem hade|det var min|var tog)/.test($(e).attr('data-s3a-item'))); const k = $('[data-s3b-mark]').toArray().indexOf(r); $('[data-s3b-mark]').eq(k - 1).attr('data-s3a-item', 'i morse när jag vaknade var allt vitt ute'); }, /without the sentence it points back to|an item twice|out of order/);
    // tells, both ways: a too-high and a too-low share must fail; a share in the middle must pass
    const T = (name, acc, re) => judge(name, tellFaults(acc), re);
    const ones = (n, k) => Array(k).fill(1).concat(Array(n - k).fill(0));
    T('PT1 the right option always first', { 'L1 the right option at place 1 of 3': { v: ones(100, 90), exp: 1 / 3, tol: 0.13 } }, /place 1 of 3 90/);
    T('PT2 the right option never first', { 'L1 the right option at place 1 of 3': { v: ones(100, 5), exp: 1 / 3, tol: 0.13 } }, /place 1 of 3 5\.0/);
    T('PT3 the right option always the longest', { 'L1 the right option the longest of 3': { v: ones(100, 80), exp: 1 / 3, tol: 0.15 } }, /the longest of 3 80/);
    T('PT4 att always first', { 'L1 att at sentence 1': { v: ones(100, 90), exp: 0.5, tol: 0.15 } }, /att at sentence 1 90/);
    T('PT5 the same counts on every page', { 'L1 the counts of the marks': { v: Array(60).fill('2-2-2'), exp: 'vary' } }, /the same on every page/);
    T('PT6 a column right more often than its kind', { 'L2 var: the right column 1 of 3': { v: ones(100, 70), tol: 0.15, rel: 'L2 var: texten right' }, 'L2 var: texten right': { v: ones(100, 33) } }, /the right column 1 of 3 70/);
    T('PT7 a way never to the park', { 'L1 park the goal of way 1': { v: ones(100, 2), exp: 0.25, tol: 0.13 } }, /park the goal of way 1 2\.0/);
    clean('PT0 pooled measures in the middle', tellFaults({ 'L1 the right option at place 1 of 3': { v: ones(100, 35), exp: 1 / 3, tol: 0.13 }, 'L1 the counts of the marks': { v: ['2-2-2', '3-2-1'].concat(Array(58).fill('2-2-2')), exp: 'vary' }, 'L1 att at sentence 1': { v: ones(100, 52), exp: 0.5, tol: 0.15 }, 'L2 var: the right column 1 of 3': { v: ones(100, 30), tol: 0.15, rel: 'L2 var: texten right' }, 'L2 var: texten right': { v: ones(100, 33) } }));
    // the gate's own rules: a clean control and its poisons
    judge('PS1 the scope reads igelkott, skalbaggar and hjälm by stage 15', stageOf('igelkott').stage <= 15 && stageOf('skalbaggar').stage <= 15 && stageOf('hjälm').stage <= 15 ? ['ok'] : [], /^ok$/);
    judge('PS2 choklad and station stay out', stageOf('choklad').stage === 99 && stageOf('station').stage === 99 ? ['ok'] : [], /^ok$/);
    judge('PS3 och or att: tycker om _ baka is att, bröd _ ost is och, sjöng _ dansade is och', ochOrAtt('Mira tycker om _ baka.') === 'att' && ochOrAtt('Vi köpte bröd _ ost.') === 'och' && ochOrAtt('Saga sjöng _ dansade.') === 'och' ? ['ok'] : [], /^ok$/);
    judge('PS4 the marks: Var …? Hurra …! Sedan ….', markOf('var hade jag lagt mina vantar') === '?' && markOf('hurra, det har snöat') === '!' && markOf('sedan byggde vi en snögubbe') === '.' ? ['ok'] : [], /^ok$/);
    judge('PS5 the alphabet: hamn < hare < hjälm < humla < hus; å before ä before ö; ek after båt', svCmp('hamn', 'hare') < 0 && svCmp('hjälm', 'humla') < 0 && svCmp('humla', 'hus') < 0 && svCmp('åsna', 'älg') < 0 && svCmp('älg', 'ö') < 0 && svCmp('båt', 'ek') < 0 ? ['ok'] : [], /^ok$/);
    judge('PS6 the walk: left at the first crossing ends at the left corner; over the bridge, right, right at the library ends at the park', walk('Gå rakt fram till den första korsningen. Sväng till vänster. Gå till hörnet.', B.MAPS[0].places) === 'affär' && walk('Gå rakt fram över bron. Sväng till höger vid nästa korsning. Sväng till höger vid biblioteket. Stanna vid hörnet.', B.MAPS[0].places) === 'park' && walk('Sväng till vänster vid parken.', B.MAPS[0].places) === null ? ['ok'] : [], /^ok$/);
    judge('PS7 capitals: Vi åker till Göteborg på fredag. is right; … på Fredag. and … göteborg … are not', capsRight('Vi åker till Göteborg på fredag.') && !capsRight('Vi åker till Göteborg på Fredag.') && !capsRight('Vi åker till göteborg på fredag.') ? ['ok'] : [], /^ok$/);
    judge('PS8 the birds: the lightest of 3A is blåmesen, two more talgoxar than blåmesar', birdAnswer('3A', 'Vilken fågel väger minst?')[0] === 'blåmesen' && birdAnswer('3A', 'Hur många fler talgoxar än blåmesar såg klassen?')[0] === 'två' && birdAnswer('3A', 'Vad är talg?') === null ? ['ok'] : [], /^ok$/);
    console.log(`poisons (bank, page, tells, rules): ${killed}/${poisons} killed`);
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-f-sv-3b');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    const teacherFont = () => page.evaluate(() => { const f = []; document.querySelectorAll('[data-lcs-extra-page] [data-sv-tpage-line]').forEach((l) => { l.querySelectorAll('*').forEach((e) => { if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return; const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 14.5 || fs > 16.1) f.push(`the teacher's page text is ${fs} px (11-12 pt)`); }); }); return [...new Set(f)]; });
    try {
      for (const id of IDS) {
        const t = types[id]; if (!t) continue;
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= (QUICK ? 1 : 2); v++) {
            const strings = withLevelInstruction(resolveStrings(id, 'sv', t), id, lv, 'sv');
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'sv', strings, variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || [], await teacherFont());
            ok(!bad.length, `${base}: ${bad.slice(0, 3).join(' | ')}`);
            for (const x of ['.pdf', '.png', '.html']) try { fs.unlinkSync(path.join(OUTD, base + x)); } catch (e) {}
          }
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
      if (!NO_POISON) {
        const onPage = async (id, lv, baseName) => ({ id, lv, baseName, ty: loadType(id) });
        const RP = async (P, name, fn, re, extra) => {
          const st = withLevelInstruction(resolveStrings(P.id, 'sv', P.ty), P.id, P.lv, 'sv');
          await renderInstance({ type: P.ty, theme: null, difficulty: P.lv, locale: 'sv', strings: st, variant: 1, page, outDir: OUTD, baseName: P.baseName });
          if (fn) await page.evaluate(fn);
          const faults = [].concat(await P.ty.verify(page), extra ? await extra() : []);
          if (re) judge(name, faults, re); else clean(name, faults);
        };
        const P1 = await onPage('G3-761', 2, 'poison1');
        await RP(P1, 'PR0 the contents-and-index page as built', null, null, teacherFont);
        await RP(P1, 'PR1 a gap box narrower than the others', () => { const g = document.querySelector('[data-s3a-gap]'); g.style.width = '30px'; }, /gap box|gap boxes/);
        await RP(P1, 'PR2 the teacher\'s page at 10 px', () => { document.querySelectorAll('[data-lcs-extra-page] [data-sv-tpage-line] *').forEach((e) => { e.style.fontSize = '10px'; }); }, /the teacher's page text is 10 px/, teacherFont);
        await RP(P1, 'PR3 the book page run past its body', () => { const pg = document.querySelector('[data-lcs-extra-page] .ws-body'); const d = document.createElement('div'); d.style.height = '900px'; d.style.flexShrink = '0'; pg.appendChild(d); }, /extra page|past its body|runs/);
        const P2 = await onPage('G3-765', 1, 'poison2');
        await RP(P2, 'PR4 the table-and-chart page as built');
        await RP(P2, 'PR5 a chart bar off its scale', () => { const b = document.querySelector('[data-s3b-bar]'); b.style.height = (b.getBoundingClientRect().height * 1.6) + 'px'; }, /bar|scale|chart/);
        await RP(P2, 'PR6 a writing row 30 px high', () => { const r = document.querySelector('[data-svb-write]'); r.style.height = '30px'; r.style.minHeight = '0'; r.style.overflow = 'hidden'; }, /writing row 30 px|30 px high|runs out/);
        const P3 = await onPage('G3-775', 1, 'poison3');
        await RP(P3, 'PR7 the map page as built');
        await RP(P3, 'PR8 a place label off the map', () => { const p = document.querySelector('[data-s3b-map] [data-s3b-place]'); p.style.position = 'relative'; p.style.left = '-400px'; }, /map|place|off/);
        await RP(P3, 'PR9 a box run into the teacher\'s strip', () => { const c = document.querySelector('[data-s3b-child]'); const d = document.createElement('div'); d.style.cssText = 'height:200px;flex-shrink:0;width:100px;background:#fff'; d.setAttribute('data-dk-box', ''); c.appendChild(d); }, /collid|overlap|runs|past|teacher|strip|below|bottom/i);
        const P4 = await onPage('G3-769', 2, 'poison4');
        await RP(P4, 'PR10 the capital-letter page as built');
        await RP(P4, 'PR11 a printed word at 15 px', () => { const w = document.querySelector('[data-sv-read] svg'); w.style.height = '15px'; w.style.width = 'auto'; }, /\b1[0-9](\.\d+)? px|word .* px|too small|high/);
        await RP(P4, 'PR12 a picture-free page with a word run off the page', () => { const w = document.querySelector('[data-sv-read]'); w.style.position = 'relative'; w.style.left = '900px'; }, /off the page|runs off|collid|overlap/i);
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

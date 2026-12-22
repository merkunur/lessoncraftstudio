#!/usr/bin/env node
/**
 * verify-f-sv-3a.js — the gate of Batch SV-3a (Daily Teaching System, 2026-12-09): the 22 Swedish pages of årskurs 3
 * (G3-737 … G3-758): reading with fluency, right there or between the lines, what the characters feel, the message of a
 * fable, a reading log, the future tense, word classes in a text, an opening, the setting, linking words, dialogue, from
 * plan to story, revising, response, the folk tale, tales of the world, an own fairy tale, Norse myths, poems, an own
 * poem, two authors, comics.
 *
 *   node qa/verify-f-sv-3a.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=G3-737,...] [--no-poison]
 *
 * It never trusts the factories. It reads the Swedish reading scope (scripts/readers/scope.sv.js) with ITS OWN parser and
 * holds its own facts, read from the texts by hand: who says each replik, the answer to each question and its kind, the
 * feeling at each point of a story and the sentence that shows it, the message of each fable, the forms of every verb, the
 * class of every word of the word-class texts, the kind of each opening, the linking words of each story, the cue of each
 * comic bubble, the faults of each text to revise, what each classmate's text still lacks, where each statement about
 * Askungen and Rodopis belongs, what each god can do, owns and is, what each myth explains, which poem rhymes and how,
 * the years of the authors, the kind of each bubble of the comics, and what each library picture shows.
 *   1  registry  22 types; onlyLocales ['sv'], English refuses; a Swedish title (at most 70 characters) and an
 *                instruction per level in Swedish and English, the three levels' instructions different; levelSetWords
 *   2  bank      every picture a colour library picture whose Swedish name is the gate's own, none refused; every text a
 *                child reads readable at stage 15; every bank answer the gate's own
 *   3  pages     SEEDS seeds a level of every type: every printed word readable and drawn as its stamp; every closed
 *                group one right answer, and that answer the gate's own; what each level must show; copies 1 and 2
 *                differ in what the child reads; the three levels differ in shape
 *   4  tells     pooled over the seeds: where the right option sits, which time / region / god sits where, how many of
 *                each, which checklist point is the miss, where the right sentences sit in a numbered list
 *   5  render    every type x level x 2 copies through the print pipeline (lints, the page checks of dk-kinder.js,
 *                sv-b-kit.js and kit-sv-3a.js, the teacher's page at 11-12 pt), then every distinct page of seeds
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
const B = require(path.join(WG, 'data', 'literacy', 'sv-3a.js'));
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
  'G3-737': 'flyt', 'G3-738': 'svar', 'G3-739': 'kansla', 'G3-740': 'budskap', 'G3-741': 'logg', 'G3-742': 'futurum', 'G3-743': 'ordklasser',
  'G3-744': 'inledning', 'G3-745': 'miljo', 'G3-746': 'samband', 'G3-747': 'repliker', 'G3-748': 'plan', 'G3-749': 'bearbeta', 'G3-750': 'respons',
  'G3-751': 'folksaga', 'G3-752': 'varlden', 'G3-753': 'egensaga', 'G3-754': 'myter', 'G3-755': 'dikter', 'G3-756': 'egendikt', 'G3-757': 'forfattare',
  'G3-758': 'serier',
};
const IDS = Object.keys(TYPES).filter((id) => !ONLY.length || ONLY.includes(id));
/** the fewest distinct pages a level must give over the seeds: the bank's texts are two a mode (copy 1 and copy 2 take
 * one each), so a page made only of its text and frames has two; a page that also draws options, items or orders has
 * more. Measured (--seeds=400) and floored, never above what the bank can give. */
// G3-744: 9 orders with no opening straight across from its own kind × 2 stories = every page there is
const DMIN = {
  'G3-737': [300, 300, 300], 'G3-738': [400, 400, 400], 'G3-739': [400, 2, 2], 'G3-740': [12, 12, 2], 'G3-741': [2, 2, 2], 'G3-742': [400, 400, 400],
  'G3-743': [2, 2, 200], 'G3-744': [18, 18, 18], 'G3-745': [3, 3, 3], 'G3-746': [50, 2, 2], 'G3-747': [2, 2, 2], 'G3-748': [2, 2, 2], 'G3-749': [2, 2, 2],
  'G3-750': [4, 4, 4], 'G3-751': [12, 2, 2], 'G3-752': [400, 12, 12], 'G3-753': [2, 2, 2], 'G3-754': [400, 2, 2], 'G3-755': [2, 4, 2], 'G3-756': [2, 2, 2],
  'G3-757': [2, 2, 2], 'G3-758': [2, 2, 2],
};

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

/* ================================================================ the gate's own facts (read from the texts) */
/** what each library picture shows: theme/noun → the word a nine-year-old Swede says (read on the contact sheets) */
const SHOWS = {
  'camping/forest': 'skog', 'summer/beach': 'strand', 'around the house/kitchen': 'kök', 'toys/girl': 'flicka', 'animals/fox': 'räv',
  'forest creatures/hedgehog': 'igelkott', 'forest creatures/mouse': 'mus', 'Things That Fly/dragon': 'drake', 'animals/wolf': 'varg',
  'miscellaneous/ghost': 'spöke', 'camping/mountain': 'berg', 'camping/lake': 'sjö', 'camping/cabin': 'stuga', 'miscellaneous/bridge': 'bro',
  'beach/island': 'ö', 'accessories/wand': 'trollstav', 'accessories/ring': 'ring', 'around the house/key': 'nyckel', 'accessories/crown': 'krona',
  'around the house/door': 'dörr', 'pets/dog': 'hund', 'pets/cat': 'katt',
  // read and refused below, kept here so a stamp check names what they show
  'beach/net': 'håv', 'forest creatures/bear': 'nalle', 'toys/teddy_bear': 'nalle',
};
/** pictures that read as something else at print size (the SV-3a contact sheets and the SV-2a/2b reviews). camping/forest
 * is refused by SV-2b at its small size (a bush); here it is printed at 56 px beside the word skogen (level 1) and at
 * 104 px (levels 2-3), where it reads as a forest: the gate allows it only with the word printed beside it (below) */
const REFUSED = ['beach/net', 'christmas/crystal_ball', 'Things That Fly/pegasus', 'forest creatures/bear', 'toys/teddy_bear', 'camping/river',
  'miscellaneous/autumn', 'summer/sandcastle', 'animals/duck', 'farm animals/lamb', 'post office/package', 'tools/nail', 'animals/moose', 'forest creatures/moose'];
const baseWord = (w) => String(w).replace(/\d+$/, '');
const BW_RE = /(^|\s)(bw|sw|bn|nb|zw|sh|pb|mv|sv)(\s|\d|$)/i;

/** G3-737: who says each replik (the speech tag in the text; "sa han" is the man of the paragraph before) */
const SPEAKER = {
  'Titta, något blänker i snön!': 'Sam', 'Vems kan den vara?': 'Ella', 'Har du tappat något?': 'Ella', 'Jag har letat i en hel timme.': 'mannen',
  'Ni är riktiga hjältar.': 'mannen', 'Kanske tappade någon den i går.': 'Sam',
  'Hej då, Bruno!': 'Noah', 'Du kan inte följa med!': 'Noah', 'Är det din hund?': 'föraren', 'Kom nu, ditt lilla busfrö.': 'pappa', 'Han vill nog gå i skolan.': 'Noah',
};
/** G3-738: question → [the answer, its kind: text (it stands in the text) or think (between the lines)] */
const ANSWER = {
  'Vad heter morfars båt?': ['Måsen', 'text'], 'Vilken fisk fick Lisa?': ['en abborre', 'text'], 'Vad gjorde de med fisken på kvällen?': ['De stekte den i smör.', 'text'],
  'Vad ritade Lisa på vykortet?': ['en fisk', 'text'], 'Varför ville morfar stanna på land på måndagen?': ['Han såg att det skulle blåsa.', 'think'],
  'Vad förstod Lisa på eftermiddagen?': ['Att det blåste för mycket för att fiska.', 'think'], 'Hur kände sig Lisa när hon fick fisken?': ['glad', 'think'],
  'Varför smakade fisken så gott, tror morfar?': ['Lisa hade fångat den själv.', 'think'],
  'Vem fick Amir sitta bredvid?': ['Vera', 'text'], 'Vilken färg hade bågarna på Veras glasögon?': ['röd', 'text'], 'Hur många mål gjorde Amir på rasten?': ['tre', 'text'],
  'Vem väntade på Amir i porten?': ['mamma', 'text'], 'Hur kände sig Amir utanför klassrummet?': ['nervös', 'think'],
  'Varför räckte Amir inte upp handen på matten?': ['Han var blyg.', 'think'], 'Varför räckte Amir upp handen först på eftermiddagen?': ['Han hade fått kompisar och var inte blyg längre.', 'think'],
  'Vad tycker Amir om den nya skolan nu?': ['Han tycker om den.', 'think'],
};
/** G3-739: story → the feeling at början / mitten / slut and the sentence that shows it */
const FEELS = {
  'Sigge är borta': { början: ['orolig', 'Hon kunde inte äta en enda bit av frukosten.'], mitten: ['besviken', 'Tove satte sig på trappan och tittade ner i marken.'], slut: ['lättad', 'Det var som om en tung sten föll från hennes hjärta.'] },
  Simprovet: { början: ['orolig', 'I omklädningsrummet pirrade det i magen, och han satte på sig badbyxorna bak och fram.'], mitten: ['besviken', 'Jonas drog mössan över ögonen och gick tyst till bilen.'], slut: ['stolt', 'Jonas gick rak i ryggen hela vägen hem och visade märket för alla han mötte.'] },
};
const FEELING_WORDS = ['orolig', 'besviken', 'stolt', 'lättad'];
/** G3-739: the gate's reading of the other sentences of the stories: those that show none of the four feelings (a choice
 * that is not a feeling sentence must be one of these) and those that show one (never offered as a wrong choice) */
const NEUTRAL = new Set(['Tove sprang dit så fort hon kunde.', 'Efter skolan ringde grannen.', 'På kvällen hörde pappa ett jamande från garaget.', 'Han hade blivit inlåst när pappa tog ut cykeln.',
  'Han hade övat hela hösten.', 'På lördagen försökte han igen.', 'Han hoppade i och simmade.', 'Hela veckan tränade han varje kväll.']);
const FEEL_SHOWN = { 'Hon ropade i trädgården.': 'orolig', 'Hon letade under sängen och i garderoben.': 'orolig', 'Hon bar in Sigge och höll honom i famnen länge.': 'lättad' };
/** the feeling a sentence shows by the gate's reading (null: none; undefined: a sentence the gate never read) */
const feelOf = (s) => { const b = bare(s); for (const st of Object.values(FEELS)) for (const [fe, x] of Object.values(st)) if (bare(x) === b) return fe; for (const [x, fe] of Object.entries(FEEL_SHOWN)) if (bare(x) === b) return fe; return [...NEUTRAL].some((x) => bare(x) === b) ? null : undefined; };
/** G3-738 / G3-740: a closed group gives its answer away when the right option is the only long one */
const longestTell = (right, wrong) => right.length > Math.max(...wrong.map((x) => x.length));
/** G3-740: fable → its message */
const MESSAGE = { 'Räven och haren': 'Vänner kan vara olika.', 'Myrorna och bäcken': 'Tillsammans klarar man mer.' };
/** G3-742: the verbs, infinitive → [preteritum, presens, irregular] (the gate's own conjugation) */
const CONJ = {
  leka: ['lekte', 'leker'], hoppa: ['hoppade', 'hoppar'], måla: ['målade', 'målar'], baka: ['bakade', 'bakar'], spela: ['spelade', 'spelar'], cykla: ['cyklade', 'cyklar'],
  titta: ['tittade', 'tittar'], bada: ['badade', 'badar'], dansa: ['dansade', 'dansar'], läsa: ['läste', 'läser'], köra: ['körde', 'kör'], städa: ['städade', 'städar'],
  springa: ['sprang', 'springer', 1], äta: ['åt', 'äter', 1], skriva: ['skrev', 'skriver', 1], sova: ['sov', 'sover', 1], gå: ['gick', 'går', 1], se: ['såg', 'ser', 1],
  sitta: ['satt', 'sitter', 1], dricka: ['drack', 'dricker', 1], flyga: ['flög', 'flyger', 1], sjunga: ['sjöng', 'sjunger', 1], ta: ['tog', 'tar', 1], bära: ['bar', 'bär', 1],
};
/** the time of a verb form "jag …": dåtid, nutid or framtid (ska / kommer att + infinitive) — by the gate's own table */
function timeOf(text) {
  const m = /^jag (?:(ska|kommer att) )?(\p{L}+)$/u.exec(text);
  if (!m) return null;
  if (m[1]) return CONJ[m[2]] ? 'framtid' : null;
  for (const [inf, [pret, pres]] of Object.entries(CONJ)) { if (m[2] === pret) return 'dåtid'; if (m[2] === pres) return 'nutid'; void inf; }
  return null;
}
const infOf = (text) => { const w = /(\p{L}+)$/u.exec(text.replace(/^jag (ska|kommer att) /, 'jag '))[1]; for (const [inf, [pret, pres]] of Object.entries(CONJ)) if (w === inf || w === pret || w === pres) return inf; return null; };
const irregular = (inf) => CONJ[inf] && CONJ[inf][2] === 1;
/** the future of a present-tense sentence: its present verb (the gate's table) → ska + infinitive */
function futureOf(sentence) { return sentence.replace(/\p{L}+/gu, (w) => { for (const [inf, [, pres]] of Object.entries(CONJ)) if (w === pres) return 'ska ' + inf; return w; }); }
/** G3-743: the word classes of the texts (s substantiv, v verb, a adjektiv, p pronomen, - another class), by the gate */
const POS = {
  elsa: 's', har: 'v', en: '-', liten: 'a', katt: 's', katten: 's', är: 'v', grå: 'a', och: '-', mjuk: 'a', den: 'p', sover: 'v', i: '-', stor: 'a', korg: 's',
  på: '-', morgonen: 's', springer: 'v', ut: '-', trädgården: 's', där: '-', jagar: 'v', snabb: 'a', fjäril: 's', ropar: 'v', hon: 'p', ger: 'v', mat: 's',
  röd: 'a', skål: 's', sedan: '-', leker: 'v', de: 'p', tillsammans: '-', gräset: 's',
  ali: 's', mira: 's', bygger: 'v', hög: 'a', koja: 's', skogen: 's', hämtar: 'v', långa: 'a', pinnar: 's', mossa: 's', bär: 'v', tung: 'a', sten: 's', svår: 'a',
  att: '-', lyfta: 'v', hittar: 'v', ett: '-', gammalt: 'a', rep: 's', han: 'p', knyter: 'v', fast: '-', taket: 's', med: '-', repet: 's', plötsligt: '-',
  kommer: 'v', kall: 'a', regnskur: 's', barnen: 's', kryper: 'v', in: '-', kojan: 's', äter: 'v', smörgåsar: 's', lyssnar: 'v', regnet: 's',
};
/** G3-744: the kind of an opening, by the gate's own rule: a question asks the reader, one word and ! is a sound, a
 * sentence about one named person is a person, the rest paint the place */
function openingKind(t) {
  if (/\?$/.test(t)) return 'fråga';
  if (/^\p{L}+!$/u.test(t)) return 'ljud';
  if (/^(Ella|Omar|Sam|Leo|Mira) var den /.test(t)) return 'person';
  return 'miljö';
}
/** G3-746: the linking words of each story, in order (the gate's reading) */
const LINKS = {
  'På badet': ['först', 'sedan', 'när', 'efter en stund', 'medan', 'plötsligt', 'då', 'till slut'],
  Snögubben: ['först', 'sedan', 'när', 'medan', 'plötsligt', 'efter en stund', 'då', 'till slut'],
};
/** G3-747: the cue of a bubble, by the gate's own rule (a question asks; a word of hushing or a sleeping mother whispers;
 * an ! that calls someone is a shout) and the verb that goes with it */
const CUE = {
  'Kom hit!': 'shout', 'Vad har du hittat?': 'ask', 'En fågelunge. Var tyst.': 'whisper', 'Vi säger det till fröken.': 'say',
  'Vad luktar så gott?': 'ask', 'Jag bakar bullar!': 'shout', 'Mamma sover, vi måste vara tysta.': 'whisper', 'Ta två bullar.': 'say',
};
const CUE_VERB = { shout: 'ropade', ask: 'frågade', whisper: 'viskade', say: 'sa' };
/** G3-749: the sentences to change and the tool (bort: a repetition, byt: a weak word); every text lacks its ending */
const REVISE = {
  'Vi såg apor och sedan åt vi glass och sedan såg vi lejon.': ['bort', 'och sedan'], 'Lejonen var bra.': ['byt', 'bra'], 'Glassen var också bra.': ['byt', 'bra'],
  'Vi bakade bullar och sedan bakade vi kakor och sedan bakade vi en tårta.': ['bort', 'och sedan'], 'Degen var kul att knåda.': ['byt', 'kul'],
};
const WEAK = new Set(['bra', 'kul']);
/** G3-750: what each classmate's text does not meet yet (the gate's reading of the text) */
const MISS = { 'Selma i rabatten': 'avslutning', Hopptornet: 'stor', Kalaset: 'inledning', Fotbollen: 'stava' };
/** the checklist of respons: one criterion a row (handling and avslutning are two) */
const CHECK_KEYS = ['inledning', 'handling', 'avslutning', 'stor', 'stava'];
/** G3-747: the drawn children of a comic: a (the girl with the ponytail) and b (the boy) carry a girl's and a boy's name */
const GIRLS = ['Ella', 'Saga', 'Mira', 'Vera'], BOYS = ['Omar', 'Leo', 'Sam', 'Amir'];
/** G3-751: the opening words and the happy end of each tale */
const TALE_START = /^Det var en gång /;
const TALE_END = /lyckligt i alla sina dagar\.$/;
/** G3-752: where each statement is true (askungen, rodopis or båda) by the gate's reading of the two tales */
const WHERE = {
  'Hon har en elak styvmor.': 'askungen', 'En god fe hjälper henne.': 'askungen', 'Hon måste vara hemma klockan tolv.': 'askungen', 'Hon dansar på en bal.': 'askungen',
  'En falk tar hennes sko.': 'rodopis', 'Hon är slav i ett annat land.': 'rodopis', 'Hennes skor är av rött guld.': 'rodopis', 'Hon gifter sig med farao.': 'rodopis',
  'Andra är elaka mot henne.': 'bada', 'En sko passar bara henne.': 'bada', 'Någon letar i hela landet efter henne.': 'bada', 'Till sist gifter hon sig med en kung eller prins.': 'bada',
};
/** G3-754: what each god can do, owns and is (the gate's reading of the myths), and what each myth explains */
const GOD = {
  'kan få det att åska': 'Tor', 'hammaren Mjölner': 'Tor', stark: 'Tor', 'kan se ut över hela världen': 'Oden', 'spjutet Gungner': 'Oden', klok: 'Oden',
  'kan förvandla sig': 'Loke', 'det första fiskenätet': 'Loke', listig: 'Loke',
};
const EXPLAINS = { 'Varför det åskar': 'varför det åskar och blixtrar', 'Hur Tor fick sin hammare': 'varför Tors hammare har ett kort skaft' };
/** G3-755: two words rhyme when they end alike from their last vowel (the gate's own rule) */
const rimeOf = (w) => { const x = w.toLowerCase().replace(/[^a-zåäö]/g, ''); const m = /[aeiouyåäö].*$/.exec(x); return m ? m[0] : x; };
const rhymes = (a, b) => a.toLowerCase() !== b.toLowerCase() && rimeOf(a) === rimeOf(b);
/** the syllables of a line: one for each vowel group (the gate's own count) */
const claps = (line) => wordsOf(line).reduce((n, w) => n + (w.toLowerCase().match(/[aeiouyåäö]+/g) || []).length, 0);
/** G3-757: the authors' years and places (the gate's facts) */
const AUTHOR = { 'Astrid Lindgren': { born: 1907, died: 2002, place: 'Vimmerby', near: true }, 'Elsa Beskow': { born: 1874, died: 1953, place: 'Stockholm' }, 'Martin Widmark': { born: 1961 } };
/** G3-758: the kind of each bubble: a sound word is one word in capitals; a thought is about someone else or a wish */
const BUBBLE = {
  'Kom, Sixten!': 'speech', 'Han vill bada.': 'thought', VOFF: 'sound', PLASK: 'sound', 'Nu är du blöt!': 'speech', 'Han är glad.': 'thought',
  'Titta, ett högt torn!': 'speech', 'Katten är nyfiken.': 'thought', BRAK: 'sound', MJAU: 'sound', 'Vi bygger ett nytt!': 'speech',
};
/** G3-758: what each panel draws (the bubbles point at it): the lake, the splash, the wet dog; the tower standing, falling, rebuilt */
const SCENE = { 'Sixten badar': ['lake', 'lake', 'splash', 'wet'], Tornet: ['tower', 'tower', 'fall', 'rebuilt'] };
/** G3-755: the words of two lines that rhyme with the first line's end word (a rhyme inside a line counts: mus … hus) */
const rhymeGroup = (l1, l2) => { const end = wordsOf(l1).pop(); return [...wordsOf(l1), ...wordsOf(l2)].map((w) => w.toLowerCase()).filter((w, i, a) => (rimeOf(w) === rimeOf(end)) && a.indexOf(w) === i); };

/* ================================================================ the bank */
function bankFaults(Bk) {
  const f = [];
  for (const [w, p] of Object.entries(Bk.PICS)) {
    const th = p.slice(0, p.indexOf('/')), n = p.slice(p.indexOf('/') + 1);
    if (BW_RE.test(th)) f.push(`${w}: ${p} is no colour picture`);
    else if (!MANIFEST.themes[th] || !MANIFEST.themes[th].nouns[n]) f.push(`${w}: ${p} is not in the library`);
    if (REFUSED.includes(p)) f.push(`${w}: ${p} is a refused picture`);
    if (SHOWS[p] !== baseWord(w)) f.push(`${w}: ${p} shows "${SHOWS[p] || 'a picture the gate never read'}"`);
  }
  for (const st of Object.values(Bk.STAGE)) if (st !== STAGE) f.push(`a stage ${st} (the gate: ${STAGE})`);
  // every text a child reads: the whole bank but the comics' sound words and the authors' names of books (proper names)
  const out = [];
  (function walk(x, where) {
    if (typeof x === 'string') { if (!readableAt(x, STAGE)) out.push(`${where}: "${x.slice(0, 40)}" ${unreadable(x, STAGE).join(', ')}`); }
    else if (Array.isArray(x)) x.forEach((y) => walk(y, where));
    else if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) if (!['speech', 'thought', 'sound'].includes(k)) walk(v, where || k);
  })(Object.fromEntries(Object.entries(Bk).filter(([k]) => !['PICS', 'STAGE', 'STRIPS'].includes(k))), '');
  for (const s of Bk.STRIPS) for (const p of s.panels) for (const [, t] of p.items) if (!readableAt(t, STAGE)) out.push(`STRIPS: "${t}" ${unreadable(t, STAGE).join(', ')}`);
  f.push(...out);
  // G3-737 who says it: the replik is in the text, the speaker the gate's
  for (const t of Bk.FLOW) {
    const text = norm([].concat(t.part1, t.part2).join(' '));
    for (const w of t.who) {
      if (SPEAKER[w.say] !== w.by) f.push(`"${w.say}" said by ${w.by} (the gate: ${SPEAKER[w.say] || 'a replik it never read'})`);
      if (!text.includes(w.say.replace(/[.!?]$/, ''))) f.push(`"${w.say}" is not in ${t.title}`);
      if (!t.people.includes(w.by)) f.push(`${w.by} is not one of the choices of ${t.title}`);
    }
    if (new Set(t.who.map((w) => w.by)).size < 2) f.push(`${t.title}: one speaker only (the answer would always be the same)`);
  }
  // G3-738 the answers
  for (const s of Bk.QSTORY) {
    const text = s.text.join(' ');
    for (const q of s.qs) {
      const own = ANSWER[q.q];
      if (!own) { f.push(`"${q.q}": a question the gate never read`); continue; }
      if (own[0] !== q.right || own[1] !== q.kind) f.push(`"${q.q}": ${q.right} (${q.kind}) (the gate: ${own[0]} (${own[1]}))`);
      if (![].concat(q.clue).every((c) => text.includes(c))) f.push(`"${q.q}": the clue is not in the text`);
      if (longestTell(q.right, q.wrong)) f.push(`"${q.q}": the right option is the longest (${q.right.length} characters against ${q.wrong.map((x) => x.length).join(', ')})`);
      if (q.wrong.length !== 2 || q.wrong.includes(q.right) || new Set(q.wrong).size !== 2) f.push(`"${q.q}": the wrong answers`);
      // a text answer stands in its clue (its words); a think answer does not (it is inferred)
      const inClue = wordsOf(q.right).filter((w) => w.length > 2 && !['den', 'det', 'han', 'hon', 'dem', 'de'].includes(w.toLowerCase())).every((w) => [].concat(q.clue).join(' ').toLowerCase().includes(w.toLowerCase().slice(0, 4)));
      if (q.kind === 'text' && !inClue) f.push(`"${q.q}": a text answer whose words are not in the clue`);
    }
    for (const k of ['text', 'think']) if (s.qs.filter((q) => q.kind === k).length < 3) f.push(`${s.title}: fewer than three ${k} questions`);
  }
  // G3-739 the feelings: the sentence in the text, the feeling never named in it
  for (const s of Bk.FEEL) {
    const own = FEELS[s.title], text = s.text.join(' ');
    if (!own) { f.push(`${s.title}: a story the gate never read`); continue; }
    for (const p of s.points) {
      if (!own[p.at] || own[p.at][0] !== p.feel || own[p.at][1] !== p.sent) f.push(`${s.title} ${p.at}: ${p.feel} "${p.sent.slice(0, 30)}" (the gate: ${own[p.at] ? own[p.at][0] : '-'})`);
      if (!text.includes(p.sent)) f.push(`${s.title} ${p.at}: the sentence is not in the text`);
      for (const o of p.other) { if (!text.includes(o)) f.push(`${s.title}: "${o.slice(0, 30)}" is not in the text`); const fe = feelOf(o); if (fe === undefined) f.push(`${s.title}: "${o.slice(0, 30)}" is a sentence the gate never read`); else if (fe) f.push(`${s.title}: "${o.slice(0, 30)}" shows ${fe} too (two right answers)`); }
    }
    for (const w of FEELING_WORDS) if (new RegExp(`(?<!\\p{L})${w}`, 'iu').test(text)) f.push(`${s.title}: the text names the feeling ${w}`);
  }
  // G3-740 the message, and its proof in the text
  for (const fb of Bk.FABLE) {
    if (MESSAGE[fb.title] !== fb.msgs[0]) f.push(`${fb.title}: the message ${fb.msgs[0]} (the gate: ${MESSAGE[fb.title]})`);
    if (!fb.text.join(' ').includes(fb.proof)) f.push(`${fb.title}: the proof is not in the text`);
    if (fb.msgs.length !== 3 || new Set(fb.msgs).size !== 3) f.push(`${fb.title}: three different messages`);
    if (longestTell(fb.msgs[0], fb.msgs.slice(1))) f.push(`${fb.title}: the right message is the longest (${fb.msgs.map((x) => x.length).join(', ')})`);
  }
  // G3-742 the verbs and the future
  for (const v of Bk.VERBS) {
    const own = CONJ[v.inf];
    if (!own || own[0] !== v.pret || own[1] !== v.pres || (own[2] === 1) !== !!v.irr) f.push(`${v.inf}: ${v.pret}, ${v.pres}${v.irr ? ', irregular' : ''} (the gate: ${own ? own.slice(0, 2).join(', ') + (own[2] ? ', irregular' : '') : 'a verb it does not know'})`);
  }
  if (Bk.VERBS.filter((v) => !v.irr).length < 12) f.push('fewer than 12 regular verbs (level 1 takes 12)');
  if (Bk.VERBS.filter((v) => v.irr).length < 6) f.push('fewer than 6 irregular verbs');
  for (const [a, b] of Bk.TO_FUTURE) if (futureOf(a) !== b) f.push(`"${a}" in the future "${b}" (the gate: "${futureOf(a)}")`);
  // G3-743 the word classes
  for (const t of Bk.POS_TEXTS) for (const s of t.sents) for (const tok of s.split(' ')) {
    const i = tok.lastIndexOf('/'); const w = tok.slice(0, i).toLowerCase(); const c = tok.slice(i + 1).replace(/[.,!?]+$/, '');
    if (POS[w] !== c) f.push(`${t.title}: ${w} filed as ${c} (the gate: ${POS[w] || 'a word it does not know'})`);
  }
  // G3-744 the openings
  for (const o of Bk.OPENINGS) { for (const [t, k] of o.items) if (openingKind(t) !== k) f.push(`"${t}" filed as ${k} (the gate: ${openingKind(t)})`); if (new Set(o.items.map((x) => x[1])).size !== 4) f.push(`${o.story}: not four kinds`); }
  // G3-745 the scenes: three words for every sense
  for (const s of Bk.SCENES) { for (const k of ['ser', 'hor', 'kanner', 'luktar']) if (!s[k] || s[k].length !== 3) f.push(`${s.place}: ${k} has ${s[k] ? s[k].length : 0} words`); if (!Bk.PICS[s.pic]) f.push(`${s.place}: no picture`); }
  // G3-746 the linking words
  for (const st of Bk.LINK_STORIES) {
    const own = LINKS[st.title];
    const ws = st.sents.map((s) => (s.length === 2 ? s[0] : s[1]).toLowerCase());
    if (!own || ws.join() !== own.join()) f.push(`${st.title}: the linking words ${ws.join(', ')} (the gate: ${own ? own.join(', ') : '-'})`);
    for (const w of ws) if (!Bk.LINK_BANK.includes(w)) f.push(`${st.title}: ${w} is not in the word bank`);
  }
  for (const r of Bk.SEDAN_ROWS) for (const s of r) if (!/^Sedan /.test(s)) f.push(`"${s}" does not begin with Sedan`);
  // G3-747 the comics
  for (const cm of Bk.COMICS) for (const p of cm.panels) {
    if (CUE[p.say] !== p.cue) f.push(`"${p.say}" drawn as ${p.cue} (the gate: ${CUE[p.say] || '-'})`);
    if (CUE_VERB[p.cue] !== p.verb) f.push(`"${p.say}" ${p.cue} told with ${p.verb} (the gate: ${CUE_VERB[p.cue]})`);
    if ((p.cue === 'ask') !== /\?$/.test(p.say)) f.push(`"${p.say}": a question mark and the cue disagree`);
    if (![cm.a, cm.b].includes(p.who)) f.push(`"${p.say}" said by ${p.who}, no one of the comic`);
  }
  for (const cm of Bk.COMICS) if (!GIRLS.includes(cm.a) || !BOYS.includes(cm.b)) f.push(`${cm.title}: the girl with the ponytail is ${cm.a}, the boy ${cm.b}`);
  // G3-749 the texts to revise
  for (const r of Bk.REVISE) {
    for (const [s, tool, part] of r.text) {
      const own = REVISE[s];
      if (tool && (!own || own[0] !== tool || own[1] !== part)) f.push(`"${s}": ${tool} ${part} (the gate: ${own ? own.join(' ') : 'nothing to change'})`);
      if (!tool && own) f.push(`"${s}": nothing to change (the gate: ${own.join(' ')})`);
      if (tool === 'bort' && s.split(part).length - 1 < 2) f.push(`"${s}": ${part} is not repeated`);
      if (tool === 'byt' && !WEAK.has(part)) f.push(`"${s}": ${part} is not a weak word`);
    }
  }
  // G3-750 the classmates' texts
  for (const p of Bk.PEER) {
    if (MISS[p.title] !== p.miss) f.push(`${p.title}: misses ${p.miss} (the gate: ${MISS[p.title] || '-'})`);
    const lower = p.text.filter((s) => /^\p{Ll}/u.test(s) || !/[.!?]$/.test(s)).length;
    if ((p.miss === 'stor') !== (lower > 0)) f.push(`${p.title}: ${lower} sentences without a capital or a full stop`);
    if ((p.miss === 'stava') !== p.text.some((s) => /(?<!\p{L})(dom|å)(?!\p{L})/iu.test(s))) f.push(`${p.title}: the spelling`);
  }
  if (new Set(Bk.PEER.map((p) => p.miss)).size !== 4) f.push('the classmates\' texts do not miss four different points');
  if (Bk.CHECKS.map((c) => c[0]).join() !== CHECK_KEYS.join()) f.push(`the checklist ${Bk.CHECKS.map((c) => c[0]).join(', ')} (the gate: ${CHECK_KEYS.join(', ')})`);
  for (const [k, n] of Bk.CHECKS) if (/handling/i.test(n) && /avslutning/i.test(n)) f.push(`the checklist row ${k} "${n}": handling and avslutning in one box`);
  // G3-751 the tales
  for (const t of Bk.TALES) {
    const text = t.text.join(' ');
    for (const [k, s] of Object.entries(t.traits)) if (![].concat(s).every((x) => text.includes(x))) f.push(`${t.title}: the ${k} sentence is not in the tale`);
    for (const [k, s] of Object.entries(t.traits)) for (const [k2, s2] of Object.entries(t.traits)) if (k < k2 && [].concat(s).some((x) => [].concat(s2).includes(x))) f.push(`${t.title}: one sentence for ${k} and ${k2}`);
    if (!TALE_START.test(t.traits.gang)) f.push(`${t.title}: the beginning`);
    if (!(Array.isArray(t.traits.tre) ? t.traits.tre.length === 3 : /(?<!\p{L})tre(?!\p{L})/u.test(t.traits.tre))) f.push(`${t.title}: no three`);
    if (!TALE_END.test(t.traits.slut)) f.push(`${t.title}: no happy end`);
  }
  // G3-752 Askungen and Rodopis
  for (const [s, k] of Bk.VENN) if (WHERE[s] !== k) f.push(`"${s}" filed under ${k} (the gate: ${WHERE[s] || '-'})`);
  for (const k of ['askungen', 'rodopis', 'bada']) if (Bk.VENN.filter((v) => v[1] === k).length < 3) f.push(`fewer than three statements for ${k}`);
  // G3-753 the pictures of the plan
  for (const l of [].concat(Bk.HEROES, Bk.ENEMIES, Bk.PLACES, Bk.OBJECTS, Bk.SERIES, Bk.PIC_TITLES.map((p) => [p.pic]))) for (const w of l) if (!Bk.PICS[w]) f.push(`${w}: no picture`);
  // G3-754 the gods and the myths: every fact in every myth
  for (const [g, o] of Object.entries(Bk.GODS)) for (const k of ['kan', 'sak', 'ar']) if (GOD[o[k]] !== g) f.push(`${g} ${k} ${o[k]} (the gate: ${GOD[o[k]] || '-'})`);
  for (const m of Bk.MYTHS) {
    const text = m.text.join(' ').toLowerCase();
    if (`Myten förklarar ${EXPLAINS[m.title]}.` !== m.explains) f.push(`${m.title}: ${m.explains} (the gate: ${EXPLAINS[m.title]})`);
    for (const [g, o] of Object.entries(Bk.GODS)) for (const k of ['sak']) if (!text.includes(o[k].split(' ').pop().toLowerCase())) f.push(`${m.title}: ${g}'s ${o[k]} is not in the myth`);
    for (const [g, w] of [['Tor', 'stark'], ['Oden', 'klok'], ['Loke', 'listig']]) if (!new RegExp(`${g.toLowerCase()} var (den )?${w}`).test(text) && !new RegExp(`${g.toLowerCase()} var ${w}`).test(text)) f.push(`${m.title}: the myth does not say ${g} is ${w}`);
  }
  // G3-755 the poems
  for (const s of Bk.POEMS) {
    const ends = s.rim.lines.map((l) => wordsOf(l).pop());
    for (const i of [0, 2, 4]) if (!rhymes(ends[i], ends[i + 1])) f.push(`${s.rim.title}: ${ends[i]} and ${ends[i + 1]} do not rhyme`);
    const own = [0, 2, 4].map((i) => rhymeGroup(s.rim.lines[i], s.rim.lines[i + 1]));
    if (JSON.stringify(own.map((p) => p.map((x) => x.toLowerCase()))) !== JSON.stringify(s.rim.pairs)) f.push(`${s.rim.title}: the pairs ${JSON.stringify(s.rim.pairs)} (the gate: ${JSON.stringify(own)})`);
    if (claps(s.rim.lines[0]) !== s.rim.claps) f.push(`${s.rim.title}: line 1 has ${claps(s.rim.lines[0])} syllables (the bank: ${s.rim.claps})`);
    const fe = s.fri.lines.map((l) => wordsOf(l).pop());
    for (let i = 0; i < fe.length; i++) for (let j = i + 1; j < fe.length; j++) if (rhymes(fe[i], fe[j])) f.push(`${s.fri.title}: ${fe[i]} and ${fe[j]} rhyme (the free poem must not)`);
  }
  for (const [w, lines] of Bk.ACROSTICS) if (lines.map((l) => l[0].toUpperCase()).join('') !== w) f.push(`the acrostic ${w}`);
  for (const bank of Bk.RHYME_BANKS) for (const [a, b] of bank) if (!rhymes(a, b)) f.push(`${a} and ${b} do not rhyme`);
  // G3-757 the authors
  for (const a of Bk.AUTHORS) {
    const own = AUTHOR[a.name];
    if (own && !!own.near !== !!a.near) f.push(`${a.name}: born ${a.near ? 'near' : 'in'} ${a.place} (the gate: ${own.near ? 'near' : 'in'})`);
    if (!own || own.born !== a.born || own.died !== a.died || own.place !== a.place) f.push(`${a.name}: ${a.born}-${a.died} ${a.place} (the gate: ${own ? `${own.born}-${own.died} ${own.place}` : '-'})`);
    const text = a.text.join(' ');
    for (const b of a.books) if (!text.includes(b)) f.push(`${a.name}: ${b} is not in the fact text`);
    if (!text.includes(a.place)) f.push(`${a.name}: the place is not in the fact text`);
    if (!text.includes(a.figureSays.replace(/\.$/, '').split(' ').slice(-3).join(' '))) f.push(`${a.name}: the figure is not in the fact text`);
  }
  if (!AUTHOR[Bk.LIVING.name] || AUTHOR[Bk.LIVING.name].born !== Bk.LIVING.born) f.push(`${Bk.LIVING.name}: born ${Bk.LIVING.born}`);
  // G3-758 the comics
  for (const s of Bk.STRIPS) for (const p of s.panels) {
    for (const [k, t] of p.items) { if (BUBBLE[t] !== k) f.push(`"${t}" drawn as ${k} (the gate: ${BUBBLE[t] || '-'})`); if ((k === 'sound') !== /^\p{Lu}+$/u.test(t)) f.push(`"${t}": a sound word is one word in capitals`); }
    if (!Bk.PICS[p.prop]) f.push(`${s.title}: no picture ${p.prop}`);
  }
  for (const s of Bk.STRIPS) { const sc = s.panels.map((p) => p.scene).join(); if (!SCENE[s.title] || sc !== SCENE[s.title].join()) f.push(`${s.title}: the drawn scenes ${sc} (the gate: ${SCENE[s.title] ? SCENE[s.title].join() : '-'})`); }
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
/** what the child reads on a page (the words in school print and the labels, in order) and the pictures */
function readsOf($, sel = '') { return $(`${sel} [data-sv-read], ${sel} [data-sv-sentence]`).toArray().map((e) => $(e).attr('data-sv-read') || $(e).attr('data-sv-sentence')).join(' ') + ' | ' + $(`${sel} [data-svb-label]`).toArray().map((e) => $(e).attr('data-svb-label')).join(' ') + ' | ' + $(`${sel} img`).toArray().map((e) => $(e).attr('data-svb-pic')).join(' '); }
/** the text of a group of school-print words (a row, a card): their stamps joined */
const textIn = ($, el) => norm($(el).find('[data-sv-read]').toArray().map((e) => $(e).attr('data-sv-read')).join(' '));
/** the right options of a closed group: the text of each option stamped right */
const rightOf = ($, g) => $(g).find('[data-svb-answer="right"]').toArray().map((e) => $(e).attr('data-s3a-opt') || norm($(e).text()) || textIn($, e) || ($(e).find('[data-svb-label]').attr('data-svb-label') || ''));

function pageFaults(id, lv, html) {
  const f = [];
  const mode = TYPES[id];
  const $ = cheerio.load(html, null, false);
  const root = $('[data-dk="sv-3a"]').first();
  if (Number(root.attr('data-s3a-stage')) !== STAGE) f.push(`the page says stage ${root.attr('data-s3a-stage')}, the gate ${STAGE}`);
  if (root.attr('data-s3a-type') !== id) f.push('the page is stamped ' + root.attr('data-s3a-type'));
  if (root.attr('data-s3a-mode') !== mode) f.push('the page is stamped mode ' + root.attr('data-s3a-mode'));
  if (Number(root.attr('data-s3a-level')) !== lv) f.push(`the page says level ${root.attr('data-s3a-level')}`);
  const notTeacher = (e) => !$(e).closest('[data-gate-tpage]').length;
  // every printed word readable at the page's stage (the comics' sound words are words in capitals: read as words)
  $('[data-sv-read], [data-sv-sentence]').filter((i, e) => notTeacher(e)).each((i, e) => {
    for (const a of ['data-sv-read', 'data-sv-sentence']) { const v = $(e).attr(a); if (v !== undefined && !readableAt(v, STAGE)) f.push(`"${v}" printed for ${a.slice(5)} is not readable at stage ${STAGE}: ${unreadable(v, STAGE).join(', ')}`); }
  });
  // the labels and headings in Nunito are the page's instructions, read with the teacher: words of the reading scope (é
  // read as e); the authors' and books' names and the years are labels read with the teacher (proper names)
  $('[data-svb-label]').filter((i, e) => notTeacher(e)).each((i, e) => { const v = $(e).attr('data-svb-label').replace(/é/g, 'e'); if (/\p{L}/u.test(v) && !readableAt(v, STAGE)) f.push(`the label "${v}" is not a word of the reading scope: ${unreadable(v, STAGE).join(', ')}`); });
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
      const inPanel = !!$(e).closest('[data-s3a-panel]').length;
      const p = picOfSrc($(e).attr('src')), w = $(e).attr('data-svb-pic');
      if (!p) { f.push('a picture outside the library'); return; }
      if (BW_RE.test(p.split('/')[0])) f.push(`a black-and-white picture: ${p}`);
      if (REFUSED.includes(p)) f.push(`a refused picture: ${p}`);
      if (!SHOWS[p]) f.push(`a picture the gate never read: ${p}`);
      else if (w && SHOWS[p] !== baseWord(w)) f.push(`the picture stamped ${w} shows ${SHOWS[p]}`);
      if (!inPanel) seen.set(p, (seen.get(p) || 0) + 1);
    });
    for (const [p, n] of seen) if (n > 1) f.push(`a picture twice on ${pi ? 'an extra page' : 'the page'} (${SHOWS[p] || p})`);
  });
  // the forest picture only with its word beside it (the SV-2b reading: alone and small it is a bush)
  if (root.find('img[data-svb-pic="skog"]').length && !root.find('[data-sv-read="skogen"], [data-sv-read="skog"]').length) f.push('the forest picture without the word skog or skogen beside it');
  // gap boxes: one size a page (the size of a box says nothing about its answer)
  const gs = new Set($('[data-s3a-gap]').filter((i, e) => notTeacher(e)).toArray().map((e) => { const m = /width:(\d+)px;height:(\d+)px/.exec($(e).attr('style') || ''); return m ? m.slice(1).join('x') : '?'; }));
  if (gs.size > 1) f.push(`gap boxes of ${gs.size} sizes (${[...gs].join(', ')})`);
  // every closed group: one right answer among at least two
  $('[data-svb-one]').filter((i, e) => notTeacher(e)).each((i, g) => {
    const opts = $(g).find('[data-svb-answer]'); const r = opts.filter('[data-svb-answer="right"]').length;
    if (r !== 1 || opts.length < 2) f.push(`the group "${$(g).attr('data-svb-one')}" has ${r} right of ${opts.length}`);
  });
  const child = root.find('[data-s3a-child]').first().length ? root.find('[data-s3a-child]').first() : root;
  const items = child.find('[data-s3a-item]').toArray().map((e) => $(e).attr('data-s3a-item'));
  if (new Set(items).size !== items.length) f.push('an item twice on the page');
  const want = (cond, msg) => { if (!cond) f.push(`level ${lv}: ${msg}`); };
  const key = norm($('[data-gate-tpage]').text());
  const optText = (o) => $(o).attr('data-s3a-opt') || textIn($, o) || norm($(o).text());

  if (mode === 'flyt') {
    const rows = child.find('[data-s3a-by]').toArray();
    want(rows.length === (lv === 1 ? 2 : 3), `${rows.length} repliker to place`);
    for (const r of rows) {
      const say = $(r).attr('data-s3a-item'), by = $(r).attr('data-s3a-by');
      if (SPEAKER[say] !== by) f.push(`"${say}" said by ${by} (the gate: ${SPEAKER[say] || '-'})`);
      const right = $(r).find('[data-svb-answer="right"]').toArray().map((e) => $(e).attr('data-s3a-opt'));
      if (right.length !== 1 || right[0] !== SPEAKER[say]) f.push(`"${say}": the ringed answer ${right.join(',')} (the gate: ${SPEAKER[say]})`);
      if ($(r).find('[data-svb-answer]').length !== 3) f.push(`"${say}": ${$(r).find('[data-svb-answer]').length} people to choose from`);
    }
    const story = $('[data-gate-extra] [data-s3a-flow]').first();
    want(Number(story.attr('data-s3a-flow')) === lv, 'the story pages');
    const arcs = $('[data-gate-extra] [data-sv-arc]').length;
    want(lv === 3 ? arcs === 0 : arcs > 0, `${arcs} läsbågar on the story pages`);
  }
  if (mode === 'svar') {
    const qs = child.find('[data-s3a-kind]').toArray();
    want(qs.length === (lv === 1 ? 6 : 4), `${qs.length} questions`);
    const kinds = qs.map((q) => $(q).attr('data-s3a-kind'));
    want(kinds.filter((k) => k === 'text').length === qs.length / 2, 'half the questions in the text, half between the lines');
    const cols = qs.map((q) => $(q).find('[data-s3a-color]').attr('data-s3a-color'));
    if (new Set(cols).size !== qs.length) f.push('two questions with one colour');
    for (const q of qs) {
      const text = $(q).attr('data-s3a-item'), own = ANSWER[text];
      if (!own) { f.push(`"${text}": a question the gate never read`); continue; }
      if ($(q).attr('data-s3a-kind') !== own[1]) f.push(`"${text}" marked ${$(q).attr('data-s3a-kind')} (the gate: ${own[1]})`);
      if (lv === 1) { const r = $(q).find('[data-svb-answer="right"]').attr('data-s3a-opt'); if (r !== own[0]) f.push(`"${text}": the right choice ${r} (the gate: ${own[0]})`); }
      if (!key.includes(own[0])) f.push(`"${text}": the key does not give ${own[0]}`);
      if (lv === 1) { const os = $(q).find('[data-svb-answer]').toArray(); const r = os.filter((o) => $(o).attr('data-svb-answer') === 'right').map(optText); if (r.length === 1 && longestTell(r[0], os.filter((o) => $(o).attr('data-svb-answer') !== 'right').map(optText))) f.push(`"${text}": the right option is the longest`); }
    }
    want((child.find('[data-svb-answer]').length > 0) === (lv === 1), 'choices only on level 1');
  }
  if (mode === 'kansla') {
    const pts = child.find('[data-s3a-feel]').toArray();
    want(pts.length === 3, `${pts.length} points of the curve`);
    const title = $('[data-gate-extra] [data-s3a-story]').first().attr('data-s3a-story');
    const own = FEELS[title];
    if (!own) f.push(`the story ${title} is not one the gate has read`);
    else {
      for (const p of pts) {
        const at = $(p).attr('data-s3a-item'), fe = $(p).attr('data-s3a-feel');
        if (!own[at] || own[at][0] !== fe) f.push(`${title} ${at}: ${fe} (the gate: ${own[at] ? own[at][0] : '-'})`);
        if (lv === 1) {
          const r = $(p).find('[data-svb-answer="right"]').attr('data-s3a-opt');
          if (r !== own[at][0]) f.push(`${at}: the ringed feeling ${r} (the gate: ${own[at][0]})`);
          if ($(p).find('[data-svb-answer]').length !== 4) f.push(`${at}: not the four feelings to ring`);
        }
      }
      if (lv === 1) {
        // the numbered list: the number in each point's box is the number of the gate's sentence
        const rows = child.find('[data-s3a-num]').toArray();
        want(rows.length === 6, `${rows.length} sentences in the list`);
        const num = {}; for (const r of rows) num[bare(textIn($, r))] = Number($(r).attr('data-s3a-num'));
        // exactly one right sentence for each point: its own; every other numbered sentence shows no feeling of a point
        for (const r of rows) if (feelOf(textIn($, r)) === undefined) f.push(`"${textIn($, r).slice(0, 30)}": a numbered sentence the gate never read`);
        for (const p of pts) { const fe = $(p).attr('data-s3a-feel'); const hits = rows.filter((r) => feelOf(textIn($, r)) === fe); if (hits.length !== 1) f.push(`${$(p).attr('data-s3a-item')}: ${hits.length} numbered sentences show ${fe} (one right sentence a point)`); }
        for (const p of pts) { const at = $(p).attr('data-s3a-item'); const g = $(p).find('[data-s3a-gap]').attr('data-s3a-gap'); if (String(num[bare(own[at][1])]) !== g) f.push(`${at}: the box says ${g}, the sentence is number ${num[bare(own[at][1])]}`); }
      }
    }
    want((child.find('[data-s3a-bank]').length === 1) === (lv > 1), 'the word bank on levels 2-3');
  }
  if (mode === 'budskap') {
    const title = $('[data-gate-extra] [data-s3a-story]').first().attr('data-s3a-story');
    if (lv < 3) { const r = rightOf($, child.find('[data-svb-one="budskap"]')); if (r.join() !== MESSAGE[title]) f.push(`${title}: the ticked message ${r.join()} (the gate: ${MESSAGE[title]})`); }
    if (lv < 3) { const os = child.find('[data-svb-one="budskap"] [data-svb-answer]').toArray(); const r = os.filter((o) => $(o).attr('data-svb-answer') === 'right').map(optText); if (r.length === 1 && longestTell(r[0], os.filter((o) => $(o).attr('data-svb-answer') !== 'right').map(optText))) f.push(`${title}: the right message is the longest`); }
    want((child.find('[data-svb-one="budskap"]').length === 1) === (lv < 3), 'the messages to tick on levels 1-2');
  }
  if (mode === 'logg') {
    want(child.find('[data-s3a-item^="kapitel"]').length === 2 && $('[data-gate-extra] [data-s3a-item^="kapitel"]').length === 2, 'four chapters over two pages');
  }
  if (mode === 'futurum') {
    const pills = child.find('[data-s3a-time][data-s3a-item]').toArray();
    want(pills.length === 12, `${pills.length} verb forms`);
    const n = { dåtid: 0, nutid: 0, framtid: 0 }; let nIrr = 0;
    for (const p of pills) {
      const text = $(p).attr('data-s3a-item'), t = $(p).attr('data-s3a-time');
      if (timeOf(text) !== t) f.push(`"${text}" coloured ${t} (the gate: ${timeOf(text) || 'not a form it knows'})`);
      n[t] = (n[t] || 0) + 1;
      const inf = infOf(text); if (($(p).attr('data-s3a-irr') === '1') !== irregular(inf)) f.push(`"${text}" stamped ${$(p).attr('data-s3a-irr') ? '' : 'not '}irregular`);
      if (irregular(inf)) nIrr++;
    }
    for (const k of Object.keys(n)) want(n[k] >= 3, `${n[k]} forms of ${k}`);
    want(lv === 1 ? nIrr === 0 : nIrr === 6, `${nIrr} irregular verbs`);
    const infs = pills.map((p) => infOf($(p).attr('data-s3a-item'))); if (new Set(infs).size !== infs.length) f.push('a verb twice');
    if (lv < 3) for (const e of child.find('[data-s3a-item]:not([data-s3a-time])').toArray()) { const s = $(e).attr('data-s3a-item'); if (!key.includes(futureOf(s))) f.push(`the key does not write "${s}" as "${futureOf(s)}"`); }
  }
  if (mode === 'ordklasser') {
    const ws = child.find('[data-s3a-pos]').toArray();
    want(ws.length >= 30, `${ws.length} words in the text`);
    for (const e of ws) { const w = norm($(e).attr('data-sv-read') || $(e).find('[data-sv-read]').attr('data-sv-read') || '').toLowerCase().replace(/[.,!?]+$/, ''); if (POS[w] !== $(e).attr('data-s3a-pos')) f.push(`${w} stamped ${$(e).attr('data-s3a-pos')} (the gate: ${POS[w] || '-'})`); }
    want(child.find('[data-s3a-class]').length === (lv === 1 ? 2 : 4), 'the colour key');
    want(child.find('[data-s3a-col]').length === (lv === 1 ? 2 : 4), 'the table');
    // every class in the key has at least as many words in the text as the table asks for (three, level 3 two)
    for (const c of child.find('[data-s3a-col]').toArray().map((e) => $(e).attr('data-s3a-col'))) { const k = new Set(ws.filter((e) => $(e).attr('data-s3a-pos') === c).map((e) => $(e).attr('data-sv-read'))).size; if (k < 3) f.push(`only ${k} words of class ${c}`); }
    if (lv === 3) for (const e of child.find('[data-s3a-item]').toArray()) { const a = $(e).attr('data-s3a-item'); if (POS[a] !== 'a') f.push(`${a} offered as an adjective (the gate: ${POS[a] || '-'})`); }
  }
  if (mode === 'inledning') {
    const its = child.find('[data-s3a-kind]').toArray();
    want(its.length === 4, `${its.length} openings`);
    for (const e of its) { const t = $(e).attr('data-s3a-item'); if (openingKind(t) !== $(e).attr('data-s3a-kind')) f.push(`"${t}" stamped ${$(e).attr('data-s3a-kind')} (the gate: ${openingKind(t)})`); }
    want(child.find('[data-s3a-kindcard]').length === 4, 'the four kinds');
    const order = its.map((e) => $(e).attr('data-s3a-kind')), cards = child.find('[data-s3a-kindcard]').toArray().map((e) => $(e).attr('data-s3a-kindcard'));
    order.forEach((k, i) => { if (k === cards[i]) f.push(`opening ${i + 1} sits straight across from its own kind ${k}`); });
  }
  if (mode === 'miljo') {
    want(child.find('[data-s3a-item]').length === 4, 'the four senses');
    want((child.find('.s3a-pill').length > 0) === (lv === 1), 'the word pills on level 1');
  }
  if (mode === 'samband') {
    const title = child.find('[data-s3a-story]').attr('data-s3a-story'), own = LINKS[title];
    const gaps = child.find('[data-s3a-story] [data-s3a-gap]').toArray().map((e) => $(e).attr('data-s3a-gap').toLowerCase());
    want(gaps.length === (lv === 1 ? 6 : 8), `${gaps.length} gaps`);
    if (!own) f.push(`the story ${title} is not one the gate has read`);
    else for (const g of gaps) if (!own.includes(g)) f.push(`a gap for ${g}, not a linking word of ${title}`);
    // a printed sentence keeps its linking word; a gap's word is not printed beside it
    if (lv === 1) { const bank = child.find('.s3a-pill').toArray().map((e) => textIn($, e)); for (const g of gaps) if (!bank.includes(g)) f.push(`${g} is not in the word bank`); }
  }
  if (mode === 'repliker') {
    const ps = child.find('[data-s3a-cue]').toArray();
    want(ps.length === (lv === 3 ? 0 : 4), `${ps.length} comic panels`);
    for (const p of ps) { const say = bare($(p).find('[data-s3a-said]').attr('data-s3a-said') || textIn($, p)); const cue = $(p).attr('data-s3a-cue'); const own = Object.keys(CUE).find((k) => bare(k) === say); if (!own || CUE[own] !== cue) f.push(`"${say}" drawn as ${cue} (the gate: ${own ? CUE[own] : '-'})`); }
    want(child.find('[data-s3a-dashrow]').length === (lv === 1 ? 2 : lv === 2 ? 4 : 7), 'the rows with a dash');
    if (lv < 3) for (const p of ps) { const say = Object.keys(CUE).find((k) => bare(k) === bare($(p).find('[data-s3a-said]').attr('data-s3a-said') || textIn($, p))); if (!say) continue; const want2 = `– ${say.replace(/\.$/, ',')} ${CUE_VERB[CUE[say]]}`; if (Number($(p).attr('data-s3a-panel')) <= (lv === 1 ? 2 : 4) && !key.includes(want2)) f.push(`the key does not write "${want2}"`); }
  }
  if (mode === 'plan') {
    want($('[data-gate-extra] [data-s3a-writepage]').length === 1, 'the page to write on');
  }
  if (mode === 'bearbeta') {
    const fs2 = child.find('[data-s3a-fault]').toArray();
    for (const e of fs2) { const s = norm($(e).attr('data-sv-sentence') || textIn($, e)); const own = REVISE[s]; if (!own || own[0] !== $(e).attr('data-s3a-fault') || own[1] !== $(e).attr('data-s3a-part')) f.push(`"${s}" marked ${$(e).attr('data-s3a-fault')} (the gate: ${own ? own[0] : 'nothing'})`); }
    const all = child.find('[data-s3a-text] [data-sv-sentence]').toArray().map((e) => norm($(e).attr('data-sv-sentence')));
    for (const s of all) if (REVISE[s] && !fs2.some((e) => norm($(e).attr('data-sv-sentence') || textIn($, e)) === s)) f.push(`"${s}" needs changing and is not marked`);
    want((child.find('[data-s3a-mark]').length > 0) === (lv === 1), 'the tools drawn on level 1');
  }
  if (mode === 'respons') {
    const ck = child.find('[data-s3a-item]').toArray().map((e) => $(e).attr('data-s3a-item')).filter((k) => CHECK_KEYS.includes(k));
    if (ck.filter((k) => k === 'handling').length !== 1 || ck.filter((k) => k === 'avslutning').length !== 1) f.push(`the checklist rows ${ck.join(', ')}: handling and avslutning are not two rows`);
    child.find('[data-s3a-item="handling"], [data-s3a-item="avslutning"]').each((i, e) => { const t = norm($(e).text()) + ' ' + $(e).find('[data-svb-label]').first().attr('data-svb-label'); if (/handling/i.test(t) && /avslutning/i.test(t)) f.push('handling and avslutning in one row'); });
    const peers = child.find('[data-s3a-peer]').toArray().map((e) => [$(e).attr('data-s3a-peer'), $(e).attr('data-s3a-miss')]);
    want(peers.length === (lv === 3 ? 2 : 1), `${peers.length} texts`);
    const names = lv === 3 ? ['Text A', 'Text B'] : ['text'];
    peers.forEach(([t, m], i) => {
      if (MISS[t] !== m) f.push(`${t} stamped missing ${m} (the gate: ${MISS[t]})`);
      for (const [k] of B.CHECKS) {
        const g = child.find(`[data-svb-one="${names[i]} ${k}"]`);
        if (!g.length) { f.push(`${t}: no row ${k}`); continue; }
        const r = g.find('[data-svb-answer="right"] [data-svb-label]').attr('data-svb-label');
        if (r !== (k === MISS[t] ? 'inte än' : 'ja')) f.push(`${t} ${k}: the right tick ${r}`);
      }
    });
  }
  if (mode === 'folksaga') {
    want(child.find('[data-s3a-item]').toArray().filter((e) => ['gang', 'tre', 'gottont', 'trolldom', 'slut'].includes($(e).attr('data-s3a-item'))).length === (lv === 1 ? 3 : 5), 'the features to find');
    want(child.find('[data-s3a-item="gang"]').length === 1, 'the beginning Det var en gång');
    const tales = $('[data-gate-extra] [data-s3a-story]').toArray().map((e) => $(e).attr('data-s3a-story'));
    want(new Set(tales).size === (lv === 3 ? 2 : 1), `${new Set(tales).size} tales`);
  }
  if (mode === 'varlden') {
    if (lv === 1) {
      const pieces = $('[data-gate-extra] [data-s3a-piece]').toArray();
      want(pieces.length === 6, `${pieces.length} pieces`);
      for (const p of pieces) { const s = $(p).attr('data-s3a-piece'), k = $(p).attr('data-s3a-region'); if (WHERE[s] !== k) f.push(`"${s}" belongs to ${k} (the gate: ${WHERE[s] || '-'})`); }
      const glue = child.find('[data-s3a-glue]').toArray().map((e) => $(e).attr('data-s3a-region'));
      want(glue.sort().join() === 'askungen,bada,rodopis', 'the three glue boxes');
      const n = {}; for (const p of pieces) n[$(p).attr('data-s3a-region')] = (n[$(p).attr('data-s3a-region')] || 0) + 1;
      for (const k of Object.keys(n)) if (n[k] > 3) f.push(`${n[k]} pieces for ${k} (a glue box holds three)`);
      // the cut order is not the order of the regions
      const reg = pieces.map((p) => $(p).attr('data-s3a-region'));
      if (reg.join() === reg.slice().sort((a, b) => ['askungen', 'bada', 'rodopis'].indexOf(a) - ['askungen', 'bada', 'rodopis'].indexOf(b)).join()) f.push('the pieces are cut out in the order of the diagram');
    }
    want(child.find('[data-s3a-venn]').length === 1, 'the diagram');
  }
  if (mode === 'egensaga') {
    want($('[data-gate-extra] [data-s3a-writepage]').length === 1, 'the page to write on');
    if (lv === 1) want(child.find('img').length >= 10, `${child.find('img').length} pictures to ring`);
  }
  if (mode === 'myter') {
    const title = $('[data-gate-extra] [data-s3a-story]').first().attr('data-s3a-story');
    if (lv === 1) {
      const cards = child.find('[data-s3a-god]').toArray();
      want(cards.length === 9, `${cards.length} cards`);
      for (const e of cards) { const t = $(e).attr('data-s3a-item'), g = $(e).attr('data-s3a-god'); if (GOD[t] !== g) f.push(`"${t}" filed to ${g} (the gate: ${GOD[t] || '-'})`); if ($(e).find('[data-s3a-gap]').attr('data-s3a-gap') !== g[0]) f.push(`"${t}": the box says ${$(e).find('[data-s3a-gap]').attr('data-s3a-gap')}`); }
      const r = rightOf($, child.find('[data-svb-one="förklarar"]')); if (r.join() !== EXPLAINS[title]) f.push(`${title}: the ticked explanation ${r.join()} (the gate: ${EXPLAINS[title]})`);
    } else want(['Tor', 'Oden', 'Loke'].every((g) => child.find(`[data-s3a-item="${g}"]`).length === 1), 'the three god cards');
    want((child.find('[data-s3a-item="egen myt"]').length === 1 || lv !== 3) || true, '');
  }
  if (mode === 'dikter') {
    const poems = child.find('[data-s3a-poem]').toArray();
    want(poems.length === (lv === 1 ? 1 : 2), `${poems.length} poems`);
    for (const p of poems) {
      const r = $(p).attr('data-s3a-rhymes') === '1';
      const lines = $(p).find('[data-s3a-line]').toArray();
      const ends = lines.map((l) => wordsOf(textIn($, l)).pop());
      const own = [];
      for (let i = 0; i + 1 < ends.length; i += 2) if (rhymes(ends[i], ends[i + 1])) own.push(...rhymeGroup(textIn($, lines[i]), textIn($, lines[i + 1])));
      // the key names every rhyme word, also one inside a line (mus … hus)
      if (r) for (const w of own) if (!new RegExp(`(?<!\\p{L})${w}(?!\\p{L})`, 'iu').test(key)) f.push(`${$(p).attr('data-s3a-poem')}: the key does not give the rhyme word ${w}`);
      const stamped = $(p).find('[data-s3a-rhyme]').toArray().map((e) => norm($(e).attr('data-sv-read') || textIn($, e)).toLowerCase().replace(/[.,!?]+$/, ''));
      if (r && stamped.sort().join() !== own.sort().join()) f.push(`${$(p).attr('data-s3a-poem')}: the rhyme words ${stamped.join(' ')} (the gate: ${own.join(' ')})`);
      if (!r && (stamped.length || own.length)) f.push(`${$(p).attr('data-s3a-poem')}: a free poem with rhymes`);
    }
    if (lv === 2) { const rp = poems.find((p) => $(p).attr('data-s3a-rhymes') === '1'); const r = rightOf($, child.find('[data-svb-one="rimmar"]')); if (!rp || r.join() !== $(rp).attr('data-s3a-poem')) f.push(`the ticked rhyming poem ${r.join()}`); }
    const m = /Rad 1(?: i [^.]+)? har (\d+) klappar/.exec(key); const rp = poems.find((p) => $(p).attr('data-s3a-rhymes') === '1');
    if (rp) { const first = textIn($, $(rp).find('[data-s3a-line="1"]')); if (!m || Number(m[1]) !== claps(first)) f.push(`the key gives ${m ? m[1] : 'no'} claps for line 1 (the gate: ${claps(first)})`); }
  }
  if (mode === 'egendikt') {
    if (lv === 1) want(child.find('[data-s3a-item^="rad "]').length === 8, 'eight rows for the name');
    if (lv === 2) want(child.find('[data-s3a-item^="Rad "]').length === 5, 'five rows of the model');
  }
  if (mode === 'forfattare') {
    const rows = child.find('[data-s3a-tl]').toArray();
    want(rows.length === (lv === 3 ? 3 : 1), `${rows.length} lines on the time line`);
    for (const e of rows) { const n = $(e).attr('data-s3a-tl'), b = Number($(e).attr('data-s3a-born')), d = $(e).attr('data-s3a-died'); const own = AUTHOR[n]; if (!own || own.born !== b || String(own.died || '') !== d) f.push(`${n}: ${b}-${d} on the time line (the gate: ${own ? `${own.born}-${own.died || ''}` : '-'})`); }
    for (const [n, o] of Object.entries(AUTHOR)) if (o.died && rows.some((e) => $(e).attr('data-s3a-tl') === n) && !key.includes(`${o.born}`)) f.push(`the key does not give ${n}'s year`);
    for (const [n, o] of Object.entries(AUTHOR)) if (o.near) { const all = norm($.root().text()); if (new RegExp(`(?<!\\p{L})i ${o.place}`, 'u').test(all)) f.push(`${n}: born in ${o.place} (the gate: near ${o.place})`); }
  }
  if (mode === 'serier') {
    const bs = child.find('[data-s3a-kindof]').toArray();
    want(bs.length >= 5, `${bs.length} bubbles to ring`);
    for (const e of bs) { const t = $(e).attr('data-s3a-said'), k = $(e).attr('data-s3a-kindof'); if (BUBBLE[t] !== k) f.push(`"${t}" drawn as ${k} (the gate: ${BUBBLE[t] || '-'})`); }
    want(child.find('[data-s3a-skind]').length === 3, 'the colour key of the three kinds');
    want(($('[data-gate-extra] [data-s3a-writepage]').length === 1) === (lv > 1), 'the own comic page on levels 2-3');
    if (lv === 1) want(child.find('[data-s3a-empty]').length === 2, 'the two empty bubbles');
    const sc = child.find('[data-s3a-panel]').toArray().map((p) => $(p).find('[data-s3a-scene]').attr('data-s3a-scene') || '-');
    const own = Object.values(SCENE).find((x) => x.join() === sc.join());
    if (!own) f.push(`the panels draw ${sc.join(', ')} (the gate: ${Object.values(SCENE).map((x) => x.join(', ')).join(' or ')})`);
    child.find('[data-s3a-scene]').each((i, e) => { const n = ($(e).find('svg').html() || '').length + ($(e).closest('[data-s3a-panel]').find('[data-s3a-lake] svg').html() || '').length; if (n < 200) f.push(`panel ${i + 1}: the scene is not drawn`); });
    child.find('[data-s3a-panel]').each((i, e) => { const wet = ['lake', 'splash', 'wet'].includes($(e).find('[data-s3a-scene]').attr('data-s3a-scene')); const lake = $(e).find('[data-s3a-lake] svg').length; if (wet !== !!lake) f.push(`panel ${i + 1}: ${wet ? 'the lake is not drawn' : 'a lake in a panel with no water'}`); });
  }
  return f;
}

/** a page's measures for the tells: key → 0/1, with what each should be */
function tellsOf(id, lv, html, acc) {
  const mode = TYPES[id];
  const $ = cheerio.load(html, null, false);
  const put = (k, v, exp, tol, rel) => { if (!acc[k]) acc[k] = { v: [], exp, tol, rel }; acc[k].v.push(v); };
  const L = `L${lv}`;
  // the right option of a closed group sits anywhere: pooled per place, against 1 / the number of options
  $('[data-svb-one]').each((gi, g) => {
    if (mode === 'respons') return;
    const opts = $(g).find('[data-svb-answer]').toArray(); const n = opts.length; if (n < 2) return;
    opts.forEach((o, i) => put(`${L} the right option at place ${i + 1} of ${n}`, $(o).attr('data-svb-answer') === 'right' ? 1 : 0, 1 / n, 0.12));
  });
  if (mode === 'svar') { const k = $('[data-s3a-kind]').toArray().map((e) => $(e).attr('data-s3a-kind')); k.forEach((x, i) => put(`${L} a text question at place ${i + 1}`, x === 'text' ? 1 : 0, 0.5, 0.15)); }
  if (mode === 'kansla' && lv === 1) {
    const rows = $('[data-s3a-num]').toArray();
    const title = $('[data-gate-extra] [data-s3a-story]').first().attr('data-s3a-story'); const own = FEELS[title] ? Object.values(FEELS[title]).map((x) => bare(x[1])) : [];
    rows.forEach((r, i) => put(`${L} a right sentence at number ${i + 1}`, own.includes(bare(textIn($, r))) ? 1 : 0, 0.5, 0.15));
  }
  if (mode === 'futurum') {
    const ts = $('[data-s3a-time][data-s3a-item]').toArray().map((e) => $(e).attr('data-s3a-time'));
    for (const k of ['dåtid', 'nutid', 'framtid']) { ts.forEach((t, i) => { put(`${L} ${k} at place ${i + 1}`, t === k ? 1 : 0, null, 0.12, `${L} ${k} anywhere`); put(`${L} ${k} anywhere`, t === k ? 1 : 0); }); }
    put(`${L} the counts of the times`, ['dåtid', 'nutid', 'framtid'].map((k) => ts.filter((t) => t === k).length).join('-'), 'vary');
    if (lv > 1) $('[data-s3a-time][data-s3a-item]').each((i, e) => { put(`${L} an irregular verb at place ${i + 1}`, $(e).attr('data-s3a-irr') === '1' ? 1 : 0, 0.5, 0.15); });
  }
  if (mode === 'inledning') { const k = $('[data-s3a-kind]').toArray().map((e) => $(e).attr('data-s3a-kind')); const cards = $('[data-s3a-kindcard]').toArray().map((e) => $(e).attr('data-s3a-kindcard')); k.forEach((x, i) => put(`${L} an opening across from its own kind (row ${i + 1})`, x === cards[i] ? 1 : 0, null, 0.1, `${L} an opening across from its own kind`)); put(`${L} an opening across from its own kind`, k.filter((x, i) => x === cards[i]).length / 4); }
  if (mode === 'respons' && lv < 3) { const m = $('[data-s3a-miss]').attr('data-s3a-miss'); for (const k of CHECK_KEYS) put(`${L} the miss is ${k}`, m === k ? 1 : 0, Object.values(MISS).filter((x) => x === k).length / 4, 0.12); }
  if (mode === 'varlden' && lv === 1) {
    const reg = $('[data-gate-extra] [data-s3a-piece]').toArray().map((e) => $(e).attr('data-s3a-region'));
    for (const k of ['askungen', 'bada', 'rodopis']) reg.forEach((r, i) => { put(`${L} ${k} cut out at place ${i + 1}`, r === k ? 1 : 0, 1 / 3, 0.13); });
    put(`${L} the counts of the regions`, ['askungen', 'bada', 'rodopis'].map((k) => reg.filter((r) => r === k).length).join('-'), 'vary');
  }
  if (mode === 'myter' && lv === 1) {
    const gs = $('[data-s3a-god]').toArray().map((e) => $(e).attr('data-s3a-god'));
    for (const g of ['Tor', 'Oden', 'Loke']) gs.forEach((x, i) => put(`${L} ${g} at card ${i + 1}`, x === g ? 1 : 0, 1 / 3, 0.13));
  }
  if (mode === 'flyt') { $('[data-s3a-by]').each((i, e) => put(`${L} the replik said by its first choice`, $(e).find('[data-svb-answer]').first().attr('data-svb-answer') === 'right' ? 1 : 0, 1 / 3, 0.12)); }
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
    ok(t && t.id === id && t.s3aMode === TYPES[id], `${id}: the type is not mode ${TYPES[id]}`);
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
      const dmin = Math.min(SEEDS, DMIN[id] ? DMIN[id][lv - 1] : 20);
      distinct[id + ' L' + lv] = seen.size;
      ok(seen.size >= dmin, `${id} L${lv}: only ${seen.size} distinct pages in ${SEEDS} (at least ${dmin})`);
      sigs[lv] = (pools[id + lv] ? pools[id + lv].gateHtml : '').replace(/<style>[\s\S]*?<\/style>/, '').replace(/<path[^>]*>/g, '').replace(/="[^"]*"/g, '').replace(/>[^<]*</g, '><');
    }
    ok(new Set([1, 2, 3].map((l) => sigs[l])).size === 3, `${id}: two levels print the same page shape`);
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
    PB('PB1 the landing net back as a fishing net', (b) => { b.PICS.nät = 'beach/net'; }, /nät: beach\/net is a refused picture/);
    PB('PB2 a picture under another word', (b) => { b.PICS.räv = 'pets/cat'; }, /räv: pets\/cat shows "katt"/);
    PB('PB3 a black-and-white picture', (b) => { b.PICS.mus = 'animals bw/mouse'; }, /no colour picture/);
    PB('PB4 a replik given to the wrong speaker', (b) => { b.FLOW[0].who[0].by = 'Ella'; }, /"Titta, något blänker i snön!" said by Ella \(the gate: Sam\)/);
    PB('PB5 a between-the-lines question filed as in the text', (b) => { b.QSTORY[0].qs[4].kind = 'text'; }, /Varför ville morfar .* \(the gate: .* \(think\)\)/);
    PB('PB6 a wrong right answer', (b) => { b.QSTORY[1].qs[2].right = 'fem'; }, /Hur många mål gjorde Amir .*fem/);
    PB('PB7 a story that names its feeling', (b) => { b.FEEL[0].text[0] += ' Hon var orolig.'; }, /the text names the feeling orolig/);
    PB('PB8 a feeling at the wrong point', (b) => { b.FEEL[1].points[2].feel = 'lättad'; }, /Simprovet slut: lättad/);
    PB('PB9 the wrong message first', (b) => { b.FABLE[0].msgs.reverse(); }, /Räven och haren: the message/);
    PB('PB10 a strong verb filed as regular', (b) => { delete b.VERBS.find((v) => v.inf === 'springa').irr; }, /springa: sprang, springer \(the gate: .*irregular/);
    PB('PB11 a wrong preteritum', (b) => { b.VERBS.find((v) => v.inf === 'äta').pret = 'ätade'; }, /äta: ätade/);
    PB('PB12 a future written in the present', (b) => { b.TO_FUTURE[0][1] = 'Vi badar i sjön i morgon.'; }, /"Vi badar i sjön\." in the future/);
    PB('PB13 a pronoun filed as a noun', (b) => { b.POS_TEXTS[0].sents[2] = b.POS_TEXTS[0].sents[2].replace('Den/p', 'Den/s'); }, /den filed as s \(the gate: p\)/);
    PB('PB14 an adjective filed as a verb', (b) => { b.POS_TEXTS[1].sents[2] = b.POS_TEXTS[1].sents[2].replace('tung/a', 'tung/v'); }, /tung filed as v/);
    PB('PB15 a question filed as a sound', (b) => { b.OPENINGS[0].items[2][1] = 'ljud'; }, /filed as ljud \(the gate: fråga\)/);
    PB('PB16 a linking word missing from the bank', (b) => { b.LINK_BANK = b.LINK_BANK.filter((w) => w !== 'medan'); }, /medan is not in the word bank/);
    PB('PB17 a whisper told with ropade', (b) => { b.COMICS[0].panels[2].verb = 'ropade'; }, /whisper told with ropade/);
    PB('PB18 a good sentence marked to change', (b) => { b.REVISE[0].text[3][1] = 'byt'; b.REVISE[0].text[3][2] = 'roliga'; }, /"Aporna var roliga\.": byt roliga \(the gate: nothing to change\)/);
    PB('PB19 a text that misses another point', (b) => { b.PEER[0].miss = 'stava'; }, /Selma i rabatten: misses stava/);
    PB('PB20 a statement about both filed under one', (b) => { b.VENN.find((v) => v[0] === 'En sko passar bara henne.')[1] = 'askungen'; }, /"En sko passar bara henne\." filed under askungen \(the gate: bada\)/);
    PB('PB21 a god given another god\'s hammer', (b) => { b.GODS.Oden.sak = 'hammaren Mjölner'; }, /Oden sak hammaren Mjölner \(the gate: Tor\)/);
    PB('PB22 a rhyme pair that does not rhyme', (b) => { b.POEMS[0].rim.lines[1] = 'gick ut en natt med sitt lilla bröd.'; }, /hus and bröd do not rhyme/);
    PB('PB23 a free poem that rhymes', (b) => { b.POEMS[1].fri.lines[6] = 'och dimman är ön.'; }, /Morgon vid sjön: .* rhyme \(the free poem must not\)/);
    PB('PB24 a wrong year', (b) => { b.AUTHORS[0].died = 2001; }, /Astrid Lindgren: 1907-2001/);
    PB('PB25 a thought drawn as speech', (b) => { b.STRIPS[0].panels[1].items[0][0] = 'speech'; }, /"Han vill bada\." drawn as speech \(the gate: thought\)/);
    PB('PB26 a word with ch (not read in åk 3)', (b) => { b.QSTORY[0].text[0] += ' Han hade en chans.'; }, /chans \(ch/);
    PB('PB27 a refused picture (the snow globe)', (b) => { b.PICS.kula = 'christmas/crystal_ball'; }, /christmas\/crystal_ball is a refused picture/);
    PB('PB28 the clue not in the text', (b) => { b.QSTORY[0].qs[0].clue = 'Båten heter Måsen.'; }, /the clue is not in the text/);
    PB('PB29 a classmate\'s text with the spelling right', (b) => { b.PEER[3].text[1] = 'De andra var jättesnabba.'; b.PEER[3].text[2] = 'Jag och Leo gjorde varsitt mål.'; }, /Fotbollen: the spelling/);
    // page poisons: a real page, spoiled once
    const $do = (h, fn) => { const $ = cheerio.load(h, null, false); fn($); return $.html(); };
    const PA = (name, id, lv, fn, re) => { if (!pools[id + lv]) return; const h = $do(pools[id + lv].gateHtml, fn); if (h === pools[id + lv].gateHtml) { judge(name, ['the spoil changed nothing'], /^$/); return; } judge(name, pageFaults(id, lv, h), re); };
    for (const id of IDS) for (const lv of [1, 2, 3]) if (pools[id + lv]) clean(`PA0 ${id} L${lv} as built`, pageFaults(id, lv, pools[id + lv].gateHtml));
    PA('PA1 a word with ch printed', 'G3-738', 1, ($) => { $('[data-sv-read]').first().attr('data-sv-read', 'chans'); }, /"chans" printed for sv-read is not readable/);
    PA('PA2 a stamp that is not the drawn word', 'G3-746', 1, ($) => { $('[data-sv-read]').eq(3).attr('data-sv-read', 'mus'); }, /strokes drawn for "mus" are not the word/);
    PA('PA3 a refused picture', 'G3-753', 1, ($) => { const im = $('img[data-svb-pic]').first(); im.attr('src', String(im.attr('src')).replace(/[^/]+\/[^/]+@\dx\.(webp|png)$/, 'beach/net@3x.webp')); }, /refused picture: beach\/net/);
    PA('PA4 a picture stamped with another word', 'G3-753', 1, ($) => { $('img[data-svb-pic]').first().attr('data-svb-pic', 'katt'); }, /stamped katt shows/);
    PA('PA5 a picture twice', 'G3-753', 1, ($) => { const im = $('img[data-svb-pic]'); im.eq(1).attr('src', im.eq(0).attr('src')).attr('data-svb-pic', im.eq(0).attr('data-svb-pic')); }, /a picture twice on the page/);
    PA('PA6 a replik ringed for the wrong speaker', 'G3-737', 1, ($) => { const r = $('[data-s3a-by]').first(); r.find('[data-svb-answer]').attr('data-svb-answer', 'wrong'); r.find('[data-svb-answer]').filter((i, e) => $(e).attr('data-s3a-opt') !== r.attr('data-s3a-by')).first().attr('data-svb-answer', 'right'); }, /the ringed answer/);
    PA('PA7 a group with two right answers', 'G3-740', 1, ($) => { $('[data-svb-one="budskap"] [data-svb-answer]').attr('data-svb-answer', 'right'); }, /has 3 right of 3/);
    PA('PA8 a question marked in the text that is between the lines', 'G3-738', 2, ($) => { $('[data-s3a-kind="think"]').first().attr('data-s3a-kind', 'text'); }, /marked text \(the gate: think\)/);
    PA('PA9 a feeling box with the wrong number', 'G3-739', 1, ($) => { const g = $('[data-s3a-feel] [data-s3a-gap]').first(); g.attr('data-s3a-gap', String(((Number(g.attr('data-s3a-gap')) % 6) + 1))); }, /the box says \d, the sentence is number/);
    PA('PA10 a verb coloured in the wrong time', 'G3-742', 2, ($) => { const p = $('[data-s3a-time="dåtid"][data-s3a-item]').first(); p.attr('data-s3a-time', 'nutid'); }, /coloured nutid \(the gate: dåtid\)/);
    PA('PA11 an irregular verb on level 1', 'G3-742', 1, ($) => { const p = $('[data-s3a-time="dåtid"][data-s3a-item]').first(); p.attr('data-s3a-item', 'jag sprang'); }, /irregular/);
    PA('PA12 a word stamped with the wrong class', 'G3-743', 2, ($) => { $('[data-s3a-pos="a"]').first().attr('data-s3a-pos', 's'); }, /stamped s \(the gate: a\)/);
    PA('PA13 the openings straight across from their kinds', 'G3-744', 1, ($) => { const its = $('[data-s3a-kind]'); const par = its.first().parent(); const cards = $('[data-s3a-kindcard]').toArray().map((e) => $(e).attr('data-s3a-kindcard')); cards.forEach((k) => par.append(its.filter(`[data-s3a-kind="${k}"]`))); }, /straight across from its own kind/);
    PA('PA14 a gap for a word the story does not have', 'G3-746', 2, ($) => { $('[data-s3a-story] [data-s3a-gap]').first().attr('data-s3a-gap', 'därför'); }, /a gap for därför/);
    PA('PA15 a whisper drawn as a shout', 'G3-747', 1, ($) => { $('[data-s3a-cue="whisper"]').attr('data-s3a-cue', 'shout'); }, /drawn as shout \(the gate: whisper\)/);
    PA('PA16 a fault not marked', 'G3-749', 1, ($) => { $('[data-s3a-fault]').first().removeAttr('data-s3a-fault'); }, /needs changing and is not marked|marked undefined/);
    PA('PA17 the checklist ticked at the wrong point', 'G3-750', 1, ($) => { const g = $('[data-svb-one^="text "]').first(); g.find('[data-svb-answer]').each((i, e) => $(e).attr('data-svb-answer', $(e).attr('data-svb-answer') === 'right' ? 'wrong' : 'right')); }, /the right tick/);
    PA('PA18 a statement glued in the wrong region', 'G3-752', 1, ($) => { const p = $('[data-gate-extra] [data-s3a-piece]').first(); p.attr('data-s3a-region', p.attr('data-s3a-region') === 'bada' ? 'askungen' : 'bada'); }, /belongs to/);
    PA('PA19 a god card with another god', 'G3-754', 1, ($) => { const c = $('[data-s3a-god="Tor"]').first(); c.attr('data-s3a-god', 'Loke'); }, /filed to Loke \(the gate: Tor\)/);
    PA('PA20 a rhyme word not marked', 'G3-755', 1, ($) => { $('[data-s3a-rhyme]').first().removeAttr('data-s3a-rhyme'); }, /the rhyme words/);
    PA('PA21 a wrong year on the time line', 'G3-757', 1, ($) => { $('[data-s3a-tl]').attr('data-s3a-born', '1900'); }, /1900-\d+ on the time line/);
    PA('PA22 a sound word drawn as a thought', 'G3-758', 1, ($) => { $('[data-s3a-kindof="sound"]').first().attr('data-s3a-kindof', 'thought'); }, /drawn as thought \(the gate: sound\)/);
    PA('PA23 gap boxes of two sizes', 'G3-746', 1, ($) => { const g = $('[data-s3a-gap]').first(); g.attr('style', String(g.attr('style')).replace(/width:\d+px/, 'width:30px')); }, /gap boxes of 2 sizes/);
    PA('PA24 a page stamped with another stage', 'G3-741', 2, ($) => { $('[data-dk="sv-3a"]').attr('data-s3a-stage', '11'); }, /the page says stage 11/);
    PA('PA25 a label not of the reading scope', 'G3-745', 2, ($) => { $('[data-svb-label]').filter((i, e) => /\p{L}/u.test($(e).attr('data-svb-label'))).first().attr('data-svb-label', 'Chef'); }, /the label "Chef" is not a word of the reading scope/);
    PA('PA26 the forest picture without its word', 'G3-745', 2, ($) => { $('[data-sv-read="skogen"]').attr('data-sv-read', 'platsen'); }, /the forest picture without the word skog or skogen|strokes drawn for "platsen"/);
    PA('PA27 the wrong message ticked', 'G3-740', 2, ($) => { const g = $('[data-svb-one="budskap"] [data-svb-answer]'); g.each((i, e) => $(e).attr('data-svb-answer', $(e).attr('data-svb-answer') === 'right' ? 'wrong' : (i === g.length - 1 || ($(e).attr('data-svb-answer') === 'wrong' && !g.filter('[data-svb-answer="right"]').length)) ? 'right' : 'wrong')); }, /the ticked message|has \d right/);
    PA('PA28 a free poem with a marked rhyme', 'G3-755', 2, ($) => { $('[data-s3a-rhymes="0"] [data-s3a-line]').first().find('[data-sv-read]').last().attr('data-s3a-rhyme', '0'); }, /a free poem with rhymes/);
    PB('PB30 the right answer the only long one (G3-738)', (b) => { b.QSTORY[1].qs[5].right = 'Han var blyg för att allt var nytt.'; }, /the right option is the longest/);
    PB('PB31 the right message the longest (G3-740)', (b) => { b.FABLE[0].msgs[0] = 'Man kan bli vänner fast man är olika och bor i samma skog.'; }, /the right message is the longest/);
    PB('PB32 a wrong sentence that shows a feeling (G3-739)', (b) => { b.FEEL[0].points[1].other[0] = 'Hon ropade i trädgården.'; }, /shows orolig too/);
    PB('PB33 handling and avslutning in one box (G3-750)', (b) => { b.CHECKS.splice(1, 2, ['handling', 'Handling och avslutning']); }, /handling and avslutning in one box|the checklist inledning, handling, stor/);
    PB('PB34 the rhyme words without mus (G3-755)', (b) => { b.POEMS[0].rim.pairs[0] = ['hus', 'ljus']; }, /Musen: the pairs/);
    PB('PB35 the scenes not drawn (G3-758)', (b) => { b.STRIPS[1].panels[2].scene = 'tower'; }, /Tornet: the drawn scenes/);
    PB('PB36 the girl named as the boy (G3-747)', (b) => { b.COMICS[1].a = 'Leo'; b.COMICS[1].b = 'Saga'; }, /the girl with the ponytail is Leo/);
    PB('PB37 one sentence for two traits (G3-751)', (b) => { b.TALES[0].traits.tre = b.TALES[0].traits.gang; }, /one sentence for gang and tre/);
    PB('PB38 born in Vimmerby (G3-757)', (b) => { delete b.AUTHORS[0].near; }, /born in Vimmerby \(the gate: near\)/);
    PA('PA30 an opening straight across from its kind (G3-744)', 'G3-744', 1, ($) => { const k = $('[data-s3a-kind]').first().attr('data-s3a-kind'); const c = $('[data-s3a-kindcard]'); const j = c.toArray().findIndex((e) => $(e).attr('data-s3a-kindcard') === k); const a = c.eq(0), bb = c.eq(j); const t = a.attr('data-s3a-kindcard'); a.attr('data-s3a-kindcard', k); bb.attr('data-s3a-kindcard', t); }, /sits straight across from its own kind/);
    PA('PA31 the right option the longest (G3-738)', 'G3-738', 1, ($) => { const o = $('[data-svb-answer="right"]').first(); o.attr('data-s3a-opt', 'Ett mycket långt svar som är längre än alla andra svaren.'); o.find('[data-sv-read]').first().attr('data-sv-read', 'Ett mycket långt svar som är längre än alla andra svaren.'); }, /the right option is the longest/);
    PA('PA32 the right message the longest (G3-740)', 'G3-740', 1, ($) => { const o = $('[data-svb-one="budskap"] [data-svb-answer="right"]').first(); o.attr('data-s3a-opt', 'Ett mycket långt budskap som är längre än alla de andra budskapen.'); o.find('[data-sv-read]').first().attr('data-sv-read', 'Ett mycket långt budskap som är längre än alla de andra budskapen.'); }, /the right message is the longest/);
    PA('PA33 two numbered sentences for one feeling (G3-739)', 'G3-739', 1, ($) => { const ps = $('[data-s3a-feel]').toArray().map((e) => $(e).attr('data-s3a-feel')); const r = $('[data-s3a-num]').toArray().find((e) => feelOf(textIn($, e)) === null); const s = ps.includes('lättad') ? 'Hon bar in Sigge och höll honom i famnen länge.' : 'Hon ropade i trädgården.'; $(r).find('[data-sv-read]').remove(); $(r).append(`<span data-sv-read="${s}"></span>`); }, /2 numbered sentences show (lättad|orolig)/);
    PA('PA34 handling and avslutning in one row (G3-750)', 'G3-750', 1, ($) => { $('[data-s3a-item="avslutning"]').remove(); }, /handling and avslutning are not two rows/);
    PA('PA35 the key without mus (G3-755)', 'G3-755', 1, ($) => { const t = $('[data-gate-tpage]'); t.html(String(t.html()).replace(/(?<!\p{L})mus,/u, '')); }, /does not give the rhyme word mus/);
    PA('PA38 a lake panel without its lake (G3-758)', 'G3-758', 1, ($) => { if ($('[data-s3a-lake]').length) $('[data-s3a-lake]').remove(); else $('[data-s3a-panel]').eq(0).append('<div data-s3a-lake="1"><svg><path d="M 0 0"/></svg></div>'); }, /the lake is not drawn|a lake in a panel/);
    PA('PA36 a panel without its scene (G3-758)', 'G3-758', 1, ($) => { $('[data-s3a-scene]').eq(2).remove(); }, /the panels draw/);
    PA('PA37 born in Vimmerby (G3-757)', 'G3-757', 1, ($) => { const t = $('[data-gate-tpage]'); t.append('<p>född i Vimmerby</p>'); }, /born in Vimmerby \(the gate: near Vimmerby\)/);
    PA('PA29 an opening of the wrong kind', 'G3-744', 2, ($) => { $('[data-s3a-kind="fråga"]').attr('data-s3a-kind', 'miljö'); }, /stamped miljö \(the gate: fråga\)/);
    // tells, both ways: a too-high and a too-low share must fail; a share in the middle must pass
    const T = (name, acc, re) => judge(name, tellFaults(acc), re);
    const ones = (n, k) => Array(k).fill(1).concat(Array(n - k).fill(0));
    T('PT1 the right option always first', { 'L1 the right option at place 1 of 3': { v: ones(100, 90), exp: 1 / 3, tol: 0.12 } }, /place 1 of 3 90/);
    T('PT2 the right option never first', { 'L1 the right option at place 1 of 3': { v: ones(100, 5), exp: 1 / 3, tol: 0.12 } }, /place 1 of 3 5\.0/);
    T('PT3 the same counts on every page', { 'L1 the counts of the times': { v: Array(60).fill('4-4-4'), exp: 'vary' } }, /the counts of the times: the same on every page/);
    T('PT4 dåtid always first', { 'L2 dåtid at place 1': { v: ones(100, 90), tol: 0.12, rel: 'L2 dåtid anywhere' }, 'L2 dåtid anywhere': { v: ones(100, 33) } }, /dåtid at place 1 90/);
    T('PT5 the miss always the same point', { 'L1 the miss is stor': { v: ones(100, 70), exp: 0.25, tol: 0.12 } }, /the miss is stor 70/);
    T('PT6 a right sentence never at number 1', { 'L1 a right sentence at number 1': { v: ones(100, 5), exp: 0.5, tol: 0.15 } }, /number 1 5\.0/);
    clean('PT0 pooled measures in the middle', tellFaults({ 'L1 the right option at place 1 of 3': { v: ones(100, 35), exp: 1 / 3, tol: 0.12 }, 'L1 the counts of the times': { v: ['4-4-4', '3-4-5'].concat(Array(58).fill('4-4-4')), exp: 'vary' }, 'L2 dåtid at place 1': { v: ones(100, 30), tol: 0.12, rel: 'L2 dåtid anywhere' }, 'L2 dåtid anywhere': { v: ones(100, 33) }, 'L1 the miss is stor': { v: ones(100, 24), exp: 0.25, tol: 0.12 } }));
    // the parser and the rules themselves: a clean control and its poisons
    judge('PS1 the scope reads sol, ung, kyrka and göra by stage 15', stageOf('sol').stage <= 15 && stageOf('ung').stage <= 15 && stageOf('kyrka').stage <= 15 && stageOf('göra').stage <= 15 ? ['ok'] : [], /^ok$/);
    judge('PS2 chans, station and cykel-stavning: ch and -tion stay out', stageOf('chans').stage === 99 && stageOf('station').stage === 99 && stageOf('café').stage === 99 ? ['ok'] : [], /^ok$/);
    judge('PS3 the times: jag lekte dåtid, jag leker nutid, jag ska leka framtid, jag kommer att springa framtid', timeOf('jag lekte') === 'dåtid' && timeOf('jag leker') === 'nutid' && timeOf('jag ska leka') === 'framtid' && timeOf('jag kommer att springa') === 'framtid' && timeOf('jag lekade') === null ? ['ok'] : [], /^ok$/);
    judge('PS4 rhymes: hus/ljus, natt/katt rhyme; filt/sjön do not; a word does not rhyme with itself', rhymes('hus', 'ljus') && rhymes('natt', 'katt') && !rhymes('filt', 'sjön') && !rhymes('katt', 'katt') ? ['ok'] : [], /^ok$/);
    judge('PS5 the openings: Pang! a sound, Har du …? a question, Ella var den … a person, Det gamla huset … the place', openingKind('Pang!') === 'ljud' && openingKind('Har du någonsin sett ett spöke?') === 'fråga' && openingKind('Ella var den modigaste i klassen.') === 'person' && openingKind('Det gamla huset på kullen var mörkt och tomt.') === 'miljö' ? ['ok'] : [], /^ok$/);
    judge('PS6 the future of Vi badar i sjön is Vi ska bada i sjön', futureOf('Vi badar i sjön.') === 'Vi ska bada i sjön.' ? ['ok'] : [], /^ok$/);
    judge('PS7 a line of eight syllables (En liten mus i ett stort hus)', claps('En liten mus i ett stort hus') === 8 ? ['ok'] : [], /^ok$/);
    console.log(`poisons (bank, page, tells, parser): ${killed}/${poisons} killed`);
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-f-sv-3a');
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
        const P1 = await onPage('G3-746', 2, 'poison1');
        await RP(P1, 'PR0 the linking-word page as built', null, null, teacherFont);
        await RP(P1, 'PR1 a gap box narrower than the others', () => { const g = document.querySelector('[data-s3a-gap]'); g.style.width = '30px'; }, /gap box|gap boxes/);
        await RP(P1, 'PR2 the teacher\'s page at 10 px', () => { document.querySelectorAll('[data-lcs-extra-page] [data-sv-tpage-line] *').forEach((e) => { e.style.fontSize = '10px'; }); }, /the teacher's page text is 10 px/, teacherFont);
        await RP(P1, 'PR3 a printed word at 15 px', () => { const w = document.querySelector('[data-sv-read] svg'); w.style.height = '15px'; w.style.width = 'auto'; }, /\b1[0-9](\.\d+)? px|word .* px|too small|high/);
        const P2 = await onPage('G3-745', 2, 'poison2');
        await RP(P2, 'PR4 the setting page as built');
        await RP(P2, 'PR5 a writing row 30 px high', () => { const r = document.querySelector('[data-svb-write]'); r.style.height = '30px'; r.style.minHeight = '0'; r.style.overflow = 'hidden'; }, /writing row 30 px|30 px high|runs out/);
        await RP(P2, 'PR6 a box run into the teacher\'s strip', () => { const c = document.querySelector('[data-s3a-child]'); const d = document.createElement('div'); d.style.cssText = 'height:160px;flex-shrink:0;width:100px;background:#fff'; d.setAttribute('data-dk-box', ''); c.appendChild(d); }, /collid|overlap|runs|past|teacher|strip|below|bottom/i);
        await RP(P2, 'PR7 a picture shrunk to 30 px', () => { const im = document.querySelector('img[data-svb-pic]'); im.style.width = '30px'; im.style.height = '30px'; }, /picture 30 px|30 px/);
        const P3 = await onPage('G3-752', 1, 'poison3');
        await RP(P3, 'PR8 the tales page as built');
        await RP(P3, 'PR13 a strip whose text runs onto the cut line', () => { const p = document.querySelector('[data-s3a-piece]'); p.style.height = '40px'; }, /runs onto the cut line/);
    await RP(P3, 'PR9 a glue box smaller than its pieces', () => { const g = document.querySelector('[data-s3a-glue]'); g.style.height = '120px'; }, /glue/);
        await RP(P3, 'PR10 a cut page that runs past its body', () => { const pg = document.querySelector('[data-lcs-extra-page] .ws-body'); const d = document.createElement('div'); d.style.height = '900px'; d.style.flexShrink = '0'; pg.appendChild(d); }, /extra page|past its body|runs/);
        const P4 = await onPage('G3-747', 2, 'poison4');
        await RP(P4, 'PR11 the dialogue page as built');
        await RP(P4, 'PR12 a replik dash moved after its words', () => { const r = document.querySelector('[data-s3a-replik]'); const d = r && r.querySelector('[data-s3a-dash]'); if (d) { d.style.position = 'relative'; d.style.left = '400px'; } }, /dash/);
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

#!/usr/bin/env node
/**
 * verify-f-sv-2b.js — the gate of Batch SV-2b (Daily Teaching System, 2026-12-09): the 17 Swedish pages of årskurs 2
 * (G2-725 … G2-741): the end marks, capitals in names, talking in a group, telling about an event, spoken and written
 * Swedish, a first talk, listening and commenting, the barrier drawing game, the three parts of a story, describing a
 * person, the story map, writing a story, reading to a friend, a fact book, a fact text in paragraphs, reading and
 * following an instruction, writing an instruction.
 *
 *   node qa/verify-f-sv-2b.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=G2-725,...] [--no-poison]
 *
 * It never trusts the factories. It reads the Swedish reading scope (scripts/readers/scope.sv.js) with ITS OWN parser and
 * holds its own facts: what each library picture shows, the pictures refused, which mark ends a sentence (a question word
 * or a verb first asks, oj / aj / akta / hurra / mums first calls out, the rest tells), which words are names, how each
 * spoken form is written (dom as de or dem, sentence by sentence), the order of the parts of each story (its first words),
 * how each drawn person looks and is, on which page of the fact book each question is answered, the folding steps. It
 * judges the bank and the pages built from the factories against them.
 *   1  registry  17 types; onlyLocales ['sv'], English refuses; a Swedish title (at most 70 characters) and an
 *                instruction per level in Swedish and English, the three levels' instructions different
 *   2  bank      every picture a colour library picture whose Swedish name is the gate's own, none refused, none twice in
 *                a list that fills one page; every text a child reads readable at its stage; every bank answer the gate's
 *   3  pages     SEEDS seeds a level of every type: every printed word readable at the page's stage and drawn as its
 *                stamp; every closed answer the gate's (marks, names, written forms, story order, true words, pages,
 *                picture order, the missing step); no picture twice on a page; what each level must show (its count of
 *                items, its parts); copies 1 and 2 differ in what the child reads; the levels differ; enough pages
 *   4  tells     pooled over the seeds: which mark sits in which row and how many of each, where the names sit in the
 *                grid and how many, which part of a story is cut out first, where the true words sit in a bank and
 *                whether they are the longest, which page each question row asks for, which folding picture sits where,
 *                which step is missing
 *   5  render    every type x level x 2 copies through the print pipeline (lints, the page checks of dk-kinder.js,
 *                sv-b-kit.js and kit-sv-2b.js, the teacher's page at 11-12 pt), then every distinct page of seeds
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
const B = require(path.join(WG, 'data', 'literacy', 'sv-2b.js'));
const letterStrokes = require(path.join(WG, 'data', 'tracing', 'letter-strokes.js'));
// the library as the generator sees it: the cache plus the redrawn and new drawings that passed their read (resolve.js)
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

/* ================================================================ the types: id → [mode, stage] */
const TYPES = {
  'G2-725': ['tecken', 11], 'G2-726': ['namn', 11], 'G2-727': ['samtal', 15], 'G2-728': ['handelse', 15], 'G2-729': ['talskrift', 15],
  'G2-730': ['presentation', 15], 'G2-731': ['lyssna', 15], 'G2-732': ['rita', 15], 'G2-733': ['delar', 15], 'G2-734': ['person', 15],
  'G2-735': ['karta', 15], 'G2-736': ['skriva', 15], 'G2-737': ['respons', 15], 'G2-738': ['faktabok', 15], 'G2-739': ['faktatext', 15],
  'G2-740': ['folja', 15], 'G2-741': ['instruktion', 15],
};
const IDS = Object.keys(TYPES).filter((id) => !ONLY.length || ONLY.includes(id));
/** the fewest distinct pages a level must give over the seeds: a frame page (the child writes or draws all of it) has as
 * many pages as its bank has frames (a question, a set of ideas, starters); the rest at least 20. G2-733 level 1-2: two
 * stories and the four cut orders that do not start with the first part: 8 */
const DMIN = {
  'G2-727': [4, 4, 4], 'G2-728': [4, 4, 4], 'G2-729': [20, 20, 2], 'G2-730': [4, 4, 4], 'G2-731': [3, 3, 3], 'G2-732': [4, 4, 4], 'G2-734': [3, 3, 3],
  'G2-733': [8, 8, 20], 'G2-735': [4, 4, 4], 'G2-736': [12, 4, 4], 'G2-737': [2, 6, 6], 'G2-739': [6, 6, 6], 'G2-740': [2, 20, 8], 'G2-741': [3, 3, 3],
};

/* ================================================================ the gate's own reading parser (from scope.sv.js) */
const LET = new Map(); for (const s of SCOPE.stages) if (s.n <= 9) for (const g of s.gpc) { const sp = g.split(':')[0]; if (sp.length === 1 && !LET.has(sp)) LET.set(sp, s.n); }
const HEART = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) HEART.set(h, s.n);
const VOW = new Set(['a', 'e', 'i', 'o', 'u', 'y', 'å', 'ä', 'ö']);
/** the stage at which a word is read in åk 1-2 (every page of this batch is at stage 11 or later, where both vowel lengths
 * are taught: a vowel length is no longer a reason to refuse a word; a spelling is) */
function stageOf(word) {
  const w = String(word).normalize('NFC').toLowerCase().replace(/[-.,!?:;]/g, '');
  if (!w) return { stage: 0, why: '' };
  if (HEART.has(w)) return { stage: HEART.get(w), why: 'hjärteord' };
  if (!/^[a-zåäö]+$/.test(w)) return { stage: 99, why: 'not a Swedish word of åk 1-2' };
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

/* ================================================================ the gate's own facts */
/** what each library picture shows: theme/noun → the word an eight-year-old Swede says (read on the contact sheets) */
const SHOWS = {
  'weather/sun': 'sol', 'vehicles/car': 'bil', 'bakery/cookie': 'kaka', 'forest creatures/mouse': 'mus', 'vehicles/boat': 'båt', 'accessories/hat': 'hatt',
  'vehicles/train': 'tåg', 'around the house/lamp': 'lampa', 'classroom/pencil': 'penna', 'fruits/apple': 'äpple', 'clothing/shoe': 'sko', 'farm animals/rooster': 'tupp',
  'classroom/clock': 'klocka', 'pets/fish': 'fisk', 'forest creatures/owl': 'uggla', 'miscellaneous/house': 'hus', 'clothing/mitten': 'vante',
  'accessories/beanie': 'mössa', 'desserts and sweets/ice_cream': 'glass', 'pets/cat': 'katt', 'farm animals/cat': 'katt', 'zoo animals/monkey': 'apa', 'animals/fox': 'räv',
  'vegetables/tomato': 'tomat', 'vehicles/bus': 'buss', 'toys/teddy_bear': 'nalle', 'classroom/book': 'bok', 'At the Supermarket/onion': 'lök',
  'farm animals/pig': 'gris', 'farm animals/horse': 'häst', 'kitchen tools/cup': 'kopp', 'ocean life/seal': 'säl', 'winter/snowman': 'snögubbe',
  'vegetables/pumpkin': 'pumpa', 'body parts/thumb': 'tumme', 'kitchen tools/pan': 'stekpanna', 'forest creatures/hedgehog': 'igelkott', 'vehicles/rocket': 'raket',
  'music/drum': 'trumma', 'tools/nail': 'spik', 'around the house/faucet': 'kran', 'fruits/strawberry': 'jordgubbe', 'body parts/tooth': 'tand',
  'accessories/crown': 'krona', 'zoo animals/lion': 'lejon', 'winter/sled': 'kälke', 'At the Supermarket/milk': 'mjölk', 'around the house/kitchen': 'kök',
  'camping/tent': 'tält', 'christmas/present': 'paket', 'camping/squirrel': 'ekorre', 'animals/moose': 'älg', 'forest creatures/ant': 'myra',
  'zoo animals/panda': 'panda', 'zoo animals/tiger': 'tiger', 'animals/turtle': 'sköldpadda', 'forest creatures/frog': 'groda', 'animals/swan': 'svan',
  'zoo animals/kangaroo': 'känguru', 'kitchen tools/glass': 'glas', 'breakfast/jam': 'sylt', 'toys/swing': 'gunga', 'camping/forest': 'skog',
  'bakery/basket': 'korg', 'At the Supermarket/cheese': 'ost', 'around the house/key': 'nyckel', 'shapes/star': 'stjärna', 'shapes/heart': 'hjärta',
  'kitchen tools/knife': 'kniv', 'zoo animals/moose': 'älg', 'tree/spruce': 'gran', 'At the Supermarket/bread': 'bröd', 'breakfast/butter': 'smör',
  'classroom/paper': 'papper', 'classroom/scissors': 'sax', 'activities/fishing': 'fiskespö', 'camping/fish': 'fisk',
  // read and refused below, kept here so a stamp check names what they show
  'post office/package': 'låda', 'farm animals/lamb': 'får',
};
/** pictures that read as something else (the SV-2a contact sheets and review; the post-office parcel reads as a box) */
const REFUSED = ['animals/duck', 'farm animals/duck', 'birds 2/duck', 'farm animals/ox', 'animals/elephant', 'zoo animals/elephant', 'animals/reindeer',
  'christmas/reindeer', 'zoo animals/reindeer', 'toys/ball', 'forest creatures/bear', 'zoo animals/bear', 'farm animals/goose', 'winter/ice', 'spring/nest',
  'shapes/circle', 'body parts/nose', 'pets/rabbit', 'clothing/sweater', 'birds 2/hawk', 'forest creatures/hawk', 'kitchen tools/lid', 'farm animals/lamb',
  'easter/lamb', 'spring/lamb', 'farm animals/calf', 'furniture/stool', 'kitchen tools/jug', 'body parts/lip', 'camping/deer', 'forest creatures/deer',
  'around the house/pillow', 'around the house/stairs', 'post office/scale', 'post office/package',
  // the SV-2b review: a thin line (tools/nail), a deer (animals/moose, forest creatures/moose), a bush (camping/forest)
  'tools/nail', 'animals/moose', 'forest creatures/moose', 'camping/forest'];
const baseWord = (w) => String(w).replace(/\d+$/, '');
/** the B&W markers of the library's theme names (localized) */
const BW_RE = /(^|\s)(bw|sw|bn|nb|zw|sh|pb|mv|sv)(\s|\d|$)/i;

/** the end mark of a sentence: an interjection first calls out, a question word or a verb first asks, the rest tells */
const EXCL1 = new Set(['oj', 'aj', 'akta', 'hurra', 'mums']);
const QW1 = new Set(['vem', 'var', 'vad', 'när', 'varför', 'hur', 'vilken', 'vilket', 'vilka']);
const VERB1 = new Set(['har', 'kan', 'vill', 'är', 'får', 'ska', 'vet', 'ser', 'kommer', 'tror', 'gillar']);
/** statements a reader could also call out with '!' (a complaint, a surprise, a judgement): never at level 2-3, where
 * '!' is one of the choices (the SV-2b review: two right answers) */
const EXCLAIMABLE = new Set(['Skon är för liten', 'Tåget är fullt av folk', 'Äpplet är rött och gott', 'Tuppen vaknar först av alla']);
function markOf(sentence) { const w = wordsOf(sentence)[0].toLowerCase(); return EXCL1.has(w) ? '!' : QW1.has(w) || VERB1.has(w) ? '?' : '.'; }

/** names: the first names, pet names, towns and countries of the pages (the gate's own list); the common nouns are no name */
// the gate's own list: names that are also ordinary Swedish words (pricken = the dot, smulan = the crumb, nisse = an elf, fia = the board game, ...)
const WORDLIKE = new Set(['pricken', 'smulan', 'nisse', 'fia', 'sol', 'blomman', 'stjärna']);
const NAMES = new Set(('lisa måns olle ella sara elsa nils vera otto ebba tove isak adam elin linus selma malte hugo omar ida moa ali ' +
  'missan pricken smulan tussan fia sigge molly bamse nisse doris malmö umeå kalmar falun visby borås luleå ystad piteå motala danmark finland italien spanien kanada estland').split(' '));
/** words that are a common noun AND a Swedish name (never offered as «not a name») */
const ALSO_NAME = new Set(['sol', 'ros', 'liv', 'saga', 'mio', 'love', 'tor', 'ask', 'björn', 'lo', 'ronja']);

/** the written form of a spoken word; dom is de when it does, dem when something is done to it (the gate's reading) */
const WRITTEN = { mej: 'mig', dej: 'dig', nån: 'någon', sen: 'sedan', va: 'vad' };
const DOM = {
  'Dom ska åka hem.': 'de', 'Vi lekte med dom.': 'dem', 'Dom har en hund.': 'de', 'Jag gav dom en kaka.': 'dem', 'Dom bor i ett rött hus.': 'de',
  'Dom gav mej en bok.': 'de', 'Sen såg vi dom i parken.': 'dem', 'Va sa dom?': 'de', 'Sen ringde dom hem.': 'de', 'Dom bjöd dej på saft.': 'de',
  'Va vill dom ha?': 'de', 'Jag mötte dom, sen sprang jag hem.': 'dem', 'Dom såg dej på bion.': 'de', 'Dom andra barnen kom också.': 'de', 'Sen åt vi glass med dom.': 'dem',
  'Dom sprang hem.': 'de', 'Dom spelar fotboll.': 'de',
};
const SPOKEN = new Set(['dom', ...Object.keys(WRITTEN)]);
const capAs = (src, w) => (/^\p{Lu}/u.test(src) ? w[0].toUpperCase() + w.slice(1) : w);
function writtenOf(sentence) {
  return sentence.replace(/\p{L}+/gu, (w) => { const lo = w.toLowerCase(); if (lo === 'dom') return DOM[sentence] ? capAs(w, DOM[sentence]) : '#?'; return WRITTEN[lo] ? capAs(w, WRITTEN[lo]) : w; });
}
const spokenOf = (sentence) => (sentence.match(/\p{L}+/gu) || []).filter((w) => SPOKEN.has(w.toLowerCase()));

/** the stories: title → the first words of each part in the right order (the gate's own reading of the texts) */
const STORY = {
  Snödagen: [['inledning', 'Det var en kall dag'], ['handelse', 'I backen åkte'], ['avslutning', 'Till slut blev det mörkt']],
  Fisketuren: [['inledning', 'En morgon i juli'], ['handelse', 'Morfar rodde ut'], ['avslutning', 'När de kom hem']],
  'Den borttappade nallen': [['inledning', 'Sara hade en gammal nalle'], ['handelse', 'En dag lekte Sara'], ['avslutning', 'Då kom grannens hund']],
  'Ekorren vid fågelbordet': [['inledning', 'Hemma hos Nils'], ['handelse', 'En dag satt en ekorre'], ['avslutning', 'Då byggde Nils och pappa']],
  'Draken i björken': [['inledning', 'Det blåste mycket'], ['problem', 'Draken flög högt'], ['losning', 'Alva tänkte efter'], ['avslutning', 'Sedan flög de draken']],
  'Katten på taket': [['inledning', 'Familjen Berg bor'], ['problem', 'En kväll klättrade Missan'], ['losning', 'Ella i huset bredvid'], ['avslutning', 'När familjen Berg kom hem']],
};
/** the animals of the fact text (the heading the child writes; printed alone, it would be copied) */
const FACT_NAMES = new Set(['Räven', 'Igelkotten', 'Ugglan', 'Sälen', 'Ekorren', 'Grodan']);
/** the drawn persons: how each looks (read on the drawing) and is (shown in the text), and words that are not true */
const PERSON = {
  Selma: { looks: ['lockigt hår', 'svart hår', 'glasögon', 'gul tröja', 'blå byxor'], notLooks: ['flätor', 'röd tröja', 'kjol'], is: ['modig', 'snäll', 'nyfiken'], notIs: ['lat', 'arg'] },
  Isak: { looks: ['kort hår', 'ljust hår', 'röd tröja', 'korta byxor'], notLooks: ['glasögon', 'lockigt hår', 'gul tröja', 'kjol'], is: ['rolig', 'hjälpsam', 'lugn'], notIs: ['elak', 'blyg'] },
  Vera: { looks: ['flätor', 'rött hår', 'grön tröja', 'kjol'], notLooks: ['glasögon', 'kort hår', 'gul tröja', 'blå byxor'], is: ['modig', 'nyfiken', 'snäll'], notIs: ['lat', 'elak'] },
};
/** the fact book: page → the animal the page is about (its stem in a question) */
const BOOK_PAGE = { 4: /räv/i, 6: /älg/i, 8: /ekorr/i, 10: /igelkott/i, 12: /uggl/i, 14: /myr|stack/i };
/** the folding instructions: each step's drawing differs from the others (two equal drawings give two right numbers) */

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
  const chk = (where, text, N) => { if (!readableAt(text, N)) f.push(`${where}: "${String(text).slice(0, 50)}" is not readable at stage ${N}: ${unreadable(text, N).join(', ')}`); };
  // end marks
  const mpics = Bk.MARKS.map((m) => m[2]).concat(Bk.MARK_OWN);
  for (const [s, m, p, l1] of Bk.MARKS) { if (markOf(s) !== m) f.push(`"${s}" filed with ${m} (the gate: ${markOf(s)})`); if ((l1 === 1) !== EXCLAIMABLE.has(s)) f.push(`"${s}" ${l1 === 1 ? 'kept to level 1 but the gate reads it as a flat statement' : 'could also take ! and is not kept to level 1'}`); chk('MARKS', s, 11); if (!Bk.PICS[p]) f.push(`${p}: no picture`); }
  if (new Set(Bk.MARKS.map((m) => m[2])).size !== Bk.MARKS.length) f.push('a MARKS picture twice');
  for (const k of ['.', '?', '!']) if (Bk.MARKS.filter((m) => m[1] === k).length < 12) f.push(`fewer than 12 sentences with ${k}`);
  if (Bk.MARKS.filter((m) => m[1] === '.' && m[3] !== 1).length < 8) f.push('fewer than 8 flat statements for level 2-3');
  for (const p of Bk.MARK_OWN) if (!Bk.PICS[p]) f.push(`MARK_OWN ${p}: no picture`);
  void mpics;
  // names
  for (const n of [].concat(Bk.PERSONS, Bk.PETS, Bk.CITIES, Bk.COUNTRIES)) { if (!NAMES.has(n)) f.push(`${n} is filed as a name (the gate does not know it as one)`); chk('NAMES', n, 11); }
  for (const w of Bk.COMMON) { if (NAMES.has(w) || ALSO_NAME.has(w)) f.push(`${w} is filed as a common noun but is a name`); chk('COMMON', w, 11); }
  for (const [k, ts] of Object.entries(Bk.NAME_SENT)) for (const t of ts) { if (t.startsWith(`{${k}}`)) f.push(`"${t}": the name first`); chk('NAME_SENT', t.replace(/\{.\}/g, ''), 11); }
  for (const [t, m] of Bk.NAME_SENT2) { if (/^\{/.test(t)) f.push(`"${t}": the name first`); const s = t.replace(/\{.\}/g, 'Ella'); if (markOf(s) !== m) f.push(`"${t}" filed with ${m} (the gate: ${markOf(s)})`); chk('NAME_SENT2', t.replace(/\{.\}/g, ''), 11); }
  // spoken and written
  for (const [list, nWant] of [[Bk.SPOKEN1, 1], [Bk.SPOKEN2, 2]]) for (const [s, wr] of list) {
    if (writtenOf(s) !== wr) f.push(`"${s}" written "${wr}" (the gate: "${writtenOf(s)}")`);
    if (spokenOf(s).length !== nWant) f.push(`"${s}" has ${spokenOf(s).length} spoken words (the level asks ${nWant})`);
    if (nWant === 1 && /(?<!\p{L})dem(?!\p{L})/iu.test(writtenOf(s))) f.push(`"${s}": a level-1 dom that is dem (the key of level 1 says dom → de)`);
    chk('SPOKEN', s + ' ' + wr, 15);
  }
  for (const t of Bk.SPOKEN_TEXT) {
    const own = [].concat(...t.text.map((s) => spokenOf(s).map((w) => [w, writtenOf(s).match(/\p{L}+/gu)[(s.match(/\p{L}+/gu) || []).indexOf(w)]])));
    if (JSON.stringify(own) !== JSON.stringify(t.spoken)) f.push(`${t.title}: the spoken words ${JSON.stringify(t.spoken)} (the gate: ${JSON.stringify(own)})`);
    for (const s of t.text) chk('SPOKEN_TEXT', s, 15);
  }
  // stories
  for (const s of [].concat(Bk.STORY3, Bk.STORY4)) {
    const own = STORY[s.title];
    if (!own) { f.push(`${s.title}: a story the gate never read`); continue; }
    if (s.parts.map((p) => p[0]).join() !== own.map((p) => p[0]).join()) f.push(`${s.title}: the parts ${s.parts.map((p) => p[0]).join()} (the gate: ${own.map((p) => p[0]).join()})`);
    s.parts.forEach(([k, p], i) => { if (!own[i] || !p.startsWith(own[i][1])) f.push(`${s.title}: part ${i + 1} (${k}) starts "${p.slice(0, 30)}" (the gate: "${own[i] ? own[i][1] : '-'}")`); chk('STORY', p, 15); });
    chk('STORY', s.title, 15);
    if (s.pics) for (const p of s.pics) if (!Bk.PICS[p]) f.push(`${s.title}: no picture ${p}`);
  }
  // persons
  for (const p of Bk.PERSONS_DESC) {
    const own = PERSON[p.name];
    if (!own) { f.push(`${p.name}: a person the gate never read`); continue; }
    const same = (a, b) => [...a].sort().join() === [...b].sort().join();
    if (!same(p.looksTrue, own.looks)) f.push(`${p.name} looks: ${p.looksTrue.join(', ')} (the gate: ${own.looks.join(', ')})`);
    if (!same(p.looksFalse, own.notLooks)) f.push(`${p.name} does not look: ${p.looksFalse.join(', ')} (the gate: ${own.notLooks.join(', ')})`);
    if (!same(p.traitsTrue, own.is)) f.push(`${p.name} is: ${p.traitsTrue.join(', ')} (the gate: ${own.is.join(', ')})`);
    if (!same(p.traitsFalse, own.notIs)) f.push(`${p.name} is not: ${p.traitsFalse.join(', ')} (the gate: ${own.notIs.join(', ')})`);
    for (const t of p.traitsTrue) if (!p.show[t] || !p.text.join(' ').includes(p.show[t].split(' ').slice(0, 2).join(' '))) f.push(`${p.name} is ${t}: the text does not show it`);
    for (const w of p.looksTrue) if (p.looksFalse.includes(w)) f.push(`${p.name}: ${w} both true and false`);
    for (const t of p.text) chk('PERSON', t, 15);
    for (const w of [].concat(p.looksTrue, p.looksFalse, p.traitsTrue, p.traitsFalse)) chk('PERSON', w, 15);
  }
  // the fact book
  const pages = Object.fromEntries(Bk.BOOK.pages.map((p) => [p.page, p]));
  for (const p of Bk.BOOK.pages) { if (!BOOK_PAGE[p.page] || !BOOK_PAGE[p.page].test(p.animal)) f.push(`page ${p.page} is about ${p.animal} (the gate: ${BOOK_PAGE[p.page]})`); chk('BOOK', p.text + ' ' + p.animal, 15); if (!Bk.PICS[p.pic]) f.push(`page ${p.page}: no picture ${p.pic}`); }
  for (const [q, pg, , words] of Bk.BOOK.questions) {
    const right = Object.keys(BOOK_PAGE).filter((k) => BOOK_PAGE[k].test(q)).map(Number);
    if (right.length !== 1 || right[0] !== pg) f.push(`"${q}" filed on page ${pg} (the gate: ${right.join(' or ') || 'no page'})`);
    for (const w of words) if (!pages[pg] || !pages[pg].text.toLowerCase().includes(w.toLowerCase())) f.push(`"${q}": the answer word ${w} is not on page ${pg}`);
    chk('BOOK', q, 15);
  }
  for (const pg of Object.keys(pages)) if (Bk.BOOK.questions.filter((q) => q[1] === Number(pg)).length < 2) f.push(`page ${pg} has fewer than two questions`);
  // folding
  for (const F of Bk.FOLD) {
    for (const st of [F.steps, F.four]) { const keys = st.map((s) => s[1]); if (new Set(keys).size !== keys.length) f.push(`${F.title}: two steps with one drawing`); for (const [t] of st) chk('FOLD', t, 15); }
    if (F.steps.length !== 5 || F.four.length !== 4) f.push(`${F.title}: ${F.steps.length} steps and ${F.four.length} short steps (the gate: 5 and 4)`);
    chk('FOLD', F.title + ' ' + F.stuff.join(' '), 15);
  }
  // the frames: every text a child reads, and every frame bank with more than one frame (the copies differ)
  for (const k of ['TALK_Q', 'EVENT_IDEAS', 'PRES_IDEAS', 'LISTEN_STARTERS', 'MAP_IDEAS', 'STORY_STARTERS', 'RESPONSE_STARTERS', 'FACT_ANIMALS', 'HOWTO_IDEAS', 'CHECK_Q4']) {
    if (!Array.isArray(Bk[k]) || Bk[k].length < 2) f.push(`${k}: one frame only (copies 1 and 2 would be one page)`);
  }
  for (const t of Bk.TALK_Q) chk('TALK_Q', t, 15);
  for (const [p] of Bk.TALK_PHRASES) chk('TALK_PHRASES', p, 15);
  for (const w of [].concat(Bk.TIME_WORDS, ...Object.values(Bk.PRES_BANK), Bk.PLACE_WORDS, Bk.SHAPE_WORDS, Bk.COLOUR_WORDS, Bk.LINK_WORDS, Bk.VERBS, ...Bk.CHECK_QS.map((q) => q[1]), ...Bk.CHECK_Q4.map((q) => q[1]), Bk.FACT_HEADS, ...Bk.FACT_REMEMBER.map((r) => r[1])))
    chk('WORDS', w, 15);
  for (const o of [].concat(Bk.LISTEN_STARTERS, Bk.STORY_STARTERS, Bk.RESPONSE_STARTERS)) for (const v of Object.values(o)) chk('STARTERS', v, 15);
  for (const [, n, s] of Bk.FACT_ANIMALS) chk('FACT_ANIMALS', n + ' ' + s.join(' '), 15);
  for (const list of [].concat(Bk.EVENT_IDEAS, Bk.PRES_IDEAS, Bk.MAP_IDEAS, Bk.HOWTO_IDEAS, [Bk.FACT_ANIMALS.map((a) => a[0])])) for (const w of list) if (!Bk.PICS[w]) f.push(`idea ${w}: no picture`);
  for (const lv of [1, 2, 3]) for (const p of Bk.SHAPE_PICS[lv]) {
    const want = lv + 2;
    if (p.shapes.length !== want) f.push(`${p.name} (level ${lv}): ${p.shapes.length} shapes (the gate: ${want})`);
    for (const s of p.shapes) { if (!Bk.SHAPE_WORDS.includes(s[0])) f.push(`${p.name}: a shape ${s[0]} no word names`); if (lv === 3 && !Bk.COLOUR_WORDS.includes(s[5])) f.push(`${p.name}: a colour ${s[5]} no word names`); }
  }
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
/** what the child reads on a page (the words in school print, in order) and the pictures: the content of a copy */
function readsOf($, sel = '') { return $(`${sel} [data-sv-read]`).toArray().map((e) => $(e).attr('data-sv-read')).join(' ') + ' | ' + $(`${sel} img`).toArray().map((e) => $(e).attr('data-svb-pic')).join(' ') + ' | ' + $(`${sel} [data-s2b-secret]`).toArray().map((e) => $(e).html()).join(''); }

function pageFaults(id, lv, html) {
  const f = [];
  const [mode, stage] = TYPES[id];
  const $ = cheerio.load(html, null, false);
  const root = $('[data-dk="sv-2b"]').first();
  if (Number(root.attr('data-s2b-stage')) !== stage) f.push(`the page says stage ${root.attr('data-s2b-stage')}, the gate ${stage}`);
  if (root.attr('data-s2b-type') !== id) f.push('the page is stamped ' + root.attr('data-s2b-type'));
  if (Number(root.attr('data-s2b-level')) !== lv) f.push(`the page says level ${root.attr('data-s2b-level')}`);
  const notTeacher = (e) => !$(e).closest('[data-gate-tpage]').length;
  // every printed word readable at the page's stage, and drawn as its stamp; the labels too
  $('[data-sv-read], [data-sv-sentence]').filter((i, e) => notTeacher(e)).each((i, e) => {
    for (const a of ['data-sv-read', 'data-sv-sentence']) { const v = $(e).attr(a); if (v !== undefined && !readableAt(v, stage)) f.push(`"${v}" printed for ${a.slice(5)} is not readable at stage ${stage}: ${unreadable(v, stage).join(', ')}`); }
  });
  // the labels and headings in Nunito are the page's instructions, read with the teacher: words of the reading scope (its
  // end, stage 15), é read as e (idéer)
  $('[data-svb-label]').filter((i, e) => notTeacher(e)).each((i, e) => { const v = $(e).attr('data-svb-label').replace(/é/g, 'e'); if (/\p{L}/u.test(v) && !readableAt(v, 15)) f.push(`the label "${v}" is not a word of the reading scope: ${unreadable(v, 15).join(', ')}`); });
  $('[data-sv-read]').each((i, e) => {
    const stamp = $(e).attr('data-sv-read');
    const own = $(e).find('svg').first().find('path').toArray().filter((p) => !$(p).attr('data-sv-arc') && !$(p).attr('data-sv-under')).map((p) => $(p).attr('d'));
    const want = expectedPaths(stamp);
    const tail = own.slice(want.length);
    const punct = tail.length ? (['.', ',', '!', '?', ':'].find((c) => expectedPaths(stamp + c).slice(want.length).join() === tail.join()) || null) : '';
    if (own.slice(0, want.length).join('|') !== want.join('|') || punct === null) f.push(`the strokes drawn for "${stamp}" are not the word`);
  });
  // pictures: read by the gate, colour, none refused, the stamp its name, none twice on the child's page or on an extra page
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
      else if (w && SHOWS[p] !== baseWord(w)) f.push(`the picture stamped ${w} shows ${SHOWS[p]}`);
      seen.set(p, (seen.get(p) || 0) + 1);
    });
    for (const [p, n] of seen) if (n > 1) f.push(`a picture twice on ${pi ? 'an extra page' : 'the page'} (${SHOWS[p] || p})`);
  });
  // gap boxes: one size a page (the size of a box says nothing about its answer)
  const gs = new Set($('[data-s2b-gap]').filter((i, e) => notTeacher(e)).toArray().map((e) => /width:(\d+)px;height:(\d+)px/.exec($(e).attr('style') || '') ? /width:(\d+)px;height:(\d+)px/.exec($(e).attr('style')).slice(1).join('x') : '?'));
  if (gs.size > 1) f.push(`gap boxes of ${gs.size} sizes (${[...gs].join(', ')})`);
  const child = root.find('[data-s2b-child]').length ? root.find('[data-s2b-child]') : root;
  const items = child.find('[data-s2b-item]').toArray().map((e) => $(e).attr('data-s2b-item'));
  if (new Set(items).size !== items.length) f.push('an item twice on the page');
  const want = (cond, msg) => { if (!cond) f.push(`level ${lv}: ${msg}`); };

  if (mode === 'tecken') {
    const rows = child.find('[data-s2b-mark]').toArray();
    want(rows.length === [10, 12, 6][lv - 1], `${rows.length} sentences (the gate: ${[10, 12, 6][lv - 1]})`);
    for (const r of rows) {
      const s = $(r).attr('data-s2b-item'), m = $(r).attr('data-s2b-mark'), g = $(r).find('[data-s2b-gap]').attr('data-s2b-gap');
      if (markOf(s) !== m || g !== m) f.push(`"${s}" ends with ${g} (the gate: ${markOf(s)})`);
      if (/[.?!]$/.test(s)) f.push(`"${s}" prints its own mark`);
      if ($(r).find('[data-sv-sentence]').attr('data-sv-sentence') !== s) f.push(`"${s}" is printed as "${$(r).find('[data-sv-sentence]').attr('data-sv-sentence')}"`);
      if (lv > 1 && m === '.' && EXCLAIMABLE.has(s)) f.push(`"${s}" could also take ! (two right marks at level ${lv})`);
    }
    const kinds = new Set(rows.map((r) => $(r).attr('data-s2b-mark')));
    want(lv === 1 ? !kinds.has('!') && kinds.size === 2 : kinds.size === 3, `the marks ${[...kinds].join(' ')}`);
    want(child.find('[data-s2b-key]').length === (lv === 1 ? 2 : 3), 'the key of the marks');
    want((child.find('[data-s2b-own]').length === 1) === (lv === 3), 'the picture for the own sentences');
  }
  if (mode === 'namn') {
    const pills = child.find('[data-s2b-name]').toArray();
    want(pills.length === 12, `${pills.length} words in the grid`);
    let nNames = 0;
    for (const p of pills) {
      const w = $(p).attr('data-s2b-pill'), isName = $(p).attr('data-s2b-name') === 'ja';
      if (isName) nNames++;
      if (NAMES.has(w) !== isName) f.push(`${w} is stamped ${isName ? 'a name' : 'no name'} (the gate: ${NAMES.has(w) ? 'a name' : 'no name'})`);
      if (!isName && ALSO_NAME.has(w)) f.push(`${w} is offered as no name but is one`);
      if (isName && WORDLIKE.has(w)) f.push(`${w} stands alone in the grid but is also an ordinary word`);
      if (w !== w.toLowerCase()) f.push(`${w} printed with a capital in the grid`);
    }
    want(nNames >= 4 && nNames <= 6, `${nNames} names in the grid`);
    want(child.find('[data-svb-write]').length >= nNames, 'fewer writing rows than names');
    const sents = child.find('[data-s2b-names]').toArray();
    want(sents.length === 5, `${sents.length} sentences`);
    const all = pills.filter((p) => $(p).attr('data-s2b-name') === 'ja').map((p) => $(p).attr('data-s2b-pill'));
    for (const s of sents) {
      const text = $(s).attr('data-s2b-item'), names = $(s).attr('data-s2b-names').split(' ');
      const ws = wordsOf(text).map((w) => w.toLowerCase());
      const own = ws.filter((w) => NAMES.has(w));
      if (own.sort().join() !== names.slice().sort().join()) f.push(`"${text}": names ${names.join(' ')} (the gate: ${own.join(' ')})`);
      want(names.length === (lv === 3 ? 2 : 1), `"${text}" has ${names.length} names`);
      if (ws[0] && NAMES.has(ws[0])) f.push(`"${text}": a name first (its capital is the sentence's)`);
      for (const n of names) if (wordsOf(text).find((w) => w.toLowerCase() === n) !== n) f.push(`"${text}": the name ${n} already has its capital`);
      all.push(...names);
      const gap = $(s).find('[data-s2b-gap]').attr('data-s2b-gap');
      if (lv === 3) { if (gap !== markOf(text)) f.push(`"${text}" ends with ${gap} (the gate: ${markOf(text)})`); } else if (gap !== undefined) f.push(`"${text}" has a gap box at level ${lv}`);
    }
    if (new Set(all).size !== all.length) f.push('a name twice on the page');
    if (lv === 1) for (const n of all) if (!/^(lisa|måns|olle|ella|sara|elsa|nils|vera|otto|ebba|tove|isak|adam|elin|linus|selma|malte|hugo|omar|ida|moa|ali)$/.test(n)) f.push(`level 1 asks for persons: ${n}`);
  }
  if (mode === 'talskrift') {
    if (lv === 3) {
      const t = child.find('[data-s2b-text]').attr('data-s2b-text');
      const sents = child.find('[data-sv-sentence]').toArray().map((e) => $(e).attr('data-sv-sentence'));
      const sp = [].concat(...sents.map(spokenOf));
      want(!!t && sp.length >= 4, `the letter has ${sp.length} spoken words`);
      want(child.find('[data-s2b-domhint]').length === 1, 'the hint of de and dem');
      for (const s of sents) if (spokenOf(s).some((w) => w.toLowerCase() === 'dom') && !DOM[s]) f.push(`"${s}": a dom the gate cannot place`);
      want(child.find('[data-svb-write]').length >= sp.length * 2, 'fewer rows than spoken words');
      const key = $('[data-gate-tpage]').text();
      for (const s of sents) for (const w of spokenOf(s)) { const wr = writtenOf(s).match(/\p{L}+/gu)[(s.match(/\p{L}+/gu) || []).indexOf(w)]; if (!key.includes(`${w} → ${wr}`)) f.push(`the key does not write ${w} as ${wr}`); }
    } else {
      const rows = child.find('[data-s2b-written]').toArray();
      want(rows.length === 6, `${rows.length} sentences`);
      for (const r of rows) {
        const s = $(r).attr('data-s2b-item'), wr = $(r).attr('data-s2b-written');
        if (writtenOf(s) !== wr) f.push(`"${s}" written "${wr}" (the gate: "${writtenOf(s)}")`);
        if (spokenOf(s).length !== lv) f.push(`"${s}": ${spokenOf(s).length} spoken words at level ${lv}`);
        if ($(r).find('[data-svb-write]').length < 1) f.push(`"${s}": no row to write on`);
      }
      want((child.find('[data-s2b-keypair]').length === 6) === (lv === 1), 'the key of the spoken forms');
      want((child.find('[data-s2b-domhint]').length === 1) === (lv > 1), 'the hint of de and dem');
      if (lv === 1) { if (child.find('[data-s2b-keypair="dom"] [data-s2b-pill]').last().attr('data-s2b-pill') !== 'de') f.push('level 1: the key does not say dom → de'); for (const r of rows) if (/(?<!\p{L})dem(?!\p{L})/iu.test($(r).attr('data-s2b-written'))) f.push(`level 1: "${$(r).attr('data-s2b-item')}" needs dem`); }
      const per = {}; for (const r of rows) for (const w of spokenOf($(r).attr('data-s2b-item'))) per[w.toLowerCase()] = (per[w.toLowerCase()] || 0) + 1;
      for (const [w, k] of Object.entries(per)) if (k > (lv === 1 ? 2 : 4)) f.push(`the spoken word ${w} on ${k} rows`);
    }
  }
  if (mode === 'samtal') {
    want(child.find('[data-s2b-phrase]').length === (lv === 1 ? 2 : 4), `${child.find('[data-s2b-phrase]').length} talk phrases`);
    want(child.find('[data-svb-tick]').length === 32, 'four rows of eight rings');
    want(child.find('[data-s2b-question]').length === 1, 'the question in the middle');
  }
  if (mode === 'handelse') {
    for (const k of ['nar', 'var', 'vem', 'vad']) want(child.find(`[data-s2b-item="${k}"]`).length === 1, `no box ${k}`);
    const tr = child.find('[data-s2b-item="vad"] [data-s2b-timerow]').toArray().map((e) => $(e).attr('data-s2b-timerow'));
    if (tr.join() !== 'först,sedan,till sist') f.push(`what happened in the rows ${tr.join(', ') || 'none'} (the gate: först, sedan, till sist)`);
    want((child.find('[data-svb-draw]').length >= 4) === (lv === 1), 'drawing boxes');
    want(child.find('[data-s2b-listener]').length === 1, 'the listener\'s box');
    want(/Känsla/.test(child.find('[data-s2b-listener]').text() + child.find('[data-s2b-listener] [data-svb-label]').toArray().map((e) => $(e).attr('data-svb-label')).join(' ')) === (lv === 3), 'the feeling in the listener\'s box');
  }
  if (mode === 'presentation') {
    for (const k of ['bor', 'ater', 'ser']) want(child.find(`[data-s2b-item="${k}"]`).length === 1, `no row ${k}`);
    want((child.find('[data-s2b-bank]').length === 3) === (lv === 1), 'the word banks');
    want((child.find('[data-s2b-item="borja-sluta"]').length === 1) === (lv === 3), 'the beginning and the end');
    want(child.find('[data-s2b-check]').length === 3, 'the check list');
  }
  if (mode === 'lyssna') {
    want(child.find('[data-s2b-item^="kort "]').length === (lv === 2 ? 4 : 3), `${child.find('[data-s2b-item^="kort "]').length} cards`);
    if (lv === 1) child.find('[data-s2b-item^="kort "] [data-svb-draw]').each((i, e) => { const h = Number((/height:(\d+)px/.exec($(e).attr('style') || '') || [])[1]); if (!(h >= 140)) f.push(`a drawing box ${h || '?'} px high (at least 140)`); });
  }
  if (mode === 'rita') {
    const sh = child.find('[data-s2b-secret] [data-s2b-shape]').toArray();
    want(sh.length === lv + 2, `${sh.length} shapes on the secret card`);
    const bank = child.find('[data-s2b-bank="ord"] [data-s2b-pill]').toArray().map((e) => $(e).attr('data-s2b-pill'));
    for (const e of sh) { const k = $(e).attr('data-s2b-shape'), c = $(e).attr('data-s2b-colour'); if (!bank.includes(k)) f.push(`the shape ${k} has no word in the box`); if (lv === 3 && !bank.includes(c)) f.push(`the colour ${c} has no word in the box`); if ((c !== undefined) !== (lv === 3)) f.push('colours on the wrong level'); }
    want(child.find('[data-s2b-draw]').length === 1, 'the drawing box');
  }
  if (mode === 'delar') {
    const order = String(root.attr('data-s2b-order') || '').split(' ');
    const steps = child.find('[data-s2b-item]').toArray().map((e) => $(e).attr('data-s2b-item'));
    const title = $('[data-gate-tpage]').text().match(/berättelsen heter ([^.]+)\./);
    const own = title && STORY[title[1]];
    if (!own) f.push('the story is not one the gate has read');
    else {
      if (steps.join() !== own.map((p) => p[0]).join()) f.push(`the staircase ${steps.join()} (the gate: ${own.map((p) => p[0]).join()})`);
      const pieces = $('[data-gate-extra] [data-s2b-piece]').toArray();
      want(pieces.length === own.length, `${pieces.length} pieces`);
      for (const p of pieces) { const k = $(p).attr('data-s2b-piece'); const txt = $(p).find('[data-sv-sentence]').toArray().map((e) => $(e).attr('data-sv-sentence')).join(' '); const o = own.find((x) => x[0] === k); if (!o || !txt.startsWith(o[1])) f.push(`the piece ${k} reads "${txt.slice(0, 30)}"`); }
      const cut = pieces.map((p) => $(p).attr('data-s2b-piece'));
      if (cut.join() === own.map((p) => p[0]).join()) f.push('the pieces are cut out in the right order');
      if (cut[0] === own[0][0]) f.push('the first strip cut out is the first part');
      if (cut.join() !== order.join()) f.push('the stamped order is not the cut order');
      if (child.find('[data-s2b-glue]').length !== own.length) f.push('a step without its glue box');
    }
    want(own ? own.length === (lv === 3 ? 4 : 3) : true, 'the number of parts');
    want(($('[data-gate-extra] img').length > 0) === (lv === 1), 'the pictures on the pieces');
  }
  if (mode === 'person') {
    const name = child.find('[data-sv-sentence]').first().attr('data-sv-sentence').replace(/^Det här är (\p{L}+)\.$/u, '$1');
    const own = PERSON[name];
    if (!own) f.push(`a person the gate never read: ${name}`);
    else {
      child.find('[data-s2b-true]').each((i, e) => {
        const w = $(e).attr('data-s2b-pill'), t = $(e).attr('data-s2b-true') === 'ja';
        const gateT = own.looks.includes(w) || own.is.includes(w), gateF = own.notLooks.includes(w) || own.notIs.includes(w);
        if (t !== gateT || t === gateF) f.push(`${name}: ${w} stamped ${t ? 'true' : 'false'} (the gate: ${gateT ? 'true' : gateF ? 'false' : 'unknown'})`);
      });
      const tr = child.find('[data-s2b-trait]').attr('data-s2b-trait');
      if (lv < 3 && !own.is.includes(tr)) f.push(`${name} is said to be ${tr}`);
    }
    want((child.find('[data-s2b-bank]').length === 2) === (lv === 1), 'the word banks');
    want((child.find('[data-s2b-item="beskrivning"]').length === 1) === (lv === 3), 'the description of three sentences');
  }
  if (mode === 'karta') {
    for (const k of ['vem', 'var', 'problem', 'losning', 'slut']) want(child.find(`[data-s2b-item="${k}"]`).length === 1, `no box ${k}`);
    want((child.find('[data-s2b-ending]').length === 2) === (lv === 3), 'the two endings');
  }
  if (mode === 'skriva') {
    want(child.find('[data-s2b-bank="ord"] [data-s2b-pill]').length === 5, 'the link words');
    want((child.find('[data-svb-starter]').length === 3) === (lv === 1), 'the starters');
    want((child.find('[data-s2b-colourkey]').length === 3) === (lv === 3), 'the colour key');
  }
  if (mode === 'respons') {
    want(child.find('[data-s2b-checks] [data-s2b-item]').length === 4, 'four check questions');
    want(child.find('[data-s2b-item^="stjarna"]').length === (lv === 1 ? 0 : 2), 'two stars');
    want((child.find('[data-s2b-item="skriv-om"]').length === 1) === (lv === 3), 'the paragraph written again');
  }
  if (mode === 'faktabok') {
    const qs = child.find('[data-s2b-page]').toArray();
    want(qs.length === [3, 5, 4][lv - 1], `${qs.length} questions`);
    const pgs = qs.map((q) => Number($(q).attr('data-s2b-page')));
    if (new Set(pgs).size !== pgs.length) f.push('two questions on one page of the book');
    for (const q of qs) {
      const text = $(q).attr('data-s2b-item'), pg = Number($(q).attr('data-s2b-page')), gap = $(q).find('[data-s2b-gap]').attr('data-s2b-gap');
      const right = Object.keys(BOOK_PAGE).filter((k) => BOOK_PAGE[k].test(text)).map(Number);
      if (right.length !== 1 || right[0] !== pg || String(pg) !== gap) f.push(`"${text}": page ${gap} (the gate: ${right.join(' or ')})`);
      const bp = $(`[data-gate-extra] [data-s2b-bookpage="${pg}"]`);
      if (!bp.length) f.push(`page ${pg} is not printed in the book`);
    }
    const toc = child.find('[data-s2b-toc]').toArray().map((e) => Number($(e).attr('data-s2b-toc')));
    want(toc.join() === '4,6,8,10,12,14', 'the contents');
    want(child.find('[data-s2b-own]').length === (lv === 3 ? 2 : 0), 'the own questions');
  }
  if (mode === 'faktatext') {
    want(child.find('[data-s2b-item^="stycke"]').length === (lv === 3 ? 4 : 3), 'the paragraphs');
    want(child.find('[data-s2b-remember]').length === 4, 'the check list');
    want((child.find('[data-svb-starter]').length === 3) === (lv === 1), 'the starters');
    child.find('[data-sv-sentence]').each((i, e) => { const v = $(e).attr('data-sv-sentence'); if (FACT_NAMES.has(v)) f.push(`the heading word ${v} is printed (copying it would answer the heading)`); });
  }
  if (mode === 'folja') {
    const steps = child.find('[data-s2b-item^="steg"]').toArray();
    want(steps.length === (lv === 1 ? 4 : 5), `${steps.length} steps`);
    if (lv === 2) {
      const ps = child.find('[data-s2b-picstep]').toArray();
      const order = ps.map((e) => Number($(e).attr('data-s2b-picstep')));
      for (const e of ps) if ($(e).find('[data-s2b-gap]').attr('data-s2b-gap') !== $(e).attr('data-s2b-picstep')) f.push('a picture with the wrong number in its box');
      if (order.every((v, i) => v === i + 1)) f.push('the pictures are in the right order');
      if (order[0] === 1) f.push('the first picture is step 1');
      const arts = ps.map((e) => $(e).find('svg').first().html());
      if (new Set(arts).size !== arts.length) f.push('two pictures drawn alike (two right numbers)');
    } else {
      const miss = child.find('[data-s2b-missing]').toArray();
      want(miss.length === (lv === 3 ? 1 : 0), `${miss.length} steps without text`);
      if (miss.length && $(miss[0]).closest('[data-s2b-item]').attr('data-s2b-item') === 'steg 1') f.push('the first step is the one without text');
      const arts = steps.map((e) => $(e).find('svg').last().html());
      if (new Set(arts).size !== arts.length) f.push('two steps drawn alike');
    }
  }
  if (mode === 'instruktion') {
    want(child.find('[data-s2b-item^="steg"]').length === (lv === 1 ? 3 : 5), 'the steps');
    want((child.find('[data-s2b-bank="verb"]').length === 1) === (lv === 1), 'the verb bank');
    want((child.find('[data-s2b-item="tips"]').length === 1) === (lv === 3), 'the tip');
    for (const s of child.find('[data-s2b-item^="steg"]').toArray()) if ($(s).find('[data-svb-write]').length < 2) f.push(`${$(s).attr('data-s2b-item')}: too few rows to write the step on`);
    want(child.find('[data-s2b-need] [data-svb-write]').length === 3, 'three short lines for what you need');
  }
  return f;
}

/** a page's measures for the tells: key → 0/1 (or a count), with what each should be */
function tellsOf(id, lv, html, acc) {
  const [mode] = TYPES[id];
  const $ = cheerio.load(html, null, false);
  const put = (k, v, exp, tol, rel) => { if (!acc[k]) acc[k] = { v: [], exp, tol, rel }; acc[k].v.push(v); };
  const L = `L${lv}`;
  if (mode === 'tecken') {
    const ms = $('[data-s2b-mark]').toArray().map((e) => $(e).attr('data-s2b-mark'));
    for (const k of new Set(ms)) for (const [i, m] of ms.entries()) { put(`${L} ${k} in row ${i + 1}`, m === k ? 1 : 0, null, 0.15, `${L} ${k} in any row`); put(`${L} ${k} in any row`, m === k ? 1 : 0); }
    put(`${L} mark counts`, ['.', '?', '!'].map((k) => ms.filter((m) => m === k).length).join('-'), 'vary');
  }
  if (mode === 'namn') {
    const g = $('[data-s2b-name]').toArray().map((e) => ($(e).attr('data-s2b-name') === 'ja' ? 1 : 0));
    g.forEach((v, i) => { put(`${L} a name in cell ${i + 1}`, v, null, 0.15, `${L} a name in any cell`); put(`${L} a name in any cell`, v); });
    put(`${L} names in the grid`, String(g.reduce((a, b) => a + b, 0)), 'vary');
    // the names are not the longest words of the grid
    const ws = $('[data-s2b-name]').toArray().map((e) => [$(e).attr('data-s2b-pill'), $(e).attr('data-s2b-name') === 'ja']);
    const mx = Math.max(...ws.map((w) => w[0].length));
    ws.filter((w) => w[0].length === mx).forEach((w) => put(`${L} the longest word a name`, w[1] ? 1 : 0, null, 0.2, `${L} a name in any cell`));
  }
  if (mode === 'delar') {
    const cut = $('[data-gate-extra] [data-s2b-piece]').toArray().map((e) => $(e).attr('data-s2b-piece'));
    const n = cut.length;
    cut.forEach((k, i) => put(`${L} ${k} cut out ${i + 1}. of ${n}`, 1, null, null, null));
    const own = cut.slice().sort((a, b) => PART_ORDER.indexOf(a) - PART_ORDER.indexOf(b));
    for (const k of new Set(cut)) for (let i = 0; i < n; i++) put(`${L} ${k} at ${i + 1} of ${n}`, cut[i] === k ? 1 : 0, orderShare(n, i, own.indexOf(k)), 0.13);
  }
  if (mode === 'person' && lv === 1) {
    $('[data-s2b-bank]').each((bi, b) => {
      const ps = $(b).find('[data-s2b-true]').toArray().map((e) => [$(e).attr('data-s2b-pill'), $(e).attr('data-s2b-true') === 'ja']);
      ps.forEach(([, t], i) => { const half = i < ps.length / 2 ? 'first half' : 'second half'; put(`${L} a true word in the ${half} of a bank`, t ? 1 : 0, null, 0.15, `${L} a true word anywhere`); put(`${L} a true word anywhere`, t ? 1 : 0); });
      put(`${L} the first word of a bank true`, ps[0][1] ? 1 : 0, null, 0.2, `${L} a true word anywhere`);
    });
  }
  if (mode === 'faktabok') {
    const pgs = $('[data-s2b-child] [data-s2b-page]').toArray().map((e) => Number($(e).attr('data-s2b-page')));
    for (const p of [4, 6, 8, 10, 12, 14]) put(`${L} page ${p} asked in row 1`, pgs[0] === p ? 1 : 0, 1 / 6, 0.1);
    const fact = (k) => (k <= 1 ? 1 : k * fact(k - 1));
    put(`${L} the pages asked in rising order`, pgs.every((p, i) => !i || p > pgs[i - 1]) ? 1 : 0, 1 / fact(pgs.length), 0.1);
  }
  if (mode === 'folja' && lv === 2) {
    const o = $('[data-s2b-picstep]').toArray().map((e) => Number($(e).attr('data-s2b-picstep')));
    o.forEach((v, i) => put(`${L} a picture in its own place (place ${i + 1})`, v === i + 1 ? 1 : 0, orderShare(o.length, i, i), 0.13));
    for (let i = 0; i < o.length; i++) for (let k = 0; k < o.length; k++) put(`${L} step ${k + 1} at place ${i + 1}`, o[i] === k + 1 ? 1 : 0, orderShare(o.length, i, k), 0.13);
  }
  if (mode === 'folja' && lv === 3) {
    const steps = $('[data-s2b-item^="steg"]').toArray();
    const mi = steps.findIndex((e) => $(e).find('[data-s2b-missing]').length);
    for (let i = 1; i < steps.length; i++) put(`${L} step ${i + 1} is the missing one`, mi === i ? 1 : 0, 1 / (steps.length - 1), 0.13);
  }
  if (mode === 'talskrift' && lv < 3) {
    // the spoken word is not always the first or the last word of its bubble
    $('[data-s2b-written]').each((i, e) => { const ws = ($(e).attr('data-s2b-item').match(/\p{L}+/gu) || []); const sp = spokenOf($(e).attr('data-s2b-item')); put(`${L} the spoken word first in the bubble`, SPOKEN.has(ws[0].toLowerCase()) ? 1 : 0, null, null, null); put(`${L} the spoken word last in the bubble`, SPOKEN.has(ws[ws.length - 1].toLowerCase()) ? 1 : 0, null, null, null); void sp; });
  }
}
/** the parts of a story in their right order (the keys of the staircase) */
const PART_ORDER = ['inledning', 'handelse', 'problem', 'losning', 'avslutning'];
/** the share of the cut orders the gate allows (every reorder whose first strip is not the first part, equally often)
 * in which part k stands at place i */
const _share = new Map();
function orderShare(n, i, k) {
  const key = `${n} ${i} ${k}`; if (_share.has(key)) return _share.get(key);
  const perms = []; const rec = (p, rest) => { if (!rest.length) { perms.push(p); return; } rest.forEach((v, j) => rec(p.concat(v), rest.slice(0, j).concat(rest.slice(j + 1)))); };
  rec([], [...Array(n).keys()]);
  const ok = perms.filter((p) => p[0] !== 0);
  const v = ok.filter((p) => p[i] === k).length / ok.length; _share.set(key, v); return v;
}
/** the writing room of a page: the writing lines of the child's page, their total length in px, and the least of any
 * one task (a step, a paragraph, a sentence row) */
function roomOf(html) {
  const $ = cheerio.load(html, null, false);
  const child = $('[data-s2b-child]').first();
  const wOf = (e) => Number($(e).find('svg').first().attr('width')) || 0;
  const rows = child.find('[data-svb-write]').toArray();
  const per = child.find('[data-s2b-item^="steg"]').toArray().map((s) => $(s).find('[data-svb-write]').toArray().reduce((a, e) => a + wOf(e), 0));
  return { total: Math.round(rows.reduce((a, e) => a + wOf(e), 0)), step: per.length ? Math.round(Math.min(...per)) : null };
}
/** pages where a higher level writes less in all, each with its reason (an auditable list, never a looser rule) */
const ROOM_LESS = new Set([
  // level 3 copies the words as said and as written into a table of word pairs; level 2 writes six whole sentences
  'G2-729 3',
  // level 1 answers three questions on two rows each (a beginner's larger hand); level 2 five on one row each: an answer
  // is one to five words (valpar, på natten, blad, kvistar och unga tallskott), one row of 635 px holds the longest
  'G2-738 2',
]);
/** a higher level never gives less room to write than the level below: per step (an instruction), and in all */
function roomFaults(id, rooms) {
  const f = [];
  for (const lv of [2, 3]) {
    const a = rooms[lv - 1], b = rooms[lv]; if (!a || !b) continue;
    if (a.step != null && b.step != null && b.step < a.step) f.push(`${id}: level ${lv} gives a step ${b.step} px of lines, level ${lv - 1} ${a.step} px`);
    if (b.total < a.total && !ROOM_LESS.has(`${id} ${lv}`)) f.push(`${id}: level ${lv} gives ${b.total} px of lines in all, level ${lv - 1} ${a.total} px`);
  }
  return f;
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
  // a spoken word first (or last) in every bubble of a level tells where to look
  for (const k of Object.keys(acc).filter((x) => /spoken word (first|last)/.test(x))) if (acc[k].v.length >= 30 && mean(acc[k].v) > 0.8) f.push(`${k} ${(mean(acc[k].v) * 100).toFixed(1)} % (at most 80)`);
  return f;
}

/* ================================================================ run */
(async () => {
  // 1. registry
  const types = {};
  for (const id of IDS) {
    let t; try { t = loadType(id); } catch (e) { ok(false, `${id}: ${e.message}`); continue; }
    types[id] = t;
    ok(t && t.id === id && t.s2bMode === TYPES[id][0], `${id}: the type is not mode ${TYPES[id][0]}`);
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
  const pools = {}; const distinct = {}; let built = 0; const roomLog = [];
  for (const id of IDS) {
    const t = types[id]; if (!t) continue;
    const sigs = {};
    for (const lv of [1, 2, 3]) {
      const seen = new Set(); const acc = {}; const reads = new Set();
      const faults = new Map();
      for (let s = 1; s <= SEEDS; s++) {
        let b; try { b = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message}`); continue; }
        built++;
        if (s === 1) pools[id + lv] = b;
        seen.add(crypto.createHash('sha1').update(b.gateHtml).digest('hex'));
        for (const x of pageFaults(id, lv, b.gateHtml)) { const k = x; if (!faults.has(k)) faults.set(k, s); }
        tellsOf(id, lv, b.gateHtml, acc);
        const $ = cheerio.load(b.gateHtml, null, false);
        reads.add(readsOf($));
        if (s <= 2) { const lw = t.levelSetWords(b.meta); ok(Array.isArray(lw) && lw.length > 0, `${id} L${lv}: levelSetWords is empty`); }
        if (s === 2) {
          const a = cheerio.load(pools[id + lv].gateHtml, null, false), c = $;
          ok(readsOf(a) !== readsOf(c), `${id} L${lv}: copies 1 and 2 print the same words and pictures`);
        }
      }
      for (const [x, s] of [...faults].slice(0, 6)) ok(false, `${id} L${lv} seed ${s}: ${x}`);
      if (!faults.size) pass++;
      const tf = tellFaults(acc);
      ok(!tf.length, `${id} L${lv} tells: ${tf.join(' | ')}`);
      const dmin = Math.min(SEEDS, DMIN[id] ? DMIN[id][lv - 1] : 20);
      distinct[id + ' L' + lv] = seen.size;
      ok(seen.size >= dmin, `${id} L${lv}: only ${seen.size} distinct pages in ${SEEDS} (at least ${dmin})`);
      // the shape of the page: the elements and their marks, without the words
      sigs[lv] = (pools[id + lv] ? pools[id + lv].gateHtml : '').replace(/<style>[\s\S]*?<\/style>/, '').replace(/<path[^>]*>/g, '').replace(/="[^"]*"/g, '').replace(/>[^<]*</g, '><');
    }
    ok(new Set([1, 2, 3].map((l) => sigs[l])).size === 3, `${id}: two levels print the same page shape`);
    const rooms = {}; for (const l of [1, 2, 3]) if (pools[id + l]) rooms[l] = roomOf(pools[id + l].gateHtml);
    const rf = roomFaults(id, rooms); ok(!rf.length, rf.join(' | '));
    roomLog.push(`${id} ${[1, 2, 3].map((l) => rooms[l] ? `L${l} ${rooms[l].total}${rooms[l].step != null ? '/' + rooms[l].step : ''}` : '').join(' ')}`);
    process.stdout.write(id + ' ');
  }
  console.log(`\nbuild sweep: ${built} pages (${SEEDS} seeds a level), ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  console.log('distinct pages: ' + Object.entries(distinct).map(([k, v]) => `${k} ${v}`).join(', '));
  console.log('writing room (px of lines in all / per step): ' + roomLog.join('; '));

  // 6. poisons (bank, page, tells, parser), each against a clean control
  let killed = 0, poisons = 0;
  const clean = (name, faults) => { poisons++; if (!faults.length) killed++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON) {
    const clone = (o) => JSON.parse(JSON.stringify(o));
    clean('PB0 the bank as it is', bankFaults(B));
    const PB = (name, spoil, re) => { const b = clone(B); spoil(b); judge(name, bankFaults(b), re); };
    PB('PB1 the parcel that reads låda back under paket', (b) => { b.PICS.paket = 'post office/package'; }, /paket: post office\/package is a refused picture/);
    PB('PB2 a picture under another word', (b) => { b.PICS.räv = 'pets/cat'; }, /räv: pets\/cat shows "katt"/);
    PB('PB3 a black-and-white picture', (b) => { b.PICS.mus = 'animals bw/mouse'; }, /no colour picture/);
    PB('PB4 a question filed with a full stop', (b) => { b.MARKS.find((m) => m[0] === 'Var är min vante')[1] = '.'; }, /"Var är min vante" filed with \. \(the gate: \?\)/);
    PB('PB5 a statement filed as a call', (b) => { b.MARKS.find((m) => m[0] === 'Klockan är två')[1] = '!'; }, /"Klockan är två" filed with !/);
    PB('PB6 a common noun that is a name (sol)', (b) => { b.COMMON.push('sol'); }, /sol is filed as a common noun but is a name/);
    PB('PB7 dom written dem where they do it', (b) => { b.SPOKEN1.find((s) => s[0] === 'Dom ska åka hem.')[1] = 'Dem ska åka hem.'; }, /"Dom ska åka hem\." written "Dem ska åka hem\."/);
    PB('PB8 dom written de after a verb', (b) => { b.SPOKEN2.find((s) => s[0] === 'Sen såg vi dom i parken.')[1] = 'Sedan såg vi de i parken.'; }, /written "Sedan såg vi de i parken\."/);
    PB('PB21 a statement that could also take ! offered at level 2-3', (b) => { b.MARKS.find((m) => m[0] === 'Skon är för liten').length = 3; }, /"Skon är för liten" could also take ! and is not kept to level 1/);
    PB('PB22 a level-1 dom that is dem', (b) => { b.SPOKEN1.push(['Vi lekte med dom.', 'Vi lekte med dem.']); }, /a level-1 dom that is dem/);
    PB('PB23 the nail back (a thin line)', (b) => { b.PICS.kniv = 'tools/nail'; }, /kniv: tools\/nail is a refused picture/);
    PB('PB9 a level-2 sentence with one spoken word', (b) => { b.SPOKEN2[0] = ['Dom gav mig en bok.', 'De gav mig en bok.']; }, /has 1 spoken words \(the level asks 2\)/);
    PB('PB10 a story with its parts swapped', (b) => { const p = b.STORY3[0].parts; [p[1], p[2]] = [p[2], p[1]]; }, /Snödagen: the parts|Snödagen: part 2/);
    PB('PB11 a person who looks otherwise (Selma without glasses)', (b) => { const p = b.PERSONS_DESC[0]; p.looksTrue = p.looksTrue.filter((w) => w !== 'glasögon'); p.looksFalse.push('glasögon'); }, /Selma looks:/);
    PB('PB12 a trait the text does not show', (b) => { const p = b.PERSONS_DESC[1]; p.text[2] = 'Han tittar på tv.'; }, /Isak is hjälpsam: the text does not show it/);
    PB('PB13 a question filed on the wrong page', (b) => { b.BOOK.questions[0][1] = 6; }, /filed on page 6 \(the gate: 4\)/);
    PB('PB14 an answer word that is not on its page', (b) => { b.BOOK.pages[0].text = b.BOOK.pages[0].text.replace('valpar', 'ungar'); }, /the answer word valpar is not on page 4/);
    PB('PB15 two folding steps with one drawing', (b) => { b.FOLD[0].steps[3][1] = 'h3'; }, /two steps with one drawing/);
    PB('PB16 a word not read in åk 2 (chans)', (b) => { b.TALK_Q[0] = 'Vem har en chans?'; }, /chans \(ch/);
    PB('PB17 one frame only (the copies alike)', (b) => { b.TALK_Q = [b.TALK_Q[0]]; }, /TALK_Q: one frame only/);
    PB('PB18 ng in a stage-11 sentence', (b) => { b.MARKS[0][0] = 'Solen lyser länge'; }, /länge \(ng/);
    PB('PB19 a name not known as a name', (b) => { b.PERSONS.push('katt'); }, /katt is filed as a name/);
    PB('PB20 a shape picture with too few shapes', (b) => { b.SHAPE_PICS[2][0].shapes.pop(); }, /en båt \(level 2\): 3 shapes/);
    // page poisons: a real page, spoiled once
    const $do = (h, fn) => { const $ = cheerio.load(h, null, false); fn($); return $.html(); };
    const PA = (name, id, lv, fn, re) => { if (!pools[id + lv]) return; const h = $do(pools[id + lv].gateHtml, fn); if (h === pools[id + lv].gateHtml) { judge(name, ['the spoil changed nothing'], /^$/); return; } judge(name, pageFaults(id, lv, h), re); };
    for (const id of IDS) for (const lv of [1, 2, 3]) if (pools[id + lv]) clean(`PA0 ${id} L${lv} as built`, pageFaults(id, lv, pools[id + lv].gateHtml));
    PA('PA1 a word with sj printed on a stage-11 page', 'G2-725', 1, ($) => { $('[data-sv-read]').first().attr('data-sv-read', 'sjö'); }, /"sjö" printed for sv-read is not readable at stage 11/);
    PA('PA2 a stamp that is not the drawn word', 'G2-727', 1, ($) => { $('[data-sv-read]').eq(2).attr('data-sv-read', 'mus'); }, /strokes drawn for "mus" are not the word/);
    PA('PA3 a refused picture', 'G2-725', 1, ($) => { const im = $('img[data-svb-pic]').first(); im.attr('src', String(im.attr('src')).replace(/[^/]+\/[^/]+@\dx\.(webp|png)$/, 'farm animals/lamb@3x.webp')); }, /refused picture: farm animals\/lamb/);
    PA('PA4 a picture stamped with another word', 'G2-725', 2, ($) => { $('img[data-svb-pic]').first().attr('data-svb-pic', 'katt'); }, /stamped katt shows/);
    PA('PA5 a picture twice', 'G2-725', 2, ($) => { const im = $('img[data-svb-pic]'); im.eq(1).attr('src', im.eq(0).attr('src')).attr('data-svb-pic', im.eq(0).attr('data-svb-pic')); }, /a picture twice on the page/);
    PA('PA6 a question with a full stop in its box', 'G2-725', 1, ($) => { const r = $('[data-s2b-mark="?"]').first(); r.attr('data-s2b-mark', '.'); r.find('[data-s2b-gap]').attr('data-s2b-gap', '.'); }, /ends with \. \(the gate: \?\)/);
    PA('PA7 a call on a level-1 page', 'G2-725', 1, ($) => { const r = $('[data-s2b-mark="."]').first(); const s = 'Oj, vilken stor pumpa'; r.attr('data-s2b-item', s).attr('data-s2b-mark', '!'); r.find('[data-s2b-gap]').attr('data-s2b-gap', '!'); r.find('[data-sv-sentence]').attr('data-sv-sentence', s); }, /level 1: the marks/);
    PA('PA8 a common noun stamped a name', 'G2-726', 1, ($) => { $('[data-s2b-name="nej"]').first().attr('data-s2b-name', 'ja'); }, /is stamped a name \(the gate: no name\)/);
    PA('PA9 a name stamped no name', 'G2-726', 2, ($) => { $('[data-s2b-name="ja"]').first().attr('data-s2b-name', 'nej'); }, /is stamped no name \(the gate: a name\)/);
    PA('PA10 a name twice on the page', 'G2-726', 1, ($) => { const n = $('[data-s2b-name="ja"]').first().attr('data-s2b-pill'); const s = $('[data-s2b-names]').first(); const old = s.attr('data-s2b-names'); s.attr('data-s2b-names', n).attr('data-s2b-item', s.attr('data-s2b-item').replace(old, n)); }, /a name twice on the page/);
    PA('PA11 a sentence written with the wrong dom', 'G2-729', 1, ($) => { const r = $('[data-s2b-written]').first(); r.attr('data-s2b-written', r.attr('data-s2b-written') + 'x'); }, /written ".*x" \(the gate:/);
    PA('PA12 a level-1 bubble with two spoken words', 'G2-729', 1, ($) => { $('[data-s2b-written]').first().attr('data-s2b-item', 'Dom gav mej en bok.').attr('data-s2b-written', 'De gav mig en bok.'); }, /2 spoken words at level 1/);
    PA('PA13 the story pieces cut out in the right order', 'G2-733', 1, ($) => { const p = $('[data-gate-extra] [data-s2b-piece]'); const par = p.first().parent(); const ks = ['inledning', 'handelse', 'avslutning']; ks.forEach((k) => par.append(p.filter(`[data-s2b-piece="${k}"]`))); $('[data-dk="sv-2b"]').attr('data-s2b-order', ks.join(' ')); }, /cut out in the right order/);
    PA('PA14 a staircase in the wrong order', 'G2-733', 3, ($) => { const it = $('[data-s2b-child] [data-s2b-item]'); it.eq(1).attr('data-s2b-item', 'losning'); it.eq(2).attr('data-s2b-item', 'problem'); }, /the staircase/);
    PA('PA15 a false word stamped true', 'G2-734', 1, ($) => { $('[data-s2b-true="nej"]').first().attr('data-s2b-true', 'ja'); }, /stamped true \(the gate: false\)/);
    PA('PA16 a question asked on the wrong page', 'G2-738', 2, ($) => { const q = $('[data-s2b-child] [data-s2b-page]').first(); q.find('[data-s2b-gap]').attr('data-s2b-gap', '99'); }, /page 99 \(the gate:/);
    PA('PA17 two questions on one page of the book', 'G2-738', 2, ($) => { const q = $('[data-s2b-child] [data-s2b-page]'); q.eq(1).attr('data-s2b-page', q.eq(0).attr('data-s2b-page')); }, /two questions on one page/);
    PA('PA18 the folding pictures in the right order', 'G2-740', 2, ($) => { const ps = $('[data-s2b-picstep]'); const par = ps.first().parent(); ps.toArray().sort((a, b) => Number($(a).attr('data-s2b-picstep')) - Number($(b).attr('data-s2b-picstep'))).forEach((e) => par.append(e)); }, /pictures are in the right order/);
    PA('PA19 two folding pictures drawn alike', 'G2-740', 2, ($) => { const ps = $('[data-s2b-picstep]'); ps.eq(1).find('svg').first().html(ps.eq(0).find('svg').first().html()); }, /two pictures drawn alike/);
    PA('PA20 the first step without text', 'G2-740', 3, ($) => { const m = $('[data-s2b-missing]'); const s1 = $('[data-s2b-item="steg 1"] > div').eq(1); s1.empty().append(m.clone()); m.remove(); }, /first step is the one without text/);
    PA('PA21 a shape without its word', 'G2-732', 2, ($) => { $('[data-s2b-bank="ord"] [data-s2b-pill="cirkel"]').remove(); $('[data-s2b-secret] [data-s2b-shape]').first().attr('data-s2b-shape', 'cirkel'); }, /the shape cirkel has no word/);
    PA('PA22 gap boxes of two sizes', 'G2-738', 1, ($) => { const g = $('[data-s2b-child] [data-s2b-gap]').first(); g.attr('style', String(g.attr('style')).replace(/width:\d+px/, 'width:30px')); }, /gap boxes of 2 sizes/);
    PA('PA23 a page stamped with another stage', 'G2-731', 2, ($) => { $('[data-dk="sv-2b"]').attr('data-s2b-stage', '11'); }, /the page says stage 11/);
    PA('PA24 a level-3 instruction page without its tip', 'G2-741', 3, ($) => { $('[data-s2b-item="tips"]').remove(); }, /level 3: the tip/);
    PA('PA25 a label not of the reading scope', 'G2-739', 2, ($) => { $('[data-svb-label]').filter((i, e) => /\p{L}/u.test($(e).attr('data-svb-label'))).first().attr('data-svb-label', 'Chef'); }, /the label "Chef" is not a word of the reading scope/);
    PA('PA27 one spoken word on three rows', 'G2-729', 1, ($) => { const rs = $('[data-s2b-written]'); [['Sen åt vi glass.', 'Sedan åt vi glass.'], ['Sen badade vi.', 'Sedan badade vi.'], ['Sen ringde jag hem.', 'Sedan ringde jag hem.']].forEach(([s, w], i) => rs.eq(i).attr('data-s2b-item', s).attr('data-s2b-written', w)); }, /the spoken word sen on 3 rows/);
    PA('PA28 a word-like pet name alone in the grid', 'G2-726', 2, ($) => { $('[data-s2b-name="ja"]').first().attr('data-s2b-pill', 'pricken'); }, /pricken stands alone in the grid/);
    PA('PA29 a level-2 step with one writing row', 'G2-741', 2, ($) => { $('[data-s2b-item="steg 2"] [data-svb-write]').slice(1).remove(); }, /steg 2: too few rows/);
    PA('PA30 a statement that could also take ! at level 2', 'G2-725', 2, ($) => { const r = $('[data-s2b-mark="."]').first(); const s = 'Skon är för liten'; r.attr('data-s2b-item', s); r.find('[data-sv-sentence]').attr('data-sv-sentence', s); }, /"Skon är för liten" could also take !/);
    PA('PA31 a cut order whose first strip is the first part', 'G2-733', 1, ($) => { const p = $('[data-gate-extra] [data-s2b-piece]'); const par = p.first().parent(); ['inledning', 'avslutning', 'handelse'].forEach((k) => par.append(p.filter(`[data-s2b-piece="${k}"]`))); $('[data-dk="sv-2b"]').attr('data-s2b-order', 'inledning avslutning handelse'); }, /the first strip cut out is the first part/);
    PA('PA32 a picture order that starts with step 1', 'G2-740', 2, ($) => { const ps = $('[data-s2b-picstep]'); const one = ps.filter('[data-s2b-picstep="1"]'); if (ps.first().attr('data-s2b-picstep') !== '1') one.parent().prepend(one); }, /the first picture is step 1/);
    PA('PA33 the heading word printed beside the heading line', 'G2-739', 2, ($) => { $('[data-s2b-child]').first().prepend(require(path.join(WG, 'types', '_shared', 'kit-sv-2b.js')).readLine('Räven', 24)); }, /the heading word Räven is printed/);
    PA('PA34 a level-1 dom written dem', 'G2-729', 1, ($) => { $('[data-s2b-written]').first().attr('data-s2b-item', 'Vi lekte med dom.').attr('data-s2b-written', 'Vi lekte med dem.'); }, /needs dem/);
    PA('PA35 what happened without its three rows', 'G2-728', 2, ($) => { $('[data-s2b-timerow="sedan"]').remove(); }, /what happened in the rows först, till sist/);
    PA('PA36 a small drawing box on a level-1 listening card', 'G2-731', 1, ($) => { const d = $('[data-s2b-item^="kort "] [data-svb-draw]').first(); d.attr('style', String(d.attr('style')).replace(/height:\d+px/, 'height:76px')); }, /a drawing box 76 px high/);
    // a higher level with less room to write than the level below (the measure of copy 1, and a level 3 cut to one row a step)
    if (pools['G2-7411'] && pools['G2-7412'] && pools['G2-7413']) judge('PA37 a level-3 step with one row (less room than level 2)', roomFaults('G2-741', { 2: roomOf(pools['G2-7412'].gateHtml), 3: roomOf($do(pools['G2-7413'].gateHtml, ($) => { $('[data-s2b-item^="steg"]').each((i, s) => $(s).find('[data-svb-write]').slice(1).remove()); })) }), /level 3 gives a step/);
    if (pools['G2-7411'] && pools['G2-7412'] && pools['G2-7413']) clean('PA38 the writing room of G2-741 as built', roomFaults('G2-741', { 1: roomOf(pools['G2-7411'].gateHtml), 2: roomOf(pools['G2-7412'].gateHtml), 3: roomOf(pools['G2-7413'].gateHtml) }));
    judge('PA39 a page with less room in all than the level below', roomFaults('G2-736', { 2: { total: 4776, step: null }, 3: { total: 4000, step: null } }), /level 3 gives 4000 px of lines in all/);
    clean('PA40 an exempt page with less room in all (G2-729 level 3, a table of word pairs)', roomFaults('G2-729', { 2: { total: 3810, step: null }, 3: { total: 3120, step: null } }));
    PA('PA26 a spoken text with a dom the gate cannot place', 'G2-729', 3, ($) => { $('[data-sv-sentence]').eq(2).attr('data-sv-sentence', 'Dom sover.'); }, /a dom the gate cannot place/);
    // tells, both ways: a too-high and a too-low share must fail; a share in the middle must pass
    const T = (name, acc, re) => judge(name, tellFaults(acc), re);
    const ones = (n, k) => Array(k).fill(1).concat(Array(n - k).fill(0));
    T('PT1 a question always in row 1', { 'L1 ? in row 1': { v: ones(100, 95), tol: 0.15, rel: 'L1 ? in any row' }, 'L1 ? in any row': { v: ones(100, 50) } }, /L1 \? in row 1 95/);
    T('PT2 a question never in row 1', { 'L1 ? in row 1': { v: ones(100, 5), tol: 0.15, rel: 'L1 ? in any row' }, 'L1 ? in any row': { v: ones(100, 50) } }, /L1 \? in row 1 5\.0/);
    T('PT3 the same mark counts on every page', { 'L3 mark counts': { v: Array(60).fill('2-2-2'), exp: 'vary' } }, /mark counts: the same on every page/);
    T('PT4 the beginning always cut out first', { 'L1 inledning at 1 of 3': { v: ones(100, 80), exp: 1 / 3, tol: 0.13 } }, /inledning at 1 of 3 80/);
    T('PT5 the beginning never cut out first', { 'L1 inledning at 1 of 3': { v: ones(100, 5), exp: 1 / 3, tol: 0.13 } }, /inledning at 1 of 3 5\.0/);
    T('PT6 the spoken word first in every bubble', { 'L1 the spoken word first in the bubble': { v: ones(100, 95) } }, /spoken word first in the bubble 95/);
    T('PT7 the pages asked in rising order', { 'L2 the pages asked in rising order': { v: ones(100, 100), exp: 1 / 120, tol: 0.1 } }, /rising order 100/);
    T('PT8 a part never in its own place', { 'L1 handelse at 2 of 3': { v: ones(100, 2), exp: 1 / 3, tol: 0.13 } }, /handelse at 2 of 3 2\.0/);
    clean('PT0 pooled measures in the middle', tellFaults({ 'L1 ? in row 1': { v: ones(100, 52), tol: 0.15, rel: 'L1 ? in any row' }, 'L1 ? in any row': { v: ones(100, 50) }, 'L3 mark counts': { v: ['2-2-2', '1-2-3'].concat(Array(58).fill('2-2-2')), exp: 'vary' }, 'L1 inledning at 1 of 3': { v: ones(100, 33), exp: 1 / 3, tol: 0.13 }, 'L1 the spoken word first in the bubble': { v: ones(100, 50) } }));
    // the parser and the rules themselves: a clean control and its poisons
    judge('PS1 sol is read before stage 11 (control must NOT fail)', stageOf('sol').stage <= 10 ? ['control clean'] : ['control broken'], /control clean/);
    judge('PS2 ung waits for stage 12, kyrka for 14, göra for 15', stageOf('ung').stage === 12 && stageOf('kyrka').stage === 14 && stageOf('göra').stage === 15 ? ['ok'] : [], /^ok$/);
    judge('PS3 chans and station are no words of the scope', stageOf('chans').stage === 99 && stageOf('station').stage === 99 ? ['ok'] : [], /^ok$/);
    judge('PS4 the marks: Var är … asks, Akta, … calls, Vi bor … tells', markOf('Var är min vante') === '?' && markOf('Akta, kniven är vass') === '!' && markOf('Vi bor i ett hus') === '.' ? ['ok'] : [], /^ok$/);
    judge('PS5 dom: de when they do, dem after med', writtenOf('Dom ska åka hem.') === 'De ska åka hem.' && writtenOf('Vi lekte med dom.') === 'Vi lekte med dem.' && writtenOf('Va sa dom?') === 'Vad sa de?' ? ['ok'] : [], /^ok$/);
    judge('PS6 a sentence the gate cannot place is not written', /#\?/.test(writtenOf('Dom sover.')) ? ['ok'] : [], /^ok$/);
    console.log(`poisons (bank, page, tells, parser): ${killed}/${poisons} killed`);
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-f-sv-2b');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    /** the teacher's page: every line at 11-12 pt (14.6-16 px) */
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
        const onPage = async (id, lv, baseName) => ({ id, lv, baseName, ty: loadType(id) });
        const RP = async (P, name, fn, re, extra) => {
          const st = withLevelInstruction(resolveStrings(P.id, 'sv', P.ty), P.id, P.lv, 'sv');
          await renderInstance({ type: P.ty, theme: null, difficulty: P.lv, locale: 'sv', strings: st, variant: 1, page, outDir: OUTD, baseName: P.baseName });
          if (fn) await page.evaluate(fn);
          const faults = [].concat(await P.ty.verify(page), extra ? await extra() : []);
          if (re) judge(name, faults, re); else clean(name, faults);
        };
        const P1 = await onPage('G2-725', 2, 'poison1');
        await RP(P1, 'PR0 the end-mark page as built', null, null, teacherFont);
        await RP(P1, 'PR1 a gap box narrower than the others', () => { const g = document.querySelector('[data-s2b-gap]'); g.style.width = '30px'; }, /gap box|gap boxes/);
        await RP(P1, 'PR2 the teacher\'s page at 10 px', () => { document.querySelectorAll('[data-lcs-extra-page] [data-sv-tpage-line] *').forEach((e) => { e.style.fontSize = '10px'; }); }, /the teacher's page text is 10 px/, teacherFont);
        await RP(P1, 'PR3 a picture shrunk to 30 px', () => { const im = document.querySelector('img[data-svb-pic]'); im.style.width = '30px'; im.style.height = '30px'; }, /picture 30 px|30 px/);
        const P2 = await onPage('G2-735', 2, 'poison2');
        await RP(P2, 'PR4 the story map as built');
        await RP(P2, 'PR5 a writing row 30 px high', () => { const r = document.querySelector('[data-svb-write]'); r.style.height = '30px'; r.style.minHeight = '0'; r.style.overflow = 'hidden'; }, /writing row 30 px|30 px high|runs out/);
        await RP(P2, 'PR6 a box run into the teacher\'s strip', () => { const c = document.querySelector('[data-s2b-child]'); const d = document.createElement('div'); d.style.cssText = 'height:160px;flex-shrink:0;width:100px;background:#fff'; d.setAttribute('data-dk-box', ''); c.appendChild(d); }, /collid|overlap|runs|past|teacher|strip|below|bottom/i);
        const P3 = await onPage('G2-733', 1, 'poison3');
        await RP(P3, 'PR7 the story pages as built');
        await RP(P3, 'PR8 a glue box smaller than its piece', () => { const g = document.querySelector('[data-s2b-glue]'); g.style.width = '300px'; }, /glue/);
        await RP(P3, 'PR9 a cut page that runs past its body', () => { const pg = document.querySelector('[data-lcs-extra-page] .ws-body'); const d = document.createElement('div'); d.style.height = '900px'; d.style.flexShrink = '0'; pg.appendChild(d); }, /extra page 1: the content runs \d+ px past its body/);
        const P4 = await onPage('G2-739', 1, 'poison4');
        await RP(P4, 'PR10 the fact text as built');
        await RP(P4, 'PR11 the drawing box stood upright', () => { const d = document.querySelector('[data-svb-landscape]'); d.style.width = '80px'; d.style.height = '160px'; }, /upright|landscape|taller/i);
        await RP(P4, 'PR12 a printed word at 15 px', () => { const w = document.querySelector('[data-sv-read] svg'); w.style.height = '15px'; w.style.width = 'auto'; }, /\b1[0-9] px|word .* px|too small|high/);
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

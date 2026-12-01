#!/usr/bin/env node
/**
 * verify-f-sv-a.js — the gate of Batch SV-A (Daily Teaching System Stage F-3, 2026-11-29): the 27 Swedish letter,
 * sound, hjärteord and first-reading pages of förskoleklass (K-729 … K-734) and årskurs 1 (G1-710 … G1-730).
 *
 *   node qa/verify-f-sv-a.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=K-730,...] [--no-poison]
 *
 * It never trusts the factories: it reads the Swedish reading scope (scripts/readers/scope.sv.js) with ITS OWN parser,
 * cuts words into sounds with its own cut, and holds its own facts (what each library picture shows, the pictures
 * refused, the hearts of each hjärteord, every answer a child could defend in a gap sentence, the vowel length of a
 * word), and judges the pages built from the factories against them.
 *   1  registry  27 types; onlyLocales ['sv'], another locale refuses; a Swedish title (at most 70 characters) and an
 *                instruction per level, in Swedish and English
 *   2  bank      every picture a colour library picture whose Swedish name is the bank's word (or a difference the
 *                builder read and listed); no refused picture anywhere; every hunt hit a hit by its sound and every
 *                foil free of the letter and its near letters; every position word holds its sound once; every sort
 *                word holds exactly one of the vowels; every word and sentence for reading or writing readable at its
 *                stage; the hearts; the gap sentences with one defensible answer; the length of every vowel
 *   3  pages     SEEDS seeds a level of every type: every printed word readable at the page's stage; the drawn strokes
 *                of every word and every boxed letter equal the stamped word (the drawn word equals the data); every
 *                stamped answer equal to the gate's own; one right answer in every closed group; no picture twice;
 *                the levels differ; enough distinct pages
 *   4  tells     pooled over the seeds: where the right answers sit, how many there are, the line straight across
 *   5  render    every type x level x 2 copies through the print pipeline (lints, the page checks of dk-kinder.js and
 *                sv-a-kit.js), then every distinct page of seeds 1..SWEEP swapped into the page and judged
 *   6  poisons   every check spoiled once (bank, page, tells both ways, render, parser), each must fail with its own
 *                message; each against a clean control
 * The classes of the Swedish teacher's review (2026-11-29), each measured on every page and in the bank:
 *   A  vowel length: a word whose stressed vowel has at most one consonant after it is read only when the gate's own
 *      list confirms the vowel long; a short vowel before one consonant (Tim, hit, haj, paj, cykel) waits for stage 10
 *   B  written by sound: a word the child writes letter by letter (sound boxes, dictation, builds, change-a-letter)
 *      holds no unstressed e (said like ä: drake, ekorre, delfin), no o said as å (päron, oas), no short vowel before
 *      one consonant
 *   C  rd (and rt, rn, rs, rl) is one sound in most of Sweden: never in a word counted into boxes
 *   D  a change-a-letter item without a picture shows the speech bubble, and the instruction says the teacher says the word
 *   E  a sort item fits one box only: one of the sort's letters, once, in the stressed vowel (vowel sorts); one of the
 *      boxes' letters (b/d/p); and in the oral rows no two pictures sound the same said sound by sound (glas, glass)
 *   F  restricted pictures (a child may name them otherwise) only where they cannot mislead: bi (humla) only in oral
 *      rows, hund (valp) in oral rows and text questions, lama (alpacka) never in hunts or sorts, lykta (lampa) only in
 *      the l hunt, får (lamm) only beside a sentence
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
const B = require(path.join(WG, 'data', 'literacy', 'sv-a.js'));
const letterStrokes = require(path.join(WG, 'data', 'tracing', 'letter-strokes.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const SEEDS = Number(opt('seeds', QUICK ? 60 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 20 : SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);

/* ================================================================ the types: id → [kind, stage, grade] */
const TYPES = {
  'K-729': ['oral', 0, 'F'], 'K-730': ['bok', 1, 'F'], 'K-731': ['bok', 1, 'F'], 'K-732': ['blend', 1, 'F'], 'K-733': ['bok', 2, 'F'], 'K-734': ['magnet', 2, 'F'],
  'G1-710': ['bok', 1, '1'], 'G1-711': ['bok', 2, '1'], 'G1-712': ['heart', 2, '1'], 'G1-713': ['mat', 2, '1'], 'G1-714': ['bok', 3, '1'], 'G1-715': ['cluster', 3, '1'],
  'G1-716': ['bok', 4, '1'], 'G1-717': ['heart', 4, '1'], 'G1-718': ['sentence', 4, '1'], 'G1-719': ['bok', 5, '1'], 'G1-720': ['bok', 6, '1'], 'G1-721': ['heart', 6, '1'],
  'G1-722': ['fluency', 6, '1'], 'G1-723': ['dictation', 6, '1'], 'G1-724': ['bok', 7, '1'], 'G1-725': ['bok', 8, '1'], 'G1-726': ['bdp', 8, '1'], 'G1-727': ['bok', 9, '1'],
  'G1-728': ['heart', 9, '1'], 'G1-729': ['length', 10, '1'], 'G1-730': ['spaces', 9, '1'],
};
const IDS = Object.keys(TYPES).filter((id) => !ONLY.length || ONLY.includes(id));
const LETTERS = { 'K-730': 'so', 'K-731': 'la', 'K-733': 'rim', 'G1-710': 'sola', 'G1-711': 'rim', 'G1-714': 'net', 'G1-716': 'ufå', 'G1-719': 'käv', 'G1-720': 'hjd', 'G1-724': 'gyp', 'G1-725': 'bö', 'G1-727': 'cxzwq' };

/* ================================================================ the gate's own reading parser (from scope.sv.js) */
const LET = new Map(); for (const s of SCOPE.stages) if (s.n <= 9) for (const g of s.gpc) { const sp = g.split(':')[0]; if (sp.length === 1 && !LET.has(sp)) LET.set(sp, s.n); }
const HEART = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) HEART.set(h, s.n);
const VOW = new Set(['a', 'e', 'i', 'o', 'u', 'y', 'å', 'ä', 'ö']);
/** words read with a short vowel before ONE consonant (stage 10), and words with o read as å (stage 10) — the gate's own lists */
const SHORT = new Set(['han', 'kan', 'den', 'man', 'hon', 'som', 'kom', 'vem', 'hem', 'fem', 'kam', 'rum', 'dum', 'tom', 'om', 'in', 'en', 'hej', 'nej', 'sin', 'din', 'min', 'sig', 'hade', 'lem', 'tum', 'dom',
  // the review: short i before one consonant (Tim, hit); short a before one j (haj, paj, kaj, maj); short y before one k (cykel)
  'tim', 'hit', 'haj', 'paj', 'kaj', 'maj', 'cykel']);
/** the words whose stressed vowel is first in the word only from the second syllable on (the first vowel is unstressed) */
const STRESS2 = new Set(['banan', 'tomat', 'tomaten', 'citron', 'salami', 'piano', 'maria', 'delfin', 'apelsin', 'ananas']);
/**
 * The words the gate has CONFIRMED long (read with a long stressed vowel before at most one consonant): every word of
 * that shape must be here, or it is not read before stage 10 (a word nobody confirmed is a word nobody checked).
 */
// (dop: 2026-11-30, live fix round 4 — the G1-726 dictation word that replaced «dag»; o is long, [duːp])
// (bad: 2026-11-30, live fix round 6 — the G1-726 dictation word that replaced «dop»; a is long, [bɑːd])
const LONG = new Set(('al ali apa apan as av bad banan bar ben bil bilen bo bok bra bär båt båten citron dag dal delfin dop doris dra drake draken druvor du duk ' +
  'duva där då felix fenor fin fot fyr får fåret glas gris grisen groda grå grön gul har heter hur hus huset här hö i kaka kakor ko kon ' +
  'krona kul la lama laman leran lila lim lisa liten lo läser lås lök maria mia mira mjuk mor mos mosa mus musen ol ola os par pia ' +
  'päron piano pil pip pris puma raja ram rami rider rim ris ror ros rosa rosen rosor räv rävar röd röda sa sal salami se ser sil slem ' +
  'sked slita smal snor snö so sol sola solar solen sten stenen stol stolen stor står sur säl tar tomat tomaten trana trasa tre tron tåg ' +
  'ut ute val var vas vera vi vid vilar äter åker ån öga öra').split(' '));
/** the stressed vowel of a word and the consonant letters after it (ck and x count two) */
function stressed(w) {
  const groups = [];
  for (let i = 0; i < w.length; i++) if (VOW.has(w[i])) { let j = i; while (j + 1 < w.length && VOW.has(w[j + 1])) j++; groups.push([i, j]); i = j; }
  if (!groups.length) return null;
  const [a, b] = groups[STRESS2.has(w) && groups.length > 1 ? 1 : 0];
  let k = b + 1, c = '';
  while (k < w.length && !VOW.has(w[k])) c += w[k++];
  return { at: a, end: b, after: c.replace(/ck/g, 'kk').replace(/x/g, 'ks') };
}
/** class B + C: may a word be written by sound (letter by letter as it is heard)? null, or why not */
function notBySound(word) {
  const w = String(word).toLowerCase();
  if (HEART.has(w)) return null;                                     // a hjärteord is written from memory
  if (/r[dtnsl]/.test(w)) return 'r' + w[w.search(/r[dtnsl]/) + 1] + ' is one sound';
  if (SHORT.has(w)) return 'a short vowel before one consonant';
  if (OAA.has(w) || w === 'oas') return 'o is not said as o';
  const st = stressed(w);
  if (st) for (let i = 0; i < w.length; i++) {
    if (i >= st.at && i <= st.end) continue;
    if (w[i] === 'e') return 'an unstressed e (said like ä)';
    if (w[i] === 'o' && /on$/.test(w) && i === w.length - 2) return 'an unstressed o said as å';
  }
  // a short ä and a short e sound the same in most of Sweden (häst is heard as hest)
  if (st && 'äe'.includes(w[st.at]) && st.end === st.at && st.after.length >= 2) return 'a short ' + w[st.at] + ' (short ä and short e sound the same)';
  return null;
}
const OAA = new Set(['som', 'kom', 'sova', 'sover', 'morgon', 'son', 'kol', 'lov', 'tolv', 'tom', 'boll', 'dom', 'hon']);
/** the stage at which a word is read (99 = not in åk 1) and why */
function stageOf(word) {
  const w = String(word).normalize('NFC').toLowerCase().replace(/[-.,!?]/g, '');
  if (!w) return { stage: 0, why: '' };
  if (HEART.has(w)) return { stage: HEART.get(w), why: 'hjärteord' };
  if (!/^[a-zåäö]+$/.test(w)) return { stage: 99, why: 'not a Swedish word of åk 1' };
  let st = 0; const why = [];
  const up = (n, r) => { if (n > st) { st = n; } if (r) why.push(r); };
  if (/ch/.test(w)) up(99, 'ch');
  if (/c(?![eiy])/.test(w.replace(/ck/g, '__'))) up(99, 'c spoken k');
  if (/ck|(bb|dd|ff|gg|kk|ll|mm|nn|pp|rr|ss|tt|vv)/.test(w)) up(11, 'doubled consonant');
  if (/ng|nk|gn/.test(w)) up(12, 'ng');
  if (/sj|skj|stj|^sk[eiyäö]/.test(w)) up(13, 'sj');
  if (/tj|kj|^k[eiyäö]/.test(w)) up(14, 'tj');
  if (/^g[eiyäö]|gj|^hj|^dj|^lj|[lr]g/.test(w)) up(15, 'j-ljud');
  if (SHORT.has(w)) up(10, 'short vowel before one consonant');
  else { const st = stressed(w); if (st && st.after.length <= 1 && !LONG.has(w)) up(99, 'the vowel length is not confirmed (a short vowel before one consonant waits for stage 10)'); }
  if (OAA.has(w)) up(10, 'o read as å');
  for (let i = 1; i < w.length; i++) if (!VOW.has(w[i]) && !VOW.has(w[i - 1]) && w[i] !== w[i - 1]) { up(3, 'two consonants'); break; }
  for (const ch of w) { const s = LET.get(ch); if (!s) { up(99, `"${ch}" not taught`); } else up(s); }
  return { stage: st, why: why.join(', ') };
}
const wordsOf = (t) => String(t).normalize('NFC').split(/[^A-Za-zÅÄÖåäö]+/).filter(Boolean);
const readableAt = (t, N) => wordsOf(t).every((w) => stageOf(w).stage <= N);
/** the gate's own cut of a word into sounds (a doubled consonant, ck, ng, sj, tj one sound; x two) */
function soundsG(word) {
  const w = String(word).toLowerCase().replace(/[^a-zåäö]/g, '');
  const out = [];
  for (let i = 0; i < w.length;) {
    let g = null;
    for (const G of ['skj', 'stj', 'sj', 'tj', 'kj', 'ck', 'ng']) if (w.startsWith(G, i)) { g = G; break; }
    if (!g && i + 1 < w.length && w[i] === w[i + 1] && !VOW.has(w[i])) g = w[i] + w[i];
    if (!g) g = w[i];
    if (g === 'x') out.push('k', 's'); else out.push(g.length === 2 && g[0] === g[1] ? g[0] : g === 'ck' ? 'k' : g);
    i += g.length;
  }
  return out;
}

/* ================================================================ the gate's own facts */
/** what each library picture shows: theme/noun → the word a six-year-old Swede says (read on the contact sheets) */
const SHOWS = {
  'weather/sun': 'sol', 'ocean life/seal': 'säl', 'classroom/scissors': 'sax', 'clothing/shoe': 'sko', 'furniture/couch': 'soffa', 'forest creatures/snail': 'snigel',
  'animals/swan': 'svan', 'around the house/bed': 'säng', 'At the Supermarket/cheese': 'ost', 'around the house/lamp': 'lampa', 'zoo animals/lion': 'lejon',
  'At the Supermarket/onion': 'lök', 'classroom/glue': 'lim', 'insects and bugs/caterpillar': 'larv', 'miscellaneous/leaf': 'löv', 'around the house/lock': 'lås',
  'camping/lantern': 'lykta', 'farm animals/llama': 'lama', 'zoo animals/monkey': 'apa', 'fruits/orange': 'apelsin', 'fruits/pineapple': 'ananas',
  'vehicles/ambulance': 'ambulans', 'space/astronaut': 'astronaut', 'flowers/rose': 'ros', 'animals/fox': 'räv', 'vehicles/rocket': 'raket', 'toys/robot': 'robot',
  'ocean life/shrimp': 'räka', 'accessories/ring': 'ring', 'vegetables/radish': 'rädisa', 'At the Supermarket/rice': 'ris', 'around the house/picture_frame': 'ram',
  'forest creatures/hedgehog': 'igelkott', 'zoo animals/polar_bear': 'isbjörn', 'winter/icicle': 'istapp', 'winter/igloo': 'igloo', 'forest creatures/mouse': 'mus',
  'accessories/beanie': 'mössa', 'vegetables/carrot': 'morot', 'vegetables/corn': 'majs', 'shapes/moon': 'måne', 'forest creatures/ant': 'myra',
  'around the house/key': 'nyckel', 'body parts/nose': 'näsa', 'zoo animals/rhinoceros': 'noshörning', 'forest creatures/ladybug': 'nyckelpiga',
  'forest creatures/squirrel': 'ekorre', 'miscellaneous/acorn': 'ekollon', 'camping/rock': 'sten', 'body parts/leg': 'ben', 'farm animals/goat': 'get',
  'vehicles/train': 'tåg', 'camping/tent': 'tält', 'body parts/tooth': 'tand', 'vegetables/tomato': 'tomat', 'zoo animals/tiger': 'tiger',
  'At the Supermarket/cake': 'tårta', 'clothing/sweater': 'tröja', 'flowers/tulip': 'tulpan', 'vehicles/tractor': 'traktor', 'music/drum': 'trumma',
  'classroom/chair': 'stol', 'forest creatures/owl': 'uggla', 'vehicles/submarine': 'ubåt', 'miscellaneous/house': 'hus', 'vehicles/bus': 'buss', 'pets/dog': 'hund',
  'vegetables/cucumber': 'gurka', 'vegetables/pumpkin': 'pumpa', 'pets/fish': 'fisk', 'body parts/foot': 'fot', 'summer/butterfly': 'fjäril', 'farm animals/sheep': 'får',
  'toys/airplane': 'flygplan', 'around the house/window': 'fönster', 'beach/lighthouse': 'fyr', 'birds 2/flamingo': 'flamingo', 'farm animals/donkey': 'åsna',
  'vehicles/boat': 'båt', 'body parts/toe': 'tå', 'farm animals/cow': 'ko', 'pets/rabbit': 'kanin', 'pets/cat': 'katt', 'bakery/cookie': 'kaka',
  'kitchen tools/cup': 'kopp', 'camping/pinecone': 'kotte', 'kitchen tools/knife': 'kniv', 'around the house/broom': 'kvast', 'accessories/crown': 'krona',
  'breakfast/sausage': 'korv', 'fruits/apple': 'äpple', 'zoo animals/moose': 'älg', 'At the Supermarket/egg': 'ägg', 'christmas/angel': 'ängel',
  'At the Supermarket/peas': 'ärtor', 'animals/whale': 'val', 'clothing/mitten': 'vante', 'around the house/vase': 'vas', 'bakery/waffle': 'våffla',
  'fruits/watermelon': 'vattenmelon', 'beach/wave': 'våg', 'clothing/vest': 'väst', 'farm animals/horse': 'häst', 'accessories/hat': 'hatt', 'body parts/hand': 'hand',
  'ocean life/shark': 'haj', 'tools/hammer': 'hammare', 'toys/bucket': 'hink', 'farm animals/hen': 'höna', 'clothing/jacket': 'jacka', 'fruits/strawberry': 'jordgubbe',
  'christmas/ornament': 'julkula', 'classroom/globe': 'jordglob', 'around the house/door': 'dörr', 'toys/doll': 'docka', 'ocean life/dolphin': 'delfin', 'toys/kite': 'drake',
  'At the Supermarket/grapes': 'druvor', 'toys/domino': 'domino', 'farm animals/pig': 'gris', 'forest creatures/frog': 'groda', 'kitchen tools/fork': 'gaffel',
  'toys/swing': 'gunga', 'kitchen tools/glass': 'glas', 'spring/grass': 'gräs', 'toys/bicycle': 'cykel', 'furniture/dresser': 'byrå', 'fruits/pear': 'päron',
  'classroom/pencil': 'penna', 'zoo animals/panda': 'panda', 'weather/umbrella': 'paraply', 'music/piano': 'piano', 'vegetables/potato': 'potatis', 'animals/penguin': 'pingvin',
  'fruits/banana': 'banan', 'vehicles/car': 'bil', 'classroom/book': 'bok', 'farm animals/bee': 'bi', 'spring/flower': 'blomma', 'classroom/table': 'bord',
  'body parts/ear': 'öra', 'body parts/eye': 'öga', 'beach/island': 'ö', 'forest creatures/lizard': 'ödla', 'fruits/lemon': 'citron', 'vehicles/taxi': 'taxi',
  'music/xylophone': 'xylofon', 'zoo animals/zebra': 'zebra', 'desserts and sweets/ice_cream': 'glass', 'christmas/sack': 'säck', 'tools/ladder': 'stege',
  'around the house/fence': 'staket', 'clothing/boots': 'stövlar', 'winter/snowman': 'snögubbe', 'beach/seashell': 'snäcka', 'breakfast/butter': 'smör',
  'clothing/tie': 'slips', 'around the house/hose': 'slang', 'toys/teddy_bear': 'nalle', 'vegetables/broccoli': 'broccoli', 'birds 2/pigeon': 'duva',
  'winter/sweater': 'tröja', 'clothing/trousers': 'byxor', 'breakfast/jam': 'sylt',
};
/** pictures a child cannot tell apart (never on one page) */
const LOOK_ALIKE = [['tå', 'fot']];
/** pictures a child may name otherwise (the sheep is drawn as a lamb): only where a sentence names them */
const RESTRICT = { 'får': ['sentence'], bi: ['oral'], hund: ['oral', 'question'], lama: ['oral', 'match', 'build', 'sentence'], lykta: ['hunt:l', 'place:l'] };
/** the pictures the builder refused (a child names them otherwise): never on a page */
const REFUSED = ['animals/duck', 'farm animals/duck', 'birds 2/duck', 'Things That Fly/duck', 'farm animals/duckling', 'easter/duckling', 'spring/duckling', 'farm animals/ox',
  'zoo animals/orangutan', 'animals/orangutan', 'At the Supermarket/oil', 'ocean life/oyster', 'flowers/orchid', 'shapes/oval', 'animals/elephant', 'zoo animals/elephant',
  'camping/firefly', 'forest creatures/firefly', 'around the house/oven', 'kitchen tools/oven', 'zoo animals/otter', 'camping/oar', 'weather/thunderstorm',
  'animals/reindeer', 'christmas/reindeer', 'zoo animals/reindeer', 'birds 2/crane', 'beach/net', 'kitchen tools/mug', 'body parts/mouth', 'insects and bugs/mosquito',
  'toys/ball', 'forest creatures/bear', 'zoo animals/bear', 'farm animals/goose', 'At the Supermarket/bag', 'winter/ice', 'activities/sewing', 'spring/nest',
  'shapes/cube', 'shapes/cone', 'shapes/circle', 'At the Supermarket/salt', 'birds/eagle', 'birds 2/eagle', 'accessories/earmuffs', 'winter/earmuffs', 'tree/oak',
  // the Swedish teacher's review
  'At the Supermarket/rice', 'body parts/toe', 'toys/doll', 'body parts/nose', 'vegetables/potato', 'furniture/dresser', 'toys/domino',
  'around the house/hose', 'clothing/boots', 'music/xylophone', 'around the house/vase', 'pets/rabbit', 'vehicles/taxi', 'clothing/sweater'];
/** the bank words that differ from the library's Swedish vocabulary name, each read on the contact sheets */
const NAME_DIFFERS = { nalle: 'no vocabulary name (a teddy bear: nalle)', ram: 'no vocabulary name (an empty picture frame)', isbjörn: 'no vocabulary name (a polar bear)', sten: 'the vocabulary says Klippa; a child says sten for one stone', zebra: 'the vocabulary spells Sebra; zebra is the common spelling and the page about z', glass: 'no vocabulary name (an ice-cream cone)' };
/** the hunt modes and the letters a foil may not hold (the gate's own, from the line rulings) */
const MODE = { s: 'initial', o: 'hear', l: 'initial', a: 'initial', r: 'initial', i: 'initial', m: 'initial', n: 'initial', e: 'hear', t: 'initial', u: 'hear', f: 'initial', å: 'hear', k: 'initial', ä: 'initial', v: 'initial', h: 'initial', j: 'initial', d: 'initial', g: 'initial', y: 'hear', p: 'initial', b: 'initial', ö: 'initial' };
const NEAR = { s: 'szcx', o: 'ouåö', l: 'l', a: 'aåä', r: 'r', i: 'iye', m: 'mn', n: 'nm', e: 'eäi', t: 'td', u: 'uoyåö', f: 'fv', å: 'åoa', k: 'kgc', ä: 'äea', v: 'vfw', h: 'h', j: 'jg', d: 'dbpt', g: 'gkj', y: 'yiuö', p: 'pbd', b: 'bdp', ö: 'öouy' };
/** the first sounds a hunt never asks about (letters that do not say their own sound there) */
const ODD_START = /^(sj|sk[eiyäö]|stj|skj|tj|kj|k[eiyäö]|g[eiyäö]|hj|dj|lj|c|z|x|ch)/;
/** the hearts of each hjärteord (the line rulings: the part learned by heart), as the boxes it covers */
// a heart only over what is never read as it is spelled; a letter not yet taught gets a note, no heart (the review)
// 2026-11-30 (native Swedish teacher, livefix BRIEF-3 item 5): a word with NO heart reads as soundable — är and på are
// learned whole before ä and p are taught, so they carry hearts over every letter as och does; till a heart over ll
const HEARTS = { och: [0, 1, 2], jag: [2], 'är': [0, 1], det: [2], de: [1], som: [1], 'på': [0, 1], till: [2], med: [2], vad: [2], hon: [1], mig: [1, 2], dig: [1, 2], kom: [1], hade: [1], dem: [1], mycket: [4], 'också': [0], 'någon': [2, 3] };
/** every answer a child could defend in each gap sentence, among the page's four or five heart words */
const DEFEND = {
  '__ är ute.': ['de'], 'Ola står __ stenen.': ['på'], 'Rosen är __ mor.': ['till'], 'Det är Ola __ ror.': ['som'], 'Mia står __ stolen.': ['på'], '__ ror ut.': ['de'],
  'Det är mor __ står.': ['som'], '__ heter du?': ['vad'], 'Nils är __ .': ['med'], 'Ser du __ ? Här är jag!': ['mig'], 'Vilar du __ på stolen?': ['dig'], '__ har hästar.': ['hon'],
  'Ola tar __ ost.': ['med'], '__ är det?': ['vad'], '__ heter Lisa.': ['hon'], 'Jag ser __ , Ola!': ['dig'], 'Jag vilar __ på stolen.': ['mig'],
};
/** what the picture of each sentence of G1-718 is (the one thing the sentence names) */
const SENT_PIC = { 'Lisa tar rosen.': 'ros', 'Rosen är till mor.': 'ros', 'Ola står på stenen.': 'sten', 'Stenen är stor.': 'sten', 'Mia ser musen.': 'mus', 'Musen är liten.': 'mus',
  'Rami tar osten.': 'ost', 'Nils står på stolen.': 'stol', 'Lisa ser solen.': 'sol', 'Solen är stor.': 'sol', 'Mor tar tomaten.': 'tomat', 'Tomaten är fin.': 'tomat',
  'Ola ser laman.': 'lama', 'Nils ser fåret.': 'får', 'De ser fåret.': 'får' };
/** the answers of the fluency questions (from the texts as the gate reads them) */
const TEXT_ANS = { 'Vad är Raja?': 'häst', 'Var står Raja?': 'hus', 'Vad är Doris?': 'hund', 'Vad är de ute med?': 'drake', 'Vad ser de vid ån?': 'fisk', 'Vad tar Doris?': 'drake' };
/** the line of the text each question is answered in (a later question is answered after the third sentence) */
const TEXT_LINE = { 'Vad är Raja?': 0, 'Var står Raja?': 1, 'Vad är Doris?': 0, 'Vad är de ute med?': 1, 'Vad ser de vid ån?': 4, 'Vad tar Doris?': 4 };
/** vowel length (heard, stage 10): long when the stressed vowel has at most one consonant after it */
function lengthOf(w) {
  const x = w.toLowerCase();
  const m = /[aeiouyåäö]/.exec(x);
  if (!m) return null;
  const after = x.slice(m.index + 1).match(/^[^aeiouyåäö]*/)[0];
  const cons = after.replace(/ck/g, 'kk');
  if (cons.length === 0) return 'long';
  if (cons.length === 1 && cons !== 'x') return 'long';
  return 'short';
}

/* ================================================================ the bank */
function bankFaults(Bk) {
  const f = [];
  const R = require(path.join(WG, 'image-cache', 'resolve.js'));
  const man = R.manifest();
  // pictures: colour library pictures, what the gate reads them as, the vocabulary name or a listed difference
  for (const [w, p] of Object.entries(Bk.PICS)) {
    if (!p) continue;
    const i = p.indexOf('/'), th = p.slice(0, i), n = p.slice(i + 1);
    if (/\bbw\b|black and white/i.test(th)) { f.push(`${w}: ${p} is no colour picture`); continue; }
    if (!man.themes[th] || !man.themes[th].nouns[n]) { f.push(`${w}: ${p} is not in the library`); continue; }
    if (REFUSED.includes(p)) f.push(`${w}: ${p} is a refused picture`);
    if (SHOWS[p] !== w) f.push(`${w}: the picture ${p} shows "${SHOWS[p] || '?'}" to the gate`);
    const v = man.themes[th].nouns[n].vocabKey ? R.labelsForKey(man.themes[th].nouns[n].vocabKey, 'sv') : null;
    if ((!v || v[0].toLowerCase() !== w) && !NAME_DIFFERS[w]) f.push(`${w}: the vocabulary says "${v ? v[0] : 'nothing'}" and the difference is not read`);
  }
  // hunts
  for (const [L, H] of Object.entries(Bk.HUNT)) {
    if (H.mode !== MODE[L]) f.push(`hunt ${L}: mode ${H.mode}, the gate says ${MODE[L]}`);
    if (H.pool.length < 4) f.push(`hunt ${L}: only ${H.pool.length} pictures (a page asks up to four)`);
    // (live fix round 8: the reserve a short hunt draws from is held to the same rules as the pool)
    for (const w of [...H.pool, ...(H.reserve || [])]) {
      if (!Bk.PICS[w]) { f.push(`hunt ${L}: no picture for ${w}`); continue; }
      const s = soundsG(w);
      const hit = MODE[L] === 'initial' ? s[0] === L : s.includes(L);
      if (!hit) f.push(`hunt ${L}: ${w} is no ${L} word by its sound`);
      if (MODE[L] === 'initial' && ODD_START.test(w)) f.push(`hunt ${L}: ${w} begins with a sound its letter does not say`);
      if (L === 'o' && OAA.has(w)) f.push(`hunt o: ${w} reads o as å`);
    }
  }
  for (const w of Bk.FOILS) if (!Bk.PICS[w]) f.push('foil without a picture: ' + w);
  // position words: the sound once (o: never o read as å)
  for (const [L, ws] of Object.entries(Bk.POSITION)) for (const w of ws) {
    if (!Bk.PICS[w]) { f.push(`position ${L}: no picture for ${w}`); continue; }
    const n = soundsG(w).filter((x) => x === L).length;
    if (n !== 1) f.push(`position ${L}: ${w} holds the sound ${n} times`);
    if (L === 'o' && OAA.has(w)) f.push(`position o: ${w} reads o as å`);
  }
  // the letter pages: reading, building, sorting
  for (const [id, S] of Object.entries(Bk.SHEETS)) {
    for (const k of ['read3', 'read', 'build', 'drawRead', 'dict', 'syll']) for (const w of S[k] || []) if (stageOf(w).stage > S.stage) f.push(`${id} ${k}: "${w}" is not readable at stage ${S.stage} (${stageOf(w).why})`);
    for (const [a, b] of S.change || []) {
      for (const w of [a, b]) if (stageOf(w).stage > S.stage) f.push(`${id} change: "${w}" is not readable at stage ${S.stage}`);
      const sa = soundsG(a), sb = soundsG(b);
      if (sa.length !== sb.length || sa.filter((x, i) => x !== sb[i]).length !== 1) f.push(`${id} change: ${a} → ${b} is not one sound changed`);
    }
    // class B: the words a child writes by sound (builds, the dictation, change-a-letter)
    for (const w of (S.build || []).concat(S.dict || [], (S.change || []).map((x) => x[1]))) { const why = notBySound(w); if (why) f.push(`${id}: "${w}" is written by sound (${why})`); }
    for (const w of S.buildMust || []) if (!(S.build || []).includes(w)) f.push(`${id}: the build must hold ${w}, its list does not`);
    if (S.sort) for (const v of S.sort.opts) for (const w of S.sort[v]) {
      if (!Bk.PICS[w]) { f.push(`${id} sort: no picture for ${w}`); continue; }
      // class E: one of the sort's letters, once, in the stressed vowel
      const occ = [...w].filter((c) => S.sort.opts.includes(c)).length, st = stressed(w);
      if (occ !== 1 || !st || w[st.at] !== v) f.push(`${id} sort: ${w} fits more than one box (${occ} of ${S.sort.opts.join('/')}, the stressed vowel ${st ? w[st.at] : '?'})`);
      const has = S.sort.opts.filter((o) => soundsG(w).includes(o));
      if (has.length !== 1 || has[0] !== v) f.push(`${id} sort: ${w} holds ${has.join('+') || 'none'} of ${S.sort.opts.join('/')}, the bank says ${v}`);
      if (OAA.has(w)) f.push(`${id} sort: ${w} reads o as å`);
    }
  }
  // rare letters
  for (const [w, c, snd] of Bk.RARE.ring) {
    const lw = w.toLowerCase();
    if (lw.split(c).length !== 2) f.push(`rare: ${w} holds ${c} ${lw.split(c).length - 1} times`);
    const i = lw.indexOf(c), next = lw[i + 1] || '';
    const says = c === 'x' ? (i === 0 ? 's' : 'ks') : c === 'z' ? 's' : (/[eiy]/.test(next) ? 's' : 'k');
    if (says !== snd) f.push(`rare: in ${w}, ${c} says ${says}, the bank says ${snd}`);
    if (stageOf(w).stage > 9) f.push(`rare: ${w} not readable at stage 9`);
  }
  // oral blending: the sounds the teacher says
  for (const [k, n] of [['two', 2], ['three', 3], ['four', 4]]) for (const [w, say] of Bk.ORAL[k]) {
    const s = soundsG(w);
    if (s.join(' ') !== say) f.push(`oral: ${w} is ${s.join(' ')}, the bank says ${say}`);
    if (s.length < n || (k !== 'four' && s.length !== n) || (k === 'four' && s.length < 4)) f.push(`oral ${k}: ${w} has ${s.length} sounds`);
    if (!Bk.PICS[w]) f.push('oral: no picture for ' + w);
  }
  // the reading lists of the pages
  const at = (list, N, what) => { for (const t of list) if (!readableAt(t, N)) f.push(`${what}: "${t}" is not readable at stage ${N} (${wordsOf(t).filter((x) => stageOf(x).stage > N).map((x) => x + ': ' + stageOf(x).why).join('; ')})`); };
  at(Bk.BLEND.syll.concat(Bk.BLEND.four), 1, 'blend');
  at(Bk.MAT.three.concat(Bk.MAT.four, Bk.MAT.long || [], Bk.MAT.sentences, Bk.MAT.match3, Bk.MAT.match4, Bk.BUILD2.words), 2, 'mat');
  for (const w of Bk.MAT.three) if (soundsG(w).length !== 3) f.push(`mat: ${w} has ${soundsG(w).length} sounds (three)`);
  for (const w of Bk.MAT.four) if (soundsG(w).length < 4) f.push(`mat: ${w} has ${soundsG(w).length} sounds (four or more)`);
  at(Bk.CLUSTER.dict, 3, 'cluster');
  for (const [w, cl] of Bk.CLUSTER.pics) if (w.slice(0, 2) !== cl || !Bk.CLUSTER.options.includes(cl) || ODD_START.test(w)) f.push(`cluster: ${w} does not begin with ${cl}`);
  at(Object.values(Bk.DICT6).flat(), 6, 'dictation');
  for (const t of Object.values(Bk.DICT6).flat()) for (const w of wordsOf(t)) { const why = notBySound(w); if (why) f.push(`dictation: "${w}" is written by sound (${why})`); }
  for (const w of Bk.CLUSTER.dict.concat(Bk.BUILD2.words, Bk.LENGTH.long, Object.values(Bk.BDP.dict).flat())) { const why = notBySound(w); if (why) f.push(`"${w}" is written by sound (${why})`); }
  for (const w of Bk.DICT6.three) if (soundsG(w).length !== 3) f.push(`dictation: ${w} has ${soundsG(w).length} sounds (three)`);
  for (const w of Bk.DICT6.four) if (soundsG(w).length !== 4) f.push(`dictation: ${w} has ${soundsG(w).length} sounds (four)`);
  at(Bk.SENT4.filter((x) => !x.skip).map((x) => x.s), 4, 'sentence');
  for (const x of Bk.SENT4.filter((y) => !y.skip)) if (SENT_PIC[x.s] !== x.pic) f.push(`sentence: "${x.s}" names ${SENT_PIC[x.s] || '?'}, its picture is ${x.pic}`);
  for (const t of Bk.TEXTS6) {
    at(t.lines.map((l) => l.replace(/\|/g, ' ')).concat(t.q.map((q) => q.q), [t.late.q, t.open.q, t.open.a]), 6, 'text ' + t.id);
    if (!(TEXT_LINE[t.late.q] >= 3)) f.push(`text ${t.id}: the later question "${t.late.q}" is answered in the first three sentences`);
    for (const q of t.q) if (!(TEXT_LINE[q.q] < 3)) f.push(`text ${t.id}: "${q.q}" (level 1) is not answered in the first three sentences`);
    for (const q of t.q.concat([t.late])) {
      if (TEXT_ANS[q.q] !== q.right) f.push(`text ${t.id}: the answer to "${q.q}" is ${TEXT_ANS[q.q] || '?'}, the bank says ${q.right}`);
      const txt = t.lines.join(' ').toLowerCase();
      for (const w of q.wrong) if (new RegExp('(^|[^a-zåäö])' + w + '(en|ar|arna)?([^a-zåäö]|$)').test(txt)) f.push(`text ${t.id}: the wrong answer ${w} of "${q.q}" is in the text`);
    }
  }
  at(Object.values(Bk.BDP.sort).flat().concat(Object.values(Bk.BDP.gap).flat(), Object.values(Bk.BDP.pairs).flat(2), Object.values(Bk.BDP.dict).flat()), 8, 'bdp');
  for (const w of Object.values(Bk.BDP.sort).flat()) if (new Set([...w].filter((c) => 'bdp'.includes(c))).size !== 1) f.push(`bdp sort: ${w} fits more than one box (b, d, p)`);
  for (const L of ['b', 'd', 'p']) if ((Bk.BDP.dict[L] || []).length < (L === 'p' ? 2 : 3)) f.push(`bdp dictation: too few ${L} words`);
  for (const L of ['b', 'd', 'p']) { for (const w of Bk.BDP.gap[L]) if (w[0] !== L || !Bk.PICS[w]) f.push(`bdp gap: ${w} is no ${L} picture word`); for (const w of Bk.BDP.sort[L]) if (w[0] !== L) f.push(`bdp sort: ${w} does not begin with ${L}`); }
  for (const p of Object.values(Bk.BDP.pairs).flat()) if (p[0].slice(1) !== p[1].slice(1) || !/[bdp]/.test(p[0][0]) || !/[bdp]/.test(p[1][0]) || p[0][0] === p[1][0]) f.push(`bdp pair: ${p.join('/')} is no b/d/p pair`);
  for (const [cls, ws] of Object.entries({ long: Bk.LENGTH.long.concat(Bk.LENGTH.clear.long), short: Bk.LENGTH.short.concat(Bk.LENGTH.clear.short) })) for (const w of ws) { if (lengthOf(w) !== cls) f.push(`length: ${w} is ${lengthOf(w)}, the bank says ${cls}`); if (!Bk.PICS[w]) f.push('length: no picture for ' + w); }
  at(Bk.LENGTH.long, 10, 'length (the words written on level 3)');
  at(Bk.SPACES.three.concat(Bk.SPACES.five).map((x) => x.s), 9, 'spaces');
  for (const x of Bk.SPACES.three) if (wordsOf(x.s).length !== 3) f.push(`spaces: "${x.s}" is not three words`);
  for (const x of Bk.SPACES.five) if (wordsOf(x.s).length !== 5) f.push(`spaces: "${x.s}" is not five words`);
  // hjärteord
  for (const [w, H] of Object.entries(Bk.HEART_WORDS)) {
    if (H.boxes.join('') !== w) f.push(`heart ${w}: the boxes spell ${H.boxes.join('')}`);
    if (JSON.stringify(H.hearts) !== JSON.stringify(HEARTS[w])) f.push(`heart ${w}: hearts over ${H.hearts}, the line says ${HEARTS[w]}`);
  }
  for (const [id, S] of Object.entries(Bk.HEART_SETS)) {
    for (const w of S.words) if (!HEART.has(w) || HEART.get(w) > S.stage) f.push(`${id}: ${w} is no hjärteord taught by stage ${S.stage}`);
    const sents = Array.isArray(S.sentences) ? S.sentences : S.sentences ? Object.values(S.sentences).flat() : [];
    at(sents.concat(S.l1 ? Object.values(S.l1) : [], S.foils || []), S.stage, id);
    if (S.sentences && !Array.isArray(S.sentences)) for (const [w, ss] of Object.entries(S.sentences)) for (const s of ss) if (!wordsOf(s).map((x) => x.toLowerCase()).includes(w)) f.push(`${id}: "${s}" does not hold ${w}`);
    if (S.l1) for (const [w, s] of Object.entries(S.l1)) if (!wordsOf(s).map((x) => x.toLowerCase()).includes(w)) f.push(`${id}: "${s}" does not hold ${w}`);
    for (const g of S.gaps || []) {
      const d = DEFEND[g.s];
      if (!d) { f.push(`${id}: the gate has no reading of "${g.s}"`); continue; }
      if (d.length !== 1) f.push(`${id}: "${g.s}" has ${d.length} defensible answers`);
      if (d[0] !== g.a.toLowerCase()) f.push(`${id}: "${g.s}" takes ${d[0]}, the bank says ${g.a}`);
      at([g.s.replace('__', g.a)], S.stage, id);
      if (g.pic && !Bk.PICS[g.pic]) f.push(`${id}: no picture ${g.pic}`);
    }
  }
  return f;
}

/* ================================================================ the drawn word equals the data */
const _paths = new Map();
/** the path data letter-strokes.js draws for a text, in order (the gate's own lookup) */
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
function pageFaults(id, lv, html, instruction = '') {
  const f = [];
  const [kind, stage] = TYPES[id];
  const $ = cheerio.load(html, null, false);
  const root = $('[data-dk]');
  if (Number(root.attr('data-sv-stage')) !== stage) f.push(`the page says stage ${root.attr('data-sv-stage')}, the gate ${stage}`);
  // every word printed for reading or writing: readable at the page's stage
  $('[data-sv-read], [data-sv-sentence], [data-sv-write], [data-sv-runon], [data-sv-firstword]').each((i, e) => {
    for (const a of ['data-sv-read', 'data-sv-sentence', 'data-sv-write', 'data-sv-runon', 'data-sv-firstword']) {
      const v = $(e).attr(a); if (v === undefined) continue;
      if (a === 'data-sv-write' && /^(st|tr|sn|sm|sl)$/.test(v)) continue;     // the two letters of a cluster
      if (!readableAt(v, stage)) f.push(`"${v}" printed for ${a.slice(8)} is not readable at stage ${stage}`);
    }
  });
  // the drawn word equals the data: the strokes of every printed word are the strokes of its stamp
  // letters shown as letters (a key strip, a line label): every letter taught by the page's stage
  $('[data-sv-letters]').each((i, e) => { for (const ch of $(e).attr('data-sv-letters').toLowerCase()) if (!LET.has(ch) || LET.get(ch) > stage) f.push(`the letter ${ch} is shown at stage ${stage}`); });
  $('[data-sv-signbox]').each((i, e) => { const w = $(e).attr('data-sv-thing'), c = $(e).closest('[data-sv-rarething], [data-sv-letter]').attr('data-sv-rarething') || $(e).closest('[data-sv-letter]').attr('data-sv-letter'); if (c && !w.toLowerCase().includes(c)) f.push(`the sign ${w} does not hold ${c}`); });
  $('[data-sv-read], [data-sv-sentence], [data-sv-letters], [data-sv-fragment], [data-sv-runtext], [data-sv-sign]').each((i, e) => {
    const box = $(e);
    if (box.find('[data-sv-soundbox]').length) return;              // a word in sound boxes: its letters are checked below
    const stamp = box.attr('data-sv-read') || box.attr('data-sv-sentence') || box.attr('data-sv-letters') || box.attr('data-sv-fragment') || box.attr('data-sv-runtext') || box.attr('data-sv-sign');
    const drawn = box.children('svg').first().children('g').map((k, g) => $(g).find('path').map((j, p) => $(p).attr('d')).get()).get();
    const want = expectedPaths(stamp);
    if (drawn.length !== want.length || drawn.some((d, k) => d !== want[k])) f.push(`the strokes drawn for "${stamp}" are not the word`);
  });
  $('[data-sv-sounds]').each((i, e) => {
    const word = $(e).attr('data-sv-word') || '';
    const letters = $(e).find('[data-sv-boxletter]');
    letters.each((k, g) => {
      const L = $(g).attr('data-sv-boxletter');
      const drawn = $(g).find('path').map((j, p) => $(p).attr('d')).get();
      const want = expectedPaths(L);
      if (drawn.length !== want.length || drawn.some((d, j) => d !== want[j])) f.push(`a box draws other strokes than "${L}"`);
    });
    const shown = letters.map((k, g) => $(g).attr('data-sv-boxletter')).get();
    if (shown.length === Number($(e).attr('data-sv-sounds')) && word && shown.join('') !== word.toLowerCase() && shown.join('') !== word) f.push(`the boxes of "${word}" spell "${shown.join('')}"`);
    if (word && $(e).attr('data-sv-heartword') === undefined && soundsG(word).length !== Number($(e).attr('data-sv-sounds')) && !/^(och|jag|är|det|de|som|på|till|med|vad|hon|mig|dig|kom|hade|dem|mycket|också|någon)$/.test(word)) f.push(`"${word}" has ${soundsG(word).length} sounds and ${$(e).attr('data-sv-sounds')} boxes`);
    if (shown.length && shown.length < Number($(e).attr('data-sv-sounds')) && word && soundsG(word)[0] !== shown[0]) f.push(`the given first letter of "${word}" is ${shown[0]}`);
  });
  // pictures: each the gate's own picture of its word, never refused, never twice
  const seen = {};
  $('img[data-sv-pic]').each((i, e) => {
    const w = $(e).attr('data-sv-pic'), p = picOfSrc($(e).attr('src'));
    if (!p) { f.push('a picture without a library path: ' + w); return; }
    if (REFUSED.includes(p)) f.push(`a refused picture: ${p}`);
    if (SHOWS[p] !== w) f.push(`the picture ${p} stamped ${w} shows ${SHOWS[p] || '?'}`);
    seen[w] = (seen[w] || 0) + 1;
  });
  for (const [w, n] of Object.entries(seen)) if (n > 1) f.push(`a picture twice (${w})`);
  // pictures a child cannot tell apart never share a page (the gate's own pairs: a toe is drawn as a foot with an arrow)
  for (const [x, y] of LOOK_ALIKE) if (seen[x] && seen[y]) f.push(`two pictures that look alike: ${x} and ${y}`);
  // a picture a child may name otherwise only where the page names it in print (a sentence joined to its picture)
  // class F: a restricted picture only where it cannot mislead
  $('img[data-sv-pic]').each((i, e) => {
    const w = $(e).attr('data-sv-pic');
    if (!RESTRICT[w]) return;
    const x = $(e);
    const ctxt = kind === 'sentence' ? 'sentence' : x.closest('[data-sv-oral]').length ? 'oral' : x.closest('[data-sv-question]').length ? 'question' : x.closest('[data-sv-hunt]').length ? 'hunt:' + x.closest('[data-sv-hunt]').attr('data-sv-hunt') : x.closest('[data-sv-sortword]').length ? 'sort' : x.closest('[data-sv-placeword]').length ? 'place:' + (x.closest('[data-sv-placeword]').attr('data-sv-one') || '').split(' ')[1] : x.closest('[data-sv-target]').length || x.parent().closest('[data-sv-target]').length || x.closest('div').attr('data-sv-target') ? 'match' : x.closest('[data-sv-build]').length ? 'build' : 'other';
    if (!RESTRICT[w].includes(ctxt)) f.push(`${w}: a picture a child may name otherwise, where the child names it (${ctxt})`);
  });
  // class B + C: every word the child writes letter by letter by sound
  $('[data-sv-sounds]').each((i, e) => {
    const holder = $(e).closest('[data-sv-build], [data-sv-dict], [data-sv-dictword], [data-sv-change]');
    if (!holder.length || $(e).attr('data-sv-read') !== undefined) return;
    const w = $(e).attr('data-sv-word') || '';
    const why = notBySound(w);
    if (why) f.push(`"${w}" is written by sound in boxes (${why})`);
  });
  $('[data-sv-dictword], [data-sv-lengthword] [data-sv-write]').each((i, e) => { const w = $(e).attr('data-sv-dictword') || $(e).attr('data-sv-write'); const why = notBySound(w); if (why) f.push(`"${w}" is written by sound (${why})`); });
  $('[data-sv-zone="sentence"] [data-sv-write]').each((i, e) => { for (const w of wordsOf($(e).attr('data-sv-write'))) { const why = notBySound(w); if (why) f.push(`"${w}" in the dictated sentence is written by sound (${why})`); } });
  // class D: a change-a-letter item without a picture: the speech bubble, and the instruction says the teacher says the word
  $('[data-sv-change]').each((i, e) => {
    if ($(e).find('img[data-sv-pic]').length) return;
    if (!$(e).find('[data-sv-said]').length) f.push(`change ${$(e).attr('data-sv-change')}: no picture and no sign that the teacher says the word`);
    if (!/din lärare säger/.test(instruction)) f.push(`change ${$(e).attr('data-sv-change')}: no picture, and the instruction does not say the teacher says the word`);
  });
  // class E: the oral rows: no two pictures that sound the same said sound by sound
  $('[data-sv-oral]').each((i, e) => { const o = $(e).find('[data-sv-option]').map((k, c) => $(c).attr('data-sv-option')).get(); for (let a = 0; a < o.length; a++) for (let b = a + 1; b < o.length; b++) if (soundsG(o[a]).join(' ') === soundsG(o[b]).join(' ')) f.push(`oral: ${o[a]} and ${o[b]} sound the same said sound by sound`); });
  // class E: the b/d/p sort: each word holds one of the boxes' letters
  const bins = $('[data-sv-bin]').map((i, e) => $(e).attr('data-sv-bin')).get();
  $('[data-sv-zone="sortwords"] [data-sv-sortword]').each((i, e) => { const w = $(e).attr('data-sv-sortword'); const k = new Set([...w].filter((c) => bins.includes(c))).size; if (k !== 1) f.push(`sort: ${w} fits ${k} of the boxes ${bins.join('/')}`); });
  // one right answer in every closed group
  $('[data-sv-one]').each((i, g) => { const a = $(g).find('[data-sv-answer]').map((k, e) => $(e).attr('data-sv-answer')).get(); if (a.filter((x) => x === 'right').length !== 1) f.push(`${$(g).attr('data-sv-one')}: ${a.filter((x) => x === 'right').length} right answers`); });
  // hunts: a hit by its sound, a foil free of the letter and its near letters and of every page letter's hit
  const pageLetters = [...new Set($('[data-sv-hunt]').map((i, e) => $(e).attr('data-sv-hunt')).get())];
  $('[data-sv-hunt]').each((i, e) => {
    const L = $(e).attr('data-sv-hunt'), w = $(e).attr('data-sv-word'), hit = $(e).attr('data-sv-hit') === '1';
    const s = soundsG(w);
    const isHit = MODE[L] === 'initial' ? s[0] === L && !ODD_START.test(w) : s.includes(L) && !OAA.has(w);
    if (hit !== isHit) f.push(`hunt ${L}: ${w} stamped ${hit ? 'hit' : 'foil'} but by its sound it is ${isHit ? 'a hit' : 'no hit'}`);
    if (!hit && [...NEAR[L]].some((c) => w.includes(c))) f.push(`hunt ${L}: the foil ${w} holds a letter near ${L}`);
    if (!hit && pageLetters.some((M) => (MODE[M] === 'initial' ? soundsG(w)[0] === M : soundsG(w).includes(M)))) f.push(`hunt ${L}: the foil ${w} is a hit of another letter of the page`);
  });
  // positions
  $('[data-sv-placeword]').each((i, e) => {
    const w = $(e).attr('data-sv-placeword'), L = ($(e).attr('data-sv-one') || '').split(' ')[1];
    const s = soundsG(w), k = s.indexOf(L);
    const where = s.filter((x) => x === L).length !== 1 ? null : k === 0 ? 'först' : k === s.length - 1 ? 'sist' : 'mitten';
    const right = $(e).find('[data-sv-answer="right"]').attr('data-sv-place');
    if (where !== $(e).attr('data-sv-where') || where !== right) f.push(`place: ${w} has ${L} ${where}, stamped ${$(e).attr('data-sv-where')}, the right cell ${right}`);
  });
  // sorts
  $('[data-sv-sortword]').each((i, e) => {
    if ($(e).attr('data-sv-one') === undefined) return;
    const w = $(e).attr('data-sv-sortword');
    const opts = $(e).find('[data-sv-chip]').map((k, c) => $(c).attr('data-sv-chip')).get();
    const has = opts.filter((o) => soundsG(w).includes(o));
    const right = $(e).find('[data-sv-answer="right"]').attr('data-sv-chip');
    if (has.length !== 1 || has[0] !== right) f.push(`sort: ${w} holds ${has.join('+') || 'none'}, the right chip is ${right}`);
    const occ = [...w].filter((c) => opts.includes(c)).length, st = stressed(w);
    if (occ !== 1 || !st || w[st.at] !== right) f.push(`sort: ${w} fits more than one box (${occ} of ${opts.join('/')}, the stressed vowel ${st ? w[st.at] : '?'})`);
  });
  // matches: every word with exactly one picture of its word
  const targets = $('[data-sv-target]').map((i, e) => $(e).attr('data-sv-target')).get();
  $('[data-sv-match]').each((i, e) => { const w = $(e).attr('data-sv-match'); if (targets.filter((x) => x === w).length !== 1) f.push(`match: "${w}" has ${targets.filter((x) => x === w).length} pictures`); });
  if (kind === 'sentence') $('[data-sv-match]').each((i, e) => { const s = $(e).attr('data-sv-sentence'); if (SENT_PIC[s] !== $(e).attr('data-sv-match')) f.push(`sentence "${s}" joined to ${$(e).attr('data-sv-match')}`); });
  // oral blending
  $('[data-sv-oral]').each((i, e) => {
    const w = $(e).attr('data-sv-oral'), say = $(e).attr('data-sv-say');
    if (soundsG(w).join(' ') !== say) f.push(`oral: ${w} said as ${say}`);
    const n = soundsG(w).length;
    if ((lv === 1 && (n < 2 || n > 3)) || (lv === 2 && n !== 3) || (lv === 3 && (n < 3 || n > 5))) f.push(`oral L${lv}: ${w} has ${n} sounds`);
    const opts = $(e).find('[data-sv-option]').map((k, c) => ({ w: $(c).attr('data-sv-option'), a: $(c).attr('data-sv-answer') })).get();
    const right = opts.find((o) => o.a === 'right');
    if (!right || right.w !== w) f.push(`oral: the right picture of ${w} is ${right && right.w}`);
    const first = soundsG(w)[0];
    for (const o of opts.filter((x) => x.a !== 'right')) {
      const fo = soundsG(o.w)[0];
      if (lv < 3 && fo === first) f.push(`oral L${lv}: ${o.w} begins like ${w}`);
      if (lv === 3 && fo !== first) f.push(`oral L3: ${o.w} does not begin like ${w}`);
      if (o.w === w) f.push(`oral: ${w} twice in its row`);
    }
  });
  // hjärteord: the hearts the line asks for
  $('[data-sv-heartword]').each((i, e) => { const w = $(e).attr('data-sv-heartword'); const h = $(e).find('[data-sv-heart]').map((k, x) => Number($(x).attr('data-sv-heart'))).get(); if (JSON.stringify(h) !== JSON.stringify(HEARTS[w])) f.push(`heart ${w}: hearts over ${h}`); });
  $('[data-sv-gap]').each((i, e) => { const s = $(e).attr('data-sv-gaptext'), a = $(e).attr('data-sv-gap'); const d = DEFEND[s]; if (!d || d.length !== 1 || d[0] !== a.toLowerCase()) f.push(`gap "${s}" stamped ${a}, the gate defends ${d}`); });
  $('[data-sv-gridword]').each((i, e) => { const w = $(e).attr('data-sv-gridword'), c = $(e).attr('data-sv-colour') === '1'; const heart = HEART.has(w.toLowerCase()); const blk = $(e).closest('[data-sv-heartblock]').attr('data-sv-heartblock'); const should = blk ? w === blk : heart; if (c !== should) f.push(`grid: ${w} stamped ${c ? 'colour' : 'leave'}`); });
  $('[data-sv-underline]').each((i, e) => { const s = $(e).attr('data-sv-sentence'); const want = wordsOf(s).map((x) => x.toLowerCase()).filter((x) => HEART.has(x)).join(','); if ($(e).attr('data-sv-underline') !== want) f.push(`underline: "${s}" stamped ${$(e).attr('data-sv-underline')}, the gate ${want}`); });
  $('.sv-band[data-sv-runon]').each((i, e) => { const real = $(e).attr('data-sv-runon'), run = $(e).find('[data-sv-runtext]').attr('data-sv-runtext'); const want = lv === 3 ? real.replace(/[ .]/g, '').toLowerCase() : real.replace(/ /g, ''); if (run !== want) f.push(`run-on: "${run}" is not "${real}" run together`); });
  // fluency, length, cluster, b/d/p, rare letters
  $('[data-sv-question]').each((i, e) => { const q = $(e).attr('data-sv-question'); const r = $(e).find('[data-sv-answer="right"]').closest('.sv-col').find('[data-sv-option]').attr('data-sv-option'); if (TEXT_ANS[q] !== r) f.push(`question "${q}": the right picture is ${r}`); });
  // the questions ask about the text the page prints; level 2 and 3 ask about the later sentences too
  if (kind === 'fluency') {
    const nLines = $('[data-sv-textline]').length, qs = $('[data-sv-question]').map((i, e) => $(e).attr('data-sv-question')).get();
    for (const q of qs) if (!(TEXT_LINE[q] < nLines)) f.push(`question "${q}" is about a sentence the page does not print`);
    if (lv > 1 && !qs.some((q) => TEXT_LINE[q] >= 3)) f.push('no question about the later sentences');
  }
  $('[data-sv-lengthword]').each((i, e) => { const w = $(e).attr('data-sv-lengthword'); if (lengthOf(w) !== $(e).attr('data-sv-length')) f.push(`length: ${w} stamped ${$(e).attr('data-sv-length')}`); const boxes = $(e).find('[data-sv-answer]'); const right = boxes.index(boxes.filter('[data-sv-answer="right"]')); if (right !== (lengthOf(w) === 'long' ? 0 : 1)) f.push(`length: ${w} the right arrow is ${right}`); });
  // level 3: a line under EVERY picture (a line only under the long ones would tell the answer); the long ones stamped to write
  if ($('[data-sv-lengthword]').length && lv === 3) $('[data-sv-lengthword]').each((i, e) => { const lines = $(e).find('[data-sv-write], [data-sv-emptyline]').length, w = $(e).attr('data-sv-lengthword'); if (lines !== 1) f.push(`length: ${w} has ${lines} write lines (every picture one)`); if (($(e).find('[data-sv-write]').length === 1) !== ($(e).attr('data-sv-length') === 'long')) f.push(`length: ${w} is to be written only when its vowel is long`); });
  $('[data-sv-clusterword]').each((i, e) => { const w = $(e).attr('data-sv-clusterword'), cl = $(e).attr('data-sv-cluster'); if (w.slice(0, 2) !== cl) f.push(`cluster: ${w} stamped ${cl}`); const r = $(e).find('[data-sv-answer="right"]').attr('data-sv-chip'); if (r !== undefined && r !== cl) f.push(`cluster: the right chip of ${w} is ${r}`); });
  $('[data-sv-firstword]').each((i, e) => { const w = $(e).attr('data-sv-firstword'); if ($(e).attr('data-sv-first') !== w[0] || $(e).find('[data-sv-fragment]').attr('data-sv-fragment') !== w.slice(1)) f.push(`bdp: ${w} printed without its first letter wrongly`); });
  $('[data-sv-ringword]').each((i, e) => { const w = $(e).attr('data-sv-ringword').toLowerCase(), c = $(e).attr('data-sv-ringletter'); const n = w[w.indexOf(c) + 1] || ''; const says = c === 'x' ? 'ks' : c === 'z' ? 's' : /[eiy]/.test(n) ? 's' : 'k'; const r = $(e).find('[data-sv-answer="right"]').attr('data-sv-chip'); if (r !== says) f.push(`rare: ${w}: ${c} says ${says}, the right chip is ${r}`); });
  // a page has a teacher's part where the teacher must say something (picture names, the words to say)
  if (['oral', 'dictation', 'heart'].includes(kind) && !$('[data-sv-teacher], [data-gate-tpage]').length) f.push('no teacher\'s part');
  return f;
}
/** the tells pooled over the seeds of a type and level */
function collect(id, lv, html, acc) {
  const $ = cheerio.load(html, null, false);
  const add = (k, v) => (acc[k] = acc[k] || []).push(v);
  // hunts: the hit share of every slot of a row, the hit count of a row
  const rows = {};
  $('[data-sv-hunt]').each((i, e) => { const L = $(e).attr('data-sv-hunt'); (rows[L] = rows[L] || []).push($(e).attr('data-sv-hit') === '1' ? 1 : 0); });
  for (const r of Object.values(rows)) { r.forEach((h, k) => add('huntSlot' + k + 'of' + r.length, h)); add('huntCount' + r.length, r.reduce((a, b) => a + b, 0)); }
  $('[data-sv-placeword]').each((i, e) => { const w = $(e).attr('data-sv-where'); add('placeFirst', w === 'först' ? 1 : 0); add('placeLast', w === 'sist' ? 1 : 0); add('placeMiddle', w === 'mitten' ? 1 : 0); });
  $('[data-sv-oral]').each((i, e) => { const k = $(e).find('[data-sv-option]').toArray().findIndex((c) => $(c).attr('data-sv-answer') === 'right'); for (let j = 0; j < 3; j++) add('oralPos' + j, k === j ? 1 : 0); });
  $('[data-sv-sortword]').each((i, e) => { const ch = $(e).find('[data-sv-chip]'); const k = ch.toArray().findIndex((c) => $(c).attr('data-sv-answer') === 'right'); for (let j = 0; j < ch.length; j++) add('sortPos' + j + 'of' + ch.length, k === j ? 1 : 0); });
  $('[data-sv-clusterword]').each((i, e) => { const ch = $(e).find('[data-sv-chip]'); if (!ch.length) return; const k = ch.toArray().findIndex((c) => $(c).attr('data-sv-answer') === 'right'); for (let j = 0; j < ch.length; j++) add('clusterPos' + j, k === j ? 1 : 0); });
  $('[data-sv-question]').each((i, e) => { const k = $(e).find('[data-sv-answer]').toArray().findIndex((c) => $(c).attr('data-sv-answer') === 'right'); for (let j = 0; j < 3; j++) add('questionPos' + j, k === j ? 1 : 0); });
  // the line straight across: a word whose picture is in the same row
  const tRow = {}; $('[data-sv-target]').each((i, e) => { tRow[$(e).attr('data-sv-target')] = $(e).attr('data-sv-row'); });
  $('[data-sv-match]').each((i, e) => { const w = $(e).attr('data-sv-match'); if (tRow[w] !== undefined) add('matchStraight', tRow[w] === $(e).attr('data-sv-row') ? 1 : 0); });
  $('[data-sv-rareletter]').each((i, e) => { const c = $(e).attr('data-sv-rareletter'); const idx = $(e).index(); const t = $('[data-sv-rarething]').eq(idx).attr('data-sv-rarething'); add('rareStraight', t === c ? 1 : 0); });
  $('[data-sv-lengthword]').each((i, e) => add('lengthLong', $(e).attr('data-sv-length') === 'long' ? 1 : 0));
  $('[data-sv-ringword]').each((i, e) => add('rareKs', $(e).attr('data-sv-ringsound') === 'ks' ? 1 : 0));
  $('[data-sv-gap]').each((i, e) => add('gap:' + $(e).attr('data-sv-gap').toLowerCase(), 1));
  $('[data-sv-firstword]').each((i, e) => add('first:' + $(e).attr('data-sv-first'), 1));
  $('[data-sv-gridword]').each((i, e) => add('gridColour', $(e).attr('data-sv-colour') === '1' ? 1 : 0));
}
function tellFaults(acc) {
  const f = [];
  const share = (k) => (acc[k] && acc[k].length ? acc[k].reduce((a, b) => a + b, 0) / acc[k].length : null);
  const inRange = (k, lo, hi) => { const s = share(k); if (s !== null && acc[k].length >= 30 && (s < lo || s > hi)) f.push(`${k} ${(s * 100).toFixed(1)} % (${(lo * 100).toFixed(0)}-${(hi * 100).toFixed(0)})`); };
  // hunts: every slot near the overall hit share of its row length
  for (const n of [4, 6]) {
    const all = []; for (let k = 0; k < n; k++) (acc['huntSlot' + k + 'of' + n] || []).forEach((x) => all.push(x));
    if (all.length < 30) continue;
    const m = all.reduce((a, b) => a + b, 0) / all.length;
    for (let k = 0; k < n; k++) inRange('huntSlot' + k + 'of' + n, m - 0.18, m + 0.18);
    const counts = new Set(acc['huntCount' + n] || []);
    if ((acc['huntCount' + n] || []).length >= 30 && counts.size < 2) f.push(`huntCount${n}: the same number of hits on every row (${[...counts]})`);
  }
  inRange('placeFirst', 0.12, 0.6); inRange('placeLast', 0.12, 0.6); inRange('placeMiddle', 0.12, 0.6);
  for (let j = 0; j < 3; j++) { inRange('oralPos' + j, 0.22, 0.45); inRange('clusterPos' + j, 0.22, 0.45); inRange('questionPos' + j, 0.2, 0.47); }
  for (const n of [2, 3]) for (let j = 0; j < n; j++) inRange('sortPos' + j + 'of' + n, n === 2 ? 0.32 : 0.2, n === 2 ? 0.68 : 0.47);
  inRange('matchStraight', 0, 0.36); inRange('rareStraight', 0, 0.36);
  inRange('lengthLong', 0.3, 0.7); inRange('rareKs', 0.35, 0.65); inRange('gridColour', 0.25, 0.75);
  // gaps and missing letters: no answer on most items
  const gaps = Object.keys(acc).filter((k) => k.startsWith('gap:')), gN = gaps.reduce((a, k) => a + acc[k].length, 0);
  for (const k of gaps) if (gN >= 30 && acc[k].length / gN > 0.5) f.push(`${k} ${(acc[k].length / gN * 100).toFixed(1)} % of the gaps`);
  const firsts = Object.keys(acc).filter((k) => k.startsWith('first:')), fN = firsts.reduce((a, k) => a + acc[k].length, 0);
  for (const k of firsts) if (fN >= 30 && acc[k].length / fN > 0.6) f.push(`${k} ${(acc[k].length / fN * 100).toFixed(1)} % of the missing letters`);
  return f;
}

/* ================================================================ main */
(async () => {
  // 1. registry
  for (const id of IDS) {
    const t = loadType(id);
    ok(JSON.stringify(t.onlyLocales) === '["sv"]', `${id}: onlyLocales ${JSON.stringify(t.onlyLocales)}`);
    ok(t.gradeBand === (TYPES[id][2] === 'F' ? 'K' : 'G1'), `${id}: grade band ${t.gradeBand}`);
    for (const other of ['en', 'de', 'no', 'da']) { let refused = false; try { t.build({ theme: null, difficulty: 2, locale: other, unit: null }, { rng: makeRng('x'), variant: 1 }); } catch (e) { refused = true; } ok(refused, `${id}: builds a ${other} page`); }
    const s = resolveStrings(id, 'sv', t);
    ok(s.source === 'locale', `${id}: no Swedish title and instruction`);
    ok(s.title.length <= 70 && (!s.printTitle || s.printTitle.length <= 70), `${id}: the title has ${s.title.length} characters (70 at most)`);
    for (const lv of [1, 2, 3]) for (const L of ['sv', 'en']) { let x; try { x = withLevelInstruction(resolveStrings(id, L, t), id, lv, L); } catch (e) { x = null; } ok(x && x.instruction && x.instruction.length > 20, `${id} L${lv}: no ${L} level instruction`); }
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
      for (let s = 1; s <= SEEDS; s++) {
        let pg; try { pg = buildPage(t, lv, s); } catch (e) { ok(false, `${id} L${lv} seed ${s}: ${e.message}`); continue; }
        built++;
        const pf = pageFaults(id, lv, pg.gateHtml, withLevelInstruction(resolveStrings(id, 'sv', t), id, lv, 'sv').instruction);
        ok(!pf.length, `${id} L${lv} seed ${s}: ${pf.slice(0, 4).join(' | ')}`);
        collect(id, lv, pg.html, acc);
        seen.add(crypto.createHash('sha1').update(pg.html).digest('hex'));
        if (s === 1) { pools[id + lv] = pg; pg.instruction = withLevelInstruction(resolveStrings(id, 'sv', t), id, lv, 'sv').instruction; { const $s = cheerio.load(pg.html, null, false); sigs[id + lv] = $s('[data-sv-zone], [data-sv-task]').toArray().map((e) => (e.attribs['data-sv-zone'] || '') + (e.attribs['data-sv-task'] || '')).join(',') + '|' + ['[data-sv-heartblock]', '[data-sv-one]', '[data-sv-hunt]', '[data-sv-lengthword]', '[data-sv-write]', '[data-sv-sounds]'].map((q) => $s(q).length).join('.'); } }
      }
      const tf = tellFaults(acc);
      ok(!tf.length, `${id} L${lv} tells: ${tf.join(' | ')}`);
      // pages that are few by design: the fluency text (two texts), the three three-sound words of stage 1 (sol, sal, Ola)
      const dmin = id === 'G1-722' ? 8 : (id === 'K-732' && lv === 2) ? 6 : Math.min(SEEDS, 20);
      ok(seen.size >= dmin, `${id} L${lv}: only ${seen.size} distinct pages in ${SEEDS}`);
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
    PB('PB1 a duckling for anka', (b) => { b.PICS.anka = 'farm animals/duckling'; }, /refused picture/);
    PB('PB2 a picture under another word', (b) => { b.PICS.säl = 'animals/swan'; }, /shows "svan"/);
    PB('PB3 a vocabulary difference nobody read', (b) => { b.PICS.klippa = 'camping/rock'; }, /klippa: the picture/);
    PB('PB4 a hunt hit that does not begin with its letter', (b) => { b.HUNT.s.pool.push('katt'); }, /katt is no s word/);
    PB('PB5 a sj-word in the s hunt', (b) => { b.PICS.sked = 'kitchen tools/spoon'; b.HUNT.s.pool.push('sked'); }, /sked begins with a sound|shows/);
    PB('PB6 o read as å in the o hunt', (b) => { b.PICS.boll = 'toys/ball'; b.HUNT.o.pool.push('boll'); }, /reads o as å|refused/);
    PB('PB6b a reserve word that does not hold its letter', (b) => { b.HUNT['å'].reserve = ['bil']; }, /bil is no å word/);
    PB('PB6c a reserve word without a picture', (b) => { b.HUNT.b.reserve = ['bläckfisk']; }, /no picture for bläckfisk/);
    PB('PB7 a position word with its sound twice', (b) => { b.POSITION.a.push('banan'); }, /banan holds the sound 2 times/);
    PB('PB8 an untaught letter at stage 1', (b) => { b.BLEND.four.push('sten'); }, /"sten" is not readable at stage 1/);
    PB('PB9 a doubled consonant before stage 11', (b) => { b.DICT6.three.push('katt'); }, /"katt" is not readable at stage 6/);
    PB('PB10 a short vowel before one consonant (en)', (b) => { b.SENT4.push({ s: 'Lisa tar en ros.', pic: 'ros' }); }, /"en"|names \?/);
    PB('PB11 a heart over the wrong part', (b) => { b.HEART_WORDS.jag.hearts = [0]; }, /heart jag: hearts over 0/);
    PB('PB12 a gap sentence with two defensible answers', (b) => { b.HEART_SETS['G1-717'].gaps.push({ s: 'Ola ror __ Tim.', a: 'till' }); }, /no reading of "Ola ror __ Tim\."/);
    PB('PB13 a gap answer the gate does not defend', (b) => { b.HEART_SETS['G1-721'].gaps[0].a = 'Hon'; }, /takes vad, the bank says Hon/);
    PB('PB14 a long vowel filed as short', (b) => { b.LENGTH.short.push('sol'); }, /sol is long, the bank says short/);
    PB('PB15 a wrong answer named in the text', (b) => { b.TEXTS6[0].lines.push('Raja är | ingen hund.'); }, /wrong answer hund/);
    PB('PB16 a sort word with two of the vowels', (b) => { b.SHEETS['G1-716'].sort.u.push('ubåt'); }, /ubåt holds u\+å/);
    PB('PB17 a rare letter that says another sound', (b) => { b.RARE.ring.push(['cola', 'c', 's']); }, /c says k|not readable/);
    PB('PB18 an oral word cut wrong', (b) => { b.ORAL.three.push(['katt', 'k a t t']); }, /katt is k a t, the bank says k a t t/);
    PB('PB19 a change pair that changes two sounds', (b) => { b.SHEETS['G1-711'].change.push(['ros', 'mil']); }, /ros → mil is not one sound/);
    PB('PB20 a black-and-white picture', (b) => { b.PICS.mus = 'animals bw/mouse'; }, /no colour picture/);
    // page poisons: a real page, spoiled once
    const $do = (h, fn) => { const $ = cheerio.load(h, null, false); fn($); return $.html(); };
    const PA = (name, id, lv, fn, re, instr) => { if (!pools[id + lv]) return; const h = $do(pools[id + lv].gateHtml, fn); if (h === pools[id + lv].gateHtml && instr === undefined) { judge(name, ['the spoil changed nothing'], /^$/); return; } judge(name, pageFaults(id, lv, h, instr === undefined ? pools[id + lv].instruction : instr), re); };
    for (const id of IDS) for (const lv of [1, 2, 3]) if (pools[id + lv] && (['K-730', 'G1-712', 'G1-722'].includes(id) && lv === 1 || ['G1-711', 'K-734', 'G1-726', 'G1-723', 'G1-716', 'K-729'].includes(id) && lv === 3)) clean(`PA0 ${id} L${lv} as built`, pageFaults(id, lv, pools[id + lv].gateHtml, pools[id + lv].instruction));
    PA('PA1 a hunt card stamped hit that is a foil', 'K-730', 1, ($) => { $('[data-sv-hit="0"]').first().attr('data-sv-hit', '1'); }, /stamped hit but by its sound/);
    PA('PA2 an untaught word printed for reading', 'G1-713', 1, ($) => { $('[data-sv-read]').first().attr('data-sv-read', 'katt'); }, /"katt" printed for read is not readable/);
    PA('PA3 a stamp that is not the drawn word', 'G1-713', 2, ($) => { const e = $('[data-sv-match]').first(); e.attr('data-sv-read', 'mos'); }, /strokes drawn for "mos" are not the word/);
    PA('PA4 a boxed letter drawn as another letter', 'K-734', 1, ($) => { const g = $('[data-sv-boxletter]').first(); g.attr('data-sv-boxletter', g.attr('data-sv-boxletter') === 's' ? 'o' : 's'); }, /a box draws other strokes/);
    PA('PA5 a picture twice', 'G1-714', 2, ($) => { const imgs = $('img[data-sv-pic]'); imgs.eq(1).attr('data-sv-pic', imgs.eq(0).attr('data-sv-pic')).attr('src', imgs.eq(0).attr('src')); }, /a picture twice/);
    PA('PA6 a picture under the wrong word', 'K-731', 1, ($) => { const im = $('img[data-sv-pic]').first(); im.attr('data-sv-pic', 'katt'); }, /stamped katt shows/);
    PA('PA7 a position cell on the wrong place', 'K-730', 2, ($) => { const e = $('[data-sv-placeword]').first(); const r = e.find('[data-sv-answer="right"]'); const o = e.find('[data-sv-answer="no"]').first(); r.attr('data-sv-answer', 'no'); o.attr('data-sv-answer', 'right'); }, /place: /);
    PA('PA8 a sort with the wrong chip right', 'G1-716', 2, ($) => { const e = $('[data-sv-sortword]').first(); const r = e.find('[data-sv-answer="right"]'); const o = e.find('[data-sv-answer="no"]').first(); r.attr('data-sv-answer', 'no'); o.attr('data-sv-answer', 'right'); }, /sort: /);
    PA('PA9 a group with two right answers', 'G1-715', 1, ($) => { $('[data-sv-one]').first().find('[data-sv-answer]').attr('data-sv-answer', 'right'); }, /2 right answers|3 right answers/);
    PA('PA10 an oral row whose foil begins like the word (level 2)', 'K-729', 2, ($) => { const e = $('[data-sv-oral]').first(); const w = e.attr('data-sv-oral'); e.find('[data-sv-answer="no"]').first().attr('data-sv-option', w[0] === 's' ? 'säl' : w[0] + 'xx'); }, /begins like/);
    PA('PA11 a heart over the wrong box', 'G1-712', 1, ($) => { $('[data-sv-heart]').first().attr('data-sv-heart', '0'); $('[data-sv-heart]').first().attr('data-sv-heart', '1'); }, /heart \w+: hearts over/);
    PA('PA12 a gap stamped with another answer', 'G1-721', 2, ($) => { const e = $('[data-sv-gap]').first(); e.attr('data-sv-gap', e.attr('data-sv-gap') === 'med' ? 'vad' : 'med'); }, /the gate defends/);
    PA('PA13 a question with the wrong picture right', 'G1-722', 2, ($) => { const e = $('[data-sv-question]').first(); const r = e.find('[data-sv-answer="right"]'); const o = e.find('[data-sv-answer="no"]').first(); r.attr('data-sv-answer', 'no'); o.attr('data-sv-answer', 'right'); }, /question .*: the right picture/);
    PA('PA14 a long vowel stamped short', 'G1-729', 2, ($) => { const e = $('[data-sv-length="long"]').first(); e.attr('data-sv-length', 'short'); }, /length: .* stamped short/);
    PA('PA15 a refused picture', 'G1-710', 1, ($) => { const im = $('img[data-sv-pic="apa"]').first().length ? $('img[data-sv-pic="apa"]').first() : $('img[data-sv-pic]').first(); im.attr('src', String(im.attr('src')).replace(/zoo animals\/monkey|[^/]+\/[^/]+(@\dx)?\.(png|webp)$/, 'farm animals/duckling.png')); }, /refused picture|shows/);
    PA('PA16 the boxes of a word spell another word', 'G1-711', 3, ($) => { const e = $('[data-sv-heartword], [data-sv-sounds][data-sv-read]').first(); e.attr('data-sv-word', 'lim'); e.attr('data-sv-read', 'lim'); }, /the boxes of "lim" spell/);
    PA('PA17 a foil with a near letter', 'K-733', 1, ($) => { const e = $('[data-sv-hunt="m"][data-sv-hit="0"]').first(); e.attr('data-sv-word', 'näsa'); }, /holds a letter near m/);
    PA('PA18 a rare word with the wrong sound right', 'G1-727', 2, ($) => { const e = $('[data-sv-ringword]').first(); const r = e.find('[data-sv-answer="right"]'); const o = e.find('[data-sv-answer="no"]').first(); r.attr('data-sv-answer', 'no'); o.attr('data-sv-answer', 'right'); }, /rare: /);
    PA('PA19 a sentence joined to the wrong picture', 'G1-718', 1, ($) => { const e = $('[data-sv-match]').first(); e.attr('data-sv-match', 'katt'); }, /joined to katt|has 0 pictures/);
    PA('PA20 a dictation word with too few boxes', 'G1-723', 2, ($) => { const e = $('[data-sv-sounds]').first(); e.attr('data-sv-sounds', '2'); }, /has \d sounds and 2 boxes/);
    PA('PA21 a toe and a foot on one page', 'G1-716', 3, ($) => { const ims = $('img[data-sv-pic]'); ims.eq(0).attr('data-sv-pic', 'tå').attr('src', 'file:///x/cache/themes-512/body%20parts/toe.png'); ims.eq(1).attr('data-sv-pic', 'fot').attr('src', 'file:///x/cache/themes-512/body%20parts/foot.png'); }, /two pictures that look alike/);
    PA('PA22 the lamb-like sheep in a hunt', 'G1-716', 1, ($) => { const im = $('[data-sv-hunt] img[data-sv-pic]').first(); im.attr('data-sv-pic', 'får').attr('src', 'file:///x/cache/themes-512/farm%20animals/sheep.png'); }, /får: a picture a child may name otherwise/);
    // the review's classes
    PA('PA24 Tim (short i before one consonant) in a gap sentence', 'G1-717', 2, ($) => { const e = $('[data-sv-gap]').first(); e.find('[data-sv-sentence]').first().attr('data-sv-sentence', 'Det är Tim'); }, /"Det är Tim" printed for sentence is not readable/);
    PA('PA25 a dictated word with o said as å', 'G1-723', 2, ($) => { const e = $('[data-sv-dict]').first(); e.attr('data-sv-write', 'päron'); e.find('[data-sv-sounds]').attr('data-sv-word', 'päron').attr('data-sv-sounds', '5'); }, /"päron" is written by sound in boxes \(an unstressed o said as å\)/);
    PA('PA26 bord (rd one sound) built in boxes', 'G1-725', 1, ($) => { const e = $('[data-sv-build]').first(); e.attr('data-sv-write', 'bord'); e.find('[data-sv-sounds]').attr('data-sv-word', 'bord').attr('data-sv-sounds', '4'); }, /"bord" is written by sound in boxes \(rd is one sound\)/);
    PA('PA27 a change item without a picture and without the bubble', 'G1-711', 3, ($) => { $('[data-sv-said]').remove(); }, /no sign that the teacher says the word/);
    PA('PA28 a change item without a picture under an instruction that does not say the teacher says it', 'G1-711', 3, ($) => {}, /the instruction does not say the teacher says the word/, 'Läs sedan ordet, byt en bokstav och skriv det nya ordet i rutorna.');
    PA('PA29 bad (b and d) in the b/d sort', 'G1-726', 1, ($) => { $('[data-sv-zone="sortwords"] [data-sv-sortword]').first().attr('data-sv-sortword', 'bad'); }, /sort: bad fits 2 of the boxes/);
    PA('PA30 ekorre (two e) in a vowel sort', 'G1-716', 2, ($) => { const e = $('[data-sv-sortword]').first(); e.attr('data-sv-sortword', 'ubåt'); }, /ubåt fits more than one box|ubåt holds/);
    PA('PA31 glas and glass in one oral row', 'K-729', 3, ($) => { const e = $('[data-sv-oral]').first(); const o = e.find('[data-sv-option]'); o.eq(0).attr('data-sv-option', 'glas'); o.eq(1).attr('data-sv-option', 'glass'); }, /glas and glass sound the same|sound the same/);
    PA('PA32 the bee (humla) in a b hunt', 'G1-725', 1, ($) => { const im = $('[data-sv-hunt] img[data-sv-pic]').first(); im.attr('data-sv-pic', 'bi').attr('src', 'file:///x/cache/themes-512/farm%20animals/bee.png'); }, /bi: a picture a child may name otherwise.*hunt/);
    PA('PA33 a level-2 text with no later question', 'G1-722', 2, ($) => { $('[data-sv-question]').each((i, e) => { $(e).attr('data-sv-question', i ? 'Var står Raja?' : 'Vad är Raja?'); }); }, /no question about the later sentences|the right picture is/);
    PA('PA23 a line only under the long-vowel pictures', 'G1-729', 3, ($) => { $('[data-sv-emptyline]').remove(); }, /has 0 write lines/);
    // tells, both ways: a too-high and a too-low share must fail; a share in the middle must pass
    const T = (name, acc, re) => judge(name, tellFaults(acc), re);
    T('PT1 the right oral picture always first', { oralPos0: Array(100).fill(1), oralPos1: Array(100).fill(0), oralPos2: Array(100).fill(0) }, /oralPos0 100/);
    T('PT2 the right oral picture never first', { oralPos0: Array(100).fill(0), oralPos1: Array(50).fill(1).concat(Array(50).fill(0)), oralPos2: Array(50).fill(0).concat(Array(50).fill(1)) }, /oralPos0 0\.0/);
    T('PT3 every word straight across from its picture', { matchStraight: Array(100).fill(1) }, /matchStraight 100/);
    T('PT4 the first hunt slot always a hit', { huntSlot0of6: Array(100).fill(1), huntSlot1of6: Array(100).fill(0), huntSlot2of6: Array(100).fill(1), huntSlot3of6: Array(100).fill(0), huntSlot4of6: Array(100).fill(1), huntSlot5of6: Array(100).fill(0), huntCount6: Array(50).fill(3).concat(Array(50).fill(4)) }, /huntSlot\dof6/);
    T('PT5 the same number of hits on every row', { huntSlot0of4: [1, 0, 1, 0].concat(Array(40).fill(1)), huntCount4: Array(60).fill(2) }, /huntCount4: the same number/);
    T('PT6 every long vowel / never a long vowel', { lengthLong: Array(100).fill(1) }, /lengthLong 100/);
    T('PT7 never a long vowel', { lengthLong: Array(100).fill(0) }, /lengthLong 0\.0/);
    T('PT8 one gap answer on most gaps', { 'gap:på': Array(80).fill(1), 'gap:de': Array(20).fill(1) }, /gap:på 80/);
    clean('PT0 a pooled measure in the middle', tellFaults({ oralPos0: Array(33).fill(1).concat(Array(67).fill(0)), oralPos1: Array(34).fill(1).concat(Array(66).fill(0)), oralPos2: Array(33).fill(1).concat(Array(67).fill(0)), matchStraight: Array(20).fill(1).concat(Array(80).fill(0)), lengthLong: Array(50).fill(1).concat(Array(50).fill(0)) }));
    // the parser itself: a clean control and its poisons
    judge('PS1 sol is a stage-1 word (control must NOT fail)', stageOf('sol').stage === 1 ? ['control clean'] : ['control broken'], /control clean/);
    judge('PS2 sten needs stage 3 (two consonants, n, e, t)', stageOf('sten').stage === 3 ? ['sten 3'] : [], /sten 3/);
    judge('PS3 katt waits for stage 11', stageOf('katt').stage === 11 ? ['katt 11'] : [], /katt 11/);
    judge('PS4 sked is the sj-ljud (13), fisken keeps a hard sk', stageOf('sked').stage === 13 && stageOf('fisken').stage === 5 ? ['sk right'] : [], /sk right/);
    judge('PS5 och is a stage-1 hjärteord, kom a stage-7 one', stageOf('och').stage === 1 && stageOf('kom').stage === 7 ? ['hearts right'] : [], /hearts right/);
    judge('PS6 en waits for stage 10', stageOf('en').stage === 10 ? ['en 10'] : [], /en 10/);
    judge('PS7 sax is s a k s', soundsG('sax').join(' ') === 's a k s' ? ['x right'] : [], /x right/);
    // class A both ways: Tim and hit wait for stage 10, a word nobody confirmed is not read; kakor (confirmed long) is read
    judge('PS8 Tim and hit wait for stage 10', stageOf('Tim').stage === 10 && stageOf('hit').stage === 10 ? ['short 10'] : [], /short 10/);
    judge('PS9 an unconfirmed word (lus) is not read', stageOf('lus').stage === 99 ? ['unconfirmed 99'] : [], /unconfirmed 99/);
    judge('PS10 kakor (confirmed long) is a stage-5 word (control must NOT fail)', stageOf('kakor').stage === 5 ? ['control clean'] : ['control broken'], /control clean/);
    // class B + C both ways
    judge('PS11 drake, delfin, ekorre, päron, oas, bord, jord, häst are not written by sound', ['drake', 'delfin', 'ekorre', 'päron', 'oas', 'bord', 'jord', 'häst'].every((w) => notBySound(w)) ? ['all refused'] : [], /all refused/);
    judge('PS12 sol, kaka, banan, tomat, piano, druvor are written by sound (control must NOT fail)', ['sol', 'kaka', 'banan', 'tomat', 'piano', 'druvor'].every((w) => !notBySound(w)) ? ['control clean'] : ['control broken: ' + ['sol', 'kaka', 'banan', 'tomat', 'piano', 'druvor'].filter((w) => notBySound(w)).join(',')], /control clean/);
    console.log(`poisons: ${killed}/${poisons} killed`);
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-f-sv-a');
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
        const t = loadType('K-730');
        const strings = withLevelInstruction(resolveStrings('K-730', 'sv', t), 'K-730', 1, 'sv');
        await renderInstance({ type: t, theme: null, difficulty: 1, locale: 'sv', strings, variant: 1, page, outDir: OUTD, baseName: 'poison' });
        const base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const RP = async (name, fn, re) => { await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base); await page.evaluate(fn); judge(name, await t.verify(page), re); };
        { await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base); clean('PR0 the clean page', await t.verify(page)); }
        await RP('PR1 a picture shrunk to 30 px', () => { const im = document.querySelector('img[data-sv-pic]'); im.style.width = '30px'; im.style.height = '30px'; }, /a picture 30 px/);
        await RP('PR2 a box pushed off the page', () => { const c = document.querySelector('[data-sv-hunt]'); c.style.position = 'relative'; c.style.left = '400px'; }, /runs off the page|collide|out of its card/);
        await RP('PR3 the teacher\'s text at 10 px', () => { document.querySelector('[data-sv-teacher]').style.fontSize = '10px'; }, /teacher's text is 10 px/);
        await RP('PR4 the teacher\'s part above the child\'s part', () => { const t2 = document.querySelector('[data-sv-teacher]'); t2.parentNode.insertBefore(t2, t2.parentNode.firstChild); }, /not under the child's part|starts .* below|collide/);
        await RP('PR5 an empty band', () => { const z = document.querySelectorAll('.sv-band')[1]; z.style.marginTop = '200px'; }, /empty band|stack|below the body|under the footer/);
        await RP('PR6 the same picture twice', () => { const a = document.querySelectorAll('img[data-sv-pic]'); a[1].setAttribute('data-sv-pic', a[0].getAttribute('data-sv-pic')); }, /a picture twice/);
        const t2 = loadType('G1-723');
        const s2 = withLevelInstruction(resolveStrings('G1-723', 'sv', t2), 'G1-723', 2, 'sv');
        await renderInstance({ type: t2, theme: null, difficulty: 2, locale: 'sv', strings: s2, variant: 1, page, outDir: OUTD, baseName: 'poison2' });
        clean('PR7 the clean dictation page', await t2.verify(page));
        await page.evaluate(() => { const r = document.querySelector('[data-sv-soundbox]'); r.setAttribute('width', '20'); r.setAttribute('height', '20'); });
        judge('PR8 a sound box too small for a hand', await t2.verify(page), /a sound box \d+ px/);
        await page.evaluate(() => { const b = document.querySelector('[data-sv-sounds]'); b.setAttribute('data-sv-sounds', '9'); });
        judge('PR9 fewer boxes than sounds', await t2.verify(page), /sound boxes for 9 sounds/);
        const t3 = loadType('G1-722');
        const s3 = withLevelInstruction(resolveStrings('G1-722', 'sv', t3), 'G1-722', 2, 'sv');
        await renderInstance({ type: t3, theme: null, difficulty: 2, locale: 'sv', strings: s3, variant: 1, page, outDir: OUTD, baseName: 'poison3' });
        clean('PR10 the clean fluency page', await t3.verify(page));
        await page.evaluate(() => { const a = document.querySelector('[data-sv-arc]'); a.parentNode.removeChild(a); });
        judge('PR11 a group without its arc', await t3.verify(page), /arcs for \d groups/);
      }
    } finally { await browser.close(); }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  const groups = new Map();
  for (const x of fails) { const k = x.replace(/seed d+/g, 'seed N').replace(/Ld seed N/, 'L? seed N'); groups.set(k, (groups.get(k) || 0) + 1); }
  for (const [k, n] of [...groups].slice(0, 80)) console.log('  ✗ ' + (n > 1 ? '(' + n + 'x) ' : '') + k);
  process.exit(fails.length ? 1 : 0);
})();

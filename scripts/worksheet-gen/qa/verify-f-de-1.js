#!/usr/bin/env node
/**
 * verify-f-de-1.js — the gate of Batch DE-1 (Daily Teaching System Stage F-3, 2026-11-29): the thirty German Klasse-1
 * Deutsch pages G1-679 … G1-709 (G1-689 is kept for the line "Lauttreue Wörter bauen", built by another batch).
 *
 *   node qa/verify-f-de-1.js [--seeds=400] [--quick] [--no-render] [--sweep=N] [--only=G1-681,...] [--no-poison]
 *
 * It never trusts the factories: it reads the reading scope (scripts/readers/scope.de.js) with ITS OWN parser, its own
 * tables of facts (the colour of a picture, the article of a noun, the sound a picture word begins with), and judges
 * the pages built from the factories against them.
 *   1  registry     thirty types; onlyLocales ['de'], another locale refuses; German title (at most 70 characters) and an
 *                   instruction per level, in German and English
 *   2  bank         every word a bank offers for reading or writing is readable at its stage (its letters and
 *                   Buchstabengruppen, or a Merkwort of the stage); no ie spoken i-e, no ß after a short vowel, no doubled
 *                   letter or ck/tz at a compound seam; nouns with a capital; every picture a colour library picture; the
 *                   hunt pools re-derived by sound; the ch sort by the sound; the texts' pictures and the teacher's texts
 *                   (what a "not in the story" picture names is never in the text); the poems rhyme; the noun cards
 *   3  pages        SEEDS seeds a level of every type: every printed reading word readable at the page's stage and a
 *                   word of the bank; every hunt card a hit or not by its sound; every group of choices exactly one right
 *                   answer, decided by the gate's own facts; no picture twice; levels differ; enough distinct pages
 *   3b drawn=stamp  every word printed for reading: the strokes drawn are the strokes of the stamped word (letter-strokes.js
 *                   read directly, never the factory), so a page can never show one word and stamp another
 *   4  tells        pooled over the seeds: where the right answers sit (grid places, chip order, left/right, the line
 *                   from a word straight down to its picture), how many there are
 *   5  render       every type x level x 2 copies through the print pipeline: lints and the type's verify() (the page
 *                   check measures the stack, empty bands, collisions, boxes in their cards, pictures loaded, arcs per
 *                   Silbe); then the layout sweep: every DISTINCT page of seeds 1..SWEEP swapped into the page and judged
 *   6  poisons      every check above spoiled once, each must fail with its own message; each against a clean control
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
const SCOPE = require(path.join(WG, '..', 'readers', 'scope.de.js'));
const FB = require(path.join(WG, 'data', 'literacy', 'fibel-de.js'));
const LB = require(path.join(WG, 'data', 'literacy', 'lit-de-1.js'));
const resolve = require(path.join(WG, 'image-cache', 'resolve.js'));
const letterStrokes = require(path.join(WG, 'data', 'tracing', 'letter-strokes.js'));

const args = process.argv.slice(2);
const opt = (k, d) => { const a = args.find((x) => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const QUICK = args.includes('--quick');
const SEEDS = Number(opt('seeds', QUICK ? 60 : 400));
const SWEEP = Number(opt('sweep', QUICK ? 20 : SEEDS));
const NO_RENDER = args.includes('--no-render');
const NO_POISON = args.includes('--no-poison');
const ONLY = (opt('only', '') || '').split(',').filter(Boolean);

/* ================================================================ the types */
const FIBEL = { 'G1-681': 1, 'G1-682': 2, 'G1-684': 3, 'G1-686': 4, 'G1-688': 5, 'G1-690': 6, 'G1-691': 7, 'G1-693': 8, 'G1-694': 9, 'G1-695': 10, 'G1-697': 11, 'G1-698': 12, 'G1-701': 13, 'G1-702': 14, 'G1-703': 15, 'G1-704': 16, 'G1-705': 17, 'G1-706': 18, 'G1-707': 19 };
const OTHER = { 'G1-679': ['regeln', 0], 'G1-680': ['portrait', 0], 'G1-683': ['schieber', 2], 'G1-685': ['bws', 3], 'G1-687': ['hoeren', 4], 'G1-692': ['gedicht', 7], 'G1-696': ['kino', 10], 'G1-699': ['laute', 12], 'G1-700': ['malen', 12], 'G1-708': ['satz', 19], 'G1-709': ['nomen', 19] };
/** G1-689 Lauttreue Wörter bauen (line de-1-151): lit-word-build.js with data/literacy/lauttreu-de.json; the lesson comes after stage 5 */
const WB = { 'G1-689': 5 };
/** library pictures a Klasse-1 child names with another word (review rounds 1-2): never drawn as that word (okIn: stages where
 *  it stands as itself on purpose, the Wolf/Wölfe pair of stage 13 — one wolf or many, the kind does not matter) */
const REFUSED = { Esel: { why: 'its striped legs read as Zebra' }, Joghurt: { why: 'reads as Pudding or Eis' }, Schlauch: { why: 'reads as Seil or Schlange' },
  Liegestuhl: { why: 'children say Stuhl or Strandstuhl' }, Nilpferd: { why: 'many say Flusspferd' }, Bücher: { why: "it is the chip's own book three times", okIn: [13] },
  Nase: { why: 'the library nose reads as a red cone' }, Wolf: { why: 'the library wolves read as huskies', okIn: [13] }, Wölfe: { why: 'the library wolves read as huskies', okIn: [13] } };
/** a hunt target an instruction names in words rather than by its letters */
const NAMED_AS = { ie: /langes i/ };
/** chip hunts whose instruction asks for the printed chips without naming them: the chips are the answer choices */
const CHIPS_SHOWN = { 19: 'the chips print X, Y, Qu and C; the instruction asks for the rare letter in the word' };
/** the instruction of a Fibel page asks for every keyed hit (review round 2: Joghurt keyed while the instruction said eu/äu only) */
function instrFaults(N, lv, instr) {
  const st = FB.STAGES[N], H = st.hunt, f = [];
  const toks = new Set(String(instr).toLowerCase().split(/[^\p{L}]+/u).filter(Boolean));
  const hitT = (w, t) => { const p = pieces(w); return t.pos === 'initial' ? t.pieces.includes(p[0]) : p.some((x) => t.pieces.includes(x)); };
  const named = (t, id) => t.pieces.concat([id]).some((x) => toks.has(String(x).toLowerCase())) || (NAMED_AS[id] && NAMED_AS[id].test(instr));
  if (N === 12 && lv >= 2) return f;   // the ch sort: its instruction says how the ch sounds, as in Buch or as in ich
  if (H.kind === 'circle') for (const t of H.targets) { if (t.pool.some((w) => (FB.ALSO[w] || []).every((a) => hitT(a, t))) && !named(t, t.id)) f.push(`stage ${N} Stufe ${lv}: the instruction never asks for ${t.id}, a keyed hit of the hunt`); }
  if (H.kind === 'chips' && !CHIPS_SHOWN[N]) for (const o of H.options.concat(lv >= 2 && H.third ? [H.third] : [])) if (!named(o, o.chip)) f.push(`stage ${N} Stufe ${lv}: the instruction never names the chip ${o.chip}`);
  return f;
}
/** a word of a sound sort holds ONE s sound (Sessel hums at the start and hisses in the middle: both chips right) */
const sSounds = (w) => (plain(w).toLowerCase().replace(/sch/g, '').match(/s+/g) || []).length;
const LT = require(path.join(WG, 'data', 'literacy', 'lauttreu-de.json'));
const IDS = Object.keys(FIBEL).concat(Object.keys(OTHER), Object.keys(WB)).sort().filter((id) => !ONLY.length || ONLY.includes(id));

/* ================================================================ the gate's own reading parser (from scope.de.js) */
const STAGE_OF = new Map(); for (const s of SCOPE.stages) for (const g of s.gpc) { const sp = g.split(':')[0]; if (!STAGE_OF.has(sp)) STAGE_OF.set(sp, s.n); }
const HEART = new Map(); for (const s of SCOPE.stages) for (const h of s.heart) HEART.set(h, s.n);
const LONG = ['sch', 'äu', 'eu', 'ei', 'au', 'ie', 'ch', 'ck', 'pf', 'qu', 'ng', 'nk'];
const VOW = new Set(['a', 'e', 'i', 'o', 'u', 'ä', 'ö', 'ü', 'y', 'ei', 'au', 'eu', 'äu', 'ie']);
/** the gate's refusals (spellings Klasse 1 does not read by its letters) */
const REFUSE = [[/ai|ay|ey/, 'ai/ay/ey'], [/aa|ee|oo/, 'a doubled vowel'], [/chs/, 'chs spoken ks'], [/ph|th|rh/, 'ph/th/rh'], [/q(?!u)/, 'q without u']];
const IE_TWO = ['begonie', 'dahlie', 'hortensie', 'petunie', 'familie', 'lilie', 'linie', 'ferien', 'kastanie', 'geranie', 'studie', 'serie', 'mumie', 'folie', 'italien', 'spanien'];
const FOREIGN = ['baby', 'clown', 'comic', 'computer', 'jeans', 'handy', 'party', 'cowboy', 'toast', 'team', 'show', 'chips', 'chef', 'cello', 'café', 'cafe', 'city', 'skateboard', 'whiteboard', 'sweatshirt', 'snowboarden', 'garage', 'orange', 'aubergine', 'baguette', 'beige', 'brownie', 'puzzle', 'bulldozer'];
const SPOKEN_H = ['uhu', 'ahorn', 'aha', 'oho'];
/** the doubled letters or ck/tz that would sit at a compound seam (a word given in the bank with its seam) */
const SEAM_WORDS = ['leuchtturm', 'nachttisch', 'schifffahrt', 'betttuch', 'fetttopf', 'stofftier', 'sauerstoffflasche', 'balletttänzer', 'stalllaterne'];
function pieces(word) {
  const w = String(word).toLowerCase().replace(/-/g, '');
  const out = [];
  for (let i = 0; i < w.length;) {
    let g = null;
    if (i === 0 && (w.startsWith('st') || w.startsWith('sp'))) g = w.slice(0, 2);
    if (!g) for (const L of LONG) if (w.startsWith(L, i)) { g = L; break; }
    if (!g) g = w[i];
    out.push(g); i += g.length;
  }
  return out;
}
/** the stage at which a word can be read (99 = never in Klasse 1) and why */
function stageOf(word) {
  const w = String(word).toLowerCase().replace(/-/g, '');
  if (HEART.has(w)) return { stage: HEART.get(w), why: 'Merkwort' };
  if (!/^[a-zäöüß]+$/.test(w)) return { stage: 99, why: 'not a word' };
  if (FOREIGN.includes(w)) return { stage: 99, why: 'a foreign word' };
  if (IE_TWO.some((x) => w.includes(x))) return { stage: 99, why: 'ie spoken i-e' };
  if (SEAM_WORDS.includes(w)) return { stage: 99, why: 'a doubled letter at a compound seam' };
  for (const [re, why] of REFUSE) if (re.test(why === 'ph/th/rh' ? w.replace(/sch/g, '§').replace(/ch/g, '¢') : w)) return { stage: 99, why };
  const p = pieces(w);
  for (let k = 1; k < p.length; k++) if (p[k] === 'h' && VOW.has(p[k - 1]) && !SPOKEN_H.includes(w)) return { stage: 99, why: 'Dehnungs-h / silent h' };
  if (w.includes('ß')) { const k = p.indexOf('ß'); if (k === 0 || !VOW.has(p[k - 1])) return { stage: 99, why: 'ß not after a vowel' }; }
  let st = 0;
  for (const g of p) { const s = STAGE_OF.get(g); if (!s) return { stage: 99, why: `"${g}" not taught` }; st = Math.max(st, s); }
  return { stage: st, why: '' };
}
const wordsOf = (t) => String(t).normalize('NFC').split(/[^A-Za-zÄÖÜäöüß-]+/).map((x) => x.replace(/^-+|-+$/g, '')).filter(Boolean);
const readableAt = (t, N) => wordsOf(t).every((w) => stageOf(w).stage <= N);
const plain = (w) => String(w).replace(/-/g, '');

/* ================================================================ the gate's own facts */
/** the colour a picture shows (read by the builder on the contact sheets) */
const COLOUR = { Tomate: 'rot', Rose: 'rot', Leiter: 'rot', Mantel: 'rot', Esel: 'grau', Lamm: 'weiß', Ente: 'gelb', Ameise: 'rot', 'furniture/sofa': 'rot', 'around the house/sofa': 'türkis', 'clothing/coat': 'rot', 'winter/coat': 'rosa', 'easter/feather': 'rot', 'flowers/tulip': 'rot' };
/** the shape a picture shows */
const SHAPE = { 'bakery/waffle': 'rund', 'desserts and sweets/waffle': 'eckig', 'space/moon': 'rund', 'shapes/moon': 'sichel' };
/** what a picture shows (theme/noun → the German noun a child names); a pick option is that noun */
const NOUN_OF = { 'tools/handsaw': 'Säge', 'animals/donkey': 'Esel', 'farm animals/horse': 'Pferd', 'animals/wolf': 'Wolf', 'pets/dog': 'Hund', 'spring/worm': 'Wurm', 'insects and bugs/caterpillar': 'Raupe', 'animals/dolphin': 'Delfin', 'animals/fish': 'Fisch', 'accessories/hat': 'Hut', 'clothing/trousers': 'Hose', 'tools/hammer': 'Hammer', 'music/harp': 'Harfe', 'zoo animals/monkey': 'Affe', 'animals/elephant': 'Elefant', 'around the house/telephone': 'Telefon', 'around the house/window': 'Fenster', 'furniture/sofa': 'Sofa', 'around the house/sofa': 'Sofa', 'clothing/coat': 'Mantel', 'winter/coat': 'Jacke', 'bakery/waffle': 'Waffel', 'desserts and sweets/waffle': 'Waffel', 'space/moon': 'Mond', 'shapes/moon': 'Mond', 'easter/feather': 'Feder', 'flowers/tulip': 'Tulpe' };
/** the article of each noun card (G1-709) */
const ARTICLE = { hund: 'der', katze: 'die', ball: 'der', apfel: 'der', tisch: 'der', haus: 'das', buch: 'das', sofa: 'das', maus: 'die', blume: 'die', auto: 'das', hut: 'der', fisch: 'der', tasse: 'die' };
/** the colour words, and the words that pass the Begleiterprobe (a G1-709 verb or adjective never does) */
const COLOURS = ['rot', 'blau', 'gelb', 'grün', 'lila', 'rosa', 'braun', 'weiß', 'schwarz', 'orange', 'grau'];
const NOMINAL = ['laut', 'rot', 'blau', 'gelb', 'grün', 'braun', 'weiß', 'schwarz', 'laufen', 'malen', 'singen', 'lachen', 'springen', 'tanzen', 'spielen', 'schwimmen', 'essen'];

/* ================================================================ the run */
let pass = 0; const fails = [];
const ok = (c, msg) => { if (c) pass++; else fails.push(msg); };
const t0 = Date.now();
function buildPage(t, lv, seed) {
  const b = t.build({ theme: null, difficulty: lv, locale: 'de', unit: null }, { rng: makeRng(instanceSeed({ typeId: t.id, theme: null, difficulty: lv, seedEpoch: 1, variant: seed })), variant: seed, seedVariant: seed });
  return { html: b.bodyHtml, meta: b.meta, extra: (b.extraPages || []).map((x) => `<div data-gate-extra="${x.title.replace(/"/g, '')}">${x.bodyHtml}</div>`).join('') };
}

/** why a word is NOT lauttreu (the gate's own rules): a doubled letter, a vowel pair (ie ei au eu äu ai), an h, ck tz ß ph qu
 *  x y c v, a final b d g (spoken p t k), an r after a vowel (spoken as a vowel), st/sp at the start (spoken scht/schp) */
function notLauttreu(w) {
  const x = plain(w).toLowerCase(), f = [];
  if (/(.)\1/.test(x)) f.push('a doubled letter'); if (/ie|ei|eu|äu|au|ai|ey|ay/.test(x)) f.push('a vowel pair'); if (/h/.test(x)) f.push('an h');
  if (/ck|tz|ß|ph|qu|[xycv]/.test(x)) f.push('ck, tz, ß, ph, qu, x, y, c or v'); if (/[bdg]$/.test(x)) f.push('a final b, d or g');
  if (/[aeiouäöü]r(?![aeiouäöü])/.test(x)) f.push('an r after a vowel'); if (/^s[tp]/.test(x)) f.push('st or sp at the start');
  return f;
}
function wbFaults(lt) {
  const f = [];
  const V = require(path.join(WG, 'lib', 'b2-common.js')).vocab();
  for (const lv of ['1', '2', '3']) {
    const list = lt.levels[lv] || [];
    if (list.length < 6) f.push(`G1-689 level ${lv}: ${list.length} words (six a page)`);
    if (new Set(list.map((x) => x.word)).size !== list.length) f.push(`G1-689 level ${lv}: a word twice`);
    for (const it of list) {
      const st = stageOf(it.word); if (st.stage > 5) f.push(`G1-689: "${it.word}" is not readable at stage 5 (${st.why || 'stage ' + st.stage})`);
      for (const why of notLauttreu(it.word)) f.push(`G1-689: "${it.word}" is not lauttreu (${why})`);
      const e = V[it.noun] && V[it.noun].de; if (!e || e[0] !== it.word) f.push(`G1-689: "${it.word}" is not the vocabulary's spelling of ${it.noun} (${e && e[0]})`);
      try { resolve.fileUri(it.theme, it.noun); } catch (x) { f.push(`G1-689: no picture ${it.theme}/${it.noun}`); } if (/\bbw\b/i.test(it.theme)) f.push(`G1-689: ${it.theme} is black and white`);
      if (lv === '2' && !(it.blank > 0 && it.blank < it.word.length)) f.push(`G1-689 level 2: the gap of ${it.word} is not inside or at the end of the word`);
      if (lv === '1' && it.blank !== 0) f.push(`G1-689 level 1: the gap of ${it.word} is not the capital at the start`);
      if (REFUSED[it.word]) f.push(`G1-689: ${it.word}: ${REFUSED[it.word].why}`);
      if (lv === '3' && it.blank !== undefined) f.push(`G1-689 level 3: ${it.word} has a gap (the whole word is built)`);
    }
  }
  // level 2: no missing letter more than twice a page (the answer is never mostly one letter)
  { const c = {}; for (const it of lt.levels['2']) { const k = it.word[it.blank].toLowerCase(); c[k] = (c[k] || 0) + 1; } for (const [k, n] of Object.entries(c)) if (n > 2) f.push(`G1-689 level 2: the missing letter ${k} ${n} times`); }
  return f;
}

/* ---------------------------------------------------------------- 2. the bank */
/** V words many children say both ways (2026-11-30: Pullover, f in much of the south and in Austria): never in the f-or-w task */
const V_BOTH = new Set(['pullover']);
// the start of a word whose first SOUND holds the target sound (live fix 2026-11-30, the gate's own table, not the generator's)
const HEARD_FIRST = { s: ['z', 'tz', 'x', 'c'], t: ['z', 'tz'], k: ['x', 'ch'], a: ['au', 'ai', 'ei', 'ay'], i: ['ei', 'ai'], u: ['au'] };
// «eins oder mehrere» (stage 13, level 3): the dots never tell the number (live fix 2026-11-30)
const isMany = (w) => !!(FB.PICS[plain(w)] && FB.PICS[plain(w)].n > 1);
function bankFaults(fb, lb) {
  const f = [];
  const need = (w, N, what) => { const s = stageOf(w); if (s.stage > N) f.push(`${what}: "${w}" is not readable at stage ${N} (${s.why || 'stage ' + s.stage})`); };
  const isColour = (w) => COLOURS.includes(plain(w).toLowerCase());
  // every PICS entry: a colour library picture (no black-and-white theme)
  for (const [w, e] of Object.entries(fb.PICS)) {
    if (e.draw) continue;
    if (!e.pic || /\bbw\b/i.test(e.pic)) { f.push(`PICS ${w}: no colour picture`); continue; }
    const i = e.pic.indexOf('/');
    try { resolve.fileUri(e.pic.slice(0, i), e.pic.slice(i + 1)); } catch (x) { f.push(`PICS ${w}: ${e.pic} is not in the library`); }
  }
  for (const st of fb.STAGES) {
    if (!st) continue;
    const N = st.n;
    for (const w of [].concat(st.syll || [], st.read || [], st.read3 || [], st.row || [], st.row3 || [], st.copy || [])) need(w, N, `stage ${N}`);
    if (st.sumZisch) { for (const w of st.sumZisch.summt) if (!/^s[aeiouäöü]/i.test(w)) f.push(`stage ${N}: ${w} does not begin with a humming s`); for (const w of st.sumZisch.summt.concat(st.sumZisch.zischt)) if (sSounds(w) !== 1) f.push(`stage ${N}: ${w} has ${sSounds(w)} s sounds (one a picture: the bee or the snake)`); for (const w of st.sumZisch.zischt) if (!/s$/i.test(w) || /^s/i.test(w)) f.push(`stage ${N}: ${w} does not end with a hissing s`); }
    for (const w of [].concat(st.read || [], st.read3 || [])) { if (!fb.PICS[plain(w)]) f.push(`stage ${N}: "${w}" has no picture`); else if (!isColour(w) && !/^[A-ZÄÖÜ]/.test(w)) f.push(`stage ${N}: the noun "${w}" without its capital`); }
    // the hunt: hits by sound; the foils the page may draw are judged per page
    const H = st.hunt;
    const hitT = (w, t) => { const p = pieces(w); return t.pos === 'initial' ? t.pieces.includes(p[0]) : p.some((x) => t.pieces.includes(x)); };
    if (H.kind === 'circle') for (const t of H.targets) for (const w of t.pool) if (!hitT(w, t)) f.push(`stage ${N}: the hunt picture ${w} is no ${t.id} word by its sound`);
    if (H.kind === 'chips') { const opts = H.options.concat(H.third ? [H.third] : []); for (const o of opts) for (const w of o.pool) { const n = opts.filter((x) => hitT(w, x)).length; if (!hitT(w, o) || n !== 1) f.push(`stage ${N}: the chips picture ${w} is not exactly "${o.chip}"`); } }
    if (st.chSort) for (const [snd, list] of Object.entries(st.chSort)) for (const w of list) { const p = pieces(w); const k = p.indexOf('ch'); const before = p[k - 1]; const ach = ['a', 'o', 'u', 'au'].includes(before); if ((snd === 'ach') !== ach) f.push(`stage ${N}: the ch of ${w} is no ${snd}-Laut`); }
    if (st.vfw) for (const [w, a] of st.vfw) { const VW = { vogel: 'f', vase: 'w', klavier: 'w', pullover: 'w', verband: 'f', veilchen: 'f', vogelhaus: 'f', ventilator: 'w', vater: 'f', vulkan: 'w', oval: 'w' }; if (VW[plain(w).toLowerCase()] !== a) f.push(`stage ${N}: the v of ${w} is not ${a}`); }
    // 2026-11-30 (a German teacher): a V word many children say the other way (Pullover: f in much of the south and in
    // Austria) has two right answers — it may stay in the list only RETIRED (third element { retired, at, why }); each
    // side keeps three live words (the page asks two, one may be taken by another task)
    if (st.vfw) {
      const live = st.vfw.filter((v) => !(v[2] && v[2].retired));
      for (const v of st.vfw) if (v[2] && v[2].retired && !(v[2].at && v[2].why)) f.push(`stage ${N}: the retired V word ${v[0]} has no at + why`);
      for (const v of live) if (V_BOTH.has(plain(v[0]).toLowerCase())) f.push(`stage ${N}: ${v[0]} is said with f by many children and with w by others: two right answers`);
      for (const a of ['f', 'w']) { const n = live.filter((v) => v[1] === a).length; if (n < 3) f.push(`stage ${N}: ${n} live V words with ${a} (three needed)`); }
    }
    // live fix 2026-11-30: pairsUml (a singular with its dots: Möwe – Möwen) and pairsPlain (no dots at all: Hund – Hunde)
    for (const [list, dots] of [[st.pairsUml, true], [st.pairsPlain, false]]) if (list) for (const [a, b] of list) {
      if (plain(a) === plain(b)) f.push(`stage ${N}: the pair ${a}/${b} is one word for one and many (two right answers)`);
      if (/[äöü]/i.test(a) !== dots || /[äöü]/i.test(b) !== dots) f.push(`stage ${N}: the pair ${a}/${b} ${dots ? 'lacks the dots in one form' : 'has dots'}`);
      if (!fb.PICS[plain(a)] || !fb.PICS[plain(b)] || !(fb.PICS[plain(b)].n > 1) || fb.PICS[plain(a)].n > 1) f.push(`stage ${N}: the pair ${a}/${b} lacks one picture and many`);
      need(a, N, `stage ${N} pair`); need(b, N, `stage ${N} pair`);
    }
    if (st.pairs) for (const [a, b] of st.pairs) { if (!fb.PICS[plain(a)] || !fb.PICS[plain(b)] || !(fb.PICS[plain(b)].n > 1) || fb.PICS[plain(a)].n > 1) f.push(`stage ${N}: the pair ${a}/${b} lacks one picture and many`); need(a, N, `stage ${N} pair`); need(b, N, `stage ${N} pair`); }
    if (st.auWords) for (const [a, b] of st.auWords) { need(a, N, `stage ${N} äu`); need(b, N, `stage ${N} au`); if (plain(a).toLowerCase().replace('äu', 'au').slice(0, 3) !== b.toLowerCase().slice(0, 3)) f.push(`stage ${N}: ${a} does not come from ${b}`); }
    if (st.gaps) for (const [w, g] of st.gaps) { need(w, N, `stage ${N} gap`); if (!pieces(w).includes(g.toLowerCase())) f.push(`stage ${N}: the gap word ${w} has no ${g}`); }
    if (st.l3 && st.l3.copy) for (const s of st.l3.copy) for (const w of wordsOf(s)) need(w, N, `stage ${N} copy`);
    if (st.l3 && st.l3.sentences) for (const s of st.l3.sentences) for (const w of wordsOf(s)) need(w, N, `stage ${N} sentence`);
  }
  // the sentences of the third levels
  for (const [k, list] of Object.entries(fb.SENT)) {
    const N = Number(k.match(/\d+/)[0]);
    for (const x of list) {
      if (x.skip) continue;
      const ts = typeof x === 'string' ? [x] : [x.s].concat(x.text || [], x.q ? [x.q] : []).filter(Boolean);
      for (const t of ts) for (const w of wordsOf(t)) need(w, N, k);
      if (k === 'fit6') { const m = /^Das ist (?:ein|ei-ne) ([A-ZÄÖÜ][A-Za-zÄÖÜäöüß-]*)\.$/.exec(x.s); if (!m) { f.push(`fit6: "${x.s}" is not "Das ist ein(e) X." (a thing, never a colour)`); continue; } const truth = plain(m[1]) === x.pic; if ((truth ? 1 : 0) !== x.t) f.push(`fit6: "${x.s}" is stamped ${x.t} but the picture shows ${x.pic}`); }
      if (k === 'pick7' || k === 'pick8') {
        const m = /^(?:Das ist (?:ein|eine) ([A-Za-zÄÖÜäöüß]+)|(?:Der|Die|Das) ([A-Za-zÄÖÜäöüß]+) ist ([a-zäöüß]+))\.$/.exec(plain(x.s));
        if (!m) { f.push(`${k}: "${x.s}" has no form the gate reads`); continue; }
        const noun = plain(m[1] || m[2]), prop = m[3] ? plain(m[3]) : null;
        const fits = (p) => NOUN_OF[p] === noun && (!prop || COLOUR[p] === prop || SHAPE[p] === prop);
        if (!fits(x.right)) f.push(`${k}: "${x.s}" does not fit its right picture ${x.right}`);
        if (fits(x.wrong)) f.push(`${k}: "${x.s}" fits its wrong picture ${x.wrong} too`);
      }
      if (k === 'text9') { const all = x.text.join(' '); if (!x.options.length || new Set(x.options).size !== 3) f.push(`text9: "${x.q}" has not three different pictures`); }
      if (k === 'ich12') for (const w of [x.right].concat(x.wrong)) { if (!fb.PICS[w]) f.push(`ich12: no picture ${w}`); }
      if (k === 'ich12') { const nm = wordsOf(x.s).map(plain); if (!nm.includes(x.right) || x.wrong.some((w) => nm.includes(w))) f.push(`ich12: "${x.s}" does not name its right picture alone`); }
      if (k === 'sch11' && !/sch/i.test(plain(x))) f.push(`sch11: "${x}" has no sch`);
    }
  }
  // the text9 answers: the question's answer is the first picture; it must be in the text, and only it answers
  const QA = { 'Wer ist im Haus?': 'Oma', 'Was hat Pe-ter?': 'Raupe', 'Was malt Pau-la?': 'Sonne', 'Wo ist der Hund?': 'Auto', 'Was malt To-ni?': 'Panda' };
  for (const x of fb.SENT.text9) if (QA[x.q] !== x.options[0]) f.push(`text9: the answer to "${x.q}" is ${QA[x.q]}, the bank says ${x.options[0]}`);
  // the lit-de-1 bank
  const st = (N, t, what) => { for (const w of wordsOf(t)) need(w, N, what); };
  for (const r of lb.SCHIEBER.rows[1].flat()) if (!/^[mMaAiI]+$/.test(r)) f.push(`schieber level 1: "${r}" is not M only`);
  for (const r of Object.values(lb.SCHIEBER.rows).flat(2).concat(lb.SCHIEBER.words, lb.SCHIEBER.names)) need(r, 2, 'schieber');
  for (const t of lb.BWS.letters.concat(lb.BWS.words, lb.BWS.sentences, lb.BWS.count)) st(3, t, 'bws');
  for (const t of lb.BWS.letters) if ([...t].length !== 1) f.push(`bws: the letter card "${t}" is no single letter`);
  for (const t of lb.BWS.sentences.concat(lb.BWS.count)) if (!/^[A-ZÄÖÜ].*\.$/.test(t)) f.push(`bws: "${t}" is no sentence`);
  for (const t of lb.BWS.words) if (/[ .]/.test(t)) f.push(`bws: the word card "${t}" is not one word`);
  // the stories: what a picture "not in the story" names never stands in the text; what is in it does
  for (const S of [lb.STORY_HOPPEL, lb.STORY_IGEL]) {
    const words = S.text.split(/[^A-Za-zÄÖÜäöüß]+/).map((w) => w.toLowerCase());
    const has = (n) => words.some((w) => w === n.toLowerCase() || w.startsWith(n.toLowerCase()));
    for (const [n] of S.inStory) if (!has(n) && !(n === 'Laub' && has('laubhaufen'))) f.push(`${S.title}: "${n}" is not in the text`);
    for (const [n] of S.notInStory) if (has(n)) f.push(`${S.title}: "${n}" is in the text (a "not in the story" picture)`);
    const n = S.text.split(/\s+/).length; if (n < 130 || n > 175) f.push(`${S.title}: ${n} words (about 150)`);
  }
  for (const q of lb.STORY_HOPPEL.questions) { const words = lb.STORY_HOPPEL.text.toLowerCase(); for (const [n] of q.wrong) if (q.q.includes('Wer') && words.includes(n.toLowerCase())) f.push(`Hoppel: the wrong helper "${n}" is in the story`); }
  for (const d of lb.KINO.details) { const noun = d.what.split(' ').pop(); const all = lb.KINO.pictures.map((p) => p.text).join(' '); if (all.includes(noun)) f.push(`Kino: the detail "${d.what}" is named in the text`); }
  // the poems: rhyme pairs rhyme (from the last vowel on) and every rhyme word has its picture
  const tail = (w) => { const m = w.toLowerCase().match(/(?:[aeiouäöü]+|ei|au|eu|äu|ie)[^aeiouäöü]*e?$/); return m ? m[0] : w; };
  for (const P of lb.POEMS.filter((p) => !p.skip)) for (const [a, b] of P.pairs) { const wa = P.lines[a].t.replace(/[,.]$/, '').split(' ').pop(), wb = P.lines[b].t.replace(/[,.]$/, '').split(' ').pop(); if (tail(wa) !== tail(wb)) f.push(`poem ${P.title}: ${wa} / ${wb} do not rhyme`); if (P.lines[a].rhyme[0] !== wa || P.lines[b].rhyme[0] !== wb) f.push(`poem ${P.title}: the rhyme picture is not the rhyme word`); }
  // b/p, d/t, g/k: each picture's first sound is its side; the medial gap letter the one plosive of its pair in the middle
  for (const fd of lb.PAIRS_BPDTGK.fields) for (const c of fd.chips) for (const w of fd[c]) { if (pieces(w)[0] !== c) f.push(`laute: ${w} does not begin with ${c}`); if (!fb.PICS[w]) f.push(`laute: no picture ${w}`); for (const alt of fb.ALSO[w] || []) if (pieces(alt)[0] !== c) f.push(`laute: ${w} can be called ${alt}, which does not begin with ${c}`); }
  for (const [w, c, fd] of lb.PAIRS_BPDTGK.medial) { const p = pieces(w).slice(1, -1); const pair = { bp: ['b', 'p'], dt: ['d', 't'], gk: ['g', 'k'] }[fd]; const inside = p.filter((x) => pair.includes(x)); if (new Set(inside).size !== 1 || inside[0] !== c) f.push(`laute: the middle of ${w} is not ${c} alone`); need(w, 12, 'laute medial'); }
  for (const w of lb.STORY_IGEL.words) need(w, 12, 'malen');
  // the noun cards: small letters, the article, no verb or adjective that passes the Begleiterprobe
  for (const [w, a] of lb.NOMEN.nouns) { if (w !== w.toLowerCase()) f.push(`nomen: "${w}" has a capital`); if (ARTICLE[w] !== a) f.push(`nomen: "${w}" takes ${ARTICLE[w]}, not ${a}`); need(w, 19, 'nomen'); }
  for (const w of lb.NOMEN.verbs.concat(lb.NOMEN.adjectives)) { if (NOMINAL.includes(w) || /en$/.test(w)) f.push(`nomen: "${w}" passes the Begleiterprobe (das ${w[0].toUpperCase() + w.slice(1)})`); need(w, 19, 'nomen'); }
  for (const [low, key] of lb.NOMEN.sentences) { if (low !== low.toLowerCase()) f.push(`nomen: the sentence "${low}" is not in small letters`); if (key.toLowerCase() !== low) f.push(`nomen: the key of "${low}" is another sentence`); st(19, key, 'nomen sentence'); }
  for (const a of lb.ACTIONS) { st(19, a.noun + ' ' + a.verb, 'satz'); }
  return f;
}

/* ---------------------------------------------------------------- 3. a page */
const BANK_WORDS = (() => {
  const s = new Set();
  const add = (t) => wordsOf(t).forEach((w) => s.add(plain(w).toLowerCase()));
  for (const st of FB.STAGES) if (st) [].concat(st.syll || [], st.read || [], st.read3 || [], st.row || [], st.row3 || [], st.copy || [], (st.l3 && st.l3.copy) || [], (st.l3 && st.l3.sentences) || [], (st.pairs || []).flat(), (st.pairsUml || []).flat(), (st.pairsPlain || []).flat(), (st.auWords || []).flat(), (st.gaps || []).map((g) => g[0]), (st.vfw || []).map((v) => v[0]), (st.units || []).flatMap((u) => u.lanes), (st.l3 && st.l3.names && st.l3.names.girl) || [], (st.l3 && st.l3.colours) || []).forEach(add);
  for (const list of Object.values(FB.SENT)) for (const x of list) { if (typeof x === 'string') add(x); else { add(x.s || ''); (x.text || []).forEach(add); add(x.q || ''); } }
  for (const t of Object.values(LB.SCHIEBER.rows).flat(2).concat(LB.SCHIEBER.words, LB.SCHIEBER.names, LB.BWS.letters, LB.BWS.words, LB.BWS.sentences, LB.BWS.count, LB.STORY_IGEL.words, LB.PAIRS_BPDTGK.medial.map((m) => m[0]))) add(t);
  for (const a of LB.ACTIONS) { add(a.noun); add(a.verb); add(a.starter); }
  (LB.NOMEN.probe || []).slice(0, 3).forEach(add);
  for (const x of LB.NOMEN.nouns) add(x[0]); LB.NOMEN.verbs.concat(LB.NOMEN.adjectives).forEach(add); LB.NOMEN.sentences.forEach((x) => { add(x[0]); add(x[1]); });
  ['Kann ich der die oder das da-vor-set-zen', 'Ich spre-che', 'Wau', 'ich', 'ach'].forEach(add);
  return s;
})();
/** the stroke paths of a word as letter-strokes.js draws them (the gate's own reading of the glyph table) */
const glyphPaths = (t) => letterStrokes.textGlyphs(plain(t)).items.filter((it) => it.ch !== ' ').flatMap((it) => it.strokes.map((x) => x.d));
function pageFaults(id, lv, html, extra = '') {
  const $ = cheerio.load(html, null, false);
  const f = [];
  // drawn = stamped: the strokes inside every word printed for reading are the strokes of the word it is stamped with
  $('[data-fd-read], [data-fd-write], [data-fd-sentence], [data-fd-part]').each((i, e) => {
    const t = $(e).attr('data-fd-read') || $(e).attr('data-fd-write') || $(e).attr('data-fd-sentence') || $(e).attr('data-fd-part');
    if ($(e).attr('data-fd-blank')) return;   // a writing row for the child's own word: nothing drawn
    const sv = e.name === 'svg' ? $(e) : $(e).find('svg').first(), want = glyphPaths(t).join('|');
    // a tracing lane draws the word once per copy (the model and the dashed copies): every copy is the stamped word
    const copies = sv.attr('data-lcs-prim') === 'trace-word' ? sv.children('g').toArray().map((g) => $(g).find('g[transform] > path').toArray().map((x) => $(x).attr('d')).join('|')) : [sv.find('g[transform] > path').toArray().map((x) => $(x).attr('d')).join('|')];
    if (!copies.length || copies.some((c) => c !== want)) f.push(`the word drawn is not the word stamped "${t}"`);
  });
  // the teacher's page and the picture strip are pages of their own: never a read-aloud text on the child's page
  if ($('[data-ld-readaloud], [data-ld-teacherstrip]').length) f.push('a read-aloud text on the child\'s page');
  const $x = cheerio.load(extra || '<div></div>', null, false);
  const root = $('[data-dk]').first();
  const N = Number(root.attr('data-fd-stage') || root.attr('data-ld-stage'));
  // every word printed for the child to read or write: readable at the page's stage and a word of the bank
  $('[data-fd-read], [data-fd-write], [data-fd-sentence]').each((i, e) => {
    const t = $(e).attr('data-fd-read') || $(e).attr('data-fd-write') || $(e).attr('data-fd-sentence');
    for (const w of wordsOf(t)) {
      if (FIBEL[id] || ['schieber', 'bws', 'laute', 'malen', 'satz', 'nomen', 'kino'].includes((OTHER[id] || [])[0])) { const s = stageOf(w); if (s.stage > N) f.push(`"${w}" printed for reading is not readable at stage ${N} (${s.why || 'stage ' + s.stage})`); }
      if (!BANK_WORDS.has(plain(w).toLowerCase())) f.push(`"${w}" printed for reading is no word of the bank`);
    }
  });
  // every group of choices: exactly one right
  $('[data-g1-one]').each((i, g) => { const n = $(g).find('[data-dk-answer="right"]').length; if (n !== 1) f.push(`${$(g).attr('data-dk-item')}: ${n} right answers`); });
  $('[data-fd-chips]').each((i, g) => { const n = $(g).find('[data-fd-answer="right"]').length; if (n !== 1) f.push(`a chips row with ${n} right chips`); });
  // no picture twice (a picture word is stamped data-fd-pic; "~" marks a second view of the same thing on purpose)
  const pics = $('[data-fd-pic]').not('[data-fd-chipicon]').toArray().map((e) => $(e).attr('data-fd-pic')).filter(Boolean);
  const dup = pics.filter((p, i) => pics.indexOf(p) !== i && p !== 'Buch');
  if (dup.length) f.push('a picture twice: ' + [...new Set(dup)].join(', '));
  // a picture that reads as another word is never drawn (round 2); a picture is never the chip's own picture under another word
  { const N = FIBEL[id] || 0; $('[data-fd-pic]').each((i, e) => { const w = String($(e).attr('data-fd-pic')).split('~')[0], R = REFUSED[w]; if (R && !(R.okIn || []).includes(N)) f.push(`the picture ${w} is drawn: ${R.why}`); }); }
  { const fileOf = (e) => $(e).attr('data-fd-picref') || (FB.PICS[String($(e).attr('data-fd-pic')).split('~')[0]] || {}).pic;
    const chip = new Map(); $('[data-fd-chipicon][data-fd-pic]').each((i, e) => { if (fileOf(e)) chip.set(fileOf(e), String($(e).attr('data-fd-pic')).split('~')[0]); });
    $('[data-fd-pic]').not('[data-fd-chipicon]').each((i, e) => { const w = String($(e).attr('data-fd-pic')).split('~')[0], file = fileOf(e); if (file && chip.has(file) && chip.get(file) !== w) f.push(`the picture ${w} is the picture of the chip ${chip.get(file)}`); }); }
  if (FIBEL[id]) f.push(...fibelPage($, FIBEL[id], lv));
  else if (WB[id]) f.push(...wbPage($, lv));
  else f.push(...otherPage($, OTHER[id][0], lv, $x));
  return f;
}
function fibelPage($, N, lv) {
  const f = [];
  const st = FB.STAGES[N];
  const H = st.hunt;
  const hitT = (w, t) => { const p = pieces(w); return t.pos === 'initial' ? t.pieces.includes(p[0]) : p.some((x) => t.pieces.includes(x)); };
  const cards = $('[data-fd-hunt]').toArray();
  if (!cards.length) f.push('no hunt');
  if ($('[data-fd-zone="hunt"]').attr('data-fd-huntkind') !== 'circle' && cards.length && cards.length < 4) f.push(`${cards.length} pictures to sort (four at least)`);
  $('[data-fd-szword]').each((i, e) => { const w = $(e).attr('data-fd-szword'); if (sSounds(w) !== 1) f.push(`s: ${w} has ${sSounds(w)} s sounds`); });
  const chips = $('[data-fd-zone="hunt"]').attr('data-fd-huntkind');
  if (chips === 'circle') {
    let hits = 0;
    cards.forEach((c) => {
      const w = $(c).attr('data-fd-word'), stamped = $(c).attr('data-fd-hit') === '1';
      const hit = H.targets.some((t) => hitT(w, t));
      if (hit !== stamped) f.push(`hunt ${w}: stamped ${stamped ? 'hit' : 'foil'} but by its sound it is ${hit ? 'a hit' : 'a foil'}`);
      if (hit) hits++;
      // a foil never begins with a target's first letter (Auto beside A) nor carries a group heard anywhere
      if (!hit) for (const t of H.targets) { const LIKE = { f: ['v', 'pf'], w: ['v'], e: ['ä'], eu: ['äu'], k: ['c'] }; if (t.pos === 'initial' && t.pieces.some((x) => (LIKE[x] || []).some((y) => w.toLowerCase().startsWith(y)))) f.push(`hunt foil ${w} begins with a letter that can sound like ${t.id}`); if (t.pos === 'initial' && t.pieces.some((x) => w[0].toLowerCase().normalize('NFD')[0] === x[0])) f.push(`hunt foil ${w} begins with the letter of ${t.id}`); if (t.pos === 'any' && t.pieces.some((x) => plain(w).toLowerCase().includes(x))) f.push(`hunt foil ${w} carries the letters of ${t.id}`); }
      if (!hit && H.targets.some((t) => t.pieces.includes('sch')) && /s[bcdfghjklmnpqrtvwxz]/.test(plain(w).toLowerCase().replace(/sch/g, ''))) f.push(`hunt foil ${w} has s before a consonant (sch in the south-west)`);
      // live fix 2026-11-30 (Zebra in the S hunt: z is said ts): a foil whose FIRST SOUND holds a target sound — under any
      // name a child may give it — is no foil (the gate's own table: z tz x c hold s; z tz hold t; x ch hold k; au ai ei ay
      // hold a; ei ai hold i; au holds u)
      if (!hit) for (const nm of [w, ...(FB.ALSO[w] || [])]) for (const t of H.targets) if (t.pos === 'initial' && t.pieces.some((x) => (HEARD_FIRST[x] || []).some((y) => plain(nm).toLowerCase().startsWith(y)))) f.push(`hunt foil ${w}${nm === w ? '' : ` (called ${nm})`} begins with a sound that holds ${t.id}`);
      // a hit a child may call by another name WITHOUT the target sound (Pilz: Fliegenpilz beside P) is no clean hit
      if (hit) for (const alt of FB.ALSO[w] || []) if (!H.targets.some((t) => hitT(w, t) && hitT(alt, t))) f.push(`hunt hit ${w} can be called ${alt}, which lacks the target sound`);
      // a foil a child may call by another name with a target sound (Schaf: Lamm beside L) is no foil
      if (!hit) for (const alt of FB.ALSO[w] || []) if (H.targets.some((t) => hitT(alt, t) || (t.pos === 'initial' && t.pieces.some((x) => alt[0].toLowerCase().normalize('NFD')[0] === x[0])))) f.push(`hunt foil ${w} can be called ${alt}, which has a target sound`);
      if (N === 15 && !hit && /i(?!e)/.test(plain(w).toLowerCase()) && ['Tiger', 'Igel', 'Biber', 'Zitrone', 'Kino', 'Lineal', 'Iglu'].includes(w)) f.push(`hunt foil ${w} has a long i`);
    });
    if (hits < 3 || hits > 5) f.push(`${hits} hits in the hunt`);
    if (cards.length !== 8) f.push(`${cards.length} hunt pictures`);
  } else {
    cards.forEach((c) => {
      const w = $(c).attr('data-fd-word'), ans = $(c).attr('data-fd-chipanswer');
      let derived;
      if (chips === 'chsort') { const p = pieces(w); const k = p.indexOf('ch'); derived = ['a', 'o', 'u', 'au'].includes(p[k - 1]) ? 'ach' : 'ich'; }
      else { const opts = H.options.concat(H.third ? [H.third] : []).filter((o) => hitT(w, o)); derived = opts.length === 1 ? opts[0].chip : '?'; }
      if (derived !== ans) f.push(`chips ${w}: stamped ${ans}, by its sound ${derived}`);
      if (chips !== 'chsort') for (const alt of FB.ALSO[w] || []) { const o2 = H.options.concat(H.third ? [H.third] : []).filter((o) => hitT(alt, o)); if (o2.length !== 1 || o2[0].chip !== ans) f.push(`chips ${w} can be called ${alt}, which is not ${ans}`); }
      const right = $(c).find('[data-fd-answer="right"]').attr('data-fd-chip');
      if (right !== ans) f.push(`chips ${w}: the right chip is ${right}, the answer ${ans}`);
    });
  }
  // the match zone: every word has exactly its picture
  const m = $('[data-fd-match]').toArray().map((e) => $(e).attr('data-fd-match')), tg = $('[data-fd-target]').toArray().map((e) => $(e).attr('data-fd-target'));
  m.forEach((w) => { if (tg.filter((x) => x === w).length !== 1) f.push(`the word ${w} has no single picture to join`); });
  const foilPics = st.read3Foils && lv === 3 ? tg.filter((x) => !m.includes(x)) : [];
  if (tg.length && tg.length < 3) f.push(`the match has ${tg.length} pictures (with two, the second pair is forced)`);
  if (foilPics.length > 1 || foilPics.some((x) => !(st.read3Foils || []).includes(x))) f.push('a picture without its word that is no foil of the stage');
  if (N > 1 && m.length && (m.length !== tg.length - foilPics.length || new Set(m).size !== m.length)) f.push('the match words and pictures do not pair');
  // stage 1 (review 2026-11-29): «Ma-ma» is read against THREE pictures (Mama and two other M-pictures) on Stufe 2 and 3
  if (N === 1 && m.length && (tg.length !== 3 || tg.some((x) => x !== 'Mama' && !/^M/.test(x)) || new Set(tg).size !== 3)) f.push(`stage 1: Mama is read against ${tg.join(', ')} (three M-pictures wanted)`);
  // stage 3: the s at the start hums, the s at the end hisses (the gate's own reading of the word)
  $('[data-fd-szword]').each((i, e) => { const w = $(e).attr('data-fd-szword'), a = $(e).attr('data-fd-chipanswer'); const by = /^s[aeiouäöü]/i.test(w) ? 'summt' : /s$/i.test(w) ? 'zischt' : '?'; if (by !== a) f.push(`s: ${w} is stamped ${a}, by its s ${by}`); if ($(e).find('[data-fd-answer="right"]').attr('data-fd-chip') !== a) f.push(`s: the right chip of ${w}`); });
  // stage 8: the teacher's line names final-d words that stand on the page
  $('[data-fd-teacher="finald"]').each((i, e) => { const ws = $(e).attr('data-fd-dwords').split('|'); const printed = $('[data-fd-read]').toArray().map((x) => plain($(x).attr('data-fd-read'))); if (!ws.every((w) => /d$/.test(w) && printed.includes(w))) f.push(`the d-line names ${ws.join(', ')}: not all final-d words of the page`); });
  if (N === 8 && lv >= 2 && !$('[data-fd-teacher="finald"]').length && $('[data-fd-read]').toArray().some((x) => /d$/.test(plain($(x).attr('data-fd-read'))))) f.push('final-d words without the d-line');
  // the arcs: a reading word carries one arc per Silbe
  $('[data-fd-read]').each((i, e) => { const t = $(e).attr('data-fd-read'); const arcs = $(e).find('[data-fd-arc]').length; if (arcs && arcs !== t.split('-').length) f.push(`"${t}": ${arcs} arcs`); });
  // stage 4: the quiet e drawn light, and only it; stage 8: a final d in coral
  if (N === 4) $('[data-fd-read]').each((i, e) => { const t = $(e).attr('data-fd-read'); const want = t.split('-').map((s, k) => k > 0 && /^[^aeiouäöü]*e[^aeiouäöü]*$/i.test(s)); $(e).find('[data-fd-arc]').each((k, a) => { if (($(a).attr('data-fd-light') === '1') !== want[k]) f.push(`"${t}": the arc of Silbe ${k + 1} is ${want[k] ? 'not light' : 'light'}`); }); });
  // level-3 tasks, each by the gate's own facts
  $('[data-fd-fititem]').each((i, e) => {
    const s = $(e).find('[data-fd-sentence]').attr('data-fd-sentence'), p = $(e).find('[data-fd-fitpic]').attr('data-fd-fitpic');
    const m2 = /^Das ist (?:ein|ei-ne) ([A-ZÄÖÜ][A-Za-zÄÖÜäöüß-]*)\.$/.exec(s);
    const truth = m2 ? plain(m2[1]) === p : null;
    if (truth === null) f.push(`fit: "${s}" unreadable`);
    else if (String(truth ? 1 : 0) !== $(e).attr('data-fd-truth')) f.push(`fit: "${s}" about ${p} is ${truth}`);
    const right = $(e).find('[data-dk-answer="right"]').attr('data-fd-fit');
    if (right !== (truth ? 'yes' : 'no')) f.push(`fit: "${s}": the right box is ${right}`);
  });
  $('[data-fd-pick]').each((i, e) => {
    const s = $(e).find('[data-fd-sentence]').attr('data-fd-sentence');
    const opts = $(e).find('[data-fd-option]').toArray();
    const ticks = $(e).find('[data-dk-answer]').toArray();
    opts.forEach((o, k) => {
      const im = $(o).find('[data-fd-picref]').attr('data-fd-picref') || '';
      const right = $(ticks[k]).attr('data-dk-answer') === 'right';
      if (N === 4) { const c = $(o).find('[data-fd-rosecolour]').attr('data-fd-rosecolour'); if (!/^Die Ro-se ist (ro-sa|li-la)\.$/.test(s)) f.push(`pick "${s}": not a rose sentence`); if ((c === (s.match(/(ro-sa|li-la)/) || [])[1]) !== right) f.push(`pick "${s}": option ${k + 1} is ${right ? 'right' : 'wrong'} but its rose is ${c}`); return; }
      if (N === 12) { const word = $(o).find('[data-fd-pic]').attr('data-fd-pic'); if (wordsOf(s).map(plain).includes(word) !== right) f.push(`pick "${s}": the picture ${word} is stamped ${right}`); return; }
      const key = NOUN_OF[im] ? im : null;
      const m3 = /^(?:Das ist (?:ein|eine) ([A-Za-zÄÖÜäöüß]+)|(?:Der|Die|Das) ([A-Za-zÄÖÜäöüß]+) ist ([a-zäöüß]+))\.$/.exec(plain(s));
      if (!m3 || !key) { f.push(`pick "${s}": the gate cannot read option ${k + 1}`); return; }
      const noun = plain(m3[1] || m3[2]), prop = m3[3] ? plain(m3[3]) : null;
      const fits = NOUN_OF[key] === noun && (!prop || COLOUR[key] === prop || SHAPE[key] === prop);
      if (fits !== right) f.push(`pick "${s}": the picture ${key} fits ${fits}, stamped ${right}`);
    });
  });
  $('[data-fd-zone="text"]').each((i, z) => {
    const q = $(z).find('[data-fd-question]').attr('data-fd-sentence');
    const t = FB.SENT.text9.find((x) => x.q === q);
    const right = $(z).find('[data-dk-answer="right"]').closest('.fd-col').find('[data-fd-optword]').attr('data-fd-optword');
    if (!t || right !== t.options[0]) f.push(`text: the answer to "${q}" is ${t && t.options[0]}, stamped ${right}`);
  });
  $('[data-fd-pairitem]').each((i, e) => { const w = $(e).find('[data-fd-read]').attr('data-fd-read'); const right = $(e).find('[data-dk-answer="right"]').closest('.fd-col').find('[data-fd-optword]').attr('data-fd-optword'); if (right !== plain(w)) f.push(`pairs: "${w}" points at ${right}`); });
  // «eins oder mehrere» (live fix 2026-11-30): one and many are two different words (never Käfer / Käfer), and in a group the
  // dots do not give the number away: at least one word with dots that is ONE or without dots that is MANY
  {
    const items = $('[data-fd-pairitem]').toArray().map((e) => { const w = $(e).find('[data-fd-read]').attr('data-fd-read'); const ws = $(e).find('[data-fd-optword]').toArray().map((o) => $(o).attr('data-fd-optword')); return { w, dots: /[äöü]/i.test(w), many: isMany(w), ws }; });
    for (const it of items) if (it.ws.length !== 2 || it.ws[0] === it.ws[1] || it.ws.filter(isMany).length !== 1) f.push(`pairs: "${it.w}" has not one picture of one and one of many under two words`);
    if (items.length >= 2 && items.every((it) => it.dots === it.many)) f.push(`pairs: the dots tell the number (${items.map((it) => it.w).join(', ')})`);
  }
  $('[data-fd-auitem]').each((i, e) => { const w = $(e).find('[data-fd-read]').attr('data-fd-read'), key = $(e).attr('data-fd-key'); const pr = st.auWords.find((x) => x[0] === w); if (!pr || pr[1] !== key) f.push(`äu: ${w} → ${key}`); });
  $('[data-fd-gapitem]').each((i, e) => { const w = $(e).attr('data-fd-gapword'), key = $(e).attr('data-fd-key'); if (!pieces(w).includes(key.toLowerCase())) f.push(`gap: ${w} has no ${key}`); const right = $(e).find('[data-fd-answer="right"]').attr('data-fd-chip'); if (right !== key) f.push(`gap: the right chip of ${w} is ${right}`); const parts = $(e).find('[data-fd-part]').toArray().map((x) => $(x).attr('data-fd-part')); const at = w.toLowerCase().indexOf(key.toLowerCase()); const want = [w.slice(0, at), w.slice(at + key.length)].filter(Boolean); if (at < 0 || parts.join('|') !== want.join('|')) f.push(`gap: ${parts.join('_')} is not ${w}`); });
  $('[data-fd-chipitem]').each((i, e) => { const w = $(e).attr('data-fd-chipword'); const ans = $(e).attr('data-fd-chipanswer'); if (w && N === 15) { const pr = st.vfw.find((x) => x[0] === w); if (!pr || pr[1] !== ans) f.push(`v: ${w} is not ${ans}`); if (pr && pr[2] && pr[2].retired) f.push(`v: ${w} is retired (${pr[2].why})`); if (V_BOTH.has(plain(w).toLowerCase())) f.push(`v: ${w} is said with f by many children and with w by others`); } });
  // the f-or-w task: two words of each sound (2026-11-30: a retired word leaves its place to the next of its side)
  { const z = $('[data-fd-zone="vfw"] [data-fd-chipitem]').toArray(); if (z.length) { const nf = z.filter((e) => $(e).attr('data-fd-chipanswer') === 'f').length; if (z.length !== 4 || nf !== 2) f.push(`v: ${z.length} words, ${nf} with f (two of each wanted)`); } }
  $('[data-fd-underline]').each((i, e) => { const s = $(e).attr('data-fd-sentence'); const n = (plain(s).toLowerCase().match(/sch/g) || []).length; if (String(n) !== $(e).attr('data-fd-underline')) f.push(`underline: "${s}" has ${n} sch`); });
  return f;
}
function wbPage($, lv) {
  const f = [];
  const list = LT.levels[String(lv)];
  const cards = $('[data-lit-word]').toArray();
  if (cards.length !== (lv === 3 ? 4 : 5)) f.push(`${cards.length} word cards`);
  // the large layout (round 2): one card a row, tiles about twice the standard size, the capital I with crossbars
  if (!$('[data-lit-large]').length) f.push('not the large layout');
  $('.lit-wb-word .lit-wb-tile, .lit-wb-slot').each((i, e) => { const px = Number((/width:(\d+)px/.exec($(e).attr('style') || '') || [])[1]); if (!(px >= 50)) f.push(`a letter box ${px} px wide (50 at least)`); });
  $('.lit-wb-tile').each((i, e) => { if ($(e).text() === 'I' && !$(e).find('[data-lit-serif-i]').length) f.push('a capital I without crossbars'); });
  const words = cards.map((c) => $(c).attr('data-lit-word'));
  if (new Set(words).size !== words.length) f.push('a word twice');
  cards.forEach((c) => {
    const w = $(c).attr('data-lit-word'), it = list.find((x) => x.word === w);
    if (!it) { f.push(`"${w}" is no word of level ${lv}`); return; }
    if (!$(c).find('img').attr('src') || !$(c).find('img').attr('src').includes(it.noun)) f.push(`"${w}": the picture is not ${it.noun}`);
    if (lv < 3) {
      const gap = Number($(c).attr('data-lit-gap')); if (gap !== it.blank) f.push(`"${w}": the gap is letter ${gap + 1}, the list says ${it.blank + 1}`);
      const tiles = $(c).find('.lit-wb-tile').toArray(); if (tiles.length !== w.length) f.push(`"${w}": ${tiles.length} tiles`);
      tiles.forEach((t, i) => { const shown = $(t).text(); if (i === gap) { if (shown !== '' || $(t).attr('data-lcs-answer') !== w[i]) f.push(`"${w}": the gap shows "${shown}" or keys ${$(t).attr('data-lcs-answer')}`); } else if (shown !== w[i]) f.push(`"${w}": tile ${i + 1} shows ${shown}`); });
    } else {
      const bank = $(c).find('.lit-wb-bank .lit-wb-tile').toArray().map((t) => $(t).text()); if (bank.slice().sort().join('') !== w.split('').sort().join('')) f.push(`"${w}": the bank is not its letters`); if (bank.join('').toLowerCase() === w.toLowerCase()) f.push(`"${w}": the bank is already in order`);
      const slots = $(c).find('.lit-wb-slot').toArray().map((t) => $(t).attr('data-lcs-answer')).join(''); if (slots !== w) f.push(`"${w}": the slots key ${slots}`);
    }
  });
  return f;
}
function otherPage($, mode, lv, $x) {
  const f = [];
  if (mode === 'regeln') {
    const j = $('[data-ld-judge]').toArray();
    if (j.length !== 6) f.push(`${j.length} pictures to judge`);
    const keeps = j.filter((e) => $(e).attr('data-ld-keeps') === '1').length;
    if (keeps < 2 || keeps > 4) f.push(`${keeps} pictures keep a rule`);
    j.forEach((e) => { const k = LB.JUDGE.find((x) => x.id === $(e).attr('data-ld-kind')); if (!k || (k.keeps ? '1' : '0') !== $(e).attr('data-ld-keeps')) f.push('a judge picture stamped against its kind'); });
    if ($('[data-ld-keyword]').length !== (lv >= 2 ? 4 : 0)) f.push('the keywords to trace');
    if ($('[data-ld-ampel]').length !== (lv === 1 ? 0 : lv === 2 ? 4 : 5)) f.push('the traffic lights');
    if (!!$('[data-ld-ownrule]').length !== (lv === 3)) f.push('the own rule card');
    // 2026-11-30 (a German teacher): on levels 2-3 the children of zuhören, ausreden lassen and leise sprechen were drawn
    // at 38-66 % of the melden children. The child's scale is the stool width / 26 (lit-de-1-art.js seated()); every rule
    // card of levels 2-3 draws its children at 85 % of the melden card's at least, and every bubble lies inside its
    // picture. Level 1 is not measured: its cards are tall (190 px), its bubble children (77 %) are larger than any child
    // of levels 2-3, and its published pages keep their drawing
    { const sc = {}; $('[data-ld-rulescene]').each((i, e) => { const r = $(e).find('rect').first(); sc[$(e).attr('data-ld-rulescene')] = Number(r.attr('width')) / 26; });
      if (lv >= 2 && sc.melden) for (const [k, s] of Object.entries(sc)) if (k !== 'melden' && !(s >= 0.85 * sc.melden)) f.push(`regeln: the children of ${k} are drawn at ${Math.round(100 * s / sc.melden)} % of the melden children`);
      $('[data-ld-rulescene] [data-ld-bubble] ellipse').each((i, e) => { const cy = Number($(e).attr('cy')), ry = Number($(e).attr('ry')); if (cy - ry < -0.5) f.push('regeln: a bubble leaves its picture'); }); }
  }
  if (mode === 'portrait') { if ($('[data-ld-hello]').length !== 6 || $('[data-ld-hello]').first().attr('data-ld-hello') !== 'Hallo') f.push('the hello strip'); if ($('[data-ld-swatch]').length !== 5) f.push('the five colour boxes'); if (!!$('[data-ld-ichspreche]').length !== (lv === 3)) f.push('the Ich spreche frame'); }
  if (mode === 'schieber') { const cons = $('[data-ld-cons]').toArray().map((e) => $(e).attr('data-ld-cons')).join(''); if (cons !== (lv === 1 ? 'M' : 'ML')) f.push(`the slider letters ${cons}`); $('[data-fd-read]').each((i, e) => { const t = $(e).attr('data-fd-read'); if (lv === 1 && $(e).closest('[data-ld-zone="sylls"]').length && !/^[MmAaIi]+$/.test(t)) f.push(`level 1 reads ${t}`); }); }
  if (mode === 'bws') {
    $('[data-ld-card]').each((i, e) => { const t = $(e).find('[data-fd-read], [data-fd-sentence]').first(); const s = t.attr('data-fd-read') || t.attr('data-fd-sentence'); const kind = s.length === 1 ? 'buchstabe' : /\.$/.test(s) ? 'satz' : 'wort'; if (kind !== $(e).attr('data-ld-kind')) f.push(`the card "${s}" is a ${kind}`); });
    const kinds = new Set($('[data-ld-card]').toArray().map((e) => $(e).attr('data-ld-kind'))); if ((lv === 1) !== !kinds.has('satz')) f.push('the level\'s card kinds');
    $('[data-ld-count]').each((i, e) => { const s = $(e).closest('.ld-row').find('[data-fd-sentence]').attr('data-fd-sentence'); if (String(s.split(' ').length) !== $(e).attr('data-ld-count')) f.push(`the count of "${s}"`); });
    // Stufe 3 (review 2026-11-29): three sentences to count on every copy, three and four words mixed
    if (lv === 3) { const cs = $('[data-ld-count]').toArray().map((e) => $(e).attr('data-ld-count')); if (cs.length !== 3 || new Set(cs).size !== 2) f.push(`the sentences to count: ${cs.length} with ${cs.join('·') || 'no'} words (three, mixed lengths wanted)`); }
    { const onCards = new Set($('[data-ld-card] [data-fd-sentence]').toArray().map((e) => $(e).attr('data-fd-sentence'))); $('[data-ld-zone="count"] [data-fd-sentence]').each((i, e) => { if (onCards.has($(e).attr('data-fd-sentence'))) f.push(`the sentence to count "${$(e).attr('data-fd-sentence')}" is also a card`); }); }
  }
  if (mode === 'hoeren' || mode === 'malen') {
    const S = mode === 'hoeren' ? LB.STORY_HOPPEL : LB.STORY_IGEL;
    const ins = $('[data-ld-six]').toArray();
    ins.forEach((e) => { const n = $(e).find('[data-fd-pic]').attr('data-fd-pic'); const want = S.inStory.some((x) => x[0] === n) ? '1' : '0'; if ($(e).attr('data-ld-in') !== want) f.push(`the picture ${n} stamped against the story`); });
    if (ins.filter((e) => $(e).attr('data-ld-in') === '1').length !== S.inStory.length) f.push('the pictures in the story');
    if ($x('[data-ld-teacherpage] [data-ld-readaloud]').text().trim() !== S.text) f.push('the read-aloud text on the teacher\'s page is not the story');
    if (!/Lösungen/.test($x('[data-ld-teacherlabel]').text()) || !S.inStory.every((x) => $x('[data-ld-teacherpage]').text().includes(x[0]))) f.push('the teacher\'s page has no key');
    if (mode === 'hoeren') $('[data-ld-question]').each((i, e) => { const q = LB.STORY_HOPPEL.questions[Number($(e).attr('data-ld-question'))]; const right = $(e).find('[data-dk-answer="right"]').closest('.ld-col').find('[data-fd-pic]').attr('data-fd-pic'); if (right !== q.right[0] + '~q') f.push(`the answer to "${q.q}" is ${right}`); });
  }
  if (mode === 'kino') { if ($x('[data-ld-stripscene]').length !== 6) f.push('the picture strip has not the six pictures'); const ra = $x('[data-ld-readaloud]').text(); if (!LB.KINO.pictures.every((p) => ra.includes(p.text))) f.push('the teacher\'s page has not the text of every picture'); if (lv >= 2 && !LB.KINO.details.every((d) => $x('[data-ld-teacherpage]').text().includes(d.key))) f.push('the key of the detail circling is not open'); }
  if (mode === 'gedicht' && lv === 3) { if ($('[data-ld-poem], [data-ld-zone="rebus"], [data-ld-zone="poem"]').length) f.push('the poem stands on the child\'s page'); { const P0 = LB.POEMS.find((x) => x.title === $('[data-ld-teacher]').first().attr('data-ld-teacher')); const ra = $x('[data-ld-teacherpage] [data-ld-readaloud]').text(); if (!P0 || !P0.lines.every((l) => ra.includes(l.t))) f.push('the teacher\'s page has not the poem'); if (P0 && !P0.pairs.every(([a, b]) => $x('[data-ld-teacherpage]').text().includes(P0.lines[a].rhyme[0] + ' – ' + P0.lines[b].rhyme[0]))) f.push('the teacher\'s page has not the rhyme pairs'); const rp = $('[data-ld-rhymepic]').toArray(); if (rp.length !== 4) f.push(`${rp.length} rhyme pictures`); if (P0) rp.forEach((e) => { const k = Number($(e).attr('data-ld-rhymepic')); if (Number($(e).attr('data-ld-pair')) !== P0.pairs.findIndex((pr) => pr.includes(k))) f.push('a rhyme picture in the wrong pair'); }); } const P = LB.POEMS.find((x) => x.title === $('[data-ld-teacher]').first().attr('data-ld-teacher')); const cues = $('[data-ld-cue]').toArray().map((e) => $(e).attr('data-ld-cue')); if (!P || cues.join('|') !== P.lines.map((l) => l.cue[0]).join('|')) f.push('the cue pictures are not the line starts'); if (P && cues.some((c) => P.lines.some((l) => l.rhyme[0] === c))) f.push('a cue picture repeats a rhyme picture'); }
  if (mode === 'satz') { const who = $('[data-ld-action]').toArray().map((e) => (LB.ACTIONS.find((a) => a.pic === $(e).attr('data-ld-action')) || {}).who); if (who.filter((x) => x === 'boy').length !== 2 || who.filter((x) => x === 'girl').length !== 2) f.push(`the action pictures are ${who.join(',')} (two boys, two girls)`); }
  if (mode === 'kino') { const a = $('[data-ld-match]').toArray().map((e) => $(e).attr('data-ld-match')).sort().join(), b = $('[data-ld-target]').toArray().map((e) => $(e).attr('data-ld-target')).sort().join(); if (a !== b || a.split(',').length !== 4) f.push('the sounds are not the four sounds of the pictures'); $('[data-ld-scene]').each((i, e) => { const id = Number($(e).attr('data-ld-scene')); const p = LB.KINO.pictures.find((x) => x.id === id); if (p.sound && p.sound !== $(e).attr('data-ld-match')) f.push(`picture ${id} is joined to ${$(e).attr('data-ld-match')}`); }); }
  if (mode === 'laute') {
    $('[data-ld-item]').each((i, e) => { const w = $(e).attr('data-ld-item'), a = $(e).attr('data-ld-ans'); if (pieces(w)[0] !== a) f.push(`laute: ${w} begins with ${pieces(w)[0]}, stamped ${a}`); });
    $('[data-ld-medial]').each((i, e) => { const w = $(e).attr('data-ld-medial'), a = $(e).attr('data-ld-ans'); const m = LB.PAIRS_BPDTGK.medial.find((x) => plain(x[0]) === w); if (!m || m[1] !== a) f.push(`laute: the middle of ${w} is not ${a}`); const right = $(e).find('[data-fd-answer="right"]').attr('data-fd-chip'); if (right !== a) f.push(`laute: the right chip of ${w}`); });
  }
  if (mode === 'nomen') {
    $('[data-ld-word]').each((i, e) => { const w = $(e).attr('data-ld-word'), c = $(e).attr('data-ld-class'); const isN = !!ARTICLE[w]; if (isN !== (c === 'nomen')) f.push(`nomen: "${w}" is stamped ${c}`); if (isN && $(e).attr('data-ld-article') !== ARTICLE[w]) f.push(`nomen: the article of ${w}`); if (w !== w.toLowerCase()) f.push(`nomen: "${w}" has a capital`); });
    if (lv === 1 && $('[data-ld-class="adj"]').length) f.push('nomen level 1 has an adjective');
    { const cs = $('[data-ld-word]').toArray(), withPic = cs.filter((e) => $(e).find('[data-fd-pic]').length); if (withPic.length && withPic.length !== cs.length) f.push(`nomen: ${withPic.length} of ${cs.length} cards have a picture (a picture tells the nouns)`); }
    $('[data-ld-sentence]').each((i, e) => { const lo = $(e).attr('data-ld-sentence'), key = $(e).attr('data-ld-key'); if (key.toLowerCase() !== lo || !/^[A-ZÄÖÜ]/.test(key)) f.push(`nomen: the key "${key}"`); for (const w of wordsOf(key).slice(1)) if (ARTICLE[w.toLowerCase()] && w[0] !== w[0].toUpperCase()) f.push(`nomen: the key "${key}" writes ${w} small`); });
  }
  return f;
}

/* ---------------------------------------------------------------- 4. tells (pooled) */
function collect(id, lv, html, acc) {
  const $ = cheerio.load(html, null, false);
  const add = (k, v) => { (acc[k] = acc[k] || []).push(v); };
  $('[data-fd-hunt]').each((i, e) => { if ($(e).attr('data-fd-hit') !== undefined) add('huntPos' + i, $(e).attr('data-fd-hit') === '1' ? 1 : 0); });
  $('[data-fd-chips]').each((i, g) => { const ch = $(g).find('[data-fd-chip]').toArray(); const k = ch.findIndex((c) => $(c).attr('data-fd-answer') === 'right'); if (ch.length === 2) add('chipFirst', k === 0 ? 1 : 0); });
  // every pick row: the side of its right answer (two options), its place (three); a page with two or more two-option rows
  // never puts every answer on one side
  const sides = [];
  $('[data-g1-one]').not('[data-fd-fititem]').each((i, g) => { const t = $(g).find('[data-dk-answer]').toArray(); const k = t.findIndex((x) => $(x).attr('data-dk-answer') === 'right'); if (t.length === 2) { add('pickFirst', k === 0 ? 1 : 0); sides.push(k); } if (t.length === 3) { add('pick3First', k === 0 ? 1 : 0); add('pick3Last', k === 2 ? 1 : 0); } });
  if (sides.length >= 2) add('pickAllSame', new Set(sides).size === 1 ? 1 : 0);
  const m = $('[data-fd-match]').toArray().map((e) => $(e).attr('data-fd-match')), tg = $('[data-fd-target]').toArray().map((e) => $(e).attr('data-fd-target'));
  if (m.length >= 3) m.forEach((w, i) => add('matchStraight', tg[i] === w ? 1 : 0));
  $('[data-fd-fititem]').first().each((i, e) => add('fitFirstTrue', $(e).attr('data-fd-truth') === '1' ? 1 : 0));
  $('[data-ld-judge]').each((i, e) => add('judgePos' + i, $(e).attr('data-ld-keeps') === '1' ? 1 : 0));
  $('[data-ld-six]').each((i, e) => add(($('[data-dk]').attr('data-dk') === 'ld-malen' ? 'sixPosM' : 'sixPos') + i, $(e).attr('data-ld-in') === '1' ? 1 : 0));
  { const ws = $('[data-lit-word]').toArray().map((e) => $(e).attr('data-lit-word')); const lv = ws.length && LT.levels['1'].some((x) => x.word === ws[0]) ? null : null; if (ws.length >= 4) { const order = LT.levels['1'].map((x) => x.word); add('wbListOrder', ws.every((w, i) => i === 0 || order.indexOf(w) > order.indexOf(ws[i - 1])) ? 1 : 0); } }
  $('[data-ld-item]').each((i, e) => add('lauteFirst', $(e).find('[data-fd-chip]').first().attr('data-fd-answer') === 'right' ? 1 : 0));
  // «eins oder mehrere»: how often a word WITH dots means many, and a word WITHOUT dots (live fix 2026-11-30)
  $('[data-fd-pairitem]').each((i, e) => { const w = $(e).find('[data-fd-read]').attr('data-fd-read'); add(/[äöü]/i.test(w) ? 'pairManyDots' : 'pairManyPlain', isMany(w) ? 1 : 0); });
}
function tellFaults(acc, n) {
  const f = [];
  const share = (k) => (acc[k] && acc[k].length ? acc[k].reduce((a, b) => a + b, 0) / acc[k].length : null);
  const inRange = (k, lo, hi) => { const s = share(k); if (s !== null && (acc[k].length >= 30) && (s < lo || s > hi)) f.push(`${k} ${(s * 100).toFixed(1)} % (${lo * 100}-${hi * 100})`); };
  for (let i = 0; i < 9; i++) inRange('huntPos' + i, 0.3, 0.75);
  inRange('chipFirst', 0.35, 0.65); inRange('pickFirst', 0.42, 0.58); inRange('pick3First', 0.2, 0.47); inRange('pick3Last', 0.2, 0.47); inRange('pickAllSame', 0, 0); inRange('matchStraight', 0.12, 0.4); inRange('fitFirstTrue', 0.35, 0.65);
  for (let i = 0; i < 6; i++) { inRange('judgePos' + i, 0.3, 0.72); inRange('sixPos' + i, 0.3, 0.72); inRange('sixPosM' + i, 0.45, 0.88); }
  inRange('lauteFirst', 0.35, 0.65); inRange('wbListOrder', 0, 0.05);
  inRange('pairManyDots', 0.38, 0.62); inRange('pairManyPlain', 0.38, 0.62);   // the dots never predict the number (2026-11-30)
  return f;
}

/* ================================================================ main */
(async () => {
  // 1. registry
  for (const id of IDS) {
    const t = loadType(id);
    ok(JSON.stringify(t.onlyLocales) === '["de"]', `${id}: onlyLocales ${JSON.stringify(t.onlyLocales)}`);
    for (const other of ['en', 'sv', 'fr']) { let refused = false; try { t.build({ theme: null, difficulty: 2, locale: other, unit: null }, { rng: makeRng('x'), variant: 1 }); } catch (e) { refused = true; } ok(refused, `${id}: builds a ${other} page`); }
    const s = resolveStrings(id, 'de', t);
    ok(s.source === 'locale', `${id}: no German title and instruction`);
    ok(s.title.length <= 70, `${id}: the title has ${s.title.length} characters (70 at most)`);
    for (const lv of [1, 2, 3]) for (const L of ['de', 'en']) { let x; try { x = withLevelInstruction(resolveStrings(id, L, t), id, lv, L); } catch (e) { x = null; } ok(x && x.instruction && x.instruction.length > 20, `${id} L${lv}: no ${L} level instruction`); }
  }
  for (const id of IDS) if (FIBEL[id]) { const t = loadType(id); for (const lv of [1, 2, 3]) { const x = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de'); const fi = instrFaults(FIBEL[id], lv, x.instruction); ok(!fi.length, fi.join(' | ')); } }
  // 2. bank
  const bf = bankFaults(FB, LB);
  ok(!bf.length, 'bank: ' + bf.slice(0, 12).join(' | '));
  const wf = wbFaults(LT);
  ok(!wf.length, 'G1-689 list: ' + wf.slice(0, 12).join(' | '));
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
        const pf = pageFaults(id, lv, pg.html, pg.extra);
        ok(!pf.length, `${id} L${lv} seed ${s}: ${pf.slice(0, 4).join(' | ')}`);
        collect(id, lv, pg.html, acc);
        seen.add(crypto.createHash('sha1').update(pg.html).digest('hex'));
        if (s === 1) { pools[id + lv] = pg; sigs[id + lv] = JSON.stringify(Object.keys(pg.meta).sort()) + cheerio.load(pg.html, null, false)('[data-fd-zone], [data-ld-zone]').toArray().map((e) => e.attribs['data-fd-zone'] || e.attribs['data-ld-zone']).join(','); }
      }
      const tf = tellFaults(acc, SEEDS);
      ok(!tf.length, `${id} L${lv} tells: ${tf.join(' | ')}`);
      const dmin = OTHER[id] && ['gedicht', 'kino', 'portrait', 'malen', 'hoeren'].includes(OTHER[id][0]) ? 2 : Math.min(SEEDS, 20);
      ok(seen.size >= dmin, `${id} L${lv}: only ${seen.size} distinct pages in ${SEEDS}`);
    }
    // the levels truly differ (their zones or tasks)
    ok(new Set([1, 2, 3].map((lv) => sigs[id + lv] + withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de').instruction)).size === 3, `${id}: the three levels do not differ`);
    process.stdout.write(id + ' ');
  }
  console.log(`\nbuild sweep: ${built} pages (${SEEDS} seeds a level), ${((Date.now() - t0) / 1000).toFixed(0)} s`);

  // 6. poisons (bank and page), each against its clean control above
  let killed = 0, poisons = 0;
  const clean = (name, faults) => { poisons++; if (!faults.length) killed++; ok(!faults.length, `CONTROL ${name} is not clean: ${faults.slice(0, 3).join(' | ')}`); };
  const judge = (name, faults, re) => { poisons++; const hit = faults.some((x) => re.test(x)); if (hit) killed++; ok(hit, `POISON ${name} survived (${faults.slice(0, 2).join(' | ') || 'no fault'})`); };
  if (!NO_POISON) {
    const clone = (o) => JSON.parse(JSON.stringify(o));
    const PB = (name, spoil, re) => { const fb = clone(FB), lb = clone(LB); spoil(fb, lb); judge(name, bankFaults(fb, lb), re); };
    PB('PB1 an untaught letter in a stage-1 syllable', (fb) => { fb.STAGES[1].syll.push('Mo'); }, /"Mo" is not readable at stage 1/);
    PB('PB2 ie spoken i-e in a reading list', (fb) => { fb.STAGES[15].read.push('Be-go-nie'); fb.PICS.Begonie = { pic: 'flowers/rose' }; }, /ie spoken i-e/);
    PB('PB3 a Dehnungs-h word to read', (fb) => { fb.STAGES[10].row.push('Kuh'); }, /Dehnungs-h/);
    PB('PB4 chs read as ch', (fb) => { fb.STAGES[12].read.push('Fuchs'); fb.PICS.Fuchs = { pic: 'animals/fox' }; }, /chs spoken ks/);
    PB('PB5 a noun without its capital', (fb) => { fb.STAGES[6].read.push('tas-se'); fb.PICS.tasse = { pic: 'around the house/cup' }; }, /without its capital/);
    PB('PB6 a black-and-white picture', (fb) => { fb.PICS.Maus = { pic: 'animals bw/mouse' }; }, /no colour picture|not in the library/);
    PB('PB7 a hunt picture that is no hit by its sound (Auto as A)', (fb) => { fb.STAGES[1].hunt.targets[1].pool.push('Auto'); }, /Auto is no a word/);
    PB('PB8 a chips picture with two options (Schrank as ng)', (fb) => { fb.STAGES[18].hunt.options[0].pool.push('Schrank'); }, /Schrank is not exactly "ng"/);
    PB('PB9 an ich-Laut sorted as ach', (fb) => { fb.STAGES[12].chSort.ach.push('Milch'); }, /Milch is no ach-Laut/);
    PB('PB10 a fit sentence stamped against its picture', (fb) => { fb.SENT.fit6[0].t = 0; }, /stamped 0 but the picture/);
    PB('PB11 a pick sentence that fits its wrong picture too', (fb) => { fb.SENT.pick7[0] = { ...fb.SENT.pick7[0], s: 'Das ist ein So-fa.', wrong: 'around the house/sofa' }; }, /fits its wrong picture/);


    PB('PB12 a "not in the story" picture named in the text', (fb, lb) => { lb.STORY_HOPPEL.text += ' Ein Frosch schaut zu.'; }, /"Frosch" is in the text/);
    PB('PB13 two lines that do not rhyme', (fb, lb) => { lb.POEMS[0].lines[1].t = 'und Eis liegt auf dem kleinen Teich.'; lb.POEMS[0].lines[1].rhyme[0] = 'Teich'; }, /do not rhyme/);
    PB('PB36 a b/p picture a child calls by another name', (fb, lb) => { lb.PAIRS_BPDTGK.fields[0].p.push('Pilz'); }, /Pilz can be called Fliegenpilz/);
    PB('PB14 a b/p picture that begins with the other letter', (fb, lb) => { lb.PAIRS_BPDTGK.fields[0].b.push('Puppe'); }, /Puppe does not begin with b/);
    PB('PB15 a verb that passes the Begleiterprobe', (fb, lb) => { lb.NOMEN.verbs.push('laufen'); }, /passes the Begleiterprobe/);
    PB('PB16 a wrong article', (fb, lb) => { lb.NOMEN.nouns[0] = ['hund', 'die', 'pets/dog']; }, /takes der, not die/);
    PB('PB17 a word card that is two words', (fb, lb) => { lb.BWS.words.push('Ma-ma ist'); }, /is not one word/);
    PB('PB18 ß after a consonant', (fb) => { fb.STAGES[18].row.push('Gans-ße'); }, /ß not after a vowel/);
    PB('PB19 a doubled letter at a compound seam', (fb) => { fb.STAGES[17].row = (fb.STAGES[17].row || []).concat(['Leucht-turm']); }, /compound seam/);
    PB('PB20 a text answer that is not the answer', (fb) => { fb.SENT.text9[0].options = ['Opa', 'Oma', 'Mama']; }, /the answer to "Wer ist im Haus\?" is Oma/);
    PB('PB21 the detail of the cinema named in the text', (fb, lb) => { lb.KINO.pictures[1].text += ' Lena hat eine gelbe Mütze.'; }, /the detail "die gelbe Mütze" is named/);
    // page poisons: a real page, spoiled once
    const $do = (h, fn) => { const $ = cheerio.load(h, null, false); fn($); return $.html(); };
    // (live fix round 8: a level whose every seed refused has no page to spoil — a failure on the record, not a crash)
    const noPage = (name, id, lv) => { if (pools[id + lv]) return false; ok(false, `${name}: no ${id} L${lv} page was built to spoil`); return true; };
    const PA = (name, id, lv, fn, re) => { if (!IDS.includes(id) || noPage(name, id, lv)) return; const h = $do(pools[id + lv].html, fn); judge(name, h === pools[id + lv].html ? ['the spoil changed nothing'] : pageFaults(id, lv, h, pools[id + lv].extra), re); };
    const PX = (name, id, lv, fn, re) => { if (!IDS.includes(id) || noPage(name, id, lv)) return; const x = $do(pools[id + lv].extra, fn); judge(name, x === pools[id + lv].extra ? ['the spoil changed nothing'] : pageFaults(id, lv, pools[id + lv].html, x), re); };
    PA('PA1 a hunt card stamped hit that is a foil', 'G1-681', 1, ($) => { const c = $('[data-fd-hit="0"]').first(); c.attr('data-fd-hit', '1'); }, /stamped hit but by its sound/);
    PA('PA2 an untaught word printed for reading', 'G1-682', 2, ($) => { $('[data-fd-read]').first().attr('data-fd-read', 'Ro-se'); }, /"Ro-se" printed for reading is not readable at stage 2/);
    PA('PA3 a word that is not in the bank', 'G1-688', 2, ($) => { $('[data-fd-read]').first().attr('data-fd-read', 'Lo-li'); }, /no word of the bank/);
    PA('PA4 a picture twice', 'G1-686', 2, ($) => { const p = $('[data-fd-pic]').first().attr('data-fd-pic'); $('[data-fd-pic]').eq(1).attr('data-fd-pic', p); }, /a picture twice/);
    PA('PA5 a chips row with two right chips', 'G1-701', 1, ($) => { $('[data-fd-chips]').first().find('[data-fd-chip]').attr('data-fd-answer', 'right'); }, /right chips/);
    PA('PA6 a fit item stamped against its picture', 'G1-690', 3, ($) => { const e = $('[data-fd-fititem]').first(); e.attr('data-fd-truth', e.attr('data-fd-truth') === '1' ? '0' : '1'); }, /fit: ".*" about/);
    PA('PA7 a pick whose right picture is the wrong one', 'G1-691', 3, ($) => { const g = $('[data-fd-pick]').first(); const t = g.find('[data-dk-answer]'); const a = t.eq(0).attr('data-dk-answer'); t.eq(0).attr('data-dk-answer', t.eq(1).attr('data-dk-answer')); t.eq(1).attr('data-dk-answer', a); }, /pick ".*": the picture/);
    PA('PA8 a stage-4 arc drawn light where the e is not quiet', 'G1-686', 2, ($) => { $('[data-fd-arc]').not('[data-fd-light]').first().attr('data-fd-light', '1'); }, /the arc of Silbe/);
    PA('PA9 a judge picture stamped against its kind', 'G1-679', 1, ($) => { const e = $('[data-ld-judge]').first(); e.attr('data-ld-keeps', e.attr('data-ld-keeps') === '1' ? '0' : '1'); }, /stamped against its kind|pictures keep a rule/);
    PA('PA10 a word card of the wrong kind', 'G1-685', 2, ($) => { $('[data-ld-card][data-ld-kind="wort"]').first().attr('data-ld-kind', 'satz'); }, /the card ".*" is a wort/);
    PA('PA11 a noun card stamped verb', 'G1-709', 2, ($) => { $('[data-ld-class="nomen"]').first().attr('data-ld-class', 'verb'); }, /is stamped verb/);
    PA('PA12 a b/p picture stamped with the other letter', 'G1-699', 1, ($) => { const e = $('[data-ld-item]').first(); e.attr('data-ld-ans', e.attr('data-ld-ans') === 'b' ? 'p' : 'b'); }, /begins with/);
    PA('PA13 a "not in the story" picture stamped in it', 'G1-687', 1, ($) => { $('[data-ld-in="0"]').first().attr('data-ld-in', '1'); }, /stamped against the story/);
    PA('PA14 a sound joined to the wrong picture', 'G1-696', 1, ($) => { const a = $('[data-ld-match]').eq(0), b = $('[data-ld-match]').eq(1), x = a.attr('data-ld-match'); a.attr('data-ld-match', b.attr('data-ld-match')); b.attr('data-ld-match', x); }, /is joined to/);
    PA('PA15 an äu word with the wrong au word', 'G1-702', 3, ($) => { $('[data-fd-auitem]').first().attr('data-fd-key', 'Haus'); $('[data-fd-auitem]').first().find('[data-fd-read]').attr('data-fd-read', 'Mäu-se'); }, /äu: Mäu-se → Haus/);
    PA('PA16 a gap word missing its group', 'G1-705', 3, ($) => { $('[data-fd-gapitem]').first().attr('data-fd-key', 'ng'); }, /gap: .* has no ng/);
    PA('PA17 a sch count that is wrong', 'G1-697', 3, ($) => { const e = $('[data-fd-underline]').first(); e.attr('data-fd-underline', '9'); }, /underline: ".*" has \d sch/);
    PA('PA18 a chsort picture stamped with the other sound', 'G1-698', 2, ($) => { const c = $('[data-fd-hunt]').first(); c.attr('data-fd-chipanswer', c.attr('data-fd-chipanswer') === 'ach' ? 'ich' : 'ach'); }, /chips .*: stamped/);
    // live fix 2026-11-30: Pullover (f or w) retired; the G1-679 rule-card children grown to the melden size
    PB('PB40 Pullover back in the f-or-w words', (fb) => { const v = fb.STAGES[15].vfw.find((x) => x[0] === 'O-val'); v[0] = 'Pul-lo-ver'; v.length = 2; }, /Pul-lo-ver is said with f by many children/);
    PB('PB41 the f-or-w words with two live w words', (fb) => { for (const w of ['Va-se', 'Kla-vier']) fb.STAGES[15].vfw.find((x) => x[0] === w).push({ retired: true, at: 'poison', why: 'poison' }); }, /2 live V words with w/);
    PA('PA51 Pullover on an f-or-w page', 'G1-703', 2, ($) => { const e = $('[data-fd-zone="vfw"] [data-fd-chipanswer="w"]').first(); e.attr('data-fd-chipword', 'Pul-lo-ver'); }, /v: Pul-lo-ver is said with f by many children/);
    PA('PA52 a rule-card child drawn small (the old 38 %)', 'G1-679', 3, ($) => { const r = $('[data-ld-rulescene="zuhoeren"] rect').first(); r.attr('width', String(Number(r.attr('width')) * 0.4)); }, /regeln: the children of zuhoeren are drawn at/);
    // live fix round 2 (2026-11-30): Zebra in the S hunt; the dots of «eins oder mehrere»
    PA('PA54 Zebra as a foil of the S hunt', 'G1-684', 2, ($) => { const c = $('[data-fd-hunt][data-fd-hit="0"]').first(); c.attr('data-fd-word', 'Zebra'); }, /hunt foil Zebra begins with a sound that holds s/);
    { if (IDS.includes('G1-684')) { const h = $do(pools['G1-6842'].html, ($) => { $('[data-fd-hunt][data-fd-hit="0"]').first().attr('data-fd-word', 'Tomate'); }); const fl = pageFaults('G1-684', 2, h, pools['G1-6842'].extra).filter((x) => /begins with a sound that holds/.test(x)); clean('PA54c Tomate as a foil of the S hunt (the reviewer\'s foil)', fl); } }
    PA('PA55 every word of «eins oder mehrere» with dots is many', 'G1-701', 3, ($) => { $('[data-fd-pairitem]').each((i, e) => { $(e).find('[data-fd-read]').attr('data-fd-read', ['Hü-te', 'Bäl-le', 'Wöl-fe'][i]); const o = $(e).find('[data-fd-optword]'); const right = $(e).find('[data-dk-answer="right"]').closest('.fd-col').find('[data-fd-optword]'); o.attr('data-fd-optword', ['Hut', 'Ball', 'Wolf'][i]); right.attr('data-fd-optword', ['Hüte', 'Bälle', 'Wölfe'][i]); }); }, /pairs: the dots tell the number/);
    PA('PA56 one and many under one word (Käfer)', 'G1-701', 3, ($) => { const e = $('[data-fd-pairitem]').first(); e.find('[data-fd-read]').attr('data-fd-read', 'Kä-fer'); e.find('[data-fd-optword]').attr('data-fd-optword', 'Käfer'); }, /pairs: "Kä-fer" has not one picture of one and one of many/);
    PB('PB42 a pair with the same word for one and many', (fb) => { fb.STAGES[13].pairsUml.push(['Kä-fer', 'Kä-fer']); }, /the pair Kä-fer\/Kä-fer is one word for one and many/);
    PB('PB43 a pair with dots in the no-dots list', (fb) => { fb.STAGES[13].pairsPlain.push(['Ball', 'Bäl-le']); }, /the pair Ball\/Bäl-le has dots/);
    { const acc = { pairManyDots: Array(100).fill(1), pairManyPlain: Array(100).fill(0) }; judge('PT9 the dots predicting the number over the seeds', tellFaults(acc, 100), /pairManyDots 100\.0 %/); }
    PA('PA53 a bubble out of its picture', 'G1-679', 2, ($) => { const e = $('[data-ld-rulescene] [data-ld-bubble] ellipse').first(); e.attr('cy', String(Number(e.attr('ry')) * 0.5)); }, /regeln: a bubble leaves its picture/);
    PA('PA19 a v word stamped with the other sound', 'G1-703', 2, ($) => { const e = $('[data-fd-chipitem]').first(); e.attr('data-fd-chipanswer', e.attr('data-fd-chipanswer') === 'f' ? 'w' : 'f'); }, /v: .* is not/);
    PA('PA20 a match word without its picture', 'G1-684', 2, ($) => { $('[data-fd-target]').first().attr('data-fd-target', 'Hund'); }, /has no single picture|do not pair/);
    PA('PA21 a sentence to count that is also a card', 'G1-685', 3, ($) => { const c = $('[data-ld-card] [data-fd-sentence]').first().attr('data-fd-sentence'); $('[data-ld-zone="count"] [data-fd-sentence]').first().attr('data-fd-sentence', c); }, /is also a card/);
    PA('PA22 a verb card without its picture (the picture tells the nouns)', 'G1-709', 1, ($) => { $('[data-ld-class="verb"] [data-fd-pic]').first().closest('.fd-fluid').remove(); }, /a picture tells the nouns/);
    PA('PA23 a word stamped with another word than the one drawn', 'G1-683', 3, ($) => { $('[data-fd-read]').filter((i, e) => /^[A-Z]/.test($(e).attr('data-fd-read'))).first().attr('data-fd-read', 'Li-la'); }, /the word drawn is not the word stamped "Li-la"/);
    PA('PA24 a word drawn with another letter than its stamp', 'G1-688', 2, ($) => { const g = $('[data-fd-read] g[transform]').first(); const other = $('[data-fd-read] g[transform]').last(); g.html(other.html()); }, /the word drawn is not the word stamped/);
    PA('PA25 a humming s stamped hissing', 'G1-684', 2, ($) => { const e = $('[data-fd-szword]').first(); e.attr('data-fd-chipanswer', e.attr('data-fd-chipanswer') === 'summt' ? 'zischt' : 'summt'); }, /s: .* is stamped/);
    PA('PA26 a lilac rose stamped as the pink one', 'G1-686', 3, ($) => { $('[data-fd-rosecolour]').attr('data-fd-rosecolour', 'ro-sa'); }, /but its rose is/);
    PA('PA27 a read-aloud text left on the child\'s page', 'G1-687', 1, ($) => { $('[data-ld-zone]').first().append('<div data-ld-readaloud="1">Der kleine Hase</div>'); }, /a read-aloud text on the child's page/);
    PX('PA28 the teacher\'s page without the story', 'G1-700', 2, ($) => { $('[data-ld-readaloud]').text('Es ist Herbst.'); }, /is not the story/);
    PX('PA29 the picture strip with five pictures', 'G1-696', 2, ($) => { $('[data-ld-stripscene]').last().remove(); }, /not the six pictures/);
    PA('PA30 a fit item about another thing', 'G1-690', 3, ($) => { const e = $('[data-fd-fititem]').first(); const noun = plain(/ ([A-ZÄÖÜ][^ .]*).$/.exec(e.find('[data-fd-sentence]').attr('data-fd-sentence'))[1]); e.find('[data-fd-fitpic]').attr('data-fd-fitpic', e.attr('data-fd-truth') === '0' ? noun : (noun === 'Nest' ? 'Tomate' : 'Nest')); }, /fit: .* is (true|false)/);
    PA('PA31 a d-line naming a word not on the page', 'G1-693', 2, ($) => { $('[data-fd-teacher="finald"]').attr('data-fd-dwords', 'Wald|Hund|Rad|Mond|Mund|Wind'); }, /the d-line names/);
    PA('PA32 a foil with s before a consonant beside sch', 'G1-697', 1, ($) => { const c = $('[data-fd-hit="0"]').first(); c.attr('data-fd-word', 'Wurst'); }, /has s before a consonant/);
    PA('PA33 an action set with three girls', 'G1-708', 2, ($) => { const boy = $('[data-ld-action]').toArray().find((e) => /student|biking/.test($(e).attr('data-ld-action'))); $(boy).attr('data-ld-action', 'activities/dancing'); }, /two boys, two girls/);
    PA('PA34 a cue picture that repeats the rhyme picture', 'G1-692', 3, ($) => { const P = LB.POEMS.find((x) => x.title === $('[data-ld-teacher]').first().attr('data-ld-teacher')); $('[data-ld-cue]').first().attr('data-ld-cue', P.lines[0].rhyme[0]); }, /cue picture/);
    judge('PB30 a lauttreu list with Sonne (nn)', wbFaults({ levels: { ...LT.levels, '1': LT.levels['1'].concat([{ theme: 'weather', noun: 'sun', word: 'Sonne', blank: 0 }]) } }), /Sonne.*doubled letter/);
    judge('PB31 a lauttreu list with Uhr (h, r after a vowel)', wbFaults({ levels: { ...LT.levels, '3': LT.levels['3'].concat([{ theme: 'around the house', noun: 'clock', word: 'Uhr' }]) } }), /Uhr.*an h/);
    judge('PB32 a lauttreu noun in small letters', wbFaults({ levels: { ...LT.levels, '3': LT.levels['3'].map((x, i) => (i ? x : { ...x, word: x.word.toLowerCase() })) } }), /not the vocabulary's spelling/);
    judge('PB33 a level-1 gap that is not the capital', wbFaults({ levels: { ...LT.levels, '1': LT.levels['1'].map((x, i) => (i ? x : { ...x, blank: 1 })) } }), /not the capital at the start/);
    judge('PB39 a level-2 gap at the start', wbFaults({ levels: { ...LT.levels, '2': LT.levels['2'].map((x, i) => (i ? x : { ...x, blank: 0 })) } }), /not inside or at the end/);
    judge('PB34 a word of stage 6 (T)', wbFaults({ levels: { ...LT.levels, '1': LT.levels['1'].concat([{ theme: 'vegetables', noun: 'tomato', word: 'Tomate', blank: 2 }]) } }), /Tomate.*not readable at stage 5/);
    clean('PB35 the lauttreu list as it is', wbFaults(LT));
    PA('PA35 a G1-689 gap keyed with another letter', 'G1-689', 1, ($) => { $('.lit-wb-gap').first().attr('data-lcs-answer', 'x'); }, /the gap shows/);
    PA('PA36 a G1-689 bank missing a letter', 'G1-689', 3, ($) => { $('.lit-wb-bank').first().find('.lit-wb-tile').first().remove(); }, /the bank is not its letters/);
    PA('PA41 a sheep (Lamm) in the Sch column', 'G1-704', 2, ($) => { $('[data-fd-chipanswer="Sch"]').first().attr('data-fd-word', 'Schaf'); }, /Schaf can be called Lamm/);
    PB('PB37 Sessel in the humming s (two s sounds)', (fb) => { fb.STAGES[3].sumZisch.summt.push('Sessel'); }, /Sessel has 2 s sounds/);
    PA('PA42 Sessel in the sound sort', 'G1-684', 2, ($) => { $('[data-fd-szword]').first().attr('data-fd-szword', 'Sessel'); }, /s: Sessel has 2 s sounds/);
    PA('PA43 Bücher (the chip\'s book) in the ch sort', 'G1-698', 2, ($) => { $('[data-fd-hunt] [data-fd-pic]').first().attr('data-fd-pic', 'Bücher'); }, /the picture Bücher is the picture of the chip Buch/);
    judge('PI1 the eu/äu instruction without J', instrFaults(14, 2, 'Spure die Buchstaben und Buchstabengruppen nach. Kreise alle Bilder ein, in denen du eu oder äu hörst. Lies die Wörter.'), /never asks for j/);
    judge('PI2 the St/Sp instruction without Sp', instrFaults(16, 1, 'Kreise unter jedem Bild ein, wie das Wort beginnt: St.'), /never names the chip Sp/);
    clean('PI3 the eu/äu/J instruction as it is', instrFaults(14, 2, withLevelInstruction(resolveStrings('G1-702', 'de', loadType('G1-702')), 'G1-702', 2, 'de').instruction));
    PA('PA44 the match with two pictures', 'G1-691', 3, ($) => { $('[data-fd-target]').slice(2).remove(); $('[data-fd-match]').slice(2).remove(); }, /the match has 2 pictures/);
    PA('PA45 three pictures to sort', 'G1-706', 3, ($) => { $('[data-fd-hunt]').slice(3).remove(); }, /3 pictures to sort/);
    PA('PA46 the donkey drawn', 'G1-686', 1, ($) => { $('[data-fd-anlaut]').first().attr('data-fd-pic', 'Esel'); }, /the picture Esel is drawn: its striped legs read as Zebra/);
    PA('PA47 a capital I without crossbars', 'G1-689', 3, ($) => { $('.lit-wb-bank').first().append('<span class="lit-wb-tile" style="width:40px">I</span>'); }, /a capital I without crossbars/);
    PA('PA48 a small letter box', 'G1-689', 1, ($) => { const t = $('.lit-wb-word .lit-wb-tile').first(); t.attr('style', String(t.attr('style')).replace(/width:\d+px/, 'width:30px')); }, /a letter box 30 px wide/);
    PA('PA49 the poem on the child\'s Stufe-3 page', 'G1-692', 3, ($) => { $('[data-ld-zone]').first().append('<span class="ld-poem" data-ld-poem="0">Es fällt</span>'); }, /the poem stands on the child's page/);
    PX('PA50 the teacher\'s page without the poem', 'G1-692', 3, ($) => { $('[data-ld-readaloud]').text('Es fällt ganz leis der erste Schnee,'); }, /the teacher's page has not the poem/);
    judge('PB38 the donkey in the lauttreu list', wbFaults({ levels: { ...LT.levels, '3': LT.levels['3'].concat([{ theme: 'animals', noun: 'donkey', word: 'Esel' }]) } }), /Esel: its striped legs/);
    PA('PA39 a sheep (Lamm) as a foil beside L', 'G1-682', 1, ($) => { $('[data-fd-hit="0"]').first().attr('data-fd-word', 'Schaf'); }, /can be called Lamm/);
    PA('PA40 Pferd ("Ferd") as a foil beside F', 'G1-691', 1, ($) => { $('[data-fd-hit="0"]').first().attr('data-fd-word', 'Pferd'); }, /Pferd begins with a letter that can sound like f/);
    PA('PA38 one sentence left to count (G1-685 Stufe 3)', 'G1-685', 3, ($) => { $('[data-ld-zone="count"] .ld-row').slice(1).remove(); }, /the sentences to count: 1 with/);
    PA('PA37 Mama read against two pictures only (stage 1)', 'G1-681', 3, ($) => { $('[data-fd-target]').filter((i, e) => $(e).attr('data-fd-target') !== 'Mama').first().remove(); }, /stage 1: Mama is read against/);
    { const acc = { wbListOrder: Array(100).fill(1) }; judge('PT7 the cards always in list order', tellFaults(acc), /wbListOrder 100/); }
    { const acc = { pickFirst: Array(100).fill(0) }; judge('PT4 the right picture never first', tellFaults(acc), /pickFirst 0/); }
    { const acc = { pickAllSame: Array(40).fill(0).concat([1]) }; judge('PT5 one page with every pick on one side', tellFaults(acc), /pickAllSame/); }
    { const acc = { pickFirst: Array(50).fill(0).concat(Array(50).fill(1)), pickAllSame: Array(60).fill(0) }; clean('PT6 the clean side measures', tellFaults(acc)); }
    // tells: a pooled measure fed a page that always puts the right answer first must fail
    { const acc = { pickFirst: Array(100).fill(1) }; judge('PT1 the right picture always first', tellFaults(acc), /pickFirst 100/); }
    { const acc = { huntPos0: Array(100).fill(1) }; judge('PT2 the first hunt card always a hit', tellFaults(acc), /huntPos0 100/); }
    { const acc = { matchStraight: Array(100).fill(1) }; judge('PT3 every picture straight under its word', tellFaults(acc), /matchStraight 100/); }
    // the reading parser itself: a clean control and its poisons
    judge('PS1 the parser reads Ro-se at stage 4 (control must NOT fail)', stageOf('Ro-se').stage === 4 ? ['control clean'] : ['control broken'], /control clean/);
    judge('PS2 Maus is no stage-3 word', stageOf('Maus').stage > 3 ? ['Maus refused at 3'] : [], /refused/);
    judge('PS3 Eimer needs ei (stage 6), not e + i', stageOf('Eimer').stage === 6 ? ['Eimer stage 6'] : [], /stage 6/);
    judge('PS4 Stern needs st at the start (stage 16), Kiste does not', stageOf('Stern').stage === 16 && stageOf('Kis-te').stage === 10 ? ['st only at the start'] : [], /st only/);
    console.log(`poisons: ${killed}/${poisons} killed`);
  }

  // 5. render
  let swept = 0;
  if (!NO_RENDER) {
    const puppeteer = require(require.resolve('puppeteer', { paths: [WG] }));
    const { renderInstance } = require(path.join(WG, 'render', 'render-instance.js'));
    const OUTD = path.join(require('os').tmpdir(), 'verify-f-de-1');
    fs.mkdirSync(OUTD, { recursive: true });
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    try {
      for (const id of IDS) {
        const t = loadType(id);
        for (const lv of [1, 2, 3]) {
          for (let v = 1; v <= (QUICK ? 1 : 2); v++) {
            const strings = withLevelInstruction(resolveStrings(id, 'de', t), id, lv, 'de');
            const base = `${id}-L${lv}-v${v}`;
            let r; try { r = await renderInstance({ type: t, theme: null, difficulty: lv, locale: 'de', strings, variant: v, page, outDir: OUTD, baseName: base }); } catch (e) { ok(false, `${base}: ${e.message}`); continue; }
            const bad = [].concat(r.qa.lints || [], r.qa.verify || []);
            ok(!bad.length, `${base}: ${bad.slice(0, 3).join(' | ')}`);
            for (const x of ['.pdf', '.png', '.html']) try { fs.unlinkSync(path.join(OUTD, base + x)); } catch (e) {}
          }
          // the layout sweep: every distinct page of seeds 1..SWEEP in the rendered page, judged by the type's verify
          const seen = new Set(); const faults = [];
          for (let s = 1; s <= SWEEP; s++) {
            // (live fix round 8: a seed the source refuses is already on the record from the build sweep — skipped here, not a crash)
            let b; try { b = buildPage(t, lv, s); } catch (e) { continue; }
            const h = crypto.createHash('sha1').update(b.html).digest('hex'); if (seen.has(h)) continue; seen.add(h);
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
        const t = loadType('G1-681');
        const strings = withLevelInstruction(resolveStrings('G1-681', 'de', t), 'G1-681', 2, 'de');
        // (live fix round 8: the first copy that builds — G1-681 L2 copy 1 now refuses its «Mantel», a must in the hunt; any clean
        // page serves as the poisons' control)
        let rpOk = false;
        for (let v = 1; v <= 20 && !rpOk; v++) { try { await renderInstance({ type: t, theme: null, difficulty: 2, locale: 'de', strings, variant: v, page, outDir: OUTD, baseName: 'poison' }); rpOk = true; } catch (e) { if (!/refuse/i.test(e.message)) throw e; } }
        ok(rpOk, 'render poisons: no G1-681 L2 copy of 20 builds');
        const base = await page.evaluate(() => document.querySelector('main.ws-body').innerHTML);
        const RP = async (name, fn, re) => { await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base); await page.evaluate(fn); const v = await t.verify(page); judge(name, v, re); };
        { await page.evaluate((h) => { document.querySelector('main.ws-body').innerHTML = h; }, base); clean('PR0 the clean page', await t.verify(page)); }
        await RP('PR1 a hunt picture shrunk to 30 px', () => { const im = document.querySelector('[data-fd-hunt] img'); im.style.width = '30px'; im.style.height = '30px'; im.style.maxWidth = '30px'; }, /a hunt picture 30 px/);
        await RP('PR2 a box pushed off the page', () => { const c = document.querySelector('[data-fd-hunt]'); c.style.position = 'relative'; c.style.left = '400px'; }, /runs off the page|collide/);
        await RP('PR3 a word with an arc missing', () => { const a = document.querySelector('[data-fd-read] [data-fd-arc]'); a.remove(); }, /arcs for/);
        await RP('PR4 an empty band', () => { const z = document.querySelector('[data-fd-zone="hunt"]'); z.style.marginTop = '200px'; z.style.flex = '0 0 auto'; z.style.minHeight = '0'; }, /empty band|stack|below the body|under the footer/);
        await RP('PR5 the same picture twice', () => { const a = document.querySelectorAll('[data-fd-pic]'); a[1].setAttribute('data-fd-pic', a[0].getAttribute('data-fd-pic')); }, /a picture twice/);
        const t2 = loadType('G1-687');
        const s2 = withLevelInstruction(resolveStrings('G1-687', 'de', t2), 'G1-687', 1, 'de');
        await renderInstance({ type: t2, theme: null, difficulty: 1, locale: 'de', strings: s2, variant: 1, page, outDir: OUTD, baseName: 'poison2' });
        clean('PR6 the clean story page', await t2.verify(page));
        await page.evaluate(() => { document.querySelector('[data-lcs-extra-page] [data-ld-readaloud]').style.fontSize = '11px'; });
        judge('PR7 the read-aloud text set below 11 pt', await t2.verify(page), /11 pt/);
        const t3 = loadType('G1-679');
        const s3 = withLevelInstruction(resolveStrings('G1-679', 'de', t3), 'G1-679', 1, 'de');
        await renderInstance({ type: t3, theme: null, difficulty: 1, locale: 'de', strings: s3, variant: 2, page, outDir: OUTD, baseName: 'poison3' });
        clean('PR8 the clean rules page', await t3.verify(page));
        await page.evaluate(() => { const b = document.querySelector('[data-ld-judge] [data-ld-bubble]'); b.setAttribute('transform', 'translate(160 0)'); });
        judge('PR9 a speech bubble pushed out of its picture', await t3.verify(page), /bubble leaves the card of its picture/);
      }
    } finally { await browser.close(); }
    console.log(`\nrender + layout sweep: ${swept} distinct pages (seeds 1..${SWEEP})`);
  }
  console.log(`\n${fails.length ? 'FAIL' : 'PASS'} — ${pass} assertions passed, ${fails.length} failed (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const x of fails.slice(0, Number(process.env.GATE_SHOW || 60))) console.log('  ✗ ' + x);
  process.exit(fails.length ? 1 : 0);
})();

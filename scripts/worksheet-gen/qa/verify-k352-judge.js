#!/usr/bin/env node
/**
 * K-352 Rhyme or Not?: a RHYMING card never shows a picture a child names with another word (2026-11-30, live fix round 2).
 *
 * A German teacher found Lamm–Schwamm on the published level-2 page: most children call the lamb «Schaf», so the tick and
 * the cross are both right. Every locale was checked: the pictures of the rhyme bank that a child names otherwise are listed
 * per locale in data/b3/rhyme-judge-retired.json (`at`, `why`), read by the judge face of G1-309 through K-352's
 * `judgeRetired`: a rhyming pair that holds one is drawn again from its class (or another class), so a page that never held
 * one keeps its draw. The other faces and types of the rhyme bank (G1-309, G1-343..346, K-537..539) never read the list.
 *
 *   J1 every entry names a picture of that locale's rhyme classes (the bank + the Level Set additions) and says when and why;
 *   J2 the gate's own list is retired: the lamb (de, it), and the pictures the native review REVIEW-1 rejected;
 *   J3 every picture of the classes that lib/picture-name-refusals.js lists (a child names it with another word) is retired,
 *      and every picture of lib/picture-refusals.js is retired or kept below with the reason it still reads as its word;
 *   R1 no page (11 locales × levels 1-3 × copies × seeds × print / key / screen) has a rhyming card — read from the PICTURES:
 *      two pictures of one rhyme class — that holds a retired picture;
 *   R2 every page has its level's cards and rhyming cards, and every card stamped rhyming is two pictures of one class;
 *   R3 a page whose rhyming cards held no retired picture is byte-identical to the page built without the list.
 * POISONS (each must FAIL on its own rule; the real data must PASS):
 *   P1 the de lamb un-retired → J2 + R1 · P2 the planner without its guard → R1 · P3 a planner drawing every pair from the
 *   live pictures → R3 · P4 an entry without why → J1 · P5 an entry naming no picture of the bank → J1 · P6 de Taube (a dove
 *   a child calls Vogel) un-retired → J3 · P7 a card stamped rhyming whose pictures are of two classes → R2 ·
 *   P8 de Quadrat (Viereck, REVIEW-2) un-retired → J2 · P9 it giglio (fiore, REVIEW-2) un-retired → J2 + R1
 * REVIEW-3 (2026-11-30): J3 runs over EVERY picture a page can draw (members and level-3 near-miss foils); R1 also on the
 *   NON-rhyming cards; R4 in es / it / pt no non-rhyming card is two ASSONANT words (same stressed and final vowel, read
 *   from the class rimes; J4: every foil outside a class has a rime in the gate's table). P10 the planner without the
 *   assonance rule → R4 · P11 the planner letting a retired picture onto a non-rhyming card → R1.
 * MUST-PASS: PASS1 retiring one more picture (with at + why) of a class with three or more pictures passes every rule.
 *
 *   node scripts/worksheet-gen/qa/verify-k352-judge.js [--seeds=12]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const Module = require('module');
const WG = path.resolve(__dirname, '..');
const { makeRng } = require(path.join(WG, 'lib', 'rng.js'));
const { bank } = require(path.join(WG, 'lib', 'b3-common.js'));
const { refusedPicture } = require(path.join(WG, 'lib', 'picture-refusals.js'));
const { nameRefused } = require(path.join(WG, 'lib', 'picture-name-refusals.js'));
const LS = JSON.parse(fs.readFileSync(path.join(WG, 'data', 'b3', 'rhyming-words-levelset.json'), 'utf8'));
const DATA = path.join(WG, 'data', 'b3', 'rhyme-judge-retired.json');
const BASE = path.join(WG, 'types', 'g1', 'G1-309-rhyming-words.js');
const TYPE = path.join(WG, 'types', 'k', 'K-352-rhyming-words-rhyme-or-not.js');
const LOCS = ['en', 'de', 'es', 'fr', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi'];
const SEEDS = Number((process.argv.find((a) => a.startsWith('--seeds=')) || '--seeds=12').slice(8));
// the gate's own list: the lamb a child calls a sheep, and the pictures the native review REVIEW-1 rejected (round 1)
const MUST = { de: ['easter/lamb', 'kitchen tools/sponge', 'birds 2/rooster'], it: ['farm animals/lamb'], nl: ['clothing/vest'], pt: ['vegetables/cabbage'],
  sv: ['farm animals/goose', 'summer/sand', 'post office/package'], da: ['farm animals/goose'], no: ['farm animals/goose', 'beach/cloud'], fi: ['post office/package'], fr: ['around the house/pan'] };
// … and REVIEW-2 (2026-11-30)
const MUST2 = { de: ['shapes/square', 'At the Supermarket/lettuce', 'shapes/oval'], no: ['vegetables/lettuce', 'post office/package'], it: ['flowers/lily', 'shapes/oval', 'animals/pig'],
  es: ['animals/wolf', 'vegetables/cabbage'], sv: ['shapes/oval'], fi: ['kitchen tools/colander', 'music/accordion'], fr: ['winter/snowman', 'christmas/ornament'], pt: ['furniture/shelf'] };
for (const [L, ks] of Object.entries(MUST2)) MUST[L] = [...(MUST[L] || []), ...ks];
// … REVIEW-4 and REVIEW-5 (the full read of the drawable sets, 2026-11-30)
const MUST5 = { en: ['animals/dog', 'clothing/cap', 'furniture/shelf', 'vehicles/crane'], fi: ['animals/pig', 'weather/cloud'], no: ['shapes/oval', 'around the house/mop'],
  sv: ['around the house/mop', 'clothing/coat'], it: ['birds 2/goose', 'animals/dog', 'toys/baby', 'body parts/finger'], fr: ['around the house/hose', 'pets/fish', 'farm animals/duck', 'weather/cloud', 'camping/log', 'spring/nest'],
  es: ['farm animals/duck', 'farm animals/sheep', 'accessories/bracelet', 'around the house/rake'], pt: ['farm animals/duck', 'post office/package', 'accessories/bracelet'],
  nl: ['vehicles/boat', 'furniture/shelf'], da: ['toys/girl', 'post office/package'], de: ['accessories/cap', 'post office/package'] };
for (const [L, ks] of Object.entries(MUST5)) MUST[L] = [...(MUST[L] || []), ...ks];
// REVIEW-4-SIBLINGS, ruled (2026-11-30): the honey jar («frasco») breaks miel
const MUST6 = { es: ['breakfast/honey'] };
for (const [L, ks] of Object.entries(MUST6)) MUST[L] = [...(MUST[L] || []), ...ks];
// baby-animal drawings that invite a diminutive: never on a RHYMING card (the gate's own list of words, REVIEW-5)
const BABY = { es: ['gato', 'conejo'], pt: ['gato', 'rato', 'cachorro', 'ovelha'], it: ['gatto'], fr: ['chat'], de: ['Hund', 'Schwein'], nl: ['hond', 'schaap'] };
// a foil dropped from one class only (REVIEW-5): de Planet never the foil of -ete
const NO_FOIL = { de: { 'space/planet': ['ete'] } };
// the kinds of entry: a full retirement keeps a picture off every card; `rhymingOnly` off rhyming cards; `noFoilOf` off those classes' foils
const offRhyming = (e) => !!e && !e.noFoilOf;
const offEvery = (e) => !!e && !e.rhymingOnly && !e.noFoilOf;
// pictures of lib/picture-refusals.js (refused for OTHER pages: a pair, a bunch, a postage stamp labelled as a rubber stamp)
// that a child of the locale names with the bank's own word, so the rhyme holds
// (read on a contact sheet 2026-11-30)
const KEEP = {
  en: { 'post office/stamp': 'a postage stamp is a stamp in English',
    'breakfast/juice': 'a glass of orange juice: juice, or orange juice, which still ends in juice' },
  de: { 'clothing/pants': 'die Hose (refused as a pair; the German word is singular)', 'body parts/skeleton': 'das Skelett' },
  es: { 'weather/sun': 'the smiling sun is el sol', 'clothing/pajamas': 'el pijama' },
  fr: { 'clothing/pajamas': 'le pyjama', 'clothing/boots': 'des bottes: the plural is said as the singular, botte still rhymes' },
  sv: { 'weather/sun': 'solen' }, da: { 'weather/sun': 'solen', 'body parts/skeleton': 'et skelet' }, no: { 'weather/sun': 'sola', 'activities/skiing': 'ski (one word for one and many)' },
  pt: { 'clothing/pajamas': 'o pijama', 'classroom/scissors': 'a tesoura', 'tools/pliers': 'o alicate', 'weather/sun': 'o sol', 'toys/domino': 'o dominó' },
  nl: { 'clothing/pants': 'de broek', 'tools/pliers': 'de tang', 'classroom/scissors': 'de schaar' },
};

function merged(L) {
  // (REVIEW-4: the Level Set's nearMissFor foils too — G1-309's mergedBank() appends them; missing them hid foglia, panca, torcia)
  const b = bank('rhyming-words', L), x = LS[L] || {}, add = x.addMembers || {}, nmf = x.nearMissFor || {};
  return [...b.classes.map((c) => (add[c.id] || nmf[c.id] ? { ...c, members: [...c.members, ...(add[c.id] || [])], nearMiss: [...(c.nearMiss || []), ...(nmf[c.id] || [])] } : c)), ...(x.classes || [])];
}
const CLASSES = Object.fromEntries(LOCS.map((L) => [L, merged(L)]));
const keyOf = (m) => m.pic.theme + '/' + m.pic.noun;
// the exact twins of a library picture: every other theme/noun whose cache/themes-512 file has the same bytes
let _twins = null;
function twinsOf(k) {
  if (!_twins) {
    const crypto = require('crypto'), root = path.join(__dirname, '..', 'cache', 'themes-512'), byHash = new Map(), hashOf = new Map();
    for (const th of fs.readdirSync(root)) { const dir = path.join(root, th); if (!fs.statSync(dir).isDirectory()) continue; for (const f of fs.readdirSync(dir)) { if (!f.endsWith('@3x.webp')) continue; const key = th + '/' + f.slice(0, -8); const h = crypto.createHash('sha1').update(fs.readFileSync(path.join(dir, f))).digest('hex'); hashOf.set(key, h); (byHash.get(h) || byHash.set(h, []).get(h)).push(key); } }
    _twins = { byHash, hashOf };
  }
  const h = _twins.hashOf.get(k);
  return h ? _twins.byHash.get(h).filter((x) => x !== k) : [];
}
// the classes a picture (theme/noun, read off its src) belongs to
const classesOf = (L, k) => CLASSES[L].filter((c) => c.members.some((m) => keyOf(m) === k)).map((c) => c.id);

const REAL = { data: fs.readFileSync(DATA, 'utf8'), base: fs.readFileSync(BASE, 'utf8'), type: fs.readFileSync(TYPE, 'utf8') };
function load(src) {
  for (const k of [DATA, BASE, TYPE]) delete require.cache[k];
  const put = (file, text) => { const m = new Module(file, module); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file)); m._compile(text, file); m.loaded = true; require.cache[file] = m; };
  const dm = new Module(DATA, module); dm.filename = DATA; dm.exports = JSON.parse(src.data); dm.loaded = true; require.cache[DATA] = dm;
  put(BASE, src.base);
  put(TYPE, src.type);
  return require.cache[TYPE].exports;
}

function checkData(jr) {
  const f = [];
  for (const [L, list] of Object.entries(jr)) {
    if (L === '_note') continue;
    const pics = new Set(CLASSES[L].flatMap((c) => [...c.members, ...(c.nearMiss || [])].filter((m) => m.pic).map(keyOf)));
    for (const [k, e] of Object.entries(list)) {
      if (!pics.has(k)) f.push(`J1 ${L} ${k}: no picture of the ${L} rhyme classes`);
      if (!(e && e.at && e.why)) f.push(`J1 ${L} ${k}: retired without at + why`);
      for (const cid of (e && e.noFoilOf) || []) if (!CLASSES[L].some((c) => c.id === cid && (c.nearMiss || []).some((m) => m.pic && keyOf(m) === k))) f.push(`J1 ${L} ${k}: noFoilOf ${cid}, but it is no foil of that class`);
    }
  }
  for (const [L, ks] of Object.entries(MUST)) for (const k of ks) if (!offEvery((jr[L] || {})[k])) f.push(`J2 ${L} ${k} is not retired`);
  // J5: every baby animal is retired outright or kept off rhyming cards; J6: the dropped foils are dropped
  for (const [L, ws] of Object.entries(BABY)) for (const w of ws) { const ks = CLASSES[L].flatMap((c) => c.members.filter((m) => m.word === w && m.pic).map(keyOf)); if (!ks.length) f.push(`J5 ${L} ${w}: no picture`); for (const k of ks) if (!offRhyming((jr[L] || {})[k])) f.push(`J5 ${L} ${w} [${k}]: a baby animal not kept off rhyming cards`); }
  for (const [L, by] of Object.entries(NO_FOIL)) for (const [k, cids] of Object.entries(by)) { const e = (jr[L] || {})[k]; if (!e || !(offEvery(e) || cids.every((c) => (e.noFoilOf || []).includes(c)))) f.push(`J6 ${L} ${k} is still a foil of ${cids}`); }
  // J7 (REVIEW-5): an exact twin of a retired picture (the same file filed under another theme in cache/themes-512) that a
  // page can draw carries the same retirement — else the planner draws the very drawing it retired (fr chat: animals/cat
  // beside the retired pets/cat)
  for (const L of LOCS) {
    const bank = new Set(CLASSES[L].flatMap((c) => [...c.members, ...(c.nearMiss || [])]).filter((m) => m.pic).map(keyOf));
    for (const [k, e] of Object.entries(jr[L] || {})) {
      if (!e || e.noFoilOf) continue;
      for (const t of twinsOf(k)) if (bank.has(t)) { const te = (jr[L] || {})[t]; if (!te || (offEvery(e) && !offEvery(te)) || !offRhyming(te)) f.push(`J7 ${L} ${t}: the same drawing as the retired ${k}, but not retired the same way`); }
    }
  }
  // J3 runs over EVERY picture a page can draw (every class member and every near-miss foil, minus the retired ones —
  // REVIEW-3: a retirement must never push another known-bad picture onto a page)
  checkData.drawable = 0;
  for (const L of LOCS) {
    const seen = new Set();
    for (const c of CLASSES[L]) for (const m of [...c.members, ...(c.nearMiss || [])]) {
      if (!m.pic) continue;
      const k = keyOf(m);
      if (offEvery((jr[L] || {})[k]) || seen.has(k)) continue;
      seen.add(k); checkData.drawable++;
      if (nameRefused(m.pic.theme, m.pic.noun)) f.push(`J3 ${L} ${m.word} [${k}]: a drawing a child names with another word, not retired`);
      else if (refusedPicture(m.pic.theme, m.pic.noun) && !(KEEP[L] || {})[k]) f.push(`J3 ${L} ${m.word} [${k}]: on the picture refusals, neither retired nor kept with a reason`);
    }
    // J4 (es / it / pt): every near-miss foil outside every class has a rime in the gate's table, and the table's vowels
    // agree with the gate's own SOUND reading of the spelling (a word the reading cannot stress — a proparoxytone — is listed)
    if (ASSONANCE[L]) for (const c of CLASSES[L]) for (const fo of c.nearMiss || []) {
      if (CLASSES[L].some((x) => x.members.some((m) => m.vocabKey === fo.vocabKey))) continue;
      const w = String(fo.word).toLocaleLowerCase(L), r = FOIL_RIME[L][w];
      if (!r) { f.push(`J4 ${L} the near-miss foil ${fo.word} has no rime: assonance unknown`); continue; }
      if (!(PROPAROXYTONE[L] || []).includes(w) && vowelSkeleton(r) !== skeletonOfVowels(soundVowels(w, L))) f.push(`J4 ${L} the near-miss foil ${fo.word}: the table says ${vowelSkeleton(r)}, the spelling says ${skeletonOfVowels(soundVowels(w, L))}`);
    }
  }
  return f;
}
// es / it / pt count ASSONANCE (the same stressed and final vowel SOUND) as rhyme, and a pair whose rimes differ only in
// the last vowel (anillo / ardilla) as a near rhyme: the gate's own reading (REVIEW-3/4)
const ASSONANCE = { es: true, it: true, pt: true };
const FOIL_RIME = {
  es: { vela: 'ela', pez: 'es', boca: 'oka', loro: 'oɾo' },
  it: { bambola: 'ambola', carota: 'ɔta', lettera: 'ɛttera', forbici: 'ɔrbitʃi', sacco: 'akko', gamba: 'amba', pizza: 'ittsa', capra: 'apra', torcia: 'ɔrtʃa',
    luna: 'una', zaino: 'ajno', foglia: 'ɔʎʎa', orso: 'orso', cavolo: 'avolo', panca: 'aŋka', fiume: 'ume', occhio: 'ɔkkjo', tazza: 'attsa', scala: 'ala',
    ananas: 'ananas', latte: 'atte' },
  pt: { banana: 'ɐ̃nɐ', colar: 'aɾ', luva: 'uvɐ', cebola: 'olɐ', pena: 'enɐ' },
};
// words the spelling cannot stress (stress on the third-last syllable): their table rime stands
const PROPAROXYTONE = { it: ['bambola', 'cavolo', 'forbici'] };
const NORM_V = { 'ɛ': 'e', 'ɔ': 'o', 'ɐ': 'a', 'ə': 'e' };
const rimeVowels = (rime) => (rime == null ? null : [...String(rime).normalize('NFD')].filter((ch) => ch !== '̃').map((ch) => NORM_V[ch] || ch).filter((ch) => 'aeiou'.includes(ch)).join('') || null);
const skeletonOfVowels = (v) => (v ? v[0] + v[v.length - 1] : null);
const vowelSkeleton = (rime) => skeletonOfVowels(rimeVowels(rime));
// the vowels said from the stressed one on, read from the spelling (written independently of the planner's reader)
function soundVowels(word, L) {
  let w = String(word).toLocaleLowerCase(L);
  if (L === 'it') w = w.replace(/sci(?=[aeiou])/g, 'sc').replace(/gli(?=[aeiou])/g, 'gl').replace(/ci(?=[aeiou])/g, 'c').replace(/gi(?=[aeiou])/g, 'g');
  if (L === 'es' || L === 'pt') w = w.replace(/gu(?=[eiéíêî])/g, 'g').replace(/qu(?=[eiéíêî])/g, 'q');
  const letters = [...w.normalize('NFC')];
  const plain = (ch) => ch.normalize('NFD').charAt(0);
  const marks = (ch) => ch.normalize('NFD').slice(1);
  const nuclei = [];
  let i = 0;
  while (i < letters.length) {
    if (!'aeiou'.includes(plain(letters[i]))) { i++; continue; }
    const g = [];
    while (i < letters.length && 'aeiou'.includes(plain(letters[i]))) g.push(letters[i++]);
    const full = g.filter((ch) => 'aeo'.includes(plain(ch)) || marks(ch));
    for (const ch of (full.length ? full : [g[g.length - 1]])) nuclei.push({ v: plain(ch), stress: /[̀́̂]/.test(marks(ch)), nasal: /̃/.test(marks(ch)) });
  }
  if (!nuclei.length) return null;
  let s = nuclei.findIndex((n) => n.stress);
  if (s < 0 && L === 'pt') s = nuclei.findIndex((n) => n.nasal);
  if (s < 0) {
    const penult = L === 'it' || (L === 'es' && /[aeiouns]$/.test(w)) || (L === 'pt' && /([aeo]|as|es|os|am|em|ens)$/.test(w));
    s = penult && nuclei.length > 1 ? nuclei.length - 2 : nuclei.length - 1;
  }
  const v = nuclei.slice(s).map((n) => n.v);
  if (L === 'pt' && v.length > 1) v[v.length - 1] = { o: 'u', e: 'i' }[v[v.length - 1]] || v[v.length - 1];
  return v.join('');
}
// a word's sound: its classes' rimes, else (a foil outside every class) the gate's table, else the reading of its spelling
const wordsOf = (L, k) => [...CLASSES[L].flatMap((c) => c.members.filter((m) => keyOf(m) === k)), ...CLASSES[L].flatMap((c) => (c.nearMiss || []).filter((m) => m.pic && keyOf(m) === k))];
const soundsOf = (L, k) => {
  const cs = CLASSES[L].filter((c) => c.members.some((m) => keyOf(m) === k)).map((c) => ({ rime: c.sound, vowels: rimeVowels(c.sound) }));
  if (cs.length) return cs;
  const w = wordsOf(L, k)[0];
  if (!w) return [{ rime: null, vowels: null }];
  const r = (FOIL_RIME[L] || {})[String(w.word).toLocaleLowerCase(L)];
  return r ? [{ rime: r, vowels: rimeVowels(r) }] : [{ rime: null, vowels: soundVowels(w.word, L) }];
};
const lastVowelBlank = (r) => { if (r == null) return null; const s = [...String(r).normalize('NFD')].filter((ch) => ch !== '̃').map((ch) => NORM_V[ch] || ch); const at = s.map((ch, i) => ('aeiou'.includes(ch) ? i : -1)).filter((i) => i >= 0); if (at.length < 2) return null; s[at[at.length - 1]] = '*'; return s.join(''); };
// two sounds too near for a NON-rhyming card in es / it / pt: assonant (same stressed + final vowel), only the last vowel
// apart, or a vowel the gate cannot read
const tooNearSounds = (A, B) => {
  const a = skeletonOfVowels(A.vowels), b = skeletonOfVowels(B.vowels);
  if (!a || !b || a === b) return true;
  const la = lastVowelBlank(A.rime), lb = lastVowelBlank(B.rime);
  return !!(la && lb && la === lb);
};
const nearPair = (L, k1, k2) => soundsOf(L, k1).some((A) => soundsOf(L, k2).some((B) => tooNearSounds(A, B)));
// the picture of a word in a locale's classes (for the named poisons)
const picOfWord = (L, word) => { for (const c of CLASSES[L]) for (const m of [...c.members, ...(c.nearMiss || [])]) if (m.pic && m.word === word) return keyOf(m); return null; };
const babyPics = (L) => (BABY[L] || []).flatMap((w) => CLASSES[L].flatMap((c) => c.members.filter((m) => m.word === w && m.pic).map(keyOf)));

const cardsOf = (html) => [...html.matchAll(/<section class="ws-card" data-lcs-card="(\d+)">([\s\S]*?)<\/section>/g)].map((m) => ({
  n: +m[1], rhymeStamp: /data-lcs-rhyme="1"/.test(m[2]),
  pics: [...m[2].matchAll(/<img[^>]*src="[^"]*themes-512\/([^"]+)@3x\.webp"/g)].map((x) => decodeURIComponent(x[1])),
}));

async function checkPages(src, seeds, quick) {
  const f = [];
  let pages = 0;
  const jr = JSON.parse(src.data);
  const now = load(src);
  // (round 4: the list is a lazy getter — stripped the same way)
  const old = load({ ...src, base: REAL.base, type: REAL.type.replace(/\n  judgeRetired: require\([^)]*\),/, '').replace(/\n  get judgeRetired\(\) \{[^\n]*\},/, '') });
  // (round 4: the type also retires every lib/picture-rules-r4.js askPics drawing — a page that held one may move)
  const R4 = require('../lib/picture-rules-r4.js');
  const jrAll = (L) => ({ ...R4.askPics(L), ...(jr[L] || {}) });
  const locs = quick ? ['de', 'it', 'es', 'pt', 'nl', 'sv', 'no'] : LOCS;
  // the unit pages (a class that must be on the page as a rhyming pair): every class whose pictures hold a retired one and
  // still has two live pictures, seeds 1-3 at level 2
  // (live fix round 7: «retired» as the page reads it — the data file AND lib/picture-rules-r4.js askPics, as K-352's
  // judgeRetired; with the data file alone es ls-al / ls-aya and da akke counted two live pictures the page does not have, and
  // the page rightly refused them)
  // (an entry with noFoilOf only keeps a foil off some classes: not retired from a rhyming pair — as the page's own `jr`)
  const units = (L) => { const J = jrAll(L); const off = (m) => { const e = J[keyOf(m)]; return !!e && !e.noFoilOf; }; return CLASSES[L].filter((c) => c.members.some((m) => !!J[keyOf(m)]) && c.members.filter((m) => !off(m)).length >= 2).map((c) => c.id); };
  const runs = [];
  for (const L of locs) for (const lv of [1, 2, 3]) for (let s = 1; s <= seeds; s++) runs.push([L, lv, s, null]);
  for (const L of locs) for (const u of units(L)) for (let s = 1; s <= 3; s++) runs.push([L, 2, s, u]);
  for (const [L, lv, s, unit] of runs) for (const mode of ['print', 'key', 'screen']) {
    const variant = unit ? 2 : 1 + (s % 4);
    const ctx = () => ({ rng: makeRng('k352|' + L + '|' + lv + '|' + s + '|' + (unit || '')), variant, ...(mode === 'key' ? { answerKey: true } : mode === 'screen' ? { screen: true } : {}) });
    let r;
    try { r = await now.build({ theme: null, difficulty: lv, locale: L, unit }, ctx()); } catch (e) { f.push(`R2 ${L} L${lv} #${s}: no page (${e.message.slice(0, 120)})`); continue; }
    pages++;
    const d = now.difficulty[lv];
    const cards = cardsOf(r.bodyHtml);
    let rhyming = 0, held = false;
    for (const c of cards) {
      if (c.pics.length !== 2) { f.push(`R2 ${L} L${lv} #${s}: card ${c.n} has ${c.pics.length} pictures`); continue; }
      const ca = classesOf(L, c.pics[0]), cb = classesOf(L, c.pics[1]);
      const rhymes = ca.some((x) => cb.includes(x));
      if (c.rhymeStamp) { rhyming++; if (!rhymes) f.push(`R2 ${L} L${lv} #${s}: card ${c.n} stamped rhyming, ${c.pics.join(' / ')} are of two classes`); }
      if (rhymes) for (const p of c.pics) if (offRhyming((jr[L] || {})[p]) || (MUST[L] || []).includes(p) || babyPics(L).includes(p)) f.push(`R1 ${L} L${lv} #${s} ${mode}: the retired ${p} in the rhyming card ${c.pics.join(' / ')}`);
      // REVIEW-3: never on a non-rhyming card either
      if (!rhymes) for (const p of c.pics) if (offEvery((jr[L] || {})[p]) || (MUST[L] || []).includes(p)) f.push(`R1 ${L} L${lv} #${s} ${mode}: the retired ${p} in the non-rhyming card ${c.pics.join(' / ')}`);
      // R6: a foil never beside a class it is dropped from (de Planet beside -ete)
      if (!rhymes) for (const [k, cids] of Object.entries(NO_FOIL[L] || {})) { const o = c.pics.find((p) => p !== k); if (c.pics.includes(k) && o && cids.some((cid) => classesOf(L, o).includes(cid))) f.push(`R6 ${L} L${lv} #${s} ${mode}: ${k} as the foil of ${cids} (${c.pics.join(' / ')})`); }
      // R4 (es / it / pt): a non-rhyming card is never two ASSONANT words (or a word whose vowels the gate cannot read)
      if (!rhymes && ASSONANCE[L]) {
        if (nearPair(L, c.pics[0], c.pics[1])) f.push(`R4 ${L} L${lv} #${s} ${mode}: the non-rhyming card ${c.pics.join(' / ')} is assonant or only the last vowel apart (${soundsOf(L, c.pics[0]).map((x) => x.rime || x.vowels).join(',')} / ${soundsOf(L, c.pics[1]).map((x) => x.rime || x.vowels).join(',')})`);
      }
    }
    if (mode === 'print') {
      if (cards.length !== d.cards) f.push(`R2 ${L} L${lv} #${s}: ${cards.length} cards, the level asks for ${d.cards}`);
      if (rhyming !== d.yes) f.push(`R2 ${L} L${lv} #${s}: ${rhyming} rhyming cards, the level asks for ${d.yes}`);
    }
    // R3: the page as it was (no list) — did its rhyming cards hold a retired picture? if not, nothing may move
    let o; try { o = await old.build({ theme: null, difficulty: lv, locale: L, unit }, ctx()); } catch (e) { o = null; }
    if (o) {
      // (REVIEW-3: a retired picture on ANY card, or in es / it / pt an assonant non-rhyming card, lets the page move)
      held = cardsOf(o.bodyHtml).some((c) => {
        if (c.pics.length !== 2) return false;
        if (c.pics.some((p) => offEvery(jrAll(L)[p]))) return true;
        const rh = classesOf(L, c.pics[0]).some((x) => classesOf(L, c.pics[1]).includes(x));
        if (rh && c.pics.some((p) => offRhyming(jrAll(L)[p]))) return true;
        if (!rh && Object.entries(NO_FOIL[L] || {}).some(([k, cids]) => c.pics.includes(k) && cids.some((cid) => classesOf(L, c.pics.find((p) => p !== k) || '').includes(cid)))) return true;
        if (rh || !ASSONANCE[L]) return false;
        return nearPair(L, c.pics[0], c.pics[1]);
      });
      if (!held && o.bodyHtml !== r.bodyHtml) f.push(`R3 ${L} L${lv} #${s} ${mode}: no retired picture in a rhyming card, but the page changed`);
    }
  }
  load(REAL);
  return { f, pages };
}

(async () => {
  let fails = 0, killed = 0, poisons = 0;
  const run = async (src, seeds, quick) => { const fd = checkData(JSON.parse(src.data)); const { f, pages } = await checkPages(src, seeds, quick); return { f: fd.concat(f), pages }; };
  const real = await run(REAL, SEEDS, false);
  console.log(`K-352: ${real.pages} pages (11 locales × 3 levels × ${SEEDS} seeds, copies 1-4 × print/key/screen), ${checkData.drawable} drawable pictures checked against the refusal lists, ${real.f.length} faults`);
  for (const x of real.f.slice(0, 25)) console.log('  FAIL ' + x);
  fails += real.f.length;
  const data = (fn) => { const d = JSON.parse(REAL.data); fn(d); return JSON.stringify(d); };
  const GUARD = 'if (jr(a) || jr(b)) {';
  const P = [
    ['P1 the de lamb un-retired', { ...REAL, data: data((d) => { delete d.de['easter/lamb']; }) }, /J2 de easter\/lamb|R1 de .*easter\/lamb/],
    ['P2 the planner without its guard', { ...REAL, base: REAL.base.replace(GUARD, 'if (false) {') }, /^R1 /],
    ['P3 a planner drawing every pair from the live pictures', { ...REAL, base: REAL.base.replace(GUARD, 'if (true) {') }, /^R3 /],
    ['P4 an entry without why', { ...REAL, data: data((d) => { delete d.de['easter/lamb'].why; }) }, /J1 de easter\/lamb: retired without at \+ why/],
    ['P5 an entry naming no picture', { ...REAL, data: data((d) => { d.de['farm animals/unicorn'] = { at: 'x', why: 'x' }; }) }, /J1 de farm animals\/unicorn: no picture/],
    ['P6 de Taube un-retired', { ...REAL, data: data((d) => { delete d.de['birds 2/dove']; }) }, /J3 de Taube/],
    ['P8 de Quadrat un-retired (REVIEW-2)', { ...REAL, data: data((d) => { delete d.de['shapes/square']; }) }, /J2 de shapes\/square is not retired/],
    ['P9 it giglio un-retired (REVIEW-2)', { ...REAL, data: data((d) => { delete d.it['flowers/lily']; }) }, /J2 it flowers\/lily is not retired|R1 it .*flowers\/lily/],
    // REVIEW-3: a planner that lets assonant words onto a non-rhyming card (es it pt) → R4; one that lets a retired
    // picture onto a non-rhyming card → R1
    ['P10 the planner without the assonance rule', { ...REAL, base: REAL.base.replace('const tooNear = (A, B) => {', 'const tooNear = (A, B) => { return false;') }, /^R4 (es|it|pt) /],
    ['P11 the planner letting a retired picture onto a non-rhyming card', { ...REAL, base: REAL.base.replace('const jrAny = (m) => { const e = jrEntry(m);', 'const jrAny = (m) => { return false; const e = jrEntry(m);') }, /^R1 .*non-rhyming card/],
    ['P13 the fr twin of the retired cat dropped (REVIEW-5)', { ...REAL, data: data((d) => { delete d.fr['animals/cat']; }) }, /^J7 fr animals\/cat: /],
    ['P14 es honey un-retired (REVIEW-4-SIBLINGS)', { ...REAL, data: data((d) => { delete d.es['breakfast/honey']; }) }, /^J2 es breakfast\/honey is not retired/],
    ['P7 a card stamped rhyming over two classes', { ...REAL, base: REAL.base.replace("rhyme: true, cls: id });", "rhyme: true, cls: id }); if (pairs.length === 1) pairs[0].b = entry(byId.get(pairIds[1]).members[0], pairIds[1]);") }, /R2 .*stamped rhyming/],
  ];
  for (const [name, src, re] of P) {
    poisons++;
    // a poison whose edit no longer matches the source would test nothing: refuse it
    if (['data', 'base', 'type'].every((k) => src[k] === REAL[k])) { poisons++; fails++; console.log('  POISON ' + name + ' changed nothing (its needle is gone)'); continue; }
    let r; try { r = await run(src, 6, true); } catch (e) { r = { f: ['THREW ' + e.message] }; }
    const hit = r.f.some((x) => re.test(x));
    if (hit) killed++; else { fails++; console.log(`  POISON ${name} survived: ${r.f.slice(0, 3).join(' | ') || 'no fault'}`); }
  }
  {
    // one more picture of a class with three or more pictures (de -and: Hand of Hand / Sand / Strand / Elefant …)
    const r = await run({ ...REAL, data: data((d) => { d.de['body parts/hand'] = { at: 'must-pass', why: 'must-pass: one more retirement' }; }) }, 6, true);
    if (r.f.length) { fails++; console.log('  MUST-PASS PASS1 failed: ' + r.f.slice(0, 3).join(' | ')); } else console.log('  MUST-PASS PASS1 ok');
  }
  {
    // REVIEW-4: the reviewer's own pairs — each must be too near for a non-rhyming card (by SOUND: foglia and torcia have no
    // vowel i, panca is a-a like panda), and the last-vowel pairs of the K-232 rule; two clean pairs must pass
    const named = [['it', 'foca', 'foglia'], ['it', 'panca', 'panda'], ['it', 'torcia', 'torta'], ['es', 'anillo', 'ardilla'], ['it', 'coniglio', 'conchiglia']];
    const clean = [['it', 'foca', 'panda'], ['it', 'torta', 'panca']];
    for (const [L, a, b] of named) {
      poisons++;
      const ka = picOfWord(L, a), kb = picOfWord(L, b);
      if (ka && kb && nearPair(L, ka, kb)) killed++; else { fails++; console.log(`  POISON P12 ${L} ${a} / ${b} on a non-rhyming card survived (${ka} / ${kb})`); }
    }
    for (const [L, a, b] of clean) {
      poisons++;
      const ka = picOfWord(L, a), kb = picOfWord(L, b);
      if (ka && kb && !nearPair(L, ka, kb)) killed++; else { fails++; console.log(`  CONTROL ${L} ${a} / ${b} counted as too near (${ka} / ${kb})`); }
    }
    // the reading itself, word by word (it: no vowel for the i of ci / gi / gli; es / pt: silent u)
    for (const [L, w, want] of [['it', 'foglia', 'oa'], ['it', 'torcia', 'oa'], ['it', 'panca', 'aa'], ['it', 'coniglio', 'io'], ['es', 'guitarra', 'aa'], ['es', 'queso', 'eo'], ['pt', 'queijo', 'eu']]) {
      poisons++;
      const got = skeletonOfVowels(soundVowels(w, L));
      if (got === want) killed++; else { fails++; console.log(`  READING ${L} ${w}: ${got}, the sound is ${want}`); }
    }
  }
  load(REAL);
  console.log(`poisons ${killed}/${poisons} killed`);
  console.log(fails ? `FAIL (${fails})` : 'PASS');
  process.exit(fails ? 1 : 0);
})();

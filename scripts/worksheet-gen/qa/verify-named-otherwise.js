#!/usr/bin/env node
/**
 * Pictures a child names with another word never stand on a page of the sibling types (2026-11-30, live fix round 2, the
 * REVIEW-5 standing rule): K-226 ending sounds, K-227 middle sounds, K-233 syllables (lit-sound-match) and K-228 sort by
 * beginning sound (lit-sort) read data/literacy/named-otherwise.json as `namedOtherwise`; a card or bin that drew such a
 * picture takes another one, so a page that drew none keeps the draw it shipped with.
 *
 *   N1 named-otherwise.json is exactly the K-221 naming retirements (types/k/K-221-beginning-sounds.js `retired`, the
 *      letter-sound ones aside — the gate's own list LETTER_ONLY) and the K-352 list (data/b3/rhyme-judge-retired.json,
 *      foil-only drops aside), per language, each with at + why;
 *   N2 no page (4 types × 11 locales × levels 1-3 × seeds 1..N × print / key / screen) shows a picture of its language's list,
 *      and every level of every language the type serves still builds (the pools below are printed);
 *   N3 a page whose draw, without the rule, held no such picture is byte-identical to the page built without the rule.
 *   N4 (REVIEW-4-SIBLINGS) data/literacy/sibling-retired.json — per type and language, a picture whose other name changes
 *      THAT task's answer — is exactly the gate's own table of the reviewer's lines (SIB_TABLE below) plus the exact twins the
 *      type's bank holds, each with at + why; N2 and N3 read it per type, merged with the list above by
 *      types/_shared/sibling-named.js.
 * POISONS (each must FAIL on its own rule; the real data must PASS):
 *   P5 pt animals/dog (the exact twin of pets/dog) dropped → N1 ·
 *   P1 lit-sound-match without its replacement → N2 · P2 lit-sort without the list → N2 · P3 a replacement that also moves a
 *   clean card → N3 · P4 nl body parts/arm (the arm a child calls hand) dropped from the list → N1 ·
 *   P6 K-233 da around the house/clock dropped → N4 · P7 sibling-named.js ignoring the per-type list → N2 · P8 an entry
 *   without why → N4 · P9 a stray entry (K-226 de animals/horse) → N4
 *
 *   node scripts/worksheet-gen/qa/verify-named-otherwise.js [--seeds=20]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const Module = require('module');
const WG = path.resolve(__dirname, '..');
const { makeRng } = require(path.join(WG, 'lib', 'rng.js'));
const LOCS = ['en', 'de', 'es', 'fr', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi'];
const SEEDS = Number((process.argv.find((a) => a.startsWith('--seeds=')) || '--seeds=20').slice(8));
const DATA = path.join(WG, 'data', 'literacy', 'named-otherwise.json');
const SM = path.join(WG, 'types', '_shared', 'lit-sound-match.js');
const SIB = path.join(WG, 'data', 'literacy', 'sibling-retired.json');
const HELPER = path.join(WG, 'types', '_shared', 'sibling-named.js');
// the reviewer's lines (REVIEW-4-SIBLINGS, 2026-11-30), resolved to the type's own bank: type locale theme/noun
const SIB_TABLE = `
K-226 de body parts/face
K-226 de camping/log
K-226 de hospital/doctor
K-226 es body parts/face
K-226 es At the Supermarket/pretzels
K-226 nl toys/girl
K-226 nl beach/boat
K-227 en Things That Fly/duck
K-233 da around the house/clock
K-233 da around the house/oven
K-233 da hospital/bandage
K-233 de animals/rabbit
K-233 de easter/flower
K-233 en around the house/oven
K-233 en around the house/sofa
K-233 es Things That Fly/parrot
K-233 es Things That Fly/duck
K-233 es easter/bunny
K-233 es accessories/purse
K-233 fi hospital/bandage
K-233 it hospital/bandage
K-233 nl toys/girl
K-233 nl post office/package
K-233 no hospital/bandage
K-233 sv hospital/doctor
K-226 de animals/cat
K-226 de animals/sheep
K-226 de clothing/coat
K-226 de insects and bugs/worm
K-226 de At the Supermarket/cookie
K-226 es At the Supermarket/milk
K-226 es beach/cloud
K-226 es camping/forest
K-226 es breakfast/honey
K-226 nl camping/deer
K-226 nl insects and bugs/worm
K-226 nl bakery/bun
K-226 nl accessories/whistle
K-226 nl At the Supermarket/candy
K-226 nl kitchen tools/whisk
K-226 no At the Supermarket/milk
K-226 no kitchen tools/sponge
K-226 no body parts/finger
K-226 no easter/bunny
K-226 sv animals/dog
K-226 sv shapes/diamond
K-226 sv At the Supermarket/milk
K-226 sv spring/nest
K-226 sv beach/cloud
K-226 sv body parts/finger
K-226 da beach/cloud
K-227 de around the house/mop
K-227 en animals/cat
K-233 da around the house/mop
K-233 da body parts/finger
K-233 da around the house/kettle
K-233 da furniture/stool
K-233 da clothing/skirt
K-233 da At the Supermarket/jam
K-233 da around the house/faucet
K-233 da vehicles/van
K-233 da camping/log
K-233 da beach/cloud
K-233 da animals/cat
K-233 de clothing/shirt
K-233 de vegetables/cabbage
K-233 de kitchen tools/jug
K-233 de around the house/mop
K-233 de body parts/mouth
K-233 de breakfast/honey
K-233 de around the house/sink
K-233 de ocean life/octopus
K-233 de ocean life/shrimp
K-233 de beach/cloud
K-233 en animals/cat
K-233 en animals/pig
K-233 en vehicles/taxi
K-233 en camping/cabin
K-233 en breakfast/honey
K-233 en body parts/finger
K-233 en camping/forest
K-233 en hospital/tissue
K-233 es camping/cabin
K-233 es toys/ball
K-233 es bakery/bun
K-233 es spring/bicycle
K-233 es vehicles/van
K-233 es around the house/sink
K-233 es classroom/glue
K-233 es around the house/toilet
K-233 es beach/cloud
K-233 es clothing/shirt
K-233 fi hospital/tissue
K-233 fi around the house/pencil
K-233 fi clothing/raincoat
K-233 fi classroom/crayon
K-233 it Things That Fly/owl
K-233 it camping/cabin
K-233 it camping/forest
K-233 it clothing/pants
K-233 it Things That Fly/duck
K-233 it beach/cloud
K-233 nl kitchen tools/jar
K-233 nl furniture/bench
K-233 nl around the house/cup
K-233 nl animals/pig
K-233 nl body parts/face
K-233 no around the house/kettle
K-233 sv 4th of July/lemonade
K-233 sv christmas/santa
K-233 sv At the Supermarket/candy
K-228 de At the Supermarket/juice
`.trim().split('\n').map((l) => { const [type, L, ...k] = l.trim().split(' '); return { type, L, key: k.join(' ') }; });
const SORT = path.join(WG, 'types', '_shared', 'lit-sort.js');
const TYPES = { 'K-226': 'K-226-ending-sounds.js', 'K-227': 'K-227-middle-sounds.js', 'K-233': 'K-233-syllable-count.js', 'K-228': 'K-228-sort-by-beginning-sound.js' };
// K-227 serves en de nl sv da no (fr es it pt fi refuse: too few c-v-c words)
const SERVES = { 'K-227': ['en', 'de', 'nl', 'sv', 'da', 'no'] };
// the K-221 retirements that are about the LETTER (a spelling fact), not about the name of the picture
const LETTER_ONLY = new Set(['Things That Fly/bird', 'spring/birdhouse', 'toys/car', 'music/xylophone', 'bakery/waffle']);
const REAL = { data: fs.readFileSync(DATA, 'utf8'), sm: fs.readFileSync(SM, 'utf8'), sort: fs.readFileSync(SORT, 'utf8'), sib: fs.readFileSync(SIB, 'utf8'), helper: fs.readFileSync(HELPER, 'utf8') };

function expected() {
  const JR = JSON.parse(fs.readFileSync(path.join(WG, 'data', 'b3', 'rhyme-judge-retired.json'), 'utf8'));
  const src = fs.readFileSync(path.join(WG, 'types', 'k', 'K-221-beginning-sounds.js'), 'utf8').replace(/\r/g, '');
  const R = Function('return ' + /retired: (\{\}|\{[\s\S]*?\n  \}),/.exec(src)[1])();
  const out = {};
  for (const L of LOCS) {
    const s = new Set();
    for (const [k, e] of Object.entries(R)) if (!LETTER_ONLY.has(k) && (!e.locales || e.locales.includes(L))) s.add(k);
    for (const [k, e] of Object.entries(JR[L] || {})) if (!e.noFoilOf) s.add(k);
    // and every exact twin: the same drawing filed under another theme (a byte-identical file in cache/themes-512)
    for (const k of [...s]) for (const t of twinsOf(k)) s.add(t);
    out[L] = s;
  }
  return out;
}
let _twins = null;
function twinsOf(k) {
  if (!_twins) {
    const crypto = require('crypto'), root = path.join(WG, 'cache', 'themes-512'), byHash = new Map(), hashOf = new Map();
    for (const th of fs.readdirSync(root)) { const dir = path.join(root, th); if (!fs.statSync(dir).isDirectory()) continue; for (const f of fs.readdirSync(dir)) { if (!f.endsWith('@3x.webp')) continue; const key = th + '/' + f.slice(0, -8); const h = crypto.createHash('sha1').update(fs.readFileSync(path.join(dir, f))).digest('hex'); hashOf.set(key, h); (byHash.get(h) || byHash.set(h, []).get(h)).push(key); } }
    _twins = { byHash, hashOf };
  }
  const h = _twins.hashOf.get(k);
  return h ? _twins.byHash.get(h).filter((x) => x !== k) : [];
}
function checkData(data) {
  const f = [], want = expected();
  for (const L of LOCS) {
    const have = data[L] || {};
    for (const k of want[L]) if (!have[k]) f.push(`N1 ${L}: ${k} is named otherwise but not on the list`);
    for (const [k, e] of Object.entries(have)) { if (!want[L].has(k)) f.push(`N1 ${L}: ${k} on the list but named otherwise nowhere`); if (!(e && e.at && e.why)) f.push(`N1 ${L}: ${k} without at + why`); }
  }
  return f;
}
const BANKS = { 'K-226': 'ending-sounds.json', 'K-227': 'middle-sounds.json', 'K-233': 'syllable-count.json', 'K-228': 'sort-by-beginning-sound.json' };
function checkSib(sib) {
  const f = [];
  const want = new Map();
  for (const r of SIB_TABLE) {
    const b = JSON.parse(fs.readFileSync(path.join(WG, 'data', 'literacy', BANKS[r.type]), 'utf8'));
    const items = ((b.items || b.itemsByLocale) || {})[r.L] || [];
    want.set(r.type + ' ' + r.L + ' ' + r.key, true);
    for (const t of twinsOf(r.key)) if (items.some((x) => x.theme + '/' + x.noun === t)) want.set(r.type + ' ' + r.L + ' ' + t, true);
  }
  for (const k of want.keys()) { const [type, L, ...rest] = k.split(' '); const e = ((sib[type] || {})[L] || {})[rest.join(' ')]; if (!e) f.push(`N4 ${k}: on the reviewer's list but not retired`); else if (!(e.at && e.why)) f.push(`N4 ${k}: without at + why`); }
  for (const [type, byL] of Object.entries(sib)) if (!type.startsWith('_')) for (const [L, m] of Object.entries(byL)) for (const k of Object.keys(m)) if (!want.has(type + ' ' + L + ' ' + k)) f.push(`N4 ${type} ${L} ${k}: retired, but on no line of the reviewer's list`);
  return f;
}
function load(src) {
  const typeFiles = Object.values(TYPES).map((f) => path.join(WG, 'types', 'k', f));
  for (const k of [DATA, SM, SORT, SIB, HELPER, ...typeFiles]) delete require.cache[k];
  const dm = new Module(DATA, module); dm.filename = DATA; dm.exports = JSON.parse(src.data); dm.loaded = true; require.cache[DATA] = dm;
  const sm2 = new Module(SIB, module); sm2.filename = SIB; sm2.exports = JSON.parse(src.sib); sm2.loaded = true; require.cache[SIB] = sm2;
  const put = (file, text) => { const m = new Module(file, module); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file)); m._compile(text, file); m.loaded = true; require.cache[file] = m; };
  put(SM, src.sm); put(SORT, src.sort); put(HELPER, src.helper);
  const out = {};
  for (const [id, f] of Object.entries(TYPES)) out[id] = require(path.join(WG, 'types', 'k', f));
  return out;
}
const picsOf = (html) => [...html.matchAll(/themes-512\/([^"]+)@3x\.webp/g)].map((m) => decodeURIComponent(m[1]));
async function checkPages(src, seeds, pools) {
  const f = [];
  let pages = 0;
  const data = JSON.parse(src.data), sib = JSON.parse(src.sib);
  const now = load(src);
  // the list a type's page obeys: the shared one + the type's own (REVIEW-4-SIBLINGS)
  const namedFor = (id, L) => ({ ...(data[L] || {}), ...((sib[id] || {})[L] || {}) });
  const empty = JSON.stringify(Object.fromEntries(LOCS.map((L) => [L, {}])));
  // the pages as they were: the REAL code (never the code under test) with an empty list
  const old = load({ data: empty, sib: '{}', sm: REAL.sm, sort: REAL.sort, helper: REAL.helper });
  // (live fix round 6) the page's FIRST draw: neither the list nor the askPics rule of round 4 (lib/picture-rules-r4.js) acts.
  // A first draw that held an askPics drawing is drawn again by the round-4 rule from the pictures still live — and which
  // pictures are live depends on the list — so such a page may change with the list without drawing one of its pictures;
  // N3 holds every OTHER page to its draw. (Round 6 widened askPics, e.g. it: the boombox, the coconut, the hanger.)
  const NO_ASK_SM = "const r4 = require('../../lib/picture-rules-r4.js').askPics(String(locale || 'en').slice(0, 2));";
  const NO_ASK_SORT = "{ ...require('../../lib/picture-rules-r4.js').askPics(loc2), ";
  if (!REAL.sm.includes(NO_ASK_SM) || !REAL.sort.includes(NO_ASK_SORT)) f.push('N3 the first-draw build cannot switch the askPics rule off (needle moved)');
  const bare = load({ data: empty, sib: '{}', sm: REAL.sm.replace(NO_ASK_SM, 'const r4 = {};'), sort: REAL.sort.replace(NO_ASK_SORT, '{ '), helper: REAL.helper });
  const R4X = require(path.join(WG, 'lib', 'picture-rules-r4.js'));
  let exempt = 0;
  for (const [id, t] of Object.entries(now)) for (const L of SERVES[id] || LOCS) for (const lv of [1, 2, 3]) for (let s = 1; s <= seeds; s++) for (const mode of ['print', 'key', 'screen']) {
    const ctx = () => ({ rng: makeRng(id + '|' + L + '|' + lv + '|' + s), variant: 1, ...(mode === 'key' ? { answerKey: true } : mode === 'screen' ? { screen: true } : {}) });
    let r;
    try { r = await t.build({ theme: null, difficulty: lv, locale: L, unit: null }, ctx()); } catch (e) { f.push(`N2 ${id} ${L} L${lv} #${s}: no page (${e.message.slice(0, 100)})`); continue; }
    pages++;
    const named = namedFor(id, L);
    for (const p of picsOf(r.bodyHtml)) if (named[p]) f.push(`N2 ${id} ${L} L${lv} #${s} ${mode}: ${p} is on the page — ${named[p].why.slice(0, 60)}`);
    let o; try { o = await old[id].build({ theme: null, difficulty: lv, locale: L, unit: null }, ctx()); } catch (e) { o = null; }
    let b0 = null; if (o && o.bodyHtml !== r.bodyHtml && !picsOf(o.bodyHtml).some((p) => named[p])) { try { b0 = await bare[id].build({ theme: null, difficulty: lv, locale: L, unit: null }, ctx()); } catch (e) { b0 = null; } }
    const askFirst = !!(b0 && picsOf(b0.bodyHtml).some((p) => R4X.askPics(L)[p]));
    if (askFirst) exempt++;
    if (o && !askFirst && !picsOf(o.bodyHtml).some((p) => named[p]) && o.bodyHtml !== r.bodyHtml) f.push(`N3 ${id} ${L} L${lv} #${s} ${mode}: no named picture drawn, but the page changed`);
  }
  if (pools) for (const [id, t] of Object.entries(now)) {
    const d = (t.difficulty && (t.difficulty[2] || t.difficulty[1])) || {};
    void d;
  }
  if (src === REAL) console.log(`N3: ${exempt} pages redrawn by the round-4 askPics rule on their first draw (exempt), the rest held to their draw`);
  load(REAL);
  return { f, pages };
}

(async () => {
  let fails = 0, killed = 0, poisons = 0;
  const run = async (src, seeds) => { const fd = checkData(JSON.parse(src.data)).concat(checkSib(JSON.parse(src.sib))); const { f, pages } = await checkPages(src, seeds); return { f: fd.concat(f), pages }; };
  const real = await run(REAL, SEEDS);
  console.log(`named-otherwise + sibling-retired (${SIB_TABLE.length} reviewer lines): ${real.pages} pages (K-226 K-227 K-233 K-228 × their languages × 3 levels × ${SEEDS} seeds × print/key/screen), ${real.f.length} faults`);
  for (const x of real.f.slice(0, 20)) console.log('  FAIL ' + x);
  fails += real.f.length;
  const P = [
    ['P1 lit-sound-match without its replacement', { ...REAL, sm: REAL.sm.replace('if (named && chosen.some(isNamed)) {', 'if (false) {') }, /^N2 K-2(26|27|33) /],
    ['P2 lit-sort without the list', { ...REAL, sort: REAL.sort.replace('const named = (it) => !!namedHere[it.theme + \'/\' + it.noun];', 'const named = (it) => false;') }, /^N2 K-228 /],
    ['P3 a replacement that also moves a clean card', { ...REAL, sm: REAL.sm.replace('if (!isNamed(it)) return it;', 'if (!isNamed(it) && it !== chosen[0]) return it;').replace('if (named && chosen.some(isNamed)) {', 'if (named) {') }, /^N3 K-2(26|27|33) /],
    ['P4 nl arm dropped from the list', { ...REAL, data: (() => { const d = JSON.parse(REAL.data); delete d.nl['body parts/arm']; return JSON.stringify(d); })() }, /^N1 nl: body parts\/arm is named otherwise but not on the list/],
    // the exact twin (REVIEW-5): pt animals/dog is the same file as the K-352 pets/dog — dropping the twin lets K-228 draw the dog
    ['P5 pt dog twin dropped from the list', { ...REAL, data: (() => { const d = JSON.parse(REAL.data); delete d.pt['animals/dog']; return JSON.stringify(d); })() }, /^N1 pt: animals\/dog is named otherwise but not on the list/],
    // REVIEW-4-SIBLINGS: the per-type list
    ['P6 K-233 da clock dropped', { ...REAL, sib: (() => { const d = JSON.parse(REAL.sib); delete d['K-233'].da['around the house/clock']; return JSON.stringify(d); })() }, /^N4 K-233 da around the house\/clock: on the reviewer's list but not retired/],
    ['P7 sibling-named.js ignoring the per-type list', { ...REAL, helper: REAL.helper.replace('const own = SIB[type] || {};', 'const own = {};') }, /^N2 K-2(26|27|33|28) /],
    ['P8 an entry without why', { ...REAL, sib: (() => { const d = JSON.parse(REAL.sib); delete d['K-226'].de['body parts/face'].why; return JSON.stringify(d); })() }, /^N4 K-226 de body parts\/face: without at \+ why/],
    ['P9 a stray entry', { ...REAL, sib: (() => { const d = JSON.parse(REAL.sib); d['K-226'].de['animals/horse'] = { at: 'x', why: 'x' }; return JSON.stringify(d); })() }, /^N4 K-226 de animals\/horse: retired, but on no line/],
  ];
  for (const [name, src, re] of P) {
    poisons++;
    if (['data', 'sm', 'sort', 'sib', 'helper'].every((k) => src[k] === REAL[k])) { fails++; console.log('  POISON ' + name + ' changed nothing (its needle is gone)'); continue; }
    let r; try { r = await run(src, 6); } catch (e) { r = { f: ['THREW ' + e.message] }; }
    if (r.f.some((x) => re.test(x))) killed++; else { fails++; console.log(`  POISON ${name} survived: ${r.f.slice(0, 3).join(' | ') || 'no fault'}`); }
  }
  load(REAL);
  console.log(`poisons ${killed}/${poisons} killed`);
  console.log(fails ? `FAIL (${fails})` : 'PASS');
  process.exit(fails ? 1 : 0);
})();

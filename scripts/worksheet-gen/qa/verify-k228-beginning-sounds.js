#!/usr/bin/env node
/**
 * K-228 Sort by Beginning Sound: no picture with two right bins, no English writing (2026-11-30, live fix).
 *
 * A German teacher found the boat drawn as a ship (a child says Schiff and puts it under S, beside B for Boot) and the
 * salt jar with the English word SALT on a German page. Every locale was then checked: the retired pictures of
 * data/literacy/sort-by-beginning-sound.json (`retired`, `at`, `why`) are drawn by lit-sort.js never again; a bin whose
 * draw held one is drawn again, so a page that never held one keeps the draw it shipped with.
 *
 *   A1 OTHER NAMES: a picture another name of which (a name a child of the locale says for that drawing, ALT below)
 *      starts with ANOTHER letter offered on the page is retired in that locale;
 *   A2 WRITING: a picture with English writing on it (WRITING below) is retired in every locale — in en too, where the
 *      printed word gives the first letter away;
 *   A3 every retired entry says when and why (`at`, `why`); every bin keeps at least 3 live pictures (level 2 / 3 draw 3);
 *   R1 no page (11 locales × levels 1-3 × seeds 1..N × print / key / screen) shows a retired picture;
 *   R2 every bin gets the pictures its level asks for;
 *   R3 a page whose draw never held a retired picture is byte-identical to the page built with the retirements undone.
 * POISONS (each must FAIL on its own rule; the real data must PASS):
 *   P1 de boat un-retired → A1 · P2 en salt un-retired → A2 · P3 lit-sort without its retired guard → R1 ·
 *   P4 lit-sort redrawing every bin from the live pictures → R3 · P5 a bin of de with only 2 live pictures → A3 ·
 *   P6 K-241 without its retired guard → R5 · P7 K-241 redrawing every letter → R6 (K-475 Color by First Sound, the same bins) ·
 *   P8 fi wolf un-retired (koira) → A1 · P9 nl sphere un-retired (cirkel, heard with s) → A1
 * MUST-PASS: PASS1 retiring one more picture with at + why (fr pig) still passes every rule.
 *
 *   node scripts/worksheet-gen/qa/verify-k228-beginning-sounds.js [--seeds=60]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const Module = require('module');
const WG = path.resolve(__dirname, '..');
const { makeRng } = require(path.join(WG, 'lib', 'rng.js'));
const { letterFold } = require(path.join(WG, 'lib', 'b3-common.js'));
const DATA = path.join(WG, 'data', 'literacy', 'sort-by-beginning-sound.json');
const FACTORY = path.join(WG, 'types', '_shared', 'lit-sort.js');
const TYPE = path.join(WG, 'types', 'k', 'K-228-sort-by-beginning-sound.js');
const LOCS = ['en', 'de', 'es', 'fr', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi'];
const SEEDS = Number((process.argv.find((a) => a.startsWith('--seeds=')) || '--seeds=60').slice(8));
// the names a child of the locale says for the drawing besides the bank's word (read on the contact sheet, 2026-11-30)
// [name, the bin its first SOUND puts it in] (Dutch «cirkel» is heard with s; the native review REVIEW-1.tsv added
// Kohl, Burger, Brötchen, kool, cirkel, koira, soup can and car)
const ALT = {
  de: { 'vehicles/boat': [['Schiff', 'S']], 'At the Supermarket/lettuce': [['Kohl', 'K']], 'breakfast/biscuit': [['Burger', 'B'], ['Brötchen', 'B']] },
  da: { 'vehicles/boat': [['skib', 'S']] },
  no: { 'vehicles/boat': [['skip', 'S']], 'around the house/broom': [['sopelime', 'S']] },
  nl: { 'around the house/bowl': [['schaal', 'S'], ['bak', 'B']], 'At the Supermarket/lettuce': [['kool', 'K']], 'shapes/sphere': [['cirkel', 'S']] },
  fi: { 'animals/wolf': [['koira', 'K']] },
  en: { 'At the Supermarket/can': [['soup can', 'S']] },
  fr: { 'vehicles/bus': [['car', 'C']] },
};
// pictures with (English) writing on them
const WRITING = { 'At the Supermarket/salt': 'SALT' };

// noNamed: the pages as they were before REVIEW-5 (the named-otherwise list read as empty)
const NAMED_F = path.join(WG, 'data', 'literacy', 'named-otherwise.json');
// REVIEW-4-SIBLINGS: K-228's own list, merged with the shared one by types/_shared/sibling-named.js
const SIB_F = path.join(WG, 'data', 'literacy', 'sibling-retired.json');
const HELPER_F = path.join(WG, 'types', '_shared', 'sibling-named.js');
function fresh(data, factorySrc, noNamed) {
  for (const k of Object.keys(require.cache)) if (k === DATA || k === FACTORY || k === TYPE || k === NAMED_F || k === SIB_F || k === HELPER_F) delete require.cache[k];
  if (noNamed) for (const nf of [NAMED_F, SIB_F]) { const m = new Module(nf, module); m.filename = nf; m.exports = {}; m.loaded = true; require.cache[nf] = m; }
  if (factorySrc) { const m = new Module(FACTORY, module); m.filename = FACTORY; m.paths = Module._nodeModulePaths(path.dirname(FACTORY)); m._compile(factorySrc, FACTORY); m.loaded = true; require.cache[FACTORY] = m; }
  const d = require(DATA);
  for (const k of Object.keys(d)) delete d[k];
  Object.assign(d, JSON.parse(JSON.stringify(data)));
  return require(TYPE);
}
// REVIEW-5: a picture a child names otherwise (data/literacy/named-otherwise.json, read by K-228 as `namedOtherwise`) is retired too:
// a page whose draw held one may move
const NAMED_OTHERWISE = (() => { const n = JSON.parse(fs.readFileSync(NAMED_F, 'utf8')), own = JSON.parse(fs.readFileSync(SIB_F, 'utf8'))['K-228'] || {}; const out = {}; for (const L of new Set([...Object.keys(n), ...Object.keys(own)])) out[L] = { ...(n[L] || {}), ...(own[L] || {}) }; return out; })();
const isRetired = (it, L) => it.retired === true || (Array.isArray(it.retired) && it.retired.includes(L));

function checkData(data) {
  const f = [];
  for (const L of LOCS) {
    const items = data.itemsByLocale[L] || [], bins = (data.binsByLocale[L] || []).map((b) => b.key);
    for (const it of items) {
      const k = it.theme + '/' + it.noun;
      for (const [alt, first] of (ALT[L] || {})[k] || []) {
        if (bins.includes(first) && first !== it.bin && !isRetired(it, L)) f.push(`A1 ${L} ${k}: also "${alt}", which starts with ${first}, another bin on the page`);
      }
      if (WRITING[k] && !isRetired(it, L)) f.push(`A2 ${L} ${k}: the picture carries the word ${WRITING[k]}`);
      if (it.retired && !(it.at && it.why)) f.push(`A3 ${L} ${k}: retired without at + why`);
    }
    for (const b of bins) { const live = items.filter((it) => it.bin === b && !isRetired(it, L)).length; if (live < 3) f.push(`A3 ${L} bin ${b}: ${live} live pictures (levels 2 and 3 draw 3)`); }
  }
  return f;
}

async function checkPages(data, factorySrc, seeds) {
  const f = [];
  let pages = 0;
  const truth = data;
  const type = fresh(data, factorySrc);
  // the same type with every retirement undone (the pages as they were)
  const undone = JSON.parse(JSON.stringify(data));
  for (const L of Object.keys(undone.itemsByLocale)) for (const it of undone.itemsByLocale[L]) delete it.retired;
  const builds = [];
  for (const L of LOCS) for (const lv of [1, 2, 3]) for (let s = 1; s <= seeds; s++) for (const mode of ['print', 'key', 'screen']) {
    const ctx = () => ({ rng: makeRng('k228|' + L + '|' + lv + '|' + s), variant: 1, ...(mode === 'key' ? { answerKey: true } : mode === 'screen' ? { screen: true } : {}) });
    let r;
    try { r = await type.build({ theme: null, difficulty: lv, locale: L, unit: null }, ctx()); } catch (e) { f.push(`R2 ${L} L${lv} #${s}: no page (${e.message})`); continue; }
    pages++;
    builds.push({ L, lv, s, mode, ctx, r });
    const per = type.difficulty[lv].perBin;
    const items = truth.itemsByLocale[L];
    for (const x of r.meta.items) { const it = items.find((i) => i.noun === x.noun && i.bin === x.bin); if (it && isRetired(it, L)) f.push(`R1 ${L} L${lv} #${s} ${mode}: the retired ${it.theme}/${it.noun} is on the page`); }
    for (const b of r.meta.bins) { const n = r.meta.items.filter((x) => x.bin === b).length; if (n !== per) f.push(`R2 ${L} L${lv} #${s}: bin ${b} has ${n} pictures, the level asks for ${per}`); }
  }
  const old = fresh(undone, factorySrc, true);
  // (live fix round 6) the page's FIRST draw: no retirement, no list and no askPics rule of round 4 (lib/picture-rules-r4.js).
  // A first draw that held an askPics drawing is drawn again from the pictures still live — and which are live depends on the
  // retirements — so such a page may change without holding a retired picture; R3 holds every OTHER page to its draw. (Round 6
  // widened askPics, e.g. it: the boombox, the coconut, the hanger.)
  const NO_ASK = "{ ...require('../../lib/picture-rules-r4.js').askPics(loc2), ";
  const srcNow = factorySrc || fs.readFileSync(FACTORY, 'utf8');
  if (!srcNow.includes(NO_ASK)) f.push('R3 the first-draw build cannot switch the askPics rule off (needle moved)');
  const bare = fresh(undone, srcNow.replace(NO_ASK, '{ '), true);
  const R4X = require(path.join(WG, 'lib', 'picture-rules-r4.js'));
  let exempt = 0;
  for (const b of builds) {
    const o = await old.build({ theme: null, difficulty: b.lv, locale: b.L, unit: null }, b.ctx());
    const held = o.meta.items.some((x) => { const it = truth.itemsByLocale[b.L].find((i) => i.noun === x.noun && i.bin === x.bin); return it && (isRetired(it, b.L) || !!(NAMED_OTHERWISE[b.L] || {})[it.theme + '/' + it.noun]); });
    if (!held && o.bodyHtml !== b.r.bodyHtml) {
      const b0 = await bare.build({ theme: null, difficulty: b.lv, locale: b.L, unit: null }, b.ctx());
      const A = R4X.askPics(b.L);
      if (b0.meta.items.some((x) => { const it = truth.itemsByLocale[b.L].find((i) => i.noun === x.noun && i.bin === x.bin); return it && A[it.theme + '/' + it.noun]; })) { exempt++; continue; }
      f.push(`R3 ${b.L} L${b.lv} #${b.s} ${b.mode}: the page never held a retired picture but changed`);
    }
  }
  if (!factorySrc) console.log(`R3: ${exempt} pages redrawn by the round-4 askPics rule on their first draw (exempt), the rest held to their draw`);
  delete require.cache[NAMED_F]; delete require.cache[SIB_F]; delete require.cache[HELPER_F];
  fresh(JSON.parse(fs.readFileSync(DATA, 'utf8')), null);
  return { f, pages };
}

// K-475 Color by First Sound (the Color by Number maker) draws from the same bins through K-241's engine (mode 'sounds')
const K241 = path.join(WG, 'types', 'k', 'K-241-color-by-code.js'), K475 = path.join(WG, 'types', 'k', 'K-475-color-by-first-sound.js');
function fresh475(data, k241Src) {
  for (const k of Object.keys(require.cache)) if (k === DATA || k === K241 || k === K475) delete require.cache[k];
  if (k241Src) { const m = new Module(K241, module); m.filename = K241; m.paths = Module._nodeModulePaths(path.dirname(K241)); m._compile(k241Src, K241); m.loaded = true; require.cache[K241] = m; }
  const d = require(DATA);
  for (const k of Object.keys(d)) delete d[k];
  Object.assign(d, JSON.parse(JSON.stringify(data)));
  return require(K475);
}
async function checkK475(data, k241Src, seeds) {
  const f = [];
  let pages = 0;
  const marks = (L) => (data.itemsByLocale[L] || []).filter((it) => isRetired(it, L)).map((it) => ({ it, src: 'themes-512/' + encodeURI(it.theme) + '/' + it.noun + '@' }));
  const t = fresh475(data, k241Src);
  const builds = [];
  for (const L of LOCS) for (const lv of [1, 2, 3]) for (let s = 1; s <= seeds; s++) {
    const ctx = () => ({ rng: makeRng('k475|' + L + '|' + lv + '|' + s), variant: 1 });
    let r;
    try { r = await t.build({ theme: null, difficulty: lv, locale: L, unit: null }, ctx()); } catch (e) { f.push(`R5 K-475 ${L} L${lv} #${s}: no page (${e.message})`); continue; }
    pages++;
    builds.push({ L, lv, s, ctx, r });
    for (const m of marks(L)) if (r.bodyHtml.includes(m.src)) f.push(`R5 K-475 ${L} L${lv} #${s}: the retired ${m.it.theme}/${m.it.noun} is on the page`);
  }
  const undone = JSON.parse(JSON.stringify(data));
  for (const L of Object.keys(undone.itemsByLocale)) for (const it of undone.itemsByLocale[L]) delete it.retired;
  const o = fresh475(undone, k241Src);
  for (const b of builds) {
    const ob = await o.build({ theme: null, difficulty: b.lv, locale: b.L, unit: null }, b.ctx());
    const held = marks(b.L).some((m) => ob.bodyHtml.includes(m.src));
    if (!held && ob.bodyHtml !== b.r.bodyHtml) f.push(`R6 K-475 ${b.L} L${b.lv} #${b.s}: the page never held a retired picture but changed`);
  }
  fresh475(JSON.parse(fs.readFileSync(DATA, 'utf8')), null);
  return { f, pages };
}

(async () => {
  const real = JSON.parse(fs.readFileSync(DATA, 'utf8'));
  const src = fs.readFileSync(FACTORY, 'utf8');
  const out = [];
  const d0 = checkData(real), p0 = await checkPages(real, null, SEEDS), q0 = await checkK475(real, null, SEEDS);
  let bad = d0.length + p0.f.length + q0.f.length;
  out.push(`REAL DATA: ${d0.length} data failures, ${p0.f.length} K-228 page failures over ${p0.pages} pages, ${q0.f.length} K-475 page failures over ${q0.pages} pages`);
  d0.concat(p0.f, q0.f).slice(0, 20).forEach((x) => out.push('  ' + x));
  const k241 = fs.readFileSync(K241, 'utf8');
  const guard475 = 'return s.some(retired) ? rng.sample(pool.filter((it) => !retired(it)), per) : s;';
  if (!k241.includes(guard475)) throw new Error('K-241: the retired guard moved — update the poisons');
  for (const [id, want, k241Src] of [['P6', /^R5 K-475 /, k241.replace(guard475, 'return s;')], ['P7', /^R6 K-475 /, k241.replace(guard475, 'return rng.sample(pool.filter((it) => !retired(it)), per);')]]) {
    const r = (await checkK475(real, k241Src, 4)).f;
    const hit = r.find((x) => want.test(x));
    if (!r.length) { bad++; out.push(`${id}: SILENT`); } else if (!hit) { bad++; out.push(`${id}: WRONG REASON: ${r[0]}`); } else out.push(`${id}: killed (${hit.slice(0, 110)})`);
  }
  const clone = () => JSON.parse(JSON.stringify(real));
  const item = (d, L, noun) => d.itemsByLocale[L].find((i) => i.noun === noun);
  // (REVIEW-5: lit-sort draws in two steps — the item retirements, then the named-otherwise pictures; the item guard is this one)
  const guard = "if (drawn.some(retiredItem)) {";
  if (!src.includes(guard) || !src.includes('rng.sample(pool, Math.min(d.perBin, pool.length))')) throw new Error('lit-sort.js: the retired guard moved — update the poisons');
  const poisons = [
    ['P1', /^A1 de vehicles\/boat/, () => { const d = clone(); delete item(d, 'de', 'boat').retired; return { d }; }],
    ['P2', /^A2 en At the Supermarket\/salt/, () => { const d = clone(); delete item(d, 'en', 'salt').retired; return { d }; }],
    ['P3', /^R1 /, () => ({ d: clone(), src: src.replace(guard, 'if (false) {') })],
    ['P4', /^R3 /, () => ({ d: clone(), src: src.replace(guard, 'if (true) {') })],
    ['P8', /^A1 fi animals\/wolf/, () => { const d = clone(); delete item(d, 'fi', 'wolf').retired; return { d }; }],
    ['P9', /^A1 nl shapes\/sphere/, () => { const d = clone(); delete item(d, 'nl', 'sphere').retired; return { d }; }],
    ['P5', /^A3 de bin B/, () => { const d = clone(); for (const n of ['bear', 'bus', 'ball']) Object.assign(item(d, 'de', n), { retired: true, at: 'poison', why: 'poison' }); return { d }; }],
  ];
  for (const [id, want, make] of poisons) {
    const m = make();
    const all = checkData(m.d).concat((await checkPages(m.d, m.src || null, 4)).f);
    const hit = all.find((x) => want.test(x));
    if (!all.length) { bad++; out.push(`${id}: SILENT`); } else if (!hit) { bad++; out.push(`${id}: WRONG REASON: ${all[0]}`); } else out.push(`${id}: killed (${hit.slice(0, 110)})`);
  }
  { const d = clone(); Object.assign(item(d, 'fr', 'pig'), { retired: true, at: 'must-pass', why: 'a correct retirement' }); const all = checkData(d).concat((await checkPages(d, null, 4)).f); if (all.length) { bad++; out.push('PASS1: a correct retirement was REJECTED: ' + all[0]); } else out.push('PASS1: one more correct retirement (fr pig) passes'); }
  console.log(out.join('\n'));
  console.log(bad ? `FAIL (${bad})` : `PASS — ${p0.pages} K-228 pages + ${q0.pages} K-475 pages, ${LOCS.length} locales, ${poisons.length + 2}/${poisons.length + 2} poisons killed (K-475 included), 1/1 must-pass`);
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

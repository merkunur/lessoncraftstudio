#!/usr/bin/env node
/**
 * K-221 Beginning Sounds: no wine glass, no jeep, no picture the source refuses (2026-11-30, live fix round 2).
 *
 * A German teacher found on the published level-2 page a red WINE GLASS (alcohol on a sheet for six-year-olds; and Glas = G
 * or Wein = W, two right letters) and a JEEP (Auto = A, or Jeep said with dsch). Both came from the June list; the
 * rebuilt list (tools/build-sound-position-banks.js) holds neither. They are now retired in every language twice over —
 * the type's `retired` (types/k/K-221-beginning-sounds.js, `at` + `why`, applied by lit-sound-match.js) and the builder's
 * RETIRED_PICS — so a later rebuild can never bring them back.
 *
 *   A1 the type retires both pictures, each with at + why, and the bank builder refuses both;
 *   A2 no live item of any locale's list is a picture the source refuses (picture-refusals.js: several things, a different
 *      thing than its word; picture-name-refusals.js: a child names it otherwise) or shows alcohol (ALCOHOL below);
 *   R1 no page (11 locales × levels 1-3 × seeds 1..N × print / key / screen) shows a retired picture;
 *   R2 every page has the cards its level asks for, each with a letter;
 *   R3 a page whose list held no retired picture is byte-identical to the page built with the retirements undone.
 *   (native review REVIEW-2) A1 also: each picture the review found named otherwise in ONE language is retired there
 *   (MUST_L); A4 retired in exactly those languages (`locales`), never everywhere; A5 + R1: no German card asks for V
 *   (Vogel is heard with f, Vase with w: a spelling fact, not a beginning sound).
 *   P8 the da ship un-retired → A1/R1 · P9 the ship retired everywhere → A4 · P10 a factory ignoring `locales` → R3 ·
 *   P11 Vogelhaus un-retired → A5/R1.
 * POISONS (each must FAIL on its own rule; the real data must PASS):
 *   P1 the wine glass back in the de list (G) and un-retired → A2 + R1 · P2 the jeep back in the de list (J), the type's
 *   `retired` emptied → R1 · P3 the factory without its retired filter, both pictures in the de list → R1 · P4 a retired
 *   entry without why → A1 · P5 the builder without RETIRED_PICS → A1 · P6 a factory that drops one more picture of every
 *   list → R3 · P7 a picture the name refusals list (the lamb) in the de list → A2
 * MUST-PASS: PASS1 the wine glass and the jeep back in the de list WITH the retirements on: every rule passes (the filter
 * keeps them off every page).
 *
 *   node scripts/worksheet-gen/qa/verify-k221-beginning-sounds.js [--seeds=40]
 */
'use strict';
const fs = require('fs');
const path = require('path');
const Module = require('module');
const WG = path.resolve(__dirname, '..');
const { makeRng } = require(path.join(WG, 'lib', 'rng.js'));
const { refusedPicture } = require(path.join(WG, 'lib', 'picture-refusals.js'));
const { nameRefused } = require(path.join(WG, 'lib', 'picture-name-refusals.js'));
const DATA = path.join(WG, 'data', 'literacy', 'beginning-sounds.json');
const FACTORY = path.join(WG, 'types', '_shared', 'lit-sound-match.js');
const TYPE = path.join(WG, 'types', 'k', 'K-221-beginning-sounds.js');
const BUILDER = path.join(WG, 'tools', 'build-sound-position-banks.js');
const LOCS = ['en', 'de', 'es', 'fr', 'it', 'pt', 'nl', 'sv', 'da', 'no', 'fi'];
const SEEDS = Number((process.argv.find((a) => a.startsWith('--seeds=')) || '--seeds=40').slice(8));
const MUST = ['around the house/glass', 'vehicles/jeep'];
// the native review REVIEW-2 (2026-11-30): pictures a child of ONE language names with another word — retired there, and
// ONLY there (the gate's own list; a scope wider than this is a fault too: the same picture reads right elsewhere)
const MUST_L = { da: ['beach/boat', 'around the house/sink', 'easter/duckling', 'body parts/face', 'vegetables/cabbage', 'Things That Fly/duck'], fi: ['beach/boat', 'around the house/oven'],
  en: ['body parts/face', 'animals/dog', 'around the house/mop'], no: ['body parts/face', 'beach/boat', 'Things That Fly/duck'],
  nl: ['At the Supermarket/lettuce'], de: ['easter/duckling', 'Things That Fly/bird', 'spring/birdhouse'] };
// … and REVIEW-5 (the full read of every drawable picture)
const MUST_L5 = {'de': ['body parts/arm', 'At the Supermarket/mushroom', 'toys/ball'], 'nl': ['body parts/arm', 'music/xylophone', 'toys/ball', 'spring/nest'], 'sv': ['body parts/arm', 'body parts/face', 'hospital/tissue', 'animals/sheep'], 'da': ['body parts/arm', 'insects and bugs/worm', 'around the house/pen', 'At the Supermarket/milk', 'animals/sheep'], 'no': ['body parts/arm', 'toys/girl', 'around the house/oven', 'animals/sheep', 'spring/nest', 'insects and bugs/worm'], 'es': ['easter/flower', 'toys/girl', 'forest creatures/hedgehog', 'bakery/waffle', 'body parts/finger', 'spring/nest'], 'fr': ['easter/flower', 'music/xylophone', 'insects and bugs/worm', 'At the Supermarket/milk', 'body parts/finger', 'spring/nest'], 'pt': ['easter/flower', 'body parts/finger', 'spring/nest'], 'it': ['beach/boat', 'body parts/finger', 'spring/nest', 'insects and bugs/worm'], 'en': ['toys/car', 'insects and bugs/worm', 'spring/nest', 'around the house/pan', 'camping/deer'], 'fi': ['insects and bugs/worm', 'spring/nest', 'beach/bucket']};
for (const [L, ks] of Object.entries(MUST_L5)) MUST_L[L] = [...(MUST_L[L] || []), ...ks];
// REVIEW-4-SIBLINGS, ruled (2026-11-30): the pink cloud («algodón de azúcar», A) and the honey jar («frasco», F) in es
const MUST_L6 = { es: ['beach/cloud', 'breakfast/honey'] };
for (const [L, ks] of Object.entries(MUST_L6)) MUST_L[L] = [...(MUST_L[L] || []), ...ks];
const mustIn = (L) => MUST.concat(MUST_L[L] || []);
// a German V is heard as f (Vogel) or as w (Vase): never a beginning SOUND a child can write by ear
// (REVIEW-5: es V Z K — b / v one sound, z said s, k the c sound; nl V Z — devoiced; fr É K and pt K — one letter per sound)
const SPELLING_ONLY = { de: ['V'], es: ['V', 'Z', 'K'], nl: ['V', 'Z'], fr: ['É', 'K'], pt: ['K'] };
const FILTER = '.filter((it) => !isRetired(it))';
const retiredIn = (R, k, L) => !!R[k] && (!R[k].locales || R[k].locales.includes(L));
// pictures of alcohol (never on a children's sheet, in any language)
const ALCOHOL = (k) => k === 'around the house/glass' || /(^|\/)(wine|beer|champagne|cocktail|liquor|whisky|vodka)/.test(k);

const REAL = { data: fs.readFileSync(DATA, 'utf8'), factory: fs.readFileSync(FACTORY, 'utf8'), type: fs.readFileSync(TYPE, 'utf8'), builder: fs.readFileSync(BUILDER, 'utf8') };
function load(src) {
  for (const k of [DATA, FACTORY, TYPE]) delete require.cache[k];
  const put = (file, text) => { const m = new Module(file, module); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file)); m._compile(text, file); m.loaded = true; require.cache[file] = m; };
  const d = JSON.parse(src.data);
  const dm = new Module(DATA, module); dm.filename = DATA; dm.exports = d; dm.loaded = true; require.cache[DATA] = dm;
  put(FACTORY, src.factory);
  put(TYPE, src.type);
  return { type: require.cache[TYPE].exports, data: d };
}

function checkData(src, type, data) {
  const f = [];
  const R = type.retired || (type.cfg && type.cfg.retired) || RETIRED_OF(src.type);
  for (const k of MUST) { const e = R[k]; if (!e) f.push(`A1 the type does not retire ${k}`); else if (!(e.at && e.why)) f.push(`A1 ${k}: retired without at + why`); else if (e.locales) f.push(`A1 ${k}: retired in ${e.locales} only (every language)`); }
  for (const [L, ks] of Object.entries(MUST_L)) for (const k of ks) { if (!retiredIn(R, k, L)) f.push(`A1 ${L} ${k} is not retired`); else if (!(R[k].at && R[k].why)) f.push(`A1 ${k}: retired without at + why`); }
  // A4: a picture the review found wrong in some languages is retired in exactly those
  for (const [k, e] of Object.entries(R)) {
    if (MUST.includes(k)) continue;
    const want = Object.entries(MUST_L).filter(([, ks]) => ks.includes(k)).map(([L]) => L).sort().join(',');
    if (!e.locales) f.push(`A4 ${k}: retired in every language, the review found it wrong in ${want || 'none'}`);
    else if (e.locales.slice().sort().join(',') !== want) f.push(`A4 ${k}: retired in ${e.locales} — the review: ${want || 'none'}`);
  }
  const mb = /const RETIRED_PICS = new Set\(\[([^\]]*)\]\)/.exec(src.builder);
  if (!mb || !/refusedPic[^\n]*RETIRED_PICS\.has/.test(src.builder)) f.push('A1 the bank builder has no RETIRED_PICS in its refusals');
  else for (const k of MUST) if (!mb[1].includes(`'${k}'`)) f.push(`A1 the bank builder does not refuse ${k}`);
  // A2 runs over EVERY picture a page of the locale can draw (the list minus that locale's retirements): a retirement can
  // never push a known-bad picture onto a page (REVIEW-3)
  checkData.drawable = 0;
  for (const L of LOCS) for (const it of (data.items[L] || [])) {
    const k = it.theme + '/' + it.noun;
    if (retiredIn(R, k, L) || letterOff(src.type, L, it.answer)) continue;
    checkData.drawable++;
    if ((SPELLING_ONLY[L] || []).includes(String(it.answer))) f.push(`A5 ${L} ${it.word} (${it.answer}): a letter no child can write by ear`);
    if (ALCOHOL(k)) f.push(`A2 ${L} ${k} (${it.word}): alcohol on a children's sheet`);
    else if (refusedPicture(it.theme, it.noun) || nameRefused(it.theme, it.noun)) f.push(`A2 ${L} ${k} (${it.word}): a picture the source refuses`);
  }
  return f;
}
// the retired map of a type source (the factory does not expose cfg): evaluate the object literal
// the letters a type retires per locale (`retiredLetters`)
function LETTERS_OF(typeSrc) { const m = /retiredLetters: (\{\}|\{[\s\S]*?\n  \}),/.exec(typeSrc); return m ? Function('return ' + m[1])() : {}; }
const letterOff = (typeSrc, L, answer) => Object.prototype.hasOwnProperty.call(LETTERS_OF(typeSrc)[L] || {}, String(answer));
function RETIRED_OF(typeSrc) { const m = /retired: (\{\}|\{[\s\S]*?\n  \}),/.exec(typeSrc); return m ? Function('return ' + m[1])() : {}; }

async function checkPages(src, seeds) {
  const f = [];
  let pages = 0;
  const { type, data } = load(src);
  const R = RETIRED_OF(src.type);
  // the gate's OWN list (MUST) as well as the type's: a type that stops retiring a picture must not stop the search for it
  const marksOf = (L) => [...new Set([...mustIn(L), ...Object.keys(R).filter((k) => retiredIn(R, k, L))])].map((k) => ({ k, src: encodeURI(k.split('/')[0]) + '/' + k.split('/')[1] + '@' }));
  // the pages as they were published: the factory WITHOUT the retired filter (never the factory under test) and no retirements
  const undoneSrc = { ...src, factory: REAL.factory.replace(FILTER, ''), type: src.type.replace(/retired: \{[\s\S]*?\n  \},/, 'retired: {},').replace(/retiredLetters: \{[\s\S]*?\n  \},/, 'retiredLetters: {},') };
  const old = load(undoneSrc).type;
  const now = load(src).type;
  for (const L of LOCS) {
    const listHeld = (data.items[L] || []).some((it) => retiredIn(R, it.theme + '/' + it.noun, L) || letterOff(src.type, L, it.answer));
    const marks = marksOf(L);
    const seenPics = new Set();
    // (live fix round 4: and never a drawing of lib/picture-rules-r4.js askPics — a round orange fruit, a picture named otherwise)
    const ask4 = require('../lib/picture-rules-r4.js').askPics(L);
    const expected = (data.items[L] || []).filter((it) => !retiredIn(R, it.theme + '/' + it.noun, L) && !letterOff(src.type, L, it.answer) && !ask4[it.theme + '/' + it.noun]).map((it) => it.theme + '/' + it.noun);
    for (const lv of [1, 2, 3]) for (let s = 1; s <= seeds; s++) for (const mode of ['print', 'key', 'screen']) {
      const ctx = () => ({ rng: makeRng('k221|' + L + '|' + lv + '|' + s), variant: 1, ...(mode === 'key' ? { answerKey: true } : mode === 'screen' ? { screen: true } : {}) });
      let r;
      try { r = await now.build({ theme: null, difficulty: lv, locale: L, unit: null }, ctx()); } catch (e) { f.push(`R2 ${L} L${lv} #${s}: no page (${e.message})`); continue; }
      pages++;
      const html = r.bodyHtml;
      if (mode === 'print') for (const m of html.matchAll(/themes-512\/([^"]+)@3x\.webp/g)) seenPics.add(decodeURIComponent(m[1]));
      for (const m of marks) if (html.includes(m.src) || html.includes(m.k + '@')) f.push(`R1 ${L} L${lv} #${s} ${mode}: the retired ${m.k} is on the page`);
      for (const a of SPELLING_ONLY[L] || []) if (html.includes(`data-lit-answer="${a}"`)) f.push(`R1 ${L} L${lv} #${s} ${mode}: a card asks for ${a}`);
      const cards = (html.match(/class="lit-sm-card"/g) || []).length, want = Math.min(now.difficulty[lv].n, (data.items[L] || []).length);
      if (cards !== want) f.push(`R2 ${L} L${lv} #${s}: ${cards} cards, the level asks for ${want}`);
      if (/data-lit-answer=""/.test(html)) f.push(`R2 ${L} L${lv} #${s}: a card without its letter`);
      if (!listHeld) {
        let o; try { o = await old.build({ theme: null, difficulty: lv, locale: L, unit: null }, ctx()); } catch (e) { o = null; }
        if (!o || o.bodyHtml !== html) f.push(`R3 ${L} L${lv} #${s} ${mode}: the list held no retired picture but the page changed`);
      }
    }
    // R7: over the seeds, every picture the locale may draw is drawn, and nothing else (seeds >= 10)
    if (seeds >= 10) { for (const k of expected) if (!seenPics.has(k)) f.push(`R7 ${L}: ${k} may be drawn but no page drew it (${seeds} seeds)`); for (const k of seenPics) if (!expected.includes(k)) f.push(`R7 ${L}: ${k} drawn but not in the pool`); }
  }
  load(REAL);
  return { f, pages, typeLoaded: type };
}

(async () => {
  let fails = 0, killed = 0, poisons = 0;
  const run = async (src, seeds) => { const { type, data } = load(src); const fd = checkData(src, type, data); const { f, pages } = await checkPages(src, seeds); return { f: fd.concat(f), pages }; };
  const real = await run(REAL, SEEDS);
  console.log(`K-221: ${real.pages} pages (11 locales × 3 levels × ${SEEDS} seeds × print/key/screen), ${checkData.drawable} drawable pictures checked against the refusal lists, ${real.f.length} faults`);
  for (const x of real.f.slice(0, 20)) console.log('  FAIL ' + x);
  fails += real.f.length;
  const withItems = (extra) => { const d = JSON.parse(REAL.data); d.items.de.push(...extra); return JSON.stringify(d); };
  const GLASS = { theme: 'around the house', noun: 'glass', key: 'glass', word: 'Glas', answer: 'G' };
  const JEEP = { theme: 'vehicles', noun: 'jeep', key: 'jeep', word: 'Jeep', answer: 'J' };
  const LAMB = { theme: 'easter', noun: 'lamb', key: 'lamb', word: 'Lamm', answer: 'L' };
  // (live fix round 7: the jeep and the wine glass are now refused by the shared rules too — named otherwise, asked on every naming
  // page — so they no longer show what the TYPE's own retire list does; the ball is retired for de by the type alone: P2 / P3)
  const BALL = { theme: 'toys', noun: 'ball', key: 'ball', word: 'Ball', answer: 'B' };
  // (live fix round 8: R11-2 refuses the soccer ball by the shared rules in de as well; the picture retired by the type alone is now the
  // de bird, «Vogel» — V heard as /f/)
  const BIRD = { theme: 'Things That Fly', noun: 'bird', key: 'bird', word: 'Vogel', answer: 'V' };
  const unRetire = (t, k) => t.replace(new RegExp(`\\n    '${k.replace('/', '\\/')}': \\{[^\\n]*\\},?`), '');
  const P = [
    ['P1 the wine glass back and un-retired', { ...REAL, data: withItems([GLASS]), type: unRetire(REAL.type, 'around the house/glass') }, /A2 de around the house\/glass|R1 de .*around the house\/glass/],
    ['P2 the bird back, the type retiring nothing', { ...REAL, data: withItems([BIRD]), type: REAL.type.replace(/retired: \{[\s\S]*?\n  \},/, 'retired: {},') }, /R1 de .*Things That Fly\/bird/],
    ['P3 the factory without its filter', { ...REAL, data: withItems([GLASS, JEEP, BALL, BIRD]), factory: REAL.factory.replace(FILTER, '') }, /R1 de .*(around the house\/glass|vehicles\/jeep|toys\/ball|Things That Fly\/bird)/],
    ['P4 a retired entry without why', { ...REAL, type: REAL.type.replace(/why: 'a jeep[^']*' /, '') }, /A1 vehicles\/jeep: retired without at \+ why/],
    ['P5 the builder without RETIRED_PICS', { ...REAL, builder: REAL.builder.replace(' || RETIRED_PICS.has(theme + \'/\' + noun)', '') }, /A1 the bank builder has no RETIRED_PICS/],
    ['P6 a factory dropping one more picture', { ...REAL, factory: REAL.factory.replace(FILTER, FILTER + '.slice(1)') }, /R3 |R7 .*no page drew it/],
    ['P7 the lamb in the de list', { ...REAL, data: withItems([LAMB]) }, /A2 de easter\/lamb/],
    // REVIEW-2: the da ship un-retired → A1 + R1; the ship retired in every language → A4; the factory ignoring `locales`
    // (retiring everywhere) → A4 is data-only, so this one must show as a changed page of a language that keeps the ship → R3;
    // Vogelhaus un-retired → A5 + R1 (a card asking for V)
    ['P8 the da ship un-retired', { ...REAL, type: REAL.type.replace("locales: ['da', 'fi', 'no', 'it'], why: 'a ship", "locales: ['fi', 'no', 'it'], why: 'a ship") }, /A1 da beach\/boat is not retired|R1 da .*beach\/boat/],
    ['P9 the ship retired in every language', { ...REAL, type: REAL.type.replace("locales: ['da', 'fi', 'no', 'it'], why: 'a ship", "why: 'a ship") }, /A4 beach\/boat: retired in every language/],
    ['P10 a factory ignoring the locales', { ...REAL, factory: REAL.factory.replace('(!r.locales || r.locales.includes(locale))', 'true') }, /R3 (en|sv|es|fr|it|pt|nl|no) |R7 .*no page drew it/],
    ['P11 Vogelhaus un-retired', { ...REAL, type: unRetire(REAL.type, 'spring/birdhouse') }, /A5 de Vogelhaus|R1 de .*asks for V/],
    ['P13 es honey un-retired (REVIEW-4-SIBLINGS)', { ...REAL, type: unRetire(REAL.type, 'breakfast/honey') }, /^A1 es breakfast\/honey is not retired/],
  ];
  for (const [name, src, re] of P) {
    poisons++;
    // a poison whose edit no longer matches the source would test nothing: refuse it
    if (['data', 'factory', 'type', 'builder'].every((k) => src[k] === REAL[k])) { fails++; console.log('  POISON ' + name + ' changed nothing (its needle is gone)'); continue; }
    let r; try { r = await run(src, 20); } catch (e) { r = { f: ['THREW ' + e.message] }; }
    const hit = r.f.some((x) => re.test(x));
    if (hit) killed++; else { fails++; console.log(`  POISON ${name} survived: ${r.f.slice(0, 3).join(' | ') || 'no fault'}`); }
  }
  {
    const r = await run({ ...REAL, data: withItems([GLASS, JEEP]) }, 4);
    if (r.f.length) { fails++; console.log('  MUST-PASS PASS1 failed: ' + r.f.slice(0, 3).join(' | ')); } else console.log('  MUST-PASS PASS1 ok (both pictures in the list, the filter keeps them off every page)');
  }
  load(REAL);
  console.log(`poisons ${killed}/${poisons} killed`);
  console.log(fails ? `FAIL (${fails})` : 'PASS');
  process.exit(fails ? 1 : 0);
})();

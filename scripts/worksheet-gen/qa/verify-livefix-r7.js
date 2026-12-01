#!/usr/bin/env node
/**
 * Live fix round 7 (2026-12-01, the native re-check of round 6, REVIEW-7): one gate for the source fixes, every check poisoned
 * (each poison must FAIL on its own check; the real source must PASS).
 *
 *   C26 the letter of the week (K-317 family): a word in which the page's letter is NOT HEARD where the page looks
 *       (data/literacy/unheard-letters.json — fr «loup» on the hidden-p page, en «pie, tie, blue, bear» on the E pages,
 *       es «higo», da/no «hval», no «hund» …) is swapped off the page; a page that drew none keeps its draw byte for byte
 *   C27 article pages (lib/picture-rules-r4.js articlePic + lib/picture-rules-r7-data.js article): unnamed, never a drawing a
 *       child names with a word of another article (sv sink, notebook; it smoothie; fr sneaker, torch, scale, skateboard; nl
 *       whistle, baguette, bun; de jam, turnip, turkey, croissant (two genders); no/da candy; pt guitar); on every article page
 *       never a pair, a bunch or a mass noun (the winged heart, the basket of apples, glue, paper, jam, toast, sunscreen)
 *   C28 naming pages (askPics + r7 ask): never unnamed a drawing a child names with a word of another first letter (sv
 *       lemonade, foal, swallow, puddle, folder, phlox, the colour drops; de notebook, daffodil, turkey; es-MX toilet,
 *       bookshelf) — the pools and the reviewer's pages
 *   C29 drawings named otherwise, printed or asked (NAMED_PIC round 7): the giant blueberry, the winged heart / egg, the
 *       fruit trees, the football helmet, a ball printed with the name of its game, the es-MX Vespa, the cardinal in
 *       Europe, sv «jumpsuit», «snödräkt», «sweatshirt», da «sweatshirt»
 *   C30 look-alikes never two on one sheet (the round orange fruits, «brev» / «kuvert», the two tops, the overalls, the sofas,
 *       the toucan beside the hornbill … ) — the card sheets and, new, the article pages
 *   C31 article borrowing from the page's own NARROW kind (birds from birds, dinosaurs from dinosaurs, sweets and bakery from
 *       sweets and bakery, furniture from furniture …); a theme the refusals left smaller than a page borrows up to one page
 *   C32 the German Fibel O hunt: Opa and Oma, never the octopus («Krake», «Tintenfisch»)
 *
 *   node scripts/worksheet-gen/qa/verify-livefix-r7.js             (real + every poison, each in its own process)
 *   node scripts/worksheet-gen/qa/verify-livefix-r7.js --poison=P1  (one poisoned run: exits 1 when the poison is caught)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const Module = require('module');
const { execFileSync } = require('child_process');
const WG = path.resolve(__dirname, '..');
const F = (p) => path.join(WG, p);
const POISONS = {
  P1: [F('types/k/K-317-letter-of-the-week.js'), (s) => s.replace("  return m === 'all' || (m === 'initial' && where === 'initial');", '  return false;'), /^C26 /],
  P2: [F('lib/picture-rules-r4.js'), (s) => s.replace("  if (a7 && (a7[0] === 'A' || !named)) return true;\n", ''), /^C27 /],
  P3: [F('lib/picture-rules-r4.js'), (s) => s.replace("      if (!why && askR7(t, n, loc)) why = R7D.why[R7D.ask[(t + '/' + n).toLowerCase()][0]] + ' (round 7)';\n", ''), /^C28 /],
  P4: [F('lib/picture-rules-r4.js'), (s) => s.replace("  'fruits/blueberry': SEVEN(ALL,", "  'fruits/blueberry-off': SEVEN(ALL,"), /^C29 /],
  P5: [F('lib/picture-rules-r4.js'), (s) => s.replace("  { id: 'roundorange', keys: ['orange', 'clementine', 'peach', 'apricot', 'nectarine', 'persimmon', 'mango', 'grapefruit'], locales: null },\n", ''), /^C30 /],
  P6: [F('types/k/K-288-articles.js'), (s) => s.replace('      if (clash7) {', '      if (false) {'), /^C30 /],
  P7: [F('lib/picture-rules-r4.js'), (s) => s.replace("  birds: ['birds', 'birds 2', 'birds bw', 'birds bw 2'],\n", ''), /^C31 /],
  P8: [F('data/literacy/fibel-de.js'), (s) => s.replace("pool: ['Opa', 'Oma'] },", "pool: ['Oktopus', 'Oma'] },"), /^C32 /],
  P9: [F('lib/picture-rules-r4.js'), (s) => s.replace("DUAL_GENDER.de.push('croissant');", ''), /^C27 /],
  P11: [F('types/_shared/lit-sound-match.js'), (s) => s.replace('        if (R4c.sheetClash(chosen.map(kOf), L2)) {', '        if (false) {'), /^C30 /],
  P12: [F('types/k/K-317-letter-of-the-week.js'), (s) => s.replace('{ named: true, clash: true });', '{ named: true });'), /^C30 /],
  P13: [F('lib/b2-common.js'), (s) => s.replace('const loadVocab = () => platform.vocab();', "const loadVocab = () => { const v = platform.vocab(); v.santa = { ...v.santa, da: ['Julemanden', 'Julemandene', 'n'] }; return v; };"), /^C33 /],
  P14: [F('lib/load-types.js'), (s) => s.split('wrapInPlace(require(').join('((x) => x)(require('), /^C34 /],
  P15: [F('lib/picture-rules-r4.js'), (s) => s.replace("  'around the house/glass': SEVEN(ALL,", "  'around the house/glass-off': SEVEN(ALL,"), /^C33 /],
  P16: [F('lib/picture-rules-r4.js'), (s) => s.replace("  'toys bw 2/guitar': SEVEN(['pt'],", "  'toys bw 2/guitar-off': SEVEN(['pt'],"), /^C29 /],
  P17: [F('lib/picture-rules-r7-data.js'), (s) => s.replace(/"vehicles\/excavator":"[UD]\|\d+",?/g, ''), /^C27 /],
  P18: [F('lib/picture-rules-r4.js'), (s) => s.replace("(a7[0] !== 'D' || level === 3)", 'true'), /^C27 /],
  P10: [F('types/k/K-317-letter-of-the-week.js'), (s) => s.replace("    _uRead = face === 'word-hunt' || (face === 'positions' && (unheardMap()._readPositions || []).includes(_uLoc));\n", '    _uRead = false;\n'), /^C26 fr K-326 \(read the word\)/],
};
const poisonArg = (process.argv.find((a) => a.startsWith('--poison=')) || '').slice(9) || null;
function installPatched(file, fn) {
  const src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const out = fn(src);
  if (out === src) throw new Error('poison needle gone: ' + path.basename(file));
  const m = new Module(file, module); m.filename = file; m.paths = Module._nodeModulePaths(path.dirname(file));
  m._compile(out, file); m.loaded = true; require.cache[file] = m;
}
if (poisonArg && POISONS[poisonArg]) installPatched(POISONS[poisonArg][0], POISONS[poisonArg][1]);

const { loadType } = require(F('lib/load-types.js'));
const { makeRng, instanceSeed } = require(F('lib/rng.js'));
const { enumerate } = require(F('enumerate.js'));
const R4 = require(F('lib/picture-rules-r4.js'));
const B2 = require(F('lib/b2-common.js'));
const RS = require(F('image-cache/resolve.js'));
const M = RS.manifest();
const V = B2.vocab();
const U = JSON.parse(fs.readFileSync(F('data/literacy/unheard-letters.json'), 'utf8'));
const picsOf = (html) => [...new Set([...String(html).matchAll(/themes-512\/([^"@]+)@/g)].map((m) => decodeURIComponent(m[1])))];
const allHtml = (b) => b.bodyHtml + (b.extraPages || []).map((x) => x.bodyHtml).join('');
const text = (h) => String(h).replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/\s+/g, ' ').toLowerCase();
const keyOf = (p) => { const i = p.lastIndexOf('/'); const t = M.themes[p.slice(0, i)]; const e = t && t.nouns[p.slice(i + 1)]; return e ? String(e.vocabKey).toLowerCase() : null; };
// (round 8) a look-alike fault on a built page = a MUST group: the SHOULD groups (new draws avoid them; a live page is not listed for
// them) and the REVIEW-9 category groups (the word «bird» beside a bird: a fault on the word-to-picture page only, checked by
// verify-livefix-r8.js C37) are not; a page built through the SHOULD fallback (lib/should-fallback.js) is read with the should
// refusals lifted — the measurement, never the rules, changes
const SF = require(F('lib/should-fallback.js'));
function mustClash(keys, loc) {
  const ks = new Set([...keys].map((k) => String(k).toLowerCase()));
  for (const g of R4.SHEET_GROUPS) {
    if (g.should || /^r9h-/.test(String(g.id)) || (g.locales && !g.locales.includes(loc))) continue;
    const hit = g.keys.filter((k) => ks.has(k));
    if (g.pairWith ? (hit.includes(g.pairWith) && hit.length > 1) : hit.length > 1) return g.id;
  }
  return null;
}
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const printed = (kk, loc, html) => { const e = V[kk] && V[kk][loc]; const ws = e ? [e[0], e[1]].filter(Boolean).map((w) => String(w).toLowerCase()) : []; return ws.some((w) => w.length > 1 && new RegExp('(?<!\\p{L})' + [...w].map(reEsc).join('[\\s·‧•|\\-]*') + '(?!\\p{L})', 'u').test(html)); };
const shortOf = (id) => String(id).replace(/[^a-z0-9]/gi, '').replace(/^wave0*/i, 'w');
let _waves = null;
function waves() {
  if (_waves) return _waves;
  _waves = [];
  for (const f of fs.readdirSync(F('waves')).filter((x) => x.endsWith('.json') && !x.startsWith('_'))) { try { _waves.push(JSON.parse(fs.readFileSync(F('waves/' + f), 'utf8'))); } catch (e) { /* */ } }
  return _waves;
}
/** a live (or new) deck rebuilt from its wave, as the publish path finds it */
async function liveBuild(deckId) {
  const ws = deckId.split('-')[1];
  for (const w of waves()) {
    if (shortOf(w.id) !== ws) continue;
    const it = enumerate(w).instances.find((x) => x.deckId === deckId);
    if (!it) continue;
    const seed = instanceSeed({ typeId: it.typeId, theme: it.cacheTheme, difficulty: it.difficulty, seedEpoch: w.seedEpoch || 1, variant: it.seedVariant || it.variant, unit: it.unit || null });
    try { return await loadType(it.typeId).build({ theme: it.cacheTheme, difficulty: it.difficulty, locale: it.locale, unit: it.unit || null }, { rng: makeRng(seed), variant: it.variant || 1, ...(it.seedVariant ? { seedVariant: it.seedVariant } : {}) }); } catch (e) { return { err: String(e.message || e) }; }
  }
  return { err: 'no wave' };
}
// (filled at "source free" from r7/classified7 + the reviewer's pages: [deckId, loc, check, expected 'built'|'held'])
const PAGES = require(path.join(__dirname, 'verify-livefix-r7.pages.json'));

async function checks() {
  const f = [];
  const want = poisonArg ? String(POISONS[poisonArg][2]).match(/C\d+/)[0] : null;   // a poisoned run rebuilds only its own check's pages
  // C29 — the pools never offer a drawing named otherwise in its languages
  {
    let n = 0;
    for (const [k, e] of Object.entries(R4.NAMED_PIC)) {
      const th = Object.keys(M.themes).find((t) => t.toLowerCase() === k.slice(0, k.lastIndexOf('/'))), noun = k.slice(k.lastIndexOf('/') + 1);
      if (!th) continue;
      for (const L of e.locales) { n++; if (B2.entriesFor(th, L).some((x) => x.noun === noun)) f.push(`C29 ${L}: the ${k} drawing (named otherwise) is still in the ${th} pool`); }
    }
    if (n < 300) f.push(`C29 only ${n} named-otherwise drawing × language pairs checked (vacuous)`);
    if (!B2.entriesFor('fruits', 'sv').some((x) => x.noun === 'apple')) f.push('C29 sv fruits lost the apple (over-refusal)');
    // (the reviewers' drawings by name: the giant blueberry everywhere, the pt-BR electric guitars, the wine glass)
    for (const L of ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi']) if (B2.entriesFor('fruits', L).some((x) => x.noun === 'blueberry')) f.push(`C29 ${L}: the giant blueberry is still in the fruits pool`);
    for (const t of ['toys bw 2', 'toys bw', 'objects bw']) { const T = Object.keys(M.themes).find((x) => x.toLowerCase() === t); if (T && B2.entriesFor(T, 'pt').some((x) => x.noun === 'guitar')) f.push(`C29 pt: the electric guitar («a guitarra», printed «violão») is still in the ${t} pool`); }
    if (!B2.entriesFor('music', 'pt').some((x) => x.noun === 'guitar')) f.push('C29 pt music lost the acoustic guitar (over-refusal: «o violão» is right there)');
  }
  // C27 / C28 — the rules themselves (the reviewer's drawings, each in its language)
  {
    const art = [['around the house', 'sink', 'sv'], ['household bw', 'sink', 'sv'], ['education bw', 'notebook', 'sv'], ['breakfast', 'smoothie', 'it'], ['sports bw', 'scale', 'fr'],
      ['sports bw', 'whistle', 'nl'], ['bakery', 'baguette', 'nl'], ['breakfast', 'jam', 'de'], ['vegetables bw 2', 'turnip', 'de'], ['dessert bw', 'candy', 'no'], ['dessert bw', 'candy', 'da'], ['toys bw 2', 'guitar', 'pt']];
    for (const [t, n, L] of art) { const T = Object.keys(M.themes).find((x) => x.toLowerCase() === t); if (!T || !M.themes[T].nouns[n]) { f.push(`C27 no drawing ${t}/${n} (vacuous)`); continue; } if (!R4.articlePic(T, n, L, false)) f.push(`C27 ${L}: ${t}/${n} is not refused on an unnamed article page`); }
    for (const [t, n, L] of [['valentine bw', 'heart', 'sv'], ['classroom', 'glue', 'en'], ['thanksgivinng', 'apple', 'en']]) { const T = Object.keys(M.themes).find((x) => x.toLowerCase() === t); if (T && !R4.articlePic(T, n, L, true)) f.push(`C27 ${L}: ${t}/${n} (a pair / a bunch / a mass noun) is not refused with its word printed`); }
    if (!R4.DUAL_GENDER.de.includes('croissant')) f.push('C27 de: «Croissant» is not a two-gender word');
    // the article by the other name: «an iguana» / «a lizard», «der Stier» / «die Kuh», unnamed; in it among il / lo / la / l'
    // only (the level-3 pages): «l'escavatore» / «il bulldozer», «l'iguana» / «la lucertola» — never on the il / la pages, where
    // both take one article (the round-6 native ruling: «la melagrana» / «la mela» / «l'arancia»), nor where es «la cortina» /
    // «la ventana» share theirs
    for (const [t, n] of [['vehicles', 'excavator'], ['animals', 'iguana']]) { const T = Object.keys(M.themes).find((x) => x.toLowerCase() === t); if (!T || !M.themes[T].nouns[n]) { f.push(`C27 no drawing ${t}/${n} (vacuous)`); continue; } if (!R4.articlePic(T, n, 'it', false, 3)) f.push(`C27 it level 3: ${t}/${n} (another article among il / lo / la / l') is not refused unnamed`); if (R4.articlePic(T, n, 'it', false, 2)) f.push(`C27 it level 2: ${t}/${n} is refused on the il / la pages (over-refusal: one article there)`); }
    for (const [t, n, L] of [['fruits bw', 'pomegranate', 'it'], ['household bw', 'curtain', 'es']]) { const T = Object.keys(M.themes).find((x) => x.toLowerCase() === t); if (T && R4.articlePic(T, n, L, false, 2)) f.push(`C27 ${L}: ${t}/${n} refused on an article page though its other name takes the same article (over-refusal)`); }
    for (const [t, n, L] of [['animals', 'iguana', 'en'], ['animals bw', 'bull', 'de']]) { const T = Object.keys(M.themes).find((x) => x.toLowerCase() === t); if (!T || !M.themes[T].nouns[n]) { f.push(`C27 no drawing ${t}/${n} (vacuous)`); continue; } if (!R4.articlePic(T, n, L, false)) f.push(`C27 ${L}: ${t}/${n} (its other name takes another article) is not refused on an unnamed article page`); if (R4.articlePic(T, n, L, true) && !R4.namedPic(T, n, L)) f.push(`C27 ${L}: ${t}/${n} is refused with its word printed (over-refusal)`); }
    const ask = [['4th of July', 'lemonade', 'sv'], ['farm animals', 'foal', 'sv'], ['birds 2', 'swallow', 'sv'], ['spring', 'puddle', 'sv'], ['classroom', 'folder', 'sv'], ['flowers', 'phlox', 'sv'],
      ['colors', 'red', 'sv'], ['classroom', 'notebook', 'de'], ['flowers', 'daffodil', 'de'], ['farm animals', 'turkey', 'de'], ['around the house', 'toilet', 'es'], ['around the house', 'bookshelf', 'es']];
    for (const [t, n, L] of ask) { const T = Object.keys(M.themes).find((x) => x.toLowerCase() === t.toLowerCase()); if (!T) { f.push(`C28 no theme ${t}`); continue; } if (!R4.askPics(L)[T + '/' + n]) f.push(`C28 ${L}: ${t}/${n} is not refused where the child names it`); }
    if (R4.askPics('en')['vehicles/taxi']) f.push('C28 en: the yellow taxi with its sign is refused (over-refusal)');
  }
  // C30 SWEEP — the look-alike rule on fresh draws (REVIEW-8 «all»): the article pages, the letter week, the sound boxes, the
  // sound and sort pages — every instance of each type, three seed copies each; a page holding two of one group fails
  if (!want || want === 'C30') {
    const TYPES = ['K-307', 'K-306', 'K-288', 'K-317', 'K-325', 'K-328', 'K-318', 'K-329', 'G1-312', 'K-221', 'K-226', 'K-227', 'K-233', 'K-228', 'K-234'];
    const seen = {}, built = {};
    for (const w of waves()) {
      let inst; try { inst = enumerate(w).instances; } catch (e) { continue; }
      for (const it of inst) {
        if (!TYPES.includes(it.typeId)) continue;
        if ((seen[it.typeId] = (seen[it.typeId] || 0) + 1) > 120) continue;
        const spec = loadType(it.typeId);
        for (const ep of [701, 702, 703]) {
          const seed = instanceSeed({ typeId: it.typeId, theme: it.cacheTheme, difficulty: it.difficulty, seedEpoch: ep, variant: it.seedVariant || it.variant, unit: it.unit || null });
          let b; try { b = await spec.build({ theme: it.cacheTheme, difficulty: it.difficulty, locale: it.locale, unit: it.unit || null }, { rng: makeRng(seed), variant: it.variant || 1, ...(it.seedVariant ? { seedVariant: it.seedVariant } : {}) }); } catch (e) { continue; }
          built[it.typeId] = (built[it.typeId] || 0) + 1;
          const keys = picsOf(allHtml(b)).map(keyOf).filter(Boolean), loc = String(it.locale).slice(0, 2);
          const g = SF.readAs(b, () => mustClash(new Set(keys), loc));
          if (g) f.push(`C30 ${loc} ${it.typeId} ${it.deckId} (seed copy ${ep}): two look-alikes (${g})`);
        }
      }
    }
    for (const t of TYPES) if ((built[t] || 0) < 30) f.push(`C30 the sweep built only ${built[t] || 0} ${t} pages (vacuous)`);
    // the sound pages' own swap (types/_shared/lit-sound-match.js): the live lists rarely hold two of a group the named rule leaves,
    // so a synthetic list does — a look-alike pair (live in sv) among ten other pictures, a page of eight drawn forty times
    {
      const { makeLitSoundMatch } = require(F('types/_shared/lit-sound-match.js'));
      const ask = R4.askPics('sv'), inGroup = new Set(R4.SHEET_GROUPS.flatMap((g) => g.keys));
      const draw = (t, n) => ({ theme: t, noun: n, key: String(M.themes[t].nouns[n].vocabKey).toLowerCase(), word: n, answer: '1' });
      let pair = null;
      for (const g of R4.SHEET_GROUPS.filter((x) => !x.pairWith && !x.locales)) {
        const found = [];
        for (const t of Object.keys(M.themes)) { if (/bw/i.test(t)) continue; for (const [n, e] of Object.entries(M.themes[t].nouns)) { const k = String(e.vocabKey || '').toLowerCase(); if (g.keys.includes(k) && !ask[t + '/' + n] && !R4.namedPic(t, n, 'sv', k) && !found.some((x) => x.key === k)) found.push(draw(t, n)); } }
        if (found.length >= 2) { pair = found.slice(0, 2); break; }
      }
      const fill = Object.keys(M.themes.animals.nouns).filter((n) => { const k = String(M.themes.animals.nouns[n].vocabKey || '').toLowerCase(); return k && !inGroup.has(k) && !ask['animals/' + n]; }).slice(0, 10).map((n) => draw('animals', n));
      if (!pair || fill.length < 10) f.push('C30 no synthetic sound list (vacuous)');
      else {
        const spec = makeLitSoundMatch({ id: 'C30-SYNTH', slug: 'c30-synth', mode: 'syllable-count', data: { items: { sv: [...pair, ...fill] } }, i18n: { en: { title: 't', instruction: 't' } } });
        let both = 0, n = 0;
        for (let s = 1; s <= 40; s++) {
          let b; try { b = await spec.build({ theme: null, difficulty: 2, locale: 'sv', unit: null }, { rng: makeRng('c30-synth-' + s), variant: 1 }); } catch (e) { continue; }
          n++;
          const keys = picsOf(allHtml(b)).map(keyOf).filter(Boolean);
          if (pair.every((x) => keys.includes(x.key))) both++;
        }
        if (n < 30) f.push(`C30 the synthetic sound list built only ${n} pages (vacuous)`);
        if (both) f.push(`C30 sv sound page (synthetic list, ${pair.map((x) => x.theme + '/' + x.noun).join(' + ')}): both look-alikes on ${both} of ${n} pages`);
      }
    }
  }
  // C30 / C31 — the rules
  {
    if (R4.sheetClash(['grapefruit', 'nectarine'], 'no') !== 'roundorange') f.push('C30 no: grapefruit + nectarine is not a look-alike pair');
    if (R4.sheetClash(['envelope', 'letter'], 'sv') !== 'envelope') f.push('C30 sv: «brev» + «kuvert» is not a look-alike pair');
    if (R4.sheetClash(['sofa', 'couch'], 'fr') !== 'sofa') f.push('C30 fr: sofa + couch is not a look-alike pair');
    if (R4.sheetClash(['toucan', 'hornbill'], 'pt') !== 'toucan') f.push('C30 pt: toucan + hornbill is not a look-alike pair');
    const all = Object.keys(M.themes);
    const birds = R4.borrowThemes('birds', all);
    if (birds.some((t) => !/^birds/i.test(t)) || !birds.length) f.push('C31 a birds page borrows from ' + birds.join(', '));
    if (R4.borrowThemes('dinosaurs', all).some((t) => !/^dinosaurs/i.test(t))) f.push('C31 a dinosaurs page borrows outside the dinosaurs');
    if (R4.borrowThemes('furniture', all).some((t) => !/^furniture/i.test(t))) f.push('C31 a furniture page borrows outside furniture');
    if (R4.borrowOk('desserts and sweets', 'parsnip') || R4.borrowOk('bakery', 'onion')) f.push('C31 a sweets / bakery page may borrow a vegetable');
    if (R4.borrowOk('toys', 'cactus')) f.push('C31 a toys page may borrow the cactus');
  }
  // C33 — REVIEW-8 (the native read of the pool sheets): the classes in every language, the drawings named otherwise everywhere,
  // the two-gender words, the word forms, the look-alike groups
  if (!want || want === 'C33') {
    const ALLL = ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi'];
    const askAll = [['around the house', 'oven'], ['around the house', 'sink'], ['spring', 'rain'], ['At the Supermarket', 'butter'], ['vegetables', 'cabbage'], ['vehicles', 'ship'], ['hospital', 'bandage'], ['christmas', 'chimney'], ['body parts', 'heel'], ['body parts', 'thumb']];
    for (const [t, n] of askAll) { const T = Object.keys(M.themes).find((x) => x.toLowerCase() === t.toLowerCase()); if (!T || !M.themes[T].nouns[n]) { f.push(`C33 no drawing ${t}/${n} (vacuous)`); continue; } for (const L of ALLL) if (!R4.askPics(L)[T + '/' + n]) f.push(`C33 ${L}: ${t}/${n} is not refused on a naming page (REVIEW-8 class)`); }
    for (const L of ALLL) for (const [t, n] of [['breakfast', 'jam'], ['beach bw 2', 'cocktail']]) { const T = Object.keys(M.themes).find((x) => x.toLowerCase() === t); if (T && M.themes[T].nouns[n] && !R4.articlePic(T, n, L, false)) f.push(`C33 ${L}: ${t}/${n} (a liquid in a container) is not refused on an unnamed article page`); }
    for (const k of ['around the house/glass', 'farm animals bw/antelope', 'valentine bw 2/diamond']) if (!R4.NAMED_PIC[k] || R4.NAMED_PIC[k].locales.length !== 11) f.push(`C33 ${k} is not named otherwise in every language`);
    // the dungarees «jumpsuit»: named otherwise everywhere but pt-BR «macacão» and fi «haalari», which ARE the dungarees
    { const j = R4.NAMED_PIC['clothing/jumpsuit']; const want = ALLL.filter((l) => l !== 'pt' && l !== 'fi'); if (!j || want.some((l) => !j.locales.includes(l))) f.push('C33 the dungarees «jumpsuit» are not named otherwise in ' + want.filter((l) => !j || !j.locales.includes(l)).join(', ')); if (j && (j.locales.includes('pt') || j.locales.includes('fi'))) f.push('C33 the dungarees are refused in pt / fi, where «macacão» / «haalari» is right (over-refusal)'); }
    if (!R4.DUAL_GENDER.es.includes('macaw') || !R4.DUAL_GENDER.de.includes('sock')) f.push('C33 es «guacamaya» / de «Socken»: not two-gender words');
    if (V.santa.da[0] !== 'Julemand' || V['santa-claus'].da[0] !== 'Julemand' || V.santa.no[0] !== 'Julenisse' || V.earmuffs.fi[0] !== 'Korvalaput' || V.earmuffs.fi[1] !== 'Korvalaput') f.push('C33 a word form is not fixed in the vocabulary (da Julemand, no Julenisse, fi Korvalaput — the plural-only form of REVIEW-9, which superseded the «Korvalappu» of round 7)');
    for (const [a, b] of [['cup', 'mug'], ['bee', 'wasp'], ['eagle', 'falcon'], ['ship', 'ferry'], ['carpet', 'rug']]) if (!R4.sheetClash([a, b], 'sv')) f.push(`C33 ${a} / ${b} is not a look-alike pair`);
  }
  // C34 — the pages fixed in place at a smaller grid (data/literacy/in-place-grid.json) build at that grid
  if (!want || want === 'C34') {
    const IPG = require(F('data/literacy/in-place-grid.json'));
    const ks = Object.keys(IPG);
    if (ks.length < 50) f.push(`C34 only ${ks.length} in-place pages (vacuous)`);
    for (const k of ks.slice(0, 40)) {
      const [id, loc, theme, d, unit, variant, seedVariant] = k.split('|');
      const rec = [...PAGES].find((x) => x[0] && x[1] === loc && x[2] === 'C34' && x[5] === k);
      const deck = rec ? rec[0] : null;
      if (!deck) continue;
      const b = await liveBuild(deck);
      if (b.err) f.push(`C34 ${loc} ${deck}: does not build at its in-place grid: ${b.err.slice(0, 100)}`);
    }
    if (!PAGES.some((x) => x[2] === 'C34')) f.push('C34 no in-place page in the page list (vacuous)');
  }
  // C32 — the Fibel data
  {
    const FB = require(F('data/literacy/fibel-de.js'));
    let oHunts = 0;
    for (const st of FB.STAGES) for (const t of ((st && st.hunt && st.hunt.targets) || [])) { if (t.id === 'o') oHunts++; if ((t.pool || []).includes('Oktopus')) f.push(`C32 Fibel stage ${st.n}: the ${t.id} hunt still holds «Oktopus»`); }
    if (!oHunts) f.push('C32 no Fibel O hunt found (vacuous)');
  }
  // the pages (reviewer + every page round 7 lists): each built page never shows what its check forbids; a held page still refuses
  let keepDeaf = 0, keepPages = 0;
  for (const [deckId, loc, chk, expect, words] of PAGES) {
    if (want && chk.replace('keep', '') !== want) continue;
    if (chk === 'C34') continue;   // (checked above)
    const b = await liveBuild(deckId);
    if (b.err) { if (expect !== 'held') f.push(`${chk} ${loc} ${deckId}: does not build: ${b.err.slice(0, 120)}`); continue; }
    if (expect === 'held') { f.push(`${chk} ${loc} ${deckId}: builds, but the list holds it`); continue; }
    const html = allHtml(b), t = text(html), pics = picsOf(html);
    if (chk === 'C26keep') {
      const mm = b.meta || {};
      keepDeaf += (mm.words || []).filter((w) => { const m = (((U.fr || {})[mm.letter]) || {})[w]; return m === 'all' || m === 'initial'; }).length;
      keepPages++;
      continue;
    }
    if (chk === 'C26') {
      const mm = b.meta || {};
      const L = mm.letter, deaf = (w, where) => { const m = (((U[loc] || {})[L]) || {})[w]; return m === 'all' || (m === 'initial' && where === 'initial'); };
      const bad = mm.face === 'positions' ? (mm.words || []).filter((w, j) => deaf(w, mm.positions[j] === 0 ? 'initial' : 'inner')) : (mm.hits || []).filter((w) => deaf(w, mm.scope === 'initial' ? 'initial' : 'inner'));
      if (bad.length) f.push(`C26 ${loc} ${deckId}: «${bad.join('», «')}» — the letter ${L} not heard where the page asks`);
      for (const w of words || []) if ((mm.hits || mm.words || []).includes(w)) f.push(`C26 ${loc} ${deckId}: still shows «${w}»`);
      continue;
    }
    for (const p of pics) {
      const i = p.lastIndexOf('/'), th = p.slice(0, i), nn = p.slice(i + 1), kk = keyOf(p);
      if (chk === 'C27' && SF.readAs(b, () => R4.articlePic(th, nn, loc, printed(kk, loc, t)))) f.push(`C27 ${loc} ${deckId}: shows ${p}`);
      if (chk === 'C28' && SF.readAs(b, () => R4.askPics(loc)[p]) && !printed(kk, loc, t)) f.push(`C28 ${loc} ${deckId}: shows ${p} unnamed`);
      if ((chk === 'C29' || chk === 'C28' || chk === 'C27') && SF.readAs(b, () => R4.namedPic(th, nn, loc, kk))) f.push(`C29 ${loc} ${deckId}: shows ${p} (named otherwise)`);
      if (chk === 'C32' && p === 'ocean life/octopus') f.push(`C32 ${loc} ${deckId}: the Fibel O hunt shows the octopus`);
    }
    if (chk === 'C30') { const g = SF.readAs(b, () => mustClash(new Set(pics.map(keyOf).filter(Boolean)), loc)); if (g) f.push(`C30 ${loc} ${deckId}: two look-alikes (${g})`); }
  }
  if ((!want || want === 'C26') && keepPages && !keepDeaf) f.push('C26 fr K-326 (read the word): ' + keepPages + ' pages keep no word whose letter is silent — the read-positions exemption is gone');
  if ((!want || want === 'C26') && !keepPages) f.push('C26 no fr K-326 page rebuilt (vacuous)');
  return f;
}

(async () => {
  if (poisonArg) {
    const fails = await checks();
    const want = POISONS[poisonArg][2];
    const hit = fails.filter((x) => want.test(x));
    console.log(`poison ${poisonArg}: ${hit.length ? 'CAUGHT' : 'NOT CAUGHT'} (${hit.length} / ${fails.length})${hit.length ? ' — ' + hit[0].slice(0, 140) : ''}`);
    process.exit(hit.length ? 1 : 0);
  }
  const fails = await checks();
  for (const x of fails) console.log('FAIL', x);
  let pOk = 0;
  for (const p of Object.keys(POISONS)) {
    let code = 0;
    try { execFileSync(process.execPath, [__filename, '--poison=' + p], { stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { code = e.status; }
    if (code === 1) pOk++; else console.log('POISON NOT CAUGHT', p);
  }
  console.log(`verify-livefix-r7: ${fails.length ? 'FAIL' : 'PASS'} (${fails.length} findings) · poisons caught ${pOk}/${Object.keys(POISONS).length}`);
  process.exit(fails.length || pOk !== Object.keys(POISONS).length ? 1 : 0);
})();

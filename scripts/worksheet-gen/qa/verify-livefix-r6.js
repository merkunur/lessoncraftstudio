#!/usr/bin/env node
/**
 * Live fix round 6 (2026-11-30, the native re-check of round 4, REVIEW-6): one gate for the source fixes, every check
 * poisoned (each poison must FAIL on its own check; the real source must PASS).
 *
 *   C17 drawings named otherwise (lib/picture-rules-r4.js NAMED_PIC, round 6): no shared pool offers them in their
 *       languages, and the live / new pages the reviewer named build without them
 *   C18 article pages (lib/picture-rules-r4.js articlePic): a bunch of balloons never on a singular page; a range never where
 *       the oven and stove words differ in gender; unnamed, the curtains-in-a-window, the black-and-white pomegranate and the
 *       es-MX beach chair never where another name takes another gender; two-gender and two-name words never
 *   C19 article borrowing only from the page's own kind (ruling 4): fruit from fruit, food from food, nothing on a theme of
 *       no kind
 *   C20 look-alikes never two on one sheet (goldfish / fish, parrot / macaw, toucan / hornbill, ship / boat / yacht,
 *       mouse / gerbil) — the K-324 card families and, through lib/ask-guard.js { clash }, the syllable, sentence and
 *       scene families
 *   C21 rhyming words (G1-309 and its faces): a drawing the rhyme lists name otherwise (data/literacy/named-otherwise.json)
 *       never stands unnamed — the manta ray «rocka»
 *   C22 Swedish pages: G1-729's example words on the teacher's page; the round orange never unnamed in the letter weeks; the
 *       letter-week teacher's page says how to use the names and names the write-row pictures; «bad» for «dop»; the
 *       solen ramsa sets «ror» in bold; the cloze frame «rund och orange och större än en mandarin»
 *   C23 French: the letter u only in words where it is heard; the le / la writing level never a noun that takes l'; the
 *       m-before-b/p set without the dove; German G1-684 «Oktopus» for the binder
 *
 *   node scripts/worksheet-gen/qa/verify-livefix-r6.js             (real + every poison, each in its own process)
 *   node scripts/worksheet-gen/qa/verify-livefix-r6.js --poison=P1  (one poisoned run: exits 1 when the poison is caught)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const Module = require('module');
const { execFileSync } = require('child_process');
const WG = path.resolve(__dirname, '..');
const F = (p) => path.join(WG, p);
const POISONS = {
  P1: [F('lib/picture-rules-r4.js'), (s) => s.replace("'fruits/lime': SIX(ALL,", "'fruits/lime-off': SIX(ALL,"), /^C17 /],
  P2: [F('lib/picture-rules-r4.js'), (s) => s.replace("'kitchen tools/kettle': SIX(['de', 'nl', 'sv', 'da', 'no', 'fi'],", "'kitchen tools/kettle-off': SIX(['de', 'nl', 'sv', 'da', 'no', 'fi'],"), /^C17 /],
  P3: [F('lib/picture-rules-r4.js'), (s) => s.replace('  const e = ARTICLE_PIC[(String(theme) + \'/\' + String(noun)).toLowerCase()];\n  if (!e) return false;', '  const e = null;\n  if (!e) return false;'), /^C18 /],
  P4: [F('lib/picture-rules-r4.js'), (s) => s.replace("DUAL_GENDER.sv.push('skateboard');", ''), /^C18 /],
  P5: [F('lib/picture-rules-r4.js'), (s) => s.replace('  if (!k) return [];\n  const src', '  if (!k) return allThemes;\n  const src'), /^C19 /],
  // (round 7: re-pointed — REVIEW-8 lists the same groups, merged by the round-7 block, so the poison removes both)
  // (round 8: the fish category group — the word «fish» beside its members — also keeps goldfish and fish apart; the poison drops both)
  P6: [F('lib/picture-rules-r4.js'), (s) => s.replace("{ id: 'goldfish', keys: ['goldfish', 'fish'], locales: null },", '').replace('["goldfish","fish","clownfish"]', '["goldfish-off"]').replace(/SHEET_GROUPS\.push\(\{ id: 'r9h-fish',[^\n]*\n/, ''), /^C20 /],
  P7: [F('types/g1/G1-309-rhyming-words.js'), (s) => s.replace("{ named: true, extra: (loc) => require('../../data/literacy/named-otherwise.json')[loc] || {} }", '{ named: true }'), /^C21 /],
  P8: [F('types/_shared/lasa-sv.js'), (s) => s.replace("och klipper av en kort (katt).', off: true }", "och klipper av en kort (katt).' }"), /^C22 /],
  P9: [F('types/_shared/bokstavsblad-sv.js'), (s) => s.replace('.filter((w) => !askRefusedSv(w)).slice(0, nHits)', '.slice(0, nHits)'), /^C22 /],
  P10: [F('types/k/K-324-picture-word-cards.js'), (s) => s.replace('.filter((e) => !(d.blankArticle && e.key === -1))', ''), /^C23 /],
  P11: [F('types/_shared/bocker-sv.js'), (s) => s.replace('const boldWords = new Set((p.rhymes || p.pairs).flat());', 'const boldWords = new Set(p.pairs.flat());'), /^C22 /],
  P13: [F('lib/picture-rules-r4.js'), (s) => s.replace("{ id: 'chick', keys: ['duck', 'duckling', 'chick'], locales: null },", '').replace('["chick","duckling","duck"]', '["chick-off"]'), /^C20 /],
  // (round 7: re-pointed — the twin set's own one-of rule is now part of the look-alike groups on every card sheet; the poison
  // removes the card sampler's look-alike test whole)
  P14: [F('types/k/K-324-picture-word-cards.js'), (s) => s.replace("loc, d.kind === 'twin'), pool, theme);", 'loc), pool, theme);').replace('  if (loc && R4.sheetClash(ks, loc)) return true;', ''), /^C20 /],
  // (round 9: the tomato is kept off twice — the round-6 filter and the general MUST give-way, mustAskedFoil — so P15 removes both)
  P15: [F('types/_shared/fibel-de.js'), (s) => { const t = s.replace("foilOk(w, H.targets))).filter((w) => w !== 'Tomate');", 'foilOk(w, H.targets)));'); const u = t.replace('const gives = (w) => heardFirst(w, H.targets) || mustAskedFoil(w);', 'const gives = (w) => heardFirst(w, H.targets);'); return t === s || u === t ? s : u; }, /^C23 de G1-\d+ v\d+: the tomato/],
  P17: [F('types/_shared/lit-vocab-match.js'), (s) => s.split('const off = (p) => !!p.retired || R4n.namedPic(').join('const off = (p) => !!p.retired || false && R4n.namedPic('), /^C25 K-225 /],
  P18: [F('types/g2/G2-530-short-or-long-vowel.js'), (s) => s.replace("require('../../lib/ask-guard.js').guard(module.exports, ['G2-530'], { ask: false, named: true });", ''), /^C25 G2-530 /],
  P19: [F('types/g3/G3-353-venn-sort.js'), (s) => s.replace("      if (require('../../lib/picture-rules-r4.js').namedPic(theme, k.noun, L)) continue;", ''), /^C25 G3-353 /],
  P20: [F('types/g1/G1-350-cloze.js'), (s) => s.replace("if (require('../../lib/picture-rules-r4.js').namedPic(f.pic.theme, f.pic.noun, String(loc || 'en').slice(0, 2))) continue;", ''), /^C25 G2-349 /],
  P21: [F('types/k/K-317-letter-of-the-week.js'), (s) => s.replace('["K-317","K-325","K-326","K-327","K-328","G1-311"], { named: true, clash: true });', '["K-317","K-325","K-326","K-327","K-328","G1-311"], { clash: true });'), /^C24 K-3/],
  P16: [F('lib/retired-pin.js'), (s) => s.replace('  if (!e || !e.vocabKey || String(e.vocabKey).toLowerCase() !== k) return false;', ''), /^C24 /],
  P12: [F('types/k/K-288-articles.js'), (s) => s.replace('const others = R4.borrowThemes(theme, Object.keys(M.themes))', 'const others = Object.keys(M.themes)'), /^C19 /],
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
const picsOf = (html) => [...new Set([...String(html).matchAll(/themes-512\/([^"@]+)@/g)].map((m) => decodeURIComponent(m[1])))];
const allHtml = (b) => b.bodyHtml + (b.extraPages || []).map((x) => x.bodyHtml).join('');
const text = (h) => String(h).replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/\s+/g, ' ').toLowerCase();
const keyOf = (p) => { const i = p.lastIndexOf('/'); const t = M.themes[p.slice(0, i)]; const e = t && t.nouns[p.slice(i + 1)]; return e ? String(e.vocabKey).toLowerCase() : null; };
async function tryBuild(id, o, c) { try { return await loadType(id).build(o, c); } catch (e) { return null; } }
const shortOf = (id) => String(id).replace(/[^a-z0-9]/gi, '').replace(/^wave0*/i, 'w');
let _waves = null;
function waves() {
  if (_waves) return _waves;
  _waves = [];
  for (const f of fs.readdirSync(F('waves')).filter((x) => x.endsWith('.json') && !x.startsWith('_'))) { try { _waves.push(JSON.parse(fs.readFileSync(F('waves/' + f), 'utf8'))); } catch (e) { /* */ } }
  return _waves;
}
/** a live (or new) deck rebuilt from its wave, as the publish path finds it; { key } builds its answer key */
async function liveBuild(deckId, extra) {
  const ws = deckId.split('-')[1];
  for (const w of waves()) {
    if (shortOf(w.id) !== ws) continue;
    const it = enumerate(w).instances.find((x) => x.deckId === deckId);
    if (!it) continue;
    const seed = instanceSeed({ typeId: it.typeId, theme: it.cacheTheme, difficulty: it.difficulty, seedEpoch: w.seedEpoch || 1, variant: it.seedVariant || it.variant, unit: it.unit || null });
    try { return await loadType(it.typeId).build({ theme: it.cacheTheme, difficulty: it.difficulty, locale: it.locale, unit: it.unit || null }, { rng: makeRng(seed), variant: it.variant || 1, ...(it.seedVariant ? { seedVariant: it.seedVariant } : {}), ...(extra || {}) }); } catch (e) { return { err: e.message }; }
  }
  return { err: 'no wave' };
}
/** the reviewer's pages (deck id, its locale) and the drawings each must no longer show */
const NOT_SHOWN = [
  ['wsg-wb2sv-k288-fruits-d2-sv', ['fruits/lime'], 'C17'], ['wsg-wb2varsv-k307-fruits-d2-sv', ['fruits/lime'], 'C17'],
  ['wsg-wartsv-k307-household_bw-d2-sv-v6', ['household bw/curtain', 'education bw/eraser'], 'C18'],
  ['wsg-wpwcsv-k349-activities-d3-sv', ['activities/painting'], 'C17'], ['wsg-wartsv-g1292-activities-d1-sv-v5', ['activities/painting'], 'C17', 'held'],
  ['wsg-wartda-g1292-activities-d1-da-v5', ['activities/painting', 'activities/pottery'], 'C17', 'held'],
  ['wsg-wpwcsv-k324-activities-d3-sv-v203', ['activities/science'], 'C17'], ['wsg-wpwcnl-k347-animals_bw_2-d2-nl-v6', ['animals bw 2/porcupine'], 'C17'],
  ['wsg-wartes-k307-beach-d2-es-v5', ['beach/chair', 'beach/sunscreen', 'beach/snorkel', 'beach/net'], 'C18'],
  ['wsg-wartit-k307-food_bw-d2-it-v2', ['home and nature bw/boombox'], 'C18'],
  ['wsg-wsyles-g1329-accessories-d1-es-v4', ['accessories/goggles'], 'C17', 'held' /* (round 8: held-8 — 3 king-eligible words < 6) */], ['wsg-wpwcda-k348-kitchen_tools-d2-da-v4', ['kitchen tools/spatula', 'kitchen tools/oven'], 'C17'],
  ['wsg-wartit-k288-fruits-d3-it-v3', ['fruits/coconut'], 'C18', 'held' /* (round 8: held-8 — the gender mix at d3) */], ['wsg-wrhysv-g1309-nothm-d2-sv-v6-uatt', ['ocean life/ray'], 'C21'],
  ['wsg-wlotwpt-k317-nothm-d3-pt-v51-up', ['breakfast/honey'], 'C17'], ['wsg-wlotwpt-k328-nothm-d2-pt-v2-ub', ['kitchen tools/jar', 'beach/boat'], 'C17'],
  ['wsg-wpwcpt-k347-sports_bw-d2-pt-v2', ['sports bw/badminton'], 'C17'], ['wsg-wyfade-g1684-nothm-d3-de-v7', ['classroom/binder'], 'C23', true /* (round 7: held — its live page shows the octopus, and the round-7 refusals leave its Fibel redraw no word for the house) */],
  ['wsg-wpwcde-k347-birds_2-d3-de', ['birds 2/finch'], 'C17'], ['wsg-wpwcen-k347-sports_bw-d3-en-v2', ['sports bw/rosette'], 'C17'],
  ['wsg-wpwces-k324-sports_bw-d3-es-v260', ['sports bw/goggles'], 'C17'], ['wsg-wsrlfr-g2327-nothm-d2-fr-v2', ['birds 2/dove'], 'C23'],
  ['wsg-wartfr-k307-4th_of_july-d2-fr-v3', ['4th of July/balloon'], 'C18', 'held'], ['wsg-wartit-k288-4th_of_july-d3-it-v5', ['4th of July/balloon'], 'C18', 'held'],
  ['wsg-wpwcda-k347-things_that_fly-d3-da-v5', ['Things That Fly/duck'], 'C17'], ['wsg-wpwcsv-k347-animals_bw_2-d3-sv-v2', ['animals bw 2/panda'], 'C17'],
  ['wsg-wpwcpt-g1324-beach-d1-pt-v2', ['kitchen tools/tongs', 'kitchen tools/oven'], 'C17'], ['wsg-wartpt-g1292-fruits-d1-pt-v5', ['fruits/cranberry'], 'C17'],
  ['wsg-wpwcit-g1324-animals-d1-it', ['toys/chess'], 'C17'], ['wsg-wpwcnl-k348-clothing-d1-nl-v3', ['clothing/uniform'], 'C17'],
  ['wsg-wpwcno-k348-kitchen_tools-d2-no-v2', ['kitchen tools/kettle'], 'C17'], ['wsg-wsylda-g1328-kitchen_tools-d1-da', ['kitchen tools/kettle'], 'C17', 'held'],
  ['wsg-wartsv-g1292-clothing-d1-sv-v3', ['clothing/hoodie'], 'C17'], ['wsg-wyfbsv-g1710-nothm-d2-sv-v3', ['fruits/orange'], 'C22'],
];
/** the pages that held two look-alikes */
const NO_CLASH = ['wsg-wsylsv-g1305-pets-d3-sv-v4', 'wsg-wpwcpt-k350-vehicles-d3-pt-v3-uen', 'wsg-wpwcno-k324-vehicles-d3-no-v273', 'wsg-wpwcit-k324-birds-d1-it-v22',
  'wsg-wpwpde-g2299-pets-d3-de', 'wsg-wpwpsv-g2278-birds-d2-sv-v121'];

const SF6 = require(F('lib/should-fallback.js'));
async function checks() {
  const f = [];
  // C17 — the pools, then the pages
  {
    let n = 0;
    // (round 7: the lime is also refused on the round-7 article pages, so its page check no longer shows the NAMED rule alone —
    // the pools are checked by name too)
    for (const L of ['en', 'de', 'fr', 'es', 'pt', 'it', 'nl', 'sv', 'da', 'no', 'fi']) if (B2.entriesFor('fruits', L).some((x) => x.noun === 'lime')) f.push(`C17 ${L}: the fruits/lime drawing (named otherwise) is still in the fruits pool`);
    for (const [k, e] of Object.entries(R4.NAMED_PIC)) {
      const th = Object.keys(M.themes).find((t) => t.toLowerCase() === k.slice(0, k.lastIndexOf('/'))), noun = k.slice(k.lastIndexOf('/') + 1);
      if (!th) continue;
      for (const L of e.locales) { n++; if (B2.entriesFor(th, L).some((x) => x.noun === noun)) f.push(`C17 ${L}: the ${k} drawing (named otherwise) is still in the ${th} pool`); }
    }
    if (n < 200) f.push(`C17 only ${n} named-otherwise drawing × language pairs checked (vacuous)`);
    if (!B2.entriesFor('fruits', 'sv').some((x) => x.noun === 'apple')) f.push('C17 sv fruits lost the apple (over-refusal)');
    if (B2.entriesFor('kitchen tools', 'en').every((x) => x.noun !== 'kettle')) f.push('C17 en kitchen tools lost the kettle (en «kettle» is right for a stovetop kettle)');
  }
  // the reviewer's pages
  // ('held': the page cannot be built without the defect — the source must refuse it; it is on held-6.jsonl)
  for (const [id, gone, c, held] of NOT_SHOWN) {
    const b = await liveBuild(id);
    if (held) { if (!b.err) { const p = picsOf(allHtml(b)); if (gone.some((g) => p.includes(g))) f.push(`${c} ${id} (held): builds and still shows ${gone.filter((g) => p.includes(g)).join(', ')}`); } continue; }
    if (b.err) { f.push(`${c} ${id} does not build: ${b.err.slice(0, 100)}`); continue; }
    const p = picsOf(allHtml(b));
    for (const g of gone) if (p.includes(g)) f.push(`${c} ${id}: still shows ${g}`);
    if (p.length < 3) f.push(`${c} ${id}: ${p.length} pictures (vacuous)`);
  }
  // C18
  {
    const cases = [['kitchen tools', 'oven', 'da', true, true], ['kitchen tools', 'oven', 'de', true, false], ['kitchen tools', 'oven', 'es', true, true], ['household bw', 'curtain', 'sv', false, true],
      ['household bw', 'curtain', 'sv', true, false], ['household bw', 'curtain', 'es', false, false], ['fruits bw', 'pomegranate', 'sv', false, true], ['fruits bw', 'pomegranate', 'it', false, false],
      ['4th of July', 'balloon', 'de', true, true], ['toys', 'balloon', 'de', false, false], ['beach', 'chair', 'es', false, true], ['beach', 'chair', 'es', true, false]];
    for (const [t, n, L, named, want] of cases) if (R4.articlePic(t, n, L, named) !== want) f.push(`C18 articlePic ${t}/${n} ${L}${named ? ' (word printed)' : ''} should be ${want}`);
    for (const [L, k] of [['sv', 'skateboard'], ['de', 'yogurt'], ['pt', 'lettuce']]) if (!R4.DUAL_GENDER[L].includes(k)) f.push(`C18 ${L} ${k}: not a two-gender word`);
    for (const [L, k] of [['sv', 'eraser'], ['es', 'banana'], ['es', 'kite'], ['es', 'sunscreen'], ['it', 'coconut'], ['it', 'boombox'], ['de', 'carrot']]) if (!R4.ASK_KEYS[L].has(k)) f.push(`C18 ${L} ${k}: not refused where it stands unnamed`);
    // article pages, every level and copy: no bunch, no two-gender word, no unnamed two-name word
    let pages = 0;
    for (const [id, th, L] of [['K-307', '4th of July', 'fr'], ['K-288', '4th of July', 'it'], ['K-307', 'household bw', 'sv'], ['K-306', 'beach', 'es'], ['K-307', 'kitchen tools', 'da'], ['K-288', 'fruits', 'it']]) for (const lv of [1, 2, 3]) for (let v = 1; v <= 4; v++) {
      const b = await tryBuild(id, { theme: th, difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c18|${id}|${th}|${L}|${lv}|${v}`), variant: v });
      if (!b) continue;
      pages++;
      const h = allHtml(b), tx = text(h);
      for (const p of picsOf(h)) {
        const i = p.lastIndexOf('/'), k = keyOf(p), e = V[k] && V[k][L];
        const printed = !!(e && tx.includes(String(e[0]).toLowerCase()));
        if (R4.articlePic(p.slice(0, i), p.slice(i + 1), L, printed)) f.push(`C18 ${id} ${L} ${th} L${lv} v${v}: ${p} on an article page`);
        if ((R4.DUAL_GENDER[L] || []).includes(k)) f.push(`C18 ${id} ${L} ${th} L${lv} v${v}: the two-gender ${k}`);
      }
    }
    if (pages < 30) f.push(`C18 only ${pages} article pages built (vacuous)`);
  }
  // C19 — borrowing
  {
    const all = Object.keys(M.themes);
    const fr = R4.borrowThemes('fruits', all);
    if (fr.length !== 2 || !fr.includes('fruits bw')) f.push('C19 fruits borrows from ' + fr.join(', ') + ' (fruit only)');
    if (R4.borrowThemes('activities', all).length) f.push('C19 activities (no kind) borrows');
    if (!R4.borrowThemes('food bw', all).includes('food bw 2') || R4.borrowThemes('food bw', all).includes('At the Supermarket')) f.push('C19 food bw does not borrow food only');
    let pages = 0;
    for (const [id, th, L] of [['K-307', 'food bw', 'it'], ['K-288', 'fruits', 'it'], ['K-288', 'fruits', 'sv'], ['K-307', 'music', 'sv'], ['G1-292', 'activities', 'sv'], ['K-306', 'forest creatures', 'sv']]) for (const lv of [1, 2, 3]) for (let v = 1; v <= 5; v++) {
      const b = await tryBuild(id, { theme: th, difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c19|${id}|${th}|${L}|${lv}|${v}`), variant: v });
      if (!b) continue;
      pages++;
      const ok = new Set([th].concat(R4.borrowThemes(th, all)));
      for (const p of picsOf(allHtml(b))) { const t = p.slice(0, p.lastIndexOf('/')); if (!ok.has(t) || (t !== th && !R4.borrowOk(th, keyOf(p)))) f.push(`C19 ${id} ${L} ${th} L${lv} v${v}: ${p} borrowed from another kind`); }
    }
    if (pages < 40) f.push(`C19 only ${pages} article pages built (vacuous)`);
  }
  // C20 — look-alikes (the gate keeps its own list: a poison that drops a group from the rules must not blind the check)
  const PAIRS = [['goldfish', 'fish'], ['parrot', 'macaw'], ['toucan', 'hornbill'], ['boat', 'ship'], ['boat', 'yacht'], ['ship', 'yacht'], ['mouse', 'gerbil'], ['duck', 'duckling'], ['duck', 'chick'], ['duckling', 'chick'], ['chicken', 'hen']];
  const clash6 = (ks) => { const p = PAIRS.find(([a, c]) => ks.has(a) && ks.has(c)); return p ? p.join(' / ') : null; };
  for (const id of NO_CLASH) {
    const b = await liveBuild(id);
    if (b.err) { f.push(`C20 ${id} does not build: ${b.err.slice(0, 100)}`); continue; }
    const g = clash6(new Set(picsOf(allHtml(b)).map(keyOf).filter(Boolean)));
    if (g) f.push(`C20 ${id}: two look-alikes on the sheet (${g})`);
  }
  {
    let pages = 0;
    for (const [id, th, L] of [['G1-305', 'pets', 'sv'], ['G1-328', 'pets', 'de'], ['G2-278', 'birds', 'sv'], ['G2-299', 'pets', 'de'], ['K-324', 'birds', 'it'], ['K-324', 'vehicles', 'no'], ['K-348', 'farm animals', 'fr'], ['K-347', 'farm animals', 'en']]) for (const lv of [1, 2, 3]) for (let v = 1; v <= 6; v++) {
      const b = await tryBuild(id, { theme: th, difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c20|${id}|${th}|${L}|${lv}|${v}`), variant: v });
      if (!b) continue;
      pages++;
      const g = clash6(new Set(picsOf(allHtml(b)).map(keyOf).filter(Boolean)));
      if (g) f.push(`C20 ${id} ${L} ${th} L${lv} v${v}: two look-alikes (${g})`);
    }
    if (pages < 60) f.push(`C20 only ${pages} sheets built (vacuous)`);
    // the matching sheet (K-347: word cards apart from the pictures): one round orange fruit at most, never the swan with the goose
    const FRUIT = ['orange', 'peach', 'apricot', 'clementine', 'nectarine', 'persimmon', 'mango'];
    let twins = 0, fruitSheets = 0;
    for (const [th, L] of [['fruits', 'de'], ['fruits', 'en'], ['fruits', 'sv'], ['At the Supermarket', 'fr'], ['breakfast', 'it'], ['birds 2', 'de'], ['farm animals', 'nl']]) for (const lv of [1, 2, 3]) for (let v = 1; v <= 8; v++) {
      const b = await tryBuild('K-347', { theme: th, difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c20t|${th}|${L}|${lv}|${v}`), variant: v });
      if (!b) continue;
      twins++;
      const ks = new Set(picsOf(b.bodyHtml).map(keyOf).filter(Boolean));
      const nf = FRUIT.filter((k) => ks.has(k)).length;
      if (nf) fruitSheets++;
      if (nf > 1) f.push(`C20 K-347 ${L} ${th} L${lv} v${v}: ${nf} round orange fruits on a matching sheet`);
      if (ks.has('swan') && ks.has('goose')) f.push(`C20 K-347 ${L} ${th} L${lv} v${v}: the swan and the goose on a matching sheet`);
    }
    if (twins < 80 || fruitSheets < 20) f.push(`C20 only ${twins} matching sheets / ${fruitSheets} with a round fruit built (vacuous)`);
  }
  // C21 — rhyming words
  {
    const NO = require(F('data/literacy/named-otherwise.json'));
    let pages = 0, shown = 0;
    // the gate's own reading of the answers (anchor / partner, head / members, anchor / answers) and of the print
    const roles = (m) => { const s = new Set(); const a = (k) => typeof k === 'string' && s.add(k.toLowerCase()); for (const r of (m && m.rows) || []) { a(r.anchor); a(r.partner); } for (const x of (m && m.bins) || []) { a(x.head); (x.members || []).forEach(a); } for (const x of (m && m.anchors) || []) { a(x.anchor); (x.answers || []).forEach(a); } return s; };
    for (const L of ['sv', 'da', 'de', 'fr', 'es', 'no']) for (const id of ['G1-309', 'G1-343', 'G1-345']) for (const lv of [1, 2, 3]) for (let v = 1; v <= 5; v++) {
      const b = await tryBuild(id, { theme: null, difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c21|${id}|${L}|${lv}|${v}`), variant: v });
      if (!b) continue;
      pages++;
      const rk = roles(b.meta), tx = text(allHtml(b));
      for (const p of picsOf(allHtml(b))) {
        const k = keyOf(p);
        if (!NO[L] || !NO[L][p] || !rk.has(k)) continue;
        const e = V[k] && V[k][L];
        if (e && [e[0], e[1]].some((w) => w && tx.includes(String(w).toLowerCase()))) continue;
        shown++;
        f.push(`C21 ${id} ${L} L${lv} v${v}: ${p} (named otherwise in the rhyme lists) carries an answer unnamed`);
      }
    }
    if (pages < 100) f.push(`C21 only ${pages} rhyme pages built (vacuous)`);
  }
  // C22 — Swedish
  {
    for (const lv of [1, 2, 3]) for (let v = 1; v <= 4; v++) {
      const b = await tryBuild('G1-729', { theme: null, difficulty: lv, locale: 'sv', unit: null }, { rng: makeRng(`c22|729|${lv}|${v}`), variant: v });
      if (!b) { f.push(`C22 G1-729 L${lv} v${v} does not build`); continue; }
      if (/sooool/.test(text(b.bodyHtml))) f.push(`C22 G1-729 L${lv} v${v}: the example words are on the child's page`);
      if (!/sooool/.test(text(allHtml(b)))) f.push(`C22 G1-729 L${lv} v${v}: the example words are nowhere (the teacher's page lost them)`);
    }
    let lw = 0, built = 0;
    for (const id of ['G1-710', 'G1-711', 'G1-714', 'G1-716', 'G1-719', 'G1-720', 'G1-724', 'G1-725']) for (const lv of [1, 2, 3]) for (let v = 1; v <= 8; v++) {
      const b = await tryBuild(id, { theme: null, difficulty: lv, locale: 'sv', unit: null }, { rng: makeRng(`c22|${id}|${lv}|${v}`), variant: v });
      if (!b) continue;
      built++;
      const h = allHtml(b), tx = text(h);
      if (picsOf(h).includes('fruits/orange') && !/\bapelsin/.test(text(b.bodyHtml))) f.push(`C22 ${id} L${lv} v${v}: the round orange stands unnamed`);
      if (/bilderna:/.test(tx)) f.push(`C22 ${id} L${lv} v${v}: the teacher's page lists the names without saying how to use them`);
      if (/data-sv-build/.test(b.bodyHtml)) { lw++; if (!/skriv-raden:/.test(tx)) f.push(`C22 ${id} L${lv} v${v}: the write-row pictures are not named for the teacher`); }
    }
    if (built < 150 || lw < 20) f.push(`C22 only ${built} letter-week pages / ${lw} write rows built (vacuous)`);
    const SA = require(F('data/literacy/sv-a.js'));
    if (SA.BDP.dict.d.includes('dop') || !SA.BDP.dict.d.includes('bad')) f.push('C22 G1-726: the dictation keeps «dop» or lacks «bad»');
    let solen = 0;
    for (let v = 1; v <= 30; v++) {
      const b = await tryBuild('G1-736', { theme: null, difficulty: 1, locale: 'sv', unit: null }, { rng: makeRng(`c22|736|${v}`), variant: v });
      if (!b || !(b.meta && b.meta.items && b.meta.items[0] === 'solen')) continue;
      solen++;
      for (const w of ['stor', 'ror', 'mor']) if (!new RegExp('data-sv-read="' + w + '[.,]?" data-svb-bold="1"').test(b.bodyHtml)) f.push(`C22 G1-736 L1 v${v}: «${w}» rhymes but is not bold`);
    }
    if (!solen) f.push('C22 no G1-736 L1 page with the solen ramsa built (vacuous)');
    const CL = JSON.parse(fs.readFileSync(F('data/b4/cloze-levelset.json'), 'utf8'));
    if (!JSON.stringify(CL).includes('En {gap} är rund och orange och större än en mandarin.')) f.push('C22 G1-366 sv: the orange frame is not «rund och orange och större än en mandarin»');
  }
  // C23 — French and German
  {
    const LS = JSON.parse(fs.readFileSync(F('data/b3/letter-of-the-week-levelset.json'), 'utf8'));
    const u = LS.fr.letters.find((x) => x.L === 'u');
    // the vowel letter inside a digraph («ou», «au», «eu», «oi», «ai», «on», «en», «an») or a final mute e is not heard
    const hiddenAt = (L, g, at) => {
      const prev = g[at - 1] || '', next = g[at + 1] || '';
      if (L === 'u') return /[oae]/.test(prev) || /[qg]/.test(prev);
      if (L === 'o') return (next === 'u') || (next === 'i' && !(g[at + 2] === 'g' && g[at + 3] === 'n')) || (next === 'n' && !/[aeiouyn]/.test(g[at + 2] || '')) || (next === 'm' && /[bp]/.test(g[at + 2] || ''));   // (oignon: the o is heard)
      if (L === 'i') return /[aoe]/.test(prev);
      if (L === 'e') return at === g.length - 1 || /[u]/.test(next) || (next === 'a' && g[at + 2] === 'u') || (/[nm]/.test(next) && !/[aeiouyé]/.test(g[at + 2] || ''));
      return false;
    };
    for (const L of ['u', 'o', 'i', 'e']) {
      const b = LS.fr.letters.find((x) => x.L === L);
      for (const it of b.items) if (hiddenAt(L, it.graphemes, it.pos)) f.push(`C23 fr ${L}: «${it.word}» — the ${L} is not heard`);
      if (b.items.length < 6) f.push(`C23 fr ${L}: only ${b.items.length} words`);
    }
    if (u.foils.some((x) => (x && x.word) === 'orage')) f.push('C23 fr u: the storm cloud «orage» (a child says «nuage») is a foil');
    if (!R4.ASK_PIC['weather/thunderstorm'] || !R4.ASK_PIC['weather/thunderstorm'].locales.includes('fr')) f.push('C23 fr: the storm cloud stands unnamed on a French asking page');
    for (let v = 1; v <= 12; v++) {
      const b = await tryBuild('K-348', { theme: 'vegetables', difficulty: 3, locale: 'fr', unit: null }, { rng: makeRng(`c23|348|${v}`), variant: v });
      if (!b) { f.push(`C23 K-348 fr vegetables L3 v${v} does not build`); continue; }
      for (const p of picsOf(b.bodyHtml)) { const e = V[keyOf(p)] && V[keyOf(p)].fr; if (e && /^[aeiouyàâäéèêëîïôöûüœæ]/i.test(e[0])) f.push(`C23 K-348 fr vegetables L3 v${v}: «${e[0]}» (l') on the le / la writing level`); }
    }
    const SR = JSON.parse(fs.readFileSync(F('data/b3/locales/spelling-rules.fr.json'), 'utf8'));
    if (JSON.stringify(SR).includes('"colombe"')) f.push('C23 fr spelling: the dove «colombe» is still an item');
    const FD = require(F('data/literacy/fibel-de.js'));
    const st = (FD.STAGES || []).find((s) => s && s.n === 3);
    const o = st && st.hunt.targets.find((t) => t.id === 'o');
    // (round 7, REVIEW-7 #33: many children say «Krake» / «Tintenfisch» for the octopus and lose the O — the O hunt is Opa / Oma)
    if (!o || o.pool.includes('Ordner') || o.pool.includes('Oktopus') || !o.pool.includes('Opa')) f.push('C23 de G1-684: the O hunt is not «Opa», «Oma»');
    // the tomato is a «Paradeiser» to an Austrian child: never a foil of a German Fibel hunt
    let hunts = 0;
    for (let n = 681; n <= 707; n++) for (let v = 1; v <= 6; v++) {
      const id = 'G1-' + n;
      // (round 8: built past the ask guard — every Fibel type is guarded now — so the Fibel's own tomato filter is what is measured)
      let b = null;
      try { const T = loadType(id); b = await T.build.call({ ...T, id: 'C23-unguarded' }, { theme: null, difficulty: 1 + (v % 3), locale: 'de', unit: null }, { rng: makeRng(`c23t|${id}|${v}`), variant: v }); } catch (e) { b = null; }
      if (!b) continue;
      const h = allHtml(b);
      if (/data-fd-hunt=/.test(h)) hunts++;
      if (/data-fd-word="Tomate" data-fd-hit="0"/.test(h)) f.push(`C23 de ${id} v${v}: the tomato stands as a foil (an Austrian child says «Paradeiser»)`);
    }
    if (hunts < 40) f.push(`C23 de: only ${hunts} Fibel hunt pages built (vacuous)`);
  }
  // C24 — a word-bank pin whose drawing is named otherwise is RETIRED (lib/retired-pin.js): the helper says so only for a
  // drawing that carries the word and is refused in that language, and the letter pages never show such a drawing
  {
    const RP = require(F('lib/retired-pin.js'));
    const must = [['fruits', 'lime', 'en', 'lime'], ['beach', 'net', 'no', 'net'], ['birds 2', 'finch', 'fi', 'finch'], ['clothing', 'uniform', 'fr', 'uniform'], ['around the house', 'kettle', 'no', 'kettle']];
    const mustNot = [['fruits', 'lime', 'en', 'lemon'], ['fruits', 'apple', 'en', 'apple'], ['around the house', 'kettle', 'en', 'kettle'], ['fruits', 'no-such-drawing', 'en', 'lime'], ['beach', 'net', 'no', 'fish']];
    for (const a of must) if (!RP.retiredPin(...a)) f.push(`C24 ${a.join(' ')}: a refused drawing of its own word is not reported as retired`);
    for (const a of mustNot) if (RP.retiredPin(...a)) f.push(`C24 ${a.join(' ')}: reported as a retired pin (it must stay a finding)`);
    const LETTERS = { en: ['m'], de: ['m', 's'], es: ['l'], nl: ['m'], sv: ['m', 's', 't', 'l'], da: ['s'], no: ['m', 'l', 't', 'r', 'n', 'v'] };
    let built = 0;
    for (const [L, ls] of Object.entries(LETTERS)) for (const u of ls) for (const id of ['K-317', 'K-325', 'K-326', 'K-327', 'K-328']) for (const lv of [1, 2, 3]) for (let v = 1; v <= 3; v++) {
      const b = await tryBuild(id, { theme: null, difficulty: lv, locale: L, unit: u }, { rng: makeRng(`c24|${id}|${L}|${u}|${lv}|${v}`), variant: v });
      if (!b) continue;
      built++;
      // (round 8: a page built through the SHOULD fallback is read with the should refusals lifted — lib/should-fallback.js readAs)
      for (const p of picsOf(allHtml(b))) { const i = p.lastIndexOf('/'); if (SF6.readAs(b, () => R4.namedPic(p.slice(0, i), p.slice(i + 1), L, keyOf(p)))) f.push(`C24 ${id} ${L} ${u} L${lv} v${v}: ${p} (named otherwise in ${L}) is on the page`); }
    }
    if (built < 150) f.push(`C24 only ${built} letter pages built (vacuous)`);
  }
  // C25 — the printing pages whose words are pinned to one drawing (the word-picture match, the favourites, the CVC and Grade 2
  // vowel pages, the plural cloze, the Venn kind): no drawing named otherwise in the page's language stands beside its word
  {
    const AG = require(F('lib/ask-guard.js'));
    const SWEEP = [['K-225', ['es', 'sv', 'en', 'de', 'it', 'nl', 'pt', 'da', 'no', 'fi', 'fr']], ['K-342', ['it', 'en', 'de']], ['K-662', ['en']], ['K-663', ['en']], ['G2-530', ['en']], ['G2-349', ['es', 'en', 'pt', 'it']]];
    let built = 0;
    for (const [id, locs] of SWEEP) for (const L of locs) for (const lv of [1, 2, 3]) for (let v = 1; v <= 6; v++) {
      const b = await tryBuild(id, { theme: null, difficulty: lv, locale: L, unit: null }, { rng: makeRng(`c25|${id}|${L}|${lv}|${v}`), variant: v });
      if (!b) continue;
      built++;
      const nm = AG.namedShown(b, L);
      if (nm.length) f.push(`C25 ${id} ${L} L${lv} v${v}: ${nm.join(', ')} (named otherwise) beside its word`);
    }
    // the Venn kind prints its word above the circle: fi kitchen tools never takes the stand mixer
    let kinds = 0;
    for (let v = 1; v <= 40; v++) {
      const b = await tryBuild('G3-353', { theme: 'kitchen tools', difficulty: 2, locale: 'fi', unit: null }, { rng: makeRng(`c25v|${v}`), variant: v });
      if (!b) continue;
      kinds++;
      if (b.meta && String(b.meta.kind) === 'mixer') f.push(`C25 G3-353 fi kitchen tools v${v}: the kind is the stand mixer`);
    }
    if (built < 200 || kinds < 30) f.push(`C25 only ${built} pages / ${kinds} Venn kinds built (vacuous)`);
  }
  return [...new Set(f)];
}

(async () => {
  const f = await checks();
  if (poisonArg) {
    const want = POISONS[poisonArg][2];
    const hit = f.find((x) => want.test(x));
    console.log(hit ? `${poisonArg}: killed (${hit.slice(0, 110)})` : `${poisonArg}: SURVIVED (${f.length} faults, none ${want})`);
    process.exit(hit ? 1 : 0);
  }
  console.log(`livefix r6: ${f.length} faults`);
  for (const x of f.slice(0, 60)) console.log('  FAIL ' + x);
  let survived = 0;
  for (const id of Object.keys(POISONS)) {
    let code = 0, out = '';
    try { out = execFileSync(process.execPath, [__filename, '--poison=' + id], { encoding: 'utf8', env: process.env, stdio: ['ignore', 'pipe', 'pipe'] }); } catch (e) { code = e.status; out = String(e.stdout || '') + String(e.stderr || ''); }
    const line = out.split('\n').find((l) => l.startsWith(id + ':')) || out.trim().split('\n').slice(-1)[0];
    if (code !== 1 || !/killed/.test(line)) { survived++; console.log('  POISON ' + (line || id + ' crashed')); } else console.log('  ' + line);
  }
  console.log(`poisons ${Object.keys(POISONS).length - survived}/${Object.keys(POISONS).length} killed`);
  console.log(f.length || survived ? 'FAIL' : 'PASS');
  process.exit(f.length || survived ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });

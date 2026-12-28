/** Level Set config: Year pages, dansk i børnehaveklassen (0. klasse), batch da-lit-k (Daily Teaching System), 2026-12-28. PDF only.
 *  74 types of other languages with their own Danish page and 15 workshop types (types/_shared/native/da.lit-k.js, _da-lit-k-kort.js).
 *  A copy = a seed; a copy of a themed type = a theme; a copy of K-616 = a letter. Every Danish face is NEW (noPublished). Noindex.
 *  Level 2 = copies 1-5, level 1 = 6-10, level 3 = 11-15; K-616 has one copy a letter and level: level 2 = 1-29, level 1 = 30-58, level 3 = 59-87
 *  (O and Ø, A and Å fold to the same letter in a deck id, so every letter has its own copy number, as in wave-ltr-da).
 *
 *    node tools/level-set/year-lit-k-da.config.js --write   → waves/wave-yta-da.json, after building every copy of it
 *    node tools/level-set/year-lit-k-da.config.js           → builds every copy of the file, nothing written (no browser) */
'use strict';
const { ALL } = require('../../types/_shared/native/_da-lit-k-sider.js'), { OMA, TEMAER } = require('../../types/_shared/native/_da-lit-k-kort.js');
/** themes whose Danish words were read one by one and whose pictures show the word */
const THEMED = {
  'K-481': { 2: ['vehicles', 'farm animals', 'fruits', 'toys', 'camping'], 1: ['clothing', 'vegetables', 'beach', 'winter', 'zoo animals'], 3: ['pets', 'ocean life', 'music', 'furniture', 'breakfast'] },
  'K-569': { 2: TEMAER, 1: TEMAER }, 'K-574': { 1: TEMAER },
};
const UNITS = { 'K-616': [...'ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ'] };
const levelsOf = (id) => (THEMED[id] ? Object.keys(THEMED[id]).map(Number) : [2, 1, 3]);
/** pages that are the same for every seed have one copy: K-907 level 3 (the child draws and tells) and the name page (the child's own name makes the page) */
const EN = { 1: [1], 2: [1], 3: [1] }, SEEDS = { 'K-907': { 3: [1] }, 'K-581': EN, 'K-625': EN }, seedsOf = (id, lv) => (SEEDS[id] || {})[lv] || [1, 2, 3, 4, 5];
/* K-581 stays out: coloring-page is a maker-only kind of page in every language */
const UDE = ['K-581'];
const IDS = [...new Set(Object.keys(ALL).concat(Object.keys(OMA), 'K-530', Object.keys(UNITS), Object.keys(THEMED)))].filter((id) => !UDE.includes(id));
module.exports = {
  prefix: 'yta',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-da-lit-k.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  note: `Level Set 2026-12-28: Year pages, dansk i børnehaveklassen. ${IDS.length} page types in Danish, three levels each (K-574 one level, K-569 two, K-907 one copy at level 3, K-625 one copy a level, K-616 one copy a letter), PDF only.`,
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: levelsOf(id), noPublished: true }])),
  include: (loc, id) => loc === 'da' && IDS.includes(id),
  THEMED,
};

if (require.main === module) {
  const fs = require('fs'), path = require('path'), WG = path.join(__dirname, '..', '..');
  const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
  const { loadType } = require('../../lib/load-types.js'), { makeRng, instanceSeed } = require('../../lib/rng.js');
  const FIRST = { 2: 1, 1: 6, 3: 11 }, FILE = path.join(WG, 'waves', 'wave-yta-da.json');
  const wave = { id: 'wave-yta-da', _note: module.exports.note, indexable: false, interactive: false, seedEpoch: 1, locales: ['da'], themes: [], themesPerType: 1, difficulties: [1, 2, 3], types: IDS, levels: {} };
  /* a themed copy has its copy number as its seed: enumerate.js draws it that way */
  for (const id of IDS) { wave.levels[id] = {}; for (const lv of levelsOf(id).slice().sort()) wave.levels[id][lv] = UNITS[id] ? UNITS[id].map((u, i) => ({ copy: { 2: 1, 1: 30, 3: 59 }[lv] + i, unit: u, seedVariant: 1 })) : seedsOf(id, lv).map((s, i) => ({ copy: FIRST[lv] + i, ...(THEMED[id] ? { theme: THEMED[id][lv][i], seedVariant: FIRST[lv] + i } : { unit: null, seedVariant: s }) })); }
  const W = process.argv.includes('--write') ? wave : JSON.parse(fs.readFileSync(FILE, 'utf8'));
  let n = 0, bad = 0; const fail = (m) => { bad++; if (bad < 30) console.log('FAIL ' + m); };
  if (JSON.stringify(W) !== JSON.stringify(wave)) fail('the wave file is not the one of this config');
  for (const id of W.types) for (const lv of Object.keys(W.levels[id]).map(Number)) {
    const t = loadType(id), l = [];
    for (const c of W.levels[id][lv]) {
      let r; const theme = c.theme || null;
      try { r = t.build({ theme, difficulty: lv, locale: 'da', unit: c.unit || null }, { rng: makeRng(instanceSeed({ typeId: id, theme, difficulty: lv, seedEpoch: W.seedEpoch, variant: c.seedVariant, unit: c.unit || null })), variant: c.copy, seedVariant: c.seedVariant }); } catch (e) { fail(`${id} L${lv} copy ${c.copy} ${theme || ''}: ${e.message}`); continue; }
      n++; const $ = cheerio.load(r.bodyHtml, null, false); $('style').remove();
      const rows = $('[data-vk-w]').map((i, e) => $(e).attr('data-vk-w')).get(), order = $('[data-vk-row]').map((i, e) => $(e).find('[data-vk-opt]').map((j, o) => $(o).attr('data-vk-order') || ($(o).attr('data-vk-right') ? 'R' : '.')).get().join('')).get().filter(Boolean).join('|');
      const drawn = r.bodyHtml.replace(/ id="[^"]*"|url\([^)]*\)|href="#[^"]*"/g, '');   // the drawings stand in the page itself
      l.push({ c, order, s: drawn + $.root().text().replace(/\s+/g, ' ') + rows.join('|') + (r.bodyHtml.match(/src="[^"]*"/g) || []).join('') + (r.extraPages || []).map((x) => cheerio.load(x.bodyHtml).root().text()).join(' ') });
    }
    for (let i = 0; i < l.length; i++) for (let j = 0; j < i; j++) { if (l[i].s === l[j].s) fail(`${id} L${lv}: copies ${l[j].c.copy} and ${l[i].c.copy} are the same`); if (i === j + 1 && j % 2 === 0 && /[R1]/.test(l[i].order) && l[i].order.length > 5 && l[i].order === l[j].order) fail(`${id} L${lv}: copies ${l[j].c.copy} and ${l[i].c.copy} have their answers in the same places`); }
  }
  console.log(`${n} copies built without a browser, ${bad} faults`);
  if (!bad && process.argv.includes('--write')) { fs.writeFileSync(FILE, JSON.stringify(wave, null, 2) + '\n'); console.log('written ' + path.relative(WG, FILE)); }
  process.exit(bad ? 1 : 0);
}

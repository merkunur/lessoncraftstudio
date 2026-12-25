/** Level Set config: Year pages, äidinkieli esiopetuksessa (6 v.), batch fi-lit-k (Daily Teaching System), 2026-12-24. PDF only.
 *  Three new Finnish types (K-169 to K-171), 67 types of other languages with their own Finnish page and seven maker templates
 *  (types/_shared/native/fi.lit-k.js), and THEMED / READY: types that print good Finnish already and only join the wave.
 *  K-551 is good at level 1 only, K-574 (the calling cards) has one level and the themes of the boards K-569.
 *  A copy = a seed; a copy of a themed type = a theme. Every Finnish face is NEW (noPublished). Noindex.
 *  Level 2 = copies 1-5, level 1 = 6-10, level 3 = 11-15.
 *
 *    node tools/level-set/year-lit-k-fi.config.js --write   → waves/wave-yra-fi.json, after building every copy of it
 *    node tools/level-set/year-lit-k-fi.config.js           → builds every copy of the file, nothing written (no browser) */
'use strict';
const { ALL } = require('../../types/_shared/native/_fi-lit-k-sider.js'), { OMA } = require('../../types/_shared/native/_fi-lit-k-kort.js');
const READY = ['K-535', 'K-530', 'K-551'], BINGO = ['fruits', 'zoo animals', 'vehicles', 'clothing', 'toys'];   // no farm animals: their calling cards hold every picture of the theme, and an owl does not live on a farm
/** themes whose Finnish words were read one by one and whose pictures show the word */
const THEMED = {
  'K-481': { 2: ['vehicles', 'farm animals', 'fruits', 'toys', 'camping'], 1: ['clothing', 'vegetables', 'beach', 'winter', 'zoo animals'], 3: ['pets', 'ocean life', 'music', 'furniture', 'breakfast'] },
  'K-541': { 2: ['farm animals', 'fruits', 'vehicles', 'clothing', 'music'], 1: ['toys', 'vegetables', 'beach', 'ocean life', 'furniture'], 3: ['camping', 'winter', 'breakfast', 'summer', 'around the house'] },
  'K-542': { 2: ['fruits', 'farm animals', 'vehicles', 'clothing', 'toys'], 1: ['vegetables', 'beach', 'music', 'breakfast', 'ocean life'], 3: ['camping', 'winter', 'summer', 'furniture', 'around the house'] },
  'K-569': { 2: BINGO, 1: BINGO }, 'K-574': { 1: BINGO },
  'K-544': { 2: ['fruits', 'farm animals', 'vehicles', 'clothing', 'toys'], 1: ['vegetables', 'beach', 'music', 'breakfast', 'ocean life'], 3: ['camping', 'winter', 'summer', 'furniture', 'around the house'] },
};
const ONLY_LEVEL = { 'K-551': [1] }, levelsOf = (id) => (THEMED[id] ? Object.keys(THEMED[id]).map(Number) : ONLY_LEVEL[id] || [2, 1, 3]);
/** pages that are the same for every seed have one copy: K-907 level 3 (the child draws and tells) and the two name pages (the child's own name makes the page) */
const YKSI = { 1: [1], 2: [1], 3: [1] }, SEEDS = { 'K-907': { 3: [1] }, 'K-581': YKSI, 'K-625': YKSI, 'K-530': { 1: [1, 2, 3, 5, 6] } }, seedsOf = (id, lv) => (SEEDS[id] || {})[lv] || [1, 2, 3, 4, 5];
/* K-581 stays out: coloring-page is a maker-only kind of page in every language */
const POIS = ['K-581'];
const IDS = [...new Set(Object.keys(ALL).concat(Object.keys(OMA), READY, Object.keys(THEMED)))].filter((id) => !POIS.includes(id));
module.exports = {
  prefix: 'yra',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-fi-lit-k.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  note: `Level Set 2026-12-24: Year pages, äidinkieli esiopetuksessa. ${IDS.length} page types in Finnish, three levels each (K-551 and K-574 one level, K-569 two, K-907 one copy at level 3, K-625 one copy a level), PDF only.`,
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: levelsOf(id), noPublished: true }])),
  include: (loc, id) => loc === 'fi' && IDS.includes(id),
  THEMED,
};

if (require.main === module) {
  const fs = require('fs'), path = require('path'), WG = path.join(__dirname, '..', '..');
  const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
  const { loadType } = require('../../lib/load-types.js'), { makeRng, instanceSeed } = require('../../lib/rng.js');
  const FIRST = { 2: 1, 1: 6, 3: 11 }, FILE = path.join(WG, 'waves', 'wave-yra-fi.json');
  const wave = { id: 'wave-yra-fi', _note: module.exports.note, indexable: false, interactive: false, seedEpoch: 1, locales: ['fi'], themes: [], themesPerType: 1, difficulties: [1, 2, 3], types: IDS, levels: {} };
  /* a themed copy has its copy number as its seed: enumerate.js draws it that way */
  for (const id of IDS) { wave.levels[id] = {}; for (const lv of levelsOf(id).slice().sort()) wave.levels[id][lv] = seedsOf(id, lv).map((s, i) => ({ copy: FIRST[lv] + i, ...(THEMED[id] ? { theme: THEMED[id][lv][i], seedVariant: FIRST[lv] + i } : { unit: null, seedVariant: s }) })); }
  const W = process.argv.includes('--write') ? wave : JSON.parse(fs.readFileSync(FILE, 'utf8'));
  let n = 0, bad = 0; const fail = (m) => { bad++; if (bad < 30) console.log('FAIL ' + m); };
  if (JSON.stringify(W) !== JSON.stringify(wave)) fail('the wave file is not the one of this config');
  for (const id of W.types) for (const lv of Object.keys(W.levels[id]).map(Number)) {
    const t = loadType(id), l = [];
    for (const c of W.levels[id][lv]) {
      let r; const theme = c.theme || null;
      try { r = t.build({ theme, difficulty: lv, locale: 'fi', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme, difficulty: lv, seedEpoch: W.seedEpoch, variant: c.seedVariant, unit: null })), variant: c.copy, seedVariant: c.seedVariant }); } catch (e) { fail(`${id} L${lv} copy ${c.copy} ${theme || ''}: ${e.message}`); continue; }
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

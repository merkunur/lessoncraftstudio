/** Level Set config: Year pages, norsk for førskolebarn (5-6 år), batch no-lit-k (Daily Teaching System), 2026-12-22. PDF only.
 *  Three new Norwegian types (K-855, K-856, K-857) and 65 types of other languages with their own Norwegian page
 *  (types/_shared/native/no.lit-k.js). READY: types that printed good Norwegian already and only join the wave; K-537 and
 *  K-538 with level 1 alone: at level 2 and 3 there are no words at the pictures and several have two usual names (rake/rive, pose/veske). Themeless: a copy = a seed. Every Norwegian face is NEW (noPublished). Noindex.
 *  Level 2 = copies 1-5, level 1 = 6-10, level 3 = 11-15.
 *
 *    node tools/level-set/year-lit-k-no.config.js --write   → waves/wave-ykb-no.json, after building every copy of it
 *    node tools/level-set/year-lit-k-no.config.js           → builds every copy of the file, nothing written (no browser) */
'use strict';
const { ALL } = require('../../types/_shared/native/_no-lit-k-sider.js');
const READY = ['K-535', 'K-537', 'K-538'];   // made for all languages, the Norwegian page read and accepted
const ONLY_LEVEL = { 'K-537': [1], 'K-538': [1] }, levelsOf = (id) => ONLY_LEVEL[id] || [2, 1, 3];   // native review 2026-12-22
/** a copy whose words do not work may take another seed here (none does since the rhyme bank has kort with hjort, sort, sport) */
const SEEDS = {}, seedsOf = (id) => SEEDS[id] || [1, 2, 3, 4, 5];
const IDS = Object.keys(ALL).concat(READY);
module.exports = {
  prefix: 'ykb',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-no-lit-k.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-22: Year pages, norsk for førskolebarn. 71 page types in Norwegian, three levels each (K-537 and K-538 only level 1), PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: levelsOf(id), noPublished: true }])),
  include: (loc, id) => loc === 'no' && IDS.includes(id),
};

if (require.main === module) {
  const fs = require('fs'), path = require('path'), WG = path.join(__dirname, '..', '..');
  const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
  const { loadType } = require('../../lib/load-types.js'), { makeRng, instanceSeed } = require('../../lib/rng.js');
  const FIRST = { 2: 1, 1: 6, 3: 11 }, FILE = path.join(WG, 'waves', 'wave-ykb-no.json');
  const unitsOf = (t) => (t.unitAxis && t.unitAxis.applicable ? t.unitAxis.units('no') : [null]);
  const wave = { id: 'wave-ykb-no', _note: module.exports.note, indexable: false, interactive: false, seedEpoch: 1, locales: ['no'], themes: [], themesPerType: 1, difficulties: [1, 2, 3], types: IDS, levels: {} };
  for (const id of IDS) { const us = unitsOf(loadType(id)); wave.levels[id] = {}; for (const lv of levelsOf(id).slice().sort()) wave.levels[id][lv] = us.flatMap((unit) => seedsOf(id).map((s, i) => ({ copy: FIRST[lv] + i, unit, seedVariant: s }))); }
  const W = process.argv.includes('--write') ? wave : JSON.parse(fs.readFileSync(FILE, 'utf8'));
  let n = 0, bad = 0; const fail = (m) => { bad++; if (bad < 30) console.log('FAIL ' + m); };
  if (JSON.stringify(W) !== JSON.stringify(wave)) fail('the wave file is not the one of this config');
  for (const id of W.types) for (const lv of Object.keys(W.levels[id]).map(Number)) {
    const t = loadType(id), by = new Map();
    for (const c of W.levels[id][lv]) {
      let r; try { r = t.build({ theme: null, difficulty: lv, locale: 'no', unit: c.unit }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: W.seedEpoch, variant: c.seedVariant, unit: c.unit })), variant: c.copy, seedVariant: c.seedVariant }); } catch (e) { fail(`${id} ${c.unit || ''} L${lv} copy ${c.copy}: ${e.message}`); continue; }
      n++; if (/kort\/port|port\/kort/.test(JSON.stringify(r.meta || ''))) fail(`${id} L${lv} copy ${c.copy}: kort and port are no rhyme`);
      const $ = cheerio.load(r.bodyHtml, null, false); $('style').remove();
      const rows = $('[data-vk-w]').map((i, e) => $(e).attr('data-vk-w')).get(), order = $('[data-vk-row]').map((i, e) => $(e).find('[data-vk-opt]').map((j, o) => $(o).attr('data-vk-order') || ($(o).attr('data-vk-right') ? 'R' : '.')).get().join('')).get().filter(Boolean).join('|');
      const drawn = r.bodyHtml.replace(/ id="[^"]*"|url\([^)]*\)|href="#[^"]*"/g, '');   // the drawings stand in the page itself
      const s = drawn + $.root().text().replace(/\s+/g, ' ') + rows.join('|') + (r.bodyHtml.match(/src="[^"]*"/g) || []).join('') + (r.extraPages || []).map((x) => cheerio.load(x.bodyHtml).root().text()).join(' ');
      const k = c.unit || '-'; if (!by.has(k)) by.set(k, []); by.get(k).push({ c, s, order });
    }
    for (const [u, l] of by) for (let i = 0; i < l.length; i++) for (let j = 0; j < i; j++) { if (l[i].s === l[j].s) fail(`${id} ${u} L${lv}: copies ${l[j].c.copy} and ${l[i].c.copy} are the same`); if (i === j + 1 && j % 2 === 0 && /[R1]/.test(l[i].order) && l[i].order.length > 5 && l[i].order === l[j].order) fail(`${id} ${u} L${lv}: copies ${l[j].c.copy} and ${l[i].c.copy} have their answers in the same places`); }
  }
  console.log(`${n} copies built without a browser, ${bad} faults`);
  if (!bad && process.argv.includes('--write')) { fs.writeFileSync(FILE, JSON.stringify(wave, null, 2) + '\n'); console.log('written ' + path.relative(WG, FILE)); }
  process.exit(bad ? 1 : 0);
}

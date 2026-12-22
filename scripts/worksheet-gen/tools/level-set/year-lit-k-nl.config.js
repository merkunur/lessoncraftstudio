/** Level Set config: Year pages, Nederlandse taal groep 2, batch nl-lit-k (Daily Teaching System), 2026-12-22. PDF only.
 *  Fifteen new Dutch types (K-185 to K-199; K-187 is finish-the-rhyme with the verses of nl-lit-3) and 53 types of other
 *  languages with their own Dutch page (types/_shared/native/nl.lit-k.js); K-535 and K-537 were good in Dutch already and
 *  only join the wave, K-537 with level 1 alone: at level 2 and 3 a picture has two usual names
 *  (mok or beker, vest or trui), and the cards carry no words. Themeless: a copy = a seed; copies 1 and 2, 3 and 4 of a level share no order of answers. Every Dutch
 *  face is NEW (noPublished). Noindex. Level 2 = copies 1-5, level 1 = 6-10, level 3 = 11-15.
 *
 *    node tools/level-set/year-lit-k-nl.config.js --write   → waves/wave-yjb-nl.json, after building every copy of it
 *    node tools/level-set/year-lit-k-nl.config.js           → builds every copy of the file, nothing written (no browser) */
'use strict';
const { NATIVE, NEW } = require('../../types/_shared/native/_nl-lit-k-pages.js');
const READY = ['K-535', 'K-537'];   // made for all languages, the Dutch page read and accepted
const ONLY_LEVEL = { 'K-537': [1] }, levelsOf = (id) => ONLY_LEVEL[id] || [2, 1, 3];   // native review 2026-12-22
const IDS = Object.keys(NEW).concat('K-187', Object.keys(NATIVE), READY);
module.exports = {
  prefix: 'yjb',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-nl-lit-k.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-22: Year pages, Nederlandse taal groep 2. 70 page types in Dutch, three levels each (K-537 only level 1), PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: levelsOf(id), noPublished: true }])),
  include: (loc, id) => loc === 'nl' && IDS.includes(id),
};

if (require.main === module) {
  const fs = require('fs'), path = require('path'), WG = path.join(__dirname, '..', '..');
  const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
  const { loadType } = require('../../lib/load-types.js'), { makeRng, instanceSeed } = require('../../lib/rng.js');
  const FIRST = { 2: 1, 1: 6, 3: 11 }, FILE = path.join(WG, 'waves', 'wave-yjb-nl.json');
  const unitsOf = (t) => (t.unitAxis && t.unitAxis.applicable ? t.unitAxis.units('nl') : [null]);
  const wave = { id: 'wave-yjb-nl', _note: module.exports.note, indexable: false, interactive: false, seedEpoch: 1, locales: ['nl'], themes: [], themesPerType: 1, difficulties: [1, 2, 3], types: IDS, levels: {} };
  for (const id of IDS) { const us = unitsOf(loadType(id)); wave.levels[id] = {}; for (const lv of levelsOf(id).slice().sort()) wave.levels[id][lv] = us.flatMap((unit) => [1, 2, 3, 4, 5].map((s) => ({ copy: FIRST[lv] + s - 1, unit, seedVariant: s }))); }
  const W = process.argv.includes('--write') ? wave : JSON.parse(fs.readFileSync(FILE, 'utf8'));
  let n = 0, bad = 0; const fail = (m) => { bad++; if (bad < 30) console.log('FAIL ' + m); };
  if (JSON.stringify(W) !== JSON.stringify(wave)) fail('the wave file is not the one of this config');
  for (const id of W.types) for (const lv of Object.keys(W.levels[id]).map(Number)) {
    const t = loadType(id), by = new Map();
    for (const c of W.levels[id][lv]) {
      let r; try { r = t.build({ theme: null, difficulty: lv, locale: 'nl', unit: c.unit }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: W.seedEpoch, variant: c.seedVariant, unit: c.unit })), variant: c.copy, seedVariant: c.seedVariant }); } catch (e) { fail(`${id} ${c.unit || ''} L${lv} copy ${c.copy}: ${e.message}`); continue; }
      n++; const $ = cheerio.load(r.bodyHtml, null, false); $('style').remove();
      const rows = $('[data-vk-w]').map((i, e) => $(e).attr('data-vk-w')).get(), order = $('[data-vk-row]').map((i, e) => $(e).find('[data-vk-opt]').map((j, o) => $(o).attr('data-vk-order') || ($(o).attr('data-vk-right') ? 'R' : '.')).get().join('')).get().filter(Boolean).join('|');
      const s = $.root().text().replace(/\s+/g, ' ') + rows.join('|') + (r.bodyHtml.match(/src="[^"]*"/g) || []).join('') + (r.extraPages || []).map((x) => cheerio.load(x.bodyHtml).root().text()).join(' ');
      const k = c.unit || '-'; if (!by.has(k)) by.set(k, []); by.get(k).push({ c, s, order });
    }
    for (const [u, l] of by) for (let i = 0; i < l.length; i++) for (let j = 0; j < i; j++) { if (l[i].s === l[j].s) fail(`${id} ${u} L${lv}: copies ${l[j].c.copy} and ${l[i].c.copy} are the same`); if (i === j + 1 && j % 2 === 0 && l[i].order.length > 5 && l[i].order === l[j].order) fail(`${id} ${u} L${lv}: copies ${l[j].c.copy} and ${l[i].c.copy} have their answers in the same places`); }
  }
  console.log(`${n} copies built without a browser, ${bad} faults`);
  if (!bad && process.argv.includes('--write')) { fs.writeFileSync(FILE, JSON.stringify(wave, null, 2) + '\n'); console.log('written ' + path.relative(WG, FILE)); }
  process.exit(bad ? 1 : 0);
}

/** Level Set config: matematiikka, 2. and 3. luokka, batch fi-math-2 (Daily Teaching System), 2026-12-24. PDF only, Finnish only.
 *  46 page types, three levels, five copies each. Themeless, no units: a copy = a seed. Noindex.
 *  Level 2 = copies 1-5, level 1 = 6-10, level 3 = 11-15. This file writes its wave itself:
 *
 *    node tools/level-set/year-math-2-fi.config.js --write   → waves/wave-yrl-fi.json, after building every copy
 *    node tools/level-set/year-math-2-fi.config.js           → builds every copy of the file, nothing written (no browser) */
'use strict';
const NEW = ['G2-145', 'G2-146', 'G2-147', 'G3-195', 'G3-196', 'G3-197'];
const IDS = [...Object.keys(require('../../types/_shared/native/fi.math-2.js')), ...NEW].sort();
module.exports = {
  prefix: 'yrl',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the copies are kept apart by the pages themselves (qa/verify-fi-math-2.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-24: Finnish mathematics, 2. and 3. luokka. 46 page types, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'fi' && IDS.includes(id),
};

if (require.main === module) {
  const fs = require('fs'), path = require('path'), WG = path.join(__dirname, '..', '..');
  const { loadType } = require('../../lib/load-types.js'), { makeRng, instanceSeed } = require('../../lib/rng.js'), { resolveStrings, withLevelInstruction } = require('../../i18n/strings.js');
  const FIRST = { 2: 1, 1: 6, 3: 11 }, id0 = 'wave-yrl-fi', FILE = path.join(WG, 'waves', id0 + '.json'); let n = 0, bad = 0;
  const fail = (m) => { bad++; if (bad < 30) console.log('FAIL ' + m); };
  const wave = { id: id0, _note: module.exports.note, indexable: false, interactive: false, seedEpoch: 1, locales: ['fi'], themes: [], themesPerType: 1, difficulties: [1, 2, 3], types: IDS, levels: {} };
  for (const id of IDS) { wave.levels[id] = {}; for (const lv of [1, 2, 3]) wave.levels[id][lv] = [1, 2, 3, 4, 5].map((s) => ({ copy: FIRST[lv] + s - 1, unit: null, seedVariant: s })); }
  const write = process.argv.includes('--write');
  if (!write && JSON.stringify(JSON.parse(fs.readFileSync(FILE, 'utf8'))) !== JSON.stringify(wave)) fail(id0 + ': the file is not the one of this config');
  for (const id of IDS) for (const lv of [1, 2, 3]) {
    const t = loadType(id), L = [];
    for (const c of wave.levels[id][lv]) { try { const r = t.build({ theme: null, difficulty: lv, locale: 'fi', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: c.seedVariant })), variant: c.copy, seedVariant: c.seedVariant, strings: withLevelInstruction(resolveStrings(id, 'fi', t), id, lv, 'fi') }); n++; L.push(r.bodyHtml); } catch (e) { fail(`${id} L${lv} copy ${c.copy}: ${e.message}`); } }
    if (new Set(L).size !== L.length) fail(`${id} L${lv}: two copies the same`);
  }
  console.log(`${n} copies built without a browser, ${bad} faults`);
  if (!bad && write) { fs.writeFileSync(FILE, JSON.stringify(wave, null, 2) + '\n'); console.log('written waves/' + id0 + '.json'); }
  process.exit(bad ? 1 : 0);
}

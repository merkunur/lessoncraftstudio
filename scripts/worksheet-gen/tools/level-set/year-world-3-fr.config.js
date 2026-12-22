/** Level Set config: Year pages, French CE2, batch fr-world-3 (Daily Teaching System), 2026-12-22. PDF only.
 *  33 new French types (G3-118 to G3-150) and 74 types of other languages with their own French page
 *  (types/_shared/native/fr.world-3.js). G3-144 (places to live), G3-149 (portraits) and G3-150 (places of work) have units, each unit with its own ladder of 15 copies;
 *  every other type has one ladder (level 2 = 1-5, level 1 = 6-10, level 3 = 11-15). Themeless: a copy = a seed. Noindex.
 *
 *    node tools/level-set/year-world-3-fr.config.js --write   → waves/wave-yqd-fr.json, after building every copy of it
 *    node tools/level-set/year-world-3-fr.config.js           → builds every copy of the file, nothing written (no browser) */
'use strict';
const { NATIVE, NEW } = require('../../types/_shared/native/_fr-world-3-pages.js');
const IDS = Object.keys(NEW).concat(Object.keys(NATIVE));
module.exports = {
  prefix: 'yqd',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-fr-world-3.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  unitLadders: true,    // one ladder a unit (G3-144, G3-149, G3-150)
  note: 'Level Set 2026-12-22: Year pages, French CE2 (sciences et technologie, histoire, géographie, EMC, EVAR). 107 page types in French, three levels each, one ladder a unit, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'fr' && IDS.includes(id),
};

if (require.main === module) {
  const fs = require('fs'), path = require('path'), WG = path.join(__dirname, '..', '..');
  const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
  const { loadType } = require('../../lib/load-types.js'), { makeRng, instanceSeed } = require('../../lib/rng.js');
  const FIRST = { 2: 1, 1: 6, 3: 11 }, FILE = path.join(WG, 'waves', 'wave-yqd-fr.json');
  const unitsOf = (t) => (t.unitAxis && t.unitAxis.applicable ? t.unitAxis.units('fr') : [null]);
  const wave = { id: 'wave-yqd-fr', _note: module.exports.note, indexable: false, interactive: false, seedEpoch: 1, locales: ['fr'], themes: [], themesPerType: 1, difficulties: [1, 2, 3], types: IDS, levels: {} };
  for (const id of IDS) { const us = unitsOf(loadType(id)); wave.levels[id] = {}; for (const lv of [1, 2, 3]) wave.levels[id][lv] = us.flatMap((unit) => [1, 2, 3, 4, 5].map((s) => ({ copy: FIRST[lv] + s - 1, unit, seedVariant: s }))); }
  const W = process.argv.includes('--write') ? wave : JSON.parse(fs.readFileSync(FILE, 'utf8'));
  let n = 0, bad = 0; const fail = (m) => { bad++; if (bad < 200) console.log('FAIL ' + m); };
  if (JSON.stringify(W) !== JSON.stringify(wave)) fail('the wave file is not the one of this config');
  for (const id of W.types) for (const lv of [1, 2, 3]) {
    const t = loadType(id), by = new Map();
    for (const c of W.levels[id][lv]) {
      let r; try { r = t.build({ theme: null, difficulty: lv, locale: 'fr', unit: c.unit }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: W.seedEpoch, variant: c.seedVariant, unit: c.unit })), variant: c.copy, seedVariant: c.seedVariant }); } catch (e) { fail(`${id} ${c.unit || ''} L${lv} copy ${c.copy}: ${e.message}`); continue; }
      n++; const $ = cheerio.load(r.bodyHtml, null, false); $('style').remove();
      const s = r.bodyHtml /* the drawings too: some copies of a drawing page differ only there */ + $.root().text().replace(/\s+/g, ' ') + (r.bodyHtml.match(/src="[^"]*"/g) || []).join('') + (r.extraPages || []).map((x) => cheerio.load(x.bodyHtml).root().text()).join(' ');
      const k = c.unit || '-'; if (!by.has(k)) by.set(k, []); by.get(k).push({ c, s });
    }
    for (const [u, l] of by) for (let i = 0; i < l.length; i++) for (let j = 0; j < i; j++) { if (l[i].s === l[j].s) fail(`${id} ${u} L${lv}: copies ${l[j].c.copy} and ${l[i].c.copy} are the same`); }
  }
  console.log(`${n} copies built without a browser, ${bad} faults`);
  if (!bad && process.argv.includes('--write')) { fs.writeFileSync(FILE, JSON.stringify(wave, null, 2) + '\n'); console.log('written ' + path.relative(WG, FILE)); }
  process.exit(bad ? 1 : 0);
}

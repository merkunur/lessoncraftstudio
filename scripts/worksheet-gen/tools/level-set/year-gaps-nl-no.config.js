/** Level Set config: the last open curriculum goals of the Dutch and Norwegian years outside the world subjects, batch gaps-nl-no
 *  (Daily Teaching System), 2026-12-23. PDF only. Norwegian: G3-292 (own page), G3-185, G3-186, G3-187, K-168; Dutch: G2-167 and K-822
 *  (own pages). Themeless, no units: a copy = a seed. Noindex. Level 2 = copies 1-5, level 1 = 6-10, level 3 = 11-15.
 *  More copies of two old types: every published copy of K-286 (nl, no) and of K-068 (nl) is handed out by a substitute lesson, and the
 *  new lessons of « Goed kijken en denken » (groep 2) and « Se nøye og tenk » (førskole) may not hand out the same sheet: Dutch K-068
 *  copy 7, Dutch and Norwegian K-286 copies 17 (level 1), 18 (level 2) and 19 (level 3).
 *  This file writes its two waves itself:
 *
 *    node tools/level-set/year-gaps-nl-no.config.js --write   → waves/wave-yqr-nl.json and waves/wave-yqs-no.json, after building every copy
 *    node tools/level-set/year-gaps-nl-no.config.js           → builds every copy of the two files, nothing written (no browser) */
'use strict';
const SETS = { nl: { prefix: 'yqr', ids: Object.keys(require('../../types/_shared/native/nl.gaps-nl-no.js')) }, no: { prefix: 'yqs', ids: ['G3-292', 'G3-185', 'G3-186', 'G3-187', 'K-168'] } };
/** one easy, one core and one hard sheet of K-286 that no substitute lesson has */
const RUITJES = { 1: [{ copy: 17, unit: null, seedVariant: 10 }], 2: [{ copy: 18, unit: null, seedVariant: 11 }], 3: [{ copy: 19, unit: null, seedVariant: 11 }] };
const EXTRA = { nl: { 'K-068': { 2: [{ copy: 7, theme: 'vegetables' }] }, 'K-286': RUITJES }, no: { 'K-286': RUITJES } };
const IDS = [...SETS.no.ids, ...SETS.nl.ids];
module.exports = {
  prefix: 'yqr',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-gaps-nl-no.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  note: 'Level Set 2026-12-23: the last open goals of the Dutch and Norwegian years outside the world subjects. 2 Dutch and 5 Norwegian page types, three levels each, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => !!SETS[loc] && SETS[loc].ids.includes(id),
};

if (require.main === module) {
  const fs = require('fs'), path = require('path'), WG = path.join(__dirname, '..', '..');
  const { loadType } = require('../../lib/load-types.js'), { makeRng, instanceSeed } = require('../../lib/rng.js'), { resolveStrings, withLevelInstruction } = require('../../i18n/strings.js');
  const FIRST = { 2: 1, 1: 6, 3: 11 }; let n = 0, bad = 0; const fail = (m) => { bad++; if (bad < 30) console.log('FAIL ' + m); }, out = [];
  for (const [loc, S] of Object.entries(SETS)) {
    const id0 = `wave-${S.prefix}-${loc}`, FILE = path.join(WG, 'waves', id0 + '.json');
    const wave = { id: id0, _note: module.exports.note, indexable: false, interactive: false, seedEpoch: 1, locales: [loc], themes: [], themesPerType: 1, difficulties: [1, 2, 3], types: S.ids, levels: {} };
    for (const id of S.ids) { wave.levels[id] = {}; for (const lv of [1, 2, 3]) wave.levels[id][lv] = [1, 2, 3, 4, 5].map((s) => ({ copy: FIRST[lv] + s - 1, unit: null, seedVariant: s })); }
    Object.assign(wave.levels, EXTRA[loc]); wave.types = [...S.ids, ...Object.keys(EXTRA[loc] || {})];
    const W = process.argv.includes('--write') ? wave : JSON.parse(fs.readFileSync(FILE, 'utf8')); if (JSON.stringify(W) !== JSON.stringify(wave)) fail(id0 + ': the file is not the one of this config');
    for (const id of W.types) for (const lv of [1, 2, 3]) {
      if (EXTRA[loc] && EXTRA[loc][id]) continue;   // old types: looked at on paper, their own gates hold
      const t = loadType(id), L = [];
      for (const c of W.levels[id][lv]) { try { const r = t.build({ theme: null, difficulty: lv, locale: loc, unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: 1, variant: c.seedVariant })), variant: c.copy, seedVariant: c.seedVariant, strings: withLevelInstruction(resolveStrings(id, loc, t), id, lv, loc) }); n++; L.push(r.bodyHtml); } catch (e) { fail(`${id} L${lv} copy ${c.copy}: ${e.message}`); } }
      if (new Set(L).size !== L.length) fail(`${id} L${lv}: two copies the same`);
    }
    out.push([FILE, wave]);
  }
  console.log(`${n} copies built without a browser, ${bad} faults`);
  if (!bad && process.argv.includes('--write')) for (const [f, w] of out) { fs.writeFileSync(f, JSON.stringify(w, null, 2) + '\n'); console.log('written ' + path.relative(WG, f)); }
  process.exit(bad ? 1 : 0);
}

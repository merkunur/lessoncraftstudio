/** Level Set config: Year pages, Dutch groep 3, batch nl-lit-1 (Daily Teaching System), 2026-12-22. PDF only.
 *  48 types of other languages with their own Dutch page (types/_shared/native/nl.lit-1.js), thirteen new Dutch types (G1-163 to
 *  G1-175) and G1-493, whose Dutch page existed and was never published. The words follow the Dutch reading series
 *  (scripts/readers/scope.nl.js); the proof is qa/verify-nl-lit-1.js. Themeless: a copy = a seed. Every Dutch face is NEW. Noindex.
 *  node tools/level-set/year-lit-1-nl.config.js [--write]   checks (or writes) waves/wave-yja-nl.json: every copy builds and differs. */
'use strict';
const IDS = ('G1-679 G1-964 G1-624 G1-681 G1-682 G1-685 G1-684 G1-686 G1-688 G1-690 G1-691 G1-693 G1-694 G1-695 G1-697 G1-698 G1-701 G1-702 G1-703 G1-705 '
  + 'G1-731 G1-903 K-664 G1-692 G1-738 G1-737 G1-795 G1-680 G1-495 G1-699 G1-882 G1-163 G1-493 G1-591 G1-164 G1-165 G1-166 G1-171 G1-172 G1-173 G1-718 G1-167 G1-168 G1-169 G1-174 '
  + 'G1-967 G1-579 G1-580 G1-786 G1-602 G1-170 G1-175 G1-608 G1-792 G1-575 G1-749 G1-801 G1-708 G1-741 G1-616 G1-618 G1-742').split(' ');
module.exports = {
  prefix: 'yja',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-nl-lit-1.js)
  seeds: 60,
  allowFewer: true,
  note: `Level Set 2026-12-22: Year pages, Dutch groep 3 (aanvankelijk lezen, schrijven, spreken en luisteren). ${IDS.length} page types in Dutch, three levels each, PDF only.`,
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'nl' && IDS.includes(id),
};

if (require.main === module) {
  const fs = require('fs'), path = require('path'), WG = path.join(__dirname, '..', '..');
  const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
  const { loadType } = require('../../lib/load-types.js'), { makeRng, instanceSeed } = require('../../lib/rng.js');
  const FIRST = { 2: 1, 1: 6, 3: 11 }, FILE = path.join(WG, 'waves', 'wave-yja-nl.json');
  const wave = { id: 'wave-yja-nl', _note: module.exports.note, indexable: false, interactive: false, seedEpoch: 1, locales: ['nl'], themes: [], themesPerType: 1, difficulties: [1, 2, 3], types: IDS, levels: {} };
  for (const id of IDS) { wave.levels[id] = {}; for (const lv of [1, 2, 3]) wave.levels[id][lv] = [1, 2, 3, 4, 5].map((s) => ({ copy: FIRST[lv] + s - 1, unit: null, seedVariant: s })); }
  const W = process.argv.includes('--write') ? wave : JSON.parse(fs.readFileSync(FILE, 'utf8'));
  let n = 0, bad = 0; const fail = (m) => { bad++; if (bad < 30) console.log('FAIL ' + m); };
  if (JSON.stringify(W) !== JSON.stringify(wave)) fail('the wave file is not the one of this config');
  for (const id of W.types) for (const lv of [1, 2, 3]) {
    const t = loadType(id), l = [];
    for (const c of W.levels[id][lv]) {
      let r; try { r = t.build({ theme: null, difficulty: lv, locale: 'nl', unit: null }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: W.seedEpoch, variant: c.seedVariant, unit: null })), variant: c.copy, seedVariant: c.seedVariant }); } catch (e) { fail(`${id} L${lv} copy ${c.copy}: ${e.message}`); continue; }
      n++; const $ = cheerio.load(r.bodyHtml, null, false); $('style').remove();
      const order = $('[data-c3-item]').map((i, e) => $(e).find('[data-c3-opt]').map((j, o) => $(o).attr('data-c3-right')).get().join('')).get().filter(Boolean).join('|');
      l.push({ c, order, s: $.html() + JSON.stringify(r.extraPages || null) });
    }
    for (let i = 0; i < l.length; i++) for (let j = 0; j < i; j++) { if (l[i].s === l[j].s) fail(`${id} L${lv}: copies ${l[j].c.copy} and ${l[i].c.copy} are the same`); if (i === 1 && l[i].order.length > 5 && l[i].order === l[j].order) fail(`${id} L${lv}: copies ${l[j].c.copy} and ${l[i].c.copy} have their answers in the same places`); }
  }
  console.log(`${IDS.length} types, ${n} copies built without a browser, ${bad} faults`);
  if (!bad && process.argv.includes('--write')) { fs.writeFileSync(FILE, JSON.stringify(wave, null, 2) + '\n'); console.log('written ' + path.relative(WG, FILE)); }
  process.exit(bad ? 1 : 0);
}

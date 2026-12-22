/** Level Set config: Year pages, Dutch groep 5, batch nl-lit-3 (Daily Teaching System), 2026-12-22. PDF only.
 *  91 types of other languages with their own Dutch page (types/_shared/native/nl.lit-3.js) and seventeen new Dutch spelling and
 *  grammar types (G3-101 to G3-117, types/_shared/nl-lit-3-new.js), in the order of the year. The proof is qa/verify-nl-lit-3.js.
 *  Themeless: a copy = a seed. Every Dutch face is NEW. Noindex.
 *  node tools/level-set/year-lit-3-nl.config.js [--write]   checks (or writes) waves/wave-yjd-nl.json: every copy builds and differs. */
'use strict';
const IDS = (
  'G3-693 G3-695 G3-692 G3-691 G3-696 G3-263 G3-101 G3-102 G3-448 G3-444 G3-103 G3-670 G3-671 G3-973 G3-829 G3-672 G3-465 G3-676 G3-982 G3-680 G3-678 G3-981 G3-780 G3-677 '
  + 'G3-443 G3-662 G3-971 G3-663 G3-664 G3-502 G3-679 G3-941 G3-574 G3-697 G3-980 G3-978 G3-979 G3-104 G3-105 G3-106 G3-107 G3-654 G3-108 G3-655 G3-685 G3-983 G3-686 G3-684 '
  + 'G3-688 G3-689 G3-984 G3-653 G3-109 G3-110 G3-450 G3-659 G3-111 G3-661 G3-536 G3-458 G3-698 G3-977 G3-699 G3-700 G3-701 G3-702 G3-674 G3-469 G3-763 G3-468 G3-673 G3-975 '
  + 'G3-530 G3-112 G3-657 G3-934 G3-658 G3-454 G3-442 G3-449 G3-970 G3-665 G3-986 G3-262 G3-113 G3-707 G3-114 G3-115 G3-116 G3-117 G3-668 G3-704 G3-703 G3-457 G3-694 G3-705 '
  + 'G3-781 G3-459 G3-683 G3-976 G3-974 G3-675 G3-681 G3-682 G3-758 G3-266 G3-439 G3-690'
).split(' ');
module.exports = {
  prefix: 'yjd',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-nl-lit-3.js)
  seeds: 60,
  allowFewer: true,
  note: `Level Set 2026-12-22: Year pages, Dutch groep 5 (spelling, werkwoorden, taal, lezen, schrijven, spreken en luisteren). ${IDS.length} page types in Dutch, three levels each, PDF only.`,
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'nl' && IDS.includes(id),
};

if (require.main === module) {
  const fs = require('fs'), path = require('path'), WG = path.join(__dirname, '..', '..');
  const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
  const { loadType } = require('../../lib/load-types.js'), { makeRng, instanceSeed } = require('../../lib/rng.js');
  const FIRST = { 2: 1, 1: 6, 3: 11 }, FILE = path.join(WG, 'waves', 'wave-yjd-nl.json');
  const wave = { id: 'wave-yjd-nl', _note: module.exports.note, indexable: false, interactive: false, seedEpoch: 1, locales: ['nl'], themes: [], themesPerType: 1, difficulties: [1, 2, 3], types: IDS, levels: {} };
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

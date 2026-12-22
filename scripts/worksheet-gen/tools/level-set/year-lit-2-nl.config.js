/** Level Set config: Year pages, Dutch groep 4, batch nl-lit-2 (Daily Teaching System), 2026-12-22. PDF only.
 *  43 types of other languages with their own Dutch page (types/_shared/native/nl.lit-2.js) and fourteen new Dutch spelling types
 *  (G2-101 to G2-114, types/_shared/nl-lit-2-new.js). The proof is qa/verify-nl-lit-2.js. Themeless: a copy = a seed. Every Dutch
 *  face is NEW. Noindex.
 *  node tools/level-set/year-lit-2-nl.config.js [--write]   checks (or writes) waves/wave-yjc-nl.json: every copy builds and differs. */
'use strict';
const IDS = ('G2-101 G2-102 G2-103 G2-104 G2-105 G2-106 G2-107 G2-108 G2-109 G2-110 G2-111 G2-112 G2-113 G2-114 G2-655 G2-656 G2-657 G2-659 G2-927 G2-642 G2-638 G1-594 G2-639 G2-922 G2-713 G2-674 G2-675 G2-653 G2-654 '
  + 'G2-930 G2-640 G2-929 G2-643 G2-920 G2-650 G2-891 G2-660 G2-923 G2-925 G2-741 G2-662 G2-651 G2-652 G2-663 G2-664 G2-665 G2-666 G2-889 G2-668 G2-412 G2-714 G2-715 G2-669 G2-888 G2-670 G2-672 G2-673').split(' ');
module.exports = {
  prefix: 'yjc',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pages themselves keep the copies apart (qa/verify-nl-lit-2.js)
  seeds: 60,
  allowFewer: true,
  note: `Level Set 2026-12-22: Year pages, Dutch groep 4 (spelling, lezen, woorden, schrijven, spreken en luisteren). ${IDS.length} page types in Dutch, three levels each, PDF only.`,
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'nl' && IDS.includes(id),
};

if (require.main === module) {
  const fs = require('fs'), path = require('path'), WG = path.join(__dirname, '..', '..');
  const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
  const { loadType } = require('../../lib/load-types.js'), { makeRng, instanceSeed } = require('../../lib/rng.js');
  const FIRST = { 2: 1, 1: 6, 3: 11 }, FILE = path.join(WG, 'waves', 'wave-yjc-nl.json');
  const wave = { id: 'wave-yjc-nl', _note: module.exports.note, indexable: false, interactive: false, seedEpoch: 1, locales: ['nl'], themes: [], themesPerType: 1, difficulties: [1, 2, 3], types: IDS, levels: {} };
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

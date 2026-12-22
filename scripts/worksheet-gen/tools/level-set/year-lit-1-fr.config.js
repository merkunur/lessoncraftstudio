/** Level Set config: Year pages, French CP, batch fr-lit-1 (Daily Teaching System), 2026-12-22. PDF only.
 *  Fourteen new French types (G1-051 to G1-064) and 23 types of other languages with their own French page
 *  (types/_shared/native/fr.lit-1.js). Reviewed (stage-p/fr/lit-1/REVIEW.tsv), every finding applied at the source.
 *  Themeless: a copy = a seed; copies 1 and 2, 3 and 4 … of a level share no row. Every French face is NEW (noPublished). Noindex.
 *
 *  Six types have units (the 33 sound lessons of G1-051 and G1-052, two units in G1-053, G1-054, G1-061, G1-062). EVERY UNIT
 *  has its own ladder of 15 copies (level 2 = 1-5, level 1 = 6-10, level 3 = 11-15; the unit stands in the title, the slug
 *  and the deck id). build-waves.js numbers a face, not a unit, so this file writes its wave itself:
 *
 *    node tools/level-set/year-lit-1-fr.config.js --write   → waves/wave-yia-fr.json, after building every copy of it
 *    node tools/level-set/year-lit-1-fr.config.js           → builds every copy of the file, nothing written (no browser) */
'use strict';
const { PAGES } = require('../../types/_shared/native/_fr-lit-1-pages.js');
const NEW = Array.from({ length: 14 }, (_, i) => `G1-${String(51 + i).padStart(3, '0')}`);
const IDS = NEW.concat(Object.keys(PAGES));
module.exports = {
  prefix: 'yia',
  themeless: true,
  interactive: false,   // PDF only
  titleMax: 100,
  maxCopies: 5,
  maxShared: 99,
  shareFrac: 1,         // the pairs are kept apart by the pages themselves (qa/verify-fr-lit-1.js); five copies in a row differ
  seeds: 60,
  allowFewer: true,
  unitLadders: true,    // one ladder a unit (above)
  note: 'Level Set 2026-12-22: Year pages, French CP (français). 37 page types in French, three levels each, one ladder a sound or unit, PDF only.',
  faces: Object.fromEntries(IDS.map((id) => [id, { levels: [2, 1, 3], noPublished: true }])),
  include: (loc, id) => loc === 'fr' && IDS.includes(id),
};

if (require.main === module) {
  const fs = require('fs'), path = require('path'), WG = path.join(__dirname, '..', '..');
  const cheerio = require(require.resolve('cheerio', { paths: [WG, path.join(WG, '..', '..')] }));
  const { loadType } = require('../../lib/load-types.js'), { makeRng, instanceSeed } = require('../../lib/rng.js');
  const FIRST = { 2: 1, 1: 6, 3: 11 }, FILE = path.join(WG, 'waves', 'wave-yia-fr.json');
  const unitsOf = (t) => (t.unitAxis && t.unitAxis.applicable ? t.unitAxis.units('fr') : [null]);
  const wave = { id: 'wave-yia-fr', _note: module.exports.note, indexable: false, interactive: false, seedEpoch: 1, locales: ['fr'], themes: [], themesPerType: 1, difficulties: [1, 2, 3], types: IDS, levels: {} };
  for (const id of IDS) { const us = unitsOf(loadType(id)); wave.levels[id] = {}; for (const lv of [1, 2, 3]) wave.levels[id][lv] = us.flatMap((unit) => [1, 2, 3, 4, 5].map((s) => ({ copy: FIRST[lv] + s - 1, unit, seedVariant: s }))); }
  const W = process.argv.includes('--write') ? wave : JSON.parse(fs.readFileSync(FILE, 'utf8'));
  let n = 0, bad = 0; const fail = (m) => { bad++; if (bad < 30) console.log('FAIL ' + m); };
  if (JSON.stringify(W) !== JSON.stringify(wave)) fail('the wave file is not the one of this config');
  for (const id of W.types) for (const lv of [1, 2, 3]) {
    const t = loadType(id), by = new Map();
    for (const c of W.levels[id][lv]) {
      let r; try { r = t.build({ theme: null, difficulty: lv, locale: 'fr', unit: c.unit }, { rng: makeRng(instanceSeed({ typeId: id, theme: null, difficulty: lv, seedEpoch: W.seedEpoch, variant: c.seedVariant, unit: c.unit })), variant: c.copy, seedVariant: c.seedVariant }); } catch (e) { fail(`${id} ${c.unit || ''} L${lv} copy ${c.copy}: ${e.message}`); continue; }
      n++; const $ = cheerio.load(r.bodyHtml, null, false); $('style').remove();
      const rows = $('[data-c3-item]').map((i, e) => `${$(e).attr('data-fr-calc')}=${$(e).attr('data-c3-key')}`).get(), order = $('[data-c3-item]').map((i, e) => $(e).find('[data-c3-opt]').map((j, o) => $(o).attr('data-c3-right')).get().join('')).get().filter(Boolean).join('|');
      const s = $.root().text().replace(/\s+/g, ' ') + rows.join('|') + (r.bodyHtml.match(/src="[^"]*"/g) || []).join('') + (r.extraPages || []).map((x) => cheerio.load(x.bodyHtml).root().text()).join(' ');
      const k = c.unit || '-'; if (!by.has(k)) by.set(k, []); by.get(k).push({ c, s, order });
    }
    for (const [u, l] of by) for (let i = 0; i < l.length; i++) for (let j = 0; j < i; j++) { if (l[i].s === l[j].s) fail(`${id} ${u} L${lv}: copies ${l[j].c.copy} and ${l[i].c.copy} are the same`); if (i === j + 1 && j % 2 === 0 && l[i].order.length > 24 && l[i].order === l[j].order) fail(`${id} ${u} L${lv}: copies ${l[j].c.copy} and ${l[i].c.copy} have their answers in the same places`); }
  }
  console.log(`${n} copies built without a browser, ${bad} faults`);
  if (!bad && process.argv.includes('--write')) { fs.writeFileSync(FILE, JSON.stringify(wave, null, 2) + '\n'); console.log('written ' + path.relative(WG, FILE)); }
  process.exit(bad ? 1 : 0);
}

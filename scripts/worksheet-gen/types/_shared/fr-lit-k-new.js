/**
 * fr-lit-k-new.js: the factory of K-111 to K-125, the fifteen types that the French grande section year needs and no type had
 * (batch fr-lit-k, Daily Teaching System, 2026-12-22). Printed in French only until another language adds its own page as a
 * native entry (types/_shared/native/<loc>.*.js) with its own words. K-114, K-116 and K-117 have units (one unit a lesson).
 */
'use strict';
const K = require('./native/_fr-lit-k-kit.js');
const MODES = { ...require('./native/_fr-lit-k-modes-c.js'), ...require('./native/_fr-lit-k-modes-d.js') };
const { NEW, UNITS } = require('./native/_fr-lit-k-pages.js');
function makeFrLitKType(id) {
  const p = NEW[id], units = UNITS[id] ? Object.keys(UNITS[id]) : null;
  if (!p) throw new Error('fr-lit-k-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: 'K', assetClass: 'icon-placement', exerciseType: p.exerciseType,
    themeAxis: { applicable: false },
    ...(units ? { unitAxis: { applicable: true, units: () => units.slice(), exemplar: () => units[0], tokens: (u) => { const w = UNITS[id][u]; return { U: w, L: w.replace(/ /g, '\u00a0'), UNIT: w }; }, word: (u) => UNITS[id][u] } } : {}),
    onlyLocales: ['fr'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: { en: { title: p.en[0], instruction: p.en[2] } },
    skillSentence: { fr: { full: p.full, short: p.short } },
    build({ difficulty, locale, unit }, ctx) {
      if (String(locale || 'en').slice(0, 2) !== 'fr') throw new Error(`${id}: printed in French only (no ${locale} page yet)`);
      const u = units ? unit || units[0] : null;
      if (units && !units.includes(u)) throw new Error(`${id}: no unit ${u}`);
      const out = K.root(p.mode, MODES[p.mode], difficulty, units ? { ...ctx, unit: u } : ctx);
      if (u) out.meta.unit = u;
      return out;
    },
    levelSetWords: K.levelSetWords,
    verify: K.verify,
  };
}
module.exports = { makeFrLitKType };

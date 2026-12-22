/**
 * sv-last-new.js: the factory of G2-037 to G2-039 and G3-009 to G3-012, the seven pages in bild (Lgr22, årskurs 1-3) that no
 * type of any language had (batch sv-units-last, Daily Teaching System, 2026-12-22). Printed in Swedish only until another
 * language adds its own page as a native entry; that page takes the modes of native/_sv-last-modes.js with its own bank.
 */
'use strict';
const K = require('./native/_sv-world-3-kit.js');
const MODES = require('./native/_sv-last-modes.js').make(require('../../data/sach/sv-last.js'), K);
const { NEW } = require('./native/_sv-last-pages.js');
function makeSvLastType(id) {
  const p = NEW[id];
  if (!p) throw new Error('sv-last-new: unknown type ' + id);
  return {
    id, slug: p.slug, gradeBand: id.slice(0, 2), assetClass: 'icon-placement', exerciseType: p.exerciseType,
    themeAxis: { applicable: false },
    onlyLocales: ['sv'],
    difficulty: { 1: {}, 2: {}, 3: {} },
    i18n: { en: { title: p.en[0], instruction: p.en[2] } },
    skillSentence: { sv: { full: p.full, short: p.short } },
    build({ difficulty, locale }, ctx) {
      if (String(locale || 'en').slice(0, 2) !== 'sv') throw new Error(`${id}: printed in Swedish only (no ${locale} page yet)`);
      return K.buildMode(p.mode, p.title, MODES[p.mode], difficulty, ctx);
    },
    levelSetWords: K.levelSetWords,
    verify: K.verify,
  };
}
module.exports = { makeSvLastType };

/** G2-596 — Melt It, Freeze It Back (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-076). dk-g2.js mode 'g2-melt-back'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
// German page (Batch SU-3, 2026-12-08): the English build unchanged; German texts in data/sach/su-de-3-german.js
const { germanize } = require('../_shared/su-de-1-german.js');
module.exports = germanize(makeG2Type({
  id: 'G2-596', slug: 'melt-it-freeze-it-back', mode: 'g2-melt-back', exerciseType: 'science-sort',
  difficulty: {"1":{"items":2},"2":{"items":3},"3":{"items":3,"frame":true}},
  i18n: { en: { title: "Melt It, Freeze It Back", instruction: "Draw each one before, after warming, and after cooling. Circle if it changed back." } },
}), 'su-de-3-german.js');
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-596'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-596'));

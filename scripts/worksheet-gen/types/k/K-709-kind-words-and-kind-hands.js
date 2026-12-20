/** K-709 — Kind Words and Kind Hands (Batch K2, Daily Teaching System Stage D-5, 2026-11-23; health en-K unit 0 lesson 3 (NHES.4.2.5)). dk-k2.js mode 'k2-kind'. English only. */
'use strict';
const { makeK2Type } = require('../_shared/dk-k2.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeK2Type({
  id: 'K-709', slug: 'kind-words-and-kind-hands', mode: 'k2-kind', exerciseType: 'feelings',
  difficulty: {"1":{"trace":true},"2":{"rows":3},"3":{"rows":3,"faces":true}},
  i18n: { en: { title: "Kind Words and Kind Hands", instruction: "Look at the child in each row. Circle what a kind friend does." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-709'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-709'));

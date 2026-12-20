/** G1-628 — Cup Telephone Tests (Batch 1, Daily Teaching System Stage D-5, 2026-11-23; science en-1-035). dk-g1.js mode 'g1-cup-phone'. English only. */
'use strict';
const { makeG1Type } = require('../_shared/dk-g1.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG1Type({
  id: 'G1-628', slug: 'cup-telephone-tests', mode: 'g1-cup-phone', exerciseType: 'science-sort',
  difficulty: {"1":{"tests":2},"2":{"tests":3,"draw":true},"3":{"tests":3,"draw":true,"change":true}},
  i18n: { en: { title: "Cup Telephone Tests", instruction: "Circle the cups and the string we used, and draw our telephone. For each test, circle “I heard it” or “I did not hear it.”" } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-628'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-628'));

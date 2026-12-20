/** G2-624 — Two Stories of the Same Day (Batch S2, Daily Teaching System Stage D-5, 2026-11-25; social en-2-051 (change of G3-579)). dk-social-2.js mode 's2-accounts'. English only. */
'use strict';
const { makeS2Type } = require('../_shared/dk-social-2.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeS2Type({
  id: 'G2-624', slug: 'two-stories-of-the-same-day', mode: 's2-accounts', exerciseType: 'reading-comprehension',
  difficulty: {"1":{"short":true},"2":{},"3":{"why":true}},
  i18n: { en: { title: "Two Stories of the Same Day", instruction: "Read both stories. Underline what both stories say in blue and what only one story says in orange." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-624'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-624'));

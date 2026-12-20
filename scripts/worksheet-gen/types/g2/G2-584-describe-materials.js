/** G2-584 — Describe Materials (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-061). dk-g2.js mode 'g2-properties'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG2Type({
  id: 'G2-584', slug: 'describe-materials', mode: 'g2-properties', exerciseType: 'science-sort',
  difficulty: {"1":{"mats":4,"tests":2},"2":{"mats":6,"tests":4,"sort":true},"3":{"mats":6,"tests":4,"frame":true}},
  i18n: { en: { title: "Describe Materials", instruction: "Test each material and circle what you found. Then sort the materials two ways." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-584'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-584'));

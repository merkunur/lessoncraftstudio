/** G1-638 — Animal Parents and Babies (Batch 1, Daily Teaching System Stage D-5, 2026-11-23; science en-1-050). dk-g1.js mode 'g1-animal-parents'. English only. */
'use strict';
const { makeG1Type } = require('../_shared/dk-g1.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG1Type({
  id: 'G1-638', slug: 'animal-parents-and-babies', mode: 'g1-animal-parents', exerciseType: 'animal-life-cycles',
  difficulty: {"1":{"families":2},"2":{"families":4,"turtle":true},"3":{"families":3,"frame":true,"turtle":true}},
  i18n: { en: { title: "Animal Parents and Babies", instruction: "Circle what you found out each parent and baby does. Then circle the parent that never takes care of its babies." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-638'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-638'));

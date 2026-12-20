/** K-691 — What Do Animals Eat? (Batch K, Daily Teaching System Stage D-5, 2026-11-23; science en-K-011). dk-kinder.js mode 'eats'. English only. */
'use strict';
const { makeDkKinderType } = require('../_shared/dk-kinder.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeDkKinderType({
  id: 'K-691', slug: 'what-do-animals-eat', mode: 'eats', exerciseType: 'habitats',
  difficulty: {"1":{"rows":4},"2":{"rows":5},"3":{"rows":5,"draw":true}},
  i18n: { en: { title: "What Do Animals Eat?", instruction: "Circle every food each animal eats. Some animals eat plants and animals." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-691'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-691'));

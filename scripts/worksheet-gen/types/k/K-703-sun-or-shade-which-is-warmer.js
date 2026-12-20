/** K-703 — Sun or Shade: Which Is Warmer? (Batch K, Daily Teaching System Stage D-5, 2026-11-23; science en-K-028). dk-kinder.js mode 'sun-shade'. English only. */
'use strict';
const { makeDkKinderType } = require('../_shared/dk-kinder.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeDkKinderType({
  id: 'K-703', slug: 'sun-or-shade-which-is-warmer', mode: 'sun-shade', exerciseType: 'earth-and-space',
  difficulty: {"1":{"pairs":2},"2":{"pairs":4},"3":{"pairs":3,"thermo":true}},
  i18n: { en: { title: "Sun or Shade: Which Is Warmer?", instruction: "Feel each thing in the sun and in the shade. Color the circle of the warmer one red and the cooler one blue." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-703'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-703'));

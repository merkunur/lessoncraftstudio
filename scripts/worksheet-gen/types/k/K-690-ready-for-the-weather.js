/** K-690 — Ready for the Weather (Batch K, Daily Teaching System Stage D-5, 2026-11-23; science en-K-009). dk-kinder.js mode 'storm'. English only. */
'use strict';
const { makeDkKinderType } = require('../_shared/dk-kinder.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeDkKinderType({
  id: 'K-690', slug: 'ready-for-the-weather', mode: 'storm', exerciseType: 'weather-symbols',
  difficulty: {"1":{"rows":2},"2":{"rows":4},"3":{"rows":4,"draw":true}},
  i18n: { en: { title: "Ready for the Weather", instruction: "Look at the weather in each row. Circle what you should do, wear, or bring." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-690'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-690'));

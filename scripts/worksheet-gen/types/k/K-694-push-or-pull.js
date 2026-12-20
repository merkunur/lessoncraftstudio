/** K-694 — Push or Pull? (Batch K, Daily Teaching System Stage D-5, 2026-11-23; science en-K-014). dk-kinder.js mode 'pushpull'. English only. */
'use strict';
const { makeDkKinderType } = require('../_shared/dk-kinder.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeDkKinderType({
  id: 'K-694', slug: 'push-or-pull', mode: 'pushpull', exerciseType: 'science-sort',
  difficulty: {"1":{"cards":4},"2":{"cards":8},"3":{"cards":6,"draw":true}},
  i18n: { en: { title: "Push or Pull?", instruction: "Look at each picture. Draw a line to push or to pull." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-694'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-694'));

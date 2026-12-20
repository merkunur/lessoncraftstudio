/** K-705 — I Can Do It! (Batch K, Daily Teaching System Stage D-5, 2026-11-23; health en-K-002). dk-kinder.js mode 'i-can'. English only. */
'use strict';
const { makeDkKinderType } = require('../_shared/dk-kinder.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeDkKinderType({
  id: 'K-705', slug: 'i-can-do-it', mode: 'i-can', exerciseType: 'all-about-me',
  difficulty: {"1":{"frames":1},"2":{"frames":2},"3":{"frames":2,"write":true}},
  i18n: { en: { title: "I Can Do It!", instruction: "Draw something you are good at and something you are learning. Circle every person who helps you, and draw your family in the empty box." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-705'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-705'));

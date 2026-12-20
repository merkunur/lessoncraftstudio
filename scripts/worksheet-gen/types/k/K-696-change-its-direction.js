/** K-696 — Change Its Direction (Batch K, Daily Teaching System Stage D-5, 2026-11-23; science en-K-016). dk-kinder.js mode 'direction'. English only. */
'use strict';
const { makeDkKinderType } = require('../_shared/dk-kinder.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeDkKinderType({
  id: 'K-696', slug: 'change-its-direction', mode: 'direction', exerciseType: 'science-sort',
  difficulty: {"1":{"cards":2,"options":true},"2":{"cards":4},"3":{"cards":2,"game":true}},
  i18n: { en: { title: "Change Its Direction", instruction: "We look down at the floor from above. The ball rolls and gets a push. Draw an arrow to show where it goes." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-696'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-696'));

/** K-752 — What Must the Boat Do? (English C3 batch T1, Daily Teaching System, 2026-12-14; K-2-ETS1-1; unit k-sink-float-boats). curr-en-t1.js mode 't1-boat'. English only. */
'use strict';
const { makeT1Type } = require('../_shared/curr-en-t1.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeT1Type({
  id: 'K-752', slug: 'what-must-the-boat-do', mode: 't1-boat', exerciseType: 'science-sort', gradeBand: 'K',
  difficulty: { 1: {}, 2: {}, 3: {} },
  i18n: { en: { title: "What Must the Boat Do?", instruction: "Listen to the problem. Circle the picture that shows what the boat must do." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-752'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-752'));

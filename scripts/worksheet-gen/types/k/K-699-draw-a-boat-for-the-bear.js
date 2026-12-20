/** K-699 — Draw a Boat for the Bear (Batch K, Daily Teaching System Stage D-5, 2026-11-23; science en-K-020). dk-kinder.js mode 'boat-plan'. English only. */
'use strict';
const { makeDkKinderType } = require('../_shared/dk-kinder.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeDkKinderType({
  id: 'K-699', slug: 'draw-a-boat-for-the-bear', mode: 'boat-plan', exerciseType: 'sink-or-float',
  difficulty: {"1":{"outline":true},"2":{},"3":{"label":true}},
  i18n: { en: { title: "Draw a Boat for the Bear", instruction: "Circle the things that floated in our test, and draw other things we tested in the empty boxes. Draw a boat that could carry our bear." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-699'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-699'));

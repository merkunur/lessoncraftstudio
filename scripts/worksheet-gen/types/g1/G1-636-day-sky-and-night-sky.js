/** G1-636 — Day Sky and Night Sky (Batch 1, Daily Teaching System Stage D-5, 2026-11-23; science en-1-045). dk-g1.js mode 'g1-day-night'. English only. */
'use strict';
const { makeG1Type } = require('../_shared/dk-g1.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG1Type({
  id: 'G1-636', slug: 'day-sky-and-night-sky', mode: 'g1-day-night', exerciseType: 'earth-and-space',
  difficulty: {"1":{"bank":true},"2":{},"3":{"frame":true}},
  i18n: { en: { title: "Day Sky and Night Sky", instruction: "Draw what you can see in the day sky and in the night sky." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-636'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-636'));

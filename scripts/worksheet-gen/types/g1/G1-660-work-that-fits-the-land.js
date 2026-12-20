/** G1-660 — Work That Fits the Land (Batch S1, Daily Teaching System Stage D-5, 2026-11-24; social en-1-028). dk-social-1.js mode 's1-landwork'. English only. */
'use strict';
const { makeS1Type } = require('../_shared/dk-social-1.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeS1Type({
  id: 'G1-660', slug: 'work-that-fits-the-land', mode: 's1-landwork', exerciseType: 'maps',
  difficulty: {"1":{"n":2},"2":{"n":4},"3":{"n":4,"frame":true}},
  i18n: { en: { title: "Work That Fits the Land", instruction: "Draw a line from each worker to the land where the work is done." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G1-660'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-660'));

/** G2-592 — Water Shapes the Land (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-072). dk-g2.js mode 'g2-erosion'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG2Type({
  id: 'G2-592', slug: 'water-shapes-the-land', mode: 'g2-erosion', exerciseType: 'earth-and-space',
  difficulty: {"1":{},"2":{"tally":true},"3":{"tally":true,"frame":true}},
  i18n: { en: { title: "Water Shapes the Land", instruction: "Draw the sand hill before and after. Tally the cups of water. Circle what you saw." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-592'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-592'));

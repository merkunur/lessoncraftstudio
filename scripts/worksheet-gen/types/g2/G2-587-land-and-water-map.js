/** G2-587 — Land and Water Map (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-065). dk-g2.js mode 'g2-map'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG2Type({
  id: 'G2-587', slug: 'land-and-water-map', mode: 'g2-map', exerciseType: 'maps',
  difficulty: {"1":{},"2":{"labels":true},"3":{"own":true}},
  i18n: { en: { title: "Land and Water Map", instruction: "Color the key, then the map. Write the word from the word bank for each number." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-587'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-587'));

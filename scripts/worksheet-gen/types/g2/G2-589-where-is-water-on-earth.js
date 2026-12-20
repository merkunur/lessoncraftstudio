/** G2-589 — Where Is Water on Earth? (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-067). dk-g2.js mode 'g2-water-sort'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG2Type({
  id: 'G2-589', slug: 'where-is-water-on-earth', mode: 'g2-water-sort', exerciseType: 'earth-and-space',
  difficulty: {"1":{"cards":6},"2":{"cards":8,"grid":true},"3":{"cards":8,"grid":true,"frame":true}},
  i18n: { en: { title: "Where Is Water on Earth?", instruction: "Cut out the cards. Glue each one in the box that tells if it is liquid or solid, salty or fresh." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-589'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-589'));

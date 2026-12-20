/** K-723 — A Map of a Neighborhood (Batch SK, Daily Teaching System Stage D-5, 2026-11-24; social en-K-016). dk-social-k.js mode 'sk-hood'. English only. */
'use strict';
const { makeSkType } = require('../_shared/dk-social-k.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeSkType({
  id: 'K-723', slug: 'a-map-of-a-neighborhood', mode: 'sk-hood', exerciseType: 'maps',
  difficulty: {"1":{"places":3,"trace":true},"2":{"places":5},"3":{"places":5,"lot":true}},
  i18n: { en: { title: "A Map of a Neighborhood", instruction: "Circle the school. Put an X on the park. Draw a path along the streets from the house with the red door to the school." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'K-723'));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-723'));

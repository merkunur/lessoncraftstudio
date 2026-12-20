/** G2-601 — Be a Pollinator (Batch 2, Daily Teaching System Stage D-5, 2026-11-24; science en-2-082). dk-g2.js mode 'g2-pollinator'. English only. */
'use strict';
const { makeG2Type } = require('../_shared/dk-g2.js');
// German page (Batch DE-SU-C, 2026-12-17): made from the English build; every other build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeG2Type({
  id: 'G2-601', slug: 'be-a-pollinator', mode: 'g2-pollinator', exerciseType: 'plants',
  difficulty: {"1":{"flowers":2},"2":{"flowers":4},"3":{"flowers":4,"frame":true}},
  i18n: { en: { title: "Be a Pollinator", instruction: "Draw the bee’s path from flower to flower. If a flower got chalk from another flower, color its circle with that chalk color." } },
}), 'en');
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, 'G2-601'));
// NOSO-2 (2026-12-10): a Swedish build prints this page in Swedish (lesson sv-no-2-055; texts in data/noso/noso-sv-2-swedish.js); every other build is unchanged.
module.exports = require('../_shared/noso-sv-2.js').swedify2(module.exports);
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-601'));

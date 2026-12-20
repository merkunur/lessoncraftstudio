/** G1-834 — Common Food Allergies: Know Them, Respect Friends (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.1.8.A; unit g1-healthy-habits-food; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g1.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G1-834", slug: "common-food-allergies-respect-friends",
  i18n: { en: { title: "Common Food Allergies: Know Them, Respect Friends", instruction: "Read the box. Circle the food that is a common food allergy." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-834"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-834'));

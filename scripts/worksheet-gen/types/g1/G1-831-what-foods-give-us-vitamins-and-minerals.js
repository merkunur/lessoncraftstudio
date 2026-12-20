/** G1-831 — What Foods Give Us: Vitamins and Minerals (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.1.6.A; unit g1-healthy-habits-food; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g1.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-C, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G1-831", slug: "what-foods-give-us-vitamins-and-minerals",
  i18n: { en: { title: "What Foods Give Us: Vitamins and Minerals", instruction: "Read the box. Circle the food group of each food." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-831"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-831'));

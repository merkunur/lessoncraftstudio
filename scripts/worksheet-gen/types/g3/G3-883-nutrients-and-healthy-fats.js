/** G3-883 — Nutrients and Fats: What They Do (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.6.A, HE.3.6.D; unit g3-healthy-body-healthy-choices; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-D, 2026-12-17): the English build unchanged; German texts in data/sach/su-de-3d-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "G3-883", slug: "nutrients-and-healthy-fats",
  i18n: { en: { title: "Nutrients and Fats: What They Do", instruction: "Read the box. Circle the job of each nutrient." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-883"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-883'));

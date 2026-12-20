/** G1-896 — Something Online Feels Wrong: How to Get Help (English Texas batch TX5, Daily Teaching System, 2026-12-15; HE.1.12; unit g1-staying-safe; American English only). curr-en-tx5.js, bank data/curr-en/tx5-g1.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
// German page (Batch DE-SU-B, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx5Type({
  id: "G1-896", slug: "something-online-feels-wrong-how-to-get-help", exerciseType: "healthy-habits",
  i18n: { en: { title: "Something Online Feels Wrong: How to Get Help", instruction: "Number the steps. Then check the best answers." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-896"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-896'));

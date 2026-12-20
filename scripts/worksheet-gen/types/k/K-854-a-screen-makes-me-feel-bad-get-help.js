/** K-854 — A Screen Makes Me Feel Bad? Stop and Get Help (English Texas batch TX5, Daily Teaching System, 2026-12-15; HE.K.11; unit k-keeping-safe; American English only). curr-en-tx5.js, bank data/curr-en/tx5-k.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx5Type({
  id: "K-854", slug: "a-screen-makes-me-feel-bad-get-help", exerciseType: "healthy-habits",
  i18n: { en: { title: "A Screen Makes Me Feel Bad? Stop and Get Help", instruction: "Listen to each card. Circle the happy face or the sad face." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-854"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-854'));

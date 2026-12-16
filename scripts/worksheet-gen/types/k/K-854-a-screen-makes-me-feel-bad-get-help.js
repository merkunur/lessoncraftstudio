/** K-854 — A Screen Makes Me Feel Bad? Stop and Get Help (English Texas batch TX5, Daily Teaching System, 2026-12-15; HE.K.11; unit k-keeping-safe; American English only). curr-en-tx5.js, bank data/curr-en/tx5-k.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "K-854", slug: "a-screen-makes-me-feel-bad-get-help", exerciseType: "healthy-habits",
  i18n: { en: { title: "A Screen Makes Me Feel Bad? Stop and Get Help", instruction: "Listen to each card. Circle the happy face or the sad face." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-854"));

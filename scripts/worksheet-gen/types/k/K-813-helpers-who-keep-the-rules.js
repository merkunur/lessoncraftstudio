/** K-813 — Helpers Who Keep the Rules (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.K.8.B; unit k-me-and-my-school; American English only). curr-en-tx2.js, bank data/curr-en/tx2-k.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx2Type({
  id: "K-813", slug: "helpers-who-keep-the-rules",
  i18n: { en: { title: "Helpers Who Keep the Rules", instruction: "Listen to the box. Circle the helper for each question." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-813"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-813'));

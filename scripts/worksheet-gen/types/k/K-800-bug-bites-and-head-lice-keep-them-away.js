/** K-800 — Bug Bites and Head Lice: Keep Them Away (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.K.2.D; unit k-healthy-and-safe; American English only). curr-en-tx1.js, bank data/curr-en/tx1-k.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "K-800", slug: "bug-bites-and-head-lice-keep-them-away",
  i18n: { en: { title: "Bug Bites and Head Lice: Keep Them Away", instruction: "Listen to the box. Circle the right picture for each question." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-800"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-800'));

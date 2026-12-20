/** K-801 — Water and Just-Right Portions (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.K.6.A, HE.K.6.B; unit k-healthy-and-safe; American English only). curr-en-tx1.js, bank data/curr-en/tx1-k.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "K-801", slug: "water-and-just-right-portions",
  i18n: { en: { title: "Water and Just-Right Portions", instruction: "Listen to the box. Circle the right picture for each question." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-801"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-801'));

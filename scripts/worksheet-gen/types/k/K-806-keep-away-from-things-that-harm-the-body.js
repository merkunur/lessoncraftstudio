/** K-806 — Keep Away From Things That Harm the Body (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.K.13.B; unit k-healthy-and-safe; American English only; a sensitive topic, worded as US elementary health curricula do). curr-en-tx1.js, bank data/curr-en/tx1-k.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "K-806", slug: "keep-away-from-things-that-harm-the-body",
  i18n: { en: { title: "Keep Away From Things That Harm the Body", instruction: "Listen to the box. Circle the right pictures and a face for each card." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-806"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-806'));

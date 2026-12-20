/** K-808 — Bullying: Say Stop, Help and Tell (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.K.12.A, HE.K.12.B, HE.K.12.C; unit k-feelings-and-friends; American English only; a sensitive topic, worded as US elementary health curricula do). curr-en-tx1.js, bank data/curr-en/tx1-k.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx1Type({
  id: "K-808", slug: "bullying-say-stop-help-and-tell",
  i18n: { en: { title: "Bullying: Say Stop, Help and Tell", instruction: "Listen to the box. Circle a face: does it help or hurt?" } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-808"));
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'K-808'));

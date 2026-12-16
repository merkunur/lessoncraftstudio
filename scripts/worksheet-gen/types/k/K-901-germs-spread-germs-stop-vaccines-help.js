/** K-901 — Germs Spread, Germs Stop, Vaccines Help (English Texas batch TX7b, Daily Teaching System, 2026-12-16; HE.K.2.C, HE.1.2.C; unit k-healthy-and-safe; g1-healthy-habits-food (levels 2 and 3); American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
// German page (Batch DE-SU-A, 2026-12-16): the English build unchanged; German texts in data/sach/su-de-k-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeTx7bType({
  id: "K-901", slug: "germs-spread-germs-stop-vaccines-help", exerciseType: "healthy-habits",
  i18n: { en: { title: "Germs Spread, Germs Stop, Vaccines Help", instruction: "Listen to each card. Circle stops germs or spreads germs." } },
}));
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-901"));

/** G2-883 — Poisoning: What to Do and Whom to Call (English Texas batch TX5, Daily Teaching System, 2026-12-15; HE.2.15; unit g2-staying-safe-and-telling; American English only). curr-en-tx5.js, bank data/curr-en/tx5-g2.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "G2-883", slug: "poisoning-what-to-do-and-whom-to-call", exerciseType: "healthy-habits",
  i18n: { en: { title: "Poisoning: What to Do and Whom to Call", instruction: "Sort the cards. Then number the steps." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-883"));

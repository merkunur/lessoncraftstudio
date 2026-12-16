/** G1-897 — Poisoning: Look, Do Not Touch, Get Help (English Texas batch TX5, Daily Teaching System, 2026-12-15; HE.1.15; unit g1-staying-safe; American English only). curr-en-tx5.js, bank data/curr-en/tx5-g1.js. */
'use strict';
const { makeTx5Type } = require('../_shared/curr-en-tx5.js');
module.exports = makeTx5Type({
  id: "G1-897", slug: "poisoning-look-do-not-touch-get-help", exerciseType: "healthy-habits",
  i18n: { en: { title: "Poisoning: Look, Do Not Touch, Get Help", instruction: "Read each card. Circle “could be poisoning” or “safe.”" } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-897"));

/** K-902 — Sharp and Dangerous Things (English Texas batch TX7b, Daily Teaching System, 2026-12-16; HE.K.10.B; unit k-keeping-safe; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
module.exports = makeTx7bType({
  id: "K-902", slug: "sharp-and-dangerous-things", exerciseType: "healthy-habits",
  i18n: { en: { title: "Sharp and Dangerous Things", instruction: "Circle can hurt or safe for each picture." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-902"));

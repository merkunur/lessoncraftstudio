/** G3-897 — Consent of the Governed (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.3.8.B; unit g3-how-our-government-works; American English only). curr-en-tx2.js, bank data/curr-en/tx2-g3.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G3-897", slug: "consent-of-the-governed",
  i18n: { en: { title: "Consent of the Governed", instruction: "Read the box. Circle consent of the governed or no consent." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-897"));

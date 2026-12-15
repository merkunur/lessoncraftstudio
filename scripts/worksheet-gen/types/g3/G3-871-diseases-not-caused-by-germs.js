/** G3-871 — Diseases Not Caused by Germs (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.2.F; unit g3-wellness-and-health-care; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G3-871", slug: "diseases-not-caused-by-germs",
  i18n: { en: { title: "Diseases Not Caused by Germs", instruction: "Read the box. Caused by germs or not? Circle one for each disease." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-871"));

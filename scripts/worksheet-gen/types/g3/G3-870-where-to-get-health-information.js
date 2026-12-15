/** G3-870 — Where to Get Health Information (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.2.B; unit g3-wellness-and-health-care; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G3-870", slug: "where-to-get-health-information",
  i18n: { en: { title: "Where to Get Health Information", instruction: "Read the box. Is each source reliable? Circle one." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-870"));

/** G1-866 — Count On and Count Back to 120 (English Texas batch TX3, Daily Teaching System, 2026-12-15; 1.5.A; unit g1-hundreds-chart-skip-counting; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g1.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G1-866", slug: "count-on-and-count-back-to-120",
  i18n: { en: { title: "Count On and Count Back to 120", instruction: "Fill in the missing numbers, counting on and back." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-866"));

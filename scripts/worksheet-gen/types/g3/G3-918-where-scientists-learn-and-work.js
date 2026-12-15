/** G3-918 — Where Scientists Learn and Work (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.3.4.B; unit g3-life-cycles-and-traits; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G3-918", slug: "where-scientists-learn-and-work",
  i18n: { en: { title: "Where Scientists Learn and Work", instruction: "Check where to find out about each question." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-918"));

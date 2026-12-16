/** G1-898 — Sort by Property (English Texas batch TX7b, Daily Teaching System, 2026-12-16; SCI.1.6.A; unit g1-materials-and-rafts; American English only). curr-en-tx7b.js, bank data/curr-en/tx7b.js. */
'use strict';
const { makeTx7bType } = require('../_shared/curr-en-tx7b.js');
module.exports = makeTx7bType({
  id: "G1-898", slug: "sort-by-property", exerciseType: "science-sort",
  i18n: { en: { title: "Sort by Property", instruction: "Sort by shape. Then sort by color." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-898"));

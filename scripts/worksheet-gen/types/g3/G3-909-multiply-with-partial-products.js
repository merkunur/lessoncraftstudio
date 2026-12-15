/** G3-909 — Multiply With Partial Products (English Texas batch TX3, Daily Teaching System, 2026-12-15; 3.4.G; unit g3-starting-multiplication; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G3-909", slug: "multiply-with-partial-products",
  i18n: { en: { title: "Multiply With Partial Products", instruction: "Use the area model to find the partial products." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-909"));

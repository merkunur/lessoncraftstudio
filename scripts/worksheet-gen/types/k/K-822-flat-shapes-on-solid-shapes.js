/** K-822 — Flat Shapes on Solid Shapes (English Texas batch TX3, Daily Teaching System, 2026-12-15; K.6.C; unit k-shapes; American English only). curr-en-tx3.js, bank data/curr-en/tx3-k.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "K-822", slug: "flat-shapes-on-solid-shapes",
  i18n: { en: { title: "Flat Shapes on Solid Shapes", instruction: "Circle the flat shape each thing stamps." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-822"));

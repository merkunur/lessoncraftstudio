/** G1-863 — Shapes on Dot Paper (English Texas batch TX3, Daily Teaching System, 2026-12-15; 1.6.C; unit g1-shapes-measuring-graphs; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g1.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G1-863", slug: "shapes-on-dot-paper",
  i18n: { en: { title: "Shapes on Dot Paper", instruction: "Find the shape with the sides named. Then draw shapes on dot paper." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-863"));

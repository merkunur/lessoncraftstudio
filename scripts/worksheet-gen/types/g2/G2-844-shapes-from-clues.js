/** G2-844 — Shapes From Clues (English Texas batch TX3, Daily Teaching System, 2026-12-15; 2.8.A; unit g2-shapes-solids-symmetry; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G2-844", slug: "shapes-from-clues",
  i18n: { en: { title: "Shapes From Clues", instruction: "Find the shape for each clue. Then draw one on dot paper." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-844"));

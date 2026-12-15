/** G2-846 — Inches, Feet, and Centimeters (English Texas batch TX3, Daily Teaching System, 2026-12-15; 2.9.A, 2.9.B; unit g2-measurement-time-money; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G2-846", slug: "inches-feet-and-centimeters",
  i18n: { en: { title: "Inches, Feet, and Centimeters", instruction: "Count the inch tiles and the centimeter cubes." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-846"));

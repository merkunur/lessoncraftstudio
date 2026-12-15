/** G3-912 — Fractions as Sums of Unit Fractions (English Texas batch TX3, Daily Teaching System, 2026-12-15; 3.3.D; unit g3-fractions; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g3.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G3-912", slug: "fractions-as-sums-of-unit-fractions",
  i18n: { en: { title: "Fractions as Sums of Unit Fractions", instruction: "Check the sum of unit fractions for each fraction." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-912"));

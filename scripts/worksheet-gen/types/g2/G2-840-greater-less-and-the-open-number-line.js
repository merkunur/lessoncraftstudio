/** G2-840 — Greater, Less, and the Open Number Line (English Texas batch TX3, Daily Teaching System, 2026-12-15; 2.2.C, 2.2.E; unit g2-place-value-to-1000; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G2-840", slug: "greater-less-and-the-open-number-line",
  i18n: { en: { title: "Greater, Less, and the Open Number Line", instruction: "Choose a number greater or less. Find numbers on an open number line." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-840"));

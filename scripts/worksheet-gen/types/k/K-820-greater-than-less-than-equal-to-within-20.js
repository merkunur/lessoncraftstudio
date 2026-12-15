/** K-820 — Greater Than, Less Than, Equal To (English Texas batch TX3, Daily Teaching System, 2026-12-15; K.2.H; unit k-teen-numbers-and-counting-to-100; American English only). curr-en-tx3.js, bank data/curr-en/tx3-k.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "K-820", slug: "greater-than-less-than-equal-to-within-20",
  i18n: { en: { title: "Greater Than, Less Than, Equal To", instruction: "Circle the greater or the less number in each pair (numbers to 10)." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-820"));

/** G2-804 — Portions of Each Food Group (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.2.6.B; unit g2-healthy-choices-and-goals; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g2.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G2-804", slug: "portions-of-each-food-group",
  i18n: { en: { title: "Portions of Each Food Group", instruction: "Read the box. Circle the object each portion is about the size of." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-804"));

/** G3-878 — Support and Acceptance: Everyone Belongs (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.3.5.B, HE.3.5.E; unit g3-safe-kind-and-ready-to-help; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g3.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G3-878", slug: "support-and-acceptance",
  i18n: { en: { title: "Support and Acceptance: Everyone Belongs", instruction: "Read the box. Does it show acceptance? Circle one." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-878"));

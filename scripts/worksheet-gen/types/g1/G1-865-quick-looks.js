/** G1-865 — Quick Looks (English Texas batch TX3, Daily Teaching System, 2026-12-15; 1.2.A; unit g1-add-subtract-within-10; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g1.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G1-865", slug: "quick-looks",
  i18n: { en: { title: "Quick Looks", instruction: "Look quickly. Write how many and circle how you saw it." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-865"));

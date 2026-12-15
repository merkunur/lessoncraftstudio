/** K-824 — Money From Work or a Gift (English Texas batch TX3, Daily Teaching System, 2026-12-15; K.9.B; unit k-helpers-needs-wants; American English only). curr-en-tx3.js, bank data/curr-en/tx3-k.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "K-824", slug: "money-from-work-or-a-gift",
  i18n: { en: { title: "Money From Work or a Gift", instruction: "Listen to each card. Circle “income” or “gift.”" } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-824"));

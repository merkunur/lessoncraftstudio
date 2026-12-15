/** G2-849 — Spend or Save, Borrow With Care (English Texas batch TX3, Daily Teaching System, 2026-12-15; 2.11.B, 2.11.D; unit g2-producers-consumers-money; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G2-849", slug: "spend-or-save-borrow-with-care",
  i18n: { en: { title: "Spend or Save, Borrow With Care", instruction: "Sort the cards: spending or saving." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-849"));

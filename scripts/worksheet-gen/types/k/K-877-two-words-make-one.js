/** K-877 — Two Words Make One (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.III.B.3; unit p-theme-plants-gardens; American English only). curr-en-tx6.js, mode compound, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
module.exports = makeTx6Type({
  id: "K-877", slug: "two-words-make-one", mode: "compound", exerciseType: "compound-words",
  i18n: { en: { title: "Two Words Make One", instruction: "Put the two words together. Circle the picture of the new word." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-877"));

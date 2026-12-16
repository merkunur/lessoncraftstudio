/** K-876 — Same or Different? Listen to the Words (English Texas batch TX6, pre-K, Daily Teaching System, 2026-12-15; PK4.III.B.2; unit p-theme-farm; American English only). curr-en-tx6.js, mode samediff, bank data/curr-en/tx6.js. */
'use strict';
const { makeTx6Type } = require('../_shared/curr-en-tx6.js');
module.exports = makeTx6Type({
  id: "K-876", slug: "same-or-different-listen-to-the-words", mode: "samediff", exerciseType: "phonological-awareness",
  i18n: { en: { title: "Same or Different? Listen to the Words", instruction: "Listen to two words. Circle the same or different." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-876"));

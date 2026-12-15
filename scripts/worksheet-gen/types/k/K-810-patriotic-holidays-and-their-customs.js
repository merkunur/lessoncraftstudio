/** K-810 — Patriotic Holidays and Their Customs (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.K.1.A, SS.K.1.B; unit k-our-country-being-fair; American English only). curr-en-tx2.js, bank data/curr-en/tx2-k.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "K-810", slug: "patriotic-holidays-and-their-customs",
  i18n: { en: { title: "Patriotic Holidays and Their Customs", instruction: "Listen to the box. Circle the right picture for each question." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-810"));

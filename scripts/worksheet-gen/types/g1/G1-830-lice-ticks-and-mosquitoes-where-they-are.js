/** G1-830 — Ticks, Mosquitoes and Lice: Where They Are, How to Avoid Them (English Texas batch TX1, Daily Teaching System, 2026-12-15; HE.1.2.D; unit g1-healthy-habits-food; American English only). curr-en-tx1.js, bank data/curr-en/tx1-g1.js. */
'use strict';
const { makeTx1Type } = require('../_shared/curr-en-tx1.js');
module.exports = makeTx1Type({
  id: "G1-830", slug: "lice-ticks-and-mosquitoes-where-they-are",
  i18n: { en: { title: "Ticks, Mosquitoes and Lice: Where They Are, How to Avoid Them", instruction: "Read the box. Sort the cards by bug. Then solve the problem." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-830"));

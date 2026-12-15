/** G1-849 — The Two Pledges and What They Mean (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.1.13.B; unit g1-our-country-symbols-stories; American English only; a sensitive topic, told as Texas social studies books tell it). curr-en-tx2.js, bank data/curr-en/tx2-g1.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G1-849", slug: "the-two-pledges-and-what-they-mean",
  i18n: { en: { title: "The Two Pledges and What They Mean", instruction: "Read the Pledge of Allegiance together. Check what its words mean." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-849"));

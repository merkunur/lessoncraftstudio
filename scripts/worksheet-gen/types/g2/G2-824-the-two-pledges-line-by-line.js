/** G2-824 — The Two Pledges Line by Line (English Texas batch TX2, Daily Teaching System, 2026-12-15; SS.2.11.A; unit g2-our-class-and-community; American English only; a sensitive topic, told as Texas social studies books tell it). curr-en-tx2.js, bank data/curr-en/tx2-g2.js. */
'use strict';
const { makeTx2Type } = require('../_shared/curr-en-tx2.js');
module.exports = makeTx2Type({
  id: "G2-824", slug: "the-two-pledges-line-by-line",
  i18n: { en: { title: "The Two Pledges Line by Line", instruction: "Say the two pledges together. Check the best answers." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-824"));

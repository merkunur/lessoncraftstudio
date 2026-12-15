/** G2-852 — Natural or Manmade (English Texas batch TX3, Daily Teaching System, 2026-12-15; SCI.2.11.A; unit g2-properties-of-materials; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G2-852", slug: "natural-or-manmade",
  i18n: { en: { title: "Natural or Human-Made", instruction: "Circle natural or human-made for each card." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-852"));

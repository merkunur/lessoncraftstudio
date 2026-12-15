/** G2-842 — Story Problems Within 1,000 (English Texas batch TX3, Daily Teaching System, 2026-12-15; 2.4.C, 2.4.D; unit g2-add-subtract-within-1000; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G2-842", slug: "story-problems-within-1000",
  i18n: { en: { title: "Story Problems Within 1,000", instruction: "Solve one-step story problems." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-842"));

/** G1-861 — Stories for Number Sentences (English Texas batch TX3, Daily Teaching System, 2026-12-15; 1.3.F; unit g1-story-problems-within-20; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g1.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G1-861", slug: "stories-for-number-sentences",
  i18n: { en: { title: "Stories for Number Sentences", instruction: "Check the story that fits each number sentence." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-861"));

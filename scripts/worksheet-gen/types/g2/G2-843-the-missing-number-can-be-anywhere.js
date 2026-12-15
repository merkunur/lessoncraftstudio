/** G2-843 — The Missing Number Can Be Anywhere (English Texas batch TX3, Daily Teaching System, 2026-12-15; 2.7.C; unit g2-story-problems-within-100; American English only). curr-en-tx3.js, bank data/curr-en/tx3-g2.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "G2-843", slug: "the-missing-number-can-be-anywhere",
  i18n: { en: { title: "The Missing Number Can Be Anywhere", instruction: "Use the bar model. Choose the equation and solve." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-843"));

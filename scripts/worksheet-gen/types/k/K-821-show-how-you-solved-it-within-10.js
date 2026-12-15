/** K-821 — Show How You Solved It (English Texas batch TX3, Daily Teaching System, 2026-12-15; K.3.C; unit k-adding-and-taking-away-within-10; American English only). curr-en-tx3.js, bank data/curr-en/tx3-k.js. */
'use strict';
const { makeTx3Type } = require('../_shared/curr-en-tx3.js');
module.exports = makeTx3Type({
  id: "K-821", slug: "show-how-you-solved-it-within-10",
  i18n: { en: { title: "Show How You Solved It", instruction: "Listen to each adding story. Show it, solve it and tell how." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-821"));

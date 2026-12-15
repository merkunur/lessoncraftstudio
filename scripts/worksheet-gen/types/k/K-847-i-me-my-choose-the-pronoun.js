/** K-847 — I, Me, My, He, Him, His: Choose the Pronoun (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.10.D.vi; unit k-words-and-sentences; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-847", slug: "i-me-my-choose-the-pronoun", exerciseType: "pronouns",
  i18n: { en: { title: "I, Me, My, He, Him, His: Choose the Pronoun", instruction: "Listen to the box. Circle the word that fits." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-847"));

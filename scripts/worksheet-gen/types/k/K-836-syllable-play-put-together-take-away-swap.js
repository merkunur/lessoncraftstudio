/** K-836 — Syllable Play: Put Together, Take Away, Swap (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.2.A.v, ELAR.K.2.A.ix; unit k-hearing-sounds-in-words; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-836", slug: "syllable-play-put-together-take-away-swap", exerciseType: "syllable-split",
  i18n: { en: { title: "Syllable Play: Put Together, Take Away, Swap", instruction: "Listen to the parts. Put them together. Circle the picture." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-836"));

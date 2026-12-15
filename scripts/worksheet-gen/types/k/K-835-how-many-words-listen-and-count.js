/** K-835 — How Many Words? Listen, Clap, and Count (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.2.A.iii; unit k-hearing-sounds-in-words; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-835", slug: "how-many-words-listen-and-count", exerciseType: "phonological-awareness",
  i18n: { en: { title: "How Many Words? Listen, Clap, and Count", instruction: "Listen. Color one box for each word. Circle how many words." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-835"));

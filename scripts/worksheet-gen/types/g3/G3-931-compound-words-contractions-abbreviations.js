/** G3-931 — Compound Words, Contractions, and Abbreviations (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.2.A.iii, ELAR.3.2.B.iii; unit g3-reading-long-words; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-931", slug: "compound-words-contractions-abbreviations", exerciseType: "compound-words",
  i18n: { en: { title: "Compound Words, Contractions, and Abbreviations", instruction: "Read the box. Circle the two words in each contraction. Then circle what each abbreviation stands for." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-931"));

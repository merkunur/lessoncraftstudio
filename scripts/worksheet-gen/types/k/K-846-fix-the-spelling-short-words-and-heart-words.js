/** K-846 — Fix the Spelling: Short Words and Heart Words (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.10.D.ix; unit k-draw-and-write-opinions-facts-and-stories; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-846", slug: "fix-the-spelling-short-words-and-heart-words", exerciseType: "spelling-rules",
  i18n: { en: { title: "Fix the Spelling: Short Words and Heart Words", instruction: "Circle the word that is spelled wrong. Write it right." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-846"));

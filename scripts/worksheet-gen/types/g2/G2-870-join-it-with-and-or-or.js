/** G2-870 — Join It with And or Or (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.11.D.viii; unit g2-sentences-and-grammar; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-870", slug: "join-it-with-and-or-or", exerciseType: "sentence-building",
  i18n: { en: { title: "Join It with And or Or", instruction: "Read the box. Check the sentence that joins the two sentences best." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-870"));

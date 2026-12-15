/** G2-868 — Asking or Telling? (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.1.E; unit g2-sentences-and-grammar; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-868", slug: "asking-or-telling", exerciseType: "sentence-building",
  i18n: { en: { title: "Asking or Telling?", instruction: "Read the box. Sort the sentences: asking or telling." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-868"));

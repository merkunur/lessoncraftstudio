/** G3-934 — Prepositional Phrases: Where, When, and How (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.11.D.vi; unit g3-sentences-and-conventions; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-934", slug: "prepositional-phrases-where-when-how", exerciseType: "prepositions",
  i18n: { en: { title: "Prepositional Phrases: Where, When, and How", instruction: "Read the box. Check the prepositional phrase in each sentence." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-934"));

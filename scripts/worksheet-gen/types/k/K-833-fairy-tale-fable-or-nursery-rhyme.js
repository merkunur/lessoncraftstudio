/** K-833 — Fairy Tale, Fable, or Nursery Rhyme? (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.K.8.A; unit k-talking-about-books; American English only). curr-en-tx4.js, bank data/curr-en/tx4-k.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "K-833", slug: "fairy-tale-fable-or-nursery-rhyme", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Fairy Tale, Fable, or Nursery Rhyme?", instruction: "Listen to the box. Circle what kind each beginning is." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "K-833"));

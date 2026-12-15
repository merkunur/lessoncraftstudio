/** G1-881 — Fairy Tale, Fable, Folktale, or Nursery Rhyme? (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.9.A; unit g1-comparing-stories-listening-asking; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-881", slug: "fairy-tale-fable-folktale-or-nursery-rhyme", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Fairy Tale, Fable, Folktale, or Nursery Rhyme?", instruction: "Read the box. Circle what kind each beginning is." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-881"));

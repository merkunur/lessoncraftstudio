/** G3-943 — Fable, Fairy Tale, Folktale, Legend, or Myth? (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.9.A; unit g3-stories-evidence-lessons-characters; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-943", slug: "fable-fairy-tale-folktale-legend-or-myth", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Fable, Fairy Tale, Folktale, Legend, or Myth?", instruction: "Read the box. Check what kind of tale each beginning is." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-943"));

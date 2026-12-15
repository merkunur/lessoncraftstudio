/** G2-873 — Spell It Syllable by Syllable (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.2.2.C.iv, ELAR.2.2.C.v; unit g2-bossy-r-and-longer-words; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g2.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G2-873", slug: "spell-it-syllable-by-syllable", exerciseType: "syllable-split",
  i18n: { en: { title: "Spell It Syllable by Syllable", instruction: "Read the box. Circle where each word splits into syllables." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G2-873"));

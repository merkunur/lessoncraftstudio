/** G3-932 — Syllable Types: Split It and Spell It (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.2.B.i, ELAR.3.2.B.iv, ELAR.3.2.B.v; unit g3-reading-long-words; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-932", slug: "syllable-types-split-it-and-spell-it", exerciseType: "syllable-split",
  i18n: { en: { title: "Syllable Types: Split It and Spell It", instruction: "Read the box. Circle where each word splits into syllables." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-932"));

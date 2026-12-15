/** G1-883 — Finger Spaces: Print It Neatly (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.1.2.F; unit g1-sounds-spelling-syllables; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g1.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G1-883", slug: "finger-spaces-print-it-neatly", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Finger Spaces: Print It Neatly", instruction: "Read the box. Check the sentence with finger spaces. Then copy one sentence." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G1-883"));

/** G3-948 — Paraphrase and Works Cited (English Texas batch TX4, Daily Teaching System, 2026-12-15; ELAR.3.13.F, ELAR.3.13.G; unit g3-informative-writing-and-research; American English only). curr-en-tx4.js, bank data/curr-en/tx4-g3.js. */
'use strict';
const { makeTx4Type } = require('../_shared/curr-en-tx4.js');
module.exports = makeTx4Type({
  id: "G3-948", slug: "paraphrase-and-works-cited", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Paraphrase and Works Cited", instruction: "Read the box. Check the note that is a paraphrase each time." } },
});
Object.assign(module.exports, require('../_shared/en-checks.js').hooks(module.exports, "G3-948"));

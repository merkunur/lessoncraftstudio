/** G2-891 — Wörter mit -el, -er und -en am Ende (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; de-lit-6 (2:unstressed-endings); German only). lit-de-litb.js mode 'endungen'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G2-891", slug: "words-ending-in-el-er-en", mode: "endungen", exerciseType: "spelling-rules",
  i18n: { en: { title: "Words Ending in -el, -er and -en (German)", instruction: "Say the word in syllables. Write the ending: el, er or en." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-891'));

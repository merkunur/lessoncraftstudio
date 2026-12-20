/** G3-981 — Zwei Bücher einer Autorin vergleichen (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G3-577/G3-578 (3:two-books-one-author); German only). lit-de-litb.js mode 'buecher'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-981", slug: "two-books-by-one-author", mode: "buecher", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Two Books by One Author (German)", instruction: "Compare the two books. Tick what is typical of the author." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-981'));

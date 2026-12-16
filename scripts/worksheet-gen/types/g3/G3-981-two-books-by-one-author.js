/** G3-981 — Zwei Bücher einer Autorin vergleichen (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G3-577/G3-578 (3:two-books-one-author); German only). lit-de-litb.js mode 'buecher'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-981", slug: "two-books-by-one-author", mode: "buecher", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Two Books by One Author (German)", instruction: "Compare the two books. Tick what is typical of the author." } },
});

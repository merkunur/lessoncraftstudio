/** K-741 — Bokens framsida: titel, författare och illustratör (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-K-284; Swedish only). bocker-sv.js mode 'framsida'. */
'use strict';
const { makeBockerType } = require('../_shared/bocker-sv.js');
module.exports = makeBockerType({
  id: "K-741", slug: "the-front-cover-title-author-illustrator", mode: "framsida", exerciseType: "reading-comprehension",
  i18n: { en: { title: "The Front Cover: Title, Author and Illustrator (Swedish)", instruction: "Ring the title in red, the author’s name in blue and the illustrator’s name in green. Last, draw what you think the book is about." } },
});

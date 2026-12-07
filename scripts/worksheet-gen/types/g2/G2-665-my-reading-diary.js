/** G2-665 — Mein Lesetagebuch (Batch DE-2b, Daily Teaching System Stage F-3, 2026-12-07; line de-2-191; German only). lit-de-2b.js mode 'lesetagebuch'. */
'use strict';
const { makeLitDe2bType } = require('../_shared/lit-de-2b.js');
module.exports = makeLitDe2bType({
  id: "G2-665", slug: "my-reading-diary", mode: "lesetagebuch", exerciseType: "reading-comprehension",
  i18n: { en: { title: "My Reading Diary (German)", instruction: "Write the date, the book title and the pages. Color in the thumb that fits. Write what happened and draw a picture." } },
});

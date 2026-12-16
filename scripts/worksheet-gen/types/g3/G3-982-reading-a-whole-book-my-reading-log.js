/** G3-982 — Eine Ganzschrift lesen: mein Lesetagebuch (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G3-950 (3:chapter-book-log); German only). lit-de-litb.js mode 'lesetagebuch'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-982", slug: "reading-a-whole-book-my-reading-log", mode: "lesetagebuch", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Reading a Whole Book: My Reading Log (German)", instruction: "Write what happened. Draw and describe your favourite character." } },
});

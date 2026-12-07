/** G3-677 — Ein Buch vorstellen (Batch DE-3b, Daily Teaching System Stage F-3, 2026-12-07; line de-3-261; German only). lit-de-3b.js mode 'buchvorstellung'. */
'use strict';
const { makeLitDe3bType } = require('../_shared/lit-de-3b.js');
module.exports = makeLitDe3bType({
  id: "G3-677", slug: "presenting-a-book", mode: "buchvorstellung", exerciseType: "picture-writing",
  i18n: { en: { title: "Presenting a Book (German)", instruction: "Plan the presentation of your book. Write only keywords on each card. Give the book stars and practice with the checklist." } },
});

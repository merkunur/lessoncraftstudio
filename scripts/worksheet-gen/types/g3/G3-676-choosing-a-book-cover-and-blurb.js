/** G3-676 — Ein Buch auswählen: Cover und Klappentext (Batch DE-3b, Daily Teaching System Stage F-3, 2026-12-07; line de-3-260; German only). lit-de-3b.js mode 'buchauswahl'. */
'use strict';
const { makeLitDe3bType } = require('../_shared/lit-de-3b.js');
module.exports = makeLitDe3bType({
  id: "G3-676", slug: "choosing-a-book-cover-and-blurb", mode: "buchauswahl", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Choosing a Book: Cover and Blurb (German)", instruction: "Tick what you like to read. Look at the four covers and read the blurbs. Find the nonfiction book, choose a book for yourself and write why." } },
});

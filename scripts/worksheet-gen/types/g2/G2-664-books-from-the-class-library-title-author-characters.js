/** G2-664 — Bücher aus der Klassenbücherei: Titel, Autorin und Figuren (Batch DE-2b, Daily Teaching System Stage F-3, 2026-12-07; line de-2-190; German only). lit-de-2b.js mode 'buchsteckbrief'. */
'use strict';
const { makeLitDe2bType } = require('../_shared/lit-de-2b.js');
module.exports = makeLitDe2bType({
  id: "G2-664", slug: "books-from-the-class-library-title-author-characters", mode: "buchsteckbrief", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Books from the Class Library: Title, Author and Characters (German)", instruction: "Take a book from the class library and fill in the profile: title, author, illustrator, main character and where the story takes place. Draw your favorite picture from the book." } },
});

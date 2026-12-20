/** G1-966 — Meine Lesegeschichte: Bilderbuch, Hörbuch, Film (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4lesegesch'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G1-966", slug: "my-reading-story-picture-book-audiobook-film", mode: "c4lesegesch", band: "G1", exerciseType: "all-about-me",
  i18n: { en: { title: "My Reading Story: Picture Book, Audiobook, Film (German)", instruction: "Draw your favourite book, tick what it was and draw the favourite book of another child." } },
  skillSentence: { de: { full: "Zum Schulanfang malen die Kinder ihr liebstes Bilderbuch aus dem Kindergarten, erzählen davon und vergleichen mit einem anderen Kind.", short: "Mein liebstes Bilderbuch aus dem Kindergarten." } },
});

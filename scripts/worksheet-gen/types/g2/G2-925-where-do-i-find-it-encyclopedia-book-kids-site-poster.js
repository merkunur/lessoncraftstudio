/** G2-925 — Wo finde ich das? Lexikon, Sachbuch, Kinderseite, Plakat (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4quellen'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-925", slug: "where-do-i-find-it-encyclopedia-book-kids-site-poster", mode: "c4quellen", band: "G2", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Where Do I Find It? Encyclopedia, Book, Kids’ Site, Poster (German)", instruction: "Circle where you look and find the answer in the source." } },
  skillSentence: { de: { full: "Die Kinder wählen zu einer Frage das passende Informationsangebot (Kinderlexikon, Sachbuch, Kinderseite, Plakat) und finden die Antwort.", short: "Die passende Quelle für eine Frage finden." } },
});
// its German check cards (2026-12-21): scripts/worksheet-gen/types/_shared/de-check-items-g5c4.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G2-925'));

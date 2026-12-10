/** G3-764 — Stödord: anteckna det viktigaste (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-406; Swedish only). fakta-sv-3b.js mode 'stodord'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/fakta-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-764", slug: "key-words-in-a-mind-map", mode: "stodord", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Key Words: Note the Most Important (Swedish)", instruction: "Read the text. Write two or three key words for each paragraph in the mind map. Tell a friend." } },
});

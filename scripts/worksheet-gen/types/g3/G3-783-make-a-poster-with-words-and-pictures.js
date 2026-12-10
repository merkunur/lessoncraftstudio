/** G3-783 — Göra en affisch med ord och bild (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-425; Swedish only). skriva-sv-3b.js mode 'affisch'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/skriva-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-783", slug: "make-a-poster-with-words-and-pictures", mode: "affisch", exerciseType: "picture-writing",
  i18n: { en: { title: "Make a Poster with Words and Pictures (Swedish)", instruction: "Plan your own poster and draw the boxes yourself. Check with the list." } },
});

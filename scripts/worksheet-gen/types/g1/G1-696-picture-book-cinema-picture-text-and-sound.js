/** G1-696 — Bilderbuchkino: Bild, Text und Ton (Batch DE-1, Daily Teaching System Stage F-3, 2026-11-29; line de-1-160; German only). lit-de-1.js mode 'kino'. */
'use strict';
const { makeLitDe1Type } = require('../_shared/lit-de-1.js');
module.exports = makeLitDe1Type({
  id: "G1-696", slug: "picture-book-cinema-picture-text-and-sound", mode: "kino", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Picture-Book Cinema: Picture, Text and Sound (German)", instruction: "Join each picture to its sound. On the two big pictures, circle what the picture shows but the text does not say." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-696'));

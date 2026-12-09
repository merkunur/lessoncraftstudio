/** K-734 — Bygga ord med bokstavskort (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-K-292; Swedish only). lasa-sv.js mode 'magnet'. */
'use strict';
const { makeLasaType } = require('../_shared/lasa-sv.js');
module.exports = makeLasaType({
  id: "K-734", slug: "build-words-with-magnetic-letters", mode: "magnet", exerciseType: "word-building",
  i18n: { en: { title: "Build Words with Letter Cards (Swedish)", instruction: "Cut out the letters. Say what the picture is called and put the letters in the boxes, one sound in each box. Blend the word and write it in the boxes." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'K-734'));

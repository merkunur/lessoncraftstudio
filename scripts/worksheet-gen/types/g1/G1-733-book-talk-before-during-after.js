/** G1-733 — Boksamtal: före, under och efter läsningen (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-306; Swedish only). samtal-sv.js mode 'boksamtal'. */
'use strict';
const { makeSamtalType } = require('../_shared/samtal-sv.js');
module.exports = makeSamtalType({
  id: "G1-733", slug: "book-talk-before-during-after", mode: "boksamtal", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Book Talk: Before, During and After Reading (Swedish)", instruction: "Draw in the boxes before, during and after reading. Write a word for each drawing. Ring a face for what you thought." } },
});

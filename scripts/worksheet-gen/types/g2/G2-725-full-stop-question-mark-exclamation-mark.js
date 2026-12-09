/** G2-725 — Punkt, frågetecken och utropstecken (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-344; Swedish only). sprak-sv-2b.js mode 'tecken'. */
'use strict';
const { makeSprakSv2bType } = require('../_shared/sprak-sv-2b.js');
module.exports = makeSprakSv2bType({
  id: "G2-725", slug: "full-stop-question-mark-exclamation-mark", mode: "tecken", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Full Stop, Question Mark and Exclamation Mark (Swedish)", instruction: "Read the sentence for the picture. Write a full stop, a question mark or an exclamation mark in the box. Then read the sentence aloud with the right voice." } },
});

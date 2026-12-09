/** G3-743 — Jaga ordklasser i en text (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-385; Swedish only). ord-sv-3a.js mode 'ordklasser'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/ord-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-743", slug: "hunt-word-classes-in-a-text", mode: "ordklasser", exerciseType: "word-classes",
  i18n: { en: { title: "Hunt for Word Classes in a Text (Swedish)", instruction: "Read the text. Colour nouns blue, verbs red, adjectives green and pronouns yellow. Write three words of each kind in the table." } },
});

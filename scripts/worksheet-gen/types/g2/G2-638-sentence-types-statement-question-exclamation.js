/** G2-638 — Satzarten: Aussagesatz, Fragesatz und Ausrufesatz (Batch DE-2a, Daily Teaching System Stage F-3, 2026-11-30; line de-2-182; German only). lit-de-2a.js mode 'satzarten'. */
'use strict';
const { makeLitDe2aType } = require('../_shared/lit-de-2a.js');
module.exports = makeLitDe2aType({
  id: "G2-638", slug: "sentence-types-statement-question-exclamation", mode: "satzarten", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Sentence Types: Statement, Question and Exclamation (German)", instruction: "Read each sentence aloud with the right melody. Write a full stop, a question mark or an exclamation mark in the box at the end." } },
});

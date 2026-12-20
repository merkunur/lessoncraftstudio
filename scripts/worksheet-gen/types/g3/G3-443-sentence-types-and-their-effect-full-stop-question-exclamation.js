/** G3-443 — Satzarten und ihre Wirkung: Punkt, Frage, Ausruf (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4satzarten'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-443", slug: "sentence-types-and-their-effect-full-stop-question-exclamation", mode: "c4satzarten", band: "G3", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Sentence Types and Their Effect: Full Stop, Question, Exclamation (German)", instruction: "Circle the missing punctuation mark and name the sentence type." } },
  skillSentence: { de: { full: "Die Kinder erkennen Aussage-, Frage-, Ausrufe- und Aufforderungssätze, setzen das passende Satzzeichen und sagen, wie ein Satz wirkt.", short: "Satzarten erkennen und Satzzeichen setzen." } },
});

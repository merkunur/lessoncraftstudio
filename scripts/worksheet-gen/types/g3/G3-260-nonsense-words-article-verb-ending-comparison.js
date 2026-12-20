/** G3-260 — Quatschwörter: Artikel, Personalform, Vergleichsform (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4quatsch'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-260", slug: "nonsense-words-article-verb-ending-comparison", mode: "c4quatsch", band: "G3", exerciseType: "word-classes",
  i18n: { en: { title: "Nonsense Words: Article, Verb Ending, Comparison (German)", instruction: "Circle the word class and the sign that shows it." } },
  skillSentence: { de: { full: "Die Kinder bestimmen die Wortart von Fantasiewörtern an ihren Merkmalen: Artikel, Personalform und Vergleichsform.", short: "Wortarten an Merkmalen erkennen." } },
});

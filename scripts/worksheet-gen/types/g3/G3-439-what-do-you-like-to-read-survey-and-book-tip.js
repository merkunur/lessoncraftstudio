/** G3-439 — Was liest du gern? Umfrage und Buchtipp (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4umfrage'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-439", slug: "what-do-you-like-to-read-survey-and-book-tip", mode: "c4umfrage", band: "G3", exerciseType: "tally-counting",
  i18n: { en: { title: "What Do You Like to Read? Survey and Book Tip (German)", instruction: "Evaluate the survey, compare two results and classify a book tip." } },
  skillSentence: { de: { full: "Die Kinder werten eine Klassenumfrage zu Leseinteressen aus, vergleichen die Ergebnisse und notieren den Buchtipp eines anderen Kindes.", short: "Eine Leseumfrage auswerten und Buchtipps teilen." } },
});

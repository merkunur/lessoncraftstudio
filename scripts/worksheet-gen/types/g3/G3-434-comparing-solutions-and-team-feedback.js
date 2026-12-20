/** G3-434 — Lösungen vergleichen und Feedback im Team (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4teamfeedback'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-434", slug: "comparing-solutions-and-team-feedback", mode: "c4teamfeedback", band: "G3", exerciseType: "logic-puzzles",
  i18n: { en: { title: "Comparing Solutions and Team Feedback (German)", instruction: "Compare two solutions, tick which feedback helps and fill in the feedback sheet." } },
  skillSentence: { de: { full: "Die Kinder vergleichen zwei Lösungen derselben Aufgabe, beschreiben ihren Lernweg und geben ihrem Team mit einem Feedbackbogen Rückmeldung.", short: "Lösungen vergleichen und Feedback geben." } },
});

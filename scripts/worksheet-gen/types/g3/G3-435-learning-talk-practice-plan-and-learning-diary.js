/** G3-435 — Lernberatung, Übeplan und Lerntagebuch (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4lernberatung'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-435", slug: "learning-talk-practice-plan-and-learning-diary", mode: "c4lernberatung", band: "G3", exerciseType: "calendar",
  i18n: { en: { title: "Learning Talk, Practice Plan and Learning Diary (German)", instruction: "Circle the help that fits each goal and fill in your week plan." } },
  skillSentence: { de: { full: "Die Kinder notieren Hinweise aus einem Lerngespräch, planen ihren nächsten Lernschritt und ordnen ihr Lerntagebuch für eine kurze Präsentation.", short: "Lernschritte planen und dokumentieren." } },
});

/** G2-928 — Zuhören und verbinden: Wer hat wann was gemacht? (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4zuhoeren'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-928", slug: "listen-and-link-who-did-what-when", mode: "c4zuhoeren", band: "G2", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Listen and Link: Who Did What When? (German)", instruction: "Listen to the story. Answer three questions that need two facts linked." } },
  skillSentence: { de: { full: "Die Kinder hören eine Geschichte und beantworten Fragen, für die sie zwei Angaben verbinden müssen: wer, wann, was.", short: "Zuhören und zwei Angaben verbinden." } },
});

/** G2-916 — Über mein Lernen sprechen: kann ich, übe ich, hilft mir (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4lernen'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-916", slug: "talking-about-my-learning-i-can-i-practise-it-helps", mode: "c4lernen", band: "G2", exerciseType: "sorting-categories",
  i18n: { en: { title: "Talking About My Learning: I Can, I Practise, It Helps (German)", instruction: "Sort the sentences, tick what helps practice and fill in your learning map." } },
  skillSentence: { de: { full: "Die Kinder sprechen über ihr Lernen: Das kann ich schon, das übe ich noch, das hat mir geholfen, und sie wählen, was beim Üben hilft.", short: "Über das eigene Lernen sprechen." } },
});

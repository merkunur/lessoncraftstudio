/** G2-931 — Wortgruppen: Was bleibt beim Umstellen zusammen? (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4wortgruppen'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G2-931", slug: "word-groups-what-stays-together-when-you-move-it", mode: "c4wortgruppen", band: "G2", exerciseType: "sentence-building",
  i18n: { en: { title: "Word Groups: What Stays Together When You Move It? (German)", instruction: "Tick where the cut is right and which moved sentence is right." } },
  skillSentence: { de: { full: "Die Kinder schneiden Sätze in Wortgruppen, stellen sie um und merken, welche Wörter zusammenbleiben, wie „der kleine Hund“.", short: "Sätze umstellen: Wortgruppen bleiben zusammen." } },
});

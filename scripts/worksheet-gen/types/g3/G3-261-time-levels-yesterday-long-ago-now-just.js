/** G3-261 — Zeitstufen: gestern, früher, jetzt, gerade (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4zeitstufen'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G3-261", slug: "time-levels-yesterday-long-ago-now-just", mode: "c4zeitstufen", band: "G3", exerciseType: "verb-forms",
  i18n: { en: { title: "Time Levels: Yesterday, Long Ago, Now, Just (German)", instruction: "Circle verb forms, tick the time words and sort them by time level." } },
  skillSentence: { de: { full: "Die Kinder ordnen Zeitwörter wie gestern, früher, jetzt und gerade der Zeitstufe zu und setzen die passende Verbform ein.", short: "Zeitwörter und Verbformen verbinden." } },
});

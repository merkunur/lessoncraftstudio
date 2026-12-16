/** K-988 — Der Adventskranz: Wie viele Kerzen brennen? (Batch DE-KITA, German Kita Themen, Daily Teaching System, 2026-12-16; NEEDS de-p-5; German only). kita-de.js mode 'advent'. */
'use strict';
const { makeKitaDeType } = require('../_shared/kita-de.js');
module.exports = makeKitaDeType({
  id: "K-988", slug: "advent-wreath-how-many-candles-burn", mode: "advent", exerciseType: "counting-pictures",
  i18n: { en: { title: "The Advent Wreath: How Many Candles Burn? (German)", instruction: 'A German Kita page: an adult reads every word aloud.' } },
});

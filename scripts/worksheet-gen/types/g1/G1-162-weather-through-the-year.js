/** G1-162 — Wetter im Jahreslauf (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'jahreswetter'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G1-162", slug: "weather-through-the-year", mode: "jahreswetter", band: "G1", exerciseType: "weather-symbols",
  i18n: { en: { title: "Weather Through the Year (German)", instruction: "Count in the weather calendar and tick. Which thermometer fits?" } },
  skillSentence: { de: { full: "Die Kinder ordnen typisches Wetter den vier Jahreszeiten zu, lesen einen Wetterkalender mit Bildsymbolen aus und vergleichen die Jahreszeiten.", short: "Das Wetter in den vier Jahreszeiten." } },
});

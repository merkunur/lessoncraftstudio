/** G3-203 — Hebel, Fliehkraft und Zahnräder im Haushalt (Batch DE-G6, Daily Teaching System, 2026-12-21; German only). su-de-g6.js mode 'technikhaushalt'. */
'use strict';
const { makeG6Type } = require('../_shared/su-de-g6.js');
module.exports = makeG6Type({
  id: "G3-203", slug: "levers-centrifugal-force-and-gears-at-home", mode: "technikhaushalt", band: "G3", exerciseType: "science-sort",
  i18n: { en: { title: "Levers, Centrifugal Force and Gears at Home (German)", instruction: "Tick which principle is in the device. Read the teeth of the gears and tick." } },
  skillSentence: { de: { full: "Die Kinder erkennen Hebel, Fliehkraft und Zahnradgetriebe in Haushaltsgeräten und erklären, wie sie die Arbeit erleichtern.", short: "Hebel, Fliehkraft und Zahnräder." } },
});

/** K-794 — Schatzkarte: Ich zeichne unseren Raum von oben (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4schatz'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "K-794", slug: "treasure-map-i-draw-our-room-from-above", mode: "c4schatz", band: "K", exerciseType: "maps",
  i18n: { en: { title: "Treasure Map: I Draw Our Room from Above (German)", instruction: "Tick what you see from above and under which thing the treasure lies." } },
  skillSentence: { de: { full: "Die Kinder erkennen Dinge von oben, lesen einen Plan ihres Raumes und zeichnen selbst eine Schatzkarte für ein anderes Kind.", short: "Unser Raum von oben als Schatzkarte." } },
});

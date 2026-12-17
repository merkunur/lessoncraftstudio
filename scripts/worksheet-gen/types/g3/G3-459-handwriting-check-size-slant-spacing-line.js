/** G3-459 — Handschrift-Check: Größe, Lage, Abstand, Linie (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'handschrift'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-459", slug: "handwriting-check-size-slant-spacing-line", mode: "handschrift", band: "G3", exerciseType: "cursive-writing",
  i18n: { en: { title: "Handwriting Check: Size, Slant, Spacing, Line (German)", instruction: "Tick what is wrong with the writing. Circle the right script." } },
});

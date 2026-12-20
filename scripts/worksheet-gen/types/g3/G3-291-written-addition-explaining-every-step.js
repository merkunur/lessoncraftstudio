/** G3-291 — Schriftlich addieren: Jeden Schritt erklären (Batch DE-MATH-C4, Daily Teaching System, 2026-12-17; German only). math-de-c4.js mode 'schriftlich'. */
'use strict';
const { makeMathC4Type } = require('../_shared/math-de-c4.js');
module.exports = makeMathC4Type({
  id: "G3-291", slug: "written-addition-explaining-every-step", mode: "schriftlich", band: "G3", exerciseType: "column-arithmetic",
  i18n: { en: { title: "Written addition: explaining every step (German)", instruction: "Add in columns with two carries, choose the right explanation and find the forgotten carry." } },
  skill: { full: "Die Kinder addieren schriftlich mit Übertrag, erklären jeden Schritt mit Bündeln und finden den Fehler, wenn ein Übertrag vergessen wurde.", short: "Schriftlich addieren und jeden Schritt erklären." },
});

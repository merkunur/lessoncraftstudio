/** G2-972 — Einmaleins: mit Kernaufgaben rechnen (Batch DE-MATH-C2, Daily Teaching System, 2026-12-17; German only). math-de-c2.js mode 'kernaufgaben'. */
'use strict';
const { makeMathC2Type } = require('../_shared/math-de-c2.js');
module.exports = makeMathC2Type({
  id: "G2-972", slug: "times-tables-using-key-facts", mode: "kernaufgaben", band: "G2", exerciseType: "multiplication-tables",
  i18n: { en: { title: "Times tables: using key facts (German)", instruction: "Use the ten-times fact. Find Ali’s mistake and work it out correctly." } },
});

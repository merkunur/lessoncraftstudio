/** G3-454 — Quatschwörter: Welche Wortart ist das? (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'quatschwort'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-454", slug: "nonsense-words-which-word-class-is-it", mode: "quatschwort", band: "G3", exerciseType: "word-classes",
  i18n: { en: { title: "Nonsense Words: Which Word Class Is It? (German)", instruction: "Circle the word class in six sentences. Write sentences with a nonsense word." } },
});

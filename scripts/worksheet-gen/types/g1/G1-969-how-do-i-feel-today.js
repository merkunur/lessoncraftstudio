/** G1-969 — Gefühle zeigen: Wie fühle ich mich heute? (Batch DE-LIT-C4, Daily Teaching System, 2026-12-17; German only). lit-de-c4.js mode 'c4gefuehle'. */
'use strict';
const { makeLitC4Type } = require('../_shared/lit-de-c4.js');
module.exports = makeLitC4Type({
  id: "G1-969", slug: "how-do-i-feel-today", mode: "c4gefuehle", band: "G1", exerciseType: "feelings",
  i18n: { en: { title: "How Do I Feel Today? (German)", instruction: "Circle how the children feel, show your feeling and write why." } },
  skillSentence: { de: { full: "Die Kinder lernen die Gefühlswörter froh, traurig, wütend und ängstlich und sagen in einem Satz, warum sie sich so fühlen.", short: "Gefühle zeigen und begründen." } },
});

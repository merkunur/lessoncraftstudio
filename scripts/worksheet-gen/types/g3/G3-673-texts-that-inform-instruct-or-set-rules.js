/** G3-673 — Texte informieren, leiten an oder regeln (Batch DE-3b, Daily Teaching System Stage F-3, 2026-12-07; line de-3-257; German only). lit-de-3b.js mode 'textsorten'. */
'use strict';
const { makeLitDe3bType } = require('../_shared/lit-de-3b.js');
module.exports = makeLitDe3bType({
  id: "G3-673", slug: "texts-that-inform-instruct-or-set-rules", mode: "textsorten", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Texts That Inform, Instruct or Set Rules (German)", instruction: "Read the six texts. Does the text inform, instruct or set rules? Tick the matching symbol. In the instructions, underline the numbers and the command words; in the rules, underline every form of must and may, and allowed." } },
});

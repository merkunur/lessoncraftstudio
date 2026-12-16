/** G3-973 — Unbekannte Wörter aus dem Text klären (Batch DE-LIT-B, Daily Teaching System G5b, 2026-12-16; twin of G3-540/G3-541 (3:context-clues); German only). lit-de-litb.js mode 'klaeren'. */
'use strict';
const { makeLitDeLitbType } = require('../_shared/lit-de-litb.js');
module.exports = makeLitDeLitbType({
  id: "G3-973", slug: "unknown-words-clear-from-the-text", mode: "klaeren", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Unknown Words: Make Them Clear from the Text (German)", instruction: "Read the text closely. Tick from three answers what the red word means." } },
});

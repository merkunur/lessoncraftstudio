/** G3-671 — Beim Lesen: Schlüsselwörter markieren (Batch DE-3b, Daily Teaching System Stage F-3, 2026-12-07; line de-3-255; German only). lit-de-3b.js mode 'markieren'. */
'use strict';
const { makeLitDe3bType } = require('../_shared/lit-de-3b.js');
module.exports = makeLitDe3bType({
  id: "G3-671", slug: "while-reading-marking-key-words", mode: "markieren", exerciseType: "reading-comprehension",
  i18n: { en: { title: "While Reading: Marking Key Words About Beavers (German)", instruction: "Read your reading goal, then all four paragraphs, including those on page 2. Circle only words that answer your reading goal – at most five in a paragraph. Underline words you do not know and explain them in the margin or put a question mark." } },
});

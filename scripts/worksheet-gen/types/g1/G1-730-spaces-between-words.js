/** G1-730 — Mellanrum mellan orden (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-325; Swedish only). lasa-sv.js mode 'spaces'. */
'use strict';
const { makeLasaType } = require('../_shared/lasa-sv.js');
module.exports = makeLasaType({
  id: "G1-730", slug: "spaces-between-words", mode: "spaces", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Spaces Between Words (Swedish)", instruction: "Five words are stuck together. Read the sentence and draw a line between the words. Write the sentence on the line, with a space between the words. Last, write a sentence of your own and put a dot in each space." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-730'));

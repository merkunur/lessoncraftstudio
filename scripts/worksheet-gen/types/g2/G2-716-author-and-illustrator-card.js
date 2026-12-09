/** G2-716 — Författare och illustratör: vem gjorde boken? (Batch SV-2a, Daily Teaching System Stage F-3, 2026-12-08; line sv-2-352; Swedish only). lasa-sv-2a.js mode 'forfattare'. */
'use strict';
const { makeLasaSv2aType } = require('../_shared/lasa-sv-2a.js');
module.exports = makeLasaSv2aType({
  id: "G2-716", slug: "author-and-illustrator-card", mode: "forfattare", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Author and Illustrator: Who Made the Book? (Swedish)", instruction: "Choose an author or illustrator you have read. Write the name and books you have read, tick what the person does and draw a figure of your own. Last, tick yes or no at the statements." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-716'));

/** G3-737 — Läsa med flyt och inlevelse (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-379; Swedish only). lasa-sv-3a.js mode 'flyt'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/lasa-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-737", slug: "read-with-fluency-and-expression", mode: "flyt", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Reading with Fluency and Expression (Swedish)", instruction: "Read the text several times. Part 1 has reading arcs; in part 2 you read in phrases yourself. Ring who says the line. Ask a friend to listen and colour stars." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-737'));

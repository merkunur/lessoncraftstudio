/** G2-733 — Berättelsens tre delar (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-368; Swedish only). berattelse-sv-2b.js mode 'delar'. */
'use strict';
const { makeBerattelseSv2bType } = require('../_shared/berattelse-sv-2b.js');
module.exports = makeBerattelseSv2bType({
  id: "G2-733", slug: "three-parts-of-a-story-cut-and-order", mode: "delar", exerciseType: "story-sequencing",
  i18n: { en: { title: "The Three Parts of a Story (Swedish)", instruction: "Cut out the paragraphs on the next page. Read them and glue them in the right order on the stairs: beginning, event and ending. Write a title." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-733'));

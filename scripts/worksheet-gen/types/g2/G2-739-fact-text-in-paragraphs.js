/** G2-739 — Faktatext i stycken (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-376; Swedish only). fakta-sv-2b.js mode 'faktatext'. */
'use strict';
const { makeFaktaSv2bType } = require('../_shared/fakta-sv-2b.js');
module.exports = makeFaktaSv2bType({
  id: "G2-739", slug: "fact-text-in-paragraphs", mode: "faktatext", exerciseType: "animal-fact-file",
  i18n: { en: { title: "A Fact Text in Paragraphs (Swedish)", instruction: "Write a fact text about the animal with a title and a paragraph under each subheading. Draw the animal and write a caption. Tick the remember list." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-739'));

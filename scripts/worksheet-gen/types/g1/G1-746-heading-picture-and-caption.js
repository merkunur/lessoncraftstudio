/** G1-746 — Rubrik, bild och bildtext (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-333; Swedish only). bocker-sv.js mode 'bildtext'. */
'use strict';
const { makeBockerType } = require('../_shared/bocker-sv.js');
module.exports = makeBockerType({
  id: "G1-746", slug: "heading-picture-and-caption", mode: "bildtext", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Heading, Picture and Caption (Swedish)", instruction: "Ring the heading in red and the captions on the fact page in blue. Draw a line from the picture to the right caption. One picture has no caption: write it." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-746'));

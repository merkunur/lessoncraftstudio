/** G1-745 — Läsa en faktatext om ett djur (Batch SV-B, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-332; Swedish only). bocker-sv.js mode 'faktatext'. */
'use strict';
const { makeBockerType } = require('../_shared/bocker-sv.js');
module.exports = makeBockerType({
  id: "G1-745", slug: "read-a-fact-text-about-the-fox", mode: "faktatext", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Read a Fact Text About an Animal (Swedish)", instruction: "Read the fact text. Read one question at a time and underline the answer in the text in the colour at the question. Draw the answer in the box." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-745'));

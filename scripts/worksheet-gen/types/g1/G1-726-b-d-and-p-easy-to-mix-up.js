/** G1-726 — B, D och P: lätta att blanda ihop (Batch SV-A, Daily Teaching System Stage F-3, 2026-11-29; line sv-1-320; Swedish only). lasa-sv.js mode 'bdp'. */
'use strict';
const { makeLasaType } = require('../_shared/lasa-sv.js');
module.exports = makeLasaType({
  id: "G1-726", slug: "b-d-and-p-easy-to-mix-up", mode: "bdp", exerciseType: "letter-knowledge",
  i18n: { en: { title: "B, D and P: Easy to Mix Up (Swedish)", instruction: "Look at the memory picture. Write b, d or p where the letter is missing. Read the words and write them in the box for their first letter. Last, read each pair three times and fill in a circle each time." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G1-726'));

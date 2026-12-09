/** G2-729 — Så säger vi, så skriver vi (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-363; Swedish only). sprak-sv-2b.js mode 'talskrift'. */
'use strict';
const { makeSprakSv2bType } = require('../_shared/sprak-sv-2b.js');
module.exports = makeSprakSv2bType({
  id: "G2-729", slug: "spoken-and-written-swedish", mode: "talskrift", exerciseType: "sentence-building",
  i18n: { en: { title: "How We Say It, How We Write It (Swedish)", instruction: "Read the speech bubble. We say two words one way and write them another way. Write the sentence the way it is written." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-729'));

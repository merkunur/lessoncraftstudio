/** G3-751 — Folksagans kännetecken (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-393; Swedish only). saga-sv-3a.js mode 'folksaga'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/saga-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-751", slug: "features-of-a-folk-tale", mode: "folksaga", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Features of a Folk Tale (Swedish)", instruction: "Read the tale. Look for all five features. Underline in the colour by the sign and write what you found." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-751'));

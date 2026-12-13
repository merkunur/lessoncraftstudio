/** G3-744 — En inledning som väcker intresse (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-386; Swedish only). skriva-sv-3a.js mode 'inledning'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/skriva-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-744", slug: "an-opening-that-catches-interest", mode: "inledning", exerciseType: "story-sequencing",
  i18n: { en: { title: "An Opening That Catches Interest (Swedish)", instruction: "Draw a line from each opening to the right kind. Then write an opening of your own and tick which kind it is." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-744'));

/** G3-761 — Innehållsförteckning och register i en faktabok (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-403; Swedish only). fakta-sv-3b.js mode 'register'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/fakta-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-761", slug: "contents-and-index-in-a-fact-book", mode: "register", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Contents and Index in a Fact Book (Swedish)", instruction: "Look in the contents or the index. Write the page number and tick where you looked." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-761'));

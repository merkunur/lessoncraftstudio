/** G3-762 — Söka på nätet med bra sökord (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-404; Swedish only). fakta-sv-3b.js mode 'sokord'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/fakta-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-762", slug: "search-the-web-with-good-search-words", mode: "sokord", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Search the Web with Good Search Words (Swedish)", instruction: "Write good search words for the question. Ring the best hit in the hit list and write why." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-762'));

/** G3-745 — Beskriva miljön (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-387; Swedish only). skriva-sv-3a.js mode 'miljo'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/skriva-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-745", slug: "describe-the-setting", mode: "miljo", exerciseType: "picture-writing",
  i18n: { en: { title: "Describing the Setting (Swedish)", instruction: "Look at the place. Write what you see, hear, feel and smell there. Then describe the place in three sentences." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-745'));

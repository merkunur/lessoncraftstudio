/** G3-774 — Lyssna aktivt och återberätta (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-416; Swedish only). tala-sv-3b.js mode 'lyssna'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/tala-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-774", slug: "listen-actively-and-retell", mode: "lyssna", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Listen Actively and Retell (Swedish)", instruction: "Write key words in the boxes while the teacher reads. Tell a friend." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-774'));

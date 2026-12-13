/** G3-740 — Budskapet i berättelsen (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-382; Swedish only). lasa-sv-3a.js mode 'budskap'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/lasa-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-740", slug: "the-message-of-the-story", mode: "budskap", exerciseType: "reading-comprehension",
  i18n: { en: { title: "The Message of the Story (Swedish)", instruction: "Read the fable. Tick the message and write a sentence from the text that shows it. Write and draw what it reminds you of." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-740'));

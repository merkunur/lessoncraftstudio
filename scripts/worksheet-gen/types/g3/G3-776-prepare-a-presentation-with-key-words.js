/** G3-776 — Förbereda en presentation med stödord och bild (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-418; Swedish only). tala-sv-3b.js mode 'redovisning'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/tala-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-776", slug: "prepare-a-presentation-with-key-words", mode: "redovisning", exerciseType: "picture-writing",
  i18n: { en: { title: "Prepare a Presentation with Key Words and a Picture (Swedish)", instruction: "Choose a topic. Write key words on the cards. Choose a picture or thing to show and tick what you will practise." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-776'));

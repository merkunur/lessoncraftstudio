/** G3-766 — Skriva en faktatext med egna ord (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-408; Swedish only). fakta-sv-3b.js mode 'skrivfakta'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/fakta-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-766", slug: "write-a-fact-text-in-your-own-words", mode: "skrivfakta", exerciseType: "picture-writing",
  i18n: { en: { title: "Write a Fact Text in Your Own Words (Swedish)", instruction: "Choose an animal. Write a heading, an opening, your own subheadings and three paragraphs. Draw a picture with a caption." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-766'));

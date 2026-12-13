/** G3-748 — Från plan till text (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-390; Swedish only). skriva-sv-3a.js mode 'plan'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/skriva-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-748", slug: "from-plan-to-story", mode: "plan", exerciseType: "story-sequencing",
  i18n: { en: { title: "From Plan to Story (Swedish)", instruction: "Choose a title for the picture. Fill in the plan and write the story on the next page. Tick the signs when you have written the opening, the event and the ending." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-748'));

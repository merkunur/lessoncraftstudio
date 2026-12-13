/** G3-747 — Repliker: när personerna pratar (Batch SV-3a, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-389; Swedish only). skriva-sv-3a.js mode 'repliker'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3a.js');
const { PAGES } = require('../_shared/skriva-sv-3a.js');
module.exports = makeType(PAGES, {
  id: "G3-747", slug: "writing-dialogue-with-dashes", mode: "repliker", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Dialogue: When the Characters Talk (Swedish)", instruction: "Read the comic. Write all four speech bubbles as lines of dialogue. Begin each line on a new row with a dash." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-747'));

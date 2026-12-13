/** G3-777 — Hålla presentationen: röst, blick och kroppsspråk (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-419; Swedish only). tala-sv-3b.js mode 'lyssnarkort'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/tala-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-777", slug: "give-a-presentation-voice-eyes-body", mode: "lyssnarkort", exerciseType: "sentence-building",
  i18n: { en: { title: "Give the Presentation: Voice, Eyes and Body (Swedish)", instruction: "Tick the listener card and write what was good and a question. Tick your own assessment." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-777'));

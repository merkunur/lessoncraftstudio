/** G3-773 — Åsikt och skäl i samtal (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-415; Swedish only). tala-sv-3b.js mode 'asikt'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/tala-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-773", slug: "opinion-and-reason-in-a-talk", mode: "asikt", exerciseType: "sentence-building",
  i18n: { en: { title: "Opinion and Reason in a Talk (Swedish)", instruction: "Write what you think and a reason of your own. Write reasons you hear in the talk. Tick the phrases you used." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-773'));

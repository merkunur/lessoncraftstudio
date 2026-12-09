/** G2-727 — Samtal i grupp (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-361; Swedish only). tala-sv-2b.js mode 'samtal'. */
'use strict';
const { makeTalaSv2bType } = require('../_shared/tala-sv-2b.js');
module.exports = makeTalaSv2bType({
  id: "G2-727", slug: "group-talk-mat", mode: "samtal", exerciseType: "feelings",
  i18n: { en: { title: "Talking in a Group (Swedish)", instruction: "Talk about the question in the middle. Use all four speech bubbles. Put a cross in a ring each time you have talked and let everyone have a say." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-727'));

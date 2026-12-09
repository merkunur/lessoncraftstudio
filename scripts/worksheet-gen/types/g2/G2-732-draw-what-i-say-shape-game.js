/** G2-732 — Muntliga instruktioner: rita det jag säger (Batch SV-2b, Daily Teaching System Stage F-3, 2026-12-09; line sv-2-366; Swedish only). tala-sv-2b.js mode 'rita'. */
'use strict';
const { makeTalaSv2bType } = require('../_shared/tala-sv-2b.js');
module.exports = makeTalaSv2bType({
  id: "G2-732", slug: "draw-what-i-say-shape-game", mode: "rita", exerciseType: "position-words",
  i18n: { en: { title: "Spoken Instructions: Draw What I Say (Swedish)", instruction: "Cut the page apart. Tell what the picture on the secret card looks like, shape by shape. Use the words in the box. The friend draws. Then compare the pictures." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G2-732'));

/** G3-768 — Kommatecken i uppräkningar (Batch SV-3b, Daily Teaching System Stage F-3, 2026-12-09; line sv-3-410; Swedish only). ord-sv-3b.js mode 'komma'. */
'use strict';
const { makeType } = require('../_shared/kit-sv-3b.js');
const { PAGES } = require('../_shared/ord-sv-3b.js');
module.exports = makeType(PAGES, {
  id: "G3-768", slug: "commas-in-lists", mode: "komma", exerciseType: "capitals-punctuation",
  i18n: { en: { title: "Commas in Lists (Swedish)", instruction: "Write commas in the long lists. Pack the backpack in a sentence with four things." } },
});
Object.assign(module.exports, require('../_shared/sv-checks.js').hooks(module.exports, 'G3-768'));

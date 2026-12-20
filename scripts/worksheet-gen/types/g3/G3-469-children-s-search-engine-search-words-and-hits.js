/** G3-469 — Kindersuchmaschine: Suchwörter und Treffer (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'suche'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-469", slug: "children-s-search-engine-search-words-and-hits", mode: "suche", band: "G3", exerciseType: "reading-comprehension",
  i18n: { en: { title: "Children’s Search Engine: Search Words and Hits (German)", instruction: "Read the hits. Circle the answer and the advert. Circle search words." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-469'));

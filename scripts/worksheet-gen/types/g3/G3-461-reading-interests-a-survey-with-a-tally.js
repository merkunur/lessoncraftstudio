/** G3-461 — Leseinteressen: eine Umfrage mit Strichliste (Batch DE-LIT-C2, Daily Teaching System, 2026-12-17; German only). lit-de-c2.js mode 'umfrage'. */
'use strict';
const { makeLitC2Type } = require('../_shared/lit-de-c2.js');
module.exports = makeLitC2Type({
  id: "G3-461", slug: "reading-interests-a-survey-with-a-tally", mode: "umfrage", band: "G3", exerciseType: "tally-counting",
  i18n: { en: { title: "Reading Interests: a Survey with a Tally (German)", instruction: "Count the tally. Circle the most and the fewest. Tick a book tip." } },
});
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G3-461'));

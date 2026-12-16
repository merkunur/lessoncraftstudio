/** G1-773 — Klassrådsprotokoll (Batch NOSO-1, Swedish SO åk 1, Daily Teaching System, 2026-12-09; lesson sv-so-1-015; Swedish only). noso-sv-1.js mode 'klassrad'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
// German page (Batch DE-SU-B, 2026-12-16): the Swedish build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNosoType({
  id: "G1-773", slug: "class-council-minutes", mode: "klassrad", exerciseType: "graphing-data", gradeBand: "G1",
  i18n: { en: { title: "Class Council Minutes (Swedish)", instruction: "Write or draw the proposal. Draw a tally mark for each vote and count the votes. Circle what got the most votes." } },
}), 'sv');

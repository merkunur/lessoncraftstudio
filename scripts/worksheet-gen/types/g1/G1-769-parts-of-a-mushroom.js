/** G1-769 — Svampens delar: titta men smaka aldrig (Batch NOSO-1, Swedish NO åk 1, Daily Teaching System, 2026-12-09; lesson sv-no-1-016; Swedish only). noso-sv-1.js mode 'svamp'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
// German page (Batch DE-SU-B, 2026-12-16): the Swedish build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNosoType({
  id: "G1-769", slug: "parts-of-a-mushroom", mode: "svamp", exerciseType: "plants", gradeBand: "G1",
  i18n: { en: { title: "Parts of a Mushroom: Look, Never Taste (Swedish)", instruction: "Write the parts of the mushroom. Check: is it a mushroom or a plant?" } },
}), 'sv');

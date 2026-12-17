/** G2-744 — Mätdagbok: vart tar vattnet vägen? (Batch NOSO-2, Swedish NO åk 2, Daily Teaching System, 2026-12-10; lesson sv-no-2-042; Swedish only). noso-sv-2.js mode 'avdunst'. */
'use strict';
const { makeNoso2Type } = require('../_shared/noso-sv-2.js');
// German page (Batch DE-SU-C, 2026-12-17): the Swedish build unchanged; German texts in data/sach/su-de-2c-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNoso2Type({
  id: "G2-744", slug: "measuring-diary-evaporation", mode: "avdunst", exerciseType: "science-sequence", gradeBand: "G2",
  i18n: { en: { title: "Measuring Diary: Where Does the Water Go? (Swedish)", instruction: "Draw a line where the water is each day. Check what is left when the water has evaporated." } },
}), 'sv');

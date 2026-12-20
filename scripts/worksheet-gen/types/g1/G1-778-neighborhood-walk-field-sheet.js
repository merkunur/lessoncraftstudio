/** G1-778 — Fältblad: upptäcktsfärd i närområdet (Batch NOSO-1, Swedish SO åk 1, Daily Teaching System, 2026-12-09; lesson sv-so-1-032; Swedish only). noso-sv-1.js mode 'naromrade'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
// German page (Batch DE-SU-B, 2026-12-16): the Swedish build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNosoType({
  id: "G1-778", slug: "neighborhood-walk-field-sheet", mode: "naromrade", exerciseType: "maps", gradeBand: "G1",
  i18n: { en: { title: "Neighborhood Walk Field Sheet (Swedish)", instruction: "Check what you see and write where you saw it. Draw the strangest thing you saw." } },
}), 'sv');
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-778'));

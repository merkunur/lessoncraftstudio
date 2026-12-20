/** G1-772 — Djurspår i snön (Batch NOSO-1, Swedish NO åk 1, Daily Teaching System, 2026-12-09; lesson sv-no-1-025; Swedish only). noso-sv-1.js mode 'spar'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
// German page (Batch DE-SU-B, 2026-12-16): the Swedish build unchanged; German texts in data/sach/su-de-1b-german.js
const { germanK } = require('../_shared/su-de-k-german.js');
module.exports = germanK(makeNosoType({
  id: "G1-772", slug: "animal-tracks-in-the-snow", mode: "spar", exerciseType: "science-match", gradeBand: "G1",
  i18n: { en: { title: "Animal Tracks in the Snow (Swedish)", instruction: "Who walked here? Draw a line from the track to the animal." } },
}), 'sv');
// its German check cards (Stage G5, 2026-12-20): scripts/worksheet-gen/types/_shared/de-checks-g5.js
Object.assign(module.exports, require('../_shared/de-checks.js').chain(module.exports, 'G1-772'));

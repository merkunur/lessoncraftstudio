/** G1-772 — Djurspår i snön (Batch NOSO-1, Swedish NO åk 1, Daily Teaching System, 2026-12-09; lesson sv-no-1-025; Swedish only). noso-sv-1.js mode 'spar'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
module.exports = makeNosoType({
  id: "G1-772", slug: "animal-tracks-in-the-snow", mode: "spar", exerciseType: "science-match", gradeBand: "G1",
  i18n: { en: { title: "Animal Tracks in the Snow (Swedish)", instruction: "Who walked here? Draw a line from the track to the animal." } },
});

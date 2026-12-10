/** G1-770 — Sinnesstationer: lukta, smaka, känna, lyssna (Batch NOSO-1, Swedish NO åk 1, Daily Teaching System, 2026-12-09; lesson sv-no-1-020; Swedish only). noso-sv-1.js mode 'sinnen'. */
'use strict';
const { makeNosoType } = require('../_shared/noso-sv-1.js');
module.exports = makeNosoType({
  id: "G1-770", slug: "senses-stations", mode: "sinnen", exerciseType: "five-senses", gradeBand: "G1",
  i18n: { en: { title: "Senses Stations: Smell, Taste, Touch, Listen (Swedish)", instruction: "At each station, circle what you think it is." } },
});

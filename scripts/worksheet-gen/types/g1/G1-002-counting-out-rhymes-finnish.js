/** G1-002 — Counting-Out Rhymes: Entten Tentten (Finnish) (Batch fi-lit-1, Daily Teaching System, 2026-12-24; Finnish 1. luokka, the lesson fi-literacy-2). types/_shared/fi-lit-1-new.js */
'use strict';
const { makeType } = require('../_shared/fi-lit-1-new.js');

module.exports = makeType({
  id: 'G1-002', slug: 'counting-out-rhymes-finnish', exerciseType: 'rhyming-words',
  i18n: { en: { title: "Counting-Out Rhymes: Entten Tentten (Finnish)", instruction: "Say the rhyme and point: who does it end on?" }, fi: { title: "Entten tentten: lorut leikissä", instruction: "Sano loru ja osoita: kehen se päättyy?" } },
  skillSentence: { fi: { full: "Oppilas sanoo vanhoja ja uusia laskuloruja tasaisessa rytmissä, valitsee niillä leikin aloittajan ja kysyy lorun joltakulta toiselta.", short: "Lausua laskuloru tasaisessa rytmissä ja leikkiä sillä." } },
});

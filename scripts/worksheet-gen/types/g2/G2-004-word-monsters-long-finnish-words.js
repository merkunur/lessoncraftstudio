/** G2-004 — Word Monsters: Read a Long Word in Parts (Batch fi-lit-2, Daily Teaching System, 2026-12-24; Finnish 2. luokka, the unit fi2-ai-tavutus). types/_shared/native/_fi-lit-2-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-2-uudet.js');

module.exports = makeType({
  id: 'G2-004', slug: 'word-monsters-long-finnish-words', exerciseType: 'syllable-split',
  i18n: { en: { title: "Word Monsters: Read a Long Word in Parts", instruction: "Find the parts of the long word and read it." }, fi: { title: "Sanahirviö: lue pitkä sana osissa", instruction: "Etsi sanan kaksi osaa ja lue sana." } },
  skillSentence: { fi: { full: "Oppilas jakaa pitkän yhdyssanan osiin, lukee sen osa kerrallaan, kertoo viimeisen osan avulla, mikä se on, ja keksii oman hirviösanan.", short: "Pitkän yhdyssanan lukeminen osa kerrallaan" } },
});

/** G1-805 — Listen to a Story in Nynorsk (Norwegian) (Batch no-lit-1, Daily Teaching System, 2026-12-22; Norwegian 1. trinn, the lesson no1-nor-hoytlesing#6). types/_shared/no-lit-1-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-1-new.js');

module.exports = makeType({
  id: 'G1-805', slug: 'listen-to-nynorsk-norwegian', mode: 'nynorsk', exerciseType: 'reading-comprehension',
  i18n: { en: { title: "Listen to a Story in Nynorsk (Norwegian)", instruction: "Listen to a story in nynorsk and show what happens." }, no: { title: "Høyr på ei forteljing på nynorsk", instruction: "Høyr på forteljinga. Kva er med i forteljinga?" } },
  skillSentence: { no: { full: "Eleven lytter til en liten fortelling på nynorsk, viser hva som skjer i den, og blir kjent med ord som eg, ikkje, kva og heim.", short: "Lytte til en fortelling på nynorsk." } },
});

/** G2-183 — Reading a Short Text in Nynorsk (Norwegian) (Batch no-lit-2, Daily Teaching System, 2026-12-22; Norwegian 2. trinn, the lesson no2-nor-dikt-dialekt#6). types/_shared/no-lit-2-new.js */
'use strict';
const { makeType } = require('../_shared/no-lit-2-new.js');

module.exports = makeType({
  id: 'G2-183', slug: 'read-a-short-text-in-nynorsk', exerciseType: 'reading-comprehension',
  i18n: { en: { title: "Reading a Short Text in Nynorsk (Norwegian)", instruction: "Listen to a short text in nynorsk and answer the questions." }, no: { title: "Les og lytt på nynorsk: Ein tur i fjøra", instruction: "Lytt til teksten, og finn svaret på bildene." } },
  skillSentence: { no: { full: "Eleven hører og leser en kort tekst på nynorsk om en tur i fjæra, svarer på spørsmål og finner ord som eg, ikkje, kva og ho.", short: "Lese en kort tekst på nynorsk." } },
});

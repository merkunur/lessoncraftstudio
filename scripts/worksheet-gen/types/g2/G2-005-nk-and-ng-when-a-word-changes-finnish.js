/** G2-005 — Finnish nk or ng: kenkä and kengät (Batch fi-lit-2, Daily Teaching System, 2026-12-24; Finnish 2. luokka, the unit fi2-ai-tavutus). types/_shared/native/_fi-lit-2-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-2-uudet.js');

module.exports = makeType({
  id: 'G2-005', slug: 'nk-and-ng-when-a-word-changes-finnish', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Finnish nk or ng: kenkä and kengät", instruction: "Which letters are missing? Circle nk or ng." }, fi: { title: "Kenkä ja kengät: nk vai ng?", instruction: "Kumpi puuttuu? Ympyröi nk tai ng." } },
  skillSentence: { fi: { full: "Oppilas kuuntelee äng-äänteen pituutta ja kirjoittaa nk tai ng, myös silloin, kun sana taipuu: kenkä ja kengät, sänky ja sängyt.", short: "Äng-äänteen kirjoittaminen kirjaimilla nk ja ng" } },
});

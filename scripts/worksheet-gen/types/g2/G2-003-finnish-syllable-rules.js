/** G2-003 — Finnish Syllable Rules: Where Does the Word Divide? (Batch fi-lit-2, Daily Teaching System, 2026-12-24; Finnish 2. luokka, the unit fi2-ai-tavutus). types/_shared/native/_fi-lit-2-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-2-uudet.js');

module.exports = makeType({
  id: 'G2-003', slug: 'finnish-syllable-rules', exerciseType: 'syllable-split',
  i18n: { en: { title: "Finnish Syllable Rules: Where Does the Word Divide?", instruction: "Read the rule. Draw a line at every syllable border." }, fi: { title: "Tavutuksen säännöt: mistä sana jaetaan?", instruction: "Lue sääntö ja piirrä viivat tavurajoihin." } },
  skillSentence: { fi: { full: "Oppilas jakaa sanoja tavuiksi kolmella säännöllä: konsonantin ja vokaalin edeltä, kahden vokaalin välistä ja yhdyssanan osien välistä.", short: "Sanojen jakaminen tavuiksi kolmen säännön avulla" } },
});

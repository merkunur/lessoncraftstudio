/** G2-006 — Finnish Vowel Harmony: -ssa or -ssä? (Batch fi-lit-2, Daily Teaching System, 2026-12-24; Finnish 2. luokka, the unit fi2-ai-tavutus). types/_shared/native/_fi-lit-2-uudet.js */
'use strict';
const { makeType } = require('../_shared/native/_fi-lit-2-uudet.js');

module.exports = makeType({
  id: 'G2-006', slug: 'vowel-harmony-finnish', exerciseType: 'spelling-rules',
  i18n: { en: { title: "Finnish Vowel Harmony: -ssa or -ssä?", instruction: "Which ending is right? Circle it." }, fi: { title: "Talossa ja kylässä: a vai ä päätteessä?", instruction: "Lue sääntö. Kumpi pääte on oikein?" } },
  skillSentence: { fi: { full: "Oppilas etsii sanan vokaalit ja valitsee niiden mukaan päätteen: talossa ja autolla, mutta kylässä ja tiellä, kirjassa ja metsässä.", short: "Oikean päätteen valinta sanan vokaalien mukaan" } },
});

/** G2-110: Zinnendictee: denk aan de klankgroep (Batch nl-lit-2, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-2-new.js mode 'zinnen'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-2-new.js');
module.exports = makeType({
  id: 'G2-110', slug: 'sentence-dictation-sound-groups-dutch', mode: 'zinnen',
  i18n: { en: { title: "Sentence Dictation: Think of the Sound Group (Dutch)", instruction: "Listen, repeat, write the sentence and check it." }, nl: { title: "Zinnendictee: denk aan de klankgroep", instruction: "Luister naar de zin, zeg hem na en schrijf hem op. Kijk na met een kleur." } },
  skillSentence: { nl: { full: "Luisteren, nazeggen, opschrijven en nakijken: in een kort zinnendictee gebruikt het kind de regels voor woorden als ramen, bomen, katten en sokken.", short: "Zinnen opschrijven en zelf nakijken." } },
});

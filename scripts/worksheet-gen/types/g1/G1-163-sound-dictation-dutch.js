/** G1-163: Klankdictee: luister, hak en schrijf (Batch nl-lit-1, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-1-new.js mode 'dictee'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-1-new.js');
module.exports = makeType({
  id: 'G1-163', slug: 'sound-dictation-dutch', mode: 'dictee', exerciseType: 'sound-boxes',
  i18n: { en: { title: "Sound Dictation: Listen, Chop and Write (Dutch)", instruction: "Listen, chop the word into sounds and write it." }, nl: { title: "Klankdictee: luister, hak en schrijf", instruction: "Luister, hak het woord in klanken en schrijf het." } },
  skillSentence: { nl: { full: "Het kind luistert naar een woord, hakt het in klanken en schrijft bij elke klank de letter. Van klankhokjes naar tien woorden en twee zinnen.", short: "Woorden horen, hakken en schrijven." } },
});

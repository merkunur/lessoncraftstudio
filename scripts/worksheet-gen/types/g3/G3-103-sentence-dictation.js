/** G3-103: Zinnendictee: luister, schrijf en kijk na (Batch nl-lit-3, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-3-new.js mode 'dictee'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-3-new.js');
module.exports = makeType({
  id: 'G3-103', slug: 'sentence-dictation', mode: 'dictee', exerciseType: 'write-the-word',
  i18n: { en: { title: "Sentence Dictation: Listen, Write and Check", instruction: "Listen to the sentence, say it, write it and check it." }, nl: { title: "Zinnendictee: luister, schrijf en kijk na", instruction: "Luister, zeg de hele zin na en schrijf hem op. Kijk hem daarna na." } },
  skillSentence: { nl: { full: "Eerst luisteren, dan de hele zin nazeggen, dan pas schrijven. Het kind kijkt zijn zinnen zelf na en ziet welk soort fout het nog maakt.", short: "Hele zinnen schrijven bij een dictee en ze nakijken." } },
});

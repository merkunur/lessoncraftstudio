/** G3-106: Loop jij of loopt hij? Als jij achter het werkwoord staat (Batch nl-lit-3, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-3-new.js mode 'jij'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-3-new.js');
module.exports = makeType({
  id: 'G3-106', slug: 'no-t-before-jij-dutch', mode: 'jij', exerciseType: 'verb-forms',
  i18n: { en: { title: "Loop Jij or Loopt Hij? Verbs before Jij (Dutch)", instruction: "Turn the sentence into a question. When does the t disappear?" }, nl: { title: "Loop jij of loopt hij? Als jij achter het werkwoord staat", instruction: "Kies en schrijf het werkwoord. Staat jij erachter?" } },
  skillSentence: { nl: { full: "Jij loopt, maar loop jij? Staat jij of je achter het werkwoord, dan valt de t weg. Bij hij en u blijft de t, en bij je broer ook.", short: "Weten wanneer de t wegvalt voor jij en je." } },
});

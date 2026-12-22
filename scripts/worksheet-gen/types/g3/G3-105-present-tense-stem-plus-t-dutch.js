/** G3-105: Ik werk, jij werkt, hij werkt: ik-vorm plus t (Batch nl-lit-3, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-3-new.js mode 'tt'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-3-new.js');
module.exports = makeType({
  id: 'G3-105', slug: 'present-tense-stem-plus-t-dutch', mode: 'tt', exerciseType: 'verb-forms',
  i18n: { en: { title: "Ik Werk, Jij Werkt, Hij Werkt: Present Tense (Dutch)", instruction: "Fill in the verb scheme and write the verb in the sentence." }, nl: { title: "Ik werk, jij werkt, hij werkt: ik-vorm plus t", instruction: "Vul het schema in en schrijf het werkwoord in de zin." } },
  skillSentence: { nl: { full: "Ik werk, jij werkt, wij werken. Het kind gebruikt het werkwoordschema en schrijft de ik-vorm, de ik-vorm plus t of het hele werkwoord in de zin.", short: "De tegenwoordige tijd schrijven met het schema." } },
});

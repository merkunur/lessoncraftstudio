/** G3-104: Van lopen naar loop: de ik-vorm (Batch nl-lit-3, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-3-new.js mode 'ikvorm'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-3-new.js');
module.exports = makeType({
  id: 'G3-104', slug: 'first-person-verb-form-dutch', mode: 'ikvorm', exerciseType: 'verb-forms',
  i18n: { en: { title: "From Lopen to Loop: the Ik Form (Dutch)", instruction: "Put ik in front of the verb and write the ik form." }, nl: { title: "Van lopen naar loop: de ik-vorm", instruction: "Schrijf de ik-vorm. Let op de klankgroep en op v en z." } },
  skillSentence: { nl: { full: "Lopen wordt ik loop, zitten wordt ik zit, lezen wordt ik lees. Het kind vindt de ik-vorm, de basis voor alle andere vormen van het werkwoord.", short: "De ik-vorm van een werkwoord goed schrijven." } },
});

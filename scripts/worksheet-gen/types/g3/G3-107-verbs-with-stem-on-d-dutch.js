/** G3-107: Ik word, hij wordt: werkwoorden met een d (Batch nl-lit-3, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-3-new.js mode 'stamd'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-3-new.js');
module.exports = makeType({
  id: 'G3-107', slug: 'verbs-with-stem-on-d-dutch', mode: 'stamd', exerciseType: 'verb-forms',
  i18n: { en: { title: "Ik Word, Hij Wordt: Verbs with a d (Dutch)", instruction: "Say the sentence with lopen first, then choose d or dt." }, nl: { title: "Ik word, hij wordt: werkwoorden met een d", instruction: "Schrijf het werkwoord met d of dt. Denk aan lopen." } },
  skillSentence: { nl: { full: "Ik word, hij wordt: je hoort geen verschil. Het kind zegt de zin eerst met lopen en weet dan zeker of er een t achter de d komt.", short: "Kiezen tussen d en dt met het hulpwoord lopen." } },
});

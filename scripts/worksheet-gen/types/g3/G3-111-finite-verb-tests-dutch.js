/** G3-111: De persoonsvorm vinden: maak er een vraag van (Batch nl-lit-3, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-3-new.js mode 'pv'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-3-new.js');
module.exports = makeType({
  id: 'G3-111', slug: 'finite-verb-tests-dutch', mode: 'pv', exerciseType: 'word-classes',
  i18n: { en: { title: "Finding the Finite Verb: Turn It into a Question (Dutch)", instruction: "Turn the sentence into a question and circle the finite verb." }, nl: { title: "De persoonsvorm vinden: maak er een vraag van", instruction: "Zoek de persoonsvorm met de vraagproef en de tijdproef." } },
  skillSentence: { nl: { full: "Maak van de zin een vraag, dan komt de persoonsvorm vooraan. Het kind oefent de vraagproef, de tijdproef en de getalproef in echte zinnen.", short: "De persoonsvorm vinden met een proef." } },
});

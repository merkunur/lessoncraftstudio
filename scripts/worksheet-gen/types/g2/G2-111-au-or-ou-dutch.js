/** G2-111: Weetwoorden met au en ou (Batch nl-lit-2, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-2-new.js mode 'auou'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-2-new.js');
module.exports = makeType({
  id: 'G2-111', slug: 'au-or-ou-dutch', mode: 'auou',
  i18n: { en: { title: "Au or Ou? Words to Learn by Heart (Dutch)", instruction: "Learn which words have au and which have ou." }, nl: { title: "Weetwoorden met au en ou", instruction: "Maak twee woordmuren: een met au en een met ou." } },
  skillSentence: { nl: { full: "Au en ou klinken precies hetzelfde: pauw en touw. Het kind maakt twee woordmuren, onthoudt de woorden en gebruikt ze daarna in een eigen verhaaltje.", short: "Onthouden welke woorden au en welke ou hebben." } },
});

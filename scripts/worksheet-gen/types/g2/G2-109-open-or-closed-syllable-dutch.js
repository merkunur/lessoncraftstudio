/** G2-109: Manen of mannen? Kies en leg uit (Batch nl-lit-2, Daily Teaching System, 2026-12-22; Dutch only). nl-lit-2-new.js mode 'kiesgroep'. */
'use strict';
const { makeType } = require('../_shared/nl-lit-2-new.js');
module.exports = makeType({
  id: 'G2-109', slug: 'open-or-closed-syllable-dutch', mode: 'kiesgroep',
  i18n: { en: { title: "Manen or Mannen? Choose and Explain (Dutch)", instruction: "Choose the right spelling and explain the rule." }, nl: { title: "Manen of mannen? Kies en leg uit", instruction: "Lees de zin. Omcirkel het woord dat past en schrijf zelf twee zinnen." } },
  skillSentence: { nl: { full: "Manen of mannen, boten of botten: één letter maakt een ander woord. Het kind kiest het woord dat past, verbetert een tekst en legt de regel uit.", short: "Kiezen tussen woorden als manen en mannen." } },
});

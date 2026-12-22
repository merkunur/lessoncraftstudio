/** K-165 — Plus lourd, plus léger, même masse (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, grande section). Page: fr-math-gaps-gs.js, mode 'masses'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-165', slug: 'heavier-lighter-same-weight-french', gradeBand: 'K', exerciseType: 'measurement',
  i18n: { en: { title: "Heavier, Lighter, Same Weight (French)", instruction: "Order three parcels from lightest to heaviest." }, fr: { title: "Plus lourd, plus léger, même masse", instruction: "Range trois paquets du plus léger au plus lourd." } },
  skillSentence: { fr: { full: "La balance penche ou reste droite : l’enfant de grande section trouve l’objet le plus lourd, reconnaît deux masses égales et range trois objets.", short: "Comparer et ranger des masses avec une balance." } },
}, require('../_shared/fr-math-gaps-gs.js').PAGES['K-165']);

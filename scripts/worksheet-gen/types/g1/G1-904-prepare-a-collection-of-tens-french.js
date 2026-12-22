/** G1-904 — Préparer une collection : paquets de dix et unités (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'construire'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-904', slug: 'prepare-a-collection-of-tens-french', gradeBand: 'G1', exerciseType: 'base-ten',
  i18n: { en: { title: "Making a Collection: Tens and Ones (French)", instruction: "Say how many packs and how many counters." }, fr: { title: "Préparer une collection : paquets de dix et unités", instruction: "Dis combien de paquets et combien de jetons." } },
  skillSentence: { fr: { full: "Pour prendre 34 crayons, 3 paquets de dix et 4 crayons : l’élève de CP prépare une collection, dit combien de dizaines il faut et ouvre un paquet si besoin.", short: "Préparer une collection avec des paquets de dix." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-904']);

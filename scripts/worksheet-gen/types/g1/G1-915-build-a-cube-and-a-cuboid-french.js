/** G1-915 — Fabriquer un cube et un pavé avec des faces (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'fabriquer'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-915', slug: 'build-a-cube-and-a-cuboid-french', gradeBand: 'G1', exerciseType: 'geometry',
  i18n: { en: { title: "Building a Cube and a Cuboid from Faces (French)", instruction: "Count the faces and find the opposite one." }, fr: { title: "Fabriquer un cube et un pavé avec des faces", instruction: "Compte les faces et trouve celle qui est en face." } },
  skillSentence: { fr: { full: "Combien de carrés pour un cube ? Quelles faces pour une boîte ? L’élève de CP choisit les faces, repère celles qui sont en face et plie un premier patron.", short: "Choisir les faces pour fabriquer un solide." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-915']);

/** G2-164 — Solides : compter les faces, les sommets, les arêtes (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'solides'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-164', slug: 'solids-faces-vertices-edges-french', gradeBand: 'G2', exerciseType: 'geometry',
  i18n: { en: { title: "Solids: Faces, Vertices and Edges (French)", instruction: "Complete the table of solids." }, fr: { title: "Solides : compter les faces, les sommets, les arêtes", instruction: "Complète le tableau des solides." } },
  skillSentence: { fr: { full: "Combien de sommets a un pavé ? L’élève de CE1 nomme six solides, compte les faces, les sommets et les arêtes et prépare un squelette avec des tiges.", short: "Compter faces, sommets et arêtes." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-164']);

/** G1-920 — Le robot : avancer, pivoter à droite, pivoter à gauche (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CP). Page: fr-math-gaps-cp.js, mode 'robot'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G1-920', slug: 'robot-forward-and-turn-french', gradeBand: 'G1', exerciseType: 'grid-coordinates',
  i18n: { en: { title: "The Robot: Forward, Turn Right, Turn Left (French)", instruction: "Find the right program and the landing square." }, fr: { title: "Le robot : avancer, pivoter à droite, pivoter à gauche", instruction: "Trouve le bon programme et la case d’arrivée." } },
  skillSentence: { fr: { full: "Avancer de 2, pivoter à droite, avancer de 1 : l’élève de CP suit les instructions sur le quadrillage, trouve l’arrivée et écrit à son tour un programme.", short: "Suivre et écrire un programme de déplacement." } },
}, require('../_shared/fr-math-gaps-cp.js').PAGES['G1-920']);

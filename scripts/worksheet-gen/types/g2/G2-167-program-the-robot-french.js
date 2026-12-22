/** G2-167 — Programmer le robot : suivre, choisir, écrire (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'robot'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-167', slug: 'program-the-robot-french', gradeBand: 'G2', exerciseType: 'grid-coordinates',
  i18n: { en: { title: "Programming the Robot: Follow, Choose, Write (French)", instruction: "Choose the program that fits." }, fr: { title: "Programmer le robot : suivre, choisir, écrire", instruction: "Choisis le programme qui convient." } },
  skillSentence: { fr: { full: "Le robot regarde vers le bas : où est sa droite ? L’élève de CE1 suit un programme avec plusieurs virages, repère l’erreur et écrit le sien.", short: "Coder un déplacement avec plusieurs virages." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-167']);

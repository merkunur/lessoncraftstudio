/** G3-179 — Le périmètre : mesurer et comparer le tour des figures (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'perimetre'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-179', slug: 'perimeter-with-compass-and-ruler-french', gradeBand: 'G3', exerciseType: 'geometry',
  i18n: { en: { title: "Perimeter with Compass and Ruler (French)", instruction: "Measure, then compare with a compass." }, fr: { title: "Le périmètre : mesurer et comparer le tour des figures", instruction: "Mesure, puis compare avec le compas." } },
  skillSentence: { fr: { full: "Le périmètre, c’est la longueur du tour : l’élève de CE2 additionne les côtés, les reporte au compas sur une droite et trace des rectangles.", short: "Mesurer et comparer des périmètres." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-179']);

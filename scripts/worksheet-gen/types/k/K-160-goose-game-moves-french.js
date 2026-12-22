/** K-160 — Le jeu de l’oie : avancer, reculer (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, grande section). Page: fr-math-gaps-gs.js, mode 'oie'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'K-160', slug: 'goose-game-moves-french', gradeBand: 'K', exerciseType: 'number-lines',
  i18n: { en: { title: "Goose Game: Moving Forward and Back (French)", instruction: "The goose moves forward or back. Where does it land?" }, fr: { title: "Le jeu de l’oie : avancer, reculer", instruction: "L’oie avance ou recule. Où arrive-t-elle ?" } },
  skillSentence: { fr: { full: "L’oie avance de 3 cases ou recule de 2 : l’enfant de grande section trouve où elle arrive, de combien elle s’est déplacée et de quelle case elle est partie.", short: "Avancer et reculer sur une piste numérotée." } },
}, require('../_shared/fr-math-gaps-gs.js').PAGES['K-160']);

/** G2-159 — Problèmes en deux étapes : multiplier, puis ajouter (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE1). Page: fr-math-gaps-ce1.js, mode 'mixtes'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G2-159', slug: 'mixed-two-step-problems-french', gradeBand: 'G2', exerciseType: 'word-problems',
  i18n: { en: { title: "Two-Step Problems: Multiply, Then Add or Subtract (French)", instruction: "Write both calculations, then answer." }, fr: { title: "Problèmes en deux étapes : multiplier, puis ajouter", instruction: "Écris les deux calculs, puis réponds." } },
  skillSentence: { fr: { full: "4 paquets de 6 biscuits et 3 biscuits seuls : l’élève de CE1 repère les groupes égaux, multiplie, puis ajoute ou soustrait pour répondre.", short: "Résoudre un problème avec × et + ou −." } },
}, require('../_shared/fr-math-gaps-ce1.js').PAGES['G2-159']);

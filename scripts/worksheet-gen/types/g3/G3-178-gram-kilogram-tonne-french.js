/** G3-178 — Gramme, kilogramme, tonne : choisir et comparer (Batch fr-math-gaps, Daily Teaching System, 2026-12-22; French only, CE2). Page: fr-math-gaps-ce2.js, mode 'tonne'. */
'use strict';
const { makeType } = require('../_shared/fr-math-gaps-kit.js');
module.exports = makeType({
  id: 'G3-178', slug: 'gram-kilogram-tonne-french', gradeBand: 'G3', exerciseType: 'measurement',
  i18n: { en: { title: "Gram, Kilogram, Tonne (French)", instruction: "Write a weight with one or two units." }, fr: { title: "Gramme, kilogramme, tonne : choisir et comparer", instruction: "Écris une masse avec une ou deux unités." } },
  skillSentence: { fr: { full: "Un yaourt en grammes, un éléphant en tonnes : l’élève de CE2 choisit l’unité, écrit 5 350 kg = 5 t 350 kg et compare des masses.", short: "Employer les unités g, kg et t." } },
}, require('../_shared/fr-math-gaps-ce2.js').PAGES['G3-178']);

/** G2-057 — Accorder le groupe nominal : {UNIT} (Batch fr-lit-2, Daily Teaching System, 2026-12-22; French only). fr-lit-2-langue.js mode 'accord'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-2-langue.js');
module.exports = makePageType({
  id: 'G2-057', slug: 'noun-group-agreement-french', mode: 'accord', exerciseType: 'singular-plural', short: "accorder le groupe nominal",
  i18n: { en: { title: "Agreement in the French Noun Group: {UNIT}", instruction: "Make the whole noun group agree." }, fr: { title: "Accorder le groupe nominal : {UNIT}", instruction: "Accorde tout le groupe nominal." } },
  skillSentence: { fr: { full: "Un voisin bavard, une voisine bavarde, des voisines bavardes : l’enfant accorde le déterminant, le nom et l’adjectif au féminin et au pluriel, avec toutes les marques.", short: "Accorder le déterminant, le nom et l’adjectif." } },
});

/** G1-060 — Salut ou bonjour ? Tu ou vous ? (Batch fr-lit-1, Daily Teaching System, 2026-12-21; French only). fr-lit-1-pages.js mode 'tuvous'. */
'use strict';
const { makePageType } = require('../_shared/fr-lit-1-pages.js');
module.exports = makePageType({
  id: 'G1-060', slug: 'tu-or-vous-french', mode: 'tuvous', exerciseType: 'feelings', short: "tu ou vous ?",
  i18n: { en: { title: "Salut or bonjour? Tu or vous? Speaking Politely in French", instruction: "Choose the right words for each person." }, fr: { title: "Salut ou bonjour ? Tu ou vous ?", instruction: "Choisis « tu » ou « vous » selon la personne." } },
  skillSentence: { fr: { full: "À qui parles-tu : à une camarade, à la boulangère, au directeur ? L’enfant choisit salut ou bonjour, tu ou vous, puis transforme un ordre en demande polie.", short: "Choisir tu ou vous et parler poliment." } },
});

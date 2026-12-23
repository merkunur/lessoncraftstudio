'use strict';
// Page titles and descriptions of the two year plans (and of the units where the list's own words changed) of the French CE2, sciences and
// histoire-géographie-EMC (2026-12-22, batch fr-units-world-3). {L} lessons, {W} weeks, {units} and {weeks} of a plan: all counted.
module.exports = {
  // a check is called « title : Évaluation A »: a title that ends in a question mark reads badly there
  UNITS: { 'fr3-soc-ou-vit-on-en-france': { title: 'Où l’on vit en France' }, 'fr3-sci-milieux-et-chaines': { title: 'Forêt, mare et bord de mer : les chaînes alimentaires' } },
  PLANS: [
    { id: 'plan-3-science', subject: 'science', slug: 'progression-questionner-le-monde-sciences-ce2', title: 'Questionner le monde au CE2, sciences : l’eau, le vivant, le corps, les objets ; progression sur {weeks} semaines',
      metaTitle: 'Questionner le monde CE2, sciences : progression annuelle',
      metaDescription: 'Progression annuelle de sciences au CE2 : {units} séquences sur {weeks} semaines ; se demander, essayer, mesurer, puis dessiner et écrire ce qu’on a vu.' },
    { id: 'plan-3-social', subject: 'social', slug: 'progression-histoire-geographie-emc-ce2', title: 'Histoire, géographie et EMC au CE2, de la Préhistoire à Jeanne d’Arc : progression sur {weeks} semaines',
      metaTitle: 'Histoire, géographie, EMC CE2 : progression annuelle',
      metaDescription: 'Progression annuelle CE2 en histoire, géographie et EMC : {units} séquences sur {weeks} semaines ; de Lascaux à Charles VII, habiter et travailler en France, bien commun.' },
  ],
};

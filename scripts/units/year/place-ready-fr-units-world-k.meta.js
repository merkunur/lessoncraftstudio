'use strict';
// Page titles and descriptions of the 21 units and the two year plans of the French grande section, explorer le monde and vivre ensemble
// (2026-12-22, batch fr-units-world-k). {S} = the sessions (two for a lesson), {W} = the weeks of the calendar, {units} and {weeks} of a plan: all counted.
const E = 'Explorer le monde GS : {S} séances en {W} semaines pour ', V = 'Vivre ensemble GS : {S} séances en {W} semaines pour ';
const TP = 'Se repérer dans le temps GS : {S} séances en {W} semaines pour ', ES = 'Se repérer dans l’espace GS : {S} séances en {W} semaines pour ';
module.exports = {
  UNITS: {
    'frk-sci-mon-corps-bouge': { metaDescription: E + 'nommer les articulations, fabriquer un pantin, essayer ses cinq sens et voir comment on a grandi.' },
    'frk-sci-automne-petites-betes': { metaDescription: E + 'trier feuilles, graines et fruits, compter les pattes et suivre l’arbre de la cour.' },
    'frk-sci-des-objets-pour-faire': { metaDescription: E + 'dire à quoi sert un objet, suivre une recette, monter un moulin et donner des consignes.' },
    'frk-sci-prendre-soin-de-moi': { metaDescription: E + 'se laver les mains, se brosser les dents, goûter de tout, mettre la table et bien dormir.' },
    'frk-sci-hiver-eau-et-glace': { metaDescription: E + 'regarder fondre un glaçon, distinguer eau et glace, et chercher ce qui se dissout.' },
    'frk-sci-air-ombre-aimants': { metaTitle: 'Air, ombres et aimants en GS | Séquence', metaDescription: E + 'sentir l’air, jouer avec les ombres, tester les aimants et les tissus sous la pluie.' },
    'frk-sci-flotte-ou-coule': { metaDescription: E + 'prévoir puis vérifier ce qui flotte, construire un bateau, le charger et l’améliorer.' },
    'frk-sci-jardin-de-la-classe': { metaDescription: E + 'semer un haricot, trouver ce dont une plante a besoin et dessiner chaque étape.' },
    'frk-sci-attention-danger': { metaDescription: E + 'reconnaître ce qui est dangereux, choisir où jouer et appeler les secours.' },
    'frk-sci-les-animaux': { metaDescription: E + 'décrire un animal, trouver son petit, son abri, sa nourriture et soigner un élevage.' },
    'frk-sci-proteger-la-nature': { metaDescription: E + 'trier les déchets, réparer, économiser l’eau et abriter les petites bêtes de la cour.' },
    'frk-soc-vivre-ensemble-a-l-ecole': { metaDescription: V + 'découvrir qui travaille à l’école, à quoi sert chaque lieu, et décider des règles de vie.' },
    'frk-soc-le-jour-la-semaine': { metaDescription: TP + 'ranger les moments du jour et de la semaine, et lire la date.' },
    'frk-soc-mes-emotions-mes-amis': { metaDescription: V + 'nommer ses émotions, retrouver son calme, se faire un ami et choisir ses mots.' },
    'frk-soc-me-reperer-dans-l-ecole': { metaDescription: ES + 'dire sa gauche et sa droite, lire un plan et coder un parcours.' },
    'frk-soc-l-annee-et-ses-saisons': { metaDescription: TP + 'nommer saisons et mois, et ranger l’année de la classe sur une frise.' },
    'frk-soc-avant-apres-longtemps': { metaDescription: TP + 'remettre une histoire en ordre, mesurer au sablier, imaginer autrefois.' },
    'frk-soc-familles-et-differences': { metaDescription: V + 'parler de sa famille, voir que toutes sont différentes et respecter chacun.' },
    'frk-soc-autour-de-l-ecole': { metaDescription: ES + 'observer les maisons et les métiers, lire un plan, traverser avec un adulte.' },
    'frk-soc-je-me-protege-je-coopere': { metaDescription: V + 'demander avant de toucher, dire stop, trouver un adulte de confiance et s’entraider.' },
    'frk-soc-la-terre-de-loin': { metaDescription: ES + 'trouver terre et mer sur le globe, comparer des paysages, dessiner près et loin.' },
  },
  PLANS: [
    { id: 'plan-k-science', subject: 'science', slug: 'progression-explorer-le-monde-grande-section', title: 'Explorer le monde en grande section, le vivant, la matière et les objets : progression sur {weeks} semaines',
      metaTitle: 'Explorer le monde GS : progression annuelle en {units} séquences',
      metaDescription: 'Progression GS du vivant, de la matière et des objets : {units} séquences sur {weeks} semaines ; on observe, on manipule, on en parle, et la fiche garde la trace.' },
    { id: 'plan-k-social', subject: 'social', slug: 'progression-temps-espace-vivre-ensemble-grande-section', title: 'Le temps, l’espace et vivre ensemble en grande section : progression sur {weeks} semaines',
      metaTitle: 'Temps, espace, vivre ensemble GS : progression en {units} séquences',
      metaDescription: 'Progression GS du temps, de l’espace et du vivre ensemble : {units} séquences sur {weeks} semaines ; émotions, respect, plans, dates et saisons à vivre en classe.' },
  ],
};

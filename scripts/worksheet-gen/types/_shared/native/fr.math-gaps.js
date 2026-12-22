/**
 * fr.math-gaps.js — the French maths pages of 17 worksheet types that exist in another language (Batch fr-math-gaps, Daily
 * Teaching System, 2026-12-22). Page code: ../fr-math-gaps-{gs,ce1,ce2}.js, stories: data/math/fr-math-gaps-problemes.js.
 * SKILL: the description of the French page and its short clause.
 */
'use strict';
const M = require('../fr-math-gaps-kit.js');
const PAGES = Object.assign({}, require('../fr-math-gaps-gs.js').PAGES, require('../fr-math-gaps-ce1.js').PAGES, require('../fr-math-gaps-ce2.js').PAGES);
const SKILL = {
  'K-822': ["Boule, cube, pavé, cylindre, cône, pyramide : l’enfant de grande section dit s’ils roulent, cherche les pointes et les faces plates et résout des devinettes.", "Décrire des solides simples."],
  'G2-636': ["Une porte mesure 2 m, un doigt 1 cm de large : grâce à ces repères, l’élève de CE1 estime la longueur d’un objet, puis la vérifie avec la règle ou le mètre.", "Estimer une longueur grâce à des repères."],
  'G2-962': ["La deuxième porte à gauche, en face de la boulangerie : l’élève de CE1 lit le plan de l’école et du quartier, suit un chemin et place des lieux.", "Se repérer et se déplacer sur un plan."],
  'G2-967': ["Sur le plan, chaque nombre dit combien de cubes sont empilés : l’élève de CE1 construit des assemblages, compte les cubes cachés et complète le plan.", "Construire un assemblage d’après un plan."],
  'G2-633': ["De 9 h à 10 h et demie, il se passe 1 h 30 min : l’élève de CE1 choisit entre heure et minute, lit deux horloges et calcule la durée écoulée.", "Mesurer une durée entre deux horloges."],
  'G3-912': ["3/8 + 2/8 = 5/8, et 1/2 + 1/4 ? L’élève de CE2 calcule avec le même dénominateur, puis transforme une fraction quand un dénominateur est multiple de l’autre.", "Ajouter et soustraire des fractions."],
  'G3-989': ["16 × 548 en deux lignes et une somme : l’élève de CE2 pose des multiplications par un, puis par deux chiffres, estime le résultat et corrige une erreur.", "Poser et effectuer des multiplications."],
  'G3-635': ["35 × 100 = 3 500 et 9 × 40 = 360 : l’élève de CE2 comprend comment les chiffres changent de rang et multiplie de tête par des dizaines entières.", "Multiplier par 10, 100 et des dizaines."],
  'G3-636': ["23 × 7, c’est 20 × 7 et 3 × 7 : l’élève de CE2 coupe le nombre en dizaines et unités, ajoute les deux produits et découvre le passage par un nombre rond.", "Multiplier en décomposant en dizaines et unités."],
  'G3-910': ["Une trottinette quatre fois plus chère qu’un casque : l’élève de CE2 dessine des barres, distingue « 3 de plus » de « 3 fois plus » et résout des problèmes.", "Comprendre « fois plus » et « fois moins »."],
  'G3-646': ["3 pantalons et 4 tee-shirts, combien de tenues ? L’élève de CE2 range toutes les combinaisons dans un tableau ou un arbre et trouve la multiplication.", "Trouver toutes les combinaisons."],
  'G3-639': ["5 km 750 m, c’est 5 750 m : l’élève de CE2 relie le kilomètre au mètre, compare des distances et calcule la longueur d’une promenade à vélo.", "Relier et comparer des km et des m."],
  'G3-294': ["Un trombone pèse 1 g, une brique de lait 1 kg : l’élève de CE2 s’appuie sur des repères, lit une pesée sur la balance et estime avant de peser.", "Estimer, peser et écrire une masse."],
  'G3-295': ["Un colis, une recette, un sac à dos : l’élève de CE2 additionne, compare ou répète des masses, choisit la bonne unité et adapte une recette.", "Résoudre des problèmes de masses."],
  'G3-911': ["Une pyramide a une base et des faces triangulaires : l’élève de CE2 nomme six solides, compte faces, arêtes et sommets et résout des devinettes.", "Décrire un solide avec les mots exacts."],
  'G3-994': ["Six carrés, mais pas n’importe comment : l’élève de CE2 reconnaît les patrons du cube, trouve les faces opposées, choisit le patron d’un pavé et en trace un.", "Reconnaître et tracer le patron d’un cube."],
  'G3-297': ["La somme de 450 et de 120, la différence de 80 et de 30 : l’élève de CE2 emploie les mots exacts, traduit une phrase en calcul et cherche un terme.", "Employer terme, somme et différence."],
};
module.exports = Object.fromEntries(Object.keys(SKILL).map((id) => [id, {
  build: (args, ctx) => M.page(PAGES[id], args, ctx), verify: M.verify, levelSetWords: M.levelSetWords,
  chain: (spec) => ({ skillSentence: { ...(spec.skillSentence || {}), fr: { full: SKILL[id][0], short: SKILL[id][1] } } }),
}]));

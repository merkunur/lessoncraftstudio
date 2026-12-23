'use strict';
// French grande section, explorer le monde and vivre ensemble (2026-12-22, batch fr-units-world-k): what a lesson hands out where the
// list alone does not say it. Every choice was made with the pages in view (text of the 90 new types, contact sheets of the older ones).
const T = 'tri-en-sciences-', A = 'associations-en-sciences-';
const OPT = {
  // le vivant
  'les-parties-de-mon-corps': { types: ['K-361', 'K-354'], core: { 'K-354': 1 }, noHard: ['K-354'],
    titles: { 'K-361': 'Je colorie les parties du corps', 'K-354': 'Quatre étiquettes à coller autour du corps' } },
  'il-manque-une-partie': { types: ['K-362', 'K-363'], titles: { 'K-362': 'Il manque une partie : je complète', 'K-363': 'Lesquelles vont par deux ?' } },
  'racine-tige-feuille-fleur': { core: { 'G1-376': 1 }, titles: { 'G1-376': 'Racine, tige, feuille, fleur' } },
  'poils-plumes-ecailles': { core: { 'G1-205': 1 }, titles: { 'G1-205': 'Poils, plumes ou écailles ?' } },
  'maison-ferme-nature': { types: ['K-204', 'K-209'], titles: { 'K-204': 'À la ferme ou dans la nature ?', 'K-209': 'À la maison ou à la ferme ?' } },
  'le-tri-des-dechets': { types: ['K-366'] },
  // temps, espace, vivre ensemble
  'le-jour-et-la-nuit': { prefer: [T + 'k208-2', T + 'k208'] },
  'les-sept-jours': { types: ['K-321'], core: { 'K-321': 1 }, tool: 'calendar-wall', titles: { 'K-321': 'Les jours dans l’ordre' } },
  'je-nomme-mes-emotions': { types: ['K-334', 'K-335'], tool: 'feelings-check-in' },
  'le-plan-de-la-chambre': { types: ['K-794'] },
  'l-histoire-dans-l-ordre': { types: ['K-379', 'K-381'], tool: 'story-line', noEasy: [], avoid: ['k379', 'k379-2', 'k379-7', 'k379-12', 'k381', 'k381-2', 'k381-7', 'k381-12'] },
  'les-membres-de-la-famille': { types: ['K-370'] },
  'les-metiers-et-leurs-outils': { prefer: [A + 'k213-2', A + 'k213-3'], noHard: ['K-213'] },
  'je-traverse-avec-un-adulte': { types: ['K-374', 'K-369'] },
};
// the copies the theme year of the moyenne section hands out (batch fr-units-p, plan.txt): the child meets another copy a year later
const SEEN = {'mes-cinq-sens': ['k355-2'],
  'promenade-d-automne': ['k745-6'],
  'petites-betes-combien-de-pattes': ['k973-6'],
  'se-preparer-pour-l-hiver': ['k963-6'],
  'tours-et-ponts': ['k749-6'],
  'les-sables-dans-l-ordre': ['k987-6'],
  'fabriquer-un-instrument': ['k784-6'],
  'ou-la-glace-fond-elle': ['k747-6'],
  'je-mets-la-table': ['k969-6'],
  'dormir-jouer-se-reposer': ['k706-6'],
  'le-vent-c-est-de-l-air': ['k688-6'],
  'produits-et-medicaments': ['k806-6'],
  'j-appelle-les-secours': ['k970-6'],
  'racine-tige-feuille-fleur': ['g1376'],
  'semer-arroser-recolter': ['k972-6'],
  'poils-plumes-ecailles': [T + 'facile-g1205-2'],
  'les-petits-des-animaux': [A + 'k205-2', A + 'facile-k205-2'],
  'de-l-oeuf-au-papillon': ['k996-6'],
  'l-elevage-de-la-classe': ['k971-6'],
  'chacun-son-tour': ['k713-6'],
  'je-range-je-prends-soin': ['k871-6'],
  'on-vote': ['k966-6'],
  'ma-journee': ['k886-6'],
  'aller-vers-l-autre': ['k807-6'],
  'toutes-sortes-de-familles': ['k714-6'],
  'toi-et-moi': ['k887-6'],
  'ma-bulle': ['k710-6'],
  'l-atelier-philo': ['k785-6']};
for (const [id, pages] of Object.entries(SEEN)) { const o = OPT[id] = OPT[id] || {}; o.avoid = [...(o.avoid || []), ...pages]; }
module.exports = OPT;

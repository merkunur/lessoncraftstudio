'use strict';
/**
 * French: the lists of the picture-word rule (scripts/sub-plans/picture-words.js, 2026-12-21). A script of a week lesson
 * names only things its page shows. A French noun of the picture library found in a script is allowed without the page when
 * it is one of these:
 *   direction  a library word that is also a word of the directions (what to draw, where to write, people, actions)
 *   generic    a thing of the classroom or the body, with the reason
 *   examples   point id → word → reason: the example words of a point's rule, said or written on the board
 *   drawn      worksheet type → the things the type draws itself (not library pictures), read from its pages
 * The French team fills `examples` and `drawn` while it writes the scripts. Never widen `direction` to silence a finding
 * about a picture.
 */
const generic = (list) => Object.fromEntries(list.map((w) => [w, 'the classroom or the body']));
module.exports = {
  letter: '[a-zàâäçéèêëîïôöùûüÿœæ]',
  letters: "a-zàâäçéèêëîïôöùûüÿœæ'",
  generic: generic(['tableau', 'tableaux', 'papier', 'papiers', 'feuille', 'feuilles', 'crayon', 'crayons', 'crayon de couleur', 'crayons de couleur', 'crayon à papier', 'stylo', 'stylos', 'feutre', 'feutres', 'gomme', 'gommes',
    'livre', 'livres', 'album', 'cahier', 'cahiers', 'ardoise', 'ardoises', 'trousse', 'trousses', 'bureau', 'bureaux', 'chaise', 'chaises', 'table', 'tables', 'porte', 'portes', 'fenêtre', 'fenêtres', 'horloge', 'montre',
    'calendrier', 'règle', 'règles', 'ciseaux', 'colle', 'étagère', 'main', 'mains', 'doigt', 'doigts', 'pouce', 'pouces', 'bouche', 'lèvre', 'lèvres', 'dent', 'dents', 'langue', 'œil', 'yeux', 'oreille', 'oreilles',
    'menton', 'bras', 'genou', 'genoux', 'tête', 'corps', 'pied', 'pieds']),
  direction: new Set(['cercle', 'cercles', 'rond', 'ronds', 'carré', 'carrés', 'rectangle', 'rectangles', 'triangle', 'triangles', 'losange', 'losanges', 'lettre', 'lettres', 'case', 'cases', 'boîte', 'boîtes', 'carte', 'cartes',
    'clé', 'croix', 'puzzle', 'puzzles', 'famille', 'familles', 'ligne', 'lignes', 'point', 'points', 'page', 'pages', 'image', 'images', 'mot', 'mots', 'nombre', 'nombres', 'balance', 'balances', 'arbre', 'drapeau',
    'anneau', 'boussole', 'cube', 'cubes', 'cœur', 'cœurs', 'miroir', 'maison', 'maisons', 'toboggan', 'orange', 'eau', 'plante', 'plantes', 'garçon', 'fille', 'filles', 'garçons', 'bébé', 'bébés', 'frère', 'sœur', 'maman', 'papa',
    'mamie', 'papi', 'tante', 'oncle', 'cousin', 'élève', 'élèves', 'enfant', 'enfants', 'maître', 'maîtresse', 'classe', 'école', 'visage', 'cadeau', 'lumière', 'jambes', 'cheveux', 'glace', 'tour', 'tours', 'étoile', 'étoiles', 'pierre',
    'chemin', 'chemins', 'flèche', 'flèches', 'panneau', 'panneaux', 'train', 'colonne', 'colonnes', 'jeu', 'jeux', 'pièce', 'pièces', 'billet', 'billets', 'balle', 'dé', 'dés', 'cylindre', 'boule', 'pyramide', 'cône', 'ficelle',
    'machine', 'bande', 'bandes', 'coin', 'coins', 'part', 'parts', 'moitié', 'cadran', 'aiguille', 'aiguilles', 'thermomètre', 'graphique', 'plan', 'marche', 'marches', 'bon', 'bonne', 'mars', 'ferme', 'marque', 'bas',
    // library entries that are French verbs or colours of the directions
    'lire', 'écrire', 'dessiner', 'peindre', 'marcher', 'sauter', 'courir', 'manger', 'jouer', 'chanter', 'compter', 'dormir', 'rouge', 'bleu', 'vert', 'jaune', 'noir', 'blanc', 'rose', 'violet', 'marron', 'gris']),
  // words of every script that are spelled like a library picture; only this form is let through, never the rest of the entry
  homographs: new Set(['jumelle', 'jumelles', 'vers', 'lit', 'prise', 'prises', 'debout', 'danse', 'course', 'chaud', 'froid']),
  examples: {
    '2:equal-shares-shapes': { 'gâteau': 'said to compare shares: would everybody get the same?' },
  },
  drawn: {
    'G2-260': ['verre', 'verres'], // the measuring glass (verre doseur) the type draws
  },
};

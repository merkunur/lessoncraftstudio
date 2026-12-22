'use strict';
/**
 * Words of the French readers, batch 1b (60 books: étapes 2 to 12, niveaux A to D; 2026-12-21). Lists as in words.fr.js:
 * every word was read with `gate.fr.js --read` before it came here. Read by parts.js.
 */
module.exports = {
  WORDS: [
    // étape 2 to 4
    'momie', 'olive', 'pilote', 'parti', 'jours', 'tour', 'passée', 'semoule', 'ajoute', 'fume', 'navire', 'sonne', 'nourrir', 'chasse',
    // étape 5
    'matelot', 'frotte', 'as', 'dessus', 'nid', 'suit', 'fruits', 'vitre', 'formes', 'marché', 'banc', 'bas',
    // étape 6
    'bulles', 'lavande', 'dong', 'avons', 'traversons', 'ronfle',
    // étape 7
    'capuche', 'toc', 'couve', 'crac', 'accordéon', 'dis', 'chaque', 'couronne', 'grossit', 'longues', 'grosses', 'concombre', 'cape', 'écris', 'poche', 'classe', 'gras',
    // étape 8 to 11
    'têtue', 'presse', 'sept', 'voisine', 'éteinte', 'couverture', 'prêt', 'galette', 'fève', 'miroir', 'veux', 'rois', 'brin', 'atchoum',
    // étape 12, 13
    'envole', 'rentre', 'rentrée', 'aux', 'ventre', 'couleurs', 'attendons', 'anniversaire',
  ],
  NAMES: ['Zélie', 'Noël', 'Bulle'],
  // as: tu as (the s is not heard); atchoum: a heard m
  PARSES: { as: 'a:a s:_', atchoum: 'a:a t:t ch:ch ou:ou m:m' },
};

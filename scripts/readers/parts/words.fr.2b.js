'use strict';
/**
 * Words of the French readers, batch 2b (60 petits livres illustrés: niveaux E to H; 2026-12-22). Lists as in words.fr.js: every word
 * was read with `gate.fr.js --read` before it came here. Read by parts.js.
 */
module.exports = {
  WORDS: [
    'abeilles', 'aboie', 'adore', 'aïe', 'allumait', 'appuie', 'arrachait', 'arracheur', 'arrivée', 'arrivent', 'asseoir', 'attaque', 'attendait', 'attendent',
    'attendre', 'attrape', 'aube', 'auront', 'autres', 'avais', 'avait', 'averse', 'avoir', 'avril', 'barrière', 'blé', 'blond', 'boivent', 'boulangère', 'boum',
    'brouillard', 'caillou', 'casques', 'casse', 'cassé', 'cave', 'cent', 'chacune', 'chantait', 'chanter', 'chêne', 'cherchent', 'chiens', 'choisit', 'cinquante',
    'ciseaux', 'clac', 'clair', 'claque', 'clic', 'commence', 'comment', 'coquille', 'cordes', 'corne', 'couper', 'coureur', 'coureurs', 'cours', 'course', 'courte',
    'craque', 'croâ', 'croissant', 'cross', 'croûte', 'cuisinier', 'dangereux', 'dansent', 'déborde', 'déchire', 'défait', 'défenses', 'défilé', 'degrés', 'déjeuner',
    'deuxième', 'deviennent', 'devient', 'dictée', 'dira', 'dire', 'disent', 'disparu', 'doigts', 'donc', 'dormait', 'dorment', 'double', 'douce', 'doucement',
    'douleur', 'dragon', 'drôles', 'éclair', 'éclaire', 'efface', 'emporte', 'enclos', 'enlève', 'entière', 'enveloppe', 'été', 'éteint', 'étiquette', 'étouffe',
    'évite', 'exercice', 'fabriquent', 'facile', 'fendu', 'fer', 'feuilles', 'fillette', 'flèche', 'flèches', 'foin', 'folle', 'fondent', 'forme', 'fossé', 'fourmi',
    'frappe', 'frères', 'gagne', 'gagné', 'galop', 'gardent', 'gardienne', 'glissé', 'gonfle', 'gonflent', 'grandes', 'grandit', 'grattait', 'gratte', 'grenouilles',
    'grille', 'grise', 'guette', 'guide', 'guider', 'habite', 'impriment', 'infirmier', 'insectes', 'jardinier', 'jaunie', 'jouera', 'juillet', 'juin', 'juste',
    'lâche', 'lampes', 'lendemain', 'lève', 'lèvre', 'libellule', 'linge', 'lumière', 'maigri', 'mangent', 'marches', 'mars', 'mène', 'menu', 'message', 'mesure',
    'miam', 'miettes', 'milieu', 'mine', 'mois', 'mont', 'montait', 'montré', 'montrez', 'mouillées', 'mystère', 'naît', 'nées', 'noisettes', 'normalement', 'nos',
    'nouveau', 'nouvel', 'odeur', 'orange', 'oreilles', 'osera', 'oublie', 'oubliée', 'ourse', 'ouvrent', 'ouvrez', 'ouvrières', 'panais', 'parfois', 'parle', 'partez',
    'passagers', 'pchitt', 'pédale', 'perce', 'perd', 'perdus', 'pèse', 'peser', 'pétrir', 'picore', 'pin', 'pinces', 'piqué', 'piste', 'ploc', 'plumes', 'pommes',
    'pompiers', 'pondre', 'port', 'porter', 'poudre', 'pouf', 'poules', 'poussent', 'poussins', 'préfère', 'prenaient', 'prendre', 'prenez', 'prête', 'pris', 'quais',
    'quarante', 'quelqu’', 'quitte', 'racines', 'rapporte', 'raye', 'reçue', 'recule', 'refaire', 'régal', 'relève', 'remonte', 'rentrez', 'repart', 'respire',
    'restait', 'retombe', 'rétréci', 'revenons', 'revenu', 'revient', 'revoilà', 'rochers', 'ronds', 'ronge', 'ronronne', 'sauf', 'sauve', 'sauvent', 'savent',
    'scarabée', 'secret', 'seigneur', 'senti', 'sera', 'serait', 'serrées', 'sien', 'signer', 'signez', 'sœurs', 'sonnait', 'sortie', 'sûrement', 'surtout', 'tac',
    'taches', 'théâtre', 'tient', 'tirait', 'toile', 'toilettes', 'traversent', 'tremblent', 'triste', 'tunnel', 'vendanges', 'venus', 'verse', 'viens', 'vient',
    'vigne', 'vit', 'voisins', 'vol', 'voler', 'voleur', 'voyageur', 'voyageurs', 'vraiment', 'wagons',
  ],
  NAMES: ['Rosa', 'Joseph', 'Étienne', 'Lyon', 'Paris', 'Italie', 'France', 'Michel', 'Saint', 'Afrique', 'Eiffel', 'Versailles', 'Pyrénées', 'Slovénie', 'Guignol', 'Laurent', 'Lucette', 'Marcel', 'Flocon', 'Gaston', 'Fusée'],
  // sounds and cries: the m is heard; Joseph ends like chef; the first e of asseoir is silent
  PARSES: {
    boum: 'b:b ou:ou m:m', miam: 'm:m i:i a:a m:m', joseph: 'j:j o:o s:z e:è ph:f', asseoir: 'a:a ss:s e:_ oi:oi r:r',
    laurent: 'l:l au:o r:r en:an t:_',
  },
  ENT: ['deviennent', 'fabriquent', 'fondent', 'gardent', 'gonflent', 'impriment', 'prenaient', 'sauvent', 'savent', 'traversent', 'tremblent'],
};

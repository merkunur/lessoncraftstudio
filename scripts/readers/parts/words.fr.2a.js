'use strict';
/**
 * Words of the French readers, batch 2a (60 books: étapes 13 to 18, niveaux D and E; 2026-12-22). Lists as in words.fr.js: every word
 * was read with `gate.fr.js --read` before it came here. Read by parts.js.
 */
module.exports = {
  WORDS: [
    // for the books of étapes 13 and 14
    'voix', 'île', 'hou', 'crie', 'peine', 'plie', 'basse', 'rougit', 'garde', 'partage',
    // étape 15
    'copains', 'invité', 'oublié', 'goûter', 'mille', 'histoires', 'rentre', 'enfin', 'monter', 'sommet', 'allez', 'arrêter', 'marcher', 'montagne', 'berger', 'bonnet', 'goûte', 'sourit', 'assez', 'dessiner', 'radio', 'tait', 'calme', 'pouvez', 'recommencer',
    'poignet', 'oh', 'faut', 'plâtre', 'artiste', 'nez', 'panier', 'cahier', 'jouer', 'jouet', 'parler', 'chercher', 'manger', 'gagner', 'papier', 'premier', 'signe', 'ligne',
    // étape 16
    'attraper', 'feuille', 'vieille', 'barque', 'raté', 'brille', 'filles', 'fille', 'baskets', 'mets', 'attendez', 'rentre', 'réveil', 'oreiller', 'habille', 'vite', 'retourne', 'fabrique', 'épouvantail', 'vieux', 'corneilles', 'côté', 'danses', 'endort', 'soleil',
    'abeille', 'oreille', 'bouteille', 'corbeille', 'famille', 'chenille', 'travail', 'paille',
    // étape 17
    'chien', 'rien', 'lance', 'balle', 'bâton', 'frigo', 'tiens', 'photo', 'classe', 'souriez', 'éternue', 'langue', 'bien', 'recommence', 'monde', 'coin', 'salon', 'ronfle', 'éléphant', 'écrit', 'loin', 'arrive', 'personne', 'seau', 'voisin', 'dessous', 'musicien', 'joues', 'morceau',
    'gardien', 'point', 'pointe',
    // étape 18
    'voyage', 'cahier', 'crayon', 'traverse', 'pays', 'restaurant', 'addition', 'faire', 'compte', 'quinze', 'euros', 'serveur', 'serre', 'taxi', 'retard', 'heure', 'bloque', 'feu', 'poils', 'examine', 'attention', 'travaux', 'machine', 'creuse', 'métro', 'demande', 'bancs',
    'rayon', 'wagon', 'joyeux', 'station', 'boxe', 'royal', 'poilu', 'dedans', 'vais',
    // the verbs in -ent of the books (silent -ent: ENT)
    'jouent', 'crient', 'rient', 'perchent', 'tournent', 'courent', 'volent', 'tombent', 'lisent',
    // livres illustrés D and E
    'es', 'baguette', 'dehors', 'mésange', 'pot', 'sent', 'caisse', 'partie', 'touche', 'retour', 'resté', 'assoit', 'connais', 'goût', 'fais', 'grimace', 'sucré', 'farine', 'pâte', 'cuire', 'mangé', 'pissenlit', 'sait', 'noisetier', 'verger', 'tend', 'manque',
    'assis', 'rang', 'spectacle', 'doux', 'minutes', 'pois', 'casque', 'met', 'boîtes', 'vend', 'mouiller', 'sert', 'carnaval', 'ogre', 'déroule', 'drôle', 'moteur', 'retourné', 'dirait', 'remplit', 'concert', 'tremble', 'longue', 'léger', 'couler',
    'cailloux', 'sais', 'titre', 'celui', 'était', 'carte', 'reçoit', 'trie', 'lourde', 'flaque', 'étagère', 'ravie', 'rose', 'ouvre', 'tulipe', 'rocher', 'clémentines', 'bac', 'remonte', 'oublie', 'perce', 'cuisinier', 'noisettes', 'pommes', 'orange', 'vélo', 'bras', 'mal',
    // words batch 1b has too: every word a book of this batch uses stands here
    'voisine', 'veux', 'dessus', 'toc', 'sonne', 'sept', 'frotte', 'poche', 'prêt', 'parti', 'dis', 'lavande', 'bas', 'ajoute',
  ],
  NAMES: ['Fabien', 'Biscuit', 'Aïd'],
  // tu es: the s is not heard; Ilan: the n is heard (ilane); Aïd: the d is heard
  PARSES: { es: 'e:è s:_', ilan: 'i:i l:l a:a n:n', aïd: 'a:a ï:i d:d' },
  ENT: ['perchent', 'tournent'],
};

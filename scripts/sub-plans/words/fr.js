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
    // (fr-units-world-k, 2026-12-22) the verb « se branche », and the shape named while drawing
    'K:electricity-detectives': { branche: 'the verb se brancher, no picture' },
    'K:how-to-draw': { ovale: 'a shape named while drawing' },
    '2:equal-shares-shapes': { 'gâteau': 'said to compare shares: would everybody get the same?' },
    // français, CP (fr-units-1, 2026-12-22): words said or written on the board as examples of the point's rule
    '1:clues-and-smart-guesses': { parapluie: 'the example clue, said to the class' },
    '1:question-words': { pomme: 'the example sentence, said to the class' },
    '1:syllables-split': { lapin: 'the example word with a missing syllable, on the board' },
    '1:unscramble-sentence': { chat: 'the example sentence on the board' },
    '1:word-classes': { chat: 'the example noun on the board' },
    '1:words-by-category': { poire: 'the example row on the board' },
    'K:animal-babies': { agneau: 'names of young animals the class may know', veau: 'names of young animals the class may know' },
    'K:beginning-sounds': { lune: 'the example words, said aloud' },
    'K:rhyme': { jardin: 'the example words, said aloud', cheval: 'the example words, said aloud' },
    'K:segment-phonemes': { chou: 'the example word on the board', vache: 'the example word on the board' },
    'K:singular-plural': { chat: 'the example on the board', chats: 'the example on the board', 'vélo': 'the example on the board', 'vélos': 'the example on the board' },
    'K:sound-position': { chat: 'an example of a silent last letter' },
    'K:two-meanings': { ordinateur: 'the second meaning of « souris », said to the class' },
    // français, grande section (fr-units-k, 2026-12-22): everything there is said aloud, so the examples are heard, not shown
    'K:animal-groups-homes': { fermier: 'the question asked aloud' },
    'K:articles': { ballon: 'the example word, said aloud' },
    'K:count-syllables': { ballon: 'the example words, clapped aloud', pantalon: 'the example words, clapped aloud' },
    'K:day-night': { ciel: 'the question asked aloud' },
    'K:fruit-vegetable': { soupe: 'when it is eaten, said aloud', cuisine: 'the rule of sorting, said aloud' },
    'K:transport-flying': { pigeon: 'the game « pigeon vole »' },
    'K:how-many-words': { 'éléphant': 'an example said aloud: one word, two syllables' },
    'K:long-and-short-words': { coccinelle: 'the example words, said aloud' },
    'K:make-the-sentence-longer': { manteau: 'the example sentence, said to the class' },
    'K:numbered-steps-how-to': { chaussure: 'the example acted out: putting on a shoe' },
    'K:same-or-different-words': { verre: 'the example pair, said aloud' },
    'K:say-what-i-did': { boire: 'the child acts it out' },
    'K:say-when': { pomme: 'the example sentences, said to the class', poire: 'the example sentences, said to the class' },
    'K:say-who': { langues: 'the languages children speak, no picture' },
    'K:story-reminds-me-of': { ours: 'the example sentence, said to the class' },
    'K:syllable-blend-take-away-swap': { rideau: 'the example word, said aloud', riz: 'what is left of it, said aloud' },
    'K:types-of-texts': { girafe: 'the two example sentences, said to the class', cou: 'the two example sentences, said to the class' },
    'K:voice-that-fits': { 'scène': '« joue la scène »: acting it out, no picture' },
  },
  drawn: {
    'G2-260': ['verre', 'verres'], // the measuring glass (verre doseur) the type draws
  },
};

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
    'K:digraphs-k': { 'gâteau': 'the picture the substitute draws for the sound', 'araignée': 'the picture the substitute draws for the sound', 'sapin': 'the picture the substitute draws for the sound' },
    // sciences, histoire-géographie-EMC of the CE2 (fr-units-world-3, 2026-12-22): said, drawn or shown by the substitute, not on the sheet
    '2:water-is-liquid': { 'verre': 'shown to the class', 'jus': 'shown to the class', 'bol': 'imagined by the child' },
    '3:changes-of-state': { 'glace à l\'eau': 'the matter water, no ice lolly' },
    '2:filter-water': { 'passoire': 'the question asked to the class', 'goutte': 'followed with the finger' },
    '3:save-water': { 'bouteille': 'shown to the class', 'bouteilles': 'shown to the class' },
    '2:habitats-adaptations': { 'castor': 'the example said to the class', 'cygne': 'the example said to the class' },
    '2:sun-heat-cold': { 'boire': 'an action said by the class', 'scène': 'the situation of the sheet, no stage' },
    '3:your-growing-brain': { 'chaussures': 'the example said to the class' },
    '2:food-chains': { 'herbe': 'the example on the board', 'lapin': 'the example on the board', 'renard': 'the example on the board' },
    '2:river-or-tributary': { 'montagne': 'where the river begins, said to the class' },
    '3:first-humans': { 'pêcher': 'an action acted out' },
    '3:ice-melts-first-people-north': { 'nourriture': 'what the text tells' },
    '3:alesia-caesar-augustus': { 'camp': 'the two sides of the war, no tent' },
    '3:landscape-types-of-sweden': { 'cardinaux': 'the points of the compass, no birds' },
    '3:taxes-pay-together': { 'juge': 'the verb « juger », no person' },
    '1:tree-leaves-fruits': { vagues: 'the edge of the oak leaf, said aloud' },
    // sciences, histoire-géographie-EMC of the CE1 (fr-units-world-2, 2026-12-22): said, drawn or shown by the substitute, not on the sheet
    '1:migrating-birds': { 'jardin': 'the garden, said aloud' },
    '2:animal-senses': { 'nez': 'part of the body, said aloud' },
    '2:avoid-waste': { 'biscuit': 'example before the sheet', 'pomme': 'example before the sheet' },
    '2:dig-layer-by-layer': { 'terre': 'the ground, said aloud' },
    '2:forest-savanna-meadow-desert': { 'herbe': 'said in the question' },
    '2:materials': { 'verre': 'the material, said aloud' },
    '2:nutrients-and-healthier-choices': { 'pain': 'example before the sheet', 'salade': 'example before the sheet' },
    '2:parts-of-an-object': { 'sac': 'the bag of the substitute' },
    '2:plant-parts': { 'soleil': 'a place of the plant, said aloud' },
    '2:remove-accident-sources': { 'verre': 'example said aloud' },
    // sciences, histoire-géographie-EMC of the CP (fr-units-world-1, 2026-12-22): said, drawn or shown by the substitute, not on the sheet
    '1:animal-classes-coverings': { 'plumes': 'the rule said aloud' },
    '1:caring-for-places': { 'terre': '« par terre », the ground of the yard' },
    '1:food-groups': { 'lait': 'the name of a family, said aloud', 'pain': 'the name of a family', 'pâtes': 'the name of a family', 'pomme de terre': 'the name of a family', 'riz': 'the name of a family', 'verger': 'the orchard, said aloud' },
    '1:habitats-needs': { 'herbe': 'food, said aloud', 'vache': 'example said aloud', 'forêt': 'the name of a box of the sheet' },
    '1:living-nonliving-or-made-by-living': { 'nid': 'example said aloud', 'poule': 'example said aloud' },
    '1:my-day': { 'réveil': 'waking up, not the clock' },
    '1:seasons-where-i-live': { 'terre': 'the Earth, said aloud' },
    '2:day-and-night': { 'lampe': 'the lamp the substitute holds' },
    '2:describe-materials': { 'manteau': 'a coat of the classroom' },
    '3:continents-oceans': { 'terre': 'land, said aloud' },
    'K:animal-food': { 'chat': 'example before the sheet', 'lapin': 'example before the sheet', 'oiseau': 'example said aloud', 'vache': 'example said aloud', 'ver de terre': 'example said aloud' },
    'K:autumn-finds-sort': { 'gland': 'drawn on the board', 'terre': 'the ground, said aloud' },
    'K:birds-eye-view': { 'sac': 'the bag of the substitute', 'terre': '« par terre »' },
    'K:feelings': { 'sourcils': 'part of the face' },
    'K:harvest-festival': { 'carotte': 'example before the sheet', 'pomme': 'example before the sheet' },
    'K:kind-words': { 'souris': 'the verb sourire' },
    'K:living-nonliving': { 'boire': 'a verb', 'chat': 'example said aloud' },
    'K:natural-made': { 'forêt': 'example said aloud' },
    'K:road-safety': { 'scène': 'the scene the child plays' },
    // (fr-units-world-k, 2026-12-22) the verb « se branche », and the shape named while drawing
    'K:electricity-detectives': { branche: 'the verb se brancher, no picture' },
    'K:how-to-draw': { ovale: 'a shape named while drawing' },
    '2:equal-shares-shapes': { 'gâteau': 'said to compare shares: would everybody get the same?' },
    // français, CP (fr-units-1, 2026-12-22): words said or written on the board as examples of the point's rule
    '1:clues-and-smart-guesses': { parapluie: 'the example clue, said to the class' },
    '1:question-words': { pomme: 'the example sentence, said to the class' },
    '1:syllables-split': { 'tapis': 'the example word on the board', lapin: 'the example word with a missing syllable, on the board' },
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
    'K:fruit-vegetable': { 'jardin': 'the garden, said aloud', 'soleil': 'the weather, said aloud', soupe: 'when it is eaten, said aloud', cuisine: 'the rule of sorting, said aloud' },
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

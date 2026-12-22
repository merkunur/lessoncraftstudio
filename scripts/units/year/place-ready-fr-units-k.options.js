'use strict';
// What a lesson of place-ready-fr-units-k.js needs beside its types, by the name of the lesson: the tool that models it and
// the activity (none unless named: several activities of these points belong to the CP or trace script letters, which a
// French maternelle does not write), the pages handed out first (`prefer`), the level (`core`), the labels.
const lettre = (code, ...ids) => ids.map((x) => x === '-' ? 'lettre-de-la-semaine-' + code : 'lettre-de-la-semaine-' + (x[0] === 'e' ? 'facile-' : x[0] === 'h' ? 'difficile-' : '') + code + (x[0] === '-' ? x : x.slice(1)));
module.exports = {
  // 1 rentrée
  'c-est-moi': { titles: { 'K-323': 'C’est moi : mon prénom, mon âge, ma famille', 'K-342': 'Mes choses préférées' } },
  // 2 geste
  'lignes-droites-et-obliques': { titles: { 'K-422': 'Debout, couché, penché', 'K-385': 'Graphisme : traits verticaux, obliques et croix' } },
  'lignes-brisees': { titles: { 'K-244': 'Graphisme : lignes droites et zigzags', 'K-423': 'L’orage sur le camping' }, prefer: ['graphisme-facile-meubles-nb-k244-4'] },
  'vagues-et-ponts': { titles: { 'K-245': 'Graphisme : vagues et ponts', 'K-431': 'Une carte postale de la mer' } },
  // 3 syllabes
  'scander-et-compter': { tool: 'syllable-splitter' }, 'classer-par-syllabes': { tool: 'syllable-splitter' },
  // 4 mots
  // one corpus on every page of the lesson: fruit (the first weeks of October)
  'l-imagier-de-la-semaine': { tool: 'picture-word-wall', prefer: ['imagier-fruits-k324-148', 'imagier-facile-fruits-k324-50', 'imagier-difficile-fruits-k324-242', 'imagier-fruits-nb-k324-149', 'imagier-facile-animaux-du-zoo-k347-3', 'imagier-difficile-animaux-de-compagnie-k347-5'] },
  // (the pages of K-042 sort two pictures that come back: K-235, animals, fruit and vehicles, is the page of the lesson)
  'ranger-par-categorie': { types: ['K-235', 'K-042'], tool: 'sorting-hoops', activity: 'mims-baskets.category-sort.l-k-5-a', titles: { 'K-042': 'Faire le tri : deux bacs' } },
  'chercher-l-intrus': { tool: 'wodb', activity: 'ziggy-odd-one-out.category.l-1-5-a' },
  'les-contraires': { activity: 'opposites.antonyms.k-l-5-b' },
  // the language of the core page: anglais (animals), then allemand and espagnol; easy portugais, hard italien
  'un-mot-plusieurs-langues': { titles: { 'K-350': 'Imagier bilingue : français et une autre langue' }, prefer: ['imagier-animaux-du-zoo-k350', 'imagier-vetements-nb-k350-6-es', 'imagier-facile-accessoires-k350-pt', 'imagier-difficile-plage-nb-k350-2-it'] },
  // 5 histoires
  'dans-l-ordre': { tool: 'story-line' },
  'd-abord-ensuite-enfin': { activity: 'story-spine.role.rl-k-3', titles: { 'K-381': 'D’abord, ensuite, enfin : les images à découper' } },
  // level 1 only: levels 2 and 3 ask the child to read sentences; the snail in the salad and the salty cake (not the first day
  // of school, in December, nor a second story of a lost key)
  'j-ecoute-et-je-reponds': { core: { 'G1-687': 1 }, noHard: ['G1-687'], prefer: ['lecture-comprehension-facile-g1687-7', 'lecture-comprehension-facile-g1687-10'], activity: 'picture-story.read.rl-k-1', titles: { 'G1-687': 'J’écoute une histoire et j’entoure les images' } },
  // 6 comptines et rimes
  'ca-rime-ou-pas': { activity: 'rhyme-shop.rhyme.rf-k-2-a', titles: { 'K-352': 'Ça rime ou pas ?' } },
  // 7 lettres
  'retrouver-une-lettre': { titles: { 'K-327': 'La lettre cachée dans les mots' }, prefer: lettre('k327', '-2-a', 'e-20-i', 'h-32-e') },
  'capitales-et-minuscules': { activity: 'choice-board.letter-case.rf-k-1-d' },
  // sounds that can be held: l first, m for the check-up; the closed consonants wait for the CP
  'nom-et-son-de-la-lettre': { activity: 'choice-board.beginning-sound.rf-k-3-a', titles: { 'K-317': 'La lettre de la semaine' }, prefer: lettre('k317', '-', '-13-m', 'e-20-a', 'h-51-s') },
  // the letters of straight strokes (L, I, E, T) beside the A B C D of K-258, which has one copy a level
  'ecrire-en-capitales': { tool: 'letter-studio', exitType: 'K-238', prefer: ['ecriture-des-lettres-k238-13-l', 'ecriture-des-lettres-k238-21-t', 'ecriture-des-lettres-facile-k238-43-l', 'ecriture-des-lettres-difficile-k238-73-l'] },
  'la-frise-alphabetique': { titles: { 'K-309': 'Points à relier dans l’ordre de l’alphabet' } },
  // 8 cursive
  'boucles-et-spirales': { titles: { 'K-246': 'Graphisme : boucles et spirales', 'K-424': 'L’escargot, la sucette et le nœud' } },
  // 9 sons
  'l-ou-r': { titles: { 'K-328': 'Écoute le début : deux lettres, deux sons' }, prefer: lettre('k328', '-', '-4-t') },
  'ou-ou-on': { titles: { 'K-378': 'Deux sons : ou, on' }, prefer: ['sons-complexes-k378', 'sons-complexes-k378-7', 'sons-complexes-facile-k378-9', 'sons-complexes-difficile-k378-17'] },
  'je-l-entends-dans-le-mot': { titles: { 'K-325': 'Le son caché dans le mot' }, prefer: lettre('k325', '-', '-12-i', 'e-24-l', 'h-36-l') },
  'debut-milieu-fin': { activity: 'sound-boxes.phoneme-position.rf-k-2-d', titles: { 'K-326': 'Au début, au milieu ou à la fin ?' }, prefer: lettre('k326', '-', '-2-a', 'e-11-l', 'h-19-l') },
  // K-330 has no page a grande section can write: every published copy asks for ou, on, an or ch in the wide box (the
  // list wanted level 1, which exists in no French page), so the lesson hands out K-329, words of two to four sounds first
  'un-point-par-son': { types: ['K-329'], noHard: ['K-329'], tool: 'sound-boxes', titles: { 'K-329': 'Un point pour chaque son' }, prefer: ['boites-a-sons-jouets-k329-2', 'boites-a-sons-animaux-du-zoo-k329-4', 'boites-a-sons-animaux-de-la-ferme-k329-5'] },
  // 11 contes
  'je-raconte-le-conte': { activity: 'wake-up-pip.retell-story.rl-k-2' },
  'comparer-deux-contes': { activity: 'willow-story-corner.compare-tales.rl-k-9' },
  // 13 premiers écrits
  'j-ecris-moto-velo': { tool: 'letter-tiles', activity: 'cvc-builder.build-cvc-word.rf-k-3' },
};

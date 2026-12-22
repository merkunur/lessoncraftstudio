'use strict';
// What a lesson of place-ready-fr-units-1.js needs beside its types, by the name of the lesson: the tool that models it
// (none unless named), the activity (none unless named: several activities of a point teach another year), the pages it
// hands out first (`prefer`, looked at for the letters a CP class has met by that week), pages left out, labels.
const LIVRE = 'Un petit livre à lire tout seul';
const book = (...ids) => ids.map((x) => 'petits-livres-k628-' + x);
// one word of the hundred at every level: the class works on the same word, each child at the level that fits
const { pagesOf } = require('../catalog.js');
const pages = pagesOf('fr');
const mot = (...words) => words.flatMap((w) => ['K-388', 'K-391', 'K-392', 'K-389'].flatMap((t) => ['core', 'easy', 'hard'].flatMap((r) => pages.get(t)[r].map((x) => x.slug).filter((x) => x.endsWith('-' + w)))));
const only = (types, slugs) => slugs.filter((x) => types.some((t) => x.includes('-' + t.toLowerCase().replace('-', '') + '-')));
const TILES = 'letter-tiles', STUDIO = 'letter-studio';
module.exports = {
  // 1 bienvenue au CP
  'les-syllabes-du-mot': { tool: 'syllable-splitter' },
  'j-ecoute-une-histoire': { activity: 'picture-story.read.rl-k-1' },
  // 2 premiers sons
  'son-a-i-o': { tool: STUDIO }, 'son-u-e-accent': { tool: STUDIO }, 'son-l-r': { tool: TILES }, 'son-s-m': { tool: TILES }, 'son-f-e': { tool: TILES }, 'son-ch-ou': { tool: TILES }, 'son-v-j': { tool: TILES },
  'une-case-par-son': { tool: 'sound-boxes', activity: 'sound-boxes.phoneme-position.rf-k-2-d', prefer: ['boites-a-sons-animaux-de-la-ferme-k329-5', 'boites-a-sons-jouets-k329-2'] },
  'premiers-mots-outils': { tool: 'heart-words' },
  'mon-premier-livre': { titles: { 'K-628': LIVRE }, prefer: book('levelosale', 'lechou', 'lejolicheval') },
  // 3 n p t d b on an
  'son-n-p': { tool: TILES }, 'son-t': { tool: TILES }, 'son-d': { tool: TILES }, 'son-on': { tool: TILES }, 'son-b': { tool: TILES }, 'son-an': { tool: TILES },
  'des-mots-outils-dans-un-texte': { tool: 'heart-words' },
  'un-livre-dechiffrable': { titles: { 'K-628': LIVRE }, prefer: book('bonjourmaman', 'lemoutonetlelion', 'leballondenina') },
  // 4 cursive et copie
  'minuscules-cursives': { titles: { 'G2-377': 'Écriture cursive : une famille de lettres' } },
  // 5 c g è oi eu z
  'son-k': { tool: TILES }, 'son-g': { tool: TILES }, 'son-e-ouvert': { tool: STUDIO }, 'son-oi': { tool: TILES }, 'son-eu': { tool: TILES }, 'son-b-ou-d': { tool: STUDIO }, 'son-z': { tool: TILES },
  // 6 in au en ai, c g doux
  'son-in': { tool: TILES }, 'son-ain-ein': { tool: TILES }, 'son-o-au-eau': { tool: TILES }, 'son-en-em': { tool: TILES }, 'son-ai-ei': { tool: TILES }, 'c-doux': { tool: STUDIO }, 'g-doux': { tool: TILES },
  'lire-le-tableau-de-syllabes': { tool: 'blending-board', titles: { 'G1-330': 'Entoure la bonne syllabe', 'G1-306': 'Lecture de syllabes' } },
  // (the first page of the type shows a foreign flag for « drapeau »: other copies are handed out)
  'syllabes-a-deux-consonnes': { tool: 'blending-board', titles: { 'G1-333': 'Syllabes complexes' }, prefer: ['lecture-de-syllabes-g1333-5', 'lecture-de-syllabes-g1333-6', 'lecture-de-syllabes-g1333-2'], avoid: ['lecture-de-syllabes-facile-g1331-7', 'lecture-de-syllabes-g1333'] },
  // 7 nom, déterminant, accords: words a CP class knows, plurals in -s on the pages the child works on alone
  'nom-ou-verbe': { prefer: ['nature-des-mots-animaux-g1293-4', 'nature-des-mots-hiver-g1293-2', 'nature-des-mots-fruits-g1293-3', 'nature-des-mots-facile-animaux-de-la-ferme-g1293-5', 'nature-des-mots-difficile-printemps-g1293-3', 'nature-des-mots-choses-qui-volent-g1300-6', 'nature-des-mots-facile-ete-g1300', 'nature-des-mots-difficile-plage-g1300-4'] },
  'un-ou-une': { prefer: ['le-ou-la-animaux-nb-g1292-2', 'le-ou-la-accessoires-g1292-5', 'le-ou-la-nourriture-nb-3-g1292-6', 'le-ou-la-facile-divers-g1292-3'] },
  'le-la-les-determinants': { prefer: ['le-ou-la-animaux-k306', 'le-ou-la-camping-k306-3', 'le-ou-la-cuisine-nb-k306-2', 'le-ou-la-facile-ete-k306', 'imagier-education-nb-k348-2', 'imagier-facile-hiver-k348-5', 'imagier-difficile-cuisine-nb-k348-2'], avoid: ['le-ou-la-fleurs-k306-5'] },
  'singulier-pluriel': { prefer: ['singulier-et-pluriel-fruits-k287', 'singulier-et-pluriel-vie-oceanique-k287-5', 'singulier-et-pluriel-vetements-nb-k287-6', 'singulier-et-pluriel-facile-outils-nb-k287-4', 'singulier-et-pluriel-difficile-formes-k287-3', 'singulier-et-pluriel-animaux-de-compagnie-k314-5', 'singulier-et-pluriel-fruits-k314-3'] },
  // (the stamps of « bureau de poste » carry the word « tampons »: that page is left out)
  'du-pluriel-au-singulier': { prefer: ['singulier-et-pluriel-ferme-nb-k313-6', 'singulier-et-pluriel-formes-k313-3', 'singulier-et-pluriel-hiver-k313-5', 'singulier-et-pluriel-difficile-meubles-nb-k313-4', 'singulier-et-pluriel-vehicules-nb-k316-6', 'singulier-et-pluriel-difficile-hopital-k316-3'], avoid: ['singulier-et-pluriel-difficile-bureau-de-poste-k316-5'] },
  // 8 les derniers sons
  'son-er-ez-et': { tool: TILES }, 'son-gn': { tool: TILES }, 'son-ill': { tool: TILES }, 'son-ail-eil-euil': { tool: TILES }, 'son-ien-oin-ph': { tool: TILES }, 'y-x-w-tion': { tool: TILES },
  // (the easier page has « taxi » with one box for x, which is two sounds: it is not handed out)
  'un-son-plusieurs-lettres': { tool: 'sound-boxes', noEasy: ['K-318'] },
  'construire-le-mot': { tool: TILES, activity: 'cvc-builder.build-cvc-word.rf-k-3', prefer: ['construction-de-mots-k231-2', 'construction-de-mots-k231-3'] },
  'ou-on-oi': { tool: 'dictation-desk' },
  'mots-longs': { tool: 'syllable-splitter', activity: 'domino-two-part.two-syllable.rf-1-3-e', prefer: ['imagier-facile-camping-g1324-3'] },
  // 9 comprendre
  'que-se-passe-t-il-ensuite': { tool: 'story-line', activity: 'wake-up-pip.retell-story.rl-k-2' },
  // 10 vocabulaire
  'les-contraires': { activity: 'opposites.antonyms.k-l-5-b' },
  'du-plus-faible-au-plus-fort': { activity: 'shades.pick.l-1-5-d' },
  'ordre-alphabetique': { prefer: ['ordre-alphabetique-fruits-g1262', 'ordre-alphabetique-cuisine-nb-g1262-2', 'ordre-alphabetique-oiseaux-g1262-3', 'ordre-alphabetique-facile-meubles-nb-g1262-4'] },
  // 11 lire des phrases
  'le-mot-du-jour': { titles: { 'K-388': 'Le mot du jour', 'K-391': 'Repasse les phrases' }, prefer: only(['K-388', 'K-391'], mot('beaucoup', 'jamais')) },
  'les-petits-mots-d-un-coup-d-oeil': { tool: 'heart-words', activity: 'choice-board.read-sight-word.rf-k-3-c', titles: { 'K-392': 'Trouve le mot', 'K-389': 'Mots-outils en phrases' }, prefer: only(['K-392', 'K-389'], mot('toujours', 'encore')) },
  'vrai-ou-faux': { activity: 'mending-basket.mend-page.rf-1-4-a' },
  'dictee-muette': { tool: 'dictation-desk', activity: 'word-clinic.spell-by-ear.l-1-2-e', prefer: ['dictee-muette-vehicules-nb-g1258-6', 'dictee-muette-creatures-de-la-foret-g1258-5', 'dictee-muette-difficile-fruits-g1258-3', 'dictee-muette-nature-nb-g1301-2', 'dictee-muette-facile-salle-de-classe-n-b-g1301-2'] },
};

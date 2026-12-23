'use strict';
/**
 * The French texts of the reader hubs (scripts/readers/build-hubs.js, TEXT[locale]): names of the étapes, key words, meta
 * titles (≤ 60) and descriptions (110 to 170, here ≤ 160). Teachers and parents type "lecture cp à imprimer", "petit livre à
 * imprimer", "textes déchiffrables", "livres déchiffrables cp" (docs/SEO/daily-system-demand/report.fr.md).
 */
const { LEVELS } = require('../gate.fr.js');
const GRADE = ['grande section', 'CP', 'CE1', 'CE2'];
const list = (xs) => (xs.length <= 2 ? xs.join(' et ') : `${xs.slice(0, -1).join(', ')} et ${xs[xs.length - 1]}`);
const grades = ([a, b] = [1, 1]) => (a === b ? GRADE[a] : `${GRADE[a]} et ${GRADE[b]}`);
const forGrades = ([a, b] = [1, 1]) => (a === b ? `le ${GRADE[a]}` : `le ${GRADE[a]} et le ${GRADE[b]}`);
/** an étape whose scope name is written for the page of the book, as a heading says it (key = the name in scope.fr.js) */
const SKILL = {
  'è ê, e = è': 'è, ê et e (mer)',
  'z, s = z, y = i': 'z, s (rose) et y',
  'c = s, ç, g = j': 'c (cinéma), ç et g (girafe)',
  'er ez et gn': 'er, ez, gn, et (bonnet)',
  'ill ail eil, -ent': 'ill, ail, eil et -ent muet',
  'y x w tion': 'y (voyage), x, w et tion',
};
const skill = (st) => SKILL[st.name] || list(st.name.split(/,\s*/).flatMap((p) => (p.split(/\s+/).every((x) => [...x].length <= 4) ? p.split(/\s+/) : [p])));
/** the key word of a spelling the scope teaches with two sounds, by "spelling:sound" */
const EXAMPLE = { 'e:e': 'le', 'e:_': 'rame', 'e:è': 'mer', 's:z': 'rose', 'x:z': 'deuxième', 'x:s': 'six', 'x:ks': 'taxi', 'x:gz': 'exemple', 'c:s': 'cinéma', 'g:j': 'girafe', 'm:_': 'automne', 'ch:k': 'chorale', 'ill:y': 'feuille', 'ill:iy': 'fille', 'en:in': 'chien', 'y:y': 'voyage', 's:_': 'souris', 'x:_': 'deux', 't:_': 'petit', 'd:_': 'grand', 'p:_': 'loup', 'z:_': 'riz', 'c:_': 'blanc', 'g:_': 'long', 'b:_': 'plomb', 'l:_': 'outil', 'h:_': 'hibou', 'w:ou': 'week-end', 'w:v': 'wagon' };
/**
 * What each picture SHOWS, for "Mots des images" and the search descriptions (native reviewer, 2026-12-23): the words of a page of a book
 * are the words of its text ("pleut", "feuilles", "samedi"), not always the name of its picture. A picture that is named here takes
 * that name, null = the picture has no name of its own (a face that shows a feeling); every other picture takes its word without the
 * article. A word stands once.
 */
const PICTURE = {
  'sachunterricht/stjernehimmel': 'ciel étoilé', 'colors/green': null, 'colors 2/green': null, 'around the house/stairs': 'escalier',
  'activities/basketball': 'ballon', 'activities/soccer': 'ballon', 'activities/running': 'coureur', 'activities/swimming': 'nageur',
  'activities/singing': 'chanteuse', 'activities/jumping': 'fille', 'activities/reading': 'livre', 'activities/pottery': 'potier',
  'activities/sewing': 'couturière', 'activities/photography': 'appareil photo', 'activities/writing': 'cahier', 'miscellaneous/autumn': 'arbre',
  'emotions/sad': null, 'emotions/angry': null, 'emotions/happy': null, 'emotions/sceptical': null, 'emotions/surprised': null,
  'emotions/merry': null, 'emotions/disgusted': null, 'emotions/shy': null, 'tools/spanner': 'clé', 'colors/pink': null, 'colors/palette': 'palette',
  'toys/chess': 'pièce d’échecs', 'weather/rainy': 'pluie', 'weather/cloudy': 'nuage', 'classroom/paper': 'papier', 'accessories/crown': 'couronne',
  'classroom/clock': 'horloge', 'miscellaneous/leaf': 'feuille', 'beach/bucket': 'seau', 'vehicles/bicycle': 'vélo',
  'sachunterricht/recht-spiel': 'enfants', 'sachunterricht/recht-schutz': null, 'sachunterricht/recht-gesundheit': 'docteur',
  'sachunterricht/recht-bildung': 'classe', 'sachunterricht/gewitter-drinnen': 'fenêtre', 'beach/wave': 'vague', 'classroom/calender': 'calendrier',
  'around the house/iron': 'fer à repasser', 'sachunterricht/hoefijzer': 'fer à cheval', 'music/note': 'note de musique',
  'occupations/doctor': 'docteur', 'around the house/watering_can': 'arrosoir', 'furniture/lamp': 'lampe', 'sachunterricht/guignol': 'marionnette',
  'sachunterricht/gateaux-aid': 'gâteaux', 'sachunterricht/chouette-tete-ronde': 'chouette', 'sachunterricht/peniche-habitee': 'péniche',
  'sachunterricht/tour-eiffel': 'tour Eiffel', 'sachunterricht/casque-velo': 'casque', 'sachunterricht/train-couchettes': 'train',
  'pets/dog': 'chien', 'bakery/basket': 'panier', 'sachunterricht/ballon-col-de-cygne': 'ballon en verre',
  'sachunterricht/stadtmauer': 'porte de la ville', 'sachunterricht/rue-moyen-age': 'maisons', 'sachunterricht/grues-en-v': 'oiseaux',
  'sachunterricht/cabosse-cacao': 'cabosse de cacao', 'sachunterricht/paludier-long-las': 'paludier', 'sachunterricht/bateau-couche': 'bateau',
  'sachunterricht/menhir': 'menhir', 'sachunterricht/caracteres-coree': 'cubes', 'sachunterricht/camera-manivelle': 'caméra',
  'sachunterricht/buste-marianne': 'statue', 'sachunterricht/volcan-lave': 'volcan', 'sachunterricht/fro-i-jord': 'graine',
  'sachunterricht/bjorn-sover': 'ours', 'winter/snowflake': 'flocon', 'weather/snowflake': 'flocon',
  'Things That Fly/hot_air_balloon': 'montgolfière', 'around the house/bathtub': 'baignoire', 'sachunterricht/baverhydda': 'hutte',
  'sachunterricht/mont-saint-michel': 'Mont-Saint-Michel', 'sachunterricht/lovhog': 'tas de feuilles',
  'sachunterricht/videkissar': 'chatons de saule', 'sachunterricht/langhaus': 'maison', 'sachunterricht/slange-i-vann': 'chambre à air',
  'sachunterricht/honungsbi': 'abeille', 'sachunterricht/buttsnutefrosk': 'grenouille', 'sachunterricht/blamussla': 'moule',
  'sachunterricht/smasten': 'cailloux', 'sachunterricht/burg': 'château', 'tree/palm': 'palmier', 'around the house/light_switch': 'interrupteur',
  'sachunterricht/pannkaka-hoppar': 'crêpe', 'sachunterricht/niche': 'niche', 'sachunterricht/los-tand': 'dents', 'breakfast/milk': 'lait',
  'pets/mouse': 'souris', 'ocean life/fish': 'poisson', 'classroom/student': 'élève', 'space/earth': 'Terre', 'ocean life/goldfish': 'poisson rouge',
  'pets/goldfish': 'poisson rouge', 'furniture/bookcase': 'livres', 'music/cymbals': 'cymbales', 'summer/ice_cream': 'glace',
  'desserts and sweets/ice_cream': 'glace', 'sachunterricht/framtand': 'dent', 'tree/apple': 'pommier', 'tree/cherry': 'cerisier',
  'At the Supermarket/egg': 'œuf', 'At the Supermarket/cake': 'gâteau', 'farm animals/sheep': 'mouton', 'fruits/cherry': 'cerise',
  'At the Supermarket/apple': 'pomme', 'body parts/tooth': 'dent', 'body parts/eye': 'œil', 'body parts/foot': 'pied',
  'At the Supermarket/candy': 'bonbon', 'miscellaneous/fountain': 'fontaine', 'bakery/croissant': 'croissant', 'accessories/sock': 'chaussette',
  'toys/girl': 'fille', 'classroom/book': 'livre', 'accessories/medal': 'médaille', 'bakery/cookie': 'biscuit', 'animals/turtle': 'tortue',
};
const pictureWords = (b) => {
  const words = [];
  for (const p of b.pics || []) {
    const key = p.theme + '/' + p.noun;
    for (const w of key in PICTURE ? [PICTURE[key]] : p.words || []) {
      const name = w && w.replace(/^(?:l|d)[’'](?=\p{L})/iu, '');
      if (name && !words.includes(name)) words.push(name);
    }
  }
  return words;
};
/** what a niveau asks of the child (LEVELS of gate.fr.js) */
const ABOUT = {
  A: 'une phrase courte par page, une structure qui se répète et une image claire',
  B: 'des phrases courtes et une structure qui change, souvent à la dernière page',
  C: 'de petites histoires et de petits documentaires, une ou deux phrases par page',
  D: 'des histoires et des documentaires, deux phrases par page et moins d\'appui sur l\'image',
  E: 'des histoires et des documentaires, jusqu\'à trois phrases et quinze mots par page',
  F: 'des histoires et des documentaires plus longs, jusqu\'à trois phrases par page',
  G: 'des livres de sept pages, avec des dialogues et jusqu\'à trois phrases par page',
  H: 'des livres de sept pages, avec des histoires plus longues et des documentaires',
  I: 'des livres de sept pages, aux textes plus longs et au vocabulaire plus riche',
};
module.exports = {
  pictureWords,
  // no-break spaces and the typographic apostrophe in everything a hub shows
  finish: (s) => require('../../daily/fr-spaces.js').frSpaces('fr', s),
  setSlug: (n) => `etape-${n}`,
  levelSlug: (l) => `niveau-${l.toLowerCase()}`,
  skillOf: (st) => ({ skill: skill(st), sounds: skill(st) }),
  checkSkill: false,
  soundExample: (spelling, sound) => EXAMPLE[spelling + ':' + sound],
  setTitle: (n, sk) => [`Petits livres déchiffrables CP à imprimer, étape ${n} : ${sk.skill}`, `Petits livres déchiffrables CP, étape ${n} : ${sk.skill}`, `Petits livres CP, étape ${n} : ${sk.skill}`].find((t) => t.length <= 60) || `Petits livres, étape ${n} : ${sk.skill}`,
  setDescription: (st, sk) => {
    const head = `Petits livres déchiffrables à imprimer pour ${forGrades(st.grades)}, étape ${st.n} : ${sk.skill}.`;
    const hearts = st.heart.length ? [`${st.heart.length === 1 ? 'Mot-outil' : 'Mots-outils'} : ${st.heart.join(', ')}.`, ''] : [''];
    const tails = ['Une feuille à plier par livre et une fiche pour parler du texte.', 'Une feuille à plier par livre, avec des questions.'];
    return hearts.flatMap((h) => tails.map((t) => [head, h, t].filter(Boolean).join(' '))).find((x) => x.length <= 160) || `${head} ${tails[1]}`;
  },
  noteLine: /^Étape \d+ : .*?\.(?=\s|$)/,
  levelTitle: (level) => `Petits livres illustrés ${grades(LEVELS[level].grades)} à imprimer, niveau ${level}`,
  levelDescription: (level) => `Petits livres illustrés à imprimer, niveau ${level} : ${ABOUT[level]}. Lecture pour ${forGrades(LEVELS[level].grades)}.`,
  notLetter: /[^a-zàâäçéèêëîïôöùûüÿœæ'’ -]+/g,
  index: {
    metaTitle: 'Petits livres à imprimer pour lire, du CP au CE2',
    metaDescription: 'Petits livres de lecture à imprimer et à plier, du CP au CE2 : des livres déchiffrables, étape par étape, et des livres illustrés, du niveau A au niveau I.',
  },
};

'use strict';
/**
 * The French word list of the readers, « Petits livres » (Daily Teaching System): the words a texte déchiffrable may use.
 * Each word is parsed BY RULE from the scope (gate.fr.js) and recorded with its stage in lexicon.fr.json; a reviewer
 * reads that file once. The list says which words are good words for CP; it never says at which stage a word is read: the
 * parse does. Every form a book prints is listed as it stands (petit, petite, petits). The words are grouped by the
 * stage at which they become readable (scope.fr.js).
 *
 * PARSES: words the rules would read wrongly, with their right reading: a final consonant that IS heard (bus, sept, stop,
 * Inès), a final -er that says "ère" (hiver, fier), the l of ville. Their plural in -s is read from them (outils, villes).
 * REFUSED: words no rule and no correspondence of the scope reads (femme, second, faon); with the reason. A word refused for want
 * of a parse may come back with one in PARSES, at the stage of its rarest correspondence.
 * ENT: the plural verb forms whose -ent is silent (jouent). ENT_SAID: the words whose -ent is said as in vent. A word in -ent
 * that stands in neither is refused, so no book ever prints "jouent" as jou-an.
 * RARE / CARE: words a book prints only when it allows them (a double meaning in the yard, a final s that many say, an odd
 * spelling). NAMES: the children (one character each across the series) and animals of the books.
 *
 * THIS FILE IS CLOSED since the first 60 books (2026-12-21): what their pages print (warm-up, grey letters, capitals) is read from
 * it alone (OWN, gate.fr.js LIVE). A later batch writes its words, names, verbs in -ent and parses into parts/words.fr.<batch>.js.
 */
const WORDS = [
  // étape 1: a i o u é l r
  'la', 'il', 'a', 'à', 'là', 'lu', 'ri', 'rail', 'lilas',
  // étape 2: s m f e
  'le', 'me', 'se', 'sa', 'ma', 'si', 'su', 'mi', 'ami', 'amie', 'mamie', 'mare', 'rame', 'ramé', 'ramasse', 'ramassé', 'rue', 'mur', 'lame', 'lime', 'sol', 'sale', 'salé', 'salée',
  'sali', 'salue', 'sofa', 'mule', 'lama', 'rire', 'lire', 'lira', 'sur', 'sûr', 'fée', 'fumée', 'fil', 'file', 'filé', 'film', 'filme', 'allée', 'allume', 'mime', 'mimer', 'mal', 'mal', 'malle', 'salle', 'masse', 'lasse',
  'remue', 'allumé', 'allumée', 'semé', 'sème', 'assure', 'ma', 'morose', 'fa', 'ré', 'sirop', 'rassure', 'affamé', 'mimosa',
  // étape 3: ch ou v j
  'je', 'ou', 'où', 'va', 'vu', 'vue', 'vole', 'volé', 'vélo', 'vive', 'vie', 'vif', 'lave', 'lavé', 'avale', 'chou', 'roule', 'roulé', 'roue', 'rouleau', 'mouche', 'moule', 'mousse', 'fou', 'four', 'sourire', 'sourit', 'souri',
  'joue', 'joué', 'jour', 'joli', 'jolie', 'ruche', 'riche', 'roche', 'cheval', 'vache', 'chère', 'ouf', 'louche', 'mou', 'molle', 'ouvre', 'revoir', 'amour', 'java', 'affiche', 'avoue', 'soulève',
  // étape 4: n p t
  'te', 'tu', 'ta', 'ne', 'ni', 'une', 'papa', 'papi', 'papou', 'pomme', 'poule', 'petite', 'tomate', 'patate', 'tape', 'tapé', 'tulipe', 'moto', 'route', 'toute', 'pour', 'par', 'lune', 'note', 'piano', 'tasse', 'tache', 'pile', 'pirate', 'poupée',
  'soupe', 'nappe', 'panne', 'minute', 'année', 'journée', 'tire', 'tiré', 'râpe', 'patte', 'nu', 'animal', 'ananas', 'numéro', 'minou', 'tissu', 'natte', 'pull', 'arrive', 'arrivé', 'passe', 'pou', 'tuyau', 'vite', 'tournée', 'limonade', 'moutarde',
  // étape 5: d b, lettres muettes, two consonants side by side
  'de', 'du', 'chat', 'chats', 'rat', 'rats', 'petit', 'petits', 'petites', 'tapis', 'lit', 'lits', 'nuit', 'nuits', 'pluie', 'parapluie', 'bras', 'trou', 'trous', 'livre', 'livres', 'pot', 'pots', 'mot', 'mots', 'sous', 'vous', 'nous', 'tout', 'tous',
  'partout', 'loup', 'trop', 'drap', 'repas', 'radis', 'souris', 'tortue', 'porte', 'portes', 'sort', 'dort', 'sport', 'nord', 'bord', 'tard', 'art', 'départ', 'part', 'parts', 'partir', 'table', 'bol', 'bébé', 'bus', 'robe', 'robot', 'bulle', 'botte', 'bottes', 'dodo', 'dame', 'domino',
  'mardi', 'samedi', 'midi', 'malade', 'salade', 'salades', 'balade', 'vide', 'sable', 'abri', 'boue', 'bout', 'bouche', 'debout', 'bruit', 'minuit', 'fort', 'marche', 'arbre', 'arbres', 'plume', 'plate', 'plat', 'plats', 'vrai', 'plus', 'puis', 'suis', 'pas', 'dit', 'rit', 'lis', 'lit', 'plouf',
  'stoppe', 'stop', 'bravo', 'trouve', 'trouvé', 'nomme', 'jus', 'début', 'gros', 'bouton', 'propre', 'pousse', 'ours', 'dur', 'bis', 'ils', 'tulipes', 'tomates', 'lui', 'oui', 'bobo', 'doudou', 'doudous', 'tourne', 'voudra', 'patatras', 'perdu', 'moufle', 'moufles', 'pattes', 'dors', 'tombé', 'apporte', 'tarte', 'tartine', 'tartines',
  'arrose', 'riz', 'lourd', 'lourde', 'toutes', 'joues', 'déjà', 'dos', 'passé', 'pierre', 'brosse', 'journal', 'larme', 'ravi', 'plof', 'ridé', 'fripée', 'fripées', 'draps',
  // étape 6: on an
  'on', 'non', 'mon', 'ton', 'son', 'sont', 'ont', 'vont', 'font', 'dont', 'ballon', 'ballons', 'bonbon', 'bonjour', 'maman', 'dans', 'grand', 'grande', 'grands', 'danse', 'danser', 'chante', 'chanson', 'mouton', 'moutons', 'montre', 'monte', 'monté', 'tombe', 'pont', 'savon', 'jambon', 'melon',
  'marron', 'avion', 'lion', 'pantalon', 'sans', 'avant', 'devant', 'tante', 'plante', 'plantes', 'branche', 'branches', 'dimanche', 'jambe', 'jambes', 'chambre', 'lampe', 'tambour', 'rond', 'ronde', 'pardon', 'répond', 'ombre', 'nombre', 'boutons', 'bon', 'bonne', 'papillon', 'chaton', 'nom', 'fond', 'long', 'blonde', 'an', 'ans', 'volant',
  // étape 7: c k qu g
  'que', 'qui', 'école', 'car', 'cartable', 'canard', 'canards', 'coq', 'crabe', 'sac', 'lac', 'carotte', 'cube', 'cour', 'coucou', 'copine', 'copines', 'café', 'camion', 'cochon', 'cochons', 'koala', 'kilo', 'quatre', 'quand', 'gare', 'légume', 'gomme', 'guitare', 'kangourou', 'moustique',
  'brique', 'bague', 'vague', 'vagues', 'regarde', 'tigre', 'cabane', 'barque', 'phoque', 'corde', 'loupe', 'clé', 'écoute', 'crie', 'crié', 'découpe', 'clou', 'cache', 'caché', 'couche', 'couché', 'camarade', 'cou', 'cri', 'colle', 'décolle', 'canapé', 'couloir', 'cocorico', 'croque', 'croqué', 'culotte',
  'blanc', 'blanche', 'comme', 'court', 'contre', 'quoi', 'coup', 'coupe', 'coupé', 'coule', 'rampe', 'tombée', 'parc', 'glisse', 'glissade', 'kiwi', 'pique', 'mouchoir', 'goutte', 'gouttes', 'coquelicot', 'encore', 'cloche', 'tranquille',
  // étape 8: è ê, e = è
  'elle', 'elles', 'avec', 'mer', 'père', 'mère', 'frère', 'élève', 'fête', 'forêt', 'tête', 'rêve', 'fenêtre', 'chèvre', 'crème', 'très', 'près', 'après', 'merle', 'belle', 'verre', 'terre', 'perdue', 'vert', 'verte', 'vertes', 'ouvert', 'ouverte', 'sel', 'chef', 'reste', 'veste', 'sieste', 'escargot',
  'lettre', 'lettres', 'omelette', 'trompette', 'trompettes', 'assiette', 'assiettes', 'chouette', 'âne', 'île', 'goûte', 'goûté', 'même', 'pêche', 'crêpe', 'crêpes', 'prépare', 'sec', 'sèche', 'arrête', 'soulève', 'chère', 'grenouille', 'bête', 'quel', 'quelle', 'recette', 'lunettes', 'casquette',
  'cherche', 'fermé', 'fermée', 'ferme', 'planète', 'pelle', 'serre', 'tempête', 'derrière', 'rivière', 'première', 'dernière', 'fière', 'lèvres', 'hôtel', 'râteau', 'fidèle', 'colère', 'être', 'tiède', 'bec', 'réparer', 'répare', 'pêcher', 'arrêté', 'appelle',
  // étape 9: oi eu œu
  'moi', 'toi', 'roi', 'noir', 'noire', 'trois', 'froid', 'froide', 'toit', 'poire', 'étoile', 'étoiles', 'voiture', 'poisson', 'poissons', 'oie', 'boire', 'boit', 'bois', 'voir', 'vois', 'voit', 'voilà', 'pourquoi', 'armoire', 'soir', 'fois', 'boîte', 'soif', 'feu', 'jeu', 'jeux', 'bleu', 'bleue', 'bleus', 'deux', 'peur', 'sœur',
  'cœur', 'œuf', 'beurre', 'fleur', 'fleurs', 'neuf', 'peu', 'pleut', 'couleur', 'docteur', 'seul', 'seule', 'pleure', 'meuble', 'jeudi', 'facteur', 'tracteur', 'veut', 'peut', 'écharpe', 'donne', 'crois', 'droite', 'poil', 'soupière', 'leur', 'chaleur', 'mieux', 'dois', 'adieu', 'poids',
  // étape 10: z, s = z, y = i
  'rose', 'roses', 'valise', 'chemise', 'musée', 'musique', 'cuisine', 'cuisines', 'trésor', 'visite', 'usine', 'vase', 'cousine', 'douze', 'onze', 'quatorze', 'zéro', 'zèbre', 'bizarre', 'lézard', 'gazelle', 'gazon', 'pyjama', 'stylo', 'fusée', 'rusé', 'pose', 'posé', 'repose', 'framboise', 'framboises', 'ardoise', 'surprise',
  'télévision', 'zut', 'poser', 'base', 'zone', 'chose', 'visage', 'lys', 'désert', 'mazette', 'zoo', 'zigzag', 'douzaine', 'dessert',
  // étape 11: in im ain ein un
  'un', 'lapin', 'lapins', 'matin', 'jardin', 'sapin', 'lundi', 'brun', 'parfum', 'chemin', 'copain', 'copains', 'pain', 'main', 'mains', 'bain', 'demain', 'train', 'grain', 'grains', 'plein', 'pleine', 'cousin', 'poussin', 'moulin', 'dessin', 'dessine', 'timbre', 'simple', 'requin', 'marin', 'malin', 'chacun', 'invite', 'faim', 'grimpe',
  'fin', 'peint', 'peinture', 'fini', 'vin', 'peintre', 'impossible', 'ridée', 'ridées', 'serviette', 'coussin', 'vingt', 'patin', 'festin', 'romarin', 'timide',
  // étape 12: au eau en em
  'au', 'aussi', 'autre', 'autour', 'auto', 'eau', 'bateau', 'chapeau', 'gâteau', 'gâteaux', 'beau', 'manteau', 'couteau', 'jaune', 'gauche', 'chaud', 'chaude', 'saute', 'vent', 'dent', 'dents', 'enfant', 'enfants', 'serpent', 'content', 'contente', 'vendredi', 'temps', 'novembre', 'joie', 'flotte', 'tente',
  'lent', 'parents', 'ensemble', 'trente', 'en', 'attend', 'prend', 'pense', 'cadeau', 'cadeaux', 'château', 'menton', 'dedans', 'souffle', 'dent', 'ramène', 'pousse', 'viendra', 'mordu', 'queue', 'depuis', 'entre', 'entrée', 'printemps', 'moment', 'taureau', 'veau', 'agneau', 'peau', 'pinceau', 'animaux', 'journaux', 'tableau', 'dauphin', 'fauteuil', 'entend',
  // étape 13: ai ei h
  'mai', 'lait', 'maison', 'chaise', 'balai', 'ai', 'vrai', 'vraie', 'fait', 'jamais', 'semaine', 'semaines', 'fontaine', 'aime', 'reine', 'treize', 'seize', 'baleine', 'haricot', 'haricots', 'heure', 'heures', 'hiver', 'histoire', 'herbe', 'hibou', 'hérisson', 'homme', 'huit', 'aile', 'ailes', 'maître', 'maîtresse', 'laine', 'raisin', 'saison', 'laisse',
  'idée', 'tas', 'chaussure', 'chaussures', 'chut', 'jusqu’', 'hop', 'hamster', 'mercredi', 'haut', 'haute', 'verra', 'mais', 'aide', 'aidé', 'plaît', 'aimé', 'chaîne', 'faire', 'haie',
  // étape 14: c, ç, g, ge
  'ce', 'cerise', 'cerises', 'cinéma', 'cinq', 'citron', 'merci', 'ici', 'voici', 'glace', 'glaces', 'place', 'trace', 'traces', 'puce', 'pouce', 'garçon', 'garçons', 'leçon', 'façade', 'balançoire', 'girafe', 'magicien', 'rouge', 'rouges', 'nuage', 'nuages', 'orage', 'plage', 'page', 'image', 'images', 'singe', 'neige', 'neiger', 'ange', 'mange', 'nage',
  'pigeon', 'bougie', 'bougies', 'fromage', 'village', 'sage', 'large', 'géant', 'chance', 'boule', 'grosse', 'approche', 'ça', 'soufflé', 'encore', 'cette', 'cet', 'glaçon', 'lance', 'avance', 'gentille', 'gentil', 'genou', 'six', 'dix', 'citrouille', 'ciel', 'légère', 'limace', 'plonge', 'cirque', 'bouge', 'visage',
];
const NAMES = ['Lola', 'Léa', 'Lila', 'Ali', 'Sami', 'Mila', 'Rémi', 'Élio', 'Lili', 'Mimi', 'Émile', 'Malo', 'Lou', 'Julie', 'Moussa', 'Nina', 'Noé', 'Nour', 'Timéo', 'Minou', 'Clara', 'Marco', 'Kadi', 'Filou', 'Adèle', 'Éloi', 'Zoé', 'Louise', 'Rose', 'Robin', 'Martin', 'Gabin', 'Malin',
  'Paul', 'Clémentine', 'Lina', 'Hugo', 'Lucie', 'Alice', 'Célia',
  // for the later batches: the class of the series is a class of today (each at least three stories, in an ordinary part)
  'Samir', 'Safia', 'Assia', 'Amine', 'Amina', 'Fatou', 'Salma', 'Bilal', 'Ilan', 'Malik', 'Karim', 'Inès', 'Mehdi'];
const PARSES = {
  // a final consonant that is heard
  rail: 'r:r a:a il:y', film: 'f:f i:i l:l m:m', bus: 'b:b u:u s:s', ours: 'ou:ou r:r s:s', stop: 's:s t:t o:o p:p', bis: 'b:b i:i s:s', zut: 'z:z u:u t:t', lys: 'l:l y:i s:s', chut: 'ch:ch u:u t:t',
  huit: 'h:_ u:u i:i t:t', hop: 'h:_ o:o p:p', hamster: 'h:_ a:a m:m s:s t:t e:è r:r', six: 's:s i:i x:s', dix: 'd:d i:i x:s',
  // -er read "ère", ille read "il", a silent l
  hiver: 'h:_ i:i v:v e:è r:r', village: 'v:v i:i ll:l a:a g:j e:_', tranquille: 't:t r:r an:an qu:k i:i ll:l e:_', gentil: 'g:j en:an t:t i:i l:_', gentille: 'g:j en:an t:t ill:iy e:_', cet: 'c:s e:è t:t',
  // zoo is read zo or zo-o; kiwi has the w of the last stage
  zoo: 'z:z o:o o:o',
  // THE REVIEW OF 2026-12-21 and the search after it: common words the rules read wrongly without a word. Read by one reviewer.
  mars: 'm:m a:a r:r s:s', sud: 's:s u:u d:d', gaz: 'g:g a:a z:z', vis: 'v:v i:i s:s', iris: 'i:i r:r i:i s:s',
  tennis: 't:t e:è nn:n i:i s:s', autobus: 'au:o t:t o:o b:b u:u s:s', cactus: 'c:k a:a c:k t:t u:u s:s', hélas: 'h:_ é:é l:l a:a s:s', fils: 'f:f i:i l:_ s:s',
  fusil: 'f:f u:u s:z i:i l:_', outil: 'ou:ou t:t i:i l:_', sourcil: 's:s ou:ou r:r c:s i:i l:_', cap: 'c:k a:a p:p', slip: 's:s l:l i:i p:p',
  net: 'n:n e:è t:t', hier: 'h:_ i:i e:è r:r', fier: 'f:f i:i e:è r:r', super: 's:s u:u p:p e:è r:r', enfer: 'en:an f:f e:è r:r',
  amer: 'a:a m:m e:è r:r', donc: 'd:d on:on c:k', tabac: 't:t a:a b:b a:a c:_', porc: 'p:p o:o r:r c:_', estomac: 'e:è s:s t:t o:o m:m a:a c:_',
  parasol: 'p:p a:a r:r a:a s:s o:o l:l', tournesol: 't:t ou:ou r:r n:n e:e s:s o:o l:l', deuxième: 'd:d eu:eu x:z i:i è:è m:m e:_', sixième: 's:s i:i x:z i:i è:è m:m e:_', dixième: 'd:d i:i x:z i:i è:è m:m e:_',
  soixante: 's:s oi:oi x:s an:an t:t e:_', sept: 's:s e:è p:_ t:t', compte: 'c:k om:on p:_ t:t e:_', compter: 'c:k om:on p:_ t:t er:é', ville: 'v:v i:i ll:l e:_',
  mille: 'm:m i:i ll:l e:_', coquille: 'c:k o:o qu:k ill:iy e:_', client: 'c:k l:l i:i en:an t:_', moyen: 'm:m oy:oiy en:in', automne: 'au:o t:t o:o m:_ n:n e:_',
  inès: 'i:i n:n è:è s:s', karim: 'k:k a:a r:r i:i m:m', david: 'd:d a:a v:v i:i d:d',
  // a final consonant that is heard
  bip: 'b:b i:i p:p', clip: 'c:k l:l i:i p:p', clap: 'c:k l:l a:a p:p', top: 't:t o:o p:p', ouest: 'ou:ou e:è s:s t:t',
  granit: 'g:g r:r a:a n:n i:i t:t', brut: 'b:b r:r u:u t:t', mat: 'm:m a:a t:t', scout: 's:s c:k ou:ou t:t', basket: 'b:b a:a s:s k:k e:è t:t',
  yaourt: 'y:y a:a ou:ou r:r t:t',
  // a final -ct that is heard, or not
  correct: 'c:k o:o rr:r e:è c:k t:t', direct: 'd:d i:i r:r e:è c:k t:t', contact: 'c:k on:on t:t a:a c:k t:t', exact: 'e:è x:gz a:a c:k t:t', insecte: 'in:in s:s e:è c:k t:t e:_',
  respect: 'r:r e:è s:s p:p e:è c:_ t:_',
  // a final -s that is heard
  maïs: 'm:m a:a ï:i s:s', os: 'o:o s:s', sens: 's:s en:an s:s', atlas: 'a:a t:t l:l a:a s:s', jadis: 'j:j a:a d:d i:i s:s',
  tournevis: 't:t ou:ou r:r n:n e:e v:v i:i s:s', oasis: 'o:o a:a s:z i:i s:s', cassis: 'c:k a:a ss:s i:i s:s', couscous: 'c:k ou:ou s:s c:k ou:ou s:s', rhinocéros: 'r:r h:_ i:i n:n o:o c:s é:é r:r o:o s:s',
  albatros: 'a:a l:l b:b a:a t:t r:r o:o s:s', cosmos: 'c:k o:o s:s m:m o:o s:s', hibiscus: 'h:_ i:i b:b i:i s:s c:k u:u s:s', crocus: 'c:k r:r o:o c:k u:u s:s', lotus: 'l:l o:o t:t u:u s:s',
  virus: 'v:v i:i r:r u:u s:s', bonus: 'b:b o:o n:n u:u s:s', terminus: 't:t e:è r:r m:m i:i n:n u:u s:s', minibus: 'm:m i:i n:n i:i b:b u:u s:s', campus: 'c:k am:an p:p u:u s:s',
  vénus: 'v:v é:é n:n u:u s:s', uranus: 'u:u r:r a:a n:n u:u s:s', hippopotamus: 'h:_ i:i pp:p o:o p:p o:o t:t a:a m:m u:u s:s', diplodocus: 'd:d i:i p:p l:l o:o d:d o:o c:k u:u s:s', tricératops: 't:t r:r i:i c:s é:é r:r a:a t:t o:o p:p s:s',
  omnibus: 'o:o m:m n:n i:i b:b u:u s:s', albinos: 'a:a l:l b:b i:i n:n o:o s:s', rébus: 'r:r é:é b:b u:u s:s', myosotis: 'm:m y:i o:o s:z o:o t:t i:i s:s',
  // x, w, z
  index: 'in:in d:d e:è x:ks', lynx: 'l:l yn:in x:ks', silex: 's:s i:i l:l e:è x:ks', hexagone: 'h:_ e:è x:gz a:a g:g o:o n:n e:_', wagon: 'w:v a:a g:g on:on',
  quiz: 'qu:k i:i z:z', phénix: 'ph:f é:é n:n i:i x:ks',
  // a letter in the word or at its end that is not heard
  croc: 'c:k r:r o:o c:_', caoutchouc: 'c:k a:a ou:ou t:t ch:ch ou:ou c:_', doigt: 'd:d oi:oi g:_ t:_', longtemps: 'l:l on:on g:_ t:t em:an p:_ s:_', gentils: 'g:j en:an t:t i:i l:_ s:_',
  persil: 'p:p e:è r:r s:s i:i l:_', septième: 's:s e:è p:_ t:t i:i è:è m:m e:_', baptême: 'b:b a:a p:_ t:t ê:è m:m e:_', comptine: 'c:k om:on p:_ t:t i:i n:n e:_', compteur: 'c:k om:on p:_ t:t eu:eu r:r',
  sculpture: 's:s c:k u:u l:l p:_ t:t u:u r:r e:_', sculpteur: 's:s c:k u:u l:l p:_ t:t eu:eu r:r',
  // ll read l; -uill-
  million: 'm:m i:i ll:l i:i on:on', millier: 'm:m i:i ll:l i:i er:é', villa: 'v:v i:i ll:l a:a', tranquillement: 't:t r:r an:an qu:k i:i ll:l e:e m:m en:an t:_', cuillère: 'c:k u:u ill:iy è:è r:r e:_',
  juillet: 'j:j u:u ill:iy et:è',
  // -er read "ère"; e before ss that stays the e of le
  cancer: 'c:k an:an c:s e:è r:r', éther: 'é:é th:t e:è r:r', poster: 'p:p o:o s:s t:t e:è r:r', dessus: 'd:d e:e ss:s u:u s:_', dessous: 'd:d e:e ss:s ou:ou s:_',
  ressemble: 'r:r e:e ss:s em:an b:b l:l e:_', ressembler: 'r:r e:e ss:s em:an b:b l:l er:é', ressort: 'r:r e:e ss:s o:o r:r t:_', revolver: 'r:r e:e v:v o:o l:l v:v e:è r:r', roller: 'r:r o:o ll:l e:è r:r',
  jupiter: 'j:j u:u p:p i:i t:t e:è r:r',
  // em, en before m, n; ay
  emmène: 'em:an m:m è:è n:n e:_', emmener: 'em:an m:m e:e n:n er:é', ennui: 'en:an n:n u:u i:i', ennuie: 'en:an n:n u:u i:i e:_', pays: 'p:p ay:èy s:_',
  paysage: 'p:p ay:èy s:z a:a g:j e:_', paysan: 'p:p ay:èy s:z an:an', cobaye: 'c:k o:o b:b a:a y:y e:_', papaye: 'p:p a:a p:p a:a y:y e:_', kayak: 'k:k a:a y:y a:a k:k',
  mayonnaise: 'm:m a:a y:y o:o nn:n ai:è s:z e:_',
  // sc before e, i (étape 18)
  scie: 'sc:s i:i e:_', piscine: 'p:p i:i sc:s i:i n:n e:_', descend: 'd:d e:è sc:s en:an d:_', descendre: 'd:d e:è sc:s en:an d:d r:r e:_',
  // first names
  lucas: 'l:l u:u c:k a:a s:s', mathis: 'm:m a:a th:t i:i s:s', yanis: 'y:y a:a n:n i:i s:s', élias: 'é:é l:l i:i a:a s:s', félix: 'f:f é:é l:l i:i x:ks',
  max: 'm:m a:a x:ks', alex: 'a:a l:l e:è x:ks', tom: 't:t o:o m:m', sam: 's:s a:a m:m', myriam: 'm:m y:i r:r i:i a:a m:m',
  saïd: 's:s a:a ï:i d:d', rachid: 'r:r a:a ch:ch i:i d:d', farid: 'f:f a:a r:r i:i d:d', ahmed: 'a:a h:_ m:m e:è d:d', mohamed: 'm:m o:o h:_ a:a m:m e:è d:d',
  gilles: 'g:j i:i ll:l e:_ s:_', lille: 'l:l i:i ll:l e:_', benjamin: 'b:b en:in j:j a:a m:m in:in', chloé: 'ch:k l:l o:o é:é',
};
/** words no correspondence of the scope reads, or whose sound a child would get wrong: refused, with the reason */
const REFUSED = {
  // mots-outils for good: never "decodable", never a grey letter
  'stays a mot-outil, read as a whole': ['et', 'est', 'les', 'des', 'mes', 'tes', 'ses', 'ces', 'pied', 'pieds', 'monsieur', 'messieurs', 'femme', 'femmes'],
  'its f is not heard (no correspondence says so)': ['œufs', 'bœufs', 'nerf', 'nerfs', 'cerf', 'cerfs', 'clef', 'clefs'],
  'gu says gu-i': ['aiguille', 'aiguilles', 'linguistique'],
  'ch says k': ['chorale', 'chorales', 'choriste', 'écho', 'échos', 'orchestre', 'orchidée', 'orchidées', 'chœur', 'chaos', 'archéologue', 'psychologue'],
  'en says in after a consonant': ['agenda', 'agendas', 'pentagone', 'mémento', 'européen', 'lycéen', 'citoyen'],
  'e or em says a': ['solennel', 'évidemment', 'récemment', 'prudemment', 'patiemment', 'hennir'],
  't says s': ['partiel', 'initial', 'initiale', 'martien', 'martiens', 'martienne', 'acrobatie', 'ambitieux', 'patience', 'patient', 'étions'],
  'ai says e': ['faisait', 'faisais', 'faisons', 'faisaient', 'faisan', 'faisans'],
  'its letters say something else': ['second', 'seconde', 'secondes', 'août', 'paon', 'faon', 'taon', 'poêle', 'poêles', 'moelle', 'oignon', 'oignons', 'eu', 'eut', 'gageure', 'orgueil', 'cercueil', 'zinc', 'aiguë', 'automnal', 'gars', 'jean', 'jeans', 'jeanne', 'enivrer', 'chinchilla', 'achille'],
  'qu says kou': ['aquarelle', 'aquatique', 'équateur', 'quatuor', 'square', 'squares'],
  'an English word': ['clown', 'clowns', 'steak', 'skate', 'cupcake', 'leader', 'laser', 'poker', 'scooter', 'gangster', 'stand', 'tramway', 'western'],
};
/** the verbs in -ent of the first books and of the plan (one by one: -ent is silent only in a verb) */
const ENT = ['jouent', 'dorment', 'chantent', 'mangent', 'sautent', 'aiment', 'marchent', 'dansent', 'regardent', 'écoutent', 'arrivent', 'rentrent', 'entrent', 'tombent', 'montent', 'courent', 'volent', 'nagent', 'roulent', 'poussent', 'cherchent', 'trouvent', 'donnent',
  'portent', 'plantent', 'parlent', 'crient', 'rient', 'disent', 'lisent', 'partent', 'sortent', 'ouvrent', 'attendent', 'prennent', 'vivent', 'boivent', 'voient', 'doivent', 'veulent', 'peuvent', 'viennent', 'tiennent', 'étaient', 'avaient', 'travaillent', 'brillent', 'ramassent', 'préparent', 'posent', 'restent', 'grimpent', 'glissent'];
/** the words whose -ent is said as in vent; those in -ement (doucement, vêtement) need no entry */
const ENT_SAID = ['vent', 'vents', 'dent', 'dents', 'lent', 'lents', 'cent', 'content', 'contents', 'parent', 'parents', 'serpent', 'serpents', 'moment', 'moments', 'souvent', 'comment', 'argent', 'agent', 'agents', 'absent', 'absents', 'présent', 'présents', 'président', 'différent', 'différents', 'excellent', 'innocent', 'client', 'clients', 'talent', 'torrent', 'urgent', 'transparent', 'couvent', 'sent', 'ment',
  'aliment', 'aliments', 'bâtiment', 'bâtiments', 'médicament', 'médicaments', 'monument', 'instrument', 'instruments', 'document', 'piment', 'ciment', 'vraiment', 'gentiment', 'joliment', 'poliment'];
const RARE = ['mimosa', 'papou', 'java', 'mazette', 'soupière', 'taureau', 'morose', 'lame', 'moule', 'masse', 'bis', 'dont', 'lys', 'romarin', 'festin', 'vin', 'patin', 'façade', 'coussin', 'tranquille', 'ananas'];
const CARE = [];
const OWN = { WORDS: [...new Set(WORDS)], NAMES, PARSES, ENT, ENT_SAID, RARE, CARE };
module.exports = Object.assign(require('./parts.js').withWords('fr', OWN), { OWN, REFUSED });   // + parts/words.fr.*.js

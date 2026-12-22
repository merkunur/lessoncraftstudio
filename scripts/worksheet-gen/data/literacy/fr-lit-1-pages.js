/**
 * fr-lit-1-pages.js — the words, sentences and texts of the French CP pages G1-053 … G1-064 (Batch fr-lit-1, 2026-12-21).
 * Written in French for these lessons. `n` is the sound lesson reached in the week of the page (fr-lit-1-scope.js): the
 * gate proves that every text a child reads alone (READ, by page) is made of correspondances taught by then.
 */
'use strict';

/* G1-053 dictation — unit → n, six syllables or words with the part that is given, words, sentences */
const DICTEE = {
  syllabes: { n: 7, name: 'syllabes et petits mots',
    a: [['l', 'i'], ['r', 'a'], ['f', 'ou'], ['ch', 'é'], ['m', 'o'], ['s', 'u'], ['v', 'é'], ['j', 'ou'], ['l', 'é'], ['r', 'i'], ['ch', 'ou'], ['s', 'a'], ['m', 'i'], ['f', 'é'], ['v', 'a'], ['r', 'ou'], ['l', 'u'], ['ch', 'a']],
    b: ['ami', 'mur', 'sol', 'fil', 'chou', 'roue', 'vélo', 'joli', 'mal', 'lavé', 'jour', 'four'],
    c: ['Rémi a un vélo.', 'La roue est sale.', 'Le fil est sur le mur.', 'Julie lave le sol.', 'La vache a mal.', 'Le cheval est joli.'] },
  mots: { n: 32, name: 'mots et phrase',
    a: [['ch', 'at'], ['pe', 'tit'], ['gran', 'd'], ['sou', 'ris'], ['gro', 's'], ['ver', 't'], ['ta', 'pis'], ['froi', 'd'], ['ron', 'd'], ['gan', 't'], ['len', 't'], ['blon', 'd'], ['lon', 'g'], ['ven', 't']],
    b: ['chat', 'petit', 'grand', 'souris', 'gros', 'vert', 'tapis', 'froid', 'rond', 'dent', 'lait', 'trois'],
    c: ['Le petit chat dort sur le tapis.', 'La souris a froid.', 'Mon grand frère boit du lait.', 'Le gros chien est dans le jardin.', 'Il y a trois œufs dans le nid.', 'Ma dent bouge depuis lundi.'] },
};

/* G1-054 copying — words, sentences with their groups; faults: a copy that is not right */
const COPIE = {
  mots: { n: 13, name: 'des mots, puis des phrases', levels: [
    { w: ['lune', 'vélo', 'maman', 'moto', 'robe', 'ballon', 'papa', 'tomate', 'lampe', 'chaton'], s: [] },
    { w: ['petit', 'souris', 'tapis', 'chat', 'loup', 'robot', 'pont', 'début'], s: ['Le chat dort.', 'La souris est là.', 'Papa est là.'] },
    { w: [], s: ['Le mouton dort dans le pré.', 'La souris est sous le lit.', 'Maman a un ballon rond.', 'Le petit chat joue sur le tapis.', 'Le robot tombe sur la table.', 'Simon adore les bonbons.'] }] },
  phrase: { n: 13, name: 'une phrase', levels: [
    { w: [], s: ['Le mouton | dort | dans le pré.', 'Mon chaton | joue | sur le lit.', 'La poule | est | sur le pont.', 'Papi | répare | le vélo.', 'Lola | a réparé | son vélo.', 'Mamie | porte | une robe.', 'Le mouton | a vu | le loup.'] },
    { w: [], s: ['Le lion dort sous un arbre.', 'Tante Lili a une jolie robe.', 'Dimanche, Papi arrive.', 'La lampe est sur la table.', 'Le panda adore les branches.', 'Maman répare la porte.'] },
    { w: [], s: ['Le mouton dort dans le pré.', 'Un petit chat arrive.', 'Bonjour, petit chat !', 'La tortue est sur le tapis.', 'Un robot arrive.', 'Il danse sur le tapis !', 'Maman ouvre la porte.', 'Le chaton est sur la table.', 'Vite, il file sur le lit !', 'Papi arrive.', 'Il a une bonne tarte.', 'Maman est ravie !', 'Lola a un chaton.', 'Il dort sur son lit.', 'Il ronronne !'] }] },
};

/* G1-055 punctuation — sentences readable at lesson 19 */
const PONCT = { n: 19,
  base: [
    ['Le chat dort sur le lit.', '.'], ['Il est malade ?', '?'], ['Tu joues avec moi ?', '?'], ['La tortue est sous le lit.', '.'], ['Le roi a trois fleurs.', '.'], ['Tu as une gomme ?', '?'], ['Papa prépare une crêpe.', '.'], ['As-tu vu mon stylo ?', '?'], ['La lune est ronde.', '.'], ['Tu as peur du noir ?', '?'], ['La porte est fermée.', '.'], ['Tu as soif ?', '?']],
  excl: [['Quelle belle robe !', '!'], ['Regarde, un lézard !', '!'], ['Bravo, Zoé !', '!'], ['Vite, le bus arrive !', '!'], ['Que tu es drôle !', '!'], ['Ouf, il est là !', '!']],
  trio: [['Tu joues', 'Tu joues ? Tu joues. Tu joues !'], ['Il est là', 'Il est là ? Il est là. Il est là !'], ['On part', 'On part ? On part. On part !'], ['Tu as fini', 'Tu as fini ? Tu as fini. Tu as fini !']],
  dial: [
    { a: 'Lola', b: 'Zoé', l: [['a', 'Où es-tu, Zoé ?'], ['b', 'Je suis sous la table.'], ['a', 'Tu joues à cache-cache ?'], ['b', 'Oui, avec le chat.'], ['a', 'Et où est le chat ?'], ['b', 'Il est sur toi !']] },
    { a: 'le loup', b: 'la chèvre', l: [['a', 'Bonjour, petite chèvre.'], ['b', 'Bonjour, loup. Que veux-tu ?'], ['a', 'Une tasse de soupe.'], ['b', 'De la soupe ? Tu es malade ?'], ['a', 'Oui, je tousse.'], ['b', 'Quelle surprise ! Voilà ta soupe.']] },
    { a: 'Papi', b: 'Noé', l: [['a', 'Qui a mis du sel sur la crêpe ?'], ['b', 'Moi.'], ['a', 'Pourquoi ?'], ['b', 'Le pot est le même.'], ['a', 'Goûte ta crêpe !'], ['b', 'Beurk, du sel !']] },
    { a: 'la poule', b: 'le canard', l: [['a', 'Où vas-tu, canard ?'], ['b', 'À la rivière.'], ['a', 'Elle est froide ?'], ['b', 'Non, elle est bonne.'], ['a', 'Tu es sûr ?'], ['b', 'Oui. Plouf !']] },
    { a: 'Marie', b: 'Tom', l: [['a', 'Tu as vu mon livre ?'], ['b', 'Quel livre ?'], ['a', 'Le livre du dragon.'], ['b', 'Il est sous ton lit.'], ['a', 'Sous mon lit ? Pourquoi ?'], ['b', 'Le dragon dort là !']] }],
  end: [['Où est le bol', '?'], ['Qui a peur du loup', '?'], ['Pourquoi ris-tu', '?'], ['Que vois-tu', '?'], ['Il y a trois tasses sur la table', '.'], ['Le poisson est dans le bocal', '.'], ['Ma sœur a sept ans', '.'], ['La fusée est bleue', '.']],
};

/* G1-056 letters that change their sound — lesson 26; [word, sound] */
const LETTRES = { n: 26,
  dit: ['novembre', 'ensemble', 'décembre'],   // dictated only, never printed on the sheet
  c: { k: ['canard', 'école', 'carotte', 'cube', 'coq', 'cabane', 'camion', 'colle', 'crabe'], s: ['citron', 'cerise', 'pouce', 'pinceau', 'ciseaux', 'céréales', 'sucette', 'glace', 'cinéma'] },
  g: { g: ['gant', 'gomme', 'guitare', 'gâteau', 'gare', 'légume', 'escargot', 'bague', 'tigre', 'grue', 'globe', 'kangourou'], j: ['girafe', 'nuage', 'singe', 'bougie', 'pigeon', 'plage', 'genou', 'luge'] },
  s: { s: ['salade', 'tasse', 'souris', 'poisson', 'sapin', 'veste', 'assiette', 'moustique'], z: ['rose', 'valise', 'fusée', 'maison', 'vase', 'chemise', 'oiseau', 'cuisine'] },
  m: [['l', 'am', 'pe', 'an'], ['t', 'am', 'bour', 'an'], ['j', 'am', 'be', 'an'], ['j', 'am', 'bon', 'an'], ['ch', 'am', 'bre', 'an'], ['d', 'an', 'se', 'am'], ['m', 'an', 'teau', 'am'], ['p', 'an', 'da', 'am'], ['p', 'an', 'talon', 'am'],
    ['tr', 'om', 'pe', 'on'], ['t', 'om', 'be', 'on'], ['n', 'om', 'bre', 'on'], ['c', 'om', 'pote', 'on'], ['m', 'on', 'tre', 'om'], ['p', 'on', 't', 'om'], ['r', 'on', 'de', 'om'], ['c', 'on', 'fiture', 'om'],
    ['t', 'im', 'bre', 'in'], ['gr', 'im', 'pe', 'in'], ['s', 'im', 'ple', 'in'], ['', 'im', 'possible', 'in'], ['sap', 'in', '', 'im'], ['d', 'in', 'de', 'im'], ['p', 'in', 'ceau', 'im'], ['', 'in', 'vite', 'im']],
};

/* G1-057 agreement — lesson 19; picture word, article, adjective m/f */
const ACCORD = { n: 19, adj: [['petit', 'petite'], ['grand', 'grande'], ['joli', 'jolie']],
  m: ['chat', 'ballon', 'mouton', 'vélo', 'robot', 'canard', 'poisson', 'livre', 'lit', 'gant', 'violon', 'crabe', 'camion', 'loup'],
  f: ['tortue', 'robe', 'tomate', 'poupée', 'tulipe', 'fleur', 'étoile', 'voiture', 'lampe', 'poule', 'tasse', 'rivière', 'guitare', 'carotte'] };

/* G1-058 silent final letters — lesson 19: word, letter, a word of its family, in a sentence */
const MUETTE = { n: 19, w: [
  ['chat', 't', 'chaton'], ['grand', 'd', 'grande'], ['petit', 't', 'petite'], ['gros', 's', 'grosse'], ['rond', 'd', 'ronde'], ['vert', 't', 'verte'], ['gris', 's', 'grise'], ['froid', 'd', 'froide'],
  ['lourd', 'd', 'lourde'], ['court', 't', 'courte'], ['droit', 't', 'droite'], ['tout', 't', 'toute'], ['bavard', 'd', 'bavarde'], ['blond', 'd', 'blonde'], ['plat', 't', 'plate'], ['gourmand', 'd', 'gourmande']] };

/* G1-059 accents — lesson 26 */
const ACCENT = { n: 26,
  é: ['vélo', 'école', 'bébé', 'poupée', 'étoile', 'fusée', 'musée', 'cinéma', 'lézard', 'écharpe', 'clé', 'café'], è: ['mère', 'chèvre', 'règle', 'rivière', 'zèbre', 'planète', 'père', 'élève', 'mètre', 'pièce'], ê: ['tête', 'fête', 'forêt', 'fenêtre', 'crêpe', 'rêve', 'même', 'bête', 'guêpe', 'pêche'],
  e: ['belle', 'verte', 'lettre', 'veste', 'fourchette', 'trompette', 'mer', 'sel', 'escargot', 'terre'],
  // [before, right, wrong, after]
  s: [['Mon vélo est', 'à', 'a', 'la maison.'], ['Le roi', 'a', 'à', 'une couronne.'], ['', 'Où', 'Ou', 'est ma règle ?'], ['Veux-tu une pomme', 'ou', 'où', 'une poire ?'], ['Je rentre', 'à', 'a', 'pied.'], ['Ma sœur', 'a', 'à', 'sept ans.'], ['Dis-moi', 'où', 'ou', 'tu habites.'], ['Le robot est-il vert', 'ou', 'où', 'bleu ?']] };

/* G1-060 tu or vous — lesson 26; the situations, `dit` and `dem` are read with the teacher (verbs in -er come at lesson 26) */
const TUVOUS = {
  salut: [
    { q: 'Le matin, tu entres dans la boulangerie. Tu dis à la boulangère :', r: 'Bonjour, madame.', w: ['Au revoir, madame.', 'Salut, toi !'] },
    { q: 'Tu sors de la boulangerie avec ton pain. Tu dis :', r: 'Merci, au revoir !', w: ['Bonjour, madame.', 'Bonne nuit !'] },
    { q: 'Dans la cour, tu retrouves Lina, ta copine. Tu dis :', r: 'Salut, Lina !', w: ['Au revoir, Lina !', 'Bonjour, monsieur.'] },
    { q: 'À la fin de la journée, ton copain rentre chez lui. Tu dis :', r: 'Salut, à demain !', w: ['Bonjour, monsieur.', 'Bonne nuit, madame.'] },
    { q: 'Le directeur entre dans ta classe, le matin. Tu dis :', r: 'Bonjour, monsieur.', w: ['Salut, toi !', 'Au revoir, monsieur.'] },
    { q: 'Le soir, tu vas te coucher. Tu dis à ton papa :', r: 'Bonne nuit, Papa !', w: ['Bonjour, Papa !', 'Au revoir, monsieur.'] },
    { q: 'Tu croises ton voisin, un vieux monsieur. Il est midi. Tu dis :', r: 'Bonjour, monsieur.', w: ['Bonne nuit, monsieur.', 'Salut, bébé !'] },
    { q: 'Tu sors du cabinet du médecin. Tu dis :', r: 'Au revoir, docteur.', w: ['Bonjour, docteur.', 'Bonne nuit, docteur !'] },
    { q: 'Tu appelles Mamie au téléphone. Elle dit « Allô ? ». Tu réponds :', r: 'Bonjour, Mamie !', w: ['Au revoir, Mamie !', 'Bonne nuit, docteur.'] },
    { q: 'Il fait nuit. Tu arrives chez les voisins avec tes parents. Tu dis :', r: 'Bonsoir !', w: ['Bonne nuit !', 'Au revoir !'] },
    { q: 'Tu vas jouer chez Hugo. Sa maman ouvre la porte. Tu dis :', r: 'Bonjour, madame.', w: ['Merci, au revoir !', 'Bonne nuit, madame.'] },
    { q: 'Tu montes dans le bus, le matin. Tu dis à la conductrice :', r: 'Bonjour, madame.', w: ['Bonne nuit, madame.', 'Au revoir, madame.'] }],
  qui: [['ta petite sœur', 'tu'], ['la pharmacienne', 'vous'], ['un copain de ta classe', 'tu'], ['le boulanger', 'vous'], ['ta grand-mère, dans ta famille', 'tu'], ['une dame dans la rue', 'vous'], ['ton cousin', 'tu'], ['ton papa', 'tu'], ['la factrice', 'vous'], ['deux garçons de ta classe', 'vous'], ['le médecin', 'vous'], ['ton chat', 'tu'], ['le conducteur du bus', 'vous'], ['deux copines ensemble', 'vous'], ['ta copine Lucie', 'tu']].filter((x) => !/grand-mère/.test(x[0])),
  dit: [['Tu veux jouer avec moi ?', 'tu', 'à un copain', 'à la pharmacienne'], ['Vous pouvez m’aider, s’il vous plaît ?', 'vous', 'à une dame', 'à ta petite sœur'], ['Où as-tu mis mon ballon ?', 'tu', 'à ton cousin', 'à ton médecin'], ['Avez-vous du pain, s’il vous plaît ?', 'vous', 'au boulanger', 'à ton copain de classe'], ['Tu me prêtes ta gomme ?', 'tu', 'à ta voisine de table', 'au conducteur du bus'], ['Pouvez-vous ouvrir la porte ?', 'vous', 'au conducteur du bus', 'à ton petit frère']],
  dem: [
    { o: 'Passe la gomme !', who: 'à un copain', r: 'Tu me passes la gomme, s’il te plaît ?', w: ['Dépêche-toi, je veux la gomme tout de suite !', 'Vous passez la gomme !'] },
    { o: 'Ouvrez la porte !', who: 'à une dame', r: 'Vous pouvez ouvrir la porte, s’il vous plaît ?', w: ['Toi, tu ouvres la porte, et plus vite que ça !', 'La porte, vite !'] },
    { o: 'Donne ton crayon !', who: 'à ta copine', r: 'Tu me prêtes un crayon, s’il te plaît ?', w: ['Je veux ton crayon !', 'Allez, donne-moi ton crayon maintenant !'] },
    { o: 'Du pain !', who: 'au boulanger', r: 'Je voudrais du pain, s’il vous plaît.', w: ['Toi, donne-moi du pain, je suis pressé !', 'Du pain, vite !'] },
    { o: 'Pousse-toi !', who: 'à ton cousin', r: 'Tu peux te pousser un peu, s’il te plaît ?', w: ['Allez, bouge de là !', 'Poussez-vous, monsieur !'] },
    { o: 'Répétez !', who: 'à la pharmacienne', r: 'Vous pouvez répéter, s’il vous plaît ?', w: ['Tu parles trop vite, répète un peu mieux !', 'Hein ? Quoi ?'] }],
};

/* G1-061 the subject and the verb */
const VERBE = {
  // [subject, verb, rest, picture] ; lesson 32
  sujet: [['Le chat', 'dort', 'sur le tapis.', 'chat'], ['La poule', 'pond', 'un œuf.', 'poule'], ['Le boulanger', 'prépare', 'le pain.', 'boulanger'], ['Les chiens', 'jouent', 'dans la cour.', 'chien'], ['Le chien', 'cherche', 'son os.', 'chien'], ['La souris', 'mange', 'du fromage.', 'souris'], ['Le jardinier', 'arrose', 'les fleurs.', 'jardinier'], ['Un hibou', 'vole', 'la nuit.', 'hibou'], ['Le lapin', 'saute', 'dans l’herbe.', 'lapin'], ['Les canards', 'nagent', 'dans la mare.', 'canard'], ['La tortue', 'traverse', 'le jardin.', 'tortue']],
  // the group that acts does not always come first: [where or when, subject, verb, picture]
  devant: [['Dans le jardin,', 'un lapin', 'saute.', 'lapin'], ['La nuit,', 'le hibou', 'vole.', 'hibou'], ['Sur la branche,', 'un oiseau', 'chante.', 'oiseau'], ['Dans la mare,', 'la grenouille', 'nage.', 'grenouille'], ['Le matin,', 'la poule', 'picore.', 'poule'], ['Sous la table,', 'le chien', 'dort.', 'chien'], ['Dans l’arbre,', 'le singe', 'grimpe.', 'singe']],
  // singular / plural: picture, il, ils
  nombre: [['chat', 'Le chat dort.', 'Les chats dorment.'], ['oiseau', 'L’oiseau chante.', 'Les oiseaux chantent.'], ['lapin', 'Le lapin saute.', 'Les lapins sautent.'], ['chien', 'Le chien joue.', 'Les chiens jouent.'], ['poisson', 'Le poisson nage.', 'Les poissons nagent.'], ['poule', 'La poule picore.', 'Les poules picorent.'], ['abeille', 'L’abeille vole.', 'Les abeilles volent.'], ['cheval', 'Le cheval court.', 'Les chevaux courent.'], ['singe', 'Le singe grimpe.', 'Les singes grimpent.'], ['canard', 'Le canard plonge.', 'Les canards plongent.']],
  forme: [['Les enfants', 'chantent', 'chante', 'dans la cour.'], ['Ma sœur', 'joue', 'jouent', 'du piano.'], ['Le bébé', 'dort', 'dorment', 'déjà.'], ['Les chats', 'sautent', 'saute', 'sur le mur.'], ['Mes copains', 'jouent', 'joue', 'au ballon.'], ['Le lapin', 'saute', 'sautent', 'dans le jardin.'], ['Les moutons', 'dorment', 'dort', 'dans le pré.'], ['Papa', 'chante', 'chantent', 'sous la douche.'], ['Le chien', 'court', 'courent', 'dans le champ.'], ['Les filles', 'dansent', 'danse', 'sous le préau.'], ['Mon frère', 'mange', 'mangent', 'une pomme.'], ['Les oiseaux', 'volent', 'vole', 'dans le ciel.']],
  // yesterday, today, tomorrow; verb of each
  temps: [
    ['Hier, Lina a sauté dans la flaque.', 'Aujourd’hui, Lina saute à la corde.', 'Demain, Lina sautera dans la piscine.', 'a sauté', 'saute', 'sautera'],
    ['Hier, Papa a préparé une tarte.', 'Aujourd’hui, Papa prépare une soupe.', 'Demain, Papa préparera un gâteau.', 'a préparé', 'prépare', 'préparera'],
    ['Hier, nous avons joué au ballon.', 'Aujourd’hui, nous jouons aux billes.', 'Demain, nous jouerons aux cartes.', 'avons joué', 'jouons', 'jouerons'],
    ['Hier, le chat a dormi sur le lit.', 'Aujourd’hui, le chat dort sur le tapis.', 'Demain, le chat dormira au soleil.', 'a dormi', 'dort', 'dormira'],
    ['Hier, Noé a chanté une comptine.', 'Aujourd’hui, Noé chante avec sa sœur.', 'Demain, Noé chantera à la fête.', 'a chanté', 'chante', 'chantera'],
    ['Hier, mes cousines ont dansé.', 'Aujourd’hui, mes cousines dansent encore.', 'Demain, mes cousines danseront à la fête.', 'ont dansé', 'dansent', 'danseront']],
  repere: [['hier', 'c’est fini'], ['aujourd’hui', 'c’est en ce moment'], ['demain', 'ce n’est pas encore arrivé']],
};

/* G1-062 être and avoir */
const ETRE = {
  pers: ['je', 'tu', 'il, elle', 'nous', 'vous', 'ils, elles'],
  être: { name: 'être', f: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
    s: [['Je', 0, 'en classe.'], ['Tu', 1, 'malade ?'], ['Il', 2, 'dans la cour.'], ['Elle', 2, 'contente.'], ['Nous', 3, 'au CP.'], ['Vous', 4, 'en retard.'], ['Ils', 5, 'à la piscine.'], ['Elles', 5, 'fatiguées.'], ['Je', 0, 'le premier.'], ['Tu', 1, 'mon ami.'], ['Le chat', 2, 'sur le lit.'], ['Les fleurs', 5, 'rouges.'], ['Je', 0, 'dans la cour.'], ['Tu', 1, 'très grand.'], ['Je', 0, 'à la maison.'], ['Tu', 1, 'en avance.'], ['Nous', 3, 'prêts.'], ['Nous', 3, 'amis.'], ['Vous', 4, 'gentils.'], ['Vous', 4, 'très drôles.'], ['Elle', 2, 'au marché.'], ['Il', 2, 'mon cousin.']] },
  avoir: { name: 'avoir', f: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
    s: [['J’', 0, 'six ans.'], ['Tu', 1, 'un beau vélo.'], ['Il', 2, 'froid.'], ['Elle', 2, 'une sœur.'], ['Nous', 3, 'un chat.'], ['Vous', 4, 'faim ?'], ['Ils', 5, 'peur du loup.'], ['Elles', 5, 'des bottes.'], ['J’', 0, 'un petit frère.'], ['Tu', 1, 'raison.'], ['Le lapin', 2, 'de longues oreilles.'], ['Les enfants', 5, 'soif.'], ['J’', 0, 'un chien.'], ['Tu', 1, 'mon crayon.'], ['J’', 0, 'un secret.'], ['Tu', 1, 'de la chance.'], ['Nous', 3, 'un jardin.'], ['Nous', 3, 'froid.'], ['Vous', 4, 'un ballon ?'], ['Vous', 4, 'raison.'], ['Elle', 2, 'mal aux dents.'], ['Il', 2, 'sept ans.']] },
  // a text: [before, right, wrong, after]
  texte: { être: [
    [['Tu', 'as', 'es', 'six ans.'], ['Il', 'est', 'a', 'en classe.'], ['Ma sœur', 'est', 'a', 'au collège.'], ['Elle', 'a', 'est', 'un vélo rouge.'], ['Nos chats', 'sont', 'ont', 'gris.'], ['Nous', 'sommes', 'avons', 'contents !']],
    [['Il', 'est', 'a', 'midi.'], ['Tom', 'a', 'est', 'très faim.'], ['Les pâtes', 'sont', 'ont', 'prêtes.'], ['Vous', 'avez', 'êtes', 'encore soif ?'], ['Non, nous', 'sommes', 'avons', 'contents.'], ['Tu', 'as', 'es', 'une tache sur ton pull !']],
    [['Tu', 'es', 'as', 'dans ma classe.'], ['Tu', 'as', 'es', 'un cartable vert.'], ['Tom', 'est', 'a', 'assis à côté de toi.'], ['Nous', 'avons', 'sommes', 'le même livre.'], ['Les images', 'sont', 'ont', 'belles.'], ['Vous', 'êtes', 'avez', 'très rapides.']]],
  avoir: [
    [['Nous', 'avons', 'sommes', 'un petit chien.'], ['Il', 'est', 'a', 'tout blanc.'], ['Il', 'a', 'est', 'trois ans.'], ['Notre jardin', 'est', 'a', 'très grand.'], ['Mes parents', 'sont', 'ont', 'contents.'], ['Les voisins', 'ont', 'sont', 'un chat.']],
    [['Nous', 'sommes', 'avons', 'à la plage.'], ['Lou', 'a', 'est', 'un seau bleu.'], ['L’eau', 'est', 'a', 'froide.'], ['Mes copains', 'ont', 'sont', 'un ballon.'], ['Tu', 'as', 'es', 'du sable sur le nez !'], ['Vous', 'êtes', 'avez', 'drôles !']],
    [['Lina', 'est', 'a', 'à la fête de l’école.'], ['Les élèves', 'ont', 'sont', 'des chapeaux.'], ['Tom', 'est', 'a', 'en lion.'], ['Il', 'a', 'est', 'une longue queue.'], ['Vous', 'avez', 'êtes', 'un masque ?'], ['Vous', 'êtes', 'avez', 'très beaux.']]] },
};

/* G1-063 negative and exclamative sentences */
const NEG = {
  // picture word, true noun phrase, false one
  img: [['chien', 'un chien', 'un chat'], ['pomme', 'une pomme', 'une poire'], ['vélo', 'un vélo', 'une moto'], ['souris', 'une souris', 'un lapin'], ['chapeau', 'un chapeau', 'un gâteau'], ['cheval', 'un cheval', 'une vache'], ['lune', 'la lune', 'le soleil'], ['fourchette', 'une fourchette', 'un couteau'], ['train', 'un train', 'un camion'], ['tulipe', 'une tulipe', 'un arbre']],
  // subject, verb, rest
  s: [['Le chat', 'dort', ''], ['Lola', 'joue', 'dans la cour'], ['Papa', 'chante', 'le matin'], ['Le bébé', 'mange', 'sa soupe'], ['Je', 'regarde', 'la télévision'], ['Tu', 'cours', 'vite'], ['Nous', 'jouons', 'au ballon'], ['La porte', 'ferme', 'bien'], ['Mamie', 'tricote', 'le soir'], ['Le train', 'roule', 'vite'], ['Ma sœur', 'range', 'sa chambre'], ['Le chien', 'saute', 'sur le lit'], ['Vous', 'parlez', 'trop fort']],
  n: [['Il', 'aime', 'la soupe'], ['Elle', 'écoute', 'la musique'], ['Noé', 'a', 'peur'], ['Le tigre', 'habite', 'ici'], ['Il', 'arrive', 'en retard'], ['Zoé', 'ouvre', 'la fenêtre']],
  exc: [['Il pleut beaucoup.', 'Quelle pluie !', ['Il ne pleut pas.', 'Est-ce qu’il pleut ?']], ['Cette robe est très belle.', 'Quelle belle robe !', ['Cette robe n’est pas belle.', 'Où est la robe ?']], ['Ce chien est très gros.', 'Comme ce chien est gros !', ['Ce chien n’est pas gros.', 'Est-ce un gros chien ?']], ['Il fait très froid.', 'Comme il fait froid !', ['Il ne fait pas froid.', 'Fait-il froid ?']], ['Ce gâteau est très bon.', 'Quel bon gâteau !', ['Ce gâteau n’est pas bon.', 'Qui a fait ce gâteau ?']], ['Tu cours très vite.', 'Comme tu cours vite !', ['Tu ne cours pas vite.', 'Cours-tu vite ?']]],
};

/* G1-064 in the style of … — five small poems written for this page */
const FACON = [
  { t: 'Dans ma maison', l: ['Dans ma maison, il y a un chat.', 'Dans mon chat, il y a une souris.', 'Dans ma souris, il y a un fromage.', 'Dans mon fromage, il y a… des trous !'], rev: ['il y a', ['tous les jours', 'je voudrais']],
    trou: [['Dans ma maison, il y a', '.'], ['Dans mon jardin, il y a', '.'], ['Dans ma poche, il y a', '.']], start: 'Dans mon jardin, il y a', bank: ['un lapin', 'une carotte', 'un hibou', 'une fleur', 'un caillou', 'une chenille', 'un secret', 'une clé'] },
  { t: 'J’aime ma semaine', l: ['J’aime le lundi pour la peinture.', 'J’aime le mardi pour les copains.', 'J’aime le jeudi pour la piscine.', 'Et le dimanche ? J’aime le dimanche pour rien du tout !'], rev: ['J’aime', ['Dans ma', 'Quand je']],
    trou: [['J’aime le lundi pour', '.'], ['J’aime le mercredi pour', '.'], ['J’aime le samedi pour', '.']], start: 'J’aime le vendredi pour', bank: ['le sport', 'la musique', 'les crêpes', 'le marché', 'la lecture', 'les jeux', 'mon papi', 'le vélo'] },
  { t: 'Si j’étais', l: ['Si j’étais une fleur, je serais bleue.', 'Si j’étais un fruit, je serais une cerise.', 'Si j’étais un bruit, je serais la pluie.', 'Mais je suis moi, et c’est très bien comme ça !'], rev: ['Si j’étais', ['Il était une fois', 'Dans mon jardin']],
    trou: [['Si j’étais un fruit, je serais', '.'], ['Si j’étais un animal, je serais', '.'], ['Si j’étais une couleur, je serais', '.']], start: 'Si j’étais un jouet, je serais', bank: ['un ballon', 'une pomme', 'un dauphin', 'le rouge', 'le bleu', 'une girafe', 'une poupée', 'un robot'] },
  { t: 'Bonjour', l: ['Bonjour le soleil, bonjour le matin.', 'Bonjour les oiseaux, bonjour le jardin.', 'Bonjour mon école, bonjour les copains.', 'Et bonjour mon ventre : tu as déjà faim ?'], rev: ['Bonjour', ['Bonne nuit', 'Dans ma maison']],
    trou: [['Bonjour mon lit, bonjour', '.'], ['Bonjour ma rue, bonjour', '.'], ['Bonjour ma classe, bonjour', '.']], start: 'Bonjour ma maison, bonjour', bank: ['mon chat', 'la pluie', 'mes bottes', 'la cantine', 'le bus', 'mon cartable', 'la lune', 'mon doudou'] },
  { t: 'Je voudrais', l: ['Je voudrais un manteau pour ma souris.', 'Je voudrais un chapeau pour mon canari.', 'Je voudrais un bateau pour mon lapin gris.', 'Et pour moi ? Je voudrais un très grand lit !'], rev: ['Je voudrais', ['J’ai mangé', 'Il était une fois']],
    trou: [['Je voudrais un gâteau pour', '.'], ['Je voudrais un vélo pour', '.'], ['Je voudrais un ballon pour', '.']], start: 'Je voudrais une étoile pour', bank: ['mon chat', 'ma sœur', 'le loup', 'la tortue', 'un dragon', 'ma copine', 'le hibou', 'mon papa'] },
];

/** what a child reads alone, page by page, with the lesson it must be readable at */
const READ = [
  [7, [DICTEE.syllabes.a.map((x) => x.join('')), DICTEE.syllabes.b, DICTEE.syllabes.c]],
  [32, [DICTEE.mots.b, DICTEE.mots.c]],
  [13, [COPIE.mots.levels.map((l) => [l.w, l.s]), COPIE.phrase.levels.map((l) => l.s.map((x) => x.replace(/ \| /g, ' ')))]],
  [19, [PONCT.base.map((x) => x[0]), PONCT.excl.map((x) => x[0]), PONCT.trio.map((x) => x[1]), PONCT.dial.map((d) => [d.a, d.b, d.l.map((x) => x[1])]), PONCT.end.map((x) => x[0])]],
  [26, [LETTRES.c, LETTRES.g, LETTRES.s, LETTRES.m.map((x) => x[0] + x[1] + x[2])]],
  [19, [ACCORD.adj, ACCORD.m, ACCORD.f]],
  [19, [MUETTE.w.map((x) => [x[0], x[2]])]],
  [26, [ACCENT.é, ACCENT.è, ACCENT.ê, ACCENT.e, ACCENT.s.map((x) => [x[0], x[1], x[2], x[3]].join(' '))]],
  [26, [TUVOUS.salut.map((x) => [x.r, x.w])]],
  [32, [VERBE.sujet.map((x) => x.slice(0, 3)), VERBE.devant.map((x) => x.slice(0, 3)), VERBE.nombre.map((x) => x.slice(1)), VERBE.forme, VERBE.temps]],
  [32, [ETRE.pers, ETRE.être.f, ETRE.avoir.f, ETRE.être.s.map((x) => [x[0], x[2]]), ETRE.avoir.s.map((x) => [x[0], x[2]]), ETRE.texte]],
  [32, [NEG.img.map((x) => x.slice(1)), NEG.s, NEG.n, NEG.exc]],
  [32, [FACON.map((f) => [f.t, f.l, f.bank, f.start])]],
];
module.exports = { DICTEE, COPIE, PONCT, LETTRES, ACCORD, MUETTE, ACCENT, TUVOUS, VERBE, ETRE, NEG, FACON, READ };

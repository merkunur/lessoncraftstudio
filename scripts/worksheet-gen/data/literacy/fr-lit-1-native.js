/**
 * fr-lit-1-native.js — the French CP content of the pages whose task exists already in another language (Batch fr-lit-1,
 * 2026-12-21): stories, dialogues, poems, notes and word lists written in French for these pages. The page code
 * (types/_shared/native/_fr-lit-1-pages.js) takes a bank as a parameter, so that another language can bring its own.
 * READ: what a child reads alone, with the sound lesson reached in the week of the page (fr-lit-1-scope.js). Everything
 * else is read aloud by the teacher.
 */
'use strict';

/* G1-679, talk rules (week 1, read aloud): picture, rule, a child who does it, one who does not */
const REGLES = {
  r: [
    ['main', 'Je lève la main avant de parler.', 'Léo lève la main et attend.', 'Léo crie la réponse.'],
    ['oreille', 'J’écoute la personne qui parle.', 'Zoé écoute Tom jusqu’au bout.', 'Zoé chante quand Tom parle.'],
    ['œil', 'Je regarde la personne qui parle.', 'Inès regarde Adam qui raconte.', 'Inès tourne le dos à Adam.'],
    ['bouche', 'Je parle assez fort, sans crier.', 'Malo parle assez fort pour toute la classe.', 'Malo parle si bas qu’on ne l’entend pas.'],
    ['horloge', 'J’attends mon tour.', 'Lou attend que Sami ait fini.', 'Lou coupe la parole à Sami.'],
    ['cœur', 'Je ne me moque pas.', 'Paul se trompe, Jade l’encourage.', 'Jade rit quand Paul se trompe.']],
  avis: [
    { q: 'Tom dit : « On peut sortir en récréation quand il pleut un peu. »', oui: 'Je suis d’accord, parce qu’on a besoin de bouger.', non: 'Je ne suis pas d’accord, parce qu’on sera mouillés.' },
    { q: 'Lina dit : « On peut apporter un jouet à l’école. »', oui: 'Je suis d’accord, parce qu’on peut jouer ensemble.', non: 'Je ne suis pas d’accord, parce qu’on peut le perdre.' },
    { q: 'Hugo dit : « Il faut un animal dans la classe. »', oui: 'Je suis d’accord, parce qu’on apprend à le soigner.', non: 'Je ne suis pas d’accord, parce qu’il aime le calme.' },
    { q: 'Rose dit : « À la cantine, il faut tout goûter. »', oui: 'Je suis d’accord, parce qu’on découvre des goûts.', non: 'Je ne suis pas d’accord, parce que je n’ose pas.' },
    { q: 'Sami dit : « À la récréation, il faut jouer tous ensemble. »', oui: 'Je suis d’accord, parce que personne n’est seul.', non: 'Je ne suis pas d’accord, parce qu’on a le droit de choisir.' }],
  sit: [
    { s: 'Deux enfants parlent en même temps.', r: 'Parle d’abord, je t’écoute.', w: ['Tais-toi, je parle plus fort que toi.', 'C’est moi !'] },
    { s: 'Tu n’as pas entendu ce que dit Nina.', r: 'Tu peux répéter, s’il te plaît ?', w: ['Tu parles mal, on ne comprend jamais rien.', 'Ça ne m’intéresse pas.'] },
    { s: 'Tu ne penses pas comme Hugo.', r: 'Moi, je pense que…', w: ['C’est nul, ce que tu dis.', 'Tu as tort.'] },
    { s: 'Rose se trompe et devient toute rouge.', r: 'Ce n’est pas grave, Rose.', w: ['Ha ha, Rose s’est encore trompée !', 'C’était trop facile.'] },
    { s: 'Un camarade n’a pas encore parlé.', r: 'Et toi, qu’en penses-tu ?', w: ['On continue sans lui, il ne sait rien.', 'Tant pis pour lui.'] },
    { s: 'Tu as une idée, mais Karim parle encore.', r: 'Je lève la main et j’attends.', w: ['Je crie mon idée plus fort que Karim.', 'Je pousse Karim.'] }],
};

/* G1-685, a letter, a word, a sentence (week 1). No a, y, à, o among the letters: they can be words. */
const LMP = {
  l: ['m', 's', 'l', 'r', 'f', 't', 'b', 'p', 'd', 'v', 'n', 'c'],
  m: ['papa', 'vélo', 'moto', 'lune', 'chat', 'école', 'maman', 'lit', 'bol', 'tomate', 'rue', 'ami', 'fée', 'sac', 'robe', 'poule', 'nid', 'feu', 'mur', 'porte', 'loup', 'ballon', 'fille', 'pain'],
  p: ['Papa a un vélo.', 'La lune est belle.', 'Lola lit.', 'Le chat dort.', 'Maman rit.', 'La moto roule.', 'Tom a un ami.', 'Le bol tombe.', 'Mamie arrive.', 'Zoé saute.'],
  y: ['Il y a un chat.', 'Papa va à la gare.', 'Léa a un vélo.', 'Tom est à la maison.', 'Il va à vélo.', 'Maman a une moto.', 'Il y a une moto.', 'Lola va à la fête.', 'Il y a un loup.', 'Zoé a une robe.', 'Papi va à la pêche.', 'Léo est à la cantine.', 'Le bus va à la gare.', 'Il y a du lait.', 'Lili a un petit chat.', 'Il va à la piscine.'],
};

/* G1-687, stories to listen to (120-150 words): im = questions with pictures, vf = true or false, ord = three pictures in
   the order of the story, pq = why */
const ECOUTE = [
  { t: 'La rentrée d’Inès', x: 'Ce matin, Inès entre au CP. Elle a un cartable rouge et des chaussures neuves. Dans la cour, il y a beaucoup de bruit. Inès serre fort la main de Papa. « Et si je ne connais personne ? » dit-elle. Papa lui montre la poche de son cartable. Dedans, il y a Tito, son petit lapin en tissu. « Tito reste là toute la journée », dit Papa. La cloche sonne. En classe, Inès s’assoit à côté d’un garçon qui regarde ses pieds. Il s’appelle Sami. Tout bas, il dit : « Moi, j’ai mon ours dans ma poche. » Inès rit et lui montre Tito. À la récréation, Sami et Inès jouent au ballon. À midi, Papa est là. « Papa ! J’ai un copain ! » crie Inès. Et Tito ? Il n’a pas bougé de sa poche. Inès l’a oublié toute la matinée.',
    im: [['Quel animal est dans le cartable d’Inès ?', 'lapin', ['ours', 'chat']], ['Qu’est-ce qui sonne ?', 'cloche', ['sifflet', 'tambour']], ['Quel animal a Sami ?', 'ours', ['lapin', 'souris']], ['Avec quoi jouent Inès et Sami ?', 'ballon=toys/ball', ['vélo', 'corde']]],
    vf: [['Inès a un cartable rouge.', 1], ['Maman accompagne Inès à l’école.', 0], ['Sami a un ours dans sa poche.', 1], ['Inès et Sami jouent aux billes.', 0], ['À midi, Papa vient chercher Inès.', 1]], ord: ['cloche', 'ours', 'ballon=toys/ball'],
    pq: [['Pourquoi Inès serre-t-elle la main de Papa ?', 'Elle a un peu peur.', ['Elle a froid aux mains.', 'Elle veut courir.']], ['Pourquoi Inès rit-elle quand Sami parle ?', 'Elle aussi a une peluche.', ['Sami fait une drôle de grimace.', 'Sami est tombé.']], ['Pourquoi Inès oublie-t-elle Tito ?', 'Elle n’a plus peur.', ['Tito est cassé.', 'Tito est resté à la maison.']]] },
  { t: 'Une drôle de salade', x: 'Aujourd’hui, à la cantine, il y a de la salade. Malo n’aime pas beaucoup la salade. Avec sa fourchette, il pousse les feuilles une par une. Soudain, une feuille bouge ! « Elle est vivante ! » crie Malo. Toute la table se penche. Sous la feuille, il y a un tout petit escargot. Chloé veut le toucher. Adam a un peu peur. Madame Roux, la dame de la cantine, arrive. « Doucement, dit-elle, il est plus petit que vous. » Elle pose l’escargot dans un verre, avec une feuille. Après le repas, les enfants portent le verre dans le jardin de l’école. Malo pose l’escargot près des fraises. « Bon appétit ! » lui dit-il. L’après-midi, Malo dessine un escargot dans son cahier. Et le soir, à la maison, il mange toute sa salade… après avoir regardé sous chaque feuille.',
    im: [['Quel animal est caché dans la salade ?', 'escargot', ['araignée', 'souris']], ['Avec quoi Malo pousse-t-il les feuilles ?', 'fourchette', ['couteau', 'cuillère']], ['Où Madame Roux pose-t-elle l’escargot ?', 'verre', ['assiette', 'panier']], ['Près de quel fruit Malo pose-t-il l’escargot ?', 'fraise', ['cerise', 'poire']]],
    vf: [['Malo adore la salade.', 0], ['Adam a un peu peur.', 1], ['Madame Roux se met en colère.', 0], ['Les enfants portent l’escargot au jardin.', 1], ['Le soir, Malo mange sa salade.', 1]], ord: ['fourchette', 'verre', 'fraise'],
    pq: [['Pourquoi Malo crie-t-il ?', 'Une feuille a bougé.', ['Il est tombé de sa chaise.', 'Il a trop faim.']], ['Que veut Madame Roux ?', 'Protéger l’escargot.', ['Manger l’escargot.', 'Punir Malo.']], ['Que cherche Malo le soir dans sa salade ?', 'Un autre escargot.', ['Sa fourchette.', 'Une fraise.']]] },
  { t: 'La botte de Lina', x: 'Vendredi, la classe de CP va à la ferme en bus. Lina a mis ses bottes, car il a plu toute la nuit. À la ferme, le fermier montre d’abord les vaches. Puis il ouvre la petite porte des poules. « Entrez doucement », dit-il. Mais Lina marche dans la boue, et sa botte reste collée ! Elle tire, elle tire… Plouf ! Lina est assise dans une flaque. Tout le monde se tait. Lina regarde ses mains, son manteau, son pantalon. Et tout à coup, elle éclate de rire : « Je suis un vrai petit cochon ! » Le fermier lui prête un pantalon de son fils. Il est si long qu’il faut le rouler trois fois. Dans le bus, Lina montre un trésor à son maître : une plume de poule. « Elle était dans la boue, à côté de moi, dit-elle. Sans ma botte, je ne l’aurais pas trouvée ! »',
    im: [['Que porte Lina à ses pieds ?', 'bottes', ['moufles', 'écharpe']], ['Quel animal le fermier montre-t-il d’abord ?', 'vache', ['mouton', 'cheval']], ['Lina dit : « Je suis un vrai petit… »', 'cochon', ['canard', 'lapin']], ['Quel trésor Lina rapporte-t-elle ?', 'plume', ['œuf', 'fleur']]],
    vf: [['La classe va à la ferme en train.', 0], ['Il a plu toute la nuit.', 1], ['La botte de Lina reste collée.', 1], ['Lina pleure dans la flaque.', 0], ['Le pantalon prêté est trop long.', 1]], ord: ['vache', 'flaque', 'plume'],
    pq: [['Pourquoi Lina a-t-elle mis des bottes ?', 'Il a plu toute la nuit.', ['Elle a perdu ses chaussures.', 'Il fait chaud.']], ['Pourquoi le fermier prête-t-il un pantalon ?', 'Celui de Lina est mouillé.', ['Lina a trop chaud.', 'Lina a froid aux mains.']], ['Pourquoi Lina est-elle contente à la fin ?', 'Elle a trouvé une plume.', ['Elle a perdu sa botte.', 'Elle rentre à vélo.']]] },
  { t: 'L’armoire fermée', x: 'Dans la classe de Maître Karim, il y a une grande armoire. Dedans, il y a la peinture, les pinceaux et les feuilles. Ce matin, l’armoire est fermée. La clé a disparu ! « On cherche tous ensemble », dit Maître Karim. Théo regarde sous les tables. Rose vide la boîte à crayons. Jeanne cherche derrière les rideaux. Rien ! « Qui a ouvert l’armoire hier ? » demande le maître. « C’est moi », dit Théo. Il réfléchit. Hier, il a rangé la peinture, puis il a donné une carotte à Flocon, le lapin de la classe. Théo s’approche de la cage. La clé est là, sous la paille ! « Flocon voulait peindre, lui aussi », dit Rose. Toute la classe rit. L’après-midi, les enfants peignent un grand lapin bleu. Et depuis ce jour, la clé est accrochée à un clou, tout en haut.',
    im: [['Que cherche la classe ?', 'clé', ['montre', 'ciseaux']], ['Quel animal vit dans la classe ?', 'lapin', ['poisson', 'tortue']], ['Qu’est-ce que Théo a donné à Flocon ?', 'carotte', ['pomme', 'pain']], ['Où est accrochée la clé, à la fin ?', 'clou', ['échelle', 'porte']]],
    vf: [['Dans l’armoire, il y a la peinture.', 1], ['Jeanne cherche derrière les rideaux.', 1], ['La clé est sous une table.', 0], ['Flocon est un chat.', 0], ['Les enfants peignent un lapin bleu.', 1]], ord: ['rideaux', 'clé', 'clou'],
    pq: [['Pourquoi la classe ne peut-elle pas peindre ?', 'L’armoire est fermée.', ['Il n’y a plus de feuilles.', 'Le maître est absent.']], ['Comment Théo retrouve-t-il la clé ?', 'Il repense à hier.', ['Rose la lui donne.', 'Il achète une autre clé.']], ['Pourquoi met-on la clé sur un clou ?', 'Pour ne plus la perdre.', ['Elle est trop lourde.', 'Flocon l’a demandé.']]] },
  { t: 'Une erreur dans la cuisine', x: 'Samedi, c’est la fête de l’école. Ce soir, Hugo fait un gâteau avec sa grand-mère. Il casse trois œufs, verse la farine et mélange. « Et le sucre ? » demande Mamie. Dans la cuisine, Hugo prend le pot blanc et verse tout. Une heure plus tard, le gâteau est doré. Hugo goûte une miette. « Beurk ! C’est salé ! » Le pot blanc, c’était le sel ! Hugo a les larmes aux yeux. Mamie goûte aussi. Elle fait une grimace si drôle que Hugo se met à rire. « On recommence, dit-elle. Moi aussi, j’ai fait cette erreur, quand j’avais ton âge. » Cette fois, Hugo trempe son doigt dans le pot avant de verser. Samedi, à la fête, il ne reste plus une miette du gâteau. Et sur le pot blanc, il y a maintenant une étiquette : SEL.',
    im: [['Que prépare Hugo ?', 'gâteau', ['pain', 'fromage']], ['Que casse Hugo ?', 'œuf', ['verre', 'assiette']], ['Dans quelle pièce est le pot blanc ?', 'cuisine', ['jardin', 'garage']], ['Avec quoi Hugo goûte-t-il le pot, à la fin ?', 'doigt', ['cuillère', 'fourchette']]],
    vf: [['Hugo fait le gâteau avec Mamie.', 1], ['Hugo casse six œufs.', 0], ['Le premier gâteau est salé.', 1], ['Mamie se fâche.', 0], ['À la fête, tout le gâteau est mangé.', 1]], ord: ['œuf', 'gâteau', 'doigt'],
    pq: [['Pourquoi le gâteau est-il salé ?', 'Hugo a pris le mauvais pot.', ['Mamie adore le sel.', 'Le four est éteint.']], ['Pourquoi Mamie raconte-t-elle son erreur ?', 'Pour consoler Hugo.', ['Pour se moquer de Hugo.', 'Pour finir plus vite.']], ['À quoi sert l’étiquette ?', 'À ne plus se tromper.', ['À décorer la cuisine.', 'À fermer le pot.']]] },
];

/* G1-730, spaces between the words (lesson 13) */
const ESPACES = {
  a: ['Papa lave la moto.', 'Lola adore les tomates.', 'Le petit chat dort.', 'Mamie a un ballon.', 'La poule pond.', 'Un robot tombe.', 'Maman répare la lampe.', 'Le loup est là.', 'Simon a mal.', 'Papi porte une malle.', 'La table est solide.'],
  b: ['La souris est sous le lit.', 'Mon chaton joue sur le tapis.', 'Le mouton dort dans le pré.', 'Lili a mis sa jolie robe.', 'Simon danse sur la table.', 'Le panda monte sur la branche.', 'Dimanche, Papa répare le vélo.', 'La tortue est dans le pré.', 'Maman porte un pantalon sale.', 'Le loup a vu le mouton.', 'Tante Lili adore les bonbons.', 'Mamie prépare la salade.'],
  c: ['L’ami de Lola arrive.', 'J’adore la tarte de Mamie.', 'L’ours dort sous un arbre.', 'Papa n’a pas vu le loup.', 'J’ouvre la porte de la salle.', 'Le loup l’a vu.', 'L’otarie danse sur la table.', 'Il n’a pas vu la route.', 'L’élan est sur la route.', 'Maman m’a lu un livre.', 'L’été, Mamie porte une robe.', 'L’ami de Papi danse.'],
};

/* G2-638, sentence types (lesson 19) */
const TYPES = {
  r: ['Le chat joue avec la corde.', 'La porte est fermée.', 'Mon ami a un vélo noir.', 'Il a froid.', 'Ma sœur lit un livre.', 'Le car arrive à midi.', 'La tortue mord la salade.', 'Papa coupe du bois.'],
  d: ['Est-ce que tu as une gomme ?', 'Où est mon livre ?', 'Tu as soif ?', 'Quel est ton nom ?', 'Est-ce que le loup dort ?', 'Qui a fermé la porte ?', 'Que lis-tu ?', 'As-tu froid ?'],
  e: ['Quelle belle étoile !', 'Comme il est drôle !', 'Que la lune est belle !', 'Quel froid !', 'Quelle surprise !', 'Comme tu es fort !', 'Quel gros poisson !', 'Bravo, Zoé !'],
  o: ['Ferme la porte.', 'Lave ton bol.', 'Regarde la lune.', 'Copie le mot.', 'Pose ton stylo.', 'Lis la règle du jeu.', 'Ouvre ton livre.', 'Coupe la pomme.'],
  tr: [['Tu as un vélo.', 'Est-ce que tu as un vélo ?'], ['Le loup dort.', 'Est-ce que le loup dort ?'], ['Il a froid.', 'Est-ce qu’il a froid ?'], ['La porte est fermée.', 'Est-ce que la porte est fermée ?'], ['Tu lis un livre.', 'Est-ce que tu lis un livre ?'], ['Elle joue avec toi.', 'Est-ce qu’elle joue avec toi ?'], ['Tu as froid.', 'Est-ce que tu as froid ?'], ['Le car est là.', 'Est-ce que le car est là ?']],
};

/* G1-734, tales with three characters, read aloud: [picture, name, trait, what shows it] */
const TRAITS = { ruse: ['rusé', 'rusée'], peur: ['peureux', 'peureuse'], cour: ['courageux', 'courageuse'] };
const CONTES = [
  { t: 'Le pont de la rivière', x: 'Un lapin, un hérisson et un renard veulent traverser la rivière. Le pont est vieux et il craque. « Je n’irai jamais ! Et si je tombais ? » dit le lapin, qui tremble des oreilles aux pattes. Le renard sourit. « Hérisson, passe le premier, dit-il. Je t’offrirai une pomme. » En vérité, le renard veut savoir si le pont est solide. Le hérisson a bien compris. Il a un peu peur, mais il avance, une patte après l’autre. Arrivé au bout, il appelle le lapin : « Viens, je te tiens la patte ! » Et tous les trois mangent la pomme du renard.',
    c: [['lapin', 'le lapin', 'peur', 0, 'Il tremble et ne veut pas passer.'], ['renard', 'le renard', 'ruse', 0, 'Il fait passer un autre en premier.'], ['hérisson', 'le hérisson', 'cour', 0, 'Il a peur, mais il avance.']] },
  { t: 'La grosse voix à la porte', x: 'La nuit, on frappe à la porte de l’étable. « Ouvrez, je suis votre cousine ! » dit une grosse voix. C’est le loup ! Le canard se cache sous la paille et ne bouge plus. La petite souris grimpe jusqu’au trou de la porte. Elle regarde le loup dans les yeux, puis elle redescend tout raconter. La chèvre réfléchit. « Chère cousine, crie-t-elle, le fermier et ses deux chiens dorment ici. Je les réveille et je vous ouvre ! » Il n’y a ni fermier ni chiens. Mais le loup part en courant, et on ne l’a plus jamais revu.',
    c: [['canard', 'le canard', 'peur', 0, 'Il se cache sous la paille.'], ['chèvre', 'la chèvre', 'ruse', 1, 'Elle invente un fermier et deux chiens.'], ['souris', 'la souris', 'cour', 1, 'Elle regarde le loup dans les yeux.']] },
  { t: 'La clochette de la grotte', x: 'Au fond de la grotte, quelque chose brille. « C’est un monstre ! » crie l’âne, et il se cache derrière un arbre. La grenouille prend une grande inspiration. « Je vais voir », dit-elle, et elle saute dans le noir. Elle revient avec une clochette en or. Le corbeau la trouve très belle. Il la veut pour lui tout seul. « Attention, dit-il, cette clochette porte malheur ! Donne-la-moi, je vais la jeter. » Mais la grenouille a vu ses yeux briller. « Merci, corbeau. Nous allons l’accrocher à l’arbre, pour tout le monde. » Et l’âne, lui, ne tremble plus.',
    c: [['âne', 'l’âne', 'peur', 0, 'Il se cache derrière un arbre.'], ['corbeau', 'le corbeau', 'ruse', 0, 'Il ment pour avoir la clochette.'], ['grenouille', 'la grenouille', 'cour', 1, 'Elle saute dans le noir.']] },
  { t: 'L’oiseau dans l’orage', x: 'L’orage gronde sur la forêt. Le gros ours se cache sous son lit, les pattes sur les oreilles. Dehors, un petit oiseau est tombé du nid. L’écureuil sort sous la pluie. Le vent le pousse, mais il prend l’oiseau sur son dos et grimpe dans l’arbre. Hélas, le nid est trop haut ! La souris a une idée. Elle crie à l’ours : « Viens vite, il y a du miel dehors ! » L’ours oublie sa peur et arrive. L’écureuil monte sur sa tête et pose l’oiseau dans le nid. « Et le miel ? » demande l’ours. « Demain ! » répond la souris en riant.',
    c: [['ours', 'l’ours', 'peur', 0, 'Il se cache sous son lit.'], ['souris', 'la souris', 'ruse', 1, 'Elle parle de miel pour faire sortir l’ours.'], ['écureuil', 'l’écureuil', 'cour', 0, 'Il sort sous l’orage.']] },
  { t: 'Le dragon de la fontaine', x: 'Un dragon s’est couché devant la fontaine du village. Personne ne peut plus prendre d’eau. Le boulanger ferme sa porte à clé et se cache derrière ses sacs de farine. Une petite fille s’avance jusqu’au dragon. Ses jambes tremblent, mais elle lui parle : « Monsieur, vous bloquez la fontaine. » « J’ai mal aux dents », gronde le dragon. Un lutin a tout entendu. « Dans la montagne, dit-il, il y a une neige magique pour les dents ! » La neige n’a rien de magique, mais le lutin sait que le froid fait du bien. Le dragon s’envole, et l’eau coule de nouveau pour tout le monde.',
    c: [['boulanger', 'le boulanger', 'peur', 0, 'Il ferme sa porte à clé.'], ['lutin', 'le lutin', 'ruse', 0, 'Il invente une neige magique.'], ['fille', 'la petite fille', 'cour', 1, 'Elle va parler au dragon.']] },
];

/* G1-887, clues and guesses (lesson 26): text, question, right, wrong, the words that tell it */
const INDICES = {
  a: [
    ['Papi a mis ses bottes. Il porte une canne à pêche.', 'Où va Papi ?', 'à la rivière', ['au marché', 'au cinéma'], 'bottes, canne à pêche'],
    ['Zoé a son écharpe et ses moufles. Elle sort la luge.', 'Où va Zoé ?', 'dans la neige', ['à la plage', 'dans son lit'], 'moufles, luge'],
    ['Papa ouvre son parapluie. Ses chaussures sont trempées.', 'Quel temps fait-il ?', 'Il pleut.', ['Il fait beau.', 'Il fait chaud.'], 'parapluie, trempées'],
    ['Malo souffle sept bougies. Tout le monde chante.', 'Que fête Malo ?', 'son anniversaire', ['Noël', 'la rentrée'], 'sept bougies'],
    ['Lina tousse. Elle a très chaud et reste au lit.', 'Comment va Lina ?', 'Elle est malade.', ['Elle est en colère.', 'Elle a faim.'], 'tousse, reste au lit'],
    ['Le chat a du lait sur les moustaches. Le bol est vide.', 'Qui a bu le lait ?', 'le chat', ['le bébé', 'la souris'], 'du lait sur les moustaches'],
    ['Adam compte jusqu’à dix, la tête contre le mur. Puis il cherche ses copains.', 'À quoi joue Adam ?', 'à cache-cache', ['au ballon', 'aux cartes'], 'compte, cherche'],
    ['Il fait noir dans la maison. Tout le monde dort.', 'Quand est-ce ?', 'la nuit', ['le matin', 'à midi'], 'noir, dort'],
    ['Rose a du savon sur les bras. L’eau coule.', 'Que fait Rose ?', 'Elle se lave.', ['Elle dort.', 'Elle mange.'], 'savon, l’eau coule'],
    ['Mamie pose sa valise dans la gare. Le train arrive.', 'Que va faire Mamie ?', 'prendre le train', ['prendre l’avion', 'faire un gâteau'], 'valise, gare'],
    ['Noé a mis un masque de lion. Sa sœur est une princesse.', 'Que se passe-t-il ?', 'C’est le carnaval.', ['C’est l’heure du bain.', 'C’est la rentrée.'], 'masque, princesse'],
    ['Tom cherche sous son lit. Il marche avec une seule chaussure.', 'Que cherche Tom ?', 'son autre chaussure', ['son ballon', 'son livre'], 'une seule chaussure']],
  b: [
    ['Jules pose sa fourchette. Son assiette est vide. « C’était très bon ! » dit-il.', 'Qu’a fait Jules ?', 'Il a mangé.', ['Il a dormi.', 'Il a nagé.'], 'fourchette, assiette vide, très bon'],
    ['Ce matin, tout est blanc dans la cour. Les enfants ont mis leurs bottes. Samir roule une grosse boule, puis une petite. Il ajoute une carotte et un vieux chapeau.', 'Que fait Samir ?', 'un bonhomme de neige', ['une salade', 'un gâteau'], 'blanc, grosse boule, carotte, chapeau'],
    ['Lou a une blouse blanche. Un petit garçon ouvre grand la bouche. « Tes dents sont très propres ! » dit Lou.', 'Qui est Lou ?', 'une dentiste', ['une maîtresse', 'une chanteuse'], 'blouse, bouche, dents'],
    ['Il fait très chaud. Nina a un chapeau et de la crème. Elle prend sa pelle et son seau. Puis elle court vers l’eau.', 'Où est Nina ?', 'à la plage', ['à l’école', 'à la ferme'], 'chaud, pelle, seau, eau'],
    ['Papi est assis au bord de la rivière. Il ne fait pas de bruit. Il regarde son fil dans l’eau. Soudain, le fil bouge !', 'Que fait Papi ?', 'Il pêche.', ['Il se lave.', 'Il jardine.'], 'rivière, son fil dans l’eau'],
    ['Dans la salle, il fait noir. Tout le monde se tait. Une grande image arrive sur le mur, puis la musique commence.', 'Où est-on ?', 'au cinéma', ['à la cantine', 'au marché'], 'il fait noir, une grande image'],
    ['Maman pose deux assiettes, deux verres et une carafe d’eau. Elle appelle Jules : « C’est prêt ! »', 'Où va Jules ?', 'à table', ['au lit', 'à l’école'], 'assiettes, verres, c’est prêt'],
    ['Le camion est rouge. Il roule très vite et sa sirène hurle. Au bout de la rue, une maison fume.', 'Où va le camion ?', 'vers le feu', ['au garage', 'à la mer'], 'rouge, sirène, une maison fume']],
  c: [
    { t: 'Le petit sac', x: 'Léo a mal dormi. Il regarde le petit sac posé près de la porte. Dedans, il y a son pyjama, sa brosse à dents et son lapin. « Mamie arrive ! » dit Papa. Léo court à la fenêtre. Une voiture rouge s’arrête. Mamie a une surprise sous le bras : une canne à pêche.', q: [['Que va faire Léo ?', 'Il va dormir chez Mamie.', ['Il va à l’école.', 'Il va chez le dentiste.'], 'sac, pyjama, brosse à dents, Mamie'], ['Pourquoi a-t-il mal dormi ?', 'Il pense à son départ.', ['Il a mal aux dents.', 'Il a faim.'], 'il regarde son sac, il court à la fenêtre'], ['Où vont-ils avec la surprise ?', 'à la rivière', ['au cinéma', 'au marché'], 'une canne à pêche']] },
    { t: 'Chut !', x: 'Dans la classe, tout le monde parle tout bas. Quand la maîtresse entre, Emma cache vite quelque chose. Sur le tableau, il y a des cœurs. Tom a des fleurs dans les bras. « Un, deux, trois… Bon anniversaire ! » La maîtresse rit et sort son mouchoir.', q: [['Que cache Emma ?', 'un cadeau', ['une souris', 'un livre'], 'anniversaire, cœurs, fleurs'], ['Qui fête son anniversaire ?', 'la maîtresse', ['Emma', 'la directrice'], 'les enfants se cachent d’elle'], ['Pourquoi sort-elle son mouchoir ?', 'Elle est très émue.', ['Elle est malade.', 'Elle est fâchée.'], 'elle rit et sort son mouchoir']] },
    { t: 'Le vent', x: 'Le vent souffle fort. Le petit bateau saute sur les vagues. Karim a mis sa veste orange. Il serre la main de sa mère. « On voit le port ! » dit-elle. Soudain, une grande tour s’allume, puis s’éteint. Karim respire enfin.', q: [['Où est Karim ?', 'sur la mer', ['dans un train', 'dans un parc'], 'bateau, vagues'], ['Comment est-il au début ?', 'Il a peur.', ['Il est fâché.', 'Il a faim.'], 'il serre la main de sa mère'], ['Pourquoi respire-t-il enfin ?', 'Le port est tout proche.', ['Le vent est plus fort.', 'Il a perdu sa veste.'], '« On voit le port ! »']] },
    { t: 'Sans bruit', x: 'Ce matin, Jade marche sans bruit. Elle pose une tasse, du pain et une rose sur un plateau. Un peu de confiture tombe sur le tapis. Elle ouvre doucement la porte de la chambre. « Bonne fête, Maman ! » Maman s’assoit dans son lit et rit.', q: [['Que prépare Jade ?', 'une surprise', ['sa valise', 'sa leçon'], 'un plateau, une rose, bonne fête'], ['Pourquoi marche-t-elle sans bruit ?', 'Maman dort encore.', ['Elle a mal au dos.', 'Le tapis est sale.'], 'la chambre, son lit'], ['Comment est Maman à la fin ?', 'Elle est heureuse.', ['Elle est fâchée.', 'Elle est triste.'], 'elle rit']] },
    { t: 'Dans la grange', x: 'Il est tard. Dans la grange, Papi reste près de la brebis. Elle se couche, se lève, se couche encore. Papi attend, une lampe à la main. Tout à coup, on entend un tout petit bruit : « Bê… » Papi rit tout bas. « Il est déjà debout ! » dit-il.', q: [['Qui fait « Bê… » ?', 'le petit de la brebis', ['le chat de Papi', 'la porte'], 'la brebis, un tout petit bruit'], ['Quand est-ce ?', 'la nuit', ['à midi', 'le matin'], 'il est tard, une lampe'], ['Comment est Papi à la fin ?', 'Il est heureux.', ['Il est fâché.', 'Il a peur.'], 'il rit tout bas']] }],
};

/* G1-739, ten lines and the proof (lesson 26): [question, right, wrong, line] */
const DIXLIGNES = [
  { t: 'Le chat et la boîte', l: ['Zoé trouve une grande boîte dans la cour.', 'Elle pose la boîte dans sa chambre.', 'Le chat Moka arrive sans bruit.', 'Hop ! Il saute dans la boîte.', 'Zoé le cherche sous le lit.', 'Elle entend un petit ronron.', 'Elle regarde dans la boîte.', 'Moka dort sur un pull.', 'Zoé dessine une porte sur la boîte.', 'Voilà la maison de Moka !'],
    q: [['Où Zoé trouve-t-elle la boîte ?', 'dans la cour', ['dans la rue', 'dans la cuisine'], 1], ['Qui saute dans la boîte ?', 'le chat', ['Zoé', 'le lapin'], 4], ['Où Zoé cherche-t-elle le chat ?', 'sous le lit', ['sur le mur', 'dans le jardin'], 5], ['Où dort Moka ?', 'sur un pull', ['sur le lit', 'sous une table'], 8], ['Que dessine Zoé ?', 'une porte', ['une souris', 'une fleur'], 9]],
    h: ['Pourquoi Zoé ne trouve-t-elle pas Moka ?', 'Il est dans la boîte.', ['Il dort sous le lit.', 'Il est dans la cour.'], 4, 'ligne 4 ou 8'] },
  { t: 'La graine de Tom', l: ['Tom plante une graine dans un pot.', 'Il pose le pot près de la fenêtre.', 'Il verse un peu d’eau.', 'Lundi, Tom ne voit que la terre.', 'Jeudi, une tige verte sort de terre.', 'Tom danse dans la cuisine !', 'La plante est de plus en plus haute.', 'Un matin, une fleur jaune s’ouvre.', 'Tom coupe la fleur avec des ciseaux.', 'Il l’offre à sa voisine, Rosa.'],
    q: [['Où est la graine de Tom ?', 'dans un pot', ['dans un verre', 'dans le jardin'], 1], ['Que verse Tom ?', 'de l’eau', ['du lait', 'du sable'], 3], ['Quand voit-il la tige verte ?', 'jeudi', ['lundi', 'dimanche'], 5], ['De quelle couleur est la fleur ?', 'jaune', ['rouge', 'bleue'], 8], ['Qui a la fleur à la fin ?', 'Rosa', ['Tom', 'la maîtresse'], 10]],
    h: ['Pourquoi Tom danse-t-il ?', 'La graine a poussé.', ['Il a très froid.', 'La fleur est jaune.'], 5] },
  { t: 'La dent de Nina', l: ['Nina a une dent qui bouge.', 'Elle la pousse avec sa langue.', 'À la cantine, elle croque une pomme.', 'Crac ! La dent tombe dans l’assiette.', 'Nina montre le trou à ses copains.', 'Elle garde la dent dans un mouchoir.', 'Le soir, elle la pose près de son lit.', '« La petite souris va venir », dit Papa.', 'Le matin, la dent a disparu.', 'À la place, il y a une pièce !'],
    q: [['Avec quoi Nina pousse-t-elle la dent ?', 'avec sa langue', ['avec son pouce', 'avec une pomme'], 2], ['Que croque Nina ?', 'une pomme', ['une carotte', 'un biscuit'], 3], ['Où la dent tombe-t-elle ?', 'dans l’assiette', ['dans la cour', 'dans son verre'], 4], ['Qui va venir, dit Papa ?', 'la petite souris', ['Mamie', 'le dentiste'], 8], ['Que trouve Nina le matin ?', 'une pièce', ['une autre dent', 'une pomme'], 10]],
    h: ['Pourquoi Nina a-t-elle un trou dans la bouche ?', 'Sa dent est tombée.', ['Elle a trop mangé.', 'Elle a faim.'], 4] },
  { t: 'Le gant perdu', l: ['Il neige sur les toits.', 'Un gant rouge est tombé dans la rue.', 'Une souris voit le gant.', '« Quelle jolie maison ! » dit-elle.', 'Elle entre dans le pouce.', 'Une autre souris arrive, toute gelée.', '« Entre, il y a de la place ! »', 'Ce soir-là, elles sont cinq dans le gant.', 'Dehors, le vent souffle.', 'Dans le gant, les cinq souris font la fête.'],
    q: [['De quelle couleur est le gant ?', 'rouge', ['vert', 'bleu'], 2], ['Pour la souris, qu’est-ce que le gant ?', 'une maison', ['un bateau', 'un chapeau'], 4], ['Où entre la souris ?', 'dans le pouce', ['dans un trou', 'dans une botte'], 5], ['Quel est le nombre de souris dans le gant ?', 'cinq', ['deux', 'dix'], 8], ['Que font les souris à la fin ?', 'la fête', ['la soupe', 'la course'], 10]],
    h: ['Pourquoi les souris sont-elles dans le gant ?', 'Dehors, il fait froid.', ['Un chat arrive.', 'Il est tard.'], 6, 'ligne 1, 6 ou 9'] },
  { t: 'Le château d’Adam', l: ['Sur la plage, Adam fait un château de sable.', 'Il ajoute une tour et une porte.', 'Sa sœur Lou apporte une plume.', '« C’est le drapeau ! » dit-elle.', 'Une vague arrive, puis une autre.', 'Adam creuse un fossé autour du château.', 'L’eau entre dans le fossé.', 'Le château reste debout !', 'Un crabe passe par la petite porte.', '« Voilà le roi ! » crie Lou.'],
    q: [['Où est Adam ?', 'sur la plage', ['dans la cour', 'au parc'], 1], ['À quoi sert la plume ?', 'C’est un drapeau.', ['C’est un stylo.', 'C’est un balai.'], 4], ['Que creuse Adam ?', 'un fossé', ['une route', 'un tunnel'], 6], ['Que fait le château ?', 'Il reste debout.', ['Il tombe.', 'Il flotte.'], 8], ['Qui passe par la porte ?', 'un crabe', ['une souris', 'Lou'], 9]],
    h: ['Pourquoi le château reste-t-il debout ?', 'L’eau va dans le fossé.', ['Il est en bois.', 'Il est sur un mur.'], 7] },
];

/* G1-747, a word I do not know (lesson 26): sentence, word, its syllables, meaning, wrong meanings */
const INCONNU = {
  w: [
    ['Dans la forêt, il y a une clairière : là, pas un arbre, on voit la lune.', 'clairière', 'clai-rière', 'un endroit sans arbres', ['une rivière claire', 'un petit chemin']],
    ['Il fait très froid, Léa grelotte.', 'grelotte', 'gre-lotte', 'Elle tremble.', ['Elle chante fort.', 'Elle a très faim.']],
    ['Le louveteau joue près de sa mère, la louve.', 'louveteau', 'lou-ve-teau', 'un petit loup', ['un petit couteau', 'un petit renard']],
    ['Vite, ton parapluie ! Il y a une averse.', 'averse', 'a-verse', 'de la pluie', ['du vent', 'de la fumée']],
    ['La fourmi est minuscule, on la voit à peine.', 'minuscule', 'mi-nus-cule', 'toute petite', ['très rapide', 'toute rouge']],
    ['Nous traversons le lac dans une barque.', 'barque', 'barque', 'un petit bateau', ['un petit train', 'une petite voiture']],
    ['Le chat dévore sa pâtée : en une minute, le bol est vide.', 'dévore', 'dé-vore', 'Il mange très vite.', ['Il joue avec son bol.', 'Il a soif.']],
    ['Rose bavarde avec Inès. « Chut ! » dit la maîtresse.', 'bavarde', 'ba-varde', 'Elle parle.', ['Elle dessine.', 'Elle dort.']],
    ['Le lièvre détale : en trois bonds, il a disparu.', 'détale', 'dé-tale', 'Il part très vite.', ['Il mange une carotte.', 'Il s’endort.']],
    ['Mon pull a un trou, Mamie le raccommode avec du fil.', 'raccommode', 'ra-cco-mmode', 'Elle le répare.', ['Elle le jette vite.', 'Elle le lave.']],
    ['Cette soupe est délicieuse, j’en veux encore !', 'délicieuse', 'dé-li-cieuse', 'très bonne', ['très froide', 'trop salée']],
    ['Maman est furieuse : elle crie et tape du pied.', 'furieuse', 'fu-rieuse', 'très en colère', ['très contente', 'très fatiguée']]],
  s: [['Je découpe le mot en syllabes.', 1], ['Je relis toute la phrase.', 1], ['Je cherche un petit mot que je connais.', 1], ['Je demande de l’aide.', 1], ['Je pense à un mot de la même famille.', 1], ['Je lis le mot jusqu’au bout.', 1], ['Je tourne la page.', 0], ['Je dis un mot au hasard.', 0], ['Je ferme le livre.', 0], ['Je regarde juste la première lettre.', 0], ['Je change le mot.', 0], ['J’attends sans rien faire.', 0]],
};

/* G1-886, this story reminds me of … (lesson 26) */
const LIENS = [
  { t: 'Le vélo de Sami', x: 'Sami a un vélo neuf. Ce matin, Papa retire les petites roues. Sami avance, tombe et repart. À midi, il roule tout seul !', v: 'Moi aussi, je suis tombé de vélo.', l: 'Dans mon livre, un ours apprend à faire du vélo.', f: 'J’ai vu un film sur une course de vélos.', o: ['J’aime les frites.', 'Demain, c’est jeudi.'] },
  { t: 'La nuit sous la tente', x: 'Cet été, Lou dort sous une tente. Elle entend un bruit. Qui est là ? C’est un hérisson ! Lou le regarde sans bruit. Il renifle l’herbe et repart dans le noir.', v: 'J’ai dormi sous une tente avec mes cousins.', l: 'Dans mon livre, un hérisson se perd la nuit.', f: 'J’ai vu un film sur les animaux de la nuit.', o: ['Ma chaise est cassée.', 'Papa a une montre.'] },
  { t: 'Le nouveau', x: 'Un nouveau arrive dans la classe. Il s’appelle Élio. Il ne parle pas. À la récré, Anna lui prête sa corde. Élio saute, une fois, dix fois. Il rit !', v: 'Un jour, j’étais nouveau, moi aussi.', l: 'Dans mon livre, un petit loup change d’école.', f: 'J’ai vu un film où un robot cherche des amis.', o: ['La soupe est chaude.', 'Il y a une tache sur le mur.'] },
  { t: 'Le gâteau tout noir', x: 'Jules fait un gâteau avec sa tante. Oh non, le gâteau est tout noir ! Tante Lise éclate de rire. Jules rit aussi. Puis ils font une salade de fruits.', v: 'Chez moi, une tarte a brûlé.', l: 'Dans mon livre, une sorcière rate sa soupe.', f: 'J’ai vu un film avec un cuistot très drôle.', o: ['Mon sac est vert.', 'Le train part à midi.'] },
  { t: 'Un chat a disparu', x: 'Le chat de Zoé a disparu. Elle colle des affiches dans la rue. Le soir, un voisin sonne à la porte. Il a le chat dans les bras ! Zoé pleure de joie.', v: 'Mon lapin s’est sauvé une fois.', l: 'J’ai lu un livre sur un chat des rues.', f: 'J’ai vu un film sur un renard perdu.', o: ['Il faut dix tomates.', 'Mes chaussures sont neuves.'] },
];

/* G2-651, words by category (members: words of the picture list; the page keeps those readable at lesson 26) */
const CATEGORIES = {
  n: 26,
  c: {
    'les fruits': ['banane', 'cerise', 'citron', 'fraise', 'framboise', 'poire', 'pomme', 'melon', 'pastèque', 'raisin'],
    'les vêtements': ['pull', 'manteau', 'robe', 'jupe', 'pantalon', 'chemise', 'veste', 'écharpe'],
    'les meubles': ['lit', 'table', 'chaise', 'armoire', 'canapé'],
    'les outils': ['marteau', 'pelle', 'râteau', 'pinceau', 'tournevis'],
    'les animaux': ['chat', 'lapin', 'mouton', 'tigre', 'poule', 'girafe', 'renard', 'tortue', 'singe'],
    'les véhicules': ['camion', 'train', 'vélo', 'voiture', 'tracteur', 'moto', 'avion', 'bus', 'fusée'],
    'les instruments de musique': ['guitare', 'piano', 'violon', 'flûte', 'tambour', 'trompette'],
    'la vaisselle': ['assiette', 'bol', 'verre', 'tasse', 'fourchette', 'couteau'],
    'le corps': ['main', 'pied', 'nez', 'bras', 'genou', 'coude', 'bouche'],
    'les fleurs': ['tulipe', 'rose', 'tournesol'],
  },
  never: [['les outils', 'la vaisselle'], ['les meubles', 'la vaisselle'], ['les animaux', 'le corps'], ['les fruits', 'les fleurs']],
};

/* G2-652, one word, two meanings (lesson 26): word, [picture, sentence] twice; riddles without pictures */
const DEUXSENS = {
  p: [
    ['baguette', ['bakery/baguette', 'Je croque dans la baguette toute chaude.'], ['accessories/wand', 'La fée lève sa baguette.']],
    ['glace', ['desserts and sweets/popsicle', 'Je lèche une glace à la fraise.'], ['around the house/mirror', 'Je me regarde dans la glace.']],
    ['éclair', ['weather/lightning', 'Un éclair traverse la nuit noire.'], ['bakery/eclair', 'Un éclair au chocolat, c’est bon !']],
    ['ballon', ['toys/balloon', 'Le ballon s’envole au bout de sa ficelle.'], ['toys/ball', 'Tom tape dans le ballon.']],
    ['grue', ['vehicles/crane', 'La grue soulève un mur.'], ['art:kranich', 'La grue a de longues pattes.']],
    ['pêche', ['fruits/peach', 'Cette pêche est sucrée.'], ['activities/fishing', 'Papi va à la pêche.']],
    ['étoile', ['shapes/star', 'Une étoile s’allume dans la nuit.'], ['ocean life/starfish', 'Cette étoile vit dans la mer.']],
    ['carte', ['camping/map', 'Cherche notre route sur la carte.'], ['toys/cards', 'Pose une carte rouge sur la table.']]],
  d: [
    ['souris', 'Elle adore le fromage.', 'Elle est posée près de l’ordinateur.'],
    ['avocat', 'C’est un fruit vert.', 'Il parle devant le juge.'],
    ['règle', 'Avec elle, je trace un trait droit.', 'Au jeu, on la respecte.'],
    ['pièce', 'Elle est ronde, on la glisse dans la tirelire.', 'La cuisine en est une, la chambre aussi.'],
    ['verre', 'Je bois de l’eau dedans.', 'La fenêtre est faite avec.'],
    ['langue', 'Elle est dans ta bouche.', 'Le français en est une.'],
    ['glace', 'Elle fond dans ma bouche.', 'Je me vois dedans.'],
    ['baguette', 'On l’achète à la boulangerie.', 'La fée la lève, et hop !']],
};

/* G1-786, read it three times (lesson 32): parts 1 to 3 are the levels; questions [q, right, wrong, part] */
const FLUENCE = [
  { t: 'La course de l’escargot', p: ['L’escargot Léon veut gagner une course. Le lièvre rit : « Toi ? Tu es trop lent ! » Le départ est donné. Le lièvre bondit et disparaît dans le bois. Léon avance doucement, sans s’arrêter.', 'À midi, le lièvre a chaud. Il s’allonge sous un arbre et s’endort.', 'Léon passe devant lui, très lentement. Quand le lièvre ouvre un œil, le soleil se couche déjà. Il court, il court… Trop tard ! Léon dort sur la ligne d’arrivée.'], q: [['Qui rit de Léon ?', 'le lièvre', ['le renard', 'la tortue'], 1], ['Comment avance Léon ?', 'doucement', ['en courant', 'en sautant'], 1], ['Que fait le lièvre à midi ?', 'Il s’endort.', ['Il mange.', 'Il nage.'], 2], ['Où est Léon à la fin ?', 'sur la ligne d’arrivée', ['sous l’arbre', 'chez lui'], 3]] },
  { t: 'Un éléphant au marché', p: ['Samedi matin, un éléphant entre au marché. Il porte un panier au bout de la trompe. « Bonjour, madame. Je voudrais cent bananes », dit-il. La marchande compte, compte et recompte.', 'Elle n’a plus une seule banane ! L’éléphant paie avec un sac de pièces. Il cherche ensuite un parapluie, mais ils sont tous trop petits.', 'Enfin, il s’arrête devant les fleurs. Il en respire une, doucement. Atchoum ! Toutes les tables s’envolent, et le marché est fini.'], q: [['Qu’achète l’éléphant ?', 'des bananes', ['des pommes', 'des carottes'], 1], ['Où porte-t-il son panier ?', 'au bout de la trompe', ['sur le dos', 'sur la tête'], 1], ['Comment sont les parapluies ?', 'trop petits', ['trop chers', 'tout troués'], 2], ['Que se passe-t-il à la fin ?', 'L’éléphant éternue.', ['Il pleut.', 'Il s’endort.'], 3]] },
  { t: 'La lettre de Lucie', p: ['Cher Papi, je suis à la montagne avec ma classe. Nous dormons dans un grand chalet en bois. Hier, nous avons marché jusqu’au lac. L’eau était si froide que Tom a crié !', 'J’ai vu une marmotte. Elle a sifflé, puis elle a plongé dans son trou.', 'Le soir, le maître joue de la guitare et nous chantons. J’ai perdu un gant, mais j’ai gagné aux cartes. Je reviens vendredi. Je t’embrasse très fort. Lucie'], q: [['Où est Lucie ?', 'à la montagne', ['à la mer', 'à la ferme'], 1], ['Qui a crié ?', 'Tom', ['Papi', 'le maître'], 1], ['Où est partie la marmotte ?', 'dans son trou', ['dans le lac', 'dans le chalet'], 2], ['Qu’a-t-elle perdu ?', 'un gant', ['une carte', 'sa guitare'], 3]] },
  { t: 'Le fantôme du grenier', p: ['Cette nuit, il y a un drôle de bruit au grenier. Toc, toc, toc ! « C’est un fantôme ! » dit Lucas. Sa sœur Alice prend une lampe. Ils montent l’escalier sur la pointe des pieds.', 'La porte grince. Dans un coin, quelque chose de blanc remue. Lucas ferme les yeux.', 'Alice éclate de rire. C’est une chouette, sous un vieux drap ! Alice ouvre la fenêtre. La chouette s’envole dans la nuit. « Bonne nuit, fantôme ! » dit Lucas.'], q: [['Où est le bruit ?', 'au grenier', ['à la cave', 'au jardin'], 1], ['Que prend Alice ?', 'une lampe', ['un balai', 'une corde'], 1], ['Que fait Lucas quand il voit du blanc ?', 'Il ferme les yeux.', ['Il crie.', 'Il court.'], 2], ['Qui fait le bruit ?', 'une chouette', ['un fantôme', 'une souris'], 3]] },
  { t: 'Le match du mercredi', p: ['Mercredi, les Bleus jouent contre les Verts. Nour est dans les buts. Elle porte de gros gants et une casquette. Le ballon arrive à toute vitesse. Nour saute… et elle l’arrête !', 'Sami prend le ballon et court tout droit. Il passe à Lola, qui tire. But !', 'À la fin, les deux équipes se disent merci. Puis tout le monde partage un énorme gâteau au chocolat. Même l’arbitre a deux parts !'], q: [['Où joue Nour ?', 'dans les buts', ['au milieu', 'sur le banc'], 1], ['Que porte Nour ?', 'des gants', ['des lunettes', 'un manteau'], 1], ['Qui marque le but ?', 'Lola', ['Sami', 'Nour'], 2], ['Qui a deux parts de gâteau ?', 'l’arbitre', ['Nour', 'Lola'], 3]] },
];

/* G1-708, a sentence for the picture (lesson 32): two pictures, start, verb, the last words, an example */
const IMAGE = [
  ['chat', 'tapis', 'Le chat', 'dort', 'sur le tapis', 'Le chat dort sur le tapis.'], ['souris', 'fromage', 'La souris', 'mange', 'le fromage', 'La souris mange le fromage.'], ['fermier', 'tracteur', 'Le fermier', 'conduit', 'le tracteur', 'Le fermier conduit le tracteur.'], ['singe', 'banane', 'Le singe', 'attrape', 'la banane', 'Le singe attrape la banane.'],
  ['abeille', 'fleur', 'L’abeille', 'vole', 'vers la fleur', 'L’abeille vole vers la fleur.'], ['chien', 'ballon', 'Le chien', 'cherche', 'le ballon', 'Le chien cherche le ballon.'], ['pompier', 'échelle', 'Le pompier', 'monte', 'sur l’échelle', 'Le pompier monte sur l’échelle.'], ['ours', 'miel', 'L’ours', 'adore', 'le miel', 'L’ours adore le miel.'],
  ['boulanger', 'pain', 'Le boulanger', 'prépare', 'le pain', 'Le boulanger prépare le pain.'], ['cheval', 'rivière', 'Le cheval', 'traverse', 'la rivière', 'Le cheval traverse la rivière.'], ['fantôme', 'maison', 'Le fantôme', 'habite', 'dans la maison', 'Le fantôme habite dans la maison.'],
];

/* G1-740, writing about myself (lesson 32) */
const MOI = {
  deb: ['J’aime', 'Je n’aime pas', 'Je sais', 'J’ai peur', 'À la récréation, je joue', 'Dans ma famille, il y a', 'Mon animal préféré est', 'Ma couleur préférée est', 'Le soir, j’aime', 'Je voudrais apprendre à', 'Avec mes copains, je'],
  ex: [
    { n: 'Inaya', l: ['Je m’appelle Inaya.', 'J’ai six ans.', 'J’aime la danse et les crêpes.', 'Je n’aime pas le bruit.', 'Je sais nager.'], q: [['Quel âge a Inaya ?', 'six ans', ['sept ans', 'cinq ans']], ['Que sait-elle faire ?', 'nager', ['lire l’heure', 'jouer du piano']]] },
    { n: 'Marius', l: ['Je m’appelle Marius.', 'J’ai sept ans.', 'J’aime le judo et les frites.', 'Je n’aime pas la pluie.', 'Je sais faire du vélo.'], q: [['Qu’est-ce que Marius n’aime pas ?', 'la pluie', ['les frites', 'le vélo']], ['Quel âge a Marius ?', 'sept ans', ['six ans', 'huit ans']]] },
    { n: 'Aya', l: ['Je m’appelle Aya.', 'J’ai six ans.', 'J’aime les chats et la peinture.', 'Je n’aime pas perdre au jeu.', 'Je sais siffler.'], q: [['Quel animal aime Aya ?', 'le chat', ['le chien', 'le lapin']], ['Que sait-elle faire ?', 'siffler', ['chanter', 'dessiner un cheval']]] },
    { n: 'Paul', l: ['Je m’appelle Paul.', 'J’ai six ans.', 'J’aime les dinosaures et la soupe.', 'Je n’aime pas les araignées.', 'Je sais lacer mes chaussures.'], q: [['Qu’est-ce que Paul aime ?', 'la soupe', ['les araignées', 'le fromage']], ['Que sait-il faire ?', 'lacer ses chaussures', ['nager', 'faire du ski']]] },
    { n: 'Lucie', l: ['Je m’appelle Lucie.', 'J’ai sept ans.', 'J’aime la musique et la plage.', 'Je n’aime pas me lever tôt.', 'Je sais jouer du tambour.'], q: [['De quoi Lucie joue-t-elle ?', 'du tambour', ['du piano', 'de la guitare']], ['Où aime-t-elle aller ?', 'à la plage', ['à la montagne', 'au marché']]] }],
};

/* G1-741, a list and a note (lesson 32) */
const LISTE = {
  l: [
    { t: 'le pique-nique', w: ['pain', 'fromage', 'tomate', 'pomme', 'banane'] }, { t: 'la soupe', w: ['carotte', 'champignon', 'chou', 'beurre', 'poireau'] }, { t: 'la fête d’anniversaire', w: ['gâteau', 'bougie', 'ballon', 'bonbon', 'cadeau'] },
    { t: 'la rentrée', w: ['cahier', 'stylo', 'gomme', 'règle', 'crayon'] }, { t: 'le petit déjeuner', w: ['lait', 'beurre', 'confiture', 'pain', 'bol'] }],
  m: [
    { l: ['Papa,', 'je suis au parc avec Mamie.', 'Je rentre à midi.', 'Bisous,', 'Lucie'], q: [['Qui a écrit ce mot ?', 'Lucie', ['Papa', 'Mamie']], ['Pour qui est ce mot ?', 'pour Papa', ['pour Lucie', 'pour Mamie']], ['Où est Lucie ?', 'au parc', ['à l’école', 'à la piscine']]] },
    { l: ['Maman,', 'il n’y a plus de lait.', 'Peux-tu en acheter ?', 'Merci !', 'Adam'], q: [['Qui a écrit ce mot ?', 'Adam', ['Maman', 'Papa']], ['Pour qui est ce mot ?', 'pour Maman', ['pour Adam', 'pour la voisine']], ['Que manque-t-il ?', 'du lait', ['du pain', 'du beurre']]] },
    { l: ['Mamie,', 'merci pour le livre.', 'Je l’ai déjà lu deux fois !', 'Je t’embrasse,', 'Zoé'], q: [['Qui a écrit ce mot ?', 'Zoé', ['Mamie', 'Papi']], ['Pour qui est ce mot ?', 'pour Mamie', ['pour Zoé', 'pour Maman']], ['Pourquoi écrit-elle ?', 'pour dire merci', ['pour inviter', 'pour demander un livre']]] },
    { l: ['Papi,', 'tes lunettes sont sur le piano.', 'Ne les cherche plus !', 'À demain,', 'Noé'], q: [['Qui a écrit ce mot ?', 'Noé', ['Papi', 'Tom']], ['Pour qui est ce mot ?', 'pour Papi', ['pour Noé', 'pour Mamie']], ['Où sont les lunettes ?', 'sur le piano', ['sur la table', 'dans la voiture']]] },
    { l: ['Nina,', 'je fête mes sept ans samedi.', 'Viens à trois heures !', 'À bientôt,', 'Léo'], q: [['Qui a écrit ce mot ?', 'Léo', ['Nina', 'Tom']], ['Pour qui est ce mot ?', 'pour Nina', ['pour Léo', 'pour la maîtresse']], ['Quand est la fête ?', 'samedi', ['dimanche', 'mercredi']]] }],
  s: ['Tu pars au marché avec Mamie. Papa dort encore. Écris un mot à Papa.', 'Il n’y a plus de pain. Écris un mot à un adulte de ta maison.', 'Mamie t’a offert un livre. Écris-lui un mot pour dire merci.', 'Tu as trouvé l’écharpe de ta cousine. Écris-lui un mot.', 'Ton copain est malade. Écris-lui un petit mot gentil.'],
  p: ['Bisous,', 'À bientôt,', 'Merci !', 'Je t’embrasse,', 'À demain,'],
};

/* G1-750, my story in three pictures (lesson 32): three sentences in order; pictures to start a story */
const TROIS = {
  h: [
    ['Le lapin trouve une clé dans la forêt.', 'Il ouvre la petite porte du vieux chêne.', 'Derrière la porte, ses amis crient : « Surprise ! »'], ['Un robot plante une graine.', 'Il l’arrose chaque matin.', 'La fleur est plus haute que lui !'],
    ['Le dragon a froid et il tousse.', 'Une fille lui tricote une longue écharpe.', 'Le dragon ne tousse plus.'], ['Le chat voit un gâteau sur la table.', 'Il saute et met une patte dedans.', 'Il a de la crème jusqu’aux oreilles.'],
    ['L’ours monte dans un petit bateau.', 'Le bateau se remplit d’eau.', 'L’ours rentre à la nage.'], ['Une étoile tombe dans le jardin.', 'Zoé la pose dans sa main.', 'Elle la lance très haut, et l’étoile repart.']],
  i: [['lapin', 'forêt', 'clé'], ['robot', 'jardin', 'fleur'], ['dragon', 'montagne', 'parapluie'], ['fille', 'plage', 'bouteille'], ['chat', 'cuisine', 'gâteau'], ['ours', 'lac', 'bateau'], ['fantôme', 'maison', 'lampe']],
};

/* G1-742, reread, correct, improve (lesson 32) */
const RELIRE = {
  s: ['Le chien court dans la neige.', 'Papa prépare le repas.', 'Ma sœur joue du piano.', 'Les enfants chantent très fort.', 'Le train part à midi.', 'Mon vélo est tout neuf.', 'La maîtresse lit une histoire.', 'Un oiseau vole au-dessus du toit.', 'Nous mangeons à la cantine.', 'La pluie tombe sur le jardin.', 'Le bébé dort dans son lit.'],
  t: [['Lina a un chaton', 'il s’appelle Pacha', 'il dort sur son oreiller'], ['Le soleil se lève', 'la poule sort du poulailler', 'elle cherche des graines'], ['Papi répare la barrière', 'je tiens les clous', 'nous sommes très forts'], ['Il neige ce matin', 'les enfants sont contents', 'ils font un gros bonhomme'], ['Samedi, nous allons au marché', 'maman achète des pommes', 'je porte le panier']],
  a: [['un', 'chat', 'gris', 1], ['une', 'robe', 'rouge', 1], ['un', 'ours', 'petit', 0], ['une', 'maison', 'grande', 0], ['un', 'ballon', 'vert', 1], ['un', 'chien', 'gros', 0], ['une', 'fleur', 'jaune', 1], ['une', 'chanson', 'jolie', 0], ['un', 'crayon', 'bleu', 1], ['une', 'histoire', 'belle', 0]],
  r: [
    { l: ['Le chat voit une souris.', 'Le chat saute.', 'Le chat tombe dans l’eau.'], n: 'Le chat', p: 'Il' }, { l: ['La poule a pondu un œuf.', 'La poule est fière.', 'La poule chante très fort.'], n: 'La poule', p: 'Elle' }, { l: ['Le loup a perdu ses lunettes.', 'Le loup ne voit rien.', 'Le loup dit bonjour à un arbre.'], n: 'Le loup', p: 'Il' },
    { l: ['La fille ouvre la boîte.', 'La fille trouve un chapeau.', 'La fille devient invisible.'], n: 'La fille', p: 'Elle' }, { l: ['Le robot fait la cuisine.', 'Le robot casse les œufs.', 'Le robot met du sel partout.'], n: 'Le robot', p: 'Il' }],
  adj: ['petit, petite', 'gros, grosse', 'joli, jolie', 'noir, noire', 'vieux, vieille', 'drôle'],
};

/* G1-692, poems to say by heart (lesson 32), written for these pages; lines in rhyming pairs */
const POEMES = [
  { t: 'Petite pluie', l: ['Petite pluie, petite pluie,', 'tu danses sur mon parapluie.', 'Tu fais des ronds dans le ruisseau,', 'tu donnes à boire aux oiseaux.', 'Tu chantes tout bas sur le toit,', 'et moi, je m’endors avec toi.'], v: ['doucement', 'en tapotant du bout des doigts sur la table'] },
  { t: 'Mon escargot', l: ['Mon escargot n’est pas pressé,', 'il met une heure pour traverser.', 'Il a sa maison sur le dos,', 'il n’a pas besoin de manteau.', 'Quand il rencontre une fourmi,', 'il la salue : « Bonjour, l’amie ! »'], v: ['lentement', 'en marchant avec les doigts'] },
  { t: 'Au marché', l: ['Au marché du samedi matin,', 'je goûte un grain de raisin.', 'Voici des pommes, voici des poires,', 'des radis roses dans un tiroir.', 'Papa achète un gros melon,', 'et moi, je croque un cornichon !'], v: ['joyeusement', 'en montrant les fruits'] },
  { t: 'La lune', l: ['La lune monte sans un bruit,', 'elle éclaire toute la nuit.', 'Le chat s’étire sur le mur,', 'le hibou compte les voitures.', 'Dans mon lit, je ferme les yeux,', 'et je rêve d’un pays bleu.'], v: ['tout bas', 'les mains sous la joue'] },
  { t: 'Dans ma classe', l: ['Dans ma classe, il y a des mots', 'qui sautent comme des crapauds.', 'Il y a des chiffres qui dansent,', 'un vieux poisson rouge qui pense.', 'Et quand sonne la récré,', 'on s’envole dans l’escalier !'], v: ['de plus en plus vite', 'en se levant à la fin'] },
];

/* G1-737, « Quoi de neuf ? » (lesson 32): an object, three sentences, one that does not belong */
const NEUF = [
  { w: 'coquillage', s: ['C’est un coquillage.', 'Je l’ai trouvé sur la plage, cet été.', 'Il est lisse et il tient dans ma main.'], o: 'Ma sœur n’aime pas les frites.' },
  { w: 'montre', s: ['C’est une vieille montre.', 'Elle était à mon arrière-grand-père.', 'Elle est ronde et elle ne marche plus.'], o: 'Demain, nous avons piscine.' },
  { w: 'plume', s: ['C’est une plume d’oiseau.', 'Je l’ai trouvée au parc, sous un arbre.', 'Elle est légère et très douce.'], o: 'J’ai mangé des pâtes à midi.' },
  { w: 'médaille', s: ['C’est ma médaille de judo.', 'Je l’ai gagnée samedi, avec mon club.', 'Elle est ronde et elle brille.'], o: 'Mon chat dort toute la journée.' },
  { w: 'jumelles', s: ['Ce sont des jumelles.', 'Ma tante me les a prêtées.', 'Elles sont un peu lourdes.'], o: 'Il y a du riz à la cantine.' },
];
const NEUFQ = ['Qu’est-ce que c’est ?', 'D’où ça vient ?', 'Comment est-ce ?'];

/* G2-731, listen and comment (the talk is read aloud; the comments are read at lesson 32): aime / conseil / question */
const AVIS = [
  { n: 'Enzo', m: 'son chien', x: 'Bonjour ! Je vous présente mon chien. Il s’appelle Biscuit. Il a trois ans et il est tout noir. Le matin, il me réveille avec son nez froid. Il sait donner la patte. Hier, il a mangé ma chaussette ! Le soir, je le promène avec mon grand frère.', q: [['Quel âge a Biscuit ?', 'trois ans', ['six ans', 'dix ans']], ['Qu’est-ce que Biscuit a mangé ?', 'une chaussette', ['un gâteau', 'un livre']]], a: 'J’ai bien aimé l’histoire de la chaussette.', c: 'Je te conseille d’apporter une photo de Biscuit.', d: 'Où dort Biscuit, la nuit ?', w: ['Mon chien est mieux que le tien.', 'C’était nul.'] },
  { n: 'Lina', m: 'ses cailloux', x: 'Bonjour ! Voici ma collection de cailloux. J’en ai vingt dans une boîte à œufs. Le blanc vient de la rivière. Le noir vient d’un volcan, c’est ma marraine qui me l’a donné. Mon préféré est tout plat : il fait cinq ricochets sur le lac !', q: [['Où Lina range-t-elle ses cailloux ?', 'dans une boîte à œufs', ['dans un sac', 'dans sa poche']], ['Comment est son caillou préféré ?', 'plat', ['rond', 'pointu']]], a: 'J’ai bien aimé le caillou du volcan.', c: 'Je te conseille de faire passer la boîte.', d: 'Comment fait-on un ricochet ?', w: ['Des cailloux, c’est pour les bébés.', 'On s’ennuie.'] },
  { n: 'Yanis', m: 'sa visite à la caserne', x: 'Bonjour ! Mercredi, j’ai visité la caserne des pompiers avec mon oncle. J’ai mis un vrai casque, il était très lourd. J’ai vu la grande échelle. Elle monte plus haut que l’école ! Un pompier m’a dit qu’il dort parfois à la caserne.', q: [['Qu’est-ce que Yanis a mis sur sa tête ?', 'un casque', ['une casquette', 'un bonnet']], ['Avec qui était Yanis ?', 'avec son oncle', ['avec sa classe', 'avec Mamie']]], a: 'J’ai bien aimé quand tu as mis le casque.', c: 'Je te conseille de parler plus lentement.', d: 'Pourquoi le pompier dort-il à la caserne ?', w: ['Moi, je m’en moque.', 'Tu racontes mal.'] },
  { n: 'Rose', m: 'un livre', x: 'Bonjour ! J’ai choisi un album. Il s’appelle « La souris et la flaque ». Une petite souris veut décrocher la lune pour son frère. Elle empile des chaises, des livres et une girafe. À la fin, elle voit la lune dans une flaque d’eau. Les images sont bleues et belles.', q: [['Que veut la souris ?', 'la lune', ['un fromage', 'une étoile']], ['Où voit-elle la lune, à la fin ?', 'dans une flaque', ['dans un miroir', 'dans un livre']]], a: 'J’ai bien aimé le passage avec la girafe.', c: 'Je te conseille de nous montrer les images.', d: 'Comment s’appelle le frère de la souris ?', w: ['Ton livre est moche.', 'Je n’ai pas écouté.'] },
  { n: 'Tim', m: 'sa cocotte en papier', x: 'Bonjour ! Je vais vous montrer ma cocotte en papier. On prend une feuille carrée. On plie les quatre coins vers le milieu. On retourne, et on plie encore les quatre coins. Dedans, j’ai écrit des surprises : « Chante ! » ou « Saute trois fois ! »', q: [['Comment est la feuille ?', 'carrée', ['ronde', 'toute petite']], ['Combien de coins plie-t-on ?', 'quatre', ['deux', 'six']]], a: 'J’ai bien aimé les surprises.', c: 'Je te conseille de plier moins vite.', d: 'Qui t’a appris à plier la cocotte ?', w: ['Tout le monde sait faire ça.', 'Tu parles trop.'] },
];

/* G2-663, at the library (lesson 32): shelves, what a child looks for, made-up titles */
const BIBLI = {
  r: ['Contes', 'Documentaires', 'Poésies', 'Bandes dessinées'],
  e: [['Nina veut savoir comment vivent les baleines.', 1], ['Adam veut une histoire de roi et de dragon.', 0], ['Rose cherche un poème pour la fête.', 2], ['Tom aime les histoires avec des bulles.', 3], ['Inès veut apprendre comment vole un avion.', 1], ['Malo veut un livre qui commence par « Il était une fois ».', 0], ['Lou veut des textes avec des rimes.', 2], ['Sami cherche un livre sur les volcans.', 1], ['Jade veut une histoire en petites cases.', 3], ['Karim veut une histoire de loup et de sorcière.', 0], ['Zoé veut tout savoir sur les dinosaures.', 1], ['Paul cherche un petit texte qui rime sur la lune.', 2], ['Léa veut dire des vers à sa classe.', 2], ['Lina veut une histoire de fée et de château.', 0], ['Hugo veut des bulles à chaque page.', 3]],
  t: [['Le prince et les sept portes', 0], ['Le livre des volcans', 1], ['Mille rimes pour rire', 2], ['Les bulles de Zoé, tome 4', 3], ['La vie des abeilles', 1], ['Le roi et les trois dragons', 0], ['Poèmes de la pluie', 2], ['Le chat du métro, tome 2, en bulles', 3], ['Comment pousse une graine ?', 1], ['La princesse et le loup', 0], ['Cent comptines à chanter', 2], ['Les planètes', 1], ['L’ogre et les trois manteaux', 0], ['Kim et Zip : la bande dessinée', 3], ['Rimes et chansons du soir', 2], ['Ma première bande dessinée', 3]],
  a: ['Arnaud', 'Bernard', 'Costa', 'Diallo', 'Faure', 'Garcia', 'Henry', 'Lopez', 'Martin', 'Naji', 'Petit', 'Roux', 'Simon', 'Traoré', 'Vidal'],
  g: [['Je tourne les pages doucement.', 1], ['J’écris dans le livre.', 0], ['Je rends le livre à temps.', 1], ['Je plie le coin de la page.', 0], ['Je parle tout bas.', 1], ['Je remets le livre à sa place.', 1], ['Je mange une tartine en lisant.', 0], ['Je crie mon histoire dans la salle.', 0]],
};

/* G2-665, my reading notebook (lesson 32): a filled card and its questions; words to give an opinion */
const CARNET = {
  f: [
    { n: 'Léa', d: '12 mai', t: 'La fermière et le loup gourmand', p: 'un loup et une fermière', e: 4, a: 'J’ai aimé parce que le loup est drôle.', q: [['Qui est dans l’histoire ?', 'un loup', ['un ours', 'un roi']], ['Pourquoi Léa a-t-elle aimé ?', 'Le loup est drôle.', ['Les images sont belles.', 'L’histoire est courte.']]] },
    { n: 'Hugo', d: '3 juin', t: 'Le bateau dans la bouteille', p: 'un marin et son chat', e: 3, a: 'J’ai aimé parce qu’il y a une tempête.', q: [['Qui est dans l’histoire ?', 'un marin', ['un pompier', 'un lapin']], ['Pourquoi Hugo a-t-il aimé ?', 'Il y a une tempête.', ['Il y a un trésor.', 'Le chat parle.']]] },
    { n: 'Jade', d: '20 mars', t: 'La nuit du hérisson', p: 'un hérisson et une chouette', e: 5, a: 'J’ai aimé parce que les images sont belles.', q: [['Qui est dans l’histoire ?', 'une chouette', ['une souris', 'une sorcière']], ['Pourquoi Jade a-t-elle aimé ?', 'Les images sont belles.', ['L’histoire est triste.', 'Le livre est petit.']]] },
    { n: 'Karim', d: '8 avril', t: 'Un robot à la maison', p: 'un robot et deux enfants', e: 2, a: 'Je n’ai pas trop aimé parce que c’est long.', q: [['Qui est dans l’histoire ?', 'un robot', ['un dragon', 'un cheval']], ['Pourquoi Karim n’a-t-il pas trop aimé ?', 'C’est long.', ['Ça fait peur.', 'Il n’y a pas d’images.']]] },
    { n: 'Zoé', d: '15 mai', t: 'Mamie et le crocodile', p: 'une grand-mère et un crocodile', e: 5, a: 'J’ai aimé parce que Mamie n’a peur de rien.', q: [['Qui est dans l’histoire ?', 'un crocodile', ['un éléphant', 'un canard']], ['Pourquoi Zoé a-t-elle aimé ?', 'Mamie n’a peur de rien.', ['Le crocodile chante.', 'L’histoire se passe en été.']]] }],
  m: ['c’est drôle', 'c’est triste', 'ça fait peur', 'c’est beau', 'j’ai appris des choses', 'les images sont belles', 'il y a du suspense', 'le héros est gentil'],
};

const W = require('./fr-lit-1-imagier.js');
const cats = () => Object.fromEntries(Object.entries(CATEGORIES.c).map(([k, ws]) => [k, ws.filter((w) => (W.I || W)[w] && (W.I || W)[w].n <= CATEGORIES.n)]));
const READ = [
  [13, [ESPACES.a, ESPACES.b, ESPACES.c]],
  [19, [TYPES]],
  [26, [INDICES.a.map((x) => x.slice(0, 4)), INDICES.b.map((x) => x.slice(0, 4)), INDICES.c.map((x) => [x.t, x.x, x.q.map((y) => y.slice(0, 3))])]],
  [26, [DIXLIGNES.map((x) => [x.t, x.l, x.q.concat([x.h]).map((y) => y.slice(0, 3))])]],
  [26, [INCONNU.w.map((x) => [x[0], x[1], x[3], x[4]])]],
  [26, [LIENS]],
  [26, [Object.values(cats())]],
  [26, [DEUXSENS.p.map((x) => [x[0], x[1][1], x[2][1]]), DEUXSENS.d]],
  [32, [FLUENCE.map((x) => [x.t, x.p, x.q.map((y) => y.slice(0, 3))]), IMAGE, MOI, LISTE, TROIS, RELIRE, POEMES, NEUF, NEUFQ, AVIS.map((x) => [x.a, x.c, x.d, x.w, x.q]), BIBLI, CARNET]],
];
module.exports = { REGLES, LMP, ECOUTE, ESPACES, TYPES, TRAITS, CONTES, INDICES, DIXLIGNES, INCONNU, LIENS, CATEGORIES, cats, DEUXSENS, FLUENCE, IMAGE, MOI, LISTE, TROIS, RELIRE, POEMES, NEUF, NEUFQ, AVIS, BIBLI, CARNET, READ };

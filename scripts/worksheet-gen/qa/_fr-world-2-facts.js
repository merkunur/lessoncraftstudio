/**
 * _fr-world-2-facts.js: what is true on the pages of batch fr-world-2, question by question ("kind | heading": "words #picture":
 * "answer~wrong answers"), read one by one by the author apart from the banks (sources: SOURCES.md of the batch). The gate
 * verify-fr-world-2.js compares every page with it; a sentence that is not here has not been read and fails. What a table, a graph,
 * a balance, a robot or another drawing of the page decides is not here: the gate works it out itself.
 *   SEQ    the right order of the steps
 *   PLACE  where a letter must stand in the drawing for a thing ("level|thing": [x, y] as a share of the frame, looked at on the page)
 */
'use strict';
const FACTS = {
 "G2-063": {
  "ask|Cette mesure est-elle possible pour un élève de CE1 ? Coche la bonne.": {
   "La jambe de Léa mesure :": "60 cm~6 m",
   "La main de Léa mesure :": "13 cm~13 m",
   "La taille de Jeanne est de :": "126 cm~26 cm",
   "La taille d’Inès est de :": "1 m 20 cm~12 m",
   "Le bras d’Awa mesure :": "50 cm~5 cm",
   "Le petit doigt de Malo mesure :": "4 cm~40 cm",
   "Le pied de Karim mesure :": "20 cm~2 cm",
   "Le pouce de Noé a une largeur de :": "1 cm~1 m"
  },
  "cell|Voici les mesures de Malo. De combien a grandi chaque partie ?": {
   "la main / 13 cm / 14 cm → différence": "1 cm",
   "la taille / 124 cm / 128 cm → différence": "4 cm",
   "le pied / 19 cm / 20 cm → différence": "1 cm"
  },
  "tf|Vrai ou faux ? Coche.": {
   "Chaque enfant grandit à son rythme.": "vrai",
   "En un an, ma taille change plus que ma main.": "vrai",
   "Je compare mes mesures avec mes mesures d’avant.": "vrai",
   "Les enfants du même âge ont tous la même taille.": "faux",
   "Mon pied est plus petit que ma main.": "faux",
   "On grandit de cinquante centimètres par an.": "faux",
   "On mesure le pied du talon au bout de l’orteil.": "vrai",
   "Un pied d’enfant grandit de dix centimètres par an.": "faux"
  },
  "cell|Voici les mesures d’Inès. De combien a grandi chaque partie ?": {
   "la main / 12 cm / 13 cm → différence": "1 cm",
   "la taille / 121 cm / 125 cm → différence": "4 cm",
   "le pied / 18 cm / 19 cm → différence": "1 cm"
  },
  "cell|Voici les mesures de Noé. De combien a grandi chaque partie ?": {
   "la main / 14 cm / 15 cm → différence": "1 cm",
   "la taille / 126 cm / 130 cm → différence": "4 cm",
   "le pied / 20 cm / 21 cm → différence": "1 cm"
  },
  "cell|Voici les mesures d’Awa. De combien a grandi chaque partie ?": {
   "la main / 12 cm / 13 cm → différence": "1 cm",
   "la taille / 119 cm / 122 cm → différence": "3 cm",
   "le pied / 18 cm / 20 cm → différence": "2 cm"
  },
  "cell|Voici les mesures de Karim. De combien a grandi chaque partie ?": {
   "la main / 13 cm / 15 cm → différence": "2 cm",
   "la taille / 125 cm / 128 cm → différence": "3 cm",
   "le pied / 19 cm / 21 cm → différence": "2 cm"
  },
  "ask|Lis la courbe et réponds.": {
   "De combien de centimètres Awa a-t-elle grandi entre 4 et 6 ans ?": "15 cm~100 cm/35 cm",
   "De combien de centimètres Awa a-t-elle grandi entre 6 et 8 ans ?": "10 cm~125 cm/20 cm",
   "De combien de centimètres Jeanne a-t-elle grandi entre 4 et 6 ans ?": "10 cm~100 cm/30 cm",
   "De combien de centimètres Jeanne a-t-elle grandi entre 6 et 8 ans ?": "15 cm~125 cm/25 cm",
   "De combien de centimètres Karim a-t-il grandi entre 4 et 6 ans ?": "10 cm~105 cm/30 cm",
   "De combien de centimètres Karim a-t-il grandi entre 6 et 8 ans ?": "15 cm~130 cm/25 cm",
   "De combien de centimètres Léa a-t-elle grandi entre 4 et 6 ans ?": "15 cm~35 cm/95 cm",
   "De combien de centimètres Léa a-t-elle grandi entre 6 et 8 ans ?": "10 cm~120 cm/20 cm",
   "De combien de centimètres Malo a-t-il grandi entre 4 et 6 ans ?": "15 cm~105 cm/35 cm",
   "De combien de centimètres Malo a-t-il grandi entre 6 et 8 ans ?": "10 cm~130 cm/20 cm",
   "Pendant quelle année la courbe monte-t-elle le plus vite ?": "de 0 à 1 an~de 3 à 4 ans/de 7 à 8 ans",
   "Quelle est la taille de Jeanne à 1 an ?": "70 cm~100 cm/45 cm",
   "Quelle est la taille de Jeanne à 4 ans ?": "100 cm~115 cm/80 cm",
   "Quelle est la taille de Karim à 1 an ?": "75 cm~105 cm/50 cm",
   "Quelle est la taille de Karim à 4 ans ?": "105 cm~120 cm/85 cm",
   "Quelle est la taille de Léa à 1 an ?": "70 cm~100 cm/45 cm",
   "Quelle est la taille de Léa à 4 ans ?": "95 cm~110 cm/75 cm",
   "Quelle est la taille de Malo à 1 an ?": "75 cm~105 cm/50 cm",
   "Quelle est la taille de Malo à 4 ans ?": "105 cm~120 cm/85 cm",
   "Quelle est la taille d’Awa à 1 an ?": "75 cm~105 cm/50 cm",
   "Quelle est la taille d’Awa à 4 ans ?": "100 cm~115 cm/80 cm",
   "À quel âge Awa mesure-t-elle 115 cm ?": "6 ans~4 ans/8 ans",
   "À quel âge Jeanne mesure-t-elle 110 cm ?": "6 ans~4 ans/8 ans",
   "À quel âge Karim mesure-t-il 115 cm ?": "6 ans~4 ans/8 ans",
   "À quel âge Léa mesure-t-elle 110 cm ?": "6 ans~4 ans/8 ans",
   "À quel âge Malo mesure-t-il 120 cm ?": "6 ans~4 ans/8 ans"
  }
 },
 "G2-940": {
  "tf|Vrai ou faux ? Coche.": {
   "Une barre montre un nombre d’élèves.": "vrai",
   "Des élèves du même âge ont des pointures différentes.": "vrai",
   "Le graphique montre la taille des élèves en centimètres.": "faux",
   "Les nombres sous les barres sont des âges.": "faux"
  }
 },
 "G2-064": {
  "fill|Écris le nombre de dents.": {
   "en bas :": "10",
   "en haut :": "10",
   "en tout :": "20"
  },
  "match|Quel est le rôle de chaque dent ? Relie.": {
   "la canine, pointue #fr2-t-dcanine": "déchirer",
   "la molaire, large #fr2-t-dmolaire": "écraser",
   "l’incisive, plate #fr2-t-dincisive": "couper"
  },
  "ask|Lis le tableau et réponds.": {
   "Noé a 8 ans. Quelles dents va-t-il encore perdre ?": "les canines~les incisives du milieu",
   "Quand la dernière dent de lait tombe-t-elle, en général ?": "vers 12 ans~vers 20 ans/vers 7 ans",
   "Quelles dents tombent souvent en premier ?": "les incisives~les canines/les molaires",
   "Quelles dents tombent vers 7 ou 8 ans ?": "les incisives de côté~les canines/les molaires",
   "À 7 ans, les canines de lait sont en général :": "encore là~déjà tombées",
   "À 7 ans, quelles dents changent le plus souvent ?": "les incisives~les canines/les molaires"
  },
  "fill|Calcule.": {
   "8 incisives et 4 canines de lait, cela fait :": "12",
   "Léa a 20 dents de lait. Elle en a perdu 6. Il en reste :": "14",
   "Malo a 20 dents de lait. Il en a perdu 4. Il en reste :": "16",
   "Un adulte a 32 dents, un petit en a 20. Différence :": "12"
  }
 },
 "G2-065": {
  "tf|Vrai ou faux ? Coche.": {
   "La gencive est dure comme l’os.": "faux",
   "La racine est cachée sous la gencive.": "vrai",
   "L’émail est plus dur que tous les os.": "vrai",
   "L’émail se trouve au centre de la dent.": "faux",
   "On voit la couronne quand on ouvre la bouche.": "vrai",
   "Une dent est un os.": "faux",
   "Une carie se répare toute seule.": "faux",
   "Une dent est vivante à l’intérieur.": "vrai"
  },
  "match|Relie chaque partie à son rôle.": {
   "la couronne": "la partie que l’on voit dans la bouche",
   "la pulpe": "sentir le chaud, le froid et la douleur",
   "la racine": "tenir la dent dans l’os",
   "l’émail": "protéger la dent, c’est très dur"
  }
 },
 "G1-752": {
  "match|Que brosse l’enfant ? Relie.": {
   "#fr2-t-brdedans": "la face du côté de la langue",
   "#fr2-t-brdehors": "la face du côté de la joue",
   "#fr2-t-brdessus": "la face qui écrase la nourriture"
  },
  "tf|Est-ce un bon geste ? Coche.": {
   "Je brosse aussi les dents du fond.": "oui",
   "Je brosse doucement.": "oui",
   "Je brosse mes dents deux minutes.": "oui",
   "Je brosse mes dents le matin et le soir.": "oui",
   "Je garde la même brosse pendant trois ans.": "non",
   "Je mange un bonbon après le brossage du soir.": "non",
   "Je mets du dentifrice au fluor.": "oui",
   "Je prête ma brosse à dents à un camarade.": "non",
   "Je range ma brosse pleine de mousse.": "non",
   "J’avale le dentifrice.": "non"
  },
  "gap|Complète la méthode avec les mots.": {
   "Je brosse le dessus, le dehors et le ___.": "dedans",
   "Je me brosse les dents ___ fois par jour.": "deux",
   "Je vais de la ___ vers la dent.": "gencive",
   "J’utilise un dentifrice au ___.": "fluor",
   "Un brossage dure deux ___.": "minutes"
  }
 },
 "G1-011": {
  "cell|Fais une croix quand la classe a vu l’espèce.": {
   "la pie #birds 2/magpie → automne": "x",
   "la pie #birds 2/magpie → hiver": "x",
   "la pie #birds 2/magpie → printemps": "x",
   "la pie #birds 2/magpie → été": "x",
   "le merle #amsel → automne": "x",
   "le merle #amsel → hiver": "x",
   "le merle #amsel → printemps": "x",
   "le merle #amsel → été": "x",
   "le moineau #birds 2/sparrow → automne": "x",
   "le moineau #birds 2/sparrow → hiver": "x",
   "le moineau #birds 2/sparrow → printemps": "x",
   "le moineau #birds 2/sparrow → été": "x",
   "le papillon #insects and bugs/butterfly → automne": "vide",
   "le papillon #insects and bugs/butterfly → hiver": "vide",
   "le papillon #insects and bugs/butterfly → printemps": "x",
   "le papillon #insects and bugs/butterfly → été": "x",
   "le pissenlit fleuri #flowers/dandelion → automne": "vide",
   "le pissenlit fleuri #flowers/dandelion → hiver": "vide",
   "le pissenlit fleuri #flowers/dandelion → printemps": "x",
   "le pissenlit fleuri #flowers/dandelion → été": "x",
   "le rouge-gorge #birds 2/robin → automne": "x",
   "le rouge-gorge #birds 2/robin → hiver": "x",
   "le rouge-gorge #birds 2/robin → printemps": "x",
   "le rouge-gorge #birds 2/robin → été": "x",
   "l’abeille #honungsbi → automne": "x",
   "l’abeille #honungsbi → hiver": "vide",
   "l’abeille #honungsbi → printemps": "x",
   "l’abeille #honungsbi → été": "x",
   "l’escargot #fr1-om-escargotA → automne": "x",
   "l’escargot #fr1-om-escargotA → hiver": "vide",
   "l’escargot #fr1-om-escargotA → printemps": "x",
   "l’escargot #fr1-om-escargotA → été": "vide",
   "l’hirondelle #birds 2/swallow → automne": "vide",
   "l’hirondelle #birds 2/swallow → hiver": "vide",
   "l’hirondelle #birds 2/swallow → printemps": "x",
   "l’hirondelle #birds 2/swallow → été": "x"
  }
 },
 "G2-743": {
  "sort|Compte les pattes. Est-ce un insecte ?": {
   "la coccinelle #nyckelpiga-ovan": "six pattes : un insecte",
   "la fourmi #myra-ovan": "six pattes : un insecte",
   "la limace #snigel": "pas six pattes",
   "le bourdon #humla-ovan": "six pattes : un insecte",
   "le cloporte #fr1-om-cloporteA": "pas six pattes",
   "le papillon #fjaril-ovan": "six pattes : un insecte",
   "le ver de terre #forest creatures/earthworm": "pas six pattes",
   "l’araignée #spindel-ovan": "pas six pattes",
   "l’escargot #fr1-om-escargotA": "pas six pattes"
  },
  "sort|Combien de pattes ? Coche.": {
   "la coccinelle #nyckelpiga-ovan": "6 pattes",
   "la fourmi #myra-ovan": "6 pattes",
   "la limace #snigel": "aucune patte",
   "le bourdon #humla-ovan": "6 pattes",
   "le cloporte #fr1-om-cloporteA": "8 pattes ou plus",
   "le papillon #fjaril-ovan": "6 pattes",
   "le ver de terre #forest creatures/earthworm": "aucune patte",
   "l’araignée #spindel-ovan": "8 pattes ou plus",
   "l’escargot #fr1-om-escargotA": "aucune patte"
  },
  "gap|Complète la règle.": {
   "Un insecte a ___ pattes. L’araignée a … pattes : ce n’est pas un insecte.": "six",
   "Un insecte a … pattes. L’araignée a ___ pattes : ce n’est pas un insecte.": "huit"
  },
  "ask|Qui suis-je ? Coche.": {
   "Je n’ai ni pattes ni coquille. Je creuse des galeries dans le sol.": "le ver de terre~la fourmi/l’escargot",
   "Je n’ai pas de pattes. Je porte ma maison sur mon dos.": "l’escargot~la limace/le ver de terre",
   "J’ai huit pattes. Je tisse souvent une toile.": "l’araignée~la fourmi/le bourdon",
   "J’ai quatorze pattes. Je vis sous les pierres humides.": "le cloporte~la coccinelle/l’araignée",
   "J’ai six pattes et des ailes rouges à points noirs.": "la coccinelle~le cloporte/l’araignée",
   "J’ai six pattes et un corps poilu. Je vole de fleur en fleur.": "le bourdon~la limace/l’araignée",
   "J’ai six pattes. Je vis avec des milliers d’autres dans un grand nid.": "la fourmi~le cloporte/le ver de terre"
  },
  "fill|Mon observation": {
   "ses pattes :": "…",
   "son nom est :": "…"
  }
 },
 "G2-066": {
  "ask|Que montre l’expérience ?": {
   "Les cloportes préfèrent :": "le côté humide~le côté sec",
   "On les cherche plutôt :": "sous une pierre humide~sur un mur au soleil"
  },
  "tf|Vrai ou faux ? Coche.": {
   "Le cloporte pique les humains.": "faux",
   "Le cloporte a quatorze pattes.": "vrai",
   "Le cloporte aime le plein soleil.": "faux",
   "Le cloporte est un insecte.": "faux",
   "On attend sans bouger la boîte.": "vrai",
   "On relâche les cloportes après l’expérience.": "vrai"
  },
  "gap|Complète la conclusion.": {
   "Il y a plus de cloportes du côté ___.": "humide",
   "Le cloporte respire par des ___.": "branchies"
  },
  "ask|Réfléchis et réponds.": {
   "Pourquoi ne change-t-on qu’une chose à la fois ?": "pour bien comparer~pour aller plus vite",
   "Que change-t-on entre les deux côtés ?": "la lumière~la boîte/l’eau",
   "Que préfèrent les cloportes ?": "le côté sombre~le côté clair",
   "Qu’est-ce qui reste pareil des deux côtés ?": "l’humidité~la lumière/le nombre de cloportes"
  }
 },
 "G1-772": {
  "match|À qui est cette empreinte ? Relie.": {
   "#fr2-t-trchat": "le chat",
   "#fr2-t-trchevreuil": "le chevreuil",
   "#fr2-t-trlievre": "le lièvre",
   "#fr2-t-trmerle": "le merle",
   "#fr2-t-trrenard": "le renard",
   "le chat : quatre doigts ronds, sans griffes": "empreinte du chat",
   "le chevreuil : deux sabots fins et pointus": "empreinte du chevreuil",
   "le lièvre : deux longues pattes devant, deux petites derrière": "empreinte du lièvre",
   "le merle : trois doigts devant, un doigt derrière": "empreinte du merle",
   "le renard : quatre doigts et des griffes": "empreinte du renard",
   "le sanglier : deux gros sabots et deux petits points derrière": "empreinte du sanglier"
  },
  "tf|Regarde les empreintes et coche.": {
   "Le chat laisse la marque de ses griffes.": "faux",
   "Le chevreuil a des sabots.": "vrai",
   "Le lièvre a des sabots.": "faux",
   "Le merle a trois doigts devant.": "vrai",
   "Le renard laisse la marque de ses griffes.": "vrai",
   "Le renard et le lièvre laissent la même empreinte.": "faux"
  },
  "ask|Qui a laissé cet indice ?": {
   "Des fils fins brillent entre deux branches. #fr1-om-toile": "une araignée~un pic/une fourmi",
   "Il ne reste que l’axe de la pomme de pin et des écailles arrachées. #fr1-ox2-kottekorre": "un écureuil~un chevreuil/un merle",
   "La pomme de pin est abîmée à coups de bec. #fr1-ox2-kotthack": "un pic~un lièvre/un écureuil"
  },
  "ask|Lis les indices. Qui est passé par là ?": {
   "Deux longues traces devant, deux petites derrière. Des tiges sont coupées net.": "le lièvre~le merle/le sanglier",
   "Les sabots sont fins et pointus. L’écorce d’un jeune arbre est frottée.": "le chevreuil~le chat/le merle",
   "L’empreinte a quatre doigts et des griffes. Des plumes de poule sont tombées près du grillage.": "le renard~le chat/le chevreuil",
   "L’empreinte a trois doigts devant et un derrière. Un ver de terre a été tiré du sol.": "le merle~le lièvre/l’écureuil",
   "L’empreinte est ronde, sans griffes. Quelqu’un a dormi sur le muret, au soleil.": "le chat~le renard/le sanglier",
   "L’empreinte montre deux gros sabots et deux petits points derrière. La terre du champ est retournée.": "le sanglier~le lièvre/le renard"
  }
 },
 "G1-952": {
  "sort|Part-il en hiver ou reste-t-il ?": {
   "La mésange mange aussi des graines. #talgoxe": "il reste",
   "La pie mange un peu de tout. #birds 2/magpie": "il reste",
   "Le coucou mange surtout des chenilles. #kuckuck": "il part",
   "Le merle mange des baies en hiver. #amsel": "il reste",
   "Le moineau mange des graines et des miettes. #birds 2/sparrow": "il reste",
   "L’hirondelle ne mange que des insectes en vol. #birds 2/swallow": "il part"
  },
  "sort|En général, part-il en hiver ou reste-t-il ?": {
   "La cigogne #birds 2/stork": "il part",
   "La mésange charbonnière #talgoxe": "il reste",
   "La pie #birds 2/magpie": "il reste",
   "Le coucou #kuckuck": "il part",
   "Le merle #amsel": "il reste",
   "Le moineau #birds 2/sparrow": "il reste",
   "Le rouge-gorge #birds 2/robin": "il reste",
   "L’hirondelle #birds 2/swallow": "il part"
  },
  "gap|Complète le texte.": {
   "Elle revient au ___. Ce grand voyage s’appelle la ….": "printemps",
   "Elle revient au …. Ce grand voyage s’appelle la ___.": "migration",
   "En automne, l’hirondelle part vers l’___. En hiver, il n’y a presque plus d’… dans l’air.": "Afrique",
   "En automne, l’hirondelle part vers l’…. En hiver, il n’y a presque plus d’___ dans l’air.": "insectes"
  },
  "ask|Réponds d’après le texte.": {
   "Où passent-elles l’hiver ?": "en Afrique~au pôle Nord/en France",
   "Quand reviennent-elles ?": "au printemps~en automne/en hiver",
   "Que font les hirondelles avant de partir ?": "elles se rassemblent~elles font leur nid",
   "Quel désert traversent-elles ?": "le Sahara~la Méditerranée/l’Antarctique"
  }
 },
 "G1-753": {
  "sort|Que fait-il en hiver ?": {
   "La chauve-souris : elle reste suspendue dans une grotte, le corps froid, sans manger. #forest creatures/bat": "il hiberne",
   "Le hérisson : il dort profondément dans un tas de feuilles. Son corps devient froid. #forest creatures/hedgehog": "il hiberne",
   "Le loir : il dort plus de six mois, roulé en boule. Son cœur bat très lentement. #fr2-t-loir": "il hiberne",
   "Le merle : il cherche des baies dans les haies. #amsel": "il reste actif",
   "Le renard : il chasse les mulots, même dans la neige. #forest creatures/fox": "il reste actif",
   "L’écureuil : il sort chercher les noisettes qu’il a cachées en automne. #forest creatures/squirrel": "il reste actif"
  },
  "tf|Vrai ou faux ? Coche.": {
   "Le corps du loir devient très chaud.": "faux",
   "Le hérisson chasse dans la neige.": "faux",
   "Le renard a un poil plus épais en hiver.": "vrai",
   "Les oiseaux de chez nous hibernent.": "faux",
   "L’écureuil cache des noisettes en automne.": "vrai",
   "Un animal qui hiberne reste des semaines sans manger.": "vrai"
  },
  "sort|Que fait-il en hiver ? Coche.": {
   "La chauve-souris : elle reste suspendue dans une grotte, le corps froid, sans manger. #forest creatures/bat": "il hiberne",
   "La coccinelle : elle se serre contre d’autres, sous une écorce, sans bouger. #nyckelpiga-ovan": "il est engourdi",
   "La grenouille : elle ne bouge plus, au fond de la mare ou sous des feuilles. #forest creatures/frog": "il est engourdi",
   "Le hérisson : il dort profondément dans un tas de feuilles. Son corps devient froid. #forest creatures/hedgehog": "il hiberne",
   "Le loir : il dort plus de six mois, roulé en boule. Son cœur bat très lentement. #fr2-t-loir": "il hiberne",
   "Le merle : il cherche des baies dans les haies. #amsel": "il reste actif",
   "Le renard : il chasse les mulots, même dans la neige. #forest creatures/fox": "il reste actif",
   "L’écureuil : il sort chercher les noisettes qu’il a cachées en automne. #forest creatures/squirrel": "il reste actif"
  },
  "ask|Réponds d’après le texte.": {
   "Avec quoi construit-il son nid ?": "avec des feuilles~avec de la boue/avec des pierres",
   "Comment bat son cœur pendant l’hibernation ?": "très lentement~comme en été/très vite",
   "Que fait le hérisson en automne ?": "il mange beaucoup~il hiberne déjà/il part en Afrique",
   "Que mange-t-il pendant l’hibernation ?": "rien~des noisettes/des vers de terre"
  }
 },
 "G1-957": {
  "match|Relie chaque oiseau à sa description.": {
   "la mésange charbonnière #talgoxe": "tête noire, joues blanches, ventre jaune avec une bande noire",
   "la pie #birds 2/magpie": "noire et blanche, très longue queue",
   "la sittelle #notvacka": "dos gris-bleu, trait noir sur l’œil",
   "le merle noir #amsel": "tout noir, bec jaune-orange",
   "le moineau #birds 2/sparrow": "dos brun rayé, tache noire sous le bec",
   "le pinson #birds 2/finch": "tête gris-bleu, poitrine rose, barre blanche sur l’aile",
   "le rouge-gorge #birds 2/robin": "gorge et face orange"
  },
  "tf|Que met-on dans la mangeoire en hiver ?": {
   "de l’eau propre à côté": "oui",
   "des chips salées": "non",
   "des graines de tournesol": "oui",
   "des graines sans sel": "oui",
   "du lait": "non",
   "du pain": "non"
  }
 },
 "G2-857": {
  "match|À quoi sert son bec, sa trompe ou ses dents ? Relie.": {
   "La vache a de grosses molaires plates. #farm animals/cow": "écraser l’herbe",
   "Le canard a un bec large et plat. #anka-simmar": "filtrer l’eau et la vase",
   "Le héron a un long bec pointu. #fr2-t-heron": "attraper des poissons",
   "Le moineau a un bec court et épais. #birds 2/sparrow": "casser des graines",
   "Le papillon a une longue trompe. #insects and bugs/butterfly": "aspirer le nectar des fleurs",
   "Le renard a des canines pointues. #forest creatures/fox": "croquer des mulots et des mûres",
   "L’écureuil a de longues incisives. #forest creatures/squirrel": "ronger les noisettes",
   "L’épervier a un bec crochu. #birds 2/hawk": "arracher la viande avec le bec"
  },
  "gap|Complète avec les mots.": {
   "La trompe du papillon fonctionne comme une ___.": "paille",
   "Le bec du moineau fonctionne comme un ___.": "casse-noisette",
   "Le bec pointu du héron fonctionne comme une ___.": "pince"
  },
  "ask|Lis la description. Que mange cet animal ?": {
   "Il a des canines pointues et des griffes.": "des petits animaux~de l’herbe/du nectar",
   "Sa bouche est une trompe qui s’enroule.": "du nectar~des noisettes/des poissons",
   "Ses incisives sont longues et poussent toute sa vie.": "des écorces et des graines~des poissons/du nectar",
   "Ses molaires sont larges et plates. Il mâche longtemps.": "de l’herbe~des mulots/des poissons",
   "Son bec est court, épais et très solide.": "des graines~des poissons/du nectar",
   "Son bec est long et fin. Il l’enfonce dans la vase.": "des vers~de l’herbe/des noisettes"
  }
 },
 "G2-067": {
  "match|Relie chaque organe à son sens.": {
   "la langue du veau #farm animals/calf": "le goût",
   "le nez du chien #animals/dog": "l’odorat",
   "les gros yeux de la libellule #insects and bugs/dragonfly": "la vue",
   "les moustaches du chat #animals/cat": "le toucher",
   "les oreilles du hibou #forest creatures/owl": "l’ouïe"
  },
  "ask|Quel sens l’animal utilise-t-il ?": {
   "Avec ses antennes, le papillon trouve une fleur parfumée. #insects and bugs/butterfly": "l’odorat~la vue/l’ouïe",
   "Dans la nuit noire, le hibou entend un mulot bouger sous les feuilles. #forest creatures/owl": "l’ouïe~le goût/l’odorat",
   "Dans le noir, les moustaches du chat frôlent les bords du trou. #animals/cat": "le toucher~le goût/l’ouïe",
   "La libellule repère un moucheron en plein vol. #insects and bugs/dragonfly": "la vue~le toucher/l’odorat",
   "Le chien suit la piste d’un lapin qui n’est plus là. #animals/dog": "l’odorat~la vue/le goût",
   "Le lapin dresse les oreilles : une branche a craqué. #animals/rabbit": "l’ouïe~le goût/le toucher",
   "L’abeille se dirige vers une fleur bleue parmi des fleurs blanches. #honungsbi": "la vue~le goût/l’ouïe",
   "L’escargot avance, heurte une pierre et rentre ses tentacules. #fr1-om-escargotA": "le toucher~la vue/l’ouïe"
  },
  "ask|Avec quel organe ? Lis et coche.": {
   "La couleuvre sort de sa bouche un organe fin et fourchu. Il attrape les odeurs de l’air.": "la langue~le nez/les oreilles",
   "Le chat passe dans un trou étroit sans rien voir. Il sent les bords de chaque côté.": "les moustaches~la queue/les oreilles",
   "Le hibou tourne la tête vers un petit bruit dans l’herbe.": "les oreilles~le bec/les ailes",
   "Le papillon de nuit sent l’odeur d’une femelle à plusieurs centaines de mètres.": "les antennes~les pattes/les yeux",
   "L’aigle voit bouger une souris depuis le ciel.": "les yeux~le bec/les serres",
   "L’escargot tâte le sol devant lui avant d’avancer.": "les tentacules~la coquille/les yeux"
  }
 },
 "G2-068": {
  "sort|Que trouve-t-il ? Coche.": {
   "La chenille grignote une feuille de chou. #insects and bugs/caterpillar": "de la nourriture",
   "La chouette dort dans le trou d’un vieil arbre. #fr2-t-arbrecreux": "un abri",
   "Le crapaud dort sous une souche. #padda": "un abri",
   "Le hibou attrape un mulot pour ses petits. #forest creatures/owl": "de la nourriture",
   "Le hérisson passe la journée sous la haie. #forest creatures/hedgehog": "un abri",
   "Le merle avale les fruits du sureau. #amsel": "de la nourriture",
   "Le merle fait son nid dans le lierre. #fr2-t-lierre": "un abri",
   "L’abeille boit le nectar d’une fleur. #honungsbi": "de la nourriture"
  },
  "sort|Que trouve l’un chez l’autre ? Coche.": {
   "La chenille grignote une feuille de chou. #insects and bugs/caterpillar": "nourriture",
   "La chouette dort dans le trou d’un vieil arbre. #fr2-t-arbrecreux": "abri",
   "Le crapaud dort sous une souche. #padda": "abri",
   "Le fruit de la bardane s’accroche au poil du renard. #forest creatures/fox": "transport",
   "Le gland voyage loin du chêne dans le bec du geai. #fr1-om-gland": "transport",
   "Le hibou attrape un mulot pour ses petits. #forest creatures/owl": "nourriture",
   "Le hérisson passe la journée sous la haie. #forest creatures/hedgehog": "abri",
   "Le merle avale les fruits du sureau. #amsel": "nourriture",
   "Le merle fait son nid dans le lierre. #fr2-t-lierre": "abri",
   "Les ennemis du poisson-clown ont peur de l’anémone. #ocean life/clownfish": "protection",
   "Les fourmis éloignent les coccinelles des pucerons. #rosier-pucerons": "protection",
   "L’abeille boit le nectar d’une fleur. #honungsbi": "nourriture"
  },
  "cell|Écris la relation : nourriture, abri ou transport.": {
   "la chenille / Elle grignote les feuilles. → relation": "nourriture",
   "la mésange / Elle élève ses petits dans un trou. → relation": "abri",
   "le geai / Grâce à lui, les glands voyagent loin de l’arbre. → relation": "transport",
   "le mulot / Il ronge les glands. → relation": "nourriture",
   "le sanglier / Il mange les glands tombés. → relation": "nourriture",
   "l’écureuil / Il dort dans un trou du tronc. → relation": "abri"
  }
 },
 "G2-601": {
  "tf|Vrai ou faux ? Coche.": {
   "Le pollen est une poudre.": "vrai",
   "L’abeille trouve du miel dans la fleur.": "faux",
   "L’abeille boit le nectar des fleurs.": "vrai",
   "L’abeille mange les pétales.": "faux",
   "L’abeille transporte du pollen.": "vrai",
   "Sans abeilles, les fleurs donnent plus de fruits.": "faux"
  },
  "gap|Complète le texte.": {
   "Dans le fruit, il y a des ___. Sans les …, beaucoup de fleurs ne donnent pas de fruit.": "graines",
   "Dans le fruit, il y a des …. Sans les ___, beaucoup de fleurs ne donnent pas de fruit.": "insectes",
   "L’abeille cherche du ___ au fond de la fleur : c’est sa ….": "nectar",
   "L’abeille cherche du … au fond de la fleur : c’est sa ___.": "nourriture"
  },
  "ask|Réponds.": {
   "Combien de visites la classe a-t-elle faites ?": "trois~dix/une",
   "Dans l’expérience, le pinceau joue le rôle de :": "l’abeille~la fleur/la graine",
   "La poudre joue le rôle :": "du pollen~de l’eau/du nectar",
   "Que prouve la poudre rouge dans la fleur bleue ?": "la poudre a voyagé~il a plu/la fleur est malade",
   "Quelle fleur le pinceau touche-t-il en premier ?": "la fleur rouge~la fleur bleue",
   "Sans insectes, un pommier donnerait :": "très peu de pommes~plus de pommes"
  }
 },
 "G2-595": {
  "tf|Vrai ou faux ? Coche.": {
   "Dans le réfrigérateur, le glaçon fond lentement.": "vrai",
   "Au soleil, un glaçon met une journée à fondre.": "faux",
   "Le glaçon sur la table a fondu en premier.": "faux",
   "Les quatre glaçons avaient des tailles différentes.": "faux",
   "Plus il fait chaud, plus le glaçon fond vite.": "vrai",
   "Un glaçon fondu devient de l’eau.": "vrai"
  },
  "ask|Lis le relevé et réponds.": {
   "Après 20 minutes, comment est le glaçon au soleil ?": "à moitié fondu~entier/fondu",
   "Après 40 minutes, comment est le glaçon sur la table ?": "à moitié fondu~entier/fondu",
   "Combien de glaçons sont entiers après 10 minutes ?": "3~1/4",
   "Combien de glaçons sont tout à fait fondus après 40 minutes ?": "2~1/4",
   "Où le glaçon a-t-il fondu en premier ?": "près du radiateur~dehors/sur la table",
   "Où le glaçon est-il encore entier après 40 minutes ?": "dans le réfrigérateur~dehors/sur la table"
  },
  "gap|Complète la conclusion.": {
   "Quand il fait ___, le glaçon fond en peu de temps. Au congélateur, il ne fond pas : il reste ….": "chaud",
   "Quand il fait …, le glaçon fond en peu de temps. Au congélateur, il ne fond pas : il reste ___.": "solide"
  },
  "ask|Réponds.": {
   "Que fait l’écharpe ?": "elle protège de la chaleur~elle chauffe/elle mouille",
   "Quel glaçon a fondu le plus lentement ?": "celui dans l’écharpe~celui à l’air",
   "Qu’est-ce qui change entre les deux glaçons ?": "l’écharpe~la table/la taille",
   "Qu’est-ce qui doit rester pareil ?": "la taille du glaçon~la forme de l’assiette"
  }
 },
 "G2-596": {
  "sort|Solide ou liquide ? Coche.": {
   "la bougie éteinte #fr1-ox2-stearinfast": "solide",
   "la flaque gelée #fr2-z-flaquegelee": "solide",
   "la tablette de chocolat #fr1-ox2-chokladfast": "solide",
   "le beurre dans la poêle chaude #fr2-t-poele": "liquide",
   "le beurre qui sort du réfrigérateur #fr1-ox2-smorfast": "solide",
   "le chocolat fondu #fr1-ox2-chokladsmalt": "liquide",
   "le glaçon #fr2-z-fonte": "solide",
   "le jus de raisin #fr1-om-jusraisin": "liquide",
   "l’eau dans le verre #fr1-om-eau": "liquide"
  },
  "sort|Que se passe-t-il ? Coche.": {
   "Au soleil, le bonhomme de neige fond. #fr2-z-fontebh": "fusion",
   "La cire qui a coulé redevient dure. #fr1-ox2-stearinfast": "solidification",
   "La flaque gèle pendant la nuit. #fr2-z-flaquegelee": "solidification",
   "Le beurre fond dans la poêle. #fr2-t-poele": "fusion",
   "Le chocolat fond au-dessus de l’eau chaude. #fr1-ox2-chokladsmalt": "fusion",
   "Le chocolat fondu durcit au froid. #fr1-ox2-chokladfast": "solidification",
   "Le glaçon devient de l’eau. #fr2-z3-fonte": "fusion",
   "L’eau du bac devient des glaçons. #fr2-z-bacglacons": "solidification"
  },
  "gap|Complète.": {
   "Quand la glace fond, l’eau passe de l’état ___ à l’état …. L’eau gèle à ….": "solide",
   "Quand la glace fond, l’eau passe de l’état … à l’état ___. L’eau gèle à ….": "liquide",
   "Quand la glace fond, l’eau passe de l’état … à l’état …. L’eau gèle à ___.": "0 °C"
  },
  "cell|Le journal de la flaque": {
   "Jeudi matin / moins de 0 °C → la flaque est…": "gelée",
   "Jeudi à midi / 9 °C → la flaque est…": "liquide",
   "Lundi soir / moins de 0 °C → la flaque est…": "gelée",
   "Lundi à midi / 6 °C → la flaque est…": "liquide",
   "Mardi matin / moins de 0 °C → la flaque est…": "gelée",
   "Mardi à midi / 6 °C → la flaque est…": "liquide",
   "Mercredi matin / moins de 0 °C → la flaque est…": "gelée",
   "Mercredi à midi / 9 °C → la flaque est…": "liquide"
  },
  "ask|Réponds.": {
   "Il fait 6 °C. La glace de la flaque :": "fond~reste gelée",
   "La flaque gelée redevient liquide. C’est :": "une fusion~une solidification",
   "La flaque passe de liquide à gelée. C’est :": "une solidification~une fusion",
   "Le chocolat fondu refroidit. Il redevient :": "solide~liquide"
  }
 },
 "G2-597": {
  "sort|Peut-on revenir en arrière ?": {
   "La cire a coulé. #fr1-ox2-stearinsmalt": "oui, on peut",
   "La pâte a cuit : c’est un gâteau. #At the Supermarket/cake": "non",
   "Le beurre a fondu dans la poêle. #fr2-t-poele": "oui, on peut",
   "Le chocolat a fondu. #fr1-ox2-chokladsmalt": "oui, on peut",
   "Le glaçon a fondu. #fr2-z4-fonte": "oui, on peut",
   "Le maïs a éclaté. #At the Supermarket/popcorn": "non",
   "Le pain a grillé. #breakfast/toast": "non",
   "L’eau a gelé dans le bac. #fr2-z-bacglacons": "oui, on peut",
   "L’œuf a cuit dans la poêle. #breakfast/fried_egg": "non"
  },
  "gap|Complète la règle.": {
   "Quand un aliment a ___ ou quand un papier a …, on ne peut pas.": "cuit",
   "Quand un aliment a … ou quand un papier a ___, on ne peut pas.": "brûlé",
   "Quand une matière fond ou ___, on peut revenir en arrière.": "gèle"
  },
  "ask|Peut-on revenir en arrière ?": {
   "Awa laisse son chocolat près du radiateur. Elle le met au frais.": "oui, il redevient dur~non, il reste mou",
   "Inès fait griller du pain. Elle le met au réfrigérateur.": "non, il reste grillé~oui, il redevient mou",
   "Karim oublie une glace au soleil. Il la remet au congélateur.": "oui, elle durcit~non, elle reste liquide",
   "La maîtresse brûle un petit papier. Il reste de la cendre.": "non~oui, avec de l’eau",
   "L’eau du seau a gelé dehors. On rentre le seau dans la classe.": "oui, la glace fond~non, elle reste gelée",
   "Papa casse un œuf dans la poêle chaude. Puis la poêle refroidit.": "non, l’œuf reste cuit~oui, il redevient cru"
  }
 },
 "G2-069": {
  "tf|Vrai ou faux ? Coche.": {
   "L’eau gèle à 10 degrés.": "faux",
   "La glace monte plus haut que le trait.": "vrai",
   "La glace prend plus de place que l’eau.": "vrai",
   "La masse est restée la même.": "vrai",
   "Le flacon était bien fermé.": "vrai",
   "L’eau devient plus lourde quand elle gèle.": "faux",
   "On a ajouté de l’eau pendant la nuit.": "faux",
   "On a pesé deux flacons différents.": "faux"
  },
  "gap|Complète la conclusion.": {
   "Avant et après, la balance montre … grammes : la ___ n’a pas changé.": "masse",
   "La glace dépasse le trait : elle prend plus de ___.": "place"
  },
  "ask|Réponds.": {
   "Jusqu’où remplir le flacon ?": "aux trois quarts~jusqu’en haut",
   "Le flacon pèse 120 g avec l’eau. Avec la glace, il pèse :": "120 g~140 g",
   "Le flacon pèse 150 g avec l’eau. Avec la glace, il pèse :": "150 g~170 g",
   "Le flacon pèse 180 g avec l’eau. Avec la glace, il pèse :": "180 g~200 g",
   "Le flacon pèse 200 g avec l’eau. Avec la glace, il pèse :": "200 g~220 g",
   "Le flacon pèse 250 g avec l’eau. Avec la glace, il pèse :": "250 g~270 g",
   "Pourquoi essuie-t-on le givre avant de peser ?": "il ajouterait de la masse~il ferait fondre la glace",
   "Pourquoi la bouteille pleine se fend-elle ?": "la glace prend plus de place~la glace est plus lourde"
  }
 },
 "G2-691": {
  "sort|Se dissout-elle dans l’eau ?": {
   "Le riz : on voit encore tous les grains. #fr2-z-c-riz": "elle ne se dissout pas",
   "Le sable : les grains sont au fond. #fr2-z-c-sable": "elle ne se dissout pas",
   "Le sel : l’eau est claire, les grains ont disparu. #fr2-z-c-sel": "elle se dissout",
   "Le sirop : toute l’eau devient rouge. #fr2-z-s-grenadine": "elle se dissout",
   "Le sucre : après vingt tours, on ne voit plus rien. #fr2-z-c-sucre": "elle se dissout",
   "Les lentilles : elles tombent, on les voit toutes. #linsen": "elle ne se dissout pas",
   "L’huile : elle fait une couche au-dessus. #At the Supermarket/oil": "elle ne se dissout pas"
  },
  "sort|Que devient la matière ? Coche.": {
   "Le sable est posé sous l’eau. #fr2-z-c-sable": "elle va au fond",
   "Le sel a disparu dans l’eau claire. #fr2-z-c-sel": "elle se dissout",
   "Le sirop colore toute l’eau en rouge. #fr2-z-s-grenadine": "elle se dissout",
   "Les grains de riz sont tombés. #fr2-z-c-riz": "elle va au fond",
   "L’huile flotte sur l’eau. #At the Supermarket/oil": "elle reste au-dessus",
   "On ne voit plus aucun grain de sucre. #fr2-z-c-sucre": "elle se dissout"
  },
  "gap|Complète.": {
   "Le sel se ___. On ne le voit plus, mais il est … dans l’eau. Le sable, lui, reste ….": "dissout",
   "Le sel se …. On ne le voit plus, mais il est ___ dans l’eau. Le sable, lui, reste ….": "encore",
   "Le sel se …. On ne le voit plus, mais il est … dans l’eau. Le sable, lui, reste ___.": "visible"
  },
  "ask|Réponds.": {
   "L’eau du verre s’évapore. Que reste-t-il au fond ?": "du sucre~rien",
   "Où est le sucre ?": "dans l’eau~dans l’air",
   "Que prouve la balance ?": "le sucre est encore là~le sucre a disparu"
  }
 },
 "G2-682": {
  "ask|Réponds.": {
   "Dans les bulles, il y a :": "de l’air~de l’eau",
   "Dans l’essai 1, qu’est-ce qui empêche l’eau d’entrer ?": "l’air~le mouchoir/le verre",
   "Dans l’essai 2, les bulles contiennent :": "l’air du verre~de l’eau/du mouchoir",
   "Dans l’essai 3, le mouchoir sera :": "mouillé~sec",
   "Dans quel essai l’air reste-t-il dans le verre ?": "l’essai 1~l’essai 2/l’essai 3",
   "Le verre est droit. Le mouchoir est :": "sec~mouillé",
   "Le verre penche. L’eau :": "entre dans le verre~sort de la bassine",
   "Pour garder le mouchoir sec, on enfonce le verre :": "bien droit~penché",
   "Quand le verre penche, le mouchoir va être :": "mouillé~sec",
   "Un verre vide est plein :": "d’air~de rien"
  },
  "gap|Complète.": {
   "Le mouchoir est resté ___. L’eau n’est pas entrée, car le verre était plein d’….": "sec",
   "Le mouchoir est resté …. L’eau n’est pas entrée, car le verre était plein d’___.": "air",
   "L’air est invisible, mais il prend de la ___.": "place"
  },
  "tf|Vrai ou faux ? Coche.": {
   "L’air est plus lourd que l’eau.": "faux",
   "Les bulles sont faites d’eau.": "faux",
   "Quand le verre penche, l’air sort en bulles.": "vrai",
   "Un verre vide contient de l’air.": "vrai"
  }
 },
 "G2-070": {
  "ask|Regarde les gobelets dans l’eau.": {
   "Où est l’air au début ? #fr2-t-air1": "dans le gobelet de gauche~dans le gobelet de droite",
   "Où est l’air à la fin ? #fr2-t-air4": "dans le gobelet de droite~dans le gobelet de gauche",
   "Que voit-on monter dans l’eau ? #fr2-t-air2": "des bulles d’air~des gouttes d’huile"
  },
  "tf|Vrai ou faux ? Coche.": {
   "Un gobelet posé sur la table est sans air.": "faux",
   "L’air a une couleur bleue.": "faux",
   "L’air monte dans l’eau.": "vrai",
   "L’air prend de la place.": "vrai",
   "L’air pèse plus lourd que l’eau.": "faux",
   "Une bulle est pleine d’air.": "vrai"
  },
  "gap|Complète la conclusion.": {
   "Les bulles d’___ montent dans le gobelet du haut. L’… descend.": "air",
   "Les bulles d’… montent dans le gobelet du haut. L’___ descend.": "eau",
   "L’air prend la ___ de l’eau. L’air est une matière ….": "place",
   "L’air prend la … de l’eau. L’air est une matière ___.": "invisible"
  },
  "ask|Compare et réponds.": {
   "Dans quelle seringue le piston avance-t-il beaucoup ?": "celle avec de l’air~celle avec de l’eau",
   "Que se passe-t-il quand on lâche le piston, avec l’air ?": "il revient~il reste enfoncé",
   "Qu’est-ce qui se laisse comprimer ?": "l’air~l’eau",
   "Y a-t-il moins d’air dans la seringue quand on pousse ?": "non, il est plus serré~oui, il a disparu"
  }
 },
 "G2-071": {
  "ask|Lis la flèche rouge. D’où vient le vent ?": {
   "#fr2-t-girE": "de l’est~du nord/du sud",
   "#fr2-t-girN": "du nord~de l’est/du sud",
   "#fr2-t-girO": "de l’ouest~de l’est/du nord",
   "#fr2-t-girS": "du sud~de l’est/du nord"
  },
  "fill|Écris d’où vient le vent chaque jour.": {
   "le vent vient #fr2-t-girE": "de l’est",
   "le vent vient #fr2-t-girN": "du nord",
   "le vent vient #fr2-t-girO": "de l’ouest",
   "le vent vient #fr2-t-girS": "du sud"
  },
  "tf|Vrai ou faux ? Coche.": {
   "Les arbres fabriquent le vent en bougeant.": "faux",
   "La girouette mesure la force du vent.": "faux",
   "Le vent est de l’air qui se déplace.": "vrai",
   "Les nuages poussent le vent.": "faux",
   "On place le nord avec une boussole.": "vrai",
   "Un vent du nord vient du nord.": "vrai"
  },
  "ask|Réponds.": {
   "Avec quoi place-t-on le nord ?": "une boussole~une montre/une règle",
   "Le vent souffle du nord vers le sud. La flèche montre :": "le nord~le sud/l’est",
   "Le vent vient de l’ouest. Où va-t-il ?": "vers l’est~vers le nord/vers l’ouest",
   "Quelle girouette se tourne bien face au vent ?": "la girouette A~la girouette B",
   "Sur quoi le vent pousse-t-il le plus ?": "sur la grande surface~sur la pointe/sur le crayon"
  }
 },
 "G2-900": {
  "sort|Est-ce que cela salit l’air ?": {
   "des panneaux solaires sur un toit #solaranlage": "non",
   "un bateau à voile #vehicles/sailboat": "non",
   "un camion qui attend, moteur allumé #vehicles/truck": "oui",
   "un feu de charbon #kohle": "oui",
   "un trajet en planche à roulettes #vehicles/skateboard": "non",
   "un trajet à vélo #vehicles/bicycle": "non",
   "une bougie qui fume #fr2-z-bougie": "oui",
   "une promenade à cheval #farm animals/horse": "non",
   "une rue pleine de voitures #strasse-mit-abgasen": "oui",
   "une éolienne qui tourne #windrad": "non"
  },
  "ask|Quel choix garde l’air plus propre ?": {
   "Il y a un tas de feuilles dans le jardin.": "on fait du compost~on brûle les feuilles",
   "La classe sent le renfermé.": "on ouvre les fenêtres~on met du parfum",
   "On a fait du ménage avec un produit fort.": "on aère la pièce~on ferme tout",
   "Papa attend devant la gare.": "il coupe le moteur~il laisse tourner le moteur",
   "Tu vas à l’école, à dix minutes de chez toi.": "à pied~en voiture",
   "Une route est très chargée.": "on marche dans une rue calme~on marche au bord de la route"
  },
  "gap|Complète.": {
   "On ouvre les ___ au moins … minutes par jour, même en ….": "fenêtres",
   "On ouvre les … au moins ___ minutes par jour, même en ….": "dix",
   "On ouvre les … au moins … minutes par jour, même en ___.": "hiver"
  },
  "ask|Lis le tableau.": {
   "Ce jour-là, que fait la classe ?": "elle choisit un jeu calme~elle court longtemps"
  }
 },
 "G2-072": {
  "sort|L’objet a-t-il besoin d’électricité ?": {
   "la bougie #fr2-z-bougie": "non",
   "la brouette #fr2-z-brouette": "non",
   "la lampe #furniture/lamp": "oui",
   "la tablette #fr2-z-tablette": "oui",
   "la télévision #platt-tv": "oui",
   "le balai #fr2-z-av-balai": "non",
   "le batteur #kitchen tools/mixer": "oui",
   "le fouet #kitchen tools/whisk": "non",
   "le réfrigérateur #around the house/fridge": "oui",
   "le vélo #vehicles/bicycle": "non",
   "les ciseaux #classroom/scissors": "non",
   "l’aspirateur #dammsugare": "oui"
  },
  "match|Relie les objets qui servent au même besoin.": {
   "la bougie #fr2-z-bougie": "la lampe",
   "le balai #fr2-z-av-balai": "l’aspirateur",
   "le fouet #kitchen tools/whisk": "le batteur",
   "le vélo #vehicles/bicycle": "le vélo à assistance électrique"
  },
  "gap|Complète.": {
   "Avec le batteur, on va plus ___. Avec la lampe, on a de la lumière sans ….": "vite",
   "Avec le batteur, on va plus …. Avec la lampe, on a de la lumière sans ___.": "flamme",
   "Mais sans ___, le batteur et la lampe ne marchent plus.": "courant"
  },
  "sort|C’est la panne de courant. Est-ce que cela marche encore ?": {
   "balayer avec un balai #fr2-z-av-balai": "oui",
   "battre des œufs au fouet #kitchen tools/whisk": "oui",
   "cuire un gâteau au four électrique #around the house/oven": "non",
   "faire griller du pain #around the house/toaster": "non",
   "laver le linge en machine #waschmaschine-voll": "non",
   "lire près de la fenêtre #fr2-z-livrebebe": "oui",
   "passer l’aspirateur branché #dammsugare": "non",
   "éclairer avec une lampe à pile #fr1-ox2-ficklampa": "oui"
  }
 },
 "G2-073": {
  "sort|Pile ou prise de courant ? Coche.": {
   "la lampe de poche #fr1-ox2-ficklampa": "pile",
   "la télécommande #around the house/remote_control": "pile",
   "la télévision #platt-tv": "prise",
   "le four #around the house/oven": "prise",
   "le grille-pain #around the house/toaster": "prise",
   "le lave-linge #waschmaschine-voll": "prise",
   "le réfrigérateur #around the house/fridge": "prise",
   "l’horloge du mur #around the house/clock": "pile"
  },
  "tf|Vrai ou faux ? Coche.": {
   "On fait nos expériences avec des piles.": "vrai",
   "On peut toucher les trous d’une prise.": "faux",
   "Une batterie se recharge.": "vrai",
   "Une pile usée va dans la poubelle.": "faux"
  },
  "sort|D’où vient le courant ? Coche.": {
   "la lampe de poche #fr1-ox2-ficklampa": "une pile",
   "la tablette #fr2-z-tablette": "une batterie",
   "la télécommande #around the house/remote_control": "une pile",
   "la télévision #platt-tv": "la prise",
   "le four #around the house/oven": "la prise",
   "le grille-pain #around the house/toaster": "la prise",
   "le lave-linge #waschmaschine-voll": "la prise",
   "le réfrigérateur #around the house/fridge": "la prise",
   "le téléphone portable #fr1-om-smartphone": "une batterie",
   "le vélo électrique #e-bike": "une batterie",
   "l’horloge du mur #around the house/clock": "une pile"
  },
  "gap|Complète.": {
   "Une pile vide se ___. Une batterie vide se ….": "change",
   "Une pile vide se …. Une batterie vide se ___.": "recharge"
  },
  "ask|Coche la bonne réponse.": {
   "Avec quoi fait-on les expériences en classe ?": "une pile~une prise",
   "Combien de volts donne une prise ?": "230 volts~4,5 volts",
   "La batterie de la tablette est vide. Que fait-on ?": "on la recharge~on la jette",
   "La télécommande ne marche plus. Que vérifie-t-on d’abord ?": "la pile~la prise",
   "Où rapporte-t-on les piles usées ?": "dans un bac du magasin~à la poubelle",
   "Ta petite sœur a avalé une pile bouton. Que fais-tu ?": "je préviens vite un adulte~j’attends demain"
  }
 },
 "G3-723": {
  "ask|L’ampoule s’allume-t-elle ? Coche.": {
   "Suis le chemin du courant. #fr2-t-ci-coupe": "non~oui",
   "Suis le chemin du courant. #fr2-t-ci-croise-e": "oui~non",
   "Suis le chemin du courant. #fr2-t-ci-direct-e": "oui~non",
   "Suis le chemin du courant. #fr2-t-ci-ferme-e": "oui~non",
   "Suis le chemin du courant. #fr2-t-ci-fermeint-e": "oui~non",
   "Suis le chemin du courant. #fr2-t-ci-lamplot": "non~oui",
   "Suis le chemin du courant. #fr2-t-ci-manque": "non~oui",
   "Suis le chemin du courant. #fr2-t-ci-ouvert": "non~oui"
  },
  "gap|Complète.": {
   "Quand le circuit est ___, le courant passe et l’ampoule brille.": "fermé"
  },
  "sort|Coche : circuit fermé ou circuit ouvert ?": {
   "Il n’y a qu’un seul fil. #fr2-t-ci-manque": "circuit ouvert",
   "La lame de l’interrupteur est levée. #fr2-t-ci-ouvert": "circuit ouvert",
   "La lame de l’interrupteur touche les deux bornes. #fr2-t-ci-fermeint-e": "circuit fermé",
   "Le culot touche une lame, le fil relie le plot à l’autre. #fr2-t-ci-unfil-e": "circuit fermé",
   "Le fil touche le verre de l’ampoule. #fr2-t-ci-verre": "circuit ouvert",
   "Les deux fils arrivent du même côté du support. #fr2-t-ci-memecote": "circuit ouvert",
   "Les deux fils partent de la même lame. #fr2-t-ci-memeborne": "circuit ouvert",
   "Les deux fils se croisent, mais ils arrivent aux deux bornes. #fr2-t-ci-croise-e": "circuit fermé",
   "L’ampoule est dévissée. #fr2-t-ci-devissee": "circuit ouvert",
   "L’ampoule ne touche qu’une seule lame. #fr2-t-ci-lamplot": "circuit ouvert",
   "Un fil est coupé. #fr2-t-ci-coupe": "circuit ouvert",
   "Un fil part de chaque lame et va au support. #fr2-t-ci-ferme-e": "circuit fermé",
   "Une lame touche le culot, l’autre touche le plot. #fr2-t-ci-direct-e": "circuit fermé"
  },
  "ask|Pourquoi l’ampoule ne s’allume-t-elle pas ?": {
   "#fr2-t-ci-coupe": "un fil est coupé~l’ampoule est dévissée",
   "#fr2-t-ci-devissee": "l’ampoule est dévissée~les fils sont sur la même lame",
   "#fr2-t-ci-lamplot": "une lame ne touche rien~un fil est coupé",
   "#fr2-t-ci-manque": "il manque un fil~l’ampoule est dévissée",
   "#fr2-t-ci-memeborne": "les fils sont sur la même lame~un fil est coupé",
   "#fr2-t-ci-memecote": "les fils arrivent du même côté~l’ampoule est dévissée",
   "#fr2-t-ci-ouvert": "l’interrupteur est ouvert~un fil est coupé",
   "#fr2-t-ci-verre": "le fil touche le verre~l’interrupteur est ouvert"
  }
 },
 "G2-074": {
  "ask|Regarde le test et coche.": {
   "On met la clé en fer entre les pinces : l’ampoule brille. #fr2-z-clefer": "conducteur~isolant",
   "On met la cuillère en métal entre les pinces : l’ampoule brille. #fr2-t-cuillere": "conducteur~isolant",
   "On met la gomme entre les pinces : rien ne se passe. #classroom/eraser": "isolant~conducteur",
   "On met la règle en plastique entre les pinces : rien ne se passe. #plastiklineal": "isolant~conducteur",
   "On met le cube en bois entre les pinces : rien ne se passe. #fr2-z-cubebois": "isolant~conducteur",
   "On met le fil de laine entre les pinces : rien ne se passe. #wollfaden": "isolant~conducteur",
   "On met le papier d’aluminium entre les pinces : l’ampoule brille. #alufolie": "conducteur~isolant",
   "On met le trombone entre les pinces : l’ampoule brille. #bueroklammer": "conducteur~isolant",
   "On met le verre entre les pinces : rien ne se passe. #fr1-om-verre": "isolant~conducteur",
   "On met les clous en acier entre les pinces : l’ampoule brille. #fr1-ox2-spikar": "conducteur~isolant"
  },
  "cell|Prévois, puis teste.": {
   "la clé en fer #fr2-z-clefer → conducteur": "x",
   "la clé en fer #fr2-z-clefer → isolant": "vide",
   "la cuillère en bois #fr2-z-cuillerebois → conducteur": "vide",
   "la cuillère en bois #fr2-z-cuillerebois → isolant": "x",
   "la cuillère en métal #fr2-t-cuillere → conducteur": "x",
   "la cuillère en métal #fr2-t-cuillere → isolant": "vide",
   "la gomme #classroom/eraser → conducteur": "vide",
   "la gomme #classroom/eraser → isolant": "x",
   "la pièce de monnaie #fr2-t-piece → conducteur": "x",
   "la pièce de monnaie #fr2-t-piece → isolant": "vide",
   "la règle en plastique #plastiklineal → conducteur": "vide",
   "la règle en plastique #plastiklineal → isolant": "x",
   "le cube en bois #fr2-z-cubebois → conducteur": "vide",
   "le cube en bois #fr2-z-cubebois → isolant": "x",
   "le fil de laine #wollfaden → conducteur": "vide",
   "le fil de laine #wollfaden → isolant": "x",
   "le papier d’aluminium #alufolie → conducteur": "x",
   "le papier d’aluminium #alufolie → isolant": "vide",
   "le trombone #bueroklammer → conducteur": "x",
   "le trombone #bueroklammer → isolant": "vide",
   "le verre #fr1-om-verre → conducteur": "vide",
   "le verre #fr1-om-verre → isolant": "x",
   "les clous en acier #fr1-ox2-spikar → conducteur": "x",
   "les clous en acier #fr1-ox2-spikar → isolant": "vide"
  },
  "gap|Écris la règle.": {
   "Les objets en ___ laissent passer le courant. Le bois et le … sont des isolants.": "métal",
   "Les objets en … laissent passer le courant. Le bois et le ___ sont des isolants.": "plastique"
  },
  "ask|Quelle partie laisse passer le courant ?": {
   "le crayon à papier #classroom/pencil": "la mine~le bois",
   "le fil électrique #fr2-t-filpinces": "le cuivre au milieu~le plastique autour",
   "le tournevis #tools/screwdriver": "la tige en acier~le manche en plastique",
   "les ciseaux d’école #classroom/scissors": "les lames~les anneaux en plastique"
  },
  "gap|Complète.": {
   "Les pinces sont en métal : c’est un ___. Le plastique du fil est un ….": "conducteur",
   "Les pinces sont en métal : c’est un …. Le plastique du fil est un ___.": "isolant"
  }
 },
 "G2-075": {
  "match|Relie chaque composant à son rôle.": {
   "la pile #fr2-t-pileplate": "fournir le courant",
   "le socle #fr2-t-socle": "empêcher le lampadaire de tomber",
   "le tube de carton #fr2-t-tubecarton": "porter l’ampoule en haut",
   "les fils #fr2-t-filpinces": "relier les composants",
   "l’ampoule #fr2-z-ampoule": "éclairer",
   "l’interrupteur #fr2-t-interouvert": "commander : allumé ou éteint"
  }
 },
 "G3-724": {
  "sort|Est-ce dangereux ?": {
   "allumer une lampe de poche #fr1-ox2-ficklampa": "non",
   "appuyer sur l’interrupteur avec les mains sèches #furniture/lamp": "non",
   "brancher beaucoup d’appareils sur la même multiprise #fr2-t-multiprise": "oui, danger",
   "lire sur une tablette débranchée #fr2-z-tablette": "non",
   "mettre un objet dans une prise #fr2-z-prise": "oui, danger",
   "toucher un appareil branché avec les mains mouillées #fr2-z-robinet": "oui, danger",
   "toucher un fil abîmé #fr2-t-filabime": "oui, danger",
   "utiliser une télécommande #around the house/remote_control": "non"
  },
  "match|Relie chaque danger à son explication.": {
   "l’eau près d’un appareil branché #fr2-z-robinet": "l’eau du robinet laisse passer le courant",
   "un cerf-volant près des lignes #toys/kite": "risque de toucher les fils électriques",
   "un fil abîmé #fr2-t-filabime": "le cuivre n’est plus protégé par le plastique",
   "un objet dans la prise #fr2-z-prise": "le courant passe dans l’objet, puis dans le corps",
   "une multiprise trop chargée #fr2-t-multiprise": "risque de chauffer et de prendre feu"
  },
  "tf|Est-ce la bonne règle ? Coche.": {
   "On peut poser la radio branchée au bord du bain.": "non",
   "On touche l’interrupteur avec les mains mouillées.": "non",
   "Pour débrancher, on tire sur la fiche, pas sur le fil.": "oui",
   "Un adulte change l’ampoule, courant coupé.": "oui",
   "Un enfant prévient un adulte quand une prise est cassée.": "oui",
   "Un fil abîmé se répare avec du ruban.": "non"
  },
  "ask|Que faut-il faire ? Coche.": {
   "De l’eau coule près de la multiprise.": "je m’éloigne et j’appelle un adulte~j’essuie tout de suite",
   "Le ballon est tombé derrière une grille avec le signal « danger ».": "je n’entre pas~je passe vite",
   "Le fil de la lampe est abîmé.": "je préviens un adulte~je le répare avec du ruban",
   "Le grille-pain est bloqué.": "un adulte le débranche d’abord~je mets une fourchette dedans",
   "Mon cerf-volant est coincé dans une ligne électrique.": "je le laisse et je m’éloigne~je tire sur la ficelle",
   "Quelqu’un est électrisé par un appareil.": "je ne le touche pas et j’appelle à l’aide~je le tire par la main"
  },
  "fill|Écris les deux numéros d’urgence.": {
   "en Europe :": "112",
   "le Samu :": "15"
  }
 },
 "G2-903": {
  "cell|Fais une croix si le pot en reçoit.": {
   "A → de la lumière": "x",
   "A → de l’eau": "x",
   "B → de la lumière": "x",
   "B → de l’eau": "vide",
   "C → de la lumière": "vide",
   "C → de l’eau": "x",
   "D → de la lumière": "vide",
   "D → de l’eau": "vide"
  },
  "ask|Réponds.": {
   "Quel pot a l’eau et la lumière ?": "le pot A~le pot B/le pot D",
   "Quel pot est arrosé, mais reste dans le noir ?": "le pot C~le pot A/le pot B",
   "Quel pot est à la lumière, sans eau ?": "le pot B~le pot A/le pot C",
   "Quel pot n’a ni eau ni lumière ?": "le pot D~le pot A/le pot C",
   "Quelle plante va le mieux pousser ?": "celle du pot A~celle du pot D",
   "Quels pots sont arrosés ?": "les pots A et C~les pots A et B/les pots B et D"
  },
  "ask|Lis le tableau et réponds.": {
   "Comment sont les plantes sans eau ni lumière ?": "sèches et jaunes~longues et jaunes/vertes et droites",
   "Le pot C n’a pas de lumière. Ses plantes sont :": "longues et jaunes~vertes et droites",
   "Où les plantes sont-elles vertes et droites ?": "dans le pot A~dans le pot B/dans le pot C",
   "Que manque-t-il au pot B ?": "de l’eau~de la lumière/de la terre",
   "Quels pots n’ont pas reçu d’eau ?": "les pots B et D~les pots A et B/les pots A et C",
   "Une plante verte a besoin :": "d’eau et de lumière~d’eau seulement"
  },
  "ask|Quels pots faut-il comparer ?": {
   "Entre les pots A et D, combien de choses changent ?": "deux~aucune/une",
   "Pour savoir si la lumière compte, avec de l’eau :": "les pots A et C~les pots A et D/les pots B et C",
   "Pour savoir si l’eau compte, à la lumière :": "les pots A et B~les pots A et D/les pots B et C",
   "Que faut-il garder pareil dans tous les pots ?": "la terre et les graines~rien du tout"
  }
 },
 "G2-076": {
  "tf|Vrai ou faux ? Coche.": {
   "La graine a besoin de lumière pour germer.": "faux",
   "La racine est verte comme les feuilles.": "faux",
   "La racine va vers le bas.": "vrai",
   "La tige porte les feuilles.": "vrai",
   "La tige sort avant la racine.": "faux",
   "Les cotylédons sont les deux moitiés du haricot.": "vrai"
  },
  "fill|Prépare la légende.": {
   "Date :": "…",
   "Titre :": "…"
  },
  "tf|Compare. Vrai ou faux ?": {
   "Au jour 10, il y a des haricots à cueillir.": "faux",
   "Au jour 10, la racine a plus de branches.": "vrai",
   "Au jour 10, la tige est plus longue.": "vrai",
   "Au jour 10, on voit des feuilles vertes.": "vrai",
   "Au jour 10, on voit une fleur.": "faux",
   "Au jour 5, il y a deux tiges.": "faux",
   "Au jour 5, la plantule a deux grandes feuilles vertes.": "faux",
   "Au jour 5, la racine est déjà là.": "vrai"
  }
 },
 "G2-696": {
  "match|Relie chaque plante à sa description.": {
   "la pâquerette #pflanze-gaensebluemchen": "une petite fleur blanche au cœur jaune, sur une tige sans feuilles",
   "le bouton-d’or #pflanze-hahnenfuss": "des fleurs jaunes et brillantes, à cinq pétales",
   "le coquelicot #fr2-t-coquelicot": "de grands pétales rouges, très fins",
   "le pissenlit #pflanze-loewenzahn": "une fleur jaune et ronde, des feuilles dentées au ras du sol",
   "le plantain #pflanze-spitzwegerich": "un épi brun au bout d’une longue tige, des feuilles étroites",
   "le trèfle #pflanze-rotklee": "une boule rose, des feuilles en trois parties"
  },
  "ask|Qui suis-je ?": {
   "Je n’ai pas de pétales de couleur. Mon épi est brun.": "le plantain~la pâquerette/le pissenlit",
   "J’ai de grands pétales rouges, très fins.": "le coquelicot~le pissenlit/le trèfle",
   "Ma fleur jaune devient une boule de graines légères.": "le pissenlit~le bouton-d’or/le coquelicot",
   "Mes cinq pétales jaunes brillent au soleil.": "le bouton-d’or~le coquelicot/le plantain",
   "Mes feuilles ont trois parties.": "le trèfle~la pâquerette/le plantain",
   "Mes pétales sont blancs et mon cœur est jaune.": "la pâquerette~le bouton-d’or/le trèfle"
  },
  "tf|Est-ce un bon geste ? Coche.": {
   "Je goûte une feuille pour savoir.": "non",
   "Je me lave les mains après la sortie.": "oui",
   "Je regarde les plantes avec une loupe.": "oui",
   "Je cueille un gros bouquet sur le talus.": "non"
  },
  "fill|Trouve le nom avec la clé.": {
   "#fr2-t-coquelicot": "le coquelicot",
   "#pflanze-gaensebluemchen": "la pâquerette",
   "#pflanze-hahnenfuss": "le bouton-d’or",
   "#pflanze-loewenzahn": "le pissenlit",
   "#pflanze-rotklee": "le trèfle",
   "#pflanze-spitzwegerich": "le plantain"
  }
 },
 "G2-077": {
  "match|Relie chaque partie à son rôle.": {
   "la bande réfléchissante": "briller dans les phares des voitures",
   "la capuche": "garder la tête au sec",
   "la doublure": "tenir chaud à l’intérieur",
   "la fermeture à glissière": "fermer le devant",
   "la poche": "garder un mouchoir ou des gants",
   "le tissu": "arrêter la pluie"
  },
  "cell|Lis la matière. Écris le nom de la partie.": {
   "des trous / laisser passer l’air → la partie": "les aérations",
   "mousse épaisse / s’écraser et amortir le choc → la partie": "la mousse",
   "plastique / fermer la sangle sous le menton → la partie": "la boucle",
   "plastique dur / protéger la mousse et glisser sur le sol → la partie": "la coque",
   "ruban de tissu solide / tenir le casque sur la tête → la partie": "la sangle"
  },
  "ask|On change une partie. Que se passe-t-il ?": {
   "La sangle du casque est ouverte.": "il peut tomber avant le choc~il tient mieux",
   "Le casque est tombé très fort sur la route.": "on le remplace~on le garde encore longtemps",
   "Le casque n’a pas d’aérations.": "on a très chaud~il devient plus lourd",
   "Le manteau n’a pas de bande réfléchissante. Il fait nuit.": "on nous voit moins bien~le manteau se ferme mal",
   "Le manteau n’a plus de capuche. Il pleut.": "la tête est mouillée~les mains sont mouillées",
   "Le tissu du manteau laisse passer l’eau.": "on est vite mouillé~on a trop chaud",
   "On enlève la mousse du casque.": "il ne protège plus~il est plus sûr"
  }
 },
 "G2-585": {
  "sort|Lis le résultat du test et coche.": {
   "La feuille de papier : elle ramollit et se perce. #fr1-om-papier": "pas imperméable",
   "La laine : des gouttes tombent dans le verre. #wollfaden": "pas imperméable",
   "La serviette en papier : elle boit l’eau. #fr2-t-serviettepapier": "pas imperméable",
   "La toile cirée : les gouttes roulent dessus. #fr2-z-toileciree": "imperméable",
   "Le sac en plastique : le verre reste sec. #fr2-z-sachet": "imperméable",
   "Le tissu de coton : il est mouillé, le verre aussi. #fr2-z-tissu": "pas imperméable",
   "Le tissu du ciré : l’eau reste dessus. #fr1-ox2-galon": "imperméable",
   "L’aluminium : aucune goutte ne passe. #fr2-z-alu": "imperméable"
  },
  "ask|Lis le graphique.": {
   "Après dix gouttes, quel matériau est encore sec dessous ?": "la toile cirée~la laine/le coton"
  },
  "gap|Complète.": {
   "La toile cirée est ___. Pour une nappe de jardin, c’est le bon ….": "imperméable",
   "La toile cirée est …. Pour une nappe de jardin, c’est le bon ___.": "matériau"
  },
  "ask|Quel est le bon matériau ?": {
   "Le manche d’une casserole ne doit pas brûler la main.": "le bois~le fer/l’aluminium",
   "Un pneu doit être souple et solide.": "le caoutchouc~le papier/le verre",
   "Une boîte à outils doit être solide.": "le métal~la laine/le papier",
   "Une cape de pluie doit rester sèche dedans.": "la toile cirée~la laine/le papier",
   "Une serviette de bain doit boire l’eau.": "le coton~le plastique/l’aluminium",
   "Une vitre doit laisser passer la lumière.": "le verre~le bois/le carton",
   "Une écharpe doit tenir chaud et rester souple.": "la laine~le bois/le verre"
  }
 },
 "G2-699": {
  "match|Relie chaque outil à ce qu’il fait.": {
   "la pince #tools/pliers": "serrer et tenir",
   "la règle #classroom/ruler": "mesurer et tracer",
   "la scie #tools/handsaw": "couper le bois",
   "le marteau #tools/hammer": "enfoncer un clou",
   "le tournevis #tools/screwdriver": "tourner une vis",
   "les ciseaux #classroom/scissors": "couper le papier",
   "les lunettes #fr1-ox2-skyddsglas": "protéger les yeux"
  },
  "sort|Bon geste ou geste dangereux ?": {
   "Je cours avec les ciseaux à la main. #classroom/scissors": "dangereux",
   "Je donne les ciseaux fermés, les anneaux vers l’autre. #classroom/scissors": "bon geste",
   "Je lance la pince à mon voisin. #tools/pliers": "dangereux",
   "Je lève le marteau au-dessus d’un camarade. #tools/hammer": "dangereux",
   "Je mets le tournevis dans ma poche, pointe en haut. #tools/screwdriver": "dangereux",
   "Je mets les lunettes avant de scier. #fr1-ox2-skyddsglas": "bon geste",
   "Je pose le tournevis à plat sur la table. #tools/screwdriver": "bon geste",
   "Je scie lentement, le bois bien fixé. #tools/handsaw": "bon geste",
   "Je tiens le marteau par le bout du manche. #tools/hammer": "bon geste",
   "Je touche les dents de la scie avec le doigt. #tools/handsaw": "dangereux"
  },
  "ask|Que fais-tu ?": {
   "Le bois bouge quand tu scies.": "je demande de le fixer~je le tiens avec le pied",
   "Le manche du marteau bouge.": "je ne m’en sers plus~je tape moins fort",
   "Ton camarade te demande les ciseaux.": "je les tends fermés~je les lance",
   "Ton voisin te parle pendant que tu tapes.": "je m’arrête pour répondre~je tape sans regarder",
   "Tu as fini de scier.": "je pose la scie à sa place~je la laisse par terre",
   "Un clou est resté par terre.": "je le signale à l’adulte~je le pousse sous la table"
  }
 },
 "G2-702": {
  "ask|Réponds.": {
   "Que fait le poisson quand on baisse la bande ?": "il monte~il descend",
   "Qui perce les trous ?": "l’adulte~l’enfant tout seul",
   "À quoi sert l’attache parisienne ?": "à faire tourner la bande~à décorer la carte"
  },
  "pick|Coche le matériel de la carte.": {
   "de la colle #classroom/glue": "oui",
   "des ciseaux #classroom/scissors": "oui",
   "un marteau #tools/hammer": "non",
   "une ampoule #fr2-z-ampoule": "non",
   "une attache parisienne #fr1-ox2-pasnit": "oui",
   "une calculatrice #classroom/calculator": "non",
   "une feuille épaisse #fr1-om-papier": "oui",
   "une longue bande de carton #fr2-t-bandecarton": "oui"
  },
  "match|Relie chaque schéma à sa phrase.": {
   "#fr1-sx2-kort1": "Je découpe un poisson et une longue bande de carton.",
   "#fr1-sx2-kort2": "L’adulte perce un trou dans la carte et dans la bande.",
   "#fr1-sx2-kort3": "Je fixe la bande avec une attache parisienne.",
   "#fr1-sx2-kort4": "Je colle le poisson au bout et je le fais sauter."
  },
  "ask|La carte est en panne. Quelle étape a été oubliée ou mal faite ?": {
   "La bande bouge, mais il n’y a rien au bout.": "l’étape 4~l’étape 2/l’étape 3",
   "La bande est trop courte pour sortir de la carte.": "l’étape 1~l’étape 3/l’étape 4",
   "La bande tombe quand on lève la carte.": "l’étape 3~l’étape 1/l’étape 4",
   "L’attache ne traverse pas le carton.": "l’étape 2~l’étape 1/l’étape 4"
  }
 },
 "G2-078": {

 },
 "G2-803": {
  "match|Relie chaque aliment à ce qu’il apporte surtout.": {
   "la pastèque #fruits/watermelon": "de l’eau et des vitamines",
   "la pomme de terre #vegetables/potato": "de l’énergie, pour bouger",
   "la salade #vegetables/lettuce": "de l’eau et des vitamines",
   "la tomate #vegetables/tomato": "de l’eau et des vitamines",
   "le fromage #At the Supermarket/cheese": "du calcium, pour les os",
   "le lait #At the Supermarket/milk": "du calcium, pour les os",
   "le pain #At the Supermarket/bread": "de l’énergie, pour bouger",
   "le poisson #At the Supermarket/fish": "de quoi grandir",
   "le poulet #fr2-t-poulet": "de quoi grandir",
   "le riz #schale-reis": "de l’énergie, pour bouger",
   "le yaourt #breakfast/yoghurt": "du calcium, pour les os",
   "les pâtes #At the Supermarket/pasta": "de l’énergie, pour bouger",
   "l’huile #At the Supermarket/oil": "de l’énergie, pour bouger",
   "l’orange #fruits/orange": "de l’eau et des vitamines",
   "l’œuf #breakfast/boiled_egg": "de quoi grandir"
  },
  "tf|Vrai ou faux ? Coche.": {
   "Le pain apporte surtout du calcium.": "faux",
   "Le lait remplace tous les autres aliments.": "faux",
   "L’huile apporte surtout de l’eau.": "faux",
   "On boit de l’eau tous les jours.": "vrai",
   "On mange des aliments variés.": "vrai",
   "Un aliment apporte plusieurs choses.": "vrai"
  },
  "sort|Qu’apporte surtout cet aliment ? Coche.": {
   "la pastèque #fruits/watermelon": "eau et vitamines",
   "la pomme de terre #vegetables/potato": "énergie",
   "la salade #vegetables/lettuce": "eau et vitamines",
   "la tomate #vegetables/tomato": "eau et vitamines",
   "le fromage #At the Supermarket/cheese": "calcium",
   "le lait #At the Supermarket/milk": "calcium",
   "le pain #At the Supermarket/bread": "énergie",
   "le poisson #At the Supermarket/fish": "pour grandir",
   "le poulet #fr2-t-poulet": "pour grandir",
   "le riz #schale-reis": "énergie",
   "le yaourt #breakfast/yoghurt": "calcium",
   "les pâtes #At the Supermarket/pasta": "énergie",
   "l’huile #At the Supermarket/oil": "énergie",
   "l’orange #fruits/orange": "eau et vitamines",
   "l’œuf #breakfast/boiled_egg": "pour grandir"
  },
  "gap|Complète.": {
   "On mange un peu de tout, car chaque ___ apporte autre chose. La boisson indispensable est l’….": "aliment",
   "On mange un peu de tout, car chaque … apporte autre chose. La boisson indispensable est l’___.": "eau"
  },
  "ask|Que manque-t-il surtout dans ce repas ?": {
   "De la purée, une omelette, du fromage blanc.": "un légume vert ou un fruit~un féculent",
   "Des pâtes, du poulet, un yaourt.": "un légume ou un fruit~un féculent/un produit laitier",
   "Du pain, un yaourt, une orange. Rien à boire.": "de l’eau~un fruit/un féculent",
   "Du riz, des lentilles, des carottes, une pomme.": "un produit laitier~un féculent/un légume",
   "Une salade de tomates, du poisson, du fromage.": "un féculent~un légume/un produit laitier",
   "Une soupe de légumes, du pain, une poire, du fromage.": "un œuf, du poisson ou des lentilles~un légume"
  }
 },
 "G2-079": {
  "tf|Vrai ou faux ? Coche.": {
   "Les frites comptent comme un légume.": "faux",
   "La viande est obligatoire à chaque repas.": "faux",
   "Le jus de fruits remplace l’eau.": "faux",
   "L’équilibre se fait sur toute la semaine.": "vrai",
   "Les légumes sont bons à midi comme le soir.": "vrai",
   "Un goûter remplace le petit déjeuner et le dîner.": "faux",
   "Un menu sans viande peut être équilibré.": "vrai",
   "À table, on boit de l’eau.": "vrai"
  },
  "cell|Fais une croix dans la bonne case.": {
   "carottes râpées, poulet, riz, yaourt → féculents": "x",
   "carottes râpées, poulet, riz, yaourt → légumes, fruits": "x",
   "carottes râpées, poulet, riz, yaourt → produits laitiers": "x",
   "carottes râpées, poulet, riz, yaourt → viande, poisson, œufs, lentilles": "x",
   "chou rouge, rôti, semoule, fromage → féculents": "x",
   "chou rouge, rôti, semoule, fromage → légumes, fruits": "x",
   "chou rouge, rôti, semoule, fromage → produits laitiers": "x",
   "chou rouge, rôti, semoule, fromage → viande, poisson, œufs, lentilles": "x",
   "concombre, omelette, haricots verts, pomme → féculents": "vide",
   "concombre, omelette, haricots verts, pomme → légumes, fruits": "x",
   "concombre, omelette, haricots verts, pomme → produits laitiers": "vide",
   "concombre, omelette, haricots verts, pomme → viande, poisson, œufs, lentilles": "x",
   "poisson, purée de pommes de terre, pain, yaourt → féculents": "x",
   "poisson, purée de pommes de terre, pain, yaourt → légumes, fruits": "vide",
   "poisson, purée de pommes de terre, pain, yaourt → produits laitiers": "x",
   "poisson, purée de pommes de terre, pain, yaourt → viande, poisson, œufs, lentilles": "x",
   "salade verte, spaghettis à la tomate, poire → féculents": "x",
   "salade verte, spaghettis à la tomate, poire → légumes, fruits": "x",
   "salade verte, spaghettis à la tomate, poire → produits laitiers": "vide",
   "salade verte, spaghettis à la tomate, poire → viande, poisson, œufs, lentilles": "vide",
   "soupe de légumes, gratin de pâtes au fromage, orange → féculents": "x",
   "soupe de légumes, gratin de pâtes au fromage, orange → légumes, fruits": "x",
   "soupe de légumes, gratin de pâtes au fromage, orange → produits laitiers": "x",
   "soupe de légumes, gratin de pâtes au fromage, orange → viande, poisson, œufs, lentilles": "vide",
   "tomates, lentilles et pâtes, fromage blanc → féculents": "x",
   "tomates, lentilles et pâtes, fromage blanc → légumes, fruits": "x",
   "tomates, lentilles et pâtes, fromage blanc → produits laitiers": "x",
   "tomates, lentilles et pâtes, fromage blanc → viande, poisson, œufs, lentilles": "x",
   "œufs durs, riz, pain, flan au lait → féculents": "x",
   "œufs durs, riz, pain, flan au lait → légumes, fruits": "vide",
   "œufs durs, riz, pain, flan au lait → produits laitiers": "x",
   "œufs durs, riz, pain, flan au lait → viande, poisson, œufs, lentilles": "x"
  }
 },
 "G2-800": {
  "pick|Quand se laver les mains ? Coche.": {
   "après avoir jeté un mouchoir": "oui",
   "après avoir lu un livre": "non",
   "après les toilettes": "oui",
   "avant de lacer ses chaussures": "non",
   "avant de manger": "oui",
   "avant de monter l’escalier": "non",
   "en rentrant de la cour": "oui"
  },
  "match|Comment le microbe voyage-t-il ? Relie.": {
   "On laisse un mouchoir usagé sur la table. #fr1-om-mouchoir": "Quelqu’un le touche et prend les microbes.",
   "On mordille le crayon d’un autre. #classroom/pencil": "Les microbes passent par la bouche.",
   "On ne se lave pas les mains. #fr2-z-robinet": "Les microbes passent des mains au pain.",
   "On tousse sans se couvrir. #hostut": "Les microbes volent dans l’air."
  },
  "tf|Est-ce un bon geste contre les microbes ?": {
   "Je jette mon mouchoir après l’avoir utilisé.": "oui",
   "Je me lave les mains avec du savon.": "oui",
   "Je mets mes doigts dans mon nez, puis je prends du pain.": "non",
   "Je prête ma brosse à dents.": "non",
   "Je ferme les fenêtres quand un élève tousse.": "non",
   "Je bois dans le verre de mon ami.": "non",
   "Je tousse dans mon coude.": "oui",
   "J’ai mon propre verre.": "oui"
  },
  "ask|Réponds d’après le texte.": {
   "Où note-t-on les vaccins ?": "dans le carnet de santé~dans le cahier de classe",
   "Quand le vrai microbe arrive, le corps :": "le reconnaît vite~ne fait rien",
   "Que contient un vaccin ?": "un microbe affaibli ou un petit morceau de microbe~un médicament qui fait baisser la fièvre",
   "À quoi sert un vaccin ?": "à entraîner le corps~à soigner un rhume"
  }
 },
 "G2-612": {
  "sort|Grand soleil ou grand froid ?": {
   "la casquette #summer/cap": "grand soleil",
   "la crème solaire #beach/sunscreen": "grand soleil",
   "la gourde d’eau fraîche #fr1-om-gourde": "grand soleil",
   "le bonnet #accessories/beanie": "grand froid",
   "le manteau chaud #clothing/coat": "grand froid",
   "les bottes fourrées #clothing/snow_boots": "grand froid",
   "les lunettes sombres #summer/sunglasses": "grand soleil",
   "les moufles #weather/mittens": "grand froid",
   "l’écharpe #weather/scarf": "grand froid"
  },
  "ask|C’est la canicule. Que fais-tu ?": {
   "Il est quatorze heures.": "je joue à l’intérieur, au frais~je cours au soleil",
   "Je n’ai pas encore soif.": "je bois quand même de l’eau~j’attends le soir",
   "Je reste longtemps à la plage.": "je remets de la crème~j’en mets une seule fois",
   "Je sors dans la cour.": "je mets une casquette~je mets un bonnet",
   "La chambre est très chaude.": "on ferme les volets le jour~on ouvre tout à midi",
   "Mamie est seule et il fait 37 °C.": "on prend de ses nouvelles~on la laisse dormir"
  },
  "gap|Complète.": {
   "Je cherche l’___ et je bois de l’….": "ombre",
   "Je cherche l’… et je bois de l’___.": "eau",
   "Midi : mon ombre est plus ___ que moi. Le soleil est très ….": "courte",
   "Midi : mon ombre est plus … que moi. Le soleil est très ___.": "fort"
  },
  "ask|Que fait la classe ?": {
   "Vigilance orange canicule.": "on boit souvent, à l’ombre~on court à quatorze heures",
   "Vigilance orange grand froid.": "on joue moins longtemps dehors~on enlève les manteaux",
   "Vigilance orange orages.": "on reste à l’abri~on s’abrite sous un arbre",
   "Vigilance rouge canicule.": "la sortie est annulée~on part courir au stade",
   "Vigilance verte.": "la sortie a lieu~tout le monde reste à la maison"
  }
 },
 "G2-080": {
  "sort|Est-ce que cela aide à faire attention ?": {
   "avoir très faim": "cela distrait",
   "des bavardages": "cela distrait",
   "regarder celui qui parle": "cela aide",
   "un jouet sur la table": "cela distrait",
   "un écran allumé à côté": "cela distrait",
   "une bonne nuit de sommeil": "cela aide",
   "une petite pause": "cela aide",
   "une table rangée": "cela aide"
  },
  "ask|Réfléchis.": {
   "Pendant la dictée, une mouche vole. Que fait l’attention ?": "elle part vers la mouche~elle disparaît pour toujours",
   "Peut-on bien faire deux choses difficiles à la fois ?": "non~oui",
   "Quand l’attention part, que fait-on ?": "on la ramène doucement~on se met en colère"
  },
  "gap|Écris ton plan avec les mots.": {
   "D’abord, je ___ ma table. Puis je … celui qui parle. Si je m’agite, je … trois fois.": "range",
   "D’abord, je … ma table. Puis je ___ celui qui parle. Si je m’agite, je … trois fois.": "regarde",
   "D’abord, je … ma table. Puis je … celui qui parle. Si je m’agite, je ___ trois fois.": "respire"
  }
 },
 "G2-693": {
  "sort|Va-t-il rester un déchet à jeter ?": {
   "de l’eau dans une gourde #fr1-om-gourde": "pas de déchet",
   "des biscuits dans un sachet en plastique #fr2-z-sachet": "un déchet",
   "des bonbons emballés un par un #At the Supermarket/candy": "un déchet",
   "des fruits dans une boîte à goûter #classroom/lunchbox": "pas de déchet",
   "du pain dans du papier d’aluminium #alufolie-knaeuel": "un déchet",
   "du pain dans une serviette en tissu #fr2-t-serviettetissu": "pas de déchet",
   "un gâteau maison dans une boîte #fr1-ox2-matlada": "pas de déchet",
   "une banane, la peau au compost #fruits/banana": "pas de déchet",
   "une briquette de jus avec sa paille #At the Supermarket/juice": "un déchet",
   "une petite bouteille en plastique #At the Supermarket/water": "un déchet"
  },
  "ask|Réponds.": {
   "Comment remplacer la briquette de jus ?": "par une gourde d’eau~par deux briquettes",
   "Comment remplacer le film plastique ?": "par une boîte~par de l’aluminium",
   "Une boîte sert :": "beaucoup de fois~une seule fois"
  },
  "sort|Où va ce qui reste ? Coche.": {
   "la boule de papier d’aluminium #alufolie-knaeuel": "bac de tri",
   "la boîte vide #fr1-ox2-matlada": "je le garde",
   "la briquette de jus vide #At the Supermarket/juice": "bac de tri",
   "la gourde vide #fr1-om-gourde": "je le garde",
   "la peau de banane #fruits/banana": "compost",
   "le trognon de pomme #fr1-om-trognon": "compost"
  }
 },
 "G2-823": {
  "match|À qui sert chaque action ? Relie.": {
   "un coin de fleurs #fr2-t-coinfleurs": "pour les abeilles et les papillons",
   "un nichoir #fr2-t-nichoir": "pour les mésanges",
   "une haie #fr2-t-haieproche": "pour les oiseaux et les hérissons"
  },
  "tf|Vrai ou faux ? Coche.": {
   "Les abeilles trouvent du nectar dans les fleurs.": "vrai",
   "Les hérissons font leur nid dans le nichoir.": "faux",
   "On met du pain dans le nichoir.": "faux",
   "On ouvre le nichoir pour regarder les œufs.": "faux",
   "On pose le nichoir avant le printemps.": "vrai",
   "Une haie donne un abri et des baies.": "vrai"
  },
  "ask|Réponds d’après la fiche.": {
   "Quand le nettoie-t-on ?": "en automne~au printemps",
   "Quand pose-t-on le nichoir ?": "avant mars~en juin",
   "À quelle hauteur ?": "2 mètres au moins~20 centimètres"
  },
  "gap|Complète la lettre à la mairie.": {
   "Nous sommes les ___ de CE1. Nous voulons … un nichoir dans la cour, pour les …. Nous demandons votre ….": "élèves",
   "Nous sommes les … de CE1. Nous voulons ___ un nichoir dans la cour, pour les …. Nous demandons votre ….": "poser",
   "Nous sommes les … de CE1. Nous voulons … un nichoir dans la cour, pour les ___. Nous demandons votre ….": "mésanges",
   "Nous sommes les … de CE1. Nous voulons … un nichoir dans la cour, pour les …. Nous demandons votre ___.": "accord"
  }
 },
 "G2-081": {
  "sort|Lis le carnet d’Inès. Coche.": {
   "Je suis contente d’être dehors.": "ce qu’elle ressent",
   "Je suis fière d’avoir trouvé le nid.": "ce qu’elle ressent",
   "J’ai un peu peur de l’araignée.": "ce qu’elle ressent",
   "La boue me dégoûte un peu.": "ce qu’elle ressent",
   "La mousse pousse sur le mur.": "ce qu’elle voit",
   "Le bourgeon a deux petites feuilles.": "ce qu’elle voit",
   "Le bruit du vent me calme.": "ce qu’elle ressent",
   "Le ciel est gris.": "ce qu’elle voit",
   "Trois fourmis portent une graine.": "ce qu’elle voit",
   "Un merle tire un ver de terre.": "ce qu’elle voit"
  }
 },
 "G2-659": {
  "ask|Que dit l’enfant ?": {
   "Awa reçoit un dessin de Noé.": "merci~au revoir/pardon",
   "Jeanne arrive chez le boulanger.": "bonjour~au revoir/pardon",
   "Karim entre dans la classe le matin.": "bonjour~merci/pardon",
   "La classe est finie. Inès s’en va.": "au revoir~merci/s’il te plaît",
   "La dame de la cantine sert Léa.": "merci~au revoir/pardon",
   "Léa coupe la parole à Karim par erreur.": "pardon~au revoir/bonjour",
   "Malo voudrait la gomme de Jeanne.": "s’il te plaît~au revoir/pardon",
   "Noé bouscule Awa sans le faire exprès.": "pardon~au revoir/merci"
  },
  "match|Relie le geste à ce qu’il apporte.": {
   "Je baisse la voix.": "Les autres peuvent travailler.",
   "Je ne pousse pas dans le rang.": "Personne n’est bousculé.",
   "Je tiens la porte.": "La personne derrière moi passe sans peine.",
   "J’attends mon tour de parole.": "Chacun peut parler."
  },
  "ask|À qui parle-t-on ? Coche.": {
   "Avez-vous vu mon bonnet, s’il vous plaît ?": "la gardienne~un camarade",
   "Bonjour madame, comment allez-vous ?": "une voisine~une camarade",
   "Merci pour ton aide !": "un ami~le médecin",
   "Pardon monsieur, je vous ai fait mal ?": "un passant~un ami",
   "Peux-tu me prêter ta règle ?": "un camarade~le directeur",
   "Tu viens jouer avec nous ?": "une camarade~la directrice"
  },
  "gap|Complète avec tu ou vous.": {
   "Awa, est-ce que ___ me prêtes ton stylo ?": "tu",
   "Docteur, est-ce que ___ avez un autocollant ?": "vous",
   "Inès et Malo, ___ êtes prêts ?": "vous",
   "Léa, ___ as fait tomber ton gant.": "tu",
   "Madame, ___ avez oublié votre écharpe.": "vous",
   "Maman, ___ viens me chercher ce soir ?": "tu",
   "Monsieur, est-ce que ___ pouvez m’aider ?": "vous",
   "Noé, ___ as gagné, bravo !": "tu"
  },
  "pick|Qu’est-ce qui a changé ? Coche deux réponses.": {
   "Il dit s’il te plaît.": "oui",
   "Il dit vous à Karim.": "non",
   "Il parle plus fort.": "non",
   "Il pose une question.": "oui"
  }
 },
 "G2-614": {
  "sort|Un droit ou un devoir ?": {
   "arriver à l’heure": "je dois",
   "demander de l’aide": "j’ai le droit de",
   "donner mon avis": "j’ai le droit de",
   "faire mon travail": "je dois",
   "jouer à la récréation": "j’ai le droit de",
   "me tromper": "j’ai le droit de",
   "prendre soin des livres": "je dois",
   "ranger le matériel": "je dois",
   "respecter les autres": "je dois",
   "écouter quand un autre parle": "je dois",
   "être respecté ou respectée": "j’ai le droit de",
   "être soigné ou soignée si je me blesse": "j’ai le droit de"
  },
  "match|Relie chaque règle à sa raison.": {
   "On lève la main.": "Tout le monde peut parler à son tour.",
   "On marche dans le couloir.": "Personne ne se cogne.",
   "On ne se moque pas.": "Chacun ose essayer et se tromper.",
   "On parle doucement.": "Chacun peut réfléchir.",
   "On range les jeux.": "Les suivants les retrouvent complets.",
   "On se lave les mains.": "Les microbes ne passent pas de main en main."
  },
  "gap|Complète la charte de la classe.": {
   "J’ai droit au calme, alors je dois ___ la voix.": "baisser",
   "J’ai le droit de jouer, alors je dois ___ la cour.": "partager",
   "J’ai le droit de parler, alors je dois ___ les autres.": "écouter",
   "J’ai le droit d’avoir du matériel, alors je dois le ___.": "ranger"
  },
  "tf|Une bonne règle ? Lis et coche.": {
   "Les adultes respectent aussi la charte.": "vrai",
   "On peut discuter d’une règle et la changer ensemble.": "vrai",
   "Une règle sert à punir.": "faux",
   "Une punition peut empêcher un élève de manger.": "faux",
   "Une règle a une raison.": "vrai",
   "Une règle aide à vivre ensemble.": "vrai",
   "Une règle est la même pour tous.": "vrai",
   "Une règle est faite seulement pour les enfants.": "faux",
   "Une règle sert à faire plaisir au plus fort.": "faux"
  }
 },
 "G2-809": {
  "fill|Écris le nom de l’émotion.": {
   "#fr1-om-colere": "la colère",
   "#fr1-om-peur": "la peur",
   "#fr1-om-tristesse": "la tristesse",
   "#fr2-t-degoutf": "le dégoût",
   "#fr2-t-joief": "la joie",
   "#fr2-t-surprisef": "la surprise"
  },
  "pick|Quels indices montrent la colère ? Coche deux réponses.": {
   "des bras grands ouverts": "non",
   "des poings serrés": "oui",
   "des sourcils froncés": "oui",
   "un grand sourire": "non",
   "une voix toute douce": "non",
   "une voix très forte": "oui"
  },
  "ask|Que peut-on dire ?": {
   "Awa est en colère.": "Je te laisse un peu tranquille ?~Tu fais une drôle de tête !",
   "Karim pleure dans la cour.": "Tu veux que je reste avec toi ?~Arrête de pleurer !",
   "Léa a peur du chien.": "On passe de l’autre côté ?~Tu es un bébé !"
  },
  "ask|Quelle émotion est possible ?": {
   "Elle baisse la tête. Ses épaules tombent.": "la tristesse~la joie/la surprise",
   "Elle ouvre grand la bouche et les yeux.": "la surprise~la tristesse/le dégoût",
   "Elle saute sur place et elle sourit.": "la joie~la peur/la tristesse",
   "Il a les yeux pleins de larmes. Il parle tout bas.": "la tristesse~la colère/la joie",
   "Il plisse le nez et repousse l’assiette.": "le dégoût~la joie/la peur",
   "Il recule. Ses mains tremblent.": "la peur~la joie/le dégoût",
   "Ses poings sont serrés. Sa voix est forte.": "la colère~la joie/la tristesse"
  },
  "sort|Où est l’indice ?": {
   "Elle croise les bras.": "le corps",
   "Elle parle tout bas.": "la voix",
   "Il crie.": "la voix",
   "Il parle très vite.": "la voix",
   "Il recule d’un pas.": "le corps",
   "Ses joues sont rouges.": "le visage",
   "Ses mains tremblent.": "le corps",
   "Ses sourcils se froncent.": "le visage",
   "Ses yeux brillent.": "le visage"
  },
  "ask|Réponds.": {
   "[C’est l’heure du spectacle. Le rideau] Quel indice montre une inquiétude ?": "Sa voix tremble.~Noé est content.",
   "[C’est l’heure du spectacle. Le rideau] Qui ressent de l’inquiétude ?": "Jeanne~Noé",
   "[La maîtresse annonce : « Demain,] Quel indice montre une inquiétude ?": "Il regarde ses pieds.~Inès est contente.",
   "[La maîtresse annonce : « Demain,] Qui ressent de l’inquiétude ?": "Malo~Inès",
   "[Le chien de la voisine arrive] Quel indice montre une inquiétude ?": "Elle se cache.~Karim est content.",
   "[Le chien de la voisine arrive] Qui ressent de l’inquiétude ?": "Awa~Karim"
  }
 },
 "G2-082": {
  "ask|Réponds.": {
   "[Awa lit tout haut. Elle hésite] Comment Awa se sent-elle ?": "gênée~fière/rassurée",
   "[Awa lit tout haut. Elle hésite] Que peux-tu faire ?": "J’attends et je l’écoute avec patience.~Je lis le mot à sa place en riant.",
   "[Jeanne montre son dessin. Un camarade] Comment Jeanne se sent-elle ?": "triste~fière/rassurée",
   "[Jeanne montre son dessin. Un camarade] Que peux-tu faire ?": "Je l’aide à sécher la feuille.~Je lui dis que ce dessin n’était pas beau.",
   "[Karim fait une blague sur les] Comment Léa se sent-elle ?": "blessée~amusée/fière",
   "[Karim fait une blague sur les] Que peux-tu faire ?": "Je dis : « Ce n’est pas drôle pour elle. »~Je ris encore plus fort.",
   "[Malo perd la partie de cartes.] Comment Malo se sent-il ?": "déçu~content/surpris de gagner",
   "[Malo perd la partie de cartes.] Que peux-tu faire ?": "Je lui dis : « Tu as bien joué. »~Je lui dis : « Tu es nul. »",
   "[Noé vient d’arriver dans l’école. À] Comment Noé se sent-il ?": "triste~rassuré/fier",
   "[Noé vient d’arriver dans l’école. À] Que peux-tu faire ?": "Je l’invite à jouer.~Je fais comme si je ne voyais rien."
  },
  "tf|Lis et coche.": {
   "Deux enfants peuvent ressentir des choses différentes.": "vrai",
   "Demander « Ça va ? », c’est déjà aider.": "vrai",
   "Je peux m’asseoir à côté de quelqu’un sans parler.": "vrai",
   "Prévenir un adulte, c’est aider.": "vrai",
   "Pleurer, c’est pour les petits.": "faux",
   "Un camarade qui se tait va bien.": "faux",
   "Un sourire veut dire que tout va bien.": "faux"
  },
  "ask|Scène 1 : réponds.": {
   "[Awa lit tout haut. Elle hésite] Que ressent Awa ?": "gênée~fière/rassurée",
   "[Awa lit tout haut. Elle hésite] Quel geste peut aider ?": "J’attends et je l’écoute avec patience.~Je lis le mot à sa place en riant.",
   "[Jeanne montre son dessin. Un camarade] Que ressent Jeanne ?": "triste~fière/rassurée",
   "[Jeanne montre son dessin. Un camarade] Quel geste peut aider ?": "Je l’aide à sécher la feuille.~Je lui dis que ce dessin n’était pas beau.",
   "[Karim fait une blague sur les] Que ressent Léa ?": "blessée~amusée/fière",
   "[Karim fait une blague sur les] Quel geste peut aider ?": "Je dis : « Ce n’est pas drôle pour elle. »~Je ris encore plus fort.",
   "[Malo perd la partie de cartes.] Que ressent Malo ?": "déçu~content/surpris de gagner",
   "[Malo perd la partie de cartes.] Quel geste peut aider ?": "Je lui dis : « Tu as bien joué. »~Je lui dis : « Tu es nul. »",
   "[Noé vient d’arriver dans l’école. À] Que ressent Noé ?": "triste~rassuré/fier",
   "[Noé vient d’arriver dans l’école. À] Quel geste peut aider ?": "Je l’invite à jouer.~Je fais comme si je ne voyais rien."
  },
  "ask|Scène 2 : réponds.": {
   "[Awa lit tout haut. Elle hésite] Que ressent Awa ?": "gênée~fière/rassurée",
   "[Awa lit tout haut. Elle hésite] Quel geste peut aider ?": "J’attends et je l’écoute avec patience.~Je lis le mot à sa place en riant.",
   "[Jeanne montre son dessin. Un camarade] Que ressent Jeanne ?": "triste~fière/rassurée",
   "[Jeanne montre son dessin. Un camarade] Quel geste peut aider ?": "Je l’aide à sécher la feuille.~Je lui dis que ce dessin n’était pas beau.",
   "[Karim fait une blague sur les] Que ressent Léa ?": "blessée~amusée/fière",
   "[Karim fait une blague sur les] Quel geste peut aider ?": "Je dis : « Ce n’est pas drôle pour elle. »~Je ris encore plus fort.",
   "[Malo perd la partie de cartes.] Que ressent Malo ?": "déçu~content/surpris de gagner",
   "[Malo perd la partie de cartes.] Quel geste peut aider ?": "Je lui dis : « Tu as bien joué. »~Je lui dis : « Tu es nul. »",
   "[Noé vient d’arriver dans l’école. À] Que ressent Noé ?": "triste~rassuré/fier",
   "[Noé vient d’arriver dans l’école. À] Quel geste peut aider ?": "Je l’invite à jouer.~Je fais comme si je ne voyais rien."
  }
 },
 "G3-790": {
  "sort|Est-ce une vraie raison ?": {
   "parce que cela aide mon équipe": "une raison",
   "parce que chacun a son mot à dire": "une raison",
   "parce que c’est comme ça": "pas une raison",
   "parce que je veux gagner la discussion": "pas une raison",
   "parce que j’aimerais qu’on fasse pareil pour moi": "une raison",
   "parce que les autres sont nuls": "pas une raison",
   "parce que nous l’avons promis": "une raison",
   "parce qu’il manque à quelqu’un": "une raison"
  }
 },
 "G2-911": {
  "sort|Lis et coche.": {
   "Des Gaulois construisaient un village.": "passé lointain",
   "Des hommes et des femmes taillaient des silex.": "passé lointain",
   "Des soldats romains marchaient sur la voie.": "passé lointain",
   "Hier, Malo a perdu une dent.": "passé proche",
   "La semaine dernière, il pleuvait.": "passé proche",
   "Louis XIV dansait à Versailles.": "passé lointain",
   "L’an dernier, l’école a planté un cerisier.": "passé proche",
   "L’année du CP, j’apprenais à lire.": "passé proche",
   "Mamie allait à l’école à vélo.": "passé proche",
   "Quand papa était enfant, il collait des vignettes.": "passé proche",
   "Un artiste peignait un bison dans la grotte.": "passé lointain",
   "Un chevalier gardait le château fort.": "passé lointain"
  },
  "pick|Quels mots parlent du passé ? Coche trois réponses.": {
   "autrefois": "oui",
   "bientôt": "non",
   "demain": "non",
   "hier": "oui",
   "il y a longtemps": "oui",
   "la semaine prochaine": "non",
   "l’an dernier": "oui"
  },
  "sort|Passé proche ou passé lointain ?": {
   "Des Gaulois construisaient un village.": "passé lointain",
   "Des hommes et des femmes taillaient des silex.": "passé lointain",
   "Des soldats romains marchaient sur la voie.": "passé lointain",
   "Hier, Malo a perdu une dent.": "passé proche",
   "La semaine dernière, il pleuvait.": "passé proche",
   "Louis XIV dansait à Versailles.": "passé lointain",
   "L’an dernier, l’école a planté un cerisier.": "passé proche",
   "L’année du CP, j’apprenais à lire.": "passé proche",
   "Mamie allait à l’école à vélo.": "passé proche",
   "Quand papa était enfant, il collait des vignettes.": "passé proche",
   "Un artiste peignait un bison dans la grotte.": "passé lointain",
   "Un chevalier gardait le château fort.": "passé lointain"
  },
  "gap|Complète avec le bon mot de temps.": {
   "___, j’étais en CP.": "L’an dernier",
   "___, les chevaliers vivaient dans des châteaux forts.": "Autrefois",
   "___, nous avons mangé des crêpes à la cantine.": "Hier"
  },
  "ask|Réponds.": {
   "Comment connaît-on les Gaulois ?": "par des traces~par leurs photos",
   "Qui a connu maman bébé ?": "papi~mon petit cousin",
   "Qui peut raconter l’enfance de papa ?": "mamie~ma petite sœur"
  }
 },
 "G2-830": {
  "sort|Un objet d’autrefois ou d’aujourd’hui ?": {
   "la charrette #fr2-z-av-charrette": "autrefois",
   "la console de jeux #fr2-t-console": "aujourd’hui",
   "la plume et l’encrier #fr2-z-av-plume": "autrefois",
   "le train à grande vitesse #fr2-t-tgv": "aujourd’hui",
   "le train à vapeur #vehicles/train": "autrefois",
   "le téléphone portable #fr2-z-au-tel": "aujourd’hui",
   "le téléphone à cadran #fr2-z-av-tel": "autrefois",
   "le téléphone à manivelle #fr2-t-telmur": "autrefois",
   "l’enceinte sans fil #fr2-z-au-enceinte": "aujourd’hui",
   "l’ordinateur portable #fr1-ox2-laptop": "aujourd’hui"
  },
  "ask|À quoi sert-il ?": {
   "La plume": "à écrire~à voyager",
   "La toupie": "à jouer~à voyager",
   "Le train à vapeur": "à voyager~à se parler de loin",
   "Le téléphone à cadran": "à se parler de loin~à jouer"
  },
  "match|Relie l’objet d’autrefois à celui d’aujourd’hui.": {
   "la plume et l’encrier #fr2-z-av-plume": "le stylo",
   "la toupie en bois #fr2-t-toupie": "la console de jeux",
   "le linge lavé au lavoir #fr2-z-av-lavoir": "la machine à laver",
   "le train à vapeur #vehicles/train": "le train à grande vitesse",
   "le téléphone à cadran #fr2-z-av-tel": "le téléphone portable"
  },
  "cell|Classe les six objets. Écris leur numéro.": {
   " → jouer": "3, 6",
   " → se déplacer": "2, 5",
   " → se parler": "1, 4"
  },
  "ask|Réponds.": {
   "Combien de temps durait le voyage ?": "toute la journée~une heure",
   "Comment allait le père au village ?": "à vélo~en voiture",
   "Comment allait-on à la mer ?": "en train~en avion",
   "Comment prévenait-on le médecin ?": "on allait le chercher~on lui téléphonait",
   "Où jouaient les enfants ?": "dehors~dans leur chambre",
   "Quel jour n’y avait-il pas classe ?": "le jeudi~le lundi"
  }
 },
 "G3-893": {
  "match|Relie.": {
   "un millénaire": "1 000 ans",
   "un siècle": "100 ans",
   "une année": "12 mois",
   "une décennie": "10 ans"
  },
  "ask|Réponds.": {
   "Malo a dix ans. Il a vécu…": "une décennie~un siècle",
   "Tu es en CE1. Quel âge as-tu ?": "moins d’une décennie~plus d’un siècle",
   "Un arbre a mille ans. Il a…": "un millénaire~une décennie",
   "Une dame a eu 100 ans. Elle a vécu…": "un siècle~un millénaire"
  },
  "gap|Complète avec un nombre.": {
   "Cinq décennies durent ___ ans.": "50",
   "Dans un millénaire, il y a ___ siècles.": "10",
   "Dans un siècle, il y a ___ ans.": "100",
   "Dans un siècle, il y a ___ décennies.": "10",
   "Dans une décennie, il y a ___ ans.": "10",
   "Deux décennies durent ___ ans.": "20",
   "Sur la bande, 3 carreaux coloriés font ___ ans.": "30",
   "Sur la bande, 4 carreaux coloriés font ___ ans.": "40",
   "Sur la bande, 5 carreaux coloriés font ___ ans.": "50",
   "Sur la bande, 6 carreaux coloriés font ___ ans.": "60",
   "Sur la bande, 7 carreaux coloriés font ___ ans.": "70"
  },
  "ask|Choisis la bonne durée.": {
   "La mort de Cléopâtre, c’était il y a…": "deux millénaires environ~deux siècles environ",
   "La tour Eiffel est terminée depuis…": "plus d’un siècle~moins d’une décennie",
   "L’école élémentaire, du CP au CM2, dure…": "cinq ans~une décennie",
   "Ma mère est née il y a…": "quelques décennies~quelques siècles",
   "Un pommier peut vivre…": "plusieurs décennies~un seul mois",
   "Un élève de CE1 a vécu…": "moins d’une décennie~plus d’une décennie"
  }
 },
 "G2-912": {

 },
 "G2-083": {
  "fill|Écris le nom de chaque symbole.": {
   "#fr2-t-date14": "le 14 juillet",
   "#fr2-t-devise": "la devise",
   "#fr2-t-drapeau": "le drapeau",
   "#fr2-t-marianne": "Marianne"
  },
  "tf|Vrai ou faux ?": {
   "La Marseillaise est la devise de la France.": "faux",
   "La devise a trois mots.": "vrai",
   "La France a encore un roi.": "faux",
   "La fête nationale est le 14 juillet.": "vrai",
   "Le drapeau français a trois couleurs.": "vrai",
   "Le rouge est à côté du mât.": "faux",
   "Marianne est une reine de France.": "faux",
   "Marianne porte un bonnet rouge.": "vrai",
   "Des mairies ont un buste de Marianne.": "vrai"
  },
  "match|Relie chaque symbole à sa phrase.": {
   "La Marseillaise": "un chant",
   "Marianne": "un bonnet phrygien sur la tête",
   "la devise": "trois mots",
   "le 14 juillet": "le jour de la fête nationale",
   "le drapeau": "bleu, blanc, rouge"
  },
  "ask|Qui suis-je ?": {
   "Je flotte sur la mairie. J’ai trois bandes de même largeur.": "le drapeau~Marianne/la devise",
   "Je porte un bonnet phrygien. Je représente la République.": "Marianne~la devise/le drapeau",
   "Je suis gravée sur la façade des écoles. J’ai trois mots.": "la devise~La Marseillaise/le drapeau",
   "Je suis un jour de fête, avec des bals et des feux d’artifice.": "le 14 juillet~Marianne/la devise",
   "On me chante debout. On m’a écrite en 1792.": "La Marseillaise~Marianne/le 14 juillet"
  }
 },
 "G2-084": {
  "ask|Quel mot va avec la phrase ?": {
   "Awa aide Noé qui s’est fait mal.": "Fraternité~Liberté/Égalité",
   "Chaque voix compte pour une dans le vote.": "Égalité~Fraternité/Liberté",
   "Filles et garçons jouent au football dans la cour.": "Égalité~Fraternité/Liberté",
   "Inès change d’avis après la discussion.": "Liberté~Fraternité/Égalité",
   "Karim choisit son livre à la bibliothèque.": "Liberté~Fraternité/Égalité",
   "La classe écrit une lettre à un camarade malade.": "Fraternité~Liberté/Égalité",
   "Léa dit qu’elle n’aime pas ce jeu.": "Liberté~Fraternité/Égalité",
   "Malo accueille la nouvelle élève à sa table.": "Fraternité~Liberté/Égalité",
   "Tous les élèves peuvent s’inscrire à l’atelier.": "Égalité~Fraternité/Liberté"
  },
  "gap|Recopie la devise dans l’ordre.": {
   "___, …, …": "Liberté",
   "…, ___, …": "Égalité",
   "…, …, ___": "Fraternité"
  },
  "sort|Coche le bon mot.": {
   "Awa aide Noé qui s’est fait mal.": "Fraternité",
   "Chaque voix compte pour une dans le vote.": "Égalité",
   "Filles et garçons jouent au football dans la cour.": "Égalité",
   "Inès change d’avis après la discussion.": "Liberté",
   "Karim choisit son livre à la bibliothèque.": "Liberté",
   "La classe écrit une lettre à un camarade malade.": "Fraternité",
   "Léa dit qu’elle n’aime pas ce jeu.": "Liberté",
   "Malo accueille la nouvelle élève à sa table.": "Fraternité",
   "Tous les élèves peuvent s’inscrire à l’atelier.": "Égalité"
  },
  "gap|Complète l’affiche.": {
   "Fraternité : nous nous ___ les uns les autres.": "aidons",
   "Liberté : je peux ___ et dire ce que je pense.": "choisir",
   "Égalité : filles et garçons ont les mêmes ___.": "droits"
  },
  "tf|Lis et coche.": {
   "Je suis libre de changer d’avis.": "vrai",
   "La devise est écrite sur le drapeau.": "faux",
   "La fraternité, c’est aussi aider quelqu’un que je connais peu.": "vrai",
   "L’égalité, c’est se ressembler.": "faux",
   "Les filles et les garçons ont tous les mêmes droits.": "vrai",
   "Être libre, c’est faire tout ce que je veux.": "faux"
  }
 },
 "G2-085": {
  "match|Relie chaque mot à son sens.": {
   "abreuver": "donner à boire",
   "féroce": "cruel et brutal",
   "la gloire": "le fait d’être admiré par tous",
   "la patrie": "le pays que l’on aime et où l’on vit",
   "la tyrannie": "le pouvoir d’un chef qui décide tout, seul",
   "mugir": "crier très fort, comme un taureau",
   "un bataillon": "un groupe de soldats",
   "un citoyen": "une personne qui a des droits dans son pays",
   "un hymne": "le chant d’un pays",
   "un sillon": "une ligne creusée dans un champ",
   "un étendard": "un drapeau de guerre",
   "une campagne": "des champs et des villages"
  },
  "ask|Réponds.": {
   "Comment appelle-t-on la partie qui revient ?": "le refrain~le couplet/le titre",
   "La Marseillaise est…": "l’hymne national~un conte/une berceuse",
   "Quand la chante-t-on ?": "le 14 juillet~le 1er janvier/le jour de Noël",
   "Que fait-on souvent pendant l’hymne ?": "on se lève~on s’assoit/on discute"
  },
  "tf|Vrai ou faux ?": {
   "Ce chant a plus de deux cents ans.": "vrai",
   "Le refrain ne se chante qu’une fois.": "faux",
   "On le chante depuis le Moyen Âge.": "faux",
   "Il a été écrit à Strasbourg.": "vrai",
   "Il a été écrit à Marseille.": "faux",
   "Rouget de Lisle a écrit ce chant.": "vrai"
  },
  "gap|Complète les vers.": {
   "Allons ___ de la Patrie,": "enfants",
   "Allons enfants de la ___,": "Patrie",
   "Aux armes, ___,": "citoyens",
   "Contre nous de la ___": "tyrannie",
   "Entendez-vous dans les ___": "campagnes",
   "Formez vos ___,": "bataillons",
   "Ils viennent jusque dans vos ___": "bras",
   "Le ___ de gloire est arrivé !": "jour",
   "Le jour de ___ est arrivé !": "gloire",
   "L’___ sanglant est levé, (bis)": "étendard"
  }
 },
 "G2-086": {
  "sort|Est-ce que cela respecte chacun ?": {
   "Awa a changé d’avis sur ce qu’elle croit. C’est son droit.": "oui",
   "Des élèves se moquent du repas de Malo.": "non",
   "Jeanne croit en Dieu, Malo n’y croit pas. Ils sont amis.": "oui",
   "La maîtresse ne dit pas quelle est sa religion.": "oui",
   "Noé ne veut pas dire ce que croit sa famille. On n’insiste pas.": "oui",
   "Tous les élèves apprennent les mêmes leçons.": "oui",
   "Un élève dit : « Ta religion est ridicule. »": "non",
   "Un élève dit : « Tu ne crois en rien, tu n’es pas invité. »": "non",
   "Un élève oblige un autre à prier.": "non",
   "Un élève répète : « Dis-moi ta religion ! »": "non"
  },
  "gap|Complète la règle avec les mots.": {
   "Chacun est ___ de croire ou de ne pas croire.": "libre",
   "Je dois ___ les autres.": "respecter",
   "Je dois ___ les idées des autres.": "respecter",
   "Je n’ai pas le droit d’___ quelqu’un.": "obliger",
   "Je suis ___ de croire ou de ne pas croire.": "libre",
   "J’ai le droit de ___ d’avis.": "changer"
  },
  "match|Relie chaque phrase simplifiée de la Charte à une situation.": {
   "« Chacun est libre de croire ou de ne pas croire. »": "Léa prie, Karim ne prie pas : personne ne le leur reproche.",
   "« La laïcité permet de vivre ensemble. »": "Des familles différentes préparent la même fête d’école.",
   "« Les adultes de l’école restent neutres. »": "Le maître ne dit pas pour qui il vote.",
   "« Les élèves apprennent tous les mêmes choses. »": "Toute la classe étudie comment vivent les dinosaures."
  }
 },
 "G2-087": {
  "match|À quoi sert la langue commune ? Relie le lieu à la phrase.": {
   "chez les pompiers #fr2-z-ville-pompiers": "J’explique où est le feu.",
   "à la bibliothèque #fr2-z-ville-bibliotheque": "J’emprunte un livre.",
   "à la gare #fr1-om-gare": "Je lis l’heure du train.",
   "à la mairie #fr1-om-mairie": "Je demande une carte d’identité.",
   "à l’école #fr1-om-ecole": "J’apprends avec les autres."
  },
  "tf|Vrai ou faux ?": {
   "Le français est la langue de la République.": "vrai",
   "On naît en sachant déjà parler.": "faux",
   "Des enfants parlent deux langues.": "vrai",
   "Parler une autre langue à la maison est une richesse.": "vrai",
   "Le français et l’arabe ont le même alphabet.": "faux",
   "Une langue vaut mieux que les autres.": "faux",
   "À l’école, on apprend aussi des langues étrangères.": "vrai"
  },
  "gap|Complète.": {
   "La Constitution dit : « La langue de la ___ est le …. »": "République",
   "La Constitution dit : « La langue de la … est le ___. »": "français",
   "Une langue commune permet à tous de se ___.": "comprendre"
  },
  "match|Relie chaque bonjour à sa langue.": {
   "ciao": "en italien",
   "demat": "en breton",
   "hallo": "en allemand",
   "hello": "en anglais",
   "kaixo": "en basque"
  },
  "pick|Quand avons-nous besoin d’une langue commune ? Coche deux réponses.": {
   "pour appeler les secours": "oui",
   "pour apprendre ensemble": "oui",
   "pour courir": "non",
   "pour dormir": "non",
   "pour lire la loi": "oui",
   "pour respirer": "non",
   "pour voter": "oui"
  },
  "match|Les mots voyagent. D’où viennent-ils ?": {
   "judo": "du japonais : ce sport est né au Japon",
   "kayak": "de l’inuktitut, la langue des Inuits de l’Arctique",
   "piano": "de l’italien, comme beaucoup de mots de musique",
   "sucre": "de l’arabe : les marchands arabes en vendaient",
   "week-end": "de l’anglais : week veut dire semaine",
   "yaourt": "du turc : c’est du lait devenu épais"
  }
 },
 "G2-088": {
  "match|Relie l’image à sa période.": {
   "un château fort #burg": "Moyen Âge",
   "un temple #fr2-t-temple": "Antiquité",
   "un train à vapeur #vehicles/train": "Époque contemporaine",
   "une caravelle #fr2-t-caravelle": "Temps modernes",
   "une grotte peinte #hoehle": "Préhistoire"
  },
  "cell|Écris la période de chaque image.": {
   "un château fort #burg → sa période": "Moyen Âge",
   "un temple #fr2-t-temple → sa période": "Antiquité",
   "un train à vapeur #vehicles/train → sa période": "Époque contemporaine",
   "une caravelle #fr2-t-caravelle → sa période": "Temps modernes",
   "une grotte peinte #hoehle → sa période": "Préhistoire"
  },
  "ask|Réponds.": {
   "Avec quelle période commence la frise ?": "la Préhistoire~le Moyen Âge/l’Antiquité",
   "Dans quelle période vivons-nous ?": "l’époque contemporaine~l’Antiquité",
   "Quelle période vient juste après l’Antiquité ?": "le Moyen Âge~la Préhistoire/les Temps modernes",
   "Quelle période vient juste avant l’époque contemporaine ?": "les Temps modernes~le Moyen Âge/l’Antiquité"
  },
  "ask|Lis la frise.": {
   "Combien d’années a duré l’époque contemporaine jusqu’à aujourd’hui ?": "plus de 200 ans~moins de 100 ans/plus de 1 000 ans",
   "En 1600, dans quelle période est-on ?": "les Temps modernes~le Moyen Âge/l’époque contemporaine",
   "En 800, dans quelle période est-on ?": "le Moyen Âge~les Temps modernes/l’Antiquité",
   "Quelle période a duré environ mille ans ?": "le Moyen Âge~les Temps modernes/l’époque contemporaine",
   "Quelle période est la plus longue ?": "la Préhistoire~le Moyen Âge/l’Antiquité"
  }
 },
 "G2-089:prehistoire": {
  "match|Relie chaque personnage à sa phrase et à son image.": {
   "Lucy #fr2-t-lucy": "marcher debout",
   "L’artiste de la grotte #fr2-t-artiste": "un nom que l’on ne connaît pas"
  },
  "ask|Réponds.": {
   "Avec quoi faisait-on la peinture ?": "de la terre et du charbon~des craies/des crayons",
   "Comment Lucy se déplaçait-elle ?": "debout sur ses jambes~en rampant/à quatre pattes",
   "Où a-t-on trouvé les os de Lucy ?": "en Éthiopie~à Lascaux/à Paris",
   "Que peignait l’artiste de la grotte ?": "des animaux~des bateaux/des maisons"
  },
  "cell|Complète avec le texte.": {
   "ce que l’on retient → Lucy": "marcher debout",
   "ce que l’on retient → L’artiste de la grotte": "un nom que l’on ne connaît pas",
   "où ? → Lucy": "en Afrique",
   "où ? → L’artiste de la grotte": "à Lascaux, en France"
  },
  "cell|La carte d’identité de Lucy": {
   "ce que l’on retient → j’écris": "marcher debout",
   "où ? → j’écris": "en Afrique",
   "sa période → j’écris": "Préhistoire"
  },
  "cell|La carte d’identité de l’artiste de la grotte": {
   "ce que l’on retient → j’écris": "un nom que l’on ne connaît pas",
   "où ? → j’écris": "à Lascaux, en France",
   "sa période → j’écris": "Préhistoire"
  }
 },
 "G2-089:antiquite": {
  "match|Relie chaque personnage à sa phrase et à son image.": {
   "Cléopâtre #fr2-t-cleopatre": "reine d’Égypte",
   "Vercingétorix #fr2-t-vercingetorix": "chef des peuples gaulois réunis"
  },
  "ask|Réponds.": {
   "Contre qui Vercingétorix s’est-il battu ?": "Jules César~Charlemagne/Cléopâtre",
   "De quel pays Cléopâtre était-elle reine ?": "de l’Égypte~de la Gaule/de la Grèce",
   "Où Vercingétorix a-t-il perdu ?": "à Alésia~à Paris/à Rome",
   "Près de quel fleuve vivait Cléopâtre ?": "le Nil~la Loire/la Seine"
  },
  "cell|Complète avec le texte.": {
   "ce que l’on retient → Cléopâtre": "reine d’Égypte",
   "ce que l’on retient → Vercingétorix": "chef des peuples gaulois réunis",
   "où ? → Cléopâtre": "en Égypte",
   "où ? → Vercingétorix": "en Gaule"
  },
  "cell|La carte d’identité de Cléopâtre": {
   "ce que l’on retient → j’écris": "reine d’Égypte",
   "où ? → j’écris": "en Égypte",
   "sa période → j’écris": "Antiquité"
  },
  "cell|La carte d’identité de Vercingétorix": {
   "ce que l’on retient → j’écris": "chef des peuples gaulois réunis",
   "où ? → j’écris": "en Gaule",
   "sa période → j’écris": "Antiquité"
  }
 },
 "G2-089:moyen-age": {
  "match|Relie chaque personnage à sa phrase et à son image.": {
   "Charlemagne #fr2-t-charlemagne": "empereur en 800",
   "Jeanne d’Arc #fr2-t-jeannedarc": "l’aide pour délivrer Orléans"
  },
  "ask|Réponds.": {
   "Où Jeanne d’Arc a-t-elle grandi ?": "à la campagne~dans un palais/à Paris",
   "Que voulait Charlemagne ?": "des écoles~des musées/des usines",
   "Quelle ville Jeanne d’Arc a-t-elle aidé à délivrer ?": "Orléans~Marseille/Paris",
   "Qu’est devenu Charlemagne en 800 ?": "empereur~président/pape"
  },
  "cell|Complète avec le texte.": {
   "ce que l’on retient → Charlemagne": "empereur en 800",
   "ce que l’on retient → Jeanne d’Arc": "l’aide pour délivrer Orléans",
   "où ? → Charlemagne": "dans un empire immense",
   "où ? → Jeanne d’Arc": "en France"
  },
  "cell|La carte d’identité de Charlemagne": {
   "ce que l’on retient → j’écris": "empereur en 800",
   "où ? → j’écris": "dans un empire immense",
   "sa période → j’écris": "Moyen Âge"
  },
  "cell|La carte d’identité de Jeanne d’Arc": {
   "ce que l’on retient → j’écris": "l’aide pour délivrer Orléans",
   "où ? → j’écris": "en France",
   "sa période → j’écris": "Moyen Âge"
  }
 },
 "G2-089:temps-modernes": {
  "match|Relie chaque personnage à sa phrase et à son image.": {
   "Louis XIV #fr2-t-louisxiv": "le château de Versailles agrandi",
   "Léonard de Vinci #fr2-t-leonard": "des machines dessinées dans des carnets"
  },
  "ask|Réponds.": {
   "Comment appelait-on Louis XIV ?": "le Roi-Soleil~le Petit Roi/le Roi-Chevalier",
   "Où Léonard de Vinci est-il né ?": "en Italie~en France/en Égypte",
   "Quel château Louis XIV a-t-il fait agrandir ?": "Versailles~Alésia/Amboise",
   "À quel âge Louis XIV est-il devenu roi ?": "à quatre ans~à quarante ans/à vingt ans"
  },
  "cell|Complète avec le texte.": {
   "ce que l’on retient → Louis XIV": "le château de Versailles agrandi",
   "ce que l’on retient → Léonard de Vinci": "des machines dessinées dans des carnets",
   "où ? → Louis XIV": "en France",
   "où ? → Léonard de Vinci": "en Italie, puis en France"
  },
  "cell|La carte d’identité de Léonard de Vinci": {
   "ce que l’on retient → j’écris": "des machines dessinées dans des carnets",
   "où ? → j’écris": "en Italie, puis en France",
   "sa période → j’écris": "Temps modernes"
  },
  "cell|La carte d’identité de Louis XIV": {
   "ce que l’on retient → j’écris": "le château de Versailles agrandi",
   "où ? → j’écris": "en France",
   "sa période → j’écris": "Temps modernes"
  }
 },
 "G2-089:contemporaine": {
  "match|Relie chaque personnage à sa phrase et à son image.": {
   "Louis Pasteur #fr2-t-pasteur": "un vaccin qui a sauvé un enfant",
   "Marie Curie #fr2-t-curie": "deux prix Nobel"
  },
  "ask|Réponds.": {
   "Combien de prix Nobel Marie Curie a-t-elle reçus ?": "deux~dix/un seul",
   "Contre quelle maladie était son vaccin de 1885 ?": "la rage~la varicelle/le rhume",
   "Où Marie Curie est-elle née ?": "en Pologne~en France/en Italie",
   "Que Louis Pasteur a-t-il étudié ?": "les microbes~les volcans/les étoiles"
  },
  "cell|Complète avec le texte.": {
   "ce que l’on retient → Louis Pasteur": "un vaccin qui a sauvé un enfant",
   "ce que l’on retient → Marie Curie": "deux prix Nobel",
   "où ? → Louis Pasteur": "à Paris",
   "où ? → Marie Curie": "en Pologne, puis en France"
  },
  "cell|La carte d’identité de Louis Pasteur": {
   "ce que l’on retient → j’écris": "un vaccin qui a sauvé un enfant",
   "où ? → j’écris": "à Paris",
   "sa période → j’écris": "Époque contemporaine"
  },
  "cell|La carte d’identité de Marie Curie": {
   "ce que l’on retient → j’écris": "deux prix Nobel",
   "où ? → j’écris": "en Pologne, puis en France",
   "sa période → j’écris": "Époque contemporaine"
  }
 },
 "G3-860": {
  "match|Relie chaque personnage à sa période.": {
   "Charlemagne #fr2-t-charlemagne": "Moyen Âge",
   "Cléopâtre #fr2-t-cleopatre": "Antiquité",
   "Jeanne d’Arc #fr2-t-jeannedarc": "Moyen Âge",
   "Louis Pasteur #fr2-t-pasteur": "Époque contemporaine",
   "Louis XIV #fr2-t-louisxiv": "Temps modernes",
   "Lucy #fr2-t-lucy": "Préhistoire",
   "Léonard de Vinci #fr2-t-leonard": "Temps modernes",
   "Marie Curie #fr2-t-curie": "Époque contemporaine",
   "Vercingétorix #fr2-t-vercingetorix": "Antiquité",
   "l’artiste de la grotte #fr2-t-artiste": "Préhistoire"
  },
  "cell|Écris la période.": {
   "Charlemagne #fr2-t-charlemagne → sa période": "Moyen Âge",
   "Cléopâtre #fr2-t-cleopatre → sa période": "Antiquité",
   "Jeanne d’Arc #fr2-t-jeannedarc → sa période": "Moyen Âge",
   "Louis Pasteur #fr2-t-pasteur → sa période": "Époque contemporaine",
   "Louis XIV #fr2-t-louisxiv → sa période": "Temps modernes",
   "Lucy #fr2-t-lucy → sa période": "Préhistoire",
   "Léonard de Vinci #fr2-t-leonard → sa période": "Temps modernes",
   "Marie Curie #fr2-t-curie → sa période": "Époque contemporaine",
   "Vercingétorix #fr2-t-vercingetorix → sa période": "Antiquité",
   "l’artiste de la grotte #fr2-t-artiste → sa période": "Préhistoire"
  },
  "ask|Avant ou après ?": {
   "Cléopâtre a vécu…": "avant Léonard de Vinci~après Léonard de Vinci",
   "Louis Pasteur a vécu…": "après Charlemagne~avant Charlemagne",
   "Marie Curie a vécu…": "après Jeanne d’Arc~avant Jeanne d’Arc",
   "Vercingétorix a vécu…": "avant Louis XIV~après Louis XIV"
  },
  "cell|Une rencontre possible ou impossible ?": {
   "Charlemagne est devenu empereur en 800. Jeanne d’Arc a aidé à délivrer Orléans en 1429. → impossible": "x",
   "Charlemagne est devenu empereur en 800. Jeanne d’Arc a aidé à délivrer Orléans en 1429. → possible": "vide",
   "Cléopâtre est morte en 30 av. J.-C. Vercingétorix a perdu à Alésia en 52 av. J.-C. → impossible": "vide",
   "Cléopâtre est morte en 30 av. J.-C. Vercingétorix a perdu à Alésia en 52 av. J.-C. → possible": "x",
   "Jeanne d’Arc a aidé à délivrer Orléans en 1429. Louis XIV est né en 1638. → impossible": "x",
   "Jeanne d’Arc a aidé à délivrer Orléans en 1429. Louis XIV est né en 1638. → possible": "vide",
   "Léonard de Vinci est mort en 1519. Louis XIV est né en 1638. → impossible": "x",
   "Léonard de Vinci est mort en 1519. Louis XIV est né en 1638. → possible": "vide",
   "Marie Curie est arrivée à Paris en 1891. Louis Pasteur est mort près de Paris en 1895. → impossible": "vide",
   "Marie Curie est arrivée à Paris en 1891. Louis Pasteur est mort près de Paris en 1895. → possible": "x"
  }
 },
 "G3-736": {
  "match|Relie l’invention à ce qu’elle permet.": {
   "la photographie": "On peut garder l’image d’un visage.",
   "le train de voyageurs en France": "On peut voyager plus vite qu’à cheval.",
   "le téléphone": "On peut se parler de loin.",
   "l’imprimerie de Gutenberg": "On peut fabriquer beaucoup de livres.",
   "l’écriture": "On peut garder une trace de ce que l’on dit."
  },
  "ask|Comment faisait-on avant ?": {
   "Avant la photographie, on faisait faire…": "un portrait peint~un film",
   "Avant le train, on voyageait…": "à cheval~en avion",
   "Avant le téléphone, on envoyait…": "une lettre~une photo par le Web",
   "Avant l’imprimerie, on copiait les livres…": "à la main~à l’ordinateur"
  },
  "ask|Réponds.": {
   "Le train est-il arrivé avant ou après le Web ?": "avant~après",
   "Le téléphone est-il arrivé avant ou après l’imprimerie ?": "après~avant",
   "Quelle invention est la plus ancienne ?": "l’écriture~le téléphone",
   "Quelle invention est la plus récente ?": "le Web~le train de voyageurs"
  },
  "gap|Complète avec avant ou après.": {
   "La photographie est arrivée ___ l’imprimerie.": "après",
   "L’écriture est arrivée ___ toutes les autres.": "avant"
  },
  "match|Comment faisait-on avant ? Relie la vie d’avant à l’invention.": {
   "On copiait les livres à la main.": "l’imprimerie",
   "On envoyait une lettre et on attendait.": "le téléphone",
   "On faisait peindre son portrait.": "la photographie",
   "On retenait tout par cœur.": "l’écriture",
   "On voyageait à cheval ou à pied.": "le train de voyageurs"
  }
 },
 "G2-679": {
  "sort|Lis et coche.": {
   "Des bus passent toute la journée.": "grande ville",
   "Des champs entourent les maisons.": "village",
   "Des milliers de personnes y habitent.": "grande ville",
   "Il n’y a qu’une seule école, sur la place.": "village",
   "Il y a plusieurs cinémas et un hôpital.": "grande ville",
   "Le boulanger passe en camionnette.": "village",
   "Le car passe deux fois par jour.": "village",
   "Le métro roule sous les rues.": "grande ville",
   "Les immeubles ont dix étages.": "grande ville",
   "On connaît presque tous les habitants.": "village"
  },
  "sort|Village ou grande ville ?": {
   "Des bus passent toute la journée.": "grande ville",
   "Des champs entourent les maisons.": "village",
   "Des milliers de personnes y habitent.": "grande ville",
   "Il n’y a qu’une seule école, sur la place.": "village",
   "Il y a plusieurs cinémas et un hôpital.": "grande ville",
   "Le boulanger passe en camionnette.": "village",
   "Le car passe deux fois par jour.": "village",
   "Le métro roule sous les rues.": "grande ville",
   "Les immeubles ont dix étages.": "grande ville",
   "On connaît presque tous les habitants.": "village"
  },
  "gap|Complète.": {
   "Au village, on voit des ___ tout près.": "champs",
   "En ville, les habitants sont ___.": "nombreux",
   "Le village et la ville ont tous les deux une ___.": "mairie"
  },
  "tf|Vrai ou faux ? Coche.": {
   "Des gens travaillent au village et en ville.": "vrai",
   "Une ville est un lieu sans arbres.": "faux",
   "On va à l’école au village et en ville.": "vrai",
   "Tous les villages se ressemblent.": "faux",
   "Au village, chaque famille a une ferme.": "faux",
   "Une ville a pu être un village autrefois.": "vrai"
  }
 },
 "G2-753": {
  "ask|Près ou loin ?": {
   "La mer est…": "à l’arrière-plan, au fond~au premier plan, tout près",
   "La rivière est…": "au premier plan, tout près~à l’arrière-plan, au fond",
   "La route est…": "au premier plan, tout près~à l’arrière-plan, au fond",
   "Les montagnes sont…": "à l’arrière-plan, au fond~au premier plan, tout près"
  },
  "sort|Où est-ce ?": {
   "la grue": "second plan",
   "la mer": "arrière-plan",
   "la montagne": "arrière-plan",
   "la rivière": "premier plan",
   "la route": "premier plan",
   "le banc": "premier plan",
   "le champ": "second plan",
   "le village": "second plan",
   "l’arbre": "premier plan",
   "l’immeuble": "second plan"
  },
  "gap|Complète.": {
   "La mer est un élément ___. L’immeuble est un élément ….": "naturel",
   "La mer est un élément …. L’immeuble est un élément ___.": "aménagé",
   "La montagne est un élément ___. Le champ est un élément ….": "naturel",
   "La montagne est un élément …. Le champ est un élément ___.": "aménagé"
  }
 },
 "G2-090": {
  "ask|Réponds.": {
   "Dans quel continent y a-t-il deux grands foyers ?": "l’Asie~l’Afrique/l’Océanie",
   "Dans quel foyer se trouve la France ?": "l’Europe~l’Asie de l’Est/l’Asie du Sud",
   "Où est la Chine ?": "en Asie de l’Est~en Europe",
   "Où vit la plus grande partie des humains ?": "en Asie~en Europe/en Océanie",
   "Où vivent très peu de gens ?": "dans les grands déserts~en Europe",
   "Un continent manque sur cette carte : personne n’y vit toute sa vie. Lequel ?": "l’Antarctique~l’Afrique/l’Océanie"
  },
  "cell|Écris la lettre et le continent.": {
   "le golfe de Guinée → continent": "Afrique",
   "le nord-est de l’Amérique du Nord → continent": "Amérique du Nord",
   "le sud-est du Brésil → continent": "Amérique du Sud",
   "l’Asie de l’Est → continent": "Asie",
   "l’Asie du Sud → continent": "Asie",
   "l’Europe → continent": "Europe"
  },
  "pick|Que remarques-tu ? Coche deux réponses.": {
   "Beaucoup de grandes villes sont au bord de la mer.": "oui",
   "Il n’y a aucune ville en Afrique.": "non",
   "Il y a peu de villes au milieu du Sahara.": "oui",
   "Les foyers sont tous près du pôle Nord.": "non",
   "Les grandes villes sont souvent dans un foyer.": "oui",
   "Toutes les grandes villes sont en Europe.": "non"
  }
 },
 "G2-091": {
  "match|Relie la ville à son pays.": {
   "Lagos": "le Nigeria",
   "New York": "les États-Unis",
   "Paris": "la France",
   "Sydney": "l’Australie",
   "São Paulo": "le Brésil",
   "Tokyo": "le Japon"
  },
  "cell|Complète.": {
   "Lagos / au bord de l’Atlantique #fr2-t-vlagos → continent": "Afrique",
   "New York / au bord de l’Atlantique #fr2-t-vnewyork → continent": "Amérique du Nord",
   "Paris / sur la Seine #fr2-t-tourparis → continent": "Europe",
   "Sydney / au bord du Pacifique #fr2-t-vsydney → continent": "Océanie",
   "São Paulo / à une heure de l’Atlantique #fr2-t-vsaopaulo → continent": "Amérique du Sud",
   "Tokyo / au bord du Pacifique #fr2-t-vtokyo → continent": "Asie"
  }
 },
 "G3-735": {
  "sort|Quelle trace est-ce ?": {
   "un cheval peint dans une grotte #hoehle": "une image",
   "un château fort #burg": "un monument",
   "un pont ancien #fr2-t-pontrom": "un monument",
   "un portrait peint #fr2-t-tableau": "une image",
   "un pot en terre #fr2-t-potmedieval": "un objet",
   "un rempart #stadtmauer": "un monument",
   "un silex taillé #fr2-t-silex": "un objet",
   "une lampe à huile #fr2-t-lampehuile": "un objet",
   "une pièce romaine #fr2-t-piecerom": "un objet",
   "une vieille photo #fr2-t-photo": "une image"
  },
  "tf|Vrai ou faux ?": {
   "On protège les traces du passé.": "vrai",
   "Un château fort est trop grand pour être une trace.": "faux",
   "Un vieil objet cassé est sans intérêt.": "faux",
   "Une trace vient du passé.": "vrai",
   "Une vieille photo peut nous apprendre quelque chose.": "vrai"
  },
  "cell|Écris la famille de chaque trace.": {
   "le registre de l’école #fr2-t-registre → sa famille": "écrit",
   "le récit d’une arrière-grand-mère #fr2-t-recit → sa famille": "témoignage",
   "un cheval peint dans une grotte #hoehle → sa famille": "image",
   "un château fort #burg → sa famille": "monument",
   "un pont ancien #fr2-t-pontrom → sa famille": "monument",
   "un portrait peint #fr2-t-tableau → sa famille": "image",
   "un pot en terre #fr2-t-potmedieval → sa famille": "objet",
   "un rempart #stadtmauer → sa famille": "monument",
   "un silex taillé #fr2-t-silex → sa famille": "objet",
   "une lampe à huile #fr2-t-lampehuile → sa famille": "objet",
   "une lettre #fr2-t-lettre → sa famille": "écrit",
   "une pièce romaine #fr2-t-piecerom → sa famille": "objet",
   "une vieille photo #fr2-t-photo → sa famille": "image",
   "une voix enregistrée à la radio #fr2-z-av-radio → sa famille": "témoignage"
  },
  "ask|Réponds.": {
   "Quelle trace peut-on lire ?": "une lettre~un rempart/un silex",
   "Quelle trace peut-on visiter ?": "un château~un récit/une lettre",
   "Qui donne un témoignage ?": "une personne qui raconte~un pont/une pierre"
  },
  "pick|Que peut-on savoir avec elle seule ? Coche deux réponses.": {
   "Combien d’élèves étaient inscrits.": "oui",
   "Des gens utilisaient de la monnaie.": "oui",
   "Il faisait froid ce jour-là.": "non",
   "Il pensait à sa famille.": "oui",
   "Il savait écrire.": "oui",
   "La classe avait beaucoup d’élèves.": "oui",
   "La personne était très grande.": "non",
   "Le goût du repas de midi.": "non",
   "Le maître était gentil.": "non",
   "Le nom des élèves.": "oui",
   "Le rire des élèves.": "non",
   "Les élèves aimaient la dictée.": "non",
   "Les élèves portaient une blouse.": "oui",
   "L’artiste avait trois enfants.": "non",
   "L’artiste connaissait les chevaux.": "oui",
   "L’artiste s’appelait Paul.": "non",
   "On fabriquait déjà de la peinture.": "oui",
   "Quelqu’un est passé par ici.": "oui",
   "Sa voix était grave.": "non",
   "Son chien s’appelait Rex.": "non"
  }
 },
 "G3-417": {
  "match|Relie le métier à son travail.": {
   "le conservateur, la conservatrice #fr2-t-vitrine": "protéger et montrer les objets du musée",
   "l’archiviste #fr2-t-boitearchives": "classer et protéger les documents",
   "l’archéologue #fr2-t-truelle": "fouiller la terre avec soin",
   "l’historienne, l’historien #fr2-t-livresloupe": "lire, comparer et écrire l’histoire"
  },
  "ask|Réponds.": {
   "Avec quoi enlève-t-on la terre fine ?": "un pinceau~un balai/une pelleteuse",
   "Où voit-on les objets trouvés ?": "au musée~à la poste/à la mairie",
   "Pourquoi fouille-t-on lentement ?": "pour ne rien casser~pour creuser plus profond",
   "Qui étudie les os de dinosaures ?": "le paléontologue~l’historienne/l’archiviste"
  },
  "cell|Écris le nom du métier.": {
   "des boîtes, des étiquettes / dans un centre d’archives #fr2-t-boitearchives → le métier": "l’archiviste",
   "des textes, des livres / à son bureau et aux archives #fr2-t-livresloupe → le métier": "l’historienne",
   "des vitrines, des gants / dans un musée #fr2-t-vitrine → le métier": "le conservateur de musée",
   "une truelle, un pinceau / sur un chantier de fouilles #fr2-t-truelle → le métier": "l’archéologue"
  },
  "match|Relie chaque métier à sa question.": {
   "le conservateur de musée": "Comment protéger et montrer cet objet ?",
   "l’archiviste": "Où ranger ce document pour le retrouver ?",
   "l’archéologue": "Qu’est-ce qui est enfoui ici ?",
   "l’historienne": "Que s’est-il passé, et pourquoi ?"
  }
 },
 "G2-092": {
  "gap|Complète.": {
   "L’objet le plus ancien est un silex taillé : il est tout en ___.": "bas",
   "Plus une couche est profonde, plus elle est ___.": "ancienne"
  },
  "cell|La fiche de fouille : deux objets": {
   "des billes → au-dessus ou au-dessous du pot ?": "au-dessus",
   "des billes → sa matière": "verre",
   "un carreau de poêle → au-dessus ou au-dessous du pot ?": "au-dessus",
   "un carreau de poêle → sa matière": "terre cuite",
   "un silex taillé → au-dessus ou au-dessous du pot ?": "au-dessous",
   "un silex taillé → sa matière": "pierre",
   "une pièce romaine → au-dessus ou au-dessous du pot ?": "au-dessous",
   "une pièce romaine → sa matière": "métal"
  }
 },
 "G3-600": {
  "match|Relie chaque fossile à ce qu’il était.": {
   "un poisson #fr2-t-poissonfossile": "un animal à nageoires et à arêtes",
   "un trilobite #fr2-t-trilobite": "un animal de la mer à carapace",
   "une ammonite #fr2-t-ammonite": "un animal de la mer à coquille enroulée",
   "une fougère #fr2-t-fougere": "une plante des forêts humides"
  },
  "ask|Réponds.": {
   "On trouve un poisson dans la roche. Que sait-on ?": "Il y avait de l’eau ici.~Un pêcheur habitait ici.",
   "On trouve une ammonite dans la montagne. Que sait-on ?": "La mer était là.~Un escargot vivait ici.",
   "On trouve une fougère dans la roche. Que sait-on ?": "Une forêt poussait ici.~La plage était ici."
  },
  "sort|Un fossile ou non ?": {
   "un escargot du jardin #fr2-z-coquille": "pas un fossile",
   "un poisson dans la roche #fr2-t-poissonfossile": "un fossile",
   "un silex taillé #fr2-t-silex": "pas un fossile",
   "une ammonite dans la roche #fr2-t-ammonite": "un fossile",
   "une fougère dans la roche #fr2-t-fougere": "un fossile",
   "une pièce romaine #fr2-t-piecerom": "pas un fossile"
  },
  "tf|Vrai ou faux ? Coche.": {
   "Il faut très longtemps pour faire un fossile.": "vrai",
   "Le paléontologue étudie les fossiles.": "vrai",
   "On peut casser la falaise pour en avoir un.": "faux",
   "Tous les animaux deviennent des fossiles.": "faux",
   "Un fossile est un animal sculpté dans la pierre.": "faux",
   "Une plante peut devenir un fossile.": "vrai"
  },
  "cell|Remplis la fiche.": {
   "animal ou plante ? → un poisson": "animal",
   "animal ou plante ? → un trilobite": "animal",
   "animal ou plante ? → une ammonite": "animal",
   "animal ou plante ? → une fougère": "plante",
   "son milieu de vie → un poisson": "l’eau",
   "son milieu de vie → un trilobite": "la mer",
   "son milieu de vie → une ammonite": "la mer",
   "son milieu de vie → une fougère": "la forêt"
  }
 },
 "G2-625": {
  "tf|Regarde la photo et coche.": {
   "Il y a deux rangs d’élèves.": "vrai",
   "La photo a été prise en 1932.": "vrai",
   "La photo est en couleurs, comme aujourd’hui.": "faux",
   "Les élèves jouent au ballon.": "faux",
   "Les élèves lèvent la main.": "faux",
   "Les élèves sont assis en rond.": "faux",
   "L’ardoise porte le nom de l’école.": "vrai",
   "On voit des fenêtres.": "vrai",
   "On voit trois adultes.": "faux",
   "Un adulte est à droite.": "vrai"
  },
  "sort|Je le vois ou je le pense ?": {
   "C’est une grande école.": "je le pense",
   "Il y a deux rangs d’élèves.": "je le vois",
   "Il y a une personne debout à droite.": "je le vois",
   "Ils viennent de finir la dictée.": "je le pense",
   "Le maître est sévère.": "je le pense",
   "Le photographe est pressé.": "je le pense",
   "Les élèves du premier rang sont assis.": "je le vois",
   "Les élèves ont froid.": "je le pense",
   "L’ardoise porte la date 1932.": "je le vois",
   "On voit quatre fenêtres.": "je le vois"
  }
 },
 "G2-901": {
  "match|Relie.": {
   "le château fort #burg": "protéger le seigneur et les gens du village",
   "le lavoir #fr2-t-lavoir": "laver le linge",
   "le moulin à vent #muehle": "transformer le grain en farine",
   "le pont de pierre #fr2-t-pontrom": "passer la rivière",
   "le rempart #stadtmauer": "protéger toute la ville"
  },
  "ask|Quel besoin ?": {
   "De grandes ailes qui tournent": "moudre le grain~se protéger/traverser l’eau",
   "Des arches au-dessus de la rivière": "traverser l’eau~laver le linge/se protéger",
   "Un bassin d’eau sous un toit": "laver le linge~moudre le grain/se protéger",
   "Un mur très haut autour de la ville": "se protéger~laver le linge/moudre le grain"
  },
  "cell|Écris le nom du bâtiment.": {
   "honorer les dieux romains #fr2-t-temple → son nom": "le temple romain",
   "laver le linge #fr2-t-lavoir → son nom": "le lavoir",
   "passer la rivière #fr2-t-pontrom → son nom": "le pont de pierre",
   "protéger le seigneur et les gens du village #burg → son nom": "le château fort",
   "protéger toute la ville #stadtmauer → son nom": "le rempart",
   "transformer le grain en farine #muehle → son nom": "le moulin à vent"
  },
  "tf|Vrai ou faux ? Coche.": {
   "On lavait le linge dans le moulin.": "faux",
   "Des châteaux forts se visitent encore.": "vrai",
   "Des gens habitent dans d’anciens moulins.": "vrai",
   "Un château fort avait de très grandes fenêtres en bas.": "faux",
   "Un lavoir avait besoin d’eau.": "vrai",
   "Un rempart servait à moudre le grain.": "faux"
  }
 },
 "G3-201": {
  "match|Relie.": {
   "la plaque sur une maison #fr2-t-plaque": "dire qui a vécu ici ou ce qui s’est passé ici",
   "le monument aux morts #fr1-sm-monument": "porter le nom des soldats de la commune morts à la guerre",
   "le nom d’une rue #fr2-t-plaquerue": "rappeler une personne, un métier ou une date",
   "un bâtiment ancien #burg": "montrer comment on construisait autrefois"
  },
  "tf|Vrai ou faux ?": {
   "La mairie connaît l’origine des noms de rue.": "vrai",
   "Le monument aux morts porte le nom des maires.": "faux",
   "Un nom de rue reste toujours le même.": "faux",
   "On trouve des noms sur un monument aux morts.": "vrai",
   "Une date peut être un nom de rue.": "vrai",
   "Une plaque de rue donne le nom des habitants.": "faux",
   "Des rues portent le nom d’une femme.": "vrai"
  },
  "sort|Que rappelle le nom ? Coche.": {
   "place du 14-Juillet": "date",
   "rue Jean-Jaurès": "personne",
   "rue Louise-Michel": "personne",
   "rue de l’École": "bâtiment",
   "rue des Boulangers": "métier",
   "rue des Tanneurs": "métier",
   "rue du 8-Mai-1945": "date",
   "rue du Lavoir": "bâtiment",
   "rue du Moulin": "bâtiment"
  },
  "tf|Vrai ou faux, d’après le texte ?": {
   "Jean Jaurès voulait la paix.": "vrai",
   "Jean Jaurès était boulanger.": "faux",
   "Le 8 mai 1945 rappelle la fin de la guerre en Europe.": "vrai",
   "Le texte parle de trois sportifs.": "faux",
   "Louise Michel travaillait dans une école.": "vrai",
   "Louise Michel était médecin.": "faux"
  }
 },
 "G2-093": {
  "sort|Lis et coche.": {
   "Au Sahara, il pleut très rarement.": "le climat",
   "Aux pôles, il fait presque toujours froid.": "le climat",
   "Cet après-midi, il fait 21 °C dans la cour.": "la météo",
   "Dans les Alpes, il neige chaque hiver.": "le climat",
   "Demain, il y aura du vent à Lille.": "la météo",
   "En Bretagne, les hivers sont doux.": "le climat",
   "Hier, il a neigé dans mon jardin.": "la météo",
   "Il pleut ce matin à Brest.": "la météo",
   "Le brouillard se lève à Lyon.": "la météo",
   "Un orage arrive ce soir.": "la météo",
   "À Cayenne, il fait chaud toute l’année.": "le climat",
   "À Marseille, les étés sont secs.": "le climat"
  },
  "pick|Quels mots parlent du climat ? Coche deux réponses.": {
   "ce matin": "non",
   "chaque hiver": "oui",
   "demain": "non",
   "en général": "oui",
   "hier soir": "non",
   "toute l’année": "oui"
  },
  "sort|La météo ou le climat ?": {
   "Au Sahara, il pleut très rarement.": "le climat",
   "Aux pôles, il fait presque toujours froid.": "le climat",
   "Cet après-midi, il fait 21 °C dans la cour.": "la météo",
   "Dans les Alpes, il neige chaque hiver.": "le climat",
   "Demain, il y aura du vent à Lille.": "la météo",
   "En Bretagne, les hivers sont doux.": "le climat",
   "Hier, il a neigé dans mon jardin.": "la météo",
   "Il pleut ce matin à Brest.": "la météo",
   "Le brouillard se lève à Lyon.": "la météo",
   "Un orage arrive ce soir.": "la météo",
   "À Cayenne, il fait chaud toute l’année.": "le climat",
   "À Marseille, les étés sont secs.": "le climat"
  },
  "gap|Complète les définitions.": {
   "La météo dit le temps qu’il fait ___ ou demain, à un endroit.": "aujourd’hui",
   "Le climat dit le temps ___ d’une région.": "habituel",
   "Pour connaître le climat, on mesure pendant ___ ans.": "trente"
  }
 },
 "G3-865": {
  "match|Relie chaque zone à son paysage.": {
   "la zone froide": "Il fait froid presque toute l’année.",
   "la zone tempérée": "Il y a quatre saisons.",
   "la zone tropicale": "Il fait chaud toute l’année."
  },
  "ask|Lis la carte.": {
   "Dans quelle zone est la France métropolitaine ?": "la zone tempérée~la zone froide/la zone tropicale",
   "Quelle zone est autour de l’équateur ?": "la zone tropicale~la zone froide/la zone tempérée",
   "Quelle zone est près des pôles ?": "la zone froide~la zone tempérée/la zone tropicale"
  },
  "gap|Complète.": {
   "Autour de lui, il fait chaud : c’est la zone ___.": "tropicale",
   "La France métropolitaine est dans une zone ___.": "tempérée",
   "L’___ partage la Terre en deux moitiés.": "équateur",
   "Près des ___, c’est la zone froide.": "pôles"
  },
  "ask|Réponds.": {
   "Combien y a-t-il de zones froides ?": "2~1/4",
   "Combien y a-t-il de zones tempérées ?": "2~1/3",
   "Que se passe-t-il quand on va de l’équateur vers un pôle ?": "il fait plus froid~il fait plus chaud",
   "Quelle zone traverse l’Afrique en son milieu ?": "la zone tropicale~la zone froide"
  },
  "cell|Écris la zone : tropicale, tempérée ou froide.": {
   "Madagascar → sa zone": "tropicale",
   "le Brésil → sa zone": "tropicale",
   "le Congo → sa zone": "tropicale",
   "le Groenland → sa zone": "froide",
   "le Japon → sa zone": "tempérée",
   "le nord des États-Unis → sa zone": "tempérée",
   "le nord du Canada → sa zone": "froide",
   "l’Allemagne → sa zone": "tempérée",
   "l’Antarctique → sa zone": "froide"
  }
 },
 "G2-094": {
  "match|Quel temps fait-il là-bas en janvier ? Relie.": {
   "La Réunion": "Il fait chaud.",
   "Mayotte": "Il fait chaud.",
   "la France métropolitaine": "C’est l’hiver, il fait froid.",
   "la Guadeloupe": "Il fait chaud.",
   "la Guyane": "Il fait chaud.",
   "la Nouvelle-Calédonie": "Il fait chaud.",
   "la terre Adélie": "Il gèle, même en été."
  },
  "cell|Complète.": {
   "La Réunion → sa zone": "tropicale",
   "Mayotte → sa zone": "tropicale",
   "Saint-Pierre-et-Miquelon → sa zone": "tempérée",
   "la France métropolitaine → sa zone": "tempérée",
   "la Guadeloupe → sa zone": "tropicale",
   "la Guyane → sa zone": "tropicale",
   "la Nouvelle-Calédonie → sa zone": "tropicale",
   "la terre Adélie → sa zone": "froide"
  },
  "sort|Dans quelle valise ?": {
   "des gants épais": "la chercheuse",
   "des sandales": "Inès",
   "un bonnet de laine": "la chercheuse",
   "un maillot de bain": "Inès",
   "un manteau très chaud": "la chercheuse",
   "un tee-shirt fin": "Inès",
   "une robe légère": "Inès"
  }
 },
 "G2-095": {
  "fill|Écris le nom du paysage.": {
   "#fr1-sm-desert": "le désert",
   "#fr1-sm-foretdense": "la forêt dense",
   "#fr2-t-prairie": "la prairie",
   "#fr2-t-savane": "la savane"
  },
  "match|Relie chaque nom à sa description.": {
   "la forêt dense": "des arbres très hauts et serrés",
   "la prairie": "des herbes et des fleurs, peu d’arbres",
   "la savane": "de hautes herbes et quelques arbres",
   "le désert": "presque pas de plantes"
  },
  "cell|Écris le nom du paysage.": {
   "de hautes herbes et quelques arbres / une saison sèche, une saison des pluies #fr2-t-savane → le nom": "la savane",
   "des arbres très hauts et serrés / beaucoup d’eau, toute l’année #fr1-sm-foretdense → le nom": "la forêt dense",
   "des herbes et des fleurs, peu d’arbres / de la pluie en toute saison #fr2-t-prairie → le nom": "la prairie",
   "presque pas de plantes / presque jamais de pluie #fr1-sm-desert → le nom": "le désert"
  },
  "ask|Réponds.": {
   "Où pleut-il presque toute l’année ?": "dans la forêt dense~dans le désert",
   "Où trouve-t-on de hautes herbes et peu d’arbres ?": "dans la savane~dans la forêt dense",
   "Quel paysage trouve-t-on au Sahara ?": "un désert~une prairie",
   "Quel paysage trouve-t-on en Amazonie ?": "une forêt dense~une savane"
  },
  "tf|Vrai ou faux ? Coche.": {
   "Il fait chaud dans tous les déserts.": "faux",
   "Des plantes poussent dans le désert.": "vrai",
   "Le désert est un lieu sans plantes.": "faux",
   "L’Antarctique est un désert glacé toute l’année.": "vrai"
  },
  "ask|Chaque phrase contient une erreur. Coche la bonne phrase.": {
   "Dans la forêt dense, il ne pleut presque jamais.": "Il pleut toute l’année.~Il gèle souvent./Il neige toute l’année.",
   "Dans la prairie, il n’y a que du sable.": "Il y a surtout de l’herbe.~Il y a de la glace./Il y a des palmiers.",
   "Dans la savane, les arbres sont très serrés.": "Il y a quelques arbres.~Il n’y a pas d’herbe./Il n’y a que des sapins.",
   "Dans le désert du Sahara, l’herbe est haute et verte.": "Il n’y a presque pas de plantes.~Il y a des sapins./Il y a une forêt.",
   "En Antarctique, il fait très chaud.": "C’est un désert froid.~C’est une forêt./C’est une savane."
  }
 },
 "G2-777": {
  "match|Relie le lieu à la maison.": {
   "au Groenland #fr2-y-reg-banquise": "La maison est en bois coloré, au bord de la mer glacée.",
   "au bord du Sahara #fr1-sm-desert": "Les murs épais gardent la fraîcheur.",
   "dans l’Himalaya #fr1-sm-hautemontagne": "La maison est près des champs en terrasses.",
   "en Amazonie #fr1-sm-foretdense": "La maison est sur des pilotis.",
   "à Tokyo #fr2-y-pays-ville": "La maison est dans une tour, faute de place."
  },
  "cell|Complète avec le texte.": {
   "la difficulté → au Groenland": "le froid",
   "la difficulté → au bord du Sahara": "la chaleur",
   "la difficulté → dans l’Himalaya": "la pente",
   "la difficulté → en Amazonie": "l’eau qui monte",
   "la difficulté → à Tokyo": "le manque de place",
   "un moyen de transport → au Groenland": "un bateau",
   "un moyen de transport → au bord du Sahara": "un camion",
   "un moyen de transport → dans l’Himalaya": "un yak",
   "un moyen de transport → en Amazonie": "une pirogue",
   "un moyen de transport → à Tokyo": "le métro"
  },
  "tf|Vrai ou faux ? Coche.": {
   "Au Groenland, tout le monde habite dans un igloo.": "faux",
   "Au bord du Sahara, il pleut souvent.": "faux",
   "Dans tous ces lieux, des enfants vont à l’école.": "vrai",
   "La maison change selon le climat.": "vrai"
  }
 },
 "G1-854": {
  "ask|Coche la bonne réponse.": {
   "La montagne est…": "haute, avec des pentes~plate comme une table",
   "La plaine est…": "basse et plate~haute et pointue",
   "La rivière coule…": "dans la vallée~au sommet",
   "Le plateau est…": "plat et en hauteur~pointu"
  },
  "match|Relie chaque mot à sa définition.": {
   "la montagne": "un relief très haut, avec des pentes fortes",
   "la plaine": "une étendue basse et presque plate",
   "la vallée": "un creux allongé où coule souvent une rivière",
   "le plateau": "une étendue presque plate, mais en hauteur"
  }
 },
 "G2-588": {
  "ask|Que choisis-tu ?": {
   "Pour la montagne": "de la pâte à modeler~de l’eau/un ruban",
   "Pour la neige du sommet": "du coton~du sable/une feuille verte",
   "Pour la rivière": "un ruban bleu~un caillou gris/une gomme",
   "Pour les arbres": "des brindilles~des pièces/du coton bleu"
  },
  "match|Relie chaque relief à la façon de le construire.": {
   "la colline": "Je fais une petite bosse arrondie.",
   "la montagne": "J’empile de la pâte, haut et pointu.",
   "la plaine": "J’étale la pâte bien à plat, en bas.",
   "la vallée": "Je creuse un long sillon.",
   "le plateau": "Je fais un gros bloc haut, tout plat au sommet."
  },
  "ask|On verse un peu d’eau sur la maquette.": {
   "Au bout, l’eau s’arrête…": "au plus bas~au milieu de la pente/au plus haut",
   "Au sommet de la montagne, l’eau…": "descend~remonte/reste en l’air"
  },
  "tf|Vrai ou faux ?": {
   "Vue de dessus, une montagne montre bien sa hauteur.": "faux",
   "Une carte montre un lieu vu de dessus.": "vrai",
   "Une montagne est plus basse qu’une plaine.": "faux",
   "Une rivière coule de la mer vers la montagne.": "faux",
   "Vue de côté, on voit bien les hauteurs.": "vrai",
   "Vue de dessus, une route est une ligne.": "vrai"
  }
 },
 "G2-096": {
  "gap|Complète.": {
   "Un fleuve se jette dans la ___.": "mer"
  },
  "sort|Fleuve ou rivière ?": {
   "La Garonne va jusqu’à l’océan.": "un fleuve",
   "La Loire se jette dans l’océan Atlantique.": "un fleuve",
   "La Marne se jette dans la Seine.": "une rivière",
   "La Saône se jette dans le Rhône.": "une rivière",
   "La Seine se jette dans la Manche.": "un fleuve",
   "Le Lot se jette dans la Garonne.": "une rivière",
   "Le Rhône se jette dans la Méditerranée.": "un fleuve",
   "L’Allier se jette dans la Loire.": "une rivière"
  },
  "cell|Suis chaque ligne bleue jusqu’au bout.": {
   "la Loire → fleuve ou rivière ?": "fleuve",
   "la Loire → il ou elle se jette dans…": "l’océan Atlantique",
   "la Marne → fleuve ou rivière ?": "rivière",
   "la Marne → il ou elle se jette dans…": "la Seine",
   "la Seine → fleuve ou rivière ?": "fleuve",
   "la Seine → il ou elle se jette dans…": "la Manche",
   "l’Allier → fleuve ou rivière ?": "rivière",
   "l’Allier → il ou elle se jette dans…": "la Loire"
  }
 },
 "G3-730": {
  "ask|Coche.": {
   "Le Nil est…": "un fleuve~un désert/une montagne",
   "Le Sahara est…": "un désert~un fleuve/une montagne",
   "Les Alpes sont…": "des montagnes~des déserts/des fleuves",
   "L’Himalaya est…": "une chaîne de montagnes~un désert/un fleuve"
  },
  "cell|Écris la lettre et le continent.": {
   "le Mississippi → continent": "Amérique du Nord",
   "le Nil → continent": "Afrique",
   "le Sahara → continent": "Afrique",
   "les Alpes → continent": "Europe",
   "les Andes → continent": "Amérique du Sud",
   "les Rocheuses → continent": "Amérique du Nord",
   "l’Amazone → continent": "Amérique du Sud",
   "l’Atlas → continent": "Afrique",
   "l’Himalaya → continent": "Asie"
  },
  "gap|Qui suis-je ?": {
   "Je longe toute l’Amérique du Sud. Je suis une chaîne de montagnes. ___": "les Andes",
   "Je suis en Afrique. Il pleut très peu chez moi. ___": "le Sahara",
   "Je suis en Asie. J’ai le plus haut sommet du monde. ___": "l’Himalaya",
   "Je suis en Europe. J’ai des sommets blancs. ___": "les Alpes",
   "Je suis un fleuve d’Amérique du Nord. ___": "le Mississippi",
   "Je suis un fleuve. Je traverse l’Égypte. ___": "le Nil",
   "Je suis un fleuve. Je traverse une immense forêt. ___": "l’Amazone",
   "Je suis une chaîne de montagnes d’Amérique du Nord. ___": "les Rocheuses"
  }
 },
 "G2-097": {
  "sort|Qu’est-ce qui change quand on grandit ?": {
   "la longueur de mes cheveux": "cela change",
   "la taille de mes pieds": "cela change",
   "le lieu où je suis né ou née": "cela reste",
   "le nombre de mes doigts": "cela reste",
   "ma date de naissance": "cela reste",
   "ma force": "cela change",
   "ma taille": "cela change",
   "mes dents": "cela change",
   "mes empreintes de doigts": "cela reste"
  },
  "sort|En grandissant…": {
   "ce que je sais faire": "cela change",
   "la longueur de mes cheveux": "cela change",
   "la taille de mes pieds": "cela change",
   "le lieu où je suis né ou née": "cela reste",
   "le nombre de mes doigts": "cela reste",
   "ma date de naissance": "cela reste",
   "ma force": "cela change",
   "ma taille": "cela change",
   "mes dents": "cela change",
   "mes empreintes de doigts": "cela reste"
  },
  "tf|Vrai ou faux ?": {
   "Chaque corps est différent.": "vrai",
   "Des lunettes aident à mieux voir.": "vrai",
   "On peut se moquer d’un corps pour rire.": "faux",
   "Tout le monde grandit à la même vitesse.": "faux",
   "Un fauteuil roulant aide à se déplacer.": "vrai",
   "Être grand, c’est être plus intelligent.": "faux"
  }
 },
 "G2-098": {
  "ask|Que fais-tu ?": {
   "Karim est aux toilettes. Tu veux entrer.": "Je frappe et j’attends la réponse.~J’ouvre la porte.",
   "La porte de la chambre de ta sœur est fermée.": "Je frappe avant d’entrer.~J’entre en courant.",
   "Léa se change après la piscine.": "Je la laisse seule derrière le rideau.~Je regarde sous le rideau.",
   "Malo ne veut pas de bisou.": "Je lui fais un signe de la main.~Je lui fais un bisou quand même.",
   "Tu as une photo de Jeanne sur une tablette.": "Je lui demande avant de la montrer.~Je l’envoie à tout le monde.",
   "Tu trouves le carnet secret de Noé.": "Je le lui rends sans le lire.~Je le lis à la classe.",
   "Tu veux prendre Awa en photo.": "Je lui demande si elle est d’accord.~Je la prends en cachette."
  },
  "sort|Est-ce que cela respecte l’intimité ?": {
   "Je demande avant de prendre une photo.": "oui",
   "Je fouille dans le sac d’un camarade.": "non",
   "Je frappe avant d’entrer.": "oui",
   "Je lis le journal intime de ma sœur.": "non",
   "Je me change à l’abri.": "oui",
   "Je montre une photo sans demander.": "non",
   "Je rends un carnet sans le lire.": "oui",
   "J’ouvre la porte des toilettes sans frapper.": "non"
  },
  "gap|Complète la règle.": {
   "Je peux dire ___, même à quelqu’un que j’aime.": "non",
   "Mon corps est à ___.": "moi",
   "Un secret qui me fait du mal, je le dis à un ___ de confiance.": "adulte"
  }
 },
 "G2-099": {
  "ask|Quelle qualité montre-t-il ou montre-t-elle ?": {
   "Awa partage son goûter.": "généreuse~attentive/drôle",
   "Inès fait rire ses amis.": "drôle~calme/patiente",
   "Karim ose parler devant la classe.": "courageux~calme/patient",
   "Léa attend son tour sans se fâcher.": "patiente~curieuse/drôle",
   "Malo pose beaucoup de questions.": "curieux~calme/courageux",
   "Noé écoute bien la consigne.": "attentif~drôle/généreux"
  }
 },
 "G2-100": {
  "ask|Quel mot convient le mieux ?": {
   "Deux adultes s’aiment et vivent ensemble.": "l’amour~la camaraderie",
   "Inès et Noé se choisissent toujours et se font confiance.": "l’amitié~la camaraderie",
   "Karim et Jeanne travaillent dans la même équipe.": "la camaraderie~l’amour",
   "Malo a de la tendresse pour une voisine âgée.": "l’affection~l’amour",
   "Une maman aime son fils plus que tout.": "l’amour~la camaraderie"
  },
  "pick|Que trouve-t-on dans tous les bons liens ? Coche trois réponses.": {
   "on commande l’autre": "non",
   "on peut dire non": "oui",
   "on se fait peur": "non",
   "on se moque": "non",
   "on se respecte": "oui",
   "on s’écoute": "oui"
  },
  "sort|Quel mot convient le mieux ?": {
   "Awa a de la tendresse pour le chat de la gardienne.": "affection",
   "Deux adultes s’aiment et décident de vivre ensemble.": "amour",
   "Inès et Noé se choisissent et se font confiance.": "amitié",
   "Karim et Jeanne travaillent ensemble en classe.": "camaraderie",
   "Léa confie un secret joyeux à sa meilleure amie.": "amitié",
   "Malo a de la tendresse pour une voisine âgée.": "affection",
   "Toute l’équipe range les ballons.": "camaraderie",
   "Un père aime sa fille plus que tout.": "amour"
  },
  "gap|Complète avec ce que tous les bons liens ont en commun.": {
   "Je ___ l’autre et il me respecte.": "respecte",
   "Je peux dire ___ et il m’écoute.": "non",
   "J’___ ce qu’il me dit.": "écoute"
  },
  "tf|Lis et coche.": {
   "On peut avoir un ami bien plus âgé.": "vrai",
   "On ne peut avoir qu’un ami.": "faux",
   "On peut dire non à un ami.": "vrai",
   "Un ami peut m’obliger à garder un secret.": "faux",
   "Deux vrais amis pensent toujours pareil.": "faux",
   "Une fille et un garçon peuvent être amis.": "vrai"
  }
 },
 "G2-810": {
  "sort|Est-ce bon pour l’amitié ?": {
   "Elle accepte que je joue aussi avec d’autres.": "oui",
   "Elle me force à lui donner mon goûter.": "non",
   "Elle raconte mon secret à la classe.": "non",
   "Elle s’excuse quand elle se trompe.": "oui",
   "Il me dit : « Fais ça, ou je ne joue plus avec toi. »": "non",
   "Il me défend si l’on se moque de moi.": "oui",
   "Il m’interdit de jouer avec d’autres.": "non",
   "Il m’écoute.": "oui",
   "Il se moque de moi devant les autres.": "non",
   "Il se réjouit quand je réussis.": "oui"
  },
  "gap|Complète.": {
   "S’excuser, c’est dire ce que j’ai ___ et proposer de ….": "fait",
   "S’excuser, c’est dire ce que j’ai … et proposer de ___.": "réparer",
   "Un ami, je peux lui faire ___.": "confiance"
  },
  "sort|Une vraie excuse ?": {
   "Bon, pardon, voilà.": "non",
   "Je regrette d’avoir ri de toi.": "oui",
   "Tu as mal ? Pardon de t’avoir fait tomber.": "oui",
   "J’ai perdu ton livre. Je t’aide à le chercher.": "oui",
   "Pardon si tu es un bébé.": "non",
   "Pardon, mais c’est ta faute.": "non"
  }
 },
 "G2-748": {
  "sort|Est-ce juste ?": {
   "Chacun peut parler à son tour.": "juste",
   "La classe choisit un jeu que Noé peut faire en fauteuil.": "juste",
   "On apprend à bien dire le prénom de la nouvelle élève.": "juste",
   "On laisse Awa seule à cause de sa couleur de peau.": "injuste",
   "On lit la consigne à voix haute pour Karim qui voit mal.": "juste",
   "Tout le monde peut s’inscrire au club, filles et garçons.": "juste",
   "« Pas de filles dans l’équipe ! »": "injuste",
   "« Ta famille ne croit pas comme nous, pars d’ici. »": "injuste",
   "« Tu as un accent, tu ne lis pas. »": "injuste",
   "« Tu es en fauteuil, tu ne peux pas venir à la fête. »": "injuste"
  },
  "gap|Complète.": {
   "Je peux aider, dire ___ ou prévenir un ….": "non",
   "Je peux aider, dire … ou prévenir un ___.": "adulte",
   "Nous sommes différents, mais nous avons les mêmes ___.": "droits"
  },
  "sort|Juste ou injuste ?": {
   "Chacun peut parler à son tour.": "juste",
   "La classe choisit un jeu que Noé peut faire en fauteuil.": "juste",
   "On apprend à bien dire le prénom de la nouvelle élève.": "juste",
   "On laisse Awa seule à cause de sa couleur de peau.": "injuste",
   "On lit la consigne à voix haute pour Karim qui voit mal.": "juste",
   "Tout le monde peut s’inscrire au club, filles et garçons.": "juste",
   "« Pas de filles dans l’équipe ! »": "injuste",
   "« Ta famille ne croit pas comme nous, pars d’ici. »": "injuste",
   "« Tu as un accent, tu ne lis pas. »": "injuste",
   "« Tu es en fauteuil, tu ne peux pas venir à la fête. »": "injuste"
  },
  "ask|Que peux-tu faire ?": {
   "Noé ne peut pas monter les marches en fauteuil.": "Je cherche avec un adulte un autre chemin.~Je pars sans lui.",
   "On se moque de l’accent de Malo.": "Je dis : « Arrête, écoute-le. »~J’imite son accent.",
   "Un groupe dit : « Pas de filles ! »": "Je dis : « C’est injuste, tout le monde joue. »~Je me tais et je ris.",
   "Un élève refuse de jouer avec Awa à cause de sa couleur de peau.": "Je joue avec Awa et je préviens un adulte.~Je fais comme lui."
  }
 },
 "G1-021": {
  "tf|Lis et coche.": {
   "Chacun choisit ce qui lui plaît.": "vrai",
   "Pleurer, c’est pour les filles.": "faux",
   "Le rose est réservé aux filles.": "faux",
   "Tous ces jouets sont pour tout le monde.": "vrai",
   "Un garçon peut jouer à la poupée.": "vrai",
   "Une fille doit toujours être sage.": "faux",
   "Une fille peut jouer au camion.": "vrai"
  },
  "sort|Est-ce un stéréotype ?": {
   "« Jeanne aime le football. »": "non",
   "« Karim danse chaque mercredi. »": "non",
   "« Le rose, c’est pour les filles. »": "oui",
   "« Les femmes ne réparent pas les voitures. »": "oui",
   "« Les filles n’aiment pas les camions. »": "oui",
   "« Les garçons ne pleurent pas. »": "oui",
   "« Les garçons sont nuls en danse. »": "oui",
   "« Mon frère aime le rose. »": "non",
   "« Tout le monde peut pleurer. »": "non",
   "« Une femme conduit la grue du chantier. »": "non"
  },
  "gap|Récris pour tout le monde.": {
   "Le rose est une ___ pour tous.": "couleur",
   "Les ___ peuvent aimer les camions.": "enfants",
   "Tous les enfants peuvent ___.": "danser",
   "Tout le monde a le ___ de pleurer.": "droit",
   "Une femme peut être ___.": "mécanicienne"
  },
  "ask|Observe la page.": {
   "Comment les jouets sont-ils rangés ?": "filles d’un côté, garçons de l’autre~par prix",
   "Quel mot dit-on seulement aux filles ?": "jolie~fort/rapide",
   "Quel mot dit-on seulement aux garçons ?": "fort~douce/jolie",
   "Quelle couleur a-t-on mise pour les filles ?": "le rose~le bleu/le vert"
  }
 },
 "G2-817": {
  "sort|Faut-il prévenir un adulte ?": {
   "Awa n’a pas fini son dessin.": "non, ce n’est pas grave",
   "Inès a marché sur la ligne de la marelle.": "non, ce n’est pas grave",
   "Jeanne a oublié de dire merci une fois.": "non, ce n’est pas grave",
   "Karim a mangé son pain avant sa soupe.": "non, ce n’est pas grave",
   "Malo a mis son bonnet à l’envers.": "non, ce n’est pas grave",
   "Quelqu’un envoie des messages méchants à Noé.": "oui, j’alerte",
   "Tous les jours, un groupe insulte Léa.": "oui, j’alerte",
   "Un grand prend l’argent de Karim.": "oui, j’alerte",
   "Un élève est tombé et il ne se relève pas.": "oui, j’alerte",
   "Un élève grimpe sur le toit du préau.": "oui, j’alerte"
  },
  "gap|Complète.": {
   "Le numéro contre le harcèlement est le ___.": "3018"
  },
  "ask|Dispute ou harcèlement ?": {
   "Chaque jour, trois élèves cachent les affaires de Léa.": "du harcèlement~une dispute",
   "Chaque matin, on empêche Jeanne de s’asseoir.": "du harcèlement~une dispute",
   "Depuis un mois, un groupe insulte Karim en ligne.": "du harcèlement~une dispute",
   "Inès et Awa crient pour choisir la musique.": "une dispute~du harcèlement",
   "Noé et Malo veulent le même ballon. Ils crient, puis ils rejouent.": "une dispute~du harcèlement"
  },
  "gap|Complète les trois signes du harcèlement.": {
   "Cela se ___.": "répète",
   "C’est fait ___.": "exprès",
   "La victime n’arrive pas à se défendre ___.": "seule"
  },
  "pick|Que peut faire un témoin ? Coche deux réponses.": {
   "dire stop, si c’est sans danger": "oui",
   "filmer la scène": "non",
   "prévenir un adulte": "oui",
   "rester avec la victime": "oui",
   "rire avec le groupe": "non",
   "se taire": "non"
  }
 },
 "G2-416": {
  "sort|Est-ce un piège ?": {
   "de l’eau sur le carrelage": "un piège",
   "un fil qui traverse le couloir": "un piège",
   "un jouet sur l’escalier": "un piège",
   "un livre sur l’étagère": "pas de danger",
   "un manteau au crochet": "pas de danger",
   "un sac dans l’allée": "un piège",
   "un tapis au coin relevé": "un piège",
   "un tapis bien à plat": "pas de danger",
   "une boîte de crayons fermée": "pas de danger",
   "une chaise rangée": "pas de danger"
  },
  "match|Relie le piège au bon geste.": {
   "de l’eau par terre": "J’essuie avec une serpillière.",
   "un fil électrique abîmé": "Je n’y touche pas, je préviens.",
   "un jouet sur la marche": "Je le remets dans la caisse à jouets.",
   "un sac dans l’allée": "Je le range sous la table."
  },
  "sort|Qui agit ?": {
   "Il y a de l’eau sur le sol.": "moi",
   "Le coin du tapis se relève.": "moi",
   "Le fil de la lampe est abîmé.": "un adulte",
   "Un jouet est sur l’escalier.": "moi",
   "Un produit pour déboucher l’évier est par terre.": "un adulte",
   "Un sac est au milieu de l’allée.": "moi",
   "Une casserole bout sur le feu.": "un adulte",
   "Une fenêtre est cassée.": "un adulte"
  },
  "ask|Que fais-tu ?": {
   "Le fil de la lampe est abîmé.": "Je n’y touche pas et je préviens.~J’essaie de réparer sans aide.",
   "Une casserole bout sur le feu.": "Je reste loin.~Je la déplace sans aide.",
   "Une fenêtre est cassée.": "Je n’y touche pas et je préviens.~J’essaie de réparer sans aide."
  },
  "gap|Complète.": {
   "Ce qui coupe, brûle ou électrise, c’est pour un ___. Moi, je ….": "adulte",
   "Ce qui coupe, brûle ou électrise, c’est pour un …. Moi, je ___.": "préviens"
  }
 },
 "G2-686": {
  "match|Relie le numéro à celui qui répond.": {
   "15": "le Samu",
   "17": "la police et la gendarmerie",
   "18": "les pompiers",
   "112": "le numéro d’urgence de toute l’Europe",
   "114": "le numéro par SMS"
  },
  "tf|Vrai ou faux ? Coche.": {
   "Il faut être adulte pour appeler.": "faux",
   "Je parle calmement.": "vrai",
   "Je peux appeler même si j’hésite.": "vrai",
   "Je raccroche dès que j’ai parlé.": "faux",
   "J’appelle pour vérifier que le numéro marche.": "faux",
   "L’appel est gratuit.": "vrai"
  },
  "ask|Quel numéro appelles-tu ?": {
   "En Espagne, une voiture a percuté un arbre.": "112~17/3018",
   "La cuisine du voisin brûle.": "18~17/3018",
   "Mamie a très mal à la poitrine.": "15~119/17",
   "Un homme casse la vitre d’un magasin.": "17~114/15",
   "Une dame sourde voit un feu. Elle envoie un message.": "114~15/17"
  },
  "cell|Au téléphone, je réponds à trois questions. Écris la lettre.": {
   "Où ? → lettre": "B",
   "Qui ? → lettre": "A",
   "Quoi ? → lettre": "C"
  }
 },
 "G2-680": {
  "sort|Prudent ou dangereux ?": {
   "Je cours derrière le car.": "dangereux",
   "Je garde ma place pendant tout le trajet.": "prudent",
   "Je joue au ballon à l’arrêt.": "dangereux",
   "Je laisse mon sac dans l’allée.": "dangereux",
   "Je me lève quand le car roule.": "dangereux",
   "Je monte sans pousser.": "prudent",
   "Je traverse juste devant le car arrêté.": "dangereux",
   "J’attache ma ceinture dans le car.": "prudent",
   "J’attends loin du bord du trottoir.": "prudent",
   "J’attends que le car soit parti pour traverser.": "prudent"
  },
  "sort|Quand le fait-on ?": {
   "Je cherche le passage piéton.": "après la descente",
   "Je fais signe au conducteur.": "en attendant le car",
   "Je garde ma place jusqu’à l’arrêt.": "dans le car",
   "Je laisse descendre avant de monter.": "en attendant le car",
   "Je laisse partir le car avant de traverser.": "après la descente",
   "Je range mon sac sous le siège.": "dans le car",
   "Je regarde des deux côtés.": "après la descente",
   "J’attache ma ceinture.": "dans le car",
   "J’attends loin du bord.": "en attendant le car"
  },
  "ask|Pourquoi ?": {
   "Pourquoi attacher sa ceinture ?": "elle me retient si le car freine~elle empêche de dormir",
   "Pourquoi attendre loin du bord ?": "le car passe tout près~on monte plus vite",
   "Pourquoi garder le sac hors de l’allée ?": "on pourrait trébucher dessus~il serait trop lourd",
   "Pourquoi ne pas traverser devant le car ?": "les voitures ne me voient pas~le chemin est plus long"
  }
 },
 "G2-813": {
  "sort|Comment est cette situation ?": {
   "Dans un jeu en ligne, quelqu’un demande ma photo.": "bizarre",
   "La maîtresse m’explique un exercice.": "normale",
   "Le bibliothécaire me demande le titre d’un livre.": "normale",
   "Ma tante, qui est prévenue, vient me chercher.": "normale",
   "Mamie m’offre un livre pour mon anniversaire.": "normale",
   "Un copain m’invite à jouer aux billes.": "normale",
   "Un grand cousin insiste pour un bisou.": "bizarre",
   "Un monsieur en voiture me demande de monter.": "bizarre",
   "Un voisin me demande de garder un secret qui me gêne.": "bizarre",
   "Une dame que je ne connais pas veut m’emmener voir des chiots.": "bizarre"
  },
  "gap|Les trois gestes : complète.": {
   "Je dis ___.": "non",
   "Je m’en ___.": "vais",
   "J’en ___ à un adulte.": "parle"
  },
  "ask|Que fais-tu ?": {
   "On te dit : « C’est notre secret, ne dis rien. » Tu te sens mal.": "Je le raconte à un adulte de confiance.~Je garde le secret pour toujours.",
   "Quelqu’un te demande ta photo dans un jeu.": "Je n’envoie rien et j’en parle.~Je l’envoie vite.",
   "Un monsieur te demande de l’aider à chercher son chat.": "Je m’éloigne et je préviens un adulte.~Je le suis.",
   "Une voisine veut te ramener. Tu ne savais pas qu’elle viendrait.": "Je demande d’abord à l’adulte qui me garde.~Je monte dans sa voiture."
  },
  "gap|Complète la règle.": {
   "Ce n’est jamais ma ___.": "faute",
   "Je ___ avant de partir avec quelqu’un.": "demande",
   "Je peux dire ___, même à un adulte.": "non",
   "Si l’on ne m’écoute pas, j’en parle à un ___ adulte.": "autre"
  },
  "gap|Complète.": {
   "Je peux aussi appeler le ___. C’est gratuit, jour et nuit.": "119"
  }
 },
 "G2-677": {
  "sort|Que lis-tu ?": {
   "Achète vite les baskets Fuzo !": "une publicité",
   "Avec Croustimax, la journée est magique !": "une publicité",
   "Ce jouet a besoin de deux piles.": "une information",
   "Demande la voiture Turbix à tes parents !": "une publicité",
   "La bibliothèque est fermée lundi.": "une information",
   "La piscine ouvre à 14 heures.": "une information",
   "Le bus numéro 3 passe à la gare.": "une information",
   "Le pain contient de la farine et de l’eau.": "une information",
   "Le stylo Plim, le meilleur du monde !": "une publicité",
   "Tout le monde veut le sac Zazi !": "une publicité"
  },
  "ask|Réponds.": {
   "Peux-tu aimer un objet et ne pas l’acheter ?": "oui~non",
   "Que veut une publicité ?": "nous faire acheter~nous faire rire/nous faire lire",
   "Qui paie la publicité ?": "celui qui vend~les élèves/l’école"
  },
  "sort|Peut-on le vérifier, ou est-ce exagéré ?": {
   "C’est la voiture la plus géniale du monde.": "c’est exagéré",
   "Elle coûte 30 euros.": "on peut vérifier",
   "Elle marche avec deux piles.": "on peut vérifier",
   "Elles coûtent 40 euros.": "on peut vérifier",
   "Elles existent en pointure 32.": "on peut vérifier",
   "La voiture est bleue.": "on peut vérifier",
   "Les baskets sont rouges.": "on peut vérifier",
   "Tous tes amis t’admireront.": "c’est exagéré",
   "Tout le monde la veut.": "c’est exagéré",
   "Tu cours plus vite que tous tes amis.": "c’est exagéré",
   "Tu ne t’ennuieras plus jamais.": "c’est exagéré",
   "Tu n’auras jamais mal aux pieds.": "c’est exagéré"
  }
 }
};
const SEQ = {
 "G2-064": [["Rien ne bouge. #fr2-t-dent1", "La dent bouge. #fr2-t-dent2", "La dent est tombée. #fr2-t-dent3", "La nouvelle pousse. #fr2-t-dent4"]],
 "G2-065": [["#fr2-t-carie1", "#fr2-t-carie2", "#fr2-t-carie3"]],
 "G1-752": [["Je mets du dentifrice sur la brosse.", "Je brosse le dessus des dents, d’avant en arrière. #fr2-t-brdessus", "Je brosse le dehors, de la gencive vers la dent. #fr2-t-brdehors", "Je brosse le dedans, de la gencive vers la dent. #fr2-t-brdedans", "Je crache le dentifrice."]],
 "G2-601": [["L’abeille se pose sur une fleur. #fr2-t-abe1", "Le pollen se colle à ses poils. #fr2-t-abe2", "Elle vole vers une autre fleur. #fr2-t-abe3", "Le pollen tombe sur la nouvelle fleur. #fr2-t-abe4"], ["L’abeille se pose sur une fleur. #fr2-t-abe1", "Le pollen se colle à ses poils. #fr2-t-abe2", "Elle vole vers une autre fleur. #fr2-t-abe3", "Le pollen tombe sur la nouvelle fleur. #fr2-t-abe4", "La fleur fane et un fruit se forme."]],
 "G2-595": [["près du radiateur : 15 minutes #fr2-y-g-radiateur", "dehors, au soleil : 30 minutes #fr2-y-g-soleil", "sur la table de la classe : 50 minutes #fr2-y-g-table", "dans le réfrigérateur : 180 minutes #fr2-y-g-frigo"], ["près du radiateur : 20 minutes #fr2-y-g-radiateur", "dehors, au soleil : 35 minutes #fr2-y-g-soleil", "sur la table de la classe : 60 minutes #fr2-y-g-table", "dans le réfrigérateur : 200 minutes #fr2-y-g-frigo"], ["près du radiateur : 10 minutes #fr2-y-g-radiateur", "dehors, au soleil : 25 minutes #fr2-y-g-soleil", "sur la table de la classe : 45 minutes #fr2-y-g-table", "dans le réfrigérateur : 170 minutes #fr2-y-g-frigo"], ["près du radiateur : 20 minutes #fr2-y-g-radiateur", "dehors, au soleil : 40 minutes #fr2-y-g-soleil", "sur la table de la classe : 55 minutes #fr2-y-g-table", "dans le réfrigérateur : 190 minutes #fr2-y-g-frigo"], ["près du radiateur : 15 minutes #fr2-y-g-radiateur", "dehors, au soleil : 35 minutes #fr2-y-g-soleil", "sur la table de la classe : 60 minutes #fr2-y-g-table", "dans le réfrigérateur : 210 minutes #fr2-y-g-frigo"]],
 "G2-682": [["Je colle un mouchoir au fond du verre.", "Je retourne le verre.", "J’enfonce le verre bien droit dans l’eau.", "Je sors le verre de l’eau, bien droit.", "Je touche le mouchoir : il est sec."]],
 "G2-070": [["Le gobelet du haut est plein d’eau. #fr2-t-air1", "On penche l’autre gobelet : des bulles montent. #fr2-t-air2", "L’air remplit peu à peu le gobelet du haut. #fr2-t-air3", "Le gobelet du haut est plein d’air. #fr2-t-air4"]],
 "G2-071": [["Je découpe la pointe et le carré. #fr2-t-gir1", "Je les fixe aux deux bouts de la paille. #fr2-t-gir2", "L’adulte pique la paille sur la gomme du crayon. #fr2-t-gir3", "Je plante le crayon dans un pot et je teste au vent. #fr2-t-gir4"]],
 "G2-075": [["D’abord, je colle le tube debout sur le socle.", "Sur ce tube, je fixe le support et l’ampoule.", "Je relie deux fils au support de l’ampoule.", "Je relie ces fils à l’interrupteur et à la pile.", "Enfin, j’appuie sur l’interrupteur et je vérifie."]],
 "G2-702": [["Je découpe un poisson et une longue bande de carton. #fr1-sx2-kort1", "L’adulte perce un trou dans la carte et dans la bande. #fr1-sx2-kort2", "Je fixe la bande avec une attache parisienne. #fr1-sx2-kort3", "Je colle le poisson au bout et je le fais sauter. #fr1-sx2-kort4"]],
 "G2-800": [["Je mouille mes mains.", "Je prends du savon.", "Je frotte la paume et le dos des mains pendant trente secondes.", "Je rince à l’eau.", "Je sèche mes mains."]],
 "G2-911": [["Ce matin, j’ai pris mon petit déjeuner.", "L’an dernier, j’étais en CP.", "Louis XIV habitait à Versailles.", "Les Gaulois construisaient des maisons en bois.", "Un artiste peignait un cheval dans une grotte."], ["Ce matin, j’ai pris mon petit déjeuner.", "Papa avait huit ans. Il apprenait à nager.", "Louis XIV habitait à Versailles.", "Les Gaulois construisaient des maisons en bois.", "Un artiste peignait un cheval dans une grotte."]],
 "G3-893": [["une année", "une décennie", "un siècle", "un millénaire"], ["une semaine", "une année", "une décennie", "un siècle", "un millénaire"], ["un mois", "une année", "deux décennies", "un siècle", "deux siècles"], ["un jour", "un mois", "une décennie", "trois décennies", "un siècle"]],
 "G2-088": [["Préhistoire", "Antiquité", "Moyen Âge", "Temps modernes", "Époque contemporaine"]],
 "G3-736": [["l’écriture #fr2-t-tablette", "l’imprimerie #fr2-t-presse", "le Web #fr2-t-web"], ["l’écriture #fr2-t-tablette", "le train #vehicles/train", "le Web #fr2-t-web"], ["l’imprimerie #fr2-t-presse", "le téléphone #fr2-t-telmur", "le Web #fr2-t-web"], ["l’écriture #fr2-t-tablette", "l’imprimerie #fr2-t-presse", "le train #vehicles/train"], ["l’imprimerie #fr2-t-presse", "le train #vehicles/train", "le Web #fr2-t-web"], ["l’écriture : vers 3300 av. J.-C. #fr2-t-tablette", "l’imprimerie de Gutenberg : vers 1450 #fr2-t-presse", "la photographie : vers 1827 #fr2-t-appareil", "le train de voyageurs en France : vers 1832 #vehicles/train", "le téléphone : 1876 #fr2-t-telmur", "le Web : vers 1990 #fr2-t-web"]],
 "G3-417": [["L’archéologue fouille et note chaque endroit.", "On nettoie et on étudie les objets.", "Grâce à eux, une historienne raconte la vie d’autrefois.", "Enfin, le musée montre les objets au public."]],
 "G3-600": [["L’ammonite vit dans la mer.", "Elle meurt et tombe au fond.", "Le sable et la boue la recouvrent.", "Très longtemps après, la boue est devenue de la roche.", "La roche s’use et le fossile apparaît."]],
 "G2-588": [["On prend une planche.", "On couvre la planche de pâte verte : c’est la plaine.", "On forme une montagne haute et pointue.", "On creuse une vallée au pied de la montagne.", "On pose un ruban bleu dans la vallée : c’est la rivière."]],
 "G2-096": [["L’eau sort de terre en montagne.", "Le petit ruisseau descend la pente.", "Une rivière le rejoint : il grandit.", "Le fleuve arrive à la mer."]],
 "G2-810": [["Chacun se calme.", "Awa dit : « J’ai cassé ton crayon. Pardon. »", "Awa demande : « Qu’est-ce qui t’aiderait ? »", "Ils taillent le crayon ensemble et rejouent."]],
 "G2-686": [["Je me mets à l’abri du danger.", "J’appelle les secours.", "J’attends près d’un adulte et j’ouvre aux secours."]],
 "G2-680": [["Je descends et je reste sur le trottoir.", "J’attends que le car soit parti.", "Je regarde des deux côtés.", "Je traverse sur le passage piéton, sans courir."]]
};
const PLACE = {
 "G2-064": {"2|les incisives": [[0.5, 0.069], 2], "2|les molaires": [[0.94, 0.391], 2], "2|les canines": [[0.867, 0.114], 2], "2|les prémolaires": [[0.853, 0.243]]},
 "G2-065": {"1|la couronne": [[0.129, 0.311]], "1|la racine": [[0.882, 0.785]], "1|l’émail": [[0.771, 0.17]], "2|l’émail": [[0.771, 0.17]], "2|la pulpe": [[0.076, 0.711]], "2|la racine": [[0.882, 0.785]], "2|la couronne": [[0.129, 0.311]], "3|la gencive": [[0.076, 0.511]], "3|l’ivoire": [[0.882, 0.348]]},
 "G2-075": {"2|le tube": [[0.505, 0.492]], "2|la pile": [[0.052, 0.6]], "2|l’interrupteur": [[0.914, 0.584]], "2|les fils": [[0.267, 0.453]], "2|l’ampoule": [[0.538, 0.153]]},
 "G2-076": {"1|la racine": [[0.862, 0.848]], "1|les cotylédons": [[0.138, 0.448]], "1|la tige": [[0.862, 0.576]], "1|les feuilles": [[0.862, 0.288]]},
 "G2-077": {"1|la poche": [[0.883, 0.669]], "1|la doublure": [[0.094, 0.569]], "1|la fermeture à glissière": [[0.85, 0.476]], "1|la bande réfléchissante": [[0.883, 0.876]], "1|la capuche": [[0.183, 0.176]], "1|le tissu": [[0.111, 0.846]], "2|la coque": [[0.094, 0.339]], "2|la mousse": [[0.906, 0.739]], "2|la sangle": [[0.161, 0.869]], "2|la boucle": [[0.694, 0.947]], "2|les aérations": [[0.833, 0.199]]},
 "G2-083": {"2|le drapeau": [[0.171, 0.576]], "2|le 14 juillet": [[0.048, 0.539]], "2|Marianne": [[0.952, 0.502]], "2|la devise": [[0.2, 0.435]]},
 "G2-753": {"1|la rivière": [[0.758, 0.912]], "1|l’arbre": [[0.045, 0.662], [0.968, 0.62]], "1|le village": [[0.194, 0.455]], "1|la montagne": [[0.342, 0.105]], "1|l’immeuble": [[0.761, 0.255]], "1|la route": [[0.135, 0.802]], "1|le banc": [[0.594, 0.802]], "1|le clocher": [[0.387, 0.319]], "1|la mer": [[0.065, 0.255]], "1|la grue": [[0.6, 0.362]], "1|le champ": [[0.897, 0.455]]},
 "G2-090": {"1|l’Asie de l’Est": [[0.844, 0.456]], "1|l’Asie du Sud": [[0.684, 0.551]], "1|l’Europe": [[0.441, 0.201]], "2|l’Asie du Sud": [[0.684, 0.583]], "2|l’Asie de l’Est": [[0.856, 0.484]], "2|le sud-est du Brésil": [[0.405, 0.796]], "2|le golfe de Guinée": [[0.429, 0.626]], "2|l’Europe": [[0.427, 0.198]], "2|le nord-est de l’Amérique du Nord": [[0.33, 0.347]]},
 "G2-091": {"1|Tokyo (Asie)": [[0.853, 0.248]], "1|New York (Amérique du Nord)": [[0.321, 0.331]], "1|Paris (Europe)": [[0.479, 0.144]], "1|São Paulo (Amérique du Sud)": [[0.383, 0.812]], "1|Lagos (Afrique)": [[0.44, 0.575]], "1|Sydney (Océanie)": [[0.868, 0.945]], "2|Tokyo / au bord du Pacifique #fr2-t-vtokyo": [[0.854, 0.243]], "2|Paris / sur la Seine #fr2-t-tourparis": [[0.479, 0.139]], "2|Sydney / au bord du Pacifique #fr2-t-vsydney": [[0.868, 0.953]], "2|São Paulo / à une heure de l’Atlantique #fr2-t-vsaopaulo": [[0.385, 0.816]], "2|New York / au bord de l’Atlantique #fr2-t-vnewyork": [[0.324, 0.335]], "2|Lagos / au bord de l’Atlantique #fr2-t-vlagos": [[0.438, 0.578]]},
 "G2-092": {"1|un pot du Moyen Âge": [[0.045, 0.589]], "1|des billes": [[0.045, 0.32]], "1|un silex taillé": [[0.045, 0.858]], "1|une pièce romaine": [[0.045, 0.589], [0.045, 0.858]], "1|un carreau de poêle": [[0.045, 0.32]], "2|un silex taillé": [[0.045, 0.892]], "2|un pot du Moyen Âge": [[0.045, 0.488], [0.045, 0.69]], "2|des billes": [[0.045, 0.286]], "2|une pièce romaine": [[0.045, 0.69]], "2|un carreau de poêle": [[0.045, 0.286], [0.045, 0.488]]},
 "G3-865": {"3|le Congo": [[0.533, 0.527]], "3|le Groenland": [[0.454, 0.066]], "3|le nord des États-Unis": [[0.226, 0.237]], "3|le Brésil": [[0.317, 0.564]], "3|l’Allemagne": [[0.498, 0.194]], "3|le nord du Canada": [[0.208, 0.071]], "3|Madagascar": [[0.654, 0.594]], "3|l’Antarctique": [[0.597, 0.972]], "3|le Japon": [[0.876, 0.312]]},
 "G2-094": {"1|la Guadeloupe": [[0.247, 0.438]], "1|la France métropolitaine": [[0.421, 0.214]], "1|la terre Adélie": [[0.702, 0.974]], "1|la Guyane": [[0.372, 0.514]], "1|La Réunion": [[0.675, 0.59]], "1|Mayotte": [[0.54, 0.571]], "1|la Nouvelle-Calédonie": [[0.866, 0.592]], "2|la terre Adélie": [[0.705, 0.972]], "2|la Nouvelle-Calédonie": [[0.869, 0.594]], "2|la Guadeloupe": [[0.25, 0.435]], "2|Saint-Pierre-et-Miquelon": [[0.279, 0.242]], "2|la France métropolitaine": [[0.424, 0.213]], "2|Mayotte": [[0.543, 0.571]], "2|la Guyane": [[0.369, 0.511]], "2|La Réunion": [[0.672, 0.593]]},
 "G1-854": {"1|la vallée": [[0.41, 0.472]], "1|la plaine": [[0.79, 0.517]], "1|le plateau": [[0.532, 0.309]], "1|la montagne": [[0.097, 0.242]], "2|la montagne": [[0.097, 0.242]], "2|le plateau": [[0.532, 0.309]], "2|la plaine": [[0.79, 0.517]], "2|le sommet": [[0.197, 0.102]], "2|la vallée": [[0.41, 0.472]], "3|la plaine": [[0.858, 0.598]], "3|le sommet": [[0.306, 0.107]], "3|le plateau": [[0.632, 0.325]], "3|la vallée": [[0.455, 0.534]]},
 "G2-096": {"1|la mer": [[0.923, 0.341]], "1|la source": [[0.097, 0.434]], "1|le fleuve": [[0.697, 0.777]], "2|l’affluent": [[0.342, 0.241]], "2|le fleuve": [[0.697, 0.777]], "2|l’embouchure": [[0.774, 0.434]], "2|la source": [[0.097, 0.434]], "2|le confluent": [[0.519, 0.762]], "2|la mer": [[0.923, 0.341]], "3|la Loire": [[0.487, 0.799]], "3|la Seine": [[0.515, 0.405]], "3|la Marne": [[0.814, 0.255]], "3|l’Allier": [[0.65, 0.877]]},
 "G3-730": {"1|le Nil": [[0.61, 0.443]], "1|les Alpes": [[0.495, 0.128]], "1|le Sahara": [[0.492, 0.37]], "1|l’Himalaya": [[0.694, 0.227]], "2|l’Amazone": [[0.336, 0.448]], "2|le Sahara": [[0.492, 0.369]], "2|les Andes": [[0.229, 0.652]], "2|le Nil": [[0.609, 0.442]], "2|les Alpes": [[0.495, 0.13]], "2|le Mississippi": [[0.287, 0.316]], "2|l’Himalaya": [[0.694, 0.229]], "2|les Rocheuses": [[0.143, 0.225]], "2|l’Atlas": [[0.407, 0.297]], "3|les Alpes": [[0.495, 0.125]], "3|l’Atlas": [[0.404, 0.297]], "3|le Mississippi": [[0.29, 0.319]], "3|les Andes": [[0.226, 0.653]], "3|le Sahara": [[0.492, 0.37]], "3|l’Amazone": [[0.338, 0.444]], "3|le Nil": [[0.612, 0.445]], "3|les Rocheuses": [[0.14, 0.226]], "3|l’Himalaya": [[0.694, 0.224]]}
};
module.exports = { FACTS, SEQ, PLACE };

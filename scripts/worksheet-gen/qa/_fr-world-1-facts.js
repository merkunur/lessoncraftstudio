/**
 * _fr-world-1-facts.js: what is true on the pages of batch fr-world-1, question by question, read one by one by the author
 * apart from the banks (answer~wrong answers). The gate verify-fr-world-1.js compares every page with it; a sentence that is
 * not here has not been read and fails. What a drawing, a table or a calendar decides is worked out by the gate itself.
 */
'use strict';
const FACTS = {
 "G1-028": {
  "tf|Où voit-on le drapeau français ? Ici, on a caché ses couleurs. Coche.": {
  "au fond de l’aquarium #poisson-aquarium": "non",
  "au monument, le 11 novembre #fr1-sm-monumentGris": "oui",
  "sur la mairie #fr1-om-mairieGris": "oui",
  "le 14 juillet #fr1-sm-feuartificeGris": "oui",
  "sur l’école #fr1-om-ecoleGris": "oui",
  "sur le lit d’un enfant #sover": "non",
  "sur le pain du boulanger #fr1-om-boulangerie": "non",
  "sur un arbre de la forêt #camping/forest": "non"
  },
  "pick|Où et quand voit-on le drapeau français ? Ici, on a caché ses couleurs. Coche trois images.": {
  "sur la mairie #fr1-om-mairieGris": "oui",
  "sur le lit d’un enfant #sover": "non",
  "au monument, le 11 novembre #fr1-sm-monumentGris": "oui",
  "avant un match de l’équipe de France #fr1-sm-hymnematchGris": "oui",
  "le 14 juillet #fr1-sm-feuartificeGris": "oui",
  "au fond de l’aquarium #poisson-aquarium": "non",
  "sur l’école #fr1-om-ecoleGris": "oui",
  "sur le pain du boulanger #fr1-om-boulangerie": "non",
  "sur un arbre de la forêt #camping/forest": "non"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Le drapeau français a une étoile au milieu.": "faux",
  "Le bleu est près de la hampe.": "vrai",
  "Le drapeau français a trois couleurs.": "vrai",
  "Les bandes sont couchées.": "faux",
  "Le vert est une couleur du drapeau français.": "faux",
  "Le drapeau représente la République française.": "vrai",
  "Les trois bandes ont la même largeur.": "vrai",
  "Le rouge est près de la hampe.": "faux"
  }
 },
 "G1-162": {},
 "G1-634": {
  "match|Ici, le soleil se lève à gauche. Relie la phrase à l’image.": {
  "Le soleil vient de se lever, d’un côté.": "matin",
  "Le soleil descend, de l’autre côté.": "fin d’après-midi",
  "Le soleil est très haut.": "soleil haut"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Mon ombre a la couleur de mes habits.": "faux",
  "Mon ombre est du côté opposé au soleil.": "vrai",
  "Quand le soleil est haut, mon ombre est courte.": "vrai",
  "Mon ombre est la plus longue quand le soleil est haut.": "faux",
  "Mon ombre change de place pendant la journée.": "vrai",
  "Mon ombre garde la même taille.": "faux",
  "Mon ombre est du côté du soleil.": "faux",
  "Sans lumière, je n’ai pas d’ombre.": "vrai"
  }
 },
 "G1-638": {
  "match|Qui est le petit ? Relie.": {
  "la cane #fr1-om-cane": "le caneton",
  "la brebis #farm animals/sheep": "l’agneau",
  "la poule #farm animals/hen": "le poussin",
  "la vache #farm animals/cow": "le veau",
  "la chatte #farm animals/cat": "le chaton"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Le poulain est le petit de la vache.": "faux",
  "Le poussin boit le lait de la poule.": "faux",
  "La poule garde ses poussins près d’elle.": "vrai",
  "Le petit de la brebis s’appelle l’agneau.": "vrai",
  "Le veau sort d’un œuf.": "faux",
  "Le crapaud réchauffe ses œufs.": "faux",
  "Le poussin sort de l’œuf.": "vrai",
  "La vache donne du lait à son veau.": "vrai"
  },
  "ask|Lis et coche.": {
  "Que fait la chatte pour nourrir ses chatons ?": "Elle leur donne du lait.~Elle les laisse seuls./Elle leur donne des graines.",
  "Que fait la mésange pour ses petits ?": "Elle apporte des chenilles au nid.~Elle les laisse chercher seuls./Elle leur donne du lait.",
  "Que fait le crapaud après la ponte ?": "Il s’en va.~Il couve ses œufs./Il donne du lait.",
  "Comment la poule réchauffe-t-elle ses poussins ?": "sous ses ailes~avec son bec/au soleil"
  },
  "tf|S’occupe-t-il de ses petits ? Coche.": {
  "l’escargot #insects and bugs/snail": "non",
  "la mésange #meise": "oui",
  "la poule #farm animals/hen": "oui",
  "le crapaud #padda": "non",
  "la chatte #farm animals/cat": "oui",
  "la vache #farm animals/cow": "oui"
  }
 },
 "G1-641": {
  "sort|Jeune plante ou plante adulte ? Coche.": {
  "le radis qui vient de sortir #fr1-om-pousse": "jeune",
  "le plant de tomates #fr1-om-tomatier": "adulte",
  "le tournesol en fleur #flowers/sunflower": "adulte",
  "le haricot de dix jours #fr1-om-har3": "jeune",
  "le grand chêne #ek": "adulte",
  "le petit tournesol #fr1-om-petitTournesol": "jeune",
  "le petit pois de deux feuilles #fr1-om-pousse2": "jeune",
  "le haricot avec ses gousses #fr1-om-har4": "adulte"
  },
  "tf|Vrai ou faux ? Coche.": {
  "La racine sort en premier.": "vrai",
  "La fleur sort avant la racine.": "faux",
  "La jeune plante est plus grande que la plante adulte.": "faux",
  "La plante a besoin de lumière.": "vrai",
  "La plante adulte fait des graines.": "vrai",
  "Une graine de haricot donne un tournesol.": "faux",
  "Une plante grandit sans eau.": "faux",
  "La plante grandit peu à peu.": "vrai"
  }
 },
 "G1-651": {
  "tf|Sont-ils d’accord tous les deux ? Coche.": {
  "Ils veulent danser ensemble. #villja": "oui",
  "L’un chatouille, l’autre dit non. #kittlanej": "non",
  "L’un veut danser, l’autre non. #villnej": "non",
  "Les deux enfants se font un câlin. #kramas": "oui",
  "Ils se tapent dans la main. #high": "oui",
  "Un enfant touche les cheveux de l’autre sans demander. #haret": "non"
  },
  "ask|Que peux-tu faire ? Coche.": {
  "Le premier adulte ne t’écoute pas. Que fais-tu ?": "J’en parle à un autre adulte.~Je me fâche contre moi./Je n’en parle plus jamais.",
  "Quelqu’un veut toucher tes parties intimes. Que fais-tu ?": "Je vais vers un adulte que je connais.~Je garde le secret./Je pense que c’est ma faute.",
  "Une personne veut te faire une bise. Tu n’en as pas envie. Que dis-tu ?": "« Non, je préfère dire bonjour de la main. »~Rien, je n’ai pas le droit de refuser./« Je n’ai pas le choix. »",
  "Un inconnu te propose de monter dans sa voiture. Que fais-tu ?": "Je refuse et je m’éloigne vite.~Je lui donne mon adresse./Je monte vite."
  },
  "tf|Vrai ou faux ? Coche.": {
  "Je peux appeler le 119.": "vrai",
  "Le 119 est réservé aux adultes.": "faux",
  "Si je n’ai pas dit non, c’est ma faute.": "faux",
  "Mon corps est à moi.": "vrai",
  "Un enfant doit toujours obéir pour les câlins.": "faux",
  "Ce n’est jamais la faute de l’enfant.": "vrai",
  "Je peux dire non, même à un adulte que j’aime.": "vrai",
  "Un secret se garde, même s’il fait mal.": "faux"
  },
  "fill|Écris le nom de trois adultes de confiance.": {
  "1.": "à remplir par l’enfant",
  "2.": "à remplir par l’enfant",
  "3.": "à remplir par l’enfant"
  }
 },
 "G1-653": {
  "match|Écoute la règle. Où est-ce ? Relie.": {
  "la cantine #fr1-sp-lunch": "Je mange sans crier.",
  "les toilettes #tvatta": "Je me lave les mains.",
  "la classe #handupp": "Je lève la main pour parler.",
  "la rue #handvuxen": "Je donne la main à l’adulte.",
  "la cour #leker": "Je joue sans pousser.",
  "la bibliothèque #fr1-sp-bibliotek": "Je parle tout bas."
  },
  "tf|Suit-on la règle ? Coche.": {
  "On court sur la route. #springer": "non",
  "On se lave les mains. #tvatta": "oui",
  "On donne la main dans la rue. #handvuxen": "oui",
  "On pousse dans la cour. #knuffar": "non",
  "On lève la main en classe. #handupp": "oui",
  "On jette un livre en classe. #kastar": "non",
  "On tape un camarade. #slar": "non",
  "On parle tout bas à la bibliothèque. #viska": "oui"
  },
  "match|Où est-ce ? Relie.": {
  "la cour #leker": "Je joue sans pousser.",
  "la classe #handupp": "Je lève la main pour parler.",
  "la bibliothèque #fr1-sp-bibliotek": "Je parle tout bas.",
  "la rue #handvuxen": "Je donne la main à l’adulte.",
  "les toilettes #tvatta": "Je me lave les mains.",
  "la cantine #fr1-sp-lunch": "Je mange sans crier."
  },
  "ask|À quoi sert la règle ? Coche.": {
  "Pourquoi se lave-t-on les mains avant de manger ?": "pour enlever les microbes~pour se réchauffer les mains/pour avoir faim",
  "Pourquoi lève-t-on la main ?": "pour parler chacun son tour~pour s’étirer/pour dire bonjour",
  "Pourquoi parle-t-on bas à la bibliothèque ?": "pour laisser lire les autres~pour garder un secret/pour lire plus vite",
  "Pourquoi marche-t-on dans le couloir ?": "pour ne pas se cogner~pour aller plus vite/pour se réchauffer"
  }
 },
 "G1-654": {
  "tf|Est-ce que cela aide ? Coche.": {
  "On aide un camarade à se relever. #hjalpupp": "oui",
  "On prend le bonnet d’un camarade. #tarmossan": "non",
  "On jette un livre. #kastar": "non",
  "On distribue les feuilles. #fr1-sm-distribue": "oui",
  "On range les livres. #fr1-sm-range": "oui",
  "On garde les feutres pour soi. #tarallt": "non",
  "On partage ses feutres. #delar": "oui",
  "On arrose la plante. #fr1-sm-arrose": "oui",
  "On se moque d’un camarade. #skrattar": "non",
  "On casse la tour des autres. #river": "non"
  },
  "ask|Que fais-tu ? Coche.": {
  "Une nouvelle élève ne connaît pas l’école. Que fais-tu ?": "Je lui montre les lieux.~Je fais comme si je ne la voyais pas./Je l’envoie au mauvais endroit.",
  "Malo n’a plus de colle. Que fais-tu ?": "Je lui prête la mienne.~Je cache ma colle./Je ris.",
  "La maîtresse porte beaucoup de cahiers. Que fais-tu ?": "Je lui propose de l’aide.~Je lui en donne encore./Je passe devant elle.",
  "Tu as cassé la règle d’Awa sans le vouloir. Que fais-tu ?": "Je le dis et je m’excuse.~Je dis que c’est Noé./Je la cache."
  }
 },
 "G1-657": {
  "tf|Est-ce une question sur autrefois ? Coche.": {
  "Que fais-tu demain ?": "non",
  "Où est mon cartable ?": "non",
  "Comment allais-tu à l’école ?": "oui",
  "Veux-tu un verre d’eau ?": "non",
  "Que mangeais-tu à midi ?": "oui",
  "Comment était ta classe ?": "oui",
  "À quoi jouais-tu quand tu étais petite ?": "oui",
  "As-tu un parapluie dans ton sac ?": "non",
  "Quel temps fait-il aujourd’hui ?": "non",
  "Avais-tu la télévision ?": "oui"
  },
  "fill|Pose ces questions et écris les réponses.": {
  "Qui était dans ta classe ?": "à remplir par l’enfant",
  "À quoi jouais-tu ?": "à remplir par l’enfant",
  "Que mangeais-tu à midi ?": "à remplir par l’enfant",
  "Comment allais-tu à l’école ?": "à remplir par l’enfant"
  },
  "tf|Qui parle ? Autrefois ou aujourd’hui ? Coche.": {
  "« Il n’y avait pas d’ordinateur. »": "autrefois",
  "« Nous chauffions la classe avec un poêle. »": "autrefois",
  "« Nous regardons un film sur le tableau numérique. »": "aujourd’hui",
  "« Nous cherchons un mot sur la tablette. »": "aujourd’hui",
  "« Les garçons et les filles étaient souvent dans deux écoles. »": "autrefois",
  "« Garçons et filles sont dans la même classe. »": "aujourd’hui",
  "« Nous parlons à mamie en vidéo. »": "aujourd’hui",
  "« Nous écrivions à la plume. »": "autrefois"
  }
 },
 "G1-658": {
  "tf|Autrefois, c’est vers 1950. Autrefois ou aujourd’hui ? Coche.": {
  "le poêle à charbon #fr1-om-poele": "autrefois",
  "la tablette #classroom/tablet": "aujourd’hui",
  "le tableau numérique #fr1-om-tni": "aujourd’hui",
  "le pupitre avec son encrier #fr1-om-pupitre": "autrefois",
  "la plume et l’encrier #fr1-om-porteplume": "autrefois",
  "le stylo à bille #fr1-om-stylo": "aujourd’hui",
  "l’ordinateur portable #fr1-om-portable": "aujourd’hui",
  "la blouse #fr1-om-blouse": "autrefois"
  },
  "match|À quoi cela servait-il ? Relie.": {
  "l’ardoise #fr1-om-ardoise": "à écrire et à effacer",
  "la plume et l’encrier #fr1-om-porteplume": "à écrire dans le cahier",
  "les osselets #fr1-om-osselets": "à jouer dans la cour",
  "la blouse #fr1-om-blouse": "à protéger les habits",
  "le poêle #fr1-om-poele": "à chauffer la classe"
  },
  "ask|Lis et coche.": {
  "En 1950, avec quoi écrivait-on en classe ?": "une plume et de l’encre~un clavier/une tablette",
  "À quel jeu d’autrefois joue-t-on encore ?": "la marelle~aucun/un jeu sur tablette",
  "En 1950, qui était dans une école de filles ?": "seulement des filles~des filles et des garçons/seulement des garçons",
  "En 1950, comment chauffait-on la classe ?": "avec un poêle~avec un feu de camp/avec une lampe"
  }
 },
 "G1-751": {
  "match|Que donne l’animal ? Relie.": {
  "la vache #farm animals/cow": "le lait",
  "le mouton #farm animals/sheep": "la laine",
  "l’abeille #farm animals/bee": "le miel",
  "la poule #farm animals/hen": "l’œuf"
  },
  "tf|Vrai ou faux ? Coche.": {
  "La laine est la peau du mouton.": "faux",
  "Tout le lait vient de la vache.": "faux",
  "La poule pond des œufs.": "vrai",
  "Le coq pond des œufs.": "faux",
  "L’abeille fabrique le miel.": "vrai",
  "Le miel pousse dans les fleurs.": "faux",
  "La vache donne du lait.": "vrai",
  "La brebis donne du lait et de la laine.": "vrai"
  },
  "ask|Lis et coche.": {
  "Avec quoi fait-on du fromage ? #At the Supermarket/cheese": "avec du lait~avec des œufs/avec du miel",
  "Avec quoi fait-on un pull bien chaud ? #winter/sweater": "avec de la laine~avec du lait/avec un œuf",
  "Avec quoi fait-on du beurre ? #breakfast/butter": "avec du lait~avec de la laine/avec du miel",
  "Qui fabrique le miel ? #breakfast/honey": "les abeilles~les fourmis/les poules"
  }
 },
 "G1-754": {
  "sort|Feuillu ou conifère ? Coche.": {
  "des aiguilles de pin #tallkvist": "conifère",
  "un bouleau #bjork": "feuillu",
  "un cône d’épicéa #grankotte": "conifère",
  "un chêne #ek": "feuillu",
  "une branche de sapin #tannenzweig": "conifère",
  "un sapin #tanne": "conifère",
  "une feuille de chêne #eichenblatt": "feuillu",
  "une feuille de marronnier #kastanienblatt": "feuillu",
  "une feuille de tilleul #lindenblatt": "feuillu",
  "un pin #tall": "conifère"
  },
  "tf|Vrai ou faux ? Coche.": {
  "L’écorce protège le tronc.": "vrai",
  "Le pin est un feuillu.": "faux",
  "Un sapin a de larges feuilles.": "faux",
  "Le sapin est un conifère.": "vrai",
  "Les branches partent du tronc.": "vrai",
  "Les racines partent des branches.": "faux",
  "Les racines sont sous la terre.": "vrai",
  "Le chêne a des aiguilles.": "faux"
  }
 },
 "G1-755": {
  "tf|C’est le matin ou le soir ? Coche.": {
  "Je me réveille. #fr1-om-reveilnum": "le matin",
  "Je me douche avant le dîner. #dusch": "le soir",
  "Je m’endors. #sover": "le soir",
  "La classe commence. #handupp": "le matin",
  "Je m’habille pour l’école. #fr1-sp-kladerpa": "le matin",
  "J’écoute une histoire dans mon lit. #fr1-sk-saga": "le soir"
  },
  "sort|Quand est-ce ? Coche.": {
  "Je prends mon goûter. #fr1-sp-mellanmal": "après-midi",
  "J’écoute une histoire dans mon lit. #fr1-sk-saga": "soir",
  "Je déjeune à la cantine. #fr1-sp-lunch": "midi",
  "Je me réveille. #fr1-om-reveilnum": "matin",
  "Je m’endors. #sover": "soir",
  "On vient me chercher après l’école. #fr1-sp-hamtning": "après-midi",
  "Je m’habille pour l’école. #fr1-sp-kladerpa": "matin"
  },
  "ask|Lis et coche.": {
  "Quel repas prend-on juste après l’école ?": "le goûter~le dîner/le petit déjeuner",
  "Quel repas prend-on à midi ?": "le déjeuner~le goûter/le petit déjeuner",
  "Quel moment vient juste après le matin ?": "le midi~la nuit/le soir",
  "Quel moment vient juste avant le soir ?": "l’après-midi~le matin/le midi",
  "Quand fait-il nuit dehors ?": "quand je dors~à la récréation/à midi"
  }
 },
 "G1-758": {
  "tf|Voit-on bien cet enfant la nuit ? Coche.": {
  "avec des vêtements clairs #barn-ljust": "oui",
  "avec des vêtements tout noirs #barn-morkt": "non",
  "avec un gilet jaune #barn-vast": "oui",
  "avec un manteau bleu foncé #fr1-sm-bleunuit": "non"
  },
  "pick|Que choisis-tu pour être vu ? Coche trois images.": {
  "le gilet jaune à bandes réfléchissantes #barn-vast": "oui",
  "le cartable à bandes réfléchissantes #fr1-om-cartablerefl": "oui",
  "des vêtements tout noirs #barn-morkt": "non",
  "des vêtements clairs #barn-ljust": "oui"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Avec un gilet, je peux traverser sans regarder.": "faux",
  "En hiver, il fait souvent sombre le matin.": "vrai",
  "Une bande réfléchissante brille à la lumière des phares.": "vrai",
  "Une bande réfléchissante brille sans lumière.": "faux",
  "Même avec un gilet, je regarde avant de traverser.": "vrai",
  "Un conducteur voit la nuit comme le jour.": "faux",
  "Un manteau noir se voit très bien la nuit.": "faux",
  "Le gilet jaune aide à être vu.": "vrai"
  },
  "ask|Lis et coche.": {
  "Qui voit-on le mieux à la lumière des phares ?": "l’enfant au gilet jaune~l’enfant en bleu foncé/l’enfant en noir",
  "Où est-il utile de coller des bandes réfléchissantes ?": "sur le cartable~dans la trousse/sous les chaussures",
  "Quand le gilet est-il le plus utile ?": "quand il fait sombre~dans la classe/à la piscine",
  "Quelle couleur se voit le moins la nuit ?": "le noir~le blanc/le jaune"
  }
 },
 "G1-761": {
  "pick|De quoi le lapin a-t-il besoin ? Coche quatre choses.": {
  "de l’eau fraîche #fr1-om-gamelle": "oui",
  "un autre lapin #animals/rabbit": "oui",
  "du chocolat #easter/chocolate": "non",
  "des chaussures #clothing/shoe": "non",
  "du foin #fr1-om-foin": "oui",
  "de la place pour courir #fr1-om-enclos": "oui",
  "un téléphone #fr1-om-smartphone": "non",
  "des ciseaux #classroom/scissors": "non",
  "du gâteau #At the Supermarket/cake": "non"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Un animal est un jouet.": "faux",
  "Je le laisse dormir tranquille.": "vrai",
  "L’animal mange et boit tous les jours.": "vrai",
  "Le lapin peut rester sans eau.": "faux",
  "Je le caresse doucement.": "vrai",
  "Je tire la queue du chat pour jouer.": "faux",
  "Le poisson rouge vit bien dans un petit bocal.": "faux",
  "Un vétérinaire soigne les animaux.": "vrai"
  },
  "pick|De quoi le chat a-t-il besoin ? Coche quatre choses.": {
  "de l’eau fraîche #fr1-om-gamelle": "oui",
  "un téléphone #fr1-om-smartphone": "non",
  "un griffoir #klosbrada": "oui",
  "du gâteau #At the Supermarket/cake": "non",
  "des croquettes #torrfoder": "oui",
  "une litière propre #kattlada": "oui",
  "du chocolat #easter/chocolate": "non",
  "des chaussures #clothing/shoe": "non",
  "des ciseaux #classroom/scissors": "non"
  },
  "pick|De quoi le poisson rouge a-t-il besoin ? Coche quatre choses.": {
  "un peu de nourriture #fr1-om-flocons": "oui",
  "un grand aquarium #poisson-aquarium": "oui",
  "du chocolat #easter/chocolate": "non",
  "un téléphone #fr1-om-smartphone": "non",
  "des plantes #spring/grass": "oui",
  "de l’eau propre #fr1-om-eau": "oui",
  "des chaussures #clothing/shoe": "non",
  "des ciseaux #classroom/scissors": "non",
  "du gâteau #At the Supermarket/cake": "non"
  },
  "pick|De quoi le cochon d’Inde a-t-il besoin ? Coche quatre choses.": {
  "de l’eau fraîche #fr1-om-gamelle": "oui",
  "des ciseaux #classroom/scissors": "non",
  "du foin #fr1-om-foin": "oui",
  "des chaussures #clothing/shoe": "non",
  "un autre cochon d’Inde #fr1-om-cobaye": "oui",
  "des légumes frais #easter/carrot": "oui",
  "du chocolat #easter/chocolate": "non",
  "du gâteau #At the Supermarket/cake": "non",
  "un téléphone #fr1-om-smartphone": "non"
  },
  "tf|Pour un lapin : chaque jour ou chaque semaine ? Coche.": {
  "changer l’eau #fr1-om-gamelle": "chaque jour",
  "nettoyer toute la cage #bur": "chaque semaine",
  "donner du foin #fr1-om-foin": "chaque jour",
  "peser l’animal #fr1-om-balance": "chaque semaine",
  "changer toute la litière #kattlada": "chaque semaine",
  "regarder s’il va bien #animals/rabbit": "chaque jour"
  }
 },
 "G1-763": {
  "sort|En quelle saison le récolte-t-on surtout ? Coche.": {
  "la courgette #fr1-om-courgette": "été",
  "la clémentine #fruits/clementine": "automne et hiver",
  "la prune #fruits/plum": "été",
  "le chou #vegetables/cabbage": "automne et hiver",
  "le poireau #vegetables/leek": "automne et hiver",
  "la cerise #fruits/cherry": "été",
  "la tomate #vegetables/tomato": "été",
  "la fraise #breakfast/strawberry": "printemps",
  "les petits pois #At the Supermarket/peas": "printemps",
  "l’asperge #vegetables/asparagus": "printemps",
  "la pomme #breakfast/apple": "automne et hiver",
  "la citrouille #At the Supermarket/pumpkin": "automne et hiver"
  },
  "tf|Vrai ou faux ? Coche.": {
  "La tomate aime la chaleur de l’été.": "vrai",
  "Le raisin se récolte à Noël.": "faux",
  "La fraise mûrit au printemps.": "vrai",
  "Le poireau résiste au froid.": "vrai",
  "On ramasse les citrouilles en automne.": "vrai",
  "La tomate pousse dehors en janvier.": "faux",
  "La fraise mûrit en automne.": "faux",
  "On cueille les pommes au printemps.": "faux"
  },
  "ask|Lis et coche.": {
  "Quel légume mûrit au soleil de l’été ?": "la tomate~le chou/le poireau",
  "Je veux une soupe d’hiver. Que choisir ?": "des poireaux~des fraises/des tomates",
  "Quel fruit rouge vient au printemps ?": "la fraise~la pomme/le raisin",
  "Quel fruit cueille-t-on en automne ?": "la pomme~la cerise/la fraise"
  }
 },
 "G1-764": {
  "match|Relie chaque feuille à son fruit.": {
  "le tilleul #lindenblatt": "une aile et des petites boules",
  "le hêtre #buchenblatt": "la faine",
  "le châtaignier #fr1-om-feuilleChataignier": "la bogue et la châtaigne",
  "l’érable #fr1-om-feuilleErable": "la samare",
  "le chêne #eichenblatt": "le gland",
  "le marronnier #kastanienblatt": "le marron"
  },
  "ask|Quel arbre est-ce ? Lis et coche.": {
  "Ma feuille est longue, avec des dents. Ma bogue pique très fort.": "le châtaignier~le chêne/le tilleul",
  "Le bord de ma feuille fait des vagues. L’écureuil aime mes glands.": "le chêne~le marronnier/l’érable",
  "Mes feuilles ressemblent à une main ouverte. Mes fruits volent en tournant.": "l’érable~le chêne/le hêtre",
  "Ma feuille ressemble à un cœur.": "le tilleul~le châtaignier/le marronnier"
  },
  "fill|Écris le nom de l’arbre.": {
  "le #buchenblatt": "hêtre",
  "le #kastanienblatt": "marronnier",
  "l’ #fr1-om-feuilleErable": "érable",
  "le #fr1-om-feuilleChataignier": "châtaignier",
  "le #eichenblatt": "chêne",
  "le #lindenblatt": "tilleul"
  }
 },
 "G1-765": {
  "match|Écoute la fleur qui parle. Relie.": {
  "la tulipe #flowers/tulip": "Ma fleur ressemble à une coupe, sur une longue tige.",
  "le perce-neige #schneegloeckchen": "Ma petite fleur blanche penche la tête en plein hiver.",
  "la violette #flowers/violet": "Je sens bon. Mes feuilles ont la forme d’un cœur.",
  "la jonquille #flowers/daffodil": "Je suis jaune, avec une trompette au milieu.",
  "le crocus #krokus": "Je n’ai pas de longue tige. Je m’ouvre au soleil."
  },
  "tf|Devant une fleur, que fais-tu ? Coche.": {
  "Je marche dessus.": "non",
  "Je la dessine.": "oui",
  "Je la regarde de près.": "oui",
  "Je l’arrache avec ses racines.": "non",
  "Je la prends en photo.": "oui",
  "Je mets le bulbe dans ma bouche.": "non",
  "Je me lave les mains après.": "oui",
  "Je la mange.": "non"
  },
  "match|Lis et relie.": {
  "la tulipe #flowers/tulip": "Ma fleur ressemble à une coupe, sur une longue tige.",
  "la violette #flowers/violet": "Je sens bon. Mes feuilles ont la forme d’un cœur.",
  "le perce-neige #schneegloeckchen": "Ma petite fleur blanche penche la tête en plein hiver.",
  "la jonquille #flowers/daffodil": "Je suis jaune, avec une trompette au milieu.",
  "le crocus #krokus": "Je n’ai pas de longue tige. Je m’ouvre au soleil."
  },
  "fill|Écris le nom de la fleur.": {
  "le #krokus": "crocus",
  "la #flowers/daffodil": "jonquille",
  "le #schneegloeckchen": "perce-neige",
  "la #flowers/violet": "violette",
  "la #flowers/tulip": "tulipe"
  },
  "ask|Qui suis-je ? Lis et coche.": {
  "Je suis jaune, avec une trompette au milieu.": "la jonquille~la tulipe/le crocus",
  "Je sens bon. Mes feuilles ont la forme d’un cœur.": "la violette~la jonquille/le crocus",
  "Je n’ai pas de longue tige. Je m’ouvre au soleil.": "le crocus~la tulipe/le perce-neige",
  "Ma petite fleur blanche penche la tête en plein hiver.": "le perce-neige~la jonquille/la violette",
  "Ma fleur ressemble à une coupe, sur une longue tige.": "la tulipe~la violette/le perce-neige"
  }
 },
 "G1-767": {
  "tf|Sûr ou dangereux pour traverser ? Coche.": {
  "quand le bonhomme est rouge #rott": "dangereux",
  "au feu, quand le bonhomme est vert #gront": "sûr",
  "entre deux voitures garées #zwischen-parkenden-autos": "dangereux",
  "dans un virage #kurve": "dangereux",
  "en donnant la main, au passage piéton #handvuxen": "sûr",
  "sur le passage piéton, avec un adulte #passage-pieton": "sûr",
  "en courant #springer": "dangereux"
  },
  "ask|Lis et coche.": {
  "Ton ballon roule sur la route. Que fais-tu ?": "Je m’arrête et j’appelle un adulte.~Je cours le chercher./J’envoie un ami le chercher.",
  "Pourquoi ne traverse-t-on pas entre deux voitures garées ?": "Les conducteurs ne me voient pas.~C’est trop loin./Le sol est froid.",
  "Pourquoi ne traverse-t-on pas dans un virage ?": "On ne voit pas les voitures arriver.~Le trottoir est trop haut./Les virages sont fermés.",
  "Le bonhomme est rouge, mais il n’y a pas de voiture. Que fais-tu ?": "J’attends le vert.~Je cours./Je traverse vite.",
  "De quel côté regardes-tu en premier ?": "à gauche~derrière moi/à droite"
  }
 },
 "G1-768": {
  "tf|Est-il content ou faut-il le laisser ? Coche.": {
  "Le chien remue la queue, tout souple. #hund-freut-sich": "content",
  "Le chien se baisse, la queue entre les pattes. #hund-hat-angst": "à laisser",
  "Le chat crache, le dos rond. #katze-faucht": "à laisser",
  "Le chat ronronne, les yeux mi-clos. #katze-schnurrt": "content",
  "Le chien grogne et montre les dents. #hund-knurrt": "à laisser",
  "Le chat se tapit, les oreilles couchées. #katze-hat-angst": "à laisser"
  },
  "ask|Que fais-tu ? Coche.": {
  "Le chien mange sa gamelle. Que fais-tu ?": "Je le laisse manger.~Je lui tire la queue./Je prends sa gamelle.",
  "Le chat dort dans son panier. Que fais-tu ?": "Je le laisse dormir.~Je crie son nom./Je le secoue.",
  "Tu veux caresser le chien d’une voisine. Que fais-tu d’abord ?": "Je demande à la voisine.~Je cours vers le chien./Je le serre dans mes bras.",
  "Un chien que tu ne connais pas grogne. Que fais-tu ?": "Je m’éloigne calmement et j’appelle un adulte.~Je crie et je cours./Je lui tends la main."
  },
  "match|Que veut dire l’animal ? Relie.": {
  "#hund-freut-sich": "« Viens, on joue ! »",
  "#katze-schnurrt": "« Je me repose, je suis bien. »",
  "#hund-hat-angst": "« J’ai peur, ne me touche pas ! »",
  "#hund-knurrt": "« Recule ! »"
  }
 },
 "G1-769": {
  "ask|Que fais-tu ? Coche.": {
  "Tu vois un champignon en forêt. Que fais-tu ?": "Je le regarde et je le laisse.~Je le goûte un peu./Je le mets dans ma poche.",
  "Ton petit cousin veut manger un champignon. Que fais-tu ?": "Je dis stop et j’appelle un adulte.~Je goûte avant lui./Je le laisse faire.",
  "Papi a cueilli des champignons. À qui les montre-t-il ?": "au pharmacien~à son voisin/à personne",
  "Tu veux garder un souvenir du champignon. Que fais-tu ?": "Je le dessine.~Je le mets dans mon sac./Je l’arrache."
  },
  "tf|Vrai ou faux ? Coche.": {
  "On dessine un champignon sans le cueillir.": "vrai",
  "Le pied est au-dessus du chapeau.": "faux",
  "Je peux cueillir un champignon sans adulte.": "faux",
  "Le chapeau est en haut.": "vrai",
  "Un champignon n’est pas un animal.": "vrai",
  "Tous les beaux champignons se mangent.": "faux",
  "Le mycélium est sous la terre.": "vrai",
  "Un champignon est une plante.": "faux"
  }
 },
 "G1-777": {
  "tf|Est-ce un bon repère ? Coche.": {
  "un grand monument": "oui",
  "une voiture garée": "non",
  "une mairie": "oui",
  "un vélo qui passe": "non",
  "une boulangerie": "oui",
  "un pont": "oui",
  "un chat": "non",
  "un nuage": "non"
  }
 },
 "G1-778": {},
 "G1-802": {
  "tf|C’est avant ou après l’entrée au CP ? Coche.": {
  "Noé naît.": "avant",
  "Noé passe le permis de conduire.": "après",
  "Noé entre à la maternelle.": "avant",
  "Noé entre au collège.": "après",
  "Noé a dix ans.": "après",
  "Noé fait ses premiers pas.": "avant",
  "Noé dit son premier mot.": "avant"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Les premiers pas, c’est avant la petite section.": "vrai",
  "Le CP, c’est avant la naissance de son frère.": "faux",
  "À 6 ans, elle entre au CP.": "vrai",
  "Le CP, c’est avant le premier plongeon.": "faux",
  "À 6 ans, il entre au CP.": "vrai",
  "La naissance, c’est après les premiers pas.": "faux",
  "À 5 ans, elle entre au CP.": "vrai",
  "Le CP, c’est avant la naissance de sa sœur.": "faux",
  "Les premiers pas, c’est avant le premier vélo.": "vrai",
  "Tous les bébés marchent au même âge.": "faux",
  "Le CP vient avant la maternelle.": "faux",
  "Ma naissance, c’est avant le CP.": "vrai",
  "Toutes les vies sont pareilles.": "faux",
  "Chaque enfant a sa propre frise.": "vrai",
  "La frise commence par aujourd’hui.": "faux",
  "Sur la frise, on commence par la naissance.": "vrai",
  "On ne marche pas tous au même âge.": "vrai"
  }
 },
 "G1-834": {
  "pick|Quels aliments donnent souvent une allergie ? Coche trois aliments.": {
  "le lait #breakfast/milk": "oui",
  "l’eau #fr1-om-eau": "non",
  "l’arachide (la cacahuète) #fr1-om-arachide": "oui",
  "le riz #At the Supermarket/rice": "non",
  "le chou #vegetables/cabbage": "non",
  "la noix et la noisette #notter": "oui",
  "la citrouille #At the Supermarket/pumpkin": "non",
  "l’œuf #bakery/egg": "oui",
  "la courgette #fr1-om-courgette": "non"
  },
  "ask|Que fais-tu ? Coche.": {
  "Un ami allergique veut goûter ton gâteau. Que fais-tu ?": "Je demande d’abord à un adulte.~Je lui dis que c’est sans danger./Je lui en donne vite un morceau.",
  "Un élève se moque d’un ami allergique. Que dis-tu ?": "« Arrête, ce n’est pas drôle. »~« Mange-le quand même. »/« Moi aussi, je me moque. »",
  "C’est l’anniversaire de Léa. Jeanne est allergique à l’œuf. Que fait-on ?": "On prévoit un gâteau sans œuf pour tous.~On ne lui dit rien./On ne l’invite pas.",
  "Un camarade a des boutons et respire mal. Que fais-tu ?": "J’appelle tout de suite un adulte.~Je lui donne un bonbon./J’attends la récréation."
  },
  "ask|Lis et coche.": {
  "Que fait Noé à la récréation ?": "Il joue avec tous.~Il rentre chez lui./Il reste seul.",
  "Quel aliment Noé ne peut-il pas manger ?": "l’arachide~la pomme/le riz",
  "Où est écrit ce qu’il faut faire ?": "dans le PAI de Noé~dans un livre d’images/sur le tableau de la cour",
  "Qui sait que Noé est allergique ?": "la maîtresse~le boulanger/personne"
  },
  "tf|Vrai ou faux ? Coche.": {
  "On peut être allergique et jouer avec les autres.": "vrai",
  "Une allergie s’attrape en jouant avec un ami.": "faux",
  "Une petite trace peut rendre malade une personne allergique.": "vrai",
  "Un enfant allergique doit manger tout seul.": "faux",
  "On ne partage pas son goûter sans demander.": "vrai",
  "Une allergie n’est pas contagieuse.": "vrai",
  "Être allergique, c’est faire un caprice.": "faux",
  "On peut cacher l’aliment dans son assiette pour voir.": "faux"
  }
 },
 "G1-835": {
  "tf|Est-ce que cela aide à se calmer ? Coche.": {
  "Je pousse. #knuffar": "non",
  "Je respire lentement. #andas": "oui",
  "J’en parle à un adulte. #fr1-sk-berattar": "oui",
  "Je casse la tour. #river": "non",
  "Je vais dans un coin calme. #lashorna": "oui",
  "Je jette un livre. #kastar": "non",
  "Je frappe. #slar": "non",
  "Je bois un peu d’eau. #vatten": "oui",
  "Je compte jusqu’à cinq. #rakna": "oui"
  },
  "ask|Que peut faire l’enfant ? Coche.": {
  "Karim a perdu le match. Il a envie de crier sur l’équipe. Que peut-il faire ?": "S’éloigner un peu et respirer.~Casser le ballon./Pousser un joueur.",
  "Léa a peur avant la piscine. Que peut-elle faire ?": "Le dire à la maîtresse.~Le cacher et pleurer seule./Se moquer des autres.",
  "Noé est très triste depuis plusieurs jours. Que peut-il faire ?": "En parler à un adulte de confiance.~Ne le dire à personne./Taper son frère."
  }
 },
 "G1-836": {
  "tf|Est-ce que cela aide à se réconcilier ? Coche.": {
  "Je te parle calmement. #fr1-sm-parlent": "oui",
  "Je pousse. #knuffar": "non",
  "Je tape. #slar": "non",
  "Je t’aide à te relever. #hjalpupp": "oui",
  "Je garde les feutres. #tarallt": "non",
  "Je console. #trostar": "oui",
  "Je partage les feutres. #delar": "oui",
  "Je me moque. #skrattar": "non",
  "Je reconstruis la tour avec toi. #bygger": "oui"
  },
  "ask|Que peut faire l’enfant ? Coche.": {
  "Inès a renversé le jeu de Noé sans le vouloir. Que peut-elle faire ?": "S’excuser et ranger avec lui.~Dire que c’est Karim./S’en aller en riant.",
  "Léa s’excuse, mais Jeanne est encore fâchée. Que peut faire Léa ?": "Lui laisser un peu de temps.~L’obliger à faire un câlin./Se fâcher plus fort.",
  "Malo et Awa veulent le même livre. Que peuvent-ils faire ?": "Le lire ensemble.~Le déchirer en deux./Tirer chacun de son côté.",
  "Un élève en frappe un autre tous les jours. Que peut faire l’élève frappé ?": "Le dire à un adulte.~Le garder pour lui./Lui donner son goûter."
  }
 },
 "G1-852": {},
 "G1-876": {
  "sort|Vivant ou non vivant ? Coche.": {
  "l’herbe #spring/grass": "vivant",
  "un caillou #fr1-om-caillou": "non vivant",
  "le couvercle #fr1-om-couvercle": "non vivant",
  "un cloporte #gradsugga": "vivant",
  "le sable #fr1-om-sable": "non vivant",
  "la mousse #mossa": "vivant",
  "un escargot #insects and bugs/snail": "vivant",
  "l’eau #fr1-om-eau": "non vivant"
  },
  "pick|De quoi les escargots ont-ils besoin ? Coche trois choses.": {
  "une poupée #toys/doll": "non",
  "un couvercle avec des trous #fr1-om-couvercle": "oui",
  "du chocolat #easter/chocolate": "non",
  "des feuilles à manger #vegetables/cabbage": "oui",
  "une coquille d’œuf #fr1-om-oeufCoquille": "oui",
  "le plein soleil #weather/sunny": "non",
  "un peu d’eau #fr1-om-eau": "oui",
  "de la mousse humide #mossa": "oui",
  "du sel #kitchen tools/salt_shaker": "non"
  },
  "tf|Vrai ou faux ? Coche.": {
  "L’escargot mange de la salade.": "vrai",
  "L’escargot aime le plein soleil.": "faux",
  "Un couvercle sans trous protège l’escargot.": "faux",
  "L’escargot aime l’humidité.": "vrai",
  "L’escargot vit mieux dans une boîte.": "faux",
  "L’escargot n’a pas besoin de manger.": "faux",
  "L’air entre par les trous du couvercle.": "vrai",
  "Après l’observation, on relâche les escargots.": "vrai"
  }
 },
 "G1-953": {
  "tf|Vrai ou faux ? Coche.": {
  "Tout le monde peut toucher mon corps.": "faux",
  "Chaque partie du corps a un nom.": "vrai",
  "Mon corps est à moi.": "vrai",
  "Mon corps est à mes parents.": "faux",
  "Les parties intimes, on ne les montre pas à tout le monde.": "vrai",
  "Les parties intimes n’ont pas de nom.": "faux",
  "Je n’ai pas le droit de poser une question sur mon corps.": "faux",
  "Je peux dire les mots justes au médecin.": "vrai"
  },
  "tf|Est-ce une partie intime ? Coche.": {
  "l’anus": "oui",
  "le pied": "non",
  "la main": "non",
  "la vulve": "oui",
  "le genou": "non",
  "le pénis": "oui",
  "la poitrine": "oui",
  "le coude": "non",
  "les testicules": "oui",
  "les fesses": "oui",
  "le nez": "non",
  "l’oreille": "non"
  }
 },
 "G1-954": {
  "sort|Dans quelle famille ? Coche.": {
  "la baguette #bakery/baguette": "pain, céréales",
  "le riz #At the Supermarket/rice": "pain, céréales",
  "le yaourt #fr1-om-yaourt": "lait, laitages",
  "la clémentine #fruits/clementine": "fruits",
  "les fraises #breakfast/strawberry": "fruits",
  "la pomme #breakfast/apple": "fruits",
  "la poire #fruits/pear": "fruits",
  "le lait #breakfast/milk": "lait, laitages",
  "le pain de campagne #bakery/bread": "pain, céréales",
  "le fromage #At the Supermarket/cheese": "lait, laitages",
  "la banane #breakfast/banana": "fruits"
  },
  "ask|Que manque-t-il au goûter ? Coche.": {
  "Noé a du pain et de l’eau. Quel fruit ajoute-t-il ?": "une poire~un yaourt/une tartine",
  "Inès a du pain et du fromage. Que boit-elle ?": "de l’eau~du café/un soda",
  "Karim a une pomme et du lait. Quel aliment fait avec des céréales ajoute-t-il ?": "une tranche de pain~un morceau de fromage/une fraise",
  "Awa a une banane et de l’eau. Quel laitage ajoute-t-elle ?": "un yaourt~du pain/une clémentine"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Un goûter, c’est toujours un gâteau.": "faux",
  "Je peux changer de fruit chaque jour.": "vrai",
  "Je bois de l’eau quand j’ai soif.": "vrai",
  "Du pain, une pomme et un verre d’eau : c’est varié.": "vrai",
  "Un ami peut aimer un autre goûter que moi.": "vrai",
  "Boire un jus, c’est comme manger un fruit.": "faux",
  "Un bon goûter est très sucré.": "faux",
  "Le soda remplace l’eau.": "faux"
  }
 },
 "G1-955": {
  "pick|De quoi as-tu besoin pour semer tes radis ? Coche trois choses.": {
  "du sel #kitchen tools/salt_shaker": "non",
  "un ballon #toys/ball": "non",
  "de l’eau #fr1-om-eau": "oui",
  "de la glace #winter/ice": "non",
  "de la terre fine #fr1-om-terre": "oui",
  "des graines #sa2": "oui",
  "du chocolat #easter/chocolate": "non",
  "de la colle #classroom/glue": "non"
  },
  "match|À quoi sert l’outil ? Relie.": {
  "le râteau #fr1-om-rateau": "rendre la terre bien plate",
  "la bêche #fr1-om-beche": "retourner la terre",
  "la serfouette #fr1-om-serfouette": "gratter la terre et enlever les herbes",
  "l’arrosoir #fr1-om-arrosoir": "donner de l’eau aux plantes",
  "le plantoir #fr1-om-plantoir": "faire un trou pour la graine"
  },
  "fill|Écris le nom de l’outil.": {
  "le #fr1-om-plantoir": "plantoir",
  "la #fr1-om-serfouette": "serfouette",
  "la #fr1-om-beche": "bêche",
  "l’ #fr1-om-arrosoir": "arrosoir",
  "le #fr1-om-rateau": "râteau"
  }
 },
 "G1-958": {
  "sort|Que fais-tu surtout ? Coche.": {
  "un livre #classroom/book": "je lis",
  "des photos sur un téléphone #fr1-om-smartphone": "je regarde",
  "un CD d’histoires #hoerspiel": "j’écoute",
  "une vidéo sur une tablette #tablet-klick": "je regarde",
  "un magazine pour enfants #kinderzeitschrift": "je lis",
  "la radio #fr1-om-radio": "j’écoute",
  "une lettre #post office/letter": "je lis",
  "un dessin animé #platt-tv": "je regarde",
  "une chanson au casque #kopfhoerer-leise": "j’écoute"
  },
  "tf|Un bon moment pour éteindre l’écran ? Coche.": {
  "pendant le repas": "oui",
  "quand un adulte me montre une photo": "non",
  "quand la classe regarde un film": "non",
  "quand mes yeux piquent": "oui",
  "quand je parle à mamie en vidéo": "non",
  "juste avant de dormir": "oui",
  "quand un ami vient jouer": "oui",
  "quand je cherche un animal avec la maîtresse": "non"
  },
  "ask|Quel est le meilleur choix ? Coche.": {
  "C’est l’heure de dormir. Que fait Léa ? #furniture/bed": "Elle écoute une histoire.~Elle allume la télévision./Elle prend la tablette au lit.",
  "La famille est à table. Que fait Karim ? #fr1-sp-lunch": "Il parle avec les autres.~Il joue sur le téléphone./Il regarde une vidéo.",
  "Il fait beau. Que propose Inès ? #weather/sun": "« On joue dehors ! »~« On regarde encore un film ! »/« On reste devant l’écran ! »",
  "Noé regarde un film qui fait peur. Que fait-il ? #fr1-om-telepeur": "Il arrête et le dit à un adulte.~Il continue tout seul./Il ferme les yeux et ne dit rien."
  },
  "tf|Vrai ou faux ? Coche.": {
  "On peut lire sur un papier ou sur un écran.": "vrai",
  "À table, on regarde chacun son écran.": "faux",
  "Regarder un écran repose les yeux.": "faux",
  "La tablette aide à s’endormir vite.": "faux",
  "Tout ce que je vois dans un film est vrai.": "faux",
  "Un adulte choisit le film avec moi.": "vrai",
  "Une histoire s’écoute aussi sans image.": "vrai",
  "Avant de dormir, un livre est mieux qu’un écran.": "vrai"
  }
 },
 "G1-959": {
  "match|Que fait-on dans ce lieu ? Relie.": {
  "la caserne #fr1-om-caserne": "On y range les camions rouges.",
  "la boulangerie #fr1-om-boulangerie": "On y achète du pain.",
  "la médiathèque #fr1-om-mediatheque": "On y emprunte des livres.",
  "la mairie #fr1-om-mairie": "On s’y marie.",
  "la poste #fr1-om-poste": "On y envoie un colis.",
  "la gare #fr1-om-gare": "On y prend le train.",
  "le stade #fr1-om-stade": "On y joue au football."
  },
  "tf|Vrai ou faux ? Coche.": {
  "On achète les livres à la médiathèque.": "faux",
  "Les pompiers partent de la caserne.": "vrai",
  "On se marie à la gare.": "faux",
  "La médiathèque prête des livres.": "vrai",
  "Les pompiers travaillent à la mairie.": "faux",
  "On emprunte des livres à la caserne.": "faux",
  "La mairie est la maison de la commune.": "vrai",
  "La poste s’occupe des lettres et des colis.": "vrai"
  },
  "ask|Où vas-tu ? Coche.": {
  "Tu veux emprunter un livre. Où vas-tu ?": "à la médiathèque~à la caserne/à la gare",
  "Papi arrive en train. Où vas-tu le chercher ?": "à la gare~au stade/à la poste",
  "Ta tante se marie. Où se marie-t-elle ?": "à la mairie~à la gare/à la poste",
  "Il n’y a plus de pain. Où vas-tu ?": "à la boulangerie~à la mairie/à la médiathèque",
  "Tu envoies un colis à ta cousine. Où vas-tu ?": "à la poste~au stade/à la boulangerie"
  },
  "fill|Écris le nom du lieu.": {
  "On y envoie les colis : la": "poste",
  "On y prend le train : la": "gare",
  "On y emprunte des livres : la": "médiathèque",
  "On s’y marie : la": "mairie"
  }
 },
 "G2-584": {
  "sort|Dur ou mou ? Coche.": {
  "une clé #around the house/key": "dur",
  "un pull #winter/sweater": "mou",
  "un marteau #tools/hammer": "dur",
  "un caillou #fr1-om-caillou": "dur",
  "une pelote de laine #wollfaden": "mou",
  "une table #classroom/table": "dur",
  "une écharpe #accessories/scarf": "mou",
  "une cuillère #fr1-om-cuilleremetal": "dur",
  "une éponge mouillée #kitchen tools/sponge": "mou",
  "un oreiller #around the house/pillow": "mou"
  },
  "match|En quelle matière est l’objet ? Relie.": {
  "le tee-shirt #clothing/t-shirt": "le coton",
  "la table #classroom/table": "le bois",
  "le pull chaud #winter/sweater": "la laine",
  "la clé #around the house/key": "le métal",
  "la vitre #fr1-om-vitre": "le verre",
  "la règle #fr1-om-regleplastique": "le plastique"
  },
  "sort|Lisse ou rugueux ? Coche.": {
  "une règle #fr1-om-regleplastique": "lisse",
  "l’écorce d’un arbre #fr1-om-ecorce": "rugueux",
  "des briques #ziegel": "rugueux",
  "une cuillère #fr1-om-cuilleremetal": "lisse",
  "une pomme de pin #camping/pinecone": "rugueux",
  "l’écran d’une tablette #classroom/tablet": "lisse",
  "une vitre #fr1-om-vitre": "lisse",
  "une corde #camping/rope": "rugueux"
  },
  "fill|Écris la matière.": {
  "le pull chaud #winter/sweater": "laine",
  "la règle #fr1-om-regleplastique": "plastique",
  "la vitre #fr1-om-vitre": "verre",
  "le tee-shirt #clothing/t-shirt": "coton",
  "la table #classroom/table": "bois",
  "la clé #around the house/key": "métal"
  },
  "ask|Pourquoi cette matière ? Coche.": {
  "Pourquoi la vitre est-elle en verre ?": "On voit à travers.~Le verre est chaud./Le verre est mou.",
  "Pourquoi la casserole est-elle en métal ?": "Elle ne brûle pas sur le feu.~Le métal boit l’eau./Le métal est mou.",
  "Pourquoi le pull est-il en laine ?": "La laine tient chaud.~La laine est dure./La laine est transparente.",
  "Pourquoi la botte est-elle en caoutchouc ?": "L’eau ne passe pas.~Le caoutchouc fond sous la pluie./L’eau passe à travers."
  }
 },
 "G2-590": {
  "tf|Vrai ou faux ? Coche.": {
  "Un autre lancer peut donner un autre résultat.": "vrai",
  "La Terre est plate comme une assiette.": "faux",
  "Le globe a la forme de la Terre.": "vrai",
  "Le bleu du globe montre la mer.": "vrai",
  "Le bleu du globe montre le ciel.": "faux",
  "Les terres flottent sur la mer.": "faux",
  "Un seul lancer suffit pour savoir.": "faux"
  },
  "ask|Lis et coche.": {
  "Dans les deux classes, qu’obtient-on le plus souvent ?": "la mer~la même chose/la terre",
  "Que montre le bleu du globe ?": "la mer~les forêts/les villes"
  }
 },
 "G2-678": {
  "tf|Vrai ou faux ? Coche.": {
  "La porte est au bord de la classe.": "vrai",
  "Sur ce plan, on voit le plafond.": "faux",
  "Sur ce plan, on voit des élèves.": "faux",
  "On voit les tables sur le plan.": "vrai",
  "Un plan montre la classe vue de la porte.": "faux",
  "Le plan aide à se repérer.": "vrai",
  "La porte est au milieu des tables.": "faux",
  "Un plan se regarde d’en haut.": "vrai",
  "La légende explique les signes.": "vrai",
  "Un plan montre le visage des élèves.": "faux",
  "Je dessine les pieds des tables.": "faux",
  "La légende raconte une histoire.": "faux",
  "Je dessine la place de chaque meuble.": "vrai"
  }
 },
 "G2-694": {
  "tf|Bonne idée ou à éviter ? Coche.": {
  "J’éteins la lumière en sortant. #fr1-om-eteint": "bonne idée",
  "Je jette la pile dans la poubelle. #fr1-om-pilepoubelle": "à éviter",
  "J’ouvre la fenêtre et je chauffe en même temps. #fr1-om-radiateur": "à éviter",
  "J’appuie sur le petit bouton de la chasse d’eau. #spueltaste-klein": "bonne idée",
  "Je laisse couler l’eau. #kranrinner": "à éviter",
  "Je ferme le robinet. #wasserhahn-zudrehen": "bonne idée",
  "Je laisse la lampe allumée en plein jour. #fr1-om-lampejour": "à éviter",
  "Je mets la pile usée dans le bac. #fr1-om-bacpiles": "bonne idée"
  },
  "ask|Que fais-tu ? Coche.": {
  "Tu te brosses les dents. Que fais-tu de l’eau ?": "Je ferme le robinet et je remplis un verre.~Je la laisse couler./J’ouvre aussi la douche.",
  "La classe part en récréation. Que fais-tu ?": "J’éteins la lumière.~Je ne regarde pas./J’allume tout.",
  "Il fait grand soleil. Où t’installes-tu pour lire ?": "près de la fenêtre~dans un coin tout noir/sous toutes les lampes",
  "La pile de ton jouet est usée. Où la mets-tu ?": "dans le bac de collecte des piles~dans la corbeille à papier/dans le jardin"
  },
  "match|Quel est le problème ? Que fait-on ? Relie.": {
  "Le radiateur chauffe et le froid entre. #fr1-om-radiateur": "fermer la fenêtre",
  "Le robinet coule. #kranrinner": "arrêter l’eau",
  "La lampe est allumée en plein jour. #fr1-om-lampejour": "éteindre la lumière",
  "Les piles sont usées. #fr1-om-prisepile": "aller au bac de collecte"
  }
 },
 "G2-695": {
  "tf|Une bonne idée pour la cour ? Coche.": {
  "ramasser les papiers avec des gants": "oui",
  "casser les branches de l’arbre": "non",
  "marcher dans les fleurs": "non",
  "planter des fleurs pour les abeilles": "oui",
  "jeter les papiers dans la haie": "non",
  "arroser le jeune arbre en été": "oui",
  "mettre un nichoir pour les mésanges": "oui",
  "vider les poubelles par terre": "non"
  },
  "match|Où cela va-t-il ? Relie.": {
  "la feuille de papier #fr1-om-papier": "au bac de tri",
  "le mouchoir sale #fr1-om-mouchoir": "à la poubelle",
  "le trognon de pomme #fr1-om-trognon": "au composteur",
  "la gourde oubliée #fr1-om-gourde": "aux objets trouvés"
  }
 },
 "G2-902": {
  "ask|Lis et coche.": {
  "Que lit-on sur le thermomètre quand la glace fond ?": "0 °C~20 °C/30 °C",
  "Il fait 30 °C. Que mets-tu ?": "un tee-shirt~des moufles/un gros manteau",
  "Où fait-il le plus froid ?": "dans le congélateur~dans la classe/dans le lit",
  "Il fait 2 °C dans la cour. Que mets-tu ?": "un bonnet et un manteau~un maillot de bain/un tee-shirt"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Je regarde le haut de la colonne.": "vrai",
  "À 30 °C, il gèle.": "faux",
  "5 °C, c’est plus chaud que 15 °C.": "faux",
  "20 °C, c’est plus chaud que 10 °C.": "vrai",
  "Plus il fait froid, plus la colonne monte.": "faux",
  "Je tiens le thermomètre par le réservoir.": "faux",
  "La glace fond à 0 °C.": "vrai",
  "Plus il fait chaud, plus la colonne monte.": "vrai"
  }
 },
 "K-705": {
  "tf|Une phrase qui aide à grandir ? Coche.": {
  "« Je peux t’aider. »": "oui",
  "« Si tu ne sais pas, tu es bête. »": "non",
  "« J’apprends encore. »": "oui",
  "« J’ai appris à lire ce mot ! »": "oui",
  "« C’est trop dur pour toi. »": "non",
  "« Les autres sont meilleurs que moi. »": "non",
  "« Moi, je fais mieux que toi. »": "non",
  "« Avant, je ne savais pas. Maintenant, je sais. »": "oui"
  }
 },
 "K-751": {
  "match|Quel droit vois-tu ? Relie.": {
  "#recht-name": "avoir un nom",
  "#fr1-sm-soin": "être soigné",
  "#recht-schutz": "être protégé",
  "#handupp": "donner son avis",
  "#recht-spiel": "jouer",
  "#recht-bildung": "aller à l’école"
  },
  "tf|Un droit ou une envie ? Coche.": {
  "aller à l’école #recht-bildung": "un droit",
  "avoir dix robots #toys/robot": "une envie",
  "avoir une tablette neuve #classroom/tablet": "une envie",
  "avoir un nom #recht-name": "un droit",
  "manger du chocolat tous les jours #easter/chocolate": "une envie",
  "être protégé #recht-schutz": "un droit",
  "jouer #recht-spiel": "un droit",
  "avoir le plus beau vélo #toys/bicycle": "une envie",
  "être soigné #fr1-sm-soin": "un droit",
  "donner son avis #handupp": "un droit"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Les droits changent avec la couleur de la peau.": "faux",
  "Personne n’a le droit de frapper un enfant.": "vrai",
  "Un enfant n’a pas le droit de donner son avis.": "faux",
  "Un enfant a le droit de jouer et de se reposer.": "vrai",
  "Seuls les garçons ont le droit d’aller à l’école.": "faux",
  "Un enfant sage a plus de droits qu’un autre.": "faux",
  "Un enfant a le droit d’être soigné.": "vrai",
  "Tous les enfants ont les mêmes droits.": "vrai"
  }
 },
 "K-783": {
  "match|Relie l’objet à sa vue de dessus.": {
  "la table #fr1-om-tableF": "grand rectangle, sans pieds",
  "la tasse #fr1-om-tasseF": "rond avec une anse",
  "la chaise #fr1-om-chaiseF": "carré avec un dossier",
  "le cartable #fr1-om-cartableF": "rectangle étroit avec poignée",
  "la voiture #fr1-om-voitureF": "forme longue avec les vitres"
  },
  "sort|Comment vois-tu l’objet ? Coche.": {
  "la voiture #fr1-om-voitureD": "de dessus",
  "le cartable #fr1-om-cartableF": "de face",
  "la voiture #fr1-om-voitureF": "de côté",
  "la voiture #fr1-om-voitureF2": "de face",
  "la tasse #fr1-om-tasseD": "de dessus",
  "le cartable #fr1-om-cartableD": "de dessus",
  "la maison #fr1-om-maisonF": "de face",
  "la chaise #fr1-om-chaiseD": "de dessus",
  "le cartable #fr1-om-cartableC": "de côté",
  "la table #fr1-om-tableD": "de dessus",
  "la chaise #fr1-om-chaiseF": "de côté"
  }
 },
 "K-870": {
  "tf|Que peut-on se dire pour continuer ? Coche.": {
  "« J’essaie d’une autre façon. »": "oui",
  "« C’est trop dur, j’arrête. »": "non",
  "« C’est trop difficile pour moi. »": "non",
  "« Je demande de l’aide. »": "oui",
  "« Je cache ma feuille. »": "non",
  "« J’abandonne. »": "non",
  "« Je regarde comment fait Inès. »": "oui",
  "« Je fais une pause et je recommence. »": "oui",
  "« Je n’y arriverai jamais. »": "non",
  "« Je n’y arrive pas encore. »": "oui"
  },
  "ask|Que se passe-t-il ensuite ? Coche.": {
  "Léa a écrit une lettre à l’envers. Que fait-elle ?": "Elle regarde le modèle et recommence.~Elle déchire son cahier./Elle n’écrit plus jamais.",
  "Noé n’arrive pas à fermer son manteau. Que dit-il ?": "« Tu me montres, s’il te plaît ? »~« C’est ta faute ! »/« Je ne mettrai plus de manteau. »",
  "Karim se trompe en comptant. Que fait la classe ?": "Elle l’écoute et l’aide.~Elle ne lui parle plus./Elle se moque."
  }
 },
 "G1-065": {
  "tf|Vrai ou faux ? Coche.": {
  "La jambe se plie au coude.": "faux",
  "Le bras se plie au genou.": "faux",
  "La tête tourne sur le cou.": "vrai",
  "Le pied bouge au cou.": "faux",
  "Le bras se plie au coude.": "vrai",
  "La main bouge à la cheville.": "faux",
  "La jambe se plie au genou.": "vrai",
  "Le pied bouge à la cheville.": "vrai"
  },
  "match|À quoi sert cet os ? Relie.": {
  "la colonne vertébrale #fr1-om-osColonne": "tenir le dos bien droit",
  "les côtes #fr1-om-osCotes": "protéger le cœur et les poumons",
  "le crâne #fr1-om-osCrane": "protéger le cerveau",
  "le fémur #fr1-om-osFemur": "soutenir la cuisse"
  },
  "tf|Protéger ou soutenir : à quoi sert cet os ? Coche.": {
  "le tibia #fr1-om-osTibia": "soutenir",
  "le fémur #fr1-om-osFemur": "soutenir",
  "les côtes #fr1-om-osCotes": "protéger",
  "le crâne #fr1-om-osCrane": "protéger"
  }
 },
 "G1-066": {
  "sort|Regarde l’articulation entourée. Pliée ou tendue ? Coche.": {
  "Le coude est… #fr1-sm-brasTendu2": "tendu",
  "Le genou est… #fr1-sm-jambePliee2": "plié",
  "Le genou est… #fr1-sm-jambePliee": "plié",
  "Le coude est… #fr1-sm-brasTendu": "tendu",
  "Le genou est… #fr1-sm-jambeTendue": "tendu",
  "Le coude est… #fr1-sm-brasPlie": "plié",
  "Le coude est… #fr1-sm-brasPlie2": "plié",
  "Le genou est… #fr1-sm-jambeTendue2": "tendu"
  },
  "tf|Essaie avec ton corps. Vrai ou faux ? Coche.": {
  "Je peux plier mon bras entre le coude et la main.": "faux",
  "Je tends le bras pour montrer le ciel.": "vrai",
  "Je plie le genou pour m’asseoir.": "vrai",
  "Je plie le coude pour boire.": "vrai",
  "Je peux plier ma cuisse au milieu.": "faux",
  "Je plie les genoux pour sauter.": "vrai",
  "Je tends les jambes pour m’accroupir.": "faux",
  "Mon genou tourne comme mon épaule.": "faux"
  },
  "sort|Regarde l’articulation. Quel mouvement ? Coche.": {
  "le bras, au coude #fr1-sm-brasPlie": "plier",
  "le bras, au coude #fr1-sm-brasTendu2": "tendre",
  "la jambe, à la hanche #fr1-sm-tourneJambe": "tourner",
  "la jambe, au genou #fr1-sm-jambeTendue": "tendre",
  "la jambe, au genou #fr1-sm-jambePliee": "plier",
  "la tête, au cou #fr1-sm-tourneTete": "tourner",
  "la jambe, au genou #fr1-sm-jambePliee2": "plier",
  "le bras, au coude #fr1-sm-brasTendu": "tendre",
  "le bras, à l’épaule #fr1-sm-tourneBras": "tourner"
  },
  "ask|Lis et coche.": {
  "Où la jambe se plie-t-elle ?": "au genou~au coude/à l’épaule",
  "Qu’est-ce qui tourne quand je fais de grands cercles avec le bras ?": "l’épaule~la hanche/le coude",
  "Qu’est-ce qui tourne quand je dis « non » de la tête ?": "le cou~la cheville/le genou",
  "Où le bras se plie-t-il ?": "au coude~au cou/au genou"
  },
  "tf|L’articulation peut-elle tourner tout autour ? Coche.": {
  "l’épaule #fr1-sm-tourneBras": "oui, elle tourne",
  "le genou #fr1-sm-jambePliee": "non, elle se plie",
  "le coude #fr1-sm-brasPlie": "non, elle se plie",
  "la hanche #fr1-sm-tourneJambe": "oui, elle tourne",
  "le cou #fr1-sm-tourneTete": "oui, elle tourne"
  },
  "ask|Pourquoi le plâtre gêne-t-il Malo ? Coche.": {
  "Que ne peut-il pas faire avec ce bras ?": "plier le coude~plier le genou/tourner la tête",
  "Pourquoi le bras ne se plie-t-il plus ?": "Le plâtre bloque le coude.~Le bras n’a plus d’os./Le plâtre est blanc."
  }
 },
 "G1-067": {
  "sort|Que fait le corps ? Coche.": {
  "Je dors dans mon sac de couchage. #slaapzak": "dormir",
  "J’écoute une histoire. #fr1-sk-saga": "réfléchir",
  "Je saute. #hoppa": "bouger",
  "Je compte. #rakna": "réfléchir",
  "Je dors la nuit. #sover": "dormir",
  "Je cours dans la cour. #springa": "bouger",
  "J’apprends à lire. #lasa": "réfléchir",
  "Je fais du vélo. #cyklar": "bouger"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Je dors surtout la nuit.": "vrai",
  "Quand je dors, mon corps s’arrête.": "faux",
  "Un adulte dort plus qu’un enfant.": "faux",
  "Bouger chaque jour fait du bien.": "vrai",
  "Bouger une fois par semaine suffit.": "faux",
  "Mon corps grandit aussi quand je dors.": "vrai",
  "À la récréation, mon corps bouge.": "vrai",
  "Un jour et une nuit font douze heures.": "faux"
  },
  "fill|Compte les cases où tu dors. Écris le nombre d’heures.": {
  "dimanche :": "selon l’enfant",
  "jour d’école :": "selon l’enfant"
  }
 },
 "G1-068": {
  "pick|Regarde l’escargot. Quel dessin montre ce qu’on voit vraiment ? Coche.": {
  "dessin 1 #fr1-om-escargotA": "oui",
  "dessin 2 #fr1-om-escargotC": "non",
  "dessin 3 #fr1-om-escargotB": "non",
  "dessin 1 #fr1-om-escargotC": "non",
  "dessin 2 #fr1-om-escargotB": "non",
  "dessin 3 #fr1-om-escargotA": "oui",
  "dessin 1 #fr1-om-escargotB": "non",
  "dessin 2 #fr1-om-escargotA": "oui",
  "dessin 3 #fr1-om-escargotC": "non"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Il avance sur un pied tout plat.": "vrai",
  "Il a des ailes.": "faux",
  "Il a six pattes.": "faux",
  "Son corps est en anneaux.": "vrai",
  "Il laisse une trace qui brille.": "vrai",
  "Il a beaucoup de pattes.": "vrai",
  "Sa coquille est molle.": "faux",
  "Il a une coquille.": "faux",
  "Sa coquille tourne en spirale.": "vrai",
  "Il a six pattes.": "faux",
  "Il a deux antennes.": "vrai",
  "Ses yeux sont au bout des grands tentacules.": "vrai",
  "Il est gris.": "vrai",
  "Son corps est mou comme un ver.": "faux",
  "Il a des oreilles.": "faux"
  },
  "pick|Regarde le cloporte. Quel dessin montre ce qu’on voit vraiment ? Coche.": {
  "dessin 1 #fr1-om-cloporteB": "non",
  "dessin 2 #fr1-om-cloporteA": "oui",
  "dessin 3 #fr1-om-cloporteC": "non",
  "dessin 1 #fr1-om-cloporteC": "non",
  "dessin 3 #fr1-om-cloporteB": "non",
  "dessin 1 #fr1-om-cloporteA": "oui",
  "dessin 2 #fr1-om-cloporteC": "non",
  "dessin 2 #fr1-om-cloporteB": "non",
  "dessin 3 #fr1-om-cloporteA": "oui"
  },
  "pick|Quel dessin de l’escargot est le plus fidèle ? Coche.": {
  "dessin 1 #fr1-om-escargotB": "non",
  "dessin 2 #fr1-om-escargotA": "oui",
  "dessin 3 #fr1-om-escargotC": "non",
  "dessin 1 #fr1-om-escargotC": "non",
  "dessin 2 #fr1-om-escargotB": "non",
  "dessin 3 #fr1-om-escargotA": "oui",
  "dessin 2 #fr1-om-escargotC": "non",
  "dessin 1 #fr1-om-escargotA": "oui",
  "dessin 3 #fr1-om-escargotB": "non"
  },
  "pick|Quel dessin du cloporte est le plus fidèle ? Coche.": {
  "dessin 1 #fr1-om-cloporteA": "oui",
  "dessin 2 #fr1-om-cloporteC": "non",
  "dessin 3 #fr1-om-cloporteB": "non",
  "dessin 1 #fr1-om-cloporteC": "non",
  "dessin 2 #fr1-om-cloporteA": "oui",
  "dessin 1 #fr1-om-cloporteB": "non",
  "dessin 3 #fr1-om-cloporteC": "non",
  "dessin 2 #fr1-om-cloporteB": "non",
  "dessin 3 #fr1-om-cloporteA": "oui"
  },
  "fill|": {
  "Date :": "la date du jour"
  }
 },
 "G1-069": {
  "ask|Lis et coche.": {
  "Où la mésange fait-elle son nid ?": "à l’abri, dans un trou d’arbre~au milieu de la cour/dans l’herbe",
  "Où l’escargot aime-t-il vivre ?": "à l’ombre, dans un endroit humide~au soleil, sur le goudron sec/sur le toit chaud",
  "Que veut dire « vu de dessus » ?": "comme un oiseau qui vole~comme par la porte/comme une fourmi au sol",
  "À quoi sert la légende d’un plan ?": "à comprendre les symboles~à colorier plus vite/à raconter une histoire",
  "Que cherche la fourmi près du banc ?": "des miettes à manger~de l’herbe à couper/une fleur à sentir",
  "Pourquoi le papillon va-t-il sur les fleurs ?": "pour boire le nectar~pour dormir au chaud/pour manger les pétales"
  }
 },
 "G1-070": {
  "fill|": {
  "Lieu :": "selon la sortie",
  "Date :": "la date du jour"
  }
 },
 "G1-071": {
  "tableau|Coche oui ou non pour chaque question.": {
  "le vélo #toys/bicycle": "non",
  "la fleur #easter/flower": "oui",
  "l’escargot #insects and bugs/snail": "oui",
  "le robot #toys/robot": "non",
  "le caillou #fr1-om-caillou": "non",
  "la poule #farm animals/hen": "oui",
  "le chat #farm animals/cat": "oui",
  "le ballon #toys/ball": "non",
  "l’arbre #ek": "oui",
  "la pendule #classroom/clock": "non"
  },
  "sort|Vivant ou non vivant ? Coche.": {
  "le ballon #toys/ball": "non vivant",
  "le caillou #fr1-om-caillou": "non vivant",
  "l’arbre #ek": "vivant",
  "le robot #toys/robot": "non vivant",
  "l’escargot #insects and bugs/snail": "vivant",
  "le vélo #toys/bicycle": "non vivant",
  "le chat #farm animals/cat": "vivant",
  "la fleur #easter/flower": "vivant",
  "la pendule #classroom/clock": "non vivant",
  "la poule #farm animals/hen": "vivant"
  },
  "tableau|Coche oui ou non dans chaque case.": {
  "l’escargot #insects and bugs/snail": "oui",
  "le ballon #toys/ball": "non",
  "la pendule #classroom/clock": "non",
  "l’arbre #ek": "oui",
  "le caillou #fr1-om-caillou": "non",
  "le chat #farm animals/cat": "oui",
  "la poule #farm animals/hen": "oui",
  "le vélo #toys/bicycle": "non",
  "le robot #toys/robot": "non",
  "la fleur #easter/flower": "oui"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Un robot qui parle est vivant.": "faux",
  "Tous les êtres vivants naissent et meurent.": "vrai",
  "Un arbre est vivant, mais il ne marche pas.": "vrai",
  "Le feu bouge, donc il est vivant.": "faux",
  "La plante a besoin d’eau.": "vrai",
  "Tout ce qui bouge est vivant.": "faux",
  "Une graine sèche est morte.": "faux",
  "Le poussin sort de l’œuf : il naît.": "vrai"
  },
  "tf|Vivant ou non vivant ? Attention aux pièges. Coche.": {
  "le champignon #karljohan": "vivant",
  "le feu #miscellaneous/bonfire": "non vivant",
  "l’escargot dans sa coquille #insects and bugs/snail": "vivant",
  "la rivière #camping/river": "non vivant",
  "le robot #toys/robot": "non vivant",
  "la graine de haricot #fr1-om-graine": "vivant",
  "l’arbre #ek": "vivant",
  "la voiture télécommandée #fr1-om-voiturette": "non vivant"
  },
  "ask|Pourquoi ? Coche.": {
  "La graine ne bouge pas. Pourquoi est-elle vivante ?": "Avec de l’eau, elle peut germer.~Elle est ronde et dure./On peut la compter.",
  "L’arbre ne marche pas. Pourquoi est-il vivant ?": "Il se nourrit et il grandit.~Il est très haut./Le vent bouge ses feuilles.",
  "La voiture bouge. Pourquoi n’est-elle pas vivante ?": "Elle ne naît pas et ne grandit pas.~Elle est rouge et petite./Elle roule trop vite.",
  "Le robot parle. Pourquoi n’est-il pas vivant ?": "Il ne naît pas et ne mange pas.~Il est en métal gris./Il marche lentement."
  }
 },
 "G1-072": {
  "sort|Dans quelle boîte ? Coche.": {
  "la feuille tombée #miscellaneous/leaf": "fait par un être vivant",
  "l’eau #fr1-om-eau": "non vivant",
  "le nuage #fr1-om-nuage": "non vivant",
  "la fourmi #myra-ovan": "vivant",
  "le champignon #karljohan": "vivant",
  "le miel #breakfast/honey": "fait par un être vivant",
  "la toile d’araignée #fr1-om-toile": "fait par un être vivant",
  "l’escargot #insects and bugs/snail": "vivant",
  "la mousse #mossa": "vivant",
  "le sable #fr1-om-sable": "non vivant",
  "la coquille vide #fr1-om-coquille": "fait par un être vivant",
  "le caillou #fr1-om-caillou": "non vivant",
  "le chêne #ek": "vivant",
  "le nid vide #fr1-om-nidvide": "fait par un être vivant",
  "la plume tombée #easter/feather": "fait par un être vivant",
  "la poule #farm animals/hen": "vivant"
  },
  "ask|Pourquoi ? Coche.": {
  "Pourquoi le caillou est-il non vivant ? #fr1-om-caillou": "Il ne naît pas et ne grandit pas.~Il est dans la forêt./Il est gris.",
  "Pourquoi la plume tombée n’est-elle plus vivante ? #easter/feather": "Elle ne grandit plus.~Elle est colorée./Elle est légère.",
  "Pourquoi le miel est-il « fait par un être vivant » ? #breakfast/honey": "Les abeilles le fabriquent.~Il est jaune et sucré./Il grandit dans le pot.",
  "Pourquoi le champignon est-il vivant ? #karljohan": "Il naît, il grandit, il meurt.~Il est dans la forêt./Il est joli."
  }
 },
 "G1-073": {
  "ask|Regarde les deux thermomètres. Coche.": {
  "Où fait-il le plus chaud ?": "dans la classe~dans la cour",
  "Où fait-il le plus froid ?": "dans la cour~dans la classe"
  },
  "tf|Bien mesurer : vrai ou faux ? Coche.": {
  "Je regarde bien en face.": "vrai",
  "Je lis tout de suite, sans attendre.": "faux",
  "Je mesure chaque jour à la même heure.": "vrai",
  "J’attends que la colonne ne bouge plus.": "vrai",
  "J’écris le nombre avec °C.": "vrai",
  "Je mesure en plein soleil.": "faux",
  "Je tiens le réservoir dans ma main.": "faux",
  "Je secoue le thermomètre.": "faux"
  },
  "ask|Lis et coche.": {
  "Pour comparer deux jours, je mesure…": "à la même heure~dans un autre endroit/à n’importe quelle heure",
  "Au soleil, le thermomètre indique 24 °C. À l’ombre, il indique…": "moins de 24 °C~plus de 24 °C/toujours 0 °C",
  "Où mesure-t-on la température de l’air ?": "à l’ombre~dans la main/sur le radiateur",
  "Qu’écrit-on après le nombre ?": "°C~cm/kg",
  "La colonne monte encore. Que fais-je ?": "J’attends avant de lire.~Je lis tout de suite./J’appuie sur le réservoir."
  }
 },
 "G1-074": {
  "sort|Eau liquide ou eau solide ? Coche.": {
  "la rosée #fr1-sm-rosee": "eau liquide",
  "la mer #hav": "eau liquide",
  "la neige #weather/snowflake": "eau solide",
  "la rivière #camping/river": "eau liquide",
  "le givre #fr1-sm-givrebranche": "eau solide",
  "la grêle #fr1-sm-grele": "eau solide",
  "le lac #camping/lake": "eau liquide",
  "le glacier #fr1-sm-glacier": "eau solide",
  "la pluie #regnet": "eau liquide",
  "la banquise #fr1-sm-banquise": "eau solide",
  "le torrent #fr1-sm-torrent": "eau liquide",
  "la stalactite de glace #winter/icicle": "eau solide",
  "le brouillard #fr1-sm-brouillard": "eau liquide"
  },
  "tf|Vrai ou faux ? Coche.": {
  "La glace coule comme la pluie.": "faux",
  "La neige n’est pas de l’eau.": "faux",
  "La glace est de l’eau solide.": "vrai",
  "La neige fond quand il fait plus chaud.": "vrai",
  "Quand la glace fond, l’eau disparaît.": "faux",
  "La rosée est de l’eau solide.": "faux",
  "L’eau liquide coule.": "vrai",
  "La pluie est de l’eau liquide.": "vrai"
  },
  "ask|Lis et coche.": {
  "Que devient la neige au printemps ?": "Elle fond et coule.~Elle devient de la glace dure./Elle remonte au ciel en flocons.",
  "D’où vient l’eau du torrent ?": "de la neige et de la glace qui fondent~du robinet du village/de la mer",
  "Pourquoi l’eau est-elle solide en haut de la montagne ?": "Il y fait très froid.~Il y a du vent./Il y fait très chaud."
  }
 },
 "G1-075": {
  "tf|Vrai ou faux ? Coche.": {
  "Le côté le plus lourd de la balance descend toujours.": "vrai",
  "Le côté le plus léger de la balance descend.": "faux",
  "Deux boîtes de même taille ont la même masse.": "faux",
  "Le plus gros est toujours le plus lourd.": "faux",
  "Pour savoir, je soupèse ou je pèse.": "vrai",
  "Mes yeux peuvent mesurer la masse.": "faux",
  "Un petit objet peut être lourd.": "vrai",
  "Un gros objet peut être léger.": "vrai"
  },
  "ask|Lis et coche.": {
  "Que fait-on pour trouver la boîte de sable ?": "On soupèse les boîtes.~On les dessine./On les regarde plus longtemps.",
  "Quelle boîte est la plus lourde ?": "la boîte de sable~la boîte de coton/la boîte vide",
  "Peut-on savoir avec les yeux où est le sable ?": "non, les boîtes sont pareilles~oui, elle est plus grosse/oui, elle est plus jaune",
  "Quelle boîte est la plus légère ?": "la boîte vide~la boîte de coton/la boîte de sable"
  }
 },
 "G1-076": {
  "sort|Qui l’a fait ? Coche.": {
  "le stylo #classroom/pen": "des humains",
  "le caillou #fr1-om-caillou": "la nature",
  "la chaussure #clothing/shoe": "des humains",
  "la feuille #spring/leaf": "la nature",
  "le coquillage #beach/seashell": "la nature",
  "la table #classroom/table": "des humains",
  "la plume #easter/feather": "la nature",
  "la pomme de pin #camping/pinecone": "la nature",
  "le sac à dos #accessories/backpack": "des humains",
  "la branche #fr1-om-baton": "la nature",
  "la lampe #furniture/lamp": "des humains",
  "le parapluie #accessories/umbrella": "des humains",
  "le vélo #toys/bicycle": "des humains",
  "la brosse à dents #around the house/toothbrush": "des humains"
  },
  "match|À quoi sert l’objet ? Relie.": {
  "la brosse à dents #around the house/toothbrush": "avoir la bouche propre",
  "le parapluie #accessories/umbrella": "se protéger de la pluie",
  "la lampe #furniture/lamp": "s’éclairer",
  "le sac à dos #accessories/backpack": "transporter ses affaires",
  "le vélo #toys/bicycle": "se déplacer",
  "le stylo #classroom/pen": "écrire"
  },
  "sort|Objet technique ou non ? Coche.": {
  "le caillou #fr1-om-caillou": "non",
  "la pomme de pin #camping/pinecone": "non",
  "la brosse à dents #around the house/toothbrush": "objet technique",
  "la branche #fr1-om-baton": "non",
  "le parapluie #accessories/umbrella": "objet technique",
  "le sac à dos #accessories/backpack": "objet technique",
  "la feuille #spring/leaf": "non",
  "le stylo #classroom/pen": "objet technique",
  "le coquillage #beach/seashell": "non",
  "la plume #easter/feather": "non",
  "le vélo #toys/bicycle": "objet technique",
  "la chaussure #clothing/shoe": "objet technique",
  "la table #classroom/table": "objet technique",
  "la lampe #furniture/lamp": "objet technique"
  },
  "ask|Lis et coche.": {
  "Quel est le besoin de papi ?": "marcher sans tomber~avoir de la lumière/écrire une lettre",
  "Quand la branche devient-elle un objet technique ?": "quand papi la taille pour marcher~quand Malo la voit/quand elle tombe de l’arbre",
  "Qui a fabriqué la canne ?": "le grand-père~la pluie/l’arbre"
  }
 },
 "G1-077": {
  "match|Avec quoi fabrique-t-on l’objet ? Relie.": {
  "le verre #fr1-om-verre": "le sable",
  "la tuile #fr1-om-tuile": "l’argile",
  "le pull #winter/sweater": "la laine",
  "la cuillère #fr1-om-cuillerebois": "le bois"
  },
  "tf|Vrai ou faux ? Coche.": {
  "La laine pousse sur une plante.": "faux",
  "La tuile est faite avec du bois.": "faux",
  "La tuile cuit dans un four.": "vrai",
  "Le métal de la cuillère vient d’un arbre.": "faux",
  "La planche vient d’un arbre.": "vrai",
  "Le verre est fait avec de l’argile.": "faux",
  "On fait du verre avec du sable.": "vrai",
  "Le pull vient de la laine du mouton.": "vrai"
  },
  "pick|L’histoire de la cuillère en bois : coche l’image de trop.": {
  "On scie une planche #fr1-om-planche": "non",
  "L’arbre pousse #ek": "non",
  "On la façonne, puis on la cuit au four #fr1-om-fourtuile": "oui",
  "On taille une cuillère #fr1-om-cuillerebois": "non",
  "On file la laine #wollfaden": "oui"
  },
  "pick|L’histoire du verre : coche l’image de trop.": {
  "On le chauffe très fort avec d’autres matières #fr1-om-verrechaud": "non",
  "On scie une planche #fr1-om-planche": "oui",
  "On prend du sable #fr1-om-sable": "non",
  "Le verre refroidit : on peut boire #fr1-om-verre": "non",
  "On file la laine #wollfaden": "oui"
  },
  "pick|L’histoire du pull : coche l’image de trop.": {
  "On tond le mouton #fr1-sm-tonte": "non",
  "On scie une planche #fr1-om-planche": "oui",
  "On file la laine #wollfaden": "non",
  "On tricote un pull #winter/sweater": "non",
  "On la façonne, puis on la cuit au four #fr1-om-fourtuile": "oui"
  },
  "pick|L’histoire de la tuile : coche l’image de trop.": {
  "On la façonne, puis on la cuit au four #fr1-om-fourtuile": "non",
  "On prend de l’argile dans la terre #fr1-om-argile": "non",
  "On scie une planche #fr1-om-planche": "oui",
  "La tuile est prête pour le toit #fr1-om-tuile": "non",
  "On file la laine #wollfaden": "oui"
  }
 },
 "G1-078": {
  "ask|Quel objet faut-il ? Coche.": {
  "Il y a des flaques partout. Que met Noé aux pieds ?": "des bottes~des chaussettes/des chaussons",
  "Karim veut parler à sa mamie qui habite loin. Que prend-il ?": "le téléphone~la radio/le réveil",
  "Jeanne ne peut pas marcher. Comment roule-t-elle jusqu’à l’école ?": "en fauteuil roulant~en patins/à trottinette",
  "Il fait sombre dans la chambre. Qu’allume papa ?": "une lampe de chevet~un réveil/une radio",
  "Il pleut fort. Que met Inès ?": "un ciré~des lunettes de soleil/des sandales",
  "Il gèle ce matin. Que met Awa sur la tête ?": "un bonnet~un masque de plongée/une casquette",
  "Léa habite loin de l’école. Comment vient-elle avec beaucoup d’élèves ?": "en car~en barque/en patins",
  "Il fait nuit sous la tente. Que prend Malo ?": "une lampe de poche~un ballon/une règle"
  },
  "tf|Le bon objet ? Coche.": {
  "un parapluie pour rester au sec": "oui",
  "une loupe pour voir dans le noir": "non",
  "des lunettes pour mieux entendre": "non",
  "une règle pour peser la farine": "non",
  "une lampe pour voir la nuit": "oui",
  "une montre pour mesurer la température": "non",
  "un cartable pour porter ses cahiers": "oui",
  "des moufles pour avoir chaud aux mains": "oui"
  },
  "sort|À quoi sert l’objet ? Coche.": {
  "le bonnet #accessories/beanie": "s’habiller",
  "le téléphone #fr1-om-smartphone": "communiquer",
  "la radio #fr1-om-radio": "communiquer",
  "la bougie #christmas/candle": "s’éclairer",
  "la trottinette #vehicles/scooter": "se déplacer",
  "les bottes #camping/boots": "s’habiller",
  "le car #vehicles/bus": "se déplacer",
  "l’écharpe #accessories/scarf": "s’habiller",
  "le ciré #clothing/raincoat": "s’habiller",
  "la lettre #post office/letter": "communiquer",
  "la lampe #furniture/lamp": "s’éclairer",
  "le vélo #toys/bicycle": "se déplacer",
  "le fauteuil roulant #hospital/wheelchair": "se déplacer",
  "la lampe de poche #camping/flashlight": "s’éclairer"
  }
 },
 "G1-079": {
  "sort|D’un animal ou d’une plante ? Coche.": {
  "la farine #fr1-om-farine": "plante",
  "le miel #breakfast/honey": "animal",
  "la carotte #easter/carrot": "plante",
  "l’œuf #bakery/egg": "animal",
  "le poisson #At the Supermarket/fish": "animal",
  "le beurre #breakfast/butter": "animal",
  "l’huile #At the Supermarket/oil": "plante",
  "la pomme #breakfast/apple": "plante",
  "le lait #breakfast/milk": "animal",
  "le jambon #At the Supermarket/ham": "animal",
  "le sucre #fr1-om-sucre": "plante",
  "les lentilles #linsen": "plante"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Le miel est fait par les abeilles.": "vrai",
  "La pomme de terre pousse sur un arbre.": "faux",
  "La carotte pousse dans la terre.": "vrai",
  "La farine vient du blé.": "vrai",
  "Le lait vient de la vache, de la chèvre ou de la brebis.": "vrai",
  "Le beurre est fait avec du blé.": "faux",
  "L’huile de tournesol vient d’un animal.": "faux",
  "Le fromage est fait avec des œufs.": "faux"
  },
  "sort|Quelle est l’origine de l’aliment ? Coche.": {
  "la pomme #breakfast/apple": "végétale",
  "le sucre #fr1-om-sucre": "végétale",
  "le poisson #At the Supermarket/fish": "animale",
  "l’huile #At the Supermarket/oil": "végétale",
  "l’eau #fr1-om-eau": "minérale",
  "l’œuf #bakery/egg": "animale",
  "le jambon #At the Supermarket/ham": "animale",
  "le sel #kitchen tools/salt_shaker": "minérale",
  "le beurre #breakfast/butter": "animale",
  "la farine #fr1-om-farine": "végétale",
  "le lait #breakfast/milk": "animale",
  "les lentilles #linsen": "végétale",
  "la carotte #easter/carrot": "végétale",
  "le miel #breakfast/honey": "animale"
  },
  "ask|Lis et coche.": {
  "D’où vient le sel ?": "de la mer ou de la terre~d’un arbre/d’une plante",
  "D’où vient l’huile de tournesol ?": "des graines d’une plante~de la mer/d’un poisson",
  "D’où vient la farine du pain ?": "du blé~de la mer/de la vache",
  "Avec quoi fait-on le beurre ?": "avec du lait~avec du blé/avec du sel"
  },
  "match|Avec quoi fait-on cet aliment ? Relie.": {
  "la compote #fr1-om-compote": "la pomme",
  "la confiture #breakfast/jam": "la fraise",
  "le fromage #At the Supermarket/cheese": "le lait",
  "la farine #fr1-om-farine": "le blé",
  "le jus violet #fr1-om-jusraisin": "le raisin"
  },
  "sort|Dans la pâte à crêpes : quelle origine ? Coche.": {
  "une pincée de sel #kitchen tools/salt_shaker": "minérale",
  "l’œuf #bakery/egg": "animale",
  "la farine #fr1-om-farine": "végétale",
  "le sucre #fr1-om-sucre": "végétale",
  "le lait #breakfast/milk": "animale"
  }
 },
 "G1-080": {
  "tf|Vrai ou faux ? Coche.": {
  "Un arbre donne de l’ombre.": "vrai",
  "Une route ne gêne pas les animaux.": "faux",
  "Les villes ont toujours existé.": "faux",
  "Planter une haie donne un abri aux oiseaux.": "vrai",
  "Un arbre coupé repousse en un mois.": "faux",
  "Les humains changent les lieux où ils vivent.": "vrai",
  "Un lieu peut changer plusieurs fois.": "vrai",
  "Un sol en goudron aide les abeilles.": "faux"
  },
  "ask|Coche.": {
  "Qui peut vivre ici maintenant ?": "des oiseaux et des insectes~des vaches/des poissons",
  "Qu’est-ce qui devient difficile pour le hérisson ?": "traverser la route~trouver de la pluie/dormir la journée",
  "Qui trouvait des fleurs ici avant ?": "les papillons et les abeilles~les hiboux/les vers de terre",
  "Qui peut s’abriter ici maintenant ?": "les oiseaux~les vaches/les poissons",
  "Que protège la haie ?": "la terre, contre le vent~les fleurs, contre les abeilles/la route, contre la pluie",
  "Qu’y a-t-il de mieux quand il fait chaud ?": "de l’ombre sous les arbres~de la neige/du goudron brûlant",
  "Qui peut pondre ses œufs ici maintenant ?": "la grenouille~la poule/le chat"
  }
 },
 "G1-081": {
  "match|Écoute le droit. Quel devoir va avec ? Relie.": {
  "J’ai le droit d’utiliser le matériel. #fr1-sp-malarbord": "Je range et je n’abîme rien.",
  "J’ai le droit de me tromper. #lasa": "Je ne me moque pas des erreurs.",
  "J’ai le droit d’être en sécurité. #gront": "Je ne mets personne en danger.",
  "J’ai le droit d’être écouté. #handupp": "J’écoute les autres.",
  "J’ai le droit d’apprendre. #recht-bildung": "Je laisse les autres travailler."
  },
  "match|Quel devoir va avec ? Relie.": {
  "J’ai le droit d’être écouté. #handupp": "J’écoute les autres.",
  "J’ai le droit d’apprendre. #recht-bildung": "Je laisse les autres travailler.",
  "J’ai le droit d’être en sécurité. #gront": "Je ne mets personne en danger.",
  "J’ai le droit d’utiliser le matériel. #fr1-sp-malarbord": "Je range et je n’abîme rien.",
  "J’ai le droit de me tromper. #lasa": "Je ne me moque pas des erreurs."
  },
  "tf|Vrai ou faux ? Coche.": {
  "Celui qui parle le plus fort a raison.": "faux",
  "On range les feutres après le dessin.": "vrai",
  "On écoute quand un camarade parle.": "vrai",
  "Je peux me moquer d’une erreur.": "faux",
  "Tous les élèves ont les mêmes droits.": "vrai",
  "Je peux casser les crayons de la classe.": "faux",
  "Seuls les grands ont des droits.": "faux",
  "Je peux me tromper en classe.": "vrai"
  },
  "tf|Droit ou devoir ? Coche.": {
  "demander de l’aide": "droit",
  "attendre mon tour": "devoir",
  "me tromper": "droit",
  "ranger ma place": "devoir",
  "respecter les adultes et les élèves": "devoir",
  "jouer à la récréation": "droit",
  "donner mon avis": "droit",
  "écouter les autres": "devoir",
  "prendre soin des livres": "devoir",
  "être écouté": "droit"
  }
 },
 "G1-082": {
  "match|Qui fait quoi ? Relie.": {
  "la directrice #fr1-sm-directrice": "recevoir les familles et organiser l’école",
  "le professeur des écoles #fr1-sm-prof": "apprendre à lire et à compter aux élèves",
  "l’AESH #fr1-sm-aesh": "aider un élève en situation de handicap",
  "le cuisinier de la cantine #fr1-sm-cantine": "servir le repas",
  "l’agent d’entretien #fr1-sm-entretien": "nettoyer les classes",
  "l’animatrice #fr1-sm-animatrice": "faire jouer les enfants après la classe",
  "l’infirmier scolaire #fr1-sm-infirmier": "s’occuper de la santé des élèves"
  },
  "ask|Vers qui vas-tu ? Coche.": {
  "À la cantine, tu n’as pas de fourchette. Vers qui vas-tu ?": "la personne qui sert le repas~la directrice/le facteur",
  "Tu as perdu ton gilet au périscolaire. Vers qui vas-tu ?": "l’animatrice~la voisine/l’infirmier",
  "Tu ne comprends pas l’exercice. Vers qui vas-tu ?": "le professeur~le cuisinier/l’agent d’entretien",
  "Un camarade tombe dans la cour. Vers qui vas-tu ?": "l’adulte qui surveille la cour~personne/un élève de CM2"
  },
  "fill|Interroge un adulte de l’école. Remplis la fiche.": {
  "Son nom :": "le nom de l’adulte",
  "Son métier :": "son métier",
  "Son lieu dans l’école :": "son lieu"
  }
 },
 "G1-083": {},
 "G1-084": {
  "match|Que fait-on dans ce lieu ? Relie.": {
  "la classe": "J’apprends à lire.",
  "la bibliothèque": "Je choisis un livre.",
  "les toilettes": "Je me lave les mains.",
  "le gymnase": "Je fais du sport.",
  "le bureau de la direction": "On y reçoit les familles.",
  "la cantine": "Je déjeune."
  },
  "tf|Vrai ou faux ? Coche.": {
  "Le plan est vu de dessus.": "vrai",
  "On déjeune dans le gymnase.": "faux",
  "Le préau est une salle fermée.": "faux",
  "Je traverse la cour pour aller aux salles.": "vrai",
  "Le plan est vu de face.": "faux",
  "Le préau protège de la pluie.": "vrai"
  }
 },
 "G1-085": {
  "match|Comment s’appelle l’outil ? Relie.": {
  "#fr1-om-roue": "la roue des jours",
  "#fr1-om-ephemeride": "l’éphéméride",
  "#fr1-om-emploi": "l’emploi du temps",
  "#fr1-om-mois": "le calendrier du mois"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Après dimanche, la semaine recommence.": "vrai",
  "Après lundi vient dimanche.": "faux",
  "Une semaine a sept jours.": "vrai",
  "On arrache une feuille de l’éphéméride chaque jour.": "vrai",
  "Le mois de juin a trente jours.": "vrai",
  "L’éphéméride donne l’heure.": "faux",
  "Une semaine a cinq jours.": "faux",
  "La roue des jours s’arrête le vendredi.": "faux"
  },
  "match|Qu’y trouve-t-on ? Relie.": {
  "la roue des jours #fr1-om-roue": "un tour, de lundi à dimanche",
  "l’éphéméride #fr1-om-ephemeride": "une feuille par jour",
  "l’emploi du temps #fr1-om-emploi": "ce qu’on fait et à quelle heure",
  "le calendrier du mois #fr1-om-mois": "une seule page, avec une case par jour"
  },
  "ask|Quel outil te donne la réponse ? Coche.": {
  "Quel jour vient après jeudi ?": "la roue des jours~le thermomètre/l’horloge de la gare",
  "À quelle heure va-t-on au sport ?": "l’emploi du temps~la roue des jours/l’éphéméride",
  "Combien de jours y a-t-il en juin ?": "le calendrier du mois~la roue des jours/l’emploi du temps",
  "Quelle est la date d’aujourd’hui ?": "l’éphéméride~la règle/l’emploi du temps"
  }
 },
 "G1-086": {},
 "G1-087": {
  "pick|Où l’entend-on ? Coche trois images.": {
  "à la cérémonie du 11 novembre #fr1-sm-ceremonie": "oui",
  "avant un match de l’équipe de France #fr1-sm-hymnematch": "oui",
  "pendant le repas #fr1-sp-lunch": "non",
  "à l’école, avec la classe #fr1-sm-chanterentree": "oui",
  "pendant l’histoire du soir #fr1-sk-saga": "non",
  "quand on se brosse les dents #borsta": "non",
  "quand on dort #sover": "non"
  },
  "tf|Comment l’écoute-t-on ? Coche.": {
  "Je reste calme jusqu’à la fin.": "oui",
  "Je joue avec mes mains.": "non",
  "J’écoute sans parler.": "oui",
  "Je me tiens debout.": "oui",
  "Je peux chanter avec les autres.": "oui",
  "Je parle à mon voisin.": "non",
  "Je fais des grimaces.": "non",
  "Je mange mon goûter.": "non"
  },
  "tf|L’entend-on à ce moment ? Coche.": {
  "à l’école, avec la classe #fr1-sm-chanterentree": "oui",
  "quand on dort #sover": "non",
  "quand on se brosse les dents #borsta": "non",
  "à la cérémonie du 11 novembre #fr1-sm-ceremonie": "oui",
  "pendant l’histoire du soir #fr1-sk-saga": "non",
  "avant un match de l’équipe de France #fr1-sm-hymnematch": "oui",
  "pendant le repas #fr1-sp-lunch": "non"
  },
  "fill|Recopie le nom de l’hymne de la France.": {
  "La": "Marseillaise"
  },
  "ask|Lis et coche.": {
  "L’hymne de la France, c’est…": "un chant~un drapeau/une danse",
  "Quand l’entend-on ?": "le 14 juillet~le jour des crêpes/le jour de Noël",
  "Comment écoute-t-on l’hymne ?": "debout~couché/en courant"
  }
 },
 "G1-088": {
  "tf|À quelle date correspond cette image ? Coche.": {
  "la cérémonie en silence #fr1-sm-ceremonie": "11 novembre",
  "le feu d’artifice #fr1-sm-feuartifice": "14 juillet",
  "le bal #fr1-sm-bal": "14 juillet",
  "le monument et ses fleurs #fr1-sm-monument": "11 novembre",
  "le bleuet sur le manteau #fr1-om-bleuet": "11 novembre"
  },
  "tf|Que fait-on ce jour-là ? Coche.": {
  "le 11 novembre": "on se souvient",
  "le 14 juillet": "on fait la fête"
  },
  "fill|Écris le mois qui manque.": {
  "le 11 #fr1-sm-monument": "novembre",
  "le 14 #fr1-sm-feuartifice": "juillet",
  "le 8 #fr1-sm-ceremonie": "mai"
  },
  "tf|On se souvient ou on fait la fête ? Coche.": {
  "le monument et ses fleurs #fr1-sm-monument": "on se souvient",
  "le feu d’artifice #fr1-sm-feuartifice": "on fait la fête",
  "le bal #fr1-sm-bal": "on fait la fête",
  "la cérémonie en silence #fr1-sm-ceremonie": "on se souvient",
  "le bleuet #fr1-om-bleuet": "on se souvient"
  },
  "ask|Lis et coche.": {
  "Comment se tient-on pendant la cérémonie ?": "en silence~en discutant/en jouant",
  "Que voit-on sur le monument ?": "des noms et des dates~le nom des rues/le nom des maires",
  "Quelle fleur est la fleur du souvenir ?": "le bleuet~la tulipe/le tournesol",
  "Qui rappelle-t-on ce jour-là ?": "les soldats morts pour la France~les rois de France/les maires de la commune"
  },
  "tf|Vrai ou faux ? Coche.": {
  "Le bleuet est la fleur du souvenir.": "vrai",
  "Le 8 mai est en automne.": "faux",
  "Le 11 novembre est la fête nationale.": "faux",
  "Le 14 juillet est la fête nationale.": "vrai",
  "Le 14 juillet, une guerre s’est terminée.": "faux",
  "Le 11 novembre, on se souvient.": "vrai",
  "La rose est la fleur du souvenir.": "faux",
  "Le 8 mai, une guerre s’est terminée en Europe.": "vrai"
  }
 },
 "G1-089": {
  "ask|Voici Lille, une ville du nord. Quelle saison est-ce ? Coche.": {
  "#fr1-sm-printemps": "le printemps~l’automne/l’hiver/l’été",
  "#fr1-sm-automne": "l’automne~le printemps/l’hiver/l’été",
  "#fr1-sm-hiver": "l’hiver~le printemps/l’automne/l’été",
  "#fr1-sm-ete": "l’été~le printemps/l’automne/l’hiver"
  },
  "tf|À Lille ou à La Réunion ? Coche.": {
  "En janvier, il fait froid. L’arbre n’a plus de feuilles. #fr1-sm-hiver": "Lille",
  "En juillet, il fait plus frais et plus sec. #fr1-sm-reunionJuillet": "La Réunion",
  "En janvier, il fait très chaud et il pleut souvent. #fr1-sm-reunionJanvier": "La Réunion",
  "En juillet, c’est l’été. Il fait chaud. #fr1-sm-ete": "Lille"
  },
  "ask|Lis et coche.": {
  "Nous sommes en janvier. Où est-ce l’hiver ?": "à Lille~nulle part/à La Réunion",
  "Que porte un enfant de Lille en janvier ?": "un manteau~des sandales/un maillot de bain",
  "Nous sommes en juillet. Où est-ce l’été ?": "à Lille~nulle part/à La Réunion",
  "Nous sommes en janvier. Où joue-t-on en tee-shirt dehors ?": "à La Réunion~nulle part/à Lille",
  "Que fait Noé ?": "Il se baigne.~Il fait du ski.",
  "Qui met un bonnet ?": "Jeanne~Noé",
  "Quelle image est impossible en janvier à Saint-Pierre ?": "un bonhomme de neige sur la plage~un enfant en short",
  "Quel mois est-ce dans les deux lettres ?": "janvier~juillet"
  }
 },
 "G1-090": {
  "tf|Cela revient ou cela n’arrive qu’une fois ? Coche.": {
  "la nuit #sover": "cela revient",
  "ma première dent tombée #los-tand": "une seule fois",
  "mes premiers pas #fr1-sm-premierspas": "une seule fois",
  "mon anniversaire #4th of July/cake": "cela revient",
  "mon premier jour au CP #fr1-sm-premierjour": "une seule fois",
  "l’automne #fr1-sm-automne": "cela revient",
  "le mardi #fr1-om-ephemeride": "cela revient",
  "ma naissance #recht-name": "une seule fois",
  "le 14 juillet #fr1-sm-feuartifice": "cela revient"
  },
  "sort|Où le ranges-tu ? Coche.": {
  "mon premier jour au CP #fr1-sm-premierjour": "sur la frise",
  "le 14 juillet #fr1-sm-feuartifice": "sur la roue",
  "ma première dent tombée #los-tand": "sur la frise",
  "mes premiers pas #fr1-sm-premierspas": "sur la frise",
  "l’hiver #fr1-sm-hiver": "sur la roue",
  "le mardi #fr1-om-ephemeride": "sur la roue",
  "la nuit #sover": "sur la roue",
  "ma naissance #recht-name": "sur la frise",
  "l’automne #fr1-sm-automne": "sur la roue",
  "mon anniversaire #4th of July/cake": "sur la roue"
  },
  "tf|Vrai ou faux ? Coche.": {
  "La roue des saisons s’arrête en automne.": "faux",
  "Sur la frise, le temps avance.": "vrai",
  "Lundi revient une fois par mois.": "faux",
  "Je peux redevenir un bébé.": "faux",
  "Mon premier jour au CP revient tous les ans.": "faux",
  "On naît une seule fois.": "vrai",
  "Après l’hiver vient encore le printemps.": "vrai",
  "Mon anniversaire revient chaque année.": "vrai"
  }
 },
 "G1-091": {
  "match|Comment s’appelle l’outil ? Relie.": {
  "#fr1-om-reveilnum": "le réveil",
  "#fr1-om-cadran": "le cadran solaire",
  "#fr1-om-chrono": "le chronomètre",
  "#fr1-om-montre": "la montre",
  "#fr1-om-sablier": "le sablier"
  },
  "ask|De quoi as-tu besoin ? Coche.": {
  "Dans un jeu, on retourne l’outil pour recommencer. De quoi as-tu besoin ?": "d’un sablier~d’un réveil/d’une horloge",
  "Tu veux te lever à 7 h. De quoi as-tu besoin ?": "d’un réveil~d’un cadran solaire/d’un sablier",
  "Tu veux savoir qui court le plus vite. De quoi as-tu besoin ?": "d’un chronomètre~d’un calendrier/d’un réveil",
  "Tu marches dans la rue et tu veux savoir l’heure. De quoi as-tu besoin ?": "d’une montre~d’un minuteur/d’un sablier",
  "Le gâteau cuit trente minutes. De quoi as-tu besoin ?": "d’un minuteur~d’un cadran solaire/d’une éphéméride"
  },
  "tf|À quoi sert-il surtout : à donner l’heure ou à mesurer une durée ? Coche.": {
  "la pendule #fr1-om-pendule": "l’heure",
  "le réveil #fr1-om-reveilnum": "l’heure",
  "le minuteur #fr1-om-minuteur": "une durée",
  "le sablier #fr1-om-sablier": "une durée",
  "la montre #fr1-om-montre": "l’heure",
  "le chronomètre #fr1-om-chrono": "une durée",
  "l’horloge #fr1-om-horloge": "l’heure",
  "le cadran solaire #fr1-om-cadran": "l’heure"
  },
  "fill|Mesure une chanson de la classe avec deux outils.": {
  "nombre de sabliers : #fr1-om-sablier": "à remplir par l’enfant",
  "nombre de minutes : #fr1-om-chrono": "à remplir par l’enfant"
  }
 },
 "G1-092": {},
 "G1-093": {
  "match|Écoute le portrait. Quelle famille est-ce ? Relie.": {
  "#fr1-sm-couple": "Deux adultes vivent ensemble, sans enfant.",
  "#fr1-sf-pappa": "Jeanne et Noé vivent avec leur papa.",
  "#fr1-sm-mamanpapa": "Inès et Karim ont une maman et un papa.",
  "#fr1-sf-tvapappor": "Malo a deux papas.",
  "#fr1-sm-grandsparents": "Tom vit chez ses grands-parents.",
  "#fr1-sf-tvamammor": "Awa et Léa ont deux mamans."
  },
  "tf|Vrai ou faux ? Coche.": {
  "Il y a des familles de toutes les tailles.": "vrai",
  "Un enfant et un seul parent, c’est une famille.": "vrai",
  "Toutes les familles sont pareilles.": "faux",
  "On peut se moquer de la famille des autres.": "faux",
  "Des enfants ont deux maisons.": "vrai",
  "Dans une famille, on prend soin les uns des autres.": "vrai",
  "Une vraie famille a toujours deux enfants.": "faux",
  "Une famille, c’est au moins quatre personnes.": "faux",
  "Un enfant adopté est l’enfant de ses parents.": "vrai"
  },
  "match|Lis le portrait. Quelle famille est-ce ? Relie.": {
  "#fr1-sm-couple": "Deux adultes s’aiment et vivent ensemble",
  "#fr1-sf-tvapappor": "Malo a deux papas",
  "#fr1-sm-grandsparents": "Tom vit chez ses grands-parents",
  "#fr1-sf-pappa": "Jeanne et Noé vivent avec leur papa",
  "#fr1-sf-tvamammor": "Awa et Léa ont deux mamans",
  "#fr1-sf-tvahem": "Lou a deux maisons : une chez sa maman, une chez son papa"
  },
  "fill|Qui est-ce ? Écris le mot qui manque.": {
  "le fils de mon oncle : mon": "cousin",
  "la mère de mon père : ma": "grand-mère",
  "le frère de ma mère : mon": "oncle",
  "le père de ma mère : mon": "grand-père",
  "la sœur de mon père : ma": "tante"
  }
 },
 "G1-094": {
  "match|Quelle émotion est-ce ? Relie.": {
  "#fr1-om-peur": "la peur",
  "#fr1-om-colere": "la colère",
  "#fr1-om-joie": "la joie",
  "#fr1-om-degout": "le dégoût",
  "#fr1-om-surprise": "la surprise",
  "#fr1-om-tristesse": "la tristesse"
  },
  "ask|Que ressent l’enfant ? Coche.": {
  "Mon ami déménage. J’ai les larmes aux yeux.": "la tristesse~la joie/le dégoût",
  "Un gros chien aboie d’un coup. Mon cœur bat fort, je recule.": "la peur~la joie/le dégoût",
  "Une boîte s’ouvre toute seule ! Mes yeux s’ouvrent grand.": "la surprise~la colère/la tristesse",
  "Le lait sent mauvais. Mon nez se plisse, je l’éloigne.": "le dégoût~la joie/la tristesse",
  "La classe chante pour mon anniversaire. Je souris, je me sens léger.": "la joie~la peur/le dégoût",
  "On a déchiré mon dessin. Mes poings se serrent, j’ai chaud.": "la colère~la joie/la surprise"
  },
  "ask|La même situation, deux enfants. Coche.": {
  "Il y a de l’orage. Malo tremble et se cache. Que ressent-il ?": "de la peur~de la colère/de la joie",
  "Il y a de l’orage. Awa sourit et compte les éclairs. Que ressent-elle ?": "de la joie~de la tristesse/du dégoût",
  "Il neige : le match est annulé. Noé pleure. Que ressent-il ?": "de la tristesse~de la joie/du dégoût",
  "Il neige. Inès saute et rit. Que ressent-elle ?": "de la joie~de la peur/du dégoût"
  },
  "ask|Et ici ? Coche.": {
  "On a déchiré mon dessin. Mes poings se serrent, j’ai chaud.": "la colère~la joie/la surprise",
  "La classe chante pour mon anniversaire. Je souris, je me sens léger.": "la joie~la peur/le dégoût",
  "Mon ami déménage. J’ai les larmes aux yeux.": "la tristesse~la joie/le dégoût",
  "Un gros chien aboie d’un coup. Mon cœur bat fort, je recule.": "la peur~la joie/le dégoût",
  "Une boîte s’ouvre toute seule ! Mes yeux s’ouvrent grand.": "la surprise~la colère/la tristesse",
  "Le lait sent mauvais. Mon nez se plisse, je l’éloigne.": "le dégoût~la joie/la tristesse"
  },
  "fill|Écris l’émotion.": {
  "#fr1-om-peur": "peur",
  "#fr1-om-degout": "dégoût",
  "#fr1-om-tristesse": "tristesse",
  "#fr1-om-surprise": "surprise",
  "#fr1-om-joie": "joie",
  "#fr1-om-colere": "colère"
  }
 },
 "G1-095": {
  "tf|Message clair ou phrase qui blesse ? Coche.": {
  "« Je suis triste quand tu ris de moi. »": "clair",
  "« Tais-toi, bébé ! »": "blesse",
  "« Je ne te parlerai plus jamais ! »": "blesse",
  "« Je voudrais que tu me rendes ma balle. »": "clair",
  "« Tu es nul ! »": "blesse",
  "« J’ai compris que tu étais fâché. »": "clair",
  "« Quand tu me pousses, j’ai mal. »": "clair",
  "« Tu gâches toujours tout ! »": "blesse"
  },
  "ask|Quelle phrase manque au message clair ? Coche.": {
  "« Quand tu prends ma trousse sans demander, … »": "« je suis en colère. »~« tu le fais exprès. »/« tu es méchant. »",
  "« Quand tu prends ma trousse sans demander, je suis en colère. … »": "« Je voudrais que tu me demandes d’abord. »~« Je vais te taper. »/« Tu es bête. »",
  "« Quand tu passes devant moi dans le rang, … »": "« je me sens mal. »~« tu le fais exprès. »/« tu es méchant. »",
  "« Quand tu passes devant moi dans le rang, je me sens mal. … »": "« Je voudrais que tu attendes ton tour. »~« Je vais te taper. »/« Tu es bête. »",
  "« Quand tu ris de mon dessin, … »": "« je suis triste. »~« tu le fais exprès. »/« tu es méchant. »",
  "« Quand tu ris de mon dessin, je suis triste. … »": "« Je voudrais que tu arrêtes. »~« Je vais te taper. »/« Tu es bête. »",
  "« Quand tu cries dans mon oreille, … »": "« j’ai peur. »~« tu le fais exprès. »/« tu es méchant. »",
  "« Quand tu cries dans mon oreille, j’ai peur. … »": "« Je voudrais que tu parles doucement. »~« Je vais te taper. »/« Tu es bête. »",
  "« Quand tu prends mon ballon, … »": "« je suis triste. »~« tu le fais exprès. »/« tu es méchant. »",
  "« Quand tu prends mon ballon, je suis triste. … »": "« Je voudrais que tu joues avec moi. »~« Je vais te taper. »/« Tu es bête. »"
  }
 },
 "G1-096": {
  "tf|Vrai ou faux ? Coche.": {
  "Des femmes sont pompières.": "vrai",
  "Les garçons sont tous meilleurs en maths.": "faux",
  "Une fille ne peut pas être maire.": "faux",
  "Le rose est pour tous les enfants.": "vrai",
  "Le football est interdit aux filles.": "faux",
  "Les filles et les garçons ont les mêmes droits.": "vrai",
  "Des garçons font de la danse.": "vrai",
  "Un garçon n’a pas peur.": "faux",
  "Les garçons ont le droit de pleurer.": "vrai",
  "La cuisine, c’est pour les filles.": "faux"
  },
  "sort|Qui a cette partie du corps ? Coche.": {
  "les testicules": "les garçons",
  "l’anus": "tous",
  "le pénis": "les garçons",
  "le cœur": "tous",
  "la vulve": "les filles",
  "la bouche": "tous",
  "les genoux": "tous",
  "le ventre": "tous",
  "les fesses": "tous"
  }
 },
 "G1-097": {
  "tf|Ai-je besoin d’être seul, sans qu’on me regarde ? Coche.": {
  "quand je joue au ballon dans la cour #leker": "non",
  "quand j’écris dans mon journal #fr1-om-journal": "oui",
  "dans la cabine de la piscine #fr1-om-cabine": "oui",
  "quand je mange à la cantine #fr1-sp-lunch": "non",
  "quand je lève la main en classe #handupp": "non",
  "aux toilettes #fr1-om-porteWC": "oui"
  },
  "ask|Que fait-on à la porte ? Coche.": {
  "Que fait-on avant d’entrer ? #fr1-sm-frappe": "On frappe à la porte.~On crie./On ouvre vite.",
  "Que fait-on si la porte est fermée ? #fr1-om-porteWC": "On attend son tour.~On pousse fort./On regarde dessous."
  },
  "tf|Pour tout le monde ou seulement pour moi ? Coche.": {
  "le dessin que j’affiche en classe #fr1-sp-malar": "pour tous",
  "mon journal #fr1-om-journal": "pour moi",
  "quand je suis aux toilettes #fr1-om-porteWC": "pour moi",
  "le ballon de la classe #toys/ball": "pour tous",
  "le menu de la cantine #fr1-sp-lunch": "pour tous",
  "les livres de la classe #fr1-op-bokhylla": "pour tous",
  "une lettre écrite pour moi #fr1-om-enveloppe": "pour moi"
  },
  "ask|Que fais-tu ? Coche.": {
  "Le médecin doit t’examiner. Que se passe-t-il ?": "Il explique et mon parent est là.~Il me demande de garder un secret./Je n’ai pas le droit de parler.",
  "Un camarade est aux toilettes. Que fais-tu ?": "Je frappe et j’attends.~Je regarde dessous./J’ouvre la porte.",
  "Tu te changes à la piscine. Quelqu’un ouvre le rideau. Que dis-tu ?": "« Ferme, s’il te plaît ! »~Je ne dis rien, je n’ai pas le droit./« Ce n’est pas grave. »",
  "Tu trouves le journal de ta sœur. Que fais-tu ?": "Je le lui rends sans le lire.~Je le cache./Je le lis à la classe.",
  "Quelqu’un te fait du mal et dit : « C’est un secret. » Que fais-tu ?": "J’en parle à un adulte de confiance.~Je fais un cadeau./Je garde le secret."
  },
  "ask|Et ici ? Coche.": {
  "Tu te changes à la piscine. Quelqu’un ouvre le rideau. Que dis-tu ?": "« Ferme, s’il te plaît ! »~Je ne dis rien, je n’ai pas le droit./« Ce n’est pas grave. »",
  "Le médecin doit t’examiner. Que se passe-t-il ?": "Il explique et mon parent est là.~Il me demande de garder un secret./Je n’ai pas le droit de parler.",
  "Tu trouves le journal de ta sœur. Que fais-tu ?": "Je le lui rends sans le lire.~Je le cache./Je le lis à la classe.",
  "Un camarade est aux toilettes. Que fais-tu ?": "Je frappe et j’attends.~Je regarde dessous./J’ouvre la porte."
  },
  "tf|Vrai ou faux ? Coche.": {
  "Je frappe toujours avant d’entrer.": "vrai",
  "Je peux ouvrir le rideau de la cabine d’un autre.": "faux",
  "Un secret qui fait mal, je le dis à un adulte.": "vrai",
  "Ma grande sœur peut lire mon journal.": "faux",
  "Je peux fermer la porte des toilettes.": "vrai",
  "Je choisis à qui je dis mes pensées.": "vrai",
  "Je dois garder tous les secrets.": "faux",
  "Je dois montrer mon corps si on me le demande.": "faux"
  }
 },
 "G1-098": {
  "tf|Vrai ou faux ? Coche.": {
  "Le globe et le planisphère ont la même forme.": "faux",
  "Le globe montre la moitié de la Terre.": "faux",
  "On voit les mêmes terres sur les deux.": "vrai",
  "Le globe tourne.": "vrai",
  "La Terre est plate comme le planisphère.": "faux",
  "Le globe est rond comme la Terre.": "vrai",
  "Sur le planisphère, il n’y a pas de mer.": "faux",
  "Le planisphère est plat.": "vrai"
  },
  "tf|Le globe ou le planisphère ? Coche.": {
  "Il est plat.": "planisphère",
  "On peut le faire tourner.": "globe",
  "On ne voit qu’un côté à la fois.": "globe",
  "Il montre toute la Terre d’un coup.": "planisphère",
  "Il est rond comme la Terre.": "globe",
  "On peut l’accrocher au mur ou le plier.": "planisphère"
  }
 },
 "G1-099": {
  "tf|Vrai ou faux ? Coche.": {
  "La France touche la Grèce.": "faux",
  "La Réunion est une île française.": "vrai",
  "La France est en Europe.": "vrai",
  "L’Europe est dans la France.": "faux",
  "La France touche l’océan Atlantique.": "vrai",
  "La France est une île.": "faux",
  "La France n’a pas d’îles.": "faux",
  "La France touche l’Espagne.": "vrai"
  },
  "ask|Lis et coche.": {
  "Dans quel océan est l’île de La Réunion ?": "l’océan Indien~l’océan Arctique/l’océan Pacifique",
  "Près de quel océan est la Guadeloupe ?": "l’océan Atlantique~l’océan Arctique/l’océan Indien",
  "Dans quel océan est Mayotte ?": "l’océan Indien~l’océan Arctique/l’océan Atlantique",
  "Quelle terre n’est pas une île ?": "la Guyane~La Réunion/Mayotte",
  "Quel océan touche la France en Europe ?": "l’océan Atlantique~l’océan Indien/l’océan Pacifique"
  }
 },
 "G1-100": {
  "tf|Beaucoup d’habitants ou presque personne ? Coche.": {
  "la très haute montagne #fr1-sm-hautemontagne": "presque personne",
  "la forêt très dense #fr1-sm-foretdense": "presque personne",
  "une grande ville #fr1-sm-ville": "beaucoup",
  "une grande ville au bord de la mer #fr1-sm-villemer": "beaucoup",
  "le désert de sable #fr1-sm-desert": "presque personne",
  "la banquise #fr1-sm-banquise": "presque personne"
  },
  "ask|Lis la carte et coche.": {
  "Où y a-t-il très peu de points ?": "au Sahara~en Chine/en Inde",
  "Que montre un point rouge ?": "beaucoup d’habitants~un volcan/une seule personne",
  "Quel continent a le plus de points ?": "l’Asie~l’Europe/l’Océanie"
  },
  "match|Pourquoi si peu d’habitants ? Relie.": {
  "l’Amazonie #fr1-sm-foretdense": "La forêt est très dense.",
  "l’Himalaya #fr1-sm-hautemontagne": "Les montagnes sont très hautes.",
  "le Sahara #fr1-sm-desert": "Il fait très sec.",
  "le Groenland #fr1-sm-calotte": "La glace recouvre presque tout."
  }
 }
};
/** where a thing is in its picture: [across, down] as a share of the drawing; seen on the sheet of every picture */
const PLACE = {
 "G1-065": { "le cou": [ 0.695, 0.141 ], "la cheville": [ 0.773, 0.908 ], "le genou": [ 0.236, 0.716 ], "le coude": [ 0.782, 0.583 ], "la hanche": [ 0.75, 0.716 ], "le poignet": [ 0.141, 0.225 ], "l’épaule": [ 0.255, 0.216 ]
 },
 "G1-074": { "la neige": [ 0.268, 0.155 ], "le torrent": [ 0.304, 0.893 ], "le lac": [ 0.904, 0.932 ], "le glacier": [ 0.571, 0.378 ]
 },
 "G1-099": { "l’Italie : au sud-est": [ 0.79, 1.011 ], "l’Espagne : au sud-ouest": [ 0.242, 1.169 ], "la Suisse : à l’est": [ 0.64, 0.786 ], "la Belgique : au nord": [ 0.523, 0.565 ], "l’Allemagne : au nord-est": [ 0.708, 0.541 ], "La Réunion : une île près de Madagascar, à droite": [ 0.681, 0.835 ], "la Guyane : en Amérique du Sud": [ 0.382, 0.49 ], "la France en Europe : au bord de l’Atlantique, au nord": [ 0.416, 0.153 ], "la Guadeloupe et la Martinique : des îles près de l’Amérique": [ 0.238, 0.392 ], "Mayotte : une petite île entre l’Afrique et Madagascar": [ 0.661, 0.59 ]
 },
 "G1-754": { "le tronc": [ 0.75, 0.561 ], "les feuilles": [ 0.195, 0.185 ], "les racines": [ 0.159, 0.913 ], "une branche": [ 0.8, 0.185 ], "l’écorce": [ 0.105, 0.625 ]
 },
 "G1-769": { "les lamelles": [ 0.809, 0.326 ], "le pied": [ 0.795, 0.635 ], "le chapeau": [ 0.195, 0.193 ], "l’anneau": [ 0.209, 0.493 ], "le mycélium": [ 0.245, 0.901 ]
 },
 "G1-953": { "le bras": [ 0.136, 0.421 ], "le pied": [ 0.595, 0.948 ], "la jambe": [ 0.595, 0.81 ], "le genou": [ 0.136, 0.879 ], "la main": [ 0.136, 0.734 ], "le ventre": [ 0.595, 0.505 ], "l’épaule": [ 0.595, 0.276 ], "la tête": [ 0.136, 0.116 ]
 },
 "G2-695": { "la poubelle": [ 0.228, 0.936 ], "le préau": [ 0.516, 0.173 ], "l’arbre": [ 0.741, 0.455 ], "le bac à fleurs": [ 0.947, 0.455 ], "le composteur": [ 0.781, 0.655 ], "le banc": [ 0.563, 0.714 ]
 },
 "G1-084": { "le préau": [ 0.2, 0.757 ]
 },
 "G1-068": { "tentacules": [ 0.095, 0.269 ], "pied": [ 0.905, 0.829 ], "coquille": [ 0.905, 0.229 ], "pattes": [ 0.905, 0.269 ], "anneaux": [ 0.095, 0.829 ], "antennes": [ 0.095, 0.229 ]
 }
};
module.exports = { FACTS, PLACE };

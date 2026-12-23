/**
 * _fr-world-1-checks-data.js: the questions of the evaluations of the French CP world units (batch fr-units-world-1, 2026-12-22),
 * read by fr.world-1-checks.js. Written for these checks; none stands on a worksheet. The teacher reads the question and the
 * answers aloud.
 *   V(true|false, 'Phrase.', fig?)        vrai / faux
 *   P('Question ?', 'right wrong …', fig?) pictures, the right one first, separated by ' | '
 *   Q('Question ?', 'right | wrong | …', fig?) a few words, the right ones first (from January on)
 * 'theme/noun=mot' prints the word under the picture, '=(mot)' keeps it for the key.
 */
'use strict';
const T = {};
const V = (yn, q, f) => ({ q, yn, f });
const P = (q, s, f, o) => ({ q, pics: s.split('|').map((x) => x.trim()), f, ...o });
const Q = (q, s, f, o) => { const [right, ...wrong] = s.split('|').map((x) => x.trim()); return { q, right, wrong, f, ...o }; };
const add = (id, ...items) => { T[id] = items; };

/* ================================================================ sciences */
/* 1 mon corps, ma santé (semaines 1 à 4) */
add('G1-356',
  P('Entoure le genou.', 'body parts/knee=(le genou) | body parts/elbow=(le coude) | body parts/ankle=(la cheville)'),
  P('Entoure l\'épaule.', 'body parts/shoulder=(l\'épaule) | body parts/neck=(le cou) | body parts/knee=(le genou)'),
  P('Entoure le coude.', 'body parts/elbow=(le coude) | body parts/shoulder=(l\'épaule) | body parts/hand=(la main)'),
  P('Entoure la cheville.', 'body parts/ankle=(la cheville) | body parts/wrist=(le poignet) | body parts/knee=(le genou)'),
  V(true, 'Le coude est au milieu du bras.'), V(false, 'Le genou est au bout de la jambe.'), V(true, 'Le cou est entre la tête et les épaules.'), V(false, 'Le poignet est entre la jambe et le pied.'));
add('G1-065',
  P('Quel os est dans la tête ?', '!osCrane=(le crâne) | !osCotes=(les côtes) | !osFemur=(le fémur)'),
  P('Quels os entourent le cœur ?', '!osCotes=(les côtes) | !osCrane=(le crâne) | !osTibia=(le tibia)'),
  P('Où est la colonne vertébrale ?', '!osColonne=(la colonne vertébrale) | !osCotes=(les côtes) | !osCrane=(le crâne)'),
  P('Quel os est dans la cuisse ?', '!osFemur=(le fémur) | !osColonne=(la colonne vertébrale) | !osCrane=(le crâne)'),
  V(true, 'Les os du crâne protègent le cerveau.'), V(false, 'Les os sont mous comme la peau.'), V(true, 'Une articulation permet de bouger.'), V(false, 'On peut plier le bras au milieu d\'un os.'));
add('G1-066',
  P('Où le bras est-il plié ?', '!brasPlie=(bras plié) | !brasTendu=(bras tendu)'),
  P('Où la jambe est-elle tendue ?', '!jambeTendue=(jambe tendue) | !jambePliee=(jambe pliée)'),
  P('Où le bras est-il tendu ?', '!brasTendu2=(bras tendu) | !brasPlie2=(bras plié)'),
  P('Où la jambe est-elle pliée ?', '!jambePliee2=(jambe pliée) | !jambeTendue2=(jambe tendue)'),
  V(true, 'Pour montrer mon muscle, je plie le coude.'), V(false, 'Le genou se plie vers l\'avant et vers l\'arrière.'), V(true, 'Le cou permet de tourner la tête.'), V(false, 'On peut s\'asseoir sans plier les genoux.'));
add('G1-067',
  P('Quel moment repose le plus le corps ?', 'k:sover=(dormir) | c:springa#3=(courir) | k:cyklar=(faire du vélo)'),
  P('À quel moment le corps bouge-t-il le plus ?', 'c:springa#3=(courir) | k:saga=(écouter une histoire) | k:sover=(dormir)'),
  P('À quel moment la tête travaille-t-elle le plus ?', 'su/recht-bildung=(travailler en classe) | k:sover=(dormir) | k:cyklar=(faire du vélo)'),
  P('Que fait-on juste avant de dormir ?', 'k:saga=(écouter une histoire) | c:springa#3=(courir) | k:cyklar=(faire du vélo)'),
  V(true, 'Le corps grandit aussi pendant la nuit.'), V(false, 'Un enfant de six ans dort moins longtemps qu\'un adulte.'), V(true, 'Une pause calme repose le corps.'), V(false, 'On apprend mieux quand on n\'a pas dormi.'));
add('G1-404',
  P('De quoi a-t-on besoin pour se laver les mains ?', 'around the house/faucet=(le robinet) | around the house/toothbrush=(la brosse à dents) | around the house/comb=(le peigne)'),
  P('Avec quoi se brosse-t-on les dents ?', 'around the house/toothbrush=(la brosse à dents) | around the house/comb=(le peigne) | kitchen tools/sponge=(l\'éponge)'),
  P('Où jette-t-on un mouchoir utilisé ?', '!poubelle=(dans la poubelle) | classroom/table=(sur la table) | accessories/backpack=(dans le cartable)'),
  P('Avec quoi se mouche-t-on ?', 'hospital/tissue=(un mouchoir) | clothing/sweater=(la manche du pull) | body parts/hand=(la main)'),
  V(true, 'On se lave toujours les mains avant de manger.'), V(false, 'L\'eau sans savon nettoie mieux que l\'eau avec du savon.'), V(true, 'On se lave les mains après être allé aux toilettes.'), V(false, 'On peut prêter sa brosse à dents.'));
add('G1-958',
  P('Où regarde-t-on un écran ?', 'su/tablet-klick=(une tablette) | classroom/book=(un livre) | k:cyklar=(du vélo)'),
  P('Quel moment est sans écran ?', 'k:cyklar=(faire du vélo) | su/platt-tv=(regarder un dessin animé) | !smartphone=(regarder un téléphone)'),
  P('Que vaut-il mieux faire juste avant de dormir ?', 'k:saga=(écouter une histoire) | su/tablet-klick=(jouer sur une tablette) | su/platt-tv=(regarder la télévision)'),
  P('Quel objet n\'a pas d\'écran ?', 'classroom/book=(le livre) | !portable=(l\'ordinateur) | !smartphone=(le téléphone)'),
  V(true, 'Je demande à un adulte avant d\'allumer un écran.'), V(false, 'Un écran dans le lit aide à bien dormir.'), V(true, 'On mange sans écran pour se parler.'), V(false, 'Regarder un dessin animé fait travailler les jambes.'));

/* 2 la nature autour de l'école (semaines 5 à 8) */
add('G1-876',
  P('Que mange l\'escargot ?', 'vegetables/lettuce=(de la salade) | At the Supermarket/fish=(du poisson) | At the Supermarket/cheese=(du fromage)'),
  P('Lequel est vivant ?', 'insects and bugs/snail=(l\'escargot) | !coquille=(la coquille vide) | !caillou=(le caillou)'),
  P('Par quoi commence-t-on le terrarium ?', '!terr1=(la terre) | !terr3=(les escargots) | !terr4=(le couvercle)'),
  P('Que fait-on en dernier ?', '!terr4=(le couvercle percé) | !terr1=(la terre) | !terr2=(la mousse et les feuilles)'),
  V(true, 'Le couvercle a des trous pour laisser passer l\'air.'), V(false, 'Un escargot rentré dans sa coquille est mort.'), V(true, 'L\'escargot a besoin d\'humidité.'), V(false, 'Les escargots restent en classe pendant les vacances.'));
add('G1-764',
  P('Quelle feuille vient du chêne ?', 'su/eichenblatt=(le chêne) | su/kastanienblatt=(le marronnier) | !feuilleErable=(l\'érable)'),
  P('Quelle feuille vient du marronnier ?', 'su/kastanienblatt=(le marronnier) | su/lindenblatt=(le tilleul) | su/buchenblatt=(le hêtre)'),
  P('Quelle feuille vient de l\'érable ?', '!feuilleErable=(l\'érable) | su/eichenblatt=(le chêne) | su/buchenblatt=(le hêtre)'),
  P('Quelle feuille a la forme d\'un cœur ?', 'su/lindenblatt=(le tilleul) | su/eichenblatt=(le chêne) | su/kastanienblatt=(le marronnier)'),
  V(true, 'Le gland est le fruit du chêne.'), V(false, 'La feuille du chêne ressemble à une aiguille.'), V(true, 'On peut reconnaître un arbre à sa feuille.'), V(false, 'On peut manger le marron du marronnier.'));
add('G1-754',
  Q('Que porte le sapin sur ses branches ?', 'des aiguilles | des feuilles larges | des roses'),
  P('Quel arbre a des feuilles larges et plates ?', 'su/ek=(le chêne) | su/tall=(le pin) | su/tanne=(le sapin)'),
  Q('Quel arbre est un conifère ?', 'le pin | le chêne | le marronnier'),
  P('Lequel est un cône ?', 'camping/pinecone=(la pomme de pin) | su/kastanie=(le marron) | breakfast/apple=(la pomme)'),
  V(true, 'Le chêne perd ses feuilles en automne.'), V(false, 'En hiver, le sapin n\'a plus d\'aiguilles.'), V(true, 'Les graines du pin sont dans la pomme de pin.'), V(false, 'En hiver, le marronnier garde ses feuilles.'));
add('G1-769',
  P('Lequel est un champignon ?', 'su/karljohan=(le champignon) | su/notter=(la noix) | easter/flower=(la fleur)'),
  P('Tu trouves un champignon. Que fais-tu ?', 'k:berattar=je le dis à un adulte | body parts/hand=je le touche | body parts/mouth=je le goûte'),
  V(true, 'Un beau champignon peut être dangereux.'), V(false, 'Un champignon est une plante.'), V(true, 'Je montre le champignon à un adulte, sans y toucher.'), V(false, 'Si une limace en a mangé, le champignon est bon pour moi.'), V(true, 'Le chapeau du champignon est posé sur le pied.'), V(false, 'On reconnaît un bon champignon à sa couleur.'));
add('G1-202',
  P('Qui vit dans l\'eau ?', 'ocean life/fish=(le poisson) | farm animals/hen=(la poule) | forest creatures/squirrel=(l\'écureuil)'),
  P('Qui vit dans la forêt ?', 'forest creatures/squirrel=(l\'écureuil) | ocean life/whale=(la baleine) | ocean life/crab=(le crabe)'),
  P('Qui ne vit pas dans la mer ?', 'forest creatures/hedgehog=(le hérisson) | ocean life/octopus=(la pieuvre) | ocean life/shark=(le requin)'),
  P('Qui vit sous la terre ?', 'forest creatures/earthworm=(le ver de terre) | farm animals/horse=(le cheval) | ocean life/fish=(le poisson)'),
  V(true, 'La grenouille vit près de la mare.'), V(false, 'La baleine vit dans la rivière.'), V(true, 'Un animal trouve à manger là où il vit.'), V(false, 'Le canard vit au fond d\'un terrier.'));

/* 3 vivant ou non vivant (semaines 9 à 11) */
add('K-201',
  P('Lequel est vivant ?', 'farm animals/cat=(le chat) | toys/teddy_bear=(l\'ours en peluche) | toys/robot=(le robot)'),
  P('Lequel n\'est pas vivant ?', '!caillou=(le caillou) | farm animals/duck=(le canard) | spring/tulip=(la tulipe)'),
  P('Lequel est vivant ?', 'su/ek=(l\'arbre) | vehicles/bus=(le car) | furniture/lamp=(la lampe)'),
  P('Lequel n\'est pas vivant ?', 'toys/ball=(le ballon) | insects and bugs/ant=(la fourmi) | farm animals/rabbit=(le lapin)'),
  V(true, 'Une fleur est vivante.'), V(false, 'Une voiture est vivante, puisqu\'elle roule.'), V(true, 'Un arbre est vivant, même s\'il ne marche pas.'), V(false, 'Le nuage est vivant.'));
add('G1-071',
  P('Lequel a besoin de manger ?', 'insects and bugs/snail=(l\'escargot) | toys/robot=(le robot) | classroom/clock=(la pendule)'),
  P('Lequel va grandir ?', 'farm animals/chick=(le poussin) | toys/ball=(le ballon) | !caillou=(le caillou)'),
  P('Lequel peut avoir des petits ?', 'farm animals/cat=(la chatte) | toys/ball=(le ballon) | !voiturette=(la voiture)'),
  P('Lequel a besoin d\'eau pour vivre ?', 'easter/flower=(la fleur) | camping/rock=(le rocher) | toys/bicycle=(le vélo)'),
  V(true, 'Un être vivant naît, grandit et meurt.'), V(false, 'Tout ce qui bouge est vivant.'), V(true, 'Une graine sèche peut devenir une plante.'), V(false, 'Un robot grandit.'));
add('G1-072',
  P('Lequel a été laissé par un animal ?', 'easter/feather=(la plume) | !caillou=(le caillou) | !sable=(le sable)'),
  P('Lequel vient d\'une plante ?', 'miscellaneous/leaf=(la feuille) | !coquille=(la coquille) | easter/feather=(la plume)'),
  P('Lequel n\'a jamais été vivant ?', '!sable=(le sable) | miscellaneous/leaf=(la feuille tombée) | spring/grass=(l\'herbe)'),
  P('Lequel a été fabriqué par un animal ?', '!toile=(la toile d\'araignée) | !nuage=(le nuage) | camping/rock=(le rocher)'),
  V(true, 'Le vrai miel vient toujours des abeilles.'), V(false, 'Le nid pousse tout seul dans l\'arbre.'), V(true, 'Une coquille vide a été faite par un escargot.'), V(false, 'Le pull de laine est vivant, puisqu\'il vient du mouton.'));
add('G1-751',
  P('Qui donne la laine ?', 'farm animals/sheep=(le mouton) | farm animals/pig=(le cochon) | farm animals/horse=(le cheval)'),
  P('Qui donne les œufs ?', 'farm animals/hen=(la poule) | farm animals/cow=(la vache) | farm animals/dog=(le chien)'),
  P('Avec quoi fait-on le fromage ?', 'breakfast/milk=(le lait) | breakfast/honey=(le miel) | su/wollfaden=(la laine)'),
  P('Qui fait le miel ?', 'farm animals/bee=(l\'abeille) | insects and bugs/butterfly=(le papillon) | insects and bugs/ladybug=(la coccinelle)'),
  V(true, 'Le beurre est fait avec du lait.'), V(false, 'La laine pousse dans un champ.'), V(true, 'Une chèvre donne du lait.'), V(false, 'Les œufs viennent de la vache.'));

/* 4 le temps qu'il fait et la température (semaines 12 à 14) */
add('G2-902',
  P('Quel thermomètre montre le plus froid ?', 'th:0=(0 °C) | th:15=(15 °C) | th:30=(30 °C)'),
  P('Quel thermomètre montre 20 °C ?', 'th:20=(20 °C) | th:10=(10 °C) | th:30=(30 °C)'),
  P('Quel thermomètre montre le plus chaud ?', 'th:35=(35 °C) | th:15=(15 °C) | th:5=(5 °C)'),
  P('Quel thermomètre montre 10 °C ?', 'th:10=(10 °C) | th:0=(0 °C) | th:20=(20 °C)'),
  V(true, 'Quand il fait plus chaud, le liquide monte.'), V(false, 'À 30 °C, il faut mettre un manteau.'), V(true, 'L\'eau gèle à 0 °C.'), V(false, 'Quand il fait très froid, le liquide monte.'));
add('G1-073',
  V(true, 'On lit le thermomètre chaque jour au même endroit.'), V(false, 'On met le thermomètre en plein soleil.'), V(true, 'On écrit la température tous les jours dans le tableau.'), V(false, 'On lit le thermomètre chaque jour à une heure différente.'),
  P('Ce thermomètre est au soleil. Où faut-il le mettre ?', '!preau=(à l\'ombre, sous le préau) | !radiateur=(sur le radiateur)', 'th:35'),
  P('Lundi 5 °C, mardi 10 °C : quel thermomètre pour mardi ?', 'th:10=(10 °C) | th:5=(5 °C) | th:0=(0 °C)'),
  P('Avec quoi mesure-t-on la température ?', 'weather/thermometer=(le thermomètre) | !montre=(la montre) | classroom/ruler=(la règle)'),
  P('Lundi 15 °C, mardi 0 °C : quel thermomètre pour lundi ?', 'th:15=(15 °C) | th:0=(0 °C) | th:30=(30 °C)'));
add('G1-362',
  P('Entoure la neige.', 'weather/snowflake=(la neige) | weather/raindrop=(la pluie) | weather/rainbow=(l\'arc-en-ciel)'),
  P('Entoure l\'orage.', 'weather/thunderstorm=(l\'orage) | weather/sunny=(le soleil) | weather/cloud=(le nuage)'),
  P('Il pleut. De quoi as-tu besoin ?', 'weather/umbrella=(le parapluie) | weather/sunglasses=(les lunettes de soleil) | clothing/swimsuit=(le maillot de bain)'),
  P('Que peut-on voir quand il pleut et que le soleil brille ?', 'weather/rainbow=(l\'arc-en-ciel) | weather/snowflake=(la neige) | miscellaneous/bonfire=(un feu)'),
  V(true, 'La météo dit quel temps il va sans doute faire.'), V(false, 'La météo ne se trompe jamais.'), V(true, 'L\'éclair vient avec l\'orage.'), V(false, 'La neige tombe quand il fait très chaud.'));
add('G1-162',
  P('Quelle image montre l\'hiver ?', '!hiver=(l\'hiver) | !printemps=(le printemps) | !ete=(l\'été)'),
  P('Quelle image montre l\'automne ?', '!automne=(l\'automne) | !hiver=(l\'hiver) | !printemps=(le printemps)'),
  P('Quelle image montre l\'été ?', '!ete=(l\'été) | !automne=(l\'automne) | !hiver=(l\'hiver)'),
  P('Quelle image montre le printemps ?', '!printemps=(le printemps) | !ete=(l\'été) | !automne=(l\'automne)'),
  V(true, 'À Paris, il fait plus froid en janvier qu\'en juillet.'), V(false, 'À Paris, les fleurs sortent surtout en décembre.'), V(true, 'En automne, beaucoup de feuilles tombent.'), V(false, 'Le temps est le même tous les jours de l\'année.'));

/* 5 l'eau et les masses (semaines 15 à 17) */
add('G1-074',
  P('Où l\'eau est-elle solide ?', '!glacier=le glacier | !torrent=le torrent | c:regnet=la pluie'),
  P('Où l\'eau est-elle liquide ?', 'camping/lake=le lac | winter/icicle=la glace | weather/snowflake=la neige'),
  Q('Que devient la glace quand il fait chaud ?', 'elle fond | elle durcit | elle gonfle', 'winter/ice'),
  Q('Que devient l\'eau quand il gèle ?', 'de la glace | de la pluie | de la fumée', '!eau'),
  V(true, 'La neige est de l\'eau solide.'), V(false, 'La glace n\'est pas de l\'eau.'), V(true, 'L\'eau liquide coule.'), V(false, 'La grêle est liquide quand elle tombe.'));
add('G1-075',
  P('Lequel est grand et léger ?', '!baudruche=le ballon | !petanque=la boule | !sucre=le sucre'),
  P('Lequel est petit et lourd ?', '!petanque=la boule | !essuietout=l\'essuie-tout | !baudruche=le ballon'),
  Q('Comment savoir lequel est le plus lourd ?', 'avec une balance | avec une règle | avec une montre'),
  Q('Une plume et une pomme : laquelle est la plus légère ?', 'la plume | la pomme'),
  V(true, 'Un objet peut être grand et léger.'), V(false, 'Un gros ballon de plage est plus lourd qu\'une boule de pétanque.'), V(true, 'Un petit objet peut être plus lourd qu\'un grand objet.'), V(false, 'Une boule en mousse est aussi lourde qu\'une pierre de même taille.'));
add('G1-911',
  P('Sur quelle balance les deux objets ont-ils la même masse ?', 'bal:e=(la balance en équilibre) | bal:l=(la balance qui penche du côté du cube) | bal:r=(la balance qui penche du côté de la balle)'),
  P('Sur quelle balance la balle est-elle plus lourde que le cube ?', 'bal:r=(la balance qui penche du côté de la balle) | bal:e=(la balance en équilibre) | bal:l=(la balance qui penche du côté du cube)'),
  Q('Regarde la balance. Quel objet est le plus lourd ?', 'le cube | la balle', 'bal:l'),
  Q('Regarde la balance. Quel objet est le plus léger ?', 'le cube | la balle', 'bal:r'),
  V(true, 'Le plateau qui descend porte l\'objet le plus lourd.'), V(false, 'Le cube est plus lourd que la balle.', 'bal:r'), V(true, 'Le cube et la balle ont la même masse.', 'bal:e'), V(false, 'Le plateau qui monte porte l\'objet le plus lourd.'));
add('G1-399',
  P('Lequel flotte ?', 'miscellaneous/leaf=la feuille | !petanque=la boule | around the house/key=la clé'),
  P('Lequel coule ?', '!caillou=le caillou | !baudruche=le ballon | camping/pinecone=la pomme de pin'),
  Q('Que fait-on avant de mettre l\'objet dans l\'eau ?', 'je dis ce que je pense | j\'écris le résultat | je l\'essuie bien'),
  Q('Mon idée était fausse. Que fait-on ?', 'je note ce que j\'ai vu | je change le résultat | je jette ma feuille'),
  V(true, 'Un gros tronc d\'arbre peut flotter.'), V(false, 'Tout ce qui est petit flotte.'), V(true, 'On essaie pour savoir si l\'objet flotte.'), V(false, 'Une pièce de monnaie flotte.'));

/* 6 naturel ou fabriqué (semaines 18 à 20) */
add('K-214',
  P('Lequel a été fabriqué ?', 'classroom/ruler=la règle | camping/rock=le rocher | spring/leaf=la feuille'),
  P('Lequel est naturel ?', 'beach/seashell=le coquillage | kitchen tools/cup=la tasse | toys/ball=le ballon'),
  P('Lequel a été fabriqué ?', 'furniture/chair=la chaise | camping/pinecone=la pomme de pin | easter/feather=la plume'),
  P('Lequel est naturel ?', '!caillou=le caillou | classroom/pen=le stylo | furniture/lamp=la lampe'),
  V(true, 'La table a été fabriquée par des humains.'), V(false, 'Le nuage a été fabriqué par des humains.'), V(true, 'Le bois vient des arbres.'), V(false, 'La pomme de pin a été fabriquée par des humains.'));
add('G1-076',
  P('Quel objet technique sert à s\'éclairer ?', 'camping/flashlight=(la lampe de poche) | tools/handsaw=(la scie) | accessories/umbrella=(le parapluie)'),
  P('Lequel est un objet technique ?', 'tools/hammer=le marteau | camping/pinecone=la pomme de pin | !baton=la branche'),
  Q('À quoi sert un parapluie ?', 'à rester au sec | à voir la nuit | à couper du pain', 'accessories/umbrella'),
  Q('Qui a fabriqué la clé ?', 'des humains | un animal | la nature', 'around the house/key'),
  V(true, 'Tous les objets techniques ont été pensés pour servir à quelque chose.'), V(false, 'Un caillou trouvé par terre est un objet technique.'), V(true, 'La brosse à dents est un objet technique.'), V(false, 'Un objet technique a toujours une pile.'));
add('G1-364',
  P('Lequel est en métal ?', 'around the house/key=la clé | around the house/pillow=l\'oreiller | classroom/book=le livre'),
  P('Lequel est en laine ?', 'winter/sweater=le pull | kitchen tools/glass=le verre | tools/nail=le clou'),
  P('Lequel est en verre ?', 'kitchen tools/jar=le bocal | classroom/book=le livre | camping/rope=la corde'),
  P('Lequel est en papier ?', '!papier=la feuille | !cuilleremetal=la cuillère | !tuile=la tuile'),
  V(true, 'Le verre peut se casser.'), V(false, 'Un sac en plastique est en papier.'), V(true, 'Une chaise peut être en bois ou en plastique.'), V(false, 'Le métal se déchire comme du papier.'));
add('G2-584',
  P('Lequel est mou ?', 'around the house/pillow=l\'oreiller | camping/log=la bûche | furniture/table=la table'),
  P('Lequel est dur ?', 'su/ziegel=la brique | winter/sweater=le pull | around the house/pillow=l\'oreiller'),
  Q('Comment est l\'écorce du chêne sous les doigts ?', 'rugueuse | lisse | mouillée', '!ecorce'),
  Q('Comment est la vitre sous les doigts ?', 'lisse | rugueuse | molle', '!vitre'),
  V(true, 'Une éponge est molle.'), V(false, 'Le papier de verre est tout lisse.'), V(true, 'On touche pour savoir si c\'est rugueux.'), V(false, 'Une cuillère en métal est molle.'));
add('G1-077',
  P('Que fait-on en premier ?', '!tonte=(tondre) | !laver=(laver) | winter/sweater=(tricoter le pull)'),
  P('Avec quoi fait-on une tuile ?', '!argile=(de l\'argile) | su/wollfaden=(de la laine) | !planche=(du bois)'),
  Q('Que fait-on avec la laine avant de tricoter ?', 'on la file | on la cuit | on la coupe', 'su/wollfaden'),
  Q('Qu\'est-ce qui rend la tuile dure ?', 'le four | la pluie | le vent', '!tuile'),
  V(true, 'Le mouton n\'a pas mal quand on le tond bien.'), V(false, 'Le pull de laine vient d\'une plante.'), V(true, 'Le verre est fabriqué avec du sable.'), V(false, 'Le bois est fabriqué par une usine.'));
add('G1-078',
  P('J\'ai froid aux oreilles. De quoi ai-je besoin ?', 'accessories/beanie=le bonnet | accessories/mitten=la moufle | camping/boots=les bottes'),
  P('Je veux clouer. De quoi ai-je besoin ?', 'tools/hammer=le marteau | classroom/scissors=les ciseaux | kitchen tools/spoon=la cuillère'),
  P('Il fait nuit sous la tente. Que prend-on ?', 'camping/lantern=la lanterne | camping/oar=la rame | camping/kettle=la bouilloire'),
  P('Une personne ne peut pas marcher. Qu\'est-ce qui l\'aide ?', 'hospital/wheelchair=le fauteuil roulant | tools/ladder=l\'échelle | camping/tent=la tente'),
  V(true, 'Plusieurs objets peuvent répondre au même besoin.'), V(false, 'Le four sert à garder les aliments au froid.'), V(true, 'La bougie et la lampe servent à éclairer.'), V(false, 'On mesure une longueur avec une balance.'));

/* 7 nos aliments (semaines 21 à 23) */
add('G1-207',
  P('Lequel est de la famille du lait ?', 'At the Supermarket/cheese=le fromage | bakery/baguette=la baguette | vegetables/leek=le poireau'),
  P('Lequel est de la famille de la viande et du poisson ?', 'bakery/egg=l\'œuf | fruits/pear=la poire | bakery/croissant=le croissant'),
  P('Lequel est de la famille du pain et des pâtes ?', 'vegetables/potato=la pomme de terre | breakfast/milk=le lait | At the Supermarket/fish=le poisson'),
  P('Lequel est un légume ?', 'vegetables/leek=le poireau | At the Supermarket/ham=le jambon | !yaourt=le yaourt'),
  V(true, 'Le riz est rangé avec le pain et les pâtes.'), V(false, 'Le yaourt est un fruit.'), V(true, 'Le beurre et le fromage viennent du lait.'), V(false, 'L\'œuf est rangé avec les laitages.'));
add('G1-079',
  Q('Avec quoi fait-on la farine ?', 'avec du blé | avec du sel | avec du lait'),
  P('Lequel est d\'origine végétale ?', 'At the Supermarket/oil=l\'huile | At the Supermarket/ham=le jambon | breakfast/milk=le lait'),
  P('Lequel est d\'origine minérale ?', 'kitchen tools/salt_shaker=le sel | !farine=la farine | breakfast/honey=le miel'),
  P('Lequel est d\'origine animale ?', 'breakfast/butter=le beurre | !farine=la farine | !compote=la compote'),
  V(true, 'La compote vient d\'une plante.'), V(false, 'Le sel vient d\'un animal.'), V(true, 'Le jambon vient du cochon.'), V(false, 'L\'huile de tournesol vient d\'une vache.'));
add('G1-763',
  P('Que récolte-t-on en été, dans les champs d\'ici ?', '!courgette=la courgette | fruits/clementine=la clémentine | At the Supermarket/pumpkin=la citrouille'),
  P('Que récolte-t-on en hiver, dans les champs d\'ici ?', 'vegetables/leek=le poireau | vegetables/tomato=la tomate | fruits/cherry=la cerise'),
  P('Que récolte-t-on au printemps ?', 'vegetables/asparagus=l\'asperge | vegetables/eggplant=l\'aubergine | At the Supermarket/grapes=le raisin'),
  Q('Que lit-on sur l\'étiquette du marché ?', 'le pays d\'origine | l\'heure du repas | le nom du client'),
  V(true, 'La citrouille se récolte en automne.'), V(false, 'Les cerises d\'ici sont mûres en janvier.'), V(true, 'Une fraise de janvier a poussé loin d\'ici ou sous serre.'), V(false, 'Le potager donne les mêmes légumes en été et en hiver.'));
add('G1-954',
  P('Quelle boisson choisit-on le plus souvent ?', '!eau=l\'eau | At the Supermarket/soda=le soda | !jusraisin=le jus'),
  P('Tu as du pain, du fromage et de l\'eau. Qu\'ajoutes-tu pour varier ton goûter ?', 'fruits/pear=(la poire) | bakery/baguette=(la baguette) | At the Supermarket/cheese=(le fromage)'),
  Q('Que veut dire « varier » son goûter ?', 'changer d\'aliments | manger très vite | manger plus'),
  Q('Lequel de ces goûters est varié ?', 'pain, lait et pomme | biscuits et bonbons | trois pommes'),
  V(true, 'On peut manger un gâteau de temps en temps.'), V(false, 'Un bon goûter est le même tous les jours.'), V(true, 'Quand on a soif, on boit de l\'eau.'), V(false, 'Le goûter remplace le repas du soir.'));
add('G1-834',
  Q('Mon camarade est allergique. Il respire mal. Que fais-tu ?', 'j\'appelle un adulte | je lui donne à boire | j\'attends un peu'),
  Q('Mon camarade est allergique. Puis-je partager mon gâteau ?', 'je demande d\'abord | oui, un petit bout | oui, s\'il le veut'),
  Q('Que fait l\'allergie ?', 'elle rend malade | elle donne faim | elle fait dormir'),
  P('Lequel peut contenir de l\'arachide ?', 'easter/chocolate=le chocolat | vegetables/cucumber=le concombre | breakfast/apple=la pomme'),
  V(true, 'Une miette peut rendre un allergique malade.'), V(false, 'L\'allergie s\'attrape comme un rhume.'), V(true, 'On joue avec un camarade allergique comme avec les autres.'), V(false, 'Être allergique, c\'est faire un caprice.'));

/* 8 le printemps (semaines 24 à 26) */
add('G1-765',
  P('Quelle fleur a une trompette au milieu ?', 'flowers/daffodil=(la jonquille) | flowers/tulip=(la tulipe) | flowers/violet=(la violette)'),
  P('Quelle fleur blanche penche la tête ?', 'su/schneegloeckchen=(le perce-neige) | flowers/tulip=(la tulipe) | flowers/daffodil=(la jonquille)'),
  P('Quelle fleur a la forme d\'une coupe ?', 'flowers/tulip=(la tulipe) | su/schneegloeckchen=(le perce-neige) | flowers/violet=(la violette)'),
  P('Quelle fleur est toute petite et violette ?', 'flowers/violet=(la violette) | flowers/daffodil=(la jonquille) | flowers/sunflower=(le tournesol)'),
  V(true, 'La jonquille pousse à partir d\'un bulbe.'), V(false, 'On peut boire l\'eau du vase des jonquilles.'), V(true, 'Le perce-neige fleurit à la fin de l\'hiver.'), V(false, 'La tulipe fleurit en automne.'));
add('G1-955',
  P('Que fait-on en premier ?', 'w:sa1=(un sillon) | w:sa3=(recouvrir) | w:sa4=(arroser)'),
  P('Que fait-on juste après avoir posé les graines ?', 'w:sa3=(recouvrir de terre) | w:sa1=(faire un sillon) | w:sa5=(récolter)', 'w:sa2'),
  P('Avec quoi arrose-t-on ?', '!arrosoir=l\'arrosoir | !rateau=le râteau | !beche=la bêche'),
  P('Avec quoi fait-on un trou pour une graine ?', '!plantoir=le plantoir | !arrosoir=l\'arrosoir | !rateau=le râteau'),
  V(true, 'On laisse un peu de place entre les graines.'), V(false, 'On récolte les radis le lendemain.'), V(true, 'Le râteau rend la terre fine et plate.'), V(false, 'On pose les graines par-dessus la terre et on les laisse là.'));
add('G1-388',
  P('Que sort-il d\'abord de la graine ?', '!har2=(la racine) | !har4=(les haricots) | !har3=(les feuilles)', '!har1'),
  P('Que voit-on en dernier ?', '!har4=(la plante porte des haricots) | !har2=(la racine sort) | !har3=(les feuilles s\'ouvrent)'),
  Q('Que trouve-t-on dans la gousse du haricot ?', 'des graines | des racines | des fleurs'),
  Q('De quoi une graine a-t-elle besoin pour germer ?', 'd\'eau | de sel | de vent', '!graine'),
  V(true, 'La nouvelle graine peut donner une nouvelle plante.'), V(false, 'La fleur sort avant la racine.'), V(true, 'La plante fait des fleurs avant les graines.'), V(false, 'Quand la plante a des fleurs, elle ne change plus.'));
add('G1-641',
  P('Laquelle est une jeune plante ?', '!pousse=(le radis qui vient de sortir) | flowers/sunflower=(le tournesol en fleur) | !har4=(le haricot avec ses gousses)'),
  P('Laquelle est une plante adulte ?', 'flowers/sunflower=(le tournesol en fleur) | !petitTournesol=(le petit tournesol) | !pousse2=(le petit pois de deux feuilles)'),
  Q('Qu\'est-ce qui montre que la plante est adulte ?', 'elle a des fleurs | elle est verte | elle a une tige'),
  Q('Avec quoi mesure-t-on la plante ?', 'une règle | un thermomètre | une balance'),
  V(true, 'Le petit tournesol deviendra très grand.'), V(false, 'Un vieux chêne et une vieille pâquerette ont la même taille.'), V(true, 'Une jeune plante n\'a pas encore de fruits.'), V(false, 'Le jeune haricot a déjà des gousses.'));

/* 9 les animaux (semaines 27 à 32) */
add('G1-201',
  P('Lequel est un mammifère ?', 'zoo animals/bat=la chauve-souris | animals/penguin=le manchot | reptiles and Amphibians/turtle=la tortue'),
  P('Lequel est un reptile ?', 'reptiles and Amphibians/cobra=le cobra | animals/woodpecker=le pic | animals/zebra=le zèbre'),
  P('Lequel est un oiseau ?', 'birds/eagle=l\'aigle | animals/dolphin=le dauphin | reptiles and Amphibians/alligator=l\'alligator'),
  Q('Qu\'est-ce qui couvre le corps des oiseaux ?', 'des plumes | des poils | des écailles', 'animals/woodpecker'),
  V(true, 'Un oiseau a des plumes et deux pattes.'), V(false, 'Tous les oiseaux volent.'), V(true, 'Le petit du mammifère boit du lait.'), V(false, 'Le serpent a des plumes.'));
add('G1-638',
  P('Qui est le petit de la vache ?', 'farm animals/calf=le veau | farm animals/lamb=l\'agneau | farm animals/foal=le poulain', 'farm animals/cow'),
  P('Qui est le petit de la brebis ?', 'farm animals/lamb=l\'agneau | farm animals/calf=le veau | farm animals/chick=le poussin', 'farm animals/sheep'),
  Q('Que fait la poule pour garder ses œufs au chaud ?', 'elle couve | elle pond | elle picore', 'farm animals/hen'),
  Q('Que font les parents mésanges pour leurs petits ?', 'ils leur apportent à manger | ils les emmènent nager | ils leur donnent du lait', 'su/meise'),
  V(true, 'Le têtard sait nager tout seul.'), V(false, 'Le poussin boit le lait de la poule.'), V(true, 'Certains animaux ne s\'occupent pas de leurs petits.'), V(false, 'Le caneton est le petit de la poule.'));
add('G1-203',
  Q('Qui sort de l\'œuf de la poule ?', 'un poussin | un caneton | un coq', 'bakery/egg'),
  Q('Que devient la chenille à la fin ?', 'un papillon | une limace | un ver de terre'),
  P('Que devient le têtard à la fin ?', 'forest creatures/frog=la grenouille | insects and bugs/snail=l\'escargot | forest creatures/lizard=le lézard'),
  Q('Où la chenille se change-t-elle en papillon ?', 'dans la chrysalide | dans le nid d\'un oiseau | dans l\'eau', 'insects and bugs/caterpillar'),
  V(true, 'Le têtard vit dans l\'eau.'), V(false, 'Le papillon devient une chenille.'), V(true, 'La poule pond des œufs, et tout peut recommencer.'), V(false, 'Le poussin sort de l\'œuf avec la taille d\'une poule.'));
add('G1-407',
  P('Que mange le castor ?', '!baton=du bois | insects and bugs/mosquito=un moustique | At the Supermarket/fish=un poisson', 'forest creatures/beaver'),
  P('Que mange l\'araignée ?', 'insects and bugs/mosquito=un moustique | easter/carrot=une carotte | spring/grass=de l\'herbe', 'insects and bugs/spider'),
  Q('Où s\'abrite le lapin sauvage ?', 'dans un terrier | dans un nid | dans une toile', 'farm animals/rabbit'),
  Q('À quoi sert l\'abri d\'un animal ?', 'à se protéger | à faire du bruit | à trouver à boire'),
  V(true, 'Tous les animaux ont besoin de se nourrir.'), V(false, 'Le lapin sauvage fait son nid en haut d\'un arbre.'), V(true, 'Sans eau, un animal ne peut pas vivre.'), V(false, 'Tous les animaux mangent de l\'herbe.'));
add('G1-761',
  P('De quoi le lapin a-t-il besoin chaque jour ?', '!foin=du foin | bakery/baguette=du pain | w:klosbrada=un griffoir', 'animals/rabbit'),
  P('Que boit un lapin ?', '!gamelle=de l\'eau | breakfast/milk=du lait | At the Supermarket/soda=du soda', 'animals/rabbit'),
  Q('Quand donne-t-on de l\'eau fraîche ?', 'tous les jours | le samedi | quand il fait chaud'),
  Q('Avant de prendre un animal, que faut-il se demander ?', 'ai-je du temps chaque jour ? | est-il à la mode ? | mes amis en ont-ils un ?'),
  V(true, 'Un lapin vit mieux avec un autre lapin.'), V(false, 'Le dimanche, l\'animal n\'a pas besoin de manger.'), V(true, 'Je me lave les mains après avoir touché l\'animal.'), V(false, 'Un animal est un jouet.'));
add('G1-768',
  P('Quel chien veut qu\'on le laisse tranquille ?', 'su/hund-knurrt=(il grogne) | su/hund-freut-sich=(il est content)'),
  P('Quel chat est content ?', 'su/katze-schnurrt=(il ronronne) | su/katze-faucht=(il crache) | su/katze-hat-angst=(il a peur)'),
  P('Quel chat a très peur et se défend ?', 'su/katze-faucht=(il crache) | su/katze-schnurrt=(il ronronne)'),
  Q('Je veux caresser un chien que je ne connais pas. Que fais-je ?', 'je demande à son maître | je cours vite vers le chien | je lui parle fort'),
  V(true, 'On laisse un chien tranquille quand il mange.'), V(false, 'Un chien qui remue la queue est toujours content.'), V(true, 'Si un chien inconnu arrive, je m\'arrête et je ne crie pas.'), V(false, 'Un chat qui crache veut jouer.'));

/* 10 des gestes pour l'environnement (semaines 33 à 36) */
add('G1-080',
  P('Où des humains ont-ils construit quelque chose ?', '!route=(la route) | !sansroute=(l\'herbe)'),
  P('Où la nature a-t-elle retrouvé de la place ?', '!haieplantee=(la haie plantée) | !champsnus=(les champs nus)'),
  P('Dans quelle cour fait-il plus frais en été ?', '!courarbres=(la cour avec des arbres) | !courgoudron=(la cour en goudron)'),
  Q('On a creusé une mare. Qui en profite ?', 'les grenouilles | les chats | les taupes', '!mare'),
  V(true, 'Les humains peuvent abîmer un lieu, et aussi l\'aider.'), V(false, 'Une haie coupée donne plus de nids aux oiseaux.'), V(true, 'Un parking prend la place de l\'herbe.'), V(false, 'Un lieu ne change jamais.'));
add('G1-365',
  P('Lequel va dans le composteur ?', '!trognon=le trognon | !gourde=la gourde | !verre=le verre'),
  P('Lequel peut-on recycler avec les papiers ?', '!papier=la feuille | !trognon=le trognon | !mouchoir=le mouchoir sale'),
  Q('Quel est le meilleur déchet ?', 'celui qu\'on ne fait pas | celui qu\'on jette par terre | le plus petit'),
  Q('Qui porte le verre cassé ?', 'l\'adulte | le plus grand élève | personne'),
  V(true, 'Une gourde évite de jeter des bouteilles.'), V(false, 'Un mouchoir sale va avec les papiers.'), V(true, 'Le verre peut être fondu et servir encore.'), V(false, 'Une bouteille en verre va avec les restes de repas.'));
add('G2-694',
  P('Où gaspille-t-on de l\'eau ?', 'k:kranrinner=(le robinet coule) | su/wasserhahn-zudrehen=(je ferme le robinet)'),
  Q('Quel geste économise la lumière ?', 'j\'éteins en sortant | je laisse allumé | j\'allume deux lampes'),
  Q('Où met-on une pile usée ?', 'dans le bac à piles | dans la poubelle | dans la terre'),
  Q('Je me brosse les dents. Que fais-je avec l\'eau ?', 'je ferme le robinet | je la laisse couler | je l\'ouvre plus fort'),
  V(true, 'Il ne faut jamais mettre une pile dans la bouche.'), V(false, 'Économiser l\'eau, c\'est ne plus se laver.'), V(true, 'En plein jour, on peut souvent éteindre la lampe.'), V(false, 'Chauffer la fenêtre ouverte, c\'est économiser.'));
add('G2-695',
  Q('Toute la classe a des idées. Comment choisir ?', 'on vote | le plus fort décide | on ne fait rien'),
  Q('Quelle idée la classe peut-elle réaliser ?', 'planter des fleurs | construire une piscine | refaire toute l\'école'),
  P('Que peut-on installer pour les plantes de la cour ?', '!bacfleurs=le bac à fleurs | !parking=le parking | !bacpiles=le bac à piles'),
  P('Où va la peau de banane ?', '!composteur=le composteur | !bacfleurs=le bac à fleurs | !bacpiles=le bac à piles'),
  V(true, 'Chaque élève a une voix quand on vote.'), V(false, 'Voter, c\'est crier plus fort que les autres.'), V(true, 'Prendre soin de la cour, c\'est l\'affaire de tous.'), V(false, 'La cour appartient aux plus grands.'));
require('./_fr-world-1-checks-data-soc.js')({ add, V, P, Q });

/* ================================================================ the parts the teacher watches */
const WRITE = {
  'G1-068': [{ id: 'feuille', prompt: 'Observe la feuille d\'arbre posée devant toi. Dessine ce que tu vois. Écris un mot à côté.' }, { id: 'coquille', prompt: 'Observe la coquille d\'escargot posée devant toi. Dessine ce que tu vois. Écris un mot à côté.' }],
  'G1-399': [{ id: 'bouchon', prompt: 'Voici un bouchon de liège et une pièce de monnaie. Dis ce que tu penses, essaie, puis raconte.' }, { id: 'crayon', prompt: 'Voici un crayon de bois et une bille. Dis ce que tu penses, essaie, puis raconte.' }],
  'G1-528': [{ id: 'aller', prompt: 'Suis le chemin dessiné sur le plan de la classe. Dis où tu arrives.' }, { id: 'retour', prompt: 'Suis l\'autre chemin dessiné sur le plan de la classe. Dis où tu arrives.' }],
  'G1-767': [{ id: 'passage', prompt: 'Traverse la rue dessinée dans la cour. Dis tout haut ce que tu fais.' }, { id: 'feu', prompt: 'Traverse la rue dessinée dans la cour, avec le petit bonhomme rouge ou vert. Dis tout haut ce que tu fais.' }],
  'G1-657': [{ id: 'ecole', prompt: 'Pose deux questions sur l\'école d\'autrefois. Raconte ensuite ce que tu as appris.' }, { id: 'jeux', prompt: 'Pose deux questions sur les jeux d\'autrefois. Raconte ensuite ce que tu as appris.' }],
  'G1-095': [{ id: 'crayon', prompt: 'On t\'a pris ton crayon sans demander. Dis un message clair à ton camarade.' }, { id: 'file', prompt: 'On t\'est passé devant dans la file. Dis un message clair à ton camarade.' }],
};
module.exports = { T, WRITE };

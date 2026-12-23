/**
 * _fr-world-3-checks-data.js: the questions of the evaluations of the French CE2 world units (batch fr-units-world-3, 2026-12-22),
 * read by fr.world-3-checks.js. Written for these checks; none stands on a worksheet. The child reads alone, or the teacher reads
 * the question and the answers aloud.
 *   V(true|false, 'Phrase.', fig?)          vrai / faux
 *   P('Question ?', 'right | wrong | …', fig?) pictures, the right one first
 *   Q('Question ?', 'right | wrong | …', fig?) a few words, the right ones first
 * '~name=mot' prints the word under the picture, '=(mot)' keeps it for the key.
 */
'use strict';
const T = {};
const V = (yn, q, f) => ({ q, yn, f });
const P = (q, s, f, o) => ({ q, pics: s.split('|').map((x) => x.trim()), f, ...o });
const Q = (q, s, f, o) => { const [right, ...wrong] = s.split('|').map((x) => x.trim()); return { q, right, wrong, f, ...o }; };
const add = (id, ...items) => { T[id] = items; };

/* ================================================================ sciences */
/* 1 agir pour l'environnement (semaines 1 à 3) */
add('G2-886',
  Q('Une classe sème des fleurs dans la cour. Quel est l\'effet pour les abeilles ?', 'elles trouvent du nectar | elles perdent leur abri | elles ont moins à manger'),
  Q('On coupe une haie pour agrandir un parking. Qui perd son abri ?', 'le hérisson | le poisson de la mare | la vache du pré'),
  P('Quel aménagement aide les animaux à traverser la route ?', '~passagefaune3=(le pont pour les animaux) | ~pontu0=(la petite planche)'),
  Q('Pierre éteint la lumière en sortant. Quel est l\'effet pour la nature ?', 'un effet positif | un effet négatif | les deux à la fois'),
  V(true, 'Une même action peut avoir un effet positif et un effet négatif.'), V(false, 'Une pelouse tondue très court abrite plus d\'insectes que l\'herbe haute.'), V(true, 'Un enfant peut agir pour la nature.'), V(false, 'Un sachet jeté dans la rivière disparaît en quelques jours.'), V(true, 'Reprendre ses déchets après un pique-nique protège les animaux.'), V(false, 'Un parking abrite autant d\'animaux qu\'un pré.'));
add('G3-886',
  P('Lequel de ces produits apporte-t-on à la déchetterie ?', '~potpeinture=le reste de peinture | ~eauverre=le reste d\'eau | ~lf1=la feuille morte'),
  Q('Où met-on un reste d\'huile de friture ?', 'dans une bouteille fermée | dans l\'évier | dans les toilettes', '~huile3'),
  Q('Où jette-t-on une lingette ?', 'à la poubelle | dans les toilettes | dans l\'évier', '~lingette3'),
  Q('Où va l\'eau sale de l\'évier dans une ville ?', 'à la station d\'épuration | au château d\'eau | directement à la mer'),
  V(true, 'La station d\'épuration nettoie l\'eau avant la rivière.'), V(false, 'La peinture se verse dans l\'évier avec beaucoup d\'eau.'), V(true, 'Les piles usées se rapportent dans un magasin ou à la déchetterie.'), V(false, 'Une lingette fond dans l\'eau comme du papier toilette.'));
add('G3-227',
  Q('Lundi : 6 kg de restes. Jeudi : 4 kg. Que peut-on dire ?', 'on a moins gaspillé jeudi | on a plus gaspillé jeudi | on a gaspillé pareil'),
  Q('Les restes pèsent 3 kg lundi et 5 kg mardi. Combien en tout ?', '8 kg | 2 kg | 35 kg'),
  Q('Quelle action réduit les restes à la cantine ?', 'choisir une petite part | remplir toutes les assiettes | servir plus de pain'),
  Q('Avec quoi mesure-t-on la masse des restes ?', 'une balance | une règle | un thermomètre'),
  V(true, 'Quand on jette du pain, on gaspille aussi l\'eau qui a servi à le faire.'), V(false, 'Pour comparer deux jours, on pèse une fois avec le seau et une fois sans le seau.'), V(true, 'Une petite part laissée par chaque élève fait beaucoup de restes à la fin.'), V(false, 'Les épluchures de carotte et une part entière jetée, c\'est le même gaspillage.'));

/* 2 classer le vivant (semaines 4 à 7) */
add('G3-119',
  Q('Dans une fiche d\'identité, où écrit-on « des glands et des vers » ?', 'nourriture | milieu de vie | taille'),
  Q('Dans une fiche d\'identité, où écrit-on « la forêt » ?', 'milieu de vie | nourriture | corps'),
  Q('Que cherche-t-on pour savoir comment un animal se déplace ?', 'ses pattes ou ses ailes | la forme de ses yeux | la couleur de son dos'),
  P('Quel animal a pour milieu de vie la mare ?', '~gerris=(le gerris) | ~taupe=(la taupe) | ~criquet=(le criquet)'),
  V(true, 'Une plante peut avoir une fiche d\'identité, elle aussi.'), V(false, 'Dans une fiche, on écrit si l\'animal est gentil ou méchant.'), V(true, 'La taille s\'écrit avec un nombre et une unité.'), V(false, 'Le lapin et le renard mangent la même chose.'));
add('G3-120',
  P('Qui a six pattes ?', '~scarabee6=le scarabée | ~araignee8=l\'araignée | ~iule=l\'iule'),
  Q('Le hérisson et le chat ont des poils et allaitent leurs petits. Ce sont des :', 'mammifères | insectes | oiseaux'),
  Q('Qu\'ont en commun la truite et l\'hirondelle ?', 'un squelette | des plumes | des nageoires'),
  P('Qui n\'a pas de pattes ?', '~verdeterre=le ver de terre | ~fourmi6=la fourmi | ~lithobie=la lithobie'),
  V(true, 'Pour classer, on cherche ce que l\'animal a.'), V(false, 'Une araignée est un insecte.', '~araignee8'), V(true, 'Tous les oiseaux ont des plumes.'), V(false, 'Pour ranger un animal dans un groupe, on regarde où il habite.'));
add('G3-213',
  Q('Une clé demande : « La feuille est-elle dentée ? » Le bord est tout lisse. Que réponds-tu ?', 'non | oui | on ne peut pas savoir'),
  Q('À la fin d\'une clé, que trouve-t-on ?', 'le nom de la plante | une nouvelle question | l\'âge de la plante'),
  Q('Tu ne sais pas répondre à une question de la clé. Que fais-tu ?', 'je regarde mieux la feuille | je saute à la fin | je choisis au hasard'),
  Q('Tu as répondu à la première question de la clé. Que fais-tu ensuite ?', 'je vais à la question indiquée | je lis la dernière question | je choisis un nom de plante'),
  V(true, 'On répond aux questions de la clé dans l\'ordre.'), V(false, 'On commence une clé par la dernière question.'), V(true, 'Si l\'on se trompe à une question, on arrive à un autre nom.'), V(false, 'Toutes les feuilles d\'arbre ont le bord lisse.'));
add('G3-121',
  P('Qui creuse des galeries dans le sol ?', '~verdeterre=le ver de terre | ~gerris=le gerris | ~criquet=le criquet'),
  Q('Combien de pattes a un insecte ?', 'six | huit | dix'),
  P('Quel bocal montre un sol où les vers ont travaillé ?', '~bocal2=(les couches sont mélangées) | ~bocal1=(les couches sont bien rangées)'),
  Q('À quoi servent les galeries des vers de terre ?', 'à laisser passer l\'air et l\'eau | à garder la chaleur du soleil | à cacher des graines'),
  V(true, 'Le sol abrite des animaux et des champignons.'), V(false, 'Le sol ne contient ni eau ni petites bêtes.'), V(true, 'Après l\'observation, on remet les petites bêtes à leur place.'), V(false, 'Un sol sans petites bêtes nourrit mieux les plantes.'));
add('G2-023',
  P('Quelle feuille est au début de sa décomposition ?', '~lf1=(la feuille entière) | ~lf3=(la feuille en dentelle) | ~lf4=(les miettes de feuille)'),
  Q('Qui transforme les feuilles mortes ?', 'les petites bêtes et les champignons | les écureuils et les oiseaux | le soleil et le vent'),
  Q('Que devient la feuille à la fin ?', 'de l\'humus | du sable | une nouvelle feuille', '~lf4'),
  Q('À quoi sert l\'humus ?', 'à nourrir les plantes | à arrêter la pluie | à faire du feu', '~lf5'),
  V(true, 'Une feuille met plusieurs mois à se décomposer.'), V(false, 'Une feuille morte reste entière pendant cent ans.'), V(true, 'Sans décomposeurs, les feuilles s\'entasseraient.'), V(false, 'Un sac en plastique se décompose aussi vite qu\'une feuille.'));

/* 3 solides, liquides, eau (semaines 8 à 11) */
add('G2-690',
  P('Lequel est un liquide ?', '~eauverre=l\'eau | ~morsucre=le morceau de sucre | ~glaconseul=le glaçon'),
  Q('Que fait un liquide que l\'on verse dans un bol ?', 'il prend la forme du bol | il garde sa forme | il fait un tas', '~vbol'),
  Q('Pourquoi le sable est-il un solide ?', 'chaque grain garde sa forme | il se verse comme l\'eau | il prend la forme du seau', '~loupesable'),
  Q('Lequel peut-on tenir entre deux doigts sans récipient ?', 'un caillou | du lait | de l\'huile'),
  V(true, 'La farine est faite de tout petits grains solides.', '~tasfarine'), V(false, 'Ce qui se verse est forcément un liquide.'), V(true, 'Le miel est un liquide qui coule lentement.'), V(false, 'Un liquide garde sa forme quand on change de verre.'));
add('G3-118',
  P('Quel dessin est juste ?', '~niv25ok=(la surface est horizontale) | ~niv25ko=(la surface penche)'),
  P('La bouteille est couchée. Quel dessin est juste ?', '~niv90ok=(la surface est horizontale) | ~niv90ko=(la surface penche)'),
  Q('L\'eau ne bouge plus. Comment est sa surface ?', 'plate et horizontale | penchée comme la bouteille | bombée au milieu'),
  P('Quel dessin est juste ?', '~nivm40ok=(la surface est horizontale) | ~nivm40ko=(la surface penche)'),
  V(true, 'Quand on penche la bouteille, la surface de l\'eau reste horizontale.'), V(false, 'Dans une bouteille penchée, l\'eau penche avec elle.'), V(true, 'Un maçon peut vérifier qu\'un mur est droit avec un niveau.'), V(false, 'La surface de l\'eau n\'est horizontale que dans un grand récipient.'));
add('G3-719',
  Q('Comment s\'appelle le passage de l\'eau liquide à la glace ?', 'la solidification | la fusion | l\'évaporation', '~bacgivre'),
  Q('Le glaçon devient de l\'eau. C\'est :', 'la fusion | la solidification | la condensation', '~glaconfond'),
  Q('Des gouttes se forment sur une vitre froide. C\'est :', 'la condensation | la fusion | la solidification', '~vitrebuee'),
  Q('À quelle température l\'eau gèle-t-elle ?', 'à 0 °C | à 10 °C | à 100 °C'),
  Q('L\'eau de la flaque part dans l\'air. C\'est :', 'l\'évaporation | la condensation | la solidification'),
  V(true, 'La vapeur d\'eau est un gaz que l\'on ne voit pas.'), V(false, 'Quand l\'eau gèle, elle devient une autre matière.'), V(true, 'L\'eau devient solide quand elle gèle.'), V(false, 'Le petit nuage blanc au-dessus de la casserole est de la vapeur, un gaz.', '~casserole3'));
add('G2-744',
  P('Quel dessin a été fait en dernier ?', '~flq4=(la flaque la plus petite) | ~flq2=(la flaque un peu réduite) | ~flq1=(la grande flaque)'),
  Q('Il fait soleil, la flaque disparaît. Où est l\'eau ?', 'dans l\'air | dans le Soleil | nulle part'),
  Q('Pourquoi trace-t-on le bord de la flaque à la craie ?', 'pour voir si elle rétrécit | pour la garder toute la journée | pour empêcher l\'eau de couler', '~flq2'),
  Q('Où le linge sèche-t-il le plus vite ?', 'au soleil et au vent | dans un placard fermé | dans une cave humide', '~linge3'),
  V(true, 'Le linge peut sécher dans une pièce, sans soleil.'), V(false, 'L\'eau d\'une flaque bout avant de s\'évaporer.'), V(true, 'La même flaque sèche plus lentement à l\'ombre.'), V(false, 'Quand la flaque a séché, son eau n\'existe plus.'));
add('G3-385',
  Q('Comment l\'eau de la mer monte-t-elle dans l\'air ?', 'par évaporation | par la pluie | par les rivières'),
  Q('De quoi est fait un nuage ?', 'de fines gouttes d\'eau | de fumée blanche | de vapeur que l\'on voit'),
  Q('Après la pluie, où va l\'eau qui entre dans le sol ?', 'vers une nappe souterraine | aussitôt dans un nuage | nulle part, elle disparaît'),
  Q('Que se passe-t-il en haut, quand la vapeur refroidit ?', 'elle devient des gouttes | elle devient de la fumée | elle disparaît'),
  V(true, 'L\'eau de la rivière finit par rejoindre la mer.'), V(false, 'La pluie est de l\'eau toute neuve.'), V(true, 'La neige fait partie du cycle de l\'eau.'), V(false, 'Le cycle de l\'eau s\'arrête en hiver.'));
add('G2-745',
  Q('Que garde un filtre à café ?', 'les petits grains de terre | l\'eau | le sel dissous dans l\'eau'),
  Q('On laisse reposer un verre d\'eau boueuse. Où va la terre ?', 'au fond | en haut | dans l\'air'),
  Q('Que laisse passer la passoire ?', 'la terre fine | les feuilles | les cailloux'),
  Q('L\'eau contient des feuilles et de la terre. Que fait-on en premier ?', 'passer l\'eau à la passoire | passer l\'eau au filtre à café | boire l\'eau'),
  V(true, 'L\'eau filtrée peut encore contenir des microbes.'), V(false, 'On boit l\'eau filtrée en classe si elle est bien claire.'), V(true, 'Le filtre à café a des trous tout petits.'), V(false, 'On passe d\'abord l\'eau au filtre à café, puis à la passoire.'));

/* 4 mesurer et expérimenter (semaines 12 à 14) */
add('G3-124',
  Q('Je verse 20 cL du verre dans le vase étroit. Combien y a-t-il d\'eau dans le vase ?', '20 cL | plus de 20 cL | moins de 20 cL', '~vhaut'),
  Q('Pour savoir quel vase contient le plus d\'eau, que faut-il faire ?', 'les verser dans le même verre gradué | choisir le vase le plus haut | choisir le vase le plus large'),
  Q('1 litre, c\'est la même chose que :', '100 cL | 10 cL | 1 000 cL'),
  Q('La même eau monte plus haut dans ce vase. Pourquoi ?', 'le vase est plus étroit | il y a plus d\'eau | le vase est plus lourd', '~vhaut'),
  V(true, 'Le volume ne change pas quand on verse l\'eau sans en perdre.'), V(false, 'Dans un verre étroit, l\'eau monte plus haut, donc il y en a plus.'), V(true, '50 cL est la moitié d\'un litre.'), V(false, 'Verser l\'eau dans un récipient large enlève de l\'eau.'));
add('G3-721',
  Q('Une douche utilise 60 L, un bain 150 L. Combien de litres de moins pour la douche ?', '90 L | 210 L | 110 L'),
  Q('Quel geste économise l\'eau ?', 'fermer le robinet en se savonnant | laisser couler l\'eau pour qu\'elle soit froide | laver un seul verre en machine'),
  P('Qu\'utilise-t-on pour arroser avec de l\'eau de pluie ?', '~arrosage3=(l\'arrosage automatique) | ~carafe=(la carafe)'),
  Q('Un robinet goutte. Que faut-il faire ?', 'le réparer | l\'ouvrir un peu plus | attendre qu\'il s\'arrête'),
  V(true, 'L\'eau du robinet a été contrôlée avant d\'arriver.'), V(false, 'L\'eau de la rivière arrive au robinet sans être nettoyée.'), V(true, 'L\'eau de pluie convient pour arroser les plantes.'), V(false, 'La plus grande partie de l\'eau de la Terre est douce.'));
T['G3-721'][2] = Q('Avec quelle eau arrose-t-on le jardin pour économiser l\'eau potable ?', 'l\'eau de pluie récupérée | l\'eau du robinet | l\'eau en bouteille');
add('G3-125',
  P('Que fait-on pour lancer le sablier ?', '~sab3=(on le retourne) | ~sab2=(on fixe le bouchon) | ~sab1=(on verse le sable)'),
  Q('Notre sablier dure 40 secondes. On veut 1 minute. Que fait-on ?', 'on ajoute du sable | on enlève du sable | on le secoue'),
  Q('Avec quoi vérifie-t-on la durée du sablier ?', 'un chronomètre | une balance | un thermomètre', '~sab5'),
  Q('Le trou est plus grand. Que fait le sable ?', 'il coule plus vite | il coule moins vite | il ne coule plus'),
  V(true, 'On mesure plusieurs fois pour être plus sûr.'), V(false, 'Un sablier donne l\'heure.'), V(true, 'On bouche bien le sablier avant de le retourner.'), V(false, 'Avec moins de sable, le sablier dure plus longtemps.'));
add('G3-400',
  Q('« Le glaçon au soleil fondra le premier. » Où écris-tu cette phrase avant l\'essai ?', 'hypothèse | résultat | matériel'),
  Q('« Le glaçon A a fondu en 12 minutes. » Où écris-tu cette phrase ?', 'résultat | hypothèse | question'),
  Q('« Deux glaçons, deux assiettes, un chronomètre. » Où écris-tu cette liste ?', 'matériel | conclusion | hypothèse'),
  Q('Quelle phrase répond à la question du début ?', 'la conclusion | le matériel | le titre'),
  V(true, 'Une hypothèse fausse n\'est pas une faute.'), V(false, 'La conclusion est une liste du matériel.'), V(true, 'On garde le résultat, même s\'il n\'est pas celui que l\'on attendait.'), V(false, 'On écrit l\'hypothèse à la fin de l\'expérience.'));

/* 5 bouger (semaines 15 à 18) */
add('G3-122',
  Q('Avec quoi la taupe creuse-t-elle ?', 'ses pattes avant larges | ses longues dents | sa queue pointue', '~taupe'),
  P('Qui nage avec des nageoires ?', '~truite=la truite | ~criquet=le criquet | ~taupe=la taupe'),
  Q('Le criquet a de longues pattes arrière. À quoi servent-elles ?', 'à sauter | à nager | à creuser', '~criquet'),
  Q('Que possède une chauve-souris pour voler ?', 'des ailes | des nageoires | des pattes palmées'),
  V(true, 'Un manchot se sert de ses ailes pour nager.'), V(false, 'Le canard vole avec ses pattes palmées.'), V(true, 'Un même animal peut marcher, nager et voler.'), V(false, 'Le serpent avance grâce à de petites pattes cachées.'));
add('G2-036',
  Q('Qu\'ont en commun le requin et le dauphin ?', 'une forme allongée | un corps couvert de poils | des plumes serrées'),
  Q('Le train rapide a un nez pointu, comme le bec d\'un oiseau. Pourquoi ?', 'pour mieux passer dans l\'air | pour être plus lourd | pour voir plus loin'),
  Q('Quel insecte a, comme la taupe, des pattes avant larges pour creuser ?', 'la courtilière | la coccinelle | le papillon'),
  P('Quelle forme avance le mieux dans l\'eau ?', '~truite=(la truite) | ~scarabee6=(le scarabée)'),
  V(true, 'Deux animaux différents peuvent avoir une forme semblable.'), V(false, 'Le dauphin et le requin sont de la même famille.'), V(true, 'Des ingénieurs observent les animaux pour inventer.'), V(false, 'Une forme plate et large fend l\'eau plus facilement qu\'une forme allongée.'));
T['G2-036'][3] = Q('Quelle forme avance le mieux dans l\'eau ?', 'allongée et pointue | large et plate | carrée');
add('G3-215',
  Q('Comment s\'appelle l\'endroit où deux os se rencontrent ?', 'une articulation | un muscle | un tendon'),
  Q('Je plie le bras. Que fait le biceps ?', 'il se raccourcit | il s\'allonge | il ne change pas'),
  Q('Qu\'est-ce qui relie le muscle à l\'os ?', 'le tendon | la peau | le sang'),
  Q('Quelle est l\'articulation du milieu de la jambe ?', 'le genou | la cheville | la hanche'),
  V(true, 'Le crâne protège le cerveau.'), V(false, 'Un muscle peut pousser un os.'), V(true, 'Il faut au moins deux muscles pour plier et tendre le bras.'), V(false, 'Les os des enfants ne grandissent plus.'));
T['G3-215'][5] = V(false, 'Un os peut se plier au milieu, comme du caoutchouc.');
add('G3-123',
  Q('Dans la maquette, que représente la ficelle ?', 'un muscle | un os | la peau', '~cb3'),
  Q('Dans la maquette, que représentent les bandes de carton ?', 'les os | les muscles | les articulations', '~cb1'),
  Q('Dans la maquette, que représente l\'attache parisienne ?', 'le coude | la main | le biceps', '~cb2'),
  Q('Je tire sur la ficelle rouge. Que fait l\'avant-bras ?', 'il monte | il descend | il tourne sur lui-même', '~cb4'),
  V(true, 'Une maquette ne montre qu\'une partie de la réalité.'), V(false, 'Dans la maquette, la ficelle pousse le carton.'), V(true, 'Il faut deux ficelles pour plier et pour tendre.'), V(false, 'Une maquette est toujours de la taille du vrai objet.'));
add('G3-216',
  Q('Où peut-on sentir son pouls ?', 'au poignet | au genou | au coude', '~poulspoignet'),
  Q('Que fait le cœur pendant une course ?', 'il bat plus vite | il bat moins vite | il s\'arrête un instant'),
  Q('Je compte 45 battements en 30 secondes. Combien en une minute ?', '90 | 45 | 75'),
  Q('Après l\'effort, je me repose. Que fait le pouls ?', 'il ralentit | il accélère | il disparaît'),
  V(true, 'Le cœur est un muscle.'), V(false, 'Le cœur ne bat que lorsque l\'on bouge.'), V(true, 'Deux élèves peuvent avoir un pouls différent au repos.'), V(false, 'Un pouls plus lent montre que l\'on est malade.'));
T['G3-216'][2] = Q('Je compte 45 battements en une demi-minute. Combien en une minute ?', '90 battements | 45 battements | 75 battements');
add('G3-023',
  Q('Que fait la poitrine quand on inspire ?', 'elle se gonfle | elle se creuse | elle ne bouge pas'),
  Q('Où va l\'air que l\'on inspire ?', 'dans les poumons | dans le cœur | dans l\'estomac'),
  Q('Comment appelle-t-on l\'air qui sort ?', 'l\'expiration | l\'inspiration | la digestion'),
  Q('Après une course, combien de fois respire-t-on par minute ?', 'plus qu\'au repos | moins qu\'au repos | autant qu\'au repos'),
  V(true, 'On respire aussi en dormant.'), V(false, 'On peut garder l\'air dans ses poumons toute une nuit.'), V(true, 'L\'air passe par le nez ou par la bouche.'), V(false, 'Quand on expire, l\'air entre dans le corps.'));
T['G3-023'][2] = Q('L\'air sort des poumons. Que fait-on ?', 'on expire | on inspire | on avale'); T['G3-023'][5] = V(false, 'Quand on inspire, l\'air sort des poumons.');

/* 6 corps, cerveau, bien-être (semaines 19 et 20) */
add('G3-873',
  Q('Que font les neurones quand on apprend ?', 'ils se relient mieux | ils disparaissent | ils changent de place'),
  Q('J\'ai six mots à apprendre pour vendredi. Que choisir ?', 'un peu chaque jour | tout jeudi soir | une seule lecture'),
  Q('Que fait une erreur que l\'on corrige ?', 'elle aide à apprendre | elle abîme le cerveau | elle ne sert à rien'),
  Q('Quand le cerveau range-t-il ce que l\'on a appris ?', 'pendant le sommeil | pendant le repas | pendant la course'),
  V(true, 'Le cerveau peut apprendre toute la vie.'), V(false, 'On naît bon en calcul, ou on ne le sera pas.'), V(true, 'Refaire un exercice rend le chemin plus facile.'), V(false, 'Le cerveau apprend mieux deux choses à la fois.'));
add('G2-917',
  Q('Tu veux savoir si tu connais ta poésie. Que fais-tu ?', 'je cache le texte et je la récite | je la relis encore une fois | je regarde le dessin'),
  Q('Dans quel ordre travailler ?', 'lire la consigne, faire, relire | faire, relire, lire la consigne | relire, faire, lire la consigne'),
  Q('Tu es bloqué sur un problème. Que fais-tu d\'abord ?', 'je relis et je fais un dessin | j\'écris un nombre au hasard | je range mon cahier'),
  Q('Quel endroit aide à se concentrer ?', 'une table rangée | une table près de la télévision | un lit avec des jouets'),
  V(true, 'Dire avec ses mots aide à retenir.'), V(false, 'Relire dix fois sans se tester est le meilleur moyen de retenir.'), V(true, 'Une petite pause peut aider l\'attention.'), V(false, 'La même méthode convient à toutes les leçons.'));
add('G3-604',
  Q('De combien d\'heures de sommeil un enfant de ton âge a-t-il besoin par nuit ?', '9 à 11 heures | 5 à 6 heures | 14 à 16 heures'),
  Q('Que fait-on une heure avant de dormir ?', 'on range les écrans | on commence un jeu vidéo | on court'),
  Q('Adam se couche à 20 h 30 et se lève à 7 h. Combien de temps dort-il à peu près ?', '10 h 30 min | 8 h 30 min | 13 h 30 min'),
  Q('Combien de temps devrait-on bouger par jour ?', 'au moins 1 heure | au moins 5 minutes | au moins 10 minutes'),
  V(true, 'Aller à l\'école à pied compte comme activité physique.'), V(false, 'La lumière des écrans aide à s\'endormir.'), V(true, 'Le corps grandit pendant le sommeil.'), V(false, 'Le week-end, on fait une réserve de sommeil pour la semaine.'));
add('G3-419',
  Q('Dans la liste des ingrédients, que montre le premier ?', 'celui qui est en plus grande quantité | celui qui est le meilleur | celui qui coûte le plus'),
  Q('Ingrédients : sucre, farine, beurre, œufs. Lequel est en plus grande quantité ?', 'le sucre | la farine | les œufs'),
  Q('100 g de céréales A : 12 g de sucre. 100 g de céréales B : 30 g. Lesquelles sont les moins sucrées ?', 'les céréales A | les céréales B | les deux pareil'),
  Q('Que montre la date sur un yaourt ?', 'jusqu\'à quand le manger | quand on l\'a acheté | le jour où il a été fait'),
  V(true, 'Les personnes allergiques lisent la liste des ingrédients.'), V(false, 'Un dessin de fraise prouve qu\'il y a beaucoup de fraises.'), V(true, 'Pour comparer deux produits, on regarde la même quantité, 100 g.'), V(false, 'L\'étiquette ne dit rien sur le sucre.'));

/* 7 objets : démonter et programmer (semaines 21 à 24) */
add('G3-204',
  P('Quelle pièce fait remonter la pointe du stylo ?', '~styloressort=(le ressort) | ~stylorecharge=(la recharge) | ~stylocorps=(le corps)'),
  P('Quelle pièce contient l\'encre ?', '~stylorecharge=(la recharge) | ~stylobouton=(le bouton) | ~styloressort=(le ressort)'),
  Q('Dans la pince à linge, à quoi sert le ressort ?', 'à tenir la pince fermée | à ouvrir la pince | à alléger la pince', '~pince1'),
  Q('Avant de démonter un objet, que fait-on ?', 'on dessine la place des pièces | on enlève toutes les pièces d\'un coup | on force sur chaque pièce'),
  V(true, 'Chaque pièce a un rôle.'), V(false, 'Le stylo écrit encore sans la recharge.'), V(true, 'Quand on appuie sur la pince à linge, elle s\'ouvre.', '~pince1'), V(false, 'On peut démonter un appareil branché.'));
add('G3-428',
  Q('Dans la lampe torche, qu\'est-ce qui donne l\'énergie ?', 'les piles | l\'ampoule | le bouton'),
  Q('La lampe torche ne s\'allume pas. Que vérifie-t-on d\'abord ?', 'les piles | le verre | le plastique'),
  Q('Dans la sonnette de vélo, qu\'est-ce qui fait le bruit ?', 'un petit marteau qui frappe | une pile qui se vide | un petit haut-parleur'),
  Q('À quoi sert l\'interrupteur ?', 'à ouvrir ou fermer le circuit | à produire l\'électricité | à éclairer'),
  V(true, 'La sonnette de vélo fonctionne sans électricité.'), V(false, 'Une pile peut se mettre dans n\'importe quel sens.'), V(true, 'Dans un circuit fermé, l\'ampoule s\'allume.'), V(false, 'On ouvre une pile pour voir l\'intérieur.'));
add('G3-203',
  P('Lequel est un levier ?', '~decapsuleur=le décapsuleur | ~essoreuse=l\'essoreuse à salade | ~montre3=la montre'),
  Q('Deux roues dentées se touchent. La première tourne vers la droite. Et la seconde ?', 'vers la gauche | vers la droite | elle ne tourne pas', 'gr:d'),
  Q('Où appuies-tu sur le levier pour forcer le moins ?', 'loin du pivot | tout près du pivot | sur le pivot', '~cassenoix'),
  P('Où trouve-t-on des roues dentées ?', '~batteurmain=le batteur à main | ~brouette3=la brouette | ~balancoire3=la balançoire'),
  V(true, 'La brouette est un levier.', '~brouette3'), V(false, 'Deux roues dentées qui se touchent tournent dans le même sens.'), V(true, 'Une petite roue dentée tourne plus vite que la grande qui l\'entraîne.'), V(false, 'Un levier fait disparaître la charge.'));
add('G2-851',
  P('Quel objet répond au besoin : s\'éclairer en marchant, les mains libres ?', '~lampefront=la lampe frontale | ~lampebureau=la lampe de bureau | ~bougie3=la bougie'),
  Q('Le minuteur, la montre et le sablier répondent au même besoin. Lequel ?', 'mesurer une durée | mesurer une longueur | s\'éclairer la nuit', '~minuteur3'),
  Q('Quel est le besoin auquel répond un nichoir ?', 'abriter des oiseaux | nourrir des oiseaux | ranger des outils', '~nichoir3'),
  P('Pour un tout-petit qui a peur du noir, quel objet choisir ?', '~veilleuse3=la veilleuse | ~bougie3=la bougie | ~lampefront=la lampe frontale'),
  V(true, 'Un même besoin peut avoir plusieurs solutions.'), V(false, 'L\'objet le plus cher répond toujours mieux au besoin.'), V(true, 'On choisit un matériau selon l\'usage de l\'objet.'), V(false, 'Avant l\'ampoule, on n\'avait pas besoin de s\'éclairer.'));
add('G3-421',
  P('Quel pont porte le plus de pièces ?', '~pontacc9=(le pont en accordéon) | ~pontplat3=(le pont plat)'),
  Q('On teste trois ponts. Que garde-t-on pareil ?', 'la feuille et l\'écart | la forme du pont | rien du tout'),
  Q('Le pont A porte 3 pièces, le pont B en porte 11. Lequel est le plus résistant ?', 'le pont B | le pont A | les deux pareil'),
  Q('Comment rendre une feuille plus résistante ?', 'la plier | la couper en deux | la mouiller'),
  V(true, 'La forme change la résistance.'), V(false, 'Un essai raté oblige à abandonner.'), V(true, 'Une charge posée au milieu fait plus plier le pont.'), V(false, 'Pour comparer, on change la feuille et la forme en même temps.'));
add('G3-210',
  Q('Le robot regarde vers le haut. Il pivote à droite. Vers où regarde-t-il ?', 'vers la droite | vers la gauche | vers le bas'),
  Q('Avancer de 3 cases, pivoter à droite, avancer de 2 cases. Combien de cases le robot a-t-il parcourues ?', '5 cases | 3 cases | 6 cases'),
  Q('« Répéter 4 fois : avancer de 1. » Combien de cases ?', '4 cases | 1 case | 5 cases'),
  Q('Que fait le robot quand il pivote ?', 'il tourne sur sa case | il change de case | il recule'),
  V(true, 'L\'ordre des instructions compte.'), V(false, 'Le robot corrige tout seul une erreur du programme.'), V(true, 'Deux programmes différents peuvent mener au même endroit.'), V(false, 'Un robot décide où il a envie d\'aller.'));
add('G3-222',
  P('Lequel s\'ouvre grâce à un capteur ?', '~porteauto=la porte du magasin | ~pince1=la pince à linge | ~decapsuleur=le décapsuleur'),
  Q('À quoi sert le capteur ?', 'à détecter | à éclairer | à fermer'),
  Q('« Si quelqu\'un passe, alors la lampe s\'allume. » Personne ne passe. Et la lampe ?', 'elle reste éteinte | elle s\'allume | elle clignote', '~lampecapteur'),
  Q('« Si la terre est sèche, alors arroser. » Il a plu toute la nuit. Que fait la machine ?', 'elle n\'arrose pas | elle arrose | elle arrose deux fois', '~arrosage3'),
  V(true, 'Un feu tricolore suit un programme.'), V(false, 'La porte automatique réfléchit comme une personne.'), V(true, 'Des personnes ont écrit le programme de la machine.'), V(false, 'Les ciseaux ont besoin d\'un programme.', '~ciseaux3'));

/* 8 numérique (semaines 25 et 26) */
add('G3-221',
  P('Avec quoi tape-t-on un texte ?', '~oclavier=(le clavier) | ~oecran=(l\'écran) | ~ohp=(le haut-parleur)'),
  P('Avec quoi enregistre-t-on sa voix ?', '~omicro=(le micro) | ~ocasque=(le casque) | ~osouris=(la souris)'),
  Q('L\'imprimante sert à :', 'mettre un texte sur du papier | écouter un son enregistré | déplacer la flèche sur l\'écran', '~oimprim'),
  Q('Lequel montre des informations ?', 'l\'écran | la souris | le clavier'),
  V(true, 'L\'unité centrale contient ce qui fait marcher l\'ordinateur.', '~ounite'), V(false, 'Le casque sert à entrer du texte.'), V(true, 'L\'ordinateur garde les documents que l\'on enregistre.'), V(false, 'Quand on éteint l\'écran, les documents enregistrés sont effacés.'));
add('G3-129',
  Q('Quelle touche fait une lettre majuscule ?', 'la touche Maj | la touche Entrée | la touche Espace'),
  Q('J\'ai écrit « chatt ». Que faire ?', 'effacer un t | éteindre l\'ordinateur | recommencer la page'),
  Q('Pour retrouver mon texte demain, que dois-je faire ?', 'l\'enregistrer | le relire | fermer la fenêtre'),
  Q('Quelle touche fait passer à la ligne ?', 'Entrée | Espace | Maj'),
  V(true, '« La mare en avril » est un bon nom pour retrouver son texte.'), V(false, 'Le correcteur trouve toutes les fautes.'), V(true, 'On peut enregistrer plusieurs fois le même document.'), V(false, '« Document 1 » est un bon nom pour retrouver son texte.'));
add('G3-130',
  Q('Tu cherches combien de temps vit une tortue. Quels mots-clés choisis-tu ?', 'durée vie tortue | bonjour je voudrais savoir | animaux'),
  Q('Tu trouves la réponse sur un site. Que fais-tu ensuite ?', 'je vérifie sur un autre site | j\'arrête tout de suite | je ferme les yeux'),
  Q('Où regardes-tu pour savoir qui a écrit la page ?', 'le nom de l\'auteur ou du site | la première image de la page | le nombre de visiteurs'),
  Q('Quels mots-clés trouvent une recette de crêpes ?', 'recette crêpes | cuisine | manger bon'),
  V(true, 'Un titre et un résumé aident à choisir une page.'), V(false, 'Le premier résultat de la liste est toujours le meilleur.'), V(true, 'Un site peut se tromper.'), V(false, 'Plus on écrit de mots, mieux on trouve.'));
T['G3-130'][1] = Q('Tu trouves la réponse sur un site. Que fais-tu ensuite ?', 'je vérifie sur un autre site | je la recopie sans la lire | je crois tout ce qui est écrit');
add('G3-711',
  Q('Un jeu en ligne te demande ton adresse. Que fais-tu ?', 'je n\'écris rien, j\'en parle à un adulte | je l\'écris pour pouvoir jouer | je donne celle de mon ami'),
  Q('Laquelle est une information personnelle ?', 'le nom de mon école | le titre d\'un livre | la date de Noël'),
  Q('Quel pseudonyme est le plus prudent ?', 'EtoileBleue | LinaMartin2018 | Lina_ecole_Pasteur'),
  Q('Quel numéro aide en cas de problème en ligne ?', 'le 3018 | le 18 | le 15'),
  V(true, 'En ligne, une personne peut mentir sur son âge.'), V(false, 'Une photo envoyée peut toujours être effacée partout.'), V(true, 'On demande à la personne avant de publier sa photo.'), V(false, 'On peut donner son mot de passe à son meilleur ami.'));

/* 9 naître et grandir (semaines 27 à 31) */
add('G3-392',
  Q('Quelle partie de la fleur porte le pollen ?', 'l\'étamine | le pétale | le sépale'),
  Q('Que contient le pistil ?', 'les ovules | le pollen | le nectar des abeilles'),
  Q('Quelles petites feuilles vertes protègent le bouton ?', 'les sépales | les étamines | les pétales'),
  Q('Que fait souvent la couleur des pétales ?', 'elle attire les insectes | elle fait pousser les racines | elle garde l\'eau'),
  V(true, 'Une fleur peut avoir plusieurs étamines.'), V(false, 'Le pistil est autour de la fleur, tout en bas.'), V(true, 'On dissèque une fleur du dehors vers le dedans.'), V(false, 'Toutes les fleurs ont le même nombre de pétales.'));
T['G3-392'][5] = V(false, 'Les pétales fabriquent le pollen.');
add('G3-126',
  P('Quelle étape vient juste après la fleur ?', '~pois6=(les pétales tombent) | ~pois3=(la tige avec des feuilles) | ~pois1=(la graine)', '~pois5'),
  P('Quel dessin montre la germination ?', '~pois2=(la graine germe) | ~pois7=(la gousse mûre) | ~pois5=(la fleur)'),
  Q('Que transporte l\'abeille de fleur en fleur ?', 'le pollen | les graines | les racines', '~pois5'),
  Q('Dans quoi se trouvent les graines du pois ?', 'dans la gousse | dans la racine | dans la feuille', '~pois7'),
  V(true, 'La tomate est un fruit, elle contient des graines.'), V(false, 'Le fruit vient avant la fleur.'), V(true, 'Le cycle recommence avec une nouvelle graine.'), V(false, 'Une graine a besoin de lumière pour germer.'));
T['G3-126'][7] = V(false, 'Une graine de pois peut germer sans eau.');
add('G2-600',
  Q('La graine du pissenlit est légère, avec un petit parachute. Qui la transporte ?', 'le vent | un écureuil | l\'eau'),
  Q('La bardane a des crochets. Comment voyage-t-elle ?', 'accrochée aux poils | portée par le vent | dans l\'eau', '~bardane3'),
  P('Quel fruit l\'écureuil enterre-t-il ?', 'nz:1=la noisette | ~bardane3=la bardane | ~pois7=la gousse de pois'),
  Q('La noix de coco flotte. Qui la transporte ?', 'la mer | le vent | les fourmis'),
  V(true, 'Une graine peut voyager dans le ventre d\'un oiseau.'), V(false, 'Une graine peut marcher.'), V(true, 'Une graine qui tombe loin de la plante a plus de place.'), V(false, 'Toutes les graines voyagent de la même façon.'));
T['G2-600'][5] = V(false, 'Une graine lourde et ronde s\'envole avec le vent.');
add('G2-366',
  Q('Qu\'est-ce qui sort de l\'œuf du papillon ?', 'une chenille | une chrysalide | un petit papillon'),
  Q('Quelle étape vient juste avant le papillon adulte ?', 'la chrysalide | la chenille | l\'œuf'),
  Q('Que fait surtout la chenille ?', 'elle mange et grandit | elle vole | elle pond des œufs'),
  Q('Comment appelle-t-on un grand changement de forme ?', 'une métamorphose | une mue | une hibernation'),
  V(true, 'La chenille et le papillon sont le même animal.'), V(false, 'Le papillon grandit après être sorti de la chrysalide.'), V(true, 'Le papillon adulte pond des œufs.'), V(false, 'La chrysalide est morte.'));
add('G3-393',
  Q('Le têtard respire dans l\'eau. Avec quoi, au début ?', 'des branchies | des poumons | des ailes'),
  Q('Quelles pattes poussent en premier chez le têtard ?', 'les pattes arrière | les pattes avant | les quatre ensemble'),
  Q('Qu\'ont en commun le papillon et la grenouille ?', 'ils changent de forme | ils vivent dans la mare | ils ont quatre pattes'),
  Q('Où la grenouille pond-elle ses œufs ?', 'dans l\'eau | dans un nid | sous une feuille d\'arbre'),
  V(true, 'La queue du têtard finit par disparaître entièrement.'), V(false, 'Le têtard est le petit d\'un poisson.'), V(true, 'La grenouille adulte respire avec des poumons.'), V(false, 'Le chat se métamorphose, lui aussi.'));
add('G3-128',
  Q('Pourquoi le criquet mue-t-il ?', 'sa peau dure ne grandit pas | il a trop chaud | il veut changer de couleur', '~criquetmue'),
  Q('Quel animal mue pour grandir ?', 'le criquet | le chat | la poule'),
  Q('Le jeune criquet ressemble à l\'adulte. Que lui manque-t-il ?', 'de vraies ailes | des pattes | des yeux'),
  Q('Comment grandit un poulain ?', 'peu à peu, sans mue | en changeant de peau dure | dans une chrysalide'),
  V(true, 'Le serpent laisse sa vieille peau derrière lui.'), V(false, 'Le criquet passe par une chrysalide.'), V(true, 'Un criquet mue plusieurs fois.'), V(false, 'Tous les animaux muent pour grandir.'));
add('G3-127',
  Q('Lundi : 4 cm. Lundi suivant : 9 cm. De combien la plante a-t-elle grandi ?', 'de 5 cm | de 13 cm | de 9 cm'),
  Q('D\'où part-on pour mesurer la tige ?', 'de la terre | du bord du pot | du haut de la règle'),
  Q('Une plante mesure 3 cm la semaine 1, 8 cm la semaine 2, 10 cm la semaine 3. Quand a-t-elle le plus poussé ?', 'entre les semaines 1 et 2 | entre les semaines 2 et 3 | autant les deux fois'),
  Q('Sur le graphique, la ligne est plate. Que fait la plante ?', 'elle ne grandit pas | elle grandit vite | elle rétrécit'),
  V(true, 'On mesure la même plante chaque semaine.'), V(false, 'On peut mesurer une fois au printemps et une fois en été pour voir chaque semaine.'), V(true, 'On écrit la date à côté de la mesure.'), V(false, 'Deux graines semées le même jour donnent deux plantes de même taille.'));
T['G3-127'][5] = V(false, 'Pour suivre la croissance, on mesure une plante différente chaque jour.');

/* 10 milieux et chaînes alimentaires (semaines 32 à 36) */
add('G3-712',
  Q('Où vit l\'écureuil, le plus souvent ?', 'dans les arbres | sous la terre | dans la mare'),
  Q('Quel étage est entre les herbes et les grands arbres ?', 'les arbustes | le sol | la mousse'),
  Q('Qu\'est-ce qui pousse à l\'étage le plus bas ?', 'la mousse | le chêne | le noisetier'),
  Q('Sous de grands arbres serrés, il y a peu d\'herbe. Pourquoi ?', 'il manque de la lumière | il y a trop d\'air | il y a trop d\'oiseaux'),
  V(true, 'Un même animal peut passer d\'un étage à l\'autre.'), V(false, 'Personne ne vit dans le sol de la forêt.'), V(true, 'Un arbuste est plus petit qu\'un chêne adulte.'), V(false, 'Au pied des arbres, il y a plus de lumière qu\'en haut.'));
add('G3-224',
  P('Qui marche sur l\'eau de la mare ?', '~gerris=le gerris | ~larvedytique=la larve de dytique | ~truite=la truite'),
  P('Qui guette les poissons au bord de l\'eau ?', '~heroncendre=le héron | ~taupe=la taupe | ~criquet=le criquet'),
  Q('Où poussent les roseaux ?', 'au bord de l\'eau | au milieu du champ | sur les arbres'),
  Q('La mare a séché. Qui perd l\'endroit où pondre ?', 'la grenouille | l\'écureuil | le mouton'),
  V(true, 'Des plantes poussent entièrement sous l\'eau.'), V(false, 'Une mare est un petit bout de mer.'), V(true, 'On observe les têtards dans la mare, puis on les y laisse.'), V(false, 'On rapporte les têtards à la maison pour les garder.'));
T['G3-224'][5] = V(false, 'L\'eau de la mare est salée.');
add('G2-698',
  Q('Que veut dire la flèche dans « herbe → lapin » ?', 'l\'herbe est mangée par le lapin | l\'herbe mange le lapin | le lapin devient de l\'herbe'),
  Q('Par quoi commence une chaîne alimentaire ?', 'une plante | un renard | un insecte'),
  Q('« blé → souris → hibou ». Qui est mangé par le hibou ?', 'la souris | le blé | personne'),
  P('Lequel peut être le premier d\'une chaîne ?', '~herbe=l\'herbe | ~criquet=le criquet | ~araignee8=l\'araignée'),
  V(true, 'Le lapin est un herbivore.'), V(false, 'Le hibou est un herbivore.'), V(true, 'Une plante fabrique sa matière grâce à la lumière.'), V(false, 'Un carnivore ne dépend pas des plantes.'));
add('G3-713',
  Q('« chêne → mésange », « chêne → écureuil ». Combien d\'animaux mangent du chêne, ici ?', 'deux | un | aucun'),
  Q('Il n\'y a presque plus de souris. Que risque la chouette ?', 'elle trouve moins à manger | elle a trop à manger | elle mange des glands'),
  Q('Comment appelle-t-on plusieurs chaînes reliées ?', 'un réseau alimentaire | une clé de détermination | un étage de la forêt'),
  Q('Le renard mange des souris et des mûres. Il est :', 'omnivore | herbivore | carnivore'),
  V(true, 'Un animal peut avoir plusieurs nourritures.'), V(false, 'Chaque animal n\'est mangé que par un seul autre.'), V(true, 'Si une espèce disparaît, d\'autres sont touchées.'), V(false, 'Les champignons mangent les renards.'));
T['G3-713'][0] = Q('« gland → sanglier », « gland → écureuil ». Combien d\'animaux mangent le gland, ici ?', 'deux animaux | un animal | aucun animal');
T['G3-713'][7] = V(false, 'Dans la forêt, chaque chaîne est séparée des autres.');
add('G3-598',
  Q('À quoi ressemble cet animal ?', 'à une brindille | à une fleur | à un caillou', '~cachphasme'),
  P('Lequel est caché sur le sable ?', '~cachsole=(la sole) | ~cachpapillon=(le papillon) | ~cachgrenouille=(la grenouille)'),
  Q('À quoi sert la couleur de cette grenouille ?', 'à ne pas être vue | à faire peur | à avoir chaud', '~cachgrenouille'),
  Q('Le lièvre reste immobile dans le champ. Pourquoi ?', 'il est plus difficile à voir | il dort jusqu\'au soir | il mange sans bouger', '~cachlievre'),
  V(true, 'Un chasseur peut se camoufler, lui aussi.'), V(false, 'L\'animal choisit chaque matin sa couleur.'), V(true, 'Sur un autre fond, l\'animal camouflé se voit mieux.'), V(false, 'Un animal se camoufle pour se faire remarquer.'));
add('G3-225',
  Q('Comment s\'appelle la partie de la plage que la mer couvre et découvre ?', 'l\'estran | la dune | la falaise'),
  P('Qui s\'accroche au rocher avec son pied ?', '~patelle=la patelle | ~crevette3=la crevette | ocean life/crab=le crabe'),
  Q('La mer est basse. Que fait la moule ?', 'elle ferme sa coquille | elle nage au loin | elle creuse un trou', '~moule'),
  Q('Avant d\'aller sur l\'estran, que regarde-t-on ?', 'l\'heure des marées | la température de l\'eau | l\'heure du repas'),
  V(true, 'On remet la pierre que l\'on a soulevée.'), V(false, 'La mer monte une seule fois par semaine.'), V(true, 'L\'anémone est un animal.', '~anemone'), V(false, 'À marée basse, tous les animaux de l\'estran sont morts.'));
T['G3-225'][7] = V(false, 'On peut rester sur le sable quand la mer remonte derrière soi.');

/* ================================================================ histoire, géographie, EMC */
require('./_fr-world-3-checks-data-soc.js')({ T, V, P, Q, add });

/* ================================================================ les parties que l'enseignant observe */
const WRITE = {
  'G3-400': [{ id: 'sucre', prompt: 'Le sucre se dissout-il plus vite dans l\'eau tiède ou dans l\'eau froide ? Dans ton cahier, écris ton hypothèse, fais l\'expérience, puis écris le résultat et la conclusion.' }, { id: 'sel', prompt: 'Le sel fin se dissout-il plus vite que le gros sel ? Dans ton cahier, écris ton hypothèse, fais l\'expérience, puis écris le résultat et la conclusion.' }],
  'G3-123': [{ id: 'plier', prompt: 'Avec la maquette, plie le bras. Montre et explique ce que font les os, le coude et les deux muscles.' }, { id: 'tendre', prompt: 'Avec la maquette, tends le bras. Montre et explique ce que font les os, le coude et les deux muscles.' }],
  'G3-204': [{ id: 'stylo', prompt: 'Démonte le stylo. Nomme les pièces, dis à quoi sert chacune, puis remonte-le.' }, { id: 'torche', prompt: 'Démonte la lampe torche. Nomme les pièces, dis à quoi sert chacune, puis remonte-la.' }],
  'G3-129': [{ id: 'foret', prompt: 'Tape ce texte, corrige-le, puis enregistre-le sous un nom clair : « La forêt a plusieurs étages. Au sol, on trouve de la mousse et des vers de terre. »' }, { id: 'mare', prompt: 'Tape ce texte, corrige-le, puis enregistre-le sous un nom clair : « La mare abrite beaucoup d\'animaux. Au printemps, on y voit des têtards et des tritons. »' }],
  'G3-815': [{ id: 'velo', prompt: 'Jouez la scène à deux. L\'un voudrait essayer le vélo de l\'autre. Demande, écoute la réponse et montre que tu la respectes. Puis changez de rôle.' }, { id: 'photo', prompt: 'Jouez la scène à deux. L\'un voudrait prendre l\'autre en photo. Demande, écoute la réponse et montre que tu la respectes. Puis changez de rôle.' }],
  'G3-413': [{ id: 'mairie', prompt: 'Sur le plan que l\'on te donne, montre l\'école et la mairie. Explique le chemin à quelqu\'un qui ne connaît pas le quartier.' }, { id: 'parc', prompt: 'Sur le plan que l\'on te donne, montre l\'école et le parc. Explique le chemin à quelqu\'un qui ne connaît pas le quartier.' }],
  'G3-887': [{ id: 'brulure', prompt: 'Ton camarade s\'est brûlé la main sur une casserole. Montre ce que tu fais, dans l\'ordre, et ce que tu dis à l\'adulte.' }, { id: 'nez', prompt: 'Ton camarade saigne du nez. Montre ce que tu fais, dans l\'ordre, et ce que tu dis à l\'adulte.' }],
  'G3-789': [{ id: 'place', prompt: 'La commune a une place vide : un jardin ou un terrain de jeux ? Donne ton avis et ta raison, écoute les autres, puis cherche ce qui convient à beaucoup de gens.' }, { id: 'salle', prompt: 'L\'école a une salle libre : une bibliothèque ou une salle de musique ? Donne ton avis et ta raison, écoute les autres, puis cherche ce qui convient à beaucoup de gens.' }],
};
module.exports = { T, WRITE };

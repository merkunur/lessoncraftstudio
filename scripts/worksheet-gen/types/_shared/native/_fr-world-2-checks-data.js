/**
 * _fr-world-2-checks-data.js: the questions of the evaluations of the French CE1 world units (batch fr-units-world-2, 2026-12-22),
 * read by fr.world-2-checks.js. Written for these checks; none stands on a worksheet. The child reads alone, or the teacher reads
 * the question and the answers aloud.
 *   V(true|false, 'Phrase.', fig?)          vrai / faux
 *   P('Question ?', 'right | wrong | …', fig?) pictures, the right one first
 *   Q('Question ?', 'right | wrong | …', fig?) a few words, the right ones first
 * '@name=mot' prints the word under the picture, '=(mot)' keeps it for the key.
 */
'use strict';
const T = {};
const V = (yn, q, f) => ({ q, yn, f });
const P = (q, s, f, o) => ({ q, pics: s.split('|').map((x) => x.trim()), f, ...o });
const Q = (q, s, f, o) => { const [right, ...wrong] = s.split('|').map((x) => x.trim()); return { q, right, wrong, f, ...o }; };
const add = (id, ...items) => { T[id] = items; };

/* ================================================================ sciences */
/* 1 je grandis, mes dents (semaines 1 à 3) */
add('G2-063',
  Q('Au CP, Léa mesurait 117 cm. Au CE1, elle mesure 123 cm. De combien a-t-elle grandi ?', 'de 6 cm | de 16 cm | de 123 cm'),
  Q('Où place-t-on le début du pied sur la règle ?', 'au 0 | au 1 | au bord de la règle', '@piedregle'),
  Q('Awa mesure 1 m 25 cm. C\'est la même chose que :', '125 cm | 26 cm | 1 025 cm'),
  Q('Pour voir si mon pied grandit, que dois-je noter à côté de la mesure ?', 'la date | la couleur de ma chaussure | l\'heure du repas'),
  V(true, 'J\'enlève mes chaussures pour mesurer ma taille.'), V(false, 'Tous les enfants de sept ans ont la même taille.'), V(true, 'Mes mains grandissent, comme mes pieds.'), V(false, 'On grandit de la même façon chaque mois.'));
add('G2-940',
  Q('Dans une classe, 5 élèves ont du 31 et 8 élèves ont du 32. Quelle pointure a le plus d\'élèves ?', 'le 32 | le 31 | le 8'),
  Q('Dans un graphique des pointures, que montre la hauteur d\'une barre ?', 'le nombre d\'élèves | la taille des élèves | l\'âge des élèves'),
  Q('Dans le tableau, 3 élèves ont du 30 et 6 élèves ont du 31. Combien d\'élèves en tout ?', '9 élèves | 6 élèves | 61 élèves'),
  Q('Les pointures de la classe vont de 29 à 34. Laquelle peut-on trouver ?', 'le 31 | le 28 | le 35'),
  V(true, 'Deux élèves du même âge peuvent avoir des pointures différentes.'), V(false, 'La barre la plus haute montre toujours la plus grande pointure.'), V(true, 'Un tableau aide à compter les pointures.'), V(false, 'Celui qui a les plus grands pieds est forcément le plus âgé.'));
add('G2-064',
  P('Quelle dent coupe un morceau de pomme ?', '@dincisive=(l\'incisive) | @dmolaire=(la molaire)'),
  P('Quelle dent écrase les aliments ?', '@dmolaire=(la molaire) | @dincisive=(l\'incisive) | @dcanine=(la canine)'),
  Q('Combien de dents de lait a-t-on en tout ?', '20 dents | 32 dents | 10 dents'),
  Q('Qu\'est-ce qui pousse sous une dent de lait ?', 'une dent définitive | une autre dent de lait | rien du tout'),
  V(true, 'Les premières dents de lait tombent souvent vers six ans.'), V(false, 'Une dent définitive repousse si on la perd.'), V(true, 'Les molaires sont au fond de la bouche.'), V(false, 'On ne brosse pas les dents de lait, puisqu\'elles vont tomber.'));
add('G2-065',
  Q('Quelle partie de la dent est la plus dure ?', 'l\'émail | la pulpe | la gencive'),
  Q('Quelle partie tient la dent dans l\'os ?', 'la racine | la couronne | l\'émail'),
  P('Quelle carie est la plus avancée ?', '@carie3=(la carie la plus profonde) | @carie1=(la carie du début)'),
  Q('Quelle partie de la dent sent le froid et la douleur ?', 'la pulpe | l\'émail | la couronne'),
  V(true, 'La racine est cachée dans la gencive et dans l\'os.'), V(false, 'Une petite carie fait toujours mal.'), V(true, 'Le dentiste soigne une carie.'), V(false, 'Une carie se referme toute seule pendant la nuit.'));
add('G1-752',
  Q('Combien de temps dure un bon brossage ?', '2 minutes | 20 secondes | 20 minutes'),
  Q('Combien de fois par jour se brosse-t-on les dents ?', '2 fois | 1 fois | 6 fois'),
  P('Que brosse-t-on ici ?', '@brdessus=le dessus | @brdehors=(le dehors) | @brdedans=(le dedans)'),
  Q('Dans quel sens brosse-t-on ?', 'de la gencive vers la dent | de la dent vers la gencive', '@brdehors'),
  V(true, 'Le soir, le brossage est le dernier geste avant de dormir.'), V(false, 'Plus on appuie fort, mieux c\'est.'), V(true, 'On brosse aussi la face du côté de la langue.'), V(false, 'On peut boire un jus de fruits après le brossage du soir.'));
T['G1-752'][2] = P('Où brosse-t-on le dessus des dents ?', '@brdessus=(le dessus) | @brdedans=(le dedans)');

/* 2 l'air existe (semaines 4 à 6) */
add('G2-682',
  P('Dans quel verre le mouchoir reste-t-il sec ?', '@verresec=(le verre bien droit) | @verrepenche=(le verre penché)'),
  Q('Le verre penche sous l\'eau. Que voit-on monter ?', 'des bulles d\'air | des gouttes d\'eau | de la fumée', '@verrepenche'),
  Q('Qu\'y a-t-il dans un verre « vide » ?', 'de l\'air | rien du tout | de l\'eau'),
  Q('Pourquoi l\'eau n\'entre-t-elle pas dans le verre ?', 'l\'air prend déjà la place | le mouchoir boit l\'eau | le verre est trop petit', '@verresec'),
  V(true, 'On ne voit pas l\'air, mais il existe.'), V(false, 'L\'air ne prend pas de place.'), V(true, 'Pour réussir, on enfonce le verre bien droit.'), V(false, 'Quand on penche le verre, l\'eau en sort.'));
add('G2-070',
  Q('On fait passer l\'air d\'un gobelet à l\'autre. Comment dit-on ?', 'transvaser | comprimer | dissoudre', '@air2'),
  P('Dans quelle seringue l\'air est-il serré ?', '@serair1=(on pousse le piston) | @serair0=(on ne pousse pas)'),
  Q('Le bout est bouché. Dans quelle seringue le piston avance-t-il beaucoup ?', 'celle avec de l\'air | celle avec de l\'eau'),
  Q('L\'air entre dans le gobelet plein d\'eau. Que fait l\'eau ?', 'elle descend | elle monte | elle ne bouge pas', '@air2'),
  V(true, 'On peut faire passer de l\'air d\'un gobelet à un autre.'), V(false, 'Quand on serre l\'air dans la seringue, il disparaît.'), V(true, 'L\'air pousse le piston quand on le lâche.'), V(false, 'L\'eau se laisse comprimer autant que l\'air.'));
add('G2-071',
  Q('La flèche rouge montre d\'où vient le vent. D\'où vient-il ?', 'du nord | du sud | de l\'est', '@girN'),
  Q('La flèche rouge montre d\'où vient le vent. D\'où vient-il ?', 'de l\'ouest | de l\'est | du nord', '@girO'),
  Q('Qu\'est-ce que le vent ?', 'de l\'air qui bouge | de l\'air qui chauffe | un nuage'),
  Q('Avec quoi trouve-t-on le nord dans la cour ?', 'une boussole | un thermomètre | une montre'),
  V(true, 'Un vent du sud vient du sud.'), V(false, 'La girouette mesure la vitesse du vent.'), V(true, 'Le vent peut faire tourner une éolienne.'), V(false, 'La girouette montre toujours le nord.'));
add('G2-900',
  Q('La classe sent le renfermé. Que fait-on ?', 'on ouvre les fenêtres | on allume une bougie | on ferme la porte'),
  Q('Quel trajet ne salit pas l\'air ?', 'à vélo | en voiture | en camion'),
  Q('Combien de temps ouvre-t-on les fenêtres, au moins, chaque jour ?', '10 minutes | 1 minute | 10 secondes'),
  Q('Aujourd\'hui, l\'air est très pollué. Que choisit-on ?', 'un jeu calme | une longue course | un feu de jardin'),
  V(true, 'On aère la classe aussi en hiver.'), V(false, 'L\'air pollué se voit toujours.'), V(true, 'La fumée de tabac salit l\'air de la maison.'), V(false, 'Un moteur arrêté salit autant l\'air qu\'un moteur allumé.'));

/* 3 la nature au fil des saisons (semaines 7 à 11) */
add('G1-011',
  Q('Le carnet dit : « Papillon : vu au printemps et en été. » Quand ne l\'a-t-on pas vu ?', 'en hiver | en été | au printemps'),
  Q('Où retourne-t-on à chaque saison pour comparer ?', 'au même endroit | dans un endroit nouveau | au parc d\'une autre ville'),
  Q('Une case du relevé est vide. Que veut-elle dire ?', 'on ne l\'a pas vu ce jour-là | il n\'existe plus | il est malade'),
  Q('On a vu le merle aux quatre saisons. Que fait-il toute l\'année ?', 'il reste ici | il part en Afrique | il dort'),
  V(true, 'On note la date de chaque observation.'), V(false, 'On voit les mêmes animaux à toutes les saisons.'), V(true, 'L\'escargot sort surtout quand il fait doux et humide.'), V(false, 'Pour comparer, il faut changer d\'endroit à chaque saison.'));
add('G2-743',
  P('Lequel est un insecte ?', 'insects and bugs/ant=(la fourmi) | insects and bugs/spider=(l\'araignée) | insects and bugs/snail=(l\'escargot)'),
  P('Laquelle a huit pattes ?', 'insects and bugs/spider=(l\'araignée) | insects and bugs/ladybug=(la coccinelle) | insects and bugs/ant=(la fourmi)'),
  Q('Combien de pattes a un papillon ?', '6 pattes | 4 pattes | 8 pattes'),
  P('Lequel n\'a pas de pattes ?', 'forest creatures/earthworm=(le ver de terre) | farm animals/bee=(l\'abeille) | insects and bugs/spider=(l\'araignée)'),
  V(true, 'La coccinelle est un insecte.'), V(false, 'L\'araignée est un insecte.'), V(true, 'On remet la petite bête là où on l\'a trouvée.'), V(false, 'Toutes les petites bêtes sont des insectes.'));
add('G2-066',
  Q('Du côté sec : 2 cloportes. Du côté humide : 8 cloportes. Que préfèrent-ils ?', 'le côté humide | le côté sec | les deux pareil'),
  Q('Où cherche-t-on des cloportes ?', 'sous une pierre humide | sur un mur au soleil | en haut d\'une fleur'),
  Q('Un côté est sombre, l\'autre est clair. Tout le reste est pareil. Que teste-t-on ?', 'la lumière | l\'eau | la nourriture'),
  Q('Que fait-on des cloportes après l\'expérience ?', 'on les remet dehors | on les garde dans la boîte | on les met au soleil'),
  V(true, 'Dans une expérience, on change une seule chose à la fois.'), V(false, 'On corrige sa prévision quand on connaît le résultat.'), V(true, 'Une autre classe peut trouver d\'autres nombres.'), V(false, 'On secoue la boîte avant de compter.'));
add('G1-952',
  Q('Pourquoi l\'hirondelle part-elle en automne ?', 'elle ne trouve plus d\'insectes | elle ne sait plus voler | elle a peur des chats'),
  Q('Où l\'hirondelle passe-t-elle l\'hiver ?', 'en Afrique | au pôle Nord | dans un tas de feuilles'),
  Q('Comment s\'appelle le voyage des oiseaux ?', 'la migration | l\'hibernation | la récréation'),
  Q('Pourquoi la mésange peut-elle rester en hiver ?', 'elle mange aussi des graines | elle dort tout l\'hiver | elle mange de la neige'),
  V(true, 'Le moineau reste toute l\'année.'), V(false, 'Tous les oiseaux partent en hiver.'), V(true, 'L\'hirondelle revient au printemps.'), V(false, 'L\'hirondelle part pour toujours.'));
T['G1-952'][2] = Q('Comment s\'appelle le grand voyage des oiseaux ?', 'la migration | l\'hibernation | la respiration');
add('G1-772',
  P('Quelle empreinte montre des sabots ?', '@trchevreuil=(le chevreuil) | @trrenard=(le renard) | @trmerle=(le merle)'),
  P('Quelle empreinte est celle d\'un oiseau ?', '@trmerle=(le merle) | @trchat=(le chat) | @trsanglier=(le sanglier)'),
  P('Quelle empreinte montre des griffes ?', '@trrenard=(le renard) | @trchat=(le chat)'),
  Q('Un indice : des fils fins entre deux branches. Qui est passé par là ?', 'une araignée | un lièvre | un merle'),
  V(true, 'Une plume tombée est un indice.'), V(false, 'Pour savoir qu\'un animal est venu, il faut l\'avoir vu.'), V(true, 'On cherche des empreintes dans la boue.'), V(false, 'Le chat laisse la marque de ses griffes quand il marche.'));
add('G1-753',
  Q('Que fait le hérisson en hiver ?', 'il hiberne | il part en Afrique | il cherche des insectes'),
  Q('Que fait l\'écureuil en hiver ?', 'il reste actif | il hiberne | il part au chaud', 'forest creatures/squirrel'),
  Q('Un animal hiberne. Comment est son corps ?', 'il devient froid | il devient très chaud | il ne change pas', '@loir'),
  Q('Que fait le hérisson avant l\'hiver ?', 'il mange beaucoup | il ne mange plus | il perd ses piquants'),
  V(true, 'Quand un animal hiberne, son cœur bat très lentement.'), V(false, 'L\'écureuil dort de novembre à mars.'), V(true, 'Il ne faut pas réveiller un hérisson qui hiberne.'), V(false, 'Hiberner, c\'est faire une petite sieste.'));
add('G1-957',
  Q('Que met-on dans la mangeoire ?', 'des graines de tournesol | du pain | des chips'),
  Q('Quand nourrit-on les oiseaux ?', 'en hiver | en été | toute l\'année'),
  Q('Le matin : 6 moineaux. Le lendemain : 2 moineaux. Quel mot convient ?', 'moins | plus | autant'),
  Q('Pourquoi compte-t-on toujours à la même heure ?', 'pour bien comparer | pour aller plus vite | pour faire peur au chat'),
  V(true, 'On nettoie la mangeoire souvent.'), V(false, 'Les graines salées sont bonnes pour les oiseaux.'), V(true, 'Pour observer, on reste calme près de la fenêtre.'), V(false, 'On compte deux fois le même oiseau s\'il revient.'));

/* 4 agir pour la nature (semaines 12 à 14) */
add('G2-823',
  Q('Que peut-on faire seul pour la nature ?', 'ramasser mon papier | planter une haie | installer cinq nichoirs'),
  Q('Quand pose-t-on un nichoir ?', 'avant le printemps | en plein été | quand les œufs sont là', '@nichoir'),
  Q('Planter une haie : qui peut le faire ?', 'toute l\'école ensemble | un élève tout seul | personne', '@haieproche'),
  Q('Où pose-t-on le nichoir ?', 'en hauteur, loin des chats | par terre | en plein soleil', '@nichoir'),
  V(true, 'Des fleurs dans la cour aident les abeilles.'), V(false, 'Un seul élève peut tout faire pour la nature.'), V(true, 'On revient voir si l\'action a servi.'), V(false, 'On ouvre le nichoir tous les jours pour voir les petits.'));
add('G2-348',
  Q('Lequel est en verre ?', 'le pot de confiture | la canette | le journal'),
  P('Lequel est en métal ?', 'z:canette=(la canette) | z:cartonboite=(le carton) | z:feuillepeu=(la feuille de papier)'),
  Q('Un journal, un cahier, un carton, une canette : lequel n\'est pas de la même famille ?', 'la canette | le cahier | le journal'),
  Q('Où met-on un bocal en verre vide ?', 'dans le conteneur à verre | au compost | dans la poubelle à papier'),
  V(true, 'Le papier est fait avec du bois.'), V(false, 'Le verre est du plastique dur.'), V(true, 'Trier permet de fabriquer de nouveaux objets.'), V(false, 'On met les piles usées dans le bac des emballages.'));
add('G2-693',
  Q('Quel goûter ne laisse pas d\'emballage ?', 'une pomme | un biscuit dans un sachet | un jus en briquette'),
  Q('Lundi, 4 emballages. Mardi, 1 emballage. Combien de moins ?', '3 emballages | 5 emballages | 1 emballage'),
  Q('Où va le trognon de pomme ?', 'au compost | dans le bac à verre | dans le bac de tri'),
  null,
  V(true, 'Le meilleur déchet est celui qu\'on ne fabrique pas.'), V(false, 'Une boîte à goûter ne sert qu\'une seule fois.'), V(true, 'Une serviette en tissu se lave et ressert.'), V(false, 'Un emballage jeté par terre disparaît le lendemain.'));
T['G2-693'][3] = Q('Dans quoi emporter son eau chaque jour ?', 'une gourde | une briquette | un sachet');

/* 5 la glace et l'eau (semaines 15 à 17) */
add('G2-595',
  Q('Où un glaçon fond-il le plus vite ?', 'près du radiateur | sur la table | dans le réfrigérateur'),
  Q('Un glaçon fond en 15 minutes, l\'autre en 50 minutes. Lequel est le plus rapide ?', 'celui de 15 minutes | celui de 50 minutes | les deux pareil'),
  Q('Pour comparer deux endroits, comment sont les glaçons ?', 'de la même taille | un gros et un petit | déjà fondus'),
  Q('Que faut-il pour mesurer le temps de la fonte ?', 'une montre | une règle | une balance'),
  V(true, 'Plus il fait chaud, plus le glaçon fond vite.'), V(false, 'Un glaçon ne fond jamais à l\'ombre.'), V(true, 'Dans une écharpe de laine, le glaçon fond plus lentement.'), V(false, 'L\'écharpe de laine chauffe le glaçon.'));
add('G2-596',
  Q('La glace devient de l\'eau. Comment dit-on ?', 'la fusion | la solidification | la dissolution'),
  Q('L\'eau devient de la glace. Comment dit-on ?', 'la solidification | la fusion | la digestion'),
  Q('À quelle température l\'eau gèle-t-elle ?', 'à 0 °C | à 10 °C | à 100 °C'),
  P('Le thermomètre dehors : quand la flaque peut-elle geler ?', 'th:-5=(5 degrés sous zéro) | th:10=(10 °C) | th:25=(25 °C)'),
  V(true, 'Le beurre peut fondre, puis durcir de nouveau.'), V(false, 'L\'eau qui a gelé ne peut plus redevenir liquide.'), V(true, 'La glace est de l\'eau solide.'), V(false, 'Un liquide garde toujours sa forme.'));
T['G2-596'][1] = Q('L\'eau devient de la glace. Comment dit-on ?', 'la solidification | la fusion | la dissolution');
add('G2-069',
  P('Le flacon a passé la nuit au congélateur. Lequel est-ce ?', '@flaconglace=(la glace dépasse le trait) | @flaconeau=(l\'eau est au trait)'),
  Q('L\'eau pèse 200 g. Elle gèle. Combien pèse la glace ?', '200 g | 220 g | 180 g'),
  Q('Pourquoi une bouteille pleine se fend-elle au congélateur ?', 'la glace prend plus de place | la glace est plus lourde | le froid coupe le verre', '@bouteillefendue'),
  Q('Quel objet sert à comparer deux masses ?', 'une balance | une règle | un thermomètre'),
  V(true, 'Quand l\'eau gèle, sa masse ne change pas.'), V(false, 'La glace prend moins de place que l\'eau.'), V(true, 'On laisse de la place dans le flacon avant de le mettre à geler.'), V(false, 'La glace est plus lourde que l\'eau qu\'on a versée.'));
add('G2-597',
  Q('Peut-on revenir en arrière ? Lequel, oui ?', 'le beurre fondu | l\'œuf cuit | le papier brûlé'),
  Q('Lequel ne peut pas redevenir comme avant ?', 'le pain grillé | l\'eau gelée | le chocolat fondu'),
  Q('Le chocolat a fondu dans ma poche. Que faire pour qu\'il durcisse ?', 'le mettre au frais | le mettre au soleil | ajouter de l\'eau'),
  Q('La bûche a brûlé. Que reste-t-il ?', 'de la cendre | du bois liquide | la même bûche'),
  V(true, 'Quand la glace fond, on peut la faire geler de nouveau.'), V(false, 'Un gâteau cuit peut redevenir de la pâte.'), V(true, 'La cire de la bougie fond, puis redevient dure.'), V(false, 'Tout ce qui a changé peut redevenir comme avant.'));
add('G2-691',
  Q('Que devient le sel dans l\'eau quand on remue ?', 'il se dissout | il fond | il flotte'),
  Q('Que devient le sable dans l\'eau ?', 'il tombe au fond | il se dissout | il reste au-dessus'),
  Q('Où va l\'huile versée dans l\'eau ?', 'au-dessus | au fond | elle se dissout'),
  Q('Le sucre s\'est dissous. Où est-il ?', 'dans l\'eau | dans l\'air | au fond du verre'),
  V(true, 'L\'eau salée peut être transparente.'), V(false, 'Quand le sucre se dissout, il disparaît pour toujours.'), V(true, 'Des grains de riz restent visibles dans l\'eau.'), V(false, 'On goûte le mélange pour savoir ce qu\'il y a dedans.'));

/* 6 le circuit électrique (semaines 18 à 20) */
add('G2-072',
  Q('Lequel marche sans électricité ?', 'le balai | l\'aspirateur | le réfrigérateur'),
  Q('C\'est la panne de courant. Que peut-on encore utiliser ?', 'le fouet | le grille-pain | le four électrique'),
  Q('Quel objet électrique répond au même besoin que la bougie ?', 'la lampe | le batteur | le lave-linge'),
  Q('Quel est l\'avantage d\'un objet sans électricité ?', 'il marche partout | il va toujours plus vite | il fait le travail tout seul'),
  V(true, 'Le lave-linge a besoin d\'électricité.'), V(false, 'Avant l\'électricité, on ne pouvait rien laver.'), V(true, 'Les ciseaux marchent pendant une panne de courant.'), V(false, 'Une lampe de poche sans pile éclaire quand même.'));
add('G2-073',
  Q('D\'où vient le courant du réfrigérateur ?', 'de la prise | d\'une pile | d\'une batterie'),
  Q('Avec quoi fait-on les expériences en classe ?', 'une pile plate | la prise de courant | la multiprise'),
  P('Lequel est une pile ?', '@pileronde=(la pile ronde) | @multiprise=(la multiprise) | @ampouleoff=(l\'ampoule)'),
  Q('La batterie du téléphone est vide. Que fait-on ?', 'on la recharge | on la jette | on change la prise'),
  V(true, 'Une batterie se recharge.'), V(false, 'La prise de courant est sans danger pour les enfants.'), V(true, 'Une pile bouton avalée est un grand danger.'), V(false, 'Toutes les piles se rechargent.'));
add('G3-723',
  P('Où l\'ampoule brille-t-elle ?', '@ci-ferme-e=(le circuit fermé) | @ci-coupe-e=(un fil est coupé)'),
  P('Quel circuit est ouvert ?', '@ci-ouvert-e=(l\'interrupteur est levé) | @ci-ferme-e=(les deux fils sont branchés)'),
  Q('L\'interrupteur est fermé. Que fait l\'ampoule ?', 'elle brille | elle reste éteinte | elle tourne', '@ci-fermeint-e'),
  Q('Que manque-t-il pour que l\'ampoule brille ?', 'un deuxième fil | une autre pile | une autre ampoule', '@ci-manque-e'),
  V(true, 'Dans un circuit fermé, le courant peut faire le tour.'), V(false, 'Un seul fil suffit entre la pile et le support.'), V(true, 'L\'interrupteur ouvre et ferme le circuit.'), V(false, 'L\'ampoule brille aussi quand elle est dévissée.'));
add('G2-074',
  Q('Lequel laisse passer le courant ?', 'la clé en métal | la règle en plastique | le crayon en bois'),
  Q('Lequel est un isolant ?', 'le plastique | le cuivre | l\'aluminium'),
  Q('On met une pièce de monnaie dans le circuit. L\'ampoule brille. Que dit-on de la pièce ?', 'elle est conductrice | elle est isolante | elle est aimantée', '@piece'),
  Q('Pourquoi y a-t-il du plastique autour du fil électrique ?', 'pour nous protéger | pour faire joli | pour le rendre lourd'),
  V(true, 'Les métaux laissent passer le courant.'), V(false, 'Le bois sec conduit très bien le courant.'), V(true, 'L\'eau du robinet laisse passer le courant.'), V(false, 'On teste un objet avec la prise de courant.'));
add('G3-724',
  Q('Un camarade touche un appareil et ne peut plus lâcher. Que fais-tu ?', 'j\'appelle un adulte | je le tire par le bras | je lui verse de l\'eau'),
  Q('Le fil de la lampe est abîmé. Que fais-tu ?', 'je préviens un adulte | je mets du ruban | je tire dessus', '@filabime'),
  Q('Quel numéro appelle-t-on pour un accident grave ?', 'le 15 ou le 112 | le 3018 | le 119'),
  Q('Quel geste est sans danger ?', 'allumer avec les mains sèches | allumer avec les mains mouillées | tirer sur le fil'),
  V(true, 'On n\'utilise pas de sèche-cheveux près de la baignoire.'), V(false, 'On peut mettre une clé dans une prise si on fait vite.'), V(true, 'L\'adulte coupe le courant avant de changer l\'ampoule.'), V(false, 'On touche tout de suite une personne électrisée pour l\'aider.'));

/* 7 les objets et le robot (semaines 21 à 23) */
add('G2-077',
  Q('Quelle partie du casque amortit le choc ?', 'la mousse | la sangle | la boucle'),
  Q('Quelle partie du casque le tient sur la tête ?', 'la sangle | la coque | l\'aération'),
  Q('Dans un manteau, à quoi sert la doublure ?', 'à tenir chaud | à ranger un mouchoir | à être vu la nuit'),
  Q('Le casque est tombé très fort. Que fait-on ?', 'on le remplace | on le lave | on le garde'),
  V(true, 'Chaque partie d\'un objet a son rôle.'), V(false, 'Un casque trop grand protège mieux.'), V(true, 'La bande réfléchissante brille dans les phares.'), V(false, 'La boucle du casque reste ouverte quand on roule.'));
add('G2-585',
  Q('Quel matériau est imperméable ?', 'le caoutchouc | le papier | le coton'),
  Q('Quel matériau convient pour une serviette de bain ?', 'le coton | le plastique | le métal'),
  Q('Le papier a tenu 1 goutte, la laine 6 gouttes. Lequel laisse passer l\'eau le plus vite ?', 'le papier | la laine | les deux pareil'),
  Q('Il faut voir à travers. Quel matériau choisit-on ?', 'le verre | le carton | le bois'),
  V(true, 'Les bottes de pluie sont imperméables.'), V(false, 'Imperméable veut dire : qui boit l\'eau.'), V(true, 'On choisit le matériau d\'après ce que l\'objet doit faire.'), V(false, 'Le papier est le meilleur matériau pour un parapluie.'));
add('G2-699',
  Q('Quel outil tourne une vis ?', 'le tournevis | la pince | la scie'),
  Q('Ton camarade veut les ciseaux. Comment les donnes-tu ?', 'fermés, les anneaux vers lui | ouverts, les pointes vers lui | en les lançant'),
  Q('Que met-on avant de scier ?', 'des lunettes | une écharpe | un casque de vélo'),
  Q('Le manche du marteau bouge. Que fais-tu ?', 'je préviens l\'adulte | je tape doucement | je le jette'),
  V(true, 'Le bois est bien fixé avant qu\'on le scie.'), V(false, 'On peut courir avec un tournevis dans la poche.'), V(true, 'L\'outil retourne à sa place après le travail.'), V(false, 'On passe le doigt sur les dents de la scie pour voir si elle coupe.'));
add('G2-702',
  Q('Que lit-on avant de commencer un montage ?', 'la liste du matériel | la dernière étape | rien'),
  Q('La bande du poisson tombe. Quelle pièce manque ?', 'l\'attache parisienne | la colle du poisson | le feutre'),
  Q('Qui perce le trou dans le carton ?', 'l\'adulte | le plus rapide | personne'),
  Q('Sur un schéma, que montre une flèche rouge ?', 'un mouvement | une couleur | un danger'),
  V(true, 'On suit les étapes dans l\'ordre.'), V(false, 'Un schéma doit être un beau dessin en couleurs.'), V(true, 'Quand un bout du levier baisse, l\'autre bout monte.'), V(false, 'On découpe avant d\'avoir regardé le schéma.'));
add('G2-505',
  Q('Un programme est faux à la troisième flèche. Que change-t-on ?', 'la troisième flèche | toutes les flèches | la première flèche'),
  P('Le robot doit aller tout droit. Quelle instruction ?', '@ravance=(avance) | @rdroite=(pivote à droite) | @rgauche=(pivote à gauche)'),
  P('Quelle instruction fait tourner à gauche ?', '@rgauche=(pivote à gauche) | @rdroite=(pivote à droite) | @ravance=(avance)'),
  Q('Le robot n\'arrive pas au but. Comment trouver l\'erreur ?', 'je suis chaque flèche | je recommence au hasard | je change le but'),
  V(true, 'Un robot fait exactement ce que dit le programme.'), V(false, 'Quand le robot pivote, il change de case.'), V(true, 'L\'ordre des instructions compte.'), V(false, 'Le robot devine où l\'on veut aller.'));

/* 8 les plantes (semaines 24 à 26) */
add('G2-903',
  Q('Un pot a de la lumière, mais pas d\'eau. Comment est la plante ?', 'elle est fanée | elle est verte et droite | elle est très longue'),
  Q('Un pot est arrosé, mais reste dans le noir. Comment est la plante ?', 'longue et jaune | verte et droite | pleine de fleurs'),
  Q('Que faut-il à une plante verte ?', 'de l\'eau et de la lumière | seulement de l\'eau | seulement de la lumière'),
  Q('Pour savoir si l\'eau compte, que change-t-on entre deux pots ?', 'seulement l\'eau | l\'eau et la lumière | la terre et les graines'),
  V(true, 'On met les mêmes graines dans tous les pots.'), V(false, 'Une plante pousse mieux dans le noir.'), V(true, 'Une graine peut germer dans le noir.'), V(false, 'Plus on verse d\'eau, mieux c\'est, toujours.'));
T['G2-903'][7] = V(false, 'Un seul pot suffit pour comparer.');
add('G2-364',
  Q('Quelle partie puise l\'eau dans la terre ?', 'les racines | la fleur | les feuilles'),
  Q('Quelle partie tient la plante droite ?', 'la tige | la graine | la fleur'),
  Q('Quelle partie capte la lumière ?', 'les feuilles | les racines | la graine'),
  Q('Quelle partie donne une nouvelle plante ?', 'la graine | la racine | la feuille'),
  V(true, 'L\'eau monte dans la tige.'), V(false, 'Les racines poussent vers le haut.'), V(true, 'La fleur peut attirer les abeilles.'), V(false, 'C\'est la racine qui porte les feuilles.'));
add('G2-363',
  Q('Que mange-t-on dans la carotte ?', 'la racine | la feuille | la fleur', 'vegetables/carrot'),
  Q('Que mange-t-on dans la salade ?', 'les feuilles | la racine | la graine', 'vegetables/lettuce'),
  Q('Que mange-t-on dans le petit pois ?', 'la graine | la tige | la feuille'),
  Q('La tomate a des graines à l\'intérieur. Pour le botaniste, c\'est :', 'un fruit | une racine | une tige', 'vegetables/tomato'),
  V(true, 'L\'asperge est une tige.'), V(false, 'Le radis pousse sur une branche.'), V(true, 'Dans le chou-fleur, on mange la fleur.'), V(false, 'On peut manger toutes les parties de toutes les plantes.'));
add('G2-696',
  Q('Fleur jaune, puis boule de graines légères. Qui suis-je ?', 'le pissenlit | le coquelicot | la pâquerette'),
  Q('Grands pétales rouges et fins. Qui suis-je ?', 'le coquelicot | le bouton-d\'or | le trèfle'),
  Q('Feuilles en trois parties, boule rose. Qui suis-je ?', 'le trèfle | le pissenlit | le plantain'),
  Q('Je ne connais pas cette plante. Que fais-je ?', 'je la regarde | je la goûte | je l\'arrache'),
  V(true, 'La digitale est belle et très toxique.'), V(false, 'Une jolie fleur est toujours sans danger.'), V(true, 'On reconnaît une plante à ses fleurs et à ses feuilles.'), V(false, 'On cueille toutes les fleurs du chemin.'));

/* 9 régimes, relations, sens (semaines 27 à 31) */
add('G1-206',
  Q('Que mange un herbivore ?', 'des plantes | de la viande | des insectes'),
  P('Lequel est un carnivore ?', 'zoo animals/lion=(le lion) | farm animals/cow=(la vache) | farm animals/rabbit=(le lapin)'),
  P('Lequel est un herbivore ?', 'farm animals/horse=(le cheval) | ocean life/shark=(le requin) | zoo animals/tiger=(le tigre)'),
  Q('Le sanglier mange des glands, des vers et des fruits. C\'est :', 'un omnivore | un carnivore | un herbivore'),
  V(true, 'Un omnivore mange des plantes et des animaux.'), V(false, 'Tous les gros animaux sont des carnivores.'), V(true, 'Le mouton est un herbivore.'), V(false, 'Un carnivore mange de l\'herbe tous les jours.'));
add('G2-857',
  Q('Ses molaires sont larges et plates. Que mange-t-il surtout ?', 'de l\'herbe | de la viande | des poissons'),
  Q('Son bec est crochu et pointu. Que mange-t-il ?', 'de la viande | du nectar | des graines'),
  Q('Ses incisives poussent toute sa vie. Que fait-il ?', 'il ronge | il filtre l\'eau | il aspire', 'forest creatures/squirrel'),
  Q('À quoi ressemble la trompe du papillon ?', 'à une paille | à une pince | à une scie', 'insects and bugs/butterfly'),
  V(true, 'La forme du bec aide à deviner la nourriture.'), V(false, 'Tous les oiseaux ont le même bec.'), V(true, 'Le bec du moineau casse des graines.'), V(false, 'La vache a des dents pointues pour chasser.'));
add('G2-067',
  Q('Le chien suit une piste. Quel sens utilise-t-il ?', 'l\'odorat | la vue | le goût', 'farm animals/dog'),
  Q('Avec quoi le chat sent-il les bords d\'un trou étroit ?', 'ses moustaches | sa queue | ses dents', 'farm animals/cat'),
  Q('Le lièvre dresse les oreilles. Quel sens utilise-t-il ?', 'l\'ouïe | le toucher | l\'odorat'),
  Q('L\'aigle voit une souris de très haut. Quel est l\'organe ?', 'les yeux | le bec | les ailes'),
  V(true, 'Le papillon sent les odeurs avec ses antennes.'), V(false, 'L\'escargot voit très bien au loin.'), V(true, 'Le chien sent des odeurs que nous ne sentons pas.'), V(false, 'Les deux touffes sur la tête du hibou sont ses oreilles.'));
add('G1-360',
  Q('Quel est l\'organe du goût ?', 'la langue | le nez | la dent'),
  Q('Quel sens utilise la peau ?', 'le toucher | l\'ouïe | la vue'),
  Q('Je sens l\'odeur du pain. Quel est le sens ?', 'l\'odorat | le goût | le toucher'),
  Q('J\'ai les yeux bandés. Comment savoir si l\'eau est froide ?', 'avec la peau | avec les oreilles | avec les yeux'),
  V(true, 'Mon cerveau comprend ce que mes yeux voient.'), V(false, 'On touche seulement avec les mains.'), V(true, 'Un bruit très fort peut abîmer l\'oreille.'), V(false, 'On goûte un produit inconnu pour savoir ce que c\'est.'));
T['G1-360'][5] = V(false, 'Il y a de la peau seulement sur les mains.');
add('G2-068',
  Q('La mésange élève ses petits dans un arbre creux. Que trouve-t-elle ?', 'un abri | de la nourriture | un moyen de voyager', '@arbrecreux'),
  Q('Le lapin mange du trèfle. Que lui donne la plante ?', 'de la nourriture | un abri | un transport'),
  Q('La graine s\'accroche au poil du chien. Que lui donne le chien ?', 'un transport | de la nourriture | un abri'),
  Q('L\'écureuil oublie des glands. Que peut-il arriver ?', 'un chêne pousse | le chêne perd ses feuilles | un champignon pousse'),
  V(true, 'Un seul arbre peut aider beaucoup d\'animaux.'), V(false, 'Les animaux n\'ont jamais besoin des plantes.'), V(true, 'Si l\'on coupe la haie, des oiseaux perdent leur abri.'), V(false, 'Le hibou et le mulot sont des amis qui jouent ensemble.'));
T['G2-068'][7] = V(false, 'Le mulot n\'a rien à craindre du hibou.');
add('G2-601',
  Q('Que transporte l\'abeille d\'une fleur à l\'autre ?', 'du pollen | des graines | de l\'eau', '@abe3'),
  Q('Que boit l\'abeille dans la fleur ?', 'du nectar | du miel | du lait', '@abe1'),
  Q('Le pollen est tombé sur la fleur. Que peut-elle former ?', 'un fruit | une racine | une abeille'),
  Q('Où se colle le pollen ?', 'sur les poils de l\'abeille | dans la ruche | au bout de ses ailes', '@abe2'),
  V(true, 'Les bourdons et les papillons transportent aussi du pollen.'), V(false, 'L\'abeille mange la fleur.'), V(true, 'Sans insectes, il y aurait moins de pommes.'), V(false, 'Le pollen est une goutte sucrée.'));
add('G2-380',
  Q('Le canard nage bien. Qu\'est-ce qui l\'aide ?', 'ses pattes palmées | ses griffes | ses oreilles', 'farm animals/duck'),
  Q('Le renard polaire est blanc en hiver. À quoi cela sert-il ?', 'à se cacher dans la neige | à voler | à nager vite'),
  Q('La taupe creuse des galeries. Qu\'est-ce qui l\'aide ?', 'ses pattes en forme de pelle | ses grandes ailes | sa longue queue'),
  Q('Où vit un animal qui a des nageoires ?', 'dans l\'eau | dans les arbres | sous la terre', 'ocean life/fish'),
  V(true, 'Le corps d\'un animal lui permet de vivre dans son milieu.'), V(false, 'Un poisson pourrait vivre dans la forêt.'), V(true, 'Une fourrure épaisse aide à vivre au froid.'), V(false, 'Le pingouin peut vivre sans eau dans le désert.'));
T['G2-380'][7] = V(false, 'Tous les animaux peuvent vivre partout.');

/* 10 bien manger, se concentrer, se protéger (semaines 32 à 36) */
add('G2-080',
  Q('Un jouet est sur ma table. Que fais-je pour lire ?', 'je le range | je joue un peu | je lis plus fort'),
  Q('Qu\'est-ce qui aide à se concentrer ?', 'une bonne nuit de sommeil | la télévision allumée | la faim'),
  Q('Mon attention est partie. Que fais-je ?', 'je respire et je reprends | j\'abandonne | je gêne mon voisin'),
  Q('Quel exercice est le plus difficile à faire ?', 'écrire en parlant d\'autre chose | écrire au calme | lire seul'),
  V(true, 'L\'attention s\'entraîne.'), V(false, 'On peut bien écouter et regarder un dessin animé en même temps.'), V(true, 'Une petite pause peut aider à reprendre.'), V(false, 'Un enfant distrait le fait toujours exprès.'));
T['G2-080'][3] = Q('Dans quelle classe est-il le plus facile de lire ?', 'une classe calme | une classe où l\'on crie | une classe où l\'on court');
add('G2-803',
  Q('Qu\'apportent surtout les pâtes ?', 'de l\'énergie | du calcium | de l\'eau'),
  Q('Quel aliment apporte du calcium pour les os ?', 'le fromage | la tomate | le pain'),
  Q('Quel aliment aide surtout à construire les muscles ?', 'l\'œuf | l\'huile | la salade'),
  Q('Quelle boisson est indispensable ?', 'l\'eau | le jus de fruits | le soda'),
  V(true, 'Les fruits apportent surtout de l\'eau et des vitamines.'), V(false, 'Un seul aliment apporte tout ce qu\'il faut.'), V(true, 'Les lentilles aident le corps à grandir.'), V(false, 'Le corps n\'a pas besoin d\'énergie quand on dort.'));
add('G2-079',
  Q('Poisson, riz, yaourt : quelle famille manque ?', 'légumes et fruits | féculents | produits laitiers'),
  Q('Quel plat contient un féculent ?', 'la purée de pommes de terre | les carottes râpées | le poulet'),
  Q('Quel repas est végétarien ?', 'une omelette et des haricots | du poulet et du riz | du poisson et des pâtes'),
  Q('Sur combien de temps équilibre-t-on les repas ?', 'sur la semaine | sur une bouchée | sur dix ans'),
  V(true, 'Une orange fait partie des légumes et fruits.'), V(false, 'Le yaourt est un féculent.'), V(true, 'Un repas sans viande peut être équilibré.'), V(false, 'On doit manger la même chose tous les jours.'));
add('G2-800',
  Q('Où tousse-t-on ?', 'dans son coude | dans sa main | vers son voisin'),
  Q('Combien de temps se frotte-t-on les mains au savon ?', '30 secondes | 3 secondes | 10 secondes'),
  Q('À quoi sert un vaccin ?', 'à préparer le corps à se défendre | à soigner une dent | à dormir'),
  Q('Où le médecin note-t-il les vaccins ?', 'dans le carnet de santé | dans le cahier de textes | sur la main'),
  V(true, 'Il y a des vaccins obligatoires pour les enfants.'), V(false, 'On voit les microbes à l\'œil nu.'), V(true, 'Certains microbes sont utiles.'), V(false, 'Se laver les mains tue tous les microbes du monde.'));
T['G2-800'][7] = V(false, 'L\'eau seule nettoie aussi bien que le savon.');
add('G2-612',
  Q('Il fait 37 °C. À quel moment sort-on jouer ?', 'tôt le matin | à midi | à trois heures de l\'après-midi'),
  Q('C\'est la canicule. Quand bois-tu ?', 'souvent, même sans soif | seulement le soir | une fois par jour'),
  Q('Il gèle. Comment s\'habiller ?', 'avec plusieurs couches | avec un seul gros pull | avec un manteau ouvert'),
  Q('Vigilance rouge. Que fait la classe ?', 'elle reste à l\'abri | elle part en promenade | elle joue au stade'),
  V(true, 'On remet de la crème solaire toutes les deux heures.'), V(false, 'À l\'ombre, on n\'a jamais besoin de boire.'), V(true, 'Pendant la canicule, on prend des nouvelles des personnes âgées.'), V(false, 'On peut attendre dans une voiture fermée au soleil.'));
add('G2-379',
  Q('Pourquoi bouge-t-on chaque jour ?', 'pour avoir des muscles forts | pour ne plus dormir | pour manger moins'),
  Q('Pourquoi se lave-t-on les mains ?', 'pour enlever les microbes | pour les rendre plus blanches | pour les refroidir'),
  Q('Pourquoi dort-on assez ?', 'pour que le corps se repose | pour ne pas grandir | pour garder la peau propre'),
  Q('Pourquoi met-on un chapeau au soleil ?', 'pour protéger sa tête | pour courir plus vite | pour avoir plus chaud'),
  V(true, 'Se brosser les dents évite les caries.'), V(false, 'Le sport est réservé aux adultes.'), V(true, 'Le cerveau travaille mieux après une bonne nuit.'), V(false, 'On se lave les mains seulement quand elles sont noires.'));

/* the review of 2026-12-23: words that give the answer away (toujours, tous), answers nobody would choose, two right answers */
T['G2-940'][5] = V(false, 'La barre la plus haute montre la plus grande pointure.');
T['G2-940'][7] = V(false, 'Celui qui a les plus grands pieds est le plus âgé.');
T['G2-065'][5] = V(false, 'Une petite carie fait mal tout de suite.');
T['G2-065'][7] = V(false, 'Une petite carie se répare toute seule.');
T['G1-752'][4] = V(true, 'Après le brossage du soir, on ne mange plus.');
T['G1-752'][2] = P('Quel dessin montre le brossage du dessus des dents ?', '@brdessus=(le dessus) | @brdedans=(le dedans)');
T['G2-063'][3] = Q('Pour voir si mon pied grandit, que dois-je noter à côté de la mesure ?', 'la date | la pointure de mon voisin | mon poids');
T['G2-682'][7] = V(false, 'Quand on penche le verre sous l\'eau, l\'air reste dedans.');
T['G2-071'][7] = V(false, 'La girouette montre le nord.');
T['G2-900'][5] = V(false, 'L\'air pollué se voit.');
T['G1-011'][4] = V(true, 'On note toujours la date de l\'observation.');
T['G1-011'][5] = V(false, 'En hiver, on voit les mêmes animaux qu\'en été.');
T['G1-011'][2] = Q('Pour l\'escargot, la case de l\'hiver est vide. Que veut-elle dire ?', 'on ne l\'a pas vu | il n\'existe plus | il est malade');
T['G2-743'][4] = V(true, 'Tous les insectes ont six pattes.');
T['G1-952'][7] = V(false, 'L\'hirondelle arrive ici en automne.');
T['G1-952'][0] = Q('Pourquoi l\'hirondelle part-elle en automne ?', 'elle ne trouve plus d\'insectes | elle a trop chaud | elle n\'a plus de nid');
T['G1-952'][2] = Q('Comment s\'appelle le grand voyage des oiseaux ?', 'la migration | l\'hibernation | l\'éclosion');
T['G1-952'][3] = Q('Pourquoi la mésange peut-elle rester en hiver ?', 'elle mange aussi des graines | elle dort tout l\'hiver | elle mange des insectes en vol');
T['G1-753'][3] = Q('Que fait le hérisson avant l\'hiver ?', 'il mange beaucoup | il ne mange plus | il part vers le sud');
T['G1-957'][0] = Q('Que met-on dans la mangeoire ?', 'des graines de tournesol | du pain | du lait');
T['G1-957'][3] = Q('Pourquoi compte-t-on toujours à la même heure ?', 'pour bien comparer | pour aller plus vite | pour voir plus d\'oiseaux');
T['G2-823'][5] = V(false, 'Une fois la haie plantée, le travail est fini.');
T['G2-823'][7] = V(false, 'On ouvre le nichoir pour voir les petits.');
T['G2-823'][2] = Q('Planter une haie : qui peut le faire ?', 'toute l\'école ensemble | un élève tout seul | la maîtresse toute seule', '@haieproche');
T['G2-348'][2] = Q('Un journal, un cahier, un carton, une canette : lequel n\'est pas de la même matière ?', 'la canette | le cahier | le journal');
T['G2-693'][5] = V(false, 'Un goûter emballé un par un fait moins de déchets.');
T['G2-693'][7] = V(false, 'Un emballage qui se recycle n\'est pas un déchet.');
T['G2-595'][5] = V(false, 'À l\'ombre, un glaçon ne fond pas.');
T['G2-596'][7] = V(false, 'Un liquide garde sa forme.');
T['G2-597'][3] = Q('La bûche a brûlé. Que reste-t-il ?', 'de la cendre | du bois plus petit | la même bûche');
T['G2-691'][5] = V(false, 'Quand le sucre se dissout, il n\'y en a plus dans l\'eau.');
T['G2-072'][5] = V(false, 'La bougie a besoin d\'électricité.');
T['G2-073'][4] = V(true, 'On ne touche jamais une prise avec les mains mouillées.');
T['G3-723'][2] = Q('L\'interrupteur est fermé. Que fait l\'ampoule ?', 'elle brille | elle reste éteinte | elle clignote', '@ci-fermeint-e');
T['G2-074'][4] = V(true, 'Tous les métaux laissent passer le courant.');
T['G2-074'][3] = Q('Pourquoi y a-t-il du plastique autour du fil électrique ?', 'pour nous protéger | pour que le courant passe mieux | pour le rendre lourd');
T['G2-699'][6] = V(true, 'L\'outil retourne toujours à sa place après le travail.');
T['G2-699'][1] = Q('Ton camarade veut les ciseaux. Comment les donnes-tu ?', 'fermés, les anneaux vers lui | ouverts, les pointes vers lui | fermés, les pointes vers lui');
T['G2-699'][2] = Q('Que met-on avant de scier ?', 'des lunettes | des gants de laine | un casque de vélo');
T['G2-699'][3] = Q('Le manche du marteau bouge. Que fais-tu ?', 'je préviens l\'adulte | je tape doucement | je le recolle');
T['G2-702'][4] = V(true, 'On suit toutes les étapes, dans l\'ordre.');
T['G2-702'][0] = Q('Que lit-on avant de commencer un montage ?', 'la liste du matériel | la dernière étape | seulement le titre');
T['G2-702'][2] = Q('Qui perce le trou dans le carton ?', 'l\'adulte | le plus rapide | l\'élève le plus soigneux');
T['G2-505'][5] = V(false, 'Quand une flèche est fausse, on efface tout le programme.');
T['G2-505'][1] = Q('Le robot sort du chemin à la deuxième flèche. Où est l\'erreur ?', 'à la deuxième flèche | à la première flèche | à la dernière flèche');
T['G2-505'][2] = Q('J\'ai changé une flèche. Que fait-on ensuite ?', 'on essaie de nouveau | on efface les autres | on change le but');
T['G2-363'][5] = V(false, 'Dans la salade, on mange la racine.');
T['G2-363'][7] = V(false, 'Toutes les parties d\'une plante se mangent.');
T['G2-696'][4] = V(true, 'On se lave toujours les mains après avoir touché des plantes.');
T['G2-696'][5] = V(false, 'Une jolie fleur ne peut pas être dangereuse.');
T['G1-206'][5] = V(false, 'Les gros animaux sont des carnivores.');
T['G1-206'][7] = V(false, 'Un carnivore mange surtout de l\'herbe.');
T['G2-857'][1] = Q('Ce rapace a un bec crochu et pointu. Que mange-t-il ?', 'de la viande | du nectar | des graines');
T['G1-360'][5] = V(false, 'On sent le chaud avec les mains, pas avec le reste du corps.');
T['G2-068'][5] = V(false, 'Les animaux peuvent vivre sans les plantes.');
T['G2-601'][1] = Q('Que boit l\'abeille dans la fleur ?', 'du nectar | du miel | de l\'eau', '@abe1');
T['G2-601'][2] = Q('Le pollen est tombé sur la fleur. Que peut-elle former ?', 'un fruit | une racine | une feuille');
T['G2-380'][7] = V(false, 'L\'ours polaire vivrait bien dans le désert.');
T['G2-380'][1] = Q('Le renard polaire est blanc en hiver. À quoi cela sert-il ?', 'à se cacher dans la neige | à courir plus vite | à nager vite');
T['G2-080'][7] = V(false, 'Un enfant distrait le fait exprès.');
T['G2-080'][1] = Q('Qu\'est-ce qui aide à se concentrer ?', 'une bonne nuit de sommeil | la télévision allumée | un ventre vide');
T['G2-079'][7] = V(false, 'Les frites comptent comme un légume.');
T['G2-079'][3] = Q('Sur combien de temps équilibre-t-on les repas ?', 'sur la semaine | sur un seul plat | sur un seul repas');
T['G2-800'][4] = V(true, 'Il y a des vaccins obligatoires pour tous les enfants.');
T['G2-800'][2] = Q('À quoi sert un vaccin ?', 'à préparer le corps à se défendre | à soigner celui qui est déjà malade | à remplacer le savon');
T['G2-800'][3] = Q('Où le médecin note-t-il les vaccins ?', 'dans le carnet de santé | dans le cahier de textes | sur la carte Vitale');
T['G2-612'][5] = V(false, 'À l\'ombre, on n\'a pas besoin de boire.');
T['G2-379'][5] = V(false, 'Regarder un match fait travailler les muscles.');
T['G2-379'][7] = V(false, 'Des mains qui ont l\'air propres n\'ont pas de microbes.');
T['G2-379'][0] = Q('Pourquoi bouge-t-on chaque jour ?', 'pour avoir des muscles forts | pour manger moins | pour grandir plus vite');
T['G2-379'][1] = Q('Pourquoi se lave-t-on les mains ?', 'pour enlever les microbes | pour les réchauffer | pour les refroidir');
T['G2-379'][2] = Q('Pourquoi dort-on assez ?', 'pour que le corps se repose | pour avoir faim le matin | pour garder la peau propre');

/* ================================================================ histoire, géographie, EMC */
require('./_fr-world-2-checks-data-soc.js')({ T, V, P, Q, add });

/* ================================================================ les parties que l'enseignant observe */
const WRITE = {
  'G2-682': [{ id: 'mouchoir', prompt: 'Montre que le verre n\'est pas vide. Tu as un verre, un mouchoir en papier et une bassine d\'eau. Explique ce qui se passe.' }, { id: 'bouchon', prompt: 'Fais descendre le bouchon au fond de l\'eau avec le verre, sans le toucher. Explique ce qui se passe.' }],
  'G2-075': [{ id: 'interrupteur', prompt: 'Avec la pile plate, l\'ampoule, l\'interrupteur et les fils, fais briller l\'ampoule, puis éteins-la.' }, { id: 'panne', prompt: 'Ce montage ne marche pas. Trouve la panne, répare, puis allume et éteins l\'ampoule.' }],
  'G2-076': [{ id: 'haricot', prompt: 'Observe la plantule de haricot. Dessine-la et écris les légendes.' }, { id: 'lentille', prompt: 'Observe la plantule de lentille. Dessine-la et écris les légendes.' }],
  'G2-078': [{ id: 'aller', prompt: 'Écris le programme qui mène le robot jusqu\'à la gomme. Essaie-le, puis corrige-le si besoin.' }, { id: 'retour', prompt: 'Écris le programme qui mène le robot jusqu\'au crayon. Essaie-le, puis corrige-le si besoin.' }],
  'G3-790': [{ id: 'jeu', prompt: 'La classe a une demi-heure : jouer dehors ou finir la fresque ? Choisis, donne ta raison, puis écoute celle d\'un camarade.' }, { id: 'livre', prompt: 'La classe achète une seule chose pour la bibliothèque : un album ou un documentaire ? Choisis, donne ta raison, puis écoute celle d\'un camarade.' }],
  'G2-085': [{ id: 'couplet', prompt: 'Chante ou dis le début du premier couplet. Explique ensuite un mot difficile.' }, { id: 'refrain', prompt: 'Chante ou dis le refrain. Explique ensuite un mot difficile.' }],
  'G2-686': [{ id: 'chute', prompt: 'Papi est tombé dans l\'escalier et ne répond plus. Tu es seul avec lui. Joue ton appel.' }, { id: 'fumee', prompt: 'De la fumée sort de la fenêtre du voisin. Il n\'y a pas d\'adulte près de toi. Joue ton appel.' }],
  'G2-588': [{ id: 'montagne', prompt: 'Construis un paysage avec une montagne, une plaine et une rivière. Montre ton paysage et nomme chaque relief.' }, { id: 'plateau', prompt: 'Construis un paysage avec un plateau, une vallée et une rivière. Montre ton paysage et nomme chaque relief.' }],
};
module.exports = { T, WRITE };

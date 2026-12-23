'use strict';
// Teacher texts of the French CE1, sciences, units 5 to 7 (2026-12-22, batch fr-units-world-2): title, objective, what the class does
// (« Séance 1 … Séance 2 … » where the lesson has two) and the note.
module.exports = { loc: 'fr', points: {
// 5. Fondre, geler (semaines 15 à 17)
'2:ice-melt-fastest#ou-le-glacon-fond-il': {
  title: `Où le glaçon fond-il le plus vite ? Je mesure le temps`,
  objective: `Les élèves comparent la fonte de glaçons pareils à plusieurs endroits et concluent sur le rôle de la chaleur.`,
  routine: `Séance 1 : un concours de lenteur. Quatre glaçons du même bac, quatre assiettes identiques, quatre endroits choisis par la classe : près du radiateur, sur la table, au réfrigérateur de la salle des maîtres, sur le rebord de la fenêtre. Chaque groupe parie sur le dernier à fondre. On regarde toutes les dix minutes, un élève dessine, un autre note l'heure. Pendant l'attente, la fiche montre le relevé d'une autre classe, à lire ligne par ligne. Séance 2 : le tableau est complet. Rangez les endroits du plus rapide au plus lent, puis prenez la température de chacun. Le rapport saute aux yeux. Reste l'écharpe : si l'on emmitoufle un glaçon, fond-il plus vite ?`,
  note: { mistake: `« L'écharpe chauffe, donc il fondra tout de suite. » Elle ne chauffe rien, elle ralentit la chaleur qui arrive de la pièce.`,
    words: `« Qu'est-ce qui était pareil pour les quatre glaçons ? » « Entier, à moitié fondu, fondu : lequel de ces mots ? »`,
    watch: `En janvier, le glaçon posé dehors peut tenir toute la journée : votre ordre ne sera pas celui de la fiche, et c'est l'occasion de regarder la température. Démarrez en début de matinée. Des assiettes de même matière, sinon c'est l'assiette qui gagne la course.` } },
'2:melt-freeze-back#fondre-puis-geler': {
  title: `Fondre, puis geler : la fusion et la solidification`,
  objective: `Les élèves nomment fusion et solidification et disent à quelle température l'eau gèle.`,
  routine: `Un carré de chocolat dans un sachet fermé, serré entre les mains : trente secondes plus tard, il s'étale. On pose le sachet au froid, il redevient dur. Deux flèches au tableau, dans un sens et dans l'autre ; de solide à liquide, de liquide à solide. Donnez alors les mots des scientifiques, fusion et solidification, et faites-les vivre avec les bras : les élèves debout et serrés sont la glace, ils se relâchent et se promènent quand elle fond, ils se resserrent quand vous annoncez zéro degré. Sur la fiche, une seule question par phrase : qu'est-ce que c'était avant, qu'est-ce que c'est après ?`,
  note: { mistake: `Le beurre et la cire « deviennent de l'eau » en fondant. Ils deviennent liquides, et restent du beurre et de la cire.`,
    words: `« Avant, il était… ; maintenant, il est… » « Fusion comme fondre, solidification comme solide. »`,
    watch: `Zéro degré, c'est pour l'eau. Le chocolat fond déjà dans la main, vers trente degrés. La cire et le bain-marie restent entre vos mains. Si la semaine est froide, faites suivre la flaque de la cour avec le thermomètre : la fiche difficile en raconte une, la vôtre sera plus intéressante. La fiche difficile finit par une question ouverte sur le trottoir gelé : le sable empêche de glisser, le sel fait fondre la glace.` } },
'2:freeze-and-weigh#meme-masse-plus-de-place': {
  title: `L'eau qui gèle : la même masse, plus de place`,
  objective: `Les élèves pèsent avec une balance, comparent des masses et constatent que l'eau gelée pèse autant mais prend plus de place.`,
  routine: `Séance 1 : une balance par groupe et trois flacons souples remplis à des hauteurs différentes. On soupèse, on range du plus léger au plus lourd, puis la balance tranche et l'on écrit les masses en grammes. Le flacon rempli aux trois quarts est choisi pour la suite : bouchon fermé, un trait rouge au niveau de l'eau, sa masse au tableau. Après une nuit au congélateur, sera-t-il plus lourd, plus léger, aussi lourd ? Chacun coche sa prévision au stylo. Séance 2 : essuyez le givre, reposez-le sur la balance. Le nombre n'a pas bougé. Et le trait ? La glace le dépasse. Deux mots à ne plus mélanger : la masse, la place. La fiche reprend les deux mesures d'une classe.`,
  note: { mistake: `La glace serait plus lourde « parce qu'elle est dure », ou plus légère « parce qu'elle flotte ». Le haut du flacon bombé fait dire qu'il y a plus d'eau.`,
    words: `« Est-ce que quelque chose est entré dans le flacon ? » « Même masse, plus de place. »`,
    watch: `Jamais de bouteille en verre, jamais remplie jusqu'en haut : elle éclaterait. Si la balance affiche deux ou trois grammes de trop, c'est le givre resté sur le plastique, recommencez avec un torchon sec. L'essai demande une nuit : commencez un jour suivi d'un jour de classe.` } },
'2:changes-cannot-undo#revenir-en-arriere': {
  title: `Retour en arrière ? Le beurre, l'œuf, le pain`,
  objective: `Les élèves distinguent les changements que l'on peut annuler et ceux qui sont définitifs.`,
  routine: `Avant la récréation, placez au réfrigérateur deux assiettes : du beurre fondu et une tranche de pain grillé. « Au retour, tout sera comme avant ? » Les mains se lèvent, les avis s'écrivent. Au retour, le beurre est dur, le pain est grillé et froid. Pourquoi l'un et pas l'autre ? La classe cherche une façon de retrouver le début pour chaque cas : pour l'eau gelée, on attend ; pour l'œuf au plat, personne n'a d'idée, même la plus folle. La règle s'invente à ce moment-là. Sur la fiche, les élèves posent la même question à chaque ligne et disent ce qu'ils feraient.`,
  note: { mistake: `Froid égale retour en arrière : l'œuf cuit mis au frigo redeviendrait cru. D'autres affirment qu'un gâteau écrasé peut redevenir de la pâte.`,
    words: `« Que faudrait-il faire pour retrouver le début ? » « Fondre et geler, oui. Cuire et brûler, non. »`,
    watch: `Ne brûlez du papier que si vous y tenez, seule ou seul, au-dessus d'un évier, les élèves assis à distance. Le mot « réversible » amuse les curieux et n'est pas exigé. Attention à la glace refondue puis recongelée : elle durcit, oui, mais on ne la mange plus.` } },
'2:dissolving#qui-se-dissout': {
  title: `Sucre, sel, sable, huile : qui se dissout dans l'eau ?`,
  objective: `Les élèves testent plusieurs matières dans l'eau et disent lesquelles se dissolvent, tombent au fond ou restent au-dessus.`,
  routine: `Cinq verres transparents, cinq cuillères et un protocole que les élèves répètent en chœur : une cuillerée, de l'eau tiède, vingt tours, on attend deux minutes. Sel, sable, sucre, riz, huile. Un groupe par verre, puis les verres font le tour des tables, et chaque table écrit ce qu'elle voit avant d'écrire ce qu'elle pense. L'eau est claire, mais le sel est-il parti ? Un malin propose de goûter : non, en sciences on ne goûte pas. Alors, comment le prouver ? La balance le dira, c'est l'histoire de la fiche difficile. Les autres trient les phrases du carnet de la classe.`,
  note: { mistake: `« Le sucre a fondu. » Le mot de tous les jours, mais fondre demande de la chaleur. Et l'on croit que ce qu'on ne voit plus n'existe plus.`,
    words: `« Il se dissout : on ne le voit plus, il est encore là. » « Où est-il, au fond, au-dessus, partout ? »`,
    watch: `L'eau tiède va plus vite que la froide, prenez la même pour tous. Un fond de sucre au bas du verre veut dire trop de sucre ou pas assez de tours. L'huile ne se verse pas dans l'évier. Laissez le verre d'eau salée sur le radiateur : dans quelques jours, un dépôt blanc répondra à la question.` } },
// 6. Le circuit électrique (semaines 18 à 20)
'2:with-or-without-electricity#avec-ou-sans-electricite': {
  title: `Avec ou sans électricité : qu'est-ce que ça change ?`,
  objective: `Les élèves comparent deux objets qui répondent au même besoin et disent ce que l'électricité apporte et ce qu'elle demande.`,
  routine: `Deux saladiers, deux crèmes liquides bien froides, un fouet à main, un batteur que vous tenez. Top départ. La classe chronomètre ; le bras du fouet fatigue et l'on se relaie. Quel objet gagne ? Et si le courant est coupé ? On fait la liste des deux côtés, plus vite et moins fatigant d'un côté, marche partout et ne coûte rien de l'autre. Les élèves cherchent ensuite des couples dans leur maison : le balai et l'aspirateur, le vélo et le vélo à assistance. La fiche les relie, puis demande ce que change une panne.`,
  note: { mistake: `Un objet qui n'est pas branché n'aurait pas d'électricité : l'ordinateur portable et la lampe de poche sont rangés du mauvais côté.`,
    words: `« À quoi servent-ils tous les deux ? » « Que se passe-t-il pour lui pendant une panne ? »`,
    watch: `L'électricité n'est ni la gentille ni la méchante de l'histoire : elle rend service et elle se consomme. Le batteur est dans vos mains, loin de l'eau, débranché avant qu'on touche aux fouets. Allergie au lait dans la classe : prenez de l'eau savonneuse, la mousse monte aussi bien.` } },
'2:battery-or-socket#pile-ou-prise': {
  title: `Pile, batterie ou prise de courant ?`,
  objective: `Les élèves disent d'où un appareil reçoit son courant et savent que les expériences se font avec une pile.`,
  routine: `Une télécommande, une lampe de poche, un réveil, un vieux téléphone sans carte, qui reste fermé : les élèves ouvrent les autres objets, trouvent les piles, regardent dans quel sens elles sont placées. Que fait-on quand la télécommande est muette ? On change la pile. Et le téléphone ? On le recharge. Et le grille-pain ? Il lui faut la prise. Trois colonnes se remplissent, chacun vient y accrocher le dessin d'un appareil de chez lui. Vous écrivez alors deux nombres côte à côte, 4,5 volts et 230 volts, et la règle qui va avec : nos expériences se font avec une pile, jamais avec la prise.`,
  note: { mistake: `La batterie du téléphone devient « une prise », car on la recharge au mur. Une pile usée part à la poubelle ordinaire.`,
    words: `« Vide, on la change ou on la recharge ? » « 230 volts, c'est assez pour tuer. »`,
    watch: `Aucune pile bouton dans la boîte de la classe : avalée, elle brûle la gorge en deux heures, et l'on appelle le 15 ou le 112 sans attendre. Certains appareils existent en deux versions ; si un élève en discute, donnez-lui raison et parlez de celui de l'image. Le bac de collecte est souvent à l'entrée du supermarché.` } },
'3:electric-circuit#l-ampoule-s-allume-t-elle': {
  title: `L'ampoule s'allume-t-elle ? Circuit ouvert, circuit fermé`,
  objective: `Les élèves allument une ampoule, ajoutent un interrupteur et expliquent pourquoi un circuit est ouvert ou fermé.`,
  routine: `Séance 1 : une pile plate, une ampoule, rien d'autre et aucune explication. « Allumez-la. » Cinq minutes de tâtonnement, un premier cri de joie, puis les voisins comprennent. Chacun dessine ce qui a marché, et un essai qui n'a pas marché. Où la lame touche-t-elle ? Le bas de l'ampoule, le plot, et le côté, le culot. Séance 2 : deux fils et un support entrent en jeu, puis un interrupteur. On suit la boucle du doigt : je pars d'une lame, je passe par l'ampoule, je reviens à l'autre lame. Le doigt est bloqué ? Le circuit est ouvert. La fiche montre des montages éteints, à juger avant de les construire pour vérifier.`,
  note: { mistake: `Un seul fil suffirait, comme le câble de la lampe de chevet. On pose aussi les deux fils sur la même lame.`,
    words: `« Ton doigt peut-il revenir à la pile ? » « Fermé, le courant passe ; ouvert, il s'arrête. »`,
    watch: `« Fermer » pour allumer choque l'oreille : pensez au portail d'un circuit de train, les rails doivent se toucher. On ne relie jamais les deux lames entre elles par un fil, il chauffe et la pile meurt. Testez ampoules et piles la veille. Une ampoule dévissée d'un quart de tour fait une excellente panne à offrir au groupe pressé.` } },
'2:conductor-or-insulator#conducteur-ou-isolant': {
  title: `Conducteur ou isolant ? Je teste`,
  objective: `Les élèves testent des objets dans un circuit et trouvent que les métaux laissent passer le courant.`,
  routine: `Le circuit de la dernière fois est coupé en deux, une pince libre à chaque bout. D'abord, faites se toucher les pinces : l'ampoule brille, le testeur marche. Chaque groupe reçoit huit objets : clé, trombone, règle, morceau de bois, laine, papier d'aluminium, gomme, pièce de monnaie. On prévoit tout au crayon, oui ou non, avant le premier essai. Puis on teste, et les prévisions fausses sont les plus commentées. Deux tas se forment sur la table. Qu'ont-ils en commun, ceux qui font briller l'ampoule ? La fiche demande la règle, elle est déjà sur la table.`,
  note: { mistake: `« Ça conduit parce que c'est dur » ou « parce que ça brille ». La règle en plastique est dure, un papier cadeau peut briller, et l'ampoule reste éteinte.`,
    words: `« En quelle matière est-il ? » « Conducteur, le courant passe ; isolant, il ne passe pas. »`,
    watch: `Une clé peinte ou vernie ne donne rien : grattez un coin, ou choisissez-la brute. La mine d'un crayon laisse passer un peu de courant, l'ampoule brille parfois faiblement : gardez-la pour la fin. Rappelez pourquoi l'eau et les mains mouillées sont dangereuses avec une prise, alors que nos montages sont sans risque.` } },
'2:light-up-a-model#le-lampadaire-de-la-maquette': {
  title: `Le lampadaire de la maquette : je suis le schéma`,
  objective: `Les élèves lisent un schéma, montent un lampadaire avec un interrupteur et vérifient qu'il fait ce qu'on lui demande.`,
  routine: `Séance 1 : une rue en carton est posée au fond de la classe, sans lumière. Commande de la mairie : un lampadaire qui s'allume, s'éteint et tient debout. On lit le schéma en silence, puis chaque groupe vient chercher ce qu'il faut, en le nommant : le socle, le tube, l'ampoule et son support, deux fils et un troisième, l'interrupteur, la pile. Rien ne se colle encore : le circuit s'essaie à plat. Séance 2 : on monte, on glisse les fils dans le tube, on place l'interrupteur loin du pied. Puis vient l'essai, ligne après ligne : s'allume, s'éteint, tient debout. Une case vide ? On cherche, on répare, on recommence. En fin de journée, rideaux tirés, la rue s'éclaire.`,
  note: { mistake: `L'interrupteur est posé à côté du circuit, sans être dans la boucle : la lampe reste allumée quoi qu'on fasse. Le socle est oublié jusqu'à la chute.`,
    words: `« Que doit-il savoir faire, ce lampadaire ? » « Avant de tout défaire, qu'est-ce que tu vérifies en premier ? »`,
    watch: `Trois élèves par lampadaire, une barquette par groupe, les vis comptées. Pile plate de 4,5 volts, ampoule qui lui convient. Percez les socles vous-même. Un interrupteur se fabrique très bien avec deux attaches parisiennes et un trombone, et l'on voit alors comment il ferme la boucle.` } },
'3:electricity-safety#les-dangers-de-l-electricite': {
  title: `Les dangers de l'électricité à la maison`,
  objective: `Les élèves repèrent un danger électrique, expliquent pourquoi c'en est un et disent quoi faire.`,
  routine: `Commencez par ce qu'ils ont appris : le métal conduit, l'eau du robinet aussi, notre corps aussi. Que se passe-t-il donc si l'on glisse un trombone dans une prise ? Laissez-les finir la phrase eux-mêmes. Puis promenez-les dans la cuisine dessinée au tableau : la multiprise qui déborde, le fil dénudé du grille-pain, le poste de radio au bord de l'évier. À chaque danger, son explication ; la fiche les relie. On termine par un jeu de rôle bref : quelqu'un est tombé près d'un appareil. Je ne touche pas, j'appelle un adulte, il coupe le courant, on fait le 15 ou le 112.`,
  note: { mistake: `Vouloir tirer la personne par la main, ce que ferait un bon camarade. Il serait électrisé à son tour. Ou réparer le fil soi-même avec du ruban adhésif.`,
    words: `« Je ne la touche pas, et je vais chercher de l'aide. » « Pourquoi l'eau rend-elle la prise plus dangereuse ? »`,
    watch: `Aucune situation dangereuse n'est montrée en vrai, pas même « pour rire ». Certains voudront vérifier la multiprise de la maison : qu'ils la montrent à un adulte sans la débrancher. Chez soi, les fils abîmés viennent parfois d'un logement en mauvais état ; ne faites pas raconter sa cuisine à un enfant.` } },
// 7. Objets, montages et robot (semaines 21 à 23)
'2:parts-of-an-object#le-casque-et-le-manteau': {
  title: `Le casque, le manteau : chaque partie a son rôle`,
  objective: `Les élèves nomment les parties d'un objet, leur matière et leur rôle.`,
  routine: `Un casque de vélo au milieu du cercle. Il passe de main en main, et chacun ajoute une chose que personne n'a dite : c'est léger, il y a des trous, ça fait clic. Puis vous posez la question qui fait réfléchir : et si on enlevait la sangle ? Et la mousse ? Pour chaque partie disparue, la classe raconte l'accident ou l'ennui qui suit. C'est ainsi que le rôle se trouve. Au tableau, trois colonnes, la partie, sa matière, son rôle, et la fiche reprend les mêmes. Le manteau du portemanteau sert de deuxième exemple au groupe qui va lentement : on peut l'ouvrir, le retourner, tirer la fermeture.`,
  note: { mistake: `La coque dure protégerait la tête à elle seule. C'est la mousse qui amortit, en s'écrasant. Pour la matière, on répond « bleu » ou « doux ».`,
    words: `« Et si elle n'était pas là ? » « En quoi est-elle faite, et pourquoi pas en verre ? »`,
    watch: `Un casque qui a reçu un choc se remplace, même intact en apparence. Il est obligatoire à vélo avant douze ans, sur son vélo ou derrière un adulte : la phrase mérite d'être écrite dans le cahier de liaison. Apportez un casque de votre maison, pas celui d'un élève, on n'échange pas les casques à cause des poux.` } },
'2:best-material#le-bon-materiau': {
  title: `Le bon matériau pour le bon objet : est-ce imperméable ?`,
  objective: `Les élèves testent des matériaux avec des gouttes d'eau, lisent un graphique et choisissent le matériau qui convient.`,
  routine: `Séance 1 : on part en classe découverte et il pleut : dans quoi couper le chapeau ? Un morceau de coton, de laine, de papier, de toile cirée, tendu chacun sur un verre par un élastique. Une goutte, deux gouttes, on compte à voix haute, on s'arrête à dix. Le papier cède très vite. Sous la toile cirée, toujours rien. Séance 2 : une barre par matériau, la hauteur donne le nombre de gouttes ; la classe trace son graphique et le compare à celui de la fiche. Vient alors la question à l'envers : un torchon, doit-il être imperméable ? Un pneu, une vitre, une écharpe ? On dit d'abord ce qu'il faut, ensuite la matière.`,
  note: { mistake: `La plus haute barre serait « la plus mouillée ». Et l'imperméable passe pour le meilleur matériau en toute occasion, même pour une serviette de bain.`,
    words: `« Il faut que ce soit…, donc je choisis… » « Dix gouttes et toujours sec : que dit la barre ? »`,
    watch: `Mêmes verres, mêmes pipettes, même hauteur de goutte, sinon la comparaison ne vaut rien. Vos nombres seront différents : une laine serrée tient plus longtemps qu'un tricot lâche. Des chutes de tissu, un vieux parapluie et une nappe font tout le matériel ; demandez-les aux familles une semaine avant.` } },
'2:tool-safety#bien-utiliser-les-outils': {
  title: `Bien utiliser les outils, sans se blesser`,
  objective: `Les élèves choisissent l'outil qui convient et connaissent le geste sûr pour le tenir, le passer et le poser.`,
  routine: `Un marteau, une scie, un tournevis, une pince, des ciseaux, sous un torchon. Vous en découvrez un seul. Son nom ? Sa partie dangereuse ? Où va l'autre main ? Un élève mime le geste avec un crayon, la classe corrige, et l'outil retourne sous le torchon avant que le suivant n'apparaisse. L'atelier se fait ensuite par quatre avec un adulte : visser deux tours, tenir une pince, scier un trait dans du bois serré à l'étau. Les autres trient sur la fiche les bons gestes et les gestes dangereux. À la fin, cinq règles choisies, écrites avec « je », pour le coin bricolage.`,
  note: { mistake: `On regarde l'outil et on oublie l'autre main, celle qui tient le bois tout près de la lame. Les ciseaux se passent encore pointe en avant.`,
    words: `« Où est ton autre main ? » « Je les tends fermés, par les lames, et j'attends que tu les tiennes. »`,
    watch: `Comptez les outils avant et après, à voix haute, avec un élève témoin. Lunettes pour scier, cheveux attachés, écharpe enlevée. Sans deuxième adulte, gardez le tournevis et la pince pour cette fois ; la scie attendra. Filles et garçons vissent aussi bien : veillez à qui prend la parole et à qui prend l'outil.` } },
'2:build-to-plan#suivre-un-schema-de-montage': {
  title: `Suivre un schéma de montage : la carte du poisson qui saute`,
  objective: `Les élèves lisent un schéma étape par étape, fabriquent une carte à levier et retrouvent l'étape oubliée quand elle ne marche pas.`,
  routine: `Séance 1 : montrez la carte terminée, baissez la bande, le poisson saute. Une fois, deux fois, puis elle disparaît dans votre tiroir. Il reste le schéma. Que faut-il sur la table ? On coche le matériel, on le pose, et l'on ne coupe rien avant d'avoir lu toutes les étapes. Que veut dire la flèche rouge ? Séance 2 : fabrication à deux, l'un lit l'étape, l'autre la fait, on échange. Vous passez percer les trous. Ça coince ? C'est la meilleure partie de l'heure : à quelle étape faut-il revenir ? Vous avez aussi préparé une carte en panne par table, que les plus rapides doivent soigner.`,
  note: { mistake: `On découpe d'abord, on lit ensuite, et la bande est trop courte. L'attache est serrée si fort que plus rien ne tourne.`,
    words: `« À quelle étape es-tu ? Montre-la-moi. » « Quand tu baisses ce bout, que fait l'autre ? »`,
    watch: `Un support sous le carton pour percer, et c'est vous qui percez. Le mot « levier » peut venir de vous, il n'est pas à retenir. Laissez le choix de l'animal : un oiseau, une grenouille, un bateau sur la vague font aussi bien qu'un poisson. Les cartes partent à la maison, ou chez les correspondants.` } },
'2:program-a-path#avance-pivote': {
  title: `Avance, pivote : je programme le robot`,
  objective: `Les élèves lisent, puis écrivent un programme de déplacement et le font exécuter par un robot ou par un camarade.`,
  routine: `Séance 1 : dans la cour, un quadrillage à la craie. Un élève met un carton sur la tête, il est le robot, et il ne comprend que trois mots : avance, pivote à droite, pivote à gauche. Conduisez-le jusqu'au ballon. Pivoter, est-ce changer de case ? Non, on tourne sur place, et beaucoup le découvrent en se cognant. Séance 2 : si l'école prête un robot de sol, chaque groupe écrit son programme sur une bande, le saisit, appuie, et regarde où il s'arrête. Sinon, un jeton avec une pointe sur la grille fait le même travail. Sur la fiche, le robot repart toujours de sa case, et l'on place une instruction dans chaque case vide.`,
  note: { mistake: `La droite du robot est confondue avec la droite de la feuille dès qu'il regarde vers le bas. « Pivote » est compris comme « tourne et avance ».`,
    words: `« Mets-toi à la place du robot : où est ta droite ? » « Il a fait exactement ce que tu as écrit. »`,
    watch: `Autorisez à tourner la feuille, c'est une aide honnête. Plusieurs programmes peuvent mener au même endroit, vérifiez en les jouant. Celui qui joue le robot ne corrige rien, même s'il voit le mur arriver. Un programme faux n'est pas une mauvaise note : on cherche l'instruction, on la change, on relance.` } },
'1:map-key#le-programme-a-corriger': {
  title: `Le programme à corriger : trouver la flèche fausse`,
  objective: `Les élèves exécutent un programme pas à pas, repèrent la flèche fausse et la remplacent.`,
  routine: `Au tableau, un quadrillage, un drapeau, une étoile et une suite de flèches. Un élève avance l'aimant, la classe lit les flèches à voix haute. Arrivé à la fin, l'aimant est à côté de l'étoile. Qui a triché ? Personne : une flèche est fausse. Laquelle ? Il ne suffit pas de voir que l'arrivée est mauvaise, il faut repartir du drapeau et s'arrêter au moment où le chemin s'éloigne. Sur la fiche, attention, le code a changé depuis le robot : ici, chaque flèche est un pas dans sa direction, sans pivoter. On entoure la mauvaise, on dessine la bonne dessous, et l'on rejoue tout le chemin pour vérifier.`,
  note: { mistake: `La dernière flèche est accusée, parce que c'est là que l'erreur se voit. Ou bien on corrige trois flèches quand une seule suffit.`,
    words: `« Rejoue depuis le drapeau. À quel pas quittes-tu le bon chemin ? » « Une seule flèche. »`,
    watch: `Faites dire la différence entre les deux codes avant de distribuer, sinon la moitié de la classe fera pivoter les flèches. Un pion ou une gomme sur la grille aide plus qu'un long discours. La bande de flèches projetée permet de jouer un programme devant tous et de changer une flèche d'un geste.` } },
} };

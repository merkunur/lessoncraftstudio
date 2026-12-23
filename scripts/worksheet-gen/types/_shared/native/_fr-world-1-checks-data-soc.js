/** _fr-world-1-checks-data-soc.js: the questions on time, space and living together (see _fr-world-1-checks-data.js). */
'use strict';
module.exports = ({ add, V, P, Q }) => {
/* 1 devenir élève (semaines 1 à 3) */
add('G1-653',
  P('Où parle-t-on tout bas ?', 'P:bibliotek=(la bibliothèque) | k:leker=(la cour) | P:lunch=(la cantine)'),
  P('Où peut-on courir ?', 'k:leker=(la cour) | P:bibliotek=(la bibliothèque) | c:handupp=(la classe)'),
  P('Que fait-on dans la rue ?', 'k:handvuxen=(on donne la main) | k:springer=(on court sur la route)'),
  P('Que fait-on avant d\'aller à la cantine ?', 'k:tvatta=(on se lave les mains) | k:kastar=(on jette un livre) | k:knuffar=(on pousse)'),
  V(true, 'Une règle sert à protéger tout le monde.'), V(false, 'On court dans l\'escalier.'), V(true, 'À la bibliothèque, on chuchote.'), V(false, 'À la cantine, on crie pour se faire entendre.'));
add('G1-082',
  P('Qui prépare le repas ?', '!cantine=(le cuisinier) | !prof=(le professeur) | !directrice=(la directrice)'),
  P('Qui apprend à lire aux élèves ?', '!prof=(le professeur) | !entretien=(l\'agent d\'entretien) | !cantine=(le cuisinier)'),
  P('Qui nettoie la classe ?', '!entretien=(l\'agent d\'entretien) | !infirmier=(l\'infirmier) | !directrice=(la directrice)'),
  P('Qui soigne et parle de la santé ?', '!infirmier=(l\'infirmier) | !cantine=(le cuisinier) | !prof=(le professeur)'),
  V(true, 'On dit bonjour aux adultes de l\'école.'), V(false, 'Seule la maîtresse peut m\'aider.'), V(true, 'La directrice ou le directeur s\'occupe de toute l\'école.'), V(false, 'Le cuisinier corrige les cahiers.'));
add('G1-081',
  P('Pour être écouté, que doit faire la classe ?', 'c:handupp=(lever la main et écouter) | k:skrattar=(se moquer) | k:kastar=(jeter un livre)'),
  P('Quel élève respecte les autres ?', 'k:delar=(il partage les feutres) | k:skrattar=(il se moque) | k:river=(il casse la tour)'),
  P('Quelle image montre le droit d\'apprendre ?', 'su/recht-bildung=(j\'apprends à lire) | k:sover=(je dors) | k:knuffar=(on pousse)'),
  P('Tout le monde a le droit d\'être en sécurité. Que fait-on ?', 'k:hjalpupp=(j\'aide à se relever) | k:slar=(je frappe) | k:knuffar=(je pousse)'),
  V(true, 'J\'ai le droit de me tromper.'), V(false, 'Un élève puni n\'a plus le droit d\'apprendre.'), V(true, 'Les droits des autres comptent autant que les miens.'), V(false, 'Les grands ont plus de droits que les petits.'));
add('G1-654',
  P('Qui rend service à la classe ?', '!arrose=(il arrose la plante) | k:river=(il casse la tour) | k:tarallt=(il garde tout)'),
  P('Des livres sont par terre. Que fait-on ?', '!range=(on range) | k:kastar=(on jette) | k:skrattar=(on rit)'),
  P('Un camarade est tombé. Que fait-on ?', 'k:hjalpupp=(on l\'aide) | k:skrattar=(on se moque) | k:tarmossan=(on prend son bonnet)'),
  P('Qui distribue les feuilles ?', '!distribue=(il distribue) | !arrose=(il arrose) | !range=(il range)'),
  V(true, 'Filles et garçons font tous les services.'), V(false, 'On rend service pour avoir un cadeau.'), V(true, 'Avant d\'aider, je demande toujours : tu veux de l\'aide ?'), V(false, 'Ranger la classe, c\'est seulement le travail de la maîtresse.'));
add('K-870',
  P('Que fait-on en premier ?', 'P:t1=(je construis) | P:t2=(la tour tombe) | P:t4=(la tour tient)'),
  P('La tour est tombée. Que fait-on ensuite ?', 'P:t3=(je cherche une autre idée) | k:river=(je casse tout)', 'P:t2'),
  V(true, 'Je peux dire : je n\'y arrive pas encore.'), V(false, 'Celui qui se trompe est nul.'), V(true, 'Une erreur montre ce qu\'il faut changer.'), V(false, 'Quand je me trompe, je cache ma feuille.'), V(true, 'Les adultes se trompent aussi.'), V(false, 'On réussit toujours du premier coup.'));

/* 2 ma classe, mon école (semaines 4 à 7) */
add('G1-852',
  P('Le tableau est en haut. Sur quel plan le rond est-il au fond ?', 'pl:Th.xb=(au fond) | pl:Th.xh=(devant)'),
  P('Sur quel plan le rond est-il à droite ?', 'pl:Th.xd=(à droite) | pl:Th.xg=(à gauche)'),
  P('Sur quel plan le rond est-il à gauche ?', 'pl:Th.xg=(à gauche) | pl:Th.xd=(à droite)'),
  P('Sur quel plan le rond est-il près du tableau ?', 'pl:Th.xh=(près du tableau) | pl:Th.xb=(au fond)'),
  V(true, 'Sur ce plan, le rond est à gauche.', 'pl:Th.xbg'), V(false, 'Le tableau est en haut. Le rond est devant.', 'pl:Th.xbd'), V(true, 'Sur ce plan, le rond est à droite.', 'pl:Th.xhd'), V(false, 'Sur ce plan, le rond est du côté droit.', 'pl:Th.xhg'));
add('K-783',
  P('Quelle tasse est vue de dessus ?', '!tasseD=(de dessus) | !tasseF=(de face)'),
  P('Quelle voiture est vue de côté ?', '!voitureF=(de côté) | !voitureD=(de dessus)'),
  P('Quelle table est vue de face ?', '!tableF=(de face) | !tableD=(de dessus)'),
  P('Voici une chaise. Où est-elle vue de dessus ?', '!chaiseD=(la chaise de dessus) | !tasseD=(la tasse de dessus) | !tableD=(la table de dessus)', '!chaiseF'),
  V(true, 'De dessus, on voit le toit de la voiture.'), V(false, 'De dessus, on voit les quatre pieds de la table.'), V(true, 'Deux élèves assis face à face ne voient pas la même chose.'), V(false, 'Tous les élèves assis autour de la tasse voient la même chose.'));
add('G2-678',
  P('Quel dessin est un plan ?', 'pl:Th.Pb.I3=(le plan) | !ecole=(l\'école vue de la rue)'),
  P('Sur quel plan voit-on trois groupes de tables ?', 'pl:Th.I3=(trois) | pl:Th.I6=(six)'),
  P('Sur quel plan la porte est-elle en bas ?', 'pl:Th.Pb=(en bas) | pl:Tb.Ph=(en haut)'),
  P('Sur quel plan le tableau est-il en haut ?', 'pl:Th.Pb=(en haut) | pl:Tb.Ph=(en bas)'),
  V(true, 'Un plan montre la classe vue de dessus.'), V(false, 'Sur un plan, on voit le visage des élèves.'), V(true, 'La légende dit ce que veut dire chaque dessin.'), V(false, 'Sur un plan, on dessine aussi les pieds des chaises.'));
add('G1-083',
  P('Dans quelle classe y a-t-il plus de groupes de tables ?', 'pl:Th.I6=(six groupes) | pl:Th.I3=(trois groupes)'),
  P('Dans quelle classe les tables sont-elles en rangées ?', 'pl:Th.R3=(en rangées) | pl:Th.I3=(en îlots)'),
  P('Voici un plan. Trouve le même.', 'pl:Th.Pb.I3=(le même) | pl:Tb.Ph.I3=(tableau et porte changés)', 'pl:Th.Pb.I3'),
  P('Dans quelle classe les tables sont-elles en îlots ?', 'pl:Th.I3=(en îlots) | pl:Th.R2=(en rangées)'),
  V(true, 'Pour comparer deux plans, on regarde une chose à la fois.'), V(false, 'Quand on déplace les tables, l\'ancien plan reste juste.'), V(true, 'Deux classes peuvent avoir la porte au même endroit.'), V(false, 'Quand on change les tables de place, le plan reste juste.'));
add('G1-084',
  P('Où mange-t-on à midi ?', 'P:lunch=(la cantine) | P:bibliotek=(la bibliothèque) | k:tvatta=(les toilettes)'),
  P('Où joue-t-on à la récréation ?', 'k:leker=(la cour) | c:handupp=(la classe) | P:lunch=(la cantine)'),
  P('Où trouve-t-on beaucoup de livres ?', 'P:bibliotek=(la bibliothèque) | P:lunch=(la cantine) | k:leker=(la cour)'),
  P('Où se lave-t-on les mains ?', 'k:tvatta=(aux toilettes) | P:bibliotek=(à la bibliothèque) | c:handupp=(en classe)'),
  V(true, 'Sur un plan, le chemin passe par les portes.'), V(false, 'Sur un plan, le chemin traverse les murs.'), V(true, 'Un plan aide à trouver un lieu qu\'on ne connaît pas.'), V(false, 'Un plan montre qui est dans la classe.'));

/* 3 droits et République (semaines 8 à 10) */
add('G1-028',
  P('Quel est le drapeau de la France ?', '!dFrance=(la France) | !dItalie=(l\'Italie) | !dBelgique=(la Belgique)'),
  Q('Combien de couleurs a le drapeau français ?', 'trois | deux | quatre'),
  P('Quelle couleur est au bout du drapeau français, loin du mât ?', 'colors/red=(rouge) | colors/blue=(bleu) | colors/white=(blanc)'),
  P('Quelle couleur est au milieu du drapeau français ?', 'colors/white=(blanc) | colors/blue=(bleu) | colors/red=(rouge)'),
  V(true, 'La première couleur, près du mât, est le bleu.'), V(false, 'Les bandes du drapeau français sont couchées.'), V(true, 'Il y a un drapeau sur l\'école.'), V(false, 'Sur le drapeau français, le rouge est contre le mât.'));
add('G1-087',
  P('Où entend-on La Marseillaise ?', '!ceremonie=(à la cérémonie) | k:sover=(au lit) | k:borsta=(devant le lavabo)'),
  P('Que fait-on quand on écoute l\'hymne ?', '!ceremonie=(on se tient droit) | k:springer=(on court) | k:skrattar=(on se moque)'),
  V(true, 'La Marseillaise est l\'hymne de la France.'), V(false, 'La Marseillaise est une berceuse.'), V(true, 'On entend La Marseillaise avant un match de l\'équipe de France.'), V(false, 'On écoute La Marseillaise allongé par terre.'), V(true, 'Un hymne est le chant d\'un pays.'), V(false, 'Tous les pays ont le même hymne.'));
add('G1-088',
  P('Que fait-on le 11 novembre ?', '!ceremonie=(on se souvient) | !bal=(on danse) | !feuartifice=(on regarde un feu d\'artifice)'),
  P('Que fait-on souvent le 14 juillet ?', '!feuartifice=(un feu d\'artifice) | !hiver=(un bonhomme de neige) | !premierjour=(la rentrée)'),
  P('Où va-t-on le 11 novembre ?', '!monument=(au monument aux morts) | !boulangerie=(à la boulangerie) | !gymnase=(au gymnase)'),
  P('Quelle fleur est la fleur du souvenir ?', 'bleuet:1=(le bleuet) | flowers/tulip=(la tulipe) | flowers/sunflower=(le tournesol)'),
  V(true, 'La fête nationale est au mois de juillet.'), V(false, 'Au monument aux morts, on danse.'), V(true, 'On fait silence pour se souvenir.'), V(false, 'La fête nationale est en hiver.'));
add('K-751',
  P('Qu\'est-ce qu\'un droit de tous les enfants ?', '!soin=(être soigné) | toys/robot=(avoir un robot) | classroom/tablet=(avoir une tablette)'),
  Q('Qu\'est-ce qu\'une envie ?', 'avoir un vélo neuf | aller à l\'école | être soigné'),
  P('Qu\'est-ce qu\'un droit de tous les enfants ?', 'su/recht-bildung=(aller à l\'école) | toys/bicycle=(avoir le plus beau vélo) | At the Supermarket/candy=(avoir des bonbons)'),
  P('Quelle image montre le droit d\'être protégé ?', 'su/recht-schutz=(être protégé) | su/recht-spiel=(jouer) | toys/robot=(avoir un robot)'),
  V(true, 'Tous les enfants ont le droit d\'avoir un nom.'), V(false, 'Les droits sont un cadeau pour les enfants sages.'), V(true, 'Les filles et les garçons ont les mêmes droits.'), V(false, 'Avoir dix robots est un droit.'));

/* 4 les jours et le calendrier (semaines 11 à 14) */
add('G2-368',
  P('Où fait-il nuit à l\'endroit de l\'épingle ?', 'jn:nuit.g=(la nuit) | jn:jour.g=(le jour)'),
  P('Où fait-il jour à l\'endroit de l\'épingle ?', 'jn:jour.d=(le jour) | jn:nuit.d=(la nuit)'),
  P('Qu\'est-ce qui éclaire la Terre le jour ?', 'weather/sun=(le Soleil) | camping/moon=(la Lune) | furniture/lamp=(la lampe)'),
  P('Avec quoi montre-t-on le jour et la nuit en classe ?', 'classroom/globe=(un globe et une lampe) | weather/thermometer=(un thermomètre) | classroom/ruler=(une règle)'),
  V(true, 'La Terre tourne sur elle-même.'), V(false, 'La nuit, le Soleil s\'éteint.'), V(true, 'Quand il fait nuit ici, il fait jour ailleurs.'), V(false, 'Il fait nuit parce qu\'un nuage cache le Soleil.'));
add('G1-319',
  V(true, 'Après lundi vient mardi.'), V(false, 'Après jeudi vient mercredi.'), V(true, 'Aujourd\'hui, c\'est vendredi. Hier, c\'était jeudi.'), V(false, 'Aujourd\'hui, c\'est mardi. Demain, ce sera lundi.'),
  Q('Aujourd\'hui, c\'est mercredi. Quel jour sera demain ?', 'jeudi | mardi | samedi'),
  Q('Aujourd\'hui, c\'est samedi. Quel jour était hier ?', 'vendredi | dimanche | jeudi'),
  Q('Quel jour vient juste avant mardi ?', 'lundi | mercredi | dimanche'),
  Q('Aujourd\'hui, c\'est dimanche. Quel jour sera demain ?', 'lundi | samedi | mardi'));
add('G1-320',
  V(true, 'Il y a douze mois dans une année.'), V(false, 'L\'année commence en septembre sur le calendrier.'), V(true, 'Décembre est le dernier mois de l\'année.'), V(false, 'Après juin vient août.'),
  Q('Quel est le premier mois de l\'année ?', 'janvier | décembre | septembre'),
  Q('Quel mois vient juste après mars ?', 'avril | février | juin'),
  Q('Quel mois vient juste avant novembre ?', 'octobre | décembre | janvier'),
  Q('Quel mois vient juste après décembre ?', 'janvier | novembre | février'));
add('G2-296',
  Q('Quel jour est la date en jaune ?', 'mercredi | mardi | samedi', 'cal:2.30.9'),
  Q('Quel jour est la date en jaune ?', 'vendredi | jeudi | lundi', 'cal:4.31.16'),
  Q('Quel jour est la date en jaune ?', 'lundi | dimanche | mercredi', 'cal:6.31.17'),
  Q('Quel jour est la date en jaune ?', 'samedi | vendredi | mardi', 'cal:1.31.20'),
  V(true, 'Ce mois a 30 jours.', 'cal:3.30.0'), V(false, 'Ce mois a 28 jours.', 'cal:5.31.0'), V(true, 'Ce mois commence un lundi.', 'cal:1.30.0'), V(false, 'Ce mois commence un samedi.', 'cal:7.31.0'));
add('G1-085',
  P('Quel outil montre une seule feuille par jour ?', '!ephemeride=(l\'éphéméride) | !roue=(la roue des jours) | !mois=(le calendrier du mois)'),
  P('Où voit-on tous les jours du mois ?', '!mois=(le calendrier du mois) | !ephemeride=(l\'éphéméride) | !roue=(la roue des jours)'),
  P('Où lit-on ce qu\'on fera cet après-midi en classe ?', '!emploi=(l\'emploi du temps) | !ephemeride=(l\'éphéméride) | !roue=(la roue des jours)'),
  P('Quel outil tourne et recommence chaque semaine ?', '!roue=(la roue des jours) | !emploi=(l\'emploi du temps) | !mois=(le calendrier du mois)'),
  V(true, 'On enlève une feuille de l\'éphéméride chaque jour.'), V(false, 'La roue des jours donne l\'heure.'), V(true, 'L\'emploi du temps dit quand on fait du sport.'), V(false, 'L\'emploi du temps dit le temps qu\'il fait.'));
add('G1-086',
  Q('Aujourd\'hui, c\'est le 12. La fête est le 14. C\'est quand ?', 'après-demain | hier | demain', 'cal:3.30.12'),
  Q('Aujourd\'hui, c\'est le 19. Le jeu était le 18. C\'était quand ?', 'hier | demain | avant-hier', 'cal:2.30.19'),
  Q('Aujourd\'hui, c\'est le 8. La piscine est le 9. C\'est quand ?', 'demain | hier | après-demain', 'cal:1.31.8'),
  Q('Aujourd\'hui, c\'est le 20. La sortie était le 18. C\'était quand ?', 'avant-hier | hier | demain', 'cal:4.31.20'),
  V(true, 'Demain vient après aujourd\'hui.'), V(false, 'Ce qui est passé est après la case d\'aujourd\'hui.'), V(true, 'Une semaine a sept jours.'), V(false, 'Avant-hier, c\'est dans deux jours.'));

/* 5 le quartier et le chemin de l'école (semaines 15 à 17) */
add('G1-758',
  P('Quel enfant voit-on le mieux la nuit ?', 'su/barn-vast=(gilet jaune) | su/barn-morkt=(vêtements noirs) | !bleunuit=(manteau bleu foncé)'),
  P('Quel cartable se voit le mieux dans la lumière des phares ?', '!cartablerefl=(bandes réfléchissantes) | accessories/backpack=(sans bande)'),
  Q('Que fait une bande réfléchissante ?', 'elle renvoie la lumière | elle empêche d\'avoir froid | elle fait du bruit'),
  Q('Quand faut-il surtout être bien vu ?', 'quand il fait sombre | en plein soleil | dans la classe'),
  V(true, 'Avec un gilet jaune, je regarde quand même avant de traverser.'), V(false, 'La bande réfléchissante fonctionne avec une pile.'), V(true, 'Le soir en hiver, le conducteur voit mal un manteau noir.'), V(false, 'Le noir est la couleur qui se voit le mieux la nuit.'));
add('G1-384',
  P('Où traverse-t-on ?', 'su/passage-pieton=(sur le passage piéton) | su/kurve=(dans un virage) | su/zwischen-parkenden-autos=(entre deux voitures)'),
  Q('Un panneau rond et rouge veut dire :', 'c\'est interdit | tu peux y aller | voici un parking'),
  Q('Un panneau en triangle veut dire :', 'attention, danger | tu peux courir ici | c\'est par ici'),
  Q('Combien de côtés a le panneau stop ?', 'huit | trois | quatre'),
  V(true, 'Un panneau rond et bleu avec un piéton montre un chemin pour les piétons.'), V(false, 'Le panneau stop est un triangle.'), V(true, 'Au panneau stop, le conducteur s\'arrête.'), V(false, 'Les panneaux ne servent qu\'à décorer la rue.'));
add('G1-778',
  P('Lequel n\'a pas été fabriqué par des humains ?', 'su/ek=(l\'arbre) | furniture/bench=(le banc) | around the house/fence=(la clôture)'),
  Q('Comment garder la trace de ce qu\'on voit ?', 'je fais un trait par chose | je devine | je m\'en souviens'),
  Q('Où marche-t-on ?', 'sur le trottoir | sur la route | entre les voitures'),
  Q('Deux groupes n\'ont pas le même nombre d\'arbres. Que fait-on ?', 'on recompte ensemble | on prend le plus grand | on efface tout'),
  V(true, 'Un lampadaire éclaire la rue le soir.'), V(false, 'On peut compter deux fois le même banc.'), V(true, 'Pendant la promenade, on reste toujours avec le groupe.'), V(false, 'Toutes les rues ont le même nombre d\'arbres.'));
add('G1-959',
  P('Où emprunte-t-on des livres ?', '!mediatheque=(la médiathèque) | !gare=(la gare) | !stade=(le stade)'),
  P('Où prend-on le train ?', '!gare=(la gare) | !poste=(la poste) | !caserne=(la caserne)'),
  P('Où achète-t-on du pain ?', '!boulangerie=(la boulangerie) | !poste=(la poste) | !mairie=(la mairie)'),
  P('D\'où partent les pompiers ?', '!caserne=(la caserne) | !gare=(la gare) | !mediatheque=(la médiathèque)'),
  V(true, 'Le maire travaille à la mairie.'), V(false, 'À la médiathèque, on garde les livres pour toujours.'), V(true, 'On envoie un colis à la poste.'), V(false, 'On prend le train à la mairie.'));
add('G1-777',
  P('Quel repère sera encore là demain ?', '!mairie=la mairie | vehicles/truck=le camion | farm animals/dog=le chien'),
  P('Quel repère sera encore là demain ?', 'su/ek=le grand arbre | toys/bicycle=le vélo | farm animals/cat=le chat'),
  P('Lequel n\'est pas un bon repère ?', 'vehicles/bus=le bus qui passe | !boulangerie=la boulangerie | !ecole=l\'école'),
  Q('Que dit-on pour expliquer un chemin ?', 'tourne à gauche | c\'est loin | j\'ai marché'),
  V(true, 'Un repère m\'aide à retrouver mon chemin.'), V(false, 'Un nuage est un bon repère.'), V(true, 'Sur le plan, on suit le chemin avec le doigt.'), V(false, 'Tous les élèves ont le même trajet.'));

/* 6 ma vie, ma famille (semaines 18 à 20) */
add('G1-755',
  P('Que fait-on le matin, avant l\'école ?', 'P:kladerpa=(je m\'habille) | k:saga=(l\'histoire du soir) | k:sover=(je dors)'),
  P('Que fait-on à midi ?', 'P:lunch=(la cantine) | P:kladerpa=(je m\'habille) | k:sover=(je dors)'),
  Q('Quand prend-on le goûter ?', 'l\'après-midi | le matin | la nuit', 'P:mellanmal'),
  Q('Qu\'est-ce qui vient juste après le soir ?', 'la nuit | midi | l\'après-midi'),
  V(true, 'Le matin vient avant l\'après-midi.'), V(false, 'Le goûter vient avant le déjeuner.'), V(true, 'Le soir, il fait nuit plus tôt en hiver.'), V(false, 'Le soir vient avant l\'après-midi.'));
add('G1-802',
  P('Quel moment est le premier dans la vie ?', '!premierspas=les premiers pas | !premierjour=le premier jour au CP | !grand=être adulte'),
  P('Quel moment vient en dernier ?', '!grand=être adulte | su/los-tand=la dent tombée | !premierspas=les premiers pas'),
  Q('Sur la frise, de quel côté est le début ?', 'à gauche | à droite | au milieu'),
  Q('Qu\'est-ce qui arrive vers six ans ?', 'on perd une dent | on apprend à marcher | on boit le premier biberon', 'su/los-tand'),
  V(true, 'Je suis né avant d\'entrer à l\'école.'), V(false, 'On apprend à lire avant d\'apprendre à marcher.'), V(true, 'La frise montre le temps qui passe.'), V(false, 'Un bébé marche dès le jour de sa naissance.'));
add('G1-093',
  P('Quelle famille a deux mamans ?', 'f:tvamammor=(deux mamans) | f:tvapappor=(deux papas) | f:pappa=(un papa)'),
  P('Quelle famille a deux papas ?', 'f:tvapappor=(deux papas) | f:pappa=(un papa) | f:tvamammor=(deux mamans)'),
  Q('Lou a deux maisons. Pourquoi ?', 'ses parents vivent séparés | sa maison est trop petite | elle change de classe', 'f:tvahem'),
  Q('Qu\'ont en commun toutes les familles ?', 'on prend soin les uns des autres | on porte le même prénom | on est quatre'),
  V(true, 'Un enfant peut vivre avec ses grands-parents.'), V(false, 'Une maman et son fils, ce n\'est pas une famille.'), V(true, 'Il existe des familles très différentes.'), V(false, 'On peut se moquer de la famille d\'un camarade.'));
add('G1-385',
  P('Qui est de la plus ancienne génération ?', 'fam:elder.f=(la grand-mère) | fam:adult.f=(la mère) | fam:child.f=(la fille)'),
  P('Qui est de la génération des enfants ?', 'fam:child.m=(le fils) | fam:adult.m=(le père) | fam:elder.m=(le grand-père)'),
  Q('Qui est la mère de ma mère ?', 'ma grand-mère | ma tante | ma sœur'),
  Q('Qui est le frère de mon père ?', 'mon oncle | mon cousin | mon grand-père'),
  V(true, 'Ma tante est de la même génération que mes parents.'), V(false, 'Mon cousin est de la génération de mes grands-parents.'), V(true, 'Mes grands-parents ont été des enfants.'), V(false, 'Une génération, c\'est une journée.'));
add('G1-658',
  P('Avec quoi écrivait-on autrefois ?', '!porteplume=la plume et l\'encrier | !portable=l\'ordinateur | classroom/tablet=la tablette'),
  P('Qu\'est-ce qui chauffait la classe autrefois ?', '!poele=le poêle | !tni=le tableau numérique | furniture/lamp=la lampe'),
  P('Quel objet est d\'aujourd\'hui ?', '!tni=le tableau numérique | !porteplume=la plume | !pupitre=le pupitre'),
  Q('Pourquoi les élèves portaient-ils une blouse ?', 'à cause de l\'encre | à cause du soleil | pour courir plus vite', '!blouse'),
  V(true, 'Autrefois, on jouait déjà aux billes.'), V(false, 'En 1950, chaque élève avait une tablette.'), V(true, 'On apprend à lire, autrefois comme aujourd\'hui.'), V(false, 'Autrefois, il n\'y avait pas de récréation.'));

/* 7 émotions et disputes (semaines 21 à 23) */
add('G1-094',
  P('Quel visage montre la peur ?', '!peur=(la peur) | !joie=(la joie) | !colere=(la colère)'),
  P('Quel visage montre le dégoût ?', '!degout=(le dégoût) | !tristesse=(la tristesse) | !colere=(la colère)'),
  P('Quel visage montre la tristesse ?', '!tristesse=(la tristesse) | !joie=(la joie) | !degout=(le dégoût)'),
  P('Quel visage montre la surprise ?', '!surprise=(la surprise) | !joie=(la joie) | !peur=(la peur)'),
  V(true, 'Deux enfants peuvent sentir des choses différentes au même moment.'), V(false, 'Il est interdit d\'être triste.'), V(true, 'Quand on a peur, le cœur bat plus vite.'), V(false, 'Quand on est en colère, on a le droit de frapper.'));
add('G1-835',
  P('Qu\'est-ce qui aide à se calmer ?', 'k:andas=(respirer lentement) | k:kastar=(jeter un livre) | k:slar=(frapper)'),
  Q('Je suis très en colère. Que fais-je d\'abord ?', 'je m\'arrête | je crie plus fort | je casse un objet'),
  Q('Un souci dure plusieurs jours. Que fais-je ?', 'j\'en parle à un adulte | je le garde pour moi | je me fâche'),
  P('Quel dessin montre quelqu\'un qui dit ce qu\'il ressent ?', 'k:berattar=(il parle) | k:sover=(il dort) | k:river=(il casse)'),
  V(true, 'Une émotion très forte finit par redescendre.'), V(false, 'Se calmer, c\'est cacher ce qu\'on ressent.'), V(true, 'Souffler lentement aide le corps à se calmer.'), V(false, 'Les adultes n\'ont pas d\'émotions.'));
add('G1-836',
  P('Que fait-on en premier après une dispute ?', 'k:b3=(on se parle) | k:b6=(chacun son tour)', 'k:b1'),
  Q('Deux enfants veulent la même balançoire. Quelle idée va aux deux ?', 'chacun son tour | le plus grand la garde | le premier la garde', 'k:b1'),
  Q('J\'ai fait tomber sa tour. Comment réparer ?', 'je la reconstruis avec lui | je m\'en vais | je dis que c\'est lui'),
  Q('Quelle phrase aide à faire la paix ?', 'Et toi, que voulais-tu ? | C\'est ta faute ! | Je ne joue plus jamais !'),
  V(true, 'Des amis peuvent se disputer et se réconcilier.'), V(false, 'Après une dispute, un câlin est obligatoire.'), V(true, 'Si on me frappe, j\'appelle un adulte.'), V(false, 'Celui qui crie le plus fort a raison.'));

/* 8 les saisons et le temps qui passe (semaines 24 à 26) */
add('G1-323',
  Q('En quelle saison est le mois de janvier, à Paris ?', 'en hiver | en été | au printemps'),
  Q('En quelle saison est le mois de juillet, à Paris ?', 'en été | en automne | en hiver'),
  Q('Quelle saison vient juste après l\'hiver ?', 'le printemps | l\'automne | l\'été', '!hiver'),
  Q('Quelle saison vient juste avant l\'hiver ?', 'l\'automne | l\'été | le printemps', '!hiver'),
  V(true, 'Il y a quatre saisons à Paris.'), V(false, 'Le mois d\'avril est en automne à Paris.'), V(true, 'Les saisons reviennent chaque année.'), V(false, 'Une saison dure un mois.'));
add('G1-089',
  P('C\'est janvier. Quelle image vient de La Réunion ?', '!reunionJanvier=(La Réunion en janvier) | !hiver=(Lille en janvier)'),
  Q('C\'est janvier. Quel temps fait-il à La Réunion ?', 'il fait chaud | il neige | il gèle'),
  Q('C\'est janvier. Que met-on pour sortir à Lille ?', 'un manteau | un maillot de bain | un tee-shirt'),
  Q('Combien de saisons y a-t-il à La Réunion ?', 'deux | quatre | douze'),
  V(true, 'La Réunion est une île française.'), V(false, 'Il fait le même temps partout en France.'), V(true, 'À La Réunion, il pleut beaucoup pendant la saison chaude.'), V(false, 'À La Réunion, il neige à Noël sur la plage.'));
add('G1-634',
  P('À quel moment l\'ombre est-elle la plus courte ?', '!ombreMidi=(au milieu de la journée) | !ombreMatin=(le matin) | !ombreSoir=(le soir)'),
  Q('L\'ombre est à droite. Où est le Soleil ?', 'à gauche | à droite | derrière un nuage', '!ombreMatin'),
  Q('Que faut-il pour avoir une ombre ?', 'de la lumière | du vent | de la pluie'),
  Q('Comment garder la trace de mon ombre ?', 'je la trace à la craie | je cours après elle | je reste à l\'ombre'),
  V(true, 'Mon ombre change de côté pendant la journée.'), V(false, 'On peut regarder le Soleil avec des lunettes de soleil.'), V(true, 'Le soir, l\'ombre est longue.'), V(false, 'L\'ombre a la couleur de mon pull.'));
add('G1-090',
  P('Lequel n\'arrive qu\'une fois dans la vie ?', '!premierspas=mes premiers pas | !hiver=l\'hiver | !feuartifice=le 14 juillet'),
  P('Lequel revient chaque année ?', '!automne=l\'automne | !premierspas=les premiers pas | su/los-tand=la première dent tombée'),
  Q('Qu\'est-ce qui revient chaque semaine ?', 'le lundi | ma naissance | l\'été'),
  Q('Où place-t-on ma naissance ?', 'sur la frise | sur la roue des saisons | sur la roue des jours'),
  V(true, 'Le jour d\'hier ne revient jamais.'), V(false, 'On peut avoir six ans deux fois.'), V(true, 'L\'anniversaire revient chaque année.'), V(false, 'Le printemps n\'arrive qu\'une fois.'));
add('G1-091',
  P('Lequel ne donne pas l\'heure ?', '!sablier=le sablier | !montre=la montre | !horloge=l\'horloge'),
  P('Lequel sonne le matin, à l\'heure de se lever ?', 'around the house/alarm_clock=le réveil | !sablier=le sablier | !minuteur=le minuteur'),
  Q('Je veux savoir quelle heure il est. Que faut-il ?', 'une montre | un sablier | un calendrier'),
  Q('La partie dure trois minutes. Que prend-on ?', 'un sablier | un thermomètre | un calendrier'),
  V(true, 'Un chronomètre mesure une durée.'), V(false, 'Le chronomètre dit quel jour on est.'), V(true, 'Une montre peut avoir des aiguilles ou des chiffres.'), V(false, 'Une durée se mesure avec une règle.'));
add('G1-092',
  Q('Je me lave les mains, je mange, puis je range. Que fais-je en dernier ?', 'je range | je mange | je me lave les mains'),
  Q('Je dors pendant que papi lit. Quand lit-il ?', 'en même temps | avant | le lendemain'),
  Q('Avant de sortir, je mets mon manteau. Que fais-je d\'abord ?', 'je mets mon manteau | je sors'),
  Q('La sonnerie sonne, puis on se range. Que fait-on en dernier ?', 'on se range | la sonnerie sonne'),
  V(true, 'Pendant que je lis, un autre élève peut écrire.'), V(false, 'On met ses chaussures avant ses chaussettes.'), V(true, 'On se réveille avant de se lever.'), V(false, 'On goûte et on déjeune en même temps.'));

/* 9 mon corps est à moi (semaines 27 à 30) */
add('G1-953',
  Q('Quel mot nomme une partie intime ?', 'la vulve | le genou | le nez'),
  Q('Quelle partie du corps est intime ?', 'les fesses | le coude | le nez'),
  Q('Quelle partie du corps n\'est pas intime ?', 'le genou | le pénis | les fesses'),
  Q('À qui est mon corps ?', 'à moi | à mes amis | à la classe'),
  V(true, 'Les parties intimes sont cachées par le maillot de bain.'), V(false, '« Pénis » est un gros mot.'), V(true, 'Les mots justes m\'aident à demander de l\'aide.'), V(false, 'Un adulte peut toucher mes parties intimes pour jouer.'));
add('G1-096',
  Q('Qu\'ont les filles et les garçons ?', 'un cœur | une vulve | un pénis'),
  Q('Qui peut devenir pompier ?', 'les filles et les garçons | seulement les garçons | seulement les filles'),
  Q('Qui peut pleurer ?', 'tout le monde | seulement les filles | seulement les bébés'),
  Q('« Les garçons n\'aiment pas danser. » Que réponds-tu ?', 'certains aiment danser | c\'est vrai pour tous | on ne danse jamais'),
  V(true, 'Les filles et les garçons ont beaucoup de parties du corps en commun.'), V(false, 'Les cheveux longs sont réservés aux filles.'), V(true, 'Une fille peut aimer le football.'), V(false, 'Le rose est interdit aux garçons.'));
add('G1-097',
  P('La porte est fermée. Que fais-tu ?', '!frappe=(je frappe et j\'attends) | k:knuffar=(je pousse)'),
  Q('Qui peut lire mon journal intime ?', 'ceux à qui je dis oui | tous les élèves de la classe | mon voisin', '!journal'),
  Q('Quel secret faut-il dire à un adulte ?', 'celui qui fait peur | celui du cadeau de mamie | celui du jeu de cache-cache'),
  Q('Où ai-je le droit d\'être seul ?', 'aux toilettes | sur la route | au tableau'),
  V(true, 'Je peux garder une pensée pour moi.'), V(false, 'On ouvre la lettre d\'un autre sans demander.'), V(true, 'Une surprise d\'anniversaire rend joyeux.'), V(false, 'Si un secret me fait mal, je dois me taire.'));
add('G1-651',
  Q('On m\'a fait du mal. À qui puis-je en parler ?', 'à un adulte de confiance | à personne | à celui qui m\'a fait mal'),
  Q('Quel est le numéro pour les enfants en danger ?', 'le 119 | le 91 | le 19'),
  Q('Le premier adulte ne m\'écoute pas. Que fais-je ?', 'j\'en parle à un autre | je garde tout pour moi | j\'oublie'),
  Q('Il dit non à mon câlin. Que fais-je ?', 'je respecte son non | je le fais quand même | je me fâche', 'k:kittlanej'),
  V(true, 'Si quelqu\'un me fait mal, ce n\'est pas ma faute.'), V(false, 'Un adulte a le droit de me faire mal.'), V(true, 'J\'ai toujours le droit de demander de l\'aide.'), V(false, 'On est obligé de faire la bise.'));

/* 10 le monde (semaines 31 à 36) */
add('G1-098',
  P('Lequel est un globe ?', 'classroom/globe=(le globe) | classroom/map=(la carte) | toys/ball=(le ballon)'),
  P('Lequel est tout plat ?', 'classroom/map=(la carte) | classroom/globe=(le globe) | toys/ball=(le ballon)'),
  Q('Que montre le planisphère ?', 'toute la Terre à plat | la moitié de la Terre | seulement la France'),
  Q('Quelle est la forme de la Terre ?', 'une boule | un carré | une assiette'),
  V(true, 'Sur les globes de la classe, l\'eau est en bleu.'), V(false, 'Il y a deux Terres, une ronde et une plate.'), V(true, 'Pour tout voir sur le globe, il faut le faire tourner.'), V(false, 'Au bord du planisphère, la Terre s\'arrête.'));
add('G2-370',
  P('Quel globe montre l\'Afrique ?', '!gAfrique=(l\'Afrique) | !gAmN=(l\'Amérique du Nord) | !gAustr=(l\'Australie)', undefined),
  P('Quel globe montre l\'Amérique du Sud ?', '!gAmS=(l\'Amérique du Sud) | !gAfrique=(l\'Afrique) | !gAustr=(l\'Australie)'),
  Q('Sur quel continent est la France ?', 'en Europe | en Asie | en Afrique'),
  Q('Quel continent est couvert de glace ?', 'l\'Antarctique | l\'Afrique | l\'Europe'),
  V(true, 'L\'Asie est le plus grand continent.'), V(false, 'La France est un continent.'), V(true, 'L\'Océanie est un continent.'), V(false, 'Paris est un continent.'));
add('G3-396',
  Q('Lequel est un océan ?', 'le Pacifique | l\'Asie | l\'Europe'),
  Q('Lequel est un continent ?', 'l\'Afrique | l\'Atlantique | le Pacifique'),
  Q('Quel océan est entre l\'Europe et l\'Amérique ?', 'l\'Atlantique | l\'Indien | l\'Austral'),
  Q('L\'eau de l\'océan est :', 'salée | sucrée | chaude partout'),
  V(true, 'Il y a plus de mer que de terre sur la Terre.'), V(false, 'L\'Atlantique est un continent.'), V(true, 'On passe d\'un océan à l\'autre en bateau.'), V(false, 'L\'océan Arctique est au sud de la Terre.'));
add('G2-369',
  P('La pointe orange montre le nord. Sur quel dessin le rond jaune est-il au sud ?', 'fl:0.s=(au sud) | fl:0.e=(à l\'est) | fl:0.o=(à l\'ouest)'),
  P('La pointe orange montre le nord. Sur quel dessin le rond jaune est-il à l\'est ?', 'fl:0.e=(à l\'est) | fl:0.o=(à l\'ouest) | fl:0.s=(au sud)'),
  Q('Qu\'est-ce qui est en face du nord ?', 'le sud | l\'est | l\'ouest'),
  Q('De quel côté le Soleil apparaît-il le matin ?', 'à l\'est | au nord | à l\'ouest'),
  V(true, 'La boussole aide à trouver le nord.'), V(false, 'L\'est et l\'ouest sont du même côté.'), V(true, 'Le Soleil se couche vers l\'ouest.'), V(false, 'Le nord est toujours en haut de ma feuille, même si la flèche montre un autre côté.'));
add('G1-099',
  Q('Quel pays touche la France ?', 'l\'Espagne | la Chine | le Canada'),
  Q('Laquelle est une île française ?', 'la Guadeloupe | l\'Espagne | l\'Italie'),
  Q('Sur quel continent est la Guyane ?', 'en Amérique | en Europe | en Asie'),
  Q('Quelle ville est la capitale de la France ?', 'Paris | Lille | Marseille'),
  V(true, 'La France est en Europe.'), V(false, 'Toute la France est en Europe.'), V(true, 'L\'Italie est un voisin de la France.'), V(false, 'La Réunion est à côté de Paris.'));
add('G1-100',
  P('Où vivent beaucoup d\'êtres humains ?', '!ville=(une grande ville) | !desert=(le désert) | !calotte=(le Groenland)'),
  P('Où ne vit presque personne ?', '!desert=(le désert) | !ville=(une grande ville) | !villemer=(une ville au bord de la mer)'),
  Q('Sur la carte, que veulent dire beaucoup de points serrés ?', 'beaucoup d\'habitants | beaucoup d\'arbres | beaucoup de pluie'),
  Q('Pourquoi vit-on nombreux près des fleuves ?', 'il y a de l\'eau | il y a du sable | il fait toujours chaud'),
  V(true, 'Des familles vivent aussi dans le désert.'), V(false, 'Il y a autant d\'habitants dans le désert que dans une ville.'), V(true, 'Beaucoup de grandes villes sont au bord de la mer.'), V(false, 'Tous les êtres humains vivent en ville.'));
};

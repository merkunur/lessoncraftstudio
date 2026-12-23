/**
 * _fr-world-3-checks-data-soc.js: histoire, géographie and EMC of the check cards of the French CE2 (see _fr-world-3-checks-data.js).
 * Three worksheet types carry several lessons; their cards have the letter of the lesson (g): the types of housing G3-144 (c centre ancien,
 * g grand ensemble, l lotissement, v village), the figures G3-149 (p Philippe Auguste, b Aliénor and Blanche, j Jeanne d'Arc), the
 * landscapes of work G3-150 (a agricole, i industriel, z commerce and offices, t tourisme).
 */
'use strict';
module.exports = ({ T, V, P, Q, add }) => {
const G = (g, ...L) => L.map((x) => ({ ...x, g }));

/* 1 président, maire, devise (semaines 1 à 3) */
add('G3-135',
  Q('Tout le monde peut aller à la bibliothèque, riche ou pauvre. Quel mot de la devise est-ce ?', 'Égalité | Fraternité | Liberté'),
  Q('Je peux dire que je ne suis pas d\'accord. Quel mot de la devise est-ce ?', 'Liberté | Égalité | Fraternité'),
  Q('Les voisins aident une famille dont la maison est inondée. Quel mot de la devise est-ce ?', 'Fraternité | Liberté | Égalité'),
  Q('Où lit-on la devise ?', 'sur la façade des mairies | sur les plaques de rue | sur les panneaux de la route'),
  V(true, 'La loi est la même pour tous.'), V(false, 'La liberté, c\'est faire tout ce que l\'on veut, même blesser.'), V(true, 'Ma liberté s\'arrête où commence celle des autres.'), V(false, 'Deux élèves d\'âge différent ne sont pas égaux.'));
add('G3-709',
  Q('Awa a 11 voix, Louise 8, Samir 6. Combien de voix en tout ?', '25 voix | 11 voix | 24 voix'),
  Q('Awa a 11 voix, Louise 8, Samir 6. Qui est élue ou élu au plus grand nombre de voix ?', 'Awa | Louise | Samir'),
  P('Où met-on son bulletin ?', '~urne3=(l\'urne) | ~isoloir3=(l\'isoloir) | ~depouille3=(le tableau)'),
  Q('À quoi sert l\'isoloir ?', 'à choisir en secret | à compter les voix | à ranger les bulletins', '~isoloir3'),
  V(true, 'Le délégué parle pour toute la classe.'), V(false, 'On doit dire pour qui l\'on a voté.'), V(true, 'On compte les bulletins devant la classe.'), V(false, 'Le délégué donne des ordres à la classe.'));
add('G3-037',
  Q('Qui élit le président ou la présidente de la République ?', 'les citoyens français de 18 ans et plus | les maires de toutes les communes | tous les habitants, même les enfants'),
  Q('Pour combien d\'années est-on élu à la présidence ?', '5 ans | 7 ans | 10 ans'),
  Q('Où travaille le président ou la présidente ?', 'au palais de l\'Élysée | à la mairie | au château de Versailles', '~elysee'),
  Q('Qui vote les lois ?', 'le Parlement | le président tout seul | le maire'),
  V(true, 'Une femme peut être élue présidente de la République.'), V(false, 'Le président est roi jusqu\'à sa mort.'), V(true, 'Le président est aussi le chef des armées.'), V(false, 'On devient président parce que son père l\'était.'));
add('G3-415',
  Q('Pour qui les habitants votent-ils aux élections municipales ?', 'le conseil municipal | le président | les professeurs'),
  Q('Qui choisit le maire ?', 'le conseil municipal | le président | la directrice de l\'école'),
  Q('Pour combien d\'années le conseil municipal est-il élu ?', '6 ans | 1 an | 20 ans'),
  Q('Le toit de l\'école fuit. Qui décide de le faire réparer ?', 'la commune | les élèves | le président de la République', '~toitreparer'),
  V(true, 'Le maire peut marier deux personnes.', '~anneaux'), V(false, 'Le maire écrit les lois du pays.'), V(true, 'Les conseillers discutent, puis ils votent.'), V(false, 'Le président de la République choisit le maire.'));
add('G2-757',
  Q('Un bébé est né. Que fait-on à la mairie ?', 'on déclare la naissance | on l\'inscrit au collège | on choisit son médecin', '~acte'),
  Q('Quel papier peut-on demander à la mairie ?', 'un acte de naissance | un bulletin scolaire | une ordonnance'),
  Q('Pour savoir à quelle heure ouvre la mairie, que lit-on ?', 'les horaires affichés | la devise | le plan de la ville'),
  Q('Où inscrit-on souvent un enfant à l\'école de la commune ?', 'à la mairie | à la poste | à la gare'),
  V(true, 'La mairie est ouverte à tous les habitants.'), V(false, 'La mairie est la maison du maire.'), V(true, 'À la mairie, une salle sert aux mariages.'), V(false, 'On va à la mairie pour se faire soigner.'));

/* 2 la Préhistoire (semaines 4 à 7) */
add('G3-232',
  Q('Lequel de ces évènements est le plus ancien ?', 'l\'an 300 avant J.-C. | l\'an 100 avant J.-C. | l\'an 200 après J.-C.'),
  Q('Sur la frise, où place-t-on « 500 avant J.-C. » ?', 'à gauche de l\'an 1 | à droite de l\'an 1 | sur aujourd\'hui'),
  Q('Entre 100 avant J.-C. et 100 après J.-C., combien d\'années environ ?', '200 ans | 100 ans | 1 000 ans'),
  Q('Que veut dire « av. J.-C. » ?', 'avant Jésus-Christ | avec Jésus-Christ | après Jésus-Christ'),
  V(true, 'Il n\'y a pas d\'année zéro dans notre calendrier.'), V(false, '800 avant J.-C. est plus près de nous que 200 avant J.-C.'), V(true, 'Nous vivons après l\'an 2000.'), V(false, 'La Préhistoire est à droite de l\'an 1.'));
add('G3-231',
  Q('Comment les nomades du Paléolithique trouvaient-ils à manger ?', 'ils chassaient et cueillaient | ils semaient du blé | ils allaient au marché'),
  Q('Pourquoi les nomades changeaient-ils de campement ?', 'pour suivre le gibier | pour changer de champ | pour vendre des pots', '~campement'),
  P('Où dormaient les nomades du Paléolithique ?', '~tentepeaux=(sous une tente de peaux) | ~maisonbois=(dans une maison de bois)'),
  Q('Avec quoi cousait-on les vêtements au Paléolithique ?', 'une aiguille en os | une machine | une aiguille en fer', '~vetementpeau'),
  V(true, 'Nomade veut dire que l\'on se déplace.'), V(false, 'Les nomades du Paléolithique labouraient des champs.'), V(true, 'Au Paléolithique, on pêchait avec des harpons.', '~harpon'), V(false, 'Au Paléolithique, on chassait des dinosaures.'));
add('G3-230',
  P('Quel outil est taillé dans la pierre ?', '~biface=le biface | ~harpon=le harpon | ~aiguilleos=l\'aiguille'),
  Q('À quoi le feu servait-il ?', 'à cuire et à s\'éclairer | à tailler le silex | à garder les grains', '~foyer'),
  Q('Les archéologues trouvent des pierres noircies et du charbon. Que comprennent-ils ?', 'on a fait du feu ici | un arbre est tombé ici | on a semé du blé ici', '~fouillefoyer'),
  Q('À quoi servait un biface ?', 'à couper et à racler | à coudre les peaux | à garder l\'eau', '~biface'),
  V(true, 'Le feu éloignait les animaux sauvages.'), V(false, 'On a appris à faire du feu et à écrire en même temps.'), V(true, 'On taillait le silex en frappant avec une autre pierre.'), V(false, 'Les premiers outils étaient en fer.'));
add('G3-233',
  P('Comment a-t-on fait la main négative ?', '~ocrerouge=(en soufflant de la couleur) | ~sagaie=(en gravant avec une sagaie)', '~mainnegative'),
  Q('D\'où vient le noir des peintures ?', 'du charbon | de l\'encre | des baies', '~charbon'),
  Q('Quel âge ont à peu près les peintures de Lascaux ?', '21 000 ans | 2 000 ans | 200 ans'),
  Q('Pourquoi a-t-on peint ces animaux ?', 'on ne le sait pas avec certitude | pour apprendre à lire aux enfants | pour compter les moutons'),
  V(true, 'Les artistes s\'éclairaient avec le feu.'), V(false, 'Dans la grotte de Lascaux, un texte explique les peintures.'), V(true, 'La grotte de Lascaux a été copiée pour la protéger.'), V(false, 'À Lascaux, on a peint surtout des arbres et des fleurs.'));
T['G3-233'][0] = Q('Comment a-t-on fait cette main ?', 'en soufflant de la couleur autour | en gravant la pierre tout autour | en dessinant avec un charbon', '~mainnegative');
add('G3-131',
  Q('Que font les premiers paysans ?', 'ils sèment et ils élèvent | ils suivent les rennes | ils vivent seulement de la pêche'),
  P('Quel objet garde les grains ?', '~poterie=la poterie | ~sagaie=la sagaie | ~faucille=la faucille'),
  Q('À quoi servait la meule ?', 'à écraser les grains | à couper le blé | à tisser la laine', '~meule'),
  P('Avec quoi coupe-t-on le blé ?', '~faucille=la faucille | ~aiguilleos=l\'aiguille | ~poterie=la poterie'),
  V(true, 'Sédentaire veut dire que l\'on reste au même endroit.'), V(false, 'Tous les humains sont devenus paysans la même année.'), V(true, 'Les moutons donnaient de la viande et du lait.'), V(false, 'Les premiers paysans vivaient avant les chasseurs de rennes.'));
add('G3-734',
  P('Lequel va avec le Néolithique ?', '~maisonbois=(la maison de bois) | ~campement=(le campement de tentes)'),
  P('Lequel va avec le Paléolithique ?', '~tentepeaux=(la tente de peaux) | ~metiertisser=(le métier à tisser) | ~poterie=(la poterie)'),
  Q('Quelle période vient en premier ?', 'le Paléolithique | le Néolithique | les deux en même temps'),
  Q('La hache polie va avec :', 'le Néolithique | le Paléolithique | l\'Antiquité', '~hachepolie'),
  V(true, 'Le Paléolithique est bien plus long que le Néolithique.'), V(false, 'Au Paléolithique, on élevait des moutons.'), V(true, 'Au Néolithique, on construit des maisons dans des villages.'), V(false, 'Au Néolithique, on ne sait plus faire du feu.'));
add('G3-132',
  Q('Où a-t-on trouvé Ötzi ?', 'dans la glace d\'une montagne | dans la grotte de Lascaux | dans une pyramide d\'Égypte', '~glacierotzi'),
  Q('En quel métal est la hache d\'Ötzi ?', 'en cuivre | en fer | en or', '~hachecuivre'),
  Q('Pourquoi le corps d\'Ötzi s\'est-il conservé ?', 'grâce à la glace | grâce au sable | grâce au sel'),
  Q('Comment sait-on ce qu\'Ötzi avait mangé ?', 'on a étudié son ventre | on a lu un texte de l\'époque | on a retrouvé une photo'),
  V(true, 'Ötzi a vécu il y a plus de 5 000 ans.'), V(false, 'Ötzi vivait en même temps que les Romains.'), V(true, 'Le bonnet d\'Ötzi était en peau d\'ours.', '~bonnetours'), V(false, 'On sait comment Ötzi s\'appelait vraiment.'));

/* 3 mes droits, mon corps (semaines 8 à 11) */
add('G3-803',
  Q('« J\'ai des amis sur qui compter. » Quelle partie de la santé est-ce ?', 'les autres | le corps | le sommeil'),
  Q('Être en bonne santé, c\'est :', 'être bien avec soi et avec les autres | ne jamais attraper de rhume | être le plus fort de la classe'),
  Q('Léo est triste depuis longtemps. Que peut-il faire ?', 'en parler à un adulte de confiance | se cacher | attendre sans rien dire'),
  Q('Qu\'est-ce qui aide à se sentir bien ?', 'jouer avec un ami | dormir très peu | rester toujours seul'),
  V(true, 'Une personne en fauteuil roulant peut être en bonne santé.'), V(false, 'Le moral ne compte pas pour la santé.'), V(true, 'On peut demander de l\'aide pour sa santé.'), V(false, 'Le médecin s\'occupe seulement des os cassés.'));
add('G3-878',
  Q('Un élève ne voit pas bien le tableau. Quelle aide est juste pour lui ?', 'le placer devant | lui faire copier plus | lui donner moins de récréation'),
  Q('« Les filles ne savent pas jouer au foot. » Cette phrase est :', 'une idée toute faite | un fait vérifié | une règle du sport'),
  Q('Lina entend mal. Que fait la classe ?', 'on parle face à elle | on parle derrière elle | on ne lui parle plus'),
  Q('Donner à chacun ce dont il a besoin, c\'est :', 'juste | injuste | interdit'),
  V(true, 'Une rampe aide aussi une personne avec une poussette.'), V(false, 'On a le droit de refuser quelqu\'un dans un jeu à cause de sa couleur de peau.'), V(true, 'La discrimination est interdite par la loi.'), V(false, 'Aider un élève, c\'est faire son travail à sa place.'));
add('G3-969',
  Q('Tous les jours, on se moque de Tom. Comment appelle-t-on celui qui voit et n\'a rien fait encore ?', 'le témoin | la cible | l\'auteur'),
  Q('Tu vois un camarade moqué chaque jour. Que fais-tu ?', 'j\'en parle à un adulte | je ris avec les autres | je filme'),
  Q('Une dispute d\'un jour et du harcèlement : quelle différence ?', 'le harcèlement se répète | la dispute est plus grave | aucune différence'),
  Q('Quel numéro peut-on appeler ?', 'le 3018 | le 17 | le 36 15'),
  V(true, 'La cible n\'est pas responsable de ce qui arrive.'), V(false, 'Prévenir un adulte, c\'est rapporter.'), V(true, 'Un témoin peut rester près de la cible.'), V(false, 'Le harcèlement n\'arrive qu\'à l\'école.'));
T['G3-969'][3] = Q('Quel numéro peut-on appeler contre le harcèlement ?', 'le 3018 | le 18 | le 15');
add('G3-815',
  Q('Lucas demande : « Je peux prendre ton vélo ? » Maya hésite. Que fait Lucas ?', 'il attend sa réponse | il prend le vélo | il se fâche', '~velodemande'),
  Q('Ton camarade a dit oui hier. Aujourd\'hui, il dit non. Que vaut sa réponse ?', 'c\'est non | c\'est oui | cela ne compte pas'),
  Q('Quelqu\'un ne répond rien. Est-ce un oui ?', 'non | oui | oui, s\'il sourit', '~hesite'),
  Q('Tante Sophie veut un bisou et tu n\'en as pas envie. Que peux-tu dire ?', '« Non, je préfère te faire signe. » | rien, on n\'a pas le droit de refuser | « Oui », même si je n\'en ai pas envie'),
  V(true, 'Un ami peut refuser de prêter son vélo.'), V(false, 'Entre amis, on n\'a pas besoin de demander.'), V(true, 'Mon corps est à moi.'), V(false, 'Un oui obtenu en insistant dix fois est un vrai oui.'));
add('G3-728',
  Q('« Je prépare une surprise pour l\'anniversaire de Papi. » Quel secret est-ce ?', 'un bon secret | un mauvais secret | un secret qui met en danger'),
  Q('« Ne le dis à personne, sinon tu seras puni. » Quel secret est-ce ?', 'un mauvais secret | un bon secret | un secret pour faire une surprise'),
  Q('Un secret te fait mal au ventre. Que fais-tu ?', 'je le raconte à un adulte | je le garde | j\'essaie de l\'oublier'),
  Q('Le premier adulte ne t\'écoute pas. Que fais-tu ?', 'je vais voir un autre adulte | je n\'en parle plus | je pense que c\'est ma faute'),
  V(true, 'Une surprise est un secret qui finit par se dire.'), V(false, 'On garde un secret, même s\'il fait peur.'), V(true, 'L\'enfant qui parle n\'est pas en faute.'), V(false, 'Un secret sur le corps, je le garde pour moi.'));
add('G3-608',
  Q('Un enfant est en danger chez lui. Quel numéro peut-il appeler ?', 'le 119 | le 18 | le 3018'),
  Q('Quand peut-on appeler le 119 ?', 'jour et nuit | seulement le matin | seulement le mercredi'),
  Q('À l\'école, qui peut écouter ton problème ?', 'l\'infirmière ou la psychologue | un parent que je ne connais pas | personne, il faut attendre'),
  Q('Que veut dire « adulte de confiance » ?', 'quelqu\'un qui m\'écoute et m\'aide | quelqu\'un que je viens de rencontrer | n\'importe quel adulte'),
  V(true, 'On peut appeler le 119 pour un ami.'), V(false, 'Pour demander de l\'aide, on attend d\'être blessé.'), V(true, 'L\'adulte de confiance peut être hors de la famille.'), V(false, 'Demander de l\'aide est réservé aux petits.'));
T['G3-608'][0] = Q('Un enfant est en danger. Quel numéro est fait pour les enfants ?', 'le 119 | le 112 | le 15');
add('G3-708',
  Q('En quelle année la Convention des droits de l\'enfant a-t-elle été adoptée ?', '1989 | 1789 | 2020'),
  Q('« Salma va à l\'école. » Quel droit est-ce ?', 'le droit à l\'éducation | le droit à la santé | le droit de jouer'),
  Q('« Un médecin soigne Noé. » Quel droit est-ce ?', 'le droit à la santé | le droit d\'avoir un nom | le droit de jouer'),
  Q('Jusqu\'à quel âge est-on un enfant, dans la Convention ?', '18 ans | 10 ans | 7 ans'),
  V(true, 'Jouer et se reposer est un droit.'), V(false, 'Les droits de l\'enfant sont réservés aux enfants sages.'), V(true, 'Un enfant a le droit de donner son avis.'), V(false, 'Les enfants ont des droits seulement en France.'));
T['G3-708'][0] = Q('En quelle année la Convention des droits de l\'enfant a-t-elle été adoptée ?', 'en 1989 | en 1789 | en 2020');

/* 4 vivre à Rome (semaines 12 à 14) */
add('G3-139',
  Q('Quelle est la capitale de l\'Empire romain ?', 'Rome | Paris | Athènes', 'emp:r'),
  Q('Quelle mer est au milieu de l\'Empire ?', 'la Méditerranée | la Manche | la mer du Nord', 'emp:m'),
  Q('Quel pays d\'aujourd\'hui faisait partie de l\'Empire romain ?', 'l\'Espagne | la Suède | le Japon'),
  Q('Comment les soldats allaient-ils vite d\'une ville à l\'autre ?', 'par des routes pavées | par des chemins de boue | par des tunnels', '~voieromaine'),
  V(true, 'L\'Empire romain touchait l\'Afrique et l\'Asie.'), V(false, 'L\'Empire romain s\'arrêtait aux Alpes.'), V(true, 'Le premier empereur s\'appelait Auguste.'), V(false, 'À l\'époque de l\'Empire, le latin n\'existait pas encore.'));
add('G3-136',
  P('Où vivait une famille riche ?', '~domus=la domus | ~insula=l\'insula'),
  Q('Dans l\'insula, quel étage était le plus dangereux en cas d\'incendie ?', 'le dernier étage | le premier étage | le rez-de-chaussée', '~insula'),
  Q('Où avaient lieu les courses de chars ?', 'au cirque | au forum | aux thermes', '~charcourse'),
  Q('Que mangeait-on souvent, dans une famille pauvre ?', 'une bouillie de céréales | du riz | des pommes de terre'),
  V(true, 'On montait à pied au dernier étage de l\'insula.'), V(false, 'À Rome, une famille pauvre avait une grande maison avec un jardin.'), V(true, 'Les Romains connaissaient le pain et le fromage.'), V(false, 'Les Romains mangeaient des tomates.'));
add('G3-137',
  Q('À quoi sert un aqueduc ?', 'à amener l\'eau dans la ville | à défendre la ville | à regarder un spectacle', '~aqueduc3'),
  P('Où allait-on se laver et rencontrer des amis ?', '~thermes3=les thermes | ~cirque3=le cirque | ~temple3=le temple'),
  P('Où priait-on les dieux ?', '~temple3=le temple | ~cirque3=le cirque | ~thermes3=les thermes'),
  Q('Quelle place était au centre de la ville ?', 'le forum | l\'aqueduc | la domus', '~forum3'),
  V(true, 'Un aqueduc passe parfois sur un grand pont.'), V(false, 'Dans l\'aqueduc, l\'eau remonte la pente.'), V(true, 'Le forum servait aussi de marché.'), V(false, 'Le forum était une salle de bains.'));
add('G3-138',
  Q('Qui pouvait voter dans la Rome antique ?', 'les hommes citoyens | les femmes | les esclaves', '~citoyen'),
  Q('Qu\'est-ce qu\'un affranchi ?', 'un ancien esclave devenu libre | un soldat | un enfant de citoyen'),
  Q('Une personne esclave pouvait-elle choisir son travail ?', 'non | oui | oui, une fois par an', '~esclave'),
  Q('Quel vêtement portait le citoyen les jours importants ?', 'la toge | les braies | l\'armure', '~toge3'),
  V(true, 'Une personne esclave pouvait être vendue.'), V(false, 'Les femmes de Rome votaient comme les hommes.'), V(true, 'L\'esclavage est interdit en France aujourd\'hui.'), V(false, 'Les étrangers avaient les mêmes droits que les citoyens.'));

/* 5 la Gaule romaine (semaines 15 à 17) */
add('G3-140',
  Q('Que fait César autour d\'Alésia ?', 'il l\'entoure de tours et de fossés | il la quitte au bout d\'un jour | il y construit un aqueduc', '~al3'),
  Q('En quelle année a lieu le siège d’Alésia ?', '52 avant J.-C. | 987 | 52 après J.-C.'),
  Q('Qui commande les Gaulois ?', 'Vercingétorix | Auguste | César', '~al1'),
  Q('Où Vercingétorix a-t-il battu César, avant Alésia ?', 'à Gergovie | à Reims | à Rome', '~gergovie'),
  V(true, 'Après Alésia, la Gaule devient romaine.'), V(false, 'Vercingétorix rentre chez lui après Alésia.'), V(true, 'Auguste est devenu empereur après la mort de César.'), V(false, 'À Alésia, Vercingétorix se bat pour César.'));
add('G3-141',
  Q('Comment sont les rues d\'une ville gallo-romaine ?', 'toutes droites | en cercle | en zigzag'),
  P('Lequel servait aux combats de gladiateurs ?', '~amphitheatre=l\'amphithéâtre | ~theatre3=le théâtre | ~temple3=le temple'),
  Q('Dans quelle ville peut-on voir des arènes romaines ?', 'Nîmes | Brest | Lille'),
  Q('Quel bâtiment avait des bassins chauds et froids ?', 'les thermes | le forum | le temple', '~hypocauste'),
  V(true, 'Lyon s\'appelait Lugdunum.'), V(false, 'Une ville romaine n\'avait ni rue ni place.'), V(true, 'Des monuments romains sont encore debout.'), V(false, 'Dans la ville romaine, il n\'y avait pas de boutiques.'));
add('G3-142',
  Q('Quel objet les Romains ont-ils adopté des Gaulois ?', 'le tonneau | la toge | l\'aqueduc', '~tonneau3'),
  Q('Quelle langue s\'est répandue en Gaule ?', 'le latin | l\'anglais | le grec', '~tablettelatin'),
  P('Lequel vient des Gaulois ?', '~braies3=les braies | ~toge3=la toge | ~tablettelatin=la tablette en latin'),
  Q('Un homme porte des braies et parle latin. Il est :', 'gallo-romain | égyptien | viking'),
  V(true, 'Beaucoup de mots français viennent du latin.'), V(false, 'Les Gaulois ne savaient pas travailler le fer.', '~forge3'), V(true, 'En Gaule romaine, on priait des dieux gaulois et romains.', '~dieustele'), V(false, 'Les Gaulois ont changé toutes leurs habitudes en un an.'), V(true, 'Dans une même maison, on pouvait trouver des objets gaulois et des objets romains.'), V(false, 'Dès que les Romains arrivent, plus personne ne porte de braies.'));

/* 6 où vit-on en France (semaines 18 à 20) */
add('G3-042',
  Q('Quel massif est colorié ?', 'les Alpes | les Pyrénées | les Vosges', 'fra:m.les Alpes'),
  Q('Quel massif est colorié ?', 'les Pyrénées | le Jura | les Alpes', 'fra:m.les Pyrénées'),
  Q('Quel massif est colorié ?', 'le Massif central | les Vosges | les Pyrénées', 'fra:m.le Massif central'),
  Q('Quel est le plus haut sommet de France ?', 'le mont Blanc | le puy de Dôme | le ballon d\'Alsace'),
  V(true, 'Une vieille montagne a des sommets arrondis.', '~montvieille'), V(false, 'Les Pyrénées sont au nord de la France.'), V(true, 'Il y a des montagnes en Corse.'), V(false, 'Le Jura est plus haut que les Alpes.'));
add('G3-414',
  Q('Quel fleuve est tracé en rouge ?', 'la Loire | la Seine | le Rhône', 'fra:f.la Loire'),
  Q('Quel fleuve est tracé en rouge ?', 'la Seine | la Garonne | le Rhin', 'fra:f.la Seine'),
  Q('Quel fleuve est tracé en rouge ?', 'le Rhône | la Loire | la Garonne', 'fra:f.le Rhône'),
  Q('Quel fleuve traverse Toulouse et Bordeaux ?', 'la Garonne | le Rhin | la Seine'),
  V(true, 'La Loire est le plus long fleuve de France.'), V(false, 'La Seine se jette dans la Méditerranée.'), V(true, 'Le Rhin sépare la France et l\'Allemagne.'), V(false, 'Le Rhône traverse Paris.'));
add('G3-133',
  Q('Quelle agglomération a le plus d\'habitants ?', 'Paris | Lille | Toulouse'),
  Q('Quelle ville est marquée par le point ?', 'Marseille | Lille | Paris', 'fra:v.Marseille'),
  Q('Quelle ville est marquée par le point ?', 'Lyon | Toulouse | Marseille', 'fra:v.Lyon'),
  Q('Qu\'est-ce qu\'une agglomération ?', 'une ville et les communes qui la touchent | un village et les champs autour | un groupe de pays voisins'),
  V(true, 'Lille est au nord de la France.', 'fra:v.Lille'), V(false, 'Toulouse est au bord de la Manche.'), V(true, 'Marseille est au bord de la Méditerranée.'), V(false, 'Lyon et Paris ont le même nombre d\'habitants.'));
add('G3-134',
  Q('Dans quel océan est La Réunion ?', 'l\'océan Indien | l\'océan Atlantique | l\'océan Arctique'),
  Q('Lequel est en Amérique du Sud ?', 'la Guyane | Mayotte | La Réunion'),
  Q('Lesquelles sont deux îles des Antilles ?', 'la Guadeloupe et la Martinique | Mayotte et La Réunion | la Corse et l\'île de Ré'),
  Q('Comment va-t-on le plus souvent de Paris à la Martinique ?', 'en avion | en voiture | en train'),
  V(true, 'La Réunion est une région de la France.'), V(false, 'La Guyane est une île.'), V(true, 'Il fait chaud en Guadeloupe en décembre.'), V(false, 'Il est la même heure à Paris et en Guyane.'));
add('G3-240',
  Q('Où y a-t-il souvent beaucoup d’habitants ?', 'dans les grandes vallées | au sommet des montagnes | au milieu des forêts'),
  Q('Commune A : 40 habitants pour 1 km². Commune B : 3 000. Laquelle est la plus peuplée pour la même surface ?', 'la commune B | la commune A | les deux pareil'),
  Q('Sur la carte, que montre la couleur foncée ?', 'beaucoup d\'habitants | peu d\'habitants | beaucoup de pluie', 'fra:d'),
  Q('Pourquoi y a-t-il peu d\'habitants en haute montagne ?', 'c\'est froid et en pente | c\'est interdit | il n\'y a pas d\'air'),
  V(true, 'La vallée du Rhône est très habitée.'), V(false, 'La France est peuplée partout de la même façon.'), V(true, 'La légende dit ce que veut dire chaque couleur.'), V(false, 'Peu habité veut dire que personne n\'y vit.'));

/* 7 se loger en France (semaines 21 à 23) */
add('G3-144',
  ...G('c',
    Q('Dans le centre ancien, comment sont souvent les rues ?', 'étroites | très larges | toutes droites'),
    Q('Que trouve-t-on au centre d\'une vieille ville ?', 'des maisons serrées et des boutiques | de grands champs et des prés | des entrepôts et des usines'),
    Q('Quel monument raconte l\'âge du centre ancien ?', 'une vieille église | un immeuble de verre | une station-service'),
    Q('Quel avantage a-t-on à habiter le centre ancien ?', 'on fait ses courses à pied | on a un grand jardin | on se gare facilement'),
    V(true, 'Dans une rue piétonne, on marche sans voitures.'), V(false, 'Le centre ancien est la partie la plus récente de la ville.'), V(true, 'On répare les vieilles façades pour les garder.'), V(false, 'Personne ne vit au centre des villes.')),
  ...G('g',
    Q('Beaucoup de logements dans de hauts immeubles semblables. C\'est :', 'un grand ensemble | un village | un lotissement'),
    Q('Quand a-t-on construit beaucoup de grands ensembles ?', 'il y a 50 à 70 ans | au Moyen Âge | l\'an dernier'),
    Q('Pourquoi les a-t-on construits ?', 'pour loger vite beaucoup de monde | pour protéger la ville | pour voir la mer'),
    Q('Dans un quartier récent, que prévoit-on souvent ?', 'des arbres et des pistes cyclables | des champs et des vignes | des rues très étroites'),
    V(true, 'Dans un grand ensemble, on prend souvent l\'ascenseur.'), V(false, 'Dans un grand ensemble, il n\'y a pas de voisins.'), V(true, 'Des écoles et des commerces accompagnent les immeubles.'), V(false, 'Un vieil immeuble ne peut pas être réparé.')),
  ...G('l',
    Q('Des maisons presque pareilles, chacune avec un petit jardin. C\'est :', 'un lotissement | un grand ensemble | un centre ancien'),
    Q('Où trouve-t-on le plus souvent un lotissement ?', 'au bord de la ville | au milieu du centre ancien | dans une forêt'),
    Q('Quel inconvénient a souvent le lotissement ?', 'il faut la voiture pour les courses | il y a trop de monde dans la rue | les immeubles sont trop hauts'),
    Q('Avant les maisons du lotissement, qu\'y avait-il souvent à cet endroit ?', 'des champs | des tours | une cathédrale'),
    V(true, 'Dans un lotissement, la plupart des maisons ont un jardin.'), V(false, 'Dans un lotissement, les maisons sont collées à des usines.'), V(true, 'Une impasse est une rue sans sortie.'), V(false, 'Un lotissement date de l\'époque romaine.')),
  ...G('v',
    Q('Autour du village, que voit-on souvent ?', 'des champs et des prés | des usines et des grues | une zone commerciale'),
    Q('Quel est l\'avantage du village ?', 'le calme et la nature | le métro | les grands magasins'),
    Q('Au centre du village, on trouve souvent :', 'une église et une mairie | des tours de bureaux | une gare de métro'),
    Q('Un village n\'a plus de boulanger. Quelle solution est possible ?', 'un camion qui vend le pain | construire un métro | ouvrir un grand magasin'),
    V(true, 'Un village a moins d\'habitants qu\'une ville.'), V(false, 'Tous les habitants d\'un village sont agriculteurs.'), V(true, 'Des habitants du village travaillent dans la ville voisine.'), V(false, 'Un village n\'a jamais d\'école.')));
T['G3-144'].splice(-1, 1, { ...V(false, 'Le village est toujours au bord de la mer.'), g: 'v' });
T['G3-144'].filter((x) => x.g === 'v')[3].wrong.splice(1, 1, 'attendre l\'été');
add('G3-145',
  Q('Quartier A : immeubles hauts, gare. Quartier B : maisons, jardins. Où y a-t-il le plus d\'habitants pour la même surface ?', 'dans le quartier A | dans le quartier B | autant dans les deux'),
  Q('Pour comparer deux paysages, que regarde-t-on ?', 'les mêmes choses dans les deux | une seule chose dans chacun | seulement les maisons'),
  Q('Qu\'est-ce qui est pareil dans une rue de ville et une rue de village ?', 'des gens y habitent | le métro y passe | il y a des tours'),
  Q('« Il y a du bruit, mais tout est proche. » De quel lieu parle-t-on ?', 'du centre-ville | d\'une ferme isolée | d\'une forêt'),
  V(true, 'Un même lieu a des avantages et des inconvénients.'), V(false, 'Deux quartiers d\'une même ville se ressemblent toujours.'), V(true, 'Deux élèves peuvent préférer deux quartiers différents.'), V(false, 'On juge un quartier sans regarder.'));
T['G3-145'][5] = V(false, 'Dans un paysage de ville, il n\'y a que des immeubles.'); T['G3-145'][7] = V(false, 'La photographie montre aussi ce qui est derrière le photographe.');
add('G3-413',
  Q('Sur un plan, comment voit-on les maisons ?', 'd\'en haut | de face | d\'en bas'),
  Q('Où cherche-t-on ce que veut dire une couleur du plan ?', 'dans la légende | dans le titre | au dos'),
  Q('Sur un plan, le petit carré vert montre un parc. Où l\'a-t-on lu ?', 'dans la légende | sur un panneau | dans un livre d\'histoire'),
  Q('Sur ce plan, le nord est en haut. Où est l\'est ?', 'à droite | à gauche | en bas'),
  V(true, 'Un plan est dessiné plus petit que le vrai quartier.'), V(false, 'Le plan montre les voitures qui passent.'), V(true, 'On tourne le plan pour qu\'il soit comme la rue.'), V(false, 'Un plan et une photographie, c\'est la même chose.'));
T['G3-413'][2] = Q('Le plan dit : 1 cm pour 100 m. L\'école est à 3 cm de la mairie. Quelle est la distance ?', '300 m | 3 m | 103 m');

/* 8 les premiers Capétiens (semaines 24 à 26) */
add('G3-146',
  Q('En quelle année Hugues Capet devient-il roi ?', 'en 987 | en 1987 | en 87', '~hugues'),
  Q('Qui choisit Hugues Capet ?', 'les grands seigneurs | tous les habitants | les enfants du roi', '~hc2'),
  Q('Pourquoi Hugues Capet fait-il sacrer son fils de son vivant ?', 'pour garder la couronne dans sa famille | pour partir gagner une guerre très loin | pour voyager dans tout le royaume', '~hc4'),
  Q('Comment appelle-t-on les descendants d\'Hugues Capet ?', 'les Capétiens | les Carolingiens | les Gaulois'),
  V(true, 'Le roi précédent était mort sans enfant.', '~hc1'), V(false, 'Hugues Capet commandait partout dans la France d\'aujourd\'hui.'), V(true, 'Hugues Capet a vécu après Charlemagne.'), V(false, 'Hugues Capet a été élu par un vote secret dans des urnes.'));
add('G3-147',
  Q('Dans quelle ville la plupart des rois sont-ils sacrés ?', 'à Reims | à Lyon | à Nîmes', '~cathedrale'),
  P('Quel est le premier geste du sacre ?', '~sacre1=(la promesse du roi) | ~sacre4=(la couronne) | ~sacre3=(les objets du roi)'),
  Q('Que montre la main de justice ?', 'que le roi juge | que le roi sait écrire | que le roi fait la guerre', '~mainjustice'),
  P('Quel objet le roi porte-t-il sur la tête ?', '~couronne3=(la couronne) | ~sceptre=(le sceptre) | ~mainjustice=(la main de justice)'),
  V(true, 'Le manteau du sacre porte des fleurs de lys.', '~manteausacre'), V(false, 'C\'est un soldat qui sacre le roi.'), V(true, 'Au Moyen Âge, on croit que le pouvoir du roi vient de Dieu.'), V(false, 'Le sacre se passe en secret, la nuit.'));
T['G3-147'][3] = Q('Avec quoi l\'archevêque touche-t-il le front du roi ?', 'de l\'huile | de l\'eau | de l\'or', '~sacre2');
add('G3-148',
  P('Quelle carte montre le domaine du roi en 987 ?', 'dom:987=(la plus petite tache) | dom:1223=(une tache moyenne) | dom:1328=(la plus grande tache)'),
  Q('Sur la carte, que montre le bleu ?', 'les terres où le roi commande lui-même | les terres de tous les grands seigneurs | les villes qui ont une cathédrale', 'dom:1223'),
  Q('Comment le domaine du roi s\'est-il agrandi ?', 'par des guerres, des mariages, des achats | en partageant ses terres | par un vote des habitants'),
  P('Quelle carte est la plus récente ?', 'dom:1328=(la plus grande tache) | dom:987=(la plus petite tache) | dom:1223=(une tache moyenne)'),
  V(true, 'La Normandie rejoint le domaine sous Philippe Auguste.'), V(false, 'En 987, le roi possède plus de terres que les grands seigneurs.', 'dom:987'), V(true, 'Le domaine est plus petit que le royaume.'), V(false, 'De 987 à 1328, le domaine rétrécit.'),
  V(true, 'En 1328, le roi a bien plus de terres que Hugues Capet.'), V(false, 'En 987, Marseille appartient au domaine du roi.'));
add('G3-149',
  ...G('p',
    Q('Quelle bataille Philippe Auguste gagne-t-il en 1214 ?', 'Bouvines | Alésia | Orléans', '~philippea'),
    Q('Qu\'a fait construire Philippe Auguste autour de Paris ?', 'un mur | un aqueduc | une voie romaine', '~murparis'),
    Q('Pourquoi Philippe Auguste fait-il paver des rues de Paris ?', 'à cause de la boue | pour les courses de chars | pour agrandir la ville', '~ruepavee'),
    Q('Quelle région Philippe Auguste prend-il au roi d\'Angleterre ?', 'la Normandie | la Corse | l\'Alsace'),
    V(true, 'Philippe Auguste devient roi à quinze ans.'), V(false, 'Philippe Auguste vivait avant Hugues Capet.'), V(true, 'Philippe Auguste a fait bâtir une grosse tour au Louvre.', '~tourlouvre'), V(false, 'Philippe Auguste a perdu presque toutes ses terres.')),
  ...G('b',
    Q('Quelle région appartenait à Aliénor ?', 'l\'Aquitaine | la Bretagne | la Savoie', '~alienor'),
    Q('Aliénor a été reine de France, puis reine :', 'd\'Angleterre | d\'Espagne | de Sicile', '~alienor'),
    Q('Pourquoi Blanche de Castille gouverne-t-elle ?', 'son fils est trop jeune | son fils ne veut pas être roi | elle a gagné un vote', '~blanche'),
    Q('Quel âge a Louis IX quand il devient roi ?', '12 ans | 30 ans | 50 ans', '~louis9'),
    V(true, 'Blanche était la petite-fille d\'Aliénor.'), V(false, 'Au Moyen Âge, aucune femme n\'a gouverné.'), V(true, 'On ne connaît pas le vrai visage d\'Aliénor.'), V(false, 'Blanche de Castille était la femme de Louis IX.')),
  ...G('j',
    Q('Où est née Jeanne d\'Arc ?', 'à Domrémy | à Paris | à Rouen'),
    Q('Quelle ville Jeanne aide-t-elle à délivrer en 1429 ?', 'Orléans | Calais | Bouvines', '~orleans3'),
    Q('Où Jeanne conduit-elle Charles VII ?', 'à Reims, pour le sacre | à Paris, pour la fête | à Calais, pour la paix', '~charles7'),
    Q('Contre qui Charles VII est-il en guerre ?', 'le roi d\'Angleterre | l\'empereur de Rome | le chef des Gaulois', '~charles7'),
    V(true, 'Charles VII était un roi Valois.'), V(false, 'Jeanne d\'Arc est devenue reine de France.'), V(true, 'La guerre a continué après la mort de Jeanne.'), V(false, 'Jeanne d\'Arc a vécu en même temps qu\'Hugues Capet.')));

/* 9 travailler en France (semaines 27 à 29) */
add('G3-150',
  ...G('a',
    P('Quelle machine récolte le blé ?', '~moissonneuse=la moissonneuse | ~moulin3=le moulin | ~petrin3=le pétrin'),
    Q('Que voit-on dans un paysage agricole ?', 'des champs et des prés | des tours de bureaux | des grues et des quais'),
    Q('Où pousse le raisin ?', 'dans une vigne | dans un silo | dans une serre à fraises'),
    Q('Dans un croquis, que dessine-t-on ?', 'les grandes zones et une légende | chaque arbre et chaque maison | seulement les personnes'),
    V(true, 'Un silo sert à garder les grains.'), V(false, 'Dans un paysage agricole, personne ne travaille.'), V(true, 'Une agricultrice utilise des machines et un ordinateur.', '~agricultrice'), V(false, 'Le blé se récolte en janvier.')),
  ...G('i',
    Q('Que fait-on dans une usine ?', 'on fabrique des objets | on vend des maisons | on cultive du blé'),
    Q('À quoi sert un entrepôt ?', 'à garder les marchandises | à fabriquer du fer | à loger des familles'),
    Q('Pourquoi une usine est-elle près d\'un port ?', 'les marchandises arrivent par bateau | les ouvriers habitent sur les bateaux | l\'eau de mer sert à tout fabriquer'),
    Q('Que fait la grue du port ?', 'elle décharge les bateaux | elle éclaire le quai | elle nettoie l\'eau'),
    V(true, 'Un train peut transporter des marchandises.'), V(false, 'Toutes les usines ont une cheminée qui fume.'), V(true, 'Certains travaillent la nuit à l\'usine.'), V(false, 'Un paysage industriel est un paysage naturel.')),
  ...G('z',
    Q('De grands magasins et un parking, au bord de la ville. C\'est :', 'une zone commerciale | un quartier d\'affaires | un village'),
    Q('De hautes tours de bureaux près d\'une gare. C\'est :', 'un quartier d\'affaires | une zone commerciale | un port'),
    Q('Comment va-t-on souvent à la zone commerciale ?', 'en voiture | à pied depuis le centre | en avion'),
    Q('À quel moment y a-t-il le plus de monde dans le quartier d\'affaires ?', 'un mardi à 9 heures | un dimanche soir | la nuit'),
    V(true, 'Des agents nettoient les bureaux tôt le matin.'), V(false, 'Dans un quartier d\'affaires, on ne voit pas de restaurants.'), V(true, 'Un parking prend beaucoup de place.'), V(false, 'Une zone commerciale est au milieu des vieilles rues.')),
  ...G('t',
    Q('En août, la station au bord de la mer est pleine. Pourquoi ?', 'ce sont les vacances | c\'est la rentrée | il fait froid'),
    Q('Quel métier trouve-t-on l\'été sur la plage ?', 'la maîtresse nageuse | la moissonneuse | le mineur'),
    Q('Quand une station de ski a-t-elle le plus de visiteurs ?', 'en février | en juin | en octobre'),
    Q('Que veut dire « travail saisonnier » ?', 'un travail de quelques mois | un travail de toute la vie | un travail de nuit'),
    V(true, 'Des habitants vivent dans la station toute l\'année.'), V(false, 'Dans une station touristique, personne ne travaille.'), V(true, 'Les touristes logent à l\'hôtel ou au camping.'), V(false, 'La plage reste propre sans que personne ne la nettoie.')));
{ const t = T['G3-150'].filter((x) => x.g === 't'); t[1].right = 'la surveillante de baignade'; t[1].wrong = ['la conductrice de grue', 'le boulanger de nuit']; }
add('G3-716',
  P('Quelle étape vient juste après la moisson ?', '~moulin3=(le moulin) | ~four3=(le four) | ~boulangerie3=(la boulangerie)', '~moissonneuse'),
  Q('Que fait le meunier ?', 'il écrase les grains | il sème le blé | il cuit le pain', '~moulin3'),
  Q('De quoi est faite la farine ?', 'de grains écrasés | de pain sec | de paille coupée', '~sacfarine3'),
  P('Que fait-on avec la farine avant de cuire le pain ?', '~petrin3=(on pétrit la pâte) | ~champble3=(on cultive le blé) | ~baguettes3=(on vend le pain)'),
  V(true, 'Le meunier travaille avant le boulanger.'), V(false, 'Le blé est moulu dans le four.'), V(true, 'La pâte repose et gonfle avant la cuisson.'), V(false, 'L\'usine à pain fait pousser le blé.', '~painusine'));
add('G3-429',
  Q('Un conducteur, une :', 'conductrice | conducteuse | conducteur'),
  Q('Un mécanicien, une :', 'mécanicienne | mécanicière | mécanicien', '~mecanicienne'),
  Q('Qui peut conduire une grue ?', 'une femme ou un homme | un homme seulement | une femme seulement', '~grutiere'),
  Q('« Ce n\'est pas un métier de garçon. » Que réponds-tu ?', '« Chacun choisit son métier. » | « Tu as raison. » | « Demande à une fille. »'),
  V(true, 'Un homme peut être sage-femme.', '~sagefemme'), V(false, 'La loi réserve certains métiers aux hommes.'), V(true, 'On devient pompière en se formant.', '~pompiere'), V(false, 'En CP, c\'est toujours une maîtresse qui fait la classe.', '~maitrecp'));

/* 10 l'autorité du roi, la guerre de Cent Ans (semaines 30 et 31) */
add('G3-038',
  Q('Pourquoi le roi lève-t-il des impôts ?', 'pour payer l\'armée et les officiers | pour nourrir tous les habitants | pour payer les maires des villages', '~coffreimpot'),
  Q('Que font les officiers du roi dans les provinces ?', 'ils font appliquer ses ordres | ils choisissent le roi | ils jouent dans les tournois', '~officierroi'),
  P('Quel objet montre la monnaie du roi ?', '~francacheval=(le franc) | ~parcheminroi=(le parchemin) | ~balancejust=(la balance)'),
  Q('Pourquoi une seule monnaie est-elle utile au roi ?', 'elle sert dans tout le royaume | elle est bien plus légère | elle est toujours en or'),
  V(true, 'Le roi peut rendre la justice.', '~balancejust'), V(false, 'Le roi allait lui-même dans chaque village chaque jour.'), V(true, 'Une armée permanente reste prête, même en temps de paix.', '~armeeroi'), V(false, 'Au Moyen Âge, les ordres du roi arrivaient en une heure.'));
add('G2-832',
  Q('Quels rois se battent pendant la guerre de Cent Ans ?', 'ceux de France et d\'Angleterre | ceux de Rome et de Gaule | ceux d\'Espagne et d\'Italie'),
  Q('La guerre dure de 1337 à 1453. Combien d\'années ?', '116 ans | 100 ans | 16 ans'),
  Q('Comment les paysans vivent-ils la guerre ?', 'leurs champs sont abandonnés | ils vivent dans les châteaux | ils gagnent beaucoup d\'argent', '~champabandonne'),
  P('Quel est le blason du roi de France ?', '~blasonfr=(les fleurs de lys) | ~blasonang=(les léopards)'),
  V(true, 'Pendant la guerre de Cent Ans, il y a de longues trêves.'), V(false, 'La guerre finit par la victoire du roi d\'Angleterre.'), V(true, 'En 1453, les Anglais ne gardent que Calais.', '~calaisville'), V(false, 'Pendant la guerre de Cent Ans, on s\'est battu chaque jour.'));
add('G3-416',
  Q('Lequel de ces rois est le premier ?', 'Hugues Capet, 987 | Philippe Auguste, 1180 | Charles VII, 1422'),
  Q('Louis IX devient roi en 1226. Il vient après :', 'Philippe Auguste, 1180 | Charles VII, 1422 | Jean le Bon, 1350'),
  Q('En 1328, le roi meurt sans fils. Quelle famille règne ensuite ?', 'les Valois | les Romains | les Carolingiens'),
  Q('Entre 987 et 1328, combien d\'années environ ?', '340 ans | 40 ans | 1 300 ans'),
  V(true, 'Les Valois sont des cousins des Capétiens directs.'), V(false, 'Sur la frise, la date près du nom dit quand le roi est né.'), V(true, 'Hugues Capet a régné avant Charles VII.'), V(false, 'Jeanne d\'Arc a rencontré Philippe Auguste.'));
add('G3-418',
  P('Lequel n\'a jamais existé ?', '~dragonfilm=le dragon | ~tournoi=le tournoi | ~chateaufort=le château fort'),
  Q('Dans un film, un chevalier mange des frites. Pourquoi est-ce une erreur ?', 'la pomme de terre n\'est pas encore en Europe | les chevaliers ne mangent que de la viande | la friture n\'est pas permise au château'),
  Q('Comment sait-on qu\'il y avait des tournois ?', 'par des textes de l\'époque | par des photographies | par des films anciens', '~tournoi'),
  Q('Dans un film, un chevalier porte une montre. Que dis-tu ?', 'les montres n\'existaient pas encore | tous les chevaliers en avaient une | seul le roi en avait une'),
  V(true, 'Un film peut mélanger le vrai et l\'inventé.'), V(false, 'Un film historique a été tourné à l\'époque des chevaliers.'), V(true, 'Une armure protégeait le corps du chevalier.', '~chevalierarmure'), V(false, 'On a filmé de vrais chevaliers au Moyen Âge.'));

/* 11 en sécurité (semaines 32 et 33) */
add('G3-731',
  Q('Avant quel âge le casque est-il obligatoire à vélo ?', 'avant 12 ans | avant 6 ans | avant 9 ans', '~casque3'),
  Q('Combien de freins doit avoir un vélo ?', 'deux | un | quatre'),
  Q('À quoi sert le catadioptre ?', 'à renvoyer la lumière | à freiner plus vite | à prévenir les piétons'),
  P('Qu\'est-ce qui rend le cycliste visible, la nuit, hors de la ville ?', '~giletjaune3=(le gilet jaune) | ~montre3=(la montre)'),
  V(true, 'Un casque se porte attaché.', '~casque3'), V(false, 'La sonnette sert seulement à jouer.'), V(true, 'On vérifie les freins avant de partir.'), V(false, 'Les jours de pluie, les lumières du vélo ne servent à rien.'));
T['G3-731'][3] = Q('Qu\'est-ce qui rend le cycliste visible, la nuit, hors de la ville ?', 'le gilet jaune | un casque noir | la sonnette', '~giletjaune3');
add('G3-214',
  P('Quel panneau dit : arrête-toi complètement ?', '~sstop=(le stop) | ~scedez=(cédez le passage) | ~szone30=(la zone 30)'),
  P('Quel panneau montre une piste cyclable ?', '~spiste=(le rond bleu) | ~svelonon=(le rond rouge) | ~spietons=(le carré bleu)'),
  Q('Que veut dire ce panneau ?', 'je n\'entre pas | je m\'arrête puis je passe | je roule vite', '~ssens'),
  Q('Au carrefour, il n\'y a aucun panneau. Qui passe en premier ?', 'celui qui vient de droite | celui qui vient de gauche | le plus rapide'),
  V(true, 'Avant de tourner, je regarde toujours derrière et je tends le bras.'), V(false, 'À vélo, on n\'a pas à respecter le stop.', '~sstop'), V(true, 'Ce panneau interdit la rue aux vélos.', '~svelonon'), V(false, 'À neuf ans, on a le droit de rouler à vélo sur le trottoir.'));
add('G3-732',
  Q('Tu passes près des voitures garées. Quelle distance gardes-tu ?', '1 mètre environ | 10 centimètres | aucune', '~portiere'),
  Q('Pourquoi reste-t-on loin d\'un camion qui tourne ?', 'le conducteur ne nous voit pas partout | le camion fait trop de bruit pour nous | le camion roule toujours trop vite', '~feutourne'),
  Q('Une voiture sort du garage. Que fais-tu ?', 'je ralentis et je vérifie que l\'on m\'a vu | j\'accélère | je roule', '~garage3'),
  Q('Un ballon roule sur la route. Que risque-t-il d\'arriver ?', 'un enfant court après | le ballon revient seul | la route se ferme'),
  V(true, 'L\'angle mort est l\'endroit que le conducteur ne voit pas.'), V(false, 'Si je vois le camion, le conducteur me voit.'), V(true, 'Il faut plus de place pour freiner quand la route est mouillée.'), V(false, 'On peut écouter de la musique au casque sur son vélo.'));
T['G3-732'][2].wrong = ['j\'accélère pour passer avant elle', 'je continue tout droit sans ralentir'];
add('G3-887',
  P('Quel est le bon geste pour une brûlure ?', '~mainrobinet=(l\'eau du robinet) | ~pochefroide=(la poche de glace)'),
  P('Un élève saigne du nez. Quelle position est la bonne ?', '~nezavant=(la tête en avant) | ~nezarriere=(la tête en arrière)'),
  Q('Combien de temps met-on la brûlure sous l\'eau ?', 'au moins 10 minutes | 10 secondes | toute la nuit', '~mainrobinet'),
  Q('Ton camarade s\'est écorché le genou. Que fait-on ?', 'on lave à l\'eau et au savon | on laisse sécher le sang | on frotte avec la manche', '~plaiegenou'),
  V(true, 'Je préviens toujours un adulte.'), V(false, 'On perce la cloque d\'une brûlure.'), V(true, 'Le 15 est le numéro du Samu.', '~tel15'), V(false, 'On touche le sang d\'un camarade à main nue.'));
T['G3-887'][6] = V(true, 'Pour une bosse, on pose du froid dans un linge.', '~plaiebosse');
add('G3-607',
  Q('Le feu est dans ton logement. Que fais-tu ?', 'je sors et je ferme la porte | je me cache sous mon lit | je prends d\'abord mon cartable'),
  Q('Il y a de la fumée dans l\'escalier, pas chez toi. Que fais-tu ?', 'je reste et je ferme la porte | je descends en courant | je prends l\'ascenseur', '~escalierfumee'),
  Q('À quoi sert le linge mouillé en bas de la porte ?', 'à arrêter la fumée | à éteindre le feu | à ouvrir la porte', '~lingeporte'),
  Q('Quel numéro appelles-tu pour un incendie ?', 'le 18 ou le 112 | le 15 ou le 119 | le 119 ou le 3018'),
  V(true, 'Le détecteur de fumée est obligatoire dans les logements.'), V(false, 'On prend l\'ascenseur pour aller plus vite.', '~ascenseurnon'), V(true, 'Après l\'évacuation, on se retrouve au point de rencontre.', '~pointrencontre'), V(false, 'Après être sorti, on retourne chercher son doudou.'));

/* 12 le bien commun (semaines 34 à 36) */
add('G2-747',
  Q('24 élèves votent. Combien de voix faut-il au moins pour avoir plus de la moitié ?', '13 voix | 12 voix | 24 voix'),
  Q('Piscine 9 voix, musée 7 voix, forêt 6 voix. La piscine a-t-elle plus de la moitié ?', 'non | oui | on ne peut pas savoir'),
  Q('Ceux qui voulaient le musée ont perdu. Que peuvent-ils faire ?', 'proposer le musée une autre fois | partir seuls au musée | redemander un vote jusqu\'à gagner'),
  Q('Quelle question ne se met pas au vote ?', 'Tom a-t-il le droit de jouer ? | Quel livre lire ? | Quel jeu choisir ?'),
  V(true, 'Ceux qui ont perdu ont encore le droit de donner leur avis.'), V(false, 'La majorité peut enlever un droit à quelqu\'un.'), V(true, 'On peut voter une seconde fois entre les deux premiers choix.'), V(false, 'La majorité a toujours raison.'));
add('G3-789',
  Q('« Je veux un banc, car des personnes âgées passent ici. » Quelle est la raison ?', 'des personnes âgées passent ici | je veux un banc | il n\'y a pas de raison', '~placevide'),
  Q('Lequel est utile à beaucoup d\'habitants ?', 'un jardin public | la piscine d\'une seule famille | le garage de Lucas', '~placejardin'),
  Q('Tu n\'es pas d\'accord avec Zoé. Que dis-tu ?', '« Je comprends, mais je pense que… » | « Tu dis n\'importe quoi. » | « Tais-toi. »'),
  Q('Quel mot annonce une raison ?', 'car | mais | puis'),
  V(true, 'On peut changer d\'avis après avoir écouté.'), V(false, 'Celui qui parle le plus fort a la meilleure raison.'), V(true, 'Deux avis différents peuvent avoir chacun une bonne raison.'), V(false, 'L\'intérêt général, c\'est ce que veut le plus riche.'));
add('G3-238',
  P('Une maison brûle. Qui vient ?', '~camionpompiers=(les pompiers) | ~voiturepolice=(la police)'),
  Q('Une personne respire très mal. Quel numéro appelles-tu ?', 'le 15 | le 3018 | le 119', '~ambulance3'),
  Q('On a volé un vélo. Qui prévient-on ?', 'la police | le Samu | les pompiers'),
  Q('Avec quel argent paie-t-on les services publics ?', 'les impôts | la vente de gâteaux | l\'argent des pompiers'),
  V(true, 'Le 112 marche dans toute l\'Europe.'), V(false, 'L\'hôpital soigne seulement les personnes riches.'), V(true, 'L\'école publique est un service public.'), V(false, 'On peut appeler le 18 pour demander l\'heure.'));
T['G3-238'][0] = Q('Une maison brûle. Qui vient éteindre le feu ?', 'les pompiers | la police | le maire');
add('G3-898',
  Q('Que donne un bénévole ?', 'son temps | sa maison | son salaire'),
  Q('Combien de personnes au moins pour créer une association « loi de 1901 » ?', 'deux | dix | cent'),
  Q('Une association vend des gâteaux. À quoi sert l\'argent ?', 'au but de l\'association | à payer les bénévoles | à enrichir le président'),
  Q('Quel est le but d\'une association d\'aide alimentaire ?', 'donner à manger à ceux qui en ont besoin | vendre des repas pour gagner de l\'argent | apprendre à cuisiner aux élèves', '~cartonsaide'),
  V(true, 'Un club de sport peut être une association.'), V(false, 'Le président de l\'association choisit toujours seul.'), V(true, 'Un bénévole peut avoir un métier.'), V(false, 'Les associations sont interdites aux enfants.'));
add('G2-033',
  Q('Que change la loi de 1881 ?', 'l\'école devient gratuite | l\'école devient payante | l\'école devient plus longue'),
  Q('Que demande la loi de 1882 ?', 'l\'instruction de tous les enfants | un uniforme pour tous les élèves | une cantine dans chaque école', '~classe1882'),
  Q('Que demande la loi de 2005 ?', 'd\'accueillir les élèves handicapés | de payer l\'école | de fermer les cantines', '~classeauj'),
  Q('Dans certains pays, l\'école est trop loin. Quel droit est difficile à exercer ?', 'le droit d\'apprendre | le droit de vote | le droit de conduire', '~ecoleloin'),
  V(true, 'L\'école est un droit pour toutes les filles et tous les garçons.'), V(false, 'Tous les enfants du monde vont à l\'école.'), V(true, 'Autrefois, beaucoup d\'enfants travaillaient aux champs.'), V(false, 'L\'école publique est réservée à certaines familles.'));
add('G3-241',
  Q('« Samedi, 80 personnes ont nettoyé la plage. » À quelle question répond « samedi » ?', 'Quand ? | Où ? | Qui ?'),
  Q('« Samedi, 80 personnes ont nettoyé la plage. » À quelle question répond « 80 personnes » ?', 'Qui ? | Quoi ? | Pourquoi ?'),
  Q('Laquelle est un avis ?', '« La fête était très belle. » | « La fête a duré deux heures. » | « La fête a eu lieu à Lyon. »'),
  Q('Avant de répéter une nouvelle, que fait-on ?', 'on cherche d\'où elle vient | on ajoute un détail | on la dit à tout le monde'),
  V(true, 'Un fait peut se vérifier.'), V(false, 'Une rumeur est une information vérifiée.'), V(true, 'Un journaliste interroge plusieurs personnes.'), V(false, 'On connaît un article quand on a lu son titre.'));
};

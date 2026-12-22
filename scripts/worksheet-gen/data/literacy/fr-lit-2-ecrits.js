/**
 * fr-lit-2-ecrits.js — the French CE1 pages on writing, recipes, letters, corrections, talks and debates whose task exists in
 * another language (Batch fr-lit-2, Daily Teaching System, 2026-12-22). Own texts. Page code: types/_shared/native/_fr-lit-2-ecrits.js.
 */
'use strict';

/* ================================================================ G2-740 instructions: the order of the steps is the only possible one */
const NOTICE = [
  { t: 'Semer un haricot', m: ['un pot', 'de la terre', 'un haricot sec', 'de l’eau'], x: ['un marteau', 'de la colle'], e: ['Remplir le pot de terre.', 'Creuser un petit trou dans la terre.', 'Poser le haricot au fond du trou.', 'Reboucher le trou avec un peu de terre.', 'Arroser et attendre la première feuille.'], q: ['On oublie de creuser. Que se passe-t-il ?', 'Le haricot reste sur la terre.', ['Le pot se casse.', 'La terre devient bleue.']] },
  { t: 'Préparer une citronnade', m: ['deux citrons', 'un couteau', 'un presse-citron', 'une carafe d’eau', 'un peu de sucre'], x: ['un tournevis', 'du papier'], e: ['Laver les citrons.', 'Couper les citrons propres en deux avec un adulte.', 'Presser les moitiés de citron.', 'Verser le jus dans la carafe d’eau.', 'Goûter la boisson, puis ajouter un peu de sucre.'], q: ['On oublie de presser les citrons. Que se passe-t-il ?', 'Il n’y a pas de jus.', ['L’eau devient chaude.', 'La boisson est trop sucrée.']] },
  { t: 'Fabriquer un marque-page poisson', m: ['du carton', 'des ciseaux', 'une perforatrice', 'un ruban'], x: ['une casserole', 'de l’eau'], e: ['Dessiner un poisson sur le carton.', 'Découper le poisson.', 'Percer un trou dans la queue du poisson découpé.', 'Passer le ruban dans le trou.', 'Nouer le ruban.'], q: ['On oublie de nouer le ruban. Que se passe-t-il ?', 'Le ruban sort du trou.', ['Le poisson change de couleur.', 'Le carton fond.']] },
  { t: 'Peindre un caillou coccinelle', m: ['un caillou rond', 'de l’eau', 'un chiffon', 'un pinceau', 'de la peinture rouge et noire'], x: ['une aiguille', 'du sucre'], e: ['Laver le caillou.', 'Sécher le caillou propre avec le chiffon.', 'Peindre le caillou sec en rouge.', 'Ajouter des points noirs sur le rouge.', 'Poser la coccinelle finie devant la fenêtre.'], q: ['On oublie de sécher le caillou. Que se passe-t-il ?', 'La peinture coule sur le caillou mouillé.', ['Le caillou devient plus gros.', 'Le chiffon se casse.']] },
  { t: 'Fabriquer un instrument à secouer', m: ['une petite bouteille vide', 'du riz', 'un bouchon', 'un entonnoir'], x: ['un citron', 'une règle'], e: ['Rincer la bouteille vide.', 'Laisser sécher la bouteille rincée.', 'Verser le riz dans la bouteille sèche.', 'Visser le bouchon.', 'Secouer la bouteille fermée en rythme.'], q: ['On oublie de visser le bouchon. Que se passe-t-il ?', 'Le riz tombe partout.', ['Le riz cuit.', 'La bouteille s’envole.']] },
];
/** instructions the child carries out in the drawing frame */
const DESSINE = [
  ['Tracer une ligne au milieu du cadre.', 'Dessiner un soleil au-dessus de la ligne.', 'Dessiner deux poissons au-dessous de la ligne.', 'Colorier le plus gros poisson en rouge.'],
  ['Dessiner un grand rond au milieu du cadre.', 'Ajouter deux yeux et une bouche dans le rond.', 'Dessiner un chapeau pointu au-dessus du rond.', 'Colorier le chapeau en vert.'],
  ['Dessiner une maison à gauche du cadre.', 'Dessiner un arbre à droite du cadre.', 'Tracer un chemin entre la maison et l’arbre.', 'Colorier le toit de la maison en bleu.'],
  ['Dessiner une table au milieu du cadre.', 'Dessiner un vase sur la table.', 'Ajouter trois fleurs dans le vase.', 'Dessiner un chat sous la table.'],
  ['Dessiner un bateau au milieu du cadre.', 'Tracer des vagues sous le bateau.', 'Dessiner un nuage à droite, en haut.', 'Colorier la voile du bateau en jaune.'],
];

/* ================================================================ G2-741 recipes: the ingredients come first */
const RECETTES = [
  { t: 'Les crêpes de la Chandeleur', i: ['250 g de farine', '4 œufs', 'un demi-litre de lait', 'une pincée de sel'], e: [['___ la farine et le sel dans un saladier.', 'Verser', ['Éplucher', 'Couper']], ['___ les œufs un par un sur la farine.', 'Casser', ['Plier', 'Peler']], ['Ajouter le lait aux œufs et ___ sans faire de grumeaux.', 'mélanger', ['découper', 'griller']], ['Laisser ___ la pâte une heure.', 'reposer', ['courir', 'brûler']], ['Faire ___ les crêpes avec un adulte.', 'cuire', ['geler', 'laver']]] },
  { t: 'La salade de fruits', i: ['2 bananes', '2 pommes', '1 orange', 'une grappe de raisin'], e: [['___ les pommes et le raisin sous l’eau.', 'Laver', ['Griller', 'Plier']], ['___ les pommes propres, les bananes et l’orange avec un adulte.', 'Éplucher', ['Casser', 'Verser']], ['___ les fruits épluchés en petits morceaux avec un adulte.', 'Couper', ['Souffler', 'Visser']], ['___ les morceaux et le raisin dans un saladier.', 'Mélanger', ['Repasser', 'Coudre']], ['Mettre la salade au frais et la ___ dans des bols.', 'servir', ['visser', 'planter']]] },
  { t: 'Le gâteau au yaourt', i: ['1 pot de yaourt', 'un demi-pot d’huile', '3 œufs', '2 pots de sucre', '3 pots de farine', '1 sachet de levure'], e: [['___ le yaourt et l’huile dans un grand bol.', 'Verser', ['Éplucher', 'Couper']], ['___ les œufs dans le bol, sur le yaourt.', 'Casser', ['Peler', 'Râper']], ['Ajouter aux œufs le sucre, la farine et la levure, puis ___.', 'mélanger', ['éplucher', 'geler']], ['Verser la pâte dans un ___.', 'moule', ['verre', 'four']], ['Faire ___ le gâteau au four avec un adulte.', 'cuire', ['bouillir', 'laver']]] },
  { t: 'Les tartines aux radis', i: ['4 tranches de pain', 'du fromage frais', '8 radis en rondelles', 'un peu de sel'], e: [['___ le fromage frais sur le pain.', 'Étaler', ['Éplucher', 'Souffler']], ['___ les rondelles de radis sur le fromage.', 'Poser', ['Visser', 'Boire']], ['Ajouter une ___ de sel sur les radis.', 'pincée', ['tranche', 'bouteille']], ['___ les tartines salées en deux avec un adulte.', 'Couper', ['Verser', 'Peler']], ['Servir les moitiés de tartine sur une ___.', 'assiette', ['cuillère', 'casserole']]] },
  { t: 'Les brochettes de fruits', i: ['8 fraises', '2 pommes', '8 piques en bois'], e: [['___ les fraises et les pommes sous l’eau.', 'Laver', ['Griller', 'Casser']], ['___ les pommes propres avec un adulte.', 'Éplucher', ['Verser', 'Plier']], ['___ les pommes épluchées en gros morceaux avec un adulte.', 'Couper', ['Visser', 'Plier']], ['___ les morceaux de pomme et les fraises sur les piques.', 'Enfiler', ['Étaler', 'Verser']], ['Ranger les brochettes sur une ___.', 'assiette', ['cuillère', 'bouteille']]] },
];
const RECETTE_SUJETS = ['une tartine rigolote', 'une boisson aux fruits', 'une salade de toutes les couleurs', 'un goûter pour un géant', 'une potion de sorcière'];

/* ================================================================ G2-673 letters */
const LETTRES = [
  { l: 'Lyon, le 12 mai', a: 'Chère Mamie,', c: ['Merci pour le joli pull bleu. Il est très chaud.', 'Hier, je l’ai mis pour aller au parc.', 'Est-ce que tu viens nous voir cet été ?'], f: 'Je t’embrasse fort.', s: 'Noé', e: ['Madame Rose Morel', '12 rue des Lilas', '38000 GRENOBLE'], de: 'Noé écrit à sa grand-mère.' },
  { l: 'Nantes, le 3 juin', a: 'Cher Karim,', c: ['Samedi, je fête mes huit ans.', 'Nous mangerons un gâteau et nous jouerons dans le jardin.', 'Peux-tu venir à trois heures ?'], f: 'À bientôt !', s: 'Awa', e: ['Karim Benali', '8 rue du Port', '44000 NANTES'], de: 'Awa écrit à un ami.' },
  { l: 'Strasbourg, le 9 octobre', a: 'Chère Inès,', c: ['Ma nouvelle école est grande et claire.', 'Dans la cour, il y a un vieux tilleul.', 'Comment vont les copains de la classe ?'], f: 'Je pense à toi.', s: 'Jeanne', e: ['Inès Garcia', '5 place du Marché', '21000 DIJON'], de: 'Jeanne écrit à une amie.' },
  { l: 'Lille, le 20 janvier', a: 'Cher Papi,', c: ['Ici, il y a beaucoup de neige.', 'Avec Malo, j’ai fait un énorme bonhomme.', 'Est-ce qu’il neige aussi chez toi ?'], f: 'Je t’embrasse.', s: 'Léa', e: ['Monsieur Paul Petit', '24 rue du Moulin', '29200 BREST'], de: 'Léa écrit à son grand-père.' },
  { l: 'Marseille, le 2 juillet', a: 'Chère Léa,', c: ['Je suis au bord de la mer depuis lundi.', 'J’ai appris à nager sous l’eau.', 'Que fais-tu pendant les vacances ?'], f: 'À très vite !', s: 'Malo', e: ['Léa Dubois', '17 avenue de la Gare', '37000 TOURS'], de: 'Malo écrit à une amie.' },
];
const PARTIES = ['le lieu et la date', 'la formule du début', 'le message', 'la formule de la fin', 'la signature'];
const LETTRE_SUJETS = [['un ami ou une amie', 'l’inviter à une fête'], ['une personne de ta famille', 'la remercier pour un cadeau'], ['un camarade malade', 'lui donner des nouvelles de la classe'], ['l’auteur d’un livre', 'dire ce que tu as aimé et poser une question'], ['une voisine ou un voisin', 'demander de garder tes plantes']];

/* ================================================================ G2-735 the story map, G2-736 the six sentences */
const CARTE = [
  { p: 'un petit dragon', l: 'dans une grotte', b: 'Il ne sait pas cracher du feu.', s: 'Une grenouille lui donne du piment.', x: 'Il a deux petites ailes vertes dans le dos.' },
  { p: 'une boulangère', l: 'dans un village', b: 'Son four est en panne.', s: 'Les voisins lui prêtent leurs fours.', x: 'Elle a un grand tablier blanc.' },
  { p: 'un vieux pirate', l: 'sur un bateau', b: 'Il a perdu sa carte au trésor.', s: 'Son perroquet récite la carte par cœur.', x: 'La mer est bleue.' },
  { p: 'une petite étoile', l: 'dans le ciel', b: 'Elle a peur du noir.', s: 'La lune lui tient la main.', x: 'Il est minuit et il fait doux.' },
  { p: 'un robot jardinier', l: 'dans un grand parc', b: 'Il arrose les gens au lieu des fleurs.', s: 'Une petite fille répare ses lunettes.', x: 'Il est tout gris.' },
];
const IDEES = [{ p: ['une sorcière distraite', 'un écureuil inventeur', 'une princesse sportive'], l: ['dans une forêt', 'à la piscine', 'dans un château'], b: ['un objet a disparu', 'quelqu’un est perdu', 'une machine ne marche plus'] }, { p: ['un ours frileux', 'une facteure rapide', 'un géant timide'], l: ['à la montagne', 'dans une gare', 'sur une île'], b: ['un pont est cassé', 'il fait trop froid', 'une lettre est mouillée'] }, { p: ['une souris pilote', 'un cuisinier très bavard', 'une fée myope'], l: ['dans un grenier', 'au marché', 'dans les nuages'], b: ['la clé est perdue', 'personne n’a faim', 'la nuit ne vient plus'] }, { p: ['un lapin musicien', 'une exploratrice', 'un fantôme peureux'], l: ['dans un théâtre', 'dans le désert', 'dans une vieille maison'], b: ['le tambour est muet', 'il n’y a plus d’eau', 'un bruit étrange revient'] }, { p: ['une girafe trop petite', 'un maçon rêveur', 'une sirène curieuse'], l: ['dans la savane', 'sur un chantier', 'au fond de la mer'], b: ['les feuilles sont trop hautes', 'la maison penche', 'un bateau est coincé'] }];
/** six sentences: 0-1 beginning, 2 problem (Soudain), 3-4 what happens (Alors), 5 end (Enfin) */
const RECITS = [
  { t: 'Le petit dragon', s: ['Un jour, un petit dragon veut faire griller des pommes.', 'Il allume un grand feu de bois.', 'Soudain, le vent emporte toutes ses pommes.', 'Alors, il appelle son amie la grenouille.', 'Elle ramasse les pommes une par une.', 'Enfin, les deux amis partagent un bon goûter.'] },
  { t: 'Le trésor du pirate', s: ['Un jour, un vieux pirate arrive sur une île.', 'Il suit sa carte et compte cent pas.', 'Soudain, sa carte tombe dans l’eau.', 'Alors, son perroquet récite toute la carte.', 'Le pirate creuse sous un palmier.', 'Enfin, il ouvre un coffre plein de livres.'] },
  { t: 'La petite étoile', s: ['Un jour, une petite étoile se réveille trop tôt.', 'Elle brille toute seule dans le ciel.', 'Soudain, un gros nuage la cache.', 'Alors, elle appelle la lune.', 'La lune souffle sur le nuage.', 'Enfin, la petite étoile brille toute la nuit.'] },
  { t: 'Le concert des animaux', s: ['Un jour, les animaux préparent un concert.', 'Le lapin installe son tambour.', 'Soudain, le tambour roule dans la rivière.', 'Alors, le castor plonge.', 'Il rapporte le tambour sur sa queue.', 'Enfin, le concert commence sous les arbres.'] },
  { t: 'Le vieux pont', s: ['Un jour, Awa veut aller chez son oncle.', 'Elle marche avec son père jusqu’à la rivière.', 'Soudain, ils voient que le pont est cassé.', 'Alors, un pêcheur leur fait signe.', 'Il les emmène dans sa barque.', 'Enfin, l’oncle les accueille avec une soupe.'] },
];
const LIENS_RECIT = ['Un jour', 'Soudain', 'Alors', 'Enfin'];

/* ================================================================ G2-670 a child's text: kinds 0 a word is missing, 1 a word comes back, 2 the full stop or the capital is missing, 3 an s is missing */
const RELIRE = [
  { t: 'Ma sortie à la ferme', qui: 'Jeanne', s: [['Samedi, je suis allée à la ferme.', null], ['J’ai vu vu les chèvres.', 1, 'J’ai vu les chèvres.'], ['La fermière m’a donné un.', 0, 'La fermière m’a donné un œuf.', 'le nom de ce qu’elle a donné'], ['il était encore chaud.', 2, 'Il était encore chaud.'], ['J’ai caressé les petit lapins.', 3, 'J’ai caressé les petits lapins.']] },
  { t: 'Mon anniversaire', qui: 'Karim', s: [['Dimanche, j’ai fêté mes huit ans.', null], ['Papa a préparé un.', 0, 'Papa a préparé un gâteau.', 'le nom de ce qu’il a préparé'], ['J’ai soufflé les bougie.', 3, 'J’ai soufflé les bougies.'], ['mes cousins ont chanté.', 2, 'Mes cousins ont chanté.'], ['Nous avons joué joué dehors.', 1, 'Nous avons joué dehors.']] },
  { t: 'La neige', qui: 'Noé', s: [['Ce matin, il a neigé.', null], ['La cour était était blanche.', 1, 'La cour était blanche.'], ['J’ai mis mes gant.', 3, 'J’ai mis mes gants.'], ['Avec Awa, j’ai lancé une.', 0, 'Avec Awa, j’ai lancé une boule de neige.', 'le nom de ce qu’il a lancé'], ['le soir, tout a fondu.', 2, 'Le soir, tout a fondu.']] },
  { t: 'Mon chien', qui: 'Inès', s: [['Mon chien s’appelle Filou.', null], ['il aime courir.', 2, 'Il aime courir.'], ['Il a deux oreille noires.', 3, 'Il a deux oreilles noires.'], ['Hier, Filou a caché mon mon bonnet.', 1, 'Hier, Filou a caché mon bonnet.'], ['Il dort dans un grand.', 0, 'Il dort dans un grand panier.', 'le nom de l’endroit où il dort']] },
  { t: 'À la bibliothèque', qui: 'Malo', s: [['Mercredi, je vais à la bibliothèque.', null], ['Je choisis trois livre.', 3, 'Je choisis trois livres.'], ['Je lis lis sur un coussin.', 1, 'Je lis sur un coussin.'], ['la dame raconte un conte.', 2, 'La dame raconte un conte.'], ['Après, je mange une.', 0, 'Après, je mange une pomme.', 'le nom de ce qu’il mange']] },
];
const FAUTES = ['un mot manque', 'un mot en trop', 'une majuscule manque', 'un « s » manque'];

/* ================================================================ G2-657 roles of a debate: [role, what it does, what it says] */
const ROLES = [['le donneur de parole', 'Il donne la parole à l’élève qui lève la main.', ['Awa, c’est à toi.', 'Lève la main, puis je te donne la parole.', 'Karim, tu n’as pas encore parlé. Veux-tu parler ?']], ['le gardien du temps', 'Il regarde l’heure et prévient le groupe.', ['Il reste deux minutes.', 'C’est l’heure, nous arrêtons.', 'Nous avons encore cinq minutes.']], ['le reformulateur', 'Il redit les idées avec d’autres mots.', ['Si j’ai bien compris, tu veux un tour pour chacun.', 'Léa pense donc qu’il faut partager.', 'En d’autres mots, tu es d’accord avec Malo.']], ['le secrétaire', 'Il écrit les idées du groupe.', ['Attendez, je note cette idée.', 'J’ai écrit trois idées sur la feuille.', 'Je relis ce que j’ai écrit.']]];
const SUJETS_DEBAT = ['Faut-il un jour sans jouets dans la cour ?', 'Un animal dans la classe : oui ou non ?', 'Faut-il choisir sa place en classe ?', 'Vaut-il mieux lire ou écouter une histoire ?', 'Faut-il partager son goûter ?'];
/** [sentence, 1 = helps the debate] */
const AIDE = [['Je ne suis pas d’accord, parce que…', 1], ['Tais-toi, c’est nul !', 0], ['Peux-tu expliquer ton idée ?', 1], ['Je parle, même si ce n’est pas mon tour.', 0], ['J’ajoute quelque chose à l’idée d’Inès.', 1], ['Je n’écoute pas, je connais déjà.', 0], ['J’ai changé d’avis, parce que…', 1], ['Ton idée ne vaut rien.', 0]];

/* ================================================================ G2-662 my animal: key words, not sentences */
const FICHES = [
  { a: 'le hérisson', m: ['insectes et vers', 'nid de feuilles', 'actif la nuit'], p: ['Il mange des insectes et des vers.', 'Il dort dans un nid de feuilles.', 'Il sort la nuit.'] },
  { a: 'l’écureuil roux', m: ['graines et bourgeons', 'nid dans un arbre', 'actif le jour'], p: ['Il mange des graines et des bourgeons.', 'Il construit son nid dans un arbre.', 'Il est actif le jour.'] },
  { a: 'le castor', m: ['feuilles et écorce', 'terrier au bord de l’eau', 'queue plate'], p: ['Il mange des feuilles et de l’écorce.', 'Il creuse un terrier au bord de l’eau.', 'Sa queue est plate.'] },
  { a: 'le renard roux', m: ['petits rongeurs et fruits', 'terrier', 'queue touffue'], p: ['Il mange de petits rongeurs et des fruits.', 'Il élève ses petits dans un terrier.', 'Sa queue est touffue.'] },
  { a: 'l’hirondelle', m: ['insectes', 'nid de boue', 'voyage en Afrique'], p: ['Elle mange des insectes.', 'Elle construit un nid de boue.', 'À l’automne, elle voyage vers l’Afrique.'] },
];
const RUBRIQUES = ['ce qu’il mange', 'où il vit', 'une surprise'];
/** [habit of a speaker, 1 good | 0] */
const ORATEUR = [['Je regarde la classe.', 1], ['Je lis toute ma feuille.', 0], ['Je parle assez fort.', 1], ['Je tourne le dos à la classe.', 0], ['Je montre une image.', 1], ['Je parle le plus vite possible.', 0], ['Je dis bonjour et merci.', 1], ['Je parle derrière ma feuille.', 0], ['Je fais une petite pause.', 1], ['Je joue avec mon crayon.', 0]];

/* ================================================================ G2-978 one strong point, one piece of advice: [sentence, 0 strong point | 1 advice | 2 hurts or helps nobody] */
const AVIS = [['Tu as parlé assez fort.', 0], ['Tu peux regarder un peu plus la classe.', 1], ['C’était nul.', 2], ['Ton affiche est claire.', 0], ['La prochaine fois, montre une photo.', 1], ['Tu ne sais rien faire.', 2], ['Tu as bien expliqué le mot « terrier ».', 0], ['Tu peux parler plus lentement.', 1], ['Ta voix est moche.', 2], ['Tu as répondu à toutes les questions.', 0], ['Tu peux faire une pause entre deux idées.', 1], ['Je m’en moque.', 2], ['Tu as choisi de belles images.', 0], ['Écris plus gros sur ton affiche.', 1], ['Tu es toujours mauvais.', 2]];
/** [unkind sentence, a useful one, wrong] */
const MIEUX = [['On n’entend rien, c’est vraiment pénible !', 'Tu peux parler un peu plus fort.', ['Tu as vraiment une petite voix ridicule.', 'Va t’asseoir.']], ['Ton affiche est affreuse.', 'Tu peux écrire plus gros sur ton affiche.', ['Je fais de bien meilleures affiches que toi.', 'Jette ton affiche.']], ['C’est trop long, tout le monde s’ennuie !', 'Tu peux garder trois idées importantes.', ['Tout le monde dormait pendant ton exposé.', 'Arrête de parler.']], ['Tu lis tout le temps.', 'Tu peux lever les yeux et regarder la classe.', ['Tu ne sais pas parler.', 'Rends-moi ta feuille.']], ['Je n’ai rien compris, c’était très mal expliqué.', 'Peux-tu expliquer le mot « nectar » ?', ['Tu expliques mal.', 'Ton sujet est bête.']]];
const GRILLE = ['On entend bien la voix.', 'La personne regarde la classe.', 'Les idées sont dans l’ordre.', 'Il y a une image ou un objet.', 'La personne répond aux questions.'];

/** first sentences that make a class want to listen */
const ACCROCHES = ['Savez-vous quel animal a une queue toute plate ?', 'Mon animal dort tout l’hiver. Qui est-ce ?', 'J’ai un ami qui a huit pattes.', 'Fermez les yeux et écoutez : hou, hou !', 'Voici le plus gros mangeur de carottes de ma rue.'];

module.exports = { ACCROCHES, NOTICE, DESSINE, RECETTES, RECETTE_SUJETS, LETTRES, PARTIES, LETTRE_SUJETS, CARTE, IDEES, RECITS, LIENS_RECIT, RELIRE, FAUTES, ROLES, SUJETS_DEBAT, AIDE, FICHES, RUBRIQUES, ORATEUR, AVIS, MIEUX, GRILLE };

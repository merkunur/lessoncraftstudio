/**
 * _fr-world-2-checks-data-soc.js: the questions of the evaluations of the French CE1, histoire, géographie et EMC (batch
 * fr-units-world-2, 2026-12-22); read by _fr-world-2-checks-data.js. The five lessons on the figures of history share one
 * worksheet type (G2-089): their cards carry the letter of their lesson (g: p préhistoire, a antiquité, m Moyen Âge, t Temps
 * modernes, c époque contemporaine), and each lesson takes its own (onlyHtmlLesson in the list).
 */
'use strict';
module.exports = ({ T, V, P, Q, add }) => {
/* 1 respecter les autres (semaines 1 à 3) */
add('G2-659',
  Q('« Donne-moi ça ! » Comment le dire mieux ?', 'Tu peux me le prêter, s\'il te plaît ? | Donne, j\'ai dit ! | Allez, vite !'),
  Q('Tu parles à la directrice. Quelle phrase choisis-tu ?', 'Pouvez-vous m\'aider ? | Tu m\'aides ? | Aide-moi !'),
  Q('Tu bouscules quelqu\'un sans le vouloir. Que dis-tu ?', 'Excuse-moi | De rien | Tant pis pour toi'),
  Q('On te tient la porte. Que dis-tu ?', 'Merci | Pardon | Au revoir'),
  V(true, 'On dit « vous » à un adulte que l\'on ne connaît pas.'), V(false, '« Merci » se dit seulement aux adultes.'), V(true, 'Le ton de la voix compte autant que les mots.'), V(false, 'On peut couper la parole si l\'on a une bonne idée.'));
add('G2-614',
  Q('Tous ont le droit de se reposer au coin lecture. Quel est mon devoir ?', 'parler tout bas | prendre tous les livres | faire la course'),
  Q('Pourquoi lève-t-on le doigt ?', 'pour que chacun soit écouté | pour montrer sa main | pour gagner'),
  Q('J\'ai le droit d\'apprendre. Quel devoir va avec ?', 'laisser les autres apprendre | toujours réussir | finir le premier'),
  Q('Qui respecte la charte de la classe ?', 'les élèves et les adultes | seulement les élèves | seulement les grands'),
  V(true, 'En classe, j\'ai le droit de me tromper.'), V(false, 'Un élève puni n\'a plus le droit d\'apprendre.'), V(true, 'On peut changer une règle en en parlant ensemble.'), V(false, 'Une règle de classe n\'a pas besoin de raison.'));
add('G2-809',
  Q('Malo serre les poings et parle fort. Que ressent-il peut-être ?', 'de la colère | de la joie | de l\'ennui'),
  Q('Je crois que mon amie est triste. Comment en être sûr ?', 'je lui demande | je le dis à tous | je ris avec elle'),
  P('Quel visage montre la surprise ?', '@surprisef=(la surprise) | @joief=(la joie) | @degoutf=(le dégoût)'),
  Q('Awa rit et saute sur place. Que ressent-elle sans doute ?', 'de la joie | de la peur | de la tristesse'),
  Q('Nina baisse la tête et parle tout bas. Que ressent-elle peut-être ?', 'de la gêne | de la colère | de la joie'),
  Q('Un camarade pleure dans la cour. Que faire en premier ?', 'lui parler doucement | continuer à jouer | rire de lui'),
  V(true, 'On peut pleurer de joie.'), V(false, 'Le visage dit toujours exactement ce que l\'on ressent.'), V(true, 'La voix donne aussi des indices.'), V(false, 'Tout le monde montre ses émotions de la même façon.'), V(true, 'Une émotion peut se voir dans les gestes.'), V(false, 'On connaît toujours les émotions des autres sans demander.'));
add('G2-082',
  Q('Un élève arrive d\'une autre école. Il est seul sur le banc. Que fais-tu ?', 'je l\'invite à jouer | je le regarde de loin | je change de banc'),
  Q('Léa a perdu son doudou de voyage. Que ressent-elle sans doute ?', 'de la tristesse | de la fierté | de la joie'),
  Q('Ton ami a peur de parler devant la classe. Comment l\'aider ?', 'je l\'encourage | je parle à sa place | je me moque un peu'),
  Q('Quelle phrase montre que je comprends l\'autre ?', 'C\'est dur pour toi. | Ce n\'est rien du tout. | Moi, c\'est pire.'),
  V(true, 'Deux personnes peuvent vivre la même chose autrement.'), V(false, 'Si je ne suis pas triste, l\'autre ne peut pas l\'être.'), V(true, 'S\'asseoir à côté de quelqu\'un, c\'est déjà aider.'), V(false, 'Aider, c\'est tout faire à la place de l\'autre.'));

/* 2 du passé proche au passé lointain (semaines 4 à 7) */
add('G2-911',
  Q('« Mamie avait dix ans. Elle me l\'a raconté. » Quel passé est-ce ?', 'le passé proche | le passé lointain | le futur'),
  Q('Quel moment est le plus loin de nous ?', 'il y a mille ans | il y a dix ans | la semaine dernière'),
  Q('« … , les gens vivaient dans des châteaux forts. » Quel mot convient ?', 'Il y a très longtemps | Hier | Demain'),
  Q('Quel moment est le plus près de nous ?', 'avant-hier | l\'année dernière | autrefois'),
  V(true, 'Personne ne peut nous raconter le Moyen Âge de mémoire.'), V(false, 'Mes grands-parents ont connu les dinosaures.'), V(true, 'L\'année du CP appartient au passé proche.'), V(false, 'Tout ce qui est passé est très ancien.'));
add('G2-830',
  P('Lequel servait autrefois à téléphoner ?', '@telmur=(le téléphone mural) | @web=(l\'ordinateur) | @console=(la console)'),
  P('Quel jouet existait déjà il y a cent ans ?', '@toupie=(la toupie) | @console=(la console)'),
  Q('Autrefois, on lavait le linge au lavoir. Qu\'est-ce qui le remplace ?', 'la machine à laver | l\'aspirateur | le grille-pain', '@lavoir'),
  Q('Avant les trains rapides, avec quoi voyageait-on ?', 'des trains à vapeur | des avions à réaction | des trains électriques', '@tgv'),
  V(true, 'Autrefois comme aujourd\'hui, on a besoin de se parler de loin.'), V(false, 'Il y a cent ans, chaque famille avait un ordinateur.'), V(true, 'Certains objets anciens servent encore.'), V(false, 'Les enfants d\'autrefois n\'avaient aucun jeu.'));
add('G3-893',
  Q('Combien d\'années y a-t-il dans un siècle ?', '100 ans | 10 ans | 1 000 ans'),
  Q('Combien d\'années y a-t-il dans une décennie ?', '10 ans | 100 ans | 2 ans'),
  Q('Quelle durée est la plus longue ?', 'un millénaire | un siècle | une décennie'),
  Q('Un arbre a 200 ans. Combien de siècles a-t-il vécu ?', '2 siècles | 20 siècles | 200 siècles'),
  V(true, 'Un siècle, c\'est dix décennies.'), V(false, 'Un millénaire dure cent ans.'), V(true, 'Un élève de CE1 a vécu moins d\'une décennie.'), V(false, 'Une année est plus longue qu\'un siècle.'));
add('G2-912',
  Q('Sur la frise : 2016, naissance ; 2019, école ; 2022, CP. Qu\'est-ce qui arrive en premier ?', 'la naissance | l\'école | le CP'),
  Q('Sur une frise, où place-t-on le plus ancien ?', 'à gauche | à droite | au milieu'),
  Q('Un trait vaut un an. Combien de traits de 2015 à 2018 ?', '3 traits | 4 traits | 18 traits'),
  Q('Une école ouvre en 1985. Un préau est construit en 1992. Que vient-il après l\'ouverture ?', 'le préau | l\'école | rien'),
  V(true, 'Les traits d\'une frise sont à la même distance.'), V(false, 'Sur la frise, 2020 est placé avant 2012.'), V(true, 'La flèche montre que le temps continue.'), V(false, 'On écrit les évènements dans l\'ordre où l\'on s\'en souvient.'));
T['G2-912'][3] = Q('Un musée ouvre en 1985. Son jardin est planté en 1992. Lequel est le plus récent ?', 'le jardin | le musée | ils ont le même âge');

/* 3 différents, égaux, amis (semaines 8 à 11) */
add('G2-810',
  Q('J\'ai cassé son stylo. Quelle excuse répare vraiment ?', 'Pardon. Je te prête le mien. | Bon, ça va, pardon. | Ce n\'est pas ma faute.'),
  Q('Que font deux bons amis ?', 'ils s\'écoutent | ils se commandent | ils se ressemblent en tout'),
  Q('Mon ami joue avec quelqu\'un d\'autre. Que se passe-t-il ?', 'il peut avoir plusieurs amis | il n\'est plus mon ami | il se moque de moi'),
  Q('Après une dispute, que faire d\'abord ?', 'se parler calmement | ne plus jamais se voir | chercher qui est le plus fort'),
  V(true, 'Une fille et un garçon peuvent être amis.'), V(false, 'De vrais amis ne se disputent jamais.'), V(true, 'On peut être ami avec un élève malade qui reste chez lui.'), V(false, 'Un ami a le droit de me faire mal.'));
add('G2-817',
  Q('Chaque jour, on cache le bonnet de Lina pour la faire pleurer. Qu\'est-ce que c\'est ?', 'du harcèlement | un jeu | une dispute'),
  Q('Je vois un élève harcelé. Que fais-je ?', 'je préviens un adulte | je ris avec les autres | je regarde ailleurs'),
  Q('Quel numéro aide les élèves harcelés ?', 'le 3018 | le 18 | le 114'),
  Q('Deux amis se disputent une seule fois pour un ballon. Qu\'est-ce que c\'est ?', 'une dispute | du harcèlement | un accident'),
  V(true, 'Prévenir un adulte pour protéger quelqu\'un, ce n\'est pas rapporter.'), V(false, 'Celui qui est harcelé l\'a bien cherché.'), V(true, 'Le harcèlement se répète.'), V(false, 'Si l\'on rit seulement, on ne fait pas de mal.'));
add('G2-748',
  Q('« Pas toi, tu as un accent ! » Qu\'est-ce que c\'est ?', 'une injustice | une règle du jeu | un compliment'),
  Q('On refuse un élève à cause de sa peau. Que dit la loi ?', 'c\'est interdit | c\'est permis dans un jeu | elle n\'en parle pas'),
  Q('Sami voit mal de loin. Qu\'est-ce qui est juste ?', 'l\'asseoir devant | le laisser au fond | lui lire moins de textes'),
  Q('J\'entends une phrase injuste. Que puis-je faire ?', 'dire que ce n\'est pas juste | la répéter | rire'),
  V(true, 'Nous sommes différents et nous avons les mêmes droits.'), V(false, 'Être égaux, c\'est être tous pareils.'), V(true, 'Aider quelqu\'un peut rendre le jeu plus juste.'), V(false, 'Un élève en fauteuil n\'a pas le droit de jouer dehors.'));
add('G1-021',
  Q('Laquelle est une idée toute faite ?', 'Les filles n\'aiment pas le foot. | Lina aime le foot. | Ma sœur joue au foot.'),
  Q('« Les garçons ne pleurent pas. » Que réponds-tu ?', 'tout le monde peut pleurer | c\'est vrai | seuls les petits pleurent'),
  Q('Qui peut jouer à la dînette ?', 'tous ceux qui veulent | seulement les filles | seulement les petits'),
  Q('Noé veut faire de la danse. On rit de lui. Qu\'est-ce qui est injuste ?', 'se moquer de son choix | aimer la danse | choisir un sport'),
  V(true, 'Autrefois, des rois portaient des talons et de la dentelle.'), V(false, 'Toutes les filles aiment la même couleur.'), V(true, 'Une idée toute faite peut empêcher quelqu\'un d\'essayer.'), V(false, 'Il y a des métiers interdits aux filles.'));
add('G2-097',
  Q('Qu\'est-ce qui ne change pas quand on grandit ?', 'mes empreintes de doigts | ma taille | ma voix'),
  Q('Deux élèves de sept ans n\'ont pas la même taille. Que dit-on ?', 'chacun grandit à son rythme | le petit est malade | le grand est plus âgé'),
  Q('On se moque des oreilles d\'un élève. Que dis-tu ?', 'on ne se moque pas du corps | c\'est pour rire | il n\'a qu\'à les cacher'),
  Q('Qu\'est-ce qui change en grandissant ?', 'mes dents | mes empreintes | le jour de ma naissance'),
  V(true, 'Il n\'y a pas deux corps tout à fait pareils.'), V(false, 'Le plus grand est toujours le plus fort et le plus âgé.'), V(true, 'Mon corps apprend à faire des choses nouvelles.'), V(false, 'On peut commenter le corps des autres si c\'est vrai.'));
add('G2-098',
  Q('La porte de la chambre est fermée. Que fais-tu ?', 'je frappe et j\'attends | j\'entre vite | je regarde par la serrure'),
  Q('Quel secret faut-il raconter à un adulte ?', 'celui qui me fait mal | celui d\'un cadeau | celui d\'une surprise'),
  Q('Je veux montrer la photo d\'un camarade. Que fais-je d\'abord ?', 'je lui demande son accord | je la montre | je demande à un autre'),
  Q('Tante Rose veut un bisou, moi non. Que puis-je dire ?', 'je préfère faire coucou | je suis obligé | rien du tout'),
  V(true, 'J\'ai le droit d\'avoir un coin à moi.'), V(false, 'On peut lire le carnet d\'un autre s\'il est ouvert.'), V(true, 'Je demande avant d\'entrer dans les toilettes occupées.'), V(false, 'Un secret doit toujours être gardé.'));
T['G2-098'][6] = V(true, 'On frappe avant d\'ouvrir la porte des toilettes.');
add('G2-100',
  Q('Ils sont dans la même classe et travaillent ensemble. Quel mot convient ?', 'des camarades | des amoureux | des cousins'),
  Q('Deux enfants se sont choisis et se confient leurs secrets. Quel mot convient ?', 'l\'amitié | la colère | la politesse'),
  Q('Il dit non à mon câlin. Que fais-je ?', 'j\'accepte son non | j\'insiste un peu | je me fâche'),
  Q('Qu\'y a-t-il dans tous les bons liens ?', 'du respect | des cadeaux | des bisous'),
  V(true, 'Des parents aiment leur enfant : c\'est aussi de l\'amour.'), V(false, 'Une fille et un garçon qui jouent ensemble sont amoureux.'), V(true, 'On peut être ami avec une personne âgée.'), V(false, 'On peut obliger quelqu\'un à nous aimer.'));

/* 4 symboles et principes de la République (semaines 12 à 14) */
add('G2-083',
  P('Qui représente la République ?', '@marianne=(Marianne) | @cleopatre=(Cléopâtre) | @jeannedarc=(Jeanne d\'Arc)'),
  Q('Dans quel ordre sont les couleurs du drapeau, en partant du mât ?', 'bleu, blanc, rouge | rouge, blanc, bleu | blanc, bleu, rouge'),
  Q('Quelle fête a lieu le 14 juillet ?', 'la fête nationale | la fête de la musique | le jour de l\'an', '@date14'),
  Q('Quelle est la devise de la France ?', 'Liberté, Égalité, Fraternité | Bonjour, merci, pardon | Paris, Lyon, Marseille'),
  V(true, 'La devise est écrite sur beaucoup de mairies.'), V(false, 'Marianne était une reine de France.'), V(true, 'La Marseillaise est l\'hymne national.'), V(false, 'Le drapeau français a trois bandes couchées.'));
add('G2-086',
  Q('Jeanne croit en Dieu, Malo n\'y croit pas. Que dit la règle ?', 'les deux sont libres | Malo doit croire | Jeanne doit se cacher'),
  Q('La maîtresse peut-elle dire quelle religion est la bonne ?', 'non | oui | oui, une fois par an'),
  Q('Qui choisit ce que je crois ?', 'moi | mes camarades | l\'école'),
  Q('On se moque de la croyance d\'un élève. Est-ce permis ?', 'non, jamais | oui, pour rire | oui, s\'il ne l\'entend pas'),
  V(true, 'On a le droit de croire, de ne pas croire et de changer d\'avis.'), V(false, 'La laïcité interdit de croire en Dieu.'), V(true, 'L\'école accueille tous les enfants de la même façon.'), V(false, 'On peut obliger un camarade à prier.'));
add('G2-084',
  Q('Au vote de la classe, chaque voix compte pour une. Quel mot ?', 'Égalité | Liberté | Fraternité'),
  Q('Nous portons le sac d\'un élève blessé. Quel mot ?', 'Fraternité | Liberté | Égalité'),
  Q('Je choisis moi-même mon livre. Quel mot ?', 'Liberté | Égalité | Fraternité'),
  Q('« Être libre », qu\'est-ce que cela veut dire ?', 'choisir sans gêner les autres | faire tout ce qu\'on veut | ne suivre aucune règle'),
  V(true, 'Une fille et un garçon ont les mêmes droits.'), V(false, 'La fraternité est réservée aux frères et sœurs.'), V(true, 'Ma liberté s\'arrête quand elle gêne celle des autres.'), V(false, 'L\'égalité veut dire que tout le monde se ressemble.'));
add('G2-087',
  Q('Quelle est la langue de la République ?', 'le français | l\'anglais | le latin'),
  Q('Pourquoi faut-il une langue commune ?', 'pour se comprendre tous | pour oublier les autres | pour parler plus fort'),
  Q('Où parle-t-on le breton ?', 'en Bretagne | en Alsace | au Pays basque'),
  Q('Un élève parle arabe à la maison et français à l\'école. Que dit-on ?', 'il connaît deux langues | il doit en oublier une | il parle mal'),
  V(true, 'On a le droit de parler une autre langue en famille.'), V(false, 'Il existe une seule langue en France.'), V(true, 'Les langues régionales font partie du patrimoine.'), V(false, 'À la mairie, chaque affiche est écrite dans toutes les langues.'));
T['G2-087'][7] = V(false, 'Les langues ont toutes les mêmes mots.');

/* 5 les traces du passé (semaines 15 à 17) */
add('G3-735',
  P('Laquelle est une trace écrite ?', '@lettre=(la lettre) | @potmedieval=(le pot) | @pontrom=(le pont)'),
  P('Lequel est un monument ?', '@pontrom=(le pont romain) | @piecerom=(la pièce) | @photo=(la photo)'),
  Q('Une grand-mère raconte son école. Quelle trace est-ce ?', 'un témoignage | un monument | un objet', '@recit'),
  Q('Une photo montre une classe en 1950. Que ne dit-elle pas ?', 's\'ils aimaient l\'école | combien ils étaient | comment ils étaient habillés'),
  V(true, 'Une pièce de monnaie ancienne est un objet et porte un texte.'), V(false, 'Tout ce qui est vieux dit toujours la vérité.'), V(true, 'On compare plusieurs traces pour mieux savoir.'), V(false, 'Seuls les livres nous apprennent le passé.'));
add('G2-625',
  Q('« Il y a deux rangs d\'élèves. » Je le vois ou je le pense ?', 'je le vois | je le pense', '@photoblouses'),
  Q('« Ils ont envie d\'aller jouer. » Je le vois ou je le pense ?', 'je le pense | je le vois', '@photoblouses'),
  Q('Quel vêtement portaient souvent les élèves autrefois ?', 'une blouse | un survêtement | un maillot de bain', '@photoblouses'),
  Q('Une photo ne répond pas à ma question. Que fais-je ?', 'je cherche une autre trace | j\'invente la réponse | je jette la photo'),
  V(true, 'Une photo montre seulement un moment.'), V(false, 'Autrefois, on prenait des photos avec un téléphone.'), V(true, 'On regarde d\'abord, on imagine ensuite.'), V(false, 'Si personne ne sourit, la classe était malheureuse.'));
add('G2-092',
  Q('Une pièce est tout en bas, une bille tout en haut. Laquelle est la plus ancienne ?', 'la pièce | la bille | les deux pareil'),
  Q('Que fait l\'archéologue avant de sortir un objet ?', 'il note l\'endroit | il le lave | il le vend'),
  Q('Je trouve un objet ancien dans un champ. Qui prévient-on ?', 'la mairie | personne | le musée du Louvre'),
  Q('Avec quoi dégage-t-on un pot fragile ?', 'un pinceau | une pelle mécanique | un marteau', '@potmedieval'),
  V(true, 'Le sol s\'est formé couche après couche.'), V(false, 'Plus un objet est sale, plus il est ancien.'), V(true, 'Un terrier peut mélanger les couches.'), V(false, 'On peut fouiller partout avec sa pelle.'));
T['G2-092'][2] = Q('Je trouve un objet ancien dans un champ. Qui prévient-on ?', 'la mairie | personne | les pompiers');
add('G3-417',
  Q('Qui fouille la terre ?', 'l\'archéologue | l\'historienne | l\'archiviste', '@truelle'),
  Q('Qui range et protège les vieux documents ?', 'l\'archiviste | l\'archéologue | la guide du musée', '@boitearchives'),
  Q('Qui lit des textes et raconte ce qui s\'est passé ?', 'l\'historienne | la boulangère | l\'archiviste', '@livresloupe'),
  Q('Où montre-t-on les objets anciens au public ?', 'dans un musée | sur un chantier | dans un entrepôt', '@vitrine'),
  V(true, 'Une femme peut être archéologue.'), V(false, 'L\'archéologue cherche des dinosaures.'), V(true, 'L\'historien compare plusieurs traces.'), V(false, 'L\'historien peut inventer ce qu\'il ne sait pas.'));
T['G3-417'][2] = Q('Qui lit des textes et raconte ce qui s\'est passé ?', 'l\'historienne | l\'archéologue | la gardienne du musée', '@livresloupe');
add('G3-600',
  P('Lequel est un fossile ?', '@ammonite=(l\'ammonite) | @piecerom=(la pièce romaine) | @silex=(le silex taillé)'),
  Q('Un fossile de poisson est dans une montagne. Que nous apprend-il ?', 'la mer était là | un pêcheur l\'a perdu | les poissons grimpent', '@poissonfossile'),
  Q('Qu\'est-ce qui recouvre l\'animal mort au fond de la mer ?', 'du sable et de la boue | de la neige | des feuilles'),
  P('Lequel est le fossile d\'une plante ?', '@fougere=(la fougère) | @trilobite=(le trilobite) | @poissonfossile=(le poisson)'),
  V(true, 'Il faut très longtemps pour faire un fossile.'), V(false, 'Tous les animaux morts deviennent des fossiles.'), V(true, 'Un fossile est la trace d\'un être vivant.'), V(false, 'Des humains ont vu vivre les dinosaures.'));
add('G2-901',
  Q('À quoi servait le moulin ?', 'à faire de la farine | à laver le linge | à se défendre'),
  Q('Quel bâtiment protégeait toute la ville ?', 'le rempart | le lavoir | le moulin'),
  Q('Que faisait-on ici ?', 'on lavait le linge | on faisait du pain | on gardait les chevaux', '@lavoir'),
  Q('Le château fort a des murs très épais. Pourquoi ?', 'pour se protéger | pour faire joli | pour mieux voir'),
  V(true, 'Un ancien moulin peut devenir un musée.'), V(false, 'Les premiers châteaux forts étaient en béton.'), V(true, 'La forme d\'un bâtiment donne un indice de son rôle.'), V(false, 'On vivait dans le lavoir.'));
T['G2-901'][5] = V(false, 'Tous les vieux bâtiments datent du Moyen Âge.');
add('G3-201',
  Q('« Rue des Boulangers. » Que rappelle ce nom ?', 'un métier | une date | une personne'),
  Q('« Place du 11-Novembre. » Que rappelle ce nom ?', 'une date | un métier | un bâtiment'),
  Q('Que lit-on sur le monument aux morts ?', 'des noms de soldats | des noms de rois | des noms de rues'),
  Q('Quel symbole trouve-t-on sur la mairie ?', 'le drapeau | un coq vivant | une couronne'),
  V(true, 'Une plaque dit parfois qui a vécu dans une maison.'), V(false, 'Toutes les rues portent le nom d\'un roi.'), V(true, 'Devant le monument aux morts, on reste silencieux.'), V(false, 'Le monument aux morts est un cimetière.'));
T['G3-201'][3] = Q('Quel symbole de la République voit-on sur la mairie ?', 'le drapeau | une couronne | un blason de roi');

/* 6-7 les grandes périodes (semaines 18 à 23) */
add('G2-088',
  Q('Quelle période vient juste après la Préhistoire ?', 'l\'Antiquité | le Moyen Âge | les Temps modernes'),
  P('Quelle image va avec le Moyen Âge ?', '@orleans=(le château fort) | @temple=(le temple) | @caravelle=(la caravelle)'),
  Q('Quelle période est la plus longue ?', 'la Préhistoire | le Moyen Âge | l\'Antiquité'),
  P('Quelle image va avec l\'Antiquité ?', '@temple=(le temple) | @caravelle=(la caravelle) | @tgv=(le train rapide)'),
  V(true, 'Nous vivons à l\'époque contemporaine.'), V(false, 'Les Temps modernes, c\'est maintenant.'), V(true, 'Le Moyen Âge est entre l\'Antiquité et les Temps modernes.'), V(false, 'Les cinq périodes durent toutes autant.'));
const G = (g, ...L) => L.map((x) => ({ ...x, g }));
add('G2-089',
  ...G('p',
    P('Qui a peint des animaux sur les murs d\'une grotte ?', '@artiste=(l\'artiste) | @leonard=(Léonard de Vinci) | @cleopatre=(Cléopâtre)'),
    Q('Où sont les peintures de Lascaux ?', 'en France | en Égypte | en Italie'),
    Q('Comment sait-on que Lucy marchait debout ?', 'grâce à ses os | grâce à une photo | grâce à un livre', '@lucy'),
    Q('Avec quoi peignait-on dans les grottes ?', 'de la terre et du charbon | des feutres | de l\'encre'),
    V(true, 'Lucy a vécu bien avant les artistes de Lascaux.'), V(false, 'Lucy a peint la grotte de Lascaux.'), V(true, 'On ne connaît pas le nom des artistes des grottes.'), V(false, 'Les artistes des grottes signaient leurs peintures.')),
  ...G('a',
    P('Qui était reine d\'Égypte ?', '@cleopatre=(Cléopâtre) | @jeannedarc=(Jeanne d\'Arc) | @curie=(Marie Curie)'),
    Q('Qui a réuni des peuples gaulois ?', 'Vercingétorix | Charlemagne | Jules César', '@alesia'),
    Q('Près de quel fleuve se trouve l\'Égypte ?', 'le Nil | la Seine | le Rhin', '@barque'),
    Q('Contre qui Vercingétorix s\'est-il battu ?', 'Jules César | Louis XIV | Cléopâtre', '@vercingetorix'),
    V(true, 'Cléopâtre parlait plusieurs langues.'), V(false, 'Vercingétorix a gagné à Alésia.'), V(true, 'Cléopâtre et Vercingétorix ont vécu pendant l\'Antiquité.'), V(false, 'Vercingétorix était un roi du Moyen Âge.')),
  ...G('m',
    P('Qui est devenu empereur en l\'an 800 ?', '@charlemagne=(Charlemagne) | @louisxiv=(Louis XIV) | @vercingetorix=(Vercingétorix)'),
    Q('Quelle ville Jeanne d\'Arc a-t-elle aidé à délivrer ?', 'Orléans | Alésia | Versailles', '@jeannedarc'),
    Q('Qu\'a demandé Charlemagne pour son empire ?', 'd\'ouvrir des écoles | de bâtir Versailles | de délivrer Orléans', '@ecolecharle'),
    Q('Avec quel pays la France était-elle en guerre, au temps de Jeanne d\'Arc ?', 'l\'Angleterre | l\'Égypte | la Pologne', '@orleans'),
    V(true, 'Jeanne d\'Arc était une jeune fille de la campagne.'), V(false, 'Charlemagne a inventé l\'école.'), V(true, 'Charlemagne a vécu avant Jeanne d\'Arc.'), V(false, 'Charlemagne et Jeanne d\'Arc se sont parlé.')),
  ...G('t',
    P('Qui dessinait des machines dans ses carnets ?', '@leonard=(Léonard de Vinci) | @louisxiv=(Louis XIV) | @pasteur=(Louis Pasteur)'),
    Q('Quel château Louis XIV a-t-il fait agrandir ?', 'Versailles | Orléans | Lascaux', '@versailles'),
    Q('Dans quel pays Léonard de Vinci est-il né ?', 'en Italie | en France | en Pologne', '@leonard'),
    Q('Quel âge avait Louis XIV quand il est devenu roi ?', '4 ans | 14 ans | 40 ans', '@louisxiv'),
    V(true, 'Beaucoup d\'ouvriers ont travaillé à Versailles.'), V(false, 'Les machines volantes de Léonard ont volé.'), V(true, 'Léonard de Vinci était peintre et savant.'), V(false, 'Louis XIV vivait pendant la Préhistoire.')),
  ...G('c',
    P('Qui a reçu deux prix Nobel ?', '@curie=(Marie Curie) | @pasteur=(Louis Pasteur) | @leonard=(Léonard de Vinci)'),
    Q('Contre quelle maladie Pasteur a-t-il mis au point un vaccin ?', 'la rage | le rhume | la carie', '@vaccin'),
    Q('Dans quel pays Marie Curie est-elle née ?', 'en Pologne | en France | en Italie', '@curie'),
    Q('Que cherchait Louis Pasteur au microscope ?', 'des microbes | des étoiles | des fossiles', '@pasteur'),
    V(true, 'Marie Curie est venue étudier à Paris.'), V(false, 'Les savants trouvent toujours du premier coup.'), V(true, 'Pasteur et Marie Curie ont vécu à l\'époque contemporaine.'), V(false, 'Marie Curie a connu Louis XIV.')));
add('G3-860',
  Q('Qui a vécu en premier ?', 'Cléopâtre | Charlemagne | Louis XIV'),
  Q('Qui a vécu en dernier ?', 'Marie Curie | Jeanne d\'Arc | Léonard de Vinci'),
  Q('Qui a pu rencontrer Louis Pasteur ?', 'Marie Curie | Charlemagne | Louis XIV'),
  Q('Louis XIV a vécu pendant quelle période ?', 'les Temps modernes | l\'Antiquité | la Préhistoire', '@louisxiv'),
  V(true, 'Deux personnes d\'une même période n\'ont pas toujours pu se rencontrer.'), V(false, 'Jeanne d\'Arc a vécu avant Vercingétorix.'), V(true, 'Sur la frise, Charlemagne est à gauche de Louis XIV.'), V(false, 'Léonard de Vinci a vécu pendant l\'Antiquité.'));
add('G3-736',
  P('Quelle invention est la plus ancienne ?', '@tablette=(l\'écriture) | @presse=(l\'imprimerie) | @telmur=(le téléphone)'),
  P('Quelle invention est la plus récente ?', '@web=(le Web) | @appareil=(la photographie) | @presse=(l\'imprimerie)'),
  Q('Avant l\'imprimerie, comment faisait-on un deuxième livre ?', 'on le recopiait à la main | on le photographiait | on le téléchargeait', '@presse'),
  Q('Qu\'est-ce que le train a changé ?', 'on voyage plus vite | on parle de loin | on lit plus de livres'),
  V(true, 'Il fallait savoir écrire avant d\'inventer l\'imprimerie.'), V(false, 'Le téléphone est plus ancien que l\'écriture.'), V(true, 'Plusieurs personnes améliorent une invention.'), V(false, 'Au Moyen Âge, on voyageait en train.'));

/* 8 repérer le danger (semaines 24 à 26) */
add('G2-416',
  Q('Un verre est cassé par terre. Que fais-tu ?', 'je préviens un adulte | je ramasse les morceaux | je marche dessus'),
  Q('Un cartable est au milieu de l\'allée. Que fais-tu ?', 'je le pousse sous la table | j\'appelle les pompiers | je saute par-dessus'),
  Q('Un produit inconnu coule sous l\'évier. Que fais-tu ?', 'je n\'y touche pas | je l\'essuie | je le sens'),
  Q('Pourquoi essuie-t-on l\'eau sur le carrelage ?', 'pour ne pas glisser | pour faire briller le sol | pour rafraîchir la pièce'),
  V(true, 'Ce qui coupe, brûle ou électrise, c\'est pour l\'adulte.'), V(false, 'Un médicament se range sur la table de nuit d\'un enfant.'), V(true, 'On garde l\'escalier libre.'), V(false, 'Un enfant courageux répare un fil électrique.'));
add('G2-686',
  Q('La maison du voisin brûle. Quel numéro ?', 'le 18 | le 17 | le 3018'),
  Q('Mamie respire très mal. Quel numéro ?', 'le 15 | le 17 | le 119'),
  Q('Ton appel est fini. Quand raccroches-tu ?', 'quand on me le dit | tout de suite | quand je m\'ennuie'),
  Q('Quel numéro marche dans toute l\'Europe ?', 'le 112 | le 15 | le 17'),
  V(true, 'On dit toujours où l\'on est.'), V(false, 'On appelle le 18 pour s\'entraîner.'), V(true, 'On peut écrire au 114 si l\'on ne peut pas parler.'), V(false, 'On se fait punir si l\'on appelle pour rien, même sans le savoir.'));
T['G2-686'][7] = V(false, 'On s\'approche du feu pour mieux le décrire.');
add('G2-361',
  Q('Un panneau rond avec un bord rouge. Que veut-il dire ?', 'c\'est interdit | c\'est obligatoire | attention, danger'),
  Q('Un panneau en triangle avec un bord rouge. Que veut-il dire ?', 'attention, danger | c\'est interdit | parking'),
  Q('Un panneau rond et bleu. Que veut-il dire ?', 'c\'est obligatoire | c\'est interdit | attention, danger'),
  Q('Sur un triangle, on voit deux enfants. Que doit faire l\'automobiliste ?', 'ralentir | klaxonner | accélérer'),
  V(true, 'Le panneau STOP oblige à s\'arrêter.'), V(false, 'Les panneaux sont faits seulement pour les voitures.'), V(true, 'La forme du panneau donne déjà une information.'), V(false, 'Tous les panneaux avec du rouge veulent dire la même chose.'));
add('G2-680',
  Q('Le car s\'arrête. Où attends-tu ?', 'en arrière du bord | au bord de la route | sur la route'),
  Q('Tu es descendu du car. Quand traverses-tu ?', 'quand le car est parti | tout de suite, devant le car | tout de suite, derrière le car'),
  Q('Où mets-tu ton sac dans le car ?', 'sous le siège | dans l\'allée | sur le volant'),
  Q('Le car roule et a des ceintures. Que fais-tu ?', 'je reste attaché | je change de place | je me lève pour voir'),
  V(true, 'Devant le car, les conducteurs ne me voient pas.'), V(false, 'On détache sa ceinture avant l\'arrêt.'), V(true, 'Dans le bus de ville, je me tiens à la barre.'), V(false, 'On court pour rattraper le car.'));
T['G2-680'][2] = Q('Où mets-tu ton sac dans le car ?', 'sous le siège | dans l\'allée | contre la porte');
add('G2-813',
  Q('Une dame inconnue veut te ramener. Que fais-tu ?', 'je reste avec l\'adulte de l\'école | je monte vite | je lui donne mon adresse'),
  Q('Quelqu\'un te gêne. Quels sont les trois gestes ?', 'dire non, partir, en parler | sourire, rester, se taire | crier, courir, oublier'),
  Q('Dans un jeu en ligne, on te demande ton adresse. Que fais-tu ?', 'je ne la donne pas | je la donne à moitié | je demande la sienne'),
  Q('Quel numéro aide les enfants en danger ?', 'le 119 | le 18 | le 3000'),
  V(true, 'On peut dire non à un adulte qui nous met mal à l\'aise.'), V(false, 'Les personnes que l\'on connaît sont toujours sans danger.'), V(true, 'Même si j\'ai dit oui, ce n\'est pas ma faute.'), V(false, 'Si le premier adulte ne m\'écoute pas, je me tais.'));
add('G2-677',
  Q('« Le meilleur goûter du monde ! » Que fait cette phrase ?', 'elle exagère | elle explique | elle mesure'),
  Q('Que veut une publicité ?', 'faire acheter | faire réviser | faire dormir'),
  Q('Que peut-on vérifier ?', 'le prix | « tout le monde l\'adore » | « il rend heureux »'),
  Q('Laquelle est une information ?', 'La piscine ouvre à 10 h. | Viens vite, c\'est génial ! | Le maillot des champions !'),
  V(true, 'Une publicité est payée par celui qui vend.'), V(false, 'Une publicité dit aussi les défauts de l\'objet.'), V(true, 'Il y a de la publicité dans des vidéos et des jeux.'), V(false, 'Les jouets de la publicité ont un sexe.'));
T['G2-677'][7] = V(false, 'Si une vedette aime un objet, il est forcément bon.');

/* 9 habiter la ville et la campagne (semaines 27 à 30) */
add('G2-679',
  Q('Où habitent le plus de gens ?', 'dans une grande ville | dans un village | dans une ferme'),
  Q('Qu\'y a-t-il dans un village comme dans une ville ?', 'une mairie | un métro | un aéroport'),
  Q('Quel est un avantage du village ?', 'la nature est tout près | il y a un métro | il y a dix cinémas'),
  Q('Quel est un avantage de la grande ville ?', 'l\'hôpital est tout près | on entend les oiseaux partout | il n\'y a pas de bruit'),
  V(true, 'Des gens travaillent en ville et habitent au village.'), V(false, 'À la campagne, tout le monde est agriculteur.'), V(true, 'Une banlieue est autour d\'une ville.'), V(false, 'On vit forcément mieux en ville qu\'à la campagne.'));
add('G2-753',
  Q('Sur la photo, le banc est tout près de nous. Où est-il ?', 'au premier plan | au second plan | à l\'arrière-plan'),
  Q('Tout au fond, on voit une montagne. Où est-elle ?', 'à l\'arrière-plan | au premier plan | au second plan'),
  Q('Lequel est un élément naturel ?', 'la mer | la route | le pont'),
  Q('Lequel est un élément aménagé par les gens ?', 'le champ de blé | la montagne | la mer'),
  V(true, 'Un immeuble a été construit par des gens.'), V(false, 'Ce qui est au fond paraît plus grand.'), V(true, 'Un croquis se fait avec quelques traits et une légende.'), V(false, 'Tout ce qui est vert est naturel.'));
add('G2-371',
  P('La pointe orange montre le nord. Où le rond jaune est-il à l\'est ?', 'fl:0.e=(à l\'est) | fl:0.o=(à l\'ouest) | fl:0.s=(au sud)'),
  Q('Qu\'est-ce qui est en face de l\'ouest ?', 'l\'est | le nord | le sud'),
  Q('Sur la carte, la mare est au-dessus de la maison. Le N est en haut. Où est la mare ?', 'au nord | au sud | à l\'est'),
  P('La pointe orange montre le nord. Où le rond jaune est-il au sud ?', 'fl:0.s=(au sud) | fl:0.o=(à l\'ouest) | fl:0.e=(à l\'est)'),
  V(true, 'La boussole montre le nord.'), V(false, 'Le nord change quand je me retourne.'), V(true, 'Le Soleil apparaît du côté de l\'est.'), V(false, 'L\'est est toujours à ma droite.'));
add('G2-090',
  Q('Qu\'est-ce qu\'un foyer de peuplement ?', 'une région très peuplée | une grande forêt | une cheminée'),
  Q('Où vivent le plus d\'êtres humains ?', 'en Asie | en Océanie | en Antarctique'),
  Q('Où vivent très peu de gens ?', 'dans le désert du Sahara | en Europe | en Asie du Sud'),
  Q('Quel est un grand foyer de peuplement ?', 'l\'Europe | l\'Antarctique | le Sahara'),
  V(true, 'Beaucoup de grandes villes sont près de l\'eau.'), V(false, 'Les êtres humains sont répartis partout pareil.'), V(true, 'Personne n\'habite toute l\'année en Antarctique avec sa famille.'), V(false, 'Le plus grand pays est toujours le plus peuplé.'));
T['G2-090'][6] = V(true, 'En très haute montagne, il y a peu d\'habitants.');
add('G2-091',
  Q('Sur quel continent est Tokyo ?', 'en Asie | en Europe | en Afrique', '@vtokyo'),
  Q('Sur quel continent est Lagos ?', 'en Afrique | en Asie | en Océanie', '@vlagos'),
  P('Laquelle est en Europe ?', '@tourparis=(Paris) | @vsydney=(Sydney) | @vnewyork=(New York)'),
  Q('São Paulo est dans quelle Amérique ?', 'l\'Amérique du Sud | l\'Amérique du Nord', '@vsaopaulo'),
  V(true, 'Sydney est en Océanie.'), V(false, 'La plus grande ville d\'un pays est toujours sa capitale.'), V(true, 'New York est au bord de l\'océan Atlantique.'), V(false, 'L\'Afrique est un pays.'));

/* 10 climats et végétation (semaines 31 à 33) */
add('G2-093',
  Q('« Cet après-midi, il pleuvra à Rennes. » Qu\'est-ce que c\'est ?', 'la météo | le climat'),
  Q('« Au pôle Sud, il fait très froid toute l\'année. » Qu\'est-ce que c\'est ?', 'le climat | la météo'),
  Q('Que regarde-t-on pour savoir s\'il faut un manteau demain ?', 'la météo | le climat | un globe'),
  Q('Sur combien de temps calcule-t-on un climat ?', '30 ans | 3 jours | 1 mois'),
  V(true, 'Le climat, c\'est le temps habituel d\'une région.'), V(false, 'Un jour de neige change le climat.'), V(true, 'La météo change d\'un jour à l\'autre.'), V(false, 'Le climat est le même partout sur la Terre.'));
add('G3-865',
  Q('Quelle zone est autour de l\'équateur ?', 'la zone tropicale | la zone froide | la zone tempérée'),
  Q('Dans quelle zone y a-t-il quatre saisons ?', 'la zone tempérée | la zone tropicale | la zone froide'),
  Q('Où trouve-t-on les zones froides ?', 'près des pôles | près de l\'équateur | au milieu de l\'Afrique'),
  Q('Pourquoi fait-il chaud à l\'équateur ?', 'les rayons arrivent tout droit | il est plus près du Soleil | il n\'y a pas de nuit'),
  V(true, 'La France métropolitaine est dans la zone tempérée.'), V(false, 'Plus on va vers le sud, plus il fait chaud, toujours.'), V(true, 'Il y a deux zones froides sur la Terre.'), V(false, 'Il ne fait jamais froid dans la zone tempérée.'));
add('G2-094',
  Q('Dans quelle zone est la Guadeloupe ?', 'la zone tropicale | la zone tempérée | la zone froide'),
  Q('Dans quelle zone est la terre Adélie ?', 'la zone froide | la zone tropicale | la zone tempérée'),
  Q('On part en Guadeloupe en janvier. Que met-on dans la valise ?', 'un maillot de bain | des gants épais | des bottes fourrées'),
  Q('Lequel est un territoire français ?', 'Mayotte | le Sahara | l\'Espagne'),
  V(true, 'La France a des terres dans plusieurs océans.'), V(false, 'Il fait le même temps partout en France en janvier.'), V(true, 'En terre Adélie, il gèle même en été.'), V(false, 'La Guadeloupe est à côté de Lille.'));
add('G2-095',
  P('Quel paysage est la savane ?', '@savane=(la savane) | @prairie=(la prairie)'),
  Q('Il pleut beaucoup et il fait chaud toute l\'année. Que trouve-t-on ?', 'une forêt dense | un désert | une prairie'),
  Q('Qu\'est-ce qui manque dans un désert ?', 'l\'eau | la lumière | le vent'),
  Q('Quel paysage a une saison sèche et une saison des pluies ?', 'la savane | la banquise | la forêt dense', '@savane'),
  V(true, 'L\'Antarctique est un désert froid.'), V(false, 'Dans un désert, il y a toujours du sable.'), V(true, 'Les plantes ont besoin d\'eau, de lumière et de chaleur.'), V(false, 'La savane est une forêt très sombre.'));
add('G2-777',
  Q('Au bord du Sahara, pourquoi les murs sont-ils épais ?', 'pour garder la maison fraîche | pour garder la neige | pour voir loin'),
  Q('En Amazonie, pourquoi des maisons sont-elles sur des poteaux ?', 'à cause de l\'eau qui monte | à cause du froid | pour voir plus loin'),
  Q('Dans l\'Himalaya, comment cultive-t-on sur la pente ?', 'en terrasses | sur les toits | sous la terre'),
  Q('Au Groenland, où vivent les familles ?', 'dans des maisons chauffées | dans des igloos | sous des tentes'),
  V(true, 'Des enfants vont à l\'école dans tous ces lieux.'), V(false, 'Tous les habitants d\'un pays vivent de la même façon.'), V(true, 'Le milieu change la façon de construire les maisons.'), V(false, 'Au Sahara, il n\'y a aucune ville.'));

/* 11 reliefs et fleuves (semaines 34 à 36) */
add('G1-854',
  Q('C\'est plat et en hauteur. Quel relief est-ce ?', 'le plateau | la plaine | la vallée'),
  Q('C\'est bas et presque plat. Quel relief est-ce ?', 'la plaine | le plateau | la montagne'),
  Q('Où coule la rivière ?', 'dans la vallée | sur le sommet | sur le plateau seulement'),
  Q('Comment s\'appelle le point le plus haut ?', 'le sommet | la pente | la vallée'),
  V(true, 'Une montagne a des pentes fortes.'), V(false, 'Le plateau est un creux.'), V(true, 'Les Alpes sont des montagnes.'), V(false, 'Une plaine est toujours en hauteur.'));
T['G1-854'][2] = Q('Où coule le plus souvent la rivière ?', 'dans la vallée | sur le sommet | sur la crête');
add('G2-096',
  Q('La Garonne se jette dans l\'océan. C\'est :', 'un fleuve | une rivière | une source'),
  Q('La Marne se jette dans la Seine. C\'est :', 'une rivière | un fleuve | une mer'),
  Q('Où commence un cours d\'eau ?', 'à la source | à l\'embouchure | au confluent'),
  Q('Comment s\'appelle l\'endroit où deux cours d\'eau se rejoignent ?', 'le confluent | la source | l\'embouchure'),
  V(true, 'Un petit cours d\'eau qui va jusqu\'à la mer est un fleuve.'), V(false, 'L\'eau monte de la mer vers la montagne.'), V(true, 'Un affluent se jette dans un autre cours d\'eau.'), V(false, 'Un fleuve est toujours plus long qu\'une rivière.'));
add('G3-730',
  Q('Lequel est un fleuve ?', 'le Nil | le Sahara | l\'Himalaya'),
  Q('Lequel est un désert ?', 'le Sahara | les Alpes | l\'Amazone'),
  Q('Sur quel continent est l\'Himalaya ?', 'en Asie | en Afrique | en Europe'),
  Q('Sur une carte, une ligne bleue montre :', 'un fleuve | une montagne | une route'),
  V(true, 'Les Andes sont en Amérique du Sud.'), V(false, 'Le Nil est une montagne d\'Afrique.'), V(true, 'La légende explique les symboles de la carte.'), V(false, 'Les Alpes sont en Amérique.'));
/* the review of 2026-12-23: words that give the answer away (toujours, tous), answers nobody would choose, two right answers */
T['G2-659'][5] = V(false, 'On ne dit pas « merci » à un camarade.');
T['G2-809'][7] = V(false, 'Le visage dit exactement ce que l\'on ressent.');
T['G2-809'][10] = V(true, 'Tout le monde peut avoir peur.');
T['G2-809'][11] = V(false, 'On devine les émotions des autres sans se tromper.');
T['G2-809'][1] = Q('Je crois que mon amie est triste. Comment en être sûr ?', 'je lui demande | je le dis à tous | je devine toute seule');
T['G2-809'][5] = Q('Un camarade pleure dans la cour. Que faire en premier ?', 'lui parler doucement | continuer à jouer | appeler toute la classe');
T['G2-082'][7] = V(false, 'Aider, c\'est faire à la place de l\'autre.');
T['G2-082'][2] = Q('Ton ami a peur de parler devant la classe. Comment l\'aider ?', 'je l\'encourage | je parle à sa place | je lui dis de se dépêcher');
T['G2-911'][5] = V(false, 'Mes grands-parents ont vécu au Moyen Âge.');
T['G2-911'][7] = V(false, 'Hier appartient au passé lointain.');
T['G2-911'][2] = Q('« … , des seigneurs vivaient dans des châteaux forts. » Quel mot convient ?', 'Il y a très longtemps | Hier | Demain');
T['G2-830'][5] = V(false, 'Il y a cent ans, chaque famille avait le téléphone.');
T['G2-830'][2] = Q('Autrefois, on lavait le linge au lavoir. Qu\'est-ce qui le remplace ?', 'la machine à laver | l\'aspirateur | le fer à repasser', '@lavoir');
T['G2-810'][5] = V(false, 'De vrais amis ne se disputent pas.');
T['G2-748'][4] = V(true, 'Nous sommes différents et nous avons tous les mêmes droits.');
T['G2-748'][1] = Q('On refuse un élève à cause de la couleur de sa peau. Que dit la loi ?', 'c\'est interdit | c\'est permis dans un jeu | elle n\'en parle pas');
T['G1-021'][5] = V(false, 'Le rose est une couleur de fille.');
T['G2-097'][5] = V(false, 'Le plus grand est le plus âgé.');
T['G2-098'][7] = V(false, 'On garde un secret, même s\'il fait mal.');
T['G2-098'][3] = Q('Tante Rose veut un bisou, moi non. Que puis-je dire ?', 'je préfère faire coucou | je suis obligé | je me force');
T['G2-100'][6] = V(true, 'On a toujours le droit de dire non à un câlin.');
T['G2-100'][1] = Q('Deux enfants se sont choisis et se confient leurs secrets. Quel mot convient ?', 'l\'amitié | la famille | la politesse');
T['G2-083'][3] = Q('Quelle est la devise de la France ?', 'Liberté, Égalité, Fraternité | Liberté, Égalité, Amitié | Liberté, Fraternité, Paix');
T['G2-086'][1] = Q('La maîtresse peut-elle dire quelle religion est la bonne ?', 'non | oui | oui, si c\'est la sienne');
T['G2-084'][6] = V(true, 'L\'entraide est un exemple de fraternité.');
T['G2-087'][7] = V(false, 'Parler une autre langue est interdit en France.');
T['G2-087'][1] = Q('Pourquoi faut-il une langue commune ?', 'pour se comprendre tous | pour oublier les autres | pour parler mieux que les autres');
T['G3-735'][5] = V(false, 'Un texte ancien ne peut pas se tromper.');
T['G2-625'][2] = Q('Quel vêtement portaient souvent les élèves autrefois ?', 'une blouse | un survêtement | un jean', '@photoblouses');
T['G2-092'][7] = V(false, 'On peut fouiller un champ pour chercher des trésors.');
T['G3-600'][6] = V(true, 'Un fossile est toujours la trace d\'un être vivant.');
T['G3-600'][1] = Q('Un fossile de poisson est dans une montagne. Que nous apprend-il ?', 'la mer était là | un pêcheur l\'a perdu | un oiseau l\'a porté', '@poissonfossile');
T['G2-901'][3] = Q('Le château fort a des murs très épais. Pourquoi ?', 'pour se protéger | pour avoir chaud | pour mieux voir');
T['G3-201'][5] = V(false, 'Une rue porte le nom de celui qui l\'habite.');
T['G2-088'][7] = V(false, 'Les cinq périodes ont la même durée.');
T['G2-089'][3] = { ...Q('Avec quoi peignait-on dans les grottes ?', 'de la terre et du charbon | des crayons de couleur | de l\'encre'), g: 'p' };
T['G2-089'][31] = { ...V(false, 'Léonard de Vinci a fait agrandir Versailles.'), g: 't' };
T['G2-089'][37] = { ...V(false, 'Un savant trouve du premier coup.'), g: 'c' };
T['G2-416'][4] = V(true, 'Ce qui coupe, brûle ou électrise, c\'est toujours pour l\'adulte.');
T['G2-416'][0] = Q('Un verre est cassé par terre. Que fais-tu ?', 'je préviens un adulte | je ramasse les morceaux | je les pousse du pied');
T['G2-416'][1] = Q('Un cartable est au milieu de l\'allée. Que fais-tu ?', 'je le pousse sous la table | je le laisse là | je saute par-dessus');
T['G2-361'][5] = V(false, 'Les panneaux ne s\'adressent pas aux piétons.');
T['G2-813'][5] = V(false, 'Une personne que l\'on connaît ne peut pas faire de mal.');
T['G2-813'][6] = V(true, 'Si un adulte me fait du mal, ce n\'est jamais ma faute.');
T['G2-813'][3] = Q('Quel numéro est fait pour les enfants à qui l\'on fait du mal ?', 'le 119 | le 3000 | le 191');
T['G2-677'][7] = V(false, 'Si une vedette aime un objet, il est bon.');
T['G2-677'][1] = Q('Que veut une publicité ?', 'faire acheter | faire réviser | aider les voisins');
T['G2-371'][6] = V(true, 'Le Soleil apparaît toujours du côté de l\'est.');
T['G2-090'][5] = V(false, 'Il y a autant d\'habitants dans chaque région du monde.');
T['G2-090'][7] = V(false, 'Le plus grand pays du monde est le plus peuplé.');
T['G2-090'][0] = Q('Qu\'est-ce qu\'un foyer de peuplement ?', 'une région très peuplée | une grande forêt | un pays très grand');
T['G2-093'][7] = V(false, 'À Lille et au Sahara, le climat est le même.');
T['G3-865'][5] = V(false, 'Au pôle Sud, il fait chaud.');
T['G3-865'][7] = V(false, 'Dans la zone tempérée, il ne fait pas froid en hiver.');
T['G2-094'][5] = V(false, 'En janvier, il fait froid en Guadeloupe.');
T['G2-094'][7] = V(false, 'La Guadeloupe est une île de la Méditerranée.');
T['G2-094'][2] = Q('On part en Guadeloupe en janvier. Que met-on dans la valise ?', 'un maillot de bain | des gants épais | des bottes fourrées');
T['G2-777'][4] = V(true, 'Au Groenland comme au Sahara, des enfants vont à l\'école.');
T['G2-777'][0] = Q('Au bord du Sahara, pourquoi les murs sont-ils épais ?', 'pour garder la maison fraîche | pour retenir la pluie | pour voir loin');
T['G1-854'][7] = V(false, 'Une plaine est en hauteur.');
T['G2-096'][6] = V(true, 'Un affluent se jette toujours dans un autre cours d\'eau.');
};

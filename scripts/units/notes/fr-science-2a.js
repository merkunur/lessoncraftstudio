'use strict';
// Teacher texts of the French CE1, sciences, units 1 to 4 (2026-12-22, batch fr-units-world-2): title, objective, what the class does
// (« Séance 1 … Séance 2 … » where the lesson has two) and the note.
module.exports = { loc: 'fr', points: {
// 1. Je grandis (semaines 1 à 3)
'2:measure-my-growth#ma-taille-mon-pied-ma-main': {
  title: `Ma taille, mon pied, ma main : je mesure, je compare avec moi-même`,
  objective: `Les élèves mesurent leur taille, leur pied et leur main en centimètres et calculent la différence entre deux mesures.`,
  routine: `Séance 1 : combien mesure votre main ? Chacun écrit une estimation, puis prend sa règle. Les réponses partent dans tous les sens, et la classe découvre qu'on n'a pas mesuré la même chose. Fixez la règle du jeu : du poignet au bout du plus long doigt, le zéro au bord du poignet. Le pied se mesure debout sur une feuille, le talon contre le mur, un trait au bout du plus long orteil. Séance 2 : faites ensemble le tableau de Malo : 124 cm en septembre, 128 cm en mai, de combien a-t-il grandi ? Puis chaque élève passe à la toise avec un camarade et remplit la colonne de septembre de son propre tableau. La colonne de mai reste vide. Les fiches vont dans une pochette que vous rouvrirez au printemps.`,
  note: { mistake: `La règle est posée à partir de 1, ou du bord en plastique qui dépasse avant le zéro. Pour la différence, certains ajoutent 124 et 128.`,
    words: `« Où est le zéro de ta règle ? » « En mai, tu compareras avec toi, pas avec ton voisin. »`,
    watch: `Les mesures ne se lisent pas à voix haute et ne s'affichent pas ; un élève très petit ou très grand a déjà tout entendu. Personne ne se pèse. Chaussettes propres et rideau de papier au sol suffisent pour le pied. La courbe de la fiche difficile demande de monter depuis l'âge, puis d'aller vers la gauche : suivez-en un point du doigt avec le groupe.` } },
'2:chart-words-and-own-questions#les-pointures-de-la-classe': {
  title: `Les pointures de la classe : du 28 au 35, tous différents`,
  objective: `Les élèves relèvent des pointures sans noms, construisent un graphique et disent ce qu'il montre.`,
  routine: `Chacun retourne sa chaussure et cherche le petit nombre sous la semelle ou sur la languette. Il l'écrit sur un papier sans prénom et le plie. Deux élèves tirent les papiers et dictent, un troisième colle une gommette par papier au-dessus de la bonne pointure : le graphique monte sous les yeux de la classe. Que compte-t-on, des chaussures ou des élèves ? Quelle pointure revient le plus ? Sur la fiche, on barre chaque nombre de la liste au moment où on le range dans sa barre. Pour finir, une phrase de conclusion : nous avons presque le même âge, et pourtant…`,
  note: { mistake: `« 31 élèves portent du 5 » : les deux axes sont échangés. Autre piège, la plus haute barre est prise pour la plus grande pointure.`,
    words: `« Montre-moi la barre des élèves qui chaussent du 32. » « Que veut dire le nombre qui est sous la barre ? »`,
    watch: `Le graphique parle de la classe, jamais d'un élève : si l'on devine à qui est le 35, passez à la question suivante sans commentaire. Une pointure effacée se remplace par celle d'une classe voisine. On ne grandit pas tous au même moment, voilà la phrase à garder ; elle rassure plus d'un enfant.` } },
'2:milk-teeth-and-adult-teeth#dents-de-lait-dents-definitives': {
  title: `Dents de lait, dents définitives`,
  objective: `Les élèves comptent les dents de lait, nomment les dents selon leur forme et disent dans quel ordre l'une remplace l'autre.`,
  routine: `Séance 1 : un petit miroir pour deux, les mains lavées. Sans mettre les doigts dans la bouche, chacun compte ses dents du haut avec la langue et marque les trous sur un schéma vierge. Pourquoi une dent bouge-t-elle ? Racontez ce que l'on ne voit pas : la dent définitive pousse dessous, la racine de la dent de lait fond peu à peu, la dent bouge, puis tombe. Séance 2 : croquez une rondelle de pomme, au ralenti. Quelles dents coupent ? Lesquelles écrasent ? Les mots arrivent alors : incisive, canine, molaire. Sur la fiche, la bouche de l'enfant et celle de l'adulte se font face ; laissez les élèves découvrir seuls la dent que l'enfant n'a pas, la prémolaire.`,
  note: { mistake: `Beaucoup croient que toutes les dents de l'adulte remplacent une dent de lait. Les grosses molaires de six ans poussent au fond, là où il n'y avait rien.`,
    words: `« Avec quelle dent as-tu coupé ? Avec laquelle as-tu écrasé ? » « Vingt dents de lait, trente-deux chez l'adulte s'il a ses dents de sagesse. »`,
    watch: `Certains ont perdu six dents, d'autres aucune : les âges du tableau difficile sont des moyennes. Vérifiez les allergies avant la pomme, et prenez du pain pour les autres. Une bouche abîmée ne se montre pas à la classe ; parlez-en discrètement à la famille ou à l'infirmière scolaire.` } },
'2:inside-a-tooth#a-l-interieur-d-une-dent': {
  title: `À l'intérieur d'une dent : émail, pulpe, racine`,
  objective: `Les élèves nomment les parties d'une dent sur un dessin en coupe et disent à quoi sert chacune.`,
  routine: `Coupez une pomme en deux devant la classe : la peau, la chair, le cœur. Voilà ce qu'est une coupe, un dessin qui montre l'intérieur sans que personne n'ouvre rien pour de vrai. Projetez ensuite la dent coupée. La langue sent la couronne, le doigt sent la gencive à travers la joue ; la racine, elle, se cache dans l'os. Les élèves proposent un rôle pour chaque partie avant de relier : à quoi peut bien servir une couche si dure ? Pour la carie, un œuf dur dont on gratte la coquille aide à comprendre qu'un trou s'agrandit vers l'intérieur.`,
  note: { mistake: `L'émail est confondu avec toute la dent blanche, et la racine avec la gencive. On entend aussi : « Je n'ai pas mal, donc je n'ai pas de carie. »`,
    words: `« L'émail protège, la pulpe sent. » « Qu'est-ce qu'on voit quand tu souris ? Et qu'est-ce qu'on ne voit pas ? »`,
    watch: `Parlez des soins sans faire peur : le dentiste nettoie le trou et le bouche. Une carie n'est la faute de personne. Rappelez aux familles que l'Assurance maladie propose un rendez-vous chez le dentiste, payé en entier, chaque année à partir de trois ans ; le mot dans le cahier de liaison est vite écrit.` } },
'1:healthy-habits#bien-brosser-ses-dents': {
  title: `Bien se brosser les dents : toutes les faces, deux fois par jour`,
  objective: `Les élèves appliquent une méthode de brossage dans l'ordre et expliquent pourquoi le soir compte autant que le matin.`,
  routine: `Deux minutes, c'est long ? Lancez le sablier, chacun brosse dans l'air ou sur un modèle de dents, sans un mot, jusqu'au dernier grain. Presque tous s'étaient arrêtés avant. Montrez alors les trois faces : le dessus qui écrase, le dehors du côté de la joue, le dedans du côté de la langue. Le geste va du rouge vers le blanc, de la gencive vers la dent. Les élèves lisent la méthode de la fiche, la miment à deux, l'un fait, l'autre vérifie, puis ils la remettent dans l'ordre sans regarder. La fiche difficile donne un suivi pour la maison.`,
  note: { mistake: `La face du dedans est oubliée neuf fois sur dix. Un autre pense qu'il faut frotter fort et avaler la mousse « parce qu'elle est à la menthe ».`,
    words: `« Quelle face n'as-tu pas encore brossée ? » « Le soir, après les dents, on ne boit plus que de l'eau. »`,
    watch: `On n'utilise pas les brosses des enfants en classe sans lavabo ni rangement séparé : une brosse à dents ne se prête pas. Tout le monde n'a pas une salle de bains calme le soir. Le suivi reste à la maison, vous ne le ramassez pas. Une personne qui vient parler des dents à l'école ? Cette leçon la prépare bien.` } },
// 2. L'air existe (semaines 4 à 6)
'2:air-takes-space#le-verre-retourne': {
  title: `Le verre retourné : l'air prend de la place`,
  objective: `Les élèves prévoient, essaient et prouvent avec un mouchoir sec qu'un verre « vide » est plein d'air.`,
  routine: `Séance 1 : posez un verre sur la table. Qu'y a-t-il dedans ? « Rien. » Bien. Collez un mouchoir au fond, annoncez que vous allez plonger le verre à l'envers, et faites écrire une prévision : sec ou mouillé ? L'expérience se fait lentement. Un élève touche le mouchoir, et le silence qui suit vaut toutes les explications. Laissez-les chercher pourquoi. Séance 2 : par quatre, une bassine et un gobelet transparent. Verre bien droit, puis verre penché : de grosses bulles s'échappent. D'où viennent-elles ? On refait l'essai avec un gobelet percé au fond, un doigt sur le trou, puis sans le doigt. La fiche remet les étapes dans l'ordre ; la phrase de conclusion s'écrit d'abord à l'oral.`,
  note: { mistake: `« Le mouchoir est sec parce que c'est vide. » Un second dira que l'eau n'a pas voulu entrer.`,
    words: `« Le verre est-il vraiment vide ? » « Regarde où sont les bulles : qu'est-ce qui sort du verre ? »`,
    watch: `Un verre qui penche un peu et le mouchoir est mouillé : gardez cet essai raté, il sert à la séance 2. Prenez des gobelets en plastique, épongez tout de suite le sol, et percez vous-même le gobelet. L'air prend de la place, mais il n'est pas « plus lourd que l'eau » : la question est sur la fiche.` } },
'2:pour-and-squeeze-air#transvaser-l-air': {
  title: `Transvaser l'air, le comprimer dans une seringue`,
  objective: `Les élèves font passer de l'air d'un gobelet à l'autre sous l'eau et comparent l'air et l'eau que l'on pousse dans une seringue.`,
  routine: `Séance 1 : un défi au tableau : verser de l'air dans un gobelet, comme on verse de l'eau. Il faut un aquarium transparent, un gobelet plein d'eau tenu en haut, un gobelet plein d'air qui arrive par-dessous et que l'on penche doucement. Le premier essai rate presque toujours, les bulles filent à côté. Au deuxième, l'eau du gobelet du haut descend, et quelqu'un crie. Séance 2 : une seringue sans aiguille par groupe, le bout bouché avec le doigt. On pousse : le piston avance, puis résiste. On lâche : il revient. Même chose avec de l'eau : rien ne bouge. Les élèves dessinent les deux seringues avant de nommer ce qu'ils ont senti : l'air se comprime.`,
  note: { mistake: `Les flèches du dessin partent vers le bas : on croit que l'air « tombe » dans l'autre gobelet. D'autres pensent qu'en poussant, une partie de l'air a disparu.`,
    words: `« Où était l'air au début ? Où est-il maintenant ? » « Il y en a toujours autant, il est plus serré. »`,
    watch: `Seringues neuves, sans aiguille, achetées en pharmacie : dites-le aux élèves et ajoutez qu'on ne ramasse jamais une seringue trouvée dehors. On ne vise personne avec l'eau. Le mot « transvaser » plaît ; faites-le resservir à la cantine, avec la carafe.` } },
'2:wind-is-moving-air#la-girouette': {
  title: `La girouette : d'où vient le vent ?`,
  objective: `Les élèves construisent une girouette, l'orientent avec le nord et lisent d'où vient le vent.`,
  routine: `Séance 1 : agitez une feuille près d'un ruban, d'une plume, d'une joue : le vent, c'est de l'air qui se déplace. Comment savoir d'où il vient ? Par groupes de trois, une paille, une petite pointe et un grand carré de carton, un crayon à gomme, un pot de pâte à modeler. Vous passez poser l'épingle vous-même. Souffler dessus suffit pour le premier essai. Séance 2 : dans la cour, on cherche le nord avec une boussole, on pose le pot, on attend que la flèche se calme. Quatre jours de suite, à la même heure, deux élèves font le relevé. La fiche ressemble à ce relevé : quatre jours, quatre girouettes.`,
  note: { mistake: `La flèche montre où le vent va, pensent-ils. Elle montre d'où il vient, et un vent du nord vient du nord.`,
    words: `« Mets-toi face au vent : c'est de ce côté que la flèche regarde. » « Pourquoi le carré de derrière est-il plus grand que la pointe ? »`,
    watch: `L'épingle est posée et retirée par vous, et comptée à la fin. Contre un mur, le vent tourbillonne et la girouette devient folle : installez-vous au milieu de la cour. Un jour sans vent se note aussi. S'il n'y a que quatre jours de classe dans la semaine, tant mieux, la fiche en a quatre.` } },
'2:clean-air#l-air-que-je-respire': {
  title: `L'air que je respire : propre ou pollué ?`,
  objective: `Les élèves disent ce qui salit l'air dehors et à l'intérieur, et choisissent un geste qui le garde plus propre.`,
  routine: `Au retour de la récréation, ne dites rien : la moitié de la classe sent la différence entre la cour et la salle restée fermée. Ouvrez les fenêtres en grand et notez l'heure. Dix minutes plus tard, on referme. Pendant ce temps, la classe cherche ce qui salit l'air, dehors d'un côté du tableau, dedans de l'autre : un moteur qui tourne devant l'école, un feu de feuilles, une bougie parfumée, un produit de ménage. La fiche donne des situations ; chaque réponse s'explique avec « parce que ». On choisit un responsable de l'aération pour la semaine, avec une affichette près de la fenêtre.`,
  note: { mistake: `« L'air pollué, ça se voit et ça sent mauvais. » Souvent, ni l'un ni l'autre. Le parfum ne nettoie rien, il ajoute quelque chose à l'air.`,
    words: `« Qu'est-ce qui est entré dans l'air de la pièce ? » « Même en hiver ? Oui, dix minutes, manteaux compris. »`,
    watch: `Un enfant asthmatique garde son traitement à portée, selon son projet d'accueil, et ne sert pas d'exemple. Personne n'est accusé de venir en voiture ou de fumer : on parle des gestes, pas des parents. Pour les grands lecteurs, l'indice du jour de votre commune se trouve sur le site de l'association régionale de surveillance de l'air.` } },
// 3. La nature près de l'école, saison après saison (semaines 7 à 11)
'1:same-spot-four-seasons#notre-releve-des-saisons': {
  title: `Notre relevé : qui vit ici à chaque saison ?`,
  objective: `Les élèves relèvent les espèces vues au même endroit, lisent un tableau de quatre saisons et comparent.`,
  routine: `Séance 1 : dehors avec une corde de dix mètres. Posée en rond au pied d'un arbre ou d'un vieux mur, elle délimite « notre coin » pour l'année. Dix minutes de silence, puis chacun annonce une plante ou un animal vu, et deux secrétaires notent. Une photo depuis le même caillou, la date, le temps qu'il fait. Séance 2 : la classe de la fiche a fait ce relevé quatre fois. Lisez son carnet saison par saison et cochez dans le tableau. Quelle saison a le plus de cases vides ? Où est donc passé l'escargot ? Chacun écrit ensuite la première colonne de notre propre tableau, l'automne. Les rendez-vous d'hiver, de printemps et d'été s'inscrivent tout de suite sur le calendrier.`,
  note: { mistake: `Une case vide devient « cet animal n'existe pas ici ». Il peut être caché, endormi, parti, ou passé dix minutes trop tôt.`,
    words: `« Nous ne l'avons pas vu ce jour-là. » « Que faut-il garder pareil la prochaine fois pour bien comparer ? »`,
    watch: `Même endroit, même durée, même heure : voilà ce qui rend le relevé honnête. En ville, le coin peut être un pied d'arbre et trois pigeons, cela marche très bien. Le relevé de l'hiver se fait en janvier, celui du printemps en avril, l'été en juin ; sans date au calendrier, il ne se fera pas.` } },
'2:small-animals-in-the-grass#les-petites-betes-de-l-herbe': {
  title: `Petites bêtes de l'herbe : combien de pattes ?`,
  objective: `Les élèves observent de petites bêtes, comptent leurs pattes et reconnaissent un insecte à ses six pattes.`,
  routine: `Séance 1 : un drap blanc sous un buisson, on secoue doucement une branche, on attend. Une boîte transparente pour deux, une loupe, un crayon. On observe cinq minutes, on dessine une seule bête en commençant par le corps, et l'on compte les pattes deux fois. Puis chacun remet la sienne là où il l'a trouvée. Séance 2 : les dessins au tableau, on cherche comment les ranger. Par taille ? Par couleur ? Quelqu'un finit par proposer les pattes. Aucune, six, huit et plus : la fiche suit ce rangement. La règle s'écrit à la fin, avec les mots de la classe, et l'on vérifie qu'elle marche pour la fourmi, l'araignée et le cloporte.`,
  note: { mistake: `Les antennes sont comptées comme des pattes. L'araignée passe pour un insecte « parce qu'elle est petite ».`,
    words: `« Compte un côté, puis double. » « Six pattes ? Alors c'est un insecte. Huit ? C'est autre chose. »`,
    watch: `Demandez aux familles si un enfant est allergique aux piqûres, laissez les abeilles et les guêpes en paix, et ne mettez pas la main dans un trou. Lavage des mains au retour. Un élève effrayé tient le carnet. Il fait froid et rien ne sort ? Soulevez un pot de fleurs, tout le monde y est.` } },
'2:woodlouse-choice#sec-ou-humide': {
  title: `Sec ou humide ? Le choix du cloporte`,
  objective: `Les élèves mènent une expérience où une seule chose change, comptent et concluent.`,
  routine: `Séance 1 : où avons-nous trouvé les cloportes ? Sous une pierre, sous une feuille mouillée, jamais au milieu du mur en plein soleil. Aiment-ils l'humide, ou l'ombre ? Pour répondre, une seule question à la fois. Une boîte plate, du papier sec d'un côté, du papier mouillé de l'autre, le même couvercle sombre partout. Prévision au stylo, dix cloportes au milieu, dix minutes sans toucher. On compte, on recommence une fois. Séance 2 : la fiche montre la boîte d'une autre classe. Mêmes nombres que nous ? Non, et pourtant la même conclusion. Le groupe rapide imagine alors la deuxième expérience, celle de la lumière : qu'est-ce qui doit rester pareil ?`,
  note: { mistake: `On change le papier et la lumière en même temps, et l'on ne sait plus ce que le cloporte a choisi. Ou bien la prévision est gommée après coup.`,
    words: `« Une prévision fausse n'est pas une faute. » « Qu'avons-nous changé ? Rien d'autre ? »`,
    watch: `Vos nombres seront différents de ceux de la fiche, et un groupe trouvera peut-être l'inverse : affichez tous les résultats, additionnez-les, c'est ainsi que font les scientifiques. On prend les bêtes avec un pinceau ou une feuille, on humidifie leur boîte et on les relâche le jour même sous leur pierre.` } },
'1:migrating-birds#partir-ou-rester': {
  title: `Partir ou rester ? L'hirondelle et le rouge-gorge`,
  objective: `Les élèves disent quels oiseaux partent en hiver, lesquels restent, et relient ce choix à leur nourriture.`,
  routine: `Les fils électriques sont vides. Il y a un mois, les hirondelles s'y serraient encore ; où sont-elles ? Sur le globe, un élève pose le doigt sur votre commune, un autre sur l'Afrique, et un fil de laine passe au-dessus de la mer et du désert. Pourquoi faire une route pareille ? « Elles ont froid », dira la classe. Jouez alors aux menus : chaque élève tire une carte, moucheron en vol, graine, baie, ver, et dit si on la trouve encore en décembre. Celui qui ne mange que des moucherons doit partir. La fiche se remplit avec cette seule question en tête, et le mot « migration » se copie à la fin.`,
  note: { mistake: `Le froid explique tout, croient-ils. C'est surtout la nourriture qui manque : le moineau reste, et il n'a pas plus chaud.`,
    words: `« Que mange-t-il ? En trouve-t-il en janvier ? » « Migrer, c'est partir, et c'est aussi revenir. »`,
    watch: `« En général » compte dans la consigne : des cigognes restent maintenant en France l'hiver. Outre-mer, d'autres voyageurs passent : demandez à l'association locale lesquels, et mettez-les sur la frise. Le rouge-gorge de votre jardin en janvier vient parfois de Suède, les élèves adorent le savoir.` } },
'1:animal-tracks#qui-est-passe-par-la': {
  title: `Qui est passé par là ? Traces et indices d'animaux`,
  objective: `Les élèves reconnaissent un animal à une empreinte ou à un reste de repas et disent ce que l'endroit lui offre.`,
  routine: `Séance 1 : au bord de la cour, un bac de sable lissé la veille ou une flaque de boue. Quelqu'un a marché là cette nuit. Doigts ou sabots ? Des griffes ? Combien de pattes ? Les élèves dessinent l'empreinte en grandeur réelle, avec une règle à côté. Si votre cour n'a pas de visiteur, vous l'inventez avec un tampon en pomme de terre, et ils le devineront aussi. Séance 2 : la boîte à indices circule : une pomme de pin rongée, une noisette percée, une plume. Que cherchait-il ici ? De l'eau, un abri, à manger ? Sur la fiche, chaque description contient le détail qui décide ; on le souligne avant de relier.`,
  note: { mistake: `Une grande trace veut dire un gros animal, pour beaucoup. Le lièvre qui bondit laisse pourtant de longues empreintes, et celles de derrière tombent devant.`,
    words: `« Quel indice te le prouve ? » « Que venait-il faire ici ? »`,
    watch: `Les crottes se regardent et ne se ramassent pas ; les mains se lavent en rentrant. Une plume trouvée se photographie plutôt qu'elle ne se garde. Le chat et le renard se ressemblent sur le papier : les griffes du chat sont rentrées quand il marche, voilà le détail à chercher.` } },
'K:seasons#les-animaux-en-hiver': {
  title: `Dormir, hiberner, chercher : les animaux en hiver`,
  objective: `Les élèves distinguent l'animal qui hiberne, celui qui est engourdi et celui qui reste actif.`,
  routine: `Séance 1 : tous allongés la tête sur les bras. Respirez normalement et comptez vos respirations pendant une minute. Le hérisson, lui, peut rester plusieurs minutes sans respirer. Est-ce une sieste ? Lisez l'encadré de la fiche et faites trois coins dans la salle : il hiberne, il est engourdi, il reste actif. Vous donnez une phrase, l'écureuil qui déterre sa noisette, la coccinelle collée sous l'écorce, et chacun rejoint un coin. Séance 2 : la fiche, en soulignant dans chaque phrase le morceau qui prouve la réponse. Puis on sort faire un tas de feuilles contre la haie. Il restera là jusqu'au printemps, et personne ne sautera dedans.`,
  note: { mistake: `L'écureuil dort tout l'hiver, disent les livres d'images. Non, il sort presque tous les jours. Et l'ours ? Il se repose, son corps se refroidit à peine.`,
    words: `« Son corps devient froid : quel mot faut-il ? » « Montre-moi le bout de phrase qui le dit. »`,
    watch: `Réveiller un hérisson peut le tuer, car il brûle ses réserves : le tas de feuilles ne se fouille pas. Prévenez l'agent d'entretien, sinon il finira dans la benne. « Engourdi » se comprend mieux avec un matin d'hiver où les doigts ne veulent plus écrire.` } },
'1:winter-birds#a-la-mangeoire': {
  title: `À la mangeoire : reconnaître et compter les oiseaux`,
  objective: `Les élèves reconnaissent quatre oiseaux à leurs couleurs, comptent leurs visites et lisent un tableau de comptage.`,
  routine: `Séance 1 : la mangeoire est posée, à hauteur d'adulte, loin d'un buisson où guette le chat, avec des graines de tournesol sans sel. En attendant les premiers clients, on apprend à les nommer : cinq détails par oiseau, la tête, le ventre, le bec, l'aile, la queue. Un élève décrit, les autres cherchent sur la fiche. Séance 2 : dix minutes à la fenêtre, sans bruit. On note le plus grand nombre de moineaux vus en même temps, et non tous ceux qui passent : c'est peut-être toujours le même. Comparez avec le relevé d'octobre. Qui est nouveau ? Qui a disparu ? Le comptage continue chaque jour, deux élèves à la fois, jusqu'aux vacances.`,
  note: { mistake: `Le même moineau est compté cinq fois. Le pinson et le moineau se confondent tant qu'on ne regarde pas la barre blanche sur l'aile.`,
    words: `« Combien en vois-tu en même temps, là, maintenant ? » « Dis-moi d'abord ses couleurs, ensuite son nom. »`,
    watch: `De la mi-novembre à la fin mars, et sans s'arrêter d'un coup au milieu du gel : pensez aux vacances de Noël avant de commencer. Ni pain, ni lait, ni restes salés. La mangeoire se nettoie avec des gants, et les mains se lavent. Un oiseau mort ne se touche pas, vous le signalez.` } },
// 4. Agir pour la nature, près de l'école (semaines 12 à 14)
'1:feel-nature#mon-carnet-de-nature': {
  title: `Mon carnet de nature : ce que je vois, ce que je ressens`,
  objective: `Les élèves séparent une observation d'un ressenti et écrivent les deux dans leur carnet.`,
  routine: `Séance 1 : chacun choisit un petit coin, à trois pas du voisin, et s'assoit sur un morceau de carton. Mission : trouver quelque chose de plus petit que ton ongle. Trois minutes sans parler, adulte compris. Au signal, on écrit : je vois, j'entends, je sens. Séance 2 : lisez deux phrases du carnet d'Inès : « Le ciel est gris », « Le bruit du vent me calme ». Laquelle pouvons-nous vérifier ensemble ? Les élèves reprennent leur page d'hier ou de la semaine passée et colorient en bleu ce que tout le monde a pu voir, en jaune ce qui n'appartient qu'à eux. Une page de carnet a besoin des deux.`,
  note: { mistake: `« C'est beau » passe pour une observation. À l'inverse, certains n'osent rien écrire de personnel, de peur que ce soit faux.`,
    words: `« Est-ce que je peux le vérifier avec toi ? » « Ce que tu ressens n'est ni juste ni faux, c'est à toi. »`,
    watch: `Personne n'est obligé de lire sa page. « La boue me dégoûte » a toute sa place, ne corrigez pas un sentiment. En décembre, trois minutes sur un carton suffisent, bonnet sur la tête. Un enfant qui ne tient pas en place peut marcher lentement autour d'un arbre, il verra autre chose.` } },
'2:service-to-community#notre-action-pour-la-nature': {
  title: `Notre action pour la nature : nichoir, haie ou fleurs ?`,
  objective: `La classe choisit une action pour la nature près de l'école, partage les tâches et commence à la suivre.`,
  routine: `Séance 1 : trois affiches, trois actions : un nichoir, un bout de haie, un coin de fleurs. À qui sert chacune ? Les groupes tournent, écrivent une bonne raison et une difficulté sous chaque affiche. Puis on vote, une seule action, et l'on s'y tient. Séance 2 : la fiche du nichoir se lit comme une notice : avant mars, à deux mètres au moins, à l'abri du plein soleil. Vous remplissez le plan en grand au tableau : le but, le matériel, les étapes, et un prénom devant chaque tâche. Qu'est-ce que je peux faire seul ? Qu'est-ce qui n'est possible qu'ensemble ? La lettre à la mairie part vraiment, signée par toute la classe.`,
  note: { mistake: `On veut tout faire à la fois. Ou l'on croit que le nichoir servira la semaine prochaine : il faudra attendre le printemps.`,
    words: `« Qui s'en occupera au mois de mai ? » « Une action bien suivie vaut mieux que trois oubliées. »`,
    watch: `Un adulte monte à l'échelle et fixe le nichoir, avec l'accord de la mairie, à qui appartient l'école. Trou de 32 millimètres pour la mésange charbonnière. Au printemps, on n'ouvre pas, on regarde de loin. Le tableau de suivi, une ligne par semaine, vit à côté de la porte ; sans lui, l'action s'éteint en février.` } },
'2:materials#l-intrus-du-tri': {
  title: `Verre, métal, carton, plastique : l'intrus du tri`,
  objective: `Les élèves reconnaissent la matière d'un objet et trouvent celui qui n'est pas de la même matière que les autres.`,
  routine: `Les yeux bandés, un élève reçoit un objet propre : un pot de confiture, une boîte de conserve sans bord coupant, un rouleau de carton, un bouchon. Froid, lisse, lourd ? Il tape du doigt, il écoute, il annonce la matière. Après cinq objets, retirez le bandeau et passez à la fiche : dans chaque rangée, trois objets sont de la même matière, un seul est d'une autre. L'élève entoure l'intrus, puis écrit au bout de la ligne le nom de la matière des trois autres ; c'est cette raison que l'on corrige, plus que le rond. Terminez par la règle affichée de votre commune : où va chaque matière chez nous ?`,
  note: { mistake: `L'objet est confondu avec sa matière : l'intrus serait « celui qui sert à boire ». Le verre et le plastique transparent se ressemblent sur un dessin.`,
    words: `« En quoi est-il fait ? » « Qu'est-ce que les trois autres ont en commun ? »`,
    watch: `La fiche demande la matière, pas le bac : une ampoule est en verre et ne va pourtant pas avec les bouteilles. Les couleurs des bacs changent d'une commune à l'autre, prenez la feuille de la vôtre. Aucun verre ébréché dans la boîte à toucher, vérifiez les bords du métal.` } },
'2:avoid-waste#un-gouter-sans-dechets': {
  title: `Un goûter sans déchets : je choisis, je compte`,
  objective: `Les élèves comptent les déchets de deux goûters, comparent et préparent un goûter qui en laisse moins.`,
  routine: `Séance 1 : après la récréation, la corbeille de la classe est vidée sur une bâche. Deux élèves en gants trient, un troisième trace un bâton par emballage. Combien pour un seul goûter ? Pour une semaine ? La fiche propose la même enquête : le goûter de Noé, le goûter d'Awa, et la différence. Séance 2 : comment remplacer le film plastique, la briquette, le sachet ? Les élèves dessinent un goûter sans rien à jeter, puis le relisent avec une seule question : peut-on le faire dans toutes les familles ? Un jour de la semaine devient celui du goûter léger, et l'on recompte la corbeille le vendredi.`,
  note: { mistake: `La gourde et la boîte sont comptées comme des déchets. Pour d'autres, « ça se recycle » veut dire qu'il n'y a pas de déchet du tout.`,
    words: `« Rentre-t-elle à la maison ou va-t-elle à la poubelle ? » « Le meilleur déchet, c'est celui qu'on ne fait pas. »`,
    watch: `Un paquet de gâteaux n'est pas une faute, et une gourde coûte parfois trop cher : une vieille boîte et du pain font l'affaire. On compte la corbeille de la classe, jamais celle d'un enfant. Les noyaux et les épluchures vont au compost si l'école en a un, sinon avec les restes de la cantine.` } },
} };

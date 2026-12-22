/**
 * fr-lit-1-son.js — the words, syllables, sentences and short texts of the 31 sound lessons of the French CP year (Batch
 * fr-lit-1, 2026-12-21; pages G1-051 and G1-052). Written for these lessons in French, in the order of
 * fr-lit-1-scope.js: on the page of lesson N a child reads only words whose every correspondence belongs to lessons 1 to
 * N (or a mot-outil taught by then). The parses are frozen in fr-lit-1-lexique.json; the gate reads them again with the
 * parser of the French readers (scripts/readers/gate.fr.js) and refuses a word that comes too early.
 *
 *   Y  syllables that carry the new graphème(s)            W  words to read that carry it
 *   S  sentences to read (level 2)                         D  words to dictate (level 3): no silent letter but a final e
 *   T  short texts (level 3): t the sentences, q a question the teacher reads, r the answer the text gives, w two wrong ones
 */
'use strict';
const L = {
  'l-r': {
    Y: 'la li lo lu lé ra ri ro ru ré al il ol ar or', W: 'il la là lu ri Lola Léa Lila Lili Ali Élio', D: ['il a ri', 'il a lu', 'lu', 'la', 'il'],
    S: ['Il a lu.', 'Il a ri.', 'Lola a ri.', 'Ali a lu.', 'Léa a ri et Ali a ri.', 'Élio a lu et il a ri.'],
    T: [
      { t: ['Lola a lu.', 'Ali a ri.', 'Léa a lu et a ri.'], q: 'Qui a lu et a ri ?', r: 'Léa', w: ['Lola', 'Ali'] },
      { t: ['Lila a ri.', 'Ali a ri.', 'Et Élio ? Il a lu.'], q: 'Qui a lu ?', r: 'Élio', w: ['Lila', 'Ali'] },
      { t: ['Ali a lu.', 'Lola a lu.', 'Et Lila ? Lila a ri !'], q: 'Qui a ri ?', r: 'Lila', w: ['Ali', 'Lola'] }],
  },
  's-m': {
    Y: 'sa si so su sé ma mi mo mu mé mal  mar mur sal sar', W: 'ami mur sol sur mal sali salé salami ramassé allumé sa ma si mari Sami Mila Rémi', D: 'ami mur sol sali mari',
    S: ['Sami a un ami.', 'Il est sur un mur.', 'Rémi a salué Ali.', 'Mila a salué Sami.', 'Rémi a mal.', 'Mimi a un salami.'],
    T: [
      { t: ['Mimi est sur un mur.', 'Sami a salué Mimi.', 'Mimi a ri.'], q: 'Qui est sur un mur ?', r: 'Mimi', w: ['Sami', 'Rémi'] },
      { t: ['Rémi a un salami.', 'Mila a un ami, Ali.', 'Ali a mal.'], q: 'Qui a mal ?', r: 'Ali', w: ['Rémi', 'Mila'] }],
  },
  'f-e': {
    Y: 'fa fi fo fu fé fe le me se re if of af fil fur', W: 'fil file filé fée fumée le me se rue rame mare lime amie mamie salle sofa affamé affamée', D: 'fil rue rame sofa file fumée',
    S: ['Le fil est sur le sofa.', 'La rame file sur la mare.', 'La fée a ri.', 'Mamie est affamée.', 'Émile a ramassé le fil.', 'La fumée est sur la mare.'],
    T: [
      { t: ['Émile rame sur la mare.', 'La rame a filé !', 'Mamie a ramassé la rame.', 'Émile a ri.'], q: 'Qui a ramassé la rame ?', r: 'Mamie', w: ['Émile', 'Ali'] },
      { t: ['Une fée est sur le mur.', 'Mila a salué la fée.', 'La fée a ri.', 'Et la fée a filé !'], q: 'Au début, où est la fée ?', r: 'sur le mur', w: ['sur le sofa', 'sur la mare'] }],
  },
  'ch-ou': {
    Y: 'cha chi cho chu ché che chou lou sou mou fou rou ouf our ouch', W: 'chou mouche ruche riche roche roue fou four mou mousse moule roule sourire louche où ou', D: 'chou roue mouche four',
    S: ['La mouche est sur le mur.', 'La ruche est sur la mousse.', 'Lou a une ruche.', 'Le chou est sur le sofa.', 'Mamie a une louche.', 'La roue roule sur la mousse.'],
    T: [
      { t: ['Où est la mouche ?', 'Sur le chou ?', 'Sur la louche ?', 'La mouche est sur Lou !'], q: 'Où est la mouche ?', r: 'sur Lou', w: ['sur le chou', 'sur la louche'] },
      { t: ['Lou a une roue.', 'La roue roule.', 'La roue file sur la rue.', 'Ouf ! Mamie a ramassé la roue.'], q: 'Qui a ramassé la roue ?', r: 'Mamie', w: ['Lou', 'Ali'] },
      { t: ['Le chou est sur le mur.', 'Une mouche est sur le chou.', 'Lou file sur la mousse.', 'Lou a mal !'], q: 'Qui est sur le chou ?', r: 'une mouche', w: ['Lou', 'une ruche'] }],
  },
  'v-j': {
    Y: 'va vi vo vu vé ve vou ja jo ju jou je jé vol jour', W: 'vélo vache cheval vole lave lavé avale rive vue vu olive ovale je joue joli jolie jour ravi ravie', D: 'vélo joue vache joli',
    S: ['Je lave le vélo.', 'La vache est jolie.', 'Julie joue sur le sofa.', 'Le cheval a vu la vache.', 'Je roule sur la rive.', 'Le cheval est ravi.'],
    T: [
      { t: ['Je lave le vélo.', 'Julie lave la vache.', 'Le vélo est joli.', 'La vache est ravie !'], q: 'Qui lave la vache ?', r: 'Julie', w: ['Malo', 'Lou'] },
      { t: ['Julie arrive.', 'Où est le chou ?', 'Le cheval a vu le chou.', 'Il a avalé le chou !'], q: 'Qui a avalé le chou ?', r: 'le cheval', w: ['la vache', 'Julie'] },
      { t: ['Malo a un joli vélo.', 'Le vélo roule sur la rive.', 'La vache a vu Malo.', 'La vache a filé !'], q: 'Où roule le vélo ?', r: 'sur la rive', w: ['sur la rue', 'sur le mur'] }],
  },
  'n-p': {
    Y: 'na ni no nu né ne nou pa pi po pu pé pe pou par', W: 'pomme poule poupée papa papi lune piano pile jupe pull soupe nappe panne animal minou cheminée pour', D: 'papa lune pomme pile',
    S: ['Papa a une pomme.', 'Nina a une jolie poupée.', 'La poule est sur le mur.', 'Papi a réparé le piano.', 'La soupe est pour Noé.', 'Minou est sur la nappe.'],
    T: [
      { t: ['Papi a réparé le piano.', 'Nina joue.', 'La poule arrive.', 'La poule est sur le piano !'], q: 'Où est la poule ?', r: 'sur le piano', w: ['sur le mur', 'sur la nappe'] },
      { t: ['Papa lave une pomme.', 'Minou a vu la pomme.', 'La pomme roule, roule…', 'Nina a ramassé la pomme.'], q: 'Qui a ramassé la pomme ?', r: 'Nina', w: ['Papa', 'Minou'] }],
  },
  't': {
    Y: 'ta ti to tu té te tou tal til tour tal tir tol tur', W: 'tu ta tomate tasse tape tapé petite patate tulipe moto minute route tache tire natte patte pirate été toute note vite', D: 'moto tomate petite tulipe',
    S: ['La moto roule vite.', 'Timéo a une petite tasse.', 'La tomate est sur la nappe.', 'Ta tulipe est jolie.', 'Le pirate a une patate.', 'Papa tape sur le piano.'],
    T: [
      { t: ['La petite moto file sur la route.', 'Vite, vite !', 'Une tomate roule sur la route.', 'Pof ! La moto roule sur la tomate.'], q: 'Sur quoi roule la moto, à la fin ?', r: 'sur la tomate', w: ['sur la tasse', 'sur la tulipe'] },
      { t: ['Timéo a ramassé une tulipe.', 'La tulipe est pour Mamie.', 'Mamie arrive.', 'Où est la tulipe ?', 'Minou a avalé la tulipe !'], q: 'Pour qui est la tulipe ?', r: 'pour Mamie', w: ['pour Papi', 'pour Minou'] }],
  },
  d: {
    Y: 'da di do du dé de dou dal dar dur dra dri', W: 'dame domino dé dur dort malade salade radis dos madame rapide ride drap petit chat souris', D: 'domino salade malade dame',
    S: ['La dame a une salade.', 'Papi a des radis et une salade.', 'Le petit chat dort dans le lit.', 'La moto est rapide.', 'Madame Dumas lit dans le lit.', 'La souris est sous le drap.'],
    T: [
      { t: ['Le chat Domino dort dans le lit.', 'La souris arrive.', 'Vite, la souris tire le drap !', 'Où est Domino ?', 'Il est sous le lit !'], q: 'Que tire la souris ?', r: 'le drap', w: ['le lit', 'la porte'] },
      { t: ['Madame Dumas a des radis.', 'Le petit rat a vu les radis.', 'Il arrive, il ramasse, il file sous la porte.', 'Il a tout avalé !'], q: 'Qui ramasse les radis ?', r: 'le petit rat', w: ['le chat', 'madame Dumas'] }],
  },
  'on-om': {
    Y: 'don fon jon lon mon non pon ron son ton von pom chon', W: 'mouton melon lion avion pont savon montre rond ronde chaton violon salon monte pompon trompe', D: 'mouton melon montre savon',
    S: ['Le mouton est sur le pont.', 'Mon melon est rond.', 'Le lion a un violon.', 'Simon a vu un avion.', 'Le chaton joue sur mon lit.', 'Le savon est dans la salle.'],
    T: [
      { t: ['Le mouton monte sur le pont.', 'Un lion arrive.', '« Un lion ! » dit le mouton.', 'Le lion adore les melons. Ouf !'], q: 'Qu’est-ce que le lion adore ?', r: 'les melons', w: ['les moutons', 'les savons'] },
      { t: ['Où est le violon de Simon ?', 'Sous le lit ? Non.', 'Sur le piano ? Non.', 'Le violon est dans la malle.', 'Simon joue !'], q: 'Où est le violon ?', r: 'dans la malle', w: ['sous le lit', 'sur le piano'] }],
  },
  b: {
    Y: 'ba bi bo bu bé be bou bon bal bol bra bri', W: 'robe robot bol bus balle bulle botte table bébé bouche arbre bonbon ballon bouton bonjour ombre tombe', D: 'bol robe balle ballon',
    S: ['Le robot est sur la table.', 'Le bébé a une balle.', 'Lola a une jolie robe.', 'Où est la botte de Malo ?', 'Mon ballon est sous la table.', 'Bonjour, petit robot !'],
    T: [
      { t: ['Le robot est sur la table.', 'Il avale une bulle, une balle, un bol !', 'Boum ! Le robot est tombé.', 'Le bébé rit.'], q: 'Qui rit ?', r: 'le bébé', w: ['le robot', 'Papa'] },
      { t: ['La souris a vu le chat.', 'Où est l’abri ?', 'Sous la porte ? Sous la table ?', 'La souris file sous la botte.', 'Bravo, petite souris !'], q: 'Où file la souris ?', r: 'sous la botte', w: ['sous la porte', 'sous la table'] }],
  },
  'an-am': {
    Y: 'ban chan dan fan jan lan man pan ran san tan van bran lam jam cham', W: 'maman danse jambe lampe chambre pantalon tambour plante branche ruban dimanche chante tante panda sans devant', D: 'maman lampe ruban danse',
    S: ['Maman danse dans la chambre.', 'Le panda est sur la branche.', 'Dimanche, on chante.', 'La lampe est devant la porte.', 'Tante Lili a un ruban.', 'Mon pantalon a un trou à la jambe.'],
    T: [
      { t: ['Dimanche, Maman chante.', 'Papa tape sur un tambour.', 'Tante Julie danse.', 'Et le bébé ?', 'Il dort !'], q: 'Qui tape sur un tambour ?', r: 'Papa', w: ['Maman', 'le bébé'] },
      { t: ['Le petit panda est sur la branche.', 'Il a mal à la jambe.', 'Maman panda arrive.', 'Le petit panda monte sur son dos.'], q: 'Où le petit panda a-t-il mal ?', r: 'à la jambe', w: ['à la bouche', 'à la joue'] }],
  },
  'c-k-qu': {
    Y: 'ca co cu cou con can cla cra ki ko ka que qui qua coq', W: 'canard sac coq lac école carotte cube cabane koala camion cochon cartable moustique masque casque quatre crabe clou copine kilo', D: 'sac école cube koala',
    S: ['Le canard est dans la barque.', 'Qui a mon sac ?', 'Le cochon croque une carotte.', 'Le coq est sur la cabane.', 'Un crabe court sur le sable.', 'Ma copine a un masque de cochon.'],
    T: [
      { t: ['Le cochon arrive à l’école.', 'Dans son cartable, il a quatre carottes, un cube et une couronne.', '« J’adore les carottes ! » dit le cochon.', 'Croque, croque, croque !'], q: 'Où sont les carottes ?', r: 'dans le cartable', w: ['dans la barque', 'dans la cabane'] },
      { t: ['Un moustique pique le coq.', '« Cocorico ! » crie le coq.', 'Il court dans la cour.', 'Plouf ! Il tombe dans la mare.'], q: 'Où tombe le coq ?', r: 'dans la mare', w: ['dans le sac', 'dans la cabane'] }],
  },
  'g-gu': {
    Y: 'ga go gou gan gon gla gra gro gri gué gui gue gal gar', W: 'gare gant gomme guitare bague vague légume tigre grand grande gris kangourou langue goutte regarde glisse grotte virgule', D: 'gare gomme guitare légume',
    S: ['Le tigre joue de la guitare.', 'Regarde la grande vague !', 'Mon gant est gris.', 'Le kangourou glisse dans la grotte.', 'Papi a un gros légume.', 'La bague est sous la gomme.'],
    T: [
      { t: ['Un tigre gris joue de la guitare à la gare.', 'On écoute le tigre.', 'Qui danse avec lui ?', 'Un grand kangourou !'], q: 'Où joue le tigre ?', r: 'à la gare', w: ['à l’école', 'dans la grotte'] },
      { t: ['Où est le gant de Lola ?', 'Dans son sac ? Non, il y a une gomme et une bague.', 'Sous le banc ? Non.', 'Regarde !', 'Le gros chat dort sur le gant !'], q: 'Où est le gant ?', r: 'sous le gros chat', w: ['dans le sac', 'sous le banc'] }],
  },
  'e-ouvert': {
    Y: 'lè mè rè tê bê vè chè fê pê el er ec mer sel', W: 'mère père frère fête forêt tête rêve chèvre crêpe fenêtre règle élève rivière flèche elle belle verte lettre veste mer sel trompette', D: 'mère fête chèvre mer',
    S: ['Ma mère prépare une crêpe.', 'La chèvre regarde par la fenêtre.', 'Elle cherche sa veste verte.', 'L’escargot traverse la forêt.', 'Mon frère rêve de la mer.', 'L’élève a perdu sa règle.'],
    T: [
      { t: ['Il y a une fête dans la forêt.', 'La chèvre joue de la trompette.', 'Le merle siffle.', 'L’escargot arrive très tard.', 'La fête est terminée !'], q: 'Qui arrive très tard ?', r: 'l’escargot', w: ['la chèvre', 'le merle'] },
      { t: ['Adèle rêve à la fenêtre.', 'Dans son rêve, elle est sur la mer.', 'Une grande vague arrive !', '« Adèle, ton père te cherche ! »', 'Adèle rit : elle est toute sèche.'], q: 'Dans son rêve, où est Adèle ?', r: 'sur la mer', w: ['dans la forêt', 'près de la rivière'] }],
  },
  'oi': {
    Y: 'boi choi doi foi joi loi moi noi poi roi soi toi voi troi', W: 'moi toi roi noir noire trois froid toit poire étoile voiture poisson boire bois voir voilà pourquoi armoire soir boîte miroir mouchoir', D: 'moi roi étoile voiture',
    S: ['Le roi a trois poires.', 'Le poisson noir a froid.', 'Le soir, je vois une étoile.', 'La voiture est sous le toit.', 'Pourquoi ris-tu devant le miroir ?', 'Voilà ta boîte et mon mouchoir.'],
    T: [
      { t: ['Le roi a froid.', 'Il regarde dans l’armoire : un miroir, trois mouchoirs, une poire.', 'Voilà une boîte noire.', 'Dans la boîte, le roi trouve son écharpe !'], q: 'Que trouve le roi dans la boîte noire ?', r: 'son écharpe', w: ['une poire', 'un miroir'] },
      { t: ['Le soir, Éloi ouvre la fenêtre.', 'Il voit une, deux, trois étoiles.', '« Bonsoir, les étoiles ! »', 'Et toi, le soir, que vois-tu ?'], q: 'Que voit Éloi par la fenêtre ?', r: 'trois étoiles', w: ['trois voitures', 'un poisson'] }],
  },
  'eu-oeu': {
    Y: 'beu deu feu jeu leu meu neu peu reu veu fleu bleu pleu vœu', W: 'feu jeu bleu bleue deux peur sœur cœur œuf beurre fleur neuf peu couleur docteur seul seule jeudi tracteur cheveux meuble', D: 'feu jeu bleu fleur',
    S: ['Ma sœur a peur du feu.', 'Le tracteur est bleu.', 'Il pleut sur les fleurs.', 'Le docteur écoute mon cœur.', 'Jeudi, je joue à deux jeux.', 'Le beurre est sur le meuble.'],
    T: [
      { t: ['Jeudi, il pleut.', 'Ma sœur et moi, on joue à un jeu.', 'Je cache un œuf. Ma sœur cherche.', 'L’œuf est sous la fleur bleue !'], q: 'Où est l’œuf ?', r: 'sous la fleur bleue', w: ['sous le meuble', 'sous le beurre'] },
      { t: ['Le tracteur bleu ne roule plus.', '« Docteur, écoute son cœur ! » dit ma petite sœur.', 'Le docteur rit.', '« Un tracteur a un moteur, pas un cœur ! »'], q: 'Qu’est-ce qui ne roule plus ?', r: 'le tracteur', w: ['la voiture', 'le vélo'] }],
  },
  'b-ou-d': {
    Y: 'ba da bi di bo do bu du bé dé bon don ban dan boi doi bra dra dri bri', W: 'bidon début bord salade robe domino bol dame balle radis bébé malade debout barbe balade doudou', D: 'bidon salade robe domino',
    S: ['Le robot a une drôle de barbe.', 'La dame a une robe de bal.', 'Domino a une balle dure.', 'Bébé boude dans le lit.', 'Le bol est sur le bord de la table.', 'La balade dure deux jours.'],
    T: [
      { t: ['Adèle a un ballon.', 'Boum ! Le ballon tombe dans le bois.', 'Adèle cherche sous une branche.', '« Te voilà, ballon ! » dit Adèle.'], q: 'Où tombe le ballon ?', r: 'dans le bois', w: ['dans la boue', 'sur le bord'] },
      { t: ['Le robot a deux bras et une barbe.', 'Il danse debout sur le bord du bol.', 'Badaboum ! Le robot tombe dans la soupe.', '« Quelle bonne idée ! » dit le robot.'], q: 'Où danse le robot ?', r: 'sur le bord du bol', w: ['dans la soupe', 'sur la table'] },
      { t: ['Le bébé a un doudou.', 'Le doudou tombe du lit.', 'Bidou le chat le ramasse.', 'Le bébé rit : il a son doudou.'], q: 'Qui ramasse le doudou ?', r: 'Bidou', w: ['le bébé', 'la dame'] }],
  },
  'z-s-y': {
    Y: 'za zi zo zu zé zou zè ose ase ise use ésé zon zeu zoi', W: 'rose valise chemise musée musique cuisine trésor usine vase cousine douze onze zéro zèbre lézard gazelle fusée framboise surprise stylo pyjama', D: 'zéro valise musée stylo',
    S: ['Le zèbre a un pyjama.', 'Ma cousine pose sa valise.', 'Le lézard dort sur le gazon.', 'La fusée est rose.', 'Zoé cache un trésor dans la cuisine.', 'La gazelle visite le musée.'],
    T: [
      { t: ['Zoé prépare sa valise.', 'Elle pose un pyjama et une chemise.', '« Et ton stylo ? » dit sa cousine.', 'Zoé pose aussi son stylo rose.', 'La valise est fermée !'], q: 'De quelle couleur est le stylo de Zoé ?', r: 'rose', w: ['bleu', 'noir'] },
      { t: ['Zoé visite le musée avec sa cousine.', 'Elle regarde un vase bizarre.', 'Dans le vase, il y a une surprise.', 'C’est un petit lézard rusé !'], q: 'Qui est dans le vase ?', r: 'un lézard', w: ['une gazelle', 'un zèbre'] }],
  },
  'in-im-un': {
    Y: 'bin chin din fin jin lin min pin rin sin tin vin tim sim brun', W: 'lapin sapin matin jardin lundi chemin cousin poussin moulin dessin timbre simple requin malin grimpe brun chacun quinze', D: 'lapin matin jardin sapin',
    S: ['Le lapin est dans le jardin.', 'Lundi matin, Robin grimpe sur le mur.', 'Mon cousin a un dessin de requin.', 'Le poussin est sur le chemin.', 'Martin a quinze timbres.', 'Le moulin est derrière le jardin.'],
    T: [
      { t: ['Lundi matin, un lapin arrive dans le jardin.', 'Il croque une carotte.', '« Lapin, c’est le jardin de Martin ! » dit le poussin malin.', 'Le lapin file sous le sapin.'], q: 'Où file le lapin ?', r: 'sous le sapin', w: ['dans le moulin', 'sur le chemin'] },
      { t: ['Robin a quinze timbres.', 'Il y a un timbre avec un requin.', 'Il y a un timbre avec un moulin.', 'Son cousin lui donne un joli timbre : un lapin !'], q: 'Qui donne un timbre à Robin ?', r: 'son cousin', w: ['son père', 'sa sœur'] }],
  },
  'ain-ein': {
    Y: 'bain cain lain main pain rain tain vain grain train plein frein rein tein', W: 'pain main mains bain copain copains demain train grain grains plein peinture frein faim poulain terrain peint', D: 'pain main train demain',
    S: ['Demain, le train part à midi.', 'Mon copain a de la peinture sur les mains.', 'Le poulain a faim.', 'Il y a des grains sur le pain.', 'Le bain est plein de mousse.', 'Romain a un frein à son vélo.'],
    T: [
      { t: ['Romain est dans le train.', 'Il a faim.', 'Son copain Robin a du pain.', 'Il coupe le pain : un bout pour Romain, un bout pour lui.', 'Quel bon copain !'], q: 'Qui a du pain ?', r: 'Robin', w: ['Martin', 'Lina'] },
      { t: ['Demain, c’est la fête de l’école.', 'On peint un grand train.', 'Lina a de la peinture plein les mains !', 'Vite, un bain !'], q: 'Qu’est-ce qu’on peint ?', r: 'un train', w: ['un poulain', 'un copain'] }],
  },
  'au-eau': {
    Y: 'bau chau fau gau jau mau pau sau tau beau peau teau veau deau', W: 'bateau chapeau gâteau manteau couteau eau seau oiseau cadeau château tableau marteau jaune gauche chaud chaude autre auto épaule chaussette dinosaure', D: 'bateau jaune gâteau manteau',
    S: ['L’oiseau est sur le bateau.', 'Le gâteau est trop chaud.', 'Paul a un beau manteau jaune.', 'Le dinosaure cache un cadeau.', 'Il y a de l’eau dans le seau.', 'À gauche du château, il y a un arbre.'],
    T: [
      { t: ['Le dinosaure prépare un gâteau.', 'Le gâteau est chaud, trop chaud !', 'Il pose le gâteau au bord de l’eau.', 'Un oiseau avale tout le gâteau !'], q: 'Qui avale le gâteau ?', r: 'l’oiseau', w: ['le dinosaure', 'le veau'] },
      { t: ['Paul lave son bateau avec un seau d’eau.', 'Il y a de l’eau sur son chapeau, sur son manteau, dans ses chaussettes !', 'Le bateau est propre, et Paul aussi.'], q: 'Que lave Paul ?', r: 'son bateau', w: ['son chapeau', 'son manteau'] }],
  },
  'en-em': {
    Y: 'den fen len men pen sen ten ven tren pren tem ren sem rem', W: 'vent dent enfant enfants serpent content tente vendredi temps lent parents ensemble trente attend prend pense menton entre printemps moment', D: 'vendredi tente ensemble trente',
    S: ['Le serpent a mal aux dents.', 'Vendredi, on part avec la tente.', 'Le vent entre dans la chambre.', 'Clément attend le printemps.', 'Mes parents ont une grande tente.', 'Trente enfants font une ronde dans la cour.'],
    T: [
      { t: ['Le petit serpent est content : il a une dent, une seule.', 'Vendredi, il croque une pomme.', 'La dent tombe !', '« Elle est pour la petite souris », dit sa maman.'], q: 'Quand la dent tombe-t-elle ?', r: 'vendredi', w: ['lundi', 'dimanche'] },
      { t: ['Clément et sa sœur ont monté une tente.', 'Le vent souffle, la tente tremble…', 'Elle s’envole dans le jardin !', 'Clément attrape la tente. Quel vent !'], q: 'Qui attrape la tente ?', r: 'Clément', w: ['sa sœur', 'sa maman'] }],
  },
  'ai-ei-h': {
    Y: 'bai fai lai mai pai rai sai vai nei rei lei ha hé hi ho', W: 'mai lait maison chaise balai semaine fontaine aime reine treize seize baleine haricot heure hiver histoire herbe hibou hérisson homme huit', D: 'maison chaise reine semaine',
    S: ['La reine aime le lait.', 'Le hibou habite près de la maison.', 'Le hérisson dort tout l’hiver.', 'La reine lit une histoire.', 'Il y a treize haricots sur la chaise.', 'La baleine a un petit : le baleineau.'],
    T: [
      { t: ['Le hérisson cherche une maison pour l’hiver.', '« Dans mon arbre ? » dit le hibou. C’est trop haut.', '« Dans la fontaine ? » dit le canard. L’eau est trop froide !', 'Le hérisson trouve un tas de bois et d’herbe. Parfait !'], q: 'Où est la maison du hérisson ?', r: 'dans le tas de bois', w: ['dans l’arbre', 'dans la fontaine'] },
      { t: ['À huit heures, la reine est dans son lit.', 'Le roi lit une histoire de baleine.', 'La reine dort déjà.', 'Et le roi ? Il lit l’histoire tout seul : il aime trop les baleines !'], q: 'Qui dort ?', r: 'la reine', w: ['le roi', 'la maîtresse'] }],
  },
  'c-cedille': {
    Y: 'ce ci cé cè cein cer cir cy ça ço çu çon çoi ceau cen', W: 'cerise citron cinéma cinq merci ici voici glace place trace pouce garçon leçon balançoire ciel cirque façade glaçon avance pinceau', D: 'merci cinéma garçon glace',
    S: ['Voici cinq cerises.', 'Le garçon avance vers la balançoire.', 'Merci pour le pinceau.', 'Alice aime la glace au citron.', 'Lucie trace cinq cercles.', 'Le glaçon fond dans mon verre.'],
    T: [
      { t: ['Aujourd’hui, Alice va au cirque avec Lucie.', 'Voici un garçon qui avance sur un fil !', 'Il lance cinq citrons et ne tombe pas.', '« Bravo ! » dit Lucie.'], q: 'Combien de citrons le garçon lance-t-il ?', r: 'cinq', w: ['deux', 'cent'] },
      { t: ['En décembre, il y a de la glace sur la place.', 'Un garçon avance, il glisse… et le voici par terre !', 'Alice lui tend la main.', '« Merci, Alice ! »'], q: 'Qui aide le garçon ?', r: 'Alice', w: ['Lucie', 'Cédric'] }],
  },
  'g-ge': {
    Y: 'ge gi gé gè geo gea geon gen gir ger gei gein age ige ouge', W: 'girafe rouge nuage orage orange plage page image singe neige mange nage pigeon bougie fromage village sage large géant genou éponge', D: 'girafe rouge plage image',
    S: ['La girafe mange une orange.', 'Le singe nage près de la plage.', 'Le pigeon a un fromage.', 'Il neige sur le village.', 'Le géant a mal au genou.', 'Gina tourne la page : quelle belle image !'],
    T: [
      { t: ['Georges est un géant très sage.', 'Il habite tout en haut, dans les nuages.', 'Quand il secoue son manteau, il neige sur le village.', '« Merci, géant ! » dit la girafe. Elle adore la neige.'], q: 'Que se passe-t-il quand le géant secoue son manteau ?', r: 'Il neige.', w: ['Il pleut.', 'Il y a de l’orage.'] },
      { t: ['C’est l’anniversaire de la girafe.', 'Le singe apporte un gâteau au fromage.', 'Le pigeon allume les bougies.', 'La girafe se penche, elle souffle. Bravo !'], q: 'Qui allume les bougies ?', r: 'le pigeon', w: ['le singe', 'la girafe'] }],
  },
  'er-ez-et': {
    Y: 'nez chez sez lez tez vez let quet ret bet met chet jet', W: 'manger jouer danser sauter nez chez assez panier papier cahier escalier boulanger pompier rocher premier dernier bonnet jouet robinet bouquet poulet', D: 'jouer nez papier panier',
    S: ['Pose ton bonnet et ton jouet.', 'Le pompier monte l’escalier.', 'Vous pouvez jouer dans le jardin.', 'Le boulanger remplit son panier.', 'Le premier jouet est pour toi.', 'Il faut fermer le robinet.'],
    T: [
      { t: ['Le boulanger a le nez blanc.', 'Il a préparé un panier de biscuits.', 'Le pompier monte l’escalier.', '« Entrez, entrez ! Vous voulez goûter ? »', 'En une minute, le panier est vide.'], q: 'Qui a préparé les biscuits ?', r: 'le boulanger', w: ['le pompier', 'le jardinier'] },
      { t: ['C’est l’heure de se coucher.', 'Zoé ne veut pas poser son jouet.', '« Papa, tu peux me raconter une histoire ? Et chercher mon bonnet ? Et me gratter le nez ? »', 'Papa ne répond pas : il dort déjà !'], q: 'Qui dort ?', r: 'Papa', w: ['Zoé', 'le chat'] }],
  },
  'gn': {
    Y: 'gna gne gni gno gné gnon gneau gnan gnet gnoi bagne ligne signe rogne vigne', W: 'montagne champignon cygne peigne cigogne agneau ligne signe araignée campagne gagner mignon mignonne compagnon baignoire poignet vigne', D: 'montagne agneau ligne champignon',
    S: ['L’agneau est dans la montagne.', 'Le cygne nage près de la cigogne.', 'L’araignée tisse sa toile.', 'Il y a un champignon dans la vigne.', 'Papa peigne ma sœur dans la baignoire.', 'Mon équipe a gagné !'],
    T: [
      { t: ['À la montagne, l’agneau cherche un compagnon.', 'Le cygne nage. La cigogne s’envole.', '« Veux-tu jouer avec moi ? » dit l’araignée.', 'L’agneau est content : il a gagné une amie !'], q: 'Qui joue avec l’agneau ?', r: 'l’araignée', w: ['le cygne', 'la cigogne'] },
      { t: ['Samedi, on va à la campagne.', 'Mon père cherche des champignons.', 'Ma sœur regarde une araignée.', 'Moi, je tombe dans la boue. Vite, à la baignoire !'], q: 'Qui cherche des champignons ?', r: 'mon père', w: ['ma sœur', 'mon frère'] }],
  },
  'ill': {
    Y: 'bille fille quille nille pille rille tille vrille chille billon pillon rillon sillon tillon trille', W: 'fille bille papillon chenille famille myrtille vanille juillet gorille quille brille coquille pastille gentille habille', D: 'fille bille famille papillon',
    S: ['La fille joue aux billes.', 'La fille s’habille.', 'Camille aime la glace à la vanille.', 'Le papillon vole en juillet.', 'Le gorille croque des myrtilles.', 'En juillet, je ramasse des coquilles.'],
    T: [
      { t: ['Dans une famille de chenilles, Camille est la plus petite.', 'Elle croque des plantes, puis elle ne bouge plus.', 'En juillet, tout a changé.', 'Camille est un joli papillon !'], q: 'Que devient Camille ?', r: 'un papillon', w: ['une coquille', 'une fille'] },
      { t: ['En juillet, les filles jouent aux quilles.', 'Camille lance une grosse bille.', 'Toutes les quilles tombent !', '« Quelle championne ! » dit sa famille.'], q: 'Que lance Camille ?', r: 'une bille', w: ['une quille', 'une myrtille'] }],
  },
  'ail-eil-euil': {
    Y: 'bail mail rail tail vail leil teil veil reil reuil teuil fouil nouil touil', W: 'travail portail soleil réveil abeille oreille bouteille feuille écureuil fauteuil grenouille citrouille paille médaille nouille œil', D: 'soleil travail feuille abeille',
    S: ['L’écureuil dort dans le fauteuil.', 'La grenouille a une nouille sur l’oreille.', 'L’abeille vole au soleil.', 'Le réveil sonne : au travail !', 'La bouteille est devant le portail.', 'Mireille a gagné une médaille.'],
    T: [
      { t: ['Le soleil se lève.', 'L’abeille se réveille : au travail !', 'La grenouille se frotte l’oreille.', 'L’écureuil ouvre un œil. « Chut ! Je dors encore. »'], q: 'Qui se met au travail ?', r: 'l’abeille', w: ['la grenouille', 'l’écureuil'] },
      { t: ['Dans son fauteuil, Papi sommeille.', 'Une citrouille arrive devant le portail.', 'Elle a deux oreilles et une médaille !', 'C’est Mireille, déguisée pour la fête.'], q: 'Qui est dans la citrouille ?', r: 'Mireille', w: ['Papi', 'une grenouille'] }],
  },
  'ien-oin-ph': {
    Y: 'bien chien lien rien tien coin foin loin poin soin pha phi pho phé', W: 'chien bien rien mien combien loin coin point foin moins besoin éléphant phare dauphin photo téléphone pharmacien musicien', D: 'chien loin photo dauphin',
    S: ['Le chien dort dans le foin.', 'Le dauphin est loin du phare.', 'L’éléphant va chez le pharmacien.', 'Le musicien a un téléphone.', 'Combien de chiens vois-tu sur la photo ?', 'Il n’y a rien dans ce coin.'],
    T: [
      { t: ['L’éléphant téléphone à son copain le dauphin.', '« Viens me voir ! »', '« Je ne peux pas, tu habites trop loin ! »', '« Alors regarde bien au coin du phare… »', 'L’éléphant est là, avec son chien !'], q: 'Où est l’éléphant ?', r: 'au coin du phare', w: ['dans le foin', 'chez le pharmacien'] },
      { t: ['Le musicien a perdu son chien.', 'Est-il loin ? Est-il dans le foin ?', 'Le musicien joue trois notes.', '« Ouaf ! » Le chien arrive : il dormait dans un coin.'], q: 'Où dormait le chien ?', r: 'dans un coin', w: ['dans le foin', 'près du phare'] }],
  },
  'y-x-w-tion': {
    Y: 'ation ition otion nation yeu yau yon oya uya axi exi oxi wa wi wou', W: 'crayon tuyau voyage joyeux yaourt yeux taxi saxophone boxe wagon kiwi addition natation attention récréation émotion opération', D: 'taxi kiwi crayon addition',
    S: ['Attention, le wagon est plein !', 'Félix fait une addition avec son crayon.', 'Le taxi part en voyage.', 'Ferme les yeux et goûte le kiwi.', 'À la récréation, Roxane joue du saxophone.', 'Je mange mon yaourt à la récréation.'],
    T: [
      { t: ['À la récréation, Roxane dessine un wagon.', 'Dans le wagon, il y a un kiwi, un taxi et un saxophone.', '« Attention au départ ! » dit la maîtresse.', 'Tout le monde monte : le voyage commence.'], q: 'Que dessine Roxane ?', r: 'un wagon', w: ['un tuyau', 'un crayon'] },
      { t: ['Félix aime la natation.', 'Dans l’eau, il ouvre les yeux.', 'Il voit un wagon, un tuyau… et un taxi !', '« Attention, dit sa sœur, tu rêves dans ton bain ! »'], q: 'Où est Félix ?', r: 'dans son bain', w: ['dans un taxi', 'dans un wagon'] }],
  },
};
for (const k of Object.keys(L)) for (const f of ['Y', 'W', 'D']) if (!Array.isArray(L[k][f])) L[k][f] = [...new Set(L[k][f].split(' ').filter(Boolean))];
/** the only names of the texts */
const NAMES = ['Lola', 'Léa', 'Lila', 'Lili', 'Ali', 'Élio', 'Sami', 'Mila', 'Rémi', 'Mimi', 'Émile', 'Lou', 'Julie', 'Malo', 'Minou', 'Nina', 'Noé', 'Timéo', 'Simon', 'Adèle', 'Éloi', 'Zoé', 'Robin', 'Martin', 'Romain', 'Lina', 'Paul', 'Clément', 'Alice', 'Lucie', 'Cédric', 'Gina', 'Georges', 'Camille', 'Mireille', 'Roxane', 'Félix'];
/** words the rules of the parser read wrongly, with their right reading */
const PARSES = {
  kim: 'k:k i:i m:m', doigt: 'd:d oi:oi g:_ t:_', doigts: 'd:d oi:oi g:_ t:_ s:_', œufs: 'œu:eu f:_ s:_', œuf: 'œu:eu f:f', comptine: 'c:k om:on p:_ t:t i:i n:n e:_', comptines: 'c:k om:on p:_ t:t i:i n:n e:_ s:_',
  zip: 'z:z i:i p:p', yaourt: 'y:y a:a ou:ou r:r t:t', as: 'a:a s:_', es: 'e:è s:_', yanis: 'y:y a:a n:n i:i s:s', marius: 'm:m a:a r:r i:i u:u s:s', lopez: 'l:l o:o p:p e:è z:z',
  ennuie: 'en:an n:n u:u i:i e:_', dessus: 'd:d e:e ss:s u:u s:_', dessous: 'd:d e:e ss:s ou:ou s:_', cerf: 'c:s e:è r:r f:_', pays: 'p:p ay:èy s:_', tournevis: 't:t ou:ou r:r n:n e:e v:v i:i s:s',
  coquilles: 'c:k o:o qu:k ill:iy e:_ s:_', quilles: 'qu:k ill:iy e:_ s:_', igloo: 'i:i g:g l:l oo:ou', oignon: 'oi:o gn:gn on:on',
  // from the native review of the readers (2026-12-21)
  'mars': 'm:m a:a r:r s:s', 'sud': 's:s u:u d:d', 'gaz': 'g:g a:a z:z', 'vis': 'v:v i:i s:s', 'iris': 'i:i r:r i:i s:s', 'tennis': 't:t e:è nn:n i:i s:s', 'autobus': 'au:o t:t o:o b:b u:u s:s', 'cactus': 'c:k a:a c:k t:t u:u s:s', 'hélas': 'h:_ é:é l:l a:a s:s', 'fils': 'f:f i:i l:_ s:s', 'fusil': 'f:f u:u s:z i:i l:_', 'outil': 'ou:ou t:t i:i l:_', 'sourcil': 's:s ou:ou r:r c:s i:i l:_', 'cap': 'c:k a:a p:p', 'slip': 's:s l:l i:i p:p', 'net': 'n:n e:è t:t', 'hier': 'h:_ i:i e:è r:r', 'fier': 'f:f i:i e:è r:r', 'super': 's:s u:u p:p e:è r:r', 'enfer': 'en:an f:f e:è r:r', 'amer': 'a:a m:m e:è r:r', 'donc': 'd:d on:on c:k', 'tabac': 't:t a:a b:b a:a c:_', 'porc': 'p:p o:o r:r c:_', 'estomac': 'e:è s:s t:t o:o m:m a:a c:_', 'parasol': 'p:p a:a r:r a:a s:s o:o l:l', 'deuxième': 'd:d eu:eu x:z i:i è:è m:m e:_', 'sixième': 's:s i:i x:z i:i è:è m:m e:_', 'dixième': 'd:d i:i x:z i:i è:è m:m e:_', 'soixante': 's:s oi:oi x:s an:an t:t e:_', 'sept': 's:s e:è p:_ t:t', 'compte': 'c:k om:on p:_ t:t e:_', 'compter': 'c:k om:on p:_ t:t er:é', 'ville': 'v:v i:i ll:l e:_', 'mille': 'm:m i:i ll:l e:_', 'client': 'c:k l:l i:i en:an t:_', 'moyen': 'm:m oy:oiy en:in', 'automne': 'au:o t:t o:o m:_ n:n e:_', 'inès': 'i:i n:n è:è s:s', 'karim': 'k:k a:a r:r i:i m:m', 'david': 'd:d a:a v:v i:i d:d',
  piscine: 'p:p i:i sc:s i:i n:n e:_', scie: 'sc:s i:i e:_', coccinelle: 'c:k o:o c:k c:s i:i n:n e:è ll:l e:_', 'rhinocéros': 'r:r h:_ i:i n:n o:o c:s é:é r:r o:o s:s', 'accordéon': 'a:a cc:k o:o r:r d:d é:é on:on', 'télévision': 't:t é:é l:l é:é v:v i:i s:z i:i on:on', chacun: 'ch:ch a:a c:k un:un',
  'maïs': 'm:m a:a ï:i s:s', tournesol: 't:t ou:ou r:r n:n e:e s:s o:o l:l', 'béquilles': 'b:b é:é qu:k ill:iy e:_ s:_', jonquille: 'j:j on:on qu:k ill:iy e:_',
  coquillage: 'c:k o:o qu:k ill:iy a:a g:j e:_', 'cuillère': 'c:k u:u ill:iy è:è r:r e:_', kayak: 'k:k a:a y:y a:a k:k',
  quille: 'qu:k ill:iy e:_', juillet: 'j:j u:u ill:iy et:è', coquille: 'c:k o:o qu:k ill:iy e:_', 'béquille': 'b:b é:é qu:k ill:iy e:_',
  'félix': 'f:f é:é l:l i:i x:ks', os: 'o:o s:s' };
/** plural verbs whose -ent is not heard */
const ENT = ['dansent', 'chantent', 'jouent', 'tombent', 'bavardent', 'crient', 'déguisent', 'dessinent', 'disent', 'dorment', 'envolent', 'grimpent', 'lavent', 'nagent', 'parlent', 'picorent', 'sautent', 'vivent', 'volent', 'montent', 'cachent', 'courent'];
module.exports = { SONS: L, NAMES, PARSES, ENT };

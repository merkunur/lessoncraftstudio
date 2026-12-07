'use strict';
/**
 * Notes pour l'enseignant, français, mathématiques, CP (Daily Teaching System, Stage F). Écrites à partir de ce que les
 * fiches françaises de chaque leçon IMPRIMENT (out/units/author-fr-math-a.md) et de la progression de
 * docs/daily-teaching-system/year/YEAR-ADAPT.fr.math.md (programme de 2024) : nombres jusqu'à 100, signes +, − et =,
 * calcul en ligne et addition posée, heures entières, monnaie, problèmes parties-tout. Ce n'est pas une traduction des
 * notes anglaises.
 */
module.exports = {
  loc: 'fr',
  points: {
    // ── Les nombres jusqu'à 10 : ajouter et retirer ──────────────────────────────────────────────────────────────
    '1:number-of-the-day': {
      title: "Le nombre du jour de 11 à 19 (lancement du rituel)",
      objective: "Les élèves montrent un même nombre de 11 à 19 de plusieurs façons (en lettres, en dizaines et unités, dans deux boîtes de dix, sur la droite graduée jusqu'à 20, avant et après) et mettent en place le rituel quotidien du nombre du jour.",
      note: {
        mistake: "Les élèves remplissent chaque case comme un exercice séparé et ne voient pas que c'est toujours le même nombre. Dans les boîtes de dix, ils remplissent la première à moitié et étalent le reste dans la seconde ; dans « dizaines et unités », ils écrivent 1 et 6 sans voir que ce 1 vaut dix.",
        words: "Faites dire le nombre à voix haute, puis demandez dans chaque case : « Où est notre nombre ici ? » Pour les boîtes de dix : « Remplis d'abord une boîte entière : c'est la dizaine. Combien d'unités en plus ? » Ensuite, chaque matin, quelques minutes suffisent : on écrit le nombre du jour au tableau et la classe le montre de toutes les façons qu'elle connaît.",
        watch: "Repérez qui remplit d'abord une boîte de dix entière et qui s'appuie sur les autres cases pour remplir la suivante. Le nombre en lettres est la case la plus difficile : acceptez qu'il soit recopié sur la bande des nombres affichée. Pour le rituel, gardez d'abord des nombres jusqu'à 20, puis suivez la progression de la classe au-delà.",
      },
    },
    '1:fluency-within-20': {
      title: "Calcul mental : lancement du rituel quotidien",
      objective: "Les élèves calculent mentalement des additions et des soustractions jusqu'à 10 et écrivent le résultat, puis pratiquent chaque jour quelques minutes de calcul mental.",
      note: {
        mistake: "Les élèves recomptent tout sur leurs doigts depuis un, même pour 5 + 1 ou 4 + 4, et se trompent d'un. Dans les soustractions, ils ajoutent par habitude.",
        words: "« Ce calcul, tu le connais déjà ? Un double ? Un de plus ? » Faites dire la stratégie, pas seulement le résultat : « Cinq et un, c'est le nombre d'après : six. » Lisez le signe avant de calculer : « Plus ou moins ? » Pour le rituel, gardez quelques calculs chaque jour, sur l'ardoise ou au procédé La Martinière.",
        watch: "Notez ceux qui répondent vite et juste aux doubles, aux « un de plus » et aux compléments à 10 : ce sont les faits à installer en premier. Celui qui recompte tout reprend avec les doigts et les constellations. Gardez une trace des faits qui résistent pour les reprendre au rituel.",
      },
    },
    '1:number-line-placement': {
      title: "La droite graduée de 0 à 10",
      objective: "Les élèves lisent le nombre indiqué par une flèche sur une demi-droite graduée de 0 à 10 et retrouvent le point d'un nombre donné.",
      note: {
        mistake: "Les élèves comptent les traits à partir de 1 au lieu de 0, et trouvent un nombre de trop. D'autres comptent les espaces entre les traits et se décalent d'un.",
        words: "« La droite commence à 0. Mets ton doigt sur 0. Chaque trait, c'est un de plus. » Comptez ensemble en sautant de trait en trait : « zéro, un, deux… » Faites le lien avec la bande numérique : « Sur la bande, les nombres sont dans des cases ; sur la droite, ils sont sur des traits. »",
        watch: "Repérez les réponses fausses d'un : l'élève a commencé à 1 ou compté les espaces. Faites-lui poser le doigt sur 0 avant chaque flèche. Celui qui place un nombre sans compter depuis 0 (« sept, c'est juste avant huit ») est prêt pour une droite qui ne montre pas tous les nombres.",
      },
    },
    '1:add-within-10-models#nombres-jusqu-a-10': {
      title: "Ajouter : réunir deux collections, le signe +",
      objective: "Les élèves réunissent deux collections (images, dominos, grille de deux couleurs), écrivent combien il y en a en tout jusqu'à 10 et lisent l'addition avec les signes + et =.",
      note: {
        mistake: "Les élèves comptent le premier groupe, repartent de un pour le second et écrivent ce deuxième nombre comme total. Avec les dominos, ils recomptent tous les points sans s'appuyer sur la constellation qu'ils reconnaissent.",
        words: "« Combien ici ? Combien là ? Combien en tout ? » Encouragez le surcomptage : « Je vois cinq, je garde cinq dans ma tête : six, sept, huit. » Lisez l'addition de la fiche : « Cinq plus trois égale huit : cinq et trois, ça fait huit. » Expliquez le mot de la consigne : « La somme, c'est le résultat d'une addition. »",
        watch: "Observez qui surcompte à partir du plus grand nombre et qui recompte tout. Le signe + s'introduit ici, en même temps que le sens de l'addition : lisez-le « plus » chaque fois qu'il apparaît, et le signe = « égale, ça fait autant que ». Celui qui réussit peut inventer une addition pour un domino qu'on lui montre.",
      },
    },
    '1:subtract-cross-out': {
      title: "Retirer : barrer et soustraire",
      objective: "Les élèves observent des images dont certaines sont barrées, comptent celles qui restent et écrivent combien il en reste, jusqu'à 10.",
      note: {
        mistake: "Les élèves comptent toutes les images, barrées ou non, et réécrivent le nombre de départ. D'autres écrivent le nombre d'images barrées au lieu de celles qui restent.",
        words: "« Les images barrées sont parties. Compte celles qui sont encore là. » Racontez l'action : « Il y avait huit oiseaux, trois se sont envolés. Combien en reste-t-il ? » Lisez l'opération : « Huit moins trois égale cinq. »",
        watch: "Regardez quelles images l'élève touche en comptant. Celui qui compte les barrées rejoue la scène avec des jetons qu'il retire de la table. Celui qui répond sans tout recompter (« huit, sept, six, cinq » en reculant) est prêt à écrire l'opération lui-même.",
      },
    },
    '1:write-the-equation': {
      title: "Écrire l'opération : choisir entre + et −",
      objective: "Les élèves observent une scène où l'on ajoute ou retire des objets, choisissent entre + et − et écrivent l'opération qui la raconte, jusqu'à 10.",
      note: {
        mistake: "Les élèves écrivent les nombres dans l'ordre où ils les voient sans se demander si l'on ajoute ou si l'on retire. Ils mettent le signe = au début ou oublient d'écrire le résultat.",
        words: "« Que se passe-t-il dans l'image ? Il en arrive, ou il en part ? » Puis : « Il en arrive : on écrit plus. Il en part : on écrit moins. Le signe égale veut dire : ça fait autant que. » Faites raconter la scène avant d'écrire.",
        watch: "Écoutez l'élève raconter la scène. Celui qui sait la jouer avec des jetons mais écrit le mauvais signe a besoin du lien entre l'action et le signe, pas de plus de comptage. Sur la fiche la plus difficile, l'élève choisit lui-même le signe : réservez-la à ceux qui racontent juste.",
      },
    },
    '1:make-10#nombres-jusqu-a-10': {
      title: "Faire 10 : les compléments à 10",
      objective: "Les élèves trouvent combien il faut ajouter à un nombre pour faire 10 et repèrent, dans un labyrinthe, les paires de nombres qui font 10.",
      note: {
        mistake: "Les élèves connaissent cinq et cinq, neuf et un, mais recomptent depuis un pour les autres paires. Dans le labyrinthe, ils marchent sur une pierre dont la somme fait 9 ou 11 parce qu'ils ont calculé trop vite.",
        words: "« Six, combien pour aller à dix ? » Sur la grille de dix : « Six cases pleines. Combien de cases vides ? » Faites réciter les compléments comme une comptine : « un et neuf, deux et huit, trois et sept… » Pour le labyrinthe : « Avant d'avancer, vérifie que la pierre fait bien dix. »",
        watch: "Notez qui répond en regardant les cases vides, sans recompter les pleines. Les compléments à 10 sont la clé de tout le calcul de l'année : reprenez-les au rituel jusqu'à ce qu'ils soient sus par cœur. Celui qui réussit peut chercher les paires qui font 10 dans une liste de nombres.",
      },
    },
    '1:word-problems#nombres-jusqu-a-10': {
      title: "Problèmes en images : ajouter, retirer",
      objective: "Les élèves écoutent ou lisent une petite histoire illustrée où l'on ajoute ou retire des objets, et écrivent la réponse jusqu'à 10.",
      note: {
        mistake: "Les élèves ajoutent les deux nombres de l'histoire quoi qu'elle raconte, ou cherchent un seul mot (« plus ») pour choisir l'opération. Ils répondent avant d'avoir compris ce qui se passe.",
        words: "En début de CP, lisez chaque histoire à voix haute, deux fois. Demandez : « Que se passe-t-il ? Il en arrive ou il en part ? » Faites redire l'histoire avant d'écrire un nombre, puis : « Écris l'opération qui raconte l'histoire, à côté de l'image. » La fiche n'a qu'une case pour la réponse.",
        watch: "Écoutez la reformulation. Celui qui joue l'histoire avec des jetons mais se trompe d'opération a besoin du lien entre l'action et le signe. Celui qui réussit peut raconter à son tour une histoire pour une opération donnée.",
      },
    },

    // ── Se repérer dans l'espace, reconnaître les figures planes ─────────────────────────────────────────────────
    'K:position-words': {
      title: "Sur, sous, à côté, dedans, dehors",
      objective: "Les élèves lisent le mot de position de chaque carte (sur, sous, à côté de, dans) et entourent l'image qui se trouve à cet endroit par rapport à la boîte ou à la grande forme.",
      note: {
        mistake: "Les élèves confondent « sur » et « au-dessus de », « sous » et « devant ». Ils entourent l'image la plus visible au lieu de lire la position demandée sur la carte.",
        words: "Jouez d'abord en vrai avec une boîte et une petite peluche : « Mets-la sur la boîte. Sous la boîte. À côté de la boîte. Dans la boîte. » Faites dire la phrase complète : « Le chat est sous la boîte. » Sur la fiche, lisez le mot en capitales avec les élèves.",
        watch: "Observez qui lit le mot avant de chercher. L'élève qui hésite rejoue la position avec la boîte. Celui qui réussit peut donner un ordre de position à un camarade, qui le réalise.",
      },
    },
    'K:position-words#espace-figures-planes': {
      title: "Gauche, droite, haut, milieu, bas",
      objective: "Les élèves entourent les images placées à gauche d'une ligne, puis celles de la rangée du milieu.",
      note: {
        mistake: "Les élèves confondent la gauche et la droite, surtout quand ils se tournent vers un camarade. « Le milieu » est pris pour « au centre de la page » plutôt que pour la rangée du milieu.",
        words: "Donnez un repère sur le corps : la main qui écrit, une gommette ou un bracelet. « Lève la main gauche. Ce qui est du côté de cette main est à gauche de la ligne. » Pour les rangées : « En haut, au milieu, en bas : montre la rangée du milieu avec ton doigt. »",
        watch: "Vérifiez chaque élève à l'oral : « Montre ce qui est à gauche. » Celui qui se trompe garde son repère sur la table pendant la fiche. La gauche et la droite d'une personne en face sont une difficulté de plus : gardez-la pour plus tard.",
      },
    },
    '1:shape-attributes': {
      title: "Reconnaître et nommer les figures planes",
      objective: "Les élèves entourent toutes les figures qui portent vraiment le nom écrit (carré, rectangle, triangle, cercle), même tournées ou allongées, puis écrivent le nom de chaque figure à l'aide d'un encadré.",
      note: {
        mistake: "Les élèves rejettent un triangle posé sur une pointe ou un carré tourné (« c'est un losange »), et acceptent une figure qui ressemble sans avoir les bonnes propriétés. Ils pensent qu'un carré ne peut pas être aussi un rectangle.",
        words: "« Qu'est-ce qui fait qu'un triangle est un triangle ? Trois côtés droits, trois sommets. » Tournez une figure en papier : « Est-ce qu'elle a changé ? » Pour l'encadré : « Un même nom peut servir plusieurs fois : il y a peut-être plusieurs rectangles. »",
        watch: "Écoutez les justifications. L'élève qui dit « parce que ça ressemble » se fie à l'image ; celui qui compte les côtés utilise une règle. Pour le carré tourné, faites vérifier les côtés avec une bande de papier ; celui qui réussit peut trier des figures découpées en justifiant.",
      },
    },
    '1:shape-attributes#espace-figures-planes': {
      title: "Décrire une figure : sommets et côtés",
      objective: "Les élèves lisent des devinettes qui décrivent une figure par ses côtés et ses sommets, et entourent le nom de la figure.",
      note: {
        mistake: "Les élèves répondent au premier indice (« quatre côtés ») sans lire la suite, et choisissent rectangle pour un carré ou l'inverse. Ils confondent « sommet » et « côté ».",
        words: "Donnez les mots avec le geste : « Un côté, c'est un trait droit : suis-le du doigt. Un sommet, c'est un coin, là où deux côtés se rencontrent : pose ton doigt dessus. » Demandez : « As-tu lu tous les indices ? Quelle figure les respecte tous ? »",
        watch: "Lisez la première devinette ensemble et faites barrer les figures qui ne conviennent pas au fur et à mesure des indices. Celui qui réussit peut écrire une devinette pour un camarade, avec les mots « côté » et « sommet ».",
      },
    },

    // ── Les nombres jusqu'à 20 : la dizaine ──────────────────────────────────────────────────────────────────────
    'K:teen-numbers': {
      title: "Dix et encore quelques-uns",
      objective: "Les élèves entourent un paquet de 10 dans une collection, écrivent combien il en reste en plus et écrivent le nombre, puis complètent des schémas « dix et combien ? » jusqu'à 19.",
      note: {
        mistake: "Les élèves comptent tout un par un et ne voient pas le paquet de dix. Ils écrivent 31 pour treize (le 3 entendu d'abord), et onze, douze, treize, quatorze, quinze, seize ne disent pas leur dizaine, contrairement à dix-sept.",
        words: "« Entoure dix. Combien en plus ? Dix et trois, ça s'appelle treize, et ça s'écrit 1 puis 3 : une dizaine et trois unités. » Comparez avec dix-sept : « Dix-sept, on entend dix et sept. Treize, on ne l'entend pas : il faut le savoir. »",
        watch: "Repérez qui entoure dix avant de compter le reste. Celui qui inverse les chiffres groupe dix jetons dans un gobelet et pose les autres à côté, dans le même ordre que l'écriture. Celui qui réussit les schémas sans compter est prêt pour les deux grilles de dix.",
      },
    },
    'K:teen-numbers#nombres-jusqu-a-20': {
      title: "Les nombres jusqu'à 20 sur deux grilles de dix",
      objective: "Les élèves lisent des quantités jusqu'à 20 sur deux grilles de dix, écrivent le nombre et complètent l'égalité, puis dessinent un nombre en remplissant d'abord la première grille.",
      note: {
        mistake: "Les élèves recomptent la grille pleine au lieu de dire « dix ». En dessinant, ils répartissent les points entre les deux grilles au lieu de remplir la première.",
        words: "« Une grille pleine, c'est dix : pas besoin de recompter. Dix, et encore quatre : quatorze. » Lisez l'égalité : « Dix plus quatre égale quatorze. » Pour dessiner : « D'abord on remplit toute la première grille, ensuite on continue dans la deuxième. »",
        watch: "Écoutez qui dit « dix » d'un coup pour la grille pleine. Celui qui recompte pose de vrais jetons sur deux grilles en papier. Celui qui réussit peut dire combien il manque pour arriver à vingt.",
      },
    },
    'K:count-how-many#nombres-jusqu-a-20': {
      title: "Compter et écrire de 11 à 20",
      objective: "Les élèves dénombrent des collections de 11 à 20 images et écrivent combien il y en a en tout.",
      note: {
        mistake: "Avec plus de dix images, les élèves perdent le fil, en comptent une deux fois ou en oublient. Ils écrivent 61 pour seize ou 71 pour dix-sept.",
        words: "« Marque chaque image comptée. Fais d'abord un paquet de dix : entoure-le. Dix, et encore… » Pour écrire : « Une dizaine, je l'écris 1. Ensuite j'écris les unités. »",
        watch: "Observez qui fait un paquet de dix et qui compte tout d'un trait. Celui qui inverse les chiffres compare avec la bande numérique affichée. Celui qui réussit peut comparer deux collections de 11 à 20.",
      },
    },
    'K:numeral-formation#nombres-jusqu-a-20': {
      title: "Écrire les nombres de 11 à 20",
      objective: "Les élèves repassent les nombres de 11 à 20 en partant du point orange et en suivant les flèches, en écrivant toujours la dizaine avant les unités.",
      note: {
        mistake: "Les élèves écrivent le chiffre des unités en premier parce qu'ils l'entendent dans le nom (« dix-sept » donne parfois 71), ou tracent les chiffres dans le mauvais sens. Ils serrent ou écartent les deux chiffres au point d'en faire deux nombres.",
        words: "« On écrit comme on lit : de gauche à droite. D'abord la dizaine, le 1, puis les unités. » Rappelez le point de départ de chaque chiffre : « Où commence le 7 ? Au point orange. » Faites dire le nombre à voix haute pendant le tracé.",
        watch: "Regardez l'ordre dans lequel l'élève trace les deux chiffres. Celui qui commence par les unités écrit à côté de la bande numérique. Celui qui écrit seul et dans l'ordre les nombres de 11 à 20 peut écrire les nombres dictés.",
      },
    },
    '1:tens-and-ones': {
      title: "Une dizaine et des unités : de 11 à 19",
      objective: "Les élèves regardent une barre de dix et des unités, écrivent combien il y a d'unités puis le nombre, de 11 à 19.",
      note: {
        mistake: "Les élèves comptent les petits carrés de la barre un par un au lieu de dire « une dizaine ». Ils écrivent le nombre d'unités seul, sans le 1 de la dizaine.",
        words: "« Cette barre, c'est une dizaine : dix unités collées ensemble. » Faites le lien avec les cubes emboîtables : « Dix cubes, je les emboîte, j'ai une barre. » Demandez : « Une dizaine et six unités, c'est quel nombre ? Seize. »",
        watch: "Vérifiez qui dit « une dizaine » sans recompter la barre. Celui qui recompte fabrique lui-même la barre avec dix cubes. Celui qui réussit est prêt pour le tableau de numération jusqu'à 99.",
      },
    },
    'K:count-forward-missing#nombres-jusqu-a-20': {
      title: "Les nombres manquants jusqu'à 20",
      objective: "Les élèves comptent le long d'une bande numérique jusqu'à 20 et écrivent les nombres qui manquent.",
      note: {
        mistake: "Les élèves repartent de un pour chaque trou. Ils écrivent les nombres de 11 à 16 en inversant les chiffres, et après 19 certains écrivent « 110 ».",
        words: "« Pars du nombre juste avant le trou. Qu'est-ce qui vient après quatorze ? » Faites remarquer la régularité : « De 11 à 19, le premier chiffre reste 1 et le deuxième avance : 1, 2, 3… Après 19 vient 20. »",
        watch: "Repérez qui repart de un. Celui qui inverse les chiffres compare avec la bande affichée. Celui qui complète sans hésiter peut compléter une bande qui recule.",
      },
    },
    '1:number-line-placement#nombres-jusqu-a-20': {
      title: "La droite graduée jusqu'à 30",
      objective: "Les élèves lisent le nombre indiqué par une flèche sur une droite graduée où seuls 0, 10 et 20 sont écrits, puis sur une droite de 0 à 30.",
      note: {
        mistake: "Quand seuls 0, 10 et 20 sont écrits, les élèves recomptent tout depuis 0 et se trompent. Ils comptent les espaces au lieu des traits, ou partent de 10 en comptant 10 comme « un ».",
        words: "« Cherche le repère le plus proche : 10. À partir de 10, avance : onze, douze, treize. » Ou en reculant : « La flèche est juste avant 20 : c'est dix-neuf. » Rappelez : « Chaque trait vaut un. »",
        watch: "Notez qui part du repère le plus proche. Celui qui recompte tout depuis 0 garde la bonne réponse mais perd du temps : montrez-lui le repère 10. Celui qui lit la flèche juste avant 20 ou 30 sans compter est prêt pour la droite vide.",
      },
    },
    '1:number-words': {
      title: "Les nombres en lettres jusqu'à 20",
      objective: "Les élèves lisent un nombre écrit en chiffres et entourent ou relient le mot qui lui correspond, jusqu'à 20.",
      note: {
        mistake: "Les élèves confondent les mots qui se ressemblent : douze et deux, treize et trois, quatorze et quatre, seize et six. Pour dix-sept, dix-huit, dix-neuf, ils cherchent un seul mot.",
        words: "« Douze, treize, quatorze : ils finissent par -ze. Deux, trois, quatre, ce sont les unités. » Lisez les mots composés en montrant le trait d'union : « Dix-huit : dix, et huit, attachés par un petit trait. »",
        watch: "Repérez les paires que l'élève confond. Faites un mémory chiffres-mots avec ces paires-là seulement. Celui qui réussit peut écrire en lettres les nombres de 1 à 10 et quelques nombres jusqu'à 20.",
      },
    },
    '1:ordinal-numbers': {
      title: "Les nombres ordinaux : premier, deuxième, troisième…",
      objective: "Les élèves comptent depuis le drapeau et écrivent ou relient le rang de chaque image (premier, deuxième, 3e…) dans une file.",
      note: {
        mistake: "Les élèves comptent depuis le mauvais bout de la file au lieu de partir du drapeau. Ils confondent « trois » et « troisième », et écrivent « 2ème » ou « 1e » au lieu de « 2e » et « 1er ».",
        words: "« Cherche le drapeau : c'est là que la file commence. » « Trois, c'est combien ; troisième, c'est lequel. » Montrez l'écriture : « 1er pour premier, puis 2e, 3e, 4e… » Rangez la classe et faites dire son rang à chacun, jusqu'au vingtième.",
        watch: "Observez où l'élève pose le doigt avant de compter. Les fiches s'arrêtent au huitième (au dixième sur la plus difficile) : prolongez à l'oral avec le rang de la classe jusqu'au vingtième. Celui qui réussit peut dire quel rang vient juste après ou juste avant.",
      },
    },

    // ── Calculer jusqu'à 20 ──────────────────────────────────────────────────────────────────────────────────────
    '1:doubles-halves': {
      title: "Doubles et moitiés",
      objective: "Les élèves trouvent le double d'une collection jusqu'à 14 et partagent une collection en deux parts égales jusqu'à 12.",
      note: {
        mistake: "Les élèves ajoutent un au lieu de doubler, ou recomptent tout depuis un. Pour la moitié, ils font deux parts inégales ou écrivent le nombre total.",
        words: "« Le double de quatre, c'est quatre et encore quatre : huit. » Faites réciter les doubles comme une comptine : « un et un, deux ; deux et deux, quatre… » Pour la moitié : « On partage en deux parts pareilles. La moitié de huit, c'est quatre, parce que quatre et quatre font huit. »",
        watch: "Notez qui connaît les doubles par cœur et qui recompte. Les doubles sont à apprendre par cœur : reprenez-les chaque jour au rituel. Celui qui fait le lien « la moitié de huit, c'est quatre, car le double de quatre est huit » a compris les deux sens.",
      },
    },
    '1:near-doubles': {
      title: "Les presque-doubles",
      objective: "Les élèves utilisent un double connu pour calculer une addition voisine (6 + 7 = 6 + 6 + 1), en écrivant le double puis en ajoutant un.",
      note: {
        mistake: "Les élèves ne reconnaissent pas le double caché et recomptent depuis un. D'autres trouvent le double mais oublient d'ajouter un, ou ajoutent deux.",
        words: "« Six et sept : ce sont presque des jumeaux. Quel double connais-tu ? Six et six, douze. Sept, c'est un de plus que six : douze et un, treize. » Faites dire la stratégie à voix haute pour chaque calcul.",
        watch: "Écoutez l'élève expliquer son calcul. Celui qui ne trouve pas le double reprend avec deux tours de cubes presque égales. Celui qui choisit aussi « sept et sept moins un » a compris qu'on peut partir de l'un ou de l'autre.",
      },
    },
    '1:count-on-back-hops': {
      title: "Avancer et reculer sur la droite graduée",
      objective: "Les élèves partent d'un point de la droite graduée, font des sauts en avant ou en arrière et écrivent le nombre où ils arrivent, jusqu'à 20.",
      note: {
        mistake: "Les élèves comptent le point de départ comme premier saut et arrivent un nombre trop loin ou trop court. En reculant, ils avancent par habitude.",
        words: "« Pose ton doigt sur le point. On ne compte pas là où on est : on compte les sauts. Un saut, deux sauts, trois sauts. » Avant de commencer : « On avance ou on recule ? » Jouez au sol sur une grande droite graduée : on saute vraiment.",
        watch: "Repérez les erreurs d'un : l'élève a compté le point de départ. Faites-lui dessiner chaque saut comme un petit pont. Celui qui réussit peut dire l'opération correspondant à ses sauts (« 8 + 3 = 11 »).",
      },
    },
    'K:number-bonds-20': {
      title: "Les compléments à 20",
      objective: "Les élèves trouvent la partie qui manque dans des schémas dont le tout est 20 et l'écrivent dans le rond en pointillés.",
      note: {
        mistake: "Les élèves ajoutent les deux nombres visibles et trouvent plus de 20. D'autres n'enlèvent que les unités : quand une partie est 14, ils écrivent 16 (vingt moins quatre) au lieu de 6.",
        words: "« Le tout, c'est vingt. Une partie, c'est quatorze. Combien manque-t-il pour aller à vingt ? » Appuyez-vous sur les compléments à 10 : « Quatorze, c'est dix et quatre. Quatre et six font dix. Il manque six. » Montrez-le sur deux grilles de dix.",
        watch: "Repérez les réponses qui dépassent 20 : l'élève a additionné. Celui qui s'appuie sur les compléments à 10 a fait le lien ; celui qui recompte reprend avec deux grilles de dix et des jetons.",
      },
    },
    '1:add-three-addends': {
      title: "Additionner trois nombres",
      objective: "Les élèves additionnent trois groupes ou trois nombres en commençant par deux nombres faciles à ajouter, en cherchant d'abord ceux qui font 10.",
      note: {
        mistake: "Les élèves additionnent les deux premiers nombres, écrivent ce résultat et oublient le troisième. Ou ils recomptent tout depuis un sans utiliser un double ou un complément à 10.",
        words: "« Trois nombres. Lesquels sont faciles à ajouter d'abord ? Vois-tu un dix ? un double ? » Montrez qu'on peut choisir l'ordre : « 4 + 3 + 6 : j'ajoute d'abord 4 et 6, ça fait 10. Et 3 de plus, 13. »",
        watch: "Regardez qui cherche une paire facile avant de calculer. Demandez à un élève quels nombres il a ajoutés en premier et pourquoi : la raison compte plus que la vitesse. Celui qui oublie le troisième nombre barre chaque nombre utilisé.",
      },
    },

    // ── Les tables d'addition et la soustraction ─────────────────────────────────────────────────────────────────
    '1:fluency-within-20#tables-addition': {
      title: "D'abord jusqu'à la dizaine",
      objective: "Les élèves calculent une addition qui dépasse 10 en passant par la dizaine (8 + 5 = 8 + 2 + 3) et complètent les cases de chaque étape.",
      note: {
        mistake: "Les élèves décomposent le deuxième nombre au hasard au lieu de prendre ce qui manque pour aller à 10. Ils arrivent à 10 et oublient de faire le deuxième saut.",
        words: "« Huit, combien pour aller à dix ? Deux. Cinq, c'est deux et trois. Huit et deux, dix. Dix et trois, treize. » Montrez-le sur deux grilles de dix : on remplit la première, le reste va dans la deuxième.",
        watch: "Vérifiez que les compléments à 10 sont sus : sans eux, cette stratégie est impossible. Celui qui hésite reprend avec deux grilles de dix et des jetons. Celui qui réussit peut expliquer son calcul sans écrire les étapes.",
      },
    },
    '1:fact-families': {
      title: "Familles d'opérations et maisons des nombres",
      objective: "Les élèves utilisent les trois nombres du toit pour écrire les quatre opérations d'une même famille (deux additions, deux soustractions), jusqu'à 10.",
      note: {
        mistake: "Les élèves écrivent une soustraction avec le plus petit nombre en premier (3 − 7) ou utilisent un nombre qui n'est pas sur le toit. Ils pensent que 3 + 5 et 5 + 3 sont deux faits différents à apprendre.",
        words: "« Le plus grand nombre du toit, c'est le tout. Les deux autres sont les parties. » « Partie plus partie égale le tout. Le tout moins une partie égale l'autre partie. » Montrez avec des jetons de deux couleurs qu'on peut lire la même collection de quatre façons.",
        watch: "Repérez les soustractions qui commencent par une partie : l'élève n'a pas trouvé le tout. Faites-lui entourer le plus grand nombre du toit avant d'écrire. Celui qui réussit peut fabriquer une maison pour trois nombres donnés.",
      },
    },
    '1:fact-families#tables-addition': {
      title: "Soustraire en pensant à l'addition",
      objective: "Les élèves trouvent le nombre manquant d'une famille, l'écrivent dans le cercle vide et dans les deux calculs, et utilisent une addition connue pour soustraire.",
      note: {
        mistake: "Les élèves recomptent en reculant pour chaque soustraction et se trompent d'un, au lieu d'utiliser l'addition qu'ils connaissent. Ils écrivent un nombre différent dans le cercle et dans les deux calculs.",
        words: "« Douze moins cinq. Cinq plus combien font douze ? Sept. Alors douze moins cinq, c'est sept. » Faites dire : « Pour soustraire, je pense à l'addition. » Vérifiez que le même nombre est écrit aux trois endroits.",
        watch: "Écoutez si l'élève cherche « combien pour aller à… ». Celui qui recule en comptant n'est pas faux, mais plus lent et plus fragile : proposez-lui la question de l'addition à chaque calcul. Celui qui réussit peut vérifier une soustraction par une addition.",
      },
    },
    '1:missing-number-equations': {
      title: "Le nombre manquant",
      objective: "Les élèves trouvent le nombre qui manque dans une égalité (3 + □ = 8) ou pour atteindre un total donné, jusqu'à 10.",
      note: {
        mistake: "Les élèves additionnent les deux nombres visibles (3 + 8 = 11) et écrivent le résultat dans la case. Ils lisent l'égalité comme une consigne « calcule » sans voir où est le trou.",
        words: "« Trois plus combien égale huit ? » Faites lire l'égalité en entier avec le mot « combien » à la place de la case. Montrez sur la grille de dix : « Trois cases pleines. Combien en ajouter pour en avoir huit ? »",
        watch: "Repérez les réponses plus grandes que le total : l'élève a additionné. Celui qui se trompe joue avec un gobelet qui cache des jetons. Celui qui réussit peut vérifier sa réponse en relisant l'égalité complète.",
      },
    },
    '1:true-false-equations': {
      title: "Vrai ou faux ? Le signe =",
      objective: "Les élèves décident si une égalité est vraie ou fausse et entourent la coche ou la croix, y compris quand le calcul est à droite du signe =.",
      note: {
        mistake: "Les élèves pensent que = veut dire « le résultat vient après » : ils trouvent 8 = 5 + 3 faux, ou 5 + 3 = 8 + 1 vrai parce que 5 + 3 font bien 8. Ils ne calculent qu'un côté.",
        words: "« Le signe égale veut dire : ce qui est à gauche vaut autant que ce qui est à droite. Calcule les deux côtés. Est-ce pareil ? » Montrez-le avec une balance : les deux plateaux doivent être en équilibre.",
        watch: "Repérez qui calcule les deux côtés. Les égalités écrites à l'envers (8 = 5 + 3) montrent qui a compris le signe =. Celui qui réussit peut écrire une égalité vraie avec un calcul de chaque côté.",
      },
    },
    'K:fact-fluency-colour-code': {
      title: "Coloriage magique : additions et soustractions",
      objective: "Les élèves calculent l'addition ou la soustraction écrite dans chaque partie d'un dessin et la colorient selon le code des résultats.",
      note: {
        mistake: "Les élèves colorient d'après ce que le dessin devrait être, ou calculent une addition à la place d'une soustraction parce qu'ils ne lisent pas le signe. Ils confondent deux résultats voisins dans le code.",
        words: "« Lis le signe d'abord : plus ou moins ? Calcule. Cherche le résultat dans le code. » Proposez d'écrire le résultat en petit dans la partie avant de colorier.",
        watch: "Le dessin se corrige d'un coup d'œil : une partie de la mauvaise couleur montre un calcul faux. Reprenez ce calcul-là avec l'élève. Repérez les élèves qui ne lisent pas le signe : c'est souvent dans la fiche des soustractions.",
      },
    },
    '1:number-walls': {
      title: "Les pyramides de nombres",
      objective: "Les élèves complètent des pyramides où chaque brique est la somme des deux briques du dessous, sans dépasser 10, puis retrouvent une brique du bas qui manque.",
      note: {
        mistake: "Les élèves additionnent deux briques qui ne sont pas juste en dessous, ou recopient un nombre au lieu d'additionner. Pour la brique du bas qui manque, ils additionnent au lieu de chercher le complément.",
        words: "« Chaque brique est posée sur deux briques. Elle vaut ces deux briques ensemble. » Pour la brique manquante : « Celle du dessus vaut sept. Celle d'à côté vaut trois. Combien pour faire sept ? »",
        watch: "Faites montrer du doigt les deux briques utilisées pour chaque calcul. La brique du bas manquante est la question difficile : elle demande de soustraire ou de chercher un complément. Celui qui réussit peut fabriquer une pyramide pour un camarade.",
      },
    },

    // ── Mesurer des longueurs, lire l'heure ──────────────────────────────────────────────────────────────────────
    '1:measure-length-units': {
      title: "Du plus court au plus long",
      objective: "Les élèves mesurent trois objets en comptant les carreaux de chacun et les numérotent de 1 (le plus court) à 3 (le plus long).",
      note: {
        mistake: "Les élèves rangent d'après l'aspect ou d'après l'endroit où finit l'objet, sans compter les carreaux. Ils comptent un carreau à moitié couvert, ou oublient le premier carreau.",
        words: "« Compte les carreaux de chaque objet. Le nombre le plus petit, c'est l'objet le plus court. » Demandez : « Où commence l'objet ? Où finit-il ? »",
        watch: "Vérifiez que l'élève écrit ou dit le nombre de carreaux avant de numéroter. Celui qui range à l'œil compare ensuite avec ses mesures. Celui qui réussit peut dire de combien de carreaux l'un est plus long que l'autre.",
      },
    },
    '1:measure-length-units#longueurs-et-heures': {
      title: "Mesurer sans trou ni chevauchement",
      objective: "Les élèves mesurent des objets carreau par carreau et décident si des trombones posés bout à bout mesurent bien un ruban, en entourant l'erreur quand il y en a une.",
      note: {
        mistake: "Les élèves comptent les trombones même quand ils laissent un trou ou se chevauchent, ou quand le premier ne part pas du bout du ruban. Ils pensent que le nombre suffit, quelle que soit la façon de poser l'unité.",
        words: "« Pour mesurer, les trombones se touchent, sans trou et sans monter l'un sur l'autre, d'un bout du ruban à l'autre. » Faites mesurer en vrai une table avec des trombones mal posés, puis bien posés : « Pourquoi ne trouve-t-on pas pareil ? »",
        watch: "Écoutez l'élève expliquer l'erreur qu'il a entourée : trou, chevauchement ou départ mal placé. Celui qui ne voit pas d'erreur mesure en vrai avec de vrais trombones. Celui qui réussit est prêt pour la règle graduée.",
      },
    },
    '2:measure-with-ruler': {
      title: "Mesurer avec la règle graduée",
      objective: "Les élèves lisent la longueur d'objets placés contre une règle graduée, chaque objet partant de 0, et écrivent sa longueur.",
      note: {
        mistake: "Les élèves lisent le nombre où commence l'objet ou comptent les traits à partir de 1. Hors de la fiche, ils placent la règle au bord du plastique et non à la graduation 0.",
        words: "« L'objet commence au 0. Regarde où il finit : lis le nombre. » Avec une vraie règle : « Mets le 0 au bout de l'objet. Pas le bord de la règle : le trait du 0. » Précisez l'unité : « La fiche dit des unités ; sur ta règle d'écolier, chaque grand intervalle est un centimètre. »",
        watch: "La fiche imprime une règle en « unités », pas en centimètres : faites ensuite mesurer de vrais objets avec une règle d'écolier et écrire « cm ». Vérifiez où l'élève place le 0. Celui qui réussit peut tracer un segment d'une longueur donnée.",
      },
    },
    '1:time-read': {
      title: "Lire l'heure : les heures entières",
      objective: "Les élèves lisent l'heure entière indiquée par une horloge à aiguilles et entourent l'heure qui correspond (« 3 h »).",
      note: {
        mistake: "Les élèves confondent la petite et la grande aiguille et lisent l'heure avec la grande. Quand la grande aiguille est sur 12, certains lisent « 12 h ».",
        words: "« La petite aiguille montre l'heure. La grande aiguille sur le 12 veut dire : heure pile. » Lisez : « La petite aiguille est sur 3, la grande sur 12 : il est 3 heures, on écrit 3 h. » Gardez une grande horloge à aiguilles dans la classe et faites lire l'heure aux moments de la journée.",
        watch: "Demandez à chaque élève de montrer la petite aiguille avant de lire. Celui qui les confond colorie la petite aiguille en rouge sur une horloge en carton. Les demi-heures (« 8 h 30 ») viennent au CE1 : restez sur les heures entières.",
      },
    },
    '1:time-set-hands': {
      title: "Placer les aiguilles : les heures entières",
      objective: "Les élèves lisent une heure entière sur une étiquette et dessinent la petite et la grande aiguille sur l'horloge.",
      note: {
        mistake: "Les élèves dessinent deux aiguilles de même longueur, ou mettent la grande aiguille sur l'heure et la petite sur 12. Certains dessinent l'aiguille vers le chiffre sans partir du centre.",
        words: "« La petite aiguille, courte, va vers l'heure. La grande, longue, va sur le 12. Les deux partent du centre. » Faites d'abord placer les aiguilles d'une horloge en carton, puis dessiner.",
        watch: "Vérifiez la longueur des deux aiguilles sur le dessin. Celui qui les inverse dit à voix haute « petite pour l'heure » en dessinant. Celui qui réussit peut placer l'heure de la récréation ou de la cantine.",
      },
    },

    // ── Les nombres jusqu'à 100 ──────────────────────────────────────────────────────────────────────────────────
    '1:tens-and-ones#nombres-jusqu-a-100': {
      title: "Compter les dizaines de 10 à 90",
      objective: "Les élèves comptent des barres de dix, écrivent combien il y a de dizaines puis le nombre, de 10 à 90.",
      note: {
        mistake: "Les élèves comptent les barres « un, deux, trois » et écrivent 3 au lieu de 30. Ils ne relient pas trois dizaines au mot « trente ».",
        words: "« Une dizaine, dix ; deux dizaines, vingt ; trois dizaines, trente. » Comptez les barres de dix en dix en les touchant. Pour 70, 80, 90, insistez sur les mots français : « soixante-dix, quatre-vingts, quatre-vingt-dix : on ne les entend pas comme sept, huit, neuf dizaines. »",
        watch: "Écoutez qui compte de dix en dix. Repérez les élèves qui butent sur soixante-dix, quatre-vingts, quatre-vingt-dix : reprenez-les avec des barres et le tableau de numération. Celui qui réussit est prêt pour dizaines et unités ensemble.",
      },
    },
    '1:tens-and-ones#nombres-jusqu-a-100-2': {
      title: "Dizaines et unités",
      objective: "Les élèves comptent les dizaines et les unités d'une représentation en blocs, écrivent le nombre jusqu'à 99 et entourent les blocs qui montrent un nombre donné.",
      note: {
        mistake: "Les élèves écrivent les chiffres dans l'ordre où ils les comptent (unités puis dizaines), ou écrivent 304 pour trente-quatre. Ils prennent les blocs où les chiffres sont inversés (43 pour 34).",
        words: "« Combien de dizaines ? Combien d'unités ? Dans le tableau de numération, les dizaines à gauche, les unités à droite. » Pour 34 : « Trois dizaines, quatre unités : trente-quatre. » Et pour les blocs : « Le 3 de 34 compte des dizaines : il faut trois barres. »",
        watch: "Repérez les inversions et les écritures comme 304. Celui qui se trompe range ses blocs dans un tableau de numération dessiné. Les nombres de 70 à 99 sont les plus difficiles à l'oral : « soixante-dix-sept » s'écrit parfois 6017 ; reprenez-les à part.",
      },
    },
    '1:hundreds-chart': {
      title: "Le tableau des nombres jusqu'à 50",
      objective: "Les élèves retrouvent et écrivent les nombres qui manquent dans un tableau des nombres jusqu'à 50.",
      note: {
        mistake: "Les élèves recomptent depuis 1 pour chaque case vide. Au bout d'une ligne, ils ne savent pas où va le nombre suivant (après 19, 20 en fin de ligne, puis 21 au début de la suivante).",
        words: "« Dans une ligne, chaque case avance de un. Dans une colonne, chaque case avance de dix. » Faites lire une colonne : « 3, 13, 23, 33 : qu'est-ce qui change ? Qu'est-ce qui ne change pas ? »",
        watch: "Notez qui utilise la case du dessus ou de gauche au lieu de recompter. Celui qui recompte suit la ligne avec le doigt. Celui qui remplit une case à partir de sa voisine du dessus a vu la régularité des colonnes.",
      },
    },
    '1:hundreds-chart#nombres-jusqu-a-100': {
      title: "Le tableau des nombres jusqu'à 99",
      objective: "Les élèves complètent un tableau des nombres jusqu'à 99, puis des morceaux du tableau de 0 à 99 (+1 à droite, −1 à gauche, +10 en bas, −10 en haut).",
      note: {
        mistake: "Dans les morceaux, les élèves ajoutent 1 en descendant et 10 en allant à droite. Ils se perdent quand un morceau franchit une dizaine (après 39, 40).",
        words: "« À droite, un de plus. À gauche, un de moins. En bas, dix de plus. En haut, dix de moins. » Affichez ces quatre flèches au tableau. Demandez : « La case sous 47, c'est 48 ou 57 ? Pourquoi ? »",
        watch: "Repérez qui confond les directions : faites-lui dessiner les flèches au bord du morceau. Les nombres de 70 à 99 se lisent mal à l'oral : faites lire les colonnes à voix haute. Celui qui réussit est prêt pour « 10 de plus, 10 de moins » sans tableau.",
      },
    },
    '1:skip-counting': {
      title: "Compter de 10 en 10, de 5 en 5, de 2 en 2",
      objective: "Les élèves écrivent les nombres qui manquent dans des suites de 10 en 10 jusqu'à 100, de 5 en 5, et de 2 en 2 jusqu'à 40.",
      note: {
        mistake: "Les élèves reviennent à compter de un en un au milieu de la suite, ou comptent de 2 en 2 en commençant au mauvais nombre. De 10 en 10, ils bloquent à soixante-dix et quatre-vingt-dix.",
        words: "Récitez en chœur en frappant : « dix, vingt, trente… » Montrez la régularité dans le tableau des nombres : « De 10 en 10, on descend la colonne. De 5 en 5, les nombres finissent par 5 ou par 0. De 2 en 2, on saute une case. »",
        watch: "Écoutez les comptines à l'oral avant la fiche : celui qui bute à soixante-dix reprend avec les barres de dix. Celui qui récite de 2 en 2 sans hésiter peut compter des paires de chaussures ou de mains de 2 en 2.",
      },
    },
    '1:number-words#nombres-jusqu-a-100': {
      title: "Les nombres en lettres jusqu'à 100",
      objective: "Les élèves lisent un nombre écrit en chiffres et entourent le mot qui lui correspond, pour les dizaines de 10 à 100 et pour les nombres jusqu'à 50.",
      note: {
        mistake: "Les élèves confondent trente et treize, quarante et quatorze, soixante et seize. Ils oublient le « et » de vingt-et-un ou le mettent partout (« vingt-et-deux »).",
        words: "« Trente, quarante, cinquante : les dizaines finissent par -ante. » Montrez que « et » ne vient qu'avec un : « vingt-et-un, trente-et-un, mais vingt-deux, trente-deux. » Lisez les mots avec les traits d'union comme sur la fiche.",
        watch: "Repérez les paires que l'élève confond (trente/treize) et faites un mémory avec elles. Gardez au mur la liste des dizaines en lettres. Celui qui réussit peut lire en lettres des nombres jusqu'à 50 dans un livre de calcul ou un calendrier.",
      },
    },
    '1:compare-order-two-digit': {
      title: "Comparer et ranger les nombres à deux chiffres",
      objective: "Les élèves comparent deux nombres jusqu'à 99 en entourant le bon signe (<, = ou >), et rangent trois nombres du plus petit au plus grand.",
      note: {
        mistake: "Les élèves regardent le chiffre des unités (37 plus grand que 52 « parce que 7 est plus grand que 2 »). Ils confondent les signes < et >, et oublient que deux nombres peuvent être égaux.",
        words: "« On regarde d'abord les dizaines. Trois dizaines ou cinq dizaines : qui en a le plus ? » Pour les signes : « La pointe est du côté du plus petit nombre ; l'ouverture est du côté du plus grand. » Lisez : « 37 est plus petit que 52. »",
        watch: "Repérez qui regarde les unités en premier : faites-lui représenter les deux nombres avec des barres de dix. Si les dizaines sont égales, alors seulement on regarde les unités. Celui qui réussit peut ranger cinq nombres.",
      },
    },
    '1:one-ten-more-less': {
      title: "1 de plus, 1 de moins, 10 de plus, 10 de moins",
      objective: "Les élèves écrivent le nombre qui a 1 de moins et 1 de plus, puis 10 de moins et 10 de plus qu'un nombre jusqu'à 99.",
      note: {
        mistake: "Pour 10 de plus, les élèves ajoutent 1, ou changent le chiffre des unités. Ils bloquent au passage d'une dizaine (1 de plus que 39) ou de 90 à 100.",
        words: "« 10 de plus : une barre de dix en plus. Quel chiffre change ? Celui des dizaines. » « 1 de plus : un petit cube en plus. Le chiffre des unités change. » Montrez-le dans le tableau des nombres : un pas à droite, un pas en bas.",
        watch: "Repérez qui change le mauvais chiffre. Celui qui se trompe ajoute vraiment une barre ou un cube à sa représentation. Celui qui réussit peut dire 10 de plus et 10 de moins de tête, au rituel.",
      },
    },

    // ── La monnaie ───────────────────────────────────────────────────────────────────────────────────────────────
    '1:coins': {
      title: "Compter la monnaie",
      objective: "Les élèves comptent les pièces de chaque porte-monnaie (pièces de 1, 2, 5, 10, 20 et 50 centimes) et écrivent le total en centimes.",
      note: {
        mistake: "Les élèves comptent le nombre de pièces au lieu de leur valeur : trois pièces, « ça fait 3 centimes ». Ils pensent qu'une grosse pièce vaut plus qu'une petite.",
        words: "« Chaque pièce a sa valeur, écrite dessus. Celle-ci vaut 10 centimes. » Commencez par la pièce qui vaut le plus et surcomptez : « 20, 30, 35, 36. » Apportez de vraies pièces ou des pièces factices à manipuler.",
        watch: "Repérez ceux qui comptent les pièces une par une. Faites-leur trier les pièces par valeur avant de compter. Celui qui réussit peut faire une même somme avec des pièces différentes.",
      },
    },
    '1:coins#monnaie': {
      title: "Compter toutes les pièces, comparer deux porte-monnaie",
      objective: "Les élèves comptent toutes les pièces de porte-monnaie mélangés, écrivent le total en centimes et entourent le porte-monnaie qui contient le plus d'argent.",
      note: {
        mistake: "Les élèves choisissent le porte-monnaie qui a le plus de pièces, pas le plus d'argent. Quand les pièces sont mélangées, ils perdent le fil en surcomptant.",
        words: "« Plus de pièces, ça ne veut pas dire plus d'argent. Compte la valeur de chaque porte-monnaie. » Pour les pièces mélangées : « Range-les de la plus grande valeur à la plus petite, puis compte. »",
        watch: "Repérez les choix faits au nombre de pièces. Faites comparer un porte-monnaie avec une pièce de 50 centimes et un autre avec cinq pièces de 1 centime. Celui qui réussit peut dire combien un porte-monnaie a de plus que l'autre.",
      },
    },
    '2:shopping-money': {
      title: "Payer le prix exact",
      objective: "Les élèves lisent un prix en centimes et entourent des pièces pour payer exactement ce prix.",
      note: {
        mistake: "Les élèves entourent assez de pièces pour dépasser le prix, ou ajoutent des pièces au hasard. Ils comptent mal en mélangeant les valeurs.",
        words: "« Le prix, c'est 35 centimes. Prends d'abord la pièce la plus grande qui ne dépasse pas : 20. Il manque 15. Ensuite 10, puis 5. » Jouez à la marchande en classe avec des pièces factices.",
        watch: "Vérifiez que l'élève redit la somme entourée et la compare au prix. Celui qui dépasse reprend avec les pièces en main. Celui qui réussit peut trouver une deuxième façon de payer le même prix.",
      },
    },
    '2:shopping-money#monnaie': {
      title: "Jouer à la marchande",
      objective: "Les élèves retrouvent des objets sur l'étagère, lisent leur prix en centimes et répondent à des questions d'achat (combien pour deux objets, est-ce assez, combien rend-on).",
      note: {
        mistake: "Les élèves additionnent tous les prix de l'étagère au lieu de ceux qui sont demandés. Pour « combien rend-on », ils ajoutent au lieu de chercher l'écart.",
        words: "« Quels objets achète-t-on ? Entoure-les sur l'étagère. » Pour rendre la monnaie : « Je donne 50 centimes, l'objet coûte 35. Je compte à partir de 35 jusqu'à 50 : on me rend 15. » Jouez la scène en classe avec un marchand et un client.",
        watch: "Écoutez l'élève raconter l'achat avant de calculer. Rendre la monnaie est la question difficile : faites-la jouer avec des pièces factices. Celui qui réussit peut inventer une question pour l'étagère.",
      },
    },

    // ── Calculer jusqu'à 100 ─────────────────────────────────────────────────────────────────────────────────────
    '1:mental-math-to-100': {
      title: "Ajouter et retirer des dizaines",
      objective: "Les élèves ajoutent ou retirent des dizaines entières à un nombre jusqu'à 100, en calcul mental, en sachant que seul le chiffre des dizaines change.",
      note: {
        mistake: "Les élèves ajoutent aussi aux unités (34 + 20 = 56) ou changent le chiffre des unités. Ils comptent de un en un au lieu de dix en dix.",
        words: "« On ajoute deux dizaines : seules les dizaines changent. 34, c'est trois dizaines et quatre unités. Plus deux dizaines : cinq dizaines et quatre unités, 54. » Montrez-le dans le tableau des nombres : deux pas vers le bas.",
        watch: "Repérez qui change les unités. Celui qui se trompe représente le nombre avec des barres et des cubes et ajoute des barres. Celui qui réussit peut le faire au rituel, de tête, en quelques secondes.",
      },
    },
    '1:mental-math-to-100#calculer-jusqu-a-100': {
      title: "Soustraire des dizaines entières",
      objective: "Les élèves barrent les barres de dix qu'ils enlèvent et écrivent le nombre qui reste, en soustrayant des dizaines entières.",
      note: {
        mistake: "Les élèves barrent le nombre de barres qui doit rester au lieu de celles qu'on enlève. Ils écrivent 3 au lieu de 30 pour trois dizaines restantes.",
        words: "« 70 moins 40 : on enlève quatre barres. Barre-les. Combien en reste-t-il ? Trois barres, trente. » Faites le lien avec ce qu'ils savent : « Sept moins quatre, trois ; sept dizaines moins quatre dizaines, trois dizaines. »",
        watch: "Vérifiez que le nombre de barres barrées est celui qu'on enlève. Celui qui fait le lien avec 7 − 4 a compris. Celui qui recompte de un en un reprend avec de vraies barres de dix.",
      },
    },
    '1:mental-math-to-100#calculer-jusqu-a-100-2': {
      title: "Ajouter et retirer des unités",
      objective: "Les élèves ajoutent ou retirent des unités à un nombre à deux chiffres, sans changer de dizaine, en calcul mental.",
      note: {
        mistake: "Les élèves ajoutent les unités au chiffre des dizaines (42 + 3 = 72). Ils recomptent tout depuis le début au lieu de partir du nombre.",
        words: "« On ajoute des unités : seules les unités changent. 42 plus 3 : deux et trois, cinq. 45. » Montrez le lien avec un calcul connu : « Je sais que 2 + 3 = 5, alors 42 + 3 = 45. »",
        watch: "Repérez qui change les dizaines. Celui qui se trompe pose le nombre en barres et cubes et ajoute des cubes. Celui qui réussit est prêt à passer la dizaine.",
      },
    },
    '1:mental-math-to-100#calculer-jusqu-a-100-3': {
      title: "Passer la dizaine",
      objective: "Les élèves ajoutent des unités à un nombre à deux chiffres en passant par la dizaine suivante (38 + 5 = 38 + 2 + 3), en complétant les cases de chaque saut.",
      note: {
        mistake: "Les élèves ajoutent les unités sans voir qu'on change de dizaine (38 + 5 = 33 ou 313). Ils décomposent le nombre à ajouter au hasard.",
        words: "« 38, combien pour aller à 40 ? Deux. Cinq, c'est deux et trois. 38 et 2, 40. 40 et 3, 43. » C'est la même stratégie que « d'abord jusqu'à la dizaine » avec les nombres jusqu'à 20 : rappelez-la.",
        watch: "Vérifiez que l'élève connaît les compléments à la dizaine supérieure. Celui qui hésite utilise des barres et des cubes : dix cubes deviennent une barre. Celui qui réussit est prêt pour la droite numérique vide.",
      },
    },
    '1:open-number-line': {
      title: "La droite numérique vide",
      objective: "Les élèves dessinent leurs sauts sur une droite sans graduation (par dizaines, par unités, par la dizaine suivante) et écrivent le résultat.",
      note: {
        mistake: "Les élèves dessinent des sauts de un en un et se perdent. Ils écrivent le nombre de sauts au lieu du nombre d'arrivée, ou oublient d'écrire les nombres sous chaque saut.",
        words: "« Pose ton nombre de départ. Fais un grand saut de dix, puis des petits sauts. Écris où tu arrives après chaque saut. » Montrez qu'on peut faire un seul saut de vingt : « Deux dizaines, un grand saut. »",
        watch: "Regardez la taille et le nombre des sauts. Celui qui saute de un en un reprend les sauts de dix. Celui qui choisit ses sauts (« d'abord jusqu'à 40 ») a compris la stratégie.",
      },
    },
    '2:add-with-blocks': {
      title: "Additionner avec le matériel : dizaines et unités",
      objective: "Les élèves additionnent deux nombres à deux chiffres représentés en blocs, en ajoutant les dizaines avec les dizaines et les unités avec les unités, sans retenue.",
      note: {
        mistake: "Les élèves comptent tous les petits carrés un par un. Ils ajoutent des dizaines avec des unités (32 + 15 : 3 + 5).",
        words: "« Les barres avec les barres, les cubes avec les cubes. Trois dizaines et une dizaine : quatre dizaines. Deux unités et cinq unités : sept unités. Quarante-sept. » Gardez un tableau de numération sur la table.",
        watch: "Repérez qui compte tout un par un. Celui qui sépare dizaines et unités est prêt pour la retenue. Faites dire chaque étape à voix haute.",
      },
    },
    '2:add-with-blocks#calculer-jusqu-a-100': {
      title: "Additionner avec retenue",
      objective: "Les élèves dessinent deux nombres dans un tableau (une barre par dizaine, un point par unité), entourent dix points pour faire une nouvelle dizaine et écrivent la somme.",
      note: {
        mistake: "Les élèves écrivent un nombre à trois chiffres (36 + 27 = 513) parce qu'ils écrivent 13 unités telles quelles. Ils entourent dix points mais oublient de dessiner la nouvelle barre de dix.",
        words: "« Treize unités : est-ce qu'on peut faire une dizaine ? Entoure dix points. Ils deviennent une barre. Il reste trois unités. » Faites-le d'abord avec de vrais cubes : dix cubes s'emboîtent et font une barre.",
        watch: "Vérifiez qu'aucune colonne n'a plus de neuf unités à la fin. Celui qui écrit 513 reprend avec les cubes. Celui qui réussit est prêt à poser l'addition en colonnes.",
      },
    },
    '2:column-method': {
      title: "Poser une addition en colonnes",
      objective: "Les élèves posent et calculent des additions en colonnes sans retenue, en commençant par les unités.",
      note: {
        mistake: "Les élèves n'alignent pas les chiffres (les unités sous les dizaines) ou commencent par la colonne de gauche. Ils additionnent tous les chiffres ensemble.",
        words: "« Les unités sous les unités, les dizaines sous les dizaines. On commence toujours par les unités. » Montrez le lien avec les blocs : « La colonne des unités, ce sont les cubes ; celle des dizaines, les barres. »",
        watch: "Vérifiez l'alignement avant le calcul. Celui qui mélange les colonnes écrit dans un tableau d, u. Les fiches sont sans retenue : la retenue posée viendra au CE1.",
      },
    },

    // ── Résoudre des problèmes ───────────────────────────────────────────────────────────────────────────────────
    '1:word-problems#problemes-2': {
      title: "Petits problèmes jusqu'à 10",
      objective: "Les élèves lisent de petits problèmes illustrés où l'on ajoute ou retire, jusqu'à 10, et écrivent la réponse.",
      note: {
        mistake: "Les élèves additionnent les deux nombres de l'histoire quoi qu'elle raconte, ou choisissent l'opération d'après un seul mot (« plus », « encore »). Ils répondent sans relire la question.",
        words: "« Que se passe-t-il ? Ça arrive ou ça part ? » Faites reformuler l'histoire avant d'écrire un nombre, puis : « Écris l'opération qui raconte l'histoire, à côté de l'image. » La fiche n'a qu'une case pour la réponse.",
        watch: "Écoutez la reformulation. Celui qui joue l'histoire avec des jetons mais écrit le mauvais signe a besoin du lien entre l'action et le signe. Celui qui réussit peut inventer un problème pour une opération donnée.",
      },
    },
    '1:word-problems#problemes-3': {
      title: "Trouver la partie manquante",
      objective: "Les élèves lisent un problème parties-tout, écrivent dans le schéma en barres les deux nombres connus et un « ? » pour la partie manquante, écrivent un calcul et la réponse.",
      note: {
        mistake: "Les élèves additionnent le tout et la partie connue. Ils mettent le « ? » à la place du tout parce que, d'habitude, on cherche le total.",
        words: "« Le tout, c'est la grande barre. Les parties, ce sont les deux petites. Que sait-on ? Que cherche-t-on ? » « On connaît le tout et une partie : on cherche l'autre partie. » Acceptez 6 + ? = 9 comme 9 − 6.",
        watch: "Regardez où l'élève place le « ? » avant de calculer. Celui qui se trompe rejoue l'histoire avec des cubes de deux couleurs. Celui qui réussit peut dire pourquoi il a choisi une soustraction ou une addition à trou.",
      },
    },
    '1:word-problems#problemes-4': {
      title: "Que s'est-il passé au milieu ?",
      objective: "Les élèves lisent un problème où l'on connaît le début et la fin, placent les nombres connus et un « ? » dans le schéma en barres, écrivent un calcul et trouvent ce qui a été ajouté ou retiré.",
      note: {
        mistake: "Les élèves additionnent le nombre du début et celui de la fin. Ils ne voient pas que la question porte sur ce qui s'est passé entre les deux.",
        words: "« Au début, il y en avait 5. À la fin, il y en a 9. Il s'est passé quelque chose au milieu : il en est arrivé ou il en est parti ? Combien ? » Faites mimer l'histoire avec des jetons : on part de 5, on ajoute jusqu'à 9.",
        watch: "Écoutez l'élève dire si on a ajouté ou retiré avant de calculer. Celui qui additionne début et fin rejoue la scène. Celui qui réussit peut écrire l'addition à trou (5 + ? = 9) et la soustraction qui va avec.",
      },
    },
    '1:bar-model': {
      title: "Le schéma en barres",
      objective: "Les élèves lisent des schémas en barres (un tout et ses parties) et écrivent le nombre qui manque dans la case, que ce soit le tout ou une partie.",
      note: {
        mistake: "Les élèves additionnent toujours les deux nombres visibles, même quand le tout est déjà donné. Ils ne regardent pas quelle barre contient la case vide.",
        words: "« La grande barre, c'est le tout. Les petites barres côte à côte font le tout ensemble. Où est la case vide ? » « Si on cherche le tout : partie plus partie. Si on cherche une partie : le tout moins l'autre partie. »",
        watch: "Faites montrer du doigt la case vide avant chaque calcul. La fiche la plus difficile compare deux barres (« combien de plus ») : c'est un problème de comparaison du CE1, gardez-la pour les élèves les plus à l'aise. Celui qui réussit peut dessiner un schéma pour un problème lu.",
      },
    },
    '1:add-three-addends#problemes': {
      title: "Problèmes à trois nombres",
      objective: "Les élèves lisent un problème avec trois nombres, le dessinent dans le cadre, écrivent les trois nombres et calculent en cherchant d'abord deux nombres qui font 10.",
      note: {
        mistake: "Les élèves utilisent seulement les deux premiers nombres du texte et oublient le troisième. Ils dessinent chaque objet avec beaucoup de détails et perdent du temps.",
        words: "« Combien de nombres dans l'histoire ? Souligne-les. » « Un rond ou un trait suffit pour chaque objet. » Pour calculer : « Cherche deux nombres qui font 10 et ajoute-les d'abord. »",
        watch: "Vérifiez que les trois nombres sont écrits avant le calcul. Celui qui en oublie un barre chaque nombre utilisé. Demandez quels nombres ont été ajoutés en premier et pourquoi.",
      },
    },
    '2:equal-groups-times': {
      title: "Des groupes égaux : premiers problèmes multiplicatifs",
      objective: "Les élèves comptent des groupes égaux de 2, 5 ou 10 objets, disent « tant de fois tant » et écrivent la multiplication imprimée qui correspond, jusqu'à 30.",
      note: {
        mistake: "Les élèves confondent le nombre de groupes et le nombre d'objets par groupe : 3 groupes de 4 deviennent 3 + 4. Ils comptent tous les objets un par un sans profiter des groupes.",
        words: "Posez toujours deux questions : « Combien de groupes ? Combien dans CHAQUE groupe ? » Dites : « 3 groupes de 4 : 4 + 4 + 4. Trois fois quatre. » Lisez le signe × imprimé sur la fiche comme « fois » : le sens compte plus que le signe en CP.",
        watch: "La fiche imprime le signe ×, qui n'est étudié qu'au CE1 : faites d'abord écrire l'addition répétée, puis lisez la multiplication ensemble. Vérifiez que l'addition a autant de termes qu'il y a de groupes. Demandez de dessiner « 2 groupes de 5 » puis « 5 groupes de 2 » : même total, deux dessins.",
      },
    },

    // ── Solides, suites et données ───────────────────────────────────────────────────────────────────────────────
    '2:3d-faces-edges-vertices': {
      title: "Compter les faces planes des solides",
      objective: "Les élèves comptent les faces planes de solides (cube, pavé, pyramide à base carrée, cylindre) et écrivent leur nombre.",
      note: {
        mistake: "Les élèves ne comptent que les faces visibles sur le dessin : trois faces pour un cube. Ils comptent la surface courbe du cylindre comme une face plane.",
        words: "« Une face, c'est une surface plate. Sur le dessin, on n'en voit qu'une partie : pense à l'arrière et au dessous. » Avec une vraie boîte : « Pose une gommette sur chaque face. Combien de gommettes ? » Pour le cylindre : « Cette partie est-elle plate ou arrondie ? Seules les parties plates sont des faces. »",
        watch: "Donnez à chaque binôme un vrai solide et des gommettes. Demandez : « Et derrière ? Et dessous ? » Le programme de CP vise le cube et le pavé : la pyramide et le cylindre de la fiche sont un prolongement.",
      },
    },
    '1:tangram-compose': {
      title: "Tangram : reconstituer des ombres",
      objective: "Les élèves reconstituent des ombres avec les sept pièces du tangram et entourent la pièce qui manque dans un modèle.",
      note: {
        mistake: "Les élèves posent les grandes pièces en dernier et n'ont plus de place, ou laissent une pièce et croient avoir fini. Pour la pièce manquante, ils choisissent la bonne forme mais pas la bonne taille.",
        words: "« Commence par les deux grands triangles. Où peuvent-ils aller ? » « As-tu utilisé les sept pièces ? Est-ce que quelque chose dépasse ? » Pour la pièce manquante : « La bonne forme ET la bonne taille. Tourne-la dans ta tête. »",
        watch: "Ces ombres n'ont pas de traits intérieurs et sont difficiles : faites travailler à deux et posez une pièce pour l'élève bloqué, pas toute la solution. Chaque élève ou binôme a besoin d'un tangram ; sinon, imprimez la fiche de tangram à découper de la grande section.",
      },
    },
    '1:patterns-missing': {
      title: "Suites : il en manque deux",
      objective: "Les élèves trouvent le motif qui se répète dans une suite et relient chaque image à la case vide où elle va, quand deux images manquent.",
      note: {
        mistake: "Les élèves mettent la même image dans les deux cases vides, ou regardent seulement l'image juste avant chaque trou. Un trou au milieu de la ligne est plus difficile qu'un trou au bout.",
        words: "Lisez la ligne à voix haute en frappant dans les mains à chaque case vide : « étoile, lune, étoile, (clap), étoile, lune ». Demandez : « Quel est le motif ? Dis-le. Qu'est-ce qui va dans le trou ? » Vérifiez en relisant la ligne complète.",
        watch: "Repérez qui relit toute la ligne après avoir rempli les trous : cette vérification rattrape la plupart des erreurs, apprenez-la comme dernière étape. Celui qui réussit peut inventer une suite avec deux trous.",
      },
    },
    '1:sort-three-groups': {
      title: "Trier en trois groupes",
      objective: "Les élèves décident à quel bac appartient chaque image et tracent un trait vers l'un des trois bacs.",
      note: {
        mistake: "Les élèves trient selon leur propre critère (la couleur, ce qu'ils aiment) et non selon les trois bacs de la page. Une image qui pourrait aller à deux endroits les arrête, ou reçoit deux traits.",
        words: "Lisez d'abord les trois bacs : « Que met-on dans celui-ci ? Quelle est la règle ? » Demandez la raison à chaque trait : « Pourquoi la pomme va-t-elle là ? » Ensuite : « Quel bac en a le plus ? Lequel en a le moins ? »",
        watch: "Écoutez les raisons plus que les traits. L'élève qui dit la règle d'un bac classe vraiment ; celui qui relie à l'aspect sera perdu quand les images changeront.",
      },
    },
    '1:picture-graphs-sort-count': {
      title: "Trier, compter et lire un graphique imagé",
      objective: "Les élèves comptent chaque sorte d'images dans une bande mélangée, écrivent les totaux dans un tableau et lisent combien il y en a dans chaque rangée d'un graphique imagé.",
      note: {
        mistake: "Les élèves écrivent un total dans la mauvaise ligne du tableau parce qu'ils ne vérifient pas l'image en début de ligne. Les fiches ne demandent que des totaux ; quand vous ajoutez « combien de plus », ils donnent le plus grand nombre.",
        words: "« Chaque image du graphique compte pour un objet. » Posez trois sortes de questions : « Combien de pommes ? Lesquelles sont les plus nombreuses ? Combien de pommes de plus que de poires ? » Pour « combien de plus », alignez les deux rangées et comptez celles qui dépassent.",
        watch: "Vérifiez que l'élève pose le doigt sur l'image de la ligne avant d'écrire. Posez à chacun une question « combien de plus » à l'oral : c'est la question difficile, et voyez qui compare les rangées terme à terme.",
      },
    },
    '1:bar-graphs': {
      title: "Lire et construire un diagramme en barres",
      objective: "Les élèves lisent le nombre que montre chaque barre d'un diagramme et colorient un diagramme en barres, une case pour chaque objet compté.",
      note: {
        mistake: "Les élèves comptent les cases d'une barre en sautant la première, ou comptent le trait du haut comme une case de plus. Ils ne suivent pas le haut de la barre jusqu'aux nombres sur le côté.",
        words: "« Mets ton doigt en haut de la barre. Glisse-le jusqu'aux nombres sur le côté. Sur quel nombre est-il ? » Pour colorier : « On commence en bas. Une case par objet. On s'arrête au nombre. »",
        watch: "Repérez qui utilise les nombres sur le côté et qui compte les cases une à une : les deux marchent, mais lire l'axe est la nouveauté. Vérifiez que les barres coloriées partent du bas et n'ont pas de trou.",
      },
    },
  },
};

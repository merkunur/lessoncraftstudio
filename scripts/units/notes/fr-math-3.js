'use strict';
/**
 * Notes de l'enseignant, français, mathématiques CE2 (Daily Teaching System). Écrites à partir de ce que les fiches
 * françaises de chaque leçon IMPRIMENT (out/units/author-fr-math-b.md) et de la progression française
 * (docs/daily-teaching-system/year/YEAR-ADAPT.fr.math.md), pour une classe de CE2 en France : tables de multiplication,
 * calcul posé, division-partage et division-groupement, « 4 h 23 », °C, décilitres, euros et centimes.
 * Pas une traduction des notes anglaises.
 */
module.exports = {
  loc: 'fr',
  points: {
    // ── Les nombres jusqu'à 10 000 ──
    '3:times-tables#nombres-jusqu-a-10000': {
      title: 'Calcul mental : les tables, rituel quotidien',
      objective: "Les élèves écrivent les produits des tables de 2 à 10 dans le désordre et lancent le rituel quotidien de calcul mental du CE2.",
      note: {
        mistake: "Pour chaque produit, les élèves récitent la table depuis le début et perdent le fil vers le sixième ou le septième résultat. Ils confondent les voisins : 6 × 5 devient 35, 7 × 8 devient 54.",
        words: "Partez d'un résultat connu : « Tu sais que 5 × 5 = 25. Alors 6 × 5, c'est 5 de plus : 30. » Appuyez-vous sur les doubles pour la table de 2 et sur la moitié de la table de 10 pour la table de 5 : « 8 × 10 = 80, donc 8 × 5, c'est la moitié : 40. » Faites dire le produit en entier : « 7 fois 6, 42. »",
        watch: "Cette fiche sert de point de départ : notez pour chaque élève les produits qu'il ne retrouve qu'en récitant la table, ce seront ceux du rituel. Quelques produits chaque jour construisent la mémoire ; une fiche finie en récitant ne la construit pas. Ne chronométrez pas en début d'année.",
      },
    },
    '3:compare-4-digit': {
      title: 'Comparer les nombres à quatre chiffres',
      objective: "Les élèves comparent deux nombres à quatre chiffres jusqu'à 10 000 en partant des milliers et entourent le signe <, > ou =.",
      note: {
        mistake: "Les élèves comparent les premiers chiffres puis devinent quand ils sont égaux, ou se laissent attirer par les grands chiffres de la fin : 3 099 leur paraît plus grand que 3 100. Un nombre avec des zéros au milieu est mal lu : 4 007 devient « quatre-cent-sept ».",
        words: "Dites : « Lis d'abord les deux nombres à voix haute. Puis commence à gauche : les milliers, les centaines, les dizaines, les unités. On s'arrête au premier rang où les chiffres sont différents. » Demandez : « Quel rang a décidé ? » Pour le signe : « La pointe montre le plus petit nombre. »",
        watch: "Faites nommer le rang qui a décidé chaque comparaison. Vérifiez les paires qui ne diffèrent qu'aux dizaines ou aux unités, et celles qui ont des zéros ; lire le nombre à voix haute montre si les rangs sont compris. C'est la seule fiche de la séquence avec des nombres à quatre chiffres : complétez-la au tableau de numération avec des milliers.",
      },
    },
    '3:arithmetic-patterns': {
      title: "Trouver la règle d'une suite de nombres",
      objective: "Les élèves trouvent de combien une suite de nombres augmente ou diminue à chaque pas et écrivent les nombres manquants.",
      note: {
        mistake: "Les élèves regardent une seule paire de nombres, décident d'une règle et ne la vérifient pas sur le reste de la rangée. Dans les suites qui descendent, ils continuent d'ajouter. Deux nombres manquants à la suite les arrêtent.",
        words: "Demandez : « Comment passe-t-on d'un nombre au suivant ? Est-ce le même saut à chaque fois ? Vérifie sur trois paires. » Faites écrire la règle au-dessus de la rangée : « + 25 » ou « − 4 ». Pour deux cases vides : « Deux sauts mènent de 40 à 60. Combien vaut un saut ? »",
        watch: "Regardez qui écrit la règle et la vérifie. Sur la fiche « Suites de nombres qui descendent », l'élève qui ajoute ne regarde plus les nombres. L'élève sûr invente une suite pour son voisin, montante ou descendante.",
      },
    },
    '3:arithmetic-patterns#nombres-jusqu-a-10000': {
      title: 'Compter de 25 en 25, de 50 en 50, de 100 en 100',
      objective: "Les élèves trouvent la règle de suites qui avancent de 25, de 50 ou de 100 jusqu'à 1 000 et écrivent les nombres manquants.",
      note: {
        mistake: "De 25 en 25, les élèves se perdent au passage de la centaine : après 175, ils écrivent 190 ou 1 100. De 100 en 100, certains changent le chiffre des dizaines au lieu de celui des centaines.",
        words: "Reliez aux quarts : « 25, 50, 75, 100 : quatre bonds de 25 font 100, comme quatre quarts font un entier. » Dites : « De 100 en 100, seul le chiffre des centaines bouge : 340, 440, 540. » Demandez : « Après 975, combien en ajoutant 25 ? » (1 000.)",
        watch: "Vérifiez les passages de centaine (175 → 200, 450 → 500) : c'est là qu'on se trompe. Faites compter la classe à voix haute de 25 en 25 à partir d'un nombre qui n'est pas 0, par exemple 125. L'élève sûr dit combien de bonds de 50 il faut pour aller de 0 à 1 000.",
      },
    },
    '3:rounding': {
      title: 'Arrondir à la centaine',
      objective: "Les élèves trouvent sur une droite graduée la centaine la plus proche d'un nombre à trois chiffres, puis arrondissent des nombres à la centaine en regardant le chiffre des dizaines.",
      note: {
        mistake: "Les élèves regardent le chiffre des unités, comme pour arrondir à la dizaine : 349 est arrondi à 400 à cause du 9. Ou ils ne changent que les dizaines et écrivent 350.",
        words: "Demandez : « Entre quelles centaines est 349 ? Quel nombre est au milieu ? » (350.) « 349 est-il avant ou après le milieu ? » Écrivez l'encadrement 300 < 349 < 400. Dites : « Pour les centaines, c'est le chiffre des DIZAINES qui décide. Les unités ne comptent pas. »",
        watch: "Testez avec 349 et 351. L'élève qui les arrondit de la même façon ne pense pas au milieu ; placez les deux nombres sur une droite de 300 à 400. L'élève sûr dit quels nombres s'arrondissent à 500.",
      },
    },
    '3:rounding#nombres-jusqu-a-10000': {
      title: 'Arrondir à la dizaine, puis à la centaine',
      objective: "Les élèves arrondissent un même nombre à la dizaine puis à la centaine, et trient des nombres selon qu'ils s'arrondissent à la dizaine inférieure ou supérieure.",
      note: {
        mistake: "Quand on arrondit deux fois, les élèves arrondissent la centaine à partir de leur dizaine arrondie et non du nombre de départ : 349, arrondi à 350, devient 400. Pour le tri, ils regardent le chiffre des dizaines au lieu de celui des unités.",
        words: "Dites : « Pour chaque case, repars toujours du nombre de départ. » Demandez : « Pour la dizaine, quel chiffre décide ? Les unités. Pour la centaine ? Les dizaines. » Pour le tri : « 47, c'est entre 40 et 50. Plus près de 40 ou de 50 ? Alors dizaine inférieure ou supérieure ? »",
        watch: "Utilisez 349 : 350 à la dizaine, 300 à la centaine. L'élève qui écrit 400 est parti de 350 ; faites-lui placer 349 sur la droite graduée. L'élève sûr explique pourquoi un nombre peut monter à la dizaine et descendre à la centaine.",
      },
    },

    // ── Additions et soustractions posées ──
    '3:column-regrouping#calcul-pose': {
      title: 'Additions et soustractions posées avec retenue',
      objective: "Les élèves effectuent en colonnes des additions et des soustractions de nombres jusqu'à 1 000, avec une retenue quand un rang dépasse 9 ou quand il n'y a pas assez à enlever.",
      note: {
        mistake: "Les élèves oublient d'ajouter la retenue, ou l'ajoutent deux fois. En soustraction, ils enlèvent le plus petit chiffre du plus grand dans chaque colonne, même quand le petit est en haut, ou oublient de tenir compte de la retenue dans la colonne suivante.",
        words: "Dites chaque étape : « 8 + 7 = 15 unités : 1 dizaine et 5 unités. J'écris 5 et je pose la retenue au-dessus des dizaines. » Pour la soustraction, gardez la technique de l'école, par cassage ou par compensation, et faites-la dire à chaque colonne. Faites dire ce que vaut la retenue : « une dizaine » ou « une centaine ».",
        watch: "Demandez d'abord « À peu près combien ? » : 468 + 257, c'est environ 700. Faites vérifier chaque soustraction par une addition. Regardez si les erreurs viennent du signe, de l'alignement ou de la retenue : ce sont trois aides différentes.",
      },
    },
    '3:column-regrouping#calcul-pose-2': {
      title: 'Soustractions posées avec des zéros',
      objective: "Les élèves effectuent en colonnes des soustractions de nombres jusqu'à 1 000 dont le premier nombre a un zéro au rang des dizaines ou des unités (402 − 178).",
      note: {
        mistake: "Avec un zéro aux dizaines, les élèves ne savent pas d'où faire venir les dix unités : ils écrivent 0 − 7 = 7, ou sautent la colonne. Ceux qui cassent une centaine oublient qu'elle devient dix dizaines, dont une sert aux unités.",
        words: "Par cassage : « Pas de dizaines à casser. Je vais aux centaines : je casse une centaine en dix dizaines. Puis je casse une de ces dizaines en dix unités. Il reste 3 centaines, 9 dizaines et 12 unités. » Par compensation : « J'ajoute 10 unités en haut et 1 dizaine en bas, puis 10 dizaines en haut et 1 centaine en bas. » Gardez la technique de l'école.",
        watch: "Faites vérifier par l'addition : 224 + 178 doit redonner 402. Pour 400 − 178, faites d'abord construire 400 avec le matériel et faire les échanges en vrai. L'élève sûr explique pourquoi 402 − 178 et 400 − 176 donnent le même résultat.",
      },
    },
    '3:column-regrouping#calcul-pose-3': {
      title: 'Opérations posées : révision',
      objective: "Les élèves effectuent en colonnes des additions et des soustractions mélangées jusqu'à 1 000, avec une retenue quand il en faut une.",
      note: {
        mistake: "Quand additions et soustractions se suivent sur la page, les élèves gardent le geste du calcul précédent : ils ajoutent dans une soustraction, ou cassent une centaine dans une addition. Avec deux retenues de suite, ils oublient la seconde, et une soustraction avec un zéro au milieu (604 − 258) les arrête.",
        words: "Faites lire chaque opération en entier avant de calculer : « 604 moins 258. » Demandez une estimation à la centaine : « 600 − 300, environ 300 ; le résultat sera un peu plus grand. » Après le calcul : « Ton résultat est-il proche de 300 ? » Pour une soustraction, faites contrôler par l'addition : « 346 + 258, est-ce que cela redonne 604 ? »",
        watch: "Notez pour chaque élève l'erreur qui revient : le signe, l'alignement, la première retenue ou la seconde. C'est elle qu'il reprend ensuite sur deux ou trois calculs choisis, pas sur une nouvelle fiche entière. L'élève qui réussit tout cherche deux nombres à trois chiffres dont la somme est 1 000 et la différence 200.",
      },
    },
    '3:balance-equations': {
      title: "Faire l'équilibre",
      objective: "Les élèves lisent le signe = comme une balance en équilibre et écrivent le nombre qui rend les deux côtés égaux (8 + 4 = … + 5).",
      note: {
        mistake: "Les élèves lisent le signe = comme « voici le résultat ». Dans 8 + 4 = … + 5, ils écrivent 12 dans la case, ou 17 en additionnant tout.",
        words: "Dites : « Le signe = veut dire que les deux côtés pèsent pareil, comme une balance en équilibre. » Calculez un côté d'abord : « 8 + 4 = 12. L'autre côté doit faire 12 aussi. Combien plus 5 font 12 ? » Lisez le signe : « est égal à ».",
        watch: "Proposez trois cartes vrai ou faux : 7 = 7, 5 + 3 = 3 + 5, 12 = 8 + 4. L'élève qui les déclare fausses « parce que le résultat n'est pas au bon endroit » lit encore = comme « voici le résultat » ; il travaille avec une balance, réelle ou dessinée, et de plus petits nombres.",
      },
    },
    '3:parity-of-sums': {
      title: 'Somme paire ou impaire ? Décider sans calculer',
      objective: "Les élèves décident si la somme de deux nombres sera paire ou impaire en regardant seulement le chiffre des unités de chaque nombre et le tableau de la fiche, sans additionner.",
      note: {
        mistake: "Les élèves additionnent quand même, puis regardent le résultat. Ou ils devinent une règle qui leur paraît logique : « impair plus impair, ça fait impair ».",
        words: "Essayez d'abord de petits nombres et notez les résultats : « 3 + 5 = 8. Impair plus impair… pair ! » Demandez pourquoi : « Chaque nombre impair a un jeton tout seul. Les deux jetons seuls forment une paire. » Construisez ensemble les trois règles du tableau : pair + pair, impair + impair, pair + impair.",
        watch: "Demandez à un élève d'expliquer impair + impair avec des jetons rangés par deux. Celui qui récite seulement le tableau l'oubliera ; celui qui voit les deux jetons seuls se mettre en paire s'en souviendra.",
      },
    },

    // ── Les tables de multiplication ──
    '3:mult-number-line': {
      title: 'Les sauts de multiplication',
      objective: "Les élèves représentent une multiplication par des sauts égaux depuis zéro sur une droite graduée et écrivent le nombre d'arrivée de chaque saut.",
      note: {
        mistake: "Les élèves écrivent le numéro du saut (1, 2, 3) sous chaque arrivée au lieu du nombre où il arrive. Ou ils commencent le premier saut à 1, et chaque arrivée a un de trop.",
        words: "Dites : « Tous les sauts ont la même taille. On part de zéro. Des sauts de 4 arrivent sur 4, 8, 12. » Demandez : « Combien de sauts ? De quelle taille ? Où es-tu après 5 sauts de 4 ? » Nommez les nombres d'arrivée : « les multiples de 4 ».",
        watch: "Vérifiez que la première arrivée est égale à la taille du saut. Demandez « 3 sauts de 5 » puis « 5 sauts de 3 » et faites remarquer qu'on arrive au même endroit.",
      },
    },
    '3:times-tables#tables-multiplication': {
      title: 'Les tables de 3 et de 4',
      objective: "Les élèves calculent et mémorisent les produits des tables de 3 et de 4.",
      note: {
        mistake: "Les élèves récitent la table depuis le début pour chaque produit et se trompent d'un saut. Dans la table de 4, ils oublient qu'elle double la table de 2 et recomptent tout.",
        words: "Dites : « La table de 4, c'est le double de la table de 2 : 6 × 2 = 12, donc 6 × 4 = 24. » Pour la table de 3 : « 3 fois, c'est 2 fois et encore 1 fois : 7 × 3, c'est 14 + 7 = 21. » Faites dire les produits en entier, dans le désordre.",
        watch: "Écoutez comment l'élève obtient un produit : de mémoire, à partir d'un voisin ou en récitant. Reprenez chaque jour dans le rituel les produits qu'il récite encore. L'élève sûr retrouve 8 × 4 à partir de 8 × 2.",
      },
    },
    '3:times-tables#tables-multiplication-2': {
      title: 'Les tables de 6 et de 7, avec des astuces',
      objective: "Les élèves calculent les produits des tables de 6 et de 7 et les retrouvent à partir de la table de 5 : × 6, c'est × 5 et encore une fois ; × 7, c'est × 5 et encore deux fois.",
      note: {
        mistake: "Les tables de 6 et de 7 ont peu de produits faciles, alors les élèves récitent depuis le début et se trompent : 7 × 7 devient 47, 6 × 8 devient 46. Sur la fiche des astuces, ils remplissent la dernière case sans utiliser les cases intermédiaires.",
        words: "Dites : « 6 × 8 : je sais 5 × 8 = 40. Encore un 8 : 48. » Puis : « 7 × 8 : 5 × 8 = 40, et encore deux 8, 16 : 56. » Faites remplir les cases une par une en disant chaque étape à voix haute.",
        watch: "Vérifiez que l'élève se sert de la case du × 5 avant d'écrire le produit. Celui qui ne connaît pas encore la table de 5 la retravaille d'abord. L'élève sûr remarque que beaucoup de produits de ces tables sont déjà connus par la commutativité : 6 × 3 = 3 × 6.",
      },
    },
    '3:times-tables#tables-multiplication-3': {
      title: 'Les tables de 8 et de 9',
      objective: "Les élèves calculent et mémorisent les produits des tables de 8 et de 9.",
      note: {
        mistake: "Les élèves récitent la table depuis le début et perdent le fil. Ils confondent 8 × 7 et 8 × 6, ou écrivent 9 × 6 = 56.",
        words: "Pour la table de 8 : « C'est le double du double du double : 3 × 2 = 6, 3 × 4 = 12, 3 × 8 = 24. » Pour la table de 9 : « 9 fois, c'est 10 fois moins une fois : 6 × 10 = 60, moins 6, 54. » Faites remarquer que dans la table de 9, la somme des chiffres du produit fait 9 : 54, 5 + 4 = 9.",
        watch: "Faites vérifier les produits de la table de 9 avec la somme des chiffres. Écoutez quel chemin l'élève prend : un chemin sûr vaut mieux qu'une mémoire hésitante. Ce qui n'est pas encore su revient dans le rituel quotidien.",
      },
    },
    '3:commutative#tables-multiplication': {
      title: 'Des astuces pour les tables',
      objective: "Les élèves calculent des produits des tables de 4, 5, 8 et 9 en suivant l'astuce de chaque ligne : le double du double, la moitié de × 10, × 10 moins une fois.",
      note: {
        mistake: "Les élèves écrivent directement le produit final, sans les cases intermédiaires, et retombent dans la récitation. Pour × 9, ils enlèvent 1 au lieu d'enlever une fois le nombre : 7 × 9 devient 69.",
        words: "Dites la chaîne de chaque ligne : « 7 × 4 : le double de 7, 14 ; le double de 14, 28. » « 8 × 5 : 8 × 10 = 80, la moitié, 40. » « 7 × 9 : 7 × 10 = 70, moins un 7 : 63. » Faites remplir les cases une par une.",
        watch: "Regardez la case du milieu : elle montre si l'élève suit vraiment l'astuce. L'élève qui écrit 69 pour 7 × 9 a enlevé 1 ; redessinez les 10 groupes de 7 et barrez-en un entier. L'élève sûr choisit lui-même l'astuce qui convient à un produit.",
      },
    },
    '3:times-tables#tables-multiplication-4': {
      title: 'Compléter la table de Pythagore',
      objective: "Les élèves complètent la table de Pythagore en multipliant le nombre au début de chaque ligne par le nombre en haut de chaque colonne.",
      note: {
        mistake: "Les élèves se trompent de ligne ou de colonne en avançant dans la grille et décalent tous les produits suivants. Ils remplissent chaque case en recomptant depuis le début de la ligne.",
        words: "Dites : « Un doigt sur le nombre de la ligne, un doigt sur le nombre de la colonne ; là où ils se rencontrent, j'écris le produit. » Demandez : « Que remarques-tu dans chaque ligne ? On ajoute toujours le même nombre. » Montrez la diagonale : « De chaque côté, les mêmes produits : 3 × 7 et 7 × 3. »",
        watch: "Vérifiez quelques cases au hasard, pas seulement les premières : une erreur au milieu d'une ligne se répercute. L'élève qui finit trouve dans la table tous les produits égaux à 24, et dit pourquoi il y en a plusieurs.",
      },
    },
    '3:times-tables#tables-multiplication-5': {
      title: 'Multiplier par 10 et par des dizaines entières',
      objective: "Les élèves multiplient un nombre à un chiffre par une dizaine entière (3 × 40) en calculant le produit de la table, puis en comptant en dizaines.",
      note: {
        mistake: "Les élèves ajoutent un zéro sans savoir pourquoi, et le placent mal quand le produit de la table finit déjà par 0 : 5 × 40 devient 20 ou 2 000. Ou ils multiplient 3 × 4 puis ajoutent 0 sans écrire les dizaines.",
        words: "Dites : « 3 × 40, c'est 3 fois 4 dizaines. 3 × 4 = 12, donc 12 dizaines. 12 dizaines, c'est 120. » Faites remplir les trois cases dans l'ordre : le produit de la table, le nombre de dizaines, le produit.",
        watch: "Vérifiez la case des dizaines : c'est elle qui explique le zéro. Testez avec 5 × 40 = 20 dizaines = 200. L'élève sûr calcule de tête 6 × 30 et 4 × 50 en disant les dizaines.",
      },
    },
    '3:times-tables#tables-multiplication-6': {
      title: 'Décomposer une multiplication difficile',
      objective: "Les élèves partagent un rectangle de carrés en deux parties qu'ils savent calculer, écrivent les deux produits et les additionnent (7 × 8 = 5 × 8 + 2 × 8).",
      note: {
        mistake: "Les élèves tracent le trait au milieu d'une ligne de carrés ou en biais, et les deux parties ne sont plus des rectangles. Ils calculent les deux produits mais oublient de les additionner, ou multiplient les deux résultats.",
        words: "Dites : « Trace le trait entre deux lignes de carrés, pour faire deux rectangles plus faciles. 7 lignes de 8, c'est 5 lignes de 8 et 2 lignes de 8. » Puis : « 5 × 8 = 40, 2 × 8 = 16, en tout 56. »",
        watch: "Regardez où l'élève coupe : celui qui coupe à 5 lignes ou à 10 a compris l'intérêt. Faites vérifier que les deux nombres de lignes redonnent le nombre de départ (5 + 2 = 7). L'élève sûr coupe un même rectangle de deux façons et obtient le même total.",
      },
    },

    // ── La division ──
    '3:division-sharing': {
      title: 'Partager équitablement : la division',
      objective: "Les élèves partagent un tas en parts égales dans un nombre de bacs donné, écrivent combien chaque bac reçoit et la division correspondante.",
      note: {
        mistake: "Les élèves écrivent le nombre de bacs ou la taille du tas comme réponse. Sans jetons, ils devinent combien mettre dans chaque bac et ne vérifient pas que le tas est vide.",
        words: "Dites : « Partager 12 en 3, c'est une division. On écrit 12 : 3 et on lit : 12 divisé par 3. » Puis distribuez : « Un pour chacun, encore un, encore un, jusqu'à ce qu'il n'en reste plus. Chacun reçoit 4. » Vérifiez par la multiplication : « 3 bacs de 4, 12. »",
        watch: "Faites vérifier une réponse par une multiplication. L'élève qui voit que 3 × 4 = 12 donne la réponse de 12 : 3 a trouvé le raccourci qui rend la division facile.",
      },
    },
    '3:division-repeated-subtraction': {
      title: "Combien de fois ? Reculer jusqu'à zéro",
      objective: "Les élèves trouvent combien de sauts égaux il faut pour revenir d'un nombre à zéro sur une droite graduée et écrivent la division.",
      note: {
        mistake: "Les élèves écrivent la taille du saut comme réponse, ou comptent chaque nombre touché, celui de départ compris, et trouvent un saut de trop. Ils ne voient pas que c'est aussi une division.",
        words: "Dites : « Pars de 15. Recule de 3 à chaque fois : 12, 9, 6, 3, 0. Combien de sauts ? Cinq. » Écrivez : « 15 : 3 = 5. Dans 15, il y a 5 fois 3. » Demandez : « Combien de fois 3 dans 15 ? »",
        watch: "Faites compter les sauts avec un doigt sur chaque arc, pas sur les graduations. Mettez une fois côte à côte les deux sens de la division : partager 15 en 3, et chercher combien de fois 3 dans 15.",
      },
    },
    '3:mult-div-relationship': {
      title: 'Le facteur manquant et les familles',
      objective: "Les élèves trouvent le facteur manquant d'une disposition rectangulaire et écrivent les deux multiplications et les deux divisions de la même famille.",
      note: {
        mistake: "Les élèves traitent la division comme un nouveau problème et n'utilisent pas la multiplication qu'ils viennent d'écrire. Dans une famille, ils écrivent une division qui commence par un petit nombre : 4 : 24 = 6.",
        words: "Dites : « La division cherche le facteur manquant. 24 : 4 demande : 4 fois combien font 24 ? » Montrez le quadrillage : « Dans une famille, on divise le total : 24 : 4, pas 4 : 24. » Si la fiche écrit le signe ÷, dites que c'est une autre façon d'écrire « : ». Faites lire à voix haute les quatre opérations d'un même toit.",
        watch: "Posez une division et regardez si l'élève pense à la multiplication. Vérifiez l'ordre des nombres dans chaque division : le total vient en premier. Dites « le total », jamais « le plus grand nombre ».",
      },
    },
    '3:division-remainder': {
      title: 'Division avec reste : grouper et partager',
      objective: "Les élèves forment des groupes égaux dans un tas ou le distribuent dans des cases, écrivent le nombre de groupes ou la part de chaque case, et ce qui reste.",
      note: {
        mistake: "Les élèves laissent un reste trop grand : autant qu'un groupe ou plus sur la fiche des groupes, autant que de cases ou plus sur la fiche du partage, alors qu'on pouvait encore faire un groupe ou un tour. Ou ils oublient le reste et n'écrivent que le nombre de groupes.",
        words: "Dites : « 14 en groupes de 4 : trois groupes, et il en reste 2. » Demandez : « Peux-tu faire encore un groupe avec ce qui reste ? Non ? C'est le reste. » Pour le partage : « 14 dans 4 cases. Reste-t-il assez pour donner encore une image à chaque case ? » Concluez ensemble : « Le reste est toujours plus petit que le diviseur. »",
        watch: "Comparez chaque reste au nombre par lequel on divise : la taille d'un groupe, ou le nombre de cases. Un reste de 5 avec des groupes de 4 cache encore un groupe. Faites manipuler des jetons pour les premiers tas.",
      },
    },
    '3:division-remainder#division': {
      title: 'Ça tombe juste ou pas ?',
      objective: "Les élèves décident si une division tombe juste, puis écrivent le quotient et le reste de divisions avec reste.",
      note: {
        mistake: "Les élèves déclarent qu'une division ne tombe pas juste dès que le nombre n'est pas dans la table qu'ils connaissent par cœur. Pour le quotient, ils choisissent un produit trop grand : 23 : 4 devient 6 reste −1.",
        words: "Dites : « Cherche dans la table de 4 le plus grand produit qui ne dépasse pas 23 : 20. 5 fois 4 = 20, il reste 3. » Faites écrire : « 23 = 4 × 5 + 3. » Demandez : « Le reste est-il plus petit que 4 ? »",
        watch: "Vérifiez que chaque reste est plus petit que le diviseur et que 0 est écrit quand la division tombe juste. Faites contrôler par l'égalité diviseur × quotient + reste. L'élève sûr trouve tous les nombres de 20 à 30 qui se divisent juste par 4.",
      },
    },

    // ── Problèmes : quatre opérations et diagrammes ──
    '3:muldiv-word-problems': {
      title: 'Problèmes de multiplication et de division en images',
      objective: "Les élèves résolvent des problèmes de groupes égaux illustrés : trouver le total, partager des objets dans des boîtes, ou faire des paquets de même taille.",
      note: {
        mistake: "Les élèves prennent les deux nombres et multiplient à chaque fois, ou choisissent l'opération d'après un seul mot comme « chacun ». Ils ne se demandent pas ce que sera la réponse : un total, une part ou un nombre de paquets.",
        words: "Posez trois questions sur chaque histoire : « Connaît-on le nombre de groupes ? Le nombre dans chaque groupe ? Le total ? » Puis : « Lequel des trois manque ? » Faites finir par une phrase réponse : « Chaque enfant reçoit 4 images. »",
        watch: "Lisez la phrase réponse, pas seulement le nombre : un « 4 » seul ne dit pas si ce sont 4 images chacun ou 4 boîtes. Chaque fiche ne contient qu'une sorte d'histoire, alors la fiche décide à la place de l'élève : lisez une histoire de chaque fiche à voix haute, dans le désordre et sans l'image, et demandez ce qui manque.",
      },
    },
    '3:muldiv-word-problems#problemes-donnees': {
      title: 'Partager ou grouper ? Problèmes mélangés',
      objective: "Les élèves résolvent des problèmes où il faut partager, faire des paquets ou multiplier, et choisissent eux-mêmes l'opération.",
      note: {
        mistake: "Quand les problèmes sont mélangés, les élèves gardent l'opération du problème précédent. Ils confondent partager (on connaît le nombre de parts) et grouper (on connaît la taille des paquets).",
        words: "Demandez pour chaque histoire : « Connaît-on le nombre de parts ou la taille d'un paquet ? Ou cherche-t-on le total ? » Dites : « Partager ou grouper, c'est toujours une division ; chercher le total, c'est une multiplication. » Faites écrire le calcul et la phrase réponse.",
        watch: "Écoutez l'élève expliquer son choix avant de calculer. Celui qui multiplie partout relit l'histoire et dit ce qui manque. L'élève sûr invente pour une même multiplication, 4 × 6 = 24, un problème de partage et un problème de groupement.",
      },
    },
    '3:two-step-word-problems': {
      title: "Problèmes en deux étapes jusqu'à 1 000",
      objective: "Les élèves résolvent des problèmes additifs en deux étapes jusqu'à 1 000 : ils font la première étape, écrivent son résultat dans la case, puis s'en servent pour la seconde.",
      note: {
        mistake: "Avec des nombres à trois chiffres, les élèves calculent avant d'avoir compris l'histoire : ils additionnent les deux plus grands nombres de l'énoncé, ou font la deuxième étape avant la première. Ils posent juste chaque opération mais laissent vide la case de la première étape, puis ne savent plus d'où vient le nombre de la seconde.",
        words: "Faites d'abord raconter l'histoire sans aucun nombre : « Que se passe-t-il ? Que cherche-t-on à la fin ? » Puis faites estimer : « 387 et 214, c'est à peu près 400 et 200 : environ 600. » Faites écrire le résultat de la première étape dans sa case avec une phrase courte, par exemple « Il y a 601 livres dans les deux rayons », et seulement ensuite : « Avec ce nombre, que reste-t-il à calculer ? »",
        watch: "Comparez chaque réponse à l'estimation faite avant le calcul : un résultat très éloigné, ou plus petit qu'un nombre de l'énoncé alors qu'on a ajouté, montre une opération mal choisie ou une retenue oubliée. Celui qui laisse la case de la première étape vide écrit d'abord ce qu'il sait après cette étape. L'élève sûr invente un problème en deux étapes dont la réponse est 500.",
      },
    },
    '3:two-step-word-problems#problemes-donnees': {
      title: 'Problèmes en deux étapes : multiplier et diviser',
      objective: "Les élèves résolvent des problèmes en deux étapes qui mêlent multiplication ou division et addition ou soustraction, en écrivant le résultat de chaque étape dans sa case.",
      note: {
        mistake: "Les élèves enchaînent les opérations dans l'ordre où les nombres apparaissent, sans se demander ce que chaque étape cherche. Ils oublient souvent la deuxième étape quand la première est une multiplication.",
        words: "Demandez pour la première étape : « Groupes égaux ? Alors multiplication ou division. Que trouves-tu : un total, une part ? » Puis : « Avec ce résultat, que demande la question ? » Faites écrire une phrase après chaque étape.",
        watch: "Vérifiez que l'élève sait dire ce que représente le résultat de la première étape. Celui qui s'arrête après une étape relit la question. L'élève sûr écrit les deux calculs avant de les effectuer.",
      },
    },
    '3:muldiv-word-problems#problemes-donnees-2': {
      title: 'Multiplier puis grouper',
      objective: "Les élèves résolvent des problèmes où l'on multiplie pour trouver un total, puis forme des paquets égaux avec ce total.",
      note: {
        mistake: "Les élèves font la multiplication et s'arrêtent, ou divisent le premier nombre de l'énoncé au lieu du total qu'ils viennent de trouver.",
        words: "Dites : « D'abord, combien y en a-t-il en tout ? 6 boîtes de 4 : 24. Ensuite, on fait des paquets de 3 avec ces 24 : 24 : 3 = 8. » Demandez après la première étape : « Est-ce la réponse ? Que demande la question ? »",
        watch: "Vérifiez que la division part du total de la première étape. L'élève qui s'arrête après la multiplication relit la question à voix haute. L'élève sûr vérifie par une multiplication : 8 paquets de 3, 24.",
      },
    },
    '3:scaled-graphs': {
      title: "Diagrammes en barres : l'échelle de 5 en 5",
      objective: "Les élèves lisent un diagramme en barres dont l'échelle avance de 5 en 5 et écrivent la valeur de chaque barre, même quand elle s'arrête sur une ligne sans nombre.",
      note: {
        mistake: "Les élèves comptent les lignes du quadrillage comme des unités et ignorent l'échelle. Une barre qui s'arrête sur une ligne sans nombre est lue comme le nombre écrit juste en dessous.",
        words: "Demandez d'abord : « De combien en combien avance l'échelle ? » Comptez le long de l'échelle : « 5, 10, 15, 20. » Pour une ligne sans nombre : « Les nombres écrits de chaque côté sont 10 et 20. Que vaut cette ligne ? »",
        watch: "Faites lire l'échelle à voix haute avant la première réponse. Posez une question de comparaison (« combien de plus ? ») pour voir si l'élève utilise les valeurs ou compte les lignes.",
      },
    },
    '3:scaled-graphs#problemes-donnees': {
      title: 'Chaque image vaut 5',
      objective: "Les élèves lisent un diagramme où chaque image vaut 5 et écrivent le vrai nombre de chaque rangée.",
      note: {
        mistake: "Les élèves comptent les images une par une et écrivent ce nombre : la légende n'a pas été lue.",
        words: "Dites : « Lis d'abord la légende : une image vaut 5. » Comptez une rangée de 5 en 5 en touchant chaque image : « 5, 10, 15, 20. » Reliez à la multiplication : « 4 images, 4 fois 5, 20. »",
        watch: "Regardez la première rangée : un simple compte des images montre que la légende a été sautée. Posez une question de comparaison entre deux rangées. L'élève sûr dit combien d'images il faudrait dessiner pour 35.",
      },
    },
    '3:scaled-graphs#problemes-donnees-2': {
      title: 'Construire le diagramme à partir du tableau',
      objective: "Les élèves colorient une barre pour chaque valeur du tableau sur un diagramme dont l'échelle ne va pas de 1 en 1.",
      note: {
        mistake: "Les élèves colorient autant de cases que la valeur du tableau, comme si chaque case valait 1, et leurs barres sortent du diagramme. Ou ils arrêtent la barre sur la ligne écrite la plus proche.",
        words: "Demandez : « Que vaut une case de l'échelle ? » Puis : « 15, c'est combien de cases ? » Faites compter le long de l'échelle en montant jusqu'à la valeur, et colorier jusqu'à cette ligne.",
        watch: "Vérifiez la hauteur d'une barre en la relisant sur l'échelle : elle doit redonner le nombre du tableau. L'élève qui colorie une case par unité relit l'échelle avec vous. L'élève sûr pose à son voisin une question sur son diagramme.",
      },
    },

    // ── L'heure et les durées ──
    '2:time-5-min-quarter#heure-durees': {
      title: "Lire l'heure de 5 en 5 minutes",
      objective: "Les élèves lisent l'heure de 5 en 5 minutes sur une horloge à aiguilles et entourent l'heure qui correspond.",
      note: {
        mistake: "Les élèves lisent le nombre montré par la grande aiguille comme les minutes : une grande aiguille sur le 4 donne « 4 minutes », et 2 h 20 devient 2 h 04. Vers la fin de l'heure, ils nomment l'heure suivante : 2 h 50 devient 3 h 50.",
        words: "Comptez de 5 en 5 autour du cadran en touchant chaque nombre : « 5, 10, 15, 20. » Dites : « Le 4, c'est 20 minutes. » Pour l'heure : « La petite aiguille a-t-elle dépassé le 3 ? Non, alors il est encore 2 h. » Dites les deux façons : « 2 h 45 » et « 3 h moins le quart ».",
        watch: "Vérifiez les heures après la demie, comme 2 h 50, où la petite aiguille est presque sur le nombre suivant. Faites compter de 5 en 5 à voix haute une fois : vous entendrez où ça se trompe.",
      },
    },
    '3:time-to-minute': {
      title: "Lire l'heure à la minute près",
      objective: "Les élèves lisent l'heure à la minute près sur une horloge à aiguilles (4 h 23) et entourent l'heure qui correspond.",
      note: {
        mistake: "Les élèves lisent aux 5 minutes près et s'arrêtent : 4 h 23 devient 4 h 20 ou 4 h 25. D'autres comptent chaque petite graduation depuis le 12 et se perdent en route.",
        words: "Dites : « Va au nombre juste avant la grande aiguille et compte de 5 en 5 jusqu'à lui : 5, 10, 15, 20. Puis compte les petites graduations une par une : 21, 22, 23. » Demandez : « La petite aiguille a-t-elle dépassé le 4 ? Un peu ou beaucoup ? »",
        watch: "Écoutez l'élève compter : d'abord de 5 en 5, puis de 1 en 1. Vérifiez les heures du dernier quart d'heure, où la petite aiguille est près du nombre suivant.",
      },
    },
    '1:time-set-hands#heure-durees': {
      title: 'Dessiner les aiguilles de 5 en 5 minutes',
      objective: "Les élèves lisent une heure écrite de 5 en 5 minutes et dessinent la petite et la grande aiguille sur l'horloge.",
      note: {
        mistake: "Les élèves dessinent les deux aiguilles de la même longueur, et l'horloge devient illisible. Ils placent la petite aiguille exactement sur le nombre de l'heure, même à 4 h 40, au lieu de l'avancer vers le nombre suivant.",
        words: "Dites : « Pour DESSINER, commence par la grande aiguille : compte de 5 en 5 jusqu'aux minutes. Puis la petite, COURTE. » Pour 4 h 40 : « Les deux tiers de l'heure sont passés : la petite aiguille a bien avancé du 4 vers le 5. »",
        watch: "Regardez la longueur des deux aiguilles et la place de la petite. Dessiner montre ce que la lecture cache : un élève peut choisir 4 h 40 dans une liste sans savoir où va la petite aiguille. Sur la fiche de révision, vérifiez surtout les heures proches de la fin de l'heure.",
      },
    },
    '1:time-read#heure-durees': {
      title: "L'heure en lettres",
      objective: "Les élèves lisent une heure écrite en lettres (« deux heures et demie ») et relient chaque horloge à l'heure qu'elle indique.",
      note: {
        mistake: "Les élèves confondent les deux aiguilles et lisent 6 h comme midi et demi. À la demie, la petite aiguille est entre deux nombres et ils lisent celui qui vient : « deux heures et demie » est relié à l'horloge de trois heures et demie.",
        words: "Dites : « La petite aiguille donne l'heure, on la lit en premier. » À la demie : « La petite aiguille va de 2 vers 3. Elle n'y est pas encore : il est toujours deux heures. » Dites les deux façons : « deux heures et demie » et « 2 h 30 ».",
        watch: "Demandez où est la petite aiguille à la demie et écoutez le mot « entre ». Cette fiche est simple pour le CE2 : son intérêt est la lecture des mots ; l'élève qui la réussit vite écrit en lettres l'heure de quelques horloges.",
      },
    },
    '3:elapsed-duration': {
      title: 'Combien de temps est passé ?',
      objective: "Les élèves comparent deux horloges et écrivent combien d'heures se sont écoulées entre elles, y compris quand on passe midi.",
      note: {
        mistake: "Les élèves soustraient les deux nombres de l'horloge sans penser au cadran : de 11 h à 2 h devient 9 heures. Ou ils comptent l'heure de départ comme première heure.",
        words: "Dites : « Compte les heures qui passent depuis l'heure de départ : de 11 h à midi, une heure ; de midi à 1 h, deux ; de 1 h à 2 h, trois. » Demandez : « Trois heures, est-ce raisonnable ? Que pourrais-tu faire pendant ce temps ? »",
        watch: "Vérifiez les horloges qui passent midi. L'élève qui écrit 9 heures pour 11 h à 2 h a soustrait ; faites ensemble le tour d'une vraie horloge en comptant chaque heure. Reliez à la journée : de 8 h 30 à 11 h 30, combien d'heures de classe ?",
      },
    },
    '3:add-subtract-time': {
      title: 'Ajouter ou enlever du temps',
      objective: "Les élèves partent d'une heure donnée, ajoutent ou enlèvent des minutes ou des heures, et écrivent la nouvelle heure.",
      note: {
        mistake: "Les élèves additionnent les minutes comme des nombres ordinaires et écrivent une heure qui n'existe pas, comme 3 h 75. En reculant par-dessus l'heure pile, ils changent les minutes et oublient de changer l'heure.",
        words: "Dites : « Une heure, c'est 60 minutes, pas 100. » Passez d'abord par l'heure pile : « 3 h 45 plus 30 minutes. 15 minutes mènent à 4 h. Encore 15 : 4 h 15. » Dessinez les sauts sur une droite vide en écrivant les heures dessus.",
        watch: "Cherchez dans les réponses des minutes égales à 60 ou plus. Faites montrer le saut jusqu'à l'heure pile, sur une horloge ou une droite, avant d'écrire. L'élève sûr calcule l'heure de fin d'une activité qui commence à 13 h 50 et dure 25 minutes.",
      },
    },

    // ── Masses, contenances, graduations et monnaie ──
    '3:thermometer': {
      title: 'Lire un thermomètre',
      objective: "Les élèves lisent la température indiquée par des thermomètres gradués en degrés Celsius et l'écrivent avec son unité.",
      note: {
        mistake: "Les élèves comptent chaque graduation comme un degré, quelle que soit l'échelle. Ils lisent le nombre écrit le plus proche sans regarder les graduations entre deux, ou regardent le haut du tube au lieu du haut du liquide.",
        words: "Demandez d'abord : « De combien en combien vont les nombres écrits ? Combien de petites graduations entre deux nombres ? Que vaut une graduation ? » Puis : « Trouve le haut du liquide. Quel nombre écrit est juste en dessous ? Compte à partir de là. » Dites la température avec son unité : « 25 degrés ».",
        watch: "Comparez deux thermomètres d'échelles différentes qui montrent la même température, et demandez lequel était plus difficile à lire et pourquoi. Reliez à la vie : la température de la classe, d'un jour d'hiver.",
      },
    },
    '2:mass-grams#grandeurs-monnaie': {
      title: 'Lire les graduations : masses et contenances',
      objective: "Les élèves lisent des verres doseurs et des balances aux petites graduations et écrivent chaque mesure avec son unité.",
      note: {
        mistake: "Sur la balance, les élèves comptent les masses marquées au lieu d'additionner ce qui est écrit dessus. Sur le verre doseur, ils lisent le nombre écrit le plus proche sans tenir compte des petites graduations, ou écrivent des grammes pour un liquide.",
        words: "Dites : « Lis chaque masse : 100 g, 50 g, 20 g. Additionne : 170 grammes. » Pour le verre doseur : « Regarde deux nombres écrits côte à côte. Combien de graduations entre eux ? Que vaut une graduation ? » Dites toujours l'unité : « 170 grammes », « 300 millilitres », comme sur la fiche.",
        watch: "Vérifiez que chaque réponse a son unité, et qu'un liquide ne se mesure jamais en grammes. Avant chaque lecture, demandez ce que vaut une petite graduation : c'est tout le savoir-faire. Les fiches écrivent les contenances en millilitres, unité qu'on n'apprend pas au CE2 : lisez-les avec la classe sans les faire apprendre, et reliez-les aux unités du programme (10 mL = 1 cL, 100 mL = 1 dL, 1 000 mL = 1 L).",
      },
    },
    '2:read-jugs': {
      title: 'Lire le verre doseur en décilitres',
      objective: "Les élèves lisent la graduation de verres doseurs gradués en décilitres et écrivent combien de décilitres ils contiennent.",
      note: {
        mistake: "Les élèves lisent le haut du verre ou le nombre écrit le plus proche au lieu du niveau du liquide. Quand une graduation n'a pas de nombre, ils la sautent.",
        words: "Dites : « Pose ton doigt sur le haut du liquide et fais-le glisser jusqu'à la graduation. » Demandez : « Quel nombre irait sur cette graduation sans nombre ? » Dites l'unité : « 6 décilitres ». Rappelez : « 10 décilitres font 1 litre. »",
        watch: "Utilisez une fois un vrai verre doseur et de l'eau : les élèves doivent baisser les yeux au niveau du liquide. Sur la fiche, vérifiez les verres dont le liquide s'arrête sur une graduation sans nombre.",
      },
    },
    '2:shopping-money#grandeurs-monnaie': {
      title: 'Problèmes de monnaie : trois articles',
      objective: "Les élèves lisent des prix en centimes sur l'étagère, additionnent le prix de trois articles et répondent à des questions d'achats.",
      note: {
        mistake: "Les élèves additionnent des nombres sans vérifier de quel article parle l'histoire, ou prennent le prix d'un autre article. Avec trois articles dans le panier, ils additionnent deux prix et oublient le troisième.",
        words: "Dites : « Cherche d'abord chaque article sur l'étagère et dis son prix. Écris les prix. Puis additionne. » Demandez : « Combien cela coûte-t-il en tout ? » Dites les prix avec l'unité : « 45 centimes ».",
        watch: "Faites souligner ce qui est acheté avant de regarder l'étagère et pointer chaque prix ajouté. Vérifiez que chaque total porte son unité. Les fiches ne montrent pas de pièces : dans chaque groupe, un élève compose le total avec de la monnaie factice.",
      },
    },
    '2:shopping-money#grandeurs-monnaie-2': {
      title: 'Problèmes de monnaie : la différence',
      objective: "Les élèves trouvent la différence entre deux prix en centimes : combien un article coûte de plus ou de moins qu'un autre.",
      note: {
        mistake: "Les élèves additionnent les deux prix parce qu'ils voient « de plus ». Ou ils écrivent le prix de l'article le plus cher au lieu de l'écart.",
        words: "Demandez : « Que cherche-t-on : combien en tout, ou l'écart entre les deux prix ? » Dites : « 45 centimes et 30 centimes : de 30 pour aller à 45, il manque 15. Le premier coûte 15 centimes de plus. » Acceptez les deux calculs : 45 − 30 ou 30 + … = 45.",
        watch: "Faites dire une phrase réponse avec l'unité. L'élève qui additionne relit la question et montre les deux prix sur une droite. Les fiches ne montrent pas de pièces : faites poser les deux prix en monnaie factice et chercher ce qu'il faut ajouter au moins cher.",
      },
    },

    // ── Périmètre et figures planes ──
    '3:perimeter': {
      title: 'Le tour du contour : le périmètre',
      objective: "Les élèves comptent les unités tout autour de rectangles dessinés sur un quadrillage et écrivent leur périmètre.",
      note: {
        mistake: "Les élèves comptent les carreaux du bord au lieu des côtés de carreaux, et un carreau du coin, qui a deux côtés sur le bord, n'est compté qu'une fois. Ou ils comptent les carreaux à l'intérieur.",
        words: "Dites : « Le périmètre, c'est la longueur du tour, comme une clôture. » Faites suivre le contour du doigt : « On compte les côtés, pas les carreaux. Marque l'endroit où tu commences. » Pour un rectangle : « Deux grands côtés et deux petits : 5 + 3 + 5 + 3. »",
        watch: "Vérifiez les coins : l'élève qui compte les carreaux trouve 4 de moins. Demandez « Est-ce la clôture ou la pelouse ? » pour séparer le tour de l'intérieur. L'élève sûr calcule le périmètre en doublant la somme d'un grand et d'un petit côté, puis cherche à l'oral un côté caché quand on lui donne le périmètre.",
      },
    },
    '3:same-perimeter': {
      title: 'Même tour, autre forme',
      objective: "Les élèves comptent le périmètre de plusieurs rectangles sur quadrillage et entourent celui qui a le même tour que le modèle.",
      note: {
        mistake: "Les élèves choisissent le rectangle qui a la même forme ou qui leur paraît de la même taille. Un rectangle long et fin leur semble avoir forcément un plus grand tour.",
        words: "Dites : « Même clôture, autre jardin. » Faites une boucle de ficelle et tirez-la en plusieurs rectangles : « La ficelle n'a pas changé de longueur : le tour est le même. » Faites compter les carreaux le long de chaque côté et écrire le périmètre de chaque rectangle.",
        watch: "Vérifiez que l'élève écrit le périmètre de chaque rectangle avant de choisir. Celui qui choisit à l'œil reprend la ficelle. L'élève sûr dessine lui-même un autre rectangle de même périmètre.",
      },
    },
    '3:right-angles#perimetre-figures': {
      title: "L'angle droit à l'équerre, avant les quadrilatères",
      objective: "Les élèves entourent les angles droits de figures variées, y compris penchées, après les avoir vérifiés avec l'équerre, pour préparer la reconnaissance du carré et du rectangle.",
      note: {
        mistake: "Au CE2, la plupart des élèves reconnaissent un angle droit posé à l'horizontale, mais pas dans un triangle ou une figure tournée. Beaucoup posent l'équerre de travers, son coin loin du sommet de l'angle, et concluent au hasard.",
        words: "Montrez comment placer l'équerre : « Le coin de l'équerre sur le sommet de l'angle, un bord de l'équerre le long d'un côté. L'autre côté est-il collé à l'autre bord ? » Pour chaque figure, faites dire combien elle a d'angles droits : « Le rectangle en a quatre ; ce triangle en a un. » Gardez les mots angle droit, sommet et côté au tableau pendant la séance.",
        watch: "Regardez le geste avant la réponse : l'élève qui fait glisser l'équerre jusqu'à ce que « ça colle à peu près » ne vérifie pas encore. Notez qui trouve les angles droits des figures penchées sans tourner la feuille. Ce relevé sert à la leçon suivante, où un rectangle se reconnaît à ses quatre angles droits.",
      },
    },
    '3:classify-quadrilaterals': {
      title: 'Les quadrilatères : carré et rectangle',
      objective: "Les élèves décident si chaque quadrilatère est un rectangle en vérifiant ses angles droits à l'équerre, et classent les carrés parmi les rectangles.",
      note: {
        mistake: "Les élèves disent qu'un carré n'est pas un rectangle parce qu'« un rectangle a deux grands côtés et deux petits ». Un rectangle penché est refusé, et un parallélogramme qui penche est pris pour un rectangle.",
        words: "Demandez : « Qu'est-ce qui fait un rectangle ? Quatre côtés et quatre angles droits. » Puis : « Le carré a-t-il quatre côtés et quatre angles droits ? Alors c'est un rectangle, un rectangle particulier. » Faites vérifier chaque coin avec l'équerre.",
        watch: "Demandez « Un carré est-il un rectangle ? » et écoutez la raison. L'élève qui répond « oui, parce qu'il a quatre angles droits » trie selon les propriétés, ce qui est le but de la leçon. Vérifiez les figures penchées : seule l'équerre tranche.",
      },
    },

    // ── La symétrie ──
    '2:symmetry-line': {
      title: 'Axe de symétrie ou pas ?',
      objective: "Les élèves décident si une ligne en pointillés est un axe de symétrie d'une figure, et entourent l'image qui est pareille des deux côtés.",
      note: {
        mistake: "Les élèves pensent que toute ligne qui coupe une figure en deux parties égales est un axe de symétrie. La diagonale d'un rectangle fait deux moitiés égales qui ne se superposent pas au pliage, et les élèves cochent quand même.",
        words: "Dites : « Un axe de symétrie est une ligne de pliage. Plie le long de la ligne : les deux côtés se superposent-ils exactement ? » Découpez un rectangle allongé, pas un carré, et pliez-le d'un coin à l'autre pour montrer deux parties égales qui ne se superposent pas.",
        watch: "Utilisez le pliage pour les premiers exemples. Écoutez les réponses pour les lignes en biais : c'est là que « deux moitiés égales » et « symétrique » se séparent. Pliez aussi un carré d'un coin à l'autre, pour que « une ligne en biais n'est jamais un axe » ne devienne pas la règle.",
      },
    },
    '2:symmetry-complete': {
      title: 'Compléter un dessin symétrique',
      objective: "Les élèves repassent la moitié en pointillés d'un dessin symétrique, puis colorient sur quadrillage les cases de l'autre côté de l'axe pour compléter un dessin simple.",
      note: {
        mistake: "Sur le quadrillage, les élèves recopient la moitié telle quelle, en la faisant glisser de l'autre côté au lieu de la retourner : une case à deux carreaux de l'axe est coloriée à deux carreaux du bord opposé. Sur la fiche à repasser, l'autre moitié est déjà là et ils repassent sans voir que chaque partie a sa partenaire de l'autre côté.",
        words: "Dites : « Compte les carreaux depuis l'axe. Deux carreaux de ce côté, deux carreaux de l'autre côté. » Travaillez ligne par ligne. Vérifiez avec un petit miroir posé sur l'axe : « Le miroir montre-t-il ce que tu as colorié ? »",
        watch: "Regardez les cases les plus éloignées de l'axe : une copie glissée les met contre l'axe. Donnez un miroir à l'élève dont le dessin paraît décalé et laissez-le trouver la différence. Sur la fiche à repasser, faites montrer une partie puis sa partenaire de l'autre côté.",
      },
    },
    '2:symmetry-complete#symetrie': {
      title: 'La symétrie sur quadrillage',
      objective: "Les élèves colorient les cases de l'autre côté d'un axe vertical pour rendre symétriques des dessins sur quadrillage, de plus en plus détaillés.",
      note: {
        mistake: "Les élèves font glisser la moitié au lieu de la retourner, surtout sur les dessins détaillés. Ils perdent une ligne en route et décalent tout le bas du dessin d'un carreau.",
        words: "Dites : « Ligne par ligne : combien de carreaux depuis l'axe ? Le même nombre de l'autre côté. » Faites cocher chaque ligne terminée. Vérifiez au miroir posé sur l'axe.",
        watch: "Commencez la correction par les cases les plus loin de l'axe. Pour la fiche difficile, faites d'abord traiter une ligne sur deux, puis compléter. L'élève sûr invente une moitié de dessin pour son voisin.",
      },
    },
    '2:symmetry-complete#symetrie-2': {
      title: 'Symétrie : axe horizontal',
      objective: "Les élèves complètent des dessins symétriques sur quadrillage quand l'axe est horizontal, en coloriant les cases sous l'axe, puis des dessins à axe vertical comme le cœur et le papillon.",
      note: {
        mistake: "Avec un axe horizontal, les élèves recopient le haut en dessous dans le même ordre, sans le retourner : la ligne la plus haute se retrouve juste sous l'axe. Ou ils continuent de chercher l'image à gauche et à droite.",
        words: "Dites : « L'axe est couché. On compte les lignes depuis l'axe : une ligne au-dessus, une ligne au-dessous ; trois lignes au-dessus, trois lignes au-dessous. » Faites pivoter la feuille d'un quart de tour pour retrouver un axe vertical.",
        watch: "Regardez la ligne la plus éloignée de l'axe : dans une copie non retournée, elle est collée à l'axe. Faites vérifier au miroir posé sur l'axe horizontal. L'élève sûr dit, pour un dessin fini, s'il a aussi un axe vertical.",
      },
    },
    '3:symmetry': {
      title: "Combien d'axes de symétrie ?",
      objective: "Les élèves cherchent tous les axes de symétrie de figures planes et écrivent combien chaque figure en a.",
      note: {
        mistake: "Les élèves trouvent l'axe vertical et s'arrêtent. Ils oublient l'axe horizontal et les axes en biais, ou comptent les diagonales d'un rectangle allongé, qui ne sont pas des axes.",
        words: "Dites : « Essaie tous les pliages : de haut en bas, de gauche à droite, d'un coin à l'autre. » Avec des figures découpées : « Plie. Les deux moitiés se superposent-elles exactement ? » Demandez : « Le carré a 4 axes. Pourquoi le rectangle qui n'est pas un carré n'en a-t-il que 2 ? »",
        watch: "Distribuez des figures en papier à plier. Vérifiez le rectangle allongé : l'élève qui écrit 4 ne l'a pas plié le long d'une diagonale.",
      },
    },

    // ── Les fractions ──
    '3:fraction-number-line': {
      title: 'Les fractions sur la droite graduée',
      objective: "Les élèves lisent la fraction marquée par un point sur une droite graduée de 0 à 1 partagée en parts égales, et l'entourent parmi plusieurs fractions.",
      note: {
        mistake: "Les élèves comptent les graduations, celles de 0 et de 1 comprises, et prennent ce nombre pour le dénominateur : une droite partagée en 4 intervalles a 5 graduations et devient des « cinquièmes ». Ou ils comptent les graduations jusqu'au point en disant 1 à zéro.",
        words: "Dites : « Compte les INTERVALLES entre 0 et 1, pas les graduations. Quatre parts égales : chacune est un quart. Le dénominateur, le nombre du bas, est 4. » Puis avancez depuis zéro : « un quart, deux quarts, trois quarts. Le point est à trois quarts. » Demandez : « Où est quatre quarts ? »",
        watch: "Demandez comment l'élève a trouvé le nombre du bas. « J'ai compté les traits » montre qu'il a compté les graduations ; pliez une bande de papier en quatre et posez-la sous la droite pour montrer les quatre intervalles.",
      },
    },
    '3:fraction-number-line#fractions': {
      title: 'Écrire et placer une fraction sur la droite',
      objective: "Les élèves écrivent la fraction qui correspond à un point sur une droite graduée de 0 à 1, puis placent eux-mêmes un point pour une fraction donnée.",
      note: {
        mistake: "Les élèves comptent les graduations au lieu des intervalles et se trompent de dénominateur. Pour placer une fraction, ils mettent le point sur la graduation dont le numéro est le numérateur en comptant depuis 1 au lieu de 0.",
        words: "Dites : « D'abord, combien d'intervalles entre 0 et 1 ? C'est le dénominateur. Puis avance depuis 0, un intervalle à la fois : un sixième, deux sixièmes… » Faites lire la fraction en entier : « trois sixièmes ».",
        watch: "Pour la fiche où l'élève place le point, vérifiez qu'il compte les sauts à partir de 0. L'élève sûr remarque que la graduation de 1 peut s'écrire quatre quarts ou six sixièmes.",
      },
    },
    '3:line-plot-halves': {
      title: 'Les demis : des mesures non entières',
      objective: "Les élèves lisent un diagramme où des croix sont placées au-dessus de nombres entiers et de demis (1, 1 et demi, 2…) et écrivent combien il y a de croix au-dessus de chaque nombre.",
      note: {
        mistake: "Les élèves sautent les marques des demis et ne lisent que les nombres entiers : une croix à 2 et demi est rangée à 2 ou à 3. Ils confondent aussi le nombre écrit sous une pile et le nombre de croix de la pile.",
        words: "Lisez la droite à voix haute ensemble : « 1, 1 et demi, 2, 2 et demi. » Demandez : « Combien d'objets mesurent 2 et demi ? Compte les croix au-dessus de cette marque. » Distinguez toujours : « le nombre sous la pile, c'est la mesure ; les croix, c'est combien d'objets ».",
        watch: "Posez une question dont la réponse est sur une marque de demi. L'élève qui répond pour le nombre entier le plus proche ne lit pas encore les demis. Ce type de diagramme n'est pas au programme du cycle 2 : gardez-le comme lecture de graduations, au service des demis.",
      },
    },
    '3:equivalent-fractions': {
      title: 'Fractions égales : même quantité, autre nom',
      objective: "Les élèves relient chaque image à la fraction qui représente la même quantité, avec un autre numérateur et un autre dénominateur (1/2 et 2/4).",
      note: {
        mistake: "Les élèves cherchent une fraction avec les mêmes nombres que l'image et n'en trouvent pas. Pour eux, deux fractions écrites avec des nombres différents ne peuvent pas être égales : un demi et deux quarts sont deux quantités différentes.",
        words: "Pliez une bande de papier en deux, puis encore en deux : « Un demi, c'est la même quantité que deux quarts. On n'a rien ajouté. » Dites : « Autre nom, même quantité : ce sont des fractions égales. » Demandez : « Combien de sixièmes couvrent la même place qu'un demi ? »",
        watch: "Faites poser deux bandes de fractions l'une au-dessus de l'autre et comparer où s'arrête la partie coloriée. L'élève qui a besoin que les nombres soient pareils plie du papier avant de travailler sur la fiche.",
      },
    },
    '3:fraction-of-set': {
      title: "La fraction d'une collection",
      objective: "Les élèves entourent une fraction d'une collection d'images (un tiers, deux tiers, trois quarts…) et écrivent combien d'images cela fait.",
      note: {
        mistake: "Les élèves entourent autant d'images que le dénominateur : 3 images pour un tiers. Quand le numérateur dépasse 1 (deux tiers), ils trouvent un groupe et s'arrêtent.",
        words: "Dites : « Le dénominateur, le nombre du bas, dit combien de groupes égaux faire. Des tiers : je fais 3 groupes égaux. Un tiers, c'est UN des groupes. » Reliez à la division : « 12 en 3 groupes égaux : 4 par groupe. Le tiers de 12, c'est 4. » Pour deux tiers : « Le numérateur dit combien de groupes je prends : deux groupes, 4 et 4, 8. »",
        watch: "Vérifiez que les groupes entourés sont égaux avant de regarder le nombre. L'élève qui sait que 12 : 3 = 4 et entoure quand même 3 images n'a pas relié la fraction à la division : faites-lui d'abord distribuer 12 jetons en 3 groupes égaux.",
      },
    },
  },
};

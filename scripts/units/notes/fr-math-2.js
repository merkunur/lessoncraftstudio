'use strict';
/**
 * Notes de l'enseignant, français, mathématiques CE1 (Daily Teaching System). Écrites à partir de ce que les fiches
 * françaises de chaque leçon IMPRIMENT (out/units/author-fr-math-b.md) et de la progression française
 * (docs/daily-teaching-system/year/YEAR-ADAPT.fr.math.md), pour une classe de CE1 en France : tableau de numération,
 * calcul posé avec retenue, euros et centimes, « 2 h 30 » et « deux heures et demie ». Pas une traduction des notes anglaises.
 */
module.exports = {
  loc: 'fr',
  points: {
    // ── Calcul mental : les tables d'addition ──
    '1:fluency-within-20#tables-addition-2': {
      title: "Calcul mental : additions et soustractions jusqu'à 20",
      objective: "Les élèves calculent de tête des additions et des soustractions jusqu'à 20 en s'appuyant sur les résultats qu'ils connaissent, et lancent le rituel quotidien de calcul mental.",
      note: {
        mistake: "Beaucoup d'élèves recomptent chaque calcul sur leurs doigts depuis 1, même 5 + 1 ou 4 + 4, parce que le comptage leur a toujours donné le bon résultat. Quand on les presse, ils cessent de compter et devinent. En soustraction, ils reculent un par un et se trompent d'un en comptant le nombre de départ.",
        words: "Demandez : « Quels calculs connais-tu par cœur ? Lesquels peux-tu retrouver à partir d'un calcul que tu connais ? » Par exemple : « Je sais que 7 + 7 = 14, donc 7 + 8, c'est un de plus : 15. » Pour la soustraction : « 13 − 5, c'est combien pour aller de 5 à 13 ? »",
        watch: "Notez pour chaque élève les calculs qu'il compte encore et inscrivez-les sur la fiche de suivi : ce sont eux que vous reprendrez dans le rituel du début de chaque séance. Ne chronométrez pas ces fiches en début d'année. L'élève qui répond juste sans compter à la plupart des additions passe à la fiche des soustractions.",
      },
    },
    '1:fluency-within-20#tables-addition-3': {
      title: 'Soustraire en passant par la dizaine',
      objective: "Les élèves soustraient jusqu'à 20 en reculant d'abord jusqu'à 10 sur la droite numérique, puis en faisant un second saut pour le reste (13 − 5 = 13 − 3 − 2).",
      note: {
        mistake: "Les élèves décomposent mal le nombre à enlever : pour 13 − 5, ils reculent de 3 jusqu'à 10, puis encore de 5 au lieu de 2. D'autres font un seul grand saut et comptent les graduations une par une. Certains écrivent la taille du dernier saut au lieu du nombre d'arrivée.",
        words: "Dites : « 13 − 5. Combien faut-il enlever pour arriver à 10 ? 3. J'ai déjà enlevé 3, il me reste 2 à enlever : 10 − 2 = 8. » Faites dire la décomposition : « 5, c'est 3 et encore 2. » Demandez à chaque fois : « Où arrives-tu après le premier saut ? »",
        watch: "Regardez si l'élève écrit le nombre d'arrivée de chaque saut et si les deux sauts font bien le nombre enlevé. Celui qui se trompe sur le reste retravaille d'abord les décompositions de 5 à 9 avec les doigts ou la boîte de dix. Celui qui réussit essaie sans la droite : « 14 − 6, dis-moi tes deux sauts. »",
      },
    },
    '1:doubles-halves#tables-addition': {
      title: 'Doubles et moitiés sans images',
      objective: "Les élèves donnent de tête le double des nombres jusqu'à 10 et la moitié des nombres pairs jusqu'à 20, sans images.",
      note: {
        mistake: "Certains élèves pensent que doubler, c'est ajouter 2 : le double de 6 devient 8. Pour la moitié, ils enlèvent un peu au hasard et ne vérifient pas que les deux parts sont égales ; la moitié de 14 devient 6. Sans images, ceux qui n'ont pas mémorisé les doubles n'ont plus rien à compter.",
        words: "Dites : « Le double, c'est deux fois le même nombre : le double de 6, c'est 6 + 6. » Pour la moitié : « La moitié, c'est partager en deux parts égales. La moitié de 14, c'est 7, parce que 7 + 7 = 14. » Faites réciter les doubles en écho, « 6 et 6, 12 ; 7 et 7, 14 », puis demandez-les dans le désordre.",
        watch: "Repérez qui connaît les doubles jusqu'à 10 + 10 sans compter et qui montre encore ses doigts. Sur la fiche des moitiés, faites vérifier par le double : « Si la moitié de 16 est 8, alors 8 + 8 doit faire 16. » Ceux qui hésitent reprennent les doubles avec les deux mains ou deux rangées de la boîte de dix.",
      },
    },
    '1:fact-families#tables-addition-2': {
      title: "Familles d'opérations jusqu'à 20",
      objective: "Les élèves utilisent les trois nombres du toit pour écrire les deux additions et les deux soustractions d'une même famille jusqu'à 20, puis retrouvent le nombre caché dans chaque opération.",
      note: {
        mistake: "Les élèves écrivent facilement 8 + 6 = 14 et 6 + 8 = 14, puis 6 − 14 = 8 ou 8 − 6 = 14 : ils déplacent les nombres sans se demander lequel est le tout. Sur la fiche du nombre caché, ils additionnent les deux nombres écrits même quand le tout est déjà là.",
        words: "Demandez : « Quel nombre est le tout ? Quelles sont les deux parties ? » Puis : « Les deux parties ensemble font le tout. Le tout moins une partie, c'est l'autre partie. » Lisez la famille à voix haute : « 8 + 6 = 14, 6 + 8 = 14, 14 − 6 = 8, 14 − 8 = 6. »",
        watch: "Vérifiez que chaque soustraction commence par le tout. Sinon, reprenez les trois nombres avec des jetons : cachez une partie et demandez ce qu'il reste. L'élève qui trouve le nombre caché en pensant à l'addition (« 6 + ? = 14 ») a compris le lien entre les deux opérations.",
      },
    },

    // ── Les nombres jusqu'à 1 000 ──
    '2:bundle-ten-ones': {
      title: 'Faire des dizaines',
      objective: "Les élèves entourent des groupes de 10 unités pour former des dizaines et écrivent combien il y a de dizaines et combien d'unités il reste.",
      note: {
        mistake: "Les élèves entourent un groupe d'environ dix sans compter, ou ils forment une dizaine puis recomptent ses unités avec les unités restées dehors : 14 devient 1 dizaine et 14 unités. Certains écrivent seulement le nombre de groupes entourés et oublient les unités qui restent.",
        words: "Dites : « Dix unités font une dizaine. Entoure exactement dix et vérifie. » Puis : « Les unités dans le rond forment maintenant une dizaine ; on ne compte plus que les unités restées dehors. » Demandez : « Peux-tu faire encore une dizaine ? Comment le sais-tu ? » et lisez le résultat : « 3 dizaines et 4 unités, c'est 34. »",
        watch: "Regardez qui compte seulement les unités restées dehors et qui recompte tout. Faites d'abord fabriquer des dizaines à la main, avec des cubes emboîtables ou des bûchettes et des élastiques ; la fiche vient après. L'élève sûr dit combien il manque d'unités pour faire une dizaine de plus.",
      },
    },
    '2:bundle-ten-ones#nombres-jusqu-a-1000': {
      title: 'Dix dizaines font une centaine',
      objective: "Les élèves lisent des collections de blocs où une sorte dépasse neuf (par exemple 12 dizaines ou 15 unités), font les échanges nécessaires et écrivent le nombre.",
      note: {
        mistake: "Les élèves écrivent ce qu'ils comptent, sorte par sorte, sans échanger : 3 centaines, 12 dizaines et 5 unités deviennent 3125. D'autres échangent bien dix unités contre une dizaine mais oublient d'ajouter cette dizaine aux autres.",
        words: "Dites : « Dans un nombre, chaque rang n'a qu'un seul chiffre. 12 dizaines, c'est trop : dix dizaines font une centaine. » Faites dire l'échange : « 12 dizaines, c'est 1 centaine et 2 dizaines. » Puis : « 3 centaines et 1 centaine, 4 centaines ; 2 dizaines ; 5 unités : 425. »",
        watch: "Vérifiez les nombres où une sorte dépasse neuf : un nombre à quatre chiffres ou un « 12 » dans un rang montre que l'échange n'a pas été fait. Faites placer les blocs dans le tableau de numération et échanger avec du vrai matériel avant d'écrire. L'élève sûr dit combien il y a de dizaines en tout dans 425 (42).",
      },
    },
    '2:read-build-3-digit': {
      title: 'Centaines, dizaines, unités',
      objective: "Les élèves lisent un nombre à trois chiffres représenté par des centaines, des dizaines et des unités, l'écrivent en chiffres et le placent dans le tableau de numération.",
      note: {
        mistake: "Les élèves écrivent ce qu'ils voient et oublient un rang vide : 2 plaques et 6 petits cubes deviennent 26. Quand on leur dit un nombre, ils écrivent ce qu'ils entendent : « deux-cent-six » devient 2006 et « trois-cent-quatre-vingts » devient 30080.",
        words: "Comptez rang par rang : « 100, 200… 210, 220… 221, 222. » Dites : « Chaque rang a besoin d'un chiffre. Pas de dizaines ? J'écris 0 pour garder la place. » Demandez : « Dans 206, que vaut le 2 ? Et le 0 ? Et le 6 ? »",
        watch: "Commencez par vérifier les nombres qui ont un zéro aux dizaines ou aux unités. L'élève qui écrit 26 pour 2 centaines et 6 unités garde le tableau de numération à côté de chaque nombre pour l'instant. Faites lire à voix haute des nombres entre 700 et 999 : derrière « sept-cent-quatre-vingt-dix », il faut retrouver 7 centaines et 9 dizaines.",
      },
    },
    '2:expanded-form-digit-value': {
      title: 'La valeur des chiffres',
      objective: "Les élèves associent des blocs à leur décomposition (300 + 40 + 5) et donnent la valeur d'un chiffre souligné dans un nombre à trois chiffres.",
      note: {
        mistake: "Les élèves disent qu'un 4 souligné vaut « 4 » où qu'il soit. Pour 345, ils entourent 300 + 4 + 5 et lisent le chiffre des dizaines comme des unités.",
        words: "Demandez : « À quel rang est ce chiffre ? Au rang des dizaines : ce sont 4 dizaines. Combien valent 4 dizaines ? » (40.) Dites le nombre en morceaux : « 345, c'est 300 et 40 et 5. » Écrivez-le des deux façons et lisez-le des deux façons.",
        watch: "Demandez la valeur du même chiffre à deux places, comme dans 44 ou 404. L'élève qui répond « quatre » les deux fois nomme le chiffre, pas sa valeur. L'élève prêt va plus loin : « Le chiffre des dizaines de 345 est 4, mais combien y a-t-il de dizaines en tout dans 345 ? » (34.)",
      },
    },
    '2:expanded-form-digit-value#nombres-jusqu-a-1000': {
      title: 'Décomposer et recomposer les nombres',
      objective: "Les élèves assemblent des centaines, des dizaines et des unités pour écrire un nombre à trois chiffres, et décomposent un nombre en centaines, dizaines et unités, même quand un rang vaut zéro.",
      note: {
        mistake: "Quand un rang est vide, les élèves l'oublient : 400 + 7 devient 47, et 507 se décompose en 500 + 70. D'autres collent les morceaux les uns après les autres : 300 + 20 + 6 devient 300206.",
        words: "Dites : « 400 + 7 : combien de centaines ? 4. De dizaines ? Aucune : j'écris 0. D'unités ? 7. Le nombre est 407. » Faites lire chaque décomposition des deux façons : « 3 centaines, 2 dizaines, 6 unités » et « 300 + 20 + 6 ». Demandez : « Ton nombre a-t-il bien trois chiffres ? »",
        watch: "Regardez en premier les lignes où une partie manque (pas de dizaines, pas d'unités). L'élève qui écrit 47 pour 400 + 7 place chaque partie dans le tableau de numération avant d'écrire. Celui qui réussit décompose un nombre d'une autre façon : « 345, c'est aussi 34 dizaines et 5 unités. »",
      },
    },
    '2:skip-count-5-10-100': {
      title: 'Compter de 5 en 5, de 10 en 10',
      objective: "Les élèves comptent de 5 en 5 jusqu'à 50 et de 10 en 10 jusqu'à 100 en reliant les points dans l'ordre, puis prolongent ces suites à l'oral au-delà de 100.",
      note: {
        mistake: "Les élèves récitent la comptine depuis le début mais ne savent pas repartir d'un nombre au milieu. Dans le dessin, ils relient le point le plus proche au lieu du nombre suivant, ou confondent 15 et 50. De 10 en 10, beaucoup bloquent après 60 : « soixante-dix » et « quatre-vingts » ne s'entendent pas comme 7 et 8 dizaines.",
        words: "Dites : « Dis le nombre où tu es, ajoute 5 dans ta tête, trouve ce nombre, puis trace. » Comptez de 10 en 10 sur le tableau des nombres et demandez : « Que remarques-tu au chiffre des unités ? » Reliez les mots aux dizaines : « soixante-dix, 7 dizaines ; quatre-vingts, 8 dizaines ; quatre-vingt-dix, 9 dizaines. »",
        watch: "Arrêtez un élève au milieu du dessin et demandez ce qui vient après. Celui qui recommence à 5 connaît une chanson ; repartir de 35 est le vrai savoir-faire. Les fiches s'arrêtent à 50 et à 100 : terminez par un tour oral qui part au-delà de 100, « 285, 290, 295… », « 340, 350, 360… », « 200, 300, 400… ».",
      },
    },
    '2:compare-order-3-digit': {
      title: 'Comparer et ranger les nombres à trois chiffres',
      objective: "Les élèves comparent deux nombres à trois chiffres avec les signes <, > ou =, et rangent quatre nombres du plus petit au plus grand.",
      note: {
        mistake: "Les élèves décident d'après le plus grand chiffre, où qu'il soit : « 199 est plus grand que 201 à cause des 9 ». Quand les centaines sont égales, ils sautent aux unités sans regarder les dizaines. Beaucoup confondent encore les signes < et >.",
        words: "Dites : « On commence à gauche. On compare les centaines. Égales ? Alors les dizaines. Égales ? Alors les unités. » Lisez la phrase finie : « 402 est plus grand que 398. » Pour le signe : « La pointe montre le plus petit nombre. » Pour ranger : « Cherche le plus petit nombre et écris 1 à côté. Puis cherche le plus petit de ceux qui restent. »",
        watch: "Utilisez des paires comme 398 et 402 pour voir qui compare rang par rang depuis la gauche. Quand l'élève range quatre nombres, repérez celui qui ne compare que deux voisins sans vérifier toute la rangée. L'élève sûr intercale : « Trouve un nombre compris entre 398 et 402. »",
      },
    },
    '2:number-line-not-from-zero': {
      title: 'La droite graduée qui ne commence pas à zéro',
      objective: "Les élèves lisent le nombre montré par une flèche sur une droite graduée qui commence à 40 ou à 60, et trouvent l'écart entre les graduations pour écrire les nombres manquants.",
      note: {
        mistake: "Les élèves comptent les graduations depuis le bout gauche, 1, 2, 3…, comme si la droite commençait à zéro. Ou ils partent d'un nombre écrit et comptent cette graduation comme le premier saut : ils tombent à un près. Sur la droite à compléter, ils supposent que chaque graduation vaut 1 sans regarder les nombres écrits.",
        words: "Demandez avant tout : « Par quel nombre commence cette droite ? Combien vaut un pas d'une graduation à la suivante ? » Dites : « Pars du nombre écrit le plus proche. Avance ou recule. » Faites vérifier : « Ton nombre est-il bien entre les deux nombres écrits qui l'entourent ? »",
        watch: "Repérez les réponses comme 3 ou 7 sur une droite de 40 à 60 : l'élève n'a pas regardé les nombres écrits. Faites dire à chaque élève le nombre de départ et la valeur d'un pas avant d'écrire. Sur la dernière fiche, l'élève prêt trouve seul que les graduations ne vont pas de 1 en 1.",
      },
    },
    '2:round-to-ten': {
      title: 'Encadrer entre deux dizaines, arrondir',
      objective: "Les élèves encadrent un nombre à deux chiffres entre deux dizaines qui se suivent et l'arrondissent à la dizaine la plus proche, sur la droite graduée puis avec la règle du chiffre des unités.",
      note: {
        mistake: "Les élèves arrondissent toujours en dessous en effaçant les unités (47 devient 40), ou ils arrondissent 47 à 57. Pour un nombre qui finit par 5, il n'y a pas de dizaine plus proche et ils ne savent pas de quel côté aller.",
        words: "Demandez d'abord : « Entre quelles dizaines est 47 ? » (40 et 50.) Écrivez l'encadrement 40 < 47 < 50 et demandez : « De laquelle est-il le plus proche ? » Dites : « Le chiffre des unités décide : de 0 à 4, on garde la dizaine du dessous ; de 5 à 9, on va à la dizaine du dessus. 45 est pile au milieu : on a convenu d'arrondir à 50. »",
        watch: "Demandez l'encadrement avant la réponse. L'élève qui ne sait pas nommer les deux dizaines applique la règle sans droite graduée en tête : ramenez-le au point sur la droite. Celui qui réussit encadre des nombres à trois chiffres : 347 est entre 340 et 350.",
      },
    },

    // ── Additionner et soustraire jusqu'à 100 ──
    '2:hundreds-chart-moves': {
      title: 'Les sauts dans le tableau des nombres',
      objective: "Les élèves suivent des flèches dans le tableau des nombres jusqu'à 100 (en haut 10 de moins, en bas 10 de plus, à gauche 1 de moins, à droite 1 de plus) et écrivent le nombre d'arrivée.",
      note: {
        mistake: "Les élèves confondent les sens : monter leur semble « plus », alors ils ajoutent 10 pour une flèche vers le haut. Avec plusieurs flèches, ils font un saut, oublient le nombre atteint et repartent du nombre de départ.",
        words: "Faites dire chaque saut : « En bas, c'est 10 de plus : 34, 44. À droite, 1 de plus : 45. » Demandez : « Je monte d'une ligne. Le nombre est-il plus grand ou plus petit ? Vérifie dans le tableau. » Laissez écrire le nombre atteint après chaque flèche.",
        watch: "Observez qui doit regarder le tableau et qui fait le saut de tête. Vérifiez d'abord les flèches vers le haut : l'élève qui ajoute sur une flèche montante pense « plus haut, c'est plus ». Sur la fiche du nombre mystère, l'élève prêt explique pourquoi les deux chemins arrivent sur la même case.",
      },
    },
    '1:open-number-line#additionner-soustraire-100': {
      title: 'Additionner et soustraire sur la droite vide',
      objective: "Les élèves additionnent et soustraient des nombres à deux chiffres jusqu'à 100 sur une droite numérique vide : ils placent le nombre de départ, dessinent leurs sauts et écrivent le résultat.",
      note: {
        mistake: "Les élèves sautent dans le mauvais sens pour une soustraction, ou ils dessinent beaucoup de sauts de 1 et perdent le compte. Certains écrivent la taille du dernier saut comme résultat au lieu du nombre d'arrivée.",
        words: "Demandez : « D'où pars-tu ? Tu avances ou tu recules ? Quelle est la taille de ton premier saut ? » Dites : « Saute d'abord les dizaines, puis les unités », ou « Saute jusqu'à la dizaine suivante, puis le reste. » Faites montrer au tableau deux façons pour le même calcul : 47 + 25, c'est 47, 67, 72, ou 47, 50, 72.",
        watch: "Regardez si l'élève écrit le nombre d'arrivée sous chaque saut : une droite avec des sauts mais sans nombres ne peut être vérifiée ni par l'élève ni par vous. L'élève qui fait de grands sauts justes peut garder les étapes dans sa tête et n'écrire que le résultat.",
      },
    },
    '1:mental-math-to-100#additionner-soustraire-100': {
      title: 'Additionner les dizaines et les unités',
      objective: "Les élèves additionnent deux nombres à deux chiffres en ajoutant les dizaines, puis les unités, puis les deux résultats, et calculent de tête des additions jusqu'à 100.",
      note: {
        mistake: "Les élèves ajoutent les dizaines aux unités : 34 + 20 = 36. Sur la fiche en trois étapes, ils calculent bien 30 + 20 et 4 + 5, puis oublient d'assembler les deux résultats ou écrivent 509 pour 50 + 9.",
        words: "Demandez : « Combien de dizaines dans 34 ? Trois. J'en ajoute deux. Combien de dizaines maintenant ? Et les unités ? » Comptez de 10 en 10 à partir du nombre : « 34, 44, 54. » Dites : « Les dizaines avec les dizaines, les unités avec les unités, puis on rassemble : 50 et 9, 59. »",
        watch: "Observez qui compte de 1 en 1 et qui change le chiffre des unités. L'élève qui sait 30 + 20 mais pas 34 + 20 construit encore quelques fois le nombre avec des barres de dix et des cubes, puis ajoute des barres entières. L'élève sûr donne le résultat de tête et explique ce qu'il a fait.",
      },
    },
    '2:subtract-with-blocks': {
      title: 'Soustraire en cassant une dizaine',
      objective: "Les élèves soustraient des nombres à deux chiffres avec le matériel dessiné : quand les unités ne suffisent pas, ils cassent une dizaine en dix unités, rayent ce qu'ils enlèvent et écrivent ce qui reste.",
      note: {
        mistake: "Quand il n'y a pas assez d'unités, les élèves enlèvent le plus petit chiffre du plus grand dans chaque rang (52 − 17 devient 45), ou disent que c'est impossible. Après avoir cassé une dizaine, certains oublient de rayer la barre et comptent encore toutes les dizaines.",
        words: "Dites : « Je dois enlever 7 unités et je n'en ai que 2. Je casse une dizaine : je raye une barre et je dessine dix points. Maintenant j'ai 12 unités. » Demandez : « Combien reste-t-il de dizaines après l'échange ? » Faites rayer sur la fiche chaque bloc enlevé avant de compter ce qui reste.",
        watch: "Vérifiez la case oui ou non : l'élève doit regarder les unités avant de soustraire. Regardez surtout les calculs où le deuxième nombre a plus d'unités que le premier ; l'élève qui écrit la différence des chiffres casse encore quelques vraies dizaines (barres de cubes, bûchettes). L'élève sûr dit à l'avance, sans dessiner, s'il faudra casser une dizaine.",
      },
    },
    '2:column-method#additionner-soustraire-100': {
      title: 'Additions et soustractions posées',
      objective: "Les élèves effectuent en colonnes des additions et des soustractions de nombres à deux chiffres, en commençant par les unités et en posant une retenue quand l'addition des unités dépasse 9.",
      note: {
        mistake: "Les élèves écrivent une somme à deux chiffres sous la colonne des unités (27 + 15 devient 312), ou ils notent la retenue et oublient de l'ajouter. Ceux qui commencent par les dizaines n'ont plus de place pour la retenue. En soustraction, ils enlèvent le plus petit chiffre du plus grand, même quand le petit est en haut.",
        words: "Dites : « On commence toujours par les unités. 7 + 5 = 12 : 1 dizaine et 2 unités. J'écris 2 et je pose la retenue en haut de la colonne des dizaines. » Faites dire ce que vaut la petite retenue : « une dizaine », pas « un ». Insistez sur l'alignement : « les unités sous les unités, les dizaines sous les dizaines ».",
        watch: "Demandez à un élève d'expliquer la retenue ; s'il répond « c'est juste un 1 », revenez aux cubes et refaites l'échange. Faites comparer le résultat à un ordre de grandeur : « 27 + 15, c'est à peu près 30 + 15, environ 45. » Quand l'élève pose lui-même l'opération sur son cahier, vérifiez l'alignement des chiffres.",
      },
    },
    '2:column-method#additionner-soustraire-100-2': {
      title: 'Additionner trois ou quatre nombres posés',
      objective: "Les élèves additionnent en colonnes trois ou quatre nombres à deux chiffres, en cherchant d'abord dans les unités deux chiffres qui font dix et en écrivant la retenue dans la petite case au-dessus des dizaines.",
      note: {
        mistake: "Avec trois ou quatre nombres, les élèves perdent le fil dans la colonne des unités et oublient un chiffre. Quand les unités dépassent 19, ils posent une retenue de 1 au lieu de 2. D'autres oublient d'ajouter la retenue aux dizaines.",
        words: "Dites : « Dans les unités, cherche deux chiffres qui font 10 : 7 et 3, ça fait 10. Ajoute le reste : 10 et 8, 18. » Puis : « 18 unités, c'est 1 dizaine et 8 unités : j'écris 8 et la retenue 1 dans la petite case. » Faites pointer chaque chiffre de la colonne au fur et à mesure.",
        watch: "Vérifiez que l'élève pointe ou barre chaque chiffre déjà ajouté. Regardez la petite case : la retenue est le nombre de dizaines des unités, 2 si les unités font 23. L'élève à l'aise cherche aussi deux chiffres qui font dix dans la colonne des dizaines.",
      },
    },
    '2:add-sub-within-100-practice': {
      title: "S'entraîner : pyramides et labyrinthes",
      objective: "Les élèves additionnent et soustraient des nombres jusqu'à 100 pour remplir des pyramides de nombres et suivre une route dans un labyrinthe de calcul.",
      note: {
        mistake: "Les élèves ajoutent les dizaines et les unités et oublient l'échange quand les unités dépassent 9 : 28 + 15 devient 313 ou 33. Dans la pyramide, ils additionnent deux briques qui ne sont pas juste sous la brique à remplir. Dans le labyrinthe, une seule erreur se reporte sur toute la route et ils ne reviennent pas la chercher.",
        words: "Dites : « Chaque brique est la somme des deux briques juste en dessous. » Puis : « 28 + 15 : 20 et 10, 30 ; 8 et 5, 13 ; 30 et 13, 43. » Pour le labyrinthe : « Écris le nombre à chaque panneau. Si tu n'arrives pas sur le nombre de la grue, vérifie chaque étape. »",
        watch: "Laissez les élèves poser leurs calculs à côté de la pyramide. Celui qui a les briques du bas justes et une brique fausse près du sommet a fait une seule erreur qui est remontée ; celui qui n'a rien de juste ne voit peut-être pas quelles briques additionner. L'élève rapide invente une pyramide pour son voisin.",
      },
    },

    // ── Résoudre des problèmes jusqu'à 100 ──
    '2:two-step-word-problems': {
      title: "Problèmes jusqu'à 100 avec un schéma en barres",
      objective: "Les élèves résolvent des problèmes additifs en une étape jusqu'à 100 : ils placent les nombres connus et le nombre cherché dans un schéma en barres, écrivent le calcul et une phrase réponse.",
      note: {
        mistake: "Les élèves prennent les deux nombres de l'énoncé et les additionnent, quoi que dise l'histoire, ou ils choisissent l'opération d'après un seul mot (« de plus », « en tout »). Dans le schéma, ils mettent le point d'interrogation sur une partie alors qu'on cherche le tout. Sur la deuxième fiche, ils ne voient pas que la question manque et calculent quand même.",
        words: "Demandez : « Que se passe-t-il dans l'histoire ? Que cherche-t-on : le tout ou une partie ? » Dites : « La grande barre, c'est le tout ; les deux petites, ce sont les parties. Si on cherche le tout, on additionne ; si on cherche une partie, on soustrait. » Faites toujours finir par une phrase réponse.",
        watch: "Faites raconter l'histoire avec ses mots avant d'écrire un nombre. L'élève qui sait mimer l'histoire avec du matériel mais écrit le mauvais signe a besoin du lien entre le schéma et le calcul, pas de compter davantage. Quand la question manque, écoutez si la question écrite correspond bien aux nombres donnés.",
      },
    },
    '2:two-step-word-problems#problemes-100': {
      title: 'Combien au début ?',
      objective: "Les élèves résolvent des problèmes jusqu'à 100 où l'on cherche ce qu'il y avait au début, à l'aide d'un schéma en barres, d'un calcul et d'une phrase réponse.",
      note: {
        mistake: "Les élèves font l'opération que l'histoire raconte : « il en a donné 25, il en reste 38 », alors ils calculent 38 − 25 au lieu de 38 + 25. Ils oublient que le nombre du début est le tout.",
        words: "Demandez : « Au début, il y en avait plus ou moins qu'à la fin ? » Puis : « Le début, c'est le tout. Ce qui est parti et ce qui reste, ce sont les deux parties. » Faites écrire le point d'interrogation dans la grande barre, puis : « Pour retrouver le tout, j'additionne les deux parties : 25 + 38. »",
        watch: "Vérifiez que le point d'interrogation est dans la barre du tout. Faites contrôler chaque réponse en rejouant l'histoire : « Il en avait 63, il en donne 25, il lui en reste bien 38 ? » L'élève qui vérifie ainsi tout seul est prêt pour les problèmes de comparaison qui suivent.",
      },
    },
    '1:word-problems#problemes-100': {
      title: 'Problèmes de comparaison : combien de plus, de moins ?',
      objective: "Les élèves comparent deux rangées d'images dans une petite histoire et écrivent combien il y en a de plus ou de moins dans l'une que dans l'autre.",
      note: {
        mistake: "Les élèves écrivent le nombre d'images de la plus longue rangée au lieu de l'écart, ou ils additionnent les deux rangées parce que « de plus » leur fait penser à « plus ». Ils ne voient pas que « combien de moins ? » demande le même écart que « combien de plus ? ».",
        words: "Faites associer les images une à une : « J'associe une image d'en haut à une image d'en bas. Combien d'images n'ont pas de partenaire ? C'est l'écart. » Dites : « Combien de plus, combien de moins : on cherche toujours ce qui dépasse. » Écrivez le calcul de l'écart : 9 − 6 = 3, ou 6 + 3 = 9.",
        watch: "Écoutez l'élève raconter l'histoire avant d'écrire. Celui qui trouve l'écart en associant les images mais ne sait pas l'écrire a besoin du lien avec la soustraction. Cette fiche reste dans de petits nombres : celui qui réussit est prêt pour la comparaison jusqu'à 100 avec deux barres.",
      },
    },
    '2:two-step-word-problems#problemes-100-2': {
      title: 'Comparer avec deux barres',
      objective: "Les élèves résolvent des problèmes de comparaison jusqu'à 100 avec deux barres : ils y placent les deux nombres connus et la partie en pointillés, puis écrivent le calcul et la réponse.",
      note: {
        mistake: "Les élèves écrivent la plus grande quantité comme réponse à « combien de plus ? », ou ils additionnent les deux nombres. Quand on connaît la petite quantité et l'écart, ils soustraient au lieu d'ajouter, guidés par le mot « moins ».",
        words: "Dites : « La barre du haut, c'est la plus grande quantité ; la barre du bas, la plus petite. La partie en pointillés, c'est ce qui dépasse : l'écart. » Demandez : « Que connais-tu : les deux quantités, ou une quantité et l'écart ? Que cherche-t-on ? » Puis : « Pour l'écart, je soustrais : 72 − 45. Pour la grande quantité, j'ajoute : 45 + 27. »",
        watch: "Vérifiez où l'élève met le point d'interrogation : dans une barre ou dans les pointillés. Celui qui le place bien mais choisit la mauvaise opération relit le schéma à voix haute avant de calculer. Faites vérifier chaque réponse en relisant l'énoncé avec le nombre trouvé.",
      },
    },
    '2:two-step-word-problems#problemes-100-3': {
      title: 'Problèmes en deux étapes',
      objective: "Les élèves résolvent des problèmes en deux étapes jusqu'à 100 : ils calculent d'abord un résultat intermédiaire, puis l'utilisent pour répondre à la question.",
      note: {
        mistake: "Les élèves font une seule opération avec les deux premiers nombres et donnent ce résultat comme réponse. D'autres utilisent pour la deuxième étape un nombre de l'énoncé au lieu du résultat de la première.",
        words: "Demandez : « Que peux-tu calculer tout de suite ? Est-ce la réponse à la question ? » Dites : « Première étape : je trouve ce qui me manque. Deuxième étape : je m'en sers pour répondre. » Faites dire à voix haute ce que représente le premier résultat dans l'histoire.",
        watch: "Regardez la case de la première étape : l'élève a-t-il écrit un nombre qui a du sens dans l'histoire ? Celui qui s'arrête après une étape relit la question et dit ce qu'elle demande. L'élève à l'aise dessine un schéma en barres pour chaque étape.",
      },
    },

    // ── Calcul posé jusqu'à 1 000 ──
    '2:hundred-more-less': {
      title: '100 de plus, 100 de moins',
      objective: "Les élèves écrivent le nombre qui a 100 de moins et celui qui a 100 de plus qu'un nombre à trois chiffres.",
      note: {
        mistake: "Les élèves changent le chiffre des dizaines ou des unités, ou comptent de 1 en 1 et abandonnent. Pour 100 de moins que 105, ils ne savent pas quoi faire du rang des centaines et écrivent parfois 005.",
        words: "Demandez : « 100 de plus : quel chiffre change ? Lesquels restent pareils ? » Dites : « Seul le chiffre des centaines change : 347, 447. » Comptez de 100 en 100 à partir de n'importe quel nombre : « 26, 126, 226, 326. » Puis essayez 10 : « 347, 357. Quel chiffre a changé cette fois ? »",
        watch: "Observez qui répond tout de suite en changeant un chiffre et qui compte encore. Proposez 900 et parlez de ce qui vient après 9 centaines : « 100 de plus que 900, c'est 1 000 : dix centaines font un millier. » L'élève sûr fait aussi 10 de plus et 10 de moins sur un nombre comme 395.",
      },
    },
    '3:column-regrouping': {
      title: 'Additions posées à trois chiffres avec retenue',
      objective: "Les élèves effectuent en colonnes des additions de nombres à trois chiffres jusqu'à 1 000, avec une retenue aux dizaines ou aux centaines.",
      note: {
        mistake: "Les élèves oublient d'ajouter la retenue, ou ils l'écrivent et l'ajoutent deux fois. Quand les dizaines dépassent 9, ils écrivent 13 dans la colonne des dizaines et le résultat a un chiffre de trop.",
        words: "Dites chaque étape : « 8 + 7 = 15 unités : 1 dizaine et 5 unités. J'écris 5 et je pose la retenue au-dessus des dizaines. » Puis : « 1 + 6 + 7 = 14 dizaines : 1 centaine et 4 dizaines. J'écris 4 et je pose la retenue au-dessus des centaines. »",
        watch: "Faites estimer avant de calculer : « 368 + 257, c'est à peu près 400 + 250, environ 650. » Vérifiez la colonne des dizaines dans les calculs qui ont deux retenues : c'est là qu'on oublie la retenue venue des unités. L'élève sûr contrôle sa somme en la décomposant en centaines, dizaines et unités.",
      },
    },
    '2:column-method#calcul-pose-1000': {
      title: 'Soustractions posées à trois chiffres avec retenue',
      objective: "Les élèves effectuent en colonnes des soustractions de nombres à trois chiffres avec une retenue, en commençant par les unités.",
      note: {
        mistake: "Les élèves enlèvent le plus petit chiffre du plus grand dans chaque colonne, même quand le petit est en haut : 452 − 178 devient 326. Ceux qui ont compris l'échange oublient d'en tenir compte dans la colonne suivante.",
        words: "Dites : « 2 unités, enlever 8 ? Je ne peux pas. » Puis selon la technique de l'école : par cassage, « je casse une dizaine : 12 unités, et il ne reste que 4 dizaines en haut » ; par compensation, « j'ajoute 10 unités en haut et 1 dizaine en bas ». Faites dire ce que vaut le petit 1 : « une dizaine » ou « une centaine », jamais « un ».",
        watch: "Gardez une seule technique pour toute la classe, celle que l'école a choisie pour le cycle 2, et faites-la dire à chaque colonne. Faites vérifier chaque soustraction par une addition : 274 + 178 doit redonner 452. L'élève qui écrit la différence des chiffres retourne aux blocs et refait l'échange.",
      },
    },
    '2:column-method#calcul-pose-1000-2': {
      title: 'Opérations posées : révision',
      objective: "Les élèves effectuent en colonnes des additions et des soustractions de nombres à deux et à trois chiffres, avec une retenue quand il en faut une.",
      note: {
        mistake: "Sur une fiche qui mélange les deux opérations, les élèves additionnent une soustraction parce qu'ils n'ont pas regardé le signe. Ils posent une retenue partout, même quand elle est inutile, ou l'oublient quand elle est nécessaire.",
        words: "Avant chaque calcul : « Regarde le signe. Plus ou moins ? » Puis : « Les unités d'abord. Faut-il une retenue ? » Faites estimer : « 503 − 198, c'est à peu près 500 − 200, environ 300. »",
        watch: "Repérez si les erreurs viennent du signe, de l'alignement ou de la retenue : ce sont trois aides différentes. Faites entourer le signe avant de commencer. L'élève qui réussit tout invente une addition et une soustraction dont le résultat est 500.",
      },
    },

    // ── Figures planes, angle droit et solides ──
    '2:2d-attributes': {
      title: 'Trier les figures selon leurs côtés',
      objective: "Les élèves comptent les côtés de figures planes et relient chaque figure à son nombre de côtés : triangle, quadrilatère, pentagone, hexagone.",
      note: {
        mistake: "Les élèves reconnaissent les figures régulières à vue et sont déroutés par une figure irrégulière : un pentagone qui n'est pas « joli » n'est pas reconnu. Dans une figure avec un creux, ils oublient un côté du creux.",
        words: "Dites : « Une figure prend son nom de son nombre de côtés, pas de son allure. » Nommez : « 3 côtés, triangle ; 4 côtés, quadrilatère ; 5, pentagone ; 6, hexagone. » Faites marquer chaque côté d'un petit trait au crayon en le comptant.",
        watch: "Vérifiez les figures avec un creux ou un côté très court : ce sont celles qu'on compte mal. Demandez le nom d'un quadrilatère tout tordu et écoutez si l'élève dit « quadrilatère ». L'élève à l'aise compte aussi les sommets et remarque qu'il y en a autant que de côtés.",
      },
    },
    '3:right-angles': {
      title: "L'angle droit : vérifier avec l'équerre",
      objective: "Les élèves repèrent les angles droits des figures, même quand la figure est penchée, et les entourent après vérification avec l'équerre ou un gabarit.",
      note: {
        mistake: "Les élèves ne voient un angle droit que si un côté est horizontal et l'autre vertical. Un coin droit sur une figure penchée est oublié, et un angle presque droit est accepté à l'œil.",
        words: "Distribuez une équerre ou un gabarit d'angle droit, par exemple le coin d'une feuille pliée en quatre : « Pose le coin de l'équerre dans l'angle. Les deux côtés sont-ils bien collés ? Alors c'est un angle droit. » Utilisez « plus petit qu'un angle droit » et « plus grand qu'un angle droit ».",
        watch: "Observez qui tourne l'équerre ou la feuille pour tester un coin penché. Vérifiez les angles presque droits : seule l'équerre peut trancher. L'élève qui réussit cherche des angles droits dans la classe.",
      },
    },
    '2:solids-in-real-life#figures-solides': {
      title: 'Les solides autour de nous',
      objective: "Les élèves relient une boule, un cube, un cylindre, un cône, un pavé droit ou une pyramide à un objet de la vie courante qui a la même forme.",
      note: {
        mistake: "Les élèves associent par la taille, par la couleur ou par un seul détail : tout ce qui est pointu est un cône, alors pyramide et cône se confondent. Une boîte de conserve couchée n'est pas reconnue comme un cylindre. Certains appellent encore une balle « un rond » et une boîte « un carré » : le solide prend le nom de sa face plane.",
        words: "Nommez chaque solide avec un objet : « Une boîte de conserve est un cylindre. Une balle est une boule. Un chapeau pointu est un cône. Une boîte à chaussures est un pavé. » Demandez ce qui distingue deux solides : « Le cône a une base ronde et une surface courbe. La pyramide a une base avec des côtés droits et ses autres faces sont des triangles. »",
        watch: "Organisez une chasse aux solides dans la classe et faites dire chaque nom à voix haute. Vérifiez le cône et la pyramide, le cube et le pavé droit : ce sont les paires que les élèves confondent. Réservez « carré » et « rond » aux figures planes.",
      },
    },
    '2:3d-faces-edges-vertices#figures-solides': {
      title: 'Faces, arêtes et sommets',
      objective: "Les élèves comptent les arêtes et les sommets de solides dessinés et écrivent les nombres, en pensant aussi aux parties cachées.",
      note: {
        mistake: "Les élèves ne comptent que ce qu'ils voient sur le dessin : les arêtes et les sommets cachés derrière ou dessous sont oubliés. En faisant le tour d'un solide, ils perdent le fil et comptent une arête deux fois. Ils disent « côté » aussi bien pour une face que pour une arête.",
        words: "Gardez trois mots bien séparés : « Une face est une surface plate. Une arête est l'endroit où deux faces se rencontrent. Un sommet est un point où des arêtes se rejoignent. » Sur une vraie boîte : « Touche une face. Suis une arête avec ton doigt. Montre un sommet. »",
        watch: "Donnez à chaque binôme un vrai solide et des gommettes pour marquer ce qui est déjà compté. Posez la question des parties cachées : « Et derrière ? Et dessous ? » L'élève sûr compte le cube sans le toucher, 12 arêtes et 8 sommets, en raisonnant étage par étage.",
      },
    },
    '3:volume-cubes': {
      title: "Compter les cubes d'un assemblage",
      objective: "Les élèves comptent tous les cubes d'un assemblage dessiné, y compris ceux qu'on ne voit pas, et écrivent le total.",
      note: {
        mistake: "Les élèves ne comptent que les cubes visibles et oublient ceux qui sont cachés derrière ou dessous. Ou ils comptent les faces carrées qu'ils voient et trouvent un nombre beaucoup trop grand.",
        words: "Construisez d'abord la tour avec des cubes emboîtables : « Combien en vois-tu d'ici ? Maintenant tourne-la, démonte-la et compte-les tous. » Dites : « Compte étage par étage : combien de cubes à l'étage du bas ? À l'étage suivant ? J'ajoute les étages. » Demandez : « Un cube en haut doit être posé sur quelque chose. Qu'y a-t-il dessous ? »",
        watch: "Faites construire par chaque élève une tour de la fiche et comparer son compte avec la réponse écrite. L'élève qui compte par étages (« 6 et 6 et 6 ») est prêt à reproduire un assemblage à partir du seul dessin.",
      },
    },
    '2:tangram-orientation': {
      title: "Tangram : la solution posée comme l'ombre",
      objective: "Les élèves comparent des figures de tangram à une ombre et entourent celle qui est posée exactement de la même façon, ni tournée ni retournée.",
      note: {
        mistake: "Les élèves entourent la première figure faite des mêmes pièces. Une figure tournée ou retournée leur paraît « pareille », parce que jusqu'ici une figure tournée restait la même figure.",
        words: "Dites : « Une figure tournée ou retournée reste la même figure. Mais ici, on demande plus : elle doit être POSÉE comme l'ombre. » Demandez : « Dans l'ombre, de quel côté est la pointe ? À gauche ou à droite ? En haut ou en bas ? » Faites suivre le contour de l'ombre avec le doigt, puis celui de chaque proposition.",
        watch: "Demandez à un élève ce qui est différent dans une figure qu'il n'a pas choisie : « elle est retournée » ou « elle est tournée ». Nommer la différence est le vrai savoir-faire ; le bon choix seul peut être un hasard. Avec un vrai tangram, l'élève à l'aise reproduit l'ombre en posant les pièces dessus.",
      },
    },

    // ── La multiplication ──
    '2:equal-groups-times#multiplication': {
      title: 'Des groupes égaux à la multiplication',
      objective: "Les élèves comptent des groupes égaux, écrivent l'addition répétée (4 + 4 + 4) et la multiplication qui lui correspond (3 × 4).",
      note: {
        mistake: "Les élèves confondent le nombre de groupes et le nombre d'objets dans chaque groupe : 3 groupes de 4 deviennent 3 + 4, ou 3 + 3 + 3 + 3. Ou ils comptent toutes les images une à une sans se servir des anneaux.",
        words: "Posez deux questions à chaque fois : « Combien de groupes ? Combien dans CHAQUE groupe ? » Dites : « 3 groupes de 4 : 4 + 4 + 4. On écrit 3 × 4 et on lit 3 fois 4. » Montrez les groupes en lisant : « 3 fois 4, c'est 12. »",
        watch: "Vérifiez que l'addition a autant de termes qu'il y a de groupes. Demandez à un élève de dessiner « 2 groupes de 5 », puis « 5 groupes de 2 » : le même total, deux dessins différents. L'élève prêt donne le total sans compter les images une à une.",
      },
    },
    '2:arrays': {
      title: 'Lignes et colonnes',
      objective: "Les élèves comptent les lignes et les colonnes d'une disposition rectangulaire, complètent la multiplication et choisissent la disposition qui correspond à une multiplication donnée.",
      note: {
        mistake: "Les élèves ne savent pas dans quel sens va une ligne et dans quel sens va une colonne. Ils comptent tous les points un par un, ou, en comptant le long de deux bords, ne comptent pas deux fois le point du coin et en trouvent un de moins : 3 lignes de 5 deviennent « 3 lignes et 4 colonnes ».",
        words: "Dites : « Les lignes vont de gauche à droite, comme les lignes du cahier. Les colonnes vont de haut en bas. » Demandez : « Combien de lignes ? Combien dans chaque ligne ? » Puis : « 3 lignes de 5 : 5 + 5 + 5, c'est 3 × 5. 5, 10, 15. »",
        watch: "Faites suivre une ligne et une colonne avec le doigt. Tournez la feuille d'un quart de tour et demandez si le total a changé ; il n'a pas changé, et cela mérite d'être dit à voix haute. Sur la fiche du choix, l'élève sûr explique pourquoi les autres dispositions ne conviennent pas.",
      },
    },
    '2:arrays#multiplication': {
      title: 'Partager un rectangle en carrés',
      objective: "Les élèves tracent à la règle des traits d'une marque à l'autre pour partager un rectangle en carrés, écrivent le nombre de lignes et de colonnes et additionnent les carrés ligne par ligne.",
      note: {
        mistake: "Les élèves tracent à main levée ou relient des marques qui ne se font pas face : les carrés sont inégaux et le compte devient faux. Ils comptent ensuite les traits au lieu des carrés, alors que trois traits partagent le rectangle en quatre colonnes.",
        words: "Dites : « Pose la règle sur les deux marques qui se font face, et trace. » Puis : « Compte les carrés, pas les traits. » Faites additionner ligne par ligne : « 4 + 4 + 4 : 3 lignes de 4, c'est 3 × 4 = 12. »",
        watch: "Regardez si les traits relient bien des marques qui se font face et si les carrés sont tous pareils. L'élève qui compte les traits colorie une colonne sur deux pour voir les carrés. Celui qui réussit donne le total par une multiplication avant d'additionner.",
      },
    },
    '3:mult-equal-groups': {
      title: 'Multiplier : groupes et grands quadrillages',
      objective: "Les élèves lisent une image de groupes égaux ou une grande disposition rectangulaire, complètent la multiplication et trouvent le total sans compter un par un.",
      note: {
        mistake: "Les élèves comptent chaque image une à une et ne se servent jamais des groupes. Dans la multiplication, ils écrivent le total à la place d'un des deux nombres multipliés. Sur les grands quadrillages, ils perdent le compte au milieu.",
        words: "Dites : « 6 groupes de 4, c'est 6 fois 4 : 6 × 4. » Trouvez le total à partir d'un résultat connu : « 5 groupes de 4, c'est 20 ; un groupe de plus, 24. » Pour un grand quadrillage : « Combien de lignes ? Combien dans une ligne ? Compte ligne par ligne, de 5 en 5 ou de 10 en 10. »",
        watch: "Demandez comment l'élève a trouvé le total. Compter un par un donne une bonne réponse sans progrès ; l'élève qui dit « cinq groupes et encore un » construit les tables. Introduisez le mot « produit » pour le résultat d'une multiplication quand l'idée est installée.",
      },
    },
    '3:commutative': {
      title: 'Tourner le quadrillage : 3 × 7 = 7 × 3',
      objective: "Les élèves voient qu'une disposition rectangulaire tournée d'un quart de tour garde le même total et écrivent les deux multiplications (3 × 7 et 7 × 3).",
      note: {
        mistake: "Les élèves recomptent les deux dispositions comme deux problèmes séparés et ne remarquent pas que les totaux sont égaux. Certains croient que 3 × 7 et 7 × 3 sont deux résultats différents qu'il faut apprendre tous les deux.",
        words: "Tournez un quadrillage en papier d'un quart de tour et demandez : « En ai-je ajouté ? En ai-je enlevé ? Alors combien y en a-t-il maintenant ? » Dites : « 3 lignes de 7 et 7 lignes de 3, c'est la même quantité. Si tu connais l'une, tu connais l'autre. »",
        watch: "Demandez « Combien font 7 × 3 ? » juste après qu'un élève a trouvé 3 × 7. S'il recommence à compter, il n'a pas encore saisi le retournement : tournez le quadrillage une fois de plus. L'élève qui a compris voit qu'il reste moins de résultats à apprendre qu'il ne le pensait.",
      },
    },
    '2:skip-count-3-4': {
      title: 'Compter de 3 en 3, de 4 en 4',
      objective: "Les élèves comptent de 3 en 3 et de 4 en 4 et écrivent les nombres manquants de chaque suite.",
      note: {
        mistake: "De 3 en 3 et de 4 en 4, le chiffre des unités ne suit pas de régularité facile, alors les élèves ajoutent sur leurs doigts et se trompent d'un. Une seule erreur se reporte sur toute la suite.",
        words: "Comptez ensemble en chuchotant : chuchotez « 1, 2 », dites « 3 » à voix haute ; chuchotez « 4, 5 », dites « 6 ». Demandez : « De combien avance-t-on d'un nombre au suivant ? Vérifie le saut. » Reliez les 4 aux 2 : « De 4 en 4, c'est un nombre sur deux quand on compte de 2 en 2. »",
        watch: "Faites vérifier chaque suite par la taille des sauts avant de rendre la fiche. L'élève qui ajoute sur ses doigts à chaque fois a besoin de nombreux petits tours de comptage à voix haute, pas de plus de fiches. Ces suites préparent les tables de 3 et de 4 : l'élève sûr dit « 4 sauts de 3, 12 ».",
      },
    },
    '3:times-tables': {
      title: 'Les tables de 2, de 5 et de 10',
      objective: "Les élèves calculent et commencent à mémoriser les produits des tables de 2, de 5 et de 10.",
      note: {
        mistake: "Les élèves comptent de 2 en 2 ou de 5 en 5 depuis le début pour chaque produit et perdent le fil vers le sixième ou le septième nombre. Ils confondent les voisins : 6 × 5 donne 35.",
        words: "Partez d'un résultat connu : « Tu sais que 5 × 5 = 25. Alors 6 × 5, c'est 5 de plus : 30. » Appuyez la table de 2 sur les doubles (« 7 × 2, c'est le double de 7 ») et la table de 5 sur la moitié de la table de 10 : « 8 × 10 = 80, donc 8 × 5, c'est la moitié : 40. »",
        watch: "Écoutez comment l'élève obtient un produit : de mémoire, à partir d'un voisin, ou en comptant depuis le début. Entraînez quelques produits chaque jour dans le rituel de calcul mental ; une fiche finie en comptant n'a pas construit la mémoire. L'élève qui connaît les trois tables remarque que la table de 10 finit toujours par 0 et la table de 5 par 0 ou 5.",
      },
    },
    '2:share-and-group#multiplication': {
      title: 'Partager équitablement, faire des groupes',
      objective: "Les élèves partagent une collection en parts égales dans des bacs et écrivent combien chacun reçoit, puis trouvent combien de groupes égaux forment une collection.",
      note: {
        mistake: "Les élèves distribuent quelques objets dans chaque bac et s'arrêtent alors qu'il en reste, ou les bacs finissent inégaux. Ils confondent les deux questions : combien dans chaque bac, et combien de groupes.",
        words: "Dites : « Un pour chaque bac, puis encore un pour chaque bac, jusqu'à ce que le tas soit vide. Les bacs ont-ils tous la même quantité ? » Posez les deux questions séparément : « Combien chacun reçoit-il ? » et « Combien y a-t-il de groupes égaux ? »",
        watch: "Utilisez des jetons et des gobelets avant la fiche. Vérifiez que rien ne reste dans le tas et que chaque bac en contient autant, et écoutez à quelle question l'élève répond. L'élève sûr vérifie son partage par une multiplication : « 4 bacs de 3, 12. »",
      },
    },

    // ── Pair, impair, moitiés et fractions ──
    'K:odd-even-pairing': {
      title: 'Pair ou impair : faire des paires',
      objective: "Les élèves forment des paires avec les images d'une petite collection et disent que le nombre est pair quand chaque image a un partenaire, impair quand il en reste une.",
      note: {
        mistake: "Les élèves entourent trois images ensemble ou oublient une image isolée : ils trouvent un reste qui n'existe pas, ou aucun reste quand il y en a un. Certains pensent que « impair » veut dire « bizarre ».",
        words: "Dites : « Deux par deux. Tout le monde a-t-il un partenaire ? » Puis nommez : « Personne n'est seul : 6 est PAIR. » « Il en reste un tout seul : 7 est IMPAIR. » Mettez la classe en rang deux par deux pour le voir.",
        watch: "Vérifiez que chaque rond contient exactement deux images. Cette fiche, aux petites collections, sert de première séance : le but est de bien former les paires, pas de savoir par cœur quels nombres sont pairs. Les élèves sûrs passent vite à la fiche suivante.",
      },
    },
    '1:odd-even-pairs': {
      title: 'Peut-on partager entre deux ?',
      objective: "Les élèves comptent une collection deux par deux ou la partagent entre deux enfants, écrivent le nombre de paires ou la part de chacun et ce qui reste, et disent si le nombre est pair ou impair.",
      note: {
        mistake: "Les élèves décident d'après l'aspect du nombre (« 11 est pair, il y a deux 1 ») sans former les paires. En partageant, ils oublient d'écrire l'image qui reste ou la donnent à l'un des deux enfants.",
        words: "Demandez : « Les deux enfants peuvent-ils partager équitablement ? En reste-t-il un ? » Dites : « Un nombre pair se partage en deux parts égales. Un nombre impair laisse un reste de 1. » Reliez aux doubles : « 8, c'est 4 et 4 : chaque nombre pair est un double. » Faites compter de 2 en 2 en entourant : « 2, 4, 6… et un de plus, 7. »",
        watch: "Repérez qui commence à voir la règle dans le chiffre des unités : les nombres qui finissent par 0, 2, 4, 6 ou 8 sont pairs. Laissez les élèves la découvrir sur leurs fiches avant de la dire. Vérifiez que le reste écrit est toujours 0 ou 1.",
      },
    },
    '2:odd-even': {
      title: "Pair ou impair jusqu'à 100",
      objective: "Les élèves écrivent un nombre comme deux parts égales avec un reste de 0 ou de 1, puis décident d'après le chiffre des unités si un nombre jusqu'à 100 est pair ou impair.",
      note: {
        mistake: "Les élèves regardent le mauvais chiffre : 34 est déclaré impair à cause du 3. Ils ne relient pas « pair » à « deux parts égales », et la règle du chiffre des unités devient un truc sans raison.",
        words: "Dites : « Pair veut dire deux parts égales sans reste : 8, c'est 4 + 4. Impair veut dire qu'il en reste un : 9, c'est 4 + 4 + 1. » Pour les grands nombres : « Regarde seulement le chiffre des unités. Les dizaines se partagent toujours en deux. » Demandez : « 30 est-il pair ? Pourquoi ? »",
        watch: "Testez avec 34, 43, 50 et 71. L'élève qui regarde le chiffre des dizaines doit voir que chaque dizaine se partage en 5 et 5 : seules les unités décident. L'élève sûr explique pourquoi 99 est impair sans compter.",
      },
    },
    '2:fraction-of-a-set': {
      title: "La moitié, le tiers, le quart d'une collection",
      objective: "Les élèves entourent la moitié, le tiers ou le quart d'une collection d'images et écrivent combien cela fait.",
      note: {
        mistake: "Les élèves entourent 2 images pour la moitié, 3 pour un tiers et 4 pour un quart : le nombre de parts devient le nombre d'images à entourer.",
        words: "Dites : « Un tiers, c'est faire 3 parts égales, puis en prendre UNE. » Demandez : « Combien de parts as-tu faites ? Sont-elles égales ? Combien y a-t-il d'images dans une part ? » Lisez la fraction écrite sur la fiche, « 1/3, un tiers », et dites le résultat : « Le tiers de 12, c'est 4. »",
        watch: "Repérez une réponse égale au nombre de parts (2, 3 ou 4). Faites d'abord partager les images dans des gobelets, puis soulever un gobelet. Les mots « la moitié, un tiers, un quart » comptent plus que l'écriture ici ; les leçons suivantes reviennent sur les fractions écrites.",
      },
    },
    '2:equal-shares-shapes': {
      title: 'Des parts égales ?',
      objective: "Les élèves reconnaissent les figures partagées en parts égales et les distinguent de celles partagées en parts inégales.",
      note: {
        mistake: "Les élèves appellent « moitiés » deux morceaux quelconques, même quand l'un est plus grand. Ils pensent que des parts égales doivent avoir la même forme : pour eux, un carré coupé par une diagonale et un carré coupé par le milieu ne peuvent pas montrer tous les deux des moitiés.",
        words: "Demandez : « Les parts sont-elles ÉGALES ? Serait-ce juste de partager comme ça ? » Dites : « Deux parts égales, ce sont des moitiés. Trois parts égales, des tiers. Quatre parts égales, des quarts. » Découpez les parts et posez-les l'une sur l'autre, en les tournant si besoin.",
        watch: "Regardez ce que fait l'élève avec les figures coupées en parts inégales : celui qui entoure une figure parce qu'elle a deux morceaux compte les parts sans comparer leur taille. Ne vérifiez pas seulement par pliage : un rectangle coupé par une diagonale a deux moitiés égales qui ne se recouvrent pas quand on plie.",
      },
    },
    '2:equal-shares-shapes#pair-impair-fractions': {
      title: 'Moitiés, tiers et quarts',
      objective: "Les élèves colorient la moitié, un tiers ou un quart d'une figure partagée en parts égales.",
      note: {
        mistake: "Les élèves colorient une part de chaque figure sans regarder en combien de parts elle est coupée : pour un quart, ils colorient un morceau d'une figure coupée en trois. D'autres colorient autant de parts que le nombre du bas : 4 parts pour un quart.",
        words: "Demandez avant de colorier : « En combien de parts égales la figure est-elle coupée ? Comment s'appelle une de ces parts ? » Dites : « Coupée en 3 parts égales, chaque part est un tiers. Coupée en 4, chaque part est un quart. » Faites lire la fraction de la fiche : « 1/4, un quart. »",
        watch: "Vérifiez que l'élève compte les parts avant de colorier. Celui qui colorie 4 parts pour un quart prend le nombre du bas pour le nombre de parts à colorier ; revenez au partage d'une feuille pliée en quatre. L'élève sûr dit combien de quarts font la figure entière.",
      },
    },
    '3:partition-equal-areas': {
      title: 'Partager une figure en parts égales',
      objective: "Les élèves décident si une figure est partagée en parts égales, même quand les parts n'ont pas la même forme, et nomment avec l'enseignant une de ces parts.",
      note: {
        mistake: "Les élèves comptent les parts sans les comparer : quatre morceaux, ce sont des « quarts », même quand les morceaux n'ont pas la même taille. À l'inverse, ils refusent des parts égales de formes différentes.",
        words: "Demandez : « Chaque part couvre-t-elle la même place ? » Dites : « Seules des parts égales ont un nom de fraction. Quatre parts ÉGALES : chacune est un quart. » Montrez un carré coupé en quatre triangles et un carré coupé en quatre petits carrés : « Des formes différentes, la même quantité. »",
        watch: "Regardez les disques avec une part très fine et les rectangles à bandes inégales : l'élève qui les entoure compte les parts. Découpez du papier et posez les parts l'une sur l'autre ; quand deux parts ont des formes différentes, coupez l'une et réarrangez ses morceaux pour couvrir l'autre.",
      },
    },
    '3:fraction-unit-build': {
      title: 'Nommer et colorier une fraction',
      objective: "Les élèves écrivent la fraction que montrent les parts coloriées d'une figure et colorient une figure pour montrer une fraction donnée.",
      note: {
        mistake: "Les élèves écrivent les parts coloriées sur les parts non coloriées : 3 parts coloriées et 1 non coloriée donnent 3/1. Ou ils retournent la fraction et mettent le nombre total de parts en haut.",
        words: "Dites : « Le nombre du bas dit en combien de parts égales on a partagé l'unité. Le nombre du haut dit combien de ces parts on prend. » Comptez les parts : « un quart, deux quarts, trois quarts ». Lisez 3/4 « trois quarts » et 2/5 « deux cinquièmes ».",
        watch: "Vérifiez une figure avec 3 parts coloriées sur 4 : la réponse 3/1 montre que l'élève a comparé colorié et non colorié ; faites d'abord compter toutes les parts, puis les parts coloriées. Quand l'idée est installée, donnez les mots : numérateur pour le nombre du haut, dénominateur pour le nombre du bas.",
      },
    },
    '3:compare-fractions': {
      title: 'Comparer des fractions',
      objective: "Les élèves comparent deux fractions d'une même unité représentées par des barres et entourent la plus grande.",
      note: {
        mistake: "Les élèves pensent qu'un nombre du bas plus grand donne une fraction plus grande : un huitième leur paraît plus grand qu'un quart, parce que 8 est plus grand que 4.",
        words: "Demandez : « Aurais-tu plus de gâteau si on le partage entre 4 ou entre 8 ? » Dites : « Plus il y a de parts, plus les parts sont petites. » Avec le même nombre du bas : « Trois cinquièmes et deux cinquièmes : les parts ont la même taille, donc trois parts, c'est plus. » Ajoutez toujours : « On ne compare que des fractions d'une même unité. »",
        watch: "Testez avec 1/4 et 1/8. L'élève qui choisit 1/8 compare des nombres entiers ; revenez à deux bandes de papier égales, l'une pliée en quarts, l'autre en huitièmes. L'élève sûr range 1/2, 1/4 et 1/8 et explique pourquoi.",
      },
    },
    '3:whole-from-unit': {
      title: "Trouver l'unité à partir d'une part",
      objective: "Les élèves regardent une part d'une unité (un tiers, un quart…) et entourent la barre qui montre l'unité entière.",
      note: {
        mistake: "Les élèves choisissent la barre la plus longue, ou une barre aussi longue que la part elle-même. Ils ne se servent pas de la fraction pour savoir combien de parts forment l'unité.",
        words: "Dites : « Ce morceau est un tiers. Combien de tiers font une unité ? Trois. Donc l'unité est longue comme trois de ces morceaux. » Faites reporter le morceau plusieurs fois le long de la barre, avec le doigt ou une bande de papier.",
        watch: "Demandez « Combien de ces morceaux tiennent dans l'unité ? » avant que l'élève entoure : la réponse doit correspondre au nombre du bas de la fraction. L'élève sûr dessine lui-même l'unité à partir d'un quart.",
      },
    },

    // ── Longueurs et masses ──
    '1:measure-length-units#longueurs-masses': {
      title: 'Même longueur, deux unités',
      objective: "Les élèves lisent la mesure d'un même ruban avec deux unités différentes, écrivent les deux nombres et repèrent l'unité dont il a fallu le plus.",
      note: {
        mistake: "Les élèves pensent que le ruban a deux longueurs différentes parce qu'ils lisent deux nombres. Ils croient que l'unité dont il a fallu le plus est la plus grande unité. Certains comptent aussi les unités qui dépassent le bout du ruban.",
        words: "Dites : « Le ruban n'a pas changé ; c'est l'unité qui change. » Demandez : « Avec quelle unité a-t-il fallu le plus de morceaux ? Pourquoi ? » Concluez : « Plus l'unité est petite, plus il en faut. » Dites toujours le nombre avec le nom de l'unité, jamais « 6 » tout seul.",
        watch: "Quand une réponse n'a pas d'unité, demandez « 6 quoi ? ». Reliez aux unités de la classe : « Une table mesure plus de centimètres que de mètres, parce que le centimètre est plus petit. » L'élève prêt dit quelle unité choisir pour mesurer la cour ou une gomme.",
      },
    },
    '2:compare-lengths': {
      title: 'De combien plus long ?',
      objective: "Les élèves mesurent deux objets avec la même unité et trouvent de combien d'unités l'un est plus long que l'autre.",
      note: {
        mistake: "Les élèves écrivent la longueur de l'objet le plus long comme réponse à « de combien plus long ? ». Ou ils additionnent les deux longueurs, parce que deux nombres dans un problème ont souvent voulu dire additionner.",
        words: "Dites : « Le premier objet mesure 9 unités, le second 6. Mets-les côte à côte. Où s'arrête le plus court ? Le morceau qui dépasse, c'est de combien l'autre est plus LONG. » Écrivez : « 9 − 6 = 3 : il est plus long de 3 unités. »",
        watch: "Demandez à l'élève de montrer avec deux doigts, sur la fiche, le morceau qui dépasse. Celui qui le montre mais ne sait pas écrire la soustraction a besoin de la phrase « combien pour aller de 6 à 9 ? ». L'élève sûr trouve l'écart en comptant à partir du plus court, sans dessiner. La fiche mesure en unités : refaites ensuite le même travail sur deux objets de la classe, mesurés en centimètres à la règle.",
      },
    },
    '2:compare-lengths#longueurs-masses': {
      title: 'Problèmes de longueurs',
      objective: "Les élèves résolvent des problèmes de longueurs en centimètres ou en mètres à l'aide d'un schéma en barres : ils placent les deux longueurs connues, écrivent le calcul et la réponse avec l'unité.",
      note: {
        mistake: "Les élèves additionnent les deux longueurs quelle que soit la question, ou mettent la plus petite longueur dans la barre du haut. Ils oublient l'unité dans la réponse, ou écrivent des centimètres pour une longueur donnée en mètres.",
        words: "Dites : « La plus grande longueur va dans la barre du haut. » Demandez : « Que cherche-t-on : la grande longueur, ou ce qui manque ? » Faites dire la réponse en entier : « L'écharpe mesure 85 cm. » Rappelez : « On garde l'unité de l'histoire : des centimètres restent des centimètres. »",
        watch: "Vérifiez la barre du haut : si la petite longueur y est, l'élève n'a pas compris le schéma ; faites-lui comparer les deux objets en vrai ou en dessin. Regardez l'unité écrite à côté de chaque réponse. L'élève à l'aise invente un problème de longueur avec des objets de la classe.",
      },
    },
    '2:mass-grams': {
      title: 'Lire la balance en grammes',
      objective: "Les élèves additionnent les masses marquées posées sur une balance en équilibre pour trouver la masse d'un objet en grammes.",
      note: {
        mistake: "Les élèves comptent les masses marquées (« trois masses, donc 3 ») au lieu d'additionner ce qui est écrit dessus. Ils oublient l'unité, ou écrivent « kg » pour un petit objet.",
        words: "Nommez les objets de la balance : « Ce sont des masses marquées ; la fiche les appelle des poids. On lit ce qui est écrit dessus, en grammes. » Dites : « La balance est en équilibre : l'objet pèse autant que les masses de l'autre plateau. » Puis : « Lis chaque masse : 100 g, 50 g, 20 g. Additionne : 170 grammes. » Donnez des repères : « Une plaquette de beurre pèse 250 g ; 1 kilogramme, c'est 1 000 grammes. »",
        watch: "Vérifiez que chaque réponse a son unité. Avec une vraie balance Roberval et une boîte de masses marquées, faites peser un objet de la classe avant la fiche. L'élève sûr additionne en commençant par les plus grosses masses et estime avant de calculer.",
      },
    },

    // ── Lire l'heure et rendre la monnaie ──
    '1:time-read#heure-monnaie': {
      title: "Lire l'heure : heures pile et demies",
      objective: "Les élèves lisent l'heure pile et la demi-heure sur une horloge à aiguilles et l'associent à l'heure écrite en chiffres (3 h, 3 h 30).",
      note: {
        mistake: "Les élèves confondent les deux aiguilles et lisent 6 h comme 12 h 30. À la demie, la petite aiguille est entre deux nombres et ils lisent celui qui vient : 2 h 30 devient 3 h 30.",
        words: "Dites : « La petite aiguille donne l'heure : on la lit en premier. » À la demie : « La petite aiguille va de 2 vers 3. Elle n'est pas encore arrivée sur 3 : il est toujours 2 heures. » Dites les deux façons : « deux heures et demie » et « deux heures trente », qui s'écrit 2 h 30.",
        watch: "Demandez où est la petite aiguille à la demie et écoutez le mot « entre ». L'élève qui l'attend sur le 3 à 2 h 30 fait tourner les aiguilles d'une vraie horloge de 2 h à 3 h et regarde la petite aiguille avancer. L'élève sûr dit aussi l'heure de l'après-midi : « 2 h 30 de l'après-midi, c'est 14 h 30. »",
      },
    },
    '1:time-set-hands#heure-monnaie': {
      title: 'Placer les aiguilles : et demie, et quart, moins le quart',
      objective: "Les élèves lisent une heure écrite et dessinent la petite et la grande aiguille pour la demie, le quart et le moins le quart.",
      note: {
        mistake: "Les élèves dessinent les deux aiguilles de la même longueur, et personne ne peut lire l'horloge. À la demie ou au quart, ils posent la petite aiguille exactement sur le nombre au lieu de la placer entre deux nombres. Pour « moins le quart », ils mettent la petite aiguille sur l'heure annoncée, qui n'est pas encore atteinte.",
        words: "Dites : « Pour LIRE une horloge, on commence par la petite aiguille. Pour la DESSINER, la grande est plus facile à placer : sur le 6 pour la demie, sur le 3 pour le quart, sur le 9 pour moins le quart. Puis la petite, COURTE. » Pour 4 h 30 : « La petite aiguille est à mi-chemin entre le 4 et le 5. » Pour 5 h moins le quart : « Il n'est pas encore 5 h : la petite aiguille est juste avant le 5. »",
        watch: "Regardez la longueur des deux aiguilles et la place de la petite. Dessiner montre ce que la lecture cache : un élève peut choisir 4 h 30 dans une liste sans savoir où va la petite aiguille. L'élève sûr dit « 4 h 45 » et « 5 h moins le quart » pour la même horloge.",
      },
    },
    '2:time-5-min-quarter': {
      title: 'Et quart, et demie, moins le quart ?',
      objective: "Les élèves lisent l'heure au quart d'heure près sur une horloge à aiguilles et entourent l'heure qui correspond.",
      note: {
        mistake: "Les élèves lisent le nombre montré par la grande aiguille comme les minutes : une grande aiguille sur le 3 devient « 3 minutes », et 2 h 15 devient 2 h 03. Près de la fin de l'heure, ils nomment l'heure suivante : 2 h 45 devient 3 h 45.",
        words: "Comptez de 5 en 5 autour de l'horloge en touchant chaque nombre : « 5, 10, 15. » Dites : « Le 3, c'est 15 minutes, un quart d'heure. Le 6, 30 minutes, une demi-heure. » Pour l'heure : « La petite aiguille a-t-elle dépassé le 3 ? Non, alors il est encore 2 h. » Dites les deux noms : « 2 h 15 » et « deux heures et quart ».",
        watch: "Vérifiez les heures après la demie, comme 2 h 45, où la petite aiguille est presque sur le nombre suivant. Faites compter de 5 en 5 à voix haute une fois : vous entendrez où ça se trompe. Reliez à la journée de classe : « La récréation commence à 10 h 15 : dix heures et quart. »",
      },
    },
    '3:time-12-24': {
      title: "Heures du matin, heures de l'après-midi",
      objective: "Les élèves associent une heure dite avec le moment de la journée (3 h de l'après-midi, 8 h du soir) à son écriture de 0 h à 24 h (15 h, 20 h), et inversement.",
      note: {
        mistake: "Les élèves ajoutent 12 aussi aux heures du matin, ou ils enlèvent le premier chiffre : 15 h devient 5 h. Ils ne savent pas que la petite aiguille fait deux fois le tour du cadran dans une journée.",
        words: "Dites : « La petite aiguille fait deux fois le tour du cadran dans une journée. Après midi, on continue à compter : 13 h, 14 h, 15 h. » Donnez la règle dans les deux sens : « L'après-midi et le soir, j'ajoute 12 : 3 h de l'après-midi, c'est 15 h. Pour revenir, j'enlève 12. » Demandez : « 8 h, c'est le matin ou le soir ? Et 20 h ? »",
        watch: "Vérifiez les heures du matin : elles ne changent pas, 7 h du matin reste 7 h. Prenez l'emploi du temps de la classe ou un horaire de bus : les heures y sont écrites comme les élèves doivent les lire. L'élève sûr place sur une frise de la journée l'heure du lever, de la cantine et du coucher.",
      },
    },
    '1:coins#heure-monnaie': {
      title: 'Compter les pièces en centimes',
      objective: "Les élèves reconnaissent les pièces en centimes d'euro, comptent les pièces de chaque porte-monnaie et écrivent le total en centimes.",
      note: {
        mistake: "Les élèves comptent les pièces et non les centimes : trois pièces de 10 c deviennent « 3 ». Ils croient qu'une grosse pièce vaut plus qu'une petite : la pièce de 5 c leur paraît valoir plus que celle de 10 c. Avec deux sortes de pièces, ils comptent tout de 1 en 1.",
        words: "Montrez chaque pièce : « La pièce de 10 centimes est plus petite que celle de 5 centimes, et pourtant elle vaut deux fois plus. C'est le nombre écrit qui compte. » Comptez avec la valeur : « 10, 20, 30 centimes. » Avec deux sortes : « Commence par les pièces qui valent le plus : 20, 40… 45, 50 centimes. » Rappelez : « 100 centimes font 1 euro. »",
        watch: "Observez le passage du comptage de 10 en 10 au comptage de 5 en 5 ou de 1 en 1 dans un même porte-monnaie : l'élève qui perd le fil à cet endroit reste sur la première fiche. Manipulez d'abord de vraies pièces ou de la monnaie factice ; les pièces dessinées se distinguent mal quand on a peu manié l'argent. Vérifiez que chaque total est écrit avec « c » ou « centimes ».",
      },
    },
    '2:shopping-money#heure-monnaie': {
      title: 'Problèmes de monnaie : le total',
      objective: "Les élèves lisent des prix en centimes sur l'étagère, additionnent les prix des deux objets achetés et répondent à de petites histoires d'achats.",
      note: {
        mistake: "Les élèves additionnent des nombres sans vérifier de quel objet parle l'histoire, ou prennent sur l'étagère le prix d'un autre objet. Ils écrivent le total sans unité.",
        words: "Dites : « Cherche d'abord chaque objet sur l'étagère et dis son prix. Écris les prix. Puis additionne. » Demandez : « Combien cela coûte-t-il en tout ? » Dites les prix avec l'unité : « 35 centimes et 40 centimes, 75 centimes. »",
        watch: "Faites souligner ce qui est acheté avant de regarder l'étagère. Vérifiez que chaque total porte son unité : un nombre seul n'est qu'une moitié de réponse. Dans chaque groupe, un élève compose le total avec de la monnaie factice.",
      },
    },
    '2:shopping-money#heure-monnaie-2': {
      title: 'Rendre la monnaie',
      objective: "Les élèves comptent les pièces données pour un achat et calculent la monnaie à rendre, puis décident si l'argent d'un porte-monnaie suffit pour payer un prix, en centimes.",
      note: {
        mistake: "Les élèves écrivent le prix ou la somme donnée au lieu de la monnaie rendue. Pour « est-ce assez ? », ils comparent le nombre de pièces au prix au lieu de comparer la valeur des pièces au prix.",
        words: "Dites : « Tu donnes 50 centimes pour un objet à 35 centimes. Le marchand te rend ce qui manque pour aller de 35 à 50. » Comptez en avançant, comme le marchand : « 35… 40, 50 : je rends 15 centimes. » Pour « est-ce assez ? » : « Compte d'abord combien vaut le porte-monnaie, puis compare avec le prix. »",
        watch: "Jouez à la marchande avec de la monnaie factice : un élève vend, l'autre paie, et le vendeur rend la monnaie en comptant à voix haute. Regardez qui trouve la monnaie en complétant (35 + ? = 50) et qui soustrait ; les deux sont justes. L'élève sûr vérifie : prix + monnaie rendue = argent donné.",
      },
    },

    // ── Tableaux, diagrammes et quadrillages ──
    '2:bar-graphs': {
      title: 'Des bâtons au diagramme en barres',
      objective: "Les élèves lisent un tableau de bâtons, colorient une barre pour chaque effectif et utilisent un diagramme en barres pour répondre à des questions.",
      note: {
        mistake: "Les élèves lisent un paquet de bâtons comme 4 ou 6 et colorient une barre de la mauvaise hauteur. Pour « combien de plus ? », ils donnent la hauteur de la plus grande barre ; pour « combien en tout ? », ils lisent une seule barre et s'arrêtent.",
        words: "Dites : « Compte d'abord les paquets de 5, puis les bâtons seuls. Écris le nombre, puis colorie. » Pour les questions : « Quelles barres la question nomme-t-elle ? Mets un doigt sur chacune. » Puis : « Combien de PLUS, c'est l'écart : je soustrais. »",
        watch: "Faites écrire les deux nombres utilisés avant de répondre : on voit si l'erreur vient de la lecture du diagramme ou du calcul. L'élève sûr pose à son voisin une question de comparaison sur le même diagramme.",
      },
    },
    '2:bar-graphs#donnees-quadrillages': {
      title: 'Le diagramme de notre classe',
      objective: "Les élèves interrogent 8 camarades sur leur image préférée, notent chaque réponse par un bâton et colorient une case du diagramme pour chaque bâton.",
      note: {
        mistake: "Les élèves interrogent deux fois le même camarade ou oublient de noter une réponse, et le total ne fait plus 8. En coloriant, ils commencent une colonne au milieu ou colorient plusieurs cases pour un bâton.",
        words: "Dites : « Une réponse, un bâton. Quand tu as 8 bâtons, tu as fini. » Puis : « Un bâton, une case. On commence en bas, sans laisser de trou. » Demandez à la fin : « Quelle image a été la plus choisie ? Combien d'élèves en tout ? »",
        watch: "Vérifiez que le total des bâtons fait 8 et que chaque colonne a autant de cases coloriées que de bâtons. Comparez les diagrammes de deux élèves : pourquoi ne sont-ils pas pareils ? Laissez-les trouver qu'ils n'ont pas interrogé les mêmes camarades.",
      },
    },
    '2:scaled-pictograph': {
      title: 'Chaque image compte double',
      objective: "Les élèves lisent un diagramme où chaque image vaut 2 et écrivent le vrai nombre de chaque rangée.",
      note: {
        mistake: "Les élèves comptent les images et écrivent ce nombre, parce que jusqu'ici une image valait toujours une chose. La légende n'est pas lue.",
        words: "Dites : « Lis d'abord la légende : chaque image vaut 2. » Comptez une rangée de 2 en 2 en touchant chaque image : « 2, 4, 6, 8. » Demandez : « Si une rangée a 5 images, combien de choses cela fait-il ? Comment le sais-tu ? »",
        watch: "Regardez la première rangée remplie : un simple compte des images montre que la légende a été sautée. Compter de 2 en 2 prépare la multiplication : nommez-le, « 4 fois 2, 8 ». L'élève sûr répond à « combien de plus ? » entre deux rangées.",
      },
    },
    '2:grid-coordinates': {
      title: 'Se repérer sur un quadrillage',
      objective: "Les élèves repèrent une case d'un quadrillage par sa lettre et son nombre (comme B2), la colorient pour faire apparaître un dessin, puis écrivent les codes des cases d'un dessin déjà colorié.",
      note: {
        mistake: "Les élèves n'utilisent que la lettre ou que le nombre : ils colorient toute une colonne, ou la mauvaise case dans la bonne colonne. En écrivant les codes, ils mettent le nombre en premier ou nomment la case voisine.",
        words: "Dites : « D'abord la lettre : un doigt glisse le long des lettres jusqu'à B. Puis le nombre : un autre doigt glisse le long des nombres jusqu'à 2. Là où les deux doigts se rejoignent, c'est la case B2. » Puis : « Dis le code avant de colorier. »",
        watch: "Le dessin vérifie le travail : une case mal placée se voit tout de suite. Observez qui utilise deux doigts et qui devine. Écrire le code d'une case est plus difficile que la trouver : faites-le en second, et prolongez avec une partie de bataille navale.",
      },
    },
  },
};

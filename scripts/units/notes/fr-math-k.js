'use strict';
/**
 * Notes pour l'enseignant, français, mathématiques, grande section (Daily Teaching System, Stage F). Écrites à partir de
 * ce que les fiches françaises de chaque leçon IMPRIMENT (out/units/author-fr-math-a.md) et de la progression de
 * docs/daily-teaching-system/year/YEAR-ADAPT.fr.math.md, pour une classe de maternelle en France : manipulation, jeu,
 * comptine numérique jusqu'à trente, écriture des chiffres de un à dix, pas de signes +, − et = (ils arrivent au CP).
 * Ce n'est pas une traduction des notes anglaises.
 */
module.exports = {
  loc: 'fr',
  points: {
    // ── Dénombrer jusqu'à 10 ─────────────────────────────────────────────────────────────────────────────────────
    'K:one-to-one': {
      title: "Un pour chacun",
      objective: "Les élèves associent chaque image d'une collection à une seule image de l'autre collection en traçant un trait, et disent s'il y en a assez pour chacun.",
      note: {
        mistake: "Certains tracent deux traits vers la même image ou oublient une image un peu à l'écart. Quand une image reste sans partenaire, ils la relient à une image déjà prise, pour que personne ne soit oublié.",
        words: "Jouez d'abord en vrai : un gobelet par élève, une paille par gobelet. « Un pour toi, un pour toi : chacun n'en a qu'un. » Quand il en reste : « Est-ce qu'il y en a un pour chacun ? Il y en a assez, ou pas assez ? »",
        watch: "Regardez les traits : un seul trait part de chaque image et un seul arrive à chaque image. L'élève qui relie deux fois la même image pose le doigt sur chaque partenaire déjà pris (« celui-ci est pris »). Celui qui dit « il n'y en a pas assez » sans compter a compris la correspondance terme à terme.",
      },
    },
    'K:count-how-many': {
      title: "Compter et entourer le bon nombre",
      objective: "Les élèves dénombrent des collections d'images jusqu'à 10, disent le dernier nombre prononcé comme le nombre d'images et entourent ou relient l'écriture chiffrée qui correspond.",
      note: {
        mistake: "La comptine va plus vite que le doigt : une image est comptée deux fois, une autre est oubliée. À la question « Combien y en a-t-il ? », beaucoup recomptent depuis un au lieu de redire le dernier nombre.",
        words: "« Je touche une image, je dis un nombre. » Après le comptage : « Alors, combien y en a-t-il ? » et attendez un seul nombre, pas un nouveau comptage. Montrez que le dernier mot vaut pour toute la collection : « … quatre. Il y en a quatre », en entourant toute la case d'un geste.",
        watch: "Observez ensemble le doigt et la voix. L'élève dont la voix devance le doigt pointe ou barre chaque image en la comptant, ou déplace de vrais objets d'un côté à l'autre de la table. Celui qui compte juste et redit le dernier nombre sans recompter peut passer aux collections plus grandes.",
      },
    },
    'K:subitize': {
      title: "Combien ? Vite ! Les constellations",
      objective: "Les élèves reconnaissent d'un coup d'œil, sans compter un à un, de petites quantités présentées en constellations et entourent le nombre qui convient (lancement du rituel quotidien).",
      note: {
        mistake: "Les élèves comptent chaque point du doigt, même pour deux ou trois. Dans cinq ou six points, ils ne voient pas les petits groupes (quatre et un, trois et trois) et n'ont pas d'autre moyen que de compter.",
        words: "Montrez une carte à points deux secondes, cachez-la et demandez : « Combien en as-tu vu ? Comment les as-tu vus ? » Acceptez « j'ai vu deux et deux ». Dites : « Tu n'as pas compté : tes yeux ont reconnu. » Ce jeu devient le rituel du début de séance, avec quelques cartes chaque jour.",
        watch: "Repérez les lèvres qui bougent et les doigts qui pointent : ces élèves comptent encore un à un. Restez avec eux de un à quatre et avec les constellations du dé, toujours disposées de la même façon. L'élève qui annonce cinq ou six en décrivant ses petits groupes est prêt pour des dispositions moins régulières.",
      },
    },
    'K:subitize#denombrer-jusqu-a-10': {
      title: "Coup d'œil rapide : voir sans compter",
      objective: "Les élèves disent sans compter un à un combien il y a d'éléments dans de petites collections disposées de différentes façons, et entourent le nombre correspondant.",
      note: {
        mistake: "Sur la fiche, rien n'oblige à aller vite : les élèves recomptent tout depuis un. Quand les points ne sont plus rangés comme sur le dé, ils perdent leur repère et comptent deux fois le même point.",
        words: "Faites la fiche en deux temps : « Regarde, cache avec ta main, dis le nombre », puis découvrez pour vérifier. Demandez : « Où sont tes petits groupes ? Montre-moi le trois et le deux. » Valorisez la décomposition : « Trois et deux, ça fait cinq. »",
        watch: "Écoutez comment l'élève explique ce qu'il a vu : « trois et deux » montre qu'il organise la collection. Celui qui doit encore compter un à un reprend les constellations du dé et les doigts (cinq sur une main, et encore un). Celui qui réussit peut montrer le même nombre de plusieurs façons, avec ses doigts ou des jetons.",
      },
    },
    'K:count-how-many#denombrer-jusqu-a-10': {
      title: "Compter et écrire combien",
      objective: "Les élèves dénombrent des collections jusqu'à 10, dans des cases ou rangées dans une grille de dix, et écrivent le nombre en chiffres.",
      note: {
        mistake: "Les élèves comptent juste mais ne savent pas encore écrire le chiffre, ou recomptent quand on leur demande combien. Dans la grille, ils comptent case par case sans profiter de la rangée pleine de cinq.",
        words: "« Je touche, je dis, et le dernier nombre, je l'écris. » Sur la grille : « La rangée du haut est pleine : ça fait cinq. Six, sept. » Gardez la bande numérique affichée ou collée sur la table : « Compte jusqu'à sept sur la bande : voilà comment il s'écrit. »",
        watch: "Séparez deux difficultés : dénombrer et écrire. L’élève qui n’écrit pas encore le chiffre montre la carte ou colle une étiquette. Un 3 ou un 7 à l'envers relève du geste d'écriture, pas du dénombrement. L'élève qui part de cinq pour la rangée pleine est prêt à constituer lui-même des collections.",
      },
    },
    'K:count-out-n': {
      title: "Constituer une collection",
      objective: "Les élèves lisent un nombre jusqu'à 10 et colorient ou dessinent exactement autant d'éléments, en s'arrêtant au bon moment.",
      note: {
        mistake: "Les élèves colorient toute la rangée. Ils savent dénombrer une collection déjà là, mais ne s'arrêtent pas quand ils atteignent le nombre demandé.",
        words: "« Le nombre dit 4. Je colorie : un, deux, trois, quatre. Stop ! Est-ce que j'en ai quatre ? Je vérifie. » Faites dire le nombre avant et à la fin : « Il m'en faut quatre. J'en ai quatre. » En classe, jouez au marchand : l'élève va chercher exactement cinq jetons dans la boîte, en un seul voyage.",
        watch: "Notez qui s'arrête seul et qui a besoin de votre « stop ». Celui qui en a besoin garde un doigt sur le nombre pendant que l'autre main colorie. Celui qui réussit le voyage unique chez le marchand peut aller chercher des collections plus grandes.",
      },
    },
    'K:numeral-formation': {
      title: "Écrire les chiffres de 0 à 4",
      objective: "Les élèves repassent puis écrivent seuls les chiffres 0, 1, 2, 3 et 4, en partant du point orange et en suivant les flèches.",
      note: {
        mistake: "Les élèves partent du bas et dessinent le chiffre comme une image : le 0 est tourné dans le mauvais sens, le 4 est fait en trois morceaux dans n'importe quel ordre. Le 2 et le 3 en miroir sont fréquents à cet âge et ne sont pas inquiétants.",
        words: "Donnez à chaque chiffre une petite phrase que vous garderez toute l'année, par exemple pour le 1 : « Je monte en penchant, puis je descends tout droit. » Demandez : « Où commence-t-il ? Au point orange. Dans quel sens va la flèche ? » Faites d'abord tracer en grand, dans l'air ou sur l'ardoise.",
        watch: "Regardez la main, pas la page terminée : un chiffre bien formé peut avoir été tracé de bas en haut. Vérifiez la tenue du crayon pendant le tracé et corrigez un seul chiffre à la fois. L'élève qui écrit seul dans la case vide, dans le bon sens, peut écrire le nombre sous les collections qu'il dénombre.",
      },
    },
    'K:count-how-many#denombrer-jusqu-a-10-2': {
      title: "Associer la quantité, le nom et l'écriture chiffrée",
      objective: "Les élèves relient chaque nombre écrit à la grille de dix qui montre autant de points et écrivent combien il y a d'images dans un quadrillage, jusqu'à 10.",
      note: {
        mistake: "Les élèves relient un nombre à la grille qui a l'air la plus remplie, sans compter, ou lisent mal le chiffre (6 et 9). Dans le quadrillage, ils oublient une rangée ou en comptent une deux fois.",
        words: "Faites dire le même nombre de trois façons : « Ici, il est écrit 7. On dit sept. Montre-moi sept points. » Sur la grille : « Une rangée pleine, c'est cinq. Cinq et deux, sept. » Pour le quadrillage : « On compte rangée par rangée, comme on lit, de gauche à droite. »",
        watch: "Écoutez si l'élève nomme le nombre écrit avant de chercher sa grille. Celui qui recompte toutes les grilles pour chaque nombre apprend à partir de la rangée de cinq. Celui qui passe vite d'une représentation à l'autre peut jouer au mémory nombre-constellation ou à la bataille.",
      },
    },
    'K:conservation': {
      title: "Toujours le même nombre",
      objective: "Les élèves dénombrent deux collections du même objet, l'une alignée et l'autre éparpillée, écrivent combien il y en a dans chacune et disent s'il y en a autant.",
      note: {
        mistake: "Les élèves pensent que la collection éparpillée en a plus parce qu'elle prend plus de place, et certains changent d'avis quand on resserre les mêmes objets. Dans la collection éparpillée, beaucoup oublient un objet ou en comptent un deux fois.",
        words: "Déplacez des jetons sous leurs yeux : « Est-ce que j'en ai ajouté ? Est-ce que j'en ai enlevé ? Alors, combien y en a-t-il maintenant ? » Dites : « On les a déplacés, il y en a toujours autant. » Pour la collection éparpillée : « Coche chaque image que tu as comptée. »",
        watch: "Repérez qui recompte depuis un après un simple déplacement et qui redonne le nombre tout de suite. Dans la collection éparpillée, observez qui compte sans marquer. Celui qui justifie « je n'ai rien ajouté, rien enlevé » a compris que le nombre ne dépend pas de la disposition.",
      },
    },

    // ── Les formes planes ────────────────────────────────────────────────────────────────────────────────────────
    'K:shape-naming': {
      title: "Reconnaître et nommer les formes",
      objective: "Les élèves reconnaissent et nomment le carré, le rectangle, le triangle et le disque, même tournés, allongés ou de tailles différentes, et colorient chaque forme selon un code.",
      note: {
        mistake: "Les élèves ne reconnaissent le triangle que posé sur sa base, pointe en haut : posé sur une pointe, il est « à l'envers » ou « pas un triangle », et le carré tourné devient « un losange ». Le triangle très allongé est rejeté parce qu'il « ne ressemble pas ».",
        words: "Tournez une forme dans votre main : « Est-ce toujours un triangle ? Pourquoi ? » Donnez toujours la raison : « Il a trois côtés droits et trois pointes, c'est un triangle. » Pour le carré tourné : « Quatre côtés pareils, quatre coins droits : c'est toujours un carré. » La fiche des noms se fait en petit groupe, avec vous : l'enfant nomme la figure tout haut, vous lisez les noms en les montrant du doigt, il entoure celui qu'il a reconnu. À cet âge, on ne lui demande pas de le lire.",
        watch: "Écoutez ce qu'ils disent du triangle allongé et du carré tourné. L'élève qui compte les côtés pour décider utilise une règle ; celui qui dit « ça ne ressemble pas » se fie à l'image. Dans le coloriage magique, vérifiez qu'il revient au code pour chaque forme ; celui qui réussit peut trier une boîte de formes de toutes tailles et de toutes couleurs.",
      },
    },
    'K:scene-search': {
      title: "Chasse aux formes",
      objective: "Les élèves cherchent dans une image chargée toutes les images, puis toutes les formes pareilles au modèle de la case, et les entourent toutes.",
      note: {
        mistake: "Les élèves entourent les deux ou trois premières qu'ils voient et s'arrêtent. D'autres entourent une image qui a seulement la même couleur ou presque la même forme.",
        words: "« Est-ce exactement comme celle de la case ? Les as-tu toutes trouvées ? Comment le sais-tu ? » Apprenez un chemin pour les yeux : « On commence en haut et on avance rangée par rangée, comme quand on lit. »",
        watch: "Observez qui cherche avec méthode et qui saute d'un endroit à l'autre de la page. Donnez à ces derniers une bande de papier à faire glisser ligne par ligne. Celui qui trouve tout et explique ce qui est pareil (la forme, pas la couleur) peut chercher la même forme tournée.",
      },
    },
    'K:scene-search#formes-planes': {
      title: "Les formes planes autour de nous",
      objective: "Les élèves regardent des objets du quotidien et colorient la forme qui correspond au contour de chacun : le cercle ou le rectangle.",
      note: {
        mistake: "Les élèves pensent à l'objet entier et non à son contour : devant un objet épais, ils ne voient pas quelle forme a sa face. Certains appellent « carré » tout ce qui a quatre côtés.",
        words: "Faites suivre le bord du doigt : « Fais le tour de l'objet. Est-ce que ça tourne tout rond, ou est-ce qu'il y a des coins ? » Partez des vrais objets de la classe : une assiette, une étiquette, la porte. Dites : « Le tour de l'horloge est un cercle. La porte a la forme d'un rectangle. »",
        watch: "Écoutez si l'élève justifie par les coins et les côtés. Celui qui hésite pose l'objet sur une feuille et en trace le contour. Celui qui colorie juste peut chercher à son tour dans la classe un objet rond et un objet rectangulaire et les dessiner.",
      },
    },
    'K:count-sides': {
      title: "Compter les côtés, trier les formes",
      objective: "Les élèves comptent les côtés de formes planes, écrivent ce nombre et relient chaque forme à son nombre de côtés.",
      note: {
        mistake: "Les élèves tournent autour de la forme sans repère de départ et comptent un côté deux fois. Certains comptent les côtés et les pointes ensemble, d'autres disent que le rond a un côté.",
        words: "« Fais une marque sur le côté par lequel tu commences. Suis chaque côté avec ton doigt et compte. Arrête-toi à ta marque. » Demandez : « Un côté, c'est un trait droit. Combien de côtés droits a le rond ? » (Aucun.)",
        watch: "Regardez qui marque son côté de départ. Vérifiez d'abord les formes à six côtés : c'est là que se voit le double comptage. Celui qui réussit peut trier une collection de formes en « trois côtés », « quatre côtés » et « plus de quatre ».",
      },
    },
    'K:shape-naming#formes-planes': {
      title: "Triangles et carrés dans le tangram",
      objective: "Les élèves retrouvent et comptent les triangles puis les carrés dans des modèles de tangram, et colorient des formes selon un code.",
      note: {
        mistake: "Dans un modèle de tangram, les pièces se touchent : les élèves comptent deux petits triangles collés comme un seul carré, ou oublient un petit triangle dans un coin. Ils écrivent le nombre de triangles dans la case des carrés.",
        words: "« D'abord, on cherche seulement les triangles. Montre chacun et coche-le. » Puis : « Maintenant les carrés. Combien de côtés a cette pièce ? Quatre côtés pareils : c'est un carré. » Rappelez l'ordre des cases : « La première case, c'est pour les triangles ; la deuxième, pour les carrés. »",
        watch: "Observez qui coche les pièces déjà comptées. L'élève qui prend deux petits triangles pour un carré manipule de vraies pièces de tangram et les assemble. Celui qui réussit peut chercher la pièce qui n'est ni un triangle ni un carré et dire pourquoi.",
      },
    },

    // ── Comparer des quantités ───────────────────────────────────────────────────────────────────────────────────
    'K:compare-groups': {
      title: "Faire des paires : plus, moins ou autant",
      objective: "Les élèves comparent deux rangées en reliant chaque image à une image de l'autre, entourent la rangée qui en a le plus et colorient l'étoile quand il y en a autant.",
      note: {
        mistake: "Les élèves entourent la rangée la plus longue, celle dont les images sont les plus espacées ou les plus grosses. Ils oublient l'étoile : quand il y en a autant, ils entourent quand même une rangée.",
        words: "« On fait des paires : une image d'en haut avec une image d'en bas. Qui reste sans partenaire ? Cette rangée en a plus. » « Si personne ne reste seul, il y en a autant : on colorie l'étoile. » Employez « plus que », « moins que » et « autant que » dans une phrase complète.",
        watch: "Regardez les rangées où la plus petite collection est très espacée. L'élève qui relie avant de répondre a la méthode ; celui qui répond au premier coup d'œil et se trompe aligne de vrais jetons face à face. Celui qui dit « il y en a deux de plus » peut comparer en comptant.",
      },
    },
    'K:compare-groups#comparer-des-quantites': {
      title: "Plus ou moins ?",
      objective: "Les élèves comparent deux collections jusqu'à 10 et entourent celle qui en a le plus, puis celle qui en a le moins.",
      note: {
        mistake: "Les élèves choisissent la collection qui prend le plus de place ou dont les images sont les plus grandes. Sur la fiche « le moins », beaucoup entourent encore la plus grande collection, comme sur la fiche d'avant.",
        words: "« Quelle collection en a le plus ? Comment peut-on vérifier ? » Vérifiez en faisant des paires ou en comptant les deux. Dites la phrase entière : « Il y a moins de chats que de chiens. Cinq, c'est plus que trois. Trois, c'est moins que cinq. » Avant la deuxième fiche, lisez la consigne en appuyant sur « le moins ».",
        watch: "Regardez ce que fait l'élève quand la plus petite collection est étalée. Celui qui compte ou fait des paires avant de répondre est prêt ; celui qui répond d'un coup d'œil et se trompe aligne les deux collections. Mélangez ensuite à l'oral « le plus » et « le moins » pour vérifier qu'il écoute la question.",
      },
    },
    'K:compare-groups#comparer-des-quantites-2': {
      title: "Autant : les collections équipotentes",
      objective: "Les élèves trouvent, parmi plusieurs collections, les deux qui ont le même nombre d'éléments et les entourent toutes les deux.",
      note: {
        mistake: "Les élèves entourent deux collections qui se ressemblent (mêmes images, même disposition) au lieu de deux collections qui ont le même nombre. D'autres n'en entourent qu'une, comme sur les fiches précédentes.",
        words: "« Autant, ça veut dire le même nombre, même si les images ne sont pas pareilles. » Demandez : « Combien y en a-t-il ici ? Et là ? Est-ce le même nombre ? » Rappelez avant de commencer : « Il faut en entourer deux. »",
        watch: "Notez qui dit le nombre de chaque collection avant de choisir. L'élève qui se fie à l'aspect reprend avec des jetons : deux collections de formes différentes, mais autant de jetons. Celui qui réussit peut fabriquer une collection qui a autant d'éléments qu'une collection donnée.",
      },
    },
    'K:one-more-one-less': {
      title: "Un de plus, un de moins",
      objective: "Les élèves dénombrent une collection jusqu'à 9, dessinent une image de plus ou en barrent une selon l'étiquette, et écrivent combien il y en a maintenant.",
      note: {
        mistake: "Après avoir ajouté une image, les élèves recomptent tout depuis un, alors que le nombre suivant de la comptine est la réponse. Sur la fiche où les deux étiquettes se mélangent, certains dessinent une image de plus partout sans lire « 1 de moins ».",
        words: "« Tu en as compté six. Il en arrive une de plus. Quel nombre vient juste après six ? » et « Il en part une. Quel nombre vient juste avant six ? » Faites dire la phrase entière : « Un de plus que six, c'est sept. Un de moins que six, c'est cinq. » Avant chaque case, faites montrer l'étiquette du doigt.",
        watch: "Repérez qui donne le nouveau nombre sans recompter. Celui qui recompte à chaque fois manipule sur la grille de dix : poser un jeton et dire le nombre suivant, en retirer un et dire le nombre d'avant. Celui qui répond sans recompter peut jouer au « nombre d'avant, nombre d'après » sur la bande numérique.",
      },
    },
    'K:compare-groups#comparer-des-quantites-3': {
      title: "Colorier le plus grand nombre",
      objective: "Les élèves comparent deux nombres écrits jusqu'à 10 et colorient le plus grand.",
      note: {
        mistake: "Les élèves colorient au hasard ou toujours le premier nombre de la case, sans se représenter les quantités. Ils confondent 6 et 9, et hésitent entre deux nombres voisins comme 7 et 8.",
        words: "« Lequel est le plus grand ? Comment le savoir ? » Donnez deux moyens : « Cherche-les sur la bande numérique : le plus grand est celui qui vient après. » ou « Montre-les avec tes doigts ou avec des jetons : lequel en a le plus ? » Dites : « Huit, c'est plus que sept. »",
        watch: "Observez qui a besoin de la bande numérique ou des doigts et qui répond directement. Vérifiez les paires de nombres voisins et la paire 6 et 9. Celui qui répond sans aide peut ranger trois nombres du plus petit au plus grand.",
      },
    },
    'K:compare-groups#comparer-des-quantites-4': {
      title: "Mon prénom : écrire, compter, comparer",
      objective: "Les élèves écrivent leur prénom et celui d'un camarade, une lettre par case, comptent les lettres de chacun et entourent le prénom qui en a le plus.",
      note: {
        mistake: "Les élèves comptent toutes les cases de la ligne au lieu des lettres écrites. Ils pensent que le prénom écrit le plus grand a le plus de lettres. Un trait d'union (Jean-Paul) les fait hésiter : ce n'est pas une lettre.",
        words: "« Une lettre dans chaque case. Compte seulement les cases où il y a une lettre. » Puis : « Ton prénom a cinq lettres, celui de Tom en a trois. Qui en a le plus ? » Pour vérifier, faites des paires lettre à lettre entre les deux prénoms.",
        watch: "Regardez si l'élève compte les cases remplies et elles seules. Celui qui hésite pose un jeton sur chaque lettre. Celui qui réussit peut trouver un camarade dont le prénom a autant de lettres que le sien.",
      },
    },
    'K:count-how-many#comparer-des-quantites': {
      title: "Ma famille : dessiner et compter",
      objective: "Les élèves dessinent leur famille, montrent sur des grilles de dix le nombre de personnes, de frères, de sœurs et d'animaux, et écrivent chaque nombre.",
      note: {
        mistake: "Les élèves oublient de se compter eux-mêmes parmi les personnes de la famille, ou comptent deux fois un frère dessiné à deux endroits. Sur la grille, ils remplissent les cases en désordre et ne savent plus combien ils en ont coloriées.",
        words: "« Est-ce que tu es dans ta famille ? Alors tu te comptes aussi. » Pour la grille : « On remplit la première rangée d'abord, de gauche à droite, une case par personne. » Restez délicat : chaque famille est différente, et « je n'en ai pas » est une réponse juste, qui s'écrit 0.",
        watch: "Vérifiez que le nombre écrit correspond aux cases remplies de la grille. L'élève qui remplit la grille au hasard reprend avec des jetons posés rangée par rangée. Celui qui réussit peut comparer avec un camarade : « Qui a le plus de personnes dans sa famille ? »",
      },
    },
    'K:numeral-formation#comparer-des-quantites': {
      title: "Écrire les chiffres de 5 à 9",
      objective: "Les élèves repassent les chiffres de 5 à 9 en partant du point orange et en suivant les flèches, puis révisent l'écriture des dix chiffres de 0 à 9.",
      note: {
        mistake: "Les élèves dessinent le 8 en empilant deux ronds et le 9 en collant un bâton à une boule, sans partir du point orange. Le 5, le 7 et le 9 en miroir sont fréquents à cet âge et ne sont pas inquiétants.",
        words: "Gardez les petites phrases de la première fiche et ajoutez-en une par chiffre, par exemple pour le 5 : « Je descends, je fais le ventre, je mets le chapeau. » Pour le 8 : « Je fais un S, puis je remonte en fermant. » À chaque chiffre : « Où commence-t-il ? Dans quel sens va la flèche ? »",
        watch: "Regardez la main pendant le tracé : un 8 réussi peut avoir été fait en deux ronds. Corrigez un seul chiffre à la fois. L'élève qui écrit les dix chiffres sans modèle, dans le bon sens, peut écrire seul le nombre sous chaque collection qu'il dénombre.",
      },
    },

    // ── Comparer des longueurs et des masses ─────────────────────────────────────────────────────────────────────
    'K:compare-size-extremes': {
      title: "Le plus grand, le plus haut",
      objective: "Les élèves comparent les images d'une rangée et entourent la plus grande, puis la plus haute.",
      note: {
        mistake: "Les élèves disent « grand » pour tout : un objet haut et un objet long sont tous les deux « le grand ». Pour « le plus haut », certains entourent l'image placée le plus haut sur la page, pas celle qui est la plus haute du pied au sommet.",
        words: "Choisissez le mot qui convient : « Un arbre, une tour : on dit HAUT. Celui qui prend le plus de place, c'est le plus GRAND. » Demandez : « Sont-ils tous posés sur la même ligne ? Regarde du bas jusqu'en haut. Lequel est le plus haut ? » Demandez aussi le contraire : « Lequel est le plus petit ? le plus bas ? »",
        watch: "Regardez qui observe toutes les images de la rangée avant d'entourer. Celui qui entoure après en avoir regardé deux touche chaque image et dit son mot de taille. Celui qui réussit peut comparer en vrai deux élèves dos à dos, puis deux objets de la classe.",
      },
    },
    'K:compare-size-extremes#longueurs-et-masses': {
      title: "Long et court",
      objective: "Les élèves entourent l'objet le plus long de chaque rangée, puis toutes les grandes images d'une collection en laissant les petites.",
      note: {
        mistake: "Les élèves choisissent l'objet qui va le plus loin à droite sans regarder où il commence. Sur la fiche des grandes images, ils n'entourent que la plus grande, comme sur la fiche d'avant, ou entourent tout.",
        words: "« Pour comparer deux longueurs, on part du même bout. » Alignez deux crayons sur la table, puis décalez-en un : « Lequel est le plus long maintenant ? Pourquoi ? » Pour la deuxième fiche : « Cette fois, il y en a plusieurs à entourer : toutes les grandes. »",
        watch: "Repérez qui regarde les deux bouts. Faites comparer de vraies bandes de papier ou des rubans posés côte à côte à partir du même trait. L'élève qui aligne de lui-même les objets avant de comparer est prêt à en ranger trois.",
      },
    },
    'K:compare-size-extremes#longueurs-et-masses-2': {
      title: "Grandes et petites formes",
      objective: "Les élèves comparent des formes de tailles différentes et entourent la plus grande de chaque rangée.",
      note: {
        mistake: "Les élèves ne regardent qu'une direction : une forme haute et étroite leur paraît plus grande qu'une forme basse et large. Quand les formes d'une rangée ne sont pas les mêmes, certains entourent leur forme préférée.",
        words: "« La plus grande, c'est celle qui prend le plus de place. » Proposez de vérifier en vrai : « Pose la petite forme sur la grande : est-ce qu'elle rentre dedans ? » Avec des formes découpées, faites superposer deux à deux.",
        watch: "Observez qui compare deux à deux et qui choisit au premier regard. L'élève qui hésite superpose des formes découpées. Celui qui réussit peut ranger trois formes de la plus petite à la plus grande.",
      },
    },
    'K:order-by-size': {
      title: "Petit, moyen, grand",
      objective: "Les élèves rangent trois puis cinq images de la plus petite à la plus grande en les numérotant de 1 à 3, puis de 1 à 5.",
      note: {
        mistake: "Avec trois images, les élèves trouvent le plus petit et le plus grand et devinent celui du milieu. Avec cinq, ils placent bien les deux bouts et mélangent le milieu, ou numérotent de gauche à droite sans regarder les tailles.",
        words: "« Cherche le plus petit : c'est le numéro 1. Regarde ceux qui restent : lequel est le plus petit maintenant ? » Employez « plus petit que » et « plus grand que » : « La tasse est plus grande que la cuillère et plus petite que la casserole. » En classe, rangez trois élèves, puis cinq, par taille.",
        watch: "Repérez qui recommence à chaque fois par « le plus petit de ceux qui restent » : il a une méthode et peut faire la fiche de cinq. Celui qui devine reste avec trois images ou range de vrais objets (poupées gigognes, bâtonnets).",
      },
    },
    'K:order-by-size#longueurs-et-masses': {
      title: "Du plus bas au plus haut",
      objective: "Les élèves rangent quatre images de la plus basse à la plus haute en les numérotant de 1 à 4.",
      note: {
        mistake: "Les élèves numérotent d'après l'endroit où l'image est placée sur la page, pas d'après sa hauteur. Ils confondent « bas » et « petit » : une image large mais basse est rangée en dernier parce qu'elle « est grande ».",
        words: "« Ici, on compare la hauteur : du pied jusqu'au sommet. » « Le plus bas a le numéro 1. Parmi ceux qui restent, lequel est le plus bas ? » Faites comparer en vrai des tours de cubes : « Ta tour est plus haute que la mienne. »",
        watch: "Observez qui regarde le sommet de chaque image en partant de la même ligne de sol. Celui qui se trompe construit quatre tours de cubes et les range. Celui qui réussit peut ranger cinq objets de la classe par hauteur.",
      },
    },
    'K:heavy-light': {
      title: "Lourd ou léger ?",
      objective: "Les élèves comparent deux objets du quotidien en pensant aux vrais objets et entourent le plus lourd.",
      note: {
        mistake: "Les élèves entourent l'objet qui paraît le plus gros. Un gros ballon de baudruche est choisi plutôt qu'un petit caillou, parce que pour eux plus gros a toujours voulu dire plus.",
        words: "Apportez un ballon de baudruche et un caillou, ou une grande boîte vide et une petite bouteille pleine : « Lequel est le plus gros ? Lequel est le plus lourd ? Prends-en un dans chaque main. » Dites : « Gros, c'est la place qu'il prend. Lourd, c'est comme il appuie sur ta main. »",
        watch: "Regardez les paires où le plus petit objet est le plus lourd : elles montrent qui a compris. Faites jouer la balance avec les bras tendus, un objet dans chaque main : le côté lourd descend. Quand deux objets semblent pareils, sortez la balance Roberval ; celui qui prévoit puis vérifie peut ranger trois objets du plus léger au plus lourd.",
      },
    },

    // ── Composer et décomposer les nombres jusqu'à 10 ────────────────────────────────────────────────────────────
    'K:number-bonds-k': {
      title: "Les compléments à 5",
      objective: "Les élèves décomposent 5 en deux parties et écrivent dans le rond en pointillés du schéma la partie qui manque.",
      note: {
        mistake: "Les élèves ajoutent les deux nombres qu'ils voient : quand le schéma montre 5 pour le tout et 2 pour une partie, ils écrivent 7 dans le rond vide. Jusque-là, réunir voulait toujours dire ajouter.",
        words: "Montrez et dites : « Ce rond, c'est le tout. Ces deux ronds, ce sont les parties. » Demandez : « Le tout, c'est cinq. Une partie, c'est deux. Combien pour l'autre partie ? » Montrez-le avec cinq jetons : « Deux ici. Combien là-bas ? » ou avec la main : cinq doigts, deux baissés.",
        watch: "Cherchez les réponses plus grandes que le tout : l'élève a additionné. Revenez aux jetons et partagez une même collection de plusieurs façons avant de reprendre la fiche. Celui qui répond vite peut montrer toutes les façons de faire cinq avec ses deux mains.",
      },
    },
    'K:number-bonds-k#composer-decomposer': {
      title: "Les compléments à 6 et à 7",
      objective: "Les élèves écrivent dans le rond en pointillés la partie qui manque dans des schémas dont le tout est 6, puis 7.",
      note: {
        mistake: "Les élèves continuent à additionner les deux nombres visibles, ou comptent sur leurs doigts à partir de un et se trompent d'un. Avec 6 et 7, ils ne s'appuient pas sur ce qu'ils savent de 5.",
        words: "« Le tout, c'est six. Une partie, c'est quatre. Combien manque-t-il pour faire six ? » Montrez une main entière et un doigt : « Cinq et un, ça fait six. » Gardez six ou sept jetons sur la table : on en cache une partie sous la main, on cherche l'autre.",
        watch: "Repérez qui part de la partie donnée et surcompte jusqu'au tout (« quatre… cinq, six : deux »). Celui qui recompte tout depuis un reprend le jeu des jetons cachés. Celui qui répond sans compter est prêt à décomposer 8 et 9.",
      },
    },
    'K:number-bonds-k#composer-decomposer-2': {
      title: "Décomposer 6 et 7 en coloriant",
      objective: "Les élèves colorient autant de cases en rouge que le nombre rouge et autant en bleu que le nombre bleu, et voient que les deux parties ensemble font 6 ou 7.",
      note: {
        mistake: "Les élèves colorient les cases rouges et bleues en désordre et ne savent plus combien ils en ont faites. Certains colorient trop de cases en rouge et n'ont plus de place pour le bleu.",
        words: "« D'abord le rouge : un, deux, trois, quatre, stop. Ensuite le bleu, à la suite : un, deux. » Puis : « Combien de cases en tout ? Quatre et deux, ça fait six. » Faites dire la phrase pour chaque ligne.",
        watch: "Vérifiez que les deux couleurs se suivent et que le nombre de cases de chaque couleur est juste. L'élève qui dépasse colorie en disant chaque nombre à voix haute. Celui qui réussit peut dire une autre façon de faire six avec deux couleurs.",
      },
    },
    'K:number-bonds-k#composer-decomposer-3': {
      title: "Décomposer 8 et 9",
      objective: "Les élèves écrivent dans le rond en pointillés la partie qui manque dans des schémas dont le tout est 8, puis 9.",
      note: {
        mistake: "Avec 8 et 9, compter sur les doigts devient long : les élèves se perdent et donnent une réponse fausse d'un. Certains reviennent à l'addition des deux nombres visibles quand la fiche s'allonge.",
        words: "Appuyez-vous sur 5 et sur la grille de dix : « Huit, c'est cinq et trois. Si une partie est cinq, l'autre est trois. » Demandez : « Le tout, c'est neuf. Une partie, c'est sept. Combien en manque-t-il ? » et faites vérifier avec neuf jetons.",
        watch: "Notez les réponses fausses d'un : l'élève a compté un doigt de trop. Celui qui utilise « cinq et… » est prêt pour les maisons des nombres. Celui qui recompte tout reste avec les jetons et la grille de dix.",
      },
    },
    'K:number-bonds-k#composer-decomposer-4': {
      title: "Les maisons des nombres",
      objective: "Les élèves complètent les étages d'une maison des nombres, puis trouvent toutes les façons de décomposer le nombre du toit en deux parties.",
      note: {
        mistake: "Les élèves écrivent à un étage une partie qui, avec l'autre, ne fait pas le nombre du toit. Sur la fiche « toutes les façons », ils écrivent les décompositions au hasard et en oublient.",
        words: "« Dans la maison du six, chaque étage fait six. » Pour trouver toutes les façons, suivez un ordre : « Un et cinq, deux et quatre, trois et trois… et ensuite ? » Montrez que deux et quatre ou quatre et deux, c'est la même quantité : l'ordre ne compte pas.",
        watch: "Regardez si l'élève suit un ordre pour chercher toutes les façons. Celui qui écrit au hasard fait passer des jetons un par un d'une main dans l'autre en disant chaque décomposition. Celui qui trouve toutes les décompositions et explique pourquoi il n'y en a pas d'autre est prêt pour le jeu du gobelet.",
      },
    },
    'K:number-bonds-k#composer-decomposer-5': {
      title: "Combien sont cachés sous le gobelet ?",
      objective: "Les élèves connaissent le nombre total d'objets (de 2 à 9), en voient une partie et trouvent combien sont cachés sous le gobelet.",
      note: {
        mistake: "Les élèves écrivent le nombre d'objets qu'ils voient ou le nombre total, au lieu de ceux qui sont cachés. D'autres ajoutent les deux nombres.",
        words: "Jouez d'abord en vrai : posez sept jetons et cachez-en sous un gobelet. « Il y en avait sept. J'en vois quatre. Combien sont cachés ? » Faites dire : « Quatre et trois, ça fait sept : il y en a trois cachés. » Puis soulevez le gobelet pour vérifier.",
        watch: "Notez qui surcompte à partir de ce qu'il voit jusqu'au total. Celui qui donne le nombre visible reprend la question avec vous : « On cherche ceux qu'on ne voit pas. » Celui qui répond juste peut cacher les jetons à son tour et poser la devinette à un camarade.",
      },
    },
    '1:make-10': {
      title: "Combien pour faire 10 ?",
      objective: "Les élèves savent qu'il y a 10 objets en tout, en voient une partie et trouvent combien sont cachés sous le gobelet pour faire 10.",
      note: {
        mistake: "Les élèves connaissent cinq et cinq, neuf et un, mais recomptent depuis un pour les autres paires. Beaucoup ne voient pas que trois et sept, sept et trois, c'est la même paire.",
        words: "« Avec six, combien faut-il pour faire dix ? » Appelez ces paires « les amis de dix » ou « les compléments à dix ». Sur la grille de dix : « Six cases sont pleines. Combien sont vides ? » Avec les doigts : dix doigts, six levés, combien baissés ?",
        watch: "Qui répond en regardant les cases vides, sans recompter les pleines ? Celui-là peut jouer au gobelet avec un camarade ; les autres restent avec la grille de dix et les doigts. La fiche la plus difficile monte jusqu'à 16 : gardez-la pour le CP.",
      },
    },
    'K:number-bonds-k#composer-decomposer-6': {
      title: "Les compléments à 10",
      objective: "Les élèves écrivent dans le rond en pointillés la partie qui manque dans des schémas dont le tout va jusqu'à 10, puis vaut 10.",
      note: {
        mistake: "Les élèves ajoutent les deux nombres visibles. Sur la fiche où le tout change d'un schéma à l'autre, certains écrivent toujours le complément à 10, même quand le tout est 8.",
        words: "« Le tout, c'est dix. Une partie, c'est quatre. L'autre partie ? » Faites dire les paires en chœur, comme une comptine : « un et neuf, deux et huit, trois et sept… » Gardez la grille de dix affichée et lisez le tout de chaque schéma avant de chercher.",
        watch: "Cherchez les réponses plus grandes que le tout et celles qui font toujours dix. Celui qui se trompe lit le tout à voix haute avant chaque schéma. Celui qui connaît les paires de dix sans compter est prêt pour la fiche avec les points.",
      },
    },
    'K:number-bonds-k#composer-decomposer-7': {
      title: "Les compléments à 10 avec des points",
      objective: "Les élèves s'aident des points dessinés dans le schéma pour trouver la partie qui manque pour faire 10.",
      note: {
        mistake: "Les élèves comptent les points un à un sans les regrouper et se trompent d'un. D'autres comptent les points de la partie donnée et écrivent ce nombre dans le rond vide.",
        words: "« Combien de points vois-tu ? Combien en faudrait-il pour arriver à dix ? » Montrez que les points se lisent comme sur la grille : « Cinq, et encore deux : sept. Il en manque trois. » Faites vérifier avec les doigts.",
        watch: "Observez qui lit les points par paquets de cinq. Celui qui compte un à un reprend sur la grille de dix avec des jetons. Celui qui n'a plus besoin des points peut dire les compléments à 10 de mémoire pendant le rituel.",
      },
    },
    'K:number-bonds-k#composer-decomposer-8': {
      title: "Colorier les parties, trouver le tout",
      objective: "Les élèves colorient deux parties de couleurs différentes et trouvent le tout, puis écrivent le tout qui manque dans le rond en pointillés d'un schéma.",
      note: {
        mistake: "Habitués à chercher une partie, les élèves écrivent dans le rond du tout la différence entre les deux parties au lieu de les réunir. En coloriant, ils mélangent les couleurs et perdent le compte.",
        words: "« Cette fois, c'est le tout qui manque. Trois et quatre, ça fait combien en tout ? » Avant chaque schéma : « Où est le rond vide ? C'est le tout ou une partie ? » Faites dire : « Trois cases rouges et quatre bleues, ça fait sept cases. »",
        watch: "Regardez si l'élève cherche le rond vide avant d'écrire. Celui qui se trompe de sens réunit deux tas de jetons en les poussant ensemble. Celui qui réussit les deux sortes de schémas a compris le lien entre le tout et les parties.",
      },
    },

    // ── Motifs et suites organisées ──────────────────────────────────────────────────────────────────────────────
    'K:patterns': {
      title: "Qu'est-ce qui suit ?",
      objective: "Les élèves lisent à voix haute une suite qui se répète (deux éléments, puis trois), trouvent le motif qui revient et entourent ce qui vient ensuite.",
      note: {
        mistake: "Les élèves regardent seulement la dernière image et en choisissent une différente : cela marche pour un motif de deux éléments, pas pour un motif de trois. D'autres recopient chaque fois la première image de la ligne.",
        words: "Lisez la suite ensemble en la tapant du doigt : « pomme, poire, pomme, poire, pomme… » Arrêtez-vous et laissez la classe dire la suite. Demandez : « Qu'est-ce qui revient toujours ? » et appelez-le « le motif ». Faites aussi des suites avec le corps : on tape, on claque, on tape, on claque.",
        watch: "Repérez qui sait dire le motif (« pomme, poire »), pas seulement l'image suivante. L'élève qui récite juste mais entoure faux s'est arrêté de réciter avant de regarder les choix : faites-lui relire la ligne, dire le mot suivant, puis seulement chercher l'image. Celui qui réussit les motifs de trois peut inventer sa propre suite avec des perles.",
      },
    },
    'K:patterns#motifs': {
      title: "Les suites AABB",
      objective: "Les élèves trouvent le motif d'une suite où chaque élément revient deux fois (deux, puis deux) et entourent ce qui vient ensuite.",
      note: {
        mistake: "Les élèves prennent la suite pour une alternance simple et mettent une seule image de chaque. Après une image, ils changent toujours, même quand la suite n'en est qu'à la première des deux.",
        words: "Lisez en marquant le rythme : « rouge, rouge, bleu, bleu, rouge, rouge… » Faites frapper deux fois dans les mains, puis deux fois sur les cuisses. Demandez : « Combien de fois chaque image revient-elle avant de changer ? »",
        watch: "Écoutez si l'élève découpe la suite en paquets (« rouge rouge, bleu bleu »). Celui qui se trompe entoure chaque motif sur la ligne avant de chercher la suite. Celui qui réussit peut reproduire la suite avec des cubes ou des perles.",
      },
    },
    'K:patterns#motifs-2': {
      title: "Compléter une suite de formes",
      objective: "Les élèves trouvent l'image qui manque dans la case vide d'une suite, puis la forme qui vient ensuite dans une suite de formes.",
      note: {
        mistake: "Quand le trou est au milieu, les élèves regardent seulement l'image juste avant et oublient celle d'après. Dans les suites de formes, ils confondent deux formes proches, comme le carré et le rectangle.",
        words: "Lisez la ligne en frappant dans les mains à la case vide : « carré, rond, carré, (clap), carré, rond ». Demandez : « Quel est le motif ? Qu'est-ce qui va dans le trou ? » Vérifiez en relisant toute la ligne avec la réponse.",
        watch: "Repérez qui relit la ligne entière après avoir choisi : cette vérification rattrape la plupart des erreurs, apprenez-la comme dernière étape de chaque suite. Celui qui réussit peut fabriquer une suite avec un trou pour un camarade.",
      },
    },
    'K:patterns#motifs-3': {
      title: "Suites grand-petit, haut-bas",
      objective: "Les élèves trouvent le motif d'une suite où seule la taille ou la position change (grand-petit, haut-bas) et entourent ce qui vient ensuite.",
      note: {
        mistake: "Les élèves regardent ce qu'est l'image et non sa taille ou sa place : comme c'est toujours le même objet, ils croient qu'il n'y a pas de suite. Ils entourent une image de la bonne taille placée au mauvais endroit, ou l'inverse.",
        words: "« Ici, l'image ne change pas. Qu'est-ce qui change ? » Faites lire la suite avec des mots : « grand, petit, grand, petit… » ou « en haut, en bas… », puis avec le corps : debout, accroupi, debout, accroupi.",
        watch: "Observez qui nomme ce qui change (la taille, la place) avant de chercher. C'est la même structure que « pomme, poire » : l'élève qui le dit a compris qu'un motif ne dépend pas des objets qui le composent. Il peut passer aux suites qui grandissent.",
      },
    },
    'K:patterns#motifs-4': {
      title: "Des suites qui grandissent",
      objective: "Les élèves repèrent comment une suite évolue d'un groupe au suivant et entourent le groupe qui vient ensuite.",
      note: {
        mistake: "Les élèves cherchent un motif qui se répète et choisissent le premier groupe de la ligne. Ils voient que la suite grandit mais ajoutent trop ou pas assez au dernier groupe.",
        words: "« Est-ce que ça revient pareil ? Non : ça grandit. Comment ? » Comptez chaque groupe à voix haute et faites dire ce qui change d'un groupe au suivant. Construisez la suite en vrai avec des tours de cubes.",
        watch: "Écoutez si l'élève décrit la règle (« un de plus à chaque fois ») avant de choisir. Celui qui hésite construit les groupes avec des cubes et compte ce qui a été ajouté. Celui qui dit la règle peut décrire à l'oral une suite comme « un rond, deux carrés, un rond, trois carrés… ».",
      },
    },

    // ── La suite des nombres ─────────────────────────────────────────────────────────────────────────────────────
    'K:count-forward-missing': {
      title: "Les nombres manquants sur la bande numérique",
      objective: "Les élèves comptent le long d'une bande numérique jusqu'à 10 et écrivent les nombres qui manquent.",
      note: {
        mistake: "Les élèves récitent depuis un mais ne savent pas dire ce qui vient après un nombre du milieu : pour combler le trou après 7, ils repartent de un en chuchotant. Ils écrivent 6 à la place de 9.",
        words: "« Qu'est-ce qui vient juste après sept ? Dis-le sans partir de un. » Récitez ensemble à partir de différents nombres : « On part de six : sept, huit, neuf. » Faites suivre la bande du doigt en récitant.",
        watch: "Repérez qui repart de un pour chaque trou : il a besoin de nombreux petits « pars de… et continue » à l'oral avant d'autres fiches. Celui qui complète sans repartir de un peut compléter une bande qui ne commence pas à un.",
      },
    },
    'K:before-after-back': {
      title: "Avant et après",
      objective: "Les élèves écrivent le nombre qui vient juste avant et juste après un nombre jusqu'à 10, et celui qui se trouve entre deux nombres.",
      note: {
        mistake: "« Après » est facile : c'est le mot suivant de la comptine. « Avant » est difficile : les élèves réécrivent le nombre d'après ou remontent depuis un pour le trouver.",
        words: "Sur la bande numérique : « Mets ton doigt sur six. Le nombre d'avant est un pas en arrière. Le nombre d'après est un pas en avant. » Faites le lien avec un de moins et un de plus : « Avant six, c'est cinq : un de moins. »",
        watch: "Repérez qui trouve le nombre d'avant sans remonter depuis un. Celui qui n'y arrive pas garde la bande sous les yeux pour chaque case ; retirez-la seulement quand il ne la regarde plus. Celui qui réussit est prêt à compter à rebours.",
      },
    },
    'K:before-after-back#suite-des-nombres': {
      title: "Compter à rebours : 10, 9, 8…",
      objective: "Les élèves récitent la suite des nombres à l'envers à partir de 10 et écrivent les nombres qui manquent dans un compte à rebours.",
      note: {
        mistake: "Les élèves sautent un nombre ou passent de 10 à 8. Ils écrivent la suite dans l'ordre croissant, parce qu'ils ont l'habitude de compter en avançant.",
        words: "Comptez comme une fusée : « dix, neuf, huit… un, zéro, décollage ! » en vous accroupissant, puis en sautant. Sur la bande : « On recule d'un pas à chaque nombre. » Demandez : « Quel nombre vient juste avant sept ? »",
        watch: "Écoutez le compte à rebours de chaque élève à l'oral avant la fiche : celui qui bute reprend avec la bande, le doigt qui recule. Celui qui récite sans hésiter peut partir d'un autre nombre que dix.",
      },
    },
    'K:before-after-back#suite-des-nombres-2': {
      title: "Relier les points de 10 à 1",
      objective: "Les élèves relient des points numérotés en comptant à l'envers de 10 à 1 pour terminer un dessin déjà commencé.",
      note: {
        mistake: "Les élèves relient les points dans l'ordre croissant par habitude. D'autres vont vers le point le plus proche plutôt que vers le nombre suivant du compte à rebours.",
        words: "« Tu es sur huit. Quel nombre vient juste avant huit ? Cherche-le avant de tracer. » Gardez un doigt sur le point où vous êtes et cherchez le suivant des yeux.",
        watch: "Observez les trois premiers traits : l'élève qui cherche le nombre avant de bouger le crayon finira seul. Si le dessin est faux, recomptez ensemble à rebours le long des traits pour trouver l'erreur. Celui qui réussit peut réciter à rebours à partir de quinze ou de vingt pendant le rituel.",
      },
    },
    'K:count-on': {
      title: "Surcompter à partir de la boîte",
      objective: "Les élèves partent du nombre écrit sur une boîte fermée, continuent à compter sur les images à côté et écrivent combien il y en a en tout, jusqu'à 10.",
      note: {
        mistake: "Les élèves repartent de un et essaient de compter ce qu'ils ne voient pas dans la boîte. D'autres redisent le nombre de la boîte pour la première image à côté et trouvent un de moins.",
        words: "Tapez la boîte et faites durer son nombre : « siiix ». Puis montrez chaque image à côté : « sept, huit ». Demandez : « Faut-il compter ce qu'il y a dans la boîte ? Que nous dit le nombre écrit dessus ? »",
        watch: "Écoutez le premier mot que dit l'élève : celui qui chuchote « un, deux, trois » jusqu'au nombre de la boîte compte encore tout. Entraînez-vous avec un vrai sac fermé qui porte son nombre. Celui qui surcompte d'emblée peut surcompter sur la bande numérique.",
      },
    },
    'K:count-forward-missing#suite-des-nombres': {
      title: "Compter à partir d'un nombre",
      objective: "Les élèves récitent la suite des nombres à partir d'un nombre donné, au moins jusqu'à 30, et complètent des bandes qui ne commencent pas à 1.",
      note: {
        mistake: "Les élèves repartent de un pour chaque bande. Après dix-neuf ou vingt-neuf, ils disent « dix-dix » ou « vingt-dix ». Ils ne savent pas encore écrire les grands nombres et recopient ceux de la bande voisine.",
        words: "« On part de douze : treize, quatorze, quinze… » Récitez à partir de nombres différents, sans repartir de un. Faites remarquer qu'après dix-neuf vient vingt, et après vingt-neuf, trente. En GS, la comptine va jusqu'à trente et l'écriture jusqu'à dix : faites les bandes à l'oral, le doigt sur chaque case, et n'exigez pas l'écriture des grands nombres.",
        watch: "La fiche propose des bandes qui dépassent trente : choisissez la plus facile et restez à l'oral au-delà. Repérez qui repart de un. Celui qui continue sans hésiter à partir de n'importe quel nombre jusqu'à trente a atteint l'attendu de fin de grande section.",
      },
    },
    'K:dot-to-dot-sequence': {
      title: "Points à relier de 1 à 10",
      objective: "Les élèves relient des points numérotés dans l'ordre de la comptine, en partant du point orange, pour terminer un dessin.",
      note: {
        mistake: "Les élèves relient un point au point le plus proche, pas au nombre suivant. Ils lèvent le crayon, perdent leur place et ne savent plus où ils en étaient.",
        words: "« Dis le nombre où tu es. Lequel vient après ? Trouve-le AVANT de tracer. » Gardez un doigt sur le point où vous êtes et cherchez le nombre suivant des yeux.",
        watch: "Observez les trois premiers traits : l'élève qui cherche le nombre suivant avant de bouger le crayon finira seul. Si le dessin est faux, recomptez ensemble le long des traits pour trouver où l'ordre s'est perdu. Celui qui réussit peut passer aux points au-delà de 10.",
      },
    },
    'K:dot-to-dot-sequence#suite-des-nombres': {
      title: "Au-delà de 10 : points à relier jusqu'à 30",
      objective: "Les élèves relient des points numérotés de 11 à 20, puis de 11 à 30, en récitant la comptine sans s'arrêter.",
      note: {
        mistake: "Les élèves lisent 12 comme 21 ou cherchent « dix-deux » : onze, douze, treize, quatorze, quinze et seize ne disent pas leur dizaine. Après dix-neuf ou vingt-neuf, ils ne trouvent plus le point suivant.",
        words: "Récitez d'abord à l'oral en pointant une bande numérique jusqu'à 30 : « onze, douze… seize, dix-sept ». Montrez qu'après dix-neuf vient vingt, puis vingt-et-un. Demandez : « Tu es sur 14. Lequel vient après ? Cherche-le sur la bande avant de le chercher sur le dessin. »",
        watch: "Observez où l'élève se perd, souvent entre 16 et 17 ou à 20. Lire les nombres écrits au-delà de 10 n'est pas encore attendu en GS : la bande affichée est un appui, pas une évaluation. Celui qui finit seul récite la comptine jusqu'à trente.",
      },
    },
    'K:ordinal-position': {
      title: "Premier, deuxième, troisième",
      objective: "Les élèves repèrent le rang d'un objet dans une file en partant de la flèche, entourent l'image au rang demandé et écrivent le rang d'une image.",
      note: {
        mistake: "Les élèves comptent toujours depuis la gauche, même quand la flèche est à droite. Certains entourent trois images pour « troisième » au lieu de la seule image qui est à la troisième place.",
        words: "Demandez d'abord : « Où commence la file ? Cherche la flèche. » Puis : « Premier, deuxième, troisième : le troisième, c'est seulement celui-là. » Alignez cinq élèves : « Qui est deuxième ? Maintenant, retournez-vous. Qui est deuxième maintenant ? »",
        watch: "Regardez ce qui se passe quand la flèche est à droite : l'élève qui cherche la flèche avant de compter a compris. Séparez « trois » et « troisième » : « Trois, c'est combien. Troisième, c'est lequel. » Sur la deuxième fiche, l'élève écrit un nombre dans le cercle : acceptez 3 en le lisant « troisième ».",
      },
    },
    'K:ordinal-position#suite-des-nombres': {
      title: "Trouver le rang",
      objective: "Les élèves partent du drapeau, comptent jusqu'au rang écrit sur chaque étiquette (1er, 2e, 3e…) et font la marque demandée sur la bonne image, le drapeau pouvant être à un bout ou à l'autre de la file.",
      note: {
        mistake: "Les élèves partent toujours de la gauche, même quand le drapeau est à droite. Ils lisent « 2e » comme « deux » et font une marque sur deux images. Ils confondent les marques demandées.",
        words: "« Cherche d'abord le drapeau : c'est là que la file commence. » Lisez les étiquettes ensemble : « 1er se lit premier, 2e se lit deuxième. » Demandez : « Quelle marque montre l'étiquette ? »",
        watch: "Observez où l'élève pose le doigt avant de compter. Celui qui part du mauvais côté pose un jeton sur le drapeau. Celui qui réussit les deux fiches peut donner un rang à un camarade dans le rang de la classe.",
      },
    },
    'K:numeral-formation#suite-des-nombres': {
      title: "Écrire les nombres de 1 à 10",
      objective: "Les élèves repassent les nombres de 1 à 10 en suivant les flèches, puis comptent les images de chaque ligne et repassent le nombre qui dit combien il y en a.",
      note: {
        mistake: "Pour 10, les élèves écrivent le 0 avant le 1 ou laissent un grand espace entre les deux chiffres, comme s'il s'agissait de deux nombres. Sur la deuxième fiche, certains repassent le nombre sans avoir compté.",
        words: "« Dix s'écrit avec deux chiffres : d'abord le 1, puis le 0, côte à côte. » Rappelez les petites phrases de chaque chiffre. Pour la deuxième fiche : « D'abord je compte les images, je dis le nombre, ensuite je le repasse. »",
        watch: "Regardez la main pendant le tracé et l'ordre des deux chiffres de dix. Celui qui écrit seul les nombres de 1 à 10, dans le bon sens, a atteint l'attendu de fin de grande section. Il peut écrire le nombre de jetons qu'un camarade lui montre.",
      },
    },

    // ── Résoudre des problèmes ───────────────────────────────────────────────────────────────────────────────────
    'K:combine-groups': {
      title: "Combien en tout ?",
      objective: "Les élèves réunissent deux collections, comptent tous les éléments et écrivent combien il y en a en tout, jusqu'à 10.",
      note: {
        mistake: "Les élèves comptent le premier groupe, repartent de un pour le second et écrivent ce deuxième nombre. Ils comptent deux groupes ; ils ne les réunissent pas encore.",
        words: "« Ici, il y en a trois. Là, il y en a deux. On les pousse ensemble. Combien en tout ? » Comptez par-dessus l'espace sans vous arrêter : « un, deux, trois… quatre, cinq ». Dites : « Trois et deux, ça fait cinq. » La fiche imprime + et = entre les images : lisez-les « et » et « ça fait » ; les signes seront nommés au CP.",
        watch: "Regardez ce qui se passe à l'espace entre les deux groupes : l'élève qui continue de compter a réuni les collections. Celui qui dit le premier nombre et surcompte à partir de lui utilise déjà une stratégie de CP : laissez-le faire. Prenez la fiche de base : la plus difficile dépasse 10.",
      },
    },
    'K:take-away': {
      title: "Enlever : combien en reste-t-il ?",
      objective: "Les élèves observent une grille de dix où certains points sont barrés, comptent les points qui restent et écrivent combien il en reste.",
      note: {
        mistake: "Les élèves comptent tous les points, barrés ou non, et réécrivent le nombre de départ. D'autres comptent les points barrés et écrivent combien on en a enlevé, pas combien il en reste.",
        words: "« Sept points. Deux sont barrés : ils sont partis. Compte ceux qui sont encore là. » Demandez : « Quel nombre dit combien il en reste ? » La fiche écrit le calcul avec − et = : lisez-le « sept, j'en enlève deux, il en reste cinq », sans nommer les signes.",
        watch: "L'élève qui n'écrit pas encore le chiffre montre la carte ou colle une étiquette. Regardez quels points l'élève touche en comptant. Avec de vrais jetons sur une grille de dix en papier, faites glisser hors de la grille ceux qu'on enlève : il ne reste dessus que ceux qui restent. Celui qui répond sans recompter le tout est prêt pour les petits problèmes racontés.",
      },
    },
    '1:word-problems': {
      title: "Deux couleurs : combien en tout ?",
      objective: "Les élèves écoutent une histoire où un même objet est de deux couleurs, colorient autant d'images de chaque couleur et écrivent les deux nombres et le total, jusqu'à 10.",
      note: {
        mistake: "Les élèves colorient toutes les images de la ligne ou mélangent les couleurs au lieu de colorier d'abord les unes, puis les autres. Ils écrivent les nombres dans le désordre dans la phrase « … et …, ça fait … ».",
        words: "Lisez l'histoire deux fois, lentement : « Sur l'étagère, il y a 3 tasses rouges et 5 tasses bleues. Combien de tasses y a-t-il sur l'étagère ? » Demandez : « Combien de rouges ? Colorie. Combien de bleues ? Colorie à la suite. » Puis lisez la phrase de la fiche : « Trois et cinq, ça fait huit. » Les images en trop restent blanches.",
        watch: "Faites redire l'histoire avant de colorier. L'élève qui écrit le dernier nombre entendu comme réponse rejoue l'histoire avec des cubes de deux couleurs. Celui qui réussit peut inventer une histoire à deux couleurs pour la classe.",
      },
    },
    '1:word-problems#problemes': {
      title: "Dessiner pour résoudre",
      objective: "Les élèves écoutent un problème où des objets arrivent ou partent, le dessinent dans le cadre et écrivent la réponse, jusqu'à 10.",
      note: {
        mistake: "Les élèves dessinent avec beaucoup de détails et perdent le fil, ou ne dessinent que le premier nombre. Quand des objets partent, ils dessinent les deux nombres côte à côte et comptent le tout.",
        words: "« Un rond suffit pour chaque objet. » Lisez l'histoire en plusieurs temps : « Au début, il y a… Ensuite, il en arrive… ou il en part… À la fin ? » Pour ceux qui partent : « Dessine-les tous, puis barre ceux qui s'en vont. » Avant d'écrire : « À la fin, y en a-t-il plus ou moins qu'au début ? »",
        watch: "Écoutez l'élève raconter l'histoire avec son dessin. Celui qui sait jouer l'histoire avec des jetons mais dessine faux a besoin du lien entre l'action et le dessin, pas de plus de comptage. Celui qui réussit peut dessiner plus vite, avec des traits ou des points.",
      },
    },
    '2:share-and-group': {
      title: "Partager équitablement",
      objective: "Les élèves partagent un tas d'objets de façon équitable dans des bacs et écrivent combien chacun reçoit.",
      note: {
        mistake: "Les élèves distribuent quelques objets dans chaque bac et s'arrêtent en laissant un reste dans le tas, ou les bacs finissent inégaux. Ils écrivent le nombre de bacs à la place de ce que reçoit chacun.",
        words: "« Un pour toi, un pour toi, un pour toi, puis on recommence, jusqu'à ce que le tas soit vide. Tous les bacs en ont-ils autant ? » Posez la question : « Combien chacun reçoit-il ? » Sur la fiche, faites barrer chaque objet du tas et dessiner un point dans un bac.",
        watch: "Partagez d'abord avec des jetons et des gobelets, avant la fiche. Vérifiez qu'il ne reste rien dans le tas et que chaque bac en a autant. Celui qui réussit peut partager entre trois, puis entre quatre.",
      },
    },

    // ── Trier, compter et représenter ────────────────────────────────────────────────────────────────────────────
    'K:classify-count-kinds': {
      title: "Trier et compter chaque sorte",
      objective: "Les élèves observent une collection mélangée, comptent séparément chaque sorte d'images et écrivent combien il y en a de chaque sorte.",
      note: {
        mistake: "Les élèves comptent tout ce qui est sur la page comme une seule collection, ou comptent une sorte et se perdent parce que les images sont mélangées. Une image est comptée deux fois ou pas du tout.",
        words: "« Maintenant, on compte seulement les oiseaux. Est-ce un oiseau ? Alors je le coche. » Apprenez à barrer ou à pointer chaque image comptée. Demandez ensuite : « De quelle sorte y en a-t-il le plus ? »",
        watch: "Regardez qui marque ce qu'il a compté. Celui qui marque et trouve quand même un nombre faux a un problème de comptage : comptez ensemble à voix haute en touchant chaque marque. Celui qui ne marque pas a un problème de repérage : donnez-lui un crayon et faites barrer chaque image comptée.",
      },
    },
    'K:classify-count-kinds#trier-representer': {
      title: "Je vois… : chercher et compter dans une image",
      objective: "Les élèves cherchent dans une grande image chaque sorte d'objet indiquée et écrivent combien ils en trouvent.",
      note: {
        mistake: "Dans une image chargée, les élèves oublient un objet caché dans un coin ou en comptent un deux fois. Ils comptent aussi un objet qui ressemble sans être de la bonne sorte.",
        words: "« Je vois, je vois… des ballons ! » Faites chercher une sorte à la fois et cocher chaque objet trouvé. Rappelez le chemin des yeux : « On regarde de haut en bas, bande par bande. » Demandez : « Es-tu sûr de les avoir tous trouvés ? »",
        watch: "Observez qui coche et qui compte de mémoire. L'élève qui ne marque pas reçoit une couleur par sorte pour cocher. Celui qui réussit peut dire de quelle sorte il y en a le plus et de quelle sorte le moins.",
      },
    },
    'K:tally-marks': {
      title: "Les bâtons : dessiner, lire, relier",
      objective: "Les élèves représentent une quantité par des bâtons groupés par cinq (le cinquième barre les quatre premiers), lisent des bâtons et les relient au nombre.",
      note: {
        mistake: "Les élèves dessinent cinq bâtons debout et les barrent avec un sixième : chaque paquet vaut alors six. D'autres ne barrent jamais et tracent une longue rangée de bâtons.",
        words: "Récitez en traçant : « Un, deux, trois, quatre, et je ferme la barrière ! » Dites : « La barrière, c'est le cinquième. Ce n'est pas un bâton de plus. » Pour lire, partez du paquet : « Cinq… six, sept. » Avec deux paquets : « Cinq, dix… onze. »",
        watch: "Regardez les élèves tracer : comptez les bâtons debout avant la barre. Quand ils lisent, écoutez si « cinq » est dit d'un coup pour un paquet, et non « un, deux, trois, quatre, cinq ». Celui qui lit les paquets d'un coup peut noter les résultats d'un vote de la classe.",
      },
    },
    'K:estimate': {
      title: "Estimer avant de compter",
      objective: "Les élèves regardent une collection sans compter, entourent l'estimation qui leur paraît la meilleure, puis vérifient en comptant.",
      note: {
        mistake: "Les élèves comptent en cachette avant d'estimer, parce qu'ils veulent avoir juste. D'autres donnent un nombre fou (« cent ») pour huit objets. Dans les deux cas, estimer n'est pas encore pour eux une façon de réfléchir.",
        words: "« Une bonne idée du nombre, sans compter, ça s'appelle une estimation. Ce n'est pas un comptage. Regarde, réfléchis : plutôt cinq, ou plutôt vingt ? » Après le comptage : « Ton estimation était-elle proche ? Elle n'a pas besoin d'être pareille. » Félicitez les estimations proches, pas seulement les justes.",
        watch: "Repérez qui corrige son estimation après avoir compté : dites à la classe qu'une estimation reste comme elle est, le comptage est une deuxième réponse. Remarquez qui s'appuie sur une quantité connue (« ça ressemble à une grille de dix pleine ») : il peut estimer des collections plus grandes.",
      },
    },
    'K:colour-by-number': {
      title: "Coloriage magique",
      objective: "Les élèves lisent le nombre écrit dans chaque partie d'un dessin et la colorient avec la couleur que le code donne pour ce nombre.",
      note: {
        mistake: "Les élèves colorient d'après ce que la chose doit être (« l'herbe est verte ») et non d'après le nombre. Ils confondent 6 et 9, ou colorient la partie d'à côté parce qu'ils n'ont pas regardé le nombre à l'intérieur.",
        words: "« Cherche le nombre dans la partie. Cherche ce nombre dans le code. Quelle couleur ? » Une couleur à la fois : « On cherche d'abord tous les 3. Tous les 3 sont bleus. »",
        watch: "Regardez qui retourne au code pour chaque partie. Colorier une couleur à la fois garde le code en tête et montre vite qui ne distingue pas encore 6 et 9. Celui qui réussit peut fabriquer un petit coloriage magique pour un camarade.",
      },
    },

    // ── Solides et assemblages ───────────────────────────────────────────────────────────────────────────────────
    '2:flat-or-solid': {
      title: "Plat ou en volume ?",
      objective: "Les élèves trient des formes en figures planes et en solides en reliant chacune à son bac : figures planes à gauche, solides à droite.",
      note: {
        mistake: "Les élèves appellent la boule « un rond » et le cube « un carré » : le solide prend le nom de sa face. Sur le papier, tout est dessiné à plat, si bien que le dessin d'un cube est rangé avec les figures planes.",
        words: "« Une figure plane est toute plate, comme une feuille de papier. Un solide, on peut le prendre dans la main : il a du volume. » Montrez une vraie boîte : « Ceci est un solide. Sa face est un rectangle. » Demandez : « Peux-tu le prendre ? Peux-tu le remplir ? »",
        watch: "Écoutez les élèves qui appellent la boule un rond ou le cube un carré. Apportez de vrais objets : les dessins de solides sont difficiles à lire pour qui n'en a pas manipulé. Celui qui reconnaît le dessin d'un solide à son relief peut apprendre le nom des solides.",
      },
    },
    '2:solids-in-real-life': {
      title: "Reconnaître les solides",
      objective: "Les élèves relient chaque solide (boule, cube, pavé, cylindre, cône, pyramide) à un objet du quotidien de même forme, le colorient selon le code et disent son nom.",
      note: {
        mistake: "Les élèves associent d'après la taille ou la couleur, ou d'après un seul détail : tout ce qui est pointu est un cône, si bien que la pyramide et le cône se confondent. Une boîte de conserve couchée n'est pas reconnue comme un cylindre.",
        words: "Nommez chaque solide avec un objet : « Une boîte de conserve est un cylindre. Un ballon est une boule. Un chapeau pointu est un cône. Une boîte à chaussures est un pavé. » Faites dire ce qui les distingue : « Le cône a un fond rond et un côté qui roule. La pyramide n'a que des faces plates. »",
        watch: "Faites une chasse aux solides dans la classe en disant chaque nom à voix haute. Vérifiez les paires que les élèves confondent : le cône et la pyramide, le cube et le pavé. Celui qui les distingue peut trier les solides en « ça roule » et « ça ne roule pas ».",
      },
    },
    'K:compose-shapes': {
      title: "Tangram : deux et trois pièces",
      objective: "Les élèves regardent les deux ou trois pièces montrées au-dessus d'une forme et tracent dans la forme les traits qui montrent où ces pièces se rejoignent.",
      note: {
        mistake: "Les élèves tracent un trait là où aucune pièce ne pourrait s'arrêter, ou coupent la forme en parts sans regarder les pièces données. Ils ne pensent pas qu'une pièce peut être tournée ou retournée.",
        words: "Manipulez d'abord de vraies pièces : « Tourne-la. Retourne-la. Fais-la glisser. » Nommez ce qui se passe : « Deux petits triangles ont fait un carré. » Demandez : « Quelle pièce va dans ce coin ? Où est son grand côté ? »",
        watch: "Regardez qui tourne une pièce avant de demander de l'aide. L'élève qui trace au hasard pose des pièces découpées sur la forme, puis trace autour. Celui qui réussit peut passer au tangram à sept pièces.",
      },
    },
    'K:compose-shapes#solides-assemblages': {
      title: "Tangram : sept pièces",
      objective: "Les élèves colorient les sept pièces du tangram comme sur la légende, les découpent et les posent sur deux modèles pour les reconstituer.",
      note: {
        mistake: "Les élèves posent une pièce comme elle est sortie de la feuille et abandonnent quand elle ne rentre pas, sans penser à la tourner ou à la retourner. Ils gardent les grandes pièces pour la fin et n'ont plus de place.",
        words: "« Commence par les deux grands triangles. Où peuvent-ils aller ? » Puis : « Tourne-la. Retourne-la. » Demandez à la fin : « As-tu utilisé les sept pièces ? Est-ce que quelque chose dépasse ? »",
        watch: "Les ciseaux font partie de la séance : une pièce mal découpée ne rentre plus. Préparez des pièces déjà découpées pour les élèves qui apprennent encore à suivre un trait. Laissez travailler à deux et posez une pièce pour l'élève bloqué, pas toute la solution.",
      },
    },
  },
};

/**
 * The two moments without a sheet of the French substitute lessons of MATHS, grande section to CE2 (fr-math-gaps, 2026-12-22), as
 * lists/fr-rings*.js for français: 45 minutes hold two sheets, not four. The lesson opens with a counting or mental-arithmetic game
 * (ten minutes) and ends with a quiet moment; the sheets of these two moments stay in the pack as spare ones.
 * [from which week, text]: a game comes only when the year plan (units/pacing.js, calendar of 36 weeks) has taught what it needs.
 * (grade, subject, week or time of year, key) → the text of `together`, or null.
 */
'use strict';
const K = {
  morning: [
    [1, `Le compte des présents : faites passer un doudou ou une balle de main en main. Celui qui le reçoit dit le nombre suivant, et la classe l'aide. Au deuxième tour, on compte seulement les enfants assis par terre, puis seulement ceux qui portent du bleu.`],
    [1, `Les doigts cachés : les mains dans le dos, vous dites « trois ». Chacun prépare trois doigts sans regarder, puis tout le monde montre. Qui a fait autrement, avec les deux mains ? Continuez jusqu'à cinq, et avancez jusqu'à dix si la classe suit.`],
    [2, `La boîte qui sonne : laissez tomber des cubes dans une boîte, un par un, sans les montrer. Les yeux fermés, la classe compte les bruits dans sa tête, puis montre le nombre avec les doigts. On vide la boîte et l'on vérifie.`],
    [3, `Pareil avec ton corps : dites « quatre sauts », « six claquements de mains », « deux tours sur toi-même ». La classe compte à voix haute et s'arrête juste à temps. Un élève donne ensuite les ordres à votre place.`],
    [5, `Trop, pas assez, juste ce qu'il faut : posez cinq livres et appelez quatre élèves. Chacun en prend un. « En reste-t-il ? » Recommencez avec sept élèves. Avant chaque distribution, la classe dit ce qui va arriver.`],
    [7, `La figure mystère : cachez une forme découpée ou un livre derrière un dossier et faites dépasser un seul coin. « Est-ce qu'elle a une pointe ? Est-ce que ça pourrait être un disque ? » Montrez-en un peu plus à chaque réponse.`],
    [10, `Les tours : construisez deux tours de cubes, l'une derrière un livre. La classe voit la première, de cinq cubes, et reçoit un indice : « L'autre en a un de plus. » Combien ? On soulève le livre. Faites ensuite « un de moins ».`],
    [12, `L'autobus : trois élèves s'assoient sur des chaises rangées par deux. À l'arrêt, deux autres montent et s'assoient. Combien de voyageurs ? Au prochain arrêt, un descend. Racontez, la classe joue et compte. Un élève devient le conducteur et invente l'arrêt suivant.`],
    [15, `La maison du cinq : cinq élèves se placent dans une ronde. Au signal, chacun choisit l'un des deux coins de la salle. « Deux ici et trois là, cela fait toujours cinq. » On rejoue : combien de façons différentes la classe trouve-t-elle ?`],
    [17, `Cache-cubes : montrez six cubes, comptez-les ensemble. Couvrez-en quelques-uns avec un foulard. On en voit quatre : combien sont cachés ? Les élèves répondent avec les doigts, puis on soulève. Un élève prépare la cachette suivante.`],
    [19, `Le goûter des ours : dessinez trois assiettes et prenez six jetons. « Chaque ours en veut autant que les autres. » Un élève distribue, un par un, la classe vérifie. Que se passe-t-il si un septième jeton arrive ?`],
    [21, `La danse des gestes : frappez des mains, touchez les genoux, frappez, touchez… La classe entre dans la suite dès qu'elle l'a comprise. Qu'est-ce qui vient après ? Un élève invente une nouvelle suite de deux ou trois gestes.`],
    [22, `Le nombre qui manque : dites la suite en oubliant un nombre, « sept, huit, dix ». La classe lève la main quand elle entend le trou et dit le nombre perdu. Jouez ensuite à rebours, comme une fusée : dix, neuf, sept…`],
    [24, `La file numérotée : dix élèves reçoivent chacun une carte de 1 à 10, écrite au feutre, et se rangent. La classe ferme les yeux, deux cartes changent de place. Lesquelles ? Terminez par des questions : « Qui est juste avant le huit ? »`],
    [26, `Je monte, je descends : dites un nombre de 1 à 9. Main levée, la classe dit le suivant ; main baissée, le précédent. Accélérez un peu. Ceux qui hésitent regardent la bande numérique de la classe, elle est là pour cela.`],
    [29, `Nos chaussures : appelez trois volontaires dont les pointures sont bien différentes et comparez leurs chaussures, talons contre un même mur. Laquelle est la plus longue, la plus courte ? Où placer celle d'un quatrième ? Personne n'a gagné : les pieds poussent quand ils veulent.`],
    [31, `Le tri secret : appelez des élèves dans deux coins sans dire votre règle : manches longues, manches courtes. La classe observe et propose. Quand la règle est trouvée, on compte les deux groupes et l'on dit lequel en a le plus.`],
    [32, `Roule ou ne roule pas : rassemblez une balle, une boîte, un tube de colle fermé, un gros feutre. Avant chaque essai sur le sol, la classe vote. Ensuite, un élève décrit un objet sans le nommer : « Il est plat dessus, plat dessous, et il roule. »`],
    [35, `Lourd ou léger : un volontaire tend les bras comme une balance. Posez un livre dans une main, une plume ou une feuille dans l'autre : il penche du côté lourd. La classe annonce d'avance pour d'autres paires : une gourde et une gomme, un cartable et une écharpe.`],
  ],
  closing: [
    [1, `« Un éléphant qui se balançait » : un doigt se balance, puis deux, puis trois, au rythme de la comptine, jusqu'à cinq éléphants. À la fin, la toile casse : toutes les mains tombent doucement sur les genoux. On écoute le silence.`],
    [1, `L'album des nombres : prenez un livre à compter de la classe, ou n'importe quel album aux images riches. À chaque page, les élèves comptent une seule chose avec les yeux, sans parler, puis montrent leurs doigts. On finit l'histoire pour le plaisir.`],
    [1, `Dix respirations : la main ouverte devant soi, on suit le contour de ses doigts avec l'index de l'autre main. On inspire en montant, on souffle en descendant. Cinq doigts, puis l'autre main. La dernière fois, les yeux fermés ou baissés.`],
    [4, `Le compte à rebours du silence : dites « cinq » à voix normale, « quatre » plus bas, « trois » encore plus bas, « deux » du bout des lèvres, et « un » sans aucun bruit. Restez ainsi quelques secondes. Un élève mène le deuxième compte.`],
    [8, `Dessine dans le dos : par deux, l'un trace du bout du doigt une forme simple dans le dos de l'autre, un rond, un carré, un triangle. L'autre la dessine en l'air. On échange. Un enfant qui n'aime pas être touché joue sur sa propre main.`],
    [12, `« Dans mon panier » : chacun ferme les yeux et imagine un panier avec quatre pommes. On en ajoute une, dites-le lentement. Combien maintenant ? On répond avec les doigts, sans parler. Encore deux petites histoires, puis on ouvre les yeux.`],
    [16, `Le miroir lent : levez les bras très doucement, penchez-vous, ouvrez une main, puis l'autre. Les élèves sont votre reflet. Un volontaire prend votre place. Terminez assis, les deux mains à plat, sans un bruit.`],
    [22, `« Un, deux, trois, nous irons au bois » : dites-la une fois debout, une fois assis, une fois tout bas, en levant un doigt à chaque nombre. Puis demandez à trois enfants ce qu'ils ont compté aujourd'hui. Notez-le pour l'enseignant de la classe.`],
    [28, `La question pour finir : « Où as-tu vu un nombre depuis ce matin ? » Sur la porte, sur un vêtement, dans un livre… Cinq réponses, sans commentaire. On respire deux fois lentement, et la séance est finie.`],
  ],
};
const CP = {
  morning: [
    [1, `Le furet : la classe compte de 1 en 1, un nombre chacun. Montrez un élève, puis un autre, dans le désordre ; il faut suivre. Arrêtez-vous à 20 et recommencez à partir de 3, puis de 6. Celui qui hésite peut demander l'aide de son voisin.`],
    [1, `Montre avec tes doigts : dites « sept ». Chacun lève sept doigts. Certains font cinq et deux, d'autres quatre et trois : comparez au tableau, tout est juste. Continuez avec six, huit et neuf.`],
    [3, `L'ardoise éclair : dessinez au tableau cinq points et deux points, cachez-les au bout de trois secondes. Combien ? Les élèves écrivent, puis racontent ce qu'ils ont vu. Refaites avec d'autres groupes, jamais plus de dix points en tout.`],
    [4, `Fais dix : dites « six », la classe répond « quatre ». Lancez tous les nombres de 0 à 10, d'abord lentement, puis au hasard. Écrivez au tableau ceux qui résistent et reprenez-les à la fin.`],
    [6, `Jacques a dit des positions : « Jacques a dit : la main gauche sur la table. Jacques a dit : le crayon entre deux livres. Le pied droit devant ! » Personne n'est éliminé, on se corrige en regardant son voisin.`],
    [9, `Portrait d'un nombre : écrivez 14 au tableau. Que sait-on de lui ? Une dizaine et quatre unités, juste après 13, plus petit que 20, 10 + 4… Notez dix idées de la classe. Demain, un élève pourra choisir un autre nombre.`],
    [11, `Le nombre caché : pensez à un nombre entre 0 et 20 et écrivez-le derrière le tableau ou dans votre main. La classe propose, vous répondez « plus grand » ou « plus petit ». Barrez à chaque fois ce qui n'est plus possible.`],
    [13, `Les doubles en écho : vous frappez trois fois dans vos mains, la classe frappe trois fois à son tour et annonce « six ». Continuez jusqu'à cinq et cinq. Ensuite, dites le double, « huit », et demandez la moitié.`],
    [14, `La marchande de dizaines : dessinez au tableau des barres et des points, quatre barres et six points. Les élèves écrivent 46. À l'inverse, dites « soixante-deux », ils dessinent. Gardez pour la fin 17 et 71, que l'on confond parfois.`],
    [18, `Le petit pas : dites « 9 + 5 ». La classe passe par dix : 9 et 1, 10, et encore 4, 14. Un élève raconte son chemin au tableau. Continuez sur l'ardoise avec 8 + 4, 9 + 7 et 8 + 6.`],
    [19, `De dix en dix : comptez en chœur de 10 en 10, de 0 à 100, puis à rebours. Partez ensuite de 4 : 14, 24, 34… Qu'est-ce qui change, qu'est-ce qui ne change pas ? Un élève l'explique avec ses mots.`],
    [20, `La famille de trois : écrivez 8, 5 et 13. Avec ces trois nombres seulement, quels calculs peut-on écrire ? Deux additions, deux soustractions. La classe les cherche sur l'ardoise. Recommencez avec 7, 4 et 11.`],
    [21, `Problème à l'oral : « Il y avait 15 enfants dans le car. À l'arrêt, 6 descendent. » Ne posez pas la question : la classe la trouve, puis calcule. Racontez ensuite une histoire où l'on ajoute, et laissez un élève inventer la troisième.`],
    [24, `La caisse enregistreuse : annoncez des achats en euros entiers, « un livre à 12 €, un stylo à 3 € ». La classe écrit le total. Demandez ensuite avec quels billets et quelles pièces payer. Plusieurs réponses conviennent, on les compare.`],
    [26, `Compte est bon : écrivez 20, 5, 3 et 2 au tableau. Comment faire 25 ? 23 ? 30, avec les quatre nombres ? On a le droit d'additionner. Un élève écrit sa solution, la classe la vérifie.`],
    [27, `Plus dix, plus neuf : dites 35, la classe ajoute dix, 45, puis fait un petit pas en arrière : 44. C'est 35 + 9. Essayez avec 52 et 67. Les élèves notent seulement le résultat, puis un volontaire dit son chemin.`],
    [33, `Des solides plein la classe : dites « boule », puis « pavé », « cube » et « cylindre ». À chaque nom, les élèves montrent du doigt un objet de la salle qui lui ressemble. On vérifie ensemble : a-t-il des faces planes ? roule-t-il ?`],
    [35, `Midi ou minuit ? Dites « huit heures » et demandez ce que chacun fait à huit heures du matin, puis à huit heures du soir. Dessinez une horloge, placez les aiguilles pour trois heures, puis pour sept heures. Un élève en choisit une autre.`],
  ],
  closing: [
    [1, `Lecture offerte : choisissez un album de la classe et lisez-le jusqu'au bout, sans poser de question. Quelques minutes suffisent. Avant de refermer le livre, chacun regarde la dernière image en silence. Notez le titre pour l'enseignant de la classe.`],
    [1, `Compter les bruits : pendant une minute, les yeux fermés, chacun compte sur ses doigts les bruits différents qu'il entend. On compare ensuite les nombres et l'on nomme trois bruits. Personne n'a tort, chacun a ses oreilles.`],
    [2, `Le compte qui s'endort : comptez ensemble de 1 à 10 à voix normale, puis de 10 à 0 de plus en plus bas. Au zéro, plus un son. Laissez durer quelques secondes, puis faites signe au premier rang de ranger ses crayons.`],
    [5, `Le dessin dicté : sur le dos de la feuille, « dessine un carré au milieu ; un petit rond dans le carré ; un triangle au-dessus ». Dites chaque phrase une seule fois, lentement. Les voisins comparent leurs dessins sans rien corriger.`],
    [9, `La respiration carrée : on trace un carré du doigt sur la table. Un côté, on inspire ; un côté, on attend ; un côté, on souffle ; un côté, on attend. Quatre carrés, sans se presser. Les épaules descendent.`],
    [14, `Une chose que je sais faire : chacun chuchote à son voisin un calcul qu'il trouvait difficile et qu'il sait faire maintenant. Quatre volontaires le disent à la classe. Écrivez-les au tableau pour l'enseignant de la classe.`],
    [20, `La ligne du silence : cinq élèves reçoivent un nombre écrit sur une feuille et se rangent du plus petit au plus grand sans un mot, par gestes. La classe vérifie, le pouce levé ou baissé. Refaites avec cinq autres.`],
    [31, `L'objet mystère : pensez à un objet de la classe et donnez trois indices avec des nombres : « Il a quatre pieds. Il y en a plus de dix. Il est moins haut que moi. » La classe chuchote sa réponse au signal. Un élève propose le suivant.`],
    [35, `Quelle heure sera-t-il ? Regardez l'horloge ensemble et dites l'heure. Que fera-t-on quand la grande aiguille aura fait un tour complet ? Deux ou trois réponses, puis on range les ardoises, on pose les mains, on écoute la suite.`],
  ],
};
const CE1 = {
  morning: [
    [1, `Le tennis des additions : la moitié gauche de la classe dit un nombre de 1 à 9, la moitié droite un autre, tout le monde écrit la somme sur l'ardoise. Après dix échanges, on garde au tableau les trois sommes les plus lentes à venir.`],
    [1, `Vrai ou faux : écrivez « 8 + 7 = 16 ». Les élèves lèvent le pouce ou le baissent, puis corrigent si besoin. Continuez avec 9 + 6 = 15, 7 + 6 = 14 et 8 + 5 = 13. Pour chaque erreur, un élève montre comment il l'a repérée.`],
    [3, `L'arbre à calculs : écrivez 12 au centre du tableau. La classe cherche des calculs qui donnent 12 : 7 + 5, 20 − 8, 6 + 6, 4 + 4 + 4… Notez-les tout autour. Lequel est le plus surprenant ?`],
    [6, `Le nombre du jour : prenez 243. Combien de centaines, de dizaines, d'unités ? Quel nombre vient juste avant ? Et avec une dizaine de plus ? Chacun répond sur l'ardoise. Recommencez avec un nombre choisi par un élève.`],
    [8, `Les chiffres en désordre : donnez 5, 0 et 7. Quel est le plus grand nombre de trois chiffres que l'on peut écrire ? Et le plus petit ? Attention, 057 n'est pas un nombre de trois chiffres. On vérifie, puis on change un chiffre.`],
    [8, `L'horloge humaine : un volontaire se place devant le tableau, un bras est la petite aiguille, l'autre bras la grande. Dites « trois heures », « six heures et demie », « neuf heures ». La classe l'aide. Quelles heures sont presque impossibles à faire ?`],
    [9, `Le saut de puce : tracez une droite sans graduation, posez 47 au départ. On ajoute 25 : un saut de 20, un de 3, un de 2. Où arrive-t-on ? Les élèves dessinent leurs propres sauts sur l'ardoise pour 38 + 26 et les comparent.`],
    [10, `Compter autrement : en chœur, de 100 en 100 jusqu'à 1 000, puis de 50 en 50 jusqu'à 500. Ensuite, un élève donne un nombre de départ, 120, et la classe avance de 10 en 10. Arrêtez-vous juste après avoir passé 200.`],
    [10, `Presque vingt : dites 45, on ajoute 19. Vingt de plus, 65, et l'on rend 1, 64. Lancez trois nombres, la classe note seulement l'arrivée. Pour finir, enlevez 9 : dix de moins, puis un de plus. Pourquoi un de plus ?`],
    [14, `Pair ou impair : dites un nombre. Pair, les élèves se tournent vers leur voisin et font deux ; impair, ils lèvent un doigt. Commencez petit, 6, 9, 14, puis lancez 37, 80 et 125. Quel chiffre faut-il écouter ?`],
    [16, `Des groupes debout : appelez douze élèves. Qu'ils se mettent par deux, puis par trois, puis par quatre. À chaque fois, la classe dit la multiplication : 6 × 2, 4 × 3, 3 × 4. Peut-on faire des groupes de cinq ?`],
    [19, `La question oubliée : racontez « Samia a 32 perles rouges et 18 perles bleues » et arrêtez-vous. Quelles questions peut-on poser ? Combien en tout, combien de rouges de plus… Notez-en trois ; chaque rangée répond à l'une d'elles.`],
    [20, `Partager une feuille : pliez une feuille en deux parts égales, puis encore en deux. Combien de parts ? Comment s'appelle une part ? Coloriez trois quarts devant la classe et demandez combien il reste. Peut-on plier autrement et garder des quarts ?`],
    [22, `Le bruit des tables : comptez ensemble de 1 à 30 en claquant des doigts sur les multiples de 5, puis en vous levant sur ceux de 3. Que se passe-t-il à 15 et à 30 ? Un élève choisit la table suivante, 2 ou 4.`],
    [23, `Rendre la monnaie : vous êtes le marchand, un élève achète un objet à 14 € avec un billet de 20 €. La classe compte tout haut en avançant : 15, 16, 17, 18, 19, 20. Combien rend-on ? Changez le prix et le billet.`],
    [24, `Les tables à l'envers : dites « 20 ». Chaque élève écrit une multiplication qui donne 20 : 4 × 5, 5 × 4, 2 × 10. Écrivez toutes celles qui sont justes. Continuez avec 12, puis avec 24. Quel nombre a le plus d'écritures ?`],
    [26, `Polygone ou pas ? Dessinez au tableau un carré, un disque, un triangle et une ligne brisée ouverte. Les élèves se lèvent si la figure est un polygone. Celui qui n'est pas d'accord explique, avec les mots « côtés » et « fermée ».`],
    [31, `À vue d'œil : montrez un objet, la gomme, la porte, le tableau. Chacun écrit une longueur avec son unité. Un élève mesure ensuite avec la règle ou le mètre de la classe. On n'attend pas le nombre juste, seulement une idée raisonnable.`],
  ],
  closing: [
    [1, `Lecture offerte : prenez l'album ou le roman en cours et lisez cinq minutes à voix haute. Les élèves posent la tête sur les bras s'ils en ont envie. On s'arrête à un bon moment, sans question. Glissez un marque-page à l'endroit exact.`],
    [1, `Le calcul préféré : chacun choisit dans sa tête un calcul qu'il aime bien, l'écrit en tout petit au coin de l'ardoise et le montre à un seul camarade. Trois volontaires disent pourquoi c'est leur préféré. On efface et on range.`],
    [3, `La figure racontée : décrivez lentement un dessin de trois formes, « un grand rectangle couché ; un triangle posé dessus ; un petit cercle à droite ». Chacun dessine au brouillon. Montrez ensuite le vôtre. Les différences font parler.`],
    [7, `Une minute pile : au signal, les élèves ferment les yeux et lèvent la main quand ils pensent qu'une minute est passée. Vous suivez l'horloge et ne dites rien. À la fin seulement, on apprend quand elle s'est terminée. On refait une fois.`],
    [11, `Trois mots sur l'ardoise : aujourd'hui, j'ai revu…, j'ai aimé…, je veux encore m'entraîner à… Un mot ou deux suffisent. Lisez-en quelques-uns avec l'accord de leur auteur et laissez une note à l'enseignant de la classe.`],
    [15, `Les vagues : la main posée sur la table monte quand on inspire, descend quand on souffle. Comptez quatre temps à l'aller, quatre temps au retour, d'une voix de plus en plus basse. Six vagues, puis plus un bruit.`],
    [20, `Qui suis-je ? « J'ai deux chiffres. Mon chiffre des dizaines est 4. Je suis plus grand que 47 et je ne suis pas 49. » La classe écrit 48 sans le dire. Un élève prépare la devinette suivante, chuchotée d'abord à votre oreille.`],
    [27, `Le message de la classe : ensemble, dictez en deux phrases ce que vous avez fait pendant cette séance. Écrivez-les au tableau pour l'enseignant de la classe. Quelqu'un ajoute un nombre à la fin, celui des présents, par exemple.`],
    [31, `Le silence qui dessine : au dos de la fiche, on trace sans parler une frise de trois formes qui se répètent, jusqu'au bord de la feuille. Aucune gomme. Au bout de quatre minutes, chacun signe son dessin et range ses crayons.`],
  ],
};
const CE2 = {
  morning: [
    [1, `Le nombre cible : écrivez 100 au tableau. Chacun cherche sur l'ardoise un calcul qui donne 100, avec deux nombres, puis avec trois. Affichez les plus originaux. Y a-t-il une soustraction dans la liste ?`],
    [1, `Une addition en route : dites 25, puis « plus 10, plus 5, moins 20, plus 40 ». Les élèves suivent de tête et n'écrivent que le dernier nombre, 60. Refaites une route plus longue, puis laissez un élève en préparer une.`],
    [2, `Le grand nombre en morceaux : dites « trois-mille-quarante-deux ». La classe l'écrit en chiffres, un élève à voix haute dit ce que vaut chaque chiffre. Glissez des zéros : 5 006, 2 300. Où est-ce que l'on se trompe le plus ?`],
    [5, `Plus près de quoi ? Dites 2 870. Est-ce plus près de 2 000 ou de 3 000 ? Main gauche levée pour 2 000, main droite pour 3 000. Continuez avec 4 120 et 6 600. Le désaccord est bienvenu : on dessine alors une droite.`],
    [8, `Avancer, reculer : comptez en chœur de 50 en 50 à partir de 800, puis passez 1 000 sans vous arrêter. À votre signal, on repart en arrière. Le changement de sens réveille tout le monde. Essayez ensuite de 25 en 25.`],
    [10, `L'opération à trous : écrivez au tableau une addition posée, 356 + 478 = 834, et cachez deux chiffres avec votre main ou une croix. La classe les retrouve et explique où est passée la retenue. Un élève en fabrique une autre.`],
    [14, `Bataille de tables : deux élèves viennent, chacun montre de 1 à 10 doigts. La classe multiplie. Après chaque manche, un troisième dit un produit voisin qui aide, 6 × 7 quand on connaît 6 × 6. Changez les joueurs souvent.`],
    [15, `Gramme, kilogramme ou tonne ? Nommez un trombone, un dictionnaire, un camion, un œuf, un éléphant. Pour chacun, la classe écrit g, kg ou t. Demandez ensuite un objet qui pèse à peu près un kilogramme, puis un autre qui pèse à peu près un gramme.`],
    [16, `Le produit d'où ? Dites 24. Quelles multiplications donnent 24 ? 3 × 8, 4 × 6, 2 × 12, et dans l'autre ordre. Continuez avec 36, puis avec 23. Pourquoi 23 n'est-il dans aucune table ? Laissez la classe essayer.`],
    [17, `Le grand partage : appelez quatorze élèves et demandez des équipes de quatre. Combien d'équipes, combien d'élèves restent ? Recommencez avec des équipes de trois, puis de sept. Écrivez à chaque fois l'égalité : 14 = 4 × 3 + 2.`],
    [19, `Fois plus ou de plus : dites « Tom a 5 billes. Lila en a 4 de plus. » La classe écrit 9. « Karim en a 4 fois plus que Tom. » Elle écrit 20. Alternez sans prévenir. Un élève dessine les barres quand la réponse se discute.`],
    [22, `La moitié du tableau : tracez un long rectangle, partagez-le en quatre parts égales et coloriez-en une. Quelle fraction ? Et si l'on en coloriait encore une ? Un quart et un quart, deux quarts, c'est aussi la moitié. Refaites avec huit parts.`],
    [24, `Fois dix, fois cent : dites 47, « fois dix ». Les élèves écrivent 470. « Fois cent » : 4 700. Puis 6 × 30 : six fois trois dizaines, dix-huit dizaines, 180. Un élève explique ce que deviennent les unités, sans parler de zéro que l'on ajoute.`],
    [25, `Des lettres et des miroirs : écrivez A, F, M, H, P et O en grandes capitales. Lesquelles peut-on plier en deux moitiés pareilles ? Un élève vient tracer l'axe. Certaines en ont deux, cherchez-les.`],
    [29, `Trois données de trop : racontez « Dans une salle de 9 mètres de long, il y a 12 tables de 4 places et 3 fenêtres. » Quelle question utilise 12 et 4 ? À quoi servent les autres nombres ? Un élève invente un énoncé avec un piège semblable.`],
    [30, `Le tour de la classe : la longueur du tableau, celle d'une table, la hauteur de la porte. Chacun estime en centimètres ou en mètres, puis deux élèves mesurent un seul de ces objets. Comment ferait-on pour tout le tour du tableau ?`],
    [32, `Combien de minutes ? « La récréation commence à 10 h 15 et dure un quart d'heure. » Quand finit-elle ? Inventez trois situations de la journée. La classe répond sur l'ardoise et l'un des élèves dessine l'horloge de l'arrivée.`],
    [34, `Quart de tour : debout, on tourne d'un angle droit vers la droite, puis encore. Combien de fois pour revenir devant le tableau ? Cherchez ensuite des yeux trois angles droits dans la salle et un angle qui n'est pas droit. Un coin de feuille plié sert d'équerre.`],
  ],
  closing: [
    [1, `Lecture offerte : ouvrez le roman ou l'album en cours et lisez cinq minutes sans vous interrompre. On écoute, rien d'autre. Demandez seulement, à la fin, ce que chacun imagine pour la suite. Laissez un marque-page pour l'enseignant de la classe.`],
    [1, `La question qui reste : chacun écrit une question de maths qu'il se pose encore, même drôle. « Quel est le plus grand nombre ? » Lisez-en quatre à voix haute, sans y répondre. Elles attendent l'enseignant de la classe sur son bureau.`],
    [3, `La minute invisible : les yeux fermés, on lève la main quand on pense que soixante secondes sont passées. Vous regardez l'horloge. Personne ne commente. On recommence en comptant lentement dans sa tête : est-ce que l'on tombe plus juste ?`],
    [9, `Le dessin sans modèle : décrivez une figure en trois phrases, « un rectangle ; ses deux diagonales ; un cercle au point où elles se croisent ». Les élèves la tracent à main levée. Montrez la vôtre et laissez-les comparer en chuchotant.`],
    [13, `Pierre après pierre : assis bien droit, on inspire pendant quatre temps et l'on souffle pendant six. À chaque souffle, on pose une pierre imaginaire sur un petit tas. Huit pierres. Puis chacun range sa table, sans se presser.`],
    [17, `Le mot du jour : reste, produit, somme, terme, retenue… Chaque élève choisit un mot de maths et l'explique à son voisin en une phrase, sans l'écrire. Deux explications sont redites tout haut. La classe garde la plus claire.`],
    [22, `Devine mon nombre : écrivez-en un de quatre chiffres sur un papier plié. La classe pose des questions auxquelles on répond par oui ou par non : est-il plus grand que 5 000 ? son chiffre des unités est-il pair ? Dix questions au plus.`],
    [28, `Un schéma pour l'absent : en trois minutes, chacun dessine, sans phrases, ce qu'il expliquerait à un camarade absent aujourd'hui. Affichez-en trois au tableau. Comprend-on tout de suite ? Les dessins restent pour l'enseignant de la classe.`],
    [32, `La chaîne tranquille : le premier élève dit un nombre, le suivant l'augmente de 5, et ainsi de suite, à voix basse, jusqu'au dernier rang. On ne corrige pas en route. À la fin, on regarde ensemble si le compte tombe juste.`],
  ],
};
// The grande section: a main workshop played with things of the classroom, no sheet (native review of 2026-12-22: in these weeks the sheet
// of the point is the one the lesson itself hands out). `spare`: the sheet kept for the afternoon, the first of the list that still has a page.
const WORKSHOPS = {
  1: { title: 'La commande', spare: ['K:one-to-one K-012', 'P:how-many-are-we K-157', 'K:shadow-closure K-057'],
    kit: `Des assiettes ou des feuilles, et de gros objets de la classe : cubes, feutres, voitures.`,
    say: `« Je suis le client. Je montre mes doigts : trois. Apportez juste ce qu'il faut, en un seul voyage. »`,
    first: `Jouez une commande de 2 devant la classe et vérifiez avec elle en montrant un doigt et un objet à la fois. Ensuite, un enfant est le client et commande de 1 à 5 objets, les autres vont les chercher.`,
    stuck: `L'enfant garde ses propres doigts levés pendant le voyage, puis pose un objet sur chaque doigt.` },
  2: { title: 'Les cerceaux', spare: ['K:subitize K-018', 'K:subitize K-017', 'P:harvest-table-count K-984'],
    kit: `Quatre cerceaux, ou quatre ronds tracés à la craie. Cet atelier se fait debout.`,
    say: `« Je lève des doigts. Dans chaque rond, il faut juste ce nombre d'enfants. »`,
    first: `Commencez avec 2 : deux enfants entrent dans un rond et la classe dit « juste assez ». Continuez avec 3, 4 et 5. À chaque tour : « Trop ? Pas assez ? Que faut-il faire ? » Ceux qui n'ont pas de place comptent et vérifient, puis on échange.`,
    stuck: `On s'assied par terre et l'on compte en touchant l'épaule de la poupée ou du doudou de chacun.` },
  4: { title: 'Dix places', spare: ['K:shape-naming K-265', 'P:how-many-are-we K-157', 'K:shape-naming K-368'],
    kit: `Pour deux enfants : une feuille avec deux lignes de cinq cases, tracées ou pliées, et dix gros objets, des cubes ou des bouchons larges.`,
    say: `« Un objet par case, on remplit d'abord la ligne du haut. Posez-en six. »`,
    first: `Remplissez la première ligne ensemble : « cinq, et encore un, six ». Puis 7, 8 et 9 : « Combien de cases sont vides ? » L'un annonce, l'autre pose, puis on échange.`,
    stuck: `Restez entre 1 et 5, sur la première ligne seulement.` },
  10: { title: 'Un de plus, un de moins, autant', spare: ['K:one-more-one-less K-443', 'K:count-sides K-076', 'K:shape-naming K-368', 'K:same-different-visual K-062'],
    kit: `Pour deux enfants : une dizaine de cubes ou de bouchons larges et une feuille pliée en deux, une moitié pour chacun.`,
    say: `« Je pose une rangée de cubes. Pose la tienne juste en face, avec autant de cubes que moi. »`,
    first: `Faites-le devant la classe avec quatre cubes, mais écartez les vôtres : « Ta rangée est plus courte. Y a-t-il quand même autant de cubes ? » On les met face à face pour le savoir. Continuez avec « un de plus », puis « un de moins ». Ensuite, par deux, l'un pose et choisit le mot, l'autre construit.`,
    stuck: `L'enfant reste avec « autant » et de petites rangées de deux ou trois cubes. Il relie chaque paire avec le doigt.` },
};
const BANKS = { K, 1: CP, 2: CE1, 3: CE2 }, AT = { early: 5, middle: 18, late: 34 };
/** the game of a week: among those the units have reached, the one used least, and of these the newest */
const plan = (list) => {
  const uses = list.map(() => 0), at = {};
  const take = (w, not) => { let best = -1; list.forEach(([from], i) => { if (from <= w && i !== not && (best < 0 || uses[i] < uses[best] || (uses[i] === uses[best] && from > list[best][0]))) best = i; }); return best; };
  let last = -1;
  for (let w = 1; w <= 36; w++) { last = take(w, last); uses[last]++; at[w] = list[last][1]; }
  for (const [p, w] of Object.entries(AT)) { const i = take(w, -1); uses[i]++; at[p] = list[i][1]; }
  return at;
};
const PLAN = Object.fromEntries(Object.entries(BANKS).map(([g, b]) => [g, { morning: plan(b.morning), closing: plan(b.closing) }]));
module.exports = (grade, subject, at, key) => (subject === 'math' && PLAN[grade] && PLAN[grade][key] ? PLAN[grade][key][at] || null : null);
module.exports.BANKS = BANKS;
/** (grade, subject, week, key) → the workshop without a sheet, or null */
module.exports.workshop = (grade, subject, at, key) => (grade === 'K' && subject === 'math' && key === 'math' && WORKSHOPS[at]) || null;

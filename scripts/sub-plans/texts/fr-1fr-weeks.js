'use strict';
/**
 * Séances de remplacement en français, CP (leçons des semaines et des trois moments de l’année ; lot fr-units-1, 2026-12-22).
 * Chaque texte est vrai pour TOUTES les pages de son type : aucune réponse, aucune image d’une page. Vouvoiement pour le
 * remplaçant, « … » pour ce qui est dit à la classe. Les textes sont donnés par type (byType) : un autre fichier de textes
 * donne d’autres types des mêmes points par byType, sans redonner le texte du point. Repris dans scripts/fr.json par apply-texts.js.
 */
const T = (say, first, stuck) => ({ say, first, stuck });
const byType = {
  'K:count-syllables': {
    'K-233': T('« Dites le mot de chaque image tout bas en frappant dans vos mains. Combien de fois avez-vous frappé ? Écrivez ce nombre dans la case. »',
      'Frappez ensemble deux prénoms de la classe, un court et un long, et comptez sur les doigts. Dites les mots de la première ligne d’images, puis faites la première case avec la classe.',
      'L’élève pose la main sous son menton : elle descend à chaque syllabe. S’il ne sait pas le nom d’une image, dites-le-lui ; l’exercice porte sur les syllabes, pas sur le vocabulaire.'),
  },
  'K:beginning-sounds': {
    'K-535': T('« Dites les deux mots et écoutez le tout début. Si c’est le même son, entourez la coche. Si ce n’est pas le même, entourez la croix. »',
      'Dites « farine, fumée » en faisant durer le début : fff. Demandez : « Est-ce que ma bouche fait la même chose ? » Puis « farine, lune ». Faites la première case ensemble.',
      'Dites vous-même les deux mots à l’élève en allongeant le premier son. Il regarde votre bouche avant de répondre.'),
  },
  'K:story-sequencing': {
    'K-379': T('« Les images d’une histoire sont mélangées. Regardez ce qui change de l’une à l’autre. Écrivez 1 sous la première, puis 2, puis 3… jusqu’à la fin. »',
      'Faites raconter la première histoire à voix haute : « Qu’est-ce qui se passe d’abord ? Et ensuite ? » On n’écrit les numéros qu’une fois l’histoire racontée.',
      'L’élève cherche d’abord le tout début et la toute fin. Il place ensuite ce qui se passe entre les deux.'),
  },
  'K:pre-writing-strokes': {
    'K-247': T('« Partez du point orange et suivez la flèche. Repassez chaque motif doucement, l’un après l’autre, jusqu’au bout de la ligne. »',
      'Tracez le premier motif en grand au tableau, en partant de la gauche. La classe le trace en l’air avec le doigt avant de prendre le crayon.',
      'L’élève suit d’abord la ligne avec le doigt. Rappelez-lui de tourner un peu sa feuille et de laisser le bras avancer avec la main.'),
    'G1-433': T('« Des animaux se cachent dans ce dessin. Cherchez-les avec les yeux, puis repassez sur leurs pointillés. Quand tout est trouvé, vous pouvez colorier. »',
      'Lisez la consigne : elle dit combien d’animaux sont cachés. Laissez une minute pour chercher sans crayon. Un élève montre où est le premier, sans dire les autres.',
      'Couvrez la moitié de la page avec une feuille : l’élève cherche dans une moitié, puis dans l’autre.'),
    'G1-429': T('« C’est un dessin en pointillés. Repassez chaque trait avec soin, même les plus petits. Prenez un crayon bien taillé, puis coloriez si vous avez le temps. »',
      'Demandez ce que l’on voit dans le dessin. Montrez au tableau comment repasser sans se presser : on va d’un point au suivant.',
      'L’élève commence par une grande forme simple et garde les petits détails pour la fin.'),
    'G1-431': T('« Repassez d’abord tout le dessin en pointillés. Lisez ensuite la consigne : il reste quelque chose à dessiner vous-mêmes. »',
      'Lisez la consigne deux fois. Faites dire à deux ou trois élèves ce qu’ils ont envie de dessiner ; toutes les idées sont bonnes si elles suivent la consigne.',
      'Si l’élève n’a pas d’idée, posez-lui une question sur l’image : « Qu’est-ce qui pourrait se trouver là ? »'),
  },
  'K:letter-case': {
    'K-222': T('« À gauche, il y a les lettres majuscules. À droite, les mêmes lettres en minuscules, mais dans le désordre. Reliez chaque majuscule à sa minuscule. »',
      'Écrivez au tableau trois majuscules et leurs minuscules mélangées. Un élève vient les relier en disant le nom de la lettre. Faites ensuite la première ensemble.',
      'L’élève relie d’abord les lettres qui se ressemblent dans les deux écritures. Il cherche les autres sur l’alphabet de la classe.'),
  },
  '1:silent-final-letters': {
    'G1-058': T('« À la fin de certains mots, il y a une lettre que l’on n’entend pas. Un mot de la même famille nous aide à la trouver. Lisez, écoutez, puis écrivez la lettre. »',
      'Écrivez « petit » au tableau et barrez légèrement le t. Dites : « On n’entend pas le t, mais il s’entend dans petite. » Lisez les consignes une par une et faites la première ligne.',
      'L’élève dit le mot au féminin ou cherche un mot plus long de la famille : on entend alors la lettre muette.'),
  },
  'K:spaces-between-words': {
    'G1-730': T('« Quelqu’un a oublié les espaces entre les mots. Lisez avec le doigt et faites un trait entre deux mots. À la fin, comptez les mots. »',
      'Écrivez au tableau « Papalitunlivre. » La classe lit à voix haute ; un élève met un trait après chaque mot. Comptez : quatre mots. Puis lisez la consigne de chaque exercice au moment de le faire.',
      'L’élève dit la phrase lentement et lève un doigt par mot. Il sait alors combien de mots il doit trouver.'),
  },
  'K:alphabet-order': {
    'K-309': T('« Suivez les lettres dans l’ordre de l’alphabet. Tracez un trait d’un point au suivant et regardez le dessin apparaître. »',
      'Récitez l’alphabet ensemble en montrant l’affiche de la classe. Cherchez tous le a sur la feuille, puis tracez le trait jusqu’au b.',
      'L’élève récite l’alphabet depuis a tout bas et s’arrête à la lettre qu’il cherche. L’alphabet peut rester sous ses yeux.'),
    'K-223': T('« Il manque des lettres dans l’alphabet. Récitez-le tout bas en suivant du doigt, et écrivez les lettres qui manquent. »',
      'Récitez l’alphabet ensemble. Écrivez au tableau a, b, une case vide, d. « Quelle lettre manque ? » Faites ensuite la première case de la feuille.',
      'L’élève repart de la lettre a, ou d’un endroit qu’il connaît bien, et récite jusqu’à la case vide.'),
  },
  'K:word-picture-match': {
    'K-225': T('« Lisez chaque mot. Cherchez l’image qui va avec et tracez un trait du mot à l’image. »',
      'Lisez ensemble le premier mot, syllabe par syllabe. Un élève dit quelle image va avec ; tout le monde trace le trait.',
      'L’élève cache le mot avec un doigt et découvre une syllabe à la fois. S’il hésite entre deux images, il relit jusqu’à la dernière lettre.'),
  },
  '1:cloze': {
    'G1-368': T('« Il manque un mot dans chaque phrase. Lisez la phrase jusqu’au bout et demandez-vous : de qui parle-t-on ? Reliez la phrase à cette image. »',
      'Lisez la première phrase à voix haute en disant « hum » à la place du mot qui manque. La classe cherche l’image qui convient et dit ce qui l’a aidée.',
      'Soulignez avec l’élève deux mots importants de la phrase. Il regarde ensuite toutes les images avant de choisir.'),
  },
  '1:spell-picture-words': {
    'G1-303': T('« Dites le nom de l’image. La première lettre est écrite. Il y a une petite case par lettre : écrivez une lettre dans chaque case, puis relisez le mot. »',
      'Dites les noms des images avec la classe. Faites le premier mot ensemble : dites-le lentement, écrivez-le au tableau et comptez les lettres avec les cases.',
      'S’il reste une case vide, demandez : « Est-ce qu’il y a une lettre que l’on n’entend pas ? » L’élève peut chercher le mot sur les affiches de la classe.'),
    'G1-291': T('« Dites le nom de l’image. La première lettre est déjà là. Écrivez la suite du mot sur la ligne. »',
      'Dites les noms des images avec la classe. Faites le premier mot ensemble : on frappe les syllabes, puis on écrit une syllabe après l’autre.',
      'L’élève dit une syllabe, l’écrit, puis dit la suivante. Écrivez-lui les lettres muettes : il ne peut pas les deviner.'),
  },
  '1:read-and-follow': {
    'G1-252': T('« Lisez chaque phrase en entier avant de prendre un crayon. Elle dit quoi colorier, combien, et de quelle couleur. Le reste reste blanc. »',
      'Lisez la première phrase ensemble. Demandez : « Quoi ? Combien ? Quelle couleur ? » Un élève répond, puis chacun colorie.',
      'L’élève souligne le nombre et entoure le nom de la couleur. Il coche la phrase quand il a fini.'),
    'G1-409': T('« Dans chaque case, il y a deux phrases. Lisez la première, coloriez, puis lisez la deuxième. Coloriez seulement ce que les phrases demandent. »',
      'Lisez ensemble les deux phrases de la première case. Demandez après chaque phrase : « Quoi ? Combien ? Quelle couleur ? »',
      'Cachez la deuxième phrase avec une règle : l’élève fait d’abord ce que dit la première.'),
  },
  '1:syllables-split': {
    'G1-305': T('« Dites le nom de l’image et frappez les syllabes. Dessinez ensuite un arc sous chaque syllabe du mot. »',
      'Écrivez un prénom de la classe au tableau. Frappez-le, puis dessinez un arc sous chaque syllabe. Faites la première image ensemble.',
      'L’élève frappe d’abord, compte ses syllabes, puis dessine le même nombre d’arcs. Une seule syllabe, c’est un seul grand arc.'),
    'G1-326': T('« Dites le nom de l’image et frappez les syllabes. Regardez le mot : une syllabe manque. Écrivez-la dans la case. »',
      'Écrivez au tableau le début d’un mot, par exemple « ta… », et dites « tapis ». « Quelle syllabe manque ? » Faites la première case de la feuille ensemble.',
      'L’élève montre du doigt chaque morceau écrit en disant sa syllabe. Le morceau qu’il ne peut pas montrer est celui qui manque.'),
  },
  'K:story-questions': {
    'G1-687': T('« Je vais vous lire une histoire deux fois. La première fois, écoutez seulement. La deuxième fois, prenez votre crayon : nous répondrons ensemble. »',
      'L’histoire est sur la deuxième page, avec le corrigé. Lisez-la lentement, laissez parler les élèves, puis relisez-la. Lisez ensuite chaque phrase de la feuille à voix haute ; ne demandez pas aux élèves de la lire.',
      'Relisez à l’élève le passage de l’histoire qui répond à la question. Il redit ce passage avec ses mots, et répond après.'),
  },
  'K:rhyme': {
    'K-352': T('« Dites les deux mots et écoutez la fin. Si la fin est la même, ils riment : entourez la coche. Sinon, entourez la croix. »',
      'Dites « matin, jardin », puis « matin, cheval ». La classe lève la main quand ça rime. Faites la première case ensemble.',
      'Dites les deux mots à l’élève en appuyant sur la fin. Il répète seulement la fin des deux mots et compare.'),
    'K-232': T('« Dites le nom de chaque image. Reliez les deux images dont les noms finissent pareil : ils riment. »',
      'Nommez toutes les images avec la classe. Prenez la première à gauche et essayez-la avec chaque image de droite, à voix haute, jusqu’à trouver la rime.',
      'L’élève garde le premier mot en tête et le redit devant chaque image de droite. Il relie d’abord les paires dont il est sûr.'),
  },
  '1:sit-and-hold-the-pencil': {
    'G1-964': T('« Pour bien écrire, il faut être bien installé. Regardez chaque image : est-ce que cet enfant peut bien écrire comme cela ? Coloriez le rond oui ou le rond non. »',
      'Tout le monde s’installe : les deux pieds au sol, le dos droit, l’autre main sur la feuille. Regardez la première image et essayez la même position. « Est-ce que l’on peut écrire ainsi ? »',
      'L’élève prend la position de l’image avec son corps et son crayon, puis il répond. Les gauchers penchent leur feuille de l’autre côté : c’est très bien ainsi.'),
  },
  'K:letter-identification': {
    'K-229': T('« Regardez la lettre de la case. Cherchez la même sur chaque ligne et entourez-la chaque fois que vous la voyez. »',
      'Dites le nom de la lettre et tracez-la au tableau. Cherchez ensemble dans la première ligne, en suivant avec le doigt de gauche à droite.',
      'L’élève pose une règle sous la ligne et compare chaque lettre avec le modèle. Il fait une ligne à la fois.'),
    'G1-726': T('« Quatre lettres se ressemblent : b, d, p et q. Regardez la lettre du début de la ligne et entourez les trois lettres pareilles. »',
      'Écrivez b, d, p, q au tableau. Montrez où est la barre et où est le rond. Tracez-les en l’air avec la classe, puis faites la première ligne.',
      'L’élève repasse avec le doigt la lettre du début, puis compare : la barre monte ou descend ? le rond est de quel côté ?'),
  },
  '1:letter-sound-intro': {
    'G1-052': T('« Nous revoyons un son que vous connaissez. Lisez d’abord à voix haute, ligne par ligne, avec le doigt. Je vous dirai quoi faire à chaque exercice. »',
      'Le son est écrit dans le titre. Lisez une ligne à la classe, puis les élèves la relisent ensemble. Les mots à dire et le corrigé sont sur la deuxième page : gardez-la près de vous pour les exercices où les élèves écoutent.',
      'L’élève couvre la fin de la ligne et ne lit qu’une syllabe à la fois. S’il a oublié le son d’une lettre, il le cherche sur les affiches de la classe.'),
  },
  'K:category-odd-one-out': {
    'K-043': T('« Dans chaque rangée, une image n’est pas comme les autres. Trouvez-la, entourez-la et préparez-vous à dire pourquoi. »',
      'Regardez la première rangée ensemble. Demandez : « Qu’est-ce qui est pareil sur les autres ? » L’élève qui répond doit donner sa raison.',
      'L’élève cache la première image avec un doigt et regarde si les autres vont bien ensemble. Il recommence avec l’image suivante.'),
  },
  'K:category-sort': {
    'K-235': T('« Dites le nom de chaque image. À quel groupe appartient-elle ? Tracez un trait de l’image à la boîte de son groupe. »',
      'Lisez les noms des boîtes : les élèves ne peuvent pas encore les lire seuls. Placez la première image ensemble et demandez : « Comment le sais-tu ? »',
      'Relisez les noms des groupes à l’élève. Il cherche d’abord toutes les images d’un même groupe, avec une seule couleur de crayon.'),
  },
  'K:vowels-consonants': {
    'K-230': T('« Dans l’alphabet, il y a des voyelles et des consonnes. Regardez chaque lettre et écrivez-la dans la bonne boîte. »',
      'Écrivez les voyelles au tableau : a, e, i, o, u, y. Dites-les ensemble. Prenez la première lettre de la feuille : « Est-elle au tableau ? » Barrez-la quand elle est rangée.',
      'L’élève compare chaque lettre avec la liste du tableau. Il range d’abord toutes les voyelles ; les lettres qui restent sont des consonnes.'),
  },
  'K:sound-position': {
    'K-226': T('« Dites le nom de l’image. Quelle lettre écrit-on à la fin de ce mot ? Écrivez-la dans la case. »',
      'Dites les noms des images avec la classe. Faites la première ensemble : écrivez le mot au tableau, un élève entoure la dernière lettre.',
      'Dites le mot en faisant durer la fin : « ourssss ». Quelle lettre fait ce bruit ? L’élève la cherche sur l’alphabet de la classe, puis il l’écrit.'),
  },
  'K:same-syllable': {
    'K-111': T('« Dites le mot de la première image. Un autre mot a la même syllabe, au même endroit. Entourez son image. »',
      'Le titre dit s’il faut écouter le début ou la fin des mots : dites-le à la classe. Nommez les images de la première ligne et frappez-les, puis cherchez ensemble.',
      'L’élève dit seulement la syllabe demandée du premier mot, puis il la cherche dans chacun des autres mots.'),
  },
  'K:segment-phonemes': {
    'K-329': T('« Dites le mot lentement et écoutez tous ses sons. Dessinez un point pour chaque son. Comptez les points et écrivez le nombre dans la petite case. »',
      'Dites « vache » lentement : v, a, ch. Dessinez trois points au tableau. Précisez que « ch » s’écrit avec deux lettres, mais que l’on n’entend qu’un son. Faites la première case.',
      'L’élève pousse un jeton ou plie un doigt à chaque son. Dites le mot avec lui, sans ajouter de « e » après les consonnes.'),
    'K-318': T('« Dites le mot lentement. Écrivez un son par case. Dans une case large, avec un arc dessous, il faut plusieurs lettres pour un seul son. »',
      'Dites les noms des images. Au tableau, dessinez les cases du mot « chou » : deux cases larges. Écrivez ch, puis ou. Faites la première image ensemble.',
      'L’élève montre une case à chaque son qu’il dit, sans écrire. Il écrit seulement quand le nombre de sons et le nombre de cases sont les mêmes.'),
  },
  '1:dictation': {
    'G1-053': T('« Pliez la feuille sur les pointillés : le modèle est caché. Je dis un mot ou une syllabe, vous répétez, puis vous écrivez après le bon signe. »',
      'Les mots à dicter sont en bas de la feuille et sur la deuxième page. Dites chacun deux fois, sans vous presser, en nommant le signe : « après le rond ». Écrivez le premier au tableau avec la classe.',
      'Redites le mot syllabe par syllabe. Un élève qui n’a pas fini laisse la place vide : il la complétera quand on dépliera la feuille pour corriger.'),
  },
  'K:sight-words-reading': {
    'K-392': T('« Voici un petit mot que l’on rencontre partout. Lisez-le. Coloriez toutes les cases où il est écrit, puis comptez-les. »',
      'Écrivez le mot de la case au tableau, lisez-le et dites une phrase avec lui. Regardez la première ligne ensemble : un seul changement de lettre, et c’est un autre mot.',
      'L’élève compare chaque mot avec le modèle, lettre par lettre, en commençant par la gauche. Il ne colorie que quand toutes les lettres sont les mêmes.'),
  },
  'K:digraphs-k': {
    'K-378': T('« Dites le nom de chaque image. Quel son entendez-vous ? Tracez un trait de l’image jusqu’à ce son. »',
      'Lisez les deux sons écrits sur la feuille et dites un mot pour chacun. Dessinez au tableau, au-dessus de chaque son, une image repère, par exemple un gâteau pour « eau », une araignée pour « gn », un sapin pour « in ». Les enfants la recopient en haut de la colonne. Nommez toutes les images, puis faites la première ensemble.',
      'L’élève dit le mot, puis chacun des deux sons, puis encore le mot. Dites le mot lentement avec lui s’il hésite.'),
  },
  '2:cursive-writing': {
    'G2-377': T('« Repassez d’abord les lettres grises. Continuez ensuite tout seuls jusqu’au bout de la ligne. Posez bien les lettres sur la ligne foncée. »',
      'Tracez la première lettre en grand au tableau et dites le geste : « Je monte, je tourne, je descends. » La classe la trace en l’air, puis sur la table avec le doigt.',
      'L’élève ne fait qu’une demi-ligne, mais lentement. Entourez avec lui la lettre la mieux réussie : il la prend pour modèle.'),
    'G2-385': T('« Les lettres se donnent la main : on les attache sans lever le crayon. Repassez les lettres grises et le mot, puis écrivez-les sur la ligne vide. »',
      'Écrivez au tableau la première paire de lettres sans lever la craie. Montrez où l’une finit et où l’autre commence. La classe suit avec le doigt en l’air.',
      'L’élève repasse plusieurs fois la même paire avec le doigt, puis au crayon. Il écrit le mot seulement après.'),
  },
  '1:copy-words-and-sentences': {
    'G1-054': T('« Pour bien copier : je lis, je découpe, je cache, j’écris, je compare. On garde le mot dans sa tête, on ne le copie pas lettre par lettre. »',
      'Écrivez un mot au tableau. Lisez-le, frappez ses syllabes, montrez une lettre que l’on n’entend pas. Cachez-le : la classe l’écrit sur l’ardoise, puis vous le découvrez et chacun compare.',
      'L’élève cache seulement la fin du mot. Pour une phrase, il copie deux mots à la fois et les redit tout bas en écrivant.'),
  },
  '1:read-with-punctuation': {
    'G1-055': T('« Avant de lire, regardez le signe à la fin de la phrase. Il nous dit comment lire : la voix descend, elle monte, ou elle s’exclame. »',
      'Écrivez trois fois « Il pleut » au tableau, avec un point, un point d’interrogation, un point d’exclamation. Lisez les trois phrases, la classe répète. Lisez ensuite les consignes une par une.',
      'L’élève suit la fin de la phrase avec la main : elle descend ou elle monte. Il relit la même phrase avec sa voix.'),
  },
  '2:sentence-types': {
    'G2-638': T('« À la fin d’une phrase, il y a un point. Si on demande, c’est un point d’interrogation. Si on s’exclame, c’est un point d’exclamation. Je lis, vous écoutez le ton, puis vous écrivez le signe. »',
      'Lisez les phrases de l’exercice 1 avec le bon ton : le corrigé est sur la deuxième page. Faites la première ensemble. Rappelez que « Est-ce que… » commence toujours une question.',
      'Relisez la phrase à l’élève. Demandez : « Est-ce que l’on attend une réponse ? » Si oui, c’est un point d’interrogation.'),
  },
  '1:word-classes': {
    'G1-293': T('« Certains mots disent le nom d’une personne, d’un animal ou d’une chose : ce sont des noms. D’autres disent ce que l’on fait : ce sont des verbes. Rangez chaque mot dans sa boîte. »',
      'Écrivez « chat » et « dormir » au tableau. « On peut dire un chat : c’est un nom. On peut dire je vais dormir : c’est un verbe. » Rangez le premier mot de la feuille ensemble.',
      'L’élève essaie « un » ou « une » devant le mot. Si cela ne va pas, il essaie « je vais… ». Il barre chaque mot rangé.'),
  },
  'K:articles': {
    'K-306': T('« Dites le nom de l’animal ou de l’objet. Est-ce que l’on dit le ou la ? Entourez le bon petit mot. »',
      'Prenez deux objets de la classe : le stylo, la gomme. Dites aussi « la stylo » : la classe entend que cela ne va pas. Faites la première image ensemble.',
      'L’élève dit les deux possibilités à voix haute et choisit celle qu’il a l’habitude d’entendre. Dites-lui la réponse s’il apprend encore le français, et faites-la répéter.'),
  },
  '1:word-families-syllable-reading': {
    'G1-332': T('« Lisez le tableau de syllabes ligne par ligne, à voix haute. Cherchez ensuite la première syllabe de chaque image et coloriez-la avec la couleur du rond. »',
      'Lisez une ligne, la classe la relit. Dites les noms des images. Pour la première, demandez : « Quelle syllabe entendez-vous au début ? » Cherchez-la ensemble dans le tableau.',
      'L’élève trouve d’abord la ligne grâce à la première lettre. Il lit ensuite cette ligne jusqu’à entendre la bonne syllabe.'),
    'G1-330': T('« Lisez le tableau de syllabes à voix haute. Dites ensuite le nom de chaque image et entourez la syllabe du début. »',
      'Lisez les lignes ensemble, dans l’ordre puis dans le désordre. Dites les noms des images et faites la première case avec la classe.',
      'L’élève lit les trois syllabes proposées avant de choisir. Il redit le mot en commençant par la syllabe choisie.'),
  },
  'K:singular-plural': {
    'K-287': T('« À gauche, il y a une seule chose. À droite, il y en a plusieurs : on ajoute une lettre à la fin du mot. Repassez le mot, puis écrivez-le tout seuls. »',
      'Écrivez « un chat, deux chats » au tableau et entourez le s. Lisez les deux : on ne l’entend pas. Faites la première ligne ensemble.',
      'L’élève regarde le mot de gauche et le mot de droite lettre par lettre. Il entoure ce qui est nouveau avant d’écrire.'),
    'K-302': T('« Une image, c’est un seul. Plusieurs images, c’est le pluriel : le mot prend une lettre de plus. Repassez le mot au pluriel, puis écrivez-le encore une fois sur la ligne du dessous. »',
      'Écrivez « un vélo, trois vélos » au tableau. Demandez ce qui a changé. Lisez le premier mot de la feuille et repassez-le ensemble.',
      'Rappelez à l’élève que le s du pluriel ne s’entend pas : c’est le nombre d’images qui dit de l’écrire.'),
  },
  '1:letters-that-change-sound': {
    'G1-056': T('« Certaines lettres changent de son. Pour le savoir, on regarde la lettre d’à côté. Lisez les règles avec moi, puis lisez chaque mot, regardez la lettre d’à côté et entourez le son que vous entendez. »',
      'Lisez les règles écrites en haut de l’exercice et cherchez ensemble deux mots connus qui les montrent. Faites le premier mot : on repère la lettre d’à côté, on lit, puis on entoure le son.',
      'L’élève essaie les deux sons à voix haute et garde celui qui donne un vrai mot. L’image l’aide quand il y en a une.'),
  },
  '1:pronouns': {
    'G1-352': T('« Quand on ne veut pas répéter le prénom, on dit il, elle, ils ou elles. Regardez combien de personnes il y a, lisez les prénoms, puis entourez le bon mot. »',
      'Faites venir un garçon : il. Une fille : elle. Deux garçons : ils. Deux filles : elles. Un garçon et une fille ensemble : ils. Faites la première case.',
      'L’élève compte d’abord les personnes : une seule, ou plusieurs ? Il choisit ensuite. S’il y a au moins un garçon parmi eux, on dit ils.'),
  },
  '1:accents': {
    'G1-059': T('« Un accent change le son de la lettre e. Écoutez le mot et décidez : é comme dans vélo, ou è comme dans chèvre. »',
      'Tracez é, è, ê au tableau et montrez le sens de chaque accent. Dites « vélo », « chèvre », « fenêtre ». Les mots à dicter et le corrigé sont sur la deuxième page.',
      'Dites le mot lentement à l’élève. Il sourit pour dire é et ouvre plus grand la bouche pour dire è : il peut regarder dans un miroir ou sur votre visage.'),
  },
  '1:agreement-chain': {
    'G1-057': T('« Quand il y en a plusieurs, tous les mots du groupe changent : les petits chats. Regardez l’image : un seul ou plusieurs ? Choisissez ensuite les mots qui vont ensemble. »',
      'Écrivez « un petit chat, les petits chats » au tableau et entourez les deux s. Tracez un trait qui relie les mots : c’est la chaîne. Faites la première ligne ensemble.',
      'L’élève choisit d’abord un, une ou les. Il vérifie ensuite chaque mot : si c’est les, il faut un s au bout de tous les autres.'),
  },
  '1:articles': {
    'G1-292': T('« Il n’y a pas d’image ici. Lisez chaque mot et dites-le avec un, puis avec une. Écrivez-le dans la bonne colonne. »',
      'Dites « un chaise, une chaise » : la classe entend ce qui va. Lisez ensemble les mots de la feuille, puis placez le premier.',
      'L’élève essaie aussi avec « petit » ou « petite » : une petite chaise. Il barre chaque mot dès qu’il est rangé.'),
  },
  '1:story-sequencing': {
    'G1-400': T('« Regardez les trois images de l’histoire. Qu’est-ce qui va se passer après ? Cherchez la suite dans les images du dessous et entourez-la. »',
      'Racontez la première histoire avec la classe. Avant de regarder les réponses, demandez : « À votre avis, que va-t-il se passer ? »',
      'L’élève dit ce qui a changé de la première à la troisième image. La suite continue ce changement ; elle ne revient pas en arrière.'),
  },
  '1:characters-setting-events': {
    'G1-734': T('« Je vous lis un conte. Écoutez ce que fait chaque personnage : c’est ce qui montre s’il est rusé, peureux ou courageux. »',
      'Le conte est sur la deuxième page. Expliquez les trois mots en les mimant. Lisez le conte deux fois, puis faites le premier personnage avec la classe : son caractère, et ce qui le montre.',
      'Relisez à l’élève le passage où ce personnage agit. Demandez : « Qu’est-ce qu’il fait ? » Il cherche alors la phrase qui dit la même chose.'),
  },
  'K:cvc-build': {
    'K-224': T('« Dites le nom de l’image. Une lettre manque dans le mot. Trouvez-la et écrivez-la dans la case. »',
      'Dites les noms des images. Écrivez le premier mot au tableau avec sa case vide. Lisez ce qui est écrit : « Quel son manque ? »',
      'L’élève lit ce qui est écrit de chaque côté de la case, puis redit le mot entier. Certains sons s’écrivent avec deux lettres, dont une est déjà là : aidez-le à trouver l’autre.'),
  },
  '1:digraphs': {
    'G1-393': T('« Lisez chaque mot. Le son difficile est marqué : regardez-le bien. Reliez ensuite le mot à son image. »',
      'Écrivez ou, on, oi au tableau et lisez-les plusieurs fois dans le désordre. Lisez le premier mot ensemble et tracez le trait.',
      'L’élève lit d’abord le son marqué, tout seul, puis tout le mot. Il vérifie avec l’image.'),
  },
  '1:clues-and-smart-guesses': {
    'G1-887': T('« Le texte ne dit pas tout. Il donne des indices, et c’est à vous de deviner. Lisez, entourez la réponse, puis soulignez les mots qui vous ont aidés. »',
      'Dites : « Il prend son parapluie. » Demandez : « Quel temps fait-il ? Comment le savez-vous ? » Lisez ensuite le premier petit texte avec la classe et soulignez un indice.',
      'Lisez le texte à l’élève et arrêtez-vous après chaque phrase : « Qu’est-ce que tu vois dans ta tête ? » Il choisit la réponse après.'),
  },
  '1:story-key-details': {
    'G1-739': T('« Lisez l’histoire. Les lignes ont un numéro. Quand vous répondez à une question, retournez dans le texte et écrivez le numéro de la ligne qui le dit. »',
      'Lisez l’histoire à voix haute une fois, les élèves suivent du doigt. Ils la relisent seuls. Répondez ensemble à la première question et cherchez la ligne.',
      'L’élève cherche dans le texte un mot de la question. La réponse est sur cette ligne ou juste à côté.'),
  },
  '1:repeated-reading': {
    'G1-786': T('« Nous allons lire le même texte trois fois. La première fois pour comprendre, puis pour lire sans s’arrêter, et enfin pour mettre le ton. »',
      'Lisez le texte à voix haute, la classe suit. Les élèves le relisent ensuite deux par deux, chacun son tour. Vous pouvez laisser de côté le nombre de mots lus en une minute : leur enseignant s’en occupera.',
      'L’élève ne prend que les deux premières phrases et les relit jusqu’à ce qu’elles viennent toutes seules.'),
  },
  '1:words-by-category': {
    'G2-651': T('« Sur chaque ligne, un mot ne va pas avec les autres. Lisez tout, entourez cet intrus, puis choisissez le nom du groupe. »',
      'Dites trois noms de fruits et un nom de meuble. Demandez l’intrus, puis le nom du groupe : les fruits. Faites la première ligne ensemble.',
      'Lisez les mots à l’élève. Il cherche deux mots qui vont bien ensemble, dit ce qu’ils sont, puis vérifie les deux autres.'),
  },
  '1:opposites': {
    'G1-336': T('« Dans la liste, chaque mot a son contraire. Trouvez les deux et écrivez-les sur la même ligne, de chaque côté de la flèche. »',
      'Jouez une minute : vous dites « grand », la classe répond « petit ». Lisez toute la liste ensemble, puis trouvez la première paire et barrez-la.',
      'L’élève commence par le mot qu’il connaît le mieux. Il dit « le contraire de… » à voix haute et cherche la réponse dans la liste.'),
  },
  '1:root-words': {
    'G1-397': T('« Dites le nom de l’image. Un seul des mots écrits est de la même famille : on retrouve le nom de l’image dedans, et il parle de la même chose. Entourez-le. »',
      'Écrivez « dent, dentiste » au tableau : la dentiste soigne les dents, c’est la même famille. Lisez ensuite les trois mots de la première image et choisissez ensemble.',
      'Lisez les mots à l’élève. Pour chacun, il demande : « Est-ce que cela a un rapport avec l’image ? » Deux mots peuvent se ressembler sans être de la même famille.'),
  },
  '1:alphabetical-order': {
    'G1-245': T('« Rangez les mots comme dans un dictionnaire. Regardez la première lettre de chaque mot et cherchez-la sur la bande. Numérotez d’abord, copiez ensuite. »',
      'Écrivez trois prénoms de la classe au tableau et rangez-les ensemble. Lisez ensuite les mots de la feuille et trouvez celui qui vient en premier.',
      'L’élève coche sur la bande de l’alphabet la première lettre de chaque mot. L’ordre se lit alors de gauche à droite.'),
    'G1-426': T('« Avancez de lettre en lettre, dans l’ordre de l’alphabet. Coloriez à chaque fois la lettre suivante, qui touche la dernière. »',
      'Lisez la consigne : elle dit où commencer et à quelle lettre s’arrêter. Trouvez ensemble les trois premières lettres du chemin.',
      'L’élève récite l’alphabet depuis a pour trouver la lettre suivante. S’il est bloqué, il revient en arrière : une même lettre peut se trouver à plusieurs endroits.'),
  },
  '1:question-words': {
    'G1-353': T('« Des mots sont en couleur dans la phrase. Disent-ils qui ? que ? ou où ? Entourez le mot qui sert à poser la question. »',
      'Dites : « Léo mange une pomme dans la cour. » Demandez : « Qui mange ? Que mange-t-il ? Où ? » Faites ensuite la première phrase de la feuille.',
      'L’élève regarde seulement les mots en couleur : une personne, c’est qui ; un lieu, c’est où ; une chose ou un animal que l’on voit, que l’on cherche ou que l’on mange, c’est que.'),
  },
  '1:unscramble-sentence': {
    'G1-282': T('« Les mots de la phrase sont mélangés. Le premier a une majuscule, le dernier a un point. Remettez-les dans l’ordre et écrivez la phrase. »',
      'Écrivez au tableau « dort. Le chat » sur trois étiquettes. La classe trouve le début, puis la fin. Lisez les mots de la première phrase de la feuille ensemble.',
      'L’élève écrit un numéro au-dessus de chaque mot avant de copier. Il relit sa phrase à voix haute : est-ce que l’on parle comme cela ?'),
  },
  '1:shades-of-meaning': {
    'G1-396': T('« Les trois mots parlent de la même chose, mais plus ou moins fort. Écrivez 1 sous le mot le plus faible, 2, puis 3 sous le plus fort. »',
      'Mimez « marcher » et « courir ». Demandez : « Lequel est le plus rapide ? » Lisez les mots de la première ligne et mimez-les avant de les numéroter.',
      'Expliquez à l’élève les mots qu’il ne connaît pas. Il cherche d’abord le plus fort des trois ; le reste est alors plus facile.'),
  },
  '1:synonyms': {
    'G1-395': T('« Regardez l’image. Parmi les quatre mots, deux disent la même chose et vont avec elle. Entourez-les. »',
      'Demandez à la classe un autre mot pour « content ». Lisez ensuite les quatre mots de la première image et cherchez ensemble les deux qui conviennent.',
      'L’élève dit une phrase avec chaque mot en montrant l’image. Il barre les mots qui ne vont pas avec elle.'),
  },
  'K:two-meanings': {
    'G2-652': T('« Un même mot peut vouloir dire deux choses. Lisez les deux phrases, puis reliez chacune à la bonne image. »',
      'Demandez à la classe ce qu’est une souris : un petit animal, mais aussi l’objet posé à côté de l’ordinateur. Lisez ensemble les phrases du premier mot et tracez les traits.',
      'L’élève cache le mot et lit le reste de la phrase : ce sont les autres mots qui disent de quoi l’on parle.'),
  },
  '1:who-does-the-action': {
    'G1-061': T('« Dans la phrase, quelqu’un fait quelque chose. Le mot qui dit ce qu’il fait, c’est le verbe. Lisez bien les deux phrases avant de choisir. »',
      'Écrivez « Il dort. Ils dorment. » au tableau. Lisez : on entend la différence, et on voit les lettres « nt » à la fin. Lisez les consignes une par une et faites la première ligne.',
      'L’élève regarde l’image et compte : un seul, ou plusieurs ? Il cherche ensuite la phrase qui commence comme il faut.'),
  },
  '2:read-cursive': {
    'G2-387': T('« Ces mots sont écrits en cursive, comme sur votre cahier. Lisez-les syllabe par syllabe, puis reliez chaque mot à son image. »',
      'Écrivez un mot connu en cursive au tableau et lisez-le ensemble. Montrez où finit chaque lettre. Lisez ensuite le premier mot de la feuille.',
      'L’élève suit les lettres avec le doigt et dit leur son. Montrez-lui les alphabets en cursive et en script de la classe s’il confond des lettres.'),
  },
  '1:to-be-and-to-have': {
    'G1-062': T('« Le titre dit quel verbe nous revoyons. Lisez le petit tableau ensemble, puis trouvez la forme qui va avec le début de chaque phrase. »',
      'Dites le verbe avec toutes les personnes, en vous montrant pour je et en montrant un élève pour tu. La classe répète. Faites la première phrase ensemble.',
      'L’élève regarde le premier mot de la phrase et le cherche dans le tableau. S’il y a un nom, il le remplace par il, elle, ils ou elles.'),
  },
  '1:negative-sentences': {
    'G1-063': T('« Pour dire le contraire, on met deux petits mots : ne et pas. Le verbe est entre les deux. Le chat dort. Le chat ne dort pas. »',
      'Jouez à dire non : « Je saute. » La classe répond : « Je ne saute pas. » Quand on parle, on oublie souvent le ne ; à l’écrit, il en faut toujours deux. Faites la première phrase.',
      'L’élève cherche le verbe et le montre du doigt. Il met un petit mot avant et un petit mot après.'),
  },
  '1:write-a-sentence': {
    'G1-708': T('« Regardez les images et dites une phrase dans votre tête. Écrivez-la en entier : une majuscule, des espaces, un point. Les mots écrits vous aident. »',
      'Faites dire deux phrases différentes pour la première image. Comptez les mots de l’une d’elles et écrivez-la au tableau avec la classe. Chacun peut ensuite écrire la sienne.',
      'L’élève vous dit sa phrase et vous la répétez mot par mot pendant qu’il écrit. Les mots écrits comme on les entend sont acceptés.'),
  },
  'K:mazes': {
    'K-409': T('« Dans ce labyrinthe, on avance avec l’alphabet. Partez de A, cherchez B, puis C. À chaque croisement, prenez le chemin de la lettre suivante. »',
      'Lisez la consigne et montrez le départ, puis le A. Dites ensemble A, B, C et suivez ce début avec le doigt. Au croisement, demandez : « Quelle lettre vient après ? »',
      'L’élève récite l’alphabet depuis A pour trouver la lettre suivante. L’affiche de la classe peut l’aider. S’il est bloqué, il revient au dernier croisement.'),
  },
  'K:grid-copy': {
    'K-286': T('« Reproduisez le dessin de gauche dans le quadrillage vide. Coloriez les mêmes cases, une rangée après l’autre. »',
      'Regardez la première rangée ensemble et comptez : combien de cases blanches, puis combien de cases coloriées ? Faites la même chose à droite.',
      'L’élève pose une règle sous la rangée qu’il copie. Il compte les cases à partir du bord gauche.'),
  },
  '1:picture-sudoku': {
    'G1-158': T('« C’est un sudoku d’images. Dans chaque ligne, dans chaque colonne et dans chaque carré, chaque image ne se trouve qu’une fois. Dessinez celles qui manquent. »',
      'Cherchez ensemble une ligne ou un carré où il ne manque qu’une image. Nommez celles qui sont là : celle qui manque est facile à trouver.',
      'L’élève peut dessiner un petit signe ou écrire la première lettre au lieu de l’image. Il cherche toujours l’endroit où il y a déjà le plus d’images.'),
  },
  'K:transport-flying': {
    'K-210': T('« Dites le nom de chaque véhicule. Roule-t-il sur la terre, va-t-il sur l’eau, ou vole-t-il dans l’air ? Reliez-le à la bonne boîte. »',
      'Lisez les noms des boîtes à la classe. Demandez à un élève comment il est déjà venu à l’école ou parti en voyage. Placez ensuite le premier véhicule.',
      'Relisez les mots des boîtes. L’élève prend une couleur par boîte et cherche d’abord tout ce qui vole.'),
  },
  'K:animal-babies': {
    'K-205': T('« À gauche, il y a des animaux adultes. À droite, des petits. Trouvez le petit de chaque animal et reliez-les. »',
      'Nommez les animaux de gauche. Demandez à la classe si elle connaît le nom du petit : le veau, l’agneau, le poulain… Reliez les deux premiers ensemble.',
      'Certains petits ne ressemblent pas à leurs parents. L’élève relie d’abord ceux dont il est sûr ; il regarde ensuite ceux qui restent.'),
  },
  'K:community-helpers': {
    'K-213': T('« Que fait cette personne dans son métier ? De quoi a-t-elle besoin ? Reliez chaque personne à l’objet qu’elle utilise. »',
      'Nommez les métiers et les objets avec la classe. Pour la première personne, demandez : « Que fait-elle avec cet objet ? »',
      'L’élève mime le métier : le geste lui donne souvent l’objet.'),
  },
  'K:seasons': {
    'K-207': T('« Quand a-t-on besoin de cela : en été ou en hiver ? Reliez chaque image à la bonne saison. »',
      'Lisez les mots des boîtes. Demandez comment les élèves sont habillés aujourd’hui et pourquoi. Placez la première image ensemble.',
      'Demandez à l’élève : « Quand tu mets cela, est-ce que tu as chaud ou froid dehors ? »'),
  },
  'K:word-sentence-tracing': {
    'G1-430': T('« Repassez le dessin en pointillés et dites son nom. Lisez ensuite le mot écrit dessous et repassez ses lettres. »',
      'Nommez les dessins avec la classe et lisez les mots ensemble : ils sont écrits en majuscules. Montrez au tableau comment repasser une lettre, de haut en bas.',
      'L’élève repasse d’abord le mot avec le doigt en disant chaque son. Il finit un cadre avant de passer au suivant.'),
  },
};
// a point needs a script of its own: the text of its first type; the points of the maths files (OTHER) have theirs there
const OTHER = ['K:mazes'];
module.exports = { loc: 'fr', points: Object.fromEntries(Object.entries(byType).map(([id, t]) => [id, OTHER.includes(id) ? { byType: t } : { ...Object.values(t)[0], byType: t }])) };

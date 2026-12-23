'use strict';
/**
 * Séances de remplacement : les textes corrigés après la relecture de tous les déroulés à côté de leur fiche (fr-last, 2026-12-23).
 * Une fiche qui partageait le texte d'une autre reçoit le sien ; en grande section, l'enfant ne lit pas les noms des figures
 * (K:shape-naming, byPack). Repris dans frontend/content/sub-plans/scripts/fr.json par scripts/sub-plans/apply-texts.js.
 */
module.exports = { loc: 'fr', points: {
  "1:find-france-on-the-map": {
    "byType": {
      "G1-099": {
        "say": "« Coloriez la France, puis écrivez la lettre de chaque voisin. »",
        "first": "Cherchez la France sur la carte. Lisez les noms des voisins et trouvez l’Espagne ensemble, au sud-ouest.",
        "stuck": "L’élève fait le tour de la France avec le doigt et lit la direction écrite à côté de chaque nom."
      }
    }
  },
  "1:fluency-within-20": {
    "byType": {
      "G1-216": {
        "say": "« Aujourd'hui, uniquement des additions. Calculez dans votre tête et écrivez le résultat. Si l'une d'elles ne vient pas, passez à la suivante et revenez-y à la fin. »",
        "first": "Écrivez 8 + 7 au tableau. Des élèves disent comment ils ont trouvé : avec le double de 7, ou en passant par 10. Faites les deux premiers calculs ensemble.",
        "stuck": "L'élève part du plus grand nombre et avance. Quand il passe 10, il s'y arrête : 9 + 5, c'est 9 + 1 + 4. Les doigts sont permis."
      },
      "G1-214": {
        "say": "« Calculez dans votre tête et écrivez le résultat. Regardez bien le signe : plus ou moins. Si un calcul ne vient pas, passez au suivant et revenez-y à la fin. »",
        "first": "Écrivez deux calculs au tableau, par exemple 7 + 3 et 9 − 1. Des élèves disent comment ils ont trouvé : avec un double, avec 10, avec les doigts. Faites les deux premiers calculs ensemble.",
        "stuck": "Pour plus, l'élève part du plus grand nombre et avance. Pour moins, il recule, ou il demande : « Combien faut-il pour aller du petit au grand ? » Les doigts sont permis."
      }
    }
  },
  "1:healthy-habits": {
    "byType": {
      "G1-403": {
        "say": "« Se brosser les dents, c’est toute une histoire. L’image se passe-t-elle avant, pendant ou après le brossage ? Entourez. »",
        "first": "Mimez : prendre la brosse, brosser, rincer la brosse. La classe dit « avant », « pendant » ou « après ». Faites la première image.",
        "stuck": "Demandez : « La brosse frotte-t-elle les dents ? » Si oui, c’est pendant."
      }
    }
  },
  "K:fruit-vegetable": {
    "byType": {
      "G1-763": {
        "say": "« En quelle saison récolte-t-on ce fruit ou ce légume chez nous ? Cochez. »",
        "first": "Demandez quand on mange des fraises du jardin, et quand on ramasse les pommes. Faites la première ligne dans le tableau de la fiche.",
        "stuck": "L’élève pense au temps qu’il fait quand on cueille : beaucoup de soleil, ou des feuilles qui tombent ?"
      },
      "K-202": {
        "say": "« Chaque aliment va avec les fruits ou avec les légumes. Dites son nom, puis reliez-le à son groupe. »",
        "first": "Demandez : « Qu'avez-vous mangé hier comme fruit ? Et comme légume ? » Nommez toutes les images avec leur article. Reliez ensemble la première.",
        "stuck": "L'enfant dit quand on le mange : au dessert, ou en entrée et avec le plat. Expliquez-lui que c'est la façon de ranger de la cuisine."
      }
    }
  },
  "2:cardinal-directions": {
    "byType": {
      "G2-369": {
        "say": "« La pointe orange montre toujours le nord, même quand la rose est tournée. Écrivez les lettres qui manquent. »",
        "first": "Dessinez une rose des vents au tableau, N en haut. Placez S en face, E à droite, O à gauche. Tournez ensuite le dessin dans l’air.",
        "stuck": "L’élève tourne sa feuille jusqu’à ce que la pointe orange soit en haut, puis il écrit."
      }
    }
  },
  "2:cursive-writing": {
    "byType": {
      "G2-386": {
        "say": "« Repassez le mot gris sans lever le crayon entre les lettres. Ajoutez ensuite les points, les barres et les accents. Écrivez enfin le mot tout seuls sur la ligne du dessous. »",
        "first": "Écrivez le premier mot en grand au tableau, d’un seul trait, puis ajoutez les points, les barres et les accents. La classe l’écrit en l’air, puis sur la table avec le doigt.",
        "stuck": "L’élève suit le mot modèle avec le doigt, puis le copie syllabe par syllabe. Entourez avec lui la lettre la mieux réussie : il la prend pour modèle."
      }
    }
  },
  "2:compare-lengths": {
    "byType": {
      "G2-518": {
        "say": "« Lisez le problème. Complétez le schéma en barres : la plus grande longueur va dans la barre du haut, et un point d'interrogation prend la place de ce que l'on cherche. Écrivez ensuite le calcul et la réponse. »",
        "first": "Racontez : « Un ruban mesure 30 cm, j'en coupe 12 cm. » Dessinez au tableau une longue barre, 30, et dessous une barre partagée en deux, 12 et « ? ». La classe trouve le calcul : 30 − 12. Faites le premier problème ensemble.",
        "stuck": "Demandez : « Quelle est la plus grande longueur ? La connaît-on ? » Si on la connaît, on enlève ; si on la cherche, on ajoute. L'élève écrit l'unité à côté de la réponse."
      }
    }
  },
  "K:birds-eye-view": {
    "byType": {
      "G2-678": {
        "say": "« Voici le plan d’une classe. Écrivez la lettre de chaque chose, puis comptez et cochez. »",
        "first": "Demandez : « Où faut-il être pour voir la classe comme cela ? » Trouvez ensemble le tableau et écrivez sa lettre.",
        "stuck": "L’élève lit les mots à placer, un à la fois, et cherche le dessin sur le plan avec le doigt."
      }
    }
  },
  "3:fraction-unit-build": {
    "byType": {
      "G3-316": {
        "say": "« La fraction est écrite, à vous de colorier. Le nombre du bas dit en combien de parts égales la forme est coupée. Le nombre du haut dit combien de parts il faut colorier. »",
        "first": "Dessinez au tableau un rectangle en cinq parts et écrivez 3/5 à côté : « Trois cinquièmes. Cinq parts en tout, j’en colorie trois. » Coloriez-les avec la classe, puis faites la première fraction ensemble.",
        "stuck": "L’élève vérifie d’abord que la forme a autant de parts que le nombre du bas. Il montre ensuite du doigt les parts à colorier en les comptant, puis il colorie."
      }
    }
  },
  "3:times-tables": {
    "byType": {
      "G3-358": {
        "say": "« Écrivez les résultats que vous connaissez déjà par cœur. Pour les autres, partez d'une multiplication que vous savez et ajoutez ou enlevez un groupe. »",
        "first": "Récitez ensemble une table que la classe connaît. Puis demandez : « Comment trouver 6 × 11 si je sais 6 × 10 ? » 60 et encore 6 : 66. Faites les deux premiers calculs ensemble.",
        "stuck": "L’élève peut retourner la multiplication : 2 × 9, c’est comme 9 × 2. S’il ne sait plus, il passe et revient à la fin."
      },
      "G3-366": {
        "say": "« C’est la table de 10. Écrivez les résultats dans les cases, puis regardez-les bien : que devient le chiffre des unités ? »",
        "first": "Comptez ensemble de 10 en 10 jusqu’à 100. Écrivez 12 × 10 : « Douze dizaines, 120. » Demandez pourquoi : chaque unité est devenue une dizaine. Faites les deux premiers calculs ensemble.",
        "stuck": "L’élève dit le calcul en dizaines : six fois dix, six dizaines, soixante. Il peut poser des barres de dix, ou dessiner des traits, et les compter."
      },
      "G3-367": {
        "say": "« C’est la table de 3. Écrivez d’abord les résultats que vous savez par cœur. Pour les autres, partez du résultat d’avant et ajoutez 3. »",
        "first": "Comptez ensemble de 3 en 3 jusqu’à 30. Puis demandez : « Comment trouver 3 × 11 si je sais 3 × 10 ? » 30 et encore 3 : 33. Faites les deux premiers calculs ensemble.",
        "stuck": "L’élève dit le double, puis ajoute encore une fois le nombre : pour 3 × 12, 24 et 12, 36. Il vérifie que les résultats avancent de 3 en 3."
      },
      "G3-368": {
        "say": "« C’est la table de 4 : multiplier par 4, c’est doubler deux fois. Écrivez d’abord les résultats que vous savez par cœur. »",
        "first": "Écrivez 4 × 11 au tableau : « Le double de 11, 22 ; encore le double, 44. » Faites les deux premiers calculs ensemble, de la même façon.",
        "stuck": "L’élève écrit le double du nombre, puis le double de ce double. Il compare avec le résultat voisin : il y a toujours 4 d’écart."
      },
      "G3-402": {
        "say": "« C’est la table de 6. Écrivez d’abord les résultats que vous savez par cœur. Pour les autres, partez du résultat d’avant et ajoutez 6. »",
        "first": "Comptez ensemble de 6 en 6 jusqu’à 30. Puis demandez : « Comment trouver 6 × 11 si je sais 6 × 10 ? » 60 et encore 6 : 66. Faites les deux premiers calculs ensemble.",
        "stuck": "L’élève peut retourner la multiplication et se servir d’une table qu’il connaît : 6 × 2, c’est comme 2 × 6. S’il ne sait plus, il passe et revient à la fin."
      },
      "G3-403": {
        "say": "« C’est la table de 7. Écrivez d’abord les résultats que vous savez par cœur. Pour les autres, partez d’un résultat voisin et ajoutez ou enlevez 7. »",
        "first": "Comptez ensemble de 7 en 7 jusqu’à 35. Puis demandez : « Comment trouver 11 × 7 si je sais 10 × 7 ? » 70 et encore 7 : 77. Faites les deux premiers calculs ensemble.",
        "stuck": "L’élève peut retourner la multiplication et se servir d’une table qu’il connaît : 7 × 2, c’est comme 2 × 7. S’il ne sait plus, il passe et revient à la fin."
      }
    }
  },
  "K:same-different-visual": {
    "byType": {
      "K-039": {
        "say": "« Dans chaque rangée, une image n’est pas comme les autres. Regardez-les une par une et entourez-la. »",
        "first": "Dessinez au tableau trois ronds et une croix. Demandez : « Lequel est différent ? Pourquoi ? » Faites la première rangée ensemble : chacun dit ce qu’il voit.",
        "stuck": "L’enfant suit la rangée avec le doigt et nomme chaque image. S’il hésite, il compare la première image à chacune des autres."
      }
    }
  },
  "K:letter-case": {
    "byType": {
      "K-115": {
        "say": "« Je lis le mot modèle, vous le répétez. Où est-il écrit en cursive ? Entourez-le. »",
        "first": "Écrivez un mot au tableau en script, puis en cursive. Comparez : la première lettre, la dernière, les lettres qui montent. Faites la première ligne de la même façon.",
        "stuck": "L'élève compare seulement la première lettre, puis la dernière. Montrez-lui dans la classe l'affichage des lettres en plusieurs écritures."
      }
    }
  },
  "K:mazes": {
    "byType": {
      "K-242": {
        "say": "« Il faut trouver le chemin. Suivez-le d'abord avec le doigt, du départ jusqu'à l'arrivée. Quand vous êtes sûrs, tracez-le au crayon sans toucher les bords. »",
        "first": "Lisez la consigne. Montrez l’entrée en haut, puis l’arrivée en bas, et nommez l’image qui se trouve près de chacune. Dites : « Si le chemin est fermé, on revient au dernier croisement. » Faites le début ensemble avec le doigt.",
        "stuck": "L'élève lève le crayon et repart avec le doigt. Il peut aussi partir de l'arrivée et revenir vers le départ."
      }
    }
  },
  "K:pre-writing-strokes": {
    "byType": {
      "K-244": {
        "say": "« Posez le crayon sur le point orange et suivez la flèche. Repassez chaque motif d’un seul geste, lentement, l’un après l’autre jusqu’au bout de la ligne. »",
        "first": "Tracez une grande ligne au tableau en disant le geste. La classe la refait dans l'air avec le doigt, puis sur la table. Montrez où est le point orange de la première ligne.",
        "stuck": "L'élève repasse d'abord avec le doigt. Rapprochez sa feuille, vérifiez que l'autre main la tient, et laissez-le s'arrêter entre deux lignes."
      },
      "K-245": {
        "say": "« Posez le crayon sur le point orange et suivez la flèche. Repassez chaque motif d’un seul geste, lentement, l’un après l’autre jusqu’au bout de la ligne. »",
        "first": "Tracez une grande ligne au tableau en disant le geste. La classe la refait dans l'air avec le doigt, puis sur la table. Montrez où est le point orange de la première ligne.",
        "stuck": "L'élève repasse d'abord avec le doigt. Rapprochez sa feuille, vérifiez que l'autre main la tient, et laissez-le s'arrêter entre deux lignes."
      },
      "K-246": {
        "say": "« Posez le crayon sur le point orange et suivez la flèche. Repassez chaque motif d’un seul geste, lentement, l’un après l’autre jusqu’au bout de la ligne. »",
        "first": "Tracez une grande ligne au tableau en disant le geste. La classe la refait dans l'air avec le doigt, puis sur la table. Montrez où est le point orange de la première ligne.",
        "stuck": "L'élève repasse d'abord avec le doigt. Rapprochez sa feuille, vérifiez que l'autre main la tient, et laissez-le s'arrêter entre deux lignes."
      },
      "K-385": {
        "say": "« Posez le crayon sur le point orange et suivez la flèche. Repassez un trait, levez le crayon, puis repassez le suivant, jusqu’au bout de la ligne. »",
        "first": "Tracez au tableau les traits de la première ligne, en grand, en disant le geste. La classe la refait dans l'air avec le doigt, puis sur la table. Montrez où est le point orange de la première ligne.",
        "stuck": "L'élève repasse d'abord avec le doigt. Rapprochez sa feuille, vérifiez que l'autre main la tient, et laissez-le s'arrêter entre deux lignes."
      }
    }
  },
  "K:spot-the-difference": {
    "byType": {
      "K-395": {
        "say": "« Les deux images se ressemblent, mais des choses ont changé dans l'image du bas. Cherchez-les, entourez-les dans l'image du bas et cochez une case pour chacune. »",
        "first": "Choisissez un coin de l'image du haut et regardez le même coin en bas. Dites : « On regarde un petit morceau à la fois, puis le suivant. » Cherchez ensemble la première différence.",
        "stuck": "L'élève cache la moitié des deux images avec une feuille. Comptez les cases vides : elles disent combien il en reste à trouver."
      },
      "K-397": {
        "say": "« Les deux images se ressemblent, mais des choses ont changé dans l'image du bas. Cherchez-les, entourez-les dans l'image du bas et cochez une case pour chacune. »",
        "first": "Choisissez un coin de l'image du haut et regardez le même coin en bas. Dites : « On regarde un petit morceau à la fois, puis le suivant. » Cherchez ensemble la première différence.",
        "stuck": "L'élève cache la moitié des deux images avec une feuille. Comptez les cases vides : elles disent combien il en reste à trouver. Pensez aussi à la taille : une chose peut être devenue plus petite."
      }
    }
  },
  "K:push-the-sounds": {
    "byType": {
      "K-916": {
        "say": "« Dites le mot très lentement. Écoutez où est le son demandé et coloriez le rond. »",
        "first": "Posez trois jetons. Dites « s-o-l » en poussant un jeton par son, puis rapprochez-les : « sol ». Demandez : « Où est le son s, au début ou à la fin ? Et le son l ? » Faites la première ligne de la même façon.",
        "stuck": "Reprenez les jetons : l'élève les pousse pendant que vous parlez. Il montre ensuite celui du son cherché."
      }
    }
  },
  "K:greet-ask-and-tell": {
    "byType": {
      "K-922": {
        "say": "« Regardez la personne à qui l'enfant parle. Est-ce qu'il lui dit « tu » ou « vous » ? Dites la phrase, puis coloriez le rond. »",
        "first": "Saluez un élève, puis faites-vous saluer comme si l'on vous rencontrait au marché : « Bonjour madame » ou « Bonjour monsieur, comment allez-vous ? » À vous, la classe dit peut-être tu : précisez que la fiche parle des adultes que l'on ne connaît pas.",
        "stuck": "L'élève dit les deux phrases à voix haute et écoute laquelle va avec la personne. Demandez : « Est-ce que tu joues avec elle à la récréation ? »"
      }
    }
  },
  "K:shape-naming": {
    "byPack": {
      "mags-early": {
        "say": "« Regardez bien la figure : elle est parfois tournée ou très allongée. Je dis trois noms. Lequel va avec elle ? Dites-le tous, puis entourez celui que je vous montre au tableau. »",
        "first": "Dessinez au tableau un carré, puis le même carré posé sur une pointe. Demandez : « Est-ce encore un carré ? » Pour la première figure de la fiche, écrivez les trois noms au tableau, dites-les en les montrant, puis montrez le bon : les enfants cherchent le même mot et l'entourent.",
        "stuck": "L'enfant suit le tour avec le doigt et compte les côtés. Trois côtés : triangle. Aucun côté droit : cercle. Quatre côtés égaux et quatre coins bien droits : carré. Deux longs, deux courts et quatre coins bien droits : rectangle. Montrez-lui le nom à entourer."
      },
      "mags-semaine-8": {
        "say": "« Regardez bien la figure : elle est parfois tournée ou très allongée. Je dis trois noms. Lequel va avec elle ? Dites-le tous, puis entourez celui que je vous montre au tableau. »",
        "first": "Dessinez au tableau un carré, puis le même carré posé sur une pointe. Demandez : « Est-ce encore un carré ? » Pour la première figure de la fiche, écrivez les trois noms au tableau, dites-les en les montrant, puis montrez le bon : les enfants cherchent le même mot et l'entourent.",
        "stuck": "L'enfant suit le tour avec le doigt et compte les côtés. Trois côtés : triangle. Aucun côté droit : cercle. Quatre côtés égaux et quatre coins bien droits : carré. Deux longs, deux courts et quatre coins bien droits : rectangle. Montrez-lui le nom à entourer."
      },
      "mags-semaine-11": {
        "say": "« Regardez bien la figure : elle est parfois tournée ou très allongée. Je dis trois noms. Lequel va avec elle ? Dites-le tous, puis entourez celui que je vous montre au tableau. »",
        "first": "Dessinez au tableau un carré, puis le même carré posé sur une pointe. Demandez : « Est-ce encore un carré ? » Pour la première figure de la fiche, écrivez les trois noms au tableau, dites-les en les montrant, puis montrez le bon : les enfants cherchent le même mot et l'entourent.",
        "stuck": "L'enfant suit le tour avec le doigt et compte les côtés. Trois côtés : triangle. Aucun côté droit : cercle. Quatre côtés égaux et quatre coins bien droits : carré. Deux longs, deux courts et quatre coins bien droits : rectangle. Montrez-lui le nom à entourer."
      },
      "mags-semaine-13": {
        "say": "« Regardez bien la figure : elle est parfois tournée ou très allongée. Je dis trois noms. Lequel va avec elle ? Dites-le tous, puis entourez celui que je vous montre au tableau. »",
        "first": "Dessinez au tableau un carré, puis le même carré posé sur une pointe. Demandez : « Est-ce encore un carré ? » Pour la première figure de la fiche, écrivez les trois noms au tableau, dites-les en les montrant, puis montrez le bon : les enfants cherchent le même mot et l'entourent.",
        "stuck": "L'enfant suit le tour avec le doigt et compte les côtés. Trois côtés : triangle. Aucun côté droit : cercle. Quatre côtés égaux et quatre coins bien droits : carré. Deux longs, deux courts et quatre coins bien droits : rectangle. Montrez-lui le nom à entourer."
      }
    }
  }
} };

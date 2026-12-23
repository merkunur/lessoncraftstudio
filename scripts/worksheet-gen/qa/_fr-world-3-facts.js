/**
 * _fr-world-3-facts.js: what is true on the pages of batch fr-world-3, question by question ("kind | heading": "words #picture":
 * "answer~wrong answers"; "a¦b" = both are right, a page prints one of them), read one by one by the author apart from the banks
 * (sources: SOURCES.md of the batch). The gate verify-fr-world-3.js compares every page with it; a sentence that is not here has not
 * been read and fails. What a table, a graph, a map, a robot or another drawing decides is worked out in _fr-world-3-calc.js.
 *   SEQ    the right order of steps, pictures and dates
 *   PLACE  where a letter must stand in the drawing for a thing ("level|thing": [x, y] as a share of the frame, looked at on the page)
 */
'use strict';
const FACTS = {
 "G2-023": {
  "ask|Coche la bonne réponse.": {
   "Où se passe cette histoire ?": "sur le sol, sous les arbres~tout en haut d’un arbre",
   "Que devient la feuille à la fin ?": "de l’humus~une nouvelle feuille",
   "Qui mange la feuille morte ?": "le cloporte~l’hirondelle",
   "À quoi sert l’humus ?": "à nourrir les plantes~à faire tomber les feuilles"
  },
  "gap|Complète.": {
   "Il reste de l’___, qui nourrit les plantes.": "humus",
   "Les cloportes et les ___ de terre mangent la feuille. Les … finissent le travail.": "vers",
   "Les cloportes et les … de terre mangent la feuille. Les ___ finissent le travail.": "champignons"
  },
  "pick|Qui mange aussi des feuilles mortes ?": {
   "la limace #fr3-limacebr": "oui",
   "la truite #fr3-truite": "non",
   "le chat #animals/cat": "non",
   "le collembole #fr3-collembole": "oui",
   "l’hirondelle #birds 2/swallow": "non",
   "l’iule #fr3-iule": "oui"
  },
  "ask|Lis le tableau et coche.": {
   "Pourquoi enterre-t-on tout au même endroit ?": "pour comparer~pour gagner de la place",
   "Qui a travaillé sous la terre ?": "de petits êtres vivants~le soleil/le vent",
   "Qu’est-ce qui n’a pas changé ?": "le plastique~la feuille/l’épluchure"
  }
 },
 "G2-033": {
  "sort|Vers 1900 ou aujourd’hui ? Coche.": {
   "Filles et garçons sont ensemble.": "aujourd’hui",
   "Garçons et filles sont séparés.": "vers 1900",
   "On apprend aussi avec des écrans.": "aujourd’hui",
   "On écrit à l’encre avec une plume.": "vers 1900",
   "Un poêle chauffe la classe.": "vers 1900",
   "Un élève est en fauteuil roulant.": "aujourd’hui"
  },
  "ask|Coche la bonne réponse.": {
   "Aller à l’école est…": "un droit~une récompense",
   "L’instruction est obligatoire…": "de 3 à 16 ans~de 10 à 12 ans",
   "L’école publique est…": "gratuite~payante",
   "Qui a le droit d’apprendre ?": "tous les enfants~seulement les bons élèves",
   "Une école publique accueille…": "chaque enfant~certains enfants"
  },
  "match|Relie chaque date au changement.": {
   "1881": "L’école publique devient gratuite.",
   "1882": "L’instruction devient obligatoire.",
   "2005": "L’école accueille mieux les élèves handicapés."
  },
  "cell|Va-t-il, va-t-elle à l’école ? Coche.": {
   "Amina, aujourd’hui → non": "true",
   "Amina, aujourd’hui → oui": "false",
   "Jeanne, 1883 → non": "false",
   "Jeanne, 1883 → oui": "true",
   "Louis, 1875 → non": "true",
   "Louis, 1875 → oui": "false",
   "Nadia, aujourd’hui → non": "false",
   "Nadia, aujourd’hui → oui": "true"
  }
 },
 "G2-036": {
  "ask|": {
   "Ces deux animaux se déplacent au bord de l’eau. Qu’ont-ils en commun ?": "des pattes palmées~un corps allongé et des nageoires",
   "Ces deux animaux se déplacent dans l’air. Qu’ont-ils en commun ?": "de grandes ailes et un corps léger~des pattes avant larges, comme des pelles",
   "Ces deux animaux se déplacent dans l’eau. Qu’ont-ils en commun ?": "un corps allongé et des nageoires~de grandes ailes et un corps léger",
   "Ces deux animaux se déplacent sous la terre. Qu’ont-ils en commun ?": "des pattes avant larges, comme des pelles~des pattes palmées",
   "La chauve-souris vole. C’est…": "un mammifère~un insecte/un oiseau",
   "La courtilière creuse comme la taupe. C’est…": "un insecte~un mammifère/un oiseau",
   "Le dauphin ressemble à un poisson. C’est…": "un mammifère~un oiseau/un poisson"
  },
  "match|Relie chaque paire à ce qui se ressemble.": {
   "la cane et la grenouille": "des pattes palmées",
   "la taupe et la courtilière": "des pattes avant larges",
   "la truite et le dauphin": "un corps allongé",
   "l’hirondelle et la chauve-souris": "de grandes ailes"
  },
  "gap|Complète.": {
   "Dans l’eau, un corps fin ___ mieux. Dans l’air, les ailes … l’animal.": "glisse",
   "Dans l’eau, un corps fin … mieux. Dans l’air, les ailes ___ l’animal.": "portent",
   "Sous la terre, les pattes avant ___ comme des pelles.": "creusent"
  },
  "fill|Donne-lui un nom et une forme.": {
   "[Ton animal vit dans un monde où le sol est couvert de sable mou.] Il s’appelle :": "réponse libre",
   "[Ton animal vit dans un monde où le sol est couvert de sable mou.] Pour se déplacer, il a :": "de larges pieds, pour ne pas s’enfoncer",
   "[Ton animal vit dans un pays de grands vents.] Il s’appelle :": "réponse libre",
   "[Ton animal vit dans un pays de grands vents.] Pour se déplacer, il a :": "de grandes ailes et un corps léger, pour planer",
   "[Ton animal vit dans une forêt d’arbres très hauts.] Il s’appelle :": "réponse libre",
   "[Ton animal vit dans une forêt d’arbres très hauts.] Pour se déplacer, il a :": "des bras longs, des griffes ou une queue pour s’accrocher",
   "[Ton animal vit dans une grotte pleine de tunnels étroits.] Il s’appelle :": "réponse libre",
   "[Ton animal vit dans une grotte pleine de tunnels étroits.] Pour se déplacer, il a :": "un corps mince et des pattes larges pour creuser",
   "[Ton animal vit dans une mer sombre et très profonde.] Il s’appelle :": "réponse libre",
   "[Ton animal vit dans une mer sombre et très profonde.] Pour se déplacer, il a :": "un corps allongé, des nageoires et de grands yeux"
  }
 },
 "G2-600": {
  "match|Relie chaque graine à son transporteur.": {
   "la bardane #fr3-bardane3": "le pelage d’un animal",
   "la cerise #fruits/cherry": "l’oiseau qui la mange",
   "la noix de coco #fruits/coconut": "l’eau",
   "le pissenlit #pusteblume": "le vent"
  },
  "ask|Coche la bonne réponse.": {
   "De quoi la jeune plante a-t-elle besoin ?": "d’eau et de chaleur~d’ombre et de froid",
   "La gousse du genêt sèche au soleil. Elle…": "éclate et lance ses graines~s’envole avec des ailes",
   "La graine de la cerise est cachée…": "dans le noyau~dans la feuille/dans la queue",
   "Que mange l’oiseau ?": "la chair de la cerise~les racines du cerisier",
   "Qu’est-ce qui aide la noix de coco à flotter ?": "son enveloppe pleine d’air~ses ailes/ses crochets",
   "Une graine a des crochets. Elle voyage…": "accrochée à un animal~avec la pluie/dans la rivière",
   "Une graine porte des ailes. Elle voyage…": "avec le vent~avec un poisson/sous la terre",
   "À quoi ce voyage sert-il ?": "à trouver de la place et de la lumière~à retourner sous la plante mère"
  },
  "cell|Complète avec les mots.": {
   "la bardane / des crochets #fr3-bardane3 → qui le transporte": "animal",
   "la cerise / une chair sucrée #fruits/cherry → qui le transporte": "oiseau",
   "la noix de coco / une enveloppe qui flotte #fruits/coconut → qui le transporte": "eau",
   "le fruit de l’érable / des ailes #ahornfrucht → qui le transporte": "vent",
   "le pissenlit / un petit parachute #pusteblume → qui le transporte": "vent"
  },
  "fill|Présente-la.": {
   "[Ta graine voyage en éclatant.] Ce qui l’aide à voyager :": "une gousse sèche qui se tord et s’ouvre d’un coup",
   "[Ta graine voyage en éclatant.] Son nom :": "réponse libre",
   "[Ta graine voyage par le vent.] Ce qui l’aide à voyager :": "légère, avec des ailes, des poils ou un parachute",
   "[Ta graine voyage par le vent.] Son nom :": "réponse libre",
   "[Ta graine voyage par l’eau.] Ce qui l’aide à voyager :": "elle flotte et ne laisse pas entrer l’eau",
   "[Ta graine voyage par l’eau.] Son nom :": "réponse libre",
   "[Ta graine voyage par un animal qui la mange.] Ce qui l’aide à voyager :": "cachée dans un fruit coloré et sucré",
   "[Ta graine voyage par un animal qui la mange.] Son nom :": "réponse libre",
   "[Ta graine voyage par un animal qui passe.] Ce qui l’aide à voyager :": "des crochets ou une colle",
   "[Ta graine voyage par un animal qui passe.] Son nom :": "réponse libre"
  }
 },
 "G2-690": {
  "sort|Coche la bonne colonne.": {
   "le jus de fruits #At the Supermarket/juice": "liquide",
   "le lait #At the Supermarket/milk": "liquide",
   "le miel #breakfast/honey": "liquide",
   "le shampoing #At the Supermarket/shampoo": "liquide",
   "le sirop #fr2-z-s-grenadine": "liquide",
   "l’eau #fr3-eauverre": "liquide",
   "l’huile #At the Supermarket/oil": "liquide",
   "un glaçon #fr3-glaconseul": "solide",
   "un morceau de sucre #fr3-morsucre": "solide",
   "un tournevis #tools/screwdriver": "solide",
   "une assiette #around the house/plate": "solide",
   "une bûche #camping/log": "solide",
   "une clé #around the house/key": "solide",
   "une cuillère #around the house/spoon": "solide",
   "une gomme #classroom/eraser": "solide",
   "une pierre #beach/rock": "solide"
  },
  "ask|Complète avec la bonne réponse.": {
   "Je mets une gomme dans un verre. La gomme…": "garde sa forme~prend la forme du verre",
   "Je mets une pierre dans un bol. La pierre…": "garde sa forme~prend la forme du bol",
   "Je pose une clé dans une tasse. La clé…": "garde sa forme~prend la forme de la tasse",
   "Je verse de l’huile dans une bouteille. L’huile…": "prend la forme de la bouteille~garde sa forme",
   "Je verse du lait dans un bol. Le lait…": "prend la forme du bol~garde sa forme"
  },
  "gap|Complète la règle.": {
   "Un liquide prend la forme du ___. Au repos, sa surface est ….": "récipient",
   "Un liquide prend la forme du …. Au repos, sa surface est ___.": "plate",
   "Un solide garde sa ___ quand on le change de récipient.": "forme"
  },
  "ask|Coche la bonne réponse.": {
   "Je souffle sur un tas de farine. Que se passe-t-il ?": "Les grains s’envolent.~La farine coule comme du lait.",
   "Je verse de l’eau. Que fait-elle ?": "Elle s’étale tout à plat.~Elle forme un tas pointu.",
   "Je verse du sable. Que fait-il ?": "Il forme un tas pointu.~Il s’étale tout seul à plat.",
   "Le miel coule très lentement. C’est…": "un liquide~un solide",
   "Que fait un seul grain de sable ?": "Il garde toujours sa forme.~Il prend la forme du seau."
  },
  "sort|Classe.": {
   "la farine": "beaucoup de petits solides",
   "la semoule": "beaucoup de petits solides",
   "le jus de fruits": "un liquide",
   "le lait": "un liquide",
   "le miel": "un liquide",
   "le sable": "beaucoup de petits solides",
   "le sel fin": "beaucoup de petits solides",
   "le shampoing": "un liquide",
   "le sirop": "un liquide",
   "le sucre en poudre": "beaucoup de petits solides",
   "l’eau": "un liquide",
   "l’huile": "un liquide",
   "un glaçon": "un seul solide",
   "un morceau de sucre": "un seul solide",
   "un tournevis": "un seul solide",
   "une assiette": "un seul solide",
   "une bûche": "un seul solide",
   "une clé": "un seul solide",
   "une cuillère": "un seul solide",
   "une gomme": "un seul solide",
   "une pierre": "un seul solide"
  }
 },
 "G2-698": {
  "art|Écris le nom qui manque. La flèche veut dire « est mangé par ».": {
   "[la feuille de chêne la chenille l’épervier] #talgoxe": "la mésange",
   "[la feuille de chêne la mésange l’épervier] #forest creatures/caterpillar": "la chenille",
   "[l’algue la perche le héron] #grodyngel": "le têtard",
   "[l’algue le têtard le héron] #abborre": "la perche"
  },
  "art|Fais pareil.": {
   "[la feuille de chêne la chenille l’épervier] #forest creatures/fox": "le renard",
   "[la feuille de chêne la chenille l’épervier] #forest creatures/mouse": "le mulot",
   "[la feuille de chêne la chenille l’épervier] #forest creatures/owl": "le hibou",
   "[la feuille de chêne la chenille l’épervier] #fr3-criquet": "le criquet",
   "[la feuille de chêne la chenille l’épervier] #fr3-herbe": "l’herbe",
   "[la feuille de chêne la chenille l’épervier] #fr3-noisette": "la noisette",
   "[la feuille de chêne la chenille l’épervier] #hare": "le lièvre",
   "[la feuille de chêne la chenille l’épervier] #talgoxe": "la mésange",
   "[la feuille de chêne la mésange l’épervier] #forest creatures/fox": "le renard",
   "[la feuille de chêne la mésange l’épervier] #forest creatures/mouse": "le mulot",
   "[la feuille de chêne la mésange l’épervier] #forest creatures/owl": "le hibou",
   "[la feuille de chêne la mésange l’épervier] #fr3-criquet": "le criquet",
   "[la feuille de chêne la mésange l’épervier] #fr3-herbe": "l’herbe",
   "[la feuille de chêne la mésange l’épervier] #fr3-noisette": "la noisette",
   "[la feuille de chêne la mésange l’épervier] #hare": "le lièvre",
   "[la feuille de chêne la mésange l’épervier] #talgoxe": "la mésange",
   "[l’algue la perche le héron] #forest creatures/fox": "le renard",
   "[l’algue la perche le héron] #forest creatures/hedgehog": "le hérisson",
   "[l’algue la perche le héron] #fr3-herbe": "l’herbe",
   "[l’algue la perche le héron] #fr3-limacebr": "la limace",
   "[l’algue la perche le héron] #hare": "le lièvre",
   "[l’algue la perche le héron] #vegetables/lettuce": "la salade",
   "[l’algue le têtard le héron] #forest creatures/fox": "le renard",
   "[l’algue le têtard le héron] #forest creatures/hedgehog": "le hérisson",
   "[l’algue le têtard le héron] #fr3-herbe": "l’herbe",
   "[l’algue le têtard le héron] #fr3-limacebr": "la limace",
   "[l’algue le têtard le héron] #hare": "le lièvre",
   "[l’algue le têtard le héron] #vegetables/lettuce": "la salade"
  },
  "gap|Complète.": {
   "Dans la deuxième chaîne, l’animal du milieu mange une plante : c’est un ___. L’animal de droite le mange : c’est un ….": "herbivore",
   "Dans la deuxième chaîne, l’animal du milieu mange une plante : c’est un …. L’animal de droite le mange : c’est un ___.": "prédateur",
   "Une chaîne alimentaire commence par un ___.": "végétal"
  },
  "ask|Coche la bonne réponse.": {
   "[la feuille de chêne la chenille la mésange l’épervier / Une année, les chenilles disparaissent.] Par quoi commence cette chaîne ?": "les feuilles~les éperviers",
   "[la feuille de chêne la chenille la mésange l’épervier / Une année, les chenilles disparaissent.] Que deviennent les feuilles ?": "Elles sont plus nombreuses.~Elles disparaissent aussitôt.",
   "[la feuille de chêne la chenille la mésange l’épervier / Une année, les chenilles disparaissent.] Qui n’a plus assez à manger ?": "les mésanges~les feuilles",
   "[la feuille de chêne la chenille la mésange l’épervier / Une année, les mésanges disparaissent.] Par quoi commence cette chaîne ?": "les feuilles~les éperviers",
   "[la feuille de chêne la chenille la mésange l’épervier / Une année, les mésanges disparaissent.] Que deviennent les chenilles ?": "Elles sont plus nombreuses.~Elles disparaissent aussitôt.",
   "[la feuille de chêne la chenille la mésange l’épervier / Une année, les mésanges disparaissent.] Qui n’a plus assez à manger ?": "les éperviers~les chenilles",
   "[l’algue le têtard la perche le héron / Une année, les perches disparaissent.] Par quoi commence cette chaîne ?": "les algues~les hérons",
   "[l’algue le têtard la perche le héron / Une année, les perches disparaissent.] Que deviennent les têtards ?": "Ils sont plus nombreux.~Ils disparaissent aussitôt.",
   "[l’algue le têtard la perche le héron / Une année, les perches disparaissent.] Qui n’a plus assez à manger ?": "les hérons~les têtards",
   "[l’algue le têtard la perche le héron / Une année, les têtards disparaissent.] Par quoi commence cette chaîne ?": "les algues~les hérons",
   "[l’algue le têtard la perche le héron / Une année, les têtards disparaissent.] Que deviennent les algues ?": "Elles sont plus nombreuses.~Elles disparaissent aussitôt.",
   "[l’algue le têtard la perche le héron / Une année, les têtards disparaissent.] Qui n’a plus assez à manger ?": "les perches~les algues",
   "[l’herbe le criquet la grenouille le héron / Une année, les grenouilles disparaissent.] Par quoi commence cette chaîne ?": "l’herbe~les hérons",
   "[l’herbe le criquet la grenouille le héron / Une année, les grenouilles disparaissent.] Que deviennent les criquets ?": "Ils sont plus nombreux.~Ils disparaissent aussitôt.",
   "[l’herbe le criquet la grenouille le héron / Une année, les grenouilles disparaissent.] Qui n’a plus assez à manger ?": "les hérons~les criquets"
  }
 },
 "G2-744": {
  "ask|Où est allée l’eau ?": {
   "L’eau de la flaque est partie…": "dans l’air~dans la mer/dans les tuyaux",
   "On appelle cela…": "l’évaporation~la glace/la pluie",
   "Quand la flaque sèche plus vite, c’est qu’il y a…": "du soleil et du vent~de la pluie/du froid et de l’ombre",
   "Vendredi, on ne voit plus d’eau : elle s’est…": "évaporée~gelée/salie"
  },
  "ask|Lis le tableau.": {
   "[jour lundi mardi mercredi jeudi vendredi longueur 100 cm 80 cm 60 cm 35 cm 0 cm] Chaque jour, la flaque est…": "plus petite~pareille/plus grande",
   "[jour lundi mardi mercredi jeudi vendredi longueur 100 cm 80 cm 60 cm 35 cm 0 cm] Quel jour mesure-t-elle 60 cm ?": "mercredi~jeudi/mardi",
   "[jour lundi mardi mercredi jeudi vendredi longueur 80 cm 65 cm 45 cm 20 cm 0 cm] Chaque jour, la flaque est…": "plus petite~pareille/plus grande",
   "[jour lundi mardi mercredi jeudi vendredi longueur 80 cm 65 cm 45 cm 20 cm 0 cm] Quel jour mesure-t-elle 45 cm ?": "mercredi~jeudi/mardi",
   "[jour lundi mardi mercredi jeudi vendredi longueur 85 cm 60 cm 40 cm 25 cm 0 cm] Chaque jour, la flaque est…": "plus petite~pareille/plus grande",
   "[jour lundi mardi mercredi jeudi vendredi longueur 85 cm 60 cm 40 cm 25 cm 0 cm] Quel jour mesure-t-elle 40 cm ?": "mercredi~jeudi/mardi",
   "[jour lundi mardi mercredi jeudi vendredi longueur 90 cm 70 cm 50 cm 30 cm 0 cm] Chaque jour, la flaque est…": "plus petite~pareille/plus grande",
   "[jour lundi mardi mercredi jeudi vendredi longueur 90 cm 70 cm 50 cm 30 cm 0 cm] Quel jour mesure-t-elle 50 cm ?": "mercredi~jeudi/mardi",
   "[jour lundi mardi mercredi jeudi vendredi longueur 95 cm 75 cm 55 cm 30 cm 0 cm] Chaque jour, la flaque est…": "plus petite~pareille/plus grande",
   "[jour lundi mardi mercredi jeudi vendredi longueur 95 cm 75 cm 55 cm 30 cm 0 cm] Quel jour mesure-t-elle 55 cm ?": "mercredi~jeudi/mardi"
  },
  "gap|Complète.": {
   "L’eau liquide passe dans l’___. Elle devient de la … d’eau.": "air",
   "L’eau liquide passe dans l’…. Elle devient de la ___ d’eau.": "vapeur",
   "On ne la voit pas : elle est ___. C’est l’….": "invisible",
   "On ne la voit pas : elle est …. C’est l’___.": "évaporation"
  },
  "ask|Voici ce qu’on observe. Coche.": {
   "[Lundi, Karim verse la même quantité d’eau dans deux récipients. Il en place un au soleil et l’autre à l’ombre.] Combien de choses change-t-on dans l’expérience ?": "une seule~au moins trois",
   "[Lundi, Karim verse la même quantité d’eau dans deux récipients. Il en place un au soleil et l’autre à l’ombre.] Où l’eau disparaît-elle le plus vite ?": "au soleil~à l’ombre",
   "[Lundi, Karim verse la même quantité d’eau dans deux récipients. Il en place un au soleil et l’autre à l’ombre.] Pourquoi met-on la même quantité d’eau ?": "pour comparer sans tricher~pour que l’eau soit plus propre",
   "[Lundi, Karim verse la même quantité d’eau dans deux récipients. Il en place un dans le vent et l’autre à l’abri du vent.] Combien de choses change-t-on dans l’expérience ?": "une seule~au moins trois",
   "[Lundi, Karim verse la même quantité d’eau dans deux récipients. Il en place un dans le vent et l’autre à l’abri du vent.] Où l’eau disparaît-elle le plus vite ?": "dans le vent~à l’abri du vent",
   "[Lundi, Karim verse la même quantité d’eau dans deux récipients. Il en place un dans le vent et l’autre à l’abri du vent.] Pourquoi met-on la même quantité d’eau ?": "pour comparer sans tricher~pour que l’eau soit plus propre",
   "[Lundi, Karim verse la même quantité d’eau dans deux récipients. Il en place un près du radiateur et l’autre dans le réfrigérateur.] Combien de choses change-t-on dans l’expérience ?": "une seule~au moins trois",
   "[Lundi, Karim verse la même quantité d’eau dans deux récipients. Il en place un près du radiateur et l’autre dans le réfrigérateur.] Où l’eau disparaît-elle le plus vite ?": "près du radiateur~dans le réfrigérateur",
   "[Lundi, Karim verse la même quantité d’eau dans deux récipients. Il en place un près du radiateur et l’autre dans le réfrigérateur.] Pourquoi met-on la même quantité d’eau ?": "pour comparer sans tricher~pour que l’eau soit plus propre",
   "[Lundi, Karim verse la même quantité d’eau dans deux verres. Il laisse le premier ouvert et pose un couvercle sur le deuxième.] Combien de choses change-t-on dans l’expérience ?": "une seule~au moins trois",
   "[Lundi, Karim verse la même quantité d’eau dans deux verres. Il laisse le premier ouvert et pose un couvercle sur le deuxième.] Où l’eau disparaît-elle le plus vite ?": "dans le verre ouvert~dans le verre fermé",
   "[Lundi, Karim verse la même quantité d’eau dans deux verres. Il laisse le premier ouvert et pose un couvercle sur le deuxième.] Pourquoi met-on la même quantité d’eau ?": "pour comparer sans tricher~pour que l’eau soit plus propre",
   "[Lundi, Karim verse la même quantité d’eau dans une assiette plate et dans un verre étroit.] Combien de choses change-t-on dans l’expérience ?": "une seule~au moins trois",
   "[Lundi, Karim verse la même quantité d’eau dans une assiette plate et dans un verre étroit.] Où l’eau disparaît-elle le plus vite ?": "dans l’assiette plate~dans le verre étroit",
   "[Lundi, Karim verse la même quantité d’eau dans une assiette plate et dans un verre étroit.] Pourquoi met-on la même quantité d’eau ?": "pour comparer sans tricher~pour que l’eau soit plus propre"
  }
 },
 "G2-745": {
  "ask|": {
   "L’eau du verre est claire. Peut-on la boire ?": "non, jamais~oui, elle est propre",
   "L’eau est encore un peu trouble. Que fait-on ?": "On la filtre une deuxième fois.~On ajoute de la terre.",
   "On filtre de l’eau très salée. Après, elle est…": "claire, mais encore salée~claire et sans sel",
   "On verse l’eau trop vite. Que se passe-t-il ?": "Elle est moins bien filtrée.~Elle devient plus propre.",
   "Où restent les petits grains de terre ?": "dans le sable et le coton~dans le verre du bas",
   "Pourquoi met-on le gravier tout en haut ?": "Il arrête d’abord les gros débris.~Il rend l’eau potable.",
   "Pourquoi ne boit-on pas cette eau ?": "Elle peut contenir des microbes.~Elle est trop froide.",
   "Que devient l’eau en traversant le filtre ?": "elle devient plus claire~elle devient plus salée",
   "Que retient le gravier ?": "les gros débris~le sel dissous"
  },
  "gap|Complète.": {
   "Le ___ retient les gros débris. Le … et le coton retiennent les petits grains.": "gravier",
   "Le … retient les gros débris. Le ___ et le coton retiennent les petits grains.": "sable",
   "L’eau devient limpide, mais elle n’est pas ___.": "potable"
  },
  "sort|On verse de l’eau avec…": {
   "de la terre": "le filtre le retient",
   "des brindilles": "le filtre le retient",
   "des cailloux": "le filtre le retient",
   "des feuilles mortes": "le filtre le retient",
   "des graines": "le filtre le retient",
   "du sable fin": "le filtre le retient",
   "du sel dissous": "il passe avec l’eau",
   "du sucre dissous": "il passe avec l’eau"
  }
 },
 "G2-747": {
  "ask|Coche la bonne réponse.": {
   "[choix bâtons voix la piscine la patinoire] La majorité, c’est…": "le plus grand nombre de voix~l’avis du maître ou de la maîtresse",
   "[choix bâtons voix la piscine la patinoire] Peut-on voter pour se moquer de quelqu’un ?": "non, jamais~oui, parfois",
   "[choix bâtons voix le handball le basket] La majorité, c’est…": "le plus grand nombre de voix~l’avis du maître ou de la maîtresse",
   "[choix bâtons voix le handball le basket] Les élèves qui ont perdu…": "gardent la parole~ne participent plus",
   "[choix bâtons voix le musée la ferme] Après le vote, on…": "respecte le résultat~recommence jusqu’à gagner",
   "[choix bâtons voix le musée la ferme] La majorité, c’est…": "le plus grand nombre de voix~l’avis du maître ou de la maîtresse",
   "[choix bâtons voix un potager une cabane] La majorité, c’est…": "le plus grand nombre de voix~l’avis du maître ou de la maîtresse",
   "[choix bâtons voix un potager une cabane] Pendant le vote, chacun…": "choisit librement~copie son voisin",
   "[choix bâtons voix un spectacle une exposition] Avant le vote, on…": "écoute les idées~compte les voix",
   "[choix bâtons voix un spectacle une exposition] La majorité, c’est…": "le plus grand nombre de voix~l’avis du maître ou de la maîtresse"
  },
  "tf|Vrai ou faux ?": {
   "Chaque voix compte autant.": "vrai",
   "Les élèves qui ont perdu n’ont plus le droit de parler.": "faux",
   "Le choix qui gagne doit plaire à tout le monde.": "faux",
   "On ne vote pas pour enlever un droit.": "vrai",
   "On peut voter pour exclure un élève.": "faux",
   "On peut voter à main levée ou en secret.": "vrai"
  },
  "pick|On ne vote pas sur ces choses. Coche trois cases.": {
   "la couleur de l’affiche": "non",
   "la sécurité": "oui",
   "le droit d’aller à l’école": "oui",
   "le droit d’être soigné": "oui",
   "le jeu du vendredi": "non",
   "le livre à lire": "non",
   "le nom du hamster": "non",
   "le respect de chacun": "oui"
  }
 },
 "G2-757": {
  "match|Relie chaque besoin au bon service.": {
   "changer un bac de tri #fr3-bacstri3": "le service des déchets",
   "demander un acte de naissance #fr3-acte": "le service de l’état civil",
   "déclarer une naissance #fr3-acte": "le service de l’état civil",
   "planter des arbres #fr3-parcville": "le service des parcs",
   "réparer le toit de la classe #fr3-toitreparer": "le service des écoles",
   "se marier #fr3-anneaux": "le service de l’état civil"
  },
  "ask|Coche la bonne réponse.": {
   "La mairie est ouverte…": "à tous les habitants~seulement aux élus",
   "L’acte de naissance dit…": "le nom et la date de naissance~l’adresse de l’école",
   "On parle à l’agent d’accueil…": "poliment~en disant « tu »",
   "Qui peut marier deux personnes ?": "le maire~le directeur de l’école",
   "Qui répare l’école élémentaire ?": "la commune~les parents d’élèves"
  },
  "sort|Coche le bon domaine.": {
   "Acheter des tables pour la classe": "l’école",
   "Changer un bac de tri cassé": "l’environnement",
   "Demander une copie d’acte de naissance": "l’état civil",
   "Déclarer une naissance": "l’état civil",
   "Inscrire un enfant à la cantine": "l’école",
   "Nettoyer la place après le marché": "l’environnement",
   "Planter des arbres au parc": "l’environnement",
   "Réparer le toit de l’école": "l’école",
   "Se marier": "l’état civil"
  },
  "gap|Complète.": {
   "Le ___ municipal décide des travaux de l’école.": "conseil",
   "Le ___ peut marier deux personnes.": "maire"
  }
 },
 "G2-832": {
  "cell|Quand cela se passe-t-il ? Coche.": {
   "La guerre commence. → 1337": "true",
   "La guerre commence. → 1429": "false",
   "La guerre commence. → 1453": "false",
   "La guerre finit. → 1337": "false",
   "La guerre finit. → 1429": "false",
   "La guerre finit. → 1453": "true",
   "Orléans est délivrée. → 1337": "false",
   "Orléans est délivrée. → 1429": "true",
   "Orléans est délivrée. → 1453": "false"
  },
  "ask|Coche la bonne réponse.": {
   "La guerre se passe…": "au Moyen Âge~dans l’Antiquité",
   "Que protègent les murs ?": "les villes~les champs",
   "Que veut le roi d’Angleterre ?": "la couronne de France~la couronne d’Espagne",
   "Quelle ville reste anglaise après la guerre ?": "Calais~Marseille",
   "Qui gagne à la fin ?": "le roi de France~le roi d’Angleterre"
  },
  "gap|Complète.": {
   "En 1415, les Français ___ à Azincourt.": "perdent",
   "Le roi d’___ veut la couronne de France.": "Angleterre",
   "À la fin, les Anglais gardent seulement ___.": "Calais"
  },
  "fill|Calcule.": {
   "de 1337 à 1453, il y a :": "116 ans"
  }
 },
 "G2-851": {
  "match|Relie la lampe à la situation.": {
   "la lampe de bureau #fr3-lampebureau": "J’éclaire bien mon cahier, sur la table.",
   "la lampe de poche #tools/flashlight": "J’éclaire un trou en la tenant à la main.",
   "la lampe frontale #fr3-lampefront": "Je cherche ma tente et je garde les mains libres.",
   "la veilleuse #fr3-veilleuse3": "Je veux une petite lumière douce pour dormir."
  },
  "ask|Coche la bonne réponse.": {
   "Pourquoi n’utilise-t-on pas une bougie sous la tente ?": "Elle peut mettre le feu.~Elle est trop lourde.",
   "Quelle lampe se porte sur la tête ?": "la lampe frontale~la lampe de bureau",
   "À quoi servent tous ces objets ?": "à s’éclairer~à se chauffer"
  },
  "ask|Lis le tableau.": {
   "[objet énergie avantage le sablier aucune silencieux la montre une pile se porte au poignet le minuteur un ressort il sonne] Lequel emporte-t-on partout ?": "la montre~le minuteur/le sablier",
   "[objet énergie avantage le sablier aucune silencieux la montre une pile se porte au poignet le minuteur un ressort il sonne] Lequel prévient avec un bruit ?": "le minuteur~la montre/le sablier",
   "[objet énergie avantage le sablier aucune silencieux la montre une pile se porte au poignet le minuteur un ressort il sonne] Quel objet n’a besoin ni de pile ni de ressort ?": "le sablier~la montre/le minuteur",
   "[objet énergie avantage le sablier aucune silencieux la montre une pile se porte au poignet le minuteur un ressort il sonne] Quelle énergie faut-il au minuteur ?": "un ressort~le vent/une pile",
   "[objet énergie avantage le sablier aucune silencieux la montre une pile se porte au poignet le minuteur un ressort il sonne] Quelle énergie faut-il à la montre ?": "une pile~le vent/un ressort"
  },
  "ask|": {
   "[corde A corde B corde C / matière poignées réglable prix corde A plastique oui non 3 € corde B coton oui oui 6 € corde C chanvre non non 4 € / Il nous faut la corde la moins chère.] Quelle corde convient ?": "corde A~corde B/corde C",
   "[corde A corde B corde C / matière poignées réglable prix corde A plastique oui non 3 € corde B coton oui oui 6 € corde C chanvre non non 4 € / Il nous faut une corde en chanvre, pour un spectacle.] Quelle corde convient ?": "corde C~corde A/corde B",
   "[corde A corde B corde C / matière poignées réglable prix corde A plastique oui non 3 € corde B coton oui oui 6 € corde C chanvre non non 4 € / Il nous faut une corde en coton, avec des poignées.] Quelle corde convient ?": "corde B~corde A/corde C",
   "[corde A corde B corde C / matière poignées réglable prix corde A plastique oui non 3 € corde B coton oui oui 6 € corde C chanvre non non 4 € / Il nous faut une corde réglable, pour des enfants de tailles différentes.] Quelle corde convient ?": "corde B~corde A/corde C",
   "[corde A corde B corde C / matière poignées réglable prix corde A plastique oui non 3 € corde B coton oui oui 6 € corde C chanvre non non 4 € / Il nous faut une corde à moins de 5 euros, avec des poignées.] Quelle corde convient ?": "corde A~corde B/corde C",
   "[objet énergie avantage le sablier aucune silencieux la montre une pile se porte au poignet le minuteur un ressort il sonne / Tu veux connaître l’heure dans la rue.] Quel objet choisis-tu ?": "la montre~le minuteur/le sablier",
   "[objet énergie avantage le sablier aucune silencieux la montre une pile se porte au poignet le minuteur un ressort il sonne / Tu veux cuire un œuf trois minutes et entendre la fin.] Quel objet choisis-tu ?": "le minuteur~la montre/le sablier",
   "[objet énergie avantage le sablier aucune silencieux la montre une pile se porte au poignet le minuteur un ressort il sonne / Tu veux entendre, depuis ta chambre, que le gâteau est cuit.] Quel objet choisis-tu ?": "le minuteur~la montre/le sablier",
   "[objet énergie avantage le sablier aucune silencieux la montre une pile se porte au poignet le minuteur un ressort il sonne / Tu veux jouer des parties de deux minutes, sans bruit et sans pile.] Quel objet choisis-tu ?": "le sablier~la montre/le minuteur",
   "[objet énergie avantage le sablier aucune silencieux la montre une pile se porte au poignet le minuteur un ressort il sonne / Tu veux ne pas rater l’heure du bus.] Quel objet choisis-tu ?": "la montre~le minuteur/le sablier"
  }
 },
 "G2-886": {
  "match|Relie l’action à ses effets.": {
   "Construire une route": "Les secours arrivent plus vite.¦Les trajets sont plus rapides.",
   "Creuser une mare": "La classe peut observer la vie de l’eau.¦Les grenouilles et les libellules reviennent.",
   "Planter une haie": "Il y a de l’ombre et moins de vent.¦Les oiseaux trouvent un abri.",
   "Éclairer la rue la nuit": "Les piétons voient mieux.¦On marche en sécurité."
  },
  "ask|": {
   "La haie est coupée. Que perdent les oiseaux ?": "leur abri~leur mare",
   "La mare est rebouchée. Que deviennent les grenouilles ?": "Elles n’ont plus où pondre.~Elles pondent dans l’herbe sèche.",
   "Une route neuve est utile, mais…": "les animaux ne peuvent plus passer~le trajet devient plus long"
  },
  "sort|Effet positif ou négatif ?": {
   "Construire une route : les animaux sont coupés de leur milieu.": "négatif (−)",
   "Construire une route : les secours arrivent plus vite.": "positif (+)",
   "Construire une route : les trajets sont plus rapides.": "positif (+)",
   "Creuser une mare : il faut une barrière pour les petits.": "négatif (−)",
   "Creuser une mare : la classe peut observer la vie de l’eau.": "positif (+)",
   "Creuser une mare : les grenouilles et les libellules reviennent.": "positif (+)",
   "Planter une haie : il y a de l’ombre et moins de vent.": "positif (+)",
   "Planter une haie : il y a moins de place dans le champ.": "négatif (−)",
   "Planter une haie : les oiseaux trouvent un abri.": "positif (+)",
   "Éclairer la rue la nuit : les chauves-souris et les insectes sont gênés.": "négatif (−)",
   "Éclairer la rue la nuit : les piétons voient mieux.": "positif (+)",
   "Éclairer la rue la nuit : on marche en sécurité.": "positif (+)"
  },
  "ask|Trouve la solution.": {
   "La lumière gêne les chauves-souris. On peut…": "éteindre une partie de la nuit~mettre des lampes plus fortes",
   "Les crapauds traversent la route au printemps. On construit…": "un petit tunnel sous la route~une route plus large",
   "On a besoin de bois et la forêt doit vivre. On peut…": "replanter et laisser de vieux arbres~couper d’abord les vieux arbres"
  },
  "fill|Trouve deux effets.": {
   "un effet négatif :": "des crapauds sont écrasés¦du bruit et du danger dans le village¦les cerfs et les chevreuils ne peuvent plus traverser¦les oiseaux perdent leur abri¦l’eau sale coule dans la rivière",
   "un effet positif :": "trajets plus rapides, secours plus rapides"
  }
 },
 "G2-917": {
  "match|Relie chaque conseil à son exemple.": {
   "Je dors.": "Je me couche tôt la veille",
   "Je me concentre.": "J’éteins la musique et la télévision",
   "Je me teste.": "Je cache la leçon et je la récite",
   "J’espace mes révisions.": "Je révise un peu lundi, mercredi et samedi",
   "J’explique.": "Je raconte la leçon à quelqu’un"
  },
  "ask|Demain, dictée de mots ! Coche.": {
   "Comment vérifies-tu que tu connais les mots ?": "Je les écris sans regarder.~Je les relis dix fois.",
   "Que fais-tu d’abord ?": "Je lis les mots, puis je les cache.~Je demande la dictée tout de suite.",
   "Tu as cinq jours. Que fais-tu ?": "Je révise un peu chaque jour.~Je fais tout le dernier soir.",
   "Tu te trompes sur un mot. Que fais-tu ?": "Je le corrige et je recommence.~Je l’oublie, ce n’est pas grave."
  },
  "ask|": {
   "Pourquoi ont-ils tous dix mots ?": "pour comparer les méthodes~pour finir plus vite",
   "Quatre élèves, est-ce assez pour être sûr ?": "non, il faut recommencer avec plus d’élèves~oui, un seul essai suffit",
   "Quelle méthode a le mieux marché ici ?": "se tester~relire"
  },
  "pick|Quels conseils donnes-tu à un camarade ?": {
   "Allume la télévision pour réviser.": "non",
   "Arrête-toi dès que tu te trompes.": "non",
   "Dors bien la veille.": "oui",
   "Explique la leçon à quelqu’un.": "oui",
   "Relis tout la veille à minuit.": "non",
   "Reviens plusieurs jours.": "oui",
   "Teste-toi sans regarder.": "oui"
  }
 },
 "G3-023": {
  "ask|Coche la bonne réponse.": {
   "Quand j’expire, ma poitrine…": "se dégonfle~se gonfle",
   "Quand j’inspire, ma poitrine…": "se gonfle~se dégonfle",
   "Sur le dessin 1, l’air…": "entre~sort",
   "Sur le dessin 2, l’air…": "sort~entre"
  },
  "ask|Lis les deux lignes.": {
   "Deux minutes après l’effort, les deux nombres…": "redescendent~montent encore",
   "Quand la respiration augmente, le pouls…": "augmente aussi~diminue",
   "Que transporte le sang vers les muscles ?": "du dioxygène et de la nourriture~de l’air froid"
  }
 },
 "G3-037": {
  "ask|Coche la bonne réponse.": {
   "Où est le bureau de la présidence ?": "au palais de l’Élysée, à Paris~à l’Assemblée nationale",
   "Pour combien de temps ?": "pour cinq ans~pour dix ans",
   "Quel est le rôle de la présidence ?": "représenter la France~voter les lois",
   "Qui peut être à la tête de l’État ?": "une femme ou un homme~seulement un homme",
   "Qui élit la présidente ou le président ?": "les citoyennes et citoyens de 18 ans et plus~les députés"
  },
  "cell|La fiche de la fonction": {
   "durée → réponse": "cinq ans",
   "lieu de travail → réponse": "le palais de l’Élysée, à Paris",
   "nomme → réponse": "le Premier ministre ou la Première ministre",
   "qui vote ? → réponse": "les citoyennes et citoyens de 18 ans et plus"
  },
  "tf|Vrai ou faux ?": {
   "Cette fonction dure toute la vie.": "faux",
   "La présidente ou le président choisit qui vient après.": "faux",
   "La présidente ou le président doit respecter la Constitution.": "vrai",
   "On vote en secret.": "vrai",
   "Un enfant de 8 ans peut voter à cette élection.": "faux",
   "Une femme peut être présidente.": "vrai"
  },
  "cell|Coche ce qui est vrai.": {
   "la couronne passe au fils → la présidente ou le président": "false",
   "la couronne passe au fils → un roi au Moyen Âge": "true",
   "le pouvoir jusqu’à la mort → la présidente ou le président": "false",
   "le pouvoir jusqu’à la mort → un roi au Moyen Âge": "true",
   "le pouvoir pour cinq ans → la présidente ou le président": "true",
   "le pouvoir pour cinq ans → un roi au Moyen Âge": "false",
   "une élection par tout le pays → la présidente ou le président": "true",
   "une élection par tout le pays → un roi au Moyen Âge": "false"
  }
 },
 "G3-038": {
  "match|Relie chaque moyen à son usage.": {
   "la justice #fr3-balancejust": "régler les disputes",
   "la monnaie #fr3-francacheval": "acheter partout avec les mêmes pièces",
   "les officiers #fr3-officierroi": "faire obéir au roi, loin de Paris",
   "l’armée #fr3-armeeroi": "défendre le royaume",
   "l’impôt #fr3-coffreimpot": "payer les soldats et les officiers"
  },
  "ask|Coche la bonne réponse.": {
   "Le roi rend la justice, cela veut dire…": "il juge~il fait la guerre",
   "Les officiers du roi…": "le représentent dans les régions~gardent ses chevaux",
   "L’armée permanente, c’est une armée…": "toute l’année~seulement pendant la guerre",
   "L’impôt, c’est…": "de l’argent pour le royaume~une terre donnée par le roi",
   "Sur les pièces du roi, on voit…": "le roi ou ses fleurs de lys~un aigle romain"
  },
  "sort|Quel moyen le roi utilise-t-il ?": {
   "Chaque famille verse de l’argent.": "l’impôt",
   "Des soldats gardent la frontière.": "l’armée",
   "Deux voisins se disputent un champ.": "la justice",
   "On défend une ville.": "l’armée",
   "On remplit le coffre du royaume.": "l’impôt",
   "Un voleur est jugé.": "la justice"
  },
  "cell|Hier et aujourd’hui : complète.": {
   "décide / les députées et les députés → le roi au Moyen Âge": "le roi",
   "juge / le roi et ses officiers → aujourd’hui en France": "les juges",
   "monnaie / le franc → aujourd’hui en France": "l’euro"
  }
 },
 "G3-042": {
  "ask|Coche la bonne réponse.": {
   "Le mont Blanc se trouve…": "dans les Alpes~dans les Pyrénées",
   "Le plus haut sommet de France est…": "le mont Blanc~le puy de Sancy",
   "Les Alpes touchent…": "l’Italie et la Suisse~l’Espagne et la Belgique",
   "Les Pyrénées sont à la frontière avec…": "l’Espagne~la Belgique",
   "Un massif, c’est…": "un groupe de montagnes~une seule montagne"
  },
  "ask|": {
   "Quel massif est au milieu du pays ?": "le Massif central~le Jura/les Vosges",
   "Quel massif est entouré par la mer ?": "la montagne corse~les Alpes/les Vosges",
   "Quel massif est près de l’Allemagne ?": "les Vosges~la montagne corse/les Pyrénées",
   "Quel massif est à la frontière suisse ?": "le Jura~le Massif central/les Pyrénées"
  },
  "fill|Calcule.": {
   "différence entre le mont Blanc et le mont Cinto :": "2 101 m",
   "différence entre le mont Blanc et le piton des Neiges :": "1 736 m",
   "différence entre le mont Blanc et le puy de Sancy :": "2 922 m",
   "différence entre le mont Cinto et le puy de Sancy :": "821 m",
   "différence entre le piton des Neiges et le puy de Sancy :": "1 186 m"
  },
  "sort|Quelle forme ? Coche.": {
   "Le Massif central": "arrondis",
   "Les Alpes": "pointus",
   "Les Pyrénées": "pointus",
   "Les Vosges": "arrondis"
  }
 },
 "G3-118": {
  "art|Trace la surface de l’eau avec ta règle, puis colorie l’eau.": {
   "#fr3-niv0vide": "surface horizontale",
   "#fr3-niv155vide": "surface horizontale",
   "#fr3-niv180vide": "surface horizontale",
   "#fr3-niv25vide": "surface horizontale",
   "#fr3-niv40vide": "surface horizontale",
   "#fr3-niv60vide": "surface horizontale",
   "#fr3-niv90vide": "surface horizontale",
   "#fr3-nivm155vide": "surface horizontale",
   "#fr3-nivm25vide": "surface horizontale",
   "#fr3-nivm40vide": "surface horizontale",
   "#fr3-nivm60vide": "surface horizontale",
   "#fr3-nivm90vide": "surface horizontale"
  },
  "ask|Qu’est-ce que tu remarques ?": {
   "Au repos, la surface de l’eau est…": "parallèle à la table¦toujours horizontale~parallèle au fond de la bouteille"
  },
  "tf|Vrai ou faux ?": {
   "Il faut une bouteille remplie jusqu’en haut.": "faux",
   "La bouteille d’eau couchée sert de niveau, comme l’outil du maçon.": "vrai",
   "Si l’étagère penche, l’eau va du côté le plus haut.": "faux",
   "La surface de l’eau reste horizontale, même si l’étagère penche.": "vrai",
   "La surface de l’eau suit le fond de la bouteille.": "faux",
   "Si l’eau est plus haute d’un côté de la bouteille, l’étagère penche.": "vrai",
   "Si l’étagère est droite, l’eau a la même hauteur partout.": "vrai",
   "Une bouteille vide marche aussi bien.": "faux"
  }
 },
 "G3-119": {
  "fill|Complète la fiche.": {
   "[La coccinelle à sept points mesure 5 à 8 millimètres. Elle vit dans les jardins et les champs. Elle mange des pucerons. La femelle pond de petits œufs jaunes. Elle a sept points noirs sur ses ailes rouges. En hiver, elle dort sous l’écorce ou les feuilles.] Milieu de vie :": "jardins et champs",
   "[La coccinelle à sept points mesure 5 à 8 millimètres. Elle vit dans les jardins et les champs. Elle mange des pucerons. La femelle pond de petits œufs jaunes. Elle a sept points noirs sur ses ailes rouges. En hiver, elle dort sous l’écorce ou les feuilles.] Nourriture :": "des pucerons",
   "[La coccinelle à sept points mesure 5 à 8 millimètres. Elle vit dans les jardins et les champs. Elle mange des pucerons. La femelle pond de petits œufs jaunes. Elle a sept points noirs sur ses ailes rouges. En hiver, elle dort sous l’écorce ou les feuilles.] Signe particulier :": "sept points noirs",
   "[La coccinelle à sept points mesure 5 à 8 millimètres. Elle vit dans les jardins et les champs. Elle mange des pucerons. La femelle pond de petits œufs jaunes. Elle a sept points noirs sur ses ailes rouges. En hiver, elle dort sous l’écorce ou les feuilles.] Taille :": "5 à 8 mm",
   "[La coquille de l’escargot de Bourgogne mesure 4 à 5 centimètres. Il vit dans les haies et les bois. Il mange des feuilles. Il pond environ quarante œufs dans la terre. Son corps mou se cache dans une coquille. Il dort tout l’hiver.] Milieu de vie :": "haies et bois",
   "[La coquille de l’escargot de Bourgogne mesure 4 à 5 centimètres. Il vit dans les haies et les bois. Il mange des feuilles. Il pond environ quarante œufs dans la terre. Son corps mou se cache dans une coquille. Il dort tout l’hiver.] Nourriture :": "des feuilles",
   "[La coquille de l’escargot de Bourgogne mesure 4 à 5 centimètres. Il vit dans les haies et les bois. Il mange des feuilles. Il pond environ quarante œufs dans la terre. Son corps mou se cache dans une coquille. Il dort tout l’hiver.] Signe particulier :": "une coquille",
   "[La coquille de l’escargot de Bourgogne mesure 4 à 5 centimètres. Il vit dans les haies et les bois. Il mange des feuilles. Il pond environ quarante œufs dans la terre. Son corps mou se cache dans une coquille. Il dort tout l’hiver.] Taille :": "4 à 5 cm",
   "[La mésange charbonnière mesure 14 centimètres. Elle vit dans les bois et les jardins. Elle mange des insectes, surtout des chenilles, et des graines. La femelle pond six à douze œufs dans un trou. Son ventre jaune porte une bande noire. En hiver, elle reste ch] Milieu de vie :": "bois et jardins",
   "[La mésange charbonnière mesure 14 centimètres. Elle vit dans les bois et les jardins. Elle mange des insectes, surtout des chenilles, et des graines. La femelle pond six à douze œufs dans un trou. Son ventre jaune porte une bande noire. En hiver, elle reste ch] Nourriture :": "insectes et graines",
   "[La mésange charbonnière mesure 14 centimètres. Elle vit dans les bois et les jardins. Elle mange des insectes, surtout des chenilles, et des graines. La femelle pond six à douze œufs dans un trou. Son ventre jaune porte une bande noire. En hiver, elle reste ch] Reproduction :": "six à douze œufs",
   "[La mésange charbonnière mesure 14 centimètres. Elle vit dans les bois et les jardins. Elle mange des insectes, surtout des chenilles, et des graines. La femelle pond six à douze œufs dans un trou. Son ventre jaune porte une bande noire. En hiver, elle reste ch] Taille :": "14 cm",
   "[Le hérisson mesure 20 à 30 centimètres. Il vit dans les jardins et les haies. La nuit, il cherche des insectes, des vers et des limaces. La femelle a quatre à sept petits. Son dos est couvert de piquants. Il dort tout l’hiver.] Milieu de vie :": "jardins et haies",
   "[Le hérisson mesure 20 à 30 centimètres. Il vit dans les jardins et les haies. La nuit, il cherche des insectes, des vers et des limaces. La femelle a quatre à sept petits. Son dos est couvert de piquants. Il dort tout l’hiver.] Nourriture :": "insectes, vers et limaces",
   "[Le hérisson mesure 20 à 30 centimètres. Il vit dans les jardins et les haies. La nuit, il cherche des insectes, des vers et des limaces. La femelle a quatre à sept petits. Son dos est couvert de piquants. Il dort tout l’hiver.] Signe particulier :": "des piquants",
   "[Le hérisson mesure 20 à 30 centimètres. Il vit dans les jardins et les haies. La nuit, il cherche des insectes, des vers et des limaces. La femelle a quatre à sept petits. Son dos est couvert de piquants. Il dort tout l’hiver.] Taille :": "20 à 30 cm",
   "[L’écureuil roux mesure 20 à 25 centimètres, sans la queue. Il vit dans les forêts et les parcs. Il mange des noisettes et des graines. La femelle a trois à cinq petits. Il a une longue queue touffue. En hiver, il reste actif.] Milieu de vie :": "forêts et parcs",
   "[L’écureuil roux mesure 20 à 25 centimètres, sans la queue. Il vit dans les forêts et les parcs. Il mange des noisettes et des graines. La femelle a trois à cinq petits. Il a une longue queue touffue. En hiver, il reste actif.] Reproduction :": "trois à cinq petits",
   "[L’écureuil roux mesure 20 à 25 centimètres, sans la queue. Il vit dans les forêts et les parcs. Il mange des noisettes et des graines. La femelle a trois à cinq petits. Il a une longue queue touffue. En hiver, il reste actif.] Signe particulier :": "queue touffue",
   "[L’écureuil roux mesure 20 à 25 centimètres, sans la queue. Il vit dans les forêts et les parcs. Il mange des noisettes et des graines. La femelle a trois à cinq petits. Il a une longue queue touffue. En hiver, il reste actif.] Taille :": "20 à 25 cm"
  },
  "ask|": {
   "[La coccinelle à sept points mesure 5 à 8 millimètres. Elle vit dans les jardins et les champs. Elle mange des pucerons. La femelle pond de petits œufs jaunes. Elle a sept points noirs sur ses ailes rouges. En hiver, elle dort sous l’écorce ou les feuilles.] En hiver, que se passe-t-il ?": "Elle dort.~Elle part en Afrique.",
   "[La coquille de l’escargot de Bourgogne mesure 4 à 5 centimètres. Il vit dans les haies et les bois. Il mange des feuilles. Il pond environ quarante œufs dans la terre. Son corps mou se cache dans une coquille. Il dort tout l’hiver.] En hiver, que se passe-t-il ?": "Il dort.~Il part en Afrique.",
   "[La mésange charbonnière mesure 14 centimètres. Elle vit dans les bois et les jardins. Elle mange des insectes, surtout des chenilles, et des graines. La femelle pond six à douze œufs dans un trou. Son ventre jaune porte une bande noire. En hiver, elle reste ch] En hiver, que se passe-t-il ?": "Elle reste chez nous.~Elle part en Afrique.",
   "[Le hérisson mesure 20 à 30 centimètres. Il vit dans les jardins et les haies. La nuit, il cherche des insectes, des vers et des limaces. La femelle a quatre à sept petits. Son dos est couvert de piquants. Il dort tout l’hiver.] En hiver, que se passe-t-il ?": "Il dort.~Il part en Afrique.",
   "[L’écureuil roux mesure 20 à 25 centimètres, sans la queue. Il vit dans les forêts et les parcs. Il mange des noisettes et des graines. La femelle a trois à cinq petits. Il a une longue queue touffue. En hiver, il reste actif.] En hiver, que se passe-t-il ?": "Il reste actif.~Il dort."
  },
  "cell|Complète la fiche.": {
   "[La coccinelle à sept points] En hiver → ce que dit le texte": "elle dort",
   "[La coccinelle à sept points] Milieu de vie → ce que dit le texte": "jardins et champs",
   "[La coccinelle à sept points] Nom → ce que dit le texte": "la coccinelle à sept points",
   "[La coccinelle à sept points] Nourriture → ce que dit le texte": "des pucerons",
   "[La coccinelle à sept points] Reproduction → ce que dit le texte": "des œufs jaunes",
   "[La coccinelle à sept points] Signe particulier → ce que dit le texte": "sept points noirs",
   "[La coccinelle à sept points] Taille → ce que dit le texte": "5 à 8 mm",
   "[La mésange charbonnière] En hiver → ce que dit le texte": "elle reste",
   "[La mésange charbonnière] Milieu de vie → ce que dit le texte": "bois et jardins",
   "[La mésange charbonnière] Nom → ce que dit le texte": "la mésange charbonnière",
   "[La mésange charbonnière] Nourriture → ce que dit le texte": "insectes et graines",
   "[La mésange charbonnière] Reproduction → ce que dit le texte": "six à douze œufs",
   "[La mésange charbonnière] Signe particulier → ce que dit le texte": "une bande noire",
   "[La mésange charbonnière] Taille → ce que dit le texte": "14 cm",
   "[Le hérisson] En hiver → ce que dit le texte": "il dort",
   "[Le hérisson] Milieu de vie → ce que dit le texte": "jardins et haies",
   "[Le hérisson] Nom → ce que dit le texte": "le hérisson",
   "[Le hérisson] Nourriture → ce que dit le texte": "insectes, vers et limaces",
   "[Le hérisson] Reproduction → ce que dit le texte": "quatre à sept petits",
   "[Le hérisson] Signe particulier → ce que dit le texte": "des piquants",
   "[Le hérisson] Taille → ce que dit le texte": "20 à 30 cm",
   "[L’escargot de Bourgogne] En hiver → ce que dit le texte": "il dort",
   "[L’escargot de Bourgogne] Milieu de vie → ce que dit le texte": "haies et bois",
   "[L’escargot de Bourgogne] Nom → ce que dit le texte": "l’escargot de Bourgogne",
   "[L’escargot de Bourgogne] Nourriture → ce que dit le texte": "des feuilles",
   "[L’escargot de Bourgogne] Reproduction → ce que dit le texte": "environ quarante œufs",
   "[L’escargot de Bourgogne] Signe particulier → ce que dit le texte": "une coquille",
   "[L’escargot de Bourgogne] Taille → ce que dit le texte": "4 à 5 cm",
   "[L’écureuil roux] En hiver → ce que dit le texte": "il reste actif",
   "[L’écureuil roux] Milieu de vie → ce que dit le texte": "forêts et parcs",
   "[L’écureuil roux] Nom → ce que dit le texte": "l’écureuil roux",
   "[L’écureuil roux] Nourriture → ce que dit le texte": "noisettes et graines",
   "[L’écureuil roux] Reproduction → ce que dit le texte": "trois à cinq petits",
   "[L’écureuil roux] Signe particulier → ce que dit le texte": "queue touffue",
   "[L’écureuil roux] Taille → ce que dit le texte": "20 à 25 cm"
  }
 },
 "G3-120": {
  "sort|Coche ce que tu vois sur le corps.": {
   "la chauve-souris #forest creatures/bat": "des poils",
   "la mésange #talgoxe": "des plumes",
   "la souris #forest creatures/mouse": "des poils",
   "le chat #animals/cat": "des poils",
   "le héron #fr3-heroncendre": "des plumes",
   "le renard #forest creatures/fox": "des poils",
   "l’escargot #insects and bugs/snail": "une coquille",
   "l’hirondelle #birds 2/swallow": "des plumes"
  },
  "ask|Coche la bonne réponse.": {
   "Combien de pattes a l’araignée ?": "huit~quatre/six",
   "La mésange, le chat et la truite ont…": "un squelette~huit pattes/une coquille",
   "Le chat et la souris ont…": "des poils~des plumes/six pattes",
   "Les oiseaux ont tous…": "des plumes~des poils/une coquille",
   "L’abeille et la fourmi ont…": "six pattes~des plumes/une coquille",
   "L’animal qui a des plumes a aussi…": "un squelette intérieur~huit pattes/une coquille",
   "L’animal qui a des poils a aussi…": "un squelette intérieur~des plumes/six pattes",
   "Tous les animaux de la page ont…": "des yeux et une bouche~des plumes/une coquille"
  },
  "ask|": {
   "La chauve-souris vole. Est-ce un oiseau ?": "Non, elle a des poils.~Oui, elle a des ailes."
  }
 },
 "G3-121": {
  "sort|Compte les pattes.": {
   "la fourmi #fr3-fourmi6": "6 pattes",
   "la limace #fr3-limacebr": "0 patte",
   "le collembole #fr3-collembole": "6 pattes",
   "le scarabée #fr3-scarabee6": "6 pattes",
   "le ver de terre #fr3-verdeterre": "0 patte",
   "l’araignée #fr3-araignee8": "8 pattes"
  },
  "ask|Coche la bonne réponse.": {
   "Après l’observation, que fait-on des animaux ?": "On les remet en place.~On les garde dans une boîte.",
   "Où vivent ces petits animaux ?": "dans la terre et sous les feuilles~en haut des arbres",
   "Que fait le ver de terre ?": "Il creuse des galeries.~Il tisse une toile.",
   "Un animal à six pattes est souvent…": "un insecte~une araignée"
  },
  "letters|Écris la lettre du groupe.": {
   "araignée #fr3-araignee8": "C",
   "cloporte #fr2-z-cloporte": "D",
   "fourmi #fr3-fourmi6": "B",
   "iule #fr3-iule": "E",
   "limace #fr3-limacebr": "A",
   "lithobie #fr3-lithobie": "E",
   "scarabée #fr3-scarabee6": "B",
   "ver de terre #fr3-verdeterre": "A"
  },
  "ask|": {
   "La lithobie a beaucoup de pattes. C’est…": "un mille-pattes~une araignée",
   "Le cloporte est-il un insecte ?": "non, il a quatorze pattes~oui, il a six pattes",
   "Pourquoi regarde-t-on les pattes ?": "pour ranger les animaux~pour savoir leur âge"
  },
  "ask|Observe et coche.": {
   "Où garde-t-on le bocal ?": "à l’ombre, un peu humide~au soleil, tout sec",
   "Où sont passées les feuilles ?": "Les vers les ont tirées dans la terre.~Elles se sont envolées.",
   "Que sont devenues les couches ?": "Elles sont mélangées.~Elles sont plus épaisses.",
   "À quoi servent les galeries ?": "à laisser passer l’air et l’eau~à garder le sol tout sec"
  }
 },
 "G3-122": {
  "sort|Coche.": {
   "la chauve-souris #forest creatures/bat": "vole",
   "la libellule #insects and bugs/dragonfly": "vole",
   "la perche #abborre": "nage",
   "la truite #fr3-truite": "nage",
   "le blaireau #forest creatures/badger": "marche",
   "le brochet #gadda": "nage",
   "le chat #animals/cat": "marche",
   "le faon #forest creatures/deer": "marche",
   "le hérisson #forest creatures/hedgehog": "marche",
   "le papillon #insects and bugs/butterfly": "vole",
   "le renard #forest creatures/fox": "marche",
   "l’hirondelle #birds 2/swallow": "vole"
  },
  "ask|": {
   "Avec quoi la truite nage-t-elle ?": "avec ses nageoires~avec ses écailles",
   "Avec quoi le chat court-il ?": "avec ses pattes~avec sa queue",
   "Avec quoi l’hirondelle vole-t-elle ?": "avec ses ailes~avec ses pattes",
   "La chauve-souris a des…": "ailes~plumes"
  },
  "sort|Comment l’animal se déplace-t-il le plus souvent ?": {
   "la chauve-souris #forest creatures/bat": "vole",
   "la couleuvre #zoo animals/snake": "rampe",
   "la libellule #insects and bugs/dragonfly": "vole",
   "la limace #fr3-limacebr": "rampe",
   "la perche #abborre": "nage",
   "la truite #fr3-truite": "nage",
   "le blaireau #forest creatures/badger": "marche",
   "le brochet #gadda": "nage",
   "le chat #animals/cat": "marche",
   "le criquet #fr3-criquet": "saute",
   "le faon #forest creatures/deer": "marche",
   "le hérisson #forest creatures/hedgehog": "marche",
   "le kangourou #zoo animals/kangaroo": "saute",
   "le lapin #forest creatures/rabbit": "saute",
   "le papillon #insects and bugs/butterfly": "vole",
   "le renard #forest creatures/fox": "marche",
   "le ver de terre #fr3-verdeterre": "rampe",
   "l’escargot #insects and bugs/snail": "rampe",
   "l’hirondelle #birds 2/swallow": "vole"
  },
  "gap|Complète.": {
   "Le lapin pousse le ___ avec ses longues pattes arrière.": "sol",
   "L’oiseau pousse l’___ avec ses ailes. Le poisson pousse l’… avec sa queue.": "air",
   "L’oiseau pousse l’… avec ses ailes. Le poisson pousse l’___ avec sa queue.": "eau"
  },
  "fill|Que fait-elle ? Complète.": {
   "[La cane se déplace de plusieurs façons. Ses pattes palmées poussent beaucoup d’eau.] dans l’air, avec ses ailes :": "elle vole",
   "[La cane se déplace de plusieurs façons. Ses pattes palmées poussent beaucoup d’eau.] sur le sol, avec ses pattes :": "elle marche",
   "[La cane se déplace de plusieurs façons. Ses pattes palmées poussent beaucoup d’eau.] sur l’eau, avec ses pattes palmées :": "elle nage",
   "[La grenouille se déplace de plusieurs façons. Ses longues pattes arrière se plient, puis se tendent très vite.] dans l’eau, avec ses pattes palmées :": "elle nage",
   "[La grenouille se déplace de plusieurs façons. Ses longues pattes arrière se plient, puis se tendent très vite.] sur le sol, avec ses longues pattes :": "elle saute"
  },
  "ask|Pousser pour avancer": {
   "Pour avancer, le nageur pousse l’eau…": "vers l’arrière~vers l’avant",
   "Pourquoi le lapin saute-t-il loin ?": "Il a de longues pattes arrière.~Il a de longues oreilles.",
   "À quoi servent des pattes palmées ?": "à pousser plus d’eau~à courir plus vite"
  },
  "fill|Que fait-il ? Complète.": {
   "[Le criquet se déplace de plusieurs façons. Ses longues pattes arrière se plient, puis se tendent très vite.] dans l’air, avec ses ailes :": "il vole",
   "[Le criquet se déplace de plusieurs façons. Ses longues pattes arrière se plient, puis se tendent très vite.] dans l’herbe, avec ses longues pattes :": "il saute",
   "[Le criquet se déplace de plusieurs façons. Ses longues pattes arrière se plient, puis se tendent très vite.] sur une tige, avec ses petites pattes :": "il marche",
   "[Le scarabée se déplace de plusieurs façons. Il déplie ses ailes cachées et pousse l’air.] dans l’air, avec ses ailes :": "il vole",
   "[Le scarabée se déplace de plusieurs façons. Il déplie ses ailes cachées et pousse l’air.] sur la terre, avec ses six pattes :": "il marche"
  }
 },
 "G3-123": {
  "ask|Coche la bonne réponse.": {
   "Quand je plie le bras, le biceps est…": "gros et dur~long et mou",
   "Quand je tire la ficelle rouge, le bras…": "se plie~se tend",
   "Que fait un muscle qui se contracte ?": "Il raccourcit.~Il s’allonge.",
   "Que peut faire un muscle ?": "tirer~pousser",
   "Que représente l’attache ?": "le coude~l’épaule",
   "Que représentent les bandes de carton ?": "les os~les muscles",
   "Que représentent les ficelles ?": "les muscles~les os",
   "Quel muscle se contracte sur le dessin 1 ?": "le biceps~le triceps",
   "Quel muscle se contracte sur le dessin 2 ?": "le triceps~le biceps"
  },
  "gap|Complète.": {
   "Le ___ attache le muscle à l’os.": "tendon",
   "Pour plier le bras, le ___ se contracte et le triceps se relâche.": "biceps",
   "Pour tendre le bras, le ___ se contracte et le biceps se relâche.": "triceps"
  }
 },
 "G3-124": {
  "ask|Coche la bonne réponse.": {
   "Après, il y a…": "autant d’eau qu’avant~moins d’eau qu’avant/plus d’eau qu’avant",
   "Qu’est-ce qui a changé ?": "la forme de l’eau~la couleur de l’eau/la quantité d’eau"
  },
  "ask|Et maintenant ?": {
   "Léa ajoute un verre d’eau. Il y a…": "plus d’eau~autant d’eau/moins d’eau",
   "Léa boit une gorgée. Il y a…": "moins d’eau~autant d’eau/plus d’eau",
   "Léa remet l’eau dans le premier verre. Il y a…": "autant d’eau~moins d’eau/plus d’eau",
   "Léa renverse un peu d’eau. Il y a…": "moins d’eau~autant d’eau/plus d’eau",
   "Léa verse l’eau dans une tasse. Il y a…": "autant d’eau~moins d’eau/plus d’eau"
  },
  "gap|Complète.": {
   "On verse l’eau dans un autre verre, sans rien ___ ni enlever. Il y a donc … d’eau.": "ajouter",
   "On verse l’eau dans un autre verre, sans rien … ni enlever. Il y a donc ___ d’eau.": "autant"
  },
  "ask|": {
   "1 litre et demi, c’est…": "150 cL~105 cL/15 cL",
   "1 litre, c’est…": "100 cL~1 000 cL/10 cL",
   "Dans une bouteille de 1 L, combien de verres de 20 cL ?": "5 verres~2 verres/20 verres",
   "Deux bouteilles d’un demi-litre font…": "1 L~2 L/4 L",
   "Il reste 25 cL dans une bouteille de 1 L. On a bu…": "75 cL~125 cL/25 cL",
   "Un demi-litre, c’est…": "50 cL~5 cL/500 cL"
  }
 },
 "G3-125": {
  "ask|Coche la bonne réponse.": {
   "Le sable est tout en bas. Que fais-tu ?": "Je retourne le sablier.~Je secoue le sablier.",
   "Que faut-il pour connaître sa durée en secondes ?": "un chronomètre~une balance",
   "Quel sable choisis-tu ?": "du sable fin et sec~du sable mouillé",
   "Qui perce les bouchons ?": "l’adulte~un élève, avec des ciseaux",
   "À quoi sert le sablier ?": "à mesurer une durée~à peser le sable"
  },
  "ask|Lis le tableau.": {
   "Avec plus de sable, la durée est…": "plus longue~la même/plus courte",
   "Pourquoi mesure-t-on trois fois ?": "pour être plus sûr~pour aller plus vite/pour rendre le sable plus fin",
   "Qu’a-t-on changé entre les deux lignes ?": "la quantité de sable~la bouteille/la taille du trou"
  },
  "gap|Complète la règle.": {
   "Plus il y a de sable, plus la durée est ___.": "longue",
   "Plus le trou est grand, plus la durée est ___.": "courte"
  }
 },
 "G3-126": {
  "ask|Coche la bonne réponse.": {
   "La gousse de pois est…": "un fruit~une racine",
   "Que contient le fruit ?": "des graines~des racines",
   "Que fait l’abeille sur la fleur ?": "Elle transporte du pollen.~Elle plante des graines.",
   "Qu’est-ce qui vient juste après la fleur ?": "le fruit~la racine"
  },
  "match|Relie l’étape à son nom.": {
   "La graine germe.": "la germination",
   "La plante fleurit.": "la floraison",
   "La plante grandit.": "la croissance",
   "Les pétales tombent, le fruit se forme.": "la formation du fruit",
   "L’abeille apporte du pollen.": "la pollinisation"
  },
  "ask|": {
   "Après la dispersion, que peut-il se passer ?": "Une graine germe.~La même fleur s’ouvre encore.",
   "Qui peut transporter le pollen ?": "l’abeille ou le vent~la limace ou la pluie"
  },
  "match|Que devient chaque partie ?": {
   "le pistil": "le fruit",
   "les ovules": "les graines",
   "les pétales": "des débris fanés, sur le sol"
  }
 },
 "G3-127": {
  "ask|Lis les bandes.": {
   "[/ semaine 0 1 2 3 taille en cm] Chaque semaine, on mesure…": "le même jour~à n’importe quel moment",
   "[/ semaine 0 1 2 3 taille en cm] D’où part-on pour mesurer ?": "du sol~du bord de la table",
   "[/ semaine 0 1 2 3 taille en cm] Quand la plante est-elle la plus grande ?": "à la semaine 3~à la semaine 0"
  },
  "ask|Lis le graphique.": {
   "Le haricot B est pâle et sa tige est molle. Il manque…": "de lumière~d’air",
   "Qu’a-t-on changé entre A et B ?": "la lumière~la graine et le pot",
   "À la semaine 6, le plus grand est…": "le haricot B~le haricot A"
  }
 },
 "G3-128": {
  "ask|Coche la bonne réponse.": {
   "[/ la chenille le hérisson] Muer, c’est…": "quitter sa vieille peau ou sa carapace~changer de nourriture",
   "[/ la chenille le hérisson] Toi, tu grandis…": "sans mue~par mues",
   "[/ le cloporte le lapin] Muer, c’est…": "quitter sa vieille peau ou sa carapace~changer de nourriture",
   "[/ le cloporte le lapin] Toi, tu grandis…": "sans mue~par mues",
   "[/ le crabe l’escargot] Muer, c’est…": "quitter sa vieille peau ou sa carapace~changer de nourriture",
   "[/ le crabe l’escargot] Toi, tu grandis…": "sans mue~par mues",
   "[/ le criquet le chat] Muer, c’est…": "quitter sa vieille peau ou sa carapace~changer de nourriture",
   "[/ le criquet le chat] Toi, tu grandis…": "sans mue~par mues",
   "[/ l’araignée la truite] Muer, c’est…": "quitter sa vieille peau ou sa carapace~changer de nourriture",
   "[/ l’araignée la truite] Toi, tu grandis…": "sans mue~par mues"
  },
  "sort|Comment l’animal grandit-il ?": {
   "la chenille #insects and bugs/caterpillar": "par mues",
   "la truite #fr3-truite": "peu à peu",
   "le chat #animals/cat": "peu à peu",
   "le cloporte #fr2-z-cloporte": "par mues",
   "le crabe #ocean life/crab": "par mues",
   "le criquet #fr3-criquet": "par mues",
   "le hérisson #forest creatures/hedgehog": "peu à peu",
   "le lapin #forest creatures/rabbit": "peu à peu",
   "l’araignée #fr3-araignee8": "par mues",
   "l’escargot #insects and bugs/snail": "peu à peu"
  },
  "gap|Complète.": {
   "La ___ du criquet ne grandit pas. Il en sort : c’est la ….": "carapace",
   "La nouvelle est d’abord ___, puis elle durcit.": "souple",
   "La … du criquet ne grandit pas. Il en sort : c’est la ___.": "mue"
  },
  "ask|": {
   "Entre deux mues, sa taille…": "ne change pas~diminue",
   "Que trouve-t-on dans l’élevage après une mue ?": "une vieille peau vide~un œuf vide"
  }
 },
 "G3-129": {
  "ask|": {
   "J’ai écrit « bonjourr ». J’appuie sur…": "retour arrière~espace",
   "Les six premières lettres du clavier sont…": "A Z E R T Y~A B C D E F",
   "Où est la touche é ?": "en haut du clavier~tout en bas",
   "[« j’aime les pommes les poireset les kiwis. »] Pour garder ton texte, il faut…": "l’enregistrer~agrandir l’écran/l’imprimer en couleurs",
   "[« j’aime les pommes les poireset les kiwis. »] Quel est le meilleur nom pour le fichier ?": "phrase-tom¦texte-tom~aaa/document 27",
   "[« le hérissondort tout l’hiver »] Pour garder ton texte, il faut…": "l’enregistrer~agrandir l’écran/l’imprimer en couleurs",
   "[« le hérissondort tout l’hiver »] Quel est le meilleur nom pour le fichier ?": "phrase-tom¦texte-tom~aaa/document 27",
   "[« où vas-tu petite fourmi »] Pour garder ton texte, il faut…": "l’enregistrer~agrandir l’écran/l’imprimer en couleurs",
   "[« où vas-tu petite fourmi »] Quel est le meilleur nom pour le fichier ?": "phrase-tom¦texte-tom~aaa/document 27",
   "[« quellebelle fleur »] Pour garder ton texte, il faut…": "l’enregistrer~agrandir l’écran/l’imprimer en couleurs",
   "[« quellebelle fleur »] Quel est le meilleur nom pour le fichier ?": "phrase-tom¦texte-tom~aaa/document 27",
   "[« ça y est, lagraine a germé »] Pour garder ton texte, il faut…": "l’enregistrer~agrandir l’écran/l’imprimer en couleurs",
   "[« ça y est, lagraine a germé »] Quel est le meilleur nom pour le fichier ?": "phrase-tom¦texte-tom~aaa/document 27"
  },
  "pick|Que manque-t-il ? Coche trois cases.": {
   "[« j’aime les pommes les poireset les kiwis. »] un espace": "oui",
   "[« j’aime les pommes les poireset les kiwis. »] un point": "non",
   "[« j’aime les pommes les poireset les kiwis. »] un point d’exclamation": "non",
   "[« j’aime les pommes les poireset les kiwis. »] un point d’interrogation": "non",
   "[« j’aime les pommes les poireset les kiwis. »] une majuscule": "oui",
   "[« j’aime les pommes les poireset les kiwis. »] une virgule": "oui",
   "[« le hérissondort tout l’hiver »] un espace": "oui",
   "[« le hérissondort tout l’hiver »] un point": "oui",
   "[« le hérissondort tout l’hiver »] une majuscule": "oui",
   "[« le hérissondort tout l’hiver »] une virgule": "non",
   "[« où vas-tu petite fourmi »] un espace": "non",
   "[« où vas-tu petite fourmi »] un point d’interrogation": "oui",
   "[« où vas-tu petite fourmi »] une majuscule": "oui",
   "[« où vas-tu petite fourmi »] une virgule": "oui",
   "[« quellebelle fleur »] un espace": "oui",
   "[« quellebelle fleur »] un point d’exclamation": "oui",
   "[« quellebelle fleur »] une majuscule": "oui",
   "[« quellebelle fleur »] une virgule": "non",
   "[« ça y est, lagraine a germé »] un espace": "oui",
   "[« ça y est, lagraine a germé »] un point d’exclamation": "oui",
   "[« ça y est, lagraine a germé »] une majuscule": "oui",
   "[« ça y est, lagraine a germé »] une virgule": "non"
  }
 },
 "G3-130": {
  "pick|Comment les abeilles font-elles le miel ? Coche les deux mots utiles.": {
   "abeilles": "oui",
   "comment": "non",
   "elles": "non",
   "les": "non",
   "miel": "oui"
  },
  "pick|Combien de dents a un enfant de huit ans ? Coche les deux mots utiles.": {
   "a": "non",
   "combien": "non",
   "de": "non",
   "dents": "oui",
   "enfant": "oui"
  },
  "pick|Quelle est la nourriture du hérisson ? Coche les deux mots utiles.": {
   "du": "non",
   "est": "non",
   "hérisson": "oui",
   "nourriture": "oui",
   "quelle": "non"
  },
  "ask|Coche la bonne réponse.": {
   "Avec qui fais-tu une recherche en ligne ?": "avec un adulte~avec un inconnu",
   "Des mots-clés, ce sont…": "les mots les plus importants~tous les mots de la question",
   "Où peux-tu aussi chercher ?": "dans un livre de la bibliothèque~dans un jeu vidéo"
  },
  "pick|Pourquoi les feuilles tombent-elles en automne ? Coche les deux mots utiles.": {
   "automne": "oui",
   "en": "non",
   "feuilles": "oui",
   "les": "non",
   "pourquoi": "non"
  },
  "pick|Quelle est la hauteur de la tour Eiffel ? Coche les deux mots utiles.": {
   "de": "non",
   "est": "non",
   "hauteur": "oui",
   "quelle": "non",
   "tour Eiffel": "oui"
  },
  "pick|Où naissent les tortues de Mayotte ? Coche les deux mots utiles.": {
   "Mayotte": "oui",
   "de": "non",
   "les": "non",
   "où": "non",
   "tortues": "oui"
  },
  "ask|Lis et coche.": {
   "[/ abeilles miel 1 Pot de miel : petit prix annonce Une boutique 2026 2 Maya, mon chat couleur miel Le carnet de Lou 2014 3 De la fleur au miel Syndicat d’apiculteurs 2025] Quel résultat répond le mieux ?": "le 3~le 1/le 2",
   "[/ dents enfant 1 Dentifrice : deux pour un annonce Une boutique 2026 2 Les dents de lait et les autres Association de dentistes 2025 3 Dessin d’une dent rigolote Le carnet de Léo 2012] Quel résultat répond le mieux ?": "le 2~le 1/le 3",
   "[/ feuilles automne 1 Feuilles de papier pas chères annonce Une boutique 2026 2 Ma chanson d’automne Le carnet d’Éva 2013 3 Pourquoi les feuilles tombent Jardin botanique 2025] Quel résultat répond le mieux ?": "le 3~le 1/le 2",
   "[/ hérisson nourriture 1 Le hérisson : que mange-t-il ? Musée d’histoire naturelle 2026 2 Croquettes en promotion annonce Une boutique 2026 3 Mon hérisson en peluche Le carnet de Zoé 2015] Quel résultat répond le mieux ?": "le 1~le 2/le 3",
   "[/ tortues Mayotte 1 Les tortues marines de Mayotte Parc naturel marin 2026 2 Voyage au soleil, offre limitée annonce Une agence 2026 3 J’ai dessiné une tortue Le carnet de Sam 2016] Quel résultat répond le mieux ?": "le 1~le 2/le 3"
  },
  "fill|Qui a écrit le résultat le plus utile ?": {
   "[/ abeilles miel 1 Pot de miel : petit prix annonce Une boutique 2026 2 Maya, mon chat couleur miel Le carnet de Lou 2014 3 De la fleur au miel Syndicat d’apiculteurs 2025 /] auteur :": "Syndicat d’apiculteurs",
   "[/ dents enfant 1 Dentifrice : deux pour un annonce Une boutique 2026 2 Les dents de lait et les autres Association de dentistes 2025 3 Dessin d’une dent rigolote Le carnet de Léo 2012 /] auteur :": "Association de dentistes",
   "[/ feuilles automne 1 Feuilles de papier pas chères annonce Une boutique 2026 2 Ma chanson d’automne Le carnet d’Éva 2013 3 Pourquoi les feuilles tombent Jardin botanique 2025 /] auteur :": "Jardin botanique",
   "[/ hérisson nourriture 1 Le hérisson : que mange-t-il ? Musée d’histoire naturelle 2026 2 Croquettes en promotion annonce Une boutique 2026 3 Mon hérisson en peluche Le carnet de Zoé 2015 /] auteur :": "Musée d’histoire naturelle",
   "[/ tortues Mayotte 1 Les tortues marines de Mayotte Parc naturel marin 2026 2 Voyage au soleil, offre limitée annonce Une agence 2026 3 J’ai dessiné une tortue Le carnet de Sam 2016 /] auteur :": "Parc naturel marin"
  },
  "ask|": {
   "[Source A : un atlas de géographie, 2024. « Le mont Blanc, environ 4 807 mètres. » Source B : un message anonyme. « La tour Eiffel est plus haute que les Alpes. » / source A source B Sait-on qui écrit ? Y a-t-il une date ?] Quelle source est la plus sûre ?": "la source A~la source B",
   "[Source A : un guide des oiseaux écrit par des spécialistes, 2025. « Elle pond souvent six à douze œufs. » Source B : une page sans auteur, sans date. « Elle pond cent œufs par jour. » / source A source B Sait-on qui écrit ? Y a-t-il une date ?] Quelle source est la plus sûre ?": "la source A~la source B",
   "[Source A : un jeu trouvé sur un site sans nom. « Oui, elles ont six pattes. » Source B : le musée d’histoire naturelle, 2026. « Non : elles ont huit pattes. » / source A source B Sait-on qui écrit ? Y a-t-il une date ?] Quelle source est la plus sûre ?": "la source B~la source A",
   "[Source A : un livre d’un spécialiste de la Préhistoire, 2024. « Elles ont environ 21 000 ans. » Source B : une vidéo sans auteur. « Elles ont environ 500 ans. » / source A source B Sait-on qui écrit ? Y a-t-il une date ?] Quelle source est la plus sûre ?": "la source A~la source B",
   "[Source A : une page sans auteur. « Donnez-lui un bol de lait chaque soir. » Source B : un centre de soins pour animaux sauvages, 2025. « Jamais de lait : il ne le digère pas. » / source A source B Sait-on qui écrit ? Y a-t-il une date ?] Quelle source est la plus sûre ?": "la source B~la source A"
  }
 },
 "G3-131": {
  "sort|Coche la bonne colonne.": {
   "On change souvent de lieu.": "avant",
   "On garde le grain au grenier.": "après",
   "On ne cultive pas encore.": "avant",
   "On polit la hache.": "après",
   "On suit les troupeaux.": "avant",
   "On sème du blé.": "après",
   "On vit dans un village.": "après",
   "On vit seulement de la chasse et de la cueillette.": "avant",
   "On vit sous la tente.": "avant",
   "On élève des moutons.": "après"
  },
  "ask|": {
   "Au Néolithique, on devient…": "paysan~nomade",
   "D’où vient l’agriculture que l’on connaît en France ?": "du Proche-Orient~d’Australie",
   "Le changement a duré…": "des milliers d’années~une seule année",
   "Le village est construit en…": "bois et en terre~briques et en ciment",
   "Les animaux élevés vivent…": "dans un enclos~en liberté, très loin",
   "Un grenier sert à…": "garder le grain au sec~élever les chèvres",
   "À Carnac, on a dressé…": "de grandes pierres~des murs de château"
  },
  "gap|Complète le texte.": {
   "Au Néolithique, les humains sèment du blé : c’est l’___.": "agriculture",
   "Ils gardent des chèvres et des moutons : c’est l’___.": "élevage",
   "Ils restent au même endroit toute l’année : ils sont ___. Ils bâtissent des ….": "sédentaires",
   "Ils restent au même endroit toute l’année : ils sont …. Ils bâtissent des ___.": "villages"
  },
  "match|Relie chaque objet à son usage.": {
   "la faucille #fr3-faucille": "couper le blé",
   "la hache polie #fr3-hachepolie": "abattre les arbres",
   "la meule #fr3-meule": "écraser le grain",
   "la poterie #fr3-poterie": "garder et cuire les aliments",
   "le métier à tisser #fr3-metiertisser": "fabriquer du tissu"
  },
  "fill|Trouve un avantage et un danger.": {
   "un avantage :": "on a à manger l’hiver",
   "un danger :": "la récolte est mauvaise, les rats mangent le grain, on se le fait voler",
   "un danger possible :": "la récolte est mauvaise, les rats mangent le grain, on se le fait voler",
   "un risque :": "la récolte est mauvaise, les rats mangent le grain, on se le fait voler"
  }
 },
 "G3-132": {
  "match|Relie chaque objet à son usage.": {
   "la hache de cuivre #fr3-hachecuivre": "couper du bois",
   "le bonnet d’ours #fr3-bonnetours": "garder la tête au chaud",
   "le carquois #fr3-carquois": "porter les flèches",
   "le pot d’écorce #fr3-boiteecorce": "transporter des braises",
   "les chaussures #fr3-chaussureotzi": "marcher dans la neige",
   "l’arc #fr3-arc3": "tirer des flèches"
  },
  "ask|": {
   "La lame de sa hache est en…": "cuivre~fer",
   "Où a-t-on trouvé Ötzi ?": "dans un glacier~dans une grotte",
   "Quand l’a-t-on trouvé ?": "en 1991~en 1891",
   "Quel métal vient après le cuivre ?": "le bronze~le silex",
   "Qui a écrit l’histoire d’Ötzi à son époque ?": "personne~un moine",
   "Qu’est-ce qui raconte sa vie ?": "ses objets et son corps~un livre écrit par lui"
  },
  "match|J’observe… donc je comprends…": {
   "Il a un arc et des flèches.": "Il pouvait chasser.",
   "Il a un bonnet de fourrure.": "Il faisait froid.",
   "On trouve du blé dans son ventre.": "On cultivait des céréales.",
   "Sa hache est en cuivre.": "On savait travailler le métal.",
   "Ses os sont ceux d’un homme de 45 ans.": "Il n’était plus un jeune homme.",
   "Ses vêtements sont en peau de chèvre.": "On élevait des animaux."
  },
  "gap|Complète le portrait d’Ötzi.": {
   "Il portait une hache à lame de ___, l’un des premiers … que l’on a su travailler.": "cuivre",
   "Il portait une hache à lame de …, l’un des premiers ___ que l’on a su travailler.": "métaux",
   "Ötzi a vécu il y a plus de 5 000 ___. On l’a trouvé en 1991 dans un … des Alpes.": "ans",
   "Ötzi a vécu il y a plus de 5 000 …. On l’a trouvé en 1991 dans un ___ des Alpes.": "glacier"
  },
  "sort|Coche la bonne colonne.": {
   "Il aimait chanter.": "on l’imagine",
   "Il avait environ 45 ans.": "on a une preuve",
   "Il avait mangé des céréales.": "on a une preuve",
   "Il avait peur du noir.": "on l’imagine",
   "Il avait un chien roux.": "on l’imagine",
   "Il avait une hache de cuivre.": "on a une preuve",
   "Il portait un bonnet de fourrure.": "on a une preuve",
   "Il s’appelait déjà Ötzi.": "on l’imagine",
   "Il était dans les Alpes.": "on a une preuve",
   "Il était très bavard.": "on l’imagine"
  }
 },
 "G3-133": {
  "ask|Coche la bonne réponse.": {
   "La capitale de la France est…": "Paris~Lyon",
   "La ville la plus au nord de la carte est…": "Lille~Marseille",
   "Quelle ville a un port sur la mer ?": "Marseille~Lyon",
   "Une agglomération, c’est…": "une ville et ses banlieues~une ville sans ses banlieues"
  },
  "ask|": {
   "Autour de Paris, on compte environ…": "10 millions de plus qu’à Lille~1 000 habitants de plus qu’à Lille",
   "Paris compte environ…": "11 millions d’habitants~11 000 habitants"
  },
  "fill|Mesure à vol d’oiseau.": {
   "de Lyon à Lille, environ :": "560 km",
   "de Lyon à Marseille, environ :": "280 km",
   "de Marseille à Toulouse, environ :": "320 km",
   "de Paris à Lille, environ :": "200 km",
   "de Paris à Lyon, environ :": "390 km",
   "de Paris à Marseille, environ :": "660 km",
   "de Paris à Toulouse, environ :": "590 km"
  }
 },
 "G3-134": {
  "ask|": {
   "Dans ces cinq départements, il fait…": "chaud~très froid",
   "La Réunion est dans…": "l’océan Indien~l’océan Atlantique",
   "Les habitants de Mayotte vivent…": "en France~dans un autre pays",
   "Quel territoire n’est pas une île ?": "la Guyane~la Martinique"
  },
  "cell|Complète le tableau.": {
   "Guadeloupe → océan": "l’océan Atlantique",
   "Guyane → océan": "l’océan Atlantique",
   "La Réunion → océan": "l’océan Indien",
   "Martinique → océan": "l’océan Atlantique",
   "Mayotte → océan": "l’océan Indien",
   "Nouvelle-Calédonie → océan": "l’océan Pacifique",
   "Polynésie française → océan": "l’océan Pacifique",
   "Saint-Pierre-et-Miquelon → océan": "l’océan Atlantique"
  },
  "fill|Réponds avec la fiche et le texte.": {
   "[/ La Guadeloupe est un archipel des Antilles. Son volcan, la Soufrière, est le plus haut sommet de l’archipel. Il fait chaud toute l’année. On y trouve des villes, des ports, des forêts et des champs de canne à sucre.] le chef-lieu :": "Basse-Terre",
   "[/ La Guadeloupe est un archipel des Antilles. Son volcan, la Soufrière, est le plus haut sommet de l’archipel. Il fait chaud toute l’année. On y trouve des villes, des ports, des forêts et des champs de canne à sucre.] un élément de la nature :": "la Soufrière, un volcan, la forêt",
   "[/ La Guyane est en Amérique du Sud : ce n’est pas une île. La forêt couvre presque tout le territoire. Il fait chaud et il pleut beaucoup. À Kourou, des fusées décollent vers l’espace.] le chef-lieu :": "Cayenne",
   "[/ La Guyane est en Amérique du Sud : ce n’est pas une île. La forêt couvre presque tout le territoire. Il fait chaud et il pleut beaucoup. À Kourou, des fusées décollent vers l’espace.] un élément de la nature :": "la forêt",
   "[/ La Martinique est une île des Antilles. Au nord se dresse un volcan, la montagne Pelée. Il fait chaud toute l’année. On y trouve des villes, un grand port, des forêts et des champs de bananiers.] le chef-lieu :": "Fort-de-France",
   "[/ La Martinique est une île des Antilles. Au nord se dresse un volcan, la montagne Pelée. Il fait chaud toute l’année. On y trouve des villes, un grand port, des forêts et des champs de bananiers.] un élément de la nature :": "la montagne Pelée, un volcan, la forêt",
   "[/ La Réunion est une île montagneuse. Son volcan, le piton de la Fournaise, entre souvent en éruption. Il fait chaud au bord de la mer et plus frais en altitude. On y trouve des villes, des routes de montagne et des forêts.] le chef-lieu :": "Saint-Denis",
   "[/ La Réunion est une île montagneuse. Son volcan, le piton de la Fournaise, entre souvent en éruption. Il fait chaud au bord de la mer et plus frais en altitude. On y trouve des villes, des routes de montagne et des forêts.] un élément de la nature :": "le piton de la Fournaise, la montagne, la forêt",
   "[/ Mayotte est formée de deux îles habitées et de petits îlots. Un grand lagon l’entoure, avec des tortues et des dauphins. Il fait chaud toute l’année. Des barges relient les deux îles, comme des autobus sur l’eau.] le chef-lieu :": "Mamoudzou",
   "[/ Mayotte est formée de deux îles habitées et de petits îlots. Un grand lagon l’entoure, avec des tortues et des dauphins. Il fait chaud toute l’année. Des barges relient les deux îles, comme des autobus sur l’eau.] un élément de la nature :": "le lagon, les tortues, les dauphins"
  }
 },
 "G3-135": {
  "match|Relie chaque mot à ce qu’il veut dire.": {
   "Fraternité": "s’aider les uns les autres",
   "Liberté": "choisir et dire son avis",
   "Égalité": "les mêmes droits pour toutes et tous"
  },
  "sort|Quel mot va avec l’exemple ?": {
   "Chacun a son tour de parole.": "égalité",
   "Filles et garçons ont les mêmes droits.": "égalité",
   "Je choisis mon livre.": "liberté",
   "Je dis ce que je pense, poliment.": "liberté",
   "Je peux donner mon avis.": "liberté",
   "J’aide un camarade tombé.": "fraternité",
   "La classe collecte des jouets.": "fraternité",
   "La règle est la même pour chaque élève.": "égalité",
   "Nous accueillons un nouvel élève.": "fraternité"
  },
  "cell|Quel mot manque ? Coche une case par histoire.": {
   "[Au club, chacun donne son avis et on s’entraide. Mais seuls les grands ont le droit de choisir les jeux.] histoire 1 → fraternité": "false",
   "[Au club, chacun donne son avis et on s’entraide. Mais seuls les grands ont le droit de choisir les jeux.] histoire 1 → liberté": "false",
   "[Au club, chacun donne son avis et on s’entraide. Mais seuls les grands ont le droit de choisir les jeux.] histoire 1 → égalité": "true",
   "[Au club, chacun donne son avis et on s’entraide. Mais seuls les grands ont le droit de choisir les jeux.] histoire 2 → fraternité": "false",
   "[Au club, chacun donne son avis et on s’entraide. Mais seuls les grands ont le droit de choisir les jeux.] histoire 2 → liberté": "false",
   "[Au club, chacun donne son avis et on s’entraide. Mais seuls les grands ont le droit de choisir les jeux.] histoire 2 → égalité": "true",
   "[Au club, chacun donne son avis et on s’entraide. Mais seuls les grands ont le droit de choisir les jeux.] histoire 3 → fraternité": "false",
   "[Au club, chacun donne son avis et on s’entraide. Mais seuls les grands ont le droit de choisir les jeux.] histoire 3 → liberté": "false",
   "[Au club, chacun donne son avis et on s’entraide. Mais seuls les grands ont le droit de choisir les jeux.] histoire 3 → égalité": "true",
   "[Au jeu, chacun choisit son rôle et joue autant que les autres. Mais Ali tombe et personne ne l’aide à se relever.] histoire 1 → fraternité": "true",
   "[Au jeu, chacun choisit son rôle et joue autant que les autres. Mais Ali tombe et personne ne l’aide à se relever.] histoire 1 → liberté": "false",
   "[Au jeu, chacun choisit son rôle et joue autant que les autres. Mais Ali tombe et personne ne l’aide à se relever.] histoire 1 → égalité": "false",
   "[Au jeu, chacun choisit son rôle et joue autant que les autres. Mais Ali tombe et personne ne l’aide à se relever.] histoire 2 → fraternité": "true",
   "[Au jeu, chacun choisit son rôle et joue autant que les autres. Mais Ali tombe et personne ne l’aide à se relever.] histoire 2 → liberté": "false",
   "[Au jeu, chacun choisit son rôle et joue autant que les autres. Mais Ali tombe et personne ne l’aide à se relever.] histoire 2 → égalité": "false",
   "[Au jeu, chacun choisit son rôle et joue autant que les autres. Mais Ali tombe et personne ne l’aide à se relever.] histoire 3 → fraternité": "true",
   "[Au jeu, chacun choisit son rôle et joue autant que les autres. Mais Ali tombe et personne ne l’aide à se relever.] histoire 3 → liberté": "false",
   "[Au jeu, chacun choisit son rôle et joue autant que les autres. Mais Ali tombe et personne ne l’aide à se relever.] histoire 3 → égalité": "false",
   "[Dans l’équipe, tous ont les mêmes règles et on s’aide. Mais personne n’a le droit de dire ce qu’il pense.] histoire 1 → fraternité": "false",
   "[Dans l’équipe, tous ont les mêmes règles et on s’aide. Mais personne n’a le droit de dire ce qu’il pense.] histoire 1 → liberté": "true",
   "[Dans l’équipe, tous ont les mêmes règles et on s’aide. Mais personne n’a le droit de dire ce qu’il pense.] histoire 1 → égalité": "false",
   "[Dans l’équipe, tous ont les mêmes règles et on s’aide. Mais personne n’a le droit de dire ce qu’il pense.] histoire 2 → fraternité": "false",
   "[Dans l’équipe, tous ont les mêmes règles et on s’aide. Mais personne n’a le droit de dire ce qu’il pense.] histoire 2 → liberté": "true",
   "[Dans l’équipe, tous ont les mêmes règles et on s’aide. Mais personne n’a le droit de dire ce qu’il pense.] histoire 2 → égalité": "false",
   "[Dans l’équipe, tous ont les mêmes règles et on s’aide. Mais personne n’a le droit de dire ce qu’il pense.] histoire 3 → fraternité": "false",
   "[Dans l’équipe, tous ont les mêmes règles et on s’aide. Mais personne n’a le droit de dire ce qu’il pense.] histoire 3 → liberté": "true",
   "[Dans l’équipe, tous ont les mêmes règles et on s’aide. Mais personne n’a le droit de dire ce qu’il pense.] histoire 3 → égalité": "false",
   "[En classe, chacun peut parler et la règle est la même pour chaque élève. Mais un nouvel élève est seul et personne ne l’aide.] histoire 1 → fraternité": "true",
   "[En classe, chacun peut parler et la règle est la même pour chaque élève. Mais un nouvel élève est seul et personne ne l’aide.] histoire 1 → liberté": "false",
   "[En classe, chacun peut parler et la règle est la même pour chaque élève. Mais un nouvel élève est seul et personne ne l’aide.] histoire 1 → égalité": "false",
   "[En classe, chacun peut parler et la règle est la même pour chaque élève. Mais un nouvel élève est seul et personne ne l’aide.] histoire 2 → fraternité": "true",
   "[En classe, chacun peut parler et la règle est la même pour chaque élève. Mais un nouvel élève est seul et personne ne l’aide.] histoire 2 → liberté": "false",
   "[En classe, chacun peut parler et la règle est la même pour chaque élève. Mais un nouvel élève est seul et personne ne l’aide.] histoire 2 → égalité": "false",
   "[En classe, chacun peut parler et la règle est la même pour chaque élève. Mais un nouvel élève est seul et personne ne l’aide.] histoire 3 → fraternité": "true",
   "[En classe, chacun peut parler et la règle est la même pour chaque élève. Mais un nouvel élève est seul et personne ne l’aide.] histoire 3 → liberté": "false",
   "[En classe, chacun peut parler et la règle est la même pour chaque élève. Mais un nouvel élève est seul et personne ne l’aide.] histoire 3 → égalité": "false",
   "[À la sortie, tous ont le même goûter et on porte le sac des petits. Mais une grande interdit aux autres de poser des questions.] histoire 1 → fraternité": "false",
   "[À la sortie, tous ont le même goûter et on porte le sac des petits. Mais une grande interdit aux autres de poser des questions.] histoire 1 → liberté": "true",
   "[À la sortie, tous ont le même goûter et on porte le sac des petits. Mais une grande interdit aux autres de poser des questions.] histoire 1 → égalité": "false",
   "[À la sortie, tous ont le même goûter et on porte le sac des petits. Mais une grande interdit aux autres de poser des questions.] histoire 2 → fraternité": "false",
   "[À la sortie, tous ont le même goûter et on porte le sac des petits. Mais une grande interdit aux autres de poser des questions.] histoire 2 → liberté": "true",
   "[À la sortie, tous ont le même goûter et on porte le sac des petits. Mais une grande interdit aux autres de poser des questions.] histoire 2 → égalité": "false",
   "[À la sortie, tous ont le même goûter et on porte le sac des petits. Mais une grande interdit aux autres de poser des questions.] histoire 3 → fraternité": "false",
   "[À la sortie, tous ont le même goûter et on porte le sac des petits. Mais une grande interdit aux autres de poser des questions.] histoire 3 → liberté": "true",
   "[À la sortie, tous ont le même goûter et on porte le sac des petits. Mais une grande interdit aux autres de poser des questions.] histoire 3 → égalité": "false",
   "[À l’atelier, on choisit sa couleur et on se rend service. Mais les filles n’ont pas le droit d’utiliser les outils.] histoire 1 → fraternité": "false",
   "[À l’atelier, on choisit sa couleur et on se rend service. Mais les filles n’ont pas le droit d’utiliser les outils.] histoire 1 → liberté": "false",
   "[À l’atelier, on choisit sa couleur et on se rend service. Mais les filles n’ont pas le droit d’utiliser les outils.] histoire 1 → égalité": "true",
   "[À l’atelier, on choisit sa couleur et on se rend service. Mais les filles n’ont pas le droit d’utiliser les outils.] histoire 2 → fraternité": "false",
   "[À l’atelier, on choisit sa couleur et on se rend service. Mais les filles n’ont pas le droit d’utiliser les outils.] histoire 2 → liberté": "false",
   "[À l’atelier, on choisit sa couleur et on se rend service. Mais les filles n’ont pas le droit d’utiliser les outils.] histoire 2 → égalité": "true",
   "[À l’atelier, on choisit sa couleur et on se rend service. Mais les filles n’ont pas le droit d’utiliser les outils.] histoire 3 → fraternité": "false",
   "[À l’atelier, on choisit sa couleur et on se rend service. Mais les filles n’ont pas le droit d’utiliser les outils.] histoire 3 → liberté": "false",
   "[À l’atelier, on choisit sa couleur et on se rend service. Mais les filles n’ont pas le droit d’utiliser les outils.] histoire 3 → égalité": "true"
  },
  "ask|": {
   "[Au jardin, chacun a le même carré de terre et on se prête les outils. Mais Inès n’a pas le droit de dire quelles fleurs elle préfère.] Quel mot manque ici ?": "liberté~fraternité/égalité",
   "[Au parc, on se prête les trottinettes et chacun choisit son parcours. Mais les petits n’ont pas le droit de rouler.] Quel mot manque ici ?": "égalité~fraternité/liberté",
   "[Pendant la sortie, chacun dit ses idées et porte le même sac. Mais Omar est fatigué et personne ne l’attend.] Quel mot manque ici ?": "fraternité~liberté/égalité",
   "[À la bibliothèque, tous peuvent emprunter deux livres et on aide les petits à lire. Mais on interdit à Lila de prendre un livre sur les robots.] Quel mot manque ici ?": "liberté~fraternité/égalité",
   "[À la chorale, on choisit les chansons ensemble et on s’encourage. Mais les nouveaux n’ont pas le droit de chanter au spectacle.] Quel mot manque ici ?": "égalité~fraternité/liberté"
  }
 },
 "G3-136": {
  "match|Relie chaque image à son titre.": {
   "un immeuble #fr3-insula": "se loger",
   "un repas #fr3-repasromain": "se nourrir",
   "une course de chars #fr3-charcourse": "se divertir",
   "une litière #fr3-litiere": "se déplacer"
  },
  "pick|Que mange-t-on à Rome ? Coche trois cases.": {
   "de la bouillie": "oui",
   "des légumes": "oui",
   "des olives": "oui",
   "des pommes de terre": "non",
   "des tomates": "non",
   "du chocolat": "non",
   "du fromage": "oui",
   "du maïs": "non",
   "du pain": "oui"
  },
  "ask|": {
   "Dans une insula, l’eau courante…": "manque aux étages~coule dans chaque chambre",
   "Les courses de chars ont lieu…": "au cirque~au théâtre",
   "Les plus riches habitent…": "une grande maison avec une cour~une insula, au dernier étage"
  },
  "tf|Vrai ou faux ?": {
   "Beaucoup d’habitants vivent en immeuble.": "vrai",
   "Les Romains connaissent le pain.": "vrai",
   "Les Romains mangent des tomates.": "faux",
   "Rome est une très grande ville.": "vrai",
   "Les gladiateurs se battent au théâtre.": "faux",
   "Les rues de Rome sont larges et calmes.": "faux"
  }
 },
 "G3-137": {
  "match|Relie chaque monument à son usage.": {
   "le forum #fr3-forum3": "se réunir et faire le marché",
   "le temple #fr3-temple3": "honorer les dieux romains",
   "le théâtre #fr3-theatre3": "écouter des pièces",
   "les thermes #fr3-thermes3": "se laver et rencontrer des amis",
   "l’amphithéâtre #fr3-amphitheatre": "voir des combats de gladiateurs",
   "l’aqueduc #fr3-aqueduc3": "apporter l’eau en ville"
  },
  "ask|": {
   "Le forum est…": "une grande place~une salle de spectacle",
   "Les thermes sont…": "des bains publics~des magasins",
   "L’amphithéâtre est…": "ovale~carré",
   "L’eau arrive en ville par…": "l’aqueduc~le théâtre",
   "Où se passe le marché ?": "au forum~à l’amphithéâtre/à l’aqueduc",
   "Où va-t-on pour se laver ?": "aux thermes~au temple/au théâtre",
   "Quel monument a la forme d’un demi-cercle ?": "le théâtre~le temple/l’amphithéâtre"
  }
 },
 "G3-138": {
  "cell|Coche ce qui est vrai pour chaque personne.": {
   "Aulus, citoyen #fr3-citoyen → a un maître": "false",
   "Aulus, citoyen #fr3-citoyen → est libre": "true",
   "Aulus, citoyen #fr3-citoyen → vote": "true",
   "Cornelia, femme libre #fr3-romaine → a un maître": "false",
   "Cornelia, femme libre #fr3-romaine → est libre": "true",
   "Cornelia, femme libre #fr3-romaine → vote": "false",
   "Philon, étranger #fr3-etranger → a un maître": "false",
   "Philon, étranger #fr3-etranger → est libre": "true",
   "Philon, étranger #fr3-etranger → vote": "false",
   "Syra, esclave #fr3-esclave → a un maître": "true",
   "Syra, esclave #fr3-esclave → est libre": "false",
   "Syra, esclave #fr3-esclave → vote": "false"
  },
  "ask|": {
   "Aujourd’hui, l’esclavage est…": "interdit~permis",
   "Avoir un esclave, c’était…": "une injustice~un échange juste",
   "La France abolit l’esclavage dans ses colonies en 1794, le rétablit en 1802, puis l’abolit pour toujours en…": "1848~1789/1958",
   "Une personne esclave est…": "privée de liberté~un soldat payé",
   "À Rome, les femmes…": "ne votent pas~votent toutes"
  },
  "cell|Coche quand c’est permis.": {
   "posséder des biens → Aulus": "true",
   "posséder des biens → Cornelia": "true",
   "posséder des biens → Philon": "true",
   "posséder des biens → Syra": "false",
   "voter → Aulus": "true",
   "voter → Cornelia": "false",
   "voter → Philon": "false",
   "voter → Syra": "false",
   "être libre → Aulus": "true",
   "être libre → Cornelia": "true",
   "être libre → Philon": "true",
   "être libre → Syra": "false"
  },
  "gap|Complète.": {
   "Un esclave libéré s’appelle un ___.": "affranchi",
   "Une personne esclave appartient à un ___.": "maître"
  },
  "sort|À Rome ou en France aujourd’hui ?": {
   "Chaque enfant a le droit d’aller à l’école.": "aujourd’hui",
   "Des personnes sont esclaves.": "à Rome",
   "Femmes et hommes votent.": "aujourd’hui",
   "Les femmes ne votent pas.": "à Rome",
   "L’esclavage est interdit.": "aujourd’hui",
   "On peut vendre une personne.": "à Rome",
   "Seuls certains hommes votent.": "à Rome",
   "Tous naissent libres et égaux en droits.": "aujourd’hui"
  }
 },
 "G3-139": {
  "ask|Coche la bonne réponse.": {
   "Au milieu de l’Empire, il y a…": "une mer~de hautes montagnes",
   "La capitale de l’Empire est…": "Rome~Athènes",
   "Le premier empereur s’appelle…": "Auguste~Vercingétorix",
   "Les Romains appellent la Méditerranée…": "« notre mer »~« la mer du Nord »"
  },
  "match|Relie la province au pays d’aujourd’hui.": {
   "la Bretagne": "l’Angleterre",
   "la Gaule": "la France",
   "l’Afrique": "la Tunisie",
   "l’Hispanie": "l’Espagne"
  },
  "pick|Quels pays étaient dans l’Empire ? Coche trois cases.": {
   "la Finlande": "non",
   "la Grèce": "oui",
   "la Tunisie": "oui",
   "le Brésil": "non",
   "le Canada": "non",
   "le Japon": "non",
   "l’Australie": "non",
   "l’Espagne": "oui",
   "l’Italie": "oui",
   "l’Égypte": "oui"
  },
  "sort|Qui décide ? Coche.": {
   "Les citoyens élisent des magistrats.": "sous la République",
   "L’empereur commande l’armée.": "sous l’Empire",
   "Plusieurs personnes dirigent.": "sous la République",
   "Un seul homme a presque tout le pouvoir.": "sous l’Empire"
  }
 },
 "G3-140": {
  "ask|Coche la bonne réponse.": {
   "Alésia, c’est en…": "52 avant Jésus-Christ~52 après Jésus-Christ",
   "Après Alésia, la Gaule devient…": "romaine~indépendante",
   "Qui est le chef des Gaulois ?": "Vercingétorix~Auguste",
   "Qui est le chef des Romains ?": "Jules César~Vercingétorix",
   "Un siège, c’est…": "entourer une ville pour la prendre~attaquer une ville par surprise"
  },
  "gap|Complète le récit.": {
   "César entoure la ville d’___. Les Gaulois ont faim.": "Alésia",
   "Les Gaulois forment de nombreux ___.": "peuples",
   "Vercingétorix gagne la bataille de ___.": "Gergovie",
   "Vercingétorix se ___. La Gaule devient romaine.": "rend"
  },
  "cell|La fiche de l’évènement": {
   "Où ? → réponse": "à Alésia, en Bourgogne",
   "Quand ? → réponse": "en 52 av. J.-C.",
   "Qui ? → réponse": "Vercingétorix et les Gaulois contre César et les Romains",
   "Quoi ? → réponse": "un siège : les Gaulois perdent"
  },
  "ask|": {
   "Qui a écrit ce récit ?": "César, le vainqueur~Vercingétorix/un historien d’aujourd’hui",
   "Qui devient le premier empereur, 25 ans plus tard ?": "Auguste~Charlemagne/Vercingétorix",
   "Qui raconte sa victoire ?": "César~Auguste/un Gaulois"
  },
  "pick|Où chercher d’autres preuves ? Coche trois cases.": {
   "des armes retrouvées": "oui",
   "des fouilles": "oui",
   "des monnaies gauloises": "oui",
   "des traces de fossés": "oui",
   "un dessin animé": "non",
   "une légende inventée": "non",
   "une publicité": "non"
  }
 },
 "G3-141": {
  "ask|Coche la bonne réponse.": {
   "Dans l’amphithéâtre, on regarde…": "des combats~des courses de chars",
   "La voie romaine est couverte…": "de pierres~de goudron",
   "Le forum est…": "une place~une route",
   "Lugdunum, c’est aujourd’hui…": "Lyon~Lille",
   "Que transporte l’aqueduc ?": "de l’eau~du blé"
  },
  "cell|Complète : la lettre, puis le nom.": {
   "la famille riche y habite → nom": "la maison du maître",
   "on y cueille le raisin → nom": "les vignes",
   "on y garde la récolte → nom": "la grange",
   "on y récolte le blé → nom": "les champs",
   "on y écrase le raisin → nom": "le pressoir"
  },
  "ask|": {
   "Qui travaille dans la villa ?": "des paysans et des esclaves~seulement le maître"
  },
  "pick|Que dit un bon guide ? Coche trois cases.": {
   "des dates inventées": "non",
   "la ville où il se trouve": "oui",
   "le nom du monument": "oui",
   "le prix des maisons": "non",
   "son menu préféré": "non",
   "son usage": "oui",
   "un détail à regarder": "oui"
  }
 },
 "G3-142": {
  "sort|Gaulois ou romain ? Coche.": {
   "la cervoise, une bière #fr3-cervoise": "gaulois",
   "la toge #fr3-toge3": "romain",
   "le chauffage par le sol #fr3-hypocauste": "romain",
   "le théâtre #fr3-theatre3": "romain",
   "le tonneau #fr3-tonneau3": "gaulois",
   "les braies, un pantalon #fr3-braies3": "gaulois",
   "les thermes #fr3-thermes3": "romain",
   "une maison de bois et de terre #fr3-gauloismaison": "gaulois",
   "une tablette en latin #fr3-tablettelatin": "romain"
  },
  "ask|": {
   "Avant la conquête, on parle en Gaule…": "le gaulois~le français",
   "Les Gaulois travaillent bien…": "le fer~le papier",
   "Les Romains écrivent…": "en latin~en gaulois",
   "Les thermes viennent…": "de Rome~d’Égypte",
   "Qui a répandu le tonneau ?": "les Gaulois~les Égyptiens"
  },
  "sort|Gaulois, romain ou les deux ? Coche.": {
   "la cervoise, une bière #fr3-cervoise": "gaulois",
   "la toge #fr3-toge3": "romain",
   "le chauffage par le sol #fr3-hypocauste": "romain",
   "le théâtre #fr3-theatre3": "romain",
   "le tonneau #fr3-tonneau3": "gaulois",
   "les braies, un pantalon #fr3-braies3": "gaulois",
   "les thermes #fr3-thermes3": "romain",
   "un bol de Gaule signé en latin #fr3-potiergaule": "les deux",
   "un dieu gaulois avec un nom romain #fr3-dieustele": "les deux",
   "une maison de bois et de terre #fr3-gauloismaison": "gaulois",
   "une tablette en latin #fr3-tablettelatin": "romain"
  },
  "gap|Complète.": {
   "Le mot « chêne » vient du ___.": "gaulois",
   "Les mots « école » et « table » viennent du ___.": "latin"
  },
  "sort|D’où vient le mot ? Aide : la nature, ici, c’est du gaulois.": {
   "alouette": "du gaulois",
   "chêne": "du gaulois",
   "fenêtre": "du latin",
   "mouton": "du gaulois",
   "table": "du latin",
   "école": "du latin"
  }
 },
 "G3-143": {
  "pick|Avant la visite : coche les trois bonnes règles.": {
   "courir": "non",
   "dessiner": "oui",
   "grimper sur les murs": "non",
   "parler doucement": "oui",
   "poser une question": "oui",
   "ramasser des morceaux": "non",
   "regarder longtemps": "oui",
   "toucher les objets": "non",
   "écouter le guide": "oui",
   "écrire sur le mur": "non"
  },
  "fill|Complète.": {
   "Je dessine :": "réponse libre",
   "J’ai appris que :": "réponse libre"
  }
 },
 "G3-144:centre": {
  "ask|Coche la bonne réponse.": {
   "Autour de la place, on se déplace surtout…": "à pied~en voiture",
   "Dans la rue étroite, les immeubles sont…": "serrés les uns contre les autres~loin les uns des autres",
   "Les immeubles ont…": "plusieurs étages~un seul étage",
   "Où sont les commerces ?": "en bas des immeubles~au dernier étage",
   "Pourquoi « historique » ?": "Des bâtiments sont très anciens.~Il y a un musée."
  },
  "gap|Complète.": {
   "Les ___ sont au rez-de-chaussée.": "commerces",
   "Les immeubles anciens sont ___.": "serrés"
  }
 },
 "G3-144:ensemble": {
  "ask|Coche la bonne réponse.": {
   "Où jouent les enfants ?": "dans l’aire de jeux~au milieu de la route",
   "Que voit-on sur les toits récents ?": "des plantes~des tuiles",
   "Quel transport passe ici ?": "le tramway~le train",
   "Une barre est un immeuble…": "long~rond",
   "Une tour est un immeuble…": "très haut~très bas"
  },
  "gap|Complète.": {
   "Sur la piste cyclable, on roule à ___.": "vélo",
   "Une ___ est haute, une … est longue.": "tour",
   "Une … est haute, une ___ est longue.": "barre"
  }
 },
 "G3-144:lotissement": {
  "ask|Coche la bonne réponse.": {
   "Autour de chaque maison, il y a…": "un jardin~un champ",
   "La rue…": "fait une boucle~va tout droit",
   "Les maisons ont…": "peu d’étages~vingt étages",
   "Les maisons sont…": "semblables~toutes différentes",
   "Pour aller travailler, on utilise souvent…": "la voiture ou le bus~le métro"
  },
  "gap|Complète.": {
   "Chaque ___ a son ….": "maison",
   "Chaque … a son ___.": "jardin",
   "La rue fait une ___.": "boucle"
  }
 },
 "G3-144:village": {
  "ask|Coche la bonne réponse.": {
   "Autour du village, il y a…": "des champs~des tours",
   "Les maisons sont groupées…": "autour de la place~loin les unes des autres",
   "Les maisons sont surtout…": "anciennes et basses~neuves et très hautes",
   "Que fait-on à la mairie ?": "On s’occupe de la commune.~On y soigne les malades.",
   "Quel engin voit-on sur la route ?": "un tracteur~un tramway"
  },
  "gap|Complète.": {
   "Autour du village, on cultive du ___.": "blé",
   "Les maisons sont autour de la ___.": "place"
  }
 },
 "G3-145": {
  "sort|Où le voit-on ? Coche.": {
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] Des gens vivent ici.": "les deux",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] Il y a des commerces en bas des immeubles.": "A",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] Il y a une aire de jeux.": "B",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] Il y a une fontaine sur la place.": "A",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] Les immeubles sont serrés.": "A",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] On voit des fenêtres.": "les deux",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] On voit des habitants.": "les deux",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] On voit des tours très hautes.": "B",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] Un tramway passe.": "B",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] Chaque maison a son jardin.": "B",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] Des gens vivent ici.": "les deux",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] Il y a des commerces en bas des immeubles.": "A",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] Il y a un arrêt de bus.": "B",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] Il y a une fontaine sur la place.": "A",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] La rue fait une boucle.": "B",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] Les immeubles sont serrés.": "A",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] On voit des fenêtres.": "les deux",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] On voit des habitants.": "les deux",
   "[Paysage A : le grand ensemble / Paysage B : le village] Des gens vivent ici.": "les deux",
   "[Paysage A : le grand ensemble / Paysage B : le village] Il y a une aire de jeux.": "A",
   "[Paysage A : le grand ensemble / Paysage B : le village] Il y a une ferme.": "B",
   "[Paysage A : le grand ensemble / Paysage B : le village] On voit des fenêtres.": "les deux",
   "[Paysage A : le grand ensemble / Paysage B : le village] On voit des habitants.": "les deux",
   "[Paysage A : le grand ensemble / Paysage B : le village] On voit des tours très hautes.": "A",
   "[Paysage A : le grand ensemble / Paysage B : le village] On voit un tracteur.": "B",
   "[Paysage A : le grand ensemble / Paysage B : le village] On voit une mairie.": "B",
   "[Paysage A : le grand ensemble / Paysage B : le village] Un tramway passe.": "A",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] Chaque maison a son jardin.": "A",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] Des gens vivent ici.": "les deux",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] Il y a un arrêt de bus.": "A",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] Il y a une aire de jeux.": "B",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] La rue fait une boucle.": "A",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] On voit des fenêtres.": "les deux",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] On voit des habitants.": "les deux",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] On voit des tours très hautes.": "B",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] Un tramway passe.": "B",
   "[Paysage A : le village / Paysage B : le centre-ville] Des gens vivent ici.": "les deux",
   "[Paysage A : le village / Paysage B : le centre-ville] Il y a des commerces en bas des immeubles.": "B",
   "[Paysage A : le village / Paysage B : le centre-ville] Il y a une ferme.": "A",
   "[Paysage A : le village / Paysage B : le centre-ville] Il y a une fontaine sur la place.": "B",
   "[Paysage A : le village / Paysage B : le centre-ville] Les immeubles sont serrés.": "B",
   "[Paysage A : le village / Paysage B : le centre-ville] On voit des fenêtres.": "les deux",
   "[Paysage A : le village / Paysage B : le centre-ville] On voit des habitants.": "les deux",
   "[Paysage A : le village / Paysage B : le centre-ville] On voit un tracteur.": "A",
   "[Paysage A : le village / Paysage B : le centre-ville] On voit une mairie.": "A"
  },
  "cell|Complète avec les images.": {
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] espace : serrés, espacés, groupés → A": "serrés",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] espace : serrés, espacés, groupés → B": "espacés",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] hauteur des bâtiments → A": "3 ou 4 étages",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] hauteur des bâtiments → B": "plus de 5 étages",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] services et commerces → A": "des commerces",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] services et commerces → B": "une école",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] transports → A": "à pied",
   "[Paysage A : le centre-ville / Paysage B : le grand ensemble] transports → B": "tramway, vélo",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] espace : serrés, espacés, groupés → A": "serrés",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] espace : serrés, espacés, groupés → B": "espacées",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] hauteur des bâtiments → A": "3 ou 4 étages",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] hauteur des bâtiments → B": "1 étage au plus",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] services et commerces → A": "des commerces",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] services et commerces → B": "aucun",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] transports → A": "à pied",
   "[Paysage A : le centre-ville / Paysage B : le lotissement] transports → B": "voiture, bus",
   "[Paysage A : le grand ensemble / Paysage B : le village] espace : serrés, espacés, groupés → A": "espacés",
   "[Paysage A : le grand ensemble / Paysage B : le village] espace : serrés, espacés, groupés → B": "groupées",
   "[Paysage A : le grand ensemble / Paysage B : le village] hauteur des bâtiments → A": "plus de 5 étages",
   "[Paysage A : le grand ensemble / Paysage B : le village] hauteur des bâtiments → B": "1 étage au plus",
   "[Paysage A : le grand ensemble / Paysage B : le village] services et commerces → A": "une école",
   "[Paysage A : le grand ensemble / Paysage B : le village] services et commerces → B": "la mairie",
   "[Paysage A : le grand ensemble / Paysage B : le village] transports → A": "tramway, vélo",
   "[Paysage A : le grand ensemble / Paysage B : le village] transports → B": "voiture, tracteur",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] espace : serrés, espacés, groupés → A": "espacées",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] espace : serrés, espacés, groupés → B": "espacés",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] hauteur des bâtiments → A": "1 étage au plus",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] hauteur des bâtiments → B": "plus de 5 étages",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] services et commerces → A": "aucun",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] services et commerces → B": "une école",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] transports → A": "voiture, bus",
   "[Paysage A : le lotissement / Paysage B : le grand ensemble] transports → B": "tramway, vélo",
   "[Paysage A : le village / Paysage B : le centre-ville] espace : serrés, espacés, groupés → A": "groupées",
   "[Paysage A : le village / Paysage B : le centre-ville] espace : serrés, espacés, groupés → B": "serrés",
   "[Paysage A : le village / Paysage B : le centre-ville] hauteur des bâtiments → A": "1 étage au plus",
   "[Paysage A : le village / Paysage B : le centre-ville] hauteur des bâtiments → B": "3 ou 4 étages",
   "[Paysage A : le village / Paysage B : le centre-ville] services et commerces → A": "la mairie",
   "[Paysage A : le village / Paysage B : le centre-ville] services et commerces → B": "des commerces",
   "[Paysage A : le village / Paysage B : le centre-ville] transports → A": "voiture, tracteur",
   "[Paysage A : le village / Paysage B : le centre-ville] transports → B": "à pied"
  }
 },
 "G3-146": {
  "ask|Coche la bonne réponse.": {
   "Hugues Capet devient roi en…": "987~1214",
   "Hugues Capet vit…": "au Moyen Âge~dans l’Antiquité",
   "Les rois de sa famille s’appellent…": "les Capétiens~les Carolingiens",
   "Qui choisit Hugues Capet ?": "les grands seigneurs~tous les habitants",
   "Robert est…": "le fils de Hugues Capet~son frère"
  },
  "gap|Complète le récit.": {
   "En 987, le roi Louis V ___ sans enfant.": "meurt",
   "Il est sacré ___. Ses descendants sont les ….": "roi",
   "Il est sacré …. Ses descendants sont les ___.": "Capétiens",
   "Les grands ___ choisissent Hugues Capet.": "seigneurs"
  },
  "cell|La fiche de l’évènement": {
   "Et après ? → réponse": "sa famille règne : les Capétiens",
   "Quand ? → réponse": "en 987",
   "Qui ? → réponse": "Hugues Capet",
   "Quoi ? → réponse": "il est choisi, puis sacré roi"
  },
  "ask|": {
   "Où sont ses terres ?": "autour de Paris et d’Orléans~dans toute la France d’aujourd’hui/en Normandie",
   "Pourquoi fait-il sacrer son fils ?": "pour garder la couronne dans la famille~pour partager le royaume"
  },
  "cell|Coche ce qui est vrai.": {
   "Le pouvoir dure cinq ans. → Hugues Capet, 987": "false",
   "Le pouvoir dure cinq ans. → la présidente ou le président": "true",
   "Le pouvoir dure jusqu’à la mort. → Hugues Capet, 987": "true",
   "Le pouvoir dure jusqu’à la mort. → la présidente ou le président": "false",
   "Quelques seigneurs choisissent. → Hugues Capet, 987": "true",
   "Quelques seigneurs choisissent. → la présidente ou le président": "false",
   "Tout le pays peut voter à 18 ans. → Hugues Capet, 987": "false",
   "Tout le pays peut voter à 18 ans. → la présidente ou le président": "true"
  }
 },
 "G3-147": {
  "match|Relie chaque objet à son sens.": {
   "la couronne #fr3-couronne3": "le signe du roi, sur sa tête",
   "la main de justice #fr3-mainjustice": "le bâton qui montre que le roi juge",
   "le manteau bleu #fr3-manteausacre": "le vêtement aux fleurs de lys",
   "le sceptre #fr3-sceptre": "le bâton du pouvoir"
  },
  "ask|Coche la bonne réponse.": {
   "Après le sacre, le roi…": "est plus respecté~devient évêque",
   "Le serment, c’est…": "une promesse~un vêtement",
   "Où a lieu le sacre ?": "à la cathédrale de Reims~à la cathédrale de Paris",
   "Qui sacre le roi ?": "l’archevêque~un chevalier",
   "Sur le manteau, on voit…": "des fleurs de lys~des lions"
  },
  "gap|Complète.": {
   "Avec la main de ___, il promet de bien juger.": "justice",
   "La ___ montre le pouvoir du roi.": "couronne"
  },
  "ask|": {
   "Après le sacre, le roi…": "est plus respecté~devient évêque/quitte le royaume",
   "Le serment, c’est…": "une promesse~un repas/un vêtement",
   "Où a lieu le sacre ?": "à la cathédrale de Reims~au palais du Louvre/à la cathédrale de Paris",
   "Qui sacre le roi ?": "l’archevêque~la reine/un chevalier",
   "Sur le manteau, on voit…": "des fleurs de lys~des lions/des étoiles"
  },
  "sort|Hier ou aujourd’hui ? D’où vient le pouvoir ?": {
   "un pouvoir donné par Dieu, croit-on": "au Moyen Âge",
   "un pouvoir donné par le vote": "aujourd’hui",
   "un sacre dans une cathédrale": "au Moyen Âge",
   "une couronne et un sceptre": "au Moyen Âge",
   "une élection": "aujourd’hui"
  }
 },
 "G3-148": {
  "ask|Coche la bonne réponse.": {
   "Avec le temps, le domaine royal…": "grandit~rétrécit",
   "Dans le domaine royal, qui commande ?": "le roi~un seigneur voisin",
   "Le royaume est… que le domaine royal.": "plus grand~plus petit",
   "Quelle ville est dans le domaine dès le début ?": "Paris~Marseille",
   "Tout le royaume est-il en bleu ?": "non~oui"
  },
  "gap|Complète.": {
   "En 987, le domaine de Hugues Capet est très ___.": "petit",
   "Entre 987 et 1328, le domaine royal s’est beaucoup ___.": "agrandi",
   "Philippe Auguste prend la ___ en 1204.": "Normandie"
  },
  "tf|Vrai ou faux ?": {
   "Des seigneurs commandent ailleurs dans le royaume.": "vrai",
   "Le domaine devient plus petit après 987.": "faux",
   "Le domaine royal grandit en quelques années.": "faux",
   "Le royaume est plus grand que le domaine royal.": "vrai",
   "Marseille est dans le domaine de Hugues Capet.": "faux",
   "Paris est dans le domaine royal.": "vrai"
  },
  "match|Relie chaque date au moyen d’agrandir.": {
   "1204, la Normandie": "par la guerre",
   "1271, le Languedoc": "par héritage",
   "1285, la Champagne": "par un mariage"
  }
 },
 "G3-149:jeanne": {
  "ask|Coche la bonne réponse.": {
   "Charles VII devient…": "roi de France~roi d’Angleterre",
   "Charles VII est sacré en…": "1429~1214",
   "Jeanne aide à délivrer…": "Orléans~Paris",
   "Jeanne est d’abord…": "une jeune fille d’un village~une reine",
   "Jeanne vit pendant…": "la guerre de Cent Ans~l’époque de la Gaule romaine"
  },
  "cell|La fiche du personnage": {
   "Charles VII est sacré à… → réponse": "Reims",
   "En 1429, elle aide à délivrer… → réponse": "Orléans",
   "Ils vivent pendant… → réponse": "la guerre de Cent Ans",
   "Jeanne vient de… → réponse": "Domrémy"
  },
  "ask|": {
   "Charles VII devient…": "roi de France~roi d’Angleterre",
   "Charles VII est sacré en…": "1429~1214",
   "Jeanne aide à délivrer…": "Orléans~Paris",
   "Jeanne est d’abord…": "une jeune fille d’un village~une reine",
   "Jeanne vit pendant…": "la guerre de Cent Ans~l’époque de la Gaule romaine"
  }
 },
 "G3-149:philippe": {
  "ask|Coche la bonne réponse.": {
   "Des rues pavées, c’est…": "moins de boue~plus de boue",
   "La tour du Louvre sert…": "à défendre Paris~à accueillir un marché",
   "Philippe Auguste devient roi à…": "quinze ans~trois ans",
   "Philippe Auguste est…": "un roi de France~un chef gaulois",
   "Pourquoi un mur autour de Paris ?": "pour protéger la ville~pour compter les habitants"
  },
  "cell|La fiche du personnage": {
   "Ce qu’il fait bâtir → réponse": "le mur de Paris, la tour du Louvre",
   "Il règne de… à… → réponse": "de 1180 à 1223",
   "Une bataille gagnée → réponse": "Bouvines, en 1214",
   "Une terre reprise → réponse": "la Normandie"
  },
  "ask|": {
   "Des rues pavées, c’est…": "moins de boue~plus de boue",
   "La tour du Louvre sert…": "à défendre Paris~à accueillir un marché",
   "Philippe Auguste devient roi à…": "quinze ans~trois ans",
   "Philippe Auguste est…": "un roi de France~un chef gaulois",
   "Pourquoi un mur autour de Paris ?": "pour protéger la ville~pour compter les habitants"
  }
 },
 "G3-149:reines": {
  "ask|Coche la bonne réponse.": {
   "Aliénor possède…": "l’Aquitaine~la Champagne",
   "Blanche est… d’Aliénor.": "la petite-fille~la mère",
   "Blanche gouverne parce que son fils…": "est trop jeune~ne veut pas être roi",
   "Louis IX devient roi à…": "douze ans~quarante ans",
   "Une reine peut-elle gouverner ?": "oui, Blanche l’a fait~non, jamais"
  },
  "cell|La fiche du personnage": {
   "Aliénor est duchesse… → réponse": "d’Aquitaine",
   "Aliénor est reine de France, puis… → réponse": "d’Angleterre",
   "En 1226, Blanche… → réponse": "gouverne pour son fils",
   "Le fils de Blanche s’appelle… → réponse": "Louis IX"
  },
  "ask|": {
   "Aliénor possède…": "l’Aquitaine~la Champagne",
   "Blanche est… d’Aliénor.": "la petite-fille~la mère",
   "Blanche gouverne parce que son fils…": "est trop jeune~ne veut pas être roi",
   "Louis IX devient roi à…": "douze ans~quarante ans",
   "Une reine peut-elle gouverner ?": "oui, Blanche l’a fait~non, jamais"
  }
 },
 "G3-150:agricole": {
  "match|Relie chaque métier à son travail.": {
   "la céréalière": "sème et récolte le blé",
   "le vigneron": "cultive la vigne",
   "l’éleveuse": "s’occupe des vaches"
  },
  "ask|": {
   "Avec le raisin, on fait…": "du jus et du vin~du pain",
   "Les vaches donnent…": "du lait~du blé",
   "À quoi sert le silo ?": "à garder les grains~à loger les vaches"
  },
  "gap|Complète.": {
   "Dans le ___, on garde les grains.": "silo",
   "Le ___ tire les machines dans le champ.": "tracteur"
  }
 },
 "G3-150:commerces": {
  "match|Relie chaque métier à son travail.": {
   "la cuisinière": "prépare les repas",
   "le caissier": "encaisse les achats",
   "l’informaticienne": "travaille sur des ordinateurs"
  },
  "ask|": {
   "Comment arrivent beaucoup d’employés ?": "en train ou en tramway~à vélo",
   "Dans les tours, on trouve surtout…": "des bureaux~des usines",
   "À quoi sert le grand parking ?": "à garer les voitures~à réparer les voitures"
  },
  "gap|Complète.": {
   "Dans la tour, on travaille dans des ___.": "bureaux",
   "Les clients garent leur voiture sur le ___.": "parking"
  }
 },
 "G3-150:industriel": {
  "match|Relie chaque métier à son travail.": {
   "la conductrice de train": "transporte par le rail",
   "la grutière": "conduit la grue",
   "l’ouvrier": "fabrique dans l’usine"
  },
  "ask|": {
   "La grue sert…": "à charger le bateau~à fabriquer les conteneurs",
   "Que fait-on dans un entrepôt ?": "On garde les marchandises.~On fabrique des bateaux.",
   "Que porte le bateau ?": "des conteneurs~des voyageurs"
  },
  "gap|Complète.": {
   "La ___ charge les conteneurs sur le bateau.": "grue",
   "On garde les marchandises dans l’___.": "entrepôt"
  }
 },
 "G3-150:tourisme": {
  "match|Relie chaque métier à son travail.": {
   "la monitrice de ski": "apprend à skier",
   "la sauveteuse": "surveille la baignade",
   "le réceptionniste": "accueille à l’hôtel"
  },
  "ask|": {
   "La remontée mécanique sert…": "à monter en haut des pistes~à fabriquer la neige",
   "Où dorment les touristes ?": "à l’hôtel ou au chalet~au poste de secours",
   "Un travail saisonnier dure…": "quelques mois~toute l’année"
  },
  "gap|Complète.": {
   "Un emploi ___ dure quelques mois.": "saisonnier",
   "À la montagne, une remontée ___ mène aux pistes.": "mécanique"
  }
 },
 "G3-203": {
  "sort|Coche.": {
   "la balançoire à bascule #fr3-balancoire3": "levier",
   "la brouette #fr3-brouette3": "levier",
   "le batteur à main #fr3-batteurmain": "engrenage",
   "le casse-noix #fr3-cassenoix": "levier",
   "le décapsuleur #fr3-decapsuleur": "levier",
   "les ciseaux #fr3-ciseaux3": "levier",
   "l’essoreuse à salade #fr3-essoreuse": "engrenage"
  },
  "ask|": {
   "Qu’est-ce qui accroche deux roues dentées ?": "leurs dents~une corde",
   "Sur la balançoire à bascule, quand un enfant monte…": "l’autre descend~l’autre monte aussi",
   "[vers la droite vers la gauche /] Deux roues dentées qui se touchent tournent…": "en sens contraires~dans le même sens",
   "À quoi sert un levier ?": "à forcer moins~à aller plus vite"
  }
 },
 "G3-204": {
  "ask|Coche la bonne réponse.": {
   "Combien de pièces y a-t-il ?": "3~2/5",
   "Le ressort est en…": "métal~bois/plastique",
   "Où pince-t-on avec les doigts ?": "au bout des branches~au milieu/sur le ressort",
   "Quelle pièce referme la pince ?": "le ressort~la branche/le fil"
  },
  "match|Relie la pièce à son rôle.": {
   "la pointe": "guider la bille sur le papier",
   "la recharge": "garder l’encre",
   "le bouton-poussoir": "faire sortir la pointe quand on appuie",
   "le corps": "être tenu dans la main",
   "le ressort": "faire rentrer la pointe"
  }
 },
 "G3-210": {
  "ask|Coche la bonne réponse.": {
   "Combien d’instructions y a-t-il dans chaque programme ?": "3~7",
   "Que doit faire le robot en premier ?": "avancer~pivoter",
   "« Pivoter à droite », c’est…": "tourner sur place~avancer d’une case à droite"
  },
  "ask|": {
   "« Répéter 4 fois : avancer de 2, pivoter à droite. » Quelle figure le robot trace-t-il ?": "un carré~un triangle/une ligne droite"
  }
 },
 "G3-213": {
  "fill|Écris le nom de chaque plante.": {
   "#pflanze-hahnenfuss": "le bouton d’or",
   "#pflanze-loewenzahn": "le pissenlit",
   "#pflanze-rotklee": "le trèfle violet",
   "#pflanze-spitzwegerich": "le plantain"
  },
  "ask|": {
   "Combien de questions faut-il pour nommer le pissenlit ?": "2~3/4",
   "Combien de questions faut-il pour nommer le trèfle ?": "2~1/4",
   "La plante a des fleurs roses et des feuilles par trois. C’est…": "le trèfle violet~le plantain",
   "La plante a une seule fleur jaune par tige. C’est…": "le pissenlit~le bouton d’or",
   "Pour nommer le plantain, à combien de questions as-tu répondu ?": "4~1/2",
   "Quelle question faut-il lire en premier ?": "celle du haut~celle du bas"
  },
  "art|Écris le nom sous chaque plante.": {
   " #pflanze-hahnenfuss": "le bouton d’or",
   " #pflanze-loewenzahn": "le pissenlit",
   " #pflanze-margerite": "la marguerite",
   " #pflanze-rotklee": "le trèfle violet",
   " #pflanze-spitzwegerich": "le plantain",
   " #pflanze-wiesenglockenblume": "la campanule"
  },
  "fill|Suis ta question.": {
   "non : c’est": "l’autre plante",
   "oui : c’est": "selon la question de l’élève"
  },
  "pick|Coche les bonnes questions pour une clé.": {
   "Est-ce la plus belle plante du pré ?": "non",
   "Est-ce que tu aimes cette fleur ?": "non",
   "La feuille est-elle plus longue que large ?": "oui",
   "La plante sent-elle bon pour toi ?": "non",
   "La tige a-t-elle des poils ?": "oui",
   "La tige est-elle creuse ?": "oui",
   "Le bord de la feuille est-il denté ?": "oui",
   "Les feuilles sont-elles par deux ?": "oui"
  }
 },
 "G3-214": {
  "match|Relie chaque panneau à son nom.": {
   "#fr3-scedez": "cédez le passage",
   "#fr3-sdroite": "priorité à droite",
   "#fr3-spietons": "passage piéton",
   "#fr3-spiste": "piste cyclable",
   "#fr3-ssens": "sens interdit",
   "#fr3-sstop": "stop",
   "#fr3-svelonon": "interdit aux vélos",
   "#fr3-szone30": "zone 30"
  },
  "ask|Coche la bonne réponse.": {
   "Au stop, je…": "m’arrête complètement~ralentis un peu",
   "Avant de tourner, je…": "tends le bras~accélère",
   "Deux enfants à vélo, dans une petite rue, roulent…": "l’un derrière l’autre~l’un contre l’autre",
   "En France, on roule…": "à droite~à gauche",
   "À neuf ans, à vélo, je roule…": "sur la piste cyclable ou la route~sur le trottoir"
  },
  "cell|Écris le nom du panneau.": {
   "Je laisse passer ce qui vient de droite. #fr3-sdroite → nom": "priorité à droite",
   "Je laisse passer les piétons. #fr3-spietons → nom": "passage piéton",
   "Je m’arrête et je pose le pied. #fr3-sstop → nom": "stop",
   "Je ne prends pas cette rue. #fr3-ssens → nom": "sens interdit",
   "Je n’entre pas à vélo. #fr3-svelonon → nom": "interdit aux vélos",
   "Je ralentis et je laisse passer. #fr3-scedez → nom": "cédez le passage",
   "Je roule sur la piste. #fr3-spiste → nom": "piste cyclable",
   "Les voitures roulent doucement. #fr3-szone30 → nom": "zone 30"
  },
  "ask|": {
   "Un carré bleu avec un lit, c’est…": "une information~une interdiction",
   "Un rond bleu avec une flèche, c’est…": "une obligation~une information",
   "Un rond rouge avec un nombre, c’est…": "une interdiction~une information",
   "Un triangle rouge avec deux enfants, c’est…": "un danger~une obligation"
  }
 },
 "G3-215": {
  "match|Relie.": {
   "la colonne vertébrale #fr1-om-osColonne": "tenir le dos droit",
   "le crâne #fr1-om-osCrane": "protéger le cerveau",
   "le fémur #fr1-om-osFemur": "soutenir la cuisse",
   "les côtes #fr1-om-osCotes": "protéger le cœur et les poumons"
  },
  "ask|Coche la bonne réponse.": {
   "Les os sont…": "durs~mous comme un muscle",
   "L’endroit où deux os se rejoignent est…": "une articulation~un muscle",
   "Où le bras se plie-t-il ?": "au coude~au milieu de l’os",
   "Qu’est-ce qui fait bouger les os ?": "les muscles~la peau"
  },
  "gap|Complète.": {
   "Deux os se rejoignent à une ___.": "articulation",
   "Le ___ est l’os de la cuisse.": "fémur",
   "Le ___ protège le cerveau. Les … protègent le cœur et les poumons.": "crâne",
   "Le … protège le cerveau. Les ___ protègent le cœur et les poumons.": "côtes",
   "Un ___ tire sur l’os.": "muscle"
  },
  "tf|Vrai ou faux ?": {
   "Bouger tous les jours rend les os plus solides.": "vrai",
   "Le fémur est dans le bras.": "faux",
   "Le genou est une articulation.": "vrai",
   "Les côtes protègent les poumons.": "vrai",
   "Les muscles font bouger les os.": "vrai",
   "Les os se plient au milieu.": "faux",
   "Les os d’un enfant ne grandissent pas.": "faux",
   "Seuls les sportifs ont des muscles.": "faux",
   "Un muscle peut pousser l’os.": "faux",
   "Un os cassé peut se réparer.": "vrai"
  }
 },
 "G3-216": {
  "ask|Coche la bonne réponse.": {
   "Après la course, le cœur bat…": "plus vite~moins vite",
   "Avec quoi cherche-t-on son pouls ?": "avec deux doigts~avec le pouce",
   "Combien de secondes y a-t-il dans une minute ?": "60~30",
   "Le pouls, ce sont…": "les battements du cœur~les mouvements du ventre"
  },
  "ask|Lis le tableau.": {
   "Le cœur de Karim bat en une minute, au repos…": "78 fois~39 fois",
   "Le cœur de Léa bat en une minute, au repos…": "84 fois~42 fois",
   "Le cœur de Malo bat en une minute, au repos…": "82 fois~41 fois",
   "Le cœur d’Awa bat en une minute, au repos…": "76 fois~38 fois",
   "Le cœur d’Hugo bat en une minute, au repos…": "90 fois~45 fois",
   "Le cœur d’Inès bat en une minute, au repos…": "88 fois~44 fois",
   "Pourquoi double-t-on le nombre ?": "Une minute fait deux fois 30 secondes.~Le cœur a deux côtés.",
   "Quand le cœur bat-il plus vite ?": "après l’effort~au repos"
  },
  "gap|Complète.": {
   "Le ___ l’apporte. Alors le cœur et la … accélèrent.": "sang",
   "Le … l’apporte. Alors le cœur et la ___ accélèrent.": "respiration",
   "Pendant l’effort, les ___ ont besoin de plus de dioxygène.": "muscles"
  },
  "ask|": {
   "Awa a 42 battements en 30 secondes. En une minute, cela fait…": "84~42/72",
   "Deux minutes après l’effort, le cœur bat…": "moins vite que juste après~aussi vite que juste après/encore plus vite",
   "Hugo a 42 battements en 30 secondes. En une minute, cela fait…": "84~42/72",
   "Inès a 42 battements en 30 secondes. En une minute, cela fait…": "84~42/72",
   "Karim a 42 battements en 30 secondes. En une minute, cela fait…": "84~42/72",
   "Léa a 42 battements en 30 secondes. En une minute, cela fait…": "84~42/72",
   "Malo a 42 battements en 30 secondes. En une minute, cela fait…": "84~42/72",
   "Quelle activité fait battre le cœur plus vite ?": "courir~dormir/lire"
  }
 },
 "G3-221": {
  "sort|Coche.": {
   "la caméra #fr3-ocamera": "entrée",
   "la souris #fr3-osouris": "entrée",
   "le casque audio #fr3-ocasque": "sortie",
   "le clavier #fr3-oclavier": "entrée",
   "le haut-parleur #fr3-ohp": "sortie",
   "le microphone #fr3-omicro": "entrée",
   "l’imprimante #fr3-oimprim": "sortie",
   "l’écran #fr3-oecran": "sortie"
  },
  "ask|": {
   "Avec quoi écris-tu un texte ?": "le clavier~l’imprimante",
   "Où lis-tu le texte ?": "sur l’écran~sur la souris",
   "Par où sort le son ?": "par le haut-parleur~par le clavier"
  },
  "gap|Complète.": {
   "Le ___ calcule. La … garde les textes et les images.": "processeur",
   "Le … calcule. La ___ garde les textes et les images.": "mémoire",
   "L’___ montre le résultat.": "écran"
  },
  "match|Relie chaque étape à sa fonction.": {
   "Awa déplace la souris.": "saisie",
   "Inès tape les nombres au clavier.": "saisie",
   "La caméra prend l’image.": "saisie",
   "La mémoire enregistre la photo.": "stockage",
   "La mémoire enregistre le poème.": "stockage",
   "La mémoire garde le dessin.": "stockage",
   "La mémoire garde le tableau.": "stockage",
   "La mémoire garde l’enregistrement.": "stockage",
   "Le haut-parleur fait entendre la voix.": "restitution",
   "Le processeur calcule les traits.": "traitement",
   "Le processeur fait le calcul.": "traitement",
   "Le processeur traite le son.": "traitement",
   "Le processeur traite les couleurs.": "traitement",
   "Le processeur traite les lettres.": "traitement",
   "Lina tape les mots au clavier.": "saisie",
   "L’imprimante sort la feuille.": "restitution",
   "L’imprimante sort la photo.": "restitution",
   "L’écran affiche le résultat.": "restitution",
   "L’écran montre le dessin terminé.": "restitution",
   "Tom parle dans le microphone.": "saisie"
  }
 },
 "G3-222": {
  "sort|Coche.": {
   "la brouette #fr3-brouette3": "marche à la main",
   "la pince à linge #fr3-pince1": "marche à la main",
   "la porte automatique #fr3-porteauto": "suit un programme",
   "le casse-noix #fr3-cassenoix": "marche à la main",
   "le décapsuleur #fr3-decapsuleur": "marche à la main",
   "le feu tricolore #feu-tricolore": "suit un programme",
   "le lave-linge #tvattmaskin": "suit un programme",
   "le portail automatique #fr3-portail3": "suit un programme",
   "les ciseaux #fr3-ciseaux3": "marche à la main",
   "l’arrosage automatique #fr3-arrosage3": "suit un programme",
   "l’ascenseur #fr3-ascenseur3": "suit un programme"
  },
  "ask|": {
   "Le feu passe au vert pour les voitures. Qui l’a décidé ?": "son programme~la première voiture",
   "Qui a écrit le programme du lave-linge ?": "des humains~une autre machine",
   "Un capteur, c’est ce qui…": "détecte~éclaire"
  },
  "match|Relie.": {
   "Si la terre est sèche, #fr3-arrosage3": "ouvrir l’eau",
   "Si la voiture est encore là, #fr3-portail3": "ne pas se fermer",
   "Si quelqu’un bouge, #fr3-lampecapteur": "allumer la lumière",
   "Si quelqu’un est entre les portes, #fr3-ascenseur3": "rouvrir les portes",
   "Si une personne approche, #fr3-porteauto": "ouvrir les portes"
  }
 },
 "G3-224": {
  "sort|Regarde le dessin et coche.": {
   "la cane": "sur l’eau",
   "la grenouille": "au bord ou au-dessus",
   "la larve de dytique": "dans l’eau",
   "la libellule": "au bord ou au-dessus",
   "la perche": "dans l’eau",
   "le gerris": "sur l’eau",
   "le héron": "au bord ou au-dessus",
   "le têtard": "dans l’eau"
  },
  "ask|": {
   "La libellule adulte…": "vole au-dessus de la mare~dort au fond de l’eau",
   "Le gerris…": "marche sur l’eau~nage au fond",
   "Le roseau pousse…": "au bord de l’eau~en haut des arbres",
   "Le têtard deviendra…": "une grenouille~un brochet"
  },
  "tf|Vrai ou faux ?": {
   "La grenouille naît avec quatre pattes.": "faux",
   "La larve de libellule vit dans l’eau.": "vrai",
   "La libellule adulte vit sous l’eau.": "faux",
   "Le héron mange des algues.": "faux",
   "Le gerris vit au fond de l’eau.": "faux",
   "Le héron pêche au bord de la mare.": "vrai",
   "Le nénuphar a ses racines au fond.": "vrai",
   "Le roseau pousse loin de l’eau.": "faux",
   "Le têtard respire dans l’eau.": "vrai",
   "Les algues sont de la nourriture.": "vrai"
  },
  "art|La flèche veut dire « est mangé par ». Écris le nom qui manque.": {
   "[le têtard la larve de dytique le héron] #abborre": "la perche",
   "[le têtard la perche le héron] #fr3-larvedytique": "la larve de dytique",
   "[l’algue la larve de dytique la perche] #grodyngel": "le têtard",
   "[l’algue le têtard la perche] #fr3-larvedytique": "la larve de dytique"
  },
  "ask|Coche la bonne réponse.": {
   "[le têtard la larve de dytique le héron] Combien d’animaux y a-t-il dans cette chaîne ?": "4~3/5",
   "[le têtard la larve de dytique le héron] Par quoi commence toujours une chaîne alimentaire ?": "par une plante ou une algue~par le plus gros animal/par le plus petit animal",
   "[le têtard la larve de dytique le héron] Que mange l’animal que tu as nommé ?": "des larves~des algues/des hérons",
   "[le têtard la perche le héron] Combien d’animaux y a-t-il dans cette chaîne ?": "4~3/5",
   "[le têtard la perche le héron] Par quoi commence toujours une chaîne alimentaire ?": "par une plante ou une algue~par le plus gros animal/par le plus petit animal",
   "[le têtard la perche le héron] Que mange l’animal que tu as nommé ?": "des larves~des algues/des hérons",
   "[l’algue la larve de dytique la perche] Combien d’animaux y a-t-il dans cette chaîne ?": "3~2/4",
   "[l’algue la larve de dytique la perche] Par quoi commence toujours une chaîne alimentaire ?": "par une plante ou une algue~par le plus gros animal/par le plus petit animal",
   "[l’algue la larve de dytique la perche] Que mange l’animal que tu as nommé ?": "des algues~des larves/des poissons",
   "[l’algue le têtard la perche] Combien d’animaux y a-t-il dans cette chaîne ?": "3~2/4",
   "[l’algue le têtard la perche] Par quoi commence toujours une chaîne alimentaire ?": "par une plante ou une algue~par le plus gros animal/par le plus petit animal",
   "[l’algue le têtard la perche] Que mange l’animal que tu as nommé ?": "des larves~des algues/des hérons"
  }
 },
 "G3-225": {
  "sort|Coche.": {
   "la laitue de mer #fr3-laituemer": "une algue",
   "la moule #fr3-moule": "un animal",
   "la patelle #fr3-patelle": "un animal",
   "le bigorneau #fr3-bigorneau": "un animal",
   "le crabe vert #strandkrabba": "un animal",
   "le fucus #blastang": "une algue",
   "l’anémone de mer #fr3-anemone": "un animal",
   "l’étoile de mer #sjostjarna": "un animal"
  },
  "ask|": {
   "En Méditerranée, les marées sont…": "très petites~les plus grandes de France",
   "Entre la marée haute et la marée basse, il y a environ…": "6 heures~1 heure",
   "La mer monte et descend…": "tous les jours~une fois par an",
   "L’estran est…": "couvert puis découvert par la mer~toujours sous la mer",
   "Que fait-on après avoir soulevé une pierre ?": "On la remet à sa place.~On l’emporte.",
   "À marée basse, la mer est…": "loin du haut de la plage~tout en haut de la plage"
  },
  "match|La mer se retire. Que font-ils ?": {
   "la moule #fr3-moule": "elle ferme sa coquille",
   "la patelle #fr3-patelle": "elle se colle au rocher",
   "le crabe vert #strandkrabba": "il se cache sous un rocher",
   "le fucus #blastang": "il garde de l’eau",
   "l’anémone de mer #fr3-anemone": "elle rentre ses tentacules"
  },
  "gap|Complète.": {
   "Les animaux de l’estran doivent garder un peu d’___.": "eau",
   "À marée ___, la mer couvre l’estran. À marée …, elle le découvre.": "haute",
   "À marée …, la mer couvre l’estran. À marée ___, elle le découvre.": "basse"
  },
  "fill|Calcule.": {
   "de la marée haute du matin à la marée basse :": "6 heures"
  },
  "ask|La classe veut observer les moules.": {
   "[le matin à partir de midi marée haute 10 h 22 h marée basse – 16 h] À quelle heure doit-elle quitter l’estran, au plus tard ?": "à 16 h, avant que la mer remonte~à 20 h, la mer a remonté",
   "[le matin à partir de midi marée haute 10 h 22 h marée basse – 16 h] À quelle heure peut-elle arriver sur l’estran ?": "à 15 h, la mer descend~à 18 h, la mer monte",
   "[le matin à partir de midi marée haute 6 h 18 h marée basse – 12 h] À quelle heure doit-elle quitter l’estran, au plus tard ?": "à 12 h, avant que la mer remonte~à 16 h, la mer a remonté",
   "[le matin à partir de midi marée haute 6 h 18 h marée basse – 12 h] À quelle heure peut-elle arriver sur l’estran ?": "à 11 h, la mer descend~à 14 h, la mer monte",
   "[le matin à partir de midi marée haute 7 h 19 h marée basse – 13 h] À quelle heure doit-elle quitter l’estran, au plus tard ?": "à 13 h, avant que la mer remonte~à 17 h, la mer a remonté",
   "[le matin à partir de midi marée haute 7 h 19 h marée basse – 13 h] À quelle heure peut-elle arriver sur l’estran ?": "à 12 h, la mer descend~à 15 h, la mer monte",
   "[le matin à partir de midi marée haute 8 h 20 h marée basse – 14 h] À quelle heure doit-elle quitter l’estran, au plus tard ?": "à 14 h, avant que la mer remonte~à 18 h, la mer a remonté",
   "[le matin à partir de midi marée haute 8 h 20 h marée basse – 14 h] À quelle heure peut-elle arriver sur l’estran ?": "à 13 h, la mer descend~à 16 h, la mer monte",
   "[le matin à partir de midi marée haute 9 h 21 h marée basse – 15 h] À quelle heure doit-elle quitter l’estran, au plus tard ?": "à 15 h, avant que la mer remonte~à 19 h, la mer a remonté",
   "[le matin à partir de midi marée haute 9 h 21 h marée basse – 15 h] À quelle heure peut-elle arriver sur l’estran ?": "à 14 h, la mer descend~à 17 h, la mer monte"
  },
  "pick|Coche ce que tu emportes.": {
   "des bottes": "oui",
   "l’horaire des marées": "oui",
   "un ballon": "non",
   "un parasol": "non",
   "un vêtement chaud": "oui",
   "une loupe": "oui",
   "une radio": "non",
   "une trousse de secours": "oui"
  }
 },
 "G3-227": {
  "ask|Lis le graphique.": {
   "[0 4 8 12 16 20 kg lundi mardi jeudi vendredi] Avec quoi pèse-t-on les restes ?": "une balance~une règle",
   "[0 4 8 12 16 20 kg lundi mardi jeudi vendredi] Que pèse-t-on ?": "tous les restes ensemble~l’assiette d’un seul enfant"
  },
  "ask|": {
   "2 kg de pain jeté, c’est…": "2 000 g~20 g/200 g",
   "Une épluchure de carotte peut aller…": "au compost~dans la rue/dans l’évier"
  }
 },
 "G3-228": {
  "match|Relie le projet à son but.": {
   "Collecter les piles usées #fr1-om-bacpiles": "pas de piles dans la nature",
   "Installer un composteur #fr1-om-composteur": "moins d’épluchures à la poubelle",
   "Planter une haie dans la cour #fr1-sm-haieplantee": "un abri pour les oiseaux",
   "Signaler les robinets qui fuient #hahn-reparieren": "moins d’eau gaspillée"
  },
  "ask|Coche la bonne réponse.": {
   "Comment choisit-on le projet de la classe ?": "On en discute, puis on vote.~Un seul élève décide.",
   "Comment sait-on si le projet marche ?": "On compte ou on mesure.~On fait une affiche.",
   "Quel but peut-on mesurer ?": "jeter 2 kg de moins~aimer la nature",
   "Qui peut agir ?": "toute la classe~seulement les adultes"
  }
 },
 "G3-230": {
  "match|Relie chaque outil à son usage.": {
   "la pointe de silex #fr3-pointesilex": "chasser avec une lance",
   "le biface #fr3-biface": "couper la viande et le bois",
   "le galet taillé #fr3-galettaille": "casser les os",
   "le harpon #fr3-harpon": "attraper les poissons",
   "l’aiguille en os #fr3-aiguilleos": "coudre les peaux"
  },
  "ask|Lis et coche.": {
   "Le biface est fait avec…": "une pierre~un bois dur",
   "Le harpon est taillé dans…": "un os ou un bois de renne~une pierre dure",
   "Le silex est…": "une pierre dure et coupante~un morceau de bois",
   "Pour tailler un silex, on…": "frappe avec une autre pierre~scie la pierre avec un couteau"
  },
  "pick|Que peut-on faire avec le feu ? Coche deux cases.": {
   "cueillir des noisettes": "non",
   "cuire la viande": "oui",
   "faire fuir les animaux": "oui",
   "faire pousser les baies": "non",
   "garder l’eau fraîche": "non",
   "polir un os": "non",
   "se chauffer": "oui",
   "s’éclairer la nuit": "oui"
  },
  "sort|Est-ce que le feu l’a permis ?": {
   "Boire à la rivière.": "sans le feu",
   "Cueillir des baies.": "sans le feu",
   "Durcir la pointe d’un bâton.": "grâce au feu",
   "Manger de la viande cuite.": "grâce au feu",
   "Ramasser des coquillages.": "sans le feu",
   "Se réunir au chaud le soir.": "grâce au feu",
   "Suivre un troupeau.": "sans le feu",
   "Tailler un silex.": "sans le feu",
   "Voir dans une grotte sombre.": "grâce au feu",
   "Éloigner les loups la nuit.": "grâce au feu"
  },
  "ask|": {
   "Comment fait-on des étincelles ?": "un silex contre une pierre riche en fer~deux morceaux de bois mouillé/un os contre du bois",
   "Comment peut-on allumer un feu ?": "en frottant du bois très vite~en frottant de l’herbe mouillée/en soufflant sur du bois froid",
   "Quel outil demande le plus de précision ?": "l’aiguille à chas~le galet taillé"
  }
 },
 "G3-231": {
  "ask|Coche la bonne réponse.": {
   "Avec quoi la tente est-elle faite ?": "des peaux et du bois~des planches et des tuiles",
   "Les nomades…": "changent souvent de lieu~restent toute la vie au même endroit",
   "Les vêtements sont en…": "peau et fourrure~coton et laine tissée",
   "Pourquoi se déplacent-ils ?": "pour suivre les animaux~pour vendre du blé",
   "Que cueillent-ils ?": "des baies et des racines~du blé semé dans un champ"
  },
  "cell|Que dit le texte ?": {
   "[Le groupe s’installe pour quelques semaines dans un abri sous un rocher. On mange du cheval, des noisettes et des racines. Il fait très froid : tout le monde porte des vêtements de fourrure. Au printemps, les troupeaux partent. Le groupe les suit, à pied, avec] se déplacer → ils ont…": "à pied",
   "[Le groupe s’installe pour quelques semaines dans un abri sous un rocher. On mange du cheval, des noisettes et des racines. Il fait très froid : tout le monde porte des vêtements de fourrure. Au printemps, les troupeaux partent. Le groupe les suit, à pied, avec] se loger → ils ont…": "un abri sous un rocher",
   "[Le groupe s’installe pour quelques semaines dans un abri sous un rocher. On mange du cheval, des noisettes et des racines. Il fait très froid : tout le monde porte des vêtements de fourrure. Au printemps, les troupeaux partent. Le groupe les suit, à pied, avec] se nourrir → ils ont…": "du cheval, des noisettes et des racines",
   "[Le groupe s’installe pour quelques semaines dans un abri sous un rocher. On mange du cheval, des noisettes et des racines. Il fait très froid : tout le monde porte des vêtements de fourrure. Au printemps, les troupeaux partent. Le groupe les suit, à pied, avec] s’habiller → ils ont…": "des vêtements de fourrure",
   "[Le groupe s’installe pour quelques semaines dans un abri sous un rocher. On mange du poisson, du cheval et des noisettes. Il fait très froid : tout le monde porte des vêtements de peau cousus. Au printemps, les troupeaux partent. Le groupe les suit, à pied, av] se déplacer → ils ont…": "à pied",
   "[Le groupe s’installe pour quelques semaines dans un abri sous un rocher. On mange du poisson, du cheval et des noisettes. Il fait très froid : tout le monde porte des vêtements de peau cousus. Au printemps, les troupeaux partent. Le groupe les suit, à pied, av] se loger → ils ont…": "un abri sous un rocher",
   "[Le groupe s’installe pour quelques semaines dans un abri sous un rocher. On mange du poisson, du cheval et des noisettes. Il fait très froid : tout le monde porte des vêtements de peau cousus. Au printemps, les troupeaux partent. Le groupe les suit, à pied, av] se nourrir → ils ont…": "du poisson, du cheval et des noisettes",
   "[Le groupe s’installe pour quelques semaines dans un abri sous un rocher. On mange du poisson, du cheval et des noisettes. Il fait très froid : tout le monde porte des vêtements de peau cousus. Au printemps, les troupeaux partent. Le groupe les suit, à pied, av] s’habiller → ils ont…": "des vêtements de peau cousus",
   "[Le groupe s’installe pour quelques semaines dans une tente de peaux. On mange du renne, des noisettes et des baies séchées. Il fait très froid : tout le monde porte des vêtements de fourrure. Au printemps, les troupeaux partent. Le groupe les suit, à pied, ave] se déplacer → ils ont…": "à pied",
   "[Le groupe s’installe pour quelques semaines dans une tente de peaux. On mange du renne, des noisettes et des baies séchées. Il fait très froid : tout le monde porte des vêtements de fourrure. Au printemps, les troupeaux partent. Le groupe les suit, à pied, ave] se loger → ils ont…": "une tente de peaux",
   "[Le groupe s’installe pour quelques semaines dans une tente de peaux. On mange du renne, des noisettes et des baies séchées. Il fait très froid : tout le monde porte des vêtements de fourrure. Au printemps, les troupeaux partent. Le groupe les suit, à pied, ave] se nourrir → ils ont…": "du renne, des noisettes et des baies séchées",
   "[Le groupe s’installe pour quelques semaines dans une tente de peaux. On mange du renne, des noisettes et des baies séchées. Il fait très froid : tout le monde porte des vêtements de fourrure. Au printemps, les troupeaux partent. Le groupe les suit, à pied, ave] s’habiller → ils ont…": "des vêtements de fourrure",
   "[Le groupe s’installe pour quelques semaines dans une tente de peaux. On mange du renne, du poisson et des baies séchées. Il fait très froid : tout le monde porte des vêtements de peau cousus. Au printemps, les troupeaux partent. Le groupe les suit, à pied, ave] se déplacer → ils ont…": "à pied",
   "[Le groupe s’installe pour quelques semaines dans une tente de peaux. On mange du renne, du poisson et des baies séchées. Il fait très froid : tout le monde porte des vêtements de peau cousus. Au printemps, les troupeaux partent. Le groupe les suit, à pied, ave] se loger → ils ont…": "une tente de peaux",
   "[Le groupe s’installe pour quelques semaines dans une tente de peaux. On mange du renne, du poisson et des baies séchées. Il fait très froid : tout le monde porte des vêtements de peau cousus. Au printemps, les troupeaux partent. Le groupe les suit, à pied, ave] se nourrir → ils ont…": "du renne, du poisson et des baies séchées",
   "[Le groupe s’installe pour quelques semaines dans une tente de peaux. On mange du renne, du poisson et des baies séchées. Il fait très froid : tout le monde porte des vêtements de peau cousus. Au printemps, les troupeaux partent. Le groupe les suit, à pied, ave] s’habiller → ils ont…": "des vêtements de peau cousus",
   "[Le groupe s’installe pour quelques semaines dans une tente de peaux. On mange du renne, du poisson et des racines. Il fait très froid : tout le monde porte des vêtements de peau cousus. Au printemps, les troupeaux partent. Le groupe les suit, à pied, avec ses ] se déplacer → ils ont…": "à pied",
   "[Le groupe s’installe pour quelques semaines dans une tente de peaux. On mange du renne, du poisson et des racines. Il fait très froid : tout le monde porte des vêtements de peau cousus. Au printemps, les troupeaux partent. Le groupe les suit, à pied, avec ses ] se loger → ils ont…": "une tente de peaux",
   "[Le groupe s’installe pour quelques semaines dans une tente de peaux. On mange du renne, du poisson et des racines. Il fait très froid : tout le monde porte des vêtements de peau cousus. Au printemps, les troupeaux partent. Le groupe les suit, à pied, avec ses ] se nourrir → ils ont…": "du renne, du poisson et des racines",
   "[Le groupe s’installe pour quelques semaines dans une tente de peaux. On mange du renne, du poisson et des racines. Il fait très froid : tout le monde porte des vêtements de peau cousus. Au printemps, les troupeaux partent. Le groupe les suit, à pied, avec ses ] s’habiller → ils ont…": "des vêtements de peau cousus"
  },
  "gap|Complète.": {
   "Les chasseurs-cueilleurs chassent et ___ des baies.": "cueillent",
   "Les nomades changent souvent de ___.": "lieu"
  },
  "tf|Vrai ou faux ?": {
   "Des humains vivaient à Tautavel il y a 450 000 ans.": "vrai",
   "Ils connaissent le feu.": "vrai",
   "Ils habitent au fond des grottes.": "faux",
   "Ils polissent leurs haches.": "faux",
   "Ils suivent les troupeaux.": "vrai",
   "Ils vivent dans des maisons de terre.": "faux",
   "Ils élèvent des moutons.": "faux",
   "Les humains du Paléolithique ne cultivent pas la terre.": "vrai"
  }
 },
 "G3-232": {
  "sort|Coche la bonne colonne.": {
   "27 av. J.-C. : Auguste devient le premier empereur": "avant J.-C.",
   "43 av. J.-C. : les Romains fondent Lyon": "avant J.-C.",
   "476 apr. J.-C. : la fin de l’Empire romain d’Occident": "après J.-C.",
   "52 av. J.-C. : le siège d’Alésia": "avant J.-C.",
   "800 apr. J.-C. : Charlemagne devient empereur": "après J.-C.",
   "987 apr. J.-C. : Hugues Capet devient roi": "après J.-C.",
   "vers 600 av. J.-C. : des marins grecs fondent Marseille": "avant J.-C."
  },
  "ask|": {
   "La première année de notre ère est…": "l’an 1~l’an 0",
   "Laquelle de ces dates est la plus ancienne ?": "1000 av. J.-C.~500 av. J.-C.",
   "Laquelle de ces dates vient en premier ?": "476 apr. J.-C.~987 apr. J.-C.",
   "Le siège d’Alésia a lieu en 52 av. J.-C. Et en 60 av. J.-C. ?": "il n’a pas encore eu lieu~il est déjà terminé",
   "L’Antiquité vient…": "après la Préhistoire~avant la Préhistoire",
   "L’année 27 av. J.-C. vient…": "après 52 av. J.-C.~avant 52 av. J.-C.",
   "L’année 476 apr. J.-C. vient…": "après 27 av. J.-C.~avant 27 av. J.-C.",
   "Quelle année vient juste après l’an 1 av. J.-C. ?": "l’an 1 apr. J.-C.~l’an 0",
   "Quelle date est la plus ancienne ?": "600 av. J.-C.~52 av. J.-C.",
   "Quelle date vient en premier ?": "52 av. J.-C.~52 apr. J.-C.",
   "Quelle est la date la plus ancienne ?": "100 av. J.-C.~800 apr. J.-C."
  },
  "fill|Calcule la durée.": {
   "de 476 à 1000 :": "524 ans",
   "de 476 à 800 :": "324 ans",
   "de 476 à 987 :": "511 ans",
   "de 52 av. J.-C. à 27 av. J.-C. :": "25 ans",
   "de 52 av. J.-C. à 43 av. J.-C. :": "9 ans",
   "de 600 av. J.-C. à 27 av. J.-C. :": "573 ans",
   "de 600 av. J.-C. à 43 av. J.-C. :": "557 ans",
   "de 600 av. J.-C. à 52 av. J.-C. :": "548 ans",
   "de 800 à 1429 :": "629 ans",
   "de 800 à 987 :": "187 ans"
  },
  "fill|Combien de centimètres sur cette frise ?": {
   "depuis Lascaux, environ :": "21 cm",
   "depuis la première écriture, un peu plus de :": "5 cm"
  }
 },
 "G3-233": {
  "ask|": {
   "Avec quoi fait-on du noir ?": "du charbon~de l’argile rouge",
   "Avec quoi peint-on ?": "les doigts ou un tampon de peau~un rouleau en métal",
   "Comment fait-on une main négative ?": "On souffle de la couleur autour de la main.~On trempe la main dans la couleur.",
   "Où sont ces peintures ?": "sur les parois d’une grotte~sur les murs d’un château",
   "Quel animal ne voit-on pas ?": "la girafe~le lion/le taureau"
  },
  "sort|Coche la bonne colonne.": {
   "C’était une grande fête.": "on l’imagine",
   "Le noir vient parfois du charbon.": "on le sait",
   "Le rouge vient de l’ocre.": "on le sait",
   "Les enfants chantaient devant.": "on l’imagine",
   "Les peintures ont environ 21 000 ans.": "on le sait",
   "Les peintures ont environ 36 000 ans.": "on le sait",
   "L’artiste avait douze ans.": "on l’imagine",
   "On a découvert Chauvet en 1994.": "on le sait",
   "On a découvert Lascaux en 1940.": "on le sait",
   "On a peint des animaux.": "on le sait",
   "On demandait une bonne chasse.": "on l’imagine",
   "On peignait pour décorer.": "on l’imagine"
  }
 },
 "G3-238": {
  "match|Relie chaque service à son rôle.": {
   "la mairie #fr1-om-mairie": "s’occuper de la commune",
   "la police #fr3-voiturepolice": "protéger et faire respecter la loi",
   "le Samu #fr3-ambulance3": "secourir une personne malade ou blessée, en danger",
   "les pompiers #fr3-camionpompiers": "éteindre un feu",
   "l’école #fr1-om-ecole": "apprendre"
  },
  "ask|Coche la bonne réponse.": {
   "Les services publics aident…": "tout le monde~seulement les adultes",
   "Peut-on appeler le 18 pour jouer ?": "non, jamais~oui, une fois",
   "Quel numéro marche dans toute l’Europe ?": "le 112~le 12",
   "Quel numéro pour le Samu ?": "le 15~le 51",
   "Quel numéro pour les pompiers ?": "le 18~le 81"
  },
  "sort|Quel service appelles-tu d’abord ?": {
   "De la fumée sort d’une maison.": "pompiers, 18",
   "Quelqu’un casse une vitrine et prend des bijoux.": "police, 17",
   "Un arbre brûle au parc.": "pompiers, 18",
   "Un passant est menacé dans la rue.": "police, 17",
   "Une dame a très mal à la poitrine.": "Samu, 15",
   "Une personne respire très mal.": "Samu, 15"
  },
  "gap|Complète.": {
   "Il est payé avec les ___.": "impôts",
   "Un service ___ sert tout le monde.": "public"
  },
  "ask|": {
   "Avec quel numéro écrit-on un message quand on n’entend pas ?": "le 114~le 14/le 411",
   "Ces numéros sont…": "gratuits~interdits aux enfants/très chers"
  },
  "cell|Prépare ton appel.": {
   "[De la fumée noire sort du garage du voisin.] Le numéro → je dis": "le 18 (ou le 112)",
   "[Ta grand-mère est tombée dans la cuisine. Elle ne répond pas.] Le numéro → je dis": "le 15 (ou le 112)",
   "[Un automobiliste est blessé sur la route.] Le numéro → je dis": "le 15 (ou le 18, le 112)",
   "[Un feu commence dans la poubelle du parc.] Le numéro → je dis": "le 18 (ou le 112)",
   "[Un monsieur a très mal à la poitrine au marché.] Le numéro → je dis": "le 15 (ou le 112)"
  },
  "pick|Au téléphone, que faut-il faire ? Coche trois cases.": {
   "attendre avant de raccrocher": "oui",
   "crier sans parler": "non",
   "donner l’adresse": "oui",
   "faire une blague": "non",
   "mentir": "non",
   "parler lentement": "oui",
   "raccrocher tout de suite": "non",
   "répondre aux questions": "oui"
  }
 },
 "G3-240": {
  "sort|Regarde la couleur et coche.": {
   "Lille et ses environs": "beaucoup",
   "Lyon et la vallée du Rhône": "beaucoup",
   "Marseille et la côte": "beaucoup",
   "Paris et sa région": "beaucoup",
   "la Haute-Corse": "peu",
   "la Lozère, dans le Massif central": "peu",
   "le sud des Alpes": "peu"
  },
  "ask|": {
   "Beaucoup de gens habitent près…": "des grandes villes~des hautes montagnes",
   "La France compte environ…": "69 millions d’habitants~6 millions d’habitants",
   "La densité, c’est le nombre…": "d’habitants pour 1 km²~de maisons dans un village",
   "Où vivent peu d’habitants ?": "en haute montagne~à Paris",
   "Une couleur très claire veut dire…": "peu d’habitants pour 1 km²~beaucoup d’habitants pour 1 km²"
  },
  "match|Relie le lieu à une raison.": {
   "la côte méditerranéenne": "un climat doux, des ports",
   "la région de Paris": "une très grande ville, beaucoup d’emplois",
   "la vallée du Rhône": "un fleuve, des plaines, des routes",
   "les Alpes du Sud": "des pentes, un hiver froid"
  },
  "fill|Calcule.": {
   "sur 10 km², en Guyane, environ :": "40 habitants",
   "sur 2 km², en Guyane, environ :": "8 habitants",
   "sur 3 km², en Guyane, environ :": "12 habitants",
   "sur 4 km², en Guyane, environ :": "16 habitants",
   "sur 5 km², en Guyane, environ :": "20 habitants"
  }
 },
 "G3-241": {
  "match|Relie chaque question à sa réponse.": {
   "[Hier soir, la chorale de l’école a chanté à la médiathèque. Elle fêtait la fin des travaux.] Où ?": "à la médiathèque",
   "[Hier soir, la chorale de l’école a chanté à la médiathèque. Elle fêtait la fin des travaux.] Pourquoi ?": "pour fêter la fin des travaux",
   "[Hier soir, la chorale de l’école a chanté à la médiathèque. Elle fêtait la fin des travaux.] Quand ?": "hier soir",
   "[Hier soir, la chorale de l’école a chanté à la médiathèque. Elle fêtait la fin des travaux.] Qui ?": "la chorale de l’école",
   "[Hier soir, la chorale de l’école a chanté à la médiathèque. Elle fêtait la fin des travaux.] Quoi ?": "elle a chanté",
   "[Jeudi, des bénévoles ont nettoyé la plage. Ils voulaient protéger les oiseaux.] Où ?": "à la plage",
   "[Jeudi, des bénévoles ont nettoyé la plage. Ils voulaient protéger les oiseaux.] Pourquoi ?": "pour protéger les oiseaux",
   "[Jeudi, des bénévoles ont nettoyé la plage. Ils voulaient protéger les oiseaux.] Quand ?": "jeudi",
   "[Jeudi, des bénévoles ont nettoyé la plage. Ils voulaient protéger les oiseaux.] Qui ?": "des bénévoles",
   "[Jeudi, des bénévoles ont nettoyé la plage. Ils voulaient protéger les oiseaux.] Quoi ?": "ils ont nettoyé la plage",
   "[Lundi, la maire a fermé la rue du Pont aux voitures. Une grande branche risquait de tomber.] Où ?": "rue du Pont",
   "[Lundi, la maire a fermé la rue du Pont aux voitures. Une grande branche risquait de tomber.] Pourquoi ?": "une branche risquait de tomber",
   "[Lundi, la maire a fermé la rue du Pont aux voitures. Une grande branche risquait de tomber.] Quand ?": "lundi",
   "[Lundi, la maire a fermé la rue du Pont aux voitures. Une grande branche risquait de tomber.] Qui ?": "la maire",
   "[Lundi, la maire a fermé la rue du Pont aux voitures. Une grande branche risquait de tomber.] Quoi ?": "elle a fermé la rue",
   "[Mardi, la classe de CE2 a planté douze arbres dans la cour. Les élèves voulaient avoir de l’ombre en été.] Où ?": "dans la cour",
   "[Mardi, la classe de CE2 a planté douze arbres dans la cour. Les élèves voulaient avoir de l’ombre en été.] Pourquoi ?": "pour avoir de l’ombre en été",
   "[Mardi, la classe de CE2 a planté douze arbres dans la cour. Les élèves voulaient avoir de l’ombre en été.] Quand ?": "mardi",
   "[Mardi, la classe de CE2 a planté douze arbres dans la cour. Les élèves voulaient avoir de l’ombre en été.] Qui ?": "la classe de CE2",
   "[Mardi, la classe de CE2 a planté douze arbres dans la cour. Les élèves voulaient avoir de l’ombre en été.] Quoi ?": "elle a planté douze arbres",
   "[Samedi, les pompiers ont ouvert leur caserne aux habitants. Ils voulaient montrer leur métier.] Où ?": "à la caserne",
   "[Samedi, les pompiers ont ouvert leur caserne aux habitants. Ils voulaient montrer leur métier.] Pourquoi ?": "pour montrer leur métier",
   "[Samedi, les pompiers ont ouvert leur caserne aux habitants. Ils voulaient montrer leur métier.] Quand ?": "samedi",
   "[Samedi, les pompiers ont ouvert leur caserne aux habitants. Ils voulaient montrer leur métier.] Qui ?": "les pompiers",
   "[Samedi, les pompiers ont ouvert leur caserne aux habitants. Ils voulaient montrer leur métier.] Quoi ?": "ils ont ouvert leur caserne"
  },
  "ask|": {
   "Celui ou celle qui écrit un article s’appelle…": "un ou une journaliste~un ou une bibliothécaire",
   "Pour savoir si c’est vrai, on…": "vérifie auprès d’une autre source~demande à un seul ami",
   "Un article raconte…": "un fait~une histoire inventée"
  },
  "cell|Complète le tableau.": {
   "[Hier soir, la chorale de l’école a chanté à la médiathèque. Elle fêtait la fin des travaux.] Où ? → réponse": "à la médiathèque",
   "[Hier soir, la chorale de l’école a chanté à la médiathèque. Elle fêtait la fin des travaux.] Pourquoi ? → réponse": "pour fêter la fin des travaux",
   "[Hier soir, la chorale de l’école a chanté à la médiathèque. Elle fêtait la fin des travaux.] Quand ? → réponse": "hier soir",
   "[Hier soir, la chorale de l’école a chanté à la médiathèque. Elle fêtait la fin des travaux.] Qui ? → réponse": "la chorale de l’école",
   "[Hier soir, la chorale de l’école a chanté à la médiathèque. Elle fêtait la fin des travaux.] Quoi ? → réponse": "elle a chanté",
   "[Jeudi, des bénévoles ont nettoyé la plage. Ils voulaient protéger les oiseaux.] Où ? → réponse": "à la plage",
   "[Jeudi, des bénévoles ont nettoyé la plage. Ils voulaient protéger les oiseaux.] Pourquoi ? → réponse": "pour protéger les oiseaux",
   "[Jeudi, des bénévoles ont nettoyé la plage. Ils voulaient protéger les oiseaux.] Quand ? → réponse": "jeudi",
   "[Jeudi, des bénévoles ont nettoyé la plage. Ils voulaient protéger les oiseaux.] Qui ? → réponse": "des bénévoles",
   "[Jeudi, des bénévoles ont nettoyé la plage. Ils voulaient protéger les oiseaux.] Quoi ? → réponse": "ils ont nettoyé la plage",
   "[Lundi, la maire a fermé la rue du Pont aux voitures. Une grande branche risquait de tomber.] Où ? → réponse": "rue du Pont",
   "[Lundi, la maire a fermé la rue du Pont aux voitures. Une grande branche risquait de tomber.] Pourquoi ? → réponse": "une branche risquait de tomber",
   "[Lundi, la maire a fermé la rue du Pont aux voitures. Une grande branche risquait de tomber.] Quand ? → réponse": "lundi",
   "[Lundi, la maire a fermé la rue du Pont aux voitures. Une grande branche risquait de tomber.] Qui ? → réponse": "la maire",
   "[Lundi, la maire a fermé la rue du Pont aux voitures. Une grande branche risquait de tomber.] Quoi ? → réponse": "elle a fermé la rue",
   "[Mardi, la classe de CE2 a planté douze arbres dans la cour. Les élèves voulaient avoir de l’ombre en été.] Où ? → réponse": "dans la cour",
   "[Mardi, la classe de CE2 a planté douze arbres dans la cour. Les élèves voulaient avoir de l’ombre en été.] Pourquoi ? → réponse": "pour avoir de l’ombre en été",
   "[Mardi, la classe de CE2 a planté douze arbres dans la cour. Les élèves voulaient avoir de l’ombre en été.] Quand ? → réponse": "mardi",
   "[Mardi, la classe de CE2 a planté douze arbres dans la cour. Les élèves voulaient avoir de l’ombre en été.] Qui ? → réponse": "la classe de CE2",
   "[Mardi, la classe de CE2 a planté douze arbres dans la cour. Les élèves voulaient avoir de l’ombre en été.] Quoi ? → réponse": "elle a planté douze arbres",
   "[Samedi, les pompiers ont ouvert leur caserne aux habitants. Ils voulaient montrer leur métier.] Où ? → réponse": "à la caserne",
   "[Samedi, les pompiers ont ouvert leur caserne aux habitants. Ils voulaient montrer leur métier.] Pourquoi ? → réponse": "pour montrer leur métier",
   "[Samedi, les pompiers ont ouvert leur caserne aux habitants. Ils voulaient montrer leur métier.] Quand ? → réponse": "samedi",
   "[Samedi, les pompiers ont ouvert leur caserne aux habitants. Ils voulaient montrer leur métier.] Qui ? → réponse": "les pompiers",
   "[Samedi, les pompiers ont ouvert leur caserne aux habitants. Ils voulaient montrer leur métier.] Quoi ? → réponse": "ils ont ouvert leur caserne"
  },
  "sort|Un fait ou un avis ? Coche.": {
   "C’est la plus belle fête du monde.": "un avis",
   "Douze élèves sont venus.": "un fait",
   "Je trouve le film ennuyeux.": "un avis",
   "La bibliothèque ouvre à neuf heures.": "un fait",
   "La plage mesure deux kilomètres.": "un fait",
   "Les frites sont meilleures que le riz.": "un avis"
  },
  "fill|Écris un titre.": {
   "Mon titre :": "court, il dit l’essentiel"
  }
 },
 "G3-413": {
  "ask|": {
   "La ligne violette montre…": "le tramway~une piste cyclable",
   "Sur ce plan, le nord est…": "en haut~en bas",
   "Un plan montre le quartier…": "vu du dessus~vu de face"
  },
  "ask|Suis le trajet. Où arrives-tu ?": {
   "Pars de la boulangerie, suis la rue du Marché vers l’est pendant 600 m.": "la gare~la mairie/le parc",
   "Pars de la gare, suis la rue du Marché vers l’ouest pendant 300 m.": "l’arrêt de tramway~la médiathèque/l’école",
   "Pars de la mairie, suis la rue des Écoles vers l’est pendant 200 m.": "la médiathèque~la boulangerie/le stade",
   "Pars de la mairie, suis l’avenue du Parc vers le sud pendant 200 m.": "l’arrêt de tramway~la médiathèque/l’école",
   "Pars de l’école, suis la rue des Écoles vers l’est pendant 400 m.": "la mairie~la gare/le stade"
  },
  "fill|Compte les carreaux le long des rues.": {
   "de la boulangerie à l’arrêt de tramway :": "300 m",
   "de la mairie à la médiathèque :": "200 m",
   "de la mairie à l’arrêt de tramway :": "200 m",
   "de l’arrêt de tramway à la gare :": "300 m",
   "de l’école à la boulangerie :": "300 m",
   "de l’école à la mairie :": "400 m"
  }
 },
 "G3-414": {
  "ask|Coche la bonne réponse.": {
   "La Seine se jette dans…": "la Manche~la mer Méditerranée",
   "Le Rhône se jette dans…": "la mer Méditerranée~la Manche",
   "Le plus long fleuve de France est…": "la Loire~la Seine",
   "L’endroit où naît un fleuve est…": "sa source~son delta",
   "Un fleuve se jette…": "dans la mer~dans une autre rivière"
  },
  "cell|Complète le tableau.": {
   "la Garonne / Toulouse → se jette dans…": "l’océan Atlantique",
   "la Garonne → se jette dans…": "l’océan Atlantique",
   "la Garonne → ville": "Toulouse",
   "la Loire / Nantes → se jette dans…": "l’océan Atlantique",
   "la Loire → se jette dans…": "l’océan Atlantique",
   "la Loire → ville": "Nantes",
   "la Seine / Paris → se jette dans…": "la Manche",
   "la Seine → se jette dans…": "la Manche",
   "la Seine → ville": "Paris",
   "le Rhin / Strasbourg → se jette dans…": "la mer du Nord",
   "le Rhin → se jette dans…": "la mer du Nord",
   "le Rhin → ville": "Strasbourg",
   "le Rhône / Lyon → se jette dans…": "la mer Méditerranée",
   "le Rhône → se jette dans…": "la mer Méditerranée",
   "le Rhône → ville": "Lyon"
  },
  "cell|La fiche du Maroni": {
   "frontière avec… → réponse": "le Suriname",
   "longueur → réponse": "plus de 600 km",
   "se jette dans… → réponse": "l’océan Atlantique",
   "source → réponse": "dans la forêt, au sud",
   "ville → réponse": "Saint-Laurent-du-Maroni"
  },
  "ask|": {
   "La fin d’un fleuve s’appelle…": "l’embouchure~la source",
   "Le Rhône forme en Camargue…": "un delta~un lac de montagne",
   "Une rivière se jette…": "dans un autre cours d’eau~toujours dans la mer"
  }
 },
 "G3-415": {
  "ask|Coche la bonne réponse.": {
   "Le conseil est élu pour…": "six ans~un an",
   "Le maire est…": "une femme ou un homme~toujours un homme",
   "Où travaille le maire ?": "à la mairie~à la préfecture",
   "Qui peut assister à une séance ?": "tous les habitants~seulement les élus",
   "Qui élit le maire ?": "le conseil municipal~le président de la République"
  },
  "gap|Complète le texte.": {
   "Il est élu pour ___ ans.": "six",
   "Le conseil choisit ensuite le ___ et ses ….": "maire",
   "Le conseil choisit ensuite le … et ses ___.": "adjoints",
   "Les habitants votent pour élire le ___ municipal.": "conseil"
  },
  "sort|Qui s’en occupe ? Coche.": {
   "La cantine de l’école": "la commune",
   "La rue du village": "la commune",
   "Le collège": "pas la commune",
   "Le lycée": "pas la commune",
   "Le mariage à la mairie": "la commune",
   "Le parc de jeux": "la commune",
   "Les billets de banque": "pas la commune",
   "Les lois du pays": "pas la commune",
   "L’armée": "pas la commune",
   "L’école élémentaire": "la commune"
  }
 },
 "G3-416": {
  "ask|Coche la bonne réponse.": {
   "Cette frise montre…": "le Moyen Âge~la Préhistoire",
   "Entre 1300 et 1400, il y a…": "cent ans~dix ans",
   "Le premier roi capétien est…": "Hugues Capet~Louis XI",
   "Les Valois règnent…": "après les Capétiens directs~avant les Capétiens directs",
   "Sur la frise, le temps avance…": "vers la droite~vers la gauche"
  },
  "sort|Capétien direct ou Valois ? Coche.": {
   "Charles V, roi en 1364": "Valois",
   "Charles VII, roi en 1422": "Valois",
   "Hugues Capet, roi en 987": "Capétien direct",
   "Jean le Bon, roi en 1350": "Valois",
   "Louis IX, roi en 1226": "Capétien direct",
   "Louis VI, roi en 1108": "Capétien direct",
   "Louis XI, roi en 1461": "Valois",
   "Philippe Auguste, roi en 1180": "Capétien direct",
   "Philippe VI, roi en 1328": "Valois",
   "Philippe le Bel, roi en 1285": "Capétien direct"
  },
  "fill|Calcule.": {
   "Capétiens directs, de 987 à 1328 :": "341 ans"
  },
  "ask|": {
   "Entre Louis IX et Louis XI, il y a environ…": "deux siècles~deux ans/dix siècles",
   "Hugues Capet et Philippe Auguste sont…": "de la même famille~des Valois/des empereurs",
   "Qui règne juste avant les Valois ?": "Charles IV, un Capétien direct~Hugues Capet/Louis XI"
  },
  "ask|Lis l’arbre et coche.": {
   "Charles de Valois est… de Philippe VI.": "le père~le fils/le frère",
   "Isabelle est… de Charles IV.": "la sœur~la cousine/la mère",
   "Louis X, Philippe V et Charles IV sont…": "frères~cousins/le père et ses fils",
   "Philippe III est… de Charles IV.": "le grand-père~le cousin/le frère",
   "Philippe VI et Charles IV sont…": "cousins~frères/père et fils"
  }
 },
 "G3-418": {
  "sort|Cela existe-t-il au Moyen Âge ?": {
   "l’adoubement #fr3-adoubement": "existe",
   "un château fort #fr3-chateaufort": "existe",
   "un dragon #fr3-dragonfilm": "n’existe pas",
   "un tournoi #fr3-tournoi": "existe",
   "un téléphone #fr1-om-smartphone": "n’existe pas",
   "une armure #fr3-chevalierarmure": "existe",
   "une voiture #vehicles/car": "n’existe pas"
  },
  "ask|Coche la bonne réponse.": {
   "Le chevalier se déplace…": "à cheval~en charrette",
   "Le chevalier sert souvent…": "un seigneur~un marchand",
   "L’adoubement, c’est…": "le jour où l’on devient chevalier~un tournoi entre seigneurs",
   "Un château fort sert…": "à se protéger~à vendre les récoltes",
   "Un tournoi est…": "un jeu de combat devant un public~une fête religieuse"
  },
  "cell|Trouve les deux erreurs.": {
   "[La dame Isaure habite un château fort. Elle allume la lampe électrique. Elle écrit avec une plume. Un dragon garde sa porte.]  → erreur": "la lampe électrique¦un dragon",
   "[La dame Isaure habite un château fort. Elle allume la lampe électrique. Elle écrit avec une plume. Un dragon garde sa porte.]  → pourquoi ?": "cela n’existe pas au Moyen Âge¦c’est inventé ou inconnu à l’époque",
   "[Le chevalier Arnaud dort dans un château fort. Il regarde l’heure sur sa montre. Puis il monte à cheval. Au tournoi, il mange des frites.]  → erreur": "des frites¦sa montre",
   "[Le chevalier Arnaud dort dans un château fort. Il regarde l’heure sur sa montre. Puis il monte à cheval. Au tournoi, il mange des frites.]  → pourquoi ?": "cela n’existe pas au Moyen Âge¦c’est inventé ou inconnu à l’époque",
   "[Le chevalier Thibaud garde le pont du château. Il porte des lunettes de soleil. Il se bat contre un géant de pierre.]  → erreur": "des lunettes de soleil¦un géant de pierre",
   "[Le chevalier Thibaud garde le pont du château. Il porte des lunettes de soleil. Il se bat contre un géant de pierre.]  → pourquoi ?": "cela n’existe pas au Moyen Âge¦c’est inventé ou inconnu à l’époque",
   "[Le jeune Gui reçoit son épée. Il met son armure. Il prend une photo. Puis il boit une potion et devient invisible.]  → erreur": "une photo¦une potion",
   "[Le jeune Gui reçoit son épée. Il met son armure. Il prend une photo. Puis il boit une potion et devient invisible.]  → pourquoi ?": "cela n’existe pas au Moyen Âge¦c’est inventé ou inconnu à l’époque",
   "[Le seigneur part à la chasse à cheval. Il parle à son ami au téléphone. Le soir, on mange du pain et du chocolat.]  → erreur": "au téléphone¦du chocolat",
   "[Le seigneur part à la chasse à cheval. Il parle à son ami au téléphone. Le soir, on mange du pain et du chocolat.]  → pourquoi ?": "cela n’existe pas au Moyen Âge¦c’est inventé ou inconnu à l’époque"
  },
  "tf|Vrai ou faux ?": {
   "Des châteaux forts existent encore.": "vrai",
   "Un tournoi est une bataille de la guerre.": "faux",
   "Un paysan devient souvent chevalier.": "faux",
   "Un chevalier en armure marche et court.": "vrai",
   "Un chevalier porte son armure toute la journée.": "faux",
   "Un futur chevalier apprend longtemps.": "vrai",
   "Un chevalier tombé ne peut pas se relever.": "faux",
   "Une armure pèse environ 25 kg.": "vrai"
  },
  "pick|Où vérifier ? Coche trois cases.": {
   "un château visité": "oui",
   "un dessin animé": "non",
   "un déguisement": "non",
   "un jeu vidéo": "non",
   "un livre documentaire": "oui",
   "un musée": "oui",
   "un texte ancien": "oui"
  }
 },
 "G3-419": {
  "ask|Lis et coche.": {
   "[Biscuits au chocolat Ingrédients farine de blé, sucre, chocolat (sucre, cacao), beurre, œufs, sel. Peut contenir des noisettes. pour 100 g matières grasses 22 g sucres 34 g fibres 3 g sel 0,6 g] Pourquoi le premier ingrédient est-il en tête ?": "Il y en a le plus.~Il coûte le plus cher.",
   "[Biscuits au chocolat Ingrédients farine de blé, sucre, chocolat (sucre, cacao), beurre, œufs, sel. Peut contenir des noisettes. pour 100 g matières grasses 22 g sucres 34 g fibres 3 g sel 0,6 g] Quel ingrédient est écrit en premier ?": "la farine de blé~le sel",
   "[Biscuits au chocolat Ingrédients farine de blé, sucre, chocolat (sucre, cacao), beurre, œufs, sel. Peut contenir des noisettes. pour 100 g matières grasses 22 g sucres 34 g fibres 3 g sel 0,6 g] Un mot en gras dans la liste, c’est…": "un allergène~un ingrédient moins cher",
   "[Pain aux graines Ingrédients farine de blé, eau, graines de sésame, levure, sel. pour 100 g matières grasses 5 g sucres 3 g fibres 6 g sel 1,2 g] Pourquoi le premier ingrédient est-il en tête ?": "Il y en a le plus.~Il coûte le plus cher.",
   "[Pain aux graines Ingrédients farine de blé, eau, graines de sésame, levure, sel. pour 100 g matières grasses 5 g sucres 3 g fibres 6 g sel 1,2 g] Quel ingrédient est écrit en premier ?": "la farine de blé~le sel",
   "[Pain aux graines Ingrédients farine de blé, eau, graines de sésame, levure, sel. pour 100 g matières grasses 5 g sucres 3 g fibres 6 g sel 1,2 g] Un mot en gras dans la liste, c’est…": "un allergène~un ingrédient moins cher",
   "[Pétales de blé au miel Ingrédients blé complet 70 %, sucre, miel, sel. Peut contenir des arachides. pour 100 g matières grasses 2 g sucres 24 g fibres 8 g sel 0,8 g] Pourquoi le premier ingrédient est-il en tête ?": "Il y en a le plus.~Il coûte le plus cher.",
   "[Pétales de blé au miel Ingrédients blé complet 70 %, sucre, miel, sel. Peut contenir des arachides. pour 100 g matières grasses 2 g sucres 24 g fibres 8 g sel 0,8 g] Quel ingrédient est écrit en premier ?": "le blé~le sel",
   "[Pétales de blé au miel Ingrédients blé complet 70 %, sucre, miel, sel. Peut contenir des arachides. pour 100 g matières grasses 2 g sucres 24 g fibres 8 g sel 0,8 g] Un mot en gras dans la liste, c’est…": "un allergène~un ingrédient moins cher",
   "[Yaourt nature Ingrédients lait, ferments du lait. pour 100 g matières grasses 3 g sucres 5 g fibres 0 g sel 0,1 g] Pourquoi le premier ingrédient est-il en tête ?": "Il y en a le plus.~Il coûte le plus cher.",
   "[Yaourt nature Ingrédients lait, ferments du lait. pour 100 g matières grasses 3 g sucres 5 g fibres 0 g sel 0,1 g] Quel ingrédient est écrit en premier ?": "le lait~le sel",
   "[Yaourt nature Ingrédients lait, ferments du lait. pour 100 g matières grasses 3 g sucres 5 g fibres 0 g sel 0,1 g] Un mot en gras dans la liste, c’est…": "un allergène~un ingrédient moins cher"
  },
  "ask|": {
   "Où sont écrits les allergènes ?": "dans la liste des ingrédients~à côté du prix",
   "Pourquoi compare-t-on toujours 100 g ?": "pour comparer la même quantité~parce que tout pèse 100 g",
   "Un morceau de sucre pèse 6 g. Dans 24 g, il y a…": "4 morceaux~2 morceaux/24 morceaux"
  },
  "ask|Coche la bonne réponse.": {
   "[Biscuits au chocolat Ingrédients farine de blé, sucre, chocolat (sucre, cacao), beurre, œufs, sel. Peut contenir des noisettes. pour 100 g matières grasses 22 g sucres 34 g fibres 3 g sel 0,6 g] Noé est allergique au lait. Peut-il en manger ?": "non~oui",
   "[Biscuits au chocolat Ingrédients farine de blé, sucre, chocolat (sucre, cacao), beurre, œufs, sel. Peut contenir des noisettes. pour 100 g matières grasses 22 g sucres 34 g fibres 3 g sel 0,6 g] Quel aliment peut-on lui proposer ?": "compote de pommes~biscuits au chocolat",
   "[Biscuits au chocolat Ingrédients farine de blé, sucre, chocolat (sucre, cacao), beurre, œufs, sel. Peut contenir des noisettes. pour 100 g matières grasses 22 g sucres 34 g fibres 3 g sel 0,6 g] Tom est allergique aux œufs. Peut-il en manger ?": "non~oui",
   "[Pain aux graines Ingrédients farine de blé, eau, graines de sésame, levure, sel. pour 100 g matières grasses 5 g sucres 3 g fibres 6 g sel 1,2 g] Quel aliment peut-on lui proposer ?": "pétales de blé au miel~pain aux graines",
   "[Pain aux graines Ingrédients farine de blé, eau, graines de sésame, levure, sel. pour 100 g matières grasses 5 g sucres 3 g fibres 6 g sel 1,2 g] Sami est allergique au sésame. Peut-il en manger ?": "non~oui",
   "[Pétales de blé au miel Ingrédients blé complet 70 %, sucre, miel, sel. Peut contenir des arachides. pour 100 g matières grasses 2 g sucres 24 g fibres 8 g sel 0,8 g] Lina est allergique au blé. Peut-elle en manger ?": "non~oui",
   "[Pétales de blé au miel Ingrédients blé complet 70 %, sucre, miel, sel. Peut contenir des arachides. pour 100 g matières grasses 2 g sucres 24 g fibres 8 g sel 0,8 g] Quel aliment peut-on lui proposer ?": "yaourt nature~pétales de blé au miel",
   "[Yaourt nature Ingrédients lait, ferments du lait. pour 100 g matières grasses 3 g sucres 5 g fibres 0 g sel 0,1 g] Jade est allergique au lait. Peut-elle en manger ?": "non~oui",
   "[Yaourt nature Ingrédients lait, ferments du lait. pour 100 g matières grasses 3 g sucres 5 g fibres 0 g sel 0,1 g] Quel aliment peut-on lui proposer ?": "pain aux graines~yaourt nature"
  }
 },
 "G3-421": {
  "ask|Observe et coche.": {
   "[aux bords pliés à plat] Où pose-t-on les pièces ?": "au milieu du pont~au bord du pont",
   "[aux bords pliés à plat] Quel pont fléchit ?": "le pont à plat~le pont aux bords pliés",
   "[aux bords pliés à plat] Qu’a-t-on changé entre les deux ponts ?": "la forme du papier~la taille de la feuille",
   "[en accordéon à plat] Où pose-t-on les pièces ?": "au milieu du pont~au bord du pont",
   "[en accordéon à plat] Quel pont fléchit ?": "le pont à plat~le pont en accordéon",
   "[en accordéon à plat] Qu’a-t-on changé entre les deux ponts ?": "la forme du papier~la taille de la feuille",
   "[roulé en tubes à plat] Où pose-t-on les pièces ?": "au milieu du pont~au bord du pont",
   "[roulé en tubes à plat] Quel pont fléchit ?": "le pont à plat~le pont roulé en tubes",
   "[roulé en tubes à plat] Qu’a-t-on changé entre les deux ponts ?": "la forme du papier~la taille de la feuille"
  }
 },
 "G3-428": {
  "ask|": {
   "J’ouvre le circuit. La lampe…": "s’éteint~brille plus fort",
   "Peut-on ouvrir un appareil branché sur une prise ?": "non, jamais~oui, si on fait vite",
   "Pour que la lampe éclaire, le circuit doit être…": "fermé~ouvert",
   "Qui donne le mouvement ?": "mon pouce~une pile",
   "Qu’est-ce qui donne l’énergie ?": "les piles~l’interrupteur",
   "Qu’est-ce qui frappe le timbre ?": "le marteau~le levier",
   "À quoi sert la sonnette ?": "à prévenir les piétons~à freiner"
  },
  "gap|Complète.": {
   "Le ___ serre les piles pour qu’elles se touchent.": "ressort",
   "Le courant part des ___ et traverse l’…, qui éclaire alors.": "piles",
   "Le courant part des … et traverse l’___, qui éclaire alors.": "ampoule",
   "Pour allumer la lampe, je pousse l’___.": "interrupteur"
  },
  "cell|Cherche la panne.": {
   "Les piles sont-elles dans le bon sens ? → ce que je fais": "je les retourne",
   "Les piles sont-elles usées ? → ce que je fais": "je mets des piles neuves",
   "L’ampoule est-elle grillée ? → ce que je fais": "je change l’ampoule"
  }
 },
 "G3-429": {
  "match|Relie chaque personne à son travail.": {
   "la grutière #fr3-grutiere": "conduit une grue",
   "la mécanicienne #fr3-mecanicienne": "répare des moteurs",
   "la pompière #fr3-pompiere": "éteint le feu",
   "la sage-femme #fr3-sagefemme": "aide les bébés à naître",
   "le maître #fr3-maitrecp": "apprend à lire aux élèves",
   "l’agricultrice #fr3-agricultrice": "cultive la terre"
  },
  "tf|Vrai ou faux ?": {
   "Tous les métiers sont ouverts aux filles et aux garçons.": "vrai",
   "Seules les femmes font la classe.": "faux",
   "Réparer un moteur est un travail d’homme.": "faux",
   "Des hommes sont sages-femmes.": "vrai",
   "Une femme ne peut pas être pompière.": "faux",
   "Des femmes conduisent des grues.": "vrai"
  },
  "cell|Complète le tableau.": {
   "un acteur → au féminin": "une actrice",
   "un avocat → au féminin": "une avocate",
   "un boulanger → au féminin": "une boulangère",
   "un chercheur → au féminin": "une chercheuse",
   "un cuisinier → au féminin": "une cuisinière",
   "un directeur → au féminin": "une directrice",
   "un facteur → au féminin": "une factrice",
   "un infirmier → au féminin": "une infirmière",
   "un vendeur → au féminin": "une vendeuse",
   "un électricien → au féminin": "une électricienne",
   "une actrice → au masculin": "un acteur",
   "une avocate → au masculin": "un avocat",
   "une boulangère → au masculin": "un boulanger",
   "une chercheuse → au masculin": "un chercheur",
   "une cuisinière → au masculin": "un cuisinier",
   "une directrice → au masculin": "un directeur",
   "une factrice → au masculin": "un facteur",
   "une infirmière → au masculin": "un infirmier",
   "une vendeuse → au masculin": "un vendeur",
   "une électricienne → au masculin": "un électricien"
  },
  "pick|Quels mots ne changent pas ? Coche trois cases.": {
   "architecte": "oui",
   "boulanger": "non",
   "dentiste": "oui",
   "facteur": "non",
   "infirmier": "non",
   "journaliste": "oui",
   "pilote": "oui",
   "vendeur": "non",
   "vétérinaire": "oui"
  }
 },
 "G3-598": {
  "match|Relie l’animal à ce qui le cache.": {
   "la perdrix #fr3-cachperdrix": "des herbes sèches",
   "la rainette verte #fr3-cachgrenouille": "des feuilles",
   "la sole #fr3-cachsole": "du sable",
   "le lièvre #fr3-cachlievre": "de la terre",
   "le papillon de nuit #fr3-cachpapillon": "de l’écorce",
   "le phasme #fr3-cachphasme": "une brindille"
  },
  "ask|Coche la bonne réponse.": {
   "L’animal caché se met à courir. On le voit…": "plus facilement~moins bien",
   "Pourquoi un animal se cache-t-il ?": "pour ne pas être mangé~pour avoir plus chaud",
   "Se camoufler, c’est…": "se confondre avec son milieu~courir très vite",
   "Un animal bien caché peut aussi…": "surprendre sa proie~courir plus vite"
  },
  "ask|Coche.": {
   "Qu’est-ce qui cache la perdrix ?": "Ses plumes ont la couleur des herbes sèches.~Elle a une couleur très vive./Elle fait beaucoup de bruit.",
   "Qu’est-ce qui cache la rainette verte ?": "Elle a la couleur des feuilles.~Elle a une couleur très vive./Elle fait beaucoup de bruit.",
   "Qu’est-ce qui cache la sole ?": "Elle a la couleur du sable.~Elle a une couleur très vive./Elle fait beaucoup de bruit.",
   "Qu’est-ce qui cache le lièvre ?": "Son pelage a la couleur de la terre.~Il a une couleur très vive./Il fait beaucoup de bruit.",
   "Qu’est-ce qui cache le papillon de nuit ?": "Ses ailes ressemblent à l’écorce.~Il a une couleur très vive./Il fait beaucoup de bruit.",
   "Qu’est-ce qui cache le phasme ?": "Il ressemble à une brindille.~Il a une couleur très vive./Il fait beaucoup de bruit."
  },
  "sort|Pour ne pas être mangé ou pour surprendre sa proie ?": {
   "La mante religieuse attend un criquet dans l’herbe.": "surprendre sa proie",
   "La perdrix se couche quand le renard approche.": "ne pas être mangé",
   "Le brochet attend un petit poisson dans les herbes.": "surprendre sa proie",
   "Le lièvre reste immobile quand la buse passe.": "ne pas être mangé",
   "Le phasme ne bouge pas quand l’oiseau arrive.": "ne pas être mangé",
   "L’araignée-crabe attend une abeille sur la fleur.": "surprendre sa proie"
  },
  "ask|": {
   "Deux souris vivent sur un sol sombre. Laquelle la chouette voit-elle le mieux ?": "la souris blanche~la souris noire",
   "Il se met à bouger. Que se passe-t-il ?": "On le voit plus facilement.~On le voit moins bien.",
   "On pose un lapin blanc sur la terre brune. Il est…": "facile à voir~bien caché",
   "Qui survit plus souvent ?": "celui que l’on voit mal~celui que l’on voit de loin"
  }
 },
 "G3-604": {
  "sort|Coche.": {
   "aérer la chambre": "aide à bien dormir",
   "boire du cola le soir": "empêche de bien dormir",
   "bouger dans la journée": "aide à bien dormir",
   "garder la télévision allumée": "empêche de bien dormir",
   "jouer sur un écran au lit": "empêche de bien dormir",
   "lire une histoire calme": "aide à bien dormir",
   "sauter sur le lit avant de dormir": "empêche de bien dormir",
   "se coucher très tard": "empêche de bien dormir",
   "se coucher à la même heure": "aide à bien dormir",
   "écouter une musique douce": "aide à bien dormir",
   "éteindre la lumière": "aide à bien dormir"
  },
  "ask|Coche la bonne réponse.": {
   "Avant de dormir, l’écran…": "retarde le sommeil~aide à dormir/fait grandir",
   "Chaque jour, il est bon de bouger au moins…": "1 heure~10 minutes/10 heures",
   "À huit ans, il faut dormir environ…": "10 heures~15 heures/5 heures"
  },
  "ask|": {
   "[danse goûter jeux repas conte sommeil 16 h 17 h 18 h 19 h 20 h 21 h 22 h / /] Il faut bouger au moins une heure par jour.": "Awa le fait.~Awa ne le fait pas.",
   "[danse goûter jeux repas conte sommeil 16 h 17 h 18 h 19 h 20 h 21 h 22 h / /] Un enfant de huit ans a besoin de 9 à 11 heures de sommeil. Awa dort…": "assez~pas assez",
   "[goûter judo écran repas lecture sommeil 16 h 17 h 18 h 19 h 20 h 21 h 22 h / /] Il faut bouger au moins une heure par jour.": "Nina le fait.~Nina ne le fait pas.",
   "[goûter judo écran repas lecture sommeil 16 h 17 h 18 h 19 h 20 h 21 h 22 h / /] Un enfant de huit ans a besoin de 9 à 11 heures de sommeil. Nina dort…": "assez~pas assez",
   "[goûter natation repas écran lecture sommeil 16 h 17 h 18 h 19 h 20 h 21 h 22 h / /] Il faut bouger au moins une heure par jour.": "Hugo le fait.~Hugo ne le fait pas.",
   "[goûter natation repas écran lecture sommeil 16 h 17 h 18 h 19 h 20 h 21 h 22 h / /] Un enfant de huit ans a besoin de 9 à 11 heures de sommeil. Hugo dort…": "assez~pas assez",
   "[goûter vélo écran repas lecture sommeil 16 h 17 h 18 h 19 h 20 h 21 h 22 h / /] Il faut bouger au moins une heure par jour.": "Malo le fait.~Malo ne le fait pas.",
   "[goûter vélo écran repas lecture sommeil 16 h 17 h 18 h 19 h 20 h 21 h 22 h / /] Un enfant de huit ans a besoin de 9 à 11 heures de sommeil. Malo dort…": "assez~pas assez",
   "[parc écran repas jeux sommeil 16 h 17 h 18 h 19 h 20 h 21 h 22 h / /] Il faut bouger au moins une heure par jour.": "Inès le fait.~Inès ne le fait pas.",
   "[parc écran repas jeux sommeil 16 h 17 h 18 h 19 h 20 h 21 h 22 h / /] Un enfant de huit ans a besoin de 9 à 11 heures de sommeil. Inès dort…": "assez~pas assez"
  }
 },
 "G3-607": {
  "sort|Bon réflexe ou danger ? Coche.": {
   "Je laisse mes affaires.": "bon",
   "Je me baisse dans la fumée.": "bon",
   "Je me cache sous le lit.": "danger",
   "Je prends l’ascenseur.": "danger",
   "Je rejoins le point de rencontre.": "bon",
   "Je retourne chercher mon jouet.": "danger",
   "Je sors et je ferme la porte.": "bon",
   "J’ouvre une porte très chaude.": "danger"
  },
  "ask|Coche la bonne réponse.": {
   "Dehors, j’appelle…": "le 18 ou le 112~le 15 ou le 17",
   "La fumée chaude…": "monte vers le plafond~reste près du sol",
   "La nuit, le détecteur sonne. Je…": "réveille tout le monde~attends qu’il s’arrête",
   "Le détecteur de fumée…": "sonne pour prévenir~éteint le feu",
   "Pour descendre, je prends…": "l’escalier~l’ascenseur"
  },
  "sort|Pour quelle situation ? Coche.": {
   "Je descends par l’escalier.": "feu chez moi",
   "Je ferme la porte derrière moi.": "feu chez moi",
   "Je me montre à la fenêtre.": "fumée dans l’escalier",
   "Je mets un linge mouillé en bas de la porte.": "fumée dans l’escalier",
   "Je reste dans le logement.": "fumée dans l’escalier",
   "Je sors tout de suite.": "feu chez moi"
  },
  "gap|Complète.": {
   "Je ne prends jamais l’___.": "ascenseur",
   "J’appelle le ___ ou le 112.": "18"
  },
  "ask|": {
   "Qui entre dans le logement en feu ?": "seulement les pompiers~un voisin courageux",
   "Un ami veut retourner chercher son chat. Tu lui dis…": "« Non, dis-le aux pompiers. »~« Vas-y vite ! »"
  }
 },
 "G3-608": {
  "match|Relie chaque problème à une personne.": {
   "Je ne comprends pas la leçon.": "la maîtresse",
   "Je suis malade depuis trois jours.": "la médecin",
   "Je vois de la fumée noire.": "la pompière (le 18)",
   "Mon grand-père ne me répond plus.": "le Samu (le 15)"
  },
  "ask|Coche la bonne réponse.": {
   "Demander de l’aide, c’est…": "courageux~déranger pour rien",
   "Le 119 sert à…": "aider un enfant en danger~aider pour les devoirs",
   "Le 3018 aide contre…": "le harcèlement~les maux de ventre",
   "Pour commencer, je peux dire…": "« J’ai besoin de te parler. »~« Ce n’est rien. »",
   "Si un adulte n’écoute pas, je…": "parle à un autre adulte~ne dis plus rien"
  },
  "sort|Quel numéro ? Coche.": {
   "La cuisine brûle.": "112",
   "Ma tante ne se réveille pas.": "112",
   "Mon ami a peur de rentrer chez lui.": "119",
   "On envoie des messages méchants sur moi.": "3018",
   "On publie ma photo pour se moquer.": "3018",
   "Un adulte me fait du mal.": "119",
   "Un groupe m’insulte en ligne chaque jour.": "3018",
   "Un homme est blessé dans la rue.": "112",
   "À la maison, on me frappe.": "119"
  },
  "fill|Écris le bon numéro.": {
   "enfant en danger :": "119",
   "harcèlement :": "3018"
  }
 },
 "G3-708": {
  "match|Relie chaque scène à un droit.": {
   "Awa joue au parc. #fr3-parcville": "de jouer et de se reposer",
   "Le bébé est inscrit à la mairie. #fr3-acte": "d’avoir un nom",
   "Lina apprend à lire. #fr1-om-ecole": "d’aller à l’école",
   "Personne ne lit le journal de Rose. #fr1-om-journal": "de garder sa vie privée",
   "Tom voit le médecin. #hospital/doctor": "de recevoir des soins"
  },
  "ask|Coche la bonne réponse.": {
   "Filles et garçons ont…": "les mêmes droits~des droits différents",
   "La Convention date de…": "1989~1789",
   "Les droits de l’enfant sont pour…": "tous les enfants~les enfants sages",
   "Peut-on perdre ses droits ?": "non~oui, si on se trompe",
   "Un enfant, c’est une personne de moins de…": "18 ans~8 ans"
  },
  "cell|Respecté ou oublié ? Coche.": {
   "Awa joue avec ses amis. → oublié": "false",
   "Awa joue avec ses amis. → respecté": "true",
   "La mairie écrit le nom du nouveau-né. → oublié": "false",
   "La mairie écrit le nom du nouveau-né. → respecté": "true",
   "Le juge écoute l’avis de Tom. → oublié": "false",
   "Le juge écoute l’avis de Tom. → respecté": "true",
   "Les élèves donnent leur avis au conseil. → oublié": "false",
   "Les élèves donnent leur avis au conseil. → respecté": "true",
   "Lina voit un médecin quand elle est malade. → oublié": "false",
   "Lina voit un médecin quand elle est malade. → respecté": "true",
   "Mia n’a jamais le temps de jouer. → oublié": "true",
   "Mia n’a jamais le temps de jouer. → respecté": "false",
   "Noé peut se reposer après l’école. → oublié": "false",
   "Noé peut se reposer après l’école. → respecté": "true",
   "On lit le journal intime de Rose sans lui demander. → oublié": "true",
   "On lit le journal intime de Rose sans lui demander. → respecté": "false",
   "On lit les messages de Paul en cachette. → oublié": "true",
   "On lit les messages de Paul en cachette. → respecté": "false",
   "On montre la photo de Jade sans son accord. → oublié": "true",
   "On montre la photo de Jade sans son accord. → respecté": "false",
   "On refuse l’école à une fille. → oublié": "true",
   "On refuse l’école à une fille. → respecté": "false",
   "On se moque quand Léo donne son avis. → oublié": "true",
   "On se moque quand Léo donne son avis. → respecté": "false",
   "Sara va à l’école avec son frère. → oublié": "false",
   "Sara va à l’école avec son frère. → respecté": "true",
   "Un adulte frappe un enfant. → oublié": "true",
   "Un adulte frappe un enfant. → respecté": "false",
   "Un bébé reçoit un nom. → oublié": "false",
   "Un bébé reçoit un nom. → respecté": "true",
   "Un enfant a faim et personne ne l’aide. → oublié": "true",
   "Un enfant a faim et personne ne l’aide. → respecté": "false",
   "Un enfant blessé est soigné. → oublié": "false",
   "Un enfant blessé est soigné. → respecté": "true",
   "Un enfant malade est soigné. → oublié": "false",
   "Un enfant malade est soigné. → respecté": "true",
   "Un enfant porte des charges très lourdes. → oublié": "true",
   "Un enfant porte des charges très lourdes. → respecté": "false",
   "À 9 ans, un enfant travaille au lieu d’aller à l’école. → oublié": "true",
   "À 9 ans, un enfant travaille au lieu d’aller à l’école. → respecté": "false"
  },
  "gap|Complète.": {
   "La Convention date du 20 novembre ___.": "1989",
   "Un enfant a le droit d’être ___.": "protégé",
   "Un enfant est une personne de moins de ___ ans.": "18"
  }
 },
 "G3-709": {
  "ask|Coche la bonne réponse.": {
   "Combien de bulletins met-on dans l’enveloppe ?": "un seul~trois",
   "La déléguée ou le délégué parle…": "pour toute la classe~pour ses amis seulement",
   "Que dit-on quand l’enveloppe tombe ?": "« A voté ! »~« Au suivant ! »",
   "Qui peut se présenter ?": "chaque élève de la classe~seulement les meilleurs élèves",
   "[nom bâtons voix Inès Malo Yanis] Et si personne n’avait la majorité absolue ?": "On ferait un second tour.~On tirerait au sort.",
   "[nom bâtons voix Inès Malo Yanis] Qui gagne au premier tour ?": "Malo~Yanis",
   "[nom bâtons voix Lina Hugo Noé] Et si personne n’avait la majorité absolue ?": "On ferait un second tour.~On tirerait au sort.",
   "[nom bâtons voix Lina Hugo Noé] Qui gagne au premier tour ?": "Lina~Hugo",
   "[nom bâtons voix Louise Samir Awa] Et si personne n’avait la majorité absolue ?": "On ferait un second tour.~On tirerait au sort.",
   "[nom bâtons voix Louise Samir Awa] Qui gagne au premier tour ?": "Louise~Samir",
   "[nom bâtons voix Paul Mei Jade] Et si personne n’avait la majorité absolue ?": "On ferait un second tour.~On tirerait au sort.",
   "[nom bâtons voix Paul Mei Jade] Qui gagne au premier tour ?": "Mei~Jade",
   "[nom bâtons voix Tom Aïcha Rose] Et si personne n’avait la majorité absolue ?": "On ferait un second tour.~On tirerait au sort.",
   "[nom bâtons voix Tom Aïcha Rose] Qui gagne au premier tour ?": "Rose~Tom",
   "À quoi sert l’isoloir ?": "à choisir en secret~à compter les bulletins"
  },
  "pick|Que font une bonne déléguée et un bon délégué ? Coche trois cases.": {
   "aider seulement ses amis": "non",
   "chercher un accord": "oui",
   "commander les autres": "non",
   "décider sans les autres": "non",
   "noter les idées": "oui",
   "oublier les timides": "non",
   "parler au conseil d’élèves": "oui",
   "raconter ce qui est décidé": "oui",
   "se moquer des idées": "non",
   "écouter tout le monde": "oui"
  }
 },
 "G3-711": {
  "sort|Coche.": {
   "la règle d’un jeu": "je peux partager",
   "le nom de mon école": "je ne donne pas",
   "le numéro de téléphone de la maison": "je ne donne pas",
   "le titre d’un livre": "je peux partager",
   "l’heure où il n’y a pas d’adulte à la maison": "je ne donne pas",
   "mon adresse": "je ne donne pas",
   "mon animal préféré": "je peux partager",
   "mon mot de passe": "je ne donne pas",
   "mon nom de famille": "je ne donne pas",
   "mon plat préféré": "je peux partager",
   "un dessin de dragon": "je peux partager",
   "une photo de moi": "je ne donne pas",
   "une recette de crêpes": "je peux partager"
  },
  "ask|": {
   "Pour les problèmes en ligne, on appelle…": "le 3018~le 15",
   "Quel mot de passe est le plus solide ?": "une suite longue avec des mots et des chiffres~mon prénom",
   "Tu as déjà donné ton adresse. Que fais-tu ?": "Je le dis à un adulte : il va m’aider.~Je me tais, c’est trop tard.",
   "Un inconnu te demande ton adresse. Que fais-tu ?": "J’en parle à un adulte.~Je la lui donne.",
   "Un numéro gratuit pour les problèmes en ligne :": "le 3018~le 18",
   "À qui peux-tu dire ton mot de passe ?": "aux adultes de la maison~à toute ma classe"
  },
  "ask|Que fais-tu ? Coche.": {
   "Quelqu’un t’écrit : « C’est notre secret. »": "J’en parle à un adulte de confiance.~Je garde le secret.",
   "Tu reçois un message méchant.": "Je ne réponds pas et je le montre.~Je réponds avec un message méchant.",
   "Tu veux publier une photo de ton ami.": "Je lui demande et je demande à un adulte.~Je la publie, c’est une surprise.",
   "Un camarade te demande ton mot de passe.": "Je dis non.~Je le lui écris sur un papier.",
   "Un jeu te demande ta date de naissance et ton école.": "J’appelle un adulte avant de répondre.~Je remplis tout, vite.",
   "Un message dit : « Tu as gagné un téléphone ! »": "Je ne clique pas et je le montre.~Je clique avant tout le monde."
  }
 },
 "G3-712": {
  "match|Relie.": {
   "la mousse": "une couche douce et très basse",
   "la strate arborée": "les grands arbres",
   "la strate arbustive": "les arbustes et les buissons",
   "la strate herbacée": "les fougères et les fleurs",
   "le sol": "la terre et les racines"
  },
  "ask|": {
   "Où l’écureuil fait-il son nid ?": "en haut d’un arbre~dans la mousse",
   "Où poussent les fougères ?": "près du sol~en haut des arbres",
   "Où vit le ver de terre ?": "dans le sol~en haut des arbres",
   "Où y a-t-il le plus de lumière ?": "tout en haut~tout en bas"
  }
 },
 "G3-713": {
  "ask|Suis les flèches et coche.": {
   "Combien d’animaux mangent le mulot sur ce dessin ?": "deux~un seul",
   "Par qui la chenille est-elle mangée ?": "par la mésange~par le renard",
   "Que mange la chenille ?": "des feuilles de chêne~des noisettes",
   "Que mange le mulot sur ce dessin ?": "la noisette~le hibou",
   "Que mange l’épervier sur ce dessin ?": "la mésange~le chêne",
   "Quel animal mange la mésange ?": "l’épervier~le mulot"
  },
  "ask|": {
   "Par quoi le réseau commence-t-il ?": "par des plantes~par de gros animaux",
   "Quel animal nourrit deux autres animaux ?": "le mulot~le renard/l’épervier",
   "Quels êtres vivants sont au début du réseau ?": "le chêne et la noisette~le renard et le hibou",
   "Si les mulots disparaissent, qui a moins à manger ?": "le renard et le hibou~la chenille et le chêne",
   "[/ Il n’y a presque pas de noisettes cette année.] Qui a moins à manger ?": "le mulot, puis le hibou~la chenille",
   "[/ Les mulots deviennent rares.] Qui a moins à manger ?": "le renard et le hibou~le chêne et la chenille",
   "[/ On coupe tous les vieux chênes.] Qui a moins à manger ?": "la chenille, puis la mésange~le renard seulement",
   "[/ Un chat du village chasse beaucoup de mésanges.] Qui a moins à manger ?": "l’épervier~le mulot",
   "[/ Un été, il y a très peu de chenilles.] Qui a moins à manger ?": "la mésange~le renard"
  },
  "fill|Complète les chaînes.": {
   "chêne → chenille → mésange →": "épervier",
   "noisette → … → hibou :": "mulot",
   "noisette → … → renard :": "mulot"
  },
  "pick|Coche les gestes qui aident la forêt.": {
   "faire du bruit près des nids": "non",
   "garder le chien en laisse au printemps": "oui",
   "jeter ses déchets dans un trou": "non",
   "laisser un vieux tronc au sol": "oui",
   "planter une haie": "oui",
   "ramasser tous les œufs": "non",
   "rester sur le sentier": "oui"
  }
 },
 "G3-716": {
  "ask|Coche la bonne réponse.": {
   "Dans la pâte à pain, il y a…": "de l’eau~des œufs",
   "La farine vient…": "des grains de blé~des feuilles de blé",
   "La pâte du pain cuit…": "au four~à la poêle",
   "On moissonne le blé…": "en été~en hiver",
   "Qui travaille au moulin ?": "le meunier~le boulanger"
  },
  "cell|Qui fait quoi ? Écris le lieu.": {
   "la boulangère / elle pétrit et cuit #fr3-boulangerie3 → lieu": "la boulangerie",
   "le meunier / il écrase les grains #fr3-moulin3 → lieu": "le moulin",
   "l’agricultrice / elle sème et moissonne #fr3-agricultrice → lieu": "le champ"
  },
  "gap|Complète.": {
   "La boulangère mélange la farine, l’eau, le sel et la ___.": "levure",
   "Le meunier fait de la ___.": "farine",
   "On ___ le blé en été.": "moissonne"
  },
  "tf|Vrai ou faux ?": {
   "La farine vient des grains.": "vrai",
   "Le blé est une plante.": "vrai",
   "Le meunier cuit la pâte.": "faux",
   "Le moulin cuit le pain.": "faux",
   "Le pain cuit au four.": "vrai",
   "On moissonne le blé en hiver.": "faux"
  },
  "sort|Où est-ce le plus souvent ? Coche.": {
   "Des machines font des milliers de pains.": "l’usine",
   "La boulangère façonne à la main.": "la boulangerie",
   "Le pain est mis en sachet pour tous les magasins.": "l’usine",
   "Le pain est vendu là où il est cuit.": "la boulangerie",
   "Le pain part en camion.": "l’usine",
   "On cuit un peu de pain plusieurs fois par jour.": "la boulangerie"
  }
 },
 "G3-719": {
  "sort|Coche la bonne colonne.": {
   "des glaçons dans un verre #fr3-glaconverre": "eau solide",
   "la buée sur la vitre #fr3-vitrebuee": "eau liquide",
   "la grêle #fr1-sm-grele": "eau solide",
   "la rosée du matin #fr1-sm-rosee": "eau liquide",
   "l’eau du lac #camping/lake": "eau liquide",
   "l’eau du robinet #fr3-eauverre": "eau liquide",
   "un flocon de neige #weather/snowflake": "eau solide",
   "une goutte de pluie #weather/raindrop": "eau liquide",
   "une stalactite de glace #winter/icicle": "eau solide"
  },
  "ask|Que devient l’eau ?": {
   "Je laisse un glaçon au soleil. Il devient…": "de l’eau liquide~de la neige",
   "Je mets de l’eau au congélateur. Elle devient…": "de la glace~de la vapeur",
   "La neige reste au chaud. Elle devient…": "de l’eau liquide~de la glace",
   "La nuit, il gèle. L’eau de la flaque devient…": "de la glace~de la vapeur",
   "Le linge mouillé sèche. L’eau s’en va…": "dans l’air~dans le tissu"
  },
  "match|Relie chaque image au bon mot.": {
   "De la buée se forme sur la vitre. #fr3-vitrebuee": "condensation",
   "Le glaçon fond. #fr3-glaconfond": "fusion",
   "Le linge mouillé sèche. #fr3-linge3": "évaporation",
   "L’eau gèle au congélateur. #fr3-bacgivre": "solidification"
  },
  "gap|Complète.": {
   "La condensation : la vapeur devient ___.": "liquide",
   "La fusion : la glace devient ___.": "liquide",
   "La solidification : l’eau devient de la ___.": "glace",
   "La solidification : l’eau liquide devient ___.": "solide",
   "L’évaporation : l’eau devient de la ___.": "vapeur",
   "L’évaporation : l’eau liquide devient un ___.": "gaz"
  },
  "ask|Coche la bonne réponse.": {
   "De quoi est fait le nuage au-dessus de l’eau ?": "de minuscules gouttes d’eau~de fumée très chaude",
   "D’où vient l’eau de la buée ?": "de la vapeur de la pièce~de la pluie du dehors",
   "La casserole bout longtemps. L’eau de la casserole…": "diminue peu à peu~augmente peu à peu",
   "Peut-on voir la vapeur d’eau ?": "non, elle est invisible~oui, elle est toute blanche",
   "Pourquoi la buée se forme-t-elle sur la vitre ?": "parce que la vitre est froide~parce que la vitre est propre"
  },
  "fill|Écris le nom du changement d’état.": {
   "De la buée se forme sur la vitre.": "condensation",
   "Le glaçon fond.": "fusion",
   "Le linge mouillé sèche.": "évaporation",
   "L’eau gèle au congélateur.": "solidification"
  }
 },
 "G3-721": {
  "sort|Lis et coche.": {
   "Je fais tourner le lave-linge pour un seul tee-shirt.": "je gaspille",
   "Je ferme le robinet pendant que je me brosse les dents.": "j’économise",
   "Je laisse couler l’eau pour jouer.": "je gaspille",
   "Je laisse goutter le robinet toute la semaine.": "je gaspille",
   "Je lance le lave-vaisselle quand il est plein.": "j’économise",
   "Je lave la voiture au jet pendant une heure.": "je gaspille",
   "Je prends un bain plein tous les jours.": "je gaspille",
   "Je prends une douche courte.": "j’économise",
   "Je préviens un adulte quand le robinet goutte.": "j’économise",
   "J’arrose le jardin le soir.": "j’économise",
   "J’arrose les plantes avec l’eau de pluie.": "j’économise",
   "J’arrose à midi, en plein soleil.": "je gaspille",
   "J’utilise le petit bouton de la chasse d’eau.": "j’économise"
  },
  "tf|Vrai ou faux ?": {
   "Arroser à midi économise l’eau.": "faux",
   "En France, une personne utilise environ 150 litres d’eau par jour.": "vrai",
   "L’eau du robinet arrive directement de la mer.": "faux",
   "L’eau du robinet est nettoyée avant d’arriver chez nous.": "vrai",
   "Toute l’eau de la Terre est bonne à boire.": "faux",
   "Presque toute l’eau de la Terre est salée.": "vrai",
   "Un bain demande moins d’eau qu’une douche.": "faux",
   "Un robinet qui goutte gaspille de l’eau jour et nuit.": "vrai"
  }
 },
 "G3-728": {
  "sort|Bon secret ou mauvais secret ? Coche.": {
   "J’ai caché le cadeau de mon frère.": "bon",
   "La classe prépare une chanson surprise.": "bon",
   "Mon amie prépare un tour de magie surprise.": "bon",
   "Nous préparons une fête surprise pour Mamie.": "bon",
   "Quelqu’un me fait mal et dit : « Ne le dis pas. »": "mauvais",
   "Quelqu’un me touche et dit que c’est notre secret.": "mauvais",
   "Un grand vole mon goûter et dit de me taire.": "mauvais",
   "Un inconnu m’écrit et veut que je n’en parle pas.": "mauvais"
  },
  "ask|": {
   "Quel numéro aide les enfants en danger ?": "le 119~le 911",
   "Si un adulte ne m’écoute pas, je…": "parle à un autre adulte~me tais",
   "Un mauvais secret, je…": "le dis à un adulte de confiance~le garde pour toujours"
  },
  "sort|Que fais-tu ? Coche.": {
   "J’ai caché le cadeau de mon frère.": "je garde",
   "La classe prépare une chanson surprise.": "je garde",
   "Mon amie prépare un tour de magie surprise.": "je garde",
   "Nous préparons une fête surprise pour Mamie.": "je garde",
   "Quelqu’un me fait mal et dit : « Ne le dis pas. »": "j’en parle",
   "Quelqu’un me touche et dit que c’est notre secret.": "j’en parle",
   "Un grand vole mon goûter et dit de me taire.": "j’en parle",
   "Un inconnu m’écrit et veut que je n’en parle pas.": "j’en parle"
  },
  "pick|À qui peut-on parler ? Coche trois cases.": {
   "la maîtresse, le maître": "oui",
   "la personne qui me menace": "non",
   "le 119": "oui",
   "l’infirmière": "oui",
   "personne, jamais": "non",
   "un adulte de la maison": "oui",
   "un inconnu en ligne": "non",
   "un médecin": "oui"
  },
  "gap|Complète.": {
   "Je peux appeler le ___, jour et nuit.": "119",
   "Un mauvais secret, ce n’est jamais ma ___.": "faute"
  },
  "pick|Que fait une bonne amie ou un bon ami ? Coche trois cases.": {
   "aller ensemble voir un adulte": "oui",
   "croire ce que l’on dit": "oui",
   "promettre de se taire": "non",
   "rester calme": "oui",
   "se moquer": "non",
   "tout raconter à la récréation": "non",
   "tout régler sans adulte": "non",
   "écouter": "oui"
  },
  "fill|Écris le numéro.": {
   "enfants en danger :": "119"
  }
 },
 "G3-731": {
  "ask|": {
   "La sonnette sert à…": "prévenir les autres~freiner plus vite",
   "Le casque doit être…": "attaché~posé de travers",
   "Le casque est obligatoire…": "avant 12 ans~à partir de 12 ans",
   "Le feu arrière est…": "rouge~vert",
   "Les freins, il en faut…": "deux~un"
  },
  "match|Relie chaque équipement à son rôle.": {
   "la sonnette": "prévenir les piétons",
   "le casque #fr3-casque3": "protéger la tête",
   "le feu avant": "voir la route la nuit",
   "les catadioptres": "renvoyer la lumière des voitures",
   "les freins": "s’arrêter"
  },
  "gap|Complète.": {
   "La nuit, hors de la ville, je porte un ___.": "gilet",
   "Le casque est obligatoire avant ___ ans.": "douze"
  }
 },
 "G3-732": {
  "match|Relie chaque scène au bon geste.": {
   "le camion tourne à droite #fr3-feutourne": "Je reste derrière lui.",
   "une portière s’ouvre #fr3-portiere": "Je roule à un mètre des voitures.",
   "une voiture sort du garage #fr3-garage3": "Je ralentis et je regarde."
  },
  "ask|Coche la bonne réponse.": {
   "Entre deux voitures garées, pour traverser, je…": "vais plutôt au passage piéton~cours vite",
   "L’angle mort, c’est…": "l’endroit que le conducteur ne voit pas~le coin de la rue",
   "Pour être vu, je porte…": "des couleurs claires~des couleurs foncées",
   "Un camion attend au feu. Je…": "reste derrière~me glisse à droite",
   "Une balle roule sur la route. Peut-être que…": "un enfant va courir derrière~la route est fermée"
  },
  "cell|Et si… ? Complète.": {
   "La route est mouillée. → il peut arriver": "on glisse et on freine moins bien",
   "La route est mouillée. → je fais": "je roule doucement",
   "Quelqu’un est assis dans une voiture garée. → il peut arriver": "la portière peut s’ouvrir",
   "Quelqu’un est assis dans une voiture garée. → je fais": "je m’écarte et je ralentis",
   "Un ballon roule entre deux voitures. → il peut arriver": "un enfant peut arriver",
   "Un ballon roule entre deux voitures. → je fais": "je freine",
   "Un bus est à l’arrêt. → il peut arriver": "un passager peut traverser devant",
   "Un bus est à l’arrêt. → je fais": "je ralentis",
   "Un camion met son clignotant à droite. → il peut arriver": "il va tourner",
   "Un camion met son clignotant à droite. → je fais": "je reste derrière",
   "Un garage est ouvert et le moteur tourne. → il peut arriver": "une voiture peut sortir",
   "Un garage est ouvert et le moteur tourne. → je fais": "je ralentis et je regarde"
  }
 },
 "G3-734": {
  "sort|Coche la bonne colonne.": {
   "la chasse au renne #fr3-renne": "Paléolithique",
   "la hache en pierre polie #fr3-hachepolie": "Néolithique",
   "la maison de bois et de terre #fr3-maisonbois": "Néolithique",
   "la peinture de Lascaux #fr3-taureaupeint": "Paléolithique",
   "la poterie #fr3-poterie": "Néolithique",
   "la tente de peaux #fr3-tentepeaux": "Paléolithique",
   "le biface #fr3-biface": "Paléolithique",
   "le blé cultivé #fr3-episble": "Néolithique",
   "le harpon en os #fr3-harpon": "Paléolithique",
   "le village au bord du lac #fr3-palafitte": "Néolithique",
   "les menhirs de Carnac #fr3-menhirs": "Néolithique",
   "l’élevage de moutons #fr3-enclosmouton": "Néolithique"
  },
  "ask|": {
   "Au Néolithique, on vit…": "dans un village~toujours en voyage",
   "Au Paléolithique, on est…": "nomade~fermier",
   "Pourquoi le mot « Néolithique » ?": "cela veut dire « pierre nouvelle »~cela veut dire « grand froid »/c’est le nom d’un roi",
   "Quel indice montre un village ?": "des trous de poteaux alignés~une seule pierre taillée/une trace de renne",
   "Quel objet prouve que l’on cultivait ?": "une meule à grain~un harpon/un os de renne",
   "Quelle période vient en premier ?": "le Paléolithique~le Néolithique"
  },
  "cell|Complète le tableau.": {
   "la façon de vivre / nomade → Néolithique": "sédentaire",
   "la façon de vivre / sédentaire → Paléolithique": "nomade",
   "la nourriture / la chasse et la cueillette → Néolithique": "les récoltes et l’élevage",
   "la nourriture / les récoltes et l’élevage → Paléolithique": "la chasse et la cueillette",
   "les outils / en pierre polie → Paléolithique": "en pierre taillée",
   "les outils / en pierre taillée → Néolithique": "en pierre polie",
   "l’habitat / une maison dans un village → Paléolithique": "une tente ou un abri",
   "l’habitat / une tente ou un abri → Néolithique": "une maison dans un village"
  },
  "tf|Vrai ou faux ?": {
   "Au Néolithique, on chasse encore un peu.": "vrai",
   "Au Néolithique, on cuit et on garde les aliments dans des poteries.": "vrai",
   "Au Néolithique, on vit surtout dans des grottes.": "faux",
   "Au Paléolithique, on sème du blé.": "faux",
   "Au Paléolithique, on élève des vaches.": "faux",
   "Le Néolithique vient avant le Paléolithique.": "faux",
   "Le Paléolithique a duré plus longtemps que le Néolithique.": "vrai",
   "Les menhirs de Carnac datent du Néolithique.": "vrai"
  }
 },
 "G3-789": {
  "sort|Pour qui est-ce bon ? Coche.": {
   "Avoir un banc réservé à mon nom.": "une personne",
   "Faire un passage pour les fauteuils roulants.": "tout le monde",
   "Fermer la place pendant ma sieste.": "une personne",
   "Garer ma voiture au milieu de la place.": "une personne",
   "Installer ma piscine sur la place.": "une personne",
   "Installer une fontaine d’eau potable.": "tout le monde",
   "Mettre des bancs pour se reposer.": "tout le monde",
   "Planter des arbres pour avoir de l’ombre.": "tout le monde"
  },
  "ask|": {
   "On peut ne pas être d’accord…": "et rester poli~et couper la parole",
   "Pour bien décider, il faut d’abord…": "écouter les avis~décider tout de suite",
   "Une raison commence souvent par…": "« car » ou « parce que »~« peut-être »"
  },
  "cell|Écris la raison de chacun.": {
   "Karim → sa raison": "il n’y en a pas dans le quartier",
   "Lina → sa raison": "il fait trop chaud",
   "Madame Diallo → sa raison": "les enfants pourront jouer",
   "Monsieur Nguyen → sa raison": "les personnes âgées pourront se reposer",
   "Monsieur Petit → sa raison": "les clients pourront venir"
  }
 },
 "G3-802": {
  "fill|Complète.": {
   "Ma plus grande force :": "réponse libre",
   "Quand ça va mal, je peux :": "une personne, un lieu ou une activité"
  },
  "match|Relie la situation à une aide possible.": {
   "Je me sens seul ou seule à la récréation.": "proposer un jeu à quelqu’un",
   "Je ne comprends pas un exercice.": "demander à la maîtresse, au maître",
   "Je suis en colère.": "respirer et marcher un peu",
   "Je suis malade depuis deux jours.": "aller chez le médecin avec un adulte",
   "J’ai peur d’un orage la nuit.": "appeler un adulte de la maison"
  },
  "ask|": {
   "Demander de l’aide, c’est…": "une force~une honte",
   "On peut avoir…": "plusieurs appuis~un seul appui, toujours",
   "Une force…": "peut grandir~ne change jamais"
  }
 },
 "G3-803": {
  "sort|C’est surtout bon pour… Coche une case.": {
   "Je cours et je saute.": "le corps",
   "Je dessine ce que je ressens.": "la tête",
   "Je joue avec Malo et Inès.": "les autres",
   "Je lis dans un coin calme.": "la tête",
   "Je mange des fruits et des légumes.": "le corps",
   "Je me brosse les dents.": "le corps",
   "Je me lave les mains.": "le corps",
   "Je respire pour me calmer.": "la tête",
   "J’aide ma voisine.": "les autres",
   "J’invite un élève seul.": "les autres"
  },
  "ask|Coche la bonne réponse.": {
   "Chaque jour, on bouge au moins…": "une heure~dix minutes",
   "La santé, c’est aussi…": "bien s’entendre avec les autres~être le plus fort",
   "Quand la tristesse dure, on…": "en parle à un adulte~garde tout pour soi",
   "Quand on est en colère, on peut…": "respirer lentement~crier sur les autres",
   "À neuf ans, on dort environ…": "dix heures~six heures"
  },
  "tf|Vrai ou faux ?": {
   "Boire du jus vaut mieux que boire de l’eau.": "faux",
   "Dormir aide à apprendre.": "vrai",
   "Être triste, c’est être malade.": "faux",
   "Les écrans aident à s’endormir.": "faux",
   "On peut avoir besoin d’aide.": "vrai",
   "Rire fait du bien.": "vrai"
  }
 },
 "G3-805": {

 },
 "G3-815": {
  "pick|Coche les deux scènes où l’autre est d’accord.": {
   "« Non, pas de photo ! » #fr3-photonon": "non",
   "« Oui, prends-le ! » #fr3-velodemande": "oui",
   "« Oui, tape là ! » #high": "oui",
   "« Rends-moi ma lettre ! » #fr3-messageLu": "non"
  },
  "ask|Coche la bonne réponse.": {
   "Avant une photo, je…": "demande~prends la photo vite",
   "Mon corps est…": "à moi~à tout le monde",
   "Peut-on changer d’avis ?": "oui, toujours~non, jamais",
   "Quand quelqu’un dit non, je…": "m’arrête~continue",
   "Quand quelqu’un se tait, je…": "attends un vrai oui~fais comme je veux"
  },
  "sort|L’autre est-il d’accord ? Coche.": {
   "Inès demande : « Je peux prendre ton vélo ? » Tom répond : « Oui, prends-le ! »": "oui",
   "Jade veut lire le carnet de Zoé. Zoé dit : « Euh… je ne sais pas… »": "pas sûr",
   "Lou demande : « Je te fais un câlin ? » Noé ouvre grand les bras : « Avec plaisir ! »": "oui",
   "Léa chatouille Sami. Sami dit : « Arrête ! »": "non",
   "Malo demande : « On joue au loup ? » Awa crie : « Oui, super ! »": "oui",
   "Paul veut une photo. Rose dit : « Non, pas de photo. »": "non",
   "Tom tire Lina par la main pour danser. Lina ne dit rien et regarde ses pieds.": "pas sûr",
   "Une cousine veut un bisou. Hugo dit : « Je préfère faire coucou. »": "non",
   "Yanis propose une bagarre pour rire. Mei baisse les yeux et ne répond pas.": "pas sûr"
  }
 },
 "G3-873": {
  "sort|Coche.": {
   "abandonner à la première erreur": "ne l’aide pas",
   "bien dormir la nuit": "aide mon cerveau",
   "boire de l’eau": "aide mon cerveau",
   "dormir très peu": "ne l’aide pas",
   "faire trois choses à la fois": "ne l’aide pas",
   "jouer dehors et bouger": "aide mon cerveau",
   "porter un casque à vélo": "aide mon cerveau",
   "poser une question": "aide mon cerveau",
   "regarder un écran très tard": "ne l’aide pas",
   "réviser plusieurs fois": "aide mon cerveau",
   "réviser une seule fois, tard le soir": "ne l’aide pas",
   "se reposer un moment": "aide mon cerveau"
  },
  "ask|": {
   "Je me trompe. C’est…": "normal quand on apprend~le signe que je dois arrêter",
   "Où est le cerveau ?": "dans la tête~dans le cou",
   "Que protège le casque de vélo ?": "le cerveau~les oreilles"
  },
  "tf|Vrai ou faux ?": {
   "Certains enfants ne peuvent pas apprendre.": "faux",
   "Il faut réussir du premier coup.": "faux",
   "Le cerveau crée de nouveaux liens.": "vrai",
   "Le cerveau s’éteint quand on dort.": "faux",
   "Les premiers essais sont souvent difficiles.": "vrai",
   "On apprend à tout âge.": "vrai",
   "S’entraîner rend les liens plus solides.": "vrai",
   "Relire une fois suffit pour retenir longtemps.": "faux"
  },
  "gap|Complète.": {
   "La nuit, le ___ m’aide à retenir. Une … m’aide à corriger.": "sommeil",
   "La nuit, le … m’aide à retenir. Une ___ m’aide à corriger.": "erreur",
   "Quand je m’___, mon cerveau crée des liens.": "entraîne"
  }
 },
 "G3-878": {
  "sort|Ce geste accueille-t-il ou exclut-il ?": {
   "Aïcha apprend trois mots en langue des signes.": "accueille",
   "Inès explique la règle à un nouvel élève.": "accueille",
   "Léo dit : « Pas de filles au foot. »": "exclut",
   "Malo fait une place sur le banc.": "accueille",
   "On imite l’accent de Mei pour rire.": "exclut",
   "Personne ne répond à Samir.": "exclut",
   "Tom demande : « Tu veux jouer avec nous ? »": "accueille",
   "Un groupe cache les lunettes de Paul.": "exclut"
  },
  "ask|": {
   "Un nouvel élève parle une autre langue. Je…": "montre avec des gestes~parle plus fort",
   "Une élève n’aime pas le foot. Je…": "propose un autre jeu~la force à jouer",
   "Être différent, c’est…": "normal~un défaut"
  },
  "match|Relie la situation à ce qui aide.": {
   "Adam n’aime pas le bruit.": "installer un coin calme",
   "Lien apprend le français.": "expliquer avec des gestes",
   "Nour ne voit pas bien le tableau.": "écrire plus gros au tableau",
   "Paul ne mange pas de viande.": "proposer un autre plat",
   "Rose entend mal d’une oreille.": "parler en face, sans crier",
   "Yann se déplace en fauteuil roulant.": "choisir un jeu sur un sol plat"
  },
  "tf|Vrai ou faux ?": {
   "Chacun a le droit de participer.": "vrai",
   "Changer une règle peut aider tout le monde.": "vrai",
   "Il faut tous aimer les mêmes choses.": "faux",
   "On peut exclure quelqu’un à cause de sa langue.": "faux",
   "On peut être ami avec quelqu’un de différent.": "vrai",
   "Un élève handicapé ne peut pas jouer.": "faux"
  }
 },
 "G3-886": {
  "sort|Coche.": {
   "le reste de peinture": "jamais dans l’évier",
   "le reste de sirop pour la toux": "jamais dans l’évier",
   "les lingettes": "jamais dans l’évier",
   "les médicaments": "jamais dans l’évier",
   "les piles usées": "jamais dans l’évier",
   "l’eau de la vaisselle": "dans l’évier",
   "l’eau du brossage de dents": "dans l’évier",
   "l’eau du lavage des mains": "dans l’évier",
   "l’eau qui a lavé les légumes": "dans l’évier",
   "l’huile de friture": "jamais dans l’évier"
  },
  "ask|Coche la bonne réponse.": {
   "Les lingettes vont…": "à la poubelle~dans les toilettes",
   "L’huile dans le tuyau…": "colle et bouche~nettoie",
   "Où va l’eau de l’évier après le tuyau ?": "à la station d’épuration~directement à la mer",
   "Qui rapporte les médicaments à la pharmacie ?": "un adulte~un enfant tout seul"
  },
  "match|Relie chaque déchet à son lieu.": {
   "la lingette #fr3-lingette3": "la poubelle",
   "les médicaments #fr2-z-medicament": "la pharmacie",
   "les piles usées #fr2-z-pilesbouton": "le bac de collecte du magasin",
   "l’huile de friture #fr3-huile3": "le bidon, puis la déchetterie"
  },
  "gap|Complète.": {
   "L’eau sale passe par la ___ d’épuration, puis elle retourne à la ….": "station",
   "L’eau sale passe par la … d’épuration, puis elle retourne à la ___.": "rivière",
   "L’huile bouche les ___. La peinture est dangereuse pour les ….": "tuyaux",
   "L’huile bouche les …. La peinture est dangereuse pour les ___.": "poissons"
  }
 },
 "G3-887": {
  "match|Relie chaque blessure au bon geste.": {
   "le nez qui saigne #fr3-plaienez": "Je penche la tête en avant et je pince les deux narines.",
   "une bosse #fr3-plaiebosse": "Je mets du froid dans un linge.",
   "une coupure qui saigne #fr3-plaiedoigt": "J’appuie avec un linge propre.",
   "une petite brûlure #fr3-plaiemain": "Je mets sous l’eau au moins dix minutes.",
   "une écorchure #fr3-plaiegenou": "Je lave avec de l’eau et du savon."
  },
  "ask|Coche la bonne réponse.": {
   "Avant de soigner, on…": "se lave les mains~souffle sur la plaie",
   "Quand le nez saigne, la tête va…": "en avant~en arrière",
   "Que fait-on d’abord ?": "On prévient un adulte.~On cache la blessure.",
   "Quel numéro pour le Samu ?": "le 15~le 50",
   "Sur une brûlure, on met…": "de l’eau du robinet~du beurre"
  },
  "sort|Bon geste ou mauvais geste ? Coche.": {
   "Appuyer sur la coupure avec un linge propre.": "bon",
   "Laver une écorchure avec de l’eau et du savon.": "bon",
   "Mettre de la glace directement sur la peau.": "mauvais",
   "Mettre du beurre sur une brûlure.": "mauvais",
   "Mettre la brûlure sous l’eau du robinet.": "bon",
   "Pencher la tête en arrière quand le nez saigne.": "mauvais",
   "Pencher la tête en avant quand le nez saigne.": "bon",
   "Percer une cloque.": "mauvais"
  },
  "gap|Complète.": {
   "Je laisse la brûlure sous l’eau au moins ___ minutes.": "dix",
   "Je préviens toujours un ___.": "adulte"
  }
 },
 "G3-898": {
  "match|Relie chaque association à son action.": {
   "Le Club des dauphins #fr1-sm-nageurs": "apprend à nager",
   "Le Panier partagé #fr3-cartonsaide": "distribue des repas",
   "Les Amis des oiseaux #meise": "protège les oiseaux",
   "Main dans la main #hjalpupp": "aide après l’école"
  },
  "ask|Coche la bonne réponse.": {
   "Combien de personnes faut-il au moins ?": "deux~cent",
   "Le Club des dauphins est utile aux personnes qui…": "veulent apprendre à nager~veulent apprendre le piano",
   "On entre dans une association…": "librement~par obligation",
   "Une association réunit…": "des personnes qui ont un même but~des personnes qui habitent la même maison",
   "Une personne bénévole…": "aide sans salaire~reçoit un salaire chaque mois"
  },
  "cell|La fiche de l’association": {
   "[L’association s’appelle « Le Panier partagé ». Son but est de distribuer des repas. Ses cinquante bénévoles se retrouvent chaque soir. Ils ne sont pas payés : ils donnent leur temps.] combien de bénévoles ? → réponse": "cinquante",
   "[L’association s’appelle « Le Panier partagé ». Son but est de distribuer des repas. Ses cinquante bénévoles se retrouvent chaque soir. Ils ne sont pas payés : ils donnent leur temps.] quand ? → réponse": "chaque soir",
   "[L’association s’appelle « Le Panier partagé ». Son but est de distribuer des repas. Ses cinquante bénévoles se retrouvent chaque soir. Ils ne sont pas payés : ils donnent leur temps.] son but → réponse": "distribuer des repas",
   "[L’association s’appelle « Le Panier partagé ». Son but est de distribuer des repas. Ses cinquante bénévoles se retrouvent chaque soir. Ils ne sont pas payés : ils donnent leur temps.] son nom → réponse": "Le Panier partagé",
   "[L’association s’appelle « Les Amis du verger ». Son but est de planter des arbres fruitiers. Ses trente bénévoles se retrouvent le samedi matin. Ils ne sont pas payés : ils donnent leur temps.] combien de bénévoles ? → réponse": "trente",
   "[L’association s’appelle « Les Amis du verger ». Son but est de planter des arbres fruitiers. Ses trente bénévoles se retrouvent le samedi matin. Ils ne sont pas payés : ils donnent leur temps.] quand ? → réponse": "le samedi matin",
   "[L’association s’appelle « Les Amis du verger ». Son but est de planter des arbres fruitiers. Ses trente bénévoles se retrouvent le samedi matin. Ils ne sont pas payés : ils donnent leur temps.] son but → réponse": "planter des arbres fruitiers",
   "[L’association s’appelle « Les Amis du verger ». Son but est de planter des arbres fruitiers. Ses trente bénévoles se retrouvent le samedi matin. Ils ne sont pas payés : ils donnent leur temps.] son nom → réponse": "Les Amis du verger",
   "[L’association s’appelle « Pages ouvertes ». Son but est de lire des histoires à l’hôpital. Ses quinze bénévoles se retrouvent le dimanche. Ils ne sont pas payés : ils donnent leur temps.] combien de bénévoles ? → réponse": "quinze",
   "[L’association s’appelle « Pages ouvertes ». Son but est de lire des histoires à l’hôpital. Ses quinze bénévoles se retrouvent le dimanche. Ils ne sont pas payés : ils donnent leur temps.] quand ? → réponse": "le dimanche",
   "[L’association s’appelle « Pages ouvertes ». Son but est de lire des histoires à l’hôpital. Ses quinze bénévoles se retrouvent le dimanche. Ils ne sont pas payés : ils donnent leur temps.] son but → réponse": "lire des histoires à l’hôpital",
   "[L’association s’appelle « Pages ouvertes ». Son but est de lire des histoires à l’hôpital. Ses quinze bénévoles se retrouvent le dimanche. Ils ne sont pas payés : ils donnent leur temps.] son nom → réponse": "Pages ouvertes",
   "[L’association s’appelle « Rivière propre ». Son but est de ramasser les déchets au bord de l’eau. Ses quarante bénévoles se retrouvent une fois par mois. Ils ne sont pas payés : ils donnent leur temps.] combien de bénévoles ? → réponse": "quarante",
   "[L’association s’appelle « Rivière propre ». Son but est de ramasser les déchets au bord de l’eau. Ses quarante bénévoles se retrouvent une fois par mois. Ils ne sont pas payés : ils donnent leur temps.] quand ? → réponse": "une fois par mois",
   "[L’association s’appelle « Rivière propre ». Son but est de ramasser les déchets au bord de l’eau. Ses quarante bénévoles se retrouvent une fois par mois. Ils ne sont pas payés : ils donnent leur temps.] son but → réponse": "ramasser les déchets au bord de l’eau",
   "[L’association s’appelle « Rivière propre ». Son but est de ramasser les déchets au bord de l’eau. Ses quarante bénévoles se retrouvent une fois par mois. Ils ne sont pas payés : ils donnent leur temps.] son nom → réponse": "Rivière propre",
   "[L’association s’appelle « Roues solidaires ». Son but est de réparer des vélos pour les donner. Ses vingt bénévoles se retrouvent le mercredi. Ils ne sont pas payés : ils donnent leur temps.] combien de bénévoles ? → réponse": "vingt",
   "[L’association s’appelle « Roues solidaires ». Son but est de réparer des vélos pour les donner. Ses vingt bénévoles se retrouvent le mercredi. Ils ne sont pas payés : ils donnent leur temps.] quand ? → réponse": "le mercredi",
   "[L’association s’appelle « Roues solidaires ». Son but est de réparer des vélos pour les donner. Ses vingt bénévoles se retrouvent le mercredi. Ils ne sont pas payés : ils donnent leur temps.] son but → réponse": "réparer des vélos pour les donner",
   "[L’association s’appelle « Roues solidaires ». Son but est de réparer des vélos pour les donner. Ses vingt bénévoles se retrouvent le mercredi. Ils ne sont pas payés : ils donnent leur temps.] son nom → réponse": "Roues solidaires"
  },
  "tf|Vrai ou faux ?": {
   "Le maire décide qui peut se réunir.": "faux",
   "Un club de sport peut être une association.": "vrai",
   "Un enfant peut être membre d’une association.": "vrai",
   "Une association est réservée aux adultes.": "faux",
   "Une association sert à gagner de l’argent pour ses chefs.": "faux",
   "Une personne bénévole donne son temps.": "vrai"
  }
 },
 "G3-969": {
  "sort|Dispute ou harcèlement ? Coche.": {
   "Chaque jour, on se moque des chaussures de Sami.": "harcèlement",
   "Chaque récréation, on cache le bonnet de Mia.": "harcèlement",
   "Depuis un mois, personne ne laisse Rose jouer.": "harcèlement",
   "Deux amis se fâchent pour un ballon, puis rejouent.": "dispute",
   "Deux sœurs se fâchent une seule fois pour un jeu.": "dispute",
   "Hugo et Paul crient une fois, puis se parlent.": "dispute",
   "Léa et Tom veulent la même place. Ils discutent.": "dispute",
   "Tous les soirs, on envoie des insultes à Noé.": "harcèlement"
  },
  "ask|Coche la bonne réponse.": {
   "Est-ce la faute de la cible ?": "non, jamais~oui, parfois",
   "Je reçois un message méchant. Je…": "ne réponds pas et je le montre~réponds avec une insulte",
   "Quel numéro aide contre le harcèlement ?": "le 3018~le 1830",
   "Rire avec le groupe, cela…": "aide l’auteur~aide la cible",
   "Si on me harcèle, je…": "le dis à un adulte~garde ma peine pour moi"
  },
  "cell|Qui est qui ?": {
   "[Chaque jour, Karl prend le bonnet de Mia. Lou et Adam regardent et rient. Zoé va chercher la maîtresse.] la cible, qui subit → prénom": "Mia",
   "[Chaque jour, Karl prend le bonnet de Mia. Lou et Adam regardent et rient. Zoé va chercher la maîtresse.] les témoins, qui voient → prénom": "Lou, Adam et Zoé",
   "[Chaque jour, Karl prend le bonnet de Mia. Lou et Adam regardent et rient. Zoé va chercher la maîtresse.] l’auteur ou l’autrice, qui fait mal → prénom": "Karl",
   "[Chaque midi, Jade pousse Omar dans la file. Rose tourne la tête. Malo prévient l’animatrice.] la cible, qui subit → prénom": "Omar",
   "[Chaque midi, Jade pousse Omar dans la file. Rose tourne la tête. Malo prévient l’animatrice.] les témoins, qui voient → prénom": "Rose et Malo",
   "[Chaque midi, Jade pousse Omar dans la file. Rose tourne la tête. Malo prévient l’animatrice.] l’auteur ou l’autrice, qui fait mal → prénom": "Jade",
   "[Depuis des semaines, Eva dit que Tom sent mauvais. Nino entend et ne dit rien. Awa va s’asseoir avec Tom.] la cible, qui subit → prénom": "Tom",
   "[Depuis des semaines, Eva dit que Tom sent mauvais. Nino entend et ne dit rien. Awa va s’asseoir avec Tom.] les témoins, qui voient → prénom": "Nino et Awa",
   "[Depuis des semaines, Eva dit que Tom sent mauvais. Nino entend et ne dit rien. Awa va s’asseoir avec Tom.] l’auteur ou l’autrice, qui fait mal → prénom": "Eva",
   "[Tous les soirs, Max envoie des insultes à Léna. Paul lit les messages. Inès les montre à son père.] la cible, qui subit → prénom": "Léna",
   "[Tous les soirs, Max envoie des insultes à Léna. Paul lit les messages. Inès les montre à son père.] les témoins, qui voient → prénom": "Paul et Inès",
   "[Tous les soirs, Max envoie des insultes à Léna. Paul lit les messages. Inès les montre à son père.] l’auteur ou l’autrice, qui fait mal → prénom": "Max",
   "[À chaque récréation, Théo empêche Lise de jouer. Sam rit. Nour invite Lise.] la cible, qui subit → prénom": "Lise",
   "[À chaque récréation, Théo empêche Lise de jouer. Sam rit. Nour invite Lise.] les témoins, qui voient → prénom": "Sam et Nour",
   "[À chaque récréation, Théo empêche Lise de jouer. Sam rit. Nour invite Lise.] l’auteur ou l’autrice, qui fait mal → prénom": "Théo"
  },
  "pick|Que peut faire un témoin ? Coche trois cases.": {
   "faire comme si de rien": "non",
   "filmer la scène": "non",
   "frapper l’auteur": "non",
   "l’inviter à jouer": "oui",
   "parler à la cible": "oui",
   "prévenir un adulte": "oui",
   "refuser de rire": "oui",
   "rire avec les autres": "non"
  },
  "fill|Complète.": {
   "Numéro gratuit contre le harcèlement :": "3018"
  }
 }
};
const SEQ = {
 "G2-023": [["La feuille tombe sur le sol. #fr3-lf1", "De petits animaux y font des trous. #fr3-lf2", "Il ne reste que les nervures. #fr3-lf3", "La feuille est en miettes. #fr3-lf4", "Les miettes sont devenues de l’humus. #fr3-lf5"]],
 "G2-698": [["l’herbe #fr3-herbe", "le criquet #fr3-criquet", "la mésange #talgoxe"], ["l’herbe #fr3-herbe", "le lièvre #hare", "le renard #forest creatures/fox"], ["la noisette #fr3-noisette", "le mulot #forest creatures/mouse", "le hibou #forest creatures/owl"], ["la salade #vegetables/lettuce", "la limace #fr3-limacebr", "le hérisson #forest creatures/hedgehog"]],
 "G2-744": [["#fr3-flq1", "#fr3-flq2", "#fr3-flq3", "#fr3-flq4", "#fr3-flq5"]],
 "G2-745": [["Je mets le coton tout au fond de l’entonnoir.", "J’ajoute le sable, puis le gravier par-dessus.", "Je verse lentement l’eau trouble dans le filtre.", "Je regarde l’eau qui a coulé dans le verre du bas."]],
 "G2-757": [["Madame la maire, Monsieur le maire,", "Nous sommes les élèves de la classe de CE2.", "Pouvez-vous repeindre le passage piéton ?", "Avec nos salutations respectueuses."], ["Madame la maire, Monsieur le maire,", "Nous sommes les élèves de la classe de CE2.", "Pouvez-vous installer un banc ?", "Avec nos salutations respectueuses."], ["Madame la maire, Monsieur le maire,", "Nous sommes les élèves de la classe de CE2.", "Pouvez-vous planter deux arbres ?", "Avec nos salutations respectueuses."], ["Madame la maire, Monsieur le maire,", "Nous sommes les élèves de la classe de CE2.", "Pouvez-vous installer un garage à vélos ?", "Avec nos salutations respectueuses."], ["Madame la maire, Monsieur le maire,", "Nous sommes les élèves de la classe de CE2.", "Pouvez-vous ouvrir une heure de plus ?", "Avec nos salutations respectueuses."]],
 "G3-023": [["L’air entre par le nez ou la bouche.", "Il descend dans la trachée.", "Il remplit les poumons."]],
 "G3-037": [["Les candidates et les candidats expliquent leurs idées.", "On vote au premier tour.", "Les deux premiers se présentent au second tour.", "La personne élue commence son travail."]],
 "G3-042": [["Le mont Blanc (Alpes) : 4 807 m", "Le piton des Neiges (La Réunion) : 3 071 m", "Le mont Cinto (Corse) : 2 706 m", "Le puy de Sancy (Massif central) : 1 885 m"]],
 "G3-123": [["Je découpe deux bandes et je perce les trous avec un adulte. #fr3-cb1", "J’attache les deux bandes au coude. #fr3-cb2", "Je fixe la ficelle rouge et la ficelle bleue. #fr3-cb3", "Je tire la ficelle rouge : le bras se plie. #fr3-cb4"]],
 "G3-125": [["Je verse le sable dans une bouteille. #fr3-sab1", "Je visse dessus le double bouchon percé. #fr3-sab2", "J’ajoute la bouteille vide, puis je retourne le tout. #fr3-sab3", "Je mesure la durée au chronomètre. #fr3-sab5"]],
 "G3-126": [["La graine est sèche. #fr3-pois1", "La graine germe. #fr3-pois2", "La plante grandit. #fr3-pois3", "La plante fleurit. #fr3-pois4", "L’abeille apporte du pollen. #fr3-pois5", "Les pétales tombent, le fruit se forme. #fr3-pois6", "La gousse mûre contient les graines. #fr3-pois7", "Les graines tombent sur le sol. #fr3-pois8"]],
 "G3-131": [["On sème les grains au printemps.", "On récolte le blé en été.", "On range le grain au grenier.", "On mange du grain tout l’hiver."]],
 "G3-133": [["Paris : environ 11 millions d’habitants", "Lyon : environ 1 million 700 000 habitants", "Marseille : environ 1 million 600 000 habitants", "Toulouse : environ 1 million 100 000 habitants"]],
 "G3-137": [["L’eau sort de la source, dans la colline.", "Elle coule doucement dans l’aqueduc.", "Elle remplit un grand bassin près de la ville.", "Elle arrive aux fontaines et aux thermes."]],
 "G3-139": [["Rome est une petite cité.", "Rome est une République : des hommes citoyens votent.", "Auguste devient le premier empereur.", "L’Empire romain d’Occident prend fin."]],
 "G3-140": [["Des peuples gaulois s’unissent. #fr3-al1", "Ils se réfugient à Alésia. #fr3-al2", "Les Romains entourent la ville. #fr3-al3", "Le chef gaulois se rend. #fr3-al4"]],
 "G3-146": [["Louis V meurt sans enfant. #fr3-hc1", "Les grands seigneurs choisissent. #fr3-hc2", "Hugues Capet est sacré roi. #fr3-hc3", "Son fils Robert est sacré aussi. #fr3-hc4"]],
 "G3-147": [["Le roi fait un serment. #fr3-sacre1", "L’archevêque met de l’huile sur son front. #fr3-sacre2", "Il reçoit le sceptre et la main de justice. #fr3-sacre3", "Il reçoit la couronne. #fr3-sacre4"]],
 "G3-221": [["Lina tape les mots au clavier.", "Le processeur traite les lettres.", "La mémoire enregistre le poème.", "L’imprimante sort la feuille."], ["Tom parle dans le microphone.", "Le processeur traite le son.", "La mémoire garde l’enregistrement.", "Le haut-parleur fait entendre la voix."], ["Awa déplace la souris.", "Le processeur calcule les traits.", "La mémoire garde le dessin.", "L’écran montre le dessin terminé."], ["La caméra prend l’image.", "Le processeur traite les couleurs.", "La mémoire enregistre la photo.", "L’imprimante sort la photo."], ["Inès tape les nombres au clavier.", "Le processeur fait le calcul.", "La mémoire garde le tableau.", "L’écran affiche le résultat."]],
 "G3-222": [["Fermer et bloquer la porte.", "Remplir d’eau.", "Tourner et laver.", "Vider l’eau sale et rincer.", "Essorer, puis débloquer la porte."]],
 "G3-228": [["Nous observons un problème dans l’école.", "Nous choisissons une action par un vote.", "Nous partageons les rôles.", "Nous agissons pendant quatre semaines.", "Nous mesurons et nous faisons le bilan."]],
 "G3-230": [["le galet taillé #fr3-galettaille", "le biface #fr3-biface", "la pointe de silex #fr3-pointesilex", "l’aiguille à chas #fr3-aiguilleos"]],
 "G3-232": [["3000 av. J.-C.", "600 av. J.-C.", "52 av. J.-C.", "476 apr. J.-C.", "987 apr. J.-C."], ["1000 av. J.-C.", "500 av. J.-C.", "27 av. J.-C.", "250 apr. J.-C.", "800 apr. J.-C."], ["2000 av. J.-C.", "600 av. J.-C.", "43 av. J.-C.", "100 apr. J.-C.", "476 apr. J.-C."], ["3000 av. J.-C.", "1000 av. J.-C.", "52 av. J.-C.", "52 apr. J.-C.", "987 apr. J.-C."], ["600 av. J.-C.", "500 av. J.-C.", "27 av. J.-C.", "476 apr. J.-C.", "800 apr. J.-C."]],
 "G3-415": [["Les habitants élisent le conseil municipal.", "Le conseil élit le maire.", "Le conseil discute d’un projet.", "Le conseil vote : le projet est décidé."]],
 "G3-428": [["J’appuie sur le levier.", "Les roues dentées tournent.", "Le marteau bouge.", "Le timbre sonne : dring !"]],
 "G3-608": [["Je choisis un adulte de confiance.", "Je dis : « J’ai besoin de te parler. »", "Je raconte ce qui se passe.", "Si rien ne change, je parle à un autre adulte."]],
 "G3-709": [["Je prends un bulletin. #fr3-bulletin3", "Je choisis dans l’isoloir. #fr3-isoloir3", "Je mets l’enveloppe dans l’urne. #fr3-urne3", "On compte les voix. #fr3-depouille3"]],
 "G3-712": [["La lumière arrive jusqu’au sol.", "Des herbes et des fleurs poussent.", "Des insectes viennent sur les fleurs.", "Des oiseaux viennent manger ces insectes."]],
 "G3-716": [["Le blé mûrit au soleil. #fr3-champble3", "On moissonne. #fr3-moissonneuse", "On écrase les grains au moulin. #fr3-moulin3", "On obtient la farine. #fr3-sacfarine3", "On pétrit la pâte. #fr3-petrin3", "On cuit le pain au four. #fr3-four3"]],
 "G3-887": [["Je l’éloigne et j’appelle un adulte.", "Je mets sa main sous l’eau du robinet.", "J’attends au moins dix minutes.", "Un adulte regarde la brûlure."], ["Je préviens un adulte.", "Elle s’assoit, la tête un peu penchée en avant.", "Elle pince ses deux narines pendant dix minutes, sans relâcher.", "Si le sang coule encore, l’adulte appelle le 15."], ["Je préviens un adulte.", "On se lave les mains.", "On lave le genou avec de l’eau et du savon.", "On met un pansement."], ["Je préviens un adulte.", "Il prend une poche froide.", "Il l’entoure d’un linge.", "On pose le linge froid sur la bosse."], ["Je préviens un adulte.", "On lave la coupure.", "On appuie avec un linge propre.", "Quand cela ne saigne plus, on met un pansement."]],
 "G3-969": [["Je reçois un message méchant.", "Je fais une capture d’écran.", "Je montre la capture à un adulte.", "L’adulte appelle le 3018 ou l’école."]]
};
const PLACE = {
 "G2-745": {"2|le sable": [[0.729, 0.381]], "2|le coton": [[0.729, 0.541]], "2|le gravier": [[0.729, 0.221]]},
 "G2-832": {"2|Orléans délivrée, en 1429": [[0.685, 0.383]], "2|la défaite d’Azincourt, en 1415": [[0.601, 0.17]], "2|la fin de la guerre, en 1453": [[0.829, 0.17]], "2|le début de la guerre, en 1337": [[0.134, 0.383]]},
 "G3-023": {"2|la trachée": [[0.345, 0.424]], "2|le nez": [[0.155, 0.145]], "2|la bouche": [[0.158, 0.293]], "2|les poumons": [[0.406, 0.919]]},
 "G3-042": {"1|les Alpes, à l’est": [[0.859, 0.595]], "1|le Massif central, au milieu": [[0.443, 0.557]], "1|les Pyrénées, au sud-ouest": [[0.406, 0.928]], "2|les Vosges": [[0.459, 0.299]], "2|le piton des Neiges": [[0.628, 0.263]], "2|la montagne corse": [[0.456, 0.871]], "2|le Massif central": [[0.231, 0.557]], "2|les Pyrénées": [[0.212, 0.928]], "2|les Alpes": [[0.448, 0.595]], "2|le Jura": [[0.436, 0.49]]},
 "G3-123": {"2|un tendon": [[0.316, 0.768]], "2|l’humérus": [[0.035, 0.405]], "2|le biceps": [[0.274, 0.148]], "2|le triceps": [[0.029, 0.67]]},
 "G3-126": {"3|les ovules": [[0.774, 0.776]], "3|un pétale": [[0.21, 0.484]], "3|une étamine": [[0.242, 0.253]], "3|le pistil": [[0.758, 0.292]]},
 "G3-129": {"1|Pour déplacer le curseur": [[0.813, 0.897]], "1|Pour effacer la lettre d’avant": [[0.866, 0.164]], "1|Pour séparer deux mots": [[0.421, 0.897]], "1|Pour aller à la ligne": [[0.906, 0.345]], "1|Pour écrire une lettre majuscule": [[0.07, 0.707]]},
 "G3-133": {"1|Lyon, à l’est": [[0.615, 0.528]], "1|Toulouse, au sud-ouest": [[0.408, 0.734]], "1|Marseille, au bord de la Méditerranée": [[0.653, 0.864]], "1|Paris, au sud de Lille": [[0.459, 0.239]], "1|Lille, tout au nord": [[0.628, 0.094]], "2|Marseille": [[0.653, 0.864]], "2|Lille": [[0.628, 0.094]], "2|Toulouse": [[0.408, 0.734]], "2|Paris": [[0.459, 0.239]], "2|Lyon": [[0.615, 0.528]]},
 "G3-134": {"1|la Martinique, au sud de la Guadeloupe": [[0.035, 0.194]], "1|La Réunion, plus loin que Mayotte": [[0.654, 0.828]], "1|la Guyane, en Amérique du Sud": [[0.362, 0.657]], "1|Mayotte, près de l’Afrique": [[0.64, 0.621]], "1|la Guadeloupe, un archipel des Antilles": [[0.029, 0.153]], "2|Guadeloupe": [[0.027, 0.146]], "2|Nouvelle-Calédonie": [[0.882, 0.826]], "2|La Réunion": [[0.656, 0.832]], "2|Polynésie française": [[0.086, 0.814]], "2|Saint-Pierre-et-Miquelon": [[0.375, 0.223]], "2|Mayotte": [[0.642, 0.618]], "2|Martinique": [[0.033, 0.187]], "2|Guyane": [[0.364, 0.662]]},
 "G3-137": {"2|les thermes": [[0.373, 0.733]], "2|l’aqueduc": [[0.059, 0.346]], "2|l’amphithéâtre": [[0.901, 0.56]], "2|le théâtre": [[0.776, 0.353]], "2|le forum": [[0.388, 0.366]], "2|le temple": [[0.637, 0.506]]},
 "G3-139": {"1|la Gaule": [[0.226, 0.417]], "1|Rome": [[0.334, 0.654]], "1|la mer Méditerranée": [[0.484, 0.826]], "2|la Gaule": [[0.226, 0.417]], "2|l’Italie": [[0.395, 0.537]], "2|la Grèce": [[0.537, 0.666]], "2|l’Hispanie": [[0.124, 0.643]], "2|l’Afrique": [[0.327, 0.793]], "2|la Bretagne": [[0.168, 0.238]], "2|l’Égypte": [[0.661, 1.025]]},
 "G3-141": {"1|le forum": [[0.427, 0.348]], "1|la voie pavée": [[0.77, 0.948]], "1|le temple": [[0.652, 0.34]], "1|la maison": [[0.29, 0.407]], "1|l’amphithéâtre": [[0.96, 0.407]], "1|l’aqueduc": [[0.044, 0.17]], "2|on y cueille le raisin": [[0.948, 0.525]], "2|on y garde la récolte": [[0.302, 0.896]], "2|on y récolte le blé": [[0.041, 0.614]], "2|la famille riche y habite": [[0.255, 0.266]], "2|on y écrase le raisin": [[0.699, 0.57]]},
 "G3-144": {"1|les immeubles anciens": [[0.954, 0.134]], "1|la place": [[0.578, 0.926], [0.519, 0.974]], "1|les commerces": [[0.178, 0.926]], "1|l’église": [[0.323, 0.118], [0.572, 0.198]], "1|la terrasse": [[0.948, 0.926]], "1|la rue étroite": [[0.566, 0.126]], "1|l’aire de jeux": [[0.047, 0.974]], "1|la barre": [[0.495, 0.262]], "1|l’école": [[0.403, 0.806]], "1|la piste cyclable": [[0.542, 0.894]], "1|le toit végétalisé": [[0.77, 0.334]], "1|la tour": [[0.228, 0.174]], "1|le jardin": [[0.252, 0.878]], "1|la haie": [[0.584, 0.918]], "1|la voiture": [[0.83, 0.726]], "1|la rue en boucle": [[0.504, 0.926]], "1|la maison": [[0.039, 0.494]], "1|l’arrêt de bus": [[0.696, 0.182]], "1|les maisons anciennes": [[0.696, 0.358]], "1|les champs": [[0.053, 0.35]], "1|la mairie": [[0.05, 0.758]], "1|la ferme": [[0.963, 0.926]]},
 "G3-150": {"1|l’élevage": [[0.738, 0.726]], "1|la vigne": [[0.874, 0.27]], "1|le champ de blé": [[0.044, 0.39]], "1|le tracteur": [[0.326, 0.878]], "1|le hangar": [[0.397, 0.342]], "1|le silo": [[0.64, 0.222]], "1|la grue": [[0.732, 0.126]], "1|l’entrepôt": [[0.533, 0.35]], "1|la voie ferrée": [[0.044, 0.95]], "1|le porte-conteneurs": [[0.96, 0.974]], "1|le quai": [[0.616, 0.91]], "1|l’usine": [[0.281, 0.326]], "1|le parking": [[0.041, 0.974]], "1|l’hypermarché": [[0.341, 0.278]], "1|le rond-point": [[0.489, 0.966]], "1|le restaurant": [[0.702, 0.742]], "1|la gare": [[0.969, 0.31]], "1|la tour de bureaux": [[0.868, 0.182]], "1|l’hôtel": [[0.273, 0.334]], "1|la piste de ski": [[0.895, 0.374]], "1|le chalet": [[0.93, 0.966]], "1|la remontée mécanique": [[0.67, 0.286]], "1|le port de plaisance": [[0.142, 0.454]], "1|la plage": [[0.036, 0.966]]},
 "G3-204": {"2|la recharge": [[0.6, 0.27]], "2|le ressort": [[0.806, 0.27]], "2|la pointe": [[0.932, 0.27]], "2|le bouton-poussoir": [[0.071, 0.27]], "2|le corps": [[0.294, 0.27]]},
 "G3-215": {"2|les côtes": [[0.194, 0.353]], "2|la colonne vertébrale": [[0.806, 0.506]], "2|le fémur": [[0.194, 0.673]], "2|le crâne": [[0.194, 0.12]], "2|l’humérus": [[0.806, 0.3]]},
 "G3-221": {"2|le haut-parleur": [[0.056, 0.846]], "2|le clavier": [[0.281, 0.93]], "2|le microphone": [[0.131, 0.392]], "2|l’imprimante": [[0.944, 0.253]], "2|l’unité centrale": [[0.734, 0.115]], "2|l’écran": [[0.234, 0.107]], "2|la souris": [[0.631, 0.93]]},
 "G3-224": {"2|le têtard": [[0.332, 0.475]], "2|la larve de dytique": [[0.358, 0.698]], "2|la perche": [[0.539, 0.672]], "2|la libellule": [[0.774, 0.098]], "2|la cane": [[0.303, 0.245]], "2|la grenouille": [[0.913, 0.205]], "2|le héron": [[0.048, 0.118]], "2|le gerris": [[0.648, 0.218]]},
 "G3-231": {"1|la cueillette": [[0.785, 0.703]], "1|le vêtement": [[0.216, 0.925]], "1|la chasse": [[0.599, 0.451]], "1|la tente": [[0.041, 0.466]], "1|le feu": [[0.35, 0.614]], "1|le troupeau": [[0.877, 0.333]]},
 "G3-233": {"1|le cerf": [[0.93, 0.318]], "1|le taureau": [[0.11, 0.227]], "1|le cheval": [[0.471, 0.209]], "1|l’ours": [[0.948, 0.263]], "1|le lion": [[0.092, 0.272]], "1|le rhinocéros": [[0.388, 0.227]]},
 "G3-240": {"1|la Haute-Corse": [[0.463, 0.861]], "1|Lyon et la vallée du Rhône": [[0.397, 0.547]], "1|Marseille et la côte": [[0.41, 0.871]], "1|le sud des Alpes": [[0.453, 0.652]], "1|Paris et sa région": [[0.228, 0.223]], "1|la Lozère, dans le Massif central": [[0.261, 0.699]], "1|Lille et ses environs": [[0.336, 0.071]], "2|Paris et sa région": [[0.228, 0.223]], "2|le sud des Alpes": [[0.453, 0.652]], "2|la Lozère, dans le Massif central": [[0.261, 0.699]], "2|Marseille et la côte": [[0.41, 0.871]], "2|Lille et ses environs": [[0.336, 0.071]], "2|la Haute-Corse": [[0.463, 0.861]], "2|Lyon et la vallée du Rhône": [[0.397, 0.547]]},
 "G3-413": {"1|la mairie, rue des Écoles et avenue du Parc": [[0.599, 0.172]], "1|l’école, rue des Écoles, à l’ouest": [[0.111, 0.373]], "1|la boulangerie, rue du Marché et rue Verte": [[0.179, 0.866]], "1|la médiathèque, rue des Écoles et rue du Port": [[0.821, 0.172]], "1|la gare, rue du Marché, à l’est": [[0.889, 0.873]], "1|le stade, avec sa piste": [[0.667, 0.902]], "1|l’arrêt de tramway, avenue du Parc et rue du Marché": [[0.512, 0.859]], "1|le parc, avec son étang": [[0.389, 0.581]]},
 "G3-414": {"1|le Rhône, qui passe à Lyon": [[0.715, 0.676]], "1|la Seine, qui passe à Paris": [[0.484, 0.202]], "1|la Loire, qui passe à Nantes": [[0.609, 0.404]], "1|la Garonne, qui passe à Toulouse": [[0.409, 0.642]], "2|la Loire": [[0.609, 0.404]], "2|la Garonne / Toulouse": [[0.409, 0.642]], "2|la Seine": [[0.484, 0.202]], "2|le Rhin / Strasbourg": [[0.909, 0.338]], "2|le Rhône": [[0.715, 0.676]], "2|la Loire / Nantes": [[0.609, 0.404]], "2|le Rhin": [[0.909, 0.338]], "2|le Rhône / Lyon": [[0.715, 0.676]], "2|la Garonne": [[0.409, 0.642]], "2|la Seine / Paris": [[0.484, 0.202]]},
 "G3-416": {"1|Charles VII, roi en 1422": [[0.801, 0.17], [0.801, 0.383]], "1|Louis IX, roi en 1226": [[0.475, 0.17], [0.475, 0.383]], "1|Louis VI, roi en 1108": [[0.279, 0.17]], "1|Philippe VI, roi en 1328": [[0.644, 0.383], [0.644, 0.17]], "1|Philippe Auguste, roi en 1180": [[0.398, 0.383]], "1|Hugues Capet, roi en 987": [[0.077, 0.383]], "1|Philippe le Bel, roi en 1285": [[0.573, 0.17]], "1|Charles V, roi en 1364": [[0.704, 0.383]], "1|Louis XI, roi en 1461": [[0.866, 0.17]]},
 "G3-428": {"1|les roues dentées": [[0.927, 0.552]], "1|le timbre": [[0.233, 0.143]], "1|le marteau": [[0.887, 0.207]], "1|le levier": [[0.08, 0.343]], "2|piles": [[0.29, 0.891]], "2|interrupteur": [[0.484, 0.162]], "2|ampoule": [[0.671, 0.914]], "2|ressort": [[0.071, 0.173]]},
 "G3-712": {"2|le sol": [[0.035, 0.931]], "2|la strate arbustive": [[0.035, 0.612]], "2|la strate arborée": [[0.035, 0.256]], "2|la strate herbacée": [[0.035, 0.731]], "2|la mousse": [[0.974, 0.725]], "2|Le pic creuse un trou haut dans le tronc.": [[0.035, 0.256]], "2|Le ver de terre creuse des galeries.": [[0.035, 0.931]], "2|Le bouvreuil niche dans un buisson.": [[0.035, 0.612]], "2|L’abeille visite les fleurs du sous-bois.": [[0.035, 0.731]], "2|Le faon se cache dans les fougères.": [[0.035, 0.731]], "2|L’écureuil fait son nid en haut du chêne.": [[0.035, 0.256]], "2|Le blaireau creuse son terrier sous la terre.": [[0.035, 0.931]]},
 "G3-713": {"2|le renard": [[0.859, 0.098]], "2|la mésange": [[0.359, 0.152]], "2|le mulot": [[0.672, 0.438]], "2|le hibou": [[0.563, 0.092]], "2|l’épervier": [[0.078, 0.098]], "2|la chenille": [[0.2, 0.398]]},
 "G3-731": {"1|le feu arrière": [[0.21, 0.257]], "1|les catadioptres de roue": [[0.155, 0.785]], "1|les freins": [[0.765, 0.457]], "1|le feu avant": [[0.855, 0.235]], "1|la sonnette": [[0.519, 0.107]], "1|le catadioptre arrière": [[0.123, 0.485]]}
};
module.exports = { FACTS, SEQ, PLACE };

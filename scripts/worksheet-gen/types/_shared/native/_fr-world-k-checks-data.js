/** _fr-world-k-checks-data.js: the questions of the check cards of the grande section, explorer le monde et vivre ensemble (2026-12-22,
 *  batch fr-units-world-k). Most are the questions of the pages themselves (_fr-world-k-modes-*.js), read by a native speaker; the
 *  older types have questions of their own. item: { q, l: picture asked about, r: [word, picture] or the number of the sign, x: wrong pictures, s: signs } */
'use strict';
const SIGNS = {
 "sens": [
  [
   "l’œil",
   "body parts/eye"
  ],
  [
   "l’oreille",
   "body parts/ear"
  ],
  [
   "le nez",
   "body parts/nose"
  ],
  [
   "la langue",
   "body parts/tongue"
  ],
  [
   "la main",
   "body parts/hand"
  ]
 ],
 "pouce": [
  [
   "oui",
   "thumb:1"
  ],
  [
   "non",
   "thumb:0"
  ]
 ],
 "plie": [
  [
   "plié",
   "o:ico-plie"
  ],
  [
   "tendu",
   "o:ico-tendu"
  ]
 ],
 "recolte": [
  [
   "feuille",
   "o:feuilles"
  ],
  [
   "graine ou fruit",
   "o:graines-arbre"
  ],
  [
   "autre chose",
   "o:trouvailles"
  ]
 ],
 "pousse": [
  [
   "sous la terre",
   "o:sousterre"
  ],
  [
   "sur une plante",
   "o:surplante"
  ],
  [
   "sur un arbre",
   "o:surarbre"
  ]
 ],
 "courant": [
  [
   "prise",
   "o:prise"
  ],
  [
   "pile",
   "o:batteri"
  ],
  [
   "sans électricité",
   "o:ampoule#0"
  ]
 ],
 "eau": [
  [
   "liquide",
   "o:robinet"
  ],
  [
   "solide",
   "o:fonte#1"
  ]
 ],
 "dissout": [
  [
   "il disparaît",
   "o:verreeau#dissous"
  ],
  [
   "il reste visible",
   "o:verreeau#fond"
  ]
 ],
 "aliments": [
  [
   "fruits, légumes",
   "o:pan-fruits"
  ],
  [
   "pain, riz, pâtes",
   "o:pan-pain"
  ],
  [
   "avec du lait",
   "o:pan-lait"
  ]
 ],
 "coeur": [
  [
   "le corps bouge",
   "o:ico-coeurvite"
  ],
  [
   "il se repose",
   "o:ico-coeurlent"
  ]
 ],
 "travers": [
  [
   "le chat visible",
   "o:chatderriere#oui"
  ],
  [
   "le chat caché",
   "o:chatderriere#non"
  ]
 ],
 "aimant": [
  [
   "attiré par l'aimant",
   "o:aimant#oui"
  ],
  [
   "pas attiré",
   "o:aimant#non"
  ]
 ],
 "gouttes": [
  [
   "imperméable",
   "o:gouttesur#oui"
  ],
  [
   "l'eau passe",
   "o:gouttesur#non"
  ]
 ],
 "bac": [
  [
   "cela flotte",
   "o:bac#flotte"
  ],
  [
   "cela coule",
   "o:bac#coule"
  ]
 ],
 "danger": [
  [
   "ça pique",
   "o:ico-pique"
  ],
  [
   "ça coupe",
   "o:ico-coupe"
  ],
  [
   "ça brûle",
   "o:ico-brule"
  ]
 ],
 "toucher": [
  [
   "je peux",
   "o:ico-mainoui"
  ],
  [
   "je laisse",
   "o:ico-mainnon"
  ]
 ],
 "secours": [
  [
   "les secours",
   "o:tel112"
  ],
  [
   "un adulte suffit",
   "o:ico-adulte"
  ]
 ],
 "poubelles": [
  [
   "les emballages",
   "b:jaune"
  ],
  [
   "le verre",
   "b:verre"
  ],
  [
   "les biodéchets",
   "b:bio"
  ]
 ],
 "journuit": [
  [
   "le jour",
   "o:soleil"
  ],
  [
   "la nuit",
   "o:lune"
  ]
 ],
 "coeurs": [
  [
   "du bien",
   "o:coeur"
  ],
  [
   "cela blesse",
   "o:coeurtriste"
  ]
 ],
 "gd": [
  [
   "à gauche",
   "o:ico-gauche"
  ],
  [
   "à droite",
   "o:ico-droite"
  ]
 ],
 "temps": [
  [
   "autrefois",
   "o:ico-autrefois"
  ],
  [
   "aujourd'hui",
   "o:ico-aujourdhui"
  ]
 ],
 "pareil": [
  [
   "pareil",
   "o:ico-pareil2"
  ],
  [
   "différent",
   "o:ico-diff"
  ]
 ],
 "terremer": [
  [
   "la terre",
   "o:ico-terre"
  ],
  [
   "la mer",
   "o:ico-mer"
  ]
 ],
 "regions": [
  [
   "la banquise",
   "s:reg-banquise"
  ],
  [
   "le désert",
   "s:reg-desert"
  ],
  [
   "la forêt tropicale",
   "s:reg-foret"
  ]
 ],
 "transports": [
  [
   "sur terre",
   "o:ico-terre"
  ],
  [
   "sur l’eau",
   "o:ico-mer"
  ],
  [
   "dans l’air",
   "o:nuage"
  ]
 ]
};
const T = {
 'K-001': { items: [
  {"q":"Elle boit. Son coude est-⁠il plié ou tendu ?","l":"s:a-coudeplie","s":"plie","r":0},
  {"q":"Il fait le T. Ses coudes sont-⁠ils pliés ou tendus ?","l":"s:a-brastendus","s":"plie","r":1},
  {"q":"Elle lève une jambe. Le genou levé est-⁠il plié ou tendu ?","l":"s:a-genouleve","s":"plie","r":0},
  {"q":"Il lance le pied dans le ballon. Son genou est-⁠il plié ou tendu ?","l":"s:a-coupdepied","s":"plie","r":1},
  {"q":"Elle s’accroupit. Ses genoux sont-⁠ils pliés ou tendus ?","l":"s:a-accroupi","s":"plie","r":0},
  {"q":"Elle touche le ciel. Ses coudes sont-⁠ils pliés ou tendus ?","l":"s:a-brasenlair","s":"plie","r":1},
  {"q":"Elle a les mains sur les hanches. Ses coudes sont-⁠ils pliés ou tendus ?","l":"s:a-mainshanches","s":"plie","r":0},
  {"q":"Il est debout, bien droit. Ses genoux sont-⁠ils pliés ou tendus ?","l":"s:a-debout","s":"plie","r":1}
 ] },
 'K-003': { items: [
  {"q":"Noé prend une pose. Regarde ses bras, puis ses jambes. Quel pantin est pareil ?","l":"o:enfant#t|0","r":["le pantin : les bras tendus sur les côtés","o:pantin#t"],"x":[["le pantin : les deux bras en l’air","o:pantin#hautbras"],["le pantin : un bras plié qui salue","o:pantin#salut"],["le pantin : assis","o:pantin#assis"],["le pantin : il court","o:pantin#court"],["le pantin : il saute, bras et jambes écartés","o:pantin#saute"],["le pantin : les mains sur les hanches","o:pantin#hanches"],["le pantin : il marche","o:pantin#marche"]]},
  {"q":"Inès prend une pose. Regarde ses bras, puis ses jambes. Quel pantin est pareil ?","l":"o:enfant#hautbras|1","r":["le pantin : les deux bras en l’air","o:pantin#hautbras"],"x":[["le pantin : les bras tendus sur les côtés","o:pantin#t"],["le pantin : un bras plié qui salue","o:pantin#salut"],["le pantin : assis","o:pantin#assis"],["le pantin : il court","o:pantin#court"],["le pantin : il saute, bras et jambes écartés","o:pantin#saute"],["le pantin : les mains sur les hanches","o:pantin#hanches"],["le pantin : il marche","o:pantin#marche"]]},
  {"q":"Jeanne prend une pose. Regarde ses bras, puis ses jambes. Quel pantin est pareil ?","l":"o:enfant#salut|2","r":["le pantin : un bras plié qui salue","o:pantin#salut"],"x":[["le pantin : les bras tendus sur les côtés","o:pantin#t"],["le pantin : les deux bras en l’air","o:pantin#hautbras"],["le pantin : assis","o:pantin#assis"],["le pantin : il court","o:pantin#court"],["le pantin : il saute, bras et jambes écartés","o:pantin#saute"],["le pantin : les mains sur les hanches","o:pantin#hanches"],["le pantin : il marche","o:pantin#marche"]]},
  {"q":"Awa prend une pose. Regarde ses bras, puis ses jambes. Quel pantin est pareil ?","l":"o:enfant#assis|3","r":["le pantin : assis","o:pantin#assis"],"x":[["le pantin : les bras tendus sur les côtés","o:pantin#t"],["le pantin : les deux bras en l’air","o:pantin#hautbras"],["le pantin : un bras plié qui salue","o:pantin#salut"],["le pantin : il court","o:pantin#court"],["le pantin : il saute, bras et jambes écartés","o:pantin#saute"],["le pantin : les mains sur les hanches","o:pantin#hanches"],["le pantin : il marche","o:pantin#marche"]]},
  {"q":"Léa prend une pose. Regarde ses bras, puis ses jambes. Quel pantin est pareil ?","l":"o:enfant#court|4","r":["le pantin : il court","o:pantin#court"],"x":[["le pantin : les bras tendus sur les côtés","o:pantin#t"],["le pantin : les deux bras en l’air","o:pantin#hautbras"],["le pantin : un bras plié qui salue","o:pantin#salut"],["le pantin : assis","o:pantin#assis"],["le pantin : il saute, bras et jambes écartés","o:pantin#saute"],["le pantin : les mains sur les hanches","o:pantin#hanches"],["le pantin : il marche","o:pantin#marche"]]},
  {"q":"Karim prend une pose. Regarde ses bras, puis ses jambes. Quel pantin est pareil ?","l":"o:enfant#saute|5","r":["le pantin : il saute, bras et jambes écartés","o:pantin#saute"],"x":[["le pantin : les bras tendus sur les côtés","o:pantin#t"],["le pantin : les deux bras en l’air","o:pantin#hautbras"],["le pantin : un bras plié qui salue","o:pantin#salut"],["le pantin : assis","o:pantin#assis"],["le pantin : il court","o:pantin#court"],["le pantin : les mains sur les hanches","o:pantin#hanches"],["le pantin : il marche","o:pantin#marche"]]},
  {"q":"Cet enfant prend une pose. Regarde ses bras, puis ses jambes. Quel pantin est pareil ?","l":"o:enfant#hanches|6","r":["le pantin : les mains sur les hanches","o:pantin#hanches"],"x":[["le pantin : les bras tendus sur les côtés","o:pantin#t"],["le pantin : les deux bras en l’air","o:pantin#hautbras"],["le pantin : un bras plié qui salue","o:pantin#salut"],["le pantin : assis","o:pantin#assis"],["le pantin : il court","o:pantin#court"],["le pantin : il saute, bras et jambes écartés","o:pantin#saute"],["le pantin : il marche","o:pantin#marche"]]},
  {"q":"Malo prend une pose. Regarde ses bras, puis ses jambes. Quel pantin est pareil ?","l":"o:enfant#marche|7","r":["le pantin : il marche","o:pantin#marche"],"x":[["le pantin : les bras tendus sur les côtés","o:pantin#t"],["le pantin : les deux bras en l’air","o:pantin#hautbras"],["le pantin : un bras plié qui salue","o:pantin#salut"],["le pantin : assis","o:pantin#assis"],["le pantin : il court","o:pantin#court"],["le pantin : il saute, bras et jambes écartés","o:pantin#saute"],["le pantin : les mains sur les hanches","o:pantin#hanches"]]}
 ] },
 'K-355': { cols: 1, items: [
  {"q":"Le tambour joue. Avec quoi l’entends-⁠tu ?","l":"music/drum","s":"sens","r":1},
  {"q":"Le téléphone sonne. Avec quoi l’entends-⁠tu ?","l":"around the house/telephone","s":"sens","r":1},
  {"q":"La rose sent bon. Avec quoi le sais-⁠tu ?","l":"o:roseepines","s":"sens","r":2},
  {"q":"Le gâteau cuit dans le four fermé. Tu ne le vois pas, mais il sent bon. Avec quoi le sais-⁠tu ?","l":"o:fourgateau","s":"sens","r":2},
  {"q":"Tu goûtes le citron : il est acide ! Avec quoi le sais-⁠tu ?","l":"fruits/lemon","s":"sens","r":3},
  {"q":"Tu manges une glace, les yeux fermés : elle est à la fraise ! Avec quoi le sais-⁠tu ?","l":"beach/ice_cream","s":"sens","r":3},
  {"q":"Les yeux fermés, tu touches le coussin : il est tout doux. Avec quoi le sais-⁠tu ?","l":"furniture/cushion","s":"sens","r":4},
  {"q":"Tu devines ce qu’il y a au fond du sac, sans regarder. Avec quoi ?","l":"accessories/backpack","s":"sens","r":4},
  {"q":"L’arc-en-ciel a de belles couleurs. Avec quoi les vois-⁠tu ?","l":"weather/rainbow","s":"sens","r":0},
  {"q":"Tu cherches le loup dans l’image du livre. Avec quoi le trouves-⁠tu ?","l":"classroom/book","s":"sens","r":0}
 ] },
 'G1-756': { cols: 1, items: [
  {"q":"Regarde les enfants. Lequel est le plus jeune ?","r":["le bébé au berceau","s:age-bebe#0"],"x":[["les premiers pas","s:age-marche#0"],["la grande section","s:age-gs#0"]]},
  {"q":"Regarde les enfants. Lequel est le plus jeune ?","r":["à quatre pattes","s:age-quatrepattes#1"],"x":[["la petite section","s:age-ps#1"],["les premiers pas","s:age-marche#1"]]},
  {"q":"Regarde les enfants. Lequel est le plus âgé ?","r":["la grande section","s:age-gs#2"],"x":[["les premiers pas","s:age-marche#2"],["à quatre pattes","s:age-quatrepattes#2"]]},
  {"q":"Regarde les enfants. Lequel est le plus âgé ?","r":["la petite section","s:age-ps#3"],"x":[["le bébé au berceau","s:age-bebe#3"],["les premiers pas","s:age-marche#3"]]},
  {"q":"Le bébé dort dans son berceau. Que saura-⁠t-⁠il faire en premier ?","l":"s:age-bebe#4","r":["à quatre pattes","s:age-quatrepattes#4"],"x":[["la grande section","s:age-gs#4"],["la petite section","s:age-ps#4"]]},
  {"q":"Il se déplace à quatre pattes. Que va-⁠t-⁠il apprendre ensuite ?","l":"s:age-quatrepattes#5","r":["les premiers pas","s:age-marche#5"],"x":[["la grande section","s:age-gs#5"],["la petite section","s:age-ps#5"]]},
  {"q":"Cet enfant entre à l’école pour la première fois. Quelle image est-⁠ce ?","r":["la petite section","s:age-ps#6"],"x":[["à quatre pattes","s:age-quatrepattes#6"],["le bébé au berceau","s:age-bebe#6"]]},
  {"q":"Cet enfant aura bientôt six ans. Il est plus grand que l’année dernière. Quelle image est-⁠ce ?","r":["la grande section","s:age-gs#7"],"x":[["les premiers pas","s:age-marche#7"],["le bébé au berceau","s:age-bebe#7"]]}
 ] },
 'K-745': { items: [
  {"q":"Léa a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"o:dore#chene","s":"recolte","r":0},
  {"q":"Malo a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"o:fhetre","s":"recolte","r":0},
  {"q":"Awa a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"o:dore#tilleul","s":"recolte","r":0},
  {"q":"Karim a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"o:dore#marronnier","s":"recolte","r":0},
  {"q":"Jeanne a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"o:dore#bouleau","s":"recolte","r":0},
  {"q":"Hugo a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"o:erable","s":"recolte","r":0},
  {"q":"Inès a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"miscellaneous/acorn","s":"recolte","r":1},
  {"q":"Noé a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"su/kastanie","s":"recolte","r":1},
  {"q":"Lina a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"su/buchecker","s":"recolte","r":1},
  {"q":"Sacha a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"su/walnuesse","s":"recolte","r":1},
  {"q":"Aya a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"su/ahornfrucht","s":"recolte","r":1},
  {"q":"Tom a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"su/lindenfrucht","s":"recolte","r":1},
  {"q":"Rose a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"o:plume","s":"recolte","r":2},
  {"q":"Yanis a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"o:caillou","s":"recolte","r":2},
  {"q":"Zoé a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"o:coquille","s":"recolte","r":2},
  {"q":"Adam a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"su/karljohan","s":"recolte","r":2},
  {"q":"Emma a trouvé ceci dehors. Feuille, graine ou fruit, ou autre chose ?","l":"su/mossa","s":"recolte","r":2}
 ] },
 'K-964': { items: [
  {"q":"Une carotte. Où cela pousse-⁠t-⁠il ?","l":"vegetables/carrot","s":"pousse","r":0},
  {"q":"Une pomme de terre. Où cela pousse-⁠t-⁠il ?","l":"vegetables/potato","s":"pousse","r":0},
  {"q":"Une betterave. Où cela pousse-⁠t-⁠il ?","l":"vegetables/beetroot","s":"pousse","r":0},
  {"q":"Un radis. Où cela pousse-⁠t-⁠il ?","l":"vegetables/radish","s":"pousse","r":0},
  {"q":"Un panais. Où cela pousse-⁠t-⁠il ?","l":"vegetables/parsnip","s":"pousse","r":0},
  {"q":"Une tomate. Où cela pousse-⁠t-⁠il ?","l":"vegetables/tomato","s":"pousse","r":1},
  {"q":"Une citrouille. Où cela pousse-⁠t-⁠il ?","l":"vegetables/pumpkin","s":"pousse","r":1},
  {"q":"Un haricot vert. Où cela pousse-⁠t-⁠il ?","l":"o:haricotvert","s":"pousse","r":1},
  {"q":"Une aubergine. Où cela pousse-⁠t-⁠il ?","l":"vegetables/eggplant","s":"pousse","r":1},
  {"q":"Un poivron. Où cela pousse-⁠t-⁠il ?","l":"vegetables/bell_pepper","s":"pousse","r":1},
  {"q":"Un concombre. Où cela pousse-⁠t-⁠il ?","l":"vegetables/cucumber","s":"pousse","r":1},
  {"q":"Une fraise. Où cela pousse-⁠t-⁠il ?","l":"fruits/strawberry","s":"pousse","r":1},
  {"q":"Des petits pois. Où cela pousse-⁠t-⁠il ?","l":"At the Supermarket/peas","s":"pousse","r":1},
  {"q":"Une pomme. Où cela pousse-⁠t-⁠il ?","l":"fruits/apple","s":"pousse","r":2},
  {"q":"Une poire. Où cela pousse-⁠t-⁠il ?","l":"fruits/pear","s":"pousse","r":2},
  {"q":"Une prune. Où cela pousse-⁠t-⁠il ?","l":"fruits/plum","s":"pousse","r":2},
  {"q":"Des cerises. Où cela pousse-⁠t-⁠il ?","l":"fruits/cherry","s":"pousse","r":2},
  {"q":"Une figue. Où cela pousse-⁠t-⁠il ?","l":"fruits/fig","s":"pousse","r":2},
  {"q":"Une pêche. Où cela pousse-⁠t-⁠il ?","l":"fruits/peach","s":"pousse","r":2},
  {"q":"Un abricot. Où cela pousse-⁠t-⁠il ?","l":"fruits/apricot","s":"pousse","r":2},
  {"q":"Une noix. Où cela pousse-⁠t-⁠il ?","l":"su/walnuesse","s":"pousse","r":2}
 ] },
 'K-973': { items: [
  {"q":"Qui a six pattes ?","r":["une coccinelle","su/nyckelpiga-ovan"],"x":[["un escargot","spring/snail"],["une limace","su/snigel"],["un ver de terre","su/daggmask"],["un escargot des bois","forest creatures/snail"],["une araignée","su/spindel-ovan"],["une araignée dans sa toile","o:toile"],["un cloporte","o:cloporte"],["un mille-pattes","insects and bugs/millipede"]],"k":"six"},
  {"q":"Compte bien : laquelle a six pattes ?","r":["une fourmi","su/myra-ovan"],"x":[["un escargot","spring/snail"],["une limace","su/snigel"],["un ver de terre","su/daggmask"],["un escargot des bois","forest creatures/snail"],["une araignée","su/spindel-ovan"],["une araignée dans sa toile","o:toile"],["un cloporte","o:cloporte"],["un mille-pattes","insects and bugs/millipede"]],"k":"six"},
  {"q":"Trois pattes de chaque côté : qui est-⁠ce ?","r":["une abeille","su/honungsbi"],"x":[["un escargot","spring/snail"],["une limace","su/snigel"],["un ver de terre","su/daggmask"],["un escargot des bois","forest creatures/snail"],["une araignée","su/spindel-ovan"],["une araignée dans sa toile","o:toile"],["un cloporte","o:cloporte"],["un mille-pattes","insects and bugs/millipede"]],"k":"six"},
  {"q":"Cherche bien. Qui a six pattes ?","r":["un papillon","o:papillon6"],"x":[["un escargot","spring/snail"],["une limace","su/snigel"],["un ver de terre","su/daggmask"],["un escargot des bois","forest creatures/snail"],["une araignée","su/spindel-ovan"],["une araignée dans sa toile","o:toile"],["un cloporte","o:cloporte"],["un mille-pattes","insects and bugs/millipede"]],"k":"six"},
  {"q":"Qui a six pattes ?","r":["un bourdon","su/humla-ovan"],"x":[["un escargot","spring/snail"],["une limace","su/snigel"],["un ver de terre","su/daggmask"],["un escargot des bois","forest creatures/snail"],["une araignée","su/spindel-ovan"],["une araignée dans sa toile","o:toile"],["un cloporte","o:cloporte"],["un mille-pattes","insects and bugs/millipede"]],"k":"six"},
  {"q":"Compte bien : laquelle a six pattes ?","r":["une libellule","su/trollslanda-ovan"],"x":[["un escargot","spring/snail"],["une limace","su/snigel"],["un ver de terre","su/daggmask"],["un escargot des bois","forest creatures/snail"],["une araignée","su/spindel-ovan"],["une araignée dans sa toile","o:toile"],["un cloporte","o:cloporte"],["un mille-pattes","insects and bugs/millipede"]],"k":"six"},
  {"q":"Trois pattes de chaque côté : qui est-⁠ce ?","r":["une sauterelle","forest creatures/grasshopper"],"x":[["un escargot","spring/snail"],["une limace","su/snigel"],["un ver de terre","su/daggmask"],["un escargot des bois","forest creatures/snail"],["une araignée","su/spindel-ovan"],["une araignée dans sa toile","o:toile"],["un cloporte","o:cloporte"],["un mille-pattes","insects and bugs/millipede"]],"k":"six"},
  {"q":"Cherche bien. Qui a six pattes ?","r":["une guêpe","insects and bugs/wasp"],"x":[["un escargot","spring/snail"],["une limace","su/snigel"],["un ver de terre","su/daggmask"],["un escargot des bois","forest creatures/snail"],["une araignée","su/spindel-ovan"],["une araignée dans sa toile","o:toile"],["un cloporte","o:cloporte"],["un mille-pattes","insects and bugs/millipede"]],"k":"six"},
  {"q":"J’ai huit pattes et je tisse une toile. Qui suis-je ?","r":["une araignée dans sa toile","o:toile"],"x":[["une fourmi","su/myra-ovan"],["un escargot","spring/snail"],["une libellule","su/trollslanda-ovan"],["un ver de terre","su/daggmask"]],"k":"autre"},
  {"q":"Je n’ai pas de pattes et je porte ma maison sur mon dos. Qui suis-je ?","r":["un escargot des bois","forest creatures/snail"],"x":[["un ver de terre","su/daggmask"],["une coccinelle","su/nyckelpiga-ovan"],["un cloporte","o:cloporte"],["une araignée","su/spindel-ovan"]],"k":"autre"},
  {"q":"Je n’ai pas de pattes et je creuse des galeries dans la terre. Qui suis-je ?","r":["un ver de terre","su/daggmask"],"x":[["un mille-pattes","insects and bugs/millipede"],["une limace","su/snigel"],["une fourmi","su/myra-ovan"],["un cloporte","o:cloporte"]],"k":"autre"},
  {"q":"J’ai quatorze pattes et je me cache sous le bois humide. Qui suis-je ?","r":["un cloporte","o:cloporte"],"x":[["une fourmi","su/myra-ovan"],["une araignée","su/spindel-ovan"],["une coccinelle","su/nyckelpiga-ovan"],["une limace","su/snigel"]],"k":"autre"}
 ] },
 'K-963': { items: [
  {"q":"Cet animal dort tout l’hiver, en boule sous un tas de feuilles. Quel animal est-⁠ce ?","r":["un hérisson","forest creatures/hedgehog"],"x":[["une mésange","su/meise"],["un renard","animals/fox"],["une vache","farm animals/cow"],["un lapin","farm animals/rabbit"]]},
  {"q":"Cet animal s’envole vers l’Afrique avant le froid. Quel animal est-⁠ce ?","r":["une hirondelle","birds 2/swallow"],"x":[["une poule","farm animals/hen"],["une mésange","su/meise"],["un hérisson","forest creatures/hedgehog"],["un merle","su/amsel"]]},
  {"q":"Cet animal a caché des noisettes. Il les cherche quand il a faim. Quel animal est-⁠ce ?","r":["un écureuil","su/ekorre"],"x":[["une hirondelle","birds 2/swallow"],["une grenouille","forest creatures/frog"],["une poule","farm animals/hen"],["un chat","pets/cat"]]},
  {"q":"Cet animal dort la tête en bas, dans une grotte ou une cave. Quel animal est-⁠ce ?","r":["une chauve-souris","animals/bat"],"x":[["un merle","su/amsel"],["un mouton","farm animals/sheep"],["un chien","pets/dog"],["une mésange","su/meise"]]},
  {"q":"Cet animal ferme sa coquille et attend le printemps. Quel animal est-⁠ce ?","r":["un escargot","spring/snail"],"x":[["un lièvre","su/hare"],["un cheval","farm animals/horse"],["un merle","su/amsel"],["un chat","pets/cat"]]},
  {"q":"Cet animal chasse les souris, même dans la neige. Quel animal est-⁠ce ?","r":["un renard","animals/fox"],"x":[["une grenouille","forest creatures/frog"],["une chèvre","farm animals/goat"],["un lézard","forest creatures/lizard"],["un lapin","farm animals/rabbit"]]},
  {"q":"Cet animal reste au jardin et mange des graines à la mangeoire. Quel animal est-⁠ce ?","r":["une mésange","su/meise"],"x":[["un coucou","su/kuckuck"],["une vache","farm animals/cow"],["un hérisson","forest creatures/hedgehog"],["un loup","forest creatures/wolf"]]},
  {"q":"Cet animal s’endort au fond de la mare ou sous des feuilles. Quel animal est-⁠ce ?","r":["une grenouille","forest creatures/frog"],"x":[["un hibou","forest creatures/owl"],["un mouton","farm animals/sheep"],["un chien","pets/dog"],["une poule","farm animals/hen"]]}
 ] },
 'K-748': { items: [
  {"q":"Karim veut découper du papier. Que faut-⁠il ?","r":["des ciseaux","classroom/scissors"],"x":[["une cuillère","kitchen tools/spoon"],["un balai","around the house/broom"],["un peigne","around the house/comb"],["une louche","kitchen tools/ladle"]]},
  {"q":"La porte est fermée. Inès veut entrer. Que faut-⁠il ?","r":["une clé","around the house/key"],"x":[["un fouet","kitchen tools/whisk"],["une règle","classroom/ruler"],["un arrosoir","around the house/watering_can"],["un coussin","furniture/cushion"]]},
  {"q":"Papa bat les œufs du gâteau. Que faut-⁠il ?","r":["un fouet","kitchen tools/whisk"],"x":[["un marteau","tools/hammer"],["une clé","around the house/key"],["un mètre","tools/tape_measure"],["une gomme","classroom/eraser"]]},
  {"q":"Il pleut. Jeanne ne veut pas être mouillée. Que faut-⁠il ?","r":["un parapluie","accessories/umbrella"],"x":[["une échelle","tools/ladder"],["une fourchette","around the house/fork"],["un livre","classroom/book"],["un balai","around the house/broom"]]},
  {"q":"Il fait noir dans la cave. Malo veut voir. Que faut-⁠il ?","r":["une lampe de poche","tools/flashlight"],"x":[["une pelle","toys/shovel"],["une assiette","kitchen tools/plate"],["une pince","tools/pliers"],["un crayon","classroom/pencil"]]},
  {"q":"Maman plante un clou dans la planche. Que faut-⁠il ?","r":["un marteau","tools/hammer"],"x":[["un peigne","around the house/comb"],["une tasse","kitchen tools/cup"],["une agrafeuse","classroom/stapler"],["une cuillère","kitchen tools/spoon"]]},
  {"q":"Il y a des miettes par terre. Que faut-⁠il ?","r":["un balai","around the house/broom"],"x":[["un tournevis","tools/screwdriver"],["une clé","around the house/key"],["un rouleau à pâtisserie","kitchen tools/rolling_pin"],["un vélo","vehicles/bicycle"]]},
  {"q":"Les plantes de la classe ont soif. Que faut-⁠il ?","r":["un arrosoir","around the house/watering_can"],"x":[["des ciseaux","classroom/scissors"],["un livre","classroom/book"],["un mètre","tools/tape_measure"],["une fourchette","around the house/fork"]]},
  {"q":"Awa veut savoir combien la table est longue. Que faut-⁠il ?","r":["un mètre","tools/tape_measure"],"x":[["un bol","kitchen tools/bowl"],["une gomme","classroom/eraser"],["un coussin","furniture/cushion"],["une pelle","toys/shovel"]]},
  {"q":"Papa veut cueillir les cerises tout en haut de l’arbre. Que faut-⁠il ?","r":["une échelle","tools/ladder"],"x":[["une assiette","kitchen tools/plate"],["un peigne","around the house/comb"],["une lampe de poche","tools/flashlight"],["une tasse","kitchen tools/cup"]]}
 ] },
 'K-749': { items: [
  {"q":"Trois cubes en bas, deux au milieu, un en haut. Est-⁠ce que cela tient debout ?","l":"o:mur#pyramide","s":"pouce","r":0},
  {"q":"Une grande planche en bas, une tour au milieu. Est-⁠ce que cela tient debout ?","l":"o:mur#large","s":"pouce","r":0},
  {"q":"Deux piliers et une planche posée dessus. Est-⁠ce que cela tient debout ?","l":"o:mur#pont","s":"pouce","r":0},
  {"q":"Quatre cubes, l’un sur l’autre. Est-⁠ce que cela tient debout ?","l":"o:mur#droite","s":"pouce","r":0},
  {"q":"Trois piliers et deux planches. Est-⁠ce que cela tient debout ?","l":"o:mur#pont2","s":"pouce","r":0},
  {"q":"Un gros bloc et un toit dessus. Est-⁠ce que cela tient debout ?","l":"o:mur#maison","s":"pouce","r":0},
  {"q":"Quatre cubes, l’un sur l’autre, en décalé. Est-⁠ce que cela tient debout ?","l":"o:mur#decale","s":"pouce","r":1},
  {"q":"Un pilier et une longue planche. Est-⁠ce que cela tient debout ?","l":"o:mur#unpilier","s":"pouce","r":1},
  {"q":"Une planche et un cube posés sur une balle. Est-⁠ce que cela tient debout ?","l":"o:mur#boule","s":"pouce","r":1},
  {"q":"Un gros cube posé sur la pointe du triangle. Est-⁠ce que cela tient debout ?","l":"o:mur#pointe","s":"pouce","r":1},
  {"q":"Deux piliers et une planche. Je lâche la planche. Est-⁠ce que cela tient debout ?","l":"o:mur#pontcourt","s":"pouce","r":1},
  {"q":"Un petit cube en bas, un gros bloc dessus. Est-⁠ce que cela tient debout ?","l":"o:mur#lourd","s":"pouce","r":1}
 ] },
 'K-987': { items: [
  {"q":"Nous allons faire des sablés. Que fait-⁠on avant de toucher à la farine ?","r":["on se lave les mains","o:rg-mains"],"x":[["on goûte","s:sab-gouter#0"],["on met au four","o:fourgateau"]]},
  {"q":"La pâte est une grosse boule. Avec quoi l’étale-⁠t-⁠on ?","r":["un rouleau","kitchen tools/rolling_pin"],"x":[["un fouet","kitchen tools/whisk"],["une louche","kitchen tools/ladle"]]},
  {"q":"La pâte est bien plate. Avec quoi découpe-⁠t-⁠on des étoiles ?","r":["un emporte-pièce","kitchen tools/cookie_cutter"],"x":[["une râpe","kitchen tools/grater"],["une cuillère","kitchen tools/spoon"]]},
  {"q":"Où les sablés cuisent-⁠ils ?","r":["dans le four","around the house/oven"],"x":[["dans le réfrigérateur","around the house/fridge"],["dans le lave-linge","around the house/washing_machine"]]},
  {"q":"Où mélange-⁠t-⁠on la farine, le beurre et le sucre ?","r":["dans un saladier","o:saladier"],"x":[["dans un verre","kitchen tools/glass"],["dans une assiette","kitchen tools/plate"]]},
  {"q":"Avec quoi l’adulte prend-⁠il la plaque brûlante ?","r":["un gant de cuisine","kitchen tools/oven_mitt"],"x":[["une éponge","kitchen tools/sponge"],["un fouet","kitchen tools/whisk"]]},
  {"q":"Sur quoi pose-⁠t-⁠on les étoiles avant de les cuire ?","r":["une plaque de four","kitchen tools/baking_sheet"],"x":[["une balance","kitchen tools/kitchen_scale"],["une planche à découper","kitchen tools/cutting_board"]]},
  {"q":"Il faut autant de farine que sur la recette. Avec quoi la pèse-⁠t-⁠on ?","r":["une balance","kitchen tools/kitchen_scale"],"x":[["un rouleau","kitchen tools/rolling_pin"],["une râpe","kitchen tools/grater"]]},
  {"q":"La pâte est mélangée. Que fait-⁠on ensuite ?","r":["on étale la pâte","kitchen tools/rolling_pin"],"x":[["on met au four","o:fourgateau"],["on goûte ensemble","s:sab-gouter#0"]]},
  {"q":"Les étoiles sont découpées. Que fait-⁠on ensuite ?","r":["on met au four","o:fourgateau"],"x":[["on mélange la pâte","s:sab-melange#1"],["on goûte ensemble","s:sab-gouter#1"]]},
  {"q":"Les sablés sont cuits et refroidis. Que fait-⁠on enfin ?","r":["on goûte ensemble","s:sab-gouter#1"],"x":[["on mélange la pâte","s:sab-melange#1"],["on étale la pâte","kitchen tools/rolling_pin"]]}
 ] },
 'K-975': { items: [
  {"q":"Un réfrigérateur. Une prise, une pile, ou ni prise ni pile ?","l":"o:fil#frigo","s":"courant","r":0},
  {"q":"Un lave-linge. Une prise, une pile, ou ni prise ni pile ?","l":"o:fil#laveLinge","s":"courant","r":0},
  {"q":"Un grille-pain. Une prise, une pile, ou ni prise ni pile ?","l":"o:fil#grillePain","s":"courant","r":0},
  {"q":"Une télévision. Une prise, une pile, ou ni prise ni pile ?","l":"o:fil#tele","s":"courant","r":0},
  {"q":"Un aspirateur. Une prise, une pile, ou ni prise ni pile ?","l":"o:fil#aspirateur","s":"courant","r":0},
  {"q":"Un fer à repasser. Une prise, une pile, ou ni prise ni pile ?","l":"o:fil#fer","s":"courant","r":0},
  {"q":"Une lampe de poche. Une prise, une pile, ou ni prise ni pile ?","l":"tools/flashlight","s":"courant","r":1},
  {"q":"Une télécommande. Une prise, une pile, ou ni prise ni pile ?","l":"around the house/remote_control","s":"courant","r":1},
  {"q":"Une montre. Une prise, une pile, ou ni prise ni pile ?","l":"accessories/watch","s":"courant","r":1},
  {"q":"Un balai. Une prise, une pile, ou ni prise ni pile ?","l":"around the house/broom","s":"courant","r":2},
  {"q":"Un vélo. Une prise, une pile, ou ni prise ni pile ?","l":"vehicles/bicycle","s":"courant","r":2},
  {"q":"Un livre. Une prise, une pile, ou ni prise ni pile ?","l":"classroom/book","s":"courant","r":2},
  {"q":"Un fouet. Une prise, une pile, ou ni prise ni pile ?","l":"kitchen tools/whisk","s":"courant","r":2},
  {"q":"Une brouette. Une prise, une pile, ou ni prise ni pile ?","l":"o:brouette","s":"courant","r":2},
  {"q":"Une bougie. Une prise, une pile, ou ni prise ni pile ?","l":"o:bougie","s":"courant","r":2},
  {"q":"Des ciseaux. Une prise, une pile, ou ni prise ni pile ?","l":"classroom/scissors","s":"courant","r":2},
  {"q":"Un arrosoir. Une prise, une pile, ou ni prise ni pile ?","l":"around the house/watering_can","s":"courant","r":2}
 ] },
 'K-207': { items: [
  {"q":"Il neige. Que mets-⁠tu à tes mains ?","r":["des moufles","winter/mittens"],"x":[["des sandales","beach/sandals"],["un chapeau de soleil","accessories/sun_hat"]],"k":"hiver"},
  {"q":"Il fait froid. Que mets-⁠tu autour de ton cou ?","r":["une écharpe","accessories/scarf"],"x":[["une ceinture","accessories/belt"],["un maillot de bain","beach/swimsuit"]],"k":"hiver"},
  {"q":"Nous sommes en plein soleil. Que mets-⁠tu sur ta tête ?","r":["un chapeau de soleil","accessories/sun_hat"],"x":[["un bonnet","clothing/beanie"],["des cache-oreilles","accessories/earmuffs"]],"k":"ete"},
  {"q":"Il fait très chaud. Que mets-⁠tu à tes pieds ?","r":["des sandales","beach/sandals"],"x":[["des bottes de neige","clothing/snow_boots"],["des chaussons","clothing/slippers"]],"k":"ete"},
  {"q":"Nous marchons dans la neige. Que mets-⁠tu à tes pieds ?","r":["des bottes de neige","clothing/snow_boots"],"x":[["des sandales","beach/sandals"],["des chaussons","clothing/slippers"]],"k":"hiver"},
  {"q":"Il gèle. Que mets-⁠tu par-dessus ton pull pour sortir ?","r":["un manteau","clothing/coat"],"x":[["un tee-shirt","clothing/t-shirt"],["un pyjama","clothing/pajamas"]],"k":"hiver"},
  {"q":"C’est l’été et nous jouons dehors. Que mets-⁠tu ?","r":["un tee-shirt","clothing/t-shirt"],"x":[["un manteau","clothing/coat"],["un gros pull","clothing/sweater"]],"k":"ete"},
  {"q":"Le vent est glacé. Que mets-⁠tu pour garder tes oreilles au chaud ?","r":["un bonnet","clothing/beanie"],"x":[["un chapeau de soleil","accessories/sun_hat"],["des lunettes de soleil","accessories/sunglasses"]],"k":"hiver"},
  {"q":"Nous allons nager. Que mets-⁠tu ?","r":["un maillot de bain","beach/swimsuit"],"x":[["un manteau","clothing/coat"],["une écharpe","accessories/scarf"]],"k":"ete"}
 ] },
 'K-747': { cols: 2, items: [
  {"q":"Où le glaçon fond-⁠il le plus vite ? En plein soleil, ou à l’ombre de l’arbre ?","r":["le glaçon en plein soleil","s:g-soleil"],"x":[["le glaçon à l’ombre","s:g-ombre"]]},
  {"q":"Où le glaçon fond-⁠il le plus vite ? Dans l’eau chaude, ou dans l’eau froide ?","r":["le glaçon dans l’eau chaude","s:g-chaude"],"x":[["le glaçon dans l’eau froide","s:g-froide"]]},
  {"q":"Où le glaçon fond-⁠il le plus vite ? Dans la main, ou dans la neige ?","r":["le glaçon dans la main","s:g-main"],"x":[["le glaçon dans la neige","s:g-neige"]]},
  {"q":"Où le glaçon fond-⁠il le plus vite ? Près du radiateur, ou au réfrigérateur ?","r":["le glaçon près du radiateur","s:g-radiateur"],"x":[["le glaçon au réfrigérateur","s:g-frigo"]]},
  {"q":"Où le glaçon fond-⁠il le plus vite ? Sur la table de la classe, ou au congélateur ?","r":["le glaçon sur la table de la classe","s:g-table"],"x":[["le glaçon au congélateur","s:g-congel"]]},
  {"q":"Où le glaçon fond-⁠il le plus vite ? En plein soleil, ou au réfrigérateur ?","r":["le glaçon en plein soleil","s:g-soleil"],"x":[["le glaçon au réfrigérateur","s:g-frigo"]]},
  {"q":"Où le glaçon fond-⁠il le plus vite ? Près du radiateur, ou dans la neige ?","r":["le glaçon près du radiateur","s:g-radiateur"],"x":[["le glaçon dans la neige","s:g-neige"]]},
  {"q":"Où le glaçon fond-⁠il le plus vite ? Dans l’eau chaude, ou à l’ombre de l’arbre ?","r":["le glaçon dans l’eau chaude","s:g-chaude"],"x":[["le glaçon à l’ombre","s:g-ombre"]]}
 ] },
 'K-041': { items: [
  {"q":"Un verre d’eau. L’eau est-⁠elle liquide ou solide ?","l":"o:verreeau","s":"eau","r":0},
  {"q":"Une flaque. L’eau est-⁠elle liquide ou solide ?","l":"spring/puddle","s":"eau","r":0},
  {"q":"Une rivière. L’eau est-⁠elle liquide ou solide ?","l":"camping/river","s":"eau","r":0},
  {"q":"La pluie. L’eau est-⁠elle liquide ou solide ?","l":"weather/rainy","s":"eau","r":0},
  {"q":"La mer. L’eau est-⁠elle liquide ou solide ?","l":"su/hav","s":"eau","r":0},
  {"q":"Des gouttes d’eau. L’eau est-⁠elle liquide ou solide ?","l":"o:gouttes","s":"eau","r":0},
  {"q":"L’eau du tuyau d’arrosage. L’eau est-⁠elle liquide ou solide ?","l":"o:arrosage","s":"eau","r":0},
  {"q":"La glace de la patinoire. L’eau est-⁠elle liquide ou solide ?","l":"s:patinoire","s":"eau","r":1},
  {"q":"Une stalactite de glace. L’eau est-⁠elle liquide ou solide ?","l":"winter/icicle","s":"eau","r":1},
  {"q":"Un bonhomme de neige. L’eau est-⁠elle liquide ou solide ?","l":"winter/snowman","s":"eau","r":1},
  {"q":"Le givre sur la vitre. L’eau est-⁠elle liquide ou solide ?","l":"o:givre","s":"eau","r":1},
  {"q":"Un flocon de neige. L’eau est-⁠elle liquide ou solide ?","l":"winter/snowflake","s":"eau","r":1},
  {"q":"Un igloo de neige. L’eau est-⁠elle liquide ou solide ?","l":"winter/igloo","s":"eau","r":1},
  {"q":"L’eau gelée d’un seau. L’eau est-⁠elle liquide ou solide ?","l":"o:seaugele","s":"eau","r":1}
 ] },
 'K-045': { items: [
  {"q":"Du sucre en poudre. On le verse dans l’eau et on remue. Le voit-⁠on encore ?","l":"o:c-sucre","s":"dissout","r":0},
  {"q":"Du sel. On le verse dans l’eau et on remue. Le voit-⁠on encore ?","l":"o:c-sel","s":"dissout","r":0},
  {"q":"Un morceau de sucre. On le verse dans l’eau et on remue. Le voit-⁠on encore ?","l":"o:morceau","s":"dissout","r":0},
  {"q":"Du sucre roux. On le verse dans l’eau et on remue. Le voit-⁠on encore ?","l":"o:c-roux","s":"dissout","r":0},
  {"q":"Du sable. On le verse dans l’eau et on remue. Le voit-⁠on encore ?","l":"o:c-sable","s":"dissout","r":1},
  {"q":"Du riz. On le verse dans l’eau et on remue. Le voit-⁠on encore ?","l":"o:c-riz","s":"dissout","r":1},
  {"q":"De la semoule. On le verse dans l’eau et on remue. Le voit-⁠on encore ?","l":"o:c-semoule","s":"dissout","r":1},
  {"q":"Des lentilles. On les verse dans l’eau et on remue. Les voit-⁠on encore ?","l":"o:c-lentilles","s":"dissout","r":1}
 ] },
 'K-382': { items: [
  {"q":"« Je mets du savon et je frotte aussi entre les doigts. » Est-⁠ce une bonne habitude ?","s":"pouce","r":0},
  {"q":"« Je me lave les mains avant de manger. » Est-⁠ce une bonne habitude ?","s":"pouce","r":0},
  {"q":"« Je sors des toilettes : je me lave les mains. » Est-⁠ce une bonne habitude ?","s":"pouce","r":0},
  {"q":"« J’ai caressé le lapin : je me lave les mains. » Est-⁠ce une bonne habitude ?","s":"pouce","r":0},
  {"q":"« Je me suis mouché : je me lave les mains. » Est-⁠ce une bonne habitude ?","s":"pouce","r":0},
  {"q":"« Je passe vite mes mains sous l’eau, sans savon. » Est-⁠ce une bonne habitude ?","s":"pouce","r":1},
  {"q":"« Mes mains ont l’air propres : je mange sans les laver. » Est-⁠ce une bonne habitude ?","s":"pouce","r":1},
  {"q":"« J’ai joué dans le bac à sable. Je mange ma pomme tout de suite. » Est-⁠ce une bonne habitude ?","s":"pouce","r":1},
  {"q":"« Je savonne mes mains et je ne les rince pas. » Est-⁠ce une bonne habitude ?","s":"pouce","r":1},
  {"q":"« Je lave une seule main : celle qui tient la fourchette. » Est-⁠ce une bonne habitude ?","s":"pouce","r":1}
 ] },
 'K-711': { items: [
  {"q":"Léa éternue dans son coude. Est-⁠ce que les microbes sont arrêtés ?","l":"s:nysarm#4","s":"pouce","r":0},
  {"q":"Karim se mouche dans un mouchoir en papier. Est-⁠ce que les microbes sont arrêtés ?","l":"s:nysduk#5","s":"pouce","r":0},
  {"q":"Awa se lave les mains avec du savon. Est-⁠ce que les microbes sont arrêtés ?","l":"s:tvatta#3","s":"pouce","r":0},
  {"q":"Malo jette son mouchoir à la poubelle. Est-⁠ce que les microbes sont arrêtés ?","l":"s:poubelle#7","s":"pouce","r":0},
  {"q":"Jeanne a de la fièvre. Elle reste à la maison pour se reposer. Est-⁠ce que les microbes sont arrêtés ?","l":"s:hemmasjuk#2","s":"pouce","r":0},
  {"q":"Noé éternue devant lui, sans se couvrir. Est-⁠ce que les microbes sont arrêtés ?","l":"s:nysut#0","s":"pouce","r":1},
  {"q":"Deux enfants boivent dans le même verre. Est-⁠ce que les microbes sont arrêtés ?","l":"s:delaglas#2","s":"pouce","r":1},
  {"q":"Inès laisse son mouchoir sale par terre. Est-⁠ce que les microbes sont arrêtés ?","l":"s:mouchoirterre#1","s":"pouce","r":1},
  {"q":"Malo tousse au-dessus de la corbeille de fruits. Est-⁠ce que les microbes sont arrêtés ?","l":"s:hostut#7","s":"pouce","r":1}
 ] },
 'K-853': { items: [
  {"q":"Une pomme. Avec quels aliments va-⁠t-⁠on le ranger ?","l":"fruits/apple","s":"aliments","r":0},
  {"q":"Une carotte. Avec quels aliments va-⁠t-⁠on le ranger ?","l":"vegetables/carrot","s":"aliments","r":0},
  {"q":"Du raisin. Avec quels aliments va-⁠t-⁠on le ranger ?","l":"At the Supermarket/grapes","s":"aliments","r":0},
  {"q":"Des petits pois. Avec quels aliments va-⁠t-⁠on le ranger ?","l":"At the Supermarket/peas","s":"aliments","r":0},
  {"q":"Une poire. Avec quels aliments va-⁠t-⁠on le ranger ?","l":"fruits/pear","s":"aliments","r":0},
  {"q":"Une baguette. Avec quels aliments va-⁠t-⁠on le ranger ?","l":"bakery/baguette","s":"aliments","r":1},
  {"q":"Des pâtes. Avec quels aliments va-⁠t-⁠on le ranger ?","l":"o:pates","s":"aliments","r":1},
  {"q":"Du riz. Avec quels aliments va-⁠t-⁠on le ranger ?","l":"At the Supermarket/rice","s":"aliments","r":1},
  {"q":"Un petit pain rond. Avec quels aliments va-⁠t-⁠on le ranger ?","l":"bakery/bun","s":"aliments","r":1},
  {"q":"Du lait. Avec quels aliments va-⁠t-⁠on le ranger ?","l":"breakfast/milk","s":"aliments","r":2},
  {"q":"Du fromage. Avec quels aliments va-⁠t-⁠on le ranger ?","l":"At the Supermarket/cheese","s":"aliments","r":2},
  {"q":"Un yaourt. Avec quels aliments va-⁠t-⁠on le ranger ?","l":"breakfast/yoghurt","s":"aliments","r":2}
 ] },
 'K-706': { items: [
  {"q":"Jouer au ballon. Le corps bouge ou il se repose ?","l":"s:leker#0","s":"coeur","r":0},
  {"q":"Faire du vélo. Le corps bouge ou il se repose ?","l":"s:cyklar#1","s":"coeur","r":0},
  {"q":"Sauter. Le corps bouge ou il se repose ?","l":"s:hopp#2","s":"coeur","r":0},
  {"q":"Danser en ronde. Le corps bouge ou il se repose ?","l":"s:ringdans#3","s":"coeur","r":0},
  {"q":"Se balancer. Le corps bouge ou il se repose ?","l":"s:balancoire#4","s":"coeur","r":0},
  {"q":"Marcher sur la poutre. Le corps bouge ou il se repose ?","l":"s:balans#5","s":"coeur","r":0},
  {"q":"Regarder un livre. Le corps bouge ou il se repose ?","l":"s:lashorna#1","s":"coeur","r":1},
  {"q":"Faire la sieste. Le corps bouge ou il se repose ?","l":"s:sover#2","s":"coeur","r":1},
  {"q":"Écouter une histoire. Le corps bouge ou il se repose ?","l":"s:saga#3","s":"coeur","r":1},
  {"q":"Souffler doucement, au calme. Le corps bouge ou il se repose ?","l":"s:andas#4","s":"coeur","r":1},
  {"q":"Rester allongé tranquillement. Le corps bouge ou il se repose ?","l":"s:vilar#5","s":"coeur","r":1}
 ] },
 'K-051': { items: [
  {"q":"Deux sacs. Dans lequel y a-⁠t-⁠il beaucoup d’air ?","r":["le sac est plein d’air","o:air#sac.1"],"x":[["le sac est plat","o:air#sac.0"]]},
  {"q":"Deux ballons de baudruche. Dans lequel y a-⁠t-⁠il beaucoup d’air ?","r":["le ballon est gonflé","o:air#baudruche.1"],"x":[["le ballon est mou","o:air#baudruche.0"]]},
  {"q":"Deux bouées. Dans laquelle y a-⁠t-⁠il beaucoup d’air ?","r":["la bouée est gonflée","o:air#bouee.1"],"x":[["la bouée est plate","o:air#bouee.0"]]},
  {"q":"Deux pneus de voiture. Dans lequel y a-⁠t-⁠il beaucoup d’air ?","r":["le pneu est gonflé","o:air#pneu.1"],"x":[["le pneu est à plat","o:air#pneu.0"]]},
  {"q":"Deux ballons de football. Dans lequel y a-⁠t-⁠il beaucoup d’air ?","r":["le ballon est bien rond","o:air#football.1"],"x":[["le ballon est dégonflé","o:air#football.0"]]}
 ] },
 'K-967': { items: [
  {"q":"La lampe est à gauche. L’ombre de l’ours est-⁠elle bien placée ?","l":"s:lampe-ours-g-ok","s":"pouce","r":0},
  {"q":"La lampe est à gauche. L’ombre de l’ours est-⁠elle bien placée ?","l":"s:lampe-ours-g-non","s":"pouce","r":1},
  {"q":"La lampe est à droite. L’ombre de l’ours est-⁠elle bien placée ?","l":"s:lampe-ours-d-ok","s":"pouce","r":0},
  {"q":"La lampe est à droite. L’ombre de l’ours est-⁠elle bien placée ?","l":"s:lampe-ours-d-non","s":"pouce","r":1},
  {"q":"La lampe est à gauche. L’ombre du canard est-⁠elle bien placée ?","l":"s:lampe-canard-g-ok","s":"pouce","r":0},
  {"q":"La lampe est à gauche. L’ombre du canard est-⁠elle bien placée ?","l":"s:lampe-canard-g-non","s":"pouce","r":1},
  {"q":"La lampe est à droite. L’ombre du canard est-⁠elle bien placée ?","l":"s:lampe-canard-d-ok","s":"pouce","r":0},
  {"q":"La lampe est à droite. L’ombre du canard est-⁠elle bien placée ?","l":"s:lampe-canard-d-non","s":"pouce","r":1},
  {"q":"La lampe est à gauche. L’ombre du lapin est-⁠elle bien placée ?","l":"s:lampe-lapin-g-ok","s":"pouce","r":0},
  {"q":"La lampe est à gauche. L’ombre du lapin est-⁠elle bien placée ?","l":"s:lampe-lapin-g-non","s":"pouce","r":1},
  {"q":"La lampe est à droite. L’ombre du lapin est-⁠elle bien placée ?","l":"s:lampe-lapin-d-ok","s":"pouce","r":0},
  {"q":"La lampe est à droite. L’ombre du lapin est-⁠elle bien placée ?","l":"s:lampe-lapin-d-non","s":"pouce","r":1}
 ] },
 'K-054': { items: [
  {"q":"Une vitre. On la tient devant le chat. Voit-⁠on encore le chat ?","l":"o:fenetrearbre","s":"travers","r":0},
  {"q":"Un verre d’eau. On le tient devant le chat. Voit-⁠on encore le chat ?","l":"o:verreeau","s":"travers","r":0},
  {"q":"Un bocal en verre. On le tient devant le chat. Voit-⁠on encore le chat ?","l":"kitchen tools/jar","s":"travers","r":0},
  {"q":"Du film alimentaire. On le tient devant le chat. Voit-⁠on encore le chat ?","l":"o:film","s":"travers","r":0},
  {"q":"Une bouteille en plastique. On la tient devant le chat. Voit-⁠on encore le chat ?","l":"At the Supermarket/water","s":"travers","r":0},
  {"q":"Des lunettes. On les tient devant le chat. Voit-⁠on encore le chat ?","l":"o:lunettes","s":"travers","r":0},
  {"q":"Une loupe. On la tient devant le chat. Voit-⁠on encore le chat ?","l":"o:lupp","s":"travers","r":0},
  {"q":"Un verre vide. On le tient devant le chat. Voit-⁠on encore le chat ?","l":"kitchen tools/glass","s":"travers","r":0},
  {"q":"Un livre. On le tient devant le chat. Voit-⁠on encore le chat ?","l":"classroom/book","s":"travers","r":1},
  {"q":"Une assiette. On la tient devant le chat. Voit-⁠on encore le chat ?","l":"kitchen tools/plate","s":"travers","r":1},
  {"q":"Un carton. On le tient devant le chat. Voit-⁠on encore le chat ?","l":"post office/package","s":"travers","r":1},
  {"q":"Une cuillère en bois. On la tient devant le chat. Voit-⁠on encore le chat ?","l":"o:cuillerebois","s":"travers","r":1},
  {"q":"Une porte. On la tient devant le chat. Voit-⁠on encore le chat ?","l":"around the house/door","s":"travers","r":1},
  {"q":"Une casserole. On la tient devant le chat. Voit-⁠on encore le chat ?","l":"kitchen tools/saucepan","s":"travers","r":1},
  {"q":"Une planche à découper. On la tient devant le chat. Voit-⁠on encore le chat ?","l":"kitchen tools/cutting_board","s":"travers","r":1},
  {"q":"Un coussin. On le tient devant le chat. Voit-⁠on encore le chat ?","l":"furniture/cushion","s":"travers","r":1}
 ] },
 'K-897': { items: [
  {"q":"Un trombone. L’aimant l’attire-⁠t-⁠il ?","l":"su/bueroklammer","s":"aimant","r":0},
  {"q":"Un clou en fer. L’aimant l’attire-⁠t-⁠il ?","l":"tools/nail","s":"aimant","r":0},
  {"q":"Une clé en fer. L’aimant l’attire-⁠t-⁠il ?","l":"o:clefer","s":"aimant","r":0},
  {"q":"Une vis en acier. L’aimant l’attire-⁠t-⁠il ?","l":"o:visacier","s":"aimant","r":0},
  {"q":"Un écrou en acier. L’aimant l’attire-⁠t-⁠il ?","l":"o:ecrou","s":"aimant","r":0},
  {"q":"Une aiguille. L’aimant l’attire-⁠t-⁠il ?","l":"o:aiguille","s":"aimant","r":0},
  {"q":"Une bille d’acier. L’aimant l’attire-⁠t-⁠il ?","l":"o:billeacier","s":"aimant","r":0},
  {"q":"Un crayon. L’aimant l’attire-⁠t-⁠il ?","l":"classroom/pencil","s":"aimant","r":1},
  {"q":"Une gomme. L’aimant l’attire-⁠t-⁠il ?","l":"classroom/eraser","s":"aimant","r":1},
  {"q":"Une règle en plastique. L’aimant l’attire-⁠t-⁠il ?","l":"su/plastiklineal","s":"aimant","r":1},
  {"q":"Une feuille de papier. L’aimant l’attire-⁠t-⁠il ?","l":"classroom/paper","s":"aimant","r":1},
  {"q":"Un cube en bois. L’aimant l’attire-⁠t-⁠il ?","l":"o:cubebois","s":"aimant","r":1},
  {"q":"Un bouchon en liège. L’aimant l’attire-⁠t-⁠il ?","l":"o:bouchon","s":"aimant","r":1},
  {"q":"Une plume. L’aimant l’attire-⁠t-⁠il ?","l":"o:plume","s":"aimant","r":1},
  {"q":"Un caillou. L’aimant l’attire-⁠t-⁠il ?","l":"o:caillou","s":"aimant","r":1}
 ] },
 'K-055': { items: [
  {"q":"Un sachet en plastique. On verse trois gouttes. L’eau reste-⁠t-⁠elle dessus ?","l":"o:sachet","s":"gouttes","r":0},
  {"q":"Une feuille d’aluminium. On verse trois gouttes. L’eau reste-⁠t-⁠elle dessus ?","l":"o:alu","s":"gouttes","r":0},
  {"q":"De la toile cirée. On verse trois gouttes. L’eau reste-⁠t-⁠elle dessus ?","l":"o:toileciree","s":"gouttes","r":0},
  {"q":"Une bouteille en plastique. On verse trois gouttes. L’eau reste-⁠t-⁠elle dessus ?","l":"At the Supermarket/water","s":"gouttes","r":0},
  {"q":"De l’essuie-tout. On verse trois gouttes. L’eau reste-⁠t-⁠elle dessus ?","l":"o:essuietout","s":"gouttes","r":1},
  {"q":"Un buvard. On verse trois gouttes. L’eau reste-⁠t-⁠elle dessus ?","l":"o:buvard","s":"gouttes","r":1},
  {"q":"Un mouchoir en papier. On verse trois gouttes. L’eau reste-⁠t-⁠elle dessus ?","l":"hospital/tissue","s":"gouttes","r":1},
  {"q":"Une serviette. On verse trois gouttes. L’eau reste-⁠t-⁠elle dessus ?","l":"o:serviette","s":"gouttes","r":1},
  {"q":"Un tee-shirt en coton. On verse trois gouttes. L’eau reste-⁠t-⁠elle dessus ?","l":"clothing/t-shirt","s":"gouttes","r":1},
  {"q":"Une chaussette. On verse trois gouttes. L’eau reste-⁠t-⁠elle dessus ?","l":"accessories/sock","s":"gouttes","r":1}
 ] },
 'K-384': { items: [
  {"q":"Une pomme. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"fruits/apple","s":"bac","r":0},
  {"q":"Un ballon. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"toys/ball","s":"bac","r":0},
  {"q":"Des glaçons. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:troisglacons","s":"bac","r":0},
  {"q":"Une plume. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:plume","s":"bac","r":0},
  {"q":"Une feuille d’arbre. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:erable","s":"bac","r":0},
  {"q":"Un caillou. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:caillou","s":"bac","r":1},
  {"q":"Des pièces de monnaie. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:pieces","s":"bac","r":1},
  {"q":"Des ciseaux. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"classroom/scissors","s":"bac","r":1},
  {"q":"Des billes en verre. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:billesverre","s":"bac","r":1},
  {"q":"Une fourchette en métal. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"kitchen tools/fork","s":"bac","r":1}
 ] },
 'K-056': { items: [
  {"q":"Un bâton. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:baton","s":"bac","r":0},
  {"q":"Un cube en bois. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:cubebois","s":"bac","r":0},
  {"q":"Une planchette. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:planchette","s":"bac","r":0},
  {"q":"Une perle en bois. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:perlebois","s":"bac","r":0},
  {"q":"Une cuillère en bois. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:cuillerebois","s":"bac","r":0},
  {"q":"Une branche de l’arbre. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:branche","s":"bac","r":0},
  {"q":"Un bouchon en liège. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:bouchon","s":"bac","r":0},
  {"q":"Un rond en liège. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:rondliege","s":"bac","r":0},
  {"q":"Une clé en fer. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:clefer","s":"bac","r":1},
  {"q":"Un écrou en acier. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:ecrou","s":"bac","r":1},
  {"q":"Un clou en fer. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"tools/nail","s":"bac","r":1},
  {"q":"Une cuillère en métal. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:sked","s":"bac","r":1},
  {"q":"Une bille d’acier. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:billeacier","s":"bac","r":1},
  {"q":"Une vis en acier. Dans l’eau, est-⁠ce que cela flotte ou est-⁠ce que cela coule ?","l":"o:visacier","s":"bac","r":1}
 ] },
 'K-974': { items: [
  {"q":"Lequel porte le plus de billes ?","r":["le bateau en aluminium avec 5 billes","o:bateau#alu.5"],"x":[["le bateau en bois avec 3 billes","o:bateau#bois.3"],["le bateau en barquette avec 2 billes","o:bateau#barq.2"]],"k":"plus"},
  {"q":"Lequel porte le plus de billes ?","r":["le bateau en bois avec 6 billes","o:bateau#bois.6"],"x":[["le bateau en barquette avec 4 billes","o:bateau#barq.4"],["le bateau en aluminium avec 3 billes","o:bateau#alu.3"]],"k":"plus"},
  {"q":"Lequel porte le plus de billes ?","r":["le bateau en barquette avec 4 billes","o:bateau#barq.4"],"x":[["le bateau en aluminium avec 2 billes","o:bateau#alu.2"],["le bateau en bois avec 3 billes","o:bateau#bois.3"]],"k":"plus"},
  {"q":"Lequel porte le plus de billes ?","r":["le bateau en aluminium avec 6 billes","o:bateau#alu.6"],"x":[["le bateau en bois avec 3 billes","o:bateau#bois.3"],["le bateau en barquette avec 5 billes","o:bateau#barq.5"]],"k":"plus"},
  {"q":"Lequel porte le plus de billes ?","r":["le bateau en bois avec 5 billes","o:bateau#bois.5"],"x":[["le bateau en barquette avec 2 billes","o:bateau#barq.2"],["le bateau en aluminium avec 4 billes","o:bateau#alu.4"]],"k":"plus"},
  {"q":"Lequel porte le plus de billes ?","r":["le bateau en barquette avec 6 billes","o:bateau#barq.6"],"x":[["le bateau en aluminium avec 5 billes","o:bateau#alu.5"],["le bateau en bois avec 4 billes","o:bateau#bois.4"]],"k":"plus"},
  {"q":"Lequel porte le plus de billes ?","r":["le bateau en aluminium avec 4 billes","o:bateau#alu.4"],"x":[["le bateau en bois avec 3 billes","o:bateau#bois.3"],["le bateau en barquette avec 2 billes","o:bateau#barq.2"]],"k":"plus"},
  {"q":"Lequel porte le moins de billes ?","r":["le bateau en bois avec 7 billes","o:bateau#bois.7"],"x":[["le bateau en barquette avec 9 billes","o:bateau#barq.9"],["le bateau en aluminium avec 10 billes","o:bateau#alu.10"]],"k":"moins"},
  {"q":"Lequel porte le moins de billes ?","r":["le bateau en aluminium avec 5 billes","o:bateau#alu.5"],"x":[["le bateau en bois avec 6 billes","o:bateau#bois.6"],["le bateau en barquette avec 7 billes","o:bateau#barq.7"]],"k":"moins"},
  {"q":"Lequel porte le moins de billes ?","r":["le bateau en barquette avec 6 billes","o:bateau#barq.6"],"x":[["le bateau en aluminium avec 8 billes","o:bateau#alu.8"],["le bateau en bois avec 9 billes","o:bateau#bois.9"]],"k":"moins"},
  {"q":"Lequel porte le moins de billes ?","r":["le bateau en bois avec 4 billes","o:bateau#bois.4"],"x":[["le bateau en barquette avec 5 billes","o:bateau#barq.5"],["le bateau en aluminium avec 8 billes","o:bateau#alu.8"]],"k":"moins"}
 ] },
 'K-902': { items: [
  {"q":"Une aiguille. Cela pique, cela coupe ou cela brûle ?","l":"o:aiguille","s":"danger","r":0},
  {"q":"Un cactus. Cela pique, cela coupe ou cela brûle ?","l":"o:cactus","s":"danger","r":0},
  {"q":"Une rose et ses épines. Cela pique, cela coupe ou cela brûle ?","l":"o:roseepines","s":"danger","r":0},
  {"q":"Une ortie. Cela pique, cela coupe ou cela brûle ?","l":"o:ortie","s":"danger","r":0},
  {"q":"Une punaise. Cela pique, cela coupe ou cela brûle ?","l":"o:punaise","s":"danger","r":0},
  {"q":"Une guêpe. Cela pique, cela coupe ou cela brûle ?","l":"insects and bugs/wasp","s":"danger","r":0},
  {"q":"Un couteau pointu. Cela pique, cela coupe ou cela brûle ?","l":"kitchen tools/knife","s":"danger","r":1},
  {"q":"Une scie. Cela pique, cela coupe ou cela brûle ?","l":"tools/handsaw","s":"danger","r":1},
  {"q":"Du verre cassé. Cela pique, cela coupe ou cela brûle ?","l":"o:verrecasse","s":"danger","r":1},
  {"q":"Une râpe. Cela pique, cela coupe ou cela brûle ?","l":"kitchen tools/grater","s":"danger","r":1},
  {"q":"Les grands ciseaux de l’adulte. Cela pique, cela coupe ou cela brûle ?","l":"o:grandsciseaux","s":"danger","r":1},
  {"q":"Un éplucheur. Cela pique, cela coupe ou cela brûle ?","l":"kitchen tools/peeler","s":"danger","r":1},
  {"q":"Un four. Cela pique, cela coupe ou cela brûle ?","l":"around the house/oven","s":"danger","r":2},
  {"q":"Un fer à repasser. Cela pique, cela coupe ou cela brûle ?","l":"o:fil#fer","s":"danger","r":2},
  {"q":"Une casserole qui fume. Cela pique, cela coupe ou cela brûle ?","l":"o:casserolefume","s":"danger","r":2},
  {"q":"Un feu de bois. Cela pique, cela coupe ou cela brûle ?","l":"camping/campfire","s":"danger","r":2},
  {"q":"Une bougie. Cela pique, cela coupe ou cela brûle ?","l":"o:bougie","s":"danger","r":2},
  {"q":"Un barbecue. Cela pique, cela coupe ou cela brûle ?","l":"camping/grill","s":"danger","r":2},
  {"q":"Des allumettes. Cela pique, cela coupe ou cela brûle ?","l":"su/streichhoelzer","s":"danger","r":2},
  {"q":"Une bouilloire. Cela pique, cela coupe ou cela brûle ?","l":"kitchen tools/kettle","s":"danger","r":2}
 ] },
 'K-806': { items: [
  {"q":"Un verre d’eau. Je peux, ou je laisse ?","l":"o:verreeau","s":"toucher","r":0},
  {"q":"Un doudou. Je peux, ou je laisse ?","l":"toys/teddy_bear","s":"toucher","r":0},
  {"q":"Des cubes. Je peux, ou je laisse ?","l":"toys/blocks","s":"toucher","r":0},
  {"q":"Un livre. Je peux, ou je laisse ?","l":"classroom/book","s":"toucher","r":0},
  {"q":"Une pomme. Je peux, ou je laisse ?","l":"fruits/apple","s":"toucher","r":0},
  {"q":"Des crayons. Je peux, ou je laisse ?","l":"classroom/crayon","s":"toucher","r":0},
  {"q":"Un ballon. Je peux, ou je laisse ?","l":"toys/ball","s":"toucher","r":0},
  {"q":"Un chapeau. Je peux, ou je laisse ?","l":"accessories/sun_hat","s":"toucher","r":0},
  {"q":"Des médicaments. Je peux, ou je laisse ?","l":"o:medicament","s":"toucher","r":1},
  {"q":"Un flacon de sirop. Je peux, ou je laisse ?","l":"o:sirop","s":"toucher","r":1},
  {"q":"Un bidon de lessive. Je peux, ou je laisse ?","l":"o:lessive","s":"toucher","r":1},
  {"q":"Des capsules de lessive. Je peux, ou je laisse ?","l":"o:capsules","s":"toucher","r":1},
  {"q":"Un produit pour les vitres. Je peux, ou je laisse ?","l":"o:spray","s":"toucher","r":1},
  {"q":"De la javel. Je peux, ou je laisse ?","l":"o:javel","s":"toucher","r":1},
  {"q":"Des piles boutons. Je peux, ou je laisse ?","l":"o:pilesbouton","s":"toucher","r":1},
  {"q":"Du produit contre les limaces. Je peux, ou je laisse ?","l":"o:antilimace","s":"toucher","r":1}
 ] },
 'K-804': { items: [
  {"q":"Deux enfants jouent au ballon sur la pelouse du parc. Une maman les regarde. Est-⁠ce un endroit sûr pour jouer ?","l":"s:parcmaman#0","s":"pouce","r":0},
  {"q":"Deux enfants jouent dans le bac à sable. Leur nounou les regarde. Est-⁠ce un endroit sûr pour jouer ?","l":"s:sablenounou#1","s":"pouce","r":0},
  {"q":"Des enfants jouent à la marelle dans la cour. La maîtresse est là. Est-⁠ce un endroit sûr pour jouer ?","l":"s:hage#2","s":"pouce","r":0},
  {"q":"Des enfants se promènent en forêt avec un adulte. Est-⁠ce un endroit sûr pour jouer ?","l":"s:skogvuxen#3","s":"pouce","r":0},
  {"q":"Des enfants jouent au toboggan. Un papa les regarde. Est-⁠ce un endroit sûr pour jouer ?","l":"s:toboggan#4","s":"pouce","r":0},
  {"q":"Un enfant est tout seul au bord de l’eau. Est-⁠ce un endroit sûr pour jouer ?","l":"s:brygga#0","s":"pouce","r":1},
  {"q":"Un enfant s’approche d’un chantier. Est-⁠ce un endroit sûr pour jouer ?","l":"s:bygge#1","s":"pouce","r":1},
  {"q":"Un enfant joue au bord de la route. Est-⁠ce un endroit sûr pour jouer ?","l":"s:vag#2","s":"pouce","r":1},
  {"q":"Un enfant joue au ballon entre les voitures du parking. Est-⁠ce un endroit sûr pour jouer ?","l":"s:parking#3","s":"pouce","r":1},
  {"q":"Un enfant est sur l’étang gelé. La glace craque. Est-⁠ce un endroit sûr pour jouer ?","l":"s:isen#4","s":"pouce","r":1}
 ] },
 'K-970': { items: [
  {"q":"De la fumée et des flammes sortent de la fenêtre. Faut-⁠il appeler les secours, ou un adulte suffit-⁠il ?","l":"s:feuappart","s":"secours","r":0},
  {"q":"Il y a beaucoup de fumée dans la maison. Faut-⁠il appeler les secours, ou un adulte suffit-⁠il ?","l":"s:rok#1","s":"secours","r":0},
  {"q":"Un adulte est tombé. Il ne répond plus. Faut-⁠il appeler les secours, ou un adulte suffit-⁠il ?","l":"s:medvetslos#2","s":"secours","r":0},
  {"q":"Deux voitures se sont heurtées. Quelqu’un est blessé. Faut-⁠il appeler les secours, ou un adulte suffit-⁠il ?","l":"s:krock#3","s":"secours","r":0},
  {"q":"La forêt brûle. Faut-⁠il appeler les secours, ou un adulte suffit-⁠il ?","l":"s:feuforet","s":"secours","r":0},
  {"q":"Un enfant est triste : son doudou est tombé. Faut-⁠il appeler les secours, ou un adulte suffit-⁠il ?","l":"s:tappat#0","s":"secours","r":1},
  {"q":"Un enfant s’est écorché le genou dans la cour. Faut-⁠il appeler les secours, ou un adulte suffit-⁠il ?","l":"s:genou#1","s":"secours","r":1},
  {"q":"La tour de cubes est tombée. Faut-⁠il appeler les secours, ou un adulte suffit-⁠il ?","l":"s:river#2","s":"secours","r":1},
  {"q":"Le lacet est défait. Faut-⁠il appeler les secours, ou un adulte suffit-⁠il ?","l":"s:lacet#3","s":"secours","r":1},
  {"q":"La fermeture du manteau est coincée. Faut-⁠il appeler les secours, ou un adulte suffit-⁠il ?","l":"s:blousonbloque#4","s":"secours","r":1}
 ] },
 'G1-376': { set: 1, items: [
  {"q":"Où sont les racines ?","r":["les racines","p:racine"],"x":[["la tige","p:tige"],["la fleur","p:fleur"]]},
  {"q":"Où est la tige ?","r":["la tige","p:tige"],"x":[["les racines","p:racine"],["la fleur","p:fleur"]]},
  {"q":"Où sont les feuilles ?","r":["les feuilles","p:feuille"],"x":[["les racines","p:racine"],["la fleur","p:fleur"]]},
  {"q":"Où est la fleur ?","r":["la fleur","p:fleur"],"x":[["les racines","p:racine"],["les feuilles","p:feuille"]]},
  {"q":"Quelle partie est cachée dans la terre et boit l’eau ?","r":["les racines","p:racine"],"x":[["les feuilles","p:feuille"],["la fleur","p:fleur"]]},
  {"q":"Quelle partie tient la plante debout et porte les feuilles ?","r":["la tige","p:tige"],"x":[["les racines","p:racine"],["la fleur","p:fleur"]]},
  {"q":"Quelle partie attire les abeilles avec ses couleurs ?","r":["la fleur","p:fleur"],"x":[["la tige","p:tige"],["les racines","p:racine"]]},
  {"q":"Il y en a deux, plates et vertes. Quelle partie est-⁠ce ?","r":["les feuilles","p:feuille"],"x":[["la fleur","p:fleur"],["les racines","p:racine"]]}
 ] },
 'K-376': { items: [
  {"q":"« Une plante a besoin d’eau pour vivre. » Est-⁠ce vrai ?","s":"pouce","r":0},
  {"q":"« Une plante a besoin de lumière. » Est-⁠ce vrai ?","s":"pouce","r":0},
  {"q":"« Si personne ne l’arrose, la plante se fane. » Est-⁠ce vrai ?","s":"pouce","r":0},
  {"q":"« La plante boit avec ses racines. » Est-⁠ce vrai ?","s":"pouce","r":0},
  {"q":"« Une plante est vivante : elle grandit. » Est-⁠ce vrai ?","s":"pouce","r":0},
  {"q":"« Une plante peut grandir longtemps dans un placard tout noir. » Est-⁠ce vrai ?","s":"pouce","r":1},
  {"q":"« Plus on verse d’eau, mieux la plante pousse. » Est-⁠ce vrai ?","s":"pouce","r":1},
  {"q":"« Une fleur en plastique a besoin d’eau. » Est-⁠ce vrai ?","s":"pouce","r":1},
  {"q":"« Quand elle a une fleur, la plante n’a plus besoin d’eau. » Est-⁠ce vrai ?","s":"pouce","r":1},
  {"q":"« Une plante pousse aussi bien sans lumière. » Est-⁠ce vrai ?","s":"pouce","r":1}
 ] },
 'K-972': { items: [
  {"q":"La terre est toute sèche. Que prends-⁠tu ?","r":["l’arrosoir","around the house/watering_can"],"x":[["le panier","o:paniervide"],["le râteau","o:rateaufer"]]},
  {"q":"Les radis sont ronds et rouges : on les récolte. Où les mets-⁠tu ?","r":["le panier","o:paniervide"],"x":[["l’arrosoir","around the house/watering_can"],["l’étiquette","o:etiquette"]]},
  {"q":"On veut semer une nouvelle rangée. Que faut-⁠il ?","r":["le sachet de graines","o:sachetgraines"],"x":[["le panier","o:paniervide"],["le voile d’ombre","o:voile"]]},
  {"q":"Il fait très chaud et le soleil brûle les petites feuilles. Que met-⁠on au-dessus ?","r":["le voile d’ombre","o:voile"],"x":[["le panier","o:paniervide"],["le râteau","o:rateaufer"]]},
  {"q":"La terre est pleine de mottes. Avec quoi la rend-⁠on bien plate ?","r":["le râteau","o:rateaufer"],"x":[["l’arrosoir","around the house/watering_can"],["l’étiquette","o:etiquette"]]},
  {"q":"On ne sait plus ce qu’on a semé ici. Que fallait-⁠il planter à côté ?","r":["l’étiquette","o:etiquette"],"x":[["le panier","o:paniervide"],["le râteau","o:rateaufer"]]},
  {"q":"On veut faire un trou pour repiquer une salade. Que prends-⁠tu ?","r":["la petite pelle","su/pflanzkelle"],"x":[["l’arrosoir","around the house/watering_can"],["le voile d’ombre","o:voile"]]},
  {"q":"On cueille les tomates mûres. Où les mets-⁠tu ?","r":["le panier","o:paniervide"],"x":[["le sachet de graines","o:sachetgraines"],["le râteau","o:rateaufer"]]}
 ] },
 'G1-205': { items: [
  {"q":"Qui a des plumes ?","r":["la poule","farm animals/hen"],"x":[["le chien","pets/dog"],["le poisson rouge","pets/goldfish"]]},
  {"q":"Qui a des plumes ?","r":["le canard","farm animals/duck"],"x":[["le chat","pets/cat"],["le lézard","forest creatures/lizard"]]},
  {"q":"Qui a des plumes ?","r":["le hibou","forest creatures/owl"],"x":[["le renard","forest creatures/fox"],["le poisson rouge","pets/goldfish"]]},
  {"q":"Qui a des plumes ?","r":["le cygne","animals/swan"],"x":[["l’ours","forest creatures/bear"],["le poisson","animals/fish"]]},
  {"q":"Qui a des poils ?","r":["le lapin","farm animals/rabbit"],"x":[["la poule","farm animals/hen"],["le poisson rouge","pets/goldfish"]]},
  {"q":"Qui a des poils ?","r":["le chien","pets/dog"],"x":[["le canard","farm animals/duck"],["le poisson","animals/fish"]]},
  {"q":"Qui a des poils ?","r":["le renard","forest creatures/fox"],"x":[["le hibou","forest creatures/owl"],["le lézard","forest creatures/lizard"]]},
  {"q":"Qui a des poils ?","r":["le cheval","farm animals/horse"],"x":[["l’aigle","birds 2/eagle"],["le poisson rouge","pets/goldfish"]]},
  {"q":"Qui a des écailles ?","r":["le poisson rouge","pets/goldfish"],"x":[["le chat","pets/cat"],["la poule","farm animals/hen"]]},
  {"q":"Qui a des écailles ?","r":["le lézard","forest creatures/lizard"],"x":[["le lapin","farm animals/rabbit"],["le canard","farm animals/duck"]]},
  {"q":"Qui a des écailles ?","r":["le poisson","animals/fish"],"x":[["le chien","pets/dog"],["le hibou","forest creatures/owl"]]}
 ] },
 'K-691': { items: [
  {"q":"La vache : que mange-⁠t-⁠elle ?","l":"farm animals/cow","r":["de l’herbe","spring/grass"],"x":[["une souris","forest creatures/mouse"],["un poisson","animals/fish"],["un ver de terre","su/daggmask"]]},
  {"q":"Le hérisson : que cherche-⁠t-⁠il la nuit ?","l":"forest creatures/hedgehog","r":["une limace","su/snigel"],"x":[["un poivron","vegetables/bell_pepper"],["du foin","thanksgivinng/haystack"],["une citrouille","vegetables/pumpkin"]]},
  {"q":"L’écureuil : que croque-⁠t-⁠il ?","l":"su/ekorre","r":["des noisettes","su/hassel"],"x":[["un poisson","animals/fish"],["une souris","forest creatures/mouse"],["du fromage","At the Supermarket/cheese"]]},
  {"q":"Le hibou : que chasse-⁠t-⁠il la nuit ?","l":"forest creatures/owl","r":["une souris","forest creatures/mouse"],"x":[["une carotte","vegetables/carrot"],["du foin","thanksgivinng/haystack"],["de l’herbe","spring/grass"]]},
  {"q":"Le cheval : que mange-⁠t-⁠il en hiver ?","l":"farm animals/horse","r":["du foin","thanksgivinng/haystack"],"x":[["une mouche","o:mouche"],["un ver de terre","su/daggmask"],["une souris","forest creatures/mouse"]]},
  {"q":"La grenouille : qu’attrape-⁠t-⁠elle avec sa langue ?","l":"forest creatures/frog","r":["une mouche","o:mouche"],"x":[["une salade","vegetables/lettuce"],["des graines","su/sonnenblumenkerne"],["du fromage","At the Supermarket/cheese"]]},
  {"q":"Le héron : que pêche-⁠t-⁠il ?","l":"o:heroncendre","r":["un poisson","animals/fish"],"x":[["une pomme","fruits/apple"],["des noisettes","su/hassel"],["une tomate","vegetables/tomato"]]},
  {"q":"La mésange : que donne-⁠t-⁠elle à ses petits ?","l":"su/meise","r":["une chenille","forest creatures/caterpillar"],"x":[["une carotte","vegetables/carrot"],["du foin","thanksgivinng/haystack"]]},
  {"q":"Le merle : que tire-⁠t-⁠il de la terre ?","l":"su/amsel","r":["un ver de terre","su/daggmask"],"x":[["du fromage","At the Supermarket/cheese"],["une pomme de terre","vegetables/potato"],["de l’herbe","spring/grass"]]}
 ] },
 'K-996': { items: [
  {"q":"Par quoi la vie du papillon commence-⁠t-⁠elle ?","r":["les œufs","o:pap#1"],"x":[["la chrysalide","o:pap#4"],["le papillon qui vole","o:pap#6"]]},
  {"q":"Que sort-⁠il de l’œuf ?","r":["la petite chenille","o:pap#2"],"x":[["le papillon qui vole","o:pap#6"],["la chrysalide","o:pap#4"]]},
  {"q":"Qui mange beaucoup de feuilles et grossit ?","r":["la grosse chenille","o:pap#3"],"x":[["le papillon qui vole","o:pap#6"],["les œufs","o:pap#1"]]},
  {"q":"La chenille est très grosse. Que devient-⁠elle ensuite ?","l":"o:pap#3","r":["la chrysalide","o:pap#4"],"x":[["les œufs","o:pap#1"],["le papillon qui vole","o:pap#6"]]},
  {"q":"Que sort-⁠il de la chrysalide ?","l":"o:pap#4","r":["le papillon qui sort","o:pap#5"],"x":[["la petite chenille","o:pap#2"],["les œufs","o:pap#1"]]},
  {"q":"Qu’est-⁠ce qui arrive en dernier ?","r":["le papillon qui vole","o:pap#6"],"x":[["les œufs","o:pap#1"],["la grosse chenille","o:pap#3"]]},
  {"q":"Qui pond des œufs ?","r":["le papillon qui vole","o:pap#6"],"x":[["la petite chenille","o:pap#2"],["la chrysalide","o:pap#4"]]},
  {"q":"Qu’y a-⁠t-⁠il juste après les œufs ?","l":"o:pap#1","r":["la petite chenille","o:pap#2"],"x":[["le papillon qui sort","o:pap#5"],["la chrysalide","o:pap#4"]]}
 ] },
 'K-971': { items: [
  {"q":"Inès donne une feuille de salade aux escargots. Est-⁠ce une bonne façon de faire ?","l":"s:e-salade#1","s":"pouce","r":0},
  {"q":"Karim repose l’escargot tout doucement dans sa boîte. Est-⁠ce une bonne façon de faire ?","l":"s:e-pose#5","s":"pouce","r":0},
  {"q":"Awa se lave les mains après avoir touché les escargots. Est-⁠ce une bonne façon de faire ?","l":"s:tvatta#3","s":"pouce","r":0},
  {"q":"Malo met un peu d’eau dans la boîte, pour que la terre reste humide. Est-⁠ce une bonne façon de faire ?","l":"s:e-eau#7","s":"pouce","r":0},
  {"q":"Léa regarde les escargots avec une loupe, sans bouger. Est-⁠ce une bonne façon de faire ?","l":"s:e-regarde#4","s":"pouce","r":0},
  {"q":"Un enfant secoue la boîte pour voir bouger les escargots. Est-⁠ce une bonne façon de faire ?","l":"s:e-secoue#1","s":"pouce","r":1},
  {"q":"Un enfant tape fort sur la vitre de l’aquarium. Est-⁠ce une bonne façon de faire ?","l":"s:e-tape#2","s":"pouce","r":1},
  {"q":"Un enfant met un bonbon dans la boîte des escargots. Est-⁠ce une bonne façon de faire ?","l":"s:e-bonbon#3","s":"pouce","r":1},
  {"q":"Un enfant laisse la boîte en plein soleil. Est-⁠ce une bonne façon de faire ?","l":"s:e-soleil#0","s":"pouce","r":1},
  {"q":"Un enfant tire sur la coquille de l’escargot qui colle à la vitre. Est-⁠ce une bonne façon de faire ?","l":"s:e-tire#4","s":"pouce","r":1}
 ] },
 'K-778': { items: [
  {"q":"Awa ferme bien le robinet. Est-⁠ce un bon geste pour la planète ?","l":"s:ferme-robinet#3","s":"pouce","r":0},
  {"q":"Karim éteint la lumière en sortant de la salle. Est-⁠ce un bon geste pour la planète ?","l":"s:eteint#5","s":"pouce","r":0},
  {"q":"Des enfants trient les déchets avant de les jeter. Est-⁠ce un bon geste pour la planète ?","l":"s:sorterar#2","s":"pouce","r":0},
  {"q":"Jeanne dessine aussi au dos de sa feuille. Est-⁠ce un bon geste pour la planète ?","l":"s:deuxcotes#2","s":"pouce","r":0},
  {"q":"Noé va à l’école à vélo. Est-⁠ce un bon geste pour la planète ?","l":"s:cyklar#0","s":"pouce","r":0},
  {"q":"L’eau coule et tout le monde est parti. Est-⁠ce un bon geste pour la planète ?","l":"s:kranrinner#5","s":"pouce","r":1},
  {"q":"La lumière est allumée dans une pièce vide, en plein jour. Est-⁠ce un bon geste pour la planète ?","l":"s:lumiereseule","s":"pouce","r":1},
  {"q":"Un enfant laisse son emballage dans l’herbe. Est-⁠ce un bon geste pour la planète ?","l":"s:dechetparc#6","s":"pouce","r":1},
  {"q":"Un enfant jette une feuille presque blanche. Est-⁠ce un bon geste pour la planète ?","l":"s:feuilleajetee#7","s":"pouce","r":1},
  {"q":"La fenêtre reste grande ouverte et le chauffage marche. Est-⁠ce un bon geste pour la planète ?","l":"s:fenetrechauffe","s":"pouce","r":1}
 ] },
 'K-976': { items: [
  {"q":"La page du livre est déchirée. Que faut-⁠il pour réparer ?","l":"o:livredechire","r":["du ruban adhésif","o:ruban"],"x":[["une aiguille et du fil","o:aiguillefil"],["une pompe","o:pump"],["un tournevis","tools/screwdriver"],["une pile neuve","o:batteri"],["un taille-crayon","o:taillecrayon"],["un marteau et un clou","tools/hammer"]]},
  {"q":"Le bouton du manteau est tombé. Que faut-⁠il pour réparer ?","l":"o:manteaubouton","r":["une aiguille et du fil","o:aiguillefil"],"x":[["du ruban adhésif","o:ruban"],["une pompe","o:pump"],["un tournevis","tools/screwdriver"],["une pile neuve","o:batteri"],["un taille-crayon","o:taillecrayon"],["un marteau et un clou","tools/hammer"]]},
  {"q":"Le pneu du vélo est à plat. Que faut-⁠il pour réparer ?","l":"o:air#pneu.0","r":["une pompe","o:pump"],"x":[["du ruban adhésif","o:ruban"],["une aiguille et du fil","o:aiguillefil"],["un tournevis","tools/screwdriver"],["de la colle","classroom/glue"],["une pile neuve","o:batteri"],["un taille-crayon","o:taillecrayon"],["un marteau et un clou","tools/hammer"]]},
  {"q":"Une vis de la chaise est desserrée. Que faut-⁠il pour réparer ?","l":"o:chaisevis","r":["un tournevis","tools/screwdriver"],"x":[["du ruban adhésif","o:ruban"],["une aiguille et du fil","o:aiguillefil"],["une pompe","o:pump"],["une pile neuve","o:batteri"],["un taille-crayon","o:taillecrayon"]]},
  {"q":"L’anse de la tasse en carton de la dînette s’est décollée. Que faut-⁠il pour réparer ?","l":"o:tassecarton","r":["de la colle","classroom/glue"],"x":[["une aiguille et du fil","o:aiguillefil"],["une pompe","o:pump"],["un tournevis","tools/screwdriver"],["une pile neuve","o:batteri"],["un taille-crayon","o:taillecrayon"],["un marteau et un clou","tools/hammer"]]},
  {"q":"Le robot n’avance plus, même quand on appuie sur le bouton. Que lui faut-⁠il ?","l":"o:robotpile","r":["une pile neuve","o:batteri"],"x":[["du ruban adhésif","o:ruban"],["une aiguille et du fil","o:aiguillefil"],["une pompe","o:pump"],["un tournevis","tools/screwdriver"],["de la colle","classroom/glue"],["un taille-crayon","o:taillecrayon"],["un marteau et un clou","tools/hammer"]]},
  {"q":"La mine du crayon est cassée. Que faut-⁠il pour réparer ?","l":"o:crayoncasse","r":["un taille-crayon","o:taillecrayon"],"x":[["du ruban adhésif","o:ruban"],["une aiguille et du fil","o:aiguillefil"],["une pompe","o:pump"],["un tournevis","tools/screwdriver"],["de la colle","classroom/glue"],["une pile neuve","o:batteri"],["un marteau et un clou","tools/hammer"]]},
  {"q":"Une planche de la cabane à oiseaux est tombée. Que faut-⁠il pour réparer ?","l":"o:nichoircasse","r":["un marteau et un clou","tools/hammer"],"x":[["du ruban adhésif","o:ruban"],["une aiguille et du fil","o:aiguillefil"],["une pompe","o:pump"],["une pile neuve","o:batteri"],["un taille-crayon","o:taillecrayon"]]}
 ] },
 'K-366': { items: [
  {"q":"Une bouteille en plastique vide. Dans quelle poubelle ?","l":"o:bouteillefermee","s":"poubelles","r":0},
  {"q":"Une canette vide. Dans quelle poubelle ?","l":"o:canette","s":"poubelles","r":0},
  {"q":"Une boîte à œufs en carton, vide. Dans quelle poubelle ?","l":"o:boiteoeufs","s":"poubelles","r":0},
  {"q":"Un carton vide. Dans quelle poubelle ?","l":"o:cartonboite","s":"poubelles","r":0},
  {"q":"Un bocal en verre, vide. Dans quelle poubelle ?","l":"kitchen tools/jar","s":"poubelles","r":1},
  {"q":"Une bouteille en verre, vide. Dans quelle poubelle ?","l":"e:bouteille","s":"poubelles","r":1},
  {"q":"Des coquilles d’œufs. Dans quelle poubelle ?","l":"o:oeufcasse","s":"poubelles","r":2},
  {"q":"Un trognon de pomme. Dans quelle poubelle ?","l":"y:trognon","s":"poubelles","r":2},
  {"q":"Une carotte toute molle, que l’on ne mangera plus. Dans quelle poubelle ?","l":"vegetables/carrot","s":"poubelles","r":2}
 ] },
 'K-712': { items: [
  {"q":"Awa lève le doigt pour parler. Respecte-⁠t-⁠elle nos règles ?","l":"s:doigtleve#3","s":"pouce","r":0},
  {"q":"Karim aide à mettre la table. Respecte-⁠t-⁠il nos règles ?","l":"s:metlatable#5","s":"pouce","r":0},
  {"q":"Jeanne range les cubes dans la caisse. Respecte-⁠t-⁠elle nos règles ?","l":"s:range-caisse#2","s":"pouce","r":0},
  {"q":"Les enfants marchent dans le couloir. Respectent-⁠ils nos règles ?","l":"s:couloir#3","s":"pouce","r":0},
  {"q":"Deux enfants partagent les feutres. Respectent-⁠ils nos règles ?","l":"s:delar#4","s":"pouce","r":0},
  {"q":"Un enfant court dans le couloir. Respecte-⁠t-⁠il nos règles ?","l":"s:couloircourt#0","s":"pouce","r":1},
  {"q":"Un enfant garde tous les feutres pour lui. Respecte-⁠t-⁠il nos règles ?","l":"s:tarallt#1","s":"pouce","r":1},
  {"q":"Un enfant pousse un camarade. Respecte-⁠t-⁠il nos règles ?","l":"s:knuffar#2","s":"pouce","r":1},
  {"q":"Un enfant casse la tour d’un autre. Respecte-⁠t-⁠il nos règles ?","l":"s:river#3","s":"pouce","r":1},
  {"q":"Un enfant laisse les feutres ouverts par terre. Respecte-⁠t-⁠il nos règles ?","l":"s:feutresparterre#4","s":"pouce","r":1}
 ] },
 'K-961': { cols: 1, items: [
  {"q":"Qui lit des histoires et nous apprend beaucoup de choses en classe ?","r":["la maîtresse","s:qui-maitresse"],"x":[["le directeur","s:qui-directeur"],["la dame de la cantine","s:qui-cantine"],["l’agent d’entretien","s:qui-entretien"],["le gardien","s:qui-gardien"],["le conducteur du car","s:qui-bus"],["l’infirmière scolaire","s:qui-infirmiere"]]},
  {"q":"Qui prépare la peinture et aide à fermer le manteau ?","r":["l’ATSEM","s:qui-atsem"],"x":[["le directeur","s:qui-directeur"],["la dame de la cantine","s:qui-cantine"],["l’agent d’entretien","s:qui-entretien"],["le gardien","s:qui-gardien"],["le conducteur du car","s:qui-bus"],["l’infirmière scolaire","s:qui-infirmiere"]]},
  {"q":"Qui accueille les familles et s’occupe de toute l’école ?","r":["le directeur","s:qui-directeur"],"x":[["la maîtresse","s:qui-maitresse"],["l’ATSEM","s:qui-atsem"],["la dame de la cantine","s:qui-cantine"],["l’agent d’entretien","s:qui-entretien"],["le gardien","s:qui-gardien"],["le conducteur du car","s:qui-bus"],["l’infirmière scolaire","s:qui-infirmiere"]]},
  {"q":"Qui sert les repas ?","r":["la dame de la cantine","s:qui-cantine"],"x":[["la maîtresse","s:qui-maitresse"],["l’ATSEM","s:qui-atsem"],["le directeur","s:qui-directeur"],["l’agent d’entretien","s:qui-entretien"],["le gardien","s:qui-gardien"],["le conducteur du car","s:qui-bus"],["l’infirmière scolaire","s:qui-infirmiere"]]},
  {"q":"Qui nettoie les salles ?","r":["l’agent d’entretien","s:qui-entretien"],"x":[["la maîtresse","s:qui-maitresse"],["l’ATSEM","s:qui-atsem"],["le directeur","s:qui-directeur"],["la dame de la cantine","s:qui-cantine"],["le gardien","s:qui-gardien"],["le conducteur du car","s:qui-bus"],["l’infirmière scolaire","s:qui-infirmiere"]]},
  {"q":"Qui ouvre et ferme le portail ?","r":["le gardien","s:qui-gardien"],"x":[["la maîtresse","s:qui-maitresse"],["l’ATSEM","s:qui-atsem"],["le directeur","s:qui-directeur"],["la dame de la cantine","s:qui-cantine"],["l’agent d’entretien","s:qui-entretien"],["le conducteur du car","s:qui-bus"],["l’infirmière scolaire","s:qui-infirmiere"]]},
  {"q":"Qui tient le volant du car quand nous partons en sortie ?","r":["le conducteur du car","s:qui-bus"],"x":[["la maîtresse","s:qui-maitresse"],["l’ATSEM","s:qui-atsem"],["le directeur","s:qui-directeur"],["la dame de la cantine","s:qui-cantine"],["l’agent d’entretien","s:qui-entretien"],["le gardien","s:qui-gardien"],["l’infirmière scolaire","s:qui-infirmiere"]]},
  {"q":"Qui vérifie que nous voyons et entendons bien ?","r":["l’infirmière scolaire","s:qui-infirmiere"],"x":[["la maîtresse","s:qui-maitresse"],["l’ATSEM","s:qui-atsem"],["le directeur","s:qui-directeur"],["la dame de la cantine","s:qui-cantine"],["l’agent d’entretien","s:qui-entretien"],["le gardien","s:qui-gardien"],["le conducteur du car","s:qui-bus"]]}
 ] },
 'K-981': { cols: 1, items: [
  {"q":"Il est midi. Nous allons déjeuner. Dans quel endroit ?","r":["la cantine","s:salle-cantine"],"x":[["la classe","s:salle-classe"],["la salle de motricité","s:salle-motricite"],["le dortoir","s:salle-dortoir"],["la cour","s:salle-cour"],["les toilettes","s:salle-toilettes"],["la bibliothèque","s:salle-biblio"],["le bureau de la directrice","s:salle-bureau"]]},
  {"q":"Nous mettons nos chaussons pour grimper et sauter. Où allons-nous ?","r":["la salle de motricité","s:salle-motricite"],"x":[["la classe","s:salle-classe"],["le dortoir","s:salle-dortoir"],["la cour","s:salle-cour"],["les toilettes","s:salle-toilettes"],["la cantine","s:salle-cantine"],["la bibliothèque","s:salle-biblio"],["le bureau de la directrice","s:salle-bureau"]]},
  {"q":"Nous allons jouer dehors. Dans quel endroit ?","r":["la cour","s:salle-cour"],"x":[["la classe","s:salle-classe"],["la salle de motricité","s:salle-motricite"],["le dortoir","s:salle-dortoir"],["les toilettes","s:salle-toilettes"],["la cantine","s:salle-cantine"],["la bibliothèque","s:salle-biblio"],["le bureau de la directrice","s:salle-bureau"]]},
  {"q":"Les petits vont faire la sieste. Où vont-⁠ils ?","r":["le dortoir","s:salle-dortoir"],"x":[["la classe","s:salle-classe"],["la salle de motricité","s:salle-motricite"],["la cour","s:salle-cour"],["les toilettes","s:salle-toilettes"],["la cantine","s:salle-cantine"],["la bibliothèque","s:salle-biblio"],["le bureau de la directrice","s:salle-bureau"]]},
  {"q":"Nous allons choisir un livre. Dans quel endroit ?","r":["la bibliothèque","s:salle-biblio"],"x":[["la salle de motricité","s:salle-motricite"],["le dortoir","s:salle-dortoir"],["la cour","s:salle-cour"],["les toilettes","s:salle-toilettes"],["la cantine","s:salle-cantine"],["le bureau de la directrice","s:salle-bureau"]]},
  {"q":"Nous allons nous laver les mains. Dans quel endroit ?","r":["les toilettes","s:salle-toilettes"],"x":[["la classe","s:salle-classe"],["la salle de motricité","s:salle-motricite"],["le dortoir","s:salle-dortoir"],["la cour","s:salle-cour"],["la cantine","s:salle-cantine"],["la bibliothèque","s:salle-biblio"],["le bureau de la directrice","s:salle-bureau"]]},
  {"q":"C’est l’heure de l’atelier de peinture. Où allons-nous ?","r":["la classe","s:salle-classe"],"x":[["la salle de motricité","s:salle-motricite"],["le dortoir","s:salle-dortoir"],["la cour","s:salle-cour"],["les toilettes","s:salle-toilettes"],["la cantine","s:salle-cantine"],["le bureau de la directrice","s:salle-bureau"]]},
  {"q":"Un papa a rendez-vous pour parler de l’école. Où va-⁠t-⁠il ?","r":["le bureau de la directrice","s:salle-bureau"],"x":[["la classe","s:salle-classe"],["la salle de motricité","s:salle-motricite"],["le dortoir","s:salle-dortoir"],["la cour","s:salle-cour"],["les toilettes","s:salle-toilettes"],["la cantine","s:salle-cantine"],["la bibliothèque","s:salle-biblio"]]}
 ] },
 'K-713': { items: [
  {"q":"Une seule balançoire : l’un se balance, l’autre attend son tour. Est-⁠ce juste pour tous ?","l":"s:balancoire2#0","s":"pouce","r":0},
  {"q":"Au toboggan, chacun attend que l’autre soit descendu. Est-⁠ce juste pour tous ?","l":"s:toboggan#1","s":"pouce","r":0},
  {"q":"Deux enfants mettent les feutres au milieu de la table. Est-⁠ce juste pour tous ?","l":"s:delar#2","s":"pouce","r":0},
  {"q":"Malo rend le tricycle à Awa, qui attendait. Est-⁠ce juste pour tous ?","l":"s:velotour#7","s":"pouce","r":0},
  {"q":"Les enfants laissent une place à celui qui arrive. Est-⁠ce juste pour tous ?","l":"s:bjuder#4","s":"pouce","r":0},
  {"q":"Un enfant prend tous les feutres. Est-⁠ce juste pour tous ?","l":"s:tarallt#5","s":"pouce","r":1},
  {"q":"Un enfant passe devant tous les autres. Est-⁠ce juste pour tous ?","l":"s:doublefile#6","s":"pouce","r":1},
  {"q":"Un enfant arrache le jouet des mains. Est-⁠ce juste pour tous ?","l":"s:arrache#7","s":"pouce","r":1},
  {"q":"Un enfant garde le tricycle toute la récréation, un autre attend et pleure. Est-⁠ce juste pour tous ?","l":"s:velogarde#0","s":"pouce","r":1},
  {"q":"Un enfant parle en même temps que son camarade. Est-⁠ce juste pour tous ?","l":"s:coupeparole#1","s":"pouce","r":1}
 ] },
 'K-208': { items: [
  {"q":"Un enfant arrive à l’école. Est-⁠ce le jour ou la nuit ?","l":"s:j-ecole","s":"journuit","r":0},
  {"q":"Des enfants jouent au parc, au soleil. Est-⁠ce le jour ou la nuit ?","l":"s:parcmaman#0","s":"journuit","r":0},
  {"q":"On joue sur la plage. Est-⁠ce le jour ou la nuit ?","l":"s:plage#5","s":"journuit","r":0},
  {"q":"On jardine au soleil. Est-⁠ce le jour ou la nuit ?","l":"s:jardine#2","s":"journuit","r":0},
  {"q":"On joue au toboggan. Est-⁠ce le jour ou la nuit ?","l":"s:toboggan#4","s":"journuit","r":0},
  {"q":"L’enfant dort et la lune brille. Est-⁠ce le jour ou la nuit ?","l":"s:j-nuit","s":"journuit","r":1},
  {"q":"Les étoiles brillent au-dessus de la maison. Est-⁠ce le jour ou la nuit ?","l":"s:nuitetoiles","s":"journuit","r":1},
  {"q":"Le hibou chasse. Est-⁠ce le jour ou la nuit ?","l":"forest creatures/owl","s":"journuit","r":1},
  {"q":"La flaque gèle sous la lune. Est-⁠ce le jour ou la nuit ?","l":"s:nuitfroide","s":"journuit","r":1},
  {"q":"La chauve-souris vole et attrape des insectes. Est-⁠ce le jour ou la nuit ?","l":"animals/bat","s":"journuit","r":1}
 ] },
 'K-886': { cols: 1, items: [
  {"q":"Que fait-⁠on en premier le matin ?","r":["je me réveille","s:j-reveil"],"x":[["je déjeune à midi","s:j-midi"],["je goûte","s:j-gouter"]]},
  {"q":"L’enfant est levé. Que fait-⁠il avant de partir à l’école ?","r":["je prends mon petit-déjeuner","s:j-ptitdej"],"x":[["je goûte","s:j-gouter"],["je dors","s:j-nuit"]]},
  {"q":"Que fait-⁠on à midi ?","r":["je déjeune","s:j-midi"],"x":[["je me réveille","s:j-reveil"],["je dors","s:j-nuit"]]},
  {"q":"Que fait-⁠on l’après-midi, quand l’école est finie ?","r":["je goûte","s:j-gouter"],"x":[["je prends mon petit-déjeuner","s:j-ptitdej"],["je me réveille","s:j-reveil"]]},
  {"q":"Quelle image vient en tout dernier dans la journée ?","r":["je dors","s:j-nuit"],"x":[["je goûte","s:j-gouter"],["je déjeune","s:j-midi"]]},
  {"q":"L’enfant est déjà dans son lit, mais il ne dort pas encore. Que fait-⁠il ?","r":["j’écoute une histoire","s:j-histoire"],"x":[["j’arrive à l’école","s:j-ecole"],["je déjeune","s:j-midi"]]},
  {"q":"J’ai pris mon petit-déjeuner. Que se passe-⁠t-⁠il ensuite ?","l":"s:j-ptitdej","r":["j’arrive à l’école","s:j-ecole"],"x":[["je me réveille","s:j-reveil"],["je dors","s:j-nuit"]]},
  {"q":"J’ai déjeuné. Que se passe-⁠t-⁠il ensuite ?","l":"s:j-midi","r":["je me repose","s:j-repos"],"x":[["je prends mon petit-déjeuner","s:j-ptitdej"],["je me réveille","s:j-reveil"]]}
 ] },
 'K-072': { items: [
  {"q":"« Aujourd’hui, c’est mardi. Hier, c’était lundi. » Est-⁠ce juste ?","s":"pouce","r":0},
  {"q":"« Aujourd’hui, c’est jeudi. Demain, ce sera vendredi. » Est-⁠ce juste ?","s":"pouce","r":0},
  {"q":"« Aujourd’hui, c’est vendredi. Demain, ce sera samedi. » Est-⁠ce juste ?","s":"pouce","r":0},
  {"q":"« Hier, c’était mercredi. Aujourd’hui, c’est jeudi. » Est-⁠ce juste ?","s":"pouce","r":0},
  {"q":"« Juste après dimanche vient lundi. » Est-⁠ce juste ?","s":"pouce","r":0},
  {"q":"« Juste après mercredi vient jeudi. » Est-⁠ce juste ?","s":"pouce","r":0},
  {"q":"« Juste après jeudi vient samedi. » Est-⁠ce juste ?","s":"pouce","r":1},
  {"q":"« Aujourd’hui, c’est lundi. Hier, c’était mardi. » Est-⁠ce juste ?","s":"pouce","r":1},
  {"q":"« Aujourd’hui, c’est jeudi. Demain, ce sera mercredi. » Est-⁠ce juste ?","s":"pouce","r":1},
  {"q":"« Aujourd’hui, c’est mardi. Demain, ce sera dimanche. » Est-⁠ce juste ?","s":"pouce","r":1},
  {"q":"« Hier, c’était jeudi. Aujourd’hui, c’est mercredi. » Est-⁠ce juste ?","s":"pouce","r":1},
  {"q":"« Juste après samedi vient lundi. » Est-⁠ce juste ?","s":"pouce","r":1}
 ] },
 'K-872': { items: [
  {"q":"Malo saute partout : sa mamie arrive ! Que ressent-⁠il ?","r":["la joie","o:vis#joie"],"x":[["la colère","o:vis#colere"],["la peur","o:vis#peur"],["la tristesse","o:vis#triste"]]},
  {"q":"Awa tremble. Il y a un gros bruit dans le noir. Que ressent-⁠elle ?","r":["la peur","o:vis#peur"],"x":[["la joie","o:vis#joie"],["la colère","o:vis#colere"],["l’ennui","o:vis#ennui"]]},
  {"q":"Noé tape du pied et devient tout rouge. On a pris son vélo. Que ressent-⁠il ?","r":["la colère","o:vis#colere"],"x":[["la joie","o:vis#joie"],["la fatigue","o:vis#fatigue"],["la timidité","o:vis#timide"]]},
  {"q":"Léa pleure. Son poisson est mort. Que ressent-⁠elle ?","r":["la tristesse","o:vis#triste"],"x":[["la joie","o:vis#joie"],["la surprise","o:vis#surprise"],["la timidité","o:vis#timide"]]},
  {"q":"Karim bâille et ferme les yeux. Que ressent-⁠il ?","r":["la fatigue","o:vis#fatigue"],"x":[["la colère","o:vis#colere"],["la peur","o:vis#peur"],["la joie","o:vis#joie"]]},
  {"q":"Jeanne ouvre une boîte : hop, un petit clown en sort ! « Oh ! » Que ressent-⁠elle ?","r":["la surprise","o:vis#surprise"],"x":[["l’ennui","o:vis#ennui"],["la fatigue","o:vis#fatigue"],["la tristesse","o:vis#triste"]]},
  {"q":"Inès a gagné un tour de poney. Elle rit et tape dans ses mains. Que ressent-⁠elle ?","r":["la joie","o:vis#joie"],"x":[["la tristesse","o:vis#triste"],["la fatigue","o:vis#fatigue"]]},
  {"q":"Karim a renversé la tour de Malo exprès. Malo crie et serre les poings. Que ressent Malo ?","r":["la colère","o:vis#colere"],"x":[["la joie","o:vis#joie"],["la fatigue","o:vis#fatigue"]]},
  {"q":"Le doudou de Léa est perdu. Elle a des larmes dans les yeux. Que ressent-⁠elle ?","r":["la tristesse","o:vis#triste"],"x":[["la joie","o:vis#joie"],["la fatigue","o:vis#fatigue"]]},
  {"q":"Noé marche derrière sa mamie : un gros chien aboie. Il se cache et tremble. Que ressent-⁠il ?","r":["la peur","o:vis#peur"],"x":[["la joie","o:vis#joie"],["la fatigue","o:vis#fatigue"]]}
 ] },
 'K-708': { items: [
  {"q":"Karim respire lentement, une main sur le ventre. Est-⁠ce que cela aide à se calmer ?","l":"s:andas#5","s":"pouce","r":0},
  {"q":"Awa s’installe dans le coin calme avec un livre. Est-⁠ce que cela aide à se calmer ?","l":"s:lashorna#3","s":"pouce","r":0},
  {"q":"Noé va voir un adulte et demande un câlin. Est-⁠ce que cela aide à se calmer ?","l":"s:kram#0","s":"pouce","r":0},
  {"q":"Léa boit un peu d’eau. Est-⁠ce que cela aide à se calmer ?","l":"s:vatten#4","s":"pouce","r":0},
  {"q":"Malo fait quelques pas dehors. Est-⁠ce que cela aide à se calmer ?","l":"s:gaut#7","s":"pouce","r":0},
  {"q":"Jeanne compte jusqu’à cinq. Est-⁠ce que cela aide à se calmer ?","l":"s:rakna#2","s":"pouce","r":0},
  {"q":"Un enfant tape un camarade. Est-⁠ce que cela aide à se calmer ?","l":"s:slar#2","s":"pouce","r":1},
  {"q":"Un enfant lance un cube. Est-⁠ce que cela aide à se calmer ?","l":"s:kastar#3","s":"pouce","r":1},
  {"q":"Un enfant détruit la tour d’un autre. Est-⁠ce que cela aide à se calmer ?","l":"s:river#4","s":"pouce","r":1},
  {"q":"Un enfant pousse celui qui est devant lui. Est-⁠ce que cela aide à se calmer ?","l":"s:knuffar#5","s":"pouce","r":1}
 ] },
 'K-807': { items: [
  {"q":"Awa dit bonjour et fait un signe de la main. Est-⁠ce une bonne façon de jouer avec les autres ?","l":"s:hej#3","s":"pouce","r":0},
  {"q":"Malo demande : « Je peux jouer avec vous ? » Est-⁠ce une bonne façon de jouer avec les autres ?","l":"s:fraga#7","s":"pouce","r":0},
  {"q":"Trois enfants font une place à Jeanne. Est-⁠ce une bonne façon de jouer avec les autres ?","l":"s:bjuder#2","s":"pouce","r":0},
  {"q":"Karim propose : « J’ai un ballon. Tu veux jouer ? » Est-⁠ce une bonne façon de jouer avec les autres ?","l":"s:montrejouet#5","s":"pouce","r":0},
  {"q":"Les enfants jouent tous ensemble. Est-⁠ce une bonne façon de jouer avec les autres ?","l":"s:leker#4","s":"pouce","r":0},
  {"q":"Un enfant prend la petite voiture d’un autre sans demander. Est-⁠ce une bonne façon de jouer avec les autres ?","l":"s:arrache#6","s":"pouce","r":1},
  {"q":"Trois enfants tournent le dos à celui qui arrive. Est-⁠ce une bonne façon de jouer avec les autres ?","l":"s:stangerute#7","s":"pouce","r":1},
  {"q":"Un enfant pousse pour entrer dans le jeu. Est-⁠ce une bonne façon de jouer avec les autres ?","l":"s:knuffar#0","s":"pouce","r":1},
  {"q":"Deux enfants rient de celui qui est tout seul. Est-⁠ce une bonne façon de jouer avec les autres ?","l":"s:skrattar#1","s":"pouce","r":1}
 ] },
 'K-709': { items: [
  {"q":"« Bravo, tu as réussi ! » Ces mots font-⁠ils du bien ou blessent-⁠ils ?","s":"coeurs","r":0},
  {"q":"« Tu veux jouer avec moi ? » Ces mots font-⁠ils du bien ou blessent-⁠ils ?","s":"coeurs","r":0},
  {"q":"« Merci pour ton aide. » Ces mots font-⁠ils du bien ou blessent-⁠ils ?","s":"coeurs","r":0},
  {"q":"« Tu peux recommencer, je t’attends. » Ces mots font-⁠ils du bien ou blessent-⁠ils ?","s":"coeurs","r":0},
  {"q":"« J’aime bien ton dessin. » Ces mots font-⁠ils du bien ou blessent-⁠ils ?","s":"coeurs","r":0},
  {"q":"« Tu es triste ? Viens t’asseoir près de moi. » Ces mots font-⁠ils du bien ou blessent-⁠ils ?","s":"coeurs","r":0},
  {"q":"« Tu es nul ! » Ces mots font-⁠ils du bien ou blessent-⁠ils ?","s":"coeurs","r":1},
  {"q":"« Tu ne joues pas avec nous ! » Ces mots font-⁠ils du bien ou blessent-⁠ils ?","s":"coeurs","r":1},
  {"q":"« Ton dessin est moche. » Ces mots font-⁠ils du bien ou blessent-⁠ils ?","s":"coeurs","r":1},
  {"q":"« Bébé ! Tu pleures ! » Ces mots font-⁠ils du bien ou blessent-⁠ils ?","s":"coeurs","r":1},
  {"q":"« Va-⁠t’en, on ne t’aime pas. » Ces mots font-⁠ils du bien ou blessent-⁠ils ?","s":"coeurs","r":1},
  {"q":"« Tu cours comme une limace ! » Ces mots font-⁠ils du bien ou blessent-⁠ils ?","s":"coeurs","r":1}
 ] },
 'K-089': { items: [
  {"q":"Mets-toi derrière l’enfant. Le ballon est-⁠il à sa gauche ou à sa droite ?","l":"s:cote-ballon-g#0","s":"gd","r":0},
  {"q":"Mets-toi derrière l’enfant. Le chat est-⁠il à sa gauche ou à sa droite ?","l":"s:cote-chat-d#1","s":"gd","r":1},
  {"q":"Mets-toi derrière l’enfant. Le vélo est-⁠il à sa gauche ou à sa droite ?","l":"s:cote-velo-g#2","s":"gd","r":0},
  {"q":"Mets-toi derrière l’enfant. L’arrosoir est-⁠il à sa gauche ou à sa droite ?","l":"s:cote-arrosoir-d#3","s":"gd","r":1},
  {"q":"Mets-toi derrière l’enfant. Le tambour est-⁠il à sa gauche ou à sa droite ?","l":"s:cote-tambour-g#4","s":"gd","r":0},
  {"q":"Mets-toi derrière l’enfant. Le parapluie est-⁠il à sa gauche ou à sa droite ?","l":"s:cote-parapluie-d#5","s":"gd","r":1},
  {"q":"Mets-toi derrière l’enfant. Le chien est-⁠il à sa gauche ou à sa droite ?","l":"s:cote-chien-g#6","s":"gd","r":0},
  {"q":"Mets-toi derrière l’enfant. Le livre est-⁠il à sa gauche ou à sa droite ?","l":"s:cote-livre-d#7","s":"gd","r":1},
  {"q":"Mets-toi derrière l’enfant. La poule est-⁠elle à sa gauche ou à sa droite ?","l":"s:cote-poule-g#0","s":"gd","r":0},
  {"q":"Mets-toi derrière l’enfant. Le seau est-⁠il à sa gauche ou à sa droite ?","l":"s:cote-seau-d#1","s":"gd","r":1}
 ] },
 'K-794': { items: [
  {"q":"Le lit : comment le voit-⁠on de dessus ?","l":"o:cote#lit","r":["le lit vu de dessus","o:dessus#lit"],"x":[["la table vue de dessus","o:dessus#table"],["l’armoire vue de dessus","o:dessus#armoire"],["la chaise vue de dessus","o:dessus#chaise"],["la lampe vue de dessus","o:dessus#lampe"],["le coffre à jouets vu de dessus","o:dessus#coffre"],["la plante vue de dessus","o:dessus#plante"]]},
  {"q":"La table : comment la voit-⁠on de dessus ?","l":"o:cote#table","r":["la table vue de dessus","o:dessus#table"],"x":[["le lit vu de dessus","o:dessus#lit"],["le tapis vu de dessus","o:dessus#tapis"],["la chaise vue de dessus","o:dessus#chaise"],["la lampe vue de dessus","o:dessus#lampe"],["la plante vue de dessus","o:dessus#plante"]]},
  {"q":"L’armoire : comment la voit-⁠on de dessus ?","l":"o:cote#armoire","r":["l’armoire vue de dessus","o:dessus#armoire"],"x":[["le lit vu de dessus","o:dessus#lit"],["le tapis vu de dessus","o:dessus#tapis"],["la chaise vue de dessus","o:dessus#chaise"],["la lampe vue de dessus","o:dessus#lampe"],["la plante vue de dessus","o:dessus#plante"]]},
  {"q":"Le tapis : comment le voit-⁠on de dessus ?","l":"o:cote#tapis","r":["le tapis vu de dessus","o:dessus#tapis"],"x":[["la table vue de dessus","o:dessus#table"],["l’armoire vue de dessus","o:dessus#armoire"],["la chaise vue de dessus","o:dessus#chaise"],["la lampe vue de dessus","o:dessus#lampe"],["le coffre à jouets vu de dessus","o:dessus#coffre"],["la plante vue de dessus","o:dessus#plante"]]},
  {"q":"La chaise : comment la voit-⁠on de dessus ?","l":"o:cote#chaise","r":["la chaise vue de dessus","o:dessus#chaise"],"x":[["le lit vu de dessus","o:dessus#lit"],["la table vue de dessus","o:dessus#table"],["l’armoire vue de dessus","o:dessus#armoire"],["le tapis vu de dessus","o:dessus#tapis"],["la lampe vue de dessus","o:dessus#lampe"],["le coffre à jouets vu de dessus","o:dessus#coffre"],["la plante vue de dessus","o:dessus#plante"]]},
  {"q":"La lampe : comment la voit-⁠on de dessus ?","l":"o:cote#lampe","r":["la lampe vue de dessus","o:dessus#lampe"],"x":[["le lit vu de dessus","o:dessus#lit"],["la table vue de dessus","o:dessus#table"],["l’armoire vue de dessus","o:dessus#armoire"],["le tapis vu de dessus","o:dessus#tapis"],["la chaise vue de dessus","o:dessus#chaise"],["le coffre à jouets vu de dessus","o:dessus#coffre"]]},
  {"q":"Le coffre à jouets : comment le voit-⁠on de dessus ?","l":"o:cote#coffre","r":["le coffre à jouets vu de dessus","o:dessus#coffre"],"x":[["le lit vu de dessus","o:dessus#lit"],["le tapis vu de dessus","o:dessus#tapis"],["la chaise vue de dessus","o:dessus#chaise"],["la lampe vue de dessus","o:dessus#lampe"],["la plante vue de dessus","o:dessus#plante"]]},
  {"q":"La plante : comment la voit-⁠on de dessus ?","l":"o:cote#plante","r":["la plante vue de dessus","o:dessus#plante"],"x":[["le lit vu de dessus","o:dessus#lit"],["la table vue de dessus","o:dessus#table"],["l’armoire vue de dessus","o:dessus#armoire"],["le tapis vu de dessus","o:dessus#tapis"],["la chaise vue de dessus","o:dessus#chaise"],["le coffre à jouets vu de dessus","o:dessus#coffre"]]}
 ] },
 'K-090': { cols: 1, items: [
  {"q":"Qui passe sous la barre ?","r":["passer sous la barre","s:pm-barre#0"],"x":[["sauter par-dessus la haie","s:pm-haie#2"],["marcher sur le banc","s:pm-banc#3"]]},
  {"q":"Qui est dans le tunnel ?","r":["passer dans le tunnel","s:pm-tunnel#1"],"x":[["passer sous la barre","s:pm-barre#3"],["sauter dans le cerceau","s:pm-cerceaux#4"]]},
  {"q":"Qui marche sur le banc ?","r":["marcher sur le banc","s:pm-banc#2"],"x":[["passer dans le tunnel","s:pm-tunnel#4"],["tourner autour du plot","s:pm-plots#5"]]},
  {"q":"Qui saute par-dessus la haie ?","r":["sauter par-dessus la haie","s:pm-haie#3"],"x":[["passer sous la barre","s:pm-barre#5"],["passer entre les briques","s:pm-briques#6"]]},
  {"q":"Qui tourne autour du plot ?","r":["tourner autour du plot","s:pm-plots#4"],"x":[["rouler sur le tapis","s:pm-tapis#6"],["marcher sur le banc","s:pm-banc#7"]]},
  {"q":"Qui passe entre les deux briques ?","r":["passer entre les briques","s:pm-briques#5"],"x":[["passer sous la barre","s:pm-barre#7"],["sauter par-dessus la haie","s:pm-haie#0"]]},
  {"q":"Qui roule sur le tapis ?","r":["rouler sur le tapis","s:pm-tapis#6"],"x":[["tourner autour du plot","s:pm-plots#0"],["passer dans le tunnel","s:pm-tunnel#1"]]},
  {"q":"Qui saute dans les cerceaux ?","r":["sauter dans le cerceau","s:pm-cerceaux#7"],"x":[["tourner autour du plot","s:pm-plots#1"],["passer entre les briques","s:pm-briques#2"]]}
 ] },
 'K-958': { items: [
  {"q":"L’abeille va à la fleur, case par case. Quelles flèches suit-⁠elle ?","l":"g:0.2.2.1","r":["2 à droite, 1 en haut","w:RRU"],"x":[["1 à droite, 2 en haut","w:RUU"],["2 à gauche, 1 en haut","w:LLU"]]},
  {"q":"L’abeille va à la fleur, case par case. Quelles flèches suit-⁠elle ?","l":"g:0.0.2.1","r":["2 à droite, 1 en bas","w:RRD"],"x":[["1 à droite, 2 en bas","w:RDD"],["2 à gauche, 1 en bas","w:LLD"]]},
  {"q":"L’abeille va à la fleur, case par case. Quelles flèches suit-⁠elle ?","l":"g:3.2.2.0","r":["1 à gauche, 2 en haut","w:LUU"],"x":[["1 à droite, 2 en haut","w:RUU"],["2 à gauche, 1 en haut","w:LLU"]]},
  {"q":"L’abeille va à la fleur, case par case. Quelles flèches suit-⁠elle ?","l":"g:3.0.1.1","r":["2 à gauche, 1 en bas","w:LLD"],"x":[["2 à droite, 1 en bas","w:RRD"],["1 à gauche, 2 en bas","w:LDD"]]},
  {"q":"L’abeille va à la fleur, case par case. Quelles flèches suit-⁠elle ?","l":"g:0.1.3.1","r":["3 à droite","w:RRR"],"x":[["3 à gauche","w:LLL"],["2 à droite, 1 en bas","w:RRD"]]},
  {"q":"L’abeille va à la fleur, case par case. Quelles flèches suit-⁠elle ?","l":"g:1.2.2.0","r":["2 en haut, 1 à droite","w:UUR"],"x":[["2 en haut, 1 à gauche","w:UUL"],["2 en bas, 1 à droite","w:DDR"]]},
  {"q":"L’abeille va à la fleur, case par case. Quelles flèches suit-⁠elle ?","l":"g:3.1.1.0","r":["2 à gauche, 1 en haut","w:LLU"],"x":[["2 à gauche, 1 en bas","w:LLD"],["2 à droite, 1 en haut","w:RRU"]]},
  {"q":"L’abeille va à la fleur, case par case. Quelles flèches suit-⁠elle ?","l":"g:2.0.1.2","r":["2 en bas, 1 à gauche","w:DDL"],"x":[["2 en bas, 1 à droite","w:DDR"],["2 en haut, 1 à gauche","w:UUL"]]},
  {"q":"L’abeille va à la fleur, case par case. Quelles flèches suit-⁠elle ?","l":"g:1.0.3.1","r":["1 en bas, 2 à droite","w:DRR"],"x":[["1 en bas, 2 à gauche","w:DLL"],["2 en bas, 1 à droite","w:DDR"]]},
  {"q":"L’abeille va à la fleur, case par case. Quelles flèches suit-⁠elle ?","l":"g:0.2.2.1","r":["1 en haut, 2 à droite","w:URR"],"x":[["1 en bas, 2 à droite","w:DRR"],["2 en haut, 1 à droite","w:UUR"]]}
 ] },
 'K-322': { cols: 1, items: [
  {"q":"Les feuilles deviennent orange et tombent. Quelle saison est-⁠ce ?","r":["l’automne","s:automne#0"],"x":[["l’hiver","s:hiver#1"],["le printemps","s:printemps#2"],["l’été","s:ete#3"]]},
  {"q":"On fait un bonhomme de neige. Quelle saison est-⁠ce ?","r":["l’hiver","s:hiver#1"],"x":[["l’automne","s:automne#2"],["le printemps","s:printemps#3"],["l’été","s:ete#4"]]},
  {"q":"Les arbres fruitiers sont tout en fleurs. Quelle saison est-⁠ce ?","r":["le printemps","s:printemps#2"],"x":[["l’automne","s:automne#3"],["l’hiver","s:hiver#4"],["l’été","s:ete#5"]]},
  {"q":"Ce sont les grandes vacances, il fait très chaud. Quelle saison est-⁠ce ?","r":["l’été","s:ete#3"],"x":[["l’automne","s:automne#4"],["l’hiver","s:hiver#5"],["le printemps","s:printemps#6"]]},
  {"q":"On ramasse des marrons sous l’arbre. Quelle saison est-⁠ce ?","r":["l’automne","s:automne#4"],"x":[["l’hiver","s:hiver#5"],["le printemps","s:printemps#6"],["l’été","s:ete#7"]]},
  {"q":"Il gèle, et les arbres n’ont plus une seule feuille. Quelle saison est-⁠ce ?","r":["l’hiver","s:hiver#5"],"x":[["l’automne","s:automne#6"],["le printemps","s:printemps#7"],["l’été","s:ete#0"]]},
  {"q":"Les oiseaux construisent leur nid et les premières fleurs s’ouvrent. Quelle saison est-⁠ce ?","r":["le printemps","s:printemps#6"],"x":[["l’automne","s:automne#7"],["l’hiver","s:hiver#0"],["l’été","s:ete#1"]]},
  {"q":"L’arbre a toutes ses feuilles vertes et l’on se baigne dehors. Quelle saison est-⁠ce ?","r":["l’été","s:ete#7"],"x":[["l’automne","s:automne#0"],["l’hiver","s:hiver#1"],["le printemps","s:printemps#2"]]}
 ] },
 'K-339': { set: 1, items: [
  {"q":"Quelle saison vient juste après l’hiver ?","r":["le printemps","t:marronnier-printemps"],"x":[["l’automne","t:marronnier-automne"],["l’hiver","t:marronnier-hiver"],["l’été","t:marronnier-ete"]]},
  {"q":"Quelle saison vient juste après le printemps ?","r":["l’été","t:marronnier-ete"],"x":[["l’automne","t:marronnier-automne"],["l’hiver","t:marronnier-hiver"],["le printemps","t:marronnier-printemps"]]},
  {"q":"Quelle saison vient juste après l’été ?","r":["l’automne","t:marronnier-automne"],"x":[["l’hiver","t:marronnier-hiver"],["le printemps","t:marronnier-printemps"],["l’été","t:marronnier-ete"]]},
  {"q":"Quelle saison vient juste après l’automne ?","r":["l’hiver","t:marronnier-hiver"],"x":[["l’automne","t:marronnier-automne"],["le printemps","t:marronnier-printemps"],["l’été","t:marronnier-ete"]]},
  {"q":"Quelle saison vient juste avant le printemps ?","r":["l’hiver","t:marronnier-hiver"],"x":[["l’automne","t:marronnier-automne"],["le printemps","t:marronnier-printemps"],["l’été","t:marronnier-ete"]]},
  {"q":"Quelle saison vient juste avant l’été ?","r":["le printemps","t:marronnier-printemps"],"x":[["l’automne","t:marronnier-automne"],["l’hiver","t:marronnier-hiver"],["l’été","t:marronnier-ete"]]},
  {"q":"Quelle saison vient juste avant l’automne ?","r":["l’été","t:marronnier-ete"],"x":[["l’automne","t:marronnier-automne"],["l’hiver","t:marronnier-hiver"],["le printemps","t:marronnier-printemps"]]},
  {"q":"Quelle saison vient juste avant l’hiver ?","r":["l’automne","t:marronnier-automne"],"x":[["l’hiver","t:marronnier-hiver"],["le printemps","t:marronnier-printemps"],["l’été","t:marronnier-ete"]]}
 ] },
 'K-364': { set: 1, items: [
  {"q":"On ouvre le parapluie. Quel temps fait-⁠il ?","r":["la pluie","weather/rainy"],"x":[["le soleil","weather/sunny"],["la neige","weather/snowflake"]]},
  {"q":"Un éclair, puis un grand « boum ! ». Quel temps fait-⁠il ?","r":["l’orage","weather/thunderstorm"],"x":[["le soleil","weather/sunny"],["la neige","weather/snowflake"]]},
  {"q":"Le ciel est bleu, on met des lunettes sombres. Quel temps fait-⁠il ?","r":["le soleil","weather/sunny"],"x":[["les nuages","weather/cloudy"],["la pluie","weather/rainy"]]},
  {"q":"La cour est toute blanche ce matin. Qu’est-⁠ce qui est tombé ?","r":["la neige","weather/snowflake"],"x":[["la pluie","weather/rainy"],["l’orage","weather/thunderstorm"]]},
  {"q":"Le ciel est tout gris, mais rien ne tombe. Que voit-⁠on ?","r":["les nuages","weather/cloudy"],"x":[["le soleil","weather/sunny"],["la neige","weather/snowflake"]]},
  {"q":"Le soleil brille pendant qu’il pleut. Que voit-⁠on dans le ciel ?","r":["l’arc-en-ciel","weather/rainbow"],"x":[["la neige","weather/snowflake"],["l’orage","weather/thunderstorm"]]},
  {"q":"Les feuilles volent, le chapeau de papi s’envole. Quel temps fait-⁠il ?","r":["le vent","o:ico-vent#2"],"x":[["le soleil","weather/sunny"],["les nuages","weather/cloudy"]]},
  {"q":"Les flaques se remplissent, on met les bottes. Quel temps fait-⁠il ?","r":["la pluie","weather/rainy"],"x":[["le soleil","weather/sunny"],["le vent","o:ico-vent#2"]]}
 ] },
 'K-092': { items: [
  {"q":"Qu’est-⁠ce qui vient tout au début de l’année d’école ?","r":["la rentrée","accessories/backpack"],"x":[["la galette","su/galette-des-rois"],["la kermesse","s:fr-kermesse"]]},
  {"q":"Qu’est-⁠ce qui vient tout à la fin de l’année d’école ?","r":["la kermesse","s:fr-kermesse"],"x":[["la galette","su/galette-des-rois"],["la rentrée","accessories/backpack"]]},
  {"q":"Que mange-⁠t-⁠on en janvier, après les vacances de Noël ?","r":["la galette","su/galette-des-rois"],"x":[["la rentrée","accessories/backpack"],["la kermesse","s:fr-kermesse"]]},
  {"q":"On se déguise, au mois de février ou de mars. Quelle image est-⁠ce ?","r":["le carnaval","s:fr-carnaval"],"x":[["la galette","su/galette-des-rois"],["la rentrée","accessories/backpack"]]},
  {"q":"Qu’est-⁠ce qui se passe avant la galette ?","r":["les feuilles tombent","t:marronnier-automne"],"x":[["le carnaval","s:fr-carnaval"],["la kermesse","s:fr-kermesse"]]},
  {"q":"Qu’est-⁠ce qui se passe après le carnaval ?","r":["la kermesse","s:fr-kermesse"],"x":[["la rentrée","accessories/backpack"],["la galette","su/galette-des-rois"]]},
  {"q":"Que fait-⁠on à la Chandeleur, au début du mois de février ?","r":["les crêpes","o:fr-crepes"],"x":[["la rentrée","accessories/backpack"],["la kermesse","s:fr-kermesse"]]},
  {"q":"Que fait-⁠on dans le jardin quand le printemps revient ?","r":["les semis","o:sachetgraines"],"x":[["les feuilles tombent","t:marronnier-automne"],["la galette","su/galette-des-rois"]]}
 ] },
 'K-093': { items: [
  {"q":"Karim part à l’école. Qu’avait-⁠il déjà fait avant ?","l":"s:h-ecole4","r":["il s’est habillé","s:h-ecole2"],"x":[["il a fait du tricycle","s:act-tricycle#5"],["il a fait un bonhomme de neige","s:hiver#5"],["il a joué à la plage","s:plage"]]},
  {"q":"La compote est dans le bol. Qu’avait-⁠on déjà fait avant ?","l":"o:h-compote4","r":["on a coupé les pommes","o:h-compote2"],"x":[["on a planté des radis","o:o2"],["on a fait des cubes","o:caissecubes#vrac"],["on a coupé la baguette","o:baguettecoupee"]]},
  {"q":"Le bouquet est sur la table. Qu’avait-⁠on déjà fait avant ?","l":"o:h-bouquet4","r":["on a versé l’eau","o:h-bouquet2"],"x":[["on a coupé la baguette","o:baguettecoupee"],["on a balayé","o:balaiseau"],["on a planté des radis","o:o2"]]},
  {"q":"La lettre est dans la boîte. Qu’avait-⁠on déjà fait avant ?","l":"o:h-lettre4","r":["on a glissé le dessin dans l’enveloppe","o:h-lettre2"],"x":[["on a balayé","o:balaiseau"],["on a fait des cubes","o:caissecubes#vrac"],["on a planté des radis","o:o2"]]},
  {"q":"Karim est tout propre, en pyjama. Qu’avait-⁠il déjà fait avant ?","l":"s:h-bain4","r":["il s’est lavé","s:h-bain2"],"x":[["il a fait du tricycle","s:act-tricycle#5"],["il a joué à la plage","s:plage"],["il a fait un bonhomme de neige","s:hiver#5"]]},
  {"q":"Karim marche dans la rue avec son papi, son cartable sur le dos. Qu’avait-⁠il déjà fait avant ?","l":"s:rue-adulte","r":["il a mis ses chaussures","s:h-ecole3"],"x":[["il a fait un bonhomme de neige","s:hiver#5"],["il a fait du tricycle","s:act-tricycle#5"],["il a joué à la plage","s:plage"]]},
  {"q":"L’omelette est dans l’assiette. Qu’avait-⁠on déjà fait avant ?","l":"o:omelette","r":["on a cassé des œufs","o:oeufcasse"],"x":[["on a planté des radis","o:o2"],["on a fait des cubes","o:caissecubes#vrac"],["on a balayé","o:balaiseau"]]},
  {"q":"La part de gâteau est prête. Qu’avait-⁠on déjà fait avant ?","l":"o:gateau","r":["on a mélangé la pâte","s:sab-melange#3"],"x":[["on a balayé","o:balaiseau"],["on a planté des radis","o:o2"],["on a fait des cubes","o:caissecubes#vrac"]]}
 ] },
 'K-716': { items: [
  {"q":"Une lampe à pétrole. Autrefois ou aujourd’hui ?","l":"o:av-lampe","s":"temps","r":0},
  {"q":"Le lavoir et la planche à laver. Autrefois ou aujourd’hui ?","l":"o:av-lavoir","s":"temps","r":0},
  {"q":"Un téléphone à cadran. Autrefois ou aujourd’hui ?","l":"o:av-tel","s":"temps","r":0},
  {"q":"Un porte-plume et un encrier. Autrefois ou aujourd’hui ?","l":"o:av-plume","s":"temps","r":0},
  {"q":"Une charrette tirée par un cheval. Autrefois ou aujourd’hui ?","l":"o:av-charrette","s":"temps","r":0},
  {"q":"Une grosse radio en bois. Autrefois ou aujourd’hui ?","l":"o:av-radio","s":"temps","r":0},
  {"q":"Un train à vapeur. Autrefois ou aujourd’hui ?","l":"o:av-loco","s":"temps","r":0},
  {"q":"Un puits et son seau. Autrefois ou aujourd’hui ?","l":"o:av-puits","s":"temps","r":0},
  {"q":"Une lampe électrique. Autrefois ou aujourd’hui ?","l":"around the house/lamp","s":"temps","r":1},
  {"q":"Un lave-linge. Autrefois ou aujourd’hui ?","l":"around the house/washing_machine","s":"temps","r":1},
  {"q":"Un téléphone portable. Autrefois ou aujourd’hui ?","l":"o:au-tel","s":"temps","r":1},
  {"q":"Une camionnette. Autrefois ou aujourd’hui ?","l":"vehicles/van","s":"temps","r":1},
  {"q":"Un radiateur. Autrefois ou aujourd’hui ?","l":"o:au-radiateur","s":"temps","r":1},
  {"q":"Une tablette. Autrefois ou aujourd’hui ?","l":"classroom/tablet","s":"temps","r":1},
  {"q":"Une voiture télécommandée. Autrefois ou aujourd’hui ?","l":"o:voituretele","s":"temps","r":1},
  {"q":"Une enceinte. Autrefois ou aujourd’hui ?","l":"o:au-enceinte","s":"temps","r":1}
 ] },
 'K-095': { cols: 1, items: [
  {"q":"Qu’est-⁠ce qui est le plus loin dans le passé ?","r":["les dinosaures","s:lt-dino"],"x":[["le château fort","s:lt-chateau"],["grand-mère petite","s:lt-mamie"]]},
  {"q":"Qu’est-⁠ce qui est le plus loin dans le passé ?","r":["le château fort","s:lt-chateau"],"x":[["grand-mère petite","s:lt-mamie"],["moi, aujourd’hui","s:lt-moi"]]},
  {"q":"Qu’est-⁠ce qui est le plus loin dans le passé ?","r":["la grotte peinte","s:lt-grotte"],"x":[["le château fort","s:lt-chateau"],["moi, aujourd’hui","s:lt-moi"]]},
  {"q":"Qu’est-⁠ce qui est le plus loin dans le passé ?","r":["les dinosaures","s:lt-dino"],"x":[["la grotte peinte","s:lt-grotte"],["grand-mère petite","s:lt-mamie"]]},
  {"q":"Qu’est-⁠ce qui est le plus près d’aujourd’hui ?","r":["grand-mère petite","s:lt-mamie"],"x":[["les dinosaures","s:lt-dino"],["le château fort","s:lt-chateau"]]},
  {"q":"Qu’est-⁠ce qui est le plus près d’aujourd’hui ?","r":["le château fort","s:lt-chateau"],"x":[["les dinosaures","s:lt-dino"],["la grotte peinte","s:lt-grotte"]]},
  {"q":"Qu’est-⁠ce qui est le plus près d’aujourd’hui ?","r":["grand-mère petite","s:lt-mamie"],"x":[["la grotte peinte","s:lt-grotte"],["le château fort","s:lt-chateau"]]},
  {"q":"Que voit-⁠on aujourd’hui, de notre temps ?","r":["moi, aujourd’hui","s:lt-moi"],"x":[["grand-mère petite","s:lt-mamie"],["les dinosaures","s:lt-dino"]]}
 ] },
 'K-887': { items: [
  {"q":"Regarde leurs cheveux. Pareil ou différent ?","l":"s:paire-cheveuxp#0","s":"pareil","r":0},
  {"q":"Regarde leurs cheveux. Pareil ou différent ?","l":"s:paire-cheveuxd#1","s":"pareil","r":1},
  {"q":"Regarde leurs tee-shirts. Pareil ou différent ?","l":"s:paire-tshirtp#2","s":"pareil","r":0},
  {"q":"Regarde leurs tee-shirts. Pareil ou différent ?","l":"s:paire-tshirtd#3","s":"pareil","r":1},
  {"q":"Regarde leur taille. Pareil ou différent ?","l":"s:paire-taillep#4","s":"pareil","r":0},
  {"q":"Regarde leur taille. Pareil ou différent ?","l":"s:paire-tailled#5","s":"pareil","r":1},
  {"q":"Regarde leurs jouets. Pareil ou différent ?","l":"s:paire-jeup#0","s":"pareil","r":0},
  {"q":"Regarde leurs jouets. Pareil ou différent ?","l":"s:paire-jeud#1","s":"pareil","r":1},
  {"q":"Regarde la longueur de leurs cheveux. Pareil ou différent ?","l":"s:paire-longd#2","s":"pareil","r":1},
  {"q":"Compte leurs mains. Pareil ou différent ?","l":"s:paire-mainsp#3","s":"pareil","r":0}
 ] },
 'K-852': { items: [
  {"q":"Léa voit flou de loin. Qu’est-⁠ce qui peut l’aider ?","l":"s:af-voit#4","r":["des lunettes","o:lunettes"],"x":[["une rampe","o:af-rampe"],["un appareil auditif","o:af-appareil"],["un casque contre le bruit","o:af-casque"],["des images à montrer","o:af-images"],["une grosse prise pour le crayon","o:af-grip"]]},
  {"q":"Karim se déplace en fauteuil. Il y a une marche devant la porte. Qu’est-⁠ce qui peut l’aider ?","l":"s:af-marche#5","r":["une rampe","o:af-rampe"],"x":[["des lunettes","o:lunettes"],["un appareil auditif","o:af-appareil"],["un casque contre le bruit","o:af-casque"],["des images à montrer","o:af-images"],["une grosse prise pour le crayon","o:af-grip"]]},
  {"q":"Awa entend mal. Qu’est-⁠ce qui peut l’aider ?","l":"s:af-entend#3","r":["un appareil auditif","o:af-appareil"],"x":[["des lunettes","o:lunettes"],["une rampe","o:af-rampe"],["un casque contre le bruit","o:af-casque"],["des images à montrer","o:af-images"],["une grosse prise pour le crayon","o:af-grip"]]},
  {"q":"Le bruit de la cantine fait mal aux oreilles de Noé. Qu’est-⁠ce qui peut l’aider ?","l":"s:af-bruit#0","r":["un casque contre le bruit","o:af-casque"],"x":[["des lunettes","o:lunettes"],["une rampe","o:af-rampe"],["un appareil auditif","o:af-appareil"],["des images à montrer","o:af-images"],["une grosse prise pour le crayon","o:af-grip"]]},
  {"q":"Jeanne ne parle pas encore. Elle veut dire ce qu’elle choisit. Qu’est-⁠ce qui peut l’aider ?","l":"s:af-parle#2","r":["des images à montrer","o:af-images"],"x":[["des lunettes","o:lunettes"],["une rampe","o:af-rampe"],["un appareil auditif","o:af-appareil"],["un casque contre le bruit","o:af-casque"],["une grosse prise pour le crayon","o:af-grip"]]},
  {"q":"Malo tient mal son crayon : il glisse. Qu’est-⁠ce qui peut l’aider ?","l":"s:du-dessin#7","r":["une grosse prise pour le crayon","o:af-grip"],"x":[["des lunettes","o:lunettes"],["une rampe","o:af-rampe"],["un appareil auditif","o:af-appareil"],["un casque contre le bruit","o:af-casque"],["des images à montrer","o:af-images"]]}
 ] },
 'K-103': { items: [
  {"q":"Ce garçon joue à la poupée. « La poupée, c’est pour les garçons et pour les filles. » Est-⁠ce vrai ?","l":"s:docka","s":"pouce","r":0},
  {"q":"Cette fille joue au football. « Le football, c’est pour les filles et pour les garçons. » Est-⁠ce vrai ?","l":"s:fotboll","s":"pouce","r":0},
  {"q":"Ce garçon danse. « Tout le monde peut danser. » Est-⁠ce vrai ?","l":"s:dansar","s":"pouce","r":0},
  {"q":"Cette fille joue avec une pelleteuse. « Les camions, c’est pour tout le monde. » Est-⁠ce vrai ?","l":"s:gravmaskin","s":"pouce","r":0},
  {"q":"Ce garçon pleure. « Tout le monde peut pleurer. » Est-⁠ce vrai ?","l":"s:grater","s":"pouce","r":0},
  {"q":"Cette fille construit une grande tour. « Construire, c’est pour tous les enfants. » Est-⁠ce vrai ?","l":"s:bygga","s":"pouce","r":0},
  {"q":"Cet enfant porte du rose. « Le rose, c’est seulement pour les filles. » Est-⁠ce vrai ?","l":"s:rosa","s":"pouce","r":1},
  {"q":"Ce garçon a les cheveux longs. « Les garçons doivent avoir les cheveux courts. » Est-⁠ce vrai ?","l":"s:langthar","s":"pouce","r":1},
  {"q":"Une fille marque un but. « Le football, c’est seulement pour les garçons. » Est-⁠ce vrai ?","l":"s:fg-foot2","s":"pouce","r":1},
  {"q":"Un papa fait la cuisine. « La cuisine, c’est seulement pour les mamans. » Est-⁠ce vrai ?","l":"s:fg-cuisine","s":"pouce","r":1},
  {"q":"Une pompière tient la lance. « Seuls les hommes peuvent être pompiers. » Est-⁠ce vrai ?","l":"s:fg-pompier","s":"pouce","r":1},
  {"q":"« Les filles et les garçons respirent, mangent et dorment. » Est-⁠ce vrai ?","s":"pouce","r":0},
  {"q":"« Les filles et les garçons grandissent. » Est-⁠ce vrai ?","s":"pouce","r":0},
  {"q":"« Les filles et les garçons ont parfois peur. » Est-⁠ce vrai ?","s":"pouce","r":0},
  {"q":"« Une femme peut être directrice, maçonne ou pilote. » Est-⁠ce vrai ?","s":"pouce","r":0},
  {"q":"« Un homme peut être infirmier, danseur ou maître d’école. » Est-⁠ce vrai ?","s":"pouce","r":0},
  {"q":"« Les filles et les garçons ont le droit de dire non. » Est-⁠ce vrai ?","s":"pouce","r":0},
  {"q":"« Les garçons ne sont jamais tristes. » Est-⁠ce vrai ?","s":"pouce","r":1},
  {"q":"« Les filles ne savent pas courir vite. » Est-⁠ce vrai ?","s":"pouce","r":1},
  {"q":"« Seules les filles aident à ranger la maison. » Est-⁠ce vrai ?","s":"pouce","r":1},
  {"q":"« Une fille ne peut pas aimer les dinosaures. » Est-⁠ce vrai ?","s":"pouce","r":1},
  {"q":"« Un garçon ne peut pas être doux avec un bébé. » Est-⁠ce vrai ?","s":"pouce","r":1},
  {"q":"« Les filles sont toujours plus petites que les garçons. » Est-⁠ce vrai ?","s":"pouce","r":1}
 ] },
 'K-723': { items: [
  {"q":"Où achète-⁠t-⁠on du pain et des croissants ?","r":["la boulangerie","o:ville-boulangerie"],"x":[["la poste","o:ville-poste"],["la pharmacie","o:ville-pharmacie"]]},
  {"q":"Où porte-⁠t-⁠on un colis pour l’envoyer ?","r":["la poste","o:ville-poste"],"x":[["la boulangerie","o:ville-boulangerie"],["le parc","o:ville-parc"]]},
  {"q":"Où emprunte-⁠t-⁠on un livre ?","r":["la bibliothèque","o:ville-bibliotheque"],"x":[["la pharmacie","o:ville-pharmacie"],["la gare","o:ville-gare"]]},
  {"q":"Où va-⁠t-⁠on chercher des médicaments ?","r":["la pharmacie","o:ville-pharmacie"],"x":[["la boulangerie","o:ville-boulangerie"],["la bibliothèque","o:ville-bibliotheque"]]},
  {"q":"Où prend-⁠on le train ?","r":["la gare","o:ville-gare"],"x":[["la poste","o:ville-poste"],["le parc","o:ville-parc"]]},
  {"q":"Où le camion rouge et sa grande échelle attendent-⁠ils ?","r":["la caserne des pompiers","o:ville-pompiers"],"x":[["la mairie","o:ville-mairie"],["la gare","o:ville-gare"]]},
  {"q":"Où joue-⁠t-⁠on au toboggan ?","r":["le parc","o:ville-parc"],"x":[["la mairie","o:ville-mairie"],["la poste","o:ville-poste"]]},
  {"q":"Où trouve-⁠t-⁠on, dehors, des étals de fruits et de légumes ?","r":["le marché","o:ville-marche"],"x":[["la bibliothèque","o:ville-bibliotheque"],["la caserne des pompiers","o:ville-pompiers"]]},
  {"q":"Où se marie-⁠t-⁠on, et où trouve-⁠t-⁠on le maire ?","r":["la mairie","o:ville-mairie"],"x":[["la gare","o:ville-gare"],["la boulangerie","o:ville-boulangerie"]]}
 ] },
 'K-292': { items: [
  {"q":"Laquelle a le plus d’étages ?","r":["la grande tour","o:hab-tour"],"x":[["la ferme","o:hab-ferme"],["la maison avec un jardin","o:hab-pavillon"]]},
  {"q":"Laquelle flotte sur la rivière ?","r":["la péniche","o:hab-peniche"],"x":[["le chalet","o:hab-chalet"],["l’immeuble","o:hab-immeuble"]]},
  {"q":"Laquelle a des roues ?","r":["la caravane","o:hab-caravane"],"x":[["le phare","beach/lighthouse"],["la ferme","o:hab-ferme"]]},
  {"q":"Laquelle est en bois, avec un grand toit pour la neige ?","r":["le chalet","o:hab-chalet"],"x":[["la grande tour","o:hab-tour"],["la péniche","o:hab-peniche"]]},
  {"q":"Laquelle a une grange pour le foin et le tracteur ?","r":["la ferme","o:hab-ferme"],"x":[["l’immeuble","o:hab-immeuble"],["la caravane","o:hab-caravane"]]},
  {"q":"Laquelle guide les bateaux avec sa lumière ?","r":["le phare","beach/lighthouse"],"x":[["la maison avec un jardin","o:hab-pavillon"],["le chalet","o:hab-chalet"]]},
  {"q":"Laquelle a une barrière et un petit jardin autour ?","r":["la maison avec un jardin","o:hab-pavillon"],"x":[["la grande tour","o:hab-tour"],["la péniche","o:hab-peniche"]]},
  {"q":"Dans laquelle beaucoup de familles habitent-⁠elles les unes au-dessus des autres ?","r":["l’immeuble","o:hab-immeuble"],"x":[["le chalet","o:hab-chalet"],["la caravane","o:hab-caravane"]]}
 ] },
 'K-977': { items: [
  {"q":"Le bonhomme est vert. Malo traverse sur le passage piéton en tenant la main de sa maman. Est-⁠ce prudent ?","l":"s:tv-passagevert#7","s":"pouce","r":0},
  {"q":"Le bonhomme est rouge. Awa attend sur le trottoir avec son papi. Est-⁠ce prudent ?","l":"s:tv-attend#3","s":"pouce","r":0},
  {"q":"Karim marche avec son papi sur le trottoir, du côté des maisons. Est-⁠ce prudent ?","l":"s:tv-trottoir#5","s":"pouce","r":0},
  {"q":"Jeanne s’arrête au bord et regarde des deux côtés avec sa mamie. Est-⁠ce prudent ?","l":"s:tv-regarde#2","s":"pouce","r":0},
  {"q":"Le bonhomme est rouge. Un enfant est déjà sur la route. Est-⁠ce prudent ?","l":"s:tv-rougecourt#2","s":"pouce","r":1},
  {"q":"Un enfant surgit entre deux voitures garées. Est-⁠ce prudent ?","l":"s:tv-entrevoitures#3","s":"pouce","r":1},
  {"q":"Un enfant joue au ballon au bord de la route. Est-⁠ce prudent ?","l":"s:vag#4","s":"pouce","r":1},
  {"q":"Un grand traverse en regardant son téléphone. Est-⁠ce prudent ?","l":"s:tv-telephone","s":"pouce","r":1}
 ] },
 'K-803': { items: [
  {"q":"Noé fait du vélo avec un casque. Est-⁠ce la bonne façon de se protéger ?","l":"s:eq-casque#0","s":"pouce","r":0},
  {"q":"Awa est attachée sur son rehausseur. Est-⁠ce la bonne façon de se protéger ?","l":"s:eq-rehausseur#3","s":"pouce","r":0},
  {"q":"Le groupe marche dans la rue. Les enfants portent un gilet jaune. Est-⁠ce la bonne façon de se protéger ?","l":"s:eq-gilet#2","s":"pouce","r":0},
  {"q":"Léa fait de la trottinette avec un casque. Est-⁠ce la bonne façon de se protéger ?","l":"s:eq-trotcasque#4","s":"pouce","r":0},
  {"q":"Un enfant fait du vélo sans casque. Est-⁠ce la bonne façon de se protéger ?","l":"s:eq-sanscasque#5","s":"pouce","r":1},
  {"q":"Un enfant est debout dans la voiture, sans ceinture. Est-⁠ce la bonne façon de se protéger ?","l":"s:eq-debout#6","s":"pouce","r":1},
  {"q":"Un enfant est assis sur les genoux d’un adulte, à l’avant de la voiture. Est-⁠ce la bonne façon de se protéger ?","l":"s:eq-bras#7","s":"pouce","r":1},
  {"q":"Le casque est posé en arrière et n’est pas attaché. Est-⁠ce la bonne façon de se protéger ?","l":"s:eq-casquemal#0","s":"pouce","r":1}
 ] },
 'K-710': { items: [
  {"q":"Noé ouvre les bras et demande. Inès ouvre les bras : elle est d’accord. Sont-⁠ils d’accord tous les deux ?","l":"s:villja#0","s":"pouce","r":0},
  {"q":"Deux enfants se disent bonjour de la main. Sont-⁠ils d’accord tous les deux ?","l":"s:vinkja#1","s":"pouce","r":0},
  {"q":"Deux enfants se tapent dans la main, tous les deux contents. Sont-⁠ils d’accord tous les deux ?","l":"s:high#2","s":"pouce","r":0},
  {"q":"Deux amis se font un câlin. Tous les deux en ont envie. Sont-⁠ils d’accord tous les deux ?","l":"s:kramas#3","s":"pouce","r":0},
  {"q":"Un enfant veut un câlin. L’autre met les mains devant lui : il ne veut pas. Sont-⁠ils d’accord tous les deux ?","l":"s:villnej#1","s":"pouce","r":1},
  {"q":"Un enfant chatouille. L’autre ne rit plus : il veut que cela s’arrête. Sont-⁠ils d’accord tous les deux ?","l":"s:kittlanej#2","s":"pouce","r":1},
  {"q":"Un enfant touche les cheveux d’un autre enfant sans demander. Sont-⁠ils d’accord tous les deux ?","l":"s:haret#3","s":"pouce","r":1},
  {"q":"Un enfant serre l’autre, qui essaie de partir. Sont-⁠ils d’accord tous les deux ?","l":"s:brottas#4","s":"pouce","r":1}
 ] },
 'K-808': { items: [
  {"q":"Awa tend la main et dit : « Stop, je n’aime pas ça ! » Est-⁠ce que cela aide ?","l":"s:sagerstopp#3","s":"pouce","r":0},
  {"q":"Karim va s’asseoir près de celui qui pleure. Est-⁠ce que cela aide ?","l":"s:trostar#5","s":"pouce","r":0},
  {"q":"Léa raconte à la maîtresse ce qu’elle a vu. Est-⁠ce que cela aide ?","l":"s:berattar#4","s":"pouce","r":0},
  {"q":"Les enfants appellent celui qui est tout seul : « Viens ! » Est-⁠ce que cela aide ?","l":"s:bjuder#3","s":"pouce","r":0},
  {"q":"Malo se met à côté de celui que l’on embête. Est-⁠ce que cela aide ?","l":"s:star#7","s":"pouce","r":0},
  {"q":"Deux enfants rient de celui qui pleure. Est-⁠ce que cela aide ?","l":"s:skrattar#5","s":"pouce","r":1},
  {"q":"Un enfant prend le bonnet d’un autre et ne veut pas le rendre. Est-⁠ce que cela aide ?","l":"s:tarmossan#6","s":"pouce","r":1},
  {"q":"Des enfants tournent le dos à un camarade, encore aujourd’hui. Est-⁠ce que cela aide ?","l":"s:stangerute#7","s":"pouce","r":1},
  {"q":"Un enfant voit qu’on embête quelqu’un et ne fait rien. Est-⁠ce que cela aide ?","l":"s:tittarpa#0","s":"pouce","r":1}
 ] },
 'K-873': { items: [
  {"q":"Chacun son tour : le sablier dit quand on change. Est-⁠ce une solution pour les deux ?","l":"s:sol-tour#0","s":"pouce","r":0},
  {"q":"L’un pédale, l’autre est assis derrière sur le tricycle à deux places. Est-⁠ce une solution pour les deux ?","l":"s:sol-ensemble#1","s":"pouce","r":0},
  {"q":"Awa prend la trottinette pendant que l’autre enfant pédale sur le tricycle. Est-⁠ce une solution pour les deux ?","l":"s:sol-autre#3","s":"pouce","r":0},
  {"q":"Les deux enfants se parlent et cherchent une idée. Est-⁠ce une solution pour les deux ?","l":"s:sol-parle#3","s":"pouce","r":0},
  {"q":"Ils n’y arrivent pas seuls : ils demandent à la maîtresse. Est-⁠ce une solution pour les deux ?","l":"s:sol-adulte#4","s":"pouce","r":0},
  {"q":"Deux enfants tirent sur le même tricycle. Est-⁠ce une solution pour les deux ?","l":"s:sol-tire#1","s":"pouce","r":1},
  {"q":"Un enfant garde le tricycle et ne veut rien entendre. Est-⁠ce une solution pour les deux ?","l":"s:velogarde#2","s":"pouce","r":1},
  {"q":"Un enfant pousse l’autre pour avoir le tricycle. Est-⁠ce une solution pour les deux ?","l":"s:knuffar#3","s":"pouce","r":1},
  {"q":"Un enfant cache le tricycle derrière un buisson. Est-⁠ce une solution pour les deux ?","l":"s:sol-cache#4","s":"pouce","r":1}
 ] },
 'K-786': { items: [
  {"q":"Awa a très soif. Qu’est-⁠ce qui peut l’aider ?","l":"s:torstig#3","r":["un verre d’eau","o:verreeau"],"x":[["porter ensemble","o:ai-porter"],["un parapluie pour deux","o:ai-parapluie"],["aider à enfiler la manche","o:ai-manche"],["un adulte et un pansement","o:ai-pansement"],["une éponge","kitchen tools/sponge"]]},
  {"q":"Mamie porte deux sacs trop lourds. Qu’est-⁠ce qui peut l’aider ?","l":"s:tung","r":["porter ensemble","o:ai-porter"],"x":[["un parapluie pour deux","o:ai-parapluie"],["aider à enfiler la manche","o:ai-manche"],["un adulte et un pansement","o:ai-pansement"],["une éponge","kitchen tools/sponge"]]},
  {"q":"Karim est sous la pluie. Qu’est-⁠ce qui peut l’aider ?","l":"s:blot#5","r":["un parapluie pour deux","o:ai-parapluie"],"x":[["porter ensemble","o:ai-porter"],["aider à enfiler la manche","o:ai-manche"],["un adulte et un pansement","o:ai-pansement"],["une éponge","kitchen tools/sponge"]]},
  {"q":"Noé a oublié son goûter. Il a faim. Qu’est-⁠ce qui peut l’aider ?","l":"s:hungrig#0","r":["partager le goûter","o:ai-gouter"],"x":[["porter ensemble","o:ai-porter"],["un parapluie pour deux","o:ai-parapluie"],["aider à enfiler la manche","o:ai-manche"],["un adulte et un pansement","o:ai-pansement"],["une éponge","kitchen tools/sponge"]]},
  {"q":"Léa n’arrive pas à enfiler sa manche. Qu’est-⁠ce qui peut l’aider ?","l":"s:manchecoincee#4","r":["aider à enfiler la manche","o:ai-manche"],"x":[["porter ensemble","o:ai-porter"],["un parapluie pour deux","o:ai-parapluie"],["un adulte et un pansement","o:ai-pansement"],["une éponge","kitchen tools/sponge"]]},
  {"q":"Jeanne s’est écorché le genou. Qu’est-⁠ce qui peut l’aider ?","l":"s:genou#2","r":["un adulte et un pansement","o:ai-pansement"],"x":[["porter ensemble","o:ai-porter"],["un parapluie pour deux","o:ai-parapluie"],["aider à enfiler la manche","o:ai-manche"],["une éponge","kitchen tools/sponge"]]},
  {"q":"Malo a renversé son lait. Qu’est-⁠ce qui peut l’aider ?","l":"s:laitrenverse#7","r":["une éponge","kitchen tools/sponge"],"x":[["porter ensemble","o:ai-porter"],["un parapluie pour deux","o:ai-parapluie"],["aider à enfiler la manche","o:ai-manche"],["un adulte et un pansement","o:ai-pansement"]]},
  {"q":"Inès est toute seule et voudrait jouer. Qu’est-⁠ce qui peut l’aider ?","l":"s:ensam#1","r":["une place dans le jeu","o:ai-main"],"x":[["porter ensemble","o:ai-porter"],["un parapluie pour deux","o:ai-parapluie"],["aider à enfiler la manche","o:ai-manche"],["un adulte et un pansement","o:ai-pansement"],["une éponge","kitchen tools/sponge"]]}
 ] },
 'K-980': { items: [
  {"q":"Une maison. Est-⁠ce sur la terre ou dans la mer ?","l":"o:hab-pavillon","s":"terremer","r":0},
  {"q":"Une voiture. Est-⁠ce sur la terre ou dans la mer ?","l":"vehicles/car","s":"terremer","r":0},
  {"q":"Une vache. Est-⁠ce sur la terre ou dans la mer ?","l":"farm animals/cow","s":"terremer","r":0},
  {"q":"Un arbre. Est-⁠ce sur la terre ou dans la mer ?","l":"tree/oak","s":"terremer","r":0},
  {"q":"Un train. Est-⁠ce sur la terre ou dans la mer ?","l":"vehicles/train","s":"terremer","r":0},
  {"q":"Une baleine. Est-⁠ce sur la terre ou dans la mer ?","l":"animals/whale","s":"terremer","r":1},
  {"q":"Un poisson. Est-⁠ce sur la terre ou dans la mer ?","l":"animals/fish","s":"terremer","r":1},
  {"q":"Un dauphin. Est-⁠ce sur la terre ou dans la mer ?","l":"animals/dolphin","s":"terremer","r":1},
  {"q":"Une pieuvre. Est-⁠ce sur la terre ou dans la mer ?","l":"ocean life/octopus","s":"terremer","r":1},
  {"q":"Une étoile de mer. Est-⁠ce sur la terre ou dans la mer ?","l":"ocean life/starfish","s":"terremer","r":1}
 ] },
 'K-982': { cols: 1, items: [
  {"q":"Il y a du sable et de grandes vagues. Quel paysage est-⁠ce ?","r":["la mer","s:pays-mer"],"x":[["la montagne","s:pays-montagne"],["la campagne","s:pays-campagne"],["la ville","s:pays-ville"]],"k":"paysage-0"},
  {"q":"Les sommets sont blancs, même quand il fait chaud en bas. Quel paysage est-⁠ce ?","r":["la montagne","s:pays-montagne"],"x":[["la mer","s:pays-mer"],["la campagne","s:pays-campagne"],["la ville","s:pays-ville"]],"k":"paysage-1"},
  {"q":"Il y a des champs, des vaches et une ferme. Quel paysage est-⁠ce ?","r":["la campagne","s:pays-campagne"],"x":[["la mer","s:pays-mer"],["la montagne","s:pays-montagne"],["la ville","s:pays-ville"]],"k":"paysage-2"},
  {"q":"Il y a beaucoup d’immeubles, de rues et de magasins. Quel paysage est-⁠ce ?","r":["la ville","s:pays-ville"],"x":[["la mer","s:pays-mer"],["la montagne","s:pays-montagne"],["la campagne","s:pays-campagne"]],"k":"paysage-3"},
  {"q":"Des bateaux passent au loin et un phare s’allume le soir. Quel paysage est-⁠ce ?","r":["la mer","s:pays-mer"],"x":[["la montagne","s:pays-montagne"],["la campagne","s:pays-campagne"],["la ville","s:pays-ville"]],"k":"paysage-0"},
  {"q":"On monte, on monte… et on redescend à skis. Quel paysage est-⁠ce ?","r":["la montagne","s:pays-montagne"],"x":[["la mer","s:pays-mer"],["la campagne","s:pays-campagne"],["la ville","s:pays-ville"]],"k":"paysage-1"},
  {"q":"Le tracteur fait les foins. Quel paysage est-⁠ce ?","r":["la campagne","s:pays-campagne"],"x":[["la mer","s:pays-mer"],["la montagne","s:pays-montagne"],["la ville","s:pays-ville"]],"k":"paysage-2"},
  {"q":"Le métro roule sous la terre. Quel paysage est-⁠ce ?","r":["la ville","s:pays-ville"],"x":[["la mer","s:pays-mer"],["la montagne","s:pays-montagne"],["la campagne","s:pays-campagne"]],"k":"paysage-3"}
 ] },
 'K-724': { items: [
  {"q":"Un ours blanc. La banquise, le désert ou la forêt tropicale ?","l":"zoo animals/polar_bear","s":"regions","r":0},
  {"q":"Un phoque. La banquise, le désert ou la forêt tropicale ?","l":"zoo animals/seal","s":"regions","r":0},
  {"q":"Un iceberg. La banquise, le désert ou la forêt tropicale ?","l":"o:iceberg","s":"regions","r":0},
  {"q":"Un dromadaire. La banquise, le désert ou la forêt tropicale ?","l":"o:dromadaire","s":"regions","r":1},
  {"q":"Un cactus. La banquise, le désert ou la forêt tropicale ?","l":"o:cactus","s":"regions","r":1},
  {"q":"Un fennec. La banquise, le désert ou la forêt tropicale ?","l":"o:fennec","s":"regions","r":1},
  {"q":"Un orang-outan. La banquise, le désert ou la forêt tropicale ?","l":"animals/orangutan","s":"regions","r":2},
  {"q":"Un perroquet. La banquise, le désert ou la forêt tropicale ?","l":"birds 2/parrot","s":"regions","r":2},
  {"q":"Un toucan. La banquise, le désert ou la forêt tropicale ?","l":"birds 2/toucan","s":"regions","r":2}
 ] },
 'K-210': { items: [
  {"q":"Un train. Avec cela, voyage-⁠t-⁠on sur terre, sur l’eau ou dans l’air ?","l":"vehicles/train","s":"transports","r":0},
  {"q":"Une voiture. Avec cela, voyage-⁠t-⁠on sur terre, sur l’eau ou dans l’air ?","l":"vehicles/car","s":"transports","r":0},
  {"q":"Un vélo. Avec cela, voyage-⁠t-⁠on sur terre, sur l’eau ou dans l’air ?","l":"vehicles/bicycle","s":"transports","r":0},
  {"q":"Un autobus. Avec cela, voyage-⁠t-⁠on sur terre, sur l’eau ou dans l’air ?","l":"vehicles/bus","s":"transports","r":0},
  {"q":"Un voilier. Avec cela, voyage-⁠t-⁠on sur terre, sur l’eau ou dans l’air ?","l":"vehicles/sailboat","s":"transports","r":1},
  {"q":"Un ferry. Avec cela, voyage-⁠t-⁠on sur terre, sur l’eau ou dans l’air ?","l":"vehicles/ferry","s":"transports","r":1},
  {"q":"Un canoë. Avec cela, voyage-⁠t-⁠on sur terre, sur l’eau ou dans l’air ?","l":"vehicles/canoe","s":"transports","r":1},
  {"q":"Un avion. Avec cela, voyage-⁠t-⁠on sur terre, sur l’eau ou dans l’air ?","l":"vehicles/airplane","s":"transports","r":2},
  {"q":"Un hélicoptère. Avec cela, voyage-⁠t-⁠on sur terre, sur l’eau ou dans l’air ?","l":"vehicles/helicopter","s":"transports","r":2},
  {"q":"Une montgolfière. Avec cela, voyage-⁠t-⁠on sur terre, sur l’eau ou dans l’air ?","l":"Things That Fly/hot_air_balloon","s":"transports","r":2}
 ] }
};
module.exports = { SIGNS, T };

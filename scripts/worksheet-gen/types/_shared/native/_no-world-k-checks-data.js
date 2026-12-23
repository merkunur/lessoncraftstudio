/** _no-world-k-checks-data.js: the cards of the looks of the last year of barnehage, nature and society (batch
 *  no-units-world-k, 2026-12-23). Most questions are those of the pages (types/_shared/native/_no-world-k-*.js), read by a native
 *  speaker. A, B: the two forms of the observation of the unit; yA, yB: the cards of an observation of the year. A card: q the question the adult
 *  reads aloud, l the picture asked about, r [word, picture] or the number of the sign, x two wrong pictures, at the place of the
 *  right one, s the row of signs. cols 1: wide cards. */
'use strict';
const SIGNS = {
 "tommel": [
  [
   "tommel opp",
   "thumb:1"
  ],
  [
   "tommel ned",
   "thumb:0"
  ]
 ],
 "K-745-2": [
  [
   "blad",
   "o:feuilles"
  ],
  [
   "noe med frø",
   "o:graines-arbre"
  ],
  [
   "noe annet",
   "o:trouvailles"
  ]
 ],
 "K-964-2": [
  [
   "under jorda",
   "o:sousterre"
  ],
  [
   "på en lav plante",
   "o:surplante"
  ],
  [
   "på et tre",
   "o:surarbre"
  ]
 ],
 "sans": [
  [
   "øyet",
   "body parts/eye"
  ],
  [
   "øret",
   "body parts/ear"
  ],
  [
   "nesa",
   "body parts/nose"
  ],
  [
   "tunga",
   "body parts/tongue"
  ],
  [
   "hånden",
   "body parts/hand"
  ]
 ],
 "K-898-2": [
  [
   "lager lys selv",
   "o:ampoule#1"
  ],
  [
   "lager ikke lys",
   "o:ampoule#0"
  ]
 ],
 "K-688-2": [
  [
   "vindstille",
   "x:lint#0"
  ],
  [
   "litt vind",
   "x:lint#1"
  ],
  [
   "mye vind",
   "x:lint#2"
  ]
 ],
 "K-694-2": [
  [
   "dytter",
   "x:pijl#duw"
  ],
  [
   "drar",
   "x:pijl#trek"
  ]
 ],
 "K-897-1": [
  [
   "henger fast",
   "o:aimant"
  ],
  [
   "blir liggende",
   "x:magneetleeg"
  ]
 ],
 "balje": [
  [
   "flyter",
   "o:bac#flotte"
  ],
  [
   "synker",
   "o:bac#coule"
  ]
 ],
 "K-975-2": [
  [
   "støpsel",
   "o:prise"
  ],
  [
   "batteri",
   "a:batteri"
  ],
  [
   "ingen strøm",
   "o:ampoule#0"
  ]
 ],
 "K-973-2": [
  [
   "ingen bein",
   "x:poten#0"
  ],
  [
   "seks bein",
   "x:poten#6"
  ],
  [
   "åtte eller flere",
   "x:poten#8"
  ]
 ],
 "K-716-2": [
  [
   "før",
   "o:ico-autrefois"
  ],
  [
   "nå",
   "o:ico-aujourdhui"
  ]
 ],
 "K-751-2": [
  [
   "en rettighet",
   "x:kring"
  ],
  [
   "et ønske",
   "christmas/present"
  ]
 ],
 "reise": [
  [
   "på land",
   "o:ico-terre"
  ],
  [
   "på vann",
   "o:ico-mer"
  ],
  [
   "i lufta",
   "o:nuage"
  ]
 ],
 "K-777-2": [
  [
   "mest i byen",
   "o:hab-ville"
  ],
  [
   "mest på bygda",
   "s:pays-campagne"
  ],
  [
   "begge steder",
   "x:beide"
  ]
 ],
 "K-980-2": [
  [
   "på land",
   "o:ico-terre"
  ],
  [
   "i havet",
   "o:ico-mer"
  ]
 ],
 "K-980-1": [
  [
   "på land",
   "o:ico-terre"
  ],
  [
   "i havet",
   "o:ico-mer"
  ]
 ],
 "K-559-2": [
  [
   "i skoletimen",
   "m:skolen"
  ],
  [
   "begge steder",
   "x:skolebegge"
  ],
  [
   "på SFO",
   "x:sforom"
  ]
 ]
};
const T = {
 'K-745': { A: [
  {"q":"Ei klase rognebær. Er det et blad, noe med frø i eller noe annet?","l":"su/ronnbar","s":"K-745-2","r":1,"f":"A"},
  {"q":"Et lønneblad. Er det et blad, noe med frø i eller noe annet?","l":"o:erable","s":"K-745-2","r":0,"f":"A"}
 ], B: [
  {"q":"En dott mose. Er det et blad, noe med frø i eller noe annet?","l":"su/mossa","s":"K-745-2","r":2,"f":"B"},
  {"q":"En grankongle. Er det et blad, noe med frø i eller noe annet?","l":"su/grankotte","s":"K-745-2","r":1,"f":"B"}
 ], yA: [
  {"q":"Et eikeblad. Er det et blad, noe med frø i eller noe annet?","l":"o:dore#chene","s":"K-745-2","r":0,"f":"yA"},
  {"q":"En pinne. Er det et blad, noe med frø i eller noe annet?","l":"o:baton","s":"K-745-2","r":2,"f":"yA"}
 ], yB: [
  {"q":"En furukongle. Er det et blad, noe med frø i eller noe annet?","l":"winter/pinecone","s":"K-745-2","r":1,"f":"yB"},
  {"q":"Et hasselblad. Er det et blad, noe med frø i eller noe annet?","l":"x:hasselblad","s":"K-745-2","r":0,"f":"yB"}
 ] },
 'K-963': { A: [
  {"q":"Dette dyret sover hele vinteren, rullet sammen under en haug med løv. Hvilket dyr er det?","r":["et piggsvin","forest creatures/hedgehog"],"x":[["en kjøttmeis","o:talgoxe"],["en elg","animals/moose"]],"f":"A","at":0},
  {"q":"Dette dyret flyr til Afrika før vinteren kommer. Hvilket dyr er det?","r":["en svale","birds 2/swallow"],"x":[["et piggsvin","forest creatures/hedgehog"],["ei skjære","m:skjaere"]],"f":"A","at":2}
 ], B: [
  {"q":"Dette dyret har gjemt nøtter og kongler. Det leter dem fram når det er sultent. Hvilket dyr er det?","r":["et ekorn","su/ekorre"],"x":[["en svale","birds 2/swallow"],["en frosk","forest creatures/frog"]],"f":"B","at":1},
  {"q":"Dette dyret sover opp ned i en kjølig kjeller eller ei gruve. Hvilket dyr er det?","r":["en flaggermus","animals/bat"],"x":[["en elg","animals/moose"],["en kjøttmeis","o:talgoxe"]],"f":"B","at":2}
 ], yA: [
  {"q":"Dette store dyret spiser kvister og bark når bakken er dekket av snø. Hvilket dyr er det?","r":["en elg","animals/moose"],"x":[["en frosk","forest creatures/frog"],["et piggsvin","forest creatures/hedgehog"]],"f":"yA","at":1},
  {"q":"Dette store dyret sover i hiet sitt nesten hele vinteren. Hvilket dyr er det?","r":["en bjørn","w:brunbjorn"],"x":[["en sau","farm animals/sheep"],["en elg","animals/moose"]],"f":"yA","at":0}
 ], yB: [
  {"q":"Dette dyret lytter etter mus under snøen. Hvilket dyr er det?","r":["en rev","animals/fox"],"x":[["en frosk","forest creatures/frog"],["en sau","farm animals/sheep"]],"f":"yB","at":2},
  {"q":"Dette dyret ligger helt stille på bunnen av en dam til våren kommer. Hvilket dyr er det?","r":["en frosk","forest creatures/frog"],"x":[["en kjøttmeis","o:talgoxe"],["en elg","animals/moose"]],"f":"yB","at":1}
 ] },
 'K-964': { A: [
  {"q":"Ei gulrot. Hvor vokser gulrota?","l":"vegetables/carrot","s":"K-964-2","r":0,"f":"A"},
  {"q":"Et eple. Hvor vokser eplet?","l":"fruits/apple","s":"K-964-2","r":2,"f":"A"}
 ], B: [
  {"q":"Ei pære. Hvor vokser pæra?","l":"fruits/pear","s":"K-964-2","r":2,"f":"B"},
  {"q":"Erter. Hvor vokser ertene?","l":"At the Supermarket/peas","s":"K-964-2","r":1,"f":"B"}
 ], yA: [
  {"q":"Ei rødbete. Hvor vokser rødbeta?","l":"vegetables/beetroot","s":"K-964-2","r":0,"f":"yA"},
  {"q":"Moreller. Hvor vokser morellene?","l":"fruits/cherry","s":"K-964-2","r":2,"f":"yA"}
 ], yB: [
  {"q":"Ei plomme. Hvor vokser plomma?","l":"fruits/plum","s":"K-964-2","r":2,"f":"yB"},
  {"q":"En reddik. Hvor vokser reddiken?","l":"vegetables/radish","s":"K-964-2","r":0,"f":"yB"}
 ] },
 'K-802': { A: [
  {"q":"Noah blir dårlig av melk. Hva kan han ikke spise?","l":"x:barn#0","r":["ost","breakfast/cheese"],"x":[["et eple","fruits/apple"],["ei gulrot","vegetables/carrot"]],"f":"A","at":1},
  {"q":"Awa blir dårlig av egg. Hva kan hun ikke spise?","l":"x:barn#3","r":["eggerøre","m:eggerore"],"x":[["druer","At the Supermarket/grapes"],["brokkoli","vegetables/broccoli"]],"f":"A","at":2}
 ], B: [
  {"q":"Lea blir dårlig av fisk. Hva kan hun ikke spise?","l":"x:barn#4","r":["fiskepinner","x:fiskepinner"],"x":[["et eple","fruits/apple"],["en potet","vegetables/potato"]],"f":"B","at":2},
  {"q":"Noah blir dårlig av melk. Hva kan han ikke spise?","l":"x:barn#0","r":["yoghurt","breakfast/yoghurt"],"x":[["en banan","fruits/banana"],["blåbær","fruits/blueberry"]],"f":"B","at":0}
 ], yA: [
  {"q":"Karim blir dårlig av nøtter. Hva kan han ikke spise?","l":"x:barn#5","r":["hasselnøtter","x:hasselnott"],"x":[["et jordbær","fruits/strawberry"],["en appelsin","fruits/orange"]],"f":"yA","at":2},
  {"q":"Awa blir dårlig av egg. Hva kan hun ikke spise?","l":"x:barn#3","r":["en omelett","o:omelette"],"x":[["en agurk","vegetables/cucumber"],["ei pære","fruits/pear"]],"f":"yA","at":1}
 ], yB: [
  {"q":"Lea blir dårlig av fisk. Hva kan hun ikke spise?","l":"x:barn#4","r":["fiskekaker","m:fiskekaker"],"x":[["ei gulrot","vegetables/carrot"],["ei plomme","fruits/plum"]],"f":"yB","at":0},
  {"q":"Karim tåler ikke peanøtter. Hva kan han ikke ha på brødskiva?","l":"x:barn#5","r":["peanøttsmør","At the Supermarket/peanut_butter"],"x":[["en agurk","vegetables/cucumber"],["smør","x:smor"]],"f":"yB","at":1}
 ] },
 'K-355': { cols: 1, A: [
  {"q":"Noen slår på tromma ute i gangen. Hva merker du det med?","l":"music/drum","s":"sans","r":1,"f":"A"},
  {"q":"Sitronen er sur. Hva merker du det med?","l":"fruits/lemon","s":"sans","r":3,"f":"A"},
  {"q":"Regnbuen har mange farger. Hva merker du det med?","l":"weather/rainbow","s":"sans","r":0,"f":"A"}
 ], B: [
  {"q":"Du lukker øynene. Puta er myk. Hva merker du det med?","l":"furniture/cushion","s":"sans","r":4,"f":"B"},
  {"q":"Rosen lukter godt. Hva merker du det med?","l":"o:roseepines","s":"sans","r":2,"f":"B"},
  {"q":"Kjøttmeisen synger i treet. Hva merker du det med?","l":"o:talgoxe","s":"sans","r":1,"f":"B"}
 ], yA: [
  {"q":"Månen står høyt på himmelen. Hva merker du det med?","l":"camping/moon","s":"sans","r":0,"f":"yA"},
  {"q":"Isen smaker jordbær. Hva merker du det med?","l":"beach/ice_cream","s":"sans","r":3,"f":"yA"}
 ], yB: [
  {"q":"Telefonen ringer på kjøkkenet. Hva merker du det med?","l":"around the house/telephone","s":"sans","r":1,"f":"yB"},
  {"q":"Du leter etter nøkkelen i sekken uten å se. Hva finner du den med?","l":"accessories/backpack","s":"sans","r":4,"f":"yB"}
 ] },
 'K-687': { A: [
  {"q":"Dette barnet er sultent. Hva hjelper?","l":"a:hungrig","r":["ei brødskive","x:brodskive"],"x":[["såpe","o:savon"],["ei lue","clothing/beanie"]],"f":"A","at":2},
  {"q":"Dette barnet fryser. Hva hjelper?","l":"a:fryser","r":["ei vinterjakke","x:boblejakke"],"x":[["et glass","kitchen tools/glass"],["badetøy","beach/swimsuit"]],"f":"A","at":0}
 ], B: [
  {"q":"Dette barnet er trøtt og gjesper. Hva hjelper?","l":"x:moe","r":["ei seng","around the house/bed"],"x":[["ei tromme","music/drum"],["en spade","toys/shovel"]],"f":"B","at":0},
  {"q":"Dette barnet er vått etter regnet. Hva hjelper?","l":"a:blot","r":["et håndkle","x:handdoek"],"x":[["en solhatt","beach/sun_hat"],["ei skje","kitchen tools/spoon"]],"f":"B","at":1}
 ], yA: [
  {"q":"Dette barnet er tørst. Hva hjelper?","l":"a:torstig","r":["et glass vann","o:verreeau"],"x":[["ei pute","furniture/cushion"],["ei bok","classroom/book"]],"f":"yA","at":0},
  {"q":"Dette barnet har et sår på fingeren. Hva hjelper?","l":"x:snee","r":["et plaster","x:plaster"],"x":[["en kam","around the house/comb"],["ei skje","kitchen tools/spoon"]],"f":"yA","at":1}
 ], yB: [
  {"q":"Barna har sittet stille og hørt på ei bok lenge. Hva trenger kroppen nå?","l":"s:histoirelue","r":["å leke og røre seg","x:rennen"],"x":[["en tv","o:fil#tele"],["et armbåndsur","accessories/watch"]],"f":"yB","at":1},
  {"q":"Dette barnet er skittent på hendene. Hva hjelper?","l":"a:smutsiga","r":["såpe","o:savon"],"x":[["en blyant","classroom/pencil"],["en sykkelhjelm","o:hjalm"]],"f":"yB","at":0}
 ] },
 'K-471': { cols: 1, A: [
  {"q":"«Jeg har nettopp lært å gå. Noen ganger ramler jeg.» Hvem sier det?","r":["et lite barn","x:livet#11"],"x":[["en ungdom","x:livet#31"],["et gammelt menneske","x:livet#51"]],"f":"A","at":1},
  {"q":"«Jeg går på ungdomsskolen. Snart er jeg voksen.» Hvem sier det?","r":["en ungdom","x:livet#33"],"x":[["et barn i barnehagen","x:livet#23"],["et gammelt menneske","x:livet#53"]],"f":"A","at":0}
 ], B: [
  {"q":"«Snart begynner jeg på skolen. Jeg gleder meg!» Hvem sier det?","r":["et barn i barnehagen","x:livet#25"],"x":[["en baby","x:livet#05"],["en voksen","x:livet#45"]],"f":"B","at":2},
  {"q":"«Jeg har levd lenge. Håret mitt har blitt grått.» Hvem sier det?","r":["et gammelt menneske","x:livet#51"],"x":[["et lite barn","x:livet#11"],["en ungdom","x:livet#31"]],"f":"B","at":1}
 ], yA: [
  {"q":"Alle bildene viser den samme. Hvilket bilde kommer først i livet?","r":["en baby","x:livet#03"],"x":[["et barn i barnehagen","x:livet#23"],["en voksen","x:livet#43"]],"f":"yA","at":2},
  {"q":"Hvem er eldst?","r":["et gammelt menneske","x:livet#55"],"x":[["en ungdom","x:livet#35"],["en voksen","x:livet#45"]],"f":"yA","at":0}
 ], yB: [
  {"q":"Alle bildene viser den samme. Hvilket bilde kommer sist i livet?","r":["et gammelt menneske","x:livet#53"],"x":[["et lite barn","x:livet#13"],["en ungdom","x:livet#33"]],"f":"yB","at":0},
  {"q":"Hvem er yngst?","r":["en baby","x:livet#01"],"x":[["et lite barn","x:livet#11"],["en voksen","x:livet#41"]],"f":"yB","at":2}
 ] },
 'K-898': { A: [
  {"q":"Ei lommelykt som er på. Lager den lys selv?","l":"tools/flashlight","s":"K-898-2","r":0,"f":"A"},
  {"q":"Et speil. Lager det lys selv?","l":"around the house/mirror","s":"K-898-2","r":1,"f":"A"}
 ], B: [
  {"q":"En bamse. Lager den lys selv?","l":"toys/teddy_bear","s":"K-898-2","r":1,"f":"B"},
  {"q":"Sola. Lager den lys selv?","l":"o:soleil","s":"K-898-2","r":0,"f":"B"}
 ], yA: [
  {"q":"En lyktestolpe. Lager den lys selv?","l":"m:lyktestolpe","s":"K-898-2","r":0,"f":"yA"},
  {"q":"En stol. Lager den lys selv?","l":"classroom/chair","s":"K-898-2","r":1,"f":"yA"}
 ], yB: [
  {"q":"En paraply. Lager den lys selv?","l":"accessories/umbrella","s":"K-898-2","r":1,"f":"yB"},
  {"q":"Et stearinlys. Lager det lys selv?","l":"o:bougie","s":"K-898-2","r":0,"f":"yB"}
 ] },
 'K-690': { A: [
  {"q":"Hva blir hjemme når det er slik?","l":"weather/rainy","r":["en solhatt","beach/sun_hat"],"x":[["en regnjakke","su/regnjacka"],["støvler","weather/rain_boots"]],"f":"A","at":2},
  {"q":"Hva blir hjemme når det er slik?","l":"m:snovaer","r":["sandaler","beach/sandals"],"x":[["ei lue","clothing/beanie"],["votter","winter/mittens"]],"f":"A","at":1}
 ], B: [
  {"q":"Vi skal bade med en voksen. Hva blir hjemme?","l":"weather/sunny","r":["votter","winter/mittens"],"x":[["solkrem","beach/sunscreen"],["en solhatt","beach/sun_hat"]],"f":"B","at":0},
  {"q":"Hva blir hjemme når det er slik på stien?","l":"spring/puddle","r":["sandaler","beach/sandals"],"x":[["støvler","weather/rain_boots"],["ei regnbukse","a:regnbyxor"]],"f":"B","at":1}
 ], yA: [
  {"q":"Slik er været. Hva tar du på overkroppen?","l":"weather/rainy","r":["en regnjakke","su/regnjacka"],"x":[["en pysj","clothing/pajamas"],["ei t-skjorte","clothing/t-shirt"]],"f":"yA","at":0},
  {"q":"Det er mange minusgrader. Hva tar du på hodet?","l":"winter/icicle","r":["ei lue","clothing/beanie"],"x":[["en solhatt","beach/sun_hat"],["en shorts","clothing/shorts"]],"f":"yA","at":2}
 ], yB: [
  {"q":"Slik er været. Hva tar du på hendene?","l":"m:snovaer","r":["votter","winter/mittens"],"x":[["sandaler","beach/sandals"],["en solhatt","beach/sun_hat"]],"f":"yB","at":1},
  {"q":"Dypt vann på stien. Hva tar du på føttene?","l":"spring/puddle","r":["støvler","weather/rain_boots"],"x":[["sandaler","beach/sandals"],["votter","winter/mittens"]],"f":"yB","at":2}
 ] },
 'K-688': { A: [
  {"q":"Se på flagget. Hvor mye blåser det?","l":"x:wind#2","s":"K-688-2","r":2,"f":"A"},
  {"q":"Se på klærne på snora. Hvor mye blåser det?","l":"x:wind#3","s":"K-688-2","r":0,"f":"A"}
 ], B: [
  {"q":"Se på klærne på snora. Hvor mye blåser det?","l":"x:wind#4","s":"K-688-2","r":1,"f":"B"},
  {"q":"Se på vindpølsa. Hvor mye blåser det?","l":"x:wind#11","s":"K-688-2","r":2,"f":"B"}
 ], yA: [
  {"q":"Se på treet. Hvor mye blåser det?","l":"x:wind#8","s":"K-688-2","r":2,"f":"yA"},
  {"q":"Se på vindpølsa. Hvor mye blåser det?","l":"x:wind#9","s":"K-688-2","r":0,"f":"yA"}
 ], yB: [
  {"q":"Se på flagget. Hvor mye blåser det?","l":"x:wind#1","s":"K-688-2","r":1,"f":"yB"},
  {"q":"Se på klærne på snora. Hvor mye blåser det?","l":"x:wind#5","s":"K-688-2","r":2,"f":"yB"}
 ] },
 'K-694': { A: [
  {"q":"Se på handlevogna. Dytter eller drar barnet?","l":"a:k_kart","s":"K-694-2","r":0,"f":"A"},
  {"q":"Se på akebrettet. Dytter eller drar barnet?","l":"a:d_pulka","s":"K-694-2","r":1,"f":"A"}
 ], B: [
  {"q":"Se på vogna. Dytter eller drar barnet?","l":"a:d_vagn","s":"K-694-2","r":1,"f":"B"},
  {"q":"Se på snøballen. Dytter eller drar barnet?","l":"a:k_snoboll","s":"K-694-2","r":0,"f":"B"}
 ], yA: [
  {"q":"Se på den tunge eska. Dytter eller drar barnet?","l":"a:k_lada","s":"K-694-2","r":0,"f":"yA"},
  {"q":"Du får gulrota opp av jorda. Dytter eller drar du?","l":"x:ding#wortel","s":"K-694-2","r":1,"f":"yA"}
 ], yB: [
  {"q":"Se på tauet. Dytter eller drar barnet?","l":"a:d_rep","s":"K-694-2","r":1,"f":"yB"},
  {"q":"Se på barnevogna. Dytter eller drar den voksne?","l":"a:k_barnvagn","s":"K-694-2","r":0,"f":"yB"}
 ] },
 'K-897': { A: [
  {"q":"En jernspiker. Vi holder magneten inntil. Hva skjer?","l":"tools/nail","s":"K-897-1","r":0,"f":"A"},
  {"q":"En trekloss. Vi holder magneten inntil. Hva skjer?","l":"o:cubebois","s":"K-897-1","r":1,"f":"A"}
 ], B: [
  {"q":"Et viskelær. Vi holder magneten inntil. Hva skjer?","l":"classroom/eraser","s":"K-897-1","r":1,"f":"B"},
  {"q":"En mutter av jern. Vi holder magneten inntil. Hva skjer?","l":"o:ecrou","s":"K-897-1","r":0,"f":"B"}
 ], yA: [
  {"q":"En jernnøkkel. Vi holder magneten inntil. Hva skjer?","l":"o:clefer","s":"K-897-1","r":0,"f":"yA"},
  {"q":"Papir. Vi holder magneten inntil. Hva skjer?","l":"classroom/paper","s":"K-897-1","r":1,"f":"yA"}
 ], yB: [
  {"q":"En plastlinjal. Vi holder magneten inntil. Hva skjer?","l":"su/plastiklineal","s":"K-897-1","r":1,"f":"yB"},
  {"q":"En jernskrue. Vi holder magneten inntil. Hva skjer?","l":"o:visacier","s":"K-897-1","r":0,"f":"yB"}
 ] },
 'K-896': { A: [
  {"q":"Vi vil se prikkene på marihøna på nært hold. Hva bruker vi?","l":"su/nyckelpiga-ovan","r":["en lupe","o:lupp"],"x":[["ei vekt","kitchen tools/kitchen_scale"],["en linjal","classroom/ruler"]],"f":"A","at":1},
  {"q":"Vi vil vite hvor tung steinen er. Hva bruker vi?","l":"o:caillou","r":["ei vekt","kitchen tools/kitchen_scale"],"x":[["en lupe","o:lupp"],["et målebeger","kitchen tools/measuring_cup"]],"f":"A","at":0}
 ], B: [
  {"q":"Vi vil vite hvor mye sand det er i bøtta. Hva bruker vi?","l":"toys/bucket","r":["et målebeger","kitchen tools/measuring_cup"],"x":[["en lupe","o:lupp"],["en linjal","classroom/ruler"]],"f":"B","at":2},
  {"q":"Vi vil se hvordan beina til mauren ser ut. Hva bruker vi?","l":"su/myra-ovan","r":["en lupe","o:lupp"],"x":[["et målebeger","kitchen tools/measuring_cup"],["ei vekt","kitchen tools/kitchen_scale"]],"f":"B","at":1}
 ] },
 'K-384': { A: [
  {"q":"Et eple. Flyter eller synker det?","l":"fruits/apple","s":"balje","r":0,"f":"A"},
  {"q":"En stein. Flyter eller synker den?","l":"o:caillou","s":"balje","r":1,"f":"A"}
 ], B: [
  {"q":"En nøkkel av jern. Flyter eller synker den?","l":"o:clefer","s":"balje","r":1,"f":"B"},
  {"q":"En kork. Flyter eller synker den?","l":"o:bouchon","s":"balje","r":0,"f":"B"}
 ], yA: [
  {"q":"En kongle. Flyter eller synker den?","l":"su/grankotte","s":"balje","r":0,"f":"yA"},
  {"q":"En skrue av jern. Flyter eller synker den?","l":"o:visacier","s":"balje","r":1,"f":"yA"}
 ], yB: [
  {"q":"En spiker av jern. Flyter eller synker den?","l":"tools/nail","s":"balje","r":1,"f":"yB"},
  {"q":"En pinne. Flyter eller synker den?","l":"o:baton","s":"balje","r":0,"f":"yB"}
 ] },
 'K-748': { A: [
  {"q":"Vi skal låse døra. Hva bruker vi?","r":["en nøkkel","around the house/key"],"x":[["en kam","around the house/comb"],["en gaffel","around the house/fork"]],"f":"A","at":2},
  {"q":"Plantene er tørste. Hva bruker vi?","r":["ei hagekanne","around the house/watering_can"],"x":[["en kost","around the house/broom"],["en hammer","tools/hammer"]],"f":"A","at":1}
 ], B: [
  {"q":"Vi slår en spiker i ei fjøl sammen med en voksen. Hva bruker vi?","r":["en hammer","tools/hammer"],"x":[["en kam","around the house/comb"],["en pensel","o:pinceau"]],"f":"B","at":0},
  {"q":"To papirbiter skal henge sammen. Hva bruker vi?","r":["lim","classroom/glue"],"x":[["ei hagekanne","around the house/watering_can"],["en gaffel","around the house/fork"]],"f":"B","at":1}
 ], yA: [
  {"q":"Vi skal klippe ut en papirfisk. Hva bruker vi?","r":["ei saks","classroom/scissors"],"x":[["ei skje","kitchen tools/spoon"],["en kost","around the house/broom"]],"f":"yA","at":0},
  {"q":"Det regner, og vi vil ikke bli våte på håret. Hva bruker vi?","r":["en paraply","accessories/umbrella"],"x":[["en visp","kitchen tools/whisk"],["en stige","tools/ladder"]],"f":"yA","at":2}
 ], yB: [
  {"q":"Vi leter etter noe i mørket. Hva bruker vi?","r":["ei lommelykt","tools/flashlight"],"x":[["et viskelær","classroom/eraser"],["ei skje","kitchen tools/spoon"]],"f":"yB","at":1},
  {"q":"En voksen skal hente noe høyt oppe. Hva bruker vi?","r":["en stige","tools/ladder"],"x":[["ei bøtte","toys/bucket"],["ei saks","classroom/scissors"]],"f":"yB","at":2}
 ] },
 'K-975': { A: [
  {"q":"Et kjøleskap. Støpsel, batteri eller ingen strøm?","l":"o:fil#frigo","s":"K-975-2","r":0,"f":"A"},
  {"q":"Ei lommelykt. Støpsel, batteri eller ingen strøm?","l":"tools/flashlight","s":"K-975-2","r":1,"f":"A"}
 ], B: [
  {"q":"Ei saks. Støpsel, batteri eller ingen strøm?","l":"classroom/scissors","s":"K-975-2","r":2,"f":"B"},
  {"q":"En støvsuger. Støpsel, batteri eller ingen strøm?","l":"o:fil#aspirateur","s":"K-975-2","r":0,"f":"B"}
 ], yA: [
  {"q":"En fjernkontroll. Støpsel, batteri eller ingen strøm?","l":"around the house/remote_control","s":"K-975-2","r":1,"f":"yA"},
  {"q":"Ei fløyte. Støpsel, batteri eller ingen strøm?","l":"music/flute","s":"K-975-2","r":2,"f":"yA"}
 ], yB: [
  {"q":"En visp. Støpsel, batteri eller ingen strøm?","l":"kitchen tools/whisk","s":"K-975-2","r":2,"f":"yB"},
  {"q":"En vaskemaskin. Støpsel, batteri eller ingen strøm?","l":"o:fil#laveLinge","s":"K-975-2","r":0,"f":"yB"}
 ] },
 'K-691': { A: [
  {"q":"Hva spiser oteren?","l":"w:utter","r":["en fisk","n:stekelbaars"],"x":[["høy","w:ho"],["gras","spring/grass"]],"f":"A","at":0},
  {"q":"Hva spiser larven?","l":"forest creatures/caterpillar","r":["et grønt blad","o:fhetre#vert"],"x":[["en fisk","n:stekelbaars"],["ei mus","forest creatures/mouse"]],"f":"A","at":1}
 ], B: [
  {"q":"Hva spiser svarttrosten?","l":"su/amsel","r":["en meitemark","su/daggmask"],"x":[["høy","w:ho"],["ei mus","forest creatures/mouse"]],"f":"B","at":1},
  {"q":"Hva spiser marihøna?","l":"su/nyckelpiga-ovan","r":["bladlus på en stilk","su/rosier-pucerons"],"x":[["høy","w:ho"],["en fisk","n:stekelbaars"]],"f":"B","at":2}
 ], yA: [
  {"q":"Hva spiser kua?","l":"farm animals/cow","r":["gras","spring/grass"],"x":[["ei mus","forest creatures/mouse"],["en fisk","n:stekelbaars"]],"f":"yA","at":1},
  {"q":"Hva spiser ekornet?","l":"su/ekorre","r":["nøtter","x:hasselnott"],"x":[["en fisk","n:stekelbaars"],["gras","spring/grass"]],"f":"yA","at":2}
 ], yB: [
  {"q":"Hva spiser sauen?","l":"farm animals/sheep","r":["gras","spring/grass"],"x":[["ei mus","forest creatures/mouse"],["en fisk","n:stekelbaars"]],"f":"yB","at":2},
  {"q":"Hva spiser kaninen?","l":"farm animals/rabbit","r":["et grønt blad","o:fhetre#vert"],"x":[["en meitemark","su/daggmask"],["ei mus","forest creatures/mouse"]],"f":"yB","at":0}
 ] },
 'K-972': { A: [
  {"q":"Jorda er tørr. Hva bruker vi?","r":["ei hagekanne","around the house/watering_can"],"x":[["ei rive","o:rateaufer"],["en kurv","o:paniervide"]],"f":"A","at":2},
  {"q":"Vi høster reddiker. Hva legger vi dem i?","r":["en kurv","o:paniervide"],"x":[["ei hagekanne","around the house/watering_can"],["ei rive","o:rateaufer"]],"f":"A","at":0}
 ], B: [
  {"q":"Vi graver et lite hull til en settepotet. Hva bruker vi?","r":["en plantespade","su/pflanzkelle"],"x":[["ei hagekanne","around the house/watering_can"],["en kurv","o:paniervide"]],"f":"B","at":0},
  {"q":"Vi samler sammen bladene som ligger på jorda. Hva bruker vi?","r":["ei rive","o:rateaufer"],"x":[["en frøpose","o:sachetgraines"],["ei hagekanne","around the house/watering_can"]],"f":"B","at":1}
 ] },
 'K-973': { A: [
  {"q":"Se på mauren. Hvor mange bein har den?","l":"su/myra-ovan","s":"K-973-2","r":1,"f":"A"},
  {"q":"Se på meitemarken. Hvor mange bein har den?","l":"su/daggmask","s":"K-973-2","r":0,"f":"A"}
 ], B: [
  {"q":"Se på sneglen. Hvor mange bein har den?","l":"su/snigel","s":"K-973-2","r":0,"f":"B"},
  {"q":"Se på skrukketrollet. Hvor mange bein har det?","l":"o:cloporte","s":"K-973-2","r":2,"f":"B"}
 ], yA: [
  {"q":"Jeg har åtte bein, og jeg spinner nett. Hvem er jeg?","r":["en edderkopp","su/spindel-ovan"],"x":[["en maur","su/myra-ovan"],["en øyenstikker","su/trollslanda-ovan"]],"f":"yA","at":2},
  {"q":"Jeg har ingen bein, og jeg bærer huset mitt på ryggen. Hvem er jeg?","r":["en snegl med hus","spring/snail"],"x":[["en meitemark","su/daggmask"],["en maur","su/myra-ovan"]],"f":"yA","at":0}
 ], yB: [
  {"q":"Jeg har ingen bein, og jeg graver ganger i jorda. Hvem er jeg?","r":["en meitemark","su/daggmask"],"x":[["en snegl med hus","spring/snail"],["en øyenstikker","su/trollslanda-ovan"]],"f":"yB","at":0},
  {"q":"Jeg har seks bein. Jeg er rød med svarte prikker. Hvem er jeg?","r":["ei marihøne","su/nyckelpiga-ovan"],"x":[["ei humle","su/humla-ovan"],["et skrukketroll","o:cloporte"]],"f":"yB","at":2}
 ] },
 'K-976': { A: [
  {"q":"Det er hull i sokken. Hva trenger vi?","l":"o:chaussettetrou","r":["nål og tråd","o:aiguillefil"],"x":[["en teiprull","classroom/tape"],["en skrutrekker","tools/screwdriver"]],"f":"A","at":0},
  {"q":"Ballen er myk. Det er ikke hull i den. Hva trenger vi?","l":"o:air#football.0","r":["ei pumpe","a:pump"],"x":[["lim","classroom/glue"],["en skrutrekker","tools/screwdriver"]],"f":"A","at":2}
 ], B: [
  {"q":"Ei side i boka er revet. Hva trenger vi?","l":"o:livredechire","r":["en teiprull","classroom/tape"],"x":[["ei pumpe","a:pump"],["en skrutrekker","tools/screwdriver"]],"f":"B","at":1},
  {"q":"Hanken har falt av koppen. Hva trenger vi?","l":"o:tassecarton","r":["lim","classroom/glue"],"x":[["ei pumpe","a:pump"],["nye batterier","a:batteri"]],"f":"B","at":2}
 ], yA: [
  {"q":"Knappen har falt av jakka. Hva trenger vi?","l":"o:manteaubouton","r":["nål og tråd","o:aiguillefil"],"x":[["ei pumpe","a:pump"],["en hammer","tools/hammer"]],"f":"yA","at":1},
  {"q":"Taket på fuglekassa har løsnet. Hva trenger vi?","l":"o:nichoircasse","r":["en hammer","tools/hammer"],"x":[["en teiprull","classroom/tape"],["ei pumpe","a:pump"]],"f":"yA","at":0}
 ], yB: [
  {"q":"Lommelykta lyser ikke lenger. Hva trenger vi?","l":"tools/flashlight","r":["nye batterier","a:batteri"],"x":[["nål og tråd","o:aiguillefil"],["ei pumpe","a:pump"]],"f":"yB","at":2},
  {"q":"Hjulet på sykkelen er flatt. Hva trenger vi?","l":"vehicles/bicycle","r":["ei pumpe","a:pump"],"x":[["nål og tråd","o:aiguillefil"],["en hammer","tools/hammer"]],"f":"yB","at":1}
 ] },
 'K-778': { A: [
  {"q":"Ingen er i rommet. Lampa lyser. Er det bra for jorda?","l":"s:lumiereseule","s":"tommel","r":1,"f":"A"},
  {"q":"Barna sorterer søpla. Er det bra for jorda?","l":"a:sorterar#4","s":"tommel","r":0,"f":"A"}
 ], B: [
  {"q":"Barnet skrur igjen vannkrana. Er det bra for jorda?","l":"s:ferme-robinet#1","s":"tommel","r":0,"f":"B"},
  {"q":"Barnet går fra den tomme kartongen på bakken. Er det bra for jorda?","l":"s:dechetparc#1","s":"tommel","r":1,"f":"B"}
 ], yA: [
  {"q":"Ute på lekeplassen: Barnet legger søppelet i søppelkassa. Er det bra for jorda?","l":"s:jette#3","s":"tommel","r":0,"f":"yA"},
  {"q":"Ovnen er på, og vinduet står åpent lenge. Er det bra for jorda?","l":"s:fenetrechauffe","s":"tommel","r":1,"f":"yA"}
 ], yB: [
  {"q":"Det er bare en liten ring på arket. Barnet kaster det. Er det bra for jorda?","l":"s:feuilleajetee#2","s":"tommel","r":1,"f":"yB"},
  {"q":"Alle går ut. Barnet trykker på lysbryteren. Er det bra for jorda?","l":"s:eteint#5","s":"tommel","r":0,"f":"yB"}
 ] },
 'K-960': { A: [
  {"q":"Inne går vi rolig. Se på bildet. Gjør barna det?","l":"s:couloir","s":"tommel","r":0,"f":"A"},
  {"q":"Vi rydder etter oss. Se på bildet. Gjør barna det?","l":"s:feutresparterre#3","s":"tommel","r":1,"f":"A"}
 ], B: [
  {"q":"Vi venter på tur i køen. Se på bildet. Gjør barna det?","l":"s:doublefile","s":"tommel","r":1,"f":"B"},
  {"q":"Vi rekker opp hånden i samlingen. Se på bildet. Gjør barna det?","l":"x:haandopp","s":"tommel","r":0,"f":"B"}
 ], yA: [
  {"q":"Vi rydder klossene. Se på bildet. Gjør barna det?","l":"s:range-caisse","s":"tommel","r":0,"f":"yA"},
  {"q":"Inne går vi rolig. Se på bildet. Gjør barna det?","l":"s:couloircourt#5","s":"tommel","r":1,"f":"yA"}
 ], yB: [
  {"q":"Vi snakker én om gangen. Se på bildet. Gjør barna det?","l":"s:parlenttous","s":"tommel","r":1,"f":"yB"},
  {"q":"Vi lytter når en voksen leser. Se på bildet. Gjør barna det?","l":"s:histoirelue","s":"tommel","r":0,"f":"yB"}
 ] },
 'K-709': { A: [
  {"q":"«Skal jeg hjelpe deg?» Er det snille ord?","s":"tommel","r":0,"f":"A"},
  {"q":"«Så dum du er.» Er det snille ord?","s":"tommel","r":1,"f":"A"}
 ], B: [
  {"q":"«Tegningen din er stygg.» Er det snille ord?","s":"tommel","r":1,"f":"B"},
  {"q":"«Vil du leke med meg?» Er det snille ord?","s":"tommel","r":0,"f":"B"}
 ], yA: [
  {"q":"To barn. Se på hendene. Er det snille hender?","l":"a:trostar","s":"tommel","r":0,"f":"yA"},
  {"q":"To barn. Se på hendene. Er det snille hender?","l":"a:knuffar#6","s":"tommel","r":1,"f":"yA"}
 ], yB: [
  {"q":"To barn og en bil. Se på hendene. Er det snille hender?","l":"s:arrache#7","s":"tommel","r":1,"f":"yB"},
  {"q":"Et barn og en hund. Se på hånden. Er det snille hender?","l":"s:caresse","s":"tommel","r":0,"f":"yB"}
 ] },
 'K-335': { cols: 1, A: [
  {"q":"Tårnet ble ferdig, og Ali jubler. Hvilket fjes passer?","r":["glad","emotions/happy"],"x":[["sint","emotions/angry"],["lei seg","emotions/sad"]],"f":"A","at":2},
  {"q":"Det bråker i mørket, og Ida vil holde deg i hånden. Hvilket fjes passer?","r":["redd","emotions/scared"],"x":[["glad","emotions/happy"],["sint","emotions/angry"]],"f":"A","at":0}
 ], B: [
  {"q":"Noen tok spaden, og Mia roper og tramper. Hvilket fjes passer?","r":["sint","emotions/angry"],"x":[["glad","emotions/happy"],["redd","emotions/scared"]],"f":"B","at":0},
  {"q":"Bestemor kommer, og Omar hopper opp og ned. Hvilket fjes passer?","r":["glad","emotions/happy"],"x":[["lei seg","emotions/sad"],["sint","emotions/angry"]],"f":"B","at":2}
 ], yA: [
  {"q":"Jonas får være med i leken, og han ler. Hvilket fjes passer?","r":["glad","emotions/happy"],"x":[["redd","emotions/scared"],["sint","emotions/angry"]],"f":"yA","at":0},
  {"q":"En stor hund bjeffer, og Nora gjemmer seg. Hvilket fjes passer?","r":["redd","emotions/scared"],"x":[["glad","emotions/happy"],["sint","emotions/angry"]],"f":"yA","at":1}
 ], yB: [
  {"q":"Isen falt i bakken, og Emil gråter. Hvilket fjes passer?","r":["lei seg","emotions/sad"],"x":[["glad","emotions/happy"],["sint","emotions/angry"]],"f":"yB","at":1},
  {"q":"Noen velter tårnet, og Aisha roper: «Slutt!» Hvilket fjes passer?","r":["sint","emotions/angry"],"x":[["glad","emotions/happy"],["redd","emotions/scared"]],"f":"yB","at":0}
 ] },
 'K-714': { cols: 1, A: [
  {"q":"Her bor én voksen og tre barn. Hvilket bilde er det?","r":["én voksen og tre barn","x:gezin#een3"],"x":[["én voksen og ett barn","x:gezin#een1"],["to pappaer og to barn","x:gezin#papas"]],"f":"A","at":1},
  {"q":"Her bor to mammaer og ett barn. Hvilket bilde er det?","r":["to mammaer og ett barn","x:gezin#mamas"],"x":[["to pappaer og to barn","x:gezin#papas"],["mamma, pappa og ett barn","x:gezin#twee1"]],"f":"A","at":0}
 ], B: [
  {"q":"Her bor et barn med mormor og morfar. Hvilket bilde er det?","r":["mormor, morfar og et barn","x:gezin#opaoma"],"x":[["én voksen og ett barn","x:gezin#een1"],["to mammaer og ett barn","x:gezin#mamas"]],"f":"B","at":2},
  {"q":"Her bor to pappaer og to barn. Hvilket bilde er det?","r":["to pappaer og to barn","x:gezin#papas"],"x":[["én voksen og tre barn","x:gezin#een3"],["to mammaer og ett barn","x:gezin#mamas"]],"f":"B","at":1}
 ], yA: [
  {"q":"Her bor mamma, pappa og tre barn. Hvilket bilde er det?","r":["mamma, pappa og tre barn","x:gezin#vijf"],"x":[["én voksen og ett barn","x:gezin#een1"],["to pappaer og to barn","x:gezin#papas"]],"f":"yA","at":2},
  {"q":"Her bor et barn med mormoren sin. Hvilket bilde er det?","r":["en mormor og et barn","x:gezin#oma1"],"x":[["mamma, pappa og ett barn","x:gezin#twee1"],["to mammaer og ett barn","x:gezin#mamas"]],"f":"yA","at":0}
 ], yB: [
  {"q":"Her bor bestemor sammen med familien. Hvilket bilde er det?","r":["bestemor, to voksne og to barn","x:gezin#groot"],"x":[["mamma, pappa og ett barn","x:gezin#twee1"],["én voksen og ett barn","x:gezin#een1"]],"f":"yB","at":0},
  {"q":"Her bor mamma, pappa og ett barn. Hvilket bilde er det?","r":["mamma, pappa og ett barn","x:gezin#twee1"],"x":[["én voksen og tre barn","x:gezin#een3"],["mormor, morfar og et barn","x:gezin#opaoma"]],"f":"yB","at":2}
 ] },
 'K-716': { A: [
  {"q":"Noe vi lager lys med. Er det fra før i tida eller fra nå?","l":"o:av-lampe","s":"K-716-2","r":0,"f":"A"},
  {"q":"Noe vi vasker klær med. Er det fra før i tida eller fra nå?","l":"o:fil#laveLinge","s":"K-716-2","r":1,"f":"A"}
 ], B: [
  {"q":"Noe vi ringer med. Er det fra før i tida eller fra nå?","l":"o:au-tel","s":"K-716-2","r":1,"f":"B"},
  {"q":"Noe vi vasker klær med. Er det fra før i tida eller fra nå?","l":"m:vaskebrett","s":"K-716-2","r":0,"f":"B"}
 ], yA: [
  {"q":"Noe vi skriver med. Er det fra før i tida eller fra nå?","l":"m:skrivemaskin","s":"K-716-2","r":0,"f":"yA"},
  {"q":"Her får vi vann. Er det fra før i tida eller fra nå?","l":"o:robinet","s":"K-716-2","r":1,"f":"yA"}
 ], yB: [
  {"q":"Noe vi skriver med. Er det fra før i tida eller fra nå?","l":"w:laptop","s":"K-716-2","r":1,"f":"yB"},
  {"q":"Her får vi vann. Er det fra før i tida eller fra nå?","l":"n:handpomp","s":"K-716-2","r":0,"f":"yB"}
 ] },
 'K-966': { cols: 1, A: [
  {"q":"Tell de røde prikkene. Hva fikk flest stemmer?","l":"x:stem#zandbak4-schommel6-voetbal3","r":["huske","x:keus#schommel"],"x":[["leke i sandkassa","x:keus#zandbak"],["spille fotball","x:keus#voetbal"]],"f":"A","at":2},
  {"q":"Tell de røde prikkene. Hva fikk flest stemmer?","l":"x:stem#peer6-banaan5-appel4","r":["pærer","x:keus#peer"],"x":[["bananer","x:keus#banaan"],["epler","x:keus#appel"]],"f":"A","at":1}
 ], B: [
  {"q":"Tell de røde prikkene. Hva fikk flest stemmer?","l":"x:stem#voetbal2-stoepkrijt5-zandbak6","r":["leke i sandkassa","x:keus#zandbak"],"x":[["spille fotball","x:keus#voetbal"],["tegne med kritt ute","x:keus#stoepkrijt"]],"f":"B","at":0},
  {"q":"Tell de røde prikkene. Hva fikk flest stemmer?","l":"x:stem#stoepkrijt1-voetbal4-schommel3","r":["spille fotball","x:keus#voetbal"],"x":[["tegne med kritt ute","x:keus#stoepkrijt"],["huske","x:keus#schommel"]],"f":"B","at":1}
 ], yA: [
  {"q":"Barna stemte om frukten. Tell de røde prikkene. Hva fikk flest stemmer?","l":"x:stem#appel3-peer1-banaan5","r":["bananer","x:keus#banaan"],"x":[["epler","x:keus#appel"],["pærer","x:keus#peer"]],"f":"yA","at":0},
  {"q":"Barna stemte om hva de skulle gjøre på tirsdag. Tell de røde prikkene. Hva fikk flest stemmer?","l":"x:stem#glijbaan5-bosje4-stoepkrijt2","r":["skli","x:keus#glijbaan"],"x":[["gå i skogen","x:keus#bosje"],["tegne med kritt ute","x:keus#stoepkrijt"]],"f":"yA","at":2}
 ], yB: [
  {"q":"Barna stemte om hva de skulle gjøre på onsdag. Tell de røde prikkene. Hva fikk flest stemmer?","l":"x:stem#bosje2-zandbak3-glijbaan5","r":["skli","x:keus#glijbaan"],"x":[["gå i skogen","x:keus#bosje"],["leke i sandkassa","x:keus#zandbak"]],"f":"yB","at":1},
  {"q":"Barna stemte om hva de skulle gjøre på torsdag. Tell de røde prikkene. Hva fikk flest stemmer?","l":"x:stem#schommel5-glijbaan3-bosje4","r":["huske","x:keus#schommel"],"x":[["skli","x:keus#glijbaan"],["gå i skogen","x:keus#bosje"]],"f":"yB","at":2}
 ] },
 'K-751': { A: [
  {"q":"Leke. En rettighet eller et ønske?","l":"a:leker","s":"K-751-2","r":0,"f":"A"},
  {"q":"En hundevalp. En rettighet eller et ønske?","l":"pets/dog","s":"K-751-2","r":1,"f":"A"}
 ], B: [
  {"q":"En ny sykkel. En rettighet eller et ønske?","l":"vehicles/bicycle","s":"K-751-2","r":1,"f":"B"},
  {"q":"Ha et trygt sted å bo. En rettighet eller et ønske?","l":"o:hab-pavillon","s":"K-751-2","r":0,"f":"B"}
 ], yA: [
  {"q":"Si hva jeg mener. En rettighet eller et ønske?","l":"m:mening","s":"K-751-2","r":0,"f":"yA"},
  {"q":"Ei gullkrone. En rettighet eller et ønske?","l":"accessories/crown","s":"K-751-2","r":1,"f":"yA"}
 ], yB: [
  {"q":"En leketøysrobot. En rettighet eller et ønske?","l":"toys/robot","s":"K-751-2","r":1,"f":"yB"},
  {"q":"Få nok mat. En rettighet eller et ønske?","l":"a:lunch","s":"K-751-2","r":0,"f":"yB"}
 ] },
 'K-965': { cols: 1, A: [
  {"q":"Den 17. mai er barna ute og feirer hele dagen. Hvilket bilde passer?","r":["barn med is og flagg","m:is17"],"x":[["et juletre med lys","m:juletre"],["barn som har kledd seg ut","s:fr-carnaval"]],"f":"A","at":0},
  {"q":"Til hanukka tenner mange jøder ett lys mer for hver kveld. Hvilket bilde passer?","r":["en lysestake med mange lys","n:kaarsen8"],"x":[["en gul kylling","easter/chick"],["barn med is og flagg","m:is17"]],"f":"A","at":1}
 ], B: [
  {"q":"Til fastelavn ser mange barn helt annerledes ut. Hvilket bilde passer?","r":["barn som har kledd seg ut","s:fr-carnaval"],"x":[["barn med is og flagg","m:is17"],["et juletre med lys","m:juletre"]],"f":"B","at":1},
  {"q":"Til divali lyser det i mørket foran husene. Hvilket bilde passer?","r":["små oljelamper","n:lampjes"],"x":[["en gul kylling","easter/chick"],["barn med is og flagg","m:is17"]],"f":"B","at":0}
 ], yA: [
  {"q":"Til id kommer gjestene, og alle får noe søtt. Hvilket bilde passer?","r":["småkaker og te","n:koekjesthee"],"x":[["en gul kylling","easter/chick"],["et luciatog","w:luciakid"]],"f":"yA","at":1},
  {"q":"Til jul tar mange noe grønt inn i stua og pynter det. Hvilket bilde passer?","r":["et juletre med lys","m:juletre"],"x":[["barn som har kledd seg ut","s:fr-carnaval"],["en gul kylling","easter/chick"]],"f":"yA","at":2}
 ], yB: [
  {"q":"Til påske pynter mange med noe gult. Hvilket bilde passer?","r":["en gul kylling","easter/chick"],"x":[["et luciatog","w:luciakid"],["et juletre med lys","m:juletre"]],"f":"yB","at":2},
  {"q":"Nouruz er nyttår om våren. Hjemme pynter de bordet. Hvilket bilde passer?","r":["et bord med spirer, egg og epler","w:nouruzbord"],"x":[["barn med is og flagg","m:is17"],["et luciatog","w:luciakid"]],"f":"yB","at":0}
 ] },
 'K-780': { cols: 1, A: [
  {"q":"Dette er ei kirke. Finn det høye tårnet med ei klokke på. Hvilket bilde er det?","r":["ei kirke","x:kerk"],"x":[["en moské","x:moskee"],["et hindutempel","x:mandir"]],"f":"A","at":2},
  {"q":"Dette er en synagoge. Finn stjerna over døra. Hvilket bilde er det?","r":["en synagoge","x:synagoge"],"x":[["en skole","m:skolen"],["en moské","x:moskee"]],"f":"A","at":0}
 ], B: [
  {"q":"Dette er en moské. Finn den runde kuppelen og det tynne tårnet. Hvilket bilde er det?","r":["en moské","x:moskee"],"x":[["ei kirke","x:kerk"],["en synagoge","x:synagoge"]],"f":"B","at":0},
  {"q":"Dette er et hindutempel. Finn de tre spisse tårnene. Hvilket bilde er det?","r":["et hindutempel","x:mandir"],"x":[["en synagoge","x:synagoge"],["ei kirke","x:kerk"]],"f":"B","at":2}
 ], yA: [
  {"q":"Dette er ei kirke. Hva ser du på toppen eller over døra?","l":"x:kerk#haan","r":["en hane","x:top#haan"],"x":[["en halvmåne","x:top#maan"],["en stjerne","x:top#ster"]],"f":"yA","at":0},
  {"q":"Dette er en moské. Hva ser du på toppen eller over døra?","l":"x:moskee","r":["en halvmåne","x:top#maan"],"x":[["en hane","x:top#haan"],["et oransje flagg","x:top#vlag"]],"f":"yA","at":1}
 ], yB: [
  {"q":"Dette er en synagoge. Hva ser du på toppen eller over døra?","l":"x:synagoge","r":["en stjerne","x:top#ster"],"x":[["en halvmåne","x:top#maan"],["en hane","x:top#haan"]],"f":"yB","at":1},
  {"q":"Dette er et hindutempel. Hva ser du på toppen eller over døra?","l":"x:mandir","r":["et oransje flagg","x:top#vlag"],"x":[["en stjerne","x:top#ster"],["en halvmåne","x:top#maan"]],"f":"yB","at":0}
 ] },
 'K-786': { cols: 1, A: [
  {"q":"Barnet har falt og slått kneet. Hva hjelper?","l":"s:genou","r":["et plaster","su/pflaster"],"x":[["et glass vann","o:verreeau"],["dele paraply","o:ai-parapluie"]],"f":"A","at":1},
  {"q":"Posene er tunge. Hva hjelper?","l":"a:tung","r":["bære sammen","o:ai-porter"],"x":[["et plaster","su/pflaster"],["et glass vann","o:verreeau"]],"f":"A","at":0}
 ], B: [
  {"q":"Glasset har veltet. Hva hjelper?","l":"s:laitrenverse","r":["en klut","x:doek"],"x":[["et plaster","su/pflaster"],["dele paraply","o:ai-parapluie"]],"f":"B","at":2},
  {"q":"Barnet får ikke jakka på. Hva hjelper?","l":"s:manchecoincee","r":["hjelpe med ermet","o:ai-manche"],"x":[["et glass vann","o:verreeau"],["bære sammen","o:ai-porter"]],"f":"B","at":1}
 ] },
 'K-978': { cols: 1, A: [
  {"q":"Vi lager røre sammen, og så lukter det godt. Hvilket bilde passer?","r":["steke vafler","m:vaffel"],"x":[["tur i skogen","x:turskog"],["spille musikk","s:lien-musique"]],"f":"A","at":0},
  {"q":"Om vinteren suser vi nedover. Hvilket bilde passer?","r":["ake i bakken","a:backe"],"x":[["taco på bordet","x:taco"],["lese på senga","s:j-histoire"]],"f":"A","at":2}
 ], B: [
  {"q":"På lørdager blir vi våte i håret. Hvilket bilde passer?","r":["svømme i svømmehallen","m:svommehall"],"x":[["taco på bordet","x:taco"],["steke vafler","m:vaffel"]],"f":"B","at":1},
  {"q":"Om høsten blir vi blå på fingrene. Hvilket bilde passer?","r":["plukke bær","x:baertur"],"x":[["svømme i svømmehallen","m:svommehall"],["ei kake med lys","x:taartje#5"]],"f":"B","at":2}
 ] },
 'K-791': { cols: 1, A: [
  {"q":"Klapp, tramp, klapp, tramp. Hva kommer nå?","l":"x:rij#ksks?","r":["klappe","o:tp-clap"],"x":[["trampe","x:stamp"],["vinke","o:bj-main"]],"f":"A","at":2},
  {"q":"Vink, tramp, vink, tramp, vink. Hva kommer nå?","l":"x:rij#hshsh?","r":["trampe","x:stamp"],"x":[["klappe","o:tp-clap"],["vinke","o:bj-main"]],"f":"A","at":1}
 ], B: [
  {"q":"Vink, klapp, vink, klapp. Hva kommer nå?","l":"x:rij#hkhk?","r":["vinke","o:bj-main"],"x":[["klappe","o:tp-clap"],["trampe","x:stamp"]],"f":"B","at":0},
  {"q":"Tramp, klapp, tramp, klapp, tramp. Hva kommer nå?","l":"x:rij#sksks?","r":["klappe","o:tp-clap"],"x":[["trampe","x:stamp"],["vinke","o:bj-main"]],"f":"B","at":1}
 ] },
 'K-803': { A: [
  {"q":"Se på hodet til barnet som sykler. Er det trygt slik?","l":"s:eq-casque","s":"tommel","r":0,"f":"A"},
  {"q":"Bilen kjører. Se på barnet. Er det trygt slik?","l":"x:uro-eq-debout","s":"tommel","r":1,"f":"A"}
 ], B: [
  {"q":"Se på hjelmen til barnet. Er det trygt slik?","l":"x:uro-eq-casquemal","s":"tommel","r":1,"f":"B"},
  {"q":"Se på hodet til barnet på sparkesykkelen. Er det trygt slik?","l":"s:eq-trotcasque","s":"tommel","r":0,"f":"B"}
 ], yA: [
  {"q":"Det er mørkt. Se på klærne til barna. Er det trygt slik?","l":"x:uro-eq-sombre","s":"tommel","r":1,"f":"yA"},
  {"q":"Vi skal ut i båt. Hva trenger vi?","l":"vehicles/sailboat","r":["en redningsvest","a:flytvast"],"x":[["en sykkelhjelm","o:hjalm"],["ei sandspade","toys/shovel"]],"f":"yA","at":1}
 ], yB: [
  {"q":"Se på barnet i bilen. Er det trygt slik?","l":"s:eq-rehausseur","s":"tommel","r":0,"f":"yB"},
  {"q":"Vi skal kjøre på rulleskøyter. Hva trenger vi?","l":"n:skeeler","r":["hjelm og knebeskyttere","n:helmknie"],"x":[["en redningsvest","a:flytvast"],["en paraply","accessories/umbrella"]],"f":"yB","at":1}
 ] },
 'K-804': { A: [
  {"q":"Se på barna som hopper paradis. Er dette et trygt sted å leke?","l":"s:hage#2","s":"tommel","r":0,"f":"A"},
  {"q":"Se på barnet på brygga. Er dette et trygt sted å leke?","l":"x:uro-brygga#0","s":"tommel","r":1,"f":"A"}
 ], B: [
  {"q":"Se på barna ved bilene. Er dette et trygt sted å leke?","l":"x:uro-parking#1","s":"tommel","r":1,"f":"B"},
  {"q":"Se på barna i skogen. Er dette et trygt sted å leke?","l":"s:skogvuxen#3","s":"tommel","r":0,"f":"B"}
 ] },
 'K-970': { ycols: 1, A: [
  {"q":"Det brenner i et hus. Hvem trenger vi først?","l":"m:huset_brenner","r":["brannbilen","vehicles/fire_truck"],"x":[["politibilen","m:politibil"],["ambulansen","vehicles/ambulance"]],"f":"A","at":2},
  {"q":"En voksen ligger på bakken og våkner ikke. Hvem trenger vi først?","l":"a:medvetslos","r":["ambulansen","vehicles/ambulance"],"x":[["brannbilen","vehicles/fire_truck"],["politibilen","m:politibil"]],"f":"A","at":0}
 ], B: [
  {"q":"Et barn er borte i skogen. De voksne finner det ikke. Hvem trenger vi først?","l":"x:borte#skog","r":["politibilen","m:politibil"],"x":[["brannbilen","vehicles/fire_truck"],["ambulansen","vehicles/ambulance"]],"f":"B","at":0},
  {"q":"Bestefar ligger på gulvet og våkner ikke. Hvem trenger vi først?","l":"x:opaligt","r":["ambulansen","vehicles/ambulance"],"x":[["brannbilen","vehicles/fire_truck"],["politibilen","m:politibil"]],"f":"B","at":1}
 ], yA: [
  {"q":"Brannbilen kommer. Hvilket nummer hører til?","l":"vehicles/fire_truck","r":["telefonen med 110","m:n110"],"x":[["telefonen med 112","m:n112"],["telefonen med 113","m:n113"]],"f":"yA","at":0},
  {"q":"Politibilen kommer. Hvilket nummer hører til?","l":"m:politibil","r":["telefonen med 112","m:n112"],"x":[["telefonen med 110","m:n110"],["telefonen med 113","m:n113"]],"f":"yA","at":1}
 ], yB: [
  {"q":"Ambulansen kommer. Hvilket nummer hører til?","l":"vehicles/ambulance","r":["telefonen med 113","m:n113"],"x":[["telefonen med 110","m:n110"],["telefonen med 112","m:n112"]],"f":"yB","at":1},
  {"q":"Når må vi ringe etter hjelp med én gang?","r":["en som har falt gjennom isen","a:isvak"],"x":[["en blyant som er brukket","a:bruten"],["en bamse som er borte","a:tappat"]],"f":"yB","at":0}
 ] },
 'K-213': { A: [
  {"q":"Bakeren er på jobb. Hva lager bakeren?","l":"occupations/baker","r":["brød","At the Supermarket/bread"],"x":[["et brev","post office/envelope"],["en hammer","tools/hammer"]],"f":"A","at":1},
  {"q":"Bonden er på jobb. Hva kjører bonden?","l":"occupations/farmer","r":["en traktor","vehicles/tractor"],"x":[["en brannbil","vehicles/fire_truck"],["en buss","vehicles/bus"]],"f":"A","at":0}
 ], B: [
  {"q":"Snekkeren er på jobb. Hva bruker snekkeren?","l":"occupations/carpenter","r":["en hammer","tools/hammer"],"x":[["ei saks","classroom/scissors"],["et brev","post office/envelope"]],"f":"B","at":2},
  {"q":"Brannkonstabelen er på jobb. Hva kjører hun eller han?","l":"occupations/firefighter","r":["en brannbil","vehicles/fire_truck"],"x":[["en traktor","vehicles/tractor"],["en buss","vehicles/bus"]],"f":"B","at":1}
 ], yA: [
  {"q":"Katten er syk. Hvem hjelper den?","l":"pets/cat","r":["veterinæren","occupations/veterinarian"],"x":[["bakeren","occupations/baker"],["frisøren","occupations/barber"]],"f":"yA","at":2},
  {"q":"Det brenner. Hvem slokker?","l":"m:huset_brenner","r":["brannkonstabelen","occupations/firefighter"],"x":[["bonden","occupations/farmer"],["kokken","occupations/chef"]],"f":"yA","at":0}
 ], yB: [
  {"q":"Håret er for langt. Hvem klipper det?","l":"body parts/hair","r":["frisøren","occupations/barber"],"x":[["bonden","occupations/farmer"],["postbudet","occupations/mail_carrier"]],"f":"yB","at":0},
  {"q":"Bilen er i stykker. Hvem reparerer den?","l":"vehicles/car","r":["mekanikeren","occupations/mechanic"],"x":[["bakeren","occupations/baker"],["veterinæren","occupations/veterinarian"]],"f":"yB","at":2}
 ] },
 'K-777': { A: [
  {"q":"En T-bane. Mest i byen, mest på bygda eller begge steder?","l":"x:tbane","s":"K-777-2","r":0,"f":"A"},
  {"q":"Ei ku på beite. Mest i byen, mest på bygda eller begge steder?","l":"x:koewei","s":"K-777-2","r":1,"f":"A"}
 ], B: [
  {"q":"En kornåker. Mest i byen, mest på bygda eller begge steder?","l":"x:graanveld","s":"K-777-2","r":1,"f":"B"},
  {"q":"En hund. Mest i byen, mest på bygda eller begge steder?","l":"pets/dog","s":"K-777-2","r":2,"f":"B"}
 ], yA: [
  {"q":"En saueflokk. Mest i byen, mest på bygda eller begge steder?","l":"x:saueflokk","s":"K-777-2","r":1,"f":"yA"},
  {"q":"En trikk. Mest i byen, mest på bygda eller begge steder?","l":"x:tram","s":"K-777-2","r":0,"f":"yA"}
 ], yB: [
  {"q":"Et parkeringshus. Mest i byen, mest på bygda eller begge steder?","l":"x:parkeergarage","s":"K-777-2","r":0,"f":"yB"},
  {"q":"Høye fjell og store skoger. Mest i byen, mest på bygda eller begge steder?","l":"m:landfor","s":"K-777-2","r":1,"f":"yB"}
 ] },
 'K-980': { A: [
  {"q":"Se på spissen av nåla på kartet. Er den på land eller i havet?","l":"x:speld#1050.405","s":"K-980-2","r":0,"f":"A"},
  {"q":"Se på spissen av nåla på kartet. Er den på land eller i havet?","l":"x:speld#747.409","s":"K-980-2","r":1,"f":"A"}
 ], B: [
  {"q":"Se på spissen av nåla på kartet. Er den på land eller i havet?","l":"x:speld#170.473","s":"K-980-2","r":1,"f":"B"},
  {"q":"Se på spissen av nåla på kartet. Er den på land eller i havet?","l":"x:speld#446.211","s":"K-980-2","r":0,"f":"B"}
 ], yA: [
  {"q":"En hval. Bor den på land eller i havet?","l":"animals/whale","s":"K-980-1","r":1,"f":"yA"},
  {"q":"En hest. Bor den på land eller i havet?","l":"farm animals/horse","s":"K-980-1","r":0,"f":"yA"}
 ], yB: [
  {"q":"En traktor. Hører den til på land eller i havet?","l":"vehicles/tractor","s":"K-980-1","r":0,"f":"yB"},
  {"q":"Ei sjøstjerne. Lever den på land eller i havet?","l":"ocean life/starfish","s":"K-980-1","r":1,"f":"yB"}
 ] },
 'K-559': { A: [
  {"q":"Læreren viser oss bokstavene. Hvor er det?","l":"x:time#abc","s":"K-559-2","r":0,"f":"A"},
  {"q":"Vi bygger med klosser til vi blir hentet. Hvor er det?","l":"a:bygger","s":"K-559-2","r":2,"f":"A"}
 ], B: [
  {"q":"Vi sier hei til hverandre. Hvor er det?","l":"a:hej","s":"K-559-2","r":1,"f":"B"},
  {"q":"Vi sitter ved pulten og rekker opp hånden. Hvor er det?","l":"s:doigtleve","s":"K-559-2","r":0,"f":"B"}
 ], yA: [
  {"q":"Læreren viser oss tallene. Hvor er det?","l":"x:time#tall","s":"K-559-2","r":0,"f":"yA"},
  {"q":"Vi vasker hendene. Hvor er det?","l":"a:tvatta#1","s":"K-559-2","r":1,"f":"yA"}
 ], yB: [
  {"q":"Vi rydder etter oss. Hvor er det?","l":"s:range-caisse","s":"K-559-2","r":1,"f":"yB"},
  {"q":"Det ringer, og vi går inn til læreren. Hvor er det?","l":"x:klokke","s":"K-559-2","r":0,"f":"yB"}
 ] },
 'K-812': { cols: 1, A: [
  {"q":"Hvor henger du jakka?","r":["garderoben","x:garderobe"],"x":[["toalettet","s:salle-toilettes"],["gymsalen","x:gymsal"]],"f":"A","at":0},
  {"q":"Hvor låner du ei bok?","r":["biblioteket","s:salle-biblio"],"x":[["garderoben","x:garderobe"],["skolegården","x:skolegaard"]],"f":"A","at":1}
 ], B: [
  {"q":"Hvor går du når du må tisse?","r":["toalettet","s:salle-toilettes"],"x":[["klasserommet","s:salle-classe"],["biblioteket","s:salle-biblio"]],"f":"B","at":1},
  {"q":"Hvor hopper og klatrer du inne?","r":["gymsalen","x:gymsal"],"x":[["toalettet","s:salle-toilettes"],["garderoben","x:garderobe"]],"f":"B","at":0}
 ] },
 'K-725': { cols: 1, A: [
  {"q":"Hvem lærer deg bokstavene?","r":["læreren","x:time#abc"],"x":[["vaktmesteren","x:concierge"],["renholderen","s:qui-entretien"]],"f":"A","at":2},
  {"q":"Hvem er sammen med barna på SFO?","r":["en voksen på SFO","x:sfovoksen"],"x":[["renholderen","s:qui-entretien"],["rektoren","s:qui-directeur"]],"f":"A","at":0}
 ], B: [
  {"q":"Hvem er leder for hele skolen og sitter på kontoret?","r":["rektoren","s:qui-directeur"],"x":[["renholderen","s:qui-entretien"],["læreren","x:time#abc"]],"f":"B","at":0},
  {"q":"Hvem reparerer døra når den er i stykker?","r":["vaktmesteren","x:concierge"],"x":[["læreren","x:time#abc"],["helsesykepleieren","s:qui-infirmiere"]],"f":"B","at":2}
 ], yA: [
  {"q":"En hammer og annet verktøy. Hvem på skolen bruker det på jobben?","l":"tools/hammer","r":["vaktmesteren","x:concierge"],"x":[["læreren","x:time#abc"],["helsesykepleieren","s:qui-infirmiere"]],"f":"yA","at":0},
  {"q":"Hvem på skolen måler hvor høy du er?","l":"tools/tape_measure","r":["helsesykepleieren","s:qui-infirmiere"],"x":[["vaktmesteren","x:concierge"],["læreren","x:time#abc"]],"f":"yA","at":1}
 ], yB: [
  {"q":"En mopp. Hvem på skolen bruker den på jobben?","l":"x:mopp","r":["renholderen","s:qui-entretien"],"x":[["læreren","x:time#abc"],["helsesykepleieren","s:qui-infirmiere"]],"f":"yB","at":1},
  {"q":"Bokstavkort. Hvem på skolen bruker dem på jobben?","l":"x:bokstavkort","r":["læreren","x:time#abc"],"x":[["renholderen","s:qui-entretien"],["vaktmesteren","x:concierge"]],"f":"yB","at":0}
 ] }
};
module.exports = { SIGNS, T };

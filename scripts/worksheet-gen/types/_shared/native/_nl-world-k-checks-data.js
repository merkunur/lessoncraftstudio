/** _nl-world-k-checks-data.js: the cards of the looks (kijkmomenten) of groep 2, natuur en techniek and mens en maatschappij (batch
 *  nl-units-world-k, 2026-12-23). Most questions are those of the pages (types/_shared/native/_nl-world-k-*.js), read by a native
 *  speaker. A, B: the two forms of the look of the unit; yA, yB: the cards of a look of the year. A card: q the question the adult
 *  reads aloud, l the picture asked about, r [word, picture] or the number of the sign, x two wrong pictures, at the place of the
 *  right one, s the row of signs. cols 1: wide cards. */
'use strict';
const SIGNS = {
 "duim": [
  [
   "duim omhoog",
   "thumb:1"
  ],
  [
   "duim omlaag",
   "thumb:0"
  ]
 ],
 "zintuig": [
  [
   "het oog",
   "body parts/eye"
  ],
  [
   "het oor",
   "body parts/ear"
  ],
  [
   "de neus",
   "body parts/nose"
  ],
  [
   "de tong",
   "body parts/tongue"
  ],
  [
   "de hand",
   "body parts/hand"
  ]
 ],
 "K-745-2": [
  [
   "blad",
   "o:feuilles"
  ],
  [
   "vrucht",
   "o:graines-arbre"
  ],
  [
   "iets anders",
   "o:trouvailles"
  ]
 ],
 "K-898-2": [
  [
   "geeft zelf licht",
   "o:ampoule#1"
  ],
  [
   "geeft geen licht",
   "o:ampoule#0"
  ]
 ],
 "K-975-2": [
  [
   "stekker",
   "o:prise"
  ],
  [
   "batterij",
   "a:batteri"
  ],
  [
   "geen stroom",
   "o:ampoule#0"
  ]
 ],
 "K-964-2": [
  [
   "onder de grond",
   "o:sousterre"
  ],
  [
   "aan een plant",
   "o:surplante"
  ],
  [
   "aan een boom",
   "o:surarbre"
  ]
 ],
 "K-688-2": [
  [
   "geen wind",
   "x:lint#0"
  ],
  [
   "een beetje wind",
   "x:lint#1"
  ],
  [
   "harde wind",
   "x:lint#2"
  ]
 ],
 "K-747-2": [
  [
   "het smelt",
   "o:fonte#3"
  ],
  [
   "het blijft ijs",
   "x:ijsblok"
  ]
 ],
 "K-706-2": [
  [
   "flink bewegen",
   "x:rennen"
  ],
  [
   "uitrusten",
   "x:slaapbed"
  ]
 ],
 "K-694-2": [
  [
   "duwen",
   "x:pijl#duw"
  ],
  [
   "trekken",
   "x:pijl#trek"
  ]
 ],
 "K-897-1": [
  [
   "blijft hangen",
   "o:aimant"
  ],
  [
   "blijft liggen",
   "x:magneetleeg"
  ]
 ],
 "bak": [
  [
   "drijft",
   "o:bac#flotte"
  ],
  [
   "zinkt",
   "o:bac#coule"
  ]
 ],
 "K-703-2": [
  [
   "in de zon",
   "o:soleil"
  ],
  [
   "in de schaduw",
   "x:schaduwplek"
  ]
 ],
 "K-850-2": [
  [
   "steen",
   "x:stenen"
  ],
  [
   "zand of aarde",
   "a:jordhog"
  ],
  [
   "water",
   "o:gouttes"
  ]
 ],
 "K-782-2": [
  [
   "blokken",
   "x:bak#blokken"
  ],
  [
   "tekenen",
   "x:bak#potloden"
  ],
  [
   "keuken",
   "x:bak#keuken"
  ]
 ],
 "K-890-2": [
  [
   "tellen",
   "x:weet#tel"
  ],
  [
   "uitproberen",
   "x:weet#proef"
  ],
  [
   "opzoeken",
   "x:weet#boek"
  ]
 ],
 "K-716-2": [
  [
   "vroeger",
   "o:ico-autrefois"
  ],
  [
   "nu",
   "o:ico-aujourdhui"
  ]
 ],
 "expres": [
  [
   "per ongeluk",
   "x:oeps"
  ],
  [
   "expres",
   "x:expresgezicht"
  ]
 ],
 "K-902-3": [
  [
   "snijden",
   "o:ico-coupe"
  ],
  [
   "branden",
   "o:ico-brule"
  ],
  [
   "prikken",
   "o:ico-pique"
  ]
 ],
 "K-970-1": [
  [
   "112 bellen",
   "o:tel112"
  ],
  [
   "geen 112 nodig",
   "o:ico-adulte"
  ]
 ],
 "K-777-2": [
  [
   "vooral stad",
   "o:hab-ville"
  ],
  [
   "allebei",
   "x:beide"
  ],
  [
   "vooral platteland",
   "s:pays-campagne"
  ]
 ],
 "K-980-2": [
  [
   "op het land",
   "o:ico-terre"
  ],
  [
   "in het water",
   "o:ico-mer"
  ]
 ],
 "K-980-1": [
  [
   "op het land",
   "o:ico-terre"
  ],
  [
   "in of op het water",
   "o:ico-mer"
  ]
 ],
 "vervoer": [
  [
   "over land",
   "o:ico-terre"
  ],
  [
   "over het water",
   "o:ico-mer"
  ],
  [
   "door de lucht",
   "o:nuage"
  ]
 ]
};
const T = {
 'K-355': { cols: 1, A: [
  {"q":"De trommel klinkt op de gang. Waarmee merk je dat?","l":"music/drum","s":"zintuig","r":1,"f":"A"},
  {"q":"Je weet dat de citroen zuur is. Waarmee merk je dat?","l":"fruits/lemon","s":"zintuig","r":3,"f":"A"},
  {"q":"De regenboog heeft veel kleuren. Waarmee merk je dat?","l":"weather/rainbow","s":"zintuig","r":0,"f":"A"}
 ], B: [
  {"q":"Je ogen zijn dicht. Het kussen is zacht. Waarmee merk je dat?","l":"furniture/cushion","s":"zintuig","r":4,"f":"B"},
  {"q":"De roos ruikt lekker. Waarmee merk je dat?","l":"o:roseepines","s":"zintuig","r":2,"f":"B"},
  {"q":"De telefoon gaat over in de keuken. Waarmee merk je dat?","l":"around the house/telephone","s":"zintuig","r":1,"f":"B"}
 ], yA: [
  {"q":"De maan staat hoog aan de hemel. Waarmee merk je dat?","l":"camping/moon","s":"zintuig","r":0,"f":"yA"},
  {"q":"Het ijsje smaakt naar aardbei. Waarmee merk je dat?","l":"beach/ice_cream","s":"zintuig","r":3,"f":"yA"}
 ], yB: [
  {"q":"Er brandt iets aan in de oven. Je staat in de gang. Waarmee merk je dat?","l":"around the house/oven","s":"zintuig","r":2,"f":"yB"},
  {"q":"Je hand zit in je rugzak. Je zoekt je sleutel en je kijkt niet. Waarmee vind je hem?","l":"accessories/backpack","s":"zintuig","r":4,"f":"yB"}
 ] },
 'K-215': { A: [
  {"q":"Jij eet met je mond. Waarmee eet een dier?","l":"body parts/mouth","r":["de snavel van een eend","x:deel#eendsnavel"],"x":[["de staart van een vos","x:deel#vossenstaart"],["de vacht van een schaap","x:deel#wol"]],"f":"A","at":0},
  {"q":"Jij loopt op je voeten. Waarop loopt een dier?","l":"body parts/foot","r":["de hoef van een paard","x:deel#hoef"],"x":[["het grote oor van een olifant","x:deel#olifantoor"],["de veren van een vogel","x:deel#veren"]],"f":"A","at":2}
 ], B: [
  {"q":"Jij pakt iets met je hand. Waarmee pakt een dier iets?","l":"body parts/hand","r":["de slurf van een olifant","x:deel#slurf"],"x":[["de hoef van een paard","x:deel#hoef"],["de staart van een vos","x:deel#vossenstaart"]],"f":"B","at":1},
  {"q":"Jij hoort met je oren. Waarmee hoort een dier?","l":"body parts/ear","r":["de oren van een konijn","x:deel#konijnoor"],"x":[["de poot van een kat","x:deel#kattenpoot"],["de schubben van een vis","x:deel#schubben"]],"f":"B","at":2}
 ], yA: [
  {"q":"Jij eet met je mond. Waarmee eet een dier?","l":"body parts/mouth","r":["de bek van een koe","x:deel#koeienbek"],"x":[["de vleugel van een vogel","x:deel#vleugel"],["de schubben van een vis","x:deel#schubben"]],"f":"yA","at":1},
  {"q":"Jij hebt een warme trui. Wat houdt een dier warm?","l":"clothing/sweater","r":["de veren van een vogel","x:deel#veren"],"x":[["de scharen van een krab","x:deel#krab"],["de hoef van een paard","x:deel#hoef"]],"f":"yA","at":0}
 ], yB: [
  {"q":"Jij pakt iets met je hand. Waarmee pakt een dier iets?","l":"body parts/hand","r":["de scharen van een krab","x:deel#krab"],"x":[["de vacht van een schaap","x:deel#wol"],["de schubben van een vis","x:deel#schubben"]],"f":"yB","at":2},
  {"q":"Jij hoort met je oren. Waarmee hoort een dier?","l":"body parts/ear","r":["het grote oor van een olifant","x:deel#olifantoor"],"x":[["de poten van een eend","x:deel#eendenpoot"],["de staart van een vis","x:deel#vin"]],"f":"yB","at":1}
 ] },
 'K-687': { A: [
  {"q":"Dit kind heeft honger. Wat helpt?","l":"a:hungrig","r":["een boterham","x:boterham"],"x":[["zeep","o:savon"],["een muts","clothing/beanie"]],"f":"A","at":2},
  {"q":"Dit kind heeft het koud. Wat helpt?","l":"a:fryser","r":["een winterjas","winter/coat"],"x":[["een badpak","beach/swimsuit"],["een gieter","around the house/watering_can"]],"f":"A","at":1}
 ], B: [
  {"q":"Dit kind is moe en gaapt. Wat helpt?","l":"x:moe","r":["een bed","around the house/bed"],"x":[["een trommel","music/drum"],["een schep","toys/shovel"]],"f":"B","at":0},
  {"q":"Dit kind heeft dorst. Wat helpt?","l":"a:torstig","r":["een glas water","o:verreeau"],"x":[["een kussen","furniture/cushion"],["een boek","classroom/book"]],"f":"B","at":1}
 ] },
 'K-745': { A: [
  {"q":"Dit vonden we bij de wandeling. Is het een blad, een vrucht of iets anders?","l":"miscellaneous/acorn","s":"K-745-2","r":1,"f":"A"},
  {"q":"Dit vonden we bij de wandeling. Is het een blad, een vrucht of iets anders?","l":"o:erable","s":"K-745-2","r":0,"f":"A"}
 ], B: [
  {"q":"Dit lag onder de boom. Is het een blad, een vrucht of iets anders?","l":"su/mossa","s":"K-745-2","r":2,"f":"B"},
  {"q":"Dit lag onder de boom. Is het een blad, een vrucht of iets anders?","l":"su/kastanie","s":"K-745-2","r":1,"f":"B"}
 ] },
 'K-963': { A: [
  {"q":"Dit dier slaapt de hele winter, opgerold onder een hoop bladeren. Wie is dat?","r":["een egel","forest creatures/hedgehog"],"x":[["een koolmees","o:talgoxe"],["een koe","farm animals/cow"]],"f":"A","at":0},
  {"q":"Dit dier vliegt voor de winter naar Afrika. Wie is dat?","r":["een zwaluw","birds 2/swallow"],"x":[["een egel","forest creatures/hedgehog"],["een kip","farm animals/hen"]],"f":"A","at":1}
 ], B: [
  {"q":"Dit dier heeft nootjes verstopt. Het zoekt ze op als het honger heeft. Wie is dat?","r":["een eekhoorn","su/ekorre"],"x":[["een zwaluw","birds 2/swallow"],["een kip","farm animals/hen"]],"f":"B","at":1},
  {"q":"Dit dier slaapt onder de modder in de sloot of onder een stapel hout. Wie is dat?","r":["een kikker","forest creatures/frog"],"x":[["een uil","forest creatures/owl"],["een schaap","farm animals/sheep"]],"f":"B","at":2}
 ], yA: [
  {"q":"Dit dier kruipt in zijn huisje en maakt de deur dicht met slijm. Wie is dat?","r":["een huisjesslak","spring/snail"],"x":[["een haas","su/hare"],["een kat","pets/cat"]],"f":"yA","at":1},
  {"q":"Dit dier zoekt ook in de sneeuw naar muizen. Wie is dat?","r":["een vos","animals/fox"],"x":[["een kikker","forest creatures/frog"],["een huisjesslak","spring/snail"]],"f":"yA","at":2}
 ], yB: [
  {"q":"Dit dier houdt geen winterslaap. Wie zie je ook als het vriest?","r":["een haas","su/hare"],"x":[["een egel","forest creatures/hedgehog"],["een vleermuis","animals/bat"]],"f":"yB","at":2},
  {"q":"Dit dier is er in de winter niet. Het vliegt weg naar een warm land. Wie is dat?","r":["een grutto","n:grutto"],"x":[["een konijn","farm animals/rabbit"],["een merel","su/amsel"]],"f":"yB","at":0}
 ] },
 'K-962': { A: [
  {"q":"Er hangen rijpe appels aan de boom. Welke is dat?","r":["de appelboom in de herfst","t:pommier-automne"],"x":[["de appelboom in de winter","t:pommier-hiver"],["de appelboom in de lente","t:pommier-printemps"]],"f":"A","at":2},
  {"q":"De kastanjeboom is kaal. Welke is dat?","r":["de kastanjeboom in de winter","t:marronnier-hiver"],"x":[["de kastanjeboom in de zomer","t:marronnier-ete"],["de kastanjeboom in de herfst","t:marronnier-automne"]],"f":"A","at":0}
 ], B: [
  {"q":"De bladeren van de kastanjeboom worden geel en bruin. Welke is dat?","r":["de kastanjeboom in de herfst","t:marronnier-automne"],"x":[["de kastanjeboom in de lente","t:marronnier-printemps"],["de kastanjeboom in de winter","t:marronnier-hiver"]],"f":"B","at":0},
  {"q":"Er zit geen blad meer aan de appelboom. Welke is dat?","r":["de appelboom in de winter","t:pommier-hiver"],"x":[["de appelboom in de lente","t:pommier-printemps"],["de appelboom in de zomer","t:pommier-ete"]],"f":"B","at":1}
 ] },
 'K-898': { A: [
  {"q":"Een zaklamp. Geeft dit zelf licht?","l":"tools/flashlight","s":"K-898-2","r":0,"f":"A"},
  {"q":"Een spiegel. Geeft dit zelf licht?","l":"around the house/mirror","s":"K-898-2","r":1,"f":"A"}
 ], B: [
  {"q":"Een knuffel. Geeft dit zelf licht?","l":"toys/teddy_bear","s":"K-898-2","r":1,"f":"B"},
  {"q":"De zon. Geeft dit zelf licht?","l":"o:soleil","s":"K-898-2","r":0,"f":"B"}
 ], yA: [
  {"q":"Een straatlantaarn. Geeft dit zelf licht?","l":"m:lyktestolpe","s":"K-898-2","r":0,"f":"yA"},
  {"q":"Een stoel. Geeft dit zelf licht?","l":"classroom/chair","s":"K-898-2","r":1,"f":"yA"}
 ], yB: [
  {"q":"Een paraplu. Geeft dit zelf licht?","l":"accessories/umbrella","s":"K-898-2","r":1,"f":"yB"},
  {"q":"Een fietslamp. Geeft dit zelf licht?","l":"n:f-voor","s":"K-898-2","r":0,"f":"yB"}
 ] },
 'K-975': { A: [
  {"q":"Een koelkast. Een stekker, een batterij of geen stroom?","l":"o:fil#frigo","s":"K-975-2","r":0,"f":"A"},
  {"q":"Een zaklamp. Een stekker, een batterij of geen stroom?","l":"tools/flashlight","s":"K-975-2","r":1,"f":"A"}
 ], B: [
  {"q":"Een schaar. Een stekker, een batterij of geen stroom?","l":"classroom/scissors","s":"K-975-2","r":2,"f":"B"},
  {"q":"Een stofzuiger. Een stekker, een batterij of geen stroom?","l":"o:fil#aspirateur","s":"K-975-2","r":0,"f":"B"}
 ], yA: [
  {"q":"Een horloge. Een stekker, een batterij of geen stroom?","l":"accessories/watch","s":"K-975-2","r":1,"f":"yA"},
  {"q":"Een fluit. Een stekker, een batterij of geen stroom?","l":"music/flute","s":"K-975-2","r":2,"f":"yA"}
 ], yB: [
  {"q":"Een garde. Een stekker, een batterij of geen stroom?","l":"kitchen tools/whisk","s":"K-975-2","r":2,"f":"yB"},
  {"q":"Een wasmachine. Een stekker, een batterij of geen stroom?","l":"o:fil#laveLinge","s":"K-975-2","r":0,"f":"yB"}
 ] },
 'K-964': { A: [
  {"q":"Een wortel. Waar groeit dit?","l":"vegetables/carrot","s":"K-964-2","r":0,"f":"A"},
  {"q":"Een appel. Waar groeit dit?","l":"fruits/apple","s":"K-964-2","r":2,"f":"A"}
 ], B: [
  {"q":"Een peer. Waar groeit dit?","l":"fruits/pear","s":"K-964-2","r":2,"f":"B"},
  {"q":"Een komkommer. Waar groeit dit?","l":"vegetables/cucumber","s":"K-964-2","r":1,"f":"B"}
 ], yA: [
  {"q":"Een pompoen. Waar groeit dit?","l":"vegetables/pumpkin","s":"K-964-2","r":1,"f":"yA"},
  {"q":"Een radijs. Waar groeit dit?","l":"vegetables/radish","s":"K-964-2","r":0,"f":"yA"}
 ], yB: [
  {"q":"Een biet. Waar groeit dit?","l":"vegetables/beetroot","s":"K-964-2","r":0,"f":"yB"},
  {"q":"Een pruim. Waar groeit dit?","l":"fruits/plum","s":"K-964-2","r":2,"f":"yB"}
 ] },
 'K-094': { A: [
  {"q":"Waar begint kaas?","l":"n:kaas","r":["de koe in de wei","farm animals/cow"],"x":[["de winkel","n:supermarkt"],["een kip","farm animals/hen"]],"f":"A","at":1},
  {"q":"Waar begint brood?","l":"At the Supermarket/bread","r":["het graan op het land","a:falt"],"x":[["de bakker","occupations/baker"],["een kip","farm animals/hen"]],"f":"A","at":2}
 ], B: [
  {"q":"Waar begint appelmoes?","l":"o:compote","r":["de appelboom","t:pommier-automne"],"x":[["de winkel","n:supermarkt"],["de koe in de wei","farm animals/cow"]],"f":"B","at":2},
  {"q":"Waar begint een ei?","l":"At the Supermarket/egg","r":["een kip","farm animals/hen"],"x":[["de eierdoos","o:boiteoeufs"],["het graan op het land","a:falt"]],"f":"B","at":0}
 ], yA: [
  {"q":"Waar begint honing?","l":"breakfast/honey","r":["de bij","su/honungsbi"],"x":[["de winkel","n:supermarkt"],["een kip","farm animals/hen"]],"f":"yA","at":2},
  {"q":"Waar begint boter?","l":"breakfast/butter","r":["de koe","farm animals/cow"],"x":[["het graan op het land","a:falt"],["de winkel","n:supermarkt"]],"f":"yA","at":1}
 ], yB: [
  {"q":"Waar begint aardbeienjam?","l":"breakfast/jam","r":["de aardbeienplant","w:smultron"],"x":[["de koe in de wei","farm animals/cow"],["de fabriek","n:fabriek"]],"f":"yB","at":0},
  {"q":"Waar beginnen chips?","l":"At the Supermarket/potato_chips","r":["de aardappelplant","x:aardappelplant"],"x":[["een kip","farm animals/hen"],["de winkel","n:supermarkt"]],"f":"yB","at":1}
 ] },
 'K-690': { A: [
  {"q":"Het regent hard. Wat trek je aan?","l":"weather/rainy","r":["een regenjas","clothing/raincoat"],"x":[["een badpak","beach/swimsuit"],["een pyjama","clothing/pajamas"]],"f":"A","at":0},
  {"q":"De zon brandt. Wat zet je op?","l":"weather/sunny","r":["een zonnehoed","beach/sun_hat"],"x":[["een muts","clothing/beanie"],["een sjaal","clothing/scarf"]],"f":"A","at":1}
 ], B: [
  {"q":"Het vriest en er waait een koude wind. Wat houdt je lekker warm?","l":"weather/cold","r":["een sjaal","clothing/scarf"],"x":[["sandalen","beach/sandals"],["een badpak","beach/swimsuit"]],"f":"B","at":1},
  {"q":"Er staan diepe plassen. Wat trek je aan je voeten?","l":"spring/puddle","r":["regenlaarzen","weather/rain_boots"],"x":[["sandalen","beach/sandals"],["een zonnehoed","beach/sun_hat"]],"f":"B","at":2}
 ], yA: [
  {"q":"Het vriest. Wat zet je op je hoofd?","l":"winter/icicle","r":["een muts","clothing/beanie"],"x":[["een zonnehoed","beach/sun_hat"],["sokken","w:strumpor"]],"f":"yA","at":1},
  {"q":"Het is heet. Wat laat je thuis?","l":"weather/sunny","r":["een winterjas","winter/coat"],"x":[["een zonnehoed","beach/sun_hat"],["een T-shirt","clothing/t-shirt"]],"f":"yA","at":2}
 ], yB: [
  {"q":"Het is een koele herfstdag. Wat trek je over je T-shirt aan?","l":"s:automne#1","r":["een warme trui","clothing/sweater"],"x":[["een badpak","beach/swimsuit"],["sandalen","beach/sandals"]],"f":"yB","at":2},
  {"q":"Het sneeuwt. Wat laat je thuis?","l":"winter/snowman","r":["sandalen","beach/sandals"],"x":[["een muts","clothing/beanie"],["een winterjas","winter/coat"]],"f":"yB","at":0}
 ] },
 'K-688': { A: [
  {"q":"Hoe hard waait het? Kijk naar de vlag.","l":"x:wind#2","s":"K-688-2","r":2,"f":"A"},
  {"q":"Hoe hard waait het? Kijk naar de was.","l":"x:wind#3","s":"K-688-2","r":0,"f":"A"}
 ], B: [
  {"q":"Hoe hard waait het? Kijk naar de windzak.","l":"x:wind#10","s":"K-688-2","r":1,"f":"B"},
  {"q":"Hoe hard waait het? Kijk naar de boom.","l":"x:wind#8","s":"K-688-2","r":2,"f":"B"}
 ], yA: [
  {"q":"Hoe hard waait het? Kijk naar de windzak.","l":"x:wind#9","s":"K-688-2","r":0,"f":"yA"},
  {"q":"Hoe hard waait het? Kijk naar de was.","l":"x:wind#5","s":"K-688-2","r":2,"f":"yA"}
 ], yB: [
  {"q":"Hoe hard waait het? Kijk naar de boom.","l":"x:wind#6","s":"K-688-2","r":0,"f":"yB"},
  {"q":"Hoe hard waait het? Kijk naar de vlag.","l":"x:wind#1","s":"K-688-2","r":1,"f":"yB"}
 ] },
 'K-747': { A: [
  {"q":"Het ijsblokje ligt in de zon. Smelt het of blijft het ijs?","l":"s:g-soleil","s":"K-747-2","r":0,"f":"A"},
  {"q":"Het ijsblokje ligt in de vriezer. Smelt het of blijft het ijs?","l":"s:g-congel","s":"K-747-2","r":1,"f":"A"}
 ], B: [
  {"q":"De schaatsbaan is glad en het vriest. Smelt het of blijft het ijs?","l":"s:patinoire","s":"K-747-2","r":1,"f":"B"},
  {"q":"Je houdt het ijsblokje in je hand. Smelt het of blijft het ijs?","l":"s:g-main","s":"K-747-2","r":0,"f":"B"}
 ] },
 'K-706': { A: [
  {"q":"Fietsen. Beweegt het lichaam flink of rust het uit?","l":"a:cyklar","s":"K-706-2","r":0,"f":"A"},
  {"q":"Slapen. Beweegt het lichaam flink of rust het uit?","l":"a:sover","s":"K-706-2","r":1,"f":"A"}
 ], B: [
  {"q":"Voorlezen op de bank. Beweegt het lichaam flink of rust het uit?","l":"a:saga","s":"K-706-2","r":1,"f":"B"},
  {"q":"Voetballen. Beweegt het lichaam flink of rust het uit?","l":"a:fotboll","s":"K-706-2","r":0,"f":"B"}
 ], yA: [
  {"q":"Dansen. Beweegt het lichaam flink of rust het uit?","l":"a:dansar","s":"K-706-2","r":0,"f":"yA"},
  {"q":"Rustig een boek kijken. Beweegt het lichaam flink of rust het uit?","l":"a:lashorna","s":"K-706-2","r":1,"f":"yA"}
 ], yB: [
  {"q":"Een verhaaltje in bed. Beweegt het lichaam flink of rust het uit?","l":"s:saga","s":"K-706-2","r":1,"f":"yB"},
  {"q":"Klimmen. Beweegt het lichaam flink of rust het uit?","l":"w:klattra","s":"K-706-2","r":0,"f":"yB"}
 ] },
 'K-994': { cols: 1, A: [
  {"q":"Er zit een gaatje in mijn kies. Wie maakt mijn kies weer heel?","l":"x:kiespijn","r":["de tandarts","n:tandarts"],"x":[["de jeugdarts","x:zorg#jeugdarts"],["de huisarts","x:zorg#huisarts"]],"f":"A","at":2},
  {"q":"Mijn oor doet al drie dagen pijn. Wie kijkt in mijn oor?","l":"x:oorpijn","r":["de huisarts","x:zorg#huisarts"],"x":[["de tandarts","n:tandarts"],["het ziekenhuis","x:zorg#ziekenhuis"]],"f":"A","at":1}
 ], B: [
  {"q":"Mijn arm is gebroken en er moet gips om. Waar ga ik naartoe?","l":"x:gebrokenarm","r":["het ziekenhuis","x:zorg#ziekenhuis"],"x":[["de tandarts","n:tandarts"],["de jeugdarts","x:zorg#jeugdarts"]],"f":"B","at":0},
  {"q":"Ik laat mijn tanden nakijken, ook als ze geen pijn doen. Bij wie?","l":"body parts/tooth","r":["de tandarts","n:tandarts"],"x":[["de huisarts","x:zorg#huisarts"],["het ziekenhuis","x:zorg#ziekenhuis"]],"f":"B","at":1}
 ] },
 'K-800': { A: [
  {"q":"Het kind koelt de prik met een nat washandje. Is dat slim?","l":"x:koelen#3","s":"duim","r":0,"f":"A"},
  {"q":"Er is hoofdluis in de klas. De kinderen ruilen hun mutsen. Is dat slim?","l":"x:mutsruil#0","s":"duim","r":1,"f":"A"}
 ], B: [
  {"q":"De bult jeukt. Het kind krabt hem open. Is dat slim?","l":"x:krabben#1","s":"duim","r":1,"f":"B"},
  {"q":"Een volwassene kamt het haar van het kind met een netenkam. Is dat slim?","l":"x:luiskam#1","s":"duim","r":0,"f":"B"}
 ] },
 'K-691': { A: [
  {"q":"Wat eet een koe?","l":"farm animals/cow","r":["gras","spring/grass"],"x":[["een muis","forest creatures/mouse"],["een visje","n:stekelbaars"]],"f":"A","at":0},
  {"q":"Wat eet een reiger?","l":"n:reiger","r":["een visje","n:stekelbaars"],"x":[["hooi","o:balleronde"],["hazelnoten","su/hassel"]],"f":"A","at":1}
 ], B: [
  {"q":"Wat eet een uil?","l":"forest creatures/owl","r":["een muis","forest creatures/mouse"],"x":[["gras","spring/grass"],["een bloem met nectar","su/pflanze-rotklee"]],"f":"B","at":1},
  {"q":"Wat eet een merel?","l":"su/amsel","r":["een regenworm","su/daggmask"],"x":[["hooi","o:balleronde"],["een muis","forest creatures/mouse"]],"f":"B","at":2}
 ], yA: [
  {"q":"Wat eet een konijn?","l":"farm animals/rabbit","r":["gras","spring/grass"],"x":[["een muis","forest creatures/mouse"],["een visje","n:stekelbaars"]],"f":"yA","at":1},
  {"q":"Wat eet een bij?","l":"su/honungsbi","r":["een bloem met nectar","su/pflanze-rotklee"],"x":[["een muis","forest creatures/mouse"],["hazelnoten","su/hassel"]],"f":"yA","at":2}
 ], yB: [
  {"q":"Wat eet een vos?","l":"animals/fox","r":["een muis","forest creatures/mouse"],"x":[["hooi","w:ho"],["gras","spring/grass"]],"f":"yB","at":2},
  {"q":"Dit zijn bladluizen, hooi en een visje. Wat eet een lieveheersbeestje?","l":"su/nyckelpiga-ovan","r":["bladluizen","su/rosier-pucerons"],"x":[["hooi","o:balleronde"],["een visje","n:stekelbaars"]],"f":"yB","at":0}
 ] },
 'K-971': { A: [
  {"q":"Het kind geeft de slak een blaadje sla. Is dat fijn voor de slak?","l":"s:e-salade#1","s":"duim","r":0,"f":"A"},
  {"q":"Het kind schudt met de bak. Is dat fijn voor de slak?","l":"s:e-secoue#3","s":"duim","r":1,"f":"A"}
 ], B: [
  {"q":"De bak blijft in de volle zon staan. Is dat fijn voor de slak?","l":"s:e-soleil#4","s":"duim","r":1,"f":"B"},
  {"q":"Het kind zet de slak voorzichtig neer. Is dat fijn voor de slak?","l":"s:e-pose#5","s":"duim","r":0,"f":"B"}
 ], yA: [
  {"q":"Het kind kijkt alleen, met een loep. Is dat goed voor de slak?","l":"s:e-regarde#3","s":"duim","r":0,"f":"yA"},
  {"q":"De kat moet plassen. Waar gaat ze heen?","l":"farm animals/cat","r":["een kattenbak","w:kattlada"],"x":[["een bed","around the house/bed"],["schoenen","x:schoenen"]],"f":"yA","at":1}
 ], yB: [
  {"q":"Het kind geeft de slak een snoepje. Is dat fijn voor de slak?","l":"s:e-bonbon#6","s":"duim","r":1,"f":"yB"},
  {"q":"Het is een warme dag. Wat heeft de hond nodig?","l":"farm animals/dog","r":["een bak vers water","w:vattenskal"],"x":[["een sjaal","clothing/scarf"],["hooi","w:ho"]],"f":"yB","at":0}
 ] },
 'K-996': { cols: 1, A: [
  {"q":"Wat gebeurt er het eerst?","r":["de kip op het ei","x:kuiken#1"],"x":[["een barstje in het ei","x:kuiken#3"],["het droge, gele kuikentje","x:kuiken#5"]],"f":"A","at":1},
  {"q":"Er is een barstje in het ei gekomen. Wat komt daarna?","r":["het natte kuikentje","x:kuiken#4"],"x":[["het kuikentje in het ei","x:kuiken#2"],["de kip op het ei","x:kuiken#1"]],"f":"A","at":0}
 ], B: [
  {"q":"Wat komt als laatste?","r":["het droge, gele kuikentje","x:kuiken#5"],"x":[["het kuikentje in het ei","x:kuiken#2"],["een barstje in het ei","x:kuiken#3"]],"f":"B","at":2},
  {"q":"De kip broedt al dagen. Wat gebeurt er nu in het ei?","r":["het kuikentje in het ei","x:kuiken#2"],"x":[["het natte kuikentje","x:kuiken#4"],["het droge, gele kuikentje","x:kuiken#5"]],"f":"B","at":1}
 ] },
 'K-694': { A: [
  {"q":"Kijk naar de winkelwagen. Is dat duwen of trekken?","l":"a:k_kart","s":"K-694-2","r":0,"f":"A"},
  {"q":"Kijk naar de slee. Is dat duwen of trekken?","l":"a:d_pulka","s":"K-694-2","r":1,"f":"A"}
 ], B: [
  {"q":"Kijk naar het touw. Is dat duwen of trekken?","l":"a:d_rep","s":"K-694-2","r":1,"f":"B"},
  {"q":"Kijk naar de kinderwagen. Is dat duwen of trekken?","l":"a:k_barnvagn","s":"K-694-2","r":0,"f":"B"}
 ], yA: [
  {"q":"Kijk naar de kruiwagen. Is dat duwen of trekken?","l":"a:k_skottkarra","s":"K-694-2","r":0,"f":"yA"},
  {"q":"Kijk naar het wagentje. Is dat duwen of trekken?","l":"a:d_vagn","s":"K-694-2","r":1,"f":"yA"}
 ], yB: [
  {"q":"Kijk naar de la. Is dat duwen of trekken?","l":"a:d_lada","s":"K-694-2","r":1,"f":"yB"},
  {"q":"Kijk naar de zware doos. Is dat duwen of trekken?","l":"a:k_lada","s":"K-694-2","r":0,"f":"yB"}
 ] },
 'K-897': { A: [
  {"q":"De spijker is van ijzer. Blijft hij hangen aan de magneet?","l":"tools/nail","s":"K-897-1","r":0,"f":"A"},
  {"q":"Het blok is van hout. Blijft het hangen aan de magneet?","l":"o:cubebois","s":"K-897-1","r":1,"f":"A"}
 ], B: [
  {"q":"Een kurk. Blijft die hangen aan de magneet?","l":"o:bouchon","s":"K-897-1","r":1,"f":"B"},
  {"q":"De schroef is van ijzer. Blijft hij hangen aan de magneet?","l":"o:visacier","s":"K-897-1","r":0,"f":"B"}
 ] },
 'K-825': { A: [
  {"q":"We willen de poten van een mier goed zien. Wat pak je?","r":["een loep","o:lupp"],"x":[["een hamer","tools/hammer"],["een fluit","music/flute"]],"f":"A","at":1},
  {"q":"We willen weten hoe lang het lint is. Wat pak je?","r":["een liniaal","classroom/ruler"],"x":[["een gieter","around the house/watering_can"],["een loep","o:lupp"]],"f":"A","at":2}
 ], B: [
  {"q":"We willen in een donker hoekje kijken. Wat pak je?","r":["een zaklamp","tools/flashlight"],"x":[["een spons","kitchen tools/sponge"],["een schep","toys/shovel"]],"f":"B","at":2},
  {"q":"We willen weten of een kind koorts heeft. Wat pak je?","r":["een thermometer","hospital/thermometer"],"x":[["een schaar","classroom/scissors"],["een liniaal","classroom/ruler"]],"f":"B","at":0}
 ] },
 'K-972': { A: [
  {"q":"De aarde is droog. Wat heb je nodig?","r":["een gieter","around the house/watering_can"],"x":[["een hark","around the house/rake"],["een mandje","o:paniervide"]],"f":"A","at":0},
  {"q":"We oogsten de radijsjes. Waar leggen we ze in?","r":["een mandje","o:paniervide"],"x":[["een hark","around the house/rake"],["een gieter","around the house/watering_can"]],"f":"A","at":1}
 ], B: [
  {"q":"We halen de bladeren bij elkaar. Waarmee?","r":["een hark","around the house/rake"],"x":[["een zakje zaad","o:sachetgraines"],["een gieter","around the house/watering_can"]],"f":"B","at":1},
  {"q":"We zetten het kleine plantje op de vensterbank. Waarin?","r":["een pot met aarde","o:pot"],"x":[["een hark","around the house/rake"],["een schepje","toys/shovel"]],"f":"B","at":2}
 ] },
 'K-973': { A: [
  {"q":"Wie heeft er zes poten?","r":["een mier","su/myra-ovan"],"x":[["een regenworm","su/daggmask"],["een spin","su/spindel-ovan"]],"f":"A","at":2},
  {"q":"Ik heb acht poten. Wie ben ik?","r":["een spin","su/spindel-ovan"],"x":[["een mier","su/myra-ovan"],["een huisjesslak","spring/snail"]],"f":"A","at":0}
 ], B: [
  {"q":"Ik heb geen poten en ik draag mijn huis mee. Wie ben ik?","r":["een huisjesslak","spring/snail"],"x":[["een mier","su/myra-ovan"],["een spin","su/spindel-ovan"]],"f":"B","at":0},
  {"q":"Ik heb veertien poten en ik zit graag onder een natte steen. Wie ben ik?","r":["een pissebed","o:cloporte"],"x":[["een mier","su/myra-ovan"],["een naaktslak","su/snigel"]],"f":"B","at":1}
 ], yA: [
  {"q":"Ik heb zes poten en ik ben rood met stippen. Wie ben ik?","r":["een lieveheersbeestje","su/nyckelpiga-ovan"],"x":[["een spin","su/spindel-ovan"],["een pissebed","o:cloporte"]],"f":"yA","at":0},
  {"q":"Wie heeft er geen poten?","r":["een naaktslak","su/snigel"],"x":[["een libel","su/trollslanda-ovan"],["een spin","su/spindel-ovan"]],"f":"yA","at":1}
 ], yB: [
  {"q":"Tel goed. Wie heeft er meer dan zes poten?","r":["een spin","su/spindel-ovan"],"x":[["een hommel","su/humla-ovan"],["een huisjesslak","spring/snail"]],"f":"yB","at":1},
  {"q":"Ik heb zes poten en ik spring heel ver. Wie ben ik?","r":["een sprinkhaan","x:sprinkhaan"],"x":[["een huisjesslak","spring/snail"],["een regenworm","su/daggmask"]],"f":"yB","at":0}
 ] },
 'K-692': { cols: 1, A: [
  {"q":"Waar woont een eekhoorn?","l":"su/ekorre","r":["het bos","x:plek#bos"],"x":[["de sloot","x:plek#sloot"],["onder de grond","x:plek#grond"]],"f":"A","at":1},
  {"q":"Waar legt een kikker haar eitjes?","l":"forest creatures/frog","r":["de sloot","x:plek#sloot"],"x":[["het bos","x:plek#bos"],["de zee","x:plek#zee"]],"f":"A","at":0}
 ], B: [
  {"q":"Waar woont een regenworm?","l":"su/daggmask","r":["onder de grond","x:plek#grond"],"x":[["de sloot","x:plek#sloot"],["de zee","x:plek#zee"]],"f":"B","at":2},
  {"q":"Waar woont een haas?","l":"su/hare","r":["het weiland","x:plek#weiland"],"x":[["de sloot","x:plek#sloot"],["de zee","x:plek#zee"]],"f":"B","at":1}
 ] },
 'K-749': { A: [
  {"q":"Kijk goed naar deze toren. Blijft hij staan?","l":"x:toren#breed","s":"duim","r":0,"f":"A"},
  {"q":"Kijk waar de toren op staat. Blijft hij staan?","l":"x:toren#bal","s":"duim","r":1,"f":"A"}
 ], B: [
  {"q":"Kijk goed naar deze toren. Blijft hij staan?","l":"x:toren#scheef","s":"duim","r":1,"f":"B"},
  {"q":"Kijk goed naar dit huis. Blijft het staan?","l":"x:toren#huis","s":"duim","r":0,"f":"B"}
 ] },
 'K-748': { A: [
  {"q":"Je knipt een strook papier af. Wat pak je?","r":["een schaar","classroom/scissors"],"x":[["een lepel","kitchen tools/spoon"],["een bezem","around the house/broom"]],"f":"A","at":2},
  {"q":"Je geeft de plantjes water. Wat pak je?","r":["een gieter","around the house/watering_can"],"x":[["een hamer","tools/hammer"],["een garde","kitchen tools/whisk"]],"f":"A","at":1}
 ], B: [
  {"q":"Je doet de voordeur op slot. Wat pak je?","r":["een sleutel","around the house/key"],"x":[["een kam","around the house/comb"],["een vork","around the house/fork"]],"f":"B","at":0},
  {"q":"Je veegt de kruimels van de vloer. Wat pak je?","r":["een bezem","around the house/broom"],"x":[["een liniaal","classroom/ruler"],["een sleutel","around the house/key"]],"f":"B","at":1}
 ], yA: [
  {"q":"Je zoekt iets in het donker. Wat pak je?","r":["een zaklamp","tools/flashlight"],"x":[["een gum","classroom/eraser"],["een schep","toys/shovel"]],"f":"yA","at":0},
  {"q":"Je wilt een schilderij maken met verf. Wat pak je?","r":["een kwast","o:pinceau"],"x":[["een vork","around the house/fork"],["een kam","around the house/comb"]],"f":"yA","at":2}
 ], yB: [
  {"q":"Je slaat met een volwassene een spijker in het hout. Wat pak je?","r":["een hamer","tools/hammer"],"x":[["een kam","around the house/comb"],["een gieter","around the house/watering_can"]],"f":"yB","at":1},
  {"q":"Je eet een kom soep. Wat pak je?","r":["een lepel","kitchen tools/spoon"],"x":[["een liniaal","classroom/ruler"],["een schaar","classroom/scissors"]],"f":"yB","at":2}
 ] },
 'K-976': { A: [
  {"q":"Er zit een gat in de sok. Wat pak je?","l":"o:chaussettetrou","r":["naald en draad","o:aiguillefil"],"x":[["een rol plakband","classroom/tape"],["een pomp","a:pump"]],"f":"A","at":1},
  {"q":"De bal is zacht. Er moet lucht in. Wat pak je?","l":"o:air#football.0","r":["een pomp","a:pump"],"x":[["een schroevendraaier","tools/screwdriver"],["een lijmpot","classroom/glue"]],"f":"A","at":2}
 ], B: [
  {"q":"De stoel wiebelt. Er zit een schroef los. Wat pak je?","l":"o:chaisevis","r":["een schroevendraaier","tools/screwdriver"],"x":[["een rol plakband","classroom/tape"],["een lijmpot","classroom/glue"]],"f":"B","at":2},
  {"q":"Het oor is van de mok af. Wat pak je?","l":"o:tassecarton","r":["een lijmpot","classroom/glue"],"x":[["een pomp","a:pump"],["een hamer","tools/hammer"]],"f":"B","at":0}
 ], yA: [
  {"q":"De knoop is van de jas. Wat pak je?","l":"o:manteaubouton","r":["naald en draad","o:aiguillefil"],"x":[["een pomp","a:pump"],["een hamer","tools/hammer"]],"f":"yA","at":2},
  {"q":"Er zit een schroef los in de kast. Wat pak je?","r":["een schroevendraaier","tools/screwdriver"],"x":[["naald en draad","o:aiguillefil"],["een rol plakband","classroom/tape"]],"f":"yA","at":1}
 ], yB: [
  {"q":"Het dakje van het vogelhuisje is los. Wat pak je?","l":"o:nichoircasse","r":["een hamer","tools/hammer"],"x":[["een rol plakband","classroom/tape"],["een gieter","around the house/watering_can"]],"f":"yB","at":0},
  {"q":"De zaklamp doet het niet meer. De stroom is op. Wat pak je?","l":"tools/flashlight","r":["nieuwe batterijen","a:batteri"],"x":[["een pomp","a:pump"],["een lijmpot","classroom/glue"]],"f":"yB","at":1}
 ] },
 'K-384': { A: [
  {"q":"Een appel. Drijft dit of zinkt dit?","l":"fruits/apple","s":"bak","r":0,"f":"A"},
  {"q":"Een steen. Drijft dit of zinkt dit?","l":"o:caillou","s":"bak","r":1,"f":"A"}
 ], B: [
  {"q":"Een sleutel van ijzer. Drijft dit of zinkt dit?","l":"o:clefer","s":"bak","r":1,"f":"B"},
  {"q":"Een kurk. Drijft dit of zinkt dit?","l":"o:bouchon","s":"bak","r":0,"f":"B"}
 ] },
 'K-974': { cols: 1, A: [
  {"q":"Welk bootje draagt de meeste knikkers?","r":["een bootje met 7 knikkers","x:laad#0-7"],"x":[["een bootje met 4 knikkers","x:laad#0-4"],["een bootje met 5 knikkers","x:laad#0-5"]],"f":"A","at":2},
  {"q":"Welk bootje draagt de minste knikkers?","r":["een bootje met 3 knikkers","x:laad#1-3"],"x":[["een bootje met 6 knikkers","x:laad#1-6"],["een bootje met 5 knikkers","x:laad#1-5"]],"f":"A","at":0}
 ], B: [
  {"q":"Welk bootje draagt de minste knikkers?","r":["een bootje met 4 knikkers","x:laad#2-4"],"x":[["een bootje met 8 knikkers","x:laad#2-8"],["een bootje met 6 knikkers","x:laad#2-6"]],"f":"B","at":0},
  {"q":"Welk bootje draagt de meeste knikkers?","r":["een bootje met 6 knikkers","x:laad#0-6"],"x":[["een bootje met 3 knikkers","x:laad#0-3"],["een bootje met 4 knikkers","x:laad#0-4"]],"f":"B","at":2}
 ], yA: [
  {"q":"Welk bootje draagt de meeste knikkers?","r":["een bootje met 9 knikkers","x:laad#1-9"],"x":[["een bootje met 7 knikkers","x:laad#1-7"],["een bootje met 6 knikkers","x:laad#1-6"]],"f":"yA","at":0},
  {"q":"Welk bootje draagt de minste knikkers?","r":["een bootje met 2 knikkers","x:laad#2-2"],"x":[["een bootje met 5 knikkers","x:laad#2-5"],["een bootje met 3 knikkers","x:laad#2-3"]],"f":"yA","at":1}
 ], yB: [
  {"q":"Welk bootje draagt de minste knikkers?","r":["een bootje met 5 knikkers","x:laad#0-5"],"x":[["een bootje met 8 knikkers","x:laad#0-8"],["een bootje met 7 knikkers","x:laad#0-7"]],"f":"yB","at":1},
  {"q":"Welk bootje draagt de meeste knikkers?","r":["een bootje met 8 knikkers","x:laad#2-8"],"x":[["een bootje met 5 knikkers","x:laad#2-5"],["een bootje met 6 knikkers","x:laad#2-6"]],"f":"yB","at":0}
 ] },
 'K-703': { A: [
  {"q":"Kijk naar de bank. In de zon of in de schaduw?","l":"a:bankskugga","s":"K-703-2","r":1,"f":"A"},
  {"q":"Kijk naar de steen. In de zon of in de schaduw?","l":"a:stensol","s":"K-703-2","r":0,"f":"A"}
 ], B: [
  {"q":"Kijk naar de zandbak. In de zon of in de schaduw?","l":"a:sandsol","s":"K-703-2","r":0,"f":"B"},
  {"q":"Kijk naar het ijsblokje. In de zon of in de schaduw?","l":"s:g-ombre","s":"K-703-2","r":1,"f":"B"}
 ] },
 'K-850': { A: [
  {"q":"Waar is de muur van? Steen, zand of aarde, of water?","l":"x:voel#muur","s":"K-850-2","r":0,"f":"A"},
  {"q":"Waar vaart de boot op? Steen, zand of aarde, of water?","l":"n:rivier","s":"K-850-2","r":2,"f":"A"}
 ], B: [
  {"q":"Waar groeit de plant in? Steen, zand of aarde, of water?","l":"a:planta","s":"K-850-2","r":1,"f":"B"},
  {"q":"Waar is het hunebed van? Steen, zand of aarde, of water?","l":"x:hunebed","s":"K-850-2","r":0,"f":"B"}
 ] },
 'K-778': { A: [
  {"q":"Het kind draait de kraan goed dicht. Is dat zuinig?","l":"s:ferme-robinet#1","s":"duim","r":0,"f":"A"},
  {"q":"Er staat één streepje op het papier. Het kind gooit het weg. Is dat zuinig?","l":"s:feuilleajetee#7","s":"duim","r":1,"f":"A"}
 ], B: [
  {"q":"Het kind loopt weg. De kraan loopt nog. Is dat zuinig?","l":"a:kranrinner#0","s":"duim","r":1,"f":"B"},
  {"q":"Het kind tekent ook op de achterkant van het papier. Is dat zuinig?","l":"s:deuxcotes#2","s":"duim","r":0,"f":"B"}
 ], yA: [
  {"q":"Er is niemand in de kamer. De lamp brandt. Is dat zuinig?","l":"s:lumiereseule","s":"duim","r":1,"f":"yA"},
  {"q":"Het kind gooit het snoeppapiertje in de prullenbak. Is dat goed voor de natuur?","l":"s:jette#3","s":"duim","r":0,"f":"yA"}
 ], yB: [
  {"q":"De kinderen sorteren het afval. Is dat goed voor de natuur?","l":"a:sorterar#4","s":"duim","r":0,"f":"yB"},
  {"q":"Het kind laat het lege pakje op de grond liggen. Is dat goed voor de natuur?","l":"s:dechetparc#1","s":"duim","r":1,"f":"yB"}
 ] },
 'K-782': { A: [
  {"q":"Een potlood. In welke bak hoort dit?","l":"classroom/pencil","s":"K-782-2","r":1,"f":"A"},
  {"q":"Een vergiet. In welke bak hoort dit?","l":"kitchen tools/colander","s":"K-782-2","r":2,"f":"A"}
 ], B: [
  {"q":"Een lepel. In welke bak hoort dit?","l":"kitchen tools/spoon","s":"K-782-2","r":2,"f":"B"},
  {"q":"Een dakblok. In welke bak hoort dit?","l":"x:dakblok","s":"K-782-2","r":0,"f":"B"}
 ], yA: [
  {"q":"Een houten blok. In welke bak hoort dit?","l":"o:cubebois","s":"K-782-2","r":0,"f":"yA"},
  {"q":"Een kopje. In welke bak hoort dit?","l":"kitchen tools/cup","s":"K-782-2","r":2,"f":"yA"}
 ], yB: [
  {"q":"Een stift. In welke bak hoort dit?","l":"o:feutre","s":"K-782-2","r":1,"f":"yB"},
  {"q":"Een bord. In welke bak hoort dit?","l":"kitchen tools/plate","s":"K-782-2","r":2,"f":"yB"}
 ] },
 'K-960': { cols: 2, A: [
  {"q":"Kijk wie er iets wil zeggen. Gaat het zoals afgesproken?","l":"s:doigtleve","s":"duim","r":0,"f":"A"},
  {"q":"Kijk naar de gang. Gaat het zoals afgesproken?","l":"s:couloircourt#2","s":"duim","r":1,"f":"A"}
 ], B: [
  {"q":"Het tekenen is klaar. Kijk naar de stiften. Gaat het zoals afgesproken?","l":"s:feutresparterre#4","s":"duim","r":1,"f":"B"},
  {"q":"Kijk naar de schommel. Gaat het zoals afgesproken?","l":"s:balancoire2","s":"duim","r":0,"f":"B"}
 ], yA: [
  {"q":"Het spelen is klaar. Kijk naar de blokken. Gaat het zoals afgesproken?","l":"s:range-caisse","s":"duim","r":0,"f":"yA"},
  {"q":"Kijk naar de rij. Gaat het zoals afgesproken?","l":"s:doublefile","s":"duim","r":1,"f":"yA"}
 ], yB: [
  {"q":"Eén kind houdt alle stiften voor zichzelf. Gaat het zoals afgesproken?","l":"a:tarallt#5","s":"duim","r":1,"f":"yB"},
  {"q":"Kijk naar de gang. Gaat het zoals afgesproken?","l":"s:couloir","s":"duim","r":0,"f":"yB"}
 ] },
 'K-961': { cols: 1, A: [
  {"q":"De lamp in de klas is kapot. Wie kan helpen?","l":"x:kapot#lamp","r":["de conciërge met gereedschap","x:concierge"],"x":[["de jeugdverpleegkundige","s:qui-infirmiere"],["de verkeersouder","n:klaarover"]],"f":"A","at":2},
  {"q":"Ik zoek een boek over dieren. Wie kan helpen?","l":"o:livres","r":["de hulp in de schoolbibliotheek","a:bibliotek"],"x":[["de verkeersouder","n:klaarover"],["de schoonmaker","s:qui-entretien"]],"f":"A","at":0}
 ], B: [
  {"q":"Ik wil leren klimmen in het wandrek. Wie kan helpen?","l":"w:klattra","r":["de gymleraar","n:trainer"],"x":[["iemand van de administratie","s:qui-directeur"],["de schoonmaker","s:qui-entretien"]],"f":"B","at":0},
  {"q":"Er rijden veel auto’s. Wie houdt ze tegen, zodat we kunnen oversteken?","l":"s:tv-attend","r":["de verkeersouder","n:klaarover"],"x":[["de jeugdverpleegkundige","s:qui-infirmiere"],["de schoonmaker","s:qui-entretien"]],"f":"B","at":2}
 ] },
 'K-991': { A: [
  {"q":"Wat doe je het eerst aan?","r":["een onderbroek","clothing/underpants"],"x":[["een broek","clothing/pants"],["schoenen","x:schoenen"]],"f":"A","at":1},
  {"q":"Wat doe je het laatst aan?","r":["een winterjas","winter/coat"],"x":[["een T-shirt","clothing/t-shirt"],["een trui","clothing/sweater"]],"f":"A","at":0}
 ], B: [
  {"q":"Wat doe je het laatst aan?","r":["schoenen","x:schoenen"],"x":[["een onderbroek","clothing/underpants"],["sokken","w:strumpor"]],"f":"B","at":2},
  {"q":"Wat doe je het eerst aan?","r":["een T-shirt","clothing/t-shirt"],"x":[["een trui","clothing/sweater"],["een winterjas","winter/coat"]],"f":"B","at":1}
 ], yA: [
  {"q":"Wat doe je het eerst aan?","r":["een broek","clothing/pants"],"x":[["schoenen","x:schoenen"],["een winterjas","winter/coat"]],"f":"yA","at":2},
  {"q":"Wat doe je het laatst aan?","r":["regenlaarzen","weather/rain_boots"],"x":[["sokken","w:strumpor"],["een broek","clothing/pants"]],"f":"yA","at":0}
 ], yB: [
  {"q":"Wat doe je het laatst aan?","r":["een trui","clothing/sweater"],"x":[["een onderbroek","clothing/underpants"],["een T-shirt","clothing/t-shirt"]],"f":"yB","at":0},
  {"q":"Wat doe je het eerst aan?","r":["een trui","clothing/sweater"],"x":[["een winterjas","winter/coat"],["wanten","winter/mittens"]],"f":"yB","at":2}
 ] },
 'K-081': { A: [
  {"q":"‘Wat heb jij goed opgeruimd!’ Is dat een compliment?","s":"duim","r":0,"f":"A"},
  {"q":"‘Schiet eens op.’ Is dat een compliment?","s":"duim","r":1,"f":"A"}
 ], B: [
  {"q":"‘Dat kan ik veel beter dan jij.’ Is dat een compliment?","s":"duim","r":1,"f":"B"},
  {"q":"‘Wat kun jij goed luisteren.’ Is dat een compliment?","s":"duim","r":0,"f":"B"}
 ] },
 'K-890': { A: [
  {"q":"Hoeveel stoelen staan er in de kring? Hoe kom je dat te weten: tellen, uitproberen of opzoeken?","l":"classroom/chair","s":"K-890-2","r":0,"f":"A"},
  {"q":"Hoe groot wordt een walvis? Hoe kom je dat te weten: tellen, uitproberen of opzoeken?","l":"animals/whale","s":"K-890-2","r":2,"f":"A"}
 ], B: [
  {"q":"Trekt de magneet deze paperclip aan? Hoe kom je dat te weten: tellen, uitproberen of opzoeken?","l":"su/bueroklammer","s":"K-890-2","r":1,"f":"B"},
  {"q":"Hoeveel jassen hangen er aan de kapstok? Hoe kom je dat te weten: tellen, uitproberen of opzoeken?","l":"winter/coat","s":"K-890-2","r":0,"f":"B"}
 ], yA: [
  {"q":"Past dit blok door het gat? Hoe kom je dat te weten: tellen, uitproberen of opzoeken?","l":"o:cubebois","s":"K-890-2","r":1,"f":"yA"},
  {"q":"Hoe zag een dinosaurus eruit? Hoe kom je dat te weten: tellen, uitproberen of opzoeken?","l":"toys/dinosaur","s":"K-890-2","r":2,"f":"yA"}
 ], yB: [
  {"q":"Hoeveel fietsen staan er in het rek? Hoe kom je dat te weten: tellen, uitproberen of opzoeken?","l":"vehicles/bicycle","s":"K-890-2","r":0,"f":"yB"},
  {"q":"Kan een magneet door papier heen trekken? Hoe kom je dat te weten: tellen, uitproberen of opzoeken?","l":"o:aimant","s":"K-890-2","r":1,"f":"yB"}
 ] },
 'K-874': { ycols: 1, A: [
  {"q":"Welk gebaar zegt: stop!","r":["twee handen vooruit","o:bj-stop"],"x":[["zwaaien","o:bj-main"],["in de handen klappen","o:tp-clap"]],"f":"A","at":1},
  {"q":"Welk gebaar zegt: ik luister?","r":["een hand achter het oor","o:rg-ecoute"],"x":[["een vinger opsteken","o:rg-doigt"],["de schouders ophalen","o:ph-savoir"]],"f":"A","at":2}
 ], B: [
  {"q":"Welk gebaar zegt: ik wil iets zeggen?","r":["een vinger opsteken","o:rg-doigt"],"x":[["een hand achter het oor","o:rg-ecoute"],["zwaaien","o:bj-main"]],"f":"B","at":2},
  {"q":"Welk gebaar zegt: bravo?","r":["in de handen klappen","o:tp-clap"],"x":[["een vinger voor de mond","x:stil"],["twee handen vooruit","o:bj-stop"]],"f":"B","at":0}
 ], yA: [
  {"q":"‘Blijf je bij me? Het is zo donker.’ Wie praat zo?","r":["bang","x:praat#bang5"],"x":[["vrolijk","x:praat#blij5"],["boos","x:praat#boos5"]],"f":"yA","at":2},
  {"q":"‘Nu is het genoeg! Ga van mijn stoel af!’ Wie praat zo?","r":["boos","x:praat#boos1"],"x":[["verdrietig","x:praat#verdrietig1"],["vrolijk","x:praat#blij1"]],"f":"yA","at":1}
 ], yB: [
  {"q":"‘Hoera, het is gelukt!’ Wie praat zo?","r":["vrolijk","x:praat#blij4"],"x":[["boos","x:praat#boos4"],["verdrietig","x:praat#verdrietig4"]],"f":"yB","at":0},
  {"q":"‘Mijn knuffel is kwijt en ik kan hem nergens vinden.’ Wie praat zo?","r":["verdrietig","x:praat#verdrietig2"],"x":[["vrolijk","x:praat#blij2"],["boos","x:praat#boos2"]],"f":"yB","at":1}
 ] },
 'K-872': { cols: 1, A: [
  {"q":"De hond komt dichterbij. Het ene kind juicht. Hoe voelt het andere kind zich?","l":"x:samen#hond0","r":["bang","emotions/scared"],"x":[["blij","emotions/happy"],["boos","emotions/angry"]],"f":"A","at":0},
  {"q":"Het ene kind heeft gewonnen. Hoe voelt het andere kind zich?","l":"x:samen#beker3","r":["verdrietig","emotions/sad"],"x":[["blij","emotions/happy"],["bang","emotions/scared"]],"f":"A","at":1}
 ], B: [
  {"q":"Het ene kind zit al heel lang op de schommel. Hoe voelt het andere kind zich?","l":"x:samen#schommel6","r":["boos","emotions/angry"],"x":[["blij","emotions/happy"],["bang","emotions/scared"]],"f":"B","at":1},
  {"q":"Er is een cadeautje. Het ene kind krijgt niets. Hoe voelt het andere kind zich?","l":"x:samen#cadeau7","r":["blij","emotions/happy"],"x":[["boos","emotions/angry"],["bang","emotions/scared"]],"f":"B","at":0}
 ], yA: [
  {"q":"Er hangt een spin. Het ene kind wijst ernaar. Hoe voelt het andere kind zich?","l":"x:samen#spin1","r":["bang","emotions/scared"],"x":[["blij","emotions/happy"],["boos","emotions/angry"]],"f":"yA","at":1},
  {"q":"Er klinkt een trommel. Het ene kind doet de handen op de oren. Hoe voelt het andere kind zich?","l":"x:samen#trommel0","r":["blij","emotions/happy"],"x":[["boos","emotions/angry"],["verdrietig","emotions/sad"]],"f":"yA","at":2}
 ], yB: [
  {"q":"Het ene kind eet een ijsje. Het andere ijsje ligt op de grond. Hoe voelt het andere kind zich?","l":"x:samen#ijs4","r":["verdrietig","emotions/sad"],"x":[["blij","emotions/happy"],["bang","emotions/scared"]],"f":"yB","at":2},
  {"q":"Er is maar één rood krijtje. Het ene kind tekent ermee. Hoe voelt het andere kind zich?","l":"x:samen#krijt5","r":["boos","emotions/angry"],"x":[["blij","emotions/happy"],["bang","emotions/scared"]],"f":"yB","at":0}
 ] },
 'K-219': { cols: 1, A: [
  {"q":"Iemand pakt je auto af. Wat kun je doen?","l":"s:arrache","r":["zeggen dat je dat niet wilt","a:sagerstopp"],"x":[["slaan","a:slar"],["aan het haar trekken","x:haartrek#2"]],"f":"A","at":2},
  {"q":"De schommel is bezet. Wat kun je doen?","l":"s:balancoire2","r":["tellen terwijl je wacht","a:rakna"],"x":[["duwen","a:knuffar"],["slaan","a:slar#5"]],"f":"A","at":0}
 ], B: [
  {"q":"Je toren is omgevallen. Wat kun je doen?","l":"a:t2","r":["opnieuw bouwen","a:t3"],"x":[["met een blok gooien","a:kastar"],["duwen","a:knuffar#3"]],"f":"B","at":0},
  {"q":"Twee kinderen spelen met de auto. Jij wilt ook. Wat kun je doen?","l":"a:delarbil","r":["vragen of je mee mag doen","a:fraga"],"x":[["de auto uit hun handen trekken","a:drarbil#5"],["slaan","a:slar#1"]],"f":"B","at":2}
 ] },
 'K-714': { cols: 1, A: [
  {"q":"Luister goed. Hier wonen twee vaders en twee kinderen. Welk plaatje is het?","r":["twee vaders met twee kinderen","x:gezin#papas"],"x":[["één volwassene met drie kinderen","x:gezin#een3"],["een moeder en een vader met drie kinderen","x:gezin#vijf"]],"f":"A","at":1},
  {"q":"Luister goed. Dit kind woont bij opa en oma. Welk plaatje is het?","r":["een opa en een oma met een kind","x:gezin#opaoma"],"x":[["één volwassene met een kind","x:gezin#een1"],["twee moeders met een kind","x:gezin#mamas"]],"f":"A","at":0}
 ], B: [
  {"q":"Luister goed. Hier wonen één volwassene en drie kinderen. Welk plaatje is het?","r":["één volwassene met drie kinderen","x:gezin#een3"],"x":[["twee vaders met twee kinderen","x:gezin#papas"],["een oma, twee ouders en twee kinderen","x:gezin#groot"]],"f":"B","at":2},
  {"q":"Luister goed. Hier wonen twee moeders en één kind. Welk plaatje is het?","r":["twee moeders met een kind","x:gezin#mamas"],"x":[["één volwassene met een kind","x:gezin#een1"],["twee vaders met twee kinderen","x:gezin#papas"]],"f":"B","at":1}
 ] },
 'K-965': { A: [
  {"q":"Welk plaatje hoort bij Divali?","r":["kleine olielampjes","n:lampjes"],"x":[["oliebollen","n:oliebol"],["een vlag met een oranje wimpel","n:vlagwimpel"]],"f":"A","at":0},
  {"q":"Welk plaatje hoort bij Sint-Maarten?","r":["een lampion","x:lampion"],"x":[["een taart met vijf kaarsjes","x:taartje#5"],["een boom met lichtjes","n:lichtboom"]],"f":"A","at":2}
 ], B: [
  {"q":"Welk plaatje hoort bij Chanoeka?","r":["een kandelaar met kaarsen op een rij","n:kaarsen8"],"x":[["een vlag met een oranje wimpel","n:vlagwimpel"],["een lampion","x:lampion"]],"f":"B","at":1},
  {"q":"Welk plaatje hoort bij het Suikerfeest?","r":["koekjes en thee","n:koekjesthee"],"x":[["een lampion","x:lampion"],["oliebollen","n:oliebol"]],"f":"B","at":2}
 ] },
 'K-780': { cols: 1, px: 88, A: [
  {"q":"Welk gebouw is een moskee?","r":["een moskee","x:moskee"],"x":[["een kerk","x:kerk#haan"],["een tempel van hindoes","x:mandir"]],"f":"A","at":2},
  {"q":"Welk gebouw is een synagoge?","r":["een synagoge","x:synagoge"],"x":[["een moskee","x:moskee"],["een kerk","x:kerk#haan"]],"f":"A","at":1}
 ], B: [
  {"q":"Welk gebouw is een tempel van hindoes?","r":["een tempel van hindoes","x:mandir"],"x":[["een synagoge","x:synagoge"],["een kerk","x:kerk#haan"]],"f":"B","at":0},
  {"q":"Welk gebouw is een kerk?","r":["een kerk","x:kerk#haan"],"x":[["een moskee","x:moskee"],["een synagoge","x:synagoge"]],"f":"B","at":1}
 ], yA: [
  {"q":"Welk teken zie je op dit gebouw?","l":"x:moskee","r":["een halve maan","x:top#maan"],"x":[["een haan","x:top#haan"],["een ster","x:top#ster"]],"f":"yA","at":0},
  {"q":"Welk teken zie je op dit gebouw?","l":"x:mandir","r":["een oranje vlaggetje","x:top#vlag"],"x":[["een ster","x:top#ster"],["een halve maan","x:top#maan"]],"f":"yA","at":2}
 ], yB: [
  {"q":"Welk teken zie je op dit gebouw?","l":"x:synagoge","r":["een ster","x:top#ster"],"x":[["een oranje vlaggetje","x:top#vlag"],["een haan","x:top#haan"]],"f":"yB","at":1},
  {"q":"Welk teken zie je op dit gebouw?","l":"x:kerk#haan","r":["een haan","x:top#haan"],"x":[["een halve maan","x:top#maan"],["een oranje vlaggetje","x:top#vlag"]],"f":"yB","at":2}
 ] },
 'G1-756': { cols: 1, A: [
  {"q":"Wie is het jongst?","r":["de baby in de wieg","x:groei#00"],"x":[["de peuter die loopt","x:groei#20"],["de kleuter die naar school gaat","x:groei#30"]],"f":"A","at":1},
  {"q":"Deze baby kruipt. Wat leert het kind daarna?","l":"x:groei#11","r":["de peuter die loopt","x:groei#21"],"x":[["de baby in de wieg","x:groei#01"],["de volwassene","x:groei#41"]],"f":"A","at":2}
 ], B: [
  {"q":"Wie is het oudst?","r":["de volwassene","x:groei#42"],"x":[["de kleuter die naar school gaat","x:groei#32"],["de baby die kruipt","x:groei#12"]],"f":"B","at":2},
  {"q":"Deze peuter loopt. Wat komt daarna?","l":"x:groei#23","r":["de kleuter die naar school gaat","x:groei#33"],"x":[["de baby die kruipt","x:groei#13"],["de baby in de wieg","x:groei#03"]],"f":"B","at":0}
 ], yA: [
  {"q":"Wie is het oudst?","r":["de peuter","x:groei#21"],"x":[["de baby die kruipt","x:groei#10"],["de baby in de wieg","x:groei#02"]],"f":"yA","at":2},
  {"q":"Wie is het jongst?","r":["de kruipende baby","x:groei#11"],"x":[["de kleuter die naar school gaat","x:groei#31"],["de volwassene","x:groei#41"]],"f":"yA","at":1}
 ], yB: [
  {"q":"Wie is het jongst?","r":["de peuter","x:groei#20"],"x":[["de volwassene","x:groei#40"],["de kleuter die naar school gaat","x:groei#31"]],"f":"yB","at":0},
  {"q":"Wie is het oudst?","r":["de kleuter","x:groei#30"],"x":[["de baby die kruipt","x:groei#12"],["de baby in de wieg","x:groei#01"]],"f":"yB","at":1}
 ] },
 'K-716': { A: [
  {"q":"Een wasbord. Is dit van vroeger of van nu?","l":"o:av-lavoir","s":"K-716-2","r":0,"f":"A"},
  {"q":"Een mobiele telefoon. Is dit van vroeger of van nu?","l":"o:au-tel","s":"K-716-2","r":1,"f":"A"}
 ], B: [
  {"q":"Een digibord. Is dit van vroeger of van nu?","l":"n:digibord","s":"K-716-2","r":1,"f":"B"},
  {"q":"Een paard en wagen. Is dit van vroeger of van nu?","l":"x:paardwagen","s":"K-716-2","r":0,"f":"B"}
 ], yA: [
  {"q":"Een olielamp. Is dit van vroeger of van nu?","l":"o:av-lampe","s":"K-716-2","r":0,"f":"yA"},
  {"q":"Een balpen. Is dit van vroeger of van nu?","l":"m:kulepenn","s":"K-716-2","r":1,"f":"yA"}
 ], yB: [
  {"q":"Een vrachtwagen. Is dit van vroeger of van nu?","l":"vehicles/truck","s":"K-716-2","r":1,"f":"yB"},
  {"q":"Een telefoon met een draaischijf. Is dit van vroeger of van nu?","l":"o:av-tel","s":"K-716-2","r":0,"f":"yB"}
 ] },
 'K-095': { cols: 1, A: [
  {"q":"Wat was er het eerst, heel lang geleden?","r":["dinosaurussen","s:lt-dino"],"x":[["oma als kind","s:lt-mamie"],["een ridder bij een kasteel","s:lt-chateau"]],"f":"A","at":2},
  {"q":"Welk plaatje is van nu?","r":["nu","s:lt-moi"],"x":[["een ridder bij een kasteel","s:lt-chateau"],["jagers en een mammoet","x:mammoet"]],"f":"A","at":0}
 ], B: [
  {"q":"Wat was er het eerst: de mammoet, de ridder of oma als kind?","r":["jagers en een mammoet","x:mammoet"],"x":[["oma als kind","s:lt-mamie"],["een ridder bij een kasteel","s:lt-chateau"]],"f":"B","at":0},
  {"q":"Wat kwam het laatst: dinosaurussen, een ridder of oma als kind?","r":["oma als kind","s:lt-mamie"],"x":[["een ridder bij een kasteel","s:lt-chateau"],["dinosaurussen","s:lt-dino"]],"f":"B","at":2}
 ] },
 'K-709': { A: [
  {"q":"‘Zal ik je helpen?’ Zijn dat lieve woorden?","s":"duim","r":0,"f":"A"},
  {"q":"‘Jij hoort er niet bij.’ Zijn dat lieve woorden?","s":"duim","r":1,"f":"A"}
 ], B: [
  {"q":"‘Wat ben jij dom.’ Zijn dat lieve woorden?","s":"duim","r":1,"f":"B"},
  {"q":"‘Fijn dat je er bent.’ Zijn dat lieve woorden?","s":"duim","r":0,"f":"B"}
 ] },
 'K-827': { cols: 1, px: 112, A: [
  {"q":"Ik bedoel het huis met een rode deur en een kat.","r":["het huis met een rode deur, de boom staat links, de zon schijnt, er zit een kat","x:huisje#rlzk"],"x":[["het huis met een blauwe deur, de boom staat links, de zon schijnt, er zit een kat","x:huisje#blzk"],["het huis met een rode deur, de boom staat links, de zon schijnt, er loopt een hond","x:huisje#rlzh"]],"f":"A","at":0},
  {"q":"Ik bedoel het huis met een groene deur en een wolk.","r":["het huis met een groene deur, de boom staat links, er is een wolk","x:huisje#glw"],"x":[["het huis met een rode deur, de boom staat links, er is een wolk","x:huisje#rlw"],["het huis met een groene deur, de boom staat links, de zon schijnt","x:huisje#glz"]],"f":"A","at":2}
 ], B: [
  {"q":"Ik bedoel het huis met een blauwe deur en een hond.","r":["het huis met een blauwe deur, de boom staat rechts, er is een wolk, er loopt een hond","x:huisje#brwh"],"x":[["het huis met een blauwe deur, de boom staat rechts, er is een wolk, er zit een kat","x:huisje#brwk"],["het huis met een groene deur, de boom staat rechts, er is een wolk, er loopt een hond","x:huisje#grwh"]],"f":"B","at":1},
  {"q":"Ik bedoel het huis met een rode deur en een hond.","r":["het huis met een rode deur, de boom staat rechts, er is een wolk, er loopt een hond","x:huisje#rrwh"],"x":[["het huis met een blauwe deur, de boom staat rechts, er is een wolk, er loopt een hond","x:huisje#brwh"],["het huis met een rode deur, de boom staat rechts, er is een wolk, er zit een kat","x:huisje#rrwk"]],"f":"B","at":2}
 ], yA: [
  {"q":"Ik bedoel het huis met de rode deur.","r":["het huis met een rode deur, de boom staat links, de zon schijnt","x:huisje#rlz"],"x":[["het huis met een blauwe deur, de boom staat links, de zon schijnt","x:huisje#blz"],["het huis met een groene deur, de boom staat links, de zon schijnt","x:huisje#glz"]],"f":"yA","at":1},
  {"q":"Ik bedoel het huis met de hond ervoor.","r":["het huis met een blauwe deur, de boom staat rechts, de zon schijnt, er loopt een hond","x:huisje#brzh"],"x":[["het huis met een blauwe deur, de boom staat rechts, de zon schijnt, er zit een kat","x:huisje#brzk"],["het huis zonder dier","x:huisje#brz"]],"f":"yA","at":0}
 ], yB: [
  {"q":"Ik bedoel het huis met de kat ervoor.","r":["het huis met een rode deur, de boom staat links, er is een wolk, er zit een kat","x:huisje#rlwk"],"x":[["het huis met een rode deur, de boom staat links, er is een wolk, er loopt een hond","x:huisje#rlwh"],["het huis zonder dier","x:huisje#rlw"]],"f":"yB","at":2},
  {"q":"Ik bedoel het huis met de wolk.","r":["het huis met een blauwe deur, de boom staat links, er is een wolk","x:huisje#blw"],"x":[["het huis met een blauwe deur, de boom staat links, de zon schijnt","x:huisje#blz"],["het huis met een rode deur, de boom staat links, de zon schijnt","x:huisje#rlz"]],"f":"yB","at":1}
 ] },
 'K-786': { cols: 1, A: [
  {"q":"Dit kind is gevallen en heeft een schaafwond. Wat helpt?","l":"s:genou","r":["een pleister","su/pflaster"],"x":[["helpen met de mouw","o:ai-manche"],["samen onder de paraplu","o:ai-parapluie"]],"f":"A","at":2},
  {"q":"De tassen zijn te zwaar. Wat helpt?","l":"a:tung","r":["samen dragen","o:ai-porter"],"x":[["een pleister","su/pflaster"],["een glas water","o:verreeau"]],"f":"A","at":1}
 ], B: [
  {"q":"De melk is omgevallen. Wat helpt?","l":"s:laitrenverse","r":["een doek","x:doek"],"x":[["een pleister","su/pflaster"],["helpen met de mouw","o:ai-manche"]],"f":"B","at":0},
  {"q":"Dit kind wordt helemaal nat. Wat helpt?","l":"a:blot","r":["samen onder de paraplu","o:ai-parapluie"],"x":[["samen dragen","o:ai-porter"],["een pleister","su/pflaster"]],"f":"B","at":1}
 ], yA: [
  {"q":"Dit kind is alleen en wil graag meespelen. Wat helpt?","l":"a:ensam","r":["meenemen naar het spel","o:ai-main"],"x":[["een pleister","su/pflaster"],["een doek","x:doek"]],"f":"yA","at":0},
  {"q":"De arm van de jas zit vast. Wat helpt?","l":"s:manchecoincee","r":["helpen met de mouw","o:ai-manche"],"x":[["een glas water","o:verreeau"],["samen dragen","o:ai-porter"]],"f":"yA","at":2}
 ], yB: [
  {"q":"Dit kind heeft dorst. Wat helpt?","l":"a:torstig","r":["een glas water","o:verreeau"],"x":[["een pleister","su/pflaster"],["samen onder de paraplu","o:ai-parapluie"]],"f":"yB","at":1},
  {"q":"De verf is omgevallen. Wat helpt?","l":"x:ongeluk#verf2","r":["een doek","x:doek"],"x":[["een glas water","o:verreeau"],["een pleister","su/pflaster"]],"f":"yB","at":2}
 ] },
 'K-301': { A: [
  {"q":"Dit kind struikelt en valt tegen de toren. Per ongeluk of expres?","l":"x:ongeluk#toren6","s":"expres","r":0,"f":"A"},
  {"q":"Dit kind scheurt de tekening van een ander stuk. Per ongeluk of expres?","l":"x:expres#scheur7","s":"expres","r":1,"f":"A"}
 ], B: [
  {"q":"Dit kind duwt. Per ongeluk of expres?","l":"a:knuffar#1","s":"expres","r":1,"f":"B"},
  {"q":"Dit kind wil drinken en de melk valt om. Per ongeluk of expres?","l":"s:laitrenverse","s":"expres","r":0,"f":"B"}
 ], yA: [
  {"q":"Dit kind schopt de bal. Een ander kind loopt er net langs. Per ongeluk of expres?","l":"x:ongeluk#bal3","s":"expres","r":0,"f":"yA"},
  {"q":"Dit kind trekt aan iemands haar. Per ongeluk of expres?","l":"x:haartrek#4","s":"expres","r":1,"f":"yA"}
 ], yB: [
  {"q":"Dit kind gooit een blok naar iemand toe. Per ongeluk of expres?","l":"a:kastar#5","s":"expres","r":1,"f":"yB"},
  {"q":"Dit kind danst en staat ineens op iemands voet. Per ongeluk of expres?","l":"x:ongeluk#teen6","s":"expres","r":0,"f":"yB"}
 ] },
 'K-304': { cols: 1, A: [
  {"q":"Je laat je ijsje in de zon liggen. Wat gebeurt er?","l":"beach/ice_cream","r":["een gesmolten ijsje","x:ijssmelt"],"x":[["een zere knie","s:genou"],["moe zijn","x:moe"]],"f":"A","at":0},
  {"q":"Je geeft de plant elke week water. Wat gebeurt er?","l":"around the house/watering_can","r":["een frisse plant","x:plantfris"],"x":[["nat worden","a:blot"],["een blok kwijt","x:zoekblok"]],"f":"A","at":1}
 ], B: [
  {"q":"Je gaat veel te laat slapen. Wat gebeurt er?","l":"x:laatop","r":["moe zijn","x:moe"],"x":[["een gesmolten ijsje","x:ijssmelt"],["nat worden","a:blot"]],"f":"B","at":1},
  {"q":"Je vergeet je paraplu en het gaat regenen. Wat gebeurt er?","l":"weather/rainy","r":["nat worden","a:blot"],"x":[["moe zijn","x:moe"],["een frisse plant","x:plantfris"]],"f":"B","at":0}
 ] },
 'K-966': { cols: 1, A: [
  {"q":"Waar stemden de meeste kinderen voor? Tel de stippen.","l":"x:stem#zandbak4-schommel6-voetbal3","r":["schommelen","x:keus#schommel"],"x":[["in de zandbak","x:keus#zandbak"],["voetballen","x:keus#voetbal"]],"f":"A","at":2},
  {"q":"Waar stemden de meeste kinderen voor? Tel de stippen.","l":"x:stem#peer6-banaan5-appel4","r":["peren","x:keus#peer"],"x":[["bananen","x:keus#banaan"],["appels","x:keus#appel"]],"f":"A","at":0}
 ], B: [
  {"q":"Waar stemden de meeste kinderen voor? Tel de stippen.","l":"x:stem#voetbal2-stoepkrijt5-zandbak6","r":["in de zandbak","x:keus#zandbak"],"x":[["voetballen","x:keus#voetbal"],["stoepkrijten","x:keus#stoepkrijt"]],"f":"B","at":0},
  {"q":"Waar stemden de meeste kinderen voor? Tel de stippen.","l":"x:stem#stoepkrijt1-voetbal4-schommel3","r":["voetballen","x:keus#voetbal"],"x":[["stoepkrijten","x:keus#stoepkrijt"],["schommelen","x:keus#schommel"]],"f":"B","at":2}
 ], yA: [
  {"q":"Waar stemden de meeste kinderen voor? Tel de stippen.","l":"x:stem#appel3-peer1-banaan5","r":["bananen","x:keus#banaan"],"x":[["appels","x:keus#appel"],["peren","x:keus#peer"]],"f":"yA","at":0},
  {"q":"Waar stemden de meeste kinderen voor? Tel de stippen.","l":"x:stem#glijbaan5-bosje4-stoepkrijt2","r":["van de glijbaan","x:keus#glijbaan"],"x":[["naar het bos","x:keus#bosje"],["stoepkrijten","x:keus#stoepkrijt"]],"f":"yA","at":1}
 ], yB: [
  {"q":"Waar stemden de meeste kinderen voor? Tel de stippen.","l":"x:stem#schommel4-bosje6-glijbaan2","r":["naar het bos","x:keus#bosje"],"x":[["schommelen","x:keus#schommel"],["van de glijbaan","x:keus#glijbaan"]],"f":"yB","at":1},
  {"q":"Waar stemden de meeste kinderen voor? Tel de stippen.","l":"x:stem#peer3-banaan2-appel5","r":["appels","x:keus#appel"],"x":[["peren","x:keus#peer"],["bananen","x:keus#banaan"]],"f":"yB","at":0}
 ] },
 'K-803': { A: [
  {"q":"Dit kind gaat fietsen. Is dat veilig?","l":"s:eq-casque","s":"duim","r":0,"f":"A"},
  {"q":"De auto rijdt. Kijk naar het kind. Is dat veilig?","l":"s:eq-debout","s":"duim","r":1,"f":"A"}
 ], B: [
  {"q":"Kijk naar de helm van dit kind. Is dat veilig?","l":"s:eq-casquemal","s":"duim","r":1,"f":"B"},
  {"q":"Kijk hoe dit kind in de auto zit. Is dat veilig?","l":"s:eq-rehausseur","s":"duim","r":0,"f":"B"}
 ], yA: [
  {"q":"De auto rijdt. Kijk hoe het kind zit. Is dat veilig?","l":"s:eq-bras","s":"duim","r":1,"f":"yA"},
  {"q":"Het is donker. Kijk naar de fiets. Is dat veilig?","l":"n:fietsdonker","s":"duim","r":0,"f":"yA"}
 ], yB: [
  {"q":"Dit kind gaat steppen. Is dat veilig?","l":"s:eq-trotcasque","s":"duim","r":0,"f":"yB"},
  {"q":"Dit kind loopt op straat. Kijk waar het naar kijkt. Is dat veilig?","l":"s:tv-telephone","s":"duim","r":1,"f":"yB"}
 ] },
 'K-902': { A: [
  {"q":"Een groot mes. Kun je je snijden, branden of prikken?","l":"kitchen tools/knife","s":"K-902-3","r":0,"f":"A"},
  {"q":"De pan komt net van het vuur. Kun je je snijden, branden of prikken?","l":"o:casserolefume","s":"K-902-3","r":1,"f":"A"}
 ], B: [
  {"q":"Het strijkijzer staat aan. Kun je je snijden, branden of prikken?","l":"o:fil#fer","s":"K-902-3","r":1,"f":"B"},
  {"q":"Een naald. Kun je je snijden, branden of prikken?","l":"o:aiguille","s":"K-902-3","r":2,"f":"B"}
 ] },
 'K-970': { A: [
  {"q":"Dit kind heeft een geschaafde knie. Is dit voor 112, of kan een volwassene het zelf oplossen?","l":"s:genou","s":"K-970-1","r":1,"f":"A"},
  {"q":"Iemand ligt op de grond en wordt niet wakker. Is dit voor 112, of kan een volwassene het zelf oplossen?","l":"a:medvetslos","s":"K-970-1","r":0,"f":"A"}
 ], B: [
  {"q":"Er staat een huis in brand. Is dit voor 112, of kan een volwassene het zelf oplossen?","l":"m:huset_brenner","s":"K-970-1","r":0,"f":"B"},
  {"q":"De melk is omgevallen. Is dit voor 112, of kan een volwassene het zelf oplossen?","l":"s:laitrenverse","s":"K-970-1","r":1,"f":"B"}
 ], yA: [
  {"q":"Er is een ongeluk op straat en iemand is gewond. Is dit voor 112, of kan een volwassene het zelf oplossen?","l":"a:krock","s":"K-970-1","r":0,"f":"yA"},
  {"q":"Het potlood is gebroken. Is dit voor 112, of kan een volwassene het zelf oplossen?","l":"a:bruten","s":"K-970-1","r":1,"f":"yA"}
 ], yB: [
  {"q":"De veter van dit kind zit los. Is dit voor 112, of kan een volwassene het zelf oplossen?","l":"s:lacet","s":"K-970-1","r":1,"f":"yB"},
  {"q":"Iemand is door het ijs gezakt. Is dit voor 112, of kan een volwassene het zelf oplossen?","l":"a:isvak","s":"K-970-1","r":0,"f":"yB"}
 ] },
 'K-983': { cols: 1, px: 96, A: [
  {"q":"De brief is voor nummer drie. Welk huis is dat?","r":["het huis met nummer 3","x:gevel#3"],"x":[["het huis met nummer 8","x:gevel#8"],["het huis met nummer 5","x:gevel#5"]],"f":"A","at":1},
  {"q":"De brief is voor nummer zeven. Welk huis is dat?","r":["het huis met nummer 7","x:gevel#7"],"x":[["het huis met nummer 1","x:gevel#1"],["het huis met nummer 2","x:gevel#2"]],"f":"A","at":2}
 ], B: [
  {"q":"De brief is voor nummer vier. Welk huis is dat?","r":["het huis met nummer 4","x:gevel#4"],"x":[["het huis met nummer 7","x:gevel#7"],["het huis met nummer 1","x:gevel#1"]],"f":"B","at":2},
  {"q":"De brief is voor nummer negen. Welk huis is dat?","r":["het huis met nummer 9","x:gevel#9"],"x":[["het huis met nummer 6","x:gevel#6"],["het huis met nummer 8","x:gevel#8"]],"f":"B","at":0}
 ] },
 'K-777': { A: [
  {"q":"Een metro. Stad, platteland of allebei?","l":"o:metro","s":"K-777-2","r":0,"f":"A"},
  {"q":"Een koe in de wei. Stad, platteland of allebei?","l":"x:koewei","s":"K-777-2","r":2,"f":"A"}
 ], B: [
  {"q":"Een veld met graan. Stad, platteland of allebei?","l":"x:graanveld","s":"K-777-2","r":2,"f":"B"},
  {"q":"Een fiets. Stad, platteland of allebei?","l":"vehicles/bicycle","s":"K-777-2","r":1,"f":"B"}
 ], yA: [
  {"q":"Een tram. Stad, platteland of allebei?","l":"x:tram","s":"K-777-2","r":0,"f":"yA"},
  {"q":"Een trekker. Stad, platteland of allebei?","l":"vehicles/tractor","s":"K-777-2","r":2,"f":"yA"}
 ], yB: [
  {"q":"Een boerderij. Stad, platteland of allebei?","l":"o:hab-ferme","s":"K-777-2","r":2,"f":"yB"},
  {"q":"Een groot station. Stad, platteland of allebei?","l":"n:station","s":"K-777-2","r":0,"f":"yB"}
 ] },
 'K-888': { cols: 1, px: 104, A: [
  {"q":"Ik wil graag drie broodjes, alstublieft.","r":["drie broodjes","x:bol#bol-3"],"x":[["vier broodjes","x:bol#bol-4"],["drie croissants","x:bol#croissant-3"]],"f":"A","at":2},
  {"q":"Ik wil graag vijf koekjes, alstublieft.","r":["vijf koekjes","x:bol#koek-5"],"x":[["vier koekjes","x:bol#koek-4"],["vijf broodjes","x:bol#bol-5"]],"f":"A","at":0}
 ], B: [
  {"q":"Ik wil graag twee croissants, alstublieft.","r":["twee croissants","x:bol#croissant-2"],"x":[["drie croissants","x:bol#croissant-3"],["twee koekjes","x:bol#koek-2"]],"f":"B","at":0},
  {"q":"Ik wil graag vier broodjes, alstublieft.","r":["vier broodjes","x:bol#bol-4"],"x":[["vijf broodjes","x:bol#bol-5"],["vier croissants","x:bol#croissant-4"]],"f":"B","at":2}
 ] },
 'K-980': { A: [
  {"q":"Kijk naar de punt van de speld. Staat hij op het land of in het water?","l":"x:speld#1050.405","s":"K-980-2","r":0,"f":"A"},
  {"q":"Kijk naar de punt van de speld. Staat hij op het land of in het water?","l":"x:speld#747.409","s":"K-980-2","r":1,"f":"A"}
 ], B: [
  {"q":"Zoek de punt van de speld. Wat zie je daar: land of water?","l":"x:speld#170.473","s":"K-980-2","r":1,"f":"B"},
  {"q":"Zoek de punt van de speld. Wat zie je daar: land of water?","l":"x:speld#957.206","s":"K-980-2","r":0,"f":"B"}
 ], yA: [
  {"q":"Een walvis. Leeft die op het land of in het water?","l":"animals/whale","s":"K-980-1","r":1,"f":"yA"},
  {"q":"Een paard. Leeft dat op het land of in het water?","l":"farm animals/horse","s":"K-980-1","r":0,"f":"yA"}
 ], yB: [
  {"q":"Een trekker. Rijdt die op het land of in het water?","l":"vehicles/tractor","s":"K-980-1","r":0,"f":"yB"},
  {"q":"Een zeester. Leeft die op het land of in het water?","l":"ocean life/starfish","s":"K-980-1","r":1,"f":"yB"}
 ] },
 'K-210': { A: [
  {"q":"Een zeilboot. Reis je daarmee over land, over het water of door de lucht?","l":"vehicles/sailboat","s":"vervoer","r":1,"f":"A"},
  {"q":"Een trein. Reis je daarmee over land, over het water of door de lucht?","l":"vehicles/train","s":"vervoer","r":0,"f":"A"}
 ], B: [
  {"q":"Een helikopter. Reis je daarmee over land, over het water of door de lucht?","l":"vehicles/helicopter","s":"vervoer","r":2,"f":"B"},
  {"q":"Een veerboot. Reis je daarmee over land, over het water of door de lucht?","l":"vehicles/ferry","s":"vervoer","r":1,"f":"B"}
 ] }
};
module.exports = { SIGNS, T };

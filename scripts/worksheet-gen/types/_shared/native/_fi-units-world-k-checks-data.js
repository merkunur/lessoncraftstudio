/** _fi-units-world-k-checks-data.js: the questions of the observations (havainnointi) of esiopetus, nature and society (batch fi-units-world-k,
 *  2026-12-27). Most are those of the pages (types/_shared/native/_fi-world-ks-*.js, _fi-world-ky-*.js). A, B: the two forms of the observation of the unit; yA, yB: those
 *  of an observation of the year. A card: q the question the adult reads aloud, l the picture asked about, r [word, picture] or the number of the sign, x the wrong
 *  pictures, at the place of the right one, s the row of signs (SIGNS). WRITE: what the child does while the adult watches [id, picture, words]. NATURE: the types whose
 *  drawings stand in _fi-world-ks-kit.js; those of the others stand in _fi-world-ky-kit.js. */
'use strict';
const SIGNS = {
  "peukalo": [["peukalo ylös","thumb:1"],["peukalo alas","thumb:0"]],
  "loyto": [["lehti","o:feuilles"],["käpy","camping/pinecone"],["marja","fruits/raspberry"]],
  "kasvupaikka": [["maan alla","o:sousterre"],["maan pinnalla","o:surplante"],["puussa","o:surarbre"]],
  "aisti": [["silmä","body parts/eye"],["korva","body parts/ear"],["nenä","body parts/nose"],["kieli","body parts/tongue"],["käsi","body parts/hand"]],
  "valo": [["siitä tulee valoa","o:ampoule#1"],["siitä ei tule valoa","o:ampoule#0"]],
  "kissa": [["kissa näkyy","o:chatderriere#oui"],["kissa ei näy","o:chatderriere#non"]],
  "muutto": [["jää tänne","su/lintulauta"],["lähtee etelään","o:soleil"]],
  "voima": [["työntää","x:pijl#duw"],["vetää","x:pijl#trek"]],
  "magneetti": [["tarttuu","o:aimant"],["ei tartu","x:magneetleeg"]],
  "vesi": [["kelluu","o:bac#flotte"],["uppoaa","o:bac#coule"]],
  "sahko": [["pistorasia","k:pistorasia"],["paristo","a:batteri"],["ei sähköä","o:ampoule#0"]],
  "jalat": [["ei yhtään","x:poten#0"],["kuusi","x:poten#6"],["kahdeksan tai enemmän","x:poten#8"]],
  "tahto": [["vahingossa","x:oeps"],["tahallaan","x:expresgezicht"]],
  "seutu": [["kaupungissa","o:hab-ville"],["maalla","k:maaseutu"],["molemmissa","x:beide"]],
  "totta": [["totta","x:kijk"],["tarua","k:satukirja"],["mainos","k:hintalappu"]],
};
const T = {
  'K-745': {
  A: [
   {"q":"Orava on jo syönyt tästä siemenet. Onko se lehti, käpy vai marja?","l":"w:kottekorre","s":"loyto","r":1},
   {"q":"Linnut syövät näitä pihlajasta. Onko se lehti, käpy vai marja?","l":"su/ronnbar","s":"loyto","r":2}],
  B: [
   {"q":"Tämä kasvoi suolla. Onko se lehti, käpy vai marja?","l":"w:hjortron","s":"loyto","r":2},
   {"q":"Tämä putosi tammesta. Onko se lehti, käpy vai marja?","l":"o:dore#chene","s":"loyto","r":0}],
  yA: [
   {"q":"Tämä putosi vaahterasta. Onko se lehti, käpy vai marja?","l":"o:erable","s":"loyto","r":0},
   {"q":"Tämä putosi männystä. Onko se lehti, käpy vai marja?","l":"miscellaneous/pinecone","s":"loyto","r":1}],
  yB: [
   {"q":"Tämä putosi kuusesta. Onko se lehti, käpy vai marja?","l":"su/grankotte","s":"loyto","r":1},
   {"q":"Näitä kasvoi metsässä matalassa varvussa. Onko se lehti, käpy vai marja?","l":"w:lingon","s":"loyto","r":2}],
  },
  'K-963': {
  A: [
   {"q":"Tämä eläin nukkuu koko talven lehtikasan alla kerällä. Mikä eläin se on?","r":["siili","forest creatures/hedgehog"],"x":[["talitiainen","o:talgoxe"],["hirvi","animals/moose"]],"at":1},
   {"q":"Tämä lintu lentää suuressa aurassa etelään ja huutaa kovaa. Mikä eläin se on?","r":["kurki","su/kranich"],"x":[["harakka","birds 2/magpie"],["talitiainen","o:talgoxe"]],"at":0}],
  B: [
   {"q":"Tämä eläin on piilottanut siemeniä ja sieniä. Se etsii niitä, kun sillä on nälkä. Mikä eläin se on?","r":["orava","su/ekorre"],"x":[["sammakko","su/buttsnutefrosk"],["haarapääsky","birds 2/swallow"]],"at":2},
   {"q":"Tämä eläin nukkuu talven pää alaspäin viileässä kolossa. Mikä eläin se on?","r":["lepakko","animals/bat"],"x":[["hirvi","animals/moose"],["talitiainen","o:talgoxe"]],"at":1}],
  yA: [
   {"q":"Tämä iso eläin syö oksia, kun maassa on lunta. Mikä eläin se on?","r":["hirvi","animals/moose"],"x":[["karhu","w:brunbjorn"],["siili","forest creatures/hedgehog"]],"at":0},
   {"q":"Tämä eläin kuuntelee, missä myyrä liikkuu lumen alla. Mikä eläin se on?","r":["kettu","animals/fox"],"x":[["sammakko","su/buttsnutefrosk"],["lammas","farm animals/sheep"]],"at":1}],
  yB: [
   {"q":"Tämä lintu lentää Afrikkaan, ennen kuin talvi tulee. Mikä eläin se on?","r":["haarapääsky","birds 2/swallow"],"x":[["harakka","birds 2/magpie"],["talitiainen","o:talgoxe"]],"at":1},
   {"q":"Tämä iso eläin nukkuu talven pesässään. Mikä eläin se on?","r":["karhu","w:brunbjorn"],"x":[["hirvi","animals/moose"],["hevonen","farm animals/horse"]],"at":2}],
  },
  'K-691': {
  A: [
   {"q":"Mistä kimalainen saa ruokansa?","l":"su/humla-ovan","r":["kukka","su/pflanze-margerite"],"x":[["kala","At the Supermarket/fish"],["kastemato","su/daggmask"]],"at":1},
   {"q":"Mitä sammakko syö?","l":"su/buttsnutefrosk","r":["kärpänen","o:mouche"],"x":[["porkkana","vegetables/carrot"],["ruoho","spring/grass"]],"at":2}],
  B: [
   {"q":"Mitä siili syö?","l":"forest creatures/hedgehog","r":["kastemato","su/daggmask"],"x":[["ruoho","spring/grass"],["oksat","o:branches"]],"at":2},
   {"q":"Mitä lehmä syö?","l":"farm animals/cow","r":["ruoho","spring/grass"],"x":[["hiiri","forest creatures/mouse"],["kala","At the Supermarket/fish"]],"at":0}],
  yA: [
   {"q":"Mitä hirvi syö?","l":"animals/moose","r":["oksat","o:branches"],"x":[["kala","At the Supermarket/fish"],["kärpänen","o:mouche"]],"at":0},
   {"q":"Mitä kettu syö?","l":"animals/fox","r":["hiiri","forest creatures/mouse"],"x":[["ruoho","spring/grass"],["käpy","su/grankotte"]],"at":1}],
  yB: [
   {"q":"Mitä metsäjänis syö?","l":"su/hare","r":["apila","su/pflanze-weissklee"],"x":[["kala","At the Supermarket/fish"],["hiiri","forest creatures/mouse"]],"at":2},
   {"q":"Mitä pöllö syö?","l":"forest creatures/owl","r":["hiiri","forest creatures/mouse"],"x":[["porkkana","vegetables/carrot"],["käpy","su/grankotte"]],"at":1}],
  },
  'K-964': {
  A: [
   {"q":"Missä peruna kasvaa: maan alla, maan pinnalla vai puussa?","l":"vegetables/potato","s":"kasvupaikka","r":0},
   {"q":"Missä omena kasvaa: maan alla, maan pinnalla vai puussa?","l":"fruits/apple","s":"kasvupaikka","r":2}],
  B: [
   {"q":"Missä päärynä kasvaa: maan alla, maan pinnalla vai puussa?","l":"fruits/pear","s":"kasvupaikka","r":2},
   {"q":"Missä kaali kasvaa: maan alla, maan pinnalla vai puussa?","l":"vegetables/cabbage","s":"kasvupaikka","r":1}],
  yA: [
   {"q":"Missä mansikka kasvaa: maan alla, maan pinnalla vai puussa?","l":"fruits/strawberry","s":"kasvupaikka","r":1},
   {"q":"Missä punajuuri kasvaa: maan alla, maan pinnalla vai puussa?","l":"vegetables/beetroot","s":"kasvupaikka","r":0}],
  yB: [
   {"q":"Missä retiisi kasvaa: maan alla, maan pinnalla vai puussa?","l":"vegetables/radish","s":"kasvupaikka","r":0},
   {"q":"Missä luumu kasvaa: maan alla, maan pinnalla vai puussa?","l":"fruits/plum","s":"kasvupaikka","r":2}],
  },
  'K-802': {
  A: [
   {"q":"Eetu tulee kipeäksi maidosta. Mitä hän ei voi syödä?","r":["juusto","breakfast/cheese"],"x":[["omena","fruits/apple"],["tomaatti","vegetables/tomato"]],"at":1},
   {"q":"Amina tulee kipeäksi kananmunasta. Mitä hän ei voi syödä?","r":["munakas","o:omelette"],"x":[["kurkku","vegetables/cucumber"],["päärynä","fruits/pear"]],"at":2}],
  B: [
   {"q":"Helmi tulee kipeäksi kalasta. Mitä hän ei voi syödä?","r":["kalapuikot","x:fiskepinner"],"x":[["porkkana","vegetables/carrot"],["luumu","fruits/plum"]],"at":0},
   {"q":"Eetu tulee kipeäksi maidosta. Mitä hän ei voi syödä?","r":["jogurtti","breakfast/yoghurt"],"x":[["banaani","fruits/banana"],["peruna","vegetables/potato"]],"at":2}],
  yA: [
   {"q":"Karim tulee kipeäksi maapähkinöistä. Mitä hän ei voi panna leivälle?","r":["maapähkinälevite","At the Supermarket/peanut_butter"],"x":[["kurkku","vegetables/cucumber"],["tomaatti","vegetables/tomato"]],"at":1},
   {"q":"Amina tulee kipeäksi kananmunasta. Mitä hän ei voi syödä?","r":["letut","su/lettu"],"x":[["päärynä","fruits/pear"],["viinirypäleet","At the Supermarket/grapes"]],"at":2}],
  yB: [
   {"q":"Eetu tulee kipeäksi maidosta. Mitä hän ei voi syödä?","r":["jäätelö","At the Supermarket/ice_cream"],"x":[["kurkku","vegetables/cucumber"],["banaani","fruits/banana"]],"at":0},
   {"q":"Helmi tulee kipeäksi kalasta. Mitä hän ei voi syödä?","r":["kalakeitto","x:fiskesuppe"],"x":[["omena","fruits/apple"],["tomaatti","vegetables/tomato"]],"at":1}],
  },
  'K-094': {
  A: [
   {"q":"Maidolla on pitkä matka lasiin. Mikä kuva on ensimmäinen?","r":["lehmä syö ruohoa","x:koewei"],"x":[["meijeri","m:meieri"],["lapsi juo maitoa","x:melktafel"]],"at":2},
   {"q":"Lehmä on lypsetty. Mikä auto hakee maidon?","r":["säiliöauto","m:melkebil"],"x":[["paloauto","vehicles/fire_truck"],["bussi","vehicles/bus"]],"at":1}],
  B: [
   {"q":"Missä maito pannaan tölkkeihin?","r":["meijeri","m:meieri"],"x":[["kauppa","a:affar"],["lehmä syö ruohoa","x:koewei"]],"at":2},
   {"q":"Maidolla on pitkä matka lasiin. Mikä kuva on viimeinen?","r":["lapsi juo maitoa","x:melktafel"],"x":[["lehmä lypsetään","m:melking"],["säiliöauto hakee maidon","m:melkebil"]],"at":0}],
  },
  'K-355': {
  A: [
   {"q":"Joku soittaa rumpua toisessa huoneessa. Millä huomaat sen?","l":"music/drum","s":"aisti","r":1},
   {"q":"Sitruuna on hapan. Millä huomaat sen?","l":"fruits/lemon","s":"aisti","r":3}],
  B: [
   {"q":"Suljet silmät. Tyyny on pehmeä. Millä huomaat sen?","l":"furniture/cushion","s":"aisti","r":4},
   {"q":"Uunissa on leipää, ja se tuoksuu. Millä huomaat sen?","l":"around the house/oven","s":"aisti","r":2}],
  yA: [
   {"q":"Kuu on korkealla taivaalla. Millä huomaat sen?","l":"camping/moon","s":"aisti","r":0},
   {"q":"Jäätelö on makeaa. Millä huomaat sen?","l":"beach/ice_cream","s":"aisti","r":3}],
  yB: [
   {"q":"Etsit avainta repusta katsomatta sinne. Millä löydät sen?","l":"accessories/backpack","s":"aisti","r":4},
   {"q":"Herätyskello soi pimeässä. Millä huomaat sen?","l":"around the house/alarm_clock","s":"aisti","r":1}],
  },
  'K-901': {
  A: [
   {"q":"Lapsi aivastaa hihaan. Onko se hyvä tapa?","l":"a:nysarm","s":"peukalo","r":0},
   {"q":"Lapsi yskii hedelmien päälle. Onko se hyvä tapa?","l":"a:hostut","s":"peukalo","r":1}],
  B: [
   {"q":"Kaksi lasta juo samasta mukista. Onko se hyvä tapa?","l":"x:smitte#kopp","s":"peukalo","r":1},
   {"q":"Lapsi panee nenäliinan heti roskiin. Onko se hyvä tapa?","l":"x:smitte#kast","s":"peukalo","r":0}],
  yA: [
   {"q":"Lapsi pyyhkii nenän käteen ja koskee palikoihin. Onko se hyvä tapa?","l":"x:smitte#neshand","s":"peukalo","r":1},
   {"q":"Lapsi pesee kädet saippualla. Onko se hyvä tapa?","l":"a:tvatta#2","s":"peukalo","r":0}],
  yB: [
   {"q":"Lapsi aivastaa nenäliinaan. Onko se hyvä tapa?","l":"a:nysduk","s":"peukalo","r":0},
   {"q":"Kaksi lasta syö samalla lusikalla. Onko se hyvä tapa?","l":"x:smitte#skje","s":"peukalo","r":1}],
  },
  'K-096': {
  A: [
   {"q":"Milloin sydän lyö nopeimmin?","r":["lapsi leikkii hippaa","w:springa"],"x":[["lapsi nukkuu","a:sover"],["lapsi katselee kirjaa","a:lashorna"]],"at":1},
   {"q":"Milloin jalkojen ja käsien lihakset lepäävät?","r":["lapsi makaa patjalla","a:vilar"],"x":[["lapsi työntää laatikkoa","s:k_lada#3"],["lapsi nousee portaita","x:doe#knie"]],"at":0}],
  B: [
   {"q":"Milloin polvi taipuu monta kertaa?","r":["lapsi nousee portaita","x:doe#knie"],"x":[["lapsi nukkuu","a:sover"],["lapsi makaa patjalla","a:vilar"]],"at":0},
   {"q":"Milloin hengität rauhallisimmin?","r":["lapsi katselee kirjaa","a:lashorna"],"x":[["lapsi leikkii hippaa","w:springa"],["lapsi hyppii narua","a:mRep"]],"at":2}],
  },
  'K-898': {
  A: [
   {"q":"Missä huoneessa et näe palloa lainkaan?","r":["pimeä huone","x:kamer#5"],"x":[["valoisa huone","x:kamer#3"],["hämärä huone","x:kamer#4"]],"at":1},
   {"q":"Missä huoneessa näet kirjan vain heikosti?","r":["hämärä huone","x:kamer#7"],"x":[["valoisa huone","x:kamer#6"],["pimeä huone","x:kamer#8"]],"at":2}],
  B: [
   {"q":"Missä huoneessa näet pyörän vain heikosti?","r":["hämärä huone","x:kamer#10"],"x":[["valoisa huone","x:kamer#9"],["pimeä huone","x:kamer#11"]],"at":2},
   {"q":"Missä huoneessa näet nallen parhaiten?","r":["valoisa huone","x:kamer#0"],"x":[["hämärä huone","x:kamer#1"],["pimeä huone","x:kamer#2"]],"at":1}],
  yA: [
   {"q":"Tässä on peili. Tuleeko siitä itsestään valoa?","l":"around the house/mirror","s":"valo","r":1},
   {"q":"Tässä on nuotio. Tuleeko siitä itsestään valoa?","l":"camping/campfire","s":"valo","r":0}],
  yB: [
   {"q":"Tässä on katulamppu. Tuleeko siitä itsestään valoa?","l":"m:lyktestolpe","s":"valo","r":0},
   {"q":"Tässä on heijastin. Tuleeko siitä itsestään valoa?","l":"x:refleks","s":"valo","r":1}],
  },
  'K-054': {
  A: [
   {"q":"Kissa on ikkunalasin takana. Näkyykö se?","l":"o:fenetrearbre","s":"kissa","r":0},
   {"q":"Kukaan ei saa vielä nähdä lahjaa. Mihin panet sen?","r":["pahvilaatikko","o:cartonboite"],"x":[["lasipurkki","kitchen tools/jar"],["kelmu","o:film"]],"at":1}],
  B: [
   {"q":"Kissa on paksun tyynyn takana. Näkyykö se?","l":"furniture/cushion","s":"kissa","r":1},
   {"q":"Haluat nähdä avaamatta, montako keksiä on jäljellä. Mihin panet keksit?","r":["lasipurkki","kitchen tools/jar"],"x":[["kattila","kitchen tools/saucepan"],["pahvilaatikko","o:cartonboite"]],"at":1}],
  },
  'K-097': {
  A: [
   {"q":"Kun minä nousen, tulee aamu. Kuka olen?","r":["aurinko","o:soleil"],"x":[["kuu","o:manen"],["Otava","w:karlavagnen"]],"at":0},
   {"q":"Kierrän maapalloa. Välillä minusta näkyy vain puolikas. Kuka olen?","r":["kuu","o:manen"],"x":[["aurinko","o:soleil"],["Otava","w:karlavagnen"]],"at":1}],
  B: [
   {"q":"Minussa on meriä ja metsiä, ja sinä asut täällä. Kuka olen?","r":["maapallo","o:jorden"],"x":[["kuu","o:manen"],["aurinko","o:soleil"]],"at":0},
   {"q":"Meitä on taivaalla hyvin paljon. Näytämme pieniltä, koska olemme kaukana. Keitä olemme?","r":["tähdet","o:stjarnor"],"x":[["aurinko","o:soleil"],["maapallo","o:jorden"]],"at":2}],
  },
  'K-690': {
  A: [
   {"q":"Ulkona sataa lunta. Mikä jää kotiin?","l":"m:snovaer","r":["sandaalit","beach/sandals"],"x":[["pipo","clothing/beanie"],["lapaset","winter/mittens"]],"at":2},
   {"q":"Ulkona sataa vettä. Mikä jää kotiin?","l":"weather/rainy","r":["aurinkohattu","beach/sun_hat"],"x":[["kumisaappaat","weather/rain_boots"],["sadetakki","clothing/raincoat"]],"at":0}],
  B: [
   {"q":"Polku on täynnä lätäköitä. Mikä jää kotiin?","l":"spring/puddle","r":["tohvelit","clothing/slippers"],"x":[["kumisaappaat","weather/rain_boots"],["kurahousut","a:regnbyxor"]],"at":0},
   {"q":"Ulkona on kova pakkanen. Mikä jää kotiin?","l":"m:t-15","r":["uimapuku","beach/swimsuit"],"x":[["kauluri","x:hals"],["villapaita","clothing/sweater"]],"at":1}],
  yA: [
   {"q":"Ulkona sataa vettä. Mitä panet jalkaan?","l":"weather/rainy","r":["kumisaappaat","weather/rain_boots"],"x":[["sandaalit","beach/sandals"],["tohvelit","clothing/slippers"]],"at":1},
   {"q":"Ulkona on helle. Mitä panet päähän?","l":"weather/hot","r":["aurinkohattu","beach/sun_hat"],"x":[["pipo","clothing/beanie"],["lapaset","winter/mittens"]],"at":2}],
  yB: [
   {"q":"Ulkona sataa lunta. Mitä panet käsiin?","l":"m:snovaer","r":["lapaset","winter/mittens"],"x":[["aurinkohattu","beach/sun_hat"],["sandaalit","beach/sandals"]],"at":0},
   {"q":"Taivaalta tulee vettä. Minkä puet päällimmäiseksi?","l":"weather/rainy","r":["sadetakki","clothing/raincoat"],"x":[["T-paita","clothing/t-shirt"],["uimapuku","beach/swimsuit"]],"at":2}],
  },
  'K-158': {
  A: [
   {"q":"Tämä on talitiainen. Jääkö se tänne talveksi vai lähteekö se etelään?","l":"o:talgoxe","s":"muutto","r":0},
   {"q":"Tämä on kurki. Jääkö se tänne talveksi vai lähteekö se etelään?","l":"su/kranich","s":"muutto","r":1}],
  B: [
   {"q":"Tämä on västäräkki. Jääkö se tänne talveksi vai lähteekö se etelään?","l":"k:vastarakki","s":"muutto","r":1},
   {"q":"Tämä on harakka. Jääkö se tänne talveksi vai lähteekö se etelään?","l":"birds 2/magpie","s":"muutto","r":0}],
  },
  'K-159': {
  A: [
   {"q":"Tämä on laituri. Kuka saa mennä sinne?","l":"a:plbrygga","r":["lapsella on pelastusliivit, ja aikuinen on vieressä","k:kuka-vu"],"x":[["lapsella on pelastusliivit, mutta hän on yksin","k:kuka-v"],["lapsi yksin pallon kanssa","k:kuka-boll"]],"at":0},
   {"q":"Tämä on jää. Kuka saa mennä sinne?","l":"k:jaa","r":["lapsi pitää aikuista kädestä","k:kuka-wv"],"x":[["lapsi yksin","k:kuka-w"],["kaksi lasta ilman aikuista","k:kuka-ww"]],"at":1}],
  B: [
   {"q":"Tämä on vene. Missä kuvassa kaikki on valmista lähtöön?","l":"a:plbat","r":["lapsella ja aikuisella on pelastusliivit","k:kuka-vv"],"x":[["lapsi ja aikuinen ilman pelastusliivejä","k:kuka-uv"],["lapsi yksin nallen kanssa","k:kuka-nalle"]],"at":1},
   {"q":"Lapsi haluaa katsella kaloja laiturilta. Kuka saa mennä sinne?","l":"a:plbrygga","r":["lapsella on pelastusliivit, ja aikuinen on vieressä","k:kuka-vu"],"x":[["lapsella on pelastusliivit, mutta hän on yksin","k:kuka-v"],["lapsi yksin ämpärin kanssa","k:kuka-hink"]],"at":0}],
  yA: [
   {"q":"Souturetki alkaa. Missä kuvassa kaikki on valmista?","l":"a:plbat","r":["molemmilla on liivit","k:kuka-vv"],"x":[["lapsi ja aikuinen ilman pelastusliivejä","k:kuka-uv"],["lapsi yksin pallon kanssa","k:kuka-boll"]],"at":0},
   {"q":"Lapsi haluaa onkia laiturilla. Kuka saa mennä sinne?","l":"a:plbrygga","r":["lapsi liiveissä ja aikuinen vieressä","k:kuka-vu"],"x":[["lapsella on pelastusliivit, mutta hän on yksin","k:kuka-v"],["lapsi yksin nallen kanssa","k:kuka-nalle"]],"at":1}],
  yB: [
   {"q":"Lapsi haluaa heittää kiviä veteen laiturilta. Kuka saa mennä sinne?","l":"a:plbrygga","r":["aikuinen ja lapsi, lapsella liivit","k:kuka-vu"],"x":[["lapsella on pelastusliivit, mutta hän on yksin","k:kuka-v"],["lapsi yksin pallon kanssa","k:kuka-boll"]],"at":1},
   {"q":"Veneellä mennään saareen. Missä kuvassa kaikki on valmista?","l":"a:plbat","r":["kummallakin on liivit","k:kuka-vv"],"x":[["lapsi ja aikuinen ilman pelastusliivejä","k:kuka-uv"],["lapsi yksin ämpärin kanssa","k:kuka-hink"]],"at":2}],
  },
  'K-694': {
  A: [
   {"q":"Katso lasta ja ostoskärryjä. Työntääkö vai vetääkö hän?","l":"a:k_kart","s":"voima","r":0},
   {"q":"Katso lasta ja köyttä. Työntääkö vai vetääkö hän?","l":"a:d_rep","s":"voima","r":1}],
  B: [
   {"q":"Katso lasta ja pulkkaa. Työntääkö vai vetääkö hän?","l":"a:d_pulka","s":"voima","r":1},
   {"q":"Katso lasta ja isoa lumipalloa. Työntääkö vai vetääkö hän?","l":"a:k_snoboll","s":"voima","r":0}],
  yA: [
   {"q":"Katso lasta ja vaunua. Työntääkö vai vetääkö hän?","l":"a:d_vagn","s":"voima","r":1},
   {"q":"Katso lasta ja kottikärryjä. Työntääkö vai vetääkö hän?","l":"a:k_skottkarra","s":"voima","r":0}],
  yB: [
   {"q":"Katso lasta ja painavaa laatikkoa. Työntääkö vai vetääkö hän?","l":"a:k_lada","s":"voima","r":0},
   {"q":"Katso lasta ja laatikostoa. Työntääkö vai vetääkö hän?","l":"a:d_lada","s":"voima","r":1}],
  },
  'K-897': {
  A: [
   {"q":"Tässä on rautainen mutteri. Tarttuuko se magneettiin?","l":"o:ecrou","s":"magneetti","r":0},
   {"q":"Tässä on puupalikka. Tarttuuko se magneettiin?","l":"o:cubebois","s":"magneetti","r":1}],
  B: [
   {"q":"Tässä on muovinen viivain. Tarttuuko se magneettiin?","l":"su/plastiklineal","s":"magneetti","r":1},
   {"q":"Tässä on rautanaula. Tarttuuko se magneettiin?","l":"tools/nail","s":"magneetti","r":0}],
  yA: [
   {"q":"Tässä on kuminauhoja. Tarttuvatko ne magneettiin?","l":"o:gummiband","s":"magneetti","r":1},
   {"q":"Tässä on rautaruuvi. Tarttuuko se magneettiin?","l":"o:visacier","s":"magneetti","r":0}],
  yB: [
   {"q":"Tässä on rautainen avain. Tarttuuko se magneettiin?","l":"o:clefer","s":"magneetti","r":0},
   {"q":"Tässä on paperia. Tarttuuko se magneettiin?","l":"classroom/paper","s":"magneetti","r":1}],
  },
  'K-384': {
  A: [
   {"q":"Panemme veteen kuivan kävyn. Kelluuko se vai uppoaako se?","l":"su/grankotte","s":"vesi","r":0},
   {"q":"Panemme veteen kiven. Kelluuko se vai uppoaako se?","l":"o:caillou","s":"vesi","r":1}],
  B: [
   {"q":"Panemme veteen rautanaulan. Kelluuko se vai uppoaako se?","l":"tools/nail","s":"vesi","r":1},
   {"q":"Panemme veteen korkin. Kelluuko se vai uppoaako se?","l":"o:bouchon","s":"vesi","r":0}],
  },
  'K-748': {
  A: [
   {"q":"Lukitsemme oven. Mitä tarvitsemme?","r":["avain","around the house/key"],"x":[["kampa","around the house/comb"],["haarukka","around the house/fork"]],"at":1},
   {"q":"Lattialla on paljon murusia. Mitä tarvitsemme?","r":["luuta","around the house/broom"],"x":[["sakset","classroom/scissors"],["viivain","classroom/ruler"]],"at":2}],
  B: [
   {"q":"Kasvit ovat janoisia. Mitä tarvitsemme?","r":["kastelukannu","around the house/watering_can"],"x":[["luuta","around the house/broom"],["vasara","tools/hammer"]],"at":0},
   {"q":"Kiinnitämme paperin toiseen paperiin. Mitä tarvitsemme?","r":["liima","classroom/glue"],"x":[["kastelukannu","around the house/watering_can"],["haarukka","around the house/fork"]],"at":1}],
  yA: [
   {"q":"Leikkaamme paperista kalan. Mitä tarvitsemme?","r":["sakset","classroom/scissors"],"x":[["vasara","tools/hammer"],["lusikka","kitchen tools/spoon"]],"at":0},
   {"q":"Etsimme jotakin pimeästä. Mitä tarvitsemme?","r":["taskulamppu","tools/flashlight"],"x":[["pyyhekumi","classroom/eraser"],["lapio","toys/shovel"]],"at":1}],
  yB: [
   {"q":"Taivaalta tulee vettä, emmekä halua kastella hiuksia. Mitä tarvitsemme?","r":["sateenvarjo","accessories/umbrella"],"x":[["avain","around the house/key"],["vispilä","kitchen tools/whisk"]],"at":1},
   {"q":"Aikuinen hakee jotakin korkealta. Mitä tarvitsemme?","r":["tikkaat","tools/ladder"],"x":[["ämpäri","toys/bucket"],["sakset","classroom/scissors"]],"at":2}],
  },
  'K-975': {
  A: [
   {"q":"Tarvitseeko jääkaappi pistorasian vai pariston, vai toimiiko se ilman sähköä?","l":"o:fil#frigo","s":"sahko","r":0},
   {"q":"Tarvitseeko kaukosäädin pistorasian vai pariston, vai toimiiko se ilman sähköä?","l":"around the house/remote_control","s":"sahko","r":1}],
  B: [
   {"q":"Tarvitseeko huilu pistorasian vai pariston, vai toimiiko se ilman sähköä?","l":"music/flute","s":"sahko","r":2},
   {"q":"Tässä pölynimurissa on johto. Tarvitseeko se pistorasian vai pariston, vai toimiiko se ilman sähköä?","l":"o:fil#aspirateur","s":"sahko","r":0}],
  },
  'K-976': {
  A: [
   {"q":"Sukassa on reikä. Mitä tarvitsemme?","l":"o:chaussettetrou","r":["neula ja lanka","o:aiguillefil"],"x":[["ruuvimeisseli","tools/screwdriver"],["pumppu","a:pump"]],"at":2},
   {"q":"Tuoli heiluu. Yksi jalka on löysällä. Mitä tarvitsemme?","l":"o:chaisevis","r":["ruuvimeisseli","tools/screwdriver"],"x":[["lusikka","kitchen tools/spoon"],["pumppu","a:pump"]],"at":1}],
  B: [
   {"q":"Pallosta on päässyt ilmaa. Siinä ei ole reikää. Mitä tarvitsemme?","l":"o:air#football.0","r":["pumppu","a:pump"],"x":[["teippi","classroom/tape"],["liima","classroom/glue"]],"at":1},
   {"q":"Kirjan sivu on revennyt. Mitä tarvitsemme?","l":"o:livredechire","r":["teippi","classroom/tape"],"x":[["ruuvimeisseli","tools/screwdriver"],["vasara","tools/hammer"]],"at":2}],
  yA: [
   {"q":"Robotti ei liiku. Siitä on virta loppu. Mitä tarvitsemme?","l":"o:robotpile","r":["uudet paristot","a:batteri"],"x":[["teippi","classroom/tape"],["pumppu","a:pump"]],"at":0},
   {"q":"Takista on irronnut nappi. Mitä tarvitsemme?","l":"o:manteaubouton","r":["neula ja lanka","o:aiguillefil"],"x":[["vasara","tools/hammer"],["lusikka","kitchen tools/spoon"]],"at":1}],
  yB: [
   {"q":"Mukista on irronnut korva. Mitä tarvitsemme?","l":"o:tassecarton","r":["liima","classroom/glue"],"x":[["pumppu","a:pump"],["uudet paristot","a:batteri"]],"at":0},
   {"q":"Linnunpöntön katto on irronnut. Naulat ovat valmiina. Mitä tarvitsemme?","l":"o:nichoircasse","r":["vasara","tools/hammer"],"x":[["teippi","classroom/tape"],["pumppu","a:pump"]],"at":2}],
  },
  'K-702': {
  A: [
   {"q":"Papu on ollut pari päivää märän pumpulin päällä. Mikä tulee siitä esiin ensin?","r":["pieni juuri tulee esiin","o:haricot#2"],"x":[["kaksi lehteä avautuu","o:haricot#5"],["kasvi on iso","o:haricot#6"]],"at":1},
   {"q":"Mikä kuva tulee viimeisenä?","r":["kasvi on iso","o:haricot#6"],"x":[["varsi kaartuu ylös","o:haricot#3"],["papu on märän pumpulin päällä","o:haricot#1"]],"at":0}],
  B: [
   {"q":"Mikä kuva tulee ensimmäisenä?","r":["papu on märän pumpulin päällä","o:haricot#1"],"x":[["kasvi on iso","o:haricot#6"],["varsi suoristuu","o:haricot#4"]],"at":0},
   {"q":"Papu on nyt tällainen. Mitä tapahtuu seuraavaksi?","l":"o:haricot#4","r":["kaksi lehteä avautuu","o:haricot#5"],"x":[["pieni juuri tulee esiin","o:haricot#2"],["papu on märän pumpulin päällä","o:haricot#1"]],"at":1}],
  },
  'K-973': {
  A: [
   {"q":"Montako jalkaa muurahaisella on? Ei yhtään, kuusi vai kahdeksan tai enemmän?","l":"su/myra-ovan","s":"jalat","r":1},
   {"q":"Montako jalkaa hämähäkillä on? Ei yhtään, kuusi vai kahdeksan tai enemmän?","l":"su/spindel-ovan","s":"jalat","r":2}],
  B: [
   {"q":"Montako jalkaa etanalla on? Ei yhtään, kuusi vai kahdeksan tai enemmän?","l":"su/snigel","s":"jalat","r":0},
   {"q":"Montako jalkaa perhosella on? Ei yhtään, kuusi vai kahdeksan tai enemmän?","l":"su/fjaril-ovan","s":"jalat","r":1}],
  yA: [
   {"q":"Minulla on kahdeksan jalkaa, ja kudon verkon. Kuka olen?","r":["hämähäkki","su/spindel-ovan"],"x":[["muurahainen","su/myra-ovan"],["sudenkorento","su/trollslanda-ovan"]],"at":0},
   {"q":"Minulla ei ole jalkoja, ja kannan taloani selässä. Kuka olen?","r":["kotilo","spring/snail"],"x":[["kastemato","su/daggmask"],["muurahainen","su/myra-ovan"]],"at":1}],
  yB: [
   {"q":"Minulla ei ole jalkoja, ja kaivan käytäviä multaan. Kuka olen?","r":["kastemato","su/daggmask"],"x":[["kotilo","spring/snail"],["sudenkorento","su/trollslanda-ovan"]],"at":1},
   {"q":"Minulla on kuusi jalkaa ja mustia pilkkuja selässä. Kuka olen?","r":["leppäkerttu","su/nyckelpiga-ovan"],"x":[["kimalainen","su/humla-ovan"],["hämähäkki","su/spindel-ovan"]],"at":0}],
  },
  'K-971': {
  A: [
   {"q":"Lapsi antaa kotilolle salaatinlehden. Onko se hyvä kotilolle?","l":"s:e-salade#1","s":"peukalo","r":0},
   {"q":"Lapsi ravistaa kotilon astiaa. Onko se hyvä kotilolle?","l":"s:e-secoue#2","s":"peukalo","r":1}],
  B: [
   {"q":"Lapsi jättää kotilon astian kuumaan auringonpaisteeseen. Onko se hyvä kotilolle?","l":"s:e-soleil#5","s":"peukalo","r":1},
   {"q":"Lapsi suihkuttaa kotilon astiaan vähän vettä. Onko se hyvä kotilolle?","l":"s:e-eau#4","s":"peukalo","r":0}],
  },
  'K-803': {
  A: [
   {"q":"Lähdemme pyöräilemään. Mitä lapsi tarvitsee?","l":"s:eq-velo","r":["kypärä","o:hjalm"],"x":[["turvaistuin","x:bilstol"],["pelastusliivit","a:flytvast"]],"at":0},
   {"q":"Lähdemme veneellä. Mitä lapsi tarvitsee?","l":"vehicles/sailboat","r":["pelastusliivit","a:flytvast"],"x":[["kypärä","o:hjalm"],["turvaistuin","x:bilstol"]],"at":2}],
  B: [
   {"q":"Lähdemme autolla. Mitä lapsi tarvitsee?","l":"vehicles/car","r":["turvaistuin","x:bilstol"],"x":[["pelastusliivit","a:flytvast"],["kypärä","o:hjalm"]],"at":1},
   {"q":"Kävelemme pimeällä. Mitä lapsi tarvitsee?","l":"x:uro-eq-sombre","r":["heijastin","x:refleks"],"x":[["pelastusliivit","a:flytvast"],["sateenvarjo","accessories/umbrella"]],"at":0}],
  yA: [
   {"q":"Lähdemme pulkkamäkeen. Mitä lapsi tarvitsee?","l":"winter/sled","r":["kypärä","o:hjalm"],"x":[["pelastusliivit","a:flytvast"],["sateenvarjo","accessories/umbrella"]],"at":0},
   {"q":"Lapsi menee veteen. Kuka on aivan vieressä?","l":"s:eq-piscine","r":["aikuinen","o:brassards"],"x":[["koira","pets/dog"],["kumiankka","x:badeand"]],"at":2}],
  yB: [
   {"q":"Lähdemme rullaluistelemaan. Mitä lapsi tarvitsee?","l":"n:skeeler","r":["kypärä ja polvisuojat","n:helmknie"],"x":[["pelastusliivit","a:flytvast"],["turvaistuin","x:bilstol"]],"at":0},
   {"q":"Lähdemme luistelemaan jäälle. Mitä lapsi panee päähän?","l":"k:jaa","r":["kypärä","o:hjalm"],"x":[["sateenvarjo","accessories/umbrella"],["hiekkalapio","toys/shovel"]],"at":1}],
  },
  'K-970': {
  A: [
   {"q":"Missä kuvassa soitetaan 112?","r":["talo palaa","m:huset_brenner"],"x":[["nalle putosi","a:tappat"],["maito kaatui","s:laitrenverse"]],"at":0},
   {"q":"Mikä näistä on hätä?","r":["joku on pudonnut jäihin","a:isvak"],"x":[["kynä katkesi","a:bruten"],["vetoketju on jumissa","s:blousonbloque"]],"at":1}],
  B: [
   {"q":"Missä kuvassa tarvitaan ambulanssia?","r":["kaksi autoa on törmännyt","a:krock"],"x":[["polveen tuli naarmu","s:genou"],["kynä katkesi","a:bruten"]],"at":0},
   {"q":"Missä kuvassa tarvitaan apua heti?","r":["joku makaa maassa eikä vastaa","x:opaligt"],"x":[["maito kaatui","s:laitrenverse"],["vetoketju on jumissa","s:blousonbloque"]],"at":2}],
  yA: [
   {"q":"Missä kuvassa tarvitaan palokuntaa?","r":["metsä palaa","x:skogbrann"],"x":[["nalle putosi","a:tappat"],["kynä katkesi","a:bruten"]],"at":0},
   {"q":"Mikä näistä on hätä?","r":["joku ei herää","a:medvetslos"],"x":[["vetoketju on jumissa","s:blousonbloque"],["maito kaatui","s:laitrenverse"]],"at":1}],
  yB: [
   {"q":"Missä kuvassa ei tarvitse soittaa 112?","r":["polveen tuli naarmu","s:genou"],"x":[["talo palaa","m:huset_brenner"],["joku makaa maassa eikä vastaa","x:opaligt"]],"at":2},
   {"q":"Missä kuvassa tarvitaan pelastajia?","r":["joku on jäissä","a:isvak"],"x":[["nalle putosi","a:tappat"],["polveen tuli naarmu","s:genou"]],"at":0}],
  },
  'K-806': {
  A: [
   {"q":"Kylpyhuoneessa on kolme tavaraa. Mihin et koske?","r":["pesusuihke","o:spray"],"x":[["kumiankka","x:badeand"],["kampa","around the house/comb"]],"at":0},
   {"q":"Pöydällä on kolme tavaraa. Mihin et koske?","r":["lääkkeet","o:medicament"],"x":[["omena","fruits/apple"],["väriliitu","classroom/crayon"]],"at":2}],
  B: [
   {"q":"Lattialla on kolme tavaraa. Mihin et koske?","r":["pyykkikapselit","o:capsules"],"x":[["pallo","toys/ball"],["nalle","toys/teddy_bear"]],"at":2},
   {"q":"Kaapissa on kolme tavaraa. Mihin et koske?","r":["puhdistusaine","o:javel"],"x":[["kirja","classroom/book"],["palapeli","activities/puzzle"]],"at":1}],
  },
  'K-960': {
  A: [
   {"q":"Sisällä kävelemme. Katso lasta. Toimiiko hän niin?","l":"s:couloircourt#3","s":"peukalo","r":1},
   {"q":"Aamupiirissä puhumme yksi kerrallaan. Katso lapsia. Toimivatko he niin?","l":"x:haandopp","s":"peukalo","r":0}],
  B: [
   {"q":"Leikin jälkeen siivoamme. Katso lasta. Toimiiko hän niin?","l":"s:range-caisse#2","s":"peukalo","r":0},
   {"q":"Jonossa odotamme omaa vuoroa. Katso lapsia. Toimivatko he niin?","l":"s:doublefile","s":"peukalo","r":1}],
  yA: [
   {"q":"Tussit pannaan paikoilleen. Katso lasta. Toimiiko hän niin?","l":"s:feutresparterre#5","s":"peukalo","r":1},
   {"q":"Kun aikuinen lukee, kuuntelemme. Katso lapsia. Toimivatko he niin?","l":"s:histoirelue","s":"peukalo","r":0}],
  yB: [
   {"q":"Jaamme tussit. Katso lapsia. Toimivatko he niin?","l":"a:delar","s":"peukalo","r":0},
   {"q":"Kaikki saavat käyttää hiekkalaatikon leluja. Katso lapsia. Toimivatko he niin?","l":"a:hinktar#1","s":"peukalo","r":1}],
  },
  'K-709': {
  A: [
   {"q":"”Haluatko, että autan sinua?” Onko se ystävällisesti sanottu?","s":"peukalo","r":0},
   {"q":"Kaksi lasta. Katso käsiä. Ovatko ne ystävälliset?","l":"a:knuffar#4","s":"peukalo","r":1}],
  B: [
   {"q":"”Mene pois, et sinä osaa.” Onko se ystävällisesti sanottu?","s":"peukalo","r":1},
   {"q":"Kaksi lasta. Katso käsiä. Ovatko ne ystävälliset?","l":"a:trostar#5","s":"peukalo","r":0}],
  yA: [
   {"q":"Joku on kaatunut. Katso käsiä. Ovatko ne ystävälliset?","l":"a:hjalpupp#6","s":"peukalo","r":0},
   {"q":"”Sinun piirustuksesi on ruma.” Onko se ystävällisesti sanottu?","s":"peukalo","r":1}],
  yB: [
   {"q":"Kaksi lasta, yksi lelu. Katso käsiä. Ovatko ne ystävälliset?","l":"s:arrache#2","s":"peukalo","r":1},
   {"q":"”Lähdetkö minun kanssani leikkimään?” Onko se ystävällisesti sanottu?","s":"peukalo","r":0}],
  },
  'K-871': {
  A: [
   {"q":"Leikki on loppunut. Katso palikoita. Kummassa kuvassa asiat ovat hyvin?","r":["palikat laatikossa","o:caissecubes#range"],"x":[["palikat lattialla","o:caissecubes#vrac"]],"at":0},
   {"q":"Piirtäminen on loppunut. Katso tussia. Kummassa kuvassa asiat ovat hyvin?","r":["tussi korkki kiinni","o:feutre#ferme"],"x":[["tussi ilman korkkia","o:feutre#ouvert"]],"at":1}],
  B: [
   {"q":"Tulimme ulkoa. Katso saappaita. Kummassa kuvassa asiat ovat hyvin?","r":["saappaat telineessä","k:kengat#ok"],"x":[["saappaat lattialla","k:kengat#ei"]],"at":0},
   {"q":"Lukeminen on loppunut. Katso kirjoja. Kummassa kuvassa asiat ovat hyvin?","r":["kirjat pystyssä hyllyssä","o:livres#droits"],"x":[["kirjat kasassa","o:livres#tas"]],"at":1}],
  yA: [
   {"q":"Tulimme ulkoa. Katso takkia. Kummassa kuvassa asiat ovat hyvin?","r":["takki naulassa","o:manteaupat#haut"],"x":[["takki lattialla","o:manteaupat#bas"]],"at":1},
   {"q":"Maalaaminen on loppunut. Katso pensseliä. Kummassa kuvassa asiat ovat hyvin?","r":["puhdas pensseli purkissa","o:pinceaupot#propre"],"x":[["likainen pensseli vedessä","o:pinceaupot#sale"]],"at":0}],
  yB: [
   {"q":"Askartelu on loppunut. Katso saksia. Kummassa kuvassa asiat ovat hyvin?","r":["sakset purkissa","o:ciseauxpot#range"],"x":[["sakset tuolilla","o:ciseauxpot#chaise"]],"at":1},
   {"q":"Pallopeli on loppunut. Katso palloja. Kummassa kuvassa asiat ovat hyvin?","r":["pallot korissa","k:pallot#ok"],"x":[["pallot lattialla","k:pallot#ei"]],"at":0}],
  },
  'K-301': {
  A: [
   {"q":"Lapsi kompastui mattoon, ja torni kaatui. Kävikö se vahingossa vai tahallaan?","l":"x:ongeluk#toren3","s":"tahto","r":0},
   {"q":"Lapsi oli vihainen. Hän tähtäsi toista palikalla. Kävikö se vahingossa vai tahallaan?","l":"a:kastar#1","s":"tahto","r":1}],
  B: [
   {"q":"Lapsi halusi, että torni kaatuu. Kävikö se vahingossa vai tahallaan?","l":"a:river#5","s":"tahto","r":1},
   {"q":"Lapsi hyppäsi lätäkköön eikä huomannut kaveria. Vettä roiskui. Kävikö se vahingossa vai tahallaan?","l":"k:v-vesi#6","s":"tahto","r":0}],
  yA: [
   {"q":"Lapsi suuttui ja repi piirustuksen kahtia. Kävikö se vahingossa vai tahallaan?","l":"x:expres#scheur4","s":"tahto","r":1},
   {"q":"Lapsen käsi osui maalipurkkiin, kun hän kurotti eteenpäin. Kävikö se vahingossa vai tahallaan?","l":"x:ongeluk#verf1","s":"tahto","r":0}],
  yB: [
   {"q":"Lapsi potkaisi palloa, ja se lensi väärään suuntaan. Kävikö se vahingossa vai tahallaan?","l":"x:ongeluk#bal2","s":"tahto","r":0},
   {"q":"Lapsi halusi härnätä ja otti toisen pipon. Kävikö se vahingossa vai tahallaan?","l":"a:tarmossan#3","s":"tahto","r":1}],
  },
  'K-808': {
  A: [
   {"q":"Yhtä lasta on kiusattu. Kaksi lasta menee kertomaan aikuiselle. Auttaako se?","l":"s:st3","s":"peukalo","r":0},
   {"q":"Yksi lapsi on surullinen, ja toinen nauraa hänelle. Auttaako se?","l":"a:skrattar#2","s":"peukalo","r":1}],
  B: [
   {"q":"Yhdelle lapselle nauretaan. Joku seisoo sivussa eikä tee mitään. Auttaako se?","l":"a:tittarpa#3","s":"peukalo","r":1},
   {"q":"Yksi lapsi seisoo yksin, ja toiset pyytävät hänet mukaan. Auttaako se?","l":"a:bjuder","s":"peukalo","r":0}],
  },
  'K-716': {
  A: [
   {"q":"Millä likaiset vaatteet pestiin ennen vanhaan?","r":["pyykkilauta","m:vaskebrett"],"x":[["pyykinpesukone","around the house/washing_machine"],["sähköliesi","k:liesi"]],"at":0},
   {"q":"Mikä antaa nyt valoa huoneeseen, kun painamme katkaisinta?","r":["pöytälamppu","around the house/lamp"],"x":[["öljylamppu","k:petroolilamppu"],["maitotonkka","k:maitotonkka"]],"at":2}],
  B: [
   {"q":"Millaisessa pakkauksessa maito nyt ostetaan kaupasta?","r":["maitotölkki","su/mjolkpaket"],"x":[["maitotonkka","k:maitotonkka"],["mustekynä ja mustepullo","o:av-plume"]],"at":1},
   {"q":"Millä kirje kirjoitettiin ennen vanhaan?","r":["mustekynä ja mustepullo","o:av-plume"],"x":[["kannettava tietokone","w:laptop"],["kuulakärkikynä","m:kulepenn"]],"at":0}],
  yA: [
   {"q":"Mikä pesee likaiset vaatteet nyt?","r":["pyykinpesukone","around the house/washing_machine"],"x":[["pyykkilauta","m:vaskebrett"],["kirjoituskone","m:skrivemaskin"]],"at":2},
   {"q":"Millä huone valaistiin ennen vanhaan?","r":["öljylamppu","k:petroolilamppu"],"x":[["pöytälamppu","around the house/lamp"],["jääkaappi","w:kyl"]],"at":1}],
  yB: [
   {"q":"Missä maito vietiin maatilalta ennen vanhaan?","r":["maitotonkka","k:maitotonkka"],"x":[["maitotölkki","su/mjolkpaket"],["jääkaappi","w:kyl"]],"at":1},
   {"q":"Millä nyt soitetaan, kun ollaan retkellä?","r":["älypuhelin","o:au-tel"],"x":[["puhelin, jossa on johto","o:av-tel"],["kirjoituskone","m:skrivemaskin"]],"at":0}],
  },
  'K-471': {
  A: [
   {"q":"Kuka on elänyt kauimmin?","r":["vanhus","x:livet#51"],"x":[["lapsi","x:livet#21"],["aikuinen","x:livet#41"]],"at":2},
   {"q":"Kuka opettelee juuri kävelemään?","r":["taapero","x:livet#13"],"x":[["nuori","x:livet#33"],["aikuinen","x:livet#43"]],"at":0}],
  B: [
   {"q":"Kuka käy esiopetuksessa?","r":["lapsi","x:livet#20"],"x":[["vauva","x:livet#00"],["aikuinen","x:livet#40"]],"at":0},
   {"q":"Kuka on syntynyt vasta äsken?","r":["vauva","x:livet#05"],"x":[["taapero","x:livet#15"],["nuori","x:livet#35"]],"at":1}],
  yA: [
   {"q":"Kaikissa kuvissa on sama ihminen. Mikä kuva on otettu ensin?","r":["aivan pieni vauva","x:livet#04"],"x":[["lapsi","x:livet#24"],["vanhus","x:livet#54"]],"at":1},
   {"q":"Kaikissa kuvissa on sama ihminen. Mikä kuva on otettu viimeisenä?","r":["nuori","x:livet#31"],"x":[["vauva","x:livet#01"],["taapero","x:livet#11"]],"at":2}],
  yB: [
   {"q":"Kaikissa kuvissa on sama ihminen. Mikä kuva on otettu ensin?","r":["taapero seisoo","x:livet#15"],"x":[["nuori","x:livet#35"],["aikuinen","x:livet#45"]],"at":2},
   {"q":"Kaikissa kuvissa on sama ihminen. Mikä kuva on otettu viimeisenä?","r":["vanha ihminen","x:livet#53"],"x":[["taapero","x:livet#13"],["nuori","x:livet#33"]],"at":0}],
  },
  'K-966': {
  A: [
   {"q":"Näin lapset äänestivät, mitä tehdään ulkona. Mikä sai eniten ääniä?","l":"x:stem#zandbak4-schommel6-voetbal3","r":["keinu","x:keus#schommel"],"x":[["hiekkalaatikko","x:keus#zandbak"],["jalkapallo","x:keus#voetbal"]],"at":1},
   {"q":"Näin lapset äänestivät, mitä syödään välipalaksi. Mikä sai eniten ääniä?","l":"x:stem#appel3-peer1-banaan5","r":["banaani","x:keus#banaan"],"x":[["omena","x:keus#appel"],["päärynä","x:keus#peer"]],"at":2}],
  B: [
   {"q":"Näin lapset äänestivät, mitä syödään välipalaksi. Mikä sai eniten ääniä?","l":"x:stem#peer6-banaan5-appel4","r":["päärynä","x:keus#peer"],"x":[["banaani","x:keus#banaan"],["omena","x:keus#appel"]],"at":2},
   {"q":"Näin lapset äänestivät, mitä tehdään ulkona. Mikä sai eniten ääniä?","l":"x:stem#glijbaan5-bosje4-stoepkrijt2","r":["liukumäki","x:keus#glijbaan"],"x":[["metsä","x:keus#bosje"],["katuliitu","x:keus#stoepkrijt"]],"at":1}],
  yA: [
   {"q":"Näin lapset äänestivät, mitä tehdään ulkona. Mikä sai eniten ääniä?","l":"x:stem#voetbal2-stoepkrijt5-zandbak6","r":["hiekkalaatikko","x:keus#zandbak"],"x":[["jalkapallo","x:keus#voetbal"],["katuliitu","x:keus#stoepkrijt"]],"at":1},
   {"q":"Näin lapset äänestivät, mitä syödään välipalaksi. Mikä sai eniten ääniä?","l":"x:stem#aardbei6-appel2-banaan4","r":["mansikka","x:keus#aardbei"],"x":[["omena","x:keus#appel"],["banaani","x:keus#banaan"]],"at":2}],
  yB: [
   {"q":"Näin lapset äänestivät, mitä syödään välipalaksi. Mikä sai eniten ääniä?","l":"x:stem#peer3-aardbei1-appel6","r":["omena","x:keus#appel"],"x":[["päärynä","x:keus#peer"],["mansikka","x:keus#aardbei"]],"at":0},
   {"q":"Näin lapset äänestivät, mitä tehdään ulkona. Mikä sai eniten ääniä?","l":"x:stem#stoepkrijt1-voetbal4-schommel3","r":["jalkapallo","x:keus#voetbal"],"x":[["katuliitu","x:keus#stoepkrijt"],["keinu","x:keus#schommel"]],"at":2}],
  },
  'K-721': {
  A: [
   {"q":"Kaksi lasta jakaa keksit. Missä kuvassa kumpikin saa yhtä monta?","r":["kolme keksiä kummallekin","x:verdeeld#3-3"],"x":[["toiselle kaksi keksiä, toiselle neljä","x:verdeeld#2-4"],["toiselle viisi keksiä, toiselle yksi","x:verdeeld#5-1"]],"at":2},
   {"q":"Kaksi lasta jakaa keksit. Missä kuvassa kumpikin saa yhtä monta?","r":["kaksi keksiä kummallekin","x:verdeeld#2-2"],"x":[["toiselle kolme keksiä, toiselle yksi","x:verdeeld#3-1"],["toiselle yksi keksi, toiselle kolme","x:verdeeld#1-3"]],"at":1}],
  B: [
   {"q":"Kaksi lasta jakaa keksit. Missä kuvassa kumpikin saa yhtä monta?","r":["yksi keksi kummallekin","x:verdeeld#1-1"],"x":[["toiselle kaksi keksiä, toiselle yksi","x:verdeeld#2-1"],["toiselle yksi keksi, toiselle kaksi","x:verdeeld#1-2"]],"at":2},
   {"q":"Kaksi lasta jakaa keksit. Missä kuvassa kumpikin saa yhtä monta?","r":["neljä keksiä kummallekin","x:verdeeld#4-4"],"x":[["toiselle kolme keksiä, toiselle viisi","x:verdeeld#3-5"],["toiselle viisi keksiä, toiselle kolme","x:verdeeld#5-3"]],"at":0}],
  yA: [
   {"q":"Lapset ovat jakaneet keksit reilusti. Mikä kuva se on?","r":["viisi keksiä kummallekin","x:verdeeld#5-5"],"x":[["toiselle viisi keksiä, toiselle kaksi","x:verdeeld#5-2"],["toiselle kolme keksiä, toiselle neljä","x:verdeeld#3-4"]],"at":1},
   {"q":"Lapset ovat jakaneet keksit reilusti. Mikä kuva se on?","r":["kummallakin kaksi keksiä","x:verdeeld#2-2"],"x":[["toiselle kaksi keksiä, toiselle kolme","x:verdeeld#2-3"],["toiselle neljä keksiä, toiselle yksi","x:verdeeld#4-1"]],"at":0}],
  yB: [
   {"q":"Lapset ovat jakaneet keksit reilusti. Mikä kuva se on?","r":["kummallakin neljä keksiä","x:verdeeld#4-4"],"x":[["toiselle kaksi keksiä, toiselle viisi","x:verdeeld#2-5"],["toiselle neljä keksiä, toiselle kaksi","x:verdeeld#4-2"]],"at":2},
   {"q":"Lapset ovat jakaneet keksit reilusti. Mikä kuva se on?","r":["kummallakin kolme keksiä","x:verdeeld#3-3"],"x":[["toiselle kolme keksiä, toiselle neljä","x:verdeeld#3-4"],["toiselle yksi keksi, toiselle viisi","x:verdeeld#1-5"]],"at":0}],
  },
  'K-786': {
  A: [
   {"q":"Lapsen hiha on jumissa. Mikä auttaa?","l":"s:manchecoincee","r":["takki autetaan päälle","o:ai-manche"],"x":[["kannetaan yhdessä","o:ai-porter"],["laastari","su/pflaster"]],"at":1},
   {"q":"Kassit ovat raskaat. Mikä auttaa?","l":"a:tung","r":["kannetaan yhdessä","o:ai-porter"],"x":[["laastari","su/pflaster"],["takki autetaan päälle","o:ai-manche"]],"at":2}],
  B: [
   {"q":"Lapsi seisoo yksin ja katsoo toisia. Mikä auttaa?","l":"a:ensam","r":["lapsi otetaan mukaan","o:ai-main"],"x":[["kannetaan yhdessä","o:ai-porter"],["rätti","x:doek"]],"at":1},
   {"q":"Lapsi kastuu ulkona. Mikä auttaa?","l":"a:blot","r":["sateenvarjo jaetaan","o:ai-parapluie"],"x":[["lapsi otetaan mukaan","o:ai-main"],["rätti","x:doek"]],"at":0}],
  yA: [
   {"q":"Lapsella on jano. Mikä auttaa?","l":"a:torstig","r":["lasi vettä","o:verreeau"],"x":[["laastari","su/pflaster"],["takki autetaan päälle","o:ai-manche"]],"at":2},
   {"q":"Lasi kaatui. Mikä auttaa?","l":"s:laitrenverse","r":["rätti","x:doek"],"x":[["kannetaan yhdessä","o:ai-porter"],["lapsi otetaan mukaan","o:ai-main"]],"at":0}],
  yB: [
   {"q":"Lapsi pelkää pimeää. Mikä auttaa?","l":"k:pimea","r":["yövalo","x:nachtlamp"],"x":[["rätti","x:doek"],["voileipä","x:brodskive"]],"at":0},
   {"q":"Lapsella on kylmä. Mikä auttaa?","l":"a:fryser","r":["toppatakki","x:boblejakke"],"x":[["lasi vettä","o:verreeau"],["laastari","su/pflaster"]],"at":1}],
  },
  'K-965': {
  A: [
   {"q":"On divali, valon juhla. Kotona palaa pieniä liekkejä savikupeissa. Mikä kuva kuuluu siihen?","r":["öljylamppu","su/diya"],"x":[["munkki","su/vappumunkki"],["pajunoksia, joissa on höyheniä","k:virpomisvitsa"]],"at":2},
   {"q":"On joulu. Oksilla on palloja ja valoja. Mikä kuva kuuluu siihen?","r":["koristeltu kuusi","m:juletre"],"x":[["iso kokko","su/juhannuskokko"],["leivonnaisia","su/gateaux-aid"]],"at":0}],
  B: [
   {"q":"On juhannus. Tuli palaa järven rannalla, eikä yöllä tule pimeää. Mikä kuva kuuluu siihen?","r":["iso kokko","su/juhannuskokko"],"x":[["koristeltu kuusi","m:juletre"],["munkki","su/vappumunkki"]],"at":0},
   {"q":"On id al-fitr. Paasto on ohi, ja moni syö sukulaisten kanssa jotakin makeaa. Mikä kuva kuuluu siihen?","r":["leivonnaisia","su/gateaux-aid"],"x":[["pajunoksia, joissa on höyheniä","k:virpomisvitsa"],["öljylamppu","su/diya"]],"at":2}],
  yA: [
   {"q":"On hanukka. Joka ilta syttyy yksi liekki lisää. Mikä kuva kuuluu siihen?","r":["kynttelikkö, jossa on monta haaraa","su/chanukkia"],"x":[["koristeltu kuusi","m:juletre"],["ilotulitus","su/neujahr"]],"at":0},
   {"q":"On palmusunnuntai. Monet lapset kulkevat ovelta ovelle ja virpovat. Mikä kuva kuuluu siihen?","r":["pajunoksia, joissa on höyheniä","k:virpomisvitsa"],"x":[["iso kokko","su/juhannuskokko"],["kakku ja kynttilät","x:taartje#6"]],"at":1}],
  yB: [
   {"q":"On nouruz, kevään uusi vuosi. Moni perhe kattaa pöydän kauniiksi. Mikä kuva kuuluu siihen?","r":["pöytä, jolla on versoja ja munia","k:nouruz"],"x":[["kynttelikkö, jossa on monta haaraa","su/chanukkia"],["ilotulitus","su/neujahr"]],"at":1},
   {"q":"On vappu. Moni juo simaa ja syö jotakin sokerista. Mikä kuva kuuluu siihen?","r":["munkki","su/vappumunkki"],"x":[["öljylamppu","su/diya"],["pajunoksia, joissa on höyheniä","k:virpomisvitsa"]],"at":2}],
  },
  'K-780': {
  A: [
   {"q":"Mikä näistä on moskeija? Sen kupolin päällä on kuunsirppi.","r":["moskeija","x:moskee"],"x":[["luterilainen kirkko","k:osa#kirkko"],["hindutemppeli","x:mandir"]],"at":1},
   {"q":"Mikä näistä on ortodoksinen tsasouna? Sen kupoli on sipulin muotoinen.","r":["ortodoksinen tsasouna","k:tsasouna"],"x":[["synagoga","x:synagoge"],["buddhalainen temppeli","m:tempelb"]],"at":0}],
  B: [
   {"q":"Mikä näistä on luterilainen kirkko? Sen korkeassa tornissa on risti.","r":["luterilainen kirkko","k:osa#kirkko"],"x":[["moskeija","x:moskee"],["synagoga","x:synagoge"]],"at":0},
   {"q":"Mikä näistä on buddhalainen temppeli? Siinä on kaksi kattoa päällekkäin.","r":["buddhalainen temppeli","m:tempelb"],"x":[["ortodoksinen tsasouna","k:tsasouna"],["hindutemppeli","x:mandir"]],"at":1}],
  },
  'K-156': {
  A: [
   {"q":"Mitä monissa ikkunoissa on itsenäisyyspäivän iltana?","r":["kaksi kynttilää","su/kaksi-kynttilaa"],"x":[["pajunoksia, joissa on höyheniä","k:virpomisvitsa"],["ilmapalloja ja lippu","k:vappulippu"]],"at":1},
   {"q":"Yksi näistä kuvista on joulukuulta. Mikä kuva on itsenäisyyspäivältä?","r":["lippu nousee, maassa on lunta","k:lippunousee"],"x":[["kokko ja lippu rannalla","k:kesalippu"],["ilmapalloja ja lippu","k:vappulippu"]],"at":0}],
  B: [
   {"q":"Itsenäisyyspäivä on joulukuussa. Mikä kuva on itsenäisyyspäivältä?","r":["talvi-ilta ja lippu pihalla","su/itsenaisyyspaivan-koti"],"x":[["ilmapalloja ja lippu","k:vappulippu"],["kokko ja lippu rannalla","k:kesalippu"]],"at":1},
   {"q":"Mitä moni katsoo yhdessä itsenäisyyspäivän iltana?","r":["Linnan juhlat","k:linnanjuhlat"],"x":[["kokko ja lippu rannalla","k:kesalippu"],["uiminen kesällä","summer/swimming"]],"at":2}],
  },
  'K-213': {
  A: [
   {"q":"Postinjakaja on töissä. Mitä hän jakaa?","l":"occupations/mail_carrier","r":["kirjekuori","post office/envelope"],"x":[["leipä","At the Supermarket/bread"],["vasara","tools/hammer"]],"at":0},
   {"q":"Maanviljelijä on töissä. Millä hän ajaa pellolla?","l":"occupations/farmer","r":["traktori","vehicles/tractor"],"x":[["bussi","vehicles/bus"],["paloauto","su/brannbil"]],"at":2}],
  B: [
   {"q":"Pelastaja saa hälytyksen. Millä hän lähtee?","l":"occupations/firefighter","r":["paloauto","su/brannbil"],"x":[["traktori","vehicles/tractor"],["bussi","vehicles/bus"]],"at":1},
   {"q":"Rakentaja on töissä. Millä hän lyö naulan?","l":"occupations/carpenter","r":["vasara","tools/hammer"],"x":[["sakset","classroom/scissors"],["kirjekuori","post office/envelope"]],"at":2}],
  },
  'K-777': {
  A: [
   {"q":"Missä metro kulkee? Kaupungissa, maalla vai molemmissa?","l":"k:metro","s":"seutu","r":0},
   {"q":"Missä puimuri ajaa? Kaupungissa, maalla vai molemmissa?","l":"k:puimuri","s":"seutu","r":1}],
  B: [
   {"q":"Missä koiria asuu? Kaupungissa, maalla vai molemmissa?","l":"pets/dog","s":"seutu","r":2},
   {"q":"Missä on paljon viljapeltoja? Kaupungissa, maalla vai molemmissa?","l":"x:graanveld","s":"seutu","r":1}],
  yA: [
   {"q":"Missä raitiovaunu kulkee? Kaupungissa, maalla vai molemmissa?","l":"su/strassenbahn","s":"seutu","r":0},
   {"q":"Missä ajetaan polkupyörällä? Kaupungissa, maalla vai molemmissa?","l":"vehicles/bicycle","s":"seutu","r":2}],
  yB: [
   {"q":"Missä kasvaa puita? Kaupungissa, maalla vai molemmissa?","l":"o:rep-arbre","s":"seutu","r":2},
   {"q":"Missä on heinäpaaleja pellolla? Kaupungissa, maalla vai molemmissa?","l":"k:paalit","s":"seutu","r":1}],
  },
  'K-210': {
  A: [
   {"q":"Mikä näistä kulkee vedessä?","r":["purjevene","vehicles/sailboat"],"x":[["lentokone","vehicles/airplane"],["bussi","vehicles/bus"]],"at":2},
   {"q":"Mikä näistä kulkee ilmassa?","r":["helikopteri","vehicles/helicopter"],"x":[["juna","vehicles/train"],["purjevene","vehicles/sailboat"]],"at":1}],
  B: [
   {"q":"Mikä näistä kulkee raiteilla?","r":["juna","vehicles/train"],"x":[["auto","vehicles/car"],["helikopteri","vehicles/helicopter"]],"at":0},
   {"q":"Mikä näistä kulkee maalla?","r":["polkupyörä","vehicles/bicycle"],"x":[["lentokone","vehicles/airplane"],["purjevene","vehicles/sailboat"]],"at":1}],
  },
  'K-175': {
  A: [
   {"q":"Joku otti kuvan oikeasta joutsenesta. Onko se totta, tarua vai mainos?","l":"k:tosi#joutsen","s":"totta","r":0},
   {"q":"Kaupan ikkunassa on tämä kuva. Kauppa haluaa myydä mehua. Onko se totta, tarua vai mainos?","l":"su/werbung-saft","s":"totta","r":2}],
  B: [
   {"q":"Elokuvassa karhu osaa puhua. Onko se totta, tarua vai mainos?","l":"k:taru#karhu","s":"totta","r":1},
   {"q":"Joku otti kuvan oikeasta raitiovaunusta. Onko se totta, tarua vai mainos?","l":"k:tosi#raitio","s":"totta","r":0}],
  yA: [
   {"q":"Pysäkillä on tämä kuva. Joku haluaa, että ostat kengät. Onko se totta, tarua vai mainos?","l":"su/werbung-schuhe","s":"totta","r":2},
   {"q":"Elokuvassa lentää lohikäärme. Onko se totta, tarua vai mainos?","l":"k:taru#lohi","s":"totta","r":1}],
  yB: [
   {"q":"Joku otti kuvan oikeasta oravasta. Onko se totta, tarua vai mainos?","l":"k:tosi#orava","s":"totta","r":0},
   {"q":"Ohjelma katkeaa, ja tämä kuva tulee ruutuun. Joku haluaa, että pyydät lelua. Onko se totta, tarua vai mainos?","l":"su/werbung-spielzeug","s":"totta","r":2}],
  },
  'K-889': {
  A: [
   {"q":"On yö. Lapsi katsoo ruutua sängyssä. Onko se hyvä tapa?","l":"k:ruutu-sanky#0","s":"peukalo","r":1},
   {"q":"Lapsi pitää tauon ja liikkuu. Onko se hyvä tapa?","l":"k:ruutu-tauko#2","s":"peukalo","r":0}],
  B: [
   {"q":"Lapsi kysyy ensin aikuiselta. Onko se hyvä tapa?","l":"k:ruutu-kysyy#4","s":"peukalo","r":0},
   {"q":"Ruutu on aivan silmien edessä. Onko se hyvä tapa?","l":"k:ruutu-lattia#3","s":"peukalo","r":1}],
  yA: [
   {"q":"Lapsi istuu pöydän ääressä, ja ruutu on kaukana silmistä. Onko se hyvä tapa?","l":"k:ruutu-poyta#0","s":"peukalo","r":0},
   {"q":"Kuulokkeista kuuluu hyvin kova ääni. Onko se hyvä tapa?","l":"su/kopfhoerer-laut","s":"peukalo","r":1}],
  yB: [
   {"q":"Lapsi katsoo ruutua, vaikka on ruoka-aika. Onko se hyvä tapa?","l":"k:ruutu-syo#6","s":"peukalo","r":1},
   {"q":"Kuulokkeista kuuluu hiljainen ääni. Onko se hyvä tapa?","l":"su/kopfhoerer-leise","s":"peukalo","r":0}],
  },
  'K-725': {
  A: [
   {"q":"Kuka näyttää taululla, miten kirjain kirjoitetaan?","r":["luokanopettaja","x:time#abc"],"x":[["keittäjä","k:keittaja"],["siivooja","s:qui-entretien"]],"at":2},
   {"q":"Kuka korjaa oven, joka ei mene kiinni?","r":["vahtimestari","x:concierge"],"x":[["terveydenhoitaja","su/skolskoterska"],["keittäjä","k:keittaja"]],"at":1}],
  B: [
   {"q":"Kuka mittaa, miten pitkäksi olet kasvanut?","r":["terveydenhoitaja","su/skolskoterska"],"x":[["siivooja","s:qui-entretien"],["vahtimestari","x:concierge"]],"at":0},
   {"q":"Kuka tekee ruoan, jonka kaikki syövät?","r":["keittäjä","k:keittaja"],"x":[["rehtori","s:qui-directeur"],["vahtimestari","x:concierge"]],"at":2}],
  yA: [
   {"q":"Kuka pesee lattian?","r":["siivooja","s:qui-entretien"],"x":[["rehtori","s:qui-directeur"],["terveydenhoitaja","su/skolskoterska"]],"at":1},
   {"q":"Kuka istuu lapsen vieressä ja auttaa tehtävässä?","r":["koulunkäynninohjaaja","k:ohjaaja"],"x":[["keittäjä","k:keittaja"],["vahtimestari","x:concierge"]],"at":0}],
  yB: [
   {"q":"Kuka johtaa koko koulua ja työskentelee toimistossa?","r":["rehtori","s:qui-directeur"],"x":[["siivooja","s:qui-entretien"],["keittäjä","k:keittaja"]],"at":2},
   {"q":"Kuka kuuntelee, kun korvaan tai mahaan sattuu?","r":["kouluterveydenhoitaja","su/skolskoterska"],"x":[["vahtimestari","x:concierge"],["siivooja","s:qui-entretien"]],"at":0}],
  },
  'K-812': {
  A: [
   {"q":"Mihin ripustat takin?","r":["naulakot","x:garderobe"],"x":[["ruokala","s:salle-cantine"],["koulun kirjasto","s:salle-biblio"]],"at":0},
   {"q":"Mihin menet, kun on pissahätä?","r":["vessa","s:salle-toilettes"],"x":[["luokka","s:salle-classe"],["liikuntasali","x:gymsal"]],"at":2}],
  B: [
   {"q":"Mistä voit lainata tarinan kotiin luettavaksi?","r":["koulun kirjasto","s:salle-biblio"],"x":[["ruokala","s:salle-cantine"],["koulun piha","x:skolegaard"]],"at":1},
   {"q":"Missä kiipeilet ja hypit sisällä?","r":["liikuntasali","x:gymsal"],"x":[["luokka","s:salle-classe"],["vessa","s:salle-toilettes"]],"at":2}],
  yA: [
   {"q":"Missä opettelet kirjaimia?","r":["luokka","s:salle-classe"],"x":[["ruokala","s:salle-cantine"],["koulun piha","x:skolegaard"]],"at":1},
   {"q":"Mihin menet leikkimään, kun oppitunnit ovat ohi?","r":["iltapäiväkerho","x:sforom"],"x":[["vessa","s:salle-toilettes"],["naulakot","x:garderobe"]],"at":2}],
  yB: [
   {"q":"Missä olet välitunnilla?","r":["koulun piha","x:skolegaard"],"x":[["luokka","s:salle-classe"],["ruokala","s:salle-cantine"]],"at":0},
   {"q":"Missä syöt lounaan?","r":["ruokala","s:salle-cantine"],"x":[["koulun kirjasto","s:salle-biblio"],["naulakot","x:garderobe"]],"at":2}],
  },
  'K-977': {
  A: [
   {"q":"Valo on punainen. Lapsi ja aikuinen odottavat. Onko se turvallista?","l":"s:tv-attend","s":"peukalo","r":0},
   {"q":"Lapsi aikoo ylittää kadun autojen välistä. Onko se turvallista?","l":"x:uro-tv-entrevoitures","s":"peukalo","r":1}],
  B: [
   {"q":"Joku ylittää kadun ja katsoo samalla puhelinta. Onko se turvallista?","l":"x:uro-tv-telephone","s":"peukalo","r":1},
   {"q":"Lapsi ja aikuinen kävelevät jalkakäytävällä. Onko se turvallista?","l":"k:jalkakaytava","s":"peukalo","r":0}],
  yA: [
   {"q":"Valo on punainen. Lapsi juoksee kadulle. Onko se turvallista?","l":"x:uro-tv-rougecourt","s":"peukalo","r":1},
   {"q":"Lapsi ja aikuinen pysähtyvät kadun reunaan ja katsovat. Onko se turvallista?","l":"s:tv-regarde","s":"peukalo","r":0}],
  yB: [
   {"q":"Ryhmä kävelee jalkakäytävällä, ja kaikilla on heijastinliivit. Onko se turvallista?","l":"s:eq-gilet","s":"peukalo","r":0},
   {"q":"Auto liikkuu, mutta lapsi seisoo takapenkillä ilman vyötä. Onko se turvallista?","l":"x:uro-eq-debout","s":"peukalo","r":1}],
  },
};
const WRITE = {
  'K-962': [["runko","x:bjork#sommer","Mene oman puumme luo. Katso runkoa, koske siihen ja kerro, mitä huomaat."],["lehti","o:dore#bouleau","Etsi puumme alta lehti tai oksa. Katso, koske ja haista. Kerro, mitä huomaat."]],
  'K-969': [["kaksi","kitchen tools/plate","Nalle tulee kylään. Kata pöytä teille kahdelle ja kerro, mitä panet mihinkin."],["nelja","kitchen tools/cup","Kolme nukkea tulee kylään. Kata pöytä teille neljälle ja kerro, mitä panet mihinkin."]],
  'K-380': [["itse","o:savon","Pese kädet niin kuin olemme harjoitelleet. Kerro samalla, mitä teet."],["nukke","toys/doll","Nukke ei tiedä, miten kädet pestään. Näytä sille ja kerro samalla, mitä teet."]],
  'K-967': [["nalle","toys/teddy_bear","Tee nallesta varjo seinälle taskulampulla. Miten varjosta tulee iso? Entä pieni?"],["palikka","toys/blocks","Rakenna jotakin ja valaise se taskulampulla. Missä varjo on? Miten saat sen toiselle puolelle?"]],
  'K-747': [["lumi","s:g-soleil","Pane lunta kahteen kuppiin ja vie ne kahteen paikkaan. Missä lumi sulaa ensin? Käymme katsomassa."],["jaa","s:g-main","Tässä on kaksi jääpalaa. Miten saat toisen sulamaan nopeasti? Kokeile ja kerro."]],
  'K-749': [["silta","vehicles/truck","Rakenna silta, jonka alta kuorma-auto mahtuu ajamaan. Kokeile ja muuta sitä, mikä ei toimi."],["talo","toys/teddy_bear","Rakenna nallelle talo, jonka ovesta se mahtuu sisään. Kokeile ja muuta sitä, mikä ei toimi."]],
  'K-366': [["kartonki","su/mjolkpaket-ensam","Tässä on puhtaita, tyhjiä pakkauksia. Vie kolme niistä oikeaan astiaan ja kerro, miksi ne kuuluvat sinne."],["muovi","o:bouteillefermee","Välipala on syöty. Vie kolme jätettä oikeaan astiaan ja kerro, miksi ne kuuluvat sinne."]],
  'K-829': [["aikuinen","o:caillou","Valitse yksi kivi, mutta älä sano, mikä se on. Kerro siitä niin, että minä löydän sen."],["nalle","toys/teddy_bear","Valitse yksi kivi, mutta älä sano, mikä se on. Kerro siitä niin, että nalle löytää sen."]],
  'K-374': [["itse","s:tv-regarde","Lattialla on katu. Ylitä se niin kuin olemme harjoitelleet. Kerro samalla, mitä teet."],["nukke","toys/doll","Lattialla on katu. Opeta nukke ylittämään se. Näytä ja kerro, mitä teet."]],
  'K-807': [["nalle","toys/teddy_bear","Kaksi nukkea leikkii. Nalle haluaa mukaan. Näytä, mitä nalle voi tehdä ja sanoa."],["koira","pets/dog","Nallet rakentavat tornia. Koira seisoo yksin. Näytä, mitä nallet voivat tehdä ja sanoa."]],
  'K-873': [["pyora","vehicles/bicycle","Kaksi nukkea haluaa saman pyörän. Leiki, miten asia ratkeaa niin, että se sopii molemmille."],["lapio","beach/shovel","Kaksi nukkea haluaa saman lapion. Leiki, miten asia ratkeaa niin, että se sopii molemmille."]],
  'K-105': [["kuva","k:vanha-kauppa","Katso vanhaa kuvaa. Kerro, mitä näet ja mikä on nyt toisin."],["esine","o:av-tel","Tutki vanhaa esinettä. Kerro, mitä näet ja mitä nyt käytetään sen sijasta."]],
  'K-852': [["kuulo","toys/teddy_bear","Nalle kuulee huonosti. Pyydä nalle mukaan leikkiin niin, että se ymmärtää."],["nako","toys/doll","Nukke näkee huonosti. Auta nukke ovelta leikkiin niin, että se tietää, mitä tapahtuu."]],
  'K-791': [["laulu","music/drum","Laula kanssamme laulu, jonka olemme oppineet, ja keksi siihen liikkeet."],["nalle","toys/teddy_bear","Nalle ei osaa lauluamme. Opeta se nallelle liikkeiden kanssa."]],
  'K-723': [["rakenna","x:hus#rod","Rakenna palikoista pieni osa meidän seudustamme. Kerro, mitä siellä on ja mitä ihmiset siellä tekevät."],["aja","vehicles/bus","Aja bussilla sen paikan läpi, jonka rakensimme. Kerro, minkä ohi ajat ja mitä ihmiset siellä tekevät."]],
  'K-888': [["sampyla","k:pelti#sampyla-4","Sinä olet myyjä. Minä haluan neljä sämpylää. Palvele minua."],["piirakka","k:pelti#leipa-5","Sinä olet myyjä. Minä haluan viisi karjalanpiirakkaa. Palvele minua."]],
  'K-705': [["osaan","toys/blocks","Näytä jotakin, mitä osaat nyt mutta et osannut syksyllä. Kerro, miten opit sen."],["opettelen","x:schoenen","Valitse jotakin, mitä haluat oppia. Harjoittele sitä ja kerro, mikä auttaa."]],
};
const NATURE = ["K-745","K-963","K-691","K-962","K-964","K-802","K-094","K-969","K-898","K-054","K-097","K-967","K-355","K-096","K-901","K-380","K-690","K-158","K-159","K-747","K-694","K-897","K-384","K-749","K-748","K-975","K-976","K-366","K-702","K-973","K-971","K-829","K-803","K-970","K-806","K-374"];
module.exports = { SIGNS, T, WRITE, NATURE };

/** _da-units-world-k-checks-data.js: the questions of the observations of 0. klasse, nature and society (batch da-units-world-k, 2026-12-29).
 *  A, B: the two forms of the observation of the unit; yA, yB: those of an observation of the year. A card: q the question the adult reads aloud, l the
 *  picture asked about, r [word, picture] or the number of the sign, x the wrong pictures, at the place of the right one, s the row of signs (SIGNS).
 *  WRITE: what the child does while the adult watches [id, picture, words]. Every picture is drawn by _da-world-k-kit.js. Written by mk-data.js. */
'use strict';
const SIGNS = {
  "tommel": [["tommel op","thumb:1"],["tommel ned","thumb:0"]],
  "fund": [["blad","o:feuilles"],["kogle","camping/pinecone"],["frø","miscellaneous/acorn"]],
  "voksested": [["i jorden","o:sousterre"],["lavt over jorden","o:surplante"],["på et træ","o:surarbre"]],
  "sans": [["øjet","body parts/eye"],["øret","body parts/ear"],["næsen","body parts/nose"],["tungen","body parts/tongue"],["hånden","body parts/hand"]],
  "kraft": [["skubber","x:pijl#duw"],["trækker","x:pijl#trek"]],
  "magnet": [["sidder fast","o:aimant"],["sidder ikke fast","x:magneetleeg"]],
  "pant": [["pant","m:pantautomat"],["ikke pant","g:ikkepant"]],
  "strom": [["stikkontakt","g:stikkontakt"],["batteri","a:batteri"],["ingen strøm","o:ampoule#0"]],
  "hjaelp": [["ring 112","m:n112"],["det klarer vi","g:sammen"]],
  "vilje": [["et uheld","x:oeps"],["med vilje","x:expresgezicht"]],
  "sted": [["i byen","o:hab-ville"],["på landet","s:pays-campagne"]],
};
const T = {
  'K-745': {
  A: [
   {"q":"Et egern har gnavet i det her. Er det et blad, en kogle eller et frø?","l":"w:kottekorre","s":"fund","r":1},
   {"q":"Det her sad på et rønnetræ og dalede ned i græsset. Er det et blad, en kogle eller et frø?","l":"su/ronnlov","s":"fund","r":0}],
  B: [
   {"q":"Det her er blødt og lodnet på undersiden. Er det et blad, en kogle eller et frø?","l":"x:hasselblad","s":"fund","r":0},
   {"q":"Det her lå inde i en grøn skal med pigge. Er det et blad, en kogle eller et frø?","l":"su/kastanie","s":"fund","r":2}],
  yA: [
   {"q":"Det her snurrede rundt og rundt på vej ned. Er det et blad, en kogle eller et frø?","l":"su/ahornfrucht","s":"fund","r":2},
   {"q":"Det her hang øverst i et grantræ. Er det et blad, en kogle eller et frø?","l":"su/grankotte","s":"fund","r":1}],
  yB: [
   {"q":"Det her er tungt, rundt og glat. Er det et blad, en kogle eller et frø?","l":"su/kastanie","s":"fund","r":2},
   {"q":"Det her var grønt i sommer. Er det et blad, en kogle eller et frø?","l":"o:dore#bouleau","s":"fund","r":0}],
  },
  'K-963': {
  A: [
   {"q":"Jeg ruller mig sammen under en bunke blade og sover hele vinteren. Hvem er jeg?","r":["pindsvin","forest creatures/hedgehog"],"x":[["musvit","o:talgoxe"],["rådyr","su/raadyr-hun"]],"at":0},
   {"q":"Jeg fanger fluer i luften. Når det bliver koldt, flyver jeg helt til Afrika. Hvem er jeg?","r":["svale","birds 2/swallow"],"x":[["skade","birds 2/magpie"],["hare","su/hare"]],"at":1}],
  B: [
   {"q":"Jeg gemmer nødder i jorden og leder efter dem, når jeg er sulten. Hvem er jeg?","r":["egern","su/ekorre"],"x":[["frø","su/buttsnutefrosk"],["svale","birds 2/swallow"]],"at":2},
   {"q":"Jeg hænger med hovedet nedad og sover hele vinteren. Hvem er jeg?","r":["flagermus","animals/bat"],"x":[["rådyr","su/raadyr-hun"],["musvit","o:talgoxe"]],"at":1}],
  yA: [
   {"q":"Jeg lytter efter mus under sneen. Hvem er jeg?","r":["ræv","animals/fox"],"x":[["frø","su/buttsnutefrosk"],["får","farm animals/sheep"]],"at":0},
   {"q":"Jeg har lange, røde ben. Når det bliver koldt, flyver jeg langt mod syd. Hvem er jeg?","r":["stork","birds 2/stork"],"x":[["skade","birds 2/magpie"],["musvit","o:talgoxe"]],"at":1}],
  yB: [
   {"q":"Jeg gemmer mig i mudder eller under blade, til det bliver forår. Så hopper jeg ud igen. Hvem er jeg?","r":["frø","su/buttsnutefrosk"],"x":[["solsort","su/amsel"],["rådyr","su/raadyr-hun"]],"at":2},
   {"q":"Jeg har en gul mave. Jeg bliver her og spiser frø på foderbrættet. Hvem er jeg?","r":["musvit","o:talgoxe"],"x":[["svale","birds 2/swallow"],["flagermus","animals/bat"]],"at":0}],
  },
  'K-746': {
  A: [
   {"q":"Alma gemmer den tomme flaske i en busk. Må man gøre sådan?","s":"tommel","r":1},
   {"q":"Storm står helt stille og lytter til en fugl. Må man gøre sådan?","s":"tommel","r":0}],
  B: [
   {"q":"Karla kigger på myrerne uden at røre dem. Må man gøre sådan?","s":"tommel","r":0},
   {"q":"Emil skærer sit navn ind i et træ, der vokser. Må man gøre sådan?","s":"tommel","r":1}],
  },
  'K-964': {
  A: [
   {"q":"Hvor vokser kartoflen: i jorden, lavt over jorden eller på et træ?","l":"vegetables/potato","s":"voksested","r":0},
   {"q":"Hvor vokser kirsebærrene: i jorden, lavt over jorden eller på et træ?","l":"fruits/cherry","s":"voksested","r":2}],
  B: [
   {"q":"Hvor vokser blommen: i jorden, lavt over jorden eller på et træ?","l":"fruits/plum","s":"voksested","r":2},
   {"q":"Hvor vokser salaten: i jorden, lavt over jorden eller på et træ?","l":"vegetables/lettuce","s":"voksested","r":1}],
  yA: [
   {"q":"Hvor vokser jordbærret: i jorden, lavt over jorden eller på et træ?","l":"fruits/strawberry","s":"voksested","r":1},
   {"q":"Hvor vokser radisen: i jorden, lavt over jorden eller på et træ?","l":"vegetables/radish","s":"voksested","r":0}],
  yB: [
   {"q":"Hvor vokser løget: i jorden, lavt over jorden eller på et træ?","l":"vegetables/onion","s":"voksested","r":0},
   {"q":"Hvor vokser pæren: i jorden, lavt over jorden eller på et træ?","l":"fruits/pear","s":"voksested","r":2}],
  },
  'K-802': {
  A: [
   {"q":"Storm bliver syg af mælk. Hvad må Storm ikke få?","r":["is","At the Supermarket/ice_cream"],"x":[["jordbær","fruits/strawberry"],["agurk","vegetables/cucumber"]],"at":1},
   {"q":"Alma bliver syg af æg. Hvad må Alma ikke få?","r":["pandekager","su/lettu"],"x":[["gulerod","vegetables/carrot"],["pære","fruits/pear"]],"at":0}],
  B: [
   {"q":"Karl bliver syg af fisk. Hvad må Karl ikke få?","r":["brød med makrel","x:makrellskive"],"x":[["æble","fruits/apple"],["tomat","vegetables/tomato"]],"at":2},
   {"q":"Storm bliver syg af mælk. Hvad må Storm ikke få?","r":["ost","breakfast/cheese"],"x":[["banan","fruits/banana"],["kartoffel","vegetables/potato"]],"at":1}],
  yA: [
   {"q":"Ella bliver syg af jordnødder. Hvad må Ella ikke få?","r":["peanutbutter","At the Supermarket/peanut_butter"],"x":[["agurk","vegetables/cucumber"],["tomat","vegetables/tomato"]],"at":2},
   {"q":"Alma bliver syg af æg. Hvad må Alma ikke få?","r":["omelet","o:omelette"],"x":[["vindruer","At the Supermarket/grapes"],["æble","fruits/apple"]],"at":1}],
  yB: [
   {"q":"Storm bliver syg af mælk. Hvad må Storm ikke få?","r":["yoghurt","breakfast/yoghurt"],"x":[["kartoffel","vegetables/potato"],["vindruer","At the Supermarket/grapes"]],"at":2},
   {"q":"Karl bliver syg af fisk. Hvad må Karl ikke få?","r":["laks","x:laksestykke"],"x":[["gulerod","vegetables/carrot"],["banan","fruits/banana"]],"at":0}],
  },
  'K-094': {
  A: [
   {"q":"Mælken skal hele vejen fra marken til bordet. Hvad sker først?","r":["koen spiser græs","x:koewei"],"x":[["mejeriet","m:meieri"],["barnet drikker","x:melktafel"]],"at":1},
   {"q":"Koen er malket. Hvilken bil kører mælken væk?","r":["tankbilen","m:melkebil"],"x":[["brandbilen","vehicles/fire_truck"],["bussen","vehicles/bus"]],"at":2}],
  B: [
   {"q":"Hvor bliver mælken hældt på kartoner?","r":["mejeriet","m:meieri"],"x":[["butikken","a:affar"],["koen spiser græs","x:koewei"]],"at":2},
   {"q":"Mælken skal hele vejen fra marken til bordet. Hvad sker til sidst?","r":["barnet drikker","x:melktafel"],"x":[["koen bliver malket","m:melking"],["tankbilen","m:melkebil"]],"at":0}],
  },
  'K-355': {
  A: [
   {"q":"En bi summer bag ved dig. Hvad opdager du det med?","s":"sans","r":1},
   {"q":"Citronen er sur. Hvad opdager du det med?","s":"sans","r":3}],
  B: [
   {"q":"Du har lukkede øjne, og puden er blød. Hvad opdager du det med?","s":"sans","r":4},
   {"q":"Der er nybagt brød i køkkenet ved siden af. Hvad opdager du det med?","s":"sans","r":2}],
  yA: [
   {"q":"Din ven har fået en grøn trøje på. Hvad opdager du det med?","s":"sans","r":0},
   {"q":"Nogen banker på døren. Hvad opdager du det med?","s":"sans","r":1}],
  yB: [
   {"q":"Der mangler salt i suppen. Hvad opdager du det med?","s":"sans","r":3},
   {"q":"Nogen griller bag hækken, hvor du ikke kan se dem. Hvad opdager du det med?","s":"sans","r":2}],
  },
  'K-354': {
  A: [
   {"q":"Hvad bøjer du, når du sætter dig på hug?","r":["knæet","body parts/knee"],"x":[["øret","body parts/ear"],["hånden","body parts/hand"]],"at":2},
   {"q":"Hvad griber du en bold med?","r":["hånden","body parts/hand"],"x":[["næsen","body parts/nose"],["foden","body parts/foot"]],"at":0}],
  B: [
   {"q":"Hvad bøjer du, når du fører gaflen op til munden?","r":["albuen","body parts/elbow"],"x":[["foden","body parts/foot"],["øret","body parts/ear"]],"at":2},
   {"q":"Hvad sparker du til en bold med?","r":["foden","body parts/foot"],"x":[["albuen","body parts/elbow"],["næsen","body parts/nose"]],"at":1}],
  },
  'K-901': {
  A: [
   {"q":"Emil drikker af sin vens dunk. Er det en god idé?","s":"tommel","r":1},
   {"q":"Karla har pudset næse. Nu vasker hun hænder. Er det en god idé?","s":"tommel","r":0}],
  B: [
   {"q":"Zara hoster ned i albuen. Er det en god idé?","s":"tommel","r":0},
   {"q":"Karl har feber, men tager i skole alligevel. Er det en god idé?","s":"tommel","r":1}],
  yA: [
   {"q":"Alma vasker hænder, før hun skærer frugt ud. Er det en god idé?","s":"tommel","r":0},
   {"q":"Storm lægger sit brugte lommetørklæde på madbordet. Er det en god idé?","s":"tommel","r":1}],
  yB: [
   {"q":"Noah slikker på en klods og giver den videre. Er det en god idé?","s":"tommel","r":1},
   {"q":"Ella er forkølet. Hun nyser ned i sit ærme. Er det en god idé?","s":"tommel","r":0}],
  },
  'K-097': {
  A: [
   {"q":"Når jeg står op, bliver det lyst. Hvem er jeg?","r":["solen","o:soleil"],"x":[["månen","o:manen"],["stjernerne","o:stjarnor"]],"at":2},
   {"q":"Nogle aftener er jeg helt rund. Andre aftener er jeg smal som en banan. Hvem er jeg?","r":["månen","o:manen"],"x":[["solen","o:soleil"],["jorden","o:jorden"]],"at":1}],
  B: [
   {"q":"Jeg har både hav og land, og du bor her. Hvem er jeg?","r":["jorden","o:jorden"],"x":[["stjernerne","o:stjarnor"],["solen","o:soleil"]],"at":1},
   {"q":"Vi er mange og ligner små prikker, for vi er meget langt væk. Hvem er vi?","r":["stjernerne","o:stjarnor"],"x":[["jorden","o:jorden"],["månen","o:manen"]],"at":2}],
  yA: [
   {"q":"Astronauter har gået på mig. Hvem er jeg?","r":["månen","o:manen"],"x":[["stjernerne","o:stjarnor"],["solen","o:soleil"]],"at":2},
   {"q":"Jeg varmer dig, når du leger ude. Hvem er jeg?","r":["solen","o:soleil"],"x":[["jorden","o:jorden"],["månen","o:manen"]],"at":0}],
  yB: [
   {"q":"Folk kan tegne streger mellem os og se en bjørn eller en vogn. Hvem er vi?","r":["stjernerne","o:stjarnor"],"x":[["solen","o:soleil"],["månen","o:manen"]],"at":0},
   {"q":"Jeg drejer rundt og rundt. Derfor bliver det både dag og nat. Hvem er jeg?","r":["jorden","o:jorden"],"x":[["stjernerne","o:stjarnor"],["solen","o:soleil"]],"at":1}],
  },
  'K-898': {
  A: [
   {"q":"Vi leder efter en sok under sengen, og der er helt mørkt. Hvad hjælper?","r":["lommelygte","tools/flashlight"],"x":[["spejl","around the house/mirror"],["bog","classroom/book"]],"at":2},
   {"q":"Vi spiller kort i stuen om aftenen. Hvad tænder vi?","r":["lampe","around the house/lamp"],"x":[["kost","around the house/broom"],["gadelygte","m:lyktestolpe"]],"at":0}],
  B: [
   {"q":"Strømmen er gået, og det er aften. Hvad kan en voksen tænde?","r":["stearinlys","o:bougie"],"x":[["lampe","around the house/lamp"],["fjernsyn","o:fil#tele"]],"at":1},
   {"q":"Vi leger på stranden midt på dagen. Hvor kommer lyset fra?","r":["solen","o:soleil"],"x":[["gadelygte","m:lyktestolpe"],["lommelygte","tools/flashlight"]],"at":0}],
  yA: [
   {"q":"Solen skinner lige ind ad vinduet. Hvilket værelse er det?","r":["et lyst værelse","x:kamer#9"],"x":[["et værelse med tusmørke","x:kamer#10"],["et mørkt værelse","x:kamer#11"]],"at":2},
   {"q":"Vi går hen ad vejen om aftenen. Hvad lyser på fortovet?","r":["gadelygte","m:lyktestolpe"],"x":[["kam","around the house/comb"],["spejl","around the house/mirror"]],"at":0}],
  yB: [
   {"q":"Vi vil finde vej til teltet midt om natten. Hvad tager vi i hånden?","r":["lommelygte","tools/flashlight"],"x":[["lineal","classroom/ruler"],["hue","clothing/beanie"]],"at":0},
   {"q":"Det er midt om natten, og alt lys er slukket. Hvilket værelse er det?","r":["et mørkt værelse","x:kamer#14"],"x":[["et lyst værelse","x:kamer#12"],["et værelse med tusmørke","x:kamer#13"]],"at":2}],
  },
  'K-997': {
  A: [
   {"q":"Det er mørkt, og bussen kommer. Hvem får chaufføren øje på først?","r":["barnet med vest","su/barn-vast"],"x":[["barnet i mørkt tøj","su/barn-morkt"],["barnet i lyst tøj","su/barn-ljust"]],"at":2},
   {"q":"Hvor kan lyset fra en bil ramme refleksen?","r":["refleksen hænger udenpå","rf:lav"],"x":[["refleksen ligger i lommen","rf:lomme"]],"at":0}],
  B: [
   {"q":"Vi lyser med en lommelygte i et mørkt rum. Hvad skinner op?","r":["refleksbåndet","a:reflexband"],"x":[["vanter","winter/mittens"],["bog","classroom/book"]],"at":1},
   {"q":"Klassen går hjem fra teatret, og det er aften. Hvem kan man se bedst?","r":["barnet med refleks","su/barn-reflex"],"x":[["barnet i lyst tøj","su/barn-ljust"],["barnet i mørkt tøj","su/barn-morkt"]],"at":2}],
  },
  'K-690': {
  A: [
   {"q":"Det fryser, og fingrene bliver kolde. Hvad tager du på?","r":["vanter","winter/mittens"],"x":[["sandaler","beach/sandals"],["solhat","beach/sun_hat"]],"at":0},
   {"q":"Solen skinner stærkt midt på dagen. Hvad skygger for ansigtet?","r":["solhat","beach/sun_hat"],"x":[["vanter","winter/mittens"],["regnbukser","a:regnbyxor"]],"at":2}],
  B: [
   {"q":"Der er store vandpytter i skolegården. Hvad tager du på fødderne?","r":["gummistøvler","weather/rain_boots"],"x":[["sandaler","beach/sandals"],["uldsokker","w:strumpor"]],"at":2},
   {"q":"Det er koldt, og det blæser om ørerne. Hvad tager du på?","r":["hue","clothing/beanie"],"x":[["solhat","beach/sun_hat"],["shorts","clothing/shorts"]],"at":1}],
  yA: [
   {"q":"Det drypper fra himlen hele dagen. Hvad tager du yderst?","r":["regnjakke","clothing/raincoat"],"x":[["badedragt","beach/swimsuit"],["nattøj","clothing/pajamas"]],"at":2},
   {"q":"Det er den varmeste dag i år. Hvad tager du på benene?","r":["shorts","clothing/shorts"],"x":[["flyverdragt","g:flyverdragt"],["regnbukser","a:regnbyxor"]],"at":1}],
  yB: [
   {"q":"Sneen er dyb, og vi skal rulle os i den. Hvad er bedst at have på?","r":["flyverdragt","g:flyverdragt"],"x":[["shorts","clothing/shorts"],["badedragt","beach/swimsuit"]],"at":2},
   {"q":"Sandet på stranden er varmt. Hvad tager du på fødderne?","r":["sandaler","beach/sandals"],"x":[["vinterstøvler","w:vinterskor"],["uldsokker","w:strumpor"]],"at":0}],
  },
  'K-688': {
  A: [
   {"q":"Det blæser så meget, at du må holde på huen. Hvordan ser flaget ud?","r":["flaget står lige ud","x:wind#2"],"x":[["flaget hænger ned","x:wind#0"],["flaget løfter sig lidt","x:wind#1"]],"at":2},
   {"q":"Luften står helt stille. Hvordan hænger tøjet?","r":["tøjet hænger lige ned","x:wind#3"],"x":[["tøjet gynger lidt","x:wind#4"],["tøjet flyver ud til siden","x:wind#5"]],"at":0}],
  B: [
   {"q":"Der er ikke et eneste vindpust. Hvordan ser vindposen ud?","r":["vindposen hænger slapt","x:wind#9"],"x":[["vindposen løfter sig lidt","x:wind#10"],["vindposen står lige ud","x:wind#11"]],"at":2},
   {"q":"Vinden smækker med døren. Hvordan ser træet ud?","r":["træet bøjer sig","x:wind#8"],"x":[["træet står stille","x:wind#6"],["bladene rører sig lidt","x:wind#7"]],"at":1}],
  },
  'K-356': {
  A: [
   {"q":"Alle har slået paraplyen op. Hvordan er vejret?","r":["regn","weather/rainy"],"x":[["sol","weather/sunny"],["sne","winter/snowflake"]],"at":2},
   {"q":"Børnene kører på kælk ned ad bakken. Hvordan er vejret?","r":["sne","winter/snowflake"],"x":[["regn","weather/rainy"],["sol","weather/sunny"]],"at":1}],
  B: [
   {"q":"Børnene kniber øjnene sammen og finder en plads i skyggen. Hvordan er vejret?","r":["sol","weather/sunny"],"x":[["sne","winter/snowflake"],["regn","weather/rainy"]],"at":1},
   {"q":"Dragen stiger højt op og trækker hårdt i snoren. Hvordan er vejret?","r":["blæst","x:wind#2"],"x":[["sne","winter/snowflake"],["regn","weather/rainy"]],"at":0}],
  },
  'K-694': {
  A: [
   {"q":"Storm læner sig mod den tunge dør, til den går op. Skubber eller trækker Storm?","s":"kraft","r":0},
   {"q":"Alma får den våde støvle af foden. Skubber eller trækker Alma?","l":"weather/rain_boots","s":"kraft","r":1}],
  B: [
   {"q":"Karl får en lang snor op af lommen. Skubber eller trækker Karl?","s":"kraft","r":1},
   {"q":"En far går bag barnevognen op ad bakken. Skubber eller trækker han?","l":"a:k_barnvagn~1","s":"kraft","r":0}],
  yA: [
   {"q":"Emil sætter fart på legetøjsbilen bagfra med hånden. Skubber eller trækker Emil?","s":"kraft","r":0},
   {"q":"Ella får kælken med op ad bakken i en snor. Skubber eller trækker Ella?","l":"winter/sled","s":"kraft","r":1}],
  yB: [
   {"q":"Noah får dynen helt op til hagen. Skubber eller trækker Noah?","l":"around the house/bed","s":"kraft","r":1},
   {"q":"Karla får gyngen med sin ven i til at svinge ud. Skubber eller trækker Karla?","s":"kraft","r":0}],
  },
  'K-897': {
  A: [
   {"q":"Tangen er af jern. Sidder den fast på magneten?","l":"tools/pliers","s":"magnet","r":0},
   {"q":"Bamsen er af stof. Sidder den fast på magneten?","l":"toys/teddy_bear","s":"magnet","r":1}],
  B: [
   {"q":"Bogen er af papir. Sidder den fast på magneten?","l":"classroom/book","s":"magnet","r":1},
   {"q":"Hammerens hoved er af jern. Sidder den fast på magneten?","l":"tools/hammer","s":"magnet","r":0}],
  yA: [
   {"q":"Støvlen er af gummi. Sidder den fast på magneten?","l":"weather/rain_boots","s":"magnet","r":1},
   {"q":"Nøglen er af jern. Sidder den fast på magneten?","l":"o:clefer","s":"magnet","r":0}],
  yB: [
   {"q":"Skruen er af jern. Sidder den fast på magneten?","l":"o:visacier","s":"magnet","r":0},
   {"q":"Skovlen er af plast. Sidder den fast på magneten?","l":"toys/shovel","s":"magnet","r":1}],
  },
  'K-896': {
  A: [
   {"q":"Der sidder nogle bitte små æg på bladet. Hvordan ser de ud?","r":["lup","o:lupp"],"x":[["vægt","kitchen tools/kitchen_scale"],["målebæger","kitchen tools/measuring_cup"]],"at":1},
   {"q":"Hvilket af de to græskar er tungest?","r":["vægt","kitchen tools/kitchen_scale"],"x":[["lup","o:lupp"],["lineal","classroom/ruler"]],"at":2}],
  B: [
   {"q":"Hvor højt er tårnet af klodser?","r":["lineal","classroom/ruler"],"x":[["målebæger","kitchen tools/measuring_cup"],["vægt","kitchen tools/kitchen_scale"]],"at":2},
   {"q":"Hvor mange deciliter saft er der i kanden?","r":["målebæger","kitchen tools/measuring_cup"],"x":[["lineal","classroom/ruler"],["lup","o:lupp"]],"at":0}],
  },
  'K-141': {
  A: [
   {"q":"Dåsen er tom. Er der pant på den?","l":"g:pant#daaseA","s":"pant","r":0},
   {"q":"Mælkekartonen er tom. Er der pant på den?","l":"su/mjolkpaket","s":"pant","r":1}],
  B: [
   {"q":"Syltetøjsglasset er tomt. Er der pant på det?","l":"g:syltetoej","s":"pant","r":1},
   {"q":"Flasken er tom. Er der pant på den?","l":"g:pant#storC","s":"pant","r":0}],
  },
  'K-976': {
  A: [
   {"q":"Syningen på bamsen er gået op. Hvad skal vi bruge?","l":"toys/teddy_bear","r":["nål og tråd","o:aiguillefil"],"x":[["vandkande","around the house/watering_can"],["ske","kitchen tools/spoon"]],"at":0},
   {"q":"Vækkeuret er gået i stå. Hvad skal vi bruge?","l":"around the house/alarm_clock","r":["nye batterier","a:batteri"],"x":[["kam","around the house/comb"],["kost","around the house/broom"]],"at":1}],
  B: [
   {"q":"Cyklen er flad, men der er ikke hul i dækket. Hvad skal vi bruge?","l":"vehicles/bicycle","r":["pumpe","a:pump"],"x":[["nål og tråd","o:aiguillefil"],["ske","kitchen tools/spoon"]],"at":1},
   {"q":"Papkassen er gået op i siden. Hvad skal vi bruge?","l":"o:cartonboite","r":["tape","classroom/tape"],"x":[["pumpe","a:pump"],["kam","around the house/comb"]],"at":0}],
  yA: [
   {"q":"En skrue i skabet er løs. Hvad skal vi bruge?","r":["skruetrækker","tools/screwdriver"],"x":[["kost","around the house/broom"],["vandkande","around the house/watering_can"]],"at":2},
   {"q":"Der er hul i vanten. Hvad skal vi bruge?","l":"winter/mittens","r":["nål og tråd","o:aiguillefil"],"x":[["hammer","tools/hammer"],["pumpe","a:pump"]],"at":0}],
  yB: [
   {"q":"Et søm stikker op af brættet. Hvad skal vi bruge?","l":"tools/nail","r":["hammer","tools/hammer"],"x":[["kam","around the house/comb"],["nål og tråd","o:aiguillefil"]],"at":1},
   {"q":"Hanken er knækket af en kop. Hvad skal vi bruge?","r":["lim","classroom/glue"],"x":[["saks","classroom/scissors"],["pumpe","a:pump"]],"at":2}],
  },
  'K-975': {
  A: [
   {"q":"Hvad skal der til, for at mikrobølgeovnen virker: en stikkontakt, et batteri eller ingen strøm?","l":"around the house/microwave","s":"strom","r":0},
   {"q":"Hvad skal der til, for at paraplyen virker: en stikkontakt, et batteri eller ingen strøm?","l":"accessories/umbrella","s":"strom","r":2}],
  B: [
   {"q":"Hvad skal der til, for at cykellygten virker: en stikkontakt, et batteri eller ingen strøm?","l":"n:f-voor","s":"strom","r":1},
   {"q":"Hvad skal der til, for at saksen virker: en stikkontakt, et batteri eller ingen strøm?","l":"classroom/scissors","s":"strom","r":2}],
  yA: [
   {"q":"Hvad skal der til, for at opvaskemaskinen virker: en stikkontakt, et batteri eller ingen strøm?","l":"around the house/dishwasher","s":"strom","r":0},
   {"q":"Hvad skal der til, for at fjernbetjeningen virker: en stikkontakt, et batteri eller ingen strøm?","l":"around the house/remote_control","s":"strom","r":1}],
  yB: [
   {"q":"Hvad skal der til, for at lommelygten virker: en stikkontakt, et batteri eller ingen strøm?","l":"w:ficklampa","s":"strom","r":1},
   {"q":"Hvad skal der til, for at strygejernet virker: en stikkontakt, et batteri eller ingen strøm?","l":"g:strygejern","s":"strom","r":0}],
  },
  'K-158': {
  A: [
   {"q":"Hvem har været i Afrika, mens vi havde vinter?","r":["svale","birds 2/swallow"],"x":[["skade","birds 2/magpie"],["musvit","o:talgoxe"]],"at":1},
   {"q":"Hvem spiste frø på foderbrættet i januar?","r":["gråspurv","m:graspurv"],"x":[["stork","birds 2/stork"],["gøg","su/kuckuck"]],"at":2}],
  B: [
   {"q":"Hvem kommer langvejsfra i april og bygger rede højt oppe på en stang?","r":["stork","birds 2/stork"],"x":[["krage","su/krake"],["solsort","su/amsel"]],"at":0},
   {"q":"Hvem blev her, da sneen faldt?","r":["musvit","o:talgoxe"],"x":[["svale","birds 2/swallow"],["stork","birds 2/stork"]],"at":2}],
  yA: [
   {"q":"Hvem siger sit eget navn i skoven i maj og er væk hele vinteren?","r":["gøg","su/kuckuck"],"x":[["krage","su/krake"],["skade","birds 2/magpie"]],"at":1},
   {"q":"Hvem kan du møde i haven både sommer og vinter?","r":["solsort","su/amsel"],"x":[["svale","birds 2/swallow"],["gøg","su/kuckuck"]],"at":2}],
  yB: [
   {"q":"Hvem rejser væk om efteråret, når der ikke er flere fluer?","r":["svale","birds 2/swallow"],"x":[["gråspurv","m:graspurv"],["krage","su/krake"]],"at":0},
   {"q":"Hvem leder efter mad her, når det er frost?","r":["skade","birds 2/magpie"],"x":[["stork","birds 2/stork"],["svale","birds 2/swallow"]],"at":1}],
  },
  'K-973': {
  A: [
   {"q":"Hvem er lang og blød og kommer op på jorden, når det har regnet?","r":["regnorm","su/daggmask"],"x":[["myre","su/myra-ovan"],["edderkop","su/spindel-ovan"]],"at":2},
   {"q":"Hvem har seks ben og bærer grannåle hjem til tuen?","r":["myre","su/myra-ovan"],"x":[["snegl","spring/snail"],["bænkebider","o:cloporte"]],"at":0}],
  B: [
   {"q":"Hvem laver et blankt spor af slim?","r":["snegl","spring/snail"],"x":[["bi","su/honungsbi"],["edderkop","su/spindel-ovan"]],"at":0},
   {"q":"Hvem har prikker på ryggen og spiser bladlus?","r":["mariehøne","su/nyckelpiga-ovan"],"x":[["regnorm","su/daggmask"],["tusindben","x:tusenbein"]],"at":1}],
  yA: [
   {"q":"Hvem sidder i sit net og venter på en flue?","r":["edderkop","su/spindel-ovan"],"x":[["regnorm","su/daggmask"],["snegl","spring/snail"]],"at":2},
   {"q":"Hvem laver honning?","r":["bi","su/honungsbi"],"x":[["bænkebider","o:cloporte"],["myre","su/myra-ovan"]],"at":0}],
  yB: [
   {"q":"Hvem var en larve, før den fik store vinger?","r":["sommerfugl","su/fjaril-ovan"],"x":[["regnorm","su/daggmask"],["edderkop","su/spindel-ovan"]],"at":0},
   {"q":"Hvem har flest ben?","r":["tusindben","x:tusenbein"],"x":[["myre","su/myra-ovan"],["snegl","spring/snail"]],"at":2}],
  },
  'K-971': {
  A: [
   {"q":"Kaninen gemmer sig. Alma venter, til den selv kommer frem. Er det godt for dyret?","s":"tommel","r":0},
   {"q":"Marsvinet sover. Emil løfter det op for at lege. Er det godt for dyret?","s":"tommel","r":1}],
  B: [
   {"q":"Fuglen ligger på sine æg. Storm går helt hen til reden. Er det godt for dyret?","s":"tommel","r":1},
   {"q":"Karla lægger stenen tilbage over bænkebiderne. Er det godt for dyret?","s":"tommel","r":0}],
  },
  'K-159': {
  A: [
   {"q":"Vandet er lavt, og solen skinner. Hvem gør det rigtigt?","r":["en voksen bærer barnet","g:bad#baerer1"],"x":[["barnet er alene i vandet","g:bad#alene2"]],"at":0},
   {"q":"Vi skal ud at sejle. Hvad skal alle have på?","r":["redningsvest","a:flytvast"],"x":[["solhat","beach/sun_hat"],["gummistøvler","weather/rain_boots"]],"at":2}],
  B: [
   {"q":"Hvem er klar til at stige om bord i båden?","r":["begge har vest","j:kuka-vv#2"],"x":[["kun barnet har vest på","j:kuka-vu#2"],["ingen har vest","j:kuka-uv#2"]],"at":0},
   {"q":"Hvor bliver der passet godt på barnet i vandet?","r":["en voksen svømmer ved siden af","g:bad#side3"],"x":[["den voksne ser på sin telefon","g:bad#telefon4"]],"at":1}],
  yA: [
   {"q":"Vandet er varmt, og alle vil i. Hvor er barnet i sikkerhed?","r":["en voksen holder barnet","g:bad#mave5"],"x":[["to børn er alene i vandet","g:bad#boern6"]],"at":1},
   {"q":"Jollen ligger klar. Hvad hjælper dig, hvis du falder i vandet?","r":["redningsvest","a:flytvast"],"x":[["paraply","accessories/umbrella"],["bamse","toys/teddy_bear"]],"at":0}],
  yB: [
   {"q":"Hvem kan sejle af sted nu?","r":["begge har vest","j:kuka-vv#5"],"x":[["ingen har vest","j:kuka-uv#5"],["kun barnet har vest på","j:kuka-vu#5"]],"at":2},
   {"q":"Hvor er den voksne tæt nok på?","r":["en voksen holder barnet i hånden","g:bad#voksen0"],"x":[["barnet er alene i vandet","g:bad#alene1"]],"at":0}],
  },
  'K-703': {
  A: [
   {"q":"Vi har en ispind, der ikke må smelte. Hvor spiser vi den?","r":["bænken i skyggen","g:solsted#baenk.skygge"],"x":[["bænken i solen","g:solsted#baenk.sol"]],"at":0},
   {"q":"Vi vil have lunkent vand til dukkens bad. Hvor stiller vi skålen?","r":["skålen i solen","g:solsted#skaal.sol"],"x":[["skålen i skyggen","g:solsted#skaal.skygge"]],"at":1}],
  B: [
   {"q":"Firbenet er koldt og vil varme sig. Hvor lægger det sig?","r":["stenen i solen","g:solsted#sten.sol"],"x":[["stenen i skyggen","g:solsted#sten.skygge"]],"at":0},
   {"q":"Det er midt på dagen, og vi har det for varmt. Hvor leger vi?","r":["sandkassen i skyggen","g:solsted#sand.skygge"],"x":[["sandkassen i solen","g:solsted#sand.sol"]],"at":1}],
  },
  'K-205': {
  A: [
   {"q":"Hvem har en mor, der siger rap, rap?","r":["ællingen","farm animals/duckling"],"x":[["kalven","farm animals/calf"],["føllet","farm animals/foal"]],"at":1},
   {"q":"Hvem får tyk, krøllet uld, når den bliver stor?","r":["lammet","farm animals/lamb"],"x":[["kyllingen","farm animals/chick"],["føllet","farm animals/foal"]],"at":2}],
  B: [
   {"q":"Hvem har en mor, der siger muh?","r":["kalven","farm animals/calf"],"x":[["ællingen","farm animals/duckling"],["lammet","farm animals/lamb"]],"at":0},
   {"q":"Hvem bliver til en stor hest?","r":["føllet","farm animals/foal"],"x":[["kyllingen","farm animals/chick"],["lammet","farm animals/lamb"]],"at":2}],
  yA: [
   {"q":"Hvem har en far, der siger kykeliky?","r":["kyllingen","farm animals/chick"],"x":[["lammet","farm animals/lamb"],["kalven","farm animals/calf"]],"at":0},
   {"q":"Hvem svømmer efter sin mor på søen?","r":["ællingen","farm animals/duckling"],"x":[["føllet","farm animals/foal"],["lammet","farm animals/lamb"]],"at":1}],
  yB: [
   {"q":"Hvem har en mor, der siger mæh?","r":["lammet","farm animals/lamb"],"x":[["ællingen","farm animals/duckling"],["kyllingen","farm animals/chick"]],"at":2},
   {"q":"Hvem har en mor, man kan ride på?","r":["føllet","farm animals/foal"],"x":[["kalven","farm animals/calf"],["ællingen","farm animals/duckling"]],"at":1}],
  },
  'K-709': {
  A: [
   {"q":"»Du kan bare sidde alene!« Er det venligt sagt?","s":"tommel","r":1},
   {"q":"»Skal vi gå ud sammen?« Er det venligt sagt?","s":"tommel","r":0}],
  B: [
   {"q":"»Jeg venter på dig.« Er det venligt sagt?","s":"tommel","r":0},
   {"q":"»Flyt dig, din klovn!« Er det venligt sagt?","s":"tommel","r":1}],
  yA: [
   {"q":"»Må jeg låne den blå, når du er færdig?« Er det venligt sagt?","s":"tommel","r":0},
   {"q":"»Sikke et dumt hus, du har bygget!« Er det venligt sagt?","s":"tommel","r":1}],
  yB: [
   {"q":"»Vi gider ikke lege med dig.« Er det venligt sagt?","s":"tommel","r":1},
   {"q":"»Godt klaret!« Er det venligt sagt?","s":"tommel","r":0}],
  },
  'K-871': {
  A: [
   {"q":"Vi er færdige med at klippe. Hvor er saksen på sin plads?","r":["i bægeret","o:ciseauxpot#range"],"x":[["på stolen","o:ciseauxpot#chaise"]],"at":0},
   {"q":"En ven vil male om lidt. Hvilken pensel er klar?","r":["den rene pensel","o:pinceaupot#propre"],"x":[["den beskidte pensel","o:pinceaupot#sale"]],"at":1}],
  B: [
   {"q":"Tuschen må ikke tørre ud. Hvordan lægger vi den fra os?","r":["med hætte på","o:feutre#ferme"],"x":[["uden hætte","o:feutre#ouvert"]],"at":1},
   {"q":"Ingen skal træde på jakken. Hvor er den på sin plads?","r":["på knagen","o:manteaupat#haut"],"x":[["på gulvet","o:manteaupat#bas"]],"at":0}],
  yA: [
   {"q":"Ingen skal snuble. Hvor er klodserne på deres plads?","r":["i kassen","o:caissecubes#range"],"x":[["på gulvet","o:caissecubes#vrac"]],"at":0},
   {"q":"Limen må ikke blive hård. Hvordan stiller vi den fra os?","r":["med låg på","o:colle#ferme"],"x":[["uden låg","o:colle#ouverte"]],"at":1}],
  yB: [
   {"q":"Vi vil let kunne finde en god historie. Hvordan har bøgerne det bedst?","r":["på række","o:livres#droits"],"x":[["i en bunke","o:livres#tas"]],"at":0},
   {"q":"Boldene ruller rundt om fødderne på os. Hvor er de på deres plads?","r":["i kurven","k:pallot#ok"],"x":[["på gulvet","k:pallot#ei"]],"at":1}],
  },
  'K-725': {
  A: [
   {"q":"Lågen hænger skævt. Hvem kommer med værktøj?","r":["pedellen","x:concierge"],"x":[["sundhedsplejersken","su/skolskoterska"],["skolelederen","s:qui-directeur"]],"at":0},
   {"q":"Hvem undersøger, om du hører godt?","r":["sundhedsplejersken","su/skolskoterska"],"x":[["rengøringsassistenten","s:qui-entretien"],["skolelederen","s:qui-directeur"]],"at":2}],
  B: [
   {"q":"Hvem tørrer mudderet op på trappen, når I er gået hjem?","r":["rengøringsassistenten","s:qui-entretien"],"x":[["skolelederen","s:qui-directeur"],["sundhedsplejersken","su/skolskoterska"]],"at":1},
   {"q":"Hvem spiller spil med dig, når skoledagen er slut?","r":["pædagogen","s:qui-atsem"],"x":[["pedellen","x:concierge"],["skolelederen","s:qui-directeur"]],"at":2}],
  yA: [
   {"q":"Hvem viser på tavlen, hvordan man skriver et b?","r":["læreren","x:time#abc"],"x":[["pedellen","x:concierge"],["rengøringsassistenten","s:qui-entretien"]],"at":1},
   {"q":"Pæren er gået i lampen på gangen. Hvem skifter den?","r":["pedellen","x:concierge"],"x":[["sundhedsplejersken","su/skolskoterska"],["pædagogen","s:qui-atsem"]],"at":2}],
  yB: [
   {"q":"Hvem bestemmer, hvilke voksne der skal arbejde på skolen?","r":["skolelederen","s:qui-directeur"],"x":[["rengøringsassistenten","s:qui-entretien"],["pedellen","x:concierge"]],"at":0},
   {"q":"Hvem måler dig og taler med dig om at have det godt?","r":["sundhedsplejersken","su/skolskoterska"],"x":[["pedellen","x:concierge"],["rengøringsassistenten","s:qui-entretien"]],"at":1}],
  },
  'K-803': {
  A: [
   {"q":"Du skal køre på løbehjul. Hvad skal du have på?","r":["hjelm","o:hjalm"],"x":[["redningsvest","a:flytvast"],["paraply","accessories/umbrella"]],"at":1},
   {"q":"Du skal med i en bil. Hvor sidder du?","r":["autostol","x:bilstol"],"x":[["trillebør","o:brouette"],["kælk","winter/sled"]],"at":2}],
  B: [
   {"q":"Vi skal gå hjem, og det er blevet mørkt. Hvad gør, at bilisterne får øje på dig?","r":["refleks","x:refleks"],"x":[["paraply","accessories/umbrella"],["bamse","toys/teddy_bear"]],"at":0},
   {"q":"Vi skal ud at fiske i en lille båd. Hvad skal du have på?","r":["redningsvest","a:flytvast"],"x":[["hjelm","o:hjalm"],["refleks","x:refleks"]],"at":2}],
  yA: [
   {"q":"Vi stiger op på cyklen. Hvad mangler vi på hovedet?","r":["hjelm","o:hjalm"],"x":[["refleks","x:refleks"],["redningsvest","a:flytvast"]],"at":1},
   {"q":"Du skal stå på rulleskøjter. Hvad passer på både hoved og knæ?","r":["hjelm og knæbeskyttere","n:helmknie"],"x":[["regnjakke","clothing/raincoat"],["refleks","x:refleks"]],"at":0}],
  yB: [
   {"q":"Bedstemor henter dig i sin bil. Hvad skal være spændt fast på sædet?","r":["autostol","x:bilstol"],"x":[["spand","toys/bucket"],["kælk","winter/sled"]],"at":1},
   {"q":"Det er en mørk vintermorgen. Hvad hænger vi på tasken?","r":["refleks","x:refleks"],"x":[["bold","toys/ball"],["redningsvest","a:flytvast"]],"at":2}],
  },
  'K-970': {
  A: [
   {"q":"En mand er faldet om på fortovet. Han svarer ikke. Ringer vi 112, eller klarer vi det sammen?","s":"hjaelp","r":0},
   {"q":"Karl har tabt sin madpakke på jorden. Ringer vi 112, eller klarer vi det sammen?","s":"hjaelp","r":1}],
  B: [
   {"q":"Din ven har fået sand i skoen. Ringer vi 112, eller klarer vi det sammen?","s":"hjaelp","r":1},
   {"q":"Der kommer flammer ud af en garage. Ringer vi 112, eller klarer vi det sammen?","s":"hjaelp","r":0}],
  yA: [
   {"q":"To biler er kørt ind i hinanden, og nogen er kommet til skade. Ringer vi 112, eller klarer vi det sammen?","s":"hjaelp","r":0},
   {"q":"Der er ikke mere papir på toilettet. Ringer vi 112, eller klarer vi det sammen?","s":"hjaelp","r":1}],
  yB: [
   {"q":"Din tegning er blevet væk. Ringer vi 112, eller klarer vi det sammen?","s":"hjaelp","r":1},
   {"q":"En dreng er faldet i havnen og kan ikke komme op. Ringer vi 112, eller klarer vi det sammen?","s":"hjaelp","r":0}],
  },
  'K-804': {
  A: [
   {"q":"Børnene bygger en hule bag buskene i skolegården, og de voksne ved det. Er det et godt sted at lege?","s":"tommel","r":0},
   {"q":"Børnene leger skjul mellem de parkerede biler. Er det et godt sted at lege?","s":"tommel","r":1}],
  B: [
   {"q":"Børnene hopper fra sten til sten ved åen, og ingen voksne er med. Er det et godt sted at lege?","s":"tommel","r":1},
   {"q":"Børnene spiller bold på boldbanen. Er det et godt sted at lege?","s":"tommel","r":0}],
  },
  'K-721': {
  A: [
   {"q":"Der er to æbler og to børn. Det ene barn tager begge to. Er det retfærdigt?","s":"tommel","r":1},
   {"q":"Alle får lov at prøve trommen, én efter én. Er det retfærdigt?","s":"tommel","r":0}],
  B: [
   {"q":"Noah har brækket armen. Han får hjælp til at skære sit æble ud. Er det retfærdigt?","s":"tommel","r":0},
   {"q":"Kun de børn, der har nye sko, må være med i legen. Er det retfærdigt?","s":"tommel","r":1}],
  yA: [
   {"q":"Børnene trækker en seddel for at se, hvem der begynder. Er det retfærdigt?","s":"tommel","r":0},
   {"q":"Emil har altid den store tusch, og de andre må aldrig låne den. Er det retfærdigt?","s":"tommel","r":1}],
  yB: [
   {"q":"De store får to ture på cyklen, og de små får ingen. Er det retfærdigt?","s":"tommel","r":1},
   {"q":"Kagen bliver skåret i lige store stykker, og alle får et. Er det retfærdigt?","s":"tommel","r":0}],
  },
  'K-786': {
  A: [
   {"q":"Storm kan ikke nå op til sin knage. Hvad hjælper?","r":["skammel","furniture/stool"],"x":[["klud","x:doek"],["plaster","su/pflaster"]],"at":0},
   {"q":"Der er løbet saft ud over bordet. Hvad hjælper?","r":["klud","x:doek"],"x":[["natlampe","g:natlampe"],["paraply","accessories/umbrella"]],"at":1}],
  B: [
   {"q":"Alma har skåret sig lidt i fingeren på et stykke papir. Hvad hjælper?","r":["plaster","su/pflaster"],"x":[["klud","x:doek"],["skammel","furniture/stool"]],"at":0},
   {"q":"Zara står i frost og ryster af kulde. Hvad hjælper?","r":["vinterjakke","x:boblejakke"],"x":[["glas vand","o:verreeau"],["natlampe","g:natlampe"]],"at":2}],
  yA: [
   {"q":"Karl har løbet længe, og det er varmt. Hvad hjælper?","r":["glas vand","o:verreeau"],"x":[["vinterjakke","x:boblejakke"],["natlampe","g:natlampe"]],"at":1},
   {"q":"Lillebror kan ikke sove, når der er helt sort i værelset. Hvad hjælper?","r":["natlampe","g:natlampe"],"x":[["skammel","furniture/stool"],["klud","x:doek"]],"at":0}],
  yB: [
   {"q":"Ellas knæ bløder en lille smule. Hvad hjælper?","r":["plaster","su/pflaster"],"x":[["paraply","accessories/umbrella"],["glas vand","o:verreeau"]],"at":0},
   {"q":"Det lille barn kan ikke se sig selv i spejlet, for det hænger for højt. Hvad hjælper?","r":["skammel","furniture/stool"],"x":[["klud","x:doek"],["vinterjakke","x:boblejakke"]],"at":2}],
  },
  'K-212': {
  A: [
   {"q":"Vi skal gå hele dagen i skoven. Hvad får kroppen brug for undervejs?","r":["vand","o:verreeau"],"x":[["guitar","music/guitar"],["bold","toys/ball"]],"at":1},
   {"q":"Det er sent, og øjnene falder i. Hvad har kroppen brug for?","r":["seng","around the house/bed"],"x":[["bold","toys/ball"],["fjernsyn","o:fil#tele"]],"at":2}],
  B: [
   {"q":"Maven knurrer. Hvad har kroppen brug for?","r":["rugbrød","g:rugbrodet"],"x":[["dukke","toys/doll"],["robot","toys/robot"]],"at":2},
   {"q":"Det er hård frost, og vi skal ud. Hvad har kroppen brug for?","r":["vinterjakke","x:boblejakke"],"x":[["terning","toys/dice"],["ballon","toys/balloon"]],"at":1}],
  },
  'K-965': {
  A: [
   {"q":"Vi fletter hjerter og danser rundt. Hvad hører til den fest?","r":["juletræet","m:juletre"],"x":[["tønden","su/fastelavn-toende"],["bålet","su/sankthans-baal"]],"at":2},
   {"q":"Vi klipper gækkebreve og gætter, hvem de er fra. Hvad hører til den fest?","r":["de malede æg","easter/egg"],"x":[["juletræet","m:juletre"],["tønden","su/fastelavn-toende"]],"at":1}],
  B: [
   {"q":"Den ene er klædt ud som pirat og den anden som løve. Hvad hører til den fest?","r":["tønden","su/fastelavn-toende"],"x":[["de malede æg","easter/egg"],["juletræet","m:juletre"]],"at":1},
   {"q":"Det er en lys aften i juni, og mange mødes ved vandet og synger. Hvad hører til den fest?","r":["bålet","su/sankthans-baal"],"x":[["nissen","su/da-nisse"],["de malede æg","easter/egg"]],"at":2}],
  yA: [
   {"q":"Det er mørkt om morgenen i december, og nogen kommer syngende. Hvad hører til den fest?","r":["de tre børn i hvidt","su/luciatag"],"x":[["bålet","su/sankthans-baal"],["tønden","su/fastelavn-toende"]],"at":2},
   {"q":"Klokken bliver tolv om natten, og et nyt år begynder. Hvad hører til den fest?","r":["fyrværkeriet","su/neujahr"],"x":[["de malede æg","easter/egg"],["juletræet","m:juletre"]],"at":0}],
  yB: [
   {"q":"Fastemåneden er slut, og det er eid al-fitr. Hvad hører til den fest?","r":["fadet med søde sager","su/gateaux-aid"],"x":[["tønden","su/fastelavn-toende"],["bålet","su/sankthans-baal"]],"at":2},
   {"q":"Nogen i klassen bliver et år ældre i dag. Hvad hører til den fest?","r":["kagen med lys","x:taartje#6"],"x":[["de malede æg","easter/egg"],["fyrværkeriet","su/neujahr"]],"at":1}],
  },
  'K-178': {
  A: [
   {"q":"Hvad slår vi på med en kølle?","r":["tønden","su/fastelavn-toende"],"x":[["kagen","x:taartje#6"],["juletræet","m:juletre"]],"at":0},
   {"q":"Hvad får den på hovedet, der er blevet kattekonge?","r":["kronen","accessories/crown"],"x":[["hjelm","o:hjalm"],["solhat","beach/sun_hat"]],"at":1}],
  B: [
   {"q":"Hvad kan man binde af grene og pynte med fjer og papir?","r":["riset","g:ris"],"x":[["nissen","su/da-nisse"],["gækkebrevet","su/da-gaekkebrev"]],"at":2},
   {"q":"Hvad spiser mange den dag?","r":["bollen med creme","su/fastelavnsbolle"],"x":[["de malede æg","easter/egg"],["julehjertet","su/julehjerte"]],"at":1}],
  },
  'K-301': {
  A: [
   {"q":"Freja vendte sig om, og hendes taske ramte et glas. Var det et uheld eller med vilje?","s":"vilje","r":0},
   {"q":"Storm gemte sin vens sko for at drille. Var det et uheld eller med vilje?","s":"vilje","r":1}],
  B: [
   {"q":"Noah ville først på gyngen og hev den anden ned. Var det et uheld eller med vilje?","s":"vilje","r":1},
   {"q":"Ida gled på isen og væltede ind i sin ven. Var det et uheld eller med vilje?","s":"vilje","r":0}],
  yA: [
   {"q":"Karl nøs, og der kom maling på dugen. Var det et uheld eller med vilje?","s":"vilje","r":0},
   {"q":"Ella var sur og tegnede streger hen over en andens billede. Var det et uheld eller med vilje?","s":"vilje","r":1}],
  yB: [
   {"q":"Emil sagde noget grimt, for at hans ven skulle blive ked af det. Var det et uheld eller med vilje?","s":"vilje","r":1},
   {"q":"Alma lukkede døren og så ikke, at der stod en bag den. Var det et uheld eller med vilje?","s":"vilje","r":0}],
  },
  'K-808': {
  A: [
   {"q":"Et barn bliver drillet hver dag. Du henter en voksen. Hjælper det barnet?","s":"tommel","r":0},
   {"q":"De andre griner ad et barn. Du griner med. Hjælper det barnet?","s":"tommel","r":1}],
  B: [
   {"q":"Et barn må aldrig være med. Du ser det, men siger det ikke til nogen. Hjælper det barnet?","s":"tommel","r":1},
   {"q":"Et barn sidder alene i hvert frikvarter. Du spørger, om I skal lege. Hjælper det barnet?","s":"tommel","r":0}],
  },
  'K-716': {
  A: [
   {"q":"For hundrede år siden var tøjet beskidt efter arbejdet. Hvad fik man det rent med?","r":["vaskebrættet","m:vaskebrett"],"x":[["vaskemaskinen","around the house/washing_machine"],["støvsugeren","around the house/vacuum_cleaner"]],"at":0},
   {"q":"Hvad lavede man breve på, før man fik computere?","r":["skrivemaskinen","m:skrivemaskin"],"x":[["den bærbare computer","w:laptop"],["tabletten","o:tablette"]],"at":1}],
  B: [
   {"q":"Hvad gav lys i stuen, før der var strøm i husene?","r":["petroleumslampen","k:petroolilamppu"],"x":[["bordlampen","around the house/lamp"],["det flade fjernsyn","o:fil#tele"]],"at":0},
   {"q":"For hundrede år siden blev køerne også malket. Hvad hældte bonden mælken i?","r":["mælkejungen","k:maitotonkka"],"x":[["mælkekartonen","su/mjolkpaket"],["plastflasken","g:pant#storC2"]],"at":2}],
  yA: [
   {"q":"Hvad bruger vi i dag, når vi taler med en langt væk og går på gaden?","r":["mobiltelefonen","o:au-tel"],"x":[["telefonen med snor","o:av-tel"],["skrivemaskinen","m:skrivemaskin"]],"at":2},
   {"q":"Hvad kogte man kartofler på, før komfuret fik strøm?","r":["brændekomfuret","w:vedspis"],"x":[["elkomfuret","k:liesi"],["radiatoren","o:au-radiateur"]],"at":0}],
  yB: [
   {"q":"Oldemor ville høre musik, da hun var ung. Hvad brugte hun?","r":["pladespilleren","m:platespiller"],"x":[["højttaleren","o:au-enceinte"],["tabletten","o:tablette"]],"at":0},
   {"q":"Hvad ser mange børnefilm på i dag?","r":["det flade fjernsyn","o:fil#tele"],"x":[["fjernsynet med antenne","g:gltv"],["petroleumslampen","k:petroolilamppu"]],"at":1}],
  },
  'K-471': {
  A: [
   {"q":"Hvem kan ikke holde sit eget hoved oppe endnu?","r":["babyen","x:livet#01"],"x":[["skolebarnet","x:livet#21"],["den gamle","x:livet#51"]],"at":1},
   {"q":"Hvem har levet længst?","r":["den gamle","x:livet#53"],"x":[["teenageren","x:livet#33"],["det lille barn","x:livet#13"]],"at":2}],
  B: [
   {"q":"Hvem er ved at lære at læse?","r":["skolebarnet","x:livet#24"],"x":[["babyen","x:livet#04"],["den gamle","x:livet#54"]],"at":2},
   {"q":"Hvem er snart voksen og går i 9. klasse?","r":["teenageren","x:livet#31"],"x":[["babyen","x:livet#01"],["den gamle","x:livet#51"]],"at":1}],
  yA: [
   {"q":"Hvem tager sine første skridt?","r":["det lille barn","x:livet#10"],"x":[["teenageren","x:livet#30"],["den voksne","x:livet#40"]],"at":1},
   {"q":"Hvem kan huske noget, der skete for tres år siden?","r":["den gamle","x:livet#50"],"x":[["teenageren","x:livet#34"],["skolebarnet","x:livet#20"]],"at":2}],
  yB: [
   {"q":"Hvem får kun mælk og ingen anden mad?","r":["babyen","x:livet#03"],"x":[["teenageren","x:livet#31"],["den voksne","x:livet#41"]],"at":0},
   {"q":"Hvem har et arbejde og kører selv bil?","r":["den voksne","x:livet#43"],"x":[["det lille barn","x:livet#11"],["skolebarnet","x:livet#23"]],"at":1}],
  },
  'K-213': {
  A: [
   {"q":"Frisøren har en kunde i stolen. Hvad skal bruges?","r":["saks","classroom/scissors"],"x":[["hammer","tools/hammer"],["skovl","toys/shovel"]],"at":0},
   {"q":"Nogen vil have en væg i en ny farve. Hvad bruger maleren?","r":["pensel","o:pinceau"],"x":[["kam","around the house/comb"],["kagerulle","kitchen tools/rolling_pin"]],"at":1}],
  B: [
   {"q":"Gaden er fuld af visne blade. Hvad skal bruges?","r":["kost","around the house/broom"],"x":[["ske","kitchen tools/spoon"],["saks","classroom/scissors"]],"at":1},
   {"q":"Postbuddet står ved døren. Hvad bliver afleveret?","r":["brev","post office/letter"],"x":[["skovl","toys/shovel"],["gryde","kitchen tools/saucepan"]],"at":2}],
  yA: [
   {"q":"Tømreren har et bræt og et søm. Hvad skal bruges?","r":["hammer","tools/hammer"],"x":[["ske","kitchen tools/spoon"],["pensel","o:pinceau"]],"at":1},
   {"q":"Chaufføren henter mange mennesker ved stoppestedet. Hvad kører chaufføren?","r":["bus","vehicles/bus"],"x":[["traktor","vehicles/tractor"],["trillebør","o:brouette"]],"at":0}],
  yB: [
   {"q":"Marken skal pløjes. Hvad kører landmanden i?","r":["traktor","vehicles/tractor"],"x":[["bus","vehicles/bus"],["ambulance","vehicles/ambulance"]],"at":2},
   {"q":"Bageren skal have dejen helt flad. Hvad skal bruges?","r":["kagerulle","kitchen tools/rolling_pin"],"x":[["skruetrækker","tools/screwdriver"],["kost","around the house/broom"]],"at":1}],
  },
  'K-777': {
  A: [
   {"q":"Metroen kører under jorden, og der er butikker hele vejen. Er vi i byen eller på landet?","s":"sted","r":0},
   {"q":"Der er marker til alle sider og langt til naboen. Er vi i byen eller på landet?","s":"sted","r":1}],
  B: [
   {"q":"En mejetærsker høster korn lige uden for vinduet. Er vi i byen eller på landet?","s":"sted","r":1},
   {"q":"Husene er høje, og mange familier bor oven på hinanden. Er vi i byen eller på landet?","s":"sted","r":0}],
  yA: [
   {"q":"Køerne går ude, og der lugter af gylle. Er vi i byen eller på landet?","s":"sted","r":1},
   {"q":"Der er lyskurve i alle kryds, og man leder længe efter en parkeringsplads. Er vi i byen eller på landet?","s":"sted","r":0}],
  yB: [
   {"q":"Letbanen stopper ved et stort hus med hundrede vinduer. Er vi i byen eller på landet?","s":"sted","r":0},
   {"q":"Der ligger halmballer, og en traktor kører forbi. Er vi i byen eller på landet?","s":"sted","r":1}],
  },
  'K-870': {
  A: [
   {"q":"Sløjfen går op hver gang. Storm beder om at se det en gang til. Hjælper det?","s":"tommel","r":0},
   {"q":"Tårnet væltede. Alma sparker til klodserne. Hjælper det?","s":"tommel","r":1}],
  B: [
   {"q":"Karl ramte ikke bolden. Han siger, at han aldrig vil spille mere. Hjælper det?","s":"tommel","r":1},
   {"q":"Zara kan ikke klippe en cirkel endnu. Hun øver sig på en stor. Hjælper det?","s":"tommel","r":0}],
  },
  'K-589': {
  A: [
   {"q":"Bøgerne skal med frem og tilbage. Hvad bærer du dem i?","r":["skoletasken","accessories/backpack"],"x":[["vandkande","around the house/watering_can"],["trillebøren","o:brouette"]],"at":1},
   {"q":"Klokken ringer, og alle vil ud at lege. Hvor går I hen?","r":["skolegården","x:skolegaard"],"x":[["toilettet","s:salle-toilettes"],["butikken","a:affar"]],"at":2}],
  B: [
   {"q":"Du vil låne en historie om dinosaurer. Hvor går du hen?","r":["biblioteket","s:salle-biblio"],"x":[["idrætssalen","x:gymsal"],["toilettet","s:salle-toilettes"]],"at":0},
   {"q":"I skal løbe og hoppe indenfor. Hvor går I hen?","r":["idrætssalen","x:gymsal"],"x":[["biblioteket","s:salle-biblio"],["butikken","a:affar"]],"at":1}],
  },
};
const WRITE = {
  'K-962': [["rod","g:boeg#efteraar","Undersøg vores træ. Vis, hvad du finder."],["bark","su/bjorklov","Find ud af noget nyt om vores træ. Fortæl det."]],
  'K-969': [["tre","kitchen tools/plate","Dæk bordet til tre."],["fire","kitchen tools/mug","Dæk bordet til fire."]],
  'K-382': [["mad","x:vask#1","Vask dine hænder. Nu skal vi spise."],["ude","x:vask#2","Vask dine hænder. Vi har været ude."]],
  'K-967': [["dyr","tools/flashlight","Lav et dyr med hænderne i lyset. Hvad gør skyggen?"],["ting","tools/flashlight","Vælg en ting, og lav en skygge med den. Hvad gør skyggen?"]],
  'K-747': [["sol","o:soleil","Læg to isklumper to steder. Hvilken smelter først?"],["hand","body parts/hand","Find ud af, hvordan isen smelter hurtigere."]],
  'K-697': [["kop","toys/ball","Få kuglen til at ramme koppen."],["langt","vehicles/car","Få bilen til at køre så langt som muligt."]],
  'K-357': [["bord","k:biojate","Sortér affaldet fra bordet."],["kasse","o:cartonboite","Sortér det, der er i kassen."]],
  'K-702': [["spire","o:haricot#4","Se på din spire, og fortæl om den."],["tegn","o:pot","Tegn din spire, som den ser ud i dag."]],
  'K-829': [["to","o:caillou","Vælg to sten. Hvordan er de ens, og hvordan er de forskellige?"],["bunker","o:lupp","Læg stenene i to bunker på din egen måde."]],
  'K-807': [["ny","a:hej","Leg, at bamsen er ny i klassen. Tag imod den."],["med","a:bjuder","Bamsen vil gerne være med i legen. Hvad gør du?"]],
  'K-374': [["streg","g:over#14","Gå over vejen, som vi har øvet det."],["biler","vehicles/car","Gå over vejen, hvor der holder en bil."]],
  'K-966': [["leg","a:bygga","Hvad skal vi lege i dag? Sig, hvad du synes, og stem."],["bog","classroom/book","Hvilken bog skal vi læse? Sig, hvad du synes, og stem."]],
  'K-791': [["kendt","a:sjunger","Vælg en sang, og syng den sammen med os."],["ny","music/guitar","Vælg et sangkort. Hvad kan du huske om sangen?"]],
  'K-873': [["bil","vehicles/car","To bamser vil lege med den samme bil. Hvad gør de?"],["gynge","toys/teddy_bear","To bamser vil sidde på den samme pude. Hvad gør de?"]],
  'K-105': [["ting","o:av-tel","Se på den gamle ting. Hvad tror du, den blev brugt til?"],["foto","o:ico-autrefois","Se på det gamle billede. Hvad er anderledes end nu?"]],
  'K-723': [["find","g:minikort","Vis på kortet, hvordan vi går fra skolen til legepladsen."],["byg","o:caissecubes#range","Byg vejen til skolen af klodser, og fortæl."]],
  'K-705': [["vis","w:balansera","Vis noget, du har lært i år."],["laer","a:t1#0","Lær bamsen noget, du selv kan."]],
};
module.exports = { SIGNS, T, WRITE };

/** _nl-world-1-checks-data-soc.js: the second half of _nl-world-1-checks-data.js: mens en maatschappij, groep 3 (batch nl-units-world-1, 2026-12-23) */
'use strict';
module.exports = ({ add, V, P, Q }) => {
/* 1 wij zijn groep 3 (week 1 tot en met 5) */
add('K-712',
  P('Wie vraagt op de goede manier om de beurt?', 'c:handupp=(de hand opsteken) | 6:parlenttous=(allemaal tegelijk praten) | k:kastar=(met een boek gooien)'),
  P('Wie doet wat we op de gang hebben afgesproken?', '6:couloir=(rustig lopen) | 6:couloircourt=(rennen)'),
  P('Wie ruimt op?', '6:range-caisse=(spullen in de bak doen) | 6:feutresparterre=(stiften laten liggen) | k:kastar=(met een boek gooien)'),
  P('Wie luistert er in de kring?', 'P:samling=(luisteren) | 6:parlenttous=(allemaal tegelijk praten) | k:knuffar=(duwen)'),
  V(true, 'Een klassenregel geldt voor iedereen, ook voor de juf of meester.'), V(false, 'Op de gang gelden geen regels.'), V(true, 'We kunnen samen een nieuwe regel bedenken.'), V(false, 'Regels zijn er om straf te geven.'));
add('G1-852',
  P('Waar ligt de bal links van de tafel?', 'st:l=(links van de tafel) | st:r=(rechts van de tafel) | st:onder=(onder de tafel)'),
  P('Waar ligt de bal tussen de dozen?', 'st:tussen=(tussen de dozen) | st:naast=(naast de dozen)'),
  P('Waar ligt de bal achter de doos?', 'st:achter=(achter de doos) | st:voor=(voor de doos)'),
  P('Waar ligt de bal rechts van de tafel?', 'st:r=(rechts van de tafel) | st:l=(links van de tafel) | st:op=(op de tafel)'),
  V(false, 'Links en rechts zijn dezelfde kant.'), V(true, 'Het raam is links van mij. Ik draai me om. Nu is het raam rechts van mij.'), V(false, 'Wie tegenover mij zit, zit naast mij.'), V(true, 'Achter de kast kun je iets verstoppen.'));
add('G1-773',
  P('Je wilt iets zeggen in de kring. Wat doe je?', 'c:handupp=(mijn hand opsteken) | 6:parlenttous=(erdoorheen praten) | k:skrattar=(iemand uitlachen)'),
  P('Een ander vertelt iets. Wat doe je?', 'P:samling=(luisteren) | 6:coupeparole=(door hem heen praten) | k:skrattar=(hem uitlachen)'),
  P('Vier kinderen kiezen buiten voetballen, twee kiezen zingen. Wat wint?', 'k:fotboll=(voetballen) | P:sjunger=(zingen)'),
  P('Drie kinderen kiezen dansen, vijf kiezen bouwen. Wat wint?', 'toys/blocks=(bouwen) | k:dansar=(dansen)'),
  V(true, 'Bij het stemmen heeft elk kind één stem.'), V(false, 'Wie het hardst praat, krijgt gelijk.'), V(false, 'Als mijn idee verliest, hoef ik niet mee te doen.'), V(true, 'Als het gelijk is, stemmen we nog een keer.'));
add('G1-654',
  P('Wie helpt een ander?', 'k:hjalpupp=(overeind helpen) | k:tarmossan=(een muts afpakken) | k:river=(een toren omgooien)'),
  P('Er is afgesproken: om de beurt. Wie houdt zich daaraan?', 'k:b6=(om de beurt) | k:tarallt=(alles zelf houden) | k:tarmossan=(een muts afpakken)'),
  P('Wie troost een ander?', 'k:trostar=(troosten) | k:skrattar=(uitlachen) | k:river=(een toren omgooien)'),
  P('Wie deelt eerlijk?', 'k:delar=(samen delen) | k:tarallt=(alles zelf houden)'),
  V(false, 'Een afspraak geldt alleen als ik er zin in heb.'), V(true, 'Als ik iets kapot heb gemaakt, vertel ik het.'), V(true, 'Een boek dat ik leen, moet ik terugbrengen.'), V(false, 'Als niemand zag dat ik iets kapotmaakte, hoef ik niets te zeggen.'));
add('G1-653',
  P('Waar praat je zacht omdat anderen lezen?', '!bieb=(in de bieb) | !gymzaal=(in de gymzaal) | !zwembad=(in het zwembad)'),
  P('Waar loop je rustig omdat de vloer nat is?', '!zwembad=(in het zwembad) | !bieb=(in de bieb) | c:buss=(in de bus)'),
  P('Waar houd je je vast omdat het plotseling kan stoppen?', 'c:buss=(in de bus) | !bieb=(in de bieb) | !zwembad=(in het zwembad)'),
  P('Waar doe je gymschoenen aan?', '!gymzaal=(in de gymzaal) | !zwembad=(in het zwembad) | !bieb=(in de bieb)'),
  V(true, 'In het zwembad blijf je bij een volwassene als je nog niet kunt zwemmen.'), V(false, 'Een boek uit de bieb is van jou zodra je het meeneemt.'), V(false, 'Overal gelden precies dezelfde regels.'), V(true, 'Bij de bus laat je eerst de mensen uitstappen.'));

/* 2 veilig naar school (week 6 tot en met 8) */
add('G1-384',
  P('Welk bord zegt: sta helemaal stil?', 'sg:stop=(het stopbord) | sg:zebra=(het bord van het zebrapad) | sg:fiets=(het bord van het fietspad)'),
  P('Welk bord zegt: dit pad is voor fietsers?', 'sg:fiets=(het bord van het fietspad) | sg:dicht=(verboden in te rijden) | sg:zebra=(het bord van het zebrapad)'),
  P('Welk bord zegt: hier is een zebrapad?', 'sg:zebra=(het bord van het zebrapad) | sg:kinderen=(let op: kinderen) | sg:fiets=(het bord van het fietspad)'),
  P('Welk bord zegt: hier mag je niet in rijden?', 'sg:dicht=(verboden in te rijden) | sg:stop=(het stopbord) | sg:zebra=(het bord van het zebrapad)'),
  V(false, 'Verkeersborden zijn er alleen voor auto\'s.'), V(true, 'Een driehoek met een rode rand waarschuwt je.'), V(true, 'Ook bij een zebrapad kijk je eerst goed uit.'), V(false, 'Verkeersborden staan er omdat ze mooi zijn.'));
add('G1-777',
  P('Noor loopt langs de kerk, de brievenbus en de speeltuin. Wat ziet zij het eerst?', '!kerktoren=(de kerk) | !brievenbus=(de brievenbus) | 6:toboggan=(de speeltuin)'),
  P('Wat kun je goed onthouden als punt op je route?', '!brug=(een brug) | vehicles/car=(een auto) | animals/cat=(een kat)'),
  P('Sem loopt langs de brug, de supermarkt en de bushalte. Wat ligt in het midden?', '!supermarkt=(de supermarkt) | !brug=(de brug) | !bushalte=(de bushalte)'),
  P('Lina loopt langs de bieb, de brug en de kerk. Wat ziet zij het laatst?', '!kerktoren=(de kerk) | !bieb=(de bieb) | !brug=(de brug)'),
  V(false, 'Een route begint op de plek waar je aankomt.'), V(true, 'Op de terugweg kom je dezelfde dingen andersom tegen.'), V(false, 'Je vertelt je adres aan een vreemde op straat.'), V(true, 'Een route kun je tekenen.'));
add('G1-758',
  P('Het is donker. Welk kind valt het eerst op?', 'su/barn-reflex=(het kind met reflectoren) | su/barn-morkt=(het kind met de donkere jas)'),
  P('Wat maakt je goed zichtbaar?', '5:giletjaune3=(een geel hesje) | !donkerejas=(een donkere jas) | !donkeretas=(een donkere tas)'),
  P('Wat kaatst het licht van een auto terug?', 'P:reflexband=(een reflecterende band) | !zwarteschoen=(een zwarte schoen) | !donkerejas=(een donkere jas)'),
  P('Wat heeft een fiets in het donker nodig?', '!fietslamp=(een lamp die brandt) | !donkeretas=(een donkere tas) | !zwarteschoen=(een zwarte schoen)'),
  V(true, 'Achter op de fiets brandt een rood licht.'), V(false, 'Als ik de auto zie, ziet de chauffeur mij ook.'), V(true, 'Ook met een hesje aan moet je goed uitkijken.'), V(false, 'Als het een beetje donker is, heb je nog geen licht nodig.'));

/* 3 gevoelens, vrienden en grenzen (week 9 tot en met 15) */
add('G1-836',
  P('Wie laat een ander meedoen?', 'k:bjuder=(doe je mee?) | k:stangerute=(jij mag niet meedoen) | k:tarallt=(alles is van mij)'),
  P('Er is ruzie. Wat komt eerst?', 'k:b2=(rustig worden) | k:b4=(een plan bedenken) | k:b6=(doen wat je afspreekt)'),
  P('Jullie zijn weer rustig. Wat doen jullie nu?', 'k:b3=(om de beurt vertellen) | k:slar=(slaan) | k:stangerute=(de ander wegsturen)'),
  P('Wat maakt een ruzie groter?', 'k:slar=(slaan) | k:trostar=(helpen) | k:b3=(om de beurt vertellen)'),
  V(true, 'Boos zijn mag, slaan niet.'), V(false, 'Als je ruzie hebt, ben je geen vrienden meer.'), V(true, 'Een goed plan is voor allebei de kinderen fijn.'), V(true, 'Je mag vragen of je mee mag doen.'));
add('G1-838',
  P('Waar hebben alle kinderen plezier?', 'k:haret=(gekke haren maken) | k:stangerute=(iemand buitensluiten) | k:tarmossan=(een muts afpakken)'),
  P('Waar wordt een kind buitengesloten?', 'k:stangerute=(iemand mag niet meedoen) | k:leker=(de bal overgooien) | k:high=(een high five geven)'),
  P('Waar lachen ze een kind uit?', 'k:skrattar=(uitlachen) | P:sjunger=(samen zingen) | k:haret=(gekke haren maken)'),
  P('Waar spelen ze samen?', 'k:leker=(de bal overgooien) | k:tarmossan=(een muts afpakken) | k:skrattar=(uitlachen)'),
  V(false, 'Vertellen dat iemand gepest wordt, is klikken.'), V(true, 'Pesten gebeurt steeds weer.'), V(true, 'Een grapje is pas leuk als de ander ook lacht.'), V(false, 'Wie gepest wordt, moet het zelf oplossen.'));
add('G1-652',
  P('Dit kind heeft het koud. Wat helpt?', 'winter/coat=(een warme jas) | o:glasvatten=(een glas water) | toys/teddy_bear=(een knuffel)', 'k:fryser'),
  P('Dit kind heeft dorst. Wat helpt?', 'o:glasvatten=(een glas water) | winter/coat=(een warme jas) | bakery/bread=(een boterham)', 'k:torstig'),
  P('Dit kind is alleen. Wat helpt?', 'k:hej=(iemand die komt spelen) | k:skrattar=(iemand die lacht om hem)', 'k:ensam'),
  P('Dit kind heeft honger. Wat helpt?', 'bakery/bread=(een boterham) | winter/coat=(een warme jas) | toys/ball=(een bal)', 'k:hungrig'),
  V(true, 'Voordat ik help, vraag ik of de ander dat wil.'), V(false, 'Helpen is doen wat jij zelf het leukst vindt.'), V(false, 'Wie hulp nodig heeft, zegt dat altijd zelf.'), V(true, 'De ander mag nee zeggen tegen mijn hulp.'));
add('G1-651',
  P('Welk kind zegt: stop?', 'k:sagerstopp=(stop zeggen) | k:hej=(zwaaien) | k:dansar=(dansen)'),
  P('Er is iets naars gebeurd. Wie kan je helpen?', 'occupations/teacher=(een volwassene op school) | toys/teddy_bear=(de knuffel) | animals/cat=(de kat)'),
  P('Welk kind vertelt het aan een volwassene?', 'k:berattar=(vertellen) | 1:jepars=(weglopen) | k:sagerstopp=(stop zeggen)'),
  V(false, 'Als iemand bij jou iets naars doet, is dat jouw schuld.'), V(true, 'Een geheim dat naar voelt, vertel je.'), V(true, 'Een verrassing voor een verjaardag mag je stilhouden.'), V(false, 'Tegen een volwassene mag je geen nee zeggen.'));
add('G1-841',
  P('Wat mag je zelf pakken als je trek hebt?', 'fruits/apple=(een appel) | 6:medicament=(pillen) | 6:capsules=(wascapsules)'),
  P('Waar blijf je van af?', '6:lessive=(wasmiddel) | o:glasvatten=(een glas water) | classroom/crayon=(een krijtje)'),
  P('Welk teken waarschuwt: dit kan branden?', '!g-vlam=(de vlam) | !g-doodshoofd=(het doodshoofd) | !g-bijtend=(bijtend)'),
  P('Welk teken waarschuwt: dit is giftig?', '!g-doodshoofd=(het doodshoofd) | !g-vlam=(de vlam) | !g-bijtend=(bijtend)'),
  V(false, 'Hoe meer medicijn, hoe sneller je beter bent.'), V(true, 'Vind je een pil, dan haal je een volwassene.'), V(false, 'Als iets op snoep lijkt, kun je het proeven.'), V(true, 'Een medicijn krijg je van een volwassene die voor je zorgt.'));
add('G1-950',
  P('Wanneer bel je 112?', '6:feuappart=(er is brand) | k:tappat=(de beer is gevallen) | k:bruten=(het speelgoed is stuk)'),
  P('Waar heeft iemand meteen hulp nodig?', 'k:medvetslos=(iemand wordt niet wakker) | k:hungrig=(iemand heeft honger) | k:tappat=(de beer is gevallen)'),
  P('Er is brand. Welke wagen komt?', 'vehicles/fire_truck=(de brandweerwagen) | vehicles/garbage_truck=(de vuilniswagen) | vehicles/taxi=(de taxi)'),
  P('Iemand is zwaar gewond. Welke wagen komt?', 'su/ziekenauto-nl=(de ambulance) | vehicles/garbage_truck=(de vuilniswagen) | vehicles/taxi=(de taxi)'),
  V(true, 'Als je 112 belt, moet je zeggen waar je bent.'), V(false, 'Als je speelgoed kapot is, bel je 112.'), V(false, 'Een keer voor de grap 112 bellen mag.'), V(true, 'Je blijft aan de telefoon tot je mag ophangen.'));
add('G1-896',
  P('Je schrikt van iets op de tablet. Wat doe je met de tablet?', 'k:sk2=(wegleggen) | k:sk1=(blijven kijken)'),
  P('Je hebt de tablet weggelegd, maar je bent nog bang. Wat doe je?', 'k:sk3=(naar een volwassene gaan) | k:sk1=(weer gaan kijken)'),
  V(true, 'Over een naar beeld mag je altijd vertellen.'), V(false, 'Alles op een scherm is echt gebeurd.'), V(false, 'Als je een naar beeld wegklikt, hoef je er niet meer over te praten.'), V(true, 'Een naar beeld kan zomaar op een scherm komen.'));

/* 4 feesten in de winter (week 11 tot en met 17) */
add('G1-932',
  P('Wat hoort bij Sint-Maarten?', 'su/lampion=(de lampion) | !chocoletter=(de chocoladeletter) | christmas/ornament=(de kerstbal)'),
  P('Wat hoort bij Sinterklaas?', 'su/kruidnoten=(de kruidnoten) | su/lampion=(de lampion) | su/jul-stall=(de stal)'),
  P('Wat hoort bij Kerst?', 'su/jul-stall=(de stal) | su/oranje-kroon=(de oranje kroon) | su/lampion=(de lampion)'),
  P('Welk feest komt van deze drie het eerst?', 'su/martinslaterne=Sint-Maarten | !mijter=Sinterklaas | o:jul=Kerst'),
  V(false, 'Iedereen in Nederland viert dezelfde feesten.'), V(true, 'Sint-Maarten wordt niet overal in Nederland gevierd.'), V(false, 'Kerst is op 5 december.'), V(true, 'Met Kerst denken christenen aan de geboorte van Jezus.'));
add('G1-766',
  P('Welk feest is in april?', 'su/oranje-kroon=Koningsdag | !mijter=Sinterklaas | su/martinslaterne=Sint-Maarten'),
  P('Welke dag is in oktober?', 'animals/dog=Dierendag | su/oranje-kroon=Koningsdag | o:jul=Kerst'),
  P('Welk feest is in december?', 'o:jul=Kerst | animals/dog=Dierendag | su/martinslaterne=Sint-Maarten'),
  P('Welk feest komt meteen na Sint-Maarten?', '!mijter=Sinterklaas | su/oranje-kroon=Koningsdag | animals/dog=Dierendag'),
  V(true, 'Na december komt altijd januari.'), V(true, 'Een jaar heeft altijd twaalf maanden.'), V(true, 'Sommige feesten vallen elk jaar op een andere dag.'), V(false, 'Koningsdag is in de winter.'));
add('G1-933',
  P('Op welk feest tellen mensen af tot twaalf uur?', '!klok12=oud en nieuw | easter/egg=Pasen | !lampjes=Divali'),
  P('Op welk feest komt er acht dagen lang een kaars bij?', '!kaarsen8=Chanoeka | easter/egg=Pasen | !klok12=oud en nieuw'),
  P('Welk feest is aan het eind van de ramadan?', 'kt:=Suikerfeest | easter/egg=Pasen | o:jul=Kerst'),
  P('Op welk feest vieren hindoes dat het licht wint?', '!lampjes=Divali | easter/egg=Pasen | !klok12=oud en nieuw'),
  V(true, 'Kerst is elk jaar op dezelfde datum.'), V(false, 'Het Suikerfeest is elk jaar op dezelfde datum.'), V(true, 'De kalender van een feest kan naar de maan kijken.'), V(false, 'Nieuwjaar is elk jaar op een andere datum.'));
add('G1-776',
  P('Wat gebeurt er in het kerstverhaal het eerst?', 'su/jul-angel=(de engel bij Maria) | su/jul-stall=(de geboorte) | su/jul-visemannen=(de wijzen)'),
  P('Wat gebeurt er in het kerstverhaal het laatst?', 'su/jul-visemannen=(de wijzen) | su/jul-resan=(de reis) | su/jul-herdar=(de herders)'),
  P('Waar wordt Jezus in het verhaal geboren?', 'su/jul-stall=(in de stal) | su/jul-resan=(onderweg) | su/jul-herdar=(in het veld)'),
  P('Wie horen het nieuws in het veld?', 'su/jul-herdar=(de herders) | su/jul-visemannen=(de wijzen)'),
  V(true, 'Maria en Jozef gaan op reis naar Betlehem.'), V(false, 'De wijzen wonen naast de stal.'), V(false, 'De herders brengen het kindje naar Maria.'), V(true, 'Het kerstverhaal staat in de Bijbel.'));
add('G2-910',
  P('Wat eten veel mensen op oudejaarsavond?', '!oliebol=(oliebollen) | !chocoletter=(een chocoladeletter) | easter/egg=(een paasei)'),
  P('Wat hoort bij twaalf uur op oudejaarsavond?', '!klok12=(aftellen) | !schoen=(je schoen zetten) | su/lampion=(met een lampion lopen)'),
  P('Wat bakken veel mensen op oudejaarsdag?', '!appelflap=(appelflappen) | !tompouce=(een tompouce) | !chocoletter=(een chocoladeletter)'),
  V(false, 'Met oud en nieuw vieren we dat de zomer begint.'), V(true, 'Vuurwerk dat op straat ligt, laat je liggen.'), V(false, 'Naar vuurwerk kijk je van heel dichtbij.'), V(true, 'Op 1 januari begint het nieuwe jaar.'));

/* 5 mijn familie en vroeger (week 17 tot en met 22) */
add('G1-755',
  P('Wat doe je het eerst op een dag?', '6:j-reveil=(wakker worden) | 6:j-midi=(zijn brood eten) | 6:j-histoire=(luisteren in bed)'),
  P('Wat hoort bij de avond?', '6:j-histoire=(voorlezen in bed) | 6:j-ptitdej=(ontbijten) | 6:j-midi=(lunchen)'),
  Q('Wat komt er na de middag?', 'de avond | de ochtend | de nacht'),
  Q('Welk deel van de dag is het om tien uur, als je op school bent?', 'ochtend | middag | avond'),
  V(false, 'De middag begint als de school uitgaat.'), V(true, 'Sommige mensen werken ’s nachts.'), V(true, 'Na de nacht komt weer een ochtend.'), V(false, 'Een dag begint pas als jij wakker wordt.'));
add('G1-385',
  P('Wie hoort bij de oudste generatie?', 'fam:elder.f=(oma) | fam:adult.m=(papa) | fam:child.f=(het zusje)'),
  P('Wie hoort bij de jongste generatie?', 'fam:child.m=(het broertje) | fam:adult.f=(mama) | fam:elder.m=(opa)'),
  Q('Wie horen bij dezelfde generatie?', 'papa en tante | oma en mama | opa en het broertje'),
  P('Wie zit tussen de oudste en de jongste generatie?', 'fam:adult.f=(mama) | fam:elder.f=(oma) | fam:child.m=(het broertje)'),
  V(true, 'Alle opa’s zijn ooit een kind geweest.'), V(false, 'Wie het langst is, is het oudst.'), V(true, 'Een oom hoort bij de generatie van je ouders.'), V(false, 'Een broer en een zus zijn twee generaties.'));
add('G1-386',
  Q('Hoe noem je de moeder van je vader?', 'oma | tante | nicht'),
  Q('Hoe noem je de broer van je moeder?', 'oom | opa | broertje'),
  Q('Hoe noem je de zus van je vader?', 'tante | oma | zusje'),
  Q('Hoe noem je de vader van je moeder?', 'opa | oom | neef'),
  V(false, 'Elke familie ziet er hetzelfde uit.'), V(true, 'In een stamboom zie je wie de kinderen van wie zijn.'), V(true, 'Een stamboom kun je lezen met aanwijzingen.'), V(false, 'In een stamboom staan ook je vrienden van school.'));
add('G1-658',
  P('Waarop schreven kinderen honderd jaar geleden?', '1:ardoise=(op een lei) | su/tablet-klick=(op een tablet) | !digibord=(op een digibord)'),
  P('Waarmee werd de klas vroeger warm?', '1:poele=(met een kachel) | 1:radiateur=(met de verwarming) | w:fotogen=(met een petroleumlamp)'),
  P('Welk spel deden kinderen vroeger en doen ze nu nog?', '1:billes=(knikkeren) | w:laptop=(een spel op de laptop) | su/tablet-klick=(een spel op de tablet)'),
  P('Wat is van nu?', '!sneakers=(de sneakers) | !klompen=(de klompen) | !leesplank=(het leesplankje)'),
  V(false, 'Honderd jaar geleden leerden kinderen niet lezen.'), V(true, 'Bij een kroontjespen heb je inkt nodig.'), V(false, 'Alles van vroeger is nu verdwenen.'), V(true, 'Veel kinderen op het platteland liepen op klompen.'));
add('G1-656',
  Q('Wat kun je zeker zien op een oude ansichtkaart?', 'welke kleren mensen droegen | wat ze die avond aten | hoe ze heetten'),
  P('Wat zie je niet op een foto uit 1954?', '1:smartphone=(een mobiele telefoon) | clothing/hat=(een hoed) | toys/bucket=(een emmertje)'),
  Q('Wat schrijf je op een kaart, zodat hij goed aankomt?', 'het adres | je leeftijd | hoe laat het is'),
  Q('Waarmee betaalden mensen in 1954 in Nederland?', 'met guldens | met euro’s | met een pasje'),
  V(true, 'Een oude kaart vertelt iets over vroeger.'), V(false, 'Op één kaart zie je alles van die tijd.'), V(true, 'Eerst zeg je wat je ziet, dan wat je denkt.'), V(false, 'Een oude kaart is altijd zwart-wit.'));
add('G1-757',
  P('Wat bestaat echt?', '5:chateaufort=(een kasteel) | !draak=(een draak) | !eenhoorn=(een eenhoorn)'),
  P('Wat is verzonnen?', '!eenhoorn=(een eenhoorn) | animals/bat=(een vleermuis) | !vuurtoren=(een vuurtoren)'),
  Q('Hoe kom je erachter of iets echt is gebeurd?', 'ik zoek het op | ik kies wat het spannendst is | ik raad het'),
  Q('Een wolf praat met een meisje. Wat voor tekst is dat?', 'een sprookje | een bericht in de krant | een boek met weetjes'),
  V(false, 'Een schrijver die een draak bedenkt, liegt.'), V(true, 'In een verzonnen verhaal kan een echte stad voorkomen.'), V(true, 'Een verhaal over een schoolkind kan verzonnen zijn.'), V(false, 'Een film met echte mensen is altijd echt gebeurd.'));

/* 6 onze school en onze buurt (week 23 tot en met 27) */
add('K-563',
  P('Hoe ziet de mok er van bovenaf uit?', '!b-mok=(de mok van boven) | !b-tafel=(de tafel van boven) | !b-bed=(het bed van boven)', 'kitchen tools/mug'),
  P('Hoe ziet het bed er van bovenaf uit?', '!b-bed=(het bed van boven) | !b-bal=(de bal van boven) | !b-stoel=(de stoel van boven)', 'furniture/bed'),
  P('Hoe ziet de tafel er van bovenaf uit?', '!b-tafel=(de tafel van boven) | !b-mok=(de mok van boven) | !b-bal=(de bal van boven)', 'furniture/table'),
  P('Hoe ziet de stoel er van bovenaf uit?', '!b-stoel=(de stoel van boven) | !b-bed=(het bed van boven) | !b-mok=(de mok van boven)', 'furniture/chair'),
  V(true, 'Van bovenaf zie je de poten van een tafel niet.'), V(false, 'Een plattegrond is getekend alsof je ervoor staat.'), V(false, 'Op een plattegrond is de kast even groot als in het echt.'), V(true, 'Een bal is van bovenaf ook rond.'));
add('G1-379',
  P('Welk teken past bij de speeltuin?', '!t-speeltuin=(het teken van de speeltuin) | !t-bus=(het teken van de bushalte) | !t-brief=(het teken van de brievenbus)', '6:toboggan'),
  P('Welk teken past bij de brievenbus?', '!t-brief=(het teken van de brievenbus) | !t-brug=(het teken van de brug) | !t-bieb=(het teken van de bieb)', '!brievenbus'),
  Q('Wat vertelt de legenda?', 'wat de tekens betekenen | hoe oud de kaart is | wie de kaart tekende'),
  Q('Welke kleur heeft water op bijna elke kaart?', 'blauw | groen | geel'),
  V(false, 'Op een kaart staat alles wat er buiten te zien is.'), V(true, 'Een teken betekent op dezelfde kaart altijd hetzelfde.'), V(false, 'Een teken is op de kaart net zo groot als in het echt.'), V(true, 'Zonder legenda is een kaart moeilijk te lezen.'));
add('G1-528',
  Q('Je staat op een vak en loopt drie vakken. Welk vak is één?', 'het vak na het begin | het vak waar je staat | het laatste vak'),
  Q('Je gaat twee vakken naar rechts en dan twee naar links. Waar ben je?', 'weer bij het begin | vier vakken verder | twee vakken hoger'),
  Q('Je ging één vak omhoog. Hoe kom je terug?', 'één vak omlaag | één vak omhoog | één vak naar links'),
  Q('Wat staat er in een goede opdracht?', 'hoeveel vakken en welke kant | alleen hoeveel vakken | alleen welke kant'),
  V(true, 'Een route kun je in stappen vertellen.'), V(false, 'Rechts is altijd de kant van de deur.'), V(true, 'Als je een stap vergeet, kom je ergens anders uit.'), V(false, 'Voor de terugweg doe je precies dezelfde stappen nog eens.'));
add('G1-959',
  P('Je oor doet al dagen pijn. Waar ga je heen?', '!huisarts=(naar de huisarts) | !bieb=(naar de bieb) | !station=(naar het station)'),
  P('Papa heeft een nieuw paspoort nodig. Waar gaat hij heen?', '!gemeentehuis=(naar het gemeentehuis) | !huisarts=(naar de huisarts) | !supermarkt=(naar de supermarkt)'),
  P('Waar stap je in de trein?', '!station=(op het station) | !bieb=(bij de bieb) | !gemeentehuis=(bij het gemeentehuis)'),
  P('Waar kun je een boek lenen?', '!bieb=(in de bieb) | !supermarkt=(in de supermarkt) | !station=(op het station)'),
  V(false, 'In de bieb moet een kind elk boek kopen.'), V(true, 'Niet elk dorp heeft een station.'), V(true, 'Een baby die geboren is, moet je aanmelden bij de gemeente.'), V(false, 'De huisarts is alleen voor kinderen.'));
add('G1-661',
  P('Wie zorgt goed voor het park?', '!prikker=(afval prikken) | !takbreken=(takken breken) | !blikjesloot=(een blikje in de sloot gooien)'),
  P('Wat mag in het park?', '!bankje=(op het bankje zitten) | 6:dechetparc=(afval laten liggen) | !takbreken=(takken breken)'),
  Q('Je ziet een spuit of glas in het gras. Wat doe je?', 'ik haal een volwassene | ik pak het op | ik leg er bladeren op'),
  Q('Waarin gooi je een lege chipszak?', 'in de afvalbak | in het gras | in de vijver'),
  V(true, 'Dieren kunnen gewond raken door afval.'), V(false, 'Een blikje in het gras is na een week verdwenen.'), V(false, 'In het park mag je je afval op de grond gooien.'), V(true, 'Op veel flesjes en blikjes zit statiegeld.'));

/* 7 dit is Nederland (week 28 tot en met 31) */
add('G1-935',
  Q('Welk land ligt op de kaart rechts van Nederland?', 'Duitsland | België | Frankrijk', 'nlk:'),
  Q('Welke zee ligt naast Nederland?', 'de Noordzee | de Middellandse Zee | de Zwarte Zee'),
  Q('Welk land ligt op de kaart onder Nederland?', 'België | Duitsland | Spanje', 'nlk:'),
  Q('Wat ligt op de kaart links van Nederland?', 'de Noordzee | België | Duitsland', 'nlk:'),
  V(false, 'Nederland heeft aan alle kanten zee.'), V(true, 'De Waddeneilanden horen bij Nederland.'), V(false, 'Nederland is groter dan Duitsland.'), V(true, 'Amsterdam is een stad in Nederland.'));
add('G1-854',
  P('Waar loop je door het zand naar zee?', '!l-duin=(strand en duin) | !l-polder=(de polder) | !l-heuvel=(de heuvels)'),
  P('Waar is het land vlak, met rechte sloten?', '!l-polder=(de polder) | !l-heuvel=(de heuvels) | !l-duin=(strand en duin)'),
  P('Waar gaat de weg steil omhoog?', '!l-heuvel=(de heuvels) | !l-polder=(de polder) | !l-rivier=(de rivier)'),
  P('Waar vaart een groot schip?', '!l-rivier=(de rivier) | !l-heuvel=(de heuvels) | !l-polder=(de polder)'),
  V(true, 'Veel polders liggen lager dan de zee.'), V(false, 'Het water loopt vanzelf uit een lage polder weg.'), V(true, 'Duinen beschermen het land tegen de zee.'), V(false, 'Een duin is gemaakt van stenen.'));
add('G2-907',
  P('Wat gebeurt er van deze drie het eerst?', '!sta2=(de schipper brengt graan) | !sta4=(de ring zit in de vis) | !sta5=(zand houdt de schepen tegen)'),
  P('Waardoor wordt de vrouw arm?', '!sta5=(zand houdt de schepen tegen) | !sta2=(de schipper brengt graan)'),
  Q('Wat is een sage?', 'een oud verhaal over een echte plaats | een bericht uit de krant | een verhaal van vorige week'),
  Q('Wat bestaat echt?', 'de stad Stavoren | de ring in de vis | de boze wens die uitkomt'),
  V(false, 'De vrouw is blij met het graan.'), V(true, 'De schipper vindt graan het mooiste van de wereld.'), V(true, 'Van graan kun je brood bakken.'), V(false, 'Een sage is helemaal echt gebeurd.'));
add('G1-934',
  P('Wat hoort bij Koningsdag?', '!vlagwimpel=(de vlag met een wimpel) | !schoen=(een wortel in je schoen) | o:jul=(een versierde boom)'),
  P('Welk gebak eten veel mensen op Koningsdag?', '!tompouce=(een tompouce) | !oliebol=(een oliebol) | su/kruidnoten=(kruidnoten)'),
  Q('Waarom is het op 27 april feest?', 'de koning is jarig | de lente begint | de koning gaat trouwen'),
  Q('Wat doen kinderen op de vrijmarkt?', 'oude spullen verkopen | alles gratis weggeven | nieuwe kleren passen'),
  V(false, 'De Nederlandse vlag is rood, geel en blauw.'), V(true, 'De vlag is rood, wit en blauw.'), V(false, 'De koning beslist in zijn eentje alles in Nederland.'), V(true, 'De koning heet Willem-Alexander.'));

/* 8 werken, kopen en sparen (week 32 tot en met 36) */
add('G1-666',
  P('Wie maakt iets wat je kunt vasthouden?', 'occupations/carpenter=(de timmerman) | !kapper=(de kapper) | !buschauffeur=(de buschauffeur)'),
  P('Na welk werk heb je niets om mee te nemen?', '!buschauffeur=(de buschauffeur) | occupations/baker=(de bakker) | occupations/tailor=(de kleermaker)'),
  P('Wie maakt een jas?', 'occupations/tailor=(de kleermaker) | occupations/doctor=(de dokter) | occupations/mail_carrier=(de postbode)'),
  Q('De kapper is klaar. Waarvoor betaal je?', 'voor het knippen | voor de schaar | voor de stoel'),
  V(true, 'Een kok kan eten maken en het ook naar je tafel brengen.'), V(false, 'Een juf heeft geen werk, want ze maakt niets.'), V(false, 'Een vrouw kan geen dokter worden.'), V(true, 'Voor allebei kun je betaald worden: iets maken en iets doen.'));
add('G1-855',
  P('Wie werkt van deze drie het eerst aan het brood?', '!boer=(de boer) | occupations/baker=(de bakker) | occupations/cashier=(de kassière)'),
  P('Wie maalt het graan tot meel?', '!molenaar=(de molenaar) | !vrachtwagen=(de chauffeur) | occupations/baker=(de bakker)'),
  P('Het meel is klaar. Wie is nu aan de beurt?', 'occupations/baker=(de bakker) | !boer=(de boer) | occupations/cashier=(de kassière)'),
  Q('Wat haalt de boer van het land?', 'graan | meel | deeg'),
  V(false, 'Een brood is klaar zodra het graan van het land komt.'), V(true, 'Meel wordt nu meestal in een fabriek gemalen.'), V(true, 'De chauffeur helpt ook mee om brood in de winkel te krijgen.'), V(false, 'De molenaar bakt het brood.'));
add('G1-667',
  Q('Wat is loon?', 'geld dat je krijgt voor werk | geld dat je leent | geld dat je spaart'),
  Q('Wat is een vrijwilliger?', 'iemand die helpt zonder loon | iemand die vrij heeft | iemand die nog werk zoekt'),
  Q('Waarvoor hebben mensen hun loon vooral nodig?', 'om hun huis en eten te betalen | om cadeaus te kopen | om op reis te gaan'),
  Q('Waarom wordt iemand vrijwilliger?', 'om anderen te helpen | om rijk te worden | omdat het verplicht is'),
  V(false, 'Een vrijwilliger doet zijn best niet, want hij krijgt geen geld.'), V(true, 'Voor je zieke oma zorgen is ook werk.'), V(false, 'Aan iemands kleren zie je of hij geld verdient.'), V(true, 'De trainer van een team kan een vrijwilliger zijn.'));
add('G2-905',
  P('De kaas kost 8 euro en het brood 3 euro. Wat is duurder?', '!kaas=(de kaas) | bakery/bread=(het brood)'),
  Q('Het brood kost 3 euro en de haring 2 euro. Wat betaal je samen?', '5 euro | 6 euro | 1 euro'),
  P('De meloen kost 4 euro en de ananas 2 euro. Wat is goedkoper?', 'fruits/pineapple=(de ananas) | fruits/watermelon=(de meloen)'),
  Q('Je koopt iets van 6 euro en betaalt met 10 euro. Wat krijg je terug?', '4 euro | 16 euro | 6 euro'),
  V(true, 'Op een andere markt kan dezelfde kaas een andere prijs hebben.'), V(false, 'Het grootste ding op de markt is het duurst.'), V(true, 'Als iets goedkoper is, betaal je minder euro’s.'), V(false, 'Drie munten zijn altijd meer waard dan één munt.'));
add('G2-914',
  P('Wat heeft iedereen nodig?', 'bakery/bread=(eten) | toys/kite=(een vlieger) | toys/robot=(een robot)'),
  P('Wat is leuk om te hebben, maar niet nodig?', 'toys/balloon=(een ballon) | furniture/bed=(een bed) | o:glasvatten=(water)'),
  Q('Je schoenen zijn te klein. Er is geld voor één ding. Wat koop je?', 'nieuwe schoenen | een spel | een bal'),
  P('Jullie gaan in een tent slapen. Wat mag je niet vergeten?', 'camping/sleeping_bag=(een slaapzak) | toys/robot=(een robot) | toys/balloon=(een ballon)'),
  V(false, 'Iets wat je heel graag wilt, heb je ook nodig.'), V(true, 'Een fiets kan voor de een nodig zijn en voor de ander niet.'), V(true, 'Iedereen heeft slaap nodig.'), V(false, 'Elk gezin kan alles kopen wat het wil.'));
add('G2-915',
  Q('Je spaart 3 euro per week. Hoeveel heb je na 2 weken?', '6 euro | 5 euro | 3 euro'),
  Q('Een bal kost 10 euro. Je hebt al 6 euro. Hoeveel moet er nog bij?', '4 euro | 16 euro | 6 euro'),
  Q('Wat is sparen?', 'geld bewaren voor later | geld lenen van een ander | geld meteen uitgeven'),
  Q('Je spaart 5 euro per maand voor iets van 20 euro. Hoelang spaar je?', '4 maanden | 5 maanden | 15 maanden'),
  V(true, 'Als ik elke week meer spaar, ben ik eerder klaar.'), V(false, 'Sparen kan alleen als je heel veel geld hebt.'), V(false, 'Gespaard geld mag je nooit meer gebruiken.'), V(true, 'Je kunt met de hele klas voor iets sparen.'));

/* 9 kinderen in de wereld (week 37 tot en met 40) */
add('G1-660',
  P('Waar doet deze visser zijn werk?', '!l-zee=(op zee) | !l-bollen=(op het bollenveld) | 6:reg-foret=(in het bos)', '!visser'),
  P('Waar doet deze boswachter zijn werk?', '6:reg-foret=(in het bos) | !l-zee=(op zee) | !l-rivier=(op de rivier)', '!boswachter'),
  Q('Welk werk kan bijna overal?', 'haren knippen | vis vangen op zee | tulpen kweken'),
  Q('Waarom is er in een haven veel werk?', 'er komen schepen aan | er wonen geen mensen | de grond is er zacht'),
  V(true, 'Een vrouw kan boswachter of visser zijn.'), V(false, 'Overal in Nederland doen mensen hetzelfde werk.'), V(true, 'Een juf of meester kan in elke plaats werken.'), V(false, 'Een boer kan overal precies dezelfde planten kweken.'));
add('K-724',
  P('Welk dier leeft op een heel koude plek?', '!walrus=(de walrus) | zoo animals/camel=(de dromedaris) | zoo animals/lion=(de leeuw)'),
  P('Wat hoort bij een warme plek?', 'tree/palm=(de palmboom) | winter/polar_bear=(de ijsbeer) | 6:reg-banquise=(ijs en sneeuw)'),
  P('Je gaat naar een plek met sneeuw en ijs. Wat neem je mee?', 'winter/mittens=(wanten) | clothing/shorts=(een korte broek) | clothing/flip-flops=(slippers)'),
  Q('Wat trek je aan in de felle zon van de woestijn?', 'dunne, lange kleren | alleen een zwembroek | een dikke jas'),
  V(false, 'IJsberen en pinguïns leven op dezelfde plek.'), V(true, 'In de woestijn kan het ’s nachts koud zijn.'), V(false, 'In een warm land wonen geen mensen.'), V(true, 'In een warm land staan ook flats en scholen.'));
add('G1-846',
  P('Wat heeft elk kind op de wereld nodig?', 'o:glasvatten=(schoon water) | toys/robot=(een robot) | vehicles/race_car=(een raceauto)'),
  P('Wat heeft elk kind elke nacht nodig?', 'k:sover=(slaap) | desserts and sweets/lollipop=(een lolly) | toys/robot=(een robot)'),
  Q('Jairo uit Suriname eet graag roti. Wat weet je nu?', 'wat Jairo lekker vindt | wat iedereen in Suriname eet | wat elk kind nodig heeft'),
  Q('Twee kinderen wonen in heel verschillende huizen. Wat hebben ze allebei nodig?', 'iemand die voor hen zorgt | een eigen tuin | dezelfde taal'),
  V(false, 'Uit elke kraan op de wereld komt schoon water.'), V(true, 'In één land wonen mensen in verschillende huizen.'), V(true, 'Kinderen in andere landen spelen en leren ook.'), V(false, 'Een kind in een flat heeft andere dingen nodig dan een kind in een huis.'));
add('K-779',
  P('Waarmee eet je de soep het handigst?', 'o:sked=(met een lepel) | o:gaffel=(met een vork) | o:pinnar=(met stokjes)', 'su/suppe'),
  P('Waarmee eten veel mensen in Japan hun noedels?', 'o:pinnar=(met stokjes) | o:fingrar=(met de hand)', 'o:nudlar'),
  P('Waarmee pak je een stukje roti?', 'o:fingrar=(met de hand) | o:sked=(met een lepel) | o:gaffel=(met een vork)', '!roti'),
  Q('Je klasgenoot eet iets wat jij niet kent. Wat is aardig om te vragen?', 'Hoe smaakt het? | Waarom eet je zo raar? | Is dat vies?'),
  V(true, 'Voor het eten was je je handen.'), V(false, 'Eten met je hand is altijd onbeleefd.'), V(false, 'Iedereen in Nederland eet thuis hetzelfde.'), V(true, 'Eten met stokjes moet iedereen eerst leren.'));
};

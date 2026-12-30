/**
 * _da-units-world-3-checks-data.js: the questions of the evalueringer of the 3. klasse units of natur/teknologi, historie, samfund, sundhed, færdsel and
 * kristendomskundskab (batch da-units-world-3, 2026-12-30), read by da.units-world-3-checks.js. Written for these checks. The pupil reads, or the
 * teacher reads the question and the answers aloud; the pupil rings an answer, the tick or the cross.
 *   V(true|false, 'Sætning.', fig?)          rigtigt / forkert
 *   P('Spørgsmål?', 'right | wrong …', fig?)  pictures, the right one first
 *   Q('Spørgsmål?', 'right | wrong | …')      a few words, the right ones first
 * 'figure=ord' prints the word under the picture, '=(ord)' keeps it for the key. In a type the first questions belong to form A and B of the unit
 * check, the last two of a type of the year (year.build.js) to the check of the year.
 */
'use strict';
const T = {};
const V = (yn, q, f) => ({ q, yn, f });
const P = (q, s, f, o) => ({ q, pics: s.split('|').map((x) => x.trim()), f, ...o });
const Q = (q, s, f, o) => { const [right, ...wrong] = s.split('|').map((x) => x.trim()); return { q, right, wrong, f, ...o }; };
const add = (id, ...items) => { T[id] = items; };

/* 1 Forventning, forsøg og svar */
add('G3-219',
  Q('To hold ruller en bold ned ad en rampe. Hvad skal være ens for begge hold?', 'hvor høj den er | hvad holdet hedder | hvilken farve tavlen har'),
  Q('Du vil vide, om en bil ruller længst på tæppe eller på gulv. Hvad laver du om?', 'kun underlaget | både bilen og underlaget | alt på én gang'),
  Q('Hvorfor måler man tre gange?', 'fordi ét mål kan snyde | fordi det så bliver sjovere | fordi bilen skal varmes op'),
  Q('Klassen troede, at den tunge bil rullede længst. Det gjorde den lette. Hvad gør klassen?', 'skriver det ned som resultatet | skjuler tallene | siger, at bilen er i stykker'),
  V(true, 'En forventning er noget, man skriver, før man går i gang.'), V(true, 'Et ujævnt tæppe bremser en lille bil.'), V(false, 'Et forsøg er kun godt, når man havde gættet rigtigt.'), V(false, 'Man må gerne rette tallene, så de passer til det, man troede.'));
add('G3-719',
  Q('Vasketøjet på snoren bliver tørt. Hvad gør vandet?', 'fordamper | fryser | smelter'),
  Q('Smørret er smeltet på panden. Hvad sker der med det, når det bliver koldt igen?', 'Det bliver fast. | Det fordamper. | Det bliver til vand.'),
  Q('Ved hvor mange grader fryser vand?', '0 grader | 20 grader | 100 grader'),
  Q('Brillerne dugger, når du går ind i varmen. Hvor kommer vandet fra?', 'fra luften | fra glasset | fra dit hår'),
  V(true, 'En isterning er vand, der er blevet hårdt.'), V(true, 'Vand kan fordampe, uden at det koger.'), V(false, 'Vanddamp er noget, man altid kan se.'), V(false, 'Når is smelter, bliver den til luft med det samme.'));
add('G3-024',
  Q('Du rører salt ud i et glas vand, og saltet kan ikke ses mere. Hvor er det?', 'stadig i vandet | væk for altid | oppe i luften'),
  Q('Du hælder madolie i et glas vand og venter. Hvor lægger olien sig?', 'øverst | på bunden | midt i glasset'),
  V(true, 'Når natron møder eddike, kommer der bobler.'), V(true, 'Sand bliver liggende på bunden af et glas vand.'), V(false, 'Sukker, der er rørt ud i te, kan ikke smages.'), V(false, 'Olie og vand bliver blandet, når bare man venter længe nok.'));
add('G3-025',
  Q('Søm og savsmuld er blandet. Hvad er hurtigst?', 'en magnet | et filter | en ske vand'),
  Q('Du vil have saltet tilbage fra saltvand. Hvad gør du?', 'lader vandet fordampe | bruger en magnet | rører hurtigere rundt'),
  V(true, 'Et kaffefilter kan holde sand tilbage.'), V(true, 'Kork og småsten kan skilles ad med vand, fordi kork flyder.'), V(false, 'Salt, der er opløst, bliver hængende i filteret.'), V(false, 'Vand er rent nok til at drikke, når det er løbet gennem et filter i klassen.'));

/* 2 Søen og skoven */
add('G3-224',
  Q('Hvor i søen vokser siv?', 'ved bredden | på bunden midt i | på overfladen langt ude'),
  Q('Hvilket dyr hører til i en sø?', 'gedden | vandmanden | hummeren'),
  V(true, 'Vandet i en sø er ferskvand.'), V(true, 'En guldsmed lever i vandet, mens den er larve.'), V(false, 'Dafnier er store fisk, der spiser gedder.'), V(false, 'Der er kun dyr på overfladen af en sø.'));
add('G3-119',
  Q('Hvor på et identitetskort skriver man, at dyret bor i en hule i jorden?', 'ved levested | ved føde | ved navn'),
  Q('Hvad kan der stå ved »føde« på et identitetskort?', 'orme og snegle | en hule i jorden | brun og grå'),
  V(true, 'Man kan sammenligne to dyr, når kortene har de samme punkter.'), V(true, 'Et fredet dyr må man gerne se på.'), V(false, 'Man må tage en hugorm op, hvis man bare holder den i halen.'), V(false, 'På et identitetskort skriver man, om man synes, at dyret er sødt.'));
add('G3-121',
  Q('Et lille dyr har otte ben. Hvad er det?', 'en edderkop | en myre | en regnorm'),
  Q('Et lille dyr har seks ben. Hvad er det?', 'en bille | en edderkop | en snegl'),
  V(true, 'Regnormens gange giver luft til planternes rødder.'), V(true, 'Svampe hjælper med at nedbryde gammelt træ.'), V(false, 'En bænkebider er et insekt.'), V(false, 'Jorden under bladene er tom om efteråret.'));
add('G3-713',
  Q('»Mus → ugle.« Hvad fortæller pilen?', 'at uglen spiser musen | at musen spiser uglen | at de er venner'),
  Q('»Græs → hare.« Hvad fortæller pilen?', 'at haren spiser græsset | at græsset vokser på haren | at haren gemmer sig i græsset'),
  Q('Et år er der næsten ingen larver. Hvem får det sværest?', 'musvitten | rådyret | egernet'),
  Q('Hvad er forskellen på en fødekæde og et fødenet?', 'Nettet er mange kæder sammen. | Nettet er kun for fisk. | Kæden er altid længst.'),
  V(true, 'Et dyr i skoven kan have flere slags føde.'), V(true, 'Et fødenet begynder med planter.'), V(false, 'Når et dyr forsvinder fra skoven, mærker de andre det aldrig.'), V(false, 'I et fødenet er ræven mad for græsset.'));
add('G3-598',
  Q('Hvor er en hvid hare bedst skjult?', 'i sne | på en grøn mark | på en mørk vej'),
  Q('Hvor er en grøn frø bedst skjult?', 'mellem siv og blade | i den hvide sne | på det lyse sand'),
  V(true, 'Et dyr er sværere at få øje på, når det ligger stille.'), V(true, 'Nogle dyr har stærke farver, så andre holder sig væk.'), V(false, 'En farve, der skjuler et dyr ét sted, skjuler det overalt.'), V(false, 'Camouflage betyder, at dyret kan løbe hurtigt.'));
add('G3-924',
  Q('Hvad er en trækfugl?', 'en fugl, der flyver til et varmere land | en fugl, der trækker en vogn | en fugl, der sover hele vinteren'),
  Q('Hvad er en standfugl?', 'en fugl, der bliver her hele året | en fugl, der ikke kan flyve | en fugl, der altid står på ét ben'),
  Q('Hvad sker der med pindsvinet i dvale?', 'Kroppen bliver kold. | Det føder unger. | Det spiser hver nat.'),
  Q('Du finder et pindsvin i en bunke blade i januar. Hvad gør du?', 'lader det være i fred | vækker det og giver det mælk | bærer det ind i varmen'),
  V(true, 'Et dyr i dvale lever af det fedt, det har spist sig til.'), V(true, 'Egernet er vågent mange dage om vinteren.'), V(false, 'Frøer flyver sydpå, når det bliver koldt.'), V(false, 'Hjertet slår hurtigere, når et dyr går i dvale.'));

/* 3 Kroppen i arbejde */
add('G3-215',
  Q('Hvad mødes i et led?', 'to knogler | to muskler | to lunger'),
  Q('Hvad beskytter hjernen?', 'kraniet | ribbenene | knæskallen'),
  Q('Hvad beskytter hjertet og lungerne?', 'ribbenene | kraniet | hoften'),
  Q('Hvad kan en muskel?', 'kun trække | kun skubbe | både trække og skubbe'),
  V(true, 'En brækket knogle kan gro sammen igen.'), V(true, 'Hjertet er en muskel.'), V(false, 'Skelettet er dødt ligesom en sten.'), V(false, 'Der er ingen led i en hånd.'));
add('G3-216',
  Q('Hvad er pulsen?', 'hjertets slag | luften, man ånder ud | varmen i kroppen'),
  Q('Hvad gør hjertet?', 'pumper blodet rundt | laver maden flydende | styrer øjnene'),
  V(true, 'Pulsen falder igen, når man hviler sig.'), V(true, 'Musklerne skal bruge mere ilt, når man løber.'), V(false, 'Alle i en klasse har præcis den samme puls.'), V(false, 'Hjertet holder pause, mens man sover.'));
add('G3-023',
  Q('Hvad går fra lungerne over i blodet?', 'ilt | vand | sukker'),
  Q('Hvad hedder den store muskel under lungerne?', 'mellemgulvet | mavesækken | luftrøret'),
  V(true, 'Brystkassen bliver større, når man ånder ind.'), V(true, 'Luften går gennem luftrøret ned til lungerne.'), V(false, 'Man har kun én lunge.'), V(false, 'Man trækker kun vejret, når man er vågen.'));
add('G3-217',
  Q('Hvor kommer maden hen lige efter mavesækken?', 'i tyndtarmen | i munden | i lungerne'),
  Q('Hvor kommer maden hen lige efter munden?', 'i spiserøret | i tyktarmen | i luftrøret'),
  Q('Hvad gør tyktarmen?', 'suger vand fra resten | tygger maden til mos | pumper blodet rundt'),
  Q('Hvorfor skal man tygge godt?', 'Så er maden lettere at opløse. | Så bliver maden varm. | Så kommer den hurtigere ud af næsen.'),
  V(true, 'Muskler i spiserøret fører maden ned, også når man ligger ned.'), V(true, 'Der er syre i mavesækken.'), V(false, 'Maden er ude igen ti minutter efter frokost.'), V(false, 'Næringen fra maden bliver i maven hele livet.'));
add('G3-086',
  Q('Du får støv i øjet. Hvad skyller det ud?', 'tårer | spyt | mavesyre'),
  Q('Hvad i næsen fanger støv og bakterier?', 'snot | blod | negle'),
  V(true, 'Et sår er en åben dør for bakterier.'), V(true, 'Mange bakterier er nyttige.'), V(false, 'Man kan se en virus, når man kniber øjnene sammen.'), V(false, 'Huden er kun til pynt.'));
add('G3-604',
  Q('Hvad tæller med som bevægelse?', 'at lege tagfat | at se en film | at ligge og læse'),
  Q('Hvad gør det tit lettere at falde i søvn?', 'en rolig stund uden skærm | et spændende spil i sengen | et stærkt lys'),
  V(true, 'Børn på ni år har brug for mere end otte timers søvn.'), V(true, 'En cykeltur til skole er god bevægelse.'), V(false, 'Kun sport i en klub er godt for kroppen.'), V(false, 'Man kan springe søvnen over, når man har spist godt.'));

/* 4 Jorden og solsystemet */
add('G3-394',
  Q('Hvilken planet er tættest på Solen?', 'Merkur | Jorden | Neptun'),
  Q('Hvilken planet er længst væk fra Solen?', 'Neptun | Mars | Venus'),
  V(true, 'Mars kommer lige efter Jorden, når man tæller fra Solen.'), V(true, 'Der er otte planeter i vores solsystem.'), V(false, 'Månen er den fjerde planet fra Solen.'), V(false, 'Jorden er den planet, der er tættest på Solen.'));
add('G3-395',
  Q('Hvad er Jupiter?', 'en kæmpeplanet | en stjerne | en lille stenplanet'),
  Q('Hvilken planet er mindst?', 'Merkur | Jorden | Saturn'),
  V(true, 'Solen er en stjerne.'), V(true, 'Saturn er meget større end Jorden.'), V(false, 'Venus er en kæmpeplanet.'), V(false, 'Alle planeter er lige store.'));
add('G3-916',
  Q('Hvor længe er Jorden om at dreje én gang rundt om sig selv?', 'et døgn | en måned | et år'),
  Q('Hvad sker der, mens Jorden når én gang rundt om Solen?', 'Der går et år. | Der går et døgn. | Månen forsvinder.'),
  Q('Hvad bevæger Månen sig rundt om?', 'Jorden | Mars | Nordpolen'),
  Q('Hvorfor kan en model på et bord snyde?', 'Afstandene passer ikke. | Solen er varm. | Den kan ikke drejes.'),
  V(true, 'Når det er dag i Danmark, er det nat et andet sted på Jorden.'), V(true, 'Der går omkring fire uger fra fuldmåne til fuldmåne.'), V(false, 'Solen bevæger sig rundt om Jorden på en dag.'), V(false, 'Månen er større end Jorden.'));
add('G3-082',
  Q('Hvornår er dagen kortest i Danmark?', 'i december | i april | i august'),
  Q('Hvornår er dag og nat næsten lige lange i Danmark?', 'i marts | i juni | i december'),
  Q('Hvorfor har vi årstider?', 'fordi Jordens akse hælder | fordi Solen bliver slukket lidt | fordi skyerne flytter sig'),
  Q('I hvilken måned hælder vores halvdel af Jorden væk fra Solen?', 'december | juni | juli'),
  V(true, 'I juni er dagene lange i Danmark.'), V(true, 'Mens Jorden er én gang rundt om Solen, når vi alle fire årstider.'), V(false, 'Det er vinter i Danmark, fordi Solen er længere væk end om sommeren.'), V(false, 'Dagen er lige lang hele året i Danmark.'));
add('G3-220',
  Q('Hvem var den første dansker i rummet?', 'Andreas Mogensen | Jurij Gagarin | Valentina Teresjkova'),
  Q('Hvad gjorde Jurij Gagarin som det første menneske?', 'fløj ud i rummet | gik på Månen | landede på Mars'),
  V(true, 'En satellit var i rummet, før der kom mennesker derop.'), V(true, 'Mennesker har gået på Månen.'), V(false, 'Mennesker har boet på Mars.'), V(false, 'Den Internationale Rumstation blev bygget, før nogen havde været i rummet.'));

/* 5 Vandet og vejret */
add('G3-385',
  Q('Hvad hedder det, når vand falder ned fra skyerne?', 'nedbør | fordampning | grundvand'),
  Q('Hvad gør solen ved vandet i havet?', 'får det til at fordampe | får det til at fryse | får det til at synke'),
  Q('Hvad skal der ske med dampen, før der kommer en sky?', 'Den skal blive til dråber. | Den skal falde ned på jorden. | Den skal blive salt.'),
  Q('Hvor samler regnvandet sig, når det er faldet?', 'i søer og åer | i skyerne | i Solen'),
  V(true, 'Sne og hagl er også nedbør.'), V(true, 'Det samme vand har været brugt mange gange på Jorden.'), V(false, 'Vandets kredsløb stopper om natten.'), V(false, 'Når en pyt er væk, findes vandet ikke mere.'));
add('G3-067',
  Q('Hvor kommer det meste drikkevand i Danmark fra?', 'fra vandet nede i jorden | fra havet | fra søer i udlandet'),
  Q('Hvad laver et renseanlæg?', 'renser det brugte vand | pumper drikkevand op | laver regn'),
  Q('Hvad løber vandet gennem på vandværket?', 'sand | mel | olie'),
  Q('Hvem undersøger, om vandet i hanen er rent?', 'vandværket | postbuddet | bageren'),
  V(true, 'Det tager mange år for regn at blive til grundvand.'), V(true, 'Gift på en mark kan ende i grundvandet.'), V(false, 'Vandværket ligger i skyerne.'), V(false, 'Vandet fra hanen i Danmark er havvand.'));
add('G3-886',
  Q('Hvad må man skylle ud?', 'toiletpapir | en vatpind | en klud'),
  Q('Hvor skal en flad pakke med gamle piller hen?', 'til apoteket | i toilettet | i spanden til pap'),
  V(true, 'Fedt fra panden bliver hårdt i rørene.'), V(true, 'En vådserviet hører til i skraldespanden.'), V(false, 'Rester af maling kan godt hældes i vasken.'), V(false, 'Det, man skyller ud, forsvinder helt.'));
add('G3-864',
  Q('Hvor skal termometeret hænge?', 'i skyggen | i solen | under en pude'),
  Q('Mandag er der 6 grader, og tirsdag er der 11 grader. Hvor meget varmere er tirsdag?', '5 grader | 6 grader | 17 grader'),
  V(true, 'I et søjlediagram er den højeste søjle det største tal.'), V(true, 'Regn kan måles i millimeter.'), V(false, 'Man kan se på et termometer, hvor meget det har regnet.'), V(false, 'Vinden måles med en lineal.'));
add('G3-904',
  Q('Hvem har mest brug for at vide, hvor meget det blæser i morgen?', 'en fisker | en frisør | en tandlæge'),
  Q('Vejrudsigten siger 15 meter pr. sekund. Hvad handler tallet om?', 'vinden | regnen | varmen'),
  V(true, 'En vejrudsigt kan tage fejl.'), V(true, 'DMI sender et varsel, når vejret kan blive farligt.'), V(false, 'Vejrudsigten bestemmer, hvordan vejret bliver.'), V(false, 'En landmand har aldrig brug for at kende vejret.'));
add('G3-166',
  Q('Hvilken sætning handler om klima?', 'I Danmark er vintrene milde. | Det haglede hele dagen i går. | I dag regner det i Aarhus.'),
  Q('Hvilken sætning handler om vejr?', 'Det blæser i eftermiddag. | I Spanien er somrene tørre. | På Nordpolen er der koldt hele året.'),
  V(true, 'Man skal se på mange år, når man vil kende klimaet.'), V(true, 'Kul og olie, der bliver brændt af, gør klimaet varmere.'), V(false, 'En enkelt kold dag viser, at klimaet ikke bliver varmere.'), V(false, 'Vejr og klima er to ord for det samme.'));

/* 6 Strøm, energi og magneter */
add('G3-723',
  Q('Hvad gør en kontakt?', 'åbner og lukker kredsløbet | laver ny strøm til pæren | køler ledningen'),
  Q('Hvad skal ledningen være af indeni?', 'kobber | gummi | træ'),
  Q('Du sætter en ting ind i kredsløbet, og pæren lyser. Hvilken ting kan det være?', 'en skruenøgle | en blyant af plast | et stykke garn'),
  Q('En ledning er gået løs fra batteriet. Hvad sker der?', 'Pæren går ud. | Pæren lyser stærkere. | Pæren skifter farve.'),
  V(true, 'Et batteri har to poler.'), V(true, 'Plast om en ledning holder strømmen inde.'), V(false, 'Pæren lyser, selv om der er et hul i kredsløbet.'), V(false, 'Glas leder strøm bedre end jern.'));
add('G3-724',
  Q('Din bold er trillet ind bag et hegn med et gult skilt med et lyn. Hvad gør du?', 'henter en voksen | kravler over hegnet | stikker en gren ind'),
  Q('Du har våde hænder, og stikket til lampen er gået ud. Hvad gør du?', 'tørrer hænderne først | sætter det hurtigt i | holder på metallet'),
  V(true, 'Strømmen i en stikkontakt kan slå et menneske ihjel.'), V(true, 'Man skal sige det til en voksen, når en ledning er revnet.'), V(false, 'Det er i orden at have en ledning med strøm i badekarret.'), V(false, 'Et lille batteri til en legetøjslygte er lige så farligt som stikkontakten.'));
add('G3-725',
  Q('Hvilken energi slipper ikke op?', 'vind | olie | gas'),
  Q('Hvilken energi kan kun bruges én gang?', 'kul | sollys | bølger'),
  Q('Hvad kan man lave biogas af?', 'gylle og madaffald | sten og sand fra havet | glas og jern'),
  Q('Hvad er dannet for mange millioner år siden?', 'olie | biogas | vind'),
  V(true, 'Solceller laver strøm af lys.'), V(true, 'Der kommer CO₂ i luften, når man brænder kul.'), V(false, 'Når det er vindstille, laver vindmøllerne mest strøm.'), V(false, 'Al strøm i Danmark kommer fra kul.'));
add('G3-089',
  Q('Hvilken del af vindmøllen laver strømmen?', 'generatoren | vingerne | tårnet'),
  Q('Hvor får en ko sin energi fra?', 'fra græsset | fra kablet | fra malkemaskinen'),
  V(true, 'Energi kan skifte form.'), V(true, 'Græs bruger energi fra Solen til at vokse.'), V(false, 'Energien bliver væk, når lampen lyser.'), V(false, 'Vinden begynder inde i vindmøllen.'));
add('G3-722',
  Q('To magneter skubber hinanden væk. Hvilke poler vender mod hinanden?', 'nordpol og nordpol | nordpol og sydpol'),
  Q('To magneter hopper sammen. Hvilke poler vender mod hinanden?', 'nordpol og sydpol | sydpol og sydpol'),
  V(true, 'Et kompas virker, fordi nålen er en magnet.'), V(true, 'En magnet kan holde et stykke papir fast på et køleskab.'), V(false, 'En magnet mister den ene pol, når den bliver delt.'), V(false, 'En magnet trækker i alt, der er lavet af plast.'));
add('G3-222',
  Q('Lyset på gangen tænder, når nogen går forbi. Hvad mærker sensoren?', 'bevægelse | røg | vand'),
  Q('Gadelampen tænder om aftenen. Hvad mærker sensoren?', 'at det bliver mørkt | at det bliver varmt | at der er lyd'),
  V(true, 'Et program er skrevet af mennesker.'), V(true, 'En maskine følger trinene i programmet i den rækkefølge, de står.'), V(false, 'En robot, der gør noget forkert, er i dårligt humør.'), V(false, 'En vaskemaskine bestemmer selv, om den har lyst til at vaske.'));

/* 7 Fra idé til produkt */
add('G3-421',
  Q('Et ark papir skal bære en bog. Hvad gør du?', 'ruller det til et rør | gør det vådt med en svamp | river det i to'),
  Q('Hvorfor er der bølger inde i pap?', 'De gør det stivt. | De gør det tungt. | De gør det blødt.'),
  V(true, 'En foldet bro af papir kan bære mere end en flad.'), V(true, 'Et rør af metal er stærkt, selv om det er hult.'), V(false, 'Papir bliver svagere af at blive foldet som en harmonika.'), V(false, 'Man kan se, hvor stærk en bro er, uden at prøve den.'));
add('G3-209',
  Q('Tænk på en kaffemaskine. Hvad er »ind«?', 'vand og bønner | en varm kop at drikke | lyden af maskinen'),
  Q('Tænk på en printer. Hvad er »ud«?', 'papir med skrift på | hvidt papir | en patron med blæk'),
  V(true, 'Behandling er det, der sker inde i maskinen.'), V(true, 'Man får sin pant tilbage, når flasken er taget imod.'), V(false, 'I flaskeautomaten kommer bonen ud, før flasken er lagt i.'), V(false, 'Et system har kun én del.'));
add('G3-202',
  Q('Hvad kommer lige efter, at bomulden er plukket?', 'Den bliver spundet til garn. | Trøjen bliver syet. | Trøjen bliver solgt.'),
  Q('Din trøje er hel, men for lille. Hvad er bedst for naturen?', 'at give den videre | at smide den ud | at købe to nye'),
  V(true, 'Der bliver brugt meget vand, når bomuld skal vokse.'), V(true, 'Slidt tøj skal sorteres som tekstil.'), V(false, 'Bomuld kommer fra et får.'), V(false, 'En ny trøje vokser færdig på en busk.'));
add('G3-227',
  Q('Hvad er madspild?', 'en god bolle i skraldespanden | en bananskræl i bioaffaldet | en æggeskal'),
  Q('Hvad er ikke madspild?', 'et brugt kaffefilter med grums | en halv pakke frisk ost | et spiseligt æble'),
  Q('Mandag blev der smidt 400 gram ud og tirsdag 150 gram. Hvor meget mindre var det tirsdag?', '250 gram | 350 gram | 550 gram'),
  Q('Hvad hjælper mod madspild?', 'at gemme rester | at tage en stor portion hver gang | at købe alt, der er på tilbud'),
  V(true, 'Mad med »bedst før« i går kan godt være fin at spise.'), V(true, 'Man kan veje madspild på en køkkenvægt.'), V(false, '»Sidste anvendelsesdato« er bare for pynt.'), V(false, 'Man kan kun undgå madspild ved at spise, til man får ondt i maven.'));

/* 8 Danmark på kortet */
add('G3-729',
  Q('På et kort er 1 centimeter det samme som 1 kilometer. Der er 4 centimeter til skolen. Hvor langt er det?', '4 kilometer | 1 kilometer | 40 kilometer'),
  Q('På et kort er 1 centimeter det samme som 2 kilometer. Der er 3 centimeter til søen. Hvor langt er det?', '6 kilometer | 3 kilometer | 5 kilometer'),
  V(true, 'Et kort viser stedet set oppefra.'), V(true, 'Signaturer er små tegn, der forklarer, hvad der er på et sted.'), V(false, 'På et kort er alt lige så stort som i virkeligheden.'), V(false, 'Et gammelt kort viser altid alle nye veje.'));
add('G3-042',
  Q('Hvad har vinden lavet?', 'en klit | en fjord | en klint'),
  Q('Hvad vokser der mest af på en hede?', 'lyng | bøgetræer | hvede'),
  Q('Hvad er en fjord?', 'en arm af havet ind i landet | et højt bjerg med sne på toppen | en stor bunke sand'),
  Q('Hvad er Møns Klint lavet af?', 'kridt | granit | sand'),
  V(true, 'Marsken er flad og ligger lavt.'), V(true, 'På Bornholm kan man se klipper.'), V(false, 'Danmarks højeste punkt er over tusind meter højt.'), V(false, 'En klit ligger stille i hundrede år, når det blæser.'));
add('G3-240',
  Q('Hvor bor de fleste mennesker i Danmark?', 'i byer | på heden | på små øer'),
  Q('Hvorfor ligger mange gamle byer ved vand?', 'Man kunne sejle med varer. | Man ville gerne bade. | Der var for varmt inde i landet.'),
  V(true, 'Aarhus er en større by end Esbjerg.'), V(true, 'Der bor omkring 6 millioner mennesker i Danmark.'), V(false, 'København er den mindste af Danmarks store byer.'), V(false, 'Der bor lige mange mennesker overalt i Danmark.'));
add('G3-071',
  Q('Hvem står for sygehusene?', 'regionen | kommunen | politiet'),
  Q('Hvad står kommunen for?', 'biblioteket i byen | sygehusene | kongens slot'),
  V(true, 'Danmark er delt i kommuner.'), V(true, 'En region er større end en kommune.'), V(false, 'Hver kommune har sin egen konge.'), V(false, 'Der er lige så mange regioner som kommuner i Danmark.'));
add('G3-396',
  Q('Hvilket hav ligger mellem Europa og Nordamerika?', 'Atlanterhavet | Det Indiske Ocean | Det Sydlige Ishav'),
  Q('Hvilken verdensdel ligger lige syd for Europa?', 'Afrika | Nordamerika | Antarktis'),
  V(true, 'Stillehavet er et verdenshav.'), V(true, 'Asien er en stor verdensdel.'), V(false, 'Sydamerika er et hav.'), V(false, 'Antarktis er den varmeste verdensdel.'));

/* 9 Blomster, kartofler og korn */
add('G3-127',
  Q('Hvad kommer først ud af et bønnefrø?', 'roden | bladene | blomsten'),
  Q('En bønne har stået i et mørkt skab i to uger. Hvordan ser den ud?', 'lang og bleg | kort og mørkegrøn | fuld af blomster'),
  V(true, 'Et frø skal have vand for at spire.'), V(true, 'Man måler planten fra jorden og op til toppen.'), V(false, 'En bønne vokser præcis lige meget hver eneste uge.'), V(false, 'Planter behøver ikke lys, når de har blade.'));
add('G3-869',
  Q('Hvor på planten sidder de nye kartofler?', 'nede i jorden | oppe mellem bladene | inde i blomsten'),
  Q('Hvad lægger landmanden i jorden om foråret for at få kartofler?', 'en kartoffel | et blad | en blomst'),
  Q('En kartoffel har ligget i solen og er blevet grøn. Hvad gør du?', 'lader være med at spise den | spiser den rå | gemmer den til i morgen'),
  Q('Hvor kom kartoffelplanten fra?', 'Sydamerika | Norge | Nordpolen'),
  V(true, 'En kartoffel kan få spirer i en mørk pose.'), V(true, 'Børn hjalp før i tiden med at tage kartofler op om efteråret.'), V(false, 'Danskerne spiste kartofler i stenalderen.'), V(false, 'De grønne blade på en kartoffelplante er god salat.'));
add('G3-392',
  Q('Hvilken del af blomsten strejfer bien, så pelsen bliver gul?', 'støvdrageren | bægerbladet | roden'),
  Q('Hvilken del af blomsten lokker med farver?', 'kronbladene | roden | stænglen'),
  V(true, 'Bægerbladene sad uden om blomsten, da den var en knop.'), V(true, 'En bi flytter støv fra blomst til blomst.'), V(false, 'Alle blomster har fem kronblade.'), V(false, 'Roden er en del af blomsten.'));
add('G3-213',
  Q('Hvad gør en bestemmelsesnøgle?', 'stiller ét spørgsmål ad gangen | låser døren til drivhuset | fortæller, hvad planten koster'),
  Q('Du vil bestemme en plante. Hvad ser du på?', 'bladenes form | hvor sød den er | hvor mange biler der kører forbi'),
  V(true, 'To gule blomster kan være to forskellige arter.'), V(true, 'Kløver har blade, der er delt i tre.'), V(false, 'Man skal svare på alle spørgsmål i nøglen med ja.'), V(false, 'Man må gerne plukke alt, hvad man finder, for at være sikker.'));
add('G3-393',
  Q('Hvad er en puppe?', 'tiden mellem larve og sommerfugl | sommerfuglens første æg | et hus, den bygger af blade'),
  Q('Hvordan ånder en lille haletudse?', 'med gæller | med vinger | gennem benene'),
  V(true, 'Både frøen og sommerfuglen begynder som æg.'), V(true, 'Haletudsen får ben, før den går på land.'), V(false, 'En sommerfugl vokser sig større hver uge.'), V(false, 'En nyklækket larve har store vinger.'));
add('G3-716',
  Q('Hvor bliver kornet til mel?', 'på møllen | på marken | i ovnen'),
  Q('Hvad får dejen til at hæve?', 'surdej eller gær | salt og sukker | helt koldt vand'),
  V(true, 'Rugbrød bliver lavet af rug.'), V(true, 'Kornet skal være modent, før det bliver høstet.'), V(false, 'Fuldkorn betyder, at kun det hvide er med.'), V(false, 'Mejetærskeren bager brød på marken.'));

/* 10 Havet og de vilde dyr */
add('G3-066',
  Q('Hvad hedder det, når havet trækker sig tilbage fra stranden ved Vadehavet?', 'ebbe | flod | bølge'),
  Q('Hvad sker der, når det er flod ved Vadehavet?', 'Vandet stiger. | Vandet løber væk. | Vandet fryser.'),
  Q('Hvad trækker mest i havet, så der bliver tidevand?', 'Månen | vinden | fiskene'),
  Q('I er på tur på bunden af Vadehavet. Hvornår skal I gå ind igen?', 'i god tid, før vandet kommer | når I får våde fødder | når det er blevet mørkt'),
  V(true, 'Fugle finder mad på den våde bund, når vandet er væk.'), V(true, 'Man går kun ud på bunden af Vadehavet med en voksen, der kender tiderne.'), V(false, 'Vandet i Vadehavet forsvinder én gang om året.'), V(false, 'Vandet står lige højt hele dagen ved Vadehavet.'));
add('G3-225',
  Q('Hvor gemmer små fisk sig nær kysten?', 'i ålegræsset | i mågens rede | oven på en sten'),
  Q('Hvad er et marsvin i havet?', 'en lille hval | en stor fisk | en slags krabbe'),
  V(true, 'Små alger er mad for mange dyr i havet.'), V(true, 'Vandet i Østersøen er mindre salt end i Vesterhavet.'), V(false, 'En sæl ånder med gæller.'), V(false, 'Der lever ingen dyr på sten, der er dækket af vand.'));
add('G3-600',
  Q('Hvad er en forstening?', 'spor af liv fra længe siden | en sten, nogen har malet | en helt ny skal'),
  Q('Hvor er der mange forsteninger i Danmark?', 'i kridtet på Møn | på en fodboldbane | i en rugmark'),
  V(true, 'Danekræ skal afleveres til et museum.'), V(true, 'Et aftryk af et blad kan være en forstening.'), V(false, 'En forstening kan blive levende, når den bliver våd.'), V(false, 'Der levede mennesker sammen med dyrene i kridthavet.'));
add('G3-022',
  Q('Hvem har hjulpet bæveren tilbage til Danmark?', 'mennesker, der satte den ud | havørne, der bar den | ingen, den gemte sig bare'),
  Q('Hvordan kom havørnen tilbage til Danmark?', 'Den fløj selv hertil. | Den kom i bur med tog. | Den svømmede over havet.'),
  V(true, 'En art kan forsvinde, når den bliver jaget for meget.'), V(true, 'Bæveren kan lave små søer med sine dæmninger.'), V(false, 'Der har altid været lige mange havørne i Danmark.'), V(false, 'Man hjælper havørnen ved at besøge reden, mens den har unger.'));
add('G3-928',
  Q('Hvad har hunden fra ulven?', 'en god næse | et hus med tag | lysten til at spille bold'),
  Q('Hvilket dyr er i familie med hunden?', 'ulven | katten | bjørnen'),
  V(true, 'Der lever ulve i Jylland i dag.'), V(true, 'Folk er uenige om, hvor mange vilde rovdyr der skal være i Danmark.'), V(false, 'Ulve jager altid mennesker, når de møder dem.'), V(false, 'De første hunde kom fra rummet.'));
add('G3-085',
  Q('Hvad har høns brug for at gøre?', 'skrabe i jorden | svømme langt | gå tur i snor'),
  Q('Hvad har grise brug for at gøre?', 'rode med trynen | sidde på en pind | flyve en tur'),
  V(true, 'Et dyr, der har ondt, skal have hjælp.'), V(true, 'Flere hjerter på mærket betyder, at dyret har haft det bedre.'), V(false, 'Dyr hos mennesker kan nøjes med mad og vand.'), V(false, 'En hund har det godt, når den er alene hele døgnet.'));

/* the parts the teacher watches (rubrics/da.json) */
const WRITE = {
  'G3-400': [{ id: 'papir', prompt: 'Vi vil vide, hvilket papir der suger mest vand: køkkenrulle eller tegnepapir. Læg en plan for forsøget. Vis den, og fortæl.' }, { id: 'sukker', prompt: 'Vi vil vide, hvor en sukkerknald bliver opløst hurtigst: i koldt eller i lunkent vand. Læg en plan for forsøget. Vis den, og fortæl.' }],
  'G3-123': [{ id: 'boeje', prompt: 'Vis med armen af pap, hvordan armen bliver bøjet. Fortæl, hvad musklerne gør.' }, { id: 'straekke', prompt: 'Vis med armen af pap, hvordan armen bliver strakt. Fortæl, hvad musklerne gør.' }],
  'G3-027': [{ id: 'bro', prompt: 'Lav en bro af papir, der kan bære ti mønter. Prøv den, lav én ting om, og fortæl.' }, { id: 'taarn', prompt: 'Lav et tårn af papir, der kan bære en lille bog. Prøv det, lav én ting om, og fortæl.' }],
  'G3-432': [{ id: 'nord', prompt: 'Brug kompasset. Gå fem skridt mod nord og tre skridt mod øst. Fortæl, hvordan du finder retningen.' }, { id: 'syd', prompt: 'Brug kompasset. Gå fem skridt mod syd og tre skridt mod vest. Fortæl, hvordan du finder retningen.' }],
  'G2-048': [{ id: 'gang', prompt: 'Vi leger, at din makker ligger på gangen. Han svarer ikke, men trækker vejret. Vis, hvad du gør, og sig det højt.' }, { id: 'hal', prompt: 'Vi leger, at din makker ligger i hallen. Han svarer ikke, men trækker vejret. Vis, hvad du gør, og sig det højt.' }],
  'G3-789': [{ id: 'pladser', prompt: 'Sagen: Skal man selv vælge sin plads i klassen? Lyt til en, der mener noget andet end dig. Sig hans bedste grund, og find en aftale sammen.' }, { id: 'musik', prompt: 'Sagen: Skal der være musik i frikvarteret? Lyt til en, der mener noget andet end dig. Sig hans bedste grund, og find en aftale sammen.' }],
  'G3-010': [{ id: 'gade', prompt: 'Se på billedet af en gade i gamle dage. Fortæl, hvad du ser, og hvad du kun gætter. Stil ét spørgsmål til billedet.' }, { id: 'skole', prompt: 'Se på billedet af en skole i gamle dage. Fortæl, hvad du ser, og hvad du kun gætter. Stil ét spørgsmål til billedet.' }],
};
Object.assign(T, require('./_da-units-world-3-checks-data-sam.js')({ V, P, Q }));
/** new questions on 2. klasse for the beginning of 3. klasse */
const START = require('./_da-units-world-3-checks-data-start.js')({ V, P, Q });
module.exports = { T, START, WRITE };

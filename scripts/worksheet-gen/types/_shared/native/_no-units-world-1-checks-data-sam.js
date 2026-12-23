/** _no-units-world-1-checks-data-sam.js: the questions of the kartlegginger samfunnsfag, KRLE and trafikk, 1. trinn (see _no-units-world-1-checks-data.js). No question asks what a child believes or how its own family lives. */
'use strict';
module.exports = ({ V, P, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };

/* 1 Klassen vår: regler og vennskap */
add('K-712',
  P('Du vil si noe i timen. Hva gjør du?', 'c:handupp=(rekker opp hånda) | 6:parlenttous=(snakker i munnen på de andre) | k:kastar=(kaster noe)'),
  P('Hvem rydder etter seg?', '6:debarrasse=(han setter bort tallerkenen) | 6:feutresparterre=(han går fra fargene på gulvet)'),
  P('Hvem venter på tur?', 'k:b6=(barnet ved huska) | 6:parlenttous=(de som snakker i munnen på hverandre) | k:knuffar=(barnet som dytter)'),
  P('Hvordan går vi i gangen?', '6:couloir=(rolig) | 6:couloircourt=(vi løper)'),
  V(true, 'Klassereglene gjelder for de voksne også.'), V(true, 'Vi lager regler så alle skal ha det godt.'), V(false, 'Den som er størst, får gå først i køen.'), V(false, 'Vi kan løpe i gangen når vi har det travelt.'));
add('G1-653',
  P('Hvor må vi dusje først?', '!svommehall=(i svømmehallen) | P:bibliotek=(på biblioteket) | c:skog=(i skogen)'),
  P('Hvor bruker vi belte?', 'vehicles/bus=(i bussen) | P:bibliotek=(på biblioteket) | c:skog=(i skogen)'),
  P('Hvor skal vi hviske?', 'P:bibliotek=(på biblioteket) | c:skog=(i skogen) | k:fotboll=(på fotballbanen)'),
  P('Hvor må vi se til begge sider før vi går?', '!kryssfelt=(ved gangfeltet) | P:bibliotek=(på biblioteket) | !svommehall=(i svømmehallen)'),
  V(true, 'Vi tar med søpla hjem fra skogen.'), V(true, 'Det kan være ulike regler på ulike steder.'), V(false, 'I svømmehallen er det trygt å løpe.'), V(false, 'I bussen kan vi stå på setene.'));
add('G1-836',
  P('En i klassen har falt. Hva gjør du?', 'k:hjalpupp=(hjelper) | k:skrattar=(ler) | k:knuffar=(dytter)'),
  P('Du ser en som ikke har noen å leke med. Hva gjør du?', 'k:bjuder=(sier: Bli med!) | k:skrattar=(ler)'),
  P('Du vil være med i leken. Hva gjør du?', 'k:fraga=(spør om du kan være med) | k:river=(ødelegger det de bygger) | k:knuffar=(dytter dem)'),
  P('Dere har bare én eske med fargeblyanter. Hva kan dere gjøre?', 'k:delar=(dele) | 6:sol-tire=(dra i esken)'),
  V(true, 'Når vi har gjort noe dumt, kan vi si unnskyld.'), V(true, 'Venner kan bli uvenner og bli venner igjen.'), V(false, 'Den som roper høyest i en krangel, har rett.'), V(false, 'Vi kan være ekle mot dem som ikke er vennene våre.'));
add('G1-837',
  P('Det er mye bråk. Hva hjelper mot bråket?', 'w:horselkapor=(hørselvern) | o:lupp=(lupe) | toys/ball=(ball)'),
  P('Bokstavene er så små. Hva hjelper oss å se dem?', 'o:lupp=(lupe) | w:horselkapor=(hørselvern) | !triangel=(triangel)'),
  P('Teksten er lang. Hva kan lese den høyt for deg?', 'w:ljudbok=(lydbok) | o:lupp=(lupe) | toys/ball=(ball)'),
  P('Du har sittet lenge, og beina vil løpe. Hva kan hjelpe?', '!pauselop=(en liten pause ute) | !langtekst=(en lang tekst til)'),
  V(true, 'En pause kan hjelpe når kroppen er urolig.'), V(true, 'Å spørre om hjelp er en god måte å lære på.'), V(false, 'Barna i klassen lærer på den samme måten.'), V(false, 'Det er juks å bruke lydbok.'));
add('G1-838',
  P('Hva er lek?', 'k:b5=(de leker på huska sammen) | k:skrattar=(de ler av én hver dag)'),
  P('Hva må stoppe?', 'k:knuffar=(én dytter en annen hver dag) | k:bygger=(de bygger sammen) | c:hoppa=(de hopper og har det gøy)'),
  P('Noen plager deg hver dag. Hva kan du gjøre?', 'k:berattar=(si fra til en voksen) | k:knuffar=(dytte tilbake) | k:ensam=(holde det for meg selv)'),
  P('Hvem leker fint sammen?', 'k:bygger=(de bygger sammen) | k:ensam=(én får aldri være med)'),
  V(true, 'Når noen sier stopp, slutter vi.'), V(true, 'De voksne på skolen skal hjelpe når noen blir mobbet.'), V(false, 'Det er sladring å si fra om mobbing.'), V(false, 'Den som blir mobbet, har skylden selv.'));
add('G1-773',
  P('Hver strek er én stemme. Hva vant?', 'k:fotboll=(fotball) | P:sjunger=(synge) | P:malarbord=(male)', 'st:fotball.6,synge.4,male.3'),
  P('Hver strek er én stemme. Hva fikk færrest stemmer?', 'k:bygger=(bygge) | c:skog=(tur i skogen) | P:malarbord=(male)', 'st:tur.7,male.5,bygge.2'),
  V(true, 'Alle i klassen kan komme med et forslag.'), V(true, 'I en avstemning får hver elev like mange stemmer.'), V(false, 'Bare læreren kan stemme.'), V(false, 'Når ditt forslag taper, får du stemme en gang til.'));

/* 2 Trygg på skoleveien */
add('G1-767',
  P('Hvor er det tryggest å krysse?', '!kryssfelt=(i gangfeltet) | !krysssving=(i en sving) | !kryssbiler=(mellom parkerte biler)'),
  P('Hvilken vei over er trygg?', '!kryssbru=(gangbrua) | !krysstog=(over togskinnene) | !krysssving=(i svingen)'),
  P('Du er kommet til gangfeltet. Hva gjør du før du går?', 'k:st2=(ser til begge sider) | k:st4=(går med en gang)'),
  P('Når kan du gå?', '6:tv-passagevert=(når mannen er grønn) | 6:tv-telephone=(mens jeg ser på mobilen)'),
  V(true, 'Vi stopper alltid før vi krysser veien.'), V(true, 'Vi ser etter biler også når mannen er grønn.'), V(false, 'En bil står stille med en gang føreren bremser.'), V(false, 'Når jeg har sett bilen, har føreren også sett meg.'));
add('G1-384',
  P('Hvilket skilt viser hvor vi kan gå over veien?', 'sk:gangfelt=(gangfelt) | sk:stopp=(stopp) | sk:sykkel=(sykkelvei)'),
  P('Hvilket skilt betyr at bilene må stoppe helt?', 'sk:stopp=(stopp) | sk:gangfelt=(gangfelt) | sk:barn=(barn)'),
  P('Hvilket skilt sier til bilføreren at det kan være barn ved veien?', 'sk:barn=(barn) | sk:sykkel=(sykkelvei) | sk:stopp=(stopp)'),
  P('Hvilket skilt viser hvor det er sykkelvei?', 'sk:sykkel=(sykkelvei) | sk:barn=(barn) | sk:gangfelt=(gangfelt)'),
  V(true, 'Et skilt kan varsle om trafikklys lenger fram.'), V(true, 'Skiltet med to barn varsler dem som kjører.'), V(false, 'Skiltene er satt opp til pynt.'), V(false, 'På skiltet for sykkelvei er det en bil.'));
add('G1-950',
  P('Hvem hjelper når det brenner?', 'su/brannbil=(brannvesenet, 110) | !politibil=(politiet, 112) | su/ambulans-norden=(ambulansen, 113)'),
  P('Noen ligger på bakken og våkner ikke. Hvem ringer vi?', 'su/ambulans-norden=(ambulansen, 113) | su/brannbil=(brannvesenet, 110) | !politibil=(politiet, 112)'),
  P('En tyv bryter seg inn i et hus. Hvem ringer vi?', '!politibil=(politiet, 112) | su/ambulans-norden=(ambulansen, 113) | su/brannbil=(brannvesenet, 110)'),
  P('Når ringer vi et nødnummer?', '!huset_brenner=(det brenner i et hus) | !votteborte=(en vott er borte) | 6:laitrenverse=(melka er sølt)'),
  V(true, 'I telefonen sier vi hvor vi er.'), V(true, 'Barn kan ringe et nødnummer når noen er i fare.'), V(false, 'Det er greit å ringe et nødnummer for å tulle.'), V(false, 'Vi ringer 110 når noen er syke.'));
add('G1-758',
  P('Hvem er lettest å se i mørket?', 'su/barn-vast=(barnet med refleksvest) | su/barn-morkt=(barnet i mørke klær)'),
  P('Hva tar vi på når vi skal ut i mørket?', 'o:reflexvast=(refleksvest) | accessories/sunglasses=(solbriller) | w:keps=(caps)'),
  P('Hvor virker refleksen best?', 'rf:lav=(den henger lavt, utenpå) | rf:lomme=(den ligger i lomma)'),
  P('Hva får refleksen til å skinne?', 'vehicles/car=(lyset fra bilen) | w:regnbage=(regnbuen) | o:stjarnor=(stjernene)'),
  V(true, 'Voksne trenger også refleks.'), V(true, 'Vi bruker refleks også på grå dager om høsten.'), V(false, 'Bilføreren ser mørke klær godt når det er mørkt.'), V(false, 'I en rød jakke uten refleks blir vi sett langt unna i mørket.'));

/* 3 Undre seg og velge */
add('G1-654',
  P('Hva er hjelpsomt?', 'k:hjalpupp=(hjelpe en som har falt) | 6:sol-cache=(gjemme ballen for noen) | k:river=(ødelegge det andre bygger)'),
  P('Du finner en lommebok. Hva er ærlig?', '!lommebokgi=(gi den tilbake) | 6:couloircourt=(løpe bort)'),
  P('To barn har bare én huske. Hva er rettferdig?', 'k:b6=(bytte på) | k:knuffar=(dytte den andre vekk) | k:b1=(krangle om den)'),
  P('En venn er lei seg. Hva er hjelpsomt?', 'k:trostar=(trøste) | k:skrattar=(le) | k:ensam=(gå fra vennen)'),
  V(true, 'Den som er ærlig, forteller sannheten.'), V(true, 'Noen ganger trenger én mer hjelp enn en annen.'), V(false, 'Den som er ærlig, skylder på en annen.'), V(false, 'Det er rettferdig at den største får mest.'));
add('G1-979',
  P('Du har knust en vase, og ingen så det. Hva er rett å gjøre?', 'k:berattar=(si fra) | 6:couloircourt=(løpe bort)'),
  P('En i klassen får ikke være med i leken. Hva er rett å gjøre?', 'k:bjuder=(be den med) | k:ensam=(la den stå alene)'),
  V(true, 'Det kan finnes flere gode løsninger på et problem.'), V(true, 'Vi kan gjøre noe godt igjen når vi har gjort feil.'), V(false, 'Det er greit å lyve for å slippe kjeft.'), V(false, 'Når leken er i gang, er det greit å stenge noen ute.'));
add('G1-980',
  P('Hvilket bilde hører til fortellingen om Brahma?', '!lotus=(lotusblomsten) | !smell=(det store smellet)'),
  P('Hvilket bilde viser det forskerne forteller?', '!smell=(det store smellet) | !lotus=(lotusblomsten)'),
  V(true, 'Mennesker har i alle tider undret seg over hvordan verden ble til.'), V(true, 'I flere religioner forteller de at Gud skapte verden.'), V(false, 'Alle i verden har samme fortelling om hvordan jorda ble til.'), V(false, 'Forskerne var der og så da verden ble til.'));

/* 4 Høytider og tradisjoner */
add('G1-766',
  P('Hvilken høytid feirer muslimer etter fastemåneden?', 'c:idfest=(id) | su/diya=(divali) | su/chanukkia=(hanukka)'),
  P('Hvilken høytid feirer jøder med lys i åtte dager?', 'su/chanukkia=(hanukka) | c:idfest=(id) | su/jul-stall=(jul)'),
  P('Hvilken høytid feirer hinduer med mange lys?', 'su/diya=(divali) | su/jul-stall=(jul) | !barnetog=(17. mai)'),
  P('Når feirer kristne at Jesus ble født?', 'su/jul-stall=(i jula) | !vesak=(til vesak) | !barnetog=(17. mai)'),
  V(true, 'Id kommer på ulike datoer fra år til år.'), V(true, 'Nyttårsaften er ikke en religiøs høytid.'), V(false, 'Hinduer og jøder feirer de samme høytidene.'), V(false, '17. mai er en høytid i en religion.'));
add('G1-775',
  P('Hva tenner mange når de venter på jul?', '!adventslys=(adventslys) | su/geburtstagstorte=(bursdagslys) | o:ficklampa=(lommelykt)'),
  P('Hva spiser mange på luciadagen?', 'su/lussekatt=(lussekatter) | su/geburtstagstorte=(bløtkake) | !is17=(is)'),
  P('Hvilket bilde viser et julenek?', '!julenek=(julenek) | su/jul-visemannen=(vismennene) | su/jul-herdar=(gjeterne)'),
  P('Hvilket bilde viser et luciatog?', 'su/luciatag=(luciatog) | !barnetog=(barnetog 17. mai) | su/jul-resan=(Maria og Josef på reise)'),
  V(true, 'Lucia kommer før julaften.'), V(true, 'Noen familier feirer ikke jul.'), V(false, 'På julaften spiser familiene i Norge den samme maten.'), V(false, 'Lucia feirer vi om sommeren.'));
add('G1-776',
  P('Hvem fikk vite om barnet ute på marka?', 'su/jul-herdar=(gjeterne) | su/jul-visemannen=(vismennene)'),
  P('Hva fulgte vismennene i fortellingen?', 'christmas/star=(en stjerne) | o:manen=(månen) | o:sol=(sola)'),
  V(true, 'I fortellingen reiser Maria og Josef til Betlehem.'), V(true, 'Kristne forteller at Jesus er Guds sønn.'), V(false, 'I fortellingen bor Maria og Josef i et slott.'), V(false, 'Fortellingen slutter før barnet blir født.'));
add('G2-910',
  P('Yusufs familie feirer id. Hvor går de?', 'su/moske=(til moskeen) | w:kyrkan=(til kirken)'),
  P('Hva gjør både Yusuf og Emma på festdagen?', '!festmat=(spiser god mat) | !juletre=(pynter juletre) | !nissegrot=(setter ut grøt til nissen)'),
  P('Emmas familie feirer jul. Hvor går de?', 'w:kyrkan=(til kirken) | su/moske=(til moskeen)'),
  P('Hva får både Yusuf og Emma?', 'christmas/present=(gaver) | !juletre=(et juletre) | !adventslys=(adventslys)'),
  V(true, 'På id sier mange «Id mubarak» til hverandre.'), V(true, 'Både til jul og til id er det vanlig å ha gjester.'), V(false, 'Små barn må faste hele dagen i ramadan.'), V(false, 'Yusuf og Emma feirer den samme høytiden.'));

/* 5 Familien min før og nå (fra januar) */
add('G1-756',
  P('Hva skjer først i livet til Nora?', '6:age-bebe=(hun blir født) | !skolestart=(hun begynner på skolen) | 6:age-marche=(hun lærer å gå)'),
  P('Hva kan en baby som er helt ny?', '6:age-bebe=(sove og drikke) | k:cyklar=(sykle) | c:springa=(løpe)'),
  V(true, 'På en tidslinje står det som hendte, i rekkefølge.'), V(true, 'Noen barn lærer å gå tidligere enn andre.'), V(false, 'Nora begynte på skolen før hun lærte å krabbe.'), V(false, 'En tidslinje viser hva vi kommer til å drømme.'));
add('G1-385',
  P('Hvem er eldst?', 'fam:elder.f=mormor | fam:adult.f=mor | fam:child.f=datter'),
  Q('Hva kaller vi moren til mamma?', 'mormor | farmor | tante'),
  Q('Hva kaller vi faren til pappa?', 'farfar | morfar | onkel'),
  Q('Hvem er kusina di?', 'datteren til tante | moren til mamma | søsteren til pappa'),
  V(true, 'Besteforeldre har også vært barn.'), V(true, 'Moster er søster til mor.'), V(false, 'Barna er den eldste generasjonen.'), V(false, 'En fetter er det samme som en bestefar.'));
add('G1-846',
  P('Hva trenger alle barn?', 'P:lunch=(mat) | su/platt-tv=(stor tv) | toys/kite=(drage)'),
  P('Et barn er sykt. Hva trenger det?', 'k:hemmasjuk=(noen som passer på) | c:hoppa=(hoppe rundt)'),
  V(true, 'Et barn kan ha to hjem.'), V(true, 'Familier kan spise middag på ulike måter.'), V(false, 'En mamma og ett barn er for få til å være en familie.'), V(false, 'En familie må ha to barn.'));
add('G1-774',
  P('Når sier vi «god natt»?', 'k:sover=(når vi legger oss) | !hilse=(når vi møtes) | 6:debarrasse=(når vi har spist)'),
  P('Når sier vi «takk for maten»?', '6:debarrasse=(når vi har spist) | k:sover=(når vi legger oss) | !hilse=(når vi møtes)'),
  V(true, 'Tegnspråk er et språk.'), V(true, 'Noen snakker mer enn ett språk hjemme.'), V(false, 'I Norge snakker folk det samme språket hjemme.'), V(false, 'I hele verden sier de «hei» når de møtes.'));
add('G1-658',
  P('Hva brukte barna på skolen for lenge siden?', '1:ardoise=(steintavle) | su/tablet-klick=(nettbrett) | w:laptop=(PC)'),
  P('Hva er nytt på skolen?', 'w:laptop=(PC) | 1:pupitre=(pult med lokk) | 1:porteplume=(penn og blekk)'),
  P('Klasserommet hadde ikke strøm. Hva varmet det opp?', '1:poele=(vedovn) | classroom/whiteboard=(hvit tavle) | w:ljudbok=(lydbok)'),
  P('Hva bruker vi i dag der de før brukte steintavle?', 'classroom/notebook=(skrivebok) | 1:poele=(vedovn) | !kateter=(kateter)'),
  V(true, 'Barn hoppet paradis og slo på ring før i tida.'), V(true, 'Noen barn gikk på ski til skolen.'), V(false, 'Da oldemor var liten, hadde skolebarna mobil.'), V(false, 'Før i tida lekte ikke barn.'));
add('G1-656',
  Q('Et gammelt kort har frimerke og stempel. Hva har noen gjort med kortet?', 'sendt det | mistet det | malt det'),
  P('Hva fantes i gata i 1905?', '!vogn=(ei vogn) | su/platt-tv=(tv) | 1:smartphone=(mobil)'),
  V(true, 'Et gammelt bilde kan vise hvordan folk levde.'), V(true, 'Årstallet på et kort sier når det er skrevet.'), V(false, 'Et gammelt kort kan ikke lære oss noe.'), V(false, 'I 1912 sendte folk bilder med mobilen.'));

/* 6 Følelser, kropp og grenser */
add('G1-969',
  P('Noen rev ned tårnet til Ali. Hvilket ansikt passer best?', '1:colere=(sint) | 1:joie=(glad)'),
  P('Hva er greit å gjøre når vi er sinte?', 'k:andas=(puste rolig) | k:slar=(slå noen) | k:kastar=(kaste ting på noen)'),
  V(true, 'Alle følelser er lov.'), V(true, 'To barn kan føle ulikt om det samme.'), V(false, 'Når vi er sinte, har vi lov til å slå.'), V(false, 'Når vi er redde, merker vi det ikke i kroppen.'));
add('G1-835',
  P('Du gruer deg. Hva kan hjelpe?', 'k:berattar=(si det til en voksen) | 6:sol-cache=(gjemme ballen for noen) | k:slar=(slå noen)'),
  P('Hva kan gjøre kroppen roligere?', 'P:vilar=(hvile litt) | k:knuffar=(dytte noen) | 6:parlenttous=(snakke i munnen på hverandre)'),
  V(true, 'Mange gruer seg av og til.'), V(true, 'Vi kan kjenne det i magen når vi gruer oss.'), V(false, 'Voksne gruer seg ikke.'), V(false, 'Når noen gruer seg, bør vi le av dem.'));
add('G1-953',
  P('Noen vil gi deg en klem, og du vil ikke. Hva kan du gjøre?', 'k:vinkja=(vinke i stedet) | su/situation-oma-umarmung=(ta imot klemmen likevel)'),
  P('En stor gutt sier: «Du får ikke si dette til noen!» Du får vondt i magen. Hva gjør du?', 'k:berattar=(forteller det til en voksen) | k:ensam=(holder det for meg selv)'),
  V(true, 'Jeg bestemmer over min egen kropp.'), V(true, 'Kroppsdelene under badetøyet er private.'), V(false, 'Vi skal si ja til en klem når en voksen spør.'), V(false, 'Det er uhøflig å si nei til en klem.'));
add('G1-651',
  Q('Hva er de tre stegene når noe ikke er greit?', 'si nei, gå, si fra | si ja, vente, glemme | tie, vente, sove'),
  Q('Den voksne har det travelt og hører ikke. Hva gjør du?', 'spør en annen voksen | gir opp | holder det for meg selv'),
  Q('Hvem er en trygg voksen?', 'en som hører på deg | en som truer deg | en som ber deg tie'),
  Q('Hvilket nummer kan barn ringe hele døgnet når noe er vondt?', '116 111 | 22 22 22 | 12 34 56'),
  V(true, 'Vi kan si fra lenge etter at noe har hendt.'), V(true, 'En lærer kan hjelpe oss å si fra.'), V(false, 'Hvis du ikke klarte å si nei, er det din feil.'), V(false, 'Vonde hemmeligheter skal barn holde for seg selv.'));
add('G1-958',
  P('Når passer det dårlig å se på en skjerm?', '6:tv-telephone=(når vi går over veien) | !bestemorskjerm=(når vi ringer bestemor) | !filmlag=(når vi lager film)'),
  P('Øynene er slitne etter mye skjerm. Hva er lurt?', 'k:fotboll=(gå ut og leke) | su/platt-tv=(se på tv)'),
  V(true, 'En skjerm kan hjelpe oss å finne ut noe.'), V(true, 'Det kan være vanskelig å sovne rett etter et spill.'), V(false, 'Skjermen er til spill, ikke til skolearbeid.'), V(false, 'Vi sover best med skjermen på.'));
add('G1-896',
  P('Det kommer noe ekkelt på skjermen. Hva gjør du først?', 'k:sk2=(legger ned skjermen) | k:sk1=(ser mer på det)'),
  P('Skjermen er lagt ned. Hvor går du nå?', 'k:sk3=(til en voksen) | k:ensam=(bort alene)'),
  Q('En i spillet spør om passordet ditt. Hva gjør du?', 'sier nei | skriver det | gir en ledetråd'),
  Q('Du vil ta et bilde av en venn. Hva gjør du først?', 'spør om det er greit | sender bildet til klassen | tar bildet i hemmelighet'),
  V(true, 'Det er ikke din feil når det dukker opp noe ekkelt.'), V(true, 'Vi spør en voksen før vi laster ned noe.'), V(false, 'En fremmed på nettet er trygg å møte.'), V(false, 'Vi kan trygt fortelle fremmede på nett hvor vi bor.'));

/* 7 Fortellinger fra religionene */
add('G1-982',
  P('Hva gjør gjeteren først når én sau er borte?', '!sau3=(leter til han finner den) | !sau4=(bærer sauen hjem)'),
  Q('Hvor mange sauer manglet?', 'én | ti | hundre'),
  Q('Hva gjorde gjeteren da han hadde funnet sauen?', 'Han ble glad. | Han ble sint. | Han solgte den.'),
  Q('Hvem fortalte lignelsen om sauen som ble borte?', 'Jesus | Noa | Siddhartha'),
  V(true, 'En lignelse er en fortelling som vil lære oss noe.'), V(true, 'Gjeteren hadde mange sauer.'), V(false, 'Gjeteren ga opp og gikk hjem uten sauen.'), V(false, 'Gjeteren gråt da han kom hjem.'));
add('G1-983',
  Q('Hvorfor gråt kamelen?', 'Den var sulten og sliten. | Den ville ha en venn. | Den var redd for vann.'),
  P('Hvordan er kamelen på slutten?', '!kamelrolig=(rolig) | !kamel1=(lei seg)'),
  V(true, 'Fortellingen om kamelen er en fortelling fra islam.'), V(true, 'Mange muslimer tegner ikke Muhammad.'), V(false, 'Muhammad løp bort fra kamelen.'), V(false, 'Muhammad ble sint på kamelen.'));
add('G1-984',
  P('Hva hender til slutt?', '!svane4=(svanen flyr) | !svane1=(svanen blir skutt) | !svane3=(guttene spør om råd)'),
  Q('Hva gjør Siddhartha med svanen?', 'Han steller den. | Han selger den. | Han gjemmer den.'),
  V(true, 'Fortellingen om svanen hører til buddhismen.'), V(true, 'Guttene var ikke enige om svanen.'), V(false, 'Siddhartha skjøt svanen.'), V(false, 'Svanen fløy med en gang pilen traff.'));

/* 8 Stedet der vi bor og 17. mai */
add('G1-379',
  P('Se på tegnforklaringen. Hvilket tegn betyr benk?', 'kt:benk=(benk) | kt:tre=(tre) | kt:bru=(bru)', 'kf:1'),
  P('Se på tegnforklaringen. Hvilket tegn betyr bru?', 'kt:bru=(bru) | kt:busk=(busk) | kt:benk=(benk)', 'kf:1'),
  Q('Hva forteller tegnforklaringen?', 'hva tegnene betyr | hva klokka er | hvem som bor der'),
  Q('Hvordan ser vi et sted på et kart?', 'rett ovenfra | fra siden | nedenfra'),
  V(true, 'Et kart er mye mindre enn stedet det viser.'), V(true, 'Samme tegn betyr det samme over hele kartet.'), V(false, 'På et kart kan vi se hvem som bor i husene.'), V(false, 'Et kart viser stedet sett fra siden.'));
add('G1-528',
  P('Start ved flagget. Gå to ruter opp og én til høyre. Hvilken vei er det?', 'rute:oo.h=(to opp, én til høyre) | rute:o.hh=(én opp, to til høyre) | rute:oo.v=(to opp, én til venstre)'),
  P('Start ved flagget. Gå én rute opp og to til venstre. Hvilken vei er det?', 'rute:o.vv=(én opp, to til venstre) | rute:o.hh=(én opp, to til høyre) | rute:oo.v=(to opp, én til venstre)'),
  V(true, 'Vi teller hvor mange ruter vi flytter oss.'), V(true, 'En pil kan vise hvilken vei vi skal.'), V(false, 'Én rute til høyre er det samme som én rute opp.'), V(false, 'Høyre og venstre er samme vei.'));
add('G1-959',
  P('Du har vondt i øret og trenger en lege. Hvor går du?', '!legekontor=(legekontoret) | !idrettsplass=(idrettsplassen) | w:affar=(butikken)'),
  P('Hvor kjøper vi melk og brød?', 'w:affar=(i butikken) | !kommunehus=(på kommunehuset) | !brannstasjon=(på brannstasjonen)'),
  V(true, 'De som arbeider på kommunehuset, arbeider for alle som bor i kommunen.'), V(true, 'Brannbilene står klare på brannstasjonen.'), V(false, 'Kongen bor på kommunehuset.'), V(false, 'På biblioteket kjøper vi bøkene.'));
add('G1-976',
  P('Hva feirer vi 17. mai?', '!eidsvoll=(Grunnloven, laget på Eidsvoll) | c:nyar=(nyttår) | su/luciatag=(lucia)'),
  P('Hvilket bilde viser barnetoget?', '!barnetog=(barnetoget) | su/luciatag=(luciatoget) | !frokost17=(frokosten)'),
  Q('Hva er Grunnloven?', 'de viktigste reglene i landet | en gammel sang om våren | det største huset i Oslo'),
  Q('Hvor møttes mennene i 1814?', 'på Eidsvoll | i Tromsø | i Bergen'),
  V(true, 'Grunnloven er over to hundre år gammel.'), V(true, 'Alle som bor i Norge, kan være med og feire 17. mai.'), V(false, 'Man må ha bunad for å være med i toget.'), V(false, '17. mai feirer vi at kongen ble født.'));
add('G1-977',
  P('Hvilket flagg er det norske?', 'w:flNorge=(Norge) | w:flIsland=(Island) | w:flDanmark=(Danmark)'),
  P('Hvilket bilde viser riksvåpenet?', '!riksvaapen=(riksvåpenet) | w:kronan=(kongekrona) | w:flNorge=(flagget)'),
  Q('Hvem lager lovene i Norge?', 'Stortinget | kongen | politiet'),
  Q('Hvilket dyr er i det norske riksvåpenet?', 'en løve | en elg | en ørn'),
  V(true, 'Flagget har fargene rødt, hvitt og blått.'), V(true, 'Kongen er konge for alle i landet.'), V(false, 'Kongen bor i Stortinget.'), V(false, 'Kongen lager lovene i Norge.'));
add('G1-661',
  P('Hvordan tar vi vare på parken?', '!ruskpose=(vi rydder) | !tagging=(vi tegner på benken) | !knekkgrein=(vi knekker greiner)'),
  P('Hva skal i panteautomaten?', 'w:pantburk=(boksen) | !epleskrott=(epleskrotten) | P:lada=(pappesken)'),
  V(true, 'Skarpe ting på bakken lar vi en voksen ta.'), V(true, 'Vi vasker hendene når vi har ryddet ute.'), V(false, 'Plast på bakken blir til jord på en uke.'), V(false, 'Barn er for små til å ta vare på et sted.'));
return T;
};

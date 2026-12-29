/** _da-units-world-1-checks-data-sam.js: the questions of the evalueringer of fællesskab, færdsel, familie, krop og grænser, stedet and kristendomskundskab, 1. klasse
 *  (see _da-units-world-1-checks-data.js). No question asks what a child believes, how it feels or how its own family lives. */
'use strict';
module.exports = ({ V, P, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };

/* 1 Vores klasse */
add('G1-653',
  P('Hvor skal man vaske sig først?', '!svommehall=(i svømmehallen) | P:bibliotek=(på biblioteket) | c:skog=(i skoven)'),
  P('Hvor skal man tale stille?', 'P:bibliotek=(på biblioteket) | k:fotboll=(på fodboldbanen) | c:skog=(i skoven)'),
  P('Hvor skal man blive siddende, mens man kører?', 'vehicles/bus=(i bussen) | c:skog=(i skoven) | P:bibliotek=(på biblioteket)'),
  P('Hvor skal man se sig godt for, før man går?', '!kryssfelt=(ved fodgængerfeltet) | P:bibliotek=(på biblioteket) | c:skog=(i skoven)'),
  V(true, 'Der kan være forskellige regler på forskellige steder.'), V(true, 'En regel kan være lavet for at passe på nogen.'), V(false, 'Reglen gælder kun, når en voksen ser det.'), V(false, 'I skoven må man lade sit affald ligge.'));
add('G1-836',
  P('Et barn i klassen er faldet. Hvad gør du?', 'k:hjalpupp=(jeg hjælper) | k:skrattar=(jeg griner) | k:knuffar=(jeg skubber)'),
  P('Du vil gerne være med i legen. Hvad gør du?', 'k:fraga=(jeg spørger) | k:river=(jeg ødelægger det, de bygger) | k:knuffar=(jeg skubber)'),
  P('Der er kun én æske farver. Hvad kan I gøre?', 'k:delar=(vi kan dele) | 6:sol-tire=(vi kan rive i æsken)'),
  P('Et barn har ingen at lege med. Hvad gør du?', 'k:bjuder=(jeg siger: Kom og leg med!) | k:skrattar=(jeg griner)'),
  V(true, 'Venner kan blive uvenner og blive venner igen.'), V(true, 'Man må gerne have flere venner.'), V(false, 'Den, der råber højest i et skænderi, har ret.'), V(false, 'Når man har sagt undskyld, behøver man ikke at give bolden tilbage.'),
  P('Du kom til at vælte din vens tårn. Hvad gør du?', 'k:bygger=(vi bygger det op igen) | k:knuffar=(jeg skubber)'),
  P('Din ven er ked af det. Hvad gør du?', 'k:trostar=(jeg trøster) | k:skrattar=(jeg griner) | k:knuffar=(jeg skubber)'),
  V(true, 'Man kan sige undskyld og hjælpe bagefter.'), V(false, 'Når man har en bedste ven, må man ikke lege med andre.'));
add('G1-838',
  P('Hvem leger godt sammen?', 'k:bygger=(de bygger sammen) | k:knuffar=(én skubber en anden) | k:ensam=(én må aldrig være med)'),
  P('Hvad skal stoppe?', 'k:knuffar=(én skubber en anden hver dag) | k:bjuder=(én siger: Kom og leg med!) | k:b5=(de gynger sammen)'),
  Q('Nogen er ond mod dig hver dag. Hvad kan du gøre?', 'sige det til en voksen | være ond igen | holde det for mig selv'),
  Q('En i legen siger stop. Hvad gør du?', 'Jeg stopper. | Jeg bliver ved. | Jeg griner.'),
  V(true, 'De voksne på skolen skal hjælpe, når nogen bliver mobbet.'), V(true, 'En leg er god, når alle har det sjovt.'), V(false, 'Det er at sladre, når man fortæller om mobning.'), V(false, 'Den, der bliver mobbet, er selv skyld i det.'));
add('G1-773',
  P('Hver streg er én stemme. Hvad fik flest stemmer?', 'k:fotboll=(fodbold) | P:sjunger=(sang) | P:malarbord=(maling)', 'st:k_fotboll.6,P_sjunger.4,P_malarbord.3'),
  P('Klassen har stemt. Hver streg er én stemme. Hvad vandt?', 'c:skog=(skovtur) | k:bygger=(byggeklodser) | P:malarbord=(maling)', 'st:P_malarbord.3,c_skog.7,k_bygger.5'),
  P('Hver streg er én stemme. Hvad fik færrest stemmer?', 'P:sjunger=(sang) | k:fotboll=(fodbold) | c:skog=(skovtur)', 'st:c_skog.8,k_fotboll.5,P_sjunger.3'),
  P('Klassen har stemt. Hver streg er én stemme. Hvad kom sidst?', 'k:bygger=(byggeklodser) | P:malarbord=(maling) | k:fotboll=(fodbold)', 'st:k_bygger.2,k_fotboll.6,P_malarbord.7'),
  V(true, 'Alle i klassen må komme med et forslag.'), V(true, 'Hver elev har én stemme.'), V(false, 'Man skal stemme på det samme som sin ven.'), V(false, 'Når dit forslag taber, må du stemme én gang til.'));

/* 2 Sikkert til skole */
add('G1-384',
  P('Hvilken tavle viser, hvor man går over vejen?', 'sk:gangfelt=(fodgængerfelt) | sk:stopp=(stop) | sk:barn=(børn)'),
  P('Hvilken tavle betyder, at bilen skal holde helt stille?', 'sk:stopp=(stop) | sk:barn=(børn) | sk:sykkel=(cykelsti)'),
  P('Hvilken tavle siger til bilisten: Her kan være børn?', 'sk:barn=(børn) | sk:sykkel=(cykelsti) | sk:stopp=(stop)'),
  P('Hvilken tavle viser, hvor cyklerne kører?', 'sk:sykkel=(cykelsti) | sk:stopp=(stop) | sk:gangfelt=(fodgængerfelt)'),
  V(true, 'Tavlen med de to børn taler til dem, der kører bil.'), V(true, 'En trekant med rød kant betyder: Pas på!'), V(false, 'I et fodgængerfelt behøver man ikke at se sig for.'), V(false, 'Tavlen med de to børn betyder, at her må børn lege på vejen.'));
add('G1-758',
  P('Hvem er lettest at se i mørke?', '!valo_liivi=(barnet med vest) | !valo_tumma=(barnet i mørkt tøj)'),
  P('Hvor virker refleksen bedst?', 'rf:lav=(når den hænger uden på jakken) | rf:lomme=(når den ligger i lommen)'),
  P('Hvad får refleksen til at skinne?', 'vehicles/car=(lyset fra bilen) | w:regnbage=(regnbuen) | o:regnbyxor=(regnbukserne)'),
  P('Hvad tager du på, når du skal ud i mørke?', 'o:reflexvast=(en refleksvest) | accessories/sunglasses=(solbriller) | w:keps=(en kasket)'),
  V(true, 'Voksne har også brug for refleks.'), V(true, 'På en grå morgen i november er det godt at have refleks på.'), V(false, 'Der sidder en lille pære inde i refleksen.'), V(false, 'En mørk jakke er let at se om aftenen.'),
  P('Hvornår har du mest brug for refleks?', 'o:manen=(når det er mørkt) | weather/sunny=(når solen skinner)'),
  P('Hvad lyser af sig selv?', 'o:ficklampa=(lygten) | o:reflexvast=(refleksvesten) | o:regnbyxor=(regnbukserne)'),
  V(true, 'Refleksen sender bilens lys tilbage.'), V(false, 'En refleks virker også uden lys.'));
add('G1-950',
  P('Hvornår ringer man 112?', '!huset_brenner=(når et hus brænder) | !votteborte=(når en vante er væk) | 6:laitrenverse=(når mælken er væltet)'),
  P('Hvornår er det rigtigt at ringe 112?', 'k:medvetslos=(når nogen ligger på jorden og ikke vågner) | !blyanttrill=(når blyanten triller ned) | !votteborte=(når en vante er væk)'),
  P('Der er ild i huset. Hvem kommer og slukker?', 'su/brannbil=(brandvæsenet) | su/ambulans-norden=(ambulancen) | su/da-politibil=(politiet)'),
  P('En mand er kommet slemt til skade. Hvem kører ham til hospitalet?', 'su/ambulans-norden=(ambulancen) | su/da-politibil=(politiet) | vehicles/bus=(bussen)'),
  V(true, 'Et barn må gerne ringe 112.'), V(true, 'I telefonen siger man, hvor man er.'), V(false, 'Man lægger på, lige når 112 har taget telefonen.'), V(false, 'Når den voksne er faldet og ikke vågner, skal barnet vente, til den voksne vågner.'));

/* 3 Min familie før og nu */
add('G1-385',
  P('Hvem er ældst?', 'fam:elder.f=(bedstemoren) | fam:adult.f=(moren) | fam:child.f=(datteren)'),
  P('Hvem er yngst?', 'fam:child.m=(sønnen) | fam:adult.m=(faren) | fam:elder.m=(bedstefaren)'),
  Q('Hvad kalder man sin mors mor?', 'mormor | farmor | moster'),
  Q('Hvad kalder man sin fars bror?', 'farbror | morbror | fætter'),
  V(true, 'Bedsteforældre har også været børn.'), V(true, 'En moster er søster til ens mor.'), V(false, 'Den, der er højest, er også ældst.'), V(false, 'En fætter er det samme som en bror.'));
add('G1-756',
  P('Hvad lærer et barn først?', '6:age-quatrepattes=(at kravle) | k:cyklar=(at cykle) | k:lasa=(at læse)'),
  P('Hvad sker først i et liv?', '6:age-bebe=(man bliver født) | 6:age-marche=(man lærer at gå) | !skolestart=(man begynder i skole)'),
  V(true, 'En tidslinje viser, hvad der skete før og efter.'), V(true, 'Nogle børn lærer at gå tidligere end andre.'), V(false, 'Det vigtigste skal stå først på en tidslinje.'), V(false, 'Alle børn får deres første tand på den samme dag.'));
add('G1-658',
  P('Hvad skrev børn med i skolen for hundrede år siden?', '1:porteplume=(pen og blæk) | w:laptop=(computer) | su/tablet-klick=(tablet)'),
  P('Hvad varmede klassen for hundrede år siden?', '1:poele=(kakkelovnen) | w:laptop=(computeren) | w:taklampa=(loftslampen)'),
  Q('Hvad gjorde mange børn for hundrede år siden, når læreren kom ind?', 'De rejste sig op. | De lagde sig ned. | De gik hjem.'),
  Q('Hvad skrev mange små børn på for hundrede år siden?', 'en lille tavle | en tablet | en computer'),
  V(true, 'For hundrede år siden legede børn også i frikvarteret.'), V(true, 'Nogle ting i skolen er som for hundrede år siden.'), V(false, 'For hundrede år siden lærte børn ikke at læse.'), V(false, 'For hundrede år siden var der whiteboard i klassen.'));
add('G1-022',
  P('Hvor blev tøjet vasket for hundrede år siden?', 'w:tvattbalja=(i en balje) | w:tvattmaskin=(i en vaskemaskine) | w:kyl=(i et køleskab)'),
  P('Hvad gav lys i køkkenet, før der var strøm i huset?', 'w:fotogen=(petroleumslampen) | w:taklampa=(loftslampen) | o:ficklampa=(lygten)'),
  V(true, 'For hundrede år siden hentede mange vand i en spand.'), V(true, 'Et lokum er et gammeldags toilet.'), V(false, 'For hundrede år siden stod der et køleskab i de fleste køkkener.'), V(false, 'For hundrede år siden kom der varmt vand ud af hanen i alle huse.'));

/* 4 Mortensaften, advent og jul */
add('G1-180',
  P('Hvilket billede viser, at Morten deler sin kappe?', '!morten1=(Morten deler) | !morten3=(Morten gemmer sig) | !morten5=(Morten er biskop)'),
  P('Hvilket billede viser, at Morten gemmer sig?', '!morten3=(Morten gemmer sig) | !morten2=(folk vil have Morten til biskop) | !morten5=(Morten er biskop)'),
  V(true, 'En legende er en gammel fortælling.'), V(true, 'Mortensaften er i november.'), V(false, 'Fortællingen om Morten står i Bibelen.'), V(false, 'Gæssene var stille, og derfor fandt ingen Morten.'));
add('G1-766',
  P('Hvilken fest er om sommeren?', 'g:sankthans=(Sankt Hans) | su/jul-stall=(jul) | easter/egg=(påske)'),
  P('Hvilken fest er i december?', '!juletre=(jul) | su/fastelavn-toende=(fastelavn) | easter/egg=(påske)'),
  P('Hvilken fest er om foråret?', 'easter/egg=(påske) | !juletre=(jul) | g:sankthans=(Sankt Hans)'),
  P('Til hvilken fest tænder vi et bål udenfor?', 'g:sankthans=(Sankt Hans) | su/fastelavn-toende=(fastelavn) | su/luciatag=(lucia)'),
  V(true, 'Påsken ligger på en ny dato hvert år.'), V(true, 'Lige efter december kommer januar.'), V(false, 'Juleaften ligger på en ny dato hvert år.'), V(false, 'Året i kalenderen begynder i august.'));
add('G1-775',
  P('Hvad tænder mange, når de venter på jul?', 'su/adventskrans-fire-lys=(lys i en adventskrans) | su/geburtstagstorte=(lys på en lagkage) | o:ficklampa=(en lygte)'),
  P('Hvad har luciabruden på hovedet?', 'su/luciakrona=(en krans med lys) | w:keps=(en kasket) | o:hjalm=(en hjelm)'),
  P('Hvad er med i Bibelens fortælling om jul?', 'su/jul-stall=(barnet i krybben) | su/da-nisse=(nissen) | !juletre=(juletræet)'),
  P('Hvad er en skik og ikke med i Bibelens fortælling om jul?', 'su/da-nisse=(nissen) | su/jul-herdar=(hyrderne) | su/jul-visemannen=(de vise mænd)'),
  V(true, 'Der er fire søndage i advent.'), V(true, 'Nogle familier holder ikke jul.'), V(false, 'Julemanden er med i Bibelens fortælling om jul.'), V(false, 'Luciadag er om sommeren.'));
add('G1-776',
  P('Hvem hører nyheden ude på marken i fortællingen om jul?', 'su/jul-herdar=(hyrderne) | su/jul-visemannen=(de vise mænd) | su/jul-resan=(Maria og Josef)'),
  P('Hvem følger stjernen i fortællingen om jul?', 'su/jul-visemannen=(de vise mænd) | su/jul-resan=(Maria og Josef) | su/jul-angel=(Maria og englen)'),
  V(true, 'I fortællingen rejser Maria og Josef til Betlehem.'), V(true, 'I fortællingen ligger Jesus i en krybbe.'), V(false, 'I fortællingen bliver Jesus født på et slot.'), V(false, 'Englen, hyrderne og de vise mænd kommer på samme tid.'));

/* 5 Vi undrer os (from here on a few words too) */
add('G1-979',
  P('Du har spildt saft på en bog, du har lånt. Hvad er rigtigt at gøre?', 'k:berattar=(sige det) | 6:couloircourt=(løbe væk)'),
  P('Du finder en pung på jorden. Hvad er rigtigt at gøre?', '!lommebokgi=(give den tilbage) | 6:couloircourt=(løbe væk med den)'),
  Q('To børn vil have den samme bold. Hvad er en god løsning?', 'De skiftes til at have den. | Den stærkeste tager den. | De gemmer den for hinanden.'),
  Q('Du har taget en andens blyant ved en fejl. Hvad er rigtigt at gøre?', 'give den tilbage | gemme den | sige, at den er min'),
  V(true, 'Der kan være flere gode løsninger på et problem.'), V(true, 'Man kan gøre noget godt igen, når man har lavet en fejl.'), V(false, 'Det er kun forkert, hvis nogen ser det.'), V(true, 'Man kan sige undskyld, selv om det var et uheld.'));
add('G1-654',
  P('Hvad er hjælpsomt?', 'k:hjalpupp=(at hjælpe en, der er faldet) | 6:sol-cache=(at gemme bolden for nogen) | k:river=(at ødelægge det, andre bygger)'),
  P('Hvad er retfærdigt, når to vil gynge?', 'k:b6=(at skiftes) | k:knuffar=(at skubbe den anden væk) | k:b1=(at skændes)'),
  P('Hvad kan man gøre for en, der græder?', 'k:trostar=(at trøste) | k:skrattar=(at grine ad nogen) | k:knuffar=(at skubbe)'),
  P('Hvad er retfærdigt, når to vil bruge farverne?', 'k:delar=(at dele) | 6:sol-tire=(at rive i æsken) | k:river=(at ødelægge det, den anden laver)'),
  V(true, 'Den, der er ærlig, siger sandheden.'), V(true, 'Nogle gange har én brug for mere hjælp end en anden.'), V(false, 'Den, der er ærlig, giver en anden skylden.'), V(false, 'Det er retfærdigt at tage en andens tur.'));
add('G1-980',
  P('Hvilket billede hører til det, forskerne siger?', '!smell=(alting var varmt og tæt) | su/koranen=(Koranen) | !bibelen=(Bibelen)'),
  Q('Hvad vil det sige at undre sig?', 'at spørge og tænke over noget | at være helt sikker på noget | at være sur på nogen'),
  P('Hvilket billede viser den bog, man læser i i moskeen?', 'su/koranen=(Koranen) | !bibelen=(Bibelen) | !smell=(alting var varmt og tæt)'),
  Q('Hvad gør en forsker?', 'undersøger og måler | tryller | gætter og går hjem'),
  V(true, 'Mennesker har flere svar på, hvordan verden begyndte.'), V(true, 'Man må gerne sige: Det ved jeg ikke.'), V(false, 'Alle mennesker er enige om, hvordan verden begyndte.'), V(false, 'Forskerne så det selv, da verden begyndte.'));

/* 6 Følelser, krop og grænser: the wording follows the teacher page of G1-953 */
add('G1-953',
  P('En anden vil give dig et kram, og du har ikke lyst. Hvordan viser du det?', 'k:vinkja=(vinke i stedet) | su/situation-oma-umarmung=(kramme alligevel)'),
  P('Nogen siger: Det her må du ikke fortælle til nogen! Du får ondt i maven. Hvad gør du?', 'k:berattar=(fortæller det til en voksen) | k:ensam=(holder det for mig selv)'),
  V(true, 'Jeg bestemmer over min egen krop.'), V(true, 'Det, der er under badetøjet, er mit eget.'), V(false, 'Det er kun voksne, der må sige nej til et kram.'), V(false, 'En hemmelighed om en gave til en ven er en dårlig hemmelighed.'));
add('G1-651',
  Q('Noget føles forkert. Hvad er de tre trin?', 'sige nej, gå væk, fortælle det | sige ja, vente, glemme det | tie stille, vente, sove'),
  Q('Den voksne har travlt og hører ikke efter. Hvad gør du?', 'finder en anden voksen | giver op | holder det for mig selv'),
  Q('Hvem kan være en tryg voksen?', 'en, der lytter til mig | en, der truer mig | en, der siger, at jeg skal tie stille'),
  Q('Hvilket nummer har BørneTelefonen?', '116 111 | 112 | 114'),
  V(true, 'Man må fortælle det, også når der er gået lang tid.'), V(true, 'En lærer kan hjælpe, når noget derhjemme gør én bange.'), V(false, 'Man skal kunne huske det hele, før man må fortælle det.'), V(false, 'Når en voksen kender mit navn, er det sikkert at gå med.'));
add('G1-097',
  Q('Din ven har glemt sin dagbog hos dig. Hvad gør du?', 'giver den tilbage uden at læse | læser én side | viser den til klassen'),
  Q('Døren til toilettet er lukket. Hvad gør du?', 'banker på og venter | åbner den med det samme | kigger under døren'),
  V(true, 'Man spørger, før man tager et billede af en ven.'), V(true, 'Lægen skal fortælle, hvorfor din krop skal undersøges.'), V(false, 'Man må gerne læse i en andens dagbog, når den ligger åben.'), V(false, 'Når man klæder om, må andre bare komme ind uden at banke på.'));
add('G1-896',
  P('Der kommer noget uhyggeligt på skærmen. Hvad gør du først?', 'k:sk2=(lægger skærmen) | k:sk1=(ser mere)'),
  P('Skærmen er lagt væk. Hvor går du hen nu?', 'k:sk3=(hen til en voksen) | k:ensam=(hen et sted alene)'),
  V(true, 'Det er ikke din skyld, når der dukker noget uhyggeligt op.'), V(true, 'Man spørger en voksen, før man henter et spil.'), V(false, 'Nogen, man kun kender fra et spil, må gerne få min adresse.'), V(false, 'Når nogen skriver noget grimt, skal man skrive noget grimt tilbage.'));

/* 7 Påske og kirken */
add('G1-024',
  P('Hvad er med i Bibelens fortælling om påske?', 'w:tomgrav=(den tomme grav) | easter/egg=(påskeægget) | su/da-gaekkebrev=(gækkebrevet)'),
  P('Hvad er en skik og ikke med i Bibelens fortælling om påske?', 'su/da-gaekkebrev=(gækkebrevet) | w:korset=(korset) | w:brodvin=(brødet og vinen)'),
  V(true, 'I fortællingen om påske spiser Jesus med sine venner skærtorsdag.'), V(true, 'Palmesøndag kommer før påskedag.'), V(false, 'Påskeharen er med i Bibelens fortælling om påske.'), V(false, 'Påsken ligger på den samme dato hvert år.'));
add('K-780',
  P('Hvilken bygning er en moské?', 'su/moske=(moskeen) | g:kirke=(kirken) | su/synagoge=(synagogen)'),
  P('Hvilken bygning er en synagoge?', 'su/synagoge=(synagogen) | !raadhus=(rådhuset) | g:kirke=(kirken)'),
  Q('Hvem mødes i en moské?', 'muslimer | kristne | jøder'),
  Q('Hvem mødes i en synagoge?', 'jøder | hinduer | kristne'),
  V(true, 'I mange danske kirker hænger der et skib under loftet.'), V(true, 'Man kan besøge en moské som gæst.'), V(false, 'I en moské ringer klokkerne i tårnet.'), V(false, 'Alle i Danmark hører til en kirke.'));
add('G1-046',
  P('Hvad er en døbefont?', 'su/dopfunt=(døbefonten) | su/predikstol=(prædikestolen) | su/altare=(alteret)'),
  P('Hvad er et alter?', 'su/altare=(alteret) | su/kyrkklocka=(kirkeklokken) | su/predikstol=(prædikestolen)'),
  V(true, 'På en gravsten kan man læse et navn.'), V(true, 'Præsten taler fra prædikestolen.'), V(false, 'Skibet i kirken er til at sejle i.'), V(false, 'På kirkegården må man gerne lege fange.'));
add('G2-910',
  Q('Hvad fejrer man til eid al-fitr?', 'at fasten er slut | at sommeren er slut | at skolen er slut'),
  Q('Hvad gør mange til eid al-fitr?', 'besøger familien | danser om et juletræ | klipper gækkebreve'),
  V(true, 'Både til eid og til jul er det almindeligt at få gæster.'), V(true, 'Eid ligger på nye datoer fra år til år.'), V(false, 'Eid og jul er den samme fest.'), V(false, 'Alle familier i Danmark fejrer jul.'));

/* 8 Bibelen fortæller */
add('G1-179',
  P('Hvad kommer først i fortællingen om de syv dage?', '!dag1=(lys og mørke) | !dag5=(fisk og fugle) | !dag6=(dyr og mennesker)'),
  P('Hvad kommer sidst i fortællingen om de syv dage?', '!dag7=(Gud hviler) | !dag2=(himlen) | !dag4=(sol, måne og stjerner)'),
  V(true, 'Fortællingen om de syv dage står i Bibelen.'), V(true, 'I fortællingen om de syv dage er der planter, før der er dyr.'), V(false, 'I Bibelens fortælling bliver hele verden færdig på én dag.'), V(false, 'I fortællingen om de syv dage kommer menneskene før solen.'));
add('G1-981',
  P('Hvad sker først i fortællingen om Noa?', 'su/bibel-noa-1=(Noa bygger arken) | su/bibel-noa-3=(det regner) | su/bibel-noa-4=(duen kommer med et blad)'),
  P('Hvad sker sidst i fortællingen om Noa?', 'su/bibel-noa-4=(duen kommer med et blad) | su/bibel-noa-2=(dyrene går ind i arken) | su/bibel-noa-3=(det regner)'),
  Q('Hvorfor sender Noa duen ud?', 'for at se, om der er land | for at finde en ven | for at hente fisk'),
  Q('Hvem går ind i arken sammen med Noa?', 'hans familie og dyrene | en konge | hele byen'),
  V(true, 'Dyrene kommer ind i arken to og to.'), V(true, 'I fortællingen om Noa er regnbuen et løfte.'), V(false, 'Noa bygger arken, efter at regnen er begyndt.'), V(false, 'Duen kommer tilbage med en fisk.'));
add('G1-178',
  Q('Hvilke dyr passer David på?', 'får | køer | heste'),
  Q('Hvad finder David ved bækken?', 'glatte sten | fisk | penge'),
  V(true, 'De andre er bange for Goliat.'), V(true, 'Man kan være bange og modig på samme tid.'), V(false, 'David er større end Goliat.'), V(false, 'David er konge, da han møder Goliat.'));
add('G1-982',
  Q('Hvor mange får er blevet væk i fortællingen om hyrden?', 'ét | ti | hundrede'),
  Q('Hvad gør hyrden, når han har fundet fåret?', 'Han bærer det hjem. | Han skælder det ud. | Han sælger det.'),
  V(true, 'En lignelse er en fortælling, der vil sige noget mere.'), V(true, 'I Bibelen er det Jesus, der fortæller om fåret.'), V(false, 'Hyrden giver op og går hjem.'), V(false, 'Hyrden er ligeglad med ét får, for han har så mange.'));

/* 9 Stedet, hvor vi bor, og Danmark */
add('G1-379',
  P('Se på signaturforklaringen. Hvilket tegn betyder bænk?', 'kt:benk=(bænk) | kt:tre=(træ) | kt:bru=(bro)', 'kf:1'),
  P('Se på signaturforklaringen. Hvilket tegn betyder bro?', 'kt:bru=(bro) | kt:busk=(busk) | kt:tre=(træ)', 'kf:1'),
  Q('Hvorfra ser man et sted på et kort?', 'lige ovenfra | fra siden | nedefra'),
  Q('Du ser et lille telt på et kort. Hvor kan du se, hvad det betyder?', 'i signaturforklaringen | i en sangbog | bag på kortet'),
  V(true, 'Et kort er mindre end det sted, det viser.'), V(true, 'Det samme tegn betyder det samme over hele kortet.'), V(false, 'Når man tæller træerne på kortet, tæller man også træet i signaturforklaringen med.'), V(false, 'På et kort kan man se, hvem der bor i husene.'));
add('G1-959',
  P('Du har ondt i øret. Hvor går du hen?', '!legekontor=(til lægen) | !idrettsplass=(på fodboldbanen) | w:affar=(i butikken)'),
  P('Den gamle stol skal smides ud. Hvor kører I den hen?', '!genbrug=(på genbrugspladsen) | !idrettsplass=(på fodboldbanen) | w:affar=(i butikken)'),
  V(true, 'De, der arbejder på rådhuset, arbejder for alle i kommunen.'), V(true, 'Brandbilerne står også klar om natten.'), V(false, 'Kongen bor på rådhuset.'), V(false, 'På biblioteket skal man købe bøgerne.'));
add('G1-177',
  Q('Hvad er Jylland?', 'en halvø | en ø | en sø'),
  Q('Hvad er Fyn?', 'en ø | en halvø | en by'),
  Q('Hvilket land kan man gå til fra Jylland?', 'Tyskland | Norge | Sverige'),
  Q('Hvad er der mellem Fyn og Sjælland?', 'vand | en skov | et bjerg'),
  V(true, 'Bornholm ligger langt mod øst.'), V(true, 'Der er mange øer i Danmark.'), V(false, 'Hele Danmark er øer.'), V(false, 'Fyn er større end Jylland.'));
add('G1-176',
  P('Hvilket flag er Danmarks?', '!flDanmark=(det danske flag) | !flNorge=(det norske flag) | !flSverige=(det svenske flag)'),
  P('Hvilket billede viser et kongeligt slot?', '!amalienborg=(Amalienborg) | !raadhus=(rådhuset) | g:kirke=(kirken)'),
  V(true, 'Det danske flag har et hvidt kors.'), V(true, 'Danmark har en konge.'), V(false, 'Korset sidder lige midt i flaget.'), V(false, 'Flaget må kun bruges, når kongen har fødselsdag.'));
return T;
};

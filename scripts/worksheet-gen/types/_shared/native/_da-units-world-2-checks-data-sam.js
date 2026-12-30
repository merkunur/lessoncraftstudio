/** _da-units-world-2-checks-data-sam.js: the questions of the evalueringer of samfund, færdsel, historie, venner og net, penge og job and kristendomskundskab, 2. klasse
 *  (see _da-units-world-2-checks-data.js). No question asks what a child believes, how it feels or how its own family lives. */
'use strict';
module.exports = ({ V, P, Q }) => {
const T = {}, add = (id, ...items) => { T[id] = items; };

/* 1 Demokrati og rettigheder */
add('G2-747',
  Q('Fjorten vil spille bold, og seks vil tegne. Hvad vil flertallet?', 'spille bold | tegne | læse'),
  Q('Hvad kalder man de få, der har stemt på noget andet?', 'mindretallet | flertallet | elevrådet'),
  Q('Ni stemmer på en tur til skoven, og tolv stemmer på en tur til havnen. Hvor går turen hen?', 'til havnen | til skoven | begge steder'),
  Q('Hvem kan tage et forslag fra klassen med til skolens leder?', 'elevrådet | naboen | politiet'),
  V(true, 'Den, der taber en afstemning, skal stadig have lov til at sige sin mening.'), V(true, 'Man kan stemme ved at række hånden op.'), V(false, 'Det, den stærkeste vil, er flertallet.'), V(false, 'Når man har tabt en afstemning, må man aldrig stemme igen.'));
add('G2-615',
  Q('Hvem vedtager lovene i Danmark?', 'Folketinget | skolens leder | kongen alene'),
  Q('Hvad er en regel og ikke en lov?', 'I klassen tager vi skoene af. | Man må ikke slå børn. | Man skal have cykellygter på i mørke.'),
  Q('Hvem gælder en lov for?', 'alle | kun børn | kun politiet'),
  Q('Hvad har alle børn i Danmark ret til?', 'at lære noget | at få en mobil | at køre bil'),
  V(true, 'Familier kan have forskellige regler derhjemme.'), V(true, 'En lov kan laves om.'), V(false, 'Forældre må godt slå deres børn i Danmark.'), V(false, 'Politiet finder selv på lovene.'));
add('G2-748',
  Q('En elev i kørestol skal op på scenen. Hvad er bedst?', 'en rampe | en trappe | at blive nede'),
  Q('Hvad betyder det, at alle er lige meget værd?', 'Alle er lige vigtige. | Alle er lige høje. | Alle får det samme tøj.'),
  V(true, 'Et barn kan have brug for mere tid end et andet.'), V(true, 'Alle børn har de samme rettigheder.'), V(false, 'Den, der er hurtigst, er mest værd.'), V(false, 'Det er kun retfærdigt, når alle får præcis det samme.'));
add('G2-138',
  Q('En voksen læser et barns breve uden at spørge. Hvilken rettighed er brudt?', 'retten til privatliv | retten til at gå i skole | retten til at lege'),
  Q('Et barn må aldrig gå i skole. Hvilken rettighed er brudt?', 'retten til at lære | retten til privatliv | retten til en mening'),
  Q('Hvem har rettigheder?', 'alle børn | kun de store børn | kun børn, der er søde'),
  Q('Du fortæller en voksen, at nogen slår dig. Der sker ikke noget. Hvad gør du?', 'finder en anden voksen | glemmer det | siger undskyld'),
  V(true, 'Et barn har ret til at sige sin mening.'), V(true, 'En lærer kan hjælpe, når noget er galt derhjemme.'), V(false, 'Man mister sine rettigheder, når man har lavet noget dumt.'), V(false, 'Et barn skal selv klare det, når en voksen slår.'));
add('G2-817',
  Q('Hvornår skal du altid hente en voksen?', 'når nogen er i fare | når nogen har en sjov hue på | når nogen vandt spillet'),
  Q('Din ven græder, fordi de store tager hendes taske hver dag. Hvad gør du?', 'fortæller det til en voksen | tier stille | griner'),
  V(true, 'Er man i tvivl, må man gerne sige det til en voksen.'), V(true, 'At hente hjælp er at passe på hinanden.'), V(false, 'Man sladrer, når man siger, at nogen er kommet til skade.'), V(false, 'Man må ikke fortælle noget, når man har fået at vide, at man skal tie stille om at blive slået.'));

/* 2 Trafik, brand og førstehjælp */
add('G2-360',
  P('Hvilken tavle siger: Pas på, her kan være børn?', 'sk:barn=(børn) | sk:sykkel=(cykelsti) | sk:stopp=(stop)'),
  P('Hvilken tavle siger: Her skal du køre på cykel?', 'sk:sykkel=(cykelsti) | sk:barn=(børn) | sk:gangfelt=(fodgængerfelt)'),
  V(true, 'En rund, blå tavle fortæller, hvad man skal.'), V(true, 'En trekant med rød kant advarer.'), V(false, 'En rund tavle med rød kant betyder, at man må gøre det, der er på billedet.'), V(false, 'Tavlerne gælder kun for biler.'));
add('G2-117',
  Q('Du skal svinge til højre på din cykel. Hvilken arm rækker du ud?', 'den højre | den venstre | ingen'),
  Q('Du skal svinge til venstre på din cykel. Hvilken arm rækker du ud?', 'den venstre | den højre | begge arme'),
  Q('Hvad gør du, lige før du svinger på cyklen?', 'ser mig tilbage | lukker øjnene | sætter farten op'),
  Q('Du cykler, og lyset skifter til rødt. Hvad gør du?', 'standser | kører hurtigt over | ringer med klokken'),
  V(true, 'Klokken kan fortælle andre, at man kommer.'), V(true, 'En cykelhjelm skal være spændt.'), V(false, 'Man skal ikke vise tegn, når der ingen biler er.'), V(false, 'På cykel må man gerne holde fast i en bil og blive trukket.'));
add('G2-680',
  Q('Du er stået af bussen og skal over vejen. Hvad gør du?', 'venter, til bussen er kørt | går lige foran bussen | løber bag om bussen'),
  Q('Hvor venter du, når bussen kommer kørende?', 'et par skridt fra kanten | på cykelstien | ude på vejen'),
  V(true, 'Er der sele i bussen, spænder man den.'), V(true, 'Chaufføren kan ikke se et barn helt tæt på bussen.'), V(false, 'Den, der maser sig først ind, får bussen til at køre hurtigere.'), V(false, 'Når bussen holder stille, kan bilerne altid se dig.'));
add('G2-684',
  Q('Hvad gør du, når røgalarmen hyler?', 'går ud | gemmer mig | leder efter min bamse'),
  Q('Hvem må tænde bålet?', 'en voksen | det ældste barn | den, der fryser mest'),
  Q('Hvor er det farligt at sætte et tændt stearinlys?', 'under et gardin | på et bart bord | i en lysestage'),
  Q('Du er kommet ud af et hus, der brænder. Din cykel står i entréen. Hvad gør du?', 'bliver ude | henter den hurtigt | sender din bror ind'),
  V(true, 'Røg er farlig at trække vejret i.'), V(true, 'En voksen skal se efter ilden hele tiden.'), V(false, 'Når det brænder, er man sikrest under sengen.'), V(false, 'En røgalarm virker også uden batteri og strøm.'));
add('G2-198',
  Q('En dreng er faldet ned fra klatrestativet. Hvad gør du allerførst?', 'ser, om der er farligt | giver ham vand | tager hans jakke på'),
  Q('En pige har slået sig slemt på cyklen. Hvem henter du?', 'en voksen | min lillebror | en hund'),
  Q('Hvilket nummer ringer man til, når nogen er i livsfare?', 'nummer 112 | nummer 114 | nummer 116 111'),
  Q('Hvad kan du gøre, mens I venter på ambulancen?', 'blive hos den, der er kommet til skade | gå hjem | løfte personen op at stå'),
  V(true, 'Man kan spørge: »Kan du høre mig?«'), V(true, 'Et barn kan hjælpe ved at råbe på en voksen.'), V(false, 'Man skal skynde sig at trække i det ben, der gør ondt.'), V(false, 'Børn må ikke ringe 112.'));

/* 3 Da bedsteforældrene var børn */
add('G2-362',
  Q('Fars søster. Hvem er det?', 'faster | moster | mormor'),
  Q('Mors søster. Hvem er det?', 'moster | faster | farmor'),
  Q('Hvem er mors far?', 'morfar | farfar | morbror'),
  Q('Hvem er fars mor?', 'farmor | mormor | faster'),
  V(true, 'Et barns farmor er mor til barnets far.'), V(true, 'En moster og en morbror kan være søskende.'), V(false, 'En faster er mors søster.'), V(false, 'Morfar er bror til mor.'));
add('G2-033',
  Q('Hvad varmede skolestuen for hundrede år siden?', 'en kakkelovn | en radiator med strøm | en hårtørrer'),
  Q('Hvad skrev de små børn på i skolen for hundrede år siden?', 'en lille tavle | en computer | en mobil'),
  Q('Hvor tit gik mange børn på landet i skole for hundrede år siden?', 'hver anden dag | også om søndagen | én gang om måneden'),
  Q('Hvad havde mange børn på fødderne i skolen for hundrede år siden?', 'træsko | gummisko | klipklapper'),
  V(true, 'For hundrede år siden måtte lærere slå børn.'), V(true, 'Børn legede også i frikvarteret for hundrede år siden.'), V(false, 'For hundrede år siden så klassen film på en skærm.'), V(false, 'For hundrede år siden lærte børn ikke at regne.'));
add('G2-830',
  Q('Hvad har vi i stedet for en petroleumslampe?', 'en LED-pære | en ovn | en cykel'),
  Q('Hvad har vi i stedet for en skrivemaskine?', 'en computer | en lampe | et køleskab'),
  V(true, 'Et gammelt strygejern blev varmet op på komfuret.'), V(true, 'Et brev er længere tid undervejs end en besked på mobilen.'), V(false, 'Før der var biler, kunne ingen rejse.'), V(false, 'Folk i gamle dage opfandt ikke noget nyt.'));
add('G2-754',
  Q('Hvad gjorde folk, før der var penge?', 'De byttede ting. | De betalte med kort. | De skrev en besked.'),
  Q('Hvilken måde at betale på er den nyeste?', 'med mobilen | med mønter | med sølv på en vægt'),
  V(true, 'Når man betaler med mobilen, går der rigtige penge ud af kontoen.'), V(true, 'Det kan være svært at bytte, når ingen vil have din fisk.'), V(false, 'Mønter er nyere end mobiltelefoner.'), V(false, 'Danskerne har altid betalt med kroner.'));
add('G2-912',
  Q('Hvad viser en tidslinje?', 'hvad der skete før og efter | hvad klokken er | hvor langt der er til skolen'),
  Q('Den ene er født i 1960 og den anden i 1990. Hvem er ældst?', 'den fra 1960 | den fra 1990 | De er lige gamle.'),
  V(true, 'Der er ti år i et årti.'), V(true, 'På en tidslinje kan der være længere mellem to ting end mellem to andre.'), V(false, 'År 1930 kommer efter år 1990.'), V(false, 'En tidslinje kan kun handle om konger.'));

/* 4 Lys i mørket */
add('G2-620',
  Q('Hvem fejrer diwali?', 'hinduer | jøder | vikinger'),
  Q('Hvor mange aftener varer chanuka?', 'otte | én | fire'),
  Q('Hvad tænder mange i de fire uger før jul?', 'en adventskrans | et bål på stranden | fyrværkeri'),
  Q('Hvad går man i til Lucia den 13. december?', 'i optog | i vandet | i skoven efter bær'),
  V(true, 'Mange fester om vinteren har lys.'), V(true, 'Chanuka er en jødisk fest.'), V(false, 'Diwali er et andet ord for jul.'), V(false, 'Man tænder alle fire lys den første søndag i advent.'));
add('G2-195',
  Q('Hvad følger de vise mænd i Bibelens fortælling?', 'en stjerne | en flod | et kort'),
  Q('Hvad har de vise mænd med til barnet?', 'guld, røgelse og myrra | brød og fisk | en slæde'),
  Q('Hvilken konge taler de vise mænd med i Jerusalem?', 'Herodes | David | Salomon'),
  Q('I hvilken by finder de vise mænd barnet?', 'Betlehem | Nineve | København'),
  V(true, 'I Bibelen står der ikke, hvor mange de vise mænd er.'), V(true, 'N.F.S. Grundtvig skrev salmen »Dejlig er den himmel blå«.'), V(false, 'I fortællingen rejser de vise mænd hjem, før de har set barnet.'), V(false, 'I fortællingen bor Jesus på Herodes’ slot.'));
add('G2-194',
  Q('Hvem har en stald, hvor Maria og Josef kan sove?', 'værten | hyrden | de vise mænd'),
  Q('Hvem siger til hyrderne, at de ikke skal være bange?', 'englen | Josef | værten'),
  V(true, 'Et krybbespil er et skuespil om julen i Bibelen.'), V(true, 'Den, der styrer lyset, er også med i skuespillet.'), V(false, 'Man skal være kristen for at være med i et skuespil om julen.'), V(false, 'I krybbespillet er Maria og Josef konge og dronning.'));

/* 5 Det Gamle Testamente */
add('G2-030',
  Q('Hvad ser Abraham op på om natten?', 'stjernerne | et tårn | en fugl'),
  Q('Hvad hedder Abrahams og Saras lille søn?', 'Isak | Moses | David'),
  Q('Hvem fortæller om Abraham?', 'jøder, kristne og muslimer | kun kristne | kun jøder'),
  Q('Hvad bor Abraham og Sara i, mens de rejser?', 'et telt | et slot | et skib'),
  V(true, 'Ibrahim er et andet navn for Abraham.'), V(true, 'I fortællingen er Sara gammel, da hun får en søn.'), V(false, 'I fortællingen bliver Abraham hjemme hele sit liv.'), V(false, 'De tre religioner fortæller præcis den samme historie om Abraham.'));
add('G2-197',
  Q('Hvorfor er Josefs brødre misundelige?', 'Han får en flot kjortel. | Han kan svømme. | Han har en hest.'),
  Q('Hvad samler Josef til de dårlige år?', 'korn | guld | sten'),
  V(true, 'I fortællingen møder Josef sine brødre igen i Egypten.'), V(true, 'At tilgive betyder ikke, at det, der skete, var i orden.'), V(false, 'I fortællingen løber Josef hjem fra brønden samme aften.'), V(false, 'I fortællingen jager Josef sine sultne brødre væk.'));
add('G1-025',
  Q('Hvor bliver den lille Moses gemt?', 'i en kurv ved floden | i en brønd | i en hvals mave'),
  Q('Hvad beder Moses farao om?', 'at lade folket gå | at bygge et skib | at give ham en kjortel'),
  V(true, 'Til pesach fortæller jøder historien om Moses.'), V(true, 'I fortællingen siger farao nej mange gange.'), V(false, 'I fortællingen flyver folket over havet.'), V(false, 'I fortællingen er Moses farao i Egypten.'));
add('G2-196',
  Q('Hvad skal Jonas gøre i Nineve?', 'tale til folk i byen | købe fisk | bygge et hus'),
  Q('Hvor er Jonas i tre dage?', 'inde i en stor fisk | på et bjerg | i en kurv'),
  V(true, 'I fortællingen bliver der storm, mens Jonas sejler.'), V(true, 'I fortællingen får Jonas lov at prøve igen.'), V(false, 'I fortællingen går Jonas til Nineve med det samme.'), V(false, 'I fortællingen fanger Jonas fisken med en krog.'));

/* 6 Venner og nettet */
add('G2-810',
  Q('Du kom til at ødelægge din vens tegning. Hvad siger du?', '»Undskyld. Skal jeg hjælpe?« | »Den var alligevel grim.« | »Det var ikke mig.«'),
  Q('Hvad gør en god ven?', 'lytter til dig | fortæller din hemmelighed videre | bestemmer alting'),
  V(true, 'Man kan være uenige og stadig være venner.'), V(true, 'Man kan have brug for tid, før det er godt igen.'), V(false, 'Når man har sagt undskyld, skal den anden være glad med det samme.'), V(false, 'En god ven bliver sur, når du leger med andre.'));
add('G2-808',
  Q('Hvad er en jeg-sætning?', '»Jeg bliver ked af det, når I griner.« | »Du er dum.« | »Du skal flytte dig!«'),
  Q('Hvad er en du-sætning?', '»Du ødelægger det hele!« | »Jeg vil gerne have ro.« | »Jeg bliver bange i mørke.«'),
  V(true, 'En jeg-sætning kan fortælle, hvad man har brug for.'), V(true, 'En rolig stemme gør det lettere at lytte.'), V(false, '»Jeg synes, at du er dum« fortæller, hvad jeg føler.'), V(false, 'Man skal råbe, for at en jeg-sætning virker.'));
add('G2-809',
  Q('Du er i tvivl, om din ven er sur. Hvad er bedst?', 'at spørge ham | at gætte og gå hjem | at spørge en fremmed'),
  Q('Hvad kan vise, at et barn er bange?', 'Det gemmer sig og ryster. | Det hopper og jubler. | Det gaber og strækker sig.'),
  V(true, 'Man kan tage fejl af, hvordan en anden har det.'), V(true, 'Det er i orden at være vred.'), V(false, 'Når nogen smiler, er de altid glade.'), V(false, 'Det er i orden at slå, når man er vred.'));
add('G2-815',
  Q('En voksen siger, at du skal tie stille om noget, der gør dig bange. Hvad gør du?', 'fortæller det til en anden voksen | tier stille | venter, til jeg bliver stor'),
  Q('Hvad gør en voksen, man kan stole på?', 'lytter og hjælper | griner | siger, at du lyver'),
  V(true, 'Det er aldrig for sent at fortælle om en dårlig hemmelighed.'), V(true, 'En god hemmelighed kan være en gave, man har købt.'), V(false, 'En dårlig hemmelighed må man kun fortælle til sin mor.'), V(false, 'Når den første voksne ikke lytter, må man give op.'));
add('G2-816',
  Q('En, du ikke kender, vil have et billede af dig i et spil. Hvad gør du?', 'siger nej og viser det til en voksen | sender ét billede | sender et billede af en ven'),
  Q('Hvad skal du holde for dig selv på nettet?', 'min adresse | min yndlingsfarve | hvilken is jeg bedst kan lide'),
  Q('Du får en grim besked. Hvad gør du?', 'gemmer den og viser den til en voksen | svarer med noget grimt | sletter den og siger ikke noget'),
  Q('Hvem må kende din adgangskode?', 'mig og mine voksne | min bedste ven | alle i klassen'),
  V(true, 'Man kan ikke vide, hvem der skriver til en i et spil.'), V(true, 'Man skal spørge, før man deler et billede af en ven.'), V(false, 'Et barn får ballade, når det viser en grim besked til en voksen.'), V(false, 'Når nogen skriver, at han er otte år, så passer det.'));

/* 7 Jesus fortæller om at hjælpe */
add('G2-193',
  Q('Hvem stopper og hjælper manden i fortællingen?', 'samaritaneren | præsten | røverne'),
  Q('Hvor følger samaritaneren manden hen?', 'til en kro | til en kirke | til et skib'),
  Q('Hvad betyder »barmhjertig«?', 'at man hjælper andre | at man er stærk | at man er rig'),
  Q('Du ser en voksen ligge på fortovet. Hvad gør du?', 'henter en voksen, jeg kender | går hen til ham alene | går forbi'),
  V(true, 'I fortællingen går to forbi manden, før en stopper.'), V(true, 'Det er Jesus, der fortæller historien i Bibelen.'), V(false, 'I fortællingen vil samaritaneren have penge for at hjælpe.'), V(false, 'I fortællingen venter alle, at samaritaneren hjælper.'));
add('G2-192',
  Q('Hvorfor klatrer Zakæus op i et træ?', 'for at se Jesus | for at plukke æbler | for at gemme sine penge'),
  Q('Hvad lover Zakæus til sidst?', 'at give pengene tilbage | at flytte væk | at fælde træet'),
  V(true, 'I fortællingen kommer Jesus på besøg hos Zakæus.'), V(true, 'Man kan gøre noget godt igen ved at give det tilbage.'), V(false, 'I fortællingen er alle i byen glade for Zakæus fra begyndelsen.'), V(false, 'I fortællingen må Jesus kun besøge dem, der altid har været gode.'));
add('G2-032',
  Q('Din ven har tabt alle sine blyanter på gulvet. Hvad gør du efter den gyldne regel?', 'hjælper | griner | går min vej'),
  Q('Hvad skal du spørge dig selv om, når du følger den gyldne regel?', 'Hvordan ville jeg selv have det? | Hvad får jeg for det? | Hvem ser mig?'),
  V(true, 'Mange religioner har en regel, der ligner den gyldne regel.'), V(true, 'En anden kan ønske noget andet end jeg.'), V(false, 'Efter den gyldne regel må man slå igen.'), V(false, 'Den gyldne regel gælder kun for venner.'));
add('G2-125',
  Q('Hvilken sætning er et løfte?', '»Jeg lover at komme klokken tre.« | »Det regner i dag.« | »Min hund er brun.«'),
  Q('Hvilket løfte kan man holde?', 'at jeg afleverer din bog i morgen | at det aldrig regner mere | at du altid vinder'),
  V(true, 'Når man holder sine løfter, stoler andre på én.'), V(true, 'Man må gerne sige, at man ikke kan love noget.'), V(false, 'Man skal holde et løfte om at tie stille, når nogen er i fare.'), V(false, 'Når man ikke kan holde et løfte, er det bedst at gemme sig.'));

/* 8 Penge, reklamer og job */
add('G2-676',
  Q('Du har 25 kroner. Hvad kan du købe?', 'en bolle til 14 kroner | en bog til 60 kroner | en bold til 40 kroner'),
  Q('Du har 40 kroner. Hvad har du ikke råd til?', 'et spil til 75 kroner | en is til 18 kroner | en saft til 12 kroner'),
  Q('Du køber et hæfte til 7 kroner og betaler med 10 kroner. Hvad får du tilbage?', '3 kroner | 7 kroner | 17 kroner'),
  Q('Du sparer 10 kroner op om ugen. Hvor længe går der, før du har 30 kroner?', 'tre uger | én uge | ti uger'),
  V(true, 'Når man sparer op, gemmer man penge til senere.'), V(true, 'Man kan kun bruge den samme krone én gang.'), V(false, 'Alle børn får lommepenge.'), V(false, 'Når noget er på tilbud, har man altid råd til det.'));
add('G2-677',
  Q('Hvilken sætning kan man undersøge?', 'Skoene koster 200 kroner. | Skoene er verdens sejeste! | Alle vil elske dine sko!'),
  Q('Hvad er et lokkeord?', '»Fantastisk!« | »to kilo« | »åbent til klokken fem«'),
  V(true, 'En reklame vil have os til at købe noget.'), V(true, 'En film på nettet kan også være en reklame.'), V(false, 'Et skema på væggen i klassen er en reklame.'), V(false, 'Når der står »kun i dag«, skal man købe det med det samme.'));
add('G1-667',
  Q('Hvad er løn?', 'penge for arbejde | penge, man finder | en fødselsdagsgave'),
  Q('Hvad er skat med til at betale?', 'skolen | naboens ferie | en kage til en fest'),
  V(true, 'En frivillig arbejder uden at få løn.'), V(true, 'Vejene er betalt af os alle sammen.'), V(false, 'Det er ikke rigtigt arbejde at passe sit lille barn.'), V(false, 'Biblioteket er gratis for alle, fordi bøgerne ikke koster noget.'));
add('G2-627',
  Q('Hvad er et redskab?', 'en sav | at måle | at lytte'),
  Q('Hvad er en evne?', 'at klippe hår | en saks | en grydeske'),
  V(true, 'Man bliver bedre til noget ved at øve sig.'), V(true, 'En kvinde kan være tømrer.'), V(false, 'Den, der har en guitar, kan også spille på den.'), V(false, 'Kun mænd kan være ingeniører.'));

/* 9 Livets fester, tro og kirkens rum */
add('G2-126',
  Q('Hvad sker der ved en dåb?', 'Der kommer vand på barnets hoved. | To voksne får ringe på. | Der bliver lagt blomster på en kiste.'),
  Q('Hvad sker der ved et bryllup?', 'To mennesker bliver gift. | En baby får vand på hovedet. | Familien siger farvel til en død.'),
  Q('Hvor gammel er man cirka, når man bliver konfirmeret?', '14 år | 4 år | 40 år'),
  Q('Hvor kan man blive gift uden en præst?', 'på rådhuset | i bussen | på biblioteket'),
  V(true, 'Man kan få sit navn uden at blive døbt.'), V(true, 'En begravelse kan holdes uden for kirken.'), V(false, 'Man skal være gift for at være en familie.'), V(false, 'Alle i Danmark bliver konfirmeret.'));
add('G2-191',
  Q('Hvad hører Jesus’ venner i huset i pinsefortællingen?', 'en lyd som en stærk vind | en klokke | en hest'),
  Q('Hvad ligner det, de ser i pinsefortællingen?', 'små flammer | snefnug | fisk'),
  V(true, 'I pinsefortællingen forstår folk fra mange lande, hvad der bliver sagt.'), V(true, 'Pinsen kommer efter påsken.'), V(false, 'I pinsefortællingen brænder huset ned.'), V(false, 'I pinsen finder børn mandler i risengrøden.'));
add('G2-752',
  Q('Hvad er de fleste gamle landsbykirker bygget af?', 'sten | pap | glas'),
  Q('Hvad hænger oppe i kirkens tårn?', 'klokkerne | gravstenene | døbefonten'),
  V(true, 'Et kirketårn kan være yngre end resten af kirken.'), V(true, 'Et kalkmaleri er et billede på en væg eller et loft i kirken.'), V(false, 'De fleste gamle kirker er bygget i år 2000.'), V(false, 'I en gammel kirke var vinduerne først meget store.'));
add('G1-023',
  Q('Hvornår spiser voksne, der faster i ramadanen?', 'når solen er gået ned | midt på dagen | kun om søndagen'),
  Q('Hvad fejrer mange muslimer, når ramadanen er slut?', 'eid al-fitr | pinse | jul'),
  V(true, 'Børn behøver ikke at faste i ramadanen.'), V(true, 'Ramadanen følger månen og ligger på nye datoer hvert år.'), V(false, 'Ramadanen varer kun én dag.'), V(false, 'Alle muslimske familier fejrer eid på præcis den samme måde.'));
add('G2-751',
  P('I hvilken bygning mødes muslimer?', 'su/moske=(moskeen) | g:kirke=(kirken) | su/synagoge=(synagogen)'),
  P('I hvilken bygning mødes jøder?', 'su/synagoge=(synagogen) | g:kirke=(kirken) | su/moske=(moskeen)'),
  Q('Hvad hedder muslimernes hellige bog?', 'Koranen | Bibelen | Toraen'),
  Q('Hvilket tegn hører til kristendommen?', 'korset | davidsstjernen | halvmånen'),
  V(true, 'I kirken, synagogen og moskeen kommer folk for at bede.'), V(true, 'Mange mennesker i Danmark har ingen religion.'), V(false, 'Davidsstjernen er et tegn for islam.'), V(false, 'Kristne og jøder mødes i den samme slags bygning hver uge.'));
return T;
};

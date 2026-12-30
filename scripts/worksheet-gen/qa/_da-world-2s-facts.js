/**
 * _da-world-2s-facts.js: every closed item of batch da-world-2s (kind | heading | row => right~wrong/wrong), read one by one by the author on 30 December 2026
 * against da/world-2s/SOURCES.md; PLACE: where the thing lies in the drawing (looked at on the sheets); SEQ: what comes before what.
 * What hangs on the drawing of one copy (votes, degrees, birds, the map, the postcard) is worked out again in verify-da-world-2s.js.
 */
'use strict';
const FACTS = {
 "G2-614": {
  "tf|Hjælper det, når klassen laver en aftale? Sæt ring om.": {
   "Vi taler én ad gangen. #da2s-sw-handupp": "ja",
   "Den stærkeste bestemmer. #da2s-sk-knuffar": "nej",
   "Alle får lov til at sige noget. #da2s-szn-mening": "ja",
   "Vi spørger: »Hvorfor synes du det?« #da2s-sk-fraga": "ja",
   "Nogle bliver holdt udenfor. #da2s-sk-tittarpa": "nej",
   "Vi stemmer, hvis vi er uenige. #recht-mitbestimmung": "ja",
   "Vi råber i munden på hinanden. #da2s-sy6-parlenttous": "nej",
   "Vi griner ad en andens idé. #da2s-sm-nauraaruoalle": "nej"
  },
  "match|Hvilken grund passer til meningen? Træk streger.": {
   "Jeg synes, vi skal læse højt hver dag,": "fordi gode historier gør mig glad.",
   "Jeg synes, vinduet skal stå åbent,": "fordi der er varmt herinde.",
   "Jeg synes, vi skal have en plante,": "fordi klassen mangler noget grønt.",
   "Jeg synes, vi skal have flere bolde,": "fordi mange vil spille fodbold.",
   "Jeg synes, vi skal hviske,": "fordi nogle stadig regner.",
   "Jeg synes, vi skal feje gulvet,": "fordi der ligger sand overalt."
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Du mener noget andet end din ven. Hvad kan du sige?": "»Jeg er uenig, fordi jeg gerne vil være ude.«~»Din idé er dum, og du ved slet ingenting om det.«/»Så leger jeg aldrig med dig mere.«",
   "Hvem gælder aftalen for?": "alle i klassen~kun de største børn/kun dem, der larmer",
   "Aftalen virker ikke. Hvad gør vi?": "Vi ser på den sammen og laver den om.~Vi river den ned og siger ingenting./Vi skælder alle dem ud, der har glemt den.",
   "Hvorfor siger man »fordi«?": "Så forstår de andre, hvad jeg mener.~Så får jeg min vilje, når vi stemmer./Så må de andre ikke svare.",
   "En ven siger sin mening. Hvad gør du?": "Jeg lytter, til han er færdig.~Jeg går hen til et andet bord./Jeg siger min egen mening højere."
  },
  "fill|Skriv det ord, der mangler.": {
   "Når jeg giver en grund, bruger jeg ordet": "fordi",
   "Det, vi alle har sagt ja til, er vores": "aftale",
   "Når vi mener det samme, er vi": "enige",
   "Når vi mener noget forskelligt, er vi": "uenige",
   "Når jeg siger, hvad jeg synes, siger jeg min": "mening"
  }
 },
 "G2-747": {
  "tf|Er vi gode mod mindretallet? Sæt ring om.": {
   "Vi spørger, hvad der var vigtigt for dem.": "ja",
   "Næste gang prøver vi deres idé.": "ja",
   "Alle er med til det, vi valgte.": "ja",
   "Dem, der tabte, skal rydde op alene.": "nej",
   "Vi råber: »Ha ha, I tabte!«": "nej",
   "Dem, der tabte, må ikke være med.": "nej",
   "Vi lader, som om vi ikke hører dem.": "nej",
   "De må stadig sige, hvad de mener.": "ja"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Klassen ønsker flere bolde til hele skolen. Hvem kan man sige det til?": "elevrådet~buschaufføren/mindretallet",
   "Hvad er et flertal?": "mere end halvdelen~alle på nær én/dem, der råber højest",
   "Hvad gør man, når man har tabt en afstemning?": "Man er med, også når man er lidt skuffet.~Man går hjem og kommer ikke i skole dagen efter./Man river tavlen ned.",
   "Hvad er bedst, før man stemmer?": "at høre, hvad alle mener~at bestemme det hele selv/at love slik til dem, der er enige"
  },
  "fill|Skriv det ord, der mangler.": {
   "Mere end halvdelen er et": "flertal",
   "Elever, der er valgt af klasserne, sidder i": "elevrådet",
   "Mindre end halvdelen er et": "mindretal"
  }
 },
 "G2-615": {
  "sort|Er det en lov eller en regel derhjemme? Sæt ring om.": {
   "Ingen må slå et barn. #recht-schutz": "lov",
   "Man skal have sele på i bilen. #da2s-szn-bilbelte": "lov",
   "Far skal læse højt hver aften. #da2s-sk-saga": "regel derhjemme",
   "Alle børn skal have undervisning. #recht-bildung": "lov",
   "Den mindste skal børste tænder først. #da2s-sk-borsta": "regel derhjemme",
   "Vi skal tænde lys om fredagen. #da2s-om-lysestage": "regel derhjemme",
   "Små børn skal sidde i en autostol. #da2s-ozy-bilstol": "lov",
   "Jeg skal gå ud med pap om lørdagen. #da2s-sk-sorterar": "regel derhjemme",
   "Bilen skal holde for rødt lys. #da2s-sm-trafiklys": "lov",
   "Alle skal sidde ved bordet klokken seks. #da2s-sp-lunch": "regel derhjemme",
   "Bilen skal holde for rødt lys.": "lov",
   "Alle børn skal have undervisning.": "lov",
   "Jeg skal gå ud med pap om lørdagen.": "regel derhjemme",
   "Man skal have sele på i bilen.": "lov",
   "Vi skal tænde lys om fredagen.": "regel derhjemme",
   "Den mindste skal børste tænder først.": "regel derhjemme",
   "Små børn skal sidde i en autostol.": "lov",
   "Far skal læse højt hver aften.": "regel derhjemme",
   "Alle skal sidde ved bordet klokken seks.": "regel derhjemme",
   "Ingen må slå et barn.": "lov"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Må forældre slå deres børn?": "nej, aldrig~ja, derhjemme/ja, lidt",
   "Hvem laver lovene i Danmark?": "Folketinget~politiet/skolens ledelse",
   "Hvem skal følge en lov?": "alle i hele landet~kun de voksne/kun dem, der har lyst til det",
   "Hvem bestemmer reglerne i en familie?": "de voksne~Folketinget/naboerne på den anden side"
  },
  "ask|Hvorfor har vi loven? Sæt kryds.": {
   "Hvorfor skal alle børn have undervisning?": "Så lærer alle at læse, skrive og regne.~Så er der nogen til at feje skolegården./Så slipper børn for at lege.",
   "Hvorfor må ingen slå et barn?": "Alle børn har ret til at være trygge.~Børn kan løbe hurtigere end voksne./Det er kun forbudt, når nogen ser det.",
   "Hvorfor skal man have sele på i bilen?": "Den holder på mig, hvis bilen bremser hårdt.~Den får bilen til at køre lige./Den gør sædet varmt og blødt, når det er vinter.",
   "Hvorfor skal alle holde for rødt lys?": "Så kan de andre komme sikkert over vejen.~Så bliver lyset meget hurtigere grønt igen./Så bruger bilen mere benzin."
  },
  "fill|Skriv det ord, der mangler.": {
   "I Danmark gælder en lov for": "alle",
   "Den, der bryder en lov, kan få en": "bøde",
   "Lovene i Danmark bliver lavet i": "Folketinget",
   "En regel derhjemme gælder kun for": "familien"
  }
 },
 "G2-748": {
  "tf|Viser vi, at alle er lige meget værd? Sæt ring om.": {
   "Vi lytter til hinanden. #da2s-szn-mening": "ja",
   "Vi inviterer alle. #da2s-sk-bjuder": "ja",
   "Vi griner ad en andens madpakke. #da2s-sm-nauraaruoalle": "nej",
   "Vi lader et barn stå alene hver dag. #da2s-sk-ensam": "nej",
   "Vi hjælper den, der har brug for det. #da2s-sk-hjalpupp": "ja",
   "Vi hvisker om et barn, så barnet kan høre det. #da2s-sk-tittarpa": "nej",
   "Vi spørger: »Vil du være med?« #da2s-sk-fraga": "ja",
   "Vi vælger en leg, hvor alle kan være med. #maedchen-rollstuhl": "ja",
   "Vi griner, når nogen siger noget forkert. #da2s-sk-skrattar": "nej"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "En dreng læser højt, og det går langsomt. Hvad gør klassen?": "Vi lytter og giver ham god tid.~Vi siger ordene, før han når det./Vi sukker højt.",
   "Et barn i kørestol vil være med i fangeleg. Hvad gør I?": "Vi spørger barnet, hvordan legen kan blive god.~Vi lader altid barnet være dommer./Vi siger, at det ikke kan lade sig gøre.",
   "En dreng bruger høreværn, når der er larm. Hvad er bedst?": "Det er helt i orden, for det hjælper.~Han skal tage det af, for ingen andre har høreværn på./Vi prøver at tage det fra ham.",
   "Hvad betyder »lige meget værd«?": "at alle er lige vigtige~at alle er lige høje/at alle kan det samme",
   "En ny pige taler kun lidt dansk. Hvad gør du?": "Jeg viser hende legen og tager hende med.~Jeg taler til hende, som om hun var en baby./Jeg venter, til hun kan tale som os."
  },
  "fill|Skriv det ord, der mangler.": {
   "Alle børn har de samme": "rettigheder",
   "Den, der er ny, har brug for en": "ven",
   "Når alle kan være med, er der ingen, der er": "udenfor",
   "Vi er ikke ens, men vi er lige meget": "værd"
  }
 },
 "G2-138": {
  "match|Jeg har ret til … Hvilken rettighed passer? Træk streger.": {
   "#recht-spiel": "at lege",
   "#recht-bildung": "at gå i skole",
   "#recht-mitbestimmung": "at sige min mening",
   "#recht-gesundheit": "at få hjælp, når jeg er syg",
   "#recht-schutz": "at være tryg",
   "#recht-privatsphaere": "at have noget for mig selv"
  },
  "ask|Hvem kan hjælpe? Hvad gør du? Sæt kryds.": {
   "Du vil tale med en voksen, som ikke kender dig. Hvem kan du ringe til?": "BørneTelefonen 116 111~en spiller fra et spil på nettet/et nummer, jeg finder på",
   "Du bliver holdt udenfor i hvert frikvarter. Hvem siger du det til?": "min lærer~børnene i en anden by/ingen",
   "Den første voksne gør ingenting. Hvad gør du?": "Jeg siger det til en anden.~Jeg klarer det helt alene næste gang./Jeg siger det aldrig mere.",
   "Du har tit ondt i maven i skolen. Hvem kan hjælpe?": "sundhedsplejersken~en fremmed ved kiosken/en ny ven på nettet",
   "Du er ked af det i SFO’en. Hvem går du til?": "en pædagog~den mindste i børnehaven/en fremmed på vejen"
  },
  "ask|Hvilken rettighed er brudt? Sæt kryds.": {
   "Et barn skal blive hjemme og passe huset hver dag.": "retten til at gå i skole~retten til at have en mening/retten til privatliv",
   "En voksen slår et barn.": "retten til at være tryg~retten til at gå i skole/retten til at have en mening",
   "Et barn skal arbejde hele dagen og har aldrig fri.": "retten til at lege~retten til at have en mening/retten til privatliv",
   "Nogen læser din dagbog uden lov.": "retten til privatliv~retten til at gå i skole/retten til at lege",
   "Ingen voksne spørger børnene om noget, der handler om dem.": "retten til at have en mening~retten til privatliv/retten til sundhed",
   "Et barn er meget sygt, men ingen gør noget ved det.": "retten til sundhed~retten til at gå i skole/retten til at lege"
  },
  "fill|Skriv det ord, der mangler.": {
   "Alle børn har de samme": "rettigheder",
   "Man må altid sige nej til en dårlig": "hemmelighed",
   "Nummeret 116 111 er til": "BørneTelefonen",
   "Den, der undersøger dig, når du er syg, er en": "læge"
  }
 },
 "G2-817": {
  "sort|Sladrer man, eller henter man hjælp? Sæt ring om.": {
   "»Han har kørt en ekstra tur på cyklen.« #da2s-sk-cyklar": "sladre",
   "»De bliver ved med at skubbe ham.« #da2s-sk-knuffar": "hente hjælp",
   "»Hun tog den største småkage.« #bakery/cookie": "sladre",
   "»Han er faldet og kan ikke gå.« #kind-hingefallen": "hente hjælp",
   "»Han står alene i hvert frikvarter.« #da2s-sk-ensam": "hente hjælp",
   "»Hun har taget den bold, jeg ville have.« #toys/ball": "sladre",
   "»Han græder og vil ikke sige hvorfor.« #da2s-sk-grater": "hente hjælp",
   "»De har bygget et slot uden at spørge mig.« #da2s-sk-sandlada": "sladre",
   "»Hun har glemt sin hue igen.« #da2s-sk-langthar": "sladre",
   "»Han har kørt en ekstra tur på cyklen.«": "sladre",
   "»Han står alene i hvert frikvarter.«": "hente hjælp",
   "»Hun tog den største småkage.«": "sladre",
   "»De har bygget et slot uden at spørge mig.«": "sladre",
   "»Han græder og vil ikke sige hvorfor.«": "hente hjælp",
   "»Hun har taget den bold, jeg ville have.«": "sladre",
   "»De bliver ved med at skubbe ham.«": "hente hjælp",
   "»Han er faldet og kan ikke gå.«": "hente hjælp",
   "»Hun har glemt sin hue igen.«": "sladre"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Du er i tvivl. Hvad er bedst?": "at sige det til en voksen~at glemme det igen/at vente en uge og se, hvad der sker",
   "Hvornår skal man sige det til en voksen?": "når nogen har brug for hjælp~når nogen har fået en ny jakke/når nogen vinder et spil",
   "Nogen siger: »Du sladrer!« Men et barn er i fare. Hvad gør du?": "Jeg henter en voksen alligevel.~Jeg går min vej./Jeg siger undskyld til dem og går.",
   "Hvad vil den, der sladrer?": "skaffe en anden problemer~finde en leg til alle/hjælpe et barn, der er ked af det"
  },
  "ask|Hvad siger du til den voksne? Sæt kryds.": {
   "En ven har fundet en kniv i skolegården. Hvad siger du?": "»Der ligger en kniv. Vi har ikke rørt den.«~»Han må ikke få kniven, for jeg så den først.«/»Jeg har en hemmelighed, du ikke må få at vide.«",
   "Alma sidder alene og græder. Hvad siger du?": "»Alma græder. Kan du gå med hen til hende?«~»Alma græder, fordi hun er en tudemarie.«/»Alma vil ikke lege min leg, og det er dumt.«",
   "To store bliver ved med at tage huen fra en lille. Hvad siger du?": "»De tager hans hue hver dag. Vil du hjælpe?«~»De er dumme. Skæld dem ud!«/»Han kan bare tage en anden hue på i morgen.«",
   "Bilal er faldet ned fra legetårnet. Hvad siger du?": "»Kom hurtigt! Bilal er faldet og kan ikke gå.«~»Bilal er faldet, fordi han er så klodset.«/»Vi leger ved legetårnet, og det hele går fint.«"
  }
 },
 "G2-117": {
  "match|Barnet kører væk fra dig. Hvad viser armen? Træk streger.": {
   "#da2s-sm-tegnv": "»Jeg svinger til venstre.«",
   "#da2s-sm-tegns": "»Jeg stopper.«",
   "#da2s-sm-tegnh": "»Jeg svinger til højre.«"
  },
  "tf|Er det sikkert på cykel? Sæt ring om.": {
   "Jeg stopper for rødt lys.": "ja",
   "Jeg trækker cyklen over fodgængerfeltet.": "ja",
   "Jeg har en ven stående på bagagebæreren.": "nej",
   "Jeg kører på cykelstien i den forkerte retning.": "nej",
   "Jeg kører hurtigt hen over fortovet.": "nej",
   "Jeg kigger på en telefon, mens jeg kører.": "nej",
   "Jeg ringer med klokken, når nogen skal høre mig.": "ja",
   "Jeg har hjelm på.": "ja",
   "Jeg kører i mørke uden lygter.": "nej",
   "Jeg ser mig tilbage, før jeg svinger.": "ja",
   "Jeg kører uden hænder på styret.": "nej",
   "Jeg kører på cykelstien i højre side.": "ja"
  },
  "ask|Barnet kører væk fra dig. Hvad viser det? Sæt kryds.": {
   "Hvad viser barnet? #da2s-sm-tegnh": "Jeg svinger til højre.~Jeg stopper./Jeg svinger til venstre.",
   "Hvad viser barnet nu? #da2s-sm-tegnv": "Jeg svinger til venstre.~Jeg kører ligeud./Jeg stopper./Jeg svinger til højre.",
   "Hvad viser barnet? #da2s-sm-tegns": "Jeg stopper.~Jeg kører ligeud./Jeg svinger til højre./Jeg svinger til venstre.",
   "Hvad viser barnet nu? #da2s-sm-tegnh": "Jeg svinger til højre.~Jeg kører ligeud./Jeg stopper./Jeg svinger til venstre.",
   "Hvad viser barnet? #da2s-sm-tegnv": "Jeg svinger til venstre.~Jeg stopper./Jeg svinger til højre.",
   "Hvad viser barnet nu? #da2s-sm-tegns": "Jeg stopper.~Jeg svinger til højre./Jeg svinger til venstre.",
   "Hvad viser barnet? #da2s-sm-ligeud": "Jeg kører ligeud.~Jeg stopper./Jeg svinger til højre."
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad gør du, før du svinger?": "Jeg ser mig tilbage og viser tegn.~Jeg lukker øjnene og drejer./Jeg svinger og viser tegn bagefter.",
   "Hvor på cykelstien kører du?": "i højre side~i venstre side/midt på, så ingen kan komme forbi",
   "Hvorfor har du hjelm på?": "Den passer på hovedet, hvis du vælter.~Den får cyklen til at køre hurtigere./Den holder regnen ude af cyklen.",
   "En fodgænger går på cykelstien. Hvad gør du?": "Jeg ringer med klokken og kører langsomt.~Jeg kører tæt forbi uden at sige noget./Jeg skubber til hende med styret.",
   "Hvad skal du have tændt, når det er mørkt?": "både forlygte og baglygte~kun en lommelygte i tasken/kun lampen derhjemme"
  }
 },
 "G2-680": {
  "tf|Er det sikkert? Sæt ring om.": {
   "Vi venter et stykke fra kanten. #haltestelle-richtig": "ja",
   "Jeg holder fast, når jeg står op. #im-bus-festhalten": "ja",
   "Vi skubber, når bussen kommer. #haltestelle-draengeln": "nej",
   "Jeg spænder selen, når der er en. #da2s-szn-bussbelte": "ja",
   "Jeg danser, mens bussen kører. #da2s-szn-staarbuss": "nej",
   "Jeg bliver siddende, til bussen holder. #da2s-sw-buss": "ja",
   "Jeg løber ud foran bussen. #da2s-szn-forbuss": "nej",
   "Tasken står på gulvet ved mine fødder.": "ja",
   "Jeg skubber mig først ind ad døren.": "nej",
   "Jeg trykker på stop i god tid.": "ja",
   "Jeg venter, til bussen er kørt, før jeg går over vejen.": "ja",
   "Jeg løber rundt mellem sæderne.": "nej",
   "De andre får lov til at komme ud først.": "ja",
   "Jeg trykker på knapperne for sjov.": "nej",
   "Jeg går over vejen lige bag bussen.": "nej"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor holder du fast, når du står op?": "Bussen kan bremse hårdt.~Så bliver stangen varm./Så kører bussen hurtigere.",
   "Hvorfor står du et stykke fra kanten?": "Bussen kører tæt forbi kanten.~Kanten er lavet til hunde./Så ser bussen meget flottere ud.",
   "Hvorfor skal de andre ud, før du går ind?": "Så er der plads til dig.~Så er turen gratis./Så kører chaufføren uden dig.",
   "Hvorfor går du aldrig ud foran bussen?": "Bilerne kan ikke se dig, for bussen står i vejen.~Bussen kan blive våd./Så når du ikke at vinke til chaufføren, før bussen kører.",
   "Bolden triller ud på vejen ved stoppestedet. Hvad gør du?": "Jeg bliver stående og siger det til en voksen.~Jeg beder min lillebror om at hente den./Jeg løber ud og henter den hurtigt."
  },
  "ask|Hvorfor? Sæt kryds.": {
   "Hvorfor holder du fast, når du står op?": "Bussen kan bremse hårdt.~Så bliver stangen varm./Så kører bussen hurtigere.",
   "Hvorfor skal de andre ud, før du går ind?": "Så er der plads til dig.~Så er turen gratis./Så kører chaufføren uden dig.",
   "Hvorfor går du aldrig ud lige foran bussen?": "Bilerne kan ikke se dig, for bussen står i vejen.~Bussen kan blive våd./Så når du ikke at vinke til chaufføren, før bussen kører.",
   "Hvorfor står du et stykke fra kanten?": "Bussen kører tæt forbi kanten.~Kanten er lavet til hunde./Så ser bussen meget flottere ud.",
   "Bolden triller ud på vejen ved stoppestedet. Hvad gør du?": "Jeg bliver stående og siger det til en voksen.~Jeg beder min lillebror om at hente den./Jeg løber ud og henter den hurtigt."
  }
 },
 "G2-684": {
  "sort|Er ilden nyttig eller farlig? Sæt ring om.": {
   "Vi bager snobrød over bålet. #camping/campfire": "nyttig",
   "Lyset står tæt på gardinet. #kerze-am-vorhang": "farlig",
   "Bålet varmer os, og vi holder god afstand. #sankthans-baal": "nyttig",
   "Et barn leger med tændstikker. #streichhoelzer": "farlig",
   "Adventskransen giver lys, og en voksen passer på den. #adventskrans-fire-lys": "nyttig",
   "Der går ild i huset. #da2s-sm-huset_brenner": "farlig",
   "Brændekomfuret varmer køkkenet op. #da2s-ow-vedspis": "nyttig",
   "Lyset i stagen lyser op på bordet. #da2s-om-lysestage": "nyttig"
  },
  "ask|Hvad gør du? Hvad er rigtigt? Sæt kryds.": {
   "Røgalarmen hyler. Hvad gør du?": "Jeg går ud og bliver ude.~Jeg gemmer mig under sengen./Jeg henter mit legetøj først.",
   "Hvem tænder bålet?": "en voksen~den, der kommer først/det største barn",
   "Du finder en æske tændstikker. Hvad gør du?": "Jeg giver dem til en voksen.~Jeg prøver, om de virker./Jeg putter dem i min lomme.",
   "Et lys brænder i et rum, hvor der ikke er nogen. Hvad gør du?": "Jeg henter en voksen.~Jeg lader det brænde./Jeg løfter lyset og går med det.",
   "Hvor skal et stearinlys stå?": "i en stage, langt fra gardinet~på en avis i vinduet bag gardinet/på gulvet ved sengen"
  },
  "fill|Skriv det ord, der mangler.": {
   "Den, der tænder ilden, er en": "voksen",
   "Den hyler, når der er røg:": "røgalarmen",
   "Man sætter et stearinlys i en": "stage",
   "Den varmer stuen, når der er ild i den:": "brændeovnen",
   "Når det brænder, ringer man": "1-1-2"
  }
 },
 "G2-685": {
  "tf|Er det klogt, når alarmen lyder? Sæt ring om.": {
   "Vi bliver sammen hele tiden.": "ja",
   "Jeg går ind igen efter min taske.": "nej",
   "Vi gemmer os under bordene.": "nej",
   "Vi skubber for at komme først ud.": "nej",
   "Jeg henter først min jakke.": "nej",
   "Vi lytter til læreren.": "ja",
   "Vi venter ude, til vi får besked.": "ja",
   "Vi går roligt ud på række.": "ja"
  },
  "ask|Hvorfor? Hvad gør du? Sæt kryds.": {
   "Du er på toilettet, når alarmen lyder. Hvad gør du?": "Jeg går ud sammen med den nærmeste voksne.~Jeg går tilbage til klassen og sætter mig./Jeg venter på toilettet, til det er slut.",
   "Hvorfor lader vi taskerne ligge?": "Så kommer vi hurtigere ud.~Så bliver taskerne ikke våde./Så har vi noget at lege med ude.",
   "Hvorfor lukker læreren døren?": "Så holder den røgen tilbage.~Så bliver der varmt i klassen./Så kan ingen se rodet.",
   "Hvorfor bliver vi talt?": "Så ved læreren, om alle er ude.~Så lærer vi tallene bedre./Så ved vi, hvem der er hurtigst."
  }
 },
 "G2-686": {
  "tf|Skal man ringe 1-1-2? Sæt ring om.": {
   "To biler er kørt ind i hinanden, og folk er kommet til skade. #da2s-sk-krock": "ja",
   "Et barn er faldet gennem isen. #da2s-sk-isvak": "ja",
   "Linealen er gået i stykker. #da2s-sk-bruten": "nej",
   "Det brænder i et hus. #da2s-sm-huset_brenner": "ja",
   "Jeg kan ikke sove. #da2s-ox2-lampslackt": "nej",
   "To venner er uenige om gyngen. #da2s-sk-b1": "nej",
   "En voksen er faldet om og svarer ikke. #da2s-sk-medvetslos": "ja",
   "Bamsen er faldet på jorden. #da2s-sk-tappat": "nej",
   "En voksen er faldet om og svarer ikke.": "ja",
   "Bamsen er faldet på jorden.": "nej",
   "To venner er uenige om gyngen.": "nej",
   "Jeg kan ikke sove.": "nej",
   "To biler er kørt ind i hinanden, og folk er kommet til skade.": "ja",
   "Et barn er faldet gennem isen.": "ja",
   "Det brænder i et hus.": "ja",
   "Linealen er gået i stykker.": "nej"
  },
  "match|Hvilket svar passer? Træk streger.": {
   "Hvad er der sket?": "En dreng er faldet ned fra et træ og kan ikke rejse sig.|Det brænder i en skraldespand ved en butik.|Min mormor er faldet om og svarer ikke.|En cyklist er ramt af en bil.|Der kommer røg ud af en kælder.",
   "Hvem er du?": "Jeg hedder Sara og er 8 år.|Jeg hedder Omar og er 8 år.|Jeg hedder Liva og er 9 år.|Jeg hedder Emil og er 8 år.|Jeg hedder Aya og er 9 år.",
   "Hvor er du?": "I parken ved Møllevej 4.|På Strandgade 12.|På Birkevej 7, 1. sal.|På Skolegade ud for nummer 3.|På Havnevej 20.",
   "Hvilket nummer ringer du fra?": "min mors telefon"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvornår må du lægge på?": "når de siger, at jeg må~når jeg bliver træt i armen/når jeg har sagt mit navn",
   "Hvem taler du med, når du ringer 1-1-2?": "alarmcentralen~min nabo/skolens kontor",
   "Der er en voksen lige ved siden af dig. Hvad gør du først?": "Jeg kalder på den voksne.~Jeg går hjem og siger ingenting./Jeg venter, til den voksne ser det selv.",
   "Du ved ikke, hvad vejen hedder. Hvad gør du?": "Jeg fortæller, hvad jeg kan se.~Jeg finder på et navn./Jeg lægger på og venter en halv time.",
   "Du er bange, og stemmen ryster. Hvad gør du?": "Jeg ringer alligevel og taler langsomt.~Jeg sender et billede til en ven./Jeg venter, til jeg er helt rolig igen."
  }
 },
 "G2-198": {
  "tf|Er det klogt, når nogen er kommet til skade? Sæt ring om.": {
   "Jeg råber på en voksen.": "ja",
   "Jeg løber hjem uden at sige noget.": "nej",
   "Jeg ser mig om, før jeg går derhen.": "ja",
   "Jeg giver Mikkel noget at spise.": "nej",
   "Jeg griner og filmer det.": "nej",
   "Jeg taler roligt og venligt.": "ja",
   "Jeg løfter Yusuf op og bærer ham.": "nej",
   "Jeg bliver hos den, der er kommet til skade.": "ja",
   "Jeg giver Yusuf noget at spise.": "nej",
   "Jeg løfter Mikkel op og bærer ham.": "nej"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad gør man allerførst?": "Man ser, om der er farligt.~Man henter et tæppe og en pude./Man skriver sit navn.",
   "Hvorfor lægger man et tæppe over den, der er kommet til skade?": "Den, der ligger stille, bliver hurtigt kold.~Så er ulykken ikke sket./Tæppet skal gemme personen, så ingen kan se noget.",
   "Hvad er vigtigst for et barn at gøre?": "at få fat i en voksen~at gå videre med legen/at være modig og klare det alene",
   "Hvorfor siger man: »Kan du høre mig?«": "Så ved man, om personen svarer.~Så lærer man et nyt ord./Så rejser personen sig med det samme."
  },
  "tf|Skal man ringe 1-1-2? Eller er det nok at hente en voksen? Sæt ring om.": {
   "En cyklist er ramt af en bil og bløder meget.": "1-1-2",
   "Noah har stødt sin albue og er lidt ked af det.": "voksen",
   "Lise har fået en lille skramme på knæet.": "voksen",
   "Ida har tabt en tand i æblet.": "voksen",
   "Omar har fået sand i skoen.": "voksen",
   "En mand er faldet om på gaden og svarer ikke.": "1-1-2",
   "En dreng får ikke luft.": "1-1-2",
   "En pige er faldet ned fra et højt træ og kan ikke bevæge benet.": "1-1-2"
  }
 },
 "G2-030": {
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Sara ler af glæde.": "rigtigt",
   "De sejler med et stort skib.": "forkert",
   "Abraham og Sara er børn.": "forkert",
   "Abraham tæller sandkornene på stranden.": "forkert",
   "Sara får en kamel i gave.": "forkert",
   "Abraham og Sara bor i telt.": "rigtigt",
   "Gud lover Abraham en stor familie.": "rigtigt",
   "Abraham tror på løftet.": "rigtigt"
  },
  "match|Hvad hører sammen? Træk streger.": {
   "Muslimer læser om Abraham i": "Koranen",
   "På arabisk hedder Abraham": "Ibrahim",
   "Kristne læser om Abraham i": "Bibelen",
   "Abrahams og Saras søn hedder": "Isak",
   "Jøder læser om Abraham i": "Toraen"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvem fortæller om Abraham?": "jøder, kristne og muslimer~kun folk i det gamle Grækenland/kun kristne",
   "Hvad lover Gud Abraham?": "en stor familie~et slot af guld/et stort skib",
   "Hvorfor er det svært at tro på løftet?": "Abraham og Sara er gamle.~De har allerede mange børn./Der er ingen stjerner på himlen."
  },
  "fill|Skriv det ord, der mangler.": {
   "Om natten ser Abraham på": "stjernerne",
   "Jødernes hellige skrift hedder": "Toraen",
   "Abraham og Sara bor i et": "telt",
   "Sara får en søn, som hedder": "Isak",
   "Muslimer kalder Abraham for": "Ibrahim"
  }
 },
 "G2-197": {
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Farao har en mærkelig drøm.": "rigtigt",
   "Brødrene kan ikke genkende Josef, da de ses igen.": "rigtigt",
   "Josef siger: »Jeg tilgiver jer ikke.«": "forkert",
   "Købmænd tager Josef med på rejsen.": "rigtigt",
   "Farao drømmer om en cykel.": "forkert",
   "Josef har ingen brødre.": "forkert",
   "Brødrene er misundelige på Josef.": "rigtigt",
   "Josef bliver konge i Danmark.": "forkert"
  },
  "ask|Hvordan har de det? Sæt kryds.": {
   "Josef sidder i brønden. Hvordan har han det?": "bange~misundelig/stolt",
   "Josef får kjortlen. Brødrene får ingen. Hvordan har brødrene det?": "misundelige~glade/trætte",
   "Josef krammer sine brødre. Hvordan har han det?": "glad~misundelig/sur",
   "Brødrene får at vide, at manden er Josef. Hvordan har de det først?": "forskrækkede~stolte/søvnige"
  }
 },
 "G1-025": {
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Folket er slaver i Egypten.": "rigtigt",
   "Pesach er en fest for en ny cykel.": "forkert",
   "Farao siger nej mange gange.": "rigtigt",
   "Moses bliver født i Danmark.": "forkert",
   "Farao siger ja med det samme.": "forkert",
   "Matza er brød uden gær.": "rigtigt",
   "Folket cykler ud af Egypten.": "forkert",
   "Faraos datter finder drengen.": "rigtigt"
  },
  "match|Hvad står på pesachbordet, og hvad husker man? Træk streger.": {
   "matza #da2s-ow-matza": "brødet",
   "saltvand": "tårerne",
   "bitre urter #da2s-om-bitter": "det hårde liv"
  },
  "fill|Skriv det ord, der mangler.": {
   "Moses siger »Lad mit folk gå!« til": "farao",
   "Brød uden gær hedder": "matza",
   "Moses’ mor gemmer ham i en": "kurv",
   "Den jødiske fest om foråret hedder": "pesach",
   "Farao bestemmer over folket. De er": "slaver"
  }
 },
 "G2-196": {
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor løber Jonas væk?": "Han vil ikke løse opgaven.~Han vil fange en fisk./Han vil svømme om kap med fiskene.",
   "Hvad kan man lære af Jonas?": "Man kan få en chance til.~Man må aldrig sejle./Man skal altid løbe væk.",
   "Hvad gør Jonas til sidst?": "Han går til Nineve og løser opgaven.~Han bliver kaptajn på skibet./Han flytter ind i fisken og bor der.",
   "Hvor længe er Jonas i fiskens mave?": "tre dage~et helt år/fem minutter",
   "Hvilket dyr står der i Bibelen?": "en stor fisk~en stor krokodille/en stor søløve"
  }
 },
 "G2-750": {
  "match|Hvem hører til billedet? Træk streger.": {
   "#da2s-om-sivkurv": "Moses",
   "#da2s-om-slynge": "David",
   "#da2s-om-stjernehimmel": "Abraham",
   "#da2s-om-kjortel": "Josef",
   "#da2s-om-due": "Noa",
   "#da2s-om-hval": "Jonas"
  },
  "ask|Hvem er jeg? Sæt kryds.": {
   "Jeg sagde: »Lad mit folk gå!«": "Moses~Abraham/Jonas",
   "Jeg var lille, men jeg turde møde Goliat.": "David~Abraham/Josef",
   "Jeg var tre dage i maven på en fisk.": "Jonas~Josef/Noa",
   "Jeg byggede et stort skib til dyrene.": "Noa~Jonas/Moses",
   "Jeg fik en søn, da jeg var meget gammel.": "Abraham~David/Moses",
   "Jeg tilgav mine brødre.": "Josef~David/Noa"
  },
  "fill|Læs gåden. Hvem er det? Skriv navnet.": {
   "Jeg passede får og var god med min slynge:": "David",
   "Jeg lå i en kurv ved floden:": "Moses",
   "En due kom til mit skib med en gren:": "Noa",
   "Jeg løb væk og blev slugt af en fisk:": "Jonas",
   "Jeg så op på stjernerne om natten:": "Abraham",
   "Jeg fik en farvet kjortel af min far:": "Josef",
   "Jeg var tre dage i maven på en fisk:": "Jonas",
   "Jeg byggede et stort skib til dyrene:": "Noa",
   "Jeg tilgav mine brødre:": "Josef",
   "Jeg var lille, men jeg turde møde Goliat:": "David",
   "Jeg sagde: »Lad mit folk gå!«:": "Moses",
   "Jeg fik en søn, da jeg var meget gammel:": "Abraham"
  },
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "David var hyrde.": "rigtigt",
   "Moses fik en farvet kjortel af sin far.": "forkert",
   "Noa tog dyr med i skibet.": "rigtigt",
   "Goliat var mindre end David.": "forkert",
   "Jonas byggede et stort skib til dyrene.": "forkert",
   "Moses gik gennem havet med folket.": "rigtigt",
   "Abraham blev slugt af en fisk.": "forkert",
   "Josef kom til Egypten.": "rigtigt"
  }
 },
 "G2-625": {
  "tf|Hvad er rigtigt? Sæt ring om.": {
   "Læreren har en lang kittel på.": "rigtigt",
   "Billedet er i brune farver.": "rigtigt",
   "Børnene har hue på.": "forkert",
   "Der er en bil på billedet.": "forkert",
   "Børnene sidder på gulvet.": "forkert",
   "Læreren holder en hund.": "forkert",
   "Børnene er stillet op i to rækker.": "rigtigt",
   "Der er piger med fletninger.": "rigtigt",
   "Billedet er taget i en skov.": "forkert",
   "Læreren har briller på.": "rigtigt",
   "Der er tolv børn på billedet.": "rigtigt",
   "Der er to lærere på billedet.": "forkert"
  },
  "sort|Kan du se svaret på billedet? Sæt ring om ja eller nej.": {
   "Hvor mange voksne er der?": "ja",
   "Hvilken by er det?": "nej",
   "Hvad har læreren på?": "ja",
   "Hvad hedder læreren?": "nej",
   "Hvem tog billedet?": "nej",
   "Hvad har pigerne i håret?": "ja",
   "Hvilken dag blev billedet taget?": "nej",
   "Hvor mange børn er der?": "ja",
   "Hvor mange vinduer kan man se?": "ja",
   "Hvad lavede børnene bagefter?": "nej"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvilken farve havde kjolerne? Hvorfor er det svært at vide?": "Alt på billedet er brunt.~Kjolerne er for små./Læreren står i vejen for kjolerne.",
   "Hvordan kan man se, at billedet er gammelt?": "Tøjet er anderledes end i dag.~Børnene smiler./Der er tre store vinduer i væggen.",
   "Hvem kan fortælle mest om den dag?": "et af børnene på billedet~en mand, der sælger kameraer/et barn, der aldrig har set det",
   "Hvor kan man lede efter flere gamle billeder?": "på byens arkiv~i en bagerforretning/i svømmehallen",
   "Hvor kan man måske finde børnenes navne?": "på bagsiden af billedet~i vinduerne/på lærerens briller"
  }
 },
 "G2-139": {
  "sort|Fandtes det i 1965? Sæt ring om ja eller nej.": {
   "en dukke #toys/doll": "ja",
   "en bog #classroom/book": "ja",
   "en pladespiller #da2s-ozn-platespiller": "ja",
   "en LED-pære #da2s-oz7-ledlamppu": "nej",
   "en smartphone #da2s-oy1-smartphone": "nej",
   "en tablet #classroom/tablet": "nej",
   "en fladskærm #platt-tv": "nej",
   "en radio #radio": "ja",
   "en cykel #vehicles/bicycle": "ja",
   "en telefon med ledning #da2s-oz7-puhelin60": "ja"
  },
  "match|Hvad bruger de fleste i dag? Træk streger.": {
   "telefon med ledning #da2s-oz7-puhelin60": "smartphone",
   "vaskebræt #da2s-ozn-vaskebrett": "vaskemaskine",
   "mælk i glasflaske #da2s-ozn-melkeflaske": "karton",
   "sort-hvidt fjernsyn #da2s-ozn-tv60": "stor, flad skærm"
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvad fik familien i 1964?": "et køleskab~en computer/et klaver",
   "Hvor så Lis fjernsyn?": "hos naboen~i biografen/på skolen",
   "Hvor mange kanaler var der?": "én~ti/tre",
   "Hvad skete der med de tomme mælkeflasker?": "De blev vasket og brugt igen.~De blev gravet ned i haven./De blev lavet om til lamper.",
   "Hvorfor stod Lis stille, når hun talte i telefon?": "Telefonen havde en ledning.~Hun måtte ikke gå indenfor./Telefonen var meget tung."
  }
 },
 "G2-033": {
  "tf|Sådan var det dengang. Er det rigtigt? Sæt ring om.": {
   "Børnene stillede træskoene ved døren.": "rigtigt",
   "Hvert barn havde sin egen tablet.": "forkert",
   "Mange børn gik langt for at komme i skole.": "rigtigt",
   "En bus hentede børnene hver morgen.": "forkert",
   "Skolen havde sin egen svømmehal.": "forkert",
   "Læreren fyrede op i kakkelovnen om vinteren.": "rigtigt",
   "Børnene regnede på en computer.": "forkert",
   "Store og små børn havde samme lærer.": "rigtigt",
   "Lærerne skrev e-mails til forældrene.": "forkert",
   "Børnene lærte tabeller udenad.": "rigtigt"
  },
  "sort|Hvornår passer det? Sæt kryds.": {
   "Børnene kommer i træsko. #traesko": "dengang",
   "En kakkelovn varmer klassen. #da2s-oz7-koulu-uuni": "dengang",
   "Børn skriver på computer. #da2s-ow-laptop": "i dag",
   "Børnene synger sammen. #da2s-om-synger": "begge dele",
   "Børn skriver på en tablet. #classroom/tablet": "i dag",
   "Børnene leger i frikvarteret. #da2s-om-leger": "begge dele",
   "Børn skriver med griffel på en lille tavle. #da2s-ozg-griffeltavle": "dengang",
   "Børn cykler med hjelm. #casque-velo": "i dag",
   "Børn læser i bøger. #classroom/book": "begge dele"
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvad skrev Karl på?": "en lille tavle~en telefon/et stort ark papir",
   "Hvor ofte gik Karl i skole?": "hver anden dag~hver dag/kun om søndagen",
   "Hvorfor blev Karls fingre kolde?": "Han sad langt fra kakkelovnen.~Han havde sne i lommen./Han vaskede tavlen med is og sne.",
   "Hvor stod træskoene?": "ved døren~i kakkelovnen/på bordet",
   "Hvad gjorde Karl de andre dage?": "Han hjalp til på gården.~Han spillede computer./Han så fjernsyn."
  }
 },
 "G2-830": {
  "match|Hvad brugte man før, og hvad bruger vi nu? Træk streger.": {
   "petroleumslampe #da2s-ow-fotogen": "LED-pære",
   "brev #da2s-oy4-lettre": "besked på mobilen",
   "hest og vogn #da2s-om-hestevogn": "bus",
   "vaskebræt #da2s-ozn-vaskebrett": "vaskemaskine",
   "skrivemaskine #da2s-ozn-skrivemaskin": "computer"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad gav lys, før folk fik elektrisk lys?": "petroleumslampen~LED-pæren/mobilen",
   "Hvad kørte man med, før der var busser?": "hestevognen~bussen/elbilen",
   "Hvad skrev man på, før der var computere?": "skrivemaskinen~mobilen/tabletten",
   "Hvad skriver man på papir og lægger i en konvolut?": "brevet~beskeden på mobilen/en e-mail",
   "Hvad bruger man til tøj, hvis man vasker i hånden?": "vaskebrættet~computeren/vaskemaskinen"
  },
  "fill|Hvad er det? Skriv ordet.": {
   "Den har taster og papir, men ingen skærm:": "skrivemaskine",
   "Den gør tøjet rent helt selv:": "vaskemaskine",
   "Man skriver det på papir og lægger det i en konvolut:": "brev",
   "Den kører mange mennesker på én gang:": "bus",
   "Den giver lys med en flamme bag glas:": "petroleumslampe"
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvad savnede Karen?": "snakken med naboen~det beskidte tøj/det varme komfur",
   "Hvad blev lettere for Karen?": "at vaske tøj~at gå tur/at snakke med naboen",
   "Hvorfor gemmer Poul brevene?": "Han kan holde dem i hånden.~Han kan ikke læse beskeder./Han skal sende dem igen.",
   "Hvad går hurtigere nu?": "at få svar~at gemme breve/at rejse til Norge",
   "Hvad var særligt ved hesten?": "Den kunne selv finde hjem.~Den kørte hurtigere end bussen./Den skulle have benzin.",
   "Hvad er godt ved bussen?": "Den er hurtigere.~Den kender selv vejen./Den spiser hø.",
   "Hvad kunne skrivemaskinen?": "virke uden strøm~rette fejl af sig selv/sende e-mails",
   "Hvad er lettere på en computer?": "at rette fejl~at bruge papir/at slukke lyset",
   "Hvorfor skulle lampen passes?": "Der kunne gå ild i noget.~Den kunne løbe væk./Den larmede om natten.",
   "Hvad gør man for at tænde lyset nu?": "Man trykker på en kontakt.~Man hælder petroleum på./Man tænder et bål."
  }
 },
 "G2-754": {
  "sort|Kan man betale med det i en butik i Danmark i dag? Sæt ring om.": {
   "en femkrone": "ja",
   "en rigsdaler": "nej",
   "mønter #da2s-om-moenter": "ja",
   "en fisk #ocean life/fish": "nej",
   "en træsko #traesko": "nej",
   "et betalingskort #da2s-ozn-kort": "ja",
   "et brød #bakery/bread": "nej",
   "en mobil i butikken #da2s-ozn-mobilbetal": "ja",
   "en sæk korn": "nej",
   "en pengeseddel #da2s-om-penge": "ja"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad var svært, når man byttede?": "Den anden ville måske ikke have min vare.~Kortet virkede ikke./Man fik for mange mønter tilbage.",
   "Hvorfor vejede man sølvet?": "for at se, hvor meget det var værd~for at finde ud af farven/for at gøre det varmt",
   "Hvilken mønt har et hul i midten?": "femkronen~tikronen/tyvekronen",
   "Hvad hed pengene i Danmark før kronen?": "rigsdaler~dollar/pund",
   "Hvor kommer pengene fra, når man betaler med kort?": "fra ens konto i banken~fra butikkens kasse/inde fra selve kortet"
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvem flytter pengene, når man betaler med kort?": "banken~chaufføren/fiskeren",
   "Hvad betalte man med før kronen?": "rigsdaler~femkroner/mobil",
   "Hvad fik fiskeren for sine fisk?": "korn~kort/kroner fra banken",
   "Hvornår kom kronen?": "i 1875~i 1975/i 2015",
   "Hvorfor var mønter smarte?": "Alle ville gerne have dem.~De kunne vokse./De smagte godt."
  }
 },
 "G2-912": {
  "fill|Brug tidslinjen. Skriv årstallet.": {
   "Oldefar Svend fylder 20 år i": "1950",
   "Mormor Lis bliver født i": "1960",
   "Mor Anna bliver født i": "1990",
   "Farfar Per fylder 10 år i": "1970",
   "Oldemor Karen fylder 30 år i": "1960",
   "Far Jonas fylder 20 år i": "2010",
   "Mor Mette bliver født i": "1990",
   "Farmor Kirsten bliver født i": "1960",
   "Farmor Kirsten fylder 10 år i": "1970",
   "Oldemor Gerda fylder 30 år i": "1960",
   "Oldemor Gerda fylder 20 år i": "1950",
   "Far Thomas fylder 20 år i": "2010",
   "Far Lars bliver født i": "1990",
   "Far Lars fylder 20 år i": "2010",
   "Mormor Bente fylder 10 år i": "1970",
   "Oldefar Svend fylder 30 år i": "1960",
   "Far Jonas bliver født i": "1990",
   "Farfar Per bliver født i": "1960",
   "Oldefar Aage fylder 30 år i": "1960",
   "Oldefar Aage fylder 20 år i": "1950",
   "Morfar Hans fylder 10 år i": "1970",
   "Morfar Hans bliver født i": "1960",
   "Oldefar Knud fylder 30 år i": "1960",
   "Oldefar Knud fylder 20 år i": "1950",
   "Mor Anna fylder 20 år i": "2010",
   "Mormor Lis fylder 10 år i": "1970",
   "Oldemor Karen fylder 20 år i": "1950",
   "Mor Mette fylder 20 år i": "2010",
   "Far Thomas bliver født i": "1990",
   "Mormor Bente bliver født i": "1960"
  },
  "ask|Regn, og sæt kryds.": {
   "Hvor gammel var Lis i 1990?": "30 år~10 år/60 år",
   "Hvor gammel blev Lis i 2020?": "60 år~50 år/90 år",
   "Hvor mange år er der fra Karens til Viggos fødsel?": "90 år~30 år/60 år",
   "Hvor gammel blev Jonas i 2020?": "30 år~20 år/40 år",
   "Hvor gammel blev Kirsten i 2020?": "60 år~50 år/90 år",
   "Hvor mange år er der fra Aages til Almas fødsel?": "90 år~30 år/60 år",
   "Hvor gammel blev Gerda i 2000?": "70 år~30 år/90 år",
   "Hvor gammel blev Thomas i 2020?": "30 år~20 år/40 år",
   "Hvor mange år er der fra Knuds til Sofias fødsel?": "90 år~30 år/60 år",
   "Hvor gammel blev Knud i 2000?": "70 år~30 år/90 år",
   "Hvor gammel blev Anna i 2020?": "30 år~20 år/40 år",
   "Hvor gammel var Kirsten i 1990?": "30 år~10 år/60 år",
   "Hvor gammel blev Hans i 2020?": "60 år~50 år/90 år",
   "Hvor gammel var Bente i 1990?": "30 år~10 år/60 år",
   "Hvor mange år er der fra Svends til Idas fødsel?": "90 år~30 år/60 år",
   "Hvor gammel blev Karen i 2000?": "70 år~30 år/90 år",
   "Hvor gammel var Per i 1990?": "30 år~10 år/60 år",
   "Hvor gammel blev Bente i 2020?": "60 år~50 år/90 år",
   "Hvor gammel blev Per i 2020?": "60 år~50 år/90 år",
   "Hvor gammel blev Aage i 2000?": "70 år~30 år/90 år",
   "Hvor gammel blev Mette i 2020?": "30 år~20 år/40 år",
   "Hvor gammel blev Lars i 2020?": "30 år~20 år/40 år",
   "Hvor gammel var Hans i 1990?": "30 år~10 år/60 år",
   "Hvor mange år er der fra Gerdas til Emils fødsel?": "90 år~30 år/60 år",
   "Hvor gammel blev Svend i 2000?": "70 år~30 år/90 år"
  }
 },
 "G2-027": {
  "tf|En ven er ked af det, fordi nogen er død. Er det en god måde at trøste på? Sæt ring om.": {
   "Jeg sætter mig ved siden af.": "ja",
   "Jeg fortæller en vittighed om det.": "nej",
   "Jeg siger, at det snart er glemt.": "nej",
   "Jeg spørger, om han vil lege.": "ja",
   "Jeg siger, at han skal holde op med at græde.": "nej",
   "Jeg griner ad ham.": "nej",
   "Jeg lytter, når han fortæller.": "ja",
   "Jeg tegner et kort til ham.": "ja",
   "Jeg siger, at man ikke må tale om det.": "nej",
   "Jeg henter en voksen, hvis han vil have det.": "ja"
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvorfor blev Noah stille?": "Han troede, at man ikke måtte grine.~Han havde glemt sin morfar./Han var ked af, at han havde tabt kampen.",
   "Hvordan kan far se, at Sara er ked af det?": "Hun har ikke lyst til at lege.~Hun græder hele dagen./Hun taler hele tiden om nye sko.",
   "Hvordan trøster Viggo sin farfar?": "Han sidder hos ham.~Han fortæller en vittighed./Han lukker vinduet.",
   "Hvorfor smækkede Alma med døren?": "Hun savnede sin faster.~Døren var gået i stykker./Hun kunne ikke lide læreren.",
   "Hvad gør Emil næste dag?": "Han viser et billede af katten.~Han får en ny kat./Han graver i haven efter katten.",
   "Hvad gør præsten til allehelgen?": "læser navne op~tænder et bål/uddeler slik",
   "Hvorfor tænder familien et lys på graven?": "for at huske oldefar~for at kunne se vejen hjem/for at varme jorden",
   "Mor og farbror tror ikke det samme. Hvad gør de?": "De lytter til hinanden.~De går hver sin vej./De skændes, til en af dem vinder.",
   "Hvornår er allehelgen?": "i november~i august/i juni"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvem kan man tale med, når man savner nogen?": "en voksen, man er tryg ved~ingen/kun sin dagbog og sin bamse",
   "Din ven er ked af det, fordi hans mormor er død. Hvad kan du sige?": "Jeg er her, hvis du vil snakke.~Det går over i morgen./Du må ikke være ked af det.",
   "Hvordan kan sorg føles?": "Man kan blive ked af det, vred eller træt.~Den føles helt ens for alle./Man græder altid hele dagen.",
   "Må man lege, når man er i sorg?": "Ja, det er helt almindeligt.~Kun hvis der er gået et år./Nej, så er man ikke rigtigt ked af det."
  }
 },
 "G2-620": {
  "ask|Hvilken fest er det? Sæt kryds.": {
   "Hvilken fest er det? #chanukkia": "chanuka~advent/diwali",
   "Hvilken fest er det? #adventskrans-fire-lys": "advent~Lucia/diwali",
   "Hvilken fest er det? #diya": "diwali~Lucia/nytår",
   "Hvilken fest er det? #da2s-szb-vuurwerk": "nytår~advent/chanuka",
   "Hvilken fest er det? #luciatag": "Lucia~chanuka/nytår"
  },
  "match|Hvad hører til festen? Træk streger.": {
   "chanuka #chanukkia": "otte aftener",
   "Lucia #luciatag": "13. december",
   "diwali #diya": "små lamper",
   "nytår #da2s-om-nytaar": "fyrværkeri",
   "advent #adventskrans-fire-lys": "hver søndag"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvor mange lys er der i en adventskrans?": "fire~otte/syv",
   "Hvem fejrer chanuka?": "jøder~hinduer/kristne",
   "Hvem skal være med, når du tænder et lys?": "en voksen~en lillebror/ingen",
   "Hvorfor er der mange lysfester om vinteren?": "Dagene er korte og mørke.~Der er ingen skole om vinteren./Solen er oppe hele natten.",
   "Hvad har man på, når man ser på fyrværkeri?": "beskyttelsesbriller~solbriller/svømmebriller"
  },
  "fill|Hvilken fest er det? Skriv.": {
   "Hinduisk fest med små lerlamper:": "diwali",
   "Krans med fire lys før jul:": "advent",
   "Jødisk fest med ét lys mere hver aften:": "chanuka",
   "Optog i hvidt den 13. december:": "Lucia",
   "Den sidste aften i december:": "nytår"
  }
 },
 "G2-195": {
  "ask|Hvad betyder ordet i salmen? Sæt kryds.": {
   "Hvad betyder »vinke« i »hvor de vinke«?": "at kalde på os med hånden~at gemme sig bag de mørke skyer/at gå i seng",
   "Hvad betyder »gyldne« i »de gyldne stjerner«?": "De skinner som guld.~De er lavet af papir./De er meget gamle.",
   "Hvad betyder »derpå« i »at se derpå«?": "på den~bagefter/under sengen",
   "Hvad betyder »lyst« i »lyst det er at se derpå«?": "Det er en glæde.~Det er farligt./Det er tungt.",
   "Hvad betyder »blinke« i »de gyldne stjerner blinke«?": "at lyse lidt ad gangen~at falde ned/at larme midt om natten"
  }
 },
 "G2-194": {
  "match|Hvem siger det i krybbespillet? Træk streger.": {
   "en hyrde #da2s-om-r-hyrde": "lyst på marken",
   "en vis mand #da2s-om-r-vis": "en stjerne",
   "Josef #da2s-om-r-josef": "et sted at sove",
   "Maria #da2s-om-r-maria": "barnet kommer",
   "englen #da2s-om-r-engel": "vær ikke bange",
   "værten #da2s-om-r-vaert": "stalden"
  }
 },
 "G2-810": {
  "tf|Gør en god ven det? Sæt ring om.": {
   "skiftes med dig #situation-freunde-spielen": "ja",
   "griner, når du er ked af det #da2s-sk-skrattar": "nej",
   "tager bolden fra dig #situation-ball-weg": "nej",
   "holder dig fast #da2s-sk-star": "nej",
   "skubber dig #da2s-sk-knuffar": "nej",
   "henter hjælp til dig #da2s-sk-berattar": "ja",
   "spørger, om du vil være med #da2s-sk-bjuder": "ja",
   "deler med dig #da2s-sk-delar": "ja",
   "trøster, når du er ked af det #da2s-sk-trostar": "ja",
   "vælter dit tårn med vilje #da2s-sk-river": "nej"
  },
  "ask|Hvad er bedst? Sæt kryds.": {
   "Du glemte, at du skulle lege med Ali. Hvad siger du?": "»Undskyld. Har du tid i morgen?«~»Det er din skyld, for du sagde det ikke.«/»Det er lige meget.«",
   "Din ven vil ikke lege endnu. Hvad gør du?": "Jeg venter og spørger igen senere.~Jeg siger, at han ikke må lege med mig mere./Jeg spørger hvert minut.",
   "Din ven vil lege med en anden i dag. Hvad gør du?": "Jeg spørger, om vi kan være tre.~Jeg gemmer hans jakke./Jeg siger, at vi ikke er venner mere.",
   "Du sagde noget grimt. Hvad gør du?": "Jeg siger undskyld og mener det.~Jeg lader som ingenting./Jeg siger, at det bare var for sjov."
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvad gør Oskar, da Maja er gået væk?": "Han går hen og siger undskyld.~Han griner og spiser videre ved bordet./Han går hjem.",
   "Hvorfor er Maja ked af det?": "Oskar fortalte hendes hemmelighed.~Hun har mistet sin hue./Oskar vandt over hende i et svært spil.",
   "Hvad lover Oskar?": "at spørge først næste gang~aldrig at tale med hende mere/at give hende penge"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Må venner være uenige?": "Ja, det er helt almindeligt.~Ja, men kun i ferien./Nej, så er de ikke rigtige venner.",
   "Hvilken undskyldning er bedst?": "»Undskyld. Det var dumt gjort af mig.«~»Undskyld, hold nu op!«/»Undskyld, men det var altså dig, der begyndte!«",
   "Per råber »undskyld« og løber videre. Hvad mangler?": "at han viser, at han mener det~at han siger det højere/at han siger det på engelsk",
   "Hvem bestemmer, hvornår det er godt igen?": "den, der blev ked af det~den ældste/den, der sagde undskyld"
  }
 },
 "G2-808": {
  "sort|Hvad er det? Sæt kryds.": {
   "»Jeg bliver ked af det, når jeg ikke må være med.«": "jeg-sætning",
   "»Du er dum!«": "du-sætning",
   "»Jeg bliver vred, når min blyant forsvinder.«": "jeg-sætning",
   "»Du må aldrig være med igen!«": "du-sætning",
   "»Du er bare en baby!«": "du-sætning",
   "»Du er den værste i klassen!«": "du-sætning",
   "»Jeg har brug for lidt ro nu.«": "jeg-sætning",
   "»Du ødelægger altid alting!«": "du-sætning",
   "»Jeg bliver bange, når der bliver råbt.«": "jeg-sætning",
   "»Jeg vil gerne have en tur på gyngen.«": "jeg-sætning"
  },
  "match|Hvem siger det? Træk streger.": {
   "#da2s-oy1-peur": "mørkt i kælderen",
   "#da2s-oy1-joie": "tak for tegningen",
   "#da2s-oy1-colere": "min plads",
   "#da2s-oy1-tristesse": "savner farmor"
  },
  "ask|Hvad er bedst at sige? Sæt kryds.": {
   "Ole larmer, mens du sidder med en bog. Hvad siger du?": "»Jeg kan ikke læse. Vil du hviske?«~»Du larmer altid, og du er irriterende!«/»Hold mund, Ole!«",
   "Storesøster griner ad din tegning. Hvad siger du?": "»Jeg bliver ked af det. Vil du lade være?«~»Du tegner meget grimmere, end jeg gør!«/»Jeg river din i stykker!«",
   "En opgave er svær. Hvad siger du til din ven?": "»Jeg har brug for hjælp til den her.«~»Din opgave er dum!«/»Du hjælper mig aldrig med noget som helst!«",
   "Din bold bliver taget. Hvad siger du?": "»Jeg var ikke færdig med den.«~»Du er en tyv!«/»Giv den tilbage, ellers slår jeg!«"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "»Jeg bliver vred, når du tager min saks.« Hvad mangler?": "hvad jeg gerne vil have i stedet~hvad du gjorde, da jeg blev vred/hvad jeg føler",
   "Hvorfor hjælper en jeg-sætning?": "Den anden får at vide, hvordan jeg har det.~Den anden bliver bange./Den anden får skældud og bliver ked af det.",
   "»Jeg synes, du er dum!« Er det en god jeg-sætning?": "Nej, den skælder den anden ud.~Ja, den begynder med »jeg«./Ja, for den er kort.",
   "Hvordan siger man en jeg-sætning?": "med rolig stemme~med ryggen til/så højt som muligt"
  }
 },
 "G2-809": {
  "match|Hvordan har barnet det? Træk streger.": {
   "#da2s-oy1-tristesse": "ked af det",
   "#da2s-oy1-colere": "vred",
   "#da2s-oy1-peur": "bange",
   "#da2s-oy1-joie": "glad"
  },
  "ask|Hvordan har barnet det? Sæt kryds.": {
   "Det tordner, og Ella kryber ind til sin far.": "bange~glad/vred",
   "Lyset går ud i kælderen. Noah holder vejret.": "bange~glad/vred",
   "Noras bedste ven er flyttet langt væk.": "ked af det~bange/glad",
   "Emma har ventet på sin ven. Nu ringer det på døren!": "glad~bange/vred",
   "En dreng vælter Idas tårn med vilje. Hun tramper i gulvet.": "vred~bange/glad",
   "De snyder i spillet. Viggo slår i bordet.": "vred~bange/glad",
   "Jonas cykler selv for første gang. Han jubler.": "glad~bange/ked af det",
   "Filip er den eneste, der ikke er inviteret.": "ked af det~bange/glad"
  },
  "ask|Hvad kan man gøre? Sæt kryds.": {
   "Din ven er glad for sit mål. Hvad kan du gøre?": "sige: »Hvor var det flot!«~sige, at det bare var rent held/vende ryggen til",
   "Et barn er bange for hunden. Hvad kan du gøre?": "gå væk fra hunden sammen med barnet~sige, at det er pjat at være bange/slippe hunden løs",
   "Et barn i klassen græder. Hvad kan du gøre?": "spørge: »Er du okay?«~grine ad det/sige: »Hold op med det!«",
   "Din ven er vred. Hvad kan du gøre?": "vente lidt og lytte~råbe tilbage/tage hans ting og løbe"
  },
  "fill|Hvordan har barnet det? Skriv følelsen. Brug hvert ord én gang.": {
   "Bo får skylden uden grund. Han stamper i gulvet.": "vred",
   "Clara skal ind til lægen. Hun knuger sin bamse.": "bange",
   "Farfar kommer i dag. Emil løber ham i møde.": "glad",
   "Ingen vil lege med Amir. Han ser ned i jorden.": "ked af det",
   "Alma får lov til at være med på holdet.": "glad",
   "Oskar tager Lunas papir. Hun råber: »Hold op!«": "vred",
   "Jakob hører en mærkelig lyd om natten.": "bange",
   "Freja har tabt sin fine tegning i vandet.": "ked af det",
   "Hugo kan ikke komme med på turen. Han er syg.": "ked af det",
   "En stor hund løber hen mod Sofie.": "bange",
   "Lillebror tog bilen igen. Emil tramper.": "vred",
   "Karla får besøg af sin ven fra Norge.": "glad",
   "En dreng springer over i køen. Ida råber: »Stop!«": "vred",
   "Liams hund er død. Han vil ikke lege.": "ked af det",
   "Aksel kan binde sine sko. Han hopper.": "glad",
   "Hanna står højt oppe på vippen. Hendes ben ryster.": "bange",
   "Malthe kan ikke finde sin far i butikken.": "bange",
   "Mor er væk i to uger. Lea savner hende.": "ked af det",
   "Sara finder sin kat igen efter to dage.": "glad",
   "De driller Selma igen. Hun råber: »Nu er det nok!«": "vred"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Du tror, at din ven er vred. Hvordan finder du ud af det?": "Jeg spørger, hvordan hun har det.~Jeg holder mig væk./Jeg siger det til de andre.",
   "To børn ser den samme film. Den ene griner, den anden gemmer sig. Hvorfor?": "Vi kan føle forskelligt.~En af dem gør noget forkert./Filmen er gået i stykker.",
   "Mina smiler, men hendes øjne er våde. Hvad kan man tænke?": "Hun er måske ked af det.~Hun er helt sikkert glad./Hun er sulten.",
   "Din ven vil ikke tale endnu. Hvad kan du sige?": "»Jeg er her, hvis du vil snakke.«~»Sig det nu!«/»Så går jeg for altid.«"
  }
 },
 "G2-097": {
  "tf|Hvad er rigtigt? Sæt ring om.": {
   "Alle vokser i deres eget tempo.": "rigtigt",
   "Briller hjælper øjnene.": "rigtigt",
   "Fregner smitter.": "forkert",
   "Det er i orden at grine ad en andens krop.": "forkert",
   "Man bliver voksen på en uge.": "forkert",
   "Høje børn er klogest.": "forkert",
   "Børn på otte år kan være høje eller lave.": "rigtigt",
   "Der findes basket for folk i kørestol.": "rigtigt",
   "Alle børn på otte år er lige høje.": "forkert",
   "Et ar kan komme efter et fald eller en operation.": "rigtigt",
   "Fregner bliver tydeligere om sommeren.": "rigtigt",
   "Alle mennesker har samme fingeraftryk.": "forkert"
  },
  "sort|Hvad sker der, når man vokser op? Sæt kryds.": {
   "højden": "det ændrer sig",
   "hvor stærk man er": "det ændrer sig",
   "stedet, hvor man er født": "det er det samme",
   "håret": "det ændrer sig",
   "fødselsdagen": "det er det samme",
   "tænderne": "det ændrer sig",
   "fingeraftrykket": "det er det samme",
   "skostørrelsen": "det ændrer sig"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad er en god aftale i klassen?": "Vi kommenterer ikke hinandens kroppe.~Vi giver alle øgenavne./Vi måler, hvem der er bedst.",
   "Hvorfor er dine sko fra sidste år for små?": "Fødderne er vokset.~Skoene er krympet i skabet./Sokkerne er for lange.",
   "Hvad bruger man et høreapparat til?": "at høre bedre~at løbe hurtigere/at se i mørke",
   "En dreng har et stort ar. Hvad gør du?": "Jeg taler med ham om noget andet.~Jeg griner sammen med de andre./Jeg peger på det og råber.",
   "Asta er lavere end sine venner. Hvad er rigtigt?": "Hun vokser i sit eget tempo.~Hun er yngre end alle andre./Hun spiser for lidt salt."
  }
 },
 "G2-815": {
  "tf|Er det vigtigt at sige til en voksen? Sæt ring om.": {
   "Et andet barn slår dig igen og igen.": "ja",
   "Du mangler en brik til puslespillet.": "nej",
   "Du er bange for at gå hjem.": "ja",
   "Du har en hemmelighed, der giver dig ondt i maven.": "ja",
   "Du skal vælge en farve.": "nej",
   "En fremmed skriver til dig på nettet.": "ja",
   "Du synes, at din tegning er kedelig.": "nej",
   "Du vil hellere have en blå blyant.": "nej",
   "Du vil vide, hvad hunden hedder.": "nej",
   "Du er ked af det næsten hver dag.": "ja"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "En voksen siger: »Det er vores hemmelighed.« Du får ondt i maven. Hvad gør du?": "Jeg siger det til min lærer.~Jeg gemmer mig./Jeg lover at tie helt stille med det hele.",
   "Læreren har travlt. Hvad siger du?": "»Hvornår har du tid? Det er vigtigt.«~»Du har aldrig tid, og det er for dårligt!«/»Glem det.«",
   "Hvad gør en tryg voksen?": "lytter og tror på dig~griner ad dig/siger, at du ikke må fortælle det",
   "Den første voksne hjælper ikke. Hvad gør du?": "Jeg fortæller det til en anden.~Jeg lader, som om alt er helt fint./Jeg venter til næste år."
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Det er svært at sige det højt. Hvad kan du gøre?": "skrive det på en seddel til den voksne~sige, at alt er fint/vente, til en voksen gætter det",
   "Hvilken hemmelighed må du gerne gemme?": "hvad mor får i fødselsdagsgave~at en voksen gør dig bange/at et andet barn slår dig",
   "Nora har haft en dårlig hemmelighed i et helt år. Kan hun stadig fortælle den?": "Ja, det er aldrig for sent.~Nej, nu er hun blevet for stor./Nej, nu må hun glemme det.",
   "Hvorfor er det godt at have to voksne?": "Den ene kan være syg eller væk.~Så går det dobbelt så hurtigt./Så skal man ikke selv sige noget."
  }
 },
 "G2-816": {
  "tf|Må du dele det med en fremmed på nettet? Sæt ring om.": {
   "at du elsker jordbæris": "ja",
   "hvad din yndlingsbog hedder": "ja",
   "hvornår du er alene hjemme": "nej",
   "et billede af dig": "nej",
   "dit telefonnummer": "nej",
   "hvad din skole hedder": "nej",
   "din adgangskode": "nej",
   "at du elsker fodbold": "ja",
   "din yndlingsfarve": "ja",
   "hvilket dyr du bedst kan lide": "ja",
   "din adresse": "nej"
  },
  "ask|Hvad gør du? Sæt kryds.": {
   "En spiller skriver: »Du får guld, hvis du sender et billede!« Hvad gør du?": "Jeg siger nej og henter en voksen.~Jeg sender et billede af lillebror./Jeg sender ét billede.",
   "Din ven vil have din adgangskode. Hvad siger du?": "»Nej, den er kun min.«~»Ja, hvis jeg får din.«/»Ja, men kun i dag.«",
   "En fremmed skriver: »Hvor bor du?« Hvad gør du?": "Jeg viser det til en voksen.~Jeg skriver kun vejens navn./Jeg skriver min adresse.",
   "En spiller skriver: »Det er vores hemmelighed.« Hvad gør du?": "Jeg fortæller det til en voksen.~Jeg holder det hemmeligt./Jeg spørger, hvor gammel han er.",
   "Du vil dele et billede af en ven. Hvad gør du først?": "Jeg spørger min ven om lov.~Jeg skriver hendes navn på billedet./Jeg skynder mig at dele det."
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvad synes far?": "at Emma gjorde det rigtige~at Emma aldrig må spille igen/at Emma skal svare",
   "Hvad vil »Pus123« have?": "et billede af Emma~en ny kat/hjælp til spillet",
   "Hvad gør Emma?": "Hun viser beskeden til sin far.~Hun græder alene på sit værelse./Hun sender et gammelt billede."
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor tager man et billede af skærmen?": "så en voksen kan se beskeden~så alle i klassen kan få den/så beskeden forsvinder",
   "Lukas har givet sin adgangskode væk. Hvad gør han?": "Han får hjælp til at lave en ny.~Han håber, at ingen bruger den./Han skriver den gamle på tavlen.",
   "»Jeg hedder Pia og er 8 år,« skriver nogen. Hvad ved du helt sikkert?": "at nogen har skrevet det~at Pia bor i nærheden/at det er en pige på 8 år",
   "Hvilket navn er bedst i et spil?": "Blåtiger~Nora Hansen, 2.b/Nora fra Skovvej 4"
  }
 },
 "G2-193": {
  "tf|Er det en hjælp? Sæt ring om.": {
   "at dele sin madpakke": "ja",
   "at hente en voksen": "ja",
   "at sige: »Det er ikke mit problem.«": "nej",
   "at løbe sin vej": "nej",
   "at sætte sig hos et barn, der er ked af det": "ja",
   "at tage den andens ting": "nej",
   "at gå forbi og kigge væk": "nej",
   "at give et plaster": "ja",
   "at sige: »Er du okay?«": "ja",
   "at grine": "nej"
  },
  "match|Hvordan hjælper samaritaneren? Træk streger.": {
   "Manden har brug for en seng.": "kroen",
   "Manden kan ikke gå.": "æslet",
   "Manden har sår.": "forbinding",
   "Manden har ingen penge.": "betaler"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor er folk overraskede over hjælpen?": "Ingen ventede hjælp fra en samaritaner.~Manden på vejen ville ikke have nogen hjælp./Samaritaneren var et barn.",
   "Hvad betyder »barmhjertig«?": "at man hjælper med et godt hjerte~at man har et stærkt hjerte/at man har travlt og skynder sig",
   "Hvad betyder ordet »næste« i fortællingen?": "et menneske, der har brug for mig~den, der står bag mig i køen/min nabos hund"
  }
 },
 "G2-192": {
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Jesus vil besøge Zakæus.": "rigtigt",
   "Zakæus er lille.": "rigtigt",
   "Folk er vrede på Zakæus.": "rigtigt",
   "Zakæus gemmer sig i en brønd.": "forkert",
   "Zakæus er den højeste i byen.": "forkert",
   "Alle vil spise sammen med Zakæus.": "forkert",
   "Jesus går forbi uden at sige noget.": "forkert",
   "Zakæus vil gøre det godt igen.": "rigtigt"
  },
  "ask|Hvordan har de det? Sæt kryds.": {
   "Folk ser Jesus gå hjem til Zakæus. Hvordan har de det?": "sure~bange/søvnige",
   "Jesus siger: »I dag vil jeg besøge dig.« Hvordan har Zakæus det?": "glad~ensom/vred",
   "Folk får pengene tilbage. Hvordan har de det?": "overraskede~ensomme/vrede",
   "Zakæus sidder altid alene. Hvordan har han det?": "ensom~glad/stolt"
  }
 },
 "G2-032": {
  "tf|Følger du den gyldne regel? Sæt ring om.": {
   "Du siger hej til det nye barn i klassen. #da2s-sk-bjuder": "ja",
   "Du venter på din tur, ligesom du gerne vil have, at andre gør.": "ja",
   "Du hvisker om et barn, så barnet kan se det.": "nej",
   "Du griner, når nogen græder. #da2s-sk-skrattar": "nej",
   "Du vælter et tårn, en anden har bygget. #da2s-sk-river": "nej",
   "Du skubber for at komme først. #da2s-sk-knuffar": "nej",
   "Du bruger gyngen i hele frikvarteret, selv om andre venter.": "nej",
   "Du siger undskyld, når du har stødt ind i nogen.": "ja",
   "Du deler dine farver. #da2s-sk-delar": "ja",
   "Du trøster et barn, der er ked af det. #da2s-sk-trostar": "ja",
   "Du skubber for at komme først.": "nej",
   "Du vælter et tårn, en anden har bygget.": "nej",
   "Du trøster et barn, der er ked af det.": "ja",
   "Du deler dine farver.": "ja",
   "Du griner, når nogen græder.": "nej",
   "Du siger hej til det nye barn i klassen.": "ja"
  },
  "ask|Hvad gør du efter reglen? Sæt kryds.": {
   "Du finder et par vanter i gangen. Hvad gør du efter reglen?": "Jeg spørger, hvem der ejer dem.~Jeg smider dem ud./Jeg tager dem med hjem til mig selv.",
   "Din ven taber sin madpakke. Hvad gør du efter reglen?": "Jeg deler min mad med ham.~Jeg griner./Jeg spiser min egen mad hurtigere.",
   "En ny pige står alene. Hvad gør du efter reglen?": "Jeg spørger, om hun vil være med.~Jeg siger, at vi er nok./Jeg venter, til hun går hjem.",
   "Din sidemand læser højt, og det går langsomt. Hvad gør du efter reglen?": "Jeg lytter, til han er færdig.~Jeg læser i munden på ham./Jeg sukker højt."
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor hedder den »den gyldne regel«?": "Den er meget værd.~Den er skrevet med gul farve./Den koster mange penge.",
   "Hvad er ens i de tre sætninger?": "Man skal være god mod andre.~Man skal altid vinde./Man skal kun hjælpe sin familie.",
   "Du elsker høj musik. Din ven har ondt i hovedet. Hvad gør du?": "Jeg spørger, hvad han har lyst til.~Jeg går uden at sige noget./Jeg spiller højt, for det kan jeg selv lide."
  }
 },
 "G2-125": {
  "tf|Er det et løfte? Sæt ring om.": {
   "»Jeg lover at fodre katten.«": "ja",
   "»Jeg lover at give dig bogen tilbage i morgen.«": "ja",
   "»Katten sover.«": "nej",
   "»Klokken er to.«": "nej",
   "»Du kan stole på, at jeg rydder op.«": "ja",
   "»Bogen er rød.«": "nej",
   "»Det regner i dag.«": "nej",
   "»Jeg lover at vente på dig.«": "ja",
   "»Hvor er min jakke?«": "nej",
   "»Jeg lover at komme klokken to.«": "ja"
  },
  "sort|Kan man holde løftet? Sæt kryds.": {
   "at hjælpe med at rydde op": "ja, det kan man",
   "at vi vinder hver eneste kamp": "nej, ingen kan love det",
   "at det bliver solskin i morgen": "nej, ingen kan love det",
   "at ingen nogensinde bliver syg": "nej, ingen kan love det",
   "at du altid er glad": "nej, ingen kan love det",
   "at sige godmorgen til alle": "ja, det kan man",
   "at tørre tavlen af i dag": "ja, det kan man",
   "at aflevere bogen på fredag": "ja, det kan man",
   "at sidde ved siden af en ny elev": "ja, det kan man",
   "at bussen aldrig kommer for sent": "nej, ingen kan love det"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Du er ikke sikker på, at du kan komme. Hvad siger du?": "»Jeg kan ikke love det, men jeg vil prøve.«~»Det finder du jo ud af, når dagen kommer.«/»Jeg lover det helt sikkert.«",
   "Du kan ikke holde dit løfte. Hvad gør du?": "Jeg siger det så snart som muligt og undskylder.~Jeg gemmer mig./Jeg lader, som om jeg har glemt det.",
   "Hvad betyder tillid?": "at man kan stole på en anden~at man aldrig taler sammen/at man er stærk",
   "Du har lovet at tie om noget, der er farligt. Hvad gør du?": "Jeg fortæller det til en voksen.~Jeg skriver det i min dagbog./Jeg tier stille, for jeg har lovet det."
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvad lovede Alma?": "at vande planterne~at klippe hæk/at købe planter",
   "Hvad fik Alma lov til bagefter?": "at passe naboens kat~at køre naboens bil/at plukke alle blomsterne",
   "Hvorfor blev det svært?": "Hun ville hellere lege.~Der var intet vand./Planterne var for høje.",
   "Hvad skete der, fordi Alma holdt sit løfte?": "Naboen fik tillid til hende.~Naboen flyttede til en anden by./Planterne døde."
  }
 },
 "G2-676": {
  "tf|Du har 30 kr. Har du penge nok? Sæt ring om.": {
   "viskelæder, 12,50 kr. #classroom/eraser": "ja",
   "blyant, 8,50 kr. #classroom/pencil": "ja",
   "brætspil, 95 kr.": "nej",
   "hæfte, 9,50 kr.": "ja",
   "puslespil, 27,50 kr. #activities/puzzle": "ja",
   "legetøjsbil, 35,50 kr. #toys/car": "nej",
   "bog, 65 kr. #classroom/book": "nej",
   "bold, 45 kr. #toys/ball": "nej",
   "drage, 80 kr. #toys/kite": "nej"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad betyder det at spare op?": "at gemme penge til senere~at bruge alle pengene nu/at bruge alt nu/at låne penge/at låne penge af en ven",
   "Du har brugt dine lommepenge. Hvad gør du?": "Jeg venter til næste uge.~Jeg tager dem fra min søsters pung./Jeg tager varen uden at betale.",
   "Hvad køber du først, hvis pengene er få?": "det, jeg har brug for~det dyreste/det, der ligger tættest på",
   "Hvor meget er 50 øre?": "en halv krone~fem kroner/halvtreds kroner",
   "Dragen findes også brugt og er billigere. Hvad kan det betyde?": "Ida når målet før.~Ida får ingenting./Ida skal spare længere.",
   "Prisen stiger med 10 kr. Hvad må Omar gøre?": "spare lidt længere~begynde helt forfra/købe den med det samme",
   "Pengene er kun til én ting: vanter til de kolde fingre eller slik. Hvad har man mest brug for?": "vanterne~begge dele lige meget/slikket",
   "Fodbolden findes også brugt og er billigere. Hvad kan det betyde?": "Aisha når målet før.~Aisha får ingenting./Aisha skal spare længere.",
   "Prisen stiger med 10 kr. Hvad må Ida gøre?": "spare lidt længere~begynde helt forfra/købe den med det samme",
   "Rulleskøjterne findes også brugte og er billigere. Hvad kan det betyde?": "Emil når målet før.~Emil får ingenting./Emil skal spare længere.",
   "Prisen stiger med 10 kr. Hvad må Aisha gøre?": "spare lidt længere~begynde helt forfra/købe den med det samme",
   "Bogen findes også brugt og er billigere. Hvad kan det betyde?": "Sara når målet før.~Sara får ingenting./Sara skal spare længere.",
   "Prisen stiger med 10 kr. Hvad må Emil gøre?": "spare lidt længere~begynde helt forfra/købe den med det samme",
   "Brætspillet findes også brugt og er billigere. Hvad kan det betyde?": "Omar når målet før.~Omar får ingenting./Omar skal spare længere.",
   "Prisen stiger med 10 kr. Hvad må Sara gøre?": "spare lidt længere~begynde helt forfra/købe den med det samme"
  },
  "tf|Du har 40 kr. Har du penge nok? Sæt ring om.": {
   "drage, 80 kr. #toys/kite": "nej",
   "bog, 65 kr. #classroom/book": "nej",
   "puslespil, 27,50 kr. #activities/puzzle": "ja",
   "brætspil, 95 kr.": "nej",
   "hæfte, 9,50 kr.": "ja",
   "bold, 45 kr. #toys/ball": "nej",
   "legetøjsbil, 35,50 kr. #toys/car": "ja",
   "blyant, 8,50 kr. #classroom/pencil": "ja",
   "viskelæder, 12,50 kr. #classroom/eraser": "ja"
  },
  "tf|Du har 50 kr. Har du penge nok? Sæt ring om.": {
   "legetøjsbil, 35,50 kr. #toys/car": "ja",
   "hæfte, 9,50 kr.": "ja",
   "drage, 80 kr. #toys/kite": "nej",
   "bog, 65 kr. #classroom/book": "nej",
   "puslespil, 27,50 kr. #activities/puzzle": "ja",
   "blyant, 8,50 kr. #classroom/pencil": "ja",
   "viskelæder, 12,50 kr. #classroom/eraser": "ja",
   "brætspil, 95 kr.": "nej",
   "bold, 45 kr. #toys/ball": "ja"
  },
  "tf|Du har 20 kr. Har du penge nok? Sæt ring om.": {
   "legetøjsbil, 35,50 kr. #toys/car": "nej",
   "puslespil, 27,50 kr. #activities/puzzle": "nej",
   "blyant, 8,50 kr. #classroom/pencil": "ja",
   "hæfte, 9,50 kr.": "ja",
   "viskelæder, 12,50 kr. #classroom/eraser": "ja",
   "bold, 45 kr. #toys/ball": "nej",
   "drage, 80 kr. #toys/kite": "nej",
   "bog, 65 kr. #classroom/book": "nej",
   "brætspil, 95 kr.": "nej"
  },
  "tf|Du har 60 kr. Har du penge nok? Sæt ring om.": {
   "puslespil, 27,50 kr. #activities/puzzle": "ja",
   "bog, 65 kr. #classroom/book": "nej",
   "drage, 80 kr. #toys/kite": "nej",
   "brætspil, 95 kr.": "nej",
   "bold, 45 kr. #toys/ball": "ja",
   "hæfte, 9,50 kr.": "ja",
   "blyant, 8,50 kr. #classroom/pencil": "ja",
   "legetøjsbil, 35,50 kr. #toys/car": "ja",
   "viskelæder, 12,50 kr. #classroom/eraser": "ja"
  },
  "fill|Hvor meget får du tilbage? Regn ud, og skriv.": {
   "Du køber en bolle til 12 kr. Du betaler med 20 kr. Tilbage:": "8 kr.",
   "Du køber en juice til 11 kr. Du betaler med 20 kr. Tilbage:": "9 kr.",
   "Du køber en is til 15 kr. Du betaler med 50 kr. Tilbage:": "35 kr.",
   "Du køber et hæfte til 9 kr. Du betaler med 20 kr. Tilbage:": "11 kr.",
   "Du køber et æble til 4 kr. Du betaler med 10 kr. Tilbage:": "6 kr.",
   "Du køber en blyant til 8 kr. Du betaler med 10 kr. Tilbage:": "2 kr."
  }
 },
 "G2-677": {
  "tf|Er det en reklame? Sæt ring om.": {
   "en plakat: »Den hurtigste bil i verden!« #werbung-spielzeug": "ja",
   "et skilt, hvor der står »Udgang«": "nej",
   "klassens skema": "nej",
   "et kort over byen": "nej",
   "en tilbudsavis fra en butik": "ja",
   "en bog om dinosaurer #classroom/book": "nej",
   "en lille film om smarte sko i biografen #werbung-schuhe": "ja",
   "et opslag: »Køb den nye juice!« #werbung-saft": "ja",
   "et skilt: »Tag tre, betal for to!«": "ja",
   "et brev fra mormor #da2s-oy4-lettre": "nej"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad vil en reklame have os til?": "at købe noget~at rydde op/at sove længe",
   "Hvem har lavet reklamen for den nye juice?": "de, der vil sælge den~de, der køber den/klassens lærere og elever",
   "Du får lyst til noget fra en reklame. Hvad er en god idé?": "at vente og tænke over det~at købe to med det samme/at tro på hvert eneste ord",
   "Hvorfor står der, at tilbuddet slutter på fredag?": "Vi skal skynde os at købe.~Alle holder ferie./Butikken brænder ned om fredagen.",
   "Hvem har lavet reklamen for Lynbilen?": "de, der vil sælge den~de, der køber den/klassens lærere og elever",
   "Hvad står der ikke i reklamen?": "hvad der er dårligt ved varen~hvad varen hedder/hvad varen koster",
   "Hvem har lavet reklamen for Morgenknas?": "de, der vil sælge den~de, der køber den/klassens lærere og elever",
   "Hvem har lavet reklamen for Boblejuicen?": "de, der vil sælge den~de, der køber den/klassens lærere og elever",
   "Hvem har lavet reklamen for Glitterpennen?": "de, der vil sælge den~de, der køber den/klassens lærere og elever",
   "Hvem har lavet reklamen for Superbolden?": "de, der vil sælge den~de, der køber den/klassens lærere og elever"
  },
  "sort|Kan man undersøge, om det passer, eller lokker ordene? Sæt kryds.": {
   "Skoene fås i størrelse 32.": "fakta",
   "Alle de seje har skoene!": "lokkeord",
   "Verdens bedste cykel!": "lokkeord",
   "Cyklen er blå.": "fakta",
   "Isen koster 25 kr.": "fakta",
   "Skynd dig, før det er for sent!": "lokkeord",
   "Spillet er for to til fire spillere.": "fakta",
   "Butikken åbner kl. 9.30.": "fakta",
   "Det sjoveste spil nogensinde!": "lokkeord",
   "Du bliver superglad for isen!": "lokkeord"
  },
  "match|Hvad vil reklamen have dig til? Træk streger.": {
   "»Få en gratis figur!«": "noget ekstra",
   "»Kun i dag!«": "skynde sig",
   "»Alle har den!«": "som de andre",
   "En kendt fodboldspiller drikker juicen.": "et idol"
  },
  "sort|Fakta eller lokkeord? Sæt kryds.": {
   "Tilbuddet slutter på fredag.": "fakta",
   "Alle dine venner vil have den!": "lokkeord",
   "Skynd dig!": "lokkeord",
   "ordet »kun«": "lokkeord",
   "Bilen er 20 cm lang.": "fakta",
   "Prisen er 250 kr.": "fakta",
   "Prisen er 20 kr.": "fakta",
   "Du bliver glad med det samme!": "lokkeord",
   "Prisen er 30 kr.": "fakta",
   "Der er 500 gram i pakken.": "fakta",
   "Prisen er 25 kr.": "fakta",
   "Pennen skriver med blåt.": "fakta",
   "Du skriver flottest af alle!": "lokkeord",
   "Bolden er rød.": "fakta",
   "Der er en halv liter i flasken.": "fakta",
   "Prisen er 40 kr.": "fakta",
   "Den er verdens sejeste bil!": "lokkeord",
   "Du bliver den stærkeste i klassen!": "lokkeord"
  }
 },
 "G2-906": {
  "tf|Kan du tage det med til byttedagen? Sæt ring om.": {
   "en dukke, du er blevet for stor til #toys/doll": "ja",
   "mors mobil #da2s-oy1-smartphone": "nej",
   "en jakke, som en anden ejer #winter/coat": "nej",
   "en trøje, du er vokset ud af #clothing/sweater": "ja",
   "et puslespil med alle brikker #activities/puzzle": "ja",
   "skolens lineal #classroom/ruler": "nej",
   "en bog, du er færdig med #classroom/book": "ja",
   "en legetøjsbil, du ikke bruger #toys/car": "ja",
   "et knust glas #da2s-ozn-knustglass": "nej",
   "en ting, du ikke har spurgt om lov til": "nej"
  },
  "tf|Er byttet i orden for begge? Sæt ring om.": {
   "Du fortryder, før vi bytter, og vi lader være.": "ja",
   "Den store bestemmer over den lille.": "nej",
   "Jeg plager, til du giver op.": "nej",
   "Jeg siger, at spillet er helt, men der mangler en brik.": "nej",
   "Vi ser på tingene først og bestemmer os så.": "ja",
   "Begge smiler og siger ja.": "ja",
   "Jeg tager tingen, mens du ser væk.": "nej"
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvad er der galt med puslespillet?": "Der mangler en brik.~Det er alt for let at lægge./Det er vådt.",
   "Hvornår fortryder Viggo?": "næste dag~efter et år/med det samme",
   "Hvad har Viggo med?": "et tegneseriehæfte~en bold/et puslespil",
   "Hvad gør Noor rigtigt?": "Hun siger det, som det er.~Hun gemmer puslespillet./Hun tager begge ting."
  }
 },
 "G1-667": {
  "sort|Får man løn for det? Sæt ring om ja eller nej.": {
   "Kassemedarbejderen er på arbejde i butikken. #occupations/cashier": "ja",
   "Bo er frivillig træner i fodboldklubben.": "nej",
   "Tømreren bygger et tag for en kunde.": "ja",
   "Læreren underviser 2.a hver dag. #occupations/teacher": "ja",
   "Et barn trøster sin ven. #da2s-sk-trostar": "nej",
   "Far læser højt om aftenen. #da2s-sk-saga": "nej",
   "Kokken laver mad på en restaurant. #occupations/chef": "ja",
   "Børnene går ud med pap derhjemme. #da2s-sk-sorterar": "nej",
   "Else besøger en ensom nabo.": "nej",
   "Sygeplejersken har vagt på hospitalet.": "ja"
  },
  "sort|Er det noget, vi alle er med til at betale over skatten? Sæt ring om ja eller nej.": {
   "bøger til skolen #classroom/book": "ja",
   "bibliotekaren på biblioteket #occupations/librarian": "ja",
   "kagen til familiens fest #bakery/cake": "nej",
   "en is på stranden": "nej",
   "vejen, du cykler på": "ja",
   "biografbilletten til en film": "nej",
   "naboens nye sofa": "nej",
   "brandbilen, der rykker ud": "ja",
   "lægen, når du er syg #occupations/doctor": "ja",
   "en drage til din fødselsdag #toys/kite": "nej"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvad er skat?": "penge, vi alle betaler til det, vi har sammen~en gave fra banken/penge, man gemmer i en kiste derhjemme",
   "Hvad er løn?": "penge, man får for sit arbejde~en gave fra banken/penge, man finder",
   "Hvad er en frivillig?": "et menneske, der hjælper uden at få løn~den, der aldrig arbejder/den, der tjener mest",
   "Er det arbejde at passe små børn derhjemme?": "Ja, også selv om man ikke får løn.~Ja, men kun om mandagen./Nej, for man er hjemme."
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvem betaler Lones løn?": "kommunen~hendes naboer/passagererne selv",
   "Hvad går en del af lønnen til?": "skat~busser i udlandet/gaver til chefen",
   "Hvad laver Lone uden at få løn?": "træner et hold~kører bus/sælger billetter",
   "Hvad får Lone ud af at være træner?": "glade børn~en ny bus/mange penge"
  },
  "fill|Hvad er det? Skriv ordet.": {
   "Et sted, hvor man kan låne bøger:": "bibliotek",
   "Penge, man får for sit arbejde:": "løn",
   "Et menneske, der hjælper uden at få penge:": "frivillig",
   "Penge, vi alle betaler til det, vi har sammen:": "skat"
  }
 },
 "G2-627": {
  "match|Hvem bruger det mest i sit arbejde? Træk streger.": {
   "hammer #tools/hammer": "tømreren",
   "saks #classroom/scissors": "frisøren",
   "computer #da2s-ow-laptop": "it-udvikleren",
   "traktor #vehicles/tractor": "landmanden"
  },
  "sort|Redskab eller evne? Sæt kryds.": {
   "en computer": "redskab",
   "at trøste et barn": "evne",
   "en pande": "redskab",
   "et termometer": "redskab",
   "at lytte godt": "evne",
   "at klippe lige": "evne",
   "en hammer": "redskab",
   "at smage maden til": "evne",
   "at løse et problem": "evne",
   "en saks": "redskab",
   "en traktor": "redskab",
   "at måle nøjagtigt": "evne"
  },
  "match|Hvad skal man kunne? Træk streger.": {
   "it-udvikleren": "computeren",
   "sygeplejersken #sygeplejerske": "passe syge",
   "pædagogen": "lege",
   "kokken #occupations/chef": "smage til",
   "tømreren #occupations/carpenter": "måle",
   "frisøren": "klippe",
   "landmanden #occupations/farmer": "dyr og marker"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvem kan blive tømrer?": "både kvinder og mænd~kun kvinder/kun mænd",
   "Du har en hammer. Kan du så bygge et hus?": "Nej, jeg skal også lære hvordan.~Ja, hammeren kan selv./Ja, hvis hammeren er ny og dyr.",
   "Hvordan bliver man god til at klippe hår?": "Man lærer det og øver sig.~Man er født med det./Man køber en dyr saks."
  }
 },
 "G2-757": {
  "match|Hvad bruger man tingen til? Træk streger.": {
   "#music/guitar": "spille musik",
   "#da2s-om-grill": "grille",
   "#da2s-om-billet": "sælge billetter",
   "#da2s-om-kost": "feje",
   "#kitchen tools/bowl": "røre dej til kage"
  },
  "tf|Hvad er rigtigt? Sæt ring om.": {
   "Også børn hjælper til.": "rigtigt",
   "Den, der rydder op, er også vigtig.": "rigtigt",
   "Kun den, der spiller musik, er vigtig.": "forkert",
   "Frivillige får den højeste løn.": "forkert",
   "Den hurtigste skal lave det hele selv.": "forkert",
   "Børn må ikke hjælpe til.": "forkert",
   "En frivillig hjælper uden at få løn.": "rigtigt",
   "Det er fint at være to om en opgave.": "rigtigt"
  },
  "match|Hvad gør de ved det? Træk streger.": {
   "Ingen ved, hvornår festen er.": "plakater",
   "Der er meget stille på pladsen.": "band",
   "Det begynder at regne.": "et telt",
   "Alle er sultne.": "griller",
   "Der ligger affald på græsset.": "samler skrald"
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvorfor er der pludselig lang kø?": "En billetsælger er blevet syg.~Kagen er brændt på./Musikken er for høj.",
   "Hvad gør alle til sidst?": "De rydder op.~De køber billetter./De maler klubhuset.",
   "Hvem griller?": "fru Olsen~Mikkels lillesøster/træner Hassan",
   "Hvordan bliver problemet løst?": "To børn hjælper i billetboden.~Alle går hjem./Festen bliver aflyst."
  }
 },
 "G2-190": {
  "match|Hvilket svar passer? Træk streger.": {
   "Hvor arbejder du?": "på et hospital",
   "Hvornår begynder du?": "klokken syv",
   "Hvem arbejder du sammen med?": "med en læge",
   "Hvad har du på?": "en hvid kittel",
   "Hvordan kommer du på arbejde?": "på cykel"
  },
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Interviewet er slut. Hvad siger du?": "»Tak, fordi du ville svare.«~»Hvad tjener du?«/»Nu gider jeg ikke spørge mere.«",
   "Hvilket spørgsmål giver det længste svar?": "»Hvad laver du på en dag?«~»Er du træt?«/»Kan du bedst lide kaffe eller te?«",
   "Du forstod ikke svaret. Hvad siger du?": "»Vil du sige det en gang til?«~»Det er lige meget, vi går bare videre.«/»Du taler mærkeligt.«",
   "Hvilket spørgsmål handler om redskaber?": "»Hvad bruger du i dit arbejde?«~»Hvor bor du?«/»Hvornår har du fri i weekenden?«"
  },
  "ask|Hvad står der i interviewet? Sæt kryds.": {
   "Hvad laver Mette?": "Hun trækker ledninger.~Hun maler huse./Hun sælger lamper i en butik.",
   "Hvad kan Jens bedst lide?": "når børn viser noget nyt, de kan~når børnene er gået hjem/når det regner hele dagen",
   "Hvad gør Fatima, når nogen er bange?": "Hun tager den med ro.~Hun arbejder hurtigere./Hun går hjem.",
   "Får Poul løn for det?": "Nej, han hjælper sin forening.~Ja, af børnene./Ja, han får løn af børnenes forældre.",
   "Hvad kan Sanne godt lide at se?": "en kalv, der rejser sig~en ko, der sover under et træ/en mark uden korn",
   "Hvor arbejder Jens?": "i en børnehave~i en vantefabrik/på et hospital",
   "Hvad ser Fatima på hele dagen?": "tænder~sko/øjne",
   "Hvad laver Poul nu?": "Han reparerer cykler.~Han kører bus./Han sælger skruer.",
   "Hvad er svært for Sanne?": "Dyrene skal passes hver dag.~Hun er bange for køer./Marken er alt for lille til korn.",
   "Hvad er svært?": "at være nøjagtig~at stå tidligt op/at tænde lyset"
  }
 },
 "G2-126": {
  "ask|Hvad er det? Sæt kryds.": {
   "Der ligger blomster på en kiste. Hvad er det?": "begravelse~bryllup/konfirmation",
   "Eleverne går i 7. klasse, og de er i fint tøj. Hvad er det?": "konfirmation~begravelse/dåb",
   "Gæsterne kaster ris. Hvad er det?": "bryllup~begravelse/dåb",
   "Fadderne står ved døbefonten. Hvad er det?": "dåb~begravelse/bryllup"
  },
  "match|Hvad er det? Træk streger.": {
   "#da2s-oz7-sormukset": "bryllup",
   "#dopfunt": "dåb",
   "#da2s-om-gravsten": "begravelse",
   "#da2s-sm-konf": "konfirmation"
  },
  "sort|Hvor sker det? Sæt kryds.": {
   "Orglet spiller, og præsten siger farvel ved kisten.": "i kirken",
   "Brudeparret står foran alteret.": "i kirken",
   "Præsten siger de unges navne til konfirmationen.": "i kirken",
   "Familien holder navnefest i haven.": "et andet sted",
   "En ven taler ved en begravelse uden præst.": "et andet sted",
   "De unge holder nonfirmation.": "et andet sted",
   "To bliver gift på rådhuset.": "et andet sted",
   "Præsten hælder vand på barnets hoved.": "i kirken"
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvad er ens for de to drenge?": "Familien holder fest for dem.~De er begge i kirken./De får begge en lille hund i gave.",
   "Hvor er Asta?": "til sin fætters konfirmation~til en babys dåb/til sin søsters bryllup",
   "Hvad gør Malthe om mandagen?": "Han har fri med sine venner.~Han arbejder i kirken hele dagen./Han bliver døbt.",
   "Hvad holder Malthes ven?": "nonfirmation~bryllup/dåb"
  },
  "fill|Hvad er det? Skriv.": {
   "Barnet får vand på hovedet:": "dåb",
   "To mennesker lover at holde sammen:": "bryllup",
   "Familie og venner siger farvel til en død:": "begravelse",
   "De unge går i 7. eller 8. klasse:": "konfirmation"
  }
 },
 "G2-752": {
  "tf|Hvad er rigtigt? Sæt ring om.": {
   "Klokkerne hænger i tårnet.": "rigtigt",
   "Der er grave på kirkegården.": "rigtigt",
   "Våbenhuset ligger på taget.": "forkert",
   "Kirken blev bygget sidste år.": "forkert",
   "Klokkerne hænger på kirkegården.": "forkert",
   "Kirken er bygget af træ.": "forkert",
   "Man går ind gennem våbenhuset.": "rigtigt",
   "Muren er kalket hvid.": "rigtigt",
   "Kirken har et tårn.": "rigtigt",
   "Kirken har ingen vinduer.": "forkert"
  },
  "sort|Hvilket billede passer det til? Sæt kryds.": {
   "Der er ikke noget tårn.": "før",
   "Taget er rødt.": "nu",
   "Man kan se de grå sten.": "før",
   "Vinduerne er større.": "nu",
   "Muren er hvid.": "nu",
   "Der er et højt tårn.": "nu",
   "Vinduerne er meget små.": "før",
   "Taget er brunt.": "før"
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvor gammel er kirken?": "omkring 800 år~omkring 8 år/omkring 80 år",
   "Hvad gjorde man senere med billederne?": "Man malede dem over med kalk.~Man klippede dem i stykker./Man solgte dem.",
   "Hvad blev bygget til kirken senere?": "et tårn~en skorsten/en svømmehal",
   "Hvorfor malede man billeder på kirkens vægge?": "De fortalte Bibelens historier.~De holdt på varmen./De viste folk vejen ind til byen.",
   "Hvad brugte man våbenhuset til?": "at gemme våben~at bage brød/at sælge våben til gæsterne"
  }
 },
 "G2-191": {
  "ask|Hvad er rigtigt? Sæt kryds.": {
   "Hvorfor bliver folk på gaden overraskede?": "De hører deres eget sprog.~Alle husene er væk./Det begynder at sne.",
   "Hvad kalder mange pinsen?": "kirkens fødselsdag~høstens dag/lysets nat",
   "Hvor mange dage efter påske er det pinse, når man tæller påskedag med?": "50 dage~365 dage/5 dage",
   "Hvilken fugl er et tegn for pinsen?": "duen~svanen/uglen"
  },
  "tf|Hører det til pinsen? Sæt ring om.": {
   "Folk har fri om mandagen.": "ja",
   "Man går luciaoptog.": "nej",
   "Børnene slår katten af tønden.": "nej",
   "Man skærer ansigter i græskar.": "nej",
   "Kirken holder gudstjeneste ude i det fri.": "ja",
   "Man tænder det første adventslys.": "nej",
   "Nogle står tidligt op for at se solen danse.": "ja",
   "Folk tager på skovtur.": "ja",
   "Man gemmer æg i haven.": "nej"
  }
 },
 "G1-023": {
  "tf|Rigtigt eller forkert? Sæt ring om.": {
   "Ramadanen varer en måned.": "rigtigt",
   "Børn behøver ikke at faste.": "rigtigt",
   "Til eid får børnene gaver.": "rigtigt",
   "De voksne spiser midt på dagen.": "forkert",
   "Eid ligger før ramadanen.": "forkert",
   "Alle børn skal faste.": "forkert",
   "Ramadanen varer én dag.": "forkert",
   "Familien spiser, når solen er gået ned.": "rigtigt"
  },
  "sort|Er det i ramadanen eller til eid? Sæt kryds.": {
   "Familien venter på, at solen går ned.": "ramadan",
   "Fasten er slut.": "eid",
   "De ønsker hinanden en glædelig fest.": "eid",
   "Børnene får små gaver.": "eid",
   "De spiser en daddel om aftenen.": "ramadan",
   "De voksne spiser ikke om dagen.": "ramadan"
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvornår fejrer de eid?": "når måneden er slut~før ramadanen begynder/midt i ramadanen",
   "Hvem behøver ikke at faste?": "Aya og Yusuf~de voksne i familien/far",
   "Hvad spiser familien først om aftenen?": "en daddel~en is/et æble",
   "Hvad tager Aya og Yusuf med i skole?": "deres madpakker~bedstefars nye hat/deres gaver"
  },
  "fill|Hvad er det? Skriv ordet.": {
   "Den muslimske kalender følger": "månen",
   "En sød, brun frugt:": "daddel",
   "Festen, når måneden er slut:": "eid",
   "Måneden, hvor mange voksne muslimer faster:": "ramadan"
  }
 },
 "G2-751": {
  "sort|Hvilken religion hører det til? Sæt kryds.": {
   "synagoge #synagoge": "jødedom",
   "halvmåne #da2s-ozn-halvmaane": "islam",
   "Bibelen #da2s-om-bibelen": "kristendom",
   "Koranen #koranen": "islam",
   "Toraen #torarulle": "jødedom",
   "davidsstjerne #da2s-ozn-davidstj": "jødedom",
   "kirke #da2s-ozg-kirke": "kristendom",
   "moské #moske": "islam",
   "kors #easter/cross": "kristendom"
  },
  "match|Hvor mødes de? Træk streger.": {
   "jøder": "synagoge",
   "muslimer": "moské",
   "kristne": "kirke"
  },
  "tf|Er det ens for kirken, synagogen og moskeen? Sæt ring om.": {
   "Folk beder der.": "ja",
   "Man fejrer fester der.": "ja",
   "Der bliver læst i Koranen.": "nej",
   "Børn lærer om religionen der.": "ja",
   "Man tager skoene af ved døren.": "nej",
   "Huset hedder en kirke.": "nej",
   "Folk mødes der.": "ja",
   "Der er et kors på taget.": "nej"
  },
  "ask|Hvad står der i teksten? Sæt kryds.": {
   "Hvem tænder et lys i kirken?": "Johanne~Miriam/Yusuf",
   "Hvornår er Miriam i synagogen?": "om lørdagen~hver aften/om mandagen",
   "Hvem er i moskeen?": "Yusuf~Johanne/Miriam",
   "Hvad gør Yusuf og far først?": "De tager skoene af.~De læser i Bibelen./De tænder et lys.",
   "Hvem hører fra Toraen?": "Miriam~Johanne/Yusuf"
  }
 }
};
const PLACE = {"G2-139":{"stue65":{"fjernsynet":[354,75.6],"radioen":[150,47.6],"telefonen":[410,71.6],"mælkeflasken":[76,201.6],"pladespilleren":[232,129.6],"kakkelovnen":[48,35.6]}},"G2-033":{"skolestue":{"planchen":[394,105.4],"kakkelovnen":[82,111.4],"træskoene":[374,191.4],"kuglerammen":[70,27.4],"tavlen":[306,39.4]}},"G2-752":{"gammel kirke":{"vinduet":[340,220.3],"kirkegården":[548,136.3],"våbenhuset":[196,230.3],"tårnet":[92,124.3]}}};
const SEQ = {
 "G2-117": {
  "Jeg kører lige over krydset i højre side. < Jeg stopper ved hjørnet på den anden side.": 1,
  "Jeg kører lige over krydset i højre side. < Jeg venter, til der er grønt eller fri vej.": 1,
  "Jeg kører lige over krydset i højre side. < Jeg kører over til venstre.": 1,
  "Jeg stopper ved hjørnet på den anden side. < Jeg venter, til der er grønt eller fri vej.": 1,
  "Jeg stopper ved hjørnet på den anden side. < Jeg kører over til venstre.": 1,
  "Jeg venter, til der er grønt eller fri vej. < Jeg kører over til venstre.": 1
 },
 "G2-680": {
  "Jeg venter ved stoppestedet. < De andre står af bussen.": 1,
  "Jeg venter ved stoppestedet. < Jeg går ind og finder en plads.": 1,
  "Jeg venter ved stoppestedet. < Jeg spænder selen, og bussen kører.": 1,
  "De andre står af bussen. < Jeg går ind og finder en plads.": 1,
  "De andre står af bussen. < Jeg spænder selen, og bussen kører.": 1,
  "Jeg går ind og finder en plads. < Jeg spænder selen, og bussen kører.": 1,
  "Jeg trykker på stop. < Bussen holder, og døren går op.": 1,
  "Jeg trykker på stop. < Jeg stiger af og bliver på fortovet.": 1,
  "Jeg trykker på stop. < Bussen er kørt, og jeg går over vejen.": 1,
  "Bussen holder, og døren går op. < Jeg stiger af og bliver på fortovet.": 1,
  "Bussen holder, og døren går op. < Bussen er kørt, og jeg går over vejen.": 1,
  "Jeg stiger af og bliver på fortovet. < Bussen er kørt, og jeg går over vejen.": 1
 },
 "G2-685": {
  "Alarmen lyder, og vi lytter. #da2s-sm-br1 < Vi stiller os på række. #da2s-sm-br2": 1,
  "Alarmen lyder, og vi lytter. #da2s-sm-br1 < Læreren lukker døren efter os. #da2s-sm-br3": 1,
  "Alarmen lyder, og vi lytter. #da2s-sm-br1 < Vi bliver talt ude ved skiltet. #da2s-sm-br4": 1,
  "Vi stiller os på række. #da2s-sm-br2 < Læreren lukker døren efter os. #da2s-sm-br3": 1,
  "Vi stiller os på række. #da2s-sm-br2 < Vi bliver talt ude ved skiltet. #da2s-sm-br4": 1,
  "Læreren lukker døren efter os. #da2s-sm-br3 < Vi bliver talt ude ved skiltet. #da2s-sm-br4": 1,
  "Alarmen lyder. < Vi lægger alt fra os og går på række.": 1,
  "Alarmen lyder. < Vi går ud ad den nærmeste udgang.": 1,
  "Alarmen lyder. < Vi bliver talt ved samlingsstedet.": 1,
  "Vi lægger alt fra os og går på række. < Vi går ud ad den nærmeste udgang.": 1,
  "Vi lægger alt fra os og går på række. < Vi bliver talt ved samlingsstedet.": 1,
  "Vi går ud ad den nærmeste udgang. < Vi bliver talt ved samlingsstedet.": 1,
  "Alarmen lyder. < Læreren åbner døren og ser, om vejen er fri.": 1,
  "Alarmen lyder. < Klassen går ud på række.": 1,
  "Alarmen lyder. < Alle er ude, og læreren siger det til skolens leder.": 1,
  "Læreren åbner døren og ser, om vejen er fri. < Klassen går ud på række.": 1,
  "Læreren åbner døren og ser, om vejen er fri. < Alle er ude, og læreren siger det til skolens leder.": 1,
  "Klassen går ud på række. < Alle er ude, og læreren siger det til skolens leder.": 1
 },
 "G2-198": {
  "Alma stopper legen. #da2s-sm-fa1a < Alma taler til Mikkel. #da2s-sm-fa2a": 1,
  "Alma stopper legen. #da2s-sm-fa1a < Alma henter en voksen. #da2s-sm-fa3a": 1,
  "Alma stopper legen. #da2s-sm-fa1a < Alma bliver hos Mikkel. #da2s-sm-fa4a": 1,
  "Alma taler til Mikkel. #da2s-sm-fa2a < Alma henter en voksen. #da2s-sm-fa3a": 1,
  "Alma taler til Mikkel. #da2s-sm-fa2a < Alma bliver hos Mikkel. #da2s-sm-fa4a": 1,
  "Alma henter en voksen. #da2s-sm-fa3a < Alma bliver hos Mikkel. #da2s-sm-fa4a": 1,
  "Freja stopper legen. #da2s-sm-fa1b < Freja taler til Yusuf. #da2s-sm-fa2b": 1,
  "Freja stopper legen. #da2s-sm-fa1b < Freja henter en voksen. #da2s-sm-fa3b": 1,
  "Freja stopper legen. #da2s-sm-fa1b < Freja bliver hos Yusuf. #da2s-sm-fa4b": 1,
  "Freja taler til Yusuf. #da2s-sm-fa2b < Freja henter en voksen. #da2s-sm-fa3b": 1,
  "Freja taler til Yusuf. #da2s-sm-fa2b < Freja bliver hos Yusuf. #da2s-sm-fa4b": 1,
  "Freja henter en voksen. #da2s-sm-fa3b < Freja bliver hos Yusuf. #da2s-sm-fa4b": 1,
  "Skab sikkerhed: Stop legen, og se dig om. #da2s-sm-fa1a < Vurder personen: »Kan du høre mig?« #da2s-sm-fa2a": 1,
  "Skab sikkerhed: Stop legen, og se dig om. #da2s-sm-fa1a < Tilkald hjælp: Hent en voksen. Ring 1-1-2. #da2s-sm-fa3a": 1,
  "Skab sikkerhed: Stop legen, og se dig om. #da2s-sm-fa1a < Giv førstehjælp: Bliv hos personen, og hold personen varm. #da2s-sm-fa4a": 1,
  "Vurder personen: »Kan du høre mig?« #da2s-sm-fa2a < Tilkald hjælp: Hent en voksen. Ring 1-1-2. #da2s-sm-fa3a": 1,
  "Vurder personen: »Kan du høre mig?« #da2s-sm-fa2a < Giv førstehjælp: Bliv hos personen, og hold personen varm. #da2s-sm-fa4a": 1,
  "Tilkald hjælp: Hent en voksen. Ring 1-1-2. #da2s-sm-fa3a < Giv førstehjælp: Bliv hos personen, og hold personen varm. #da2s-sm-fa4a": 1,
  "Skab sikkerhed: Stop legen, og se dig om. #da2s-sm-fa1b < Vurder personen: »Kan du høre mig?« #da2s-sm-fa2b": 1,
  "Skab sikkerhed: Stop legen, og se dig om. #da2s-sm-fa1b < Tilkald hjælp: Hent en voksen. Ring 1-1-2. #da2s-sm-fa3b": 1,
  "Skab sikkerhed: Stop legen, og se dig om. #da2s-sm-fa1b < Giv førstehjælp: Bliv hos personen, og hold personen varm. #da2s-sm-fa4b": 1,
  "Vurder personen: »Kan du høre mig?« #da2s-sm-fa2b < Tilkald hjælp: Hent en voksen. Ring 1-1-2. #da2s-sm-fa3b": 1,
  "Vurder personen: »Kan du høre mig?« #da2s-sm-fa2b < Giv førstehjælp: Bliv hos personen, og hold personen varm. #da2s-sm-fa4b": 1,
  "Tilkald hjælp: Hent en voksen. Ring 1-1-2. #da2s-sm-fa3b < Giv førstehjælp: Bliv hos personen, og hold personen varm. #da2s-sm-fa4b": 1,
  "Skab sikkerhed: Stop legen, og se dig om. < Vurder personen: »Kan du høre mig?«": 1,
  "Skab sikkerhed: Stop legen, og se dig om. < Tilkald hjælp: Hent en voksen. Ring 1-1-2.": 1,
  "Skab sikkerhed: Stop legen, og se dig om. < Giv førstehjælp: Bliv hos personen, og hold personen varm.": 1,
  "Vurder personen: »Kan du høre mig?« < Tilkald hjælp: Hent en voksen. Ring 1-1-2.": 1,
  "Vurder personen: »Kan du høre mig?« < Giv førstehjælp: Bliv hos personen, og hold personen varm.": 1,
  "Tilkald hjælp: Hent en voksen. Ring 1-1-2. < Giv førstehjælp: Bliv hos personen, og hold personen varm.": 1
 },
 "G2-030": {
  "Abraham og Sara er gamle og har ikke fået et barn sammen. #da2s-sm-abr1 < De rejser langt med deres dyr. #da2s-sm-abr2": 1,
  "Abraham og Sara er gamle og har ikke fået et barn sammen. #da2s-sm-abr1 < Abraham ser på stjernerne. #da2s-sm-abr3": 1,
  "Abraham og Sara er gamle og har ikke fået et barn sammen. #da2s-sm-abr1 < Sara får en lille søn, Isak. #da2s-sm-abr4": 1,
  "De rejser langt med deres dyr. #da2s-sm-abr2 < Abraham ser på stjernerne. #da2s-sm-abr3": 1,
  "De rejser langt med deres dyr. #da2s-sm-abr2 < Sara får en lille søn, Isak. #da2s-sm-abr4": 1,
  "Abraham ser på stjernerne. #da2s-sm-abr3 < Sara får en lille søn, Isak. #da2s-sm-abr4": 1
 },
 "G2-197": {
  "Josef får en farvet kjortel. #da2s-sm-jo1 < Brødrene sætter ham i en brønd. #da2s-sm-jo2": 1,
  "Josef får en farvet kjortel. #da2s-sm-jo1 < Josef samler korn. #da2s-sm-jo5": 1,
  "Josef får en farvet kjortel. #da2s-sm-jo1 < Josef tilgiver sine brødre. #da2s-sm-jo6": 1,
  "Brødrene sætter ham i en brønd. #da2s-sm-jo2 < Josef samler korn. #da2s-sm-jo5": 1,
  "Brødrene sætter ham i en brønd. #da2s-sm-jo2 < Josef tilgiver sine brødre. #da2s-sm-jo6": 1,
  "Josef samler korn. #da2s-sm-jo5 < Josef tilgiver sine brødre. #da2s-sm-jo6": 1,
  "Josef får en farvet kjortel. #da2s-sm-jo1 < Josef kommer til Egypten. #da2s-sm-jo3": 1,
  "Josef får en farvet kjortel. #da2s-sm-jo1 < Josef forklarer faraos drøm. #da2s-sm-jo4": 1,
  "Brødrene sætter ham i en brønd. #da2s-sm-jo2 < Josef kommer til Egypten. #da2s-sm-jo3": 1,
  "Brødrene sætter ham i en brønd. #da2s-sm-jo2 < Josef forklarer faraos drøm. #da2s-sm-jo4": 1,
  "Josef kommer til Egypten. #da2s-sm-jo3 < Josef forklarer faraos drøm. #da2s-sm-jo4": 1,
  "Josef kommer til Egypten. #da2s-sm-jo3 < Josef samler korn. #da2s-sm-jo5": 1,
  "Josef kommer til Egypten. #da2s-sm-jo3 < Josef tilgiver sine brødre. #da2s-sm-jo6": 1,
  "Josef forklarer faraos drøm. #da2s-sm-jo4 < Josef samler korn. #da2s-sm-jo5": 1,
  "Josef forklarer faraos drøm. #da2s-sm-jo4 < Josef tilgiver sine brødre. #da2s-sm-jo6": 1
 },
 "G1-025": {
  "Moses ligger i en kurv ved floden. #da2s-sw-vass < Moses taler med farao. #da2s-sw-farao": 1,
  "Moses ligger i en kurv ved floden. #da2s-sw-vass < Folket går gennem havet. #da2s-sw-havet": 1,
  "Moses ligger i en kurv ved floden. #da2s-sw-vass < I dag fejrer en familie pesach. #da2s-sw-seder": 1,
  "Moses taler med farao. #da2s-sw-farao < Folket går gennem havet. #da2s-sw-havet": 1,
  "Moses taler med farao. #da2s-sw-farao < I dag fejrer en familie pesach. #da2s-sw-seder": 1,
  "Folket går gennem havet. #da2s-sw-havet < I dag fejrer en familie pesach. #da2s-sw-seder": 1
 },
 "G2-196": {
  "Jonas løber væk fra sin opgave. #da2s-sm-jn1 < En stor fisk sluger Jonas. #da2s-sm-jn3": 1,
  "Jonas løber væk fra sin opgave. #da2s-sm-jn1 < Jonas kommer op på stranden. #da2s-sm-jn5": 1,
  "En stor fisk sluger Jonas. #da2s-sm-jn3 < Jonas kommer op på stranden. #da2s-sm-jn5": 1,
  "Der bliver storm på havet. #da2s-sm-jn2 < En stor fisk sluger Jonas. #da2s-sm-jn3": 1,
  "Der bliver storm på havet. #da2s-sm-jn2 < Jonas kommer op på stranden. #da2s-sm-jn5": 1,
  "Jonas løber væk fra sin opgave. #da2s-sm-jn1 < Der bliver storm på havet. #da2s-sm-jn2": 1,
  "Jonas løber væk fra sin opgave. #da2s-sm-jn1 < Jonas beder i fiskens mave. #da2s-sm-jn4": 1,
  "Der bliver storm på havet. #da2s-sm-jn2 < Jonas beder i fiskens mave. #da2s-sm-jn4": 1,
  "En stor fisk sluger Jonas. #da2s-sm-jn3 < Jonas beder i fiskens mave. #da2s-sm-jn4": 1,
  "Jonas beder i fiskens mave. #da2s-sm-jn4 < Jonas kommer op på stranden. #da2s-sm-jn5": 1
 },
 "G2-754": {
  "Man bytter fisk for korn. #byteshandel < Man betaler med sølv, der bliver vejet. #da2s-ozn-veiesolv": 1,
  "Man bytter fisk for korn. #byteshandel < Man betaler med mønter og sedler. #da2s-om-penge": 1,
  "Man bytter fisk for korn. #byteshandel < Man betaler med kort. #da2s-ozn-kort": 1,
  "Man betaler med sølv, der bliver vejet. #da2s-ozn-veiesolv < Man betaler med mønter og sedler. #da2s-om-penge": 1,
  "Man betaler med sølv, der bliver vejet. #da2s-ozn-veiesolv < Man betaler med kort. #da2s-ozn-kort": 1,
  "Man betaler med mønter og sedler. #da2s-om-penge < Man betaler med kort. #da2s-ozn-kort": 1,
  "Man bytter fisk for korn. #byteshandel < Man betaler med sin mobil. #da2s-ozn-mobilbetal": 1,
  "Man betaler med mønter og sedler. #da2s-om-penge < Man betaler med sin mobil. #da2s-ozn-mobilbetal": 1,
  "Man betaler med kort. #da2s-ozn-kort < Man betaler med sin mobil. #da2s-ozn-mobilbetal": 1,
  "Man betaler med sølv, der bliver vejet. #da2s-ozn-veiesolv < Man betaler med sin mobil. #da2s-ozn-mobilbetal": 1
 },
 "G2-912": {
  "Folk hører musik på en grammofon. #da2s-oz7-gramofoni < De første familier køber fjernsyn. #da2s-ozn-tv60": 1,
  "Folk hører musik på en grammofon. #da2s-oz7-gramofoni < De første store mobiltelefoner kommer. #da2s-ozn-mobil1973": 1,
  "Folk hører musik på en grammofon. #da2s-oz7-gramofoni < De fleste har en smartphone. #da2s-oy1-smartphone": 1,
  "De første familier køber fjernsyn. #da2s-ozn-tv60 < De første store mobiltelefoner kommer. #da2s-ozn-mobil1973": 1,
  "De første familier køber fjernsyn. #da2s-ozn-tv60 < De fleste har en smartphone. #da2s-oy1-smartphone": 1,
  "De første store mobiltelefoner kommer. #da2s-ozn-mobil1973 < De fleste har en smartphone. #da2s-oy1-smartphone": 1
 },
 "G2-195": {
  "De vise mænd ser en stjerne. #da2s-sm-vm1 < De rejser langt på kameler. #da2s-sm-vm2": 1,
  "De vise mænd ser en stjerne. #da2s-sm-vm1 < De giver barnet tre gaver. #da2s-sm-vm5": 1,
  "De rejser langt på kameler. #da2s-sm-vm2 < De giver barnet tre gaver. #da2s-sm-vm5": 1,
  "De vise mænd ser en stjerne. #da2s-sm-vm1 < Stjernen viser vej til barnet. #da2s-sm-vm4": 1,
  "Stjernen viser vej til barnet. #da2s-sm-vm4 < De giver barnet tre gaver. #da2s-sm-vm5": 1,
  "De vise mænd ser en stjerne. #da2s-sm-vm1 < De spørger kong Herodes. #da2s-sm-vm3": 1,
  "De spørger kong Herodes. #da2s-sm-vm3 < De giver barnet tre gaver. #da2s-sm-vm5": 1,
  "De rejser langt på kameler. #da2s-sm-vm2 < Stjernen viser vej til barnet. #da2s-sm-vm4": 1,
  "De spørger kong Herodes. #da2s-sm-vm3 < Stjernen viser vej til barnet. #da2s-sm-vm4": 1,
  "De rejser langt på kameler. #da2s-sm-vm2 < De spørger kong Herodes. #da2s-sm-vm3": 1
 },
 "G2-810": {
  "Oskar vælter Majas tårn. < Maja siger: »Jeg bliver ked af det.«": 1,
  "Oskar vælter Majas tårn. < Oskar siger: »Undskyld.«": 1,
  "Oskar vælter Majas tårn. < De bygger et nyt tårn sammen.": 1,
  "Maja siger: »Jeg bliver ked af det.« < Oskar siger: »Undskyld.«": 1,
  "Maja siger: »Jeg bliver ked af det.« < De bygger et nyt tårn sammen.": 1,
  "Oskar siger: »Undskyld.« < De bygger et nyt tårn sammen.": 1,
  "Oskar tager Majas bold. < Maja siger: »Stop, det er min.«": 1,
  "Oskar tager Majas bold. < Oskar giver bolden tilbage og siger undskyld.": 1,
  "Oskar tager Majas bold. < De spiller bold sammen.": 1,
  "Maja siger: »Stop, det er min.« < Oskar giver bolden tilbage og siger undskyld.": 1,
  "Maja siger: »Stop, det er min.« < De spiller bold sammen.": 1,
  "Oskar giver bolden tilbage og siger undskyld. < De spiller bold sammen.": 1,
  "Maja glemmer at vente på Oskar. < Oskar siger: »Du gik uden mig.«": 1,
  "Maja glemmer at vente på Oskar. < Maja siger: »Undskyld, jeg glemte det.«": 1,
  "Maja glemmer at vente på Oskar. < Næste dag følges de ad.": 1,
  "Oskar siger: »Du gik uden mig.« < Maja siger: »Undskyld, jeg glemte det.«": 1,
  "Oskar siger: »Du gik uden mig.« < Næste dag følges de ad.": 1,
  "Maja siger: »Undskyld, jeg glemte det.« < Næste dag følges de ad.": 1,
  "Maja griner ad Oskars tegning. < Oskar lægger tegningen væk og bliver stille.": 1,
  "Maja griner ad Oskars tegning. < Maja siger: »Det var ikke pænt gjort af mig.«": 1,
  "Maja griner ad Oskars tegning. < De tegner et stort skib sammen.": 1,
  "Oskar lægger tegningen væk og bliver stille. < Maja siger: »Det var ikke pænt gjort af mig.«": 1,
  "Oskar lægger tegningen væk og bliver stille. < De tegner et stort skib sammen.": 1,
  "Maja siger: »Det var ikke pænt gjort af mig.« < De tegner et stort skib sammen.": 1,
  "Oskar siger noget grimt til Maja. < Maja går hen til læreren.": 1,
  "Oskar siger noget grimt til Maja. < De tre taler sammen, og Oskar siger undskyld.": 1,
  "Oskar siger noget grimt til Maja. < Maja og Oskar leger igen efter lidt tid.": 1,
  "Maja går hen til læreren. < De tre taler sammen, og Oskar siger undskyld.": 1,
  "Maja går hen til læreren. < Maja og Oskar leger igen efter lidt tid.": 1,
  "De tre taler sammen, og Oskar siger undskyld. < Maja og Oskar leger igen efter lidt tid.": 1
 },
 "G2-816": {
  "Du får beskeden og svarer ikke. < Du tager et billede af skærmen.": 1,
  "Du får beskeden og svarer ikke. < Du viser billedet til en voksen.": 1,
  "Du får beskeden og svarer ikke. < Sammen blokerer I den, der skrev.": 1,
  "Du tager et billede af skærmen. < Du viser billedet til en voksen.": 1,
  "Du tager et billede af skærmen. < Sammen blokerer I den, der skrev.": 1,
  "Du viser billedet til en voksen. < Sammen blokerer I den, der skrev.": 1
 },
 "G2-193": {
  "En mand ligger såret på vejen. #da2s-sm-sm1 < To mænd ser ham og går forbi. #da2s-sm-sm2": 1,
  "En mand ligger såret på vejen. #da2s-sm-sm1 < En samaritaner giver ham forbinding på. #da2s-sm-sm3": 1,
  "En mand ligger såret på vejen. #da2s-sm-sm1 < Manden rider på æslet. #da2s-sm-sm4": 1,
  "To mænd ser ham og går forbi. #da2s-sm-sm2 < En samaritaner giver ham forbinding på. #da2s-sm-sm3": 1,
  "To mænd ser ham og går forbi. #da2s-sm-sm2 < Manden rider på æslet. #da2s-sm-sm4": 1,
  "En samaritaner giver ham forbinding på. #da2s-sm-sm3 < Manden rider på æslet. #da2s-sm-sm4": 1,
  "En mand ligger såret på vejen. #da2s-sm-sm1 < Samaritaneren betaler værten på kroen. #da2s-sm-sm5": 1,
  "To mænd ser ham og går forbi. #da2s-sm-sm2 < Samaritaneren betaler værten på kroen. #da2s-sm-sm5": 1,
  "En samaritaner giver ham forbinding på. #da2s-sm-sm3 < Samaritaneren betaler værten på kroen. #da2s-sm-sm5": 1,
  "Manden rider på æslet. #da2s-sm-sm4 < Samaritaneren betaler værten på kroen. #da2s-sm-sm5": 1
 },
 "G2-192": {
  "Zakæus tager for mange penge. #da2s-sm-za1 < Han klatrer op i et træ for at se Jesus. #da2s-sm-za2": 1,
  "Zakæus tager for mange penge. #da2s-sm-za1 < Jesus spiser hos Zakæus. #da2s-sm-za3": 1,
  "Han klatrer op i et træ for at se Jesus. #da2s-sm-za2 < Jesus spiser hos Zakæus. #da2s-sm-za3": 1,
  "Zakæus tager for mange penge. #da2s-sm-za1 < Zakæus giver pengene tilbage. #da2s-sm-za4": 1,
  "Han klatrer op i et træ for at se Jesus. #da2s-sm-za2 < Zakæus giver pengene tilbage. #da2s-sm-za4": 1,
  "Jesus spiser hos Zakæus. #da2s-sm-za3 < Zakæus giver pengene tilbage. #da2s-sm-za4": 1
 },
 "G2-906": {
  "Du spørger om lov derhjemme. < Du afleverer tingen og får et byttemærke.": 1,
  "Du spørger om lov derhjemme. < Du bytter mærket til en ny ting.": 1,
  "Du spørger om lov derhjemme. < Alle rydder op sammen.": 1,
  "Du afleverer tingen og får et byttemærke. < Du bytter mærket til en ny ting.": 1,
  "Du afleverer tingen og får et byttemærke. < Alle rydder op sammen.": 1,
  "Du bytter mærket til en ny ting. < Alle rydder op sammen.": 1,
  "Du spørger om lov derhjemme. < Du vasker tingen.": 1,
  "Du vasker tingen. < Du afleverer tingen og får et byttemærke.": 1,
  "Du vasker tingen. < Du bytter mærket til en ny ting.": 1,
  "Du vasker tingen. < Alle rydder op sammen.": 1
 },
 "G2-757": {
  "Klubben vælger en dag. < De hænger plakater op.": 1,
  "Klubben vælger en dag. < De sætter borde op på pladsen.": 1,
  "Klubben vælger en dag. < Gæsterne spiser og danser.": 1,
  "Klubben vælger en dag. < Alle rydder op sammen.": 1,
  "De hænger plakater op. < De sætter borde op på pladsen.": 1,
  "De hænger plakater op. < Gæsterne spiser og danser.": 1,
  "De hænger plakater op. < Alle rydder op sammen.": 1,
  "De sætter borde op på pladsen. < Gæsterne spiser og danser.": 1,
  "De sætter borde op på pladsen. < Alle rydder op sammen.": 1,
  "Gæsterne spiser og danser. < Alle rydder op sammen.": 1
 },
 "G2-126": {
  "En baby får vand på hovedet. #da2s-sm-daab < To store elever går til fest. #da2s-sm-konf": 1,
  "En baby får vand på hovedet. #da2s-sm-daab < To voksne bliver gift. #da2s-sm-bryl": 1,
  "En baby får vand på hovedet. #da2s-sm-daab < Familien siger farvel. #da2s-sm-gravfoelge": 1,
  "To store elever går til fest. #da2s-sm-konf < To voksne bliver gift. #da2s-sm-bryl": 1,
  "To store elever går til fest. #da2s-sm-konf < Familien siger farvel. #da2s-sm-gravfoelge": 1,
  "To voksne bliver gift. #da2s-sm-bryl < Familien siger farvel. #da2s-sm-gravfoelge": 1
 },
 "G2-191": {
  "fastelavn < påske": 1,
  "fastelavn < pinse": 1,
  "fastelavn < sankthans": 1,
  "påske < pinse": 1,
  "påske < sankthans": 1,
  "pinse < sankthans": 1,
  "Jesus’ venner er samlet i et hus. #da2s-sm-pi1 < De hører en lyd som en stærk vind. #da2s-sm-pi2": 1,
  "Jesus’ venner er samlet i et hus. #da2s-sm-pi1 < De ser flammer, som ikke brænder. #da2s-sm-pi3": 1,
  "Jesus’ venner er samlet i et hus. #da2s-sm-pi1 < De fortæller på mange sprog. #da2s-sm-pi4": 1,
  "De hører en lyd som en stærk vind. #da2s-sm-pi2 < De ser flammer, som ikke brænder. #da2s-sm-pi3": 1,
  "De hører en lyd som en stærk vind. #da2s-sm-pi2 < De fortæller på mange sprog. #da2s-sm-pi4": 1,
  "De ser flammer, som ikke brænder. #da2s-sm-pi3 < De fortæller på mange sprog. #da2s-sm-pi4": 1
 },
 "G1-023": {
  "Før solen står op, spiser de voksne. #da2s-sw-suhoor < Om dagen spiser og drikker de voksne ikke. #da2s-sw-fastadag": 1,
  "Før solen står op, spiser de voksne. #da2s-sw-suhoor < Når solen er gået ned, spiser alle sammen. #da2s-sw-iftar": 1,
  "Før solen står op, spiser de voksne. #da2s-sw-suhoor < Når måneden er slut, holder de eid. #da2s-sw-idfest": 1,
  "Om dagen spiser og drikker de voksne ikke. #da2s-sw-fastadag < Når solen er gået ned, spiser alle sammen. #da2s-sw-iftar": 1,
  "Om dagen spiser og drikker de voksne ikke. #da2s-sw-fastadag < Når måneden er slut, holder de eid. #da2s-sw-idfest": 1,
  "Når solen er gået ned, spiser alle sammen. #da2s-sw-iftar < Når måneden er slut, holder de eid. #da2s-sw-idfest": 1
 }
};
module.exports = { FACTS, PLACE, SEQ };

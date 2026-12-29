'use strict';
/** Lærernoter, matematik i 2. klasse, forløb 6-9 (Daily Teaching System, 2026-12-29). Skrevet på dansk. */
module.exports = {
  loc: 'da',
  points: {
    // ---------- 6. Gange ----------
    '2:equal-groups-times': {
      title: 'Lige store grupper: læg sammen igen og igen',
      objective: 'Eleven ser, at grupperne er lige store, og lægger det samme tal sammen flere gange.',
      routine: 'Stil fem krus på række. Kom 3 bønner i hvert, mens klassen kigger. »Hvordan kan vi finde ud af, hvor mange der er i alt, uden at hælde dem ud?« Skriv 3 + 3 + 3 + 3 + 3, og regn det sammen. Tag så en bønne op af det ene krus, og læg den i nabokruset. Er regnestykket stadig rigtigt? Er grupperne stadig lige store?',
      note: {
        mistake: 'Eleven tæller alle dyrene én for én. Svaret bliver rigtigt, men grupperne har ikke været i brug.',
        words: '»Tæl den første gruppe. Er der det samme i de andre? Så læg det tal sammen, én gang for hver gruppe.«',
        watch: 'Det ene ark skriver plus, det andet skriver allerede med gangetegn. Gem det sidste, til I har haft næste lektion, eller læs prikken op som »grupper med«: fire grupper med fem.',
      },
    },
    '2:equal-groups-times#fra-plus-til-gange-5-5': {
      title: 'Fra plus til gange: 5 + 5 + 5 = 3 · 5',
      objective: 'Eleven skriver et langt plusstykke som et gangestykke og fortæller, hvad de to tal betyder.',
      routine: 'Klap fem gange, hold en lille pause, og gør det samme to gange mere. Hvordan skriver vi det? 5 + 5 + 5. Bed nu klassen forestille sig, at du klapper fem gange hundrede gange. Det gider ingen skrive! Derfor har man fundet på 3 · 5: tre gange fem. Lad makkere klappe et gangestykke for hinanden og gætte det.',
      note: {
        mistake: 'Prikken bliver læst som plus. Så giver 3 · 5 pludselig 8, og ingen undrer sig.',
        words: '»Tre gange med fem i hver. Vis mig den første gang. Og den næste.«',
        watch: 'Det første tal fortæller, hvor mange gange det sker, og det andet, hvor meget der er hver gang. Hold fast i den rækkefølge, når I taler, men lad være med at strege et svar over, fordi tallene er byttet om. Senere i forløbet finder eleverne ud af, at resultatet er det samme. Tegn gerne grupperne ved siden af. Det er ikke en hjælp til nogle få; det er sådan, man begynder.',
      },
    },
    '2:arrays': {
      title: 'Rækker og kolonner',
      objective: 'Eleven tæller rækker og kolonner og skriver et gangestykke, der passer til.',
      routine: '14 stole skal stå pænt til en forestilling, og der må ikke være huller. Lad eleverne prøve med rigtige stole eller med centicubes på bordet. Nogle laver to rækker med syv, andre syv rækker med to. En enkelt lang række går også. »Kan man lave tre rækker?« Prøv, og se, hvem der må stå op.',
      note: {
        mistake: 'Hjørnet bliver talt i rækken og springes over i kolonnen. Så mangler der én i det andet tal.',
        words: '»Kør hånden vandret: en række. Kør den lodret: en kolonne. Hjørnet er med begge steder.«',
        watch: 'Rækker ligger ned, og kolonner står op. Lad eleven vise det med hånden en dag eller to, så falder det på plads.',
      },
    },
    '2:arrays#hvor-mange-kvadrater-regn-med-gange': {
      title: 'Hvor mange kvadrater? Regn med gange',
      objective: 'Eleven deler et rektangel i lige store kvadrater og regner ud, hvor mange der er.',
      routine: 'Dæk et bord med gule notesedler, kant mod kant. Læg kun den øverste række og den yderste kolonne, og stop så. »Hvor mange sedler mangler vi for at dække det hele?« Eleverne skriver et gæt og tegner bordet på kladdepapir. Læg resten bagefter. Hvem brugte rækkerne til at regne det ud, og hvem talte?',
      note: {
        mistake: 'Linjerne bliver trukket på fri hånd og rammer ikke stregen overfor. Kvadraterne bliver skæve, og der kommer en række for meget.',
        words: '»Find stregen her og stregen lige overfor. Læg linealen på dem begge.« »Hvor mange er der nu i én række?«',
        watch: 'At tegne linjerne tager det meste af tiden, og det er helt i orden. Her møder eleverne areal for første gang uden at bruge ordet. Vis på tavlen, hvordan plusstykket nederst kan skrives som et gangestykke. En elev, der har svært ved linealen, kan få en makker til at holde den fast.',
      },
    },
    '1:skip-counting#tael-i-grupper-paa-to-fem': {
      title: 'Tæl i grupper på to, fem og ti',
      objective: 'Eleven tæller i spring på 2, 5 og 10 og skriver summen efter hver gruppe.',
      routine: 'Hvor mange sko er der i klassen lige nu? Ingen må tælle én ad gangen. Gå rundt langs bordene, og lad hver elev sige det næste tal: to, fire, seks. Bagefter er det hænder med fem fingre og så tæer, ti ad gangen. Hver gang spørger du, før I går i gang, om det bliver mere eller mindre end hundrede.',
      note: {
        mistake: 'Summen bliver glemt undervejs. I hvert felt står der bare, hvor mange der er i gruppen.',
        words: '»Hvor mange havde vi før denne kasse? Og nu kommer der fem til.«',
        watch: 'Summen vokser nedad på siden. Lad eleven lægge et stykke papir over de kasser, der ikke er talt endnu, og flytte det ned en ad gangen.',
      },
    },
    '2:skip-count-3-4': {
      title: 'Tæl i spring på 3 og 4',
      objective: 'Eleven tæller i spring på 3 og 4 og udfylder de tal, der mangler i rækken.',
      routine: 'Sæt en rytme i gang: klap, klap, tramp. Tæl højt til den, og sig kun de tal rigtig højt, der falder på trampet. »En, to, TRE, fire, fem, SEKS.« Prøv så med hviskestemme på alt det imellem, og til sidst helt uden lyd. Skift til klap, klap, klap, tramp. Hvad er det for en række, vi hører nu?',
      note: {
        mistake: 'Eleven gætter på det næste tal ud fra, hvad det plejer at ende på. Det virker i femrækken, men ikke her.',
        words: '»Læg tre til. Tæl det på fingrene, hvis du vil: en, to, tre.« »Passer det også med tallet bagefter?«',
        watch: 'Rækkerne begynder mange forskellige steder, og der er huller både midt i og til sidst. Det er ikke meningen, at de skal kende tabellen udenad i 2. klasse. Hullet kan også findes bagfra. Læg mærke til, hvem der opdager det af sig selv, og lad dem vise det.',
      },
    },
    '3:commutative': {
      title: 'Vend det om: 3 · 5 og 5 · 3',
      objective: 'Eleven viser med en tegning eller klodser, at rækkefølgen er ligegyldig, når man ganger.',
      routine: 'Tegn tre rækker med fem prikker på et stort ark, og hold det op. »Hvad ser I?« Drej det så en kvart omgang. Nu er der fem rækker med tre. Er der kommet flere prikker? Lad eleverne lave deres eget prikkort, bytte med naboen og skrive de to gangestykker, der gemmer sig i det.',
      note: {
        mistake: 'Det andet stykke bliver regnet helt forfra. Eleven tror ikke rigtig på, at de to hører sammen.',
        words: '»Hvad skete der med prikkerne, da vi drejede papiret?« »Du har lige regnet det ud. Hvor?«',
        watch: 'Reglen gælder for gange og for plus, men ikke for minus. Spørg de nysgerrige, om 7 − 3 og 3 − 7 er det samme. Nytten kommer i tredje klasse, når tabellerne skal læres: Kan man den ene, kan man også den anden. Skriv gerne et par af dem på en plakat, som I bygger videre på.',
      },
    },

    // ---------- 7. Del lige, halve og kvarte ----------
    '2:share-and-group': {
      title: 'Del retfærdigt: hvor mange får hver?',
      objective: 'Eleven deler en mængde lige og skriver, hvor mange hver får.',
      routine: 'Du har 15 kort og fem elever ved bordet. Giv den første syv, den næste to og resten ingenting. Der går ikke længe, før nogen protesterer! »Hvordan ville I gøre det?« Lad en elev dele ud, ét til hver ad gangen, til bunken er tom. Skriv 15 : 5 = 3, og læs det op: femten delt med fem.',
      note: {
        mistake: 'Kasserne får ikke lige mange, fordi eleven fordeler på øjemål. Den sidste kasse må tage det, der er tilbage.',
        words: '»Én til hver. Er der nok til en omgang mere?«',
        watch: 'Et kryds over hvert dyr, der er delt ud, holder orden på det. Lad også eleven tegne en prik i kassen hver gang. Efter tre eller fire bunker prøver nogle at give to ad gangen, og det er et stort skridt.',
      },
    },
    '2:share-and-group#hvor-mange-grupper-kan-vi-lave': {
      title: 'Hvor mange grupper kan vi lave?',
      objective: 'Eleven finder ud af, hvor mange lige store grupper en mængde kan deles i.',
      routine: 'Læg 18 klodser på tæppet. I dag ved vi, hvor mange der skal i hver pose: tre. Vi ved bare ikke, hvor mange poser der skal bruges. Eleverne gætter, og en af dem pakker. Sammenlign med sidste time: Dér kendte vi antallet af kasser, her kender vi det, der skal i. Begge dele skrives med tegnet for at dele.',
      note: {
        mistake: 'Eleven svarer med det, der er i en gruppe. Spørgsmålet var, hvor mange grupper der er.',
        words: '»Peg på en gruppe. Peg på den næste. Hvor mange gange pegede du?«',
        watch: 'Ringene er tegnet i forvejen, så det går hurtigt. Brug tiden på at lade eleven fortælle en historie til et af stykkerne: tolv boller, fire i hver pose. Er det svært at finde på, kan I tage det med klodser først. Historien må gerne være helt tosset, bare grupperne er lige store.',
      },
    },
    '2:equal-shares-shapes': {
      title: 'Er delene lige store? Halve',
      objective: 'Eleven ser, om en figur er delt i lige store dele, og farver en halv.',
      routine: 'Kend den gamle regel: Den ene skærer, den anden vælger. Prøv den med et stykke papir formet som en rugbrødsmad. En elev klipper, og makkeren må tage det stykke, han eller hun helst vil have. Hvorfor bliver man pludselig så omhyggelig? Fold derefter et kvadrat til halve på så mange måder, I kan finde på.',
      note: {
        mistake: 'To dele bliver kaldt halve, bare fordi der er to. Størrelsen bliver der ikke kigget på.',
        words: '»Læg den ene oven på den anden. Dækker de hinanden helt?« »Hvis ikke, er det bare to stykker.«',
        watch: 'På det ene ark kan mere end én figur på linjen være rigtig, eller kun en enkelt, så alle skal undersøges.',
      },
    },
    '2:equal-shares-shapes#hvilken-figur-er-skaaret-rigtigt': {
      title: 'Hvilken figur er skåret rigtigt?',
      objective: 'Eleven finder den figur, der viser en bestemt brøk som en halv eller en fjerdedel.',
      routine: 'Skær en rund pap-pizza i fire lige store stykker, og farv de tre. Skriv brøken tre fjerdedele ved siden af, og lad klassen finde ud af, hvad hvert tal fortæller. Det nederste siger, hvor mange stykker den er skåret i. Det øverste siger, hvor mange der er farvet. Dæk et stykke til, og spørg, hvad der nu skal stå.',
      note: {
        mistake: 'Eleven ser kun på det farvede og glemmer at tælle, hvor mange stykker hele figuren har.',
        words: '»Tæl alle stykkerne først. Hvilket tal i brøken er det?« »Og hvor mange af dem har fået farve?«',
        watch: 'Tre figurer ligner hinanden på hver linje. To af dem kan have det rigtige antal farvede, men være skåret i for mange eller for få. Bed eleven om at sige, hvorfor de to andre er forkerte. Den forklaring viser mere end selve ringen.',
      },
    },
    '2:fraction-of-a-set': {
      title: 'En halv, en tredjedel og en fjerdedel af en mængde',
      objective: 'Eleven deler en mængde i lige store dele og tager en af dem.',
      routine: 'Kald 15 elever op på gulvet. En tredjedel af dem skal stå ved vinduet. Hvor mange er det? Klassen ordner det ved at sende dem hen i tre lige store flokke, og så går den ene flok til vinduet. Fem! Prøv bagefter med en halv af ti blyanter, og lad en elev bestemme den næste mængde.',
      note: {
        mistake: 'Ved en fjerdedel tager eleven fire ting. Tallet under stregen bliver læst som et antal.',
        words: '»En fjerdedel: Del dem i fire lige store bunker. Tag den ene bunke.«',
        watch: 'Streger mellem billederne gør det tydeligt, hvor bunkerne er. Alle bunker skal være lige store, så eleven kan selv kontrollere det til sidst ved at tælle dem efter.',
      },
    },

    // ---------- 8. Statistik og chance ----------
    '2:bar-graphs': {
      title: 'Fra tællestreger til søjlediagram',
      objective: 'Eleven omsætter tællestreger til søjler og aflæser, hvor høje de er.',
      routine: 'Hvor mange bogstaver er der i jeres fornavne? Skriv 3, 4, 5, 6 og »7 eller flere« på tavlen, og lad alle komme op og sætte en streg. Den femte streg går på tværs af de fire, så man kan tælle i femmere. Byg så det hele af klodser: et tårn for hvert tal. Nu kan man se svaret helt nede fra bagerste række.',
      note: {
        mistake: 'Bundtet med stregen på tværs bliver talt som fire, fordi den sidste streg ligger ned.',
        words: '»Et bundt er fem. Tæl videre derfra: seks, syv.« »Hvilken linje skal søjlen så nå op til?«',
        watch: 'Søjlen skal gå op til linjen ud for tallet og ikke kun halvvejs mellem to linjer. Diagramdetektiven regner med billeder i stedet for tal. Lad eleven skrive tallet hen over billedet først, så er det et almindeligt plus- eller minusstykke.',
      },
    },
    '2:bar-graphs#klassens-eget-diagram': {
      title: 'Klassens eget diagram',
      objective: 'Eleven spørger sine klassekammerater, samler svarene med tællestreger og viser dem i et diagram.',
      routine: 'Vis først, hvordan man gør det dårligt: Spørg den samme elev to gange, glem en streg, og spørg en tredje, mens du kigger ud ad vinduet. Klassen griner og finder på tre aftaler, så undersøgelsen bliver til at stole på. Skriv dem op. En god aftale er, at man krydser sig selv af på en liste, når man har svaret.',
      note: {
        mistake: 'Der bliver sat streger for de billeder, eleven selv kan lide, og ikke for det, de andre svarer.',
        words: '»Hvad sagde Amir? Så er det dér, stregen skal stå.«',
        watch: 'Tæl stregerne sammen, inden der bliver farvet. Der skal være lige så mange, som der er spurgt. Det giver liv og larm i ti minutter, så aftal et tegn til at gå på plads. To diagrammer fra den samme klasse kan se helt forskellige ud, for det er ikke de samme ti, der har svaret. Spørg eleverne, hvordan det kan være.',
      },
    },
    '2:chart-words-and-own-questions': {
      title: 'Tabel: række, kolonne og dit eget spørgsmål',
      objective: 'Eleven finder et tal i en tabel eller et diagram og stiller et spørgsmål, det kan svare på.',
      routine: 'Lav en tabel på gulvet med malertape: tre rækker og tre kolonner. Rækkerne hedder æbler, gulerødder og boller, og kolonnerne hedder man, tir og ons. »Stil dig på boller om tirsdagen!« Når alle kan finde vej, får hvert felt et tal på en seddel. Nu må eleverne spørge hinanden: Hvor mange gulerødder blev der spist onsdag?',
      note: {
        mistake: 'Fingeren skrider en række ned på vejen hen over tabellen. Tallet er læst rigtigt, bare det forkerte sted.',
        words: '»Læg linealen under rækken. Gå så ned ad kolonnen, til de mødes.« »Hvad står der i begyndelsen af den række?«',
        watch: 'Akserne har også navne, og dem skal eleven læse, før søjlerne bliver sammenlignet. Et godt spørgsmål er et, som en anden kan svare på ved kun at se på diagrammet. Lad naboen prøve det af. Tabellen finder I på det lette ark, hvis den skal øves mere.',
      },
    },
    '2:scaled-pictograph': {
      title: 'Når ét billede betyder to',
      objective: 'Eleven aflæser et billeddiagram, hvor hvert billede står for 2.',
      routine: 'Vi er 22, men jeg har kun 11 magneter. Hvordan kan jeg alligevel vise hele klassen på tavlen? Lad eleverne tænke sammen to og to, til nogen foreslår, at en magnet kan være to børn. Skriv »1 magnet = 2 børn« med store tal. Hvad gør vi, hvis der kommer en ny elev?',
      note: {
        mistake: 'Billederne bliver talt, og det tal bliver skrevet direkte. Oplysningen om, at hvert billede er 2, bliver ikke læst.',
        words: '»Hvad er ét billede værd her? Tæl så i spring på to.«',
        watch: 'Lad eleven finde den lille forklaring på arket, før der bliver talt. I aviser og bøger står den også et bestemt sted, og man bliver snydt, hvis man springer den over. Prøv til sidst, hvad tallene ville være, hvis hvert billede var 10 værd.',
      },
    },
    '2:what-the-graph-tells': {
      title: 'Spørg klassen: hvad fortæller diagrammet?',
      objective: 'Eleven afgør, om en sætning passer til et diagram, og siger, hvad diagrammet ikke kan fortælle.',
      routine: 'Find klassens eget diagram frem. Du siger noget om det, og eleverne rejser sig, hvis det er rigtigt, og bliver siddende, hvis det ikke er. »Flest valgte sælen.« »Sælen er det sødeste dyr.« Den sidste giver snak: Det kan godt være, men det står der ikke. Saml to ting, som diagrammet ikke ved noget om.',
      note: {
        mistake: 'Eleven svarer på, hvad han eller hun selv synes. Diagrammet bliver slet ikke spurgt.',
        words: '»Hvor på diagrammet kan du se det? Peg.« »Kan du ikke pege på det, så ved diagrammet det heller ikke.«',
        watch: 'Spørgsmålet om, hvor mange der har svaret i alt, kræver, at alle søjler bliver lagt sammen. Her kan en makker være god at have.',
      },
    },
    '2:chance-certain-possible#chanceeksperiment-traek-fra-posen-og-tael': {
      title: 'Chanceeksperiment: træk fra posen, og tæl',
      objective: 'Eleven gætter, hvad der kommer oftest, gør et forsøg og sammenligner gættet med resultatet.',
      routine: 'Vis en gennemsigtig pose med otte røde klodser og to blå. »Kan jeg trække en grøn?« Nej, det er umuligt. »Kan jeg trække en blå?« Ja, det er muligt, men hvad tror I? Træk fem gange uden at kigge, og læg klodsen tilbage hver gang. Blev det, som I troede? Hvad sker der, hvis man glemmer at lægge tilbage?',
      note: {
        mistake: 'Efter tre stjerner i træk er eleven sikker på, at nu må det blive noget andet. Posen husker ikke.',
        words: '»Er posen lavet om siden sidst? Så er alt, som det var.«',
        watch: 'Gættet skal stå på papiret, før den første brik bliver trukket. Et gæt kan være klogt og alligevel ikke gå i opfyldelse, så »nej« nederst på siden er et lige så godt svar som »ja«. Læg klassens tal sammen til sidst. Med hundredvis af træk kommer billedet tættere på det, der ligger i posen.',
      },
    },

    // ---------- 9. Klokken og kalenderen ----------
    '1:time-set-hands#tegn-viserne-kvart-over-og-kvart': {
      title: 'Tegn viserne: kvart over og kvart i',
      objective: 'Eleven tegner begge visere, når klokken er kvart over og kvart i.',
      routine: 'Stil jer op som levende ure. Venstre arm er den lange viser, højre arm bøjet er den lille. Du siger »klokken er otte«, og alle stiller sig. Så lader I den lange gå langsomt til kvart over. Hvad gør den lille imens? Den lister sig lidt frem. Gå videre til kvart i ni, og mærk, hvor tæt på nitallet den er nu.',
      note: {
        mistake: 'Den lille viser peger lige på timetallet, også når klokken er kvart i. Så ser det ud, som om der mangler en hel time.',
        words: '»Klokken er næsten ni. Hvor er den lille viser så næsten?«',
        watch: 'På arket står tiden med kolon, som på et digitalt ur: 45 minutter er det samme som kvart i den næste time. Netop den oversættelse driller mest. Lad eleven sige tiden højt, før blyanten rører papiret.',
      },
    },
    '2:time-5-min-quarter': {
      title: 'Kvart over og kvart i',
      objective: 'Eleven aflæser kvart over og kvart i på et ur med visere.',
      routine: 'Fold en papcirkel i fire lige store dele. »Hvad hedder sådan en del?« En fjerdedel, og på uret siger vi en kvart. Hold foldecirklen op ved siden af klassens ur: Den lange viser går en kvart ad gangen. Stil uret på 7.15 og derefter på 6.45. Begge har noget med syv at gøre. Hvorfor?',
      note: {
        mistake: '»Kvart over« og »kvart i« bliver byttet om. Eleven ser, at det er noget med en kvart, og gætter resten.',
        words: '»Er vi på vej væk fra tolv eller på vej op til tolv?« »Væk er over. Op til er i.«',
        watch: 'De forkerte svar ligger tæt på det rigtige: en hel time, en halv eller en, hvor de to visere er forvekslet. Spørg, hvilken viser der blev læst først. Se på den korte, når du vil vide timen. Den er altid på vej fra det ene tal til det næste.',
      },
    },
    '1:time-set-hands#fem-minutter-ad-gangen': {
      title: 'Fem minutter ad gangen',
      objective: 'Eleven tæller minutter i spring på fem rundt på uret og sætter viserne.',
      routine: 'Tæl rundt på det store ur, mens en elev flytter den lange viser: fem over, ti over, kvart over, tyve over. Og så? På dansk siger vi »fem minutter i halv«. Stil uret på 8.25, og sig det sammen: fem minutter i halv ni. Bagefter 8.35, fem minutter over halv ni. Lad eleverne gå ind på en lille scene og sige hver sin tid, mens klassen viser den.',
      note: {
        mistake: '»Halv ni« bliver stillet til 9.30. I flere andre sprog ville det være rigtigt.',
        words: '»Halv ni: Vi er halvvejs hen til ni. Er klokken blevet ni endnu?«',
        watch: 'Tallene 1 til 12 betyder to forskellige ting på det samme ur, og det er svært. Skriv minuttallene på en papring uden om uret, så eleven kan se dem begge. Fjern ringen igen, når den ikke bliver brugt mere. Tegn altid den lille viser til sidst, når man ved, om timen lige er begyndt eller næsten er slut.',
      },
    },
    '2:time-5-min-quarter#hvad-er-klokken': {
      title: 'Hvad er klokken?',
      objective: 'Eleven aflæser et ur på fem minutter nær og vælger det rigtige klokkeslæt.',
      routine: 'Gæt mit klokkeslæt: Du har skrevet 4.35 på en seddel og foldet den. Klassen må kun stille spørgsmål, som du kan svare ja eller nej til. »Er det efter klokken tre?« »Er den lange viser i den nederste halvdel?« Sæt en streg for hvert spørgsmål. Lad derefter en elev tage næste seddel, og se, om I kan nøjes med færre.',
      note: {
        mistake: 'Den lange viser på 2 bliver læst som to minutter. Eleven bruger de store tal til det hele.',
        words: '»Den lange viser tæller i femmere. Hvor mange er det herhen?« »Og hvad er timen?«',
        watch: 'To af de tre svar kan have den samme time. Så er det minutterne, der afgør det.',
      },
    },
    '2:calendar': {
      title: 'Læs kalenderen',
      objective: 'Eleven finder ugedage og datoer i en månedskalender og tæller, hvor mange der er af en bestemt dag.',
      routine: 'Hæng den måned op, I er i lige nu, i stort format. Hver elev får en lille seddel og sætter den på en dato, hvor der sker noget: tur til skoven, bibliotek, en fødselsdag, hvis man har lyst. Så er det jeres tur til at spørge. »Hvilken ugedag er det?« »Hvor mange fredage er der tilbage?« Slut med at finde den første og den sidste dag.',
      note: {
        mistake: 'Det første tal i ugen bliver altid læst som mandag. Men måneden kan sagtens begynde en torsdag.',
        words: '»Sæt fingeren på datoen.« »Kør lige op.« »Hvad står der øverst?«',
        watch: 'Tomme felter i begyndelsen og slutningen hører til andre måneder. Nogle elever tror, at de er glemt. Vis dem den rigtige kalender på væggen, hvor det er på samme måde. Forkortelserne »tir« og »tor« (på nogle ark »tirs« og »tors«) ligner hinanden. Det er bogstavet i midten, der viser, hvilken dag det er.',
      },
    },
    '2:calendar#find-datoen-og-tael-dagene': {
      title: 'Find datoen, og tæl dagene',
      objective: 'Eleven finder en dato en uge senere og tæller dagene mellem to datoer.',
      routine: 'Stil en bamse på den 3. på en stor kalender. Bamsen skal på ferie om præcis en uge. Hop dag for dag, og tæl højt: syv hop, og nu står den på den 10. »Se, hvor den landede. Var der en genvej?« Ja, lige ned! Lad eleverne finde genvejen for to uger, og prøv også den anden vej, tilbage i tiden.',
      note: {
        mistake: 'Dagen i dag bliver talt med som nummer et. Så kommer man en dag for tidligt frem.',
        words: '»I dag er vi her. I morgen er første hop.«',
        watch: 'Et lille billede i et felt viser den dag, der bliver spurgt om, så eleven skal se på hele måneden, før svaret bliver skrevet. Den hurtige kan forklare, hvorfor alle datoer i en kolonne ligger syv fra hinanden.',
      },
    },
    '3:elapsed-duration': {
      title: 'Hvor lang tid tager det? Gæt og tag tid',
      objective: 'Eleven gætter, hvor lang tid noget tager, måler det og vælger mellem sekunder, minutter og timer.',
      routine: 'Alle rejser sig og lukker øjnene. Sæt dig, når du tror, der er gået et minut. Du holder øje med uret og siger ingenting. Bagefter fortæller I, hvad I gjorde for at mærke tiden. Nogle talte, andre sang. Ét minut er 60 sekunder; prøv igen, og se, om I kommer tættere på nu.',
      note: {
        mistake: 'Et minut og ti sekunder bliver regnet som 110 sekunder. Eleven tænker i hundreder i stedet for i 60.',
        words: '»Et minut er 60 sekunder. Og så ti til.«',
        watch: 'Gættet bliver ikke forkert af, at målingen viser noget andet. Målingerne kan godt variere fra bord til bord, for ingen gør tingene lige hurtigt. Hav et stopur til hvert par. Lad den ene måle og den anden gøre det, og byt så. Sammenlign til sidst det gæt, der var tættest på, med det, der var længst fra.',
      },
    },
  },
};

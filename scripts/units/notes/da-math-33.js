'use strict';
/** Lærernoter, matematik i 3. klasse, forløb 7-10 (Daily Teaching System, 2026-12-29). Skrevet på dansk. */
module.exports = {
  loc: 'da',
  points: {
    // ---------- 7. Statistik og chance ----------
    '3:scaled-graphs': {
      title: 'Søjlediagrammer med spring i skalaen',
      objective: 'Eleven aflæser og tegner søjlediagrammer, hvor skalaen går i spring.',
      routine: 'Fire klasser har samlet dåser: 45, 20, 50 og 30. Du begynder at tegne søjlen på tavlen, et tern for hver dåse, og løber hurtigt tør for tavle. Lad eleverne finde på en løsning. Når nogen foreslår, at et tern kan være fem dåser, skriver du 0, 5, 10, 15 op ad siden, og så passer det hele. »Hvor mange tern skal 45 have?«',
      note: {
        mistake: 'Ternene bliver talt, og tallet ved siden af bliver slet ikke læst. En søjle på otte tern bliver til 8.',
        words: '»Læs tallene op ad siden. Hvor meget vokser de hver gang?« »Følg toppen af søjlen vandret hen til tallet.«',
        watch: 'To ark, to skalaer. På det ene går den i femmere, på det andet i enere, så eleven skal kigge hver gang.',
      },
    },
    '3:scaled-graphs#naar-et-billede-betyder-fem': {
      title: 'Når ét billede betyder fem',
      objective: 'Eleven aflæser et billeddiagram, hvor hvert billede står for 5.',
      routine: 'Læg blyanter i krus, fem i hvert. Tegn kun krusene på tavlen, og skriv nedenunder, hvad et krus er værd. En elev kommer ind ad døren som den, der ikke har hørt noget, og skal finde ud af, hvor mange blyanter klassen har. »Hvad ville der ske, hvis nogen viskede forklaringen ud?« Byg det så om, så et krus er 10 værd.',
      note: {
        mistake: 'Billederne bliver talt i enere eller i toere, fordi det var sådan sidste år.',
        words: '»Hvad er et billede værd i dag?« »Så tæl i det spring: fem, ti, femten.«',
        watch: 'Her er 5-tabellen pludselig nyttig. Peg på det, når det sker, for mange elever tænker på tabeller som noget, der bor for sig selv. Kan de også gå den anden vej og sige, hvor mange billeder der skal til for at vise 45?',
      },
    },
    '3:scaled-graphs#min-egen-undersoegelse-fra-spoergsmaal-til': {
      title: 'Min egen undersøgelse: fra spørgsmål til diagram',
      objective: 'Eleven vælger en skala, der passer til tallene, tegner et søjlediagram og svarer på undersøgelsens spørgsmål.',
      routine: 'Hvilket spørgsmål er bedst? »Kan du lide frugt?« »Er æbler ikke det bedste?« »Hvilken frugt tog du sidst med i skole?« Klassen dømmer. Det første giver næsten kun ja, det andet skubber til den, der svarer, og det tredje kan man faktisk tælle på. Lad hvert bord lave et dårligt spørgsmål om til et godt.',
      note: {
        mistake: 'Hvert mellemrum får værdien 1, og så er der ikke plads til den højeste søjle.',
        words: '»Hvad er det største tal? Hvis du går ti mellemrum op, er du så højt nok?« »Prøv med fem. Prøv med ti.«',
        watch: 'Den bedste skala har plads til det hele uden at gøre søjlerne så små, at de ligner hinanden. Svaret til sidst skal være en sætning, der svarer på selve spørgsmålet. »Fodbold« er et svar; »40« er kun et tal. Tallene på arket er opdigtede. Jeres egen undersøgelse kan I lave på det svære ark, og den fortjener en plads på gangen.',
      },
    },
    '3:two-way-table': {
      title: 'Aflæs en tabel med rækker og kolonner',
      objective: 'Eleven aflæser en tabel med to slags oplysninger og finder tal, der mangler.',
      routine: 'Lav fire store felter på gulvet. Snørebånd eller ikke snørebånd den ene vej, langærmet eller kortærmet den anden. Alle finder deres felt og bliver stående. Skriv antallet i en tabel på tavlen, og læg rækker og kolonner sammen. Bed så ét felt om at gå ud på gangen, og visk deres tal ud. »Hvor mange er der på gangen? Regn det ud uden at kigge efter.«',
      note: {
        mistake: 'Et tal fra »i alt« bliver lagt til de andre, så nogen er talt med to gange.',
        words: '»Er det et felt med mennesker i, eller er det en sum?« »Det hele minus dem, du kender. Hvem er tilbage?«',
        watch: 'Begynd altid dér, hvor der kun mangler et enkelt tal i rækken eller kolonnen. Når det er fundet, åbner det næste sig. Tallet nederst til højre kan findes ad to veje, og passer de ikke sammen, er der en fejl et sted. Det er et tjek, som eleverne selv kan bruge.',
      },
    },
    '3:chance-more-likely': {
      title: 'Hvilken pose giver den største chance?',
      objective: 'Eleven sammenligner to poser og siger, fra hvilken der er størst chance for at trække en bestemt brik.',
      routine: 'Pose A har fire røde klodser og otte blå. Pose B har tre røde og en blå. Du vil gerne have en rød. »Hvilken pose vælger I?« Mange peger på A, for den har jo flest røde. Prøv det med tyve træk fra hver pose, og læg klodsen tilbage hver gang. Lad klassen forklare, hvorfor B vinder, selv om den har færre.',
      note: {
        mistake: 'Kun den rigtige brik bliver talt, og de andre i posen bliver glemt. De ligger jo der og fylder.',
        words: '»Hvor mange af posens brikker er dem, du vil have? Næsten alle eller kun få?«',
        watch: 'Brug hverdagsord: stor chance, lille chance, lige stor. Der skal ikke skrives brøker.',
      },
    },
    '3:chance-experiments': {
      title: 'Gæt, træk og sammenlign: chanceeksperiment',
      objective: 'Eleven gætter, gør et forsøg mange gange og forklarer, hvorfor resultatet ikke altid passer med gættet.',
      routine: 'Hver elev kaster en mønt ti gange og skriver plat eller krone. Før I begynder, siger alle, hvor mange kroner de regner med. Ræk hånden op, hvis det blev præcis fem. Det er slet ikke så mange! Læg alle klassens kast sammen på tavlen. Nu ligger det meget tættere på halvdelen, og sådan er det med tilfældigheder: De har brug for mange forsøg.',
      note: {
        mistake: 'Eleven tror, at terningen »skylder« en sekser, når der ikke har været en længe.',
        words: '»Kan terningen huske? Har den en lille notesbog?« »Så er chancen den samme som før.«',
        watch: 'Gæt først, og ret det ikke bagefter. Det er svært for mange, for de vil gerne have ret. Vis, at dit eget gæt også ramte ved siden af. Når I diskuterer, hvilken pose der blev trukket fra, er svaret »nok« og ikke »helt sikkert«. Slå på et stykke stof, så er det til at være i lokalet.',
      },
    },

    // ---------- 8. Tid og temperatur ----------
    '3:time-to-minute': {
      title: 'Klokken på minuttet',
      objective: 'Eleven aflæser et ur med visere på minuttet.',
      routine: 'Toget kører 10.37. Ikke tyve i elleve, ikke cirka halv, men 10.37. Stil klassens store ur, mens I tæller sammen: fem, ti, femten, tyve, femogtyve, tredive, femogtredive og så to små streger til. Lad eleverne på skift stille en tid, hvor man ikke kan nøjes med femmerne, og lad makkeren læse den.',
      note: {
        mistake: 'Alle 37 streger bliver talt en efter en fra toppen. Det tager lang tid, og så ryger der en.',
        words: '»Hop i femmere til det sidste store tal før viseren. Tæl så de små streger.«',
        watch: 'De tre svar ligner hinanden: Et af dem er et minut forkert, et andet en time. Læs derfor minutterne først, og se så på timen. Når den lange viser er næsten hele vejen rundt, ser den korte ud til at være nået til næste time, men det er den ikke endnu. Den fælde er god at have talt om.',
      },
    },
    '3:time-12-24': {
      title: 'Klokken 7.30 om aftenen er 19.30',
      objective: 'Eleven skifter mellem 12-timers og 24-timers ur.',
      routine: 'Tegn et døgn på tavlen som en lang linje fra 0 til 24. Sæt skolens dag ind på den: ringe ind, spise frokost, gå hjem. »Hvad laver du klokken to?« Nogle svarer regning, andre svarer sover. Begge har ret! Klokken kan være to to gange i døgnet, og derfor findes 14.00. Lad klassen finde ud af, hvad 21.00 er.',
      note: {
        mistake: 'Der bliver lagt 10 til i stedet for 12, så otte om aftenen bliver til 18.00.',
        words: '»Efter middag begynder uret forfra. Men tallene tæller videre: tolv, tretten, fjorten.« »Tolv timer mere.«',
        watch: 'På telefoner, køreplaner og komfurer står det med fire cifre. Spørg, hvem der har set det i dag. Midnat er 00.00, og det undrer altid nogen.',
      },
    },
    '3:elapsed-duration#hvor-lang-tid-er-der-gaaet': {
      title: 'Hvor lang tid er der gået?',
      objective: 'Eleven finder ud af, hvor lang tid der er gået mellem to klokkeslæt.',
      routine: 'En film begynder klokken 17.30 og slutter klokken 19.15. Skriv de to tider i hver sin ende af en streg. Hvor er det naturligt at gøre holdt undervejs? Hop til 18, til 19 og til sidst et kvarter. Skriv hoppene oven på stregen: en halv time, en time, et kvarter. Læg dem sammen uden at skynde jer, og sammenlign med en, der hoppede på en anden måde.',
      note: {
        mistake: 'Klokkeslættene bliver trukket fra hinanden, som om en time var hundrede minutter.',
        words: '»Stå på starttiden. Hop op til næste hele time.« »Hvor meget mangler du nu?«',
        watch: 'Ved to ure ved siden af hinanden er det nok at se på den lille viser, når minutterne er ens. Lad eleven opdage det. Skal minutterne med, er tidslinjen den sikreste vej, og den må gerne tegnes i hånden ved siden af. Tæl hoppene og ikke de tal, du står på.',
      },
    },
    '3:add-subtract-time': {
      title: 'Læg tid til, træk tid fra',
      objective: 'Eleven finder det nye klokkeslæt, når der lægges tid til eller trækkes tid fra.',
      routine: 'Brødet kommer i ovnen klokken 14.10 og skal have 45 minutter. »Hvornår skal vi være klar med smørret?« Lad eleverne regne og vise det på små ure. Vend så spørgsmålet: Gæsterne kommer klokken 18, og maden tager en time og tyve minutter. Hvornår skal vi begynde? Den anden slags er den, man for alvor har brug for i sit liv.',
      note: {
        mistake: 'Der bliver lagt til, hvor der skulle trækkes fra. Eleven ser kun på, hvor lang tid det er.',
        words: '»Frem eller tilbage?« »Vis det med hånden på uret.« »Tag timerne først og så minutterne.«',
        watch: 'På arket står h for timer og min for minutter. Forklar det, inden I går i gang, for i Danmark skriver vi det sjældent sådan. Et ur af pap, hvor man kan dreje viserne, løser det meste. Når eleven kommer forbi tolv, begynder tallene forfra.',
      },
    },
    '3:timetables': {
      title: 'Hvornår kører bussen? Læs en køreplan',
      objective: 'Eleven finder en afgang i en køreplan og regner ud, hvor lang tid turen tager.',
      routine: 'Læg fire stolerækker, og kald dem skolen, biblioteket, svømmehallen og havnen. To elever er busser og kører med ti minutters mellemrum. En tredje er tavlen og skriver tiden op, hver gang en bus holder. Når begge er fremme, har I lavet en køreplan. »Læs ned: Så følger du en bus. Læs på tværs: Så ser du, hvornår de kommer til det samme sted.«',
      note: {
        mistake: 'Rejsetiden bliver regnet fra den ene bus til den anden, fordi øjet glider hen i nabokolonnen.',
        words: '»Hold fingeren på din bus.« »Hvornår kører den fra stoppestedet?« »Og hvornår er den fremme?«',
        watch: 'Tallene er mange, og det kan virke overvældende. Dæk de busser til, som der ikke bliver spurgt om. Kommer man for sent til en bus, er det den næste, der gælder. Så er det ventetiden, der skal findes, og ikke rejsetiden, og de to ord er værd at skrive op. Tag gerne en rigtig køreplan med fra jeres eget stoppested.',
      },
    },
    '3:thermometer': {
      title: 'Aflæs temperaturen i grader',
      objective: 'Eleven aflæser et termometer og ved, hvad nogle almindelige temperaturer føles som.',
      routine: 'Hvor varmt er der i klassen lige nu? Alle skriver et tal. Hæng termometeret op, og vent et par minutter, mens I gætter videre: i skolegården, i et køleskab, inde i en rask krop. Skriv svarene op, når I har slået dem op eller målt dem. Et køleskab er cirka 5 grader, kroppen cirka 37. »Hvilket gæt overraskede dig mest?«',
      note: {
        mistake: 'Blikket glider skævt over til tallene, og så bliver det nummeret lige over eller lige under.',
        words: '»Hvor stopper søjlen?« »Læg blyanten vandret lige dér.« »Hvilket tal peger den på?«',
        watch: 'Tallene ved siden af går i femmere eller i tiere, så lad eleverne se efter det først. Skriv °C sammen med tallet, for uden det er det bare et tal.',
      },
    },
    '3:temperatures-below-zero': {
      title: 'Minusgrader: koldere end nul',
      objective: 'Eleven aflæser temperaturer under nul og afgør, hvad der er koldest.',
      routine: 'Lav et termometer på gulvet med nul midt på og tal til begge sider. En elev stiller sig på minus fire: Det er tidlig morgen, og der er rim på cyklerne. »Solen kommer frem. Det bliver syv grader varmere.« Eleven går, og klassen tæller. Hvor ender vi? Lad flere prøve med vejret fra jeres egen vinter, og sig hver gang, om det bliver koldere eller varmere.',
      note: {
        mistake: 'Ni minusgrader bliver kaldt varmere end tre minusgrader, fordi ni er mere end tre.',
        words: '»Find nul.« »Hvilken af dem er længst nede under det?« »Hvor ville du helst være uden jakke?«',
        watch: 'Læg termometeret ned, så er det en tallinje med noget på den anden side af nullet. Længst til venstre er koldest. De elever, der har set et rigtigt vintervejr, kan fortælle, at nul grader er der, hvor vandpytterne begynder at fryse.',
      },
    },

    // ---------- 9. Brøker ----------
    '2:equal-shares-shapes#halve-tredjedele-og-fjerdedele': {
      title: 'Halve, tredjedele og fjerdedele',
      objective: 'Eleven farver og genkender halve, tredjedele og fjerdedele af en figur.',
      routine: 'Tre papirstrimler til hver. Fold den første i to: let. Den næste i fire: fold en gang til. Og så den sidste i tre. Det er straks værre! Lad eleverne kæmpe lidt, og se, hvem der finder på at rulle papiret sammen, til det passer. Skriv ordene på hver strimmel, og læg dem under hinanden, så man kan se, hvilken del der er længst.',
      note: {
        mistake: 'Tre fjerdedele bliver til tre farvede og fire hvide. Eleven læser brøken som to forskellige antal.',
        words: '»Hvor mange stykker er hele figuren delt i? Tæl dem alle.« »Og hvor mange af dem skal have farve?«',
        watch: 'Det er lige meget, hvilke af stykkerne der bliver farvet. To elever kan have farvet hver sit og begge have ret. Læg de to papirer side om side, og lad klassen afgøre det.',
      },
    },
    '3:partition-equal-areas': {
      title: 'Er stykkerne lige store?',
      objective: 'Eleven afgør, om en figur er delt i lige store dele, og forklarer hvordan man kan vide det.',
      routine: 'Klip to ens kvadrater. Det ene bliver delt på langs, det andet skråt fra hjørne til hjørne. Nu har du et rektangel og en trekant i hænderne. »Hvem har fået mest papir?« Tag en afstemning, og lad så to elever lægge trekanten med en kort side nedad, klippe den over på tværs midt på højden og dreje det lille stykke en halv omgang, så det passer ind ved den skrå kant. Nu dækker den rektanglet præcis. Noget kan altså være lige stort uden at ligne hinanden.',
      note: {
        mistake: 'Antallet af stykker bliver talt, og størrelsen bliver ikke undersøgt. Fire stykker er ikke altid fire fjerdedele.',
        words: '»Ville du være ligeglad med, hvilket stykke du fik?«',
        watch: 'Det spørgsmål er næsten altid nok. Er der et stykke, som alle gerne vil have, så er delene ikke lige store. Ved de figurer, hvor forskellen er lille, må eleven tegne af på gennemsigtigt papir og flytte stykket.',
      },
    },
    '3:fraction-unit-build': {
      title: 'Navngiv brøken: tæller og nævner',
      objective: 'Eleven skriver en brøk og forklarer, hvad tælleren og nævneren fortæller.',
      routine: 'Stil fem elever op på række, og giv tre af dem en hue på. »Hvor stor en del har hue på?« Skriv brøken på tavlen med stregen først. Under stregen: Hvor mange er der i det hele? Over stregen: Hvor mange taler vi om? Ordene hjælper selv til. Nævneren nævner, hvilken slags dele det er, og tælleren tæller dem. Tag en hue af, og skriv den nye brøk.',
      note: {
        mistake: 'De farvede bliver sat over de hvide. Tre farvede og to hvide bliver til 3/2 i stedet for 3/5.',
        words: '»Hvad er alle stykkerne til sammen, også de farvede?« »Det tal skal ned under stregen.«',
        watch: 'Sig brøken højt, hver gang der bliver skrevet en. »Tre femtedele« lyder som tre af noget, og det er lige, hvad det er. På det ene ark skal der skrives, på det andet farves, så ideen bliver brugt begge veje. Stykkerne behøver ikke at ligge ved siden af hinanden for at høre med.',
      },
    },
    '2:more-parts-smaller-parts': {
      title: 'Flere dele, mindre stykker',
      objective: 'Eleven forklarer, hvorfor en ottendedel er mindre end en fjerdedel af det samme.',
      routine: 'Du kan få en sjettedel af denne plade chokolade eller en tolvtedel. Vælg nu! Skriv valgene op, før nogen må forklare noget. Fold så to lige lange strimler, en i seks og en i tolv, og klip et stykke af hver. Hvem fortryder? Lad en af dem, der skiftede mening, sige med egne ord, hvad der narrede.',
      note: {
        mistake: 'Et større tal må være mere. Så vinder en ottendedel over en tredjedel uden modstand.',
        words: '»Hvor mange er vi om kagen?« »Og hvis vi bliver flere?« »Jo flere vi er, jo mindre …?«',
        watch: 'Det gælder kun, når det hele er lige stort. En fjerdedel af en kæmpepizza er mere end en halv af en lille. Tegn begge dele, hvis nogen siger det, for det er en klog indvending. Tegnene < og > skal pege rigtigt, men det er strimlerne, der er beviset.',
      },
    },
    '3:fraction-of-set': {
      title: 'En brøkdel af en mængde',
      objective: 'Eleven finder en halv, en tredjedel eller en fjerdedel af et antal ting.',
      routine: 'Hvert par får 24 centicubes. »Vis mig halvdelen. Saml dem igen. Vis mig en tredjedel.« Gå videre med en fjerdedel og en sjettedel, og skriv, hvor mange det blev. Prøv til sidst en femtedel. Det går i stykker! Lad dem finde ud af hvorfor, og hvor mange klodser der skulle have været, for at det kunne lade sig gøre.',
      note: {
        mistake: 'Til en tredjedel tager eleven tre klodser, og til en fjerdedel fire.',
        words: '»Tallet under stregen siger, hvor mange bunker du skal lave.« »Hvor mange ligger der i en af dem?«',
        watch: 'Det er det samme som at dele, så den, der kan sin tabel, har en fordel. Sig det højt: En tredjedel af tolv er tolv delt i tre. Begynd ringen i venstre side, og tag dem i rækkefølge, så bliver ingen glemt.',
      },
    },
    '3:fraction-number-line': {
      title: 'Brøker på tallinjen fra 0 til 1',
      objective: 'Eleven finder en brøk på en tallinje fra 0 til 1.',
      routine: 'Spænd en snor ud, og sæt 0 i den ene ende og 1 i den anden. Der er ikke noget imellem, vel? En elev finder midten ved at folde snoren og sætter en klemme på: en halv. Fold igen, og hæng fjerdedelene op. »Hvor hører fire fjerdedele til?« Helt ude ved et-tallet! Brøker er altså også tal, og de har deres egen plads.',
      note: {
        mistake: 'Stregerne bliver talt i stedet for mellemrummene. Linjen ser ud til at have et stykke for meget.',
        words: '»Hop fra nul til en. Hvor mange hop er der?« »Det er nævneren.« »Hvor mange hop er der hen til prikken?«',
        watch: 'Linjerne er lige lange, men delt i forskellige antal. Derfor kan den samme plads hedde noget forskelligt på to linjer, og nogle elever bemærker det. Nik, og gem det; at regne med det kommer senere i skolen.',
      },
    },

    // ---------- 10. Decimaltal ----------
    '3:tenths-and-decimals': {
      title: 'Tiendedele: 0,1 og 1,5',
      objective: 'Eleven skriver tiendedele som decimaltal og finder dem på en tallinje.',
      routine: 'Læg en meterstok på gulvet, og del den med tape i ti lige store stykker. Et stykke er en tiendedel af en meter: 0,1. Lad en elev gå fire stykker frem og læse tallet op. Læg en meterstok mere i forlængelse af den første, og stil dig på 1,6. »Er jeg forbi den hele meter? Hvor langt?« Klassen svarer i tiendedele.',
      note: {
        mistake: 'Efter 0,9 kommer 0,10, for eleven tæller videre, som om kommaet ikke var der.',
        words: '»Ti tiendedele er en hel. Hvad skriver vi så?«',
        watch: 'Nul komma fire er det samme som fire tiendedele, og det skal siges på begge måder. På tallinjen er det let at se, hvad der er størst: Det ligger længst til højre. En tegning af en stang i ti dele kan ligge på bordet hele forløbet. Den gør det også klart, at en halv er fem tiendedele.',
      },
    },
    '3:comma-notation-money-length': {
      title: 'Kommaet i priser og længder',
      objective: 'Eleven skriver priser og længder med komma og laver dem om til kroner og øre eller meter og centimeter.',
      routine: 'To snegle er kravlet op ad en væg. Den ene nåede 1,8 m, den anden 1,08 m. »De er lige højt oppe!« siger du. Mål det efter på en rigtig væg med malertape. Der er langt imellem dem. Nullet betyder noget: ingen tiere, kun otte centimeter. Skriv begge højder i meter og centimeter ved siden af tapen.',
      note: {
        mistake: '2 m 8 cm bliver til 2,8 m, fordi de otte centimeter er rykket ind på en forkert plads.',
        words: '»Hvor mange centimeter? Otte. Der er plads til to cifre, så hvad skriver du først?«',
        watch: 'Ved priser står der altid to cifre efter kommaet, og sådan gør vi også med meter her. Sidst på arket skal eleven tænke på, om tallet overhovedet kan passe. En blyant til 450 kr. ville være en dyr blyant. Den slags snak er lige så meget værd som selve omregningen.',
      },
    },
    '3:add-subtract-prices': {
      title: 'Læg priser sammen: komma under komma',
      objective: 'Eleven lægger priser sammen og holder kroner under kroner og øre under øre.',
      routine: 'En bolle til 24,50 kr. og en juice til 13,50 kr. Lad først alle gøre det i hovedet, som de vil. Mange tager kronerne for sig og de to 50-ører for sig. De bliver jo til en krone! Stil så det samme op på tavlen med kommaerne lige under hinanden. »Hvor er den ekstra krone henne i mit regnestykke?« Begge måder giver 38 kroner.',
      note: {
        mistake: '50 øre og 50 øre bliver til 100, og så står der 100 efter kommaet.',
        words: '»Hundrede øre er en krone. Den skal over på den anden side af kommaet.« »Hvad er der så tilbage af øre?«',
        watch: 'Brug kvadreret papir med et tern til kommaet. Er det skredet, så tegn en lodret streg ned gennem alle kommaer, før der bliver regnet.',
      },
    },
    '3:estimate-by-rounding#er-der-penge-nok-lav-et': {
      title: 'Er der penge nok? Lav et overslag',
      objective: 'Eleven runder priser af til hele tiere og vurderer, om der er penge nok.',
      routine: 'Læg tre varer på et bord med priserne 18,95 kr., 31,50 kr. og 22,00 kr. Du har 75 kr. i lommen, og køen bag dig er lang. Klassen har ti sekunder. »Tyve, tredive, tyve: halvfjerds!« Der er nok, men kun lige. Lad to elever regne det præcist, og snak om, hvornår man kan stole på et overslag, og hvornår det er for tæt på.',
      note: {
        mistake: 'Alle priser bliver rundet ned, fordi eleven bare fjerner det, der står efter tieren.',
        words: '»28,50, er det tættest på tyve eller tredive?« »Hvad er værst: at gætte lidt for højt eller lidt for lavt?«',
        watch: 'I en butik er det klogt at runde op, når man er i tvivl, for så bliver man ikke overrasket. På arket runder vi til den nærmeste. Fortæl eleverne om forskellen, hvis nogen spørger. Regn ikke det hele ud bagefter for at tjekke; det er lige præcis det, overslaget skulle spare os for.',
      },
    },
  },
};

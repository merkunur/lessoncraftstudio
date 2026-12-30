'use strict';
/** Lærernoter, natur/teknologi i 2. klasse, forløb 1-3: skoven, mad fra mark til bord, kroppen (Daily Teaching System, 2026-12-30). Skrevet på dansk med arkene ved siden af. */
const GIFT = 'Har et barn smagt på en svamp, så ring straks til Giftlinjen 82 12 12 12, som er åben hele døgnet. Er barnet meget dårligt, så ring 112. Gem svampen eller resten af den.';
module.exports = {
  loc: 'da',
  points: {
    // ---------- 1. Skoven: dyr, spor og fødekæder (skoleuge 1-4) ----------
    '2:forest-species-hunt': {
      title: 'Artsjagt i skoven: Hvem finder vi?',
      objective: 'Eleven leder på et lille stykke skovbund, sætter navn på nogle af de arter, gruppen finder, og siger, hvor de sad.',
      routine: 'Tæl skoene i klassen, og sortér dem: Sandaler er én slags, gummistøvler en anden. Sådan er det også med levende ting, og en slags kalder vi en art. Gå så i skoven eller i den tætteste park. Tre elever får en snor på fem meter, lægger den i ring og leder på alle fire i ti minutter. Hver gruppe har arket med og sætter kryds undervejs. I den anden lektion bytter grupperne ring og ser efter, hvad de første overså. Saml op på et tæppe: Hvilken art fandt næsten alle, og hvilken så kun én gruppe?',
      note: {
        mistake: 'Et stort, et lille og et hullet blad fra det samme træ bliver talt som tre arter.',
        words: '»Er det en ny slags, eller er det en til af den samme?« Hold de to fund ved siden af hinanden, mens du spørger.',
        watch: 'Tag en voksen mere med i skoven, og aftal, hvor langt væk man må gå. Tomme rubrikker er også et svar: Gruppen har ledt og ikke fundet noget. Dyr og reder får fred, og svampe ser vi på uden at røre dem. Hjemmene får besked om at se efter flåter samme aften. ' + GIFT,
      },
    },
    '2:animal-signs-in-the-forest': {
      title: 'Hvem har været her? Gnavede kogler og andre spor',
      objective: 'Eleven ser på et spor, for eksempel en kogle eller et hul, og siger, hvilket dyr der har været der, og hvordan man kan se det.',
      routine: 'Før eleverne kommer ind, har du sat tænderne i et æble og lagt det på katederet. Hvem har været her? Lad klassen læse sporet: store eller små tænder, friskt eller gammelt? Med det blik går I ud langs skovkanten og samler kogler, der er spist af. Læg dem på en række, så glatte ligger i den ene ende og flossede i den anden, og prøv at pille et par skæl af en hel kogle med fingrene. Først da fortæller du, hvem der gnaver, hvem der river, og hvem der hakker. Tag arket med ud på en plade, for den ene opgave skal løses mellem træerne.',
      note: {
        mistake: 'En kogle, der er faldet fra hinanden af sig selv, får straks en ejermand. Mange tror også, at spætten æder træet.',
        words: '»Hvad ser du?« kommer før »hvem var det?«. Lad eleven bruge tre ord om koglen, inden dyret får navn.',
        watch: 'Møg, fjer og huller ser I på uden at røre dem, og ingen stikker hånden ned i en grav. Hænderne bliver vasket, når I er tilbage. Er der ingen nåletræer i nærheden, så tag en pose kogler med hjemmefra. Klassen kender dyrespor i mudder fra sidste vinter, og dem må de gerne lede efter igen.',
      },
    },
    '2:food-chains': {
      title: 'Hvem spiser hvem? Fødekæder i skoven',
      objective: 'Eleven sætter en plante, en planteæder og et rovdyr i rækkefølge og forklarer, hvad pilen mellem dem betyder.',
      routine: 'En lille leg i gården: Fire elever er kålorme, to er solsorte, og én er katten. Resten er kål og står plantet på en streg. Kålormene hopper hen til hver sin kål, solsortene finder ormene, og til sidst lister katten af sted. Spil det igen, men nu er der kun to kål tilbage. Bagefter tæller I, hvem der gik sultne hjem. Tilbage i klassen skriver I legen med tre ord og pile på tavlen, og pilen peger altid hen på munden. De hurtige finder bagefter på en kæde, der begynder med en gulerod.',
      note: {
        mistake: 'Pilen vender forkert, fordi eleven læser den som »spiser«. Så kommer der til at stå, at kålen spiser ormen.',
        words: '»Hvem får noget i maven? Derhen peger pilen.« Læs den højt hver gang: »bliver spist af«.',
        watch: 'Nogle synes, det er synd for musen. Det må de godt, og du kan fortælle, at rovdyrets unger også er sultne. Læs minibogen »Hvem spiser hvem?« på niveau G højt, og stands efter hvert »haps!«, så klassen kan gætte den næste. I den bog er kæden længere end tre led.',
      },
    },
    '2:habitats-adaptations': {
      title: 'Tilpasset til sit levested',
      objective: 'Eleven forklarer, hvordan et dyrs krop passer til det sted, dyret lever, og bruger ordet fordi.',
      routine: 'Hver gruppe skal samle ærter op af et fad vand med tre redskaber: en grydeske, en pincet og en si. Snak om, hvad der var nemmest, og prøv så med de samme ærter gemt i en stak håndklæder. Et næb, en pels og en fod er også redskaber, og de passer til stedet. Vis billeder af dyr fra varme, kolde og våde steder, og lad grupperne gætte på levestedet, før du siger det. På arket er det sætningerne, der giver svaret, så de bliver læst højt to gange. Til sidst må hver gruppe opfinde et dyr, som kan bo i skolens cykelskur.',
      note: {
        mistake: '»Dyret har fået svømmehud, fordi det gerne vil svømme.« Eleven tror, at dyret selv har bestemt det.',
        words: '»Det er godt til …, fordi …« Skriv begyndelsen på tavlen, og lad alle bruge den om deres opfundne dyr.',
        watch: 'De fleste dyr på arket lever langt fra Danmark, så hav et kort eller en globus ved hånden. Til søen er der et ark for sig, hvor eleverne tegner; brug det om et vandhul, I kender. En, der bliver hurtigt færdig, kan læse minibogen »Natten er odderens« på niveau H.',
      },
    },
    '2:seeds-on-the-move': {
      title: 'Frø på rejse',
      objective: 'Eleven fortæller om to eller flere måder, et frø kan rejse på, og viser på frøet, hvad der hjælper det af sted.',
      routine: 'Tag en gammel uldsok uden på skoen, og gå en tur gennem højt græs langs skolens hegn. Hvad har sokken samlet op? Pil frøene af over et hvidt papir, og kig på dem med lup. Saml derefter andre frø på vejen hjem, og stil jer på en trappe: Slip dem ét for ét, og tæl højt, til de rammer jorden. Bagefter bygger hvert par et frø af papir og en papirclips. Det, der er længst om at komme ned, har vundet turen. Sokken planter I i en kasse fugtig jord.',
      note: {
        mistake: 'Eleven mener, at frøet har det bedst tæt ved den plante, det kommer fra. Skyggen lyder hyggelig. At der hverken er lys eller vand nok til to, tænker de færreste på.',
        words: '»Hvad ville der ske, hvis alle frø blev liggende lige her?« Peg på jorden under et stort træ.',
        watch: 'Birkefrø er så små, at de skal ligge på mørkt papir. Ingen smager på bær eller frø, medmindre du siger ja. På trappen slipper man frø og kaster ikke, og ingen læner sig ud over gelænderet. Minibogen »En beskidt hund« på niveau I fortæller, hvad burrerne har lært os; den er til højtlæsning.',
      },
    },
    '2:what-rots': {
      title: 'Hvad rådner? Vi graver ned og graver op',
      objective: 'Eleven gætter på, hvad der sker med fem ting, der bliver gravet ned, og fortæller, hvem der hjælper et blad med at blive til jord.',
      routine: 'Stik en skovl i jorden under et træ, og læg klumpen på en hvid bakke. Hver gruppe får en ske og finder noget, der har været levende, og noget, der er det endnu. Bagefter graver klassen sine ting ned i skolens bed: et blad, en æbleskræl, papir, et stykke bomuldsstof og et plastlåg. Sæt en pind med navn ved hver, og skriv datoen på døren. Alle gætter på arket, hvordan tingene ser ud, når I kommer igen. Gæt og ark bliver gemt i en mappe sammen med kortet over pindene.',
      note: {
        mistake: '»Det forsvinder bare.« Eleven regner med, at tingen bliver væk, og at der ikke er nogen, der har spist den.',
        words: '»Væk er den ikke. Hvem kan have haft den med på frokost?« Så er I i gang med regnorme, svampe og alt det, man ikke kan se.',
        watch: 'Skriv to dage i kalenderen med det samme: en i november og en i marts, for det er dér, I graver op. Brug handsker, og vask hænder bagefter. Plastlåget kommer op hver gang og bliver sorteret til sidst. Er bedet for hårdt, kan en stor balje jord klare det samme.',
      },
    },

    // ---------- 2. Fra mark til bord (skoleuge 5-8) ----------
    '2:plant-parts': {
      title: 'Hvilken del af planten spiser vi?',
      objective: 'Eleven siger om en grøntsag, om vi spiser roden, stænglen, bladet, blomsten, frugten eller frøet, og fortæller, hvad delen gør for planten.',
      routine: 'Læg en kålrabi, persille og en pose grønne bønner på bordet. Kålrabien er en tyk stængel, det kan man se på arrene efter bladene; persillen er blade. Men bønnerne? Bælgen er frugten, og inde i den ligger frøene. Så får seks elever hver et skilt med en plantedel og stiller sig op som én stor plante, roden på knæ og blomsten på tæer. Resten af klassen råber navne på grøntsager, de kender, og planten vinker med den rigtige del. Arket gemmer du, til planten har sat sig ned igen.',
      note: {
        mistake: '»En tomat er da en grøntsag!« Ja, i køkkenet. For planten er den en frugt, for den gemmer på frøene.',
        words: '»Hvor sad den, da planten groede?« »Var den under jorden eller over?«',
        watch: 'Ordet frugt er det svære, for i frugtskålen betyder det noget andet. Skær en peberfrugt eller en agurk over efter arket, og find kernerne. Tag kun noget med, som ingen i klassen er allergisk over for, og lad det blive ved at kigge, røre og lugte. Det andet ark, hvor delene får tal, passer til lektionens sidste ti minutter.',
      },
    },
    '2:where-it-comes-from': {
      title: 'Hvad er i sæson? Danske råvarer året rundt',
      objective: 'Eleven forklarer, hvad det betyder, at noget er i sæson, og nævner en råvare, der bliver høstet i Danmark lige nu.',
      routine: 'Tøm en indkøbspose på gulvet: majskolber, squash, en banan, løg og en pakke nudler. Eleverne finder landet på mærkatet eller posen, og en nål på kortet viser det. Derefter laver I en årskalender på væggen. Hvert par tegner én dansk råvare og hænger den op ved den måned, den bliver plukket eller gravet op. September bliver hurtigt fuld. Hver måned resten af året kommer der en ny tegning på, og klassen fortæller, hvad man kan lave af råvaren.',
      note: {
        mistake: 'Eleven mener, at alt i butikken gror i Danmark hele året, for det ligger der jo altid.',
        words: '»Hvis det ligger i butikken i januar, hvor har det så været?« Enten i et køligt lager eller på et skib. »Læs, hvad der står på posen!«',
        watch: 'Bær, der er plukket om sommeren, kan ligge i fryseren, og det er en god forklaring. Spørg til det, I ser i butikken, og aldrig til, hvad de spiser derhjemme. Har skolen et æbletræ, så er det nu. Minibogen »Vi laver æblemost« på niveau E passer til ugen, og »Din pizza har rejst langt« på niveau I er til dig, der læser højt.',
      },
    },
    '2:from-milk-to-cheese': {
      title: 'Fra ko til mælk, smør og ost',
      objective: 'Eleven fortæller mælkens vej fra koen til køleskabet og nævner tre ting, der bliver lavet af mælk.',
      routine: 'Hæld kold piskefløde i et rent glas med skruelåg, så det er halvt fuldt, og send det rundt i kredsen. Hver ryster ti gange og siger, hvad man kan høre: Først skvulper det, så bliver der stille, og pludselig bumper der en klump. Imens fortæller du om bilen, der henter mælken, og om mejeriet. Efter ti minutter sier I klumpen fra, skyller den i koldt vand og smører den på små stykker rugbrød. Nu er der noget at skrive om, når arket kommer frem.',
      note: {
        mistake: 'Smør kommer fra butikken, siger eleven, og ost er noget helt andet end mælk.',
        words: '»Hvad var det for ti minutter siden?« Peg på glasset. »Og før det?« »Og før det?« Bliv ved, til I står på marken.',
        watch: 'Spørg hjemmene om allergi, inden du køber fløde. Et barn, der ikke kan tåle mælk, ryster med på et lukket glas og får plantesmør på sit brød; bær glasset hen til vasken bagefter. Osten kan I ikke nå at lave, men minibogen »Hullerne i osten« på niveau F viser vejen. Køerne på plakater græsser altid. Mange køer står i en stald, og det må du gerne sige.',
      },
    },
    '2:vegetable-soup': {
      title: 'Vi laver grøntsagssuppe',
      objective: 'Eleven læser en opskrift, følger trinene i rækkefølge og skærer en grøntsag sikkert med kattepoten.',
      routine: 'Den første lektion er uden gryde. Vis kattepoten på en agurk: Fingerspidserne er bøjet ind som en pote, og kniven glider langs knoerne. Lad alle prøve med en bordkniv på en skive modellervoks. Så læser grupperne opskriften på arket højt for hinanden og finder ud af, hvad de skal bruge. I den anden lektion er I i skolekøkkenet. Hver gruppe tager sig af én slags grøntsag, og en læser op, mens de andre arbejder. Mens suppen koger, dækker I bord og tørrer af. Spis den sammen med rugbrød til, og lad klassen give suppen et navn.',
      note: {
        mistake: 'Eleven hælder alt i gryden på én gang, for det skal jo blandes alligevel. Så er noget blevet til grød, mens noget andet er hårdt.',
        words: '»Læs linjen højt, og gør den, før du læser den næste.« Eller helt kort: »Hvor er katten?« når en finger stikker ud.',
        watch: 'Du står ved komfuret hele tiden, og det er dig, der løfter den varme gryde. Bed en kollega eller en pædagog om at være med, så der også er en voksen ved knivene. Man skærer kun, når man står eller sidder roligt, og går aldrig rundt med en kniv i hånden. Spørg hjemmene om allergi, især over for selleri; den kan sagtens udelades. Skolekøkkenet skal bestilles i god tid. Ingen behøver at smage, men alle må lugte til suppen, når den er øst op og ikke damper mere.',
      },
    },
    '2:nutrients-and-healthier-choices': {
      title: 'Hvad giver maden os?',
      objective: 'Eleven siger om en madvare, om den giver meget energi, byggesten eller vitaminer, og sætter et måltid sammen, hvor alle tre er med.',
      routine: 'Hop på stedet i et halvt minut. Det krævede energi, og den kom fra noget, I har spist. Hæng tre skilte op på hver sin væg: et batteri, en byggeklods og et skjold. Du holder tomme pakker og billeder i vejret, én ad gangen, og alle går hen til det skilt, de tror på. Står klassen delt, forklarer en fra hver side sit valg, og så læser I boksen på arket for at finde ud af det. Til sidst klistrer hver gruppe en frokost til en tur i skoven på et papkort, og naboerne leder efter batteriet, byggeklodsen og skjoldet.',
      note: {
        mistake: 'Maden bliver delt i god og dårlig, og eleven ser ned i sin egen madkasse.',
        words: '»Hvad er den god til?« i stedet for »er den god?«. Så kan også pastaen få et rigtigt svar.',
        watch: 'Næsten al mad giver flere ting på én gang, så hør forklaringen, før du retter. Vi taler aldrig om, hvad den enkelte spiser, og heller ikke om kroppe og vægt. Grunde til at spise noget andet er allergi, tro og eget valg, og alle tre er i orden. Undgå ordene sund og usund den første halve time. De kommer af sig selv.',
      },
    },
    '2:avoid-waste': {
      title: 'Mindre affald i spisepausen',
      objective: 'Eleven tæller klassens affald fra spisepausen, læser et lille skema og er med til at vælge én ting, klassen vil gøre anderledes.',
      routine: 'Lige efter spisepausen hælder du klassens affald ud på en gammel avis. Uha! Sortér det i bunker med handsker på, tæl hver bunke, og skriv tallene i et skema. En regnehistorie ligger lige for: I alt er der så og så mange stykker. Klassen finder på tre forslag til at få færre i næste uge og stemmer om ét. Notér datoen for den næste tælling ved siden af skemaet. Er der blevet færre? Så ringer I med klassens klokke.',
      note: {
        mistake: '»Mindre affald« bliver til at gemme det i tasken eller smide det i en anden spand, så tallet falder af sig selv.',
        words: '»Hvor blev det af?« »Kunne vi have ladet være med at bruge det?« Det sidste spørgsmål er det vigtigste.',
        watch: 'Tal om papir, poser og bægre og aldrig om, hvis madkasse noget kom fra. Mad, der er tilbage, bliver i madkassen og kommer med hjem. Skemaet på arket er fra en anden klasse, så jeres tal er ikke de samme. Vask hænder, når I er færdige. Minibogen »Skraldebilen« på niveau G er til de sidste fem minutter.',
      },
    },

    // ---------- 3. Kroppen: hjerte, tænder og sanser (skoleuge 9-12) ----------
    '2:organs-in-my-body': {
      title: 'Hjerne, hjerte, lunger og mave: Hvor sidder de?',
      objective: 'Eleven peger på sin egen krop og viser, hvor hjerne, hjerte, lunger, mavesæk, tarme og nyrer sidder, og fortæller, hvad mindst to af dem laver.',
      routine: 'Lav lytterør af paprør, og lad en frivillig lytte på en andens bryst. Hjertet lyder ikke som i tegnefilm! Alle hopper i et minut, og så bliver der lyttet igen. Læg derefter en elev på et stykke bagpapir, og tegn omridset. Klassen klipper seks organer af karton og lægger dem, hvor de tror, de sidder. Først i den anden lektion bliver de rettet efter billedet på arket og limet fast. Så trækker eleverne et organ på en seddel og spiller, hvad det laver, mens de andre gætter.',
      note: {
        mistake: 'Hjertet bliver lagt yderst til venstre, maven ligger nede ved navlen, og tarmene bliver glemt.',
        words: '»Hvad laver du lige nu?« spørger du et organ. »Jeg pumper!« »Jeg tænker!« »Hvem har brug for dig?«',
        watch: 'Barnet på billedet vender ansigtet mod os. Derfor er højre og venstre byttet om, og det skal I vise med kroppen, før bogstaverne bliver skrevet. Kun de, der har lyst, bliver lyttet på og tegnet af. Sid gerne ned, og sving med armene i stedet for at hoppe. Minibogen »Hvem bestemmer over dig?« på niveau H handler om hjernen, og »Hvad banker?« på niveau E om hjertet.',
      },
    },
    '2:milk-teeth-and-adult-teeth': {
      title: 'Mælketænder og blivende tænder',
      objective: 'Eleven fortæller, hvad der sker fra en mælketand rokker, til en ny er kommet, og hvad fortænder, hjørnetænder og kindtænder bruges til.',
      routine: 'Giv alle en stribe pap med to tykke streger tegnet på: Det er gummerne. Eleverne mærker efter med tungen og sætter små stykker hvid modellervoks på striben, brede eller spidse, som de selv mener, det er. Spis så et stykke agurk i slowmotion, og sig højt, hvilke tænder der arbejder nu. Først fortil og så længere tilbage. Bagefter sammenligner parrene deres striber med munden på arket og retter, hvad der ikke passer.',
      note: {
        mistake: 'Eleven er sikker på, at alle tænder bliver skiftet ud, og at de nye kommer op samme sted. De store kindtænder bagerst er noget helt nyt. Der har aldrig siddet en mælketand.',
        words: '»Tænder falder ud, når de selv er klar. Hos nogle sker det sent, og det er helt i orden.«',
        watch: 'Vi tæller tænder på billedet og aldrig i hinandens munde. Nogle har mistet mange, nogle ingen endnu, og andre har fået en tand trukket ud eller fyldt. Taber en elev en tand i løbet af ugen, så hav en lille æske klar til at tage den med hjem i. Minibogen »Tanden i sandet« på niveau H handler om en meget større mund.',
      },
    },
    '2:inside-a-tooth': {
      title: 'Inde i en tand: emalje og nerve',
      objective: 'Eleven peger på krone, rod og emalje på en tegning og forklarer med egne ord, hvorfor det er klogt at børste, før noget gør ondt.',
      routine: 'Stil to hårdkogte æg i hver sit glas to dage før timen, ét i vand og ét i eddike. I dag løfter du dem op med en ske og lader klassen kigge og røre. Skallen i eddiken er væk eller blød! Sådan kan syre gøre ved noget hårdt, og i munden er det bakterierne, der laver syren. Tegn derefter en kæmpetand på tavlen, skåret midt over som et æble, og lad eleverne sætte navne på udefra og ind. Slut med to minutters tandbørstning i luften til et stykke musik, hvor I når alle sider.',
      note: {
        mistake: '»Gør det ikke ondt, er der heller ikke noget galt.« Sådan tænker mange voksne også.',
        words: '»Hvad er yderst?« »Hvad er det første, et hul møder?« »Og hvem bor helt inde bagved?«',
        watch: 'Ægget er ikke en tand, og en tand bliver ikke blød på to dage; sig det højt. Er der æggeallergi i klassen, så brug en muslingeskal i eddike, og se på boblerne. (Skolekridt er tit af gips og bobler ikke.) Ingen fortæller om sine huller, medmindre de selv har lyst, og vi ser ikke i hinandens mund. En voksen hjælper stadig med at børste i den her alder. Skyl hænderne efter eddiken.',
      },
    },
    '2:animal-senses': {
      title: 'Øje, øre, knurhår og følehorn: dyrenes sanser',
      objective: 'Eleven læser en lille scene med et dyr og siger, hvilken sans dyret bruger, og hvordan man kan vide det.',
      routine: 'En snor er spændt ud mellem to stole i gymnastiksalen, og den første frivillige går langs den med lukkede øjne, et sugerør i hver hånd og en makker ved siden af. Sugerørene er knurhår: Når de rører snoren, drejer man. Leg så rævemor. Tre dåser dufter af kaffe, kanel og sæbe, og ungerne skal finde hen til den dåse, der dufter som morens. Bagefter fortæller klassen, hvad de brugte, når de ikke måtte se. Vælg hver et dyr til sidst, og kravl, flyv eller list, som det gør i mørke.',
      note: {
        mistake: 'Eleven vælger syn hver gang, fordi dyret på billedet har øjne. Sætningen bliver kun skimmet. At der står »bælgmørkt«, betyder jo alt.',
        words: '»Sæt fingeren på det ord, der røber det.« Vent, til den ligger der, og spørg så efter sansen.',
        watch: 'Lad ingen få bind for øjnene mod sin vilje; at lukke dem er nok. Duftdåserne har låg med huller i, og ingen smager. De fem sanser kender klassen fra sidste år, så brug tiden på dyrene. Minibogen »Kattens øjne og dine« på niveau I er en god højtlæsning, og »Muldvarpen« på niveau G kan de fleste selv klare.',
      },
    },
    '2:protect-five-senses': {
      title: 'Pas på dine sanser',
      objective: 'Eleven nævner, hvad der kan skade øjne, ører, tunge og hud, og hvad man selv kan gøre for at passe på dem.',
      routine: 'Sæt musik på, og skru langsomt op, mens parrene snakker om, hvad de lavede i det sidste frikvarter. Hånden op, når du må tale højere for at blive hørt! Sluk. Så stille kan der altså være. Klassen går derefter på lydjagt gennem skolen: et sted, hvor ørerne har det godt, og et sted, hvor de er på arbejde. Sæt en seddel med et stille ansigt og en med et larmende på de to døre. Vælg sammen et stille tegn, som betyder »skru ned«, og brug det resten af dagen.',
      note: {
        mistake: 'Ører vænner sig til larm, og så er det ikke farligt mere, tror eleven.',
        words: '»Hvad gør du, når der larmer?« »Gå væk fra det, skru ned, eller få noget på ørerne.«',
        watch: 'Solen er lav i oktober og skinner lige i øjnene på vej til skole. Man må aldrig kigge direkte på solen, heller ikke med solbriller. Børn med briller, høreapparat eller høreværn i klassen skal ikke være eksempler; det er almindeligt. Får nogen noget i øjet, der svier, skyller du det straks med lunkent vand og ringer til lægen. Nogle bliver utrygge ved høj lyd, så lad dem stå ved knappen.',
      },
    },
    '2:measure-my-growth': {
      title: 'Jeg måler mig selv: højde, fod og hånd',
      objective: 'Eleven måler sin hånd, sin fod og sin højde i centimeter, skriver målene ned og regner ud, hvor meget noget er vokset.',
      routine: 'Hvor lang er din fod? Vis det først med hænderne uden lineal. Hænderne bliver holdt i luften, mens en kammerat måler afstanden. Så skal det gøres ordentligt: Stil dig på et stykke papir med hælen mod væggen, sæt en streg ved den længste tå, og mål fra kanten til stregen. Hånden bliver målt fra håndleddet til spidsen af den længste finger. Højden tager I to og to ved en dørkarm, og en bog på hovedet holder målet vandret. Alle tal bliver skrevet ned med det samme, for man glemmer dem, før man når hen til bordet.',
      note: {
        mistake: 'Målingen begynder ved 1 på linealen eller midt på hælen, og så er foden pludselig skrumpet.',
        words: '»Hvor er nul?« »Tag målet én gang til, og se, om du får det samme.« »Mangler vi noget efter tallet?« Centimeter skal med.',
        watch: 'Målene står på elevens eget ark, bliver ikke læst højt og kommer aldrig op på væggen. Vi sammenligner kun med barnets egne tal fra sidst. Gem arkene i en mappe, og skriv »mål igen« i kalenderen i maj, for først da kan den sidste kolonne regnes ud. Den, der ikke vil måles i højden, måler en arm. Er tallene over hundrede svære at regne med, så brug et langt målebånd og tæl frem.',
      },
    },
  },
};

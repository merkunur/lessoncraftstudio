'use strict';
/**
 * Danish substitute lessons (vikartimer), natur and fællesskab og hverdag, børnehaveklassen: the texts by worksheet type (da-units-world-k, 2026-12-29). Every text is true of ALL pages of its type
 * (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as du; » … « is what is said to the children. The children are six: the adult reads, they point, ring,
 * colour and tell. Nobody is asked about home, family, faith or feelings; nothing is tasted, nobody leaves the room. A type whose text another Danish file owns keeps that text there; here it
 * stands only for the packs of these two subjects (byPack), so that a sheet of børnehaveklassen speaks of children. The calm sheets of dansk and matematik keep their texts. Merged by apply-texts.js.
 */
const fs = require('fs'), path = require('path');
const T = {}, add = (type, say, first, stuck) => { T[type] = { say, first, stuck }; };

// --- mad fra mark, have og hav
add('K-964',
  '»Maden er høstet. Hvor voksede den? Tænk på, hvad bonden så, lige før den blev plukket eller gravet op.«',
  'Lad børnene vise det med kroppen: Er maden nede i jorden, sidder de på hug. Er den oppe på et træ, strækker de sig. Prøv med en radise og en blomme. Læs så den første række fra siden til den voksne, og sæt ord på billedet.',
  'Spørg: »Skulle man bruge en skovl eller en stige?« Barnet viser det med armene, før det tager blyanten.');
add('K-209',
  '»Bor dyret sammen med mennesker, eller klarer det sig selv ude i naturen? Tegn en streg til den rigtige gruppe.«',
  'Hvisk et dyr til et barn, for eksempel »gris« eller »grævling«. Barnet spiller dyret, og de andre gætter. Spørg hver gang: »Hvem giver det mad?« Sæt så navn på dyrene på arket, før I tegner stregerne.',
  'Spørg: »Er der en, der kommer med en skål eller en spand mad til det?« Er svaret ja, bor det hos mennesker.');
add('K-094',
  '»Mælken har været på en lang tur, før den kom på bordet. Hvad skete der først? Skriv tal under billederne.«',
  'Fortæl turen med hænderne, og lad børnene gøre det efter: græsset bliver ædt, der bliver malket, en stor bil henter mælken. Stop midt i det hele. »Hvad mangler der?« Se så på billederne, og sæt ord på dem, før I skriver tal.',
  'Klip turen op i to: »Hvad skete der på gården? Hvad skete der bagefter?« Find først det billede, der må være nummer 1.');
add('K-312',
  '»Fisken begynder i havet og ender på en tallerken. Hvad sker der først, og hvad sker der så? Skriv tal under billederne.«',
  'Lad, som om I sejler ud: Ro, kast nettet, træk det op i fællesskab. Det er tungt. »Hvor skal fisken hen nu?« Sæt så ord på hvert billede, inden nogen skriver.',
  'Dæk alle billeder til undtagen to. »Hvilket af de to kom først?« Læg så ét til.');
add('K-969',
  '»Vi skal spise sammen. Hvad skal der på bordet? Se på billederne, og sæt ring om det, vi får brug for.«',
  'Dæk et bord, der ikke er der: Et barn stiller en usynlig ting på gulvet og viser med hænderne, hvad man gør med den. De andre gætter. Læs derefter op fra siden til den voksne, og sæt ord på tingene på arket.',
  'Lad barnet vise det i luften: skære, hælde, øse op. Hvilken ting på billederne kan gøre det?');

// --- efterår, skov og årets gang
add('K-745',
  '»Vi er på skovtur på papiret. Hvad er det, der ligger på jorden? Se godt på kanten og formen, og farv så den rigtige ring.«',
  'Tegn et takket blad og et rundt blad i luften, og lad børnene tegne efter. »Hvad er forskellen?« Se på det første fund på arket. Læs rækken fra siden til den voksne, og lad børnene sige navnet højt.',
  'Kør en finger rundt i kanten af billedet. Er det fladt og tyndt, tykt og med skæl, eller er det lille og rundt?');
add('K-962',
  '»Det er det samme træ hele året, men det skifter tøj. Se på bladene. Hvilken årstid er det?«',
  'Alle er træer. Sig: »Nu er det vinter.« Børnene viser det med armene. Tag så forår, sommer og efterår, og byt rundt på rækkefølgen. Se bagefter på arket: »Er der blade på? Er der blomster?«',
  'Vis med dine arme, hvordan træet på billedet ser ud, og lad barnet gøre det efter. Hvornår stod I sådan i legen?');
add('K-746',
  '»Der er meget, man må i skoven, og noget, man lader være med. Hvad sker der på billedet? Er det i orden?«',
  'Leg skov i klassen: Alle går stille på mos, bøjer sig under en gren og finder en kogle. Spørg: »Hvem bor her, som vi skal passe på?« Læs så den første række fra siden til den voksne, og snak om billedet, før I sætter ring.',
  'Spørg: »Hvis alle gjorde sådan, hvordan ville skoven så se ud i morgen?«');
add('K-963',
  '»Om vinteren er det koldt. Nogle dyr sover, nogle rejser, og nogle er ude hele vinteren. Hvad gør dyret her?«',
  'Leg de tre måder: rul jer sammen, flyv langt væk, og stamp i sneen efter mad. Du siger »sove«, »rejse« eller »ude«, og børnene viser det. Læs så fra siden til den voksne, og sæt navn på dyrene i rækken.',
  'Snak om, hvad dyret spiser. Kan det finde sin mad, når jorden er frossen?');
add('K-322',
  '»Året har fire årstider: vinter, forår, sommer og efterår. Se på billedet. Hvad fortæller dig, hvilken årstid det er?«',
  'Giv hver årstid et hjørne af klassen. Sig en ting, for eksempel »vanter« eller »en snegl i det våde græs«, og børnene peger på et hjørne. Nogle ting passer til to, og så må man pege på begge. På arket vælger I det, der passer bedst.',
  'Lad barnet lade, som om det er inde i billedet. »Fryser du? Sveder du? Hvad er der på træet?«');
add('K-338',
  '»De tre billeder på kortet hører til den samme årstid. Hvilken er det? Se på dem alle tre, før du sætter ring.«',
  'Vis tre ting uden ord: Ryst af kulde, tag vanter på, og form en kugle af sne. »Hvilken årstid er jeg i?« Et barn viser tre andre ting. Så ser I på det første kort på arket og sætter ord på alle tre billeder.',
  'Tag det billede, barnet er mest sikker på. Passer de to andre til det samme?');
add('K-340',
  '»I hver række er der ét billede, der er kommet det forkerte sted hen. Det hører til en anden årstid. Sæt kryds over det.«',
  'Sig tre ting og en gæst: »Kælk, snemand, vanter, badebold.« Børnene klapper, når gæsten kommer. Prøv en gang til med et barn, der finder på. Tag så den første række på arket, og sæt navn på alle billederne.',
  'Peg på billederne ét ad gangen: »Hvornår på året ser man det her?« Det, der får et andet svar end resten, er gæsten.');

// --- krop, sanser og gode vaner
add('K-355',
  '»Øjne, ører, næse, tunge og hænder fortæller os noget. Hvad bruger du mest her? Tegn en streg derhen.«',
  'Alle lukker øjnene. Bank let på bordet: »Hvad fortalte jer det?« Hold bagefter noget op uden en lyd. »Og nu?« Man kan tit bruge flere sanser på én gang. På arket finder vi den, der passer bedst.',
  'Lad barnet spille det, der er på billedet. Hvilken del af kroppen fik først besked?');
add('K-901',
  '»En forkølelse kan flytte fra den ene til den anden. Hvordan passer vi på hinanden? Lyt, og se på billederne.«',
  'Øv et nys sammen: ind i albuen, alle på én gang. Vask så hænder i luften, også mellem fingrene og på tommelen. Se derefter på det første billede på arket. Ingen skal fortælle, om de selv er syge.',
  'Vask hænder i luften sammen, og sig højt, hvad I gør. Hvad gør man, før der er sæbe på?');
add('K-968',
  '»Tandbørsten er på arbejde. Se på billederne, og hør, hvad vi skal.«',
  'Børst tænder i luften: ude, inde og dér, hvor man tygger. Tæl til ti hvert sted. Kom så med noget pjat: »Nu børster jeg næsen!« Børnene retter dig. Sæt så ord på alle billederne på arket.',
  'Barnet børster i luften og siger, hvad det gør, og hvad det har brug for. Hvilket billede viser det?');
add('K-380',
  '»Hvert barn mangler én ting for at blive ren eller klar. Hvad er det? Tegn en streg derhen.«',
  'Leg det uden ord: Red håret, tør hænderne, puds næsen. Børnene siger, hvad du skulle have haft i hånden. Så er der to børn, der viser noget. Tag derefter det første barn på arket sammen.',
  'Spørg: »Hvad er barnet i gang med? Hvad mangler det i hånden?«');

// --- lys, mørke og himmel
add('K-208',
  '»Ser man det mest om dagen eller mest om natten? Tegn en streg til den rigtige gruppe.«',
  'Klassen er et helt døgn: Siger du »dag«, rejser alle sig og strækker sig; siger du »nat«, lægger de kinden på hænderne. Sig så ting: »stjerner«, »en skolegård fuld af børn«. Tag bagefter arket, og sæt ord på billederne.',
  'Spørg: »Er det lyst eller mørkt udenfor på billedet? Hvem er vågen?«');
add('K-898',
  '»Nogle ting lyser af sig selv, og andre kan vi kun se, når der er lys på dem. Se på billederne, og tænk dig om: Hvor kommer lyset fra?«',
  'Sluk lyset i klassen, hvis alle er med på det, men lad det være så lyst, at I kan se hinanden. »Hvad kan I stadig se? Hvad blev svært at se?« Tænd igen. Læs så den første række fra siden til den voksne.',
  'Spørg: »Hvis der var helt mørkt i rummet, hvad kunne man så stadig se?« En refleks skinner kun, når der falder lys på den.');
add('K-097',
  '»Vi kigger op på himlen. Jeg læser en gåde. Vent med at sige noget, til gåden er slut, og find så billedet.«',
  'Sæt navn på billederne sammen. Børnene er himlen: Nogle blinker med fingrene, én går langsomt rundt som en stor lampe. »Er det dag eller nat?« Læs så gåderne fra siden til den voksne.',
  'Læs gåden i to bidder. Efter hver bid lægger barnet en hånd over det billede, det ikke kan være.');
add('K-967',
  '»En skygge kommer, når noget står i vejen for lyset. Se på lampen, og se så på skyggen.«',
  'Hold hånden ind foran en lommelygte eller over bordet under lampen. »Hvor er skyggen? Hvad gør den, når hånden kommer tættere på lyset?« Er der ingen lampe, så tegn lampe, ting og skygge på tavlen. Læs så fra siden til den voksne.',
  'Sæt en finger på lampen, og kør lige ud forbi tingen. Dér, hvor fingeren lander, er lyset spærret.');
add('K-997',
  '»Det er mørkt. Hvem eller hvad er let at få øje på? Se godt efter på billederne.«',
  'Leg bil og refleks: Du er bilen og peger med armen som en lygte. Det barn, lyset rammer, spreder armene og »lyser«. Peg den anden vej, og så er det slukket. Læs derefter den første række fra siden til den voksne.',
  'Spørg: »Hvor kommer lyset fra? Rammer det noget, der kan sende det tilbage?«');

// --- vejr, vind og tøj
add('K-207',
  '»Er det tøj til sommer eller til vinter? Tegn en streg til den rigtige gruppe.«',
  'Klæd jer på i luften: tykke strømper, jakke, hue. Pust. Tag det af igen, og tag noget på til stranden. Børnene siger, hvad du er ved at tage på, og om det er varmt eller koldt udenfor.',
  'Spørg: »Holder det dig varm i sneen, eller har man det på ved stranden?«');
add('K-211',
  '»Er det varmt eller koldt? Mærk efter i tankerne, og tegn en streg til den rigtige gruppe.«',
  'Sig en ting, og børnene viser det: Er den varm, vifter de med hånden. Er den kold, gnider de armene. Prøv »kakao«, »en istap« og »en brødrister«. Sæt så ord på det første billede på arket.',
  'Spørg: »Ville du tage vanter på eller puste, før du rørte ved det?«');
add('K-690',
  '»Se først ud på vejret i det lille billede. Hvad er godt at have på, og hvad skal blive på knagen?«',
  'Kig ud ad vinduet sammen. »Hvis vi gik ud nu, hvad ville så være rart at have på?« Klæd jer på i luften i den rigtige rækkefølge, og læs så første række fra siden til den voksne.',
  'Barnet lader, som om det står i vejret på billedet. Hvor bliver det først vådt, koldt eller varmt?');
add('K-688',
  '»Vi kan ikke se vinden, men vi kan se, hvad den gør. Hvor meget blæser det på billedet?«',
  'Børnene er flag på en stang. Hvisk »vindstille«, og armen hænger. Sig »let vind«, og den vifter. Sig »det blæser«, og den står ud til siden. Skift hurtigt. Se så på det første billede, og læs fra siden til den voksne.',
  'Lad barnet stille armen, så den ligner billedet. Hvad hed det vejr i legen?');

// --- små forskere
add('K-896',
  '»En forsker spørger først og vælger så sit redskab. Hør spørgsmålet. Hvad skal hun bruge?«',
  'Vis redskaberne med hænderne: kig gennem et rør af fingre, læg noget på en vægt, mål et bord med to hænder, hæld vand i et bæger. Børnene gætter. Læs så forskerens første spørgsmål fra siden til den voksne.',
  'Spørg: »Vil forskeren vide, hvor langt, hvor tungt, hvor meget eller hvordan det ser ud?«');
add('K-694',
  '»Skubber de, eller trækker de? Se på kroppen og på hænderne på billedet.«',
  'Gå sammen to og to, og sæt håndfladerne mod hinanden: Skub helt let. Hold så fast i hinandens hænder, og træk lige så let. Den, der hellere vil, skubber og trækker i en stol. Se på det første billede bagefter: »Hvad gør de?«',
  'Barnet stiller sig, som personen på billedet står. Kommer tingen tættere på, eller flytter den sig væk?');
add('K-897',
  '»En magnet er kræsen. Noget sidder fast, og noget gør ikke. Hvad tror du om det her?«',
  'Er der en magnet på tavlen, så prøv den på tre ting i klassen, og lad børnene gætte først. Ellers er et barn magneten: Du siger »træ« eller »jern«, og børnene holder afstand eller klæber sig til med en finger. Se så på arket.',
  'Spørg: »Hvad er tingen lavet af? Er det træ, plast, papir, stof eller jern?«');

// --- affald, genbrug og strøm
add('K-357',
  '»Alt det her skal smides ud. Hvilken spand skal det i? Tegn en streg derhen.«',
  'Læg en hånd på papirkurven, og spørg: »Hvad må komme herned?« Sæt navn på spandene på arket, og vis en bevægelse for hver: papir krøller, plast knitrer, mad gumler. Tag den første ting sammen.',
  'Spørg: »Hvad er den lavet af?« Bank let på bordet, og sig materialet højt. Find så spanden.');
add('K-366',
  '»Tingen er tom eller gået i stykker, og nu skal den ud. Hvilken spand vælger du?«',
  'Tag en ting op af papirkurven, for eksempel et krøllet stykke papir. »Er den i den rigtige spand?« Se på spandene på arket, og sig sammen, hvad der må komme i hver. Så tager I den første ting.',
  'Giv barnet to spande at vælge imellem i stedet for dem alle. Passer det, tingen er lavet af?');
add('K-141',
  '»Nogle flasker og dåser kan afleveres, og så får man penge tilbage. Man skal lede efter mærket. Se godt efter.«',
  'Tegn et pantmærke på tavlen: ordet PANT og et bogstav. Leg automat: Et barn er automaten og siger »bip«, når der er et mærke, og »nej tak«, når der ikke er. Læs så den første række fra siden til den voksne.',
  'Kør fingeren hen over tingen på billedet, til den finder mærket. Er der intet mærke, er der heller ingen pant.');
add('K-976',
  '»Noget er gået i stykker, men det kan blive helt igen. Se godt på billederne: Hvor er det gået i stykker?«',
  'Fortæl om en bamse, der har tabt et øje. »Hvad gør vi?« Børnene finder på, og de skøre forslag er også gode. Vis så med hænderne, at du syr, limer og skruer, og lad dem gætte. Tag den første række på arket.',
  'Sæt en finger på det sted, der er gået i stykker. Spørg: »Hvordan ser den ud, når det er lavet? Hvad skal der til?«');
add('K-975',
  '»Vi er detektiver og leder efter strøm. Skal tingen her bruge strøm, eller klarer den sig uden?«',
  'Bliv på pladserne, og se rundt i klassen: »Hvor kan I få øje på noget med ledning? Hvad kører på batteri?« Man peger kun og rører ikke. Læs så den første række fra siden til den voksne.',
  'Spørg: »Kan den virke midt på en mark, hvor der ingen stik er?«');
add('K-778',
  '»Små ting i hverdagen hjælper naturen. Hvad er godt for naturen? Se på billederne, og lyt.«',
  'Leg det: Luk en vandhane, sluk lyset, gem et stykke papir, der kan tegnes på. Børnene siger, hvad du gør, og viser tommel op eller ned. Lav også én ting forkert. Læs så fra siden til den voksne.',
  'Spørg: »Blev der brugt mere, end vi havde brug for? Kan tingen bruges en gang til?«');
add('K-151',
  '»En skræl kan blive til jord, når den får lov at ligge. Hvad sker der først, og hvordan ser det ud efter fire uger?«',
  'Børnene er en skræl: Først er de store og stive, så bliver de bløde, så mindre og mindre, og til sidst ligger de helt fladt. »Hvem hjalp til nede i jorden?« Sæt ord på det første billede, og læs fra siden til den voksne.',
  'Er der et glas på arket, så se, hvor meget der er tilbage i det. Der, hvor der er mest, er det første. Er der enkelte ting, så spørg: »Er den vokset i jorden eller på et træ?«');

// --- forår og sommer
add('K-158',
  '»Nogle fugle bliver her, når det er vinter. Andre flyver langt væk og kommer igen om foråret. Hvad gør fuglen her?«',
  'Vip med vingerne. Siger du »rejser«, flyver alle ud over havet på stedet. Siger du »bliver«, hopper de hen til et foderbræt og pikker. Sæt navn på fuglene på arket, og læs så den første række fra siden til den voksne.',
  'Spørg: »Hvad spiser den? Kan den finde det, når der er is og sne?«');
add('K-972',
  '»Vi laver et højbed på papiret. Hvad skal vi gøre først, og hvad kommer bagefter?«',
  'Plant et frø i luften: prik hul, læg frøet i, dæk til, vand. Børnene gør det efter. Gør det så i en skør rækkefølge, og lad dem stoppe dig. Sæt ord på billederne på arket, før nogen skriver.',
  'Barnet laver bevægelserne igen og siger dem højt. Hvor er det første billede?');
add('K-973',
  '»Smådyr er små, så vi må kigge nøje. Har dyret ben? Hvor mange?«',
  'Kryb som en snegl, og løb på stedet som en myre. »Hvem af dem har ben?« Tæl langsomt til seks på fingrene: Så mange ben har alle insekter. Se på det første dyr på arket, og tæl sammen med blyanten som pegepind.',
  'Sæt en lille prik ved hvert ben, når det er talt. Tæl den ene side først og så den anden.');
add('K-996',
  '»En sommerfugl har ikke altid været en sommerfugl. Hvad var den før? Se, hvad der kommer først.«',
  'Leg det hele: lig rullet sammen som et æg, kryb og spis som en larve, hæng stille, og fold så vingerne ud. Leg det baglæns til sidst. Sæt ord på billederne på arket, før I skriver eller tegner.',
  'Leg det trin, der er på billedet. »Hvad var du lige før?« Så finder barnet billedet foran.');
add('K-971',
  '»Har dyret det godt? Hvad har det brug for? Se på billedet, og hør, hvad jeg læser.«',
  'Lad en blød ting være en kanin. Send den stille rundt, og vis, hvordan man holder den, så den er tryg. »Hvad gør vi, hvis den gerne vil ned?« Læs så den første række fra siden til den voksne.',
  'Spørg: »Hvis du var så lille som dyret, ville du så synes, det var rart?«');
add('K-829',
  '»Alle sten er forskellige. Hør mine spor, og find den sten, der passer. Vent, til jeg har sagt det hele.«',
  'Beskriv en ting i klassen uden at sige navnet: »Den er flad. Den er grå. Den har kanter.« Børnene gætter. Se så på stenene på arket: »Hvordan er de forskellige?« Læs det første spor fra siden til den voksne.',
  'Tag ét ord ad gangen fra sporet, og læg en finger på de sten, det passer på.');
add('K-205',
  '»Ungen er blevet væk fra sin mor. Hvem hører sammen? Tegn stregerne.«',
  'Halvdelen af børnene er voksne dyr, der kalder, og resten er unger, der svarer. Begynd med geden, og find på flere. Nogle unger ligner den voksne, andre slet ikke. Sæt navn på dyrene på arket bagefter.',
  'Se på ører, næb eller snude. Hvem har noget, der ligner? Tag de nemmeste først.');
add('K-201',
  '»Lever det, eller lever det ikke? Tegn en streg til den rigtige gruppe.«',
  'Peg på en stol: »Bliver den større, hvis jeg giver den vand?« Peg på et træ udenfor eller på en plante: »Og den?« Lad børnene stille det samme spørgsmål om to ting, de selv finder. Tag så arket.',
  'Spørg: »Bliver det større af sig selv? Skal det have mad eller vand?« En bil kan køre, men den bliver ikke større.');
add('K-146',
  '»Et bål er flot, og det er meget varmt. Vi bliver uden for rebet sammen med en voksen. Se, hvor rebet er.«',
  'Læg et sjippetov eller en streg af puder i en ring på gulvet. Alle finder en god plads udenfor og varmer hænderne ved et bål, der ikke er der. Syng en sommersang. Se så på rebet på arket.',
  'Kør med fingeren langs rebet. »Er det her inden for eller uden for?«');

// --- naturligt eller lavet
add('K-214',
  '»Er det vokset eller blevet til i naturen, eller har mennesker lavet det? Tegn en streg til den rigtige gruppe.«',
  'Hold en blyant op: »Hvem har lavet den?« Peg på himlen: »Har mennesker lavet skyerne?« Er tingen lavet af mennesker, banker børnene på bordet. Er den fra naturen, vifter de med fingrene som blade. Prøv »regn«, »en sok« og »en sten«.',
  'Spørg: »Kunne man finde den i skoven, hvis der aldrig havde været mennesker?«');

// --- en klasse og gode venner
add('K-712',
  '»Reglerne hjælper os alle sammen. Hvad gør børnene på billedet? Passer det til vores regler?«',
  'Bed børnene om at lære dig en af klassens regler. Vis den så forkert, for eksempel ved at tale i munden på nogen, og lad dem rette dig. Læs så den første række fra siden til den voksne.',
  'Spørg: »Hvem på billedet har det godt lige nu? Hvem kunne blive ked af det?«');
add('K-812',
  '»Skolen har mange rum. Hvad laver man dér? Hør efter, og find det rigtige sted.«',
  'Vis uden ord, hvad man gør i et rum: læser, hopper, hænger jakken op. Børnene gætter rummet og peger i den retning, det ligger. Sæt navn på rummene på arket, og læs så fra siden til den voksne.',
  'Spørg: »Hvad ville du tage med derhen?« Så er det lettere at finde rummet.');
add('K-725',
  '»På skolen er der mange voksne, der hjælper. Hvem gør hvad? Lyt, og se på billederne.«',
  'Lad børnene fortælle dig, hvem man går til, når en stol er gået i stykker, og hvem der ved, hvor bøgerne står. Du er ny og ved det ikke. Læs så den første række fra siden til den voksne.',
  'Spil den voksne på arket sammen. Hvad laver man hele dagen, og hvad må man have i hånden til det?');
add('K-807',
  '»Et barn vil gerne være med i legen. Hvordan kommer børnene til at lege sammen? Se på alle billederne, før du tager blyanten.«',
  'Spil det med to bamser og en tredje, der kommer til. »Hvad kan den sige?« Prøv børnenes forslag ét for ét. Slut med, at alle tre leger. Sæt så ord på billederne på arket sammen.',
  'Find det billede, hvor det går godt, og alle er med. Hvad skete der lige før? Hvad blev der sagt?');
add('K-709',
  '»Ord kan være bløde som dun og skarpe som torne. Se på billedet, eller hør, hvad der bliver sagt. Er det venligt?«',
  'Sig det samme på to måder: »Flyt dig!« og »Må jeg komme forbi?« Børnene viser forskellen med hænderne: knyttet eller åben. Lad dem finde et venligt ord mere. Læs så den første række fra siden til den voksne.',
  'Sig sætningen til en bamse sammen. Kunne man sige det, så bamsen fik lyst til at blive?');
add('K-871',
  '»Når tingene er på plads, kan den næste finde dem. Hvor hører tingen hjemme?«',
  'Tag fem ting frem, og stil dem forkert: en bog på gulvet, en tusch uden hætte. Børnene siger, hvor de skal hen, og viser det. Tag tid til at sige tak. Se så på det første billede på arket.',
  'Spørg: »Hvad bruger man tingen til? Hvor ville du lede efter den i vores klasse?«');
add('K-559',
  '»Noget gør man i skoletiden, og noget gør man i SFO, når skoledagen er slut. Hør efter: Hvor er vi nu?«',
  'Bed børnene om at fortælle dig, hvad der sker om formiddagen her i klassen. Leg klokke: Siger den ding én gang, er det skole; to gange, så er det SFO. Nogle børn går i SFO og andre ikke, og det er lige godt. Læs så første række fra siden til den voksne.',
  'Spørg: »Er der en, der underviser, eller vælger man selv, hvad man vil?«');
add('K-750',
  '»Hvad kan du bedst lide af det, der er på arket? Alle vælger selv, og alle svar er rigtige.«',
  'Sig to ting, og lad børnene gå hen til den ene eller den anden side: sol eller regn, tromme eller fløjte. Der er aldrig én side, der vinder. Du vælger også. Sæt så ord på billederne i den første række.',
  'Dæk rækken til, så der kun er to billeder. »Den her eller den her?« Barnet må gerne vente med at vælge.');
add('K-887',
  '»Vi er ens på nogle måder og forskellige på andre. Begge dele er godt. Når vi er færdige, ser vi efter: Hvad er ens, og hvad er forskelligt?«',
  'Hold to blyanter op. »Hvad er ens? Hvad er forskelligt?« Lad så børnene finde to stole, to bøger eller to sko, der er næsten ens. Hold jer til ting og ikke til kroppen. Tag den første række på arket bagefter.',
  'Tag én række ad gangen, og dæk resten til. Skal man selv vælge, er alle svar rigtige, også et andet end vennens.');
add('K-922',
  '»Hvad kan man sige, når man møder nogen? Hør alle svarene, før du vælger et.«',
  'Gå rundt mellem hinanden. Når du klapper, stopper alle, hilser på den nærmeste og siger deres navn. Man må give hånd, vinke eller nikke. Læs så den første række fra siden til den voksne.',
  'Læs svarene igen, og spil dem med en bamse. Hvilket får bamsen til at svare venligt?');

// --- på vej og passe på
add('K-369',
  '»Se på lyset i lampen. Hvad skal man gøre? Sæt ring om det.«',
  'Du er lyskurven. Ræk armen højt op for rødt, og alle står stille. Hold hånden lavt for grønt, og alle går på stedet. »Hvad gør vi altid, også når der er grønt?« Vi ser os for til begge sider. Se så på arket.',
  'Find den lampe, der lyser. Er den øverst eller nederst? Rødt er altid øverst.');
add('K-373',
  '»En af lamperne i lyskurven har stråler. Den er tændt. Hvilken farve skal den have?«',
  'Sig »øverst«, »midten« og »nederst«, og lad børnene række op, holde hånden på maven og røre ved tæerne. Hvilken farve hører til hvert sted? Læg de tre farver frem, og tag den første lyskurv sammen.',
  'Peg på strålerne. Tæl nedefra: Er det den første, den anden eller den tredje lampe?');
add('K-803',
  '»Hjelm, sele og vest passer på os. Hvad skal bruges her? Se efter, om det er sikkert.«',
  'Tag usynligt udstyr på: Klik en hjelm, spænd en sele, tag en vest på. Børnene siger, hvad det er, og hvor I er på vej hen. Læs så den første række fra siden til den voksne, og snak om billedet.',
  'Spørg: »Hvor er barnet: på cykel, i bil eller på vandet? Hvad skal sidde fast på kroppen?«');
add('K-804',
  '»Er det et godt sted at lege? Se efter, hvor bilerne, vandet og de voksne er.«',
  'Tegn en legeplads og en vej på tavlen. Sæt en prik, og spørg: »Er det godt at lege her?« Børnene viser tommel op eller ned og siger hvorfor. Flyt prikken fire gange. Læs så den første række fra siden til den voksne.',
  'Spørg: »Kan en voksen se barnet? Er der langt til biler og vand?«');

// --- rettigheder og at være sammen
add('K-751',
  '»Der er noget, alle børn har ret til, uanset hvor de bor. Og så er der ønsker. Hvad er det her?«',
  'Sig: »Jeg vil have en flyvende hest.« Er det en ret eller et ønske? Børnene ler, og så siger du: »Alle børn må lege.« Lad dem mærke forskellen på tre ting mere. Læs så den første række fra siden til den voksne.',
  'Spørg: »Har alle børn i verden brug for det, eller er det bare rart at have?«');
add('K-721',
  '»Når vi deler, skal det være retfærdigt. Hvordan gør man det? Er der kiks på arket, så tæl dem, før du tager blyanten.«',
  'Læg otte klodser på gulvet, og lad to børn dele dem: én til dig, én til mig. »Hvordan ved vi, at der er lige mange?« Prøv igen med syv. Hvad gør vi med den sidste? Tag så den første opgave på arket.',
  'Læg en klods for hver kiks, og del dem ud én ad gangen: én til dig og én til dig. Har alle fået lige mange?');
add('K-786',
  '»Nogen har brug for hjælp. Hvad hjælper bedst? Se godt på billederne, før du svarer.«',
  'Lad, som om din hånd sidder fast i ærmet. Vent, og se, hvad børnene gør. Øv så sætningen: »Vil du have hjælp?« Man må også sige nej tak. Læs den første række fra siden til den voksne.',
  'Spørg: »Hvad er det, der er svært for barnet lige nu? Hvad mangler der?«');
add('K-212',
  '»Er det noget, kroppen har brug for, eller er det noget, man kan ønske sig? Tegn en streg.«',
  'Vi rejser til en øde ø. Sig en ting ad gangen: vand, en guitar, et telt, et puslespil. Børnene kravler sammen, hvis man skal have den for at klare sig, og hopper, hvis den bare er sjov. Tag så arket.',
  'Spørg: »Hvad ville der ske, hvis man ikke havde den en hel uge?«');
add('K-966',
  '»Der er stemt. Hver prik er én stemme. Hvad fik flest? Tæl alle prikkerne, før du svarer.«',
  'Stem om noget lille: Skal vi hoppe eller dreje rundt? Hvert barn lægger en klods i den ene eller den anden bunke. Tæl sammen, og gør det, der vandt. Så gør I også det andet, for det var en god idé. Tag arket bagefter.',
  'Sæt en streg over hver prik, når den er talt. Skriv tallet ud for rækken.');

// --- fester og flag
add('K-156',
  '»Alle lande har et flag. Vores er rødt med et hvidt kors. Se på farverne og mønstret på alle flagene, før du tager blyanten.«',
  'Tegn et flag i luften: først en firkant og så et kors. »Hvilke farver har Dannebrog? Hvor kan man se det hænge?« Sæt så ord på billederne på arket, og læs fra siden til den voksne.',
  'Hold fingeren på to flag ad gangen. »Er farverne ens? Er der et kors på dem begge?«');
add('K-178',
  '»Vi er til fastelavn på papiret. Hvad sker der først, og hvad kommer bagefter? Se på alle billederne.«',
  'Stå i kø, og slå én gang hver på en tønde, der ikke er der. Alle siger »bum«. Til sidst regner det ned med usynlige mandariner. »Hvad gjorde vi først?« Sæt ord på billederne, før I skriver tal.',
  'Leg det igen langsomt, og stop efter hvert trin. Hvilket billede ligner det, vi gør nu?');

// --- før og nu
add('K-716',
  '»Nogle ting brugte man før i tiden, og nogle bruger vi nu. Hvad er det her? Hør, hvad man brugte det til.«',
  'Vis, at du drejer på en gammel telefon og så trykker på en ny. »Hvad gør jeg?« Lad to børn vise, hvordan man vasker tøj med hænderne og med en maskine. Læs så den første række fra siden til den voksne.',
  'Spørg: »Har den ledning, knapper eller skærm?« Det er et spor, men ikke et sikkert et.');
add('K-105',
  '»Billederne er fra to tider: dengang de gamle var små, og nu. Hvad har ændret sig?«',
  'Se på jeres klasse: »Hvad tror I ikke var her for længe siden?« Peg på en skærm, en lampe og et bord. Lad børnene gætte, uden at nogen skal fortælle om deres familie. Læs så den første række fra siden til den voksne.',
  'Spørg: »Hvad bruger man tingen til?« Led så efter den nye ting, man bruger til det samme.');
add('K-471',
  '»Først er man helt lille, og til sidst er man gammel. Se på alle billederne: Hvem er yngst, og hvem er ældst?«',
  'Leg et langt liv på to minutter: ligge, kravle, gå, løbe, gå på arbejde, gå med stok. Du siger, hvad der kommer nu. Sæt så ord på personerne på arket, før nogen tager blyanten.',
  'Find først den yngste og den ældste. Så skal de andre bare ind imellem.');

// --- byen, jobs og ting, der kører
add('K-213',
  '»Folk har noget, de bruger på arbejdet. Hvem skal have hvad? Tegn stregerne.«',
  'Et barn trækker et job hos dig ved, at du hvisker det: bager, chauffør, læge. Barnet spiller det, og resten gætter. Alle kan have alle job. Tag så den første person på arket.',
  'Spørg: »Hvad laver personen hele dagen? Hvad mangler der i hænderne?«');
add('K-377',
  '»Hvis du var en fugl, ville du se tingene oppefra. Hvordan ser de så ud? Tegn en streg til den, der passer.«',
  'Læg en kop på gulvet, og lad børnene stille sig rundt om den og se lige ned. »Hvor blev siden af?« Sæt jer så ned, og se den fra siden. Prøv med en sko. Tag derefter den første ting på arket.',
  'Rejs dig sammen med barnet, og se ned på noget, der ligner. Er formen rund, lang eller firkantet?');
add('K-723',
  '»Vi går en tur med fingeren. Følg vejen på arket, og hør, hvor vi skal hen.«',
  'Stil tre stole på række: et bibliotek, en bager og en skole. Et barn går fra den første og stopper, når du siger det. »Hvor er du nu? Hvad ligger imellem?« Sæt fingeren på vejen på arket, og læs fra siden til den voksne.',
  'Flyt fingeren ét sted ad gangen, og sig stederne højt. Det sted, man begynder på, tæller ikke med.');
add('K-777',
  '»Noget hører mest til i byen, noget mest på landet, og noget findes begge steder. Se på billederne, og tænk dig om.«',
  'Lav lyde: en traktor, et tog, en hane, mange cykelklokker. Børnene peger til den ene side for byen og til den anden for landet. Er de uenige, må de sige hvorfor. Læs så den første række fra siden til den voksne.',
  'Spørg: »Skal den have meget plads omkring sig, eller er det godt, at der er mange mennesker?«');
add('K-888',
  '»Goddag, og velkommen hos bageren! Se og lyt godt: Hvad vil kunden have, og hvad koster det?«',
  'Et barn er bager bag et bord, og du er kunde: »Goddag. Jeg vil gerne have tre boller.« Klodser er boller. Barnet tæller højt, og I siger tak og farvel. Byt to gange. Tag så den første opgave på arket.',
  'Skal der findes mønter, så læg ti klodser for en tier, fem for en femmer, to for en toer og én for en enkrone. Tæl klodserne, og se på prisen.');
add('K-206',
  '»Kan den flyve, eller kan den ikke? Tegn en streg til den rigtige gruppe.«',
  'Leg »Alle mine duer flyver«: Kan det, du siger, flyve, så er armene oppe. Kan det ikke, ligger hænderne på lårene. Prøv »en drage i blæst«, »en sofa« og »en mursten«. Sæt så ord på det første billede.',
  'Spørg: »Har den vinger? Kan den holde sig oppe i luften?«');
add('K-210',
  '»Kører den, sejler den, eller flyver den? Tegn en streg til det sted, den hører til.«',
  'Vælg et transportmiddel, og bevæg jer på stedet: drej på rattet, ro, bred vingerne ud. Et barn bestemmer det næste, og de andre siger »land«, »vand« eller »luft«. Tag så arket.',
  'Se efter, hvad der er under den: hjul eller bund? Eller har den vinger?');
add('K-177',
  '»Der er mange slags arbejde. Hvad kunne være sjovt at prøve? Vælg selv, og tegn dig selv på arbejde.«',
  'Alle går rundt. Du siger et job, for eksempel »buschauffør« eller »gartner«, og alle er på arbejde, til du klapper. Sæt så ord på billederne på arket. Ingen skal bestemme sig for altid.',
  'Spørg: »Vil du helst være ude eller inde? Lave noget med hænderne eller hjælpe nogen?«');
add('K-870',
  '»Noget er svært, og barnet prøver en gang til. Hvad sker der først, og hvad sker der så? Skriv tallene.«',
  'Prøv at stille en blyant på højkant, og lad den vælte. »Hvad skal jeg gøre nu?« Tag imod alle råd, og prøv to af dem. Det er i orden, hvis det ikke lykkes i dag. Sæt så ord på billederne i den første række.',
  'Find først det sidste billede, hvor det lykkes. Hvad skete der lige før?');

// --- tal, figurer og rækker
add('K-021',
  '»Tallet i midten har mistet sine naboer. Hvem kommer lige før, og hvem kommer lige efter?«',
  'Stil fem børn på række, og giv dem tallene fra et til fem. Peg på et af dem: »Hvem står lige før? Hvem står lige efter?« Bliv ved med et par stykker. Tag så det første tal på arket sammen.',
  'Tæl højt fra én, og stop ved tallet. Hvad sagde du lige før? Tæl så én mere.');
add('K-025',
  '»Man kan skrive et tal med streger. Tæl stregerne, og find det tal, der hører til.«',
  'Tegn streger på tavlen, mens børnene klapper: én for hvert klap. Den femte går på tværs, så er bundtet fuldt. Hvor mange er der nu? Tag så den første opgave på arket.',
  'Begynd ved et helt bundt, og sig »fem«. Tæl så videre på de løse streger.');
add('K-027',
  '»Billederne står i pæne rækker. Hvor mange er der i alt? Tæl dem alle, og skriv tallet.«',
  'Stil seks børn i to rækker. »Hvor mange er der i den ene række? Hvor mange er der i alt?« Prøv igen med tre rækker. Sæt så fingeren på det første billede på arket, og tæl højt sammen.',
  'Læg et stykke papir under den række, barnet er ved. Flyt det ned, når rækken er talt.');
add('K-036',
  '»Billederne er ikke lige høje. Den laveste får nummer 1. Hvem er den næste?«',
  'Byg fire tårne af klodser, og lad børnene stille dem fra lavest til højest. Byt om på to, mens de lukker øjnene. »Hvad er forkert nu?« Se så på den første opgave på arket.',
  'Hold en blyant vandret hen over toppen af billederne. Hvem når den ikke op til?');
add('K-296',
  '»Prikkerne gemmer på en tegning. Begynd ved elleve, tæl videre, og tegn streger, til du er ved tredive.«',
  'Tæl sammen fra elleve til tredive, først højt og så hviskende. Find den første prik på arket. Alle tegner den første streg på én gang, og I siger det næste tal i kor.',
  'Sig tallet højt, og led så med fingeren, før blyanten flytter sig. Talrækken på arket hjælper.');
add('K-336',
  '»Flaget viser, hvor køen begynder. Pas på: Det kan stå i begge ender! Tæl derfra.«',
  'Stil fem børn på en række, og læg en rød ting ved den ene ende. »Hvem er nummer to?« Flyt så tingen til den anden ende. »Hvem er nummer to nu?« Find flaget på arket, før I tæller.',
  'Sæt altid fingeren på flaget først. Gå så hen ad rækken: »den første, den anden, den tredje«.');

// --- streger, veje og billeder
add('K-244',
  '»Nogle streger går lige ud, og andre går i zigzag. Begynd ved den orange prik, og følg pilen.«',
  'Gå en lige streg over gulvet og så en, der knækker. Tegn dem bagefter i luften med hele armen. Find den første prik på arket, og kør med fingeren, før blyanten kommer frem.',
  'Stop ved hvert knæk, og sig »nu drejer jeg«. Man må gerne løfte blyanten dér.');
add('K-248',
  '»Her er mange slags streger. Se først, hvordan den er: lige, buet eller med knæk? Følg den så fra den orange prik.«',
  'Lav en streg i luften, og lad børnene gøre den efter. Et barn finder på den næste. Find så den første prik på arket sammen, og se, hvilken vej pilen vil.',
  'Kør stregen med fingeren, og sig undervejs, hvad den gør. Tegn så i samme fart.');
add('K-386',
  '»Der er runde og kantede figurer. Begynd ved den orange prik, og følg figuren hele vejen rundt.«',
  'Tegn en trekant i luften med næsen, en cirkel med albuen og et kvadrat med foden. »Hvilke af dem har hjørner?« Tag så den første figur på arket med fingeren.',
  'Ved et hjørne stopper blyanten, og så går den en ny vej. Tag én side ad gangen.');
add('K-080',
  '»I hver række er der én figur, der er anderledes end de andre. Find den, og sæt ring om den.«',
  'Læg fire ens klodser og en bog på række. »Hvad er der galt her?« Lad et barn lave en ny række, mens de andre ser væk. Sæt så ord på figurerne i den første række på arket.',
  'Peg på den første figur, og gå hen ad rækken: »Er den magen til? Er den også?« Den, der får et nej, skal have ringen.');
add('K-408',
  '»Ungen kan ikke finde sin mor. Tegn vejen hen til hende, men pas på: Vejen kan snyde.«',
  'Lad et barn gå med lukkede øjne, mens et andet siger »frem«, »stop« og »drej«. Byt én gang. Sæt så fingeren på den første unge på arket, og find vejen, før nogen tegner.',
  'Begynd ved moren, og gå baglæns med fingeren. Det er tit lettere den vej.');
add('K-418',
  '»Billedet er kun halvt tegnet. Følg de stiplede streger, så det bliver færdigt.«',
  'Hold arket op. »Hvad tror I, det bliver til?« Tegn den længste streg i luften sammen med hele armen. Vælg så, hvor I begynder på arket, og følg den første streg med fingeren.',
  'Vælg én ting i billedet, og gør den færdig. Så kan man holde pause og se på den.');
add('K-419',
  '»Her er ét stort billede. Blyanten skal hele vejen rundt om det. Tag det roligt fra prikken.«',
  'Gå én gang rundt om jeres stole, så langsomt I kan. Tegn så en stor, blød form i luften med hele armen. Sæt fingeren på prikken på arket, og kør hele vejen rundt, før I tegner.',
  'Del turen op i små stykker, og hold pause ved hvert sving. Papiret må gerne drejes.');
add('K-420',
  '»Først ser vi rigtig længe på billedet i rammen. Så tegner vi det efter ved siden af.«',
  'Se på det første billede i ti sekunder. Dæk det så til med hånden. »Hvad kan I huske? Hvad var rundt? Hvad var langt?« Se igen, og tag blyanten.',
  'Peg på én del i rammen og på den samme del ved siden af. Tegn kun den, og tag så den næste.');
add('K-425',
  '»Der er picnic på papiret. Tegn stregerne op, og farv det, som du har lyst til.«',
  'Sæt jer på gulvet rundt om et tæppe, der ikke er der, og pak en usynlig kurv ud. Hvert barn viser én ting. Se så på billedet: »Hvad er der på vores tæppe her?«',
  'Begynd med det største på billedet. Resten kan komme en anden dag.');
add('K-426',
  '»Billederne går ned ad en trappe. Hver gang er der en prik og en pil: Begynd dér, og gå den vej.«',
  'Gå ned ad en trappe på stedet, trin for trin, og tæl. Find så prikken ved det øverste billede på arket. »Hvilken vej peger pilen?« Alle viser den i luften.',
  'Dæk de andre trin til. Prik, pil, streg: Sig det højt hver gang.');
add('K-427',
  '»Der er mange af de samme på billedet. Tegn dem efter, og tæl dem så. Hvor mange er der?«',
  'Lad seks børn stille sig hulter til bulter på gulvet. »Hvordan tæller vi dem uden at tælle en af dem to gange?« Prøv børnenes måder. Se så på arket: Hvem er det, vi skal tegne?',
  'Sæt en lille prik på hver, når den er talt. Skriv tallet i boksen til sidst.');
add('K-428',
  '»Der mangler noget på tingene. Se godt efter: Hvad er ikke tegnet færdigt? Gør det helt.«',
  'Tegn en stol med tre ben og et ansigt uden næse på tavlen. »Hvad er der galt?« Et barn tegner det, der mangler. Se så på billedet på arket, og find den første ting sammen.',
  'Spørg: »Hvad ville der ske, hvis du brugte den sådan?« Så ser man, hvad der mangler.');
add('K-430',
  '»Billedet er bygget af figurer. Tegn dem efter, og find bagefter alle cirklerne.«',
  'Find figurer i klassen: »Hvor er der en cirkel? En trekant? En firkant?« Lav så en cirkel i luften med hele armen. Kør den første figur på arket med fingeren.',
  'Sig figurens navn, og kør rundt om den med fingeren. Har den hjørner, så stop ved hvert.');

/** The calm sheets of dansk and matematik in børnehaveklassen keep the texts of those files. */
const REUSE = 'K-057 K-069 K-075 K-076 K-154 K-236 K-237 K-245 K-285 K-320 K-385 K-387 K-395 K-396 K-397 K-399 K-405 K-413 K-421 K-422 K-423 K-424 K-431 K-432 K-443'.split(' ');
{ const TK = {}, src = path.join(__dirname, 'da-litk-weeks.js'), F = path.join(__dirname, 'da-mathk-weeks.js');
  if (fs.existsSync(F)) for (const [t, v] of Object.entries(require(F).T || {})) TK[t] = v[1];
  if (fs.existsSync(src)) new Function('add', (fs.readFileSync(src, 'utf8').replace(/\r/g, '').match(/^add\([\s\S]*?\);$/gm) || []).join('\n'))((point, type, say, first, stuck) => { TK[type] = { say, first, stuck }; });
  for (const t of REUSE) if (TK[t] && !T[t]) T[t] = TK[t]; }

// ---------- who owns what (one owner per type): another Danish file owns a type when it names it and a lesson of its own hands it out (defs/da.json, which build-da-weeks.js writes first)
const POOL = require(fs.existsSync(path.join(__dirname, 'sub-pool.da-world-k.js')) ? './sub-pool.da-world-k.js' : '../lists/sub-pool.da-world-k.js');
const DEFS = (() => { const f = path.join(__dirname, '../../../frontend/content/sub-plans/defs/da.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).packs : []; })();
const SUBJECTS = { lit: ['literacy'], math: ['math'], world: ['science', 'social'] };
const others = fs.readdirSync(__dirname).filter((f) => /^da-.*-weeks\.js$/.test(f) && f !== path.basename(__filename)).map((f) => { const [, lane, grade] = f.match(/^da-([a-z]+?)([k\d])-weeks/) || [];
  return { src: fs.readFileSync(path.join(__dirname, f), 'utf8'), uses: (type) => DEFS.some((p) => String(p.grade).toLowerCase() === grade && (SUBJECTS[lane] || []).includes(p.subject) && p.blocks.some((b) => b.type === type)) }; });
const calm = (type) => REUSE.includes(type), points = {};
for (const [type, text] of Object.entries(T)) { const mine = POOL.packs(type); if (!mine.length) continue; const P = (points[POOL.pointOf(type)] = points[POOL.pointOf(type)] || {});
  if (calm(type) || others.some((o) => o.src.includes("'" + type + "'") && o.uses(type))) for (const p of mine) (P.byPack = P.byPack || {})[p] = text; else (P.byType = P.byType || {})[type] = text; }
module.exports = { loc: 'da', points };
Object.defineProperty(module.exports, 'T', { value: Object.fromEntries(Object.entries(T).map(([t, x]) => [t, [POOL.pointOf(t), x]])), enumerable: false });

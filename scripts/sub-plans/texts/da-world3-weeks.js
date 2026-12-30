'use strict';
/**
 * Danish substitute lessons (vikartimer), natur/teknologi and historie, kristendom og samfund, 3. klasse: the texts by worksheet type (da-units-world-3, 2026-12-30). Every text is true of ALL pages of
 * its type (easier, basic, harder): no answer and no picture of one page. The substitute is spoken to as du; » … « is what is said to the class. Nobody is asked about home, family, faith or feelings;
 * nothing is tasted, nobody leaves the room. The sheets of 1. and 2. klasse and the calm drawing, maze and word sheets keep the texts they have. Merged by apply-texts.js.
 */
const T = {}, add = (point, type, say, first, stuck) => { T[type] = [point, { say, first, stuck }]; };

// --- natur/teknologi
add('3:changes-of-state', 'G3-719',
  '»Is, vand og vanddamp er det samme stof. I dag handler det om, hvad der skal til, for at det skifter.«',
  'Skriv ordene is, vand og damp på en række på tavlen med pile frem og tilbage. Lad klassen finde navnene på pilene: smelte, fryse, fordampe og fortættes. Tag så et eksempel for hver pil, som ikke står på arket, for eksempel en flødeis i solen eller et par briller, der dugger. Hvilken vej går det, når det bliver koldere?',
  'Spørg: »Bliver det varmere eller koldere?« Find så pilen på tavlen, der går den vej.');
add('3:life-in-a-lake', 'G3-224',
  '»En sø er fuld af liv, også dér, hvor man ikke kan se det. Tænk over, hvor i søen det foregår.«',
  'Tegn en sø på tavlen, skåret over som en lagkage: kanten, overfladen, det åbne vand og bunden. Peg på hvert sted, og spørg, hvad en plante eller et dyr skal kunne for at leve lige dér. Tal om lys, luft og mad. Læs så opgaverne på arket sammen, før alle går i gang.',
  'Gå tilbage til søen på tavlen: »Hvor ville den kunne få luft og mad?« Udeluk først det sted, der helt sikkert er forkert.');
add('3:living-thing-id-card', 'G3-119',
  '»Et identitetskort fortæller det vigtigste om et dyr på meget lidt plads. Oplysningerne finder du i teksten.«',
  'Skriv fire ord på tavlen: gruppe, levested, føde og unger. Tag en hest som eksempel, og udfyld sammen. Vis, at man kun skriver få ord og ikke hele sætninger. Læs så arkets tekst højt én gang, og lad eleverne sætte en streg under de ord, de kan bruge.',
  'Sæt fingeren på det felt, der mangler, og læs teksten igen med kun det spørgsmål i hovedet: »Hvor bor det?« eller »Hvad æder det?«');
add('3:life-in-the-soil', 'G3-121',
  '»Under de visne blade arbejder tusindvis af små dyr. I dag skal du finde ud af, hvem de er, og hvad de gør.«',
  'Fortæl, at man kan kende mange smådyr på benene. Sig navne på forskellige dyr, for eksempel en flue og en hest, og lad klassen vise antallet af ben med fingrene. Spørg så: »Hvad ville der ske, hvis ingen spiste de gamle blade?« Hør tre svar, før arket begynder.',
  'Tæl kun den ene side af dyret, og læg det samme til. Er det en opgave uden dyr, så læs den højt sammen og find det ord, der er vigtigst.');
add('3:forest-food-web', 'G3-713',
  '»Pilen betyder »bliver spist af«. Følg pilene langsomt, for de går på kryds og tværs.«',
  'Skriv kløver, kanin og ørn på tavlen, og sæt pilene sammen. Læs dem højt: »Kløver bliver spist af kaninen.« Vend en pil om med vilje, og læs igen, så klassen kan høre, at det bliver noget vrøvl. Spørg så, hvad der ville ske med de to andre, hvis der ingen kløver var.',
  'Sæt fingeren dér, hvor pilen begynder, og sig: »… bliver spist af …«. Lyder det rigtigt, så er vejen rigtig.');
add('3:camouflage', 'G3-598',
  '»Nogle dyr er næsten usynlige, selv om de sidder lige foran os. Hvorfor er det godt for dem?«',
  'Læg to ting på noget med samme farve og to ting på noget med en helt anden farve, for eksempel hvidt papir på en hvid væg og på en mørk trøje. Hvad ser man først fra bagerste række? Tal om, at både farven, mønstret og det at sidde stille betyder noget. Læs så arkets første opgave sammen.',
  'Spørg: »Hvilken farve har dyret, og hvilken farve har stedet?« Er der tal i opgaven, så læs dem højt ét ad gangen.');
add('3:migration-hibernation-dormancy', 'G3-924',
  '»Vinteren er kold, og der er kun lidt at spise. Dyr har forskellige planer, og dem skal du finde i dag.«',
  'Skriv tre ord på tavlen: flyver væk, sover, er vågen her. Lad klassen vise dem uden lyd: med armene, med hovedet på hænderne og med hænder, der leder efter mad. Sig en stork og en kat, og lad dem vise planen. Forklar så, at dvale er dybere end almindelig søvn, fordi kroppen næsten går i stå.',
  'Spørg: »Kan dyret finde sin mad, når der er frost?« Kan det ikke, må det gøre noget andet end at blive her og være vågent.');
add('3:skeleton-muscles', 'G3-215',
  '»Kroppen har brug for både knogler, led og muskler, når den skal røre sig. Mærk efter på din egen arm undervejs.«',
  'Lad alle bøje og strække den ene arm langsomt, mens den anden hånd ligger på overarmen. Hvor er det hårdt, og hvornår? Skriv knogle, led og muskel på tavlen, og sig med få ord, hvad de hver især er: det hårde, stedet, hvor det bøjer, og det, der trækker. Tal kun om, hvordan en krop virker, ikke om, hvem der er stærk.',
  'Bed eleven om selv at lave bevægelsen. Hvor bøjer det? Hvad bliver hårdt? Find så ordet.');
add('3:lungs-and-breathing', 'G3-023',
  '»Du trækker vejret tusindvis af gange om dagen uden at tænke over det. I dag tænker vi over det.«',
  'Alle lægger en hånd på brystet og en på maven og ånder roligt ind og ud fem gange. Hvad flytter sig? Fortæl, at luften går en bestemt vej, og at kroppen skal bruge noget af den. Læs så arket igennem sammen. Er der en opgave, hvor man skal hoppe eller holde øje med vejret, så lad eleverne selv vælge, om de er med; det er i orden at bruge en andens tal.',
  'Følg luften med en finger på din egen krop, fra næsen og ned. Hvad kommer den til først?');
add('3:way-of-the-food', 'G3-217',
  '»En bid mad er længe undervejs i kroppen. I dag følger vi den fra det første tyg.«',
  'Lad eleverne lægge en finger på læberne, halsen, brystet og maven, mens du fortæller, at maden er i bevægelse hele tiden, også når man sover. Skriv ordene spiserør, mavesæk, tyndtarm og tyktarm på tavlen i en tilfældig orden, og sig dem højt sammen. Hvilket sted på arket skal man begynde?',
  'Lad fingeren følge vejen på din egen mave, og læs ordene på tavlen igen. Hvad ligger lige før, og hvad kommer lige efter?');
add('3:outer-defence', 'G3-086',
  '»Kroppen passer på sig selv hele dagen. Hvordan holder den de små bakterier ude?«',
  'Tegn en borg på tavlen med en mur, en port og vagter. »Hvad er kroppens mur? Hvor er der porte?« Klassen peger på sig selv: øjne, næse, mund. Fortæl, at de fleste bakterier er helt ufarlige, og at en krop er god til sit arbejde. Skal en sætning rettes, så skriv den nye sætning helt ud.',
  'Peg på det sted på dig selv, som opgaven handler om. Er det vådt, tørt, klistret eller tæt? Hvad kan det stoppe?');
add('3:models-sun-earth-moon', 'G3-916',
  '»Solen, Jorden og Månen er alt for store til et klasseværelse, så vi bruger en model. Hvem bevæger sig, og hvem gør ikke?«',
  'Lad en elev være Solen midt på gulvet og en anden Jorden, der drejer sig langsomt rundt. Stop, når ansigtet er vendt mod Solen, og når det er vendt væk: Hvad er det på Jorden? Lad så en tredje være Månen og gå rundt om Jorden. Sæt jer, og læs opgaverne med modellen i hovedet.',
  'Brug to viskelædere som Jord og Sol på bordet, og flyt dem, som opgaven siger. Hvad ser du?');
add('3:why-the-seasons-change', 'G3-082',
  '»Hvorfor er der lyst længe om sommeren og mørkt tidligt om vinteren? Det handler om, hvordan Jorden står.«',
  'Hold en blyant lodret og derefter lidt på skrå. Den skrå er Jordens akse. Gå rundt om en elev, der er Solen, og hold blyanten på skrå samme vej hele tiden. På den ene side peger toppen mod Solen, på den anden side væk. Spørg: »Hvornår får vi mest lys?« Lad en elev prøve det samme bagefter, meget langsomt.',
  'Hold blyanten på skrå ved siden af arket, og spørg: »Peger vores halvdel mod Solen eller væk fra den?«');
add('3:people-in-space-timeline', 'G3-220',
  '»For hundrede år siden havde ingen været i rummet. På kort tid skete der utrolig meget. Læs årstallene godt.«',
  'Tegn en lige streg på tavlen, og skriv 1950 i den ene ende og 2020 i den anden. Hvor er 1980? Hvor er 2000? Lad to elever sætte dem ind. Sig så, at det ældste altid kommer først. Læs overskriften og den første opgave på arket sammen.',
  'Læs årstallet højt, ét ciffer ad gangen, og sammenlign med det næste: Hvilket er mindst? Det skete først.');
add('3:drinking-water', 'G3-067',
  '»Vandet i hanen har været på en lang rejse, og bagefter begynder en ny. Hvad sker der undervejs?«',
  'Tegn en sky øverst og et glas nederst på tavlen. Klassen foreslår, hvad der er imellem, og du tegner det med streger. Skriv ordene grundvand, vandværk og renseanlæg ved siden af, og forklar kun, at det ene sted arbejder med vandet, før vi bruger det, og det andet bagefter. Resten fortæller arket.',
  'Spørg: »Har nogen brugt vandet endnu?« Er svaret nej, er vi i den første halvdel af rejsen.');
add('3:weather-data', 'G3-864',
  '»En vejrforsker skriver tal ned hver dag. Når man ser dem samlet, kan de fortælle noget. I dag er du vejrforsker.«',
  'Tegn et lille diagram på tavlen med to dage, den ene på 5 grader og den anden på 9 grader. Vis, hvordan man finder tallet på siden og går vandret ind. Tegn med vilje en søjle for højt, og lad klassen stoppe dig. En lineal og en farveblyant er gode at have fremme.',
  'Læg en lineal vandret fra tallet i siden og hen til dagen. Hvor den rammer, skal søjlen slutte.');
add('3:water-pollution', 'G3-886',
  '»Alt, hvad vi skyller ud, ender et sted. Tænk på vandet, mens du svarer.«',
  'Spørg: »Hvor løber vandet hen fra vasken i klassen?« Hør tre gæt. Fortæl, at vandet bliver renset, men at noget sætter sig fast i rørene, og andet er svært at få ud igen. Lav to spalter på tavlen: »i vasken« og »et andet sted«, og sæt sæbevand og en gammel sok ind som de første.',
  'Spørg: »Kan det opløses i vand? Er det giftigt? Kan det sætte sig fast?« Er der ét ja til de to sidste, skal det et andet sted hen.');
add('3:climate-is-changing', 'G3-166',
  '»Vejret er det, du ser ud ad vinduet. Klimaet er vejret set over mange år. Hold godt øje med forskellen i dag.«',
  'Sig en sætning ad gangen, og lad klassen række én finger op for vejr og hele hånden for klima: »Det blæser nu.« »I ørkenen regner det sjældent.« Fortæl roligt, at forskere måler, at klimaet bliver varmere, og at mange mennesker arbejder med at gøre noget ved det. Er der tal eller et diagram, så læs overskriften over det først.',
  'Spørg: »Handler det om i dag eller om mange år?« Læs sætningen igen, og led efter ord som nu, i går, altid og som regel.');
add('3:electric-circuit', 'G3-723',
  '»Strøm skal kunne løbe hele vejen rundt og hjem igen. Find ud af, hvornår den kan det.«',
  'Lad fem elever stå på række, hvor den første er batteriet og den tredje er pæren. Send en lap papir rundt fra hånd til hånd og tilbage til batteriet: Pæren lyser. Så lægger en elev hænderne på ryggen. Hvad sker der? Prøv aldrig med stikkontakten; det handler kun om små batterier, og i dag arbejder vi på papir.',
  'Sæt fingeren på batteriet, og følg ledningen. Kan fingeren komme hele vejen rundt uden at løfte sig? Spørg så, hvad tingen på vejen er lavet af.');
add('3:energy-sources', 'G3-725',
  '»Når du tænder en lampe, kommer energien et sted fra. Nogle kilder slipper op, og andre bliver ved.«',
  'Skriv »slipper op« og »bliver ved« på tavlen. Forklar det med en pose, man tager af, til den er tom, og med en bæk, der bliver ved at løbe. Lad klassen sætte brænde ind: Hvad mener I, og hvorfor er det svært? Er der tal på arket, så se efter, hvad de tæller, før I regner.',
  'Spørg: »Er der mere i morgen, selv om vi bruger af det i dag?« Tænk så på posen og bækken.');
add('3:energy-chains', 'G3-089',
  '»Energi bliver ikke væk, men den skifter form. Følg den fra den ene til den næste.«',
  'Lad fire elever sende et klap videre på en række. Den første begynder, de andre venter, til det når dem. Giv dem så navne, for eksempel sol, gulerod, hest og vogn, og sig kæden højt. Hvad sker der, hvis nummer to mangler? Forklar, at en pil på arket betyder »giver energi til«.',
  'Find det, der sætter det hele i gang. Spørg så for hvert led: »Hvem får energien nu?«');
add('3:magnet-poles', 'G3-722',
  '»En magnet har to ender, og de er ikke ens. Hvad sker der, når to magneter møder hinanden?«',
  'Skriv N og S på to sedler, og lad en elev holde dem ud til hver side. En anden elev gør det samme. Når de nærmer sig hinanden, siger klassen »træk« eller »skub«, og eleverne går tættere på eller længere væk. Skriv ikke reglen op; lad klassen sige den med egne ord, når I har prøvet alle fire måder.',
  'Sæt en ring om de to ender, der vender mod hinanden, og se bort fra resten. Er de ens eller forskellige?');
add('3:controlled-by-a-program', 'G3-222',
  '»Mange ting gør noget af sig selv, fordi et menneske har skrevet et program. Programmet siger tit: Hvis …, så …«',
  'Leg et program: »Hvis jeg løfter bogen, så rejser I jer. Hvis jeg lægger den, så sidder I ned.« Gør det nogle gange, og løft så noget helt andet. Skete der noget? Et program gør kun det, der står. Lad en elev finde på en regel mere, og prøv den. Læs så opgaverne.',
  'Spørg: »Skal tingen mærke noget eller følge trin helt af sig selv?« Skal der kun en hånd til, er der nok ikke noget program.');
add('3:input-processing-output', 'G3-209',
  '»Noget går ind, noget sker, og noget kommer ud. Sådan kan man beskrive næsten alle maskiner.«',
  'Tegn tre kasser på tavlen: ind, behandling og ud. Tag en blyantspidser: Hvad går ind, hvad sker der inde i den, og hvad kommer ud? Lad klassen sige det med de tre ord. Tag så en symaskine, og byt om på kasserne med vilje. Skal der regnes med penge på arket, så skriv regnestykket ved siden af.',
  'Peg på de tre kasser, og spørg: »Er det, før maskinen arbejder, mens den arbejder, eller når den er færdig?«');
add('3:mass-production-and-resources', 'G3-202',
  '»En T-shirt har rejst langt, før den ligger i butikken. Mange mennesker har arbejdet med den.«',
  'Hold et stykke stof eller et ærme op. »Hvad var det her, før det blev til stof?« Gå baglæns med klassen, så langt I kan, uden at skrive svaret op. Fortæl, at det koster både vand, brændstof og arbejde at lave tøj. Ingen skal sige noget om sit eget tøj, og hvad det har kostet.',
  'Spørg: »Hvad skal være færdigt, før det her kan ske?« Det trin må komme før.');
add('3:weigh-food-waste', 'G3-227',
  '»På arket har nogen vejet mad, der blev smidt ud. Tallene er et eksempel, og du skal finde ud af, hvad de fortæller.«',
  'Fortæl, at madspild er mad, som nogen kunne have spist. Skriv 300 gram og 120 gram på tavlen, og find forskellen sammen. Vis, at man skriver gram efter tallet. Er der et diagram, så find ud af, hvor meget der er fra streg til streg. Ingen skal fortælle om sin egen madpakke.',
  'Skriv de to tal under hinanden, det største øverst. Er det, der spørges om, i alt eller hvor meget mindre?');
add('3:map-scale', 'G3-729',
  '»Et kort er en tegning set oppefra, og alt er gjort mindre lige meget. Så kan man måle på det.«',
  'Tegn dit eget bord oppefra på tavlen. Er det til at kende? Skriv så: 1 rude på kortet er 1 meter. Hvor lang er en væg på fem ruder? Hvor lang ville den være, hvis hver rude var 2 meter? Lad klassen regne højt. Læs så, hvad der står om målet på arket, før nogen måler.',
  'Find først den linje, der fortæller, hvad ét stykke på kortet svarer til. Tæl så stykkerne ét ad gangen.');
add('3:landscape-types-of-sweden', 'G3-042',
  '»Danmark er lille, men landskaberne er meget forskellige. Hvad er lavet af vind, vand og is, og hvad har mennesker lavet?«',
  'Skriv klit, klint, hede, fjord og marsk på tavlen. Lad klassen vise dem med hænderne: Hvad er højt, hvad er lavt, og hvor er der vand? Hvilke af ordene ligner hinanden så meget, at man let bytter dem om? Sæt en streg under det bogstav, der gør forskellen.',
  'Find ét ord i teksten, der kun passer til et af landskaberne, for eksempel vand, sand eller fladt.');
add('3:where-people-live-sweden', 'G3-240',
  '»Hvorfor ligger byerne lige dér, hvor de ligger? I dag bruger vi kort og tal til at finde ud af det.«',
  'Tegn en kyst, en å og en stor skov på tavlen. »Her kommer de første familier. Hvor bygger de?« Hør fire forslag, og bed om en grund til hvert. Skriv grundene op som korte ord. Find så nord på arkets kort, hvis der er et, eller læs tabellens overskrift.',
  'Se på grundene på tavlen, og spørg, hvilken af dem der passer til netop den by eller det sted.');
add('3:dutch-provinces', 'G3-071',
  '»Danmark er delt i regioner og kommuner, og de har hver deres opgaver. Hvem gør hvad?«',
  'Skriv kommune og region på tavlen, og tegn mange små kasser inde i én stor. Fortæl, at en region er stor og har få, store opgaver, og at en kommune er mindre og tæt på dem, der bor der. Lad klassen gætte, hvem der ordner en vej med huller. Find skolens eget område på et kort, hvis der hænger et i klassen.',
  'Spørg: »Er det noget i den nære by eller noget meget stort, som flere byer er fælles om?«');
add('3:continents-oceans', 'G3-396',
  '»Verden har store stykker land og store have. Find dem på kortet, og brug navnene.«',
  'Peg op, ned, til højre og til venstre, og lad klassen sige verdenshjørnet. Skriv så navnene på to verdensdele, I kender godt, og et hav på tavlen, og læs dem højt i kor. Vis med en finger i luften, hvordan man kan sejle udenom i stedet for at gå over land. Er navnene svære at stave, må de skrives af fra arket.',
  'Begynd med Europa, og gå derfra: mod nord, syd, øst eller vest. Hvad kommer fingeren til?');
add('3:graph-a-growing-plant', 'G3-127',
  '»En bønne er målt hver uge. Tallene fortæller en historie om, hvordan den har vokset.«',
  'Skriv tre tal på tavlen: 1 cm, 5 cm og 6 cm. »Hvornår voksede denne plante mest?« Lad klassen finde forskellen mellem tallene og ikke bare det største tal. Tegn tre søjler, og sæt én for lavt med vilje. En lineal og en farveblyant ligger klar.',
  'Skriv de to uger under hinanden, og træk fra. Skal du tegne en søjle, så begynd nede ved nul, og stop ved tallet.');
add('3:potato', 'G3-869',
  '»De fleste ved, hvordan en kartoffel ser ud på tallerkenen. Men hvordan vokser den?«',
  'Tegn en vandret streg på tavlen: over den er luft, under den er jord. Klassen siger, hvad der hører til over stregen på en plante, og hvad der hører til under. Vent med at afgøre, hvor selve kartoflen skal være; det ser I på, når arket er løst. Skriv ordene knold og læggekartoffel, og sig dem sammen, før arket begynder.',
  'Spørg: »Er vi om foråret, sommeren eller efteråret?« Læg så sætningerne i den orden, årstiderne kommer.');
add('3:life-cycles-compare', 'G3-393',
  '»Nogle dyr ser helt anderledes ud som unger end som voksne. I dag følger du dem hele vejen rundt.«',
  'Tegn en cirkel med fire prikker på tavlen. Skriv lam, får og nyt lam som et eksempel, der er let, og vis, at cirklen begynder forfra. Spørg: »Hvilke dyr skifter form undervejs?« Skriv svarene uden at rette dem. Når arket er færdigt, ser I på dem igen.',
  'Find det allerførste, livet begynder med. Spørg så: »Hvad kan det blive til?«, og gå ét trin ad gangen.');
add('3:grain-to-bread', 'G3-716',
  '»Et rugbrød har været mange steder, før det bliver skåret i skiver. Hvem har haft det i hænderne?«',
  'Lad klassen vise fem arbejder med hænderne uden ord: så, høste, male, ælte og skære. Du siger dem i en forkert orden. Hvem kan rette dem? Skriv ikke rækken op. Fortæl kun, at et arbejde altid gør det næste muligt, og at opgaverne på arket spørger om netop det.',
  'Tag to af trinene, og spørg: »Kan det ene ske, før det andet er færdigt?« Så ved du, hvad der er først.');
add('3:wadden-sea-tides', 'G3-066',
  '»Ved Vadehavet går vandet langt ud og kommer igen, dag efter dag. Hvad betyder det for dyr og mennesker?«',
  'Lad klassens hænder være havet: Ved ebbe trækker de sig langsomt ind mod kroppen, ved flod breder de sig ud over bordet. Skriv ordene ebbe og flod på tavlen. Er der klokkeslæt på arket, så tegn et ur og øv en halv time før og en halv time efter. Fortæl, at man kun går ud dér med en voksen, der kender tiderne.',
  'Lav bevægelsen igen, og spørg: »Er vandet på vej ud eller på vej ind?« Klokkeslættene bliver lettere, når de står på en linje.');
add('3:life-by-the-sea', 'G3-225',
  '»Havet omkring Danmark er fuldt af liv. Nogle bor tæt på kysten, andre langt ude. Hvem lever af hvem?«',
  'Tegn havet på tavlen med en strand i den ene side og dybt vand i den anden. Spørg, hvor bølgerne slår hårdest, og hvor der er mørkt. Hvad skal et dyr kunne på de to steder? Læs så arket sammen, og sæt en streg under navne, som nogen ikke kender; dem finder I ud af i fællesskab.',
  'Læs dyrets navn og sætningen højt efter hinanden. Er der et ord om ben, arme, gæller eller skal, der kan hjælpe?');
add('3:fossils', 'G3-600',
  '»En forstening er et spor af noget, der levede for meget længe siden. Hvordan kan et dyr blive til sten?«',
  'Tryk en finger ned i et viskelæder eller i håndfladen, og se, hvordan mærket bliver stående et øjeblik. Fortæl, at et mærke i mudder kan blive gemt, hvis der lægger sig nyt mudder over det, og der går lang tid. Lad tre elever sige, hvad de helst selv ville finde. Læs så første opgave sammen.',
  'Spørg: »Hvad kunne have lavet sådan et spor?« Kig på formen, antallet og stedet, hvor det blev fundet.');
add('3:species-that-came-back', 'G3-022',
  '»Nogle dyr har været helt væk fra Danmark og er kommet tilbage. Læs, hvordan det gik til.«',
  'Skriv »væk« og »tilbage« på tavlen. »Hvad kan få et dyr til at forsvinde fra et land?« Skriv klassens forslag under det første ord. Læs så arkets tekst højt, mens eleverne følger med, og bed dem om at løfte en finger, når de hører noget, der hører til under det andet.',
  'Find det sted i teksten, hvor dyrets navn står, og læs sætningen før og sætningen efter. Der ligger svaret tit.');
add('3:wolf-and-dog', 'G3-928',
  '»Hunden og ulven er i familie, men de lever helt forskelligt. Hvad er ens, og hvad er ikke?«',
  'Tegn to ringe, der går ind over hinanden, på tavlen: »kun den ene«, »begge« og »kun den anden«. Prøv med en ko og en hest, så alle forstår midten. Fortæl, at folk er uenige om ulven, og at begge parter har grunde, det er værd at høre. Ingen behøver at sige, om de er bange for hunde.',
  'Spørg: »Er det noget, man kan undersøge, eller noget, nogen synes?« Og for dyrene: »Passer det også på den anden?«');
add('3:animal-welfare', 'G3-085',
  '»Et dyr kan ikke sige, hvad det mangler. Derfor skal mennesker kunne se det. Hvad har dyret på arket brug for?«',
  'Skriv fire ord på tavlen: mad, plads, selskab og noget at lave. Tag en ged som eksempel, og lad klassen sige én ting til hvert ord. Fortæl, at der er love om, hvordan man skal behandle dyr. Tal om dyrene på arket; ingen skal fortælle om sit eget kæledyr, hvis de ikke har lyst.',
  'Gå de fire ord på tavlen igennem ét ad gangen: »Har dyret det her?« Mangler der ét, så er det dér, du skal skrive.');
// --- historie og samfund
add('3:primary-secondary', 'G3-735',
  '»Historikere leder efter spor. Nogle spor er ting, og andre er noget, nogen har fortalt. Hvilke er hvad?«',
  'Hold en gammel bog eller en slidt ting op. »Hvad kan den fortælle uden at sige et ord?« Fortæl så en kort historie om tingen, som du finder på. Hvad ved vi nu, og hvad er vi nødt til at tro på? Skriv levn og beretning på tavlen, og lad klassen sige, hvad der var hvad.',
  'Spørg: »Er det en ting, der er blevet tilbage, eller er det nogen, der fortæller?«');
add('3:timeline-decades', 'G3-733',
  '»Tid kan måles i år, i årtier og i århundreder. I dag øver du dig i at finde rundt i årstal.«',
  'Skriv 1950, 1960 og 1970 på tavlen, og læs dem i kor. Hvor mange år er der fra den ene til den næste? Skriv så et årstal, klassen vælger, og sæt en streg under de to første cifre. »Hvad kalder vi det århundrede?« Husk, at man på dansk siger 1900-tallet om alle år, der begynder med 19.',
  'Sæt en streg under de to første cifre i årstallet. Skal du finde afstanden, så hop i tiere fra det første tal til det andet.');
add('3:museum-and-archive', 'G3-417',
  '»Hvor går man hen, hvis man vil vide noget om fortiden? Det kommer an på, hvad man leder efter.«',
  'Fortæl, at et museum mest gemmer ting, og at et arkiv mest gemmer papirer og billeder. Hold en saks op, og bagefter et brev eller en seddel: »Hvor ville den bo om hundrede år?« Lad tre elever nævne noget fra klassen. Skriv ordene montre og genstand på tavlen, og forklar dem.',
  'Spørg: »Skal man kunne se på den eller læse i den?«');
add('3:timeline-thousands-of-years', 'G3-232',
  '»På denne tidslinje går der tusinder af år på et lille stykke papir. Læs den fra venstre mod højre.«',
  'Tegn en lang streg på tavlen, og sæt et mærke midt på. Skriv år 1 ved mærket, f.Kr. til venstre og e.Kr. til højre. Skriv 500 på begge sider, og spørg, hvad der er længst tilbage. Prøv igen med 2000 f.Kr. og 1000 f.Kr.; dér er det omvendt af, hvad man tror. Skoletiden i dag er kun en lille prik yderst.',
  'Er det før eller efter mærket midt på? Før mærket er det største tal ældst.');
add('3:cycling-signs-and-rules', 'G3-214',
  '»En tavle siger noget helt uden ord. Tænk over formen og farven, før du svarer.«',
  'Tegn en cirkel, en trekant med spidsen op og en firkant på tavlen, og fortæl, at formen allerede fortæller, hvad slags besked det er. Lad så hele klassen sidde på usynlige cykler og give tegn, når du siger en retning. Tegnet skal komme, før man drejer, så sig retningen i god tid.',
  'Dæk tavlens billede med en finger, og se kun på formen og kanten. Skal man noget, må man ikke, eller skal man passe på?');
add('3:anticipate-traffic-dangers', 'G3-732',
  '»En god cyklist ser det, før det sker. I dag øver vi det siddende.«',
  'Sæt dig forrest, og se lige frem. »Hvem kan jeg ikke se?« Lad eleverne række hånden op, når de er i den blinde vinkel. Fortæl, at en chauffør har spejle, men at der stadig er steder, han ikke kan se. Når I læser arket, så spørg ved hver opgave: »Hvad kunne der ske om lidt?«',
  'Peg på det sted, hvor cyklisten er, og på det, der bevæger sig. Hvor mødes de? Hvad er det roligste, man kan gøre?');
add('3:ice-melts-first-people-north', 'G3-231',
  '»Engang var her kun is. Hvordan blev det til et land, hvor mennesker kunne leve?«',
  'Fortæl det med hænderne: Isen er tung og høj, så synker den, og vandet løber væk. »Hvad skal der være, før en jæger kan bo her?« Klassen siger tre ting, og I taler om, hvad der må komme først. Læs så arket højt, og læg mærke til ord som først, så og derefter.',
  'Spørg ved hver sætning: »Kan det ske, mens der stadig er is overalt?« Kan det ikke, må det vente.');
add('3:stone-age', 'G3-734',
  '»Tænk dig en dag uden butikker, strøm og metal. Hvad skulle man kunne for at klare sig?«',
  'Skriv »før og nu« på tavlen. »I dag bruger vi en saks. Hvad kunne man bruge, hvis der ikke fandtes jern?« Lad klassen finde en erstatning for to ting mere: en gryde og en rygsæk. Tal om, hvad man kan få fra et dyr, et træ og en sten. Så er alle klar til arket.',
  'Læs teksten igen, og led efter ord om tid: morgen, midt på dagen, mørkt. Spørger opgaven om en ting, så tænk over, hvad den er lavet af.');
add('3:kitchen-midden-ertebolle', 'G3-229',
  '»En stor bunke gammelt affald kan fortælle mere end en bog. Hvad kan man læse i den?«',
  'Vend i tankerne klassens papirkurv om. »Hvad kunne en fremmed finde ud af om os?« Skriv tre svar. Hvad kunne han aldrig finde ud af? Fortæl, at arkæologer graver langsomt, lag for lag, og at det nederste blev lagt der først. Læs så arket sammen, og find det sted, hvor lagene er vist eller nævnt.',
  'Hold fast i fundet, og spørg: »Hvem brugte det, og til hvad?« Spørg også, om man kan se det eller kun gætter.');
add('3:first-farmers', 'G3-131',
  '»Da folk begyndte at dyrke jorden, blev næsten alt forandret. Hvad blev anderledes?«',
  'Del tavlen i to: jæger og bonde. Læg mærke til, hvad de hver især skal gøre på en regnfuld dag, når de er sultne. Lad klassen fortælle, og skriv ét ord ved hver. Hvem kan bo det samme sted hele året? Hvem kan rejse, når han vil? Mere behøver I ikke skrive, før arket er færdigt.',
  'Spørg: »Skal man blive på det samme sted for at gøre det?« Så passer det nok til bonden.');
add('3:megalith-graves', 'G3-032',
  '»For over fem tusind år siden flyttede mennesker kæmpestore sten uden maskiner. Hvorfor og hvordan?«',
  'Læg en tung bog på bordet, og skub den med en finger. Læg så tre runde blyanter under, og skub igen. »Hvad blev lettere?« Forklar, at gravene var for de døde, og at mange hjalp med at bygge dem. Læs overskriften på arket, og find de to slags grave, der er nævnt.',
  'Skal du skrive en rækkefølge, så spørg: »Hvad skal være færdigt, før det her kan ske?« Skal du skille de to slags grave ad, så led efter ord om størrelsen og gangen.');
add('3:sun-chariot-and-egtved-girl', 'G3-199',
  '»To berømte fund fra bronzealderen kan fortælle, hvordan folk levede, og hvad de måske tænkte om solen.«',
  'Fortæl, at det ene fund er en figur og det andet en grav, og at de begge blev fundet af folk, der ikke ledte efter dem. »Hvad er heldigt ved det?« Skriv ordet måske på tavlen. Når ingen har skrevet noget ned, må historikere tit sige måske. Læs så teksten på arket to gange, den ene gang højt.',
  'Sæt en streg under navnet på fundet, hver gang det står i teksten. Så kan du se, hvilke oplysninger der hører til hvilket.');
add('3:ribe-market-viking-age', 'G3-198',
  '»Velkommen til Danmarks ældste by. På markedet kan man høre, se og købe meget, men ikke alt det, vi kender i dag.«',
  'Luk øjnene et øjeblik, og lad klassen lave lydene på et marked: en hammer, en hest, en, der råber priser. Skriv så »fandtes« og »fandtes ikke« på tavlen, og sæt en banan og en sko ind sammen. Er der ord på arket, som ingen kender, så skriv dem på tavlen, og find ud af dem sammen, før I går i gang.',
  'Spørg: »Kunne man lave det med hænderne i vikingetiden? Kunne det komme hertil med skib?«');
add('3:runes-younger-futhark', 'G3-234',
  '»Vikingerne havde kun seksten tegn. I dag læser og skriver du med dem.«',
  'Vis på arket, hvor nøglen til runerne er. Tag navnet Ib som eksempel, og find de to tegn sammen. Skriv dem på tavlen med lige streger. Forklar, at ét tegn må klare flere lyde, og at ordene derfor kan se lidt sjove ud. Så må man sige dem højt og gætte.',
  'Tag én rune ad gangen: Find den i nøglen, skriv bogstavet, og gå videre. Læs til sidst det hele højt.');
add('3:vikings-journeys-and-myths', 'G3-235',
  '»Vi tror, vi ved alt om vikinger. Men hvad er fundet i jorden, og hvad har nogen fundet på senere?«',
  'Bed klassen om tre ting, de forbinder med vikinger, og skriv dem på tavlen. Sæt et spørgsmålstegn ved dem alle. Fortæl, at mange billeder af vikinger er tegnet tusind år efter, og at de fleste i vikingetiden slet ikke var på togt. Når arket er færdigt, ser I på de tre ting igen.',
  'Spørg: »Hvordan kan nogen vide det?« Er det fundet, er det fortalt, eller er det noget, man bare tror?');
add('3:norse-and-greek-gods', 'G3-236',
  '»De gamle fortællinger om guderne blev fortalt i mange hundrede år. Lær personerne at kende.«',
  'Fortæl, at det er gamle fortællinger, som folk i Norden kendte, og at de er gode at kende, fordi vi stadig møder navnene. Skriv torsdag på tavlen, og sæt en streg under begyndelsen. »Hvem kan I høre?« Læs navnene på arket højt i kor, så alle kan sige dem.',
  'Læs om én person ad gangen, og sæt en streg under den ting eller det dyr, der hører til. Resten finder man bagefter.');
add('3:jelling-stones', 'G3-242',
  '»To sten i Jelling har stået der i over tusind år, og på en af dem står Danmarks navn. Hvad fortæller de?«',
  'Læs et par linjer fra arket meget langsomt og højtideligt, som om de lige var hugget i sten. »Hvem taler her, og hvem taler han om?« Skriv navnene Gorm, Thyra og Harald på tavlen, og sig dem sammen. Tænk så over, at den, der betaler for en sten, også bestemmer, hvad der står.',
  'Find navnet i teksten, og læs hele den linje, det står i. Hvem har ladet stenen rejse, og for hvem?');
add('3:then-and-now', 'G3-626',
  '»For omkring hundrede år siden var der også børn, skole og leg. Men hverdagen var anderledes.«',
  'Sig fem ting: tænde lys, vaske op, høre musik, sende en besked, komme i skole. For hver af dem viser halvdelen af klassen med hænderne, hvordan man gør i dag, og den anden halvdel, hvordan man måske gjorde dengang. Tal kun om »mange« og »nogle«; ingen skal fortælle, hvordan det er hjemme hos dem selv.',
  'Spørg: »Skal der strøm til, og havde alle det dengang?« Det skiller tit før og nu.');
add('3:school-act-1814', 'G3-194',
  '»I 1814 fik Danmark en lov om, at alle børn skulle lære noget. Hvad stod der i den?«',
  'Lad klassen rejse sig og sige goddag i kor, som man gjorde engang. Sæt jer, og tæl, hvor mange år der er gået siden 1814; brug tavlen. Læs så det højt, der står på arket om loven, og lad eleverne sætte et lille mærke ved hver ting, den siger. Det, der ikke står, er heller ikke med i loven.',
  'Gå tilbage til det, der står om loven, og sæt fingeren på det sted, der handler om spørgsmålet. Står det der, eller er det noget, vi gætter?');
add('3:child-labour-law', 'G3-079',
  '»For 150 år siden arbejdede mange børn i fabrikker. En lov lavede om på noget af det, men ikke på det hele.«',
  'Tegn et ur på tavlen, og sæt viserne på kl. 6. Tæl timerne frem, til seks timer er gået. Hvad er klokken så, og hvad er der tilbage af dagen? Fortæl, at børn i Danmark i dag går i skole i stedet. Er der brøker som en halv time på arket, så øv det på uret.',
  'Find to ting i opgaven: Hvor gammelt er barnet, og hvad laver det? Sammenlign så med det, loven siger på arket.');
add('3:washboard-to-machine', 'G3-426',
  '»En vaskedag varede engang fra morgen til aften. Hvad var der at lave, og hvad ændrede maskinen?«',
  'Lad klassen gnubbe et usynligt stykke tøj mod et usynligt vaskebræt i fælles takt. Hold ved i et minut. »Hvordan føles armene?« Tænk så på en hel kurv. Er der timer på arket, så skriv tallene under hinanden på tavlen, før I regner.',
  'Tænk på tøjet: Er det tørt, vådt, fuldt af sæbe eller rent? Så ved du, hvor på dagen du er.');
add('3:inventions', 'G3-736',
  '»Alt i dette lokale er opfundet af nogen. Hvad gjorde man, før det fandtes?«',
  'Peg på uret, døren og blyanten. »Hvad brugte man før?« Der må gerne være flere svar. Skriv så to årstal på tavlen, og lad klassen regne ud, hvor mange år der er imellem. Forklar, at en opfindelse kan være lavet længe før, alle fik den.',
  'Tænk på, hvad tingen hjælper med. Hvordan kunne man klare netop det uden strøm eller maskine?');
add('3:emigration-to-america', 'G3-041',
  '»For over hundrede år siden rejste mange danskere til Amerika for at blive boende. Hvorfor gjorde de det?«',
  'Tegn to kyster på tavlen med et stort hav imellem. »Hvad skal man have mod til, når man ikke ved, om man kommer hjem igen?« Hør tre svar. Fortæl, at rejsen begyndte med skib og sluttede med tog eller vogn. Tal om menneskene på arket, ikke om, hvem i klassen der selv er flyttet.',
  'Læs igen, og spørg: »Er det noget, der sker før rejsen, på havet eller i det nye land?«');
add('3:pictures-then-and-now', 'G3-010',
  '»Et billede kan fortælle, hvordan et sted så ud. Kig længe, og sig kun det, du kan se.«',
  'Lad klassen se på arkets billeder i et halvt minut uden at sige noget. Vend så arket om. »Hvad kan I huske?« Skriv fem ting på tavlen, og vend arket igen. Tal om, hvad man ser, og hvad man kun tror. Et billede viser ikke lyde, lugte og det, der er uden for kanten.',
  'Flyt fingeren langsomt fra venstre mod højre hen over billedet, og stop ved hver ting. Kan du finde den på det andet billede?');
add('3:what-our-place-remembers', 'G3-201',
  '»Gader og sten husker noget for os. Navnet fortæller, hvad der var, eller hvem man ville huske.«',
  'Skriv Skovvej og Kirkestræde på tavlen. »Hvad har der ligget her?« Lad klassen finde på tre gadenavne, der kunne passe til skolen, og sige, hvad en fremmed ville gætte ud fra dem. Forklar, at en mindesten er sat op, for at noget ikke bliver glemt. Så læser I arket.',
  'Del navnet i to ord, og se på det første. Er det en ting, et menneske, et arbejde eller et sted?');
add('3:jobs-for-everyone', 'G3-429',
  '»Hvem kan blive hvad? I dag handler det om, hvad folk laver, og hvad de skal være gode til.«',
  'Vis et arbejde med hænderne, for eksempel en, der klipper en hæk, og lad klassen gætte. Skriv så en gartner på tavlen: »Hvad skal man kunne?« Skriv tre ting. Står der, at man skal være mand eller kvinde? Nej. Hold fast i det, når I læser arket. Ingen skal fortælle, hvad deres forældre laver.',
  'Læs, hvad personen gør, og ikke, hvad personen hedder. Hvilket arbejde passer det til?');
add('3:craft-to-factory', 'G3-427',
  '»Der er langt fra en plante til en trøje. Hvordan foregik det før, og hvordan foregår det nu?«',
  'Tag fat i et ærme eller en klud, og se tæt på den: Man kan se tråde. »Hvordan er de kommet til at hænge sammen?« Fortæl, at én person engang lavede det meste selv, og at mange i dag gør hver sin lille del. Læs så arket sammen. Ingen skal sige, hvor deres tøj er fra.',
  'Spørg: »Hvad skal man have i hånden, før man kan gøre det her?« Så ved du, hvad der kom lige før.');
add('3:budget', 'G3-894',
  '»Et budget er en plan for penge. Du skal holde styr på det, der kommer ind, og det, der går ud.«',
  'Skriv et plus og et minus på tavlen. Fortæl om Sofus, som får 40 kr. for at vande blomster og køber en blok til 15 kr. Hvor skal tallene stå, og hvad er der tilbage? Regn det sammen. Personerne på arket er fundet på; ingen skal fortælle om sine egne penge.',
  'Spørg: »Bliver der flere eller færre penge i pungen?« Skriv plus eller minus ved tallet, før du regner.');
add('3:sustainable-shopping', 'G3-901',
  '»Tænk, før du køber. Tit findes der en anden vej.«',
  'Skriv fire ord på tavlen: låne, bytte, lave i stand og købe. Sig: »Jeg skal bruge en stige i en time.« Hvilket ord passer? Prøv med en cykel, der er punkteret. Tal om tingene og ikke om, hvad nogen i klassen har eller mangler.',
  'Tag de fire ord på tavlen, og prøv dem ét for ét. Hvilket af dem løser sagen uden at købe nyt?');
add('3:constitution-1849', 'G3-243',
  '»En grundlov er den lov, alle andre love skal passe til. Danmark fik sin i 1849, men ikke alle måtte være med.«',
  'Lav en afstemning om, hvorvidt I skal begynde med at læse højt eller stille. Først må kun de to forreste rækker stemme. »Hvordan er det for resten?« Stem så igen med alle. Fortæl, at man i 1849 begyndte med, at nogle måtte stemme, og at det tog mange år, før det blev for alle.',
  'Læs i teksten, hvem der måtte, og hvem der ikke måtte. Sammenlign så med den person, opgaven handler om.');
add('3:riksdag-government-king', 'G3-037',
  '»Hvem laver lovene, hvem leder landet, og hvad gør kongen? De tre har hver deres opgave.«',
  'Skriv Folketinget, regeringen og kongen på tavlen, og lad tre elever stille sig foran hvert sit ord. Læs en sætning: »Jeg er blevet valgt.« Hvem af dem kan sige det? Lad klassen svare ved at pege. Tag to sætninger mere, som du selv finder på, og gå så til arket.',
  'Find ordene valgt, minister og konge på arket, og brug dem som ledetråde. Hvem af de tre taler sætningen om?');
add('3:mayor-and-council', 'G3-415',
  '»Byrådet bestemmer noget, men ikke alt. Hvad kan man skrive til dem om?«',
  'Skriv »hele landet« og »vores kommune« på tavlen. En lov om alle biler i Danmark, hvor hører den til? En bænk i parken? Lad klassen pege. Fortæl, at alle, også børn, må skrive til byrådet, og at et godt brev siger, hvad man ønsker, og hvorfor.',
  'Spørg: »Handler det kun om byen her eller om hele landet?« Kun det første er byrådets sag.');
add('3:ways-to-decide', 'G3-709',
  '»Når mange skal bestemme, kan man stemme. Så skal der tælles rigtigt, og alle skal kunne stole på det.«',
  'Sæt syv streger på tavlen, så den femte ligger på tværs, og tæl dem højt sammen. »Hvorfor lægger man den femte på skrå?« Stem så om noget småt, for eksempel om arket skal løses med blyant eller kuglepen, og lad en elev sætte stregerne. Er der flest til det ene, har det flertal.',
  'Tæl bundterne med fem først og så de streger, der er tilbage. Skal du sammenligne, så træk det mindste tal fra det største.');
const FROM_K = 'K-285 K-296 K-396 K-398 K-399 K-401 K-402 K-405 K-413'.split(' ');
const elev = (s) => s.replace(/før det tager blyanten/g, 'før blyanten kommer i brug').replace(/\bEt barn\b/g, 'En elev').replace(/\bet barn\b/g, 'en elev').replace(/\bBarnet\b/g, 'Eleven').replace(/\bbarnet\b/g, 'eleven').replace(/\bBørnene\b/g, 'Eleverne').replace(/\bbørnene\b/g, 'eleverne').replace(/\b(to|tre|fire|fem|seks|syv|par) børn\b/g, '$1 elever');
const textOfK = (t) => { for (const f of ['da-litk-weeks.js', 'da-mathk-weeks.js', 'da-worldk-weeks.js', 'da-lit1-weeks.js', 'da-math1-weeks.js', 'da-world1-weeks.js', 'da-lit2-weeks.js', 'da-math2-weeks.js', 'da-world2-weeks.js']) { if (!require('fs').existsSync(require('path').join(__dirname, f))) continue; const m = require('./' + f); if (m.T && m.T[t]) return m.T[t];
  for (const [p, x] of Object.entries(m.points)) if (x.byType && x.byType[t]) return [p, x.byType[t]]; } return null; };
const ELEV = {};
for (const t of FROM_K) { const k = textOfK(t); if (!k) { console.log('da-world3-weeks: no text for ' + t); continue; } ELEV[t] = [k[0], Object.fromEntries(Object.entries(k[1]).map(([n, v]) => [n, elev(v)]))]; }
/** my packs that hand out a type: read from the plan of the weeks (defs/da.json), which build-da-weeks.js writes first */
const fs = require('fs'), path = require('path');
const DEFS = () => { const f = path.join(__dirname, '../../../frontend/content/sub-plans/defs/da.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).packs : []; };
const packs = (type) => DEFS().filter((p) => String(p.grade) === '3' && (p.subject === 'science' || p.subject === 'social') && p.blocks.some((b) => b.type === type)).map((p) => p.id);
/** a type another file of the school years owns stays there; the files of 0. klasse give way to every file that names a type */
const KLASSE0 = /^da-(lit|math|world)k-weeks/, MINE = path.basename(__filename);
const school = fs.readdirSync(__dirname).filter((f) => /^da-.*-weeks\.js$/.test(f) && f !== MINE && !KLASSE0.test(f)).map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8'));
const points = {};
for (const [type, [point, text]] of Object.entries(T)) { const P = (points[point] = points[point] || {}), mine = packs(type), owned = school.some((s) => s.includes("'" + type + "'"));
  if (!mine.length) continue;
  if (!owned) (P.byType = P.byType || {})[type] = text; else for (const p of mine) (P.byPack = P.byPack || {})[p] = text; }
for (const [type, [point, text]] of Object.entries(ELEV)) if (!T[type]) for (const p of packs(type)) ((points[point] = points[point] || {}).byPack = points[point].byPack || {})[p] = text;
/** a sheet of 1. or 2. klasse that its own school year does not hand out (so its file gives no text for it, only the T entry), but my packs do */
const mods = fs.readdirSync(__dirname).filter((f) => /^da-.*-weeks\.js$/.test(f) && f !== MINE).map((f) => require('./' + f));
for (const t of new Set(DEFS().filter((p) => String(p.grade) === '3' && (p.subject === 'science' || p.subject === 'social')).flatMap((p) => p.blocks.map((b) => b.type)))) {
  if (!t || T[t] || ELEV[t] || mods.some((m) => Object.values(m.points || {}).some((x) => x.byType && x.byType[t]))) continue;
  const k = mods.map((m) => m.T && m.T[t]).find(Boolean); if (k) ((points[k[0]] = points[k[0]] || {}).byType = points[k[0]].byType || {})[t] = k[1]; }
for (const p of Object.keys(points)) if (!Object.keys(points[p]).length) delete points[p];
module.exports = { loc: 'da', points };
Object.defineProperty(module.exports, 'T', { value: T, enumerable: false });

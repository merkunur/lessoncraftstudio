'use strict';
/** Lærernoter, natur/teknologi i 1. klasse, forløb 1-3: efterår, krop, himmel (Daily Teaching System, 2026-12-29). Skrevet på dansk med arkene ved siden af. */
const GIFT = 'Har et barn smagt på en svamp, så ring straks til Giftlinjen 82 12 12 12, som er åben hele døgnet. Er barnet meget dårligt, så ring 112. Gem svampen eller resten af den.';
const SOL = 'Man må aldrig kigge direkte på solen, heller ikke med solbriller.';
const KROP = 'Har et barn en krop, der bevæger sig anderledes, så tal om, hvad hvert led gør, og ikke om det, der mangler.';
module.exports = {
  loc: 'da',
  points: {
    // ---------- 1. Efterår: træer, blade og svampe (skoleuge 1-8) ----------
    '1:i-wonder-i-find-out': {
      title: 'Jeg undrer mig, jeg prøver, jeg fortæller',
      objective: 'Eleven undrer sig over en ting fra naturen, vælger et spørgsmål, man selv kan prøve af, og fortæller, hvordan han eller hun fandt svaret.',
      routine: 'Hold en kartoffel over en balje vand, og undr dig højt: »Mon den flyder?« Tommel op eller ned, før du slipper. Spørg så: »Hvem har gravet kartoflen op?« Det kan baljen ikke svare på. Gå ud bagefter, og lad hvert par finde én ting på jorden, der er mindre end en hånd. I den anden lektion prøver parrene deres eget spørgsmål af, ved baljen, på en vægt eller med et stykke pap at vifte med. De tegner, hvad de gjorde, og viser det til et andet par.',
      note: {
        mistake: 'Gættet bliver lavet om, i samme øjeblik tingen synker. Eleven tror, det gælder om at have gættet rigtigt.',
        words: '»Du gættede noget andet end det, der skete. Så har du fundet ud af noget nyt!«',
        watch: 'Det er de første skoledage, så du læser op, og eleverne sætter ring og kryds. Bliv ved baljen hele tiden, og tøm den med det samme bagefter. I smager ikke på det, I finder, og alle vasker hænder, når I kommer ind.',
      },
    },
    '1:same-spot-four-seasons': {
      title: 'Vores plet i naturen: samme sted fire gange',
      objective: 'Eleven tegner en plet i naturen, som den er i dag, og siger noget, der måske har ændret sig ved næste besøg.',
      routine: 'Læg en snor på jorden som en ramme, en gange en meter, under et træ eller ved en hæk. Alle ligger på maven rundt om den og er stille i et minut, og bagefter nævner hver én ting, der rørte sig. Tag et billede af pletten med skolens tablet, og læg mærke til, hvor du står, for der skal du stå igen. I den anden lektion går I ud med papir og en plade at tegne på. Hæng septembertegningerne op inde, og lad der være plads til december, marts og maj ved siden af.',
      note: {
        mistake: 'Sommerfugle og strålende sol kommer med på tegningen, selv om det regner, og der kun ligger våde blade i rammen.',
        words: '»Peg på den.« »Kan du ikke pege på den, skal den ikke med i dag.«',
        watch: 'Hvert besøg har sit eget ark: Slutarket hører til december, så gem det til da, og sæt de to andre besøg i kalenderen nu. Smådyrene bliver på pletten. En sten, der er løftet, bliver lagt forsigtigt tilbage. Aftal, inden I går, hvor langt væk man må være.',
      },
    },
    '1:migrating-birds': {
      title: 'Trækfugle og standfugle',
      objective: 'Eleven fortæller, hvilke fugle der flyver væk om efteråret, hvilke der bliver, og hvad maden har med det at gøre.',
      routine: 'Begynd i skolegården med lukkede øjne: Tæl fuglestemmer på fingrene i et minut. Derefter er klassen en flok grågæs på vej sydpå. Stil jer i et V, og gå en tur rundt om skolen; når den forreste bliver træt, bytter I plads. Til sidst lander flokken og finder noget at spise. I den anden lektion får eleverne hver sin fugl på en seddel og går til vinduet, hvis den bliver, eller til døren, hvis den rejser.',
      note: {
        mistake: '»De rejser, fordi de fryser.« Fjerene holder på varmen. Det er maden, der slipper op.',
        words: '»Hvad lever den af?« »Myg.« »Hvor mange myg er der i januar?«',
        watch: 'De færreste har set en stork i Danmark, så vis et billede. Solsorten kan drille: Nogle rejser, og andre bliver. Svalerne samler sig på ledningerne i de her uger. Skriv datoen for den sidste, I ser, på væggen, og se efter den første igen til foråret. Gem minibogen »Svalen kommer hjem« på niveau F til den dag.',
      },
    },
    '1:mushrooms-look-never-taste': {
      title: 'Svampe: Vi kigger, men smager ikke',
      objective: 'Eleven peger på svampens dele og siger, hvad man gør, når man finder en svamp: kigger, tegner og lader være med at smage.',
      routine: 'Køb champignoner, og læg én foran hvert par. Skær dem midt over, og kig på undersiden med lup. »De her er fra butikken, og i dag er de kun til at kigge på.« Næste gang går I ud. Finder nogen en svamp, stiller alle sig i en ring om den med hænderne på ryggen, og du holder et lille spejl ind under hatten. Spil det svære til sidst: En lillesøster rækker ud efter en svamp, og storesøster skal nå at sige det rigtige.',
      note: {
        mistake: 'Kun den røde med de hvide prikker bliver regnet for giftig. Brune svampe tror mange er i orden.',
        words: '»Kig, tegn, og lad den stå.« Sig det sammen på vej ud ad døren, hver gang I skal i skoven.',
        watch: 'Brug en bordkniv til champignonerne, og lad eleverne vaske hænder bagefter. Selv voksne, der har samlet svampe i mange år, kan tage fejl. ' + GIFT,
      },
    },
    '1:tree-parts': {
      title: 'Løvtræ og nåletræ: rod, stamme og krone',
      objective: 'Eleven peger på rødder, stamme, grene og krone, fortæller, hvad de er gode for, og ser forskel på et løvtræ og et nåletræ.',
      routine: 'Hver gruppe får sit eget træ. Hvor mange skal holde hinanden i hånden for at nå hele vejen rundt? Gnid barken af på papir med et farvekridt, og læg jer til sidst på ryggen under kronen. I den anden lektion er eleverne selv træer. Fødderne er rødder: Hvad laver de? Armene er grene, og fingrene er blade. Hvad har de travlt med, når solen skinner? Så kommer november. Hvem står med tomme fingre, og hvem beholder sine nåle?',
      note: {
        mistake: 'Stammen er »træet«, og resten er pynt. Roden bliver glemt, for den har ingen set.',
        words: '»Det regner nede på jorden. Hvordan får det øverste blad noget at drikke?« Lad fingeren gå turen op gennem træet.',
        watch: 'Har I ikke et nåletræ i nærheden, tager du en gren fra en gran eller en fyr med. Lærken er god at have i baghånden: Den har nåle, men taber dem om efteråret.',
      },
    },
    '1:tree-leaves-fruits': {
      title: 'Hvilket træ er det? Blade, frø og kogler',
      objective: 'Eleven kender nogle almindelige træer på blade, nåle, frø og kogler og finder det, der hører til det samme træ.',
      routine: 'Tag æggebakker med ud: ét rum, ét fund. Inde igen sorterer grupperne i bunker, der hører sammen, og alle siger navnet højt med tingen i hånden. I den anden lektion ligger bladene i en stofpose. Én føler og beskriver, resten gætter. Og slip så frøene fra en stol, ét ad gangen: Hvilket er længst om at komme ned? Den tredje lektion er til arket, med de rigtige fund liggende på bordet.',
      note: {
        mistake: 'Farven bestemmer. Finder eleven to gule blade, ryger de i den samme bunke, selv om det ene er rundt og det andet har fem spidser.',
        words: '»De er begge to gule.« »Farven skifter hver uge. Følg kanten med fingeren. Er den ens på de to?«',
        watch: 'I samler på jorden og smager ikke på noget, heller ikke på kastanjer: Hestekastanjen kan man ikke spise. Du står selv ved stolen, når frøene skal ned. Pres et par blade i en bog den første dag, så er der noget at lime på til sidst. Bøg er god at begynde med, for den står næsten overalt. Læs minibogen »Kastanjer i lommen« højt, når lommerne skal tømmes.',
      },
    },
    'K:seasons#aarstidshjulet-foraar-sommer-efteraar-og-vinter': {
      title: 'Årstidshjulet: forår, sommer, efterår og vinter',
      objective: 'Eleven sætter de fire årstider i rækkefølge i en ring og nævner noget, der hører til hver af dem i Danmark.',
      routine: 'Fire hjørner er fire årstider: et snefnug, en blomst, en sol og et blad på hver sit stykke papir. Du siger noget, der sker, og alle går til det hjørne, det passer til. »Vi slår katten af tønden!« »Myggene stikker!« »Vi får nye skoletasker!« »Vi finder regnorme på vejen!« Det sidste deler klassen, og det er meningen. Gå bagefter hele vejen rundt i den rigtige rækkefølge, og bliv ved, så ingen tror, at hjulet stopper.',
      note: {
        mistake: 'Fra vinteren springer eleven lige til solen, for det er jo sommeren, man venter på.',
        words: '»Hvor på hjulet står vi i dag?« »Her.« »Gå én plads frem. Hvad kommer der så?«',
        watch: 'Mange vintre er bare våde og grå, så en elev kan sagtens have boet i Danmark hele livet uden at bygge en snemand. Billedet med palmen er ikke herfra; solskærmen og vandet er nok til at finde årstiden. Sæt en klemme på klassens hjul, og flyt den på den første dag i hver måned.',
      },
    },
    // ---------- 2. Kroppen og sanserne (skoleuge 9-11) ----------
    '1:body-parts': {
      title: 'Kroppens dele: Skriv ordene',
      objective: 'Eleven finder en del af kroppen og skriver dens navn med ét bogstav i hvert felt.',
      routine: 'Leg »Kongen befaler« med de steder, man sjældent får sagt navnet på: hage, hæl, pande og tommel. Efter et par omgange er en elev konge. Sig så et af ordene langsomt, og lad to og to skrive det med fingeren på hinandens ryg, ét bogstav ad gangen. Til sidst tæller de bogstaverne på fingrene.',
      note: {
        mistake: 'Ordet passer ikke i felterne, fordi eleven kun skriver de lyde, der kan høres, og springer det stumme bogstav over.',
        words: '»Der er et felt til overs!« »Så gemmer der sig et bogstav, vi ikke kan høre. Hvor mon det skal stå?«',
        watch: 'Et par af bogstaverne har I måske ikke arbejdet med endnu. Lad alfabetet hænge fremme, eller skriv de svære bogstaver i felterne på forhånd for dem, der har brug for det. Rygskriveriet er frivilligt: Man kan lige så godt skrive på bordet.',
      },
    },
    '1:joints-and-bones': {
      title: 'Hals, albue og knæ: Her kan jeg bøje mig',
      objective: 'Eleven finder leddene på sin egen krop og fortæller, hvad et led og nogle af de store knogler er gode for.',
      routine: 'Hold begge arme helt strakte, og prøv at klø jer på næsen. Det går ikke! Hvad mangler I? Prøv også at sætte jer på gulvet med strakte ben og stive arme. Bagefter bøjer I ét sted ad gangen og holder den anden hånd på det, mens det sker. To og to finder de så mange steder, de kan, og sætter en klat malertape på ærmet eller buksebenet hver gang.',
      note: {
        mistake: 'Mange tror, at benet kan bøjes hvor som helst, som en gummislange. De tegner bøjede arme som buer uden en albue.',
        words: '»Mærk på dit skinneben. Kan det bøjes på midten? Hvor er det så, der sker noget?«',
        watch: 'Seks led og fire knogler er meget på én gang. Tag bogstaverne først, og gem knoglerne til senere på dagen, hvis klassen bliver træt. ' + KROP,
      },
    },
    '1:five-senses': {
      title: 'De fem sanser',
      objective: 'Eleven siger, hvilken sans han eller hun bruger til noget, og hvilken del af kroppen der er med.',
      routine: 'Fire borde, fire sanser. At høre: tre lukkede dåser med ris, sand og en mønt. At føle: en stofpose med en svamp, en kogle og et stykke stof. At lugte: kaffe og appelsinskal i hver sin kop med et klæde over. At se: en lup og et frimærke. Grupperne skifter, når du klapper. Den femte sans venter til den sidste lektion i forløbet, hvor vi skal smage.',
      note: {
        mistake: 'Alt havner under »se«, for man ser det jo på billedet. Det er arket, eleven svarer på, og ikke tingen selv.',
        words: '»Tænk dig, at den ligger foran dig i virkeligheden. Hvad får du lyst til at gøre?«',
        watch: 'Sand kan både ses og mærkes, og slik kan føles klistret. Lad eleven begrunde, før du retter. Har klassen en elev, der ser eller hører dårligt, så sig det, som det er: Vi bruger de sanser, der virker bedst, og de bliver øvede af det. Dåserne er tapet til.',
      },
    },
    '1:five-senses#hvilken-sans-bruger-du': {
      title: 'Hvilken sans bruger du?',
      objective: 'Eleven finder den ting i en række, der hører til en anden sans end de tre andre, og forklarer hvorfor.',
      routine: 'Stil et vækkeur, en rangle, en klokke og et stykke sæbe på gulvet i rundkredsen. »Hvem skal ud?« Når klassen er enig, bytter du ranglen med en citron og klokken med en pose krydderi. Nu er det pludselig uret, der er alene. Lad derefter hvert par finde fire ting i klassen til en række, og gå på besøg hos hinanden.',
      note: {
        mistake: 'Eleven streger det ud, der ser anderledes ud: det største, det brune eller det eneste, man ikke kan spise.',
        words: '»Hvad gør du med de tre andre? Sig det med ét ord: Jeg …«',
        watch: 'Rækkerne ligger tæt på hinanden, så dæk de andre med et stykke papir. Bed om begrundelsen hver gang; et rigtigt kryds uden forklaring kan være et gæt.',
      },
    },
    '1:taste-tests': {
      title: 'Sødt, salt, surt eller bittert? Smagsprøver',
      objective: 'Eleven smager på små stykker mad, sætter ord på smagen og hører, at andre kan smage det anderledes.',
      routine: 'Lav ansigter først: et til noget surt og et til noget bittert. Tallerkenerne står dækket til, og eleverne vasker hænder. Afslør én ad gangen. Alle, der vil, tager et lille stykke, venter lidt og sætter kryds; så en slurk vand. Vend jer mod sidemanden, og sammenlign krydserne.',
      note: {
        mistake: '»Klamt« og »lækkert« bliver brugt som navne på smagen. Eleven siger »Uhm!« eller »Adr!« og tror, at det er svaret.',
        words: '»Det er lækkert!« »Hvad gør det ved din tunge?« »Jeg er i tvivl« er også et svar.',
        watch: 'Spørg hjemmene om allergi, i god tid før I smager. Ingen skal smage: Man må nøjes med at lugte og se. Køb æble, grapefrugt, syltet agurk og chips; til slutarket også citron, banan og kakao uden sukker, og til det svære ark jordbær fra fryseren. Skær det hele i små stykker, inden klassen kommer, og hav elevernes egne skeer klar til kakaoen.',
      },
    },
    // ---------- 3. Vejret, dagen og himlen (skoleuge 12-16) ----------
    '1:weather': {
      title: 'Vejrord og ugens vejrudsigt',
      objective: 'Eleven skriver navnet på et vejrtegn og læser i en vejrudsigt, hvilken dag noget sker.',
      routine: 'Skær et hul i en papkasse, og så har I et fjernsyn. To elever sidder bagved og fortæller landet om vejret uden for vinduet: »Godaften! Her i Hobro blæser det, og Smilla har mistet sin hue.« Skift værter hver dag i to uger. I den anden lektion viser du den rigtige udsigt fra dmi.dk for jeres egen by, og klassen tegner de fem skoledage på tavlen. Når ugen er gået, giver I udsigten karakter.',
      note: {
        mistake: 'Fingeren finder det rigtige tegn, men ringen havner om dagen ved siden af.',
        words: '»Find tegnet først. Bliv dér med fingeren. Hvilken dag står over det?«',
        watch: 'Ugedagene er lange ord for en, der lige har lært at læse. Hæng dem op i den samme rækkefølge som på arket, og lad eleven sammenligne det første bogstav. Tirsdag og torsdag begynder ens, så dér skal man kigge videre ind i ordet.',
      },
    },
    '1:weather-through-the-seasons': {
      title: 'Vejret gennem året i Danmark',
      objective: 'Eleven fortæller, hvordan vejret plejer at være i de fire årstider, og finder den koldeste og den varmeste måned i et diagram.',
      routine: 'Læg en bunke tøj på gulvet: gummistøvler, solhat, halstørklæde, regnjakke og kortærmet trøje. Træk en måned op af en hat. To elever pakker en taske til den måned, og klassen siger god for den eller protesterer. Én ting kommer med hver eneste gang: regnjakken, for i Danmark regner det i alle årets måneder.',
      note: {
        mistake: 'Vinter er sne, for sådan ser den ud i bøger og film. Så passer det, de ser ud ad vinduet, ikke til noget.',
        words: '»Hvordan så skolegården ud sidste vinter? Var den hvid, eller var den våd?« »Mest våd.« »Så er det vinter i Danmark.«',
        watch: 'Diagrammet viser gennemsnit for hele landet, og en enkelt dag kan være meget varmere eller koldere. Læs den første søjle sammen: Gå vandret fra toppen ud til tallet, ikke skråt.',
      },
    },
    '1:temperature-log': {
      title: 'Vi måler: i klassen og i skolegården',
      objective: 'Eleven måler temperaturen på samme sted og tid hver dag, skriver tallet i et skema og finder den varmeste dag.',
      routine: 'Lad først hænderne mærke efter, om der er varmt eller koldt i klassen. De er uenige, og derfor findes termometret. Sæt det i et glas lunkent vand og så i et med koldt, og følg søjlen. Aftal et sted i skyggen og et fast tidspunkt, for eksempel lige efter spisepausen. To vejrvagter måler hver dag i en uge, og I samles om skemaet i den anden lektion.',
      note: {
        mistake: 'Vejrvagten holder om kuglen for at stå stille. Så er det hånden, I måler, og ikke luften.',
        words: '»Slip, vent, og sæt øjet lige ud for toppen af søjlen. Har den holdt op med at flytte sig?«',
        watch: 'En voksen hænger termometret op ude og tager det ned igen. Bliver det frost i den uge, så vis trinene under nul som en trappe ned i kælderen; minusgrader regner vi ikke med. Er der ét tal, der stikker af, spørger I vejrvagterne, om solen nåede hen på pletten.',
      },
    },
    '1:daylight-hours': {
      title: 'Hvor lang er dagen?',
      objective: 'Eleven farver dagens lyse timer og fortæller, hvornår på året dagen er kort, og hvornår den er lang.',
      routine: 'Stil eleverne på en lang række, én for hver time i døgnet, fra midnat til midnat. Er I for få, får nogle to timer. Slå op, hvornår solen står op og går ned i jeres by i dag, og giv en gul serviet til de timer, hvor den er oppe. Resten sætter sig på hug. Tæl de stående og de siddende, og gæt så, hvem der skal rejse sig, når det bliver sommer.',
      note: {
        mistake: '»Dagen er kort« bliver til, at timerne går hurtigere om vinteren. Et døgn har altid 24.',
        words: '»Der er lige mange timer. Det er solen, der møder senere og går tidligere hjem.«',
        watch: 'Farv fra venstre, og tæl felterne to gange, før næste farve kommer på. Tallene gælder for København: Om vinteren er dagen kortere i Skagen end i Gedser. Slutarket gemmer du til en mørk morgen i december, når det kan mærkes.',
      },
    },
    '1:sun-earth-moon': {
      title: 'Solen, Jorden og Månen',
      objective: 'Eleven kender Solen, Jorden og Månen på, hvad de gør, og hvordan de er.',
      routine: 'Ryd gulvet, og sluk lyset. En elev er Solen og står stille med en lommelygte. Jorden går langsomt i en stor ring uden om og snurrer imens om sig selv. Månen skal følge med Jorden hele vejen, og det er svært, så prøv med tre nye hver gang. Råb »stop«, og spørg Jorden: »Har dit ansigt dag eller nat?« Læs til sidst sætningerne op, og lad de tre rejse sig, når det er dem, der taler.',
      note: {
        mistake: 'Månen er lige så stor som Solen, for sådan ser det ud på himlen. At noget kan se småt ud, fordi det er langt væk, er svært at tro på.',
        words: '»Hold tommelfingeren op foran loftslampen. Kan den dække lampen?« »Ja!« »Er den så større?«',
        watch: 'Jorden, der går rundt, skal have en hjælper ved siden af, for man bliver svimmel. Sætningerne på arket er lange: Læs dem højt to gange, og lad eleverne holde fingeren ved tallet. Ordet »kratere« får en tegning på tavlen. ' + SOL + ' Til højtlæsning passer minibogen »Månen skifter form«, hvor en kage viser det hele.',
      },
    },
    '1:day-night-sky': {
      title: 'Himlen om dagen og om natten',
      objective: 'Eleven tegner himlen om dagen og om natten og forklarer, hvorfor vi ikke ser stjernerne, mens solen er oppe.',
      routine: 'Prik på forhånd fem huller i bunden af et papkrus, så de danner et W. Det er stjernebilledet Kassiopeia. Træk gardinerne for, og lys gennem kruset med en lommelygte, så stjernerne står i loftet. Tænd så lamperne. »Er de væk, eller kan vi bare ikke se dem?« Sluk igen. Bagefter prikker eleverne deres eget stjernebillede med en blyant i sort karton og finder på et navn til det.',
      note: {
        mistake: 'Dag og nat bliver delt helt op: Solen har dagen, månen har natten, og de mødes aldrig.',
        words: '»Kig op i hvert frikvarter i den her uge.« »Jeg så månen, og det var ikke engang aften!«',
        watch: 'I december er det ofte mørkt endnu, når børnene går hjemmefra. Brug det, og gå ud med hele klassen, lige når dagen begynder, hvis det er klart. ' + SOL + ' Læste I »Månen skifter form« i sidste lektion, så find månen på himlen, og se, hvilken form den har nu.',
      },
    },
  },
};

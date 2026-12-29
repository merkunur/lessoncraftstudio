'use strict';
/** Lærernoter, samfund, historie, trafik og sundhed i 1. klasse: klassen, trafik, familien før og nu, følelser og grænser, stedet (Daily Teaching System, 2026-12-29). Skrevet på dansk med arkene ved siden af. */
const UNDER = 'Fortæller et barn om vold eller andre overgreb, så lyt roligt, spørg ikke ud, og lov ikke at holde det hemmeligt. Skriv barnets egne ord ned, og underret straks kommunen. Pligten er din egen, også når du har talt med din leder. Peger mistanken på en forælder, er det kommunen, der taler med hjemmet, ikke dig. Er barnet i fare nu, så ring 112.';
module.exports = {
  loc: 'da',
  points: {
    // ---------- Klassen og klassemødet (skoleuge 1-4) ----------
    '1:rules-in-places': {
      title: 'Regler på forskellige steder',
      objective: 'Eleven fortæller, hvilken regel der hører til et sted, og hvorfor den er der.',
      routine: 'Gå en regelrunde på skolen med en rød klud. Ved garderoben, vandhanen, hegnet og kontoret hænger I kluden op og standser: »Hvordan er vi her? Hvorfor?« Kan ingen finde en grund, tager I kluden med videre og spørger pedellen eller en fra kontoret. Tilbage i klassen spiller to elever et sted, hvor alle gør det forkerte, og resten gætter, hvor det er, og hvad der burde ske.',
      note: {
        mistake: 'En regel er noget, de voksne siger, for at det ikke skal være sjovt. Derfor gælder den kun, når nogen ser det. Spørg efter grunden, og reglen bliver elevernes egen.',
        words: '»Hvad ville der ske her, hvis alle løb?« »Vi ville støde sammen.« »Så er det derfor, vi har reglen.«',
        watch: 'De fleste kan ikke læse endnu, så læs sætningerne højt, mens de følger billederne. Nogle elever har aldrig været i svømmehal eller på et bibliotek; fortæl kort, hvad det er, før arket kommer frem.',
      },
    },
    '1:make-friends-solve-conflicts': {
      title: 'At få venner og blive gode venner igen',
      objective: 'Eleven siger, hvordan man spørger om at være med, og hvad man gør i hvilken rækkefølge efter et skænderi.',
      routine: 'To strømper på dine hænder vil begge have den samme spand. De hiver, de råber, og klassen må sige stop, når den vil. »Hvad kan de sige nu?« Lad strømperne prøve hvert eneste forslag, også dem, der gør det værre. Bagefter går eleverne rundt mellem hinanden og øver én sætning, de kan bruge i frikvarteret: »Hvad leger I? Er der plads til en til?«',
      note: {
        mistake: '»Undskyld« er et trylleord, og når det er sagt, er sagen færdig.',
        words: '»Du har sagt undskyld. Hvad har han brug for nu?« »Sin spand.« »Så giv ham den.«',
        watch: 'Brug kun strømperne og aldrig gårsdagens skænderi. Læg mærke til, hvem der står alene i den næste pause, og gå selv hen til barnet, så ingen andre ser det. En aftale om, hvor man går hen, når man mangler nogen at lege med, hjælper flere end den ene. Den kan være en bænk, et træ eller et hjørne. Læs minibogen »Den nye i klassen« højt, og spørg, hvad der sker med papirflyet. ' + UNDER,
      },
    },
    '1:teasing-or-bullying': {
      title: 'Leg, drilleri eller mobning?',
      objective: 'Eleven skelner mellem leg og noget, der skal stoppe, og ved, at det hjælper at sige det til en voksen, også mere end én gang.',
      routine: 'Tegn et trafiklys på tavlen. Grønt: Alle har det sjovt, og stop virker. Gult: En griner ikke længere. Rødt: Det gør ondt, det sker igen og igen, og det er svært at stoppe alene. Fortæl om tre bamser i en børnehave for bamser, og lad klassen pege på en farve efter hver historie. Den sidste begynder grønt og ender rødt: Hvornår skiftede den? Til sidst øver alle at rejse sig, gå hen til dig og sige: »Der er noget, der skal stoppe.«',
      note: {
        mistake: 'Det er sladder at sige det. Mange har lært, at man skal klare det selv. Derfor venter både det barn, det går ud over, og de børn, der ser det.',
        words: '»Er du kommet for at få nogen i klemme eller for at få nogen ud af klemme?« »Ud.« »Så er det hjælp.«',
        watch: 'Hverken navne eller sager fra klassen hører til her, og heller ikke i pausen lige efter. Fortæller et barn om mobning, så tal med det alene, og følg skolens antimobbestrategi allerede i dag. BørneTelefonen har nummer 116 111. Sig, at voksne nogle gange skal have det at vide to gange. ' + UNDER,
      },
    },
    '1:different-ways-to-learn': {
      title: 'Vi lærer på hver vores måde',
      objective: 'Eleven kobler en ting, der er svær, med noget, der kan hjælpe, og finder ud af, hvad der hjælper ham eller hende selv.',
      routine: 'Lav en udstilling af alt det, der hjælper i jeres klasse: høreværn, lup, en siddepude, et stille hjørne, en timer. Alle prøver alt, og alle skal gøre det samme imens: tegne et hus. Hvor blev huset bedst? Fortæl selv om noget, du har brug for, når du skal lære noget nyt, for eksempel at få det vist to gange. Bagefter får hver ting sin faste plads, hvor enhver må hente den.',
      note: {
        mistake: 'Hjælp er snyd, tænker nogen. Eller også er det kun for dem, der ikke kan. Så bliver høreværnet liggende, selv om eleven gerne ville have haft det på.',
        words: '»Snyder jeg, når jeg har briller på?« »Nej!« »Hvad gør brillerne så?«',
        watch: 'Ingen skal fortælle, hvad de har svært ved, og ingen elev bliver brugt som eksempel, heller ikke den, der har en støtteperson. Tingene bliver stående fremme efter i dag, ellers var det bare en forestilling. Er der en elev, der er ved at lære dansk, så vis billederne langsomt.',
      },
    },
    '1:class-meeting': {
      title: 'Klassemøde: forslag og afstemning',
      objective: 'Eleven stiller et forslag, stemmer én gang og finder ud af, hvilket forslag der fik flest stemmer.',
      routine: 'Vælg noget, klassen virkelig bestemmer: Hvilken leg skal vi slutte fredag med? Den, der har mødebolden, taler. Skriv eller tegn tre forslag på hver sit papir, og læg dem på gulvet. Første gang stemmer eleverne ved at stille sig ved papiret, og så kan man se resultatet som tre rækker. Næste gang lægger alle én centicube i en kop bag en skærm, og en elev sætter streger, mens I tæller op. Bagefter bliver det gjort, I har besluttet.',
      note: {
        mistake: 'Man stemmer på sin bedste ven og ikke på forslaget. Flytter vennen sig, flytter eleven med. Derfor er den hemmelige afstemning god at prøve som nummer to.',
        words: '»Dit forslag tabte. Hvad vil du gøre på fredag?« »Være med alligevel.«',
        watch: 'Der må ikke være børn blandt forslagene, og ingen stemmer om, hvem der må være med. Tallene er små nok til at tælle ét for ét, for i august er I først lige begyndt med tallene. Sig navnet på det, der tabte, højt, og gem det til en anden fredag.',
      },
    },
    '1:everyone-can': {
      title: 'Hvem må? Alle må! Piger og drenge',
      objective: 'Eleven fortæller, at lege, farver og job er for alle, og giver et eksempel, der passer.',
      routine: 'Rejs dig, hvis du kan lide at bygge! Rejs dig, hvis du kan lide at flette hår! Rejs dig, hvis du kan lide at fiske! Tag ti hurtige. Eleverne ser sig omkring hver gang, og du siger ikke noget. »Var der noget, hvor alle blev siddende?« Åbn så et par af klassens bøger, og gå på opdagelse: Hvem kører traktoren, og hvem laver mad? Tegn en, der mangler i bogen.',
      note: {
        mistake: '»Det er en pigefarve.« Barnet mener det ikke ondt, men siger det, det har hørt.',
        words: '»Kan farven mærke, hvem der har den på?« »Nej.« »Hvem har så bestemt det?« »Det ved jeg ikke.«',
        watch: 'Del aldrig klassen i piger og drenge, heller ikke for at tælle. Ingen skal forklare, hvorfor de kan lide noget. Griner nogen ad et svar, så standser du legen og fortsætter først, når alle igen tør rejse sig. Vælg eksempler med mennesker fra jeres egen skole.',
      },
    },
    // ---------- Trafik og sikkerhed (skoleuge 5-8) ----------
    '1:road-signs': {
      title: 'Færdselstavler, som børn skal kende',
      objective: 'Eleven kender nogle færdselstavler på form og billede og siger, hvad de betyder for en, der går eller cykler.',
      routine: 'Tag hinanden i hånden, og gå på tavlejagt rundt om skolen. Ved hver tavle spørger du: »Hvem taler den til?« Tegn formen i luften: rund, trekantet eller firkantet. Inde i klassen klipper I tre store former ud. Den røde trekant advarer, den blå runde bestemmer, og den blå firkant fortæller. Hold en op, og lad eleverne svare med kroppen: se sig om, gå på række eller pege.',
      note: {
        mistake: 'Tavlen med de to børn betyder, at børn må gå her. Det er næsten omvendt, for den taler til bilisterne. Barnet på tavlen er det, de skal passe på.',
        words: '»Hvem sidder og læser den tavle?« »Dem i bilen.« »Hvad skal de så gøre?«',
        watch: 'Et fodgængerfelt stopper ikke bilen; man går først, når den holder stille. Sætningerne på arket er lange, så læs dem højt to gange og lad eleverne pege på tavlen, før de trækker stregen.',
      },
    },
    '1:my-way-to-school-map': {
      title: 'Min skolevej: et kort',
      objective: 'Eleven følger en vej på et kort, siger, hvad man kommer forbi, og hvor man går over vejen.',
      routine: 'Byg et kort på gulvet af tape og mælkekartoner: skolen, et springvand, en bagerbutik og en vej med et fodgængerfelt. En elev går turen, og de andre siger, hvad der er på højre side. Vend så om, og gå hjem: Nu kommer alt i omvendt rækkefølge! I den anden lektion ser I på et rigtigt kort over området, finder skolen og går en tur hen til det sted, hvor flest går over vejen.',
      note: {
        mistake: 'Den korteste vej er den bedste. Eleven måler med fingeren og ser ikke, hvor mange gange den hopper over kørebanen. På et kort er der jo ingen biler.',
        words: '»Hvor mange gange skal du over vejen den vej?« »Tre.« »Og den anden?« »Én.«',
        watch: 'Ingen skriver adresse på arket, og ingen fortæller højt, om de går alene hjem. Nogle bliver kørt i taxa eller bor to steder; så vælger de selv den vej, de vil tegne. Gå en voksen forrest og en bagest på turen. Skolevejen øver barnet med en voksen hjemmefra, og det kan I skrive hjem om. I minibogen »Vi cykler til skole« venter far og barn ved det røde lys; den er god at læse højt her.',
      },
    },
    '1:be-seen-in-the-dark': {
      title: 'Refleks: Bliver du set i mørket?',
      objective: 'Eleven viser, hvor en refleks skal sidde, og forklarer, at den lyser, når en lygte rammer den.',
      routine: 'Rul gardinerne ned, og stil en elev i mørkt tøj nede i enden af lokalet. Du er bilen og kommer med en lommelygte ved panden. »Råb, når du kan se ham!« Prøv igen med en refleks i en snor og til sidst med en vest. Skridtene bliver talt hver gang. Eleven drejer sig nu langsomt rundt: Forsvandt refleksen? Så skal der være en på den anden side også. Gå ud i garderoben, og find reflekserne på jeres eget tøj.',
      note: {
        mistake: 'Refleksen lyser af sig selv, som en lampe. Eleven leder efter en knap eller et batteri. I et helt mørkt rum er den lige så sort som alt andet.',
        words: '»Sluk lygten. Hvor er den nu?« »Væk!« »Hvor kom lyset så fra?«',
        watch: 'Lys lavt og aldrig i øjnene. Hav en pose reflekser klar, og giv dem ud til alle på samme måde, så ingen ser, hvem der manglede en. Det er september eller oktober nu, og morgenerne bliver snart mørke: Skriv det hjem. Reflekser bliver slidte, så dem fra sidste år får en prøve med lygten.',
      },
    },
    '2:scooter-course': {
      title: 'Banen på løbehjul eller cykel: bremse og sving',
      objective: 'Eleven kører en bane med hjelm på, bremser ved en streg, venter på sin tur og ser sig bagud, før han eller hun svinger.',
      routine: 'Tegn banen med kridt, og stil kegler. Første gang går alle den til fods med hænderne på et usynligt styr, og ved stregen siger de bremselyden højt. Næste gang kører I, én ad gangen. Stå bag eleven, og hold fingre op: Målet er at se sig tilbage og sige tallet uden at vælte. De, der venter, er dommere og ser kun efter én ting: Holdt hjulet før stregen?',
      note: {
        mistake: 'Fødderne er bremsen. Det går, så længe det går langsomt. Ned ad en bakke er det for sent at finde ud af, hvor den rigtige sidder.',
        words: '»Hvor sidder bremsen på den her?« »Bagpå.« »Vis mig det, før du kører.«',
        watch: 'Hjelm på alle, både på cykel og løbehjul, og remmen er spændt under hagen. Lån løbehjul og hjelme af skolen eller en anden klasse, så det ikke kommer an på, hvad man har derhjemme. Banen er et lukket sted uden biler, og der står en voksen ved stregen. Har en elev aldrig prøvet, er gangudgaven også en rigtig bane. Vis på arket, at bogstaverne følger pilen.',
      },
    },
    '1:grown-ups-phone-number': {
      title: '112: mit nødkort med et nummer til en voksen',
      objective: 'Eleven ved, hvornår man ringer 112, hvad man siger, og at man venter med at lægge på, til man får lov.',
      routine: 'Sæt to stole ryg mod ryg. På den ene sidder du som alarmcentral, på den anden en elev med en legetelefon. »Du har ringet 112. Hvad er der sket?« Lad eleven svare i ro, og spørg så: »Hvor er du?« Vælg små historier, der ender godt: en skraldespand, der brænder, og en mand, der er faldet ned fra en stige. Prøv også én, hvor der ikke skal ringes. Når alle har prøvet, siger klassen de tre ting i kor: hvad der er sket, hvor det er, og hvad man hedder.',
      note: {
        mistake: '»Jeg må ikke ringe, for jeg er kun et barn.« Mange tror også, at de får skæld ud, hvis det ikke var slemt nok.',
        words: '»Hvad gør du, hvis det er den voksne, der er faldet og ikke vågner?« »Så ringer jeg selv.« »Ja. Du må altid ringe, når du er bange for, at nogen er kommet slemt til skade.«',
        watch: 'Er der en voksen i nærheden, råber man først på den voksne; er det den voksne, der er syg, ringer barnet selv 112. Kortet bliver fyldt ud sammen med en voksen og kommer ned i tasken, aldrig op på væggen. Barnet vælger selv, hvem nummeret går til. Har nogen oplevet en ulykke, kan de få en opgave ved siden af dig. ' + UNDER,
      },
    },
    // ---------- Min familie og gamle dage (skoleuge 9-12) ----------
    '1:family-generations': {
      title: 'Generationer og stamtræ',
      objective: 'Eleven sætter familieord i rækkefølge fra den ældste generation til den yngste og finder navne i et stamtræ ud fra ledetråde.',
      routine: 'Opfind en familie af bamser: Gamle Brumme og hans kone, deres to børn og tre små unger. Stil dem på en trappe med tre trin. »Hvad kalder den mindste ham deroppe?« Snor mellem bamserne viser, hvem der er barn af hvem. Skift så plads: Den samme bamse er både søn, far og onkel, alt efter hvem der spørger. Først når trappen står rigtigt, går I videre til navnene.',
      note: {
        mistake: 'Den højeste er den ældste, og en onkel med skæg må være en bedstefar.',
        words: '»Hvem er farmor mor til?« »Til min far.« »Så skal farmor stå et trin højere.«',
        watch: 'I arbejder med den opdigtede familie og ikke med elevernes egen; den kommer på det næste ark, for den, der vil. Farmor og mormor, farbror og morbror er svære for mange, også for dem, der taler andre sprog hjemme, hvor der kan være flere ord eller færre. Skriv ordene i tre kolonner på tavlen. Ledetrådene bliver læst højt én ad gangen. ' + UNDER,
      },
    },
    '1:family-generations#min-familie-som-den-er': {
      title: 'Min familie, som den er',
      objective: 'Eleven tegner de mennesker, der betyder noget for ham eller hende, og sætter navn på dem.',
      routine: 'Tegn dit eget træ på tavlen, og vælg med vilje nogen, der ikke er i familie med dig: en nabo, en gammel ven, en hund. »Her bestemmer jeg selv.« Der er tomme rammer nok, og nogle af dem må gerne blive tomme. Sæt stille musik på, og lad eleverne tegne. Når de er færdige, går den, der har lyst, hen til en makker og fortæller om én af rammerne.',
      note: {
        mistake: 'Alle rammer skal fyldes, tror eleven, og så mangler der nogen. Træet på papiret bliver en facitliste for, hvordan en familie ser ud.',
        words: '»Jeg har ikke en far.« »Så er det dit træ, og det passer, som det er. Hvem vil du gerne have med?«',
        watch: 'Nogle elever har to hjem, plejeforældre, to mødre eller en, der er død. Ingen skal forklare et tomt felt, og ingen skal vise sin tegning frem. Hæng den kun op, hvis eleven selv siger ja, og brug ordet voksne i stedet for forældre, når du taler til hele klassen. Du behøver ikke at spørge, hvem der er hvem. ' + UNDER,
      },
    },
    '1:my-timeline': {
      title: 'Min tidslinje: fra lille til i dag',
      objective: 'Eleven lægger begivenheder i et barns liv i rækkefølge og sætter noget fra sit eget liv på en tidslinje.',
      routine: 'Spænd en snor ud tværs gennem klassen med små mærker fra 0 til 7. Hæng klassens egen historie op først: den første dag i 0. klasse, turen i skoven, den dag, brandbilen kom. Hvad kom før hvad? Så lærer I om en opdigtet dreng, Villads, der fik sin første tand, lærte at svømme og tabte tanden igen. Klassen hænger ham op. Til sidst tegner hver elev noget, han eller hun er stolt af at have lært.',
      note: {
        mistake: 'Det, der er vigtigst, kommer først. Eleven begynder med hunden, fordi den er det bedste, der er sket. Tiden har ikke noget med det at gøre endnu.',
        words: '»Kunne du gå, da I fik hunden?« »Ja!« »Så skal den hænge længere henne ad snoren.«',
        watch: 'Bed ikke om babybilleder eller om, hvad barnet vejede. Nogle børn ved ikke, hvordan det var, fordi de er kommet til familien senere eller er flygtet. Linjen må begynde i går, hvis det er bedst. ' + UNDER,
      },
    },
    '1:ask-someone-older': {
      title: 'Vi interviewer en voksen om barndommen',
      objective: 'Eleven stiller et spørgsmål om gamle dage, lytter til svaret og tegner det, han eller hun fik at vide.',
      routine: 'Inviter en gæst, der har levet længe: en bedsteforælder, den gamle pedel, en nabo til skolen. Øv jer på dig, inden gæsten kommer. »Kan du lide is?« Det svarer man ja til, og så er det slut. Prøv: »Hvor købte du is, da du var lille?« Så kommer der en historie. Hver elev har ét spørgsmål med, siger tak for svaret og tegner det med det samme. Gæsten tager tegningerne med sig hjem.',
      note: {
        mistake: 'Gamle dage er én tid, hvor der både var riddere og telefoner med snor.',
        words: '»Var du med, da der var dinosaurer?« »Nej, men min mor havde en hest.« »Hvad hed den?« Lad børnene spørge videre på svaret.',
        watch: 'Gæsten får spørgsmålene på forhånd og må sige: »Det vil jeg ikke svare på.« Vælg en, hele klassen kan dele, så det ikke bliver et spørgsmål om, hvem der har bedsteforældre. Kan der ikke komme nogen, så tag en samtale på skærmen eller fortæl selv. Slutarket skal bruge endnu et svar: Gem et spørgsmål til da, eller spørg en voksen på skolen. ' + UNDER,
      },
    },
    '1:school-play-long-ago': {
      title: 'Skole og leg før og nu',
      objective: 'Eleven siger, om en ting hører til i skolen før eller nu, og hvad vi bruger i stedet for den gamle ting.',
      routine: '»Rejs jer op, og sig godmorgen, lærer!« I ti minutter er det 1925. Ryggen er ret, hænderne ligger på bordet, og man rejser sig, når man bliver spurgt. Alle læser i kor fra tavlen. Bryd så af, og spørg, hvordan det føltes. Gå ud, og leg som dengang: hinkeruder, sjippetov og kugler. »Hvilken leg fra dengang vil vi beholde?« Den bliver ugens leg i frikvarteret.',
      note: {
        mistake: 'Dengang var alting dårligt, og børnene var kede af det hele tiden. De legede også, og de lærte også at læse. Noget har slet ikke ændret sig.',
        words: '»Hvad er det samme i vores klasse?« »Vi har en lærer.« »Og hvad mere?«',
        watch: 'Vær streng med et glimt i øjet, og lad være at lege straf; ingen bliver stillet i skammekrogen. Et gammelt klassebillede fra jeres egen skole er mere værd end ti fra en bog, så spørg på kontoret. Minibogen »Farmors gamle skole« læser du højt: Dengang skulle alle skrive med højre hånd. ' + UNDER,
      },
    },
    '1:home-hundred-years-ago': {
      title: 'Hjemme for hundrede år siden',
      objective: 'Eleven finder gamle ting på et billede af et køkken og fortæller, hvad vi bruger nu.',
      routine: 'En spand vand skal bæres fra hanen ude i gangen og ind til en balje. Hvor mange ture ville I gå om dagen, hvis alt vand skulle hentes? Vask så et viskestykke i hånden med sæbe, vrid det, og hæng det op. Slut med lyset: Træk for, og prøv at finde en blyant ved en lille batterilampe. Bagefter er billedet af det gamle køkken pludselig let at forstå.',
      note: {
        mistake: 'De var fattige alle sammen, for de havde ikke noget køleskab.',
        words: '»Hvorfor købte de ikke bare et?« »Det var ikke opfundet til folks køkkener endnu.« »Nå! Men hvor havde de så mælken?«',
        watch: 'Bær små spande, og hold gulvet tørt. Tal pænt om lokummet og brændekomfuret: Nogle har det sådan i et sommerhus, og nogle af klassens familier har hentet vand ved en brønd for ikke så længe siden. Det kan være elevens egen viden, men kun hvis han eller hun selv siger det. Åben ild bruger I ikke. ' + UNDER,
      },
    },
    '1:old-postcard-clues': {
      title: 'Hvad fortæller et gammelt postkort?',
      objective: 'Eleven bruger et postkort som kilde og finder, hvem der skrev, hvor det kom fra, og hvilket år det var.',
      routine: 'En ting fra din lomme er et spor. Læg en busbillet, en bon og en nøgle på bordet, og lad klassen fortælle, hvor du har været. Hvad kan de vide, og hvad gætter de kun på? Kom så med et gammelt kort fra et loppemarked, eller print et fra et arkiv. To minutter uden ord. Derefter siger hver elev noget, man kan se, og klassen holder tommelfingeren op, hvis det virkelig står der.',
      note: {
        mistake: 'Kortet bliver til en historie, eleven selv finder på. Damen er ked af det, og manden er rig. Intet af det kan man se på kortet.',
        words: '»Hvor kan du se det?« »Det ved jeg bare.« »Så er det et gæt. Gæt er fine, men de får en anden farve.«',
        watch: 'Årstallet står i stemplet og bliver læst ét ciffer ad gangen, for så store tal kender eleverne ikke endnu. Skråskriften på gamle kort er svær; læs den op. Send et rigtigt kort til nogen bagefter. ' + UNDER,
      },
    },
    // ---------- Følelser, krop og grænser (skoleuge 22-25) ----------
    '1:big-feelings-and-stress': {
      title: 'Store følelser i maven',
      objective: 'Eleven sætter navn på en følelse ud fra en lille historie og bruger vejrtrækningen til at blive rolig.',
      routine: 'Ryst en flaske med vand og sand. »Sådan kan det være i maven.« Stil den på bordet, og vent. Ingen gør noget, og alligevel falder sandet til ro. Mens I venter, følger alle fingrene på den ene hånd: op og ind, ned og ud. Fortæl derefter om en elefant, der skal begynde i skole i morgen og ikke kan sove. Hvor i kroppen mærker den det? Lad klassen give elefanten råd.',
      note: {
        mistake: 'Man skal holde op med at være nervøs, før man kan være modig.',
        words: '»Jeg glæder mig, men jeg har ondt i maven.« »Det kan man godt på samme tid. Hvad hedder den anden følelse?«',
        watch: 'Sig følelserne højt, og lad dem være gode nok, som de er; man skal ikke skynde sig at blive glad. Ingen fortæller om sig selv foran alle. Er et barn tit nervøst, sover det dårligt, eller vil det ikke i skole, så tal med hjemmet og sundhedsplejersken. Slutarket beder om en tegning af en, man savner: Sig på forhånd, at det også må være et dyr, og hold øje med den elev, der har mistet nogen. ' + UNDER,
      },
    },
    '1:my-body-belongs-to-me': {
      title: 'Min krop er min: ord for hele kroppen',
      objective: 'Eleven kender ord for hele kroppen, ved, at det, der er under badetøjet, er ens eget, og øver sig i at sige nej.',
      routine: 'Hold en paptegning af et barn i badetøj op, og sig navnene fra oven og ned i samme rolige tone: øre, skulder, bryst, mave, tissemand eller penis, tissekone eller vulva, numse, knæ. Klassen siger dem efter. »Det, der er under badetøjet, er dit eget.« Rejs jer så op, og øv et nej, der kan høres helt ud på gangen, med hånden frem og fødderne plantet. Slut stille: Hvem kan man fortælle det til, hvis nogen ikke hører efter?',
      note: {
        mistake: 'En hemmelighed, man har lovet at holde, skal man holde. Det gælder ikke, når den gør ondt i maven. Den skal altid fortælles til en voksen, også selv om man har lovet at tie stille.',
        words: '»Hvad nu, hvis man sagde ja først?« »Man må altid sige nej bagefter. Og det er aldrig barnets skyld.«',
        watch: 'Fortæl hjemmene før timen, hvilke ord I bruger. Sig det helt tydeligt: Ingen voksne og ingen større børn må røre et barn under badetøjet, heller ikke hvis barnet siger ja, og sker det alligevel, skal barnet fortælle det til en voksen. En læge må undersøge barnet, når der er en grund, og en voksen, barnet kender, er med. Griner klassen, så gør du ingenting ud af det og siger ordet en gang til. ' + UNDER,
      },
    },
    '1:bodies-of-girls-and-boys': {
      title: 'Piger og drenge: Det meste er ens',
      objective: 'Eleven fortæller, at næsten alt på piger og drenge er ens, nævner det, der er forskelligt, og ved, at leg og job er for alle.',
      routine: 'Læg en lang papirrulle ud på gulvet, og skriv »ALLE« øverst. I fem minutter råber klassen alt det, alle mennesker har: negle, navle, latter, drømme, tænder, der bliver løse. Tegn det, så fort du kan. Rullen bliver meget længere end jer. Tag bagefter en lille seddel frem til det, der er forskelligt, og sig det roligt: En pige har en vulva, en dreng har en penis og to testikler. Hæng de to ved siden af hinanden.',
      note: {
        mistake: 'Kort hår er en dreng, og langt hår er en pige. For eleven ligger forskellen i tøj, hår og farver, og det er det, man ser hver dag. Den lille seddel er slet ikke det, de tænker på.',
        words: '»Kan man se på hans hår, at han er en dreng?« »Nej, det kan være klippet, som man vil.«',
        watch: 'Del ikke klassen op, og brug ingen elev som eksempel. Siger et barn, at ordet pige eller dreng ikke passer, så svar roligt: »Du er god nok, som du er«, og tal med hjemmet, hvis barnet ønsker det. Bruger nogen ordene til at drille, stopper du det med det samme. Arket bliver læst op. Ordene kender I fra sidste gang; kun »testikler« er nyt. ' + UNDER,
      },
    },
    '1:say-no-go-tell': {
      title: 'Sig nej, gå væk, sig det til en voksen',
      objective: 'Eleven øver de tre skridt og finder trygge voksne, man kan gå til, både på skolen og andre steder.',
      routine: 'Tre trædesten af pap ligger på gulvet. På den første siger man nej, så alle hører det, på den anden går man væk, og på den tredje stiller man sig hos en voksen og fortæller. Alle går turen én gang, og du er den voksne, der siger: »Tak, fordi du siger det. Jeg hjælper dig.« Prøv også, at den første voksne har travlt. Så går man videre til en anden! Bagefter tegner eleverne rundt om deres hånd og giver hver finger et navn.',
      note: {
        mistake: '»Hvis jeg ikke sagde nej, er det min egen skyld.« Den tanke får børn til at tie stille, og derfor skal den siges højt og modsiges her.',
        words: '»Nogle gange kan man ikke få lyden ud, og nogle gange kan man ikke komme væk. Det er aldrig barnets skyld. Man må fortælle det bagefter, også når der er gået lang tid.«',
        watch: 'Kan et barn ikke finde navne til fingrene, så sig: »Du må altid komme til mig.« Kom tilbage til barnet senere på dagen. Fingrene behøver ikke at være familie; sundhedsplejersken, en pædagog og en nabo tæller også. BørneTelefonen 116 111 har åbent hele døgnet. Det koster ikke noget at ringe, og man behøver ikke at sige sit navn. Spil aldrig den, der gør noget forkert. ' + UNDER,
      },
    },
    '1:my-privacy': {
      title: 'Privat: min krop, mine tanker og mine ting',
      objective: 'Eleven skelner mellem det, der er for alle, og det, der er privat, og viser, hvordan man spørger om lov.',
      routine: 'Stil dig bag en dør. En elev skal ind til dig, og det må gerne gå galt først: Eleven braser ind, og du bliver forskrækket. »Hvad manglede der?« Bank på, vent, og hør efter. Leg det i små grupper med en stol som dør. Bagefter lægger du et par af dine egne ting på bordet, og klassen spørger, hvad de må låne. Du siger ja til blyanten og nej til kalenderen, og det er lige venligt begge gange.',
      note: {
        mistake: 'Privat og hemmeligt er det samme. Så tror eleven, at noget, der gør ondt i maven, også er privat. Det private bestemmer man selv over, men den slags hemmelighed må man altid fortælle.',
        words: '»Må jeg læse det, du har skrevet?« »Nej.« »Okay.« Vis, at et nej var nok.',
        watch: 'Se efter, om alle døre til toiletterne kan låses, før I taler om det, og få en ødelagt lås lavet. Tager klassen billeder med en tablet, så spørger I hver gang, også når det bare er for sjov. Lægen er undtagelsen, der skal siges højt: Lægen fortæller hvorfor, og en voksen, barnet kender, er med. Hold jer til arket og legen, og spørg ikke til nogens dagbog. ' + UNDER,
      },
    },
    '1:online-feels-wrong-get-help': {
      title: 'Noget på nettet føles forkert',
      objective: 'Eleven ved, hvad man gør, når noget på en skærm føles forkert: lægger den fra sig, henter en voksen og fortæller det.',
      routine: 'Mal en mobil på et stykke pap, og klip et vindue i den. Gennem vinduet trækker du tegninger: en hundehvalp, et fodboldmål og så et væsen med alt for mange tænder. »Hvad gør hænderne nu?« Alle øver det: vend den om, rejs dig, gå. Gør det tre gange, til det sidder i kroppen. Spil til sidst den voksne, som ikke bliver sur, men siger: »Godt, du kom.«',
      note: {
        mistake: 'Barnet tror, at det får skæld ud eller mister tabletten, hvis det siger noget.',
        words: '»Får jeg skæld ud?« »Nej. Du har ikke gjort noget forkert ved at se det. Jeg er glad for, at du kom.«',
        watch: 'Vis aldrig noget, der er rigtig uhyggeligt, og spørg ikke rundt om, hvad børnene har set. Fortæller et barn om noget, det er blevet bange for, så trøst først, og tal om det bagefter. Har en fremmed voksen skrevet til barnet, så gem beskederne med et billede af skærmen, og kontakt politiet på 114. Fortæl hjemmene, hvad I har øvet, så de kan gøre det samme. ' + UNDER,
      },
    },
    // ---------- Stedet, hvor vi bor (skoleuge 34-40) ----------
    '1:explore-the-neighbourhood': {
      title: 'På opdagelse i lokalområdet',
      objective: 'Eleven lægger mærke til ting på en tur, sætter kryds ved dem og siger, om de er natur eller lavet af mennesker.',
      routine: 'Hver gruppe får en ramme af pap at kigge igennem. I går en halv time og standser fire steder, og hvert sted vælger gruppen ét billede at ramme ind. Hvem har lavet det: naturen eller et menneske? I den anden lektion går turen til noget, der er gammelt: et årstal på en gavl, en sten med navne eller en vej, der hedder noget mærkeligt. »Hvem mon hed vejen efter?« Ring til det lokale arkiv, og spørg.',
      note: {
        mistake: 'Et plantet træ i en krukke er lavet af mennesker, siger nogen, for det har kommunen sat. Det er en god tanke. Træet er vokset selv, men pladsen er bestemt.',
        words: '»Kunne den være her, hvis der aldrig havde været mennesker?« »Ja!« »Hvad så med bænken ved siden af?«',
        watch: 'Alle har vest på, der går en voksen forrest og en bagest, og I har på forhånd aftalt, hvor I går over vejen. Ved vand står en voksen mellem børnene og kanten. Går turen gennem højt græs, så bukserne ned i strømperne, og besked til hjemmene om flåter. Arket og en plade at skrive på kommer med ud. Der er ikke noget at skamme sig over, hvis nogen bor i et af de huse, I ser på, så tal pænt om dem alle.',
      },
    },
    '1:map-key#kort-og-signaturforklaring': {
      title: 'Kort og signaturforklaring',
      objective: 'Eleven bruger signaturforklaringen til at finde og tælle tegnene på et kort.',
      routine: 'Se klassen fra loftet! Tegn den på tavlen, som en flue ville se den, og find på et tegn for stol, bord og papirkurv. Skriv, hvad tegnene betyder, i en ramme ved siden af. Nu kan enhver læse kortet, også en, der aldrig har været her. Gem en bamse, og sæt et kryds på kortet. Når den er fundet, gemmer eleverne den for hinanden.',
      note: {
        mistake: 'Tegnene bliver talt i rammen også, og så er der én for mange af hver.',
        words: '»Hvad er rammen til?« »Den siger, hvad det betyder.« »Er der så et træ dernede?« »Nej!«',
        watch: 'Træ og busk ligner hinanden på arket: Træet er stort og takket, busken er lille. Lad eleven sætte en prik på hvert tegn, der er talt. N og pilen i hjørnet betyder nord, og mere behøver I ikke om det i dag. Hent et rigtigt kort over jeres by til at slutte af med.',
      },
    },
    '1:our-town-places': {
      title: 'Steder i vores by',
      objective: 'Eleven fortæller, hvad man gør på nogle steder i en by, og finder ud af, hvor man skal hen med et bestemt ærinde.',
      routine: 'Klassens fire hjørner er apotek, posthus i butikken, svømmehal og plejehjem. Du har otte sedler med ærinder i en hat, og eleverne går hen, hvor de vil have hjælp: »Jeg har hoste.« »Jeg skal sende en pakke til min fætter.« I den anden lektion tager I et kort over kommunen frem og sætter en nål i hvert sted, nogen kender. »Hvem arbejder der, når vi sover?« Skriv et brev til et af stederne med ét rigtigt spørgsmål.',
      note: {
        mistake: 'Rådhuset er kongens hus, for det er det største og har et tårn.',
        words: '»Hvem bestemmer, om vi får en ny legeplads?« »Kommunen.« »Og hvor finder vi dem?«',
        watch: 'Ikke alle byer har en station eller et rådhus. Sig, hvor det nærmeste er, og hvordan man kommer dertil. I en by og på landet hedder det samme sted ikke altid det samme, for eksempel sportsplads og fodboldbane.',
      },
    },
    '1:many-jobs-one-good': {
      title: 'Mange jobs, ét rugbrød',
      objective: 'Eleven fortæller vejen fra mark til rugbrød og nævner nogle af dem, der arbejder undervejs.',
      routine: 'Hver elev får en håndfuld rugkerner og to sten. Knus, blæs, og se: Der er lidt mel! »Hvor længe skal vi blive ved for at få til ét brød?« I den anden lektion bager I. Rør, vent, og kig: Dejen er vokset, mens ingen rørte den. Tag forklæder på efter hinanden, ét for hvert job, og send brødet fra hånd til hånd. Hvis ét menneske træder ud af rækken, hvad mangler der så på bordet?',
      note: {
        mistake: 'Bageren laver det hele. Marken og møllen er for langt væk til at være med. Og chaufføren er der ingen, der har tænkt på.',
        words: '»Hvor fik bageren melet fra?« »Butikken.« »Og hvem kom med det til butikken?«',
        watch: 'Spørg hjemmene om allergi og cøliaki, før I bager og smager: Der er gluten i rug. Melstøv kan irritere, så knus over en bakke, og luft ud. Ovnen og de varme plader er dit område alene. Har I ikke en ovn, så besøg en bager, eller bag på en anden måde i skolens køkken. Rå dej bliver ikke spist, og hænderne bliver vasket både før og efter.',
      },
    },
    '1:caring-for-places': {
      title: 'Vi passer på vores sted',
      objective: 'Eleven finder affald på et billede og i virkeligheden og fortæller, hvad man kan gøre for et sted.',
      routine: 'Vælg et sted, der er jeres resten af året: et hjørne af skolegården, en sti eller et stykke strand. Gæt først, hvor meget der ligger, og gå så i gang med handsker og tænger. Læg det hele på et lagen, og sortér det. Hvad var der mest af? I den anden lektion laver I noget for stedet: et skilt, et insekthotel, en kost på en krog. Spørg pedellen, hvad der er mest brug for.',
      note: {
        mistake: 'Det er ikke mig, der har smidt det, så det er heller ikke mig, der skal samle det op.',
        words: '»Hvem bruger stedet i morgen?« »Vi gør.« »Er det så ikke lige meget, hvem der tabte det?«',
        watch: 'Glasskår, kanyler og skod rører børnene ikke; de bliver stående og kalder på dig. Alle vasker hænder bagefter. Går I ud i højt græs, så er bukserne i strømperne, og hjemmene får besked om flåter. Affaldsindsamlingen er om foråret, og I kan melde jer til den næste.',
      },
    },
    '1:denmark-first-map': {
      title: 'Danmark på kortet: Jylland og de mange øer',
      objective: 'Eleven finder Jylland, Fyn, Sjælland og Bornholm på et kort og viser, hvor klassen selv bor.',
      routine: 'Læg Danmark på gulvet af sjippetove: ét stort for Jylland og ét for hver af de store øer. Vend det, så nord vender den rigtige vej i lokalet. »Gå fra det største stykke land til den mindste ø!« »Kør et sted hen, hvor man kan komme uden at sejle!« I den anden lektion bygger I broerne af linealer og sender en legetøjsbil fra den ene side til den anden. Sæt til sidst en rød knap dér, hvor jeres egen skole ligger.',
      note: {
        mistake: 'Hele Danmark er øer. Eller også er det hele fastland, hvis man bor midt i Jylland. Se dér, hvor Jylland hænger sammen med Tyskland.',
        words: '»Hvor kan du gå tørskoet ud af landet?« »Her.« »Så er det ikke en ø. Det er en halvø.«',
        watch: 'Jylland siger man i, og øerne siger man på: i Jylland, på Fyn. Det skal øret vænne sig til. Bornholm har på mange kort sin egen ramme, så vis, hvor den ligger i virkeligheden. Færøerne og Grønland er også med i rigsfællesskabet, men de ligger langt mod nordvest og er ikke på dette kort. Sæt også en nål i de steder i verden, hvor nogen i klassen har familie, hvis de selv vil fortælle det.',
      },
    },
    '1:symbols-of-denmark': {
      title: 'Flaget, kongen og dronningen',
      objective: 'Eleven kender Dannebrog, kan tegne det rigtigt og ved, hvem der er Danmarks konge og dronning.',
      routine: 'På jagt efter rødt og hvidt! Hvem kan finde flaget herinde uden at gå ud: på en pakke smør, på en tegning, i en bog? Fold så et stykke rødt papir, og læg to hvide strimler på det. Flyt den lodrette frem og tilbage, til klassen råber stop, og sammenlign med et rigtigt flag. Går I ud bagefter, kan I se, hvem i byen der flager i dag, og gætte på hvorfor.',
      note: {
        mistake: 'Korset kommer til at sidde lige i midten, for det ser pænest ud.',
        words: '»Hvor er der mest rødt: ved stangen eller ude i enden?« »Ude i enden.« »Så skal korset hen mod stangen.«',
        watch: 'Kongen hedder Frederik 10., og dronningen hedder Mary; mange børn har hørt om den gamle dronning, og det kan I tale om. Flaget er til fødselsdage for alle, der har lyst, uanset hvor familien kommer fra. I minibogen »Vi hejser flaget« på niveau F fylder farfar halvfjerds, og flaget går op. Har klassen flere flag, der betyder noget, så er der plads til dem på væggen.',
      },
    },
  },
};

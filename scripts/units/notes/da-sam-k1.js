'use strict';
/** Noter til den voksne, fællesskab og hverdag i børnehaveklassen, forløb 1-3: klassen, trafik og rettigheder (Daily Teaching System, 2026-12-29). Skrevet på dansk med arkene ved siden af. */
const UNDER = 'Fortæller et barn om vold eller andre overgreb, så lyt roligt, spørg ikke ud, og lov ikke at holde det hemmeligt. Skriv barnets egne ord ned, og underret straks kommunen. Pligten er din egen, også når du har talt med din leder. Peger mistanken på en forælder, er det kommunen, der taler med hjemmet, ikke dig. Er barnet i fare nu, så ring 112.';
module.exports = {
  loc: 'da',
  points: {
    // ---------- 1. Vores klasse (skoleuge 1-6) ----------
    'K:me-and-a-friend': {
      title: 'Her er jeg, og her er du',
      objective: 'Barnet fortæller noget, det kan lide, lytter til en anden og finder noget, de har til fælles.',
      routine: 'Læg en stor ring af tov på gulvet. »Alle, der kan lide rugbrød, hopper ind.« »Alle, der kan lide at blive våde.« Ringen er snart fuld og snart helt tom, og børnene ser, hvem der står ved siden af dem. Den anden dag får de en makker og et stykke snor. Hver gang de opdager noget, de begge kan lide, slår de en knude på snoren. Hæng snorene op i vinduet, også dem med en enkelt knude.',
      note: {
        mistake: 'Barnet svarer det samme som den, der sidder ved siden af, fordi det er trygt. Det gør ingenting i den første uge. Senere kan I øve at lukke øjnene, mens man vælger.',
        words: '»I valgte ikke det samme. Så ved du noget nyt om din makker.« »Hvad er det gode ved det?«',
        watch: 'Vi taler om, hvad man holder af, og aldrig om, hvordan nogen ser ud, eller hvad de har derhjemme. Et barn må sige »pas«. Er dansk nyt for barnet, kan det pege på billedet, og du siger ordet. ' + UNDER,
      },
    },
    'K:class-rules': {
      title: 'Vi laver vores egne regler',
      objective: 'Barnet er med til at finde på en regel for klassen og fortæller, hvorfor den er god at have.',
      routine: 'Leg en leg helt uden regler: en bold, og værsgo! Efter to minutter er der kaos, og nogen vil sige noget. Skriv det ned, præcis som det bliver sagt. Prøv igen med en regel, så med to. Den anden dag vælger I de fire vigtigste af det, der står på papiret, og to børn tegner hver sin. Alle dypper en finger i maling og sætter den under. Reglerne hænger i børnehøjde, for det er børnene, der skal bruge dem.',
      note: {
        mistake: 'En regel begynder med »ikke«, mener de fleste. Så ved man, hvad man skal holde op med, men ikke, hvad man så skal.',
        words: '»Man må ikke løbe. Godt, hvad gør vi så på gangen?« »Vis mig den, som den skal være.«',
        watch: 'Brug aldrig et bestemt barn som eksempel på en regel, der er brudt. Reglerne gælder også for dig, og børnene lægger mærke til det. Se på dem igen efter efterårsferien, for en af dem er måske blevet overflødig.',
      },
    },
    'K:places-on-the-school-map': {
      title: 'På opdagelse i skolen',
      objective: 'Barnet finder rundt til de vigtigste rum på skolen og fortæller, hvad man laver der.',
      routine: 'Klassens bamse er blevet væk, og den har lagt spor. Følg pilene af kridt fra dør til dør. Ved hver dør lytter I først og gætter, hvad der er bagved, og derinde ligger et nyt spor. Den anden dag er det børnene, der viser vej. Et par går forrest og fører klassen hen til toilettet, skolegården eller biblioteket uden at sige, hvor turen går hen. Hæng et billede af hver dør op på en lang rulle papir, og tegn gangen imellem dem.',
      note: {
        mistake: 'Skolen er ét rum med mange døre, og alle gange er ens. Barnet husker vejen som en række ting, det kan se: det store billede, trappen, døren med klistermærket. Det er en fin måde at finde vej på.',
        words: 'Lad barnet gå foran, og sig så lidt som muligt. »Hvad kommer efter det store billede?«',
        watch: 'Begynd med toilettet, og vis også, hvordan døren låses, og hvordan man kommer ud igen. Nogle holder sig hele dagen, fordi de ikke tør spørge. Kig ind et sted, hvor de store går, så de er knap så store bagefter. Minibogen »Første skoledag« passer til ugen.',
      },
    },
    'K:school-helpers': {
      title: 'De voksne på vores skole',
      objective: 'Barnet kender nogle af de voksne på skolen, siger, hvad de laver, og kan bede dem om hjælp.',
      routine: 'Inviter to voksne ind i kredsen, som børnene kun har set på gangen, for eksempel pedellen og en af dem, der gør rent. De tager en ting med i en pose. Børnene gætter, hvad den er til, før den bliver vist. Øv bagefter at banke på en dør og sige en hel sætning: »Hej, jeg hedder Ali. Jeg har brug for hjælp.« Lav en væg med tegninger af de voksne og deres navne, og hæng den ved døren.',
      note: {
        mistake: 'Læreren bor på skolen, og pedellen er hans far. Børn sætter det sammen, de ser, og det bliver tit meget sødt.',
        words: '»Hvem ville du gå til, hvis din støvle sad fast i mudderet?« Og hvis de er i tvivl: »Den voksne, der er nærmest.«',
        watch: 'Spørg de voksne, hvad de gerne vil kaldes. ' + UNDER,
      },
    },
    'K:school-day-and-sfo': {
      title: 'Skole og SFO',
      objective: 'Barnet fortæller, hvad der sker i skoletiden, og hvad man kan lave bagefter.',
      routine: 'Hæng dagen op på en tørresnor som et tog med vogne: samling, leg, frokost, en time i salen. En lille bamse med klemme rykker en vogn frem, hver gang I skifter. Når den sidste vogn er kørt, er skolen slut, og her deler sporet sig. Nogle tager til SFO, nogle bliver hentet, og nogle går i klub eller hjem til en ven. Lad en voksen fra SFO komme forbi og fortælle, hvad der sker i eftermiddag.',
      note: {
        mistake: '»Er det nu, jeg skal hjem?« Klokken siger ikke barnet noget, så hver pause ligner slutningen på dagen.',
        words: '»Hvor sidder bamsen nu? Hvor mange vogne er der, før du bliver hentet?«',
        watch: 'Ikke alle går i SFO, og det kan have med penge at gøre. Tal om det som to lige gode veje. Læg mærke til, hvem der bliver urolig hen mod slutningen af dagen; de har brug for at vide, hvem der henter.',
      },
    },
    'K:kind-words': {
      title: 'Ord, der er rare at få',
      objective: 'Barnet hører forskel på venlige og uvenlige ord og siger noget venligt til en anden.',
      routine: 'Pust en ballon op, og kald den Bodil. Hver gang nogen siger noget rart til den, puster du lidt mere i; siger du selv noget surt, siver der luft ud, og hun bliver helt slap. Lad børnene redde hende. Sig derefter den samme sætning med tre stemmer: »Flyt dig lidt.« Den kan være venlig, og den kan være grim. Slut med, at alle giver en sætning videre til den næste i kredsen, som en gave med sløjfe på.',
      note: {
        mistake: 'Barnet siger noget grimt og griner, for så er det »bare for sjov«. Se på den anden. Er der kun en, der ler, er det ikke for sjov.',
        words: '»Hvordan lyder det, hvis du siger det, så hun får lyst til at svare?«',
        watch: 'Lån ikke eksempler fra det, der skete i frikvarteret. Nogle børn kan ikke tage imod ros, så lad dem vælge et high five eller et nik i stedet for. ' + UNDER,
      },
    },
    'K:making-a-new-friend': {
      title: 'Må jeg være med?',
      objective: 'Barnet viser, hvordan man kan komme med i en leg, og hvordan man tager imod en, der spørger.',
      routine: 'Lad to dukker lege med biler på et bord. En tredje dukke kommer listende. Den står lidt, den kigger, og den ved ikke, hvad den skal gøre. Stop, og lad børnene hviske den noget i øret. Prøv deres forslag, også dem, der ikke virker: at tage en bil og at råbe højt. Bagefter går klassen ud i tre hold med hver sin leg, og undervejs er der altid nogen, der skifter hold ved at spørge.',
      note: {
        mistake: 'At være med er at gøre noget vildt, så de andre ser en. Barnet vælter tårnet og forstår ikke, hvorfor de bliver sure.',
        words: 'Øv en sætning, der er let at sige ja til: »Skal jeg hente klodser til jer?« Og en, når det er dig, der leger: »Du kan være den, der kører.«',
        watch: 'Får et barn nej, er det dig, der hjælper; det skal det ikke klare alene. Se i de næste dage efter, hvem der går rundt for sig selv. Minibogen »Den nye i klassen« på niveau E kan læses højt. ' + UNDER,
      },
    },
    'K:put-materials-back': {
      title: 'Alting har et sted at bo',
      objective: 'Barnet lægger tingene på plads, når det er færdigt, og viser andre, hvor de hører til.',
      routine: 'Flyt om på fem ting, inden børnene kommer: en sko i tegneskuffen, et puslespil på vasken. »Der er noget galt herinde.« Børnene er vagter og retter op. Så laver I skilte til hylder og kasser med tegninger, og hvert barn tegner skiltet til det, det helst vil lege med. Prøv oprydningen med en sang. Når sangen er slut, står I stille og lytter til, hvor pænt der er.',
      note: {
        mistake: 'At rydde op er at få det væk. Alt ryger i den kasse, der er tættest på, og næste dag er det hele blandet. Skiltet er til at se på, mens hånden stadig holder tingen. Vis det et par gange, så går det af sig selv.',
        words: '»Hvor bor den?« spørger du, og så venter du.',
        watch: 'Hylder i børnehøjde gør mere end mange ord. Fem minutter før tid siger du til, så ingen bliver revet ud af legen.',
      },
    },
    // ---------- 2. Sikkert i trafikken (skoleuge 7-12) ----------
    'K:road-safety': {
      title: 'Rød, gul og grøn',
      objective: 'Barnet ser på lyskurven og fortæller, om man skal stå eller gå.',
      routine: 'Stil en lyskurv af pap med tre låg i gymnastiksalen. Børnene går, triller og kører på tværs, og du åbner et låg. Ved rødt fryser de. Grønt betyder ikke bare løb: De ser sig først for til begge sider og går så. Den anden dag tager I refleksveste på og går hen til en rigtig lyskurv. Stå der i fem skift, og lad børnene sige højt, hvad manden viser. Se også, hvad der sker med bilerne imens.',
      note: {
        mistake: 'Grøn mand betyder, at der ikke kommer biler. Barnet går ud uden at kigge, for lampen har jo sagt ja. Men biler, der drejer, har også grønt.',
        words: '»Manden siger, at du må. Hvad siger dine øjne?« »Hvad kunne komme rundt om hjørnet?«',
        watch: 'Farverne kan være svære at skelne for nogle, så sig også, hvor lampen sidder: øverst rød, nederst grøn. Hav en voksen for hver fire eller fem børn på turen, og gå fast to og to.',
      },
    },
    'K:road-safety#stop-ved-kantstenen-hvor-gaar-vi': {
      title: 'Stop ved kantstenen',
      objective: 'Barnet stopper ved kanten, ser til begge sider, lytter og finder et godt sted at gå over.',
      routine: 'Tegn en vej med kridt i skolegården, hvor kanten er tyk og hvid. Tæerne standser, før de rører den, hver eneste gang, også når bolden triller. Se til venstre, til højre og til venstre igen, og lyt. Lad to børn på løbehjul være biler. Den anden dag går I ud på en stille vej og finder kantsten, og en ad gangen viser børnene det for dig. Gå bare over det samme sted ti gange. Det er sådan, det bliver til en vane.',
      note: {
        mistake: 'Hovedet drejer, men øjnene er ikke med. Barnet har lært bevægelsen udenad og går lige meget hvad. Vent et øjeblik, og bed det sige, hvad det så.',
        words: '»Hvad så du til den side?« »En rød bil.« »Så venter vi på den.«',
        watch: 'Børn i den alder kan ikke bedømme, hvor hurtigt en bil kommer, uanset hvor dygtige de er til resten. Derfor går de sammen med en voksen. Er der ingen forældre, der kan komme med på turen, så del holdet, og tag to ture.',
      },
    },
    'K:school-way-practice': {
      title: 'Min vej til skole',
      objective: 'Barnet fortæller om sin vej til skole og viser, hvor man skal stoppe og passe på.',
      routine: 'Byg kvarteret i sandkassen med mælkekartoner som huse. Hvert barn lader en figur gå fra et hus til skolen og fortæller undervejs, hvad den kommer forbi. Den anden dag går I den strækning, som flest børn kender, nemlig de sidste hundrede meter ind mod skolen. Giv hvert par et kort med et mærke af rødt papir. Det rækker de op, når de mener, at her skal man standse. Tag billeder af de steder, og hæng dem ved døren.',
      note: {
        mistake: 'Den korteste vej er den bedste, og bussen holder øje med mig. Når bussen standser, går man lige foran den, for man kan jo se den så godt.',
        words: '»Kan chaufføren se dig, når du står der? Sæt dig herop, og se selv.« Prøv det i en parkeret bil med en voksen.',
        watch: 'Send et billede af de svære steder hjem, så familien kan øve på vej i skole. Det er dem, der afgør, hvornår barnet kan gå alene. Spørg ikke, hvor nogen bor, mens de andre hører på det. Minibogen »Vi cykler til skole« kan læses to og to.',
      },
    },
    'K:safety-gear': {
      title: 'Hjelm, sele og refleks',
      objective: 'Barnet fortæller, hvad hjelm, sele og refleks er godt for, og viser, hvordan hjelmen skal sidde.',
      routine: 'Læg et æg i en lille æske med vat og et andet i en tom. Tab dem begge fra bordhøjde over en bakke. Så er alt sagt om hjelme. Saml de hjelme, I kan låne, og øv jer foran spejlet: To fingre over øjenbrynene, remmen under hagen, og kan du stadig gabe? Sæt så stole op i rækker som en bus. Ingen kører, før det sidste klik er hørt, og klik skal man lave med tungen.',
      note: {
        mistake: 'Hjelmen er til at se sej ud i, så den sidder bag på hovedet. Den korte tur tæller heller ikke rigtig.',
        words: '»Mærk på panden. Er der plads til to fingre eller til en hel hånd?«',
        watch: 'Del ikke hjelme, hvis der er lus i klassen. Hjelmen kommer af, før man klatrer. Har en familie ikke råd til en, kan skolen eller kommunen måske hjælpe, så spørg stille. Et barn sidder i autostol eller på selepude, til det er mindst 135 cm.',
      },
    },
    'K:safe-places-to-play': {
      title: 'Et godt sted at lege',
      objective: 'Barnet fortæller, hvor det er godt at lege, og hvilke steder man holder sig fra uden en voksen.',
      routine: 'Gå hele skolens grænse rundt med hånden på hegnet eller hækken. Her går vores streg. Stop de steder, hvor det bliver interessant: ved lågen, ved containeren og ved bakken ned mod vejen. Børnene stiller sig og viser med armene, om det er et sted at lege. Lad dem tegne et mærke, der betyder »her«, og et, der betyder »vent«. Mærkerne bliver hængt op, hvor de hører til.',
      note: {
        mistake: 'Et sted er farligt, når der ligger noget farligt på det. Stille vand, tynd is og et tog, der ikke er kommet endnu, ser bare fredeligt ud.',
        words: '»Hvad kan der ske her, som man ikke kan se nu?«',
        watch: 'Tal roligt, og slut altid med, hvor man så kan lege, for en lang liste over farer gør bange børn bange og modige børn nysgerrige. Den, der har mistet nogen ved en ulykke, skal kende emnet i forvejen, så ring hjem.',
      },
    },
    'K:my-home-address': {
      title: 'Hvor bor jeg?',
      objective: 'Barnet kan sige sit navn og sin adresse til en voksen, det stoler på.',
      routine: 'Klassens bamse har fået et brev, men postbuddet kan ikke finde den. Der står kun »Til Bamse« på kuverten. Hvad mangler der? Giv den en adresse i klassen, Vindueskarmen 14, og send et brev afsted. Vis så skolens egen adresse, og lær den som et lille vers med klap. Bagefter går du rundt og hører hvert barns egen, ansigt til ansigt, mens de andre bygger huse med numre på.',
      note: {
        mistake: '»Jeg bor hos mor.« »Jeg bor i det gule hus.« Begge dele er sandt, og ingen af dem hjælper et bud.',
        words: '»Hvad hedder vejen? Hvad står der på døren?« Gem resten til næste uge. »Hvordan ville bamsen finde hjem til dig?«',
        watch: 'Adressen er privat: Den siges kun til dig og hænger ikke på væggen. Nogle har to, nogle bor på et krisecenter eller et asylcenter, og nogle familier holder den hemmelig. Tjek skolens oplysninger først, og lad i så fald barnet bruge skolens adresse. ' + UNDER,
      },
    },
    'K:emergency-112': {
      title: 'Vi ringer 112',
      objective: 'Barnet ved, at man henter en voksen først, og at man ringer 112, når nogen er i fare.',
      routine: 'Tegn en telefon på et stykke pap til hvert par. Den ene er alarmcentral, og den anden ringer. Du giver dem en situation: »En mand er faldet ned fra en høj stige.« Centralen spørger roligt, hvad der er sket, og hvor det er, og begge trykker et, et, to med fingeren. Leg også det modsatte: Snørebåndet er gået op. Så siger centralen venligt, at det klarer I selv. Slut med at synge skolens adresse, for den skal man kunne sige.',
      note: {
        mistake: 'Nummeret hedder elleve hundrede og tolv, og politiet kommer, hvis man har været uartig. Barnet kan derfor være bange for at bruge det. Sig, at det er til hjælp og til ingenting andet.',
        words: 'Lad et barn stille spørgsmålet: »Er nogen i fare?« Er svaret nej, kan I tage det med ro. »Hvor er du?« er det næste.',
        watch: 'Øv kun på papir, for en rigtig telefon kan ringe op. Et barn, der har ringet, fordi det var bange, får aldrig skældud. Er en i klassen kørt i ambulance for nylig, så tal med hjemmet før timen. ' + UNDER,
      },
    },
    'K:when-someone-gets-hurt': {
      title: 'Av! Så hjælper vi',
      objective: 'Barnet bliver hos den, der har slået sig, og sørger for, at der bliver hentet en voksen.',
      routine: 'Spil det langsomt som en film. Bamsen falder ned fra stolen. Et barn sætter sig hos den og siger noget rart, og et andet løber til dig og fortæller, hvor det er sket. Du kommer med tasken. Spol tilbage, og byt roller. Vis derefter, hvad der er i førstehjælpskassen, og lad børnene lægge et koldt håndklæde på en bule, der er malet på en ballon. Alle får til sidst et plaster, bare fordi det er så rart at få et.',
      note: {
        mistake: 'Alle løber efter hjælp på en gang, og så er der ingen tilbage hos bamsen. Eller alle bliver stående i en ring og kigger.',
        words: '»Et barn bliver, og et barn henter.« Tag det med på fingrene: tommelfinger, pegefinger.',
        watch: 'Blod rører kun den voksne ved, og med handsker på. Har et barn slået hovedet, så hold øje med det resten af dagen, og giv besked hjem. Bliver det sløvt, eller kaster det op, så søg læge. Vågner nogen ikke, ringer du 112. ' + UNDER,
      },
    },
    // ---------- 3. Rettigheder og fællesskab (skoleuge 13-18) ----------
    'K:fair-for-everyone': {
      title: 'Er det fair?',
      objective: 'Barnet deler noget, så alle får lige mange, og fortæller, at fair også kan være, at nogen får hjælp.',
      routine: 'Del knapper ud, helt skævt: fem til en, en til en anden og ingen til dig selv. Vent. Der går ikke længe, før nogen protesterer, og så er det børnene, der skal dele om. »Hvordan kan alle se, at det passer?« Kom bagefter med tre plastre. Skal alle have et, eller er det dem med en skramme? Prøv også at stille tre børn bag et hegn, hvor den ene ikke kan se over. Hvem skal have skamlen?',
      note: {
        mistake: 'Fair er, når jeg får det samme som de andre, eller lidt mere. At en anden har brug for noget særligt, ser ud som snyd.',
        words: '»Hun fik skamlen, og du fik ingen. Kan I begge to se nu?«',
        watch: 'Du bliver holdt øje med hele ugen, så fortæl højt, hvorfor du giver nogen mere tid eller mere hjælp. Brug ikke mad, som nogen ikke kan tåle. Har et barn en støtteperson, så vælg et andet eksempel.',
      },
    },
    'K:wants-needs': {
      title: 'Må have eller vil have',
      objective: 'Barnet fortæller, hvad man har brug for for at leve, og hvad man gerne vil have, fordi det er sjovt.',
      routine: 'I skal på en øde ø. Tegn båden på gulvet; der er plads til fire ting. Tilbyd børnene et tæppe, en krone af guld, en dunk vand, et brætspil, en pose mel og en tromme. Alle taler for det, de vil have med, og så bliver der stemt. Sejl afsted, og leg første nat på øen. Det bliver koldt, og nogen er tørstig. Hvis båden må hente en ting til, hvad skal det så være?',
      note: {
        mistake: 'Alt det, jeg rigtig, rigtig gerne vil have, er et behov. En is på en varm dag er der ikke meget tvivl om. Andre bliver flove over at ønske sig noget, når det nu ikke er vigtigt, og det skal de ikke.',
        words: '»Kan du leve en uge uden?« »Og bliver du glad, når du får det?« Begge spørgsmål er i orden.',
        watch: 'Et barn i klassen kan mangle noget af det, der ligger i den ene bunke. Tal derfor om øen og om bamsen og ikke om, hvad nogen har derhjemme. Det er de voksne, der skal sørge for behovene.',
      },
    },
    'K:rights-of-every-child': {
      title: 'Alle børn har rettigheder',
      objective: 'Barnet nævner noget, alle børn har ret til, og fortæller, hvorfor det er vigtigt.',
      routine: 'Bær en kuffert ind, og sig, at den tilhører alle børn i hele verden. Tag en ting op ad gangen: en ske, et plaster, en sut, et navneskilt, en bog. Hvert barn får lov at holde en og sige, hvad den kan betyde. De, der har svært ved ordene, viser det. Den anden dag er der fest for rettighederne. Lav et tog gennem skolen med tegninger på pinde, og stop ved kontoret, og vis dem til lederen.',
      note: {
        mistake: 'Rettigheder er noget, man får, når man har været sød. Eller det er noget, de børn mangler, der bor langt væk.',
        words: '»Den gælder også, når du er sur.« »Den gælder for dig, og den gælder for ham.«',
        watch: 'Børnerettighedsdagen er den 20. november, så læg festen der. Danmark har skrevet under på børns rettigheder sammen med næsten alle lande i verden. Fortæller et barn, at det mangler mad eller ro derhjemme, så lyt, og tag det alvorligt. ' + UNDER,
      },
    },
    'K:different-and-equally-good': {
      title: 'Forskellige og lige gode',
      objective: 'Barnet fortæller, hvad det selv og andre kan lide og kan, og at man er lige meget værd.',
      routine: 'Dyp tommelfingre i stempelfarve, og sæt dem på et langt ark. Se på dem med lup: Ikke to er ens i hele klassen, og de er tommelfingre alle sammen. Gør hvert aftryk til en figur med arme og ben. Den anden dag laver I et orkester af gryder, rasleæg, stemmer og fødder. Alle prøver alt og bliver ved det, de kan lide. Tag en lyd væk ad gangen, og hør, hvad der mangler.',
      note: {
        mistake: '»Hun kan ikke gå, så hun kan ikke være med.« Barnet ser det, der er anderledes, og fylder resten ud selv.',
        words: '»Hvad er det, hun godt kan lide?« Svar også på det, barnet spørger om, kort og uden at hviske: »Det er en kørestol. Med den kommer man hurtigt frem.«',
        watch: 'Har et barn i klassen briller, høreapparat eller noget helt tredje, bestemmer barnet og familien, om det skal fortælles. Brug aldrig nogen som eksempel. Hudfarve, krop og tøj taler vi venligt om; bliver der grinet, så sig fra med det samme, og tal videre med den, der grinede, bagefter. ' + UNDER,
      },
    },
    'K:children-conference': {
      title: 'Børnemøde: Vi bestemmer noget sammen',
      objective: 'Barnet kommer med et forslag, lytter til de andres og stemmer om det.',
      routine: 'Ring med en klokke, og åbn mødet. Der er en ordstyrer med hat, og en blød bold går rundt: Kun den, der holder den, taler. Emnet er rigtigt og kan lade sig gøre i morgen, for eksempel hvilken bog I skal læse, eller hvor I skal spise. Den anden dag stemmer I med en lille sten i en skål. Tæl dem højt sammen, og gør det, I har stemt om, samme dag. Skriv resultatet i en mødebog med en tegning.',
      note: {
        mistake: 'Man stemmer på det, ens bedste ven stemmer på. Barnet tror også tit, at den, der taler højest, har vundet på forhånd. Lad dem derfor lægge stenen med ryggen til hinanden.',
        words: '»Vi hører lige dem, der ville noget andet. Hvad kan vi gøre for jer næste gang?«',
        watch: 'Tag kun ting op, som børnene virkelig kan bestemme. Stem aldrig om et barn, eller om nogen må være med. Er der nogen, der ikke har talt i tre møder, så spørg dem på forhånd, og lad dem tegne deres forslag.',
      },
    },
    'K:things-for-everyone': {
      title: 'Alle kan være Lucia',
      objective: 'Barnet vælger selv, hvad det vil være i optoget, og siger, at farver og legetøj er for alle.',
      routine: 'Læg en bunke hvide skjorter, kroner, stjerner, sløjfer og lys med batteri på gulvet. Alle prøver to ting, før de vælger. Er der tre, der vil have krone på, laver I tre kroner. Mørklæg gangen, og øv jer i at gå så stille, at man kun hører sangen. Bagefter leger I videre med noget, man ikke plejer: En, der altid bygger, får en dukke i armene, og en, der altid tegner, får bilerne.',
      note: {
        mistake: '»Lucia skal have langt hår.« »Lyserød er for piger.« Det er noget, barnet har hørt eller set mange gange.',
        words: '»Man vælger selv.« Det er nok. Bliv ved med at sige det med samme rolige stemme.',
        watch: 'Den 13. december er luciadag, og optoget er dejligt for mange og for meget for nogle. At se på er også at være med. Brug kun lys med batteri. Fejrer en familie ikke Lucia derhjemme, så fortæl i god tid, hvad I laver. Minibogen »Lucia« ligger på niveau C.',
      },
    },
    'K:helping-others': {
      title: 'Skal jeg hjælpe dig?',
      objective: 'Barnet ser, at en anden har brug for noget, spørger først og hjælper så på en måde, der passer.',
      routine: 'Mim små uheld uden ord: Du kan ikke få lynlåsen op, du bærer for mange bøger, og du har tabt en vante. Børnene råber ikke. De kommer hen og spørger: »Skal jeg hjælpe dig?« En gang imellem svarer du nej tak, og så går de igen. Lav en hjælpekrukke med papirhjerter. Når nogen er blevet hjulpet, lægger de selv et hjerte i og fortæller, hvad der skete, hvis de har lyst.',
      note: {
        mistake: 'At hjælpe er at gøre det for den anden. En ivrig hjælper binder skoene på en, der lige var ved at lære det.',
        words: 'Hjælp med en hånd, ikke med to: »Vil du holde her, så trækker jeg?« »Eller vil du hellere selv?«',
        watch: 'Krukken er fælles; tæl ikke, hvem der har flest hjerter. Se efter dem, der altid hjælper og aldrig får bedt om noget selv. Store ting, sår og skænderier er de voksnes. ' + UNDER,
      },
    },
    'K:screen-feels-bad-get-help': {
      title: 'Når noget på skærmen er ubehageligt',
      objective: 'Barnet lægger skærmen væk og går til en voksen, når det ser eller hører noget, der ikke er rart.',
      routine: 'Lav en tablet af pap til hvert par. Du siger »pling«, og på jeres skærm er der kommet noget, der giver en klump i maven. I siger aldrig, hvad det er. Hænderne vender skærmen nedad, fødderne går hen til en voksen, og munden siger: »Jeg så noget, der ikke var rart.« Øv det fire gange, til det går af sig selv. Den, der er voksen i legen, har også en replik, og den er den vigtigste: »Det er godt, at du siger det.«',
      note: {
        mistake: 'Det er min egen skyld, for jeg trykkede på den. Barnet tier, så det ikke får skældud, eller så tabletten ikke bliver taget. En anden slags fejl er at slette det hele og lade, som om det aldrig skete.',
        words: '»Du har ikke gjort noget forkert.« »Vi kigger på det sammen.«',
        watch: 'Bed ikke nogen om at beskrive, hvad de har set, mens klassen hører på det. Har en fremmed skrevet, så gem et billede af beskeden, og spær for afsenderen. Er den truende, eller vil nogen have billeder af barnet, går den til politiet. BørneTelefonen er 116 111 og har åbent hele døgnet. Det koster ikke noget at ringe, og man behøver ikke at sige sit navn. ' + UNDER,
      },
    },
  },
};

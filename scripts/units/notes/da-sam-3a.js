'use strict';
/** Lærernoter, samfund, trafik og historie i 2. klasse: vi bestemmer sammen, trafik og førstehjælp, da bedsteforældrene var børn, venner, penge og job (Daily Teaching System, 2026-12-30). Skrevet på dansk med arkene ved siden af. */
const UNDER = 'Fortæller et barn om vold eller andre overgreb, så lyt roligt, spørg ikke ud, og lov ikke at holde det hemmeligt. Skriv barnets egne ord ned, og underret straks kommunen. Pligten er din egen, også når du har talt med din leder. Peger mistanken på en forælder, er det kommunen, der taler med hjemmet, ikke dig. Er barnet i fare nu, så ring 112.';
module.exports = {
  loc: 'da',
  points: {
    // ---------- 1. Vi bestemmer sammen (skoleuge 1-4) ----------
    '2:class-agreement': {
      title: 'Min mening, din mening: klassens aftale',
      objective: 'Eleven siger sin mening med en grund, lytter til en, der mener noget andet, og er med til at lave tre punkter til klassens aftale.',
      routine: 'Stil en stol i hvert af de fire hjørner: helt enig, lidt enig, lidt uenig, helt uenig. »Ferien er for kort!« siger du, og alle går hen til den stol, der passer. En fra hvert hjørne fortæller hvorfor, og man må flytte sig, hvis en andens grund er bedre. Fortsæt med noget om klassen: ro i timen, pladser, frikvarter. I den anden lektion skriver grupperne hvert sit forslag på en papstrimmel, som noget, man gør, ikke som noget, man lader være med. Klassen vælger tre, skriver under og sætter en dato i kalenderen, hvor I ser på aftalen igen.',
      note: {
        mistake: 'At være uenig er det samme som at være uvenner, tror mange. Så siger de det, bordet siger.',
        words: '»Jeg synes …, fordi …« og »jeg er uenig, fordi …«. Hæng dem op, og brug dem selv, når du skal forklare noget for klassen.',
        watch: 'Aftalen i 1. klasse handlede om regler på forskellige steder; nu skal klassen kunne begrunde dem. Hold det til tre punkter, for fem er der ingen, der husker. Når I bryder et af dem, så gå hen og læs det højt i stedet for at skælde ud.',
      },
    },
    '2:majority-decides-vote': {
      title: 'Flertallet bestemmer. Og de andre?',
      objective: 'Eleven tæller stemmer op i femmere, siger, hvad flertallet ville, og foreslår noget, man kan gøre for mindretallet.',
      routine: 'Der er kommet en ny bold i klassens kasse, og den skal have et navn. Saml forslag, vælg de to bedste, og stem med lukkede øjne og hånden oppe. To stemmetællere sætter streger på tavlen, og hver femte ligger på skrå. Klassen læser resultatet i kor. Så går du hen til dem, der tabte, og spørger, hvad de godt kunne lide ved deres navn. Kan noget af det bruges alligevel? Måske får bolden et mellemnavn.',
      note: {
        mistake: 'De, der taber, har stemt forkert, mener vinderne, og nu skal de tie stille.',
        words: '»I fik færre stemmer.« »I tog ikke fejl.« »Hvad er vigtigt for jer næste gang?«',
        watch: 'Lad afstemningen gælde noget, der bliver til noget i dag. Det dur ikke at stemme om venner, pladser eller en bestemt elev, og heller ikke om, hvorvidt nogen må være med. Er stemmerne lige mange, har klassen selv et problem at løse, og det klarer de fint. Hør på kontoret, om jeres elevråd har plads til et forslag fra 2. klasse.',
      },
    },
    '2:community-laws': {
      title: 'Love, vi alle følger',
      objective: 'Eleven skelner mellem en lov, der gælder for alle i Danmark, og en regel derhjemme, og nævner en lov, der passer på børn.',
      routine: 'Skriv ti regler på kort, og hæng snoren til vasketøj op tværs over klassen. Den ene ende er »alle i Danmark«, den anden er »kun hjemme hos nogen«. Eleverne kommer op én for én og sætter deres kort fast med en klemme. »Man må ikke stjæle.« »Skoene bliver stillet i gangen.« »Cyklen skal have bremser.« Er klassen uenig, bliver kortet hængende i midten, til I har fundet ud af det. Vis et billede af Christiansborg, og fortæl, at det er her, Folketinget sidder og stemmer om lovene.',
      note: {
        mistake: 'Politiet finder på lovene, for det er dem, der kommer, når man bryder dem. Kongen bliver også nævnt.',
        words: '»Gælder den også for naboen?« »Gælder den i Aalborg?« Kan man svare ja hele vejen rundt, er det nok en lov.',
        watch: 'Et af eksemplerne på arket er, at ingen må slå et barn. Sig det roligt og tydeligt: Det gælder også for forældre, og det er aldrig barnets skyld. BørneTelefonen er 116 111, og det nummer må gerne hænge i klassen. Gem kortene til den 5. juni: Så er det grundlovsdag, og Danmark fik sin første grundlov i 1849. ' + UNDER,
      },
    },
    '2:equal-worth': {
      title: 'Alle er lige meget værd',
      objective: 'Eleven forklarer med et eksempel, at mennesker er forskellige og lige meget værd, og finder en måde at tage en anden med på.',
      routine: 'Giv alle en citron, og bed dem lære den at kende: buler, pletter, en skæv spids. Citronerne kommer i en kurv, bliver blandet, og nu skal hver finde sin. Det kan de! Skræl så fem af dem, og prøv igen. De er forskellige udenpå, og hver af dem er en hel citron. Fortæl om en opdigtet klasse, hvor én hører dårligt, én har armen i gips, og én hurtigt bliver træt, og lad grupperne lave en boldleg, som alle tre kan være med i. Prøv legen af i gården.',
      note: {
        mistake: 'Retfærdigt er, at alle får præcis det samme. En rampe eller lidt ekstra tid lyder som snyd.',
        words: '»Hvad skal der til, for at alle kan være med?« Det er en opgave for klassen og ikke for den enkelte.',
        watch: 'Tal om de opdigtede børn og aldrig om nogen i klassen, heller ikke pænt. En af opgaverne er at spørge en klassekammerat og sætte kryds for begge; læs spørgsmålene igennem først, så ingen af dem er svær for netop jeres elever. Har I citroner til overs, så lav lemonade.',
      },
    },
    '2:when-a-right-is-broken': {
      title: 'Når en rettighed bliver brudt: Hvem siger jeg det til?',
      objective: 'Eleven kender nogle af børns rettigheder og ved, hvem man kan gå til, hvis en af dem bliver brudt.',
      routine: 'En hånd bliver tegnet op på papir, og hver finger får en rettighed: at lege, at gå i skole, at sige sin mening, at være tryg, at få hjælp. I håndfladen skriver man: »Den har jeg altid.« Fortæl så om Vilma i en bog, der ikke findes. Hver gang klassen skal bestemme noget, råber nogen: »Du skal ikke sige noget!« Hvilken finger er det? Hvem kunne hun sige det til? Klassen finder tre voksne til Vilma og siger sætningen, hun kan begynde med. Den første voksne har for travlt. Så går hun til den næste.',
      note: {
        mistake: 'Rettigheder er en belønning. »Hvis man er sød, må man lege.«',
        words: '»Det har du ret til, også når du har været uvorn.« »Bliver det ikke bedre, så sig det til én voksen til.«',
        watch: 'Bliv hos Vilma og børnene på arket, og bed ingen om at fortælle fra deres eget liv. Kommer der alligevel noget, så sig: »Det vil jeg gerne høre om. Vi tager det lige bagefter«, og gør det. BørneTelefonen er 116 111; den er anonym og åben hele døgnet. ' + UNDER,
      },
    },
    '2:reporting-or-tattling': {
      title: 'Sladre eller sige det til en voksen?',
      objective: 'Eleven siger forskellen på at sladre og at hente hjælp og øver sætninger, man kan sige til en voksen.',
      routine: 'To dukker skændes bag en bog. Den ene kommer løbende hen til dig: »Hun har puttet sukker på sine jordbær!« Lidt efter: »Hun sidder fast under stolen!« Spørg klassen, hvornår du skal rejse dig. De to spørgsmål kommer på tavlen: Vil jeg have, at nogen får skældud? Er der nogen, der har brug for hjælp? Så øver parrene at sige det kort: hvem, hvor og hvad. Du er den travle voksne med kaffekoppen, og de skal have dig til at følge med.',
      note: {
        mistake: '»Man må ikke sladre«, og så bliver der heller ikke sagt noget, når nogen har brug for det.',
        words: '»Er du i tvivl, så sig det.« »Tak, fordi du kom. Nu overtager jeg.«',
        watch: 'Vær ærlig med dig selv: Svarer du »ikke sladre« i frikvarteret, er lektionen spildt. En regel om, at man altid må komme, er bedre end ti billeder. Sig det også til gårdvagterne. ' + UNDER,
      },
    },

    // ---------- 2. Trafik, brand og førstehjælp (skoleuge 5-9) ----------
    '2:road-signs': {
      title: 'Tavler: Pas på, du må ikke, du skal',
      objective: 'Eleven deler færdselstavler i tre grupper efter form og farve og siger, om tavlen advarer, forbyder eller påbyder.',
      routine: 'Lav tre stationer i salen: en trekant af sjippetove, en rund ring med en streg af rødt garn i kanten og en rund blå måtte. Spil musik. Når den stopper, siger du en sætning, og alle løber til den rigtige station: »Pas på, der er vildt på vejen!« »Her må ingen køre stærkere end tredive!« »Her skal du bruge cykelstien!« Derefter går turen ud på den nærmeste vej med papir og blyant, og hver gruppe tegner tre tavler, de møder. Hjemme igen bliver tegningerne hængt op i de tre bunker.',
      note: {
        mistake: 'Alle tavler med noget rødt på betyder »forbudt«, og en cykel på en tavle betyder »her må du cykle«.',
        words: '»Trekant: pas på.« »Rund med rød kant: du må ikke.« »Rund og blå: du skal.« Tegn formen i luften, mens I siger det.',
        watch: 'På turen går en voksen forrest og en bagest, og I tegner fra fortovet. På sort-hvide kopier er den røde kant og den blå bund lige grå. Vis derfor tavlerne i farver ved siden af. Nogle tavler er firkantede, for eksempel den ved et fodgængerfelt, og de oplyser bare. De enkelte tavler har klassen mødt før; grupperne er det nye.',
      },
    },
    '2:cycling-first-rules': {
      title: 'På cykel: cykelsti, klokke og tegn med armen',
      objective: 'Eleven viser tegn til højre, venstre og stop, ser sig tilbage før et sving og siger, hvor på vejen man cykler.',
      routine: 'Den første lektion er uden cykler. Eleverne kører rundt mellem kegler med et usynligt styr og giver tegn med armen, før de svinger, og bag dem går en kammerat og siger, hvad tegnet betyder. Find ud af, hvad der er svært: at se sig tilbage uden at dreje styret med. I den anden lektion er der bane i skolegården med kridtet cykelsti, et kryds og en fodgænger, der altid går i vejen. Start med at tjekke hjelm, bremser og dæk hos hinanden. Kør langsomt, og hold større afstand, end man har lyst til.',
      note: {
        mistake: 'Armen kommer ud midt i svinget eller slet ikke. Og for mange er venstre og højre stadig et gæt.',
        words: '»Kig, arm, sving.« Tre ord i samme rækkefølge hver gang, også når det går hurtigt.',
        watch: 'Ikke alle har en cykel eller kan cykle endnu, så lån cykler og løbehjul ud på skift, og lad de øvrige være fodgængere og færdselsbetjente. Skolens hjelme skal passe. Børn i 2. klasse bør følges med en voksen i trafikken, og øvelsen her er ikke et kørekort. Et venstresving i et kryds tager man i to dele: Kør lige over i højre side, og stands ved det modsatte hjørne. Drej cyklen, se dig for til alle sider, og vent, til der er grønt eller helt fri vej. Først da kører du over.',
      },
    },
    '2:safe-by-bus': {
      title: 'Sikker med bussen',
      objective: 'Eleven viser, hvordan man venter, stiger på og stiger af en bus, og forklarer, hvorfor man ikke går ud foran den.',
      routine: 'Klassens stole bliver til en bus med midtergang, chauffør og stopknap. En kridtstreg er kantstenen. Spil turen to gange. Den første gang er alt galt: Der bliver mast, råbt og hoppet ud foran bussen, og klassen tæller fejlene. Den anden gang er det en tur, bedstemor kunne være med på. Stil så en elev tæt foran en stor papkasse, og lad en anden sidde lavt bag den som chauffør. »Kan du se mig?« »Nej!« Prøv, hvor langt væk man skal, før svaret er ja.',
      note: {
        mistake: '»Bussen holder jo, så kan jeg godt gå over.« Bilen, der kommer bag om bussen, er ikke med i regnestykket.',
        words: '»Vent, til den er kørt.« Det er de fem vigtigste ord i lektionen.',
        watch: 'Kan I nå en rigtig bus samme uge, så tag en kort tur med en voksen forrest og en bagest, og brug det, I har øvet. Er der sele i bussen, skal den på. En elev, der kører i taxa eller liftbus, kan fortælle, hvordan man gør dér, hvis eleven selv har lyst.',
      },
    },
    '2:fire-useful-dangerous': {
      title: 'Ild: nyttig og farlig',
      objective: 'Eleven giver eksempler på nyttig og farlig ild og siger, hvad man gør, når røgalarmen hyler.',
      routine: 'Tænd et stearinlys i en stage midt i kredsen, og sid stille med det i et minut. Hvad gør det for os? Læg så et stykke gardinstof på bordet, langt væk, og skub det lidt nærmere. Klassen siger stop, før det bliver for tæt på. Lyset bliver slukket, og røgen stiger op mod loftet; det er derfor, røgalarmen sidder dér. Tryk på testknappen på en alarm. På det tegn rejser alle sig, går ud ad døren og stiller sig ved træet. Intet skal hentes. Øv det to gange.',
      note: {
        mistake: 'Når det brænder, gemmer man sig. Under dyner og i skabe føles det trygt, og bamsen skal med.',
        words: '»Ud, og bliv ude.« Sig det højt sammen, med tryk på begge ord.',
        watch: 'Du tænder, du slukker, og tændstikkerne er i din lomme hele tiden. Hav et brandtæppe eller en spand vand stående ved siden af. Advar klassen, før alarmen hyler, og lad dem, der er bange for lyden, stå ved døren. Send et spørgsmål med hjem: »Hvornår prøvede vi sidst røgalarmen?« Ingen skal svare i klassen. Den dag, minibogen »Alarm på brandstationen« på niveau G bliver læst, kan I lede efter det, der gik galt i køkkenet.',
      },
    },
    '2:fire-protection-school': {
      title: 'Brandøvelse på skolen',
      objective: 'Eleven kender rækkefølgen ved en brandøvelse, finder vej til samlingsstedet og forklarer, hvorfor alting bliver liggende.',
      routine: 'Start ved planen på væggen med de grønne pile. Find klassen, find døren, find den anden dør. Gå vejen i ro og mag, og tæl skridtene ud til samlingsstedet. Dér bliver alle talt, og det gør du højt. Tilbage igen til klassen, og denne gang lyder alarmen. Op, stolen ind, på række, ud. En elev har fået til opgave at være på toilettet, og klassen skal bagefter finde ud af, hvad man gør dér. Skriv jeres tid på døren sammen med datoen, og øv en anden dag, midt i noget sjovt.',
      note: {
        mistake: 'Det gælder om at være hurtigst, så der bliver løbet og overhalet på trappen.',
        words: '»Hurtigt og roligt.« »Vi går, og vi går sammen.« »Hvem mangler?«',
        watch: 'Nogle har oplevet brand eller krig, og for dem er alarmen alvor. Fortæl dem om øvelsen i god tid, og hav dem ved siden af dig. Døren bliver lukket og ikke låst. Hav klasselisten i en lomme ved udgangen, så optællingen passer, også når en er syg.',
      },
    },
    '2:emergency-call': {
      title: 'Når du ringer 1-1-2',
      objective: 'Eleven siger, hvornår man ringer 112, og svarer på alarmcentralens spørgsmål: hvad, hvor, hvem og hvilket nummer.',
      routine: 'Sæt to stole ryg mod ryg. Den ene er alarmcentralen med fire spørgsmål på en seddel, den anden har fundet nogen, der har brug for hjælp. Du holder et billede op, så kun den, der ringer, kan se det: et piknikbord i brand, en cyklist i grøften. Telefonen er en banan eller en, der ikke virker. Klassen lytter og siger bagefter, om ambulancen kunne finde frem. Skift par, til alle har prøvet begge stole. Skolens adresse bliver skrevet på en stribe papir og klistret på indersiden af penalhuset.',
      note: {
        mistake: '»Kom hurtigt!« siger eleven og lægger på. Hvor de skal komme hen, er der ingen, der ved.',
        words: '»Læg ikke på, før de siger det.« »Ved du ikke, hvad vejen hedder, så fortæl, hvad du kan se.«',
        watch: 'Ring aldrig 112 for at prøve. Men sig også, at man aldrig får skældud for at ringe, når man tror, at nogen er i fare. I 1. klasse lavede klassen et nødkort med nummeret til en voksen; er det kommet væk, er der tid til et nyt nu. Er der en voksen lige ved siden af, kalder man på den voksne først.',
      },
    },
    '2:first-aid-in-four-steps': {
      title: 'Når ulykken sker: fire trin',
      objective: 'Eleven siger de fire hovedpunkter i rækkefølge og viser i et rollespil, hvad et barn kan gøre: stoppe legen, spørge, hente hjælp og blive der.',
      routine: 'Læs historien om Mikkel på klatrestativet højt, og læs den igen, mens eleverne rejser sig, hver gang nogen gør noget klogt. De fire hovedpunkter får hver sin bevægelse: to hænder, der siger stop, en hånd på en skulder, en telefon ved øret og et tæppe, der bliver lagt. I den anden lektion er der ulykker på fire måtter. Tre og tre spiller de en af dem: en, der er faldet, en, der finder ham, og en voksen, som bliver hentet hver eneste gang. Til sidst bliver der sat plaster på en appelsin med en revne.',
      note: {
        mistake: 'Man skynder sig hen for at hjælpe uden at se sig for. En anden fejl er at hjælpe den tilskadekomne op at stå med det samme.',
        words: '»Kan du høre mig?« »Jeg henter en voksen, og jeg kommer tilbage.« »Hjælpen er på vej.«',
        watch: 'Et barn skal aldrig bringe sig selv i fare for at hjælpe. Ingen trykker på hinandens brystkasse, og den, der spiller såret, må rejse sig, når det skal være. Har en elev selv været ude for en ulykke, så spørg stille, om hun eller han vil være med. Lige før efterårsferien passer det godt at se efter, hvad der er i klassens førstehjælpskasse, og hvor den hænger.',
      },
    },

    // ---------- 3. Da bedsteforældrene var børn (skoleuge 10-14) ----------
    '2:family-relationships': {
      title: 'Mormor eller farmor? Gåder om familien',
      objective: 'Eleven bruger de danske familieord og løser gåder som »mors bror« ved at gå trin for trin gennem en opdigtet familie.',
      routine: 'Byg en familie af elleve bamser på gulvet: først et barn, så barnets mor og far og derefter deres forældre og søskende. Garn mellem dem viser, hvem der hører til hvem. Nu lægger du hånden på en bamse og siger: »Fars søster.« Klassen følger garnet med øjnene og råber navnet. Vend det om: »Hvem er moster?« Ordene fortæller selv, hvilken side man er på, for mor-mor er mors mor. Parrene laver til sidst tre gåder om bamserne og tager dem med til et andet par.',
      note: {
        mistake: 'Moster og faster bliver byttet om. Eleven kender tanten ved navn og har aldrig tænkt over, hvis søster hun er.',
        words: '»Begynd hos barnet.« »Gå op til far.« »Hvem er ved siden af ham?« Fingeren skal gå med på garnet.',
        watch: 'Alt foregår i bamsefamilien. Familier ser forskellige ud: Nogle har to mødre, en papfar, en plejefamilie eller én voksen, og nogle siger bedste, onkel eller et ord på et andet sprog. Ingen skal gøre rede for sin egen. Er de otte ord for mange, så tag morsiden først og farsiden dagen efter.',
      },
    },
    '2:old-photo-questions': {
      title: 'Spørgsmål til et gammelt billede',
      objective: 'Eleven ser grundigt på et gammelt billede, skelner mellem det, man kan se, og det, man tror, og stiller egne spørgsmål til det.',
      routine: 'Dæk et gammelt foto af jeres by med en papskive med et hul i. Flyt hullet, og lad klassen fortælle, hvad de ser: en hat, et hjul, et skilt. Hele billedet kommer først til allersidst, og så er der ét minut i stilhed. Del tavlen i tre: Det ser jeg. Det tror jeg. Det vil jeg vide. I den anden lektion får grupperne hvert sit billede fra lokalarkivet eller en bog, fylder de tre rubrikker ud og sætter en stjerne ved det spørgsmål, de helst vil have svar på. Send tre af dem til arkivet.',
      note: {
        mistake: 'Det, eleven tror, bliver sagt, som om det står på billedet: »De er kede af det, for de er fattige.«',
        words: '»Peg på det.« »Kan du ikke pege på det, så hører det hjemme under det tror jeg.«',
        watch: 'Folk smilede sjældent på gamle billeder, for man skulle stå stille længe, og det snyder os. At billedet er brunt, betyder ikke, at tøjet var det. Skriv til arkivet i god tid. Spørg ejeren om lov, før I bruger et privat billede, og hæng aldrig noget op, som kan genkendes af en familie i klassen, uden at de ved det.',
      },
    },
    '2:home-in-the-1960s': {
      title: 'Hjemme i 1960’erne',
      objective: 'Eleven finder ting i en stue fra dengang, fortæller, hvad de blev brugt til, og siger, hvad vi har i stedet i dag.',
      routine: 'I aften er der kun én kanal i fjernsynet, og klokken er mange, før børnene må se noget. Stil stolene i en halvcirkel foran en papkasse med et hul i, og lad to elever læse nyheder op i kassen. En anden går op og skruer på knappen, for der er ingen fjernbetjening. Bagefter står telefonen på et bord i entréen med ledning på: Hvem kan tale hemmeligt i den? Eleverne spiller en opringning, hvor hele familien hører med. Skriv op, hvad de savnede, og hvad der var hyggeligt.',
      note: {
        mistake: 'Dengang var alt gråt, og alle var fattige. Så gammelt er det heller ikke, som eleven tror; der var både leg, musik og kager.',
        words: '»Hvad gjorde man så i stedet?« Det er bedre end »hvad havde de ikke?«, som kun giver en lang liste.',
        watch: 'Klassen har hørt om et hjem for hundrede år siden, så læg de to billeder ved siden af hinanden, ellers glider de sammen. Kender nogen en, der var barn dengang, kan et spørgsmål komme med hjem, men lad det være frivilligt, og sørg for, at en kollega eller pedellen også kan svare. Har du en gammel telefon eller en plade, så tag den med.',
      },
    },
    '2:school-hundred-years-ago': {
      title: 'Skolen for hundrede år siden',
      objective: 'Eleven sammenligner en skolestue fra omkring 1925 med sin egen og siger, hvad der var anderledes, og hvad der er det samme.',
      routine: 'Klokken ringer, og du er lærer Hansen. Alle stiller sig ved siden af bordet, siger godmorgen i kor og sætter sig samtidig. Tabellen bliver messet, og navnet bliver skrevet med den fineste skrift, der findes, på en lille sort papstump med hvidt kridt. Efter ti minutter ringer klokken igen, og I er tilbage i nutiden. Hvordan føltes det i ryggen? Hvad kunne man lære på den måde? Skriv »dengang«, »i dag« og »begge dele« på tavlen, og lad klassen fylde på.',
      note: {
        mistake: 'Alle gik i skole hver dag, ligesom nu. At mange børn på landet kun gik i skole hver anden dag og arbejdede hjemme de andre dage, er nyt for de fleste.',
        words: '»Hvad er det samme?« Det bliver tit glemt. Lad klassen finde tre ting, og sig dem ikke selv.',
        watch: 'Fortæl kort, at lærere dengang måtte slå, og sig tydeligt, at det er forbudt i dag, også for forældre. Leg det ikke, og stil ingen i skammekrogen, heller ikke for sjov. Minibogen »Farmors gamle skole« på niveau F kender klassen måske; den handler om en skole, der er yngre end den her. ' + UNDER,
      },
    },
    '2:technology-then-now': {
      title: 'Teknik før og nu',
      objective: 'Eleven finder den ting i dag, der har taget over fra en gammel, og fortæller, hvad der blev lettere, og hvad der måske var bedre før.',
      routine: 'Kan I sende en besked til klassen ved siden af uden strøm? Skriv den, fold den, lad et bud løbe med den, og vent på svar. Tag tid. Send så den samme besked med computeren, og tag tid igen. Vask derefter en strømpe i en balje med sæbe og et vaskebræt eller en rillet bakke, skyl den, vrid den, og hæng den op. Snak, mens I venter: Hvad laver I, mens maskinen arbejder derhjemme? Klassen laver en liste over tre ting, de gerne ville beholde fra før.',
      note: {
        mistake: 'Nyt er altid bedre end gammelt, og folk var dumme, siden de ikke bare brugte en mobil.',
        words: '»Hvad er hurtigst?« »Hvad er bedst?« Spørg i den rækkefølge, og læg mærke til, at svarene ikke er ens.',
        watch: 'Det koster vand på gulvet, så læg håndklæder frem. Ingen ting i lektionen kræver, at man har en bestemt telefon eller maskine hjemme. Minibogen »Kassen under gulvet« på niveau I er en perle at læse højt: Børn for halvtreds år siden gætter på fremtiden, og klassen kan lægge sin egen kasse væk bagefter.',
      },
    },
    '2:money-then-now': {
      title: 'Penge før og nu: fra bytte til mobil',
      objective: 'Eleven spiller et byttemarked, siger, hvad der var svært ved at bytte, og sætter måderne at betale på i rækkefølge.',
      routine: 'Du deler kort ud: korn, fisk, brænde, uld og salt. Hver har én vare og en seddel med det, eleven mangler. Så er markedet åbent! Efter fem minutter har nogle fået, hvad de skulle, og andre står med en fisk, som ingen vil have. Hvad var problemet? Hver elev får derefter tre brikker, som alle på markedet er enige om at tage imod, og spillet går en gang til. Nu går det stærkt. Fortæl bagefter om sølv på en vægt, mønter, kort og mobil, mens du lægger billederne på gulvet i en lang række.',
      note: {
        mistake: 'Med kort og mobil koster det ikke noget, for man kan ikke se, at noget forsvinder.',
        words: '»Hvor kom pengene fra?« »Hvor er de nu?« Vis det med brikkerne: ud af den ene pung, ind i den anden.',
        watch: 'Vis en rigtig enkrone, tokrone og femkrone med hul i, og fortæl, at danskerne fik kroner i 1875. Skriv ikke årstallet på som noget, der skal huskes. Hold jer til markedet og butikken, så ingen kommer til at fortælle om penge derhjemme. Kortene bliver gemt til forløbet om penge og job i april.',
      },
    },
    '2:make-a-timeline': {
      title: 'Vi laver en tidslinje',
      objective: 'Eleven læser en tidslinje med årtier, sætter begivenheder på rette sted og siger, hvad der kom først, og hvor længe der er imellem.',
      routine: 'Rul malertape ud ned ad hele gangen, og sæt et mærke for hvert tiår fra 1930 til i dag, med tre fodlængder imellem. Hver gruppe får et kort: det første fjernsyn i huset, den første computer på skolen, året I selv blev født. Hvor skal det ligge? Læg det, gå tilbage, og se, om afstanden er rigtig. I den anden lektion får hver elev sin egen lille linje på en papstrimmel og sætter fire ting på. Man kan bruge sit eget liv, en bamses eller en person fra en bog. Hæng dem op oven over hinanden, så årene passer.',
      note: {
        mistake: 'Tingene kommer i den rigtige orden, men med lige langt mellem alle, også når der er ét år det ene sted og tredive det andet.',
        words: '»Hvor mange mærker går du forbi?« »Så mange gange ti år er der gået.«',
        watch: 'De første år kender ikke alle børn til. Lad ingen spørge efter babybilleder hjemmefra, og sig fra begyndelsen, at en bamse også har et liv. Tidslinjen i 1. klasse gik fra lille til i dag; nu er det årstal, der styrer. At tælle tiere frem fra 1930 er god øvelse. Lad linjen hænge resten af året, og sæt noget på, når I læser om det.',
      },
    },

    // ---------- 6. Venner, krop og nettet (skoleuge 23-26) ----------
    '2:good-friends-fix-a-friendship': {
      title: 'En god ven, og hvordan vi bliver venner igen',
      objective: 'Eleven siger, hvad en god ven gør, og øver en undskyldning i tre trin, som den anden kan sige ja eller nej til.',
      routine: 'Tegn omridset af et menneske på tavlen: Klassens Gode Ven. Hver elev kommer op og skriver noget på, som den ven gør. Ikke noget, vennen er, men noget, man kan se på en videooptagelse. Så er der teater. To venner bygger noget sammen, det går galt, og dér fryser du scenen. Klassen instruerer: Hvad skal han sige nu? Prøv tre slutninger af, også en dårlig. Undskyldningen har altid de samme tre trin: Det gjorde jeg. Jeg er ked af det. Skal vi prøve igen?',
      note: {
        mistake: '»Undskyld« bliver sagt hurtigt og ud i luften, og så skal alt være godt igen. Er den anden stadig ked af det, føles det uretfærdigt.',
        words: '»Hvad er det, du siger undskyld for?« »Er du klar, eller skal han vente lidt?«',
        watch: 'Tag aldrig gårsdagens skænderi ind i rollespillet. Den, der er blevet såret, bestemmer selv, hvornår det er godt igen, og man tvinger ingen til at give hånd. Går den samme elev alene i frikvarterne, er det ikke et skænderi, der skal løses; så skal I voksne snakke sammen. ' + UNDER,
      },
    },
    '2:thoughts-feelings-i-message': {
      title: 'Jeg-sætninger: Sig, hvad du har brug for',
      objective: 'Eleven hører forskel på en jeg-sætning og en du-sætning og bygger en jeg-sætning med følelse, grund og ønske.',
      routine: 'Peg på en elev, du har aftalt det med: »Du roder altid!« Prøv igen: »Jeg bliver træt, når der ligger saks og lim overalt, og jeg vil gerne have hjælp til at rydde op.« Hvad gjorde de to sætninger ved maven? Skriv på tavlen: Jeg bliver …, når …, og jeg vil gerne … Parrene trækker små situationer og siger dem på begge måder. I den anden lektion bygger klassen en trappe af puder, hvor hvert trin er en del af sætningen, og man går op, mens man siger den. Nederst må man godt råbe. Øverst taler man roligt.',
      note: {
        mistake: '»Jeg synes, at du er dum.« Den begynder med jeg, så den må være god nok.',
        words: '»Hvad følte du?« »Hvad skete der lige inden?« »Hvad vil du gerne have i stedet?«',
        watch: 'Ønsket er det led, de fleste glemmer. En jeg-sætning virker ikke hver gang, og det er vigtigt at sige: Bliver man ved med at blive drillet, skal man ikke tale sig ud af det, men hente en voksen. Brug selv sætningerne en uge, og lad klassen fange dig, når du glemmer det. ' + UNDER,
      },
    },
    '2:reading-feelings-clues': {
      title: 'Hvordan har den anden det?',
      objective: 'Eleven læser spor i ansigt, krop og situation, foreslår, hvordan en anden har det, og ved, at man skal spørge for at være sikker.',
      routine: 'Vis et kort klip fra en tegnefilm uden lyd. Hvem har det godt, og hvem har det skidt? Klassen er detektiver og nævner sporene: skuldrene, munden, hænderne. Skru så op for lyden, og se, om I havde ret. Bagefter får grupperne en følelse på en seddel og stiller den op som en statue, helt stille. De andre går rundt om den. Man må spørge statuen: »Er du okay?«, og kun den kan svare. Nogle gange tog alle fejl!',
      note: {
        mistake: 'Smiler han, er han glad. Står hun alene, er hun ked af det. Ansigtet bliver læst som en facitliste.',
        words: '»Hvad så du?« »Hvad tror du?« »Hvordan finder du ud af, om det passer?«',
        watch: 'Nogle børn viser næsten ikke, hvad de føler, og andre har svært ved at læse det hos andre; det siger ikke noget om, hvor meget de holder af hinanden. Alle følelser er i orden, også vrede, men man må ikke gøre alt, man har lyst til. ' + UNDER,
      },
    },
    '2:every-body-is-unique': {
      title: 'Alle kroppe er forskellige og vokser på hver sin måde',
      objective: 'Eleven fortæller, hvad der ændrer sig, når man vokser, og hvad der er det samme, og er med i en aftale om, at vi ikke kommenterer hinandens kroppe.',
      routine: 'Rul tommelfingeren i blyantstøv, tryk den på et stykke tape, og sæt tapen på hvidt papir. Læg aftrykkene ved siden af hinanden under en lup. Er der to ens? Nej, og sådan bliver det ved med at være, også når alle er gamle. Klassen deler så store kort i to bunker: det, der ændrer sig, og det, der er det samme hele livet. Stemmen, hænderne, øjenfarven, det år, man blev født. Til slut tegner hver elev sin hånd og skriver i fingrene fem ting, den kan. Hængt op ligner det en skov.',
      note: {
        mistake: 'Den højeste er ældst, og den stærkeste er sundest. Der findes en rigtig krop, og så er der de andre.',
        words: '»Hvad kan din krop i dag, som den ikke kunne for to år siden?« Så handler det om eleven selv og ikke om sidemanden.',
        watch: 'Hverken vægt eller mål hører til her, og ingen elev bliver brugt som eksempel. Uge 6 er lige overstået, og klassen kan have spørgsmål om kroppen, som er større end arket. Læg en kasse til sedler, svar kort og rigtigt, og brug ordene fra sidste år. Bliver et barn drillet med sit udseende, så tag det på tomandshånd og ikke i kredsen. ' + UNDER,
      },
    },
    '2:my-two-trusted-adults': {
      title: 'To voksne, jeg kan tale med',
      objective: 'Eleven vælger to voksne, man kan gå til, og øver en sætning, der får en travl voksen til at stoppe op og lytte.',
      routine: 'En lygte og et kort over en skov, hvor en opdigtet dreng er faret vild. Hvem kan han spørge? Klassen vælger mellem jægeren, damen med hunden og den fremmede i bilen og siger hvorfor. Hvad gør en voksen, man kan regne med? Det bliver en liste på tavlen: lytter, tror på én, gør noget. Så øver I at banke på. Du sidder med ryggen til og taster, og eleverne siger efter tur: »Har du tid? Det er vigtigt.« Det skal kunne høres. Til allersidst vælger hver elev sine to voksne på arket, helt for sig selv.',
      note: {
        mistake: 'En hemmelighed skal altid holdes, for det har man lovet. Er det en voksen, der har sagt det, gælder det ekstra meget.',
        words: '»En hemmelighed, der giver ondt i maven, må du altid fortælle.« »Hjælper den første ikke, så gå til den næste.«',
        watch: 'Ingen viser, hvem de har valgt. Nogle kan ikke finde en voksen derhjemme, og dem hjælper du stille med at vælge to på skolen. Hold øjnene åbne resten af dagen, for det er tit i garderoben, det bliver sagt. BørneTelefonen har nummer 116 111, og man behøver ikke at sige sit navn. ' + UNDER,
      },
    },
    '2:online-safety-requests': {
      title: 'På nettet: Hvad svarer jeg?',
      objective: 'Eleven siger, hvad man aldrig deler med en fremmed på nettet, og viser, hvad man gør, når der kommer en ubehagelig besked.',
      routine: 'Klassen spiller et spil på papir, og beskederne kommer på sedler ned ad en snor: »Sejt! Hvad hedder dit spil?« »Hvor gammel er du?« »Hvilken skole går du på?« Efter hver seddel vender alle deres hånd: åben for det kan jeg svare på, knyttet for det deler jeg ikke. Når hænderne er uenige, stopper spillet. Bag skærmen sidder nemlig du, og du har løjet hele vejen; vis dem det. Øv så de fire trin med skolens tablet: svar ikke, tag et billede af skærmen, vis det til en voksen, bloker sammen.',
      note: {
        mistake: '»Han er ti år ligesom mig, det skrev han jo.« Og sletter man beskeden, er det hele væk.',
        words: '»Det vil jeg ikke dele.« Sig den højt sammen, så den ligger klar.',
        watch: 'Et barn, der har svaret, har ikke gjort noget forkert, og her får ingen skældud for at fortælle det; sig det to gange. Spørg ikke, hvem der har hvilke spil. Har en voksen kontaktet et barn på nettet, så gem beskeden, og kontakt politiet på 114. BørneTelefonen er 116 111. ' + UNDER,
      },
    },

    // ---------- 8. Penge, reklamer og job (skoleuge 30-34) ----------
    '2:pocket-money': {
      title: 'Lommepenge: Har jeg nok?',
      objective: 'Eleven sammenligner et beløb med en pris, regner ud, hvad man får tilbage, og siger, hvad det vil sige at spare op.',
      routine: 'Bogreolen er butik i dag. Alt har prisskilt, fra en klemme til fem kroner til en globus til hundrede, og hvert par har fået halvtreds legekroner. De går rundt og lægger ting i en kurv, men de skal kunne sige højt, hvad de har tilbage, før de må gå videre. Halvvejs kommer der en overraskelse: Globussen er sat ned til firs. Hvem kan nå den, og hvordan? Et par slår sig måske sammen med et andet, eller også sparer de til næste uge. Tegn en opsparing på tavlen som en trappe med ti kroner på hvert trin.',
      note: {
        mistake: 'Eleven køber, til pengene er væk, og bliver overrasket over, at de er væk. Hver ting var jo billig!',
        words: '»Har du brug for det, eller har du lyst til det?« Begge dele må man godt købe, men man skal vide hvilken.',
        watch: 'Nogle børn får lommepenge, og andre gør ikke; begge dele er helt almindeligt, og vi spørger ikke. Priser med halvtreds øre er nye for klassen: Det er en halv krone. Lad de elever, der har svært ved at trække fra, lægge kroner op ved siden af prisen, til de når det, de har betalt med. Minibogen »På loppemarked« på niveau E er kort og passer præcist.',
      },
    },
    '2:ad-detective': {
      title: 'Reklamedetektiven',
      objective: 'Eleven genkender en reklame og skelner mellem noget, man kan undersøge, og ord, der skal lokke.',
      routine: 'Hold en ganske almindelig blyant op, og sælg den. »Verdens hurtigste blyant! Den skriver næsten af sig selv! Du bliver klassens klogeste!« Klassen skal række hånden i vejret, så snart de kan høre noget, der ikke kan bevises. Skriv ordene ned, efterhånden som de bliver fanget. Hvad er tilbage, der er sandt? Den er gul, den er af træ, den koster fire kroner. Klip derefter i tilbudsaviser: ring om det, man kan undersøge, og streg under lokkeordene. Parrene laver til sidst en reklame for den kedeligste ting i klassen.',
      note: {
        mistake: 'Enten lyver reklamer altid, eller også passer det hele, for det er jo trykt.',
        words: '»Hvordan ville du undersøge det?« Kan eleven sige en måde, er det et faktum. »Hvem har lavet den, og hvad vil de have dig til?«',
        watch: 'Vælg selv aviserne ud først, så der hverken er alkohol, tobak eller spil i. En video med en kendt person kan også være reklame, og den er sværest at opdage. Spørg: Hvorfor viser han lige den? Undgå at gøre grin med mærker, som nogen har på tøjet. Reklamerne for den kedelige ting er sjove at læse højt for en anden klasse.',
      },
    },
    '2:class-flea-market': {
      title: 'Byttedag og loppemarked i klassen',
      objective: 'Eleven er med til at planlægge en byttedag, laver et bytte, som begge siger ja til, og kan sige pænt nej.',
      routine: 'Skriv alt det, der skal gøres, på sedler, og læg dem i rækkefølge på gulvet: spørge hjemme, vaske, prisskilte eller byttemærker, borde, oprydning. Hver gruppe tager en opgave og laver en plakat til den. Øv bagefter to samtaler: et bytte, der går godt, og et nej. »Nej tak, jeg vil hellere beholde den.« Den anden lektion er selve dagen. Hver ting giver ét byttemærke, og ét mærke giver én ting. Halvdelen af klassen står i boderne, mens de andre handler, og når klokken ringer, bytter de. Det, der er tilbage, kan gå til en genbrugsbutik.',
      note: {
        mistake: 'Et godt bytte er at narre den anden. Man fortæller ikke, at der mangler en brik, for så siger de nej.',
        words: '»Er I begge glade for det?« »Er der noget, han skal vide først?« »Handlen gælder, når I har givet hånd.«',
        watch: 'Send seddel hjem en uge før: én hel og ren ting, som familien har sagt ja til, og intet dyrt. Mobiler, smykker og ting med batterier bliver hjemme. Hav en kasse med reserver stående, så alle har noget at bytte med, og giv stille et mærke til dem, der ikke fik noget med. Fortryder nogen dagen efter, taler du med begge.',
      },
    },
    '1:jobs-earning-money': {
      title: 'Arbejde og løn',
      objective: 'Eleven forklarer, hvad løn og skat er, og giver et eksempel på arbejde, man ikke får løn for.',
      routine: 'Alle får et job for en time: Én fejer, én henter mælk, én spidser blyanter, én læser højt for en, der er træt i øjnene. Når de er færdige, er der lønningsdag, og du tæller ti knapper eller centicubes op til hver. Men vent! Fire af dem ryger i en stor glasskål midt på gulvet. Protesterne kommer straks. Spørg, hvem der har betalt for skolen, vejen udenfor og lægen, og lad klassen bestemme, hvad knapperne i skålen skal gå til. Til sidst rækker du en kost til en elev og siger tak uden at give en eneste knap: Var det så ikke arbejde?',
      note: {
        mistake: 'Skat er penge, som nogen bare tager fra en, og ingen ved, hvor de bliver af.',
        words: '»Hvem ville betale vejen, hvis vi ikke gjorde det sammen?« »Er det arbejde, selv om man ikke får løn?«',
        watch: 'Nogle voksne har ikke et lønnet arbejde, og det taler vi om som noget helt almindeligt. Spørg ikke, hvad nogen tjener, eller hvad de laver derhjemme. Fire knapper ud af ti er kun et billede og ikke det rigtige tal. Siger nogen, at biblioteket og lægen ikke koster noget, så spørg, hvem der har betalt: Det har vi sammen.',
      },
    },
    '2:tools-and-skills': {
      title: 'Redskaber og evner i arbejdet',
      objective: 'Eleven skelner mellem et redskab og en evne og fortæller, hvad man skal kunne i mindst to forskellige job.',
      routine: 'Læg en målestok, et piskeris, en fløjte og et stetoskop på en dug, og dæk dem til. Du tager dem frem én ad gangen, bruger dem forkert med stor alvor, og klassen retter dig. At have en fløjte gør dig altså ikke til fløjtespiller! Tegn to kasser på tavlen, »det har jeg i hånden« og »det kan jeg«, og fyld dem op for en brandmand, en gartner og en, der laver spil til computeren. Hver gruppe får et job på en seddel og mimer først redskabet og så evnen. Den sidste er sværest at gætte, for hvordan ser det ud at lytte?',
      note: {
        mistake: 'Køber man bare det rigtige udstyr, så kan man også faget, tror eleven.',
        words: '»Hvad ville du kunne, hvis nogen tog alle dine ting?« Det, der er tilbage, er evnen.',
        watch: 'Alle job kan passes af både kvinder og mænd, så skift mellem han og hun, når du giver eksempler. De elever, der er sikre på, at de skal være fodboldspillere, må gerne være det: Hvad skal de kunne ud over at sparke? Minibøgerne »Hos bageren om natten« på niveau F og »Alarm på brandstationen« på niveau G viser to arbejdspladser indefra.',
      },
    },
    '2:who-does-what-in-town': {
      title: 'Sommerfest i klubben: Hvem gør hvad?',
      objective: 'Eleven fordeler opgaver til en fest, sætter dem i rækkefølge og forklarer, hvorfor også de små opgaver tæller.',
      routine: 'Om ti minutter er der fest i klassen med saft og sang. Hvem gør hvad? Skriv opgaverne på sedler, lad alle vælge én, og gem med vilje den, hvor der står »henter kopper«. Så går festen i gang, og der er saft, men intet at drikke af. Klassen finder selv hullet. Læg derefter sedlerne på gulvet: det, der skal ske før, under og bagefter. Fortæl om foreninger, hvor folk er sammen om noget, de godt kan lide, og hvor mange hjælper uden løn. Slut festen ordentligt, med oprydning til musik.',
      note: {
        mistake: 'Musikeren på scenen er den vigtigste, og de andre er bare nogen, der hjælper til.',
        words: '»Hvad sker der, hvis den opgave mangler?« Tag seddel efter seddel væk, og lad klassen svare.',
        watch: 'Bland opgaverne, så det ikke er de samme, der rydder op hver gang. Foreninger kender ikke alle hjemmefra; brug den lokale spejderhytte eller håndboldklub som eksempel uden at spørge, hvem der går til hvad. Holder skolen selv sommerfest, kan 2. klasse få en rigtig opgave, der står på det store skema.',
      },
    },
    '2:interview-a-worker': {
      title: 'Interview: Hvad laver du på arbejde?',
      objective: 'Eleven stiller spørgsmål med hvad, hvordan og hvorfor til en voksen, lytter til svaret og skriver det vigtigste ned.',
      routine: 'I dag er pedellen den berømte gæst. Klassen øver først på dig, og du svarer kun ja og nej. Det bliver et kort interview! Lav spørgsmålene om, så de begynder med hvad, hvordan eller hvorfor, og prøv igen. Så kommer gæsten ind, tre elever spørger, og resten skriver ét ord ned for hvert svar. Sammen gør I ordene til sætninger på tavlen. I mellemtiden, til den anden lektion, interviewer hver elev en voksen, på skolen eller hjemme. Så er der pressemøde: I små grupper fortæller man om den, man har mødt, og viser sin tegning.',
      note: {
        mistake: 'Eleven læser det næste spørgsmål op, mens den voksne stadig er i gang med at svare på det første.',
        words: '»Fortæl mig mere om det.« »Må jeg læse op, hvad jeg har skrevet?«',
        watch: 'Hav et par voksne på skolen klar til dem, der hellere vil spørge her: køkkenet, kontoret, biblioteket, en pædagog. Kun fornavnet bliver skrevet ned, og vi spørger ikke om løn. En voksen uden lønnet arbejde har lige så meget at fortælle om det, der bliver lavet i haven, hjemme eller som frivillig. Øv »tak, fordi du ville svare«, til det kommer af sig selv.',
      },
    },
  },
};

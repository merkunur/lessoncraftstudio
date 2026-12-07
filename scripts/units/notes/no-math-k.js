'use strict';
/**
 * Lærerkommentarer, bokmål, matematikk i Skolestart (Daily Teaching System). Skrevet ut fra det de norske
 * arbeidsarkene i hver time SKRIVER UT (out/units/author-no-math-a.md) og for undervisningen i Norge etter LK20:
 * de første månedene på skolen er lek, konkreter og samtale, arket kommer etter det praktiske. Ingen oversettelse av
 * de engelske kommentarene. Arkene skriver «tierrute», og det gjør kommentarene også.
 */
module.exports = {
  loc: 'no',
  points: {
    // ---------- Størrelse og plassering ----------
    'K:position-words': {
      title: 'Hvor er den? På, under, ved siden av',
      objective: 'Elevene bruker ordene på, under, ved siden av, øverst, i midten og nederst om hvor noe er, og setter ring rundt bildet på stedet som nevnes.',
      note: {
        mistake: 'Elevene setter ring rundt bildet de liker best, ikke det som er på stedet kortet sier. På arket med tre rader tar mange den øverste raden fordi de begynner der, eller de setter ring rundt bare ett bilde når hele den midterste raden skal med.',
        words: 'Start med kroppen: la elevene legge en bamse på, under og ved siden av stolen. Si hele setningen hver gang: «Katten er PÅ esken. Ballen er UNDER esken.» Les stedsordet på kortet høyt sammen før noen setter ring, og be eleven si det tilbake: «Den er ved siden av esken.»',
        watch: 'Se etter hvem som også kan SI hvor et bilde er, ikke bare sette ring rundt det. På arket med radene ber du eleven peke langs hele den midterste raden før ringene settes, så du ser at «i midten» gjelder raden og ikke ett bilde.',
      },
    },
    'K:position-words#storrelse-og-plassering': {
      title: 'Venstre og høyre, inni og utenfor',
      objective: 'Elevene finner venstre og høyre side av en strek og hva som er inni og utenfor en stor figur, og setter ring rundt hvert bilde på stedet som nevnes.',
      note: {
        mistake: 'Venstre og høyre er vanskeligst: mange finner riktig side bare når de står vendt samme vei som deg. Arket ber om ring rundt HVERT bilde på venstre side eller inni figuren, men mange stopper etter det første. Bilder som ligger tett ved streken rundt figuren, blir ofte tatt med som om de var inni.',
        words: 'Stå med ryggen til klassen, så din venstre side er deres venstre side, og si: «Sett fingeren på streken. Skyv den hit. Dette er VENSTRE side.» Et klistremerke på venstre hånd den første uka hjelper mange. For inni: «Inni er innenfor streken, som dyrene inne i et gjerde. Er bildet inne i gjerdet eller ute?»',
        watch: 'Et barn som blander venstre og høyre, men kan på, under og ved siden av, trenger flere runder med streken, ikke med esken. Spør etter noen av ringene: «Hvorfor er den inni?», og lytt etter om eleven viser til streken rundt figuren.',
      },
    },
    'K:compare-size-extremes': {
      title: 'Stor og liten, høy og lav',
      objective: 'Elevene sammenligner bildene i en rad og setter ring rundt det største eller det høyeste.',
      note: {
        mistake: 'Elevene sier «stor» om alt: en høy ting og en lang ting er begge «den store». På arket med «høyest» velger noen bildet som står høyest oppe på arket, ikke det som selv er høyest.',
        words: 'Bruk ulike ord for ulike størrelser: «Vi sier HØY om ting som står oppreist, som et tre. Vi sier STOR om det som tar mest plass.» Spør: «Står de på samme strek? Se fra bunnen og opp. Hvem er HØYEST?» Spør også om det motsatte: «Hvem er lavest? Hvem er minst?»',
        watch: 'Se hvem som ser på alle bildene i raden før de setter ring. Et barn som velger etter å ha sett på to bilder, skal ta på hvert bilde først og si ordet høyt: «liten, større, størst».',
      },
    },
    'K:compare-size-extremes#storrelse-og-plassering': {
      title: 'Lang og kort, store og små',
      objective: 'Elevene setter ring rundt det lengste bildet i hver rad og rundt alle de store bildene i en blandet gruppe.',
      note: {
        mistake: 'For «lengst» velger mange det bildet som er størst eller rekker lengst ut på arket, ikke det som er lengst fra ende til ende. Når hvert stort bilde skal ha ring, stopper mange etter det første, fordi de er vant til at det bare er ett svar.',
        words: 'Legg to blyanter eller to tau på pulten og spør: «Hvilken er lengst? Hvordan kan vi være sikre?» Vis at endene må starte på samme sted: «Vi legger dem side om side, med endene mot samme kant.» På det andre arket sier du: «Her er det flere store. Finn ALLE, og la de små være.»',
        watch: 'Spør eleven hvordan den vet at noe er lengst, og lytt etter «den rekker lenger» eller «jeg la dem inntil hverandre». Ta en runde med lengder i klasserommet etterpå: Hvem har lengst blyant? Er hoppetauet lengre enn pulten? Da måler og snakker elevene om lengde i en praktisk situasjon.',
      },
    },
    'K:order-by-size': {
      title: 'Fra minst til størst',
      objective: 'Elevene ordner tre og fem bilder etter størrelse og nummererer dem fra 1 (minst) til 3 eller 5 (størst).',
      note: {
        mistake: 'Med tre bilder finner elevene det minste og det største og gjetter på det i midten. Med fem får de endene riktig og blander midten, eller de nummererer fra venstre mot høyre uten å se på størrelsen.',
        words: 'Si: «Finn den minste. Den får 1. Se på dem som er igjen. Hvilken er minst NÅ?» Bruk «mindre enn» og «større enn»: «Koppen er større enn skjeen og mindre enn kjelen.» Ordne gjerne ekte ting på pulten først, før dere tar arket.',
        watch: 'Se hvem som begynner på nytt med «den minste av dem som er igjen» hver gang. Den eleven har en metode og kan ta fem bilder; den som gjetter, blir på arket med tre.',
      },
    },
    'K:order-by-size#storrelse-og-plassering': {
      title: 'Fra lav til høy',
      objective: 'Elevene ordner fire bilder etter høyde og nummererer dem fra 1 (lavest) til 4 (høyest).',
      note: {
        mistake: 'Elevene nummererer fra venstre mot høyre uten å se på høyden, eller de blander høy og stor og gir 4 til det bredeste bildet. Når to bilder er nesten like høye, gjetter de.',
        words: 'Still fire elever på rad og ordne dem fra lavest til høyest sammen med klassen: «Hvem er lavest? Hun får 1. Hvem er lavest av dem som er igjen?» På arket sier du: «Se fra bunnen og opp.» Bruk «lavere enn» og «høyere enn».',
        watch: 'Se på de to bildene som er nesten like høye: der ser du hvem som sammenligner og hvem som gjetter. La eleven legge en blyant vannrett over toppen av de to bildene for å se hvilket som rekker høyest.',
      },
    },
    'K:heavy-light': {
      title: 'Hva veier mest?',
      objective: 'Elevene ser på to ting fra hverdagen, tenker på hvordan de er i virkeligheten, og setter ring rundt den tyngste.',
      note: {
        mistake: 'Elevene setter ring rundt det som ser størst ut. En stor ballong blir valgt framfor en liten stein, fordi større alltid har betydd mer for dem. På arket kan to ting være tegnet like store, og da gjetter mange.',
        words: 'Ta med en ballong og en stein, eller en stor tom eske og en liten full flaske: «Hvilken er størst? Hvilken er tyngst? Hold én i hver hånd.» Si: «Stor er hvor mye plass den tar. Tung er hvor hardt den trykker ned i hånda.» Les det som står på arket: «Tenk på det virkelige livet!»',
        watch: 'Se på parene der den minste tingen er den tyngste; de viser hvem som har forstått. La elevene være skålvekt: armene ut, én ting i hver hånd, og den tunge siden går ned. Er to ting omtrent like tunge, legger dere dem på en skålvekt.',
      },
    },
    'K:classify-count-kinds': {
      title: 'Sortere og telle hver sort',
      objective: 'Elevene ser på en blandet gruppe bilder, teller hver sort for seg og skriver hvor mange det er av hver.',
      note: {
        mistake: 'Elevene teller alt på arket som én gruppe, eller de teller én sort og mister oversikten fordi bildene står hulter til bulter. Et bilde blir talt to ganger eller ikke i det hele tatt.',
        words: 'Sorter ekte ting først, for eksempel en kurv med kongler, steiner og blader fra skolegården. Si: «Nå teller vi bare konglene. Er dette en kongle? Da får den et kryss.» Lær elevene å krysse av eller sette en prikk på hvert bilde de har talt. Spør etterpå: «Hvilken sort er det flest av?»',
        watch: 'Se hvem som merker det de har talt. Den som merker og likevel får feil tall, har et telleproblem: tell høyt sammen og ta på hvert merke. Den som ikke merker, har et oversiktsproblem: gi eleven en fargeblyant og be om et kryss på hvert bilde som er talt.',
      },
    },

    // ---------- Tallene til 10 ----------
    'K:one-to-one': {
      title: 'En til hver',
      objective: 'Elevene gir hver ting nøyaktig én makker ved å tegne en strek mellom dem, én og én.',
      note: {
        mistake: 'Elevene tegner to streker til samme makker eller hopper over et bilde som står litt på siden. På arket er det like mange i begge gruppene, så blir én igjen uten makker, har eleven brukt en makker to ganger og trekker gjerne streken dit likevel, så ingen blir utenfor.',
        words: 'Del ut ved bordet først: én kopp til hver, én skje til hver kopp. Si: «Én til deg, én til deg. Hver får ÉN makker.» Bruk ordene «nok» og «ikke nok»: «Er det nok skjeer til alle koppene? Er det én til hver?»',
        watch: 'Se på strekene: én strek fra hvert bilde og én strek til hvert bilde. Den som gir ett bilde to streker, setter en finger på hver makker som er brukt («denne er tatt»). Den som kan si «det er ikke nok» uten å telle, har forstått hva det vil si å sammenligne én til én.',
      },
    },
    'K:count-how-many': {
      title: 'Tell og sett ring',
      objective: 'Elevene teller opptil 10 bilder, sier det siste tallet som antallet og setter ring rundt eller trekker strek til riktig tall.',
      note: {
        mistake: 'Elevene sier tallene fortere enn de tar på bildene, så et bilde blir talt to ganger eller hoppet over. Spør du «Hvor mange?» etter tellingen, begynner noen å telle på nytt i stedet for å si det siste tallet. På arket med streker blir 6 og 9 ofte byttet.',
        words: 'Si: «Ta på én, si ett tall.» Tell høyt sammen og legg trykk på det siste tallet: «… fem, seks. SEKS katter.» Etter tellingen spør du: «Hvor mange er det da?» og venter på ett tall, ikke en ny telling.',
        watch: 'Se på fingeren og hør på stemmen samtidig. Et barn som har stemmen foran fingeren, skal krysse ut hvert bilde mens det sier tallet. Den som må telle om igjen for å svare på «hvor mange», har ennå ikke koblet det siste tallet til antallet.',
      },
    },
    'K:subitize': {
      title: 'Hvor mange? Et raskt blikk',
      objective: 'Elevene ser raskt på en liten gruppe og setter ring rundt hvor mange det er, uten å telle én og én.',
      note: {
        mistake: 'Elevene teller hver prikk med fingeren, selv når det er to eller tre. I fem eller seks prikker ser de ikke de små gruppene (fire og to), så da har de ikke annet å gjøre enn å telle.',
        words: 'Vis en gruppe i to sekunder, dekk den til og spør: «Hvor mange så du? HVORDAN så du det?» Godta «jeg så to og to». Si: «Du talte ikke. Øynene dine visste det.» Dette er starten på den daglige tallrutinen: vis tre eller fire raske bilder i begynnelsen av hver økt resten av året, med terningmønstre, fingre og tierruter.',
        watch: 'Se etter lepper som beveger seg og fingre som peker: de elevene teller fortsatt én og én. Bli med dem på antall fra én til fire og bruk terningmønstre, som ser like ut hver gang.',
      },
    },
    'K:count-how-many#tallene-til-10': {
      title: 'Tell og skriv antallet',
      objective: 'Elevene teller opptil 10 bilder, også når de står i en tierrute, og skriver tallet.',
      note: {
        mistake: 'Elevene teller riktig, men skriver et annet tall enn det siste de sa, eller de teller på nytt og får et nytt svar. I tierruta teller mange hver prikk fra 1, også når den øverste raden er full.',
        words: 'Si: «Hvor mange? Skriv det siste tallet du sa.» På tierruta sier du: «Den øverste raden er full. Det er fem. Seks, sju.» Spør: «Hvor mange ruter er tomme? Hvor mange er det da?»',
        watch: 'Se hvem som sier «fem» med en gang ved en full rad. Et speilvendt 3 eller 7 i svaret er et skrivespørsmål, ikke en tellefeil; det tas i timene der vi skriver tallene.',
      },
    },
    'K:count-out-n': {
      title: 'Lag en mengde med så mange',
      objective: 'Elevene leser et tall og fargelegger eller tegner nøyaktig så mange, og stopper når de når tallet.',
      note: {
        mistake: 'Elevene fargelegger alle bildene i raden. De kan telle en gruppe som allerede er der, men de stopper ikke når de når tallet de skal lage. I ruta tegner noen prikkene hulter til bulter og mister tellingen.',
        words: 'Si: «Tallet er 4. Fargelegg én, to, tre, fire. STOPP. Er det fire? Sjekk.» Be eleven si tallet før det begynner og igjen til slutt: «Jeg trenger fire. Jeg har fire.» I ruta: «Begynn øverst til venstre og fyll én rad før du tar neste.»',
        watch: 'Se hvem som stopper av seg selv ved tallet og hvem som trenger at du sier «stopp». Den som trenger det, holder én finger på tallet mens den andre hånda fargelegger, så tallet er i syne hele tiden.',
      },
    },
    'K:count-how-many#tallene-til-10-2': {
      title: 'Tierruta: tell i rader',
      objective: 'Elevene kobler tall til tierruter og teller bilder som står i rader, og bruker at en full rad i tierruta er fem og en full tierrute er ti.',
      note: {
        mistake: 'Elevene teller hver prikk i tierruta fra 1, også når den øverste raden er full. Når bildene står i rader, teller noen samme rad to ganger eller hopper over en rad når de flytter seg nedover.',
        words: 'Si: «Er den øverste raden full? Da er det fem. Seks, sju, åtte.» For ni: «Ni er én mindre enn ti: én rute er tom.» Lær elevene å telle radene med fingeren: «Én rad ferdig. Neste rad.»',
        watch: 'Se hvem som sier «fem» eller «ti» uten å telle når en rad eller en tierrute er full. Den som teller én og én hver gang, legger tellebrikker i en tom tierrute og sier antallet før den teller.',
      },
    },
    'K:numeral-formation': {
      title: 'Skriv tallene 0 til 4',
      objective: 'Elevene sporer og skriver tallene 0 til 4, begynner hvert tall ved den oransje prikken og følger pilene.',
      note: {
        mistake: 'Elevene begynner nederst og tegner tallet som et bilde, så 4 blir tre løse streker i tilfeldig rekkefølge og 0 tegnes med klokka. Speilvendt 3 er vanlig i denne alderen og ikke et tegn på problemer.',
        words: 'Gi hvert tall en kort regle og bruk den samme hele året, for eksempel for 1: «Opp på skrå, og rett ned.» Spør: «Hvor starter det? Ved den oransje prikken. Hvilken vei går pilen?» La elevene skrive tallet i lufta, i sand eller på ryggen til en makker før de sporer.',
        watch: 'Se på hånda, ikke på det ferdige arket: et tall som ser riktig ut, kan være skrevet nedenfra. Se på blyantgrepet mens elevene sporer, og rett ett tall om gangen.',
      },
    },
    'K:numeral-formation#tallene-til-10': {
      title: 'Skriv tallene 5 til 9',
      objective: 'Elevene sporer tallene 5 til 9 og så alle tallene fra 0 til 9, med start ved den oransje prikken.',
      note: {
        mistake: 'Elevene tegner 8 som to sirkler oppå hverandre og 9 som en ball med en pinne satt på. 5 blir skrevet i feil rekkefølge, med hatten først. 6 og 9 blir byttet, og speilvendt 7 er vanlig.',
        words: 'Fortsett med reglene, for eksempel for 5: «Ned, rundt, og så hatten på.» For 8: «Start øverst, lag en s, og gå rett tilbake opp.» Spør før hvert nytt tall: «Hvor er den oransje prikken? Hvilken vei går pilen?»',
        watch: 'På arket med 0 til 9 ser du om formene fra forrige time holder. Merk deg hvilke tall hver elev skriver nedenfra, og øv på dem i lufta før neste ark.',
      },
    },
    'K:numeral-formation#tallene-til-10-2': {
      title: 'Tell og spor tallene til 10',
      objective: 'Elevene sporer tallene fra 1 til 10, teller bildene i en rad og sporer tallet som viser hvor mange det er.',
      note: {
        mistake: 'Elevene skriver 10 som 01, eller med nullen langt borte fra ettallet. På tellearket sporer noen tallet uten å telle, eller de teller én for mye fordi de tar med et bilde i neste rad.',
        words: 'Si: «Ti har to sifre: først 1, så 0, tett inntil.» På tellearket: «Tell først. Si tallet høyt. Spor det så.» Spør: «Passer tallet du sporet, med bildene i raden?»',
        watch: 'Se om eleven teller før den sporer eller sporer først. Den som sporer først, kobler ikke tallet til antallet ennå; la eleven legge brikker for hver rad og si tallet før blyanten kommer fram.',
      },
    },
    'K:conservation': {
      title: 'Like mange, selv om de flyttes',
      objective: 'Elevene teller to grupper av samme slag, én på rad og én spredt, skriver hvor mange det er i hver og setter ring rundt ✓ eller ✗ for om det er like mange.',
      note: {
        mistake: 'Elevene sier at den spredte gruppen har flest fordi den tar mest plass, og noen endrer svaret når de samme tingene blir skjøvet sammen. I den spredte gruppen hopper mange over en ting eller teller en to ganger.',
        words: 'Flytt brikkene mens elevene ser på. Spør: «La jeg til noen? Tok jeg bort noen? Hvor mange er det nå?» Si: «Selv om vi flytter dem, er det like mange.» For den spredte gruppen: «Sett et merke på hver du teller.»',
        watch: 'Se hvem som må telle på nytt fra 1 etter at du bare har flyttet brikkene, og hvem som sier tallet med en gang. I den spredte gruppen ser du etter eleven som teller uten å merke.',
      },
    },
    'K:colour-by-number': {
      title: 'Fargelegg etter tall',
      objective: 'Elevene leser tallet i hver del av et bilde og fargelegger delen med fargen koden gir for det tallet.',
      note: {
        mistake: 'Elevene fargelegger etter hvordan tingen burde se ut («gresset er grønt») og ikke etter tallet. De blander 6 og 9, eller fargelegger en del ved siden av fordi de ikke så etter tallet inni den.',
        words: 'Si: «Finn tallet inni delen. Finn det samme tallet i koden. Hvilken farge sier koden?» Ta én farge om gangen: «Finn alle 3-ene først. Alle 3-ene er blå.»',
        watch: 'Se hvem som går tilbake til koden for hver del. Én farge om gangen holder koden i hodet og viser deg raskt hvem som ennå ikke skiller 6 fra 9.',
      },
    },

    // ---------- Flere, færre og like mange ----------
    'K:compare-groups': {
      title: 'Lag par: flere, færre eller like mange',
      objective: 'Elevene trekker strek fra hvert bilde til en makker i den andre raden, setter ring rundt raden som har flest og fargelegger stjernen når det er like mange.',
      note: {
        mistake: 'Elevene velger raden som tar mest plass eller har de største bildene, ikke den som har flest. Når alle har en makker, setter mange likevel ring rundt en av radene og glemmer stjernen, fordi de tror at én rad alltid må vinne.',
        words: 'Si: «Gi hvert bilde én makker i den andre raden. Er noen uten makker? Da har den raden flest.» Når alle har en makker: «Ingen er til overs. Da er det LIKE MANGE, og du fargelegger stjernen.» Si «flere» og «færre» om ting: «Det er færre katter enn hunder.»',
        watch: 'Se på oppgavene der radene er like lange. Den som fargelegger stjernen der, har forstått at «like mange» også er et svar. Den som svarer med et blikk og tar feil, skal trekke strekene før den bestemmer seg.',
      },
    },
    'K:compare-groups#flere-faerre-like-mange': {
      title: 'Flere eller færre?',
      objective: 'Elevene sammenligner to grupper og setter ring rundt gruppen med flest eller gruppen med færrest.',
      note: {
        mistake: 'Elevene velger gruppen som tar mest plass eller har de største bildene. «Færrest» er et nytt ord for mange: på det arket setter de ring rundt den største gruppen igjen, fordi de har lært at det er den som skal ha ring.',
        words: 'Les ordet på arket høyt sammen før dere begynner: «FLEST» og «FÆRREST». Si: «Flest er den gruppen som har flere enn den andre. Færrest er den som har færre.» Sjekk ved å lage par eller telle begge: «Hvordan kan vi vite det sikkert?»',
        watch: 'Se hva elevene gjør når den minste gruppen er spredt utover arket. Den som teller eller lager par før den svarer, er klar; den som svarer med et blikk og tar feil, legger de to gruppene på rad med brikker.',
      },
    },
    'K:compare-groups#flere-faerre-like-mange-2': {
      title: 'Finn grupper med like mange',
      objective: 'Elevene ser på tre grupper i hver rad, finner de to gruppene som har like mange og setter ring rundt begge.',
      note: {
        mistake: 'Elevene setter ring rundt to grupper som ser like ut, med samme bilde eller samme form, uten å telle. Andre finner én gruppe de liker og setter ring bare rundt den.',
        words: 'Spør: «Hvor mange er det i denne? Og i denne? Er det like mange?» Si «like mange» og «samme antall». Vis at to grupper kan se forskjellige ut og likevel ha like mange: tre biler på rad og tre biler i en klump.',
        watch: 'Se hvem som teller alle tre gruppene før de velger, og hvem som kjenner igjen små antall med et raskt blikk. Be eleven si tallet for begge gruppene med ring rundt: «Fire og fire.»',
      },
    },
    'K:one-more-one-less': {
      title: 'Én til, én færre',
      objective: 'Elevene teller en gruppe på opptil 9 bilder, tegner én til eller krysser ut én slik merket sier, og skriver hvor mange det er nå.',
      note: {
        mistake: 'Elevene teller hele gruppen på nytt fra 1 når én kommer til, selv om svaret er det neste tallet i tellerekka. Mange tegner én til på hver oppgave og ser ikke etter merket «1 færre».',
        words: 'Spør: «Du talte 6. Én til kommer. Hvilket tall kommer rett etter 6?» og «Én går bort. Hvilket tall kommer rett før 6?» Be elevene si hele setningen: «Én mer enn 6 er 7. Én færre enn 6 er 5.» Les merket på hver oppgave høyt før blyanten kommer fram.',
        watch: 'Se hvem som sier det nye tallet uten å telle igjen. Den som teller om igjen hver gang, får flere runder med brikker i en tierrute: legg på én, si neste tall, ta bort én, si tallet før.',
      },
    },
    'K:compare-groups#flere-faerre-like-mange-3': {
      title: 'Hvilket tall er størst?',
      objective: 'Elevene ser på to tall fra 1 til 10 i hver rute, finner det største og fargelegger det.',
      note: {
        mistake: 'Elevene fargelegger tallet som står først, eller det de liker best. Noen forveksler 6 og 9 og velger feil av den grunn. Andre vet ikke hvilket av to tall som kommer sist i tellerekka uten å telle fra 1.',
        words: 'Si: «Tell fram til begge tallene. Det som kommer sist når vi teller, er størst.» Pek på tallrekka på veggen: «Hvilket tall ligger lengst fra 1?» Er eleven i tvil: «Vis begge tallene på fingrene. Hvilken hånd har flest?»',
        watch: 'Se hvem som svarer med en gang og hvem som teller fra 1 for hver rute. Den som teller fra 1, har ennå ikke tallrekka i hodet; ta mer telling videre fra et tall i den daglige tallrutinen.',
      },
    },
    'K:estimate': {
      title: 'Gjett først, tell etterpå',
      objective: 'Elevene ser på en stor gruppe, setter ring rundt det beste anslaget av to tall og sjekker etterpå ved å telle.',
      note: {
        mistake: 'Elevene teller i smug før de gjetter, fordi de vil ha rett. Eller de sier et vilt tall («hundre») for åtte ting. Begge deler viser at et anslag ennå ikke er et tankesteg for dem.',
        words: 'Si: «Et godt gjett heter et ANSLAG i matematikken. Et anslag er ikke en telling. Se, tenk og si: nærmere 5 eller nærmere 20?» Etter tellingen: «Var anslaget ditt nær? Det trenger ikke være likt.» Ros gode anslag, ikke bare de som traff.',
        watch: 'Se hvem som endrer ringen etter tellingen. Si til klassen at anslaget står som det står; tellingen er et annet svar. Legg merke til hvem som bruker en gruppe de kjenner («det ser ut som en full tierrute»).',
      },
    },
    'K:tally-marks': {
      title: 'Tellestreker',
      objective: 'Elevene viser et antall med tellestreker, der den femte streken går på skrå over de fire første, og leser tellestreker som et tall.',
      note: {
        mistake: 'Elevene tegner fem streker rett opp og legger en sjette over dem, så hver bunt blir seks. Andre krysser aldri og tegner én lang rad med enkeltstreker.',
        words: 'Si mens dere tegner: «En, to, tre, fire, og så LUKKER vi porten.» Si: «Porten er nummer fem. Den er ikke en ekstra.» Når dere leser, starter dere med bunten: «Fem … seks, sju.» Med to bunter: «Fem, ti … elleve.»',
        watch: 'Se mens elevene tegner: tell de stående strekene før tverrstreken kommer. Når de leser tellestreker, lytter du etter «fem» sagt med en gang for en bunt, ikke «en, to, tre, fire, fem».',
      },
    },
    'K:compare-groups#flere-faerre-like-mange-4': {
      title: 'Navnet mitt: skriv, tell og sammenlign',
      objective: 'Elevene skriver navnet sitt med én bokstav i hver rute, teller bokstavene, skriver navnet til en venn og setter ring rundt navnet med flest bokstaver.',
      note: {
        mistake: 'Elevene setter ring rundt navnet som ser lengst ut fordi bokstavene er store eller spredt, ikke det med flest bokstaver. Noen skriver to bokstaver i en rute eller hopper over ruter, og da blir tellingen feil.',
        words: 'Si: «Én bokstav i hver rute. Tell rutene du har skrevet i.» Spør: «Hvem har flest bokstaver? Hvor mange flere?» La to elever legge arkene under hverandre, rute mot rute, så de ser hvilke bokstaver som er uten makker.',
        watch: 'Se hvem som teller rutene og hvem som ser på hvor langt navnet er. Har to navn like mange bokstaver, er det et godt øyeblikk for «like mange». Lag gjerne en oversikt på tavla etterpå over hvor mange bokstaver navnene i klassen har.',
      },
    },

    // ---------- Geometriske figurer rundt oss ----------
    'K:shape-naming': {
      title: 'Hva heter figuren?',
      objective: 'Elevene kjenner igjen og navngir sirkel, kvadrat, trekant og rektangel, også når figuren er snudd eller smal, og fargelegger figurer etter en figurkode.',
      note: {
        mistake: 'Elevene kjenner igjen en trekant bare når den står på den flate siden med spissen opp. En trekant på spissen er «opp ned» eller «ikke en trekant», og et kvadrat på hjørnet blir en «rute». Mange kaller alle figurer med fire sider «firkant» og skiller ikke kvadrat og rektangel.',
        words: 'Snu en figur i hånda og spør: «Er den fortsatt en trekant? Hvorfor?» Gi grunnen hver gang: «Den har tre rette sider og tre hjørner, så den er en trekant.» For det snudde kvadratet: «Fire like lange sider og fire rette hjørner. Det er fortsatt et kvadrat.»',
        watch: 'Lytt til hva elevene sier om den lange, smale trekanten og det snudde kvadratet. Den som teller sidene for å bestemme seg, bruker regelen; den som sier «den ser ikke sånn ut», går etter bildet. På kodearket ser du hvem som går tilbake til koden for hver figur.',
      },
    },
    'K:scene-search': {
      title: 'Figurjakt',
      objective: 'Elevene leter i et fullt bilde etter alle bildene eller figurene som er like den i ruten, og setter ring rundt alle.',
      note: {
        mistake: 'Elevene setter ring rundt de to eller tre første de ser og slutter der. Eller de setter ring rundt et bilde som bare har samme farge eller nesten samme form.',
        words: 'Spør: «Er den helt lik den i ruten? Har du funnet alle? Hvordan vet du det?» Lær bort en vei for øynene: «Begynn øverst og gå rad for rad, som når vi leser.»',
        watch: 'Se hvem som leter i rekkefølge og hvem som hopper rundt på arket. De som hopper rundt, går glipp av bilder; gi dem en papirstrimmel som de skyver nedover arket, rad for rad.',
      },
    },
    'K:scene-search#geometriske-figurer': {
      title: 'Figurer i nærmiljøet',
      objective: 'Elevene ser på bilder av ting fra hverdagen og fargelegger figuren tingen har: sirkel eller rektangel.',
      note: {
        mistake: 'Elevene tenker på hva tingen er, ikke hvilken form den har: en klokke er «klokke» og ikke sirkel. Ting som er nesten runde eller har avrundede hjørner, gjør dem usikre, og noen fargelegger begge figurene for å være sikre.',
        words: 'Gå på figurjakt i klasserommet og skolegården før arket: «Hvilken figur har døra? Klokka? Tavla?» Si: «Følg kanten med fingeren. Er den rund hele veien rundt? Da er det en sirkel. Har den fire rette sider og fire hjørner? Da er det et rektangel.»',
        watch: 'Lytt etter om eleven forklarer med kanten og hjørnene. La elevene tegne tre ting de finner på skolen og si hvilken figur hver ting har, og snakk om hvordan de kan sortere tingene.',
      },
    },
    'K:count-sides': {
      title: 'Tell sidene og sorter',
      objective: 'Elevene teller sidene på en figur, skriver tallet og trekker strek fra hver figur til antallet sider den har.',
      note: {
        mistake: 'Elevene teller rundt figuren og glemmer hvor de begynte, så én side blir talt to ganger. Noen teller sider og hjørner sammen, og noen sier at en sirkel har én side.',
        words: 'Si: «Sett et merke på siden du begynner med. Følg hver side med fingeren og tell. Stopp ved merket.» Spør: «Er en side rett? Hvor mange rette sider har da en sirkel?» (Ingen.)',
        watch: 'Se hvem som merker siden de begynner med. Sjekk figurene med seks sider først: der viser en dobbel telling seg.',
      },
    },
    'K:compose-shapes': {
      title: 'Legg figurer av tangrambrikker',
      objective: 'Elevene legger tangrambrikker sammen til en figur og tegner strekene der brikkene møtes inni en figur.',
      note: {
        mistake: 'Elevene legger en brikke slik den kom ut av arket og gir opp når den ikke passer. De tenker ikke på å snu den eller vende den. På tegnearket tegner de en strek der ingen brikker kan møtes.',
        words: 'Si: «Snu den. Vend den. Skyv den.» Si hva som skjedde: «To små trekanter ble et kvadrat.» Spør: «Hvilken brikke fyller dette hjørnet? Hvilken side på brikken er den lange?»',
        watch: 'Se hvem som snur en brikke før de ber om hjelp. Saksen hører med i denne timen: et barn som klipper av et hjørne, får ikke brikkene til å passe, så klipp ut settene på forhånd til elever som ennå ikke klipper langs en strek.',
      },
    },
    'K:shape-naming#geometriske-figurer': {
      title: 'Trekanter og kvadrater i tangram',
      objective: 'Elevene teller trekantene og kvadratene i tangrambilder og skriver hvor mange det er av hver.',
      note: {
        mistake: 'Elevene teller de store trekantene og glemmer de små eller den mellomstore. Parallellogrammet blir talt som kvadrat fordi det har fire sider, og en trekant som ligger på skrå, blir hoppet over.',
        words: 'Si: «En trekant har tre sider. Et kvadrat har fire like lange sider og fire rette hjørner. Er denne brikken et kvadrat? Hvorfor ikke?» Be elevene sette en prikk på hver trekant de har talt, og et kryss på hvert kvadrat.',
        watch: 'Se hvem som merker hver brikke de teller. Lytt etter hva elevene sier om parallellogrammet: «Den har fire sider, men hjørnene er skjeve» er et godt svar.',
      },
    },
    '2:flat-or-solid': {
      title: 'Flat eller romlig?',
      objective: 'Elevene sorterer figurer i flate figurer og romfigurer og trekker strek til riktig kurv: flate figurer til venstre, romfigurer til høyre.',
      note: {
        mistake: 'Elevene kaller en ball en sirkel og en eske et kvadrat: romfiguren får navnet på den flate siden sin. På papiret er alt tegnet flatt, så tegningen av en kube blir sortert som flat.',
        words: 'Si: «En flat figur ligger flatt som et ark; den har ingen tykkelse. En romfigur kan du holde i hånda; den tar plass.» Hold opp en ekte eske: «Dette er en romfigur. Siden er et rektangel.» Spør: «Kan du løfte den? Kan du fylle den?»',
        watch: 'Lytt etter elever som kaller en ball en sirkel eller en kube et kvadrat. Ha ekte ting på pulten; tegninger av romfigurer er vanskelige å lese for barn som ikke har holdt i dem.',
      },
    },
    '2:solids-in-real-life': {
      title: 'Romfigurer rundt oss',
      objective: 'Elevene kobler kule, kube, sylinder, kjegle, prisme og pyramide til ting fra hverdagen med samme form, og sier navnet på romfiguren.',
      note: {
        mistake: 'Elevene kobler etter størrelse eller farge, eller etter én ting: alt som er spisst, er en kjegle, så pyramide og kjegle blir blandet. En boks som ligger på siden, blir ikke sett som en sylinder. Noen kaller fortsatt ballen en sirkel og esken et kvadrat.',
        words: 'Gi hver romfigur en ting: «En boks er en sylinder. En ball er en kule. En kremmerhuslue er en kjegle.» Spør hva som skiller to av dem: «Kjeglen har en rund bunn og en buet side. Pyramiden har en bunn med rette sider og hjørner, og de andre sidene er trekanter.»',
        watch: 'Gå på romfigurjakt i klasserommet og la elevene si hvert navn høyt. Sjekk kjegle og pyramide, og kube og prisme; det er parene elevene blander.',
      },
    },
    'K:mirror-image': {
      title: 'Speilbilder',
      objective: 'Elevene ser på et bilde og velger det bildet som viser det slik et speil ville vist det.',
      note: {
        mistake: 'Elevene setter ring rundt bildet som er helt likt, eller det som står opp ned. De ser ennå ikke at et speil bytter om på venstre og høyre og beholder opp og ned.',
        words: 'Hold et lite speil ved siden av et bilde og spør: «Hunden ser mot venstre. Hvilken vei ser hunden i speilet?» Si: «I et speil bytter venstre og høyre plass. Opp er fortsatt opp.»',
        watch: 'Legg merke til hvilket feil svar eleven velger. Det like bildet betyr at eleven ikke har sett byttet; bildet opp ned betyr at eleven snur i stedet for å speile. Vis forskjellen: tegn en hund med tykk tusj på den ene halvdelen av et brettet ark, hold arket mot vinduet og tegn av på den andre halvdelen. De to hundene ser mot hverandre, og ingen av dem står opp ned.',
      },
    },

    // ---------- Mønstre og ukedager ----------
    'K:patterns': {
      title: 'Hva kommer etter? AB- og ABC-mønstre',
      objective: 'Elevene leser et mønster høyt, finner enheten som gjentar seg og setter ring rundt det som kommer etter, i mønstre med to og tre deler.',
      note: {
        mistake: 'Elevene ser bare på det siste bildet og velger et som er forskjellig fra det. Det fungerer i et mønster med to deler, men ikke med tre. Andre velger det første bildet i rekka hver gang.',
        words: 'Les mønsteret høyt sammen og pek: «eple, pære, eple, pære, eple …» Stopp og la klassen si det neste. Spør: «Hvilken del kommer igjen og igjen?» Kall den «enheten som gjentar seg».',
        watch: 'Se hvem som kan si enheten («eple, pære»), ikke bare det neste bildet. Et barn som leser rekka riktig og setter ring rundt feil bilde, sluttet å lese før det så på valgene: la eleven lese rekka igjen, si det neste ordet høyt og først da lete etter det blant valgene.',
      },
    },
    'K:patterns#monstre-og-ukedager': {
      title: 'AABB-mønstre og mønstre som mangler',
      objective: 'Elevene finner det som kommer etter i AABB-mønstre og det som hører hjemme i en tom rute midt i et mønster.',
      note: {
        mistake: 'Elevene leser et AABB-mønster som AB: etter én katt velger de hund, selv om det skal komme en katt til. Når ruten som mangler står midt i rekka, ser mange bare på bildet rett foran.',
        words: 'Les høyt og bruk kroppen: «katt, katt, hund, hund …» og «klapp, klapp, stamp, stamp». Spør: «Hvor lang er enheten som gjentar seg? To katter og to hunder.» For den tomme ruten: «Les hele rekka og klapp i den tomme ruten. Hva skulle stått der?»',
        watch: 'Se hvem som sier hele enheten («katt, katt, hund, hund») og ikke bare ett bilde. Den som feiler på AABB, bygger mønsteret med to farger klosser før arket.',
      },
    },
    'K:patterns#monstre-og-ukedager-2': {
      title: 'Mønstre med størrelse og retning',
      objective: 'Elevene finner det som kommer etter i mønstre der det som endrer seg, er størrelsen (stor, liten) eller retningen (opp, ned).',
      note: {
        mistake: 'Elevene ser bare på hva bildet viser og overser at mønsteret ligger i størrelsen eller retningen: alle bildene er epler, så de velger et eple, men i feil størrelse. På opp og ned-arket ser mange ikke at bildet har snudd.',
        words: 'Les mønsteret med ordet som skifter: «stor, liten, stor, liten …» eller «opp, ned, opp, ned …». Spør: «Hva er likt på alle bildene? Hva er det som skifter?» Vis med kroppen: reis deg for opp og sett deg for ned.',
        watch: 'Se hvem som kan si hva som skifter i rekka før de velger. Den som velger riktig ting i feil størrelse, har sett tingen, men ikke mønsteret; la eleven si «stor» eller «liten» høyt for hvert bilde.',
      },
    },
    'K:patterns#monstre-og-ukedager-3': {
      title: 'Voksende mønstre og figurmønstre',
      objective: 'Elevene finner gruppen som kommer etter i et mønster som vokser, og figuren som kommer etter i et mønster av geometriske figurer.',
      note: {
        mistake: 'I det voksende mønsteret velger elevene en gruppe som er like stor som den siste, eller en som er mye større, fordi de ikke har sett hvor mye det vokser hver gang. I figurmønstrene ser noen bare på én ting ved figuren og overser resten.',
        words: 'Tell gruppene høyt: «én, to, tre … hvor mange blir det neste gang?» Bygg mønsteret med klosser: et tårn med én, så to, så tre. Spør: «Hvor mye vokser det hver gang?» For figurmønstrene: «Si navnet på hver figur mens du peker.»',
        watch: 'Se hvem som kan si regelen («det kommer én til hver gang») og ikke bare finne neste gruppe. La elevene lage sitt eget mønster med klosser eller perler og forklare det for en makker.',
      },
    },
    'K:odd-even-pairing': {
      title: 'Partall og oddetall: lag par',
      objective: 'Elevene setter bildene i en gruppe sammen to og to og sier at tallet er et partall når alle har en makker, og et oddetall når én blir til overs.',
      note: {
        mistake: 'Elevene setter ring rundt tre bilder sammen eller glemmer et bilde som står langt unna. Da ender de med én til overs som ikke skulle vært der, eller ingen til overs når det skulle vært én.',
        words: 'Si: «To og to. Har alle en makker?» Gi det navn: «Ingen er til overs. Seks er et PARTALL.» «Én er til overs. Sju er et ODDETALL.» Still klassen opp to og to: «Går klassen opp i par i dag?»',
        watch: 'Sjekk at hver ring har nøyaktig to bilder. Dette er en første smak på partall og oddetall, som kommer igjen i 1. trinn: målet nå er nøyaktig pardannelse, ikke å kunne utenat hvilke tall som er oddetall.',
      },
    },
    'K:days-of-week': {
      title: 'Ukedagene',
      objective: 'Elevene sier de sju ukedagene i rekkefølge fra mandag og nummererer dem fra 1 til 7.',
      note: {
        mistake: 'Elevene kan si ukedagene som en regle, men kan ikke starte i midten: spør du hva som kommer etter onsdag, begynner de på mandag. Tirsdag og torsdag blir blandet fordi begge begynner på t, og lørdag og søndag fordi de ligner og kommer sist.',
        words: 'Spør hver morgen: «Hvilken dag er det i dag? Hvilken dag var det i går? Hvilken dag er det i morgen?» Pek på ordene mens klassen sier dem. For tirsdag og torsdag: «Se på bokstav nummer to: TI-rsdag og TO-rsdag.»',
        watch: 'Se hvem som må ta hele regla for hvert svar. Les dagene på arket høyt sammen før elevene nummererer; de fleste kjenner dem igjen på forbokstaven, ikke ved å lese.',
      },
    },

    // ---------- Tallene til 20 ----------
    'K:numeral-formation#tallene-til-20': {
      title: 'Skriv tallene 11 til 20',
      objective: 'Elevene sporer tallene fra 11 til 20, med start ved den oransje prikken, og ser at alle tallene har to sifre.',
      note: {
        mistake: 'Elevene skriver sifrene i den rekkefølgen de hører dem: i «tretten» hører de tre først og skriver 31, og sytten blir 71. Noen skriver 20 som 02.',
        words: 'Si: «Tretten: først 1, så 3. Ettallet står for tieren.» Pek nedover arket: «Alle tallene her begynner med 1, bortsett fra det siste. Hva begynner 20 med?» Fortsett å spørre: «Hvor er den oransje prikken?»',
        watch: 'Se på rekkefølgen eleven skriver sifrene i: den som skriver 3 først og klemmer inn 1 foran, har tenkt tretten som tre og ti. Se etter snudde sifre når elevene skriver tallene selv i senere timer.',
      },
    },
    'K:count-how-many#tallene-til-20': {
      title: 'Tell og skriv: 11 til 20',
      objective: 'Elevene teller mellom 11 og 20 bilder og skriver hvor mange det er til sammen.',
      note: {
        mistake: 'I en stor gruppe mister elevene tellingen, teller et bilde to ganger eller hopper over et. Når tallet skal skrives, snur mange sifrene: fjorten blir 41.',
        words: 'Si: «Sett et kryss på hvert bilde du har talt.» Vis en raskere vei: «Tell ti og sett ring rundt dem. Det er tieren. Tell så videre: elleve, tolv, tretten.» Si tallet høyt og pek på sifrene: «Fjorten er ti og fire: 1 og 4.»',
        watch: 'Se hvem som merker det de har talt. Den som får forskjellig svar hver gang den teller, trenger merking, ikke flere ark. Se etter snudde sifre i 13 til 19.',
      },
    },
    'K:count-forward-missing': {
      title: 'Tall som mangler',
      objective: 'Elevene teller langs en tallstripe til 10 og til 20 og skriver tallene som mangler.',
      note: {
        mistake: 'Elevene kan telle fra 1, men kan ikke si hva som kommer etter et tall midt i rekka: for å fylle ruten etter 7 går de tilbake og hvisker fra 1. Etter ti hopper mange over 13 eller 15, og noen skriver 31 for tretten eller 71 for sytten.',
        words: 'Spør: «Hva kommer rett etter 7? Si det uten å starte på 1.» Tell videre sammen fra forskjellige tall: «Start på 6. Sju, åtte, ni.» Si tallene etter ti tydelig og pek: «tret-ten, fjor-ten, fem-ten».',
        watch: 'Se hvem som hvisker fra 1 for hver tom rute. Den eleven trenger mange korte «start på … og tell videre»-runder høyt før flere ark. Sjekk elleve, tolv og tretten, som ikke høres ut som det de er.',
      },
    },
    'K:dot-to-dot-sequence': {
      title: 'Prikk til prikk i tallrekkefølge',
      objective: 'Elevene trekker strek fra prikk til prikk i tallrekkefølge, fra 1 til 10 og fra 11 til 20, til bildet er ferdig.',
      note: {
        mistake: 'Elevene trekker strek til den nærmeste prikken, ikke til neste tall. De leser 12 som 21, eller de løfter blyanten, mister plassen og finner ikke tilbake.',
        words: 'Si: «Si tallet du står på. Hva kommer etter? Finn det FØR du tegner.» Hold én finger på prikken du står på, og let etter neste tall med øynene.',
        watch: 'Se på de tre første strekene. Den som leter etter neste tall før blyanten flytter seg, klarer resten alene. Blir bildet feil, teller dere høyt langs strekene sammen for å finne hvor rekkefølgen brøt.',
      },
    },
    'K:dot-to-dot-sequence#tallene-til-20': {
      title: 'Prikk til prikk til 20',
      objective: 'Elevene trekker strek fra prikk til prikk i riktig rekkefølge til bildet kommer fram, og bruker tallrekka helt til 20.',
      note: {
        mistake: 'Når tallene går over ti, leter elevene etter 21 når de skal til 12, eller går til den nærmeste prikken. Noen hopper over et tall og merker det først når bildet blir rart.',
        words: 'Si tallet du står på og det neste høyt: «Fjorten. Hva kommer etter? Femten. Finn femten FØR du tegner.» Ha en tallstripe til 20 på pulten, så eleven kan se rekkefølgen.',
        watch: 'Når bildet blir skjevt, teller dere langs strekene sammen for å finne hvor rekkefølgen brøt. Den som klarer seg uten tallstripa etter ti, kan tallrekka til 20.',
      },
    },
    'K:colour-by-number#tallene-til-20': {
      title: 'Fargelegg etter tall: bilder',
      objective: 'Elevene leser tallet i hver del av et bilde med mange deler og fargelegger delen med fargen som hører til tallet.',
      note: {
        mistake: 'Elevene fargelegger de store delene og lar de små stå hvite, eller de fargelegger etter hvordan tingen burde se ut. Når delene er små, fargelegger mange over i delen ved siden av og ser ikke tallet der.',
        words: 'Si: «Én farge om gangen. Finn alle delene med samme tall først.» Spør til slutt: «Har alle delene fått farge? Se etter små deler som fortsatt er hvite.»',
        watch: 'Se hvem som går tilbake til koden for hver farge, og hvem som lar små deler stå tomme. Et bilde med mange deler tar tid; det kan godt bli ferdig over to økter.',
      },
    },
    'K:before-after-back': {
      title: 'Før og etter, telle baklengs',
      objective: 'Elevene skriver tallet som kommer før og tallet som kommer etter, og teller baklengs fra 10.',
      note: {
        mistake: '«Etter» er lett fordi det er neste ord i tellinga. «Før» er vanskelig: elevene skriver tallet etter en gang til, eller teller opp fra 1 for å finne det. Når de teller baklengs, hopper de over et tall eller går fra 10 til 8.',
        words: 'På tallinja: «Sett fingeren på 6. Tallet FØR er ett steg tilbake. Tallet ETTER er ett steg fram.» Tell ned som før en rakett: «Ti, ni, åtte … null!» Si «én mindre» for før og «én mer» for etter.',
        watch: 'Se hvem som finner tallet før uten å telle opp fra 1. Den som ikke klarer det, bruker tallinja på hver oppgave; ta den bort først når eleven slutter å se på den.',
      },
    },
    'K:before-after-back#tallene-til-20': {
      title: 'Tallet i midten og telle baklengs fra 10',
      objective: 'Elevene skriver tallet som kommer mellom to tall, og trekker strek fra prikk til prikk mens de teller baklengs fra 10 til 1.',
      note: {
        mistake: 'For tallet imellom skriver elevene tallet etter det første uten å sjekke det andre. På prikkarket starter mange på 1 av gammel vane og får et bilde som ikke stemmer.',
        words: 'Si begge tallene høyt og ta en pause: «Sju, …, ni. Hva står i midten?» På prikkarket: «Start på 10. Ti, ni, åtte: finn neste tall før du tegner.» Tell ned sammen som før en rakett før dere begynner.',
        watch: 'Se hvem som starter på 10 og hvem som må telle fra 1 for å finne tallet foran. Den som teller fra 1 hver gang, får bruke tallinja til tallet i midten.',
      },
    },
    'K:count-on': {
      title: 'Tell videre fra esken',
      objective: 'Elevene starter på tallet som står på en lukket eske, teller videre på bildene ved siden av og skriver hvor mange det er til sammen, opp til 10.',
      note: {
        mistake: 'Elevene begynner på 1 igjen og prøver å telle det de ikke kan se inni esken. Andre sier tallet på esken en gang til for det første bildet ved siden av og ender én for lite.',
        words: 'Trykk på esken og dra ut tallet: «Seeeks.» Pek så på hvert bilde ved siden av: «sju, åtte.» Spør: «Må vi telle det som er inni esken? Hva forteller tallet på esken oss?»',
        watch: 'Lytt til det første ordet eleven sier. Den som hvisker «en, to, tre» opp til tallet på esken, teller fortsatt alt. Øv med en ekte lukket pose med tallet skrevet på.',
      },
    },
    'K:ordinal-position': {
      title: 'Første, andre, tredje',
      objective: 'Elevene finner første, andre, tredje og senere plass i en rekke ved å telle fra den enden som er merket med pil eller flagg.',
      note: {
        mistake: 'Elevene teller alltid fra venstre, også når pilen eller flagget står til høyre. Noen merker like mange bilder som tallet (tre bilder for «tredje») og ikke det ene bildet på tredje plass.',
        words: 'Spør først: «Hvor begynner rekka? Finn pilen.» Så: «Første, andre, tredje. Den TREDJE er bare denne ene.» Still fem elever på rad og spør: «Hvem er nummer to? Snu dere. Hvem er nummer to nå?»',
        watch: 'Se hva som skjer når starten er til høyre. Den som leter etter pilen eller flagget før den teller, har forstått. Hold tre og tredje fra hverandre: «Tre er hvor mange. Tredje er hvilken.»',
      },
    },
    'K:ordinal-position#tallene-til-20': {
      title: 'Hvilken plass? Tell fra begge sider',
      objective: 'Elevene skriver plassen til merkede bilder i en rekke og teller fra flagget, som kan stå i den ene eller den andre enden.',
      note: {
        mistake: 'Elevene teller fra venstre selv når flagget står i den høyre enden. Noen skriver hvor mange bilder som står før det merkede, og ender én plass feil.',
        words: 'Si: «Se etter flagget først. Der begynner vi å telle.» Pek og tell sammen: «Første, andre, tredje, fjerde. Den merkede står på fjerde plass.» Spør: «Hvis flagget stod i den andre enden, hvilken plass hadde den da?»',
        watch: 'Se på oppgavene der flagget står til høyre: de viser hvem som har forstått at plassen avhenger av hvor vi begynner. Gjør det samme med en rekke elever i gangen før dere går ut.',
      },
    },

    // ---------- Ti og noen til ----------
    'K:teen-numbers': {
      title: 'Ti og noen til',
      objective: 'Elevene setter ring rundt ti av 11 til 19 ruter, skriver hvor mange som er igjen og skriver tallet, for eksempel ti og tre er 13.',
      note: {
        mistake: 'Elevene setter ring rundt for få eller for mange ruter fordi de teller fort, og da blir resten feil. Når tallet skal skrives, snur mange sifrene og skriver 31 for tretten, fordi de hører tre først. Elleve og tolv sier ingenting om tieren i navnet.',
        words: 'Si: «Tell nøyaktig ti og sett ring rundt. Den ringen er tieren. Hvor mange er utenfor?» Si: «Ti og tre til er tretten. Ettallet er tieren, og treren er de som er igjen.» For elleve og tolv: «Elleve er ti og én. Tolv er ti og to.»',
        watch: 'Tell rutene i ringen til eleven: er det ti? Se etter snudde sifre i 13 til 19, der vi sier enerne først.',
      },
    },
    'K:teen-numbers#ti-og-noen-til': {
      title: 'Tall til 20 i to tierruter',
      objective: 'Elevene teller det som er i to tierruter, én full og én med 1 til 9, skriver tallet og fullfører regnestykket med ti og resten.',
      note: {
        mistake: 'Elevene teller hver brikke i den fulle tierruta én og én. Når de skriver, snur noen sifrene (31 for 13), og i regnestykket skriver mange hele tallet der bare resten skal stå.',
        words: 'Spør: «Er den første tierruta full? Da vet du at det er ti. Du trenger ikke telle den.» Si: «Ti og tre til er tretten. Ettallet er den fulle tierruta, treren er den andre.»',
        watch: 'Se hvem som teller den fulle tierruta brikke for brikke. Se på de skrevne tallene etter snudde sifre, særlig fra 13 til 19.',
      },
    },
    'K:teen-numbers#ti-og-noen-til-2': {
      title: 'Tegn tallet i to tierruter',
      objective: 'Elevene leser et tall over ti og tegner like mange prikker i to tierruter, med den første tierruta full før de begynner på den andre.',
      note: {
        mistake: 'Elevene tegner i begge tierrutene samtidig eller begynner på den andre før den første er full, så tieren ikke synes. Andre tegner like mange prikker som sifrene: én prikk i den første og fire i den andre for 14.',
        words: 'Si: «Fyll den første tierruta helt. Det er tieren. Hvor mange flere trenger du?» Si tallet som ti og noen til: «Fjorten er ti og fire.» Pek på 1 i 14: «Ettallet betyr en hel tierrute, ikke én prikk.»',
        watch: 'Se etter én prikk i den første tierruta: den eleven leser sifrene hver for seg og trenger flere runder med ti brikker og noen til. Den som fyller den første tierruta raskt og teller videre i den andre, er klar for neste ark.',
      },
    },
    'K:teen-numbers#ti-og-noen-til-3': {
      title: 'Ti og hvor mange til?',
      objective: 'Elevene skriver tallet som mangler i en tallvenn der ti er den ene delen og det hele er et tall fra 11 til 19.',
      note: {
        mistake: 'Elevene legger sammen de to tallene de ser og skriver for eksempel 24 når det hele er 14 og ti er den ene delen. Andre teller på fingrene fra 1 i stedet for å se resten i tallet.',
        words: 'Si: «Det hele er fjorten. Den ene delen er ti. Hvor mye er den andre delen?» Si: «Fjorten er ti og fire.» Pek på sifrene: «Treren i 13 er de som er igjen etter tieren.»',
        watch: 'Se hvem som leser resten rett av tallet og hvem som teller videre fra 10 på fingrene. Begge er riktig nå; den som legger sammen og får et tall større enn det hele, går tilbake til to tierruter med brikker.',
      },
    },

    // ---------- Legge til og trekke fra ----------
    'K:combine-groups': {
      title: 'Hvor mange til sammen?',
      objective: 'Elevene legger to grupper sammen, teller alle og skriver hvor mange det er til sammen.',
      note: {
        mistake: 'Elevene teller den første gruppen, begynner på 1 igjen for den andre og skriver det andre tallet. De teller to grupper, men slår dem ennå ikke sammen.',
        words: 'Si: «Her er tre. Her er to. Skyv dem sammen. Hvor mange er det TIL SAMMEN?» Tell over mellomrommet uten å stoppe: «en, to, tre … fire, fem.» Si og skriv setningen på tavla: «Tre og to er fem. Tre pluss to er lik fem: 3 + 2 = 5.» Bruk «til sammen» og «i alt» om svaret.',
        watch: 'Se hva som skjer ved mellomrommet mellom gruppene. Den som fortsetter å telle, har slått dem sammen. Den som sier det første tallet og teller videre fra det, bruker allerede en strategi fra 1. trinn; la eleven gjøre det.',
      },
    },
    'K:take-away': {
      title: 'Ta bort: hvor mange er igjen?',
      objective: 'Elevene ser på en tierrute der noen prikker er strøket over, teller prikkene som er igjen og skriver hvor mange det er.',
      note: {
        mistake: 'Elevene teller alle prikkene, overstrøket eller ikke, og skriver tallet de begynte med. Andre teller de overstrøkne og skriver hvor mange som ble tatt bort, ikke hvor mange som er igjen.',
        words: 'Si: «Sju prikker. To er strøket over; de er borte. Tell dem som fortsatt er der.» Si setningen og skriv den på tavla: «Sju, ta bort to, er fem: 7 − 2 = 5.» Spør: «Hvilket tall forteller hvor mange som er igjen?»',
        watch: 'Se hvilke prikker eleven tar på når den teller. Med ekte brikker på en tierrute av papir skyver eleven de som tas bort, ut av ruta, så bare de som er igjen ligger der.',
      },
    },
    '1:word-problems#legge-til-og-trekke-fra-2': {
      title: 'Regnefortellinger: hvor mange i alt?',
      objective: 'Elevene lytter til regnefortellinger der to grupper legges sammen, fargelegger bildene slik fortellingen sier, lar resten stå hvite og skriver tallene.',
      note: {
        mistake: 'Elevene fargelegger alle bildene i raden, eller de fargelegger riktig antall, men skriver bare den ene gruppen. Mange har glemt det første tallet når du kommer til det andre.',
        words: 'Les én fortelling om gangen, sakte, og les den to ganger. Ta pause etter hvert tall: «Fargelegg tre. Stopp. Nå fargelegger du to til.» Spør: «Hvor mange har du fargelagt i alt?» Bruk «til sammen» og «i alt».',
        watch: 'Se på de hvite bildene: står de riktige igjen? Den som fargelegger alt, trenger at du sier «stopp» høyt og holder opp fingrene mens du leser.',
      },
    },
    '1:word-problems#legge-til-og-trekke-fra-3': {
      title: 'Tegn og løs regnefortellinger',
      objective: 'Elevene lytter til regnefortellinger der noen kommer til eller noen går bort, tegner dem i ruta og skriver svaret.',
      note: {
        mistake: 'Elevene bruker lang tid på fine tegninger og mister tallene underveis, eller de tegner bare den ene gruppen. Noen tegner riktig, men skriver det siste tallet de hørte i stedet for svaret.',
        words: 'Si: «En regnetegning går fort: en ring eller en strek for hver ting.» Les fortellingen igjen mens eleven tegner: «Tegn tre. Nå kommer to til. Tegn dem.» Når noen går bort: «Tegn sju. To går. Stryk over to. Hvor mange er IGJEN?» Spør: «Hvor viser tegningen din svaret?»',
        watch: 'Be eleven fortelle om tegningen sin. Den som kan peke på gruppene og si hva som skjedde, har forstått fortellingen. La elevene til slutt finne på en egen regnefortelling fra lek eller friminutt til en makker.',
      },
    },
    'K:fact-fluency-colour-code': {
      title: 'Regn og fargelegg: pluss og minus',
      objective: 'Elevene regner ut pluss- og minusstykker og fargelegger hver figur med fargen som hører til svaret.',
      note: {
        mistake: 'Elevene ser to tall og legger sammen, også når tegnet er minus. Eller de regner riktig og fargelegger etter det første tallet i stykket og ikke etter svaret.',
        words: 'Si: «Se på tegnet først. Er det pluss eller minus?» Så: «Skriv svaret lite inni figuren. Finn SÅ det tallet i koden.» La elevene bruke fingrene eller en tierrute; dette arket er øving, ikke en fartsprøve.',
        watch: 'Se hvem som skriver svarene før de fargelegger. Bildet viser feilene av seg selv: en figur i feil farge er et stykke dere ser på sammen. Ha brikker og tierrute for hånden når stykkene går opp til 10.',
      },
    },

    // ---------- Tallvenner og tiervenner ----------
    'K:number-bonds-k': {
      title: 'Femmervenner og tallvenner til 10',
      objective: 'Elevene deler et tall opp til 10 i to deler og skriver delen som mangler i den stiplede sirkelen.',
      note: {
        mistake: 'Elevene legger sammen de to tallene de ser. Når tallvennen har 5 øverst og 2 under, skriver de 7 i den tomme sirkelen, fordi alle tall så langt har vært noe å legge sammen.',
        words: 'Pek og si: «Den øverste sirkelen er DET HELE. De to under er DELENE.» Spør: «Fem er det hele. To er den ene delen. Hva er den andre?» Vis det med fem brikker eller fem fingre: «To her. Hvor mange er der borte?» Kall parene femmervenner: «fire og én, tre og to».',
        watch: 'Se etter svar som er større enn det hele: den eleven la sammen. Gå tilbake til brikker og del én gruppe på ulike måter før dere tar arket igjen.',
      },
    },
    'K:number-bonds-k#tallvenner': {
      title: 'Del opp 6 og 7',
      objective: 'Elevene deler 6 og 7 i to deler, fargelegger delene i rødt og blått og skriver delen som mangler i tallvennene.',
      note: {
        mistake: 'Elevene fargelegger annenhver rute eller begynner i begge ender, så de to delene ikke synes som to grupper. I tallvennene legger noen fortsatt sammen de to tallene de ser og skriver et tall større enn det hele.',
        words: 'Si: «Først alle de røde, så alle de blå. Da ser vi de to delene.» Si: «Seks kan deles på mange måter: fem og én, fire og to, tre og tre.» Ha seks brikker i en kopp, rist og tøm dem på pulten: «Hvor mange landet på hver side?»',
        watch: 'Se hvem som finner en ny måte ved å flytte én brikke: «fire og to, så tre og tre». Den eleven ser sammenhengen mellom delene og er klar for 8 og 9.',
      },
    },
    'K:number-bonds-k#tallvenner-2': {
      title: 'Tallvenner til 8 og 9',
      objective: 'Elevene skriver delen som mangler i tallvenner der det hele er 8 eller 9.',
      note: {
        mistake: 'Elevene teller fra 1 for hver tallvenn og mister tellingen når tallene blir større. Noen legger sammen det hele og den ene delen, og andre bytter om på det hele og en del.',
        words: 'Spør: «Åtte er det hele. Fem er den ene delen. Hvor mange mangler?» Vis tellingen videre: «Fem … seks, sju, åtte. Tre til.» Bruk fingrene: «Vis åtte. Bøy fem. Hvor mange står igjen?»',
        watch: 'Se hvem som teller videre fra delen og hvem som teller alt fra 1. Den som bruker en tallvenn den kan («fire og fire er åtte, så fem og tre»), er godt i gang.',
      },
    },
    'K:number-bonds-k#tallvenner-3': {
      title: 'Tallhus: finn alle måtene',
      objective: 'Elevene skriver delen som mangler i hver etasje i et tallhus og finner alle måtene å dele tallet på taket i to deler.',
      note: {
        mistake: 'Elevene skriver de samme parene om igjen eller hopper over noen, fordi de gjetter i tilfeldig rekkefølge. Mange vet ikke når de er ferdige.',
        words: 'Si: «Taket viser tallet. Hver etasje er en måte å dele det på.» Vis en orden: «Begynn med 1 i første etasje, så 2, så 3. Da ser du om noen mangler.» Spør: «Når den ene delen blir én større, hva skjer med den andre?»',
        watch: 'Se hvem som fyller etasjene i orden og hvem som gjetter. Den som sier «den ene går opp og den andre går ned», har sett mønsteret i tallvennene.',
      },
    },
    'K:number-bonds-k#tallvenner-4': {
      title: 'Hvor mange gjemmer seg?',
      objective: 'Elevene ser hvor mange det er i alt og hvor mange som synes, finner hvor mange som gjemmer seg under koppen, med tall opp til 9, og fargelegger delene av 5 og 10 i en tierrute.',
      note: {
        mistake: 'Elevene skriver hvor mange de ser, ikke hvor mange som gjemmer seg, eller de legger sammen tallet i sirkelen og dem de ser. På fargeleggingsarket fargelegger noen hele ruta i én farge.',
        words: 'Lek det først med en ekte kopp: «Det er sju i alt. Jeg ser fire. Hvor mange er under koppen?» Si: «Fire og hvor mange er sju? Fem, seks, sju. Tre.» Løft koppen og sjekk sammen.',
        watch: 'Se hvem som teller videre fra dem de ser, og hvem som må tegne alle og stryke over. Den som svarer med en tallvenn den kan, gjør akkurat det timen handler om.',
      },
    },
    '1:make-10': {
      title: 'Hvor mange mangler til 10?',
      objective: 'Elevene finner hvor mange prikker som mangler for å lage 10, og hvor mange som gjemmer seg under koppen når det er 10 i alt.',
      note: {
        mistake: 'Elevene kan 5 og 5 og 9 og 1, men teller fra 1 for de andre parene. Mange ser ikke at 3 og 7 og 7 og 3 er samme par.',
        words: 'Spør: «Hva passer sammen med 6 for å bli 10?» I tierruta: «Seks er fulle. Hvor mange er tomme?» Kall de to tallene tiervenner og skriv dem på tavla etter hvert som dere finner dem.',
        watch: 'Se hvem som svarer ut fra de tomme rutene uten å telle de fulle igjen. De elevene kan gå videre til koppen uten tierrute; de andre blir med tierruta.',
      },
    },
    'K:number-bonds-k#tallvenner-5': {
      title: 'Tiervenner',
      objective: 'Elevene finner tiervennene, de to tallene som er 10 til sammen, med og uten telleprikker, og skriver tallet som mangler.',
      note: {
        mistake: 'Elevene teller prikkene én og én hver gang, også for par de kjenner. Når prikkene er borte på det andre arket, teller mange på fingrene fra 1 og ender én feil.',
        words: 'Bruk fingrene: «Vis ti fingre. Bøy tre. Hvor mange står?» Si parene i kor: «én og ni, to og åtte, tre og sju …» Spør: «Hvis du vet at 3 og 7 er tiervenner, hva er tiervennen til 7?»',
        watch: 'Se hvem som svarer uten å telle prikkene. Noter hvilke tiervenner hver elev fortsatt teller på; de er de første som skal inn i den daglige tallrutinen.',
      },
    },
    'K:number-bonds-k#tallvenner-6': {
      title: 'Tallvenner: finn det hele',
      objective: 'Elevene legger sammen de to delene i en tallvenn og skriver det hele, med tall fra 6 til 10, i den stiplede sirkelen.',
      note: {
        mistake: 'Etter mange ark der en del manglet, trekker noen elever fra også her eller skriver den største delen på nytt. Andre teller fra 1 i stedet for å starte på den største delen.',
        words: 'Les instruksjonen høyt og spør: «Hvilken sirkel er tom i dag?» Si: «Nå mangler det hele. Delene er 4 og 3. Hvor mange er det til sammen?» Vis tellingen videre: «Start på det største tallet: fire … fem, seks, sju.»',
        watch: 'Se hvem som merker at dette arket spør om noe annet enn de forrige. Den som kan si både «4 og 3 er 7» og «7 er 4 og 3», har forstått tallvennene fra begge sider.',
      },
    },
  },
};

/**
 * Stundene uten ark i vikaroppleggene i natur og i vi og stedet vårt for det siste året i barnehagen (no-units-world-k, 2026-12-23): ti
 * minutter samling til å begynne med, et halvt minutt bevegelse mellom de to arkene og ti rolige minutter til slutt. Barna er fem og seks år: de leker,
 * beveger seg, ser og snakker. En vikar som ikke kjenner gruppa, trenger et par ting fra rommet, ikke mer. Vi spør ikke om familie, tro eller hva
 * noen har hjemme, ingen er ute av leken, ingen sammenlignes, ingen smaker på noe, og den som heller vil se på, ser på.
 *
 * OPEN: hver uke sin egen begynnelse, ingen to ganger. CLOSE: [fra uke, tekst]. oral(grade, subject, week or position, key) → the text of `together`, or null.
 */
'use strict';
const OPEN = {
  science: {
    1: 'Fugler på vei: Alle er fugler i en stor flokk. Fly sakte rundt etter deg med armene ut. Du svinger, og flokken svinger. Du lander på en stein, og alle lander. Bytt hvem som flyr først. Til slutt setter flokken seg i ring for å hvile.',
    2: 'Tårn av barn: Bygg med kroppen! Tre barn legger seg på rekke og blir en mur. To strekker armene mot hverandre og blir ei dør. Hva mer kan vi bygge av oss selv? La gruppa komme med forslag, og prøv to av dem.',
    3: 'Løv i lufta: Riv et ark i store biter. La én bit falle, og se hvordan den daler. Så er barna løv: De snurrer sakte og daler helt ned på gulvet. Blås på dem, så flytter de seg litt. Gjør det tre ganger, og samle løvet i ring.',
    4: 'Treet i midten: Et barn står i midten og er et tre. De andre er vinden, regnet, en maur og ei skjære som kommer på besøk. Hva gjør treet da? Bytt tre tre ganger. Den som er tre, bestemmer selv hvor store greinene er.',
    5: 'Liten som en maur: Lukk øynene. «Nå er dere så små som en maur, og dere er i skogen. Hva ser dere over dere? Hva hører dere?» Vent litt. Åpne øynene og la fire barn fortelle hva de så.',
    6: 'Frø, spire, blomst: Alle krøller seg sammen som frø. Du er regnet og drypper med fingrene. Du er sola og strekker ut armene. Frøene vokser så sakte de kan. Til slutt visner blomstene og faller ned som nye frø.',
    7: 'Bjørnen sover: Et barn er bjørnen og ligger midt i ringen med lukkede øyne. Tre barn lister seg forbi på strømpelesten. Hører bjørnen noen, peker den dit. Så er det en ny bjørn. Snakk til slutt om hvorfor det er godt å sove når det er kaldt.',
    8: 'Grønnsakssuppa: Ringen er ei stor gryte. Du roper: «Vi trenger gulrøtter!» Tre barn hopper ut i gryta. Så trenger vi poteter, erter og løk. Når alle er i, rører vi rundt: Hele suppa går sakte i ring. Og så koker det: Hopp!',
    9: 'Fiskestimen: Alle er fisker og svømmer tett sammen uten å dytte. Du er strømmen: Når du løfter hendene, svømmer de opp på tå, når du senker dem, svømmer de lavt. Fryser strømmen til, står alle stille.',
    10: 'Stein, pinne, kongle: Lær barna tre tegn: knyttneve er stein, en finger er pinne, og alle fingertuppene samlet er kongle. Du viser tegnene fortere og fortere, og barna gjør det samme. La så et barn lede.',
    11: 'Usynlig matpakke: Vi smører ei usynlig brødskive. Hva gjør vi først? Barna sier trinnene, og alle gjør dem: brødet, smøret, pålegget. Glem med vilje én ting, og se om de oppdager det. Så spiser dere, og tørker munnen.',
    12: 'Kjenn etter: Legg en myk, en hard, en ru og en glatt ting på et teppe. To barn kjenner på dem og sier ett ord om hver. De andre lukker øynene og gjetter hvilken ting det er. Bytt barn, og finn fire nye ting fra rommet.',
    13: 'Kroppen våkner: Først våkner tærne, så anklene, så knærne og helt opp til øyebrynene. Rør én del om gangen mens resten sover. Når alt er våkent, rister dere hele dere og setter dere ned igjen, én del om gangen.',
    14: 'Havet stiger: Tegn bølger i lufta med armene. «Nå er det flo, og vannet kommer.» Alle rygger tre små skritt. «Nå er det fjære.» Alle går fram igjen og finner noe på stranda. Hva fant du? Hør på fire barn.',
    15: 'Boblene: Alle er såpebobler, helt runde og lette. De svever rundt uten å komme borti hverandre. Når to bobler møtes, sier begge «plopp» og setter seg ned. Du blåser nytt liv i dem, og så svever de igjen.',
    16: 'Hva mangler dyret? Fortell om et rart dyr: «Det har fire bein og hale, men ingen ører.» Hva får det ikke til? La gruppa lage sitt eget dyr sammen: hvor mange bein, hva slags pels, hvilken lyd? Til slutt går alle som dyret.',
    17: 'Sterk og svak: Vær steiner som ligger tungt, og fjær som løftes av vinden. Du sier «stein» eller «fjær» om hverandre. Til slutt er alle ei fjær som lander helt stille. Kjenn på pusten: Går den fort eller sakte?',
    18: 'Finn lyset: La tre barn gå rundt og finne alt som lyser i rommet. Skru av lampene en liten stund. Hva kan vi se nå, og hvor kommer lyset fra? Snakk om hva dere ville tatt med på tur når det er mørkt.',
    19: 'Skyggen min: To og to. Den ene rører seg langsomt, den andre er skyggen og gjør det samme rett bak. Si «sola flytter seg», og så bytter de plass. Er skyggen like fort ute som den den hører til?',
    20: 'Liten, stor, gammel: Gå gjennom rommet som en som nettopp har lært å gå. Gå som en på fem år. Gå som en voksen med tung sekk. Gå som en som er nitti og ser på alt. Hvilken gange var mest slitsom? Vis med hendene.',
    21: 'På med dressen: Du leser været som på nyhetene: «I dag snør det tett.» Barna kler på seg på liksom, fra innerst til ytterst. «Nå er det blitt sol og varmt.» Av med alt igjen! Et barn leser det neste været.',
    22: 'Vinden er sjefen: Alle er noe som henger på ei klessnor. Du er vinden. Først er det helt stille. Så kommer et lite pust, så en kuling, og så legger vinden seg. La et barn være vind med armene. Resten følger med.',
    23: 'Snøfnugget: Finnes det snø ute, ser dere på den gjennom vinduet. Lag så et snøfnugg av fire barn som ligger på gulvet med føttene mot midten. De rører armer og bein likt. De andre går rundt og ser. Bytt til nye fire.',
    24: 'Forskerblikket: Velg en ting i rommet og se på den i et halvt minutt uten å si noe. Så forteller barna hva de la merke til. Se på den en gang til. Hvem oppdager noe nytt, helt nært? Prøv med en ting til.',
    25: 'Båten: Sitt to og to med føttene mot hverandre og hold hender. Ro fram og tilbake, først stille, så i store bølger. Når du sier «brygge», slipper alle og hviler på årene. Hva må armene gjøre for at båten skal gå?',
    26: 'Hvor er vi nå? Du sier: «Jeg hører bier, og det lukter blomster.» Hvilken årstid er det? Barna svarer med en bevegelse. Lag flere sammen: våte støvler, knirk under skoene, løv på sykkelstien. Et barn lager den siste.',
    27: 'Limt fast: Du er en magnet. Si «jern på albuen!» Alle setter en albue mot gulvet og sitter fast. «Slipp!» Så er det jern på hælen, på ryggen og på en lillefinger. La et barn være magneten som bestemmer.',
    28: 'Hopp i dammen: Legg fem puter eller papirark på gulvet som vannliljeblader i en dam. Froskene hopper fra blad til blad mens du teller til ti. På ti dukker alle under. Ikke ta bort noen blader: Det er plass til flere frosker på hvert.',
    29: 'Det rare verktøyet: Hold opp en vanlig ting, som en kopp. «Dette er ikke en kopp. Det er en hatt!» Send den rundt. Hvert barn viser hva den også kan være. Den som ikke kommer på noe, sier hva den er i virkeligheten.',
    30: 'Den slyngede brua: Legg et tau i en slynget linje. Alle går langs det som på ei smal bru, først vanlig, så sidelengs, så baklengs. Til slutt bygger dere brua om: Tre barn legger tauet på en ny måte.',
    31: 'Strømmen går: Hold hender i ring. Du klemmer hånden til den ved siden av deg, og klemmen går videre rundt, til den er tilbake. Prøv å sende den andre veien. Kan vi sende to klemmer samtidig?',
    32: 'Sol og regn: Lag været med kroppen. Gni hendene: vind. Knips eller trykk med én finger: de første dråpene. Tromm på lårene: styrtregn. Så alt i motsatt rekkefølge til det er stille. Et barn er dirigent den andre gangen.',
    33: 'Bygg meg et hus: To barn holder et teppe mellom seg som tak. Hvor mange får plass under? Prøv med ett barn til om gangen. Hva må takholderne gjøre for at det skal bli plass til flere? Bytt hvem som holder taket.',
    34: 'Hvem er sulten? Tenk på et dyr uten å si det, og vis hvordan det spiser. De andre gjetter. Du begynner med et dyr alle kjenner. Den som gjettet, kan vise det neste, eller velge en som vil.',
    35: 'Bikuben: Alle er bier. De flyr rundt og summer. Når du viser en blomst med hendene, kommer de og setter seg i en ring rundt den. Hvor mange bier er på besøk? Tell dem. Så flyr de hjem og sover.',
    36: 'Det redde dyret: Et barn er en liten katt som har gjemt seg under et bord. Hvordan får vi den til å komme fram? Prøv med lav stemme, og ved å sette dere ned og vente. Katten bestemmer selv når den kommer.',
    37: 'Meitemarken: Kryp som en meitemark: strekk deg langt fram, og dra resten etter. Lag en lang mark av fem barn som går på rekke og holder hverandre i skuldrene. Marken går gjennom jorda og rundt en stein.',
    38: 'Sommerfuglen sover: Barna sover som pupper på gulvet, med armene tett inntil kroppen. Du går rundt og sier et navn lavt. Da folder puppen seg ut og blir en sommerfugl som flyr stille til ringen og setter seg.',
    early: 'Navnet på et dyr: Trill en myk ball til et barn. Barnet sier navnet sitt og viser et dyr det liker. Alle gjør dyret etter. Den som har ballen, triller den videre til en som ikke har hatt den. Du begynner selv.',
    middle: 'Varm og kald: Gå rundt i rommet. Du roper hva dere går på: varm sand, kaldt vann, is, gjørme, mykt gras. Hvordan går dere da? La to barn finne på hver sitt underlag. Til slutt går dere på et teppe, tilbake til ringen.',
    late: 'Tur uten sekk: Sitt i ring og gå på tur med hendene. Gå på en sti, tramp gjennom myra, kryp under en busk, klatre opp på en stein og se utover. Hva ser dere? Hør på fire barn, og gå så den samme veien hjem.',
  },
  social: {
    1: 'Hei på mange måter: Gå rundt i rommet. Når du klapper, stopper alle og hilser på den som er nærmest: med et vink, et nikk, en albue eller et ord. Hver gang velger barna en ny måte. Den som ikke vil bli tatt på, vinker.',
    2: 'Ryddeleken: Legg ti ting fra forskjellige hyller på gulvet. To og to finner ut hvor en ting hører hjemme, og går dit med den. Hvordan visste dere det? Var det en form, et bilde eller en farge som hjalp?',
    3: 'Hele gruppa hjelper: Legg en ball på et teppe. Alle tar tak i kanten av teppet. Kan vi få ballen til å trille rundt uten å falle av? Hva må vi gjøre samtidig? Prøv sakte, og prøv en gang til med to baller.',
    4: 'Min tur, din tur: Lag en rytme på gulvet, to slag. Barnet ved siden av deg gjør den etter og lager to nye. Slik går den rundt. Alle venter til det er deres tur. Vil noen ikke slå, sier de bare «videre».',
    5: 'Bamsen forteller: En bamse sitter på fanget ditt og hvisker deg noe i øret. «Bamsen er litt lei seg i dag.» Hva kan vi gjøre for den? Hør på forslagene, og prøv to. Så hvisker bamsen takk.',
    6: 'Statuer: Si et ord, som «glad», «trøtt», «overrasket» eller «stolt». Alle blir en statue som har det slik. Gå rundt og se på dem. Hvordan kunne vi se det? La et barn velge det neste ordet.',
    7: 'Den hemmelige hjelperen: Et barn går ut av ringen og finner på noe å hjelpe med i rommet, uten å si det. De andre ser på og gjetter: Tørker du bordet? Setter du inn stolen? Så er det en ny hjelper.',
    8: 'To i samme båt: To barn holder i den samme rockeringen og går gjennom rommet uten å slippe. Så kommer det en til, og en til. Når er det vanskelig? Hva må vi si til hverandre? Prøv å gå rundt et bord sammen.',
    9: 'Gammel lek: Lær bort en lek uten leker, som «Bro, bro, brille»: To barn lager ei bro, de andre går under mens dere synger eller klapper. Den som blir fanget, er med og lager ei ny bro ved siden av.',
    10: 'Jeg kan lære deg: Vis en enkel fingerlek. Spør så hvem som kan noe med fingrene, tunga eller føttene. Tre barn viser, og alle prøver. Noe klarer vi med en gang, og noe trenger vi å øve på.',
    11: 'Gå gjennom gata: Halve gruppa er hus og står stille i to rekker. Den andre halvparten går tur mellom husene og hilser. Husene får lov til å svare. Bytt etter en stund. Hvem bodde i husene?',
    12: 'Like mange: Legg ut tolv klosser. Tre barn skal ha like mange. Hvordan får vi det til uten å telle høyt først? Prøv, og prøv igjen med fire barn. Hva gjør vi hvis det blir én til overs? La gruppa bestemme.',
    13: 'Dukkene vil ut: Den ene dukka vil gå ut, den andre vil være inne. Spill det med to stemmer. Stopp og spør gruppa: «Hva kan de gjøre?» Prøv to av forslagene med dukkene, og se hva de sier til hverandre etterpå.',
    14: 'Foten bestemmer: Skal vi synge en sang eller leke en lek først? Den som vil synge, går til vinduet. Den som vil leke, går til døra. Tell sammen. Det flest ville, gjør dere nå, og det andre gjør dere etterpå.',
    15: 'Gaven uten pakke: Lat som du holder en gave i hendene. Er den tung, bitteliten eller levende? Gi den til den ved siden av deg. Barnet tar imot og sier takk, og så blir gaven til noe annet før den går videre.',
    16: 'Tenn lysene: Alle sitter på huk. Du går rundt og peker på ett barn om gangen. Da reiser barnet seg som et lys som blir tent. Når alle brenner, vaier dere litt. Så blåser du, og lysene slokner ett for ett.',
    17: 'Bygg et rom: Fire barn står i hvert sitt hjørne av et tenkt hus. Hva slags hus er det? Den ene er døra, som kan åpnes. Inne er det helt stille, eller det synges. Besøk hverandre i husene. Hva gjør vi før vi går inn?',
    18: 'Jeg trenger en hånd: Du skal bære noe altfor stort alene og stønner. Hva kan barna gjøre? La dem bære sammen med deg. Så ber et barn om hjelp til noe annet, på liksom. De som vil, kommer.',
    19: 'Vi deler et teppe: Legg et teppe på gulvet. Hvor mange får stå på det uten at noen dytter? Brett det i to. Hvordan får vi plass nå? Vi holder rundt hverandre bare hvis den andre vil.',
    20: 'Hele gruppa stiger: Alle sitter på gulvet. Kan vi reise oss samtidig uten at noen sier fra? Se på hverandre. Prøv tre ganger. Hvem så vi på? Prøv så å sette dere igjen like stille.',
    21: 'Klokkene ringer: Lag lyden av store klokker sammen: Halve ringen sier «bim», den andre halvparten sier «bam». Bli langsommere og lavere til det er helt stille. Hvor lenge kan vi sitte og høre på stillheten?',
    22: 'Kokk i ringen: Lag en usynlig rett sammen. Den første skjærer noe, den neste har det i gryta, den tredje rører. Hvert barn gjør én ting. Når den er ferdig, spiser alle på hver sin måte. Hvordan spiste du?',
    23: 'Følg vennen din: To og to. Den ene lukker øynene og får en venn som viser vei med lave ord: «Stopp. Et lite skritt.» Hold hverandre i hånden bare hvis begge vil. Gå et lite stykke og bytt. Hvilke ord hjalp?',
    24: 'Kartet i hånden: Hånden din er ei øy. Fingrene er fem lange odder. Fortell: «Vi går i land ved lillefingeren og klatrer over knokene.» Barna følger med pekefingeren på sin egen hånd. Hvor er det en skog?',
    25: 'Rødt og grønt: Hold opp noe rødt eller noe grønt fra rommet. På grønt går alle, på rødt står alle stille. Så går det bare et barn om gangen, og de andre er biler som venter. Bytt hvem som holder fargene.',
    26: 'Hvem mangler belte? Sett stolene i to rekker som en buss. Alle tar på belte på liksom, og sjåføren sjekker før bussen kjører. Sving til høyre og til venstre med kroppen. Hvem går av, og hvem vil på?',
    27: 'Trygg havn: Legg fire ark på gulvet som havner. Barna er båter som seiler mellom dem. Når du sier «storm», seiler alle til en havn, flere i hver. Er det plass til en til? Seil videre når det blir stille.',
    28: 'Bilen kommer: Lag lyden av en brannbil, en ambulanse og en vanlig bil sammen. Halve gruppa er trafikken. Når det kommer en bil med sirene, kjører alle til siden og venter til den er forbi. Bytt roller.',
    29: 'Sangen om oss: Lag ei lita vise på en melodi alle kan. Hver linje handler om noe gruppa gjør: «Vi leker ute, vi leker ute hele dagen lang.» La tre barn foreslå hver sin linje. Syng hele til slutt.',
    30: 'Hvem er jeg på jobb? Vis hva en baker, en bussjåfør og en frisør gjør med hendene. Barna gjetter og gjør det etter. Så viser et barn en jobb. Si gjerne et hint: «Jeg bruker saks» eller «Jeg står opp før alle andre.»',
    31: 'Fugl over byen: Bygg en liten by av fem klosser på gulvet. Barna er fugler og går rundt på tå mens de ser rett ned. Hvordan ser husene ut derfra? Et barn legger en kloss til. Hva har blitt nytt?',
    32: 'Reisen: Hvordan kommer vi oss fram? Ro i en båt, sykle opp en bakke, fly i et fly, gå i dyp snø. Du sier det, og alle gjør det i ti sekunder. La et barn bestemme den siste reisemåten.',
    33: 'Hvor er jeg? Du forteller: «Det er mange mennesker her, det lukter brød, og noen betaler.» Hvor er du? Vis stedet med kroppen, og lag tre til sammen. Den siste gåten lager et barn med hjelp av deg.',
    34: 'Bølgen: Sitt i ring. Du løfter armene, og så gjør den ved siden av det, og så neste, slik at bølgen går rundt hele jorda. Send den andre veien. Kan den gå både fort og helt sakte, og kan den stoppe midt på?',
    35: 'Handlelista: «Jeg var på butikken og kjøpte et brød.» Neste barn sier brød og legger til en ting. Hjelp hverandre å huske, og vis tingene med hendene. Stopp når lista er seks ting lang, og begynn på ei ny.',
    36: 'Ryggsekken: Pakk en usynlig sekk sammen. Hva skal med? Hver ting må få plass, så barna viser hvor stor den er. Hva veier mest? Ta på sekken og gå en runde. Hva var det første vi la i?',
    37: 'Finn døra: Se dere rundt: Hvor mange dører er det her, og hvor fører de hen? La to barn forklare veien til garderoben med ord. De andre går veien i lufta med fingeren. Stemte den? Prøv så veien ut til lekeplassen.',
    38: 'Året vårt: Tenk på noe dere har gjort sammen i gruppa dette året. Vis det uten ord, og la de andre gjette: På tur? Bygde vi noe? Var det en fest? Den som vil, forteller hva som var fint.',
    early: 'Navnerop: Alle sier navnet ditt i kor. Så sier dere navnet til hvert barn: høyt, hviskende, sakte eller fort. Barnet velger selv hvordan. Den som heller vil vinke, vinker, og da vinker alle tilbake.',
    middle: 'Speil: To og to står overfor hverandre. Den ene er speilet og gjør det samme som den andre, helt langsomt. Bytt når du klapper. Til slutt er du speilet til hele gruppa. Hva var vanskelig å gjøre likt?',
    late: 'Stafett uten vinner: Send en ting rundt i ringen på så mange måter dere kan: med to fingre, bak ryggen, med lukkede øyne. Etter hver runde velger et barn en ny måte. Hvilken måte var roligst?',
  },
};
const CLOSE = {
  science: [
    [1, 'Skogen blir stille: Ligg på gulvet med lukkede øyne. Fortell sakte: «Vinden legger seg. Fuglene slutter å synge. Et ekorn kryper inn i reiret sitt.» Vent litt mellom hver setning. Så våkner skogen, og barna setter seg opp når de er klare.'],
    [1, 'Utstilling: Legg arkene på gulvet i en lang rekke. Gå langs rekka med hendene på ryggen, som på et museum. Hvert barn finner en ting det liker på et ark som ikke er sitt eget. Tre barn sier hva de fant.'],
    [2, 'Høyt og lavt: Syng en sang alle kan. Første gang synger dere den som bjørner, så som mus, og så som fisker uten lyd. Ta de siste linjene med vanlig stemme.'],
    [3, 'Bildebok på gulvet: Finn ei bok om dyr eller planter i rommet. Bla sakte. På hver side sier du bare: «Se nøye.» Barna sier det de oppdager. Slutt på en side dere kan gå videre på neste gang.'],
    [5, 'Regnet på ryggen: Sitt to og to, og tromm lett med fingrene på ryggen til den foran, hvis den andre har lyst. Regnet kommer, det øser ned, og det slutter. Bytt. Den som ikke vil, trommer på gulvet.'],
    [8, 'Hva lærte bamsen? Sett en bamse i ringen. Den sov mens dere gjorde arkene. Fire barn forteller den hva dere har gjort. Bamsen misforstår: «Var det en sko?» Barna forklarer en gang til.'],
    [11, 'Tegn i lufta: Tegn noe fra arkene i lufta med hele armen: en runding, en fisk, et tre. Barna gjetter. Så tegner barna i lufta for den ved siden av seg. Til slutt visker alle ut hele himmelen.'],
    [15, 'Ett minutt: Hvor lenge er et minutt? Lukk øynene når du sier det, og åpne dem når dere tror minuttet er over. Du følger med på klokka. Hvordan visste dere det? Prøv en gang til, og tell pusten.'],
    [18, 'Lyset som danser: Finnes det ei lommelykt, lar du lysflekken gli langsomt over taket. Barna følger den med øynene mens dere nynner. Uten lykt følger de fingeren din. Til slutt legger lyset seg i midten av ringen.'],
    [22, 'Fortell videre: «Det var en gang en stein som ville ut og reise.» Hvert barn som vil, legger til én setning. Hvem møtte den? Du avslutter fortellingen med at steinen finner et fint sted å ligge.'],
    [26, 'Oppdagelsen: Hvert barn finner noe i rommet det ikke har lagt merke til før: en skrue, en flekk, et mønster. De som vil, viser det. Gå bort og se på tre av dem sammen.'],
    [30, 'Blomsten lukker seg: Hendene er en blomst om morgenen. Den åpner seg sakte, drikker sol og vugger. Så blir det kveld, og den lukker seg igjen. Gjør det tre ganger, saktere hver gang.'],
    [34, 'Spørsmålsboksen: Hva lurer dere på om dyr, vær eller planter? Skriv ned fire spørsmål med barnas egne ord, og heng dem opp. Dere trenger ikke å svare i dag. Les dem høyt, så alle hører dem.'],
  ],
  social: [
    [1, 'Ballen sier takk: Sitt i ring. Trill en myk ball til et barn, og si noe fint det har gjort i dag: «Takk for at du ryddet.» Barnet triller til neste. Hjelp til med ordene. Alle skal få ballen én gang.'],
    [1, 'Leseteltet: Legg et teppe over to stoler, eller sett dere tett sammen på gulvet. Les ei kort bildebok fra hylla. Spør til slutt: «Hvem i boka ville du lekt med?» Tre barn svarer.'],
    [2, 'Rydd som en katt: Rydd bordet uten en lyd. Hvert barn legger på plass to ting og kommer tilbake på tå. Når alle sitter, lytter dere: Hva hører vi når vi er så stille som dette?'],
    [4, 'Sang med hendene: Velg en sang alle kan, og finn en bevegelse til hver linje. Syng den først med ord og bevegelser, og så bare med bevegelsene. Kan vi høre sangen inni oss?'],
    [6, 'Bamsens reise: Send en bamse rundt i ringen. Hvert barn gjør noe vennlig med den: stryker den, vugger den eller vinker. Når den er tilbake hos deg, forteller bamsen hvordan det var.'],
    [9, 'Tommelen forteller: Hvordan var denne stunden? Vis med tommelen opp, midt på eller ned. Alle svar er greie. Spør to barn som vil si noe, hva som var gøy, og hva dere kan gjøre mer av.'],
    [12, 'Lag et bilde sammen: Legg et stort ark på gulvet. Hvert barn tegner én ting på det mens de andre nynner. Hva ble det til? Gi bildet et navn sammen, og heng det opp der alle ser det.'],
    [16, 'Varme hender: Gni hendene mot hverandre til de er varme, og legg dem på kinnene. Gjør det en gang til, og legg dem på knærne. Pust ut som om dere blåser på en kopp kakao. Sitt stille litt til.'],
    [20, 'Historien baklengs: Hva gjorde vi rett før dette? Og hva gjorde vi før det? Gå bakover gjennom stunden til dere kommer til begynnelsen. Vis hver ting med en bevegelse.'],
    [24, 'Byen legger seg: Barna er byen om kvelden. Butikkene stenger, bussene kjører til garasjen, vinduene blir mørke ett for ett. Fortell sakte. Til slutt er bare gatelyktene igjen, og de summer stille.'],
    [29, 'Ønskesangen: To barn velger hver sin sang som gruppa kan. Syng begge, først den ene og så den andre. Den som ikke vil synge, holder rytmen på knærne.'],
    [33, 'Hva gleder du deg til? Tenk på noe som skal skje i dag eller i morgen: å gå ut, å spise, å bygge videre. De som vil, sier det. Begynn selv. De andre vifter med fingrene når de gleder seg til det samme.'],
  ],
};
/** half a minute of movement between the two sheets */
const PAUSE = {
  science: ['Reis dere, og rist løvet av greinene: armene, fingrene, hele kroppen. Sett dere igjen.', 'Fly en runde rundt bordet som måker, og land på plassen din.', 'Strekk dere opp og plukk et eple, bøy dere ned og plukk et blåbær. Tre ganger.', 'Svøm på stedet: ti tak fram og fem tak på ryggen.', 'Vær en bjørn som klør seg på ryggen mot et tre, og sett deg.', 'Hopp ti små hopp som en frosk, og lytt så til hjertet.', 'Stå på ett bein som en trane, først på det ene og så på det andre.', 'Blås ut ti lys på fingrene, og gni hendene varme.', 'Gå på hælene til veggen og på tærne tilbake.', 'Rull skuldrene som hjul på en bil, fram og bakover.', 'Vær et tre i storm, så i en svak vind, og så helt stille.', 'Kryp under bordet som en meitemark, og kom opp på den andre siden.'],
  social: ['Vink til fem forskjellige barn, og sett deg igjen.', 'Gå en runde rundt bordet på tå, som om noen sover.', 'Rist hendene, rist føttene, og klapp tre ganger i takt.', 'Hils på den ved siden av deg med albuen, hvis dere begge vil.', 'Marsjer på stedet mens dere teller til tjue sammen.', 'Sykle opp en bratt bakke, og trill ned igjen med beina ut.', 'Strekk dere så høye som et hus, og bli så små som en postkasse.', 'Bytt plass med en som sitter langt unna, uten å si noe.', 'Kjør buss: Sving til høyre, sving til venstre, og brems.', 'Klapp på knærne, i hendene og på gulvet, saktere for hver gang.', 'Stå rygg mot rygg med en venn, og sett dere uten hender, hvis dere begge vil.', 'Snu dere rundt én gang, bøy dere etter noe usynlig, og sett dere.'],
};
const AT = { early: 6, middle: 20, late: 37 };
/** a calm ending: among those already possible, the one used least, and of these the newest; never two weeks running */
const plan = (list) => { const uses = list.map(() => 0), at = {}; let last = -1;
  const take = (w, not) => { let b = -1; list.forEach(([from], i) => { if (from <= w && i !== not && (b < 0 || uses[i] < uses[b] || (uses[i] === uses[b] && from > list[b][0]))) b = i; }); return b; };
  for (let w = 1; w <= 38; w++) { last = take(w, last); uses[last]++; at[w] = list[last][1]; }
  for (const [p, w] of Object.entries(AT)) { const i = take(w, -1); uses[i]++; at[p] = list[i][1]; } return at; };
const PLAN = { science: plan(CLOSE.science), social: plan(CLOSE.social) };
const mine = (grade, subject) => grade === 'K' && !!OPEN[subject];
module.exports = (grade, subject, at, key) => (!mine(grade, subject) ? null : key === 'morning' ? OPEN[subject][at] || null : key === 'closing' ? PLAN[subject][at] || null : null);
/** the first of the two sheets everyone makes has the kind of the subject */
module.exports.pause = (grade, subject, at, key) => (mine(grade, subject) && key === subject ? PAUSE[subject][(AT[at] ? AT[at] + 5 : Number(at)) % PAUSE[subject].length] : null);
module.exports.OPEN = OPEN; module.exports.CLOSE = CLOSE; module.exports.PAUSE = PAUSE;

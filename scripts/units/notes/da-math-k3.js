'use strict';
/** Noter til den voksne, matematik i børnehaveklassen, forløb 9-12 (Daily Teaching System, 2026-12-29). Skrevet på dansk. */
const UNDER = 'Fortæller et barn om vold eller andre overgreb, så lyt roligt, spørg ikke ud, og lov ikke at holde det hemmeligt. Skriv barnets egne ord ned, og underret straks kommunen. Pligten er din egen, også når du har talt med din leder. Peger mistanken på en forælder, er det kommunen, der taler med hjemmet, ikke dig. Er barnet i fare nu, så ring 112.';
module.exports = {
  loc: 'da',
  points: {
    // ---------- 9. Tallene fra 11 til 20 ----------
    'K:count-how-many#elleve-tolv-tretten-tael-til-20': {
      title: 'Elleve, tolv, tretten: tæl til 20',
      objective: 'Barnet tæller mere end ti ting uden at miste overblikket og siger tallene fra 11 til 20 i rækkefølge.',
      routine: 'Fingrene slipper op ved ti. Hvad så? Tæl alle støvlerne ude i garderoben, og lad et barn sætte en lille elastik på hver støvle, der er talt. Tolv, tretten, fjorten … Prøv også at gå i takt ned ad gangen og sige tallene, så højt I kan, til 20. Byg næste dag en slange af tyve klodser, hvor hver femte er rød, og tæl den forfra og bagfra.',
      note: {
        mistake: 'Efter tolv bliver tallene til en grød, og enten seksten eller femten falder helt ud.',
        words: '»Tretten, fjorten, femten.« Ordene slutter ens, så sig dem langsomt, og klap ved begyndelsen: »SYT-ten, AT-ten, NIT-ten.« Seksten skriver vi med seks, men siger »sejsten«.',
        watch: 'Elleve og tolv er navne for sig selv. De skal bare læres, og et rim hjælper bedre end en forklaring. Lad barnet sætte en prik ved det, der er talt. Har barnet talt rigtigt, men skrevet tallet bagvendt, er tællingen lykkedes; se på cifrene en anden dag.',
      },
    },
    'K:teen-numbers': {
      title: 'Ti og nogle til',
      objective: 'Barnet samler ti i en bunke og ser, at tallene fra 11 til 19 er ti og nogle til.',
      routine: 'I pakker æg. En bakke med ti huller skal fyldes helt, før en ny må komme i brug. Hæld sytten korkpropper op på bordet. Fyld bakken: ti! Resten ligger udenfor. »Ti og syv. Det hedder sytten.« Gør det igen med nitten. Hvad er det samme begge gange? Lad børnene pakke videre to og to og sige sætningen højt til hinanden.',
      note: {
        mistake: 'Der bliver sat ring om en tilfældig flok, og først bagefter opdager barnet, at der kun er ni i den.',
        words: '»Ti og ni. Nitten.« »Er der ti i ringen? Tæl en gang til, før du skriver.«',
        watch: 'Det første ark har billeder, hvor I sætter ring om ti. På det andet tegner barnet selv prikker i to tierrammer, og her kommer tallet 20 med: to helt fulde rammer. Har I ingen korkpropper, så brug klodser.',
      },
    },
    'K:teen-numbers#tal-til-20-i-to-tierrammer': {
      title: 'Tal til 20 i to tierrammer',
      objective: 'Barnet læser et tal til 20 i to tierrammer uden at tælle fra en.',
      routine: 'To æggebakker på gulvet, og den ene er allerede fuld. Hvor mange er der i den? Ti, det ved vi. Læg så tre bolde i den anden. Klassen siger tallet i kor. Læg to nye i. Prøv at gå hurtigt frem, så der ikke er tid til at tælle den fulde bakke, og lad til sidst et barn stå for at lægge i.',
      note: {
        mistake: 'Barnet tæller den fulde ramme forfra hver gang, selv om den har været fuld hele timen.',
        words: '»Den er fuld. Så hvor mange er der?« »Ti … elleve, tolv, tretten.«',
        watch: 'På det lette ark skal der kun skrives et tal. På hovedarket kommer regnestykket også med, og det læser du højt som »ti og tre«.',
      },
    },
    'K:numeral-formation#skriv-tallene-fra-11-til-20': {
      title: 'Skriv tallene fra 11 til 20',
      objective: 'Barnet skriver tallene fra 11 til 20 med to cifre og ved, at 1-tallet foran betyder ti.',
      routine: 'Lav huse med to dørnumre. Læg et kort med 10 på bordet, og skub et lille 4-kort hen over nullet, så der står 14. Hvor blev nullet af? Løft kortet, og kig: Tieren gemmer sig nedenunder. Alle får et par kort og prøver selv. Når de skriver, begynder de med 1-tallet, og børnene siger imens, hvad de laver: »ti … og fire«.',
      note: {
        mistake: 'Fjorten bliver til 41, for vi siger jo fire-lyden først, og barnet skriver det, det hører.',
        words: '»Vi siger det lille tal først, men vi skriver tieren først.«',
        watch: 'Byttet er helt forventeligt på dansk og kommer igen, når tallene bliver større. Læg talkortene fremme, så barnet kan se efter, inden det skriver. Halvdelen af rækkerne er rigeligt på én dag. Der er ikke noget slutark i dag: Se i stedet, om barnet selv kan lægge 16 med kortene, når du siger det.',
      },
    },
    'K:count-forward-missing#hvilket-tal-mangler-talraekken-til-20': {
      title: 'Hvilket tal mangler? Talrækken til 20',
      objective: 'Barnet finder de tal, der mangler i et stykke af talrækken op til 20.',
      routine: 'Hæng tallene fra 1 til 20 på en snor med klemmer. Om natten har en skade taget nogle af dem! Hvilke? Børnene finder navnene på de tal, der er væk, og hænger sedler op i hullerne. Lad skaden komme igen i morgen og i overmorgen. Snoren kan også begynde et helt andet sted end ved 1, så I må se på naboerne for at finde ud af, hvor I er.',
      note: {
        mistake: 'Rækken begynder ved 7, og barnet begynder alligevel at tælle ved 1. Så passer hullerne ikke.',
        words: '»Læs det første tal højt, og gå videre derfra.«',
        watch: 'Rækkerne på arket er korte stykker af en lang snor. De fleste fejl sker lige efter 10 og lige før 20. Peg på snoren, når nogen går i stå, i stedet for at sige svaret; på den måde kan de klare det næste hul selv.',
      },
    },
    'K:dot-to-dot-sequence#prik-til-prik-op-til-20': {
      title: 'Prik til prik op til 20',
      objective: 'Barnet følger tallene helt op til 20 i rækkefølge, også når det første tal er 11.',
      routine: 'Tyve talkort ligger i en stor bunke. Kan I lægge dem i rækkefølge, før sangen er slut? Den første gang bliver det kaos, og det er meningen. Tal om, hvordan I kan hjælpes ad: Nogle samler de små tal, andre dem med to cifre. Prøv igen. Tag så kortene fra 1 til 10 væk, og byg kun den sidste halvdel. Hvilket kort ligger nu først?',
      note: {
        mistake: 'Fra 12 går stregen over til 20, fordi begge tal har et 2-tal, der springer i øjnene.',
        words: '»Hvilket tal leder du efter?« Sig det højt, før blyanten flytter sig.',
        watch: 'Et af arkene begynder ved 11. Vis den orange prik, og sæt fingeren på den sammen. Er der for mange streger til en træt hånd, kan to børn deles om billedet og skiftes ved 10.',
      },
    },
    'K:count-on': {
      title: 'Tæl videre fra syv',
      objective: 'Barnet begynder ved det tal, det kender, og tæller videre derfra.',
      routine: 'Vis børnene syv bolde, og læg dem ned i en sæk, mens I tæller. Bind for. Kom så med tre bolde mere. Hvor mange er der nu i alt? Nogen vil åbne sækken og tælle det hele, men den er bundet til. »Vi ved, at der er syv. Syv … otte, ni, ti.« Bank på sækken, når I siger det første tal. Byt antal, og lad et barn være den, der banker.',
      note: {
        mistake: 'Barnet begynder ved en, også når tallet står på kassen. Eller det siger kassens tal en gang til ved den første ting udenfor.',
        words: '»Gem tallet i hovedet.« »Bank, syv, og så de næste: otte, ni, ti.«',
        watch: 'Det er en ny måde at tænke på, og nogle vil tælle fra en i lang tid endnu. Det giver også det rigtige svar. Hold fast i sækken et par minutter hver dag i stedet for at tage et ark mere.',
      },
    },
    // ---------- 10. Mål med krop og klodser ----------
    'K:estimate-with-hands-and-feet': {
      title: 'Hvor mange fødder langt er tæppet?',
      objective: 'Barnet gætter, hvor mange fødder eller hænder noget er langt, og måler efter.',
      routine: 'Hvor mange museskridt er der fra døren til vinduet? Alle siger et tal. Et barn går hæl mod tå, mens I tæller, og bagefter går du den samme vej med dine sko. Så blev det et andet tal! Hvorfor? Tag jer god tid til at undre jer. To og to vælger børnene nu noget i lokalet, gætter først og måler med hænderne bagefter. Tegn tingen, og skriv begge tal.',
      note: {
        mistake: 'Når det skal gå hurtigt, kommer der mellemrum mellem fødderne. Så bliver tallet alt for lille.',
        words: '»Hæl mod tå, uden huller.« »Gættede du for mange eller for få?«',
        watch: 'Et gæt må ikke rettes bagefter, så gem det under en klods, mens der bliver målt. Kan et barn ikke selv gå vejen, så måler det med hænderne på et bord eller lægger skosåler af karton. Rækker målingen ud over 20, så stop dér, og sig »mere end tyve«.',
      },
    },
    'K:measure-fair': {
      title: 'Mål rigtigt: klodserne skal ligge tæt',
      objective: 'Barnet måler med ens klodser, der ligger tæt på en lige linje fra den ene ende til den anden.',
      routine: 'En drilsk dukke måler et tørklæde. Den lægger klodserne med store huller og springer den første ende over. »Tre klodser!« siger den stolt. Hvad er der galt? Børnene hjælper den med at lægge dem om, og nu bliver tallet et andet. Bagefter måler I ske, pensel og bog på samme måde. Læg mærke til, om alle får det samme tal til den samme bog.',
      note: {
        mistake: 'Klodserne begynder et stykke inde på tingen, eller den sidste rager langt ud over kanten.',
        words: '»Begynd helt ude ved enden.« »Tæt sammen.« »Lige stykker.«',
        watch: 'Alle klodser skal være lige lange, så sortér kassen først. Passer det ikke helt, må barnet sige »lidt mere end tre«; det er et godt og præcist svar. På det lette ark skal barnet finde den, der har målt rigtigt, og det er dukkens fejl, der går igen dér.',
      },
    },
    'K:heavy-light': {
      title: 'Hvad vejer mest?',
      objective: 'Barnet løfter to ting, siger, hvad der er tungest, og opdager, at store ting godt kan være lette.',
      routine: 'Pak to ens poser: en lille med sten og en stor med en pude i. Hvilken vil I helst bære hjem? Børnene peger først og løfter bagefter. Der er nogen, der bliver overrasket. Find så ting i klassen, der er store og lette, og ting, der er små og tunge. Hold en i hver hånd, luk øjnene, og mærk efter.',
      note: {
        mistake: 'Barnet vælger det dyr, det bedst kan lide. På billedet ser de jo lige store ud.',
        words: '»Tænk på den rigtige. Hvem af dem kunne du løfte?«',
        watch: 'Man skal kende dyrene for at kunne svare på arket. Fortæl om dem, barnet ikke har set før. Tunge ting løftes med to hænder og bliver stillet fra sig, ikke sluppet.',
      },
    },
    'K:weigh-with-a-balance': {
      title: 'Vægten med to skåle',
      objective: 'Barnet forudsiger, hvilken skål der går ned, og prøver det af på en vægt.',
      routine: 'Lav en vægt af en bøjle med en spand i hver ende, og hæng den på et dørhåndtag. Hvad sker der, når der kommer en bog i den ene? Børnene viser det med armene, før du gør det: den ene arm ned, den anden op. Prøv med en fjer og en sten, med to ens krus og med ting, børnene henter. Hvordan får vi den til at stå helt lige?',
      note: {
        mistake: 'Barnet tror, at den tunge ting ryger op, for når noget er meget, går det opad som i et tårn.',
        words: '»Den tunge ned, den lette op. Lige tunge: helt lige.«',
        watch: 'Lad vægten falde til ro, før I svarer. Bøjlen skal kunne svinge frit. På hovedarket er vægten tom, og man skal tænke sig til resten; på det lette ark står den rigtigt i forvejen. Venstre og højre er stadig svært, så lad barnet pege.',
      },
    },
    'K:which-holds-more': {
      title: 'Hvor er der plads til mest vand?',
      objective: 'Barnet undersøger, hvor der er plads til mest og mindst vand, ved at hælde og tælle.',
      routine: 'Tag vandbordet ud i solen. En høj, smal kande og en lav, bred skål: Hvor er der plads til mest? Afstemning. Fyld kanden helt, og hæld den over i skålen. Løber det over, eller er der plads til mere? Børnene undersøger flere bøtter på samme måde og stiller dem i rækkefølge. Til de grundige: Hvor mange kopper skal der til?',
      note: {
        mistake: 'Den højeste vinder altid. Bredden er der ingen, der tænker på, før vandet er hældt over.',
        words: '»Hvor er der plads til mest?« »Mest, mindst, fuld, halvt fuld, tom.«',
        watch: 'En voksen er med ved vandet hele tiden, også når det kun er en balje. Tøm den, når I er færdige. Hør efter, om der bliver spurgt om mest eller mindst på arket; det skifter fra række til række. Vand på gulvet er glat.',
      },
    },
    // ---------- 11. Dag, uge og det, vi har talt ----------
    'K:my-day': {
      title: 'Morgen, middag, aften og nat',
      objective: 'Barnet fortæller, hvad der sker morgen, middag, aften og nat, og sætter tre ting i rækkefølge.',
      routine: 'Læg fem genstande frem: en skoletaske, en madkasse, en bold, en tandbørste og en pude. Hvornår på dagen bruger man dem? Børnene lægger dem på en lang snor fra morgen til nat, og de er ikke altid enige. Skuespil bagefter: Et barn viser noget uden ord, og resten råber »morgen!« eller »nat!«. Slut med at lave dagens billedplan for skoledagen sammen.',
      note: {
        mistake: 'Barnet nummererer billederne fra venstre mod højre, i den rækkefølge de tilfældigvis ligger.',
        words: '»Hvad sker der først? Hvad så? Og til sidst?«',
        watch: 'Dage er forskellige: Nogle har voksne på natarbejde eller to steder at bo. Spørg derfor til skoledagen og til dukkens dag og ikke til, hvordan det er hjemme hos det enkelte barn. ' + UNDER,
      },
    },
    'K:days-of-week': {
      title: 'Ugens syv dage',
      objective: 'Barnet siger ugens syv dage i rækkefølge og ved, hvilken dag det er i dag.',
      routine: 'Et tog med syv vogne kører rundt i klassen, og hver vogn er en dag. Mandag trækker, og søndag er bagerst. Når I synger om ugedagene, tager hver vogn et skridt frem ved sit navn. »Vi er standset ved torsdag. Hvem er lige foran, og hvem kommer lige bagefter?« Skift vogne, og kør igen. Den rigtige dag får hver morgen en klemme på kalendervæggen.',
      note: {
        mistake: 'Tirsdag og torsdag bytter plads. De begynder ens, og de slutter ens.',
        words: '»TIRS-dag er nummer to. TORS-dag er nummer fire, efter onsdag.«',
        watch: 'De færreste kan læse ugedagene endnu. Læs dem højt, og lad barnet genkende det første bogstav, eller skriv for det. På det andet ark kan navnene klippes ud og lægges i stedet for at blive skrevet. Mandag er ugens første dag i Danmark; andre steder begynder ugen om søndagen, og det kan nogen måske fortælle om.',
      },
    },
    'K:simple-calendar': {
      title: 'Hvor mange gange skal vi sove?',
      objective: 'Barnet bruger kalenderen til at tælle, hvor mange gange vi skal sove, før noget sker.',
      routine: 'Hvad glæder vi os til i denne uge? Find noget, klassen skal: en tur, et besøg, en bagedag. Sæt et billede af det på kalenderen og en klemme på i dag. Nu lægger I jer ned og sover. »Godnat … godmorgen!« Flyt klemmen én dag for hver gang. Hvor mange gange sov vi? Gør det forfra i morgen, og læg mærke til, at tallet er blevet mindre.',
      note: {
        mistake: 'Dagen i dag tælles med, og så skal der soves én gang for meget.',
        words: '»Hop hen til næste dag. En gang.« »I dag er vi her. I morgen er vi dér.«',
        watch: 'Vælg noget, alle i klassen er med til, og ikke fødselsdage, som ikke alle holder. Hvert hop er en nat. Vis det ved at tegne en lille måne mellem to dage.',
      },
    },
    'K:how-long-does-it-take': {
      title: 'Hvad tager længst tid?',
      objective: 'Barnet sammenligner, hvad der tager lang tid, og hvad der tager kort tid.',
      routine: 'Kan I nå at tage jakken på, mens jeg synger en sang? Prøv! Hvad kan man ellers nå? Vend et timeglas, og lad børnene hoppe, tegne en sol eller hente en bog, før sandet er løbet ud. Tal om de helt lange ting: at køre med tog til den anden ende af landet, at vente på, at karsen spirer. Hvert hold finder til sidst noget, der er hurtigere end at vaske hænder.',
      note: {
        mistake: 'Barnet vælger det, der er sjovest, eller det, det selv er langsomst til.',
        words: '»Hvad er du færdig med først, hvis vi begynder samtidig?«',
        watch: 'Uret er ikke med i dag, og det behøver ingen at savne. Hvor lang tid noget tager, kan være forskelligt fra barn til barn. Lyt til begrundelsen, før du ser på ringen. Der må ikke gå konkurrence i at vaske hænder.',
      },
    },
    'K:tally-marks': {
      title: 'Tællestreger: fem i et bundt',
      objective: 'Barnet sætter en streg for hver ting, lægger den femte på tværs og læser stregerne igen.',
      routine: 'Sæt jer ved et vindue med ispinde. For hver bil, cykel eller hund, der kommer forbi, lægger I en pind. Når der er fire ved siden af hinanden, kommer den femte på tværs som en lås på en låge. Hvor mange gik der forbi? Fem, seks, syv … Flyt derefter pindene over på papir som streger. Skift, så nogen kigger, og nogen tegner.',
      note: {
        mistake: 'Stregerne bliver til en lang række uden låger, og så skal de alle sammen tælles igen.',
        words: '»En, to, tre, fire, og låsen på: fem.«',
        watch: 'Den femte streg er selv en ting, der er talt. Mange glemmer det og sætter fem lige streger, før den skrå kommer. På det første ark tegner barnet stregerne, og på det andet læser det dem.',
      },
    },
    'K:make-a-picture-graph': {
      title: 'Hvad fandt vi flest af? Lav et billeddiagram',
      objective: 'Barnet sorterer ting, laver et diagram af dem og fortæller, hvad der er flest og færrest af.',
      routine: 'Tag en spand med ting ind fra legepladsen, og sortér dem i rækker på et lagen med felter: én ting i hvert felt, og alle rækker begynder ved den samme linje. Så har I et diagram, man kan gå rundt om. Hvilken række er længst? Hvor mange flere er der i den end i den næste? Flyt det over på papir dagen efter ved at farve ét felt for hver ting.',
      note: {
        mistake: 'Der kommer huller mellem felterne, eller farven begynder midt i søjlen. Så passer højden ikke med antallet.',
        words: '»Nederst først, og så opad.« »Hvor stikker den ud over den anden?« Tæl kun det stykke.',
        watch: '»Hvor mange flere« er et svært spørgsmål, for svaret er ikke det antal, man ser. Dæk det til, der er lige højt i begge søjler, og tæl resten. Har du børn, der er hurtigt færdige, kan de spørge klassen om noget og selv lave et diagram.',
      },
    },
    // ---------- 12. Spil og butiksleg ----------
    'K:moves-on-a-track': {
      title: 'Brætspil: frem og tilbage',
      objective: 'Barnet rykker en brik frem og tilbage på en bane til 20 og siger, hvor den ender.',
      routine: 'Kridt en bane med tyve felter ude i skolegården. Et hold er brikker, og et hold slår med en stor terning. »Du står på 6. Ryk tre frem.« Det første hop går til 7. Sæt kryds på et par af felterne; dér skal man gå to tilbage. Spil, til alle har været både brik og kaster. Er det regnvejr, kan banen være af fliser på gangen eller af avispapir i hallen.',
      note: {
        mistake: 'Feltet, brikken står på, bliver talt med som det første ryk, og brikken lander ét felt for tidligt.',
        words: '»Hop er en, hop er to, hop er tre.« Tæl hoppene og ikke felterne.',
        watch: 'Banen på arket har to rækker, og fra 10 går man ned til 11. Kør turen igennem med fingeren én gang. Den, der kommer sidst i mål, har også spillet færdigt; lad alle nå 20.',
      },
    },
    'K:odd-even-pairing': {
      title: 'Har alle en makker? Lige og ulige',
      objective: 'Barnet deler et antal op i par og ser, om der er én tilovers.',
      routine: 'Vi skal på tur og gå to og to. Går det op i dag? Stil jer op, og find ud af det. Send så to børn hen til vinduet, og prøv igen. Sokker virker også: Hæld en bunke ud, og par dem. Når alle har en makker, kalder vi tallet lige. Står der én alene tilbage, er det ulige. Lav en liste over de tal, I har prøvet, og se, om I kan gætte det næste.',
      note: {
        mistake: 'Barnet svarer på, om de to rækker er lige lange, og ikke på, om alle har en makker.',
        words: '»To og to. Er der en tilovers? Så er tallet ulige.«',
        watch: 'Ordet lige bruger vi om så meget: lige mange, lige nu, en lige streg. Sig hele sætningen hver gang, så barnet hører, at det her er et ord om tal. Ingen skal være den, der altid står alene; gå selv med i rækken.',
      },
    },
    'K:dice-tally-which-more-often': {
      title: 'Terning og streger: hvilket tal kom flest gange?',
      objective: 'Barnet slår med en terning mange gange, sætter en streg for hvert slag og ser, hvad der kom flest gange.',
      routine: 'Seks heste skal løbe væddeløb, én for hvert tal på terningen. Et barn slår, og hesten med det tal må gå et felt frem. Hvem tror I, der vinder? Sæt streger på tavlen imens. Når løbet er kørt, læser I stregerne og ser, om de passer med hestene. Kør et løb til. Vandt den samme hest?',
      note: {
        mistake: 'Seks kommer mindst, siger mange, fordi det er den, man altid venter på i et spil.',
        words: '»Kan vi vide, hvad der kommer næste gang?« Nej. Alle tal har samme chance, også når 4 har vundet to gange i træk.',
        watch: 'På arket er der allerede slået, og hvert slag får sin streg. Sæt et kryds over terningen, når den er talt med. Slå på en bakke eller i et låg, så terningerne bliver på bordet.',
      },
    },
    'K:pay-with-whole-euros': {
      title: 'Butiksleg: betal med kroner',
      objective: 'Barnet betaler et beløb op til 10 kroner med enkroner, tokroner og femkroner.',
      routine: 'Åbn en forretning med tomme pakker og prisskilte, hvor intet koster mere end 10 kroner. Først er der kun enkroner, og kassen løber fuld. Så kommer tokronen: Den er én mønt, men gælder for to. Skift ekspedient ofte. Den, der køber, lægger pengene på disken, og I tæller sammen: »fem, seks, syv«. Er det for meget, giver ekspedienten dem tilbage, og kunden prøver igen.',
      note: {
        mistake: 'En femkrone tæller som én krone. Der ligger jo kun én mønt på disken.',
        words: '»Hvad står der på mønten?« »Begynd med den, der er mest værd.«',
        watch: 'Brug legepenge, eller tegn mønterne af. Rigtige penge bliver væk og kan komme i munden. Vær forsigtig med at spørge til lommepenge og dyre ting. Fem kroner kan betales på flere måder, og alle, der giver fem, er rigtige.',
      },
    },
  },
};

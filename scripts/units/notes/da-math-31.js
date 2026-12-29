'use strict';
/** Lærernoter, matematik i 3. klasse, forløb 1-3 (Daily Teaching System, 2026-12-29). Skrevet på dansk. */
module.exports = {
  loc: 'da',
  points: {
    // ---------- 1. Tallene til 1.000 ----------
    '3:thousand-bundled': {
      title: 'Tusind: 10 hundreder er 100 tiere',
      objective: 'Eleven ved, hvor mange tiere og hundreder der er i tusind, og finder det, der mangler op til 1.000.',
      routine: 'Hvor langt når man på tusind skridt? Gæt, før I går ud: til hegnet, til kirken, til søen? Gå så sammen, og tæl i tiere. Hver gang der er gået hundrede, får en ny elev en pind at holde. Når ti elever står med en pind, stopper I. Der er gået ti hundreder. Hvor mange tiere må det være?',
      note: {
        mistake: '730 bliver til 7 tiere, fordi eleven kun ser på det ciffer, der står på tiernes plads, eller på det første.',
        words: '»I hundrede er der ti tiere. Hvor mange er der så i syv hundrede?« »Læg de sidste til.«',
        watch: 'Fra tusind sætter vi et punktum i tallet, 1.000, så det er lettere at læse. Skal to mængder sammenlignes, og er den ene skrevet i hundreder og den anden i tiere, så lav dem om til det samme først. Klodserne hjælper stadig, også i tredje klasse.',
      },
    },
    '3:represent-numbers-to-1000': {
      title: 'Læs, skriv og vis tal til 1.000',
      objective: 'Eleven læser og skriver trecifrede tal og finder dem på en tallinje fra 0 til 1.000.',
      routine: 'Spænd en snor ud tværs gennem klassen, og hæng 0, 500 og 1.000 op med tøjklemmer. Elever kommer op med et tal på en seddel og finder pladsen: 250, 730, 99. Resten af klassen dirigerer: »Lidt mere mod vinduet!« Når tallet hænger, læser alle det højt: to hundrede og halvtreds.',
      note: {
        mistake: 'Nullet i midten falder ud, når tallet bliver sagt uden tiere. Otte hundrede og to bliver til 82.',
        words: '»Hvor mange tiere hørte du? Ingen? Så skal der stå noget, som viser det.«',
        watch: 'Hold pause mellem hundrede og resten, når du læser op. Den sidste del siges stadig med enerne først, og den fælde er ikke væk, bare fordi eleverne er blevet et år ældre. På tallinjen skal man først finde ud af, hvad der er mellem to streger. Lad eleven tælle dem fra 0 til 500.',
      },
    },
    '3:mental-math-hundreds-tens': {
      title: 'Regn med hundreder og tiere i hovedet',
      objective: 'Eleven lægger hundreder og tiere til og trækker dem fra i hovedet, også hen over et helt hundrede.',
      routine: 'Skriv to stykker ved siden af hinanden: 520 + 40 og 520 + 400. Ingen må regne endnu. »Hvad er forskellen på de to?« Lad makkere forklare det for hinanden og derefter sige begge svar. Gå videre med 370 + 60. Her er vi nødt til at standse ved et helt hundrede undervejs: 30 op til 400, og så er der 30 tilbage.',
      note: {
        mistake: 'Fire tiere bliver lagt til hundrederne, så 520 + 40 giver 920.',
        words: '»40, er det plader eller stænger?« »Hvilket ciffer må så ikke røre sig?«',
        watch: 'Den elev, der kan 7 + 6 i søvne, regner også 70 + 60. Går det trægt, er det derfor ofte de små stykker, der skal øves lidt. Lad mellemregningen stå; ingen får minus for at skrive den ned. Sidst på siden er der en historie, og her skal svaret have et ord med.',
      },
    },
    '2:compare-order-3-digit#hvilken-plads-afgoer-det-sammenlign-tal': {
      title: 'Hvilken plads afgør det? Sammenlign tal',
      objective: 'Eleven sammenligner trecifrede tal fra venstre og siger, hvilken plads der afgør det.',
      routine: 'To elever får tre cifferkort hver, 684 og 678, og holder dem med bagsiden ud. Vend hundrederne. De er ens! Vend tierne. »Stop!« råber den første, der ved, hvem der har det største tal. Hvorfor behøver ingen at se det sidste kort? Spil et par gange til med kort, klassen selv har trukket.',
      note: {
        mistake: 'Det sidste ciffer får lov at bestemme, fordi det er let at se. 678 vinder så over 684, for 8 er mere end 4.',
        words: '»Begynd fra venstre.« »Er de ens? Så gå en plads videre.« »Hvor er de forskellige første gang?«',
        watch: 'På det andet ark skal der laves tal af tre cifferkort. Her må 0 ikke stå først, for så er tallet ikke trecifret længere. Klip gerne kortene ud, så de kan flyttes rundt. Den, der har fundet det største tal, kan ofte sige det mindste med det samme, men nullet vender op og ned på den regel.',
      },
    },
    '2:round-to-ten': {
      title: 'Afrund til nærmeste tier',
      objective: 'Eleven afrunder et tal til den nærmeste tier.',
      routine: 'Tegn en bakke på tavlen med 60 ved foden på den ene side og 70 på den anden. Midt på toppen står 65. En bold ligger ved 63. Hvilken vej triller den? Og fra 68? Lad eleverne vise med hænderne. På selve toppen kunne den falde til begge sider, så dér har alle aftalt, at den triller op. Prøv med en ny bakke og nye tal.',
      note: {
        mistake: 'Tallet bliver altid rundet ned, fordi eleven bare skifter eneren ud med 0.',
        words: '»Mellem hvilke to tiere ligger det? Hvem er nærmest?«',
        watch: 'En prik på tallinjen viser det tydeligere end reglen, så begynd dér. Ved de tal, der har tre cifre, gør hundredet ingenting. Dæk det med en finger, afrund, og læg det til igen.',
      },
    },
    '3:rounding': {
      title: 'Afrund til nærmeste hundrede',
      objective: 'Eleven afrunder et trecifret tal til det nærmeste hundrede ved at se på tierne.',
      routine: 'Skriv en overskrift på tavlen: »Cirka 700 så kampen«. Der sad en og talte ved indgangen, så hvor mange kan der have været helt præcist? Eleverne foreslår tal, og I sætter dem ind på en linje. 712? Ja. 760? Nej, så havde der stået 800. Find det mindste og det største tal, som overskriften kan passe til.',
      note: {
        mistake: 'Der bliver afrundet to gange: først til tier og så til hundrede. 348 bliver til 350 og derfor til 400.',
        words: '»Se kun på tieren. Er den under fem eller fem og opefter? Så er resten ligegyldigt.«',
        watch: 'Nogle elever undrer sig over, at et tal kan blive til 0 eller til 1.000. Det er rigtigt nok. Spørg også, hvornår man helst ikke vil have et rundt tal: når man skal betale, og når man skal have medicin.',
      },
    },

    // ---------- 2. Plus til 1.000 ----------
    '3:add-sub-by-place-value': {
      title: 'Skriv dine mellemregninger: 247 + 135',
      objective: 'Eleven deler to trecifrede tal op, lægger delene sammen og skriver sine mellemregninger.',
      routine: '247 + 135 står på tavlen, og alle får tre minutter med et blankt stykke papir. Der er ingen regler om, hvordan man skal gøre. Vælg derefter tre papirer, der ser forskellige ud, og hæng dem op: en, der begynder med hundrederne, en, der begynder med enerne, og en med en tallinje. Klassen finder det sted på hvert papir, hvor man kan se, at 7 + 5 er regnet.',
      note: {
        mistake: 'Delene bliver regnet rigtigt, men en af dem kommer ikke med, når de skal lægges sammen til sidst.',
        words: '»Hvor mange dele fandt du? Sæt en prik ved hver, når den er brugt.«',
        watch: 'Mellemregninger er en huskeseddel til en selv og et brev til andre. Så længe eleven kan forklare sit papir, er måden god nok, og den må gerne blive ved med at være hans eller hendes hele året. Opstillingen, der kommer i næste lektion, er en måde mere og ikke en afløser.',
      },
    },
    '2:column-method': {
      title: 'Stil tallene op under hinanden',
      objective: 'Eleven stiller et plusstykke op, så enere, tiere og hundreder står under hinanden, og regner det.',
      routine: 'Giv hver elev et stykke kvadreret papir. Skriv 142 + 35 på tavlen, og stil det op forkert: tretallet under ettallet. »Hvad giver det? Kan det være rigtigt, når vi kun lægger 35 til?« Lad eleverne finde ud af, hvad der er gået galt, og stille det rigtigt op. Hvert ciffer får sit eget tern og sit eget navn.',
      note: {
        mistake: 'Cifrene står ikke lige under hinanden. Så bliver en tier lagt sammen med et hundrede.',
        words: '»Hvad hedder den her kolonne? Er alle dem, der bor i den, enere?«',
        watch: 'Begynd bagfra, med enerne. Lige nu er det ligegyldigt, men når der skal veksles, er det rart at have vanen. Lad eleven lave et hurtigt overslag først, for med opstilling regner man hvert ciffer for sig og mister let følelsen af, hvor stort det hele er. De elever, som hellere vil blive ved deres egen måde, regner bare et par stykker og sammenligner.',
      },
    },
    '3:column-regrouping': {
      title: 'Plus med mente',
      objective: 'Eleven regner et plusstykke med opstilling og husker den tier, der bliver vekslet.',
      routine: 'Byg 48 og 37 med tierstænger og løse klodser, det ene lige over det andet. Skub enerne sammen: Der er femten. Ti af dem bliver til en stang, og hvor skal den ligge? Ovre hos de andre stænger. Skriv nu det samme stykke ved siden af med tal, og lad en elev pege: Hvor på papiret er den nye stang blevet af?',
      note: {
        mistake: 'Menten bliver skrevet, men ikke regnet med. Eller hele 15 bliver klemt ned under enerne.',
        words: '»15 enere. Hvor mange bliver, og hvem flytter?« »Har den, der flyttede, fået noget at lave?«',
        watch: 'Et lille ettal over tierne er kun en huskeseddel, og nogle skriver det hellere et andet sted. Det er fint, når det er det samme sted hver gang.',
      },
    },
    '3:column-regrouping#trecifret-plus-med-mente': {
      title: 'Trecifret plus med mente',
      objective: 'Eleven regner plus med trecifrede tal i opstilling og veksler, når en kolonne giver ti eller mere.',
      routine: 'Sæt tre borde på række og kald dem hundreder, tiere og enere. Ved hvert bord sidder to elever med klodser til 386 og 257. Enerbordet begynder: 13! De beholder tre og går over til naboen med en stang. Så er det tierbordets tur, og de må også aflevere noget. Læs svaret op fra bordene til sidst, og skriv det, som det skete.',
      note: {
        mistake: 'Menten bliver skrevet i alle kolonner, også hvor der slet ikke blev ti.',
        words: '»Er der ti eller flere her? Hvis ikke, er der ikke noget at give videre.«',
        watch: 'Kig hen over kladden, før du ser på svaret. Er kolonnerne lige? Er der plads til menten? Seks stykker er mange, når man bliver træt; tre rigtige med et tjek er mere værd. Lad eleverne slutte af med at sætte ring om det stykke, de er mest sikre på, og fortælle hvorfor.',
      },
    },
    '3:explain-written-addition': {
      title: 'Forklar trinnene, og find fejlen',
      objective: 'Eleven finder en fejl i en udregning og forklarer, hvad der er gået galt.',
      routine: 'I dag er klassen læge for syge regnestykker. Regn 528 + 246 på tavlen, og sig højt, hvad du gør, men »glem« menten, så der kommer til at stå 764. »Hvor gør det ondt?« Eleverne undersøger det to og to og kommer op med en diagnose og en kur. Lav så et stykke, der er helt raskt. Det er lige så svært at sige: Her er der ingenting i vejen.',
      note: {
        mistake: 'Eleven kan se, at svaret er forkert, men ikke hvor. Så bliver alt visket ud.',
        words: '»Begynd ved enerne. Passer de? Så er de raske, og vi går videre.« »Her skete det. Hvad skulle der have stået?«',
        watch: 'Ordene mente, kolonne og veksle skal være elevernes egne, så lad dem sige dem højt mange gange. Et stykke, der er rigtigt, skal også have en forklaring.',
      },
    },
    '3:estimate-by-rounding': {
      title: 'Overslag: hvad bliver det cirka?',
      objective: 'Eleven runder to tal af og bruger dem til at lave et overslag.',
      routine: 'En lampe koster 28 kr. på loppemarkedet, og et spil koster 43 kr. Du har 75 kr. Er der råd til det hele? Regn det ikke ud! Hvem kan sige det på fem sekunder og forklare, hvordan man kan være sikker? Skriv 30 + 40 på tavlen. Et overslag er ikke et forkert svar, det er et hurtigt svar.',
      note: {
        mistake: 'Eleven regner det præcise svar ud først og runder det af bagefter, for at det skal se rigtigt ud.',
        words: '»Rund hvert tal af for sig. Læg så de runde sammen.« »Hvor langt er du fra det rigtige? Er det langt?«',
        watch: 'Tal med fem enere bliver rundet op, og hvis det sker to gange i det samme stykke, bliver overslaget lidt for højt. Det må det gerne være. Brug overslaget resten af året, før I stiller noget op.',
      },
    },

    // ---------- 3. Minus til 1.000 ----------
    '2:column-method#minus-med-opstilling-veksl-en-tier': {
      title: 'Minus med opstilling: øverst det, du har',
      objective: 'Eleven stiller et minusstykke op under hinanden og regner det kolonne for kolonne.',
      routine: 'Læg 67 frem i stænger og løse klodser. En elev kommer med en regning på 24. Betal enerne først og derefter tierne, og skriv for hver gang, hvad der er tilbage. Læg nu regningen på 24 frem i klodser også. »Hov, skal vi lægge dem ud ved siden af?« Nej, de 24 kommer jo fra bunken. Derfor står det tal, vi har, øverst.',
      note: {
        mistake: 'Midt i stykket glider eleven over i plus, fordi opstillingen ligner den fra sidste uge.',
        words: '»Hvilket tegn står der ved stregen? Sig det højt, før du begynder.«',
        watch: 'Her er der enere nok i alle stykker, så opmærksomheden kan være på at stille op. Bed om et overslag: Skal der være meget eller lidt tilbage? Et par minutter med det er godt givet ud, for i næste lektion bliver der vekslet. En elev, der hellere vil hoppe baglæns på en tallinje, må gerne tjekke sit svar på den måde.',
      },
    },
    '2:column-method#minus-med-veksling-op-til-1': {
      title: 'Minus med veksling op til 1.000',
      objective: 'Eleven trækker fra med opstilling og veksler, når der ikke er nok i en kolonne.',
      routine: 'Byg 542 med plader, stænger og enere. Nogen skal have 318. Der ligger to løse, og der skal bruges otte. Lad klassen finde på noget. En stang bliver båret hen til banken i hjørnet og kommer tilbage som ti løse. Er der stadig 542? Tæl efter: ja, det ser bare anderledes ud. Tag først nu de 318 væk, og skriv det hele op.',
      note: {
        mistake: 'Det mindste ciffer bliver trukket fra det største, ligegyldigt hvilket der står øverst. 2 og 8 giver altid 6.',
        words: '»Du har to og skal af med otte. Hvem kan du veksle med?«',
        watch: 'Hver gang der bliver vekslet, skal to steder rettes: Der bliver ti flere det ene sted og én færre det andet. Se, om begge dele står på papiret. Man kan også tælle op fra 318 til 542 og få det samme.',
      },
    },
    '3:column-regrouping#minus-hen-over-et-nul': {
      title: 'Minus hen over et nul',
      objective: 'Eleven veksler to gange efter hinanden, når der står 0 på tiernes plads.',
      routine: 'En bank har tre skuffer: hundredkronesedler, tiere og enkroner. I dag ligger der 604 kr. En kunde vil have 237 kr. Der mangler enkroner, og bankmanden åbner skuffen med tiere. Den er tom! Hvad nu? Lad en elev være bankmanden: En hundredkroneseddel bliver til ti tiere, og en af dem bliver til ti enkroner. Hvad ligger der i hver skuffe nu?',
      note: {
        mistake: 'Eleven springer nullet over og henter ti enere direkte i hundrederne. Så er de 90 blevet væk.',
        words: '»Først en seddel til ti tiere. Så en tier til ti enkroner. Hvor mange tiere blev der tilbage?«',
        watch: 'Ni tiere er det sted, det hele hænger på. Lad de elever, der bliver forvirrede, regne det samme stykke ved at tælle op: 237, 240, 300, 600, 604. Mange synes, at det er den letteste vej, og det er ikke at snyde. Et af arkene har kun tocifrede tal; det er godt til at komme i gang på. Tag det med nullerne, når I har talt om skufferne.',
      },
    },
    '3:check-results': {
      title: 'Tjek minus med plus',
      objective: 'Eleven bruger et plusstykke til at undersøge, om svaret på et minusstykke er rigtigt.',
      routine: 'Du siger: »500 minus 140 er 360. Bevis, at jeg har ret, men uden at regne minus.« Giv dem tid til at gruble. Måske siger nogen, at hvis man giver de 140 tilbage, må man være, hvor man begyndte. Prøv det. Sig bagefter et forkert svar til et andet stykke, og lad klassen afsløre dig på samme måde.',
      note: {
        mistake: 'Plusstykket bliver regnet pænt ud, men ikke sammenlignet med det tal, minusstykket begyndte med.',
        words: '»Hvor skal vi lande, hvis det er rigtigt?« »Sæt ring om det tal først.« »Landede du dér?«',
        watch: 'Det er en god vane og ikke en straf for at regne forkert. Vis, at du også selv gør det. Når et tjek ikke passer, kan fejlen sidde i minus eller i plus, så begge skal ses efter.',
      },
    },
    '3:use-a-calculator': {
      title: 'Lommeregneren: gæt, tast og tjek',
      objective: 'Eleven laver et overslag, taster et regnestykke på lommeregneren og vurderer, om svaret kan passe.',
      routine: 'Tast 398 + 203 på en lommeregner, men tryk på minus i stedet for plus, uden at nogen ser det. »Den siger 195, og den tager jo aldrig fejl.« Lad det synke ind. Hvem protesterer? Rund af: 400 og 200. Det skulle blive omkring 600! Maskinen regnede rigtigt, men den gjorde noget andet, end vi ville. Hvad mon jeg trykkede på?',
      note: {
        mistake: 'Det, der står i displayet, bliver skrevet af uden et eneste blik på gættet.',
        words: '»Hvad gættede du? Er det her i nærheden?« »Nej? Så slet, og tast én gang til.«',
        watch: 'Vis tasten, der sletter, før I går i gang; den hedder ikke det samme på alle. Deler to en lommeregner, så taster den ene, og den anden læser tallene op. Gættet bliver skrevet først, hver gang. Det er hele lektionen.',
      },
    },
    '3:choose-method-exact-or-estimate': {
      title: 'Hoved, papir eller lommeregner?',
      objective: 'Eleven vælger mellem hoved, papir og lommeregner og begrunder sit valg.',
      routine: 'Tre hjørner: hoved, papir og lommeregner. Læs et stykke op, og lad eleverne gå hen til det hjørne, de ville vælge. 700 + 200. 463 + 289. 3 · 50. Sådan står de sjældent alle det samme sted, og det er meningen. Spørg i hvert hjørne: »Hvorfor her?« Man må gerne skifte hjørne, når man har hørt en god grund.',
      note: {
        mistake: 'Lommeregneren bliver taget til alt, også hele hundreder. Det går langsommere, end eleven tror.',
        words: '»Se på nullerne. Kan du sige det, før jeg har fundet lommeregneren frem?«',
        watch: 'Her er valget lige så vigtigt som svaret, og to elever kan have ret på hver sin måde. Nogle regner helst i hovedet, selv når tallene er grimme. Bed dem vise, hvordan de holder styr på det. Lommeregneren hører til i dag og i lektionen før; ellers regner klassen selv.',
      },
    },
    '3:two-step-word-problems': {
      title: 'Regnehistorier i to trin til 1.000',
      objective: 'Eleven løser en regnehistorie i to trin med tal til 1.000 og siger, hvad tallet midtvejs fortæller.',
      routine: 'Klassen spiller biograf. 350 billetter ligger klar i kassen (en seddel med tallet). Første forestilling: 125 bliver solgt. Skriv et nyt tal på sedlen. Så ringer telefonen, og en skole afbestiller 40 billetter, som lægges tilbage. Endnu et tal. Hvad betød det midterste tal egentlig? Lad to elever finde på den næste dag i biografen med plus først og minus bagefter.',
      note: {
        mistake: 'Eleven regner det første trin og er færdig. Resten af historien er aldrig blevet læst.',
        words: '»Hvad fandt du ud af lige nu?« »Er det dét, der bliver spurgt om?« »Hvad sker der så i historien?«',
        watch: 'På de fleste af arkene er de to regnestykker begyndt, så eleven kun mangler tallene; på et andet skal eleven selv skrive dem. Begynd med det første, og skift, når det går let. En lastbil, der afleverer i to butikker, kan regnes på to måder: træk fra to gange, eller læg de to sammen først. Lad to elever vise hver sin.',
      },
    },
  },
};

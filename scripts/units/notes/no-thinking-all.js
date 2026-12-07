'use strict';
/**
 * Lærerkommentarer, bokmål, logisk tenkning fra skolestart til 3. trinn (Daily Teaching System). Fire emner:
 * nok-se-noye-og-tenk, no1-sma-detektiver, no2-ledetrader-og-grunner, no3-logikkverksted. Skrevet ut fra det de norske
 * arbeidsarkene SKRIVER UT (out/units/author-no-thinking.md) og fra generatorene under scripts/worksheet-gen/types/
 * (hovednivået: G2-319 har bare «har ikke»-ledetråder, G2-344 har ja, nei, «enten … eller» og «Barnet med … er ikke …»,
 * G3-378 har «har ikke» og «enten … eller» på et 4 × 4-rutenett, G3-379 har én oppgave med tre barn og to bildegrupper).
 * Ingen oversettelse av de engelske kommentarene.
 */
module.exports = {
  loc: 'no',
  points: {
    // ---------- Skolestart: Se nøye og tenk ----------
    'K:same-different-visual': {
      title: 'Likt og ulikt: finn den som er annerledes',
      objective: 'Elevene ser på alle bildene i en rad og setter ring rundt det ene som er annerledes, og trekker en strek mellom de 6 bildeparene som er helt like.',
      note: {
        mistake: 'Elevene setter ring rundt det første bildet som ser litt rart ut, uten å se på hele raden, eller de setter to ringer i samme rad. Alle bildene på et ark er fra samme tema, for eksempel dyr eller vær, så bildet som er annerledes, kan ligne mye på de andre; den som ser for raskt, finner det ikke.',
        words: 'La elevene føre fingeren langs raden før de setter ring: «Se på alle bildene først. Hvilket er ikke likt de andre?» Spør så: «Hva er det på dette bildet, og hva er det på de andre?» På «Finn parene»: «Ta ett bilde og let etter tvillingen. Når du har funnet den, trekker du en strek.»',
        watch: 'Riktig: én ring i hver rad, på bildet som skiller seg ut, og hvert bilde i «Finn parene» koblet til tvillingen sin én gang. Den som setter to ringer, gjetter: spør «Hvorfor akkurat det?» og vent på et ord som sier forskjellen. Den som kobler to figurer som bare ligner hverandre, for eksempel en sirkel og en oval eller en sekskant og en åttekant, har ikke sett godt nok etter ennå: la eleven telle hjørnene; den som begrunner uten å nøle, kan forklare en rad for en makker.',
      },
    },
    'K:spot-the-difference': {
      title: 'Hva er forandret? Tre feil og tre tomme steder',
      objective: 'Elevene sammenligner bildet øverst og bildet nederst del for del, setter ring rundt de 3 store feilene og rundt de 3 tomme stedene der noe mangler, og krysser av i en rute for hver.',
      note: {
        mistake: 'Elevene leter hulter til bulter i det nederste bildet, setter ring rundt samme feil to ganger eller rundt noe som er likt i begge bildene. På «Hva mangler i bildet?» setter de ring rundt en ting som fortsatt står der, ikke rundt den tomme plassen.',
        words: 'Si: «Sett én finger på en del av bildet øverst og den andre fingeren på samme sted nederst. Likt eller forandret?» «Sett ring, og kryss av i en rute. Tre ruter, tre feil.» Forklar at en feil kan være noe som er borte, noe som har kommet til, noe som er byttet ut, eller noe som har blitt større eller mindre. På manglerarket: «Finn den tomme plassen. Hva sto der i bildet øverst?»',
        watch: 'Riktig: 3 ringer i det nederste bildet og 3 kryss i rutene; på manglerarket står hver ring på et tomt sted. Den som har funnet to og står fast, legger en finger over det som er funnet, og ser på resten av bildet. Fasiten nummererer feilene: la elevene si hver feil høyt («Sola er borte»).',
      },
    },
    'K:shadow-closure': {
      title: 'Skygger og deler av bilder',
      objective: 'Elevene kobler hvert bilde til skyggen med samme omriss (4 til 6 par), og ser på den øverste delen av et bilde og setter ring rundt det hele bildet den hører til, blant tre bilder.',
      note: {
        mistake: 'Elevene trekker streken til skyggen rett overfor bildet eller til en skygge som er like stor, ikke til den med samme omriss, så to lange, tynne skygger blir byttet om. På «Hva er det?» velger de bildet som har samme farge som delen, ikke bildet som har akkurat den formen øverst.',
        words: 'Si: «Følg kanten av skyggen med fingeren. Hvilket bilde har den samme kanten?» «Er den spiss? Rund? Har den hjul, bein eller blader?» Til delbildet: «Hva kan dette være toppen av? Hvilket helt bilde har akkurat denne toppen?»',
        watch: 'Riktig: hvert bilde koblet til én skygge og hver skygge brukt én gang; på det andre arket én ring i hver rad, rundt det hele bildet som passer. Den som har trukket to streker fra samme bilde, teller strekene: én strek fra hvert bilde. Klipp gjerne ut en skygge i svart papir og la eleven legge den oppå bildet; det overbeviser bedre enn en forklaring.',
      },
    },
    'K:mazes': {
      title: 'Labyrint: finn veien fram',
      objective: 'Elevene ser over labyrinten før de starter, tegner én sammenhengende strek langs veien fra starten til målet og går tilbake når veien stopper.',
      note: {
        mistake: 'Elevene tegner rett mot målet over gresset mellom veiene, kjører videre inn i en blindvei i stedet for å snu, eller begynner ved flagget. Noen løfter blyanten og starter på nytt et sted som ser nærmere ut.',
        words: 'Si: «Finn starten: den blågrønne sirkelen med den hvite pilen. Finn målet: flagget.» «Gå veien med fingeren først. Stopper veien, går du tilbake dit den delte seg, og prøver den andre veien.» «Blyanten blir på veien hele tiden.» På alle arkene skal pinnsvinet til epletreet, men veiene og blindveiene er nye på hvert ark.',
        watch: 'Riktig: én sammenhengende strek inne på veien fra starten til flagget, aldri over gresset. Den som hopper over, gjetter: la eleven gå veien med fingeren igjen og si hver sving høyt («til venstre», «rett fram»). På skjermversjonen drar eleven langs veien og sjekker svaret; fasiten viser veien.',
      },
    },

    // ---------- 1. trinn: Små detektiver ----------
    '1:find-the-differences': {
      title: 'Finn og tell feilene',
      objective: 'Elevene sammenligner to bilder, setter ring rundt hver feil, også ting som er borte, teller ringene og skriver antallet i ruta.',
      note: {
        mistake: 'Elevene gir seg etter de første feilene de ser, teller samme feil to ganger eller overser det som er borte. Andre skriver et tall de tror stemmer, uten å telle ringene sine. Arket sier ikke hvor mange feil det er; det tallet må eleven finne selv.',
        words: 'Si: «Gå del for del: himmelen, bakken, venstre side, høyre side.» «Noe som er borte, er også en feil. Ser du en tom plass?» «Sett ring, tell ringene, skriv tallet.» Fortell at en feil også kan være noe som har kommet til, har blitt større eller mindre, har flyttet seg eller er snudd.',
        watch: 'Riktig: én ring på hver feil og et tall i ruta som stemmer med ringene. Når tallet og ringene ikke stemmer, teller eleven ringene på nytt med fingeren. La dem som er ferdige, sammenligne med en makker: «Fant dere de samme? Vis meg en du fant som makkeren ikke fant.»',
      },
    },
    '1:find-the-differences#speilbilde': {
      title: 'Speilvendt bilde: finn feilene',
      objective: 'Elevene sammenligner to bildepar der bilde 2 er speilvendt, setter ring rundt de 4 tingene eller tomme stedene som er annerledes, 2 i hvert par, krysser av for hver og bretter arket langs linja for å sjekke.',
      note: {
        mistake: 'Elevene setter ring rundt selve speilvendingen («Reven ser den andre veien!»), men hele bilde 2 er snudd, så det er ingen feil. Andre leter på samme side i begge bildene, mens det som står til venstre i bilde 1, står til høyre i bilde 2.',
        words: 'Si: «Bilde 2 er som i et speil. Alt som peker mot høyre her, peker mot venstre der. Det er ikke en feil.» «Begynn ved brettelinja og gå utover i begge bildene samtidig.» Fortell at en feil kan være noe som er borte, noe som har kommet til, noe som er byttet ut, eller noe som har blitt større eller mindre. «Brett arket langs linja og hold det mot vinduet: der bildene ikke dekker hverandre, er feilen.»',
        watch: 'Riktig: 4 ringer, 2 i hvert bildepar, og 4 kryss. Den som har satt ring rundt noe bare fordi det vender den andre veien, bretter arket og ser: ligger tingen oppå seg selv? Da er den ikke en feil. Den som finner alle fire uten å brette, kan forklare en makker hvorfor speilvendingen ikke teller.',
      },
    },
    '1:mazes': {
      title: 'Følg snorene og unngå hindrene',
      objective: 'Elevene følger hver av de 4 snorene fra et dyr til dragen eller ballongen, skriver dyrets nummer i ruta over, og finner en vei for isbjørnen uten hvalross eller hull i isen.',
      note: {
        mistake: 'Elevene hopper over til en annen snor der to snorer krysser hverandre, så to dyr får samme drage. På isbjørnarket tegner de før de har sett hele isen og havner på en vei med en hvalross eller et hull.',
        words: 'Si: «Øynene først, blyanten etterpå.» Til flokene: «Hold fingeren på én snor. Der snorene krysser, blir du på din egen.» «Hvert nummer skal stå over én drage eller ballong, ingen to like.» Til isbjørnen: «Se langs veien din før du tegner: ligger det en hvalross eller et hull der? Da må du finne en annen vei.»',
        watch: 'Riktig: fire numre, ett i hver rute, ingen nummer brukt to ganger; på isbjørnarket én strek inne på stiene fram til igloen, uten en eneste hvalross eller et hull på veien. Den som får samme nummer to ganger, følger begge snorene med hver sin finger fra dragen og ned til dyret.',
      },
    },
    '1:logic-picture-clues': {
      title: 'Logikk med bildeledetråder',
      objective: 'Elevene leser bildeledetrådene ved hvert navn (ring rundt betyr at barnet har det, strek over betyr at barnet ikke har det), krysser ut i tabellen og setter ring rundt det ene bildet hvert barn har, i to oppgaver med tre barn og tre bilder.',
      note: {
        mistake: 'Elevene leser et bilde med strek over som barnets bilde og setter ring rundt akkurat det. Andre finner svaret for ett barn og glemmer at ingen andre kan ha det samme bildet. Når en ledetråd har ring rundt, krysser de ikke ut resten av raden.',
        words: 'Si: «Ring rundt betyr ja: Nora har det. Strek over betyr nei: Nora har det ikke.» «Når et barn har et bilde, krysser du ut resten av raden til barnet, og det bildet for alle de andre.» «Står det to kryss i en rad, er den siste ruta svaret.»',
        watch: 'Riktig: hvert barn har ett bilde med ring i svarstripen, og ingen bilder er gitt til to barn. Pek på ett svar i hver oppgave og spør: «Hvilken ledetråd fortalte deg det?» Den som svarer «jeg bare visste det», løser oppgaven en gang til sammen med deg, ledetråd for ledetråd.',
      },
    },

    // ---------- 2. trinn: Ledetråder og grunner ----------
    '2:find-differences': {
      title: 'Finn ti feil og skriv hva som er annerledes',
      objective: 'Elevene setter ring rundt 10 feil i to bildepar, 5 i hvert, og skriver én setning om hver av 3 feil med ordene i de to stripene.',
      note: {
        mistake: 'Elevene finner de store feilene og stopper på 7 eller 8, eller krysser av to ruter for én feil. I setningene nevner de bare tingen («Bilde 2: sola.») uten å si hva som har skjedd med den, eller de bruker «er byttet ut» om alt.',
        words: 'Si: «Fem i dette paret, fem i det paret. Ett kryss under paret for hver feil.» Til skrivingen: «Si hva det er, og hva som har skjedd: Bilde 2: treet har blitt mindre.» «Velg ordet i stripen som sier nøyaktig hva som har skjedd: mangler, har kommet til, har flyttet seg, er snudd. Er byttet ut bruker du bare når én ting har blitt til en annen.» Hver linje begynner med «Bilde 2:», og ordene i stripene skifter fra ark til ark.',
        watch: 'Riktig: 10 kryss, 5 under hvert par, og tre setninger som hver sier hvilken ting og hva som har skjedd med den, med punktum til slutt. En sann setning om en feil eleven har satt ring rundt, godtas også med egne ord. Den som stopper på 8, ser etter hvilket par som har for få kryss, og leter der del for del: himmelen, bakken, venstre side, høyre side.',
      },
    },
    '1:mazes#korteste-vei': {
      title: 'Planlegg veien og finn den korteste',
      objective: 'Elevene ser over hele den store labyrinten før de tegner orangutangens vei, og finner i bylabyrinten den korteste veien for bergingsbilen og skriver hvor mange gatebiter den kjører.',
      note: {
        mistake: 'I jungelen begynner elevene å tegne med en gang og havner langt inne i en blindvei. I byen velger de veien som ser rettest ut eller har færrest svinger, men på dette arket finnes det alltid en lengre vei med færre svinger; andre hopper over en gatebit når veien svinger, og skriver et for lite tall.',
        words: 'Si: «Se på hele labyrinten først. Hvor er målet? Hvilke veier fører dit?» «Går du deg fast, går du tilbake til siste veiskille.» Til byen: «Det finnes mange veier til den grønne bilen. Tell gatebitene på to av dem: hvilken har færrest?» «Hver gatebit har et rundt kumlokk. Tell kumlokkene på veien din, og skriv tallet i ruta når du er sikker.»',
        watch: 'Riktig: én strek inne på stien gjennom jungelen fram til banantreet, og i byen den korteste veien med riktig antall gatebiter i ruta. Den som har valgt en lengre vei, teller begge veiene sammen med deg: «Denne har to biter mer. Hvilken skal bergingsbilen kjøre?» Den som ser den korteste veien raskt, kan tegne en omvei og la en makker telle den.',
      },
    },
    '1:logic-picture-clues#repetisjon': {
      title: 'Bildeledetråder: repetisjon før logikktabellene',
      objective: 'Elevene løser oppgavene med bildeledetråder på nytt, fyller ut tabellen uten hjelp og begrunner hvert svar med en ledetråd, som forberedelse til logikkoppgavene med setninger.',
      note: {
        mistake: 'Etter et år har mange glemt hva streken over et bilde betyr. Andre setter ring i svarstripen før tabellen er fylt ut, og må viske når en senere ledetråd ikke passer.',
        words: 'Gå raskt gjennom tegnene på tavla: ring rundt er ja, strek over er nei. La elevene løse den første oppgaven alene og den andre i par, der den ene leser ledetrådene høyt og den andre krysser ut. «Fyll ut hele tabellen før du setter ring i stripen.» Den som husker tegnene, kan få det vanskelige arket, der alle ledetrådene har strek over. Fortell at i neste time står ledetrådene som setninger, «Jakob har ikke …», men tabellen fylles ut på samme måte.',
        watch: 'Se etter om eleven bruker tabellen eller gjetter rett i stripen. Riktig: hver rute i tabellen har et kryss eller er svaret, og svarene stemmer med alle ledetrådene. Den som løser begge oppgavene uten å viske, er klar for setningsledetrådene; den som fortsatt blander ring og strek, får tegnene skrevet på en lapp ved arket.',
      },
    },
    '2:logic-grid': {
      title: 'Logikktabeller: tre ledetråder, én løsning',
      objective: 'Elevene leser tre ledetråder av typen «Nora har ikke …» eller «… tilhører ikke Nora», krysser ut i tabellen til hvert av tre barn har ett bilde, og leser to ferdig løste tabeller for å avgjøre om fem setninger til hver er sanne eller usanne.',
      note: {
        mistake: 'Elevene setter hake for en «har ikke»-ledetråd fordi barnet og bildet står i samme setning. Når to kryss står i en rad, glemmer de at den siste ruta må få hake. På sant-eller-usant-arket setter de ring rundt det tegnet som står i tabellruta, så en sann setning som «Jakob har ikke …» får ring rundt krysset.',
        words: 'Si: «Sier ledetråden ja eller nei? Nei gir et kryss.» «To kryss i en rad: den siste ruta får hake. Og står det hake, krysser du ut resten av kolonnen.» Til det løste arket: «Finn barnet og bildet i tabellen. Sier ruta det samme som setningen? Da er setningen sann, og du setter ring rundt haken.» Vis at «Barnet med … er Nora» betyr det samme som «Nora har …».',
        watch: 'Riktig: én hake i hver rad og hver kolonne, resten kryss, og ring rundt bildet til hvert barn i stripen; på det løste arket ring rundt haken ved de sanne setningene og rundt krysset ved de usanne. Spør om en «har ikke»-setning: «Er den sann? Hvordan vet du det?» Den som svarer ut fra tegnet i ruta og ikke ut fra setningen, leser den høyt sammen med deg.',
      },
    },

    // ---------- 3. trinn: Logikkverksted ----------
    '3:two-attribute-sort': {
      title: 'Sorter i to sirkler',
      objective: 'Elevene sorterer 10 nummererte bilder etter to kjennetegn samtidig, slag og størrelse, og skriver hvert nummer i venstre sirkel, høyre sirkel, midten eller rammen utenfor sirklene.',
      note: {
        mistake: 'Elevene skriver et stort bilde av riktig slag i bare én av sirklene i stedet for i midten, eller glemmer bildene som ikke passer noen steder. Noen sorterer bare etter størrelse, fordi den er lettest å se.',
        words: 'Si: «Still to spørsmål til hvert bilde: Er det av dette slaget? Er det stort?» «Ja og ja: i midten. Ja og nei: bare i venstre sirkel. Nei og ja: bare i høyre sirkel. Nei og nei: i rammen utenfor.» Pek på bildet og ordet over den venstre sirkelen før elevene begynner, og vis at den høyre er for store bilder. «Stort betyr at bildet er tegnet stort. Hver ting finnes både som stort og som lite bilde, så se på bildet, ikke på hvor stor tingen er i virkeligheten.»',
        watch: 'Riktig: hvert nummer skrevet én gang, på plassen de to svarene gir. Pek på et nummer i midten og spør: «Hvorfor står det der?» Eleven skal svare med begge kjennetegnene. Den som er sikker, kan tegne et eget Venn-diagram med to egne kjennetegn, for eksempel for klassens sko.',
      },
    },
    '2:logic-grid#enten-eller': {
      title: 'Logikk med ja-, nei- og enten-eller-ledetråder',
      objective: 'Elevene fyller ut logikktabeller med tre barn og tre bilder ut fra ledetråder av tre slag (ja gir hake, nei gir kryss, «enten … eller» stryker det tredje bildet) og setter ring rundt svaret for hvert barn.',
      note: {
        mistake: 'Elevene setter hake under begge bildene i en enten-eller-ledetråd, eller lar den stå uten å krysse ut noe. Ledetråden «Barnet med … er ikke Oliver» leser de som «Oliver har …» og setter hake der det skulle stått kryss.',
        words: 'Si: «Emma har eplet eller bananen. Da har hun ikke det tredje bildet: kryss under det i Emmas rad.» «Barnet med … er ikke Oliver. Hva betyr det for Olivers rad? Et kryss under det bildet.» «Les hver ledetråd og spør: Gir den hake, kryss eller bare utelukker den noe?»',
        watch: 'Riktig: én hake i hver rad og kolonne og ring rundt svaret til hvert barn. Ta en enten-eller-ledetråd i fellesskap og la elevene vise med fingrene: to bilder er mulige, ett er ute. Den som løser uten å viske, kan skrive en egen enten-eller-ledetråd til en makker.',
      },
    },
    '3:logic-grids': {
      title: 'Logikk 4 × 4: seks ledetråder',
      objective: 'Elevene løser to logikkoppgaver med fire barn og fire bilder ut fra seks ledetråder av typen «har ikke» og «enten … eller», og krysser ut og setter hake til hver rad og hver kolonne har én løsning.',
      note: {
        mistake: 'Elevene setter kryssene fra hver ledetråd og stopper der, uten å se at tre kryss i en rad gir en hake, og at haken krysser ut resten av kolonnen. En enten-eller-ledetråd utelukker to bilder på et 4 × 4-rutenett, ikke ett, men mange krysser bare ut det ene.',
        words: 'Si: «Etter hver hake: kryss ut resten av raden og kolonnen.» «Tre kryss i en rad eller kolonne? Den siste ruta får hake.» «Aksel har ballen eller dukken. Hvilke to bilder kan han ikke ha? Kryss ut begge.» Gå gjennom ledetrådene flere ganger: en ledetråd som ikke hjelper i første runde, kan hjelpe når en annen hake er satt.',
        watch: 'Riktig: én hake i hver rad og hver kolonne i begge oppgavene, og alle seks ledetrådene stemmer. Arket har ingen svarstripe, så be eleven si svarene høyt: «Hvem har hva?» Den som står fast med to åpne ruter i hver rad, har som regel glemt å krysse ut kolonnen etter en hake.',
      },
    },
    '3:logic-grids#to-kjennetegn': {
      title: 'Logikk med to kjennetegn: tre tabeller',
      objective: 'Elevene finner hvilket bilde fra hver av to grupper hvert av tre barn har, ved hjelp av 4 til 6 ledetråder, også ledetråder som kobler to bilder, og fyller ut alle tre tabellene.',
      note: {
        mistake: 'Elevene fyller ut den ene tabellen og glemmer at en koblingsledetråd som «Barnet med … har også …» skal gi en hake i tabellen nederst, der de to bildegruppene møtes. Andre finner hvilket barn som har bildet fra den første gruppen, men overfører det ikke til den andre.',
        words: 'Si: «Den som har dette bildet, har også det bildet. Finn begge bildene i tabellen nederst og sett hake der de møtes.» «Når du vet hvem som har det første bildet, vet du også hvem som har det andre: sett haken i samme barns rad i den andre tabellen.» «Etter hver hake: sjekk de to andre tabellene.»',
        watch: 'Riktig: én hake i hver rad og kolonne i alle tre tabellene, og svar som stemmer overens: barnet som har bildet fra den ene gruppen, har det koblede bildet i den andre. Be eleven fortelle svaret i hele setninger: «Sofie har eplet og katten.» Den som får det til, kan lage en egen koblingsledetråd til en makker.',
      },
    },
  },
};

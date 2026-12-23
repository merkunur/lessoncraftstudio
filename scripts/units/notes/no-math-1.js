'use strict';
/**
 * Lærerkommentarer, bokmål, matematikk i 1. trinn (Daily Teaching System). Skrevet ut fra det de norske arbeidsarkene i
 * hver time SKRIVER UT (out/units/author-no-math-a.md) og for undervisningen i Norge etter LK20: tallområdet til 20,
 * hoderegning som daglig rutine fra timen «Hoderegning til 10», konkreter før arket. Ingen oversettelse av de engelske
 * kommentarene. Klokka leses den norske veien («halv tre» = 2.30), og pengene er kroner.
 */
module.exports = {
  loc: 'no',
  points: {
    // ---------- Addisjon og subtraksjon til 10 ----------
    '1:add-within-10-models': {
      title: 'Legg sammen to grupper',
      objective: 'Elevene teller to grupper bilder eller de to sidene av en dominobrikke og skriver hvor mange det er til sammen, opp til 10.',
      note: {
        mistake: 'Elevene teller den første gruppen, begynner på 1 igjen for den andre og skriver det andre tallet. På dominoarket teller noen bare den ene siden, eller de teller en prikk i midten av brikken to ganger.',
        words: 'Si: «Tell den første gruppen. Ikke begynn på nytt: tell videre i den andre.» Bedre ennå: «Du vet at det er fem her. Si fem, og tell videre: seks, sju.» Skriv regnestykket på tavla og les det: «Fem pluss to er lik sju.»',
        watch: 'Se om eleven teller videre fra den første gruppen eller fra 1. Den som teller videre, er klar for terningene i neste time; den som kjenner igjen terningmønsteret på dominobrikken uten å telle, har tatt et steg til.',
      },
    },
    '1:add-within-10-models#addisjon-og-subtraksjon-til-10': {
      title: 'Trill og legg sammen',
      objective: 'Elevene teller prikkene på to terninger og legger sammen bilder i to grupper, og skriver summen, opp til 12.',
      note: {
        mistake: 'Elevene teller hver prikk på begge terningene fra 1, også når de kjenner igjen femmeren og sekseren med et blikk. Noen skriver tallet på den ene terningen og glemmer den andre.',
        words: 'Spør: «Hvor mange er det på den første terningen? Du trenger ikke telle; du ser det.» Så: «Start på det største tallet og tell videre på den andre.» Spill gjerne med ekte terninger to og to før arket: én triller, den andre sier summen.',
        watch: 'Se hvem som starter på den største terningen. Den eleven har en strategi, ikke bare en telling. Den som kjenner doblingene (tre og tre, fire og fire) med en gang, bruker dem senere i emnet om dobling.',
      },
    },
    '1:write-the-equation': {
      title: 'Skriv regnestykket til bildet',
      objective: 'Elevene ser på et bilde der noen ting er strøket over og skriver hele regnestykket med alle tre tallene, innenfor 10.',
      note: {
        mistake: 'Elevene skriver bare svaret, eller de skriver tallene i rekkefølgen de fant dem: 2 − 7 = 5 i stedet for 7 − 2 = 5. Noen skriver pluss fordi de ser to grupper, selv om de overstrøkne er tatt bort.',
        words: 'Si: «Fortell bildet først. Hvor mange var det? Hvor mange er strøket over? Hvor mange er igjen?» Skriv i den rekkefølgen: «Sju, minus to, er lik fem.» Spør: «Hvilket tall må stå først i et minusstykke?» (Det vi startet med, det hele.)',
        watch: 'Se om eleven kan lese regnestykket tilbake og peke på hvert tall i bildet. Arket har bare minusstykker og kommer rett etter timen der dere strøk over og trakk fra.',
      },
    },
    '1:subtract-cross-out': {
      title: 'Strek over og trekk fra',
      objective: 'Elevene ser hvor mange bilder som er strøket over, teller dem som er igjen og skriver svaret, innenfor 10.',
      note: {
        mistake: 'Elevene teller alle bildene, også de overstrøkne, eller de teller de overstrøkne og skriver hvor mange som ble tatt bort. Noen begynner å telle fra 1 for hver oppgave i stedet for å telle bakover fra tallet de har.',
        words: 'Si: «De som er strøket over, er borte. Tell bare dem som er igjen.» Si regnestykket høyt: «Ni, ta bort tre, er seks: 9 − 3 = 6.» Spør: «Hvilket tall i regnestykket forteller hvor mange som er igjen?»',
        watch: 'Se hvilke bilder fingeren tar på når eleven teller. Den som kan si svaret ved å telle bakover («ni … åtte, sju, seks»), er klar for tallinja senere i emnet.',
      },
    },
    '1:make-10#addisjon-og-subtraksjon-til-10': {
      title: 'Tiervenner: lag 10',
      objective: 'Elevene finner hvor mange som mangler for å lage 10, går bare på regnestykkene som blir 10 i labyrinten og sier tiervennene uten å telle.',
      note: {
        mistake: 'Elevene teller prikkene i tierruta fra 1 hver gang i stedet for å se på de tomme rutene. De ser ikke at 3 og 7 og 7 og 3 er samme par, så hvert par blir en ny oppgave.',
        words: 'Spør: «Hvor mange ruter er tomme? Det er det som mangler til 10.» Si parene i kor hver morgen: «én og ni, to og åtte, tre og sju …» Spør: «Når du vet 3 og 7, hva vet du da om 7?»',
        watch: '«Lag 10!» kjenner elevene fra året før skolestart; bruk det som en rask sjekk og noter hvilke tiervenner hver elev fortsatt teller på. I labyrinten ser du hvem som vet parene: den som må telle på fingrene ved hver stein, trenger tiervennene i den daglige hoderegningen.',
      },
    },
    '1:count-on-back-hops': {
      title: 'Tell videre og tell tilbake på tallinja',
      objective: 'Elevene starter på prikken på tallinja, hopper framover eller bakover så mange hopp oppgaven sier og skriver tallet de lander på, innenfor 10.',
      note: {
        mistake: 'Elevene teller tallet de står på som det første hoppet: 5 og tre hopp blir 7 i stedet for 8. Når de hopper bakover, hopper mange framover av vane.',
        words: 'Si: «Fingeren står på 5. Det er ikke et hopp. Nå hopper vi: én, to, tre.» Tegn buene på tavla og tell buene, ikke strekene: «Tell hoppene, ikke tallene.» For bakover: «Bakover betyr mot null.»',
        watch: 'Se på de første oppgavene: lander eleven ett tall for tidlig? Da teller den startprikken som hopp. La eleven hoppe på en tallinje på gulvet med egne bein.',
      },
    },
    '1:fact-families': {
      title: 'Regnefamilier til 10',
      objective: 'Elevene bruker de tre tallene på taket av et regnehus og skriver de fire regnestykkene i familien, to pluss og to minus, innenfor 10.',
      note: {
        mistake: 'Elevene skriver minusstykker som starter med en del: 3 − 7 = 10. Andre skriver samme plusstykke to ganger og glemmer å bytte plass på tallene.',
        words: 'Si: «Det største tallet på taket er det hele. Et minusstykke starter alltid med det hele.» Vis med brikker: «Sju og tre er ti. Ti, ta bort tre, er sju. Ti, ta bort sju, er tre.» Spør: «Hvilke to tall kan bytte plass i et plusstykke?»',
        watch: 'Se på det første tallet i hvert minusstykke. Den som starter med det hele hver gang, har forstått familien; den som ikke gjør det, legger tre brikkegrupper på pulten og flytter dem for hvert stykke.',
      },
    },
    '1:missing-number-equations': {
      title: 'Finn tallet som mangler',
      objective: 'Elevene regner i hodet og skriver tallet som mangler i et regnestykke innenfor 10, og finner hvor mange som mangler i en gruppe for å nå summen.',
      note: {
        mistake: 'Elevene legger sammen de to tallene de ser: 4 + □ = 9 blir 13. I minusstykker som □ − 3 = 5 skriver mange 2, fordi de trekker fra det de ser.',
        words: 'Les stykket med en lyd for ruten: «Fire pluss hva er lik ni?» Spør: «Hvor mange må jeg legge til fire for å komme til ni?» og tell videre på fingrene: «fem, seks, sju, åtte, ni: fem til.» For minus: «Hvilket tall begynte vi med, når vi tok bort tre og fikk fem?»',
        watch: 'Be eleven sette svaret inn og lese stykket høyt: «Fire pluss fem er lik ni. Stemmer det?» Den som sjekker selv slik, har forstått at likhetstegnet betyr like mye på begge sider.',
      },
    },
    '1:fluency-within-20': {
      title: 'Hoderegning til 10',
      objective: 'Elevene regner pluss- og minusstykker innenfor 10 i hodet og skriver svaret, og begynner med den daglige hoderegningen.',
      note: {
        mistake: 'Elevene teller fra 1 på fingrene for hvert stykke, eller de gjetter når de føler at det går for sakte. Når pluss og minus står om hverandre, legger mange sammen i alle stykkene.',
        words: 'Si: «Se på tegnet først.» Spør etter hvert stykke: «Hvordan tenkte du?» og ros strategien: «Du brukte tiervennene.» Fra nå tar dere hoderegning noen minutter hver dag, med stykker dere sier høyt og svarer på i kor, aldri som en prøve på tid.',
        watch: 'Noter hvilke stykker hver elev fortsatt teller på. Ta ikke tiden: tidspress får elevene til å gjette. Den som svarer raskt og forklarer med en tallvenn eller en dobling, kan få stykker med tre ledd.',
      },
    },

    // ---------- Tallene til 20 ----------
    '1:tens-and-ones': {
      title: 'Tallene 11 til 19: én tier og enere',
      objective: 'Elevene ser på én tierstav og noen enere, skriver hvor mange enere det er og skriver tallet fra 11 til 19.',
      note: {
        mistake: 'Elevene teller tierstaven som én og skriver for eksempel 5 for én stav og fire enere. Andre skriver sifrene i den rekkefølgen de hører dem: fjorten blir 41.',
        words: 'Si: «Staven er ti enere som henger sammen. Tell dem én gang, så vet du det.» Si tallet som ti og noen: «Én tier og fire enere er fjorten.» Pek: «Ettallet viser tieren, firetallet viser enerne.»',
        watch: 'Se hvem som sier «ti» om staven uten å telle. La elevene bygge tallene med tierstaver og løse enere, eller med ti brikker i en strikk, før de skriver.',
      },
    },
    '1:number-words': {
      title: 'Tallord til 20',
      objective: 'Elevene leser tallordene fra null til tjue, setter ring rundt tallordet som passer til tallet og trekker strek mellom tall og tallord.',
      note: {
        mistake: 'Elevene blander tallordene på -ten: fjorten og førti, seksten og seksti. Noen leser bare starten av ordet og velger «tre» når det står «tretten».',
        words: 'Si: «Ordene på -ten er tallene mellom 13 og 19.» Les tallordene høyt i kor og pek på hver stavelse: «fjor-ten». Godta at noen sier sju eller syv, tjue eller tyve hjemme; arket bruker sju og tjue.',
        watch: 'Se hvem som leser hele ordet før de setter ring. Elleve og tolv må læres som de er; de sier ikke noe om tieren.',
      },
    },
    '1:number-line-placement': {
      title: 'Tallinja til 20',
      objective: 'Elevene leser av tallene som pilene viser på en tallinje fra 0 til 10 og på en tallinje til 20 der bare 0, 10 og 20 står.',
      note: {
        mistake: 'Elevene teller strekene fra 1 ved null og ender ett tall feil. På tallinja med bare 0, 10 og 20 begynner mange å telle fra 0 for hver pil i stedet for å starte på 10.',
        words: 'Si: «Null er der vi starter. Det første steget fører oss til 1.» For den lange tallinja: «Er pilen nærmere 10 eller 20? Start på det tallet som står nærmest, og tell videre.» Spør: «Hvor er midten mellom 10 og 20?» (15.)',
        watch: 'Se hvem som bruker 10 som startpunkt. Den som teller fra null hver gang, bruker en tallinje på gulvet og går fra 10.',
      },
    },
    '1:count-on-back-hops#tallene-til-20': {
      title: 'Hopp langs tallinja',
      objective: 'Elevene starter på prikken på tallinja til 20, teller hoppene framover eller bakover og skriver svaret på pluss- eller minusstykket.',
      note: {
        mistake: 'Elevene teller startprikken som det første hoppet og ender ett tall for tidlig. Andre teller strekene i stedet for buene og får ett for mye.',
        words: 'Si: «Tell buene, ikke tallene.» Les regnestykket og hoppene sammen: «Tolv, og tre hopp framover: tretten, fjorten, femten. 12 + 3 = 15.» For minus: «Hopp mot null.»',
        watch: 'Se om eleven skriver det siste tallet den landet på, som svar. Den som bare trenger ett eller to hopp i hodet uten å se på linja, kan prøve uten.',
      },
    },
    '1:count-on-back-hops#tallene-til-20-2': {
      title: 'Prikk til prikk: tell baklengs fra 20',
      objective: 'Elevene teller baklengs fra 20 til 1 og trekker strek fra prikk til prikk til bildet kommer fram.',
      note: {
        mistake: 'Elevene starter på 1 av vane, eller de hopper over et tall ved overgangen fra 11 til 10. Mange leter etter 12 når de skal fra 13 til 12, men leser 21.',
        words: 'Tell ned i kor fra 20 før arket, som en nedtelling: «tjue, nitten, atten …» Si: «Finn 20 først. Si tallet du står på, og tallet før.» Ha tallstripa til 20 på pulten.',
        watch: 'Se på strekene ved 10 og 11. Den som teller baklengs uten tallstripa, er klar for å trekke fra med å telle bakover.',
      },
    },
    'K:number-bonds-20': {
      title: 'Tallvenner til 20',
      objective: 'Elevene finner delen som mangler når det hele er 20, og bruker tiervennene til å regne det ut.',
      note: {
        mistake: 'Elevene teller fra 1 til 20 for hver tallvenn og mister tellingen. Noen skriver tiervennen (3 for 7) og glemmer at det hele nå er 20.',
        words: 'Si: «Tjue er ti og ti. Har du 13, har du én tier og tre. Hva mangler til en ny tier?» Pek på tiervennen: «Tre og sju er ti, så tretten og sju er tjue.»',
        watch: 'Se hvem som bruker tiervennen. Den som teller fra 1, legger tallet i to tierruter og ser på de tomme rutene.',
      },
    },
    '1:number-of-the-day': {
      title: 'Dagens tall',
      objective: 'Elevene skriver et tall på mange måter: med tiere og enere, i en tierrute, som ti mer og ti mindre og på tallinja.',
      note: {
        mistake: 'Elevene fyller hver rute for seg og får svar som ikke stemmer med hverandre: én tier i én rute og 4 tiere i en annen. For ti mer og ti mindre teller mange én og én i stedet for å legge til eller ta bort en hel tierrute.',
        words: 'Si: «Alle rutene snakker om det samme tallet. Stemmer de med hverandre?» Spør: «Hvor mange tiere har tallet? Hva skjer når du legger til én tier til?» Si tallet høyt med tiere og enere hver gang: «Fjorten er én tier og fire enere.»',
        watch: 'Arket bruker tallene fra 11 til 19. Se hvem som sjekker at alle rutene passer sammen, og hvem som kan si tallet som én tier og noen enere uten å telle.',
      },
    },
    '1:compare-order-two-digit': {
      title: 'Større, mindre eller lik?',
      objective: 'Elevene sammenligner to grupper og to tall til 10, setter ring rundt riktig tegn (<, = eller >) og forklarer hvorfor.',
      note: {
        mistake: 'Elevene velger gruppa med de største tingene eller den som tar mest plass, ikke den med flest. Mange snur tegnet og vet ikke hvilken vei det skal peke.',
        words: 'Si: «Par dem: én fra hver gruppe. Den som har noen igjen, har flest.» For tegnet: «Den åpne siden vender mot det største tallet.» Les alltid fra venstre: «6 er mindre enn 8.»',
        watch: 'Be eleven lese hele uttrykket høyt. Den som får riktig tegn med gruppene, men ikke med tallene, legger tallene med tellebrikker eller i tierruta. Tosifrede tall sammenligner dere i 2. trinn.',
      },
    },

    // ---------- Dobling, regnefamilier og tallpyramider ----------
    '1:doubles-halves': {
      title: 'Det dobbelte og halvparten',
      objective: 'Elevene dobler tall slik at svaret blir opp til 14, og deler tall opp til 12 i to like deler.',
      note: {
        mistake: 'Elevene tror at det dobbelte betyr å legge til to, så det dobbelte av 5 blir 7. Når de halverer, deler noen i to ulike deler: 10 blir 6 og 4.',
        words: 'Si: «Det dobbelte er like mye en gang til: fem og fem er ti.» Vis med fingrene eller med et speil på pulten. For halvparten: «Del likt, én til deg og én til meg, til det er tomt. Er delene like store?»',
        watch: 'Se hvem som sier doblingene uten å telle. Den eleven kan bruke dem til nesten-doblinger (6 + 7 er 6 + 6 og én til), som dere tar i den daglige hoderegningen.',
      },
    },
    '1:fluency-within-20#dobling-og-tallpyramider': {
      title: 'Først til hel tier',
      objective: 'Elevene hopper først til nærmeste hele tier og så resten på tallinja, og fyller inn rutene, innenfor 20.',
      note: {
        mistake: 'Elevene teller alle hoppene én og én i stedet for å dele dem i to. Mange vet ikke hvor mange som trengs til tieren, og deler tallet feil: 8 + 5 blir 8 + 3 + 2.',
        words: 'Si: «Hvor mange trenger 8 for å bli 10? To. Hvor mange er igjen av femmeren? Tre.» Les det som på arket: «8 + 5 = 8 + 2 + 3 = 13.» For minus: «Hopp først tilbake til tieren, så resten.»',
        watch: 'Se om eleven bruker tiervennene til det første hoppet. Den som ikke kan dem ennå, tar tiervennene igjen i den daglige hoderegningen og venter med flere ark som dette.',
      },
    },
    '1:fact-families#dobling-og-tallpyramider': {
      title: 'Bytt plass på tallene',
      objective: 'Elevene regner to plusstykker med de samme tallene i ulik rekkefølge, med summer fra 6 til 10, og sier hva de oppdager.',
      note: {
        mistake: 'Elevene regner hvert stykke fra begynnelsen og ser ikke at svaret er det samme. Noen tror at stykket med det største tallet først gir et større svar.',
        words: 'Spør: «Hva oppdager du?» og vent. Si: «Tre og fem er åtte. Fem og tre er også åtte. Vi kan bytte plass på tallene i et plusstykke.» Spør: «Hvilken rekkefølge er lettest å telle videre fra?»',
        watch: 'Lytt etter elever som sier regelen med egne ord. Den som teller videre fra det største tallet, bruker regelen allerede.',
      },
    },
    '1:fact-families#dobling-og-tallpyramider-2': {
      title: 'Tenk addisjon når du subtraherer',
      objective: 'Elevene skriver tallet som mangler i den tomme sirkelen og begge regnestykkene, minus og pluss, med det hele fra 11 til 18.',
      note: {
        mistake: 'Elevene teller bakover én og én fra det store tallet og mister tellingen. De ser ikke at 13 − 8 er det samme som å spørre «8 og hva er 13?».',
        words: 'Si: «Tretten minus åtte. Tenk heller: åtte og hva er tretten?» Tell videre: «Åtte … to til er ti, og tre til er tretten. Fem.» Pek på tallvennen: «Det hele, og de to delene.»',
        watch: 'Se om eleven bruker plusstykket til å finne svaret. Den som klarer det, har et bedre verktøy for minus enn å telle bakover, og kan få stykker i hoderegningen.',
      },
    },
    '1:fact-families#dobling-og-tallpyramider-3': {
      title: 'Regnefamilier til 20',
      objective: 'Elevene skriver de fire regnestykkene i en regnefamilie innenfor 20 og finner tallet i midten som mangler.',
      note: {
        mistake: 'Elevene skriver minusstykker som starter med en del. Når tallet i midten mangler, legger mange sammen de to tallene de ser, selv når det ene er det hele.',
        words: 'Spør: «Hvilket tall er det hele? Det er alltid det største.» Si: «I et minusstykke starter vi med det hele.» Når midten mangler: «Det hele er 15, den ene delen er 9. Hva er den andre?»',
        watch: 'Se på det første tallet i hvert minusstykke. Den som bruker tiervenner eller doblinger til å finne delen, regner med strategi og trenger ikke tellebrikker.',
      },
    },
    '1:true-false-equations': {
      title: 'Sant eller usant? Likhetstegnet',
      objective: 'Elevene sjekker om likninger innenfor 20 er sanne, også når summen står til venstre (8 = 5 + 3), og setter ring rundt haken eller krysset.',
      note: {
        mistake: 'Elevene sier at 16 = 13 + 3 er usant fordi «svaret skal stå til slutt». De leser likhetstegnet som «blir», ikke som «er like mye som». Andre ser bare om svaret er omtrent riktig.',
        words: 'Si: «Likhetstegnet betyr er like mye som. Er det like mye på begge sider?» Regn ut hver side for seg og sammenlign. Bruk en skålvekt eller to klossetårn: «Er de like høye?»',
        watch: 'Se på stykkene der summen står til venstre. Den som kan forklare hvorfor et usant stykke er usant («det er én for mye på den ene siden»), har forstått likhetstegnet.',
      },
    },
    '1:missing-number-equations#dobling-og-tallpyramider': {
      title: 'Finn tallet som mangler til 20',
      objective: 'Elevene finner tallet som mangler i pluss- og minusstykker innenfor 20 og sjekker ved å lese stykket høyt.',
      note: {
        mistake: 'Elevene legger sammen de to tallene de ser, uansett hvor ruten står: 7 + □ = 15 blir 22. Minusstykker med ruten først (□ − 6 = 8) er vanskeligst.',
        words: 'Les stykket med en lyd for ruten og spør: «Hvor mange må til?» Bruk tieren: «Sju og tre er ti, og fem til er femten. Åtte.» Be elevene sette svaret inn og lese hele stykket høyt.',
        watch: 'Se hvem som sjekker svaret ved å lese stykket. Et svar større enn 20 er et tegn på at eleven har lagt sammen; gå tilbake til tallvennen med det hele og de to delene.',
      },
    },
    '1:add-three-addends': {
      title: 'Legg sammen tre tall',
      objective: 'Elevene legger sammen tre grupper og tre tall og finner først to tall som blir 10.',
      note: {
        mistake: 'Elevene legger sammen de to første tallene og glemmer det tredje. Andre regner alltid fra venstre og overser to tall som er tiervenner.',
        words: 'Si: «Let etter tiervenner først. Sett ring rundt dem.» Så: «Ti og fire er fjorten.» Spør etterpå: «Hvor mange tall la du sammen? Tre? Sjekk.»',
        watch: 'Se hvem som ser etter tieren før de regner. Den som legger sammen fra venstre og får riktig svar, gjør ingen feil, men får flere oppgaver der tiervennene står langt fra hverandre.',
      },
    },
    '1:number-walls': {
      title: 'Tallpyramider',
      objective: 'Elevene fyller ut tallpyramider der hver stein er summen av de to steinene under, og finner steinen som mangler nederst.',
      note: {
        mistake: 'Elevene skriver summen ved siden av steinene i stedet for i steinen over. Når en stein nederst mangler, legger mange sammen steinen over og naboen i stedet for å trekke fra.',
        words: 'Si: «To steiner under bærer steinen over. Legg dem sammen og skriv svaret der oppe.» Når en stein nederst mangler: «Steinen over er det hele. Den ene delen står ved siden av. Hvor mye er den andre?»',
        watch: 'Se hvem som sjekker pyramiden ovenfra og ned. Den som kan finne en stein som mangler nederst, har sett at pyramiden er laget av tallvenner.',
      },
    },
    '1:odd-even-pairs': {
      title: 'Partall og oddetall: tell to og to',
      objective: 'Elevene teller bilder to og to, skriver hvor mange par det er, sier om tallet er partall eller oddetall, og deler likt mellom to venner.',
      note: {
        mistake: 'Elevene bestemmer om tallet er partall eller oddetall ut fra hvordan det ser ut, eller de glemmer ett bilde som blir til overs. Når de deler, gir mange flere til den ene og glemmer å skrive hvor mange som er igjen.',
        words: 'Si: «Lag par. Blir det én til overs? Da er det et oddetall.» Når de deler: «Én til deg, én til meg. Hvor mange fikk hver? Ble noen igjen?» Tell to og to høyt: «to, fire, seks …»',
        watch: 'Se hvem som ser på enersifferet og sier om tallet er partall eller oddetall uten å lage par. Den eleven har sett mønsteret; be eleven forklare det for en makker.',
      },
    },

    // ---------- Klokka og kalenderen ----------
    '1:time-read': {
      title: 'Hel time og halv time',
      objective: 'Elevene leser analoge klokker som viser hel time og halv time og setter ring rundt riktig tid.',
      note: {
        mistake: 'Elevene blander timeviseren og minuttviseren. Ved halv tre står timeviseren mellom 2 og 3, og mange sier «halv to» fordi viseren er forbi 2. På norsk teller vi mot neste time.',
        words: 'Si: «Den korte viseren viser timen. Den lange viser minuttene.» For halv: «Når den lange viseren peker rett ned, er det halv. Halv tre betyr at det er en halv time igjen til klokka tre.» Bruk en ekte klokke eller en papirklokke med to visere i ulike farger.',
        watch: 'Se på oppgavene med halv time. Den som sier «halv tre» om 2.30 og kan forklare hvorfor, har forstått. Spør eleven hva klokka var for en halv time siden og hva den blir om en halv time.',
      },
    },
    '1:time-set-hands': {
      title: 'Tegn viserne',
      objective: 'Elevene tegner timeviseren og minuttviseren på klokker som skal vise hel time og halv time.',
      note: {
        mistake: 'Elevene tegner viserne like lange, så klokka ikke kan leses. Ved halv time tegner mange timeviseren rett på tallet i stedet for mellom to tall.',
        words: 'Si: «Den korte viseren er timeviseren. Tegn den kort og tykk.» For halv: «Ved halv tre står timeviseren midt mellom 2 og 3, fordi den er på vei mot 3.»',
        watch: 'Be eleven lese av klokka på sin egen tegning. Den som ser at timeviseren må stå mellom tallene ved halv, har forstått hvordan viserne går sammen.',
      },
    },
    '1:time-read#klokka-og-kalenderen': {
      title: 'Analog og digital klokke',
      objective: 'Elevene trekker strek fra hver analoge klokke til den digitale tiden som viser det samme, med hel time og halv time.',
      note: {
        mistake: 'Elevene leser 2:30 som «halv to» eller kobler analog halv tre til 3:30. Noen tror at :30 betyr at den lange viseren peker på 3 eller på 6, og blander dem.',
        words: 'Si: «På den digitale klokka står timen først og minuttene etter. 30 minutter er en halv time.» Les begge høyt: «To og tretti, det er halv tre.»',
        watch: 'Se hvem som sier den norske tiden for hver digitale tid. Ha en digital og en analog klokke i klasserommet og spør om tiden flere ganger om dagen.',
      },
    },
    '1:time-read#klokka-og-kalenderen-2': {
      title: 'Klokka i ord',
      objective: 'Elevene leser analoge klokker og finner tiden i ord: hel time, halv, kvart over og kvart på.',
      note: {
        mistake: 'Elevene blander halv tre og halv fire når begge står på samme ark. Kvart over og kvart på blir byttet, og mange sier «kvart over tre» når det er kvart på tre.',
        words: 'Si: «Kvart over: den lange viseren har gått en kvart av veien, til 3. Kvart på: det er en kvart igjen, den står på 9.» Si alltid hvilken time det nærmer seg: «Halv fire er en halv time før fire.»',
        watch: 'Se på parene med halv på samme ark. Den som sier timen den nærmer seg, leser norsk tid riktig. Kvart over og kvart på er nytt; det er nok at eleven kjenner dem igjen nå.',
      },
    },
    '1:days-months-seasons': {
      title: 'I går, i dag, i morgen og månedene',
      objective: 'Elevene skriver hvilken dag det var i går og blir i morgen, og nummererer månedene fra januar (1) til desember (12).',
      note: {
        mistake: 'Elevene blander i går og i morgen. Fra lørdag går de ikke videre til søndag, og fra søndag ikke til mandag. Månedene kan de si som en regle, men de mister rekkefølgen når de skal nummerere.',
        words: 'Bruk kalenderen hver morgen: «I dag er det tirsdag. I går var det mandag. I morgen blir det onsdag.» Si månedene i kor og pek på kalenderen. Spør: «Hvilken måned har du bursdag? Hvilket nummer har den måneden?»',
        watch: 'Se hvem som finner i går og i morgen uten å si hele uka. Den som kan nummerere månedene uten å si regla fra januar, er klar for måneden før og etter.',
      },
    },
    '1:days-months-seasons#klokka-og-kalenderen': {
      title: 'Måneden før og etter, ukedagene forkortet',
      objective: 'Elevene skriver måneden før og måneden etter, og kobler ukedagene til forkortelsene deres.',
      note: {
        mistake: 'Elevene finner ikke måneden før januar eller etter desember, fordi de tror at året slutter. Tirsdag og torsdag blir blandet når bare forkortelsene står (ti og to).',
        words: 'Si: «Etter desember starter et nytt år med januar.» Tegn månedene i en ring på tavla. For forkortelsene: «Se på de to første bokstavene: TI og TO.»',
        watch: 'Se på desember og januar. Den som kan svare uten å si regla fra begynnelsen, har månedene som en ring.',
      },
    },
    '1:ordinal-numbers': {
      title: 'Ordenstall til tiende',
      objective: 'Elevene skriver ordenstallene som mangler (1. til 10.) ved å telle fra flagget, og trekker strek fra ordenstall skrevet med bokstaver til riktig bilde.',
      note: {
        mistake: 'Elevene teller fra feil ende når flagget står til høyre. Mange leser «3.» som «tre» og ikke «tredje», og andre og annen blir blandet.',
        words: 'Si: «Punktet etter tallet betyr at vi sier ordenstallet: 3. leser vi tredje.» Spør: «Hvor står flagget? Der begynner vi.» Si ordenstallene i kor: «første, andre, tredje, fjerde, femte, sjette, sjuende, åttende, niende, tiende.»',
        watch: 'Se hvem som leser «3.» som «tredje». Godta syvende for sjuende. La elevene stille seg i kø og si hvilken plass de har.',
      },
    },

    // ---------- Regnefortellinger til 20 ----------
    '1:word-problems#regnefortellinger-til-20': {
      title: 'Regnefortellinger til 10',
      objective: 'Elevene leser eller lytter til regnefortellinger, bruker bildene og skriver svaret i ruten, innenfor 10 og innenfor 20.',
      note: {
        mistake: 'Elevene plukker ut de to tallene og legger sammen, uansett hva fortellingen sier. Andre skriver det siste tallet de leste.',
        words: 'Les fortellingen høyt én gang mens elevene følger med. Spør: «Hva skjer? Kommer det flere, eller går noen?» Be eleven fortelle med egne ord først og så regne.',
        watch: 'Lytt etter om eleven kan gjenfortelle fortellingen. Den som regner riktig på fortellinger der noen går, har hørt handlingen og ikke bare tallene.',
      },
    },
    '1:word-problems#regnefortellinger-til-20-2': {
      title: 'Regnefortellinger med bilder',
      objective: 'Elevene leser korte regnefortellinger med en stripe av bilder, bruker bildene til hjelp og skriver svaret, innenfor 10.',
      note: {
        mistake: 'Elevene teller alle bildene på stripa og skriver det, også når fortellingen sier at noen går. Noen leser ikke fortellingen og bruker bare bildene.',
        words: 'Si: «Les først. Så kan bildene hjelpe deg.» Spør: «Hvilke bilder hører til fortellingen? Hvor mange går bort?» La eleven krysse ut bilder som går bort.',
        watch: 'Se om eleven bruker bildene til å vise handlingen, ikke bare til å telle. Elever som ikke leser sikkert ennå, kan få fortellingen lest høyt av en makker.',
      },
    },
    '1:word-problems#regnefortellinger-til-20-3': {
      title: 'Hvilken del mangler?',
      objective: 'Elevene leser regnefortellinger der én del mangler, fyller inn blokkmodellen med de to tallene de vet og spørsmålstegn, skriver regnestykket og svaret, innenfor 20.',
      note: {
        mistake: 'Elevene legger sammen de to tallene i fortellingen, også når det ene er det hele. De setter spørsmålstegnet i feil del av blokkmodellen.',
        words: 'Spør: «Hva vet vi? Hva vet vi ikke?» Si: «Den lange blokka er det hele. Hvilken del mangler?» Skriv regnestykket fra modellen: «Det hele er 15, den ene delen er 9: 15 − 9 = 6, eller 9 + 6 = 15.»',
        watch: 'Se hvor eleven setter spørsmålstegnet. Den som kan forklare hvorfor det står der, har forstått fortellingen, enten det står pluss eller minus på arket.',
      },
    },
    '1:word-problems#regnefortellinger-til-20-4': {
      title: 'Hva skjedde i midten?',
      objective: 'Elevene leser regnefortellinger der det vi ikke vet, er hva som skjedde i midten, fyller inn blokkmodellen, skriver regnestykket og svaret, innenfor 20.',
      note: {
        mistake: 'Elevene skriver det siste tallet i fortellingen som svar, eller de legger sammen starten og slutten. Fortellingsrekkefølgen (start, endring, slutt) er vanskelig å holde i hodet.',
        words: 'Spør i tre steg: «Hvor mange var det først? Hvor mange var det til slutt? Ble det flere eller færre?» Si: «Det vi ikke vet, er det som skjedde i midten.» Spill fortellingen med brikker.',
        watch: 'Se om eleven kan si om det ble flere eller færre. Den som kan det, finner svaret med å telle videre eller trekke fra.',
      },
    },
    '1:word-problems#regnefortellinger-til-20-5': {
      title: 'Hvor mange flere? Hvor mange færre?',
      objective: 'Elevene sammenligner to rader bilder i regnefortellinger og skriver hvor mange flere eller hvor mange færre det er, innenfor 20.',
      note: {
        mistake: 'Elevene svarer med antallet i den største raden, eller de legger sammen begge radene. «Hvor mange færre» blir oftere feil enn «hvor mange flere».',
        words: 'Si: «Lag par mellom radene. Hvor mange er uten makker? Det er hvor mange flere.» Spør begge veier: «Hvor mange flere katter er det? Hvor mange færre hunder?»',
        watch: 'Se hvem som lager par og hvem som trekker fra. Den som kan si at «flere» og «færre» gir samme tall, har forstått sammenligningen.',
      },
    },
    '1:add-three-addends#regnefortellinger-til-20': {
      title: 'Regnefortellinger med tre tall',
      objective: 'Elevene leser fortellinger med tre tall, tegner i ruta, skriver de tre tallene og finner to tall som blir 10.',
      note: {
        mistake: 'Elevene glemmer det tredje tallet i fortellingen. Andre regner fra venstre og overser tiervennene.',
        words: 'Si: «Hvor mange tall er det i fortellingen? Skriv alle tre.» Spør: «Hvilke to tall blir 10?» Tegn enkelt: én ring for hver ting.',
        watch: 'Se om eleven skriver tre tall. Den som først setter ring rundt tiervennene og så regner, bruker strategien fra emnet om dobling og tallpyramider.',
      },
    },
    '1:word-problems#regnefortellinger-til-20-6': {
      title: 'Lag spørsmålet, tegn og regn',
      objective: 'Elevene skriver selv et spørsmål til en regnefortelling, tegner og regner, og skriver regnestykket og svaret, innenfor 20.',
      note: {
        mistake: 'Elevene skriver et spørsmål som ikke kan besvares med tallene i fortellingen, eller de skriver svaret som spørsmål. Tegningen blir stor og fin, men viser ikke tallene.',
        words: 'Si: «Et regnespørsmål starter ofte med «Hvor mange …». Hva vil du vite?» Spør: «Kan vi svare på spørsmålet ditt med tallene vi har?»',
        watch: 'Be elevene bytte ark og svare på hverandres spørsmål. Den som lager et spørsmål om hvor mange flere eller færre, har kommet langt.',
      },
    },

    // ---------- Telle til 100 ----------
    '1:hundreds-chart': {
      title: 'Tallruta til 50',
      objective: 'Elevene finner tallene som gjemmer seg i en tallrute fra 1 til 50 og skriver dem i de tomme rutene.',
      note: {
        mistake: 'Elevene teller fra 1 for å finne hvert tall som mangler, og mister plassen underveis. Ved slutten av en rad vet mange ikke at neste tall står først i raden under, og leter etter 21 ved siden av 20.',
        words: 'Si: «Se på tallet før og tallet etter. Se også på tallet rett over: tallet under er ti mer.» Pek nedover en kolonne og les i kor: «tre, tretten, tjuetre, trettitre.» Spør: «Hva er likt? Hva endrer seg?»',
        watch: 'Se hvem som bruker tallet over til å finne tallet som mangler, og hvem som teller fra 1. Den som sier «enerne er like, tierne går opp», har sett mønsteret og er klar for hundrerruta.',
      },
    },
    '1:hundreds-chart#telle-til-100': {
      title: 'Hundrerruta: tell til 100',
      objective: 'Elevene finner tallene som mangler i en hundrerute og fargelegger en tellevei med det samme tellemønsteret som de to rutene som allerede er fargelagt.',
      note: {
        mistake: 'Elevene teller én og én fra 1 og mister plassen langt nede i ruta. På fargeleggingsarket fargelegger mange ruter etter eget ønske eller fortsetter én og én i stedet for å bruke hoppet mellom de to fargelagte rutene.',
        words: 'Si: «Én rute til høyre er én mer. Én rad ned er ti mer.» Spør: «Hvor langt er det fra den første fargelagte ruten til den andre? Gjør det samme hoppet igjen.» Si tallene høyt mens dere fargelegger: «fem, ti, femten …»',
        watch: 'Se hvem som finner neste rute med hoppet uten å telle hver rute. Den eleven teller med toere, femmere eller tiere og kan vise hoppet til en makker.',
      },
    },
    'K:count-forward-missing#telle-til-100': {
      title: 'Tell videre til 100',
      objective: 'Elevene teller langs en tallstripe til 100 og skriver tallene som mangler.',
      note: {
        mistake: 'Ved overgangen fra en tier til den neste stopper elevene eller sier et tall som ikke finnes: etter trettini kommer «trettiti». Noen hopper over et tall når de skriver, eller snur sifrene i tall som femtito.',
        words: 'Tell i kor og stopp ved hver tierovergang: «trettiåtte, trettini … førti!» Si: «Etter ni enere kommer en ny tier.» Ha tierstaver eller hundrerruta på veggen og pek på raden som begynner.',
        watch: 'Se på tallene ved tierovergangene: 39 og 40, 69 og 70, 99 og 100. Den som skriver dem riktig uten å se på hundrerruta, teller sikkert til 100.',
      },
    },
    '1:skip-counting': {
      title: 'Tell med tiere',
      objective: 'Elevene teller med tiere til 100 og skriver tierne som mangler i rekka.',
      note: {
        mistake: 'Elevene skriver neste tall i tellerekka i stedet for neste tier: etter 30 skriver de 31. Når rekka starter midt i, vet mange ikke hvor de skal fortsette, og begynner på 10 igjen.',
        words: 'Si: «Vi teller tiere: ti, tjue, tretti.» Legg en tierstav på pulten for hvert tall dere sier. Spør: «Hvor mange tiere er sytti? Hvor mange staver må til for å komme til hundre?»',
        watch: 'Se hvem som kan starte på et tall midt i rekka. Den som sier «sju tiere er sytti», har koblet tellingen til tierne; la eleven telle med tiere fra 3 eller 7 også.',
      },
    },
    '1:skip-counting#telle-til-100': {
      title: 'Tell med toere og femmere',
      objective: 'Elevene teller med toere og med femmere og skriver tallene som mangler i rekka.',
      note: {
        mistake: 'Når elevene teller med toere, glir de over til oddetall eller skriver neste tall i tellerekka. Med femmere hopper mange fra 25 til 35 fordi de blander inn tiere.',
        words: 'Si: «Med toere hopper vi over ett tall hver gang: to, fire, seks.» For femmerne: «Én hånd er fem. Tell hendene i klassen: fem, ti, femten.» Spør: «Hva er likt på enerne i rekka?»',
        watch: 'Se på enerne. Den som ser mønsteret (2, 4, 6, 8, 0 for toere og 5, 0 for femmere), finner tallene som mangler uten å telle fra start.',
      },
    },

    // ---------- Måling og penger ----------
    '1:measure-length-units': {
      title: 'Mål med klosser',
      objective: 'Elevene måler ting med enhetsruter, skriver hvor mange ruter lang hver ting er og nummererer tre ting fra 1 (kortest) til 3 (lengst).',
      note: {
        mistake: 'Elevene teller strekene mellom rutene i stedet for rutene og får én for mye. Andre begynner å telle der tingen ikke begynner, eller skriver et tall uten å vite hva det betyr.',
        words: 'Si: «Tell rutene fra den ene enden av tingen til den andre.» Spør: «Hvor mange ruter er blyanten lang?» og be eleven svare med enheten. Mål ekte ting med klosser først: «Klossene ligger tett inntil hverandre, uten hull.»',
        watch: 'Se om eleven starter tellingen der tingen starter. Den som sier «blyanten er sju ruter lang» og kan ordne tre ting ut fra tallene, bruker målingen til å sammenligne.',
      },
    },
    '1:measure-length-units#maling-og-penger': {
      title: 'Mål uten hull og overlapp',
      objective: 'Elevene ser om bindersene ligger kant i kant, krysser av for riktig eller feil måling og setter ring rundt det som er galt.',
      note: {
        mistake: 'Elevene ser ikke hullene mellom bindersene eller at to binderser ligger over hverandre. De godtar en måling fordi tallet ser fornuftig ut.',
        words: 'Spør om hver måling: «Ligger bindersene kant i kant? Er det et hull? Ligger to oppå hverandre?» Si: «Et hull gjør at vi teller for få, en overlapp gjør at vi teller for mange.»',
        watch: 'Se hvem som kan forklare hva som er galt, ikke bare krysse av. Mål etterpå med ekte binderser to og to, og la makkeren sjekke at det verken er hull eller overlapp.',
      },
    },
    '1:measure-length-units#maling-og-penger-2': {
      title: 'Samme lengde, to enheter',
      objective: 'Elevene ser at hvert bånd er målt med to ulike enheter og fargelegger sirkelen ved den enheten det trengtes flest av.',
      note: {
        mistake: 'Elevene tror at båndet blir lengre når tallet blir større, selv om det er det samme båndet. Mange fargelegger ved den store enheten fordi den ser viktigst ut.',
        words: 'Spør: «Det er det samme båndet. Hvorfor får vi to forskjellige tall?» Si: «Jo mindre enheten er, jo flere av den trenger vi.» Mål pulten med blyanter og med binderser og sammenlign tallene.',
        watch: 'Lytt etter elever som sier selv at små enheter gir et større tall. Den eleven er klar for å forstå hvorfor vi bruker samme enhet, som centimeter, når vi skal sammenligne.',
      },
    },
    '1:coins': {
      title: 'Telle kroner',
      objective: 'Elevene teller myntene i hver lommebok og skriver hvor mange kroner det er, med enkroner, femkroner, tikroner og tjuekroner.',
      note: {
        mistake: 'Elevene teller myntene i stedet for kronene: en tikrone og en femkrone blir «to kroner». Noen skiller ikke tikronen fra tjuekronen på bildet.',
        words: 'Si: «Tallet på mynten forteller hvor mange kroner den er verdt.» Start med den største mynten og tell videre: «Tjue … tretti, trettifem, trettiseks kroner.» Ha ekte mynter eller lekepenger på pulten og la elevene sortere dem før de teller.',
        watch: 'Se hvem som legger myntene i rekkefølge fra størst til minst før de teller. Den som teller kroner og ikke mynter, er klar for å sammenligne lommebøker.',
      },
    },
    '1:coins#maling-og-penger': {
      title: 'Hvilken lommebok har mest penger?',
      objective: 'Elevene teller kronene i lommebøker og finner lommeboka som har mest penger, og teller enkroner og femkroner sammen.',
      note: {
        mistake: 'Elevene velger lommeboka med flest mynter, ikke den med flest kroner. Femkroner blir talt som én krone når de ligger sammen med enkroner.',
        words: 'Spør: «Har lommeboka med flest mynter alltid mest penger?» Si: «Tell femkronene først: fem, ti. Tell så enkronene videre: elleve, tolv.» Skriv beløpet ved hver lommebok før dere sammenligner.',
        watch: 'Se på lommebøker der få mynter er mer verdt enn mange. Den som velger riktig der, har forstått at det er verdien som teller, ikke antallet mynter.',
      },
    },

    // ---------- Figurer, sortering og diagrammer ----------
    '1:shape-attributes': {
      title: 'Hva gjør en figur til en trekant?',
      objective: 'Elevene setter ring rundt figurene som virkelig er en trekant, et kvadrat eller et rektangel, og skriver navnene på figurene fra ruten.',
      note: {
        mistake: 'Elevene godtar en figur med en buet side eller et hjørne som ikke er lukket, fordi den ligner. En trekant som står på spissen eller er lang og smal, blir avvist.',
        words: 'Spør om hver figur: «Har den tre rette sider? Er alle hjørnene lukket?» Si: «En trekant er fortsatt en trekant når vi snur den. Det er sidene og hjørnene som bestemmer.»',
        watch: 'Lytt etter elever som forklarer valget med sider og hjørner, ikke med «den ser ut som». Navnene står i ruten på arket; se hvem som skriver dem riktig etter hvilke figurer de beskriver.',
      },
    },
    '1:shape-attributes#figurer-sortering-diagram': {
      title: 'Gåter om geometriske figurer',
      objective: 'Elevene leser gåter om sider og hjørner og setter ring rundt navnet på figuren gåten beskriver.',
      note: {
        mistake: 'Elevene leser bare det første hintet og velger den første figuren som passer. Kvadrat og rektangel blir blandet fordi begge har fire sider og fire rette hjørner.',
        words: 'Si: «Les alle hintene. Passer figuren til hvert eneste av dem?» Spør: «Hva har kvadratet som rektangelet ikke trenger å ha?» (Fire like lange sider.)',
        watch: 'Se hvem som leser alle hintene før de setter ring. La elevene lage en egen gåte om en figur til en makker og sjekke om makkeren finner den.',
      },
    },
    '1:tangram-compose': {
      title: 'Tangram',
      objective: 'Elevene legger alle sju tangrambrikkene inn i fire skygger og finner brikken som passer nøyaktig i et hull.',
      note: {
        mistake: 'Elevene legger de små brikkene først og får ikke plass til de store til slutt. Når en brikke blir til overs, gir mange opp i stedet for å flytte brikkene de har lagt.',
        words: 'Si: «Legg de to store trekantene først. De passer bare noen få steder.» Spør: «Kan du snu brikken? Kan du vende den?» I hull-oppgavene: «Se på hjørnene i hullet. Hvilken brikke har de samme hjørnene?»',
        watch: 'Se hvem som snur og vender brikker før de ber om hjelp. Den som klarer en skygge, kan bytte ark med en makker og bygge den andres figur.',
      },
    },
    '2:symmetry-complete': {
      title: 'Symmetri: tegn den andre halvdelen',
      objective: 'Elevene tegner over den stiplede halvdelen av en tegning, slik at bildet blir likt på begge sider av midtlinja.',
      note: {
        mistake: 'Elevene skyver halvdelen over til den andre siden i stedet for å speile den, så bildet vender feil vei. Når de tegner selv, teller de ikke hvor langt fra midtlinja streken skal gå.',
        words: 'Si: «Speilet står på midtlinja. Det som er nærmest linja på den ene siden, er nærmest linja på den andre.» Hold et lite speil på midtlinja så eleven ser hele bildet. Spør: «Hvor langt fra midtlinja er øret? Like langt på den andre siden.»',
        watch: 'Se hvem som bruker midtlinja som utgangspunkt. Brett arket langs midtlinja og hold det mot vinduet for å sjekke om de to halvdelene dekker hverandre.',
      },
    },
    '1:patterns-missing': {
      title: 'Mønstre: to mangler',
      objective: 'Elevene finner de to bildene som mangler i et mønster og trekker strek fra hvert bilde til riktig tom rute.',
      note: {
        mistake: 'Elevene setter det samme bildet i begge de tomme rutene. Andre ser bare på bildet rett før hver rute og overser at enheten som gjentar seg, er lengre.',
        words: 'Si: «Les hele mønsteret høyt og klapp i de tomme rutene.» Spør: «Hva er enheten som gjentar seg? Hva skal stå i den første tomme ruten? Og i den andre?»',
        watch: 'Se hvem som kan si enheten før de trekker strek. La elevene lage et mønster med to hull til en makker, med perler eller klosser.',
      },
    },
    '1:sort-three-groups': {
      title: 'Sorter i tre grupper',
      objective: 'Elevene trekker strek fra hvert bilde til den av tre bokser det hører hjemme i.',
      note: {
        mistake: 'Elevene sorterer etter sin egen regel, for eksempel farge, og ikke etter det som står på boksene. Noen bilder blir glemt, og noen får strek til to bokser.',
        words: 'Si: «Les hva som står på boksene før du begynner.» Spør om bildene som er vanskelige: «Hvorfor hører den her? Kunne den hørt hjemme i en annen boks?»',
        watch: 'Se om eleven kan forklare hvert valg med boksens regel. Tell bildene i hver boks etterpå, og bruk tallene som start på bildediagrammet i neste time.',
      },
    },
    '1:picture-graphs-sort-count': {
      title: 'Sorter, tell og les bildediagrammet',
      objective: 'Elevene sorterer og teller bilder, skriver antallene i tabellen og svarer på spørsmål om et bildediagram.',
      note: {
        mistake: 'Elevene leser av feil rad i diagrammet fordi øynene glir over til raden ved siden av. På «hvor mange flere» svarer mange med antallet i den største raden.',
        words: 'Si: «Hold fingeren på raden du leser.» Spør: «Hvor mange er det i denne raden? Og i den? Hvor mange flere er det her enn der?» Legg to rader klosser ved siden av hverandre og se på de som er uten makker.',
        watch: 'Se hvem som sammenligner radene og ikke bare leser dem. Lag et bildediagram over noe klassen bestemmer, for eksempel favorittfrukt, og still spørsmålene sammen.',
      },
    },
    '1:bar-graphs': {
      title: 'Les og lag søylediagram',
      objective: 'Elevene leser av et søylediagram og lager et selv ved å fargelegge én rute for hver ting de teller.',
      note: {
        mistake: 'Elevene leser av én rute for lite eller for mye fordi de ser på tallet ved siden av toppen, ikke på linja. Når de lager diagrammet selv, fargelegger mange to ruter for én ting eller hopper over en ruterad.',
        words: 'Si: «Skyv fingeren rett bort fra toppen av søylen til tallet.» Når de lager: «Én ting, én rute. Kryss av tingen når du har fargelagt ruten.»',
        watch: 'Se hvem som bruker fingeren for å lese av. Lag et søylediagram sammen etter en avstemning i klassen, og la elevene stille hverandre spørsmål om det.',
      },
    },
  },
};

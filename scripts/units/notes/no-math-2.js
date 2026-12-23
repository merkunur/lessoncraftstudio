'use strict';
/**
 * Lærerveiledning, norsk (bokmål), matematikk 2. trinn (Daily Teaching System). Skrevet ut fra det de norske
 * arbeidsarkene i hver økt TRYKKER (out/units/author-no-math-b.md), for norsk småtrinn etter LK20: kroner, «halv tre»
 * = 2.30, tallområdet til 100, oppstilling uten veksling. Ingen oversettelse av de engelske notatene.
 */
module.exports = {
  loc: 'no',
  points: {
    // ── Regnestrategier til 20 ──────────────────────────────────────────────
    '1:fluency-within-20#regnestrategier-til-20': {
      title: 'Pluss over tieren: først til hel tier',
      objective: 'Elevene legger sammen to tall med sum fra 11 til 18 ved å hoppe først til 10 og så resten, og skriver hoppene på tallinja.',
      note: {
        mistake: 'Mange teller videre én og én fra det første tallet og mister tellingen rundt tieren. Andre deler opp feil tall: i 8 + 5 hopper de 5 til 13 og så 2 til, eller de glemmer resten etter at de har kommet til 10.',
        words: 'Spør: «Hvor mye mangler 8 for å bli 10?» Si: «Først to til tieren, så resten. 8 + 2 er 10, og 3 til er 13.» Bruk ordet «tiervenner» om tallparene som blir 10.',
        watch: 'Se om eleven skriver begge hoppene i rutene eller bare svaret. Den som kan tiervennene uten å telle, klarer oppgavene raskt; den som teller på fingrene, trenger tiervennene på tierrammen noen dager til.',
      },
    },
    '1:near-doubles': {
      title: 'Det dobbelte og nesten dobbelt',
      objective: 'Elevene finner summer som 6 + 7 ved å bruke en dobling de kan og legge til én, med summer til 20.',
      note: {
        mistake: 'Elevene ser ikke doblingen inne i oppgaven og teller videre én og én. Andre dobler det største tallet og legger likevel til én, slik at 6 + 7 blir 15.',
        words: 'Spør: «Hvilken dobling gjemmer seg i 6 + 7? Hvor mye større er 7 enn 6?» Si: «6 + 6 er 12, og én til er 13.» La elevene si doblingen høyt før de skriver noe.',
        watch: 'Se etter elever som skriver summen først og fyller inn doblingen etterpå. Det er greit at de kan svaret, men be dem likevel fortelle hvilken dobling som hjelper.',
      },
    },
    '1:doubles-halves#regnestrategier-til-20': {
      title: 'Det dobbelte og halvparten til 20',
      objective: 'Elevene dobler grupper av bilder og deler partall opp til 20 i to like store halvdeler, og skriver tallene.',
      note: {
        mistake: 'Noen tror at det dobbelte betyr å legge til 2, så det dobbelte av 6 blir 8. Ved halvering tar de bort noen uten å sjekke at de to delene er like store, og halvparten av 14 blir 6 og 8.',
        words: 'Si: «Det dobbelte er like mange en gang til. Seks og seks til.» Vis på hendene: «Vis meg 4 på hver hånd.» Om halvparten: «Halvparten er to LIKE store deler. Én til deg, én til meg, til det er tomt. Er delene like store?»',
        watch: 'Se hvem som kan doblingene opp til 10 + 10 uten å telle, og hvem som teller hvert bilde. På halveringsarket ser du på de to tallene eleven skriver: de må være like.',
      },
    },
    '1:fluency-within-20#regnestrategier-til-20-2': {
      title: 'Liten oppgave, stor oppgave',
      objective: 'Elevene regner en oppgave innenfor 10 og bruker den til å løse den samme oppgaven med en tier mer, for eksempel 3 + 4 og 13 + 4, og 7 − 5 og 17 − 5.',
      note: {
        mistake: 'Elevene regner den store oppgaven på nytt fra bunnen og teller på fingrene, som om den ikke hadde noe med den lille å gjøre. Noen legger tieren til to ganger og skriver 27 for 13 + 4, eller endrer tieren i minusoppgaven.',
        words: 'Spør: «Hva er likt i de to oppgavene? Hva er annerledes?» Si: «Enerne er de samme. Tieren står bare og venter.» Les dem høyt sammen: «3 + 4 er 7, så 13 + 4 er 17.»',
        watch: 'Se om eleven skriver den store oppgaven rett etter den lille uten å telle. Den som teller hver gang, legger begge oppgavene med klosser: én tierstav ved siden av, og de samme enerne.',
      },
    },
    '1:fluency-within-20#regnestrategier-til-20-3': {
      title: 'Minus over tieren',
      objective: 'Elevene trekker fra over tieren, som 13 − 5, ved å hoppe først tilbake til 10 og så resten, og skriver hoppene på tallinja.',
      note: {
        mistake: 'Elevene teller bakover én og én og regner med starttallet, så de havner én feil. Andre hopper hele tallet på én gang, eller de deler opp tallet de skal trekke fra og glemmer det som er igjen etter tieren.',
        words: 'Spør: «Hvor langt er det fra 13 ned til 10?» Si: «Først tre tilbake til tieren, så de to som er igjen. 13 − 3 er 10, og 10 − 2 er 8.» La eleven si hvor mye som er igjen å ta bort etter første hopp.',
        watch: 'Se om eleven skriver begge hoppene og hvor de lander. Den som får 9 i stedet for 8, har telt starttallet som første hopp; tegn hoppene som buer og tell buene, ikke strekene.',
      },
    },
    '1:fact-families#regnestrategier-til-20': {
      title: 'Tenk pluss når du regner minus',
      objective: 'Elevene finner tallet som mangler i 13 − 8 ved å tenke 8 + ? = 13, og skriver de fire regnestykkene som hører til tre tall i regnehuset.',
      note: {
        mistake: 'Elevene skriver 8 + 5 = 13 og 5 + 8 = 13 uten problemer, men lager så 5 − 13 = 8 eller 8 − 5 = 13, fordi de flytter tallene rundt uten å tenke på hvilket tall som er helheten. På det første arket skriver de ulike tall i de tre rutene til samme kort.',
        words: 'Spør: «Hvilket tall er helheten? Hvilke to er delene?» Si: «Delene blir til sammen helheten. Helheten minus den ene delen gir den andre delen.» Ved minusoppgavene: «Tenk pluss: 8 og hva blir 13?» Fortell elevene at dette er starten på den daglige hoderegningen.',
        watch: 'Sjekk at hvert minusstykke starter med tallet på toppen av taket. Gjør det ikke det, legg de tre tallene i en tallkobling med klosser, dekk den ene delen og spør hva som er igjen.',
      },
    },

    // ── Tiere og enere: tallene til 100 ─────────────────────────────────────
    '2:bundle-ten-ones': {
      title: 'Bunt ti enere til en tier',
      objective: 'Elevene setter ring rundt grupper med nøyaktig 10 enere, skriver hvor mange tiere og enere det blir, og leser tallet.',
      note: {
        mistake: 'Elevene setter ring rundt «omtrent ti» uten å telle, eller de lager en tier og teller så enerne i ringen en gang til. Fjorten blir skrevet som 1 tier og 14 enere.',
        words: 'Si: «Ti enere blir én tier. Sett ring rundt nøyaktig ti, og tell etter.» Deretter: «Enerne i ringen er en tier nå. Tell bare de enerne som er igjen utenfor.» Spør: «Kan du lage en tier til? Hvordan vet du det?»',
        watch: 'Se hvem som teller bare de løse enerne etter buntingen, og hvem som teller alt på nytt. Bunt ekte ting først, sugerør med strikk eller kuber som klikkes sammen; arket kommer etter hendene.',
      },
    },
    '1:tens-and-ones#tiere-og-enere': {
      title: 'Tell tierne: 10 til 90',
      objective: 'Elevene teller tierstaver i hele tiere fra 10 til 90, skriver hvor mange tiere det er og skriver tallet.',
      note: {
        mistake: 'Elevene teller stavene som enere og skriver 4 for fire staver i stedet for 40. Andre teller hver stav med tiere, men starter på nytt og hopper over en stav.',
        words: 'Tell sammen med tier-telling mens dere peker: «Ti, tjue, tretti, førti.» Si: «Fire tiere er førti. Nullen viser at det ikke er noen enere.» Spør: «Hvor mange tiere er det i 60?»',
        watch: 'Se på tall som 40 og 70: den som skriver 4 eller 7, har glemt nullen på enerplassen. Lytt etter tallordene; «sytti» og «sytten», «åtti» og «atten» blandes lett.',
      },
    },
    '1:tens-and-ones#tiere-og-enere-2': {
      title: 'Tiere og enere',
      objective: 'Elevene teller tierstaver og enerkuber, skriver det tosifrede tallet de viser, og setter ring rundt klossene som viser et gitt tall.',
      note: {
        mistake: 'Elevene teller hver stav som 1, så 3 staver og 4 kuber blir 7. Andre skriver sifrene i den rekkefølgen de teller, eller i den rekkefølgen de sier tallet med gammel telling: «fire og tretti» blir 43.',
        words: 'Tell stavene med tiere og kubene med enere: «10, 20, 30 … 31, 32, 33, 34.» Si: «3 tiere og 4 enere er trettifire.» Spør: «Hva betyr 3-tallet i 34?» (Tre tiere, tretti.) Bruk den nye tellemåten, «trettifire», når dere leser tall.',
        watch: 'Følg overgangen fra tier-telling til ener-telling; der glipper det. La eleven ta på siste stav, si «tretti», vente litt og så ta på kubene: «trettien, trettito». På ringe-arket ser du om eleven velger riktig antall staver.',
      },
    },
    '1:tens-and-ones#tiere-og-enere-3': {
      title: 'Hvor mange tiere? Del opp tallet',
      objective: 'Elevene teller tierstaver, fullfører regnestykker som 30 + 4 = 34, og velger den oppdelte formen som passer til klossene.',
      note: {
        mistake: 'Elevene velger 3 + 4 i stedet for 30 + 4, fordi de skriver sifrene og ikke verdiene. Andre fyller inn antallet staver der verdien av tierne skal stå.',
        words: 'Spør: «Hvor mange tiere? Hva er de verdt til sammen?» Si: «Tre tiere er tretti. Trettifire er tretti og fire.» Skriv det begge veier på tavla: 34 = 30 + 4 og 30 + 4 = 34.',
        watch: 'Spør hva 3-tallet i 34 er verdt. Den som svarer «tre», trenger flere runder med klossene og plassverditabellen ved siden av arket.',
      },
    },
    '1:number-words#tiere-og-enere': {
      title: 'Tallord: tierne og tallene til 50',
      objective: 'Elevene leser tall og setter ring rundt tallordet som passer, for hele tiere fra ti til hundre og for alle tallene til femti.',
      note: {
        mistake: 'Elevene blander tallordene som slutter på -ten og -ti: tretten og tretti, femten og femti, atten og åtti. De gjetter ut fra begynnelsen av ordet, og ord som ikke ligner sifferet, som «tjue», «førti» og «sytti», er vanskelige.',
        words: 'Si endelsene tydelig: «tret-TEN er én tier og tre. tret-TI er tre tiere.» Spør: «Slutter ordet på -ten eller på -ti?» La elevene streke under endelsen før de setter ring. Les de vanskelige ordene sammen: tjue, førti, sytti, åtti.',
        watch: 'Lytt mens eleven leser valgene høyt. Den som leser «femti» for 15, ser bare på begynnelsen av ordet; dekk begynnelsen med en finger og les endelsen først. Merk også elever som sier tallene med gammel telling («fire og tjue») og skriver sifrene i feil rekkefølge.',
      },
    },
    '1:compare-order-two-digit#tiere-og-enere': {
      title: 'Minst først og størst først',
      objective: 'Elevene sammenligner tre tosifrede tall og nummererer dem 1, 2, 3 fra minst til størst og fra størst til minst.',
      note: {
        mistake: 'Elevene sammenligner enerne («29 er mer enn 41 fordi 9 er mer enn 1») eller legger sammen sifrene. På det andre arket nummererer de fra minst igjen, fordi de ikke har lest at rekkefølgen er snudd.',
        words: 'Si: «Se på tierne først. Flere tiere betyr et større tall. Bare når tierne er like, ser du på enerne.» Før de begynner: «Hvilket tall får nummer 1 på dette arket, det minste eller det største?»',
        watch: 'La eleven først peke på tierne i alle tre tallene og så nummerere. Se særlig på rader der to tall har samme tier, som 47 og 42; der må enerne avgjøre.',
      },
    },
    '1:number-of-the-day#tiere-og-enere': {
      title: 'Dagens tall til 100',
      objective: 'Elevene viser et tosifret tall på mange måter, med tiere og enere, tallord og tegning, og finner tallet som er ti mer og ti mindre.',
      note: {
        mistake: 'Elevene fyller hver rute som en egen oppgave og ser ikke at to ruter viser ulike tall. Ti mer og ti mindre blir regnet med fingrene og ender én feil, eller eleven endrer enerne i stedet for tierne.',
        words: 'Spør når arket er ferdig: «Viser alle rutene det samme tallet? Bevis det.» Si: «Ti mer er én tier mer. Enerne står stille.» La eleven lese tallet med tallord og med tiere og enere: «57 er fem tiere og sju enere.»',
        watch: 'Bruk arket som et raskt blikk på hva hver elev kan: hvilken rute står tom eller blir gjort sist? Den ruten forteller deg hva du skal undervise eleven i neste gang.',
      },
    },

    // ── Hundrerruta og tallinja ─────────────────────────────────────────────
    '1:hundreds-chart#hundrerruta-og-tallinja': {
      title: 'Puslebiter fra hundrerruta',
      objective: 'Elevene fyller inn tallene som mangler på puslebiter fra hundrerruta og plasserer bitene i en tom hundrerute, ved å bruke at til høyre er 1 mer og nedover er 10 mer.',
      note: {
        mistake: 'Elevene fyller et hull ved å telle fra begynnelsen av raden eller fra 1. På en puslebit skriver de neste telletall i ruta under (35 under 34), fordi de ikke ser at ett steg ned legger til ti.',
        words: 'Før fingeren nedover en kolonne og les: «4, 14, 24, 34. Hva er likt? Hva endrer seg?» Si: «Til høyre er én mer. Ned er ti mer. Til venstre er én mindre. Opp er ti mindre.»',
        watch: 'Se på rutene over og under det trykte tallet på en bit. Den som får til høyre og venstre, men bommer opp og ned, skal ha hele hundrerruta ved siden av arket noen dager til.',
      },
    },
    '1:one-ten-more-less': {
      title: '1 mer, 1 mindre, 10 mer, 10 mindre',
      objective: 'Elevene skriver tallet som er 1 mindre og 1 mer, og tallet som er 10 mindre og 10 mer, enn et tosifret tall.',
      note: {
        mistake: 'Ved 10 mer teller elevene ti enere på fingrene og havner ofte én feil. Ved 10 mindre endrer de feil siffer. Én mer enn 29 blir skrevet 210, fordi eleven tenker «tjueti».',
        words: 'Spør: «Ti mer enn 34. Hvilket siffer endrer seg? Hvilket står stille?» Si: «Ti mer er én tier mer. Enerne er de samme.» Sjekk på hundrerruta først når svaret er skrevet.',
        watch: 'Se hvem som fortsatt teller én og én for å finne ti mer. Sjekk tallene som går over en tier, som én mer enn 39 og én mindre enn 40; si dem høyt sammen før dere skriver.',
      },
    },
    '2:hundreds-chart-moves': {
      title: 'Hopp i hundrerruta',
      objective: 'Elevene følger piler i hundrerruta, der opp er 10 mindre, ned 10 mer, venstre 1 mindre og høyre 1 mer, og skriver tallet de lander på; på det andre arket finner de det hemmelige tallet to piler peker på.',
      note: {
        mistake: 'Elevene blander retningene: opp føles som mer, så de legger til ti ved en pil opp. Med flere piler gjør de ett hopp, glemmer tallet de kom til og starter på nytt fra første tall.',
        words: 'La elevene si hvert hopp: «Ned er ti mer: 34, 44. Til høyre er én mer: 45.» Spør: «Én rad opp. Blir tallet større eller mindre? Sjekk i ruta.» La dem skrive tallet etter hver pil.',
        watch: 'Se hvem som må se i ruta og hvem som klarer hoppet i hodet. Sjekk pilene opp først; den som legger til ved en pil opp, tenker «høyere er mer», som på et termometer.',
      },
    },
    '2:hundreds-chart-moves#hundrerruta-og-tallinja': {
      title: 'Hvor langt fra hverandre?',
      objective: 'Elevene teller hvor mange hopp nedover og hvor mange hopp til høyre som trengs fra ett tall til et annet i hundrerruta, og forklarer avstanden med tiere og enere.',
      note: {
        mistake: 'Elevene teller hver rute de går gjennom én og én, også når de går nedover, og får et svar som ikke skiller tiere og enere. Andre teller startruta som første hopp og får ett hopp for mye.',
        words: 'Spør: «Hvor mange rader ned? Hvor mange ruter til høyre?» Si: «Hvert hopp ned er ti. Hvert hopp til høyre er én.» Fra 23 til 57: «Tre ned og fire til høyre, altså 3 tiere og 4 enere.»',
        watch: 'Be eleven vise veien med fingeren og si hoppene høyt. Den som kan si «3 tiere og 4 enere», ser sammenhengen mellom hundrerruta og minusregning; spør til slutt: «Hvor mye er 57 − 23?»',
      },
    },
    '1:number-line-placement#hundrerruta-og-tallinja': {
      title: 'Les av tallinja til 50',
      objective: 'Elevene leser av tallet en pil peker på, på tallinjer fra 0 til 30 og fra 0 til 50 der bare hvert tiende tall står, ved å telle videre fra nærmeste tall.',
      note: {
        mistake: 'Elevene teller merkene og sier 1 ved null, så alle svar blir én for store. Når bare tierne står, teller de fra 0 for hver pil og mister tellingen underveis.',
        words: 'Si: «Null er start, ikke nummer én. Tell hoppene, ikke strekene.» Når få tall står: «Hvilket tall står nærmest pila? Start der. Du kan også telle bakover.»',
        watch: 'Se hvor eleven starter for en pil ved 28. Å telle to tilbake fra 30 viser en elev som bruker tallinja; å telle fra 0 virker, men går tregt. Et svar som er nøyaktig én feil, betyr at eleven telte streker: tegn hoppene som buer over linja og tell buene.',
      },
    },
    '2:number-line-not-from-zero': {
      title: 'Tallinja som ikke starter på null',
      objective: 'Elevene leser av tallet en pil peker på, på tallinjer fra 40 til 60 og fra 60 til 100 der bare noen av tallene står.',
      note: {
        mistake: 'Elevene teller merkene fra venstre ende som 1, 2, 3, som om linja startet på null. Andre starter på et trykt tall og teller det merket som første hopp, og havner én feil.',
        words: 'Spør før alt annet: «Hvor starter denne tallinja? Hvor mye er hvert hopp verdt?» Si: «Finn nærmeste trykte tall. Tell videre fra det, eller tell bakover.» Sjekk: «Ligger tallet ditt mellom de to trykte tallene rundt det?»',
        watch: 'Se etter svar som 3 eller 7 på en linje fra 40 til 60; den eleven har oversett de trykte tallene. På linja fra 60 til 100 står hvert femte tall; la eleven først si starttallet og hvor stort ett hopp er, og så skrive.',
      },
    },
    '2:number-line-not-from-zero#hundrerruta-og-tallinja': {
      title: 'Fyll ut tallinja',
      objective: 'Elevene finner ut hvor store hoppene er ut fra tallene som står på tallinja, og skriver tallene som mangler i rutene.',
      note: {
        mistake: 'Elevene antar at hvert hopp er 1 og skriver neste telletall i hver rute, også når linja går med femmer eller tiere. Andre ser på bare ett par tall og regner ut hoppet feil.',
        words: 'Spør: «Se på to tall som står ved siden av hverandre. Hvor langt er det mellom dem? Hvor mange hopp?» Si: «Fra 40 til 50 er det to hopp. Da er hvert hopp fem.» Sjekk med neste par: «Stemmer det her også?»',
        watch: 'Be eleven skrive størrelsen på hoppet over linja før rutene fylles. Den som finner hoppet, men skriver feil tall, teller ofte strekene i stedet for å legge til hoppet.',
      },
    },
    '2:skip-count-5-10-100': {
      title: 'Tell med femmere og tiere',
      objective: 'Elevene teller med fem fra 5 til 50 og med ti fra 10 til 100 og trekker strek mellom prikkene i den rekkefølgen for å fullføre bildet.',
      note: {
        mistake: 'Elevene kan regla fra starten, men klarer ikke å fortsette fra et tall midt i. I prikk til prikk trekker de til nærmeste prikk, eller de blander 15 og 50.',
        words: 'Si: «Si tallet du står på. Legg til fem i hodet. Finn det tallet, og trekk streken.» Tell med femmere og tiere på hundrerruta og spør: «Hva legger du merke til ved enerne?» Prøv tier-telling fra 3: «3, 13, 23.»',
        watch: 'Stopp en elev midt i bildet og spør hva som kommer etter. Den som må starte regla fra 5 igjen, kan en sang; å telle videre fra 35 er ferdigheten. Avslutt med en muntlig runde som starter et annet sted, for eksempel «45, 50, 55 …» og «60, 70, 80 …».',
      },
    },

    // ── Addisjon og subtraksjon til 100 ─────────────────────────────────────
    '1:mental-math-to-100': {
      title: 'Legg til og trekk fra hele tiere',
      objective: 'Elevene legger til og trekker fra hele tiere i hodet, som 34 + 20 og 76 − 30, med tall til 100, og sier at bare tierne endrer seg.',
      note: {
        mistake: 'Elevene legger tierne til enerne: 34 + 20 blir 36. Andre teller tjue enkeltsteg og mister tellingen. Ved minus endrer noen enersifferet: 76 − 30 blir 73.',
        words: 'Spør: «Hvor mange tiere er det i 34? Tre. Legg til to tiere til. Hvor mange tiere nå? Og enerne?» Tell med tiere fra tallet: «34, 44, 54.» Si: «Bare tierne endrer seg.»',
        watch: 'Se hvem som teller én og én, og hvem som endrer enersifferet. Den som kan 30 + 20, men ikke 34 + 20, bygger tallet med tierstaver og enerkuber noen ganger til og legger til hele staver.',
      },
    },
    '1:mental-math-to-100#addisjon-og-subtraksjon-til-100': {
      title: 'Tiere minus tiere',
      objective: 'Elevene stryker over tierstaver og trekker hele tiere fra hele tiere, som 50 − 20, og skriver tallet som blir igjen.',
      note: {
        mistake: 'Elevene stryker over feil antall staver, eller de teller stavene som er strøket over i stedet for de som er igjen. Noen skriver 3 for tre staver som er igjen, og ikke 30.',
        words: 'Si: «Fem tiere, ta bort to tiere. Hvor mange tiere er igjen? Tre tiere er tretti.» Knytt det til det de kan: «5 − 2 er 3, så 50 − 20 er 30.»',
        watch: 'Be eleven peke på stavene som er igjen og telle dem med tiere. Den som raskt ser at 5 − 2 hjelper, er klar for å trekke fra tiere uten tegningen.',
      },
    },
    '1:mental-math-to-100#addisjon-og-subtraksjon-til-100-2': {
      title: 'Legg til og trekk fra enere',
      objective: 'Elevene legger til og trekker fra enere i hodet uten å passere en tier, som 32 + 5 og 68 − 4, og sier at bare enerne endrer seg.',
      note: {
        mistake: 'Elevene legger eneren til tierne: 32 + 5 blir 82. Andre teller fra 1 eller teller én og én fra starttallet og regner med starttallet, så svaret blir én feil.',
        words: 'Spør: «Hvor mange enere har 32? Legg til fem enere. Hvor mange enere nå?» Si: «Tierne står stille. Bare enerne endrer seg.» Vis sammenhengen: «2 + 5 er 7, så 32 + 5 er 37.»',
        watch: 'Se om eleven bruker den lille oppgaven (2 + 5) eller teller videre. Den som er sikker, kan prøve oppgaver der enerne passer akkurat til en hel tier, som 34 + 6.',
      },
    },
    '1:mental-math-to-100#addisjon-og-subtraksjon-til-100-3': {
      title: 'Pluss over neste tier',
      objective: 'Elevene legger til enere over en tier innenfor 100, som 47 + 5, ved å hoppe først til neste hele tier og så resten på tallinja.',
      note: {
        mistake: 'Elevene legger til enerne og glemmer å gå over til ny tier: 47 + 5 blir 42 eller 412. Andre deler opp tallet feil og hopper for langt eller for kort til tieren.',
        words: 'Spør: «Hvor mye mangler 47 på å bli 50?» Si: «Tre til tieren, og to til. 47 + 3 er 50, og 50 + 2 er 52.» La elevene bruke tiervennene: «7 og 3 er ti.»',
        watch: 'Se om eleven skriver begge hoppene i rutene. Den som får 42, har glemt at tieren øker; tegn tallet med staver og kuber og bunt de ti enerne til en ny tier.',
      },
    },
    '1:open-number-line': {
      title: 'Den tomme tallinja',
      objective: 'Elevene legger sammen og trekker fra tosifrede tall innenfor 100 på en tom tallinje: de markerer starttallet, tegner hoppene og skriver svaret.',
      note: {
        mistake: 'Elevene hopper feil vei når de trekker fra, eller de tegner mange hopp på én og mister tellingen. Noen skriver størrelsen på det siste hoppet som svar, ikke tallet de lander på.',
        words: 'Spør: «Hvor starter du? Går du fram eller tilbake? Hvor stort er første hopp?» Si: «Hopp tierne først, så enerne», eller «Hopp til neste hele tier, så resten.» La to elever vise to ulike veier for den samme oppgaven.',
        watch: 'Se om eleven skriver landingstallet under hvert hopp. En linje med hopp, men uten landingstall, kan verken eleven eller du sjekke.',
      },
    },
    '1:open-number-line#addisjon-og-subtraksjon-til-100': {
      title: 'Pluss og minus på den tomme tallinja',
      objective: 'Elevene tegner hoppene sine forover for pluss og bakover for minus på en tom tallinje, også over en tier, og skriver svaret.',
      note: {
        mistake: 'På minusarket tegner noen hoppene framover av vane og får et svar som er større enn starttallet. Andre setter starttallet midt på linja og har ikke plass til hoppene.',
        words: 'Før minusarket: «Minus betyr at du går bakover. Sett starttallet langt til høyre.» Spør etter hvert hopp: «Hvor er du nå?» Si: «Hopp ned til hel tier først, så resten.»',
        watch: 'Sammenlign svaret med starttallet: på minusarket må svaret være mindre. Den som får et større tall, skal si høyt hvilken vei hvert hopp går før det tegnes.',
      },
    },
    '1:mental-math-to-100#addisjon-og-subtraksjon-til-100-4': {
      title: 'Legg sammen tiere og enere hver for seg',
      objective: 'Elevene legger sammen to tosifrede tall plass for plass og skriver stegene: 47 + 26 gir 40 + 20 = 60, 7 + 6 = 13 og 60 + 13 = 73, med summer til 99.',
      note: {
        mistake: 'Elevene legger sammen tierne og enerne riktig, men setter dem sammen som sifre: 60 og 13 blir 6013 eller 613. Andre legger tierne til enerne og skriver 47 + 26 = 49.',
        words: 'Si: «Tiere med tiere, enere med enere.» Spør: «40 og 20 er? 7 og 6 er? Hva blir 60 og 13 til sammen?» Pek på at 13 enere er én tier og tre enere: «Den nye tieren går til tierne.»',
        watch: 'Se på det siste steget, 60 + 13. Den som skriver 613, legger sifre ved siden av hverandre; legg 60 og 13 med staver og kuber og bunt den nye tieren.',
      },
    },
    '2:add-with-blocks': {
      title: 'Legg sammen klossene, også over tieren',
      objective: 'Elevene legger sammen to tosifrede tall vist med tierstaver og enerkuber, og tegner tiere og enere i en tabell der ti enere veksles til en ny tier.',
      note: {
        mistake: 'Elevene teller hver sort for seg og skriver tallene etter hverandre også når det er 10 eller flere enere: 4 tiere og 12 enere blir 412. På tabellarket setter de ring rundt ti prikker, men glemmer å tegne den nye streken i tierkolonnen.',
        words: 'Si: «Legg sammen enerne først. Er det ti eller flere? Bytt ti enere mot én tier.» Spør: «Hvor mange enere er igjen etter byttet? Hvor mange tiere har du nå?»',
        watch: 'Se etter svar med tre sifre der det skal være to; de viser et glemt bytte. Gjør byttet med ekte staver og kuber før noe skrives, og la eleven si «ti enere blir én tier».',
      },
    },
    '1:number-walls#addisjon-og-subtraksjon-til-100': {
      title: 'Tallpyramider med fire etasjer',
      objective: 'Elevene fyller tallpyramider med fire etasjer der hver stein er summen av de to under, og arbeider seg nedover med minus når toppsteinen er gitt, med tall til 20.',
      note: {
        mistake: 'Elevene legger sammen to steiner som ligger ved siden av hverandre og skriver summen ved siden av, ikke over. Når de jobber nedover, legger de sammen de to tallene de ser i stedet for å trekke fra.',
        words: 'Pek med to fingre under én stein: «Denne steinen står på disse to. Den er summen av dem.» Når en stein mangler: «12 står på 5 og hva? 5 og hvor mye blir 12?» Si: «Oppover legger vi sammen, nedover trekker vi fra.»',
        watch: 'Se på pyramidene der eleven jobber nedover. Den som skriver et tall som er større enn steinen over, har lagt sammen igjen; spør: «Kan en stein nede være større enn steinen den holder oppe?»',
      },
    },
    '2:add-sub-within-100-practice': {
      title: 'Tallpyramider med tosifrede svar',
      objective: 'Elevene bygger tallpyramider der steinene går forbi tjue, legger sammen to og to med tosifrede tall og skriver mellomregningen ved siden av.',
      note: {
        mistake: 'Elevene legger sammen tierne og enerne og glemmer den nye tieren når enerne blir mer enn 9: 28 + 15 blir 313 eller 33. Én feil nederst følger med hele veien til toppen.',
        words: 'Si: «Tiere for seg, enere for seg, så sammen. 28 + 15: 30, og 13 til, 43.» Spør: «Blir enerne til en ny tier?» Si: «Er toppen feil, sjekk én etasje om gangen nedenfra.»',
        watch: 'La elevene skrive mellomregningen ved siden av pyramiden. Den som har de nederste steinene riktig og én stein høyt oppe feil, har gjort én regnefeil som fulgte med oppover; den som ikke har noe riktig, ser kanskje ikke hvilke to steiner som hører sammen.',
      },
    },

    // ── Regnefortellinger og oppstilling til 100 ────────────────────────────
    '1:bar-model': {
      title: 'Blokkmodell: det hele og delene',
      objective: 'Elevene ser på blokkmodeller med det hele og to deler og skriver tallet som mangler, med hele tiere og femmere opp til 100.',
      note: {
        mistake: 'Elevene legger sammen de to tallene de ser, også når det hele er gitt. De måler blokken med øynene og gjetter, selv om blokkene ikke er tegnet i målestokk.',
        words: 'Arket kaller dem staver; det er den samme blokkmodellen dere bruker i regnefortellingene. Si: «Den lange blokken er det hele. De to korte er delene.» Spør: «Mangler det hele eller en del?» Tell med tiere: «førti, femti, seksti.»',
        watch: 'Se om eleven først finner ut om det er det hele eller en del som mangler, og så regner. Den som legger sammen der det hele er gitt, bygger modellen med tierstaver og tar bort den kjente delen.',
      },
    },
    '2:two-step-word-problems': {
      title: 'Regnefortellinger med blokkmodell',
      objective: 'Elevene leser regnefortellinger med tall til 100, skriver de to tallene de vet og et spørsmålstegn i blokkmodellen, skriver regnestykket og svaret, og lager et spørsmål selv når det mangler.',
      note: {
        mistake: 'Elevene plukker ut de to tallene og legger sammen uten å lese hva fortellingen spør om. Der spørsmålet mangler, skriver de et svar i stedet for et spørsmål, eller et spørsmål som ikke passer til tallene.',
        words: 'Spør: «Hva vet vi? Hva skal vi finne?» Si: «Den lange blokken er hele. De korte er delene. Hvor står spørsmålstegnet?» Ved fortellinger uten spørsmål: «Hva kan vi spørre om her? Begynn med «Hvor mange …».»',
        watch: 'Se om spørsmålstegnet står i blokken for helheten eller for en del; det bestemmer om eleven skal legge sammen eller trekke fra. Les de spørsmålene elevene har laget høyt for klassen, og la de andre løse dem.',
      },
    },
    '2:two-step-word-problems#regnefortellinger-til-100': {
      title: 'Hvor mange var det til å begynne med?',
      objective: 'Elevene løser regnefortellinger der starttallet mangler, med tall til 100, ved å sette spørsmålstegnet i blokkmodellen og skrive et regnestykke.',
      note: {
        mistake: 'Elevene leser «fikk 25 til» og legger sammen selv om det er starten som mangler, eller de trekker fra fordi noe «forsvant». Svaret blir mindre enn tallet de endte med.',
        words: 'Spør: «Vet vi hvor mange det var til å begynne med? Vet vi hvor mange det ble til slutt?» Si: «Starten er en del. Det som kom til, er den andre delen. Slutten er hele.» Sjekk: «Legg svaret ditt inn i fortellingen fra begynnelsen. Stemmer det?»',
        watch: 'Be eleven fortelle historien på nytt med svaret som starttall. Den som hører at det ikke går opp, retter seg selv; den som ikke gjør det, trenger å spille fortellingen med klosser.',
      },
    },
    '2:two-step-word-problems#regnefortellinger-til-100-2': {
      title: 'Sammenligningsfortellinger',
      objective: 'Elevene løser fortellinger om flere og færre med tall til 100 ved å skrive tallene i to blokker og den stiplede forskjellen, og skriver regnestykket og svaret.',
      note: {
        mistake: 'Elevene legger sammen fordi fortellingen sier «flere», eller de svarer med det største tallet. Forskjellen, den stiplede delen, blir ofte stående tom eller får det største tallet.',
        words: 'Si: «Legg de to blokkene under hverandre. Den stiplede biten er det den ene har MER enn den andre.» Spør: «Hvor mange flere? Hvor langt er det fra det minste tallet til det største?»',
        watch: 'Be eleven peke på forskjellen i modellen før regnestykket skrives. Den som kan peke, men ikke vet om det er pluss eller minus, kan tenke «fra 34 og opp til 52»: fram på den tomme tallinja.',
      },
    },
    '2:two-step-word-problems#regnefortellinger-til-100-3': {
      title: 'Regnefortellinger i to steg',
      objective: 'Elevene løser regnefortellinger med to steg og tall til 100, regner først det første steget og så det andre, og skriver tallene i rutene.',
      note: {
        mistake: 'Elevene regner bare det første steget og skriver det som svar, eller de bruker to av de tre tallene og hopper over det tredje. Noen bruker samme regneart i begge steg selv om fortellingen bytter.',
        words: 'Spør: «Hva skjer først? Hva skjer etterpå?» Si: «Svaret på første steg er starten på andre steg.» La elevene stryke under hvert tall i teksten når de har brukt det.',
        watch: 'Sjekk at alle tallene i fortellingen er brukt. Les svaret i rutene opp mot spørsmålet: svarer tallet på det som ble spurt om, eller bare på første steg?',
      },
    },
    '2:column-method': {
      title: 'Oppstilt addisjon og subtraksjon',
      objective: 'Elevene regner tosifrede pluss- og minusstykker i oppstilling uten tierovergang, én plass om gangen, og begynner med enerne.',
      note: {
        mistake: 'Elevene setter tallene skjevt, så enere havner under tiere. Noen begynner med tierne, og i minusstykkene trekker de det øverste sifferet fra det nederste når det ser lettere ut.',
        words: 'Si: «Enere under enere, tiere under tiere. Begynn alltid med enerne.» Les hver kolonne høyt: «Seks enere minus to enere er fire enere. Fem tiere minus tre tiere er to tiere.» Spør: «Hvor mye blir det omtrent?»',
        watch: 'Be eleven forklare hvert siffer i svaret: «Det er tiere, det er enere.» Sammenlign svaret med et overslag; den som har satt opp skjevt, får et svar langt unna. Arkene har ingen tierovergang; minnetall og veksling kommer i 3. trinn.',
      },
    },

    // ── Klokka, kalenderen og penger ────────────────────────────────────────
    '2:time-5-min-quarter': {
      title: 'Hva er klokka? Hvert femte minutt',
      objective: 'Elevene leser av analoge klokker på fem minutter nær og setter ring rundt det digitale klokkeslettet som passer.',
      note: {
        mistake: 'Elevene leser tallet minuttviseren peker på som minutter: en viser på 4 blir «4 minutter», og 2.20 blir 2.04. Andre bytter viserne og leser den lange som timer. Mot slutten av timen sier de neste time: 2.50 blir lest som 3.50.',
        words: 'Tell med femmere rundt klokka og ta på hvert tall: «5, 10, 15, 20.» Si: «4-tallet betyr 20 minutter over.» Om timen: «Har den korte viseren passert 3-tallet? Nei, så er klokka fortsatt to-noe.» Si klokkeslettet på norsk også: «2.25 er fem på halv tre.»',
        watch: 'Sjekk klokkeslett etter halv, som 2.50, der timeviseren nesten står på neste tall. La eleven telle med femmere høyt én gang; da hører du hvor det går galt.',
      },
    },
    '2:time-5-min-quarter#klokka-kalenderen-penger': {
      title: 'Kvart over og kvart på',
      objective: 'Elevene leser av analoge klokker som viser kvart over, halv og kvart på, og setter ring rundt det digitale klokkeslettet som passer.',
      note: {
        mistake: 'Elevene sier «kvart på tre» om 3.45, fordi timeviseren er nær 3. Mange leser «halv tre» som 3.30 i stedet for 2.30, slik det heter på engelsk.',
        words: 'Si: «Halv tre betyr halvveis TIL tre: 2.30.» Del klokka i fire med fingeren: «Kvart over er 15 minutter over. Kvart på er 15 minutter igjen til neste hele time.» Spør: «Hvilken time går vi mot?»',
        watch: 'Be eleven si klokkeslettet både digitalt og med ord: «2.45, kvart på tre.» Sjekk særlig kvart på og halv; der kommer feilen i timen fram.',
      },
    },
    '1:time-set-hands#klokka-kalenderen-penger': {
      title: 'Tegn viserne: kvart og hvert femte minutt',
      objective: 'Elevene leser et digitalt klokkeslett med kvarter og med fem minutter og tegner timeviseren og minuttviseren på klokka.',
      note: {
        mistake: 'Elevene tegner viserne like lange, så ingen kan lese klokka. Timeviseren settes rett på tallet også ved kvart på og fem på halv, ikke på riktig sted mellom to tall.',
        words: 'Si: «Når vi tegner, setter vi den lange viseren først: til 3 for kvart over, til 9 for kvart på, til 5 for 25 minutter. Så den korte timeviseren.» For 4.45: «Den korte viseren er nesten fremme ved 5, men ikke helt.»',
        watch: 'Se på lengden av viserne og på hvor timeviseren står. Å tegne viser det å lese skjuler: en elev kan velge 4.45 i en liste og likevel sette timeviseren på 4.',
      },
    },
    '2:calendar': {
      title: 'Les kalenderen',
      objective: 'Elevene leser en månedskalender og finner ukedagen til en dato, datoen én uke senere og antall dager fra én dato til en annen.',
      note: {
        mistake: 'Elevene leser bortover en rad for å finne ukedagen og ser ikke opp til toppen av kolonnen. Ved «én uke senere» teller de sju ruter én og én og teller ofte startdagen som dag én.',
        words: 'Si: «Finn datoen. Gå rett opp i kolonnen. Hvilken dag står øverst?» Om én uke senere: «Én uke senere er ruta rett under. Samme ukedag, 7 dager mer.» Om antall dager: «Ikke tell dagen du starter på. Tell hoppene.»',
        watch: 'Spør «Hvilken ukedag er den 17.?» og følg fingeren til eleven: den skal gå opp kolonnen. Sjekk svar på «hvor mange dager fra … til …» som er én for mye. Husk at den norske kalenderen starter med mandag.',
      },
    },
    '1:coins#klokka-kalenderen-penger': {
      title: 'Telle penger: alle myntene',
      objective: 'Elevene teller kronemynter på 1, 5, 10 og 20 kroner i hver lommebok og skriver hvor mange kroner det er til sammen.',
      note: {
        mistake: 'Elevene teller myntene, ikke kronene: tre tikroner blir «3». Noen tror størrelsen avgjør verdien, men tikronen er mindre enn tjuekronen og bare litt større enn femkronen. Med flere slags mynter teller de alt med enere.',
        words: 'Hold opp hver mynt: «Dette er en tikrone. Den er verdt 10 kroner.» Si: «Begynn med myntene som er verdt mest. 20, 30, 35, 36.» Si alltid enheten: «36 kroner.»',
        watch: 'Følg byttet fra å telle med tiere til å telle med femmere eller enere i samme lommebok; der glipper det. Bruk ekte mynter eller lekepenger først, for myntene på arket er vanskelige å skille for elever som ikke har håndtert penger.',
      },
    },
    '2:shopping-money': {
      title: 'Handle: hva koster det til sammen?',
      objective: 'Elevene leser prisene i hylla, legger sammen prisene på tingene i hver handlekurv og løser to regnefortellinger med de samme prisene, i hele kroner.',
      note: {
        mistake: 'Elevene legger sammen tall uten å sjekke hvilken ting fortellingen nevner, eller de henter prisen til feil ting i hylla. Med tre ting i kurven legger de sammen to og glemmer den tredje.',
        words: 'Si: «Finn først hver ting i hylla og si prisen. Skriv prisene ned. Legg så sammen.» Spør: «Hva koster det til sammen?» Si beløpet med enhet: «45 kroner.»',
        watch: 'La elevene streke under det som kjøpes før de ser i hylla. Sjekk at summen har «kr» etter tallet; et nakent tall er bare halve svaret. Kurver der enerne blir til en ny tier, viser hvem som fortsatt glemmer tieren.',
      },
    },
    '2:shopping-money#klokka-kalenderen-penger': {
      title: 'Hvor mye får du igjen? Er det nok?',
      objective: 'Elevene teller myntene som betales og regner ut hvor mye de får igjen, og avgjør om pengene holder til prisen ved å sette ring rundt ja eller nei og skrive hvor mye pengene er til sammen.',
      note: {
        mistake: 'Ved vekslepenger legger elevene prisen og pengene sammen i stedet for å trekke fra. Ved «er det nok?» ser de på antallet mynter: mange mynter føles som mye penger.',
        words: 'Spør: «Hvor mye betaler du? Hva koster det? Hvor mye er igjen?» Tell opp fra prisen: «Det koster 37 kroner. 38, 39, 40, og 10 til er 50. Du får 13 kroner igjen.» Ved «er det nok?»: «Tell pengene først. Er det mer eller mindre enn prisen?»',
        watch: 'Se om eleven først skriver summen av myntene og så velger ja eller nei. La en elev i hver gruppe spille butikk med lekepenger: betale, telle opp og gi tilbake.',
      },
    },
    '2:shopping-money#klokka-kalenderen-penger-2': {
      title: 'Betal nøyaktig beløp',
      objective: 'Elevene setter ring rundt mynter som til sammen blir nøyaktig prisen, i hele kroner.',
      note: {
        mistake: 'Elevene setter ring rundt mynter til de har «nok» og stopper over prisen. Andre teller antall mynter i stedet for verdien, eller begynner med de minste myntene og går tom.',
        words: 'Si: «Begynn med den største mynten som ikke er for mye. Hvor mye mangler da?» Tell høyt mens dere ringer inn: «20, 30, 35 … 37. Nøyaktig 37 kroner.»',
        watch: 'Be eleven si summen av myntene som har fått ring. Den som ender over prisen, trenger ordet «nøyaktig» og spørsmålet «hvor mye mangler?» etter hver mynt. Spør de raske om det finnes en annen måte å betale det samme på.',
      },
    },

    // ── Lengde og masse ─────────────────────────────────────────────────────
    '2:measure-with-ruler': {
      title: 'Mål med linjal',
      objective: 'Elevene leser av lengden til ting som starter på 0 på linjalen og skriver hvor mange enheter lange de er.',
      note: {
        mistake: 'Elevene teller tallene eller strekene i stedet for mellomrommene, sier «én» ved nullstreken og leser én for mye. Med ekte linjal legger de tingen inntil kanten av linjalen eller ved 1, ikke ved 0.',
        words: 'Si: «Start på null. Null betyr ingen lengde ennå. Tell mellomrommene: én, to, tre.» Deretter: «Enden av blyanten er ved 6, så den er 6 enheter lang.» Med ekte linjal: «Finn nullstreken. Den er ikke alltid helt ute ved kanten. Si enheten: 6 centimeter.»',
        watch: 'Del ut ekte linjaler og se hvor elevene setter starten av tingen. På arket starter alt på 0; en vanlig linjal gjør ikke det for dem. La elevene gjette lengden før de måler.',
      },
    },
    '2:compare-lengths': {
      title: 'Hvor mye lengre?',
      objective: 'Elevene måler to ting og skriver hvor mange enheter lengre den ene er enn den andre.',
      note: {
        mistake: 'Elevene skriver lengden til den lengste tingen som svar på «hvor mye lengre». Andre legger sammen de to lengdene, fordi to tall i en oppgave alltid har betydd pluss.',
        words: 'Si: «Båndet er 9 enheter. Snora er 6 enheter. Legg dem inntil hverandre. Hvor slutter snora? Biten som stikker ut, er hvor mye LENGRE båndet er.» Skriv: «9 − 6 = 3. Båndet er 3 enheter lengre.»',
        watch: 'Be eleven vise biten som stikker ut med to fingre på arket. Den som kan vise den, men ikke skrive minusstykket, kan tenke «hvor mye mangler fra 6 opp til 9».',
      },
    },
    '2:compare-lengths#lengde-og-masse': {
      title: 'Regnefortellinger med lengder',
      objective: 'Elevene løser regnefortellinger om lengder ved å skrive de to lengdene de vet og et spørsmålstegn i blokkmodellen, med den største lengden i den øverste blokken, og skriver regnestykket og svaret med enhet.',
      note: {
        mistake: 'Elevene setter tallet de leser først i den øverste blokken, også når det er det korteste. Andre legger sammen fordi fortellingen sier «lengre», og glemmer enheten i svaret.',
        words: 'Spør: «Hvilken lengde er størst? Den skal øverst.» Si: «Den nederste blokken har to deler: den korte lengden og forskjellen.» Si svaret med enhet: «Tauet er 14 centimeter lengre.»',
        watch: 'Se på hvilken lengde eleven har satt øverst; den viser om fortellingen er forstått. Sjekk at hvert svar har enhet.',
      },
    },
    '2:mass-grams': {
      title: 'Skålvekt i gram',
      objective: 'Elevene leser av loddene på skålvekter som er i balanse, legger sammen grammene og skriver hvor mange gram tingen veier.',
      note: {
        mistake: 'Elevene teller loddene («tre lodd, altså 3») og legger ikke sammen det som står på dem. Noen tror vekta viser vekten av loddene, ikke av tingen på den andre siden.',
        words: 'Si: «Vekta er i balanse. Da veier tingen like mye som loddene.» Les hvert lodd: «100, 50, 20. Til sammen 170 gram.» Si alltid enheten: «Eplet veier 170 gram.»',
        watch: 'Sjekk at hvert svar har enheten gram. Har dere en skålvekt i klassen, la elevene veie noe og legge lodd på til den er i balanse; da forstår de hva bildet på arket viser.',
      },
    },
    '2:mass-grams#lengde-og-masse': {
      title: 'Les av skalaen: små steg',
      objective: 'Elevene leser av litermål med skala i steg på 50 ml og skålvekter med lodd, og skriver svaret med riktig enhet.',
      note: {
        mistake: 'På litermålet leser elevene nærmeste trykte tall og overser de små stegene mellom, eller de teller hver strek som 1. Noen skriver gram for væsken i litermålet og milliliter for vekta.',
        words: 'Si: «Se på to trykte tall ved siden av hverandre. Hvor mange steg er det mellom dem? Hva er da ett steg verdt?» Om enheten: «Væske i et litermål måler vi i milliliter. På vekta er det gram.»',
        watch: 'Spør før eleven leser av: «Hva er ett lite steg verdt?» Det spørsmålet er hele ferdigheten. Sjekk at riktig enhet står ved hvert svar.',
      },
    },

    // ── Figurer, romfigurer og symmetri ─────────────────────────────────────
    '2:2d-attributes': {
      title: 'Sorter figurer etter sider',
      objective: 'Elevene teller sidene til plane figurer og trekker strek fra hver figur til antallet sider den har.',
      note: {
        mistake: 'Elevene kjenner de pene figurene og blir usikre på en skjev en: en femkant som ikke ser ut som en vanlig femkant, er «ikke en figur». I en figur med et hakk glemmer de sidene inne i hakket.',
        words: 'Si: «En figur får navnet sitt etter hvor mange sider den har, ikke etter hvordan den ser ut.» Si navnene: «3 sider, trekant. 4 sider, firkant. 5 sider, femkant. 6 sider, sekskant.» La elevene sette et merke på hver side mens de teller.',
        watch: 'Sjekk figurene med hakk eller med én veldig kort side; det er de som telles feil. Spør hva en skjev figur med fire sider heter, og lytt etter «firkant».',
      },
    },
    '2:solids-in-real-life#figurer-romfigurer-symmetri': {
      title: 'Romfigurer rundt oss',
      objective: 'Elevene trekker strek fra kule, kube, sylinder, kjegle, prisme og pyramide til en ting med samme form.',
      note: {
        mistake: 'Elevene parer etter størrelse eller farge, eller etter ett kjennetegn: alt som er spisst, er en kjegle, så pyramide og kjegle blandes. Noen kaller en ball en sirkel og en eske en firkant, fordi de bruker navnet på flaten.',
        words: 'Gi hver romfigur en ting: «En boks er en sylinder. En ball er en kule. En kremmerhushatt er en kjegle.» Spør hva som skiller to: «Kjeglen har en rund bunn og en krum side. Pyramiden har en bunn med rette kanter og trekanter på sidene.»',
        watch: 'Gå på romfigurjakt i klasserommet og la elevene si navnet høyt. Sjekk kjegle og pyramide, og kube og prisme; det er de parene som blandes.',
      },
    },
    '2:3d-faces-edges-vertices': {
      title: 'Flater, kanter og hjørner',
      objective: 'Elevene teller de plane flatene, kantene og hjørnene til romfigurer og skriver antallet.',
      note: {
        mistake: 'Elevene teller bare det de ser på tegningen: tre flater på en kube. Rundt figuren mister de oversikten og teller en kant to ganger, og de sier «side» både om flater og kanter.',
        words: 'Bruk tre ord og hold dem fra hverandre: «En flate er en flat overflate. En kant er der to flater møtes. Et hjørne er der kantene møtes.» På en ekte eske: «Ta på en flate. Før fingeren langs en kant. Pek på et hjørne.» Om en sylinder: «Er denne delen flat eller krum? Bare de plane delene er flater.»',
        watch: 'Gi hvert par en ekte romfigur og klistremerker til å merke det som er telt. Spør om det som er skjult på tegningen: «Hva med baksiden? Og bunnen?»',
      },
    },
    '2:symmetry-line': {
      title: 'Er det en speillinje?',
      objective: 'Elevene avgjør om en stiplet linje er en symmetrilinje og setter ring rundt bildet som er likt på begge sider.',
      note: {
        mistake: 'Elevene tror at enhver linje som deler en figur i to like store deler, er en speillinje. Den skrå linja gjennom et rektangel lager to like store halvdeler som ikke passer oppå hverandre når du bretter, og elevene velger haken.',
        words: 'Si: «En speillinje er en brettelinje. Brett langs den: legger de to sidene seg nøyaktig oppå hverandre?» Klipp ut et langt rektangel og brett det fra hjørne til hjørne for å vise en linje som deler i to like deler uten å være speillinje.',
        watch: 'Bruk bretteprøven med papir på de første oppgavene. Lytt til svarene på skrå linjer. Brett også et kvadrat fra hjørne til hjørne, så ikke «skrå linjer er aldri speillinjer» blir regelen.',
      },
    },
    '2:symmetry-complete#figurer-romfigurer-symmetri': {
      title: 'Fullfør symmetribildet',
      objective: 'Elevene fargelegger rutene på den andre siden av speillinja, slik at halvferdige bilder i rutenett blir symmetriske.',
      note: {
        mistake: 'Elevene kopierer halvdelen slik den er og flytter den over linja i stedet for å speile den: en rute to ruter fra linja blir farget to ruter fra den ytterste kanten. Andre teller rutene fra kanten av arket i stedet for fra speillinja.',
        words: 'Si: «Tell rutene BORT fra linja. To ruter unna på denne siden, to ruter unna på den andre siden.» Arbeid rad for rad. Sjekk med et lite speil på linja: «Viser speilet det du har farget?»',
        watch: 'Se på rutene lengst fra linja; en flyttet kopi legger dem inntil linja. Gi et speil til den som har et forskjøvet bilde, og la eleven selv finne forskjellen.',
      },
    },
    '2:tangram-orientation': {
      title: 'Tangram: hvilken figur står som skyggen?',
      objective: 'Elevene sammenligner tangramfigurer med en skygge og setter ring rundt figuren som står akkurat som skyggen, verken snudd eller speilvendt.',
      note: {
        mistake: 'Elevene velger den første figuren som er laget av de samme bitene. En figur som er snudd eller speilvendt, ser «lik» ut for dem, fordi en snudd figur alltid har vært den samme figuren.',
        words: 'Si: «En figur som er snudd, er fortsatt samme figur. Her spør vi om mer: den må STÅ akkurat som skyggen.» Spør: «Hvilken vei peker spissen i skyggen? Til venstre eller høyre? Opp eller ned?» La elevene følge omrisset av skyggen med fingeren og så omrisset av hvert valg.',
        watch: 'Spør hva som er annerledes med en figur eleven ikke valgte: «Den er speilvendt» eller «Den er snudd». Å sette ord på forskjellen er ferdigheten; riktig ring alene kan være flaks.',
      },
    },

    // ── Tellestreker og diagram ─────────────────────────────────────────────
    '2:bar-graphs': {
      title: 'Fra tellestrek til diagram',
      objective: 'Elevene leser en tabell med tellestreker og fargelegger søyler, bruker et søylediagram til å svare på spørsmål, og lager et diagram over hva 8 klassekamerater liker best.',
      note: {
        mistake: 'Elevene leser en bunt med fem tellestreker som 4 eller 6 og fargelegger søylen feil høyde. Ved «hvor mange flere» svarer de med høyden på den høyeste søylen; ved «til sammen» leser de én søyle og stopper.',
        words: 'Si: «Tell buntene med femmere først, så de løse strekene. Skriv tallet, og fargelegg så.» Om spørsmålene: «Hvilke to søyler spør oppgaven om? Sett en finger på hver.» Og: «Hvor mange flere betyr forskjellen: trekk fra.»',
        watch: 'La elevene skrive ned de to tallene de bruker før de svarer. Da ser du om en feil kommer fra avlesningen eller fra regningen. I klasseundersøkelsen: sjekk at det blir åtte streker til sammen.',
      },
    },
    '2:line-plots': {
      title: 'Les punktdiagrammet',
      objective: 'Elevene teller kryssene over hvert tall i et punktdiagram og skriver hvor mange det er.',
      note: {
        mistake: 'Elevene blander de to slags tall: tallet under en stabel (det som ble målt) og antallet kryss (hvor mange ganger). Spurt «hvor mange er 5 lange» svarer de «5».',
        words: 'Si: «Tallene på linja forteller HVA vi målte. Kryssene forteller HVOR MANGE ganger.» Spør: «Hvor mange blyanter var 5 enheter lange? Tell kryssene over 5.» Deretter: «Hvilken lengde kom flest ganger?»',
        watch: 'Still ett spørsmål hver vei: «Hvor mange kryss står over 7?» og «Hvilket tall har 3 kryss?» Den som klarer begge, forstår diagrammet.',
      },
    },
    '2:line-plots#tellestreker-og-diagram': {
      title: 'Mål og lag et diagram',
      objective: 'Elevene bruker en tabell med lengdene til ti blyanter, skriver tallene som mangler under tallinja, tegner et kryss for hver blyant og svarer på spørsmål.',
      note: {
        mistake: 'Elevene tegner ett kryss for hver lengde i stedet for ett for hver blyant, så to blyanter med samme lengde får bare ett kryss. Andre setter kryssene ved siden av hverandre i stedet for oppå hverandre, eller de glemmer tall som mangler på linja.',
        words: 'Si: «Hver blyant får sitt eget kryss. Kryss av i tabellen når du har tegnet det.» Spør: «Hvor mange kryss skal det være til sammen?» (Ti.) «Hvilken lengde har flest blyanter?»',
        watch: 'Tell kryssene sammen med eleven: er det ti? La så klassen måle sine egne blyanter og lage et diagram på tavla; å lage diagrammet av egne målinger er den andre halvdelen av ferdigheten.',
      },
    },
    '2:scaled-pictograph': {
      title: 'Hvert bilde teller dobbelt',
      objective: 'Elevene leser et bildediagram der hvert bilde står for 2 og skriver det riktige antallet for hver rad.',
      note: {
        mistake: 'Elevene teller bildene og skriver det tallet, fordi ett bilde alltid har betydd én ting. Forklaringen om at hvert bilde er 2, blir ikke lest.',
        words: 'Si: «Les forklaringen først. Hvert bilde står for 2.» Tell en rad med toere og ta på hvert bilde: «2, 4, 6, 8.» Spør: «Viser en rad 5 bilder, hvor mange ting er det? Hvordan vet du det?»',
        watch: 'Se på den første raden eleven fyller ut: et tall som er lik antallet bilder, betyr at forklaringen er hoppet over. Toer-telling her er et første steg mot ganging; si det gjerne høyt («4 toere er 8»).',
      },
    },

    // ── Partall, oddetall og halvparten ─────────────────────────────────────
    '2:odd-even': {
      title: 'Partall og oddetall',
      objective: 'Elevene setter ring rundt prikker to og to, skriver tallet som to like deler med 0 eller 1 til overs, og avgjør ut fra enersifferet om tall til 100 er partall eller oddetall.',
      note: {
        mistake: 'Elevene ser på feil siffer: 34 blir kalt oddetall på grunn av 3-tallet. De kobler ikke partall til «to like store deler», så regelen om enerplassen blir et triks uten grunn.',
        words: 'Si: «Partall kan deles i to like deler uten noe til overs: 8 er 4 + 4. Oddetall har én til overs: 9 er 4 + 4 + 1.» Om store tall: «Se bare på eneren. Tierne kan alltid deles likt.» Spør: «Er 30 et partall? Hvorfor?»',
        watch: 'Test med 34, 43, 50 og 71. Den som ser på tieren, skal få se at hver tier kan deles i 5 og 5, så bare enerne avgjør.',
      },
    },
    '2:odd-even#partall-oddetall-halvparten': {
      title: 'Oddetalljakt',
      objective: 'Elevene setter ring rundt hvert oddetall i en samling tall ved å se på det siste sifferet.',
      note: {
        mistake: 'Elevene ser på det første sifferet, eller de setter ring rundt tall med mange oddetallssifre, som 35 og 53, uten å se hvilket siffer som står sist. Noen ringer inn partallene fordi de har jobbet med dem før.',
        words: 'Si: «Bare det siste sifferet avgjør. Ender tallet på 1, 3, 5, 7 eller 9, er det et oddetall.» Spør: «Hvorfor spiller tieren ingen rolle?» Les de ringede tallene høyt sammen og klapp ett klapp for hvert oddetall.',
        watch: 'Se på tall som 50, 70 og 90: tar eleven dem med fordi 5, 7 og 9 er oddetall? Spør om grunnen til hver ring; den som sier «det ender på 3», har regelen.',
      },
    },
    '1:odd-even-pairs#partall-oddetall-halvparten': {
      title: 'Partall og oddetall: hvilket hus?',
      objective: 'Elevene skriver hvert tall i huset der det hører hjemme, partall eller oddetall, og ser på tallene som viser parene sine.',
      note: {
        mistake: 'Elevene avgjør etter hvordan tallet ser ut («11 er partall fordi det har to enere») og hopper over parene. Noen setter alle tall over 10 i samme hus.',
        words: 'Spør: «Kan to venner dele dem likt? Er det én til overs?» Si: «Partall kan deles likt. Oddetall har én til overs.» Knytt det til doblingene: «8 er 4 og 4. Alle partall er en dobling.»',
        watch: 'Se på de tre tallene som viser parene sine: bruker eleven bildet til å sjekke? Merk deg hvem som begynner å se regelen om enerplassen selv: tall som ender på 0, 2, 4, 6 eller 8, er partall.',
      },
    },
    '2:equal-shares-shapes': {
      title: 'Halvparten og like deler',
      objective: 'Elevene fargelegger halvparten av figurer og setter ring rundt figurene som er delt i like store deler.',
      note: {
        mistake: 'Elevene kaller enhver figur som er delt i to biter, for halvdeler, også når den ene er større. De tror like deler må se like ut, så et kvadrat delt fra hjørne til hjørne og et kvadrat delt rett over kan ikke begge vise halvdeler.',
        words: 'Spør: «Er delene LIKE store? Ville det vært rettferdig å dele slik?» Si: «To like store deler er halvdeler.» Klipp ut delene og legg den ene oppå den andre, og snu den om det trengs. Ikke sjekk ved å brette: et rektangel delt fra hjørne til hjørne har to like halvdeler som ikke kan brettes oppå hverandre.',
        watch: 'Se hva elevene gjør med figurer som er delt i ulike store deler. Den som fargelegger den ene av to ulike biter og kaller det halvparten, teller biter og sammenligner ikke størrelser.',
      },
    },
  },
};

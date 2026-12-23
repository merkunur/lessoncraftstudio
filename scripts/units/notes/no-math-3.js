'use strict';
/**
 * Lærerveiledning, norsk (bokmål), matematikk 3. trinn (Daily Teaching System). Skrevet ut fra det de norske
 * arbeidsarkene i hver økt TRYKKER (out/units/author-no-math-b.md), for norsk småtrinn etter LK20: tallområdet til 1000,
 * oppstilling med minnetall og veksling, gangetabellen med · og deling med :, 24-timersklokka. Ingen oversettelse av de
 * engelske notatene.
 */
module.exports = {
  loc: 'no',
  points: {
    // ── Tallene til 1000: plassverdi ────────────────────────────────────────
    '2:add-sub-within-100-practice#tallene-til-1000': {
      title: 'Repetisjon: pluss og minus til 100',
      objective: 'Elevene legger sammen og trekker fra tosifrede tall innenfor 100 i en mattelabyrint, skriver det nye tallet ved hvert skilt og finner veien som ender på kranens tall.',
      note: {
        mistake: 'Elevene glemmer den nye tieren når enerne blir mer enn 9: 28 + 15 blir 33. I labyrinten følger én feil med hele veien, og når de ikke ender på kranens tall, prøver de en ny vei i stedet for å lete etter feilen.',
        words: 'Si: «Skriv tallet etter hvert skilt. Da kan du finne feilen.» Spør: «Blir enerne til en ny tier?» Si: «28 + 15: 30, og 13 til, 43.» Fortell elevene at dette er starten på den daglige hoderegningen i 3. trinn.',
        watch: 'Se om eleven skriver mellomtallene. Den som bare har sluttsvaret, kan ikke sjekke seg selv. Noter hvem som fortsatt teller én og én over tieren; de trenger tierovergangen i den daglige hoderegningen.',
      },
    },
    '2:bundle-ten-ones#tallene-til-1000': {
      title: 'Ti tiere blir én hundrer',
      objective: 'Elevene teller klosser der det er flere enn ni av samme sort, veksler ti enere til en tier og ti tiere til en hundrer, og skriver tallet.',
      note: {
        mistake: 'Elevene skriver antallet av hver sort etter hverandre: 2 hundrere, 13 tiere og 4 enere blir 2134. Andre veksler enerne, men glemmer at tierne også kan bli en ny hundrer.',
        words: 'Si: «Ti enere blir én tier. Ti tiere blir én hundrer.» Spør: «Er det ti eller flere av en sort? Da må du veksle.» Tell sammen: «13 tiere er 10 tiere og 3 tiere. De ti tierne blir én hundrer til.»',
        watch: 'Se etter svar med fire sifre; de viser et glemt bytte. La eleven gjøre byttet med ekte klosser eller tegning, ti staver mot én hundrerplate, før tallet skrives.',
      },
    },
    '2:read-build-3-digit': {
      title: 'Hundrere, tiere og enere',
      objective: 'Elevene teller hundrerplater, tierstaver og enerkuber, skriver det tresifrede tallet de viser og fyller inn en plassverditabell.',
      note: {
        mistake: 'Elevene skriver antallet de ser og hopper over en tom plass: to hundrerplater og seks kuber blir 26. Når tallet blir lest høyt, skriver de det de hører, og «to hundre og seks» blir 2006 eller 20006.',
        words: 'Tell plass for plass: «100, 200 … 210, 220 … 221, 222.» Si: «Hver plass trenger et siffer. Ingen tiere? Skriv null for å holde plassen.» Spør: «Hva er 2-tallet verdt i 206? Og nullen? Og 6-tallet?»',
        watch: 'Sjekk først alle tall med null på tierplassen eller enerplassen. Den som skriver 26 for to plater og seks kuber, skal ha plassverditabellen ved siden av hvert tall en stund.',
      },
    },
    '2:expanded-form-digit-value': {
      title: 'Sifferets verdi',
      objective: 'Elevene velger den utvidede formen som passer til klossene, som 300 + 40 + 5, og sier hva et understreket siffer er verdt i et tresifret tall.',
      note: {
        mistake: 'Elevene sier at et understreket 4-tall er verdt «4» uansett hvor det står. For 345 velger de 300 + 4 + 5 og behandler tierne som enere.',
        words: 'Spør: «Hvilken plass står sifferet på? Tierplassen, så det er 4 tiere. Hva er 4 tiere verdt?» (40.) Si tallet i deler: «345 er 300 og 40 og 5.» Skriv det begge veier og les det begge veier.',
        watch: 'Spør etter verdien av det samme sifferet på to plasser, som i 44 eller 404. Den som svarer «fire» begge ganger, sier navnet på sifferet, ikke verdien.',
      },
    },
    '2:expanded-form-digit-value#tallene-til-1000': {
      title: 'Del opp og sett sammen tall, også med null',
      objective: 'Elevene setter sammen tall av hundrere, tiere og enere og deler opp tresifrede tall, også tall med null som 407 og 650.',
      note: {
        mistake: 'Når en plass er tom, skriver elevene 400 + 0 + 7 riktig, men setter sammen 400 + 7 til 47 eller 4007. Står delene i en annen rekkefølge, som 7 + 400, skriver de 7400.',
        words: 'Si: «Hvor mange hundrere? Tiere? Enere? Ingen tiere betyr null på tierplassen.» Spør: «Er 400 og 7 et tall over eller under hundre?» Bruk plassverditabellen når delene står i blandet rekkefølge.',
        watch: 'Sjekk oppgavene med null og oppgavene der delene står i en uvant rekkefølge. Den som leser tallet høyt etterpå («fire hundre og sju») og hører at det stemmer, sjekker seg selv.',
      },
    },
    '2:compare-order-3-digit': {
      title: 'Sammenlign og ordne tresifrede tall',
      objective: 'Elevene sammenligner to tresifrede tall med tegnene <, > og =, og nummererer fire tall fra minst til størst.',
      note: {
        mistake: 'Elevene avgjør etter det største sifferet de ser («199 er større enn 201 på grunn av nierne»). Når hundrerne er like, hopper de rett til enerne og glemmer tierne. Tegnet snus ofte selv om de vet hvilket tall som er størst.',
        words: 'Si: «Start til venstre. Sammenlign hundrerne. Like? Så tierne. Like? Så enerne.» Les den ferdige linja høyt: «402 er større enn 398.» Om tegnet: «Den åpne siden vender mot det største tallet.» Ved rekkefølgen: «Finn det minste og skriv 1. Så det minste av dem som er igjen.»',
        watch: 'Bruk par som 398 og 402 for å se hvem som sammenligner plass for plass fra venstre. Ved rekkefølgen ser du etter elever som bare sammenligner naboer og aldri sjekker hele raden.',
      },
    },
    '2:hundred-more-less': {
      title: '100 mer, 100 mindre',
      objective: 'Elevene skriver tallet som er 100 mindre og tallet som er 100 mer enn et tresifret tall.',
      note: {
        mistake: 'Elevene endrer tieren eller eneren, eller de teller oppover med tiere og gir opp. Hundre mindre enn et tall rett over 100, som 105, gir ingen hundrer igjen, og de vet ikke hva de skal skrive.',
        words: 'Spør: «Hundre mer. Hvilket siffer endrer seg? Hvilke to står stille?» Si: «Bare hundrersifferet endrer seg. 347, 447.» Tell med hundrere fra et vilkårlig tall: «26, 126, 226, 326.» Sammenlign med ti mer: «347, 357. Hvilket siffer endret seg nå?»',
        watch: 'Se hvem som svarer med én gang ved å endre ett siffer, og hvem som fortsatt teller. Gi et tall over 900 og snakk om hva som kommer etter 9 hundrere.',
      },
    },

    // ── Addisjon og subtraksjon til 1000 ────────────────────────────────────
    '2:subtract-with-blocks': {
      title: 'Trekk fra og veksle en tier',
      objective: 'Elevene avgjør om det er nok enere til å trekke fra, veksler en tier til ti enere når det trengs, og skriver det som er igjen.',
      note: {
        mistake: 'Når det ikke er nok enere, trekker elevene det minste sifferet fra det største på hver plass (52 − 17 blir 45), eller de sier at det ikke går. De tegner ti nye prikker, men glemmer å stryke over tierstreken de vekslet.',
        words: 'Si: «Jeg skal ta bort 7 enere og har bare 2. Veksle én tier til ti enere. Nå har jeg 12 enere.» Spør: «Hvor mange tiere er igjen etter vekslingen?» La elevene krysse ja eller nei høyt: «Er det nok enere?»',
        watch: 'Sjekk oppgavene der det andre tallet har flere enere enn det første. Den som skriver forskjellen mellom sifrene, skal veksle en ekte tierstav til ti enerkuber noen ganger til.',
      },
    },
    '2:column-method#addisjon-og-subtraksjon-til-1000': {
      title: 'Tresifrede tall i oppstilling',
      objective: 'Elevene regner tresifrede pluss- og minusstykker i oppstilling uten minnetall og veksling, én plass om gangen, og begynner med enerne.',
      note: {
        mistake: 'Elevene setter et tresifret tall under et tosifret skjevt, så hundrere havner under tiere. Noen begynner med hundrerne, og i minusstykkene blander de hvilket tall som står øverst.',
        words: 'Si: «Enere under enere, tiere under tiere, hundrere under hundrere. Begynn med enerne.» Les hver kolonne med plassnavnet: «Tre tiere pluss fire tiere er sju tiere.» Spør: «Hvor mye blir det omtrent?»',
        watch: 'Be eleven peke på hver kolonne og si navnet på plassen. Sammenlign svaret med et overslag i hundrere. Arkene har ikke tierovergang; det kommer i neste økt.',
      },
    },
    '3:column-regrouping': {
      title: 'Tresifret addisjon med tierovergang',
      objective: 'Elevene legger sammen tresifrede tall i oppstilling med sum opp til 999, én plass om gangen, og skriver minnetallet når en plass blir ti eller mer.',
      note: {
        mistake: 'Elevene skriver hele summen av en kolonne under streken, så 8 + 7 blir 15 under enerne. Andre skriver minnetallet, men glemmer å legge det til, eller de legger det til to ganger.',
        words: 'Si hvert steg: «8 og 7 er 15 enere. Det er 1 tier og 5 enere. Skriv 5, og skriv minnetallet over tierne.» Spør: «Hva betyr det lille ett-tallet?» Svaret skal være «én tier», ikke «én».',
        watch: 'Be eleven forklare minnetallet. Er det «bare et ett-tall», gå tilbake til klossene og gjør byttet. La eleven gjøre et overslag før regningen: «Omtrent hvor mye skal det bli?»',
      },
    },
    '2:column-method#addisjon-og-subtraksjon-til-1000-2': {
      title: 'Subtraksjon med veksling til 1000',
      objective: 'Elevene trekker fra tresifrede tall i oppstilling med én veksling, én plass om gangen.',
      note: {
        mistake: 'Elevene trekker det minste sifferet fra det største i hver kolonne, uansett hvilket som står øverst: 352 − 127 blir 235. Andre veksler en tier til ti enere, men glemmer å gjøre tierne én mindre.',
        words: 'Si: «2 enere minus 7 enere? Ikke nok. Veksle én tier til ti enere: nå er det 12 enere, og tierne blir én mindre.» Stryk over og skriv det nye tallet over: «5 tiere blir 4 tiere.»',
        watch: 'Sjekk at eleven alltid trekker det nederste fra det øverste. Be eleven legge svaret til tallet som ble trukket fra: kommer eleven tilbake til det første tallet? Det er den raskeste kontrollen.',
      },
    },
    '3:column-regrouping#addisjon-og-subtraksjon-til-1000': {
      title: 'Subtraksjon med veksling over null',
      objective: 'Elevene trekker fra tresifrede tall der det er null på tierplassen, som 402 − 178, ved å veksle en hundrer til ti tiere og en tier til ti enere.',
      note: {
        mistake: 'Elevene vet ikke hvor de ti enerne skal komme fra når det står null på tierplassen. Noen veksler rett fra hundrerne til enerne og glemmer tierne, så 402 − 178 blir 324 eller 334.',
        words: 'Si: «Ingen tiere å veksle. Gå til hundrerne: veksle én hundrer til ti tiere. Veksle så én av tierne til ti enere.» Skriv det over tallet: «402 blir 3 hundrere, 9 tiere og 12 enere.»',
        watch: 'La eleven vise vekslingen med hundrerplate, staver og kuber én gang før arket. Kontroller med pluss: legg svaret til det som ble trukket fra, og sjekk at det blir starttallet.',
      },
    },
    '2:column-method#addisjon-og-subtraksjon-til-1000-3': {
      title: 'Legg sammen tre og fire tall',
      objective: 'Elevene legger sammen tre og fire tosifrede tall i oppstilling, finner to enere som blir ti, skriver den nye tieren i den lille ruta og legger så sammen tierne.',
      note: {
        mistake: 'Elevene mister oversikten når det er mange enere og hopper over et tall, eller de skriver hele enersummen under streken. Når enerne blir mer enn 19, skriver de bare én ny tier.',
        words: 'Si: «Finn to enere som blir ti, og stryk dem. Legg så til resten.» Spør: «Hvor mange enere til sammen? Hvor mange tiere er det i 23 enere?» Si: «To tiere går opp i den lille ruta, tre enere blir stående.»',
        watch: 'Be eleven peke på enerne, én for én, og legge sammen. Sjekk oppgavene der enerne blir 20 eller mer; der viser det seg om eleven forstår hva tallet i den lille ruta betyr.',
      },
    },
    '3:column-regrouping#addisjon-og-subtraksjon-til-1000-2': {
      title: 'Tierovergang: blandet øving',
      objective: 'Elevene regner blandede pluss- og minusstykker i oppstilling innenfor 1000 der hver oppgave har minnetall eller veksling.',
      note: {
        mistake: 'Når pluss og minus står om hverandre, legger elevene sammen i et minusstykke eller veksler i et plusstykke. Andre glemmer minnetallet på tierplassen når de også må veksle på hundrerplassen.',
        words: 'Si: «Se på tegnet før du begynner.» Spør ved hver plass: «Blir det ti eller mer? Da skriver du minnetall. Er det for lite å ta fra? Da veksler du.» Ta ett stykke av hver sort på tavla og la elevene forklare stegene.',
        watch: 'La elevene ringe rundt regnetegnet før de regner. Se etter feil som går igjen hos samme elev: hører de til pluss eller til minus? Det avgjør hva du øver videre på.',
      },
    },

    // ── Avrunding, overslag og likevekt ─────────────────────────────────────
    '2:round-to-ten': {
      title: 'Avrund til nærmeste tier',
      objective: 'Elevene finner hvilken tier et tall ligger nærmest på tallinja og runder av tosifrede tall til nærmeste tier.',
      note: {
        mistake: 'Elevene runder alltid ned ved å fjerne eneren (47 blir 40), eller de runder 47 til 57. Et tall som ender på 5, ligger midt mellom, og elevene vet ikke hvilken vei de skal gå.',
        words: 'Spør først: «Hvilke to tiere ligger 47 mellom?» (40 og 50.) «Hvilken er den nærmest?» Si: «Eneren avgjør. 0 til 4 runder vi ned, 5 til 9 runder vi opp.» Om 45: «Den står akkurat midt imellom. Vi har avtalt å runde opp, så 45 blir 50.»',
        watch: 'Be eleven si de to tierne før svaret. Den som ikke kan si dem, bruker regelen uten tallinje i hodet; gå tilbake til prikken på linja.',
      },
    },
    '3:rounding': {
      title: 'Avrund til nærmeste hundrer',
      objective: 'Elevene finner hvilken hundrer et tall ligger nærmest på tallinja og runder av tresifrede tall til nærmeste hundrer ved å se på tieren.',
      note: {
        mistake: 'Elevene ser på eneren slik de gjorde med tierne, så 349 blir rundet opp til 400 på grunn av 9-tallet. Andre endrer bare tieren og skriver 350.',
        words: 'Spør: «Hvilke to hundrere ligger 349 mellom? Hvilket tall er midt imellom?» (350.) «Er 349 før eller etter midten?» Si: «Når vi runder til hundrere, er det TIEREN som avgjør. Enerne spiller ingen rolle.»',
        watch: 'Bruk 349 og 351 som prøvetall. Den som runder begge likt, tenker ikke på midtpunktet; sett begge tallene på en linje fra 300 til 400.',
      },
    },
    '3:estimate-by-rounding': {
      title: 'Overslag: rund av og legg sammen',
      objective: 'Elevene runder av to tall til nærmeste tier, legger sammen de avrundede tallene og bruker overslaget til å vurdere om et svar er rimelig.',
      note: {
        mistake: 'Elevene regner ut den nøyaktige summen først og runder av svaret etterpå, og da mister overslaget meningen. Andre runder bare det ene tallet.',
        words: 'Si: «Rund av først, så legg sammen. Et overslag er raskt og omtrent riktig, ikke nøyaktig.» Vis: «48 + 31 er omtrent 50 + 30. Omtrent 80.» Spør: «Noen fikk 109 på 48 + 31. Kan det stemme? Hvordan vet du det uten å regne?»',
        watch: 'Se hvem som skriver den nøyaktige summen i margen før de runder av. Gi klassen et feil svar og la dem avsløre det med et overslag; det er det overslag er til for.',
      },
    },
    '3:balance-equations': {
      title: 'Få det i balanse',
      objective: 'Elevene bruker likhetstegnet som en vekt i balanse og skriver tallet som mangler, slik at begge sider blir like mye, som i 8 + 4 = __ + 5.',
      note: {
        mistake: 'Elevene leser likhetstegnet som «svaret kommer nå». I 8 + 4 = __ + 5 skriver de 12 i ruta, eller 17 fordi de legger sammen alt.',
        words: 'Si: «Likhetstegnet betyr at det er LIKE MYE på begge sider, som på en vekt i balanse.» Regn ut den ene siden først: «8 + 4 er 12. Da må den andre siden også bli 12. Hva pluss 5 blir 12?» Les tegnet som «er like mye som».',
        watch: 'Gi tre raske sant-eller-usant-kort: 7 = 7, 5 + 3 = 3 + 5 og 12 = 8 + 4. Den som sier at de er feil «fordi svaret står på feil side», leser fortsatt tegnet som «svaret kommer nå»; la eleven arbeide med en ekte eller tegnet vekt og mindre tall.',
      },
    },
    '3:parity-of-sums': {
      title: 'Blir summen partall eller oddetall?',
      objective: 'Elevene avgjør uten å regne om summen av to tall blir partall eller oddetall ved å se på den understrekede eneren i hvert tall og bruke tabellen.',
      note: {
        mistake: 'Elevene regner ut summen likevel og ser på svaret. Andre gjetter en regel som føles riktig: «oddetall pluss oddetall må bli oddetall.»',
        words: 'Prøv små tall først og samle resultatene: «3 + 5 = 8. Oddetall pluss oddetall … partall!» Spør hvorfor: «Hvert oddetall har én til overs. De to som er til overs, blir et par.» Bygg de tre reglene sammen: partall + partall, oddetall + oddetall, partall + oddetall.',
        watch: 'Be en elev forklare oddetall pluss oddetall med brikker lagt i par. Den som bare kan ramse opp tabellen, glemmer den; den som ser at de to som er til overs blir et par, gjør ikke det.',
      },
    },
    '3:arithmetic-patterns': {
      title: 'Finn regelen i tallmønsteret',
      objective: 'Elevene finner hvor mye et tallmønster øker eller minker med for hvert steg og skriver tallene som mangler.',
      note: {
        mistake: 'Elevene ser på ett tallpar, bestemmer en regel og prøver den ikke på resten av raden. I mønstre som minker, fortsetter de å legge til. To tall som mangler etter hverandre, stopper dem.',
        words: 'Spør: «Hvordan kommer du fra dette tallet til det neste? Er det like stort hopp hver gang? Sjekk på tre par.» La elevene skrive regelen over raden: «+ 25» eller «− 4». Ved to hull: «To hopp tar deg fra 40 til 60. Hvor stort er ett hopp?»',
        watch: 'Se hvem som skriver regelen og prøver den. På arket «Nedover!» minker alle mønstrene; den som legger til der, har sluttet å se på tallene.',
      },
    },

    // ── Multiplikasjon: like grupper og rutenett ────────────────────────────
    '2:equal-groups-times': {
      title: 'Like grupper: fra pluss til ganger',
      objective: 'Elevene teller like store grupper, skriver den gjentatte addisjonen og fullfører gangestykket som hører til, som 4 + 4 + 4 = 12 og 3 · 4 = 12.',
      note: {
        mistake: 'Elevene blander antall grupper og antall i hver gruppe: 3 grupper med 4 blir skrevet 3 + 4 eller 3 + 3 + 3 + 3. Andre teller hvert bilde for seg og ser bort fra ringene rundt gruppene.',
        words: 'Still to spørsmål hver gang: «Hvor mange grupper? Hvor mange i HVER gruppe?» Si: «3 grupper med 4. 4 + 4 + 4. Tre ganger fire.» Les gangetegnet som «grupper med» i starten: «3 · 4 er 3 grupper med 4.»',
        watch: 'Sjekk at addisjonen har like mange ledd som det er grupper. Be eleven tegne «2 grupper med 5» og «5 grupper med 2»: samme antall, to ulike bilder.',
      },
    },
    '2:arrays': {
      title: 'Rader og kolonner',
      objective: 'Elevene teller radene og kolonnene i et rutenett av prikker, fullfører gangestykket og setter ring rundt rutenettet som passer til et gangestykke.',
      note: {
        mistake: 'Elevene vet ikke hvilken vei en rad går og hvilken vei en kolonne går. De teller alle prikkene én og én, eller teller hjørneprikken bare én gang langs to kanter og får én for lite: 3 rader og 5 kolonner blir «3 rader og 4 kolonner».',
        words: 'Si: «Rader går bortover, som stolrader i en sal. Kolonner går opp og ned, som søyler.» Spør: «Hvor mange rader? Hvor mange i hver rad?» Deretter: «3 rader med 5: 5 + 5 + 5. 5, 10, 15. 3 · 5 = 15.»',
        watch: 'La eleven føre fingeren langs én rad og ned én kolonne. Snu arket på siden og spør om antallet endret seg; det har det ikke, og det er verdt å si høyt.',
      },
    },
    '2:arrays#multiplikasjon': {
      title: 'Rader og kolonner med kvadrater',
      objective: 'Elevene bruker linjal til å dele et rektangel i kvadrater, skriver hvor mange rader og kolonner det blir, og legger sammen kvadratene rad for rad.',
      note: {
        mistake: 'Elevene tegner linjene på frihånd eller fra feil merke, så kvadratene blir ulike store og vanskelige å telle. Andre trekker bare linjer én vei og teller stripene som kvadrater.',
        words: 'Si: «Legg linjalen fra strek til strek, ikke fra øyemål.» Spør: «Hvor mange rader fikk du? Hvor mange kvadrater i hver rad?» Legg sammen høyt: «6, 12, 18. Tre rader med seks er 18.»',
        watch: 'Se om linjene går nøyaktig fra merke til merke. Den som teller rad for rad og ikke ett og ett kvadrat, er på vei mot ganging; spør om gangestykket som passer.',
      },
    },
    '2:skip-count-3-4': {
      title: 'Tell med treere og firere',
      objective: 'Elevene teller med 3 og med 4 om gangen og skriver tallene som mangler i hver tellerekke.',
      note: {
        mistake: 'Treer- og firertelling har ikke et enkelt mønster på enerplassen, så elevene legger til på fingrene og havner én feil. Én feil følger med resten av raden.',
        words: 'Hvisketell sammen: hvisk «1, 2», si «3» høyt; hvisk «4, 5», si «6». Spør: «Hvor langt er det fra ett tall til det neste? Sjekk hoppet.» Knytt firere til toere: «Firertelling er hvert andre tall når du teller med to.»',
        watch: 'La elevene sjekke hver rad ved å se på hoppene før de leverer. Den som legger til på fingrene hver gang, trenger mange korte runder med muntlig telling, ikke flere ark.',
      },
    },
    '3:mult-equal-groups': {
      title: 'Like grupper og store rutenett',
      objective: 'Elevene leser bilder av like store grupper og store rutenett, fullfører gangestykket og finner hvor mange det er til sammen.',
      note: {
        mistake: 'Elevene teller hvert bilde én og én og bruker aldri gruppene. I gangestykket skriver de totalen der en faktor skal stå.',
        words: 'Si: «6 grupper med 4 er 6 ganger 4.» Finn totalen fra et gangestykke du kan: «5 grupper med 4 er 20, én gruppe til er 24.» Bruk ordene «faktor» om tallene vi ganger og «produkt» om svaret.',
        watch: 'Spør hvordan eleven fant totalen. Å telle én og én gir riktig svar, men ingen framgang; den som sier «fem av dem og én til», bygger gangetabellen.',
      },
    },
    '3:mult-number-line': {
      title: 'Gangehopp på tallinja',
      objective: 'Elevene følger like store hopp fra null på tallinja og skriver tallet de lander på etter hvert hopp.',
      note: {
        mistake: 'Elevene skriver nummeret på hoppet (1, 2, 3) under hver landing i stedet for stedet de lander. Andre starter første hopp på 1, så alle landinger blir én for store.',
        words: 'Si: «Alle hoppene er like store. Start på null. Hopp på 4 lander på 4, 8, 12.» Spør: «Hvor mange hopp? Hvor stort er hvert? Hvor er du etter 5 hopp på 4?» Kall landingstallene «tall i 4-gangen».',
        watch: 'Sjekk at første landing er lik størrelsen på hoppet. Spør etter «3 hopp på 5» og «5 hopp på 3», og la elevene se at begge ender på samme sted.',
      },
    },
    '3:commutative': {
      title: 'Snu det rundt',
      objective: 'Elevene ser at et rutenett som er snudd, viser samme antall, og fullfører begge gangestykkene, som 3 · 7 = 21 og 7 · 3 = 21.',
      note: {
        mistake: 'Elevene teller begge rutenettene på nytt som to ulike oppgaver og legger ikke merke til at svarene er like. Noen tror at 3 · 7 og 7 · 3 er to ulike gangestykker som må læres hver for seg.',
        words: 'Snu et rutenett av papir en kvart omdreining og spør: «La jeg til noen? Tok jeg bort noen? Hvor mange er det nå?» Si: «3 rader med 7 og 7 rader med 3 er like mye. Kan du det ene, kan du det andre.»',
        watch: 'Spør «Hva er 7 · 3?» rett etter at eleven har regnet 3 · 7. Den som begynner å telle igjen, har ikke fått med seg snuingen; snu rutenettet én gang til.',
      },
    },

    // ── Den lille gangetabellen ─────────────────────────────────────────────
    '3:times-tables': {
      title: '2-gangen og 5-gangen',
      objective: 'Elevene regner gangestykkene i 2-gangen og 5-gangen og skriver svaret i ruta.',
      note: {
        mistake: 'Elevene teller med toere eller femmere fra starten for hvert stykke og mister tellingen rundt sjette eller sjuende tall. De blander naboer: 6 · 5 blir 35.',
        words: 'Start fra et stykke eleven kan: «Du kan 5 · 5 = 25. Da er 6 · 5 én femmer til: 30.» I 2-gangen bruker dere doblingene: «7 · 2 er det dobbelte av 7.» Fortell elevene at dette er starten på den daglige gangetabellen.',
        watch: 'Lytt etter hvordan eleven finner svaret: fra hukommelsen, fra et nabostykke eller ved å telle fra starten. Øv noen stykker hver dag; et ark som er løst med telling, bygger ikke hukommelsen.',
      },
    },
    '3:times-tables#gangetabellen': {
      title: '10-gangen',
      objective: 'Elevene regner gangestykkene i 10-gangen og skriver svaret i ruta.',
      note: {
        mistake: 'Elevene lærer regelen «sett på en null» uten å vite hvorfor, og skriver 10 · 10 = 1000 eller 7 · 10 = 700. Andre teller med tiere fra starten hver gang.',
        words: 'Si: «7 · 10 er 7 tiere. Sju tiere er sytti.» Bruk tierstavene: «Hvor mange staver? Hvor mye er det?» Knytt det til 5-gangen: «10-gangen er det dobbelte av 5-gangen.»',
        watch: 'Spør hva 6 · 10 betyr med klosser. Den som sier «seks tierstaver», forstår hvorfor nullen kommer; den som bare sier «en null bak», trenger klossene en gang til.',
      },
    },
    '3:times-tables#gangetabellen-2': {
      title: '3-gangen og 4-gangen',
      objective: 'Elevene regner gangestykkene i 3-gangen og 4-gangen og bruker stykker de kan til å finne dem de ikke kan.',
      note: {
        mistake: 'Elevene teller med treere eller firere fra starten for hvert stykke og havner ett hopp feil. 4-gangen blir regnet som om den ikke hadde noe med 2-gangen å gjøre.',
        words: 'Si: «4-gangen er det dobbelte av 2-gangen. 6 · 2 er 12, så 6 · 4 er 24.» I 3-gangen: «3 · 7 er 2 · 7 og én sjuer til: 14 og 7 er 21.» Bruk byttestykket: «Kan du 3 · 8? Da kan du også 8 · 3.»',
        watch: 'Lytt etter hvilke stykker eleven teller seg fram til. Skriv dem på elevens egen liste over stykker som skal øves i den daglige gangetabellen.',
      },
    },
    '1:doubles-halves#gangetabellen': {
      title: 'Dobling og halvering',
      objective: 'Elevene bruker en doblingsmaskin og en halveringsmaskin, fyller inn tallene som kommer ut og noen av tallene som går inn.',
      note: {
        mistake: 'Elevene dobler når de skal halvere fordi de bare ser på tallet, ikke på maskinen. Når tallet som går inn mangler, bruker de maskinen forover igjen: på halveringsmaskinen med 8 ut skriver de 4 i stedet for 16.',
        words: 'Les maskinen høyt først: «Denne maskinen dobler.» Spør når inngangstallet mangler: «8 kom ut av halveringsmaskinen. Hva gikk inn? Hva er 8 halvparten av?» Si: «Halvering er det motsatte av dobling.»',
        watch: 'Sjekk radene der inngangstallet mangler; de krever at eleven tenker baklengs. Tallene på arket er små for 3. trinn: be eleven doble og halvere større tall muntlig, som 35, 48 og 120.',
      },
    },
    '3:commutative#gangetabellen': {
      title: 'Lure triks i gangetabellen',
      objective: 'Elevene finner 8-gangen ved å doble tre ganger og 9-gangen ved å ta 10-gangen og trekke fra én gruppe, og fyller ut rutene ett steg om gangen.',
      note: {
        mistake: 'Elevene hopper over et steg i kjeden og dobler bare to ganger for 8-gangen. I 9-gangen trekker de fra 1 i stedet for én gruppe: 7 · 9 blir 70 − 1 = 69.',
        words: 'Si: «Ganger åtte er å doble, doble og doble.» Les en kjede høyt: «6, 12, 24, 48. Altså 6 · 8 = 48.» For ni: «7 · 10 er 70. 7 · 9 er én sjuer mindre: 70 − 7 = 63.»',
        watch: 'Se om eleven skriver hvert steg i rutene. Den som trekker fra 1 i 9-gangen, skal tegne 7 grupper med 10 og stryke over én i hver gruppe.',
      },
    },
    '3:times-tables#gangetabellen-3': {
      title: 'Fyll ut gangetabellen',
      objective: 'Elevene fyller ut tomme ruter i gangetabellen ved å gange tallet først i raden med tallet øverst i kolonnen, og regner blandede stykker fra den lille gangetabellen.',
      note: {
        mistake: 'Elevene fyller ruta med summen av de to tallene i stedet for produktet. Andre leser av feil rad eller kolonne og får tallet til naboruta.',
        words: 'Si: «Finn raden med fingeren til venstre og kolonnen med fingeren øverst. Der de møtes, står produktet.» Spør: «Hvilke ruter vet du allerede? Hvilke kan du finne ved å snu stykket?»',
        watch: 'La elevene farge stykkene de kan sikkert. Det som står igjen hvitt, er elevens egen øveliste; som regel er det 6-, 7- og 8-gangen.',
      },
    },
    '3:times-tables#gangetabellen-4': {
      title: 'Del opp et vanskelig gangestykke',
      objective: 'Elevene deler et rutenett med en strek mellom to rader i to deler de kan regne ut, skriver de to produktene og legger dem sammen, som 7 · 8 = 5 · 8 + 2 · 8 = 40 + 16 = 56.',
      note: {
        mistake: 'Elevene setter streken tilfeldig og får deler de ikke kan regne ut. Andre regner begge delene og glemmer å legge dem sammen, eller de deler begge faktorene og ganger delene feil.',
        words: 'Si: «Del der du kan regne lett, gjerne ved femte rad.» Spør: «Hvor mange rader over streken? Under? Hvor mange i hver rad?» Si: «5 · 8 er 40, 2 · 8 er 16. Til sammen 56.»',
        watch: 'Se hvor eleven setter streken. Den som velger fem eller ti rader, har forstått poenget; spør om de også kunne delt et annet sted.',
      },
    },
    '3:input-output': {
      title: 'Tallmaskiner',
      objective: 'Elevene bruker regelen på hver tallmaskin, som + 7, − 4 eller + 9, til å fylle inn tallene som kommer ut og tallet som gikk inn.',
      note: {
        mistake: 'Elevene bruker regelen likt i alle rader. Når tallet som gikk INN mangler, bruker de maskinen forover igjen: på en + 7-maskin med 12 ut skriver de 19, ikke 5. Noen leser en minusregel som pluss.',
        words: 'La elevene lese regelen høyt først: «Denne maskinen legger til 7.» For tallet som gikk inn: «12 kom ut. Maskinen la til 7. Hva gikk inn? Gjør det motsatte: 12 minus 7.» Spør: «Hvordan kan du sjekke? Send tallet ditt gjennom maskinen.»',
        watch: 'Sjekk radene der tallet som gikk inn mangler. La de raske lage en maskin med egen regel til en makker, som skal finne regelen ut fra tallene som går inn og kommer ut.',
      },
    },

    // ── Divisjon: dele likt og lage grupper ─────────────────────────────────
    '2:share-and-group': {
      title: 'Del likt og lag grupper',
      objective: 'Elevene deler en haug likt i kurver og skriver hvor mange hver får, og teller hvor mange like store grupper ringene lager.',
      note: {
        mistake: 'Elevene deler ut noen til hver kurv og stopper med noen igjen i haugen, eller kurvene blir ulike. De blander de to spørsmålene: hvor mange i hver kurv, og hvor mange grupper.',
        words: 'Si: «Én til hver kurv, så én til hver igjen, til haugen er tom. Har alle kurvene like mange?» Still de to spørsmålene hver for seg: «Hvor mange får hver?» og «Hvor mange like store grupper er det?»',
        watch: 'Bruk brikker og begre før arket. Sjekk at ingenting er igjen i haugen, og at alle kurvene har like mange. Lytt etter hvilket av de to spørsmålene eleven svarer på.',
      },
    },
    '3:division-sharing': {
      title: 'Del det opp',
      objective: 'Elevene deler en haug likt i et gitt antall kurver, skriver hvor mange hver kurv får og skriver delestykket, som 12 : 3 = 4.',
      note: {
        mistake: 'Elevene skriver antallet kurver eller størrelsen på haugen som svar. Uten brikker gjetter de hvor mange som skal i hver kurv og sjekker ikke at haugen blir brukt opp.',
        words: 'Si: «12 delt på 3 kurver er et delestykke: 12 : 3.» Del ut: «Én til hver, igjen, igjen, til ingen er igjen. Hver får 4.» Sjekk med ganging: «3 kurver med 4 er 12.» Les tegnet som «delt på».',
        watch: 'Be alle elevene sjekke ett svar med et gangestykke. Den som ser at 3 · 4 = 12 svarer på 12 : 3, har funnet snarveien som gjør deling lett.',
      },
    },
    '3:division-repeated-subtraction': {
      title: 'Hopp ned til null',
      objective: 'Elevene teller hvor mange like store hopp det tar fra et tall tilbake til null på tallinja og skriver delestykket, som 15 : 3 = 5.',
      note: {
        mistake: 'Elevene skriver størrelsen på hoppet som svar, eller teller hvert merke de berører, starttallet også, og får ett for mye. De ser ikke at dette også er deling.',
        words: 'Si: «Start på 15. Hopp tilbake 3 hver gang: 12, 9, 6, 3, 0. Hvor mange hopp? Fem.» Skriv: «15 : 3 = 5. Det går fem treere i 15.» Spør: «Hvor mange treere får plass i 15?»',
        watch: 'La elevene telle hoppene med en finger på hver bue, ikke på merkene. Sett de to betydningene ved siden av hverandre én gang: 15 delt likt på 3, og hvor mange treere det er i 15.',
      },
    },
    '3:mult-div-relationship': {
      title: 'Faktoren som mangler og gangefamilier',
      objective: 'Elevene finner faktoren som mangler ut fra et rutenett og skriver de to gangestykkene og de to delestykkene som hører til det.',
      note: {
        mistake: 'Elevene behandler et delestykke som en helt ny oppgave og bruker ikke gangestykket de nettopp skrev. I gangefamilien skriver de et delestykke som starter med et lite tall, som 4 : 24 = 6.',
        words: 'Si: «Deling spør etter faktoren som mangler. 24 : 4 spør: 4 ganger hva er 24?» Pek på rutenettet: «I en gangefamilie er det totalen vi deler: 24 : 4, ikke 4 : 24.» La elevene lese alle fire stykkene til ett rutenett høyt.',
        watch: 'Still et delestykke og se om eleven tenker på gangestykket. Sjekk rekkefølgen i hvert delestykke: totalen, hele rutenettet, står først. Si «totalen», aldri «det største tallet».',
      },
    },
    '3:muldiv-word-problems': {
      title: 'Regnefortellinger med ganging og deling',
      objective: 'Elevene løser regnefortellinger med like grupper der de finner totalen, fordeler tingene likt i bokser eller ringer inn like store grupper, og skriver svaret.',
      note: {
        mistake: 'Elevene plukker ut de to tallene og ganger hver gang, eller velger regneart ut fra ett ord som «hver». De spør seg ikke hva svaret skal være: en total, hvor mange hver får, eller hvor mange grupper.',
        words: 'Still tre spørsmål om hver fortelling: «Vet vi hvor mange grupper? Vet vi hvor mange i hver gruppe? Vet vi totalen?» Så: «Hvilken av de tre mangler?» La elevene avslutte med en setning: «Hvert barn får 4 klistremerker.»',
        watch: 'Les svarsetningen, ikke bare tallet. Et nakent «4» viser ikke om eleven vet at det er 4 klistremerker hver eller 4 poser. Hvert ark har én slags fortelling, så arket bestemmer for eleven: les én fortelling fra hvert ark høyt i blandet rekkefølge uten bildet, og spør hvilken av de tre som mangler.',
      },
    },

    // ── Regnefortellinger med alle fire regneartene ─────────────────────────
    '3:muldiv-word-problems#regnefortellinger-fire-regnearter': {
      title: 'Gange og dele blandet',
      objective: 'Elevene løser blandede regnefortellinger med ganging og deling, og løser to delefortellinger der den ene deler likt og den andre lager grupper.',
      note: {
        mistake: 'Elevene velger regneart etter hva forrige oppgave var, eller ganger fordi tallene er små. I de to delefortellingene tror de at bare den ene er deling, fordi den andre ikke «deler ut» noe.',
        words: 'Spør før regningen: «Hva vet vi, og hva spør fortellingen om?» Si om de to delefortellingene: «Den ene spør hvor mange hver får. Den andre spør hvor mange grupper det blir. Begge er deling: 20 : 4.»',
        watch: 'Be eleven først fortelle med egne ord hva hver fortelling spør om, og så regne. Den som kan si «hvor mange grupper» og «hvor mange i hver», har skjønt forskjellen; skriv begge setningene på tavla.',
      },
    },
    '3:two-step-word-problems': {
      title: 'To steg: pluss og minus',
      objective: 'Elevene løser regnefortellinger i to steg med pluss og minus og tall til 1000, regner først det første steget og så det andre, og skriver tallene i rutene.',
      note: {
        mistake: 'Elevene regner bare det første steget og skriver det som svar, eller bruker to av de tre tallene. Noen legger sammen alle tallene i fortellingen.',
        words: 'Spør: «Hva skjer først? Hva skjer etterpå?» Si: «Svaret på første steg er starttallet i andre steg.» La elevene stryke under hvert tall i teksten når de har brukt det.',
        watch: 'Sjekk at alle tallene er brukt. Be eleven gjøre et overslag med hundrere før regningen; svar som er langt unna overslaget, viser en feil i et av stegene.',
      },
    },
    '3:two-step-word-problems#regnefortellinger-fire-regnearter': {
      title: 'To steg: gange og dele',
      objective: 'Elevene løser regnefortellinger i to steg der det ene steget er ganging eller deling, regner steg for steg og skriver tallene i rutene.',
      note: {
        mistake: 'Elevene bruker samme regneart i begge steg, eller de gjør stegene i feil rekkefølge, for eksempel deler før de har funnet totalen. Noen ganger de to største tallene uten å lese fortellingen.',
        words: 'Spør: «Hva må du vite før du kan svare på spørsmålet? Hvilket steg gir deg det?» Si: «Først finner vi hvor mange det er til sammen, så deler vi.» La elevene skrive ett regnestykke for hvert steg.',
        watch: 'Se på rekkefølgen av stegene i rutene. Den som har riktige stykker i feil rekkefølge, trenger å fortelle historien høyt; den som har feil regneart, trenger spørsmålene om grupper og totaler fra den første timen i emnet.',
      },
    },

    // ── Klokka og tid ───────────────────────────────────────────────────────
    '3:time-to-minute': {
      title: 'Klokka på minuttet',
      objective: 'Elevene leser av en analog klokke på minuttet og setter ring rundt det digitale klokkeslettet som passer.',
      note: {
        mistake: 'Elevene leser til nærmeste fem minutter og stopper, så 4.23 blir 4.20 eller 4.25. Andre teller hver liten strek fra 12 og mister tellingen rundt klokka.',
        words: 'Si: «Gå til tallet rett før minuttviseren og tell med femmere dit: 5, 10, 15, 20. Tell så de små strekene én og én: 21, 22, 23.» Spør: «Har timeviseren passert 4? Litt eller mye?» Si klokkeslettet på norsk også: «4.23 er sju på halv fem.»',
        watch: 'Lytt når eleven teller: femmere først, så enere. Sjekk klokkeslett i siste kvarter av timen, der timeviseren er nær neste tall.',
      },
    },
    '3:time-12-24': {
      title: '12-timersklokka og 24-timersklokka',
      objective: 'Elevene gjør om mellom klokkeslett på 12-timersklokka med «om morgenen», «om ettermiddagen» eller «om kvelden» og det samme klokkeslettet på 24-timersklokka, og setter ring rundt det som er riktig.',
      note: {
        mistake: 'Elevene legger til 12 også på morgentider, eller de fjerner bare det første sifferet, så 15.00 blir 5.00. Klokka 12 midt på dagen og midnatt blandes.',
        words: 'Si: «Etter klokka 12 midt på dagen fortsetter 24-timersklokka å telle: 13, 14, 15.» Gi regelen begge veier: «Om ettermiddagen og kvelden legger vi til 12. Er timen mer enn 12, trekker vi fra 12.» Spør: «Er 08.00 morgen eller kveld? Hvordan vet du det?»',
        watch: 'Sjekk tidene rett etter klokka 12, som 12.30, som er det samme på begge klokkene, og midnatt, 00.00. Vis en busstabell eller timeplanen på skolen; i Norge bruker vi 24-timersklokka nesten overalt der tid er skrevet.',
      },
    },
    '1:time-set-hands#klokka-og-tid': {
      title: 'Tegn viserne: blandede klokkeslett',
      objective: 'Elevene leser digitale klokkeslett med hele, halve og kvarte timer og tegner timeviseren og minuttviseren på klokka.',
      note: {
        mistake: 'Elevene tegner viserne like lange, så ingen kan lese klokka. Ved halv og kvart på setter de timeviseren rett på tallet, ikke på riktig sted mellom to tall; ved 4.30 peker den korte viseren på 4.',
        words: 'Si: «Tegn den lange viseren først: til 12 for hel time, til 6 for halv, til 3 for kvart over og til 9 for kvart på. Så den korte.» For 4.30: «Halv fem: den korte viseren står midt mellom 4 og 5.»',
        watch: 'Se på lengden og på hvor timeviseren står. Arkene repeterer hele, halve og kvarte timer fra 2. trinn før dere leser klokka på minuttet; den som tegner sikkert, kan tegne klokkeslett hvert femte minutt, som 7.35, på tomme klokker.',
      },
    },
    '2:calendar#klokka-og-tid': {
      title: 'Kalenderen: datoer og antall dager',
      objective: 'Elevene bruker en månedskalender til å finne datoer, ukedager og antall dager mellom to datoer, og leser nedover kolonnene for ukedagene.',
      note: {
        mistake: 'Elevene skriver et antall dager der spørsmålet ber om en dato, og omvendt. Ved antall dager teller de startdagen med og får én for mye. For ukedager leser de bortover raden i stedet for opp i kolonnen.',
        words: 'Spør først: «Skal svaret være en dato eller et antall dager?» Si: «Ikke tell dagen du starter på. Tell hoppene.» Om ukedager: «Gå rett opp kolonnen. Én uke senere er ruta rett under.»',
        watch: 'Sjekk svar på «hvor mange dager» som er én for mye. Bruk klassens egen kalender: «Hvor mange dager er det til vinterferien? Hvilken ukedag er den 1. i neste måned?»',
      },
    },

    // ── Areal og omkrets ────────────────────────────────────────────────────
    '3:area-model': {
      title: 'Areal: tell rutene',
      objective: 'Elevene finner arealet av et rektangel ved å telle rutene rad for rad og fullfører gangestykket, som 4 · 6 = 24 ruter.',
      note: {
        mistake: 'Elevene teller rutene én og én og teller feil i store rektangler. Andre teller rutene langs to sider og legger dem sammen, og får et tall som ikke har noe med arealet å gjøre.',
        words: 'Si: «Areal er hvor mange ruter som dekker figuren, uten hull og uten overlapp.» Spør: «Hvor mange ruter i én rad? Hvor mange rader? 4 rader med 6 er 24 ruter.» Si enheten: «Arealet er 24 ruter.»',
        watch: 'Spør hvordan eleven talte. Rader ganger kolonner er målet; å telle én og én er starten. Lytt etter ordet «ruter» i svaret.',
      },
    },
    '3:area-model#areal-og-omkrets': {
      title: 'Arealet av rektangelet',
      objective: 'Elevene finner arealet av rektangler uten ruter ved å gange de to sidelengdene og skriver regnestykket og arealet.',
      note: {
        mistake: 'Elevene legger sammen sidelengdene i stedet for å gange dem, fordi det er slik de fant omkretsen. Andre ganger alle fire sidene sammen.',
        words: 'Si: «Lengden forteller hvor mange ruter det er i én rad. Bredden forteller hvor mange rader.» Tegn rutene inn i ett rektangel på tavla: «6 i hver rad, 4 rader, 6 · 4 = 24.» Si arealet med enheten som står på arket.',
        watch: 'Be eleven tegne rutene i ett av rektanglene for å sjekke svaret. Den som får samme tall ved å telle og ved å gange, har forstått hvorfor regelen virker.',
      },
    },
    '3:same-area': {
      title: 'Samme areal, ny form',
      objective: 'Elevene sammenligner rektangler og setter ring rundt det som dekker samme antall ruter som et annet rektangel.',
      note: {
        mistake: 'Elevene velger rektangelet som ser mest likt ut som det første, eller tror at et langt og smalt rektangel må være større enn et kompakt. De avgjør med øynene og teller ikke.',
        words: 'Si: «Ny form, like stor plass. Tell rutene i hvert rektangel.» Spør: «Et 2 ganger 6 og et 3 ganger 4. Hvor mange ruter er det i hvert?» Klipp opp et rektangel på 3 ganger 4 og legg delene sammen på en ny måte: «Ble arealet endret?»',
        watch: 'Se hvem som teller og hvem som går etter utseendet. Be eleven tegne to ulike rektangler med 12 ruter på rutepapir.',
      },
    },
    '3:area-model#areal-og-omkrets-2': {
      title: 'Arealet av en L-formet figur',
      objective: 'Elevene deler en L-formet figur i to rektangler med en rett linje, finner arealet av hver del og legger sammen de to arealene.',
      note: {
        mistake: 'Elevene ganger to av sidelengdene til hele figuren som om den var et rektangel. Andre deler figuren, men bruker feil sidelengde for den ene delen, eller teller ruter i hjørnet to ganger.',
        words: 'Si: «Tegn én rett strek, så du får to rektangler.» Spør for hver del: «Hvor lang? Hvor bred? Hvilket tall på figuren hører til denne delen?» Si: «Arealet av hele figuren er de to delene til sammen.»',
        watch: 'Se hvor eleven deler figuren. Spør om figuren kunne vært delt på en annen måte, og la to elever som delte ulikt, sammenligne svarene: arealet skal bli det samme.',
      },
    },
    '3:perimeter': {
      title: 'Omkrets: gå rundt kanten',
      objective: 'Elevene finner omkretsen av rektangler ved å telle enhetskantene hele veien rundt og skriver omkretsen.',
      note: {
        mistake: 'Elevene teller rutene langs kanten og ikke kantene, så hjørneruta, som har to ytterkanter, telles én gang. Andre teller rutene inni og gir arealet.',
        words: 'Si: «Omkrets er hvor langt det er rundt, som et gjerde.» Før fingeren langs utsiden: «Tell kantene, ikke rutene. Sett et merke der du starter.» For rektangelet: «To lange sider og to korte: 5 + 3 + 5 + 3.»',
        watch: 'Sjekk hjørnene: den som teller ruter, får et tall som er 4 for lite. Spør «Er det gjerdet eller gresset?» for å holde omkrets og areal fra hverandre.',
      },
    },
    '3:same-perimeter': {
      title: 'Samme omkrets, nytt areal',
      objective: 'Elevene sammenligner rektangler og setter ring rundt det som har samme omkrets som et annet, og ser at arealet kan være forskjellig.',
      note: {
        mistake: 'Elevene tror at rektangler med samme omkrets må ha samme areal, eller de sammenligner arealer fordi det var det de gjorde sist. Et langt og smalt rektangel blir sagt å ha det lengste gjerdet.',
        words: 'Si: «Samme gjerde, ny hage.» Lag en løkke av hyssing og dra den ut til ulike rektangler: «Ble hyssingen lengre? Ble plassen inni den samme?» La elevene telle kantene på hvert rektangel og skrive tallene.',
        watch: 'Spør etter begge tallene for to rektangler, omkrets og areal, og la eleven si hvilket som er hvilket. Denne økta finnes for å skille de to ideene fra hverandre.',
      },
    },
    '3:volume-cubes': {
      title: 'Klosstårn: tell kubene',
      objective: 'Elevene teller alle klossene i tårn av kuber, også dem de ikke ser, og skriver hvor mange det er.',
      note: {
        mistake: 'Elevene teller bare klossene de ser på tegningen og glemmer de skjulte bak og under. Andre teller flatene de ser og får et tall som er altfor stort.',
        words: 'Bygg tårnet med klosser først: «Hvor mange ser du herfra? Snu det, og ta det fra hverandre. Tell alle.» Si: «Tell lag for lag. Hvor mange i nederste lag? I det neste?» Spør: «En kloss øverst må stå på noe. Hva er under den?»',
        watch: 'La hver elev bygge ett tårn fra arket og sammenligne tellingen med svaret. Den som teller lag for lag («6 og 6 og 6»), er klar for volum som antall lag ganger klossene i ett lag.',
      },
    },

    // ── Volum, vekt og diagram ──────────────────────────────────────────────
    '2:read-jugs': {
      title: 'Les av litermål',
      objective: 'Elevene leser av skalaen på litermål opp til 1000 ml og opp til 2000 ml og skriver hvor mange milliliter det er i.',
      note: {
        mistake: 'Elevene leser toppen av litermålet eller nærmeste trykte tall, ikke høyden på væsken. Når skalaen går med 100 eller 200, teller de hver strek som 1.',
        words: 'Si: «Sett fingeren på toppen av væsken. Skyv den bort til skalaen.» Spør: «Tallene går 200, 400, 600. Hvilket tall hører til streken midt mellom 200 og 400?» Si enheten: «300 milliliter.» Fortell at 1000 milliliter er 1 liter.',
        watch: 'Bruk et ekte litermål og vann én gang; elevene må få øynene ned i høyde med væsken. På arket sjekker du litermålene der væsken stopper mellom to trykte tall.',
      },
    },
    '2:read-jugs#maling-og-diagram': {
      title: 'Litermål i desiliter',
      objective: 'Elevene leser av skalaen på litermål merket i desiliter og skriver hvor mange desiliter det er i.',
      note: {
        mistake: 'Elevene skriver milliliter av vane fra forrige økt, eller de teller hver strek som én desiliter uten å se hva stegene på skalaen er verdt. Noen vet ikke at 10 desiliter er 1 liter.',
        words: 'Si: «En desiliter er en tidel av en liter. Ti desiliter er én liter.» Vis et desilitermål fra kjøkkenet: «Hvor mange slike går i en literkartong?» Si enheten hver gang: «7 desiliter.»',
        watch: 'Sjekk at svarene står i dl, ikke ml. Fyll en literkartong med et desilitermål sammen med klassen; da får desiliteren en størrelse eleven husker.',
      },
    },
    '2:mass-grams#maling-og-diagram': {
      title: 'Litermål og skålvekt',
      objective: 'Elevene leser av litermål i milliliter og skålvekter med lodd i gram og skriver hvert svar med riktig enhet.',
      note: {
        mistake: 'Elevene teller loddene («tre lodd, altså 3») og legger ikke sammen det som står på dem. På litermålet leser de nærmeste trykte tall og overser de små stegene, eller de skriver gram for væsken.',
        words: 'Si: «Les hvert lodd: 100, 50, 20. Til sammen 170 gram.» Om litermålet: «Se på to trykte tall ved siden av hverandre. Hvor mange steg er det mellom? Hva er ett steg verdt?» Si alltid enheten: «170 gram», «300 milliliter».',
        watch: 'Sjekk at hvert svar har riktig enhet. Spør før eleven leser av: «Hva er ett lite steg verdt?» Det spørsmålet er hele ferdigheten.',
      },
    },
    '3:line-plot-halves': {
      title: 'Mål i halve centimeter',
      objective: 'Elevene måler blyanter med linjal til nærmeste halve centimeter, skriver lengden, tegner et kryss for hver blyant i et punktdiagram og svarer på spørsmål.',
      note: {
        mistake: 'Elevene runder av til hele centimeter og overser halvstreken, eller de leser 6,5 cm som 6 eller 7. I diagrammet setter de krysset ved nærmeste hele tall.',
        words: 'Si: «Mellom to hele centimeter er det en halvstrek. Ligger enden ved den, er lengden for eksempel 6 og en halv centimeter.» Skriv det på tavla som 6,5 cm og les det «seks og en halv». Spør: «Er enden ved en hel strek eller ved en halvstrek?»',
        watch: 'Sjekk hvor blyanten starter på linjalen før eleven leser av enden. Tell kryssene i diagrammet sammen med eleven: er det ett for hver blyant, og står det ved riktig halvstrek?',
      },
    },
    '3:line-plot-halves#maling-og-diagram': {
      title: 'Halvveismerker: punktdiagram',
      objective: 'Elevene teller kryssene over hvert tall og hvert halvveismerke i et punktdiagram og skriver hvor mange det er.',
      note: {
        mistake: 'Elevene hopper over halvveismerkene og leser bare de hele tallene, så kryssene ved 2 og en halv flyttes til 2 eller 3. De blander også tallet under en stabel med antall kryss.',
        words: 'Les linja høyt sammen: «1, en og en halv, 2, to og en halv.» Spør: «Hvor mange ting var to og en halv lange? Tell kryssene over det merket.» Deretter: «Hvor mange var lengre enn 2?»',
        watch: 'Still et spørsmål der svaret står ved et halvveismerke. Den som svarer for nærmeste hele tall, leser ennå ikke halvdelene på linja.',
      },
    },
    '3:scaled-graphs': {
      title: 'Diagram med skala',
      objective: 'Elevene leser søylediagram der skalaen går i steg på 5, og bildediagram der hvert bilde står for 5, og skriver verdien eller antallet for hver søyle og rad.',
      note: {
        mistake: 'Elevene teller rutelinjene eller bildene som enere og ser bort fra skalaen. En søyle som slutter ved en linje uten tall, blir lest som det trykte tallet under.',
        words: 'Spør først: «Hva teller skalaen med? Hva står ett bilde for?» Tell bortover: «5, 10, 15, 20.» For en søyle som stopper ved en linje uten tall: «De trykte tallene på hver side er 10 og 20. Hva er denne linja verdt?»',
        watch: 'La eleven lese forklaringen eller skalaen høyt før første svar. Still ett sammenligningsspørsmål («hvor mange flere») for å se om eleven bruker tallene på skalaen eller teller bilder.',
      },
    },
    '3:scaled-graphs#maling-og-diagram': {
      title: 'Bygg diagrammet',
      objective: 'Elevene bruker en tabell og fargelegger en søyle for hver verdi i et søylediagram med skala.',
      note: {
        mistake: 'Elevene fargelegger én rute for hver enhet i tabellen og ser ikke at skalaen går i steg, så søylene blir for høye eller går ut av diagrammet. Verdier som havner mellom to linjer, rundes av tilfeldig.',
        words: 'Spør før fargeleggingen: «Hva er hver rute verdt?» Si: «Finn tallet på skalaen først, og fargelegg opp til det.» For en verdi mellom to linjer: «Hvor langt opp i ruta må du gå?»',
        watch: 'Be eleven lese av den ferdige søylen og sammenligne med tabellen. Stemmer den? Spør så hva diagrammet viser som tabellen ikke viser like raskt.',
      },
    },

    // ── Vinkler, symmetri og koordinater ────────────────────────────────────
    '3:right-angles': {
      title: 'Rettvinkeljakt',
      objective: 'Elevene finner de rette vinklene i figurer, hjørner som i et kvadrat, og setter ring rundt dem.',
      note: {
        mistake: 'Elevene ser en rett vinkel bare når det ene vinkelbeinet ligger flatt og det andre står rett opp. Et rett hjørne i en skrå figur blir oversett, og en vinkel som er nesten rett, blir godtatt.',
        words: 'Gi hver elev en «hjørnesjekker», hjørnet av et kartotekkort eller et brettet ark: «Legg hjørnet inn i vinkelen. Passer det nøyaktig? Da er det en rett vinkel.» Bruk ordene «mindre enn en rett vinkel» og «større enn en rett vinkel».',
        watch: 'Se hvem som snur kortet eller arket for å prøve en skrå vinkel. Sjekk vinklene som er nesten rette; bare hjørnesjekkeren kan avgjøre dem.',
      },
    },
    '3:classify-quadrilaterals': {
      title: 'Firkanter: er det et rektangel?',
      objective: 'Elevene avgjør om en firkant er et rektangel ved å se på sider og vinkler, vet at et kvadrat også er et rektangel, og trekker strek til riktig boks.',
      note: {
        mistake: 'Elevene sier at et kvadrat ikke er et rektangel fordi «et rektangel har to lange og to korte sider». Et skrått rektangel blir ikke godtatt, og et skjevt parallellogram blir tatt for et rektangel.',
        words: 'Spør: «Hva gjør en figur til et rektangel? Fire sider og fire rette vinkler.» Deretter: «Har et kvadrat fire sider og fire rette vinkler? Da er det et rektangel, et spesielt et.» Sjekk hjørnene med hjørnesjekkeren.',
        watch: 'Spør «Er et kvadrat et rektangel?» og lytt etter begrunnelsen. Den som sier «ja, fordi det har fire rette vinkler», sorterer etter egenskaper, og det er poenget med økta.',
      },
    },
    '3:symmetry': {
      title: 'Hvor mange speillinjer?',
      objective: 'Elevene finner alle symmetrilinjene til en figur og skriver hvor mange det er.',
      note: {
        mistake: 'Elevene finner den loddrette linja og stopper. De glemmer den vannrette og de skrå, eller de teller diagonalene i et langt rektangel, som ikke er speillinjer.',
        words: 'Si: «Prøv alle brettene: opp og ned, bortover, fra hjørne til hjørne.» Bruk utklipte figurer: «Brett den. Passer halvdelene nøyaktig?» Spør: «Et kvadrat har 4 speillinjer. Hvorfor har et rektangel som ikke er et kvadrat, bare 2?»',
        watch: 'Del ut papirfigurer som kan brettes. Sjekk det lange rektangelet: den som skriver 4 for det, har ikke prøvd å brette langs en diagonal.',
      },
    },
    '2:grid-coordinates': {
      title: 'Koordinater i rutenett',
      objective: 'Elevene finner ruter i et rutenett med bokstav og tall, som B2, fargelegger dem så bildet kommer fram, og skriver koden til hver rute i et ferdig fargelagt bilde.',
      note: {
        mistake: 'Elevene bruker bare bokstaven eller bare tallet og fargelegger en hel rad eller feil rute i riktig kolonne. Når de skriver koder, setter de tallet først eller oppgir naboruta.',
        words: 'Si: «Bokstaven først: skyv én finger langs bokstavene til B. Så tallet: skyv en annen finger langs tallene til 2. Der fingrene møtes, er B2.» Deretter: «Si koden før du fargelegger.»',
        watch: 'Bildet sjekker arbeidet: en rute på feil plass synes med en gang. Se hvem som bruker to fingre og hvem som gjetter. Å skrive koden til en rute er vanskeligere enn å finne den; gjør det som nummer to.',
      },
    },
    '2:grid-coordinates#vinkler-symmetri-koordinater': {
      title: 'Koordinater i større rutenett',
      objective: 'Elevene finner ruter med bokstav og tall i rutenett på 6 ganger 6 og 10 ganger 10, fargelegger dem og ser bildet komme fram.',
      note: {
        mistake: 'I det store rutenettet glir fingeren en rad eller kolonne for langt, så ruter havner ved siden av der de skal. Noen fargelegger etter øyemål når bildet begynner å vise seg, og sjekker ikke koden.',
        words: 'Si: «Bruk to fingre også her, eller en linjal langs raden.» Spør: «Hvilken kolonne? Hvilken rad? Si koden før du fargelegger.» Kryss av hver kode i lista når ruta er farget.',
        watch: 'Se på bildet: ruter som stikker ut, viser hvor eleven gled. La de raske lage et eget lite bilde på rutepapir og skrive kodene til en klassekamerat, som så skal tegne bildet.',
      },
    },
  },
};

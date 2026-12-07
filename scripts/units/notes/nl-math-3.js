'use strict';
/**
 * Lerarenaantekeningen, Nederlands, rekenen groep 5 (Daily Teaching System). Geschreven vanuit wat de Nederlandse
 * werkbladen van elke les AFDRUKKEN (out/units/author-nl-math-b.md) en de jaarplanning (YEAR-ADAPT.nl.math.md), voor de
 * Nederlandse klas: cijferend rekenen met onthouden en lenen, de tafels met ×, delen met :, euro's en centen, de
 * 24-uursklok. Geen vertaling van de Engelse aantekeningen.
 */
module.exports = {
  loc: 'nl',
  points: {
    // ── Getallen tot 1000 ───────────────────────────────────────────────────────────────────────────────────────
    '2:bundle-ten-ones#getallen-tot-1000': {
      title: 'Tien tientallen zijn honderd',
      objective: 'De leerlingen tellen MAB waarin meer dan negen blokjes of staven van dezelfde soort liggen, wisselen tien eenheden in voor een tiental en tien tientallen voor een honderdtal, en schrijven het getal tot 1000 op.',
      note: {
        mistake: 'Kinderen schrijven de aantallen per soort naast elkaar op: 3 platen, 12 staven en 4 blokjes wordt 3124. Ze zien niet dat 12 staven samen een honderdtal en 2 tientallen zijn.',
        words: 'Zeg: “Tien eenheden zijn een tiental. Tien tientallen zijn een honderdtal.” Vraag: “Zijn er tien of meer van één soort? Wissel ze dan in.” Laat ze het getal daarna hardop zeggen: “Vier honderdtallen, twee tientallen, vier eenheden: vierhonderdvierentwintig.”',
        watch: 'Kijk naar antwoorden met vier cijfers waar drie horen; daar is een inwisseling vergeten. Laat de inwisseling eerst met echt MAB doen: tien staven op een plaat leggen. Wie het vlot kan, legt hetzelfde getal op twee manieren, met en zonder inwisselen.',
      },
    },
    '2:read-build-3-digit': {
      title: 'Honderdtallen, tientallen en eenheden',
      objective: 'De leerlingen lezen een getal tot 1000 af aan MAB (platen, staven en blokjes), schrijven het getal op en vullen de plaatswaardetabel H T E in.',
      note: {
        mistake: 'Kinderen schrijven alleen de aantallen die ze zien en slaan een lege plaats over: twee platen en zes blokjes wordt 26. Als een getal wordt voorgelezen, schrijven dezelfde kinderen op wat ze horen: tweehonderdzes wordt 2006.',
        words: 'Zeg: “Elke plaats krijgt een cijfer. Zijn er geen staven? Dan schrijf je een 0 bij de tientallen.” Vraag: “Hoeveel honderdtallen? Hoeveel tientallen? Hoeveel eenheden?” Wijs in de tabel H, T en E aan en zeg wat ze betekenen.',
        watch: 'Kijk vooral naar de getallen met een 0 in het midden. Laat het kind bij een twijfelgeval het getal in de tabel zetten en dan pas opschrijven. Wie het vlot kan, legt een voorgelezen getal zoals vierhonderdnegen zelf met MAB.',
      },
    },
    '2:expanded-form-digit-value': {
      title: 'Wat is het cijfer waard?',
      objective: 'De leerlingen kiezen bij MAB de splitsing in honderdtallen, tientallen en eenheden (zoals 300 + 40 + 5) en omcirkelen wat een onderstreept cijfer in een getal tot 1000 waard is.',
      note: {
        mistake: 'Kinderen zeggen dat een onderstreepte 4 altijd “4” waard is, waar hij ook staat. Bij 345 kiezen ze 300 + 4 + 5, alsof het cijfer van de tientallen een eenheid is.',
        words: 'Vraag: “Op welke plaats staat de 4? Bij de tientallen? Dan is hij 4 tientallen waard: 40.” Zeg: “Hetzelfde cijfer is meer of minder waard, afhankelijk van zijn plaats.” Laat ze de splitsing hardop zeggen: “345 is 300 en 40 en 5.”',
        watch: 'Kijk of het kind bij twijfel naar de plaats kijkt. Wie de waarde blijft verwarren, zet het getal in de tabel H T E en legt het met MAB. Wie het vlot kan, noemt een getal waarin de 7 zeventig waard is en een getal waarin hij zevenhonderd waard is.',
      },
    },
    '2:expanded-form-digit-value#getallen-tot-1000': {
      title: 'Getallen splitsen en samenstellen, ook met een nul',
      objective: 'De leerlingen splitsen getallen tot 1000 in honderdtallen, tientallen en eenheden en zetten delen weer samen tot een getal, ook als er een nul in staat (600 + 8 = 608).',
      note: {
        mistake: 'Bij samenstellen zetten kinderen de delen achter elkaar: 600 + 8 wordt 6008 of 68. Bij splitsen schrijven ze bij 507 een “+ 0” of laten ze het tiental weg zonder te weten waarom.',
        words: 'Zeg: “Een getal tot 1000 heeft drie plaatsen. Welke plaats is leeg? Daar komt een 0.” Vraag bij 600 + 8: “Hoeveel honderdtallen? Hoeveel tientallen? Hoeveel eenheden?” Laat ze de delen in de tabel H T E schrijven voordat ze het getal opschrijven.',
        watch: 'Kijk naar de getallen met een nul en naar de delen die niet op volgorde staan (8 + 600). Wie vastloopt, legt de delen met MAB en leest het getal dan af. Wie het vlot kan, schrijft een getal op twee manieren: 350 = 300 + 50 en 350 = 200 + 150.',
      },
    },
    '2:compare-order-3-digit': {
      title: 'Getallen tot 1000 vergelijken en ordenen',
      objective: 'De leerlingen vergelijken twee getallen tot 1000 met <, > of = en zetten vier getallen op volgorde van klein naar groot.',
      note: {
        mistake: 'Kinderen beslissen op het grootste cijfer ergens in het getal: “199 is groter dan 201, want er staan negens in.” Als de honderdtallen gelijk zijn, springen ze naar de eenheden en slaan de tientallen over.',
        words: 'Zeg: “Vergelijk van links naar rechts. Eerst de honderdtallen. Zijn die gelijk? Dan de tientallen. Pas daarna de eenheden.” Lees elk teken als een zin: “458 is kleiner dan 485.”',
        watch: 'Kijk of het kind de plaatsen één voor één vergelijkt. Bij het ordenen: laat het eerst op de honderdtallen sorteren. Wie het vlot kan, noemt een getal dat precies tussen twee getallen in ligt.',
      },
    },
    '2:hundred-more-less': {
      title: '100 meer, 100 minder',
      objective: 'De leerlingen schrijven bij een getal tot 1000 het getal dat 100 minder is en het getal dat 100 meer is.',
      note: {
        mistake: 'Kinderen veranderen het cijfer van de tientallen of de eenheden, of tellen per één verder en geven het op. Bij 100 minder dan een getal net boven de 100, zoals 105, weten ze niet wat ze moeten schrijven als er geen honderdtal overblijft.',
        words: 'Vraag: “100 meer dan 342. Welk cijfer verandert? Welke cijfers blijven staan?” Zeg: “100 meer is één honderdtal meer. De tientallen en eenheden blijven hetzelfde.” Vraag bij 105: “Eén honderdtal minder, hoeveel honderdtallen blijven er over?”',
        watch: 'Kijk naar de getallen onder de 200 en boven de 900. Wie twijfelt, legt het getal met MAB en haalt een plaat weg of legt er een bij. Wie het vlot kan, zegt een rij hardop: “342, 442, 542 …” en terug.',
      },
    },
    '3:compare-4-digit': {
      title: 'Getallen tot 10 000 vergelijken',
      objective: 'De leerlingen vergelijken twee getallen tot 10 000 plaats voor plaats van links af en omcirkelen het teken <, > of =.',
      note: {
        mistake: 'Kinderen vergelijken de eerste cijfers en gokken als die gelijk zijn, of ze laten zich leiden door grote cijfers achteraan: 3099 lijkt groter dan 3100. Een getal met nullen erin lezen ze verkeerd, zoals 4007 als “vierhonderdzeven”.',
        words: 'Zeg: “Begin bij de duizendtallen. Gelijk? Ga naar de honderdtallen. Gelijk? Dan de tientallen.” Vraag: “Welke plaats beslist hier?” Laat lastige getallen hardop lezen: “vierduizend zeven”.',
        watch: 'Kijk of het kind de beslissende plaats kan aanwijzen. Wie de getallen verkeerd leest, zet ze eerst in een tabel D H T E. Wie het vlot kan, maakt zelf een lastig paar voor een buurman.',
      },
    },
    '3:arithmetic-patterns': {
      title: 'Kraak het patroon: vooruit en achteruit',
      objective: 'De leerlingen zoeken in een getallenrij hoeveel de getallen telkens groter of kleiner worden en schrijven de ontbrekende getallen op.',
      note: {
        mistake: 'Kinderen kijken naar één paar getallen, kiezen een regel en controleren die niet bij de rest van de rij. In rijen die kleiner worden, blijven ze optellen. Twee ontbrekende getallen achter elkaar laten ze vastlopen.',
        words: 'Vraag: “Hoeveel komt er telkens bij? Of gaat er telkens af?” Zeg: “Controleer je regel bij elk paar dat je kunt zien.” Laat ze de regel boven de rij schrijven: “+ 25” of “− 30”.',
        watch: 'Kijk of de regel boven de rij staat en of het kind die controleert. Bij twee lege vakjes achter elkaar: laat het de regel twee keer toepassen en dan controleren met het volgende gegeven getal. Wie het vlot kan, maakt een eigen rij voor een buurman.',
      },
    },
    '3:arithmetic-patterns#getallen-tot-1000': {
      title: 'Grote sprongen tellen met 50',
      objective: 'De leerlingen vinden de telregel van een rij tot 1000 die met grote sprongen telt en schrijven elk ontbrekend getal op.',
      note: {
        mistake: 'Kinderen tellen alleen verder als de rij bij een rond getal begint. Begint de rij bij 125 of 375, dan maken ze er sprongen van 100 of van 10 van. Bij het overgaan naar een nieuw honderdtal (350, 400, 450) slaan ze een sprong over.',
        words: 'Vraag: “Hoeveel komt er tussen deze twee getallen bij? Is dat bij elk paar zo?” Zeg: “Twee sprongen van 50 is 100.” Tel samen hardop vanaf een getal dat niet rond is: “125, 175, 225 …”',
        watch: 'Kijk of het kind de regel bij elk gegeven getal controleert. Oefen daarna mondeling ook met sprongen van 25 en van 100: “25, 50, 75, 100” en “300, 400, 500”. Wie het vlot kan, telt met 50 terug vanaf 1000.',
      },
    },

    // ── Afronden en schatten ────────────────────────────────────────────────────────────────────────────────────
    '2:round-to-ten': {
      title: 'Afronden op tientallen',
      objective: 'De leerlingen zoeken op de getallenlijn bij welk tiental een getal het dichtst ligt en ronden getallen af op het tiental, met de regel: eindigt het op 5 of meer, dan rond je naar boven af.',
      note: {
        mistake: 'Kinderen ronden altijd naar beneden af door de eenheden weg te laten (47 wordt 40), of ze ronden 47 af op 57. Bij een getal dat op 5 eindigt, weten ze niet welke kant ze op moeten.',
        words: 'Vraag: “Tussen welke twee tientallen ligt 47? Bij welk tiental ligt het het dichtst?” Zeg: “Kijk naar de eenheden. 5 of meer: naar boven. Minder dan 5: naar beneden.” Zeg bij 45: “Hij ligt precies in het midden. Dan spreken we af: naar boven.”',
        watch: 'Laat het kind eerst de twee tientallen noemen waartussen het getal ligt; pas dan kiest het. Wie het verkeerde tiental kiest, zet het getal op de getallenlijn. Wie het vlot kan, noemt alle getallen die afgerond 50 worden.',
      },
    },
    '3:rounding': {
      title: 'Afronden op honderdtallen',
      objective: 'De leerlingen zoeken op de getallenlijn bij welk honderdtal een getal tot 1000 het dichtst ligt en ronden getallen af op het honderdtal door naar het cijfer van de tientallen te kijken.',
      note: {
        mistake: 'Kinderen kijken naar het cijfer van de eenheden, zoals bij afronden op tientallen, en ronden 349 af op 400 vanwege de 9. Anderen veranderen alleen de tientallen en schrijven 350.',
        words: 'Vraag: “Tussen welke twee honderdtallen ligt 349? Waar ligt het midden?” (Bij 350.) Zeg: “Bij afronden op honderdtallen kijk je naar het cijfer van de tientallen. 5 of meer: naar boven.” Laat het kind dat cijfer onderstrepen.',
        watch: 'Kijk of het kind het cijfer van de tientallen onderstreept. Let op getallen als 349 en 351, en 950 tot 999, die naar 1000 afronden. Wie het vlot kan, legt uit waarom 349 op 300 uitkomt en 351 op 400.',
      },
    },
    '3:rounding#afronden-en-schatten': {
      title: 'Naar boven of naar beneden afronden?',
      objective: 'De leerlingen sorteren getallen tot 1000 in de bak naar boven of naar beneden bij afronden op het tiental, en omcirkelen alle getallen die afgerond 50 worden.',
      note: {
        mistake: 'Kinderen kijken naar de grootte van het hele getal in plaats van naar de eenheden: een groot getal moet wel naar boven. Bij de 50-opdracht omcirkelen ze alles wat met een 4 of een 5 begint, ook 41 en 58.',
        words: 'Zeg: “Kijk alleen naar het laatste cijfer.” Vraag: “Welke twee tientallen liggen eromheen? Welke is het dichtst bij?” Vraag bij de 50-opdracht: “Wat is het kleinste getal dat 50 wordt? En het grootste?” (45 en 54.)',
        watch: 'Laat wie twijfelt de getallen van 40 tot 60 op een getallenlijn zetten en het stuk dat 50 wordt kleuren. Kijk vooral naar 45 en 55. Wie het vlot kan, legt uit waarom 55 niet 50 wordt.',
      },
    },
    '3:rounding#afronden-en-schatten-2': {
      title: 'Afronden op tientallen en honderdtallen',
      objective: 'De leerlingen ronden elk getal tot 1000 twee keer af: op het tiental in het eerste vakje en op het honderdtal in het tweede.',
      note: {
        mistake: 'Kinderen ronden af op het honderdtal vanuit het getal dat ze al op het tiental hadden afgerond: 347 wordt 350 en daarna 400. Anderen gebruiken bij beide vakjes hetzelfde cijfer om te beslissen.',
        words: 'Zeg: “Rond elke keer af vanuit het getal dat er staat, niet vanuit je eerste antwoord.” Vraag: “Naar welk cijfer kijk je voor het tiental? En voor het honderdtal?” Laat ze bij elk vakje dat cijfer aanwijzen.',
        watch: 'Kijk naar getallen als 347 en 349: daar maakt de tussenstap het verschil. Wie dat mist, zet het getal op twee getallenlijnen, een met tientallen en een met honderdtallen. Wie het vlot kan, zoekt een getal dat op het tiental en het honderdtal hetzelfde wordt.',
      },
    },
    '3:estimate-by-rounding': {
      title: 'Eerst afronden, dan schatten',
      objective: 'De leerlingen ronden twee getallen tot 100 af op het tiental, schrijven de afgeronde getallen in de vakjes en tellen die op om de som te schatten.',
      note: {
        mistake: 'Kinderen rekenen eerst de precieze som uit en ronden dan het antwoord af; dan is er niets geschat. Anderen ronden maar één van de twee getallen af.',
        words: 'Zeg: “Schatten is ongeveer uitrekenen, zonder lastig rekenwerk.” Vraag: “Wat wordt 38 afgerond? En 46? Hoeveel is 40 + 50?” Zeg: “Met een schatting controleer je straks of je echte antwoord kan kloppen.”',
        watch: 'Kijk of beide vakjes ingevuld zijn voordat er wordt opgeteld. Laat bij één som ook het precieze antwoord uitrekenen en vraag: “Ligt dat dicht bij je schatting?” Wie het vlot kan, gebruikt een schatting om een fout antwoord van een buurman te vinden.',
      },
    },
    '3:balance-equations': {
      title: 'Maak het in evenwicht',
      objective: 'De leerlingen gebruiken het isgelijkteken als een weegschaal en schrijven het getal op dat beide kanten even zwaar maakt, zoals 8 + 4 = ☐ + 5.',
      note: {
        mistake: 'Kinderen lezen het isgelijkteken als “en het antwoord is”. Bij 8 + 4 = ☐ + 5 schrijven ze 12 in het vakje, of 17 omdat ze alles optellen.',
        words: 'Zeg: “Het isgelijkteken betekent: links is evenveel als rechts.” Vraag: “Hoeveel is de linkerkant? Wat moet er bij 5 om ook op 12 te komen?” Laat ze controleren door beide kanten hardop uit te rekenen.',
        watch: 'Kijk of het kind na het invullen beide kanten controleert. Wie 12 schrijft, rekent met een echte balans of een weegschaal-tekening op het bord. Wie het vlot kan, maakt zelf een evenwichtssom voor een buurman.',
      },
    },
    '3:parity-of-sums': {
      title: 'Even of oneven uitkomst?',
      objective: 'De leerlingen beslissen zonder op te tellen of de som van twee getallen tot 1000 even of oneven is, door naar de onderstreepte eenheden te kijken en de tabel te gebruiken.',
      note: {
        mistake: 'Kinderen tellen toch op en kijken dan naar het antwoord. Of ze verzinnen een regel die goed voelt: “oneven plus oneven is oneven.”',
        words: 'Zeg: “Niet optellen. Kijk alleen naar de eenheden en zoek ze op in de tabel.” Vraag: “Oneven plus oneven: probeer 3 + 5. Is dat even of oneven?” Laat de kinderen de regel in eigen woorden zeggen: “Twee overgebleven eenheden maken samen een paar.”',
        watch: 'Kijk of het kind de tabel gebruikt in plaats van op te tellen. Wie de regel oneven + oneven niet gelooft, legt twee oneven aantallen fiches in paren. Wie het vlot kan, voorspelt een som met drie getallen.',
      },
    },

    // ── Cijferend optellen en aftrekken ─────────────────────────────────────────────────────────────────────────
    '2:column-method': {
      title: 'Onder elkaar optellen tot 100',
      objective: 'De leerlingen tellen getallen tot 100 cijferend onder elkaar op zonder onthouden, kolom voor kolom: eerst de eenheden, dan de tientallen.',
      note: {
        mistake: 'Kinderen zetten de getallen niet netjes onder elkaar, zodat een eenheid onder een tiental komt. Anderen beginnen bij de tientallen, wat hier nog goed gaat maar straks bij onthouden misloopt.',
        words: 'Zeg: “Eenheden onder eenheden, tientallen onder tientallen.” Zeg: “We beginnen altijd rechts, bij de eenheden.” Vraag: “Wat is je schatting? Klopt je antwoord daarmee?”',
        watch: 'Kijk of het kind rechts begint, ook als het niet nodig lijkt; dat is de gewoonte die straks het onthouden mogelijk maakt. Laat elke som eerst even schatten. Wie het vlot kan, legt uit waarom cijferend en hoofdrekenen hier hetzelfde antwoord geven.',
      },
    },
    '2:column-method#cijferend-optellen-aftrekken': {
      title: 'Onder elkaar aftrekken tot 100',
      objective: 'De leerlingen trekken getallen tot 100 cijferend onder elkaar af zonder lenen, kolom voor kolom: eerst de eenheden, dan de tientallen.',
      note: {
        mistake: 'Kinderen trekken per kolom het kleinste cijfer van het grootste af, ook als het bovenste cijfer kleiner is; op dit blad komt dat nog niet voor, maar de gewoonte ontstaat hier. Anderen schrijven het bovenste getal onderaan.',
        words: 'Zeg: “Het bovenste getal is waar je mee begint. Het onderste gaat eraf.” Vraag in elke kolom: “Heb ik bovenaan genoeg om dit eraf te halen?” Laat ze de som daarna controleren met een optelsom.',
        watch: 'Laat de kinderen de vraag “heb ik genoeg?” bij elke kolom stellen, ook nu het antwoord steeds ja is; straks bij lenen is die vraag de sleutel. Kijk wie controleert met optellen. Wie het vlot kan, rekent dezelfde som ook uit het hoofd.',
      },
    },
    '2:column-method#cijferend-optellen-aftrekken-2': {
      title: 'Drie en vier getallen onder elkaar',
      objective: 'De leerlingen tellen drie of vier getallen tot 100 cijferend onder elkaar op: ze tellen eerst de eenheden op, zoeken twee cijfers die samen tien zijn, schrijven het nieuwe tiental in het kleine vakje en tellen dan de tientallen op.',
      note: {
        mistake: 'Kinderen tellen de eenheden goed op maar schrijven het hele getal onder de eenheden (23 onder de kolom). Anderen schrijven het nieuwe tiental in het vakje en tellen het daarna niet mee bij de tientallen.',
        words: 'Zeg: “Zoek eerst twee cijfers die samen 10 zijn. Dat rekent makkelijker.” Vraag: “Hoeveel eenheden zijn het samen? Hoeveel tientallen zitten daarin?” Zeg: “Het tiental onthoud je: zet het in het kleine vakje boven de tientallen en tel het straks mee.”',
        watch: 'Dit blad onthoudt al; voor sommige kinderen is dat de eerste keer, dus doe één som samen op het bord. Kijk of het kleine vakje gevuld is en of het meegeteld wordt. Wie het vlot kan, maakt een eigen kolom met vier getallen.',
      },
    },
    '3:column-regrouping': {
      title: 'Optellen met onthouden',
      objective: 'De leerlingen tellen getallen cijferend onder elkaar op en onthouden een tiental als de eenheden samen 10 of meer zijn, met uitkomsten tot ongeveer 160.',
      note: {
        mistake: 'Kinderen schrijven de som van de eenheden helemaal onder de streep: 27 + 15 wordt 312. Of ze zetten het tiental bovenaan en vergeten het mee te tellen, of ze tellen het twee keer.',
        words: 'Zeg: “7 + 5 = 12. Dat is 1 tiental en 2 eenheden. De 2 schrijf je onder de eenheden, het tiental onthoud je boven de tientallen.” Vraag bij de tientallen: “Heb je het onthouden tiental meegeteld?”',
        watch: 'Kijk naar antwoorden die veel te groot zijn; daar staat een tweecijferige som onder één kolom. Laat wie twijfelt de som met MAB leggen en de inwisseling met de hand doen. Wie het vlot kan, schat eerst en controleert daarmee.',
      },
    },
    '3:column-regrouping#cijferend-optellen-aftrekken': {
      title: 'Optellen met onthouden tot 1000',
      objective: 'De leerlingen tellen getallen tot 1000 cijferend onder elkaar op en onthouden een tiental of een honderdtal als dat nodig is.',
      note: {
        mistake: 'Kinderen onthouden bij de eenheden goed, maar vergeten dat ook de tientallen samen 10 of meer kunnen zijn. Ze schrijven dan 13 onder de tientallen en krijgen een getal met vier cijfers.',
        words: 'Zeg: “Bij elke kolom stel je dezelfde vraag: is het 10 of meer? Dan onthoud je er één bij de volgende kolom.” Vraag: “Wat onthoud je bij de tientallen: een tiental of een honderdtal?”',
        watch: 'Kijk naar sommen waarin twee keer onthouden moet worden. Een antwoord met vier cijfers boven 1000 laat een gemiste inwisseling zien. Wie het vlot kan, legt uit waarom tien tientallen een honderdtal zijn.',
      },
    },
    '2:column-method#cijferend-optellen-aftrekken-3': {
      title: 'Onder elkaar rekenen tot 1000',
      objective: 'De leerlingen tellen getallen tot 1000 cijferend onder elkaar op en trekken ze af zonder onthouden of lenen, kolom voor kolom: eerst de eenheden, dan de tientallen en dan de honderdtallen.',
      note: {
        mistake: 'Kinderen zien niet of het een plus- of een minsom is en rekenen alles als optellen. Bij getallen met een verschillend aantal cijfers zetten ze ze links tegen elkaar in plaats van rechts.',
        words: 'Zeg: “Kijk eerst naar het teken. Plus of min?” Zeg: “Zet de getallen rechts tegen elkaar: eenheden onder eenheden.” Vraag: “Begin je bij de eenheden?”',
        watch: 'Laat de kinderen het teken omcirkelen voor ze beginnen. Kijk of de kolommen netjes recht staan; ruitjespapier helpt. Wie het vlot kan, controleert een minsom met een plussom.',
      },
    },
    '3:column-regrouping#cijferend-optellen-aftrekken-2': {
      title: 'Aftrekken met lenen',
      objective: 'De leerlingen trekken getallen cijferend onder elkaar af en lenen een tiental als het bovenste cijfer van de eenheden te klein is.',
      note: {
        mistake: 'Kinderen trekken het kleine cijfer van het grote af, ook als het grote onderaan staat: 52 − 17 wordt 45. Anderen lenen wel, maar maken het cijfer van de tientallen niet één kleiner.',
        words: 'Vraag in de kolom van de eenheden: “Heb ik bovenaan genoeg om 7 eraf te halen?” Zeg: “Nee? Dan leen ik een tiental. De 5 tientallen worden er 4, en de 2 eenheden worden er 12.” Laat ze de 5 doorstrepen en er 4 boven zetten.',
        watch: 'Kijk of het doorgestreepte cijfer er echt staat. Wie het kleine van het grote blijft aftrekken, legt de som met MAB en wisselt een staaf in voor tien blokjes. Wie het vlot kan, controleert met een optelsom.',
      },
    },
    '2:column-method#cijferend-optellen-aftrekken-4': {
      title: 'Aftrekken met lenen tot 1000',
      objective: 'De leerlingen trekken twee getallen tot 1000 cijferend onder elkaar af en lenen één keer, bij de eenheden of bij de tientallen.',
      note: {
        mistake: 'Kinderen lenen altijd bij de eenheden, ook als de eenheden genoeg zijn en de tientallen te weinig. Na het lenen vergeten ze het cijfer waar ze van leenden één kleiner te maken.',
        words: 'Zeg: “Stel bij elke kolom de vraag opnieuw: heb ik genoeg?” Vraag: “Bij welke kolom moet je lenen? Van welke kolom leen je?” Zeg: “Je leent altijd van de kolom links ernaast.”',
        watch: 'Kijk of het kind per kolom beslist. Elk antwoord op dit blad heeft drie cijfers; een antwoord met twee cijfers wijst op een fout. Wie het vlot kan, schat eerst door af te ronden op honderdtallen.',
      },
    },
    '3:column-regrouping#cijferend-optellen-aftrekken-3': {
      title: 'Lenen over de nul',
      objective: 'De leerlingen trekken getallen tot 1000 cijferend af waarbij het bovenste getal een nul bij de tientallen heeft, zoals 402 − 178, en lenen via het honderdtal.',
      note: {
        mistake: 'Kinderen willen een tiental lenen maar er staat een 0; ze lenen dan direct van de honderdtallen en geven de eenheden 10 erbij zonder de tientallen te veranderen. Anderen schrijven bij de tientallen gewoon 0 − 7 = 7.',
        words: 'Zeg: “Er zijn geen tientallen om te lenen. Dan wissel je eerst een honderdtal in voor tien tientallen.” Vraag: “Hoeveel honderdtallen blijven er over? Hoeveel tientallen heb je nu? Leen er nu één voor de eenheden.” Laat het met MAB zien: een plaat wordt tien staven, één staaf wordt tien blokjes.',
        watch: 'Kijk of boven de tientallen een 9 staat na het lenen. Dit is de lastigste som van de reeks; doe er een paar samen en laat het uitleggen. Wie het vlot kan, bedenkt een andere manier: 402 − 178 is ook 400 − 178 + 2.',
      },
    },
    '3:column-regrouping#cijferend-optellen-aftrekken-4': {
      title: 'Onthouden en lenen door elkaar',
      objective: 'De leerlingen maken een mix van plus- en minsommen tot 1000 cijferend en beslissen per kolom of ze moeten onthouden of lenen.',
      note: {
        mistake: 'Kinderen nemen de stap van de vorige som mee: na een plussom gaan ze bij een minsom ook onthouden. Anderen kijken niet naar het teken en rekenen alles als optellen.',
        words: 'Zeg: “Omcirkel eerst het teken.” Vraag: “Plus: is een kolom 10 of meer? Min: heb ik bovenaan genoeg?” Laat ze de som schatten en het antwoord met de schatting vergelijken.',
        watch: 'Gebruik dit blad als peiling aan het eind van de reeks. Noteer per kind welke soort som nog misgaat: onthouden, lenen of lenen over de nul. Wie alles goed heeft, mag de sommen van een buurman nakijken.',
      },
    },

    // ── De tafels van vermenigvuldiging ─────────────────────────────────────────────────────────────────────────
    '3:mult-equal-groups': {
      title: 'Keersommen in roosters en hoeveelheden',
      objective: 'De leerlingen tellen gelijke groepjes en grote roosters, maken de keersom af en schrijven op hoeveel het er in totaal zijn.',
      note: {
        mistake: 'Kinderen tellen elk plaatje per één en gebruiken de groepjes niet. In de keersom zetten ze het totaal op de plek van een van de getallen.',
        words: 'Vraag: “Hoeveel groepjes? Hoeveel in elk groepje?” Zeg: “4 groepjes van 6 is 4 keer 6.” Vraag bij een rooster: “Hoeveel rijen? Hoeveel in een rij?”',
        watch: 'Kijk wie per rij telt en wie per plaatje. Wie per plaatje telt, omcirkelt eerst elke rij. Deze les herhaalt groep 4; noteer wie de tafels van 2, 3, 4, 5 en 10 nog niet vlot kent.',
      },
    },
    '3:times-tables#de-tafels': {
      title: 'Tafels oefenen',
      objective: 'De leerlingen rekenen een mix van tafelsommen van 2 tot en met 10 uit hun hoofd uit; deze les start de dagelijkse tafelroutine van groep 5.',
      note: {
        mistake: 'Kinderen tellen bij elke som de tafel opnieuw vanaf het begin op en raken rond de zesde of zevende sprong de tel kwijt. Ze verwisselen buren: 6 × 5 wordt 35.',
        words: 'Vraag: “Welke sommen weet je gewoon? Welke kun je slim uitrekenen met een som die je al kent?” Zeg: “6 × 5: denk aan 5 × 5 = 25, en dan nog één vijf erbij.” Gebruik de wisselsom: “6 × 3 is ook 3 × 6.”',
        watch: 'Noteer per kind welke tafels nog niet vlot gaan; dat is de lijst voor de dagelijkse routine. Zet geen tijd op het blad. Wie alles vlot kent, oefent de tafelsommen met het vakje vooraan.',
      },
    },
    '3:times-tables#de-tafels-2': {
      title: 'De tafel van 6',
      objective: 'De leerlingen rekenen de sommen van de tafel van 6 uit hun hoofd uit en schrijven het antwoord in het vakje.',
      note: {
        mistake: 'Kinderen tellen met zes vanaf 0 en komen bij 7 × 6 en 8 × 6 uit op een getal ernaast, zoals 44 of 48. Ze gebruiken niet wat ze al weten uit de tafel van 5.',
        words: 'Zeg: “6 keer is 5 keer en nog één keer. 7 × 6 = 7 × 5 + 7 = 35 + 7 = 42.” Vraag: “Welke som van de tafel van 3 helpt je? 6 is het dubbele van 3.” Zeg de tafel samen op, ook door elkaar.',
        watch: 'Kijk welke steunsom een kind gebruikt. Noteer de sommen die nog niet vlot gaan. Wie het vlot kan, ziet dat alle antwoorden even zijn en legt uit waarom.',
      },
    },
    '3:times-tables#de-tafels-3': {
      title: 'De tafel van 7',
      objective: 'De leerlingen rekenen de sommen van de tafel van 7 uit hun hoofd uit en schrijven het antwoord in het vakje.',
      note: {
        mistake: 'De tafel van 7 voelt als nieuw, maar de meeste sommen kennen de kinderen al als wisselsom. Ze tellen toch met zeven en komen bij 6 × 7 en 8 × 7 een zeven ernaast uit.',
        words: 'Zeg: “Je kent al heel veel van deze tafel. 7 × 5? Dat is 5 × 7.” Vraag: “Welke sommen van de tafel van 7 zijn echt nieuw?” (Bijna alleen 7 × 7.) Zeg: “7 keer is 5 keer en nog 2 keer.”',
        watch: 'Laat de kinderen de sommen die ze al kennen afvinken; zo blijven er maar een paar over. Noteer welke sommen nog niet vlot gaan. Wie het vlot kan, bedenkt een ezelsbruggetje voor 7 × 8.',
      },
    },
    '3:times-tables#de-tafels-4': {
      title: 'Slimme tafeltrucs voor 6 en 7',
      objective: 'De leerlingen bouwen de tafels van 6 en 7 op uit de tafel van 5: ze vullen de vakjes van elke regel één voor één in, zoals 7 × 6 = 7 × 5 + 7 en 7 × 7 = 7 × 5 + 7 × 2.',
      note: {
        mistake: 'Kinderen vullen meteen het eindantwoord in en slaan de tussenvakjes over. Anderen tellen bij de tafel van 6 het verkeerde getal bij: 8 × 6 = 40 + 6 in plaats van 40 + 8.',
        words: 'Zeg: “6 keer is 5 keer en dan nog één groep erbij.” Vraag: “Hoe groot is die ene groep bij 8 × 6? Acht.” Zeg bij de tafel van 7: “5 keer en nog 2 keer.” Laat ze elke regel hardop voorlezen.',
        watch: 'Kijk of de tussenvakjes kloppen; daar zie je of het kind de truc begrijpt. Wie het getal verwart, legt 8 × 6 als rooster van 8 rijen en trekt een streep na de vijfde kolom. Wie het vlot kan, gebruikt de truc zonder blad.',
      },
    },
    '3:times-tables#de-tafels-5': {
      title: 'De tafel van 8',
      objective: 'De leerlingen rekenen de sommen van de tafel van 8 uit hun hoofd uit en schrijven het antwoord in het vakje.',
      note: {
        mistake: 'Kinderen tellen met acht en raken de tel kwijt na 40. Ze verwisselen 6 × 8 en 7 × 8: 48 en 56.',
        words: 'Zeg: “De tafel van 8 is het dubbele van de tafel van 4. 7 × 4 = 28, dus 7 × 8 = 56.” Vraag: “Welke sommen van deze tafel ken je al uit andere tafels?” Zeg: “Je kunt ook verdubbelen, verdubbelen, verdubbelen: 7, 14, 28, 56.”',
        watch: 'Kijk welke aanpak een kind kiest. Noteer de sommen die nog niet vlot gaan, vooral 6 × 8, 7 × 8 en 8 × 8. Wie het vlot kan, ziet dat de antwoorden met een eenheid eindigen die steeds 2 kleiner wordt.',
      },
    },
    '3:times-tables#de-tafels-6': {
      title: 'De tafel van 9',
      objective: 'De leerlingen rekenen de sommen van de tafel van 9 uit hun hoofd uit en schrijven het antwoord in het vakje.',
      note: {
        mistake: 'Kinderen tellen met negen en komen een tiental te hoog of te laag uit. Ze verwisselen 7 × 9 = 63 met 36.',
        words: 'Zeg: “9 keer is 10 keer en dan één keer eraf. 7 × 9 = 70 − 7 = 63.” Vraag: “Tel de cijfers van het antwoord op. Wat zie je?” (Steeds 9.) Laat de kinderen de truc met de tien vingers zien.',
        watch: 'Kijk of het kind de tien-keer-truc gebruikt. Wie 36 schrijft voor 63, controleert met de truc: 70 − 7. Wie het vlot kan, legt uit waarom de cijfers samen steeds 9 zijn.',
      },
    },
    '3:times-tables#de-tafels-7': {
      title: 'Vul de tafelkaart in',
      objective: 'De leerlingen vullen de lege vakjes van de tafelkaart in door het getal aan het begin van de rij te vermenigvuldigen met het getal boven de kolom.',
      note: {
        mistake: 'Kinderen tellen op in plaats van te vermenigvuldigen: ze doen het getal van de rij plus het getal van de kolom. Anderen raken van rij of kolom af en schrijven het antwoord in het hokje ernaast.',
        words: 'Zeg: “Volg de rij met één vinger en de kolom met de andere. Waar ze elkaar raken, schrijf je de keersom.” Vraag: “Welke vakjes zijn hetzelfde aan beide kanten van de schuine lijn?” Zeg: “Dat zijn de wisselsommen.”',
        watch: 'Kijk of het kind patronen gebruikt: rijen die met steeds hetzelfde getal groeien, de wisselsommen. Noteer de lege vakjes die het nog niet weet; dat zijn de sommen voor de dagelijkse routine. Wie het vlot kan, zoekt in de kaart alle antwoorden die op 0 eindigen.',
      },
    },
    '3:times-tables#de-tafels-8': {
      title: 'Splits een moeilijke keersom',
      objective: 'De leerlingen verdelen een rooster met een streep tussen twee rijen in twee stukken die ze makkelijk kunnen uitrekenen, schrijven de twee uitkomsten op en tellen ze op, zoals 7 × 8 = 5 × 8 + 2 × 8.',
      note: {
        mistake: 'Kinderen trekken de streep zomaar, zodat ze twee lastige stukken krijgen, of ze trekken de streep door de vakjes heen. Bij het optellen vergeten ze een van de twee uitkomsten.',
        words: 'Vraag: “Welke tafel ken je goed? De tafel van 5? Trek de streep dan na de vijfde rij.” Zeg: “7 × 8 is 5 × 8 en 2 × 8. 40 en 16 is 56.” Laat ze de twee stukken in verschillende kleuren kleuren.',
        watch: 'Kijk waar het kind de streep trekt; na de vijfde rij is de handigste plek. Wie twee stukken optelt maar het rooster niet meer klopt, telt de rijen in beide stukken samen na. Wie het vlot kan, splitst dezelfde som op een tweede manier.',
      },
    },
    '3:times-tables#de-tafels-9': {
      title: 'Keer tientallen: 4 × 30',
      objective: 'De leerlingen rekenen eerst de tafelsom uit, schrijven op hoeveel tientallen het zijn en schrijven dan het antwoord op, zoals 4 × 3 = 12, dus 4 × 30 = 12 tientallen = 120.',
      note: {
        mistake: 'Kinderen plakken een nul achter elk getal: 4 × 30 wordt 400 of 1200. Anderen schrijven het aantal tientallen (12) als eindantwoord.',
        words: 'Zeg: “4 × 30 is 4 keer 3 tientallen. Dat zijn 12 tientallen.” Vraag: “Hoeveel is 12 tientallen? Leg ze maar met staven.” Zeg niet “je plakt er een nul achter”, maar “het zijn tientallen”.',
        watch: 'Kijk naar het middelste vakje: daar zie je of het kind in tientallen denkt. Wie 1200 schrijft, legt de som met tienstaven. Wie het vlot kan, rekent 6 × 40 en 8 × 50 uit het hoofd.',
      },
    },
    '3:input-output': {
      title: 'Getalmachines',
      objective: 'De leerlingen passen de regel van een getalmachine (zoals + 7, − 4 of × 5) toe op elk getal en vullen de ontbrekende getallen in, ook als het getal dat erin ging ontbreekt.',
      note: {
        mistake: 'Kinderen passen de regel in elke rij dezelfde kant op toe. Als het getal dat erin ging ontbreekt, rekenen ze toch vooruit: bij een machine + 7 met 12 eruit schrijven ze 19 in plaats van 5. Sommigen lezen een min-regel als plus.',
        words: 'Zeg: “Wat erin gaat, krijgt de regel. Wat eruit komt, is de uitkomst.” Vraag bij een leeg begin-vakje: “Welk getal ging erin, als er 12 uitkwam bij + 7?” Zeg: “Dan reken je terug: 12 − 7.”',
        watch: 'Kijk vooral naar de rijen met een leeg begin-vakje. Laat het kind zijn antwoord controleren door het getal opnieuw door de machine te sturen. Wie het vlot kan, maakt een machine met een geheime regel voor een buurman.',
      },
    },

    // ── Delen en delen met rest ─────────────────────────────────────────────────────────────────────────────────
    '3:division-repeated-subtraction': {
      title: 'Delen: terugspringen naar nul',
      objective: 'De leerlingen springen met gelijke sprongen terug van een getal naar 0 op de getallenlijn en schrijven op hoeveel sprongen het zijn, als deelsom: 24 : 6 = 4.',
      note: {
        mistake: 'Kinderen schrijven de grootte van de sprong als antwoord, of ze tellen elk streepje dat ze raken, het begingetal ook, en komen er één te veel uit. Ze zien niet dat dit ook delen is.',
        words: 'Zeg: “Hoe vaak past 6 in 24? Spring met 6 terug tot je bij 0 bent.” Vraag: “Hoeveel sprongen heb je gemaakt?” Lees de deelsom samen: “24 gedeeld door 6 is 4.”',
        watch: 'Kijk of het kind de sprongen telt en niet de streepjes. Laat bij elk antwoord de keersom zeggen: “4 × 6 = 24.” Wie het vlot kan, rekent het zonder lijn met de tafel.',
      },
    },
    '3:mult-div-relationship': {
      title: 'De ontbrekende factor en keerfamilies',
      objective: 'De leerlingen vinden bij een rooster de ontbrekende factor en schrijven de twee keersommen en de twee deelsommen die bij het rooster horen.',
      note: {
        mistake: 'Kinderen behandelen de deelsom als een nieuwe som en gebruiken de keersom die ze net schreven niet. In een keerfamilie schrijven ze een deelsom die met een klein getal begint, zoals 4 : 24 = 6.',
        words: 'Zeg: “Een deelsom begint altijd met het grootste getal, het totaal.” Vraag: “Welke keersom ken je al? Hoe helpt die bij de deelsom?” Laat ze bij het rooster zeggen: “4 rijen van 6 is 24. 24 verdeeld over 4 rijen is 6.”',
        watch: 'Kijk of elke deelsom met het totaal begint. Wie dat mist, dekt in het rooster de rijen af en vraagt: “Hoeveel in één rij?” Wie het vlot kan, maakt de familie bij een getal dat je opgeeft, zoals 36.',
      },
    },
    '3:mult-div-relationship#delen': {
      title: 'Rekenhuisjes: keer en delen',
      objective: 'De leerlingen gebruiken de drie getallen op het dak van een rekenhuisje om de twee keersommen en de twee deelsommen af te maken.',
      note: {
        mistake: 'Net als bij plus en min in groep 3 zetten kinderen de getallen in willekeurige volgorde: 6 : 42 = 7. Anderen schrijven twee keer dezelfde deelsom.',
        words: 'Vraag: “Welk getal op het dak is de uitkomst van de keersom? Dat getal staat vooraan in elke deelsom.” Zeg: “Twee keersommen, twee deelsommen. Net als bij het rekenhuisje van plus en min.”',
        watch: 'Kijk of de vier sommen echt verschillend zijn. Herinner aan het rekenhuisje van groep 3 en 4; veel kinderen zien het verband dan zelf. Wie het vlot kan, maakt een eigen huisje met een getal uit de tafel van 8.',
      },
    },
    '3:division-remainder': {
      title: 'Delen met rest',
      objective: 'De leerlingen omcirkelen in een stapel groepjes van het tweede getal, of verdelen de stapel één voor één over de vakken, en schrijven op hoeveel groepjes of hoeveel per vak er zijn en hoeveel er overblijft.',
      note: {
        mistake: 'Kinderen laten te veel over: op het groepjesblad evenveel als een groepje of meer, op het verdeelblad evenveel als het aantal vakken of meer, terwijl er nog een groepje of een rondje bij kon. Anderen laten de rest weg en schrijven alleen het aantal groepjes.',
        words: 'Zeg: “Kun je nog een heel groepje maken? Dan moet je dat doen.” Vraag: “Wat is er over? Kun je dat nog eerlijk verdelen?” Lees samen: “17 gedeeld door 5 is 3, rest 2.”',
        watch: 'Kijk naar de rest: is die kleiner dan het getal waardoor je deelt? Wie het met fiches doet, ziet dat sneller. Wie het vlot kan, noemt de keersom erbij: “3 × 5 = 15, en 2 erbij is 17.”',
      },
    },
    '3:division-remainder#delen': {
      title: 'Gaat het op? Deelsommen met en zonder rest',
      objective: 'De leerlingen maken rijen deelsommen met rest, schrijven het antwoord en de rest, en beslissen bij een mix of de deelsom precies opgaat (rest 0) of niet.',
      note: {
        mistake: 'Kinderen kiezen het grootste tafelgetal dat ze kennen in plaats van het grootste dat nog past, en krijgen een rest die groter is dan de deler. Bij “gaat het op?” denken ze dat een rest altijd moet, en schrijven niets in plaats van 0.',
        words: 'Vraag: “Welk getal uit de tafel komt het dichtst bij, zonder eroverheen te gaan?” Zeg: “Gaat het precies op, dan is de rest 0.” Laat ze bij 29 : 4 de tafel van 4 opzeggen tot 28.',
        watch: 'Kijk of de rest altijd kleiner is dan de deler. Wie het tafelgetal niet vindt, schrijft de tafel even uit naast de som. Wie het vlot kan, bedenkt drie deelsommen door 6 die precies opgaan.',
      },
    },
    '3:division-remainder#delen-2': {
      title: 'De rest is altijd kleiner dan de deler',
      objective: 'De leerlingen springen terug op de getallenlijn tot er geen hele sprong meer past en schrijven de sprongen en de rest op, en verbeteren deelsommen waarin de rest te groot is.',
      note: {
        mistake: 'Op de getallenlijn stoppen kinderen te vroeg, terwijl er nog een hele sprong past. Bij de foutensommen zien ze niet wat er mis is, omdat de keersom plus de rest wel het goede totaal geeft.',
        words: 'Zeg: “Past er nog een hele sprong? Spring dan nog een keer.” Vraag bij een foute som: “De rest is 6 en je deelt door 4. Kun je van die 6 nog een groepje van 4 maken?” Zeg: “De rest is altijd kleiner dan het getal waardoor je deelt.”',
        watch: 'Kijk of het kind bij de foutensommen de regel kan noemen. Wie het lastig vindt, legt de rest met fiches en maakt er nog een groepje van. Wie het vlot kan, legt uit waarom de grootste rest bij delen door 5 een 4 is.',
      },
    },

    // ── Verhaaltjessommen en rekenen met geld ───────────────────────────────────────────────────────────────────
    '3:muldiv-word-problems': {
      title: 'Verhaaltjessommen: keer en hoe vaak past het',
      objective: 'De leerlingen lossen verhaaltjessommen met gelijke groepen op: bij keersommen tonen plaatjes de groepen, bij groepjes maken omcirkelen ze de groepjes en schrijven ze het antwoord op.',
      note: {
        mistake: 'Kinderen pakken de twee getallen en vermenigvuldigen altijd, of ze kiezen de bewerking op één woord, zoals “elk”. Ze vragen zich niet af wat het antwoord wordt: een totaal of een aantal groepjes.',
        words: 'Vraag: “Wat wil je weten: hoeveel in totaal, of hoe vaak het past?” Zeg: “Weet je de groepjes en wil je het totaal? Keer. Weet je het totaal en wil je het aantal groepjes? Delen.” Laat ze de som opschrijven voor het antwoord.',
        watch: 'Kijk of het antwoord past bij wat er gevraagd wordt; laat het kind een zin met het antwoord zeggen. Wie gokt, tekent het verhaal na met cirkels en stipjes. Wie het vlot kan, bedenkt bij dezelfde getallen een verhaal met een andere vraag.',
      },
    },
    '3:muldiv-word-problems#verhaaltjessommen-en-geld': {
      title: 'Verhaaltjessommen: eerlijk verdelen',
      objective: 'De leerlingen verdelen dingen eerlijk over de vakken en schrijven het aantal op, en lossen twee soorten deelverhalen op: eerlijk verdelen en groepjes maken.',
      note: {
        mistake: 'Kinderen halen “hoeveel krijgt ieder?” en “hoeveel groepjes?” door elkaar. Bij verdelen schrijven ze het aantal vakken als antwoord.',
        words: 'Vraag: “Weet je hoeveel vakken er zijn? Dan verdeel je: één voor jou, één voor jou.” Vraag: “Weet je hoe groot elk groepje is? Dan tel je hoe vaak het past.” Zeg: “Het is allebei delen, maar de vraag is anders.”',
        watch: 'Kijk bij het tweede blad of het kind de twee verhalen anders aanpakt. Laat het bij elk antwoord zeggen wat het getal betekent: “4 per kind” of “4 groepjes”. Wie het vlot kan, maakt van één verhaal een tweede met de andere vraag.',
      },
    },
    '3:muldiv-word-problems#verhaaltjessommen-en-geld-2': {
      title: 'Verhaaltjessommen: alles door elkaar',
      objective: 'De leerlingen lezen verhaaltjes waarin ze groepjes maken, verdelen of vermenigvuldigen, bedenken eerst wat elk verhaaltje vraagt en schrijven dan het antwoord op.',
      note: {
        mistake: 'Na een paar deelverhalen delen kinderen bij elk verhaal, ook bij een keerverhaal. Anderen rekenen goed maar schrijven een antwoord zonder te zeggen wat het betekent.',
        words: 'Zeg: “Lees eerst het hele verhaal. Wat weet je? Wat wil je weten?” Vraag: “Is het antwoord een totaal, een aantal per groep of een aantal groepjes?” Laat ze dat eerst in één woord boven het verhaal schrijven.',
        watch: 'Kijk welk soort verhaal nog misgaat; vaak is dat “hoeveel groepjes”. Lees bij kinderen die moeite hebben met lezen het verhaal voor; het gaat om het rekenen. Wie het vlot kan, legt aan de klas uit hoe het de soort herkent.',
      },
    },
    '3:two-step-word-problems': {
      title: 'Twee stappen tot 1000: erbij en eraf',
      objective: 'De leerlingen lossen verhaaltjessommen tot 1000 in twee stappen met optellen en aftrekken op: ze rekenen eerst de eerste stap uit, dan de tweede, en schrijven de getallen in de vakjes.',
      note: {
        mistake: 'Kinderen doen één stap en schrijven die uitkomst als antwoord. Anderen tellen alle getallen uit het verhaal bij elkaar op, ook wat eraf moest.',
        words: 'Vraag: “Wat moet je eerst weten? Welk getal neem je mee naar de tweede stap?” Zeg: “Schrijf de uitkomst van de eerste stap in het vakje. Die heb je nodig.” Vraag aan het eind: “Kan dit antwoord kloppen? Is het groter of kleiner dan het begin?”',
        watch: 'Kijk naar het vakje van de eerste stap. Laat kinderen die vastlopen elke stap als een strook tekenen. Wie het vlot kan, rekent eerst een schatting met afgeronde getallen.',
      },
    },
    '3:two-step-word-problems#verhaaltjessommen-en-geld': {
      title: 'Twee stappen: keer en delen',
      objective: 'De leerlingen lossen verhaaltjessommen in twee stappen op waarin één stap vermenigvuldigt of deelt en de andere optelt of aftrekt, en schrijven de getallen in de vakjes.',
      note: {
        mistake: 'Kinderen kiezen voor beide stappen dezelfde bewerking. Of ze rekenen de stappen in de verkeerde volgorde en delen een getal dat er nog niet is.',
        words: 'Vraag: “Wat gebeurt er eerst in het verhaal? Wat gebeurt er daarna?” Zeg: “Kijk per stap: zijn er gelijke groepen? Dan is het keer of delen.” Laat ze elke stap in een eigen zin vertellen.',
        watch: 'Kijk of de volgorde van het verhaal klopt met de volgorde van de sommen. Wie vastloopt, tekent de groepen. Wie het vlot kan, verzint een tweestappenverhaal voor een buurman.',
      },
    },

    // ── Klokkijken op de minuut en tijdsduur ────────────────────────────────────────────────────────────────────
    '2:time-5-min-quarter#klok-en-tijd': {
      title: 'Hoe laat is het? Per vijf minuten',
      objective: 'De leerlingen lezen een analoge klok af op vijf minuten nauwkeurig en omcirkelen de digitale tijd die erbij hoort.',
      note: {
        mistake: 'Kinderen lezen het getal waar de grote wijzer op staat als minuten: de grote wijzer op de 4 wordt “4 minuten”, dus 2:04 in plaats van 2:20. Tegen het eind van het uur noemen ze het volgende uur: 2:50 lezen ze als 3:50.',
        words: 'Zeg: “Elk getal op de klok is vijf minuten verder voor de grote wijzer.” Tel samen met vijf langs de klok: “5, 10, 15 … 60.” Zeg de tijden ook op z’n Nederlands: “2:20 is tien voor half drie, 2:50 is tien voor drie.”',
        watch: 'Kijk naar de tijden vlak voor het hele uur; de kleine wijzer staat dan bijna bij het volgende getal. Wie twijfelt, draait aan een leerklok mee. Wie het vlot kan, zegt bij elke klok de tijd zowel digitaal als in woorden.',
      },
    },
    '1:time-set-hands#klok-en-tijd': {
      title: 'Wijzers tekenen per vijf minuten',
      objective: 'De leerlingen lezen de digitale tijd onder de klok, eerst per vijf minuten en daarna door elkaar, en tekenen de kleine en de grote wijzer.',
      note: {
        mistake: 'Kinderen zetten bij 4:20 de grote wijzer op de 4 in plaats van op de 4 van “20 minuten”, of ze zetten de kleine wijzer precies op het uur in plaats van een stukje verder. Ze tekenen de twee wijzers even lang.',
        words: 'Vraag: “20 minuten: op welk getal staat de grote wijzer dan?” (Op de 4.) Zeg: “De kleine wijzer loopt mee. Bij 4:20 is hij al een stukje op weg naar de 5.” Laat ze de tijd daarna in woorden zeggen: “tien voor half vijf”.',
        watch: 'Kijk naar de plaats van de kleine wijzer: bij 4:45 staat die bijna bij de 5. Wie dat mist, draait een leerklok langzaam van 4 uur naar 5 uur. Wie het vlot kan, tekent een tijd die je in woorden zegt.',
      },
    },
    '3:time-to-minute': {
      title: 'Tot op de minuut',
      objective: 'De leerlingen lezen een analoge klok af tot op de minuut en omcirkelen de digitale tijd die erbij hoort.',
      note: {
        mistake: 'Kinderen lezen af op de dichtstbijzijnde vijf minuten en stoppen daar, zodat 4:23 wordt gelezen als 4:20 of 4:25. Anderen tellen elk klein streepje vanaf de 12 en raken onderweg de tel kwijt.',
        words: 'Zeg: “Spring met vijf naar het getal vlak voor de grote wijzer. Tel dan de kleine streepjes verder.” Doe het voor: “20, 21, 22, 23.” Vraag: “Is het meer of minder dan 25 minuten?”',
        watch: 'Kijk of het kind eerst met vijf springt en dan per minuut telt. Let op de keuzes die één minuut verschillen. Wie het vlot kan, zegt de tijd ook in woorden: “zeven voor half vijf”.',
      },
    },
    '3:time-12-24': {
      title: 'De 24-uursklok',
      objective: 'De leerlingen zetten een tijd met ’s ochtends, ’s middags of ’s avonds om naar de 24-uursschrijfwijze en omgekeerd, en omcirkelen de goede tijd, zoals 3 uur ’s middags = 15:00.',
      note: {
        mistake: 'Kinderen tellen ook bij ochtendtijden 12 op, of ze laten het eerste cijfer weg, zodat 15:00 wordt 5 uur. Middag en middernacht lopen door elkaar.',
        words: 'Zeg: “Na 12 uur ’s middags tellen we op de 24-uursklok gewoon door: 13, 14, 15.” Vraag: “Is het ochtend of middag? Moet er 12 bij?” Gebruik de dag van de klas: “We gaan om 12:00 eten en om 15:00 naar huis.”',
        watch: 'Kijk naar de ochtendtijden: die veranderen niet. Wie twijfelt, legt een tijdlijn van 0 tot 24 uur met de dagdelen erop. Wie het vlot kan, leest tijden uit een treinschema of een tv-gids.',
      },
    },
    '3:elapsed-duration': {
      title: 'Hoeveel tijd is er voorbij?',
      objective: 'De leerlingen vergelijken de tijden op twee klokken en schrijven op hoeveel hele uren er voorbij zijn.',
      note: {
        mistake: 'Kinderen trekken de twee getallen van de klok van elkaar af zonder aan de klok te denken: van 11 uur tot 2 uur wordt 9 uur. Anderen tellen het beginuur als eerste uur mee.',
        words: 'Zeg: “Begin bij de eerste klok en spring per uur verder tot de tweede klok.” Vraag: “Hoeveel sprongen heb je gemaakt?” Laat ze over 12 uur heen tellen: “11, 12, 1, 2: drie uur.”',
        watch: 'Kijk naar de kaarten die over 12 uur heen gaan. Wie twijfelt, draait de wijzers van een leerklok door en telt de rondjes. Wie het vlot kan, rekent het met de 24-uursklok: 11:00 tot 14:00.',
      },
    },
    '3:add-subtract-time': {
      title: 'Tijd optellen en aftrekken',
      objective: 'De leerlingen beginnen bij de tijd op de klok, tellen er minuten of uren bij of halen ze eraf en schrijven de nieuwe tijd op.',
      note: {
        mistake: 'Kinderen tellen minuten op als gewone getallen en schrijven een tijd die niet bestaat, zoals 3:75. Bij terugrekenen over het hele uur veranderen ze de minuten en vergeten het uur te veranderen.',
        words: 'Zeg: “Een uur heeft 60 minuten, niet 100.” Vraag: “Ga je over het hele uur heen? Hoeveel minuten tot het volgende uur?” Laat ze springen op een tijdlijn: “3:45, 15 minuten naar 4:00, dan nog 15: 4:15.”',
        watch: 'Kijk naar tijden met meer dan 59 minuten; daar is het uur vergeten. Wie het lastig vindt, gebruikt de leerklok en draait de grote wijzer echt rond. Wie het vlot kan, rekent uit hoe laat het over anderhalf uur is.',
      },
    },

    // ── Gewicht, inhoud en temperatuur ──────────────────────────────────────────────────────────────────────────
    '2:mass-grams': {
      title: 'Weegschalen aflezen in gram',
      objective: 'De leerlingen tellen de gewichten op een balans op om te vinden hoeveel gram een voorwerp weegt, en lezen maatbekers en weegschalen af met de goede eenheid.',
      note: {
        mistake: 'Kinderen tellen de gewichten in plaats van op te tellen wat erop staat: “drie gewichtjes, dus 3”. Op een maatbeker lezen ze het dichtstbijzijnde getal af en negeren de streepjes ertussen, of ze schrijven gram bij een vloeistof.',
        words: 'Zeg: “Kijk wat er op elk gewicht staat en tel dat op.” Vraag: “Wegen we hier of meten we hoeveel erin past? Gram of milliliter?” Laat ze bij elk antwoord de eenheid hardop zeggen.',
        watch: 'Kijk of er bij elk antwoord een eenheid staat, en de goede. Laat de kinderen in de klas echt wegen met een balans en gewichtjes. Wie het vlot kan, schat eerst hoeveel iets weegt en controleert dan.',
      },
    },
    '2:mass-grams#gewicht-inhoud-temperatuur': {
      title: 'Aflezen met kleine stapjes',
      objective: 'De leerlingen lezen maatbekers en weegschalen af waarvan niet elk streepje een getal heeft en schrijven het antwoord op met de goede eenheid.',
      note: {
        mistake: 'Kinderen tellen elk streepje als 1, ook als de schaal met 10, 20 of 50 gaat. Ze lezen het getal eronder of erboven af in plaats van de plek waar de wijzer of de vloeistof staat.',
        words: 'Vraag: “Welke twee getallen staan er? Hoeveel streepjes zitten ertussen? Hoeveel is één streepje dus?” Zeg: “Tel vanaf het getal eronder verder met die stapjes.” Laat ze het antwoord controleren: “Ligt het tussen de twee getallen?”',
        watch: 'Kijk of het kind eerst de grootte van een stapje bepaalt. Wie dat overslaat, krijgt antwoorden die net boven het gedrukte getal liggen. Wie het vlot kan, legt uit waarom twee schalen met verschillende stapjes hetzelfde kunnen laten zien.',
      },
    },
    '2:read-jugs': {
      title: 'Maatbekers aflezen: milliliter en liter',
      objective: 'De leerlingen lezen de schaal op een maatbeker af en schrijven op hoeveel milliliter erin zit, ook bij maatbekers tot 2000 ml.',
      note: {
        mistake: 'Kinderen lezen de bovenkant van de maatbeker of het dichtstbijzijnde getal af, niet de hoogte van de vloeistof. Als de schaal met 100 of 200 gaat, tellen ze elk streepje als 1.',
        words: 'Zeg: “Kijk recht naar de bovenkant van de vloeistof, op ooghoogte.” Vraag: “Met hoeveel milliliter gaat elk streepje?” Zeg: “1000 milliliter is 1 liter. Een pak melk is een liter.”',
        watch: 'Kijk bij de maatbekers tot 2000 ml of het kind de stapjes van 100 of 200 gebruikt. Laat de kinderen echt water afmeten in een maatbeker. Wie het vlot kan, zegt 1500 ml ook als anderhalve liter.',
      },
    },
    '3:thermometer': {
      title: 'Warm of koud? De thermometer',
      objective: 'De leerlingen lezen de temperatuur in graden Celsius af op een thermometer waarvan de schaal met sprongen telt en schrijven de temperatuur op.',
      note: {
        mistake: 'Kinderen tellen elk streepje als één graad, wat de schaal ook is. Ze lezen het dichtstbijzijnde getal af en negeren de streepjes ertussen, of ze kijken naar de bovenkant van de buis en niet naar de bovenkant van de gekleurde streep.',
        words: 'Vraag: “Met hoeveel graden gaat elk streepje?” Zeg: “Kijk waar de gekleurde streep ophoudt. Tel vanaf het getal eronder verder.” Vraag: “Is 35 graden warm of koud? En 5 graden?”',
        watch: 'Kijk of het kind de grootte van een stapje bepaalt voordat het afleest. Hang een echte thermometer in de klas of buiten en lees hem een week lang elke dag af. Wie het vlot kan, rekent uit hoeveel graden het warmer is geworden.',
      },
    },
    '3:line-plot-halves': {
      title: 'Meten op een halve centimeter',
      objective: 'De leerlingen meten potloden langs hun eigen liniaal op een halve centimeter nauwkeurig, schrijven de lengte op (zoals 6,5 cm), zetten voor elk potlood een kruisje in de grafiek en beantwoorden de vragen.',
      note: {
        mistake: 'Kinderen ronden af naar een hele centimeter en slaan de halve streepjes over. Ze beginnen niet bij de 0 van de liniaal, of ze schrijven 6,5 als 65.',
        words: 'Zeg: “Tussen 6 en 7 staat een kleiner streepje: dat is 6 en een halve centimeter. Dat schrijf je als 6,5.” Vraag: “Komt het potlood precies tot een hele centimeter of tot het halve streepje?” Zeg bij de grafiek: “Elk kruisje is één potlood.”',
        watch: 'De linialen op het blad zijn kleiner getekend dan een echte; laat daarna met een echte liniaal potloden uit de klas meten. Kijk of het kind de komma goed gebruikt. Wie het vlot kan, rekent uit hoeveel langer het langste potlood is dan het kortste.',
      },
    },
    '3:line-plot-halves#gewicht-inhoud-temperatuur': {
      title: 'Metingen in een grafiek met halve stappen',
      objective: 'De leerlingen tellen de kruisjes boven elk getal van een grafiek waarvan de getallenlijn in halven loopt (1, 1½, 2 …) en schrijven op hoeveel het er zijn.',
      note: {
        mistake: 'Kinderen slaan de halve stappen over en lezen alleen de hele getallen: een kruisje bij 2½ tellen ze bij 2 of bij 3. Ze halen het getal onder een stapel en het aantal kruisjes door elkaar.',
        words: 'Zeg: “Tussen 2 en 3 staat 2½: twee en een half.” Vraag: “Hoeveel kruisjes staan er precies boven 2½?” Zeg: “Het getal onderaan is de maat. Elk kruisje is één ding.”',
        watch: 'Laat het kind elk getal onder de lijn aanwijzen voor het telt. In de vorige les schreven we 6,5; leg uit dat 2½ en 2,5 hetzelfde zijn. Wie het vlot kan, zegt welke maat het meest voorkomt.',
      },
    },

    // ── Omtrek en oppervlakte ───────────────────────────────────────────────────────────────────────────────────
    '3:area-model': {
      title: 'Oppervlakte: tel de vierkantjes',
      objective: 'De leerlingen vinden de oppervlakte van een rechthoek door de vierkantjes in rijen te tellen en maken de keersom erbij af.',
      note: {
        mistake: 'Kinderen tellen de vierkantjes één voor één en tellen zich in een grote rechthoek mis. Anderen tellen de vierkantjes langs twee zijden en tellen die op, wat niets met de oppervlakte te maken heeft.',
        words: 'Zeg: “De oppervlakte is hoeveel vierkantjes de rechthoek bedekken.” Vraag: “Hoeveel vierkantjes in één rij? Hoeveel rijen? Welke keersom past erbij?” Laat ze de keersom hardop zeggen: “4 rijen van 6 is 24 vierkantjes.”',
        watch: 'Kijk of het kind per rij telt of per vierkantje. Wie langs de rand telt, kleurt één rij en telt dan hoe vaak die rij past. Wie het vlot kan, rekent de oppervlakte zonder te tellen.',
      },
    },
    '3:area-model#omtrek-en-oppervlakte': {
      title: 'Oppervlakte van de rechthoek: lengte keer breedte',
      objective: 'De leerlingen vermenigvuldigen de lengtes van twee zijden van een rechthoek en schrijven de keersom en de oppervlakte op.',
      note: {
        mistake: 'Kinderen tellen de twee zijden op in plaats van ze te vermenigvuldigen: een rechthoek van 6 bij 4 krijgt oppervlakte 10. Anderen tellen alle vier de zijden op en geven de omtrek.',
        words: 'Zeg: “De lengte zegt hoeveel vierkantjes in een rij. De breedte zegt hoeveel rijen.” Vraag: “Hoeveel rijen van 6 passen erin?” Zeg: “Oppervlakte is lengte keer breedte.”',
        watch: 'Laat wie optelt de rechthoek met vierkantjes invullen en tellen. Kijk of het kind het verschil tussen oppervlakte en omtrek kan zeggen. Wie het vlot kan, zoekt een andere rechthoek met dezelfde oppervlakte.',
      },
    },
    '3:same-area': {
      title: 'Zelfde oppervlakte, andere vorm',
      objective: 'De leerlingen vergelijken rechthoeken en omcirkelen de rechthoek die evenveel hokjes bedekt als een andere.',
      note: {
        mistake: 'Kinderen kiezen de rechthoek die het meest lijkt op de eerste, of denken dat een lange smalle rechthoek groter moet zijn dan een gedrongen. Ze schatten met het oog en tellen niet.',
        words: 'Vraag: “Hoeveel hokjes bedekt de eerste rechthoek? En deze?” Zeg: “Vorm zegt niets over de oppervlakte. Reken het uit.” Laat ze een rechthoek van 12 hokjes knippen en anders neerleggen.',
        watch: 'Kijk of het kind bij elke rechthoek de keersom maakt. Wie op het oog kiest, knipt een rechthoek in stroken en legt die tot een nieuwe vorm. Wie het vlot kan, noemt alle rechthoeken met oppervlakte 24.',
      },
    },
    '3:area-model#omtrek-en-oppervlakte-2': {
      title: 'Oppervlakte van een L-vorm',
      objective: 'De leerlingen verdelen een L-vorm met één rechte lijn in twee rechthoeken, berekenen de oppervlakte van elk deel en tellen de twee oppervlaktes op.',
      note: {
        mistake: 'Kinderen vermenigvuldigen de twee langste zijden van de hele figuur, alsof het een rechthoek is. Anderen verdelen de figuur goed, maar gebruiken bij een deel een zijde die bij het andere deel hoort.',
        words: 'Zeg: “Trek één lijn, zodat je twee rechthoeken krijgt.” Vraag: “Hoe lang en hoe breed is dit deel? Welke getallen horen bij dit stuk?” Laat ze de twee delen in verschillende kleuren kleuren.',
        watch: 'Kijk welke zijden het kind bij elk deel gebruikt. Wie een zijde mist, zet de lengtes van elk deel er met potlood bij. Wie het vlot kan, verdeelt dezelfde L-vorm op een andere manier en krijgt hetzelfde antwoord.',
      },
    },
    '3:perimeter': {
      title: 'Omtrek: loop langs de rand',
      objective: 'De leerlingen vinden de omtrek van een rechthoek door de hokjesranden rondom te tellen en schrijven de omtrek op.',
      note: {
        mistake: 'Kinderen tellen de hokjes langs de rand en niet de randen, zodat een hokje in de hoek één keer meetelt terwijl het twee buitenranden heeft. Anderen tellen de hokjes binnenin en geven de oppervlakte.',
        words: 'Zeg: “De omtrek is hoe lang de rand is, helemaal rondom.” Vraag: “Tel je de hokjes of de randjes?” Laat ze met een vinger langs de rand lopen en bij een stip beginnen en eindigen.',
        watch: 'Kijk naar de hoeken: telt het kind daar twee randjes? Laat de kinderen in de gymzaal of op het plein langs de rand van een vlak lopen. Wie het vlot kan, rekent de omtrek uit met de lengtes: lengte plus breedte, twee keer.',
      },
    },
    '3:same-perimeter': {
      title: "Zelfde omtrek, andere oppervlakte",
      objective: "De leerlingen vergelijken rechthoeken en omcirkelen de rechthoek met dezelfde omtrek als een andere.",
      note: {
        mistake: "Kinderen denken dat rechthoeken met dezelfde omtrek ook dezelfde oppervlakte hebben, of ze tellen hokjes zoals bij de oppervlakte. Een lange smalle rechthoek lijkt een langer hek te hebben.",
        words: "Zeg: “Het hek gaat om de tuin heen. Tel het hek, niet de tuin.” Vraag: “Hoeveel randjes heeft deze rechthoek rondom? En die?” Laat ze met een touwtje van vaste lengte verschillende rechthoeken leggen.",
        watch: "Kijk of het kind randjes telt en geen hokjes. Laat de kinderen met het touwtje zien dat de tuin groter en kleiner kan worden met hetzelfde hek. Wie het vlot kan, zoekt de rechthoek met de grootste tuin bij een hek van 16.",
      },
    },
    '3:volume-cubes': {
      title: 'Blokkentorens: hoeveel blokjes?',
      objective: 'De leerlingen tellen alle blokjes in een toren, ook de blokjes die ze op de tekening niet zien, en schrijven het totaal op.',
      note: {
        mistake: 'Kinderen tellen alleen de blokjes die ze zien en laten de verborgen blokjes achter en onder weg. Anderen tellen elk zichtbaar vlakje en komen veel te hoog uit.',
        words: 'Vraag: “Wat staat er onder dit blokje? Kan een blokje in de lucht zweven?” Zeg: “Tel laag voor laag: hoeveel blokjes in de onderste laag, hoeveel in de laag erboven?” Laat ze de toren met echte blokjes nabouwen.',
        watch: 'Kijk of het kind per laag telt. Wie alleen zichtbare blokjes telt, bouwt de toren na en haalt hem laag voor laag uit elkaar. Wie het vlot kan, rekent een balkvormige toren uit met een keersom.',
      },
    },

    // ── Breuken ─────────────────────────────────────────────────────────────────────────────────────────────────
    '3:partition-equal-areas': {
      title: 'Gelijke stukken',
      objective: 'De leerlingen omcirkelen elke vorm die in gelijke stukken is verdeeld en noemen, samen met de leerkracht, één gelijk stuk met een breuk: een half, een derde, een kwart.',
      note: {
        mistake: 'Kinderen tellen de stukken en vergelijken ze niet: vier stukken zijn “kwarten”, ook als ze verschillend groot zijn. Stukken die even groot zijn maar een andere vorm hebben, keuren ze af.',
        words: 'Zeg: “Gelijke stukken zijn even groot, niet per se even mooi.” Vraag: “Zou je deze stukken eerlijk kunnen ruilen?” Zeg bij een goede vorm: “Eén van vier gelijke stukken is een kwart: ¼.”',
        watch: 'Deze les herhaalt groep 4; kijk wie gelijk en ongelijk vlot uit elkaar houdt. Laat bij twijfel stukken uitknippen en op elkaar leggen. Wie het vlot kan, verdeelt een vierkant op drie manieren in kwarten.',
      },
    },
    '3:fraction-unit-build': {
      title: 'Breuken benoemen en kleuren',
      objective: 'De leerlingen schrijven de breuk op die de gekleurde delen van een vorm laten zien, zoals ¾, en kleuren het goede aantal delen bij een gegeven breuk.',
      note: {
        mistake: 'Kinderen schrijven het aantal gekleurde delen boven het aantal niet-gekleurde: 3 gekleurd en 1 niet wordt 3/1. Of ze zetten de breuk op zijn kop, met het aantal delen bovenaan.',
        words: 'Zeg: “Onder de streep staat in hoeveel gelijke delen het geheel is verdeeld. Boven de streep staat hoeveel delen je neemt.” Vraag: “In hoeveel delen? Hoeveel gekleurd?” Lees samen: “drie vierde” of “drie kwart”.',
        watch: 'Kijk of de noemer bij elke vorm het totaal aantal delen is. Wie de breuk omdraait, zegt eerst hardop: “Het geheel is in 4 delen verdeeld.” Wie het vlot kan, kleurt dezelfde breuk op twee verschillende manieren.',
      },
    },
    '3:whole-from-unit': {
      title: 'Vind het geheel',
      objective: 'De leerlingen kijken naar één gelijk deel en omcirkelen de staaf die het geheel laat zien waar dat deel bij hoort.',
      note: {
        mistake: 'Kinderen kiezen de langste staaf, of een staaf die even lang is als het deel zelf. Ze gebruiken de breuk niet om te bepalen hoeveel delen het geheel maken.',
        words: 'Vraag: “Dit stuk is een derde. Hoeveel van zulke stukken maken het geheel?” Zeg: “Leg het stuk drie keer achter elkaar. Welke staaf is zo lang?” Laat ze het met een stukje papier op de staven afpassen.',
        watch: 'Kijk of het kind afpast. Wie gokt, knipt het deel uit en legt het op elke staaf. Wie het vlot kan, tekent het geheel bij een deel dat een kwart is.',
      },
    },
    '3:compare-fractions': {
      title: 'Welke breuk is groter?',
      objective: 'De leerlingen vergelijken twee breuken van hetzelfde geheel met breukenstroken en omcirkelen de grotere breuk.',
      note: {
        mistake: 'Kinderen denken dat een groter getal onder de streep een grotere breuk is: een achtste is meer dan een kwart, omdat 8 meer is dan 4. Op de stroken zien ze het verschil wel, maar ze vertrouwen het getal meer dan de tekening.',
        words: 'Vraag: “Als je een pizza in 8 stukken verdeelt, zijn de stukken dan groter of kleiner dan bij 4 stukken?” Zeg: “Hoe meer delen, hoe kleiner elk deel.” Laat ze de twee stroken naast elkaar leggen en vergelijken.',
        watch: 'Kijk of het kind naar de stroken kijkt of alleen naar de getallen. Laat wie de getallen blijft vergelijken een strook in 4 en een in 8 vouwen. Wie het vlot kan, legt uit waarom ¾ groter is dan ½.',
      },
    },
    '3:fraction-of-set': {
      title: 'Een breuk van een hoeveelheid',
      objective: 'De leerlingen omcirkelen een breuk van een groep plaatjes, zoals een derde van 12, en schrijven op hoeveel dat is.',
      note: {
        mistake: 'Kinderen omcirkelen zoveel plaatjes als het getal onder de streep: 3 plaatjes bij een derde. Bij een getal boven de streep dat groter is dan 1 (twee derde) maken ze één groepje en stoppen.',
        words: 'Zeg: “Een derde van 12: verdeel de 12 in drie gelijke groepjes. Eén groepje is een derde.” Vraag: “Hoeveel in één groepje? En in twee groepjes?” Laat het met fiches in bakjes verdelen.',
        watch: 'Kijk of het kind eerst in groepjes verdeelt. Laat bij elk antwoord de deelsom zeggen: “12 : 3 = 4.” Wie het vlot kan, rekent twee derde van 15 uit zonder plaatjes.',
      },
    },

    // ── Hoeken, figuren, roosters en grafieken ──────────────────────────────────────────────────────────────────
    '3:right-angles': {
      title: 'Rechte hoeken zoeken',
      objective: 'De leerlingen zoeken in figuren de rechte hoeken (hoeken zoals bij een vierkant) en omcirkelen ze, ook in figuren die scheef liggen.',
      note: {
        mistake: 'Kinderen zien een rechte hoek alleen als één been plat ligt en het andere rechtop staat. Een rechte hoek in een scheve figuur missen ze, en een hoek die bijna recht is, keuren ze goed.',
        words: 'Zeg: “Een rechte hoek is net als de hoek van een blad papier.” Laat ze een geodriehoek of de hoek van een kaartje in de hoek leggen. Vraag: “Past de hoek van je kaartje precies? Dan is het een rechte hoek.”',
        watch: 'Kijk of het kind de hoek van een kaartje gebruikt bij scheve figuren. Laat de kinderen in de klas rechte hoeken zoeken: in een raam, een deur, een boek. Wie het vlot kan, tekent een figuur met precies één rechte hoek.',
      },
    },
    '3:classify-quadrilaterals': {
      title: 'Vierhoeken: is het een rechthoek?',
      objective: 'De leerlingen beslissen bij vierhoeken of het een rechthoek is door naar de zijden en de hoeken te kijken, weten dat een vierkant ook een rechthoek is, en trekken een lijn naar de goede bak.',
      note: {
        mistake: 'Kinderen zeggen dat een vierkant geen rechthoek is, want “een rechthoek heeft twee lange en twee korte zijden”. Een scheef gedraaide rechthoek keuren ze af, en een schuin geduwde vierhoek nemen ze voor een rechthoek.',
        words: 'Zeg: “Een rechthoek heeft vier rechte hoeken. Een vierkant heeft ook vier rechte hoeken, dus een vierkant is een rechthoek.” Vraag: “Zijn alle vier de hoeken recht? Controleer met je kaartje.”',
        watch: 'Kijk of het kind de hoeken controleert of op het oog beslist. Wie de scheve rechthoek afkeurt, draait het blad. Wie het vlot kan, legt uit waarom niet elke rechthoek een vierkant is.',
      },
    },
    '3:symmetry': {
      title: 'Hoeveel spiegellijnen?',
      objective: 'De leerlingen zoeken alle spiegellijnen van een figuur en schrijven op hoeveel het er zijn.',
      note: {
        mistake: 'Kinderen vinden de lijn van boven naar beneden en stoppen. Ze missen de lijn dwars en de schuine lijnen, of ze tellen de diagonalen van een langwerpige rechthoek mee, die geen spiegellijnen zijn.',
        words: 'Zeg: “Een spiegellijn is een vouwlijn: de ene helft valt precies op de andere.” Vraag: “Heb je ook dwars geprobeerd? En schuin?” Laat ze figuren uitknippen en vouwen.',
        watch: 'Kijk bij de rechthoek of het kind de diagonalen meetelt; vouw hem samen langs de diagonaal. Kijk bij het vierkant of het er vier vindt. Wie het vlot kan, zoekt een figuur zonder spiegellijn.',
      },
    },
    '2:grid-coordinates#hoeken-figuren-grafieken': {
      title: 'Coördinaten in grote roosters',
      objective: 'De leerlingen zoeken hokjes in een rooster van 6 bij 6 en van 10 bij 10 met een letter en een cijfer en kleuren ze in tot er een plaatje verschijnt.',
      note: {
        mistake: 'In een groot rooster raken kinderen van de rij of de kolom af en kleuren het hokje ernaast. Ze gebruiken alleen de letter of alleen het cijfer en kleuren een hele rij.',
        words: 'Zeg: “Eerst de letter, dan het cijfer. Gebruik twee vingers, of een liniaal langs de rij.” Vraag: “Waar komen je vingers samen?” Speel kort zeeslag op het bord.',
        watch: 'Kijk of het plaatje klopt; een verkeerd hokje valt meteen op. Laat het kind dan zelf het foute hokje zoeken. Wie het vlot kan, maakt een eigen plaatje in een rooster en schrijft de codes op voor een buurman.',
      },
    },
    '3:scaled-graphs': {
      title: 'Grafieken met een schaal',
      objective: 'De leerlingen lezen staafgrafieken waarvan de schaal met sprongen van 5 gaat en beeldgrafieken waarin elk plaatje 5 is, en schrijven het echte aantal op.',
      note: {
        mistake: 'Kinderen tellen de lijnen van de schaal of de plaatjes als één en negeren de schaal. Een staaf die eindigt bij een lijn zonder getal lezen ze af als het getal eronder.',
        words: 'Wijs de schaal aan: “Met hoeveel gaat elke lijn omhoog?” Vraag bij een staaf tussen twee getallen: “Hij staat tussen 15 en 25. Waar dan precies?” Zeg bij de plaatjes: “Elk plaatje is 5. Tel met vijf.”',
        watch: 'Kijk of het kind de schaal leest voordat het afleest. Wie per één telt, schrijft bij elke lijn van de schaal het getal erbij. Wie het vlot kan, bedenkt hoe je 12 laat zien als elk plaatje 5 is.',
      },
    },
    '3:scaled-graphs#hoeken-figuren-grafieken': {
      title: 'Bouw de grafiek',
      objective: 'De leerlingen gebruiken de getallen in een tabel en kleuren voor elke waarde een staaf in een grafiek met een schaal.',
      note: {
        mistake: 'Kinderen kleuren voor elk getal evenveel hokjes als het getal, zonder op de schaal te letten. Bij een waarde tussen twee lijnen kleuren ze tot de verkeerde lijn.',
        words: 'Vraag: “Met hoeveel gaat de schaal omhoog? Tot welke lijn kleur je voor 20?” Zeg: “Kijk na het kleuren of je staaf hetzelfde zegt als de tabel.” Laat ze een staaf hardop aflezen ter controle.',
        watch: 'Kijk of elke staaf terug te lezen is naar het getal in de tabel. Wie de schaal vergeet, schrijft eerst de getallen bij alle lijnen. Wie het vlot kan, bedenkt drie vragen over de grafiek voor een buurman.',
      },
    },
  },
};

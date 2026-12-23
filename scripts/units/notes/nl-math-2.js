'use strict';
/**
 * Lerarenaantekeningen, Nederlands, rekenen groep 4 (Daily Teaching System). Geschreven vanuit wat de Nederlandse
 * werkbladen van elke les AFDRUKKEN (out/units/author-nl-math-b.md) en de jaarplanning (YEAR-ADAPT.nl.math.md), voor de
 * Nederlandse klas: getallen met de eenheden eerst uitgesproken (vierendertig), euro's en centen zonder 1- en 2-centmunten,
 * «kwart over zeven». Geen vertaling van de Engelse aantekeningen.
 */
module.exports = {
  loc: 'nl',
  points: {
    // ── Rekenen tot 20: vlot en slim ─────────────────────────────────────────────────────────────────────────────
    '1:fluency-within-20#herhaling-tot-20': {
      title: 'Hoofdrekenen tot 20',
      objective: 'De leerlingen rekenen plus- en minsommen tot 20 uit hun hoofd uit en gebruiken daarbij sommen die ze al weten; deze les start de dagelijkse rekenroutine van groep 4.',
      note: {
        mistake: 'Na de zomervakantie tellen veel kinderen weer elke som op hun vingers, ook 5 + 5 of 10 + 3. Wie zich opgejaagd voelt, stopt met tellen en gaat gokken. Bij minsommen over het tiental (15 − 8) tellen ze terug en komen er één naast.',
        words: 'Vraag: “Welke sommen weet je gewoon? Welke kun je slim uitrekenen met een som die je al weet?” Geef een voorbeeld: “Ik weet 7 + 7 = 14, dus 7 + 8 is er één meer.” Zeg bij 15 − 8: “Eerst naar 10, dan nog 3 eraf.”',
        watch: 'Noteer per kind welke sommen het nog uittelt; die komen terug in de dagelijkse routine. Zet geen tijd op dit blad. Geef wie alles vlot weet een paar sommen op het bord met het vakje vooraan of in het midden (☐ + 7 = 13).',
      },
    },
    '1:fluency-within-20#herhaling-tot-20-2': {
      title: 'Kleine som, grote som',
      objective: 'De leerlingen rekenen een som tot 10 uit en gebruiken die om de grote som met een tiental meer uit te rekenen, zoals 3 + 4 en 13 + 4 of 7 − 5 en 17 − 5.',
      note: {
        mistake: 'Kinderen rekenen de grote som opnieuw uit door vanaf 13 te tellen en zien niet dat het antwoord van de kleine som erin zit. Sommigen schrijven bij 13 + 4 het antwoord 7 over of tellen het tiental er nog een keer bij.',
        words: 'Zeg: “Kijk eerst naar de kleine som. 3 + 4 = 7. Wat is er anders in de grote som?” Laat ze antwoorden: “Er staat een tiental voor.” Zeg dan: “Het tiental blijft staan, de eenheden reken je net als in de kleine som.” Laat 13 en 4 even op het rekenrek of met MAB zien.',
        watch: 'Vraag na een rijtje: “Hoe hielp de kleine som je?” Een kind dat het verband kan uitleggen, bedenkt zelf een tweede grote som bij dezelfde kleine som (23 + 4). Wie blijft tellen, legt de grote som met een tienstaaf en losse blokjes.',
      },
    },
    '1:fact-families#herhaling-tot-20': {
      title: 'Rekenhuisjes met stipsommen',
      objective: 'De leerlingen gebruiken de drie getallen op het dak van een rekenhuisje om de twee plussommen en de twee minsommen te maken en vullen het getal in dat in een som ontbreekt.',
      note: {
        mistake: 'Kinderen schuiven de drie getallen in willekeurige volgorde in de sommen en schrijven 3 − 9 = 6 of 9 − 12 = 3. In de stipsommen vullen ze het grootste getal in op elke lege plek, ook waar een deel hoort.',
        words: 'Vraag: “Welk getal op het dak is het geheel? Welke twee zijn de delen?” Zeg: “De twee delen samen zijn het geheel. Het geheel min het ene deel is het andere deel.” Laat ze bij elke minsom met hun vinger op het geheel beginnen.',
        watch: 'Kijk of elke minsom met het grootste getal begint. Gaat dat mis, dek dan op een splitsing één deel af en vraag: “Hoeveel zit er nog onder mijn hand?” Wie het vlot kan, maakt een eigen rekenhuisje tot 20 voor een buurman.',
      },
    },
    '1:doubles-halves#herhaling-tot-20': {
      title: 'Verdubbelen en halveren tot 20',
      objective: 'De leerlingen verdubbelen getallen tot 10 en halveren even getallen tot 20 zonder plaatjes, en vullen de vakjes van de verdubbel- en de halveermachine in.',
      note: {
        mistake: 'Kinderen denken dat verdubbelen “er 2 bij” is en maken van het dubbele van 6 een 8. Bij halveren nemen ze er zomaar wat af, zodat de helft van 14 een 6 wordt. Bij de machines draaien ze de richting om en halveren in de verdubbelmachine.',
        words: 'Zeg: “Verdubbelen is hetzelfde getal er nog een keer bij: zes en nog eens zes.” Zeg bij halveren: “De helft is twee gelijke delen. Is het ene deel net zo groot als het andere?” Wijs bij elke machine eerst het woord aan: “Wat doet deze machine met elk getal?”',
        watch: 'Kijk wie de dubbelen tot 10 + 10 zonder tellen weet. Wie nog telt, laat het dubbele zien op twee handen of op het rekenrek met twee rijen. Controleer bij de machine de vakjes waar het antwoord al gegeven is en het begingetal ontbreekt; daar moet het kind terugdenken.',
      },
    },
    '1:number-walls#herhaling-tot-20': {
      title: 'Rekenpiramides met vier lagen',
      objective: 'De leerlingen vullen rekenpiramides met vier lagen in door steeds twee stenen op te tellen, en werken in piramides met een gegeven top naar beneden door af te trekken.',
      note: {
        mistake: 'Kinderen tellen twee stenen op en schrijven de som ernaast in plaats van erboven. Bij de piramides van boven naar beneden blijven ze optellen, zodat een steen onderin groter wordt dan de steen erboven.',
        words: 'Wijs met twee vingers onder één steen: “Deze steen staat op deze twee. Hij is hun som.” Vraag bij het tweede blad: “Op deze steen staat 15. Eronder staat 8. 8 en hoeveel is 15?” Zeg: “Naar boven tel je op, naar beneden trek je af.”',
        watch: 'Vraag bij een vreemde uitkomst: “Kan een steen onderin groter zijn dan de steen erboven?” Een kind dat dat zelf ziet, controleert de hele piramide nog eens van onder naar boven. Wie klaar is, maakt een eigen piramide met een top die niet boven de 20 komt.',
      },
    },

    // ── Getallen tot 100 ────────────────────────────────────────────────────────────────────────────────────────
    '2:bundle-ten-ones': {
      title: 'Bundelen: tien eenheden zijn een tiental',
      objective: 'De leerlingen omcirkelen steeds 10 eenheden tot een tiental en schrijven op hoeveel tientallen en hoeveel losse eenheden er zijn, eerst bij getallen tot 20 en daarna verder.',
      note: {
        mistake: 'Kinderen omcirkelen ongeveer tien zonder te tellen. Of ze maken een tiental en tellen de blokjes in de cirkel daarna nog een keer als losse eenheden mee, zodat 14 wordt geschreven als 1 tiental en 14 eenheden.',
        words: 'Zeg: “Tien eenheden zijn samen één tiental. Omcirkel er precies tien. Tel na.” Zeg daarna: “Wat in de cirkel zit, is nu een tiental. Tel alleen de eenheden die erbuiten liggen.” Vraag: “Kun je nog een tiental maken? Hoe weet je dat?”',
        watch: 'Laat de kinderen eerst echte blokjes of rietjes bundelen met een elastiekje; het blad komt na de handen. Kijk wie na het bundelen alleen de losse eenheden telt en wie alles opnieuw telt. Wie het vlot kan, legt een getal tot 100 zelf met tienstaven en blokjes.',
      },
    },
    '1:number-words#getallen-tot-100': {
      title: 'Tientallen in woorden tot 100',
      objective: 'De leerlingen lezen een getal tot 100 en omcirkelen het getalwoord dat erbij hoort, voor de tientallen en voor de getallen tot 50.',
      note: {
        mistake: 'In het Nederlands zeggen we de eenheden eerst: vierendertig is 34. Kinderen schrijven en kiezen daarom vaak 43. Ook dertien en dertig, veertien en veertig lopen door elkaar, en bij de tientallen schrijven ze “viertig” of “achttig”.',
        words: 'Zeg: “In vierendertig hoor je eerst de vier, maar je schrijft eerst de drie van de tientallen.” Vraag: “Eindigt het woord op -tien of op -tig?” Laat de kinderen het einde van het woord onderstrepen voordat ze omcirkelen. Spel samen de lastige tientallen: veertig, tachtig, negentig.',
        watch: 'Luister terwijl een kind de keuzes hardop leest. Wie bij 34 “drieënveertig” kiest, legt het getal met tienstaven en blokjes en zegt het daarna. Let op het trema: drieëntwintig, tweeëndertig.',
      },
    },
    '1:compare-order-two-digit#getallen-tot-100': {
      title: 'Getallen tot 100 vergelijken en ordenen',
      objective: 'De leerlingen vergelijken twee getallen tot 100 met de tekens < en > en zetten drie getallen op volgorde van klein naar groot.',
      note: {
        mistake: 'Omdat we negenentwintig met de negen beginnen, kijken kinderen eerst naar de eenheden: “29 is meer dan 41, want 9 is meer dan 1.” Ook als ze weten welk getal groter is, omcirkelen ze vaak het verkeerde teken.',
        words: 'Zeg: “Kijk eerst naar de tientallen. Meer tientallen is een groter getal. Alleen als de tientallen gelijk zijn, kijk je naar de eenheden.” Lees het teken als een zin: “41 is groter dan 29.” Zeg: “De open kant wijst naar het grootste getal.”',
        watch: 'Houd twee vragen uit elkaar: weet het kind welk getal groter is, en kent het het teken? Laat de hele zin hardop zeggen voor het omcirkelen. Bij het ordenen: laat de kinderen de drie getallen eerst op de getallenlijn aanwijzen.',
      },
    },
    '1:one-ten-more-less#getallen-tot-100': {
      title: '10 meer, 10 minder',
      objective: 'De leerlingen schrijven bij een getal tot 100 het getal dat 10 minder is en het getal dat 10 meer is.',
      note: {
        mistake: 'Kinderen tellen tien keer één erbij op hun vingers en komen er vaak één naast. Anderen veranderen het verkeerde cijfer en maken van 10 meer dan 34 een 35 of een 44 met de eenheden erbij geteld.',
        words: 'Vraag: “10 meer dan 34. Welk cijfer verandert? Welk cijfer blijft hetzelfde?” Zeg: “10 meer is één tiental meer. De eenheden blijven staan.” Laat het daarna controleren op het honderdveld: één rij omlaag.',
        watch: 'Kijk wie nog per één telt. Let op getallen onder 20 en boven 90: 10 minder dan 13 en 10 meer dan 87. Wie het vlot kan, zegt een rij hardop: “34, 44, 54 …” en terug.',
      },
    },
    '1:hundreds-chart#getallen-tot-100': {
      title: 'Zoek de fout op het honderdveld',
      objective: 'De leerlingen gebruiken de opbouw van het honderdveld (rechts 1 meer, omlaag 10 meer) om op elk puzzelstuk het foute getal te vinden en te verbeteren.',
      note: {
        mistake: 'Kinderen kijken alleen naar de buren links en rechts en zien een fout boven of onder niet. Een stuk waarop onder 34 het getal 35 staat, keuren ze goed, omdat 35 na 34 komt.',
        words: 'Laat een vinger langs een kolom gaan en lees samen: “4, 14, 24, 34. Wat blijft hetzelfde? Wat verandert?” Zeg: “Naar rechts is 1 meer, naar links 1 minder. Omlaag is 10 meer, omhoog 10 minder.” Vraag bij elk getal op het stuk: “Klopt dit getal met zijn buren?”',
        watch: 'Kijk of het kind elk getal met een buur controleert of alleen gokt. Wie links en rechts goed doet maar boven en onder mist, krijgt een paar dagen het hele honderdveld naast het blad. Wie klaar is, maakt een eigen puzzelstuk met één fout voor een ander.',
      },
    },
    '2:hundreds-chart-moves': {
      title: 'Sprongen op het honderdveld',
      objective: 'De leerlingen volgen pijlen op het honderdveld (omhoog 10 minder, omlaag 10 meer, links 1 minder, rechts 1 meer), schrijven op waar ze uitkomen en vinden het geheime getal waar twee pijlen naar wijzen.',
      note: {
        mistake: 'Omhoog voelt als meer, dus kinderen tellen er bij een pijl omhoog 10 bij. Bij een rij pijlen maken ze één sprong, vergeten waar ze waren en beginnen weer bij het eerste getal.',
        words: 'Laat elke sprong hardop zeggen: “Omlaag is 10 meer: 34, 44. Naar rechts is 1 meer: 45.” Vraag: “Eén rij omhoog. Wordt het getal groter of kleiner? Kijk maar op het honderdveld.” Laat na elke pijl het tussengetal opschrijven.',
        watch: 'Kijk wie het honderdveld nodig heeft en wie de sprong in het hoofd maakt. Controleer eerst de pijlen omhoog: wie daar optelt, denkt “hoger is meer”, zoals bij een thermometer. Bij het geheime getal moeten beide pijlenreeksen hetzelfde hokje geven; laat het kind dat als controle gebruiken.',
      },
    },
    '2:hundreds-chart-moves#getallen-tot-100': {
      title: 'Hoeveel sprongen? De afstand op het honderdveld',
      objective: 'De leerlingen tellen hoeveel sprongen omlaag (tientallen) en hoeveel sprongen naar rechts (eenheden) ze op het honderdveld nodig hebben om van het ene getal bij het andere te komen.',
      note: {
        mistake: 'Kinderen tellen alle hokjes één voor één af in plaats van met rijen te springen. Of ze tellen het hokje waar ze beginnen als eerste sprong mee en komen er één te veel uit.',
        words: 'Zeg: “Eerst springen we omlaag, met hele rijen. Elke rij is 10.” Vraag daarna: “Nu nog naar rechts. Hoeveel stapjes van 1?” Laat de kinderen het samen zeggen: “Van 23 naar 57 is 3 rijen omlaag en 4 naar rechts: 34 verder.”',
        watch: 'Kijk of het kind bij de eerste sprong het beginhokje overslaat. Vraag wie het vlot kan: “Kun je het ook zonder honderdveld? Hoeveel tientallen verschillen de getallen, en hoeveel eenheden?” Zo ligt de stap naar de lege getallenlijn klaar.',
      },
    },
    '2:number-line-not-from-zero': {
      title: 'Een getallenlijn die niet bij 0 begint',
      objective: 'De leerlingen lezen af naar welk getal een pijl wijst op een getallenlijn van 40 tot 60 en van 60 tot 100, waarop maar een paar getallen staan.',
      note: {
        mistake: 'Kinderen tellen de streepjes vanaf het begin van de lijn als 1, 2, 3, alsof de lijn bij 0 begint, en schrijven 3 of 7 op. Of ze beginnen bij een gedrukt getal en tellen dat streepje als eerste sprong, zodat ze er één naast zitten.',
        words: 'Vraag eerst: “Waar begint deze lijn? Hoeveel is één sprongetje waard?” Zeg: “Zoek het gedrukte getal dat het dichtst bij de pijl staat. Tel vanaf daar verder of terug.” Controleer samen: “Ligt jouw getal tussen de twee gedrukte getallen eromheen?”',
        watch: 'Een antwoord als 3 op een lijn van 40 tot 60 laat zien dat het kind de gedrukte getallen niet gebruikt. Laat elk kind eerst het begingetal en de grootte van een sprong noemen. Wie het kan, wijst ook de getallen tussen de streepjes aan, zoals 45.',
      },
    },
    '2:number-line-not-from-zero#getallen-tot-100': {
      title: 'Vul de getallenlijn in',
      objective: 'De leerlingen zoeken uit met welke sprongen een getallenlijn telt (van 1, 2, 5 of 10) en schrijven de ontbrekende getallen in de vakjes.',
      note: {
        mistake: 'Kinderen gaan ervan uit dat elk streepje 1 is en schrijven gewoon het volgende telgetal. Als twee gedrukte getallen niet naast elkaar staan, delen ze het verschil niet over de streepjes.',
        words: 'Vraag: “Welke twee getallen staan er al? Hoeveel streepjes zitten ertussen? Met hoeveel springt de lijn dus?” Zeg: “Controleer je sprong bij het volgende gedrukte getal. Kom je daar precies uit?”',
        watch: 'Kijk of het kind de sprong vindt voordat het gaat invullen. Wie per één blijft tellen, legt twee gedrukte getallen op de lijn naast elkaar en telt de streepjes ertussen. Wie klaar is, maakt een lijn die met sprongen van 5 vanaf 35 telt.',
      },
    },
    '1:number-of-the-day#getallen-tot-100': {
      title: 'Getal van de dag tot 100',
      objective: 'De leerlingen laten één getal tot 100 op veel manieren zien: in tientallen en eenheden, op tienstroken, met turfjes, in woorden en met 10 meer en 10 minder.',
      note: {
        mistake: 'Kinderen vullen elk vak als een losse opdracht in en merken niet dat twee vakken elkaar tegenspreken: 47 in tientallen en eenheden, maar 46 turfjes. Bij het woord schrijven ze de eenheden en tientallen in de verkeerde volgorde.',
        words: 'Vraag na het blad: “Laten al jouw vakken hetzelfde getal zien? Bewijs het maar.” Zeg: “47 is vier tientallen en zeven eenheden. Laat me de tientallen zien op je tienstroken: vier volle stroken.” Lees het getal samen in woorden: zevenenveertig.',
        watch: 'Gebruik het blad als korte peiling: welk vak blijft leeg of komt als laatste? Dat vak vertelt wat je dit kind nu moet leren. Wie alles goed heeft, kiest morgen zelf het getal van de dag voor de klas.',
      },
    },
    '2:skip-count-5-10-100': {
      title: 'Tellen met sprongen van 5 en van 10',
      objective: 'De leerlingen tellen met sprongen van 5 tot en met 50 en met sprongen van 10 tot en met 100 en verbinden de stippen in die volgorde tot een tekening.',
      note: {
        mistake: 'Kinderen kennen het telrijtje vanaf het begin, maar kunnen niet vanuit het midden verder. Bij het verbinden pakken ze de dichtstbijzijnde stip, of ze lezen 15 en 50 als hetzelfde getal.',
        words: 'Zeg: “Zeg het getal waar je bent. Doe er in je hoofd 5 bij. Zoek dat getal en trek dan pas de lijn.” Tel samen met sprongen op het honderdveld en vraag: “Wat valt je op aan de eenheden?” Probeer ook met tien vanaf 3: “3, 13, 23 …”',
        watch: 'Stop een kind halverwege de tekening en vraag wat er nu komt. Wie het rijtje opnieuw vanaf 5 opzegt, kent een liedje; verder tellen vanaf 35 is de vaardigheid. Eindig met een mondelinge ronde die niet bij 0 begint, zoals “65, 70, 75 …”.',
      },
    },
    '1:skip-counting#getallen-tot-100': {
      title: 'De getallenlijn tot 100 in sprongen',
      objective: 'De leerlingen schrijven bij pijlen op een getallenlijn tot 100 het getal op, waarbij elk streepje 10 is of elk streepje 5 is en elk tweede getal al gegeven is.',
      note: {
        mistake: 'Kinderen tellen bij elk streepje 1 verder, ook als op het blad staat dat elk streepje 10 of 5 is. Op de lijn met vijftallen schrijven ze na 30 en 40 het getal 41 of 50 op het streepje ertussen.',
        words: 'Wijs aan en vraag: “Hoeveel is één streepje op deze lijn?” Tel samen hardop mee langs de lijn en stop bij een pijl: “… 30, 35, 40. Hoeveel verder is dit streepje?” Vraag: “Op welke cijfers eindigen de getallen als je met vijf telt?” (5 en 0)',
        watch: 'Kijk wie een rij controleert met het patroon: “Dit kan niet, het eindigt op 3.” Wijs ook een pijl in het midden aan, bij 65; wie alleen vanaf het begin kan tellen, kent een liedje, nog geen telling. Laat wie klaar is een lijn tekenen met sprongen van 2.',
      },
    },

    // ── Rekenen tot 100: tientallen en eenheden ─────────────────────────────────────────────────────────────────
    '1:mental-math-to-100': {
      title: 'Tientallen erbij en eraf',
      objective: 'De leerlingen tellen in hun hoofd tientallen bij een getal tot 100 of halen ze eraf, zoals 34 + 20 en 76 − 30, en zeggen dat alleen het cijfer van de tientallen verandert.',
      note: {
        mistake: 'Kinderen tellen de tientallen bij de eenheden: 34 + 20 = 36. Anderen tellen twintig keer één erbij en raken de tel kwijt. Bij een klein begingetal, zoals 12 + 50, schrijven sommigen 125 of 17.',
        words: 'Vraag: “Hoeveel tientallen zitten er in 34? Drie. Er komen twee tientallen bij. Hoeveel tientallen zijn het nu? En de eenheden?” Tel samen met tientallen vanaf het getal: “34, 44, 54.” Zeg: “Alleen de tientallen veranderen.”',
        watch: 'Kijk wie per één telt en wie het cijfer van de eenheden verandert. Een kind dat 30 + 20 weet maar 34 + 20 niet, legt het getal nog een paar keer met MAB en legt er hele tienstaven bij of haalt ze weg.',
      },
    },
    '1:mental-math-to-100#rekenen-tot-100': {
      title: 'Tientallen min tientallen',
      objective: 'De leerlingen strepen de tienstaven door die ze weghalen en schrijven op hoeveel er overblijft, bij sommen als 70 − 30 tot 100.',
      note: {
        mistake: 'Kinderen strepen het aantal staven door dat bij de uitkomst hoort in plaats van het aantal dat eraf gaat. Anderen rekenen 7 − 3 goed uit maar schrijven 4 in plaats van 40.',
        words: 'Zeg: “70 is zeven tienstaven. Er gaan er drie af. Streep er drie door.” Vraag: “Hoeveel staven blijven er over? Hoeveel is dat?” Laat ze zeggen: “Zeven tientallen min drie tientallen is vier tientallen: 40.”',
        watch: 'Kijk of het aantal doorgestreepte staven klopt met het tweede getal van de som. Wie 4 schrijft in plaats van 40, telt de overgebleven staven nog eens per tien: “10, 20, 30, 40.” Wie het vlot kan, rekent 90 − 60 zonder staven en zegt de bijbehorende kleine som erbij.',
      },
    },
    '1:mental-math-to-100#rekenen-tot-100-2': {
      title: 'Eenheden erbij en eraf',
      objective: 'De leerlingen tellen in hun hoofd eenheden bij een getal tot 100 of halen ze eraf zonder over het tiental te gaan, zoals 43 + 5 en 68 − 4, en zeggen dat alleen de eenheden veranderen.',
      note: {
        mistake: 'Kinderen veranderen het cijfer van de tientallen mee en maken van 43 + 5 een 93 of 98. Anderen tellen vanaf 1 of vanaf 40 en verliezen de tel.',
        words: 'Zeg: “43 + 5. Kijk naar de eenheden: 3 + 5 = 8. De tientallen blijven staan.” Vraag: “Welke kleine som zit erin?” Laat ze zeggen: “Vier tientallen blijven vier tientallen.”',
        watch: 'Kijk wie de kleine som herkent en wie telt. Wie het tientallen-cijfer verandert, legt het getal met MAB en voegt alleen losse blokjes toe of haalt ze weg. Dit blad blijft binnen het tiental; let daarom al op wie bij 47 + 5 zou vastlopen, dat komt in de volgende les.',
      },
    },
    '1:mental-math-to-100#rekenen-tot-100-3': {
      title: 'Optellen over het tiental',
      objective: 'De leerlingen tellen eenheden bij een getal tot 100 op over het tiental heen door eerst naar het volgende tiental te springen en dan de rest, zoals 38 + 5 = 38 + 2 + 3.',
      note: {
        mistake: 'Kinderen tellen de eenheden op en vergeten dat er een nieuw tiental ontstaat: 38 + 5 = 313 of 33. Anderen springen niet naar het tiental maar tellen per één verder en komen er één naast.',
        words: 'Vraag: “Hoeveel heb je nodig om van 38 naar 40 te komen?” Zeg: “Eerst 2 naar het tiental, dan de rest: 3. Van 40 is dat 43.” Laat ze de splitsing van 5 in 2 en 3 hardop zeggen, net als bij rekenen tot 20.',
        watch: 'Kijk of het kind weet hoeveel er nodig is tot het volgende tiental; dat is de sleutel. Wie twijfelt, oefent eerst “hoeveel tot 40, tot 70, tot 90”. Wie het vlot kan, doet de minsom terug over het tiental: 43 − 5, eerst naar 40.',
      },
    },
    '1:mental-math-to-100#rekenen-tot-100-4': {
      title: 'Tientallen en eenheden apart optellen',
      objective: 'De leerlingen splitsen twee getallen tot 100 in tientallen en eenheden, tellen de tientallen en de eenheden apart op en zetten de twee uitkomsten samen, zoals 34 + 25 = 50 + 9.',
      note: {
        mistake: 'Kinderen zetten de twee uitkomsten naast elkaar en schrijven 509 in plaats van 59. Anderen tellen een tiental bij de eenheden op, zodat 30 + 20 en 4 + 5 samen 54 worden.',
        words: 'Zeg: “Eerst de tientallen: 30 + 20 = 50. Dan de eenheden: 4 + 5 = 9. Nu samen: 50 en 9 is 59.” Vraag: “Is 59 meer of minder dan 100? Kan 509 dan kloppen?” Laat de twee getallen eerst met MAB leggen en de staven bij elkaar schuiven.',
        watch: 'Kijk naar de laatste stap: zet het kind tientallen en eenheden goed samen? Als de eenheden samen 10 of meer zijn, gaat er vaak iets mis; laat dan zien dat er een nieuw tiental bij komt. Wie het vlot kan, zegt de som in één keer: “34 + 25, dat is 59.”',
      },
    },
    '2:add-with-blocks': {
      title: 'Optellen met MAB',
      objective: 'De leerlingen tellen twee getallen tot 100 op die met MAB (tienstaven en blokjes) zijn getekend, zonder over het tiental te gaan, en schrijven de uitkomst op.',
      note: {
        mistake: 'Kinderen tellen alle staven en blokjes per één, ook de staven, en verliezen de tel. Anderen schrijven het aantal staven en het aantal blokjes los op en lezen de uitkomst verkeerd voor door de Nederlandse volgorde: 4 staven en 7 blokjes wordt “vierenzeventig”.',
        words: 'Zeg: “Eerst de staven bij elkaar: hoeveel tientallen zijn het? Dan de blokjes: hoeveel eenheden?” Vraag: “Hoe schrijf je dat? Welk cijfer komt vooraan?” Zeg het getal samen: “zeven en veertig: zevenenveertig, en je schrijft eerst de 4.”',
        watch: 'Laat de som eerst met echt MAB leggen; het blad komt na de handen. Kijk wie de staven per tien telt en wie ze per één telt. Dit blad gaat nooit over het tiental; dat komt in de volgende les.',
      },
    },
    '2:add-with-blocks#rekenen-tot-100': {
      title: 'Optellen met MAB over het tiental',
      objective: 'De leerlingen tekenen twee getallen tot 100 in het schema (een streep voor elk tiental, een stip voor elke eenheid), wisselen tien stippen in voor een nieuwe streep en schrijven de tientallen, de eenheden en de uitkomst op.',
      note: {
        mistake: 'Kinderen omcirkelen tien stippen maar tekenen de nieuwe streep niet, of ze tekenen de streep en tellen de omcirkelde stippen toch nog mee. Zo wordt 36 + 27 een 53, een 73 of zelfs 513.',
        words: 'Zeg: “Zijn er tien stippen of meer? Omcirkel er tien. Die tien zijn samen één tiental: teken er een streep voor.” Vraag: “Hoeveel stippen liggen er nog los? Hoeveel strepen heb je nu?” Laat ze de inwisseling ook met echte blokjes en een tienstaaf doen.',
        watch: 'Kijk bij elke som of het aantal strepen na het inwisselen één meer is. Antwoorden met drie cijfers laten een gemiste inwisseling zien. Wie het vlot kan, tekent niet meer alle stippen en zegt: “6 en 7 is 13, dat is een tiental en 3.”',
      },
    },
    '2:subtract-with-blocks': {
      title: 'Aftrekken met MAB: een tiental inwisselen',
      objective: 'De leerlingen trekken getallen tot 100 af in het schema, beslissen of er genoeg eenheden zijn, wisselen zo nodig een tiental in voor tien eenheden en schrijven op wat overblijft; op het tweede blad halen ze blokken weg zonder inwisselen.',
      note: {
        mistake: 'Als er te weinig eenheden zijn, trekken kinderen het kleine cijfer van het grote af: 52 − 17 wordt 45. Anderen zeggen dat het niet kan. Na het inwisselen vergeten ze de doorgestreepte streep, zodat de tientallen één te veel blijven.',
        words: 'Zeg: “Ik moet er 7 eenheden af halen en ik heb er maar 2. Ik wissel een tiental in voor tien eenheden. Nu heb ik er 12.” Vraag: “Hoeveel tientallen heb je nog na het inwisselen?” Laat ze eerst het ja/nee-vakje invullen: “Zijn er genoeg eenheden?”',
        watch: 'Controleer de sommen waarin het tweede getal meer eenheden heeft. Wie het verschil van de cijfers opschrijft, breekt een paar keer een echte tienstaaf in losse blokjes. Het blad met blokken weghalen heeft geen inwisseling; gebruik het om te zien wie aftrekken met MAB al vlot kan.',
      },
    },

    // ── De lege getallenlijn ────────────────────────────────────────────────────────────────────────────────────
    '1:open-number-line': {
      title: 'Springen op de lege getallenlijn',
      objective: 'De leerlingen tekenen bij plus- en minsommen tot 100 hun sprongen op een lege getallenlijn: ze zetten het begingetal neer, springen met tientallen en eenheden en schrijven het antwoord op.',
      note: {
        mistake: 'Kinderen springen bij een minsom de verkeerde kant op, of ze tekenen heel veel sprongetjes van één en raken de tel kwijt. Sommigen schrijven de grootte van de laatste sprong als antwoord, in plaats van het getal waar ze uitkomen.',
        words: 'Zeg: “Zet eerst het begingetal op de lijn. Spring dan met tientallen, daarna met eenheden.” Vraag bij elke sprong: “Hoe groot is deze sprong? Waar kom je uit?” Laat ze het getal onder elke landing schrijven: “Plus springt naar rechts, min springt naar links.”',
        watch: 'Kijk of de kinderen grote sprongen maken of nog per één springen. De lijn hoeft niet op schaal; een sprong van 10 mag gewoon groter getekend zijn dan een sprong van 3. Wie het vlot kan, maakt dezelfde som met minder sprongen, bijvoorbeeld 35 + 29 als 35 + 30 − 1.',
      },
    },
    '1:open-number-line#lege-getallenlijn': {
      title: 'Optellen op de lege getallenlijn',
      objective: 'De leerlingen tellen twee getallen tot 100 op door op de lege getallenlijn eerst met de tientallen en dan met de eenheden te springen, ook over het tiental heen.',
      note: {
        mistake: 'Kinderen springen het tweede getal in één keer maar schrijven een landingsgetal dat niet klopt, of ze springen eerst de eenheden en lopen vast bij de tiental-overgang. Bij 47 + 26 komen ze uit op 63 omdat ze het nieuwe tiental vergeten.',
        words: 'Zeg: “47 staat op de lijn. Eerst 20 erbij: 67. Dan 6 erbij. Hoeveel tot 70? 3. Dan nog 3: 73.” Vraag: “Heb je het hele tweede getal gesprongen? Tel je sprongen eens op.”',
        watch: 'Controleer of de sprongen samen het tweede getal zijn. Een kind dat de eenheden over het tiental in twee stukjes splitst (3 en 3), rekent slim; laat het dat aan de klas uitleggen. Wie nog vastloopt, gebruikt een paar dagen de getallenlijn met tientallen gedrukt.',
      },
    },
    '1:open-number-line#lege-getallenlijn-2': {
      title: 'Aftrekken op de lege getallenlijn',
      objective: 'De leerlingen trekken getallen tot 100 van elkaar af door op de lege getallenlijn terug te springen, eerst met de tientallen en dan met de eenheden, ook over het tiental terug.',
      note: {
        mistake: 'Kinderen springen naar rechts omdat ze dat bij optellen deden, of ze springen goed terug maar schrijven het tweede getal of de laatste sprong als antwoord. Bij 63 − 28 vergeten ze dat het terugspringen over 60 heen gaat.',
        words: 'Zeg: “Bij min spring je terug, naar links.” Doe het voor: “63, 20 terug is 43. Dan 8 terug: eerst 3 naar 40, dan nog 5: 35.” Vraag: “Waar kom je uit? Dat getal is je antwoord.”',
        watch: 'Kijk naar de richting van de pijltjes boven de sprongen. Wie het vlot kan, probeert een andere route: 63 − 30 + 2. Laat dat kind vertellen waarom je er 2 bij moet doen.',
      },
    },
    '1:mental-math-to-100#lege-getallenlijn': {
      title: 'Hoofdrekenen tot 100',
      objective: 'De leerlingen rekenen plus- en minsommen tot 100 uit hun hoofd uit door aan de tientallen en de eenheden te denken, en schrijven het antwoord in het vakje.',
      note: {
        mistake: 'Kinderen zetten de tientallen en eenheden door elkaar: 52 − 7 wordt 55 omdat ze 7 − 2 rekenen. Anderen vergeten bij optellen over het tiental het nieuwe tiental.',
        words: 'Vraag bij elke som: “Hoe zou jij springen op de lege getallenlijn?” Zeg: “Denk eerst aan de tientallen, dan aan de eenheden. Moet je over een tiental?” Laat een paar kinderen hun manier hardop vertellen.',
        watch: 'Laat kinderen die vastlopen de lijn er klein naast tekenen; dat is geen terugval maar een hulp. Noteer welke soort som nog misgaat (min over het tiental is meestal de lastigste) en neem die op in de dagelijkse routine.',
      },
    },
    '2:add-sub-within-100-practice': {
      title: 'Rekenpiramide en rekendoolhof tot 100',
      objective: 'De leerlingen vullen een rekenpiramide tot 100 in vanaf de onderste rij en volgen in het rekendoolhof de weg van de kiepwagen naar de kraan door bij elk bord plus of min tot 100 te rekenen.',
      note: {
        mistake: 'Kinderen tellen de tientallen en de eenheden op en vergeten het nieuwe tiental: 28 + 15 wordt 33. In het doolhof neemt één fout de hele weg mee, en ze gaan niet terug om die fout te zoeken.',
        words: 'Zeg bij de piramide: “Elke steen is de som van de twee stenen eronder.” Zeg bij het doolhof: “Je begint met het getal van de kiepwagen. Schrijf na elk bord het nieuwe getal in het vakje.” Vraag als de weg niet uitkomt: “Bij welk bord ging het mis? Reken dat bord nog eens na.”',
        watch: 'Kijk of de kinderen hun tussengetallen opschrijven; zonder die getallen kun je de fout niet terugvinden. Wie op het getal van de kraan uitkomt, controleert nog één bord met de lege getallenlijn. Een kind dat klaar is, bedenkt een eigen doolhof van drie borden.',
      },
    },

    // ── Verhaaltjessommen tot 100 ───────────────────────────────────────────────────────────────────────────────
    '2:two-step-word-problems': {
      title: 'Vraag, som, antwoord met het strokenmodel',
      objective: 'De leerlingen lezen een verhaaltjessom tot 100, zetten de twee bekende getallen en een vraagteken in het strokenmodel, schrijven een som en een antwoord, en bedenken zelf een vraag als die ontbreekt.',
      note: {
        mistake: 'Kinderen pakken de twee getallen uit het verhaal en tellen ze altijd op, ook als er iets weg gaat. Bij een verhaal zonder vraag schrijven ze meteen een som, zonder te weten wat ze uitrekenen.',
        words: 'Laat ze bij elk verhaal drie dingen zeggen: “Wat weet ik? Wat wil ik weten? Welke som past erbij?” Zeg bij het strokenmodel: “De lange strook is het geheel. De stukken eronder zijn de delen. Waar komt het vraagteken?” Vraag bij het antwoord: “Past jouw antwoord in het verhaal?”',
        watch: 'Kijk of het vraagteken op de goede plek in de strook staat; dat laat zien of het kind het verhaal begrijpt. Lees met kinderen die moeite hebben met lezen het verhaal voor, want het gaat hier om rekenen. Wie klaar is, bedenkt een tweede vraag bij hetzelfde verhaal.',
      },
    },
    '2:two-step-word-problems#verhaaltjessommen-tot-100': {
      title: 'Hoeveel waren er eerst?',
      objective: 'De leerlingen lossen verhaaltjessommen tot 100 op waarin het begin onbekend is, zetten de bekende getallen en het vraagteken in het strokenmodel en schrijven een som en het antwoord.',
      note: {
        mistake: 'Er staat “erbij” of “kwijt” in het verhaal, dus kinderen rekenen in die richting: “Ze kreeg er 15 bij en had toen 42” wordt 42 + 15. Ze merken niet dat het onbekende getal het begin is.',
        words: 'Vraag: “Weten we hoeveel er aan het begin waren? Waar staat dan het vraagteken?” Zeg: “Het geheel is 42. Eén deel is 15. Het andere deel is het begin.” Laat ze het verhaal na het rekenen opnieuw vertellen met hun antwoord erin: “Ze had er 27 en kreeg er 15 bij. Dat is 42.”',
        watch: 'Kijk of het vraagteken aan het begin van de strook staat. Het terugvertellen met het antwoord is de beste controle; laat elk kind dat bij minstens één verhaal doen. Wie het vlot kan, verzint zelf een verhaal waarin het begin onbekend is.',
      },
    },
    '2:two-step-word-problems#verhaaltjessommen-tot-100-2': {
      title: 'Vergelijken met twee stroken',
      objective: 'De leerlingen lossen vergelijkingsverhalen tot 100 op (hoeveel meer, hoeveel minder) met twee stroken en een stippelstuk voor het verschil, en schrijven een som en het antwoord.',
      note: {
        mistake: 'Bij “hoeveel meer” schrijven kinderen het grootste getal als antwoord, of ze tellen de twee getallen op omdat er “meer” staat. Het stippelstuk vullen ze met een van de twee getallen.',
        words: 'Wijs de twee stroken aan: “Deze strook is van Sem, deze van Noor. Waar zijn ze even lang? Het stippelstuk is wat Noor meer heeft.” Vraag: “Is het verschil een deel of het geheel?” Zeg: “Meer of minder: het verschil vind je met een minsom of door op te tellen tot het grootste getal.”',
        watch: 'Kijk of het kind het vraagteken in het stippelstuk zet. Wie dat goed doet, mag kiezen tussen aftrekken en optellen tot het grootste getal; beide zijn goed. Laat twee kinderen met een verschillende aanpak hun som naast elkaar zetten.',
      },
    },
    '2:two-step-word-problems#verhaaltjessommen-tot-100-3': {
      title: 'Verhaaltjessommen in twee stappen',
      objective: 'De leerlingen lossen verhaaltjessommen tot 100 in twee stappen op: ze rekenen eerst de eerste stap uit, gebruiken die uitkomst in de tweede stap en schrijven de getallen in de vakjes.',
      note: {
        mistake: 'Kinderen doen alleen de eerste stap en schrijven die uitkomst als antwoord. Anderen rekenen met alle getallen uit het verhaal in één som, zodat ze optellen wat ze hadden moeten aftrekken.',
        words: 'Vraag: “Wat moet je eerst weten voordat je de vraag kunt beantwoorden?” Zeg: “Reken eerst de eerste stap uit en schrijf die op. Dat getal neem je mee naar de tweede stap.” Vraag aan het eind: “Geeft je antwoord nu echt antwoord op de vraag?”',
        watch: 'Kijk of het vakje van de eerste stap gevuld is; daar zie je waar het misgaat. Laat kinderen die vastlopen het verhaal met een strook per stap tekenen. Wie het vlot kan, vertelt het verhaal na met beide uitkomsten erin.',
      },
    },

    // ── Figuren, blokken en symmetrie ───────────────────────────────────────────────────────────────────────────
    '2:2d-attributes': {
      title: 'Vlakke figuren sorteren op zijden',
      objective: 'De leerlingen tellen de zijden van vlakke figuren en trekken van elke figuur een lijn naar het aantal zijden, ook bij figuren die niet regelmatig zijn.',
      note: {
        mistake: 'Kinderen herkennen de bekende figuren aan hun vorm en raken in de war bij een onregelmatige figuur: een vijfhoek die er niet netjes uitziet, is voor hen “geen vijfhoek”. In een figuur met een deuk slaan ze een zijde over.',
        words: 'Zeg: “Zet een stip bij de zijde waar je begint. Tel elke rechte zijde, rondom, tot je weer bij je stip bent.” Vraag: “Is dit ook een vijfhoek? Hoeveel zijden heeft hij? Hoeveel hoekpunten?” Gebruik de woorden zijde, hoekpunt, driehoek, vierhoek, vijfhoek, zeshoek.',
        watch: 'Kijk of het kind een begin-stip zet en rondom telt. Wie aan de vorm blijft hangen, krijgt een scheve vierhoek en een vierkant naast elkaar en telt bij allebei de zijden. Wie het vlot kan, tekent zelf een vreemde zeshoek op ruitjespapier.',
      },
    },
    '2:solids-in-real-life#figuren-en-symmetrie': {
      title: 'Ruimtefiguren om ons heen',
      objective: 'De leerlingen trekken een lijn van een bol, kubus, balk, cilinder, kegel en piramide naar een voorwerp uit het dagelijks leven met dezelfde vorm.',
      note: {
        mistake: 'Kinderen kiezen op kleur of grootte, of op één kenmerk: alles met een punt is een kegel, zodat piramide en kegel door elkaar lopen. Een blikje dat op zijn kant ligt, zien ze niet als cilinder. Sommigen noemen een bal een cirkel en een doos een vierkant.',
        words: 'Zeg: “Een cirkel is plat, een bol kun je vastpakken.” Vraag: “Heeft hij een punt? Rolt hij? Heeft hij platte vlakken?” Laat echte voorwerpen uit de klas rondgaan: een tennisbal, een melkpak, een blikje, een feesthoedje.',
        watch: 'Luister of de kinderen de namen van de ruimtefiguren gebruiken of de platte namen. Wie twijfelt tussen kegel en piramide, telt de punten en kijkt naar de grondvlakken: rond of met hoeken. Wie klaar is, zoekt in de klas nog drie voorwerpen bij één figuur.',
      },
    },
    '2:3d-faces-edges-vertices': {
      title: 'Vlakken, ribben en hoekpunten',
      objective: 'De leerlingen tellen de platte vlakken, de ribben en de hoekpunten van ruimtefiguren zoals de kubus, de balk en de piramide en schrijven de aantallen op.',
      note: {
        mistake: 'Kinderen tellen alleen wat ze op de tekening zien: drie vlakken van een kubus. Als ze rondom tellen, raken ze de tel kwijt en tellen een ribbe twee keer. Ze zeggen “kant” voor een vlak én voor een ribbe.',
        words: 'Zeg: “Een vlak is plat, je kunt er je hand op leggen. Een ribbe is waar twee vlakken elkaar raken. Een hoekpunt is waar ribben samenkomen.” Vraag: “Welke vlakken zie je niet op de tekening? Hoeveel zitten er achter en onder?”',
        watch: 'Laat de kinderen eerst een echte kubus en balk in de hand nemen en met een stift of een stukje plakband elk geteld vlak of elke ribbe markeren. Kijk wie op de tekening alleen de zichtbare delen telt. Wie het vlot kan, vergelijkt kubus en balk: “Wat is hetzelfde, wat is anders?”',
      },
    },
    '2:symmetry-line': {
      title: 'Is het een spiegellijn?',
      objective: 'De leerlingen beslissen of een stippellijn een tekening in twee spiegelbeeldige helften verdeelt en omcirkelen het plaatje dat aan beide kanten gelijk is.',
      note: {
        mistake: 'Kinderen denken dat elke lijn die een figuur in twee even grote stukken deelt, een spiegellijn is. De schuine lijn door een rechthoek maakt twee gelijke helften die niet op elkaar vallen als je vouwt, en toch omcirkelen ze het vinkje.',
        words: 'Zeg: “Een spiegellijn is een vouwlijn. Vouw je langs de lijn, dan valt de ene helft precies op de andere.” Vraag: “Als je hier een spiegel zet, zie je dan de andere helft?” Laat een rechthoek van papier langs de schuine lijn vouwen.',
        watch: 'Houd een spiegeltje of papier om te vouwen bij de hand. Kijk wie bij de schuine lijn twijfelt en het dan uitprobeert. Wie het vlot kan, zoekt in de klas iets met een spiegellijn en iets zonder.',
      },
    },
    '2:symmetry-complete': {
      title: 'Maak de spiegeltekening af',
      objective: 'De leerlingen trekken de stippelhelft van een tekening over en kleuren in een rooster de hokjes aan de andere kant van de spiegellijn, zodat het plaatje gespiegeld wordt.',
      note: {
        mistake: 'In het rooster schuiven kinderen de helft over de lijn in plaats van die te spiegelen: een hokje dat twee plaatsen van de lijn af ligt, kleuren ze twee plaatsen van de rand. Bij het overtrekken volgen ze de lijn zonder te zien dat elk deel een partner aan de overkant heeft.',
        words: 'Zeg: “Tel vanaf de spiegellijn. Ligt dit hokje twee hokjes van de lijn, dan ligt zijn spiegelbeeld ook twee hokjes van de lijn, aan de andere kant.” Vraag bij het overtrekken: “Welk deel hoort bij dit deel aan de overkant?”',
        watch: 'Kijk of het kind vanaf de spiegellijn telt of vanaf de rand. Een spiegeltje op de lijn laat meteen zien of het klopt. Wie klaar is, maakt in een leeg rooster een eigen halve tekening voor een buurman.',
      },
    },
    '2:tangram-orientation': {
      title: 'Tangram: welke oplossing past op de schaduw?',
      objective: 'De leerlingen vergelijken tangramfiguren met een schaduw en omcirkelen de oplossing die er precies zo ligt, niet gedraaid en niet gespiegeld.',
      note: {
        mistake: 'Kinderen kiezen de eerste figuur die uit dezelfde stukken bestaat. Een gedraaide of gespiegelde figuur is voor hen “hetzelfde”, want tot nu toe bleef een gedraaide vorm altijd dezelfde vorm.',
        words: 'Zeg: “Hier moet de figuur precies zo liggen als de schaduw. Gedraaid of gespiegeld telt niet.” Vraag: “Waar wijst de punt van de grote driehoek? En in de schaduw?” Laat ze één stuk tegelijk vergelijken.',
        watch: 'Kijk of het kind één herkenbaar stuk kiest en dat in alle oplossingen opzoekt; dat is een goede aanpak. Leg echte tangramstukken klaar voor wie twijfelt. Wie het vlot kan, legt de schaduw zelf na met de stukken.',
      },
    },

    // ── Keersommen en de tafels van 1 tot en met 5 en 10 ───────────────────────────────────────────────────────
    '2:equal-groups-times': {
      title: 'Van herhaald optellen naar keer',
      objective: 'De leerlingen tellen gelijke groepen, maken de herhaalde optelling af en schrijven de keersom erbij, zoals 4 + 4 + 4 = 12 en 3 × 4 = 12.',
      note: {
        mistake: 'Kinderen halen het aantal groepen en het aantal in een groep door elkaar: 3 groepen van 4 wordt 3 + 4 of 3 + 3 + 3 + 3. Of ze tellen alle plaatjes één voor één en kijken niet naar de ringen.',
        words: 'Zeg: “Hoeveel groepen zijn er? Hoeveel zitten er in elke groep?” Lees de keersom als een zin: “3 keer 4: drie groepjes van vier.” Zeg: “Het eerste getal is hoe vaak, het tweede is hoeveel in elke groep.”',
        watch: 'Kijk of de herhaalde optelling evenveel termen heeft als er groepen zijn. Laat wie twijfelt de groepjes met fiches leggen in bakjes. Wie het vlot kan, bedenkt bij 5 × 2 een eigen plaatje.',
      },
    },
    '2:arrays': {
      title: 'Rijen en kolommen',
      objective: 'De leerlingen tellen de rijen en kolommen van een rooster, maken de keersom af en omcirkelen het rooster dat bij een keersom past.',
      note: {
        mistake: 'Kinderen weten niet welke kant een rij is en welke een kolom. Ze tellen alle stippen per één, of ze tellen langs twee randen en slaan de stip in de hoek de tweede keer over, zodat een rooster van 3 bij 5 “3 rijen en 4 kolommen” wordt.',
        words: 'Zeg: “Een rij loopt van links naar rechts, zoals de kinderen naast elkaar in de rij. Een kolom gaat van boven naar beneden.” Vraag: “Hoeveel rijen? Hoeveel zitten er in elke rij?” Lees de som: “3 rijen van 5: 3 keer 5.”',
        watch: 'Laat wie twijfelt een rij omkaderen met een kleur. Bij het kiezen van een rooster: kijk of het kind beide getallen controleert of alleen één. Wie klaar is, tekent zelf een rooster bij 4 × 3.',
      },
    },
    '2:arrays#keersommen-en-tafels': {
      title: 'Rijen en kolommen van vierkanten',
      objective: 'De leerlingen verdelen met een liniaal een rechthoek in vierkanten door lijnen van streepje naar streepje te trekken, schrijven op hoeveel rijen en kolommen er zijn en tellen de vierkanten rij voor rij op.',
      note: {
        mistake: 'Kinderen trekken de lijnen niet van streepje naar streepje, zodat de vierkanten ongelijk worden en ze verkeerd tellen. Anderen tellen bij het optellen elke rij opnieuw vanaf 1 in plaats van steeds hetzelfde getal erbij te doen.',
        words: 'Zeg: “Leg je liniaal precies op twee streepjes tegenover elkaar en trek dan pas de lijn.” Vraag: “Hoeveel vierkanten zitten in één rij? Hoeveel rijen zijn er?” Tel samen rij voor rij: “5, 10, 15. Dat is 3 keer 5.”',
        watch: 'Kijk eerst naar de lijnen: zijn de vierkanten even groot? Wie scheef trekt, oefent het met een liniaal op ruitjespapier. Wie het optellen per rij vlot doet, schrijft de keersom erbij zonder te tellen.',
      },
    },
    '2:skip-count-3-4': {
      title: 'Tellen met sprongen van 3 en van 4',
      objective: 'De leerlingen tellen met sprongen van 3 en met sprongen van 4 en schrijven de ontbrekende getallen in de telrijen.',
      note: {
        mistake: 'Bij sprongen van 3 en 4 zit er geen makkelijk patroon in de eenheden, dus kinderen tellen op hun vingers en komen er één naast. Eén fout neemt de rest van de rij mee.',
        words: 'Zeg: “Zeg het getal waar je bent en doe er 3 bij. Controleer met het getal dat al gegeven is.” Tel samen hardop en klap bij elke sprong. Vraag: “Welk getal komt na 12 als je met 4 telt? Hoe weet je dat?”',
        watch: 'Kijk of het kind de gegeven getallen gebruikt om zichzelf te controleren. Wie het rijtje van 4 vlot kan, ziet dat het telkens het dubbele van het rijtje van 2 is. Laat de telrijen terugkomen in de dagelijkse rekenroutine.',
      },
    },
    '3:mult-number-line': {
      title: 'Keersprongen op de getallenlijn',
      objective: 'De leerlingen laten een keersom zien als gelijke sprongen vanaf 0 op de getallenlijn en schrijven bij elke sprong het getal op waar ze landen.',
      note: {
        mistake: 'Kinderen schrijven onder elke landing het nummer van de sprong (1, 2, 3) en niet het getal waar ze landen. Of ze beginnen de eerste sprong bij 1, zodat elke landing er één te veel is.',
        words: 'Zeg: “We beginnen altijd bij 0. Elke sprong is even groot.” Vraag: “Waar land je na de eerste sprong? Na de tweede?” Laat ze zeggen: “Drie sprongen van 4: 4, 8, 12. 3 keer 4 is 12.”',
        watch: 'Kijk of de eerste sprong bij 0 begint. Wie het nummer van de sprong opschrijft, zet het aantal sprongen boven de boogjes en de landingen eronder. Wie het vlot kan, vertelt welke keersom bij een getekende lijn hoort.',
      },
    },
    '3:commutative': {
      title: 'Draai het om: 3 × 4 = 4 × 3',
      objective: 'De leerlingen zien dat een gedraaid rooster hetzelfde totaal heeft en maken bij beide roosters de keersom af, zoals 3 × 4 = 12 en 4 × 3 = 12.',
      note: {
        mistake: 'Kinderen tellen beide roosters opnieuw als twee aparte opgaven en zien niet dat de totalen gelijk zijn. Sommigen denken dat 3 × 7 en 7 × 3 twee verschillende sommen zijn die je allebei moet leren.',
        words: 'Laat een rooster van papier zien en draai het een kwartslag: “Zijn er stippen bij gekomen of weggegaan?” Zeg: “3 rijen van 4 of 4 rijen van 3: het zijn er evenveel. Dat noemen we een wisselsom.” Vraag: “Welke van de twee kun jij het makkelijkst uitrekenen?”',
        watch: 'Kijk of het kind bij het tweede rooster opnieuw telt of meteen het eerste totaal gebruikt. Leg uit dat de tafels daardoor de helft minder werk zijn. Wie het vlot kan, noemt bij een tafelsom meteen de wisselsom.',
      },
    },
    '3:times-tables': {
      title: 'De tafel van 2',
      objective: 'De leerlingen rekenen de sommen van de tafel van 2 uit hun hoofd uit en schrijven het antwoord in het vakje.',
      note: {
        mistake: 'Kinderen tellen bij elke som opnieuw vanaf het begin van de tafel en raken rond 6 × 2 of 7 × 2 de tel kwijt. Sommigen verwisselen 2 × 7 met 2 + 7.',
        words: 'Zeg: “De tafel van 2 is verdubbelen. 7 keer 2 is het dubbele van 7.” Vraag: “Welke dubbelen ken je al uit je hoofd?” Zeg de tafel samen op, ook door elkaar: “5 keer 2? 8 keer 2?”',
        watch: 'Noteer welke sommen een kind nog uittelt en neem die op in de dagelijkse tafelroutine. Zet geen tijd op het blad. Wie de tafel van 2 vlot kent, bekijkt de antwoorden: “Wat valt je op?” (allemaal even)',
      },
    },
    '3:times-tables#keersommen-en-tafels': {
      title: 'De tafel van 10',
      objective: 'De leerlingen rekenen de sommen van de tafel van 10 uit hun hoofd uit en schrijven het antwoord in het vakje.',
      note: {
        mistake: 'Kinderen schrijven bij 6 × 10 een 16 of 610, omdat ze het getal en de tien naast elkaar zetten. Anderen tellen met tientallen vanaf 10 en lopen bij de hogere sommen vast.',
        words: 'Zeg: “6 keer 10 is zes tientallen. Hoeveel is dat?” Leg zes tienstaven neer en tel samen: “10, 20, 30, 40, 50, 60.” Vraag: “Wat is hetzelfde aan alle antwoorden?” (Ze eindigen op 0.)',
        watch: 'Kijk of het kind de tienstaven uit de les over tientallen gebruikt in zijn uitleg. Wie het vlot kan, maakt de brug naar de tafel van 5: “5 keer 6 is de helft van 10 keer 6.”',
      },
    },
    '3:times-tables#keersommen-en-tafels-2': {
      title: 'De tafel van 5',
      objective: 'De leerlingen rekenen de sommen van de tafel van 5 uit hun hoofd uit en schrijven het antwoord in het vakje.',
      note: {
        mistake: 'Kinderen tellen met vijf vanaf het begin en raken de tel kwijt rond de zesde of zevende sprong. Ze verwisselen buren: 6 × 5 wordt 35.',
        words: 'Zeg: “De tafel van 5 is de helft van de tafel van 10. 10 keer 6 is 60, dus 5 keer 6 is 30.” Vraag: “Op welke cijfers eindigen de antwoorden?” (0 en 5) Gebruik de klok: elke 5 minuten is één sprong van de grote wijzer.',
        watch: 'Kijk wie de helft van de tafel van 10 gebruikt en wie telt. Noteer de sommen die een kind nog uittelt voor de dagelijkse routine. Wie het vlot kan, rekent 7 × 5 en 5 × 7 en legt uit waarom die gelijk zijn.',
      },
    },
    '3:times-tables#keersommen-en-tafels-3': {
      title: 'De tafel van 3',
      objective: 'De leerlingen rekenen de sommen van de tafel van 3 uit hun hoofd uit en schrijven het antwoord in het vakje.',
      note: {
        mistake: 'De antwoorden van de tafel van 3 hebben geen makkelijk eindpatroon, dus kinderen tellen met drie op hun vingers en komen er één naast. 6 × 3 en 3 × 6 voelen als twee nieuwe sommen.',
        words: 'Zeg: “Gebruik een som die je al weet. 5 keer 3 is 15. 6 keer 3 is één drietal meer: 18.” Vraag: “Welke som uit de tafel van 2 of 5 helpt je hier?” Zeg de tafel samen op met een klap bij elk antwoord.',
        watch: 'Kijk welke steunsommen een kind gebruikt (2 × 3, 5 × 3, 10 × 3). Noteer de sommen die nog niet vlot gaan. Wie klaar is, ziet dat de tafel van 3 en de telrij van 3 dezelfde getallen zijn.',
      },
    },
    '3:times-tables#keersommen-en-tafels-4': {
      title: 'De tafel van 4',
      objective: 'De leerlingen rekenen de sommen van de tafel van 4 uit hun hoofd uit en schrijven het antwoord in het vakje.',
      note: {
        mistake: 'Kinderen tellen met vier vanaf 0 en lopen bij 7 × 4 en 8 × 4 vast. Ze verwisselen 6 × 4 en 4 × 6 niet en rekenen beide opnieuw uit.',
        words: 'Zeg: “De tafel van 4 is het dubbele van de tafel van 2. 7 keer 2 is 14, dus 7 keer 4 is 28.” Vraag: “Welke som van de tafel van 2 hoort bij deze som?” Laat het dubbelen hardop zeggen.',
        watch: 'Kijk wie de tafel van 2 verdubbelt en wie telt. De tafels van 1 tot en met 5 en 10 moeten aan het eind van groep 4 vlot gaan; noteer per kind wat nog ontbreekt. Wie het vlot kan, gebruikt hetzelfde trucje voor 8 × 4: “het dubbele van 8 × 2”.',
      },
    },

    // ── Meten in centimeter en meter ────────────────────────────────────────────────────────────────────────────
    '2:measure-with-ruler': {
      title: 'Meten met de liniaal',
      objective: 'De leerlingen lezen op een liniaal af hoeveel eenheden lang een voorwerp is dat bij 0 begint en schrijven de lengte op.',
      note: {
        mistake: 'Kinderen tellen de streepjes in plaats van de afstanden ertussen: ze zeggen “één” bij de 0 en komen er één te veel uit. Met een echte liniaal leggen ze het voorwerp tegen de rand van de liniaal of tegen de 1, niet tegen de 0.',
        words: 'Zeg: “We meten de afstand, niet de streepjes. Bij 0 heb je nog niets gemeten.” Vraag: “Waar begint het voorwerp? Waar houdt het op? Welk getal staat daar?” Laat ze een vinger van 0 naar 1 schuiven: “Dat is één eenheid.”',
        watch: 'Het blad meet in eenheden. Laat daarna met een echte liniaal in centimeters meten en zeg erbij: “Op een echte liniaal is elke eenheid een centimeter.” Kijk wie het voorwerp bij 0 legt. Wie het vlot kan, meet een voorwerp dat niet bij 0 begint en telt dan de afstand.',
      },
    },
    '1:measure-length-units#meten': {
      title: 'Dezelfde lengte, twee maten',
      objective: 'De leerlingen schrijven op hoeveel paperclips en hoeveel blokjes of stokjes nodig waren om hetzelfde lint te meten en kleuren het rondje bij de maat waarvan er meer nodig waren.',
      note: {
        mistake: 'Kinderen denken dat een lint met meer eenheden langer is, ook als het hetzelfde lint is. Ze kleuren het rondje bij de grootste maat, omdat groot voor hen meer betekent.',
        words: 'Vraag: “Is het lint langer geworden? Waarom zijn er dan meer blokjes nodig dan paperclips?” Zeg: “Hoe kleiner de maat, hoe meer je er nodig hebt.” Laat het voelen: meet een tafel met handen en met een liniaal.',
        watch: 'Kijk of het kind het rondje bij de kleinste maat kleurt en het kan uitleggen. Wie dat lukt, begrijpt waarom we allemaal dezelfde maat gebruiken: de centimeter. Laat het daarna in de klas één voorwerp in centimeters meten.',
      },
    },
    '2:compare-lengths': {
      title: 'Hoeveel langer?',
      objective: 'De leerlingen meten twee voorwerpen met de liniaal en schrijven op hoeveel eenheden het ene voorwerp langer is dan het andere.',
      note: {
        mistake: 'Kinderen schrijven de lengte van het langste voorwerp op als antwoord op “hoeveel langer”. Anderen tellen de twee lengtes op, omdat twee getallen in een opgave voor hen altijd optellen betekent.',
        words: 'Leg twee stroken naast elkaar met hun begin gelijk: “Waar zijn ze even lang? Welk stuk steekt eruit?” Zeg: “Hoeveel langer is het stuk dat uitsteekt.” Vraag: “Welke som past erbij: 9 − 6 of 6 + ☐ = 9?”',
        watch: 'Kijk of het kind eerst beide lengtes opschrijft en dan het verschil. Wie de lengtes optelt, legt het met twee stroken papier na. Wie het vlot kan, bedenkt welk voorwerp 2 eenheden korter is dan het langste.',
      },
    },
    '2:compare-lengths#meten': {
      title: 'Verhaaltjessommen met lengtes',
      objective: 'De leerlingen lossen verhaaltjessommen met lengtes op: ze zetten de twee bekende lengtes en een vraagteken in het strokenmodel, met de grootste lengte in de bovenste strook, en schrijven een som en het antwoord.',
      note: {
        mistake: 'Kinderen zetten het grootste getal niet in de bovenste strook, zodat hun som niet klopt. Bij “hoeveel korter” tellen ze op omdat er twee lengtes staan. Ze vergeten de maat achter het antwoord.',
        words: 'Vraag: “Welke lengte is de grootste? Die komt bovenaan, in de lange strook.” Zeg: “Het verschil is het stuk dat overblijft. Zet daar het vraagteken.” Vraag bij het antwoord: “Hoe lang? Zeg het met de maat erbij.”',
        watch: 'Kijk naar het strokenmodel voordat je naar de som kijkt; daar zie je of het kind het verhaal begrijpt. Laat bij elk antwoord de maat erbij zeggen. Wie klaar is, verzint een verhaaltje met de lengtes van twee dingen uit de klas.',
      },
    },
    '2:line-plots': {
      title: 'Meten en de uitkomsten in een grafiek zetten',
      objective: 'De leerlingen gebruiken een tabel met de lengtes van tien potloden, schrijven de ontbrekende getallen onder de getallenlijn, zetten voor elk potlood een kruisje en beantwoorden vragen over de grafiek.',
      note: {
        mistake: 'Kinderen halen twee soorten getallen door elkaar: het getal onder een stapel (hoe lang) en het aantal kruisjes (hoe vaak). Op de vraag “hoeveel potloden zijn 5 lang” antwoorden ze “5”. Ze vergeten een potlood uit de tabel of zetten er twee kruisjes voor.',
        words: 'Zeg: “Het getal onderaan is de lengte. Elk kruisje is één potlood.” Laat de kinderen in de tabel elk potlood afvinken als het kruisje staat. Vraag: “Hoeveel kruisjes heb je in totaal? Klopt dat met tien potloden?”',
        watch: 'Kijk of het kind afvinkt; tel samen alle kruisjes na. Laat daarna de klas echte potloden meten en een eigen grafiek op het bord maken. Wie het vlot kan, beantwoordt: “Welke lengte komt het meest voor?”',
      },
    },

    // ── Eerlijk verdelen, even en oneven, helften en kwarten ────────────────────────────────────────────────────
    '2:odd-even': {
      title: 'Even en oneven getallen tot 100',
      objective: 'De leerlingen omcirkelen stippen twee aan twee, schrijven een getal als twee gelijke delen met 0 of 1 over, en beslissen aan het cijfer van de eenheden of een getal tot 100 even of oneven is.',
      note: {
        mistake: 'Kinderen kijken naar het verkeerde cijfer en noemen 34 oneven vanwege de 3. Ze verbinden “even” niet met “twee gelijke delen”, zodat de regel met de eenheden een truc wordt zonder reden.',
        words: 'Zeg: “Een even getal kun je eerlijk in tweeën verdelen. Er blijft niets over.” Vraag: “Waarom hoef je alleen naar de eenheden te kijken? Kun je een tiental eerlijk verdelen?” (Ja, 5 en 5.) Zeg: “Daarom beslissen alleen de eenheden.”',
        watch: 'Kijk of het kind op het tweede blad alleen het vakje van de eenheden bekijkt. Wie twijfelt, legt het getal met MAB en verdeelt eerst de staven, dan de blokjes. Wie het vlot kan, legt uit waarom 50 even is.',
      },
    },
    '2:share-and-group#eerlijk-delen-en-breuken': {
      title: 'Eerlijk verdelen en hoe vaak past het?',
      objective: 'De leerlingen verdelen een stapel eerlijk over de bakken en schrijven op hoeveel elk krijgt, en tellen hoeveel gelijke groepen de ringen in een stapel maken.',
      note: {
        mistake: 'Kinderen delen er een paar uit aan elke bak en stoppen terwijl er nog wat op de stapel ligt, of de bakken worden ongelijk. Ze halen de twee vragen door elkaar: hoeveel in elke bak, en hoeveel groepen.',
        words: 'Zeg bij verdelen: “Eén voor jou, één voor jou, één voor jou, tot de stapel op is.” Zeg bij groepen maken: “Hoe vaak past een groepje van 4 in de stapel?” Vraag bij elk antwoord: “Zijn alle bakken even vol? Is de stapel op?”',
        watch: 'Laat de kinderen het eerst met fiches en bakjes doen. Kijk of het antwoord bij de vraag past: het aantal per bak of het aantal groepen. Wie het vlot kan, zegt bij elk blad de keersom die erbij hoort.',
      },
    },
    '3:division-sharing': {
      title: 'Verdelen: deelsommen met plaatjes',
      objective: 'De leerlingen verdelen een stapel eerlijk over een gegeven aantal bakken, schrijven op hoeveel elke bak krijgt en lezen dat als deelsom, zoals 12 : 3 = 4.',
      note: {
        mistake: 'Kinderen schrijven het aantal bakken of de grootte van de stapel als antwoord. Zonder fiches gokken ze hoeveel er in elke bak gaan en controleren niet of de stapel dan op is.',
        words: 'Zeg: “12 gedeeld door 3: twaalf eerlijk verdelen over drie bakken.” Vraag: “Hoeveel krijgt elke bak? Hoeveel zijn het er samen weer?” Laat ze de keersom erbij zeggen: “3 keer 4 is 12.”',
        watch: 'Kijk of het kind controleert met een keersom. Wie gokt, legt de verdeling met fiches na. Let op het deelteken: in Nederland schrijven we “:”; leer de kinderen het te lezen als “gedeeld door”.',
      },
    },
    '2:equal-shares-shapes': {
      title: 'Helften: eerlijke stukken?',
      objective: 'De leerlingen kleuren de helft van een vorm en omcirkelen elke vorm die in gelijke stukken is verdeeld.',
      note: {
        mistake: 'Kinderen noemen elke vorm die in twee stukken is gesneden “helften”, ook als het ene stuk groter is. Ze denken dat gelijke stukken er hetzelfde uit moeten zien, zodat een vierkant dat schuin is doorgesneden en een vierkant dat recht is doorgesneden niet allebei helften kunnen zijn.',
        words: 'Zeg: “Een helft is één van twee GELIJKE stukken. Zou je willen ruilen met je buurman?” Vraag: “Als je de stukken op elkaar legt, passen ze dan precies?” Knip een vierkant schuin en recht door en leg de stukken op elkaar.',
        watch: 'Kijk welke vormen het kind omcirkelt en vraag bij een twijfelgeval waarom. Wie gelijke stukken alleen herkent als ze dezelfde vorm hebben, vouwt en knipt een paar papieren vierkanten. Wie het vlot kan, verdeelt een rechthoek op twee manieren in helften.',
      },
    },
    '2:equal-shares-shapes#eerlijk-delen-en-breuken': {
      title: 'Kwarten, met derden als extra',
      objective: 'De leerlingen kleuren een derde of een kwart van een vorm en omcirkelen de vorm die de gevraagde breuk goed laat zien.',
      note: {
        mistake: 'Kinderen kleuren bij een kwart vier stukken in, omdat er “4” in de breuk staat. Bij het kiezen nemen ze een vorm die in vier stukken is verdeeld, ook als de stukken niet gelijk zijn.',
        words: 'Zeg: “Een kwart is één van vier gelijke stukken. Een derde is één van drie gelijke stukken.” Vraag: “In hoeveel gelijke stukken is deze vorm verdeeld? Hoeveel stukken moet je kleuren?” Lees ½, ⅓ en ¼ samen hardop: een half, een derde, een kwart.',
        watch: 'Kijk of het kind eerst telt in hoeveel stukken de vorm verdeeld is en dan of de stukken gelijk zijn. Gebruik de klok als steun: kwart over, kwart voor. Wie het vlot kan, legt uit waarom een kwart kleiner is dan een half.',
      },
    },
    '2:fraction-of-a-set': {
      title: 'De helft en een kwart van een hoeveelheid',
      objective: 'De leerlingen omcirkelen de helft, een derde of een kwart van een groep plaatjes en schrijven op hoeveel dat is.',
      note: {
        mistake: 'Kinderen omcirkelen 2 plaatjes bij een half, 3 bij een derde en 4 bij een kwart: het getal onder de streep wordt het aantal dat ze omcirkelen. Bij een kwart van 12 omcirkelen ze dan 4 plaatjes in plaats van 3.',
        words: 'Zeg: “Een kwart van 12: verdeel de 12 eerlijk in vier groepjes. Eén groepje is een kwart.” Vraag: “In hoeveel groepjes verdeel je? Hoeveel zitten er in één groepje?” Laat ze het met fiches in vier bakjes verdelen.',
        watch: 'Kijk of het kind eerst in groepjes verdeelt en dan één groepje omcirkelt. Wie het getal onder de streep omcirkelt, legt de hoeveelheid eerst met fiches. Wie het vlot kan, zegt de deelsom erbij: “12 : 4 = 3.”',
      },
    },

    // ── Klok, kalender en geld ──────────────────────────────────────────────────────────────────────────────────
    '2:time-5-min-quarter': {
      title: 'Kwart over en kwart voor',
      objective: 'De leerlingen lezen een analoge klok af op het hele uur, kwart over, half en kwart voor en omcirkelen de digitale tijd die erbij hoort.',
      note: {
        mistake: 'Kinderen lezen het getal waar de grote wijzer op staat als minuten: de grote wijzer op de 3 wordt “3 minuten”, dus 7:03 in plaats van 7:15. Bij 7:45 staat de kleine wijzer nog dicht bij de 7, dus zeggen ze “kwart voor zeven” in plaats van “kwart voor acht”.',
        words: 'Zeg: “Als de grote wijzer op de 3 staat, is het kwart over. Op de 6 is het half, op de 9 kwart voor.” Vraag bij kwart voor: “Naar welk uur gaat de kleine wijzer? Kwart voor ACHT is 7:45.” Laat de kinderen de tijd eerst in woorden zeggen en dan de digitale tijd zoeken.',
        watch: 'Kijk vooral naar kwart voor en half: daar gebruiken we in het Nederlands het volgende uur (half acht is 7.30). Wie twijfelt, draait aan een leerklok mee met de tijd. Wie het vlot kan, zegt bij elke klok ook hoe laat het een kwartier later is.',
      },
    },
    '1:time-set-hands#klok-kalender-geld': {
      title: 'Wijzers tekenen: kwart over en kwart voor',
      objective: 'De leerlingen lezen de digitale tijd onder de klok (hele uren, kwart over, half en kwart voor) en tekenen de kleine en de grote wijzer.',
      note: {
        mistake: 'Kinderen tekenen beide wijzers even lang, zodat niemand de klok kan lezen. Bij kwart over en half zetten ze de kleine wijzer precies op het uur en niet een stukje verder. Bij 7:45 zetten ze de kleine wijzer op de 7.',
        words: 'Zeg: “Eerst de grote wijzer: waar staat hij bij kwart over? Dan de kleine wijzer: die is al een kwart op weg naar het volgende uur.” Vraag: “Is de kleine wijzer korter dan de grote?” Laat de tijd hardop zeggen: “7:45 is kwart voor acht.”',
        watch: 'Kijk naar de lengte en de plaats van de kleine wijzer. Wie de kleine wijzer op het uur blijft zetten, draait een leerklok langzaam door van 7 uur tot 8 uur en kijkt wat de kleine wijzer doet. Wie het vlot kan, tekent ook tijden per vijf minuten.',
      },
    },
    '2:calendar': {
      title: 'De kalender lezen',
      objective: 'De leerlingen lezen een maandkalender en beantwoorden vragen: op welke dag een datum valt, welke datum een week later is en wat er in die maand gebeurt.',
      note: {
        mistake: 'Kinderen lezen langs de rij om een weekdag te vinden en kijken niet omhoog naar de naam boven de kolom. Voor “een week later” tellen ze zeven hokjes af en tellen de begindag als dag één.',
        words: 'Zeg: “De dag van de week staat bovenaan de kolom. Ga met je vinger recht omhoog.” Vraag: “Een week later: is dat dezelfde dag? Welk hokje ligt er recht onder?” Laat ze de dagen van de week en de maanden samen opzeggen.',
        watch: 'Kijk of het kind voor “een week later” één rij omlaag gaat. Gebruik de kalender van de klas: verjaardagen, vakanties en uitstapjes. Wie het vlot kan, rekent uit op welke dag de laatste dag van de maand valt.',
      },
    },
    '2:calendar#klok-kalender-geld': {
      title: 'Hoeveel dagen ertussen?',
      objective: 'De leerlingen zoeken twee datums op de kalender en tellen hoeveel dagen er tussen de twee plaatjes liggen.',
      note: {
        mistake: 'Kinderen tellen de begindag mee en komen er één te veel uit. Bij een afstand over twee rijen raken ze de tel kwijt aan het eind van een rij.',
        words: 'Vraag: “Hoeveel keer moet je slapen van het ene plaatje tot het andere?” Zeg: “Je begint op de eerste datum en telt elke stap naar de volgende dag.” Laat ze een hele rij als één week tellen: “Een rij omlaag is 7 dagen.”',
        watch: 'Kijk of het kind de begindag overslaat. Wie het met slapen goed doet, ziet ook dat het verschil van de datums hetzelfde antwoord geeft. Wie het vlot kan, rekent het met een minsom: 23 − 9.',
      },
    },
    '1:coins#klok-kalender-geld-2': {
      title: "Munten tellen in centen",
      objective: "De leerlingen tellen de munten van 5, 10, 20 en 50 cent in een portemonnee, eerst met een paar soorten munten en daarna alles door elkaar, en schrijven het totaal in centen op.",
      note: {
        mistake: "Kinderen tellen de munten in plaats van de centen: drie munten van 10 cent worden “3”. Ze denken dat een grotere munt meer waard is, maar de munt van 10 cent is kleiner dan die van 5 cent. Bij de kleinere munten gaan ze per één verder: 20, 40, 41, 42.",
        words: "Zeg: “Kijk naar wat er op de munt staat, niet hoe groot hij is.” Vraag: “Met welke munt begin je? Met de grootste waarde.” Tel samen: “50, 70, 80, 85 cent.” Vertel dat we in Nederland geen 1- en 2-centmunten gebruiken; daarom tellen we hier met vijfjes.",
        watch: "Kijk of het kind de munten op volgorde van waarde legt voordat het telt. Laat het eerst met echte munten of speelgeld doen. Wie het vlot kan, zegt hoeveel er nog bij moet om 1 euro te krijgen.",
      },
    },
    '1:coins#klok-kalender-geld': {
      title: "Welke portemonnee heeft meer geld?",
      objective: "De leerlingen tellen het geld in twee portemonnees en omcirkelen de portemonnee met het meeste geld.",
      note: {
        mistake: "Kinderen kiezen de portemonnee met de meeste munten. Ze tellen goed maar vergelijken de bedragen niet.",
        words: "Vraag: “Meer munten, is dat meer geld? Tel de waarde.” Laat beide totalen eerst opschrijven en dan vergelijken: “Zestig cent is meer dan vijfenvijftig cent.”",
        watch: "Kijk of het kind de totalen opschrijft voordat het kiest. Speel winkeltje in de klas met prijskaartjes onder de euro.",
      },
    },
    '2:shopping-money': {
      title: 'Gepast betalen',
      objective: 'De leerlingen omcirkelen munten die samen precies de prijs in centen zijn.',
      note: {
        mistake: 'Kinderen omcirkelen munten tot het bedrag ongeveer goed is, of ze betalen te veel. Sommigen kiezen het aantal munten dat gelijk is aan het getal van de prijs.',
        words: 'Zeg: “Gepast betalen: precies de prijs, niet meer en niet minder.” Vraag: “Welke munt pak je eerst? Hoeveel moet er nog bij?” Laat ze tellend omcirkelen: “50, 70, 75. Klopt het met de prijs?”',
        watch: 'Er zijn vaak meer goede manieren; vraag een paar kinderen om hun keuze te vergelijken. Kijk of het kind na het omcirkelen natelt. Wie het vlot kan, zoekt de manier met de minste munten.',
      },
    },
    '2:shopping-money#klok-kalender-geld': {
      title: 'Boodschappen doen: samen betalen',
      objective: 'De leerlingen tellen de prijzen in centen van de spullen op een kaart bij elkaar op en lossen twee verhaaltjes op met de prijzen uit het winkelrek.',
      note: {
        mistake: 'Kinderen nemen de prijs van het verkeerde ding uit het rek, of tellen getallen op zonder te kijken welk ding het verhaaltje noemt. Bij twee prijzen tellen ze de tientallen goed op, maar vergeten de eenheden over het tiental.',
        words: 'Zeg: “Zoek eerst elk ding in het rek en schrijf de prijs erbij.” Vraag: “Welke dingen koop je? Hoeveel kost dat samen?” Laat ze een lastig bedrag met de lege getallenlijn uitrekenen: “35 cent + 25 cent: eerst 20 erbij, dan 5.”',
        watch: 'Kijk of het kind de prijzen eerst opschrijft voordat het rekent. Speel winkeltje in de klas met prijskaartjes en speelgeld. Wie het vlot kan, zegt welk ding hij voor het geld nog meer kan kopen.',
      },
    },
    '2:shopping-money#klok-kalender-geld-2': {
      title: 'Genoeg geld? Hoeveel duurder?',
      objective: 'De leerlingen vergelijken het geld in de portemonnee met een prijs en omcirkelen ja of nee, en rekenen uit hoeveel het ene ding duurder is dan het andere.',
      note: {
        mistake: 'Kinderen tellen het geld niet helemaal en kiezen op gevoel. Bij “hoeveel duurder” schrijven ze de hoogste prijs als antwoord of tellen de twee prijzen op.',
        words: 'Zeg: “Tel eerst het geld. Vergelijk het dan met de prijs: is het genoeg, of te weinig?” Vraag bij duurder: “Hoeveel moet je bij de goedkope prijs doen om bij de dure te komen?” Laat ze het verschil op de lege getallenlijn springen.',
        watch: 'Kijk of het kind het geld telt voordat het ja of nee kiest. Bij het verschil: laat het optellen of aftrekken, zolang het kan uitleggen wat het doet. Wie het vlot kan, zegt hoeveel geld er nog bij moet als het niet genoeg is.',
      },
    },
    '2:shopping-money#verhaaltjessommen-en-geld-2': {
      title: "Hoeveel geld krijg je terug?",
      objective: "De leerlingen tellen de munten waarmee is betaald, rekenen uit hoeveel geld ze terugkrijgen en beantwoorden vier vragen met de prijzen uit het rek.",
      note: {
        mistake: "Kinderen schrijven het bedrag dat betaald is of de prijs als antwoord op “hoeveel terug”. Anderen tellen de prijs en het betaalde bedrag op.",
        words: "Zeg: “Je betaalt meer dan het kost. Het stukje dat te veel is, krijg je terug.” Vraag: “Hoeveel moet je bij de prijs doen om bij het betaalde bedrag te komen?” Laat ze aanvullen zoals een verkoper: “35 cent, 40, 50: 15 cent terug.”",
        watch: "Kijk of het kind aanvult of aftrekt; beide zijn goed als het kan uitleggen wat het doet. Laat in tweetallen winkeltje spelen met een kassa. Wie het vlot kan, zegt met welke munten het teruggeld het snelst gegeven wordt.",
      },
    },

    // ── Grafieken en roosters ───────────────────────────────────────────────────────────────────────────────────
    '2:bar-graphs': {
      title: 'Van turfjes naar een grafiek',
      objective: 'De leerlingen lezen een turftabel, kleuren voor elk aantal een staaf in een staafgrafiek en gebruiken een staafgrafiek om vragen over samen en verschil te beantwoorden.',
      note: {
        mistake: 'Kinderen lezen een bosje turfjes als 4 of 6 en kleuren de staaf te hoog of te laag. Bij “hoeveel meer” geven ze het getal van de hoogste staaf; bij “hoeveel samen” lezen ze één staaf af en stoppen.',
        words: 'Zeg: “Een bosje turfjes is 5: vier streepjes en één schuine erdoor.” Vraag: “Hoeveel zijn het? Tot welk hokje kleur je de staaf?” Vraag bij de grafiek: “Is dit een vraag over samen of over verschil?”',
        watch: 'Kijk of het kind turfjes per bosje van 5 telt. Bij de vragen: laat het eerst de staven die nodig zijn aanwijzen. Wie het vlot kan, bedenkt zelf een vraag over de grafiek voor een buurman.',
      },
    },
    '2:bar-graphs#grafieken-en-roosters': {
      title: 'De grafiek van onze klas',
      objective: 'De leerlingen vragen 8 klasgenoten welk plaatje ze het liefst hebben, zetten turfjes en kleuren in de grafiek een vakje voor elk turfje.',
      note: {
        mistake: 'Kinderen vragen dezelfde klasgenoot twee keer of tellen zichzelf mee, zodat er meer of minder dan 8 turfjes staan. In de grafiek kleuren ze een vakje te veel omdat ze onderaan bij 0 beginnen te tellen.',
        words: 'Zeg: “Elke klasgenoot kiest één keer. Zet een vinkje bij zijn naam of vraag het in een vaste volgorde.” Vraag: “Hoeveel turfjes heb je in totaal? Klopt dat met 8?” Zeg bij de grafiek: “Voor elk turfje één vakje.”',
        watch: 'Kijk of het totaal van de turfjes 8 is; zo niet, laat het kind zoeken wie er dubbel staat. Bespreek daarna een paar grafieken met de klas: “Waarom ziet jouw grafiek er anders uit dan die van Daan?” Wie klaar is, schrijft één zin over de grafiek.',
      },
    },
    '2:grid-coordinates': {
      title: 'Coördinaten in een rooster',
      objective: 'De leerlingen zoeken een hokje in het rooster met een letter en een cijfer, zoals B2, kleuren het in de kleur van zijn groep en schrijven bij een gekleurde tekening de code van elk hokje op.',
      note: {
        mistake: 'Kinderen gebruiken alleen de letter of alleen het cijfer en kleuren een hele rij of het verkeerde hokje in de goede kolom. Bij het opschrijven zetten ze het cijfer eerst of noemen ze het hokje ernaast.',
        words: 'Zeg: “Eerst de letter: ga met je vinger langs de letters naar B. Dan het cijfer: ga omlaag tot 2. Waar je vingers elkaar ontmoeten, ligt B2.” Vraag bij het tweede blad: “Wat is eerst, de letter of het cijfer?” Speel kort zeeslag op het bord.',
        watch: 'Kijk of het kind twee vingers gebruikt, één voor de letter en één voor het cijfer. Een tekening die niet uitkomt, laat zien waar het misging. Wie het vlot kan, maakt een eigen code-opdracht voor een buurman.',
      },
    },
    '2:line-plots#grafieken-en-roosters': {
      title: 'Een grafiek met kruisjes lezen',
      objective: 'De leerlingen tellen de kruisjes boven elk getal van een grafiek met kruisjes en schrijven op hoeveel het er zijn.',
      note: {
        mistake: 'Kinderen halen het getal onder een stapel en het aantal kruisjes door elkaar. Op de vraag “hoeveel zijn er 5 lang” zeggen ze “5”, omdat dat getal eronder staat.',
        words: 'Zeg: “Het getal onderaan zegt wat er gemeten is. Elk kruisje is één ding.” Vraag: “Hoeveel kruisjes staan er boven de 5?” Laat ze de kruisjes boven elk getal aantikken bij het tellen.',
        watch: 'Kijk of het kind telt en niet het getal eronder overschrijft. Verwijs terug naar de potlodengrafiek uit de meetles. Wie het vlot kan, rekent uit hoeveel dingen er in totaal in de grafiek staan.',
      },
    },
    '2:scaled-pictograph': {
      title: 'Elk plaatje telt voor twee',
      objective: 'De leerlingen lezen een beeldgrafiek waarin elk plaatje voor 2 staat en schrijven het echte aantal bij elke rij.',
      note: {
        mistake: 'Kinderen tellen de plaatjes en schrijven dat aantal op, omdat één plaatje tot nu toe altijd één ding was. Ze lezen de uitleg bovenaan niet.',
        words: 'Wijs de uitleg aan: “Elk plaatje staat voor 2.” Vraag: “Er staan 4 plaatjes. Hoeveel zijn het echt?” Tel samen met sprongen van 2: “2, 4, 6, 8.”',
        watch: 'Kijk of het kind met twee telt of per één. Wie per één telt, legt onder elk plaatje twee fiches. Wie het vlot kan, bedenkt hoe je 7 zou laten zien als elk plaatje 2 is (een half plaatje).',
      },
    },
  },
};

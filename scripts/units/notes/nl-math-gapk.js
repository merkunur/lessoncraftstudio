/**
 * Teacher notes, Dutch, groep 2 (kleuters) mathematics: the 29 lessons of batch nl-math-gaps (2026-12-22), one for each page
 * that closes a goal of SLO's aanbodsdoelen rekenen. Every lesson starts with material (`routine`); the page comes after it.
 * Written from the pages themselves (stage-p/nl/math-gaps/TEXT-DUMP.md). Merged by apply.js.
 */
'use strict';

module.exports = {
  loc: 'nl',
  points: {
    // ── nlk-plaats-en-richting ──────────────────────────────────────────────
    'K:what-is-in-the-wrong-place': {
      title: 'De speelgoedkast: wat staat er verkeerd?',
      objective: 'De leerlingen vergelijken twee kasten, vinden wat verkeerd staat en zeggen waar het hoort met boven, onder, naast en tussen.',
      routine: 'Dag 1: zet vijf dingen in een open kast. De kinderen kijken goed en doen hun ogen dicht; jij zet één ding ergens anders neer. Wie het ziet, vertelt waar het nu staat en waar het hoort. Laat daarna een kind de verwisselaar zijn. Dag 2: speel het nog een keer en wissel nu twee dingen om. Daarna het blad: links zie je hoe het hoort, in de rechterkast zoekt het kind wat er is omgewisseld.',
      note: {
        mistake: 'Kinderen omcirkelen het verkeerde ding in de linkerkast, of ze stoppen als ze er één gevonden hebben. Bij het vertellen zeggen ze alleen “daar” en wijzen.',
        words: 'Vraag steeds om de hele zin: “De auto staat onder de beer. Hij hoort naast de beer.” Wijs je een kind terecht dat alleen wijst? Draai je om en zeg: “Ik kan het niet zien. Vertel eens waar hij staat.”',
        watch: 'Kijk of een kind plank voor plank vergelijkt of zomaar rondkijkt. Leg een strook papier onder de bovenste plank als het zoeken niet lukt. Wie het vlot doet, krijgt het blad met de zinnetjes: welke kast klopt met wat je hoort?',
      },
    },
    'K:arrow-code-paths': {
      title: 'De route van de bij',
      objective: 'De leerlingen volgen een rij pijlen vakje voor vakje, kiezen de pijlen die bij het doel uitkomen en bedenken zelf een route.',
      routine: 'Dag 1: maak met tape of krijt een veld van vier bij vier tegels op de vloer. Eén kind is de bij, een ander legt pijlen van karton in een rij. De bij leest de pijlen en zet bij elke pijl één stap. Dag 2: leg een bloem en een steen in het veld. Tweetallen bedenken een route naar de bloem, om de steen heen, en leggen de pijlen neer. Een ander tweetal loopt hem na. Daarna het blad.',
      note: {
        mistake: 'Kinderen draaien hun lijf mee en lopen dan de verkeerde kant op, of ze tellen het vakje waar de bij staat al als eerste stap.',
        words: 'Zeg: “Elke pijl is één stap. Zet je vinger op de bij. Welke kant wijst de pijl op? Eén vakje die kant op.” Loopt het mis, vraag dan: “Bij welke pijl ging het nog goed?”',
        watch: 'Kijk of een kind de pijlen één voor één afleest of alleen naar de laatste kijkt. Is dat lastig, bedek dan de rest van de rij met je hand. Wie dit al kan, tekent op het moeilijke blad zelf pijlen; er zijn altijd meer goede routes.',
      },
    },

    // ── nlk-tellen-tot-10 ───────────────────────────────────────────────────
    'K:zero': {
      title: 'Nul: niets, leeg, op',
      objective: 'De leerlingen zeggen nul bij een lege plek en bij wat er overblijft als alles weg is, en ze herkennen het cijfer 0.',
      routine: 'Dag 1: doe drie blokjes in een doosje en haal ze er één voor één uit. De kinderen zeggen telkens hoeveel erin zitten: drie, twee, één … en nu? Zing daarna een aftelversje tot er niemand meer over is. Dag 2: speel “Hoeveel zitten er in mijn hand?”, soms met een lege hand, en tel samen af voor de raket: vijf, vier, drie, twee, één, nul! Daarna het blad.',
      note: {
        mistake: 'Kinderen zeggen “niks” of slaan het lege bord over, alsof daar geen getal bij hoort. Of ze kiezen 1, omdat er één bord staat.',
        words: 'Zeg: “Hoeveel koekjes liggen er op dit bord? Er ligt er geen. Dat zijn er nul.” Laat het bord zelf niet meetellen: “We tellen de koekjes, niet de borden.”',
        watch: 'Let op of een kind nul zegt zonder dat jij het voordoet. Vraag ook andersom: “Waarvan hebben we er nul in de klas?” Wie dat grappig weet te vinden, begrijpt het. Het blad met nullen natrekken is voor kinderen die het cijfer nog niet kennen.',
      },
    },

    // ── nlk-groot-en-klein ──────────────────────────────────────────────────
    'K:grows-along': {
      title: 'Groeit alles mee?',
      objective: 'De leerlingen zoeken bij klein, middelgroot en groot wat erbij past en vertellen waarom een stuk kleiner wordt als je met meer kinderen deelt.',
      routine: 'Leg een muts van een pop, een kindermuts en een muts van een volwassene in de kring en pas ze: wat past bij wie, en waarom? Doe hetzelfde met schoenen of jassen. Vouw daarna een ronde papieren pizza eerst in twee en dan in vier gelijke stukken. Bij welke pizza krijg je het grootste stuk? Laat de kinderen het eerst zeggen en leg dan de stukken op elkaar.',
      note: {
        mistake: 'Kinderen kiezen altijd het grootste ding, omdat groot mooier is. Bij het delen denken ze: meer stukken, dus ook grotere stukken.',
        words: 'Vraag: “Als jij groeit, wat moet er dan ook groter worden?” En bij de pizza: “Hier eten twee kinderen, daar vier. Wie krijgt het grootste stuk? Leg ze eens op elkaar.”',
        watch: 'Luister naar het woord middelgroot: dat is het lastigst. Kan een kind klein en groot goed koppelen maar het middelste niet, zet dan echte dingen op een rij en laat het de middelste pakken.',
      },
    },

    // ── nlk-meer-minder-evenveel ────────────────────────────────────────────
    'K:check-more-fewer-same': {
      title: 'Klopt dat? Beer vergelijkt twee rijen',
      objective: 'De leerlingen controleren of het klopt wat iemand zegt over meer, minder of evenveel, door paren te maken of te tellen.',
      routine: 'Leg twee rijen blokjes in de kring, de ene wijd uit elkaar, de andere dicht op elkaar. Een handpop of knuffel zegt heel zeker: “Deze rij is langer, dus hier zijn er meer!” Klopt dat? De kinderen controleren het door steeds één van boven en één van onder bij elkaar te leggen. Leg de rijen daarna anders neer: soms heeft de lange rij meer, soms minder, soms zijn het er evenveel.',
      note: {
        mistake: 'Kinderen geloven Beer meteen, of ze kijken alleen naar de lengte van de rij. Anderen denken na een paar rijen dat de lange rij juist altijd minder heeft.',
        words: 'Zeg: “Beer weet het zeker, maar heeft hij ook geteld?” Vraag daarna: “Hoe kun jij het bewijzen?” Laat het kind lijntjes trekken en zeggen: “Hier blijft er één over, dus boven zijn er meer.”',
        watch: 'Kijk of een kind eerst telt of paren maakt en dan pas een duim kiest. Wie het goed zegt maar niet kan uitleggen, legt de rij na met blokjes. Op het moeilijke blad hebben twee kinderen geteld: wie heeft er gelijk?',
      },
    },

    // ── nlk-vormen ──────────────────────────────────────────────────────────
    'K:build-by-steps': {
      title: 'Bouwen van een bouwkaart',
      objective: 'De leerlingen bouwen een bouwwerk na, zetten de stappen op volgorde en vertellen waarom iets blijft staan of omvalt.',
      routine: 'Dag 1: bekijk in de bouwhoek samen de blokken en geef ze een naam: kubus, balk, plank, pilaar, dak. Bouw een poortje voor en zeg bij elk blok wat je doet: “De plank ligt bovenop de twee kubussen.” Tweetallen bouwen het na. Dag 2: haal er één blok onderuit en laat eerst voorspellen wat er gebeurt. Daarna bouwen de kinderen van de kaart op het blad en schrijven ze 1, 2, 3 en 4 bij de stappen.',
      note: {
        mistake: 'Kinderen beginnen met het dak, omdat dat het eerst opvalt, en merken dan dat het nergens op kan liggen. Bij het nabouwen letten ze op de kleur en niet op de vorm van het blok.',
        words: 'Vraag: “Wat ligt onderop? Wat moet er dus eerst liggen?” En als het wiebelt: “Wat houdt de plank omhoog? Wat gebeurt er als je die kubus weghaalt?”',
        watch: 'Kijk of een kind heen en weer kijkt tussen de kaart en zijn bouwwerk. Lukt het niet, dek dan de latere stappen af. Bouw laag bij de grond, dan mag er gerust iets omvallen: juist daarvan leren ze hoe het steviger kan.',
      },
    },
    'K:compose-shapes#welk-stuk-past': {
      title: 'Welk stuk past?',
      objective: 'De leerlingen zoeken het stuk dat precies op de lege plek past, zien welk stuk over is en leggen uit waarom een ander stuk niet past.',
      routine: 'Leg op tafel een figuur van drie of vier mozaïekblokjes en trek de buitenrand over op papier. Haal de blokjes weg: alleen de schaduw is er nog. Leg er één blokje te veel bij en laat de kinderen de schaduw weer vullen. Welk blokje is over? Laat ze draaien en omkeren en steeds zeggen waarom een stuk niet past: te groot, te klein of een andere vorm. Daarna het blad.',
      note: {
        mistake: 'Kinderen kiezen een stuk met de goede vorm dat te groot is. Of ze leggen de stukken in de schaduw neer zoals ze op tafel liggen en draaien ze niet.',
        words: 'Vraag: “Past het precies, of steekt er iets uit?” En: “Wat zou je aan dit stuk moeten veranderen om het passend te maken?” Zeg ook: “Draai het eens een stukje. Past het nu?”',
        watch: 'Let op kinderen die eerst kijken en dan pakken: zij zien de vorm al voor zich. Wie alles moet uitproberen, werkt gewoon met kartonnen vormen op de schaduw. Dat is geen valsspelen, zo leert het kind kijken.',
      },
    },
    'K:fold-and-cut-shapes': {
      title: 'Vouwen en knippen met een vouwblaadje',
      objective: 'De leerlingen voorspellen welke vorm er komt als je vouwt, of vouwt en knipt, proberen het uit en maken zelf een patroon.',
      routine: 'Dag 1: vouw samen een vierkant blaadje: hoekje op hoekje, randje op randje, en strijk de vouw plat met je nagel. Zeg eerst welke vorm eruit komt en kijk dan. Dag 2: vouw een blaadje dubbel en teken een halve vorm tegen de vouw. Wie kan knippen, knipt hem uit met een kinderschaar; voor de anderen knip jij. Wat zit er in je hand als je hem openvouwt? Daarna het blad.',
      note: {
        mistake: 'Kinderen kiezen de halve vorm die ze zien, niet de hele vorm die eruit komt. Bij het knippen knippen ze langs de open kant en houden ze twee losse stukken over.',
        words: 'Laat het blaadje zien en zeg: “Dit is de vouw, hier zit het papier aan elkaar vast.” Vraag voor het openvouwen: “Wat denk je dat het wordt? Hoe weet je dat?”',
        watch: 'Kijk wie na een paar keer goed voorspelt. Wie het nog niet ziet, vouwt het papier langzaam open en weer dicht. Het moeilijke blad heeft onderaan een ruitjesveld: daar bedenkt het kind een eigen patroon met twee of drie kleuren.',
      },
    },
    'K:mirror-image#spiegeltje-op-de-lijn': {
      title: 'Kijken met een spiegeltje',
      objective: 'De leerlingen zetten een spiegeltje op een lijn, kijken wat er verschijnt en zeggen of een plaatje goed gespiegeld is.',
      routine: 'Geef elk tweetal een spiegeltje van kunststof dat rechtop kan staan. Laat ze eerst vrij kijken: zet het naast een blokje, een blad van een boom, je hand. Wat gebeurt er als je het spiegeltje verschuift? Zet het daarna rechtop op de rode lijn van het blad, met de spiegelkant naar het plaatje. Kijk, haal het spiegeltje weg en vergelijk: ziet het er hetzelfde uit?',
      note: {
        mistake: 'Kinderen houden het spiegeltje schuin of naast de lijn; dan klopt wat ze zien niet. Of ze keuren het plaatje goed omdat de andere helft er ook mooi uitziet.',
        words: 'Zeg: “Zet hem met zijn voetjes op de lijn.” Vraag: “Wat zie je in de spiegel? Zie je hetzelfde als je het spiegeltje weghaalt?” En bij een fout plaatje: “Wat klopt er niet?”',
        watch: 'Kijk of een kind het spiegeltje steeds terugzet om te vergelijken. Wie al zonder spiegeltje durft te zeggen of het klopt, mag voorspellen en dan controleren. Op het makkelijke blad kiest het kind wat het in de spiegel ziet.',
      },
    },

    // ── nlk-cijfers ─────────────────────────────────────────────────────────
    'K:numbers-around-us': {
      title: 'Getallen om ons heen',
      objective: 'De leerlingen vertellen wat een getal op een deur, een bus, een taart, een shirt of een prijskaartje betekent.',
      routine: 'Ga met de groep op getallenjacht door de school en over het plein: op de deuren, de klok, de lift, de schoenen, een pak melk. Maak er een foto of tekening van. Leg ze in de kring en vraag bij elk getal: wat vertelt het? Hoeveel er zijn, hoe oud iemand is, wat iets kost of welke je moet hebben? Lees daarna de zinnen bij het blad voor; de kinderen kiezen de duim.',
      note: {
        mistake: 'Kinderen denken dat elk getal vertelt hoeveel er zijn: op bus 8 zitten dan acht mensen en achter deur 12 wonen er twaalf.',
        words: 'Vraag: “Is dit getal om te tellen, of is het een nummer?” Bij de bus: “Er staat 8 op. Zitten er acht mensen in? Nee, zo weet je welke bus je moet nemen.”',
        watch: 'Luister of een kind verschil maakt tussen een aantal en een nummer. Vraag om een eigen voorbeeld: het huisnummer, de schoenmaat, de leeftijd. Het moeilijke blad gaat over getallen van het kind zelf; jij mag ze opschrijven.',
      },
    },

    // ── nlk-op-volgorde ─────────────────────────────────────────────────────
    'K:near-and-far-numbers': {
      title: 'Dichtbij of ver weg op de telrij',
      objective: 'De leerlingen wijzen getallen aan in de telrij, tellen de stappen ertussen en zeggen welk getal dichtbij ligt en welk ver weg.',
      routine: 'Leg op de vloer een getallenlijn van 1 tot en met 10. Eén kind gaat bij een getal staan, twee anderen kiezen ook een getal. Wie staat er het dichtst bij? Laat eerst raden en tel dan samen de stappen. Wissel een paar keer en vraag ook: wie staat het verst weg? Op het blad doet het kind hetzelfde met zijn vinger in de telrij bovenaan.',
      note: {
        mistake: 'Kinderen kiezen het grootste getal of een getal dat er een beetje op lijkt, zoals 9 bij 6. Bij het tellen van de stappen tellen ze het getal waar ze beginnen mee.',
        words: 'Zeg: “Zet je vinger op 6. Nu springen we naar 4. Hoeveel sprongen zijn dat?” En daarna: “Eén sprong is dichtbij. Zijn er nog meer getallen die zo dichtbij liggen?”',
        watch: 'Kijk of een kind ook naar links durft te springen. Wie zonder springen ziet wat dichtbij ligt, krijgt het moeilijke blad: daar wijst een korte of een lange sprong aan of je dichtbij of ver weg moet zoeken.',
      },
    },
    'K:find-the-counting-mistake': {
      title: 'Telt Beer goed?',
      objective: 'De leerlingen horen en zien waar het in een telrij misgaat, wijzen de fout aan en zeggen hoe het hoort.',
      routine: 'Laat Beer, een handpop of knuffel, hardop tellen. Soms gaat het goed, soms slaat hij een getal over of verwisselt hij er twee. De kinderen steken een duim op of zeggen “Stop, Beer!” en leggen uit wat er misging. Leg Beers rij ook met getalkaartjes neer, zodat iemand hem goed kan leggen. Tel één keer terug. Daarna zoeken de kinderen op het blad het kaartje dat verkeerd ligt.',
      note: {
        mistake: 'Kinderen kijken alleen of ze alle getallen kennen, niet of de rij klopt. Bij terugtellen denken ze dat de hele rij fout is.',
        words: 'Zeg: “Tel hardop mee en wijs elk kaartje aan. Waar zeg jij iets anders dan wat er ligt?” En daarna: “Welk getal had daar moeten liggen? Leg het Beer eens uit.”',
        watch: 'Luister naar de uitleg: “Na 6 komt 7, niet 8” is wat je wilt horen. Wie de fout voelt maar niet kan aanwijzen, telt samen met jou en tikt de kaartjes aan. Een getal dat Beer vergeten is, zonder gat in de rij, is het moeilijkst.',
      },
    },

    // ── nlk-sorteren-turven-tijd ────────────────────────────────────────────
    'K:make-a-picture-graph': {
      title: 'Ons eigen staafdiagram',
      objective: 'De leerlingen tellen elke soort, kleuren voor elk ding één vakje in een staafdiagram en zien waar er het meest en het minst zijn.',
      routine: 'Vraag in een kring van ongeveer tien kinderen: hoe kom jij naar school? Lopend, met de fiets of met de auto? Ieder kind legt één blok op de goede toren. Zet de torens naast elkaar: welke is het hoogst, hoeveel meer zijn het er? Bouw het diagram daarna na op papier door voor elk blok één vakje te kleuren, van onder naar boven. Dan kunnen de kinderen het blad zelf.',
      note: {
        mistake: 'Kinderen kleuren de hele kolom vol of beginnen in het midden. Of ze vergeten een plaatje, omdat ze niet bijhouden wat ze al geteld hebben.',
        words: 'Zeg: “Eén plaatje, één vakje. Begin onderaan, net als bij een toren.” Vraag bij het kijken: “Welke staaf is het hoogst? Hoeveel vakjes steekt hij boven de andere uit?”',
        watch: 'Kijk of een kind een streepje zet bij wat het geteld heeft. Bij “hoeveel meer” helpt het om de vakjes aan te wijzen die boven de lagere staaf uitsteken. Op het moeilijke blad is onderaan plaats voor een eigen onderzoek.',
      },
    },

    // ── nlk-tijd (new unit) ─────────────────────────────────────────────────
    'K:my-day': {
      title: 'Ochtend, middag, avond en nacht',
      objective: 'De leerlingen zetten de delen van de dag op volgorde en zeggen welke dag het gisteren was en welke dag het morgen is.',
      routine: 'Dag 1: vertel een dag van opstaan tot slapen; de kinderen beelden alles uit. Leg daarna vier kaarten in een kring: de zon komt op, de zon staat hoog, de zon gaat onder, de maan schijnt. Na de nacht begint het weer opnieuw. Dag 2: zeg samen de dagen van de week op en hang de knijper bij vandaag. Welke dag was het gisteren, welke dag is het morgen? Daarna het blad.',
      note: {
        mistake: 'Kinderen halen gisteren en morgen door elkaar en gebruiken gisteren voor alles wat al geweest is. De middag en de avond lopen ook door elkaar.',
        words: 'Zeg: “Gisteren is al geweest, morgen moet nog komen.” Wijs naar de weekkalender: “Hier is vandaag. Eén dag terug is gisteren, één dag verder is morgen.”',
        watch: 'Vraag het elke ochtend even in de kring, dan slijt het in. Een kind dat de dagen kan opzeggen maar gisteren niet weet, wijst ze aan op de kalender. Op het moeilijke blad komen de seizoenen erbij: ook die beginnen steeds opnieuw.',
      },
    },
    'K:read-a-day-plan': {
      title: 'De dagplanning lezen',
      objective: 'De leerlingen lezen een dagplanning van links naar rechts en zeggen wat ervoor en wat erna komt.',
      routine: 'Hang de dagritmekaarten van vandaag op en loop samen de dag door. Vraag: wat doen we direct na het buiten spelen, wat net voor het eten? Haal dan twee kaarten van hun plek: kan de dag ook zo? Wat kan wel wisselen en wat niet? Een kind draait vandaag steeds de kaart om als iets klaar is. Op het blad staat zo’n dag in plaatjes bovenaan.',
      note: {
        mistake: 'Kinderen antwoorden vanuit hun eigen dag en niet vanuit de planning op het blad. Bij de pijl naar links kiezen ze toch wat erna komt.',
        words: 'Zeg: “Zoek eerst het plaatje in de planning. Zet je vinger erop. Wijst de pijl naar rechts? Dan zoek je wat erna komt.” Vraag: “En wat was er net voor?”',
        watch: 'Let op of een kind direct erna kan aanwijzen, of iets noemt dat veel later komt. Het makkelijke blad heeft een korte dag en alleen erna. Op het moeilijke blad staat een weekplanning: eerst de dag zoeken, dan omlaag met je vinger.',
      },
    },
    'K:simple-calendar': {
      title: 'De kalender: hoeveel nachtjes slapen?',
      objective: 'De leerlingen vinden vandaag en een datum op de kalender en tellen hoeveel nachtjes het nog duurt.',
      routine: 'Pak de kalender van de klas en hang de knijper bij vandaag. Zoek iets op waar iedereen naar uitkijkt: een verjaardag, een feest, het schoolreisje. Laat een kind van dag tot dag springen en tel samen hoeveel nachtjes slapen het nog zijn. Maak een rij van zoveel papieren slingerlusjes en knip er elke ochtend één af. Zoek daarna op het blad de plaatjes en de datums op.',
      note: {
        mistake: 'Kinderen tellen vandaag mee en komen zo op één nachtje te veel. Aan het eind van een rij weten ze niet dat je op de volgende rij verdergaat.',
        words: 'Zeg: “Zet je vinger op vandaag. Je telt pas als je springt: één sprong, één nachtje.” En op een maandblad: “Na zondag gaan we een rij lager verder, bij maandag.”',
        watch: 'Kijk of een kind springt of vakjes telt. Op het makkelijke blad staat maar één week. Wie een maandblad al leest, zoekt de eigen verjaardag op. Niet elk kind viert dezelfde feesten: kies iets van de hele groep.',
      },
    },
    'K:how-long-does-it-take': {
      title: 'Hoelang duurt het?',
      objective: 'De leerlingen vergelijken wat lang en wat kort duurt en meten tijd met klappen en met een zandloper.',
      routine: 'Dag 1: steek je handen in de lucht en zing daarna een heel liedje: wat duurde langer? Eén kind trekt zijn jas aan, jij klapt rustig en gelijk door en de kring telt mee. Dag 2: draai een zandloper van één minuut om en wees samen stil tot hij leeg is. Hoeveel blokken kun je in die tijd stapelen? Eerst denken, dan doen. Daarna meten de kinderen op het blad zelf met klappen.',
      note: {
        mistake: 'Kinderen denken dat wie de meeste klappen krijgt, gewonnen heeft of het snelst is. En ze willen dat je sneller klapt als het spannend wordt.',
        words: 'Zeg: “Meer klappen, dan duurt het langer.” Vraag: “Wat gebeurt er als ik sneller klap? Is het dan nog eerlijk gemeten?” Bij de zandloper: “Hij loopt even snel door, ook als jij stilzit.”',
        watch: 'Maak er geen wedstrijd tussen kinderen van: laat elk kind vergelijken met wat het zelf dacht. Kijk of het kind na een paar keer beter schat. Wie dit kan, bekijkt op het moeilijke blad welke zandloper het eerst leeg is.',
      },
    },
    'K:tell-full-hours': {
      title: 'Hoe laat is het? Hele uren',
      objective: 'De leerlingen vertellen waarvoor je een klok gebruikt en lezen hele uren af op een klok met wijzers en op een wekker.',
      routine: 'Dag 1: loop door de school en zoek alles waarop je kunt zien hoe laat het is: de klok, een horloge, een wekker, een telefoon, de oven. Waarvoor heb je dat nodig? Bekijk daarna de wijzers: staat de grote op de 12, dan is het een heel uur; de kleine wijst het uur aan. Dag 2: zet een oefenklok en een digitale wekker op hetzelfde uur. Wat staat er na de twee puntjes? Daarna het blad.',
      note: {
        mistake: 'Kinderen lezen de grote wijzer en zeggen bij elk heel uur “twaalf uur”. Op de wekker lezen ze 3:00 als “drie nul nul”.',
        words: 'Zeg: “De grote wijzer staat op de 12: het is een heel uur. Kijk nu naar de kleine. Waar wijst hij naar?” Bij de wekker: “Twee nullen achteraan, dan is het precies drie uur.”',
        watch: 'Kijk welke wijzer een kind het eerst aanwijst. Wijs in de klas de hele uren aan als ze er echt zijn: “Kijk, het is nu tien uur, we gaan fruit eten.” Halve uren horen bij groep 3; die hoeft een kleuter nog niet te kennen.',
      },
    },

    // ── nlk-erbij-en-eraf ───────────────────────────────────────────────────
    'K:recipe-for-two': {
      title: 'Het recept: voor één en voor twee',
      objective: 'De leerlingen lezen een recept in plaatjes voor één en zoeken uit hoeveel er nodig is als je er twee maakt.',
      routine: 'Teken een recept voor één pan soep: twee wortels en één tomaat. Speel het na in de keukenhoek met blokjes: leg eerst neer wat er in één pan gaat. We krijgen bezoek, we maken twee pannen! Leg hetzelfde er nog een keer naast en tel alles samen. Doe het ook met een recept dat de kinderen zelf bedenken. Kook je een keer echt, dan zijn het fornuis en het scherpe mes voor jou.',
      note: {
        mistake: 'Kinderen doen er één bij in plaats van alles nog een keer: twee wortels voor één pan, dus drie voor twee pannen.',
        words: 'Zeg: “Dit is voor de ene pan. En dit, precies hetzelfde, is voor de andere pan. Hoeveel wortels liggen er nu samen?” Vraag ook: “En als we er drie maken?”',
        watch: 'Kijk of een kind voor beide pannen hetzelfde neerlegt. Pas als het leggen goed gaat, is het blad aan de beurt. Wie het uit zijn hoofd zegt, legt met blokjes uit hoe het dat weet.',
      },
    },
    'K:fair-shares': {
      title: 'Is dat eerlijk verdeeld?',
      objective: 'De leerlingen zien wanneer iets niet eerlijk verdeeld is, zeggen wie te veel heeft en praten over wat er overblijft.',
      routine: 'Deel blokjes uit aan twee of drie knuffels, soms eerlijk en soms niet. De kinderen roepen “Stop!” als het niet klopt en maken het eerlijk. Deel daarna zeven blokjes uit aan drie knuffels, om de beurt één. Er blijft er één over. Wat nu? Laat verschillende kinderen iets bedenken: weggeven, bewaren, doormidden doen. Kan dat met een koekje, en met een speelgoedauto?',
      note: {
        mistake: 'Kinderen kijken of iedereen iets heeft, niet of iedereen evenveel heeft. Of ze pakken zelf het bord met het meeste en vinden dat prima.',
        words: 'Vraag: “Heeft iedereen evenveel? Hoe weet je dat?” En bij een oneerlijk bord: “Wie heeft er te veel? Hoeveel moeten er weg om het eerlijk te maken?”',
        watch: 'Luister naar de oplossing voor wat er overblijft: er zijn veel goede antwoorden. Eerlijk is niet altijd ieder evenveel, dat mogen kinderen ook zeggen. Op het blad gaat het wel om evenveel.',
      },
    },

    // ── nlk-meten (new unit) ────────────────────────────────────────────────
    'K:measure-fair': {
      title: 'Eerlijk meten met blokjes en een touwtje',
      objective: 'De leerlingen leggen blokjes netjes tegen elkaar van begin tot eind, tellen hoe lang iets is en meten met een touwtje rondom.',
      routine: 'Dag 1: meet een boek met blokjes en doe het expres verkeerd: laat gaten, begin te laat, stop te vroeg. De kinderen zeggen wat er niet eerlijk is en doen het voor. Daarna meten tweetallen drie dingen uit de klas. Dag 2: loop samen helemaal om een tafel heen: dat is rondom. Leg een touwtje om een beker, een pan en een bal, knip het af en leg de touwtjes naast elkaar. Daarna het blad.',
      note: {
        mistake: 'Kinderen laten gaten tussen de blokjes of beginnen niet bij de rand. Bij twee dingen kiezen ze wat het verst uitsteekt, ook als het later begint.',
        words: 'Zeg: “Waar begint het lint? Waar houdt het op? De blokjes liggen tegen elkaar, zonder gaatjes.” Vraag: “Steekt dit verder uit, of is het echt langer? Tel de blokjes.”',
        watch: 'Kijk naar het neerleggen, niet alleen naar het getal: eerlijk meten is belangrijker dan goed tellen. Het makkelijke blad laat foute metingen zien, het moeilijke blad gaat over rondom, met een touwtje.',
      },
    },
    'K:estimate-with-hands-and-feet': {
      title: 'Meten met je handen en voeten',
      objective: 'De leerlingen meten met handen en voeten en leggen uit waarom iemand met grote voeten er minder nodig heeft.',
      routine: 'Meet samen een lange bank: eerst jij met jouw voeten, hak tegen teen, dan een kind met zijn eigen voeten. Schrijf de twee getallen op. Hoe kan dat, dezelfde bank en toch twee getallen? Laat de kinderen daarna in tweetallen met hun handen een tafel meten: eerst zeggen hoeveel handen je denkt, dan meten. Op het blad staan de juf en een kind die dezelfde plank meten.',
      note: {
        mistake: 'Kinderen denken dat grote voeten ook een groot getal geven. Bij het meten laten ze ruimte tussen hun handen of leggen ze ze over elkaar.',
        words: 'Vraag: “Mijn voeten zijn groter. Passen er dan meer of minder in de bank?” En bij verschillende getallen: “Allebei goed gemeten! Waarom krijgen we toch niet hetzelfde?”',
        watch: 'Vergelijk de kinderen niet met elkaar, alleen met de juf of meester en met wat ze zelf dachten. Zit een kind in een rolstoel of ligt meten met voeten lastig, dan meet de hele groep met handen.',
      },
    },
    'K:compare-area': {
      title: 'Welk kleed is het grootst?',
      objective: 'De leerlingen bedekken een vlak met gelijke kaartjes, tellen ze en zeggen welk kleed groter, kleiner of even groot is.',
      routine: 'Leg twee doeken in de kring, een lange smalle en een kortere brede. Op welk doek kunnen de meeste kinderen zitten? Laat ze eerst zeggen wat ze denken. Bedek de doeken dan met vellen papier van dezelfde grootte, rand tegen rand, en tel de vellen. Laat tweetallen hetzelfde doen met een dienblad en vierkante kaartjes. Op het blad zijn de kleden van tegels: tel ze en zet ze op volgorde.',
      note: {
        mistake: 'Kinderen kiezen het langste kleed, ook als het heel smal is. Bij het bedekken laten ze gaten open of leggen ze de kaartjes over elkaar.',
        words: 'Zeg: “Dit kleed is langer. Is het dan ook groter? Laten we de tegels tellen.” Gebruik de woorden groter, kleiner en even groot: “Hier passen er zes op, daar negen.”',
        watch: 'Kijk of een kind de tegels rij voor rij telt. Raakt het de tel kwijt, dan legt het op elke tegel een blokje. Wie klaar is, zoekt op het moeilijke blad twee kleden die er anders uitzien en toch even groot zijn.',
      },
    },
    'K:compare-capacity': {
      title: 'Vol, halfvol of leeg?',
      objective: 'De leerlingen gebruiken vol, halfvol, bijna leeg en leeg en zetten bekers op volgorde van weinig naar veel.',
      routine: 'Laat de kinderen aan de watertafel of zandtafel vullen en leeggieten met bekers en flessen van plastic. Loop rond en geef er woorden bij: vol, halfvol, bijna leeg, leeg. Zet daarna drie gelijke bekers neer met weinig, meer en veel water. Een kind zet ze op volgorde. Schep ook een kan vol en tel de bekers: hoeveel gaan erin? Leg een handdoek klaar en droog natte plekken op de vloer meteen.',
      note: {
        mistake: 'Kinderen noemen alles waar iets in zit vol. Bij echte dingen kiezen ze het hoogste ding, niet het ding waar het meeste in kan.',
        words: 'Zeg: “Er past nog water bij, dus hij is niet vol.” Vraag: “Waar kan het meeste in, in de emmer of in het kopje? Hoe kunnen we dat uitzoeken?”',
        watch: 'Luister of een kind de woorden zelf gebruikt tijdens het gieten; dat zegt meer dan het blad. Op het makkelijke blad luistert het naar één woord, op het moeilijke blad telt het hoeveel bekers erin gaan.',
      },
    },
    'K:pour-and-compare': {
      title: 'Hoog glas, breed glas',
      objective: 'De leerlingen gieten over, tellen bekers en leggen uit dat het evenveel blijft als je er niets bij doet of weghaalt.',
      routine: 'Giet drie bekers water in een hoge smalle beker en drie in een lage brede bak, allebei doorzichtig. De kinderen tellen hardop mee. Waar zit het meeste in? Veel kinderen wijzen naar het hoge water. Giet de brede bak leeg in een derde hoge beker en vergelijk opnieuw. Laat ze het daarna zelf doen met water of zand: eerst zeggen, dan gieten. Op het blad zegt een kind iets over het gieten: klopt dat?',
      note: {
        mistake: 'Kinderen kijken alleen hoe hoog het water staat. In de smalle beker staat het hoog, dus zeggen ze dat er meer in zit.',
        words: 'Vraag: “Heb ik er water bij gedaan? Is er iets weggegaan?” En: “Wat gebeurt er als ik het weer teruggiet?” Laat het kind het doen en zelf zeggen wat het ziet.',
        watch: 'Een kleuter die “meer” blijft zeggen, doet het niet fout: dit inzicht komt vanzelf met veel gieten. Druk het antwoord er niet in, laat het nog eens gieten. Op het moeilijke blad meet het kind zelf hoeveel bekers er in een pan gaan.',
      },
    },
    'K:weigh-with-a-balance': {
      title: 'Wegen met een balans',
      objective: 'De leerlingen voelen en zien wat zwaarder is, ontdekken dat groot niet altijd zwaar is en wegen iets met blokjes.',
      routine: 'Dag 1: laat een kind in elke hand één ding houden, met de armen als een balans: de zware kant zakt. Leg de dingen daarna op een echte balans. Klopt het? Dag 2: vergelijk een grote opgeblazen ballon met een kleine steen: wat denk je, wat voel je, wat zie je? Weeg dan een appel met houten blokjes tot de balans recht staat en tel de blokjes. Daarna het blad.',
      note: {
        mistake: 'Kinderen denken dat het grootste ding het zwaarst is. Of ze lezen de balans andersom: wat hoog hangt, lijkt hun meer.',
        words: 'Zeg: “De zware kant gaat omlaag, net als op de wip.” Vraag voor het wegen: “Wat denk je? Welke kant gaat zakken?” En erna: “De ballon is groot. Is hij ook zwaar?”',
        watch: 'Kijk of een kind na het voelen zijn gok durft bij te stellen. Heb je geen balans, dan werkt een kleerhanger met twee tasjes ook. Op het moeilijke blad telt het kind blokjes en tekent het wat het zelf gewogen heeft. Kapotte ballonnen ruim je meteen op.',
      },
    },

    // ── nlk-tellen-tot-20 ───────────────────────────────────────────────────
    'K:compare-numbers-to-20': {
      title: 'Groter, kleiner of gelijk?',
      objective: 'De leerlingen vergelijken getallen tot 20, zetten er drie op volgorde van klein naar groot en zeggen welk getal ertussen hoort.',
      routine: 'Span een waslijn en laat de kinderen getalkaartjes tot en met 20 met knijpers op volgorde hangen. Twee kinderen trekken een kaartje: wie heeft het grootste getal, en hoe weet je dat? Kijk op de waslijn. Laat daarna drie kinderen met een kaartje op volgorde gaan staan, van klein naar groot. Haal er ook eens een kaartje af: welk getal is weg? Daarna het blad.',
      note: {
        mistake: 'Kinderen vinden 9 groter dan 12, omdat ze naar de losse cijfers kijken. Of ze schrijven de getallen over in plaats van 1, 2 en 3 bij klein, middel en groot.',
        words: 'Vraag: “Welk getal hoor je later als je telt? Dat is het grootste.” Laat het aanwijzen: “Waar hangt 9, waar hangt 12?” Zeg: “Schrijf 1 bij het kleinste getal, niet het getal zelf.”',
        watch: 'Kijk of een kind de waslijn gebruikt om het te bewijzen. De stippen op het makkelijke blad helpen wie de getallen nog niet vlot leest. Gelijk is ook een antwoord: laat twee kinderen met hetzelfde kaartje naast elkaar staan.',
      },
    },
    'K:name-the-coins': {
      title: 'Munten en briefjes',
      objective: 'De leerlingen herkennen de munten van 1 en 2 euro en de briefjes van 5 en 10 euro en zeggen waar het meeste geld ligt.',
      routine: 'Bekijk in een kleine kring echt geld: munten van 1 en 2 euro en briefjes van 5 en 10 euro. Wat staat erop, welke kleur heeft het, wat is een munt en wat een briefje? Leg een munt van 2 euro naast twee munten van 1 euro: dat is evenveel waard. Laat de kinderen daarna met speelgeld kiezen: waar ligt het meeste geld? Tel het echte geld na afloop na en laat iedereen de handen wassen.',
      note: {
        mistake: 'Kinderen tellen de munten en niet de euro’s: drie munten van 1 euro lijken meer dan één briefje van 5.',
        words: 'Zeg: “Tel niet hoeveel munten er liggen, maar hoeveel euro het is.” Wijs op de 2: “Voor deze ene munt krijg je evenveel als voor die twee samen.”',
        watch: 'Kijk of een kind het getal op de munt of het briefje afleest. Leg bij elke munt van 2 euro twee blokjes als het lastig is. Praat over duur en goedkoop met dingen uit de winkelhoek, niet over wat kinderen thuis hebben.',
      },
    },
    'K:pay-with-whole-euros': {
      title: 'Winkeltje spelen: precies betalen',
      objective: 'De leerlingen leggen een bedrag in hele euro’s neer en zeggen of er genoeg geld is en hoeveel er nog bij moet.',
      routine: 'Maak van de winkelhoek een echte winkel: een kassa, prijskaartjes van 1 tot en met 10 euro en speelgeld. Speel eerst zelf de klant: leg voor een bal van 5 euro munten van 1 en 2 euro neer en tel hardop door. Kan het ook met andere munten? Kom daarna met te weinig geld: hoeveel moet er nog bij? Laat de winkel een week open. Op het blad zoeken de kinderen waarmee je precies betaalt.',
      note: {
        mistake: 'Kinderen tellen elke munt als 1 euro, ook de munt van 2. Of ze denken dat je met de meeste munten altijd genoeg hebt.',
        words: 'Zeg bij de munt van 2: “Dat zijn er al twee. Nu tel je door: drie, vier, vijf.” Vraag: “Is het precies genoeg, te veel of te weinig?”',
        watch: 'Kijk of een kind doortelt vanaf de munt van 2. Zo niet, dan betaalt het alles met munten van 1 euro; dat is het makkelijke blad. Op het moeilijke blad komen de briefjes van 5 en 10 euro erbij.',
      },
    },
  },
};

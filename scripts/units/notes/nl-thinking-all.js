'use strict';
/**
 * Lerarennotities, Nederlands, logisch denken van groep 2 tot en met groep 5 (Daily Teaching System). Vier blokken:
 * nlk-goed-kijken-en-denken, nl1-kleine-speurneuzen, nl2-aanwijzingen-en-redenen, nl3-logicawerkplaats. Geschreven vanuit
 * wat de Nederlandse werkbladen PRINTEN (out/units/author-nl-thinking.md) en de generatoren onder
 * scripts/worksheet-gen/types/ (het gepubliceerde niveau 2): K-039 4 rijen van 5, één ander plaatje uit hetzelfde thema;
 * K-058 6 paren; K-057 5 paren; K-069 4 rijen, drie keuzes; K-405 altijd de egel naar de appelboom; G1-413 3 tot 6
 * verschillen; G1-415 een vos en een konijn; G1-423 vier touwtjes; G1-422 de kortste weg is 6 tot 9 stukjes, elk stukje
 * met één putdeksel; G1-349 omcirkelde en doorgestreepte plaatjes, twee logigrammen van 3 bij 3; G2-319 alleen
 * nee-aanwijzingen; G2-345 twee opgeloste roosters met elk vijf zinnen; G2-344 ja, nee, of en «Het kind met … is niet …»;
 * G2-389 elke zin begint met «Op plaatje 2 is»; G3-353 10 plaatjes, «groot» = groot getekend; G3-378 twee logigrammen
 * van 4 bij 4 met nee- en of-aanwijzingen, geen antwoordstrook; G3-379 één logigram, drie kinderen, het thema van het blad en een tweede set (fruit, of huisdieren bij een fruitblad).
 */
module.exports = {
  loc: 'nl',
  points: {
    // ---------- Groep 2: Goed kijken en denken ----------
    'K:same-different-visual': {
      title: 'Gelijk en anders: wat hoort er niet bij?',
      objective: 'De leerlingen bekijken rijen van 5 plaatjes, omcirkelen in elke rij het ene plaatje dat anders is en verbinden de 6 tweelingparen op het blad met een lijn.',
      note: {
        mistake: 'Kleuters omcirkelen het eerste plaatje dat hun opvalt, zonder de hele rij te bekijken, of zetten twee rondjes in één rij. Vier plaatjes in een rij zijn precies gelijk en het vijfde is een ander ding uit hetzelfde thema (een ander dier, een andere bloem): wie alleen “een dier” of “een bloem” ziet, vindt het niet. Bij de paren trekken ze een lijn naar het plaatje dat het dichtstbij staat, maar de tweelingen staan nooit naast elkaar.',
        words: 'Laat de kleuters eerst met hun vinger langs de rij gaan: “Kijk naar alle vijf. Welke is niet hetzelfde als de andere?” Vraag daarna: “Wat is er anders aan dit plaatje?” Bij de paren: “Kies één plaatje en zoek zijn tweeling. Pas als je hem gevonden hebt, trek je de lijn.” Speel het eerst in de kring met vier gelijke blokjes en één ander.',
        watch: 'Goed: één rondje per rij, om het plaatje dat anders is, en elk plaatje één keer met zijn tweeling verbonden. Een kleuter die twee rondjes zet, gokt: vraag “Waarom deze?” en wacht op een woord dat het verschil noemt. Wie het meteen kan uitleggen, mag in de kring zelf een rij leggen met één ding dat er niet bij hoort.',
      },
    },
    'K:spot-the-difference': {
      title: 'Wat is er veranderd? Verschillen en lege plekken',
      objective: 'De leerlingen vergelijken het bovenste en het onderste plaatje stukje voor stukje, omcirkelen de 3 grote verschillen en de 3 lege plekken waar iets weg is, en zetten voor elk een vinkje in een vakje.',
      note: {
        mistake: 'Kleuters zoeken kriskras door het onderste plaatje en omcirkelen hetzelfde verschil twee keer, of iets wat in beide plaatjes gelijk is. Op “Wat ontbreekt er in het plaatje?” omcirkelen ze een ding dat er nog staat in plaats van de lege plek waar iets weg is.',
        words: 'Zeg: “Leg één vinger op een stukje van het bovenste plaatje en je andere vinger op dezelfde plek onderaan. Hetzelfde of anders?” “Rondje erom, dan een vinkje: drie vakjes, drie verschillen.” Vertel dat een verschil iets kan zijn wat weg is, wat erbij gekomen is, wat door iets anders vervangen is of wat groter of kleiner geworden is. Bij het tweede blad: “Zoek de lege plek. Wat stond daar in het bovenste plaatje?”',
        watch: 'Goed: 3 rondjes in het onderste plaatje en 3 vinkjes; op het tweede blad staat elk rondje om een lege plek. Een kleuter die er twee heeft en vastloopt, legt een vinger op wat al gevonden is en kijkt naar de rest. Laat bij het nabespreken in de kring elk verschil hardop zeggen: “Hier is iets weg.” “Dit is groter geworden.”',
      },
    },
    'K:shadow-closure': {
      title: 'Schaduwen en halve plaatjes',
      objective: 'De leerlingen verbinden 5 plaatjes met de schaduw die dezelfde omtrek heeft, en kiezen bij een plaatje waarvan alleen de bovenkant te zien is het hele plaatje uit drie.',
      note: {
        mistake: 'Kleuters trekken de lijn naar de schaduw die er recht tegenover staat of die even groot lijkt, niet naar de schaduw met dezelfde vorm, zodat twee lange, smalle schaduwen verwisseld worden. Bij “Wat is het?” kiezen ze het plaatje met dezelfde kleur als het stukje, niet het plaatje met precies die bovenkant.',
        words: 'Zeg: “Volg de rand van de schaduw met je vinger. Welk plaatje heeft dezelfde rand?” Vraag: “Is hij puntig? Rond? Heeft hij poten, een handvat, blaadjes?” Bij het halve plaatje: “Waar zou dit de bovenkant van kunnen zijn? Welk heel plaatje heeft precies deze bovenkant?”',
        watch: 'Goed: elk plaatje met één schaduw verbonden en elke schaduw één keer gebruikt; op het tweede blad één rondje per rij, om het hele plaatje dat past. Wie vanuit één plaatje twee lijnen trekt, telt de lijnen na: uit elk plaatje komt één lijn. Knip in de kring een schaduw uit zwart papier en laat een kleuter die op het plaatje leggen; dat overtuigt meer dan uitleg.',
      },
    },
    'K:mazes': {
      title: 'Doolhof: help de egel naar de appelboom',
      objective: 'De leerlingen bekijken eerst het hele doolhof en tekenen dan één doorlopende lijn over de weg van de egel naar de appelboom; loopt de weg dood, dan gaan ze terug.',
      note: {
        mistake: 'Kleuters tekenen recht op de appelboom af, dwars over het gras tussen de wegen, tekenen door in een doodlopend stuk in plaats van terug te gaan, of beginnen bij het vlaggetje. Sommigen tillen het potlood op en beginnen opnieuw op een plek die dichterbij lijkt.',
        words: 'Zeg: “Zoek het begin: het blauwgroene rondje met het witte pijltje bij de egel. Zoek het eind: het vlaggetje bij de appelboom.” “Loop de weg eerst met je vinger. Houdt de weg op, ga dan terug naar de plek waar hij splitste en probeer de andere kant.” “Je potlood blijft op de weg.” Op elk blad gaat de egel naar de appelboom; alleen de wegen en de doodlopende stukken zijn steeds nieuw.',
        watch: 'Goed: één doorlopende lijn binnen de weg, van het beginrondje tot het vlaggetje, nergens over het gras. Een kleuter die oversteekt, gokt: laat hem de weg nog eens met zijn vinger lopen en elke bocht hardop zeggen (“naar links”, “rechtdoor”). Op het scherm trekt de kleuter de lijn over de weg en laat hij die nakijken; het antwoordblad laat de weg zien.',
      },
    },

    // ---------- Groep 3: Kleine speurneuzen ----------
    '1:find-the-differences': {
      title: 'Verschillen zoeken en tellen',
      objective: 'De leerlingen vergelijken twee plaatjes, omcirkelen elk verschil in het onderste plaatje, ook wat er weg is, tellen hun rondjes en schrijven het aantal (3 tot 6) in het vakje.',
      note: {
        mistake: 'Leerlingen stoppen na de eerste verschillen die opvallen, tellen een verschil dubbel of zien niet wat er weg is. Het blad zegt niet hoeveel verschillen er zijn, dus sommigen schrijven het getal dat ze verwachten in plaats van hun rondjes te tellen. Een ding dat omgedraaid of een stukje verschoven is, missen ze vaak.',
        words: 'Zeg: “Werk stukje voor stukje: de lucht, de grond, de linkerkant, de rechterkant.” “Ook iets wat weg is, is een verschil. Zie je een lege plek?” “Eerst omcirkelen, dan je rondjes tellen, dan pas het getal schrijven.” Vertel dat iets ook erbij gekomen kan zijn, groter of kleiner, verschoven of omgedraaid.',
        watch: 'Goed: een rondje om elk verschil en in het vakje een getal dat klopt met de rondjes. Klopt het niet, dan tikt de leerling de rondjes één voor één aan en telt opnieuw. Laat wie klaar is vergelijken met een maatje: “Hebben jullie dezelfde gevonden? Wijs er een aan die je maatje niet had.”',
      },
    },
    '1:find-the-differences#spiegelbeeld': {
      title: 'Spiegelbeeld: verschillen zoeken en vouwen',
      objective: 'De leerlingen vergelijken twee paren plaatjes, een vos en een konijn, waarin plaatje 2 gespiegeld is, omcirkelen de 4 dingen of lege plekken die toch anders zijn (2 per paar), zetten voor elk een vinkje en vouwen op de lijn om na te kijken.',
      note: {
        mistake: 'Leerlingen omcirkelen het spiegelen zelf (“De vos kijkt de andere kant op!”), maar heel plaatje 2 is omgedraaid en dat is geen verschil. Anderen zoeken in beide plaatjes aan dezelfde kant, terwijl wat in plaatje 1 links staat in plaatje 2 rechts staat.',
        words: 'Zeg: “Plaatje 2 is een spiegelbeeld. Alles wat hier naar rechts wijst, wijst daar naar links. Dat telt niet.” “Begin bij de vouwlijn en werk in beide plaatjes tegelijk naar buiten.” Laat een spiegeltje op de vouwlijn zetten, of het blad vouwen en tegen het raam houden: “Waar de plaatjes niet op elkaar passen, zit het verschil.”',
        watch: 'Goed: 4 rondjes, 2 bij elk paar, en 4 vinkjes. Wie iets omcirkelt alleen omdat het de andere kant op kijkt, vouwt het blad en kijkt: valt het precies op zichzelf? Dan is het geen verschil. Wie alle vier vindt zonder te vouwen, legt aan een maatje uit waarom het spiegelen niet meetelt.',
      },
    },
    '1:mazes': {
      title: 'Doolhoven: eerst kijken, touwtjes volgen, obstakels ontwijken',
      objective: 'De leerlingen bekijken eerst het hele doolhof en tekenen de weg van de orang-oetan naar de bananenboom, volgen 4 warrige touwtjes van een dier naar een vlieger of ballon, en zoeken voor de ijsbeer een weg naar de iglo zonder walrus of gat in het ijs.',
      note: {
        mistake: 'In de jungle beginnen leerlingen meteen te tekenen en komen ze diep in een doodlopende weg terecht. Bij de touwtjes springen ze bij een kruising over op een ander touwtje, zodat twee dieren dezelfde vlieger krijgen. Bij de ijsbeer nemen ze de kortste weg naar de iglo, ook als daar een walrus of een gat in het ijs op ligt.',
        words: 'Zeg: “Eerst kijken, dan pas tekenen. Waar is het eind? Welke wegen komen daar uit?” Bij de touwtjes: “Houd je vinger op één touwtje. Bij een kruising blijf je op het jouwe.” “Elk nummer schrijf je maar één keer op.” Bij de ijsbeer: “Kijk onderaan welke dingen je moet ontwijken. Ligt er zo’n ding op jouw weg? Zoek dan een andere.”',
        watch: 'Goed: één lijn binnen de wegen door de jungle tot de bananenboom; vier nummers in vier vakjes, geen nummer twee keer; bij de ijsbeer een weg zonder één walrus of gat. Wie twee keer hetzelfde nummer heeft, volgt beide touwtjes met twee vingers terug van de vlieger naar het dier. Wie de touwtjes vlot oplost, legt uit hoe hij bij een kruising op zijn eigen touwtje blijft.',
      },
    },
    '1:logic-picture-clues': {
      title: 'Logigram met plaatjes',
      objective: 'De leerlingen lezen bij elke naam de plaatjesaanwijzingen (omcirkeld: het kind heeft het, doorgestreept: het kind heeft het niet), strepen door in het rooster en omcirkelen in twee logigrammen van drie kinderen en drie plaatjes wat elk kind heeft.',
      note: {
        mistake: 'Leerlingen zien een doorgestreept plaatje aan voor het plaatje van het kind en omcirkelen juist dat. Anderen vinden het antwoord voor één kind en vergeten dat niemand anders datzelfde plaatje kan hebben. Bij een omcirkelde aanwijzing strepen ze de rest van de rij niet door.',
        words: 'Zeg: “Een rondje betekent ja: Sem heeft het. Een streep betekent nee: Sem heeft het niet.” “Heeft een kind een plaatje? Streep dan de rest van zijn rij door, en dat plaatje bij alle andere kinderen.” “Staan er twee kruisjes in een rij, dan is het laatste vakje het antwoord.” Doe het eerste logigram samen op het bord.',
        watch: 'Goed: elk kind heeft één omcirkeld plaatje in de antwoordstrook en geen plaatje is aan twee kinderen gegeven. Wijs bij elk logigram één antwoord aan en vraag: “Welke aanwijzing vertelde je dat?” Wie zegt “dat wist ik gewoon”, lost het logigram nog een keer met je op, aanwijzing voor aanwijzing.',
      },
    },

    // ---------- Groep 4: Aanwijzingen en redenen ----------
    '2:find-differences': {
      title: 'Tien verschillen zoeken en opschrijven',
      objective: 'De leerlingen omcirkelen 10 verschillen in twee paren plaatjes, 5 per paar, en omcirkelen op het tweede blad de 3 verschillen tussen twee plaatjes, waarover ze elk één zin schrijven die begint met “Op plaatje 2 is”, met woorden uit de twee stroken.',
      note: {
        mistake: 'Leerlingen vinden de grote verschillen en stoppen bij 7 of 8, of zetten twee vinkjes voor één verschil. In de zinnen noemen ze alleen het ding (“Op plaatje 2 is de boom.”) zonder te zeggen wat ermee gebeurd is, of ze schrijven bij alles “anders”.',
        words: 'Zeg: “Vijf in dit paar, vijf in dat paar. Onder het paar een vinkje voor elk verschil.” Bij het schrijven: “Zeg wat het is en wat ermee gebeurd is: Op plaatje 2 is de boom kleiner.” “Kies het woord uit de strook dat precies zegt wat er gebeurd is: weg, nieuw, groter, kleiner, verplaatst, omgedraaid. Anders gebruik je alleen als het ene ding een ander ding geworden is.”',
        watch: 'Goed: 10 vinkjes, 5 onder elk paar, en drie zinnen die elk een ding noemen en zeggen wat ermee gebeurd is, met een hoofdletter en een punt. Een ware zin over een omcirkeld verschil telt ook in eigen woorden. Wie bij 8 blijft steken, kijkt onder welk paar te weinig vinkjes staan en zoekt daar stukje voor stukje verder.',
      },
    },
    '1:mazes#kortste-weg': {
      title: 'Stadsdoolhof: de kortste weg tellen',
      objective: 'De leerlingen zoeken in het stadsdoolhof de kortste weg voor de takelwagen naar de groene auto, tekenen die en schrijven op hoeveel stukjes straat het zijn (6 tot 9).',
      note: {
        mistake: 'Leerlingen kiezen de weg die er het rechtst uitziet of de minste bochten heeft, maar op dit blad is er altijd een langere weg met minder bochten, en de rechte weg naar de auto is versperd. Anderen slaan bij een bocht een stukje straat over en schrijven een te klein getal.',
        words: 'Zeg: “Er gaan veel straten naar de groene auto. Tel de stukjes op twee wegen: welke heeft er het minst?” “Op elk stukje straat ligt één rond putdeksel. Tik de putdeksels op jouw weg aan en tel ze.” “Schrijf het getal pas op als je zeker weet dat geen andere weg korter is.”',
        watch: 'Goed: één lijn langs de straten van de takelwagen tot de groene auto, over de kortste weg, en in het vakje het aantal stukjes van die weg. Wie een langere weg koos, telt samen met jou beide wegen: “Deze is twee stukjes langer. Welke neemt de takelwagen?” Wie de kortste weg snel ziet, tekent een omweg en laat een maatje de stukjes tellen.',
      },
    },
    '1:logic-picture-clues#herhaling': {
      title: 'Logigram met plaatjes: herhaling',
      objective: 'De leerlingen lossen de logigrammen met plaatjesaanwijzingen opnieuw op, vullen het rooster helemaal in voordat ze een antwoord omcirkelen en noemen bij elk antwoord de aanwijzing die het bewijst.',
      note: {
        mistake: 'Wie dit in groep 3 deed, is vaak vergeten wat de streep door een plaatje betekent. Anderen omcirkelen al in de antwoordstrook voordat het rooster vol is en moeten gummen als een latere aanwijzing niet past.',
        words: 'Herhaal de tekens snel op het bord: rondje is ja, streep is nee. Laat het eerste logigram alleen maken en het tweede in tweetallen: de een leest de aanwijzingen voor, de ander streept door. Zeg: “Maak eerst het rooster af, dan pas omcirkelen.” Vertel dat in de volgende les de aanwijzingen als zinnen op het blad staan (“Julia heeft … niet.”), maar dat het rooster op dezelfde manier werkt.',
        watch: 'Let op of de leerling het rooster gebruikt of meteen in de strook gokt. Goed: elk vakje heeft een kruisje of is het antwoord, en de antwoorden kloppen met alle aanwijzingen. Wie beide logigrammen zonder gummen oplost, is klaar voor de zinnen; wie rondje en streep nog verwart, krijgt de twee tekens op een briefje naast het blad.',
      },
    },
    '2:logic-grid': {
      title: 'Logigram: drie aanwijzingen, één antwoord',
      objective: 'De leerlingen lezen per logigram drie nee-aanwijzingen (“Daan heeft … niet.”, “… is niet van Daan.”), strepen door tot elk van de drie kinderen één plaatje heeft, en lezen twee opgeloste roosters om bij vijf zinnen per rooster te beslissen of ze waar zijn of niet.',
      note: {
        mistake: 'Leerlingen zetten een vinkje bij een nee-aanwijzing omdat het kind en het plaatje samen in de zin staan; vooral “… is niet van Daan” lezen ze als “Daan heeft …”. Op het waar-of-niet-waarblad omcirkelen ze het teken dat in het vakje van het rooster staat, zodat een ware zin als “Emma heeft … niet.” een omcirkeld kruisje krijgt.',
        words: 'Zeg: “Zegt de aanwijzing ja of nee? Nee wordt een kruisje.” “Twee kruisjes in een rij: het laatste vakje krijgt een vinkje. Staat er een vinkje, streep dan de rest van de kolom door.” Bij het opgeloste rooster: “Zoek het kind en het plaatje. Zegt het vakje hetzelfde als de zin? Dan is de zin waar en omcirkel je het vinkje.” Laat zien dat “Het kind met … is Emma” hetzelfde betekent als “Emma heeft …”.',
        watch: 'Goed: één vinkje in elke rij en kolom, de rest kruisjes, en in de strook het plaatje van elk kind omcirkeld; op het tweede blad het vinkje omcirkeld bij ware zinnen en het kruisje bij zinnen die niet waar zijn. Vraag bij een nee-zin: “Is die waar? Hoe weet je dat?” Wie antwoordt vanuit het teken in het vakje en niet vanuit de zin, leest de zin samen met je hardop.',
      },
    },

    // ---------- Groep 5: Logicawerkplaats ----------
    '3:two-attribute-sort': {
      title: 'Sorteren met twee cirkels',
      objective: 'De leerlingen sorteren 10 genummerde plaatjes op twee kenmerken tegelijk, soort en grootte, en schrijven elk nummer in de linkercirkel, de rechtercirkel, het midden of het kader buiten de cirkels.',
      note: {
        mistake: 'Leerlingen schrijven een groot plaatje van de goede soort in één cirkel in plaats van in het midden, of vergeten de plaatjes die nergens bij passen. Sommigen sorteren alleen op grootte, want dat zie je het snelst. Anderen denken aan hoe groot het ding in het echt is in plaats van aan hoe groot het getekend is.',
        words: 'Zeg: “Stel bij elk plaatje twee vragen: Is het van deze soort? Is het groot getekend?” “Ja en ja: in het midden. Ja en nee: alleen in de linkercirkel. Nee en ja: alleen in de rechtercirkel. Nee en nee: in het kader erbuiten.” Wijs voor het begin het plaatje en het woord boven de linkercirkel aan, en het opschrift “Grote plaatjes” bij de rechter. “Elk ding staat er groot én klein op: kijk naar de tekening, niet naar het echte ding.”',
        watch: 'Goed: elk nummer één keer geschreven, op de plek die de twee antwoorden geven. Wijs een nummer in het midden aan en vraag: “Waarom staat het daar?”; het antwoord noemt beide kenmerken. Wie het zeker weet, tekent een eigen diagram met twee cirkels en twee eigen kenmerken, bijvoorbeeld voor de schoenen in de klas.',
      },
    },
    '2:logic-grid#of-aanwijzingen': {
      title: 'Logigram met ja-, nee- en of-aanwijzingen',
      objective: 'De leerlingen vullen twee logigrammen van drie kinderen en drie plaatjes in met aanwijzingen van drie soorten (ja: een vinkje, nee: een kruisje, of: het derde plaatje doorstrepen) en omcirkelen het antwoord voor elk kind.',
      note: {
        mistake: 'Leerlingen zetten bij een of-aanwijzing een vinkje onder allebei de plaatjes, of laten haar liggen omdat ze niets zeker zegt. De aanwijzing “Het kind met … is niet Luuk” lezen ze als “Luuk heeft …” en ze zetten een vinkje waar een kruisje hoort.',
        words: 'Zeg: “Lotte heeft de appel of de peer. Dan heeft ze het derde plaatje niet: een kruisje in Lottes rij onder dat plaatje.” “Het kind met … is niet Luuk. Wat betekent dat voor Luuks rij? Een kruisje onder dat plaatje.” Laat de leerlingen bij elke aanwijzing eerst vragen: “Geeft deze een vinkje, een kruisje, of streept ze iets weg?”',
        watch: 'Goed: één vinkje in elke rij en kolom en het antwoord van elk kind omcirkeld. Neem één of-aanwijzing klassikaal en laat de leerlingen met hun vingers tonen: twee plaatjes kunnen nog, één valt af. Wie zonder gummen klaar is, schrijft zelf een of-aanwijzing voor een maatje.',
      },
    },
    '3:logic-grids': {
      title: 'Logigram 4 bij 4: zes aanwijzingen',
      objective: 'De leerlingen lossen twee logigrammen van vier kinderen en vier plaatjes op met elk zes aanwijzingen (“… heeft … niet.” en “… heeft … of …”), en strepen door en vinken aan tot elke rij en elke kolom één antwoord heeft.',
      note: {
        mistake: 'Leerlingen zetten de kruisjes van elke aanwijzing en stoppen dan, zonder te zien dat drie kruisjes in een rij een vinkje opleveren en dat dat vinkje de rest van de kolom wegstreept. Een of-aanwijzing sluit op een rooster van 4 bij 4 twee plaatjes uit, niet één; veel leerlingen strepen er maar één door.',
        words: 'Zeg: “Na elk vinkje: streep de rest van de rij en de kolom door.” “Drie kruisjes in een rij of kolom? Het laatste vakje krijgt het vinkje.” “Finn heeft de bal of de pop. Welke twee plaatjes kan hij dan niet hebben? Streep ze allebei door.” Laat de aanwijzingen meer dan één keer langslopen: een aanwijzing die eerst niets oplevert, helpt soms als er al een vinkje staat.',
        watch: 'Goed: in beide logigrammen één vinkje in elke rij en kolom, en alle zes aanwijzingen kloppen. Het blad heeft geen antwoordstrook, dus laat de leerling de antwoorden hardop zeggen: “Wie heeft wat?” Wie vastloopt met twee open vakjes in elke rij, is meestal vergeten na een vinkje de kolom door te strepen.',
      },
    },
    '3:logic-grids#twee-kenmerken': {
      title: 'Logigram met twee kenmerken: drie roosters',
      objective: 'De leerlingen zoeken in één logigram met 4 tot 6 aanwijzingen voor elk van drie kinderen één plaatje uit het thema van het blad en één uit een tweede set (fruit, of huisdieren op een fruitblad), gebruiken de aanwijzingen die de twee sets verbinden en vullen alle drie de roosters in.',
      note: {
        mistake: 'Leerlingen vullen één rooster in en vergeten dat een verbindende aanwijzing als “Het kind met … heeft ook …” een vinkje geeft in het onderste rooster, waar de twee sets elkaar kruisen. Anderen weten welk kind een plaatje uit de eerste set heeft, maar zetten dat niet door naar het rooster van de tweede set.',
        words: 'Zeg: “Wie de kat heeft, heeft ook de banaan. Zoek de kat en de banaan in het onderste rooster en zet een vinkje waar hun rij en kolom elkaar kruisen.” “Weet je wie de kat heeft, dan weet je ook wie de banaan heeft: zet het vinkje in de rij van datzelfde kind in het andere rooster.” “Na elk vinkje: kijk in de andere twee roosters wat je nu ook weet.”',
        watch: 'Goed: één vinkje in elke rij en kolom van alle drie de roosters, en antwoorden die bij elkaar passen: het kind met het ene plaatje uit een verbindende aanwijzing heeft ook het andere. Laat de leerling het antwoord in een hele zin zeggen: “Tess heeft de hond en de peer.” Wie dat kan, bedenkt zelf een verbindende aanwijzing voor een maatje.',
      },
    },
  },
};

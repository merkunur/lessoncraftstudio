/**
 * _nl-world-3-facts.js: the right answer (a) and the wrong answers (w) of every question of batch nl-world-3 that a drawing or
 * a table on the page does not decide, read row by row by the author. qa/verify-nl-world-3.js compares each printed page
 * with it; a row or an answer that is not here fails. Picture names stand behind #: another picture beside a word fails too.
 */
'use strict';
module.exports = {
  "G3-712": {
    "tf|Waar of niet waar? Kruis aan.": {
      "In een bos groeit alles even hoog.": { a: "niet waar", w: ["waar"] },
      "Mos heeft genoeg aan weinig licht.": { a: "waar", w: ["niet waar"] },
      "De moslaag krijgt het meeste zonlicht.": { a: "niet waar", w: ["waar"] },
      "De kruidlaag is hoger dan de struiklaag.": { a: "niet waar", w: ["waar"] },
      "Een beuk hoort bij de kruidlaag.": { a: "niet waar", w: ["waar"] },
      "De struiklaag is de hoogste laag van het bos.": { a: "niet waar", w: ["waar"] },
      "Onder een dicht bladerdak is het donker.": { a: "waar", w: ["niet waar"] },
      "In de herfst valt er blad op de moslaag.": { a: "waar", w: ["niet waar"] },
      "In de kruidlaag groeien varens en bosanemonen.": { a: "waar", w: ["niet waar"] },
      "Een eik hoort bij de boomlaag.": { a: "waar", w: ["niet waar"] }
    },
    "sort|In welke laag groeit de plant als hij volwassen is?": {
      "een varen": { a: "kruidlaag", w: ["boomlaag","struiklaag"] },
      "een hazelaar": { a: "struiklaag", w: ["boomlaag","kruidlaag"] },
      "een bosanemoon": { a: "kruidlaag", w: ["boomlaag","struiklaag"] },
      "een eik": { a: "boomlaag", w: ["struiklaag","kruidlaag"] },
      "een vlier": { a: "struiklaag", w: ["boomlaag","kruidlaag"] },
      "een beuk": { a: "boomlaag", w: ["struiklaag","kruidlaag"] },
      "een berk": { a: "boomlaag", w: ["struiklaag","kruidlaag"] },
      "een brandnetel": { a: "kruidlaag", w: ["boomlaag","struiklaag"] },
      "een grove den": { a: "boomlaag", w: ["struiklaag","kruidlaag"] },
      "een meidoorn": { a: "struiklaag", w: ["boomlaag","kruidlaag"] },
      "vingerhoedskruid": { a: "kruidlaag", w: ["boomlaag","struiklaag"] },
      "een hulst": { a: "struiklaag", w: ["boomlaag","kruidlaag"] }
    },
    "match|Hoe hoog is de laag? Trek een lijn.": {
      "de kruidlaag": { a: "tot ongeveer 1 meter" },
      "de boomlaag": { a: "hoger dan 5 meter" },
      "de struiklaag": { a: "van 1 tot 5 meter" },
      "de moslaag": { a: "een paar centimeter" }
    },
    "ask|Lees de tabel. Kruis aan.": {
      "Waar komt het minste licht?": { a: "bij de grond in juli", w: ["bij de grond in april","in de struiken in juli"] },
      "Hoeveel van de 100 lichtstralen komen in april bij de grond?": { a: "50 stralen", w: ["4 stralen","60 stralen"] },
      "Waardoor is het in juli donkerder dan in april?": { a: "De bomen hebben dan veel blad.", w: ["De zon schijnt dan korter.","Het mos is dan hoger."] },
      "Welke laag krijgt in juli 15 van de 100 lichtstralen?": { a: "de struiklaag", w: ["de moslaag","de boomlaag"] },
      "Hoeveel van de 100 lichtstralen komen in juli bij de grond?": { a: "4 stralen", w: ["15 stralen","50 stralen"] }
    },
  },
  "G3-924": {
    "sort|Hoe komt dit dier de winter door? Kruis aan.": {
      "de grutto #nl1-om-grutto": { a: "trekt weg", w: ["winterslaap","blijft wakker"] },
      "de vos #animals/fox": { a: "blijft wakker", w: ["winterslaap","trekt weg"] },
      "de haas #hare": { a: "blijft wakker", w: ["winterslaap","trekt weg"] },
      "de boerenzwaluw #nl1-op-svala": { a: "trekt weg", w: ["winterslaap","blijft wakker"] },
      "de vleermuis #animals/bat": { a: "winterslaap", w: ["trekt weg","blijft wakker"] },
      "de egel #forest creatures/hedgehog": { a: "winterslaap", w: ["trekt weg","blijft wakker"] },
      "de koolmees #nl1-ox2-talgoxe": { a: "blijft wakker", w: ["winterslaap","trekt weg"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "De eekhoorn legt in de herfst een voorraad aan.": { a: "waar", w: ["niet waar"] },
      "Een egel zoekt ook in januari naar wormen.": { a: "niet waar", w: ["waar"] },
      "Koude winters met sneeuw maken het vinden van voedsel moeilijk.": { a: "waar", w: ["niet waar"] },
      "Een merel houdt een winterslaap.": { a: "niet waar", w: ["waar"] },
      "Uit het hoge noorden komen in de winter ganzen naar ons land.": { a: "waar", w: ["niet waar"] },
      "In de herfst ligt er meer voedsel dan in de winter.": { a: "waar", w: ["niet waar"] },
      "Ook vogels die hier blijven, moeten in de winter elke dag eten.": { a: "waar", w: ["niet waar"] },
      "De haas slaapt van november tot maart.": { a: "niet waar", w: ["waar"] },
      "De koolmees vliegt in de winter naar Afrika.": { a: "niet waar", w: ["waar"] },
      "De eekhoorn trekt in de herfst naar Spanje.": { a: "niet waar", w: ["waar"] }
    },
    "match|Wat doet dit dier in de winter? Trek een lijn.": {
      "de boerenzwaluw": { a: "vliegt naar Afrika, waar wel insecten zijn" },
      "de egel": { a: "slaapt maandenlang onder een hoop blad" },
      "de eekhoorn": { a: "eet van de noten die hij heeft verstopt" },
      "de haas": { a: "blijft buiten en krijgt een dikkere vacht" },
      "de kikker": { a: "ligt koud en stijf in de modder" }
    },
    "ask|Waarvan leeft de egel in de winterslaap?": {
      "": { a: "van het vet in zijn eigen lijf", w: ["van wormen onder het blad","van een voorraad noten"] }
    },
    "ask|Wat gebeurt er met het hart van de egel in de winterslaap?": {
      "": { a: "Het klopt veel langzamer.", w: ["Het klopt veel sneller dan in de zomer.","Het staat de hele winter stil."] }
    },
    "ask|Waarom is langzaam kloppen handig?": {
      "": { a: "Het kost weinig energie.", w: ["Dan blijft de egel lekker warm.","Dan valt hij minder snel in slaap."] }
    },
    "ask|Wat is gevaarlijk voor een egel in januari?": {
      "": { a: "dat hij wakker wordt gemaakt", w: ["dat hij blijft liggen","dat er blad op hem ligt"] }
    },
  },
  "G3-412": {
    "match|Hoe haalt het dier adem? Trek een lijn.": {
      "#pets/goldfish": { a: "met kieuwen, het hele leven" },
      "#spring/frog": { a: "met longen en door de huid" },
      "#trollslanda-ovan": { a: "door gaatjes in het lijf" },
      "#grodyngel": { a: "met kieuwen, later met longen" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "De huid van een kikker moet vochtig blijven.": { a: "waar", w: ["niet waar"] },
      "Een kikkervisje krijgt pas later poten.": { a: "waar", w: ["niet waar"] },
      "Uit een kikkerei komt een kleine kikker met vier poten.": { a: "niet waar", w: ["waar"] },
      "Een vis komt naar boven om door zijn longen te ademen.": { a: "niet waar", w: ["waar"] },
      "Een volwassen kikker heeft kieuwen.": { a: "niet waar", w: ["waar"] },
      "Een libel vangt vliegend muggen.": { a: "waar", w: ["niet waar"] },
      "Ook een kikker heeft een koud lijf.": { a: "waar", w: ["niet waar"] },
      "Een libel zit in de zomer in een pop in het riet.": { a: "niet waar", w: ["waar"] },
      "Een kikker legt haar eitjes in het water.": { a: "waar", w: ["niet waar"] },
      "De jongen van een libel vliegen meteen weg.": { a: "niet waar", w: ["waar"] }
    },
    "sort|Bij welk dier hoort de zin? Kruis aan.": {
      "verliest langzaam zijn staart": { a: "kikker", w: ["vis","libel"] },
      "blijft het hele leven in het water": { a: "vis", w: ["kikker","libel"] },
      "klimt langs een stengel uit het water": { a: "libel", w: ["vis","kikker"] },
      "ademt altijd met kieuwen": { a: "vis", w: ["kikker","libel"] },
      "krijgt achterpoten, dan voorpoten": { a: "kikker", w: ["vis","libel"] },
      "laat een leeg huidje aan het riet achter": { a: "libel", w: ["vis","kikker"] },
      "heeft als volwassen dier longen": { a: "kikker", w: ["vis","libel"] },
      "heeft schubben en vinnen": { a: "vis", w: ["kikker","libel"] },
      "heeft als volwassen dier vier vleugels": { a: "libel", w: ["vis","kikker"] }
    },
    "cell|Vul de tabel in. Gebruik wat je weet.": {
      "het kikkervisje – Waar leeft het?": { a: "in het water" },
      "het kikkervisje – Waarmee ademt het?": { a: "kieuwen" },
      "de volwassen kikker – Waarmee ademt het?": { a: "longen en huid" },
      "de larve van de libel – Waar leeft het?": { a: "in het water" },
      "de volwassen libel – Waar leeft het?": { a: "in de lucht" },
      "de volwassen libel – Waarmee ademt het?": { a: "gaatjes in het lijf" },
      "de volwassen kikker – Waar leeft het?": { a: "water en land" }
    },
    "ask|Een walvis leeft in zee, maar komt steeds boven. Waarom?": {
      "": { a: "Hij is een zoogdier en moet lucht inademen.", w: ["Zijn staart wordt in diep water te koud.","Hij kan alleen boven water eten vinden."] }
    },
    "ask|Welk dier verandert het minst als het groter wordt?": {
      "": { a: "de vis", w: ["de kikker","de libel"] }
    },
    "ask|Een sloot droogt in mei op. Wie redt zich het best?": {
      "": { a: "de volwassen kikker", w: ["het kikkervisje","de stekelbaars"] }
    },
    "ask|Een vis ligt op het droge. Waarom gaat het mis?": {
      "": { a: "Hij kan geen lucht ademen.", w: ["Een vis heeft water nodig om te slapen.","Zijn schubben worden te zwaar."] }
    },
    "ask|Waarom zit een kikker graag op een natte plek?": {
      "": { a: "Zijn huid mag niet uitdrogen.", w: ["Daar is het altijd warm.","Hij kan niet springen op droge grond."] }
    },
  },
  "G3-723": {
    "sort|Brandt het lampje? Kruis aan.": {
      "De schakelaar is dicht. #nl1-sx3-kretsstangd": { a: "brandt", w: ["brandt niet"] },
      "Er zit een gum in de kring. #nl1-sx3-kretssudd": { a: "brandt niet", w: ["brandt"] },
      "De draad gaat helemaal rond. #nl1-sx3-kretsok": { a: "brandt", w: ["brandt niet"] },
      "De schakelaar staat open. #nl1-sx3-kretsoppen": { a: "brandt niet", w: ["brandt"] },
      "Er zit een paperclip in de kring. #nl1-sx3-kretsgem": { a: "brandt", w: ["brandt niet"] },
      "De draad is ergens los. #nl1-sx3-kretsglapp": { a: "brandt niet", w: ["brandt"] }
    },
    "sort|Laat het stroom door? Kruis aan.": {
      "een stukje aluminiumfolie": { a: "geleider", w: ["isolator"] },
      "een sleutel": { a: "geleider", w: ["isolator"] },
      "een ballon": { a: "isolator", w: ["geleider"] },
      "een gum": { a: "isolator", w: ["geleider"] },
      "een koperen munt": { a: "geleider", w: ["isolator"] },
      "een ijzeren spijker": { a: "geleider", w: ["isolator"] },
      "een stalen lepel": { a: "geleider", w: ["isolator"] },
      "een glazen knikker": { a: "isolator", w: ["geleider"] },
      "een plastic rietje": { a: "isolator", w: ["geleider"] },
      "een houten lat": { a: "isolator", w: ["geleider"] }
    },
    "ask|Hoe werkt de stroomkring? Kruis aan.": {
      "Het lampje brandt niet. Wat controleer je het eerst?": { a: "of alle draden vastzitten", w: ["of het lampje wel groot genoeg is","of de draden allebei rood zijn"] },
      "Waarvoor dient een schakelaar?": { a: "om de kring te openen en te sluiten", w: ["om de stroom sterker te maken","om de batterij weer op te laden"] },
      "Waarom zit er plastic om een koperdraad?": { a: "zodat je de stroom niet kunt voelen", w: ["zodat de stroom sneller gaat","zodat de draad niet roest"] },
      "Je haalt één draad los. Wat gebeurt er?": { a: "Het lampje gaat meteen uit.", w: ["Het lampje brandt half.","Het lampje dooft heel langzaam."] }
    },
    "fill|Trek een conclusie. Maak de zinnen af.": {
      "Een geleider laat … door.": { a: "stroom" }
    },
  },
  "G3-220": {
    "letters|Zet op volgorde. Schrijf 1 bij wat het eerst gebeurde.": {
      "Er gaan mensen in het ruimtestation wonen. (2000)": { a: "4" },
      "De eerste satelliet vliegt om de aarde. (1957)": { a: "1" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Er lopen nu mensen op Mars.": { a: "niet waar", w: ["waar"] },
      "In een ruimtepak zit lucht om te ademen.": { a: "waar", w: ["niet waar"] },
      "In de ruimte kun je zonder pak ademen.": { a: "niet waar", w: ["waar"] },
      "De maan is de enige plek buiten de aarde waar mensen hebben gelopen.": { a: "waar", w: ["niet waar"] },
      "Een satelliet is een ster.": { a: "niet waar", w: ["waar"] },
      "De eerste mens in de ruimte liep meteen op de maan.": { a: "niet waar", w: ["waar"] },
      "Er zijn ook vrouwen in de ruimte geweest.": { a: "waar", w: ["niet waar"] },
      "Wubbo Ockels kwam uit Nederland.": { a: "waar", w: ["niet waar"] }
    },
    "match|Wie hoort bij welk jaar? Trek een lijn.": {
      "1961": { a: "Joeri Gagarin, eerste mens in de ruimte" },
      "1963": { a: "Valentina Teresjkova, eerste vrouw in de ruimte" },
      "1969": { a: "Neil Armstrong, eerste mens op de maan" },
      "1985": { a: "Wubbo Ockels, eerste Nederlander in de ruimte" },
      "2004": { a: "André Kuipers, eerste keer in de ruimte" }
    },
    "cell|Lees de tijdlijn en reken.": {
      "Hoeveel jaar zit er tussen 1957 en 1969? – antwoord": { a: "12 jaar" },
      "Hoeveel jaar zit er tussen 1961 en 1985? – antwoord": { a: "24 jaar" },
      "Hoeveel jaar zit er tussen 1969 en 2000? – antwoord": { a: "31 jaar" },
      "Hoeveel jaar zit er tussen 1961 en 2004? – antwoord": { a: "43 jaar" },
      "Hoeveel jaar zit er tussen 1963 en 1985? – antwoord": { a: "22 jaar" }
    },
    "ask|Lees de tekst. Kruis aan.": {
      "Waarom zweven de astronauten in het station?": { a: "Ze vallen samen met het station om de aarde.", w: ["Er is geen lucht om in te vallen.","De maan trekt hen de hele tijd omhoog."] },
      "Waarom drinken ze uit een zakje met een rietje?": { a: "Losse druppels zweven weg.", w: ["Een glas breekt in de ruimte veel te snel.","Water bevriest er meteen in een beker."] },
      "Waarom sporten astronauten elke dag?": { a: "Anders worden hun spieren zwak.", w: ["Anders krijgen ze het koud.","Anders vallen ze in slaap."] },
      "Hoe vaak gaat het station in een dag om de aarde?": { a: "ongeveer 16 keer", w: ["één keer","ongeveer 365 keer"] }
    },
    "cell|Reken uit.": {
      "Hoeveel jaar zit er tussen de eerste satelliet en de eerste mens op de maan? (1957 en 1969) – antwoord": { a: "12 jaar" },
      "Hoeveel jaar zit er tussen de eerste mens in de ruimte en de eerste Nederlander in de ruimte? (1961 en 1985) – antwoord": { a: "24 jaar" },
      "Hoeveel jaar zit er tussen de eerste mens op de maan en de eerste bewoners van het ruimtestation? (1969 en 2000) – antwoord": { a: "31 jaar" },
      "Hoeveel jaar zit er tussen de eerste mens in de ruimte en de eerste vlucht van André Kuipers? (1961 en 2004) – antwoord": { a: "43 jaar" },
      "Hoeveel jaar zit er tussen de eerste vrouw in de ruimte en de eerste Nederlander in de ruimte? (1963 en 1985) – antwoord": { a: "22 jaar" }
    },
  },
  "G3-904": {
    "pick|Wat heb je morgen nodig als je naar buiten gaat? Kruis twee dingen aan.": {
      "een slee #winter/sled": "nee",
      "laarzen #clothing/boots": "ja"
    },
    "ask|Wat zegt het weerbericht? Kruis aan.": {
      "Wat betekent: een grote kans op regen?": { a: "Het gaat waarschijnlijk regenen.", w: ["Het regent zeker de hele dag.","Het blijft waarschijnlijk droog."] },
      "In het bericht staat: windkracht 7. Wat betekent dat?": { a: "Het waait hard.", w: ["Het waait bijna niet.","Het wordt 7 graden."] },
      "Wat betekent een temperatuur onder nul?": { a: "Het vriest.", w: ["Het dooit.","Het is dan precies nul graden."] },
      "Er staat code oranje voor zware windstoten. Wat doe je?": { a: "Je blijft zoveel mogelijk binnen.", w: ["Je gaat vliegeren op een open veld.","Je fietst zo snel mogelijk door het bos."] }
    },
    "ask|Wat betekent het? Kruis aan.": {
      "In het bericht staat: windkracht 7. Wat betekent dat?": { a: "Het waait hard.", w: ["Het waait bijna niet.","Het wordt 7 graden."] },
      "Wat betekent: een grote kans op regen?": { a: "Het gaat waarschijnlijk regenen.", w: ["Het regent zeker de hele dag.","Het blijft waarschijnlijk droog."] },
      "Er staat code oranje voor zware windstoten. Wat doe je?": { a: "Je blijft zoveel mogelijk binnen.", w: ["Je gaat vliegeren op een open veld.","Je fietst zo snel mogelijk door het bos."] },
      "Wat betekent een temperatuur onder nul?": { a: "Het vriest.", w: ["Het dooit.","Het is dan precies nul graden."] }
    },
  },
  "G3-216": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Je voelt je hartslag in je hals en bij je pols.": { a: "waar", w: ["niet waar"] },
      "Een baby heeft een langzamere hartslag dan een volwassene.": { a: "niet waar", w: ["waar"] },
      "Vlak na het springen klopt je hart langzamer dan ervoor.": { a: "niet waar", w: ["waar"] },
      "Je hart zit in je buik.": { a: "niet waar", w: ["waar"] },
      "Je hart klopt je hele leven door.": { a: "waar", w: ["niet waar"] },
      "Bij jou en je juf klopt het hart even snel.": { a: "niet waar", w: ["waar"] },
      "Als je slaapt, klopt je hart langzamer.": { a: "waar", w: ["niet waar"] },
      "Als je springt, klopt je hart sneller.": { a: "waar", w: ["niet waar"] },
      "Je hartslag tel je het best met je duim.": { a: "niet waar", w: ["waar"] },
      "Bloed brengt zuurstof naar je spieren.": { a: "waar", w: ["niet waar"] }
    },
    "ask|Waarom mag je niet met je duim meten?": {
      "": { a: "In je duim voel je zelf een hartslag.", w: ["Je duim is te breed voor je pols.","Met je duim druk je te zacht."] }
    },
    "ask|Waarom wacht je vóór de eerste meting even?": {
      "": { a: "Dan meet je je hartslag in rust.", w: ["Dan weet je hart dat het gaat beginnen.","Dan kun je daarna langer springen."] }
    },
    "ask|Waarom klopt je hart sneller als je rent?": {
      "": { a: "Je spieren hebben meer zuurstof nodig.", w: ["Je longen duwen dan harder tegen je hart aan.","Je bloed wordt dan dunner en lichter."] }
    },
    "cell|Lees en reken.": {
      "Wanneer klopte zijn hart het snelst? – antwoord": { a: "touwspringen" },
      "Hij telt 42 slagen in een halve minuut. Hoeveel in een hele minuut? – antwoord": { a: "84" },
      "Hij telt 39 slagen in een halve minuut. Hoeveel in een hele minuut? – antwoord": { a: "78" },
      "Hij telt 45 slagen in een halve minuut. Hoeveel in een hele minuut? – antwoord": { a: "90" },
      "Hij telt 41 slagen in een halve minuut. Hoeveel in een hele minuut? – antwoord": { a: "82" },
      "Hij telt 43 slagen in een halve minuut. Hoeveel in een hele minuut? – antwoord": { a: "86" }
    },
  },
  "G3-419": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Frisdrank bestaat vooral uit vruchtensap.": { a: "niet waar", w: ["waar"] },
      "Honing telt ook mee als suiker.": { a: "waar", w: ["niet waar"] },
      "Een allergie is besmettelijk, net als griep.": { a: "niet waar", w: ["waar"] },
      "Op het etiket staat hoeveel suiker erin zit.": { a: "waar", w: ["niet waar"] },
      "In een pak met fruit op de voorkant kan veel suiker zitten.": { a: "waar", w: ["niet waar"] },
      "Een klein beetje noot is veilig voor wie er allergisch voor is.": { a: "niet waar", w: ["waar"] },
      "Sommige mensen worden ziek van noten.": { a: "waar", w: ["niet waar"] },
      "In appelsap zit 0 gram suiker.": { a: "niet waar", w: ["waar"] },
      "Een allergeen moet opvallen op het etiket.": { a: "waar", w: ["niet waar"] },
      "Wat vooraan op het etiket staat, zit er het minst in.": { a: "niet waar", w: ["waar"] }
    },
    "cell|Lees de tabel en reken.": {
      "Hoeveel suiker zit er in 200 gram chocoladevla? – antwoord": { a: "28 gram" },
      "Hoeveel suiker zit er in 200 gram speculaas? – antwoord": { a: "72 gram" },
      "Hoeveel suiker zit er in 200 gram cola? – antwoord": { a: "22 gram" },
      "Hoeveel suiker zit er in 200 gram chocoladeballetjes? – antwoord": { a: "56 gram" },
      "Hoeveel suiker zit er in 200 gram hagelslag? – antwoord": { a: "132 gram" }
    },
    "ask|Waar kijk je naar als je twee pakken wilt vergelijken?": {
      "": { a: "naar de suiker in 100 gram of 100 milliliter", w: ["naar het plaatje op de voorkant","naar het gewicht van het pak"] }
    },
    "ask|Een suikerklontje is 4 gram. Hoeveel klontjes zijn 20 gram suiker?": {
      "": { a: "5 klontjes", w: ["4 klontjes","20 klontjes"] }
    },
  },
  "G3-719": {
    "match|Hoe heet dit? Trek een lijn.": {
      "Kaarsvet wordt weer hard. #nl1-ox2-stearinfast": { a: "stollen" },
      "Een ijsblokje wordt water. #nl1-oy5-glaconfond": { a: "smelten" },
      "De was droogt aan de lijn. #nl1-oy5-linge3": { a: "verdampen" },
      "Het raam beslaat. #nl1-oy5-vitrebuee": { a: "condenseren" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Bij smelten is warmte nodig.": { a: "waar", w: ["niet waar"] },
      "Water stolt bij nul graden.": { a: "waar", w: ["niet waar"] },
      "Een beslagen raam komt door smelten.": { a: "niet waar", w: ["waar"] },
      "Bij stollen wordt een stof vloeibaar.": { a: "niet waar", w: ["waar"] },
      "Warm water verdampt sneller dan koud water.": { a: "waar", w: ["niet waar"] },
      "IJs smelt sneller in de koelkast dan op tafel.": { a: "niet waar", w: ["waar"] },
      "Waterdamp is een gas.": { a: "waar", w: ["niet waar"] },
      "Water gaat pas verdampen als het kookt.": { a: "niet waar", w: ["waar"] },
      "Als water verdampt, is het voorgoed weg.": { a: "niet waar", w: ["waar"] },
      "Kaarsvet kun je steeds weer smelten.": { a: "waar", w: ["niet waar"] }
    },
    "cell|Welk woord hoort erbij? Schrijf het op.": {
      "Een plas op het plein verdwijnt in de zon. – woord": { a: "verdampen" },
      "Boter wordt vloeibaar in de warme pan. – woord": { a: "smelten" },
      "Er komen druppels op een koud glas limonade. – woord": { a: "condenseren" },
      "Vloeibare chocola wordt hard in de koelkast. – woord": { a: "stollen" },
      "Lava wordt steen als ze afkoelt. – woord": { a: "stollen" },
      "De spiegel wordt nat als iemand warm doucht. – woord": { a: "condenseren" },
      "Je natte haren worden droog. – woord": { a: "verdampen" },
      "Een sneeuwpop wordt een plas. – woord": { a: "smelten" },
      "Een waterijsje druipt op je hand. – woord": { a: "smelten" },
      "Op een koud blikje komen buiten druppels. – woord": { a: "condenseren" },
      "Op de koude jus ligt een hard laagje vet. – woord": { a: "stollen" },
      "Je ademt op een koud raam. Het wordt wit. – woord": { a: "condenseren" },
      "Een pan met water kookt langzaam leeg. – woord": { a: "verdampen" },
      "Op de sloot komt in de winter een laag ijs. – woord": { a: "stollen (bevriezen is ook goed)" },
      "De stoep was nat en is nu droog. – woord": { a: "verdampen" },
      "De sneeuw op het dak loopt als water weg. – woord": { a: "smelten" }
    },
    "ask|Denk goed na. Kruis aan.": {
      "Waarom beslaan je brillenglazen als je op een koude dag binnenkomt?": { a: "Waterdamp wordt druppels op het koude glas.", w: ["Het glas laat water van buiten door.","Door de warmte smelt er een laagje glas."] },
      "Waar droogt een nat T-shirt het snelst?": { a: "buiten in de zon en de wind", w: ["opgevouwen in een dichte plastic tas","binnen in een koude, vochtige kelder"] },
      "Wat is het omgekeerde van stollen?": { a: "smelten", w: ["verdampen","condenseren"] },
      "Wat is het omgekeerde van verdampen?": { a: "condenseren", w: ["smelten","stollen"] }
    },
  },
  "G3-594": {
    "letters|Wat gebeurt er na elkaar? Nummer van 1 tot 4.": {
      "Uit een ei kruipt een kleine larve.": { a: "1" },
      "De kever wordt donker en legt eitjes.": { a: "4" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een meelworm is familie van de regenworm.": { a: "niet waar", w: ["waar"] },
      "Een pop leeft zonder te eten.": { a: "waar", w: ["niet waar"] },
      "De meeltor heeft vleugels onder zijn schild.": { a: "waar", w: ["niet waar"] },
      "De pop eet meer dan de larve.": { a: "niet waar", w: ["waar"] },
      "Een meelworm leeft in het water.": { a: "niet waar", w: ["waar"] },
      "De meeltor is een insect.": { a: "waar", w: ["niet waar"] },
      "Een meelworm heeft zes pootjes.": { a: "waar", w: ["niet waar"] },
      "De meeltor heeft acht poten.": { a: "niet waar", w: ["waar"] },
      "Een meelworm is groen en harig.": { a: "niet waar", w: ["waar"] },
      "Een meelworm eet graag havermout.": { a: "waar", w: ["niet waar"] }
    },
    "cell|Lees het logboek.": {
      "In welke week waren er voor het eerst poppen? – antwoord": { a: "week 4" },
      "Hoeveel dieren zijn er in week 7 samen? – antwoord": { a: "10" }
    },
    "letters|Wat gebeurt er na elkaar? Nummer van 1 tot 5.": {
      "De larve wordt een pop.": { a: "3" },
      "Uit de pop komt een lichte kever.": { a: "4" },
      "Uit een ei kruipt een kleine larve.": { a: "1" },
      "De kever wordt donker en legt eitjes.": { a: "5" },
      "De larve eet, groeit en vervelt.": { a: "2" }
    },
    "ask|Je wilt weten of meelwormen van donker houden. Wat verander je?": {
      "": { a: "alleen het licht", w: ["alleen het voer","alles tegelijk"] }
    },
    "ask|Waarom schrijf je elke week op wat je ziet?": {
      "": { a: "Dan kun je later goed vergelijken.", w: ["Dan groeien de meelwormen vanzelf sneller.","Dan hoef je de volgende keer niet te kijken."] }
    },
    "ask|Waarom doe je in twee bakken evenveel meelwormen?": {
      "": { a: "Dan is de proef eerlijk.", w: ["Dan is de bak makkelijker schoon te maken.","Dan worden ze sneller een kever."] }
    },
  },
  "G3-219": {
    "fill|Lees de grafiek.": {
      "Bij hoeveel boeken rolde het autootje het verst?": { a: "3 boeken" }
    },
    "sort|Is dit eerlijk of niet? Kruis aan.": {
      "steeds hetzelfde autootje": { a: "eerlijk", w: ["niet eerlijk"] },
      "eerst een zware en dan een lichte auto nemen": { a: "niet eerlijk", w: ["eerlijk"] },
      "altijd meten vanaf het eind van de plank": { a: "eerlijk", w: ["niet eerlijk"] },
      "steeds op dezelfde vloer rijden": { a: "eerlijk", w: ["niet eerlijk"] },
      "de ene keer op tapijt en de andere keer op tegels": { a: "niet eerlijk", w: ["eerlijk"] },
      "schatten in plaats van meten": { a: "niet eerlijk", w: ["eerlijk"] },
      "de ene keer een duw geven en de andere keer niet": { a: "niet eerlijk", w: ["eerlijk"] },
      "het meetlint elke keer ergens anders neerleggen": { a: "niet eerlijk", w: ["eerlijk"] },
      "elke hoogte drie keer meten": { a: "eerlijk", w: ["niet eerlijk"] },
      "het autootje loslaten zonder te duwen": { a: "eerlijk", w: ["niet eerlijk"] }
    },
    "cell|Lees de tabel.": {
      "Bij hoeveel boeken rolde de auto het verst? – antwoord": { a: "3 boeken" }
    },
  },
  "G3-420": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Een brug van steen roest snel.": { a: "niet waar", w: ["waar"] },
      "Over elke brug rijden treinen.": { a: "niet waar", w: ["waar"] },
      "De pijlers van een brug zijn versiering.": { a: "niet waar", w: ["waar"] },
      "Ook voor treinen zijn er bruggen.": { a: "waar", w: ["niet waar"] },
      "Een langere balk zakt minder door dan een korte.": { a: "niet waar", w: ["waar"] },
      "Sommige bruggen zijn honderden jaren oud.": { a: "waar", w: ["niet waar"] },
      "De eerste bruggen waren van beton.": { a: "niet waar", w: ["waar"] },
      "De Romeinen bouwden al bruggen met bogen.": { a: "waar", w: ["niet waar"] },
      "Met een extra pijler zakt een lange balk minder door.": { a: "waar", w: ["niet waar"] },
      "Een brug moet ook bij harde wind stevig staan.": { a: "waar", w: ["niet waar"] }
    },
    "match|Hoe werkt deze brug? Trek een lijn.": {
      "de hangbrug": { a: "Kabels aan hoge torens dragen de weg." },
      "de balkbrug": { a: "Een rechte plaat rust op pijlers." },
      "de boogbrug": { a: "Een ronde vorm duwt het gewicht opzij." },
      "de ophaalbrug": { a: "Een deel van de brug gaat open voor schepen." }
    },
    "ask|Een heel brede rivier zonder plek voor pijlers in het midden. Welke brug past het best?": {
      "": { a: "een hangbrug", w: ["een balkbrug van één plank","een ophaalbrug"] }
    },
    "ask|Je hebt alleen losse stenen. Welke brug over een beek kun je maken?": {
      "": { a: "een boogbrug", w: ["een hangbrug","een ophaalbrug"] }
    },
    "ask|Een smal slootje op een schoolplein. Welke brug is snel gemaakt?": {
      "": { a: "een balkbrug", w: ["een hangbrug met torens","een ophaalbrug met een motor"] }
    },
    "ask|Denk goed na. Kruis aan.": {
      "Waarom staan er onder een lange balkbrug pijlers?": { a: "Dan zijn de stukken tussen de pijlers korter.", w: ["Dan drijft de brug bij hoog water niet weg.","Dan kunnen er bredere schepen onderdoor."] },
      "Een brug van stenen moet over een beek. Welke vorm is het sterkst?": { a: "een boog", w: ["een platte rij stenen","een hangbrug met touwen"] },
      "Wat is een nadeel van een ophaalbrug?": { a: "Het verkeer moet soms wachten.", w: ["Er kunnen minder fietsers over.","Hij is alleen te gebruiken als het droog is."] },
      "Wat dragen de torens van een hangbrug?": { a: "de kabels waaraan de weg hangt", w: ["de schepen die eronderdoor varen","niets, ze zijn voor de sier"] },
      "Een klas legt een extra pijler onder het midden van een kartonnen brug. Wat verwacht je?": { a: "De brug kan meer dragen.", w: ["De brug zakt sneller door in het midden.","De brug wordt langer dan eerst."] }
    },
  },
  "G3-223": {
    "art|Het licht begint met geel. Kleur steeds de lamp die aangaat.": {
      "1": { a: "geel" },
      "2": { a: "rood" },
      "3": { a: "groen" },
      "4": { a: "geel" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Met “herhaal” gaat een programma steeds opnieuw.": { a: "waar", w: ["niet waar"] },
      "Een computer raadt wat je bedoelt.": { a: "niet waar", w: ["waar"] },
      "Een drukknop kan een signaal geven aan het programma.": { a: "waar", w: ["niet waar"] },
      "Een fout in een programma kun je opzoeken en verbeteren.": { a: "waar", w: ["niet waar"] },
      "Een computer doet precies wat er in het programma staat.": { a: "waar", w: ["niet waar"] },
      "Een sensor geeft het programma een seintje.": { a: "waar", w: ["niet waar"] },
      "In een programma staan alleen getallen.": { a: "niet waar", w: ["waar"] },
      "Een sensor kan zelf beslissen wat het verkeerslicht doet.": { a: "niet waar", w: ["waar"] },
      "Een verkeerslicht bedenkt zelf wat het doet.": { a: "niet waar", w: ["waar"] },
      "Een computer kiest zelf de volgorde van de opdrachten.": { a: "niet waar", w: ["waar"] }
    },
    "art|Het licht begint met rood. Kleur steeds de lamp die aangaat.": {
      "1": { a: "rood" },
      "2": { a: "groen" },
      "3": { a: "geel" },
      "4": { a: "rood" }
    },
    "art|Het licht begint met groen. Kleur steeds de lamp die aangaat.": {
      "1": { a: "groen" },
      "2": { a: "geel" },
      "3": { a: "rood" },
      "4": { a: "groen" }
    },
    "cell|Lees het programma en reken.": {
      "Het licht staat 22 seconden na de start op … – antwoord": { a: "geel" },
      "Het licht staat 17 seconden na de start op … – antwoord": { a: "geel" },
      "Het licht staat 27 seconden na de start op … – antwoord": { a: "geel" },
      "Het licht staat 12 seconden na de start op … – antwoord": { a: "geel" },
      "Het licht staat 32 seconden na de start op … – antwoord": { a: "geel" }
    },
    "ask|Waarom is er een gele lamp?": {
      "": { a: "Je weet dan dat het rood wordt.", w: ["Je mag dan nog harder gaan rijden.","Je weet dan dat het licht kapot is."] }
    },
    "ask|Waarom staat er onderaan: “Ga terug naar opdracht 1”?": {
      "": { a: "Het licht moet de hele dag doorgaan.", w: ["Het licht is dan feller.","De computer vergeet anders de kleuren."] }
    },
    "ask|Er is geen auto te zien, maar een fietser drukt op de knop. Welke regel past?": {
      "": { a: "Als de knop is ingedrukt, dan groen voor fietsers.", w: ["Als het regent, dan rood voor fietsers.","Herhaal: groen voor auto’s."] }
    },
  },
  "G3-708": {
    "match|Welk recht is dit? Trek een lijn.": {
      "De dokter helpt je als je ziek bent.": { a: "recht op zorg" },
      "Niemand mag je slaan.": { a: "recht op bescherming" },
      "Je mag zeggen wat je ervan vindt.": { a: "recht op een eigen mening" },
      "Je gaat naar school.": { a: "recht op onderwijs" },
      "Na school bouw je een hut met je vrienden.": { a: "recht op rust en spel" },
      "Op je geboortekaartje staat hoe je heet.": { a: "recht op een naam" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een kind met een beperking mag meedoen op school.": { a: "waar", w: ["niet waar"] },
      "Kinderrechten gelden voor alle kinderen.": { a: "waar", w: ["niet waar"] },
      "Meisjes hebben minder rechten dan jongens.": { a: "niet waar", w: ["waar"] },
      "Je bent een kind tot je achttiende verjaardag.": { a: "waar", w: ["niet waar"] },
      "Kinderrechten gelden vooral voor kinderen in arme landen.": { a: "niet waar", w: ["waar"] },
      "Een baby heeft ook rechten.": { a: "waar", w: ["niet waar"] },
      "Door kinderrechten mag je je kamer rommelig laten.": { a: "niet waar", w: ["waar"] },
      "Volwassenen moeten de mening van kinderen serieus nemen.": { a: "waar", w: ["niet waar"] },
      "Een recht moet je eerst verdienen.": { a: "niet waar", w: ["waar"] },
      "Een kind zonder paspoort heeft minder recht op zorg.": { a: "niet waar", w: ["waar"] }
    },
    "sort|Is dit een recht of een wens? Kruis aan.": {
      "elke dag patat eten": { a: "wens", w: ["recht"] },
      "veilig zijn": { a: "recht", w: ["wens"] },
      "een zwembad in de tuin": { a: "wens", w: ["recht"] },
      "zo laat naar bed als je wilt": { a: "wens", w: ["recht"] },
      "de duurste sneakers": { a: "wens", w: ["recht"] },
      "genoeg te eten hebben": { a: "recht", w: ["wens"] },
      "naar school gaan": { a: "recht", w: ["wens"] },
      "een nieuwe spelcomputer": { a: "wens", w: ["recht"] },
      "hulp van een dokter krijgen": { a: "recht", w: ["wens"] },
      "spelen en uitrusten": { a: "recht", w: ["wens"] }
    },
    "ask|Je mag meepraten over een plan. Wat betekent dat?": {
      "": { a: "Er wordt naar je geluisterd.", w: ["Iedereen doet wat jij zegt.","Je mag gemene dingen zeggen."] }
    },
    "ask|Je hebt het recht om veilig te zijn. Wat is dan jouw taak?": {
      "": { a: "een ander ook geen pijn doen", w: ["binnen blijven","een ander steeds de baas laten zijn"] }
    },
    "ask|Waarom zijn er kinderrechten gemaakt?": {
      "": { a: "Kinderen hebben extra bescherming en zorg nodig.", w: ["Kinderen beslissen dan over volwassenen.","Kinderen hoeven dan geen regels te volgen."] }
    },
  },
  "G3-877": {
    "sort|Is dit goed voor een vriendschap? Kruis aan.": {
      "ook andere vrienden mogen hebben": { a: "wel", w: ["niet"] },
      "bepalen met wie de ander mag spelen": { a: "niet", w: ["wel"] },
      "om de beurt kiezen wat je speelt": { a: "wel", w: ["niet"] },
      "elkaar laten uitpraten": { a: "wel", w: ["niet"] },
      "dreigen dat je geen vriend meer bent": { a: "niet", w: ["wel"] },
      "blij zijn als het de ander lukt": { a: "wel", w: ["niet"] },
      "steeds geld of snoep vragen": { a: "niet", w: ["wel"] },
      "iets wat de ander je toevertrouwt rondvertellen": { a: "niet", w: ["wel"] },
      "toegeven dat je iets fout deed": { a: "wel", w: ["niet"] },
      "de ander uitlachen in de groep": { a: "niet", w: ["wel"] }
    },
    "fill|Maak de zinnen af.": {
      "Na een ruzie kun je …": { a: "sorry zeggen" },
      "Een vriend troost je als …": { a: "je verdrietig bent" },
      "Een vriend is trots op je als …": { a: "iets je lukt" },
      "Als je iets niet wilt, mag je …": { a: "nee zeggen" }
    },
    "ask|Kies het antwoord dat de vriendschap helpt. Kruis aan.": {
      "Mijn vriendin is boos omdat ik met iemand anders speelde. Wat zeg ik?": { a: "Ik mag met meer kinderen spelen. Zullen we morgen samen?", w: ["Ik speel nooit meer met een ander.","Jij bent dan mijn vriendin niet meer."] },
      "Mijn vriend zegt: “Geef me je snoep, anders ben ik je vriend niet.” Wat doe ik?": { a: "Ik zeg nee. Een vriend hoef je niet te kopen.", w: ["Ik geef hem de helft, dan blijft hij tenminste mijn vriend.","Ik pak zijn snoep af."] },
      "Ik vergat de verjaardag van mijn vriendin. Wat nu?": { a: "Ik zeg sorry en feliciteer haar alsnog.", w: ["Ik doe alsof ik het wist en alleen het cadeau vergat.","Ik wacht tot volgend jaar."] },
      "Mijn beste vriend gaat naar een andere school. Wat kan ik doen?": { a: "Ik vraag zijn nummer en spreek af.", w: ["Ik praat vast niet meer met hem, dan went het.","Ik zeg dat hij niet mag verhuizen."] }
    },
    "ask|Twee vriendinnen vinden heel andere dingen leuk. Kan dat een goede vriendschap zijn?": {
      "": { a: "Ja, als ze elkaar respecteren.", w: ["Nee, vrienden houden van hetzelfde.","Ja, als één van de twee steeds toegeeft."] }
    },
    "ask|Wat is het verschil tussen een vriend en een volger op een app?": {
      "": { a: "Een vriend kent jou echt, ook als je verdrietig bent.", w: ["Een vriend is vrolijk en maakt met jou geen ruzie.","Een volger helpt je sneller als je ziek bent."] }
    },
    "ask|Een vriend is de hele week stil. Wat past het best bij een goede vriend?": {
      "": { a: "rustig vragen of er iets is", w: ["hem laten tot hij weer vrolijk is","aan iedereen vragen wat hij heeft"] }
    },
    "ask|Tijn vertelt jouw geheim door en zegt dan sorry. Wat heeft jullie vriendschap nodig?": {
      "": { a: "tijd en eerlijke woorden om weer te vertrouwen", w: ["een geheim van Tijn dat jij doorvertelt","een cadeau dat duur genoeg is"] }
    },
  },
  "G3-232": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Bij jaren voor Christus is het grootste getal het langst geleden.": { a: "waar", w: ["niet waar"] },
      "Een jaar voor Christus ligt rechts van het jaar 1.": { a: "niet waar", w: ["waar"] },
      "De Romeinen leefden na de stoomtrein.": { a: "niet waar", w: ["waar"] },
      "Het jaar 100 voor Christus is langer geleden dan het jaar 100.": { a: "waar", w: ["niet waar"] },
      "Ons jaartal telt de jaren na Christus.": { a: "waar", w: ["niet waar"] },
      "De eerste mensen leefden in het jaar 1.": { a: "niet waar", w: ["waar"] },
      "Het jaar 500 voor Christus kwam na het jaar 100 voor Christus.": { a: "niet waar", w: ["waar"] },
      "De tijd voor Christus duurde heel lang.": { a: "waar", w: ["niet waar"] }
    },
    "letters|Wat kwam eerst? Nummer van 1 tot 5.": {
      "50 v. Chr.: De Romeinen komen naar de Rijn.": { a: "2" },
      "3000 v. Chr.: Boeren in Drenthe bouwen hunebedden.": { a: "1" },
      "1285: Floris V bouwt een kasteel in Muiden.": { a: "3" },
      "1874: Er komt een wet tegen kinderarbeid.": { a: "5" },
      "1612: De Beemster valt droog.": { a: "4" }
    },
    "cell|Hoeveel jaar zit ertussen?": {
      "500 voor Christus – aantal jaren": { a: "200 jaar" },
      "1285 – aantal jaren": { a: "100 jaar" },
      "1612 – aantal jaren": { a: "262 jaar" },
      "2000 voor Christus – aantal jaren": { a: "500 jaar" },
      "100 – aantal jaren": { a: "300 jaar" }
    },
    "cell|Welk tijdvak hoort bij dit jaar?": {
      "het jaar 100 – tijdvak": { a: "Grieken en Romeinen" },
      "1612 – tijdvak": { a: "regenten en vorsten" },
      "1572 – tijdvak": { a: "ontdekkers en hervormers" },
      "1750 – tijdvak": { a: "pruiken en revoluties" },
      "1874 – tijdvak": { a: "burgers en stoommachines" },
      "1285 – tijdvak": { a: "steden en staten" },
      "1839 – tijdvak": { a: "burgers en stoommachines" },
      "het jaar 800 – tijdvak": { a: "monniken en ridders" }
    },
  },
  "G3-861": {
    "match|Voor wie is het gemaakt? Trek een lijn.": {
      "een liefdesbrief": { a: "voor één iemand, en verder niemand" },
      "een oproep op een schutting": { a: "voor iedereen op straat" },
      "een dagboek met een slotje": { a: "voor de schrijver zelf" },
      "een affiche van een zeepfabriek": { a: "voor klanten in de winkel" },
      "een schoolrapport uit 1925": { a: "voor de ouders van een kind" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een schoolboek van nu is een bron uit de tijd van de Romeinen.": { a: "niet waar", w: ["waar"] },
      "Twee mensen kunnen hetzelfde anders beschrijven.": { a: "waar", w: ["niet waar"] },
      "Een bron vergelijk je het best met een andere.": { a: "waar", w: ["niet waar"] },
      "Wat op een foto staat, kun je geloven.": { a: "niet waar", w: ["waar"] },
      "Ook een voorwerp is een bron.": { a: "waar", w: ["niet waar"] },
      "Met één bron weet je meestal genoeg.": { a: "niet waar", w: ["waar"] },
      "Een bron zonder naam kan toch nuttig zijn.": { a: "waar", w: ["niet waar"] },
      "Bij elke bron vraag je: wie heeft dit gemaakt?": { a: "waar", w: ["niet waar"] },
      "Een affiche voor het leger is gemaakt om eerlijk uitleg te geven.": { a: "niet waar", w: ["waar"] },
      "Hoe ouder een bron, hoe beter hij klopt.": { a: "niet waar", w: ["waar"] },
      "Op een schoolfoto zit iedereen netter dan op een gewone dag.": { a: "waar", w: ["niet waar"] },
      "Een reclame is een goede bron om te weten of iets echt werkte.": { a: "niet waar", w: ["waar"] },
      "Een oude landkaart laat zien waar de wegen toen liepen.": { a: "waar", w: ["niet waar"] },
      "Op een foto kun je zien wat er daarna gebeurde.": { a: "niet waar", w: ["waar"] },
      "Elke krant kiest zelf wat het belangrijkste nieuws is.": { a: "waar", w: ["niet waar"] },
      "Een bron met een spelfout is vals.": { a: "niet waar", w: ["waar"] },
      "Als twee bronnen verschillen, zoek je een derde.": { a: "waar", w: ["niet waar"] },
      "Een dagboek vertelt wat de meeste mensen toen vonden.": { a: "niet waar", w: ["waar"] },
      "Wie de maker was, kun je beter vergeten: dan oordeel je eerlijker.": { a: "niet waar", w: ["waar"] },
      "Een brief aan een geliefde kan anders klinken dan een brief aan de baas.": { a: "waar", w: ["niet waar"] }
    },
    "fill|Schrijf op.": {
      "Voor wie is deze advertentie gemaakt?": { a: "voor mensen die het willen kopen" }
    },
  },
  "G3-729": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Op de meeste kaarten is het noorden boven.": { a: "waar", w: ["niet waar"] },
      "Een plattegrond laat de voorkant van een huis zien.": { a: "niet waar", w: ["waar"] },
      "Met de schaal reken je uit hoe groot iets echt is.": { a: "waar", w: ["niet waar"] },
      "De legenda legt de tekens uit.": { a: "waar", w: ["niet waar"] },
      "Een plattegrond is kleiner dan het echt is.": { a: "waar", w: ["niet waar"] },
      "Een plattegrond laat iets van boven zien.": { a: "waar", w: ["niet waar"] },
      "Een kaart is even groot als het land zelf.": { a: "niet waar", w: ["waar"] },
      "Een kaart toont een plek van opzij, net als een foto.": { a: "niet waar", w: ["waar"] },
      "Op een plattegrond zie je hoeveel verdiepingen een huis heeft.": { a: "niet waar", w: ["waar"] },
      "De legenda is de naam van het land op de kaart.": { a: "niet waar", w: ["waar"] }
    },
    "cell|Reken met de schaal: 1 hokje op de kaart is 2 meter in het echt.": {
      "4 hokjes – in het echt": { a: "8 meter" },
      "6 hokjes – in het echt": { a: "12 meter" },
      "10 hokjes – in het echt": { a: "20 meter" },
      "7 hokjes – in het echt": { a: "14 meter" },
      "5 hokjes – in het echt": { a: "10 meter" },
      "3 hokjes – in het echt": { a: "6 meter" },
      "9 hokjes – in het echt": { a: "18 meter" }
    },
  },
  "G2-592": {
    "sort|Wat doet het water? Kruis aan.": {
      "In de binnenbocht groeit een strandje.": { a: "legt neer", w: ["neemt weg"] },
      "Regen spoelt aarde van een helling.": { a: "neemt weg", w: ["legt neer"] },
      "Een oever brokkelt af na hoog water.": { a: "neemt weg", w: ["legt neer"] },
      "Een beek snijdt een geul in een heuvel.": { a: "neemt weg", w: ["legt neer"] },
      "Voor de kust ontstaat een zandbank.": { a: "legt neer", w: ["neemt weg"] },
      "Na een overstroming ligt er een laagje klei op het gras.": { a: "legt neer", w: ["neemt weg"] },
      "De golven slaan zand van een duin weg.": { a: "neemt weg", w: ["legt neer"] },
      "Waar de rivier in zee komt, zakt slib naar de bodem.": { a: "legt neer", w: ["neemt weg"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Snel water neemt meer zand mee dan langzaam water.": { a: "waar", w: ["niet waar"] },
      "Plantenwortels houden een oever vast.": { a: "waar", w: ["niet waar"] },
      "Een oever zonder planten is het stevigst.": { a: "niet waar", w: ["waar"] },
      "In de binnenbocht stroomt het water langzamer.": { a: "waar", w: ["niet waar"] },
      "Een rivier stroomt meestal kaarsrecht naar zee.": { a: "niet waar", w: ["waar"] },
      "Water slijt na lange tijd ook heel harde steen af.": { a: "waar", w: ["niet waar"] },
      "Een rivier kan in vele jaren van plaats veranderen.": { a: "waar", w: ["niet waar"] },
      "Een rivier neemt water mee; zand en klei blijven op hun plek.": { a: "niet waar", w: ["waar"] },
      "Land blijft hetzelfde, want het is van steen en klei.": { a: "niet waar", w: ["waar"] },
      "In de buitenbocht blijft het meeste zand liggen.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Je bouwt een hut bij een rivier. Waar brokkelt de oever het snelst af?": {
      "": { a: "in de buitenbocht", w: ["in de binnenbocht","nergens"] }
    },
    "ask|Waarom planten mensen soms wilgen op een oever?": {
      "": { a: "De wortels houden de grond stevig vast.", w: ["De bladeren stoppen de regen.","De bomen zuigen het water uit de rivier op."] }
    },
    "ask|Waarom blijft het zand in de binnenbocht liggen?": {
      "": { a: "Het water stroomt daar langzaam.", w: ["Het water is daar warmer.","Het water stroomt daar het snelst."] }
    },
  },
  "G3-430": {
    "ask|Welke manier past het best? Kruis aan.": {
      "Naar de brievenbus om de hoek.": { a: "lopen", w: ["de trein","de taxi"] },
      "Naar zwemles, vier kilometer over een fietspad.": { a: "de fiets", w: ["de trein","de veerboot"] },
      "Van Groningen naar Maastricht op één dag.": { a: "met de trein", w: ["lopen","op een step"] },
      "Met de hele klas naar een museum in de stad.": { a: "de bus", w: ["dertig auto’s","een step"] },
      "Een kast ophalen bij je tante.": { a: "een busje", w: ["de stadsbus","een kinderfiets"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "In Nederland zijn er meer auto’s dan fietsen.": { a: "niet waar", w: ["waar"] },
      "Een volle bus is schoner dan veertig auto’s.": { a: "waar", w: ["niet waar"] },
      "Iemand met een zware last kan een auto nodig hebben.": { a: "waar", w: ["niet waar"] },
      "Een elektrische auto neemt minder plek in dan een gewone auto.": { a: "niet waar", w: ["waar"] },
      "De trein is de handigste keus voor één kilometer.": { a: "niet waar", w: ["waar"] },
      "Auto’s nemen veel ruimte in als ze stilstaan.": { a: "waar", w: ["niet waar"] },
      "Fietsen houdt de lucht schoon.": { a: "waar", w: ["niet waar"] },
      "Lopen is goed voor je hele lijf.": { a: "waar", w: ["niet waar"] },
      "In elk dorp stopt een trein.": { a: "niet waar", w: ["waar"] },
      "In een drukke stad ben je met de auto vaak het snelst.": { a: "niet waar", w: ["waar"] }
    },
    "cell|Lees de tabel en reken.": {
      "Welke manier geeft de meeste vieze lucht? – antwoord": { a: "de auto" }
    },
    "ask|Een auto rijdt sneller dan een fiets. Toch is de fiets in de stad vaak het eerst. Hoe kan dat?": {
      "": { a: "De auto moet vaak stoppen en een parkeerplaats zoeken.", w: ["Fietsers hoeven in de stad nergens te stoppen.","In de stad zijn alle wegen voor auto’s dicht."] }
    },
    "ask|Veertig mensen nemen samen één bus en niet elk een auto. Wat scheelt dat vooral?": {
      "": { a: "ruimte op de weg", w: ["de lengte van de weg","het aantal haltes in de stad"] }
    },
    "ask|Welke reis kun je het best lopend maken?": {
      "": { a: "naar een vriend in jouw straat", w: ["naar je tante in een ander land","naar het zwembad op tien kilometer"] }
    },
    "ask|Waarom ligt een station vaak midden in een stad?": {
      "": { a: "Veel mensen kunnen er makkelijk komen.", w: ["De treinen rijden daar sneller dan buiten de stad.","De grond is daar goedkoper dan op het land."] }
    },
    "ask|De trein doet er een uur over, de auto drie kwartier. Wat is een goede reden voor de trein?": {
      "": { a: "Je kunt onderweg lezen.", w: ["Je bent er eerder.","Hij stopt precies voor jouw deur."] }
    },
  },
  "G3-415": {
    "match|Wie doet dit? Trek een lijn.": {
      "iemand van achttien of ouder": { a: "kiest om de vier jaar de raad" },
      "de wethouder": { a: "regelt één onderwerp, zoals scholen of verkeer" },
      "de gemeenteraad": { a: "beslist over plannen en over het geld" },
      "de burgemeester": { a: "leidt de raad en zorgt voor de veiligheid" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "De gemeente maakt de wetten voor het land.": { a: "niet waar", w: ["waar"] },
      "Elke gemeente heeft een burgemeester.": { a: "waar", w: ["niet waar"] },
      "De koning kiest de leden van de gemeenteraad.": { a: "niet waar", w: ["waar"] },
      "De raad vergadert in het gemeentehuis.": { a: "waar", w: ["niet waar"] },
      "De burgemeester kan zelf een nieuwe weg laten bouwen.": { a: "niet waar", w: ["waar"] },
      "Een burgemeester kan een man of een vrouw zijn.": { a: "waar", w: ["niet waar"] },
      "In het gemeentehuis vraag je een paspoort aan.": { a: "waar", w: ["niet waar"] },
      "Voor de gemeenteraad mag je stemmen vanaf twaalf jaar.": { a: "niet waar", w: ["waar"] },
      "Inwoners mogen in de raadzaal vertellen wat ze van een plan vinden.": { a: "waar", w: ["niet waar"] },
      "De inwoners kiezen de burgemeester.": { a: "niet waar", w: ["waar"] }
    },
    "sort|Beslist de gemeente hierover? Kruis aan.": {
      "een zebrapad in de straat": { a: "wel", w: ["niet"] },
      "de grens met België": { a: "niet", w: ["wel"] },
      "de bomen langs de weg": { a: "wel", w: ["niet"] },
      "een wet voor heel Nederland": { a: "niet", w: ["wel"] },
      "het leger": { a: "niet", w: ["wel"] },
      "of er een nieuwe bibliotheek komt": { a: "wel", w: ["niet"] },
      "een nieuw speeltoestel in het park": { a: "wel", w: ["niet"] },
      "het afval ophalen": { a: "wel", w: ["niet"] },
      "de prijs van een postzegel": { a: "niet", w: ["wel"] },
      "de treinen tussen de steden": { a: "niet", w: ["wel"] }
    },
    "ask|Een plan kost meer geld dan er is. Wat gebeurt er?": {
      "": { a: "De raad moet kiezen.", w: ["De inwoners krijgen een boete.","De burgemeester betaalt het zelf."] }
    },
    "ask|Je bent acht en je hebt een idee voor de speeltuin. Wat kun je doen?": {
      "": { a: "een brief schrijven aan de gemeente", w: ["zelf stemmen in het stemhokje","wachten tot je achttien bent"] }
    },
    "ask|Waarom praat de raad eerst en stemt hij daarna?": {
      "": { a: "Zo hoort hij verschillende meningen.", w: ["Zo krijgt de burgemeester sneller zijn zin.","Zo duurt een vergadering langer."] }
    },
    "letters|Een plan voor een skatebaan. Nummer van 1 tot 5.": {
      "De raad stemt: het plan gaat door.": { a: "4" },
      "De bouwers leggen de skatebaan aan.": { a: "5" },
      "Een groep inwoners vraagt om een skatebaan.": { a: "1" },
      "De gemeenteraad praat erover.": { a: "3" },
      "De wethouder maakt een plan en rekent uit wat het kost.": { a: "2" }
    },
  },
  "G3-623": {
    "letters|Maak er een goede brief van. Nummer van 1 tot 5.": {
      "Kunt u daar een lantaarn laten plaatsen?": { a: "4" },
      "Bij het zebrapad is het ’s ochtends donker.": { a: "3" },
      "Wij zijn groep 5 van de Boomschool.": { a: "2" },
      "Vriendelijke groeten, groep 5": { a: "5" },
      "Geachte wethouder,": { a: "1" }
    },
    "sort|Is deze zin beleefd? Kruis aan.": {
      "Wat een stom plein hebben jullie gemaakt.": { a: "niet beleefd", w: ["beleefd"] },
      "Kunt u ons vertellen wanneer er iets verandert?": { a: "beleefd", w: ["niet beleefd"] },
      "Jullie doen ook nooit iets.": { a: "niet beleefd", w: ["beleefd"] },
      "Wij hebben ook een idee.": { a: "beleefd", w: ["niet beleefd"] },
      "Alvast bedankt voor uw antwoord.": { a: "beleefd", w: ["niet beleefd"] },
      "U moet nu meteen komen!": { a: "niet beleefd", w: ["beleefd"] },
      "Als u niet antwoordt, komen we herrie maken.": { a: "niet beleefd", w: ["beleefd"] },
      "Wij willen graag meehelpen.": { a: "beleefd", w: ["niet beleefd"] }
    },
    "match|Welke oplossing past bij het probleem? Trek een lijn.": {
      "Iemand met een rolstoel kan de stoep niet op.": { a: "een schuin, laag stuk bij het zebrapad" },
      "De tegels liggen los.": { a: "iemand die ze opnieuw legt" },
      "Auto’s rijden te hard langs school.": { a: "een drempel in de weg" },
      "Er ligt veel zwerfafval bij de sloot.": { a: "extra afvalbakken en een schoonmaakdag" },
      "In de zomer is het plein bloedheet.": { a: "bomen voor schaduw" }
    },
    "ask|Denk na. Kruis aan.": {
      "De gemeente schrijft dat het dit jaar niet kan. Wat doe je?": { a: "Ik vraag wanneer het wel kan.", w: ["Ik leg de brief weg en laat het erbij.","Ik zet zelf een drempel neer."] },
      "Waarom schrijf je ook voor wie het een probleem is?": { a: "Dan begrijpt de lezer waarom het belangrijk is.", w: ["Dan weet de lezer wie er straf moet krijgen.","Dan wordt de brief langer."] },
      "Wat hoort er onderaan een brief?": { a: "een groet en wie je bent", w: ["nog een keer het probleem","hoelang je eraan hebt geschreven"] }
    },
  },
  "G3-736": {
    "match|Wat veranderde er? Trek een lijn.": {
      "de wasmachine": { a: "Je was niet meer een hele dag bezig met wassen." },
      "de telefoon": { a: "Je kon praten met iemand die ver weg was." },
      "de stoomtrein": { a: "Je reisde sneller dan met paard en wagen." },
      "elektrisch licht": { a: "Je kon ’s avonds veilig lezen en werken." },
      "de koelkast": { a: "Je kon melk en vlees langer bewaren." }
    },
    "cell|Hoeveel jaar zit ertussen?": {
      "1969 – aantal jaren": { a: "38 jaar" }
    },
  },
  "G3-716": {
    "letters|Hoe wordt het brood? Nummer van 1 tot 5.": {
      "de combine oogst #nl3-xbrood2": { a: "2" },
      "het brood bakt in de oven #nl3-xbrood5": { a: "5" },
      "de machine kneedt deeg #nl3-xbrood4": { a: "4" },
      "de tarwe groeit #nl3-xbrood1": { a: "1" },
      "de korrels worden meel #nl3-xbrood3": { a: "3" }
    },
    "sort|Wie doet dit? Kruis aan.": {
      "zet het brood in de oven": { a: "bakker", w: ["boer"] },
      "ploegt de akker": { a: "boer", w: ["bakker"] },
      "kijkt of het graan rijp is": { a: "boer", w: ["bakker"] },
      "laat het deeg rijzen": { a: "bakker", w: ["boer"] },
      "rijdt op de combine": { a: "boer", w: ["bakker"] },
      "kneedt het deeg": { a: "bakker", w: ["boer"] },
      "begint midden in de nacht met het deeg": { a: "bakker", w: ["boer"] },
      "zaait het graan": { a: "boer", w: ["bakker"] }
    },
    "letters|Van korrel tot brood. Nummer van 1 tot 6.": {
      "Het deeg rijst op een warme plek.": { a: "5" },
      "De boer zaait tarwekorrels.": { a: "1" },
      "De combine oogst het rijpe graan.": { a: "2" },
      "De molen maalt de korrels tot meel.": { a: "3" },
      "De bakker mengt meel, water, gist en zout.": { a: "4" },
      "Het brood gaat de oven in.": { a: "6" }
    },
    "ask|Waarom rust brooddeeg een uur?": {
      "": { a: "Dan kan het deeg rijzen.", w: ["Dan droogt het deeg uit.","Dan wordt het deeg kouder."] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Gist maakt gasbelletjes in het deeg.": { a: "waar", w: ["niet waar"] },
      "Deeg rijst het best in de vriezer.": { a: "niet waar", w: ["waar"] },
      "Ook van rogge kun je brood bakken.": { a: "waar", w: ["niet waar"] },
      "Van tarwe maak je meel.": { a: "waar", w: ["niet waar"] },
      "Van één korrel tarwe kun je een brood bakken.": { a: "niet waar", w: ["waar"] },
      "Volkorenbrood is gemaakt van de hele korrel.": { a: "waar", w: ["niet waar"] },
      "Al het brood op de wereld ziet er hetzelfde uit.": { a: "niet waar", w: ["waar"] },
      "Tarwe groeit aan een boom.": { a: "niet waar", w: ["waar"] },
      "In veel landen eten mensen plat brood.": { a: "waar", w: ["niet waar"] },
      "Gist is een soort zout dat het brood kleur geeft.": { a: "niet waar", w: ["waar"] },
      "Volkorenbrood is donkerder, omdat de zemelen erin blijven.": { a: "waar", w: ["niet waar"] },
      "Als de oogst mislukt, kan meel duurder worden.": { a: "waar", w: ["niet waar"] },
      "Wit brood is gemaakt van witte korrels zonder schil.": { a: "niet waar", w: ["waar"] },
      "Pannenkoekendeeg en brooddeeg beginnen allebei met meel.": { a: "waar", w: ["niet waar"] },
      "Met meer zout rijst het deeg hoger.": { a: "niet waar", w: ["waar"] },
      "Brood rijst omdat de bakker er lucht in blaast.": { a: "niet waar", w: ["waar"] },
      "In een koude keuken duurt het rijzen langer.": { a: "waar", w: ["niet waar"] },
      "Een molen maakt van bloem weer korrels.": { a: "niet waar", w: ["waar"] },
      "Zonder gist wordt brood plat, want gist maakt gasbelletjes.": { a: "waar", w: ["niet waar"] },
      "Rogge is een soort rijst.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Wat blijft over in de zeef bij het maken van bloem?": {
      "": { a: "de zemelen", w: ["het water","de gist"] }
    },
    "ask|Wie heeft er níét aan jouw boterham gewerkt?": {
      "": { a: "de imker", w: ["de boer","de molenaar"] }
    },
  },
  "G3-202": {
    "letters|Van plant tot shirt. Nummer van 1 tot 6.": {
      "Naaisters en naaiers maken er een shirt van.": { a: "5" },
      "De stof krijgt een kleur.": { a: "4" },
      "Een machine spint er draad van.": { a: "2" },
      "Van draad weven of breien ze stof.": { a: "3" },
      "Een schip brengt het naar Europa.": { a: "6" },
      "De boer plukt het katoen.": { a: "1" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Oude kleren horen in de papierbak.": { a: "niet waar", w: ["waar"] },
      "Een T-shirt kan in één dag van plant tot winkel gaan.": { a: "niet waar", w: ["waar"] },
      "De meeste kleren worden in Nederland genaaid.": { a: "niet waar", w: ["waar"] },
      "Voor katoen is veel water nodig.": { a: "waar", w: ["niet waar"] },
      "Een shirt maken kost één glas water.": { a: "niet waar", w: ["waar"] },
      "Katoen komt van een schaap.": { a: "niet waar", w: ["waar"] },
      "Katoen groeit aan een plant.": { a: "waar", w: ["niet waar"] },
      "Een schip brengt T-shirts over zee naar Europa.": { a: "waar", w: ["niet waar"] },
      "Een gat in je broek kun je repareren.": { a: "waar", w: ["niet waar"] },
      "Op het label staat waar een shirt gemaakt is.": { a: "waar", w: ["niet waar"] }
    },
    "cell|Zoek het op.": {
      "Waar komt de container aan? – antwoord": { a: "Rotterdam" },
      "Waar wordt het shirt genaaid? – antwoord": { a: "Bangladesh" },
      "Waar groeit het katoen? – antwoord": { a: "India" }
    },
    "sort|Hoort dit bij eerlijk werk? Kruis aan.": {
      "vrij als je ziek bent": { a: "wel", w: ["niet"] },
      "werken met een deur die op slot zit": { a: "niet", w: ["wel"] },
      "pauze tijdens een lange dag": { a: "wel", w: ["niet"] },
      "genoeg loon om van te leven": { a: "wel", w: ["niet"] },
      "kinderen die niet naar school kunnen omdat ze werken": { a: "niet", w: ["wel"] },
      "een veilige, lichte werkplaats": { a: "wel", w: ["niet"] },
      "geen slok water mogen drinken": { a: "niet", w: ["wel"] },
      "geen loon krijgen voor extra uren": { a: "niet", w: ["wel"] }
    },
  },
  "G3-902": {
    "match|Welke truc is gebruikt? Trek een lijn.": {
      "Een speelgoedauto lijkt te rijden in de woestijn.": { a: "een andere achtergrond erachter gezet" },
      "Een gezicht heeft geen enkel puntje of rimpel.": { a: "de huid gladgemaakt met de computer" },
      "Een appel glimt als een spiegel.": { a: "extra lampen en glansspray gebruikt" },
      "Een burger lijkt groter dan een bord.": { a: "van heel dichtbij gefotografeerd" },
      "Een zwembad lijkt leeg en rustig.": { a: "de mensen eruit geknipt" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een tekening kan nep zijn, een foto is echt.": { a: "niet waar", w: ["waar"] },
      "Elke reclame wil dat je iets koopt of doet.": { a: "waar", w: ["niet waar"] },
      "Een hamburger in een folder is net zo groot als in het echt.": { a: "niet waar", w: ["waar"] },
      "Mensen in de reclame zien er thuis ook zo uit.": { a: "niet waar", w: ["waar"] },
      "Een foto met een mooi logo is te vertrouwen.": { a: "niet waar", w: ["waar"] },
      "Een computer kan een foto verzinnen.": { a: "waar", w: ["niet waar"] },
      "Je kunt op een andere plek controleren of een beeld klopt.": { a: "waar", w: ["niet waar"] },
      "Een foto veranderen gaat al met een telefoon.": { a: "waar", w: ["niet waar"] }
    },
    "ask|Iemand maakt van zichzelf een foto met een filter. Wat zegt dat over echte gezichten?": {
      "": { a: "Die zien er anders uit, en dat is goed.", w: ["Die moeten ook zo glad en gelijk worden.","Die zien er op een foto echter uit dan in de spiegel."] }
    },
    "ask|Waarom staan er in een speelgoedreclame altijd lachende kinderen?": {
      "": { a: "Dan denk je dat jij er ook blij van wordt.", w: ["Dan weet je dat het speelgoed sterk is.","Dan is het speelgoed goedkoper."] }
    },
    "ask|Hoe kom je erachter of een foto klopt?": {
      "": { a: "op een andere plek zoeken naar hetzelfde ding", w: ["kijken of de foto mooi scherp is","de foto groter maken"] }
    },
    "ask|Een computer kan een foto verzinnen. Waar kijk je naar?": {
      "": { a: "naar de bron: wie plaatste de foto?", w: ["naar de rand van je scherm","naar hoeveel mensen hem leuk vinden"] }
    },
    "ask|Een beroemde sporter eet in een reclame altijd dezelfde reep. Wat denk je?": {
      "": { a: "Hij krijgt ervoor betaald.", w: ["Door die reep is hij zo goed geworden.","Hij heeft de reep zelf uitgevonden."] }
    },
    "ask|Welke vraag helpt het meest bij een foto die je niet vertrouwt?": {
      "": { a: "Wie heeft hem gemaakt en waarom?", w: ["Hoeveel mensen vinden hem al leuk?","Is hij groot genoeg om af te drukken?"] }
    },
    "ask|Twee foto’s van hetzelfde strand: één leeg, één vol. Hoe kan dat?": {
      "": { a: "Ze zijn op een ander moment gemaakt.", w: ["Eén van de twee stranden bestaat niet.","De volle foto is de echte."] }
    },
  },
  "G3-066": {
    "sort|Is het laagwater of hoogwater? Kruis aan.": {
      "Vogels zoeken wormen in het slik.": { a: "laagwater", w: ["hoogwater"] },
      "De zandplaten zijn onder water.": { a: "hoogwater", w: ["laagwater"] },
      "De vogels wachten op de dijk tot het water zakt.": { a: "hoogwater", w: ["laagwater"] },
      "Een groep loopt met een gids over het wad.": { a: "laagwater", w: ["hoogwater"] },
      "Zeehonden liggen op een zandplaat.": { a: "laagwater", w: ["hoogwater"] },
      "De golven komen tot aan de dijk.": { a: "hoogwater", w: ["laagwater"] },
      "Je ziet geulen en ribbels in het zand.": { a: "laagwater", w: ["hoogwater"] },
      "De boot vaart over de plek waar je kon lopen.": { a: "hoogwater", w: ["laagwater"] }
    },
    "match|Wie of wat is het? Trek een lijn.": {
      "#wadpier": { a: "wadpier: graaft een gang in het zand" },
      "#waddenveer": { a: "veerboot: vaart naar het eiland" },
      "#beach/crab": { a: "krab: loopt zijwaarts over de bodem" },
      "#ocean life/seal": { a: "zeehond: rust op een zandplaat" }
    },
    "ask|Lees de tekst en de tabel. Kruis aan.": {
      "Hoeveel tijd zit er ongeveer tussen hoogwater en laagwater?": { a: "zes uur", w: ["één uur","twaalf uur"] },
      "Wat doet het water tussen het eerste hoogwater en het laagwater?": { a: "Het daalt.", w: ["Het stijgt.","Het blijft gelijk."] },
      "Waardoor komen eb en vloed vooral?": { a: "door de maan", w: ["door de wind","door de rivieren"] },
      "Wanneer komen de zandplaten boven water?": { a: "bij laagwater", w: ["bij hoogwater","alleen in de winter"] }
    },
  },
  "G3-070": {
    "match|Wat doet deze persoon? Trek een lijn.": {
      "de stalknecht": { a: "verzorgt de paarden" },
      "de kok": { a: "kookt boven een groot vuur" },
      "de boer": { a: "levert graan aan de heer" },
      "de smid": { a: "maakt hoefijzers en zwaarden" },
      "de vrouw des huizes": { a: "leidt het kasteel als de heer weg is" }
    },
    "letters|Hoe word je ridder? Nummer van 1 tot 5.": {
      "Rond zijn veertiende wordt hij schildknaap.": { a: "3" },
      "Hij leert paardrijden en goede manieren.": { a: "2" },
      "Als volwassene krijgt hij de ridderslag.": { a: "5" },
      "Een jongen van zeven gaat als page naar een kasteel.": { a: "1" },
      "Hij helpt een ridder met zijn harnas en paard.": { a: "4" }
    },
    "ask|Waarom stond er een waterput binnen de muren?": {
      "": { a: "Dan was er water als er vijanden buiten stonden.", w: ["Dan hoefde er geen water in de gracht.","Dan konden de paarden erin baden."] }
    },
    "ask|Waarom waren de ramen onder in een kasteel klein?": {
      "": { a: "Dan kon een vijand er niet door.", w: ["Dan zagen de mensen binnen de gracht niet.","Er was in die tijd nog geen glas."] }
    },
    "ask|Waarom had een ridder een schildknaap nodig?": {
      "": { a: "Een harnas krijg je alleen bijna niet aan.", w: ["Een ridder mocht zelf niet op een paard zitten.","De knaap vocht in zijn plaats."] }
    },
    "tf|Lees het verhaal. Waar of niet waar?": {
      "De brug blijft ’s nachts open.": { a: "niet waar", w: ["waar"] },
      "Aleid is de baas van het kasteel.": { a: "niet waar", w: ["waar"] },
      "Reinout is al ridder.": { a: "niet waar", w: ["waar"] },
      "Wolf werkt met ijzer.": { a: "waar", w: ["niet waar"] },
      "Machteld kan lezen.": { a: "waar", w: ["niet waar"] },
      "Aleid staat vroeg op.": { a: "waar", w: ["niet waar"] },
      "Reinout is page.": { a: "waar", w: ["niet waar"] },
      "De boeren brengen geld.": { a: "niet waar", w: ["waar"] }
    },
  },
  "G3-074": {
    "letters|Van meer tot land. Nummer van 1 tot 4.": {
      "Boeren gaan het nieuwe land gebruiken.": { a: "4" },
      "Mensen graven een vaart en leggen een dijk om het meer.": { a: "1" }
    },
    "letters|Hoe maakten ze de polder? Nummer van 1 tot 5.": {
      "Mensen graven sloten en leggen wegen aan.": { a: "4" },
      "Molens malen het water in de vaart.": { a: "2" },
      "Boeren gaan het nieuwe land gebruiken.": { a: "5" },
      "De bodem van het meer valt droog.": { a: "3" },
      "Mensen graven een vaart en leggen een dijk om het meer.": { a: "1" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "De Beemster is gemaakt met graafmachines op diesel.": { a: "niet waar", w: ["waar"] },
      "Een molen in de polder maakte vooral meel.": { a: "niet waar", w: ["waar"] },
      "Het waterschap let op het water in de polder.": { a: "waar", w: ["niet waar"] },
      "Een polder die één keer droog is, blijft vanzelf droog.": { a: "niet waar", w: ["waar"] },
      "De Beemster was vroeger een meer.": { a: "waar", w: ["niet waar"] },
      "Een polder ligt hoger dan de zee.": { a: "niet waar", w: ["waar"] },
      "Een polder ligt vaak lager dan de zee.": { a: "waar", w: ["niet waar"] },
      "Regenwater loopt uit een polder zo naar zee.": { a: "niet waar", w: ["waar"] },
      "Ook nu moet er in een polder gepompt worden.": { a: "waar", w: ["niet waar"] },
      "Een gemaal pompt water weg.": { a: "waar", w: ["niet waar"] }
    },
    "cell|Reken met hoogtes. NAP is 0 meter.": {
      "Het land ligt 4 meter onder NAP, de vaart 1 meter onder NAP. Hoeveel meter moet het water omhoog? – antwoord": { a: "3 meter" },
      "Het land ligt 5 meter onder NAP, de vaart 2 meter onder NAP. Hoeveel meter moet het water omhoog? – antwoord": { a: "3 meter" },
      "Het land ligt 3 meter onder NAP, de vaart 1 meter onder NAP. Hoeveel meter moet het water omhoog? – antwoord": { a: "2 meter" },
      "Het land ligt 6 meter onder NAP, de vaart 2 meter onder NAP. Hoeveel meter moet het water omhoog? – antwoord": { a: "4 meter" },
      "Het land ligt 5 meter onder NAP, de vaart 1 meter onder NAP. Hoeveel meter moet het water omhoog? – antwoord": { a: "4 meter" }
    },
    "ask|Een huis staat op vier meter onder NAP. Wat betekent dat?": {
      "": { a: "Het ligt vier meter lager dan de zee gemiddeld staat.", w: ["Het huis heeft een kelder van vier meter diep onder de vloer.","Het huis is vier meter hoog."] }
    },
    "ask|Een boer zegt: “Mijn land is droog, zet dat gemaal maar uit.” Wat vergeet hij?": {
      "": { a: "Regen en grondwater blijven komen.", w: ["Een gemaal maakt drinkwater van slootwater.","Zonder gemaal zakt de dijk in."] }
    },
    "ask|Waarom ligt de ringvaart hoger dan de polder?": {
      "": { a: "Vandaar kan het water verder naar zee.", w: ["Dan kunnen de koeien eruit drinken.","Dan blijft het water er warmer."] }
    },
    "ask|Wat is het verschil tussen een molen en een gemaal?": {
      "": { a: "Een gemaal heeft geen wind nodig.", w: ["Een molen pompt en een gemaal maalt graan.","Een gemaal staat hoger dan een molen."] }
    },
  },
  "G3-078": {
    "match|Wat betekent het woord? Trek een lijn.": {
      "onderduiken": { a: "Je verstopt je lange tijd om te overleven." },
      "verzet": { a: "Mensen werken de bezetter in het geheim tegen." },
      "bezetting": { a: "Een ander land is met geweld de baas." },
      "bevrijding": { a: "De bezetter is weg en het volk beslist weer zelf." },
      "herdenken": { a: "Je denkt samen aan mensen die er niet meer zijn." }
    },
    "fill|Lees de tijdlijn en reken.": {
      "Hoeveel jaar duurde de oorlog in Nederland?": { a: "5 jaar" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Op 4 mei is het in heel Nederland twee minuten stil.": { a: "waar", w: ["niet waar"] },
      "Het zuiden werd eerder bevrijd dan het westen.": { a: "waar", w: ["niet waar"] },
      "Tijdens de bezetting mocht elke krant zelf kiezen wat erin kwam.": { a: "niet waar", w: ["waar"] },
      "Joodse mensen werden vervolgd omdat ze Joods waren.": { a: "waar", w: ["niet waar"] },
      "Na de bevrijding bleef de bezetter de baas.": { a: "niet waar", w: ["waar"] },
      "Op 5 mei begon de oorlog.": { a: "niet waar", w: ["waar"] },
      "De oorlog in Nederland begon in 1940.": { a: "waar", w: ["niet waar"] },
      "Wie onderdook, kon elke dag naar buiten.": { a: "niet waar", w: ["waar"] },
      "Anne Frank schreef een dagboek.": { a: "waar", w: ["niet waar"] }
    },
    "letters|Wat gebeurde er na elkaar? Nummer van 1 tot 4.": {
      "Het Duitse leger valt Nederland binnen.": { a: "1" },
      "Heel Nederland is vrij.": { a: "4" },
      "Anne Frank duikt onder in Amsterdam.": { a: "2" },
      "Soldaten van de geallieerden bevrijden het zuiden.": { a: "3" }
    },
    "ask|Lees en denk na. Kruis aan.": {
      "Waarom doken Joodse mensen onder?": { a: "Hun leven was in gevaar.", w: ["Ze moesten van de bezetter verhuizen.","Ze wilden liever op het platteland wonen."] },
      "Waarom hielpen sommige mensen onderduikers, ook al was het gevaarlijk?": { a: "Ze vonden dat niemand vervolgd mag worden.", w: ["Ze kregen er een beloning voor.","Ze moesten het van de bezetter."] },
      "Waarom herdenken we elk jaar?": { a: "We willen de mensen niet vergeten.", w: ["We vieren dan dat de soldaten hebben gewonnen.","We denken dan aan de eerste koning van Nederland."] },
      "Wat vieren we op 5 mei?": { a: "dat we in vrijheid leven", w: ["de verjaardag van de koning","het begin van de oorlog"] }
    },
    "sort|Hoort dit bij vrijheid? Kruis aan.": {
      "je mening zeggen": { a: "wel", w: ["niet"] },
      "iemand opsluiten om zijn geloof": { a: "niet", w: ["wel"] },
      "stemmen als je volwassen bent": { a: "wel", w: ["niet"] },
      "het nieuws van verschillende kanten lezen": { a: "wel", w: ["niet"] },
      "zelf een geloof kiezen of geen geloof": { a: "wel", w: ["niet"] },
      "kranten verbieden die iets anders zeggen": { a: "niet", w: ["wel"] },
      "kinderen van een groep uit school weren": { a: "niet", w: ["wel"] },
      "wonen waar je wilt": { a: "wel", w: ["niet"] },
      "boeken verbranden die de regering niet bevallen": { a: "niet", w: ["wel"] },
      "een ander land bezetten": { a: "niet", w: ["wel"] }
    },
  },
  "G3-713": {
    "match|Wat eet het dier? Trek een lijn.": {
      "de buizerd": { a: "muizen en jonge konijnen" },
      "het ree": { a: "blad, knoppen en kruiden" },
      "de bosmuis": { a: "zaden, noten en kevers" },
      "de rups": { a: "alleen blad" },
      "de specht": { a: "insecten uit het hout" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "In dood hout leven veel kleine dieren.": { a: "waar", w: ["niet waar"] },
      "Mensen planten en kappen bomen in het bos.": { a: "waar", w: ["niet waar"] },
      "Een voedselketen begint met een roofdier.": { a: "niet waar", w: ["waar"] },
      "De pijl wijst naar de plant.": { a: "niet waar", w: ["waar"] },
      "De pijl wijst naar het dier dat eet.": { a: "waar", w: ["niet waar"] },
      "Een ree vangt in de winter muizen.": { a: "niet waar", w: ["waar"] },
      "Een voedselketen begint met een plant.": { a: "waar", w: ["niet waar"] },
      "Regenwormen eten andere dieren.": { a: "niet waar", w: ["waar"] },
      "Elk dier in het bos eet maar één soort voedsel.": { a: "niet waar", w: ["waar"] },
      "De vos eet muizen, maar ook bessen.": { a: "waar", w: ["niet waar"] }
    },
    "art|De pijl betekent: wordt gegeten door. Kies uit: buizerd, ree, specht.": {
      "": { a: "buizerd" }
    },
    "ask|Volg de pijlen. Kruis aan.": {
      "Wat eet het ree in dit web?": { a: "blad van struiken", w: ["de muis","de rups"] },
      "Wie eet de muis in dit web?": { a: "de uil en de vos", w: ["de rups en het ree","de mees en de rups"] },
      "Hoeveel dieren eten in dit web van het eikenblad of de eikels?": { a: "twee", w: ["één","vijf"] },
      "Wie eet de rups?": { a: "de mees", w: ["de vos","het ree"] },
      "Welk dier eet de mees?": { a: "de sperwer", w: ["de muis","het ree"] },
      "Er zijn dit jaar heel weinig muizen. Wie merkt dat het eerst?": { a: "de uil", w: ["het ree","de rups"] },
      "Er zijn veel rupsen. Wie heeft er dan meer te eten?": { a: "de mees", w: ["de uil","het ree"] },
      "De sperwer verdwijnt uit het bos. Wat gebeurt er waarschijnlijk?": { a: "Er komen meer mezen.", w: ["Er komen meer rupsen.","De eik verdwijnt."] },
      "Een ziekte doodt de eiken. Wie verliest dan voedsel?": { a: "de muis en de rups", w: ["alleen de vos","alleen de uil"] }
    },
  },
  "G3-928": {
    "sort|Wolf, hond of allebei? Kruis aan.": {
      "krijgt jongen die melk drinken": { a: "allebei", w: ["wolf","hond"] },
      "heeft vier poten en scherpe tanden": { a: "allebei", w: ["wolf","hond"] },
      "blijft liever ver weg van mensen": { a: "wolf", w: ["hond","allebei"] },
      "moet zelf reeën en zwijnen vangen": { a: "wolf", w: ["hond","allebei"] },
      "loopt vaak aan een riem": { a: "hond", w: ["wolf","allebei"] },
      "krijgt zijn voer van een mens": { a: "hond", w: ["wolf","allebei"] },
      "leeft in het wild in een roedel": { a: "wolf", w: ["hond","allebei"] },
      "ruikt heel goed": { a: "allebei", w: ["wolf","hond"] },
      "luistert naar een naam": { a: "hond", w: ["wolf","allebei"] }
    },
    "ask|Veilig met een hond. Kruis aan.": {
      "Een vreemde hond gromt. Wat doe je?": { a: "stil blijven staan en rustig weggaan", w: ["hard wegrennen, zo ver je kunt","hem aankijken en teruggrommen"] },
      "Je wilt de hond van een buurvrouw aaien. Wat doe je eerst?": { a: "Je vraagt het eerst aan de buurvrouw.", w: ["Je aait hem snel over zijn kop.","Je geeft hem een koekje."] },
      "De hond eet uit zijn bak. Wat doe je?": { a: "Je laat hem met rust.", w: ["Je pakt de bak even weg.","Je aait hem over zijn rug."] }
    },
    "ask|Lees de tekst. Kruis aan.": {
      "Hoe heet de familie waarin wolven leven?": { a: "een roedel", w: ["een kudde","een nest"] },
      "Welke dieren vangt de wolf het meest?": { a: "reeën en wilde zwijnen", w: ["muizen en mollen onder de grond","koeien en paarden in de wei"] },
      "Hoe kwamen er weer wolven in Nederland?": { a: "Ze liepen vanuit Duitsland hierheen.", w: ["Ze zijn hier uitgezet door boswachters.","Ze ontsnapten uit een dierentuin."] },
      "Wat gebruikt een schapenboer tegen de wolf?": { a: "een hek met stroom", w: ["een lamp die de hele nacht brandt","een hek van hout met een deur"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Er leven weer wolven op de Veluwe.": { a: "waar", w: ["niet waar"] },
      "Alle honden stammen af van de wolf.": { a: "waar", w: ["niet waar"] },
      "Een wolf vangt soms ook schapen.": { a: "waar", w: ["niet waar"] },
      "Een wolf leeft meestal alleen.": { a: "niet waar", w: ["waar"] },
      "Een wolf eet vooral bessen en gras.": { a: "niet waar", w: ["waar"] },
      "De laatste wolf van Nederland leeft in een dierentuin.": { a: "niet waar", w: ["waar"] },
      "Een hond die kwispelt, wil spelen.": { a: "niet waar", w: ["waar"] },
      "Een bange hond laat dat zien met zijn houding.": { a: "waar", w: ["niet waar"] },
      "Een wolf jaagt vaak samen met andere wolven.": { a: "waar", w: ["niet waar"] },
      "De wolf stamt af van de hond.": { a: "niet waar", w: ["waar"] }
    },
    "sort|Feit of mening? Kruis aan.": {
      "De wolf is een beschermd dier.": { a: "feit", w: ["mening"] },
      "In Nederland leven weer wolven.": { a: "feit", w: ["mening"] },
      "De wolf hoort niet in ons land.": { a: "mening", w: ["feit"] },
      "Wolven leven in een roedel.": { a: "feit", w: ["mening"] },
      "Een wolf is veel leuker dan een hond.": { a: "mening", w: ["feit"] },
      "De wolf is het mooiste dier van het bos.": { a: "mening", w: ["feit"] },
      "Een wolf eet vlees.": { a: "feit", w: ["mening"] },
      "Er zijn te veel wolven.": { a: "mening", w: ["feit"] },
      "Het is fijn dat de wolf terug is.": { a: "mening", w: ["feit"] },
      "Een wolf doodt soms een schaap.": { a: "feit", w: ["mening"] }
    },
  },
  "G3-722": {
    "sort|Wat doen de magneten? Kruis aan.": {
      "#nl3-xmag-nn": { a: "stoten af", w: ["trekken aan"] },
      "#nl3-xmag-zn": { a: "trekken aan", w: ["stoten af"] },
      "#nl3-xmag-zz": { a: "stoten af", w: ["trekken aan"] },
      "#nl3-xmag-nz": { a: "trekken aan", w: ["stoten af"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "In het midden is een magneet het sterkst.": { a: "niet waar", w: ["waar"] },
      "Een magneet trekt hout aan.": { a: "niet waar", w: ["waar"] },
      "Aan de polen is een magneet het sterkst.": { a: "waar", w: ["niet waar"] },
      "Elke magneet heeft twee polen.": { a: "waar", w: ["niet waar"] },
      "Een staafmagneet heeft één pool, precies in het midden.": { a: "niet waar", w: ["waar"] },
      "Een magneet trekt een ijzeren spijker aan.": { a: "waar", w: ["niet waar"] },
      "Een halve magneet heeft weer een noordpool en een zuidpool.": { a: "waar", w: ["niet waar"] },
      "Een kompasnaald is een magneet.": { a: "waar", w: ["niet waar"] },
      "Als je een magneet breekt, verdwijnen de polen.": { a: "niet waar", w: ["waar"] },
      "Een magneet heeft een batterij nodig om te werken.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Denk na over de polen. Kruis aan.": {
      "Twee treinwagons met magneten klikken aan elkaar. Welke polen raken elkaar?": { a: "noord en zuid", w: ["noord en noord","zuid en zuid"] },
      "Een magneet zweeft boven een andere magneet. Hoe liggen de polen?": { a: "gelijke polen naar elkaar toe", w: ["verschillende polen naar elkaar toe","dat is bij elke stand zo"] },
      "Een magneet onder een kartonnen doosje laat een paperclip erop bewegen. Hoe kan dat?": { a: "Magneetkracht gaat door karton heen.", w: ["Karton is zelf ook een beetje een magneet.","De paperclip plakt aan het karton."] },
      "Je draait één van twee magneten die vastzitten om. Wat voel je?": { a: "Ze duwen elkaar weg.", w: ["Ze zitten nog steeds vast.","Ze doen helemaal niets."] }
    },
  },
  "G3-724": {
    "sort|Veilig of gevaarlijk? Kruis aan.": {
      "Je laat een telefoon opladen onder je kussen.": { a: "gevaarlijk", w: ["veilig"] },
      "Je maakt zelf een kapotte stekker open.": { a: "gevaarlijk", w: ["veilig"] },
      "Je steekt een schaar in een stopcontact.": { a: "gevaarlijk", w: ["veilig"] },
      "Je legt je tablet op tafel om op te laden.": { a: "veilig", w: ["gevaarlijk"] },
      "Je zegt het tegen een volwassene als een snoer kapot is.": { a: "veilig", w: ["gevaarlijk"] },
      "Je gebruikt een föhn naast een vol bad.": { a: "gevaarlijk", w: ["veilig"] },
      "Je klimt in een mast met stroomkabels.": { a: "gevaarlijk", w: ["veilig"] },
      "Je vliegert op een open veld zonder kabels.": { a: "veilig", w: ["gevaarlijk"] },
      "Je trekt aan de stekker, niet aan het snoer.": { a: "veilig", w: ["gevaarlijk"] },
      "Je droogt je handen af voordat je een schakelaar aanraakt.": { a: "veilig", w: ["gevaarlijk"] }
    },
    "match|Wat hoort bij elkaar? Trek een lijn.": {
      "plastic om het snoer": { a: "houdt de stroom in de draad" },
      "water": { a: "laat stroom door naar je lijf" },
      "de stop in de meterkast": { a: "zet de stroom uit bij gevaar" },
      "een gele driehoek met een bliksem": { a: "waarschuwt voor hoge spanning" }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Je vlieger hangt in een elektriciteitskabel. Wat doe je?": { a: "laten hangen en een volwassene bellen", w: ["rustig trekken tot hij losschiet","hem er met een lange stok uit halen"] },
      "Het snoer van de lamp is kapot. Je ziet koperdraad. Wat doe je?": { a: "afblijven en een volwassene halen", w: ["er plakband omheen doen","snel uitzetten en verder lezen"] },
      "Er staat een deurtje open met een gele driehoek en een bliksem erop. Wat doe je?": { a: "niet naar binnen gaan", w: ["even kijken wat erin zit","het deurtje als doel gebruiken"] },
      "Er staat water op de vloer bij het stopcontact. Wat doe je?": { a: "uit de buurt blijven en hulp halen", w: ["het water snel met een doek opdweilen","de stekker er snel uit trekken"] },
      "De stekkerdoos zit vol en wordt warm. Wat doe je?": { a: "een volwassene waarschuwen", w: ["er een kleed overheen leggen","er nog een stekkerdoos aan maken"] },
      "Sam zegt: “Mijn handen zijn nat, maar ik houd de stekker aan het plastic vast.” Wat klopt er niet?": { a: "Water kan de stroom naar je hand brengen.", w: ["Plastic geleidt de stroom beter dan water.","De stekker wordt van water te glad om te passen."] },
      "Welke van deze dingen is het gevaarlijkst?": { a: "een föhn naast een bad met water", w: ["een lamp die twee uur brandt","een radio op batterijen in de keuken"] },
      "Waarom is een kabel onder een kleed geen goed idee?": { a: "Je ziet niet dat hij kapot of warm is.", w: ["De stroom lekt dan langzaam weg in het kleed.","De stroom loopt dan langzamer."] },
      "Waarom mag je een vogel op een hoogspanningskabel niet nadoen?": { a: "Jij raakt ook de grond of de mast.", w: ["Een vogel heeft veren tegen de stroom.","Een vogel is veel sneller weg dan jij."] },
      "Waarom zitten er in huis automatische zekeringen?": { a: "Ze zetten de stroom uit als er iets misgaat.", w: ["Ze maken de stroom goedkoper als het nacht is.","Ze zorgen dat elke lamp even fel brandt."] }
    },
  },
  "G3-432": {
    "tf|Waar of niet waar? Kruis aan.": {
      "De zon gaat onder in het noorden.": { a: "niet waar", w: ["waar"] },
      "’s Avonds staat de zon in het oosten.": { a: "niet waar", w: ["waar"] },
      "Een kompasnaald wijst naar de zon.": { a: "niet waar", w: ["waar"] },
      "Op de meeste kaarten is het noorden boven.": { a: "waar", w: ["niet waar"] },
      "Tegenover het oosten ligt het westen.": { a: "waar", w: ["niet waar"] },
      "’s Morgens staat de zon in het oosten.": { a: "waar", w: ["niet waar"] },
      "Je schaduw valt naar de zon toe.": { a: "niet waar", w: ["waar"] },
      "Midden op de dag is je schaduw het kortst.": { a: "waar", w: ["niet waar"] },
      "Een schaduw valt aan de andere kant dan de zon.": { a: "waar", w: ["niet waar"] },
      "Tegenover het noorden ligt het oosten.": { a: "niet waar", w: ["waar"] }
    },
    "fill|Maak de zinnen af.": {
      "De zon komt op in het …": { a: "oosten" },
      "Midden op de dag staat de zon in het …": { a: "zuiden" },
      "De zon gaat onder in het …": { a: "westen" },
      "De naald van een kompas wijst naar het …": { a: "noorden" }
    },
    "cell|Waar staat de zon op dat moment?": {
      "’s avonds om 7 uur – de zon staat in het": { a: "westen" },
      "’s morgens om 9 uur – de zon staat in het": { a: "oosten" },
      "midden op de dag – de zon staat in het": { a: "zuiden" }
    },
  },
  "G3-927": {
    "cell|Lees de grafiek.": {
      "november – graden": { a: "7 graden" },
      "mei – graden": { a: "13 graden" },
      "oktober – graden": { a: "11 graden" },
      "juni – graden": { a: "16 graden" },
      "januari – graden": { a: "4 graden" },
      "april – graden": { a: "10 graden" },
      "maart – graden": { a: "7 graden" },
      "september – graden": { a: "15 graden" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Mei is gemiddeld warmer dan september.": { a: "niet waar", w: ["waar"] },
      "Van augustus tot december wordt het steeds kouder.": { a: "waar", w: ["niet waar"] },
      "September is gemiddeld de warmste maand.": { a: "niet waar", w: ["waar"] },
      "In maart is het even warm als in april.": { a: "niet waar", w: ["waar"] },
      "April is gemiddeld kouder dan oktober.": { a: "waar", w: ["niet waar"] },
      "In juli is het gemiddeld warmer dan in mei.": { a: "waar", w: ["niet waar"] },
      "Tussen maart en juni wordt het elke maand warmer.": { a: "waar", w: ["niet waar"] },
      "In november is het kouder dan in januari.": { a: "niet waar", w: ["waar"] },
      "In januari en februari is het even koud.": { a: "waar", w: ["niet waar"] },
      "Van juni naar juli wordt het kouder.": { a: "niet waar", w: ["waar"] }
    },
    "match|Welk seizoen hoort bij de zin? Trek een lijn.": {
      "zomer": { a: "van 16 tot 18 graden" },
      "herfst": { a: "van 15 naar 7 graden" },
      "lente": { a: "van 7 naar 13 graden" },
      "winter": { a: "gemiddeld 4 graden" }
    },
    "cell|Reken met de grafiek.": {
      "Hoeveel graden is oktober gemiddeld kouder dan mei? – antwoord": { a: "2 graden" },
      "Hoeveel graden is september gemiddeld kouder dan juni? – antwoord": { a: "1 graad" },
      "Hoeveel graden is juli gemiddeld warmer dan april? – antwoord": { a: "8 graden" },
      "Hoeveel graden is juli gemiddeld warmer dan mei? – antwoord": { a: "5 graden" },
      "Hoeveel graden is juni gemiddeld warmer dan maart? – antwoord": { a: "9 graden" }
    },
    "ask|Lees de grafiek van de regen. Kruis aan.": {
      "In welke maand valt de minste regen?": { a: "in april", w: ["in december","in juli"] },
      "In welke maand valt de meeste regen?": { a: "in juli", w: ["in januari","in april"] },
      "Valt er in de zomer minder regen dan in de lente?": { a: "nee, juist meer dan in de lente", w: ["ja, veel minder","nee, precies evenveel"] }
    },
  },
  "G3-217": {
    "match|Wat gebeurt hier? Trek een lijn.": {
      "de slokdarm": { a: "het eten naar beneden duwen" },
      "de mond": { a: "kauwen en nat maken met spuug" },
      "de maag": { a: "kneden met zuur sap" },
      "de dunne darm": { a: "voedsel doorgeven aan het bloed" },
      "de dikke darm": { a: "water uit de resten halen" }
    },
    "letters|Zet de reis op volgorde. Nummer van 1 tot 5.": {
      "De maag kneedt alles tot een papje.": { a: "3" },
      "De resten verlaten je lijf als poep.": { a: "5" },
      "In de dunne darm gaan voedingsstoffen naar het bloed.": { a: "4" },
      "De hap glijdt door de slokdarm omlaag.": { a: "2" },
      "Je tanden maken kleine stukjes van de boterham.": { a: "1" }
    },
    "ask|Lees de tekst. Kruis aan.": {
      "Waarom is goed kauwen handig?": { a: "Je maag heeft dan minder werk.", w: ["Je eten wordt dan warm genoeg voor je maag.","Je tanden groeien dan sneller door."] },
      "Wat maakt de hap in je mond glad?": { a: "spuug", w: ["zuur sap uit de maag","water uit de dikke darm"] },
      "Hoelang duurt de hele reis meestal?": { a: "één tot drie dagen", w: ["tien minuten","twee tot drie weken"] },
      "Wat haalt de dikke darm uit de resten?": { a: "water", w: ["spuug","zuurstof"] }
    },
    "cell|Schrijf op wat er met de boterham gebeurt.": {
      "de mond – Wat gebeurt er?": { a: "kauwen en nat maken met spuug" },
      "de dikke darm – Wat gebeurt er?": { a: "water uit de resten halen" },
      "de maag – Wat gebeurt er?": { a: "kneden met zuur sap" }
    },
    "ask|Denk na. Kruis aan.": {
      "Iemand slikt een hap door terwijl hij op zijn kop hangt. Hoe komt die toch in de maag?": { a: "Spieren in de slokdarm duwen hem verder.", w: ["De maag zuigt de hap met lucht naar zich toe.","De hap blijft in de mond tot je weer staat."] },
      "Waarom is de dunne darm zo lang?": { a: "Dan is er veel tijd en plek om voedingsstoffen op te nemen.", w: ["Dan kun je meer eten bewaren voor de winter.","Dan komt het eten er sneller uit."] },
      "Je drinkt te weinig. Wat merkt je dikke darm daarvan?": { a: "De resten worden droog en hard.", w: ["Er komt meer spuug in de darm terecht.","De resten blijven in de maag."] },
      "Wat is de juiste volgorde?": { a: "slokdarm, maag, dunne darm", w: ["maag, slokdarm, dunne darm","dunne darm, dikke darm, maag"] },
      "Waarom proeft een stukje brood na lang kauwen zoeter?": { a: "Spuug begint het brood al te verteren.", w: ["Je tanden geven suiker af als ze bewegen.","Het brood wordt warm en krijgt zo een korst."] }
    },
  },
  "G3-604": {
    "sort|Helpt dit om goed te slapen? Kruis aan.": {
      "de telefoon naast je kussen": { a: "helpt niet", w: ["helpt"] },
      "elke avond ongeveer dezelfde bedtijd": { a: "helpt", w: ["helpt niet"] },
      "overdag buiten spelen": { a: "helpt", w: ["helpt niet"] },
      "een spannend filmpje vlak voor het slapen": { a: "helpt niet", w: ["helpt"] },
      "nog even lezen in bed": { a: "helpt", w: ["helpt niet"] },
      "elke avond op een andere tijd naar bed": { a: "helpt niet", w: ["helpt"] },
      "een uur voor het slapen het scherm uit": { a: "helpt", w: ["helpt niet"] },
      "een donkere en koele kamer": { a: "helpt", w: ["helpt niet"] },
      "een wild spel vlak voor bedtijd": { a: "helpt niet", w: ["helpt"] },
      "een groot glas cola bij het naar bed gaan": { a: "helpt niet", w: ["helpt"] }
    },
    "cell|Lees de strook en reken.": {
      "Femke gaat om 9 uur ’s avonds slapen. Hoe laat gaat de wekker? – antwoord": { a: "7 uur" },
      "Ilyas gaat om 9 uur ’s avonds slapen. Hoe laat gaat de wekker? – antwoord": { a: "8 uur" },
      "Roos gaat om 9 uur ’s avonds slapen. Hoe laat gaat de wekker? – antwoord": { a: "6 uur" },
      "Kofi gaat om 9 uur ’s avonds slapen. Hoe laat gaat de wekker? – antwoord": { a: "7 uur" },
      "Mees gaat om 9 uur ’s avonds slapen. Hoe laat gaat de wekker? – antwoord": { a: "8 uur" }
    },
    "cell|Vergelijk de dagen.": {
      "Hoeveel uur scheelt dat? – antwoord": { a: "2 uur" }
    },
  },
  "G3-720": {
    "letters|Wat gebeurt er na elkaar? Nummer van 1 tot 4.": {
      "De zon verwarmt het zeewater.": { a: "1" },
      "De regen stroomt door een rivier naar zee.": { a: "4" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "De Rijn brengt regenwater en smeltwater naar zee.": { a: "waar", w: ["niet waar"] },
      "Zonder zonnewarmte stopt de kringloop.": { a: "waar", w: ["niet waar"] },
      "Regen is zout, omdat zeewater zout is.": { a: "niet waar", w: ["waar"] },
      "Waterdamp is onzichtbaar.": { a: "waar", w: ["niet waar"] },
      "Een plas op straat is te klein om te verdampen.": { a: "niet waar", w: ["waar"] },
      "Elke regenbui bestaat uit gloednieuw water.": { a: "niet waar", w: ["waar"] },
      "Een deel van de regen zakt weg in de grond.": { a: "waar", w: ["niet waar"] },
      "Een rivier stroomt van zee naar de bergen.": { a: "niet waar", w: ["waar"] },
      "Een wolk bestaat uit heel kleine druppels of ijskristallen.": { a: "waar", w: ["niet waar"] },
      "Wolken bestaan uit rook.": { a: "niet waar", w: ["waar"] }
    },
    "gap|Vul de tekst in.": {
      "1| Door de warmte van de zon … zeewater. Het stijgt op als …. In de koude lucht ontstaan …. Die vormen een …. Daarna valt er ….": { a: "verdampt" },
      "2| Door de warmte van de zon … zeewater. Het stijgt op als …. In de koude lucht ontstaan …. Die vormen een …. Daarna valt er ….": { a: "waterdamp" },
      "3| Door de warmte van de zon … zeewater. Het stijgt op als …. In de koude lucht ontstaan …. Die vormen een …. Daarna valt er ….": { a: "druppels" },
      "4| Door de warmte van de zon … zeewater. Het stijgt op als …. In de koude lucht ontstaan …. Die vormen een …. Daarna valt er ….": { a: "wolk" },
      "5| Door de warmte van de zon … zeewater. Het stijgt op als …. In de koude lucht ontstaan …. Die vormen een …. Daarna valt er ….": { a: "regen" }
    },
    "letters|Wat gebeurt er na elkaar? Nummer van 1 tot 5.": {
      "De druppels worden zwaar en vallen als regen.": { a: "4" },
      "De regen stroomt door een rivier naar zee.": { a: "5" },
      "Waterdamp stijgt op.": { a: "2" },
      "De zon verwarmt het zeewater.": { a: "1" },
      "Hoog in de lucht ontstaan druppeltjes: een wolk.": { a: "3" }
    },
    "ask|Regen valt op een tegelplein. Waar gaat het meeste water heen?": {
      "": { a: "via de put naar het riool", w: ["diep in de grond","meteen weer omhoog naar de wolken"] }
    },
    "ask|Wat gebeurt er als waterdamp hoog in de lucht afkoelt?": {
      "": { a: "Er ontstaan kleine druppels.", w: ["De damp wordt warmer en stijgt steeds sneller.","De damp blijft onzichtbaar."] }
    },
    "ask|Waarom is regen niet zout?": {
      "": { a: "Het zout blijft achter in de zee.", w: ["Zout wordt in de wolken zoet.","De zon verbrandt het zout."] }
    },
  },
  "G3-595": {
    "match|Welk jong hoort erbij? Trek een lijn.": {
      "de kip #farm animals/hen": { a: "het kuiken" },
      "het paard #farm animals/horse": { a: "het veulen" },
      "het schaap #farm animals/sheep": { a: "het lam" },
      "de koe #farm animals/cow": { a: "het kalf" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een lam kan opgroeien tot een geit.": { a: "niet waar", w: ["waar"] },
      "Broertjes uit één nest kunnen verschillende kleuren hebben.": { a: "waar", w: ["niet waar"] },
      "Uit een tulpenbol groeit soms een roos.": { a: "niet waar", w: ["waar"] },
      "Een kalf krijgt zijn kleur door het gras dat het eet.": { a: "niet waar", w: ["waar"] },
      "Een plant erft de vorm van zijn blad.": { a: "waar", w: ["niet waar"] },
      "Een jong lijkt meer op zijn moeder dan op zijn vader.": { a: "niet waar", w: ["waar"] },
      "Puppy’s uit één nest worden even groot en krijgen dezelfde kleur.": { a: "niet waar", w: ["waar"] },
      "Een jonge zwaan is eerst grijs of bruin en later wit.": { a: "waar", w: ["niet waar"] },
      "Een eikel groeit uit tot een eik.": { a: "waar", w: ["niet waar"] },
      "Elk kitten erft kenmerken van beide ouders.": { a: "waar", w: ["niet waar"] }
    },
    "sort|Een kat heeft dit. Is het geërfd? Kruis aan.": {
      "de kleur van zijn vacht": { a: "geërfd", w: ["niet geërfd"] },
      "de streepjes op zijn kop": { a: "geërfd", w: ["niet geërfd"] },
      "dat hij komt als je zijn naam roept": { a: "niet geërfd", w: ["geërfd"] },
      "de vorm van zijn oren": { a: "geërfd", w: ["niet geërfd"] },
      "een litteken op zijn neus": { a: "niet geërfd", w: ["geërfd"] },
      "dat hij op de bank mag": { a: "niet geërfd", w: ["geërfd"] },
      "de kleur van zijn ogen": { a: "geërfd", w: ["niet geërfd"] },
      "zijn rode halsband": { a: "niet geërfd", w: ["geërfd"] }
    },
    "ask|Denk goed na. Kruis aan.": {
      "Van wie erft een veulen zijn kleur?": { a: "van de moeder en de vader", w: ["alleen van de vader, want die is groter","van de plek waar het geboren is"] },
      "Twee zwarte katten krijgen één grijs katje. Kan dat?": { a: "Ja, het kan een kleur van een opa of oma zijn.", w: ["Nee, twee zwarte katten krijgen zwarte katjes.","Ja, maar het katje wordt later vanzelf zwart."] },
      "Waarom lijkt een jonge kikker eerst niet op zijn ouders?": { a: "Hij begint zijn leven als kikkervisje.", w: ["Hij is het jong van een vis.","Hij eet ander voer dan de rest."] }
    },
  },
  "G3-218": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Als je springt, staat de zwaartekracht even uit.": { a: "niet waar", w: ["waar"] },
      "Dingen vallen in Australië omhoog.": { a: "niet waar", w: ["waar"] },
      "Zonder zwaartekracht zou water uit je glas zweven.": { a: "waar", w: ["niet waar"] },
      "Een parachute vangt veel lucht en remt de val.": { a: "waar", w: ["niet waar"] },
      "Op de maan spring je hoger dan op aarde.": { a: "waar", w: ["niet waar"] },
      "Een veer valt langzaam omdat hij wit is.": { a: "niet waar", w: ["waar"] },
      "In een zwembad is er minder zwaartekracht.": { a: "niet waar", w: ["waar"] },
      "Een bal die twee keer zo zwaar is, valt twee keer zo snel.": { a: "niet waar", w: ["waar"] },
      "Zonder lucht valt een veer even snel als een steen.": { a: "waar", w: ["niet waar"] },
      "De aarde trekt aan alles om ons heen.": { a: "waar", w: ["niet waar"] }
    },
    "tf|Lees over Finn. Waar of niet waar?": {
      "De houten kogel blijft zweven.": { a: "niet waar", w: ["waar"] },
      "De kogels zijn even groot.": { a: "waar", w: ["niet waar"] },
      "De ijzeren kogel is zwaarder.": { a: "waar", w: ["niet waar"] },
      "Finn laat de kogels tegelijk los.": { a: "waar", w: ["niet waar"] },
      "De houten kogel komt bijna gelijk aan.": { a: "waar", w: ["niet waar"] },
      "De kogels zijn even zwaar.": { a: "niet waar", w: ["waar"] },
      "Finn gooit de kogels omhoog.": { a: "niet waar", w: ["waar"] },
      "De ijzeren kogel komt veel eerder aan.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Denk goed na. Kruis aan.": {
      "Waarom dwarrelt een plat vel papier?": { a: "De lucht houdt het grote vel tegen.", w: ["Papier wordt niet aangetrokken.","Papier is zwaarder dan het lijkt."] },
      "Een knikker en een pingpongbal vallen tegelijk van tafel. Wat hoor je?": { a: "bijna één tik", w: ["eerst lang de knikker","eerst lang de pingpongbal"] },
      "Waarom valt een astronaut op de maan zachter?": { a: "De maan trekt minder hard.", w: ["Op de maan ligt een dikke laag stof.","Een astronaut weegt daar niets."] },
      "Je gooit een bal recht omhoog. Waarom komt hij terug?": { a: "De aarde trekt eraan.", w: ["De lucht duwt hem omlaag.","De bal wordt boven in de lucht zwaarder."] },
      "Een prop papier valt sneller dan een vlak vel. Wat is er anders?": { a: "De lucht remt het vel meer.", w: ["De prop weegt veel meer dan het vel.","De aarde trekt alleen aan ronde dingen."] },
      "Waarom heeft een parachute zo’n groot doek?": { a: "Het doek vangt veel lucht en remt de val.", w: ["Het doek maakt de springer lichter.","Het doek houdt de aarde tegen."] },
      "Op de maan vallen een veer en een hamer even snel. Waarom daar wel?": { a: "Er is daar geen lucht.", w: ["Er is daar geen zwaartekracht.","Een hamer is op de maan van een ander metaal."] },
      "Eva laat bal A uit haar hand vallen en gooit bal B omlaag. Is de proef eerlijk?": { a: "Nee, bal B kreeg een duw mee.", w: ["Ja, ze vallen allebei naar beneden.","Ja, als bal A maar groter is dan bal B."] },
      "Wat houd je gelijk als je twee ballen met elkaar vergelijkt?": { a: "de hoogte waarvan ze vallen", w: ["de kleur van de ballen","de naam van het kind dat ze loslaat"] }
    },
  },
  "G3-421": {
    "ask|Lees de grafiek en denk na. Kruis aan.": {
      "Welke vorm draagt het meest?": { a: "de zigzag", w: ["de rol","het platte vel"] },
      "Waarom moeten de vier vellen even groot zijn?": { a: "Dan vergelijk je alleen de vorm.", w: ["Dan zijn alle bruggen precies even sterk.","Dan kun je de vellen beter opbergen."] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Papier wordt sterker als het nat is.": { a: "niet waar", w: ["waar"] },
      "Een kartonnen koker is sterker dan een plat vel.": { a: "waar", w: ["niet waar"] },
      "Met hetzelfde papier kun je iets slaps en iets stevigs maken.": { a: "waar", w: ["niet waar"] },
      "Een gevouwen vel buigt minder snel door.": { a: "waar", w: ["niet waar"] },
      "Door te vouwen komt er meer papier bij.": { a: "niet waar", w: ["waar"] },
      "In golfkarton zit een laag met golven.": { a: "waar", w: ["niet waar"] },
      "Een opgerold vel weegt meer dan hetzelfde vel plat.": { a: "niet waar", w: ["waar"] },
      "Een rol van papier zakt sneller door dan een plat vel.": { a: "niet waar", w: ["waar"] },
      "Een golfplaat op een dak is sterk door zijn vorm.": { a: "waar", w: ["niet waar"] },
      "Karton is gemaakt van ijzer.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Waarom zit er golfkarton om een nieuwe koelkast?": {
      "": { a: "Het vangt stoten op en is licht.", w: ["Het houdt de koelkast tijdens de reis koud.","Het maakt de doos zwaarder."] }
    },
    "ask|Waarom moeten de vier vellen even groot zijn?": {
      "": { a: "Dan vergelijk je alleen de vorm.", w: ["Dan zijn alle bruggen precies even sterk.","Dan kun je de vellen beter opbergen."] }
    },
    "ask|Een groep zet de boeken bij de zigzagbrug dichter bij elkaar. Is dat eerlijk?": {
      "": { a: "Nee, de afstand moet gelijk blijven.", w: ["Ja, want de zigzag is toch al de sterkste vorm.","Ja, als het aantal blokjes maar gelijk is."] }
    },
    "ask|Een zigzagbrug draagt 26 blokjes, een vlak vel 3. Welke conclusie klopt?": {
      "": { a: "Vouwen maakt papier sterker.", w: ["Dik papier is altijd sterker dan dun papier.","Een vlak vel weegt meer dan een zigzag."] }
    },
    "ask|Waarom doe je de proef drie keer?": {
      "": { a: "Dan weet je zeker of de uitkomst klopt.", w: ["Dan wordt het papier elke keer sterker.","Dan zijn de blokjes op."] }
    },
    "ask|Groep A gebruikt karton en groep B papier. Kun je hun bruggen eerlijk vergelijken?": {
      "": { a: "Nee, er zijn twee dingen anders.", w: ["Ja, de zigzag is toch de sterkste.","Ja, als ze maar evenveel blokjes gebruiken."] }
    },
    "ask|Waar zie je de zigzagvorm in het echt?": {
      "": { a: "in golfplaten op een schuur", w: ["in een stapel oude kranten","in het glas van een raam"] }
    },
  },
  "G3-222": {
    "sort|Werkt dit met een programma? Kruis aan.": {
      "een houten lepel": { a: "nee", w: ["ja"] },
      "de schuifdeur van een winkel": { a: "ja", w: ["nee"] },
      "een schaar": { a: "nee", w: ["ja"] },
      "een hamer": { a: "nee", w: ["ja"] },
      "een potlood": { a: "nee", w: ["ja"] },
      "het verkeerslicht": { a: "ja", w: ["nee"] },
      "de pinautomaat": { a: "ja", w: ["nee"] },
      "een step": { a: "nee", w: ["ja"] },
      "de wasmachine": { a: "ja", w: ["nee"] },
      "een stofzuigrobot": { a: "ja", w: ["nee"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een robot in een fabriek doet steeds hetzelfde werk.": { a: "waar", w: ["niet waar"] },
      "Een sensor bedenkt zelf nieuwe ideeën.": { a: "niet waar", w: ["waar"] },
      "Een programma kan een fout bevatten.": { a: "waar", w: ["niet waar"] },
      "Een sensor kan licht of warmte meten.": { a: "waar", w: ["niet waar"] },
      "In een programma staan stappen in een vaste volgorde.": { a: "waar", w: ["niet waar"] },
      "Een programma werkt ook zonder stroom.": { a: "niet waar", w: ["waar"] },
      "Een fiets zonder motor volgt een programma.": { a: "niet waar", w: ["waar"] },
      "Een gewone fiets heeft een programma.": { a: "niet waar", w: ["waar"] },
      "Mensen bedenken wat een programma moet doen.": { a: "waar", w: ["niet waar"] },
      "Een robot heeft echte gevoelens.": { a: "niet waar", w: ["waar"] },
      "Een straatlantaarn kan aangaan doordat een sensor meet dat het donker wordt.": { a: "waar", w: ["niet waar"] },
      "Een pinautomaat weet wie je bent, omdat hij je gezicht onthoudt.": { a: "niet waar", w: ["waar"] },
      "Een winkeldeur gaat open, omdat hij jou herkent.": { a: "niet waar", w: ["waar"] },
      "Een broodrooster stopt, omdat hij ruikt dat het brood bruin is.": { a: "niet waar", w: ["waar"] },
      "Een zakmes heeft een programma, omdat het meer dan één ding kan.": { a: "niet waar", w: ["waar"] },
      "Een robotstofzuiger draait om bij een muur, omdat een sensor de muur merkt.": { a: "waar", w: ["niet waar"] },
      "Als een programma een fout heeft, moet een mens het verbeteren.": { a: "waar", w: ["niet waar"] },
      "Een lift stopt op de goede verdieping, omdat het programma je knop onthoudt.": { a: "waar", w: ["niet waar"] }
    },
    "match|Waarop reageert het? Trek een lijn.": {
      "de verwarming": { a: "Het is kouder dan 19 graden: de ketel gaat aan." },
      "de straatlantaarn": { a: "Het wordt donker: de lamp gaat aan." },
      "de schuifdeur van een winkel": { a: "Er beweegt iemand: de deur gaat open." },
      "de rookmelder": { a: "Er begint iets te branden: er klinkt een harde piep." },
      "de handdroger op de wc": { a: "Er komt iets nats onder: hij blaast warme lucht." }
    },
    "letters|Zo wast de wasmachine. Nummer van 1 tot 5.": {
      "Er stroomt water bij de zeep.": { a: "2" },
      "De trommel draait heel snel: de was wordt bijna droog.": { a: "5" },
      "De deur gaat op slot.": { a: "1" },
      "De machine spoelt met schoon water.": { a: "4" },
      "De trommel draait en wast.": { a: "3" }
    },
    "letters|Zo werkt een pinautomaat. Nummer van 1 tot 5.": {
      "Je stopt je pas erin.": { a: "1" },
      "Je toetst je pincode in.": { a: "2" },
      "Het geld komt eruit.": { a: "5" },
      "Je kiest hoeveel geld je wilt.": { a: "3" },
      "De computer kijkt of er genoeg geld is.": { a: "4" }
    },
    "letters|Zo werkt een lift. Nummer van 1 tot 5.": {
      "Je kiest een verdieping.": { a: "4" },
      "De deuren gaan open.": { a: "3" },
      "De lift komt naar jouw verdieping.": { a: "2" },
      "Je drukt op de knop.": { a: "1" },
      "De lift brengt je erheen.": { a: "5" }
    },
  },
  "G3-612": {
    "match|Welk woord past het best? Trek een lijn.": {
      "Lotte zegt: “Stop, dit is pesten.”": { a: "moedig" },
      "Mees wacht rustig tot zijn zusje haar jas dicht heeft.": { a: "geduldig" },
      "Tom vindt een tientje op het plein en brengt het naar de juf.": { a: "eerlijk" },
      "Noor draagt een tas voor de buurman met krukken.": { a: "behulpzaam" },
      "Sanne geeft het wisselgeld terug dat te veel was.": { a: "eerlijk" },
      "Bilal legt een moeilijke som nog een keer uit.": { a: "behulpzaam" },
      "Imran houdt zijn eerste spreekbeurt met trillende benen.": { a: "moedig" },
      "Sara probeert de knoop voor de vijfde keer.": { a: "geduldig" },
      "Yusuf wacht zonder zuchten in een lange rij.": { a: "geduldig" },
      "Kaya zegt zelf dat haar bal uit was.": { a: "eerlijk" },
      "Job vraagt om hulp, ook al vindt hij dat spannend.": { a: "moedig" },
      "Fleur raapt de gevallen potloden van Guus op.": { a: "behulpzaam" },
      "Vera telt haar eigen fout mee bij het nakijken.": { a: "eerlijk" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Je kunt bang zijn en toch moedig zijn.": { a: "waar", w: ["niet waar"] },
      "Geduldig zijn is hetzelfde als stil zijn.": { a: "niet waar", w: ["waar"] },
      "Eerlijk zijn is soms moeilijk.": { a: "waar", w: ["niet waar"] },
      "Alleen volwassenen kunnen moedig zijn.": { a: "niet waar", w: ["waar"] },
      "Wie moedig is, is nergens bang voor.": { a: "niet waar", w: ["waar"] },
      "Ook met een vriendelijk woord help je iemand.": { a: "waar", w: ["niet waar"] },
      "Eerlijk is: je fout toegeven en het goedmaken.": { a: "waar", w: ["niet waar"] },
      "Iedereen maakt weleens een fout, ook je juf of meester.": { a: "waar", w: ["niet waar"] },
      "Vals spelen is eerlijk zolang het geheim blijft.": { a: "niet waar", w: ["waar"] },
      "Wie helpt, hoort daar geld voor te krijgen.": { a: "niet waar", w: ["waar"] }
    },
    "cell|Schrijf op: eerlijk, moedig, behulpzaam of geduldig.": {
      "Mees wacht rustig tot zijn zusje haar jas dicht heeft. – het woord": { a: "geduldig" },
      "Noor draagt een tas voor de buurman met krukken. – het woord": { a: "behulpzaam" },
      "Tom vindt een tientje op het plein en brengt het naar de juf. – het woord": { a: "eerlijk" },
      "Lotte zegt: “Stop, dit is pesten.” – het woord": { a: "moedig" },
      "Imran houdt zijn eerste spreekbeurt met trillende benen. – het woord": { a: "moedig" },
      "Sanne geeft het wisselgeld terug dat te veel was. – het woord": { a: "eerlijk" },
      "Sara probeert de knoop voor de vijfde keer. – het woord": { a: "geduldig" },
      "Bilal legt een moeilijke som nog een keer uit. – het woord": { a: "behulpzaam" },
      "Yusuf wacht zonder zuchten in een lange rij. – het woord": { a: "geduldig" },
      "Job vraagt om hulp, ook al vindt hij dat spannend. – het woord": { a: "moedig" },
      "Fleur raapt de gevallen potloden van Guus op. – het woord": { a: "behulpzaam" },
      "Kaya zegt zelf dat haar bal uit was. – het woord": { a: "eerlijk" },
      "Vera telt haar eigen fout mee bij het nakijken. – het woord": { a: "eerlijk" }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Je hebt per ongeluk het boek van een klasgenoot gescheurd. Wat is eerlijk?": { a: "Ik vertel het en help het boek te plakken.", w: ["Ik leg het terug, niemand ziet het.","Ik zeg dat het boek al kapot was."] },
      "Een nieuwe klasgenoot staat alleen op het plein. Wat is behulpzaam?": { a: "Ik vraag of hij mee wil doen.", w: ["Ik denk dat hij liever alleen is.","Ik wacht tot iemand anders iets doet."] },
      "Je wint een spel doordat de ander zich vergist. Wat is eerlijk?": { a: "Ik zeg dat er een fout is gemaakt.", w: ["Ik houd mijn mond, ik heb gewonnen.","Ik zeg dat de ander beter moet opletten."] }
    },
    "ask|Je zegt eerlijk dat je een tekening lelijk vindt. Hoe kan het eerlijk én aardig?": {
      "": { a: "zeggen wat je wel mooi vindt en een tip geven", w: ["zeggen dat het de mooiste tekening ooit is","er tegen iemand anders over klagen"] }
    },
    "ask|Kan iemand moedig zijn en toch bang?": {
      "": { a: "Ja, je bent bang en doet het toch.", w: ["Nee, wie bang is, is niet moedig.","Ja, als er niemand kijkt."] }
    },
    "ask|Milan is bang, maar zegt toch dat het pesten moet stoppen. Welke eigenschap past het best?": {
      "": { a: "moedig", w: ["netjes","grappig"] }
    },
    "ask|Nina helpt haar buurman en vraagt er vijf euro voor. Is dat hetzelfde als behulpzaam zijn?": {
      "": { a: "Nee, ze doet het dan om te verdienen.", w: ["Ja, wie helpt, hoort geld te krijgen.","Ja, want de buurman moet haar bedanken."] }
    },
  },
  "G3-969": {
    "sort|Is dit pesten of plagen? Kruis aan.": {
      "Jaap noemt Kim voor de grap “kampioen”. Kim noemt hem ook zo.": { a: "plagen", w: ["pesten"] },
      "Al weken noemen drie kinderen Rik “stinkdier”.": { a: "pesten", w: ["plagen"] },
      "Elke avond krijgt Mo gemene berichten van dezelfde jongen.": { a: "pesten", w: ["plagen"] },
      "Twee vrienden gooien elkaar lachend nat.": { a: "plagen", w: ["pesten"] },
      "Eén keer verstopt een zus de sok van haar broer. Ze lachen allebei.": { a: "plagen", w: ["pesten"] },
      "Vriendinnen maken een gek gezicht naar elkaar.": { a: "plagen", w: ["pesten"] },
      "Steeds weer sluiten ze Hedda buiten bij het spelen.": { a: "pesten", w: ["plagen"] },
      "Elke dag pakt een groepje de gymtas van Sil af.": { a: "pesten", w: ["plagen"] }
    },
    "sort|Helpt dit als iemand gepest wordt? Kruis aan.": {
      "net doen of je niets ziet": { a: "helpt niet", w: ["helpt"] },
      "het vertellen aan de juf of meester": { a: "helpt", w: ["helpt niet"] },
      "het bericht doorsturen aan andere kinderen": { a: "helpt niet", w: ["helpt"] },
      "een schermafbeelding bewaren": { a: "helpt", w: ["helpt niet"] },
      "gemeen terugschrijven": { a: "helpt niet", w: ["helpt"] },
      "een filmpje maken en delen": { a: "helpt niet", w: ["helpt"] },
      "meelachen met de groep": { a: "helpt niet", w: ["helpt"] },
      "zeggen: stop, dit is niet leuk": { a: "helpt", w: ["helpt niet"] },
      "naast het gepeste kind gaan staan": { a: "helpt", w: ["helpt niet"] },
      "vragen hoe het met iemand gaat": { a: "helpt", w: ["helpt niet"] }
    },
    "tf|Lees de tekst. Waar of niet waar?": {
      "Aya doet mee met pesten.": { a: "niet waar", w: ["waar"] },
      "Dit is online pesten.": { a: "waar", w: ["niet waar"] },
      "Dit is een grapje waar iedereen om lacht.": { a: "niet waar", w: ["waar"] },
      "Jorn kan de berichten lezen.": { a: "waar", w: ["niet waar"] },
      "De berichten zijn midden op de dag gestuurd.": { a: "niet waar", w: ["waar"] },
      "Dit gebeurt vaker dan één keer.": { a: "waar", w: ["niet waar"] },
      "Aya neemt het voor Jorn op.": { a: "waar", w: ["niet waar"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "In de groepschat staat een lelijke foto van een klasgenoot. Wat doe je?": { a: "Ik stuur hem niet door en vraag om hulp.", w: ["Ik zet er een lachend gezichtje onder, zodat het grappig blijft.","Ik stuur hem naar mijn neef."] },
      "Iemand stuurt jou elke dag een gemeen bericht. Wat is slim?": { a: "bewaren, blokkeren en vertellen", w: ["meteen gemene woorden terugsturen","alles wissen en er niets over zeggen"] },
      "Is hulp halen hetzelfde als klikken?": { a: "Nee, je helpt iemand die het moeilijk heeft.", w: ["Ja, want je vertelt iets over een ander.","Ja, een kind moet pesten zelf oplossen."] },
      "Je hebt zelf meegedaan met pesten. Wat nu?": { a: "Ik stop, zeg sorry en vraag hoe ik het goedmaak.", w: ["Ik zeg dat het maar een grapje was.","Ik geef een ander de schuld."] }
    },
    "ask|Denk goed na. Kruis aan.": {
      "Zes kinderen kijken toe hoe iemand gepest wordt. Waarom doet dat ertoe?": { a: "De pester denkt dat zij het goedvinden.", w: ["Het pesten is dan geen pesten meer.","De juf ziet het daardoor sneller vanaf haar plek."] },
      "Waarom kan online pesten extra naar zijn?": { a: "Het gaat thuis en ’s avonds door.", w: ["Een bericht is altijd langer dan een zin.","Je hoort de stem van de pester er luid bij."] },
      "Waarom maak je een schermfoto van een gemeen bericht?": { a: "Dan kun je laten zien wat er is gebeurd.", w: ["Dan kun je het naar de hele klas sturen.","Dan verdwijnt het bericht bij de ander."] },
      "“Het was maar een grapje.” Wanneer is iets geen grapje?": { a: "als de ander er niet om lacht", w: ["als er veel mensen bij staan","als het in de pauze gebeurt"] },
      "Wat kan een kind doen dat het pesten ziet, maar niet durft in te grijpen?": { a: "later naast het kind gaan zitten en hulp halen", w: ["stil weglopen en het zo snel mogelijk vergeten","meelachen, dan valt het niet op"] }
    },
  },
  "G3-734": {
    "sort|Bij wie hoort dit? Kruis aan.": {
      "een sikkel om graan te snijden #nl1-oy5-faucille": { a: "boeren", w: ["jagers"] },
      "een huis van hout en leem #nl1-oy5-maisonbois": { a: "boeren", w: ["jagers"] },
      "een harpoen voor de visvangst #nl1-oy5-harpon": { a: "jagers", w: ["boeren"] },
      "een pot voor het graan #nl1-oy5-poterie": { a: "boeren", w: ["jagers"] },
      "schapen achter een hek #nl1-oy5-enclosmouton": { a: "boeren", w: ["jagers"] },
      "een tent van huiden #nl1-oy5-tentepeaux": { a: "jagers", w: ["boeren"] },
      "bessen zoeken in het bos #nl1-oy5-baies": { a: "jagers", w: ["boeren"] },
      "een speerpunt van vuursteen #nl1-oy5-pointesilex": { a: "jagers", w: ["boeren"] }
    },
    "ask|Waarom trokken jagers steeds verder?": {
      "": { a: "Ze volgden de dieren waarop ze jaagden.", w: ["Ze zochten overal goede grond voor hun graan.","Ze hielden van reizen."] }
    },
    "ask|Wat was een nadeel van boer zijn?": {
      "": { a: "Een mislukte oogst gaf honger.", w: ["Je moest vaker met je huis verhuizen.","Er was geen plek voor dieren."] }
    },
    "ask|Waarom weten we dit, terwijl niemand toen schreef?": {
      "": { a: "Archeologen vinden sporen in de grond.", w: ["Er zijn dagboeken van jagers.","Oude mensen hebben het nog gezien."] }
    },
    "ask|Waarom hadden boeren meer potten dan jagers?": {
      "": { a: "Ze bewaarden er hun oogst in.", w: ["Ze ruilden elke week al hun potten voor graan.","Ze vingen er vis mee."] }
    },
    "match|Wat was het gevolg? Trek een lijn.": {
      "Mensen gaan graan zaaien.": { a: "Ze moeten bij hun akker blijven." },
      "Ze houden koeien en schapen.": { a: "Ze hebben melk, vlees en wol dichtbij." },
      "Ze oogsten meer dan ze opeten.": { a: "Ze bewaren graan in potten." },
      "Ze blijven op één plek wonen.": { a: "Ze bouwen stevige huizen." }
    },
    "ask|Lees en denk na. Kruis aan.": {
      "Waarom trokken jagers steeds verder?": { a: "Ze volgden de dieren waarop ze jaagden.", w: ["Ze zochten overal goede grond voor hun graan.","Ze hielden van reizen."] },
      "Waarom hadden boeren meer potten dan jagers?": { a: "Ze bewaarden er hun oogst in.", w: ["Ze ruilden elke week al hun potten voor graan.","Ze vingen er vis mee."] },
      "Wat was een nadeel van boer zijn?": { a: "Een mislukte oogst gaf honger.", w: ["Je moest vaker met je huis verhuizen.","Er was geen plek voor dieren."] },
      "Waarom weten we dit, terwijl niemand toen schreef?": { a: "Archeologen vinden sporen in de grond.", w: ["Er zijn dagboeken van jagers.","Oude mensen hebben het nog gezien."] }
    },
  },
  "G3-417": {
    "sort|Waar bewaren ze dit? Kruis aan.": {
      "een lijst met alle geboorten in 1880": { a: "archief", w: ["museum"] },
      "een harnas van een ridder": { a: "museum", w: ["archief"] },
      "een Romeinse helm": { a: "museum", w: ["archief"] },
      "een bouwtekening van een school": { a: "archief", w: ["museum"] },
      "de brieven van een burgemeester": { a: "archief", w: ["museum"] },
      "een oude plattegrond van de stad": { a: "archief", w: ["museum"] },
      "een schilderij uit 1642": { a: "museum", w: ["archief"] },
      "een oude stoommachine": { a: "museum", w: ["archief"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een museum bewaart vooral dingen van goud.": { a: "niet waar", w: ["waar"] },
      "Een archief bewaart ook foto’s.": { a: "waar", w: ["niet waar"] },
      "Een museum toont voorwerpen van vroeger.": { a: "waar", w: ["niet waar"] },
      "In een archief mag iedereen iets opzoeken.": { a: "waar", w: ["niet waar"] },
      "Bij een voorwerp hoort uitleg.": { a: "waar", w: ["niet waar"] },
      "Fel licht is slecht voor oude tekeningen.": { a: "waar", w: ["niet waar"] },
      "Wat je bewaart, moet mooi zijn.": { a: "niet waar", w: ["waar"] },
      "Oud papier bewaar je het best in de badkamer.": { a: "niet waar", w: ["waar"] },
      "In een museum mag je een oude vaas even vasthouden.": { a: "niet waar", w: ["waar"] },
      "In een archief kun je oude spullen kopen.": { a: "niet waar", w: ["waar"] },
      "Een museum gooit iets weg zodra het honderd jaar oud is.": { a: "niet waar", w: ["waar"] },
      "Met schone, droge handen blijft oud papier zonder vette vlekken.": { a: "waar", w: ["niet waar"] },
      "Een kopie laten zien spaart het origineel.": { a: "waar", w: ["niet waar"] },
      "Fel licht kan oude verf laten verbleken.": { a: "waar", w: ["niet waar"] },
      "Een archief bewaart ook gewone dingen, want die vertellen over het leven van toen.": { a: "waar", w: ["niet waar"] },
      "Oud papier bewaar je het best in de zon, dan blijft het droog.": { a: "niet waar", w: ["waar"] },
      "Een speelgoedauto van nu is te gewoon voor een museum.": { a: "niet waar", w: ["waar"] },
      "Een voorwerp wordt waardevoller als je de uitleg weghaalt.": { a: "niet waar", w: ["waar"] },
      "Een archief is hetzelfde als een winkel met oude boeken.": { a: "niet waar", w: ["waar"] },
      "Een kaartje bij een voorwerp vertelt waar het gevonden is.": { a: "waar", w: ["niet waar"] }
    },
    "match|Waarom doen ze dat? Trek een lijn.": {
      "het licht zacht houden": { a: "Anders verbleken de kleuren." },
      "een kaartje met uitleg maken": { a: "Anders weet niemand meer wat het is." },
      "de lucht droog houden": { a: "Anders gaat het papier schimmelen." },
      "schone, droge handen": { a: "Anders komen er vette vlekken op." }
    },
    "ask|Je wilt weten wie er in 1900 in jouw straat woonde. Waar ga je heen?": {
      "": { a: "naar het archief van de gemeente", w: ["naar het politiebureau","naar het postkantoor"] }
    },
    "ask|Waarom staat een oude jurk achter glas?": {
      "": { a: "Zo komt er geen stof en vet bij.", w: ["Zo blijven je eigen handen schoon.","Zo wordt de jurk weer nieuw."] }
    },
    "ask|Je vindt een oude munt in de tuin. Wat doe je het eerst?": {
      "": { a: "opschrijven waar ik hem vond", w: ["hem schuren tot hij glimt","hem ruilen op het schoolplein"] }
    },
  },
  "G3-888": {
    "match|Welke kaart helpt bij de vraag? Trek een lijn.": {
      "de fietskaart #nl3-xknoop": { a: "Welk rustig pad loopt langs het bos naar het meer?" },
      "de metrokaart #nl1-sx3-karttub": { a: "Waar stap je over op een andere lijn?" },
      "de weerkaart #nl1-sx3-kartvader": { a: "Regent het morgen in het noorden?" },
      "de plattegrond van een stad #nl1-sx3-kartstad": { a: "In welke straat staat de bibliotheek?" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Ook op een telefoon kun je een kaart lezen.": { a: "waar", w: ["niet waar"] },
      "Op een stadsplattegrond staan straatnamen.": { a: "waar", w: ["niet waar"] },
      "Elke kaart is gemaakt voor een bepaald doel.": { a: "waar", w: ["niet waar"] },
      "Voor een fietstocht neem je het best een wereldkaart mee.": { a: "niet waar", w: ["waar"] },
      "Een knooppunt op een fietskaart is een stoplicht.": { a: "niet waar", w: ["waar"] },
      "Je kiest een kaart die past bij je vraag.": { a: "waar", w: ["niet waar"] },
      "Op een fietskaart staan knooppunten met een nummer.": { a: "waar", w: ["niet waar"] },
      "Op een wereldkaart staan alle straten van je dorp.": { a: "niet waar", w: ["waar"] },
      "Op een metrokaart zie je waar het regent.": { a: "niet waar", w: ["waar"] },
      "Op een weerkaart zoek je een huisnummer.": { a: "niet waar", w: ["waar"] }
    },
    "cell|Schrijf de knooppunten op. Neem de kortste weg.": {
      "van 12 naar 45 – knooppunten": { a: "12 – 27 – 33 – 45" },
      "van 61 naar 45 – knooppunten": { a: "61 – 58 – 45" },
      "van 61 naar 27 – knooppunten": { a: "61 – 12 – 27" },
      "van 12 naar 33 – knooppunten": { a: "12 – 27 – 33" },
      "van 58 naar 33 – knooppunten": { a: "58 – 27 – 33" }
    },
    "cell|Reken met de fietskaart.": {
      "Je rijdt 12 – 27 – 33 – 45. Hoe ver is dat? – kilometers": { a: "12 km" },
      "Je rijdt 61 – 58 – 45 en terug. Hoe ver? – kilometers": { a: "22 km" },
      "Je rijdt 61 – 12 – 27. Hoe ver is dat? – kilometers": { a: "7 km" },
      "Je rijdt 12 – 27 – 33 en terug. Hoe ver? – kilometers": { a: "18 km" },
      "Je rijdt 61 – 58 – 45. Hoe ver is dat? – kilometers": { a: "11 km" },
      "Je rijdt 58 – 27 – 33 en terug. Hoe ver? – kilometers": { a: "16 km" },
      "Je rijdt 12 – 27 – 33. Hoe ver is dat? – kilometers": { a: "9 km" },
      "Je rijdt 12 – 27 – 33 – 45 en terug. Hoe ver? – kilometers": { a: "24 km" },
      "Je rijdt 58 – 27 – 33. Hoe ver is dat? – kilometers": { a: "8 km" },
      "Je rijdt 61 – 12 – 27 en terug. Hoe ver? – kilometers": { a: "14 km" }
    },
  },
  "G3-965": {
    "match|Welk huis past bij de plek? Trek een lijn.": {
      "een hete, droge plek": { a: "een huis met dikke muren en kleine ramen" },
      "een drukke stad met weinig plek": { a: "een flat met veel verdiepingen" },
      "laag land dat onder water kan lopen": { a: "een huis op palen of op een terp" },
      "een berg met veel sneeuw": { a: "een huis met een stevig, schuin dak" },
      "een gracht in Amsterdam": { a: "een woonboot" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "In Nederland bouwden mensen vroeger terpen.": { a: "waar", w: ["niet waar"] },
      "Een drijvend huis gaat mee omhoog met het water.": { a: "waar", w: ["niet waar"] },
      "Een huis op palen is bedoeld tegen de zon.": { a: "niet waar", w: ["waar"] },
      "In warme landen hebben huizen vaak grote ramen op het zuiden.": { a: "niet waar", w: ["waar"] },
      "Overal zoeken mensen een huis dat droog en veilig is.": { a: "waar", w: ["niet waar"] },
      "Een terp is een kuil in de grond.": { a: "niet waar", w: ["waar"] },
      "Van een steil dak glijdt sneeuw makkelijker af.": { a: "waar", w: ["niet waar"] },
      "Dikke muren houden een huis langer koel.": { a: "waar", w: ["niet waar"] },
      "Een plat dak is het best bij dikke lagen sneeuw.": { a: "niet waar", w: ["waar"] },
      "Hoog in de bergen is het te koud om te wonen.": { a: "niet waar", w: ["waar"] }
    },
    "cell|Lees de tekst en vul in.": {
      "Noord-Nederland, vroeger – Hoe is het huis gebouwd?": { a: "op een terp, een heuvel" },
      "de Alpen – Hoe is het huis gebouwd?": { a: "met een dak dat ver uitsteekt" },
      "oude stad in Marokko – Hoe is het huis gebouwd?": { a: "dicht op elkaar, smalle straten" }
    },
    "ask|In een heet land zijn oude straten vaak smal. Waarom is dat prettig?": {
      "": { a: "De huizen geven elkaar schaduw.", w: ["Zo kan de zon overal goed bij.","Dan is er minder plek voor stof en zand op straat."] }
    },
    "ask|Je woont in een laag gebied bij een rivier. Wat is slim?": {
      "": { a: "de stopcontacten hoog in de muur", w: ["een kelder voor alle spullen","een deur vlak boven het water"] }
    },
    "ask|Waarom zijn muren in een heet land vaak wit?": {
      "": { a: "Wit kaatst het zonlicht terug.", w: ["Witte verf laat ’s nachts meer warmte binnen.","Wit maakt de muren veel dikker."] }
    },
  },
  "G3-815": {
    "sort|Zegt het kind ja of nee? Kruis aan.": {
      "Fijn, een knuffel!": { a: "ja", w: ["nee"] },
      "Hou op, dit vind ik niet fijn.": { a: "nee", w: ["ja"] },
      "Een kind draait zich om en zegt niets.": { a: "nee", w: ["ja"] },
      "Leuk, ik doe mee.": { a: "ja", w: ["nee"] },
      "Ja, je mag mijn stift lenen.": { a: "ja", w: ["nee"] },
      "Liever niet vandaag.": { a: "nee", w: ["ja"] },
      "Ik geef liever een hand dan een kus.": { a: "nee", w: ["ja"] },
      "Een kind haalt zijn schouders op en kijkt weg.": { a: "nee", w: ["ja"] },
      "Tuurlijk, kom erbij!": { a: "ja", w: ["nee"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Je wilt een klasgenoot een knuffel geven. Wat doe je eerst?": { a: "Ik vraag of hij dat wil.", w: ["Ik pak hem onverwacht vast.","Ik wacht tot hij de andere kant op kijkt."] },
      "Je bent aan het stoeien. De ander zegt: “Stop.” Wat doe je?": { a: "Ik stop meteen.", w: ["Ik ga nog even door.","Ik zeg dat hij flauw is."] },
      "Een oom wil een kus, maar jij hebt geen zin. Wat mag je doen?": { a: "een hand geven of zwaaien", w: ["toch een kus geven, want anders is het onbeleefd","boos de kamer uit lopen"] },
      "Iemand kietelt jou en je vindt het niet meer leuk. Wat doe je?": { a: "Ik zeg duidelijk dat het moet stoppen.", w: ["Ik lach mee en wacht af.","Ik zeg maar niets."] },
      "Een vriend wil iets niet spelen. Je baalt. Wat doe je?": { a: "Ik vraag wat hij wel wil doen.", w: ["Ik blijf vragen tot hij toch ja zegt.","Ik noem hem een baby."] }
    },
    "ask|Kies de duidelijkste zin. Kruis aan.": {
      "Wat zeg je het duidelijkst als iemand jouw dagboek wil lezen?": { a: "Nee, dit is privé.", w: ["Tja, ik weet niet.","Het is toch saai."] },
      "Wat zeg je het duidelijkst als iemand je steeds aan je haar trekt?": { a: "Stop. Laat mijn haar los.", w: ["Eh, misschien kun je straks ophouden?","Haha, jij weer."] }
    },
    "ask|Omar zegt niets, maar trekt zijn hand weg. Wat betekent dat waarschijnlijk?": {
      "": { a: "Hij wil het niet.", w: ["Hij vindt het goed, want hij zegt geen nee.","Hij wil dat je nog een keer pakt."] }
    },
    "ask|Julia zei gisteren ja tegen stoeien. Vandaag zegt ze nee. Wat geldt er?": {
      "": { a: "het antwoord dat ze vandaag geeft", w: ["haar antwoord van gisteren","wat de meeste kinderen willen"] }
    },
    "ask|De dokter wil in je oor kijken. Wat mag jij?": {
      "": { a: "vragen wat er gaat gebeuren", w: ["de dokter een kus geven of niet meer terugkomen","weigeren om ooit nog naar een dokter te gaan"] }
    },
    "ask|Waarom is “ik vroeg het toch” niet genoeg?": {
      "": { a: "Je moet ook wachten op een echt ja.", w: ["Je moet het drie keer hard vragen.","Je moet er iets voor teruggeven."] }
    },
    "ask|Een grens kan per kind anders zijn. Wat doe je dus?": {
      "": { a: "steeds vragen en goed kijken", w: ["doen wat jij zelf prettig vindt","wachten tot de ander boos wordt"] }
    },
  },
  "G3-709": {
    "letters|Zo gaat een verkiezing. Nummer van 1 tot 5.": {
      "Kinderen stellen zich kandidaat.": { a: "1" },
      "Iedereen hoort wat de kandidaten willen.": { a: "2" },
      "Twee kinderen tellen de stemmen samen.": { a: "4" },
      "Ieder vult in het geheim een briefje in.": { a: "3" },
      "De uitslag wordt voorgelezen.": { a: "5" }
    },
    "sort|Is dit eerlijk? Kruis aan.": {
      "Wie jarig is, mag twee keer stemmen.": { a: "niet eerlijk", w: ["eerlijk"] },
      "Niemand ziet wat je invult.": { a: "eerlijk", w: ["niet eerlijk"] },
      "Een lege stem telt niet mee.": { a: "eerlijk", w: ["niet eerlijk"] },
      "Alleen de grootste kinderen mogen stemmen.": { a: "niet eerlijk", w: ["eerlijk"] },
      "De kandidaat telt zelf de stemmen.": { a: "niet eerlijk", w: ["eerlijk"] },
      "Alle kandidaten mogen evenveel vertellen.": { a: "eerlijk", w: ["niet eerlijk"] },
      "Ieder kind heeft één stem.": { a: "eerlijk", w: ["niet eerlijk"] },
      "Twee kinderen tellen samen.": { a: "eerlijk", w: ["niet eerlijk"] },
      "Je stem wordt voorgelezen met je naam.": { a: "niet eerlijk", w: ["eerlijk"] },
      "Je geeft snoep in ruil voor een stem.": { a: "niet eerlijk", w: ["eerlijk"] }
    },
    "cell|Tel de streepjes en schrijf het getal op. Een blokje is vijf.": {
      "Fadi – stemmen": { a: "9" },
      "Loes – stemmen": { a: "7" },
      "Sven – stemmen": { a: "5" },
      "Aïcha – stemmen": { a: "4" },
      "Sanne – stemmen": { a: "6" },
      "Kars – stemmen": { a: "8" },
      "Djalil – stemmen": { a: "5" },
      "Emma – stemmen": { a: "7" },
      "Bram – stemmen": { a: "5" },
      "Yara – stemmen": { a: "9" },
      "Tess – stemmen": { a: "6" },
      "Omar – stemmen": { a: "8" },
      "Roos – stemmen": { a: "9" },
      "Ilias – stemmen": { a: "6" },
      "Mats – stemmen": { a: "7" },
      "Julie – stemmen": { a: "4" },
      "Daan – stemmen": { a: "4" },
      "Meral – stemmen": { a: "8" },
      "Lou – stemmen": { a: "7" },
      "Finn – stemmen": { a: "5" }
    },
    "fill|Lees de grafiek.": {
      "Hoeveel stemmen meer kreeg Fadi dan Aïcha?": { a: "5" },
      "Hoeveel stemmen meer kreeg Kars dan Djalil?": { a: "3" },
      "Hoeveel stemmen meer kreeg Yara dan Bram?": { a: "4" },
      "Hoeveel stemmen meer kreeg Roos dan Julie?": { a: "5" },
      "Hoeveel stemmen meer kreeg Meral dan Daan?": { a: "4" }
    },
  },
  "G3-898": {
    "match|Wat doet deze vrijwilliger? Trek een lijn.": {
      "de trainer": { a: "helpt op woensdag de kinderen op het veld" },
      "de natuurgids": { a: "wijst wandelaars planten en dieren" },
      "de voorlezer": { a: "leest kleuters een verhaal voor" },
      "iemand van de voedselbank": { a: "pakt tassen met eten in" },
      "een lid van de ouderraad": { a: "helpt bij het sinterklaasfeest op school" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Leden van een club betalen contributie.": { a: "waar", w: ["niet waar"] },
      "Een club heeft een eigen gebouw nodig om te bestaan.": { a: "niet waar", w: ["waar"] },
      "Bij veel wedstrijden zijn vrijwilligers nodig.": { a: "waar", w: ["niet waar"] },
      "Een vrijwilliger werkt zonder loon.": { a: "waar", w: ["niet waar"] },
      "Ook kinderen kunnen iets voor een ander doen.": { a: "waar", w: ["niet waar"] },
      "Elke vereniging heeft een bestuur.": { a: "waar", w: ["niet waar"] },
      "De burgemeester kiest het bestuur van een club.": { a: "niet waar", w: ["waar"] },
      "Vrijwilligerswerk is bedoeld voor mensen die oud zijn.": { a: "niet waar", w: ["waar"] },
      "Een vrijwilliger krijgt loon van de club.": { a: "niet waar", w: ["waar"] },
      "Om lid te worden van een club ben je minstens achttien.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Waar gaat de contributie van een club naartoe?": {
      "": { a: "naar ballen, een zaal en hesjes", w: ["naar de gemeente, als een soort belasting","naar de winkels in de buurt"] }
    },
    "ask|Waarom geven mensen gratis hun tijd?": {
      "": { a: "Ze willen iets betekenen voor een ander.", w: ["Ze krijgen er meer loon voor dan bij gewoon werk.","Ze moeten het van de gemeente."] }
    },
    "ask|Eén vrijwilliger doet alles alleen en wordt moe. Wat helpt?": {
      "": { a: "het werk over meer mensen verdelen", w: ["hem vaker een bos bloemen geven","volgend jaar pas verder praten"] }
    },
  },
  "G3-626": {
    "sort|Zo ging het bij de meeste mensen. Rond 1900 of nu? Kruis aan.": {
      "wassen in een tobbe #tvattbalja": { a: "toen", w: ["nu"] },
      "melk in de koelkast #kyl": { a: "nu", w: ["toen"] },
      "een elektrische lamp #taklampa": { a: "nu", w: ["toen"] },
      "schrijven op een lei #nl1-oy1-ardoise": { a: "toen", w: ["nu"] },
      "een digibord in de klas #nl1-oy1-tni": { a: "nu", w: ["toen"] },
      "licht van een petroleumlamp #fotogen": { a: "toen", w: ["nu"] },
      "een wc buiten in een hokje #utedass": { a: "toen", w: ["nu"] },
      "water halen met een emmer #vattenhink": { a: "toen", w: ["nu"] },
      "water uit de kraan #kran": { a: "nu", w: ["toen"] },
      "wassen in een wasmachine #tvattmaskin": { a: "nu", w: ["toen"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een brief was toen heel gewoon.": { a: "waar", w: ["niet waar"] },
      "Toen was er meer plastic afval dan nu.": { a: "niet waar", w: ["waar"] },
      "De meeste gezinnen waren rijk.": { a: "niet waar", w: ["waar"] },
      "Kinderen hadden vaak een eigen slaapkamer.": { a: "niet waar", w: ["waar"] },
      "Mensen belden met een smartphone.": { a: "niet waar", w: ["waar"] },
      "Wassen kostte een hele dag.": { a: "waar", w: ["niet waar"] },
      "Veel gezinnen haalden water bij een pomp.": { a: "waar", w: ["niet waar"] },
      "Rond 1900 reden er weinig auto’s.": { a: "waar", w: ["niet waar"] },
      "Kinderen speelden toen ook met knikkers.": { a: "waar", w: ["niet waar"] },
      "Rond 1900 keken mensen ’s avonds televisie.": { a: "niet waar", w: ["waar"] },
      "Mensen van toen waren minder slim, want ze hadden geen computer.": { a: "niet waar", w: ["waar"] },
      "Nieuws reisde langzamer, want de meeste huizen hadden geen telefoon.": { a: "waar", w: ["niet waar"] },
      "Kinderen hielpen vaak mee in huis, want er was veel werk met de hand.": { a: "waar", w: ["niet waar"] },
      "De was kostte een hele dag, omdat alles met de hand ging.": { a: "waar", w: ["niet waar"] },
      "Rond 1900 bleef eten korter goed, want bijna niemand had een koelkast.": { a: "waar", w: ["niet waar"] },
      "Rond 1900 was alles zwart-wit, want dat zie je op de foto’s.": { a: "niet waar", w: ["waar"] },
      "Rond 1900 ging men ’s avonds vroeg naar bed, want de lamp kwam pas later.": { a: "niet waar", w: ["waar"] },
      "Rond 1900 droegen veel mensen klompen, want schoenen kwamen pas later.": { a: "niet waar", w: ["waar"] },
      "Rond 1900 ruilden mensen hun spullen, want geld kwam pas later.": { a: "niet waar", w: ["waar"] },
      "Sommige dingen zijn nu slechter: er rijdt meer verkeer langs het huis.": { a: "waar", w: ["niet waar"] }
    },
    "match|Wat gebruiken we nu? Trek een lijn.": {
      "de olielamp #fotogen": { a: "de elektrische lamp" },
      "het hokje buiten #utedass": { a: "de wc met spoeling" },
      "de tobbe #tvattbalja": { a: "de wasmachine" },
      "de emmer #vattenhink": { a: "de kraan" },
      "de kelder #jordkallare": { a: "de koelkast" }
    },
    "ask|Waarom gingen veel mensen vroeg naar bed?": {
      "": { a: "Licht was duur en zwak.", w: ["Er waren nog geen klokken.","Je mocht ’s avonds niet lezen."] }
    },
    "ask|Waarom was er rond 1900 minder afval?": {
      "": { a: "Mensen maakten en repareerden veel zelf.", w: ["Er kwam elke dag een vuilniswagen.","Er waren nog geen winkels."] }
    },
    "letters|Wasdag in 1900. Nummer van 1 tot 5.": {
      "De was ophangen aan de lijn.": { a: "5" },
      "De was uitspoelen in schoon water.": { a: "3" },
      "Water halen en warm maken op de kachel.": { a: "1" },
      "Het water eruit wringen.": { a: "4" },
      "De kleren weken en schrobben met zeep.": { a: "2" }
    },
  },
  "G3-867": {
    "match|Wat betekent het eerste cijfer? Trek een lijn.": {
      "0": { a: "Biologisch: de kip kan naar buiten en krijgt biologisch voer." },
      "1": { a: "Vrije uitloop: de kip kan overdag naar buiten." },
      "2": { a: "Scharrel: de kip loopt los in een stal." },
      "3": { a: "Kooi: de kip leeft met een groep in een kooi." }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een kip houdt van een stofbad.": { a: "waar", w: ["niet waar"] },
      "In een scharrelstal kan een kip zand en strooisel krabben.": { a: "waar", w: ["niet waar"] },
      "De code staat er zodat het ei beter smaakt.": { a: "niet waar", w: ["waar"] },
      "Aan de code zie je hoeveel dagen het ei oud is.": { a: "niet waar", w: ["waar"] },
      "Cijfer 3 betekent dat de kip in de wei loopt.": { a: "niet waar", w: ["waar"] },
      "Een kip heeft een haan nodig om een ei te leggen.": { a: "niet waar", w: ["waar"] },
      "Een bruin ei is biologisch.": { a: "niet waar", w: ["waar"] },
      "Een kip met vrije uitloop kan naar buiten.": { a: "waar", w: ["niet waar"] },
      "Aan het eerste cijfer zie je hoe de kip leeft.": { a: "waar", w: ["niet waar"] },
      "Aan het eerste cijfer van de code zie je hoe de kip leefde.": { a: "waar", w: ["niet waar"] }
    },
    "cell|Lees de code op het ei.": {
      "2-NL-40318-02 – hoe leeft de kip?": { a: "scharrel" },
      "2-NL-40318-02 – land": { a: "Nederland" },
      "2-DE-03519-01 – hoe leeft de kip?": { a: "scharrel" },
      "2-DE-03519-01 – land": { a: "Duitsland" },
      "1-BE-30427-01 – hoe leeft de kip?": { a: "vrije uitloop" },
      "1-BE-30427-01 – land": { a: "België" },
      "0-DE-06124-02 – hoe leeft de kip?": { a: "biologisch" },
      "0-DE-06124-02 – land": { a: "Duitsland" },
      "1-NL-42650-03 – hoe leeft de kip?": { a: "vrije uitloop" },
      "1-NL-42650-03 – land": { a: "Nederland" },
      "0-NL-41237-01 – hoe leeft de kip?": { a: "biologisch" },
      "0-NL-41237-01 – land": { a: "Nederland" }
    },
    "ask|Op een ei staat 2-DE. Wat weet je?": {
      "": { a: "Het is een scharrelei uit Duitsland.", w: ["Het is een ei van twee dagen oud.","Het is een biologisch ei."] }
    },
    "ask|Waar vind je de code?": {
      "": { a: "op het ei zelf", w: ["in het ei","op de poot van de kip"] }
    },
    "ask|Waarom scharrelt een kip met haar poten in de grond?": {
      "": { a: "Ze zoekt eten.", w: ["Ze zoekt een plek om te slapen.","Ze heeft het koud."] }
    },
  },
  "G3-239": {
    "match|Wat is de reden? Trek een lijn.": {
      "Marco krijgt een baan bij een bedrijf in Eindhoven.": { a: "werk" },
      "Oma wil dicht bij haar kleinkinderen wonen.": { a: "familie" },
      "Lena wil dokter worden in Leuven.": { a: "studie" },
      "Joost trouwt met een vrouw uit Noorwegen.": { a: "liefde" },
      "In het land van Samir is oorlog.": { a: "veiligheid" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Wie vlucht, heeft dat lang van tevoren gepland.": { a: "niet waar", w: ["waar"] },
      "Wie naar Nederland verhuist, is vanaf de eerste dag Nederlander.": { a: "niet waar", w: ["waar"] },
      "Ook mensen uit Nederland verhuizen naar het buitenland.": { a: "waar", w: ["niet waar"] },
      "Een nieuwe taal leren kost iedereen tijd.": { a: "waar", w: ["niet waar"] },
      "Mensen verhuizen pas naar andere landen sinds er vliegtuigen zijn.": { a: "niet waar", w: ["waar"] },
      "Wie verhuist, vergeet zijn oude taal in een week.": { a: "niet waar", w: ["waar"] },
      "Vluchten doe je omdat het thuis gevaarlijk is.": { a: "waar", w: ["niet waar"] },
      "Een vluchteling is op vakantie.": { a: "niet waar", w: ["waar"] },
      "Je kunt je op twee plekken thuis voelen.": { a: "waar", w: ["niet waar"] },
      "Al eeuwen verhuizen mensen naar andere landen.": { a: "waar", w: ["niet waar"] }
    },
    "cell|Waarom verhuizen ze? Kies: werk, studie, liefde, familie, veiligheid.": {
      "Ana – reden": { a: "werk" },
      "Bilal – reden": { a: "veiligheid" },
      "Emma – reden": { a: "studie" },
      "Tom – reden": { a: "liefde" },
      "Kasia – reden": { a: "werk" },
      "Hanna – reden": { a: "veiligheid" },
      "Ravi – reden": { a: "familie" },
      "Bart – reden": { a: "studie" },
      "Yusuf – reden": { a: "werk" },
      "Mirjam – reden": { a: "liefde" },
      "Daria – reden": { a: "veiligheid" },
      "Opa Wim – reden": { a: "familie" },
      "Sofia – reden": { a: "studie" },
      "Pieter – reden": { a: "werk" },
      "Farid – reden": { a: "veiligheid" },
      "Ilse – reden": { a: "liefde" },
      "Chen – reden": { a: "werk" },
      "Amal – reden": { a: "veiligheid" },
      "Noor – reden": { a: "familie" },
      "Jip – reden": { a: "studie" }
    },
    "ask|Wat is een vluchteling?": {
      "": { a: "iemand die weg moet omdat het thuis gevaarlijk is", w: ["iemand die een half jaar voor zijn plezier de wereld rondreist","iemand die elk jaar verhuist"] }
    },
    "ask|Waarom gaan nieuwe kinderen soms eerst naar een taalklas?": {
      "": { a: "Daar leren ze de taal van de lessen.", w: ["Daar hoeven ze nog geen sommen te maken.","Daar mogen ze hun eigen taal vergeten."] }
    },
    "ask|Een nieuw kind in de klas verstaat je nog niet. Wat helpt?": {
      "": { a: "langzaam praten en iets aanwijzen", w: ["steeds harder praten","wachten tot het vanzelf gaat"] }
    },
    "ask|Waarom spreken veel kinderen thuis een andere taal dan op school?": {
      "": { a: "Hun familie gebruikt die taal al lang.", w: ["Ze kennen nog maar één taal.","Op school leren ze die taal."] }
    },
    "ask|Ayla’s opa kwam voor werk naar Nederland en bleef. Waardoor blijven mensen vaak?": {
      "": { a: "Ze hebben hier een leven opgebouwd.", w: ["Ze mogen niet meer terugreizen.","Ze kunnen hun oude huis niet vinden."] }
    },
    "ask|Twee mensen verhuizen: de één kiest een baan, de ander vlucht. Wat is het verschil?": {
      "": { a: "De één kiest zelf, de ander moet weg.", w: ["De één neemt de trein en de ander een vliegtuig.","De één komt van ver en de ander van dichtbij."] }
    },
    "ask|Iemand zegt: “Mensen verhuizen pas sinds er vliegtuigen zijn.” Wat klopt?": {
      "": { a: "Mensen verhuisden al duizenden jaren.", w: ["Dat is waar, want lopen duurt te lang.","Dat is waar, want vroeger was er geen reden."] }
    },
  },
  "G3-241": {
    "sort|Feit of mening? Kruis aan.": {
      "Dat is de mooiste brug van het land.": { a: "mening", w: ["feit"] },
      "Iedereen zou een hond moeten hebben.": { a: "mening", w: ["feit"] },
      "Het zwembad gaat om negen uur open.": { a: "feit", w: ["mening"] },
      "Het was een saaie middag.": { a: "mening", w: ["feit"] },
      "Voetbal is leuker dan tennis.": { a: "mening", w: ["feit"] },
      "Het regende dinsdag in Zwolle.": { a: "feit", w: ["mening"] },
      "Er deden twintig kinderen mee.": { a: "feit", w: ["mening"] },
      "De brug is 80 meter lang.": { a: "feit", w: ["mening"] }
    },
    "ask|Een journalist hoort iets spannends. Wat doet hij eerst?": {
      "": { a: "controleren of het waar is", w: ["het meteen op de voorpagina zetten","het spannender maken"] }
    },
    "ask|Welke kop past bij een nieuwsbericht?": {
      "": { a: "School plant zestig bomen", w: ["Er was eens een heel oude boom","Koop nu een boom!"] }
    },
    "ask|Waar staat het belangrijkste in een nieuwsbericht?": {
      "": { a: "helemaal aan het begin", w: ["helemaal onderaan","op de achterkant"] }
    },
  },
  "G3-067": {
    "letters|Hoe komt water in je glas? Nummer van 1 tot 5.": {
      "Door leidingen stroomt het naar je kraan.": { a: "5" },
      "Het water stroomt door een filter van zand.": { a: "3" },
      "Een laborant test of het water veilig is.": { a: "4" },
      "Een pomp haalt het grondwater omhoog.": { a: "2" },
      "Regen zakt in de grond.": { a: "1" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een drinkwaterleiding ligt op het dak.": { a: "niet waar", w: ["waar"] },
      "Onder de grond zit ook water.": { a: "waar", w: ["niet waar"] },
      "Kraanwater komt rechtstreeks uit de sloot.": { a: "niet waar", w: ["waar"] },
      "Een deel van ons drinkwater komt uit de Maas.": { a: "waar", w: ["niet waar"] },
      "Grondwater kun je zo uit de grond drinken.": { a: "niet waar", w: ["waar"] },
      "Al ons drinkwater is gemaakt van zeewater.": { a: "niet waar", w: ["waar"] },
      "Drinkwater wordt heel vaak getest.": { a: "waar", w: ["niet waar"] },
      "Vuil water uit de wc gaat meteen terug naar de kraan.": { a: "niet waar", w: ["waar"] },
      "Je kunt in Nederland veilig water uit de kraan drinken.": { a: "waar", w: ["niet waar"] },
      "Zand houdt vuil tegen dat in het water zit.": { a: "waar", w: ["niet waar"] }
    },
    "letters|Van regen tot kraan. Nummer van 1 tot 5.": {
      "Door leidingen stroomt het naar je kraan.": { a: "5" },
      "Een pomp haalt het grondwater omhoog.": { a: "2" },
      "Het water stroomt door een filter van zand.": { a: "3" },
      "Regen zakt in de grond.": { a: "1" },
      "Een laborant test of het water veilig is.": { a: "4" }
    },
    "cell|Reken uit. Onder de douche stroomt 8 liter per minuut.": {
      "Je doucht 5 minuten. Hoeveel liter is dat? – antwoord": { a: "40 liter" },
      "Je doucht maar 3 minuten. Hoeveel liter is dat? – antwoord": { a: "24 liter" },
      "Je doucht 6 minuten. Hoeveel liter is dat? – antwoord": { a: "48 liter" },
      "Je doucht maar 4 minuten. Hoeveel liter is dat? – antwoord": { a: "32 liter" },
      "Je doucht 8 minuten. Hoeveel liter is dat? – antwoord": { a: "64 liter" },
      "Je doucht maar 6 minuten. Hoeveel liter is dat? – antwoord": { a: "48 liter" },
      "Je doucht 10 minuten. Hoeveel liter is dat? – antwoord": { a: "80 liter" },
      "Je doucht maar 8 minuten. Hoeveel liter is dat? – antwoord": { a: "64 liter" },
      "Je doucht 4 minuten. Hoeveel liter is dat? – antwoord": { a: "32 liter" },
      "Je doucht maar 2 minuten. Hoeveel liter is dat? – antwoord": { a: "16 liter" }
    },
    "fill|Lees de grafiek.": {
      "Hoeveel liter komt er meer uit de grond dan uit rivieren en meren?": { a: "21 liter" }
    },
    "sort|Wie doet dit? Kruis aan.": {
      "het peil in de sloten regelen": { a: "waterschap", w: ["drinkwaterbedrijf"] },
      "rivierwater heel goed schoonmaken": { a: "drinkwaterbedrijf", w: ["waterschap"] },
      "grondwater oppompen": { a: "drinkwaterbedrijf", w: ["waterschap"] },
      "gemalen laten pompen": { a: "waterschap", w: ["drinkwaterbedrijf"] },
      "testen of kraanwater veilig is": { a: "drinkwaterbedrijf", w: ["waterschap"] },
      "vuil water uit het riool zuiveren": { a: "waterschap", w: ["drinkwaterbedrijf"] },
      "water door leidingen naar huizen pompen": { a: "drinkwaterbedrijf", w: ["waterschap"] },
      "dijken controleren": { a: "waterschap", w: ["drinkwaterbedrijf"] }
    },
  },
  "G3-071": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Limburg ligt aan de Noordzee.": { a: "niet waar", w: ["waar"] },
      "Groningen grenst aan Duitsland.": { a: "waar", w: ["niet waar"] },
      "Utrecht ligt midden in het land.": { a: "waar", w: ["niet waar"] },
      "Flevoland is de jongste provincie.": { a: "waar", w: ["niet waar"] },
      "Holland is de naam van alle provincies samen.": { a: "niet waar", w: ["waar"] },
      "Nederland heeft meer provincies dan gemeenten.": { a: "niet waar", w: ["waar"] },
      "Zeeland grenst aan België.": { a: "waar", w: ["niet waar"] },
      "Nederland heeft twaalf provincies.": { a: "waar", w: ["niet waar"] },
      "Drenthe ligt naast Zeeland.": { a: "niet waar", w: ["waar"] },
      "Gelderland is de kleinste provincie.": { a: "niet waar", w: ["waar"] }
    },
    "fill|Schrijf de provincie op.": {
      "Welke provincie ligt tussen Zeeland en Limburg?": { a: "Noord-Brabant" },
      "In welke provincie ligt de stad Rotterdam?": { a: "Zuid-Holland" },
      "Welke provincie ligt helemaal in het noordoosten?": { a: "Groningen" },
      "Welke provincie ligt aan zee en grenst aan Zeeland en Utrecht?": { a: "Zuid-Holland" },
      "Welke provincie bestaat voor een groot deel uit nieuw land?": { a: "Flevoland" },
      "Welke provincie ligt helemaal in het zuidoosten?": { a: "Limburg" },
      "Welke provincie ligt onder Groningen en naast Friesland?": { a: "Drenthe" }
    },
  },
  "G3-075": {
    "tf|Lees de tekst. Waar of niet waar?": {
      "Het was die nacht windstil.": { a: "niet waar", w: ["waar"] },
      "De storm en het springtij kwamen samen.": { a: "waar", w: ["niet waar"] },
      "De hulp kwam pas een maand later.": { a: "niet waar", w: ["waar"] },
      "Een deel van Zeeland stond onder water.": { a: "waar", w: ["niet waar"] },
      "Het gebeurde in de winter.": { a: "waar", w: ["niet waar"] },
      "De Deltawerken maken het land veiliger.": { a: "waar", w: ["niet waar"] },
      "Mensen uit het hele land hielpen.": { a: "waar", w: ["niet waar"] },
      "Het water kwam door een dag hete zon.": { a: "niet waar", w: ["waar"] },
      "De ramp was vooral in Limburg.": { a: "niet waar", w: ["waar"] },
      "De Deltawerken waren al klaar in 1953.": { a: "niet waar", w: ["waar"] }
    },
    "letters|Wat gebeurde er na elkaar? Nummer van 1 tot 4.": {
      "Een zware storm duwt het zeewater omhoog.": { a: "1" },
      "Mensen helpen elkaar met boten en dekens.": { a: "3" },
      "Nederland bouwt de Deltawerken.": { a: "4" },
      "Dijken breken door.": { a: "2" }
    },
    "letters|Wat gebeurde er na elkaar? Nummer van 1 tot 5.": {
      "De Oosterscheldekering gaat open in 1986.": { a: "5" },
      "Mensen helpen elkaar met boten en dekens.": { a: "3" },
      "Nederland bouwt de Deltawerken.": { a: "4" },
      "Dijken breken door.": { a: "2" },
      "Een zware storm duwt het zeewater omhoog.": { a: "1" }
    },
    "ask|Lees en denk na. Kruis aan.": {
      "Waarom is de Oosterscheldekering meestal open?": { a: "De dieren hebben zout water nodig.", w: ["Anders kunnen de auto’s er niet overheen.","Anders wordt het water in zee te hoog."] },
      "Waarom kwam het water zo hoog?": { a: "Storm en springtij kwamen samen.", w: ["Er viel die nacht heel veel regen op de dijken.","De rivieren stroomden terug."] },
      "Wat zijn de Deltawerken?": { a: "dammen, dijken en keringen tegen hoog water", w: ["boten voor de visserij","molens die meel maken"] }
    },
  },
  "G3-079": {
    "sort|Is dit toen of nu in Nederland? Kruis aan.": {
      "Een kind van negen mag niet in een fabriek werken.": { a: "nu", w: ["toen"] },
      "Een kind van negen werkt de hele dag in een fabriek.": { a: "toen", w: ["nu"] },
      "Een kind heeft vakantie en vrije middagen.": { a: "nu", w: ["toen"] },
      "Een kind kan niet lezen omdat het moet werken.": { a: "toen", w: ["nu"] },
      "De machines draaien op stoom.": { a: "toen", w: ["nu"] },
      "Er is een controleur die let op kinderarbeid.": { a: "nu", w: ["toen"] },
      "Het geld van het kind is nodig voor eten.": { a: "toen", w: ["nu"] },
      "Elk kind gaat naar school.": { a: "nu", w: ["toen"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Elk kind heeft nu recht op onderwijs.": { a: "waar", w: ["niet waar"] },
      "Kinderen verdienden in de fabriek evenveel als hun vader.": { a: "niet waar", w: ["waar"] },
      "Door de leerplicht gingen veel meer kinderen naar school.": { a: "waar", w: ["niet waar"] },
      "Trijntje had ’s middags vrij.": { a: "niet waar", w: ["waar"] },
      "Samuel van Houten bedacht de wet van 1874.": { a: "waar", w: ["niet waar"] },
      "Arme gezinnen hadden het geld van hun kinderen hard nodig.": { a: "waar", w: ["niet waar"] },
      "Na 1874 zaten meteen alle kinderen op school.": { a: "niet waar", w: ["waar"] },
      "Na 1874 werkten sommige kinderen stiekem door.": { a: "waar", w: ["niet waar"] },
      "Nu mag een kind van acht in een fabriek werken.": { a: "niet waar", w: ["waar"] },
      "De leerplicht is er al sinds de middeleeuwen.": { a: "niet waar", w: ["waar"] }
    },
    "letters|Wat gebeurde er na elkaar? Nummer van 1 tot 4.": {
      "Kinderen onder de twaalf mogen niet meer in een fabriek werken.": { a: "2" },
      "Veel kinderen werken in fabrieken.": { a: "1" },
      "Kinderen van zes tot twaalf jaar moeten naar school.": { a: "3" },
      "Kinderen gaan tot hun zestiende of langer naar school.": { a: "4" }
    },
  },
  "G3-714": {
    "sort|Waar hoort het dier het meest thuis? Kruis aan.": {
      "de grote bonte specht": { a: "bos", w: ["weiland","vijver"] },
      "de grutto": { a: "weiland", w: ["bos","vijver"] },
      "de eekhoorn": { a: "bos", w: ["weiland","vijver"] },
      "de kievit": { a: "weiland", w: ["bos","vijver"] },
      "het schrijvertje": { a: "vijver", w: ["bos","weiland"] },
      "de karper": { a: "vijver", w: ["bos","weiland"] },
      "de haas": { a: "weiland", w: ["bos","vijver"] },
      "de veldleeuwerik": { a: "weiland", w: ["bos","vijver"] },
      "de boomklever": { a: "bos", w: ["weiland","vijver"] },
      "de watersalamander": { a: "vijver", w: ["bos","weiland"] },
      "de stekelbaars": { a: "vijver", w: ["bos","weiland"] },
      "het edelhert": { a: "bos", w: ["weiland","vijver"] }
    },
    "match|Welke planten groeien er? Trek een lijn.": {
      "het bos": { a: "beuk en bosanemoon" },
      "het weiland": { a: "gras, klaver en boterbloem" },
      "de vijver": { a: "waterlelie en lisdodde" }
    },
    "cell|Vergelijk de plekken. Kies: veel of weinig.": {
      "zon op de grond – bos": { a: "weinig" },
      "zon op de grond – weiland": { a: "veel" },
      "bomen – bos": { a: "veel" },
      "bomen – weiland": { a: "weinig" },
      "bomen – vijver": { a: "weinig" },
      "water – weiland": { a: "weinig" },
      "water – vijver": { a: "veel" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Waterlelies groeien tussen het gras van het weiland.": { a: "niet waar", w: ["waar"] },
      "In een vijver leven dieren met kieuwen.": { a: "waar", w: ["niet waar"] },
      "Een vijver is te klein voor insecten.": { a: "niet waar", w: ["waar"] },
      "Een haas bouwt zijn nest in een boom.": { a: "niet waar", w: ["waar"] },
      "Een karper kan ook in het bos leven.": { a: "niet waar", w: ["waar"] },
      "In het bos vallen in de herfst veel bladeren.": { a: "waar", w: ["niet waar"] },
      "In het bos is het in de zomer koeler dan in het weiland.": { a: "waar", w: ["niet waar"] },
      "Een weiland wordt gemaaid of begraasd.": { a: "waar", w: ["niet waar"] },
      "In een bos waait het harder dan in een open weiland.": { a: "niet waar", w: ["waar"] },
      "Een specht heeft bomen nodig.": { a: "waar", w: ["niet waar"] }
    },
    "ask|Een kikker wil eitjes leggen. Welke plek kiest hij?": {
      "": { a: "de vijver", w: ["het bos","het weiland"] }
    },
    "ask|Waar vindt een koe het meeste te eten?": {
      "": { a: "in het weiland", w: ["in het donkere bos","in de vijver"] }
    },
    "ask|Een boer maait. Welk leefgebied verandert er meteen?": {
      "": { a: "het weiland", w: ["het bos","de vijver"] }
    },
    "ask|Waar zoekt een specht naar kevers?": {
      "": { a: "in dood hout", w: ["in het lange gras","in het ondiepe water"] }
    },
    "ask|Welke plek verandert het meest als het wekenlang niet regent?": {
      "": { a: "een ondiepe vijver", w: ["een oud bos","een zandpad"] }
    },
  },
  "G3-929": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Riet is een laag plantje tot aan je knie.": { a: "niet waar", w: ["waar"] },
      "Riet staat met zijn voeten in natte grond.": { a: "waar", w: ["niet waar"] },
      "Waterpest groeit boven op de dijk.": { a: "niet waar", w: ["waar"] },
      "Kroos zit met lange wortels vast in de bodem.": { a: "niet waar", w: ["waar"] },
      "Tussen het riet bouwen vogels hun nest.": { a: "waar", w: ["niet waar"] },
      "De waterlelie drijft los rond, zonder wortels.": { a: "niet waar", w: ["waar"] },
      "De lisdodde groeit het best op droog zand.": { a: "niet waar", w: ["waar"] },
      "Planten in de sloot geven zuurstof aan het water.": { a: "waar", w: ["niet waar"] },
      "Kroos is een heel klein plantje.": { a: "waar", w: ["niet waar"] },
      "Een kikker schuilt graag tussen de waterplanten.": { a: "waar", w: ["niet waar"] }
    },
    "sort|Waar zie je het blad van de plant? Kruis aan.": {
      "waterpest": { a: "onder water", w: ["aan de kant","op het water"] },
      "hoornblad": { a: "onder water", w: ["aan de kant","op het water"] },
      "waterlelie": { a: "op het water", w: ["aan de kant","onder water"] },
      "gele lis": { a: "aan de kant", w: ["op het water","onder water"] },
      "gele plomp": { a: "op het water", w: ["aan de kant","onder water"] },
      "dotterbloem": { a: "aan de kant", w: ["op het water","onder water"] },
      "riet": { a: "aan de kant", w: ["op het water","onder water"] },
      "lisdodde": { a: "aan de kant", w: ["op het water","onder water"] },
      "kroos": { a: "op het water", w: ["aan de kant","onder water"] }
    },
    "ask|Lees de tekst en de tabel. Kruis aan.": {
      "Wat is er in sloot B anders dan in sloot A?": { a: "Er drijft een dikke laag kroos.", w: ["Er zwemmen veel meer vissen.","Het water is er dieper dan in A."] },
      "Waarom groeit er onder het kroos bijna niets?": { a: "Er komt te weinig licht bij de bodem.", w: ["Het water is er te warm.","De vissen eten er alle planten op."] },
      "In welke sloot kunnen de meeste vissen leven?": { a: "in sloot A", w: ["in sloot B","in allebei evenveel"] }
    },
  },
  "G3-863": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Een kleine magneet kan sterker zijn dan een grote.": { a: "waar", w: ["niet waar"] },
      "De grootste magneet is ook de sterkste.": { a: "niet waar", w: ["waar"] },
      "Eén keer snel meten is genoeg.": { a: "niet waar", w: ["waar"] },
      "Als je drie keer meet, weet je het zekerder.": { a: "waar", w: ["niet waar"] },
      "Dicht bij de magneet is de kracht het grootst.": { a: "waar", w: ["niet waar"] },
      "Een magneet kan een paperclip in een glas water aantrekken.": { a: "waar", w: ["niet waar"] },
      "Elke magneet werkt ook door een vel papier heen.": { a: "waar", w: ["niet waar"] },
      "Hoe verder weg, hoe harder de magneet trekt.": { a: "niet waar", w: ["waar"] },
      "Een magneet trekt een houten lepel aan.": { a: "niet waar", w: ["waar"] },
      "Een magneet kan pas trekken als hij de paperclip raakt.": { a: "niet waar", w: ["waar"] }
    },
    "cell|Vergelijk de magneten.": {
      "Hoeveel centimeter verschil is er tussen B en C? – antwoord": { a: "3 cm" },
      "Hoeveel centimeter verschil is er tussen A en B? – antwoord": { a: "3 cm" },
      "Hoeveel centimeter verschil is er tussen C en A? – antwoord": { a: "4 cm" }
    },
    "ask|Lees de grafiek. Kruis aan.": {
      "Wat gebeurt er als er meer karton tussen zit?": { a: "De magneet tilt minder paperclips op.", w: ["De magneet tilt er meer op.","Het aantal blijft precies gelijk."] },
      "Wat is er in elke meting hetzelfde?": { a: "de magneet", w: ["het aantal stukken karton","het aantal paperclips"] },
      "Je legt er nog twee stukken karton bij. Wat verwacht je?": { a: "bijna geen paperclips meer", w: ["evenveel paperclips als eerst","twee keer zoveel paperclips"] }
    },
  },
  "G3-725": {
    "match|Waarmee maken we hier stroom? Trek een lijn.": {
      "#wasserkraftwerk": { a: "Water stroomt met kracht naar beneden." },
      "#erdgas": { a: "Gas uit de grond wordt verbrand." },
      "#windrad": { a: "De wind laat de wieken draaien." },
      "#solaranlage": { a: "Zonlicht valt op panelen op het dak." }
    },
    "sort|Kost het energie of bespaar je? Kruis aan.": {
      "de koelkastdeur open laten staan": { a: "verspilt", w: ["bespaart"] },
      "met de fiets gaan in plaats van met de auto": { a: "bespaart", w: ["verspilt"] },
      "kort douchen": { a: "bespaart", w: ["verspilt"] },
      "een halfvolle wasmachine aanzetten": { a: "verspilt", w: ["bespaart"] },
      "de was buiten laten drogen": { a: "bespaart", w: ["verspilt"] },
      "een dikke trui aandoen en de kachel lager": { a: "bespaart", w: ["verspilt"] },
      "het licht uitdoen als je weggaat": { a: "bespaart", w: ["verspilt"] },
      "de ramen open bij een warme verwarming": { a: "verspilt", w: ["bespaart"] },
      "de tv aanlaten als niemand kijkt": { a: "verspilt", w: ["bespaart"] },
      "elke dag een heel vol bad nemen": { a: "verspilt", w: ["bespaart"] }
    },
    "sort|Raakt deze bron op? Kruis aan.": {
      "aardgas": { a: "raakt op", w: ["raakt niet op"] },
      "steenkool": { a: "raakt op", w: ["raakt niet op"] },
      "aardolie": { a: "raakt op", w: ["raakt niet op"] },
      "zonlicht": { a: "raakt niet op", w: ["raakt op"] },
      "stromend water": { a: "raakt niet op", w: ["raakt op"] },
      "wind": { a: "raakt niet op", w: ["raakt op"] },
      "warmte uit de bodem": { a: "raakt niet op", w: ["raakt op"] }
    },
    "sort|Bespaar je hiermee energie of verspil je het?": {
      "kort douchen": { a: "besparen", w: ["verspillen"] },
      "de ramen open bij een warme verwarming": { a: "verspillen", w: ["besparen"] },
      "een dikke trui aandoen en de kachel lager": { a: "besparen", w: ["verspillen"] },
      "het licht uitdoen als je weggaat": { a: "besparen", w: ["verspillen"] },
      "de was buiten laten drogen": { a: "besparen", w: ["verspillen"] },
      "de tv aanlaten als niemand kijkt": { a: "verspillen", w: ["besparen"] },
      "met de fiets gaan in plaats van met de auto": { a: "besparen", w: ["verspillen"] },
      "de koelkastdeur open laten staan": { a: "verspillen", w: ["besparen"] },
      "elke dag een heel vol bad nemen": { a: "verspillen", w: ["besparen"] },
      "een halfvolle wasmachine aanzetten": { a: "verspillen", w: ["besparen"] }
    },
  },
  "G3-864": {
    "tf|Waar of niet waar? Kruis aan.": {
      "De thermometer hangt in de schaduw.": { a: "waar", w: ["niet waar"] },
      "Met een windvaan meet je hoeveel het regent.": { a: "niet waar", w: ["waar"] },
      "In een staafgrafiek is een hogere staaf een groter getal.": { a: "waar", w: ["niet waar"] },
      "Je meet elke dag op dezelfde tijd.": { a: "waar", w: ["niet waar"] },
      "Je hangt de thermometer in de volle zon.": { a: "niet waar", w: ["waar"] },
      "De windvaan laat zien waar de wind vandaan komt.": { a: "waar", w: ["niet waar"] },
      "Je meet de temperatuur in centimeters.": { a: "niet waar", w: ["waar"] },
      "De ene dag meet je binnen, de andere dag buiten.": { a: "niet waar", w: ["waar"] },
      "De regen vang je op in een regenmeter.": { a: "waar", w: ["niet waar"] },
      "De regenmeter staat onder een dikke boom.": { a: "niet waar", w: ["waar"] }
    },
    "cell|Lees de tabel.": {
      "Hoeveel graden verschil is dat? – antwoord": { a: "8 graden" }
    },
  },
  "G3-865": {
    "sort|Bij welk klimaat hoort de zin? Kruis aan.": {
      "Bomen groeien er dicht op elkaar.": { a: "regenwoud", w: ["woestijn","poolgebied"] },
      "Een cactus of dadelpalm kan er leven.": { a: "woestijn", w: ["regenwoud","poolgebied"] },
      "Het grootste deel van het jaar ligt er sneeuw.": { a: "poolgebied", w: ["woestijn","regenwoud"] },
      "Er groeien alleen mossen en lage planten.": { a: "poolgebied", w: ["woestijn","regenwoud"] },
      "Het regent bijna elke dag.": { a: "regenwoud", w: ["woestijn","poolgebied"] },
      "Overdag heet, ’s nachts koud.": { a: "woestijn", w: ["regenwoud","poolgebied"] },
      "Er valt bijna nooit regen.": { a: "woestijn", w: ["regenwoud","poolgebied"] },
      "Het is het hele jaar warm en vochtig.": { a: "regenwoud", w: ["woestijn","poolgebied"] },
      "In de zomer gaat de zon wekenlang niet onder.": { a: "poolgebied", w: ["woestijn","regenwoud"] }
    },
    "match|Hoe past het dier of de plant bij het klimaat? Trek een lijn.": {
      "de cactus": { a: "bewaart water in zijn dikke stam" },
      "de dromedaris": { a: "kan dagen zonder water lopen" },
      "de orang-oetan": { a: "klimt met lange armen van tak naar tak" },
      "de ijsbeer": { a: "heeft een dikke vetlaag en vacht" }
    },
    "cell|Welk klimaat is het? Kies: woestijn, regenwoud, poolgebied of gematigd.": {
      "Caïro – klimaat": { a: "woestijn" },
      "Manaus – klimaat": { a: "regenwoud" },
      "De Bilt – klimaat": { a: "gematigd" },
      "Longyearbyen – klimaat": { a: "poolgebied" }
    },
    "ask|Lees de tabel. Kruis aan.": {
      "Waar valt de meeste regen?": { a: "in Manaus", w: ["in Caïro","in De Bilt"] },
      "Longyearbyen krijgt weinig neerslag. Waarom is het er toch wit?": { a: "De sneeuw smelt er pas in de zomer.", w: ["Het sneeuwt er elke dag.","De grond is er van wit gesteente."] },
      "Wat is het verschil tussen weer en klimaat?": { a: "Klimaat gaat over het weer van veel jaren.", w: ["Klimaat gaat over één dag.","Klimaat gaat alleen over regen."] },
      "Waar is het gemiddeld het warmst?": { a: "in Manaus", w: ["in Caïro","in De Bilt"] }
    },
    "cell|Reken met de tabel.": {
      "Hoeveel mm regen valt er in Manaus meer dan in De Bilt? – antwoord": { a: "1550 mm" },
      "Hoeveel graden is Manaus warmer dan De Bilt? – antwoord": { a: "17 graden" },
      "Hoeveel mm valt er in De Bilt meer dan in Longyearbyen? – antwoord": { a: "650 mm" },
      "Hoeveel mm valt er in De Bilt meer dan in Caïro? – antwoord": { a: "825 mm" },
      "Hoeveel graden is Caïro warmer dan Longyearbyen? – antwoord": { a: "26 graden" }
    },
    "ask|Lars zegt: “Het vriest vandaag in De Bilt, dus ons klimaat is een poolklimaat.” Wat is zijn fout?": {
      "": { a: "Eén dag zegt niets over het klimaat.", w: ["Het vriest in De Bilt in de winter nooit.","In een poolgebied vriest het alleen ’s nachts."] }
    },
    "ask|Waarom groeien er in Manaus zoveel planten?": {
      "": { a: "Het is er warm en het regent er veel.", w: ["Er wonen veel mensen die planten water geven.","De winter duurt er extra lang."] }
    },
  },
  "G3-726": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Door je ooglid kun je gewoon heen kijken.": { a: "niet waar", w: ["waar"] },
      "Wie een bril draagt, krijgt luie ogen.": { a: "niet waar", w: ["waar"] },
      "Van buiten spelen worden je ogen slechter.": { a: "niet waar", w: ["waar"] },
      "Een bril helpt om scherp te zien.": { a: "waar", w: ["niet waar"] },
      "Een kat ziet in de schemering beter dan een mens.": { a: "waar", w: ["niet waar"] },
      "Met één oog dicht zie je de dingen half zo groot.": { a: "niet waar", w: ["waar"] },
      "In fel licht wordt je pupil groter.": { a: "niet waar", w: ["waar"] },
      "Je knippert vaak zonder dat je het merkt.": { a: "waar", w: ["niet waar"] },
      "Om de twintig minuten ver weg kijken is goed voor je ogen.": { a: "waar", w: ["niet waar"] },
      "In het donker wordt je pupil groter.": { a: "waar", w: ["niet waar"] }
    },
    "match|Wat is de taak van dit deel? Trek een lijn.": {
      "de pupil": { a: "licht in je oog laten" },
      "het ooglid": { a: "dichtgaan als er iets op je oog afkomt" },
      "de wimpers": { a: "stof tegenhouden" },
      "de iris": { a: "je oog zijn kleur geven" },
      "tranen": { a: "vuil wegspoelen" }
    },
    "letters|Welke weg volgt het licht? Nummer van 1 tot 4.": {
      "als bericht naar de hersenen": { a: "4" },
      "door de pupil": { a: "1" },
      "op het netvlies": { a: "3" },
      "door de ooglens": { a: "2" }
    },
    "ask|Lees de tekst en denk na. Kruis aan.": {
      "Wat gebeurt er als je uit een donkere bioscoop naar buiten loopt?": { a: "Je pupillen worden kleiner.", w: ["Je pupillen worden groter.","Je iris verandert van kleur."] },
      "Waarom ziet je pupil er zwart uit?": { a: "Het is een gaatje en daarbinnen is het donker.", w: ["Er ligt een zwart velletje overheen.","Daar zit een donkere spier."] },
      "Wat doet de ooglens?": { a: "Ze maakt het beeld scherp.", w: ["Ze houdt stof tegen.","Ze maakt tranen."] },
      "Er zit zand in je oog. Wat is slim?": { a: "knipperen en spoelen met schoon water", w: ["in je oog wrijven tot het zand weg is","je oog de hele dag dichthouden"] }
    },
  },
  "G3-887": {
    "match|Wat doe je bij deze verwonding? Trek een lijn.": {
      "#nl1-oy5-plaiebosse": { a: "iets kouds in een doek erop houden" },
      "#nl1-oy5-plaiegenou": { a: "schoonmaken en een pleister erop" },
      "#nl1-oy5-plaienez": { a: "rustig zitten en de neus dichtknijpen" },
      "#nl1-oy5-plaiemain": { a: "lang koelen onder de kraan" }
    },
    "ask|Kies het goede antwoord. Kruis aan.": {
      "Je hebt een bloedneus. Hoe houd je je hoofd?": { a: "iets naar voren", w: ["ver achterover","schuin op één schouder"] },
      "Hoelang koel je een brandwond met water?": { a: "minstens tien minuten", w: ["tien tellen","tot de pijn een beetje minder is"] },
      "Wat voor water gebruik je bij een brandwond?": { a: "lauw, zacht stromend water", w: ["ijskoud water met ijsblokjes","warm water met zeep"] },
      "Een vriend valt van het klimrek en wordt niet wakker. Er is geen volwassene. Wat doe je?": { a: "Ik bel 112.", w: ["Ik wacht tot hij wakker wordt.","Ik geef hem water te drinken."] },
      "Je vriendin heeft een schaafwond vol zand. Hoe krijg je het zand eruit?": { a: "met schoon water uit de kraan", w: ["met een doekje van het aanrecht","met een borstel"] },
      "Kim houdt haar hoofd achterover bij een bloedneus. Wat is daar niet goed aan?": { a: "Het bloed loopt dan in haar keel.", w: ["Haar neus wordt daardoor koud.","Het bloeden stopt dan veel te snel."] },
      "Tim legt ijsblokjes op een brandwond. Wat is beter?": { a: "lauw water dat zacht stroomt", w: ["een dikke laag boter en een droge doek","niets doen en er hard op blazen"] },
      "Wanneer moet een volwassene met jou naar de dokter?": { a: "als een wond heel diep is", w: ["als een schaafwond een korstje krijgt","als een blauwe plek van kleur verandert"] },
      "Wat vertel je het eerst als je 112 belt?": { a: "waar je bent en wat er is gebeurd", w: ["hoe oud je bent en op welke school je zit","hoe jouw juf of meester heet"] },
      "Waarom was je je handen voordat je een wond verzorgt?": { a: "Dan komt er minder vuil in de wond.", w: ["Dan doet de pleister de ander minder pijn.","Dan worden je handen niet koud."] }
    },
    "letters|Zo help je bij een brandwond. Nummer van 1 tot 4.": {
      "Houd de hand minstens tien minuten onder het water.": { a: "2" },
      "Bel als laatste met een volwassene de huisarts als er blaren zijn.": { a: "4" },
      "Zet de kraan open: lauw en zacht.": { a: "1" },
      "Dek de wond daarna losjes en schoon af.": { a: "3" }
    },
    "sort|Doe je dit wel of niet? Kruis aan.": {
      "bij een bloedneus de neus dichtknijpen": { a: "wel", w: ["niet"] },
      "aan een korstje krabben": { a: "niet", w: ["wel"] },
      "met vieze handen aan een wond komen": { a: "niet", w: ["wel"] },
      "bij een bloedneus het hoofd achterover houden": { a: "niet", w: ["wel"] },
      "boter op een brandwond smeren": { a: "niet", w: ["wel"] },
      "een schaafwond afspoelen met water": { a: "wel", w: ["niet"] },
      "een volwassene roepen": { a: "wel", w: ["niet"] },
      "een brandwond tien minuten koelen": { a: "wel", w: ["niet"] },
      "zelf rustig blijven": { a: "wel", w: ["niet"] },
      "een blaar openprikken": { a: "niet", w: ["wel"] }
    },
    "ask|Een klasgenoot is duizelig en ziet bleek. Wat doe je?": {
      "": { a: "laten zitten en hulp halen", w: ["laten opstaan en rondlopen","alleen laten, dan is het rustig"] }
    },
    "letters|Zo help je bij een bloedneus. Nummer van 1 tot 4.": {
      "Buig je hoofd iets naar voren.": { a: "2" },
      "Ga rustig zitten.": { a: "1" },
      "Knijp tien minuten het zachte deel van je neus dicht.": { a: "3" },
      "Laat los en kijk of het bloeden is gestopt.": { a: "4" }
    },
    "ask|Je zusje heeft iets gegeten uit een fles met schoonmaakmiddel. Wat doe je?": {
      "": { a: "meteen een volwassene roepen of 112 bellen", w: ["haar laten overgeven","haar in bed leggen en wachten"] }
    },
    "letters|Zo help je bij een schaafwond. Nummer van 1 tot 4.": {
      "Plak er een schone pleister op.": { a: "4" },
      "Spoel het zand uit de wond met water.": { a: "2" },
      "Dep de huid rond de wond droog.": { a: "3" },
      "Was je handen.": { a: "1" }
    },
    "ask|Een klasgenoot heeft een splinter in zijn vinger. Wat doe je eerst?": {
      "": { a: "een volwassene erbij halen", w: ["er hard op drukken","afwachten of hij er vanzelf uit komt"] }
    },
    "ask|Je vriendin heeft een dikke bult op haar hoofd. Wat helpt?": {
      "": { a: "iets kouds in een doek erop houden", w: ["er hard over wrijven","een warme kruik erop leggen"] }
    },
    "ask|Een vriend valt van het klimrek en wordt niet wakker. Er is geen volwassene. Wat doe je?": {
      "": { a: "Ik bel 112.", w: ["Ik wacht tot hij wakker wordt.","Ik geef hem water te drinken."] }
    },
  },
  "G3-721": {
    "fill|Lees de grafiek.": {
      "Hoeveel liter kost een bad meer dan vijf minuten douchen?": { a: "80 liter" }
    },
    "sort|Is dit zuinig met water? Kruis aan.": {
      "de stoep schoonspuiten met de tuinslang": { a: "niet zuinig", w: ["zuinig"] },
      "korter douchen": { a: "zuinig", w: ["niet zuinig"] },
      "elke dag een vol bad nemen": { a: "niet zuinig", w: ["zuinig"] },
      "een druppelende kraan laten lekken": { a: "niet zuinig", w: ["zuinig"] },
      "een volle vaatwasser aanzetten": { a: "zuinig", w: ["niet zuinig"] },
      "tien minuten onder de douche blijven zingen": { a: "niet zuinig", w: ["zuinig"] },
      "de kraan laten lopen tot het water koud is": { a: "niet zuinig", w: ["zuinig"] },
      "de kleine spoelknop gebruiken": { a: "zuinig", w: ["niet zuinig"] },
      "planten water geven uit een regenton": { a: "zuinig", w: ["niet zuinig"] },
      "de kraan dicht tijdens het tandenpoetsen": { a: "zuinig", w: ["niet zuinig"] }
    },
    "cell|Reken uit.": {
      "Hoeveel liter kost 10 minuten douchen? – antwoord": { a: "80 liter" },
      "Hoeveel liter kost 5 minuten douchen? – antwoord": { a: "40 liter" },
      "Hoeveel liter kost 9 minuten douchen? – antwoord": { a: "72 liter" },
      "Hoeveel liter kost 8 minuten douchen? – antwoord": { a: "64 liter" },
      "Hoeveel liter kost 12 minuten douchen? – antwoord": { a: "96 liter" },
      "Hoeveel liter kost 7 minuten douchen? – antwoord": { a: "56 liter" },
      "Hoeveel liter is 20 keer de kleine knop? – antwoord": { a: "60 liter" },
      "Hoeveel minuten kun je douchen met het water van één bad? – antwoord": { a: "15 minuten" },
      "Vier mensen drukken elk 6 keer op de grote knop. Hoeveel liter? – antwoord": { a: "144 liter" },
      "Hoeveel liter is 24 keer de kleine knop? – antwoord": { a: "72 liter" },
      "Hoeveel liter is 16 keer de kleine knop? – antwoord": { a: "48 liter" },
      "Vier mensen drukken elk 3 keer op de grote knop. Hoeveel liter? – antwoord": { a: "72 liter" },
      "Hoeveel liter is 12 keer de kleine knop? – antwoord": { a: "36 liter" },
      "Hoeveel liter is 28 keer de kleine knop? – antwoord": { a: "84 liter" },
      "Vier mensen drukken elk 5 keer op de grote knop. Hoeveel liter? – antwoord": { a: "120 liter" },
      "Vier mensen drukken elk 4 keer op de grote knop. Hoeveel liter? – antwoord": { a: "96 liter" },
      "Vier mensen drukken elk 7 keer op de grote knop. Hoeveel liter? – antwoord": { a: "168 liter" }
    },
  },
  "G3-596": {
    "sort|Waar komt het kenmerk door? Kruis aan.": {
      "de lange nek van een giraf": { a: "geërfd", w: ["omgeving"] },
      "een boom die scheef groeit door de wind": { a: "omgeving", w: ["geërfd"] },
      "een kat met een kale plek na een gevecht": { a: "omgeving", w: ["geërfd"] },
      "de vorm van een eikenblad": { a: "geërfd", w: ["omgeving"] },
      "een plant die slap hangt door de droogte": { a: "omgeving", w: ["geërfd"] },
      "de strepen van een zebra": { a: "geërfd", w: ["omgeving"] },
      "het aantal poten van een spin": { a: "geërfd", w: ["omgeving"] },
      "de rode kleur van een klaproos": { a: "geërfd", w: ["omgeving"] },
      "een hond die een pootje geeft": { a: "omgeving", w: ["geërfd"] },
      "een plant met gele blaadjes door te weinig licht": { a: "omgeving", w: ["geërfd"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Door wind van steeds één kant groeit een boom scheef.": { a: "waar", w: ["niet waar"] },
      "Een klaproos wordt blauw als je haar veel water geeft.": { a: "niet waar", w: ["waar"] },
      "De vorm van een blad zit al in het zaadje.": { a: "waar", w: ["niet waar"] },
      "Een kunstje dat een hond leert, erven zijn puppy’s.": { a: "niet waar", w: ["waar"] },
      "Een plant zonder licht wordt bleek.": { a: "waar", w: ["niet waar"] },
      "Ook planten uit hetzelfde pakje zaad verschillen van elkaar.": { a: "waar", w: ["niet waar"] },
      "Een hond kan leren om te zitten.": { a: "waar", w: ["niet waar"] },
      "De zaden van een scheve boom groeien allemaal scheef.": { a: "niet waar", w: ["waar"] },
      "Een zebra krijgt strepen door de zon.": { a: "niet waar", w: ["waar"] },
      "Een plant heeft genoeg aan water om te groeien.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Lees de tekst. Kruis aan.": {
      "De twee planten hebben dezelfde ouderplant. Waardoor is er één klein gebleven?": { a: "door de plek waar hij staat", w: ["doordat de grote plant andere ouders heeft","doordat zijn bloemen een andere kleur hebben"] },
      "Wat hebben beide zonnebloemen geërfd?": { a: "de gele kleur van de bloem", w: ["het gat dat een slak in het blad maakte","de plek waar ze staan"] },
      "De kleine plant krijgt een zonnige plek met meer water. Wat verwacht je?": { a: "Hij gaat harder groeien.", w: ["Hij wordt een andere soort.","Hij blijft zo klein."] }
    },
    "fill|Reken uit.": {
      "Hoeveel cm is de plant van Samir hoger?": { a: "90 cm" }
    },
  },
  "G3-583": {
    "sort|Is er veel of weinig wrijving? Kruis aan.": {
      "schaatsen op het ijs": { a: "weinig", w: ["veel"] },
      "schuurpapier op hout": { a: "veel", w: ["weinig"] },
      "een slee op de sneeuw": { a: "weinig", w: ["veel"] },
      "je hand op een rubberen mat": { a: "veel", w: ["weinig"] },
      "sokken op een gladde vloer": { a: "weinig", w: ["veel"] },
      "een fietsband op ruw asfalt": { a: "veel", w: ["weinig"] },
      "natte zeep in je hand": { a: "weinig", w: ["veel"] },
      "rubberen laarzen op droge tegels": { a: "veel", w: ["weinig"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Je handen worden warm als je ze tegen elkaar wrijft.": { a: "waar", w: ["niet waar"] },
      "Gladde zolen geven de meeste grip.": { a: "niet waar", w: ["waar"] },
      "Een versleten band heeft minder grip.": { a: "waar", w: ["niet waar"] },
      "Door wrijving kom je tot stilstand als je remt.": { a: "waar", w: ["niet waar"] },
      "Een zware kast geeft minder wrijving dan een lege.": { a: "niet waar", w: ["waar"] },
      "Olie maakt de wrijving groter.": { a: "niet waar", w: ["waar"] },
      "Op ijs is er meer wrijving dan op stenen.": { a: "niet waar", w: ["waar"] },
      "Zand op een glad pad geeft meer wrijving.": { a: "waar", w: ["niet waar"] },
      "Zonder wrijving zou je uitglijden bij het lopen.": { a: "waar", w: ["niet waar"] },
      "Wrijving laat een fiets sneller gaan.": { a: "niet waar", w: ["waar"] }
    },
    "sort|Maak je de wrijving groter of kleiner? Kruis aan.": {
      "in je remmen knijpen": { a: "groter", w: ["kleiner"] },
      "olie op de fietsketting doen": { a: "kleiner", w: ["groter"] },
      "wieltjes onder een zware kast zetten": { a: "kleiner", w: ["groter"] },
      "was onder je ski’s smeren": { a: "kleiner", w: ["groter"] },
      "krijt op je handen doen bij het klimmen": { a: "groter", w: ["kleiner"] },
      "de glijbaan nat maken": { a: "kleiner", w: ["groter"] },
      "een antislipmat onder het kleed leggen": { a: "groter", w: ["kleiner"] },
      "zeep op een ring doen die vastzit": { a: "kleiner", w: ["groter"] },
      "zout of zand strooien op een glad pad": { a: "groter", w: ["kleiner"] },
      "schoenen met profiel aantrekken": { a: "groter", w: ["kleiner"] }
    },
    "ask|Denk goed na. Kruis aan.": {
      "Een schroefdeksel zit vast. Waarom helpt een rubberen handschoen?": { a: "Rubber geeft meer grip.", w: ["Rubber maakt het deksel kleiner.","Rubber maakt het deksel warm."] },
      "Waarom slijten de zolen van je schoenen?": { a: "Bij elke stap wrijven ze over de grond.", w: ["Ze worden dunner als jij zwaarder wordt.","Ze krimpen elke nacht een klein beetje."] },
      "Het heeft geregend. Waarom rem je op de fiets eerder?": { a: "Op een natte weg heb je minder grip.", w: ["Een nat fietspad is steiler dan een droog pad.","Door de regen wordt je fiets een stuk lichter."] }
    },
    "cell|Lees de tabel.": {
      "Waar is de wrijving het grootst? – antwoord": { a: "op tapijt" }
    },
  },
  "G3-203": {
    "sort|Hoe werkt het? Kruis aan.": {
      "de ketting van een fiets #vehicles/bicycle": { a: "tandwiel", w: ["hefboom"] },
      "de flesopener #nl1-oy5-decapsuleur": { a: "hefboom", w: ["tandwiel"] },
      "de wip #nl3-mvippe": { a: "hefboom", w: ["tandwiel"] },
      "de handmixer met een slinger #nl1-oy5-batteurmain": { a: "tandwiel", w: ["hefboom"] },
      "een klok met wijzers #around the house/clock": { a: "tandwiel", w: ["hefboom"] },
      "de notenkraker #nl1-oy5-cassenoix": { a: "hefboom", w: ["tandwiel"] },
      "de koevoet #nl3-mkubein": { a: "hefboom", w: ["tandwiel"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Zonder tanden grijpen tandwielen beter in elkaar.": { a: "niet waar", w: ["waar"] },
      "Bij een fiets draait de ketting het achterwiel rond.": { a: "waar", w: ["niet waar"] },
      "Een deurklink is een hefboom.": { a: "waar", w: ["niet waar"] },
      "De trapper van een fiets is een hefboom.": { a: "waar", w: ["niet waar"] },
      "Met een korte hefboom til je makkelijker dan met een lange.": { a: "niet waar", w: ["waar"] },
      "Twee tandwielen die elkaar raken, draaien elk een andere kant op.": { a: "waar", w: ["niet waar"] },
      "Met een lange hefboom heb je minder kracht nodig.": { a: "waar", w: ["niet waar"] },
      "Een notenkraker werkt met een motor.": { a: "niet waar", w: ["waar"] },
      "Tandwielen draaien beter als ze even groot zijn.": { a: "niet waar", w: ["waar"] },
      "Een klein tandwiel draait langzamer dan het grote waar het in grijpt.": { a: "niet waar", w: ["waar"] }
    },
    "cell|Reken uit.": {
      "Je trapt 2 keer rond. Hoe vaak draait het achterwiel? – antwoord": { a: "4 keer" },
      "Het achterwiel draait 20 keer. Hoe vaak trapte je rond? – antwoord": { a: "10 keer" },
      "Je trapt 3 keer rond. Hoe vaak draait het achterwiel? – antwoord": { a: "9 keer" },
      "Het achterwiel draait 30 keer. Hoe vaak trapte je rond? – antwoord": { a: "10 keer" },
      "Je trapt 4 keer rond. Hoe vaak draait het achterwiel? – antwoord": { a: "12 keer" },
      "Je trapt 5 keer rond. Hoe vaak draait het achterwiel? – antwoord": { a: "10 keer" },
      "Je trapt 6 keer rond. Hoe vaak draait het achterwiel? – antwoord": { a: "24 keer" },
      "Het achterwiel draait 40 keer. Hoe vaak trapte je rond? – antwoord": { a: "10 keer" }
    },
    "ask|Denk goed na. Kruis aan.": {
      "Je fietst een heuvel op. Welke versnelling kies je?": { a: "een lichte, dan trap je makkelijker", w: ["een zware, dan ga je sneller","de zwaarste, dan trap je bijna niet"] },
      "Je zet een klink ver van het draaipunt van de deur. Waarom?": { a: "Dan gaat de deur met weinig kracht open.", w: ["Dan kan de deur niet dichtvallen.","Dan weegt de deur minder."] },
      "Waarom smeer je olie op de ketting?": { a: "Dan is er minder wrijving.", w: ["Dan wordt de ketting langer.","Dan roest hij sneller."] }
    },
  },
  "G3-423": {
    "sort|Is dit een brandstof? Kruis aan.": {
      "hout": { a: "ja", w: ["nee"] },
      "water": { a: "nee", w: ["ja"] },
      "ijzer van een pan": { a: "nee", w: ["ja"] },
      "steen": { a: "nee", w: ["ja"] },
      "gas uit het fornuis": { a: "ja", w: ["nee"] },
      "glas": { a: "nee", w: ["ja"] },
      "zand": { a: "nee", w: ["ja"] },
      "papier": { a: "ja", w: ["nee"] },
      "droog gras": { a: "ja", w: ["nee"] },
      "benzine": { a: "ja", w: ["nee"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Vuur heeft water nodig om te branden.": { a: "niet waar", w: ["waar"] },
      "Vuur brandt beter zonder lucht.": { a: "niet waar", w: ["waar"] },
      "Een vlam onder een glas brandt eeuwig door.": { a: "niet waar", w: ["waar"] },
      "Zonder brandstof gaat een vuur uit.": { a: "waar", w: ["niet waar"] },
      "Een vlam onder een glas gaat na een tijdje uit.": { a: "waar", w: ["niet waar"] },
      "Droog hout brandt beter dan nat hout.": { a: "waar", w: ["niet waar"] },
      "Wind kan een vuur groter maken.": { a: "waar", w: ["niet waar"] },
      "Nat hout vliegt het snelst in brand.": { a: "niet waar", w: ["waar"] },
      "Zand is een brandstof.": { a: "niet waar", w: ["waar"] },
      "Vuur heeft zuurstof uit de lucht nodig.": { a: "waar", w: ["niet waar"] },
      "Een lucifer brandt pas na het strijken, want eerst is er warmte nodig.": { a: "waar", w: ["niet waar"] },
      "Als je de warmte weghaalt, brandt het vuur beter.": { a: "niet waar", w: ["waar"] },
      "Een deksel op een pan dooft de vlam, omdat metaal koud is.": { a: "niet waar", w: ["waar"] },
      "Een baksteen vliegt in brand als het vuur heet genoeg is.": { a: "niet waar", w: ["waar"] },
      "Een kampvuur wordt kleiner als je blaast, want lucht dooft het vuur.": { a: "niet waar", w: ["waar"] },
      "Zand op een vuurtje helpt, omdat er dan geen lucht bij komt.": { a: "waar", w: ["niet waar"] },
      "Een kaars onder een glas dooft, omdat de zuurstof opraakt.": { a: "waar", w: ["niet waar"] },
      "Water dooft brandend hout, omdat het hout dan afkoelt.": { a: "waar", w: ["niet waar"] },
      "Een kampvuur dooft als het hout op is, want dan is er geen brandstof.": { a: "waar", w: ["niet waar"] },
      "Je kunt vuur maken van zuurstof.": { a: "niet waar", w: ["waar"] }
    },
    "cell|Wat haal je weg? Schrijf brandstof, zuurstof of warmte.": {
      "zand over een vuurtje scheppen – wat je weghaalt": { a: "zuurstof" },
      "een deksel op een brandende pan leggen – wat je weghaalt": { a: "zuurstof" },
      "droge takken bij het vuur weghalen – wat je weghaalt": { a: "brandstof" },
      "water op een kampvuur gieten – wat je weghaalt": { a: "warmte" },
      "de gaskraan dichtdraaien – wat je weghaalt": { a: "brandstof" }
    },
  },
  "G3-610": {
    "letters|Zo praat je een ruzie uit. Nummer van 1 tot 4.": {
      "Word allebei rustig voordat jullie praten.": { a: "1" },
      "Kijk later of het werkt.": { a: "4" }
    },
    "sort|Helpt dit om een ruzie op te lossen? Kruis aan.": {
      "de ander laten uitpraten": { a: "helpt", w: ["helpt niet"] },
      "even weglopen om af te koelen": { a: "helpt", w: ["helpt niet"] },
      "de ander een scheldnaam geven": { a: "helpt niet", w: ["helpt"] },
      "iedereen op het plein laten kiezen": { a: "helpt niet", w: ["helpt"] },
      "een volwassene om hulp vragen": { a: "helpt", w: ["helpt niet"] },
      "sorry zeggen als je fout zat": { a: "helpt", w: ["helpt niet"] },
      "oude ruzies erbij halen": { a: "helpt niet", w: ["helpt"] },
      "vragen: wat wil jij graag?": { a: "helpt", w: ["helpt niet"] },
      "de spullen van de ander afpakken": { a: "helpt niet", w: ["helpt"] },
      "door elkaar schreeuwen": { a: "helpt niet", w: ["helpt"] }
    },
    "ask|Kies de beste ik-zin. Kruis aan.": {
      "“Jij duwt altijd!” Hoe zeg je dit als ik-zin?": { a: "Ik schrik als je me duwt. Ik wil dat je wacht.", w: ["Jij bent een lomperik.","Ik duw jou straks terug."] },
      "“Jij luistert nooit!” Hoe zeg je dit als ik-zin?": { a: "Ik word verdrietig als je door me heen praat.", w: ["Jij hebt geen oren.","Ik praat nooit meer met je."] },
      "“Jij hebt mijn stift gepikt!” Hoe zeg je dit als ik-zin?": { a: "Ik mis mijn stift. Wil je hem teruggeven?", w: ["Jij bent een dief.","Ik gooi jouw gum weg."] },
      "“Jij verpest ons spel!” Hoe zeg je dit als ik-zin?": { a: "Ik vind het jammer als de regels veranderen.", w: ["Jij kunt er niets van.","Ik stop ermee en jij bent schuldig."] }
    },
    "ask|Kies de eerlijke oplossing. Kruis aan.": {
      "Twee kinderen willen allebei dezelfde bal. Welke oplossing is eerlijk voor allebei?": { a: "samen overgooien", w: ["wie het hardst roept, krijgt hem","de sterkste krijgt hem"] },
      "Sofie wil verstoppertje spelen, Jip wil tikkertje. Wat is eerlijk?": { a: "eerst het één, dan het ander", w: ["Sofie beslist, want zij was het eerst buiten","Jip en Sofie gaan elk ergens anders zitten"] },
      "Er is nog één koekje en jullie zijn met z’n tweeën. Wat is eerlijk?": { a: "het koekje doormidden breken", w: ["de oudste krijgt het en de ander krijgt niets","het verstoppen voor later"] }
    },
    "ask|Wat maakt een ik-zin sterker dan “jij altijd”?": {
      "": { a: "Je vertelt wat jij voelt en wilt.", w: ["Je zegt precies wat de ander fout deed.","Je hoeft er de ander niet bij aan te kijken."] }
    },
    "ask|Waarom koel je eerst af voordat je gaat praten?": {
      "": { a: "Dan luister je beter.", w: ["Dan vergeet de ander waar het over ging.","Dan hoef je geen oplossing meer te zoeken."] }
    },
    "ask|Wat is het verschil tussen een ruzie en pesten?": {
      "": { a: "Bij pesten is steeds hetzelfde kind het slachtoffer.", w: ["Een ruzie duurt veel langer dan pesten, soms wel een jaar.","Bij pesten zegt niemand iets."] }
    },
    "ask|Twee kinderen kiezen een oplossing, maar de één kijkt sip. Wat mist er nog?": {
      "": { a: "Vragen of hij het er echt mee eens is.", w: ["Een straf voor het kind dat begon.","Een derde kind dat zegt wie er wint."] }
    },
  },
  "G3-609": {
    "match|Welk gevoel past erbij? Trek een lijn.": {
      "Je hebt een week geoefend en het lukt.": { a: "trots" },
      "Je moet zo je spreekbeurt houden.": { a: "zenuwachtig" },
      "Je dacht dat je kat kwijt was. Daar komt ze aan!": { a: "opgelucht" },
      "Iemand scheurt expres jouw tekening.": { a: "boos" },
      "Je feestje gaat niet door omdat je ziek bent.": { a: "teleurgesteld" },
      "Je vriend krijgt de fiets die jij zo graag wilde.": { a: "jaloers" }
    },
    "sort|Helpt dit om rustig te worden? Kruis aan.": {
      "een glas water drinken": { a: "helpt", w: ["helpt niet"] },
      "een rondje rennen": { a: "helpt", w: ["helpt niet"] },
      "iemand duwen": { a: "helpt niet", w: ["helpt"] },
      "met een stoel gooien": { a: "helpt niet", w: ["helpt"] },
      "de deur kapotslaan": { a: "helpt niet", w: ["helpt"] },
      "tegen de muur schoppen": { a: "helpt niet", w: ["helpt"] },
      "langzaam ademen": { a: "helpt", w: ["helpt niet"] },
      "een ander uitschelden": { a: "helpt niet", w: ["helpt"] },
      "erover praten met iemand": { a: "helpt", w: ["helpt niet"] },
      "even op een rustige plek zitten": { a: "helpt", w: ["helpt niet"] }
    },
    "cell|Hoe voel je je dan?": {
      "Je vriend krijgt de fiets die jij zo graag wilde. – gevoel": { a: "jaloers" },
      "Je hebt een week geoefend en het lukt. – gevoel": { a: "trots" },
      "Je feestje gaat niet door omdat je ziek bent. – gevoel": { a: "teleurgesteld" },
      "Iemand scheurt expres jouw tekening. – gevoel": { a: "boos" },
      "Je dacht dat je kat kwijt was. Daar komt ze aan! – gevoel": { a: "opgelucht" },
      "Je moet zo je spreekbeurt houden. – gevoel": { a: "zenuwachtig" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Elk gevoel kan na een tijd weer veranderen.": { a: "waar", w: ["niet waar"] },
      "Huilen is iets voor kleine kinderen.": { a: "niet waar", w: ["waar"] },
      "Wie verdrietig is, stelt zich aan.": { a: "niet waar", w: ["waar"] },
      "Als je verdrietig bent, kun je dat het best geheimhouden.": { a: "niet waar", w: ["waar"] },
      "Wie boos is, mag schoppen.": { a: "niet waar", w: ["waar"] },
      "Je kunt tegelijk blij en zenuwachtig zijn.": { a: "waar", w: ["niet waar"] },
      "Boos zijn mag, slaan is verboden.": { a: "waar", w: ["niet waar"] },
      "Huilen mag, ook als je groot bent.": { a: "waar", w: ["niet waar"] },
      "Ook volwassenen zijn weleens bang.": { a: "waar", w: ["niet waar"] },
      "Een gevoel is goed of fout.": { a: "niet waar", w: ["waar"] },
      "Iedereen heeft weleens een naar gevoel, ook de stoerste van de klas.": { a: "waar", w: ["niet waar"] },
      "Twee kinderen zien dezelfde hond; de één is blij, de ander bang. Dat kan allebei.": { a: "waar", w: ["niet waar"] },
      "Aan een lach zie je dat iemand van binnen blij is.": { a: "niet waar", w: ["waar"] },
      "Meisjes hebben meer gevoelens dan jongens.": { a: "niet waar", w: ["waar"] },
      "Je buik kan pijn doen omdat je iets spannend vindt.": { a: "waar", w: ["niet waar"] },
      "Als je je gevoel wegstopt, ben je het kwijt.": { a: "niet waar", w: ["waar"] },
      "Als ik boos ben, gaat slaan vanzelf.": { a: "niet waar", w: ["waar"] },
      "Je mag boos zijn, maar je blijft verantwoordelijk voor wat je doet.": { a: "waar", w: ["niet waar"] },
      "Bas huilt na zijn verlies en speelt daarna weer mee: een gevoel gaat voorbij.": { a: "waar", w: ["niet waar"] },
      "Jaloers zijn betekent dat je een slecht mens bent.": { a: "niet waar", w: ["waar"] }
    },
  },
  "G3-735": {
    "match|Wat vertelt dit spoor? Trek een lijn.": {
      "de naam Molenweg": { a: "Hier stond vroeger waarschijnlijk een molen." },
      "een oude spoorbaan die fietspad is": { a: "Hier reden vroeger treinen." },
      "een gevelsteen met het jaar 1652": { a: "Zo oud is dit huis ongeveer." },
      "een hoge fabrieksschoorsteen": { a: "Hier werkten mensen met machines op stoom." },
      "een kronkelende dijk midden in het land": { a: "Hier lag vroeger water vlakbij." }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een straatnaam is gekozen door de mensen die er nu wonen.": { a: "niet waar", w: ["waar"] },
      "Ook een oude boom vertelt iets over vroeger.": { a: "waar", w: ["niet waar"] },
      "Sporen van vroeger vind je vooral in het museum.": { a: "niet waar", w: ["waar"] },
      "Oude mensen weten nog hoe een buurt eruitzag.": { a: "waar", w: ["niet waar"] },
      "In een archief bewaren mensen oude kaarten en foto’s.": { a: "waar", w: ["niet waar"] },
      "Een spoor van vroeger is minstens duizend jaar oud.": { a: "niet waar", w: ["waar"] },
      "Elke familie heeft wel iets van vroeger.": { a: "waar", w: ["niet waar"] },
      "Een oud pakhuis kan nu een woonhuis zijn.": { a: "waar", w: ["niet waar"] },
      "Een jaartal op een gevel is het huisnummer.": { a: "niet waar", w: ["waar"] },
      "De gebouwen in één straat zijn even oud.": { a: "niet waar", w: ["waar"] },
      "Waar je nu weiland ziet, was vroeger ook weiland.": { a: "niet waar", w: ["waar"] },
      "Een straat kan naar iemand genoemd zijn die daar nooit woonde.": { a: "waar", w: ["niet waar"] },
      "Een buurvrouw van negentig is een bron, want zij was erbij.": { a: "waar", w: ["niet waar"] },
      "Een oude ansichtkaart laat zien wat er is verdwenen.": { a: "waar", w: ["niet waar"] },
      "Een jaartal op een gevel is vaak het jaar van de bouw, maar je controleert het.": { a: "waar", w: ["niet waar"] },
      "In elke Kerkstraat staat nu nog een kerk.": { a: "niet waar", w: ["waar"] },
      "Onder een nieuwe wijk kan niks ouds liggen.": { a: "niet waar", w: ["waar"] },
      "Een huis met oude stenen is zelf ook oud.": { a: "niet waar", w: ["waar"] },
      "Een bocht in de weg is een spoor als daar vroeger een dijk lag.": { a: "waar", w: ["niet waar"] }
    },
    "cell|Wat was hier vroeger waarschijnlijk?": {
      "Vismarkt – vroeger was hier …": { a: "een markt met vis" },
      "Kasteellaan – vroeger was hier …": { a: "een kasteel" },
      "Kerkpad – vroeger was hier …": { a: "een kerk" },
      "Stationsweg – vroeger was hier …": { a: "een station" },
      "Weverstraat – vroeger was hier …": { a: "wevers" },
      "Havenstraat – vroeger was hier …": { a: "een haven" },
      "Bakkerstraat – vroeger was hier …": { a: "een bakker" },
      "Smidssteeg – vroeger was hier …": { a: "een smid" }
    },
    "ask|Denk als een onderzoeker. Kruis aan.": {
      "Op een school staat boven de deur “Botermarkt 1890”. Wat kun je onderzoeken?": { a: "of hier vroeger boter werd verkocht", w: ["of de school toen botermarkt heette bij de kinderen","of er in 1890 al boter was"] },
      "Hoe weet je zeker dat er op de Molenweg een molen stond?": { a: "op een oude kaart kijken", w: ["tellen hoeveel huizen er staan","kijken of er nu een molen staat"] },
      "Een winkel heeft oude tegels met koeien erop. Wat was het vroeger misschien?": { a: "een melkwinkel", w: ["een dierenarts","een kapper"] }
    },
  },
  "G3-710": {
    "match|Welk feest is het? Trek een lijn.": {
      "Holi": { a: "Het is lente en mensen strooien met kleurpoeder." },
      "Koningsdag": { a: "Het staatshoofd is jarig en veel mensen dragen oranje." },
      "het Suikerfeest": { a: "De vastenmaand ramadan is voorbij." },
      "Chanoeka": { a: "Acht dagen lang gaat er een lichtje meer aan." },
      "Pasen": { a: "Mensen vieren dat Jezus is opgestaan. Er zijn vaak eieren." },
      "Divali": { a: "Overal branden lampjes: het licht wint van het donker." }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Nieuwjaar wordt in veel landen gevierd.": { a: "waar", w: ["niet waar"] },
      "Koningsdag is een feest van de kerk.": { a: "niet waar", w: ["waar"] },
      "Pasen valt elk jaar op dezelfde datum.": { a: "niet waar", w: ["waar"] },
      "Kerst en het Suikerfeest horen bij een geloof.": { a: "waar", w: ["niet waar"] },
      "Bij veel feesten eten mensen samen.": { a: "waar", w: ["niet waar"] },
      "In elk land zijn er feesten.": { a: "waar", w: ["niet waar"] },
      "Een feest is pas echt met een groot cadeau.": { a: "niet waar", w: ["waar"] },
      "In andere landen vieren ze meestal dezelfde feesten als wij.": { a: "niet waar", w: ["waar"] },
      "Het Suikerfeest duurt de hele ramadan.": { a: "niet waar", w: ["waar"] },
      "Voor een feest trekken mensen hun mooie kleren aan.": { a: "waar", w: ["niet waar"] }
    },
    "cell|Zoek het op in de tabel.": {
      "Welk feest heeft een vrijmarkt? – feest": { a: "Koningsdag" },
      "Welk feest vieren joden? – feest": { a: "Chanoeka" },
      "Welk feest vieren moslims? – feest": { a: "het Suikerfeest" },
      "Bij welk feest zoeken veel kinderen eieren? – feest": { a: "Pasen" },
      "Bij welk feest kleuren mensen elkaar? – feest": { a: "Holi" }
    },
    "cell|Vergelijk de twee feesten.": {
      "van wie? – Pasen": { a: "christenen" },
      "van wie? – het Suikerfeest": { a: "moslims" },
      "wat doen mensen? – Pasen": { a: "naar de kerk gaan, eieren zoeken en samen eten" },
      "wat doen mensen? – het Suikerfeest": { a: "familie bezoeken en zoete dingen eten" },
      "van wie? – Divali": { a: "hindoes" },
      "van wie? – Chanoeka": { a: "joden" },
      "wat doen mensen? – Divali": { a: "lampjes aansteken en lekkers delen" },
      "wat doen mensen? – Chanoeka": { a: "kaarsen aansteken en liedjes zingen" },
      "van wie? – Holi": { a: "hindoes" },
      "wat doen mensen? – Holi": { a: "elkaar vrolijk kleuren" }
    },
  },
  "G3-616": {
    "cell|Wat vind je in dit vak?": {
      "C2 – plek": { a: "de school" },
      "F3 – plek": { a: "het zwembad" },
      "A2 – plek": { a: "de molen" },
      "D4 – plek": { a: "de supermarkt" },
      "D3 – plek": { a: "het station" },
      "A4 – plek": { a: "de supermarkt" },
      "B4 – plek": { a: "de school" },
      "E1 – plek": { a: "de molen" },
      "E3 – plek": { a: "het station" },
      "A1 – plek": { a: "het station" },
      "B1 – plek": { a: "de kerk" }
    },
    "ask|Welk vak ligt direct onder D2?": {
      "": { a: "D3", w: ["E2","D1"] }
    },
    "ask|Waarom staan er letters én cijfers langs de kaart?": {
      "": { a: "Zo heeft elk vak een eigen naam.", w: ["Zo leer je het alfabet.","Zo wordt de kaart groter."] }
    },
    "ask|Welk vak ligt direct rechts van B3?": {
      "": { a: "C3", w: ["B4","A3"] }
    },
    "cell|Welke kant ga je op? Schrijf noorden, oosten, zuiden of westen.": {
      "van het zwembad naar de molen – richting": { a: "noorden" },
      "van de kerk naar de molen – richting": { a: "westen" },
      "van de speeltuin naar het station – richting": { a: "zuiden" },
      "van de supermarkt naar het zwembad – richting": { a: "oosten" },
      "van het zwembad naar de school – richting": { a: "noorden" },
      "van de molen naar de school – richting": { a: "westen" },
      "van het zwembad naar het station – richting": { a: "oosten" },
      "van de kerk naar de speeltuin – richting": { a: "oosten" },
      "van het station naar de supermarkt – richting": { a: "westen" },
      "van de molen naar de kerk – richting": { a: "noorden" }
    },
  },
  "G3-731": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Een losse ketting is veilig.": { a: "niet waar", w: ["waar"] },
      "Een reflector geeft zelf licht zonder lamp.": { a: "niet waar", w: ["waar"] },
      "Achter op de fiets hoort een rode reflector.": { a: "waar", w: ["niet waar"] },
      "Je zadel staat goed als je met je voeten bij de grond kunt.": { a: "waar", w: ["niet waar"] },
      "Je kunt met je voeten net zo goed remmen als met je remmen.": { a: "niet waar", w: ["waar"] },
      "Met een hoofdtelefoon hoor je het verkeer beter.": { a: "niet waar", w: ["waar"] },
      "Het voorlicht is rood.": { a: "niet waar", w: ["waar"] },
      "In het donker heb je licht nodig.": { a: "waar", w: ["niet waar"] },
      "Een zachte band maakt fietsen zwaarder.": { a: "waar", w: ["niet waar"] },
      "Het achterlicht is rood.": { a: "waar", w: ["niet waar"] }
    },
    "match|Waarvoor dient het? Trek een lijn.": {
      "het voorlicht": { a: "jij ziet de weg en anderen zien jou" },
      "de bel": { a: "je waarschuwt een ander" },
      "het achterlicht": { a: "wie jou wil inhalen, ziet je" },
      "de remmen": { a: "je kunt op tijd stoppen" },
      "de wielreflectoren": { a: "je bent van opzij te zien" }
    },
    "ask|Je helm zit scheef en wiebelt. Wat doe je?": {
      "": { a: "de bandjes goed vastmaken", w: ["hem verder naar achteren schuiven","een muts eronder doen zodat hij klemt"] }
    },
    "ask|Je lamp doet het niet en het is al donker. Wat doe je?": {
      "": { a: "Ik loop en laat de lamp later maken.", w: ["Ik fiets extra hard naar huis.","Ik fiets op de stoep zonder licht."] }
    },
    "ask|Hoe controleer je je remmen?": {
      "": { a: "knijpen en duwen: het wiel moet stilstaan", w: ["er even naar luisteren","heel hard van een helling rijden"] }
    },
    "ask|Een reflector en een lamp: wat is het verschil?": {
      "": { a: "Een reflector kaatst alleen licht terug.", w: ["Een reflector heeft een batterij en een lamp niet.","Een lamp werkt alleen als er een auto aankomt."] }
    },
    "ask|Je broer is groter en jij krijgt zijn fiets. Wat controleer je het eerst?": {
      "": { a: "of je met je voeten bij de grond kunt", w: ["of de kleur past bij je jas en je tas","of er nog een standaard op zit"] }
    },
    "ask|Je kunt één ding laten maken voordat je vandaag gaat fietsen. Wat kies je?": {
      "": { a: "de remkabel die gebroken is", w: ["de bagagedrager die piept","het spatbord met een deuk"] }
    },
    "ask|Je lampje geeft licht, maar het knippert. Mag een los lampje op je jas knipperen?": {
      "": { a: "Nee, het licht moet blijven branden.", w: ["Ja, dat valt beter op in het donker.","Ja, als het achterop maar rood is."] }
    },
  },
  "G3-728": {
    "sort|Is dit een fijn of een naar geheim? Kruis aan.": {
      "Iemand zegt: “Vertel dit nooit, anders word ik boos.”": { a: "naar", w: ["fijn"] },
      "Papa weet nog niet wat hij krijgt voor zijn verjaardag.": { a: "fijn", w: ["naar"] },
      "We maken stiekem een taart voor oma.": { a: "fijn", w: ["naar"] },
      "De klas oefent een liedje voor de zieke juf.": { a: "fijn", w: ["naar"] },
      "Iemand raakt mij aan en ik mag er niets over zeggen.": { a: "naar", w: ["fijn"] },
      "Mijn zus bouwt een hut als verrassing.": { a: "fijn", w: ["naar"] },
      "Ik zag iemand een kind slaan en ik moest stil zijn.": { a: "naar", w: ["fijn"] },
      "Een ouder kind pakt mijn geld en ik moet zwijgen.": { a: "naar", w: ["fijn"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Als je iets naars vertelt, ben je een klikspaan.": { a: "niet waar", w: ["waar"] },
      "Een naar geheim vertellen is altijd goed.": { a: "waar", w: ["niet waar"] },
      "Een belofte is belangrijker dan jouw veiligheid.": { a: "niet waar", w: ["waar"] },
      "Als iemand iets naars doet, is dat zijn schuld.": { a: "waar", w: ["niet waar"] },
      "Een dokter vertelt eerst wat hij gaat onderzoeken.": { a: "waar", w: ["niet waar"] },
      "Alleen vreemden kunnen iets naars doen.": { a: "niet waar", w: ["waar"] },
      "Als iemand slecht luistert, vertel je het aan een ander.": { a: "waar", w: ["niet waar"] },
      "Jouw lijf is van jou.": { a: "waar", w: ["niet waar"] },
      "Een volwassene mag alles met jouw lijf doen.": { a: "niet waar", w: ["waar"] },
      "Als je eerst stil bleef, is het jouw schuld.": { a: "niet waar", w: ["waar"] },
      "Je buik kan je laten merken dat er iets mis is.": { a: "waar", w: ["niet waar"] },
      "Een vriend mag jouw spullen afpakken.": { a: "niet waar", w: ["waar"] },
      "Een fijn geheim geeft je een zwaar gevoel.": { a: "niet waar", w: ["waar"] },
      "Een naar geheim mag je pas na een jaar vertellen.": { a: "niet waar", w: ["waar"] },
      "Wie een cadeau aanneemt, belooft daarmee te zwijgen.": { a: "niet waar", w: ["waar"] },
      "Een goede vriend is blij als je eerlijk bent.": { a: "waar", w: ["niet waar"] },
      "Jouw lijf is van jou, dus jij mag nee zeggen.": { a: "waar", w: ["niet waar"] },
      "Een verrassing is een fijn geheim, want iedereen mag het later weten.": { a: "waar", w: ["niet waar"] },
      "Ook een sterk kind mag bang zijn en hulp vragen.": { a: "waar", w: ["niet waar"] },
      "Een naar geheim wordt minder erg als je het bewaart.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Iemand wil je aanraken op een plek onder je zwemkleding. Wat doe je?": { a: "Ik zeg nee, ga weg en vertel het.", w: ["Ik zeg niets en hoop dat het stopt.","Ik wacht tot het voorbij is."] },
      "Je vertelt iets naars, maar de ander heeft geen tijd. Wat doe je?": { a: "Ik ga naar een andere volwassene.", w: ["Ik houd het dan maar voor me.","Ik denk dat het wel meevalt."] },
      "Je krijgt een cadeau en mag dat aan niemand vertellen. Je voelt je er raar bij. Wat doe je?": { a: "Ik vertel het aan iemand die ik vertrouw.", w: ["Ik houd het geheim, want dat heb ik beloofd voor het cadeau.","Ik geef het cadeau aan een vriend en zeg niets."] }
    },
    "fill|Vul in.": {
      "Deze mensen vertrouw ik:": { a: "eigen antwoord" }
    },
  },
  "G3-621": {
    "sort|Betalen we dit samen of zelf? Kruis aan.": {
      "de brandweer": { a: "samen", w: ["zelf"] },
      "je eigen fiets": { a: "zelf", w: ["samen"] },
      "een broodje bij de bakker": { a: "zelf", w: ["samen"] },
      "een nieuwe bank in huis": { a: "zelf", w: ["samen"] },
      "de juf of meester": { a: "samen", w: ["zelf"] },
      "een kaartje voor de bioscoop": { a: "zelf", w: ["samen"] },
      "de weg naar school": { a: "samen", w: ["zelf"] },
      "een dijk langs de rivier": { a: "samen", w: ["zelf"] },
      "je schoenen": { a: "zelf", w: ["samen"] },
      "de bank in het park": { a: "samen", w: ["zelf"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Belasting is een boete omdat je te hard reed.": { a: "niet waar", w: ["waar"] },
      "Ook in de winkel betaal je een beetje belasting.": { a: "waar", w: ["niet waar"] },
      "Wie weinig geld heeft, betaalt in de winkel minder belasting.": { a: "niet waar", w: ["waar"] },
      "Van belasting worden de winkels betaald.": { a: "niet waar", w: ["waar"] },
      "De koning mag het belastinggeld zelf houden.": { a: "niet waar", w: ["waar"] },
      "De Tweede Kamer beslist over het geld van het land.": { a: "waar", w: ["niet waar"] },
      "Iedereen heeft iets aan belasting, ook kinderen.": { a: "waar", w: ["niet waar"] },
      "Kinderen betalen belasting over hun zakgeld.": { a: "niet waar", w: ["waar"] },
      "Belasting is geld dat we samen betalen.": { a: "waar", w: ["niet waar"] },
      "De gemeente gebruikt belasting voor straatlampen.": { a: "waar", w: ["niet waar"] }
    },
    "cell|Een kassabon: een fiets": {
      "Hoeveel betaal je in totaal? – bedrag": { a: "121 euro" },
      "Hoeveel gaat er naar de overheid? – bedrag": { a: "21 euro" }
    },
    "cell|Een kassabon: een step": {
      "Hoeveel betaal je in totaal? – bedrag": { a: "242 euro" },
      "Hoeveel gaat er naar de overheid? – bedrag": { a: "42 euro" }
    },
    "cell|Een kassabon: een skelter": {
      "Hoeveel betaal je in totaal? – bedrag": { a: "363 euro" },
      "Hoeveel gaat er naar de overheid? – bedrag": { a: "63 euro" }
    },
    "cell|Een kassabon: een tent": {
      "Hoeveel betaal je in totaal? – bedrag": { a: "121 euro" },
      "Hoeveel gaat er naar de overheid? – bedrag": { a: "21 euro" }
    },
    "cell|Een kassabon: een keyboard": {
      "Hoeveel betaal je in totaal? – bedrag": { a: "242 euro" },
      "Hoeveel gaat er naar de overheid? – bedrag": { a: "42 euro" }
    },
    "ask|Wie beslist waar het geld van het land heen gaat?": {
      "": { a: "de regering en de Tweede Kamer", w: ["de directeur van de grootste bank van het land","de politie"] }
    },
    "ask|Een dorp wil een bibliotheek, maar het geld is op. Wat moet er gebeuren?": {
      "": { a: "De gemeenteraad moet kiezen wat voorgaat.", w: ["De school moet de bibliotheek dan betalen.","De burgemeester betaalt hem zelf."] }
    },
    "ask|Waarom betaalt niet iedereen zijn eigen brandweerwagen?": {
      "": { a: "Samen betalen is goedkoper en slimmer.", w: ["Zelf betalen mag pas als je achttien bent.","De koning betaalt de rest."] }
    },
  },
  "G3-201": {
    "match|Waaraan herinnert dit? Trek een lijn.": {
      "een muur met namen en een krans": { a: "aan mensen die in de oorlog stierven" },
      "een beeld van een arts met een kind": { a: "aan iemand die veel zieken hielp" },
      "een beeld van een mijnwerker": { a: "aan het werk diep onder de grond" },
      "een paal met een streep: “tot hier kwam het water”": { a: "aan een overstroming" },
      "een straat met de naam van een schrijfster": { a: "aan iemand die mooie boeken maakte" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Ook een oude boom of een straatnaam is een herinnering.": { a: "waar", w: ["niet waar"] },
      "Op een monument mag je klimmen en kliederen.": { a: "niet waar", w: ["waar"] },
      "Een monument is minstens honderd jaar oud.": { a: "niet waar", w: ["waar"] },
      "De gemeente zet een monument neer voor de sier.": { a: "niet waar", w: ["waar"] },
      "Een monument helpt mensen om iets te onthouden.": { a: "waar", w: ["niet waar"] },
      "Bij een oorlogsmonument leggen mensen elk jaar bloemen.": { a: "waar", w: ["niet waar"] },
      "Mensen kunnen verschillend over een beeld denken.": { a: "waar", w: ["niet waar"] },
      "Op een plaquette staat vaak een datum.": { a: "waar", w: ["niet waar"] },
      "Een monument is een soort museum.": { a: "niet waar", w: ["waar"] },
      "Een monument is er voor koningen en generaals.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Denk na over de steen. Kruis aan.": {
      "Waarom staat er een naam op en niet alleen een getal?": { a: "Elk mens telt en had een eigen leven.", w: ["Een getal is moeilijker in messing te schrijven dan een naam.","De straat had nog geen naam."] },
      "Waarom ligt de steen juist voor dit huis?": { a: "Het kind woonde in dit huis.", w: ["De stoep was daar kapot.","Er was daar veel plek."] },
      "Waarom poetsen mensen de stenen soms?": { a: "Zo blijft de naam goed te lezen.", w: ["Zo wordt de stoep niet glad als het regent.","Zo wordt het messing goud."] }
    },
  },
  "G3-427": {
    "letters|Van schaap tot trui. Nummer van 1 tot 5.": {
      "Van de wol wordt een draad gesponnen.": { a: "3" },
      "Een naaister maakt er kleren van.": { a: "5" },
      "Iemand scheert de wol van een schaap.": { a: "1" },
      "De wol wordt gewassen en gekamd.": { a: "2" },
      "De draden worden tot stof geweven of gebreid.": { a: "4" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "In de fabriek mocht iedereen beginnen wanneer hij wilde.": { a: "niet waar", w: ["waar"] },
      "Stof maak je eerst en draad daarna.": { a: "niet waar", w: ["waar"] },
      "In een oude weverij was veel lawaai.": { a: "waar", w: ["niet waar"] },
      "Een trui van wol houdt je warm.": { a: "waar", w: ["niet waar"] },
      "Katoen komt van een geit.": { a: "niet waar", w: ["waar"] },
      "Zijde komt van een plant.": { a: "niet waar", w: ["waar"] },
      "Een wever thuis gebruikte een computer.": { a: "niet waar", w: ["waar"] },
      "Wol komt van schapen.": { a: "waar", w: ["niet waar"] },
      "Een draad maak je door te spinnen.": { a: "waar", w: ["niet waar"] },
      "Katoen groeit aan een plant.": { a: "waar", w: ["niet waar"] }
    },
    "sort|Bij wie hoort dit? Kruis aan.": {
      "één stuk stof tegelijk maken": { a: "wever thuis", w: ["fabriek"] },
      "machines op stoom": { a: "fabriek", w: ["wever thuis"] },
      "werken in je eigen huis": { a: "wever thuis", w: ["fabriek"] },
      "stof maken met je handen en voeten": { a: "wever thuis", w: ["fabriek"] },
      "veel machines in één grote zaal": { a: "fabriek", w: ["wever thuis"] },
      "heel veel meters stof op een dag": { a: "fabriek", w: ["wever thuis"] },
      "werken als de fluit gaat": { a: "fabriek", w: ["wever thuis"] },
      "zelf kiezen wanneer je pauze houdt": { a: "wever thuis", w: ["fabriek"] }
    },
    "ask|Denk na. Kruis aan.": {
      "Waarom werd stof goedkoper door de fabriek?": { a: "Er kwam meer stof in minder tijd.", w: ["De stof werd dunner gemaakt.","De wevers kregen meer loon."] },
      "Wat was voor de arbeiders niet fijn?": { a: "lange dagen in lawaai en stof", w: ["korte dagen met veel vrije tijd","werken in de buitenlucht"] },
      "Waarom stonden veel oude weverijen bij een kanaal?": { a: "Schepen brachten kolen en wol.", w: ["Zo was er water om de vloer te schrobben.","Zo bleef de wol lekker koel."] }
    },
    "ask|Een wever werkte eerst thuis en later in de fabriek. Wat veranderde er voor hem?": {
      "": { a: "De klok van de fabriek bepaalde zijn dag.", w: ["Bij regen bleef de fabriek dicht, dus dan was hij vrij.","Hij mocht zelf kiezen wanneer hij begon."] }
    },
    "ask|Wat kwam het eerst?": {
      "": { a: "het weefgetouw thuis", w: ["de stoommachine in een fabriek","de kledingwinkel met kassa"] }
    },
    "ask|De fabriek maakte stof goedkoper. Voor wie was dat slecht nieuws?": {
      "": { a: "voor de thuiswevers", w: ["voor de mensen die kleren kochten","voor de eigenaar van de machines"] }
    },
    "ask|Waarom hoor je in Tilburg en Enschede zoveel over textiel?": {
      "": { a: "Er stonden vroeger veel weverijen.", w: ["Er groeide veel katoen.","Er lag een grote zeehaven."] }
    },
  },
  "G3-868": {
    "sort|Kun je dit nog gebruiken? Kruis aan.": {
      "brood met groene schimmel": { a: "weg ermee", w: ["nog goed"] },
      "verse vis, TGT was eergisteren": { a: "weg ermee", w: ["nog goed"] },
      "droge boterhammen van gisteren": { a: "nog goed", w: ["weg ermee"] },
      "aardbeien met een laagje schimmel": { a: "weg ermee", w: ["nog goed"] },
      "een open pak melk dat zuur ruikt": { a: "weg ermee", w: ["nog goed"] },
      "een kliekje pasta van gisteravond uit de koelkast": { a: "nog goed", w: ["weg ermee"] },
      "een dichte zak rijst, THT was vorige week": { a: "nog goed", w: ["weg ermee"] },
      "kipfilet, TGT was drie dagen geleden": { a: "weg ermee", w: ["nog goed"] },
      "een zachte banaan met bruine vlekken": { a: "nog goed", w: ["weg ermee"] },
      "een appel met een deukje": { a: "nog goed", w: ["weg ermee"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Als je meer koopt, gooi je vanzelf minder weg.": { a: "niet waar", w: ["waar"] },
      "Een boodschappenlijst helpt tegen weggooien.": { a: "waar", w: ["niet waar"] },
      "Een TGT-datum staat vaak op vlees en vis.": { a: "waar", w: ["niet waar"] },
      "Schimmel op brood kun je gewoon opeten.": { a: "niet waar", w: ["waar"] },
      "Eten in de vriezer blijft langer goed.": { a: "waar", w: ["niet waar"] },
      "Een kromme komkommer is bedorven.": { a: "niet waar", w: ["waar"] },
      "Een bruine banaan kun je in een cake doen.": { a: "waar", w: ["niet waar"] },
      "TGT staat vooral op zout en suiker.": { a: "niet waar", w: ["waar"] },
      "THT betekent dat het daarna vaak nog goed is.": { a: "waar", w: ["niet waar"] },
      "THT betekent: gooi het de volgende dag weg.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Lees en denk na. Kruis aan.": {
      "De yoghurt is dicht en de THT-datum was gisteren. Wat doe je eerst?": { a: "kijken, ruiken en een beetje proeven", w: ["meteen weggooien, want hij is te oud","een dag buiten de koelkast zetten"] },
      "Op verse vis staat: TGT 3 mei. Het is 5 mei. Wat doe je?": { a: "weggooien en niet meer eten", w: ["een klein stukje proeven","er extra zout op doen"] },
      "Er is te veel soep. Wat is slim?": { a: "invriezen voor later", w: ["door de gootsteen spoelen","een week in de keuken laten staan"] }
    },
    "ask|Loek snijdt de schimmel van een boterham en wil de rest opeten. Wat klopt er niet?": {
      "": { a: "De schimmel zit ook waar je hem niet ziet.", w: ["Schimmel smaakt alleen vies als het brood droog is.","Hij had de boterham eerst moeten roosteren."] }
    },
    "ask|Welke hulp is het best tegen verspilling?": {
      "": { a: "eerst kijken wat er nog in de kast ligt", w: ["een extra grote verpakking nemen","alles wat krom is laten liggen"] }
    },
    "ask|Waarom staat op suiker of zout vaak geen korte datum?": {
      "": { a: "Het bederft bijna niet.", w: ["Het is te goedkoop voor een etiket.","Het moet nog dezelfde week op."] }
    },
    "ask|Een pak rijst en een stuk kip zijn allebei één dag over de datum. Wat is het verschil?": {
      "": { a: "De rijst kan nog goed zijn, de kip gaat weg.", w: ["De kip kan nog goed zijn, de rijst gaat weg.","Ze zijn allebei meteen bedorven."] }
    },
  },
  "G3-889": {
    "match|Waarvoor is het? Trek een lijn.": {
      "een stripboek": { a: "je hebt plezier in een verhaal met plaatjes" },
      "een kookfilmpje": { a: "je leert een recept" },
      "een reclamefolder": { a: "de winkel wil iets verkopen" },
      "een videogesprek": { a: "je praat met iemand die ver weg is" },
      "het weerbericht": { a: "je weet of je een jas nodig hebt" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Wat bovenaan staat op internet, klopt.": { a: "niet waar", w: ["waar"] },
      "Reclame is gemaakt om je iets te leren.": { a: "niet waar", w: ["waar"] },
      "Een scherm leg je weg als het genoeg is.": { a: "waar", w: ["niet waar"] },
      "Een game kan leuk en leerzaam zijn.": { a: "waar", w: ["niet waar"] },
      "In een filmpje kan reclame zitten.": { a: "waar", w: ["niet waar"] },
      "Een boek is ook een medium.": { a: "waar", w: ["niet waar"] },
      "Media bestaan pas sinds de telefoon.": { a: "niet waar", w: ["waar"] },
      "De radio is een medium zonder beeld.": { a: "waar", w: ["niet waar"] },
      "Een boek is te oud om bij de media te horen.": { a: "niet waar", w: ["waar"] },
      "Na een filmpje in bed slaap je vaak beter.": { a: "niet waar", w: ["waar"] }
    },
    "sort|Wat is het doel? Kruis aan.": {
      "een poster van een pretpark": { a: "verkopen", w: ["informeren"] },
      "een spel dat steeds vraagt of je munten koopt": { a: "verkopen", w: ["informeren"] },
      "“Nu twee voor de prijs van één!”": { a: "verkopen", w: ["informeren"] },
      "een bord met vertrektijden": { a: "informeren", w: ["verkopen"] },
      "een filmpje waarin een vlogger een drankje aanprijst en er geld voor krijgt": { a: "verkopen", w: ["informeren"] },
      "een weetjesboek over haaien": { a: "informeren", w: ["verkopen"] },
      "een brief van school over het schoolreisje": { a: "informeren", w: ["verkopen"] },
      "het Jeugdjournaal over een overstroming": { a: "informeren", w: ["verkopen"] }
    },
    "ask|Je ogen zijn moe van het scherm. Wat doe je?": {
      "": { a: "stoppen en naar buiten gaan", w: ["dichter bij het scherm zitten","het geluid harder zetten"] }
    },
    "ask|Je zoekt hoe oud een olifant wordt. Wat gebruik je?": {
      "": { a: "een weetjesboek of een goede website", w: ["een reclamefolder van de dierentuin","een racegame"] }
    },
    "ask|Een vlogger krijgt geld om schoenen te laten zien. Wat is dat?": {
      "": { a: "reclame", w: ["nieuws","een les"] }
    },
  },
  "G3-901": {
    "ask|Wat is hier de slimste keuze? Kruis aan.": {
      "Je bent uit je schaatsen gegroeid.": { a: "ruilen op een schaatsenmarkt", w: ["er dikke sokken in doen, dan passen ze weer","er nog een winter mee wachten"] },
      "Er zit een gat in de knie van je broek.": { a: "een lapje op het gat naaien", w: ["een nieuwe broek kopen","de broek weggooien"] },
      "De ketting van je fiets ligt eraf.": { a: "hem er samen weer op leggen", w: ["een nieuwe fiets uitzoeken in de winkel","verder fietsen zonder ketting"] },
      "Je wilt een spel dat je maar één keer speelt.": { a: "lenen bij de speelotheek", w: ["het duurste spel kopen, dan is het goed","er twee kopen"] },
      "Je helm heeft een klap gehad en er zit een barst in.": { a: "een nieuwe helm uitzoeken en kopen", w: ["er een sticker op plakken","hem aan je broertje geven"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een tweedehands boek vertelt hetzelfde verhaal als een nieuw boek.": { a: "waar", w: ["niet waar"] },
      "Nieuw is beter dan tweedehands.": { a: "niet waar", w: ["waar"] },
      "Wat in de aanbieding is, heb je nodig.": { a: "niet waar", w: ["waar"] },
      "Tweedehands spullen zijn verboden.": { a: "niet waar", w: ["waar"] },
      "Je hebt iets nodig zodra een vriend het heeft.": { a: "niet waar", w: ["waar"] },
      "Repareren geeft minder afval.": { a: "waar", w: ["niet waar"] },
      "Wat kapot is, blijft kapot.": { a: "niet waar", w: ["waar"] },
      "Lenen is soms slimmer dan kopen.": { a: "waar", w: ["niet waar"] },
      "Een kassabon bewaar je om te kunnen ruilen.": { a: "waar", w: ["niet waar"] },
      "Eerst een nachtje slapen helpt bij kiezen.": { a: "waar", w: ["niet waar"] }
    },
    "ask|Er zit een gat in de knie van je broek.": {
      "": { a: "een lapje op het gat naaien", w: ["een nieuwe broek kopen","de broek weggooien"] }
    },
    "ask|Je helm heeft een klap gehad en er zit een barst in.": {
      "": { a: "een nieuwe helm uitzoeken en kopen", w: ["er een sticker op plakken","hem aan je broertje geven"] }
    },
    "ask|Je bent uit je schaatsen gegroeid.": {
      "": { a: "ruilen op een schaatsenmarkt", w: ["er dikke sokken in doen, dan passen ze weer","er nog een winter mee wachten"] }
    },
    "ask|De ketting van je fiets ligt eraf.": {
      "": { a: "hem er samen weer op leggen", w: ["een nieuwe fiets uitzoeken in de winkel","verder fietsen zonder ketting"] }
    },
    "ask|Je wilt een spel dat je maar één keer speelt.": {
      "": { a: "lenen bij de speelotheek", w: ["het duurste spel kopen, dan is het goed","er twee kopen"] }
    },
    "ask|Je ziet: “Alleen vandaag, laatste kans!” Wat wil de winkel?": {
      "": { a: "dat je snel beslist zonder na te denken", w: ["dat je er een nachtje over slaapt","dat je het ding ergens leent"] }
    },
    "ask|Bij welk ding kies je liever nieuw dan tweedehands?": {
      "": { a: "bij een fietshelm", w: ["bij een stripboek","bij een houten puzzel"] }
    },
    "ask|Een nieuwe jas kost 60 euro en gaat drie winters mee. Een jas van 40 euro gaat één winter mee. Wat klopt?": {
      "": { a: "De duurdere jas is per winter goedkoper.", w: ["De goedkopere jas is de beste koop.","Ze kosten per winter precies evenveel."] }
    },
    "ask|Waarom kost laten repareren soms bijna evenveel als nieuw?": {
      "": { a: "Je betaalt voor de tijd van een vakman.", w: ["Oude spullen worden elk jaar duurder.","Een vakman werkt liever aan nieuwe spullen."] }
    },
  },
  "G3-068": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Een hunebed is van baksteen gemaakt.": { a: "niet waar", w: ["waar"] },
      "De stenen kwamen met het ijs uit het noorden.": { a: "waar", w: ["niet waar"] },
      "De bouwers waren boeren.": { a: "waar", w: ["niet waar"] },
      "In een hunebed zijn potten gevonden.": { a: "waar", w: ["niet waar"] },
      "De hunebedden zijn honderd jaar oud.": { a: "niet waar", w: ["waar"] },
      "Een hunebed was een graf.": { a: "waar", w: ["niet waar"] },
      "De bouwers gebruikten een hijskraan.": { a: "niet waar", w: ["waar"] },
      "De meeste hunebedden liggen in Drenthe.": { a: "waar", w: ["niet waar"] },
      "In een hunebed sliepen soldaten.": { a: "niet waar", w: ["waar"] },
      "Reuzen hebben de hunebedden gebouwd.": { a: "niet waar", w: ["waar"] }
    },
    "letters|Zo ging het bouwen waarschijnlijk. Nummer van 1 tot 5.": {
      "Ze zetten de draagstenen rechtop in de grond.": { a: "3" },
      "Ze leggen zand over het graf.": { a: "5" },
      "Ze rollen de keien over boomstammen naar de plek.": { a: "2" },
      "Mensen kiezen grote zwerfkeien uit.": { a: "1" },
      "Ze trekken de dekstenen erbovenop.": { a: "4" }
    },
    "ask|Lees en denk na. Kruis aan.": {
      "Waarvoor bouwden mensen een hunebed?": { a: "om doden in te begraven", w: ["om graan te malen","om in te wonen"] },
      "Hoe weten we dat er doden in lagen?": { a: "Er zijn resten en grafgiften gevonden.", w: ["Het staat in een boek dat de bouwers schreven.","De boeren van nu weten het nog."] },
      "Hoe kwamen de zware keien in Drenthe?": { a: "Het landijs schoof ze mee uit het noorden.", w: ["Schepen brachten ze over zee.","Ze rolden uit de bergen."] },
      "Waar ligt het grootste hunebed van ons land?": { a: "bij Borger", w: ["bij Rotterdam","bij Maastricht"] }
    },
    "sort|Weten we dit of denken we dit? Kruis aan.": {
      "Ze rolden de stenen over boomstammen.": { a: "denken", w: ["weten"] },
      "Ze vierden feest als het graf klaar was.": { a: "denken", w: ["weten"] },
      "Hunebedden zijn gemaakt van zwerfkeien.": { a: "weten", w: ["denken"] },
      "Iedereen in het dorp hielp mee met bouwen.": { a: "denken", w: ["weten"] },
      "Er zijn nog 54 hunebedden in Nederland.": { a: "weten", w: ["denken"] },
      "Een pot in het graf was voor eten op reis naar een ander leven.": { a: "denken", w: ["weten"] },
      "De bouwers verbouwden graan.": { a: "weten", w: ["denken"] },
      "In de graven lagen potten van klei.": { a: "weten", w: ["denken"] }
    },
    "ask|Waar ligt het grootste hunebed van ons land?": {
      "": { a: "bij Borger", w: ["bij Rotterdam","bij Maastricht"] }
    },
    "ask|Hoe kwamen de zware keien in Drenthe?": {
      "": { a: "Het landijs schoof ze mee uit het noorden.", w: ["Schepen brachten ze over zee.","Ze rolden uit de bergen."] }
    },
    "ask|Waarvoor bouwden mensen een hunebed?": {
      "": { a: "om doden in te begraven", w: ["om graan te malen","om in te wonen"] }
    },
    "ask|Hoe weten we dat er doden in lagen?": {
      "": { a: "Er zijn resten en grafgiften gevonden.", w: ["Het staat in een boek dat de bouwers schreven.","De boeren van nu weten het nog."] }
    },
  },
  "G3-072": {
    "match|Wat is de hoofdstad? Trek een lijn.": {
      "Friesland": { a: "Leeuwarden" },
      "Drenthe": { a: "Assen" },
      "Noord-Holland": { a: "Haarlem" },
      "Gelderland": { a: "Arnhem" },
      "Overijssel": { a: "Zwolle" },
      "Flevoland": { a: "Lelystad" },
      "Noord-Brabant": { a: "’s-Hertogenbosch" },
      "Limburg": { a: "Maastricht" },
      "Zuid-Holland": { a: "Den Haag" },
      "Zeeland": { a: "Middelburg" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Elke provincie heeft een eigen hoofdstad.": { a: "waar", w: ["niet waar"] },
      "Het IJsselmeer ligt in Limburg.": { a: "niet waar", w: ["waar"] },
      "De Noordzee ligt in het oosten.": { a: "niet waar", w: ["waar"] },
      "Eindhoven ligt aan zee.": { a: "niet waar", w: ["waar"] },
      "Utrecht is een stad en een provincie.": { a: "waar", w: ["niet waar"] },
      "De regering werkt in Den Haag.": { a: "waar", w: ["niet waar"] },
      "De Maas is een meer.": { a: "niet waar", w: ["waar"] },
      "De Waddenzee ligt in het zuiden.": { a: "niet waar", w: ["waar"] },
      "Amsterdam is de hoofdstad van Nederland.": { a: "waar", w: ["niet waar"] },
      "De Waddenzee ligt in het noorden.": { a: "waar", w: ["niet waar"] },
      "De Rijn komt vanuit België ons land binnen.": { a: "niet waar", w: ["waar"] },
      "Rotterdam heeft een grote haven.": { a: "waar", w: ["niet waar"] },
      "De Maas stroomt van de Noordzee naar België.": { a: "niet waar", w: ["waar"] },
      "Rotterdam is groter dan de hoofdstad van Zuid-Holland.": { a: "waar", w: ["niet waar"] },
      "Assen ligt noordelijker dan Zwolle.": { a: "waar", w: ["niet waar"] },
      "Een schip kan over de Rijn van Duitsland naar Nederland varen.": { a: "waar", w: ["niet waar"] },
      "Den Haag ligt dichter bij zee dan Utrecht.": { a: "waar", w: ["niet waar"] },
      "De hoofdstad van een provincie is ook de grootste stad.": { a: "niet waar", w: ["waar"] },
      "Leeuwarden ligt zuidelijker dan Arnhem.": { a: "niet waar", w: ["waar"] },
      "Amsterdam is de hoofdstad, dus de regering werkt daar.": { a: "niet waar", w: ["waar"] },
      "Middelburg ligt aan het IJsselmeer.": { a: "niet waar", w: ["waar"] },
      "Maastricht ligt zuidelijker dan Eindhoven.": { a: "waar", w: ["niet waar"] }
    },
    "cell|Schrijf de hoofdstad op.": {
      "Zuid-Holland – hoofdstad": { a: "Den Haag" },
      "Overijssel – hoofdstad": { a: "Zwolle" },
      "Limburg – hoofdstad": { a: "Maastricht" },
      "Gelderland – hoofdstad": { a: "Arnhem" },
      "Noord-Holland – hoofdstad": { a: "Haarlem" },
      "Drenthe – hoofdstad": { a: "Assen" },
      "Noord-Brabant – hoofdstad": { a: "’s-Hertogenbosch" },
      "Friesland – hoofdstad": { a: "Leeuwarden" },
      "Flevoland – hoofdstad": { a: "Lelystad" },
      "Zeeland – hoofdstad": { a: "Middelburg" }
    },
  },
  "G3-076": {
    "match|Wat betekent dit bord? Trek een lijn.": {
      "#nl3-xb-voorrang": { a: "Je moet voorrang geven." },
      "#nl3-xb-voetpad": { a: "Hier lopen voetgangers." },
      "#nl3-xb-uitgezonderd": { a: "Dit bord geldt niet voor fietsers." },
      "#nl3-xb-voorrangsweg": { a: "Jij rijdt op een voorrangsweg." },
      "#nl3-xb-fietspad": { a: "Hier moet je op het fietspad rijden." },
      "#nl3-xb-stop": { a: "Je moet stoppen en voorrang geven." },
      "#nl3-xb-inrijden": { a: "Je mag hier niet in rijden." }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Haaientanden op de weg wijzen een oversteekplaats aan.": { a: "niet waar", w: ["waar"] },
      "Een fietser is een bestuurder.": { a: "waar", w: ["niet waar"] },
      "Bij een stopbord moet je echt stilstaan.": { a: "waar", w: ["niet waar"] },
      "Een tram gaat voor een fietser.": { a: "waar", w: ["niet waar"] },
      "Kijk links, rechts en nog eens links voor je oversteekt.": { a: "waar", w: ["niet waar"] },
      "Links gaat voor rechts.": { a: "niet waar", w: ["waar"] },
      "Als je voorrang hebt, kun je doorrijden zonder te kijken.": { a: "niet waar", w: ["waar"] },
      "Een auto is groter en mag dus eerst.": { a: "niet waar", w: ["waar"] },
      "Wie het hardst rijdt, gaat voor.": { a: "niet waar", w: ["waar"] },
      "Je steekt je hand uit als je gaat afslaan.": { a: "waar", w: ["niet waar"] }
    },
  },
  "G3-080": {
    "match|Wie doet wat? Trek een lijn.": {
      "de kraanmachinist": { a: "tilt containers van het schip" },
      "de douanier": { a: "controleert wat het land in komt" },
      "de sleepbootkapitein": { a: "trekt en duwt grote schepen" },
      "de loods": { a: "helpt de kapitein veilig de haven in" },
      "de binnenvaartschipper": { a: "brengt lading over de rivier verder" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "’s Nachts ligt de haven stil.": { a: "niet waar", w: ["waar"] },
      "De haven van Rotterdam ligt aan de Waddenzee.": { a: "niet waar", w: ["waar"] },
      "In de haven werken mensen dag en nacht.": { a: "waar", w: ["niet waar"] },
      "In de haven werken vooral vissers.": { a: "niet waar", w: ["waar"] },
      "De Nieuwe Waterweg verbindt de haven met zee.": { a: "waar", w: ["niet waar"] },
      "Veel lading gaat verder over de Rijn.": { a: "waar", w: ["niet waar"] },
      "Een container is een soort boot.": { a: "niet waar", w: ["waar"] },
      "De meeste spullen uit de schepen blijven in Rotterdam.": { a: "niet waar", w: ["waar"] },
      "Rotterdam heeft de grootste haven van Europa.": { a: "waar", w: ["niet waar"] },
      "Elke container heeft een eigen nummer.": { a: "waar", w: ["niet waar"] }
    },
    "letters|De reis van een fiets. Nummer van 1 tot 6.": {
      "De winkel pakt de fietsen uit.": { a: "6" },
      "In Azië gaat een container vol fietsen het schip op.": { a: "1" },
      "Een binnenschip vaart ermee over de Waal.": { a: "5" },
      "Het schip vaart weken over zee.": { a: "2" },
      "Een loods komt aan boord bij Rotterdam.": { a: "3" },
      "Een kraan tilt de container op de kade.": { a: "4" }
    },
    "ask|Wat heeft een haven voor grote schepen nodig?": {
      "": { a: "diep water", w: ["een zandstrand","warm water"] }
    },
    "ask|Waarom is een container zo handig?": {
      "": { a: "Hij past op een schip, een trein en een vrachtwagen.", w: ["Hij is van hout en dus licht.","Hij drijft, dus er is geen schip voor nodig."] }
    },
    "ask|Waarom komt er een loods aan boord?": {
      "": { a: "Hij kent het water bij de haven heel goed.", w: ["Hij controleert of er genoeg eten aan boord is.","Hij betaalt voor de lading."] }
    },
  },
  "G3-598": {
    "match|Welk dier zit hier verstopt? Trek een lijn.": {
      "#nl1-sy5-cachlievre": { a: "een haas op kale grond" },
      "#nl1-sy5-cachpapillon": { a: "een nachtvlinder op boomschors" },
      "#nl1-sy5-cachgrenouille": { a: "een kikker tussen groen blad" },
      "#nl1-sy5-cachsole": { a: "een platvis op zand" },
      "#nl1-sy5-cachperdrix": { a: "een patrijs in dor gras" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een witte haas is op donkere aarde moeilijk te zien.": { a: "niet waar", w: ["waar"] },
      "Sommige hazen krijgen in de winter een witte vacht.": { a: "waar", w: ["niet waar"] },
      "De felle kleuren van een wesp zijn een schutkleur.": { a: "niet waar", w: ["waar"] },
      "Grote dieren hebben een felle kleur.": { a: "niet waar", w: ["waar"] },
      "Een schutkleur werkt op een andere plek net zo goed.": { a: "niet waar", w: ["waar"] },
      "Ook een roofdier heeft voordeel van een schutkleur.": { a: "waar", w: ["niet waar"] },
      "De jongen van de grutto zijn bruin en gestreept als dor gras.": { a: "waar", w: ["niet waar"] },
      "Een dier kiest zelf welke kleur zijn vacht krijgt.": { a: "niet waar", w: ["waar"] },
      "Voor een schutkleur moet het dier wel stilzitten.": { a: "waar", w: ["niet waar"] },
      "Ook een tijger heeft een schutkleur.": { a: "waar", w: ["niet waar"] }
    },
    "sort|Valt het dier hier op of niet? Kruis aan.": {
      "een wesp op een witte bloem": { a: "valt op", w: ["valt niet op"] },
      "een haas op de akker": { a: "valt niet op", w: ["valt op"] },
      "een mannetjespauw op het gras": { a: "valt op", w: ["valt niet op"] },
      "een groene kikker in het riet": { a: "valt niet op", w: ["valt op"] },
      "een lieveheersbeestje op een blad": { a: "valt op", w: ["valt niet op"] },
      "een vuursalamander op mos": { a: "valt op", w: ["valt niet op"] },
      "een zwaan op donker water": { a: "valt op", w: ["valt niet op"] },
      "een wandelende tak op een struik": { a: "valt niet op", w: ["valt op"] },
      "een schol op het zand": { a: "valt niet op", w: ["valt op"] },
      "een nachtvlinder op boomschors": { a: "valt niet op", w: ["valt op"] }
    },
  },
  "G3-226": {
    "match|Zoek het diertje op. Trek een lijn.": {
      "#trollslandelarv": { a: "libellenlarve: zes poten en grote ogen" },
      "#grodyngel": { a: "kikkervisje: rond lijf met een staart" },
      "#nl1-oy5-gerris": { a: "schaatsenrijder: loopt op het water" },
      "#nl2-stekelbaars": { a: "stekelbaars: vis met stekels op de rug" },
      "#nl1-ox3-salamander": { a: "salamander: vier poten en een lange staart" }
    },
    "ask|Veilig scheppen. Kruis aan.": {
      "Waar zet je de bak met diertjes neer?": { a: "in de schaduw van een boom", w: ["in de volle zon, dan zie je alles beter","midden op het pad"] },
      "Hoe schep je het veiligst?": { a: "op je knieën, met een volwassene erbij", w: ["staand op de rand, zodat je dieper kunt scheppen","alleen, dan schrikken de diertjes minder"] },
      "Hoe beweeg je het net?": { a: "rustig heen en weer door de waterplanten", w: ["stevig door de modder op de bodem","snel boven het water heen en weer"] },
      "Wat doe je na het kijken?": { a: "de diertjes terugzetten in de sloot", w: ["ze mee naar huis nemen in een pot","de bak leeggooien in het gras"] },
      "Wat doe je als je klaar bent?": { a: "je handen wassen", w: ["je handen aan je broek afvegen","meteen een appel eten"] }
    },
    "fill|Kijk naar het plaatje en lees het kenmerk. Schrijf de naam.": {
      "rond lijf met een staart, geen poten: #grodyngel": { a: "kikkervisje" },
      "zes poten, loopt op het water: #nl1-oy5-gerris": { a: "schaatsenrijder" },
      "vier poten en een staart: #nl1-ox3-salamander": { a: "salamander" },
      "vinnen en stekels: #nl2-stekelbaars": { a: "stekelbaars" },
      "zes poten, leeft onder water: #trollslandelarv": { a: "libellenlarve" }
    },
    "cell|Lees de grafiek en reken.": {
      "Hoeveel meer waterslakken dan salamanders zijn er? – antwoord": { a: "7" }
    },
  },
  "G3-584": {
    "tf|Waar of niet waar? Kruis aan.": {
      "In vochtige lucht lukt de proef minder goed.": { a: "waar", w: ["niet waar"] },
      "Je haren kunnen naar de ballon toe gaan staan.": { a: "waar", w: ["niet waar"] },
      "Door te wrijven krijgt de ballon een lading.": { a: "waar", w: ["niet waar"] },
      "Een ballon blijft voor altijd geladen.": { a: "niet waar", w: ["waar"] },
      "Hoe natter je haar, hoe beter de proef lukt.": { a: "niet waar", w: ["waar"] },
      "Een opgewreven ballon kan tegen de muur blijven hangen.": { a: "waar", w: ["niet waar"] },
      "Een opgewreven ballon trekt papiersnippers aan.": { a: "waar", w: ["niet waar"] },
      "De ballon trekt snippers aan omdat hij plakt.": { a: "niet waar", w: ["waar"] },
      "Een opgewreven ballon is een magneet geworden.": { a: "niet waar", w: ["waar"] },
      "Een opgewreven ballon duwt papiersnippers weg.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Statische elektriciteit om je heen. Kruis aan.": {
      "Je haren staan recht overeind na het springen op de trampoline. Waardoor?": { a: "Ze hebben allemaal dezelfde lading gekregen.", w: ["Ze zijn nat geworden van het zweten.","De wind blaast ze steeds omhoog."] },
      "Je trekt een wollen trui uit en het knettert. Wat is dat?": { a: "kleine vonkjes van statische elektriciteit", w: ["draadjes wol die een voor een kapotgaan","warme lucht die uit de trui ontsnapt"] },
      "Je raakt een deurklink aan en voelt een prikje. Wat is dat?": { a: "een heel klein schokje", w: ["een scherp randje aan de klink","kou die je huid even prikt"] },
      "Twee kinderen wrijven elk een ballon over een trui. Wat doen de ballonnen?": { a: "Ze duwen elkaar een beetje weg.", w: ["Ze plakken aan elkaar.","Ze gaan samen omhoog."] }
    },
    "ask|Lees de tekst en denk na. Kruis aan.": {
      "Wat botst er in de wolk tegen elkaar?": { a: "ijskorrels en druppels", w: ["warme lucht en koude lucht","zandkorrels en stof van de grond"] },
      "Wat is de donder?": { a: "de klap van lucht die heel heet wordt", w: ["twee dikke wolken die tegen elkaar botsen","harde regen die op de grond klettert"] },
      "Je trekt een wollen trui uit en het knettert. Wat is dat?": { a: "kleine vonkjes van statische elektriciteit", w: ["draadjes wol die een voor een kapotgaan","warme lucht die uit de trui ontsnapt"] },
      "Je haren staan recht overeind na het springen op de trampoline. Waardoor?": { a: "Ze hebben allemaal dezelfde lading gekregen.", w: ["Ze zijn nat geworden van het zweten.","De wind blaast ze steeds omhoog."] }
    },
  },
  "G3-916": {
    "match|Wat stelt elk ding in het model voor? Trek een lijn.": {
      "een knikker om de sinaasappel": { a: "de maan die om de aarde gaat" },
      "een sterke lamp": { a: "de zon, want die geeft licht" },
      "een sinaasappel die ronddraait": { a: "de aarde met dag en nacht" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Als het bij ons dag is, is het overal dag.": { a: "niet waar", w: ["waar"] },
      "De maan kaatst het licht van de zon terug.": { a: "waar", w: ["niet waar"] },
      "De maan draait om de aarde.": { a: "waar", w: ["niet waar"] },
      "Aan de kant van de zon is het dag.": { a: "waar", w: ["niet waar"] },
      "De aarde draait om de zon.": { a: "waar", w: ["niet waar"] },
      "De aarde staat stil.": { a: "niet waar", w: ["waar"] },
      "De zon is veel groter dan de aarde.": { a: "waar", w: ["niet waar"] },
      "De maan maakt zelf licht.": { a: "niet waar", w: ["waar"] },
      "De zon gaat in één dag om de aarde heen.": { a: "niet waar", w: ["waar"] },
      "De maan is groter dan de zon.": { a: "niet waar", w: ["waar"] }
    },
    "sort|Hoe lang duurt het ongeveer? Kruis aan.": {
      "Van volle maan tot de volgende volle maan.": { a: "vier weken", w: ["een dag","een jaar"] },
      "Het wordt licht, donker en weer licht.": { a: "een dag", w: ["vier weken","een jaar"] },
      "De aarde draait één keer om haar as.": { a: "een dag", w: ["vier weken","een jaar"] },
      "Lente, zomer, herfst en winter gaan voorbij.": { a: "een jaar", w: ["een dag","vier weken"] },
      "De maan gaat één keer om de aarde.": { a: "vier weken", w: ["een dag","een jaar"] },
      "De aarde gaat één keer om de zon.": { a: "een jaar", w: ["een dag","vier weken"] }
    },
    "ask|Je bent de aarde in het model. Wat doe je om dag en nacht te laten zien?": {
      "": { a: "Je draait rond op je plek.", w: ["Je loopt in een grote cirkel om de lamp heen.","Je doet de lamp steeds aan en uit."] }
    },
    "ask|Waarom zien we de maan niet elke nacht even groot verlicht?": {
      "": { a: "We zien steeds een ander stuk van de kant met zonlicht.", w: ["De schaduw van de aarde schuift elke nacht een stukje over de maan.","De maan krimpt en groeit elke maand een beetje."] }
    },
    "ask|Wat zou je zien als de aarde niet om haar as draaide?": {
      "": { a: "Aan één kant van de aarde bleef het heel lang licht.", w: ["Dag en nacht zouden sneller wisselen dan nu.","De seizoenen zouden elke week veranderen."] }
    },
    "sort|Dit zie je in het model. Is dit in het echt ook zo?": {
      "De maan is van glas.": { a: "nee", w: ["ja"] },
      "De lamp geeft licht, net als de zon.": { a: "ja", w: ["nee"] },
      "De knikker is heel dicht bij de lamp.": { a: "nee", w: ["ja"] },
      "De knikker gaat om de sinaasappel heen.": { a: "ja", w: ["nee"] },
      "De sinaasappel zit vast aan een prikker.": { a: "nee", w: ["ja"] },
      "De lamp is even groot als de sinaasappel.": { a: "nee", w: ["ja"] },
      "Eén kant van de sinaasappel is donker.": { a: "ja", w: ["nee"] },
      "De sinaasappel draait rond.": { a: "ja", w: ["nee"] }
    },
  },
  "G3-903": {
    "ask|Waar is het op een julimiddag gemiddeld het koelst?": {
      "": { a: "in Den Helder", w: ["in De Bilt","in Maastricht"] }
    },
    "ask|Waar is het op een julimiddag gemiddeld het warmst?": {
      "": { a: "in Maastricht", w: ["in Den Helder","in Eelde"] }
    },
    "ask|Lees de tabel. Kruis aan.": {
      "Waar valt de meeste regen?": { a: "in De Bilt", w: ["in Maastricht","in Den Helder"] },
      "Waar schijnt de zon het meest?": { a: "in Den Helder", w: ["in De Bilt","in Eelde"] },
      "Waar is het op een julimiddag gemiddeld het warmst?": { a: "in Maastricht", w: ["in Den Helder","in Eelde"] },
      "Waar is het op een julimiddag gemiddeld het koelst?": { a: "in Den Helder", w: ["in De Bilt","in Maastricht"] },
      "Waar schijnt de zon het minst?": { a: "in Eelde", w: ["in Maastricht","in Den Helder"] },
      "Waar valt de minste regen?": { a: "in Maastricht", w: ["in De Bilt","in Eelde"] }
    },
    "cell|Reken uit.": {
      "Hoeveel mm regen valt er in De Bilt meer dan in Maastricht? – antwoord": { a: "90 mm" },
      "Hoeveel uur zon heeft Den Helder meer dan De Bilt? – antwoord": { a: "180 uur" },
      "Hoeveel mm regen valt er in Eelde meer dan in Maastricht? – antwoord": { a: "40 mm" },
      "Hoeveel uur zon heeft Den Helder meer dan Maastricht? – antwoord": { a: "190 uur" },
      "Hoeveel mm regen valt er in De Bilt meer dan in Den Helder? – antwoord": { a: "60 mm" }
    },
    "cell|Vergelijk Den Helder (aan zee) en Eelde (verder van zee).": {
      "Waar is het in juli koeler? – antwoord": { a: "Den Helder" },
      "Hoeveel graden scheelt het in juli? – antwoord": { a: "2 graden" }
    },
    "ask|Wat is een gemiddelde?": {
      "": { a: "een getal dat vele jaren samenvat", w: ["het weer van vandaag","de hoogste temperatuur ooit"] }
    },
    "ask|Waardoor is de winter aan zee zachter?": {
      "": { a: "De zee houdt warmte lang vast.", w: ["Aan zee is het in de winter langer licht.","Het zout in zee geeft warmte af."] }
    },
    "ask|Waarom is het in de zomer aan zee vaak fris?": {
      "": { a: "Het zeewater warmt maar langzaam op.", w: ["Het strand ligt veel hoger dan de rest van het land.","De zon schijnt er in de zomer minder lang."] }
    },
  },
  "G3-215": {
    "match|Wat is de taak van dit deel? Trek een lijn.": {
      "de schedel": { a: "je hersenen beschermen" },
      "de vingerkootjes": { a: "met je hand iets vastpakken" },
      "de wervelkolom": { a: "je rug rechtop houden" },
      "de ribben": { a: "je hart en longen beschermen" },
      "het dijbeen": { a: "je bovenbeen stevig maken" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een spier kan duwen en trekken.": { a: "niet waar", w: ["waar"] },
      "Een gebroken bot blijft gebroken.": { a: "niet waar", w: ["waar"] },
      "Een spier zit met een pees aan het bot vast.": { a: "waar", w: ["niet waar"] },
      "Botten zijn dood, net als steen.": { a: "niet waar", w: ["waar"] },
      "Je elleboog is een spier.": { a: "niet waar", w: ["waar"] },
      "In je knie zit een gewricht.": { a: "waar", w: ["niet waar"] },
      "Je tong is een bot.": { a: "niet waar", w: ["waar"] },
      "Botten groeien mee als jij groeit.": { a: "waar", w: ["niet waar"] },
      "Je spieren laten je botten bewegen.": { a: "waar", w: ["niet waar"] },
      "Je hart is ook een spier.": { a: "waar", w: ["niet waar"] }
    },
    "sort|Bot, gewricht of spier? Kruis aan.": {
      "het dijbeen": { a: "bot", w: ["gewricht","spier"] },
      "het scheenbeen": { a: "bot", w: ["gewricht","spier"] },
      "je hart": { a: "spier", w: ["bot","gewricht"] },
      "de enkel": { a: "gewricht", w: ["bot","spier"] },
      "de biceps": { a: "spier", w: ["bot","gewricht"] },
      "een rib": { a: "bot", w: ["gewricht","spier"] },
      "de knie": { a: "gewricht", w: ["bot","spier"] },
      "de schedel": { a: "bot", w: ["gewricht","spier"] },
      "de schouder": { a: "gewricht", w: ["bot","spier"] },
      "de kuit": { a: "spier", w: ["bot","gewricht"] },
      "de elleboog": { a: "gewricht", w: ["bot","spier"] }
    },
    "ask|Lees de tekst. Kruis aan.": {
      "Je maakt je arm recht. Welke spier trekt?": { a: "de strekspier", w: ["de buigspier","de kuit"] },
      "Je buigt je arm. Welke spier wordt korter en dikker?": { a: "de buigspier", w: ["de strekspier","geen van beide"] },
      "Waarom heb je voor je arm twee spieren nodig?": { a: "Een spier kan alleen trekken.", w: ["Eén spier kan je arm niet dragen.","De tweede spier is er voor als je moe bent."] }
    },
    "ask|Waarom kan je knie maar twee kanten op en je schouder alle kanten?": {
      "": { a: "Ze hebben een ander soort gewricht.", w: ["Je knie heeft geen spieren die eraan trekken.","Je schouder zit hoger dan je knie."] }
    },
    "ask|Wat zou er gebeuren als je geen botten had?": {
      "": { a: "Je zou niet rechtop kunnen staan.", w: ["Je zou sneller kunnen rennen, want je was lichter.","Je spieren zouden je dragen."] }
    },
    "ask|Je arm zit zes weken in het gips. Daarna is hij dunner. Hoe komt dat?": {
      "": { a: "De spieren deden bijna niets.", w: ["Het gips drukte het bot plat.","Het bot kreeg geen lucht en kromp een stuk."] }
    },
    "ask|Zoë zegt: “Een spier duwt een bot weg.” Wat is juist?": {
      "": { a: "Een spier trekt aan een bot.", w: ["Een bot trekt aan een spier.","Een spier duwt alleen als je heel sterk bent."] }
    },
  },
  "G3-212": {
    "sort|Welk zintuig gebruik je het meest? Kruis aan.": {
      "Je leest een verkeersbord.": { a: "zien", w: ["horen","voelen"] },
      "De juf leest een verhaal voor.": { a: "horen", w: ["zien","voelen"] },
      "Je merkt dat het badwater te heet is.": { a: "voelen", w: ["zien","horen"] },
      "Het verkeerslicht springt op rood.": { a: "zien", w: ["horen","voelen"] },
      "Je pakt in het donker je knuffel.": { a: "voelen", w: ["zien","horen"] },
      "In de andere kamer gaat de telefoon.": { a: "horen", w: ["zien","voelen"] },
      "Je merkt een fietsbel achter je op.": { a: "horen", w: ["zien","voelen"] },
      "Je herkent iemand aan zijn gezicht.": { a: "zien", w: ["horen","voelen"] },
      "Er zit een steentje in je schoen.": { a: "voelen", w: ["zien","horen"] }
    },
    "match|Waar helpt dit bij? Trek een lijn.": {
      "een witte stok met rode banden": { a: "de weg vooruit aftasten" },
      "gebarentaal": { a: "praten met je handen en je gezicht" },
      "een hoortoestel": { a: "geluid harder en duidelijker maken" },
      "braille": { a: "letters lezen met je vingers" },
      "een bril": { a: "een wazig beeld scherp maken" }
    },
    "match|Wat is het? Trek een lijn.": {
      "braille": { a: "letters lezen met je vingers" },
      "een hoortoestel": { a: "geluid harder en duidelijker maken" },
      "een bril": { a: "een wazig beeld scherp maken" },
      "een witte stok met rode banden": { a: "de weg vooruit aftasten" },
      "gebarentaal": { a: "praten met je handen en je gezicht" }
    },
    "ask|Wat doe je? Kruis aan.": {
      "Een geleidehond met een tuig loopt voorbij. Wat doe je?": { a: "De hond met rust laten.", w: ["De hond een koekje geven.","De hond even roepen."] },
      "Je ziet bij een zebrapad iemand met een witte stok. Wat doe je?": { a: "Je vraagt of je kunt helpen.", w: ["Je pakt de stok vast.","Je duwt de persoon naar de overkant."] },
      "Waarvoor zijn de ribbels op de stoep bij de bushalte?": { a: "Blinde mensen voelen er de weg mee.", w: ["Fietsers stoppen er sneller door.","Het regenwater loopt er weg."] },
      "Een klasgenoot met een hoortoestel verstaat je niet. Wat helpt?": { a: "hem aankijken en duidelijk praten", w: ["heel hard in zijn oor roepen","achter hem gaan staan"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Bas kijkt in de pauze meestal toe.": { a: "niet waar", w: ["waar"] },
      "Bas vergroot letters op zijn tablet.": { a: "waar", w: ["niet waar"] },
      "Bas vindt het fijn als je hem zomaar vastpakt.": { a: "niet waar", w: ["waar"] },
      "Bas zit in groep 8.": { a: "niet waar", w: ["waar"] },
      "Bas zit vooraan in de klas.": { a: "waar", w: ["niet waar"] },
      "De bal van Bas geeft licht.": { a: "niet waar", w: ["waar"] },
      "Bas wil dat je eerst vraagt of hij hulp nodig heeft.": { a: "waar", w: ["niet waar"] },
      "Bas doet mee in de pauze.": { a: "waar", w: ["niet waar"] },
      "Bas zit achter in de klas.": { a: "niet waar", w: ["waar"] },
      "Bas gebruikt zijn oren bij het voetballen.": { a: "waar", w: ["niet waar"] }
    },
    "ask|Een klasgenoot met een hoortoestel verstaat je niet. Wat helpt?": {
      "": { a: "hem aankijken en duidelijk praten", w: ["heel hard in zijn oor roepen","achter hem gaan staan"] }
    },
    "ask|Je ziet bij een zebrapad iemand met een witte stok. Wat doe je?": {
      "": { a: "Je vraagt of je kunt helpen.", w: ["Je pakt de stok vast.","Je duwt de persoon naar de overkant."] }
    },
    "ask|Waarvoor zijn de ribbels op de stoep bij de bushalte?": {
      "": { a: "Blinde mensen voelen er de weg mee.", w: ["Fietsers stoppen er sneller door.","Het regenwater loopt er weg."] }
    },
    "ask|Een geleidehond met een tuig loopt voorbij. Wat doe je?": {
      "": { a: "De hond met rust laten.", w: ["De hond een koekje geven.","De hond even roepen."] }
    },
  },
  "G3-919": {
    "sort|Wat is het? Kruis aan.": {
      "een reep chocola #nl1-ox2-chokladfast": { a: "vast", w: ["vloeibaar","gas"] },
      "olie #nl1-ox3-matolja": { a: "vloeibaar", w: ["vast","gas"] },
      "melk #nl1-op-mjolk": { a: "vloeibaar", w: ["vast","gas"] },
      "een blokje hout #nl1-oy6-cubebois": { a: "vast", w: ["vloeibaar","gas"] },
      "de belletjes in priklimonade #nl1-ox3-bubbelvatten": { a: "gas", w: ["vast","vloeibaar"] },
      "de lucht in een ballon #nl1-ox3-ballong": { a: "gas", w: ["vast","vloeibaar"] },
      "een steen #nl1-oy1-caillou": { a: "vast", w: ["vloeibaar","gas"] },
      "limonade #nl1-om-limonade": { a: "vloeibaar", w: ["vast","gas"] },
      "een spijker #nl1-ox3-spik": { a: "vast", w: ["vloeibaar","gas"] },
      "water #nl1-oy1-eau": { a: "vloeibaar", w: ["vast","gas"] },
      "lucht": { a: "gas", w: ["vast","vloeibaar"] },
      "azijn": { a: "vloeibaar", w: ["vast","gas"] },
      "aardgas": { a: "gas", w: ["vast","vloeibaar"] },
      "glas": { a: "vast", w: ["vloeibaar","gas"] },
      "steenkool": { a: "vast", w: ["vloeibaar","gas"] },
      "waterdamp": { a: "gas", w: ["vast","vloeibaar"] },
      "honing": { a: "vloeibaar", w: ["vast","gas"] },
      "een ijsblokje": { a: "vast", w: ["vloeibaar","gas"] },
      "ijzer": { a: "vast", w: ["vloeibaar","gas"] },
      "regenwater": { a: "vloeibaar", w: ["vast","gas"] },
      "zuurstof": { a: "gas", w: ["vast","vloeibaar"] },
      "inkt": { a: "vloeibaar", w: ["vast","gas"] },
      "helium in een ballon": { a: "gas", w: ["vast","vloeibaar"] },
      "kaarsvet dat hard is": { a: "vast", w: ["vloeibaar","gas"] },
      "gesmolten chocola": { a: "vloeibaar", w: ["vast","gas"] },
      "de lucht in een voetbal": { a: "gas", w: ["vast","vloeibaar"] },
      "shampoo": { a: "vloeibaar", w: ["vast","gas"] },
      "een baksteen": { a: "vast", w: ["vloeibaar","gas"] },
      "een gouden ring": { a: "vast", w: ["vloeibaar","gas"] },
      "de lucht in een luchtbed": { a: "gas", w: ["vast","vloeibaar"] },
      "een glazen knikker": { a: "vast", w: ["vloeibaar","gas"] },
      "een houten lat": { a: "vast", w: ["vloeibaar","gas"] },
      "de lucht in een fietsband": { a: "gas", w: ["vast","vloeibaar"] },
      "appelsap": { a: "vloeibaar", w: ["vast","gas"] },
      "een kiezelsteen": { a: "vast", w: ["vloeibaar","gas"] },
      "benzine": { a: "vloeibaar", w: ["vast","gas"] },
      "het gas in een ballon": { a: "gas", w: ["vast","vloeibaar"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een vloeistof neemt de vorm van het glas aan.": { a: "waar", w: ["niet waar"] },
      "Een gas verspreidt zich door de hele kamer.": { a: "waar", w: ["niet waar"] },
      "Een steen neemt de vorm van de emmer aan.": { a: "niet waar", w: ["waar"] },
      "Een ijsblokje is een gas.": { a: "niet waar", w: ["waar"] },
      "Water kan vast, vloeibaar of gas zijn.": { a: "waar", w: ["niet waar"] },
      "Een vloeistof houdt in elk glas dezelfde vorm.": { a: "niet waar", w: ["waar"] },
      "Honing is een vaste stof omdat hij langzaam stroomt.": { a: "niet waar", w: ["waar"] },
      "Een vaste stof houdt zijn eigen vorm.": { a: "waar", w: ["niet waar"] },
      "Van bevroren sap maak je een waterijsje.": { a: "waar", w: ["niet waar"] },
      "Een gas kun je zien en vastpakken.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Je opent een fles parfum. Even later ruikt de hele klas het. Waarom?": {
      "": { a: "Een gas verspreidt zich overal.", w: ["De vloeistof kruipt langs de muren omhoog.","Het glas geeft de geur aan de tafel door."] }
    },
    "ask|Je giet melk uit een pak in een kom. Wat verandert er?": {
      "": { a: "de vorm die de melk heeft", w: ["de hoeveelheid melk","de kleur van de melk"] }
    },
    "ask|Zand kun je schenken. Waarom is zand toch een vaste stof?": {
      "": { a: "Elke korrel houdt zijn eigen vorm.", w: ["Zand is droog, een vloeistof is nat.","Zand is zwaarder dan water."] }
    },
    "ask|In een volle fles limonade zitten belletjes. Wat zit er in die belletjes?": {
      "": { a: "een gas", w: ["een vaste stof","heel licht water"] }
    },
    "ask|Je blaast een ballon op en laat hem los. Wat bewijst dat?": {
      "": { a: "Lucht neemt plaats in en kan duwen.", w: ["Lucht is een vaste stof zolang de ballon dicht is.","Lucht is zwaarder dan rubber."] }
    },
    "ask|Waarom kun je een plank niet in een fles schenken?": {
      "": { a: "Een vaste stof houdt zijn eigen vorm.", w: ["Hout is lichter dan glas.","Hout neemt de vorm van de fles aan."] }
    },
    "ask|Een blok ijs heeft een eigen vorm, water niet. Wat is er anders?": {
      "": { a: "IJs is vast en water is vloeibaar.", w: ["IJs is een andere stof dan water.","IJs heeft een vorm omdat het zwaarder is dan water."] }
    },
  },
  "G3-886": {
    "sort|Mag dit door de wc? Kruis aan.": {
      "een pleister": { a: "nee", w: ["ja"] },
      "een vochtig doekje": { a: "nee", w: ["ja"] },
      "poep": { a: "ja", w: ["nee"] },
      "haren uit de borstel": { a: "nee", w: ["ja"] },
      "wattenstaafjes": { a: "nee", w: ["ja"] },
      "wc-papier": { a: "ja", w: ["nee"] },
      "plas": { a: "ja", w: ["nee"] },
      "kauwgom": { a: "nee", w: ["ja"] }
    },
    "match|Waar hoort het? Trek een lijn.": {
      "een restje verf #nl3-xverfblik": { a: "een inleverpunt voor chemisch afval" },
      "oude medicijnen #nl1-oy6-sirop": { a: "de apotheek" },
      "gebruikte frituurolie #nl1-ox3-matolja": { a: "de gele vetcontainer" },
      "een gebruikte pleister #nl1-ox3-plaster": { a: "het restafval thuis" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een batterij mag je in de sloot gooien.": { a: "niet waar", w: ["waar"] },
      "Medicijnen in het water zijn moeilijk weg te halen.": { a: "waar", w: ["niet waar"] },
      "Een vochtig doekje kan het riool verstoppen.": { a: "waar", w: ["niet waar"] },
      "Een sloot maakt verf vanzelf onschadelijk.": { a: "niet waar", w: ["waar"] },
      "Vochtige doekjes lossen op als suiker.": { a: "niet waar", w: ["waar"] },
      "Wc-papier valt in water uit elkaar.": { a: "waar", w: ["niet waar"] },
      "Vuil water uit het riool wordt eerst gezuiverd.": { a: "waar", w: ["niet waar"] },
      "Frituurvet mag je door de gootsteen spoelen.": { a: "niet waar", w: ["waar"] },
      "Olie in de sloot is slecht voor vissen en eenden.": { a: "waar", w: ["niet waar"] },
      "Vuil water uit de wc gaat zonder te zuiveren naar de kraan.": { a: "niet waar", w: ["waar"] }
    },
    "letters|Volg het water uit de wc. Nummer van 1 tot 5.": {
      "Het schone water stroomt in de rivier.": { a: "5" },
      "Het vuile water stroomt door het riool.": { a: "2" },
      "In de zuivering houdt een rooster grof afval tegen.": { a: "3" },
      "Je spoelt de wc door.": { a: "1" },
      "Bacteriën eten het vuil in het water op.": { a: "4" }
    },
    "ask|Wie maakt het water uit het riool schoon voordat het in de rivier komt?": {
      "": { a: "het waterschap", w: ["de brandweer van de gemeente","de loodgieter uit de buurt"] }
    },
    "ask|Waarom wordt frituurvet in de afvoer een probleem?": {
      "": { a: "Het stolt en plakt de buis dicht.", w: ["Het maakt het water zoet.","Het maakt gaten in de buis."] }
    },
    "ask|Op een pak doekjes staat: “doorspoelbaar”. Wat doe je?": {
      "": { a: "Ik gooi ze in de afvalbak.", w: ["Ik spoel ze één voor één door.","Ik spoel ze ’s nachts door."] }
    },
  },
  "G3-600": {
    "match|Wat is het? Trek een lijn.": {
      "#nl1-oy4-poissonfossile": { a: "vis met graten in steen" },
      "#nl1-oy4-fougere": { a: "afdruk van een varen" },
      "#nl1-oy4-ammonite": { a: "ammoniet, een inktvis met een schelp" },
      "#nl1-oy4-trilobite": { a: "trilobiet, een zeedier met een pantser" }
    },
    "letters|Hoe ontstaat een fossiel? Nummer van 1 tot 4.": {
      "Een dier sterft en zakt naar de bodem.": { a: "1" },
      "Veel later vindt iemand het fossiel.": { a: "4" },
      "Er komt een laag modder overheen.": { a: "2" },
      "De harde delen worden langzaam steen.": { a: "3" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een fossiel kan een afdruk van een blad zijn.": { a: "waar", w: ["niet waar"] },
      "De mosasaurus leefde tegelijk met de mammoet.": { a: "niet waar", w: ["waar"] },
      "Schelpen en botten blijven langer bewaard dan huid.": { a: "waar", w: ["niet waar"] },
      "Aan tanden zie je wat een dier at.": { a: "waar", w: ["niet waar"] },
      "De meeste dieren worden na hun dood een fossiel.": { a: "niet waar", w: ["waar"] },
      "Elk fossiel is een spoor van iets wat ooit leefde.": { a: "waar", w: ["niet waar"] },
      "Aan een bot zie je de kleur van de huid.": { a: "niet waar", w: ["waar"] },
      "Een fossiel ontstaat in een paar maanden.": { a: "niet waar", w: ["waar"] },
      "De mosasaurus leefde in zee.": { a: "waar", w: ["niet waar"] },
      "Voor een fossiel moet je naar een ver land reizen.": { a: "niet waar", w: ["waar"] },
      "Een bot in steen is jonger dan de speeltuin erboven.": { a: "niet waar", w: ["waar"] },
      "Een tand is heel hard en blijft dus langer bewaard dan huid.": { a: "waar", w: ["niet waar"] },
      "Een fossiel is een compleet dier, want losse stukken verdwijnen.": { a: "niet waar", w: ["waar"] },
      "Een dinosaurus kende mensen, want er zijn tekeningen van.": { a: "niet waar", w: ["waar"] },
      "Een afdruk van een varen vertelt dat daar ooit planten groeiden.": { a: "waar", w: ["niet waar"] },
      "Aan een voetspoor zie je dat een dier er heeft gelopen.": { a: "waar", w: ["niet waar"] },
      "Fossielen zitten in harde rots, want zand is te zacht.": { a: "niet waar", w: ["waar"] },
      "De kleur van een fossiel is de kleur die het dier had.": { a: "niet waar", w: ["waar"] },
      "Zachte dieren zoals wormen vind je zelden als fossiel, want ze vergaan snel.": { a: "waar", w: ["niet waar"] },
      "In Limburg vind je zeedieren in steen, want daar was ooit zee.": { a: "waar", w: ["niet waar"] }
    },
    "letters|Hoe werd de mosasaurus een fossiel? Nummer van 1 tot 4.": {
      "Veel later vindt iemand het fossiel.": { a: "4" },
      "De harde delen worden langzaam steen.": { a: "3" },
      "Een dier sterft en zakt naar de bodem.": { a: "1" },
      "Er komt een laag modder overheen.": { a: "2" }
    },
    "ask|Denk na. Kruis aan.": {
      "In de mergel bij Maastricht zitten zeedieren. Wat was daar vroeger?": { a: "een zee", w: ["een woestijn","een hoge berg"] },
      "Vissers vinden mammoetkiezen in hun netten op de Noordzee. Wat betekent dat?": { a: "De bodem van de zee was in de ijstijd land.", w: ["Mammoeten konden heel diep duiken.","De kiezen zijn eigenlijk van walvissen."] },
      "Een fossiel dier heeft lange, scherpe tanden. Wat at het waarschijnlijk?": { a: "vlees of vis", w: ["gras en zachte kruiden","bessen en noten"] },
      "Wat kun je aan een versteend bot bijna nooit zien?": { a: "de kleur van de vacht", w: ["de grootte van het bot","de vorm van het bot"] }
    },
  },
  "G3-422": {
    "cell|Wat doet de wip? Schrijf links, rechts of in evenwicht.": {
      "2 blokken op 4 – de wip": { a: "links" },
      "1 blok op 4 – de wip": { a: "rechts" },
      "4 blokken op 1 – de wip": { a: "in evenwicht" },
      "2 blokken op 3 – de wip": { a: "in evenwicht" },
      "2 blokken op 1 – de wip": { a: "rechts" },
      "1 blok op 3 – de wip": { a: "in evenwicht" },
      "3 blokken op 1 – de wip": { a: "rechts" },
      "2 blokken op 2 – de wip": { a: "in evenwicht" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Elke wip heeft een draaipunt.": { a: "waar", w: ["niet waar"] },
      "Hoe verder van het midden, hoe zwaarder iets meetelt.": { a: "waar", w: ["niet waar"] },
      "Bij het midden van de wip tel je even zwaar mee als aan het eind.": { a: "niet waar", w: ["waar"] },
      "Een grote hond bij het midden kan evenveel meetellen als een kleine hond aan het eind.": { a: "waar", w: ["niet waar"] },
      "Op een wip gaat de langste persoon omlaag.": { a: "niet waar", w: ["waar"] },
      "De kant met de meeste blokken gaat omlaag.": { a: "niet waar", w: ["waar"] },
      "Een blok in het midden trekt één kant omlaag.": { a: "niet waar", w: ["waar"] },
      "Een volwassene en een kind kunnen samen op een wip in evenwicht zitten.": { a: "waar", w: ["niet waar"] }
    },
    "cell|Breng de wip in evenwicht.": {
      "4 blokken op 1 – op welke plaats?": { a: "plaats 2" },
      "3 blokken op 2 – op welke plaats?": { a: "plaats 3" },
      "2 blokken op 3 – op welke plaats?": { a: "plaats 3" },
      "3 blokken op 4 – op welke plaats?": { a: "plaats 3" },
      "1 blok op 4 – op welke plaats?": { a: "plaats 2" },
      "4 blokken op 3 – op welke plaats?": { a: "plaats 4" },
      "2 blokken op 4 – op welke plaats?": { a: "plaats 2" },
      "2 blokken op 2 – op welke plaats?": { a: "plaats 4" }
    },
  },
  "G3-428": {
    "letters|Wat gebeurt er na elkaar? Nummer van 1 tot 5.": {
      "Het tweede tandwiel draait snel mee.": { a: "3" },
      "De hefboom draait het eerste tandwiel.": { a: "2" },
      "Je duim duwt de hefboom weg.": { a: "1" },
      "Het hamertje slaat tegen de bel.": { a: "4" },
      "De bel trilt en je hoort: tring!": { a: "5" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een bel is van zacht rubber.": { a: "niet waar", w: ["waar"] },
      "Een zaklamp geeft licht zonder snoer.": { a: "waar", w: ["niet waar"] },
      "In een fietsbel zit een batterij.": { a: "niet waar", w: ["waar"] },
      "De veer houdt de batterijen op hun plaats.": { a: "waar", w: ["niet waar"] },
      "De zaklamp brandt met lege batterijen.": { a: "niet waar", w: ["waar"] },
      "Het hamertje maakt licht.": { a: "niet waar", w: ["waar"] },
      "Batterijen werken ook als ze omgekeerd liggen.": { a: "niet waar", w: ["waar"] },
      "In een zaklamp zit een stroomkring.": { a: "waar", w: ["niet waar"] },
      "Een fietsbel waarschuwt andere mensen.": { a: "waar", w: ["niet waar"] },
      "Aan de uiteinden van een batterij zitten de plus en de min.": { a: "waar", w: ["niet waar"] }
    },
    "ask|Waarom hoort iemand jouw fietsbel ook als hij je niet ziet?": {
      "": { a: "Geluid gaat alle kanten op.", w: ["Een bel geeft ook een beetje licht.","De bel draait zich naar die persoon toe."] }
    },
    "ask|Waarom draait het hamertje sneller dan je duim beweegt?": {
      "": { a: "De tandwielen maken de beweging sneller.", w: ["Je duim duwt twee keer tegen de bel.","Het hamertje is van lichter metaal gemaakt."] }
    },
    "ask|Wat doet de schakelaar als je hem uitzet?": {
      "": { a: "Hij maakt een opening in de stroomkring.", w: ["Hij haalt de lading uit de batterij.","Hij draait het lampje een stukje los."] }
    },
    "ask|Denk goed na. Kruis aan.": {
      "Waarom is de zaklamp van binnen deels van metaal?": { a: "Metaal laat de stroom door.", w: ["Metaal maakt het licht warmer.","Metaal bewaart de stroom."] },
      "De fietsbel klinkt dof als er een wollen want omheen zit. Hoe komt dat?": { a: "De want houdt het trillen tegen.", w: ["De want maakt het hamertje warm.","Wol trekt geluid uit de lucht naar zich toe."] },
      "Wat doet de veer in een fietsbel?": { a: "Hij brengt het hefboompje terug.", w: ["Hij maakt het geluid van de bel hoger.","Hij houdt regen en stof buiten het kapje."] },
      "Hoe loopt de stroom door een zaklamp?": { a: "van de batterij door het lampje en terug", w: ["van het lampje door het glas naar buiten","van je duim naar de schakelaar"] },
      "Wat hebben de fietsbel en de zaklamp allebei?": { a: "onderdelen die samenwerken", w: ["een batterij die leeg kan raken","een hamertje dat ergens tegen slaat"] }
    },
  },
  "G3-424": {
    "letters|Wat doe je bij brand? Nummer van 1 tot 5.": {
      "Je ziet rook of hoort de rookmelder.": { a: "1" },
      "Buiten belt een volwassene 112. Kan dat niet, dan bel jij.": { a: "4" },
      "Je wacht bij de anderen tot de brandweer er is.": { a: "5" },
      "Je roept: brand!": { a: "2" },
      "Je gaat met iedereen naar buiten.": { a: "3" }
    },
    "sort|Is dit slim bij brand? Kruis aan.": {
      "zeggen wie er nog binnen is": { a: "wel", w: ["niet"] },
      "de lift nemen": { a: "niet", w: ["wel"] },
      "thuis twee uitgangen afspreken": { a: "wel", w: ["niet"] },
      "laag bij de grond blijven als er rook is": { a: "wel", w: ["niet"] },
      "teruglopen om je knuffel te halen": { a: "niet", w: ["wel"] },
      "zelf een groot vuur blussen": { a: "niet", w: ["wel"] },
      "je onder je bed verstoppen": { a: "niet", w: ["wel"] },
      "een deur achter je dichtdoen": { a: "wel", w: ["niet"] },
      "eerst een foto maken": { a: "niet", w: ["wel"] },
      "rustig lopen en niet duwen": { a: "wel", w: ["niet"] },
      "met je mouw voor je mond laag blijven": { a: "wel", w: ["niet"] },
      "voelen of een deur warm is voordat je hem opent": { a: "wel", w: ["niet"] },
      "eerst een filmpje van de brand maken": { a: "niet", w: ["wel"] },
      "aan de brandweer zeggen wie je mist": { a: "wel", w: ["niet"] },
      "je onder het bed verstoppen": { a: "niet", w: ["wel"] },
      "een raam openzetten in de kamer met vuur": { a: "niet", w: ["wel"] },
      "bij het vaste punt buiten op de anderen wachten": { a: "wel", w: ["niet"] },
      "met de lift naar beneden gaan": { a: "niet", w: ["wel"] }
    },
    "match|Wat brandt er? Hoe dooft een volwassene het? Trek een lijn.": {
      "een broodrooster": { a: "de stekker eruit, dan een blusdeken" },
      "een kampvuur op het strand": { a: "een emmer water en nat zand erover" },
      "vet in een pan": { a: "een deksel erop en het gas uit" },
      "de kleding van iemand": { a: "laten vallen en rollen of een blusdeken" }
    },
    "ask|Denk goed na. Kruis aan.": {
      "Waarom kruip je laag over de grond als er rook hangt?": { a: "Vlak boven de grond is de lucht schoner.", w: ["Dan loop je de brandweer niet in de weg.","Vlak boven de grond is het licht feller."] },
      "Vet in een pan brandt. Waarom gooi je er geen water op?": { a: "Het brandende vet spat dan weg.", w: ["Het vet wordt dan hard en plakt aan de pan.","De pan koelt dan te langzaam af."] },
      "Waarom doe je een deur achter je dicht?": { a: "Vuur en rook gaan dan minder snel verder.", w: ["Dan weet de brandweer dat je weg bent.","Dan blijft het in de kamer langer licht."] },
      "Je bent buiten en mist je knuffel. Wat doe je?": { a: "Ik blijf buiten.", w: ["Ik loop snel terug.","Ik stuur mijn broertje."] },
      "Een deksel op een brandende pan helpt. Welk deel van de branddriehoek haal je weg?": { a: "de zuurstof", w: ["de brandstof","de pan"] },
      "De brandweer spuit water op brandend hout. Wat haalt het water vooral weg?": { a: "de warmte", w: ["de brandstof","de rook boven het huis"] },
      "Jasmijn zegt: “Bij brand pak ik eerst mijn tas.” Waarom is dat geen goed plan?": { a: "Elke seconde telt om buiten te komen.", w: ["De tas kan in de hal nat worden van het bluswater.","De brandweer brengt de tas toch wel."] },
      "Er brandt een prullenbak op straat. Jij bent alleen. Wat is het beste?": { a: "afstand houden en 112 bellen", w: ["de prullenbak met je voet omduwen","er bladeren op gooien tot het uit is"] },
      "Waarom oefent een school elk jaar een ontruiming?": { a: "Dan weet iedereen de weg zonder na te denken.", w: ["Dan kan iedereen een keer eerder naar huis.","Dan is de bel daarna beter te horen."] }
    },
  },
  "G3-813": {
    "sort|Is dit goed luisteren? Kruis aan.": {
      "onder het gesprek een filmpje kijken": { a: "niet", w: ["wel"] },
      "vragen: hoe ging het verder?": { a: "wel", w: ["niet"] },
      "knikken als je het begrijpt": { a: "wel", w: ["niet"] },
      "de ander laten uitpraten": { a: "wel", w: ["niet"] },
      "de zin van de ander afmaken": { a: "niet", w: ["wel"] },
      "zeggen: dat is toch niet erg": { a: "niet", w: ["wel"] },
      "er meteen je eigen verhaal overheen vertellen": { a: "niet", w: ["wel"] },
      "weglopen halverwege het verhaal": { a: "niet", w: ["wel"] },
      "je tablet even wegleggen": { a: "wel", w: ["niet"] },
      "herhalen wat de ander zei": { a: "wel", w: ["niet"] }
    },
    "ask|Kies de beste vraag. Kruis aan.": {
      "Welke vraag laat zien dat je hebt geluisterd? Bo vertelt over zijn gebroken arm.": { a: "Hoe is dat gebeurd?", w: ["Heb jij ook een hond?","Weet je wat ik heb gebroken?"] },
      "Op welke vraag krijg je het langste antwoord?": { a: "Hoe was je logeerpartij?", w: ["Was je logeerpartij leuk?","Heb je gelogeerd?"] },
      "Je snapt niet wat iemand bedoelt. Wat zeg je?": { a: "Bedoel je dat je boos was?", w: ["Praat eens normaal, zo snapt niemand het.","Laat ook maar."] }
    },
    "ask|Op welke vraag krijg je het langste antwoord?": {
      "": { a: "Hoe was je logeerpartij?", w: ["Was je logeerpartij leuk?","Heb je gelogeerd?"] }
    },
    "ask|Je snapt niet wat iemand bedoelt. Wat zeg je?": {
      "": { a: "Bedoel je dat je boos was?", w: ["Praat eens normaal, zo snapt niemand het.","Laat ook maar."] }
    },
    "ask|Welke vraag laat zien dat je hebt geluisterd? Bo vertelt over zijn gebroken arm.": {
      "": { a: "Hoe is dat gebeurd?", w: ["Heb jij ook een hond?","Weet je wat ik heb gebroken?"] }
    },
    "sort|Iemand zegt dit na het verhaal. Is dat goed luisteren?": {
      "Oké. Zullen we voetballen?": { a: "niet", w: ["wel"] },
      "Vertel eens verder. Hoe is dat voor jou?": { a: "wel", w: ["niet"] },
      "Je moet je niet zo aanstellen.": { a: "niet", w: ["wel"] },
      "Je bent blij met je kamer, maar je gaat je vrienden missen. Klopt dat?": { a: "wel", w: ["niet"] },
      "Dat had ik ook, maar bij mij was het veel erger.": { a: "niet", w: ["wel"] },
      "Wacht, eerst wil ik iets over mijn hond vertellen.": { a: "niet", w: ["wel"] },
      "Je was zenuwachtig, maar onder water niet meer?": { a: "wel", w: ["niet"] },
      "Je hebt niet gespeeld, maar volgende week mag je beginnen?": { a: "wel", w: ["niet"] },
      "Dus jullie waren bang dat hij weg was?": { a: "wel", w: ["niet"] },
      "Dus je hebt lang geoefend, en nu heb je gewonnen?": { a: "wel", w: ["niet"] }
    },
  },
  "G3-733": {
    "cell|Hoeveel jaar is het?": {
      "2 eeuwen – jaren": { a: "200 jaar" },
      "3 decennia – jaren": { a: "30 jaar" },
      "5 decennia – jaren": { a: "50 jaar" },
      "4 eeuwen – jaren": { a: "400 jaar" },
      "1 decennium – jaren": { a: "10 jaar" },
      "een halve eeuw – jaren": { a: "50 jaar" },
      "1 eeuw – jaren": { a: "100 jaar" }
    },
    "cell|Hoeveel tijd zit ertussen? Schrijf jaren op.": {
      "1953 – dat is": { a: "20 jaar" },
      "1920 – dat is": { a: "100 jaar" },
      "1839 – dat is": { a: "100 jaar" },
      "1850 – dat is": { a: "100 jaar" },
      "1900 – dat is": { a: "100 jaar" },
      "1901 – dat is": { a: "50 jaar" },
      "1910 – dat is": { a: "30 jaar" }
    },
    "cell|In welke eeuw ligt dit jaar?": {
      "1650 – eeuw": { a: "17e eeuw" },
      "1839 – eeuw": { a: "19e eeuw" },
      "1723 – eeuw": { a: "18e eeuw" },
      "1572 – eeuw": { a: "16e eeuw" },
      "1953 – eeuw": { a: "20e eeuw" },
      "2015 – eeuw": { a: "21e eeuw" },
      "1250 – eeuw": { a: "13e eeuw" }
    },
  },
  "G3-418": {
    "sort|Kan dit echt gebeurd zijn? Kruis aan.": {
      "Sommige ridders woonden in een kasteel.": { a: "ja", w: ["nee"] },
      "Een ridder vocht met een vuurspuwende draak.": { a: "nee", w: ["ja"] },
      "Een ridder reed op een sterk paard.": { a: "ja", w: ["nee"] },
      "Een ridder droeg een maliënkolder of een harnas.": { a: "ja", w: ["nee"] },
      "Een ridder had een schildknaap.": { a: "ja", w: ["nee"] },
      "Een ridder belde zijn kasteel op.": { a: "nee", w: ["ja"] },
      "Een ridder keek op zijn horloge.": { a: "nee", w: ["ja"] },
      "Ridders oefenden op een toernooi.": { a: "ja", w: ["nee"] },
      "Een ridder at friet met tomatenketchup.": { a: "nee", w: ["ja"] },
      "Een tovenaar maakte een ridder onzichtbaar.": { a: "nee", w: ["ja"] }
    },
    "ask|Denk goed na. Kruis aan.": {
      "Waarom klopt een film niet altijd?": { a: "De maker wil vooral dat het spannend is.", w: ["Een film gaat over dingen van nu.","De maker mag niets opzoeken."] },
      "Hoe controleer je wat in een film gebeurt?": { a: "Je zoekt meer dan één bron op.", w: ["Je kijkt de film nog een keer.","Je vraagt het de acteurs."] },
      "Wie weet het meest over het leven van ridders?": { a: "iemand die oude bronnen onderzoekt", w: ["een acteur met een zwaard","de kaartjesverkoper van de bioscoop"] }
    },
    "cell|Klopt de film met de bron? Schrijf ja of nee.": {
      "Een page schenkt drinken in voor de heer. – ja / nee": { a: "ja" },
      "De koningin draagt een ritssluiting op haar jurk. – ja / nee": { a: "nee" },
      "De poort gaat dicht als er vijanden komen. – ja / nee": { a: "ja" },
      "In het kasteel brandt een groot haardvuur. – ja / nee": { a: "ja" },
      "Een ridder valt om en kan niet meer opstaan. – ja / nee": { a: "nee" },
      "Op tafel ligt een berg aardappels. – ja / nee": { a: "nee" }
    },
    "sort|Kan een onderzoeker dit goed gebruiken? Kruis aan.": {
      "een ridderspel op de computer": { a: "niet goed", w: ["goed"] },
      "een sprookje over een draak": { a: "niet goed", w: ["goed"] },
      "een brief uit het jaar 1300": { a: "goed", w: ["niet goed"] },
      "een harnas in een museum": { a: "goed", w: ["niet goed"] },
      "de resten van een kasteel": { a: "goed", w: ["niet goed"] },
      "een verkleedpak": { a: "niet goed", w: ["goed"] },
      "een tekening uit de middeleeuwen": { a: "goed", w: ["niet goed"] },
      "een tekenfilm": { a: "niet goed", w: ["goed"] },
      "een filmposter met een ridder": { a: "niet goed", w: ["goed"] },
      "een ridder van bouwsteentjes": { a: "niet goed", w: ["goed"] },
      "een lied van vorig jaar over ridders": { a: "niet goed", w: ["goed"] },
      "een rekening van een smid uit 1350": { a: "goed", w: ["niet goed"] },
      "een stripverhaal over een draak": { a: "niet goed", w: ["goed"] },
      "een oud zwaard uit een rivier": { a: "goed", w: ["niet goed"] },
      "het graf van een ridder": { a: "goed", w: ["niet goed"] },
      "een plastic zwaard": { a: "niet goed", w: ["goed"] },
      "een lijst met de spullen van een kasteel": { a: "goed", w: ["niet goed"] },
      "een toren die er nog staat": { a: "goed", w: ["niet goed"] }
    },
  },
  "G3-207": {
    "match|Bij welk feest eten veel mensen dit? Trek een lijn.": {
      "baklava": { a: "Suikerfeest" },
      "matses": { a: "Pesach" },
      "oliebollen #nl1-om-oliebol": { a: "oudjaar" },
      "speculaas": { a: "sinterklaas" },
      "oranje tompoucen #nl1-om-tompouce": { a: "Koningsdag" },
      "laddoes": { a: "Divali" }
    },
    "letters|Hoe pak je een onderzoek aan? Nummer van 1 tot 5.": {
      "Oefen je praatje hardop.": { a: "4" },
      "Kies een gerecht en bedenk een vraag.": { a: "1" },
      "Zoek antwoorden in twee bronnen.": { a: "2" },
      "Vertel het aan de klas.": { a: "5" },
      "Schrijf kernwoorden op een spiekbriefje.": { a: "3" }
    },
    "ask|Kies de beste aanpak. Kruis aan.": {
      "Wat is een goede onderzoeksvraag?": { a: "Waarom eten mensen oliebollen met oudjaar?", w: ["Hoeveel oliebollen at jij gisteren?","Zijn oliebollen lekker?"] },
      "Je vindt twee verschillende antwoorden. Wat doe je?": { a: "Ik zoek nog een bron.", w: ["Ik kies het kortste antwoord.","Ik laat de vraag weg."] },
      "Hoe begin je je praatje zo dat iedereen luistert?": { a: "met een vraag of een foto", w: ["met een lange lijst van al je bronnen","met de laatste zin"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Je schrijft de tekst van een website letterlijk over.": { a: "niet waar", w: ["waar"] },
      "Je leest een hele bladzijde voor van je scherm.": { a: "niet waar", w: ["waar"] },
      "Tijdens een presentatie kijk je naar de klas.": { a: "waar", w: ["niet waar"] },
      "Je praat zo snel mogelijk, dan ben je klaar.": { a: "niet waar", w: ["waar"] },
      "Op een spiekbriefje schrijf je losse woorden.": { a: "waar", w: ["niet waar"] },
      "Eén bron is genoeg.": { a: "niet waar", w: ["waar"] },
      "Je vertelt bij elk feit waar je het hebt gevonden.": { a: "waar", w: ["niet waar"] },
      "Aan een kok of familielid kun je dingen vragen.": { a: "waar", w: ["niet waar"] },
      "Een antwoord dat je mist, verzin je zelf.": { a: "niet waar", w: ["waar"] },
      "Een goede vraag helpt je bij het zoeken.": { a: "waar", w: ["niet waar"] },
      "Alleen Nederlands eten heeft een verhaal.": { a: "niet waar", w: ["waar"] },
      "Als een ander gezin het gerecht anders maakt, doet dat gezin het fout.": { a: "niet waar", w: ["waar"] },
      "Een tekst van internet mag je overnemen alsof hij van jou is.": { a: "niet waar", w: ["waar"] },
      "Als je oma het anders vertelt dan het boek, kun je allebei noemen.": { a: "waar", w: ["niet waar"] },
      "Voor het proeven vraag je naar allergieën.": { a: "waar", w: ["niet waar"] },
      "Je noemt al je bronnen, zodat iedereen het kan nazoeken.": { a: "waar", w: ["niet waar"] },
      "Met een foto erbij onthoudt de klas je verhaal beter.": { a: "waar", w: ["niet waar"] },
      "Een praatje is beter als je het opleest, want dan maak je minder fouten.": { a: "niet waar", w: ["waar"] },
      "Vragen van de klas zijn lastig, dus die sla je over.": { a: "niet waar", w: ["waar"] },
      "Een website van een bakker weet veel van bakken, maar wil ook iets verkopen.": { a: "waar", w: ["niet waar"] }
    },
  },
  "G3-866": {
    "ask|Welke vier grote steden horen bij de Randstad?": {
      "": { a: "Amsterdam, Rotterdam, Den Haag en Utrecht", w: ["Amsterdam, Eindhoven, Groningen en Maastricht","Den Haag, Zwolle, Arnhem en Leeuwarden"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "In Zuid-Holland wonen de mensen dichter op elkaar dan in Zeeland.": { a: "waar", w: ["niet waar"] },
      "De Randstad ligt in het westen.": { a: "waar", w: ["niet waar"] },
      "Een provincie met meer mensen is ook groter.": { a: "niet waar", w: ["waar"] },
      "In Drenthe heeft een inwoner gemiddeld veel ruimte.": { a: "waar", w: ["niet waar"] },
      "De Randstad ligt in Limburg.": { a: "niet waar", w: ["waar"] },
      "In Drenthe wonen de mensen het dichtst op elkaar.": { a: "niet waar", w: ["waar"] },
      "In een drukke provincie zijn vaak meer treinen.": { a: "waar", w: ["niet waar"] },
      "In elke provincie wonen evenveel mensen.": { a: "niet waar", w: ["waar"] },
      "Een kaart met kleuren laat zien hoe druk het gemiddeld is.": { a: "waar", w: ["niet waar"] },
      "In Zeeland wonen minder mensen, dus het is een kleiner land.": { a: "niet waar", w: ["waar"] },
      "In elke provincie liggen rustige dorpen.": { a: "waar", w: ["niet waar"] },
      "Een provincie met veel mensen is één grote stad.": { a: "niet waar", w: ["waar"] },
      "In Drenthe wonen weinig mensen, dus het is één groot dorp.": { a: "niet waar", w: ["waar"] },
      "In een drukke provincie zijn huizen vaak duurder.": { a: "waar", w: ["niet waar"] },
      "Limburg is kleiner dan Zuid-Holland, dus er wonen evenveel mensen.": { a: "niet waar", w: ["waar"] },
      "Er wonen veel mensen in Noord-Brabant, maar er is ook meer ruimte dan in Zuid-Holland.": { a: "waar", w: ["niet waar"] }
    },
    "ask|Welke provincie is het donkerst?": {
      "": { a: "Zuid-Holland", w: ["Drenthe","Zeeland"] }
    },
    "cell|Vergelijk en reken.": {
      "Hoeveel meer mensen zijn dat in Noord-Brabant dan in Drenthe? – antwoord": { a: "350" },
      "Hoeveel meer mensen zijn dat in Limburg dan in Drenthe? – antwoord": { a: "340" },
      "Hoeveel meer mensen zijn dat in Zuid-Holland dan in Zeeland? – antwoord": { a: "1180" },
      "Hoeveel meer mensen zijn dat in Noord-Holland dan in Drenthe? – antwoord": { a: "910" },
      "Hoeveel meer mensen zijn dat in Zuid-Holland dan in Noord-Holland? – antwoord": { a: "300" },
      "Hoeveel meer mensen zijn dat in Noord-Brabant dan in Zeeland? – antwoord": { a: "320" }
    },
    "sort|Waar vind je dit het meest? Kruis aan.": {
      "een groot bos": { a: "platteland", w: ["stad"] },
      "heide met schapen": { a: "platteland", w: ["stad"] },
      "een groot station": { a: "stad", w: ["platteland"] },
      "een natuurgebied waar je niet mag bouwen": { a: "platteland", w: ["stad"] },
      "veel bedrijven en kantoren dichtbij": { a: "stad", w: ["platteland"] },
      "een haven": { a: "stad", w: ["platteland"] },
      "veel akkers en weinig huizen": { a: "platteland", w: ["stad"] },
      "veel scholen en winkels": { a: "stad", w: ["platteland"] }
    },
  },
  "G3-732": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Rechts naast een vrachtwagen sta je het veiligst.": { a: "niet waar", w: ["waar"] },
      "Een vrachtwagen stopt net zo snel als een fiets.": { a: "niet waar", w: ["waar"] },
      "De dode hoek is weg als het licht is.": { a: "niet waar", w: ["waar"] },
      "Een grote vrachtwagen heeft een langere remweg.": { a: "waar", w: ["niet waar"] },
      "Een chauffeur ziet iedereen die naast zijn vrachtwagen staat.": { a: "niet waar", w: ["waar"] },
      "Muziek op je oren helpt je om verkeer te horen.": { a: "niet waar", w: ["waar"] },
      "Achter een vrachtwagen houd je minstens drie meter afstand.": { a: "waar", w: ["niet waar"] },
      "Een chauffeur ziet maar een deel in zijn spiegels.": { a: "waar", w: ["niet waar"] },
      "Tussen geparkeerde auto’s zien anderen je slecht.": { a: "waar", w: ["niet waar"] },
      "Je wacht liever achter een vrachtwagen dan ernaast.": { a: "waar", w: ["niet waar"] }
    },
    "match|Wat kan er gebeuren? Trek een lijn.": {
      "Er liggen natte bladeren op het fietspad.": { a: "Je kunt uitglijden in de bocht." },
      "Een geparkeerde auto heeft iemand achter het stuur.": { a: "Het portier kan opengaan." },
      "Een vrachtwagen knippert naar rechts.": { a: "Bij het afslaan rijdt hij over jouw fietspad." },
      "Er rolt een bal de straat op.": { a: "Een kind kan erachteraan rennen." },
      "Een bus stopt bij de halte.": { a: "Er stappen mensen uit en steken over." }
    },
    "ask|Denk vooruit. Kruis aan.": {
      "Je staat bij een rood licht achter een vrachtwagen. Waar wacht je?": { a: "rechts achter de vrachtwagen", w: ["rechts naast de cabine","vlak voor de bumper"] },
      "Hoeveel afstand houd je tot een vrachtwagen?": { a: "minstens drie meter", w: ["een halve meter","één meter"] },
      "Waarom is een geparkeerde auto soms gevaarlijk?": { a: "Er kan ineens een portier opengaan.", w: ["Het glas kan de zon weerkaatsen.","De motor kan nog warm zijn."] }
    },
    "ask|Waarom is de dode hoek van een bus groter dan die van een kleine auto?": {
      "": { a: "De bus is langer en hoger.", w: ["De bus heeft meer mensen aan boord.","De bus rijdt vaker als het regent."] }
    },
    "ask|Een vrachtwagen naar rechts maakt eerst een bocht naar links. Waarom blijf je achter hem?": {
      "": { a: "Hij draait daarna alsnog over jouw weg.", w: ["Hij rijdt dan eerst een stukje achteruit.","Hij stopt dan om jou voor te laten."] }
    },
    "ask|Bo ziet de vrachtwagen heel goed en rijdt door. Wat vergeet Bo?": {
      "": { a: "De chauffeur ziet Bo misschien niet.", w: ["Een vrachtwagen mag daar rechtdoor.","Bo moet eerst bellen."] }
    },
    "ask|Het regent en je remt voor een zebrapad. Wat verandert er?": {
      "": { a: "Je hebt meer ruimte nodig om te stoppen.", w: ["Je staat sneller stil, want water remt je wielen af.","Er verandert niets als je banden nieuw zijn."] }
    },
    "ask|Er rijdt een elektrische auto. Waarom let je daar extra op?": {
      "": { a: "Je hoort hem bijna niet.", w: ["Hij kan niet remmen op een natte weg.","Hij mag op het fietspad rijden."] }
    },
  },
  "G3-876": {
    "sort|Is dit een goed idee van de groep? Kruis aan.": {
      "“Kom, we vragen of Ravi mee wil doen.”": { a: "goed", w: ["niet goed"] },
      "“We zetten allemaal onze helm op.”": { a: "goed", w: ["niet goed"] },
      "“Pak een reep, dat merkt de winkel niet.”": { a: "niet goed", w: ["goed"] },
      "“Stuur jij dat gemene bericht maar.”": { a: "niet goed", w: ["goed"] },
      "“Laten we allemaal een kaart maken voor de zieke meester.”": { a: "goed", w: ["niet goed"] },
      "“Zullen we samen het plein opruimen?”": { a: "goed", w: ["niet goed"] },
      "“Durf je niet over het spoor? Watje!”": { a: "niet goed", w: ["goed"] },
      "“Geef je wachtwoord, dan hoor je erbij.”": { a: "niet goed", w: ["goed"] },
      "“Iedereen gooit een steen, nu jij.”": { a: "niet goed", w: ["goed"] }
    },
    "ask|Hoe zeg je nee? Kruis aan.": {
      "“Iedereen neemt snoep mee zonder te betalen.” Wat is een sterk antwoord?": { a: "Nee, dat is stelen. Ik ga naar buiten.", w: ["Goed, maar dan pak ik maar één klein stukje mee.","Alleen als jij eerst gaat."] },
      "“Je bent een baby als je niet durft.” Wat is een sterk antwoord?": { a: "Dat zeg jij. Ik doe het niet.", w: ["Ik zal je bewijzen dat ik echt durf.","Jij bent zelf een baby!"] },
      "“Zeg tegen je moeder dat je bij mij bent.” Wat is een sterk antwoord?": { a: "Nee, ik lieg niet tegen haar.", w: ["Prima, zij hoort het toch niet.","Schrijf jij dan het berichtje?"] },
      "“Zet haar uit de groepsapp, dat is lachen.” Wat is een sterk antwoord?": { a: "Nee, dat is gemeen. Zij blijft er gewoon in.", w: ["Ik doe het, maar zeg niet dat ik het was.","Goed, dan doe ik het vanavond."] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Je mag altijd weglopen.": { a: "waar", w: ["niet waar"] },
      "Eén kind dat nee zegt, helpt anderen ook nee te zeggen.": { a: "waar", w: ["niet waar"] },
      "Als iedereen het doet, is het vanzelf goed.": { a: "niet waar", w: ["waar"] },
      "Een echte vriend blijft je vriend als je nee zegt.": { a: "waar", w: ["niet waar"] },
      "Durven betekent dat je doet wat de groep zegt.": { a: "niet waar", w: ["waar"] },
      "Nee zeggen is hetzelfde als ruzie zoeken.": { a: "niet waar", w: ["waar"] },
      "Even nadenken voordat je antwoordt, helpt.": { a: "waar", w: ["niet waar"] },
      "Je mag pas nee zeggen als je een goede reden hebt.": { a: "niet waar", w: ["waar"] },
      "Een groep helpt je soms ook om iets goeds te doen.": { a: "waar", w: ["niet waar"] },
      "Wie onder druk ja zegt, heeft dat beloofd.": { a: "niet waar", w: ["waar"] },
      "Een goede vriend luistert als je nee zegt.": { a: "waar", w: ["niet waar"] },
      "Doe je iets omdat een ander het zei, dan is het de schuld van die ander.": { a: "niet waar", w: ["waar"] },
      "Wie de eerste keer ja zei, kan de tweede keer beter weer ja zeggen.": { a: "niet waar", w: ["waar"] },
      "Wat de meeste kinderen doen, is meestal ook het beste.": { a: "niet waar", w: ["waar"] },
      "In een groep hoort de sterkste te kiezen.": { a: "niet waar", w: ["waar"] },
      "Je kunt weglopen zonder uit te leggen waarom.": { a: "waar", w: ["niet waar"] },
      "Soms doet iedereen mee, omdat elk kind denkt dat de rest het wil.": { a: "waar", w: ["niet waar"] },
      "Eerst nadenken en dan pas antwoorden is slim, ook als de groep haast heeft.": { a: "waar", w: ["niet waar"] },
      "Nee zeggen is makkelijker als één ander met je meedoet.": { a: "waar", w: ["niet waar"] },
      "Nee zeggen werkt beter als je hard schreeuwt.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Kies het sterkste antwoord. Kruis aan.": {
      "“Je bent een baby als je niet durft.” Wat is een sterk antwoord?": { a: "Dat zeg jij. Ik doe het niet.", w: ["Ik zal je bewijzen dat ik echt durf.","Jij bent zelf een baby!"] },
      "“Iedereen neemt snoep mee zonder te betalen.” Wat is een sterk antwoord?": { a: "Nee, dat is stelen. Ik ga naar buiten.", w: ["Goed, maar dan pak ik maar één klein stukje mee.","Alleen als jij eerst gaat."] },
      "“Zet haar uit de groepsapp, dat is lachen.” Wat is een sterk antwoord?": { a: "Nee, dat is gemeen. Zij blijft er gewoon in.", w: ["Ik doe het, maar zeg niet dat ik het was.","Goed, dan doe ik het vanavond."] },
      "“Zeg tegen je moeder dat je bij mij bent.” Wat is een sterk antwoord?": { a: "Nee, ik lieg niet tegen haar.", w: ["Prima, zij hoort het toch niet.","Schrijf jij dan het berichtje?"] }
    },
  },
  "G3-789": {
    "ask|Wat is belangrijk voor meneer Bakir, die ernaast woont?": {
      "": { a: "rust", w: ["een eigen plek om te sporten","ruimte voor auto’s"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Twee mensen kunnen iets anders willen en allebei een goede reden hebben.": { a: "waar", w: ["niet waar"] },
      "Wat een kind van de buurt vindt, telt pas als het achttien is.": { a: "niet waar", w: ["waar"] },
      "Bij een verschil van mening liegt er één.": { a: "niet waar", w: ["waar"] },
      "Als je iemands reden begrijpt, moet je zijn plan kiezen.": { a: "niet waar", w: ["waar"] },
      "Wie het hardst roept, heeft gelijk.": { a: "niet waar", w: ["waar"] },
      "Naar iemands reden vragen helpt.": { a: "waar", w: ["niet waar"] },
      "Een plan wordt beter als je naar meer mensen luistert.": { a: "waar", w: ["niet waar"] },
      "Een compromis betekent: iedereen geeft iets toe.": { a: "waar", w: ["niet waar"] }
    },
    "ask|Wat is belangrijk voor Lina?": {
      "": { a: "ruimte om te spelen", w: ["ruimte voor auto’s","rust"] }
    },
    "ask|Wat is belangrijk voor de bakker?": {
      "": { a: "ruimte voor auto’s", w: ["tijd winnen","natuur"] }
    },
    "ask|Wat is belangrijk voor mevrouw De Wit?": {
      "": { a: "rust", w: ["buiten sporten","ruimte voor auto’s"] }
    },
    "ask|Wat is belangrijk voor Ravi?": {
      "": { a: "muziek maken", w: ["ruimte voor de kraam","mensen ontmoeten"] }
    },
    "ask|Wat is belangrijk voor mevrouw Jansen van de winkel?": {
      "": { a: "ruimte voor auto’s", w: ["een eigen plek om te sporten","rust"] }
    },
    "ask|Wat is belangrijk voor de tandarts?": {
      "": { a: "ruimte voor auto’s", w: ["ruimte om te spelen","rust"] }
    },
    "ask|Wat is belangrijk voor tante Ria?": {
      "": { a: "natuur", w: ["tijd winnen","ruimte voor auto’s"] }
    },
    "ask|Wat is belangrijk voor de schilder?": {
      "": { a: "ruimte voor auto’s", w: ["buiten sporten","rust"] }
    },
    "ask|Wat is belangrijk voor de conductrice?": {
      "": { a: "droog wachten", w: ["tijd winnen","ruimte voor auto’s"] }
    },
    "ask|Wat is belangrijk voor Sem?": {
      "": { a: "tijd winnen", w: ["ruimte voor auto’s","natuur"] }
    },
    "ask|Wat is belangrijk voor Amira?": {
      "": { a: "buiten sporten", w: ["ruimte voor auto’s","rust"] }
    },
    "ask|Wat is belangrijk voor mevrouw Smit?": {
      "": { a: "mensen ontmoeten", w: ["muziek maken","ruimte voor de kraam"] }
    },
    "ask|Wat is belangrijk voor opa Henk?": {
      "": { a: "rust", w: ["ruimte om te spelen","ruimte voor auto’s"] }
    },
    "ask|Wat is belangrijk voor de wethouder?": {
      "": { a: "de kosten", w: ["muziek maken","ruimte voor de kraam"] }
    },
    "ask|Wat is belangrijk voor Noud?": {
      "": { a: "een eigen plek om te sporten", w: ["ruimte voor auto’s","rust"] }
    },
    "ask|Wat is belangrijk voor de marktkoopvrouw?": {
      "": { a: "ruimte voor de kraam", w: ["muziek maken","mensen ontmoeten"] }
    },
    "ask|Wat is belangrijk voor de huismeester?": {
      "": { a: "een schone binnenplaats", w: ["buiten sporten","ruimte voor auto’s"] }
    },
    "ask|Wat is belangrijk voor een moeder?": {
      "": { a: "veiligheid", w: ["een eigen plek om te sporten","ruimte voor auto’s"] }
    },
    "ask|Wat is belangrijk voor de buurtagent?": {
      "": { a: "veiligheid", w: ["ruimte om te spelen","ruimte voor auto’s"] }
    },
    "cell|Waarom wil iemand dat? Schrijf de reden kort op.": {
      "Noud – belangrijk voor diegene": { a: "een eigen plek om te sporten" },
      "mevrouw Jansen van de winkel – belangrijk voor diegene": { a: "ruimte voor auto’s" },
      "meneer Bakir, die ernaast woont – belangrijk voor diegene": { a: "rust" },
      "een moeder – belangrijk voor diegene": { a: "veiligheid" },
      "Lina – belangrijk voor diegene": { a: "ruimte om te spelen" },
      "de tandarts – belangrijk voor diegene": { a: "ruimte voor auto’s" },
      "opa Henk – belangrijk voor diegene": { a: "rust" },
      "de buurtagent – belangrijk voor diegene": { a: "veiligheid" },
      "Sem – belangrijk voor diegene": { a: "tijd winnen" },
      "de bakker – belangrijk voor diegene": { a: "ruimte voor auto’s" },
      "tante Ria – belangrijk voor diegene": { a: "natuur" },
      "de conductrice – belangrijk voor diegene": { a: "droog wachten" },
      "Amira – belangrijk voor diegene": { a: "buiten sporten" },
      "de schilder – belangrijk voor diegene": { a: "ruimte voor auto’s" },
      "mevrouw De Wit – belangrijk voor diegene": { a: "rust" },
      "de huismeester – belangrijk voor diegene": { a: "een schone binnenplaats" },
      "Ravi – belangrijk voor diegene": { a: "muziek maken" },
      "de marktkoopvrouw – belangrijk voor diegene": { a: "ruimte voor de kraam" },
      "mevrouw Smit – belangrijk voor diegene": { a: "mensen ontmoeten" },
      "de wethouder – belangrijk voor diegene": { a: "de kosten" }
    },
    "ask|Iemand wil een parkeerplaats, een ander een speelplek. Wat is een compromis?": {
      "": { a: "een kleine speelplek en een paar plekken voor auto’s", w: ["de speelplek schrappen en later nog eens kijken","het hele veld als parkeerplaats gebruiken"] }
    },
    "ask|Je begrijpt iemands mening niet. Wat vraag je?": {
      "": { a: "Waarom is dat belangrijk voor je?", w: ["Waarom wil jij altijd iets anders dan ik?","Weet je wel zeker dat je gelijk hebt?"] }
    },
    "ask|Wat is een goede reden?": {
      "": { a: "Kleine kinderen kunnen er veilig spelen.", w: ["Ik zei het als eerste, dus het moet zo.","Mijn vriend vindt het ook."] }
    },
  },
  "G3-798": {
    "sort|Over wie gaat dit? Kruis aan.": {
      "miste een oom": { a: "Henk", w: ["Riet"] },
      "had een vader die huilde": { a: "Henk", w: ["Riet"] },
      "kreeg chocola": { a: "Riet", w: ["Henk"] },
      "danste op straat": { a: "Riet", w: ["Henk"] },
      "zag moeder met de vlag": { a: "Toos", w: ["Wim"] },
      "kreeg wit brood": { a: "Wim", w: ["Toos"] },
      "zat op een tank": { a: "Toos", w: ["Wim"] },
      "was bang voor het lawaai": { a: "Wim", w: ["Toos"] },
      "schreef over zijn witte gezicht": { a: "Greet", w: ["Joop"] },
      "zag de buurman weer": { a: "Greet", w: ["Joop"] },
      "had schoenen van hout": { a: "Joop", w: ["Greet"] },
      "rende naar het plein": { a: "Joop", w: ["Greet"] },
      "werd opgetild door moeder": { a: "Arie", w: ["Bep"] },
      "had een zus met een strik": { a: "Bep", w: ["Arie"] },
      "zwaaide met een laken": { a: "Bep", w: ["Arie"] },
      "was eerst nog bang": { a: "Arie", w: ["Bep"] },
      "lachte weer": { a: "Cor", w: ["Lien"] },
      "deed de gordijnen open": { a: "Lien", w: ["Cor"] },
      "had bijna geen eten": { a: "Cor", w: ["Lien"] },
      "bleef laat op": { a: "Lien", w: ["Cor"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Elke bron vertelt een deel van het verhaal.": { a: "waar", w: ["niet waar"] },
      "Een bron zonder foto telt minder dan een bron met een foto.": { a: "niet waar", w: ["waar"] },
      "Mensen waren in mei 1945 blij en soms ook verdrietig.": { a: "waar", w: ["niet waar"] },
      "Een herinnering verandert in de loop van de jaren.": { a: "waar", w: ["niet waar"] },
      "Een dagboek is meestal vijftig jaar later geschreven.": { a: "niet waar", w: ["waar"] },
      "Een dagboek is ook een bron.": { a: "waar", w: ["niet waar"] },
      "Als twee verhalen verschillen, liegt er iemand.": { a: "niet waar", w: ["waar"] },
      "Kinderen van toen weten te weinig om over de bevrijding te vertellen.": { a: "niet waar", w: ["waar"] }
    },
    "cell|Vergelijk de bronnen. Schrijf een kort zinnetje.": {
      "Dit vertelt alleen Riet – jouw antwoord": { a: "Riet danste op straat." },
      "Dit vertelt alleen Henk – jouw antwoord": { a: "Henk had een vader die huilde." },
      "Dit vertelt alleen Toos – jouw antwoord": { a: "Toos zat op een tank." },
      "Dit vertelt alleen Wim – jouw antwoord": { a: "Wim was bang voor het lawaai." },
      "Dit vertelt alleen Greet – jouw antwoord": { a: "Greet zag de buurman weer." },
      "Dit vertelt alleen Joop – jouw antwoord": { a: "Joop rende naar het plein." },
      "Dit vertelt alleen Bep – jouw antwoord": { a: "Bep zwaaide met een laken." },
      "Dit vertelt alleen Arie – jouw antwoord": { a: "Arie was eerst nog bang." },
      "Dit vertelt alleen Lien – jouw antwoord": { a: "Lien bleef laat op." },
      "Dit vertelt alleen Cor – jouw antwoord": { a: "Cor had bijna geen eten." }
    },
    "ask|Denk na over de bronnen. Kruis aan.": {
      "Kunnen ze allebei de waarheid vertellen?": { a: "Ja, ieder beleefde iets anders.", w: ["Nee, één van hen liegt.","Nee, een kind weet zoiets niet."] }
    },
  },
  "G3-429": {
    "match|Wat moet je hiervoor goed kunnen? Trek een lijn.": {
      "de pilote": { a: "instrumenten lezen en snel beslissen" },
      "de boerin": { a: "dieren verzorgen en machines besturen" },
      "de kapper": { a: "handig zijn met een schaar en kam" },
      "de verpleger": { a: "rustig blijven en goed voor zieken zorgen" },
      "de timmervrouw": { a: "precies meten en zagen" },
      "de tolk": { a: "twee talen heel goed spreken" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Ook in de kinderopvang werken mannen.": { a: "waar", w: ["niet waar"] },
      "Je leert de meeste dingen voor je werk op school en op het werk.": { a: "waar", w: ["niet waar"] },
      "Op je achtste weet je al wat je later wordt.": { a: "niet waar", w: ["waar"] },
      "Mannen kunnen beter met techniek omgaan dan vrouwen.": { a: "niet waar", w: ["waar"] },
      "Voor baby’s zorgen is werk voor vrouwen.": { a: "niet waar", w: ["waar"] },
      "Wie een bril draagt, kan beter iets anders worden dan kok.": { a: "niet waar", w: ["waar"] },
      "Elk kind mag dromen over elk beroep.": { a: "waar", w: ["niet waar"] },
      "Aan iemands naam zie je welk werk diegene kan.": { a: "niet waar", w: ["waar"] },
      "Iemand in een rolstoel kan advocaat zijn.": { a: "waar", w: ["niet waar"] },
      "Ook vrouwen besturen een vrachtwagen.": { a: "waar", w: ["niet waar"] },
      "Een baas kijkt bij het kiezen naar wat iemand kan.": { a: "waar", w: ["niet waar"] },
      "Een timmerman die slecht hoort, levert net zo goed werk.": { a: "waar", w: ["niet waar"] },
      "Je beroep staat vast door het werk van je ouders.": { a: "niet waar", w: ["waar"] },
      "Een meester en een juf doen hetzelfde werk en horen hetzelfde te verdienen.": { a: "waar", w: ["niet waar"] },
      "Een man die kinderen verzorgt, valt in voor zijn vrouw.": { a: "niet waar", w: ["waar"] },
      "Voor een zwaar beroep zijn vrouwen te zwak.": { a: "niet waar", w: ["waar"] },
      "Ook wat je nog nooit hebt gezien, kan bestaan: een vrouw als loodgieter.": { a: "waar", w: ["niet waar"] },
      "Een beroep met een hoog loon is belangrijker dan andere beroepen.": { a: "niet waar", w: ["waar"] },
      "Iemand kan na jaren een heel ander beroep leren.": { a: "waar", w: ["niet waar"] },
      "Wie sterk is, leest slecht voor.": { a: "niet waar", w: ["waar"] }
    },
    "cell|Wat is hun beroep? Kies uit de woorden.": {
      "Femke – beroep": { a: "automonteur" },
      "Youssef – beroep": { a: "kleutermeester" },
      "Ruben – beroep": { a: "kapper" },
      "Naomi – beroep": { a: "brandweervrouw" },
      "Lotte – beroep": { a: "loodgieter" },
      "Kofi – beroep": { a: "verpleger" },
      "Pim – beroep": { a: "bakker" },
      "Selma – beroep": { a: "pilote" },
      "Anouk – beroep": { a: "metselaar" },
      "Tariq – beroep": { a: "pedagogisch medewerker" },
      "Bas – beroep": { a: "kleermaker" },
      "Indra – beroep": { a: "dierenarts" },
      "Marit – beroep": { a: "schipper" },
      "Sven – beroep": { a: "mondhygiënist" },
      "Daan – beroep": { a: "balletdanser" },
      "Zeynep – beroep": { a: "programmeur" },
      "Eva – beroep": { a: "machinist" },
      "Milan – beroep": { a: "bloemist" },
      "Joris – beroep": { a: "bibliothecaris" },
      "Amina – beroep": { a: "rechter" }
    },
    "ask|Hoe kom je erachter of een beroep bij je past?": {
      "": { a: "een dag meekijken en vragen stellen", w: ["kijken welk beroep de mooiste kleren heeft","het beroep kiezen dat een vriend kiest"] }
    },
    "ask|Wat is een vooroordeel?": {
      "": { a: "een mening over iemand die je nog niet kent", w: ["een regel waar iedereen zich aan houdt","iets wat je zeker weet over jezelf"] }
    },
    "ask|“Jij bent een jongen, dus je kunt niet dansen.” Wat zeg je?": {
      "": { a: "Iedereen kan dansen leren.", w: ["Dat klopt, dansen is voor meisjes.","Alleen jongens die lenig zijn."] }
    },
  },
  "G3-431": {
    "sort|Groeit dit in Nederland buiten? Kruis aan.": {
      "ananassen #fruits/pineapple": { a: "niet", w: ["wel"] },
      "aardbeien #fruits/strawberry": { a: "wel", w: ["niet"] },
      "aardappels #vegetables/potato": { a: "wel", w: ["niet"] },
      "peren #fruits/pear": { a: "wel", w: ["niet"] },
      "mango’s #fruits/mango": { a: "niet", w: ["wel"] },
      "wortels #vegetables/carrot": { a: "wel", w: ["niet"] },
      "uien #vegetables/onion": { a: "wel", w: ["niet"] },
      "bananen #fruits/banana": { a: "niet", w: ["wel"] },
      "sinaasappels #fruits/orange": { a: "niet", w: ["wel"] },
      "appels #fruits/apple": { a: "wel", w: ["niet"] },
      "kokosnoten #fruits/coconut": { a: "niet", w: ["wel"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Alles uit de winkel komt uit Nederland.": { a: "niet waar", w: ["waar"] },
      "Appels kun je maanden koel bewaren.": { a: "waar", w: ["niet waar"] },
      "Een kas verwarmen kost energie.": { a: "waar", w: ["niet waar"] },
      "Op het etiket staat uit welk land groente komt.": { a: "waar", w: ["niet waar"] },
      "Sinaasappels groeien in Drenthe buiten aan bomen.": { a: "niet waar", w: ["waar"] },
      "Bananen komen met de boot.": { a: "waar", w: ["niet waar"] },
      "Op de markt kun je vragen waar iets vandaan komt.": { a: "waar", w: ["niet waar"] },
      "Aardbeien groeien in januari buiten op het veld.": { a: "niet waar", w: ["waar"] },
      "In de winter groeien er nergens planten.": { a: "niet waar", w: ["waar"] },
      "Cacao groeit op een akker in Zeeland.": { a: "niet waar", w: ["waar"] }
    },
    "cell|Zoek het op in de tabel.": {
      "Wanneer oogsten we sperziebonen? – antwoord": { a: "in de zomer" },
      "Wat oogsten we in de winter? – antwoord": { a: "boerenkool" },
      "Welke groente hoort alleen bij de herfst? – antwoord": { a: "pompoen" },
      "Wanneer oogsten we asperges? – antwoord": { a: "in de lente" }
    },
    "ask|Waarom kopen we bananen uit Ecuador?": {
      "": { a: "Hier is het in de winter te koud voor bananenplanten.", w: ["Bananen van hier zijn minder zoet.","Ecuador ligt dichterbij dan Spanje."] }
    },
    "ask|Wat betekent “uit de streek”?": {
      "": { a: "Het is dicht bij jou gemaakt of geoogst.", w: ["Het is zo vers dat je het niet hoeft te wassen.","Het komt uit een kas."] }
    },
    "ask|Je wilt in januari iets van een Nederlandse akker. Wat kies je?": {
      "": { a: "boerenkool", w: ["aardbeien","sperziebonen"] }
    },
  },
  "G3-882": {
    "sort|Mag iedereen dit online zien? Kruis aan.": {
      "welke kleur je mooi vindt": { a: "mag wel", w: ["privé"] },
      "je adres": { a: "privé", w: ["mag wel"] },
      "dat jullie volgende week niet thuis zijn": { a: "privé", w: ["mag wel"] },
      "je wachtwoord": { a: "privé", w: ["mag wel"] },
      "een grapje over een banaan": { a: "mag wel", w: ["privé"] },
      "een foto van een bloem": { a: "mag wel", w: ["privé"] },
      "welk boek je leuk vindt": { a: "mag wel", w: ["privé"] },
      "een tekening die je maakte, zonder je naam": { a: "mag wel", w: ["privé"] },
      "het telefoonnummer van je vader": { a: "privé", w: ["mag wel"] },
      "een foto van een klasgenoot zonder te vragen": { a: "privé", w: ["mag wel"] },
      "de naam van je school en hoe laat je naar huis loopt": { a: "privé", w: ["mag wel"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Je mag een gesprek altijd stoppen.": { a: "waar", w: ["niet waar"] },
      "Je kunt iemand blokkeren.": { a: "waar", w: ["niet waar"] },
      "Een foto die je weghaalt, is overal weg.": { a: "niet waar", w: ["waar"] },
      "Iemand online kan zich anders voordoen.": { a: "waar", w: ["niet waar"] },
      "Wie een foto van een kind gebruikt, is zelf een kind.": { a: "niet waar", w: ["waar"] },
      "Je vraagt toestemming voor je iemands foto deelt.": { a: "waar", w: ["niet waar"] },
      "Je beste vriend mag je wachtwoord weten.": { a: "niet waar", w: ["waar"] },
      "Een geheim van een onbekende kun je het best bewaren.": { a: "niet waar", w: ["waar"] },
      "Een goed wachtwoord is lang en moeilijk te raden.": { a: "waar", w: ["niet waar"] },
      "123456 is een sterk wachtwoord.": { a: "niet waar", w: ["waar"] }
    },
    "ask|speler77: Hoi! Leuk spel. In welke straat woon je?": {
      "": { a: "Dat vertel ik niet.", w: ["Lindelaan 4, en jij?","Kom morgen maar langs."] }
    },
    "ask|Denk na. Kruis aan.": {
      "Je deed iets op een tablet en nu komt er een vreemd scherm. Wat doe je?": { a: "een volwassene erbij halen", w: ["alles aanklikken tot het weg is","er niets over zeggen"] },
      "Je wilt een klassenfoto online zetten. Wat doe je eerst?": { a: "aan iedereen vragen of het mag", w: ["de namen van de kinderen erbij schrijven","de foto wat kleiner maken"] },
      "Een wachtwoord kiezen. Welke is het sterkst?": { a: "Blauwe7Fietsen!Dansen", w: ["wachtwoordwachtwoord","sam2017"] }
    },
    "ask|muntenkoning: Geef je wachtwoord, dan krijg je duizend munten.": {
      "": { a: "Nee. Een wachtwoord geef ik niet.", w: ["Goed, het is de naam van mijn hond.","Krijg ik er ook tweeduizend?"] }
    },
    "ask|ster_12: Stuur een foto van jezelf. Niet tegen je ouders zeggen!": {
      "": { a: "Nee. Ik vertel dit wel thuis.", w: ["Goed, het blijft ons geheim.","Eén foto dan."] }
    },
    "ask|raceheld: Op welke school zit je? Dan wacht ik bij het hek.": {
      "": { a: "Dat zeg ik niet.", w: ["De Kievit, ik ben om twee uur vrij.","Neem je iets lekkers mee?"] }
    },
    "ask|bibi9: Kijk, een rare foto van Sam! Stuur hem door!": {
      "": { a: "Nee, dat vindt Sam vast niet leuk.", w: ["Haha, ik stuur hem naar iedereen.","Heb je er nog meer?"] }
    },
    "ask|Een speler zegt dat hij negen is. Wat weet je zeker?": {
      "": { a: "niets, dat kun je niet zien", w: ["dat hij negen is, want hij zegt het","dat hij bij jou in de buurt woont"] }
    },
    "ask|Je haalt een foto weg van internet. Waarom kan hij toch nog bestaan?": {
      "": { a: "Een ander heeft hem misschien al bewaard.", w: ["Een foto komt na een week terug.","Internet laat je niets weghalen."] }
    },
    "ask|Op je foto is je schooltrui met de naam van je school te zien. Wat is het probleem?": {
      "": { a: "Iemand weet nu waar hij je kan vinden.", w: ["De school moet nu een nieuwe trui voor je kopen.","De foto wordt daardoor onscherp."] }
    },
    "ask|Je vriend weet je wachtwoord en jullie krijgen ruzie. Wat is slim?": {
      "": { a: "meteen een nieuw wachtwoord kiezen", w: ["het wachtwoord op een briefje zetten","afwachten of er iets gebeurt"] }
    },
  },
  "G3-065": {
    "match|Waarvoor gebruikt de grutto dit? Trek een lijn.": {
      "de sterke vleugels": { a: "naar Afrika en terug vliegen" },
      "de lange poten": { a: "door nat gras stappen" },
      "het bruine verenkleed": { a: "niet opvallen op het nest" },
      "de lange snavel": { a: "wormen uit de grond prikken" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "De jongen zoeken vanaf de eerste dag zelf hun eten.": { a: "waar", w: ["niet waar"] },
      "De grutto is de nationale vogel van Nederland.": { a: "waar", w: ["niet waar"] },
      "De grutto bouwt een nest hoog in een boom.": { a: "niet waar", w: ["waar"] },
      "De grutto leeft het liefst in een donker bos.": { a: "niet waar", w: ["waar"] },
      "In nat land zitten de wormen dicht onder het gras.": { a: "waar", w: ["niet waar"] },
      "Het is goed voor de grutto als het gras vroeg wordt gemaaid.": { a: "niet waar", w: ["waar"] },
      "De ouders voeren de jongen met wormen.": { a: "niet waar", w: ["waar"] },
      "De grutto blijft de hele winter in ons land.": { a: "niet waar", w: ["waar"] },
      "In de winter leeft de grutto in het zuiden.": { a: "waar", w: ["niet waar"] },
      "De grutto broedt op de grond, in het gras.": { a: "waar", w: ["niet waar"] }
    },
    "letters|Zet het jaar van de grutto op volgorde: 1, 2, 3, 4.": {
      "In maart komt de grutto terug in Nederland.": { a: "1" },
      "In mei komen de jongen uit het ei.": { a: "3" },
      "In april liggen er vier eieren in het gras.": { a: "2" },
      "In de zomer vliegen de grutto’s naar het zuiden.": { a: "4" }
    },
    "ask|Lees de tekst. Kruis aan.": {
      "Waarom kiest de grutto nat grasland?": { a: "Hij kan er wormen uit de grond prikken.", w: ["Daar groeien de bessen die hij eet.","Daar kan hij in een boom broeden."] },
      "Wat eten de jongen?": { a: "insecten in het gras", w: ["wormen diep uit de grond","visjes uit de sloot"] },
      "Waarom is vroeg maaien gevaarlijk?": { a: "De jongen lopen dan nog in het gras.", w: ["De ouders vinden geen wormen meer.","Het gras groeit niet meer terug."] },
      "Waar brengt de grutto de winter door?": { a: "in Zuid-Europa en Afrika", w: ["in Noorwegen en Zweden","in de duinen langs onze kust"] }
    },
  },
  "G3-069": {
    "sort|Van wie was dit het eerst? Kruis aan.": {
      "mensen en koeien onder één dak": { a: "Bataven", w: ["Romeinen"] },
      "een kleine akker bij de rivier": { a: "Bataven", w: ["Romeinen"] },
      "een boerderij van hout en leem": { a: "Bataven", w: ["Romeinen"] },
      "een huis met een verwarmde stenen vloer": { a: "Romeinen", w: ["Bataven"] },
      "een dak van riet": { a: "Bataven", w: ["Romeinen"] },
      "betalen met munten van zilver": { a: "Romeinen", w: ["Bataven"] },
      "een rechte weg van grind": { a: "Romeinen", w: ["Bataven"] },
      "een dak met rode dakpannen": { a: "Romeinen", w: ["Bataven"] },
      "een badhuis met warm water": { a: "Romeinen", w: ["Bataven"] }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "De grens liep dwars door Groningen.": { a: "niet waar", w: ["waar"] },
      "De Romeinen leefden vóór de hunebedbouwers.": { a: "niet waar", w: ["waar"] },
      "Romeinse soldaten bouwden wegen.": { a: "waar", w: ["niet waar"] },
      "Ook Friesland hoorde bij het Romeinse Rijk.": { a: "niet waar", w: ["waar"] },
      "De Rijn was de grens van het Romeinse Rijk.": { a: "waar", w: ["niet waar"] },
      "Bij Woerden stond een Romeins fort.": { a: "waar", w: ["niet waar"] },
      "De Romeinen vochten met geweren.": { a: "niet waar", w: ["waar"] },
      "Langs de grens stonden wachttorens.": { a: "waar", w: ["niet waar"] },
      "De Romeinen bouwden hun forten van ijzer.": { a: "niet waar", w: ["waar"] },
      "De Romeinen schreven in het Latijn.": { a: "waar", w: ["niet waar"] }
    },
    "match|Ons woord komt uit het Latijn. Trek een lijn.": {
      "wijn": { a: "vinum" },
      "muur": { a: "murus" },
      "straat": { a: "strata" },
      "kaas": { a: "caseus" },
      "venster": { a: "fenestra" }
    },
    "ask|Bekijk de kaart en denk na. Kruis aan.": {
      "Waarom was een rivier handig als grens?": { a: "Je kunt er niet zomaar overheen.", w: ["Het water was er lekker warm.","Aan een rivier woonden minder mensen."] },
      "Waarvoor gebruikten soldaten de Rijn ook?": { a: "om eten en stenen te vervoeren", w: ["om er vijanden op te laten varen","om de velden in de winter onder water te zetten"] },
      "Waarom stonden de wachttorens dicht bij elkaar?": { a: "Zo gaf je snel een sein door.", w: ["Zo hoefde niemand ’s nachts te waken.","Zo was er meer schaduw."] },
      "Hoe weten we waar de forten stonden?": { a: "Archeologen vonden resten in de grond.", w: ["De soldaten maakten foto’s.","De forten staan er nog."] }
    },
  },
  "G3-073": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Je steekt de Noordzee over naar Engeland.": { a: "waar", w: ["niet waar"] },
      "Duitsland ligt aan de westkant van Nederland.": { a: "niet waar", w: ["waar"] },
      "Frankrijk ligt ten zuiden van België.": { a: "waar", w: ["niet waar"] },
      "Duitsland ligt ten oosten van Nederland.": { a: "waar", w: ["niet waar"] },
      "Nederland is klein vergeleken met Frankrijk.": { a: "waar", w: ["niet waar"] },
      "Italië ligt ten noorden van Nederland.": { a: "niet waar", w: ["waar"] },
      "België is een buurland van Nederland.": { a: "waar", w: ["niet waar"] },
      "Europa is één land.": { a: "niet waar", w: ["waar"] },
      "Zweden ligt ten zuiden van Spanje.": { a: "niet waar", w: ["waar"] },
      "Spanje is een buurland van Nederland.": { a: "niet waar", w: ["waar"] }
    },
    "match|Wat is de hoofdstad? Trek een lijn.": {
      "Duitsland": { a: "Berlijn" },
      "het Verenigd Koninkrijk": { a: "Londen" },
      "Frankrijk": { a: "Parijs" },
      "België": { a: "Brussel" },
      "Spanje": { a: "Madrid" },
      "Italië": { a: "Rome" },
      "Polen": { a: "Warschau" },
      "Zweden": { a: "Stockholm" }
    },
    "sort|Betalen ze daar met de euro? Kruis aan.": {
      "Zweden": { a: "niet", w: ["wel"] },
      "Italië": { a: "wel", w: ["niet"] },
      "Polen": { a: "niet", w: ["wel"] },
      "het Verenigd Koninkrijk": { a: "niet", w: ["wel"] },
      "Frankrijk": { a: "wel", w: ["niet"] },
      "België": { a: "wel", w: ["niet"] },
      "Duitsland": { a: "wel", w: ["niet"] },
      "Spanje": { a: "wel", w: ["niet"] },
      "Nederland": { a: "wel", w: ["niet"] }
    },
  },
  "G3-077": {
    "match|Welk woord past erbij? Trek een lijn.": {
      "Tante Els woont met haar poes in een klein huis.": { a: "alleenwonend" },
      "Kees en Rita waren man en vrouw, maar nu niet meer.": { a: "gescheiden" },
      "Anouk en Daphne spelen al sinds groep 1 samen.": { a: "bevriend" },
      "Mark en Tobias hebben op het gemeentehuis ja gezegd.": { a: "getrouwd" },
      "Sam krijgt kriebels in zijn buik als hij Noor ziet.": { a: "verliefd" },
      "Hugo en Leila delen een huis, maar zijn niet getrouwd.": { a: "samenwonend" }
    },
    "sort|Is dit aardig om te zeggen? Kruis aan.": {
      "Wat fijn voor je!": { a: "aardig", w: ["niet aardig"] },
      "Twee vrouwen kunnen toch geen paar zijn.": { a: "niet aardig", w: ["aardig"] },
      "Vertel het maar als je wilt.": { a: "aardig", w: ["niet aardig"] },
      "Zeg eens op wie, anders vertel ik het.": { a: "niet aardig", w: ["aardig"] },
      "Ik lach je niet uit.": { a: "aardig", w: ["niet aardig"] },
      "Iedereen mag zelf weten van wie hij houdt.": { a: "aardig", w: ["niet aardig"] },
      "Haha, hij is verliefd, zeg het door!": { a: "niet aardig", w: ["aardig"] },
      "Bah, verliefd zijn is voor baby’s.": { a: "niet aardig", w: ["aardig"] }
    },
    "cell|Schrijf het woord op dat past.": {
      "Mark en Tobias hebben op het gemeentehuis ja gezegd. – woord": { a: "getrouwd" },
      "Tante Els woont met haar poes in een klein huis. – woord": { a: "alleenwonend" },
      "Sam krijgt kriebels in zijn buik als hij Noor ziet. – woord": { a: "verliefd" },
      "Kees en Rita waren man en vrouw, maar nu niet meer. – woord": { a: "gescheiden" },
      "Hugo en Leila delen een huis, maar zijn niet getrouwd. – woord": { a: "samenwonend" },
      "Anouk en Daphne spelen al sinds groep 1 samen. – woord": { a: "bevriend" }
    },
    "tf|Waar of niet waar? Kruis aan.": {
      "Een volwassene kan gelukkig zijn zonder partner.": { a: "waar", w: ["niet waar"] },
      "Wie verliefd is, moet trouwen.": { a: "niet waar", w: ["waar"] },
      "Je bent verplicht te vertellen op wie je verliefd bent.": { a: "niet waar", w: ["waar"] },
      "Een jongen en een meisje die samen spelen, zijn verliefd.": { a: "niet waar", w: ["waar"] },
      "Ook na een scheiding blijven ouders de ouders van hun kind.": { a: "waar", w: ["niet waar"] },
      "In Nederland mogen twee mannen trouwen.": { a: "waar", w: ["niet waar"] },
      "Iedereen kiest zelf met wie hij trouwt.": { a: "waar", w: ["niet waar"] },
      "Verliefdheid gaat vaak weer over.": { a: "waar", w: ["niet waar"] },
      "Een gezin bestaat uit een vader, een moeder en kinderen.": { a: "niet waar", w: ["waar"] },
      "Iemand die verliefd is, mag je een kus geven zonder te vragen.": { a: "niet waar", w: ["waar"] },
      "Als de ander nee zegt, kun je het beter nog eens proberen.": { a: "niet waar", w: ["waar"] },
      "Je bent pas een gezin als je getrouwd bent.": { a: "niet waar", w: ["waar"] },
      "Wie verliefd is, mag de ander zomaar een kus geven.": { a: "niet waar", w: ["waar"] },
      "Ook oude mensen worden verliefd.": { a: "waar", w: ["niet waar"] },
      "Twee vrouwen met een kind zijn een gezin, net als een man en een vrouw met een kind.": { a: "waar", w: ["niet waar"] },
      "Je mag geheimhouden op wie je verliefd bent.": { a: "waar", w: ["niet waar"] },
      "Elk gezin is anders: groot of klein, met één ouder of met meer.": { a: "waar", w: ["niet waar"] },
      "Een jongen en een meisje die samen spelen, hebben vaak verkering.": { a: "niet waar", w: ["waar"] }
    },
    "ask|Je verliefdheid is na een maand over. Wat klopt?": {
      "": { a: "Gevoelens kunnen veranderen.", w: ["Dan was het een leugen.","Dan moet je ruzie maken met de ander."] }
    },
    "ask|Oom Bert woont alleen en is gelukkig. Wat laat dat zien?": {
      "": { a: "Niet iedereen wil een relatie.", w: ["Oom Bert heeft vast geen vrienden.","Oom Bert is nog te jong om te trouwen."] }
    },
    "ask|Een meisje is verliefd op een meisje. Wat klopt?": {
      "": { a: "Dat kan gewoon.", w: ["Dat kan pas als je volwassen bent.","Dat is alleen een grapje."] }
    },
    "ask|Verliefd zijn en vriendschap lijken op elkaar. Wat is bij allebei belangrijk?": {
      "": { a: "dat je elkaar altijd respecteert", w: ["dat je altijd bij elkaar bent","dat de hele klas het weet"] }
    },
  },
  "G3-081": {
    "tf|Waar of niet waar? Kruis aan.": {
      "Het Koninkrijk is een ander woord voor Nederland.": { a: "niet waar", w: ["waar"] },
      "Saba is het grootste eiland van de zes.": { a: "niet waar", w: ["waar"] },
      "Saba is een klein eiland met een hoge berg.": { a: "waar", w: ["niet waar"] },
      "Het is er het hele jaar warm.": { a: "waar", w: ["niet waar"] },
      "Op Curaçao spreken veel mensen Papiaments.": { a: "waar", w: ["niet waar"] },
      "Suriname is een eigen land.": { a: "waar", w: ["niet waar"] },
      "Alle mensen uit het Koninkrijk hebben dezelfde koning.": { a: "waar", w: ["niet waar"] },
      "Bonaire ligt vlak bij Texel.": { a: "niet waar", w: ["waar"] },
      "In de zee bij de eilanden leven schildpadden.": { a: "waar", w: ["niet waar"] },
      "Op de eilanden sneeuwt het elke winter.": { a: "niet waar", w: ["waar"] },
      "De eilanden liggen in de Waddenzee.": { a: "niet waar", w: ["waar"] },
      "Je fietst in een dag van Utrecht naar Aruba.": { a: "niet waar", w: ["waar"] }
    },
    "sort|Wat is het? Kruis aan.": {
      "Sint Eustatius": { a: "gemeente", w: ["land"] },
      "Sint Maarten": { a: "land", w: ["gemeente"] },
      "Aruba": { a: "land", w: ["gemeente"] },
      "Curaçao": { a: "land", w: ["gemeente"] },
      "Bonaire": { a: "gemeente", w: ["land"] },
      "Saba": { a: "gemeente", w: ["land"] }
    },
    "ask|Hoeveel landen heeft het Koninkrijk?": {
      "": { a: "vier", w: ["twaalf","zes"] }
    },
    "cell|Zoek het op.": {
      "Wanneer schafte Nederland de slavernij af? – jaar": { a: "1863" },
      "Wanneer werd Curaçao een land in het Koninkrijk? – jaar": { a: "2010" },
      "Wanneer werd Suriname een eigen land? – jaar": { a: "1975" }
    },
  },
};

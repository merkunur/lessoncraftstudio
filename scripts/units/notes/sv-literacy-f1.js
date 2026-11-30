'use strict';
/**
 * Lärarkommentarer, svenska, ämnet svenska i förskoleklass och åk 1: de 62 lektionerna i Stage F-4 (Daily Teaching
 * System), som fyller läsåret: samtal och berättande, högläsning och boksamtal, de första bokstavsljuden i
 * förskoleklass, bokstäverna i åk 1 i ljudningsordningen i scripts/readers/scope.sv.js (s o l a, r i m, n e t, u f å,
 * k ä v, h j d, g y p, b ö, c x z w q), hjärteord, egna texter och faktatexter. Skrivna utifrån vad de svenska bladen på
 * varje nivå TRYCKER (batch SV-A K-729 till K-734 och G1-710 till G1-730, batch SV-B K-735 till K-744 och G1-731 till
 * G1-750, och de äldre typerna K-319, K-331, K-350, K-230, G1-329 och K-223, renderade och lästa) och utifrån vad
 * verktygen verkligen gör (mini tools/<key>.js, bara det som alla lärare kan använda). Tilltal: du. Ingen
 * bokstavsgest beskrivs som den enda: varje läsebok har sina egna. Ingen översättning av de engelska kommentarerna.
 * `node scripts/units/notes/apply.js` för in filen i frontend/content/units/points/sv.json.
 */
module.exports = {
  loc: 'sv',
  points: {
    // ── Förskoleklass: Samtala, lyssna och berätta ────────────────────────────────────────────────────────────────
    'K:talk-rules': {
      title: 'Våra samtalsregler',
      objective: 'Barnen går igenom fyra samtalsregler med bilder (vi lyssnar, vi räcker upp handen, vi väntar på vår tur, vi tittar på den som pratar) och övar dem i samtal i ring där alla får säga något.',
      routine: 'Dag 1: Samtal i ring med en pratsak, till exempel en liten nalle: bara den som håller nallen pratar. Visa en regel i taget och låt barnen visa den med kroppen. Spela sedan upp ett samtal där du själv bryter mot en regel; barnen säger vilken. Dag 2: dra namnpinnar, den som får sin pinne berättar något kort och de andra lyssnar. Sedan bladet.',
      note: {
        mistake: 'Barnen kan säga reglerna men håller dem inte när de har något viktigt att säga: de räcker upp handen och pratar samtidigt, eller vinkar medan någon annan pratar. Att lyssna tror många betyder att vara tyst, inte att tänka på vad kompisen säger. På Svårare blad kryssar nästan alla i alla rutor.',
        words: 'Säg: ”Vi lyssnar med öronen och tittar på den som pratar.” ”Handen upp betyder: jag vill säga något, och jag väntar tills det är min tur.” Efter samtalet: ”Vilken regel var lätt i dag? Vilken var svår?” Fråga någon som lyssnade: ”Vad sa din kompis?”',
        watch: 'Lättare blad: du säger en regel, barnen pekar på bilden och färglägger stjärnan. Grundblad: de drar streck från regeln till bilden som visar den. Svårare blad: efter samtalet kryssar de rutan Det klarade jag vid de regler de klarade. Alla tre har en ruta där barnet ritar sig själv när det lyssnar. Prata om en regel som var svår; ett ärligt kryss är värt mer än fyra.',
      },
    },
    'K:write-my-name': {
      title: 'Mitt namn',
      objective: 'Barnen spårar, skriver av eller skriver sitt namn med stor första bokstav, ringar in namnets bokstäver i alfabetet, ritar en prick för varje bokstav och räknar dem. Klassen jämför namnen: vilka är långa, vilka är korta och vilka börjar på samma bokstav?',
      routine: 'Dag 1: Namnkort i ringen: varje barn hittar sitt kort och säger sitt namn. Klassen klappar namnen, lägger korten i en rad från kortast till längst och samlar dem som börjar på samma bokstav. Vem har flest bokstäver? Dag 2: före lektionen skriver du varje barns namn på bladets översta rad, streckat på Lättare blad och vanligt på Grundblad. Sedan bladen.',
      note: {
        mistake: 'Barnen skriver hela namnet med stora bokstäver, som de har sett det på skyltar, eller vänder enstaka bokstäver (S, J, N). Har namnet samma bokstav två gånger (Anna, Otto) ritar de bara en prick för den, eftersom de räknar ringarna i alfabetet och inte bokstäverna i namnet.',
        words: 'Säg: ”Ditt namn börjar med stor bokstav, för det är ett namn. Resten skriver vi med små bokstäver.” Fråga: ”Vilken är första bokstaven i ditt namn? Vem mer börjar på den?” Vid prickarna: ”Peka på en bokstav i taget i ditt namn och rita en prick för varje.”',
        watch: 'Lättare blad: barnet spårar namnet. Grundblad: skriver av det på den tomma raden. Svårare blad: skriver namnet själv och ett namn som börjar på samma bokstav, gärna en kompis; finns ingen får barnet skriva ett annat namn eller ord. Alfabetet på bladet har stor och liten bokstav bredvid varandra från A till Ö. Den som har å, ä eller ö i namnet hittar dem sist i alfabetet.',
      },
    },
    'K:tell-an-experience': {
      title: 'Berättarhanden: berätta om något du har gjort',
      objective: 'Med berättarhanden som stöd (vem, var, när, vad som hände och hur det kändes) berättar barnen om något de har varit med om. De ritar en sak i varje finger och berättar för en kompis, som ställer en fråga.',
      routine: 'Dag 1: Visa din egen hand och berätta något du har gjort, ett finger i taget: ”Tummen: vem var med? Min syster. Pekfingret: var? I skogen …” Barnen räknar på sina egna fingrar när de berättar för den som sitter bredvid. Byt efter en stund; kompisen ställer en fråga. Dag 2: barnen ritar sin händelse i handen på bladet och berättar igen.',
      note: {
        mistake: 'Barnen berättar om något de vill göra eller om en film i stället för något de har varit med om, eller räknar upp platser utan att något händer (”Vi var i parken. Vi var hemma.”). Många hoppar över hur det kändes eller säger bara ”bra”. Kompisens fråga blir ofta en egen berättelse: ”Jag har också varit där!”',
        words: 'Säg: ”Varje finger är en fråga: Vem var med? Var var du? När hände det? Vad hände? Hur kändes det?” Till kompisen: ”Fråga något om det din kompis berättade. Börja med vem, var, när eller hur.” Ge ord för känslor: glad, rädd, stolt, ledsen, spänd.',
        watch: 'Lättare blad: tre fingrar är öppna, tummen (vem), pekfingret (var) och ringfingret (vad hände); långfingret och lillfingret är grå. Grundblad: alla fem. Svårare blad: barnet skriver eller lekskriver ett ord på raden under varje finger. Lekskrift är bra; be barnet läsa upp det. Lyssna efter ett ”sedan” eller ”och då”: där börjar berättelsen hänga ihop.',
      },
    },
    'K:spoken-written-words': {
      title: 'Ord i meningen',
      objective: 'Barnen lyssnar på en mening till en bild, lägger en kloss för varje ord de hör och färglägger en ruta för varje ord. De märker att korta ord som i och på också är ord.',
      routine: 'Dag 1: Ordtåget: säg en kort mening (”Katten sover.”) och låt lika många barn som det finns ord ställa sig på rad; varje barn säger sitt ord när du pekar. Byt ut ett ord (”Hunden sover.”) och låt ett nytt barn ta platsen. Gör meningen längre (”Katten sover i sängen.”); två barn till ställer sig sist. Dag 2: klossar på bänken, sedan bladet.',
      note: {
        mistake: 'Barnen räknar stavelser i stället för ord, så att glassen blir två klossar, eller hoppar över de korta orden: i, på och en försvinner. Många färglägger alla sex rutorna, eftersom det alltid finns fler rutor än ord på bladet.',
        words: 'Säg: ”Jag säger meningen långsamt och du lägger en kloss för varje ord.” Peka på klossarna och säg meningen igen, ett ord per kloss: ”Pojken – äter – en – glass.” Fråga: ”Är det lilla ordet en också ett ord? Hur låter meningen utan det?” På Svårare blad: ”Vilken mening hade flest ord? Säg en egen mening om en bild, med ett ord till.”',
        watch: 'Meningarna står längst ner på bladet; läs dem en i taget och peka på bilden. Lättare blad har meningar med två och tre ord (Solen skiner.), Grundblad fyra och fem ord där i och på finns med, och på Svårare blad ringar barnen in bilden med den längsta meningen. Barnen behöver inte kunna läsa. Titta på klossarna innan rutorna färgläggs.',
      },
    },
    'K:feelings': {
      title: 'Ord för känslor',
      objective: 'Barnen sätter ord på känslorna glad, ledsen, arg, trött, rädd och förvånad, parar ihop ansikten med känsloord och väljer det ansikte som visar hur de själva skulle känna sig i en situation.',
      note: {
        mistake: 'Barnen blandar ihop rädd och förvånad, som båda har stora ögon och öppen mun, och kallar arg för sur och trött för ledsen. På bladet med situationer tror många att det finns ett rätt svar och tittar på kompisen. Ett barn kan välja glad vid sprutan, för att det var modigt hos doktorn.',
        words: 'Säg: ”Titta på ögonbrynen och munnen. Vad gör ögonen?” ”Hur skulle du känna dig om du fick en medalj? Det finns inget fel svar, men berätta varför.” I Känslokoll trycker ett barn på hur det känner sig i dag (lugn, glad, ledsen, arg eller trött); tavlan svarar med en vänlig mening och visar Vad kan hjälpa?',
        watch: 'Bladet med ansikten och ord: Lättare blad har fyra ansikten och orden glad, ledsen, arg och trött, Grundblad sex med rädd och förvånad, Svårare blad fyra ansikten och sex ord, så att två ord blir över. Läs orden för barnen. Bladet med situationer har sex bilder, till exempel åska och en spruta, med två ansikten att välja mellan på Lättare blad och tre på de andra. På skärmen godtar Kontrollera varje ansikte, så fråga alltid barnet varför det valde just det; ett oväntat svar med ett bra skäl är också rätt.',
      },
    },
    'K:bilingual-cards': {
      title: 'Ord på två språk: svenska och engelska',
      objective: 'Barnen säger vad sakerna på bildkorten heter på svenska och på engelska, klipper ut korten och sätter upp dem på klassens ordvägg. Barn som har ett annat språk hemma säger också ordet på sitt språk.',
      routine: 'Dag 1: Ordvägg på många språk: håll upp en sak, en bok, en sko eller ett äpple, och fråga vad den heter i barnens språk hemma. Barnet säger ordet och klassen säger efter. Skriv orden på lappar med barnets hjälp och sätt dem bredvid saken. Dag 2: bildkorten. Den som vill tar hem ett kort och frågar vad ordet heter där.',
      note: {
        mistake: 'Barnen säger det engelska ordet med svenskt uttal eller väntar sig att alla ord ska låta olika; de blir förvånade när koala heter likadant och orangutang nästan likadant. Ett barn med ett annat språk hemma kan tycka att engelskan är fel språk och tystna, och en del skäms för sitt hemspråk inför klassen.',
        words: 'Säg: ”Det här är ett lejon. Hur säger man det på engelska? Hur säger ni hemma?” ”Vissa ord låter nästan likadant på två språk, andra helt olika.” Peka på kortet: ”Det översta ordet är svenska, ordet under är engelska.” Till ett barn med ett annat språk: ”Vill du lära oss ditt ord?”',
        watch: 'Alla kort har svenska överst och engelska under. Lättare blad har fyra stora kort med färger, Grundblad åtta djurparksdjur och Svårare blad tolv efterrätter i svartvitt, som barnen kan färglägga. Barnen behöver inte läsa orden; de säger dem med bilden som stöd. Låt barn med ett annat språk vara experter, men tvinga ingen att visa sitt språk.',
      },
    },

    // ── Förskoleklass: Språklekar (live) ──────────────────────────────────────────────────────────────────────────
    'K:onset-rime-blend': {
      title: 'Ljuda ihop ett ord',
      objective: 'Barnen lyssnar när du säger ett ord ljud för ljud, ljudar ihop ljuden till ordet och ringar in bilden som passar. Till sist ritar de något eget och säger det ljud för ljud till en kompis, som ljudar ihop.',
      routine: 'Dag 1: Robotspråket i ringen: du pratar som en robot, ”k – o”, och barnen ljudar ihop och säger ordet. Lägg sedan tre saker i mitten, till exempel en sko, en bok och en penna, och säg en av dem ljud för ljud; ett barn hämtar rätt sak. Därefter får barnen vara robotar för varandra. Dag 2: samma lek som uppvärmning, sedan bladen.',
      note: {
        mistake: 'Barnen hör det första ljudet och tar en bild på chans: s – o – l blir säl eller sko. Andra säger ljuden efter dig men får inte ihop dem till ett ord. Säger du konsonanterna med en vokal efter, ”bö – i”, blir ordet svårt att höra för alla.',
        words: 'Säg: ”Jag säger ett ord som en robot: l – å – s. Säg ljuden fortare. Vilket ord blev det?” Om ett barn gissar: ”Lyssna på hela ordet igen. Vilket ljud kom sist?” Håll ut ljud som går att dra ut (sss, mmm, ooo) och säg b, k och t så kort du kan, utan vokal efter.',
        watch: 'Lättare blad har fyra rader med mest ord med två ljud (ko, bi, ägg), Grundblad fem rader med ord med tre ljud. På Svårare blad börjar alla bilder i raden på samma ljud, och några ord har fyra ljud. Ljuden till varje rad står längst ner på bladet. Katt har tre ljud, k – a – t, fast ordet har fyra bokstäver. Lyssna när barnet säger sin egen teckning: delar det i ljud eller i stavelser?',
      },
    },

    // ── Förskoleklass: Ord, begrepp och berättande (live) ─────────────────────────────────────────────────────────
    'K:ways-to-send-a-message': {
      title: 'Hur skickar vi ett meddelande?',
      objective: 'Barnen samtalar om hur man berättar något för någon som inte är här, drar streck från tre situationer till ett sätt som passar och säger varför. På Svårare blad ritar och lekskriver de ett eget meddelande till någon hemma.',
      routine: 'Dag 1: Meddelandelådan: lägg fram en lapp, ett kuvert med frimärke och din telefon. Säg en situation (”Mormor bor långt bort och fyller år”, ”Kompisen sitter bredvid dig”), och barnen visar ett sätt och säger varför. Skriv sedan en riktig lapp tillsammans till en annan klass och lämna den. Dag 2: bladen.',
      note: {
        mistake: 'Barnen drar strecket till den bild de tycker bäst om, oftast mobilen eller surfplattan, och tänker inte på var den som ska få meddelandet är. Då ska kompisen som sitter bredvid få ett sms. Andra tror att varje sätt bara får väljas en gång, eller att det bara finns ett rätt svar.',
        words: 'Fråga: ”Var är den som ska få meddelandet? Kan hen höra dig om du pratar nu?” ”Måste det gå fort, eller kan det vänta tills pappa kommer hem?” Säg: ”Flera sätt kan passa. Berätta varför du valde just det.” Använd orden meddelande, lapp, brev och videosamtal.',
        watch: 'Lättare blad har tre sätt: två barn som pratar, en mobiltelefon och en lapp. Grundblad har sex: dessutom ett brev med frimärke, en surfplatta med en bild och ett videosamtal på datorn. Svårare blad har samma sex sätt och en pratbubbla för ett eget meddelande. Godta varje sätt barnet kan förklara.',
      },
    },
    'K:what-to-share-online': {
      title: 'Vad får man dela?',
      objective: 'Barnen lyssnar på korta situationer om bilder, spel och skärmar, färglägger rutan med det glada ansiktet grön när det är okej och stoppskylten röd när man ska stanna och fråga först eller berätta för en vuxen.',
      routine: 'Dag 1: Grönt eller rött? Läs upp situationer (”Du vill ta ett foto på en kompis”, ”Ett spel frågar var du bor”), och barnen håller upp en grön eller en röd lapp och säger vad man gör då. Öva sedan i par att fråga ”Får jag ta en bild på dig?” och att svara ja eller nej. Dag 2: bladen.',
      note: {
        mistake: 'Barnen tror att allt som en kompis eller ett spel ber om är okej, eller att det räcker att fråga en vuxen innan man skickar en bild till någon man inte känner. Andra färglägger rött för allt som har en skärm, också sagan på surfplattan och filmen med pappa.',
        words: 'Säg: ”Fråga kompisen innan du tar eller skickar en bild av hen.” ”Till någon du inte känner skickar man aldrig bilder, sitt namn eller sin adress. Säg nej och berätta för en vuxen.” ”Ser du något läskigt på en skärm, så berätta för en vuxen. Du har inte gjort något fel.”',
        watch: 'Lättare blad har fyra situationer, Grundblad åtta. På Svårare blad väljer barnen två röda bilder av sex, skriver bildens nummer och ritar vad de ska göra då. Situationerna står längst ner på bladet; läs dem högt, bilderna räcker inte. Låt barnen säga med egna ord varför något är rött. Berättar ett barn om något som har hänt hemma, prata med barnet efteråt i lugn och ro.',
      },
    },

    // ── Förskoleklass: Högläsning och boksamtal ──────────────────────────────────────────────────────────────────
    'K:book-parts': {
      title: 'Bokens framsida: titel, författare och illustratör',
      objective: 'Barnen undersöker en bokframsida, hittar titeln, författaren och illustratören och gissar utifrån titeln och bilden vad boken handlar om innan den läses.',
      routine: 'Dag 1: Ta fram tre bilderböcker ur klassens bokhylla. Läs titeln och visa var den står, läs författarens och illustratörens namn. Barnen gissar vad boken handlar om, och du läser en av dem. Dag 2: Bokdetektiver: varje par väljer en bok ur bokhyllan och pekar på titeln och namnen på framsidan; du läser namnen högt, och klassen letar efter en bok där samma person både har skrivit och ritat. Sedan bladet.',
      note: {
        mistake: 'Barnen tror att titeln är det som står överst eller med störst bokstäver, och att författaren är den som har ritat bilderna. Många tror att det är du som har skrivit boken, eftersom du läser den. Gissningen om innehållet blir ofta bara vad bilden visar: ”En groda.”',
        words: 'Säg: ”Titeln är bokens namn. Författaren skrev orden, illustratören ritade bilderna.” Peka på pennan och penseln på bladet: ”Pennan visar vem som skrev, penseln vem som ritade.” Före läsningen: ”Vad tror du händer i boken? Varför tror du det?”',
        watch: 'Lättare blad: pilarna pekar på delarna och barnet färglägger rutan vid varje pil, rött för titeln, blått för författaren och grönt för illustratören. Grundblad: barnet ringar själv in delarna i samma färger och ritar vad boken handlar om. Svårare blad: ringa in och sedan rita en egen framsida till en bok klassen har läst och lekskriva titeln. Skriv ut i färg. Böckerna på bladen är påhittade; använd riktiga böcker i samtalet.',
      },
    },
    'K:story-who-where': {
      title: 'Vem, var och vad hände?',
      objective: 'Barnen lyssnar på en berättelse och visar sedan med bilder vem som var med, var de var och vad som hände. På Svårare blad ritar de själva.',
      routine: 'Dag 1: Läs en bilderbok ni har i klassen. Lägg tre papper på golvet med en person, en kartnål och en stjärna, som på bladet. Efter läsningen ställer sig barnen vid det papper du frågar om och berättar: vem var med, var var de, vad hände? Spela sedan upp det som hände med några barn som skådespelare. Dag 2: berättelsen på bladet och bilderna.',
      note: {
        mistake: 'Barnen ringar in den bild de tycker om eller något som bara liknar berättelsen, en igelkott i stället för ekorren. Vad hände? är svårast: bilderna i den raden visar saker, och många ringar in en sak utan att veta vad som hände med den. Be barnet säga det: ”Vinden blåste upp mössan i granen.” På Grundblad är två bilder rätt i varje rad, och många slutar efter den första.',
        words: 'Fråga efter läsningen: ”Vem var med i berättelsen? Var var de? Vad hände först? Vem hjälpte till?” När barnet ringar in: ”Var i berättelsen hörde du det?” Läs gärna stycket igen. Säg: ”Personen visar vem, kartnålen visar var och stjärnan visar vad som hände.”',
        watch: 'Berättelserna står längst ner på bladet: Kaninen och mössan, och Grisen och ballongen. Läs berättelsen två gånger. Lättare blad: en bild i varje rad stämmer. Grundblad: två bilder i varje rad stämmer. Svårare blad: rutorna är tomma och barnen ritar själva vem, var och vad som hände. Låt barnen berätta om sin teckning; där hör du om de har förstått.',
      },
    },
    'K:story-sequencing#sagor-med-tre': {
      title: 'Sagor med tre: bockar och björnar',
      objective: 'Barnen lyssnar på Bockarna Bruse och Guldlock och de tre björnarna, ordnar bockarna från minst till störst, parar ihop björnarna med skålar, stolar och sängar och numrerar bilder ur Guldlock i sagans ordning.',
      note: {
        mistake: 'Barnen klistrar in bockarna i den ordning de klipper ut dem, och på bladet står den största först. Hos björnarna blandar de ihop mellanstor och liten när sakerna inte står i storleksordning. I Guldlock börjar många med gröten och glömmer hur hon kom dit.',
        words: 'Fråga: ”Vilken bock går först över bron? Vilken kommer sist?” Hos björnarna: ”Vem är störst? Vems skål är störst?” Om Guldlock: ”Vad gjorde Guldlock först? Och sedan?” I Sagolinan hänger barnen upp korten till Regn och regnbåge på linan och trycker på Spela upp min berättelse; rösten berättar dem i den ordning de hänger, med först, sedan och till sist.',
        watch: 'Lättare blad: tre bockar att klippa ut och klistra in från minst till störst, och en ruta för hur sagan slutade. Grundblad: barnen ritar björnens tecken (ring, triangel eller fyrkant) under varje skål, stol och säng. Svårare blad: fyra bilder ur Guldlock, en skål, en säng, en stol och ett hus, numreras 1 till 4, och barnen ritar slutet; rätt ordning står i lärardelen. Bockarna går över bron i storleksordning, den minsta först. Sagorna står inte på bladet: berätta dem eller läs ur en bok.',
      },
    },
    'K:fact-book-or-story-book': {
      title: 'Faktabok eller sagobok?',
      objective: 'Barnen jämför en faktabok och en sagobok om björnar, samtalar om vad som är på riktigt och vad som är påhittat och drar streck från varje bild till rätt bok eller ringar in rätt bok för en mening.',
      routine: 'Dag 1: Låna en faktabok och en sagobok om samma djur på biblioteket. Läs en sida ur varje och fråga vad som skiljer dem åt. Säg sedan meningar om djuret (”Haren har långa öron”, ”Haren cyklar till skolan”), och barnen går till faktaboken eller sagoboken. Dag 2: bladen.',
      note: {
        mistake: 'Barnen tror att allt i en bok med fina bilder är sant, eller att allt som är roligt är påhittat. Det som låter konstigt men är sant hamnar i sagoboken. En del går efter om de har sett något liknande på film eller tv.',
        words: 'Fråga: ”Kan en riktig björn göra så? Hur vet du det?” Säg: ”En faktabok berättar hur björnen är på riktigt. En sagobok får hitta på.” Använd orden på riktigt, påhittat, fakta och saga. När barnen är oense: ”Var kan vi ta reda på det?”',
        watch: 'Lättare blad har fyra bilder, Grundblad åtta. På Svårare blad läser du sex meningar och barnen ringar in rätt bok på varje rad. Meningarna står längst ner på bladet; säg dem högt, för det är meningen och inte bilden som avgör. Faktaboken har en björn i skogen och ett förstoringsglas på framsidan, sagoboken en björn med krona. Låt barnen förklara varför när de är osäkra.',
      },
    },

    // ── Förskoleklass: De första bokstavsljuden ──────────────────────────────────────────────────────────────────
    'K:beginning-sounds#s-och-o': {
      title: 'Bokstäverna S och O',
      objective: 'Barnen lär sig ljud och form för S s och O o: de drar ut sss och ooo, spårar stora och lilla bokstaven, hittar bilder som börjar på s och bilder där de hör o.',
      routine: 'Dag 1: Ljudpåsen: i en påse ligger till exempel en sax, en strumpa, en sten, en ost och en bok. Ett barn i taget tar upp en sak, säger ordet och drar ut ljuden. Börjar ordet på sss läggs saken i s-ringen; hör barnen ooo i ordet läggs den i o-ringen. Skriv S och O stort i luften tillsammans. Dag 2: bladen.',
      note: {
        mistake: 'Barnen säger bokstavsnamnet ”ess” eller lägger till en vokal: ”sö”. På O-halvan letar de bara efter bilder som börjar på o och missar bilder där o hörs i mitten eller sist. O:et i ost är kort och låter annorlunda än i sol, och det förvirrar en del.',
        words: 'Säg: ”S är ett ljud vi kan dra ut, sssss.” ”O kan vi också dra ut: ooo.” Fråga: ”Börjar sten på sss? Hör du ooo i mor?” Säg ljudet, inte namnet: inte ”ess”, utan sss. Använd läsebokens bokstavsgest om klassen har en.',
        watch: 'Lättare blad: spåra och ringa in bilderna, sex på varje halva. Grundblad: barnen färglägger rutan som visar om ljudet hörs först, i mitten eller sist (svan, glas, häst, ost). Svårare blad: barnen skriver s eller o under bilderna. Benämn bilderna tillsammans först. Bladen följer en ordning där s, o, l och a kommer först; har er läsebok en annan ordning tar du bladet när bokstäverna kommer där.',
      },
    },
    'K:beginning-sounds#l-och-a': {
      title: 'Bokstäverna L och A',
      objective: 'Barnen lär sig ljud och form för L l och A a, drar ut lll och aaa, hittar bilder som börjar på dem, hör var ljudet finns i ordet och läser de första stavelserna.',
      routine: 'Dag 1: Lyssnarpromenad: barnen går runt i rummet och letar saker som börjar på lll eller aaa, till exempel lampa, lim, lås eller ask. Varje sak får en lapp med L eller A. Forma sedan l och a av snöre eller piprensare på bänken. Dag 2: dra ihop l och a på tavlan: håll ut lll och glid över till aaa. Sedan bladen.',
      note: {
        mistake: 'Barnen säger bokstavsnamnet ”ell” i stället för lll och hör inte skillnad på l först och l i mitten eller sist. Vid A tror de att ett ord börjar på a bara för att a finns någonstans i det. När de läser stavelserna säger de ljuden var för sig, ”l … a”, och hör inte att det blir en stavelse.',
        words: 'Säg: ”Lll: tungan uppe bakom tänderna och låt ljudet komma ut.” ”Aaa: gapa stort.” För stavelserna: ”Peka på l, säg lll och glid över till aaa utan paus: la.” Fråga: ”Hör du lll först, i mitten eller sist i pil?”',
        watch: 'Lättare blad: spåra och ringa in bilderna som börjar på l eller a. Grundblad: färglägg rutan som visar var ljudet hörs, till exempel i val, glas, katt och myra. Svårare blad: skriva bokstaven under bilderna som börjar på den och läsa fem stavelser, med en ring att fylla i för varje läsning. Stavelserna har bara s, o, l och a. Följer er läsebok en annan ordning, vänta med bladet tills de fyra bokstäverna är införda.',
      },
    },
    'K:segment-phonemes#sol-sal-och-ola': {
      title: 'Ljuda ihop: sol, sal och Ola',
      objective: 'Barnen ljudar ihop sina första stavelser och ord med s, o, l och a genom att dra ut varje ljud och glida över till nästa, och läser sol, sal, Ola och sola.',
      note: {
        mistake: 'Barnen säger ljuden ett och ett med paus, ”s – o – l”, och får inte ihop dem, eller läser första bokstaven och gissar: sol blir säl. Sal är ett nytt ord för många, och Ola och sola blandas ihop. En del läser stavelserna baklänges, så att os blir so.',
        words: 'Säg: ”Håll kvar ljudet tills nästa kommer och låt fingret glida längs pilen: sss-ooo.” ”Sal är ett stort rum, som matsalen.” ”Ola är ett namn, därför stor bokstav.” I Ljudrutor visar du sol: barnen lägger en bricka i en ruta för varje ljud medan de säger ljuden, och när rutorna är fyllda drar ni fingret över pilen och ordet sägs. Ljuden säger du själv.',
        watch: 'Överst på alla blad står s, o, l och a med en bild var (sax, ost, lampa, apa). Lättare blad: åtta stavelser att läsa med fingret längs pilen och en ring att fylla i för varje läsning. Grundblad: sol, sal och Ola; barnen ritar sol och Ola, sal läser de bara. Svårare blad: sol, sal, Ola och sola, och barnen ritar till sol, Ola och sola. Den som läser rätt men tvekar behöver fler varv, inte nya ord.',
      },
    },
    'K:beginning-sounds#r-i-och-m': {
      title: 'Bokstäverna R, I och M',
      objective: 'Barnen lär sig ljud och form för R r, I i och M m, hittar bilder som börjar på dem, hör om ljudet finns först, i mitten eller sist och läser sina första ord, till exempel ros, lim och lama.',
      routine: 'Dag 1: Tre ringar på golvet med R, I och M. Du säger ett ord (ris, mus, igelkott, räv, mössa, is), och barnen hoppar in i ringen för ordets första ljud. Mmm säger de med stängd mun och känner hur det surrar i läpparna; iii med ett brett leende. Dag 2: bladen.',
      note: {
        mistake: 'Barnen säger r på olika sätt, rullat eller skorrande längre bak, och tror att det ena är fel. Bilder med ovanliga namn lockar till gissningar: istapp, igloo och rädisa. När ljudet ska hittas i mitten eller sist svarar många först, för att de bara lyssnar på början.',
        words: 'Säg: ”Mmm: stäng munnen och låt det surra.” ”R kan låta olika hos olika barn, rrr eller ett skorrande r, och båda är r.” Fråga: ”Var hör du mmm i tumme? Först, i mitten eller sist?” När barnen läser: ”Peka på varje bokstav, säg ljudet och glid ihop.”',
        watch: 'Lättare blad: spåra och ringa in bilderna som börjar på r, i och m. Grundblad: färglägg rutan som visar var ljudet hörs, till exempel i dörr, kniv, trumma och lim. Svårare blad: skriva bokstaven under bilderna och dra streck från tre ord till rätt bild. Benämn bilderna tillsammans först; en räka och en rädisa kan heta något annat hemma. Bladen följer ordningen s, o, l, a, r, i, m; följer ni en annan läsebok, ta bladet när bokstäverna är införda.',
      },
    },
    'K:cvc-build#bygga-ord-med-magnetbokstaver': {
      title: 'Bygga ord med bokstavskort',
      objective: 'Barnen bygger ord med bokstäverna s, o, l, a, r, i och m, ett ljud i varje ruta, till exempel sol, ros, lim och lama, ljudar ihop dem och byter en bokstav så att det blir ett nytt ord.',
      note: {
        mistake: 'Barnen lägger korten i den ordning de hittar dem eller sätter vokalen först: ”osl”. I lama glöms ofta det sista a:et. När en bokstav ska bytas bygger många ett helt nytt ord från början, eller byter fel bokstav och läser inte det de fick.',
        words: 'Säg: ”Säg ordet långsamt. Vilket ljud hör du först? Lägg det kortet i första rutan.” ”Läs det du har byggt med fingret under: sss-iii-lll.” Vid bytet: ”Vilket ljud är nytt? Ta bara bort den bokstaven.” I Magnetbokstäver drar barnen bokstäver till tavlan; ett tryck på en bricka säger bokstavens ord, sol för s, och knappen Läs ordet läser upp ord som verktyget känner, som sol, ros och lim.',
        watch: 'Alla tre bladen har kort att klippa ut med s, o, l, a, r, i och m. Lättare blad: första bokstaven står redan i rutan. Grundblad: alla rutor är tomma. Svårare blad: barnen bygger ett ord, läser det och byter en bokstav så att det blir ordet till bilden eller ordet du säger; vilka ord du ska säga står i lärardelen. Ram är en bildram. Klipp ut korten dagen innan och lägg dem i ett kuvert.',
      },
    },
    'K:vowels-consonants': {
      title: 'Vokaler och konsonanter',
      objective: 'Barnen lär sig att a, e, i, o, u, y, å, ä och ö är vokaler, ljud man kan sjunga med öppen mun, och sorterar små bokstäver i lådorna Vokaler och Konsonanter.',
      routine: 'Dag 1: Sjung vokalerna tillsammans, en i taget och med öppen mun (aaa, eee, iii …), och jämför med k och p, där läpparna eller tungan stänger. Dela ut bokstavskort: den som har en vokal ställer sig i vokalringen, de andra i konsonantringen. Kontrollera tillsammans: kan vi sjunga en sång på den? Dag 2: bladet.',
      note: {
        mistake: 'Barnen tror att y är en konsonant och glömmer å, ä och ö. Har de lärt sig att s och m går att dra ut lägger de dem bland vokalerna. På bladet finns också bokstäver som c, w och z, som många inte känner igen än.',
        words: 'Säg: ”Vokalerna kan vi sjunga med öppen mun: a, e, i, o, u, y, å, ä, ö.” ”När vi säger en konsonant är något i munnen i vägen: läpparna, tungan eller tänderna.” Fråga: ”Kan du sjunga en sång på ö? Vad gör läpparna när du säger p?”',
        watch: 'Bladet finns bara som Grundblad, i fem varianter med nio små bokstäver var. Barnen skriver av bokstäverna i rätt låda och stryker över dem i raden. Gå först igenom bokstäverna som barnen inte känner igen. Sätt upp de nio vokalerna på väggen i en egen färg och låt dem sitta kvar.',
      },
    },

    // ── Åk 1: Bokstäver och ljud: s, o, l, a, r, i och m ──────────────────────────────────────────────────────────
    '1:letter-sound-intro#s-o-l-och-a': {
      title: 'S, O, L och A: ljud man kan dra ut på',
      objective: 'Eleverna repeterar ljud och form för S, O, L och A, skriver stora och små bokstäver med rätt start, hittar bilder med ljuden och läser och skriver sol, sal, Ola och sola.',
      routine: 'Dag 1: Långa ljud: eleverna drar ut sss, ooo, lll och aaa så länge de orkar och känner var ljudet bildas. Skriv bokstäverna stort på tavlan, låt elever spåra dem i rätt riktning och läs sol, sal, Ola och sola tillsammans. Dag 2: diktamen på tavlan med de fyra orden, sedan bladet på rätt nivå.',
      note: {
        mistake: 'Eleverna börjar bokstäverna nerifrån eller skriver a som en ring med en pinne bredvid. På O-raden letar de bara efter bilder som börjar på o och missar bilder där o hörs i mitten eller sist, som bok och sko. Ola skriver de med liten bokstav, och i sola lämnar de sista rutan tom.',
        words: 'Säg: ”Börja vid pricken och följ pilen.” ”Säg ljudet medan du skriver: sss.” Vid orden: ”Dra ut ljuden och glid över: sss-aaa-lll.” ”Ola är ett namn och får stor bokstav.” I Bokstavsverkstaden väljer du s, o, l eller a; lysmasken visar vägen och eleven skriver med fingret. Verktyget säger bokstavens namn; ljudar ni, stäng av rösten i inställningarna.',
        watch: 'Lättare blad: spåra och skriva bokstäverna och ringa in bilderna. Grundblad: dessutom läsa sol, sal, Ola och sola och rita till sol, Ola och sola; sal läser de bara. Svårare blad: skriva de fyra orden efter diktamen, ett ljud i varje ruta; ordningen står i lärardelen. Har er läsebok en annan ordning, ta bladet när de fyra bokstäverna är införda.',
      },
    },
    '1:letter-sound-intro#r-i-och-m': {
      title: 'R, I och M',
      objective: 'Eleverna lär sig ljud och form för R, I och M, hittar bilder som börjar på dem och skriver ord med de sju första bokstäverna, ett ljud i varje ruta, till exempel sol, ram, lim och lama.',
      routine: 'Dag 1: Eleverna säger rrr på sitt sätt, rullat eller skorrande, och mmm med stängd mun. De skriver r, i och m i luften och på varandras ryggar och gissar, och bygger sedan ord i par i Magnetbokstäver. Dag 2: byt en bokstav i taget på tavlan (mor, mos, ros, ris), sedan bladet på rätt nivå.',
      note: {
        mistake: 'Eleverna skriver en bokstav per stavelse eller hoppar över vokalen: ”rs”. M skrivs med en båge för lite, och i:s prick glöms så att det liknar l. När bilden heter något annat hemma, en tavla i stället för en ram, stämmer inte rutorna, och på Grundblad finns ingen första bokstav som hjälp.',
        words: 'Säg: ”Säg ordet långsamt och lägg ett finger för varje ljud: r – i – s. Tre ljud, tre rutor.” ”I får sin prick sist.” På Svårare blad: ”Läs ordet. Vilket ljud ska bytas? Byt bara det.” I Magnetbokstäver bygger eleverna ord på tavlan; ett tryck på brickan säger bokstavens ord, räv för r, och knappen Läs ordet läser upp ord som verktyget känner, som ros och ris.',
        watch: 'Lättare blad: spåra, skriva, ringa in och skriva fyra ord när första bokstaven står. Grundblad: alla rutor är tomma. Svårare blad: läsa ett ord och byta en bokstav så att det blir ordet till bilden eller det du säger, till exempel mos blir mor; orden står i lärardelen. Benämn bilderna först: ram är en bildram. Bladen följer ordningen s, o, l, a, r, i, m; följer ni en annan läsebok, vänta tills bokstäverna är införda.',
      },
    },
    '1:tricky-words-said-was-of-could#och-jag-ar-och-det': {
      title: 'Hjärteorden och, jag, är och det',
      objective: 'Eleverna lär sig läsa och, jag, är och det som hjärteord: de ser vilken del som inte låter som den stavas, spårar och skriver orden och hittar dem bland andra ord och i korta meningar.',
      note: {
        mistake: 'Eleverna ljudar och bokstav för bokstav, o-c-h, och känner inte igen ordet de säger hela dagarna. Jag och det läser de med g och t, så som det står. I rutnätet färgläggs ord som liknar, och är tror många går att ljuda fast ä inte är infört än.',
        words: 'Säg: ”Hjärtat visar den del vi lär oss utantill. I jag hörs inte g:et, i det hörs inte t:et.” ”Och säger vi å eller ock, så det lär vi oss som ett helt ord.” ”Är lär vi oss som helhet tills ä kommer.” I Hjärteord finns alla fyra orden på första hyllan; eleverna trycker på varje ruta och hjärtat visar delen att lära utantill.',
        watch: 'Följ bladet: och har hjärtat över hela ordet, eftersom o låter å och ch låter k eller ingenting. Är lär ni er som helhet tills ä kommer. Lättare blad: ett ord i taget. Grundblad: alla fyra i ett rutnät med tolv ord. Svårare blad: läsa korta meningar (Det är ris.) och stryka under hjärteorden. Sätt upp orden på ordväggen.',
      },
    },
    'K:word-picture-match#de-forsta-orden': {
      title: 'Läsa de första orden: sol, ris och mor',
      objective: 'Eleverna läser ljudningsbara ord med s, o, l, a, r, i och m på en läsmatta, läser orden flera gånger tills det går lätt och visar att de har förstått genom att dra streck till rätt bild eller rita till en mening.',
      routine: 'Dag 1: Ordjakt: sätt upp ordkort från läsmattan runt i klassrummet (sol, ris, mor, lim, mos). Eleverna går i par, läser korten för varandra och gör tummen upp när kompisen har läst rätt. Samla korten på tavlan och prata om vad sil, rim och mos betyder. Dag 2: läsmattan och bladet.',
      note: {
        mistake: 'Eleverna läser första bokstaven och gissar ett ord de känner: mos blir mor, sil blir sol. Ord som sil, rim och mos känner många inte igen, och då märker de inte när de har läst fel. När de ska kryssa rutorna läser de bara de ord de redan kan.',
        words: 'Säg: ”Peka på första bokstaven, säg ljudet och glid till nästa.” ”Blev det ett ord du känner? Vad betyder det?” Till paren: ”Läs mattan för din kompis. Kompisen följer med fingret och säger till om ett ord blev fel.” Vid meningarna: ”Läs hela meningen innan du ritar.”',
        watch: 'Lättare blad: tolv ord med tre ljud och fyra ord att dra streck till bild (sol, ros, lim, ram). Grundblad: även ord med fyra ljud, som lama, rosa och Lisa, och fem bilder. Svårare blad: läsmattan och fyra korta meningar att rita till, till exempel Ola solar. Det finns fem rutor att kryssa för läsningarna. Ram är en bildram. Lyssna efter tempot: andra gången ska det gå fortare.',
      },
    },
    '1:handwriting-start-and-line': {
      title: 'Handstil: börja rätt och följ skrivlinjen',
      objective: 'Eleverna övar att börja varje bokstav vid pricken, följa pilen och låta bokstaven stå på linjen, i tre bokstavsfamiljer: runda (o, a), raka (l, i) och med båge (r, m).',
      note: {
        mistake: 'Eleverna börjar o och a nerifrån eller går runt åt fel håll. Små bokstäver blir lika höga som l eller sticker över den streckade linjen. I m lyfter många pennan mellan bågarna, och på Svårare blad sitter orden ihop eller står långt isär.',
        words: 'Säg: ”Börja vid pricken, följ pilen och lyft inte pennan för tidigt.” ”O och a börjar likadant, uppe och runt åt vänster.” ”De små bokstäverna når den streckade linjen, l går ända upp.” Ringa in din finaste: ”Varför är den finast?” I Bokstavsverkstaden väljer du en bokstav; lysmasken visar vägen på stödlinjerna och eleven skriver med fingret. Pilar och nummer kan visas.',
        watch: 'Lättare blad: spåra hela raden. Grundblad: spåra den första bokstaven och skriva tre själv. Svårare blad: en bokstav ur varje familj, och sedan skriva av tre ordgrupper med jämna mellanrum, till exempel sol och ris. Titta på handen medan eleven skriver: startpunkten och riktningen är viktigare än hur fint det blir. Sitter pennan i näven, visa pennfattningen igen.',
      },
    },

    // ── Åk 1: Ljuda, läsa och stava ord (live) ─────────────────────────────────────────────────────────────────────
    '1:syllable-vowel': {
      title: 'En vokal i varje stavelse',
      objective: 'Eleverna läser bildord där bågar visar stavelserna, sätter en prick på vokalen i varje båge och upptäcker att varje stavelse har en vokal.',
      routine: 'Dag 1: Vokalkungarna: nio elever får var sin vokal (a, e, i, o, u, y, å, ä, ö) och en papperskrona. Skriv ett ord från klassen på tavlan med bågar under stavelserna, till exempel ba-nan. Klassen klappar stavelserna, och kungarna vars vokal finns i en båge ställer sig vid den. Räkna bågar och kungar. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna sätter pricken på första bokstaven i bågen eller på en konsonant som hörs tydligt. Y och å glöms som vokaler och får ingen prick. I stavelser som slutar på ett svagt e, som i -de och -kel, missar många e:et. Andra sätter en prick på varje bokstav i bågen.',
        words: 'Säg: ”Varje båge är en stavelse, och varje stavelse har en vokalkung.” ”Vokalerna är a, e, i, o, u, y, å, ä och ö.” Fråga: ”Säg stavelsen långsamt. Vilket ljud kan du sjunga?” ”Hur många bågar? Hur många prickar?”',
        watch: 'Exemplet kanin står överst. Lättare blad: fyra ord med två stavelser. Grundblad: sex ord, några med tre stavelser. Svårare blad: åtta ord, en del längre. Bladen finns med olika teman, till exempel leksaker, blommor och frukt; läs bildorden tillsammans först, för många har bokstäver som ännu inte är införda. Bladet kallar vokalen kung; säg också vokal, så att eleverna får båda orden.',
      },
    },

    // ── Åk 1: Bokstäver och ljud: n, e, t, u, f och å ─────────────────────────────────────────────────────────────
    '1:letter-sound-intro#n-e-och-t': {
      title: 'N, E och T',
      objective: 'Eleverna lär sig ljud och form för N, E och T, hör att t inte går att dra ut som n, och läser och skriver ord med de nya bokstäverna, till exempel sten, stol och tomat.',
      routine: 'Dag 1: Långa och korta ljud: eleverna drar ut nnn och eee så länge de kan, och säger t så kort det går med handen framför munnen. Sortera ljud: de som går att dra ut och de som tar slut direkt. Dag 2: läs ord med n, e och t från tavlan (nos, ren, tant), sedan bladet på rätt nivå.',
      note: {
        mistake: 'Eleverna säger t som ”te” eller ”tö”, och då går ord med t inte att ljuda ihop. Långt e (ren) och ä låter för en del nästan likadant. N skrivs spegelvänt eller med en båge för mycket, som m. I tomat skriver de konsonanterna och tappar vokalerna.',
        words: 'Säg: ”Nnn kan vi dra ut. T kan vi inte dra ut: det är ett kort ljud, utan något efter.” ”Säg nos: nnn-ooo-sss, och glid ihop.” ”Ren har ett långt e. Lyssna: reeen.” I Bokstavsverkstaden skriver eleverna n, e och t med fingret efter lysmasken; byt mellan liten och stor bokstav.',
        watch: 'Lättare blad: spåra, skriva och ringa in bilder som börjar på n och t och bilder där e hörs. Grundblad: dessutom läsa sten, stol, ost och tomat och dra streck till bilden. Svårare blad: skriva orden till bilderna, ett ljud i varje ruta; stol får fyra rutor och tomat fem. Sten och stol har två konsonanter i början. Inför er läsebok n, e och t senare, ta bladet då.',
      },
    },
    '1:blends-start': {
      title: 'Två konsonanter i början: sten, tre och stol',
      objective: 'Eleverna hör och läser ord som börjar med två konsonanter (st, tr, sn och sl), ringar in eller skriver de två första bokstäverna och skriver hela ord, ett ljud i varje ruta.',
      routine: 'Dag 1: Ljudtåget: fyra elever står på rad med var sin bokstav (s, t, o och l). Klassen säger ljudet när eleven kliver fram, först långsamt och sedan fortare: stol. Byt ut eleverna, så att andra ord börjar på sn, sl och tr. Låt klassen hitta fler ord som börjar på st och tr. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna hör bara första konsonanten och skriver ”sol” för stol eller ”ten” för sten, eller lägger in en vokal emellan: ”sötol”. Sn och sm blandas ihop när de lyssnar. På Svårare blad känner många inte igen orden tron och trana och gissar.',
        words: 'Säg: ”Lyssna efter två ljud före vokalen: s-t-o-l. Håll ut s och lägg t direkt efter.” Fråga: ”Hur många ljud hör du före o:et?” När ordet är skrivet: ”Läs det du skrev. Blev det stol eller sol?” Förklara orden: ”En tron är en kungastol. En trana är en fågel.”',
        watch: 'Lättare blad: nio bilder, och eleven ringar in rätt bokstavspar bland tre. Grundblad: skriva de två första bokstäverna i två rutor och säga hela ordet. Svårare blad: skriva hela ord, ett ljud i varje ruta; till de två första finns bilder, resten säger du och de står i lärardelen. Benämn bilderna först: slips, snäcka, staket och stege.',
      },
    },
    '1:letter-sound-intro#u-f-och-a': {
      title: 'U, F och Å',
      objective: 'Eleverna lär sig ljud och form för U, F och Å, hör skillnaden mellan u, o och å och bygger och skriver ord med de nya bokstäverna, till exempel mus, fot och åsna.',
      routine: 'Dag 1: Läppgympa: eleverna säger uuu, ooo och ååå efter varandra och tittar i en spegel eller på kompisen: hur rundar läpparna sig? Fff säger de med tänderna mot underläppen och känner luften på handen. Dag 2: bygg ord i Magnetbokstäver, sedan bladet på rätt nivå.',
      note: {
        mistake: 'Eleverna blandar ihop o och å, eftersom o ibland låter som å (som, kom), och elever med ett annat modersmål läser ofta o som å. Uuu är svårt att höra för många som inte har ljudet i sitt språk. F och v låter nästan likadant, och å skrivs utan ring.',
        words: 'Säg: ”Fff: tänderna mot underläppen och blås.” ”Ååå: runda läpparna, men gapa lite mer än när du säger ooo.” ”Sur, bok, gås: lyssna efter vokalen i mitten.” I Magnetbokstäver bygger eleverna ord som sur, lus och får; ett tryck på brickan säger bokstavens ord, uggla för u, får för f och åsna för å, och knappen Läs ordet läser upp orden.',
        watch: 'Lättare blad: spåra, skriva och ringa in bilder som börjar på f och bilder där u eller å hörs. Grundblad: dessutom en rad där eleven säger orden och ringar in vokalen: u, o eller å. Svårare blad: skriva fyra ord till bilder, till exempel mus, fot och åsna. Benämn duva och ubåt tillsammans. Bladen följer ljudningsordningen; har er läsebok u, f och å senare, vänta med bladet.',
      },
    },
    '1:tricky-words-said-was-of-could#de-som-pa-och-till': {
      title: 'Hjärteorden de, som, på och till',
      objective: 'Eleverna lär sig läsa de, som, på och till som hjärteord, läser dem i meningar, skriver rätt hjärteord i luckor och skriver orden ur minnet.',
      note: {
        mistake: 'Eleverna läser de som det står och som med o som i sol. När de skriver blir de ”dom”, och till skrivs med ett l. I luckorna väljer de ord efter bilden eller sätter de först i varje mening.',
        words: 'Säg: ”De säger vi dom, men vi skriver d och e.” ”I som låter o som å.” ”Till har två l.” ”På har ett p som vi inte har lärt oss än; vi lär oss hela ordet.” I luckorna: ”Läs meningen och säg hm vid luckan. Pröva varje ord: låter det rätt?” I Hjärteord finns de på första hyllan; som bygger du under Mina ord med hjärtat på o och visar på tavlan.',
        watch: 'På och till blir ljudningsbara när p och dubbelteckning kommer; tills dess lär ni er dem som hela ord och sätter upp dem på ordväggen. Lättare blad: ett ord i taget med en mening (De är ute.). Grundblad: välja rätt hjärteord i sex meningar. Svårare blad: du säger orden, eleverna viker bakåt vid strecket, skriver ur minnet och rättar själva; ordningen står i lärardelen.',
      },
    },
    'K:capital-letter': {
      title: 'Läsa meningar med stor bokstav och punkt',
      objective: 'Eleverna läser korta meningar av ljudningsbara ord och hjärteord, ser att en mening börjar med stor bokstav och slutar med punkt och skriver meningar rätt.',
      routine: 'Dag 1: Meningsremsor: skriv tre meningar från klassen på remsor och klipp dem i ord. Varje elev håller ett ord och klassen bygger meningen på golvet: eleven med ordet som har stor bokstav ställer sig först, en elev med en stor röd punkt ställer sig sist. Läs meningen tillsammans och byt plats på två ord: är det fortfarande en mening? Dag 2: bladet.',
      note: {
        mistake: 'Eleverna tror att stor bokstav bara hör till namn, som Ola och Nils, och skriver musen och solen med liten bokstav när meningen börjar med dem. Punkten hamnar efter varje ord eller i slutet av raden i stället för efter meningen. På Svårare blad skriver de meningen rätt men glömmer punkten eller mellanrummen.',
        words: 'Säg: ”En mening börjar med stor bokstav och slutar med punkt. Punkten betyder: nu är meningen slut, andas.” Fråga om en mening som börjar med Musen: ”Varför har musen stor bokstav här?” Säg: ”Ett namn har alltid stor bokstav, var det än står.” Läs meningen högt och stanna vid punkten.',
        watch: 'Lättare blad: läsa sex meningar och dra streck till rätt bild. Grundblad: ringa in den stora bokstaven och punkten i fem meningar och skriva av en mening. Svårare blad: meningarna saknar stor bokstav och punkt, och eleven skriver dem rätt. Meningarna har bara införda bokstäver och hjärteord. Titta också på mellanrummen i den avskrivna meningen.',
      },
    },

    // ── Åk 1: Högläsning, boksamtal och berättande ───────────────────────────────────────────────────────────────
    '1:talk-rules': {
      title: 'Lyssna, vänta och bygga vidare',
      objective: 'Eleverna övar fyra steg i ett samtal, i par och i helklass: lyssna, vänta på sin tur, fråga ”Hur menar du?” och lägga till ”Jag tycker också …”. Efteråt kryssar de vad de gjorde.',
      routine: 'Dag 1: EPA (enskilt, par, alla): ställ en fråga, till exempel ”Vad är bäst med rasten?” Eleverna tänker enskilt, pratar i par och berättar sedan för alla. I paren håller den som pratar en pratpinne; kompisen lyssnar, frågar ”Hur menar du?” och lägger till något. Byt roller. Dag 2: samtal i helklass med samtalskortet, sedan kryssar eleverna.',
      note: {
        mistake: 'Eleverna väntar på sin tur men lyssnar inte; när de får ordet upprepar de sitt eget svar. ”Jag tycker också” blir att säga samma sak igen. Frågan ”Hur menar du?” uppfattas som kritik, och många kryssar i alla rutor.',
        words: 'Säg: ”Bygga vidare betyder att säga något som hänger ihop med det kompisen sa.” Ge ramar: ”Hur menar du?” ”Jag tycker också … för att …” ”Jag håller inte med, för …” Efteråt: ”Vem sa något som du byggde vidare på?”',
        watch: 'Lättare blad: du läser samtalskortet och eleverna pekar på bilderna; efter samtalet kryssar de vad de gjorde. Grundblad: dessutom rita vad kompisen sa och vad de själva lade till. Svårare blad: skriva en egen fråga till en kompis. Lyssna på några par i stället för att leda alla: hör du ett ”för att” är samtalet på väg.',
      },
    },
    '1:book-talk': {
      title: 'Boksamtal: före, under och efter läsningen',
      objective: 'Eleverna gissar vad en bok handlar om utifrån framsidan, säger under högläsningen vad som händer och berättar efteråt vad de tyckte och vad boken påminde dem om.',
      routine: 'Dag 1: Välj en bilderbok. Före: visa framsidan och läs titeln; eleverna gissar i par. Under: stanna två eller tre gånger och fråga vad som händer nu och vad som kan hända sedan. Efter: tummen upp, mitten eller ner, och en mening var om vad boken påminde om. Dag 2: läs boken igen och låt eleverna fylla i bladet.',
      note: {
        mistake: 'Gissningen före läsningen blir bara vad bilden visar, eller vad eleven önskar. Under läsningen återberättar eleverna allt i stället för det viktigaste. Efteråt säger nästan alla ”bra” eller ”rolig” utan att säga varför, och kopplingen till det egna livet blir en ny berättelse som inte har med boken att göra.',
        words: 'Före: ”Titta på framsidan och titeln. Vad tror du att boken handlar om? Varför tror du det?” Under: ”Vad är det viktigaste som har hänt hittills?” Efter: ”Boken var … för att …” ”Boken påminde mig om när jag …” Om gissningen: ”Jag trodde … men det var …”',
        watch: 'Bladet passar till alla bilderböcker. Lättare blad: eleverna ritar i alla tre rutorna. Grundblad: de skriver ett ord till varje teckning; ljudenlig stavning är bra. Svårare blad: i rutan Efter skriver de en mening med ramen Boken var … för att …; läs ramen tillsammans. Alla ringar in ett ansikte för vad de tyckte. En ändrad gissning är bra läsning, inte ett fel.',
      },
    },
    '1:characters-setting-events': {
      title: 'Personerna i berättelsen',
      objective: 'Eleverna lyssnar på berättelsen om Sam som är rädd för mörkret, ritar Sam, ringar in ord som passar honom och visar hur han kände sig i början, i mitten och i slutet.',
      routine: 'Dag 1: Läs Sam och ficklampan med släckt taklampa och en ficklampa. Stanna på tre ställen; eleverna visar med ansiktet hur Sam känner sig och säger varför. Ställ en stol mitt i ringen: den som sitter där är Sam och svarar på klassens frågor, till exempel varför han gick ut. Dag 2: läs berättelsen igen och sedan bladet.',
      note: {
        mistake: 'Eleverna beskriver hur Sam ser ut på sin teckning, inte vad han gör eller känner. Många ringar bara in glad, eftersom slutet är glatt, och missar modig, som visar vad Sam gjorde. Att vara rädd och ändå göra något är svårt att få ihop: många tror att den som är rädd inte kan vara modig.',
        words: 'Fråga: ”Hur vet vi att Sam var rädd? Vad står det?” ”Sam var rädd för mörkret. Vad gjorde han ändå? Vilket ord på bladet passar då?” Om varje ord: ”Passar det Sam? Var i berättelsen ser vi det?” Om ansiktena: ”Hur kände sig Sam i början, i mitten och i slutet?”',
        watch: 'Berättelsen står i lärardelen. Orden att ringa in läser du: fyra på Lättare blad, sex på Grundblad och åtta på Svårare blad, eftersom de inte går att ljuda än. Snäll går också att försvara på Svårare blad: Sam bär in Misse och ger henne mat. Svårare blad: en mening med ramen Först var Sam … men till sist …. Ansiktena: början rädd, mitten ledsen, slutet glad; rädd i mitten går också att försvara.',
      },
    },
    '1:story-sequencing#lyssna-och-aterberatta': {
      title: 'Lyssna och återberätta',
      objective: 'Eleverna lyssnar på en kort berättelse, klistrar bilderna i ordning på en remsa med början, mitten och slut och återberättar för en kompis, som kryssar när alla delar har kommit med.',
      note: {
        mistake: 'Eleverna återberättar bara slutet, eller börjar med det de tyckte var roligast. Andra hittar på nya händelser eller berättar allt de minns i en lång rad med ”och sen”. På Grundblad klistras bilden som inte hör till berättelsen in ändå.',
        words: 'Säg: ”Vad hände i början? Vad hände sedan? Hur slutade det?” ”Berätta med egna ord, men bara det som hände i berättelsen.” Till kompisen: ”Kryssa när du har hört början, mitten och slutet.” I Sagolinan hänger eleverna upp korten till Bakdagen; Spela upp min berättelse läser dem i den ordning de hänger, med först, sedan, efter det och till sist.',
        watch: 'Berättelserna står i lärardelen: Grodan som ville se havet och Draken som flög iväg. Lättare blad: tre bilder att klistra in. Grundblad: fyra bilder, och en hör inte till berättelsen och läggs åt sidan. Svårare blad: två bilder att klistra in, och slutet ritar eleven själv. Läs berättelsen två gånger innan eleverna klipper.',
      },
    },
    '1:rhyming#sanger-ramsor-och-dikter': {
      title: 'Rim och ramsor',
      objective: 'Eleverna lär sig en kort ramsa utantill, läser den tillsammans med inlevelse, hittar orden som rimmar, sätter en prick över varje stavelse på första raden och ritar en bild till ramsan.',
      routine: 'Dag 1: Lär klassen en ramsa eller en sång ni kan, till exempel Ole dole doff, och klappa stavelserna. Säg ramsan högt, viskande och med olika röster. Stanna före rimordet och låt klassen fylla i. Dag 2: ramsan på bladet: läs den i kör, lär er den utantill och klappa första raden innan eleverna fyller i.',
      note: {
        mistake: 'Eleverna ringar in ord som ser lika ut i början i stället för ord som låter lika i slutet. När de klappar stavelser klappar de en gång per ord, så att en rad med fem stavelser får tre klapp. På Svårare blad skriver de ett ord som passar i meningen men inte rimmar.',
        words: 'Säg: ”Ord som rimmar låter likadant i slutet: hus, mus.” ”Klappa och säg orden i stavelser. Hur många klapp blev det?” Vid luckan: ”Vad rimmar på ordet i raden före? Pröva flera ord och säg hela ramsan med vart och ett.”',
        watch: 'Lättare blad: rimorden står i fetstil och eleverna färglägger dem. Grundblad: eleverna hittar rimorden själva. I Grundbladets ramsa rimmar också ror på stor och mor; godta det. Svårare blad: sista raden saknar sitt rimord och eleven skriver ett eget; alla ord som rimmar räknas. Ramsorna och hur många prickar första raden ska ha står i lärardelen. Ramsan har bara införda bokstäver och hjärteord, så eleverna kan läsa den själva.',
      },
    },
    '1:show-and-tell': {
      title: 'Visa och berätta',
      objective: 'Eleverna tar med eller ritar en sak som betyder något för dem, planerar en kort muntlig berättelse med frågorna Vad är det? Var kommer den ifrån? Varför tycker jag om den?, berättar för klassen och svarar på en fråga.',
      routine: 'Dag 1: Visa själv en sak hemifrån och berätta med de tre frågorna; klassen ställer frågor. Eleverna ritar sin sak på planeringskortet och övar i par. Skicka hem en lapp om att ta med en sak. Dag 2: fyra eller fem elever berättar i ringen, resten under veckan; varje berättare svarar på en fråga.',
      note: {
        mistake: 'Eleverna läser upp stödorden eller tittar ner på kortet hela tiden. Andra berättar bara vad saken är och slutar där. Frågorna från klassen blir ofta kommentarer, ”Jag har också en sådan”, eller samma fråga varje gång.',
        words: 'Säg: ”Börja med vad det är. Berätta sedan var den kommer ifrån och varför du tycker om den.” ”Titta på klassen när du berättar. Kortet är bara till för att du ska komma ihåg.” Till klassen: ”Ställ en fråga som börjar med varför, hur eller när.”',
        watch: 'Lättare blad: eleven ritar sin sak och du läser frågorna. Grundblad: ett stödord på raden vid varje fråga. Svårare blad: en mening vid varje fråga och en fråga eleven vill att klassen ställer. Den som inte har något att ta med får rita sin sak; ingen ska behöva visa något hemifrån.',
      },
    },
    '1:follow-oral-instructions': {
      title: 'Gör som jag säger: muntliga instruktioner',
      objective: 'Eleverna lyssnar på och följer muntliga instruktioner i ett, två och tre steg genom att rita på en bild av ett hus, ett träd och en väg, och ger sedan själva en instruktion till en kompis.',
      routine: 'Dag 1: Gör som jag säger: säg en instruktion i ett steg (”Ställ dig bakom stolen.”), sedan i två och tre steg med lägesord (”Lägg pennan under boken och ställ dig bredvid dörren.”). Säg varje instruktion en gång. Låt sedan eleverna ge instruktioner till varandra i par. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna gör bara första eller sista steget i en instruktion med flera steg. Lägesorden blandas ihop: bakom och bredvid, över och under. Många börjar rita innan du har sagt klart och missar färgen eller antalet.',
        words: 'Säg: ”Lyssna klart innan du börjar. Jag säger det en gång.” ”Säg tyst för dig själv vad du ska rita och var.” När eleverna ger instruktioner: ”Säg vad, var och hur många.” Efteråt: ”Vilket ord var svårast att komma ihåg?”',
        watch: 'Instruktionerna står i lärardelen. Lättare blad: ett steg i taget (Rita en sol över huset.). Grundblad: två steg (Rita en bil på vägen och färglägg den blå.). Svårare blad: tre steg med mellan, bakom och bredvid. Alla blad har en ruta för kompisens instruktion. Titta på bilden efter varje instruktion, inte först i slutet.',
      },
    },

    // ── Åk 1: Bokstäver och ljud: k, ä, v, h, j och d ────────────────────────────────────────────────────────────
    '1:letter-sound-intro#k-a-och-v': {
      title: 'K, Ä och V',
      objective: 'Eleverna lär sig ljud och form för K, Ä och V, läser och skriver ord som ko, val, kvast och räv och hör skillnaden mellan e och ä.',
      routine: 'Dag 1: Viskleken: du viskar ord som börjar på k, ä eller v, och eleverna håller upp kortet med rätt bokstav. Vvv säger de med handen på halsen och känner surret; fff surrar inte. Dag 2: läs ord från tavlan (kul, vas, äta) och skriv dem i ljudrutor, sedan bladet på rätt nivå.',
      note: {
        mistake: 'Eleverna säger k som ”kå” och ljudar då fel. V och f blandas ihop, och ä skrivs som e eller a. I kvast hörs inte alltid v:et, och ordet får en ruta för lite. E och ä låter för en del elever likadant, särskilt i korta ord.',
        words: 'Säg: ”K är ett kort ljud, som t: k, utan något efter.” ”Vvv surrar, fff blåser: känn på halsen.” ”Lyssna på räv och ren: ä och e. Säg dem efter varandra.” I Bokstavsverkstaden visar lysmasken skrivordningen för k, ä och v, och eleven skriver efter med fingret.',
        watch: 'Lättare blad: spåra, skriva och ringa in bilder som börjar på k, ä och v. Grundblad: dessutom läsa fyra ord och dra streck till bilden. Svårare blad: skriva fyra ord i ljudrutor, till exempel räv, val och kvast, och ringa in e eller ä i ord som päron och ben. Kvast har fem rutor. Välj k-ord där k står före a, o, u, å, r eller l. Föreslår ett barn kyckling eller kär, säg att ordet börjar med bokstaven k men att k låter tj före e, i, y, ä och ö. Har er läsebok k, ä och v på ett annat ställe, ta bladet när de är införda.',
      },
    },
    '1:letter-sound-intro#h-j-och-d': {
      title: 'H, J och D',
      objective: 'Eleverna lär sig ljud och form för H, J och D, bygger och skriver ord som hus, hand, tand och duva och byter första bokstaven så att det blir ett nytt ord.',
      routine: 'Dag 1: Andas ut på en kall fönsterruta eller i handen: h. Säg jjj med tungan mot gommen. Eleverna samlar saker som börjar på h, j och d i tre lådor. Dag 2: bygg ord i Magnetbokstäver och byt första bokstaven, sedan bladet på rätt nivå.',
      note: {
        mistake: 'Eleverna hör inte h:et i början och skriver ”us”. D och b blandas ihop, och d skrivs spegelvänt. Bilden av en jacka kallas tröja, och då ringas den inte in. När första bokstaven ska bytas byter många den sista.',
        words: 'Säg: ”H är som när du andas ut på en kall ruta: h-h-h.” ”J: tungan mot gommen, jjj.” ”D är ett kort ljud, som t men mjukare.” Vid bytet: ”Hus. Byt första ljudet mot l. Vad blir det?” I Magnetbokstäver bygger eleverna ett ord och byter första brickan; knappen Läs ordet läser upp ord som verktyget känner, som hus och lus.',
        watch: 'Lättare blad: spåra, skriva, ringa in och skriva fyra ord när första bokstaven står. Grundblad: alla rutor är tomma. Svårare blad: läsa ett ord och byta första bokstaven så att det blir ordet till bilden, till exempel dal blir val. Benämn bilderna först: höna (inte tupp), jordglob, julkula och druvor. Bladen följer ljudningsordningen; inför er läsebok h, j och d senare, vänta med bladet.',
      },
    },
    '1:tricky-words-said-was-of-could#med-vad-hon-mig-och-dig': {
      title: 'Hjärteorden med, vad, hon, mig och dig',
      objective: 'Eleverna lär sig läsa med, vad, hon, mig och dig som hjärteord, skriver rätt ord i luckor i meningar och skriver en egen mening med två av orden.',
      note: {
        mistake: 'Eleverna skriver ”mej” och ”dej” som de säger, och ”me” och ”va”. Mig och dig blandas ihop i luckorna. Hon läser de med långt o, som i sol, och vad och var förväxlas när de läser snabbt.',
        words: 'Säg: ”Mig säger vi mej, men vi skriver i och g.” ”I med och vad hörs d:et ofta inte, men det ska skrivas.” ”Hon har ett kort o, som i ost, fast det bara står ett n efter.” ”Mig handlar om mig själv, dig om den jag pratar med.” I Hjärteord finns vad, mig och dig på första hyllan; med och hon bygger du under Mina ord med hjärtat där bladet har det och visar på tavlan.',
        watch: 'Lättare blad: två ord i taget och fyra meningar. Grundblad: alla fem orden och sex meningar. Svårare blad: spåra orden, skriva en egen mening med två av dem och rita till. Läs meningarna högt tillsammans innan eleverna fyller i. På bladet har mig och dig hjärtat över ig, och det är rätt: i:et låter e och g:et låter j, mej. Mej och dej i en egen text visar att eleven hör ljuden; visa hjärtat och öva stavningen.',
      },
    },
    'K:read-decodable-text': {
      title: 'Läsa en liten text med flyt',
      objective: 'Eleverna läser en kort ljudningsbar text flera gånger, först ljudande och sedan med flyt, med bågar under ord som hör ihop, och svarar på frågor om vad texten handlar om.',
      routine: 'Dag 1: Ekoläsning: du läser en mening från tavlan med inlevelse och klassen läser efter som ett eko. Rita bågar under orden som hör ihop och läs varje båge på ett andetag. Läs i par: en läser, den andra följer med fingret, sedan byter de. Dag 2: texten på bladet, tre läsningar och frågorna.',
      note: {
        mistake: 'Eleverna läser ord för ord med lika långa pauser, också inom en båge, eller ljudar varje ord igen vid andra läsningen. Några gissar på slutet av orden och läser hund där det står hunden. Frågorna besvaras med den bild som ser rolig ut, inte med det som står i texten.',
        words: 'Säg: ”Bågen visar ord som hör ihop. Läs dem på ett andetag: Mia har – hunden Doris.” ”Andra gången läser du så som du pratar.” Efter läsningen: ”Var står det? Peka.” ”Lät det som när du pratar?”',
        watch: 'Det finns två texter: Mia och hunden Doris, och Vera och hästen Raja. Lättare blad: tre meningar med bågar, tre läsrutor, två frågor med bildsvar och en ruta att rita i. Grundblad: sex meningar med bågar. Svårare blad: sex meningar utan bågar, en fråga med bild och en som eleven svarar på med en egen mening. Lyssna på tredje läsningen: går det fortare och låter det som tal?',
      },
    },
    '1:spell-picture-words#diktamen': {
      title: 'Diktamen: skriva ord som jag hör dem',
      objective: 'Eleverna skriver ord efter diktamen, ett ljud i varje ruta, kontrollerar sedan ordet ljud för ljud mot tavlan och rättar själva med grön penna.',
      note: {
        mistake: 'Eleverna skriver bokstavsnamn i stället för ljud eller tappar vokalen. I ord med två konsonanter efter varandra, som kvast och sand, tappar de den ena. När de rättar ändrar de hela ordet utan att jämföra ljud för ljud, eller suddar det de skrev.',
        words: 'Säg ordet, en mening med ordet och ordet igen: ”Räv. Räven springer. Räv.” Till eleverna: ”Säg ordet tyst för dig själv och skriv ett ljud i varje ruta.” Vid rättningen: ”Jämför ett ljud i taget. Stämmer det, bocka. Stämmer det inte, skriv rätt bokstav med grön penna ovanför.” I Diktamensbänken trycker du Säg ordet och sedan Ta fram ett: ordet kommer fram ett ljud i taget.',
        watch: 'Lättare blad: tio ord med tre ljud där första bokstaven står. Grundblad: ord med tre, fyra och fem ljud. Svårare blad: åtta ord och sist en mening med stor bokstav och punkt. Orden står i lärardelen. Diktamensbänkens första ordsamling har bland annat hus, räv, får, mus, sol, fot, lim, ros, säl och vas. Hoppa över bil, bok, båt, ben, bi, bo, kub och gås i verktygets ordsamling: b och g kommer senare. Andra ord skriver du på tavlan ljud för ljud.',
      },
    },

    // ── Åk 1: Läsa och skriva ord och meningar (live) ─────────────────────────────────────────────────────────────
    '1:story-key-details': {
      title: 'Läsa en kort berättelse',
      objective: 'Eleverna läser en kort berättelse på egen hand, svarar på fyra frågor vars svar står i texten och säger vad de tyckte om slutet.',
      routine: 'Dag 1: Skriv en kort berättelse på tavlan med ord eleverna kan ljuda, till exempel om klassens nalle. Dela ut fyra frågekort (Vem? Var? Vad hände? Hur slutade det?) och låt eleverna leta upp svaret; en elev ringar in raden där det står. Dag 2: bladet, först tyst läsning och sedan högt för en kompis.',
      note: {
        mistake: 'Eleverna svarar ur minnet eller utifrån bilderna och letar inte i texten. Var och vart blandas ihop. På Svårare blad skriver de av en hel mening ur texten, eller ett ord som inte svarar på frågan. Om slutet berättar de vad som hände i stället för vad de tyckte.',
        words: 'Fråga: ”Var står det? Peka i texten.” Säg: ”Var frågar efter en plats där något är. Vart frågar efter dit någon går eller springer.” Om slutet: ”Vad hände sist? Tyckte du om det? Varför?”',
        watch: 'Det finns två berättelser: Haren Hilda och räven, och Ali och kon Mira hos mormor. Lättare blad har sex meningar och bildsvar, Grundblad tio meningar och bildsvar, Svårare blad tio meningar och svar som eleven skriver på raden. Texten har bara bokstäver till och med h, j och d och hjärteorden till och med hon, mig och dig. Lyssna på högläsningen för kompisen: ord för ord eller i fraser?',
      },
    },

    // ── Åk 1: Bokstäver och ljud: g, y, p, b, ö och de ovanliga ──────────────────────────────────────────────────
    '1:letter-sound-intro#g-y-och-p': {
      title: 'G, Y och P',
      objective: 'Eleverna lär sig ljud och form för G, Y och P, hör skillnaden mellan i och y och läser och skriver ord som gris, fyr, apa och groda.',
      routine: 'Dag 1: Spegelleken: eleverna säger iii och rundar sedan läpparna utan att flytta tungan: då blir det yyy. De tittar på varandra och ser skillnaden. P säger de med en papperslapp framför munnen som fladdrar. Dag 2: sortera bildkort i en i-hög och en y-hög, sedan bladet på rätt nivå.',
      note: {
        mistake: 'Eleverna hör inte skillnad på i och y och skriver i för y. P blandas ihop med b och skrivs med magen åt fel håll. G skrivs som q, och svansen på g, y och p hamnar på linjen i stället för under den.',
        words: 'Säg: ”Säg iii och runda läpparna utan att flytta tungan: yyy.” ”P är ett kort ljud: blås ut luft, p.” Fråga: ”Ny, sy: hör du y? Bi, fin: hör du i?” I Bokstavsverkstaden skriver eleverna g, y och p efter lysmasken på stödlinjerna; visa var svansen går ner.',
        watch: 'Lättare blad: spåra, skriva och ringa in bilder som börjar på g och p och bilder där y hörs. Grundblad: dessutom sortera sex bilder efter i eller y. Svårare blad: skriva fyra ord i ljudrutor, till exempel gris, fyr och apa. Benämn sylt, gunga och fyr tillsammans först. Välj g-ord som gris, gås och gunga. Före e, i, y, ä och ö låter g ofta j (gilla, göra); säg det om ett barn föreslår ett sådant ord. Bladen följer ljudningsordningen; har er läsebok g, y och p på ett annat ställe, ta bladet då.',
      },
    },
    '1:letter-sound-intro#b-och-o': {
      title: 'B och Ö',
      objective: 'Eleverna lär sig ljud och form för B och Ö, bygger och skriver ord som bil, båt, ben och lök och hör skillnaden mellan o och ö.',
      note: {
        mistake: 'Eleverna vänder b och d och skriver d för b. Ö skrivs utan prickar eller som o. O och ö blandas ihop när de lyssnar, och mössa, med ett kort ö, låter för många inte som öra.',
        words: 'Säg: ”B: läpparna ihop och släpp, b. Pinnen först, sedan magen.” ”Ö: säg eee och runda läpparna, ööö.” Fråga: ”Kö: o eller ö? Säg ordet långsamt.” I Magnetbokstäver bygger eleverna bil, ben och lök, och knappen Läs ordet läser upp dem; ett tryck på brickan säger bil för b och öga för ö.',
        watch: 'Lättare blad: spåra, skriva, ringa in och skriva ord när första bokstaven står, till exempel båt, bil och banan. Grundblad: alla rutor tomma. Svårare blad: i stället för orden en rad där eleven säger orden och ringar in o eller ö. Benämn ö, ödla och öga först: en ö är ett land i vattnet. Bladen följer ljudningsordningen; inför er läsebok b och ö senare, vänta med bladet.',
      },
    },
    'K:letter-identification#b-d-och-p': {
      title: 'B, D och P: lätta att blanda ihop',
      objective: 'Eleverna skiljer b, d och p åt med en minnesbild för hur de skrivs, skriver rätt första bokstav i ord, sorterar ord efter första bokstaven och läser ordpar som bil och pil.',
      routine: 'Dag 1: Forma b, d och p med piprensare. Säg regeln medan alla skriver i luften: b, först pinnen, sedan magen; d, först en båge som i a, sedan en lång pinne; p, pinnen ner, sedan magen. Två elever bildar bokstaven med kroppen, och klassen säger vilken det blev. Dag 2: läs ordpar från tavlan, sedan bladet.',
      note: {
        mistake: 'Eleverna kan ljuden men skriver bokstaven spegelvänd, oftast d som b. De sorterar ord efter en bokstav någonstans i ordet, inte efter den första. I ordparen läser de första ordet rätt och gissar att det andra är samma ord.',
        words: 'Säg: ”b: först pinnen, sedan magen. d: först en båge som i a, sedan en lång pinne. p: först pinnen ner, sedan magen.” Fråga: ”Hör du b eller d i början? Säg ordet.” ”Titta på minnesbilden innan du skriver.”',
        watch: 'Lättare blad: bara b och d, sex ord med bild att skriva första bokstaven i, åtta ord att sortera och två ordpar. Grundblad: b, d och p, fyra ordpar. Svårare blad: du säger åtta ord, eleverna skriver dem och rättar själva med minnesbilden; ordningen står i lärardelen. Att vända bokstäver är vanligt i åk 1; minnesbilden på bänken hjälper mer än fler blad.',
      },
    },
    '1:letter-sound-intro#c-x-z-w-och-q': {
      title: 'C, X, Z, W och Q: de ovanliga bokstäverna',
      objective: 'Eleverna lär sig form och ljud för bokstäver som är ovanliga i svenska ord: c låter oftast s, x låter ks, z låter s, w låter v och q låter k. De hittar dem i ord och namn som cykel, sax, zebra, Wilma och Sandqvist.',
      note: {
        mistake: 'Eleverna läser c som k i ord som cykel och citron. När de stavar själva skriver de ks i stället för x. W och q kallar många för engelska bokstäver och läser dem på engelska. Namnen på skyltarna läser de bokstav för bokstav och känner inte igen dem.',
        words: 'Säg: ”De här bokstäverna finns mest i namn och i ord från andra språk.” ”C låter oftast s, som i cykel. X låter ks, som i sax. Z låter s, som i zebra.” ”W låter v i Wilma. Q finns nästan bara i namn, som Sandqvist, och låter k.” I Bokstavsverkstaden visar lysmasken hur c, x, z, w och q skrivs.',
        watch: 'Lättare blad: spåra och skriva och dra streck från bokstaven till bilden eller namnskylten. Grundblad: dessutom läsa sex ord och ringa in om den understrukna bokstaven låter s eller ks. Svårare blad: leta efter bokstäverna i klassens namn, på skyltar och i böcker och skriva av orden. Gör jakten till en lek i hela skolan, och skriv fynden på en lista i klassrummet.',
      },
    },
    '1:tricky-words-said-was-of-could#kom-hade-dem-mycket-ocksa-och-nagon': {
      title: 'Hjärteorden kom, hade, dem, mycket, också och någon',
      objective: 'Eleverna lär sig läsa kom, hade, dem, mycket, också och någon som hjärteord, läser dem i meningar och ritar till, skriver dem ur minnet och skriver en egen mening med två av dem.',
      note: {
        mistake: 'Eleverna skriver orden som de säger dem: ”nån”, ”myke”, ”dom” och ”oxå”. Dem och de blandas ihop. I kom och också läser de o som i sol, och hade läser de med långt a.',
        words: 'Säg: ”Någon säger vi nån, men g och o ska skrivas.” ”I också och kom låter o som å.” ”Mycket har ck, som vi inte har lärt oss än, och det sista t:et hörs oftast inte.” Om de och dem: ”De gör något. Jag ser dem.” I Hjärteord finns dem på första hyllan; de andra fem bygger du under Mina ord med hjärtat där bladet har det och visar på tavlan.',
        watch: 'Lättare blad: tre ord med en mening var att läsa och rita till. Grundblad: alla sex orden i meningar. Svårare blad: du säger orden, eleverna viker bakåt vid strecket och skriver ur minnet; sedan en egen mening med två av orden. Ordningen står i lärardelen. Talspråksstavning i egna texter är vanligt; rätta bara de ord ni har övat.',
      },
    },
    'K:alphabet-order#alfabetet-fran-a-till-o': {
      title: 'Alfabetet från A till Ö',
      objective: 'Eleverna säger alfabetets 29 bokstäver i ordning, vet att å, ä och ö kommer sist och skriver de bokstäver som fattas i alfabetet.',
      routine: 'Dag 1: Alfabetsled: dela ut bokstavskort från a till ö, ett eller två till varje elev. Eleverna ställer sig i bokstavsordning utan att prata och säger sedan sin bokstav i tur och ordning. Fråga: ”Vem står före dig? Vem står efter?” Dag 2: säg alfabetet långsamt, stanna och låt klassen säga nästa bokstav; sedan bladet.',
      note: {
        mistake: 'Eleverna kan sjunga alfabetet men måste börja om från a för att hitta en bokstav mitt i. Å, ä och ö hamnar i fel ordning eller bland a och o, och v och w byter plats. I luckorna skriver de en bokstav de känner igen men som redan finns på raden.',
        words: 'Säg: ”Svenska alfabetet har 29 bokstäver. Å, ä och ö kommer sist, i den ordningen.” Fråga: ”Vilken bokstav kommer efter p? Vilken kommer före t?” När eleven fastnar: ”Säg bokstäverna före luckan högt och lyssna vad som kommer sedan.”',
        watch: 'Bladet finns bara som Grundblad: alfabetet från a till ö med små bokstäver i fyra rader och ett åttatal luckor, också bland å, ä och ö. Sätt upp en alfabetsremsa på väggen och låt den sitta kvar. Lektionen har två blad med olika luckor: låt paren rätta varandra mot alfabetsremsan. Bladet med andra luckor är kontrollen i slutet av lektionen.',
      },
    },
    '1:long-or-short-vowel': {
      title: 'Lång eller kort vokal?',
      objective: 'Eleverna säger bildord, lyssnar efter om vokalen är lång eller kort, drar ut den långa och klipper av den korta och färglägger den långa eller den korta pilen.',
      routine: 'Dag 1: Gummiband och klapp: eleverna säger ett ord med lång vokal och drar isär händerna som ett gummiband på vokalen, och ett ord med kort vokal och klappar en gång kort. Pröva med par som glas och glass, ful och full. Låt eleverna hitta egna ord i klassrummet och visa med händerna. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna lyssnar på hur långt hela ordet är, inte på vokalen: mössa och kotte blir långa för att orden är långa. Andra drar ut alla vokaler när de säger ordet långsamt, och då blir allt långt. Glas och glass hörs inte som två olika ord för alla.',
        words: 'Säg: ”Lyssna bara på vokalen. En lång vokal kan vi dra ut, en kort stannar direkt.” ”Säg ordet som du brukar säga det, inte långsamt.” ”Glas och glass: vilket har lång vokal? Vad betyder de?” ”Efter en kort vokal kommer ofta två konsonanter.”',
        watch: 'Lättare blad: sex bilder där skillnaden hörs tydligt. Grundblad: tolv bilder. Svårare blad: tolv bilder, och sedan skriver eleven orden med lång vokal under bilden; de orden går att stava som de låter. Benämn bilderna först: mössa, inte luva; glas, inte mugg. Lärardelen visar hur barnet drar ut en lång vokal och klipper av en kort.',
      },
    },

    // ── Åk 1: Skriva egna texter ──────────────────────────────────────────────────────────────────────────────────
    'K:spaces-between-words': {
      title: 'Mellanrum mellan orden',
      objective: 'Eleverna delar upp meningar där orden sitter ihop, skriver dem med mellanrum mellan orden och skriver en egen mening med en prick i varje mellanrum.',
      routine: 'Dag 1: Skriv en mening utan mellanrum på tavlan och låt klassen försöka läsa den. Vad blev svårt? En elev drar streck mellan orden. Eleverna skriver sedan en egen mening på en remsa och lägger ett finger efter varje ord; kompisen kontrollerar mellanrummen. Dag 2: bladet.',
      note: {
        mistake: 'Eleverna drar strecket mellan stavelser i stället för ord, eller missar korta ord som är och på. När de skriver meningen rätt hamnar mellanrummet mitt i ett ord, eller blir så stort att raden tar slut. I egna meningar sitter orden ihop igen.',
        words: 'Säg: ”När vi pratar flyter orden ihop. När vi skriver får varje ord en egen plats, med ett mellanrum efter.” ”Läs meningen högt och dra ett streck där ett ord slutar.” ”Sätt en prick i varje mellanrum i din egen mening och räkna: hur många ord, hur många prickar?”',
        watch: 'Lättare blad: fyra meningar med tre ord som sitter ihop. Grundblad: meningar med fem ord. Svårare blad: två meningar sitter ihop utan stor bokstav och punkt, och eleven skriver dem rätt med stor bokstav, mellanrum och punkt. Läs meningarna högt först om läsningen tar all kraft; målet är mellanrummen.',
      },
    },
    '1:write-about-myself': {
      title: 'Skriva om mig själv',
      objective: 'Eleverna ritar sig själva och skriver om sig själva med meningsstarterna Jag heter …, Jag är bra på att … och Det bästa jag vet är …, och ljudar sig fram när de stavar.',
      routine: 'Dag 1: Intervju i par: eleverna frågar varandra vad de är bra på och vad det bästa de vet är, och berättar sedan om kompisen för klassen: ”Ali är bra på att cykla.” Skriv några meningar på tavlan och ringa in hur de börjar. Dag 2: självporträttet och meningarna på bladet.',
      note: {
        mistake: 'På Svårare blad, där eleverna skriver hela meningarna själva, skriver många ”Jag är bra på cykla” utan att, eller lägger till att i fel mening: ”Det bästa jag vet är att glass”. De skriver av hela ordbanken i stället för att välja, och stavningen stoppar dem: de vågar inte skriva ord som inte står där.',
        words: 'Säg: ”Läs början på meningen och säg resten högt innan du skriver.” ”Efter bra på kommer att och ett ord för något man gör: att simma.” ”Skriv ordet så som du hör det, ljud för ljud. Du får skriva ord som inte står i ordbanken.”',
        watch: 'Ordbanken har bilder, till exempel måla, läsa, cykla, baka, päron och bananer. Lättare blad: eleven skriver ett ord efter varje meningsstart. Grundblad: hela meningen. Svårare blad: tre egna meningar och en fråga till den som läser. Läs att tillsammans med eleven, det är inte ljudningsbart än. Ljudenlig stavning är bra; rätta inte i texten.',
      },
    },
    '1:list-and-note': {
      title: 'Skriva en lista och en lapp',
      objective: 'Eleverna skriver en inköpslista med ett ord på varje rad och en kort lapp till någon hemma, och samtalar om varför en lista har ett ord per rad medan en lapp har hela meningar.',
      routine: 'Dag 1: Lekaffär: ställ upp några förpackningar (ett mjölkpaket, en ostbit, en gurka). I par skriver den ena en lista och den andra handlar efter listan och bockar av. Läs sedan upp en lapp du har skrivit till klassen, med Till och Från, och jämför: vad skiljer lappen från listan? Dag 2: bladet.',
      note: {
        mistake: 'Eleverna skriver hela meningar på listan eller flera varor på samma rad. På lappen glömmer de vem den är till och från, eller skriver en lista igen. Orden ur affärsbanken skrivs av med en bokstav som fattas, och plural blir singular: kakor blir kaka.',
        words: 'Säg: ”En lista är kort: ett ord på varje rad, så att man kan bocka av.” ”En lapp är till någon. Skriv vem den är till, en hel mening och vem den är från.” Fråga: ”Vad ska stå på lappen så att den hemma förstår?”',
        watch: 'Affärsbanken har åtta varor med bild: tomat, kakor, gurka, lök, mjölk, bröd, päron och ost. Lättare blad: första bokstaven står på sex rader, och en mening på lappen. Grundblad: listan utan stöd och en mening på lappen. Svårare blad: lappen med två meningar och en fråga. Låt eleverna ta hem lappen; det är det bästa skälet att skriva den.',
      },
    },
    '1:story-writing': {
      title: 'Min berättelse i tre bilder',
      objective: 'Eleverna tänker ut en egen berättelse och berättar den för en kompis. Sedan ritar de den i tre rutor (början, mitten och slut) och skriver ett ord, en mening eller två meningar vid varje bild.',
      routine: 'Dag 1: Berätta en kort berättelse och rita den i tre rutor på tavlan, till exempel den om Mira och hunden Bus i lärardelen. Eleverna berättar sin egen berättelse för en kompis med tre fingrar: början, mitten, slut. Kompisen frågar: ”Vad var det som hände?” Dag 2: eleverna ritar och skriver; den som hinner läser upp sin berättelse.',
      note: {
        mistake: 'Eleverna ritar tre bilder av samma sak, eller tre saker som inte hänger ihop. I mitten händer ingenting, och slutet blir ”sen gick jag hem”. På Svårare blad börjar alla meningar med och sen.',
        words: 'Säg: ”I början får vi veta vem och var. I mitten händer något, ett problem. I slutet löser det sig.” Ge tidsorden: ”Först … Sedan … Sist …” Fråga: ”Vad händer i mitten som gör att det blir en berättelse?”',
        watch: 'Lättare blad: tre stora bildrutor och ett ord vid varje bild; eleven kan också berätta sin mening, så skriver du ner den. Grundblad: en mening vid varje bild som börjar med ordet på raden: Först, Sedan, Sist. Svårare blad: två meningar vid varje bild, och den första börjar med tidsordet. Ljudenlig stavning är bra.',
      },
    },
    '1:revise-and-edit-checklist': {
      title: 'Läsa upp och lägga till',
      objective: 'Eleverna sätter in en punkt som saknas och skriver till ett beskrivande ord i en övningstext, läser upp sin egen text för en kompis, lägger till något som gör texten tydligare och kontrollerar stor bokstav, punkt och mellanrum med checklistan.',
      routine: 'Dag 1: Skriv en egen kort text på tavlan med en punkt som saknas och en mening som kan bli tydligare: ”Vi såg en hund.” Läs den högt; klassen frågar ”Vilken hund?” och du skriver till ett ord med en pil: ”Vi såg en stor hund.” Gå igenom checklistan. Dag 2: eleverna tar fram en egen text, läser upp den i par och använder bladet.',
      note: {
        mistake: 'Eleverna tror att bearbeta betyder att skriva om allt finare, eller suddar och börjar om. Kompisens fråga blir beröm, ”Den var bra”, och då finns inget att lägga till. I övningstexten sätter de punkt i slutet av varje rad i stället för efter meningen.',
        words: 'Säg: ”Läs texten högt. Var tar meningen slut? Där sätter vi punkt.” Till kompisen: ”Ställ en fråga om något du vill veta mer om.” ”Svara på frågan genom att lägga till ett ord eller en mening. Pilen visar var det nya ska in.” Sist: ”Kryssa bara det du har kontrollerat.”',
        watch: 'Eleverna behöver en egen text, till exempel från lektionen om sig själva eller berättelsen i tre bilder. Lättare blad: övningstexten har en punkt som saknas, och checklistan har stor bokstav, punkt och mellanrum. Grundblad: dessutom ett beskrivande ord vid pilen och rutan Läst upp för en kompis. Svårare blad: eleven skriver också kompisens fråga och sin nya mening.',
      },
    },
    '1:keyboard-writing': {
      title: 'Skriva på tangentbord',
      objective: 'Eleverna hittar bokstäverna i sitt namn, skift, mellanslag och punkt på ett svenskt tangentbord, pekar ut en kort mening tangent för tangent och skriver den på dator eller surfplatta.',
      routine: 'Dag 1: Visa ett riktigt tangentbord på storskärmen eller låt eleverna sitta i par vid en dator. Skriv ditt namn och visa att stor bokstav kräver att man håller ned skift. Eleverna skriver sina namn och en kort mening och skriver ut. Dag 2: tangentbordet på bladet: hitta och färglägga, peka ut meningen och skriva den på skärmen.',
      note: {
        mistake: 'Eleverna letar efter bokstäverna i alfabetisk ordning och tror att tangentbordet är fel när de inte hittar dem. Stor bokstav får de genom att trycka på caps lock och glömmer att stänga av den. Mellanslag glöms, och punkten letar de efter på fel ställe.',
        words: 'Säg: ”Bokstäverna står inte i alfabetisk ordning. Å, ä och ö finns längst till höger.” ”Stor bokstav: håll ned skift och tryck på bokstaven.” ”Mellanslag är den långa tangenten; den gör mellanrummet mellan orden.” ”Punkten finns i nedersta raden, bredvid kommatecknet.”',
        watch: 'Tangentbordet på bladet är svenskt men lite mindre än ett riktigt; visa en riktig dator eller surfplatta bredvid. Lättare blad: skriva namnet, färglägga namnets bokstäver och räkna dem. Grundblad: dessutom ringa in skift, mellanslag och punkt och peka ut en mening. Svårare blad: en egen mening som eleven skriver på skärmen, skriver ut och klistrar in. På en surfplatta är skift en pil.',
      },
    },

    // ── Åk 1: Läsa för att lära: faktatexter och läsfixare ───────────────────────────────────────────────────────
    '1:story-or-fact-text': {
      title: 'Berättelse eller faktatext?',
      objective: 'Eleverna läser meningar om haren Hugo och om harar och sorterar dem: berättar meningen vad som hände en enda hare med namn, eller ger den fakta som gäller alla harar?',
      routine: 'Dag 1: Läs en sida ur en faktabok och en sida ur en berättelse om samma djur. Skriv två meningar på tavlan (”Igelkotten sover på vintern.”, ”Igge tappade sin mössa.”) och låt eleverna ställa sig vid faktaboken eller berättelsen. Fråga: gäller det alla igelkottar, eller en? Dag 2: bladet.',
      note: {
        mistake: 'Eleverna har lärt sig att fakta är sant och saga påhittat, och lägger därför en berättelsemening som kan hända på riktigt bland fakta, till exempel när Hugo och mormor äter blåbär. Andra sorterar bara efter första ordet och blir osäkra på meningar som börjar med I skogen eller På vintern.',
        words: 'Säg: ”En berättelse berättar vad som hände Hugo, en enda hare med namn. En faktamening gäller alla harar.” Fråga: ”Handlar meningen om Hugo eller om harar?” ”Kan man säga det om alla harar?” Peka också på verbet: berättelsen säger vad Hugo gjorde (ritade, åkte), faktameningen hur harar är och brukar göra (äter, bor). Läs korten Berättelse och Fakta för eleverna.',
        watch: 'Lättare blad: fem meningar med bild. Grundblad: sju meningar utan bild. Svårare blad: fem meningar, och sedan skriver eleven en egen faktamening och en egen berättelsemening om haren. Eleverna klipper ut remsorna och klistrar in dem under rätt kort. Rätt svar står i facit.',
      },
    },
    '1:info-text-key-details': {
      title: 'Läsa en faktatext om räven',
      objective: 'Eleverna läser en kort faktatext om räven, letar upp svaren på frågorna var den bor, vad den äter och hur den ser ut, stryker under svaret i texten med frågans färg och ritar eller skriver svaret.',
      routine: 'Dag 1: Faktajakt: skriv tre fakta om ekorren på tavlan: ”Ekorren bor i skogen. Ekorren äter nötter och kottar. Ekorren har en yvig svans.” Ställ en fråga i taget med en färg, och en elev stryker under svaret med samma färg. Eleverna gör samma sak i par med frågekort. Dag 2: faktatexten om räven.',
      note: {
        mistake: 'Eleverna stryker under hela meningen eller hela texten, eller svarar med det de själva vet om räven i stället för det som står. Frågeorden var, vad och hur blandas ihop, så att en mening om när räven jagar används som svar på var den bor.',
        words: 'Säg: ”Läs frågan. Vad letar vi efter? Var frågar efter en plats.” ”Stryk bara under de ord som svarar på frågan.” Fråga: ”Står det i texten, eller vet du det själv?” ”Vilken färg står vid frågan?” Säg också: ”Räven betyder här alla rävar, inte en räv med namn.”',
        watch: 'Lättare blad: fyra meningar. Grundblad och Svårare blad: sex meningar. På Lättare blad och Grundblad ritar eleven svaret i rutan; på Svårare blad skriver eleven svaren med egna ord. Svaren står i lärardelen. Ha röda, blåa och gröna pennor framme. Läs texten tillsammans först om eleverna fastnar på orden.',
      },
    },
    '1:text-features': {
      title: 'Rubrik, bild och bildtext',
      objective: 'Eleverna undersöker en faktasida om djuren på gården, ringar in rubriken och bildtexterna, parar ihop bilder med bildtexter och skriver egna bildtexter och en rubrik.',
      routine: 'Dag 1: Ta fram en faktabok eller en tidning för barn och leta tillsammans: var står rubriken, var står bildtexterna? Rita eller fotografera saker i klassrummet, och låt eleverna i par hitta på en kort bildtext till varje bild, till exempel ”Akvariet har tre fiskar.” Dag 2: faktasidan och bladet.',
      note: {
        mistake: 'Eleverna tror att rubriken är den första meningen, eller kallar bildtexten för rubrik. När de skriver en egen bildtext skriver de bara djurets namn eller en berättelse om bilden. Bildtexterna i rutan där bild och text ska paras ihop ringar de också in.',
        words: 'Säg: ”Rubriken berättar vad hela sidan handlar om. Bildtexten står under bilden och berättar vad bilden visar.” Fråga: ”Vad visar bilden? Skriv det som en mening: Katten sover i solen.” ”Vilken rubrik skulle passa din sida?”',
        watch: 'Lättare blad: ringa in rubriken med rött och bildtexterna på faktasidan med blått och dra streck mellan bild och bildtext. Grundblad: en bild saknar bildtext och eleven skriver den. Svårare blad: eleven ritar ett eget djur och skriver rubrik och bildtext. Faktasidan heter På gården. Ha röda och blåa pennor framme.',
      },
    },
    '1:fix-up-strategies': {
      title: 'Läsfixare: ljuda, läsa om och titta på bilden',
      objective: 'Eleverna använder tre läsfixare när de fastnar på ett ord (ljuda, läsa om meningen, titta på bilden), kryssar vilken som hjälpte och kontrollerar att ordet passar i meningen.',
      routine: 'Dag 1: Tänk högt: läs en text från tavlan och fastna med flit på ett ord. Säg vad du gör: ”Jag ljudar. Jag läser om meningen. Jag tittar på bilden.” Eleverna säger vilken läsfixare du använde. Klipp ut bokmärkena från bladet tillsammans. Dag 2: eleverna läser texten i par med bokmärket.',
      note: {
        mistake: 'Eleverna tittar bara på bilden och säger ett ord som passar till bilden men inte till bokstäverna, till exempel båtar för segelbåtar. Andra ljudar men kontrollerar inte att det blev ett riktigt ord. Att läsa om meningen tycker många är att fuska.',
        words: 'Säg: ”När du fastnar: ljuda ordet. Blev det ett ord du känner? Läs om meningen. Passar det? Titta på bilden: stämmer det?” ”Kontrollera alltid med bokstäverna: börjar ordet som det du sa?” Efteråt: ”Vilken läsfixare hjälpte dig med det ordet?”',
        watch: 'Det finns två texter: Ola och mor i skogen, och Mira och Ali vid havet. Lättare blad: tre understrukna ord med bild. Grundblad: fyra understrukna ord. Svårare blad: dessutom berättar eleven för en kompis hur hen löste ett av orden och skriver kompisens namn. Läsfixarna heter olika i olika läromedel; använd klassens egna ord om ni har andra.',
      },
    },
    '1:all-about-a-topic': {
      title: 'Skriva fakta om ett djur',
      objective: 'Eleverna väljer ett djur och skriver en kort faktatext med djurens namn som rubrik och meningar om var de bor, vad de äter och hur de ser ut, och ritar djuret med en bildtext.',
      routine: 'Dag 1: Läs en faktatext om ett djur och sortera fakta på tavlan i tre spalter med symbolerna hus, tallrik och öga. Eleverna väljer sitt djur och letar fakta i faktaböcker i par. Dag 2: eleverna skriver rubrik och meningar, ritar djuret och skriver bildtexten; sist läser de upp texten för en kompis.',
      note: {
        mistake: 'Eleverna skriver om sitt eget husdjur, ”Min katt heter Sixten”, i stället för fakta om alla katter. Rubriken blir Räv i singular och meningarna börjar med De, eller tvärtom. Meningen vid en symbol handlar om något annat än symbolen visar.',
        words: 'Säg: ”En faktatext gäller alla djur av det slaget: Rävar bor i skogen.” ”Skriv djurens namn som rubrik, till exempel Rävar.” Fråga: ”Var bor de? Vad äter de? Hur ser de ut? En mening för varje.” ”Vet du inte? Titta i en faktabok.” Säg också: ”Räven bor i skogen betyder också alla rävar, som i faktatexten om räven. Välj ett sätt och håll fast vid det: Rävar och de, eller Räven och den.”',
        watch: 'Lättare blad: meningsstarterna De bor …, De äter … och De har …. Grundblad: bara symbolerna: ett hus, en tallrik med kniv och gaffel och ett öga. Svårare blad: dessutom något eleven undrar, Jag undrar …. Ordbanken har skog, päls, svans, gräs, bär och klor. Låt eleven säga meningen innan den skrivs.',
      },
    },
    '1:read-picture-instructions': {
      title: 'Läsa en bildinstruktion',
      objective: 'Eleverna läser en instruktion i numrerade steg om hur man borstar tänderna, numrerar bilderna i rätt ordning och samtalar om varför ordningen är viktig.',
      routine: 'Dag 1: Gör en riktig instruktion tillsammans, till exempel hur man tvättar händerna. Rita stegen på lappar, blanda dem och låt eleverna lägga dem i ordning. Pröva att göra stegen i fel ordning: vad händer? Skriv stegen med en siffra före och ett verb först. Dag 2: instruktionen på bladet.',
      note: {
        mistake: 'Eleverna numrerar bilderna i den ordning de står, eller utgår från hur de själva brukar göra i stället för det som står. På Svårare blad ritar de ett steg som redan finns, eller skriver steget utan att läsa vilka steg som finns.',
        words: 'Säg: ”En instruktion talar om vad man ska göra, steg för steg. Siffrorna visar ordningen.” Fråga: ”Vad måste göras först? Vad händer om vi tar steg 3 före steg 2?” På Svårare blad: ”Läs stegen som finns. Vilket nummer saknas?”',
        watch: 'Lättare blad: tre steg och tre bilder. Grundblad: fyra steg och fyra bilder. På båda står bilderna i fel ordning. Svårare blad: ett steg saknas och eleven ritar och skriver det. Rubriken är Så borstar du tänderna. Peka på att varje steg börjar med vad man ska göra, som Ta tandborsten: det är typiskt för en instruktion.',
      },
    },
  },
};

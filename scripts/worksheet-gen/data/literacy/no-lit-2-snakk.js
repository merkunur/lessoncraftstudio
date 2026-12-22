/**
 * no-lit-2-snakk.js: talk, word classes and word knowledge for Norwegian 2. trinn (units 8 to 10: G2-727, 728, 730, 731, 732, 659,
 * G2-181, 717, 718, G2-001, 724). Batch no-lit-2, 2026-12-22. Animal facts: SOURCES.md of the batch (Store norske leksikon).
 */
'use strict';
module.exports = {
  /** G2-727: p the claim, a / b two children with a reason, bygg = [what somebody says, an answer that builds on it, one that does not] */
  PRAT: [
    { p: 'Klassen bør ha lekefri fredag.', a: ['Selma', 'enig', 'fordi vi da snakker mer sammen'], b: ['Omar', 'uenig', 'fordi det er gøy å vise fram noe'], ny: 'Vi bør få lov til å spise ute hver dag.' },
    { p: 'Alle bør lære å svømme på skolen.', a: ['Jonas', 'enig', 'fordi det er trygt å kunne det'], b: ['Tuva', 'uenig', 'fordi noen heller vil lære det hjemme'], ny: 'Alle barn bør ha en hobby.' },
    { p: 'Alle i klassen bør ha en plante.', a: ['Leila', 'enig', 'fordi rommet blir koselig'], b: ['Nils', 'uenig', 'fordi vi glemmer å vanne i ferien'], ny: 'Klassen bør ha et akvarium.' },
    { p: 'Vi bør lese høyt hver morgen.', a: ['Ali', 'enig', 'fordi alle blir rolige av det'], b: ['Sunniva', 'uenig', 'fordi noen kommer for sent til starten'], ny: 'Barn bør velge middag én dag i uka.' },
    { p: 'Friminuttet bør være lengre.', a: ['Mikkel', 'enig', 'fordi vi rekker å leke ferdig'], b: ['Ella', 'uenig', 'fordi dagen da blir lengre'], ny: 'Alle bør sykle eller gå til skolen.' },
  ],
  BYGG: [['Jeg synes vi skal bake på fredag.', 'Ja, og så kan vi selge kakene.', 'Jeg har en ny sykkel.'], ['Ballen er flat igjen.', 'Skal vi spørre om å få låne en pumpe?', 'I dag er det torsdag.'], ['Jeg liker best vinteren.', 'Hva gjør du da?', 'Broren min heter Per.'], ['Vi kan bygge en hytte av pinner.', 'Lurt! Jeg kan finne greiner.', 'Jeg spiste brød i dag.'], ['Boka var litt trist.', 'Hvorfor synes du det?', 'Vi har fire stoler hjemme.'], ['Jeg er uenig, for det tar lang tid.', 'Kan du fortelle mer om det?', 'Lua mi er blå.']],

  /** G2-728: a small piece of news: l the lines, sv = hvem, hvor, når, hva, hvordan gikk det [right, wrong, wrong] */
  NYTT: [
    { t: 'Rømte fra gården', p: 'geit', l: ['På lørdag rømte tre geiter fra gården til onkelen min.', 'De gikk rett inn i butikken i Vik.', 'Der spiste de all salaten!', 'Onkel fikk dem ut med en bøtte korn.'], sv: [['tre geiter', 'tre sauer', 'fire hester'], ['i butikken', 'på skolen', 'i skogen'], ['på lørdag', 'i dag', 'i jula'], ['De spiste salaten.', 'De sov i hylla.', 'De knuste døra.'], ['Onkel fikk dem ut.', 'De bor der ennå.', 'Butikken ble stengt.']] },
    { t: 'Rekordstor snøhule', p: 'spade', l: ['I vinterferien gravde Mia og broren hennes en snøhule.', 'Den var i hagen til besteforeldrene i Alta.', 'Hula ble så stor at ni personer fikk plass.', 'De drakk kakao der inne.'], sv: [['Mia og broren hennes', 'Mia og læreren', 'ni søsken'], ['i en hage i Alta', 'på en strand', 'i Oslo'], ['i vinterferien', 'i sommer', 'i går'], ['De gravde en snøhule.', 'De gikk på ski.', 'De lagde kakao til butikken.'], ['Ni personer fikk plass.', 'Hula raste sammen.', 'Ingen kom inn.']] },
    { t: 'Melk på taket', p: 'katt', l: ['I går kveld satt katten Mons fast på taket.', 'Det var på blokka der jeg bor.', 'Naboen satte en skål melk ved takluka.', 'Etter ti minutter kom Mons ned av seg selv.'], sv: [['katten Mons', 'naboen', 'en fugl'], ['på taket av en blokk', 'i et tre', 'i en bil'], ['i går kveld', 'i dag tidlig', 'på søndag'], ['Han satt fast.', 'Han stjal melk.', 'Han fant en venn.'], ['Han kom ned selv.', 'Brannbilen kom.', 'Han er der ennå.']] },
    { t: 'Korpset gikk feil', p: 'trompet', l: ['På 17. mai skulle korpset gå til torget.', 'Men de svingte feil og havnet i en blindvei i Larvik.', 'De spilte en hel sang for to gamle damer.', 'Damene klappet og ga alle is.'], sv: [['korpset', 'to brødre', 'brannfolk'], ['i en blindvei i Larvik', 'i en skog', 'på torget'], ['på 17. mai', 'på nyttårsaften', 'i går'], ['De gikk feil vei.', 'De mistet trommene.', 'De kom for tidlig.'], ['De fikk is.', 'De ble våte.', 'Alle gikk hjem.']] },
    { t: 'Brev i flaske', p: 'flaskepost', l: ['I sommer fant Amir en flaske på stranda i Bodø.', 'Det lå et brev inni.', 'En jente på Island hadde kastet den i havet.', 'Nå skriver de brev til hverandre.'], sv: [['Amir', 'en fisker', 'faren til Amir'], ['på stranda i Bodø', 'på en båt', 'på Island'], ['i sommer', 'i går', 'i jula'], ['Han fant et flaskebrev.', 'Han mistet en flaske.', 'Han badet med venner.'], ['De skriver til hverandre.', 'Flaska sank.', 'Brevet ble borte.']] },
  ],
  FEM: ['Hvem?', 'Hvor?', 'Når?', 'Hva skjedde?', 'Hvordan gikk det?'],

  /** G2-730: an animal: s = [sentence, card] with cards 0 ser ut, 1 bor, 2 spiser, 3 kan; k the key words */
  DYR: [
    { n: 'oteren', p: 'oter', s: [['Oteren har brun og tett pels.', 0], ['Den lever ved elver, vann og kyst.', 1], ['Den spiser mest fisk.', 2], ['Den kan lukke ørene når den dykker.', 3], ['Halen er lang og tykk.', 0], ['Hiet ligger ofte nær vannet.', 1], ['Den tar også krabber og frosker.', 2], ['Den kan svømme med hele kroppen.', 3]], k: [['brun pels', 'lang hale'], ['ved vann', 'i et hi'], ['fisk', 'krabber'], ['dykke', 'lukke ørene']] },
    { n: 'haren', p: 'hare', s: [['Haren har lange ører.', 0], ['Den lever i skog og på fjellet.', 1], ['Om sommeren spiser den gress og urter.', 2], ['Den kan skifte farge til hvit om vinteren.', 3], ['Bakbeina er lange og sterke.', 0], ['Den hviler i en grop på bakken.', 1], ['Om vinteren spiser den kvister og bark.', 2], ['Den kan løpe veldig fort.', 3]], k: [['lange ører', 'lange bakbein'], ['i skogen', 'på fjellet'], ['gress', 'bark'], ['bli hvit', 'løpe fort']] },
    { n: 'elgen', p: 'elg', s: [['Elgen er stor og har lange bein.', 0], ['Den lever i skogen.', 1], ['Den spiser blader og kvister.', 2], ['Den kan svømme over en innsjø.', 3], ['Oksen har gevir.', 0], ['Om vinteren står den gjerne der det er mindre snø.', 1], ['Den liker også bark og blåbærlyng.', 2], ['Kalven kan gå kort tid etter at den er født.', 3]], k: [['lange bein', 'gevir'], ['i skogen', 'der det er lite snø'], ['blader', 'bark'], ['svømme', 'gå tidlig']] },
    { n: 'piggsvinet', p: 'piggsvin', s: [['Piggsvinet har mange tusen pigger.', 0], ['Det lever i hager og ved skogen.', 1], ['Det spiser meitemark og insekter.', 2], ['Det kan rulle seg sammen til en ball.', 3], ['Snuten er spiss.', 0], ['Om vinteren sover det under blader og greiner.', 1], ['Det tar også snegler.', 2], ['Det kan lukte seg fram til mat i mørket.', 3]], k: [['pigger', 'spiss snute'], ['i hagen', 'under blader'], ['meitemark', 'snegler'], ['rulle seg sammen', 'lukte godt']] },
    { n: 'beveren', p: 'bever', s: [['Beveren har en flat hale.', 0], ['Den lever ved elver og vann.', 1], ['Den spiser bark, kvister og planter.', 2], ['Den kan felle et tre med tennene.', 3], ['Fortennene er store og oransje.', 0], ['Den bygger en hytte av greiner.', 1], ['Om sommeren spiser den mye gress og urter.', 2], ['Den kan slå med halen for å si fra om fare.', 3]], k: [['flat hale', 'oransje tenner'], ['ved vann', 'i en hytte'], ['bark', 'planter'], ['felle trær', 'slå med halen']] },
  ],
  KORT4: ['ser ut', 'bor', 'spiser', 'kan'],

  /** G2-731: a small talk by a pupil (own text) */
  TALE: [
    { n: 'Emil', t: 'Fiskestanga mi', p: 'fisk', l: ['Jeg heter Emil, og jeg vil vise dere fiskestanga mi.', 'Jeg fikk den av bestefar.', 'I fjor tok jeg en torsk på to kilo.', 'Vi stekte den i smør, og alle fikk smake.'] },
    { n: 'Amina', t: 'Tromma', p: 'tromme', l: ['Dette er tromma til tanta mi.', 'Vi spiller på den når vi har fest.', 'Man slår med flat hånd, ikke med pinner.', 'Hør på forskjellen: midten er mørk og kanten er lys.'] },
    { n: 'Jonas', t: 'Høner i hagen', p: 'høne', l: ['Vi har fire høner i hagen.', 'Hver morgen henter jeg egg.', 'En av dem heter Rulle fordi hun ruller i sanden.', 'Hun gjør det for å holde fjærene rene.'] },
    { n: 'Leila', t: 'Skøyter', p: 'skøyter', l: ['Jeg går på skøyter to ganger i uka.', 'I starten falt jeg hele tiden.', 'Nå kan jeg gå baklengs.', 'Det viktigste er å bøye knærne.'] },
    { n: 'Nils', t: 'Steinen min', p: 'ryggsekk', l: ['Denne steinen fant jeg på fjellet i Jotunheimen.', 'Den glitrer når sola skinner på den.', 'Jeg bar den i sekken hele veien ned.', 'Nå ligger den på pulten min hjemme.'] },
  ],
  TILBAKE: [['Jeg likte at du viste oss tingen.', 'Du var ferdig fort.'], ['Jeg lærte at man slår med flat hånd.', 'Det visste jeg fra før.'], ['Jeg lurer på hvor lang tid det tok.', 'Hvorfor holdt du på så lenge?'], ['Stemmen din var klar og tydelig.', 'Du sa «eh» mange ganger.'], ['Det var fint at du så på oss.', 'Jeg så ut av vinduet.'], ['Kan du fortelle mer om bestefar?', 'Min bestefar er bedre.']],

  /** G2-732: a scene: s sentences the teacher or a friend reads, with where things stand; o what a child may add */
  SCENE: [
    { t: 'På fjellet', s: ['Tegn et fjell midt på arket.', 'Tegn en hytte til venstre for fjellet.', 'Tegn et flagg ved siden av hytta.', 'Tegn en sol over fjellet.', 'Tegn en sti foran hytta.'], sp: [['Hvor er sola?', 'over fjellet', 'under fjellet', 'foran hytta'], ['Hvor er hytta?', 'til venstre', 'til høyre', 'øverst']] },
    { t: 'Ved sjøen', s: ['Tegn vann nederst på arket.', 'Tegn en båt midt på vannet.', 'Tegn en måke over båten.', 'Tegn en brygge til høyre.', 'Tegn en fisk under båten.'], sp: [['Hvor er måka?', 'over båten', 'under båten', 'på brygga'], ['Hvor er brygga?', 'til høyre', 'til venstre', 'midt på']] },
    { t: 'I hagen', s: ['Tegn et stort tre midt på arket.', 'Tegn en huske under treet.', 'Tegn en benk til venstre for treet.', 'Tegn en katt på benken.', 'Tegn en ball foran benken.'], sp: [['Hvor er katten?', 'på benken', 'i treet', 'bak ballen'], ['Hvor er huska?', 'under treet', 'over treet', 'på benken']] },
    { t: 'På rommet', s: ['Tegn en seng til høyre på arket.', 'Tegn et vindu over senga.', 'Tegn et bord til venstre.', 'Tegn en lampe på bordet.', 'Tegn en eske under senga.'], sp: [['Hvor er lampa?', 'på bordet', 'under bordet', 'over senga'], ['Hvor er eska?', 'under senga', 'på senga', 'ved vinduet']] },
    { t: 'I byen', s: ['Tegn en vei nederst på arket.', 'Tegn en buss på veien.', 'Tegn et høyt hus bak bussen.', 'Tegn et tre til høyre for huset.', 'Tegn en fugl over huset.'], sp: [['Hvor er huset?', 'bak bussen', 'foran bussen', 'under veien'], ['Hvor er fuglen?', 'over huset', 'på veien', 'til venstre']] },
  ],

  /** G2-659: [situation, friendly and clear, not so good, not so good] */
  BE: [['Du vil ha saltet.', 'Kan du sende meg saltet?', 'Salt!', 'Hvorfor får alle andre salt før meg?'], ['Noen står i veien.', 'Unnskyld, kan jeg komme forbi?', 'Flytt deg!', 'Du er alltid i veien når jeg skal gå!'], ['Du vil låne en saks.', 'Kan jeg få låne saksa di?', 'Gi meg den!', 'Jeg tar den, for du bruker den ikke.'], ['Du forstår ikke oppgaven.', 'Kan du forklare en gang til?', 'Dette er dumt!', 'Du sier det feil.'], ['Du vil være med i leken.', 'Kan jeg få være med?', 'Nå bestemmer jeg.', 'Dere er slemme.'], ['Det er for høy lyd.', 'Kan dere dempe dere litt, er dere snille?', 'Hold munn!', 'Alle bråker, bare ikke jeg.'], ['Du vil ha mer suppe.', 'Kan jeg få litt til, takk?', 'Mer!', 'Er det bare dette?'], ['Du får hjelp med jakka.', 'Takk for hjelpen!', 'Fortere!', 'Det kunne jeg selv.']],
  OMBE: [['Gi meg blyanten!', 'Kan jeg få låne blyanten din?'], ['Lukk døra!', 'Kan du lukke døra, er du snill?'], ['Flytt sekken!', 'Kan du flytte sekken din litt?'], ['Hent ballen!', 'Kan du hente ballen for meg?'], ['Vent!', 'Kan du vente litt på meg?'], ['Gi meg vann!', 'Kan jeg få et glass vann, takk?']],
  ROLLE: ['Du vil bytte plass i bussen.', 'Du har mistet lua di i klassen til naboen.', 'Du vil ha hjelp til å åpne matboksen.', 'Du vil låne en bok av en venn.', 'Du vil sitte ved vinduet.'],

  /** G2-181: a message said in a hard way and in a good way: [hard, good, just as hard in other words] */
  BESKJED: [['Du ødela hele leken!', 'Jeg ble lei meg da leken stoppet.', 'Alt er din feil!'], ['Gå vekk!', 'Jeg vil gjerne være litt alene.', 'Ikke stå der!'], ['Tegningen din er rar.', 'Jeg ser at du har brukt mye blått.', 'Hva skal det der være, da?'], ['Du kan ikke synge.', 'Skal vi øve på sangen sammen?', 'Det låter fælt.'], ['Du er så treg!', 'Jeg venter på deg ved døra.', 'Kom deg fram en gang!'], ['Nei, det er min!', 'Du kan få den når jeg er ferdig.', 'Slipp den nå!'], ['Det vet jo alle!', 'Ja, det har jeg også hørt.', 'Så dumt å si.'], ['Slutt å mase!', 'Jeg hører deg. Jeg kommer snart.', 'Du er så irriterende!']],
  TONER: [['Vil du være med oss?', 0], ['Så flink du var til å vente!', 0], ['Vi trenger ikke deg.', 1], ['Kan jeg hjelpe deg?', 0], ['Du får aldri være med.', 1], ['Den tegningen ble fin.', 0], ['Flytt deg, du er i veien!', 1], ['Takk for at du sa fra.', 0], ['Du ødelegger alltid.', 1]],
  OMSKRIV: [['Gi deg nå!', 'Kan du slutte med det, er du snill?'], ['Du gjør det feil!', 'Skal jeg vise deg hvordan jeg gjør det?'], ['Ikke rør!', 'Vær forsiktig, den går lett i stykker.'], ['Dette er kjedelig!', 'Skal vi finne på noe annet?'], ['Du hører aldri etter!', 'Kan du se på meg når jeg snakker?'], ['Det er min tur, flytt deg!', 'Nå er det min tur. Kan jeg slippe til?']],
  TONE: ['Så fin du er i dag!', 'Det var jo bra.', 'Ja, takk skal du ha.', 'Kommer du nå?', 'Det sier du.'],

  /** G2-717: nouns by gender (words of the picture banks) */
  HANKJ: ['katt', 'hund', 'bil', 'stol', 'fisk', 'hest', 'kopp', 'sekk'], HUNKJ: ['bok', 'klokke', 'geit', 'jente', 'hytte', 'flaske', 'jakke', 'høne'], INTET: ['hus', 'tre', 'eple', 'egg', 'tog', 'bord', 'flagg', 'skip'],

  /** the four forms (Bokmålsordboka); the feminine with «-a» in the definite, as in the whole pack */
  FORM: { katt: { gen: 'm', b: 'katten', fl: 'katter', bf: 'kattene' }, hund: { gen: 'm', b: 'hunden', fl: 'hunder', bf: 'hundene' }, bil: { gen: 'm', b: 'bilen', fl: 'biler', bf: 'bilene' }, stol: { gen: 'm', b: 'stolen', fl: 'stoler', bf: 'stolene' }, fisk: { gen: 'm', b: 'fisken', fl: 'fisker', bf: 'fiskene' }, hest: { gen: 'm', b: 'hesten', fl: 'hester', bf: 'hestene' }, kopp: { gen: 'm', b: 'koppen', fl: 'kopper', bf: 'koppene' }, sekk: { gen: 'm', b: 'sekken', fl: 'sekker', bf: 'sekkene' }, bok: { gen: 'f', b: 'boka', fl: 'bøker', bf: 'bøkene' }, klokke: { gen: 'f', b: 'klokka', fl: 'klokker', bf: 'klokkene' }, geit: { gen: 'f', b: 'geita', fl: 'geiter', bf: 'geitene' }, jente: { gen: 'f', b: 'jenta', fl: 'jenter', bf: 'jentene' }, hytte: { gen: 'f', b: 'hytta', fl: 'hytter', bf: 'hyttene' }, flaske: { gen: 'f', b: 'flaska', fl: 'flasker', bf: 'flaskene' }, jakke: { gen: 'f', b: 'jakka', fl: 'jakker', bf: 'jakkene' }, høne: { gen: 'f', b: 'høna', fl: 'høner', bf: 'hønene' }, hus: { gen: 'n', b: 'huset', fl: 'hus', bf: 'husene' }, tre: { gen: 'n', b: 'treet', fl: 'trær', bf: 'trærne' }, eple: { gen: 'n', b: 'eplet', fl: 'epler', bf: 'eplene' }, egg: { gen: 'n', b: 'egget', fl: 'egg', bf: 'eggene' }, tog: { gen: 'n', b: 'toget', fl: 'tog', bf: 'togene' }, bord: { gen: 'n', b: 'bordet', fl: 'bord', bf: 'bordene' }, flagg: { gen: 'n', b: 'flagget', fl: 'flagg', bf: 'flaggene' }, skip: { gen: 'n', b: 'skipet', fl: 'skip', bf: 'skipene' } },

  /** G2-718: [base, more, most]; ur = irregular */
  GRAD: [['rask', 'raskere', 'raskest'], ['varm', 'varmere', 'varmest'], ['kald', 'kaldere', 'kaldest'], ['snill', 'snillere', 'snillest'], ['myk', 'mykere', 'mykest'], ['sterk', 'sterkere', 'sterkest'], ['glatt', 'glattere', 'glattest'], ['kort', 'kortere', 'kortest'], ['høy', 'høyere', 'høyest'], ['bred', 'bredere', 'bredest']],
  UREG: [['stor', 'større', 'størst'], ['liten', 'mindre', 'minst'], ['god', 'bedre', 'best'], ['gammel', 'eldre', 'eldst'], ['lang', 'lengre', 'lengst'], ['ung', 'yngre', 'yngst']],
  GSETN: [['En buss er _ enn en sykkel.', 'større', ['stor', 'størst']], ['Januar er _ enn juli.', 'kaldere', ['kald', 'kaldest']], ['Bestemor er _ enn mamma.', 'eldre', ['gammel', 'eldst']], ['En maur er _ enn en mus.', 'mindre', ['liten', 'minst']], ['Et tog er _ enn en traktor.', 'raskere', ['rask', 'raskest']], ['Galdhøpiggen er det _ fjellet i Norge.', 'høyeste', ['høye', 'høyere']], ['Av de tre er Omar den _.', 'yngste', ['unge', 'yngre']], ['Puta er _ enn steinen.', 'mykere', ['myk', 'mykest']], ['Suppa er _ i dag enn i går.', 'bedre', ['god', 'best']]],

  /** G2-001: [together, apart, meaning together, meaning apart] */
  SAERSKR: [['hvitløk', 'hvit løk', 'en egen plante med sterk smak', 'en løk som er hvit'], ['storesøster', 'stor søster', 'en søster som er eldre', 'en søster som er høy'], ['lekebil', 'leke bil', 'en bil til å leke med', 'å late som man er en bil'], ['smørbrød', 'smør brød', 'en skive med pålegg', 'gjør det: ta smør på brødet'], ['ananasbiter', 'ananas biter', 'små stykker av ananas', 'en ananas som biter'], ['norsklærer', 'norsk lærer', 'en som lærer bort norsk', 'en lærer som er fra Norge'], ['bakebolle', 'bake bolle', 'en skål til deig', 'å lage en bolle i ovnen'], ['steinhard', 'stein hard', 'veldig hard', 'det er to ord ved siden av hverandre']].slice(0, 7),
  /** two pictures that make a word */
  SETTSAM: [['fot', 'ball', 'fotball'], ['snø', 'mann', 'snømann'], ['eple', 'kake', 'eplekake'], ['tann', 'børste', 'tannbørste'], ['regn', 'jakke', 'regnjakke'], ['hus', 'båt', 'husbåt'], ['bok', 'hylle', 'bokhylle'], ['hånd', 'ball', 'håndball'], ['tog', 'tur', 'togtur'], ['sol', 'hatt', 'solhatt'], ['sjokolade', 'kake', 'sjokoladekake'], ['fjell', 'geit', 'fjellgeit']],
  SKILT: [['Vi selger is kaker', 'iskaker'], ['Pass på: katte unger!', 'kattunger'], ['Her er bade ballen', 'badeballen'], ['Barne bøker på hylle to', 'barnebøker'], ['Ferske rund stykker', 'rundstykker'], ['Røyk varsler på veggen', 'røykvarsler'], ['Gratis pølse brød', 'pølsebrød'], ['Buss stopp flyttet', 'busstopp'], ['Sykkel hjelm funnet', 'sykkelhjelm'], ['Fiske kaker i dag', 'fiskekaker']],

  /** G2-724: one word, two meanings: [word, [sentence, meaning, picture?], [sentence, meaning, picture?]] */
  TO: [
    ['rot', ['Treet har en lang rot.', 'den delen som er nede i jorda'], ['Det er mye rot på rommet mitt.', 'ting som ligger hulter til bulter']],
    ['krone', ['Kongen har en krone av gull.', 'det kongen har på hodet'], ['Isen koster tjue kroner.', 'norske penger']],
    ['vår', ['Snøen smelter når det blir vår.', 'tiden etter vinteren'], ['Dette er klassen vår.', 'den vi har sammen']],
    ['får', ['Bonden har tjue får.', 'dyr med ull'], ['Jeg får en gave.', 'noen gir meg noe']],
    ['fluer', ['Det surrer to fluer i vinduet.', 'små insekter med vinger'], ['Farfar fisker med fluer.', 'noe på kroken som ligner et insekt']],
    ['løper', ['Hesten løper over jordet.', 'går veldig fort'], ['En løper kom først i mål.', 'en som er med i et løp']],
    ['tre', ['Vi klatrer i et tre.', 'en høy plante med stamme'], ['Jeg har tre søsken.', 'tallet etter to']],
    ['bein', ['Bordet har fire bein.', 'det noe står på'], ['Hunden gnager på et bein.', 'en hard del inne i kroppen']],
    ['mål', ['Tuva skjøt ballen i mål.', 'nettet i fotball'], ['Kan du ta mål av bordet?', 'finne ut hvor langt noe er']],
    ['ris', ['Vi spiser ris til fisken.', 'hvite korn vi koker'], ['Til fastelavn pynter vi et ris med fjær.', 'en bunt med kvister']],
  ],
};

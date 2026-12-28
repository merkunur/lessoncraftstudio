/**
 * da-lit-1-muntlig.js: what the teacher reads aloud on the talk, listening and book pages of Danish 1. klasse (Batch da-lit-1,
 * 2026-12-28). All texts are our own; the five tales are free retellings of folk tales, no copyright.
 */
'use strict';
module.exports = {
  /** definite forms, for spoken messages */
  BEST: { kat: 'katten', hund: 'hunden', hest: 'hesten', ko: 'koen', gris: 'grisen', 'får': 'fåret', kanin: 'kaninen', 'ræv': 'ræven', ugle: 'uglen', 'frø': 'frøen', 'bjørn': 'bjørnen', mus: 'musen', bil: 'bilen', bus: 'bussen', tog: 'toget', 'båd': 'båden', fly: 'flyet', cykel: 'cyklen', traktor: 'traktoren', 'æble': 'æblet', 'pære': 'pæren', banan: 'bananen', ost: 'osten', kage: 'kagen', gulerod: 'guleroden', 'brød': 'brødet', hat: 'hatten', hue: 'huen', sok: 'sokken', 'trøje': 'trøjen', bukser: 'bukserne', vante: 'vanten', jakke: 'jakken', kjole: 'kjolen', stol: 'stolen', lampe: 'lampen', klokke: 'klokken', bog: 'bogen', saks: 'saksen', bold: 'bolden', tromme: 'trommen', spand: 'spanden', sol: 'solen', 'måne': 'månen', blomst: 'blomsten', hus: 'huset', telt: 'teltet', 'dør': 'døren', 'nøgle': 'nøglen' },
  GRUPPE: { dyr: ['kat', 'hund', 'hest', 'ko', 'gris', 'får', 'kanin', 'ræv', 'ugle', 'frø', 'mus'], 'tøj': ['hat', 'hue', 'sok', 'trøje', 'bukser', 'vante', 'jakke', 'kjole'], mad: ['æble', 'pære', 'banan', 'ost', 'kage', 'gulerod', 'brød'], hjul: ['bil', 'bus', 'tog', 'cykel', 'traktor'] },

  /** G1-732: which answer builds on what was said? [what a child says, builds on it, does not] */
  BYGG: [
    ['Ali siger: »Jeg så et egern i skolegården.«', 'Hvor sjovt! Hvad lavede egernet?', 'Jeg har fået nye sko.'],
    ['Freja siger: »Jeg kan godt lide bogen om troldene.«', 'Det kan jeg også. Trolden var så smart!', 'Jeg er sulten.'],
    ['Oscar siger: »Vi kan bygge en hule af grene.«', 'Ja, og så kan vi lægge blade på taget.', 'Min bror hedder Storm.'],
    ['Zara siger: »Jeg synes, at regn er dejligt.«', 'Det synes jeg også, for så kommer der vandpytter.', 'Jeg kan tælle til hundrede.'],
    ['Malthe siger: »Jeg har lært at svømme.«', 'Hvor lærte du det?', 'I dag er det tirsdag.'],
    ['Ida siger: »Vores hund er bange for torden.«', 'Hvad gør I, når det tordner?', 'Jeg vil have den røde blyant.'],
    ['Yusuf siger: »Jeg fandt en mærkelig sten på stranden.«', 'Kan du fortælle, hvordan den ser ud?', 'Vi skal have idræt bagefter.'],
    ['Alma siger: »Jeg vil lege købmand.«', 'Så kan jeg være den, der køber ind.', 'Det regner udenfor.'],
    ['Noah siger: »Der bor en snegl under vores trappe.«', 'Ved du, hvad den spiser?', 'Min taske er blå.'],
    ['Fatima siger: »Jeg har plantet solsikker.«', 'Jeg vil gerne hjælpe dig med at vande dem.', 'Jeg har glemt min madpakke.'],
  ],

  /** G1-737: a short show and tell read aloud: [child, text, thing, wrong things, place, ] */
  VIS: [
    ['Malthe', 'Se her! Det er et blad. Jeg samlede det op i skoven. Jeg valgte det, fordi det har så fine striber.', 'blad', ['fjer', 'kogle'], 'skov'],
    ['Zara', 'Det her er en bold. Jeg har haft den derhjemme, siden jeg var lille. Jeg viser den, fordi den hopper så højt.', 'bold', ['bog', 'dukke'], 'hus'],
    ['Noah', 'Det her er en spand. Jeg fandt den på stranden, hvor nogen havde glemt den. Jeg tog den med, fordi vi kan samle skrald i den.', 'spand', ['muslingeskal', 'reb'], 'strand'],
    ['Alma', 'Det her er en hue. Min moster har strikket den hjemme i vores stue. Jeg viser den, fordi den har en sjov kvast.', 'hue', ['vante', 'sok'], 'hus'],
    ['Freja', 'Se her! Det er en kogle. Jeg fandt den i skoven, da vi var på tur. Jeg kan lide den, fordi den åbner sig, når den er tør.', 'kogle', ['blad', 'fjer'], 'skov'],
    ['Amir', 'Det her er en muslingeskal. Jeg fandt den på stranden i sommer. Jeg har taget den med, fordi den er så glat indeni.', 'muslingeskal', ['kogle', 'fjer'], 'strand'],
    ['Oscar', 'Det her er en vante. Min morfar strikkede den hjemme hos os. Jeg viser den, fordi jeg selv valgte farverne.', 'vante', ['hue', 'sok'], 'hus'],
    ['Aya', 'Her er en fjer. Den lå under et træ i skoven. Jeg synes, den er flot, fordi den har tre farver.', 'fjer', ['muslingeskal', 'blad'], 'skov'],
    ['Storm', 'Det her er et reb. Jeg fandt det på stranden. Jeg har taget det med, fordi det har en knude, der ligner en fisk.', 'reb', ['muslingeskal', 'kogle'], 'strand'],
    ['Yusuf', 'Se, det her er en bog. Den står på hylden hjemme hos mig. Jeg kan lide den, fordi jeg griner, hver gang vi læser den.', 'bog', ['bold', 'dukke'], 'hus'],
  ],

  /** G1-737: which part is missing? hvad = what it is, hvorfra = where it is from, hvorfor = why it was chosen */
  MANGLER: [
    ['Det her er en kogle. Jeg fandt den i skoven.', 'hvorfor'], ['Jeg fandt den på stranden. Jeg kan lide den, fordi den er så glat.', 'hvad'], ['Det her er en tegning. Jeg valgte den, fordi den gør mig glad.', 'hvorfra'],
    ['Her er en lille bil. Jeg har fået den af min onkel.', 'hvorfor'], ['Det her er en sten. Jeg kan lide den, fordi den glimter.', 'hvorfra'], ['Den kommer fra vores have. Jeg har taget den med, fordi den dufter godt.', 'hvad'],
    ['Det her er en fjer. Den lå på fodboldbanen.', 'hvorfor'], ['Det her er en trommestik. Jeg har den med, fordi jeg øver mig hver dag.', 'hvorfra'], ['Jeg købte den på et loppemarked. Jeg valgte den, fordi den er så sjov.', 'hvad'],
    ['Det her er en nøgle. Jeg fandt den på legepladsen.', 'hvorfor'], ['Det her er en krukke. Jeg viser den, fordi jeg selv har malet den.', 'hvorfra'], ['Den lå i en kasse på loftet. Jeg tog den med, fordi ingen ved, hvor gammel den er.', 'hvad'],
  ],

  /** G1-680 greetings: [greeting, language] */
  HILSEN: [['hej', 'dansk'], ['hello', 'engelsk'], ['cześć', 'polsk'], ['labas', 'litauisk'], ['pryvit', 'ukrainsk'], ['marhaba', 'arabisk'], ['merhaba', 'tyrkisk'], ['hola', 'spansk'], ['bonjour', 'fransk'], ['guten Tag', 'tysk'], ['hei', 'norsk']],
  /** how they are said, only where a dictionary of the language gives it (SOURCES.md) */
  SIES: { 'cześć': '»tjesjtj«', labas: '»laabas«, tryk på første del', pryvit: 'tryk på sidste del, vit', marhaba: 'h’et høres, langt nede i halsen', merhaba: 'tryk på mer, h’et høres', hola: '»åla«, h’et høres ikke' },
  SNAKKER: [
    ['Amal', 'Amal taler dansk i skolen. Med sin bedstemor taler hun arabisk. Til svømning har hun lært en engelsk sang.', 3, 'dansk, arabisk, engelsk'],
    ['Oscar', 'Oscar taler dansk derhjemme, i skolen og hos sin farfar.', 1, 'dansk'],
    ['Pawel', 'Pawel taler polsk med sin far og dansk med sin mor.', 2, 'polsk, dansk'],
    ['Ida', 'Ida bruger dansk tegnsprog med sin storesøster og taler dansk med sine venner.', 2, 'dansk tegnsprog, dansk'],
    ['Leyla', 'Leyla taler dansk og somali. I skolen lærer hun engelsk.', 3, 'dansk, somali, engelsk'],
    ['Malthe', 'Malthe taler dansk hele dagen. Hans mormor siger nogle af ordene på bornholmsk. Det er også dansk.', 1, 'dansk'],
  ],

  /** G1-795: [what happens, the question that helps]; igen = Kan du sige det en gang til? · betyder = Hvad betyder det? · hvem = Hvem mener du? */
  UKLART: [
    ['Læreren siger noget, mens døren smækker. Du hørte det ikke.', 'igen'], ['Ali siger: »Vi mangler en tragt.« Du ved ikke, hvad en tragt er.', 'betyder'], ['Freja siger: »Han har bolden!« Der er fem drenge på banen.', 'hvem'],
    ['Oscar hvisker noget til dig. Du hørte ikke det hele.', 'igen'], ['Læreren læser, at ræven er sky. Du kender ikke det ord.', 'betyder'], ['Alma siger: »Hun skal være med.« Du ved ikke, hvilken pige det er.', 'hvem'],
    ['Der er larm i garderoben, da Malthe råber noget til dig.', 'igen'], ['Din nabo siger, at han vil tage en lur. Du har aldrig hørt ordet lur.', 'betyder'], ['Zara siger: »De begyndte!« Der er mange børn på legepladsen.', 'hvem'],
    ['Læreren taler hurtigt og går videre. Du nåede ikke at høre det hele.', 'igen'], ['Der står i bogen, at trolden er nærig. Du ved ikke, hvad det vil sige.', 'betyder'], ['Noah siger: »Hun har taget min blyant.« Der sidder fire piger ved bordet.', 'hvem'],
  ],

  /** G1-795 level 3: something unclear with no signs to choose from: [what is said, questions that help] */
  EGET: [['»Vi skal derhen i morgen, og så skal I have den med.«', 'Hvor skal vi hen? Hvad skal vi have med?'], ['»Han sagde, at de var for store!«', 'Hvem sagde det? Hvad var for stort?'], ['»Læg det derovre ved siden af den anden.«', 'Hvad skal jeg lægge? Hvor er det?'], ['»Den er væk igen, ligesom sidst.«', 'Hvad er væk? Hvornår var sidst?'], ['»Hun kommer bagefter og viser jer det.«', 'Hvem kommer? Hvornår er bagefter? Hvad skal vi se?']],
  /** new words of level 3: [word, what it means] */
  NYEORD: [['lur', 'en kort søvn midt på dagen'], ['nærig', 'når man ikke vil dele'], ['hi', 'det sted, hvor bjørnen sover om vinteren'], ['tragt', 'en ting, man hælder væske igennem, så den ikke bliver spildt'], ['kvist', 'en lille, tynd gren'], ['pyt', 'en lille sø på jorden, når det har regnet']],

  /** G2-668: [the opinion, a reason, no reason] */
  MENING: [
    ['Jeg synes, at bogen var sjov', 'fordi musen snød katten.', 'og den har en rød forside.'], ['Jeg synes, at bogen var lidt uhyggelig', 'fordi der var helt mørkt i skoven.', 'og vi læste den i mandags.'],
    ['Jeg kunne bedst lide bjørnen', 'fordi den var god ved haren.', 'og bjørnen har fire ben.'], ['Jeg synes, at slutningen var god', 'fordi alle blev venner igen.', 'og så var bogen færdig.'],
    ['Jeg synes, at bogen var trist', 'fordi hunden blev væk.', 'og bogen har mange sider.'], ['Jeg kunne bedst lide billederne', 'fordi de har så mange farver.', 'og jeg sad på en pude.'],
    ['Jeg synes, at bogen var spændende', 'fordi vi ikke vidste, hvem der havde taget nøglen.', 'og læreren læste højt.'], ['Jeg synes, at bogen var for lang', 'fordi jeg glemte, hvad der skete først.', 'og den er tung.'],
    ['Jeg synes, at bogen var god', 'fordi pigen turde sige sin mening.', 'og den står på hylden.'], ['Jeg kunne ikke lide ræven', 'fordi den løj for hønen.', 'og ræven er med på forsiden.'],
  ],

  /** G1-736: our own remser: lines, the rhyme pairs, what the class does */
  REGLER: [
    { t: 'Bussen', l: ['Bussen holder, hop nu ind,', 'regn i håret, kold på kind.', 'Kør til skole, kør til by,', 'kør, til solen er bag sky.'], par: [['ind', 'kind'], ['by', 'sky']], gjor: 'hop et skridt frem, tag dig på kinden, kør med et rat, saml hænderne til en sky' },
    { t: 'Frøen', l: ['Frøen sidder på en ø', 'midt i skovens lille sø.', 'Plask i vandet, hop og hej,', 'frøen svømmer nu sin vej.'], par: [['ø', 'sø'], ['hej', 'vej']], gjor: 'sid på hug, lav en ring med armene, hop og vink, svøm med armene' },
    { t: 'Næse og tå', l: ['Rør din næse, rør din tå,', 'stræk dig højt, og sæt dig så.', 'Klap på knæet, én og to,', 'op igen, og rør din sko.'], par: [['tå', 'så'], ['to', 'sko']], gjor: 'gør det, remsen siger' },
    { t: 'Grøden', l: ['Rør i gryden, rundt og rundt,', 'grød er varmt, og grød er sundt.', 'Grød til bamsen, grød til mig,', 'grød med lidt kanel til dig.'], par: [['rundt', 'sundt'], ['mig', 'dig']], gjor: 'rør i luften, gnid på maven, peg på dig selv, peg på en anden' },
    { t: 'Katten', l: ['En kat med hat gik ud en nat,', 'og månen gemte sig bag sky.', 'Den så en mus i et lille hus', 'på hjørnet i en lille by.'], par: [['kat', 'hat', 'nat'], ['mus', 'hus'], ['sky', 'by']], gjor: 'hånden på hovedet, hænderne for øjnene, lav et tag med hænderne, gå små skridt på stedet' },
  ],
  RIM: [['kat', 'hat'], ['mus', 'hus'], ['ost', 'kost'], ['hane', 'kane'], ['rose', 'pose'], ['and', 'tand'], ['due', 'hue'], ['fly', 'sky'], ['gås', 'lås'], ['sten', 'ben'], ['sol', 'stol'], ['ko', 'sko']],

  /** G1-733: [question, when]: f = before, u = during, e = after */
  BOKSPM: [['Hvad tror du, bogen handler om?', 'f'], ['Hvad ser du på forsiden?', 'f'], ['Hvem tror du, vi skal møde i bogen?', 'f'], ['Hvilke dyr eller børn ser du på forsiden?', 'f'], ['Hvor tror du, historien foregår?', 'f'], ['Hvad tror du, der sker, når vi vender siden?', 'u'], ['Hvordan tror du, det går nu, hvor døren er låst?', 'u'], ['Hvad ville du gøre lige nu, midt i historien?', 'u'], ['Hvem taler lige nu?', 'u'], ['Hvad tror du, den næste side viser?', 'u'], ['Hvad kunne du bedst lide i hele historien?', 'e'], ['Hvordan endte det?', 'e'], ['Gik det, som du troede, da vi begyndte?', 'e'], ['Hvilket sted i bogen vil du høre igen?', 'e'], ['Hvem i bogen vil du gerne lege med?', 'e']],

  /** G1-734: stories with three persons: hvem = [what is asked, who]; siger = [line, who]; ord = [word, who] */
  FIGUR: [
    { t: 'Den tunge sæk', dyr: ['egern', 'pindsvin', 'bjørn'], ikke: ['frø', 'kat'],
      s: 'Egernet trækker i en sæk fuld af kogler. Sækken er tung, og egernet er helt forpustet.\nPindsvinet kommer forbi. »Skal vi bære den sammen?« spørger det. De løfter, men sækken rokker sig ikke.\nSå kommer bjørnen. Den er stor, men meget genert. Den kigger ned i jorden og hvisker: »Jeg er stærk.«\n»Vil du hjælpe os?« spørger egernet. Bjørnen nikker. Den tager sækken på ryggen, som om den var en fjer.\nHjemme hos egernet deler de koglerne. Pindsvinet vil ikke have nogen. Det vil hellere have en regnorm. Bjørnen smiler for første gang.',
      hvem: [['Hvem ejer sækken med kogler?', 'egern'], ['Hvem spørger, om de skal bære sammen?', 'pindsvin'], ['Hvem er stor og genert?', 'bjørn'], ['Hvem bærer sækken på ryggen?', 'bjørn'], ['Hvem vil hellere have en regnorm?', 'pindsvin'], ['Hvem er forpustet i begyndelsen?', 'egern']],
      siger: [['»Skal vi bære den sammen?«', 'pindsvin'], ['»Jeg er stærk.«', 'bjørn'], ['»Vil du hjælpe os?«', 'egern']], ord: [['genert', 'bjørn'], ['forpustet', 'egern'], ['kræsen', 'pindsvin']] },
    { t: 'Festen ved søen', dyr: ['frø', 'and', 'mus'], ikke: ['hund', 'ugle'],
      s: 'Frøen skal holde fest. Den har øvet sig på trompet hele ugen og glæder sig så meget, at den ikke kan sidde stille.\nMusen kommer først. Den har bagt en bitte lille kage. »Er den for lille?« spørger musen nervøst.\nAnden kommer sidst. Den er gået forkert to gange. »Undskyld, at jeg kommer så sent!« siger anden.\nFrøen spiller så højt, at vandet bølger. Musen holder sig for ørerne, men den griner.\nSå deler de kagen i tre. Den var lige stor nok.',
      hvem: [['Hvem skal holde fest?', 'frø'], ['Hvem har bagt en kage?', 'mus'], ['Hvem kommer sidst?', 'and'], ['Hvem spiller trompet?', 'frø'], ['Hvem er gået forkert to gange?', 'and'], ['Hvem holder sig for ørerne?', 'mus']],
      siger: [['»Er den for lille?«', 'mus'], ['»Undskyld, at jeg kommer så sent!«', 'and']], ord: [['musikalsk', 'frø'], ['nervøs', 'mus'], ['forsinket', 'and']] },
    { t: 'Hvem har taget huen?', dyr: ['kanin', 'ugle', 'ræv'], ikke: ['ko', 'gris'],
      s: 'Kaninen har mistet sin hue. Den leder under buskene og bag stenene, og dens ører er iskolde.\nUglen sidder i træet og tænker. »Hvornår havde du den sidst?« spørger den klogt.\nDet kan kaninen ikke huske. Så kommer ræven. Den har noget rødt på hovedet. »Se, hvor flot jeg er!« siger ræven stolt.\n»Det er min hue!« råber kaninen. Ræven bliver rød i kinderne. Den troede, at huen ikke var nogens.\nRæven giver huen tilbage. Uglen flyver hjem og henter en gammel hat til ræven. Den passer lige præcis.',
      hvem: [['Hvem har mistet sin hue?', 'kanin'], ['Hvem sidder i træet og tænker?', 'ugle'], ['Hvem har noget rødt på hovedet?', 'ræv'], ['Hvem henter en gammel hat?', 'ugle'], ['Hvem har iskolde ører?', 'kanin'], ['Hvem giver huen tilbage?', 'ræv']],
      siger: [['»Hvornår havde du den sidst?«', 'ugle'], ['»Se, hvor flot jeg er!«', 'ræv'], ['»Det er min hue!«', 'kanin']], ord: [['klog', 'ugle'], ['stolt', 'ræv'], ['kold', 'kanin']] },
    { t: 'Den skæve hytte', dyr: ['kat', 'hund', 'due'], ikke: ['hest', 'mus'],
      s: 'Hunden vil bygge en hytte. Den har fundet brædder, søm og en hammer. »Nu går vi i gang!« bjæffer hunden.\nKatten ligger i solen. Den gaber. »Kan vi ikke vente til i morgen?« siger den og lukker det ene øje.\nDuen sidder oppe på en gren. Derfra kan den se det hele. »Den er skæv!« kurrer den. »Løft den ene side!«\nHunden løfter, men brættet glider ned igen. Så rejser katten sig alligevel. Den holder fast, mens hunden hamrer.\nDa det bliver aften, er hytten færdig. Katten lægger sig straks til at sove i den.',
      hvem: [['Hvem vil bygge en hytte?', 'hund'], ['Hvem ligger i solen og gaber?', 'kat'], ['Hvem kan se det hele fra en gren?', 'due'], ['Hvem hamrer?', 'hund'], ['Hvem holder brættet fast?', 'kat'], ['Hvem siger, at hytten er skæv?', 'due']],
      siger: [['»Nu går vi i gang!«', 'hund'], ['»Kan vi ikke vente til i morgen?«', 'kat'], ['»Løft den ene side!«', 'due']], ord: [['doven', 'kat'], ['ivrig', 'hund'], ['opmærksom', 'due']] },
    { t: 'Den smalle bro', dyr: ['gås', 'snegl', 'hare'], ikke: ['bjørn', 'gris'],
      s: 'Gåsen står ved bækken. Den tør ikke gå over den smalle bro. »Hvad nu, hvis jeg falder?« hvisker den.\nHaren kommer løbende. Den hopper over bækken i ét spring. »Det er da nemt!« råber den fra den anden side.\nSå bliver gåsen endnu mere ked af det.\nSneglen har hørt det hele. »Jeg er også bange for broen«, siger den stille. »Men jeg går over den hver dag. Ganske langsomt.«\nGåsen går bag ved sneglen, ét lille skridt ad gangen. Midt på broen kigger den op. »Jeg gør det jo!« siger gåsen.\nHaren klapper. »Undskyld«, siger den. »Jeg skulle have ventet på dig.«',
      hvem: [['Hvem tør ikke gå over broen?', 'gås'], ['Hvem hopper over bækken?', 'hare'], ['Hvem går over broen hver dag?', 'snegl'], ['Hvem går bag ved en anden?', 'gås'], ['Hvem siger undskyld?', 'hare'], ['Hvem viser vej over broen?', 'snegl']],
      siger: [['»Hvad nu, hvis jeg falder?«', 'gås'], ['»Det er da nemt!«', 'hare'], ['»Jeg er også bange for broen.«', 'snegl']], ord: [['ked af det', 'gås'], ['hurtig', 'hare'], ['langsom', 'snegl']] },
  ],

  /** G1-735: folk tales, freely retold; rekke = the pictures in the order of the tale; ja = [statement, true?] */
  EVENTYR: [
    { t: 'Konen i muddergrøften', kilde: 'folkeeventyr, frit genfortalt',
      s: 'Der var engang en fisker og hans kone. De boede i en muddergrøft tæt ved havet, og der var både koldt og vådt.\nEn dag fangede fiskeren en flynder. »Lad mig svømme«, sagde fisken, »så får din kone, hvad hun ønsker sig.« Fiskeren slap den fri og gik hjem og fortalte det.\n»Så ønsker jeg mig et hus«, sagde konen. Og vupti, der stod et lille, varmt hus.\nMen en uge efter ville hun hellere have et slot. Det fik hun.\nSå ville hun være konge og have krone på. Det blev hun.\nTil sidst sagde hun: »Nu vil jeg bestemme over solen!« Fiskeren gik ned til havet og råbte på fisken. Vinden peb, og bølgerne slog.\n»Gå hjem«, sagde fisken. »Hun sidder i muddergrøften igen.« Og det gjorde hun.',
      rekke: ['fisk', 'hus', 'slot', 'krone', 'sol'], navn: ['fisken', 'huset', 'slottet', 'kronen', 'solen'], sidst: 'Konen ønsker at bestemme over solen, men det bliver ikke til noget.', spm: [['Hvad fanger fiskeren?', 'fisk', ['frø', 'krabbe']], ['Hvad ønsker konen sig først?', 'hus', ['slot', 'krone']], ['Hvad får hun lige efter huset?', 'slot', ['krone', 'fisk']], ['Hvad vil hun bestemme over til sidst?', 'sol', ['hus', 'fisk']]],
      ja: [['De bor først i en muddergrøft.', true], ['Fiskeren spiser fisken.', false], ['Konen får et slot.', true], ['Huset kommer efter slottet.', false], ['Til sidst sidder konen i muddergrøften igen.', true], ['Konen får lov at bestemme over solen.', false]] },
    { t: 'Vanten', kilde: 'ukrainsk folkeeventyr, frit genfortalt',
      s: 'En vinterdag gik en gammel mand gennem skoven med sin hund. Han tabte sin ene vante i sneen og opdagede det ikke.\nSå kom der en lille mus. »Her er lunt«, sagde musen og flyttede ind i vanten.\nSå kom der en frø. »Er der plads til én til?« »Kom ind!« sagde musen.\nSå kom der en hare. Den krøb også ind. Nu var der trangt.\nSå kom der en ræv. »Vi må sidde tæt«, sagde de andre.\nTil sidst kom der en stor bjørn. Vanten strakte sig og strakte sig, og det knagede i syningerne. Men bjørnen fik plads.\nDa kom manden tilbage for at lede. Hunden så, at vanten rørte på sig. »Vov!« sagde hunden. Alle dyrene sprang ud og løb hver sin vej. Manden tog vanten på. Hvor var den varm!',
      rekke: ['mus', 'frø', 'hare', 'ræv', 'bjørn'], navn: ['musen', 'frøen', 'haren', 'ræven', 'bjørnen'], spm: [['Hvem flytter ind først?', 'mus', ['hare', 'ræv']], ['Hvem kommer lige efter musen?', 'frø', ['bjørn', 'hare']], ['Hvem er størst og kommer sidst?', 'bjørn', ['ræv', 'mus']], ['Hvem ser, at vanten rører på sig?', 'hund', ['ræv', 'bjørn']]],
      ja: [['Vanten ligger i sneen.', true], ['Bjørnen kan ikke være i vanten.', false], ['Hunden siger vov.', true], ['Det sker om sommeren.', false], ['Alle dyrene løber deres vej.', true], ['Haren kommer før musen.', false]] },
    { t: 'Himlen falder ned!', kilde: 'folkeeventyr, frit genfortalt',
      s: 'En kylling sad under et træ. Bump! Der faldt noget ned i hovedet på den. »Hjælp! Himlen falder ned!« råbte kyllingen. »Det må jeg fortælle kongen!«\nPå vejen mødte den hønen. »Himlen falder ned!« sagde kyllingen. Så løb hønen med.\nSå mødte de anden, og anden løb med. Så mødte de gåsen, og gåsen løb med.\nTil sidst mødte de ræven. »Jeg kender en genvej til kongen«, sagde ræven. »Den går lige gennem min hule.« Og så slikkede den sig om munden.\nMen gåsen så det. »Stop!« skræppede den. »Det der er ikke en vej til kongen!« Alle fire vendte om og løb hjem, så hurtigt de kunne.\nUnder træet lå der et lille æble. Det var det, der var faldet ned.',
      rekke: ['kylling', 'høne', 'and', 'gås', 'ræv'], navn: ['kyllingen', 'hønen', 'anden', 'gåsen', 'ræven'], spm: [['Hvem får noget i hovedet?', 'kylling', ['høne', 'ræv']], ['Hvem møder kyllingen først?', 'høne', ['gås', 'ræv']], ['Hvem snakker om en genvej?', 'ræv', ['and', 'gås']], ['Hvad var det, der faldt ned?', 'æble', ['kogle', 'sten']]],
      ja: [['Kyllingen tror, at himlen falder ned.', true], ['Ræven vil gerne hjælpe dem.', false], ['Gåsen råber stop.', true], ['Det var en sten, der faldt ned.', false], ['Alle fire kommer hjem igen.', true], ['De når frem til kongen.', false]] },
    { t: 'Den kæmpestore roe', kilde: 'russisk folkeeventyr, frit genfortalt',
      s: 'Der var engang en bonde, der såede en roe. Den voksede og voksede, til den var større end hans hus.\nBonden trak i roen. Han hev og sled, men den sad fast.\nSå kaldte han på koen. Koen trak i bonden, og bonden trak i roen. Men den sad fast.\nKoen kaldte på hunden. De hev og sled alle tre. Men roen sad fast.\nHunden kaldte på katten. De hev og sled alle fire. Men roen sad fast.\nSå kaldte katten på musen. »Sådan en lille én!« sagde koen og lo. Men musen tog fat i kattens hale. De trak, og de trak, og bum! Så røg roen op, og alle faldt omkuld.\nDen aften fik de roesuppe, og musen fik den største skål.',
      rekke: ['ko', 'hund', 'kat', 'mus'], navn: ['koen', 'hunden', 'katten', 'musen'], spm: [['Hvem kalder bonden på?', 'ko', ['hund', 'mus']], ['Hvem kommer lige efter hunden?', 'kat', ['mus', 'ko']], ['Hvem kommer sidst?', 'mus', ['kat', 'hund']], ['Hvem griner ad musen?', 'ko', ['kat', 'hund']]],
      ja: [['Roen er større end bondens hus.', true], ['Koen kan trække roen op alene.', false], ['Musen tager fat i kattens hale.', true], ['Musen kommer før katten.', false], ['Om aftenen spiser de suppe.', true], ['Musen får den mindste skål.', false]] },
    { t: 'Musikanterne fra Bremen', kilde: 'tysk folkeeventyr, frit genfortalt',
      s: 'Et gammelt æsel gik hjemmefra. »Jeg vil til byen Bremen og spille musik«, sagde det.\nPå vejen lå en hund og gispede. »Kom med«, sagde æslet, »så kan du slå på tromme.« Det ville hunden gerne.\nSå mødte de en våd kat, og den kom også med. Så mødte de en hane, der galede, så det rungede. »Sådan en stemme kan vi bruge«, sagde æslet.\nOm aftenen så de lys i et hus. Der sad nogle røvere og spiste. Hunden stillede sig oven på æslet, katten oven på hunden, og hanen øverst oppe. Så sang de alle fire på én gang.\nRøverne troede, det var et uhyre, og løb ud i mørket. De fire venner spiste maden og lagde sig til at sove.\nDe kom aldrig til Bremen, for de havde det så godt i huset.',
      rekke: ['æsel', 'hund', 'kat', 'hane'], navn: ['æslet', 'hunden', 'katten', 'hanen'], spm: [['Hvem finder på at spille musik?', 'æsel', ['kat', 'hane']], ['Hvem er våd?', 'kat', ['hund', 'æsel']], ['Hvem står øverst?', 'hane', ['kat', 'hund']], ['Hvem møder æslet først?', 'hund', ['hane', 'kat']]],
      ja: [['Hunden kan slå på tromme.', true], ['Hanen står nederst.', false], ['Røverne løber ud i mørket.', true], ['De fire venner bliver i huset.', true], ['Røverne spiller musik.', false], ['De kommer til Bremen til sidst.', false]] },
  ],

  /** G1-966: [riddle, the kind] */
  LAESE: [['Nogen har læst bogen ind, så du kan høre den i høretelefoner.', 'lydbog'], ['Du ser, hvem der løber, og hører, hvad de råber.', 'film'], ['Du læser den rude for rude, fra venstre mod højre.', 'tegneserie'], ['Du vender siden, og et stort billede fylder det hele.', 'billedbog'], ['Stemmen kommer ud af en højttaler, og der er ingen billeder.', 'lydbog'], ['Billederne bevæger sig, og du hører musik.', 'film'], ['Billederne står i ruder, og folk taler i bobler.', 'tegneserie'], ['I sidder tæt sammen, kigger på store billeder og vender siderne.', 'billedbog'], ['Du kan høre den, mens du tegner, for den har ingen billeder.', 'lydbog'], ['Du ser den på en skærm, og den varer måske en time.', 'film'], ['Hver lille rude viser noget af historien.', 'tegneserie'], ['En voksen læser højt og viser dig billedet på hver side.', 'billedbog'], ['Den har ingen sider og ingen billeder, kun en stemme.', 'lydbog'], ['Du ser den i biografen sammen med mange andre.', 'film'], ['Der står »Bum!« med store bogstaver inde i en rude.', 'tegneserie'], ['Der er ét stort billede og lidt tekst på hver side.', 'billedbog'], ['Du har høretelefoner på og hører en, der læser.', 'lydbog'], ['Skuespillerne bevæger sig og taler på en skærm.', 'film'], ['Du følger ruderne én for én og læser det, der står i boblerne.', 'tegneserie'], ['Du bladrer, og hele siden er ét stort billede.', 'billedbog']],

  /** G1-886: a story that reminds children of something; komm = [what a child says, is it like the story?] */
  MINNER: [
    { t: 'Vandpytten', s: 'Det har regnet hele natten. Midt i skolegården er der en stor vandpyt.\nMalthe har nye støvler på. Han tager tilløb og hopper. Plask! Vandet sprøjter langt.\nFreja står lige ved siden af. Hendes bukser bliver våde, og hun får mudder på kinden. Først bliver hun vred. Så begynder hun at grine.\n»Undskyld«, siger Malthe. »Skal vi hoppe sammen?« De tager hinanden i hånden og hopper på samme tid.', q: [['Hvad har Malthe på?', 'støvler', ['hue', 'hat']], ['Hvad bliver vådt på Freja?', 'bukser', ['sok', 'vante']]], komm: [['Engang faldt jeg i en bæk.', true], ['Jeg blev vred og begyndte at grine bagefter.', true], ['Engang fandt jeg en gul bold.', false], ['Engang blev mine støvler fulde af vand.', true], ['Jeg mødte en, der hed det samme som mig.', false], ['Jeg fik leverpostej på min mad en dag.', false]], tips: 'at blive våd, at hoppe i vandpytter, at blive gode venner igen' },
    { t: 'Den mørke campingplads', s: 'Ella er på campingferie. Det er aften, og der er helt mørkt mellem teltene.\nElla skal på toilettet. Det ligger ovre ved legepladsen. Hun tager lygten med og holder sin far i hånden.\nPludselig rasler det i buskene. Ella står helt stille. Hun lyser med lygten. Der sidder et lille pindsvin og kigger på dem.\n»Nå, det var bare dig«, hvisker Ella. Hendes hjerte banker stadig, men nu smiler hun.', q: [['Hvad tager Ella med?', 'lygte', ['spand', 'bold']], ['Hvilket dyr sidder der?', 'pindsvin', ['kat', 'mus']]], komm: [['Engang var jeg bange i kælderen.', true], ['Engang så jeg et pindsvin i haven.', true], ['Engang byttede jeg plads i klassen.', false], ['Vi lå i telt og hørte en lyd.', true], ['Vi malede min cykel blå.', false], ['Jeg skrev mit navn på tavlen.', false]], tips: 'at være bange i mørke, at være på tur, at se et dyr' },
    { t: 'Bogen, der blev væk', s: 'Amir har lånt en bog om hajer. Han læser i den hver aften.\nEn dag er bogen væk. Amir leder under sengen, i tasken og bag sofaen. Han får ondt i maven, for bogen er ikke hans.\nSå kommer hans lillesøster Amina kravlende. Hun trækker i et tæppe. Under tæppet ligger bogen!\n»Hun ville også bare læse«, siger mor. Amir sætter sig på gulvet og læser for Amina.', q: [['Hvad handler bogen om?', 'haj', ['bjørn', 'kat']], ['Hvad lå bogen under?', 'tæppe', ['seng', 'bord']]], komm: [['Engang mistede jeg min hue.', true], ['Min fætter tog mit legetøj.', true], ['Vi spiste fisk i går.', false], ['Jeg ledte længe efter en nøgle.', true], ['Engang plantede jeg et træ.', false], ['Kagen blev brun i ovnen.', false]], tips: 'at miste noget, at låne noget, at have nogen mindre, der gerne vil være med' },
    { t: 'Den nye dreng', s: 'Der er kommet en ny dreng i klassen. Han hedder Yusuf. I frikvarteret står han alene ved muren.\nAlma ser ham. Hun ved ikke, hvad hun skal sige. Så ruller en bold hen til hendes fødder.\nHun sparker bolden over til Yusuf. Han sparker den tilbage, højt op i luften. »Hold da op!« råber Alma.\nDa det ringer ind, løber de sammen hen til døren. »Skal vi spille igen i næste frikvarter?« spørger Yusuf.', q: [['Hvad ruller hen til Alma?', 'bold', ['æble', 'spand']], ['Hvor løber de hen til sidst?', 'dør', ['gynge', 'telt']]], komm: [['Engang var jeg ny på et fodboldhold.', true], ['Jeg vidste ikke, hvad jeg skulle sige til en.', true], ['Engang malede vi køkkenet hvidt.', false], ['Jeg fik en ven, fordi vi begge havde en bold.', true], ['Jeg tabte en tand i går.', false], ['Jeg fandt en mønt i min lomme.', false]], tips: 'at være ny, at stå alene, at finde en at lege med' },
    { t: 'Slip ikke!', s: 'Storm har fået en cykel uden støttehjul. Han tager sin hjelm på og sætter sig op. Hans storesøster Agnes løber bagved og holder fast.\n»Slip ikke!« råber Storm. »Nej, nej«, siger Agnes. Storm træder og træder. Det går hurtigere og hurtigere.\nSå kigger han sig tilbage. Agnes står langt væk og vinker! Storm bliver så overrasket, at han kører lige ind i en busk.\nHan har blade i håret og en skramme på knæet. »Jeg kan cykle!« råber han.', q: [['Hvad har Storm fået?', 'cykel', ['bil', 'bus']], ['Hvor har Storm en skramme?', 'knæ', ['næse', 'hånd']]], komm: [['Jeg lærte at svømme uden bælte.', true], ['Engang faldt jeg og slog mit knæ.', true], ['Engang fik jeg et rødt penalhus.', false], ['Jeg turde springe fra vippen til sidst.', true], ['Vi spiste rugbrød i går.', false], ['Jeg klappede naboens kat.', false]], tips: 'at lære noget nyt, at falde og rejse sig, at få hjælp af en, der er større' },
  ],

  /** G1-803 */
  BIBL: ['Jeg vælger en bog.', 'Jeg låner bogen.', 'Jeg læser bogen derhjemme.', 'Jeg afleverer bogen.'],
  /** G1-804: keys = the signs of _fi-lit-1-merkit.js */
  MAADER: { tegne: 'tegne', 'spille teater': 'spille teater', synge: 'synge', bygge: 'bygge', danse: 'danse' },
  MAADERAAD: { tegne: 'Tegn kun ét øjeblik, ikke hele historien.', 'spille teater': 'Vis det først uden ord. Brug ansigt og hænder.', synge: 'Tag en melodi, I kender, og find på to nye linjer.', bygge: 'Byg stedet af klodser, puder eller kogler.', danse: 'Hvordan bevæger en bjørn sig? Og en mus?' },
  /** G1-804: one task of its own for every copy, printed on the child's page */
  VISOPG: ['Tegn ét øjeblik fra historien.', 'Vis et sted i historien uden ord. Tegn det.', 'Find på to linjer, og syng dem. Tegn det, de handler om.', 'Byg stedet, og tegn det, du byggede.', 'Dans som en fra historien. Tegn, hvem du var.'],
  VISPLAN: ['Hvad sker der lige før?', 'Hvad sker der lige bagefter?', 'Hvor er de?', 'Hvordan har de det?', 'Hvad siger de?'],
  VISGRUPPE: ['Hvem begynder?', 'Hvornår er der helt stille?', 'Hvem taler, og hvem taler ikke?', 'Hvor står I?', 'Hvordan ved de andre, at det er slut?'],
  /** G1-803 */
  BIBSVAR: [['Billederne er flotte.', 'Bogen er sjov.', 'Jeg vil låne en til.'], ['Den er uhyggelig.', 'Den er spændende.', 'Jeg vil låne en til.'], ['Jeg lærte noget nyt.', 'Den er for lang.', 'Billederne er flotte.'], ['Jeg vil læse den igen.', 'Den er sjov at kigge i.', 'Den er for svær.'], ['Den er trist.', 'Den ender godt.', 'Jeg vil låne en til.']],
  BIBTEGN: ['Tegn den, du bedst kunne lide.', 'Tegn et sted i bogen.', 'Tegn noget sjovt i bogen.', 'Tegn noget, du lærte.', 'Tegn slutningen.'],
};

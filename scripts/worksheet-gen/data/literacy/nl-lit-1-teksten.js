/**
 * nl-lit-1-teksten.js: stories, facts, sentences and word sets of the Dutch groep 3 pages of Batch nl-lit-1 (Daily Teaching
 * System, 2026-12-22). All texts are written for these pages. What a child reads alone stays inside the stap of its lesson
 * (qa/verify-nl-lit-1.js parses every word). Facts about animals and plants: sources in stage-p/nl/lit-1/SOURCES.md.
 *   questions: [question, right answer, wrong, wrong, number of the sentence that proves it (from 1)]
 */
'use strict';
module.exports = {
  /* G1-579 a story in seven sentences (stap 13); every question has one sentence as its proof */
  VERHAAL: [
    { t: 'Bas en de brug', p: 'step', z: ['Bas gaat met zijn step naar huis.', 'Hij stopt bij de brug.', 'Het licht is rood.', 'Er komt een boot langs.', 'Op de boot staat een hond.', 'Dan is het licht weer groen.', 'Bas zwaait en rijdt door.'],
      v: [['Waar stopt Bas?', 'bij de brug', 'bij het bos', 'bij de school', 2], ['Wat komt er langs?', 'een boot', 'een trein', 'een bus', 4], ['Wie staat er op de boot?', 'een hond', 'een man', 'een kind', 5], ['Hoe gaat Bas naar huis?', 'met zijn step', 'met de bus', 'met zijn fiets', 1], ['Wat doet Bas als het licht groen is?', 'hij rijdt door', 'hij wacht', 'hij belt op', 7]] },
    { t: 'De soep van opa', p: 'soep', z: ['Opa kookt soep.', 'Er zit prei en ui in de pan.', 'Saar neemt een hap.', 'De soep is niet goed!', 'Opa doet zout in de soep.', 'Nu is de soep wel goed.', 'Saar eet haar bord leeg.'],
      v: [['Wat kookt opa?', 'soep', 'een ei', 'vis', 1], ['Wat zit er in de pan?', 'prei en ui', 'kaas en ham', 'melk en ei', 2], ['Wie neemt een hap?', 'Saar', 'oma', 'Tim', 3], ['Wat doet opa in de soep?', 'zout', 'kaas', 'melk', 5], ['Wat eet Saar leeg?', 'haar bord', 'de pan', 'haar glas', 7]] },
    { t: 'Waar is de kat?', p: 'kat', z: ['Ming zoekt zijn kat.', 'Hij kijkt in de kast.', 'Hij kijkt in de boom.', 'Dan hoort hij iets in de tuin.', 'De kat zit op het dak!', 'Ming pakt een bak met vis.', 'Hop, de kat springt in het gras.'],
      v: [['Wie zoekt zijn kat?', 'Ming', 'Kim', 'Tom', 1], ['Waar zit de kat?', 'op het dak', 'in de kast', 'in de boom', 5], ['Wat pakt Ming?', 'een bak met vis', 'een bak met melk', 'een bal', 6], ['Waar hoort Ming iets?', 'in de tuin', 'in de kast', 'op straat', 4], ['Waar springt de kat in?', 'in het gras', 'in de bak', 'in bed', 7]] },
    { t: 'De tent van Zara', p: 'tent', z: ['Zara slaapt in een tent.', 'De wind is heel sterk.', 'Flap! De tent valt om.', 'Pap pakt een koord.', 'Zara houdt de stok vast.', 'Pap trekt het koord strak.', 'De tent staat weer.'],
      v: [['Waar slaapt Zara?', 'in een tent', 'in een huis', 'in een boot', 1], ['Hoe is de wind?', 'heel sterk', 'heel zacht', 'heel warm', 2], ['Wat valt om?', 'de tent', 'de lamp', 'de boom', 3], ['Wat pakt pap?', 'een koord', 'een tas', 'een lamp', 4], ['Wat houdt Zara vast?', 'de stok', 'het koord', 'haar bed', 5]] },
    { t: 'Een brief voor oma', p: 'brief', z: ['Daan schrijft een brief.', 'De brief is voor oma.', 'Hij plakt er een ster op.', 'Dan doet hij de brief in de bus.', 'Oma leest de brief.', 'Ze lacht heel hard.', 'Oma belt Daan snel op.'],
      v: [['Wat schrijft Daan?', 'een brief', 'een boek', 'een lijst', 1], ['Voor wie is de brief?', 'voor oma', 'voor opa', 'voor de juf', 2], ['Wat plakt Daan op de brief?', 'een ster', 'een hart', 'een bloem', 3], ['Waar doet hij de brief in?', 'in de bus', 'in zijn tas', 'in de kast', 4], ['Met wie belt oma?', 'met Daan', 'met opa', 'met Saar', 7]] },
  ],
  /* G1-580 who, where, what happens (stap 13): e = three things that happen, in order */
  WIEWAAR: [
    { p: 'muis', z: ['Tim is met Amal in het bos.', 'Tim zoekt een stok.', 'Amal ziet een gat in de grond.', 'Daar komt een muis uit.', 'De muis pakt een stuk brood!'], wie: ['Tim en Amal', 'Tim en Saar', 'Amal en Bas'], waar: ['in het bos', 'op het strand', 'in de klas'], wat: ['Een muis pakt brood.', 'Tim valt in een gat.', 'Amal pakt een muis.'], e: ['Tim zoekt een stok.', 'Amal ziet een gat.', 'Een muis pakt brood.'], wp: ['bos', 'strand', 'bus'], hoe: ['blij', 'Hoe komt de muis bij het brood?'] },
    { p: 'haas', z: ['Lot is met Hassan in de tent.', 'Het is nacht.', 'Lot hoort: krak, krak!', 'Hassan doet zijn lamp aan.', 'Daar gaat een haas. Weg is hij!'], wie: ['Lot en Hassan', 'Lot en Tim', 'Hassan en Kim'], waar: ['in de tent', 'in de trein', 'op school'], wat: ['Een haas schrikt van het licht.', 'De tent valt om.', 'Lot pakt een haas.'], e: ['Lot hoort krak, krak.', 'Hassan doet zijn lamp aan.', 'De haas gaat weg.'], wp: ['tent', 'trein', 'bank'] },
    { p: 'golf', z: ['Kim is met Bas op het strand.', 'Bas maakt een berg van zand.', 'Kim zet er een stok op.', 'Dan komt er een golf.', 'Weg is de berg!'], wie: ['Kim en Bas', 'Kim en Daan', 'Bas en Roos'], waar: ['op het strand', 'in de tuin', 'in het bos'], wat: ['Een golf spoelt de berg weg.', 'Kim breekt de stok.', 'Bas zwemt in zee.'], e: ['Bas maakt een berg.', 'Kim zet er een stok op.', 'Er komt een golf.'], wp: ['strand', 'tuin', 'bos'] },
    { p: 'hond', z: ['Roos zit met Daan in de trein.', 'De trein stopt.', 'Er stapt een man in met een hond.', 'De hond gaat bij Daan staan.', 'Hij slaapt op zijn schoen!'], wie: ['Roos en Daan', 'Roos en Sem', 'Daan en Kim'], waar: ['in de trein', 'in de bus', 'in huis'], wat: ['Een hond slaapt op een schoen.', 'Een hond pakt een schoen.', 'Daan mist de trein.'], e: ['De trein stopt.', 'Er stapt een hond in.', 'De hond slaapt.'], wp: ['trein', 'bus', 'huis'] },
    { p: 'bal', z: ['Noor is met Sem op het plein.', 'Sem schopt de bal heel hoog.', 'De bal komt op het dak.', 'De juf haalt een stok.', 'Plof, daar valt de bal!'], wie: ['Noor en Sem', 'Noor en Bas', 'Sem en Roos'], waar: ['op het plein', 'in het bos', 'op het strand'], wat: ['De juf haalt de bal van het dak.', 'Sem klimt op het dak.', 'De bal is stuk.'], e: ['Sem schopt de bal.', 'De bal komt op het dak.', 'De juf haalt een stok.'], wp: ['huis', 'bos', 'strand'] },
  ],
  /* G1-786 a text to read three times: one breath group on a line (stap 13) */
  VLOT: [
    { t: 'De slak', p: 'slak', z: ['Op een blad', 'zit een slak.', 'Zijn huis is op zijn rug.', 'Het is nat in de tuin.', 'Dat vindt de slak fijn.', 'Hij kruipt heel traag', 'naar een plant.', 'Hap, hap, hap!', 'Het blad is op.', 'Nu heeft de slak slaap.', 'Hij kruipt in zijn huis', 'en rust goed uit.'], v: [['Waar zit het huis van de slak?', 'op zijn rug', 'op een blad', 'in het gras', 3], ['Wat eet de slak?', 'een blad', 'een worm', 'brood', 9]] },
    { t: 'Mijn fiets', p: 'fiets', z: ['Ik heb een fiets.', 'Mijn fiets is rood.', 'Er zit een bel op.', 'Ik fiets met mijn zus', 'naar het park.', 'Daar is een berg.', 'Ik trap heel hard.', 'Poe, wat is het hoog!', 'Dan gaat het vlug.', 'Ik ben er al!', 'Mijn zus lacht:', 'wat ging dat snel!'], v: [['Wie fietst er mee?', 'mijn zus', 'mijn opa', 'mijn juf', 4], ['Wat zit er op de fiets?', 'een bel', 'een lamp', 'een tas', 3]] },
    { t: 'De bal is weg', p: 'hond', z: ['De bal is weg.', 'Zit hij in de kast?', 'Nee, daar is hij niet.', 'Ligt hij in het gras?', 'Nee, ook niet.', 'Ik zoek en ik zoek.', 'Dan kijk ik naar de hond.', 'Hij ligt zo raar.', 'Kom eens hier!', 'Daar is de bal!', 'De hond lag op de bal.', 'Dat is slim, hond!'], v: [['Wie ligt er zo raar?', 'de hond', 'de kat', 'de juf', 8], ['Wat is er weg?', 'de bal', 'de hond', 'de kast', 1]] },
    { t: 'De kok', p: 'pan', z: ['Tim is de kok.', 'Hij bakt een ei.', 'Mam pakt het brood.', 'Pap zet een bord klaar.', 'Er gaat zout op het ei.', 'Oei, dat is veel!', 'Tim neemt een hap.', 'Wat is dat zout!', 'Hij pakt nog een ei.', 'Nu gaat het goed.', 'Zo, zegt pap,', 'wat ben jij een kok!'], v: [['Wat bakt Tim?', 'een ei', 'brood', 'een vis', 2], ['Wie pakt het brood?', 'mam', 'pap', 'Tim', 3]] },
    { t: 'Tik, tik, tik', p: 'lamp', z: ['Het is acht uur.', 'Ik lig in mijn bed.', 'Het is stil in huis.', 'Dan hoor ik: tik, tik, tik.', 'Is het een spook?', 'Ik doe mijn lamp aan.', 'Ik kijk uit het raam.', 'Het is een tak', 'van de boom!', 'De wind blaast', 'en de tak tikt.', 'Slaap zacht, tak.'], v: [['Wat tikt er?', 'een tak', 'een spook', 'de klok', 8], ['Waar lig ik?', 'in bed', 'op de bank', 'in de tuin', 2]] },
  ],
  /* G1-792 two texts about one animal: v = the story, w = the facts (stap 16) */
  VERHAALWEET: [
    { d: 'eend', v: ['Eend Pip is boos.', '‘Mijn sloot is weg!’ roept ze.', 'Er ligt ijs op het water.', 'Dan komt de zon.', '‘Dank je, zon!’ zegt Pip.'], w: ['Een eend kan zwemmen en vliegen.', 'Tussen zijn tenen zit vel.', 'Zo kan hij goed zwemmen.', 'Een eend eet planten en slakken.', 'Zijn nest is vaak dicht bij het water.'], q: [['Wat eet een eend?', 'planten en slakken', 'een muis en een kikker', 'zand'], ['Wat zit er tussen zijn tenen?', 'vel', 'haar', 'gras']], qv: [['Waarom is Pip boos?', 'er ligt ijs op de sloot', 'er zit een kikker in de sloot', 'ze heeft honger']] },
    { d: 'egel', kies: { v: [0, 1], w: [0, 2] }, v: ['Egel Prik wil een ballon.', 'Hij pakt de ballon vast.', 'Pang! De ballon is stuk.', '‘Oei,’ zegt Prik.', 'Muis lacht: ‘Neem maar een bloem.’'], w: ['Een egel heeft stekels op zijn rug.', 'Is hij bang? Dan rolt hij zich op.', 'Hij eet kevers en rupsen.', 'In de nacht zoekt hij eten.', 'In de winter slaapt hij heel lang.'], q: [['Wat eet een egel?', 'kevers en rupsen', 'vlinders en bijen', 'bloemen'], ['Wat doet hij in de winter?', 'slapen', 'zwemmen', 'een nest bouwen in een boom']], qv: [['Wat wil Prik?', 'een ballon', 'een muis', 'een taart']] },
    { d: 'uil', v: ['Uil Noes kan niet slapen.', '‘Wat is die zon fel!’ zegt hij.', 'Mus breekt een blad af.', 'Noes zet het blad op zijn kop.', 'Nu heeft hij een pet!'], w: ['Een uil zoekt zijn eten in de nacht.', 'Hij kan heel goed horen.', 'Zijn veren zijn zacht.', 'Zo vliegt hij heel stil.', 'Een uil eet vaak muizen.'], q: [['Wat eet een uil vaak?', 'muizen', 'vissen', 'zaad'], ['Hoe zijn de veren van een uil?', 'zacht', 'nat', 'scherp']], qv: [['Wat maakt Noes van het blad?', 'een pet', 'een bed', 'een boot']] },
    { d: 'spin', v: ['Spin Trui breit een trui.', 'De trui heeft acht mouwen.', '‘Wat een werk!’ zucht ze.', 'Vlieg zegt: ‘Die is voor mij!’', '‘Nee hoor,’ lacht Trui.'], w: ['Een spin heeft acht poten.', 'Haar lijf heeft twee delen.', 'Veel spinnen maken een web.', 'In het web komt een vlieg vast te zitten.', 'De spin eet de vlieg op.'], q: [['Hoeveel poten heeft een spin?', 'acht', 'zes', 'vier'], ['Wat maken veel spinnen?', 'een web', 'een nest', 'een hol']], qv: [['Wat breit Trui?', 'een trui', 'een muts', 'een sjaal']] },
    { d: 'zwaan', kies: { v: [0, 4], w: [0, 1] }, v: ['Zwaan Wit is haar kroon kwijt.', 'Ze zoekt onder een boot.', 'Ze zoekt in het riet.', 'Kikker zit op een blad.', 'Hij heeft de kroon op!'], w: ['Een zwaan is een grote vogel.', 'Hij heeft een lange hals.', 'Zo kan hij diep in het water happen.', 'Een zwaan eet vooral planten.', 'Zijn nest is een berg van riet en takken.'], q: [['Wat eet een zwaan vooral?', 'planten', 'vissen', 'muizen'], ['Waarmee kan hij diep happen?', 'met zijn lange hals', 'met zijn grote poten', 'met zijn staart']], qv: [['Wie heeft de kroon op?', 'Kikker', 'Wit', 'een eend']] },
  ],
  /* G1-575 a text with facts (stap 16) */
  WEETJES: [
    { t: 'De slak', p: 'slak', f: [['Een slak heeft twee voeten.',3],['De slak eet vooral vissen.',5]], z: ['Een slak heeft een huis op zijn rug.', 'Bij droog weer kruipt hij in zijn huis.', 'Een slak heeft maar één voet.', 'Hij maakt slijm en glijdt zo over de grond.', 'De slak eet vooral planten.'], v: [['Waar zit het huis van de slak?', 'op zijn rug', 'onder een boom', 'in het water', 1], ['Wat doet de slak bij droog weer?', 'hij kruipt in zijn huis', 'hij zwemt', 'hij rent weg', 2], ['Hoeveel voeten heeft een slak?', 'één', 'twee', 'vier', 3], ['Wat maakt de slak?', 'slijm', 'een web', 'een nest', 4], ['Wat eet de slak vooral?', 'planten', 'vissen', 'muizen', 5]] },
    { t: 'De kikker', p: 'kikker', f: [['Een kikker heeft een droge huid.',1],['Hij vangt een vlieg met een net.',4]], z: ['Een kikker heeft een natte huid.', 'Met zijn lange poten springt hij ver.', 'Hij eet vliegen, slakken en wormen.', 'Hij vangt een vlieg met zijn tong.', 'In de winter rust de kikker.'], v: [['Hoe is de huid van een kikker?', 'nat', 'droog', 'vol haar', 1], ['Hoe komt het dat hij ver springt?', 'door zijn lange poten', 'door zijn tong', 'door zijn huid', 2], ['Wat eet een kikker?', 'vliegen, slakken en wormen', 'gras en noten', 'brood en kaas', 3], ['Waarmee vangt hij een vlieg?', 'met zijn tong', 'met een net', 'met zijn poot', 4], ['Wanneer rust de kikker?', 'in de winter', 'in de zomer', 'in de lente', 5]] },
    { t: 'De bij', p: 'bij', f: [['Een bij heeft acht poten.',1],['Van dat sap maakt de honingbij jam.',4]], z: ['Een bij heeft zes poten.', 'De bij vliegt van bloem naar bloem.', 'Een bij haalt zoet sap uit een bloem.', 'Van dat sap maakt de honingbij honing.', 'Een bij steekt alleen als zij bang is.'], v: [['Hoeveel poten heeft een bij?', 'zes', 'vier', 'acht', 1], ['Waar vliegt de bij heen?', 'van bloem naar bloem', 'van boot naar boot', 'naar de zee', 2], ['Wat haalt de bij uit een bloem?', 'zoet sap', 'zout', 'zand', 3], ['Wat maakt de honingbij?', 'honing', 'jam', 'melk', 4], ['Wanneer steekt een bij?', 'als zij bang is', 'als zij slaapt', 'als zij blij is', 5]] },
    { t: 'De vleermuis', p: 'vleermuis', f: [['Een vleermuis is een vogel.',1],['Hij slaapt op zijn zij.',3]], z: ['Een vleermuis is geen vogel.', 'Hij heeft haar en geen veren.', 'Hij slaapt op zijn kop.', 'In de avond zoekt hij muggen.', 'Hij vindt de weg met zijn oren.'], v: [['Heeft een vleermuis haar of veren?', 'haar', 'veren', 'haar en veren', 2], ['Hoe slaapt een vleermuis?', 'op zijn kop', 'op zijn zij', 'in het gras', 3], ['Wat zoekt hij in de avond?', 'muggen', 'noten', 'bloemen', 4], ['Waarmee vindt hij de weg?', 'met zijn oren', 'met een lamp', 'met zijn staart', 5], ['Is een vleermuis een vogel?', 'nee', 'ja', 'soms', 1]] },
    { t: 'De tulp', p: 'tulp', f: [['Een tulp groeit uit een ei.',1],['In de winter komt de bloem.',3]], z: ['Een tulp groeit uit een bol.', 'De bol gaat in de herfst in de grond.', 'In de lente komt de bloem.', 'Tulpen zijn rood, geel, wit of paars.', 'In Nederland zijn velden vol tulpen.'], v: [['Waar groeit een tulp uit?', 'uit een bol', 'uit een ei', 'uit een blad', 1], ['Wanneer gaat de bol in de grond?', 'in de herfst', 'in de zomer', 'in de lente', 2], ['Wanneer komt de bloem?', 'in de lente', 'in de winter', 'in de herfst', 3], ['Welke kleur kan een tulp zijn?', 'geel', 'grijs', 'bruin', 4, 'rood, geel, wit of paars (één kleur is genoeg)'], ['Waar zijn velden vol tulpen?', 'in Nederland', 'op de maan', 'in de zee', 5]] },
  ],
  /* G1-749 numbered steps (stap 16): k = what you need, q = questions on the steps */
  STAPPEN: [
    { t: 'Was je handen', doel: 'om je handen te wassen', k: ['water', 'zeep', 'een handdoek'], wk: 'een lepel', p: 'hand', z: ['Maak je handen nat.', 'Pak wat zeep.', 'Wrijf je handen goed.', 'Spoel de zeep weg.', 'Droog je handen af.'] },
    { t: 'Zaai tuinkers', doel: 'om tuinkers te zaaien', k: ['een schaal', 'watten', 'zaad', 'water'], wk: 'een hamer', p: 'kom', z: ['Leg watten in een schaal.', 'Maak de watten nat.', 'Strooi het zaad erop.', 'Zet de schaal in het licht.', 'Knip de tuinkers na een week.'] },
    { t: 'Maak een boterham met kaas', doel: 'voor een boterham met kaas', k: ['brood', 'boter', 'kaas', 'een mes'], wk: 'een sok', p: 'brood', z: ['Leg het brood op een bord.', 'Smeer er boter op.', 'Leg er een plak kaas op.', 'Klap het brood dicht.', 'Eet het maar op!'] },
    { t: 'Plant een tulp', doel: 'om een tulp te planten', k: ['een bol', 'een schep', 'water'], wk: 'een kam', p: 'tulp', z: ['Maak een kuil in de grond.', 'Leg de bol in de kuil.', 'Draai de punt omhoog.', 'Doe de kuil weer dicht.', 'Geef de bol water.'] },
    { t: 'Maak een fruitspies', doel: 'voor een fruitspies', k: ['fruit', 'een prikker', 'een mes'], wk: 'een boek', p: 'druiven', z: ['Was het fruit.', 'Snijd het fruit met hulp.', 'Doe het fruit op een prikker.', 'Leg de spies op een bord.', 'Deel de spies uit.'] },
  ],
  /* G1-801 cards with facts: e = eats, w = lives or sleeps, x = something special (stap 16) */
  KAART: {
    egel: { e: 'kevers en rupsen', w: 'onder een berg blad', x: 'Hij heeft stekels.' },
    eekhoorn: { e: 'noten en zaden', w: 'in een nest in de boom', x: 'Hij stopt noten in de grond.' },
    konijn: { e: 'gras en planten', w: 'in een hol in de grond', x: 'Hij stampt als hij bang is.' },
    zeehond: { e: 'vooral vis', w: 'in de zee en op het zand', x: 'Hij duikt diep.' },
    bever: { e: 'de bast van bomen', w: 'in een burcht', x: 'Hij knaagt een boom om.' },
    uil: { e: 'vooral muizen', w: 'vaak in een holle boom', x: 'Hij vliegt heel stil.' },
  },
  /* G1-608: [thing, group, what it does; another member of the group that does not] */
  SOORT: {
    vogel: { m: ['eend', 'zwaan', 'uil', 'kip', 'pauw', 'haan', 'specht'], n: 'een vogel' },
    fruit: { m: ['peer', 'appel', 'banaan', 'pruim', 'druiven', 'aardbei', 'kers', 'braam'], n: 'fruit' },
    gereedschap: { m: ['hamer', 'zaag', 'tang', 'ladder'], n: 'gereedschap' },
    kleren: { m: ['jas', 'broek', 'trui', 'jurk', 'rok', 'sok', 'vest', 'riem'], n: 'kleren' },
    dier: { m: ['hond', 'paard', 'koe', 'slang', 'vis', 'kikker', 'zebra', 'schaap', 'konijn', 'leeuw', 'beer'], n: 'een dier' },
    voertuig: { m: ['bus', 'trein', 'fiets', 'step'], n: 'een voertuig' },
    meubel: { m: ['bed', 'bank', 'stoel', 'kast', 'tafel'], n: 'een meubel' },
    eten: { m: ['kaas', 'brood', 'soep', 'taart', 'ei', 'koek', 'worst', 'pannenkoek'], n: 'eten' },
  },
  // [word, « een … », the group, « die/dat/waarmee … », two wrong ends]
  KENMERK: [
    ['eend', 'Een eend', 'een vogel', 'die goed zwemt', 'die op slot kan', 'waarmee je knipt'], ['uil', 'Een uil', 'een vogel', 'die in de nacht jaagt', 'die blaft', 'waar je op zit'],
    ['haan', 'Een haan', 'een vogel', 'die hard kraait', 'die onder water slaapt', 'waarmee je zaagt'], ['hamer', 'Een hamer', 'gereedschap', 'waarmee je slaat', 'waarmee je zaagt', 'dat vliegt'],
    ['zaag', 'Een zaag', 'gereedschap', 'waarmee je zaagt', 'waarmee je slaat', 'dat zwemt'], ['koe', 'Een koe', 'een dier', 'dat melk geeft', 'dat in een web zit', 'dat eieren legt'],
    ['slang', 'Een slang', 'een dier', 'zonder poten', 'met zes poten', 'met veren'], ['trein', 'Een trein', 'een voertuig', 'dat over het spoor rijdt', 'dat over het water vaart', 'dat vliegt'],
    ['fiets', 'Een fiets', 'een voertuig', 'met twee wielen', 'zonder wielen', 'met veren'], ['bed', 'Een bed', 'een meubel', 'waarin je slaapt', 'waarin je kookt', 'waarmee je schrijft'],
    ['stoel', 'Een stoel', 'een meubel', 'waarop je zit', 'waarin je kleren hangen', 'waaruit je drinkt'], ['banaan', 'Een banaan', 'fruit', 'met een gele schil', 'met een blauwe schil', 'met veren'],
  ],
  /* G1-708: a picture pair and its help words (stap 14-16) */
  PLAAT: [
    { p: ['hond', 'bal'], w: ['de hond', 'de bal', 'pakt'], z: 'De hond pakt de bal.', x: 'De hond pakt een sok.' }, { p: ['kat', 'vis'], w: ['de kat', 'een vis', 'eet'], z: 'De kat eet een vis.', x: 'De kat eet een worst.' },
    { p: ['kikker', 'blad'], w: ['de kikker', 'het blad', 'zit op'], z: 'De kikker zit op het blad.', x: 'De kikker zit in de boom.' }, { p: ['beer', 'stoel'], w: ['de beer', 'de stoel', 'zit op'], z: 'De beer zit op de stoel.', x: 'De beer zit op de bank.' },
    { p: ['muis', 'kaas'], w: ['de muis', 'de kaas', 'ruikt'], z: 'De muis ruikt de kaas.', x: 'De muis ruikt het brood.' }, { p: ['koe', 'gras'], w: ['de koe', 'het gras', 'eet'], z: 'De koe eet het gras.', x: 'De koe eet een peer.' },
    { p: ['uil', 'boek'], w: ['de uil', 'het boek', 'leest'], z: 'De uil leest het boek.', x: 'De uil leest een brief.' }, { p: ['aap', 'peer'], w: ['de aap', 'de peer', 'wil'], z: 'De aap wil de peer.', x: 'De aap wil de taart.' },
    { p: ['leeuw', 'bed'], w: ['de leeuw', 'het bed', 'slaapt in'], z: 'De leeuw slaapt in het bed.', x: 'De leeuw slaapt in het gras.' }, { p: ['eend', 'boot'], w: ['de eend', 'de boot', 'zwemt naast'], z: 'De eend zwemt naast de boot.', x: 'De eend zwemt naast de brug.' },
  ],
  /* G1-741: things to buy; notes */
  LIJST: ['melk', 'brood', 'kaas', 'ham', 'jam', 'soep', 'vis', 'worst', 'taart', 'ei', 'koek', 'peer'],
  BRIEF: [
    { aan: 'mam', van: 'Kim', z: ['Ik ben buiten.', 'Ik speel met Bas.'], q: ['Waar is Kim?', 'buiten', 'op zolder', 'in bed'] },
    { aan: 'pap', van: 'Hassan', z: ['Ik ben bij oma.', 'Om vijf uur kom ik weer.'], q: ['Waar is Hassan?', 'bij oma', 'op school', 'in het zwembad'] },
    { aan: 'opa', van: 'Roos', z: ['De taart was lekker.', 'Dank je wel!'], q: ['Wat was lekker?', 'de taart', 'de soep', 'de vis'] },
    { aan: 'juf', van: 'Tim', z: ['De plant had dorst.', 'Ik gaf hem water.'], q: ['Wat gaf Tim aan de plant?', 'water', 'melk', 'zand'] },
    { aan: 'Noor', van: 'Daan', z: ['Kom je morgen spelen?', 'Neem je bal mee.'], q: ['Wat moet Noor meenemen?', 'haar bal', 'haar pop', 'haar step'] },
  ],
  /* G1-616: something that really happened: eerst, toen, tot slot */
  ECHT: [
    { t: 'Een lekke band', p: 'fiets', z: ['Ik fietste met mama naar oma.', 'Toen was mijn band lek.', 'Mama plakte de band en we reden verder.'], n: ['Ik fietste met een draak naar de maan.'] },
    { t: 'Naar het strand', p: 'schelp', z: ['We gingen met de trein naar het strand.', 'Toen vond ik een heel grote schelp.', 'Nu ligt de schelp naast mijn bed.'], n: ['De schelp ging praten en gaf mij een schat.'] },
    { t: 'Mijn tand', p: 'tand', z: ['Mijn tand zat al een week los.', 'Toen beet ik in een appel.', 'De tand viel zo in mijn hand!'], n: ['Mijn tand vloog door het raam naar de zon.'] },
    { t: 'De kat was weg', p: 'kat', z: ['Onze kat kwam niet eten.', 'Toen zocht ik in het hele huis.', 'Hij sliep in de wasmand!'], n: ['De kat reed weg in een rode auto.'] },
    { t: 'Nat tot op mijn sokken', p: 'paraplu', z: ['Op weg naar school viel er regen.', 'Toen stapte ik in een diepe plas.', 'De juf gaf mij droge sokken.'], n: ['In de plas zat een haai met een hoed.'] },
  ],
  /* G1-618: [opinion, a reason that fits, a sentence that gives no reason] */
  VIND: [
    ['Ik vind voetbal leuk,', 'omdat ik graag ren.', 'omdat soep heet is.'], ['Ik vind de winter mooi,', 'omdat er dan sneeuw ligt.', 'omdat vissen zwemmen.'], ['Ik vind peren lekker,', 'omdat ze zoet zijn.', 'omdat ze vier poten hebben.'],
    ['Ik vind tikkertje leuk,', 'omdat we dan samen rennen.', 'omdat de klas een deur heeft.'], ['Ik vind lezen fijn,', 'omdat het dan stil is.', 'omdat een boek kan vliegen.'], ['Ik vind de hond lief,', 'omdat hij graag wil spelen.', 'omdat het dinsdag is.'],
    ['Ik vind regen niet leuk,', 'omdat ik dan nat word.', 'omdat water nat smaakt.'], ['Ik vind de zee mooi,', 'omdat de golven zo hoog zijn.', 'omdat mijn jas blauw is.'],
  ],
  ONDERWERP: ['het leukste spel op het plein', 'het lekkerste fruit', 'het liefste dier', 'het fijnste seizoen', 'het leukste boek'],
  /* G1-742 and G1-718: sentences to check (stap 10-16) */
  NETJES: ['Kim ziet een vis.', 'De kat slaapt op de stoel.', 'Bas fietst naar school.', 'Ik eet een peer.', 'Roos leest een boek.', 'De bus stopt bij de brug.', 'Mijn jas hangt in de kast.', 'Tim bakt een ei.', 'De hond blaft naar de kat.', 'We gaan met de trein.'],
  /* G1-718: sentences and pairs of sentences for the first lesson on capitals (stap 10: no sch, ng, nk, d at the end) */
  HOOFD: ['Kim ziet een vis.', 'Tim bakt een ei.', 'De bus stopt bij de brug.', 'Sem zit op een kist.', 'Mam pakt haar tas.', 'De trein is er al.', 'De kat slaapt op de mat.', 'Bas is in de klas.', 'Lot plukt een bloem.', 'Pap plakt een ster.', 'Oma kookt soep.', 'De slak eet een plant.', 'De uil zit op een tak.', 'Daan speelt met Kim.', 'De vos sluipt door het bos.', 'Roos leest een boek.', 'Mijn jas is wit.', 'Opa breekt een stok.', 'De krant is van opa.'],
  TWEE: ['Kim ziet een vis. De vis is groot.', 'Bas pakt de bal. Hij trapt hem weg.', 'De bus stopt. Tim stapt in.', 'Mam bakt een ei. Ik eet het op.', 'Daan heeft een jas. De jas is wit.', 'De kat slaapt. De muis eet kaas.', 'Het is laat. De bus is er niet.', 'Sem is ziek. Hij blijft in huis.'],
  /* G1-742 level 3: a dull text and how it can be better */
  BETER: [
    { z: ['Saar gaat naar het bos.', 'Saar ziet een uil.', 'Saar zwaait naar de uil.'], n: 'Saar', r: 'Ze', w: [['een uil', 'een grote uil'], ['een uil', 'een uil in de boom']] },
    { z: ['Rik heeft een hond.', 'Rik gooit een bal.', 'Rik lacht om de hond.'], n: 'Rik', r: 'Hij', w: [['een bal', 'een rode bal'], ['een hond', 'een heel kleine hond']] },
    { z: ['Zara maakt soep.', 'Zara roert in de pan.', 'Zara proeft de soep.'], n: 'Zara', r: 'Ze', w: [['soep', 'soep met prei'], ['de pan', 'de grote pan']] },
    { z: ['Daan bouwt een hut.', 'Daan pakt een kleed.', 'Daan slaapt in de hut.'], n: 'Daan', r: 'Hij', w: [['een hut', 'een hoge hut'], ['een kleed', 'een zacht kleed']] },
    { z: ['Amal gaat naar zee.', 'Amal ziet een krab.', 'Amal zwemt in het water.'], n: 'Amal', r: 'Ze', w: [['een krab', 'een rode krab'], ['het water', 'het koude water']] },
  ],
  /* G1-602: [whole word, first piece, second piece, picture of the whole word or null] */
  SAMEN: [
    ['voetbal', 'voet', 'bal'], ['zaklamp', 'zak', 'lamp'], ['boomhut', 'boom', 'hut'], ['bloempot', 'bloem', 'pot'], ['visnet', 'vis', 'net'], ['handtas', 'hand', 'tas'], ['oorbel', 'oor', 'bel'], ['bedlamp', 'bed', 'lamp'], ['soepkom', 'soep', 'kom'],
    ['kaasmes', 'kaas', 'mes'], ['broodmes', 'brood', 'mes'], ['fietsbel', 'fiets', 'bel'], ['haarspeld', 'haar', null], ['zandbak', 'zand', 'bak'], ['schoolbord', 'school', 'bord'], ['handdoek', 'hand', 'doek'], ['tuinhek', 'tuin', 'hek'], ['huisdeur', 'huis', 'deur'], ['treindeur', 'trein', 'deur'],
  ],
  /* K-664: [the word of the picture, one letter different, another] */
  PAAR: [
    ['maan', 'man', 'maat'], ['boom', 'boon', 'boos'], ['boot', 'bot', 'boos'], ['zak', 'zaak', 'zat'], ['kok', 'kook', 'kop'], ['kip', 'kap', 'kop'], ['pet', 'pit', 'pot'], ['pan', 'pen', 'pak'], ['vis', 'vos', 'vies'], ['bel', 'bal', 'bil'], ['kat', 'kar', 'kap'], ['kam', 'kom', 'kap'], ['sok', 'sik', 'rok'],
    ['roos', 'rook', 'boos'], ['mes', 'mis', 'les'], ['hek', 'haak', 'hok'], ['koe', 'moe', 'doe'], ['boek', 'zoek', 'hoek'], ['net', 'nat', 'niet'], ['zon', 'zoon', 'zin'], ['raam', 'ram', 'raap'], ['kaas', 'kas', 'baas'], ['haan', 'haak', 'maan'], ['bos', 'boos', 'bes'],
  ],
  ZINPAAR: [['ik eet', 'kaas', 'kas', '.'], ['ik doe de', 'pet', 'pit', 'op.'], ['de', 'vis', 'vos', 'zit in de zee.'], ['ik zit in de', 'boot', 'bot', '.'], ['de aap zit in de', 'boom', 'boon', '.'], ['ik lees een', 'boek', 'beek', '.'], ['ik kook soep in de', 'pan', 'pen', '.'], ['ik kam mijn haar met een', 'kam', 'kom', '.'], ['ik loop in het', 'bos', 'bes', '.'], ['de kip zit in het', 'hok', 'hak', '.']],
  /* G1-882: chains, one klank at a time (letters of all sixteen lessons) */
  KETEN: [['kat', 'kar', 'kas', 'tas', 'tak', 'dak'], ['man', 'maan', 'maak', 'zaak', 'zaag', 'laag'], ['pet', 'pit', 'wit', 'wip', 'kip', 'kap'], ['bos', 'bot', 'boot', 'boom', 'boos', 'roos'], ['duim', 'ruim', 'raam', 'raak', 'taak', 'taal'], ['vis', 'vos', 'bos', 'bus', 'mus', 'mug'], ['boek', 'zoek', 'zoen', 'zoon', 'zon', 'zin'], ['boek', 'beuk', 'beek', 'been', 'teen', 'toen']],
  /* G1-699: [picture word, the word that sounds like it] */
  LIJKT: { v: [['buik', 'beuk'], ['boek', 'beuk'], ['buik', 'boek'], ['muis', 'moes'], ['huis', 'hoes'], ['ruik', 'reuk'], ['luik', 'leuk'], ['deuk', 'doek'], ['duik', 'deuk']], m: [['bak', 'pak'], ['das', 'tas'], ['boot', 'poot'], ['bot', 'pot'], ['dak', 'tak'], ['dik', 'tik'], ['duin', 'tuin'], ['baal', 'paal'], ['doen', 'toen'], ['boel', 'poel']] },
  /* G1-967 */
  FLITS: ['de', 'het', 'een', 'en', 'ik', 'is', 'van', 'niet', 'zijn', 'naar', 'met', 'maar', 'ook', 'voor', 'dat', 'wat', 'nog', 'dan', 'hij', 'maar'],
  FLITSZIN: [['Wij gaan naar', 'huis', 'naar'], ['Dit is', 'mijn', 'is'], ['De kat is', 'van', 'van']],
};

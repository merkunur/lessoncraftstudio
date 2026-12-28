/**
 * da-lit-1-leg.js: remser, riddles, reading bingo, poems, cards and the summer party of Danish 1. klasse (Batch da-lit-1,
 * 2026-12-28). »Okker gokker« is the traditional counting-out rhyme as printed at https://lex.dk/tælleremse; every other rhyme,
 * riddle and poem is newly written for these pages. * = a clap (a strong beat).
 */
'use strict';
module.exports = {
  /** G1-002 */
  REMSE: [
    { t: 'Okker gokker', k: 'lex.dk/tælleremse', l: ['*Okker *gokker *gummi*klokker,', '*erle *perle *pif paf *puf,', '*væk med *den be*skidte *luf.'] },
    { t: 'Ane dane', l: ['*Ane *dane *dippe*dut,', '*en skal *ud, og *så er det *slut.', '*Ud gik *du, *hop!'] },
    { t: 'Snip snap', l: ['*Snip *snap *snegle*hus,', '*bjørn og *ræv og *lille *mus,', '*du er *fri.'] },
    { t: 'Tikke takke', l: ['*Tikke *takke *tomme*tot,', '*hvem skal *ud? Det *ved jeg *godt.'] },
    { t: 'Rulle trille', l: ['*Rulle *trille *sten og *sand,', '*hop i *vandet, *op på *land,', '*ud går *du.'] },
    { t: 'Hane høne', l: ['*Hane, *høne, *and og *gås,', '*hvem kan *åbne *lågens *lås?', '*Du kan *gå.'] },
  ],

  /** G1-003: v = answer, r = read by the child, k = told by the teacher, w = wrong pictures */
  GAADE: [
    { v: 'nøgle', r: 'Den er lille. Den kan låse en dør op.', k: 'Jeg er lille, men uden mig er døren låst. Jeg bor tit i en lomme.', w: ['blyant', 'kam', 'bold'] },
    { v: 'cykel', r: 'Den har to hjul. Du skal træde, så kører den.', k: 'Jeg har to hjul og en sadel. Jeg kører kun, når du træder i pedalerne.', w: ['tog', 'bil', 'hest'] },
    { v: 'pindsvin', r: 'Det er et lille dyr. Det stikker, når du rører ved det.', k: 'Jeg har pigge på ryggen. Bliver jeg bange, ruller jeg mig sammen.', w: ['kat', 'snegl', 'egern'] },
    { v: 'måne', r: 'Den lyser om natten. Den kan være rund eller smal.', k: 'Nogle gange er jeg rund, og andre gange er jeg smal. Du ser mig bedst om natten.', w: ['sol', 'lampe', 'bold'] },
    { v: 'ske', r: 'Du har den i hånden. Den er god, når du spiser suppe.', k: 'Jeg kommer ind i din mund mange gange, men du spiser mig ikke. Jeg bærer suppe til dig.', w: ['kam', 'blyant', 'kniv'] },
    { v: 'snemand', r: 'Børn laver ham om vinteren. Når det er varmt, smelter han.', k: 'Jeg har en gulerod, men jeg spiser den ikke. Når det bliver forår, er jeg væk.', w: ['bjørn', 'ugle', 'ræv'] },
    { v: 'skib', r: 'Det er stort. Det kan sejle på havet.', k: 'Jeg er stor og tung, men jeg flyder. Jeg sejler med mange mennesker over havet.', w: ['bus', 'hval', 'fly'] },
    { v: 'bi', r: 'Den flyver fra blomst til blomst. Den laver honning.', k: 'Jeg summer fra blomst til blomst. Derhjemme laver vi honning.', w: ['myre', 'due', 'mus'] },
    { v: 'bog', r: 'Den har blade, men den er ikke et træ. Du kan læse i den.', k: 'Jeg har blade, men jeg er ikke et træ. Jeg kan fortælle dig en hel historie.', w: ['blomst', 'krage', 'kasse'] },
    { v: 'hane', r: 'Den har en rød kam. Den synger, når det er morgen.', k: 'Jeg har en rød kam, men jeg kan ikke rede hår med den. Jeg vækker alle på gården om morgenen.', w: ['and', 'gris', 'kat'] },
    { v: 'ur', r: 'Det går hele dagen, men det har ikke ben.', k: 'Jeg har visere, men ingen fingre. Jeg går hele dagen, men jeg kommer ingen steder.', w: ['hund', 'lampe', 'bil'] },
    { v: 'sol', r: 'Den er gul og varm. Du ser den om dagen.', k: 'Jeg varmer dig, men jeg er ikke en ovn. Når jeg går ned, bliver det mørkt.', w: ['måne', 'lampe', 'stjerne'] },
    { v: 'får', r: 'Det spiser græs. Det har tyk uld.', k: 'Jeg går på marken i en tyk, varm pels. Du kan strikke en trøje af min uld.', w: ['gris', 'hest', 'ko'] },
    { v: 'is', r: 'Den er kold og sød. Du kan spise den i en vaffel.', k: 'Jeg er kold og sød. Når solen skinner, skal du skynde dig at spise mig.', w: ['kage', 'æble', 'suppe'] },
    { v: 'edderkop', r: 'Den har otte ben. Den laver et net.', k: 'Jeg har otte ben. Jeg spinder et fint net, og så sidder jeg og venter.', w: ['myre', 'frø', 'bi'] },
  ],
  /** answers with one letter in each box */
  SVAR: ['sol', 'bi', 'hane', 'ske', 'måne', 'får', 'ur', 'is'],

  /** G1-004: [what, picture or sign]; sign:… = drawn on the page */
  BINGO: [['under dynen', 'seng'], ['for en bamse', 'bamse'], ['på biblioteket', 'bog'], ['sammen med en voksen', 'sign:voksen'], ['en tegneserie', 'sign:serie'], ['en lydbog', 'sign:lydbog'], ['på et andet sprog', 'sign:sprog'], ['udenfor', 'træ'], ['for en ven', 'sign:ven'], ['med sjov stemme', 'sign:grin'], ['med lommelygte', 'camping/flashlight'], ['om et dyr', 'egern'], ['et digt eller en remse', 'sign:node'], ['en opskrift', 'skål'], ['mens du hvisker', 'body parts/mouth'], ['på gulvet', 'tæppe'], ['i bus eller bil', 'bus'], ['om rummet', 'raket'], ['i sofaen', 'sofa'], ['under bordet', 'bord']],

  /** G1-692: l = the lines, goer = one movement for each line, k = pictures of the poem */
  DIGT: [
    { t: 'Den lille sky', l: ['En lille sky kom sejlende,', 'den ville ned til mig.', 'Den gav mig regn på næsens tip', 'og sagde: »Tak til dig!«'], goer: 'lad hånden sejle som en sky · træk skyen ned · rør ved næsen · vink', k: ['sky', 'næse'] },
    { t: 'Min kat', l: ['Min kat kan ligge på en stol,', 'den varmer sig i morgensol.', 'Men hører den en lille mus,', 'så løber den omkring mit hus.'], goer: 'sid stille · stræk armene · hold hånden bag øret · løb på stedet', k: ['kat', 'stol', 'mus'] },
    { t: 'Toget', l: ['Et tog kom kørende forbi,', 'der sad en elefant deri.', 'Den vinkede med begge ører', 'og spurgte: »Ved du, hvor vi kører?«'], goer: 'kør med armene som et tog · lav en snabel med armen · vink med hænderne ved ørerne · slå ud med armene', k: ['tog', 'elefant'] },
    { t: 'Nat i haven', l: ['Et pindsvin går i haven rundt,', 'det leder efter noget sundt.', 'En ugle siger: »Uhu, hej!«', 'og månen lyser på dets vej.'], goer: 'gå små skridt · se dig om · lav store øjne med hænderne · lav en rund måne med armene', k: ['pindsvin', 'ugle', 'måne'] },
    { t: 'Min bold', l: ['Min bold er rød, min bold er rund,', 'den hviler kun en lille stund.', 'Jeg kaster den mod sol og sky', 'og griber den igen på ny.'], goer: 'vis en rund bold · læg kinden på hænderne · kast op i luften · grib', k: ['bold', 'sol', 'sky'] },
  ],

  /** G1-006: [greeting, picture, situation, wrong greetings for the picture and the situation] */
  HILSEN: [
    ['Tillykke med fødselsdagen!', 'kage', 'Din ven har fødselsdag.', ['God bedring!', 'God tur!']], ['God bedring!', 'plaster', 'Din ven er syg.', ['God jul!', 'Tillykke med fødselsdagen!']], ['Tak for hjælpen!', 'hånd', 'Din nabo har hjulpet dig.', ['God sommerferie!', 'God jul!']],
    ['God sommerferie!', 'sol', 'I morgen begynder sommerferien.', ['God jul!', 'God bedring!']], ['God tur!', 'telt', 'Din ven skal på tur.', ['God bedring!', 'God jul!']], ['God jul!', 'julehjerte', 'I morgen er det jul.', ['God sommerferie!', 'God bedring!']],
  ],
  /** a second line for the card, by greeting */
  LINJE: { 'Tillykke med fødselsdagen!': 'Jeg håber, du får en god dag.', 'God bedring!': 'Jeg glæder mig til at lege med dig igen.', 'Tak for hjælpen!': 'Det var sødt af dig.', 'God sommerferie!': 'Vi ses, når skolen begynder igen.', 'God tur!': 'Husk at sende mig et billede.', 'God jul!': 'Jeg håber, der kommer sne.' },

  /** G1-007: the programme of the evening */
  PROGRAM: [
    [['kl. 17', 'Velkommen'], ['kl. 17.10', 'Sang'], ['kl. 17.20', 'Digt'], ['kl. 17.30', 'Leg'], ['kl. 18', 'Saft og boller']], [['kl. 17', 'Velkommen'], ['kl. 17.10', 'Leg'], ['kl. 17.30', 'Saft og boller'], ['kl. 18', 'Digt'], ['kl. 18.10', 'Sang']],
    [['kl. 17', 'Velkommen'], ['kl. 17.10', 'Digt'], ['kl. 17.20', 'Leg'], ['kl. 18', 'Sang'], ['kl. 18.10', 'Saft og boller']], [['kl. 17', 'Velkommen'], ['kl. 17.10', 'Sang'], ['kl. 17.20', 'Saft og boller'], ['kl. 18', 'Leg'], ['kl. 18.30', 'Digt']],
    [['kl. 17', 'Velkommen'], ['kl. 17.10', 'Digt'], ['kl. 17.20', 'Sang'], ['kl. 17.30', 'Saft og boller'], ['kl. 18', 'Leg']],
  ],
  /** [part, what it does, what it needs] */
  JOB: [['vært', 'siger velkommen', 'en liste med navne'], ['oplæser', 'læser et digt', 'digtet'], ['sanger', 'synger', 'teksten til sangen'], ['legeleder', 'viser legen', 'en bold'], ['hjælper', 'hælder saft op', 'saft og kopper']],
  /** four acts in order and three clues that settle it */
  PUSLE: [
    { n: ['sang', 'digt', 'skuespil', 'leg'], v: ['Først synger vi.', 'Digtet kommer lige efter sangen.', 'Legen er til sidst.'] }, { n: ['leg', 'sang', 'digt', 'skuespil'], v: ['Festen begynder med en leg.', 'Sangen er nummer to.', 'Skuespillet kommer lige efter digtet.'] },
    { n: ['digt', 'skuespil', 'sang', 'leg'], v: ['Digtet er først.', 'Legen er til sidst.', 'Sangen kommer lige efter skuespillet.'] }, { n: ['skuespil', 'leg', 'digt', 'sang'], v: ['Til sidst synger vi.', 'Skuespillet er først.', 'Legen kommer lige efter skuespillet.'] },
    { n: ['sang', 'leg', 'skuespil', 'digt'], v: ['Først synger vi.', 'Digtet er nummer fire.', 'Skuespillet kommer lige efter legen.'] },
  ],
};

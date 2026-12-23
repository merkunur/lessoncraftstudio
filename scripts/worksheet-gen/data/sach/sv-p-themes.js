/**
 * sv-p-themes.js: the bank of the Swedish förskola theme year (batch sv-p-pages, 2026-12-22). A thing is { w, p }: the word
 * as it stands in a sentence, and its picture ("p:" and "s:" = drawings of _sv-p-themes-art.js, else a library picture).
 * The part "ny" holds EVERY word of the 19 new types K-141 to K-159: another language gives the same keys in its own words
 * to native/_sv-p-themes-modes-b.js (make(bank, kit)) and has its pages, without a change in a type file.
 */
'use strict';
const lbl = { adult: 'Till den vuxna', how: 'Så gör ni', read: 'Läs högt', key: 'Så kan det bli', talk: 'Prata om det', think: 'Tänk på' };
module.exports = {
  lbl,
  dag: [
    { p: 's:samling', w: 'samling', har: 'samling' }, { p: 'sc:sandlada', w: 'ute på gården', har: 'varit ute på gården' }, { p: 'sc:tvatta', w: 'tvätta händerna', har: 'tvättat händerna' }, { p: 's:lunch', w: 'lunch', har: 'ätit lunch' },
    { p: 's:vilar', w: 'vila', har: 'vilat' }, { p: 's:mellanmal', w: 'mellanmål', har: 'ätit mellanmål' }, { p: 's:hamtning', w: 'hämtning', har: 'blivit hämtade' },
  ],
  plats: [
    { p: 'clothing/jacket', w: 'jackan', till: 'p:krok', dar: 'kroken' }, { p: 'clothing/rain_boots', w: 'stövlarna', till: 'p:skohylla', dar: 'skohyllan' }, { p: 'classroom/book', w: 'boken', till: 'p:bokhylla', dar: 'bokhyllan' },
    { p: 'toys/blocks', w: 'klossarna', till: 'p:klosslada', dar: 'klosslådan' }, { p: 'classroom/crayon', w: 'kritan', till: 'p:kritburk', dar: 'kritburken' },
  ],
  hyllor: [
    { w: 'frukt', sag: 'På en hylla ligger frukt.', ratt: [{ w: 'äpplet', p: 'At the Supermarket/apple' }, { w: 'päronet', p: 'fruits/pear' }, { w: 'bananen', p: 'At the Supermarket/banana' }], fel: { w: 'strumpan', p: 'accessories/sock' } },
    { w: 'kläder', sag: 'På en hylla ligger kläder.', ratt: [{ w: 'jackan', p: 'clothing/jacket' }, { w: 'byxorna', p: 'clothing/pants' }, { w: 'halsduken', p: 'accessories/scarf' }], fel: { w: 'moroten', p: 'vegetables/carrot' } },
    { w: 'instrument', sag: 'På en hylla ligger instrument.', ratt: [{ w: 'trumman', p: 'music/drum' }, { w: 'gitarren', p: 'music/guitar' }, { w: 'xylofonen', p: 'music/xylophone' }], fel: { w: 'stövlarna', p: 'clothing/snow_boots' } },
    { w: 'saker att rita och pyssla med', sag: 'På en hylla ligger saker att rita och pyssla med.', ratt: [{ w: 'saxen', p: 'classroom/scissors' }, { w: 'limmet', p: 'classroom/glue' }, { w: 'kritan', p: 'classroom/crayon' }], fel: { w: 'vanten', p: 'clothing/mitten' } },
    { w: 'leksaker', sag: 'På en hylla ligger leksaker.', ratt: [{ w: 'nallen', p: 'toys/teddy_bear' }, { w: 'bollen', p: 'toys/ball' }, { w: 'tåget', p: 'toys/train' }], fel: { w: 'potatisen', p: 'At the Supermarket/potato' } },
    { w: 'köksleksaker', sag: 'På en hylla ligger saker till lekköket.', ratt: [{ w: 'grytan', p: 'kitchen tools/pot' }, { w: 'skeden', p: 'kitchen tools/spoon' }, { w: 'muggen', p: 'kitchen tools/mug' }], fel: { w: 'bilen', p: 'toys/car' } },
  ],
  kompis: [
    { hander: 'Båda drar i samma bil.', no: { p: 's:drarbil', w: 'båda drar i bilen' }, ok: { p: 's:delarbil', w: 'de leker med bilen tillsammans' } },
    { hander: 'Den ena tar nallen, och den andra vill också vara med.', no: { p: 's:tarnalle', w: 'den ena håller nallen för sig själv' }, ok: { p: 's:turnalle', w: 'de leker med nallen tillsammans' } },
    { hander: 'Den ena tar hinken, och den andra blir utan.', no: { p: 's:hinktar', w: 'den ena drar undan hinken' }, ok: { p: 's:hinkdela', w: 'de fyller hinken tillsammans' } },
    { hander: 'Den ena river tornet som den andra har byggt.', no: { p: 'sc:river', w: 'den ena river tornet' }, ok: { p: 'sc:bygger', w: 'de bygger tillsammans' } },
    { hander: 'Båda vill ha gungan på samma gång.', no: { p: 'sc:b1', w: 'båda drar i gungan' }, ok: { p: 'sc:b6', w: 'de turas om med gungan' } },
    { hander: 'Den ena tar alla kritor.', no: { p: 'sc:tarallt', w: 'den ena har alla kritor' }, ok: { p: 'sc:delar', w: 'de delar på kritorna' } },
  ],
  /* one whole thing in every picture: a picture with a cut half beside it (beetroot, plum, cabbage) counts as two */
  skord: [
    { w: 'äpple', fler: 'äpplen', p: 'At the Supermarket/apple' }, { w: 'morot', fler: 'morötter', p: 'vegetables/carrot' }, { w: 'potatis', fler: 'potatisar', p: 'At the Supermarket/potato' },
    { w: 'pumpa', fler: 'pumpor', p: 'vegetables/pumpkin' }, { w: 'päron', fler: 'päron', p: 'fruits/pear' }, { w: 'lök', fler: 'lökar', p: 'vegetables/onion' },
  ],
  mos: [
    { p: 'p:m_skolj', w: 'skölj äpplena', sag: 'Vi sköljer äpplena i vatten.' }, { p: 'p:m_skar', w: 'skär äpplena i bitar', sag: 'Vi skär dem i bitar tillsammans med en vuxen.' },
    { p: 'p:m_koka', w: 'koka bitarna (en vuxen)', sag: 'En vuxen kokar bitarna mjuka.' }, { p: 'p:m_mosa', w: 'mosa', sag: 'Vi mosar dem till mos.' },
  ],
  bingo: {
    host: [{ w: 'svamp', p: 'su/karljohan', alltid: true }, { w: 'kotte', p: 'camping/pinecone' }, { w: 'ekollon', p: 'miscellaneous/acorn' }, { w: 'lönnlöv', p: 'miscellaneous/leaf' }, { w: 'mossa', p: 'su/mossa' }, { w: 'sten', p: 'obj:stenar' }, { w: 'barrkvist', p: 'su/tallkvist' }, { w: 'pinne', p: 'obj:pinne' }, { w: 'myrstack', p: 'su/myrstack' }, { w: 'björklöv', p: 'su/bjorklov' }],
    var: [{ w: 'blåsippa', p: 'su/blasippa', alltid: true }, { w: 'tussilago', p: 'su/tussilago' }, { w: 'vitsippa', p: 'su/vitsippa' }, { w: 'lövknopp', p: 'p:lovknopp' }, { w: 'myra', p: 'insects and bugs/ant' }, { w: 'fågelholk', p: 'su/talgoxe-holk' }, { w: 'krokus', p: 'su/krokus' }, { w: 'daggmask', p: 'su/daggmask' }, { w: 'snödroppe', p: 'su/schneegloeckchen' }, { w: 'nyckelpiga', p: 'forest creatures/ladybug' }],
  },
  sanger: [
    { t: 'Björnen sover', l: 'svenska', p: 's:bj1' }, { t: 'Piiri pieni pyörii', l: 'finska', p: 's:ringdans' }, { t: 'Frère Jacques', l: 'franska', p: 'christmas/bell' }, { t: 'Twinkle, Twinkle, Little Star', l: 'engelska', p: 'christmas/star' },
    { t: 'Alle meine Entchen', l: 'tyska', p: 'animals/duck' }, { t: 'Panie Janie', l: 'polska', p: 'christmas/bell' }, { t: 'Blinka lilla stjärna', l: 'svenska', p: 'christmas/star' }, { t: 'Un elefante se balanceaba', l: 'spanska', p: 'animals/elephant' }, { t: 'Jaakko kulta', l: 'finska', p: 'christmas/bell' },
  ],
  rorelser: [{ p: 's:klappar', w: 'klappade', fraga: 'Klappade du?' }, { p: 's:stampar', w: 'stampade', fraga: 'Stampade du?' }, { p: 's:snurrar', w: 'snurrade', fraga: 'Snurrade du?' }, { p: 's:gungar', w: 'höll en kompis i handen', fraga: 'Höll du en kompis i handen?' }],
  reflex: {
    ja: [{ w: 'reflexväst', p: 'obj:reflexvast' }, { w: 'reflex', p: 'su/refleks' }, { w: 'reflexband', p: 'p:reflexband' }],
    nej: [{ w: 'mörkblå jacka', p: 'clothing/jacket' }, { w: 'solglasögon', p: 'accessories/sunglasses' }, { w: 'strumpa', p: 'accessories/sock' }, { w: 'gröna byxor', p: 'clothing/pants' }, { w: 'halsduk', p: 'accessories/scarf' }, { w: 'hatt', p: 'clothing/hat' }],
  },
  rad: [
    { fraga: 'Vart ska vi gå på utflykt?', slut: 'Dit går vi!', val: [{ w: 'skogen', p: 's:skogen' }, { w: 'lekparken', p: 's:parken' }, { w: 'biblioteket', p: 's:bibliotek' }] },
    { fraga: 'Vilken frukt ska vi äta?', slut: 'Det äter vi!', val: [{ w: 'äpple', p: 'At the Supermarket/apple' }, { w: 'banan', p: 'At the Supermarket/banana' }, { w: 'päron', p: 'fruits/pear' }] },
    { fraga: 'Vad ska vi göra på samlingen?', val: [{ w: 'sjunga', p: 's:sjunger' }, { w: 'dansa', p: 'sc:dansar' }, { w: 'läsa saga', p: 'sc:saga' }] },
    { fraga: 'Vad ska vi leka ute?', val: [{ w: 'gräva i sandlådan', p: 'sc:sandlada' }, { w: 'spela fotboll', p: 'sc:fotboll' }, { w: 'hoppa hopprep', p: 'sc:mRep' }] },
    { fraga: 'Vad ska vi göra inne?', val: [{ w: 'bygga med klossar', p: 'sc:bygger' }, { w: 'bygga en koja', p: 's:kojan' }, { w: 'måla', p: 's:malar' }] },
  ],
  igen: {
    torn: { w: 'tornet', steg: [{ p: 's:t1', w: 'barnet bygger ett högt torn', sag: 'Barnet bygger ett högt, smalt torn.' }, { p: 's:t2', w: 'tornet faller', sag: 'Åh nej, tornet faller!' }, { p: 's:t3', w: 'barnet tänker ut ett nytt sätt', sag: 'Barnet tänker: Jag provar ett nytt sätt.' }, { p: 's:t4', w: 'tornet står', sag: 'Barnet provar en gång till, och nu står tornet.' }] },
    stock: { w: 'stocken', steg: [{ p: 's:l1', w: 'barnet vinglar på stocken', sag: 'Barnet vill balansera på stocken och vinglar.' }, { p: 's:l2', w: 'barnet ramlar av', sag: 'Hoppsan, barnet ramlar av.' }, { p: 's:l3', w: 'en kompis håller handen', sag: 'En kompis håller handen, och de provar tillsammans.' }, { p: 's:l4', w: 'barnet går hela vägen själv', sag: 'Barnet provar en gång till och går hela vägen själv.' }] },
    frames: [['s:t2', 's:t3'], ['s:l2', 's:l3'], ['s:l1', 's:l3'], ['s:t2', 's:t4'], ['s:l2', 's:l4']],
  },
  bak: {
    pepparkaka: { w: 'pepparkakor', 'nivå': [[0, 1, 3], [0, 1, 2, 3], [0, 1, 2, 3, 4]], prata: 'Hur luktar kryddorna? Vilken form tycker du om?', tank: 'En vuxen sköter ugnen och den varma plåten. Fråga om allergier och tvätta händerna först.', steg: [{ p: 's:p1', w: 'kavla degen', sag: 'Vi kavlar degen platt.' }, { p: 's:p2', w: 'ta ut kakor med form', sag: 'Vi tar ut kakor med en form.' }, { p: 's:p3', w: 'lägg kakorna på plåten', sag: 'Vi lägger kakorna på plåten.' }, { p: 's:p4', w: 'grädda i ugnen (en vuxen)', sag: 'En vuxen sätter in plåten i ugnen.' }, { p: 's:p5', w: 'dekorera de kalla kakorna', sag: 'Kakorna har svalnat, och vi dekorerar dem.' }] },
    semla: { w: 'semla', 'nivå': [[0, 3, 4], [0, 1, 3, 4], [0, 1, 2, 3, 4]], prata: 'Vad vill du ha i din semla?', tank: 'I en vanlig semla är det mandelmassa. Välj en fyllning som alla i gruppen tål, och välj en grädde som alla kan äta.', steg: [{ p: 'p:s1', w: 'bullen är hel', sag: 'Här är en hel bulle.' }, { p: 'p:s2', w: 'skär av locket', sag: 'Vi skär av ett lock.' }, { p: 'p:s3', w: 'lägg i fyllning', sag: 'Vi lägger i fyllning.' }, { p: 'p:s4', w: 'lägg på grädde', sag: 'Vi lägger på grädde.' }, { p: 'p:s5', w: 'lägg på locket', sag: 'Sist kommer locket på.' }] },
  },
  spar: [
    { id: 'hare', w: 'haren', p: 'p:hare', hur: 'två stora och två små avtryck', sag: 'Två stora och två små märken: någon har skuttat.' }, { id: 'rav', w: 'räven', p: 'animals/fox', hur: 'små tassar i en rad', sag: 'Små tassar efter varandra: någon har smugit.' },
    { id: 'skata', w: 'skatan', p: 'birds 2/magpie', hur: 'tre tår framåt och en bakåt', sag: 'Tre tår framåt och en bakåt: någon har hoppat på två ben.' }, { id: 'alg', w: 'älgen', p: 'animals/moose', hur: 'stora klövar', sag: 'Stora klövar, delade i två: någon tung har gått här.' }, { id: 'stovel', w: 'stövlarna', p: 'clothing/rain_boots', hur: 'sulor med ränder', sag: 'Sulor med ränder: vem kan det vara?' },
  ],
  hallen: {
    klader: [{ w: 'strumpor', best: 'strumporna', Best: 'Strumporna', p: 'accessories/sock' }, { w: 'overall', best: 'overallen', Best: 'Overallen', p: 'p:overall' }, { w: 'stövlar', best: 'stövlarna', Best: 'Stövlarna', p: 'clothing/snow_boots' }, { w: 'vantar', best: 'vantarna', Best: 'Vantarna', p: 'winter/mittens' }, { w: 'tröja', best: 'tröjan', Best: 'Tröjan', p: 'p:troja' }, { w: 'jacka', best: 'jackan', Best: 'Jackan', p: 'clothing/jacket' }, { w: 'byxor', best: 'byxorna', Best: 'Byxorna', p: 'clothing/pants' }],
    /* [what goes on first, what goes on after]: only pairs that cannot be the other way round */
    par: [[0, 2], [1, 3], [4, 1], [6, 2], [4, 5]],
  },
  karl: {
    mugg: { w: 'muggen', best: 'muggen', Best: 'Muggen', cm: 10, p: 'kitchen tools/mug' }, glas: { w: 'glaset', best: 'glaset', Best: 'Glaset', cm: 12, p: 'kitchen tools/glass' }, sked: { w: 'skeden', best: 'skeden', Best: 'Skeden', cm: 8, p: 'p:matsked' }, mjolk: { w: 'mjölkpaketet', best: 'mjölkpaketet', Best: 'Mjölkpaketet', cm: 20, p: 'p:mjolk' },
    kanna: { w: 'kannan', best: 'kannan', Best: 'Kannan', cm: 24, p: 'kitchen tools/jug' }, gryta: { w: 'grytan', best: 'grytan', Best: 'Grytan', cm: 26, p: 'kitchen tools/pot' }, hink: { w: 'hinken', best: 'hinken', Best: 'Hinken', cm: 32, p: 'p:hink' }, badkar: { w: 'badkaret', best: 'badkaret', Best: 'Badkaret', cm: 60, p: 'around the house/bathtub' },
  },
  instrument: {
    later: [{ w: 'knappar', p: 'p:knappar' }, { w: 'små stenar', p: 'p:smasten' }, { w: 'riskorn', p: 'p:ris' }], tysta: [{ w: 'bomull', p: 'p:bomull' }, { w: 'en fjäder', p: 'easter/feather' }, { w: 'en tygbit', p: 'p:tygbit' }],
    bygg: [{ av: ['p:burktom', 'p:ris'], avw: 'burk och ris', p: 'p:skallra', w: 'skallran', sag: 'En burk och ris. Vad blir det?' }, { av: ['p:lada', 'p:gummiband'], avw: 'låda och gummiband', p: 'p:gummilada', w: 'gummibandsgitarren', sag: 'En låda och gummiband. Vad blir det?' }, { av: ['p:burktom', 'p:ballongskinn'], avw: 'burk och ballong', p: 'p:burktrumma', w: 'trumman', sag: 'En burk och en ballong som en vuxen klipper upp. Vad blir det?' }, { av: ['p:pinnar2', 'tools/paint_brush'], avw: 'pinnar och pensel', p: 'p:klangpinnar', w: 'klangpinnarna', sag: 'Två pinnar och en pensel med färg. Vad blir det?' }],
  },
  skrap: [{ w: 'papper', fler: 'papper', p: 'p:papper' }, { w: 'burk', fler: 'burkar', p: 'p:platburk' }, { w: 'plastpåse', fler: 'plastpåsar', p: 'p:plastpase' }],
  skylt: [{ lada: 'p:klosslada', w: 'klossarna', p: 'toys/blocks' }, { lada: 'p:bokhylla', w: 'böckerna', p: 'classroom/book' }, { lada: 'p:skohylla', w: 'stövlarna', p: 'p:stovelpar' }, { lada: 'p:kritburk', w: 'kritorna', p: 'p:kritor' }, { lada: 'p:billada', w: 'bilarna', p: 'toys/car' }, { lada: 'p:bollkorg', w: 'bollarna', p: 'toys/ball' }],
  odling: [{ p: 'p:o1', w: 'så fröna', sag: 'Vi sår fröna i jorden.' }, { p: 'p:o2', w: 'vattna', sag: 'Vi vattnar jorden.' }, { p: 'p:o3', w: 'små blad kommer upp', sag: 'Små blad kommer upp.' }, { p: 'p:o4', w: 'skörda rädisorna', sag: 'Rädisorna är stora. Vi skördar!' }],
  fjaril: [{ p: 'p:agg', w: 'ägg', sag: 'Äggen sitter på ett blad.' }, { p: 'p:larv', w: 'larv', sag: 'Larven äter och växer.' }, { p: 'p:puppa', w: 'puppa', sag: 'Larven blir en puppa och hänger stilla.' }, { p: 'p:fjaril', w: 'fjäril', sag: 'Ut kommer en fjäril.' }],
  groda: {
    ja: [{ w: 'kaveldun', p: 'p:kaveldun', sag: 'Bland kaveldunen kan grodan gömma sig.' }, { w: 'näckros', p: 'p:nackros', sag: 'Näckrosen växer i vattnet.' }, { w: 'fluga', p: 'p:fluga', sag: 'Flugan är mat för grodan.' }, { w: 'stenar', p: 'p:smasten', sag: 'Mellan stenarna är det svalt och fuktigt.' }],
    nej: [{ w: 'bil', p: 'toys/car' }, { w: 'kudde', p: 'around the house/pillow' }, { w: 'glass', p: 'desserts and sweets/ice_cream' }, { w: 'strumpa', p: 'accessories/sock' }, { w: 'gitarr', p: 'music/guitar' }, { w: 'krita', p: 'classroom/crayon' }],
  },
  brand: {
    ja: [{ w: 'brandbil', p: 'su/brannbil', fraga: 'Vad finns i brandbilen?' }, { w: 'brandslang', p: 'su/brannslange', fraga: 'Vad gör brandkåren med slangen?' }, { w: 'stege', p: 'tools/ladder', fraga: 'Vad gör de med stegen?' }, { w: 'brandstövlar', p: 'su/brannstovler', fraga: 'Varför har de så stora stövlar?' }, { w: 'brandsläckare', p: 'around the house/fire_extinguisher', fraga: 'När behövs en brandsläckare?' }],
    nej: [{ w: 'glass', p: 'desserts and sweets/ice_cream' }, { w: 'gitarr', p: 'music/guitar' }, { w: 'tulpan', p: 'spring/tulip' }, { w: 'krita', p: 'classroom/crayon' }, { w: 'banan', p: 'At the Supermarket/banana' }, { w: 'pussel', p: 'activities/puzzle' }],
    ide: ['tools/ladder', 'su/brannslange', 'su/brandman-norden', 'su/brannstovler'],
  },
  sol: [
    { w: 'stenen', fraga: 'En sten i solen och en sten i skuggan: vilken blir varm?', ok: { p: 's:stensol', w: 'stenen i solen' }, no: { p: 's:stenskugga', w: 'stenen i skuggan' } },
    { w: 'bänken', fraga: 'En bänk i solen och en bänk i skuggan: vilken blir varm?', ok: { p: 's:banksol', w: 'bänken i solen' }, no: { p: 's:bankskugga', w: 'bänken i skuggan' } },
    { w: 'sanden', fraga: 'Sand i solen och sand i skuggan: var blir sanden varm?', ok: { p: 's:sandsol', w: 'sanden i solen' }, no: { p: 's:sandskugga', w: 'sanden i skuggan' } },
  ],

  /* ================================================================ the 19 new types */
  ny: {
    lbl, og: 'och', cut1: 'En vuxen klipper ut bilderna åt de yngsta. Barnet klistrar in dem i ordning, det första överst.', cut2: 'Klipp först längs den långa streckade linjen och sedan mellan bilderna. Barnet klistrar in dem i ordning, det första överst.', efter: (s) => 'Berätta när bilderna är klistrade: ”' + s.join(' ') + '” ', kort: (l) => 'Här är bilderna: ' + l + '.',
    lista: (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' och ' + a[a.length - 1]),
    pant: {
      flera: { 'en läskburk': { 2: 'två läskburkar', 3: 'tre läskburkar' }, 'en plastflaska': { 2: 'två plastflaskor', 3: 'tre plastflaskor' } },
      t: 'Pantas eller inte?', ja: [{ w: 'en läskburk', p: 'p:burk1' }, { w: 'en läskburk', p: 'p:burk2' }, { w: 'en läskburk', p: 'p:burk3' }, { w: 'en plastflaska', p: 'p:pet1' }, { w: 'en plastflaska', p: 'p:pet2' }, { w: 'en plastflaska', p: 'p:pet3' }],
      /* every picture by the same hand: a thicker line would give the answer away */
      nej: [[{ w: 'en banan', p: 'p:banan' }, { w: 'en bok', p: 'p:bok' }, { w: 'ett äpple', p: 'p:apple' }, { w: 'en boll', p: 'p:boll' }], [{ w: 'en strumpa', p: 'p:strumpa' }, { w: 'en banan', p: 'p:banan' }, { w: 'en krita', p: 'p:krita' }, { w: 'en bok', p: 'p:bok' }, { w: 'ett äpple', p: 'p:apple' }, { w: 'en bil', p: 'p:bil' }], [{ w: 'ett mjölkpaket', p: 'p:mjolk' }, { w: 'en syltburk av glas', p: 'p:syltburk' }, { w: 'en bok', p: 'p:bok' }, { w: 'en banan', p: 'p:banan' }]],
      how: (n) => `Barnet ringar in de ${n} saker som ska till pantautomaten. Ta fram rena burkar och flaskor och leta efter pantmärket tillsammans.`, read: (n) => [`Vad kan vi panta? Ringa in ${n} saker.`, 'Leta efter pantmärket.'], talk: 'Vad händer med burken sedan?', think: 'Burkar och plastflaskor med svenskt pantmärke kan pantas. Märket på bladet är ett ritat exempel. Mjölkpaket och syltburkar pantas inte: de sorteras som förpackningar.', tal: { 2: 'två', 3: 'tre' },
    },
    ratt: {
      t: 'Det här har alla barn rätt till', S: [{ w: 'att leka', p: 'sc:gras' }, { w: 'att vila', p: 's:vilar' }, { w: 'att bli lyssnad på', p: 'sc:berattar' }, { w: 'att få hjälp när man är sjuk', p: 'sc:hemmasjuk' }, { w: 'att lära sig saker', p: 's:forskola' }, { w: 'att vara trygg', p: 'sc:saga' }],
      how: 'Titta på en bild i taget. Barnet färglägger hjärtat vid en bild som det vill prata om. Alla svar är rätta.', how2: 'Titta på en bild i taget. Barnet färglägger hjärtat vid det som det tycker är viktigast. Det får gärna vara flera. Alla svar är rätta.', how3: 'Titta på bilderna överst och välj en. Barnet ritar något som alla barn har rätt till.', read: (l, lv) => ['Alla barn har rätt till det här: ' + l + '.', 'Rättigheterna gäller alla barn, alltid.', lv === 1 ? 'Vilken bild vill du prata om? Färglägg hjärtat.' : 'Vad tycker du är viktigast? Färglägg hjärtan.'], read3: (l) => ['Alla barn har rätt till: ' + l + '.', 'Rita något som du tycker att alla barn ska få.'],
      key: 'Att tänka på: Alla val är rätt. Bilderna visar barnkonventionen: lek och vila (artikel 31), att säga sin mening och bli lyssnad på (12), vård (24), utbildning (28) och skydd (19).', key3: 'Att tänka på: Barnet ritar något som är viktigt för hen själv.', talk: 'Hur märks det att någon lyssnar på dig?', think: 'Fråga aldrig ut ett barn inför gruppen. Berättar ett barn att det inte är tryggt, så lyssna lugnt och lova inget som du inte kan hålla. Du som arbetar i förskolan ska genast göra en orosanmälan till socialtjänsten när du misstänker att ett barn far illa. Skyldigheten är din egen; ingen chef behöver godkänna den.',
    },
    lucia: {
      t: 'Hur många ljus i luciatåget?', ljus: 'ljus', stjarna: 'stjärnor', enstjarna: 'stjärna', how: 'Räkna från början av raden och peka på varje barn. Barnet färglägger lika många ringar.', read: (k, i) => `${['Första', 'Andra', 'Tredje'][i]} tåget: hur många ${k === 'ljus' ? 'ljus' : 'stjärnor'} ser du? Färglägg lika många ringar.`,
      talk: 'Vad vill du vara i luciatåget? Alla får vara det de vill.', think: 'Lucia firas den 13 december. På bladet går tärnor och stjärngossar. Lucia själv är inte med, för då skulle ljusen i hennes krona också räknas. Använd ljus med batteri i barnens tåg. Den som inte vill gå i tåget kan sjunga med eller titta.',
    },
    gran: {
      t: 'Vi dansar ut granen', namn: { kula: 'kulan', stjarna: 'stjärnan', hjarta: 'hjärtat', strut: 'struten', klocka: 'klockan' }, how: 'I lådan ligger det pynt som redan är nedtaget. Barnet kryssar över samma pynt i granen och färglägger sedan en ring för varje pynt som hänger kvar.', how1: 'I lådan ligger en sak som redan är nedtagen. Barnet kryssar över samma sak i granen. Räkna sedan högt tillsammans vad som hänger kvar.', read: ['Julen är slut och vi tar ned pyntet. Titta i lådan!', 'Kryssa över samma saker i granen.', 'Hur många hänger kvar? Färglägg lika många ringar.'], read1: ['Julen är slut och vi tar ned pyntet. Titta i lådan!', 'Var i granen hänger en likadan? Kryssa över den.', 'Vi räknar tillsammans: hur många hänger kvar?'],
      key: (n, bort) => `Kryssa över: ${bort}. Kvar i granen: ${n}.`, talk: 'Hur många var det från början?', think: 'Tjugondag Knut är den 13 januari. Då är julen slut, och många plundrar granen och dansar ut den.',
    },
    svamp: {
      t: 'Titta på svampen och visa en vuxen', regel: 'Vi säger regeln tillsammans: Titta, visa en vuxen, smaka inte.', bild: 's:svamphitta', hander: 's:smutsiga',
      vuxen: { w: 'den vuxna', p: 'c:vuxen' }, djur: [{ w: 'ekorren', p: 'forest creatures/squirrel' }, { w: 'haren', p: 'p:hare' }], tval: { w: 'tvål och vatten', p: 'p:tval' }, boll: { w: 'bollen', p: 'p:boll' },
      steg: [{ w: 'barnet hittar en svamp', p: 's:svamphitta' }, { w: 'barnet visar en vuxen', p: 's:svampvisa' }, { w: 'barnet tvättar händerna', p: 'sc:tvatta' }],
      how: { 1: 'Titta på den stora bilden och prata om vad som händer. Barnet ringar in den som vi visar svampen för.', 2: 'Titta på en rad i taget. Barnet ringar in bilden som hör till.' },
      read: { 1: ['Titta, en svamp!', 'Vem visar vi den för? Ringa in.'], 2: ['Titta, en svamp! Vem visar vi den för? Ringa in.', 'Vi har rört vid svampen. Vad behöver händerna sedan? Ringa in.'], 3: ['Vi är i skogen. Titta, en svamp!', 'Vi tittar på den och visar den för en vuxen.', 'Sist tvättar vi händerna.'] },
      talk: 'Var har du sett en svamp? Hur såg den ut?', talk3: 'Varför smakar vi inte på svampen?', think: 'Lär barnet att aldrig smaka på svamp. Har ett barn ätit en svamp som ni inte är säkra på: ring Giftinformationscentralen, 010-456 67 00. Ring 112 om läget är akut.',
    },
    brasa: {
      t: 'Var står vi vid brasan?', inne: [{ w: 'bollen', p: 'p:boll', en: 'En boll har rullat in till brasan.' }, { w: 'vanten', p: 'p:vante', en: 'En vante har hamnat innanför repet.' }], ute: [{ w: 'ryggsäcken', p: 'camping/backpack' }, { w: 'muggen', p: 'kitchen tools/mug' }, { w: 'boken', p: 'classroom/book' }],
      how: { 1: 'Följ först repet med fingret tillsammans. Barnet följer det sedan med en krita, hela vägen runt. Det gör inget om strecket hamnar lite bredvid.', 2: 'Titta på repet först: vad är innanför och vad är utanför? Barnet ringar in saken som ligger innanför.', 3: 'Barnet ritar sig själv och en vuxen på gräset utanför repet. Prata sedan om saken som ligger innanför.' },
      read: { 1: () => ['Brasan är varm. Runt brasan ligger ett rep.', 'Följ repet hela vägen runt med kritan.', 'Vi står utanför repet och håller en vuxen i handen.'], 2: () => ['Titta på repet runt brasan.', 'En sak har hamnat innanför. Vilken? Ringa in den.', 'Vad gör vi nu? Vi låter den ligga och säger till en vuxen.'], 3: (x) => ['Brasan är varm. Repet visar hur nära vi får gå.', 'Rita dig själv och en vuxen utanför repet.', x.en + ' Vad gör vi då?'] },
      key: { 1: () => 'Strecket går runt brasan. Alla på bilden står utanför repet.', 2: (x) => x.w, 3: (x) => 'Barnet och den vuxna är ritade utanför repet. ' + x.w.charAt(0).toUpperCase() + x.w.slice(1) + ' får ligga: vi säger till en vuxen.' },
      talk: { 1: 'Hur låter det när det brinner? Hur luktar det?', 2: 'Varför hämtar vi den inte själva?', 3: 'Vad mer kan man göra vid brasan? Sjunga? Titta på gnistorna?' },
      think: 'Barn är vid elden bara tillsammans med en vuxen som har uppsikt hela tiden. Öva på gården först: lägg ett rep i ring och röda tyger i mitten, och ställ er utanför. Repet på bilden visar regeln, inte ett mått: följ alltid den som ansvarar för brasan.',
    },
    krans: {
      t: 'Midsommarkransen', namn: { prastkrage: 'prästkrage', smorblomma: 'smörblomma', blaklint: 'blåklint', klover: 'klöver', blad: 'blad' }, how: 'Följ kransen runt med fingret och säg högt vad du ser. Barnet ritar det som saknas i de tomma ringarna.', how1: ' En prick eller en färgklick i rätt färg räcker för de yngsta.', nr: ['Första', 'Andra'], read: (u, nr) => `${nr ? nr + ' kransen: börja' : 'Börja'} högst upp och gå åt höger: ${u} …`, read2: 'Vad saknas i de tomma ringarna? Rita!', talk: 'Vilka blommor växer hos oss i juni?', think: 'Plocka vanliga blommor där man får plocka och låt de fridlysta stå. Kransen kan också göras av papper.',
    },
    ren: {
      t: 'Renens år', S: [{ id: 'var', w: 'vår', ikon: 'su/tussilago', sag: 'På våren föds kalvarna.', key: 'vår – kalven är född' }, { id: 'sommar', w: 'sommar', ikon: 'weather/sun', sag: 'På sommaren är renarna i fjällen, där det är svalt och grönt.', key: 'sommar – fjället' }, { id: 'host', w: 'höst', ikon: 'miscellaneous/leaf', sag: 'På hösten samlas renarna.', key: 'höst – renarna samlas' }, { id: 'vinter', w: 'vinter', ikon: 'weather/snowflake', sag: 'På vintern är renarna i skogen, där de hittar mat.', key: 'vinter – skogen' }],
      how: 'Barnet drar ett streck från årstiden till rätt bild av renen.', read: 'Var är renen, och vad händer?', talk: 'Varför vill renen vara i fjällen på sommaren?', think: 'Den 6 februari är samernas nationaldag. Renarna är inte vilda: samiska renskötare tar hand om dem, och renens år styr deras arbete. Bilderna visar året för renar som vandrar till fjällen. Mer finns på samer.se.',
    },
    krok: {
      t: 'Min krok i hallen', M: [{ w: 'solen', p: 'weather/sun' }, { w: 'bilen', p: 'toys/car' }, { w: 'båten', p: 'toys/boat' }, { w: 'bollen', p: 'toys/ball' }, { w: 'nyckelpigan', p: 'forest creatures/ladybug' }, { w: 'tåget', p: 'toys/train' }, { w: 'tulpanen', p: 'spring/tulip' }, { w: 'äpplet', p: 'At the Supermarket/apple' }], like: [[{ w: 'den gröna bilen', p: 'toys/car' }, { w: 'den röda brandbilen', p: 'vehicles/fire_truck' }], [{ w: 'den röda tulpanen', p: 'spring/tulip' }, { w: 'den gula blomman', p: 'flowers/buttercup' }]],
      how: 'Varje barn har ett märke. Barnet drar ett streck från märket till kroken med samma märke.', read: (l) => ['Jackorna ska hängas upp. Var är rätt krok?', 'Här är ' + l + '.'], key: 'Samma märke hör ihop.', talk: 'Vilket märke har du? Var hänger din jacka?', think: 'Låt barnet välja sitt märke och sätt samma märke på kroken, hyllan och lådan.',
    },
    fagelbord: { t: 'Vid fågelbordet', namn: { talgoxe: 'talgoxe', blames: 'blåmes', domherre: 'domherre' }, how: 'Räkna fåglarna vid varje bord. Barnet ringar in bordet med flest fåglar.', read: (n) => ['Fåglarna äter frön.', `Vid vilket av de ${n} borden är det flest fåglar? Ringa in det.`], tal: { 2: 'två', 3: 'tre' }, key: (n) => `bordet med ${n} fåglar`, talk: 'Vilka fåglar har du sett på vintern?', think: 'Fåglarna på bladet är talgoxe, blåmes och domherre, och alla tre syns vid fågelbord på vintern. Håll bordet rent och fyll på hela vintern när ni har börjat.' },
    skal: {
      t: 'Skalet blir jord', S: [{ p: 'p:skal', w: 'äppelskalet', sag: 'Vi äter ett äpple, och skalet blir kvar.' }, { p: 'p:kompost', w: 'komposten med maskar', sag: 'Skalet ligger i komposten, och maskarna äter.' }, { p: 'p:jordhog', w: 'jorden', sag: 'Till slut har skalet blivit jord.' }, { p: 'p:planta', w: 'plantan', sag: 'I jorden växer en ny planta.' }], plast: { p: 'p:plastpase', w: 'plastpåsen' },
      how3: ' En bild ska inte vara med.', read: 'Vad händer med skalet?', read3: 'En sak blir aldrig jord. Vilken? Den lägger vi åt sidan.', key3: 'Plastpåsen hör inte dit.', talk: 'Vad mer kan bli jord?', think: 'Gräv ned ett äppelskrott och en bit plast och märk platsen. Gräv upp dem efter några månader och jämför. Plast blir inte jord: den hör hemma i återvinningen.',
    },
    bana: {
      t: 'Hinderbanan', K: [{ w: 'krypa under', p: 's:kryp' }, { w: 'balansera', p: 's:balans' }, { w: 'hoppa', p: 's:hopp' }, { w: 'rulla', p: 's:rulla' }, { w: 'svänga mellan koner', p: 's:slalom' }, { w: 'krypa genom tunneln', p: 's:tunnel' }, { w: 'gå på linjen', p: 's:ga' }, { w: 'kasta i korgen', p: 's:kasta' }],
      how: (n, lv) => `${lv === 1 ? 'En vuxen klipper ut korten åt de yngsta.' : 'Klipp först längs den långa streckade linjen och sedan mellan bilderna.'} Barnet väljer ${n} kort och klistrar in dem på banan. Bygg sedan banan på riktigt och prova den.`, how3: ' På det tomma kortet kan barnet rita ett eget hinder.', tal: { 3: 'tre', 4: 'fyra', 5: 'fem' }, read: (l) => ['Vi ska bygga en hinderbana! Vad ska man göra först?', 'Du kan välja: ' + l + '.'], key: 'Att tänka på: Barnens ordning är rätt.', talk: 'Vad var roligast? Vad ska vi ändra?', think: 'Ändra banan så att alla kan ta sig fram på sitt sätt. Det finns alltid mer än ett sätt att komma förbi ett hinder.',
    },
    bygg: { t: 'Bygg som på bilden', how: 'Lägg fram precis de klossar som behövs. Barnet bygger likadant som på bilden. Finns inte samma färger går det lika bra med andra.', read: ['Titta på bygget. Vilken kloss ligger längst ned?', 'Bygg likadant.'], behov: 'Det här behövs', F: { k: 'fyrkantiga klossar', l: 'långa klossar', t: 'takklossar', b: 'broklossar' }, En: { k: 'fyrkantig kloss', l: 'lång kloss', t: 'takkloss', b: 'brokloss' }, talk: 'Vad ligger ovanpå? Vad ligger under? Vill du bygga vidare på ditt sätt?', think: 'Bygget är klart när barnet är nöjt. Det behöver inte bli exakt som på bilden.' },
    matta: { t: 'Lägg mönster med naturmaterial', N: { kotte: { w: 'kotte', p: 'camping/pinecone' }, lov: { w: 'löv', p: 'su/bjorklov' }, sten: { w: 'sten', p: 'p:ensten' }, ekollon: { w: 'ekollon', p: 'miscellaneous/acorn' } }, how: 'Bladet är en matta för riktiga saker. Lägg en sak på varje bild och fortsätt sedan i de tomma rutorna. Finns inga saker går det bra att rita.', read: (u) => 'Mönstret börjar så här: ' + u + '. Vad kommer sedan?', talk: 'Kan du göra ett eget mönster på baksidan?', think: 'Ta bara sådant som ligger på marken. Små barn kan stoppa ekollon och småsten i munnen: sitt med hela tiden.' },
    bjorn: { t: 'Björnen sover', S: [{ p: 's:bj1', w: 'björnen sover', sag: 'Björnen sover i sitt ide.' }, { p: 's:bj2', w: 'barnen smyger runt', sag: 'Barnen smyger runt björnen, tyst, tyst.' }, { p: 's:bj3', w: 'björnen vaknar', sag: 'Nu vaknar björnen!' }, { p: 's:bj4', w: 'björnen jagar', sag: 'Alla springer, och björnen jagar.' }], how: { 1: 'Lek sångleken först. En vuxen klipper sedan ut bilderna åt de yngsta. Barnet klistrar in dem i ordning, det första överst.', 2: 'Lek sångleken först. Klipp sedan längs den långa streckade linjen och mellan bilderna. Barnet klistrar in dem i ordning, det första överst.' }, how3: ' I den sista rutan ritar barnet vad som händer sedan.', read: 'Hur går leken? Vad händer först?', read3: 'Vad händer sedan? Vem blir björn nu? Rita.', talk: 'Hur känns det när björnen vaknar?', think: 'Ett barn är björnen och ligger i mitten, de andra går runt och sjunger. Ingen måste vara björn, och den som blir rädd får hålla en vuxen i handen.' },
    flagga: { t: 'Flaggan och mina flaggor', how: { 1: 'Barnet färglägger Sveriges flagga som på den lilla bilden. I den tomma flaggan ritar barnet en flagga som är viktig för det självt, riktig eller påhittad.', 2: 'Barnet färglägger Sveriges flagga som på den lilla bilden. I de två tomma flaggorna ritar barnet flaggor som är viktiga för det självt, riktiga eller påhittade.', 3: 'Barnet färglägger Sveriges flagga och samernas flagga som på de små bilderna. I den tomma flaggan ritar barnet en egen, riktig eller påhittad.' }, read: { 1: ['Det här är Sveriges flagga. Den är blå med ett gult kors. Färglägg den.', 'Rita en flagga som du tycker om.'], 2: ['Det här är Sveriges flagga. Den är blå med ett gult kors. Färglägg den.', 'Rita två flaggor som du tycker om.'], 3: ['Det här är Sveriges flagga. Den är blå med ett gult kors.', 'Det här är samernas flagga. Den är röd, blå, grön och gul, och ringen är solen och månen.', 'Färglägg dem. Rita sedan en flagga som du tycker om.'] }, key: { 1: 'Blå botten, gult kors.', 2: 'Blå botten, gult kors.', 3: 'Sveriges flagga: blå med gult kors. Samernas flagga: rött, grönt, gult och blått från vänster till höger; ringen är blå på det röda och röd på det blå.' }, talk: 'Var har du sett en flagga?', think: 'Sveriges nationaldag är den 6 juni. Fråga inte var ett barn ”egentligen” kommer ifrån: barnet väljer själv sin flagga, och en påhittad är lika fin.', think3: ' Samernas flagga hör till hela det samiska folket och hissas bland annat den 6 februari, samernas nationaldag.' },
    antal: { t: 'Hur många är vi i dag?', how: 'Räkna barnen i samlingen. Barnet, eller hela gruppen tillsammans, färglägger en figur för varje barn som är här.', how1: ' Ett streck eller en prick på figuren räcker.', read: ['Hur många är vi i dag? Vi räknar tillsammans.', 'Färglägg en figur för varje barn som är här.'], key: 'Lika många färglagda figurer som barn. Är ni fler än figurerna, så ta ett blad till.', talk: 'Vem är inte här i dag? Hur många fattas?', think: 'Säg vem som är borta på ett vänligt sätt, men inte varför. Figurerna på bladet är olika, precis som vi, och alla räknas som en.' },
    flytt: { t: 'Flyttfågel eller stannfågel?', bort: [{ w: 'svalan', p: 'p:svala' }, { w: 'tranan', p: 'p:trana' }, { w: 'göken', p: 'p:gok' }], kvar: [{ w: 'talgoxen', p: 'p:talgoxe' }, { w: 'skatan', p: 'p:skata' }, { w: 'blåmesen', p: 'p:blames' }], how: 'Barnet drar ett streck från fågeln: till solen om den reser till ett varmare land på vintern, till fågelbordet om vi kan se den här också på vintern.', how3: ' I den tomma rutan ritar barnet en egen fågel.', read: (l) => ['Några fåglar reser långt bort när det blir kallt. Andra är kvar.', 'Här är ' + l + '. Vart ska strecket gå?'], keyb: 'till solen', keyk: 'till fågelbordet', talk: 'Vilka fåglar har du sett eller hört här ute?', think: 'Svalan och göken flyger ända till Afrika, tranan till Sydeuropa och norra Afrika. Några skator och blåmesar flyttar en bit söderut när det är kallt, men arten finns här hela vintern.' },
    vatten: {
      t: 'Alltid en vuxen vid vattnet', regel: 'Vi säger regeln tillsammans: Aldrig vid vattnet utan en vuxen.',
      /* p = the empty place; ok = who is ready to go there; no = who is not (level 1 / 2 / the two of level 3) */
      plats: {
        brygga: { p: 's:plbrygga', best: 'bryggan', las: 'Här är bryggan. Vem är redo att gå ut på den?', ok: { w: 'barnet med flytväst och en vuxen', p: 'c:vu' }, kort: 'Här är bryggan. Vem är redo?' },
        bat: { p: 's:plbat', best: 'båten', las: 'Här är båten. Vem är redo att åka med?', ok: { w: 'barnet och den vuxna med flytväst', p: 'c:vv' }, kort: 'Här är båten. Vem är redo?' },
        is: { p: 's:plis', best: 'isen', las: 'Här är isen. Vem kan gå dit?', ok: { w: 'barnet med en vuxen', p: 'c:wv' }, kort: 'Här är isen. Vem är redo?' },
      },
      ensam: [{ w: 'barnet ensamt med en boll', p: 'c:boll' }, { w: 'barnet ensamt med en hink', p: 'c:hink' }, { w: 'barnet ensamt med en nalle', p: 'c:nalle' }],
      vast: { w: 'barnet med flytväst men ingen vuxen', p: 'c:v' }, utan: { w: 'barnet med en vuxen men ingen flytväst', p: 'c:uv' }, vinter: { w: 'barnet ensamt', p: 'c:w' }, kompis: { w: 'barnet med en kompis', p: 'c:ww' },
      how: { 1: (b) => 'Titta på ' + b + ' först. Barnet ringar in den som är redo.', 2: () => 'Titta på platsen till vänster. Barnet ringar in den som är redo att gå dit.', 3: () => 'Titta på platsen till vänster och på alla tre bilderna i raden. Barnet ringar in den som är redo och berättar vad de andra saknar.' },
      ringa: ' Ringa in.', key1: { brygga: 'barnet med flytväst och en vuxen alldeles intill', bat: 'barnet och den vuxna, båda med flytväst' }, key3: 'bryggan och båten: flytväst och en vuxen; isen: med en vuxen',
      talk: 'Håll ut armen. Når du mig? Så nära ska en vuxen vara.', talk3: 'Vad saknar de andra?', think: 'Barn är aldrig ensamma vid vatten: en vuxen är alltid så nära att den når barnet med armen. Flytvästen sitter på redan på bryggan och i båten. Barn går ut på is bara tillsammans med en vuxen som vet att isen håller.',
    },
  },
};

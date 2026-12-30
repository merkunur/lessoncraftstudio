/** _da-p-pages-ord.js: fairy tales, rhymes and counting in many languages, food at home, my own hook (batch da-p-pages). */
'use strict';
const Q = require('./_da-p-pages-kit.js');
const { to, par, taet, kort, vaelg, tegn, se, felter, pic, vrij, K, V, T } = Q;
const { P, LIST } = Q.part();
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)), par2 = (a) => a.map(([w, p]) => ({ w, p }));

/* ---------------------------------------------------------------- the tales */
const B = {
  lille: ['den lille buk', 'g:p-buk#lille'], mellem: ['den mellemste buk', 'g:p-buk#mellem'], stor: ['den store buk', 'g:p-buk#stor'], trold: ['trolden', 'g:p-trold'], bro: ['broen', 'g:p-bro'],
  gris: ['en lille gris', 'farm animals/pig'], ulv: ['ulven', 'forest creatures/wolf'], halm: ['et bundt halm', 'g:p-halm'], sten: ['et hus af mursten', 'g:p-murhus'], pinde: ['et hus af pinde', 'g:p-pindehus'], halmhus: ['et hus af halm', 'g:p-halmhus'],
  bjorn: ['den store bjørn', 'g:p-bjoern#stor'], bjornlille: ['den lille bjørn', 'g:p-bjoern#lille'], grod: ['grød', 'breakfast/porridge'], seng: ['en seng', 'around the house/bed'], stol: ['en stol', 'classroom/chair'], barn: ['Guldlok', 'g:p-guldlok'],
  pande: ['pandekagen', 'g:p-pandekage'], hone: ['hønen', 'farm animals/hen'], hane: ['hanen', 'farm animals/rooster'], and: ['anden', 'farm animals/duck'], gaas: ['gåsen', 'farm animals/goose'], svin: ['grisen', 'farm animals/pig'],
  aelling: ['den grimme ælling', 'g:p-aelling'], svane: ['svanen', 'birds 2/swan'], kat: ['katten', 'pets/cat'], aeg: ['et æg', 'g:p-heltaeg'],
  fly: ['et fly', 'toys/airplane'], bus: ['en bus', 'vehicles/bus'], robot: ['en robot', 'toys/robot'], elefant: ['en elefant', 'zoo animals/elephant'], tlf: ['en telefon', 'around the house/telephone'], pingvin: ['en pingvin', 'winter/penguin'], cykel: ['en cykel', 'vehicles/bicycle'], fjern: ['et fjernsyn', 'o:fil#tele'], giraf: ['en giraf', 'zoo animals/giraffe'], snemand: ['en snemand', 'winter/snowman'],
};
const TALE = [
  { n: 'Pandekagen', siger: [['hone', '»Kluk, kluk! Vent, så jeg kan spise dig!«'], ['and', '»Rap, rap! Trill ikke så hurtigt!«'], ['svin', '»Øf, øf! Sæt dig på min tryne, så hjælper jeg dig over åen!«']], fjerde: ['hane', '»Kykeliky! Hvor skal du hen?«'], orden: ['hone', 'hane', 'and', 'svin'], med: ['pande', 'hone', 'and', 'svin'], ikke: ['fly', 'elefant', 'tlf', 'snemand'], leg: 'Rul en bold hen over gulvet. Den er pandekagen, og alle dyrene prøver at fange den.', slut: 'Pandekagen triller forbi hønen, så forbi hanen og så forbi anden. Til sidst snupper grisen den.' },
  { n: 'De tre bukke Bruse', siger: [['lille', 'Med lys stemme: »Åh nej, tag ikke mig! Jeg er så lille.«'], ['trold', 'Med vred stemme: »Hvem er det, der tramper på min bro?«'], ['stor', 'Med dyb stemme: »Kom du bare op! Jeg har to store horn.«']], fjerde: ['mellem', 'Med almindelig stemme: »Vent lidt! Der kommer en, der er større end mig.«'], orden: ['lille', 'mellem', 'stor', 'trold'], med: ['lille', 'stor', 'trold', 'bro'], ikke: ['robot', 'pingvin', 'cykel', 'bus'], leg: 'Læg en planke eller et tæppe på gulvet som bro. Gå over på tå, almindeligt og med tunge skridt.', slut: 'Først går den lille over broen, så den mellemste og til sidst den store. Trolden plumper i vandet.' },
  { n: 'De tre små grise', siger: [['ulv', '»Så puster jeg, og så blæser jeg, og så falder dit hus!«'], ['gris', '»Nej, nej! Du kommer ikke ind.«'], ['sten', 'Hvilket hus blev stående, da ulven pustede?']], fjerde: ['halmhus', 'Hvilket hus blæste væk først?'], orden: ['halmhus', 'pinde', 'sten'], med: ['ulv', 'gris', 'halmhus', 'sten'], ikke: ['giraf', 'fjern', 'fly', 'cykel'], leg: 'Byg et hus af papir, et af pinde og et af klodser. Pust til dem. Hvilket bliver stående?', slut: 'Først blæser halmhuset væk, så falder huset af pinde, men murstenshuset bliver stående.' },
  { n: 'Guldlok og de tre bjørne', siger: [['bjorn', 'Med dyb stemme: »Hvem har spist af min grød?«'], ['bjornlille', 'Med lys stemme: »Nogen har spist al min grød!«'], ['seng', 'Hvor lå Guldlok og sov?']], fjerde: ['stol', 'Hvad gik i stykker, da Guldlok satte sig?'], orden: ['grod', 'stol', 'seng', 'bjorn'], med: ['bjorn', 'bjornlille', 'grod', 'barn'], ikke: ['tlf', 'bus', 'pingvin', 'robot'], leg: 'Stil tre skåle frem: en stor, en mellemstor og en lille. Hvem skal have hvilken?', slut: 'Guldlok smager på grøden, sætter sig på stolen og lægger sig i sengen. Så kommer bjørnene hjem.' },
  { n: 'Den grimme ælling', siger: [['aelling', '»Hvorfor er der ingen, der vil lege med mig?«'], ['kat', '»Kan du skyde ryg? Kan du spinde?«'], ['svane', '»Du er jo en af os. Svøm med!«']], fjerde: ['hone', '»Kan du lægge æg?«'], orden: ['aeg', 'aelling', 'svane', 'barn'], med: ['aelling', 'svane', 'kat', 'hone'], ikke: ['cykel', 'fjern', 'giraf', 'fly'], leg: 'Rul jer sammen som et æg, prik hul på skallen, gå som en ælling, og bred til sidst vingerne ud.', slut: 'Ægget revner, ællingen er alene, og en dag er den blevet til en svane.' }];
const VIDE = ['Pandekagen, der triller, findes i mange lande og med mange dyr. Her møder den hønen, hanen, anden og til sidst grisen.', 'De tre bukke Bruse er et gammelt norsk eventyr, som mange danske børn kender.', 'De tre små grise er et gammelt engelsk eventyr. Ulven kan være sjov eller uhyggelig. Børnene bestemmer, hvor højt den skal puste.', 'Guldlok og de tre bjørne er et gammelt engelsk eventyr.', 'H.C. Andersen skrev »Den grimme ælling« i 1843. Han blev født den 2. april 1805.'];
/* what stands beside the right picture: a house beside a house, a chair beside a bed, so that the picture alone does not give the answer away */
const FORK = { ulv: ['gris', 'sten'], gris: ['ulv', 'halmhus'], sten: ['halmhus', 'pinde'], halmhus: ['sten', 'ulv'], bjorn: ['bjornlille', 'barn'], bjornlille: ['bjorn', 'barn'], seng: ['stol', 'grod'], stol: ['seng', 'bjornlille'] };
P('K-112', 'Hvem siger det i eventyret?', ['Hvem eller hvad er det? Lyt til stemmen, og sæt ring.', 'Hvem eller hvad er det? Lyt, og sæt ring om en af de tre.', 'Hvad kommer først i eventyret? Klip ud, og læg billederne i rækkefølge.'],
  'Barnet lytter til replikker fra et eventyr, hører på stemmen, hvem der taler, og siger selv replikkerne.', 'Jeg hører, hvem der taler i eventyret.', {
    th: TALE,
    b: [(t) => { const L = t.siger; return [to(L.map(([k, s], i) => ({ say: s, r: B[k], x: [B[(FORK[k] || [L[(i + 1) % 3][0]])[0]]] })), { free: true })]; },
      (t) => { const L = t.siger.concat([t.fjerde]); return [to(L.map(([k, s], i) => ({ say: s, r: B[k], x: (FORK[k] || [L[(i + 1) % 4][0], L[(i + 2) % 4][0]]).map((q) => B[q]) })), { k: 3, free: true })]; },
      (t) => [kort(par2(t.orden.filter((k) => k !== 'barn').map((k) => B[k])))]],
    leg: (t) => `Fortæl eventyret »${t.n}«. ${t.leg}`,
    lees: ['', '', (t) => t.slut],
    zo: ['Læs replikken med den rigtige stemme. Barnet siger den efter og sætter ring om den, der taler.', 'Læs replikken højt. Barnet hører på ordene og stemmen og vælger mellem tre.', 'Læs teksten højt først. Barnet klipper, lægger billederne og fortæller med egne ord.'],
    tal: 'Hvem ville du gerne være? Hvordan lyder den, der er bange, og den, der er vred?', alder: 'De yngste siger lyden eller ét ord fra replikken. De ældste spiller en rolle fra begyndelsen til slutningen.',
    vigtigt: 'Bliver et barn utrygt, så brug en lille stemme, og stop, når barnet vil.', vide: (t, v) => VIDE[v - 1],
    m: ['Barnet kobler en stemme til den, der taler.', 'Barnet bruger både ord og stemme til at finde ud af, hvem der taler.', 'Barnet genfortæller eventyret i rækkefølge.'] });

P('K-121', 'Hvem er med i eventyret?', ['Hvem eller hvad er med i eventyret? Lyt, og sæt ring.', 'Hvem og hvad er med i eventyret? Sæt ring om alle tre.', 'Sæt ring om alt det, der er med i eventyret. Tegn noget mere, du kan huske.'],
  'Barnet husker, hvem der er med i et eventyr, og siger, hvem der ikke hører til.', 'Jeg husker, hvem der er med i eventyret.', {
    th: TALE,
    b: [(t) => [to(t.med.slice(0, 3).map((k, i) => ({ say: 'Hvad hører til i eventyret?', r: B[k], x: [B[t.ikke[i]]] })), {})],
      (t) => [K.alle({ need: 3, n: 6, cols: 2, ja: t.med.slice(0, 3).map((k) => B[k]), nee: t.ikke.slice(0, 3).map((k) => B[k]), h: 690, picMax: 200 })],
      (t) => [K.alle({ need: 4, n: 8, cols: 4, ja: t.med.map((k) => B[k]), nee: t.ikke.map((k) => B[k]), h: 380, picMax: 150, vol: true }), tegn(296)]],
    leg: (t) => `Fortæl »${t.n}« uden billeder. Lad børnene lave lydene.`,
    zo: ['Peg på de to billeder i rækken. Barnet siger, hvem det kan huske fra eventyret, og sætter ring.', 'Barnet ser på ét billede ad gangen og siger ja eller nej. Der er tre at finde.', 'Barnet finder alle fire og tegner en til i den store ramme: en, der også er med, eller en, barnet gerne vil have med.'],
    lees: (t) => `Eventyret hedder »${t.n}«.`,
    tal: 'Hvad sker der, hvis en ny kommer ind i eventyret? Hvem holder du mest af?', alder: 'De yngste finder figuren i en kasse med legetøj. De ældste fortæller eventyret med en ny figur.',
    vide: (t, v) => VIDE[v - 1],
    m: ['Barnet husker tre fra eventyret.', 'Barnet finder dem, der er med, blandt andre.', 'Barnet finder alle fire og finder selv på en til.'] });

/* ---------------------------------------------------------------- one, two, three */
const SPR = [
  { n: 'tyrkisk', a: ['bir', 'iki', 'üç'], u: 'bir, iki, ytj', leg: 'Hop tre gange, og tæl på tyrkisk.' },
  { n: 'polsk', a: ['jeden', 'dwa', 'trzy'], u: 'jæden, dva, tsji', leg: 'Læg tre klodser på en række. Rør ved én ad gangen, og tæl på det sprog, du vil.' },
  { n: 'engelsk', a: ['one', 'two', 'three'], u: 'wan, tu, thri', leg: 'Tæl til tre på engelsk, og løb så over til væggen.' },
  { n: 'arabisk', a: ['wahid', 'ithnan', 'thalatha'], u: 'wa-hid, ith-nan, tha-la-tha (th som i engelsk »three«)', leg: 'Kast en bold til hinanden tre gange, og tæl på arabisk.' },
  { n: 'tysk', a: ['eins', 'zwei', 'drei'], u: 'ajns, tsvaj, draj', leg: 'Klap én gang, to gange og tre gange, og tæl på tysk.' }];
const KLOD = [['klodser', 'o:cubebois'], ['klodser', 'o:cubebois'], ['bolde', 'toys/ball'], ['æbler', 'fruits/apple'], ['biler', 'vehicles/car']], TA = { 1: 'én', 2: 'to', 3: 'tre' };
const RK = [[2, 1, 3], [1, 3, 2], [3, 1, 2], [2, 3, 1], [3, 2, 1]], ENTAL = ['en klods', 'en klods', 'en bold', 'et æble', 'en bil'];
P('K-772', 'En, to, tre på mange sprog', ['Tæl højt på to sprog. Farv en ring for hver ting.', 'Lyt til tallet på et andet sprog. Hvor mange er det? Sæt ring.', 'Lyt til tallet. Tegn lige så mange i rammen.'],
  'Barnet tæller til tre på dansk og på andre sprog og hører, at det er det samme antal.', 'Jeg kan tælle til tre på flere sprog.', {
    th: SPR,
    b: [(t, v) => [taet(RK[v - 1].map((n) => ({ w: n === 1 ? ENTAL[v - 1] : KLOD[v - 1][0], n, p: KLOD[v - 1], of: 4, say: `På dansk: ${range(n, (i) => TA[i + 1]).join(', ')}. På ${t.n}: ${t.a.slice(0, n).join(', ')}.` })))],
      (t, v) => [to(RK[v % 5].map((n) => ({ say: `»${t.a[n - 1]}«`, r: PK(n), x: [1, 2, 3].filter((q) => q !== n).map(PK) })), { k: 3, free: true })],
      (t, v) => [ordtegn(RK[(v + 1) % 5], t, [['en klods', 'o:cubebois'], ['en bold', 'toys/ball'], ['et æble', 'fruits/apple'], ['en blomst', 'spring/flower'], ['en sol', 'weather/sunny']][v - 1])]],
    leg: (t) => t.leg,
    zo: ['Barnet rører ved én ting ad gangen. Tæl først på dansk og så på det andet sprog. Farv en ring for hver.', 'Læs ordet på det andet sprog. Barnet tæller op på fingrene, til det når ordet, og sætter ring om kortet.', 'Læs ordet for hver ramme. Barnet tegner tingen i hjørnet så mange gange, som ordet siger. En streg for hver er også fint.'],
    facit: ['', '', ''],
    tal: 'Hvor har du hørt nogen tælle på et andet sprog? Hvad lød sjovt at sige?', alder: 'De yngste siger ordene i takt med tre klap. De ældste tæller videre til fem på et sprog, de selv vælger.',
    vide: (t) => `Udtale på ${t.n}, sådan omtrent: ${t.u}. Kender I andre sprog, så brug dem også. Ingen børn skal vise deres sprog frem, hvis de ikke har lyst.`,
    m: ['Barnet hører, at tre er tre på alle sprog.', 'Barnet forstår et talord på et andet sprog.', 'Barnet hører et talord og laver selv antallet.'] });
function PK(n) { return [`${TA[n]} ${n === 1 ? 'prik' : 'prikker'}`, `g:p-prik#${n}`]; }
function ordtegn(L, t, ting) { return vrij((env) => ({ rows: 3, html: Q.col(L.map((n, i) => `<div style="display:flex;align-items:center;gap:10px;width:${V}px;height:220px">${Q.num(i + 1 + env.first)}${Q.drawBox(V - 46, 220, `<div style="position:absolute;left:10px;top:10px">${pic(ting[1], 84, 84, i ? Q.again : '')}</div>`).replace('data-vk-draw="1"', `data-vk-draw="1" data-dpp-want="${n}"`)}</div>`).join(''), 14), say: L.map((n) => `»${t.a[n - 1]}«`), key: L.map((n) => `${TA[n]} (${t.a[n - 1]})`), words: L.map((n) => t.a[n - 1]), namen: Q.cap(ting[0]) + '.' })); }

/* ---------------------------------------------------------------- what do you eat at home */
const RET = [
  { n: 'om morgenen', a: [['havregrød', 'breakfast/porridge'], ['rugbrød med ost', 'g:mad#ost'], ['et spejlæg', 'breakfast/fried_egg'], ['yoghurt', 'breakfast/yoghurt']], leg: 'Leg morgenmad i legekøkkenet. Hvad skal bamsen have?' },
  { n: 'til aftensmad', a: [['ris', 'sachunterricht/risskaal'], ['pasta', 'At the Supermarket/pasta'], ['suppe', 'x:suppe'], ['fisk', 'At the Supermarket/fish']], leg: 'Leg, at I laver aftensmad. Hvad er der i jeres gryde? Hvem kommer og spiser med?' },
  { n: 'når vi spiser brød', a: [['rugbrød', 'g:rugbrodet'], ['naanbrød', 'x:naan'], ['en bolle', 'bakery/bun'], ['fladbrød', 'x:lefse']], leg: 'Rul brød af modellervoks: et rundt, et fladt og et langt.' },
  { n: 'når vi spiser frugt', a: [['en mango', 'fruits/mango'], ['et æble', 'fruits/apple'], ['en banan', 'fruits/banana'], ['et granatæble', 'fruits/pomegranate']], leg: 'Læg frugt i en pose. Barnet føler og gætter, før vi skærer den ud.' },
  { n: 'når nogen kommer på besøg', a: [['kage', 'bakery/cake'], ['pizza', 'At the Supermarket/pizza'], ['sushi', 'x:sushi'], ['tacos', 'x:taco']], leg: 'Leg, at I får gæster. Byd velkommen, og bær maden frem.' }];
const RETN = { 'om morgenen': ['den morgenmad, I kender', 'om morgenen'], 'til aftensmad': ['den aftensmad, I kender', 'til aftensmad'], 'når vi spiser brød': ['det brød, I kender', 'af brød'], 'når vi spiser frugt': ['den frugt, I kender', 'af frugt'], 'når nogen kommer på besøg': ['den mad, man kan få, når der er gæster', 'når der er gæster'] };
P('K-779', 'Mad, jeg har smagt', ['Hvad har du smagt? Farv ringen under maden.', 'Hvad kan du godt lide? Farv ringe. Tegn noget andet, du godt kan lide.', 'Tegn din yndlingsmad på tallerkenen. Hvad skal der være i? Farv ringe.'],
  'Barnet fortæller om mad, det har smagt og godt kan lide, og lytter til de andre.', 'Jeg fortæller om mad, jeg har smagt.', {
    th: RET,
    b: [(t) => [vaelg(t.a, { cols: 2 })], (t) => [vaelg(t.a, { cols: 4, h: 230, max: 130 }), tegn(446)],
      (t, v) => [tallerken(430), vaelg([[['salt', 'kitchen tools/salt_shaker'], ['et løg', 'vegetables/onion'], ['en tomat', 'vegetables/tomato'], ['ost', 'breakfast/cheese']], [['en gulerod', 'vegetables/carrot'], ['hvidløg', 'vegetables/garlic'], ['en citron', 'fruits/lemon'], ['smør', 'x:smor']], [['mel', 'm:mel'], ['mælk', 'su/mjolkpaket-ensam'], ['honning', 'breakfast/honey'], ['et æg', 'At the Supermarket/egg']], [['yoghurt', 'breakfast/yoghurt'], ['nødder', 'x:hasselnott'], ['en lime', 'fruits/lime'], ['et jordbær', 'fruits/strawberry']], [['en peberfrugt', 'vegetables/bell_pepper'], ['en kartoffel', 'vegetables/potato'], ['ris', 'sachunterricht/risskaal'], ['ærter', 'At the Supermarket/peas']]][v - 1], { cols: 4, h: 230, max: 130 })]],
    leg: (t) => t.leg,
    zo: [(t) => `Tal om ${RETN[t.n][0]}. Barnet farver ringen under alt det, det har smagt. Alle svar er rigtige.`, (t) => `Barnet farver ringene under det, det godt kan lide${(/^når/.test(RETN[t.n][1]) ? ", " : " ") + RETN[t.n][1]}, og tegner noget andet, der ikke er på billederne.`, 'Barnet tegner sin yndlingsmad på tallerkenen og farver ringene under det, der er i den.'],
    tal: 'Hvad dufter godt, synes du? Hvad kan man spise det med?', alder: 'De yngste peger på det, de kender. De ældste spørger en ven og fortæller, hvad vennen godt kan lide.',
    vigtigt: 'Vi siger ikke »ad« til andres mad. Husk allergier, hvis I smager. Spørg ikke, hvem der mangler mad derhjemme. Bliver du bekymret for et barn, så tal med din leder. Pligten til at underrette er stadig din egen.',
    vide: 'Familier, der har lyst, kan give en opskrift eller navnet på en ret med. Det er frivilligt, og børnene bliver ikke spurgt om, hvad de spiser hjemme.',
    m: ['Barnet genkender mad og fortæller, hvad det har smagt.', 'Barnet vælger og tegner noget, det godt kan lide.', 'Barnet fortæller, hvad der er i en ret.'] });
function tallerken(h) { return vrij(() => ({ rows: 0, html: Q.drawBox(V, h, `<div style="display:flex;justify-content:center;align-items:center;width:100%;height:100%">${Q.svgBox(h - 20, h - 20, '0 0 400 400', '<circle cx="200" cy="200" r="190" fill="#FFFFFF" stroke="#3A3530" stroke-width="4"/><circle cx="200" cy="200" r="146" fill="none" stroke="#C9D2DA" stroke-width="3"/>')}</div>`), words: ['tallerken'] })); }

/* ---------------------------------------------------------------- the same rhyme in two languages */
const R = { hus: ['et hus', 'g:hus#roed'], mus: ['en mus', 'forest creatures/mouse'], ben: ['et ben', 'body parts/leg'], sten: ['en sten', 'g:p-sten'], kande: ['en kande', 'kitchen tools/pitcher'], pande: ['en pande', 'kitchen tools/frying_pan'], ko: ['en ko', 'farm animals/cow'], sko: ['en sko', 'clothing/shoe'], kat: ['en kat', 'pets/cat'], hat: ['en hat', 'accessories/sun_hat'], bi: ['en bi', 'su/honungsbi'], ski: ['ski', 'winter/skiing'], trae: ['et træ', 'a:tr'], knae: ['et knæ', 'body parts/knee'], sol: ['en sol', 'weather/sun'], stol: ['en stol', 'classroom/chair'], bil: ['en bil', 'vehicles/car'], pil: ['en pil', 'g:p-pil'], gris: ['en gris', 'farm animals/pig'], ris: ['ris', 'sachunterricht/risskaal'], hest: ['en hest', 'farm animals/horse'], vest: ['en vest', 'clothing/vest'], krone: ['en krone', 'g:p-krone'], kone: ['en kone', 'x:kone'], rose: ['en rose', 'flowers/rose'], pose: ['en pose', 'At the Supermarket/bag'], bog: ['en bog', 'classroom/book'], krog: ['en krog', 'a:krok'], aeg: ['et æg', 'g:p-heltaeg'], skaeg: ['et skæg', 'g:p-skaeg'], lam: ['et lam', 'farm animals/lamb'], kam: ['en kam', 'around the house/comb'], kop: ['en kop', 'kitchen tools/cup'], top: ['en top', 'g:p-top'] };
R.trae = ['et træ', 'g:trae'];
const RIM = [
  { n: 'tysk', a: [['hus', 'mus', 'Haus – Maus', 'haus – maus'], ['kande', 'pande', 'Kanne – Pfanne', 'kanne – fanne'], ['ko', 'sko', 'Kuh – Schuh', 'ku – sju'], ['ben', 'sten', 'Bein – Stein', 'bajn – sjtajn']] },
  { n: 'engelsk', a: [['kat', 'hat', 'cat – hat', 'kæt – hæt'], ['bi', 'ski', 'bee – ski', 'bi – ski'], ['trae', 'knae', 'tree – knee', 'tri – ni'], ['bog', 'krog', 'book – hook', 'bok – hok']] },
  { n: 'svensk', a: [['sol', 'stol', 'sol – stol', 'sol – stol'], ['bil', 'pil', 'bil – pil', 'bil – pil'], ['gris', 'ris', 'gris – ris', 'gris – ris'], ['aeg', 'skaeg', 'ägg – skägg', 'æg – sjæg']] },
  { n: 'norsk', a: [['hest', 'vest', 'hest – vest', 'hest – vest'], ['rose', 'pose', 'rose – pose', 'rose – pose'], ['kop', 'top', 'kopp – topp', 'kop – top'], ['trae', 'knae', 'tre – kne', 'tre – kne']] }];
/* the fifth copy: Danish and Swedish again, with other pairs; no pair stands here that does not rhyme in both languages */
RIM[4] = { n: 'svensk', a: [['hus', 'mus', 'hus – mus', 'hus – mus'], ['lam', 'kam', 'lamm – kamm', 'lam – kam'], ['kande', 'pande', 'kanna – panna', 'kanna – panna'], ['sol', 'stol', 'sol – stol', 'sol – stol']] };
P('K-855', 'Samme rim på to sprog', ['Hvad rimer? Sig ordene, og sæt ring om det, der rimer.', 'Hvilket af de tre ord rimer? Sig dem alle, og sæt ring.', 'Hvad rimer på hinanden? Tegn en streg mellem dem.'],
  'Barnet hører, hvilke ord der rimer på dansk, og opdager, at de samme ord kan rime på et andet sprog.', 'Jeg hører, hvad der rimer, på to sprog.', {
    th: RIM,
    b: [(t) => [to(t.a.slice(0, 3).map(([a, b], i) => ({ say: `Hvad rimer på ${ord(a)}?`, lead: R[a][1], r: R[b], x: [R[t.a[(i + 1) % 3][1]]] })), { free: true })],
      (t) => [to(t.a.slice(0, 3).map(([a, b], i) => ({ say: `Hvad rimer på ${ord(a)}?`, lead: R[a][1], r: R[b], x: [R[t.a[(i + 1) % 3][1]], R[t.a[(i + 2) % 3][1]]] })), { k: 3, free: true })],
      (t) => [par(t.a.map(([a, b]) => ({ l: R[a], r: R[b], say: `Hvad rimer på ${ord(a)}?` })))]],
    leg: ['Sig et ord, og lad børnene finde på et vrøvleord, der rimer: hus, mus, flus.', 'Læg en hat på gulvet. Hver gang I siger noget, der rimer på hat, hopper I.', 'Syng en sang, I kender, og byt et ord ud med et, der rimer.', 'Kast en bold: Den ene siger et ord, og den anden siger et rim.', 'Klap ordene i takt: hus, mus, hus, mus. Sig dem lavt, højt og langsomt.'],
    zo: (t, v, lv) => (t.a.some((q) => q[1] === 'top') ? 'Sig det først: Her er toppen af et bjerg: en top. ' : '') + ['Peg på billedet til venstre, og sig ordet. Sig så de to andre ord højt. Hvilket af dem ender på samme lyd?', 'Sig alle ordene højt, før barnet vælger. Barnet må gerne sige dem efter.', 'Sig ordene i venstre side ét ad gangen. Barnet prøver dem mod ordene til højre og tegner en streg.'][lv - 1],
    facit: (t, v, lv) => `På ${t.n} rimer de også: ${udtal(t, lv).map((q) => q[2]).join(' · ')}.`,
    tal: 'Hvad rimer på dit navn? Hvilket rim lyder sjovest?', alder: 'De yngste leger med lyden uden at vælge. De ældste finder et tredje ord, der rimer.',
    vide: (t, v, lv) => `Sådan siges de omtrent på ${t.n}: ${udtal(t, lv).map((q) => q[3]).join(' · ')}. Led også efter rim på andre sprog, I kender.`,
    m: ['Barnet hører, hvilket af to ord der rimer.', 'Barnet finder rimet blandt tre ord.', 'Barnet finder fire par, der rimer.'] });
function udtal(t, lv) { return t.a.slice(0, lv === 3 ? 4 : 3); }   // the pairs that stand on this level
function ord(k) { return R[k][0].replace(/^(en|et) /, ''); }

/* ---------------------------------------------------------------- my hook, my picture */
const TEGNX = { sol: ['en sol', 'weather/sun'], and: ['en and', 'farm animals/duck'], bil: ['en bil', 'vehicles/car'], stj: ['en stjerne', 'christmas/star'], fisk: ['en fisk', 'pets/fish'], hjerte: ['en nøgle', 'around the house/key'], blad: ['et blad', 'spring/leaf'], baad: ['en båd', 'beach/sailboat'], kat: ['en kat', 'pets/cat'], aeble: ['et æble', 'fruits/apple'], maane: ['en måne', 'camping/moon'], snegl: ['en snegl', 'spring/snail'], tog: ['et tog', 'toys/train'], blomst: ['en blomst', 'spring/tulip'], bi: ['en bi', 'su/honungsbi'], ugle: ['en ugle', 'forest creatures/owl'] };
const krog = (k) => [`krogen med ${TEGNX[k][0]}`, `g:p-krog#${TEGNX[k][1]}`];
P('K-149', 'Min krog og mit billede', ['Hvor er krogen med det samme billede? Sæt ring om den.', 'Hvor skal tingene hænge? Tegn en streg til krogen med det samme billede.', 'Tegn dit eget billede ved krogen. Tegn også det, der hænger på den.'],
  'Barnet finder den krog, der har dets eget billede, og ved, hvor det skal hænge sit tøj.', 'Jeg finder min egen krog.', {
    th: [['sol', 'and', 'bil', 'stj'], ['fisk', 'hjerte', 'kat', 'blad'], ['baad', 'aeble', 'maane', 'snegl'], ['tog', 'blomst', 'bi', 'ugle'], ['stj', 'fisk', 'snegl', 'blomst']],
    b: [(t) => [to(t.slice(0, 3).map((k, i) => ({ say: `Mit billede er ${TEGNX[k][0]}. Hvor er min krog?`, lead: TEGNX[k][1], r: krog(k), x: [krog(t[(i + 1) % 3])] })), { free: true })],
      (t) => [par(t.map((k, i) => ({ l: [`${['en jakke', 'en hue', 'en rygsæk', 'en halsedisse'][i]} med ${TEGNX[k][0]}`, `g:p-tojm#${i}.${TEGNX[k][1]}`], r: krog(k), say: `Mit billede er ${TEGNX[k][0]}.` })))],
      (t, v) => [garderobe(v)]],
    leg: ['Gå på jagt i garderoben: Hvem kan finde sin egen krog med den ene hånd på ryggen?', 'Leg gemmeleg med hue: Den voksne hænger en hue på en forkert krog. Hvor skal den hænge?', 'Gå rundt i garderoben med en lommelygte, og lys på jeres eget billede.', 'Sig hej til hver krog: Hej, sol. Hej, båd. Hvem bor her?', 'Løb ud i garderoben, rør ved din krog, og løb tilbage.'],
    zo: ['Se på billedet til venstre, og sig, hvad det er. Barnet finder krogen med det samme billede.', 'Barnet ser på det lille billede på tøjet og tegner en streg til krogen.', 'Barnet tegner sit eget billede i cirklen og sin jakke eller taske på krogen. Hæng arket ved barnets plads.'],
    tal: 'Hvad er dit billede? Hvem har krogen ved siden af dig?', alder: 'De yngste får vist deres krog hver morgen den første uge. De ældste viser en ny, hvor tingene hører til.',
    vigtigt: (t, v) => (v === 3 ? 'Batterirummet i lygten skal være skruet fast. Kan et barn have slugt et knapbatteri, skal det straks på skadestuen.' : ''),
    vide: 'Et fast billede gør barnet trygt og selvstændigt. Brug det samme billede på krogen, skuffen og drikkedunken.',
    m: ['Barnet finder to billeder, der er ens.', 'Barnet finder et lille billede på tøjet og den krog, det passer til.', 'Barnet vælger og tegner sit eget kendetegn.'] });
function garderobe(v) { return vrij(() => ({ rows: 0, html: `<div class="vk-draw" data-dk-box data-vk-draw="1" style="display:flex;justify-content:center;width:${V}px;height:690px;flex-shrink:0;border-style:solid">${Q.svgBox(560, 676, '0 0 560 676', `<rect x="20" y="230" width="520" height="34" rx="6" fill="#D9A86C" stroke="#3A3530" stroke-width="4"/><circle cx="280" cy="${116}" r="100" fill="#FFFFFF" stroke="#F2784B" stroke-width="5" stroke-dasharray="12 9"/>` + ['M280,248 V320 Q280,352 312,352 Q338,352 338,322', 'M280,248 V316 M280,316 Q280,344 252,344 M280,316 Q280,344 308,344', 'M280,248 V340 Q280,366 254,366 Q232,366 232,340', 'M280,248 V330 M250,330 H310', 'M280,248 V300 Q280,340 320,336 Q344,330 340,300'][v - 1].split('|').map((d) => `<path d="${d}" fill="none" stroke="#3A3530" stroke-width="17" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#9AA4AE" stroke-width="10" stroke-linecap="round"/>`).join('') + '<path d="M40,632 H520" stroke="#3A3530" stroke-width="4"/>')}</div>`, words: ['garderobe' + v] })); }
void se; void felter; void T;
module.exports = LIST;

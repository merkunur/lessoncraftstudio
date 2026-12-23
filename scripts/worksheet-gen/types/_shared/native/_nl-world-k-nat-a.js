/**
 * _nl-world-k-nat-a.js: the Dutch groep 2 pages of batch nl-world-k, natuur en techniek, part a: herfst, van het land, licht en
 * donker. One entry: p(type, mode, title, [the instruction on level 1, 2, 3], the skill sentence, the page). The words stand in
 * data/sach/nl-world-k.js, the drawings in _nl-world-k-art.js, the blocks in _nl-world-k-kit.js.
 */
'use strict';
const K = require('./_nl-world-k-kit.js');
const { kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, eigen, teken, vrij, wissel, add, pic, cell, wOf, V } = K;
add(require('../../../data/sach/nl-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, doel, spec, nieuw) => LIST.push({ id, mode, title, lv, doel, spec: { doel, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ================================================================ 1. herfst */
const BLAD = ['bEik', 'bBeuk', 'bLinde', 'bKastanje', 'bBerk', 'bEsdoorn'], VRUCHT = ['eikel', 'kastanje', 'beukennoot', 'walnoot', 'vleugel', 'lindevrucht'], ANDERS = ['veer', 'steentje', 'slakkenhuis', 'vliegenzwam', 'mos'];
/** a leaf and a fruit are announced with the same words, so the child looks to tell which it is */
const VAN = { bEik: 'de eik', bBeuk: 'de beuk', bLinde: 'de linde', bKastanje: 'de kastanjeboom', bBerk: 'de berk', bEsdoorn: 'de esdoorn', eikel: 'de eik', kastanje: 'de kastanjeboom', beukennoot: 'de beuk', walnoot: 'de walnotenboom', vleugel: 'de esdoorn', lindevrucht: 'de linde' };
const komt = (l) => l.map((t) => ({ t, say: `Dit komt van ${VAN[t]}.` }));
p('K-745', 'herfst', 'Herfstwandeling: wat hebben we gevonden?',
  ['Is het een blad of een vrucht? Kleur het rondje.', 'Een blad, een vrucht of iets anders? Kleur het rondje.', 'Welk blad hoort bij welke vrucht? Trek een lijn. Teken wat jij vond.'],
  'Herfstvondsten bekijken en sorteren: bladeren, vruchten en andere dingen.',
  {
    letop: 'Niets in de mond: een wilde kastanje is giftig om te eten. Blijf van paddenstoelen af en was na de wandeling samen de handen.',
    lv: [
      { zo: 'Ga eerst naar buiten met een mandje en leg de vondsten in de kring. Zeg van welke boom het plaatje komt. Het kind kijkt: is dit een blad of een vrucht? Het kleurt het rondje eronder.',
        b: [tabel({ n: 6, h: 690, kop: [['blad', 'blad', 'o:feuilles'], ['vrucht', 'vrucht', 'o:graines-arbre']], bak: [komt(BLAD), komt(VRUCHT)] })],
        praat: 'Wat zit er in een vrucht? Wat gebeurt er als een eekhoorn een eikel verstopt en hem vergeet?' },
      { zo: 'De derde kolom is voor alles wat geen blad en geen vrucht is. Het kind kleurt één rondje per rij en vertelt waarom.',
        b: [tabel({ n: 6, h: 690, kop: [['blad', 'blad', 'o:feuilles'], ['vrucht', 'vrucht', 'o:graines-arbre'], ['anders', 'iets anders', 'o:trouvailles']], bak: [komt(BLAD), komt(VRUCHT), ANDERS] })],
        praat: 'Van wie is de veer? En wie woonde er in het slakkenhuis?' },
      { zo: 'Leg echte bladeren en vruchten neer en zoek eerst samen de paren. Noem de boom van het blad; het kind zoekt wat er onder die boom ligt en trekt een lijn van stip naar stip. Onderaan tekent het zelf een vondst.',
        b: [lijn({ n: 3, h: 440, picMax: 130, paren: [{ l: 'bEik', r: 'eikel', say: 'Dit blad komt van de eik.' }, { l: 'bBeuk', r: 'beukennoot', say: 'Dit blad komt van de beuk.' }, { l: 'bKastanje', r: 'kastanje', say: 'Dit blad heeft de vorm van een hand.' }, { l: 'bLinde', r: 'lindevrucht', say: 'Dit blad lijkt op een hart. Het komt van de linde.' }, { l: 'bEsdoorn', r: 'vleugel', say: 'Dit blad komt van de esdoorn. De zaadjes draaien rond als ze vallen.' }, { l: 'dennentak', r: 'dennenappel', say: 'Deze boom heeft lange naalden. Het is een den.' }] }), teken({ h: 230 })],
        praat: 'Welke boom staat er bij onze school? Wat laat hij vallen?' },
    ],
  });

const SEI = [['herfst', 'automne'], ['winter', 'hiver'], ['lente', 'printemps'], ['zomer', 'ete']], BOOM = { kastanje: ['de kastanjeboom', 'marronnier'], appel: ['de appelboom', 'pommier'] };
add(Object.fromEntries(Object.entries(BOOM).flatMap(([b, [w, t]]) => SEI.map(([s, f]) => [`${b}-${s}`, [`${w} in de ${s}`, `t:${t}-${f}`]]))));
const boom = (b, s, more) => ({ say: `Het is ${s}. Hoe ziet ${BOOM[b][0]} er nu uit?`, r: `${b}-${s}`, x: SEI.filter((q) => q[0] !== s).map((q) => `${b}-${q[0]}`), ...more });
p('K-962', 'boom', 'Onze boom in de herfst, winter, lente en zomer',
  ['Kijk naar het weer. Welke boom hoort erbij? Omcirkel hem.', 'De herfst is nummer 1. Wat komt daarna? Schrijf 2, 3 en 4.', 'Luister goed. Welke boom is het? Omcirkel hem. Teken onze boom.'],
  'Een boom door het jaar volgen en zien wat er per seizoen verandert.',
  {
    zonder: ['lov'],
    lv: [
      { zo: 'Kies met de groep een boom bij de school. Ga er elk seizoen naartoe en maak steeds een foto. Zeg het seizoen van de rij; het kind kijkt naar het plaatje links en omcirkelt de boom die daarbij past.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 176, free: true, namen: false, bank: SEI.flatMap(([s, f], i) => [boom('kastanje', s, { lead: `s:${f}#${i}`, g: s }), boom('appel', s, { lead: `s:${f}#${i + 3}`, g: s })]) })],
        praat: 'Hoe ziet onze boom er vandaag uit? Wat is er veranderd sinds de vorige keer?' },
      { zo: 'Het schooljaar begint bijna in de herfst: die heeft al nummer 1. Het kind zoekt de winter, de lente en de zomer en schrijft 2, 3 en 4. Vraag daarna wat er na de zomer komt.',
        b: [orde({ cols: 2, h: 690, given: 1, rijen: Object.values(BOOM).map(([, t]) => SEI.map(([s, f]) => ({ w: 'de ' + s, p: `t:${t}-${f}` }))) })],
        praat: 'Waarom begint het na de zomer weer opnieuw?' },
      { zo: 'Lees de hele zin voor en laat het kind daarna pas zoeken. Het moet twee dingen onthouden: welke boom en welk seizoen. Onderaan tekent het de boom bij de school zoals hij er nu uitziet.',
        b: [kies({ n: 3, k: 4, h: 440, picMax: 126, free: true, namen: false, bank: [
          { say: 'Er hangen rode appels aan. Sommige zijn al gevallen.', r: 'appel-herfst', x: ['appel-lente', 'appel-winter', 'kastanje-herfst', 'kastanje-zomer'] },
          { say: 'De bladeren zijn bruin en de kastanjes vallen op de grond.', r: 'kastanje-herfst', x: ['appel-herfst', 'kastanje-winter', 'kastanje-zomer', 'appel-zomer'] },
          { say: 'De boom staat vol roze en witte bloesem. Later komen daar appels.', r: 'appel-lente', x: ['kastanje-lente', 'appel-zomer', 'appel-winter', 'kastanje-herfst'] },
          { say: 'De witte bloemen staan rechtop, net kaarsjes.', r: 'kastanje-lente', x: ['appel-lente', 'kastanje-zomer', 'kastanje-winter', 'appel-herfst'] },
          { say: 'De stam is recht en de takken zijn kaal. De knoppen wachten op de lente.', r: 'kastanje-winter', x: ['appel-winter', 'kastanje-herfst', 'appel-lente'] },
          { say: 'De stam staat scheef en er zit geen blad meer aan de takken.', r: 'appel-winter', x: ['kastanje-winter', 'appel-herfst', 'kastanje-lente'] },
        ] }), teken({ h: 230 })],
        weten: 'Een kale boom is niet dood. De knoppen voor het nieuwe blad zitten al in de winter aan de takken: ga er samen naar kijken.',
        praat: 'Wat denk je: hoe ziet onze boom er de volgende keer uit?' },
    ],
  });

add({ zVogel: ['een vogel', 'su/amsel'], zBlad: ['een gekleurd blad', 'o:erable'], hBlad: ['ritselende bladeren', 'o:feuilles'], hVogel: ['een zingende vogel', 'n:roodborst'], hRegen: ['regen', 'weather/rainy'], hWind: ['de wind', 'n:wind'], hSpecht: ['een kloppende specht', 'birds 2/woodpecker'], hBlaf: ['een blaffende hond', 'pets/dog'], vSchors: ['ruwe schors', 'o:in-rugueux'], vNat: ['natte aarde', 'o:jordhog'], rDen: ['een dennentak', 'su/tannenzweig'], rAarde: ['natte bosgrond', 'o:jordhog'], rBladeren: ['een hoop bladeren', 'su/lovhog'], rBloem: ['een bloem', 'su/pflanze-rotklee'], rGras: ['gras', 'spring/grass'], rHars: ['een doorgezaagde boomstam', 'camping/log'], zWolk: ['wolken', 'weather/cloudy'], zWater: ['een sloot', 'n:slootje'], hSloot: ['een kwakende eend', 'farm animals/duck'] });
const OOG = { lead: 'x:oog', say: 'Wat zag je?', o: ['web', 'vliegenzwam', 'zBlad', 'zVogel', 'eekhoorn', 'zWolk', 'slakkenhuis', 'zWater'] }, OOR = { lead: 'x:oor', say: 'Wat hoorde je?', o: ['hBlad', 'hVogel', 'hRegen', 'hWind', 'hBlaf', 'hSpecht', 'hSloot'] }, HAND = { lead: 'x:hand', say: 'Wat voelde je?', o: ['kastanje', 'vSchors', 'mos', 'steentje', 'vNat', 'veer', 'dennenappel'] }, NEUS = { lead: 'x:neus', say: 'Wat rook je?', o: ['rDen', 'rAarde', 'rBladeren', 'rBloem', 'rGras', 'rHars'] };
p('K-998', 'zintuigen', 'Natuurwandeling: wat zie, hoor, voel en ruik je?',
  ['Kleur het rondje bij wat je zag of voelde. Teken het mooiste.', 'Kleur wat je echt zag, hoorde, voelde of rook. Teken het mooiste.', 'Wat zag, hoorde, voelde en rook je? Teken het. Teken ook onze natuurkring.'],
  'Buiten al je zintuigen gebruiken en vertellen wat je het mooist vindt.',
  {
    letop: 'We proeven buiten niets. Trek geen planten uit de grond en laat dieren en hun huisjes met rust.',
    lv: [
      { zo: 'Neem de bladen en een klembord mee naar het park of het bos. Sta stil en kijk; voel daarna met je handen. Het kind kleurt het rondje bij wat het echt heeft gezien of gevoeld. In het grote vak tekent het zijn mooiste vondst.',
        b: [eigen({ rijen: [OOG, HAND], h: 330, picMax: 104 }), teken({ h: 344 })], key: 'Alles wat het kind heeft gevonden is goed.', praat: 'Wat vond jij het mooist? Waarom?' },
      { zo: 'Doe buiten één minuut je ogen dicht en luister. Voel, ruik en kijk daarna. Lees de vraag van de rij; het kind kleurt een rondje bij elk plaatje dat klopt voor vandaag. Terug in de klas tekent het de mooiste vondst.',
        b: [eigen({ rijen: [OOG, OOR, HAND, NEUS], h: 510, picMax: 82 }), teken({ h: 168 })], key: 'Alles wat het kind heeft gemerkt is goed. Een rij zonder rondje mag ook.', praat: 'Wat hoorde je toen je ogen dicht waren? Kon je ook ruiken dat het herfst is?' },
      { zo: 'In het lege vak van elke rij tekent het kind iets wat niet op het blad staat. Leg daarna samen een natuurkring van bladeren, takjes en stenen op de grond. In het grote vak tekent het kind die kring na.',
        b: [eigen({ rijen: [OOG, OOR, HAND, NEUS], k: 2, leeg: true, h: 490, picMax: 84 }), teken({ h: 190 })], key: 'Alles wat het kind heeft gemerkt is goed.', praat: 'Welke vorm heeft onze natuurkring? Wat gebeurt ermee als het gaat waaien?' },
    ],
  });

const SLAAPT = ['egel', 'vleermuis', 'kikker', 'slak', 'salamander'], TREKT = ['zwaluw', 'koekoek', 'grutto'], BLIJFT = ['eekhoorn', 'koolmees', 'haas', 'merel', 'vos', 'konijn'];
p('K-963', 'winterklaar', 'De winter komt: wat doen de dieren?',
  ['Luister. Welk dier is het? Omcirkel het.', 'Slaapt het, vliegt het weg of blijft het wakker? Kleur het rondje.', 'Luister naar de vraag. Omcirkel het goede nummer. Teken een dier in de winter.'],
  'Vertellen hoe dieren de winter doorkomen: slapen, wegtrekken of blijven.',
  {
    zonder: ['lov'],
    lv: [
      { zo: 'Lees de zin en noem de drie dieren van de rij. Het kind omcirkelt het dier dat bij de zin past.',
        b: [kies({ n: 4, h: 690, picMax: 138, bank: [
          { say: 'Dit dier slaapt de hele winter, opgerold onder een hoop bladeren.', r: 'egel', x: ['koolmees', 'vos', 'koe', 'konijn'] }, { say: 'Dit dier vliegt voor de winter naar Afrika.', r: 'zwaluw', x: ['kip', 'koolmees', 'egel', 'merel'] },
          { say: 'Dit dier heeft nootjes verstopt. Het zoekt ze op als het honger heeft.', r: 'eekhoorn', x: ['zwaluw', 'kikker', 'kip', 'hond'] }, { say: 'Dit dier slaapt ondersteboven, in een koele kelder of een grot.', r: 'vleermuis', x: ['merel', 'schaap', 'hond', 'koolmees'] },
          { say: 'Dit dier kruipt in zijn huisje en maakt de deur dicht met slijm.', r: 'slak', x: ['haas', 'paard', 'merel', 'kat'] }, { say: 'Dit dier zoekt ook in de sneeuw naar muizen.', r: 'vos', x: ['kikker', 'geit', 'schaap', 'slak'] },
          { say: 'Dit dier komt naar het voederhuisje in de tuin.', r: 'koolmees', x: ['koekoek', 'koe', 'egel', 'kikker'] }, { say: 'Dit dier slaapt onder de modder in de sloot of onder een stapel hout.', r: 'kikker', x: ['uil', 'schaap', 'hond', 'kip'] },
        ] })],
        praat: 'Wat doen wij als het koud wordt?' },
      { zo: 'Noem het dier en laat het kind eerst raden. Help met een vraag: vindt dit dier in de winter nog eten? Het kind kleurt één rondje per rij.',
        b: [tabel({ n: 6, h: 690, sizes: [[2, 2, 2], [2, 1, 3], [1, 2, 3]], headH: 124, colPx: 78, kop: [['slaapt', 'het slaapt', 'o:h-dort'], ['trekt', 'het trekt weg', 'o:h-part'], ['blijft', 'het blijft wakker', 'o:h-reste']], bak: [SLAAPT, TREKT, BLIJFT] })],
        weten: 'De eekhoorn slaapt in de winter vaak uit, maar hij houdt geen winterslaap.',
        praat: 'Een zwaluw eet vliegjes en muggen. Waarom kan hij hier in de winter niet blijven?' },
      { zo: 'Lees de vraag en de drie antwoorden, bij elk antwoord een vinger. Het kind omcirkelt het nummer en legt uit waarom. Daarna tekent het een dier op zijn winterplek.',
        b: [hoor({ n: 4, h: 500, leadW: 130, bank: [
          { v: 'Waarom eet de egel in de herfst zo veel?', r: 'omdat hij in de winter niets eet', x: ['omdat hij een lange reis naar Afrika gaat maken', 'omdat hij dan harder kan lopen'], lead: 'su/igel' },
          { v: 'Waarom gaat de zwaluw weg?', r: 'hier zijn dan bijna geen insecten om te eten', x: ['ze wil een nieuw nest bouwen', 'ze kan niet tegen de zon'], lead: 'birds 2/swallow' },
          { v: 'Waarom verstopt de eekhoorn eikels en noten?', r: 'dan heeft hij eten in de winter', x: ['hij wil dat er nieuwe bomen groeien', 'hij speelt verstoppertje met de vogels'], lead: 'su/ekorre' },
          { v: 'Hoe blijft de koolmees warm?', r: 'ze zet haar veertjes op', x: ['ze slaapt de hele winter onder de bladeren', 'ze kruipt bij de egel'], lead: 'o:talgoxe' },
          { v: 'Je vindt een slapende egel onder de bladeren. Wat doe je?', r: 'ik laat hem slapen en raak hem niet aan', x: ['ik neem hem mee naar binnen', 'ik maak hem wakker en geef hem eten'], lead: 'o:h-dort' },
          { v: 'Hoe blijft de haas warm?', r: 'hij krijgt een dikkere vacht', x: ['hij slaapt tot het lente is', 'hij vliegt naar een warm land'], lead: 'su/hare' },
          { v: 'Waarom hangen wij in de winter vetbollen op?', r: 'dan vinden de vogels genoeg eten', x: ['dan ziet de boom er mooi uit', 'dan komen de zwaluwen terug'], lead: 'w:talgboll' },
          { v: 'Hoe vliegen kraanvogels naar het zuiden?', r: 'met een hele groep bij elkaar', x: ['ze gaan ieder apart, op een andere dag', 'ze vliegen alleen als het regent'], lead: 'su/kranich' },
        ] }), teken({ h: 170 })],
        praat: 'Hoe kunnen we de dieren bij de school helpen? Denk aan een hoop bladeren in een hoek, water en vogelvoer.' },
    ],
  });

/* ================================================================ 2. van het land op je bord */
const ONDER = ['wortel', 'aardappel', 'biet', 'radijs', 'pastinaak', 'ui'], PLANT = ['tomaat', 'pompoen', 'sperzieboon', 'aubergine', 'paprika', 'komkommer', 'aardbei', 'doperwt'], AANBOOM = ['appel', 'peer', 'pruim', 'kers', 'perzik', 'walnoot', 'vijg'];
p('K-964', 'waargroeit', 'Oogst: waar groeide het?',
  ['Onder de grond of aan een boom? Kleur het rondje.', 'Onder de grond, aan een plant of aan een boom? Kleur het rondje.', 'Welke groeit op een andere plek dan de rest? Omcirkel hem.'],
  'Vertellen waar groente en fruit groeien: onder de grond, aan een plant of boom.',
  {
    lv: [
      { zo: 'Laat als het kan een echte wortel met loof zien. Noem het plaatje van de rij; het kind kleurt het rondje onder de goede plek.',
        b: [tabel({ n: 5, h: 690, headH: 130, colPx: 88, kop: [['onder', 'onder de grond', 'o:sousterre'], ['boom', 'aan een boom', 'o:surarbre']], bak: [ONDER, AANBOOM] })],
        praat: 'Hoe oogst je een wortel? En hoe pluk je een peer?' },
      { zo: 'De middelste kolom is voor de planten in de moestuin en de kas: daar pluk je de vrucht van een lage plant. Noem het plaatje; het kind kleurt één rondje.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 80, kop: [['onder', 'onder de grond', 'o:sousterre'], ['plant', 'aan een plant', 'o:surplante'], ['boom', 'aan een boom', 'o:surarbre']], bak: [ONDER, PLANT, AANBOOM] })],
        praat: 'Wat heb jij zelf weleens geplukt of uit de grond getrokken?' },
      { zo: 'Noem de vier plaatjes van de rij en denk samen na: waar groeit elk van de vier? Drie groeien op dezelfde plek, één niet. Het kind omcirkelt die ene en legt uit waarom.',
        b: [kies({ n: 4, k: 4, h: 690, picMax: 112, bank: [
          { r: 'wortel', x: ['appel', 'peer', 'kers'], key: 'de wortel groeit onder de grond, de rest aan een boom' }, { r: 'tomaat', x: ['biet', 'radijs', 'pastinaak'], key: 'de tomaat groeit aan een plant, de rest onder de grond' },
          { r: 'pruim', x: ['pompoen', 'sperzieboon', 'komkommer'], key: 'de pruim groeit aan een boom, de rest aan een plant' }, { r: 'aardappel', x: ['aubergine', 'paprika', 'doperwt'], key: 'de aardappel groeit onder de grond, de rest aan een plant' },
          { r: 'aardbei', x: ['perzik', 'vijg', 'walnoot'], key: 'de aardbei groeit aan een plant, de rest aan een boom' }, { r: 'radijs', x: ['walnoot', 'vijg', 'pruim'], key: 'de radijs groeit onder de grond, de rest aan een boom' },
          { r: 'kers', x: ['tomaat', 'aardbei', 'paprika'], key: 'de kersen groeien aan een boom, de rest aan een plant' }, { r: 'pompoen', x: ['aardappel', 'wortel', 'ui'], key: 'de pompoen groeit aan een plant, de rest onder de grond' },
          { r: 'peer', x: ['ui', 'biet', 'wortel'], key: 'de peer groeit aan een boom, de rest onder de grond' }, { r: 'komkommer', x: ['appel', 'perzik', 'kers'], key: 'de komkommer groeit aan een plant, de rest aan een boom' },
        ].map((x) => ({ say: 'Welke groeit op een andere plek dan de rest?', ...x })) })],
        praat: 'En sla? Die snijd je vlak boven de grond af. Bij welke groep zou jij hem doen?' },
    ],
  });

add({ kmLopen: ['de koe in de wei', 'farm animals/cow'], appelboom: ['de appelboom', 't:pommier-automne'], korenveld: ['het graan op het land', 'a:falt'], aardbeiplant: ['de aardbeienplant', 'w:smultron'], aardappelveld: ['de aardappelplant', 'x:aardappelplant'], bijen: ['de bij', 'su/honungsbi~2'], winkel: ['de winkel', 'n:supermarkt'], fabriek: ['de fabriek', 'n:fabriek'], doosEieren: ['de eierdoos', 'o:boiteoeufs'], koelk: ['de koelkast', 'o:congelo'], bakkerij: ['de bakker', 'occupations/baker'] });
const MELK4 = [{ w: 'de koe in de wei', p: 'x:koewei' }, { w: 'de koe wordt gemolken', p: 'm:melking' }, { w: 'de melkwagen', p: 'm:melkebil' }, { w: 'een glas melk op tafel', p: 'x:melktafel' }], BROOD4 = [{ w: 'het graan op het land', p: 'x:graanveld' }, { w: 'de molenaar maalt er meel van', p: 'n:molenaar' }, { w: 'de bakker bakt het brood', p: 'x:bakker' }, { w: 'een boterham op je bord', p: 'x:boterhamtafel' }], MOES4 = [{ w: 'de appels aan de boom', p: 'x:appelboom' }, { w: 'de appels worden geplukt', p: 'x:appelpluk' }, { w: 'de stukjes appel koken in de pan', p: 'x:moespan' }, { w: 'een bakje appelmoes', p: 'x:moesbak' }];
const drie = (l) => [l[0], l[2], l[3]];
const BEGIN = (w, r, x) => ({ say: w[2], lead: w[1], r, x, key: `${w[0]}: ${wOf(r)}` });
const BEGINNEN = [BEGIN(['kaas', 'n:kaas', 'Waar begint kaas?'], 'kmLopen', ['winkel', 'fabriek', 'kip', 'appelboom']), BEGIN(['ei', 'At the Supermarket/egg', 'Waar begint een ei?'], 'kip', ['doosEieren', 'winkel', 'kmLopen', 'korenveld']), BEGIN(['appelmoes', 'o:compote', 'Waar begint appelmoes?'], 'appelboom', ['fabriek', 'kmLopen', 'winkel', 'aardappelveld']), BEGIN(['brood', 'At the Supermarket/bread', 'Waar begint brood?'], 'korenveld', ['bakkerij', 'winkel', 'kip', 'aardbeiplant']), BEGIN(['friet', 'At the Supermarket/french_fries', 'Waar begint friet?'], 'aardappelveld', ['fabriek', 'winkel', 'appelboom', 'kip']), BEGIN(['aardbeienjam', 'breakfast/jam', 'Waar begint aardbeienjam?'], 'aardbeiplant', ['winkel', 'fabriek', 'korenveld', 'kmLopen']), BEGIN(['yoghurt', 'breakfast/yoghurt', 'Waar begint yoghurt?'], 'kmLopen', ['koelk', 'fabriek', 'appelboom', 'kip']), BEGIN(['honing', 'breakfast/honey', 'Waar begint honing?'], 'bijen', ['winkel', 'koelk', 'kip', 'fabriek']), BEGIN(['boter', 'breakfast/butter', 'Waar begint boter?'], 'kmLopen', ['winkel', 'koelk', 'aardappelveld', 'korenveld']), BEGIN(['chips', 'At the Supermarket/potato_chips', 'Waar beginnen chips?'], 'aardappelveld', ['fabriek', 'winkel', 'kip', 'aardbeiplant'])];
p('K-094', 'boerderij', 'Van het land op je bord: waar begint het?',
  ['Wat komt eerst? Schrijf 1, 2 en 3. Teken jezelf aan tafel.', 'Schrijf 1, 2, 3 en 4. Waar begint het eten? Omcirkel.', 'Schrijf 1 tot en met 4. Waar begint elk eten? Omcirkel.'],
  'Eten volgen van dier of plant tot op tafel en vertellen waar het begint.',
  {
    letop: 'Vraag vooraf naar allergieën als u iets laat proeven. Melk recht van de boerderij wordt eerst gekookt.',
    weten: 'De fabriek maakt zelf geen eten uit het niets: ze werkt met melk, graan of appels die een dier of een plant heeft gegeven.',
    lv: [
      { zo: 'Vertel samen bij elk plaatje wat er gebeurt. Het kind zoekt wat eerst komt en schrijft 1, 2 en 3 in de vakjes.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [drie(MELK4), drie(BROOD4), drie(MOES4)] })], key: 'In het lege vak tekent het kind zichzelf, etend of drinkend.', praat: 'Wat heb jij vandaag gegeten? Kwam dat van een dier of van een plant?' },
      { zo: 'Het kind nummert eerst de vier plaatjes. Kijk daarna naar het eten links op de rij: van welk dier of welke plant komt het? De winkel en de fabriek zijn nooit het begin.',
        b: [orde({ cols: 4, h: 230, rijen: [MELK4, BROOD4, MOES4] }), kies({ n: 2, h: 440, leadW: 170, picMax: 138, free: true, namen: false, bank: BEGINNEN.filter((q) => /^(kaas|ei|appelmoes|brood):/.test(q.key)) })], praat: 'Wie werken er allemaal voordat de melk in jouw glas zit?' },
      { zo: 'Het kind nummert de vier plaatjes en vertelt het verhaal. Bij elke rij daaronder denkt het zelf terug: waar begon dit eten?',
        b: [orde({ cols: 4, h: 190, rijen: [BROOD4, MOES4, MELK4] }), kies({ n: 4, h: 500, leadW: 140, picMax: 104, free: true, namen: false, bank: BEGINNEN.filter((q) => !/^(kaas|ei|appelmoes|brood):/.test(q.key)) })], praat: 'Bedenk samen nog een ander eten. Waar begint het?' },
    ],
  }, { slug: 'farm-chain', name: 'From the Farm to the Table: Where Does It Start?' });

const DEEG = [{ w: 'het deeg uitrollen', p: 's:p1' }, { w: 'koekjes uitsteken', p: 'a:p2' }, { w: 'de koekjes op de bakplaat', p: 'a:p3' }, { w: 'een volwassene bakt ze in de oven', p: 'a:p4' }], PANK = [{ w: 'meel, melk en eieren klaarzetten', p: 'x:pk1' }, { w: 'het beslag roeren', p: 'x:pk2' }, { w: 'een volwassene bakt de pannenkoek', p: 'x:pk3' }, { w: 'de pannenkoek opeten', p: 'x:pk4' }];
add({ suiker: ['een pak suiker', 'x:suikerpak'], uitsteker: ['een uitsteekvormpje', 'kitchen tools/cookie_cutter'], bakplaat: ['een bakplaat', 'kitchen tools/cookie_sheet'], oven: ['een oven', 'around the house/oven'], ovenwant: ['een ovenwant', 'kitchen tools/oven_mitt'], schort: ['een schort', 'kitchen tools/apron'], koekje: ['een koekje', 'bakery/cookie'] });
p('K-987', 'bakken', 'Samen bakken: wat doen we eerst?',
  ['Wat doen we eerst? Schrijf 1, 2 en 3. Teken wat jij wilt bakken.', 'Zet het recept op volgorde. Schrijf 1, 2, 3 en 4.', 'Schrijf 1 tot en met 4. Omcirkel daarna wat je nodig hebt.'],
  'De stappen van een recept op volgorde zetten en erover vertellen.',
  {
    letop: 'Eerst handen wassen, dan het schort aan. Vraag naar allergieën. Niemand snoept van rauw deeg: daar zit rauw meel in, en soms rauw ei. Alleen een volwassene komt bij de hete oven of de pan.',
    lv: [
      { zo: 'Bak eerst echt samen, of speel het in de huishoek met klei. Vertel bij elk plaatje wat de kinderen doen. Het kind schrijft 1, 2 en 3.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [DEEG.slice(0, 3), PANK.slice(1), DEEG.slice(1)] })], key: 'In het lege vak tekent het kind wat het zelf graag zou bakken.', praat: 'Hoe voelt deeg? Wat ruik je als het in de oven zit?' },
      { zo: 'Dek het blad eerst af en vraag: hoe ging het ook alweer? Het kind zet de vier plaatjes op volgorde en vertelt met: eerst, dan, daarna, als laatste.',
        b: [orde({ cols: 2, h: 690, rijen: [DEEG, PANK] })], praat: 'Wat gebeurt er als je een stap overslaat?' },
      { zo: 'Het kind nummert de stappen. Daaronder omcirkelt het alles wat je voor koekjes bakken nodig hebt; er staan ook dingen bij die niet in de keuken horen.',
        b: [orde({ cols: 2, h: 400, rijen: [DEEG] }), alle({ need: 4, n: 8, cols: 4, h: 300, picMax: 128, say: 'Wat heb je nodig om koekjes te bakken?', ja: ['meel', 'boter', 'suiker', 'kom', 'deegroller', 'uitsteker', 'bakplaat', 'oven'], nee: ['hamer', 'gieter', 'bezem', 'tandenborstel', 'zaklamp', 'kam', 'schroevendraaier', 'paraplu'] })],
        praat: 'Welke taak zou jij willen doen? En wie ruimt er op?' },
    ],
  });

add(Object.fromEntries([2, 3, 4, 5, 6, 7].map((n) => ['borden' + n, [`${['', '', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven'][n]} borden`, `x:borden#${n}`]])));
const WAARMEE = [['soep', 'lepel', 'Waarmee eet je soep?', 'm:sspis', ['vork', 'schaar', 'mes', 'liniaal']], ['friet', 'vork', 'Waarmee prik je een frietje?', 'At the Supermarket/french_fries', ['lepel', 'garde', 'kwast']], ['water', 'glas', 'Waar drink je water uit?', 'o:robinet', ['bord', 'vork', 'pan', 'emmer']], ['boterham', 'mes', 'Waarmee smeer je boter op je boterham?', 'w:smorfast', ['vork', 'schaar', 'garde', 'hamer']], ['handen', 'zeep', 'Wat gebruik je voor het eten, bij het handen wassen?', 'o:rg-mains', ['tandpasta', 'bord', 'lijm', 'kam']], ['yoghurt', 'kom', 'Waar doe je yoghurt met fruit in?', 'breakfast/yoghurt', ['pan', 'emmer', 'gieter']]];
p('K-969', 'tafeldekken', 'Samen eten: we dekken de tafel',
  ['Wat hoort op tafel als we gaan eten? Omcirkel het.', 'Wat heb je nodig? Omcirkel het in elke rij.', 'Voor elk kind één bord. Hoeveel borden? Omcirkel. Teken jouw plek aan tafel.'],
  'Helpen bij het eten: handen wassen, de tafel dekken en borden tellen.',
  {
    letop: 'Handen wassen komt altijd eerst. Kijk vooraf op de lijst met allergieën en met wat kinderen thuis wel of niet eten.',
    lv: [
      { zo: 'Dek eerst samen echt de tafel in de klas of in de huishoek. Noem de plaatjes. Het kind omcirkelt alles wat je op tafel zet om te eten en te drinken.',
        b: [alle({ need: 5, n: 9, cols: 3, h: 690, picMax: 150, say: 'Wat zet je op tafel om te eten en te drinken?', ja: ['bord', 'vork', 'lepel', 'beker', 'glas', 'kom', 'mes'], nee: ['hamer', 'schaar', 'gieter', 'bezem', 'tandenborstel', 'zaklamp', 'lijm', 'kam'] })], praat: 'Wie dekt er bij jullie thuis de tafel?' },
      { zo: 'Lees de vraag van de rij. Het kind omcirkelt wat je daarvoor pakt.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 150, free: true, bank: WAARMEE.map(([, r, say, lead, x]) => ({ say, lead, r, x })) })], praat: 'Eet jij ook weleens met je handen of met stokjes? Dat kan net zo netjes.' },
      { zo: 'Het kind telt de kinderen aan tafel en zoekt de stapel met evenveel borden: voor elk kind één. Daarna tekent het zijn eigen plek aan tafel.',
        b: [kies({ n: 3, h: 480, picMax: 130, leadW: 190, free: true, namen: false, bank: [3, 4, 5, 6].map((n) => ({ say: 'Hoeveel borden zet je klaar?', lead: `s:assis-${n}`, r: 'borden' + n, x: [n - 1, n + 1, n === 3 ? 5 : n - 2, n === 6 ? 4 : n + 2 > 7 ? 3 : n + 2].filter((q, i, a) => q > 1 && q < 8 && q !== n && a.indexOf(q) === i).map((q) => 'borden' + q) })) }), teken({ h: 190 })], praat: 'Er komt nog een kind bij. Hoeveel borden heb je dan nodig?' },
    ],
  });

/* ================================================================ 3. licht en donker */
const DING = { beer: 'de knuffelbeer', bal: 'de bal', boek: 'het boek', fiets: 'de fiets', eend: 'de badeend' };
add(Object.fromEntries(Object.entries(DING).flatMap(([d, w], i) => ['licht', 'schemer', 'donker'].map((l, j) => [`k-${d}-${l}`, [`${w} in ${{ licht: 'een lichte kamer', schemer: 'een schemerige kamer', donker: 'een donkere kamer' }[l]}`, `x:kamer#${i * 3 + j}`]]))));
add({ zon: ['de zon', 'o:soleil'], maan: ['de maan', 'o:lune'], nachtlampje: ['een nachtlampje', 'x:nachtlamp'], fietslamp: ['een fietslamp', 'n:f-voor'], lantaarn: ['een straatlantaarn', 'm:lyktestolpe'], kampvuur: ['een kampvuur', 'camping/campfire'], spiegel: ['een spiegel', 'around the house/mirror'], bord2: ['een bord', 'kitchen tools/plate'] });
p('K-898', 'lichtdonker', 'Licht, schemer, donker: wanneer zie je goed?',
  ['In welke kamer kun je het goed zien? Omcirkel die kamer.', 'Geeft het zelf licht of niet? Kleur het rondje.', 'Van donker naar licht: schrijf 1, 2 en 3. Omcirkel het licht dat erbij past.'],
  'Ontdekken dat je licht nodig hebt om goed te kunnen zien.',
  {
    letop: 'Kijk nooit recht in de zon en schijn niemand met een lamp in de ogen.',
    lv: [
      { zo: 'Maak het lokaal eerst donker, zet dan een klein lampje aan en daarna de grote lamp. Wat zie je steeds beter? Lees dan de vraag van de rij; het kind omcirkelt de kamer waar je het goed kunt zien.',
        b: [kies({ n: 4, h: 690, picMax: 150, namen: false, bank: Object.entries(DING).map(([d, w]) => ({ say: `Waar kun je ${w} het best zien?`, r: `k-${d}-licht`, x: [`k-${d}-schemer`, `k-${d}-donker`] })) })], praat: 'Wat doe jij als je ’s nachts wakker wordt en naar de wc moet?' },
      { zo: 'Noem het plaatje van de rij. Zou je het in een heel donkere kamer zien, omdat het zelf licht geeft? Dan kleurt het kind het linker rondje.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 86, kop: [['licht', 'geeft zelf licht', 'o:ampoule#1'], ['geen', 'geeft geen licht', 'o:ampoule#0']], bak: [['zon', 'lamp', 'zaklamp', 'kaars', 'kampvuur', 'lantaarn', 'fietslamp', 'televisie'], ['boek', 'bal', 'stoel', 'beker', 'spiegel', 'knuffel', 'paraplu', 'schoenen']] })],
        weten: 'Een spiegel glimt, maar geeft zelf geen licht: hij kaatst licht terug. De maan ook. Probeer het samen uit in een donkere hoek.', praat: 'Welke lampen branden er bij jou in huis als het avond is?' },
      { zo: 'Het kind nummert de drie kamers van donker naar licht. Bij de rijen daaronder zoekt het wat het beste licht geeft voor wat er gebeurt.',
        b: [orde({ cols: 3, h: 250, nr: true, rijen: Object.keys(DING).map((d) => ({ say: 'Zet de kamers op volgorde. De donkerste is nummer 1.', s: ['donker', 'schemer', 'licht'].map((l) => ({ w: wOf(`k-${d}-${l}`), p: `x:kamer#${Object.keys(DING).indexOf(d) * 3 + ['licht', 'schemer', 'donker'].indexOf(l)}` })) })) }),
          kies({ n: 3, h: 430, leadW: 180, picMax: 124, bank: [{ say: 'Je fietst als het donker is. Welk licht heb je nodig?', lead: 'n:fietsdonker', r: 'fietslamp', x: ['kaars', 'nachtlampje', 'spiegel'] }, { say: 'Je slaapt, en een heel klein lichtje is fijn.', lead: 'x:slaapkamer', r: 'nachtlampje', x: ['kampvuur', 'fietslamp', 'zon'] }, { say: 'Je zoekt een bal onder de donkere kast.', lead: 'x:onderkast', r: 'zaklamp', x: ['kampvuur', 'zon', 'spiegel'] }, { say: 'Overdag buiten spelen. Waar komt het licht vandaan?', lead: 's:toboggan', r: 'zon', x: ['lantaarn', 'nachtlampje', 'zaklamp'] }, { say: 'Je wilt lezen op de bank, maar het is te donker. Wat doe je aan?', lead: 'a:saga', r: 'lamp', x: ['lantaarn', 'fietslamp', 'televisie'] }, { say: 'Het is donker op straat. Wat gaat er vanzelf aan?', lead: 's:nuitetoiles', r: 'lantaarn', x: ['zon', 'kaars', 'nachtlampje'] }] })],
        praat: 'Wat zie je nog als bijna al het licht uit is? Zie je dan ook kleuren?' },
    ],
  });

const SIL = ['schaar', 'sleutel', 'fiets', 'gieter', 'paraplu', 'lepel', 'vork', 'eend', 'konijn', 'hamer', 'bank', 'kam'];
add(Object.fromEntries(SIL.map((k) => ['sch-' + k, ['de schaduw van ' + wOf(k), 'x:schaduw#' + k]])));
const SPEEL = { beer: ['de beer', 'ours'], eend: ['de eend', 'canard'], konijn: ['het konijn', 'lapin'] };
p('K-967', 'schaduwspel', 'Schaduwspel met de zaklamp',
  ['Van wie is deze schaduw? Omcirkel de goede schaduw.', 'Valt de schaduw aan de goede kant? Omcirkel een duim.', 'Lamp dichtbij of ver weg? Omcirkel de goede schaduw. Teken er een.'],
  'Met een zaklamp ontdekken waar een schaduw valt en hoe groot hij is.',
  {
    letop: 'Schijn nooit iemand in de ogen, en kijk nooit recht in de zon.',
    lv: [
      { zo: 'Maak het donker en speel eerst met een zaklamp en dingen uit de klas. Noem het ding links; het kind zoekt de schaduw met precies dezelfde vorm.',
        b: [kies({ n: 4, h: 690, picMax: 134, leadW: 150, namen: false, bank: SIL.map((k, i) => ({ say: `${K.cap(wOf(k))}. Welke schaduw hoort daarbij?`, lead: K.pOf(k), r: 'sch-' + k, x: [3, 5, 7, 8].map((d) => 'sch-' + SIL[(i + d) % SIL.length]) })) })], praat: 'Heeft een schaduw ogen? Heeft hij kleuren?' },
      { zo: 'Wijs de lamp aan en volg het licht met je vinger. De lamp staat aan de ene kant; de schaduw valt aan de andere kant. Klopt het plaatje? Dan omcirkelt het kind de duim omhoog.',
        b: [oordeel({ n: 4, h: 690, bank: Object.values(SPEEL).flatMap(([w, f]) => ['g', 'd'].flatMap((s) => ['ok', 'non'].map((q) => ({ p: `s:lampe-${f}-${s}-${q}`, ok: q === 'ok', say: `De lamp staat ${s === 'g' ? 'links' : 'rechts'}. Valt de schaduw van ${w} aan de goede kant?` })))) })], praat: 'Waar moet je de lamp houden om de schaduw aan de andere kant te krijgen?' },
      { zo: 'Probeer het uit: houd de lamp dichtbij, dan wordt de schaduw groot. Ga verder weg, dan wordt hij kleiner. Het kind kijkt links hoe ver de lamp staat en omcirkelt de schaduw die daarbij past. Daarna tekent het zelf een ding, een lamp en een schaduw.',
        b: [kies({ n: 3, k: 2, h: 470, picMax: 138, leadW: 206, namen: false, bank: Object.values(SPEEL).flatMap(([w, f]) => ['pres', 'loin'].map((d) => ({ say: d === 'pres' ? 'De lamp staat heel dichtbij. Hoe ziet de schaduw eruit?' : 'De lamp staat ver weg. Hoe ziet de schaduw eruit?', lead: `s:dist-${f}-${d}`, r: [d === 'pres' ? 'een grote schaduw' : 'een kleine schaduw', `o:mur-ombre#${f}.${d === 'pres' ? 'grande' : 'petite'}.${d[0]}`], x: [[d === 'pres' ? 'een kleine schaduw' : 'een grote schaduw', `o:mur-ombre#${f}.${d === 'pres' ? 'petite' : 'grande'}.${d[0]}`]] }))) }), teken({ h: 200 })], praat: 'Welk dier kun jij met je handen op de muur maken?' },
    ],
  });

add({ raamOchtend: ['het raam in de ochtend, de zon staat laag', 'x:raam#0'], raamMiddag: ['het raam midden op de dag, de zon staat hoog', 'x:raam#1'], raamAvond: ['het raam in de avond, de zon staat laag aan de andere kant', 'x:raam#2'], raamNacht: ['het raam in de nacht, de maan schijnt', 'x:raam#3'], zomeravond: ['buiten is het nog licht', 'x:raam#4'], winteravond: ['buiten is het al donker', 'x:raam#3'],
  ontbijt: ['het kind wordt wakker', 's:j-reveil'], lunch: ['het kind eet op school', 's:j-midi'], voorlezen: ['het kind krijgt een verhaal', 's:j-histoire'], slapen: ['het kind slaapt', 's:j-nuit'], tandenAvond: ['het kind poetst voor het slapen', 's:cou-dents'] });
const MOMENT = [{ l: 'ontbijt', r: 'raamOchtend', say: 'Goedemorgen! Het kind wordt wakker. Waar staat de zon?' }, { l: 'lunch', r: 'raamMiddag', say: 'Het is midden op de dag. Waar staat de zon nu?' }, { l: 'slapen', r: 'raamNacht', say: 'Iedereen slaapt. Kun je de zon nu zien?' }, { l: ['het kind speelt na het eten nog buiten', 's:balancoire'], r: 'raamAvond', say: 'De dag is bijna voorbij en de zon gaat zo onder. Waar staat ze?' }];
/** a scene that fills a box to its edges */
const vol = (k, w, h) => `<div data-nwk-pic="${k}" data-svk-again="1" style="line-height:0"><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 160 120" preserveAspectRatio="xMidYMax slice" style="display:block" data-lcs-prim="ns-art">${K.find(k).svg()}</svg></div>`;
const zonVak = (pics, h, nr) => { const w = Math.floor((V - (pics.length > 2 ? 12 : 12)) / 2); return `<div style="display:grid;grid-template-columns:repeat(2,${w}px);gap:12px;width:${V}px;flex-shrink:0">${pics.map(([q, l], i) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;width:${w}px;height:${h}px;overflow:hidden">${`<div style="position:absolute;left:0;right:0;bottom:0">${vol(l, w - 5, h - 5)}</div>`}<div style="position:absolute;left:8px;top:8px;display:flex;align-items:center;gap:6px">${nr ? K.num(i + 1) : ''}${cell(pic(q, 104, 78, K.again), 'width:112px;height:84px;padding:2px')}</div></div>`).join('')}</div>`; };
p('K-097', 'zon', 'De zon van ochtend tot nacht',
  ['Waar staat de zon? Trek een lijn van het kind naar het raam.', 'Teken de zon op de goede plek. Is het nacht? Teken de maan.', 'Teken de zon of de maan. Is het buiten licht of donker? Omcirkel.'],
  'Zien dat de zon ’s ochtends laag staat, ’s middags hoog en ’s nachts weg is.',
  {
    letop: 'Kijk nooit recht in de zon, ook niet met een zonnebril.',
    weten: 'Op de tekeningen kijken we naar het zuiden: de zon komt links op, in het oosten, en gaat rechts onder, in het westen. Zeg gerust: “Je ziet de zon opkomen.” Dat de aarde draait, komt later.',
    lv: [
      { zo: 'Kijk een dag lang op drie momenten door hetzelfde raam en plak een stip waar het zonlicht valt. Lees daarna de vraag; het kind trekt een lijn van het kind links naar het raam dat past.',
        b: [lijn({ n: 3, h: 690, rw: 260, vast: true, paren: MOMENT.slice(0, 3) })], praat: 'Schijnt de zon ’s nachts ergens anders?' },
      { zo: 'Vertel bij elk vak wat het kind op het kleine plaatje doet: wakker worden, eten op school, na het eten nog even buiten, slapen. Het kind tekent de zon links laag, hoog in het midden of rechts laag. Bij de nacht tekent het de maan.',
        b: [vrij((env) => { const v = K.SV.noOf(env.ctx), l = [['s:j-reveil', 0], ['s:j-midi', 1], ['s:balancoire', 2], ['s:j-nuit', 3]], o = [[1, 3, 0, 2], [2, 0, 3, 1], [3, 1, 2, 0], [0, 2, 1, 3], [2, 3, 1, 0]][(v - 1) % 5].map((i) => l[i]); return { html: zonVak(o.map(([q, i]) => [q, i === 3 ? 'x:leegland#1' : 'x:leegland#0']), 330, true), say: o.map(([, i], j) => `Vak ${j + 1}: ${['het kind wordt wakker', 'het kind eet op school, midden op de dag', 'het is avond, de zon gaat bijna onder', 'het kind slaapt'][i]}.`), key: o.map(([, i], j) => `vak ${j + 1}: ${['de zon laag, links', 'de zon hoog, in het midden', 'de zon laag, rechts', 'geen zon, wel een maan of sterren'][i]}`), words: o.map((q) => q[0]) }; })], praat: 'Wanneer is jouw schaduw buiten het langst: ’s ochtends vroeg of midden op de dag?' },
      { zo: 'Kijk naar het plaatje in elk vak: is het dag of nacht? Het kind tekent de zon of de maan erbij. Vertel dan: in de zomer is het lang licht, in de winter wordt het vroeg donker. Het kind kijkt welk seizoen het is en omcirkelt het raam dat bij het verhaal past.',
        b: [vrij((env) => { const v = K.SV.noOf(env.ctx), l = [['s:j-reveil', 0], ['s:j-midi', 1], ['s:balancoire', 2], ['s:j-nuit', 3]], o = [[0, 3], [1, 2], [3, 1], [2, 0], [3, 2]][(v - 1) % 5].map((i) => l[i]); return { html: zonVak(o.map(([q, i]) => [q, i === 3 ? 'x:leegland#1' : 'x:leegland#0']), 230, false), say: o.map(([, i], j) => `Vak ${j ? 'rechts' : 'links'}: ${['het kind wordt wakker', 'het kind eet op school, midden op de dag', 'het is avond, de zon gaat bijna onder', 'het kind slaapt'][i]}.`), key: o.map(([, i], j) => `vak ${j ? 'rechts' : 'links'}: ${['de zon laag, links', 'de zon hoog, in het midden', 'de zon laag, rechts', 'geen zon, wel een maan of sterren'][i]}`), words: o.map((q) => q[0]) }; }),
          kies({ n: 2, k: 2, h: 420, leadW: 230, picMax: 190, free: true, namen: false, bank: [{ g: 'z', say: 'Het is zomer. Om zes uur eten we. Hoe is het buiten?', lead: 's:ete#1', r: 'zomeravond', x: ['winteravond'] }, { g: 'w', say: 'Het is winter. Om zes uur eten we. Hoe is het buiten?', lead: 's:hiver#2', r: 'winteravond', x: ['zomeravond'] }, { g: 'z', say: 'In de zomer ga je om zeven uur naar bed. Hoe is het buiten?', lead: 'x:zomerstrand', r: 'zomeravond', x: ['winteravond'] }, { g: 'w', say: 'In de winter kom je om zes uur thuis. Hoe is het buiten?', lead: 'x:wintersjaal', r: 'winteravond', x: ['zomeravond'] }] })], praat: 'Wat vind je fijn aan lange zomeravonden? En aan donkere winteravonden?' },
    ],
  });

const STEKKER = ['stofzuiger', 'koelkast', 'wasmachine', 'broodrooster', 'televisie', 'strijkijzer'], BATTERIJ = ['zaklamp', 'afstandsbediening', 'wekker', 'horloge', 'robot'], ZONDER = ['schaar', 'boek', 'bezem', 'fluit', 'bal', 'garde', 'kaars', 'lepel'];
p('K-975', 'stroom', 'Stroomspeurders: stekker, batterij of geen stroom?',
  ['Heeft dit stroom nodig? Kleur het rondje.', 'Een stekker, een batterij of geen stroom? Kleur het rondje.', 'Luister. Is dat slim en veilig? Omcirkel een duim. Teken een apparaat.'],
  'Ontdekken wat stroom nodig heeft, uit het stopcontact of uit een batterij.',
  {
    letop: 'Kinderen blijven altijd af van stopcontacten en kapotte snoeren. Een batterij is gevaarlijk als je hem inslikt, vooral een knoopcel: alleen een volwassene verwisselt hem.',
    lv: [
      { zo: 'Zoek eerst met je ogen in de klas: wat werkt op stroom? Noem het plaatje van de rij; het kind kleurt één rondje.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 84, kop: [['wel', 'werkt op stroom', 'o:ampoule#1'], ['niet', 'zonder stroom', 'o:ampoule#0']], bak: [STEKKER.concat(['zaklamp', 'afstandsbediening']), ZONDER] })], praat: 'De stroom valt uit. Wat doet het dan niet meer in de klas?' },
      { zo: 'Laat een batterij zien en wijs van een afstand een stopcontact aan. Noem het plaatje. Zit er een snoer met een stekker aan, zit er een batterij in, of heeft het geen stroom nodig?',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 80, kop: [['stekker', 'stekker', 'o:prise'], ['batterij', 'batterij', 'a:batteri'], ['geen', 'geen stroom', 'o:ampoule#0']], bak: [STEKKER, BATTERIJ, ZONDER] })], weten: 'Sommige dingen bestaan op twee manieren: er zijn ook stofzuigers met een accu en wekkers met een snoer. Zegt een kind dat, dan heeft het gelijk; hier gaat het om het plaatje.', praat: 'Waarom heeft een zaklamp een batterij en geen snoer?' },
      { zo: 'Lees wat het kind vertelt. Is dat slim en veilig? Dan omcirkelt het kind de duim omhoog. Bespreek steeds wat je anders kunt doen. Daarna tekent het een apparaat uit zijn eigen huis.',
        b: [klopt({ n: 4, h: 440, bank: [
          { t: '‘Het stopcontact is kapot. Ik blijf eraf en roep een volwassene.’', ok: true }, { t: '‘Iedereen gaat naar buiten. Ik doe het licht uit.’', ok: true }, { t: '‘De afstandsbediening doet het niet meer. Ik vraag een volwassene om een nieuwe batterij.’', ok: true }, { t: '‘Mijn handen zijn nat. Ik droog ze af voordat ik de lamp aandoe.’', ok: true },
          { t: '‘Ik maak mijn robot open en speel met het batterijtje.’', ok: false }, { t: '‘Ik trek aan het snoer om de lamp uit het stopcontact te halen.’', ok: false }, { t: '‘Ik zet mijn beker water naast de computer.’', ok: false }, { t: '‘Er zit een scheur in het snoer. Ik plak er zelf een plakbandje om.’', ok: false },
        ] }), teken({ h: 230 })], praat: 'Hoe kunnen wij in de klas minder stroom gebruiken?' },
    ],
  });
module.exports = LIST;

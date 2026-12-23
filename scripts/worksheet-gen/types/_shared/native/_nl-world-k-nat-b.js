/**
 * _nl-world-k-nat-b.js: the Dutch groep 2 pages of batch nl-world-k, natuur en techniek, part b: weer en winter, mijn lichaam,
 * gezond en schoon, dieren en hun jongen. The same form as part a.
 */
'use strict';
const K = require('./_nl-world-k-kit.js');
const { kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, eigen, proef, teken, vrij, wissel, add, wOf } = K;
const LIST = [];
const p = (id, mode, title, lv, doel, spec, nieuw) => LIST.push({ id, mode, title, lv, doel, spec: { doel, ...spec }, ...(nieuw ? { nieuw } : {}) });
const TEL = ['nul', 'één', 'twee', 'drie', 'vier', 'vijf', 'zes'];

/* ================================================================ 4. weer en winter */
add(Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((n) => ['rm' + n, [n === 0 ? 'een lege regenmeter' : `een regenmeter met ${TEL[n]} ${n === 1 ? 'streepje' : 'streepjes'} water`, 'x:regenmeter#' + n]])));
p('K-689', 'regenmeter', 'De regenmeter: hoeveel regen viel er?',
  ['Waar viel de meeste regen in? Omcirkel die regenmeter.', 'Tel de streepjes. Hoe hoog staat het water? Omcirkel het getal.', 'Van weinig naar veel: schrijf 1, 2, 3 en 4. Teken jullie regenmeter en het weer.'],
  'Aflezen hoeveel regen er viel en regenmeters met elkaar vergelijken.',
  {
    letop: 'Een open bak met water blijft nooit staan waar jonge kinderen alleen spelen. Leeg de regenmeter elke ochtend.',
    weten: 'Zo maakt u er een: een rechte pot of een afgeknipte fles met een vlakke bodem, met om de centimeter een streepje. Zet hem open en bloot buiten, niet onder een boom of een dak.',
    lv: [
      { zo: 'Zet eerst samen een echte regenmeter buiten. Kijk hier naar de drie regenmeters van de rij: in welke staat het water het hoogst? Daar is de meeste regen gevallen.',
        b: [kies({ n: 4, h: 690, picMax: 146, free: true, namen: false, bank: [[5, 2, 1], [4, 1, 0], [6, 3, 2], [3, 0, 1], [5, 3, 0], [6, 4, 1], [4, 2, 3], [6, 5, 2]].map(([r, ...x]) => ({ say: 'In welke regenmeter viel de meeste regen?', r: 'rm' + r, g: 'r' + r, x: x.map((q) => 'rm' + q) })) })], praat: 'Waar komt regen vandaan? Waar gaat het water daarna heen?' },
      { zo: 'Leg je vinger op de bovenkant van het water en tel de streepjes van onder naar boven. Het kind omcirkelt het getal.',
        b: [kies({ n: 4, h: 690, picMax: 104, leadW: 190, free: true, namen: false, bank: [1, 2, 3, 4, 5, 6].flatMap((n) => [{ say: 'Hoe hoog staat het water?', lead: 'x:regenmeter#' + n, r: ['het getal ' + n, 'x:getal#' + n], x: [n - 1, n + 1, n - 2, n + 2].filter((q) => q > 0 && q < 8).slice(0, 3).map((q) => ['het getal ' + q, 'x:getal#' + q]) }]) })], praat: 'Op welke dag van deze week viel er de meeste regen?' },
      { zo: 'Het kind zet de regenmeters op volgorde: de minste regen krijgt nummer 1. Lees daarna jullie eigen regenmeter af; het kind tekent hem met het water van vandaag erin.',
        b: [orde({ cols: 4, h: 330, nr: false, rijen: [[0, 2, 3, 5], [1, 2, 4, 6], [0, 1, 3, 4], [1, 3, 5, 6], [2, 3, 4, 5]].map((l) => l.map((n) => ({ w: wOf('rm' + n), p: 'x:regenmeter#' + n }))) }), teken({ n: 2, h: 440, bij: ['x:regenmeter#0', 'weather/rainy'] })], key: 'Links tekent het kind de regenmeter van vandaag, rechts het weer van vandaag.', praat: 'Wat gebeurt er met het water in de regenmeter als de zon een hele dag schijnt?' },
    ],
  });

const WD = { vlag: 'de vlag', was: 'de was aan de lijn', boom: 'de boom', vlieger: 'de windzak' }, WS = ['stil', 'beetje', 'hard'], WZ = ['geen wind', 'een beetje wind', 'harde wind'];
add(Object.fromEntries(Object.entries(WD).flatMap(([d, w], i) => WS.map((s, j) => [`w-${d}-${s}`, [`${w} bij ${WZ[j].replace('geen wind', 'windstil weer')}`, `x:wind#${i * 3 + j}`]]))));
p('K-688', 'wind', 'Windspeurders: hoe hard waait het?',
  ['Waar waait het hard? Omcirkel dat plaatje.', 'Geen wind, een beetje of veel wind? Kleur het rondje.', 'Van stil naar hard: schrijf 1, 2 en 3. Kan dit bij harde wind? Kleur een duim.'],
  'Aan een vlag, een boom of de was zien hoe hard het buiten waait.',
  {
    letop: 'Bij storm blijven we binnen en uit de buurt van bomen: er kunnen takken afbreken.',
    lv: [
      { zo: 'Ga eerst buiten staan met een lintje aan een stok. Wat doet het lintje? Bekijk dan de drie plaatjes van de rij: waar waait het hard?',
        b: [kies({ n: 4, h: 690, picMax: 150, namen: false, bank: Object.entries(WD).map(([d, w]) => ({ say: `Kijk naar ${w}. Waar waait het hard?`, r: `w-${d}-hard`, x: [`w-${d}-stil`, `w-${d}-beetje`] })) })], praat: 'Kun je de wind zien? Hoe weet je dan dat hij er is?' },
      { zo: 'Vertel samen wat er beweegt en hoe ver. Hangt alles stil, beweegt het zachtjes of gaat het flink tekeer? Het kind kleurt één rondje.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 78, leadW: 150, kop: [['stil', 'geen wind', 'x:lint#0'], ['beetje', 'een beetje wind', 'x:lint#1'], ['hard', 'harde wind', 'x:lint#2']], bak: WS.map((s, j) => Object.entries(WD).map(([d, w]) => ({ t: `w-${d}-${s}`, say: `${K.cap(w)}.`, key: WZ[j] }))) })], praat: 'Hoe hard waait het vandaag? Welk plaatje past daarbij?' },
      { zo: 'Het kind nummert de plaatjes van stil naar hard. Daarna luistert het naar de zin. Is dat een goed idee als het hard waait? Dan omcirkelt het de duim omhoog.',
        b: [orde({ cols: 3, h: 250, nr: true, rijen: Object.entries(WD).map(([d, w]) => ({ say: 'Waar waait het niet? Dat is nummer 1.', s: WS.map((s, j) => ({ w: wOf(`w-${d}-${s}`), p: `x:wind#${Object.keys(WD).indexOf(d) * 3 + j}` })) })) }),
          klopt({ n: 4, h: 430, bank: [{ t: 'Het waait hard. Ik houd mijn muts goed vast.', ok: true }, { t: 'Het waait hard. We zetten de parasol binnen.', ok: true }, { t: 'Het waait hard. Ik houd de deur vast, zodat hij niet dichtklapt.', ok: true }, { t: 'Het stormt. We spelen vandaag binnen.', ok: true }, { t: 'Het stormt. We gaan onder de grote boom schuilen.', ok: false }, { t: 'Het waait hard. Ik loop buiten met een grote open paraplu.', ok: false }, { t: 'Het waait hard. Ik leg mijn tekening los op de tuintafel.', ok: false }, { t: 'Het waait hard. Ik laat mijn lege broodzakje los.', ok: false }] })],
        weten: 'Een weerbericht met code geel, oranje of rood zegt hoe gevaarlijk het weer wordt. Het KNMI geeft die codes.', praat: 'Wat maakt de wind voor geluid om de school?' },
    ],
  });

const wkies = (say, lead, r, x) => ({ say, lead, r, x });
p('K-690', 'weerkleren', 'Klaar voor het weer: wat trek je aan?',
  ['Kijk naar het weer. Wat trek je aan? Omcirkel het.', 'Kijk naar het weer. Wat laat je thuis? Omcirkel het.', 'Pak de tas in voor dit weer. Omcirkel vier dingen en teken jezelf.'],
  'Kleren kiezen die passen bij het weer en vertellen waarom.',
  {
    letop: 'Zon: smeer in, zoek tussen twaalf en drie uur de schaduw op en drink vaak water.',
    lv: [
      { zo: 'Kijk eerst samen uit het raam. Bekijk dan het weer op het plaatje links. Noem de drie dingen; het kind omcirkelt wat je bij dit weer aantrekt.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 170, bank: [wkies('Het regent hard. Wat trek je aan?', 'weather/rainy', 'regenjas', ['zwempak', 'pyjama', 'tshirt']), wkies('Het sneeuwt. Wat doe je om je handen?', 'winter/snowman', 'wanten', ['sandalen', 'zonnehoed', 'sokken']), wkies('De zon brandt. Wat zet je op?', 'weather/sunny', 'zonnehoed', ['muts', 'wanten', 'sjaal']), wkies('Er staan diepe plassen. Wat trek je aan je voeten?', 'spring/puddle', 'regenlaarzen', ['sandalen', 'muts', 'zonnehoed']), wkies('Het vriest en er waait een koude wind. Wat doe je om je hals?', 'weather/cold', 'sjaal', ['korteBroek', 'sandalen', 'zwempak']), wkies('Het is heet en we spelen met water. Wat trek je aan?', 'weather/hot', 'zwempak', ['winterjas', 'trui', 'regenlaarzen']), wkies('Het vriest. Wat zet je op je hoofd?', 'winter/icicle', 'muts', ['zonnehoed', 'sokken', 'korteBroek']), wkies('Het is een koele herfstdag. Wat trek je over je T-shirt aan?', 's:automne#1', 'trui', ['zwempak', 'sandalen', 'zonnehoed'])] })], praat: 'Wat heb je vandaag aan? Klopt dat met het weer?' },
      { zo: 'Let op: nu zoekt het kind wat er níét bij past. Drie dingen zijn handig bij dit weer; één ding laat je thuis.',
        b: [kies({ n: 4, k: 4, h: 690, picMax: 112, leadW: 150, free: true, bank: [wkies('Het regent. Wat laat je thuis?', 'weather/rainy', 'zonnehoed', ['regenjas', 'regenlaarzen', 'paraplu']), wkies('Het sneeuwt. Wat laat je thuis?', 'winter/snowman', 'sandalen', ['muts', 'wanten', 'winterjas', 'sjaal']), wkies('Het is heet. Wat laat je thuis?', 'weather/sunny', 'winterjas', ['zonnehoed', 'zonnebrand', 'tshirt', 'sandalen']), wkies('We gaan naar het strand en het is warm. Wat laat je thuis?', 'summer/beach', 'wanten', ['zwempak', 'zonnebrand', 'zonnehoed', 'handdoek']), wkies('Het vriest. Wat laat je thuis?', 'winter/icicle', 'zwempak', ['sjaal', 'trui', 'wanten', 'muts']), wkies('Overal liggen plassen. Wat laat je thuis?', 'spring/puddle', 'sandalen', ['regenlaarzen', 'regenjas', 'paraplu']), wkies('De zon brandt. Wat laat je thuis?', 'weather/hot', 'sjaal', ['korteBroek', 'zonnebrand', 'zonnehoed', 'tshirt']), wkies('We gaan sleeën. Wat laat je thuis?', 'winter/sledding', 'korteBroek', ['winterjas', 'wanten', 'muts', 'sjaal'])] })], praat: 'Wanneer heb je dat ene ding dan wel nodig?' },
      { zo: (v) => `Vertel: “${['Morgen gaan we op pad en het regent de hele dag.', 'Morgen gaan we op pad en het wordt heel heet.', 'Morgen gaan we op pad en het sneeuwt.'][(v - 1) % 3]}” Het kind omcirkelt vier dingen die dan handig zijn. Daarna tekent het zichzelf, aangekleed voor dat weer.`,
        b: [wissel(
          alle({ need: 4, n: 8, cols: 4, h: 400, picMax: 130, say: 'Het regent morgen de hele dag. Wat trek je aan en wat neem je mee?', ja: ['regenjas', 'regenlaarzen', 'paraplu', 'broek', 'sokken'], nee: ['zonnehoed', 'zonnebrand', 'zwempak', 'sandalen', 'korteBroek'] }),
          alle({ need: 4, n: 8, cols: 4, h: 400, picMax: 130, say: 'Het wordt morgen heel heet. Wat trek je aan en wat neem je mee?', ja: ['zonnehoed', 'zonnebrand', 'korteBroek', 'tshirt', 'sandalen'], nee: ['wanten', 'sjaal', 'winterjas', 'regenlaarzen', 'muts', 'trui'] }),
          alle({ need: 4, n: 8, cols: 4, h: 400, picMax: 130, say: 'Het sneeuwt morgen. Wat trek je aan en wat neem je mee?', ja: ['muts', 'wanten', 'winterjas', 'sjaal', 'trui'], nee: ['zonnehoed', 'zonnebrand', 'zwempak', 'sandalen', 'korteBroek'] })), teken({ h: 340, bij: (v) => [['weather/rainy', 'weather/sunny', 'weather/snowflake'][(v - 1) % 3]] })], praat: 'Wat doe je als het weer onderweg verandert?' },
    ],
  });

const SMELT = [['het ijsblokje in de zon', 's:g-soleil'], ['het ijsblokje in je hand', 's:g-main'], ['het ijsblokje in warm water', 's:g-chaude'], ['het ijsblokje bij de verwarming', 's:g-radiateur']], IJS = [['het ijsblokje in de vriezer', 's:g-congel'], ['het ijsblokje buiten in de sneeuw, als het vriest', 's:g-neige'], ['de sloot in een nacht waarin het vriest', 's:nuitfroide'], ['de emmer water buiten, als het vriest', 's:seaunuit']];
p('K-747', 'ijssmelt', 'IJs en sneeuw: waar smelt het het eerst?',
  ['Waar smelt het ijsblokje het eerst? Omcirkel dat plaatje.', 'Smelt het of blijft het ijs? Kleur het rondje.', 'Het smelt! Schrijf 1, 2, 3 en 4. Doe daarna de proef.'],
  'Onderzoeken waar ijs snel smelt en waar het ijs blijft.',
  {
    letop: 'Water op de vloer is glad: leg een handdoek klaar. IJs dat net uit de vriezer komt, kan aan natte vingers plakken: wacht even.',
    lv: [
      { zo: 'Leg eerst echte ijsblokjes op verschillende plekken neer en raad samen. Kijk hier naar de drie plekken: waar is het het warmst? Daar smelt het blokje het eerst.',
        b: [kies({ n: 4, h: 690, picMax: 150, free: true, namen: false, bank: SMELT.flatMap((r, i) => [{ say: 'Waar smelt het ijsblokje het eerst?', g: r[0], r, x: [IJS[0], ['het ijsblokje in de koelkast', 's:g-frigo'], IJS[1]] }]) })], praat: 'Waar is het warm in onze klas? En waar is het koel?' },
      { zo: 'Vertel wat er op het plaatje staat. Is het daar warm of vriest het? Het kind kleurt het rondje onder “smelt” of “blijft ijs”.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, leadW: 170, kop: [['smelt', 'het smelt', 'o:fonte#3'], ['ijs', 'het blijft ijs', 'x:ijsblok']], bak: [SMELT.concat([['de sneeuwpop in de zon', 's:bhsoleil'], ['de ijspegels in de zon', 's:toitsoleil']]), IJS.slice(0, 2).concat([['de sneeuwpop als het vriest', 'winter/snowman'], ['de ijspegels als het vriest', 'winter/icicle'], ['de schaatsbaan', 's:patinoire']])] })], praat: 'Waarom strooien we zout op een glad schoolplein?' },
      { zo: 'Het kind nummert de plaatjes: nog helemaal heel is nummer 1. Doe daarna een proef die een half uur duurt: leg vier ijsblokjes op vier plekken. Het kind kleurt eerst wat het denkt en later wat het ziet: nog bijna heel, of bijna weg.',
        b: [orde({ cols: 4, h: 220, nr: true, rijen: [['fonte', 'het ijsblokje'], ['fontebh', 'de sneeuwpop'], ['fontefl', 'het ijs van de plas']].map(([id, w]) => [0, 1, 2, 3].map((n) => ({ w: `${w}: ${['heel', 'een beetje gesmolten', 'bijna weg', 'alleen nog water'][n]}`, p: `o:${id}#${n + 1}` }))) }), proef({ n: 3, h: 450, headH: 78, leadW: 130, kop: [['nog heel', 'x:ijsblok'], ['bijna weg', 'o:fonte#3']], bank: [['een ijsblokje in de zon', 's:g-soleil'], ['een ijsblokje in de schaduw', 's:g-ombre'], ['een ijsblokje op tafel', 's:g-table'], ['een ijsblokje in koud water', 's:g-froide'], ['een ijsblokje bij de verwarming', 's:g-radiateur']] })], key: 'Bij de proef is er geen goed of fout: het blokje geeft het antwoord.', praat: 'Wat ging anders dan je dacht?' },
    ],
  });

/* ================================================================ 5. mijn lichaam */
const SK = (a, b) => [a, b].every((q) => /spieren|knie/.test(q.l[0]));   // going up the stairs is work for muscles too: never both on one sheet
const DOET = [{ l: ['het hart', 'x:lijf#hart'], r: ['rennen, het hart bonst', 'x:doe#hart'], say: 'Je hart klopt dag en nacht. Wanneer voel je het bonzen?' }, { l: ['de longen', 'x:lijf#longen'], r: ['een kind blaast een bellenblaas', 'x:doe#longen'], say: 'Met je longen adem je in en uit. Waar heb je veel lucht voor nodig?' }, { l: ['de spieren', 'x:lijf#spieren'], r: ['een kind duwt een zware doos', 's:k_lada#3'], say: 'Je spieren trekken aan je botten. Waar moet je sterk voor zijn?' }, { l: ['de elleboog', 'x:lijf#elleboog'], r: ['een kind drinkt en buigt zijn arm', 'x:doe#elleboog'], say: 'Je elleboog zit midden in je arm. Wanneer buig je hem?' }, { l: ['de knie', 'x:lijf#knie'], r: ['een kind loopt de trap op', 'x:doe#knie'], say: 'Je knie zit midden in je been. Wanneer buig je hem?' }, { l: ['de maag', 'x:lijf#maag'], r: ['een kind eet een boterham', 'x:doe#maag'], say: 'Je maag zit in je buik. Wanneer krijgt hij werk?' }];
p('K-096', 'lichaamdoet', 'Wat doet mijn lichaam? Voel, buig en luister',
  ['Welk deel doet dit? Trek een lijn van stip naar stip.', 'Wat doet elk deel van je lichaam? Trek een lijn.', 'Trek een lijn. Wat gaat sneller als je hard hebt gerend? Omcirkel.'],
  'Voelen en vertellen wat hart, longen, spieren en gewrichten doen.',
  {
    letop: 'Niet elk lichaam doet alles op dezelfde manier. Zit er een kind in een rolstoel in de groep, doe de spelletjes dan met armen, handen en gezicht.',
    lv: [
      { zo: 'Doe het eerst zelf: leg na het springen je hand op je borst, voel je ribben bij het ademen, buig je elleboog. Lees de zin voor. Het kind trekt een lijn naar het kind dat dat deel goed gebruikt.',
        b: [lijn({ n: 3, h: 690, paren: DOET, niet: SK })], praat: 'Leg je oor eens tegen de borst van je knuffel of van iemand die dat goedvindt. Wat hoor je?' },
      { zo: 'Voel het deel eerst bij jezelf. Lees dan de zin; het kind trekt de lijn.',
        b: [lijn({ n: 5, h: 700, picMax: 124, paren: DOET, niet: SK })], praat: 'Welke delen kun je buigen? Tel samen: vingers, polsen, knieën …' },
      { zo: 'Ren eerst een rondje over het plein. Leg daarna je hand op je borst. Het kind trekt de lijnen en omcirkelt onderaan de twee dingen die sneller gaan na het rennen.',
        b: [lijn({ n: 4, h: 470, picMax: 104, paren: DOET, niet: SK }), alle({ need: 2, n: 4, cols: 4, h: 220, picMax: 128, say: 'Je hebt hard gerend. Wat gaat er dan sneller?', ja: [['je hart klopt sneller', 'x:sneller#hart'], ['je ademt sneller', 'x:sneller#adem']], nee: [['je haar groeit', 'x:sneller#haar'], ['je tanden groeien', 'x:sneller#tand'], ['je nagels groeien', 'x:sneller#nagel']] })], praat: 'Wat gebeurt er met je hart als je daarna rustig gaat liggen?' },
    ],
  }, { slug: 'what-my-body-does', name: 'What My Body Does: Heart, Lungs, Muscles, Joints' });

add({ snavelEend: ['de snavel van een eend', 'x:deel#eendsnavel'], snavelSpecht: ['de snavel van een specht', 'x:deel#spechtsnavel'], pootKat: ['de poot van een kat', 'x:deel#kattenpoot'], hoefPaard: ['de hoef van een paard', 'x:deel#hoef'], vleugelZwaluw: ['de vleugel van een vogel', 'x:deel#vleugel'], vachtSchaap: ['de vacht van een schaap', 'x:deel#wol'], veren: ['de veren van een vogel', 'x:deel#veren'], schubben: ['de schubben van een vis', 'x:deel#schubben'], slurf: ['de slurf van een olifant', 'x:deel#slurf'], vinVis: ['de staart van een vis', 'x:deel#vin'], oorKonijn: ['de oren van een konijn', 'x:deel#konijnoor'], staartVos: ['de staart van een vos', 'x:deel#vossenstaart'], bekKoe: ['de bek van een koe', 'x:deel#koeienbek'], schaar2: ['de scharen van een krab', 'x:deel#krab'], poEend: ['de poten van een eend', 'x:deel#eendenpoot'], oorOlifant: ['het grote oor van een olifant', 'x:deel#olifantoor'] });
const DEEL = [{ say: 'Jij eet met je mond. Waarmee eet een dier?', lead: 'body parts/mouth', r: 'snavelEend', x: ['hoefPaard', 'staartVos', 'oorKonijn', 'vachtSchaap'] }, { say: 'Jij eet met je mond. Waarmee eet een dier?', lead: 'body parts/mouth', r: 'bekKoe', x: ['vleugelZwaluw', 'poEend', 'schubben', 'staartVos'] }, { say: 'Jij loopt op je voeten. Waarop loopt een dier?', lead: 'body parts/foot', r: 'hoefPaard', x: ['snavelEend', 'oorOlifant', 'veren', 'slurf'] }, { say: 'Jij loopt op je voeten. Waarop loopt een dier?', lead: 'body parts/foot', r: 'pootKat', x: ['oorKonijn', 'snavelSpecht', 'vinVis', 'vachtSchaap'] }, { say: 'Jij pakt iets met je hand. Waarmee pakt een dier iets?', lead: 'body parts/hand', r: 'slurf', x: ['oorKonijn', 'hoefPaard', 'staartVos', 'veren'] }, { say: 'Jij pakt iets met je hand. Waarmee pakt een dier iets?', lead: 'body parts/hand', r: 'schaar2', x: ['vachtSchaap', 'oorOlifant', 'schubben', 'poEend'] }, { say: 'Jij hebt een warme trui. Wat houdt een dier warm?', lead: 'clothing/sweater', r: 'vachtSchaap', x: ['hoefPaard', 'snavelEend', 'vinVis', 'oorOlifant'] }, { say: 'Jij hebt een warme trui. Wat houdt een dier warm?', lead: 'clothing/sweater', r: 'veren', x: ['schaar2', 'bekKoe', 'hoefPaard', 'snavelSpecht'] }, { say: 'Jij hoort met je oren. Waarmee hoort een dier?', lead: 'body parts/ear', r: 'oorKonijn', x: ['staartVos', 'pootKat', 'schubben', 'bekKoe'] }, { say: 'Jij hoort met je oren. Waarmee hoort een dier?', lead: 'body parts/ear', r: 'oorOlifant', x: ['poEend', 'veren', 'vinVis', 'schaar2'] }];
p('K-215', 'mensdier', 'Mijn lichaam en dat van dieren: wat lijkt op elkaar?',
  ['Welk deel van een dier doet hetzelfde? Omcirkel het.', 'Welk deel van een dier doet hetzelfde als dat van jou? Omcirkel het dier.', 'Welk deel doet hetzelfde? En wat heb jij niet? Omcirkel het.'],
  'Je eigen lichaam vergelijken met dat van dieren: mond, voet, hand, huid.',
  {
    lv: [
      { zo: 'Wijs het deel eerst aan bij jezelf. Lees de vraag en noem de twee plaatjes. Het kind omcirkelt het deel van het dier dat hetzelfde doet.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 146, leadW: 160, free: true, bank: DEEL.map((q) => ({ ...q, g: q.lead })) })], praat: 'Hoe eet een vogel zonder tanden?' },
      { zo: 'Lees de vraag en noem de drie plaatjes. Het kind omcirkelt en doet het dier even na.',
        b: [kies({ n: 5, k: 3, h: 690, picMax: 116, leadW: 140, free: true, bank: DEEL.map((q) => ({ ...q, g: q.lead })) })], praat: 'Welk dier heeft de beste oren, denk je? Hoe zie je dat?' },
      { zo: 'Het kind zoekt eerst per rij wat hetzelfde doet. Onderaan omcirkelt het de drie dingen die een dier wel heeft en een mens niet.',
        b: [kies({ n: 3, k: 4, h: 400, picMax: 108, leadW: 120, free: true, bank: DEEL.map((q) => ({ ...q, g: q.lead })) }), alle({ need: 3, n: 5, cols: 5, h: 280, picMax: 116, say: 'Wat heb jij niet?', ja: [['een staart', 'x:deel#vossenstaart'], ['vinnen', 'x:deel#vin'], ['vleugels', 'x:deel#vleugel'], ['een slurf', 'x:deel#slurf'], ['hoeven', 'x:deel#hoef']], nee: [['een neus', 'body parts/nose'], ['een knie', 'body parts/knee'], ['tanden', 'body parts/tooth'], ['een elleboog', 'body parts/elbow']] })], praat: 'Wat zou jij kunnen als je vleugels had? En vinnen?' },
    ],
  }, { slug: 'people-and-animal-bodies', name: 'My Body and the Bodies of Animals' });

add({ slapenKind: ['een kind dat slaapt', 's:sover#1'], spelen: ['buiten spelen', 'a:leker'], boterhamBord: ['een boterham', 'x:boterham'], bad: ['in bad gaan', 's:h-bain2'], warmAan: ['een warme trui', 'clothing/sweater'], stoeltje: ['even zitten', 's:assistable'] });
const NODIG = [['Dit kind heeft honger.', 'a:hungrig', 'boterhamBord', ['zeep', 'muts', 'bal']], ['Dit kind heeft dorst.', 'a:torstig', 'water', ['kussen', 'sjaal', 'boek']], ['Dit kind heeft het koud.', 'a:fryser', 'winterjas', ['zwempak', 'glas', 'gieter']], ['Dit kind is moe en gaapt.', 'x:moe', 'bed', ['trommel', 'fiets', 'schep']], ['Dit kind heeft vieze handen.', 'a:smutsiga', 'zeep', ['appel', 'potlood', 'helm']], ['Dit kind is nat van de regen.', 'a:blot', 'handdoek', ['zonnehoed', 'gitaar', 'lepel']], ['Dit kind heeft een snee in zijn vinger.', 'x:snee', 'pleister', ['kam', 'plakband', 'sok2']]];
add({ sok2: ['een sok', 'accessories/sock'] });
p('K-687', 'nodig', 'Wat heeft mijn lichaam elke dag nodig?',
  ['Wat heeft je lichaam elke dag nodig? Omcirkel vier dingen.', 'Wat heeft dit kind nodig? Omcirkel het.', 'Luister naar de vraag. Omcirkel het nummer. Teken wat jou goed doet.'],
  'Vertellen wat je lichaam elke dag nodig heeft: eten, drinken, slapen, spelen.',
  {
    letop: 'Praat niet over dik of dun en vergelijk geen lichamen. Is een kind vaak hongerig of moe, bespreek dat dan rustig met thuis en in het team, niet in de kring.',
    lv: [
      { zo: 'Vraag in de kring: wat heb je vandaag al voor je lichaam gedaan? Noem de plaatjes. Het kind omcirkelt de vier dingen die ieder lichaam elke dag nodig heeft.',
        b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 150, say: 'Wat heeft ieder lichaam elke dag nodig?', ja: [['eten', 'x:boterham'], ['drinken', 'o:verreeau'], ['slapen', 'x:slaapbed'], ['frisse lucht en bewegen', 'x:rennen'], ['wassen', 'o:rg-mains']], nee: ['robot', 'horloge', 'trompet', 'televisie', 'zaklamp', ['snoep', 'At the Supermarket/candy'], ['een kroon', 'accessories/crown']] })], praat: 'Wat wil je graag, maar kun je best een dag missen?' },
      { zo: 'Lees wat er met het kind is. Welk ding helpt? Het kind omcirkelt het en vertelt wat er dan gebeurt.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 180, bank: NODIG.map(([say, lead, r, x]) => ({ say, lead, r, x })) })], praat: 'Hoe voel je aan je lichaam dat je moe bent? En dat je dorst hebt?' },
      { zo: 'Lees de vraag en de drie antwoorden, bij elk antwoord een vinger. Daarna tekent het kind iets wat zijn eigen lichaam goed doet.',
        b: [hoor({ n: 4, h: 480, bank: [
          { v: 'Waarom drink je extra water als het heet is?', r: 'je zweet, dus je raakt water kwijt', x: ['water maakt je langer', 'dan word je minder snel vies van het zand'] }, { v: 'Waarom slaap je ’s nachts zo lang?', r: 'dan rust je lichaam uit en groeit het', x: ['dan wordt het sneller zomer', 'omdat slapen een spelletje is'] },
          { v: 'Je hebt lang stilgezeten. Wat doet je lichaam goed?', r: 'even rennen en springen', x: ['nog een uur op dezelfde stoel blijven zitten', 'een extra snoepje'] }, { v: 'Je buik knort. Wat wil je lichaam zeggen?', r: 'ik heb honger', x: ['ik heb het warm', 'ik wil graag een liedje zingen'] },
          { v: 'Je rilt buiten. Wat wil je lichaam?', r: 'warme kleren en bewegen', x: ['een koud ijsje en een glas limonade', 'even stil gaan staan'] }, { v: 'Je bent hard gevallen en het bloedt. Wat doe je?', r: 'naar een volwassene gaan', x: ['stiekem doorspelen', 'er zand op doen en het aan niemand vertellen'] },
          { v: 'Waarom ga je op tijd naar de wc?', r: 'dan krijg je geen buikpijn', x: ['dan mag je langer opblijven', 'omdat het daar zo stil is'] }, { v: 'Wat helpt je lichaam om sterk te worden?', r: 'van alles eten en elke dag spelen', x: ['altijd hetzelfde eten en stilzitten', 'de hele dag televisie kijken'] },
        ] }), teken({ h: 190 })], praat: 'Wat doe jij als je ’s avonds niet kunt slapen?' },
    ],
  });

/* ================================================================ 6. gezond en schoon */
const POETS4 = [{ w: 'tandpasta op de borstel', p: 'a:smorjtandkram' }, { w: 'poetsen', p: 'a:borsta' }, { w: 'uitspugen', p: 'a:spotta' }, { w: 'een volwassene poetst na', p: 'x:napoetsen' }];
p('K-968', 'tandenpoetsen', 'Tanden poetsen: ’s ochtends en ’s avonds',
  ['Wat doe je eerst? Schrijf 1, 2 en 3. Teken jouw tandenborstel.', 'Wat hoort bij tanden poetsen? Omcirkel vier dingen.', 'Waar poetst de borstel? Kleur het rondje. Zet dan de stappen goed.'],
  'Vertellen hoe en wanneer je je tanden poetst: twee keer per dag, twee minuten.',
  {
    weten: 'Het advies: twee keer per dag twee minuten poetsen, met fluoridetandpasta. Een volwassene poetst na tot een kind ongeveer tien jaar is. Bij wisselen vallen de melktanden vanzelf uit; dat hoort zo.',
    letop: 'Op school poetsen we niet met elkaars borstel. Vertelt een kind dat het geen eigen tandenborstel heeft, regel er dan stilletjes een.',
    lv: [
      { zo: 'Doe het eerst samen voor met een grote tandenborstel en een gebit of een pop. Het kind zoekt wat je eerst doet en schrijft 1, 2 en 3.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[POETS4[0], POETS4[1], POETS4[2]], [POETS4[0], POETS4[1], POETS4[3]]] })], key: 'In het lege vak tekent het kind zijn eigen tandenborstel.', praat: 'Hoe lang zijn twee minuten? Zing samen een liedje tot de zandloper leeg is.' },
      { zo: 'Noem de plaatjes. Het kind omcirkelt de vier dingen die je gebruikt als je je tanden poetst.',
        b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 150, say: 'Wat gebruik je als je je tanden poetst?', ja: ['tandenborstel', 'tandpasta', ['de kraan', 'o:robinet'], ['een zandloper', 'o:sablier'], ['een spiegel', 'around the house/mirror']], nee: ['kam', 'schaar', 'bezem', 'lepel', 'kwast', 'hamer', 'zaklamp', 'garde'] })], praat: 'Wanneer poets jij? En wie helpt jou?' },
      { zo: 'Vertel van de drie B’s: de binnenkant, de buitenkant en de bovenkant. Laat het zien aan een gebit. Het kind kijkt waar de borstel staat en kleurt het rondje. Daarna zet het de stappen op volgorde.',
        b: [vrij((env) => tabel({ n: 3, h: 380, headH: 104, colPx: 78, leadW: 160, kop: [['binnen', 'binnenkant', 'x:kies#binnen'], ['buiten', 'buitenkant', 'x:kies#buiten'], ['boven', 'bovenkant', 'x:kies#boven']], bak: ['binnen', 'buiten', 'boven'].map((k) => [1, 2].map((n) => ({ t: [`de borstel op de ${k}kant`, `x:poets#${k}${n}`], say: 'Waar poetst de borstel?', key: k + 'kant' }))) })(env)), orde({ cols: 3, h: 230, rijen: [POETS4.slice(0, 3), [POETS4[0], POETS4[1], POETS4[3]]] })], praat: 'Welke plek vergeet je makkelijk?' },
    ],
  });

add({ huisarts: ['de huisarts', 'x:zorg#huisarts'], tandarts: ['de tandarts', 'n:tandarts'], jeugdarts: ['de jeugdarts', 'x:zorg#jeugdarts'], ziekenhuis: ['het ziekenhuis', 'x:zorg#ziekenhuis'] });
const HULP = [{ l: ['een kind met pijn in zijn oor', 'x:oorpijn'], r: 'huisarts', say: 'Mijn oor doet al drie dagen pijn. Wie kijkt in mijn oor?' }, { l: ['een kind met een gaatje in zijn kies', 'x:kiespijn'], r: 'tandarts', say: 'Er zit een gaatje in mijn kies. Wie maakt mijn kies weer heel?' }, { l: ['een kind wordt gemeten', 'x:meten'], r: 'jeugdarts', say: 'Ben ik gegroeid? Alle kleuters mogen een keer komen. Wie kijkt of ik goed groei?' }, { l: ['een kind met een gebroken arm', 'x:gebrokenarm'], r: 'ziekenhuis', say: 'Mijn arm is gebroken. Er moet gips om. Waar ga ik naartoe?' }];
const ARTS = [['een stethoscoop', 'hospital/stethoscope'], ['een lampje om in je oor te kijken', 'x:oorlampje'], ['een thermometer', 'hospital/thermometer'], ['handschoenen', 'hospital/gloves'], ['een verband', 'hospital/bandage']], GEENARTS = ['hamer', 'gieter', 'garde', 'bezem', 'trommel', 'ladder', 'deegroller'];
p('K-994', 'dokter', 'Naar de dokter: wie helpt mij beter worden?',
  ['Wie helpt dit kind? Trek een lijn van stip naar stip.', 'Wie helpt dit kind? En wat gebruikt de huisarts? Omcirkel.', 'Wat gebruikt de huisarts? Teken daarna: toen ik bij de dokter was.'],
  'Vertellen wie je helpt als je ziek bent en wat daar gebeurt.',
  {
    letop: 'Het mag spannend zijn, zeg dat gerust. Vraag niet door naar ziektes van kinderen of van thuis. Beloof niet dat iets nooit pijn doet.',
    lv: [
      { zo: 'Speel eerst doktertje met een poppenkoffer. Lees de zin voor; het kind trekt een lijn naar degene die kan helpen.',
        b: [lijn({ n: 3, h: 690, rw: 230, paren: HULP })], praat: 'Wat neem je mee als je naar de dokter gaat? Wie gaat er met je mee?' },
      { zo: 'Lees de zinnen bij de vier kinderen. Daarna omcirkelt het kind twee dingen die een huisarts gebruikt.',
        b: [lijn({ n: 4, h: 500, rw: 230, vast: true, paren: HULP }), alle({ need: 2, n: 5, cols: 5, h: 190, picMax: 112, say: 'Wat gebruikt de huisarts?', ja: ARTS, nee: GEENARTS })], praat: 'Waarvoor is de stethoscoop? Luister eens met een kartonnen kokertje.' },
      { zo: 'Het kind omcirkelt vier dingen die in de spreekkamer van de huisarts horen. In het grote vak tekent het hoe het bij de dokter was, of hoe het zijn knuffel beter maakt.',
        b: [alle({ need: 4, n: 8, cols: 4, h: 370, picMax: 128, say: 'Wat hoort bij de huisarts?', ja: ARTS, nee: GEENARTS }), teken({ h: 310 })], praat: 'Wat vond jij spannend? Wat hielp jou toen?' },
    ],
  });

p('K-800', 'prikluis', 'Prikbeestjes en hoofdluis: wat doe je dan?',
  ['Welk beestje kan prikken of bijten? Omcirkel het.', 'Kijk naar het plaatje. Is dat verstandig? Omcirkel een duim.', 'Luister. Klopt dat? Omcirkel de duim omhoog of de duim omlaag.'],
  'Weten wat je doet bij een prik, een teek of hoofdluis en wie je helpt.',
  {
    letop: 'Benauwd, duizelig of dikke lippen na een wespensteek, of een steek in de mond of keel: bel 112. Een teek haalt een volwassene er zo snel mogelijk uit; schrijf de datum op en houd de plek drie maanden in de gaten.',
    weten: 'Hoofdluis heeft niets met vies zijn te maken: iedereen kan het krijgen. Kammen met een netenkam, twee weken lang elke dag, hoort bij de behandeling. Noem nooit in de kring wie luizen heeft.',
    lv: [
      { zo: 'Noem de drie dieren van de rij. Eén ervan kan je prikken of bijten. We slaan er niet naar: we blijven rustig staan en lopen weg.',
        b: [kies({ n: 4, h: 690, picMax: 138, free: true, bank: [{ r: 'wesp', x: ['worm', 'slak', 'vlinder'] }, { r: 'mug', x: ['worm', 'vlinder', 'pissebed'] }, { r: 'teek', x: ['slak', 'pissebed', 'libel'] }, { r: 'bij', x: ['slak', 'pissebed', 'vlinder'] }, { r: 'luis', x: ['vlinder', 'worm', 'libel'] }, { r: 'hommel', x: ['slak', 'libel', 'pissebed'] }].map((q) => ({ say: 'Welk beestje kan je prikken of bijten?', ...q })) })], praat: 'Ben jij weleens geprikt? Wie hielp jou?' },
      { zo: 'Vertel samen wat er op het plaatje gebeurt. Is het verstandig? Dan omcirkelt het kind de duim omhoog.',
        b: [oordeel({ n: 4, h: 690, bank: [{ p: 'x:luiskam#1', ok: true, say: 'Een volwassene kamt het haar van het kind met een netenkam.' }, { p: 'x:teekcheck#4', ok: true, say: 'Na het bos kijkt een volwassene of er een teek op het been zit.' }, { p: 'x:koelen#3', ok: true, say: 'Het kind koelt de prik met een nat washandje.' }, { p: 'x:wesprustig#5', ok: true, say: 'Er vliegt een wesp. Het kind blijft rustig staan.' }, { p: 'x:wespslaan#*', ok: false, say: 'Er vliegt een wesp. Het kind slaat ernaar.' }, { p: 'x:mutsruil#*', ok: false, say: 'Er is hoofdluis in de klas. De kinderen ruilen hun mutsen.' }, { p: 'x:krabben#*', ok: false, say: 'De bult jeukt. Het kind krabt hem open.' }, { p: 'x:blikje#*', ok: false, say: 'Het kind drinkt buiten zo uit een blikje, zonder te kijken. Er kan een wesp in zitten.' }] })], praat: 'Hoe kun je buiten veilig uit je beker drinken? Denk aan een deksel of een rietje.' },
      { zo: 'Lees de zin. Klopt hij? Het kind omcirkelt een duim en vertelt waarom.',
        b: [klopt({ n: 6, h: 690, bank: [{ t: 'Iedereen kan hoofdluis krijgen, ook als je haar schoon is.', ok: true }, { t: 'Als mijn hoofd jeukt, vertel ik dat aan een volwassene.', ok: true }, { t: 'Een teek laat ik eruit halen door een volwassene.', ok: true }, { t: 'Na het spelen in hoog gras kijken we of er een teek op ons lijf zit.', ok: true }, { t: 'Een lange broek helpt tegen teken.', ok: true }, { t: 'Als je wordt uitgelachen om hoofdluis, doet dat pijn vanbinnen.', ok: true }, { t: 'Hoofdluizen kunnen vliegen.', ok: false, key: 'ze lopen van haar naar haar' }, { t: 'Met een prik in je mond kun je gewoon doorspelen.', ok: false, key: 'meteen een volwassene roepen' }, { t: 'Een teek op je been gaat er vanzelf wel af, dus je zegt niets.', ok: false }, { t: 'Je krijgt hoofdluis omdat je je niet wast.', ok: false }, { t: 'Als je een wespennest vindt, prik je erin met een stok.', ok: false }, { t: 'Van krabben gaat een muggenbult sneller weg.', ok: false }] })], praat: 'Wat zeg je tegen een vriend die hoofdluis heeft?' },
    ],
  });

const SLAAP4 = [{ w: 'de pyjama aandoen', p: 's:pyjama#5' }, { w: 'tanden poetsen', p: 's:cou-dents' }, { w: 'een verhaaltje', p: 's:j-histoire' }, { w: 'slapen', p: 's:j-nuit' }];
p('K-706', 'slapenspelen', 'Slapen en spelen: zo groei ik goed',
  ['Naar bed! Wat doe je eerst? Schrijf 1, 2 en 3. Teken wat jij nog doet.', 'Flink bewegen of uitrusten? Kleur het rondje.', 'Luister. Helpt dat om lekker te slapen? Omcirkel een duim. Teken jezelf.'],
  'Vertellen waarom slapen, rusten en buiten spelen goed voor je zijn.',
  {
    weten: 'Kinderen van vijf en zes jaar slapen ongeveer tien tot elf uur per nacht. Het beweegadvies voor kinderen vanaf vier jaar: elke dag minstens een uur bewegen. Een scherm vlak voor het slapen maakt wakker.',
    letop: 'Niet ieder kind heeft een eigen kamer of een eigen bed. Vraag er niet naar in de kring.',
    lv: [
      { zo: 'Vraag: wat doe jij allemaal voordat je gaat slapen? Bij ieder gaat dat anders. Het kind zet de plaatjes op volgorde: 1, 2 en 3.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[SLAAP4[0], SLAAP4[2], SLAAP4[3]], [SLAAP4[1], SLAAP4[2], SLAAP4[3]], [{ w: 'in bad', p: 's:h-bain2' }, SLAAP4[0], SLAAP4[3]]] })], key: 'In het lege vak tekent het kind wat het zelf nog doet voor het slapen.', praat: 'Wat helpt jou om in slaap te vallen?' },
      { zo: 'Doe het eerst samen: ren op de plaats, en ga daarna liggen en word heel stil. Kijk dan per rij: beweegt het lichaam flink, of rust het uit? Allebei heb je elke dag nodig.',
        b: [tabel({ n: 6, h: 690, headH: 128, colPx: 96, leadW: 170, kop: [['bewegen', 'flink bewegen', 'x:rennen'], ['rusten', 'uitrusten', 'x:slaapbed']], bak: [[['voetballen', 'a:fotboll'], ['fietsen', 'a:cyklar'], ['touwtjespringen', 'a:mRep'], ['klimmen', 'w:klattra'], ['dansen', 'a:dansar'], ['tikkertje', 'w:springa']], [['slapen', 'a:sover'], ['voorlezen op de bank', 'a:saga'], ['rustig een boek kijken', 'a:lashorna'], ['even liggen op de mat', 'a:vilar'], ['een verhaaltje in bed', 's:saga'], ['in bad', 's:h-bain2']]] })], praat: 'Waar word jij het blijst van: rennen of rusten?' },
      { zo: 'Lees de zin. Helpt dat om lekker te slapen? Het kind omcirkelt een duim. Daarna tekent het zichzelf: links spelend, rechts slapend.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Overdag heb ik lekker buiten gespeeld.', ok: true }, { t: 'In bed lezen we samen nog een boekje.', ok: true }, { t: 'Het is donker en stil in de kamer.', ok: true }, { t: 'Ik ga elke avond ongeveer even laat naar bed.', ok: true }, { t: 'Ik kijk in bed nog een spannend filmpje.', ok: false }, { t: 'Vlak voor het slapen drink ik een groot glas cola.', ok: false }, { t: 'Ik spring nog een halfuur op mijn bed.', ok: false }, { t: 'Ik zeg niets, ook al ben ik bang in het donker.', ok: false }] }), teken({ n: 2, h: 240, bij: ['x:rennen', 'x:slaapbed'] })], praat: 'Hoe voel je je als je te weinig hebt geslapen?' },
    ],
  });

/* ================================================================ 7. dieren en hun jongen */
add({ gras: ['gras', 'spring/grass'], hooi: ['hooi', 'o:balleronde'], botje: ['een bak hondenvoer', 'w:torrfoder'], visjes: ['een visje', 'n:stekelbaars'], muisEten: ['een muis', 'forest creatures/mouse'], wormEten: ['een regenworm', 'su/daggmask'], nootje: ['hazelnoten', 'su/hassel'], nectar: ['een bloem met nectar', 'su/pflanze-rotklee'], blaadje: ['een blaadje', 'o:fhetre#vert'], zaadjes: ['zaadjes', 'su/sonnenblumenkerne'], bladluis: ['bladluizen', 'su/rosier-pucerons'], ijsje: ['een ijsje', 'beach/ice_cream'] });
add({ chocola: ['een reep chocola', 'At the Supermarket/chocolate_bar'], pizza: ['een pizza', 'At the Supermarket/pizza'], chips: ['een zak chips', 'w:chips'], donut: ['een donut', 'At the Supermarket/donut'] });
const EET = [['koe', 'gras', ['muisEten', 'visjes', 'pizza']], ['reiger', 'visjes', ['hooi', 'chocola', 'nootje']], ['eekhoorn', 'nootje', ['visjes', 'donut', 'gras']], ['merel', 'wormEten', ['hooi', 'pizza', 'muisEten']], ['bij', 'nectar', ['muisEten', 'chips', 'nootje']], ['uil', 'muisEten', ['gras', 'nectar', 'donut']], ['rups', 'blaadje', ['visjes', 'chocola', 'muisEten']], ['lieveheersbeestje', 'bladluis', ['hooi', 'chips', 'visjes']]];
p('K-691', 'dierenvoer', 'Wie eet wat? Het menu van de dieren',
  ['Wat eet dit dier? Omcirkel het.', 'Trek een lijn van elk dier naar zijn eten.', 'Eet het planten, dieren of allebei? Kleur het rondje.'],
  'Ontdekken wat dieren eten: planten, andere dieren of allebei.',
  {
    letop: 'Voer eendjes en dieren op de kinderboerderij niet zomaar: vraag het eerst. Van oud brood worden dieren ziek.',
    lv: [
      { zo: 'Noem het dier links en de drie plaatjes. Wat eet dit dier in het echt? Mensensnoep is nooit goed voor dieren.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 160, bank: EET.map(([d, r, x]) => ({ say: `Wat eet ${wOf(d)}?`, lead: K.pOf(d), r, x })) })], praat: 'Welk dier zag jij weleens eten? Doe het eens na.' },
      { zo: 'Noem eerst alle dieren links en al het eten rechts. Het kind trekt de lijnen.',
        b: [lijn({ n: 5, h: 700, picMax: 118, noem: true, paren: EET.map(([l, r]) => ({ l, r })) })], praat: 'Hoe pakt de reiger zijn vis? Doe het eens na. En wie eet de merel zelf op?' },
      { zo: 'Vertel bij elk dier wat het eet; daarna kiest het kind: alleen planten, alleen dieren, of allebei. Mensen kunnen ook allebei eten; sommige mensen eten geen vlees.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 80, kop: [['planten', 'planten', 'su/pflanze-weissklee'], ['dieren', 'dieren', 'x:dierhap'], ['allebei', 'allebei', 'x:allebei']], bak: [[{ t: 'koe', say: 'De koe eet gras.' }, { t: 'konijn', say: 'Het konijn eet gras en blaadjes.' }, { t: 'schaap', say: 'Het schaap eet gras en kruiden.' }, { t: 'rups', say: 'De rups eet blaadjes.' }, { t: 'ree', say: 'De ree eet knoppen, kruiden en gras.' }], [{ t: 'uil', say: 'De uil eet muizen.' }, { t: 'reiger', say: 'De reiger eet vis en kikkers.' }, { t: 'zwaluw', say: 'De zwaluw eet vliegen en muggen.' }, { t: 'vleermuis', say: 'De vleermuis eet muggen en motten.' }, { t: 'spin', say: 'De spin eet vliegen.' }], [{ t: 'merel', say: 'De merel eet wormen én bessen.' }, { t: 'varken', say: 'Het varken eet wortels, eikels en wormen.' }, { t: 'kip', say: 'De kip eet zaadjes én beestjes.' }, { t: 'eend', say: 'De wilde eend eet waterplanten én slakjes.' }, { t: 'vos', say: 'De vos eet muizen, maar ook bramen.' }]] })], praat: 'Wat gebeurt er met de uil als er geen muizen meer zijn?' },
    ],
  });

const KUIKEN = [{ w: 'de kip broedt op het ei', p: 'x:kuiken#1' }, { w: 'het kuikentje groeit in het ei', p: 'x:kuiken#2' }, { w: 'er komt een barstje in het ei', p: 'x:kuiken#3' }, { w: 'het natte kuikentje is eruit', p: 'x:kuiken#4' }, { w: 'het kuikentje is droog en geel', p: 'x:kuiken#5' }], uitK = (l) => l.map((i) => KUIKEN[i - 1]);
add({ kikkerdril: ['een kikker', 'forest creatures/frog'] });
p('K-996', 'eitje', 'Van ei tot kuiken: wie komt er uit een ei?',
  ['Wat gebeurt er eerst? Schrijf 1, 2 en 3. Teken wat er daarna komt.', 'Van ei tot kuiken: schrijf 1 tot en met 5. Teken wat er daarna komt.', 'Schrijf 1 tot en met 5. Komt dit dier uit een ei? Kleur het rondje.'],
  'Vertellen hoe een kuiken groeit in het ei en welke dieren eieren leggen.',
  {
    weten: 'Een kip broedt ongeveer 21 dagen. In een ei uit de winkel zit geen kuikentje: bij die kippen loopt geen haan, en het ei is niet bebroed.',
    letop: 'Was na het aaien van kippen en kuikens de handen. Eet niet in het kippenhok.',
    lv: [
      { zo: 'Vertel het verhaal eerst met een ei en een geel balletje. Het kind zet de plaatjes op volgorde: wat gebeurt er eerst?',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [uitK([1, 3, 5]), uitK([2, 3, 4]), uitK([1, 2, 4])] })], key: 'In het lege vak tekent het kind het kuikentje als het groot is.', praat: 'Waarom blijft de kip zo lang op haar eieren zitten?' },
      { zo: 'Bekijk elk plaatje goed. Het kind schrijft de nummers en vertelt daarna het hele verhaal aan een ander kind.',
        b: [orde({ cols: 3, h: 690, last: 'x', rijen: [KUIKEN] })], key: 'In het lege vak tekent het kind wat er daarna komt.', praat: 'Hoe komt het kuikentje uit het ei? Wie helpt het?' },
      { zo: 'Het kind nummert de plaatjes. Kijk daarna per rij: komt dit dier uit een ei, of groeit het in de buik van de moeder?',
        b: [orde({ cols: 5, h: 170, nr: true, rijen: [KUIKEN] }), tabel({ n: 5, h: 510, headH: 96, colPx: 70, leadW: 150, kop: [['ei', 'uit een ei', 'x:eikapot'], ['buik', 'uit de buik', 'x:koebuik']], bak: [['eend', 'kikker', ['een vis', 'n:karper'], 'zwaluw', ['een schildpad', 'pets/tortoise'], 'slak'], ['konijn', 'schaap', 'kat', 'paard', 'hond', 'egel']] })], praat: 'Kikkereitjes hebben geen harde schaal. Heb jij weleens kikkerdril gezien? We laten het in de sloot.' },
    ],
  });

const JONG = [{ l: ['een zwangere vrouw', 'x:buik'], r: ['een baby', 'x:babypasgeboren'], say: 'In haar buik groeit een kindje. Wat wordt er geboren?' }, { l: 'koe', r: ['een kalfje', 'farm animals/calf'], say: 'De koe krijgt een …' }, { l: 'kat', r: ['een kitten', 'su/kattunge'], say: 'De kat krijgt …' }, { l: 'schaap', r: ['een lammetje', 'farm animals/lamb'], say: 'Het schaap krijgt een …' }, { l: ['een merrie', 'su/merrie'], r: ['een veulen', 'farm animals/foal'], say: 'Het paard krijgt een …' }, { l: ['een zeug', 'w:sugga'], r: ['een biggetje', 'w:kulting'], say: 'Het varken krijgt …' }];
const GROEI = [{ w: 'het kindje is nog heel klein in de buik', p: 'x:zwanger#1' }, { w: 'de buik is dik, het kindje is gegroeid', p: 'x:zwanger#2' }, { w: 'het kindje is geboren', p: 'x:zwanger#3' }, { w: 'het kindje zet zijn eerste stapjes', p: 'x:zwanger#4' }];
p('K-216', 'buikbaby', 'Een baby groeit in de buik: wie krijgt welk jong?',
  ['Wie wordt er geboren? Trek een lijn van moeder naar jong.', 'Welk jong hoort bij welke moeder? Trek een lijn.', 'Trek een lijn. Schrijf daarna 1, 2, 3 en 4: zo groeit een kindje.'],
  'Vertellen dat mensen en sommige dieren hun baby in de buik dragen.',
  {
    letop: 'Families zijn verschillend. Een kind kan ook bij andere ouders opgroeien dan in wiens buik het zat: door adoptie, bij pleegouders of bij twee vaders. Een baby kan ook met een keizersnede geboren worden. Een zwangerschap loopt niet altijd goed af: weet u dat van een gezin, praat er dan eerst met thuis over.',
    weten: 'Bij een mens duurt het ongeveer negen maanden, bij een kat ongeveer negen weken. Vraagt een kind hoe de baby in de buik komt, antwoord dan kort en waar, en overleg in het team wat de school daarover vertelt.',
    lv: [
      { zo: 'Kijk of er in de groep een kindje of een dier op komst is. Lees de zin; het kind maakt hem af en trekt de lijn.',
        b: [lijn({ n: 3, h: 690, picMax: 150, paren: JONG })], praat: 'Hoe weet je dat er een baby in een buik zit?' },
      { zo: 'Lees de zin en laat het kind het jong noemen. Daarna trekt het de lijn.',
        b: [lijn({ n: 5, h: 700, picMax: 122, paren: JONG })], praat: 'Welke dierenbaby’s kunnen al snel lopen? En een mensenbaby?' },
      { zo: 'Het kind trekt de lijnen. Daarna zet het de plaatjes van het kindje op volgorde en vertelt erbij.',
        b: [lijn({ n: 4, h: 460, picMax: 102, paren: JONG }), orde({ cols: 4, h: 230, rijen: [GROEI] })], praat: 'Wat kun jij nu, dat je als baby nog niet kon?' },
    ],
  }, { slug: 'baby-in-the-belly', name: 'A Baby Grows in the Belly: Who Has Which Young?' });

add({ vVoer: ['hondenvoer', 'w:torrfoder'], vWater: ['een bak vers water', 'w:vattenskal'], vHooi: ['hooi', 'w:ho'], vHok: ['een schoon hok', 'w:bur'], vMand: ['een mand om in te slapen', 'x:mand'], vAquarium: ['schoon water met planten', 'o:aquariumvide'], vVlok: ['visvoer', 'o:flocons'], vKrab: ['een krabpaal', 'w:klosbrada'], vBak: ['een kattenbak', 'w:kattlada'] });
p('K-971', 'dierzorg', 'Zorgen voor dieren: kijk rustig en doe zacht',
  ['Is dat lief voor het dier? Omcirkel een duim.', 'Wat heeft dit dier nodig? Omcirkel het.', 'Luister. Zou het dier dat fijn vinden? Omcirkel een duim. Teken een dier.'],
  'Rustig naar dieren kijken en vertellen wat een dier van ons nodig heeft.',
  {
    letop: 'Vraag het altijd eerst aan het baasje voordat je een dier aait. Laat een dier dat eet, slaapt of wegloopt met rust. Was daarna de handen. Denk aan allergieën in de groep.',
    lv: [
      { zo: 'Bekijk eerst een paar dagen een slak in een bak en zet hem daarna terug waar hij vandaan kwam. Vertel wat het kind op het plaatje doet. Is dat fijn voor de slak?',
        b: [oordeel({ n: 4, h: 690, bank: [{ p: 's:e-salade#1', ok: true, say: 'Het kind geeft de slak een blaadje sla.' }, { p: 's:e-eau#4', ok: true, say: 'Het kind maakt het in de bak een beetje vochtig.' }, { p: 's:e-regarde#3', ok: true, say: 'Het kind kijkt met een loep.' }, { p: 's:e-pose#5', ok: true, say: 'Het kind zet de slak voorzichtig neer.' }, { p: 's:e-secoue#*', ok: false, say: 'Het kind schudt met de bak.' }, { p: 's:e-tape#*', ok: false, say: 'Het kind tikt hard op het glas.' }, { p: 's:e-bonbon#*', ok: false, say: 'Het kind geeft de slak een snoepje.' }, { p: 's:e-soleil#*', ok: false, say: 'De bak blijft in de volle zon staan.' }] })], praat: 'Hoe weet je of een dier bang is? Een slak trekt zijn voelsprieten in.' },
      { zo: 'Noem het dier en de drie plaatjes. Wat heeft dit dier nodig? Het kind omcirkelt het.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 160, free: true, bank: [{ say: 'De hond heeft honger. Wat krijgt hij?', lead: 'pets/dog', r: 'vVoer', x: ['chocola', 'vHooi', 'vVlok'] }, { say: 'Het konijn knabbelt de hele dag. Waaraan?', lead: 'farm animals/rabbit', r: 'vHooi', x: ['vVlok', 'ijsje'] }, { say: 'De kat wil haar nagels scherpen. Waaraan mag dat?', lead: 'pets/cat', r: 'vKrab', x: ['bank', 'schoenen', 'boek'] }, { say: 'De goudvis woont in …', lead: 'pets/goldfish', r: 'vAquarium', x: ['vMand', 'vHok', 'doos'] }, { say: 'De cavia zoekt een droge plek om te slapen en te eten. Welke?', lead: 'pets/guinea_pig', r: 'vHok', x: ['vAquarium', 'emmer', 'rugzak'] }, { say: 'De kat moet plassen. Waar gaat ze heen?', lead: 'farm animals/cat', r: 'vBak', x: ['bed', 'vAquarium', 'schoenen'] }, { say: 'Het is een warme dag. Wat heeft de hond nodig?', lead: 'farm animals/dog', r: 'vWater', x: ['ijsje', 'sjaal', 'vHooi'] }, { say: 'De vis krijgt een klein beetje eten. Wat?', lead: 'pets/fish', r: 'vVlok', x: ['kaas', 'vVoer', 'vHooi'] }] })], praat: 'Wie zorgt er voor het dier als wij vakantie hebben?' },
      { zo: 'Lees de zin en denk als het dier: zou ik dat fijn vinden? Daarna tekent het kind een dier met alles wat het nodig heeft.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Ik vraag het baasje: mag ik je hond aaien?', ok: true }, { t: 'De poes loopt weg. Ik laat haar gaan.', ok: true }, { t: 'Ik doe zacht en praat rustig.', ok: true }, { t: 'De hond eet. Ik wacht tot zijn bak leeg is.', ok: true }, { t: 'Ik zet het lieveheersbeestje terug op een blad.', ok: true }, { t: 'De hond slaapt. Ik kruip boven op hem.', ok: false }, { t: 'Ik trek het konijn aan zijn oren omhoog.', ok: false }, { t: 'Ik neem het kikkertje mee naar huis in mijn jaszak.', ok: false }, { t: 'Ik ren gillend op de schapen af.', ok: false }, { t: 'Ik geef de hond een stuk chocola.', ok: false, key: 'daar wordt een hond heel ziek van' }] }), teken({ h: 230 })], praat: 'Wat kan een dier niet zelf zeggen? Hoe laat het dat dan merken?' },
    ],
  });
module.exports = LIST;

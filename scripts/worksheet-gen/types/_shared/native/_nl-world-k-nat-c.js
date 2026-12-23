/**
 * _nl-world-k-nat-c.js: the Dutch groep 2 pages of batch nl-world-k, natuur en techniek, part c: moestuin en kriebelbeestjes,
 * water en bootjes, duwen, trekken en magneten, bouwen en techniek, aarde en zon. The same form as part a.
 */
'use strict';
const K = require('./_nl-world-k-kit.js');
const { kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, eigen, proef, teken, vrij, wissel, plaat, add, pic, cell, wOf, V } = K;
const LIST = [];
const p = (id, mode, title, lv, doel, spec, nieuw) => LIST.push({ id, mode, title, lv, doel, spec: { doel, ...spec }, ...(nieuw ? { nieuw } : {}) });
const nr = (env) => K.SV.noOf(env.ctx);

/* ================================================================ 8. moestuin en kriebelbeestjes */
const RADIJS = [{ w: 'zaadjes zaaien', p: 'a:o1' }, { w: 'water geven', p: 'a:o2' }, { w: 'er komen blaadjes', p: 'a:o3' }, { w: 'radijsjes oogsten', p: 'a:o4' }], TULP = [{ w: 'de bol planten in de herfst', p: 'n:tulp1' }, { w: 'de bol wacht onder de sneeuw', p: 'n:tulp2' }, { w: 'de blaadjes komen boven', p: 'n:tulp3' }, { w: 'de tulp bloeit', p: 'n:tulp4' }];
add({ zakjeZaad: ['een zakje zaad', 'o:sachetgraines'], schepje: ['een schepje', 'toys/shovel'], hark: ['een hark', 'around the house/rake'], bloempot: ['een pot met aarde', 'o:pot'], mandje: ['een mandje', 'o:paniervide'], tuinhand: ['tuinhandschoenen', 'w:handskar'] });
p('K-972', 'moestuin', 'In de moestuin: zaaien, water geven, oogsten',
  ['Wat gebeurt er eerst? Schrijf 1, 2 en 3. Teken wat jij wilt zaaien.', 'Zet de tuin op volgorde. Schrijf 1, 2, 3 en 4.', 'Wat heb je nodig voor dit werk? Omcirkel het. Teken jullie tuin.'],
  'Vertellen wat je doet van zaadje tot oogst en welk gereedschap je pakt.',
  {
    letop: 'Was na het tuinieren de handen, en was de oogst voordat jullie proeven. Een hark ligt met de tanden naar beneden.',
    lv: [
      { zo: 'Zaai eerst echt iets: radijs is na vier tot zes weken klaar. Vertel samen wat er op de plaatjes gebeurt; het kind schrijft 1, 2 en 3.',
        b: [orde({ cols: 2, h: 690, last: 'x', rijen: [[RADIJS[0], RADIJS[2], RADIJS[3]], [TULP[0], TULP[2], TULP[3]], [RADIJS[0], RADIJS[1], RADIJS[2]]] })], key: 'In het lege vak tekent het kind wat het zelf zou willen zaaien.', praat: 'Hoe weet je dat het zaadje onder de grond aan het groeien is?' },
      { zo: 'Bedek het blad en laat het kind eerst vertellen hoe het gaat. Daarna nummert het de vier plaatjes.',
        b: [orde({ cols: 2, h: 690, rijen: [RADIJS, TULP] })], praat: 'Wat is anders bij een bol dan bij een zaadje?' },
      { zo: 'Lees wat we in de tuin gaan doen. Welk ding heb je daarbij nodig? Onderaan tekent het kind jullie tuin zoals hij nu is, met vandaag erbij.',
        b: [kies({ n: 4, h: 480, picMax: 104, free: true, bank: [{ say: 'De aarde is droog. We geven water.', r: 'gieter', x: ['hark', 'mandje', 'schaar'] }, { say: 'We maken een kuiltje voor de bol.', r: 'schepje', x: ['gieter', 'mandje', 'bezem'] }, { say: 'We halen de bladeren bij elkaar.', r: 'hark', x: ['zakjeZaad', 'gieter', 'lepel'] }, { say: 'We oogsten de radijsjes. Waar leggen we ze in?', r: 'mandje', x: ['hark', 'zakjeZaad', 'gieter'] }, { say: 'We gaan iets nieuws laten groeien. Wat strooien we?', r: 'zakjeZaad', x: ['steentje', 'hark', 'mandje'] }, { say: 'We halen brandnetels weg. Wat doe je eerst aan?', r: 'tuinhand', x: ['zakjeZaad', 'gieter', 'zonnehoed'] }, { say: 'We brengen een grote berg aarde weg.', r: 'kruiwagen', x: ['gieter', 'zakjeZaad', 'lepel'] }, { say: 'We zetten het kleine plantje op de vensterbank. Waarin?', r: 'bloempot', x: ['hark', 'schepje', 'tuinhand'] }] }), teken({ h: 200 })], praat: 'Wie geeft de plantjes water als het weekend is?' },
    ],
  });

const boon = (n) => 'x:boon#' + n;
/** a strip of pictures over the page: what this copy is about */
const strook = (fn, h = 150) => vrij((env) => { const l = fn(nr(env)); return { html: `<div style="display:flex;justify-content:center;gap:24px;width:${V}px;height:${h}px">${l.map((q) => cell(pic(q, 236, h - 14), `width:250px;height:${h}px;padding:4px`)).join('')}</div>`, words: l }; });
const PLEKJE = [['op de vensterbank, in het licht', 'o:fenetrearbre'], ['in een donkere kast', 'around the house/cabinet'], ['in de koelkast', 'o:fil#frigo'], ['zonder water: het papier blijft droog', 'x:geenwater'], ['bij de verwarming', 'o:au-radiateur']];
const ZAADJE = [['een maïskorrel', 'x:zaad#mais'], ['een erwt', 'x:zaad#erwt'], ['een zonnebloempit', 'x:zaad#zonnebloem'], ['een paar zaadjes tuinkers', 'x:zaad#tuinkers'], ['een pompoenpit', 'x:zaad#pompoen']];
p('K-771', 'bonendagboek', 'Mijn bonendagboek: ik denk, ik zie',
  ['Hier staat onze boon. Teken hem vandaag en later nog een keer.', 'Wat denk je dat er groeit? Teken het. Kijk later en teken wat je ziet.', 'Zet de boon op volgorde. Teken wat je denkt en wat je ziet.'],
  'Raden hoe een boon groeit, elke week kijken en tekenen wat je ziet.',
  {
    letop: 'Rauwe bonen niet opeten: daar word je ziek van. Gooi een boon die gaat schimmelen weg.',
    weten: 'Leg een bruine boon tussen nat watten- of keukenpapier en het glas van een pot, op een lichte plek. Na ongeveer een week ziet u meestal een worteltje. Dit blad gebruikt u dus twee keer, met een week of langer ertussen.',
    lv: [
      { zo: (v) => `Zet de boon samen in een glazen pot. Op dit blad staat hij ${PLEKJE[(v - 1) % 5][0]}. Vandaag tekent het kind in het linker vak wat het ziet. Bewaar het blad. Na een week of langer tekent het rechts hoe de boon er dan uitziet. Laat andere kinderen een pot op een andere plek zetten en vergelijk.`,
        b: [strook((v) => ['x:potboon', PLEKJE[(v - 1) % 5][1]]), teken({ n: 2, h: 526, bij: ['x:dag#1', 'x:dag#2'] })], key: 'Elke eerlijke tekening van wat het kind ziet is goed.', praat: 'Wat is er veranderd? Wat is hetzelfde gebleven?' },
      { zo: (v) => `Leg in de pot naast de boon ook ${ZAADJE[(v - 1) % 5][0]}. ` + 'Links een denkwolkje: het kind tekent wat het dénkt dat er uit de twee zaden groeit. Kijk na een week. Rechts, bij het oog, tekent het wat het echt ziet. Vergelijk de twee.',
        b: [strook((v) => [boon(1), ZAADJE[(v - 1) % 5][1]]), teken({ n: 2, h: 526, bij: ['x:denk', 'x:kijk'] })], key: 'Wat je denkt mag anders zijn dan wat je ziet: dat is onderzoeken.', praat: 'Klopte het met wat je dacht? Welk zaad was het snelst?' },
      { zo: 'Het kind nummert eerst hoe een boon groeit. Daarna kijkt het naar zijn eigen pot. Links tekent het hoe de boon er volgende week uitziet, denkt het. Rechts tekent het hem een week later.',
        b: [orde({ cols: 4, h: 230, rijen: [[1, 2, 3, 4].map((n) => ({ w: ['de boon', 'er komt een worteltje', 'het steeltje komt omhoog', 'de eerste blaadjes gaan open'][n - 1], p: boon(n) }))] }), teken({ n: 2, h: 440, bij: ['x:denk', 'x:kijk'] })], praat: 'Groeien alle bonen in de klas even snel? Hoe zou dat komen?' },
    ],
  });

const ZES = ['lieveheersbeestje', 'mier', 'bij', 'vlinder', 'hommel', 'libel', 'sprinkhaan', 'wesp'], NUL = ['slak', 'naaktslak', 'worm'], ACHT = ['spin', 'web', 'pissebed', 'miljoenpoot'];
add({ spinWeb: ['een spin in haar web', 'o:toile~1'] });
p('K-973', 'kriebelbeestjes', 'Kriebelbeestjes: hoeveel poten tel je?',
  ['Tel de poten. Welk beestje heeft er zes? Omcirkel het.', 'Geen poten, zes poten of acht en meer? Kleur het rondje.', 'Luister. Wie ben ik? Omcirkel het beestje. Teken zelf een beestje.'],
  'Kleine dieren van dichtbij bekijken en sorteren op het aantal poten.',
  {
    letop: 'We kijken en maken niets dood. Til een steen rustig op en leg hem daarna weer precies terug. Was de handen.',
    lv: [
      { zo: 'Ga eerst buiten zoeken onder een steen of een plank, met een loep. Noem de beestjes van de rij. Het kind telt de poten met een vinger en omcirkelt het beestje met zes poten.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 138, free: true, bank: ZES.map((r, i) => ({ say: ['Welk beestje heeft zes poten?', 'Tel goed: wie heeft er zes?', 'Drie poten aan elke kant. Wie is dat?', 'Zoek de zes poten.'][i % 4], r, x: NUL.concat(['spin', 'pissebed', 'miljoenpoot']) })) })], praat: 'Een beestje met zes poten is een insect. Welke heb jij vandaag gezien?' },
      { zo: 'Noem het beestje. Het kind telt en kleurt het rondje: geen poten, zes poten, of acht en meer.',
        b: [tabel({ n: 6, h: 690, headH: 112, kop: [['nul', 'geen poten', 'x:poten#0'], ['zes', 'zes poten', 'x:poten#6'], ['acht', 'acht of meer', 'x:poten#8']], bak: [NUL, ZES, ['spin', 'pissebed', 'miljoenpoot']] })], weten: 'Een pissebed heeft veertien poten. Hij is geen insect, maar familie van de krab. Een spin heeft acht poten.', praat: 'Hoe komt een slak vooruit zonder poten?' },
      { zo: 'Lees het raadsel twee keer. Het kind mag de poten op zijn vingers meetellen. Daarna tekent het een beestje met het goede aantal poten.',
        b: [kies({ n: 4, k: 4, h: 510, picMax: 112, free: true, bank: [
          { say: 'Ik heb acht poten en ik maak een web.', r: 'spin', x: ['mier', 'slak', 'libel', 'worm'] }, { say: 'Ik heb zes poten en ik ben rood met zwarte stippen.', r: 'lieveheersbeestje', x: ['spin', 'hommel', 'naaktslak', 'pissebed'] },
          { say: 'Ik heb geen poten en ik draag mijn huis op mijn rug.', r: 'slak', x: ['worm', 'mier', 'pissebed', 'spin'] }, { say: 'Ik heb geen poten en ik graaf gangen in de grond.', r: 'worm', x: ['miljoenpoot', 'slak', 'mier', 'pissebed'] },
          { say: 'Ik heb zes poten. Ik ben dik en harig en ik zoem van bloem naar bloem.', r: 'hommel', x: ['libel', 'spin', 'sprinkhaan', 'rups'] }, { say: 'Ik heb veertien poten en ik zit graag onder een natte steen.', r: 'pissebed', x: ['mier', 'spin', 'lieveheersbeestje', 'naaktslak'] },
          { say: 'Ik heb zes poten en ik spring heel ver door het gras.', r: 'sprinkhaan', x: ['slak', 'vlinder', 'miljoenpoot', 'worm'] }, { say: 'Ik ben heel klein. Ik heb zes poten en ik loop met mijn zussen in een lange rij.', r: 'mier', x: ['sprinkhaan', 'spin', 'libel', 'slak'] },
        ] }), teken({ h: 160 })], praat: 'Bedenk samen zelf een raadsel over een beestje.' },
    ],
  });

add({ kWater: ['een plas water', 'a:damm'], kPlanten: ['waterplanten', 'a:kaveldun'], kStenen: ['stenen om onder te schuilen', 'o:smasten'], kInsect: ['vliegen en muggen', 'o:mouche'], kGras: ['hoog gras', 'o:herbehaute'], kDril: ['een ondiepe rand', 'x:oever'] });
p('K-692', 'kikkerhuis', 'Een plek voor de kikker: wat heeft hij nodig?',
  ['Wat heeft een kikker nodig? Omcirkel drie dingen.', 'Waar vind je dit dier? Omcirkel de plek.', 'Omcirkel wat de kikker nodig heeft. Teken dan zelf een fijne vijver.'],
  'Bedenken wat een dier nodig heeft om ergens te kunnen wonen.',
  {
    letop: 'Water is altijd gevaarlijk: ga alleen met genoeg volwassenen naar een sloot of vijver, en blijf ernaast. Kikkers, padden en kikkerdril laten we in de natuur.',
    weten: 'Kikkers leven graag bij een ondiepe sloot of vijver met planten en een schuine rand, zodat ze er weer uit kunnen. Vissen eten kikkerdril en kikkervisjes op.',
    lv: [
      { zo: 'Vertel over een kikker die een nieuwe plek zoekt. Noem de plaatjes. Het kind omcirkelt de drie dingen die een kikker nodig heeft.',
        b: [alle({ need: 3, n: 6, cols: 2, h: 690, picMax: 190, say: 'Wat heeft een kikker nodig om te wonen?', ja: ['kWater', 'kPlanten', 'kStenen', 'kInsect', 'kGras'], nee: ['bed', 'televisie', 'fiets', 'paraplu', 'zeep', 'schoenen', 'lamp'] })], praat: 'Waarom kan een kikker niet in onze klas wonen?' },
      { zo: 'Noem het dier en de drie plekken. Waar vindt het eten, water en een schuilplek? Het kind omcirkelt die plek.',
        b: [kies({ n: 4, h: 690, leadW: 140, picMax: 130, free: true, bank: [['kikker', 'x:plek#sloot', 'de sloot', [1, 2, 4], 'Waar legt een kikker haar eitjes?'], ['eekhoorn', 'x:plek#bos', 'het bos', [0, 2, 3]], ['haas', 'x:plek#weiland', 'het weiland', [0, 3, 4]], ['worm', 'x:plek#grond', 'onder de grond', [0, 4]], [null]].filter((q) => q[0]).concat([['reiger', 'x:plek#sloot', 'de sloot', [1, 3], 'Waar zoekt een reiger zijn eten?'], ['specht', 'x:plek#bos', 'het bos', [0, 2, 4]], ['kievit', 'x:plek#weiland', 'het weiland', [1, 3, 4]], [['een zeehond', 'w:knubbsal'], 'x:plek#zee', 'de zee', [1, 2, 3]]]).map(([d, r, w, x, vraag]) => { const P = [['de sloot', 'x:plek#sloot'], ['het bos', 'x:plek#bos'], ['het weiland', 'x:plek#weiland'], ['onder de grond', 'x:plek#grond'], ['de zee', 'x:plek#zee']]; return { say: vraag || `Waar woont ${wOf(d)}?`, lead: K.pOf(d), r: [w, r], g: w, x: x.map((i) => P[i]) }; }) })], praat: 'Welke dieren wonen er bij onze school?' },
      { zo: 'Het kind omcirkelt eerst alles wat bij een goede kikkervijver hoort. Daarna ontwerpt het zelf een vijver, met een plek waar de kikker eruit kan klimmen.',
        b: [alle({ need: 4, n: 8, cols: 4, h: 330, picMax: 124, say: 'Wat hoort bij een goede kikkervijver?', ja: ['kWater', 'kPlanten', 'kStenen', 'kInsect', 'kGras', 'kDril'], nee: ['zeep', 'televisie', 'kat', 'pizza', 'wasmachine', 'bank', 'broodrooster'] }), teken({ h: 350 })], praat: 'Hoe kunnen wij een dier bij de school een goede plek geven?' },
    ],
  });

/* ================================================================ 9. drijven, zinken en bootjes */
const MATROOS = [['de beer', 'toys/teddy_bear'], ['de kip', 'farm animals/hen'], ['het konijn', 'farm animals/rabbit'], ['de muis', 'forest creatures/mouse'], ['de robot', 'toys/robot']];
const matroos = (h) => vrij((env) => { const [w, q] = MATROOS[(nr(env) - 1) % 5]; return { html: `<div style="display:flex;gap:16px;width:${V}px;height:${h}px;justify-content:center">${[q, 'x:boot#leeg', 'x:water'].map((z) => cell(pic(z, h - 14), `width:210px;height:${h}px;padding:4px`)).join('')}</div>`, words: [w] }; });
add({ mKurk: ['kurken', 'w:korkar'], mFolie: ['aluminiumfolie', 'o:alu'], mFles: ['een lege fles', 'o:bouteillefermee'], mHout: ['een houten plankje', 'o:planchette'], mStok: ['stokjes', 'w:pinnar'], mBakje: ['een plastic bakje', 'o:barquette'], mDop: ['een halve walnoot', 'o:coquenoix'], mSteen: ['een steen', 'o:caillou'], mMoer: ['een ijzeren moer', 'o:ecrou'], mSleutel: ['een sleutel', 'o:clefer'], mKnikker: ['een ijzeren kogel', 'o:billeacier'], mLepel: ['een metalen lepel', 'o:cuilleremetal'], mWc: ['wc-papier', 'around the house/toilet_paper'], mTissue: ['een papieren zakdoekje', 'hospital/tissue'] });
const DRIJFT = ['mKurk', 'mFles', 'mHout', 'mBakje', 'mStok', 'mDop'], ZINKT = ['mSteen', 'mMoer', 'mSleutel', 'mKnikker', 'mLepel'];
p('K-699', 'bootplan', 'Een bootje bouwen: eerst het plan',
  ['Wie gaat er varen? Teken een bootje dat past.', 'Welke dingen drijven? Omcirkel drie. Teken dan je bootje.', 'Teken je plan. Bouw het. Teken daarna wat je hebt gemaakt.'],
  'Een bootje bedenken en tekenen voordat je het gaat bouwen.',
  {
    letop: 'Blijf bij de watertafel. Een volwassene snijdt; het kind knipt en plakt. Doekje klaar voor natte vloeren.',
    lv: [
      { zo: (v) => `Vertel: “${K.cap(MATROOS[(v - 1) % 5][0])} wil naar de overkant van de sloot, maar wil niet nat worden.” Het kind tekent een bootje dat groot genoeg is. Vraag bij elk deel: waar is dat voor?`, b: [matroos(150), teken({ h: 526 })], key: 'Elk bootje is goed. Vraag het kind om te vertellen wat het tekende.', praat: 'Hoe zorg je dat iedereen in het bootje droog blijft?' },
      { zo: 'Voel eerst aan echte spullen en raad: drijft dit of zinkt dit? Probeer het in de watertafel. Het kind omcirkelt drie dingen die blijven drijven en tekent daarmee zijn bootje.',
        b: [alle({ need: 3, n: 6, cols: 6, h: 150, picMax: 96, say: 'Waarmee kun je een bootje bouwen dat blijft drijven?', ja: DRIJFT, nee: ZINKT }), matroos(120), teken({ h: 390 })], praat: 'Welk stuk pak je het eerst?' },
      { zo: 'Links, bij het potlood, tekent het kind zijn plan: van voren of van opzij, met de spullen erbij. Dan bouwt het. Rechts tekent het wat er echt is gemaakt. Vergelijk samen: wat ging anders?',
        b: [matroos(150), teken({ n: 2, h: 526, bij: ['x:plan', 'x:klaar'] })], key: 'Een plan mag tijdens het bouwen veranderen. Vraag waarom.', praat: 'Wat zou je de volgende keer anders doen?' },
    ],
  });

p('K-700', 'boottest', 'Drijft ons bootje? Raden en uitproberen',
  ['Drijft dit bootje? Kleur wat je denkt. Probeer het dan uit.', 'Kleur wat je denkt en daarna wat je ziet. Teken jullie beste bootje.', 'Er is iets mis met het bootje. Wat helpt? Omcirkel het nummer. Teken je bootje.'],
  'Raden wat een bootje doet, het uitproberen en een oplossing zoeken.',
  {
    letop: 'Blijf bij het water. Veeg natte plekken op de vloer meteen droog.',
    lv: [
      { zo: 'Maak eerst de drie bootjes van dit blad. Links kleurt het kind wat het denkt: drijft het of zinkt het? Zet het bootje in het water. Rechts kleurt het kind wat het ziet.',
        b: [proef({ n: 3, h: 690, headH: 110, leadW: 210, kop: [['drijft', 'o:bat-flotte'], ['zinkt', 'o:bat-coule']], bank: BOOTJES() })], key: 'Het water geeft het antwoord. Anders dan je dacht? Prima, zo leer je iets.', praat: 'Wat zag je gebeuren? Welk bootje bleef drijven?' },
      { zo: 'Test de vier bootjes. Het kind kleurt eerst alle rondjes bij het denkwolkje. Test dan één voor één en kleur bij het oog. Teken onderaan het bootje dat het beste bleef drijven.',
        b: [proef({ n: 4, h: 500, headH: 84, leadW: 156, kop: [['drijft', 'o:bat-flotte'], ['zinkt', 'o:bat-coule']], bank: BOOTJES() }), teken({ h: 180 })], key: 'Het water geeft het antwoord.', praat: 'Welk bootje deed het anders dan je dacht?' },
      { zo: 'Lees het probleem en de drie ideeën. Welk idee helpt echt? Bouw en test daarna zelf; het kind tekent hoe het bootje beter werd.',
        b: [hoor({ n: 4, h: 470, bank: [
          { lead: 'o:bat-penche', v: 'Het bootje hangt scheef. Wat helpt?', r: 'de spullen in het midden leggen', x: ['alles aan één kant leggen', 'nog een zwaar ding op de lage kant zetten'] }, { lead: 'o:bat-coule', v: 'Het bootje zinkt, want er liggen veel stenen in. Wat helpt?', r: 'er een paar stenen uit halen', x: ['er nog een steen bij leggen', 'het bootje een andere kleur geven'] },
          { lead: 'x:bootgat', v: 'Er zit een gaatje in de bodem. Wat helpt?', r: 'er waterdichte tape op plakken', x: ['het gaatje groter maken', 'er een papieren zakdoekje in stoppen'] }, { lead: 'x:bootlaag', v: 'Het water loopt over de rand naar binnen. Wat helpt?', r: 'de rand hoger maken', x: ['de rand eraf knippen', 'harder tegen het bootje blazen dan daarnet'] },
          { lead: 'x:bootpapier', v: 'Het papier wordt nat en slap. Wat helpt?', r: 'er folie omheen doen', x: ['nog een laag wc-papier erop leggen', 'er meer water op gieten'] }, { lead: 'x:bootzeil', v: 'Het bootje ligt stil. Hoe komt het vooruit, zonder te duwen?', r: 'met een zeil, en dan blazen', x: ['met een zware steen aan een touw', 'door heel stil te wachten'] },
          { lead: 'x:bootmast', v: 'Het zeil valt steeds om. Wat helpt?', r: 'de mast in een klont klei zetten', x: ['het zeil nog veel groter maken', 'de mast los op het bootje leggen'] },
        ] }), teken({ h: 200 })], praat: 'Welk idee gaan jullie als eerste proberen?' },
    ],
  });
function BOOTJES() { return [['een bootje van folie', 'x:droog#folie'], ['een bootje van papier', 'x:droog#papier'], ['een plastic bakje', 'x:droog#bakje'], ['een vlot van stokjes', 'x:droog#vlot'], ['een halve walnoot met een zeiltje', 'x:droog#noot'], ['een bootje van kurken', 'x:droog#kurk'], ['een balletje van klei', 'x:droog#klei'], ['een schaaltje van klei', 'x:droog#kleischaal']]; }

const VORM = [[0, 1], [2, 0], [1, 2], [0, 2], [2, 1]];
const LAAD = (b, n) => [`een bootje met ${n} ${n === 1 ? 'knikker' : 'knikkers'}`, `x:laad#${b}-${n}`];
p('K-974', 'lading', 'Welk bootje kan het meeste dragen?',
  ['In welk bootje liggen de meeste knikkers? Omcirkel het.', 'Van weinig naar veel knikkers: schrijf 1, 2, 3 en 4.', 'Hoeveel knikkers kan jouw bootje dragen? Raad, test en teken.'],
  'Tellen hoeveel een bootje kan dragen en bootjes met elkaar vergelijken.',
  {
    letop: 'Knikkers zijn niets voor kinderen die nog dingen in hun mond stoppen. Tel ze na afloop samen terug in de bak.',
    weten: 'Een breed bootje met een hoge rand kan meestal meer dragen dan een smal of plat bootje, als ze van evenveel folie zijn gemaakt.',
    lv: [
      { zo: 'Doe eerst de proef: maak van even grote stukken folie een smal en een breed bootje en leg er één voor één knikkers in. Op het blad telt het kind de knikkers per bootje. Dat bootje met de meeste is het sterkst.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 150, free: true, namen: false, bank: [[7, 4, 2], [6, 3, 5], [8, 5, 3], [5, 2, 4], [9, 6, 3], [7, 5, 6], [4, 1, 3], [8, 6, 7]].map(([r, ...x], i) => ({ say: 'Welk bootje draagt de meeste knikkers?', r: LAAD(i % 3, r), key: `het bootje met ${r} knikkers`, x: x.map((q, j) => LAAD((i + j + 1) % 3, q)) })) })], praat: 'Wat doet het bootje als er één knikker te veel in ligt?' },
      { zo: 'Het kind telt de knikkers in elk bootje. Het bootje met de minste knikkers krijgt nummer 1.',
        b: [orde({ cols: 2, h: 690, rijen: [[2, 4, 5, 8], [1, 3, 6, 7], [3, 4, 6, 9], [2, 5, 6, 7], [1, 4, 7, 8]].map((l, i) => l.map((n, j) => ({ w: `${n} ${n === 1 ? 'knikker' : 'knikkers'}`, p: LAAD((i + j) % 3, n)[1] }))) })], praat: 'Hoeveel knikkers liggen er in alle bootjes samen? Hoe tel je dat handig?' },
      { zo: 'Het kind raadt hoeveel knikkers zijn bootje kan dragen en zet bij het denkwolkje evenveel streepjes. Dan legt het er één voor één knikkers in, tot het zinkt. Bij het oog zet het een streepje voor elke knikker die bleef drijven. Verander daarna één ding en test nog eens.',
        b: [vrij((env) => ({ html: `<div style="display:flex;flex-direction:column;gap:12px;width:${V}px">${[0, 1].map((i) => `<div style="display:flex;gap:12px;align-items:center;height:160px;width:${V}px">${K.num(i + 1)}${cell(pic(`x:laad#${VORM[(nr(env) - 1) % 5][i]}-0`, 130, 130), 'width:150px;height:150px;padding:4px')}${['x:denk', 'x:kijk'].map((q) => `<div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;flex:1 1 0;height:156px"><div style="position:absolute;left:6px;top:6px">${pic(q, 56, 56, K.again)}</div></div>`).join('')}</div>`).join('')}</div>`, words: VORM[(nr(env) - 1) % 5] })), teken({ h: 340 })], key: 'De proef geeft het antwoord. In het grote vak tekent het kind het bootje dat het meeste droeg.', praat: 'Wat heb je veranderd? Droeg je bootje daarna meer of minder?' },
    ],
  });

/* ================================================================ 10. duwen, trekken en magneten */
const mes = (l) => l;
p('K-825', 'proefregels', 'Slimme onderzoekers doen veilig',
  ['Is dat veilig? Omcirkel een duim bij elk plaatje.', 'Wat heb je nodig voor dit onderzoek? Omcirkel het.', 'Luister. Is dat een goede afspraak? Omcirkel een duim. Teken een proef.'],
  'Afspraken kennen om veilig te onderzoeken en te experimenteren.',
  {
    letop: 'Losse magneetjes en knoopcellen zijn heel gevaarlijk als een kind ze inslikt: gebruik alleen grote, hele magneten. Ingeslikt? Bel meteen 112.',
    lv: [
      { zo: 'Vertel samen wat het kind op het plaatje doet. Doet het veilig onderzoek? Dan de duim omhoog.',
        b: [oordeel({ n: 4, h: 690, bank: [{ p: 'x:lab#kijk1', ok: true, say: 'Het kind kijkt met een loep naar een blaadje.' }, { p: 'x:lab#opruim4', ok: true, say: 'Het kind veegt gemorst water meteen op.' }, { p: 'x:lab#vraag3', ok: true, say: 'Het kind vraagt eerst aan een volwassene: mag ik dit gebruiken?' }, { p: 'x:lab#hand6', ok: true, say: 'Het kind wast na de proef zijn handen.' }, { p: 'x:lab#proef*', ok: false, w: 'x:lab#proef', say: 'Het kind likt aan iets uit het potje. Het weet niet wat het is.' }, { p: 'x:lab#mond*', ok: false, w: 'x:lab#mond', say: 'Het kind stopt een kraaltje in zijn mond.' }, { p: 'w:springsax#*', ok: false, say: 'Het kind rent met een schaar.' }, { p: 'x:lab#gooi*', ok: false, w: 'x:lab#gooi', say: 'Het kind gooit met stenen in de klas.' }].map((q) => q) })], praat: 'Wat doe je als er toch iets kapotvalt?' },
      { zo: 'Lees wat we gaan onderzoeken en noem de drie dingen. Het kind omcirkelt wat je daarbij goed kunt gebruiken.',
        b: [kies({ n: 4, h: 690, picMax: 138, free: true, bank: [{ say: 'We willen de poten van een mier goed zien.', r: 'loep', x: ['hamer', 'emmer', 'fluit'] }, { say: 'We willen weten hoe lang het lint is.', r: 'liniaal', x: ['gieter', 'loep', 'lepel'] }, { say: 'We werken met verf en water. Wat doe je aan?', r: 'schort', x: ['muts', 'zonnehoed', 'sjaal'] }, { say: 'We willen in een donker hoekje kijken.', r: 'zaklamp', x: ['spons', 'kwast', 'schep'] }, { say: 'We willen weten of deze paperclip van ijzer is.', r: ['een magneet', 'a:magnet'], x: ['kam', 'gum', 'spons'] }, { say: 'We timmeren met een volwassene. Wat zetten we op tegen splinters in je ogen?', r: ['een veiligheidsbril', 'w:skyddsglas'], x: ['zonnehoed', 'sjaal', 'horloge'] }, { say: 'We willen weten hoe warm het water is.', r: 'thermometer', x: ['schaar', 'liniaal', 'vork'] }, { say: 'We willen onthouden wat we zagen.', r: ['potlood en papier', 'x:plan'], x: ['lepel', 'emmer', 'bezem'] }] })], praat: 'Wat zou jij weleens willen onderzoeken?' },
      { zo: 'Lees de zin. Is dat een goede afspraak voor onderzoekers? Het kind omcirkelt een duim. Daarna tekent het een proef die het zelf wil doen.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'Eerst luisteren we, dan beginnen we.', ok: true }, { t: 'We ruiken voorzichtig, met wat afstand.', ok: true }, { t: 'We delen de spullen, zodat iedereen kan kijken.', ok: true }, { t: 'Na afloop zetten we alles terug op zijn plek.', ok: true }, { t: 'Het mag mislukken. Dan proberen we het anders.', ok: true }, { t: 'Wie het hardst duwt, mag het langst.', ok: false }, { t: 'Als er glas breekt, raap ik het zelf op.', ok: false }, { t: 'Ik mag alles proeven, want het is een proef.', ok: false }, { t: 'Als het niet lukt, gooi ik het weg en stop ik.', ok: false }, { t: 'Ik pak de magneet af, want ik heb haast.', ok: false }] }), teken({ h: 230 })], praat: 'Welke afspraak vinden jullie de belangrijkste?' },
    ],
  });
add({ spons: ['een spons', 'kitchen tools/sponge'] });

const DUW = [['de winkelwagen', 'a:k_kart'], ['de zware doos', 'a:k_lada'], ['de schommel', 'a:k_gunga'], ['de sneeuwbal', 'a:k_snoboll'], ['de kinderwagen', 'a:k_barnvagn'], ['de kruiwagen', 'a:k_skottkarra']], TREK = [['de slee', 'a:d_pulka'], ['het wagentje', 'a:d_vagn'], ['het touw', 'a:d_rep'], ['de la', 'a:d_lada']];
p('K-694', 'duwtrek', 'Duwen of trekken?',
  ['Wie duwt er? Omcirkel dat plaatje.', 'Duwen of trekken? Kleur het rondje.', 'Duwen of trekken? Omcirkel het. Teken iets wat jij duwt of trekt.'],
  'Ontdekken wanneer je duwt en wanneer je trekt om iets te laten bewegen.',
  {
    letop: 'Niet duwen tegen elkaar. Trek de slee of kar niet aan een touw om je hals of pols.',
    lv: [
      { zo: 'Doe het eerst na in de gymzaal: duw een mat, trek een touw. Kijk dan per rij naar de armen: duwt het kind iets van zich af, of trekt het iets naar zich toe? Het kind omcirkelt wie duwt.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 150, free: true, namen: false, bank: DUW.map((r, i) => ({ say: 'Wie duwt?', r, key: 'het kind bij ' + r[0], x: [TREK[i % 4], TREK[(i + 1) % 4]] })) })], praat: 'Wat gebeurt er als je heel zacht duwt? En heel hard?' },
      { zo: 'Vertel wat er beweegt. Duwt het kind, of trekt het? Een kruiwagen kan allebei; op het plaatje duwt het kind hem.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 96, leadW: 180, kop: [['duwen', 'duwen', 'x:pijl#duw'], ['trekken', 'trekken', 'x:pijl#trek']], bak: [DUW.map(([w, q]) => ({ t: [w, q], say: `Kijk naar ${w}.` })), TREK.map(([w, q]) => ({ t: [w, q], say: `Kijk naar ${w}.` }))] })], praat: 'Zoek in de klas drie dingen om te duwen en drie om te trekken.' },
      { zo: 'Nu staat er geen kind bij. Speel het na in de lucht: wat doen je armen? Het kind omcirkelt het plaatje met duwen of met trekken. Daarna tekent het zelf iets wat je duwt of trekt.',
        b: [vrij((env) => kies({ n: 4, k: 2, h: 480, picMax: 110, leadW: 150, free: true, dubbel: 2, namen: false, bank: [['Je drukt op de bel van de voordeur.', 'x:ding#bel', 'd'], ['Je trekt je sok aan.', 'w:strumpor', 't'], ['Je haalt een wortel uit de grond.', 'x:ding#wortel', 't'], ['Je rijdt met de winkelwagen naar de kassa.', 'At the Supermarket/cart', 'd'], ['Je haalt het touw naar je toe om het bootje binnen te halen.', 'x:ding#boot', 't'], ['Je schuift het laatste puzzelstuk op zijn plek met je vinger.', 'n:puzzel', 'd'], ['Je stopt een muntje in je spaarpot.', 'x:ding#spaarpot', 'd'], ['Je doet je rits omhoog.', 'x:ding#rits', 't']].map(([say, lead, w]) => ({ say: say.replace('Je trekt je sok aan', 'Je haalt je sok omhoog over je hiel'), lead, r: w === 'd' ? ['duwen', 'x:pijl#duw'] : ['trekken', 'x:pijl#trek'], x: [w === 'd' ? ['trekken', 'x:pijl#trek'] : ['duwen', 'x:pijl#duw']] })) })(env)), teken({ h: 200 })], praat: 'Een deur kun je duwen én trekken. Hoe zie je aan de deur wat je moet doen?' },
    ],
  });

p('K-698', 'helling', 'Van de helling: welk autootje gaat het snelst?',
  ['Op welke helling rijdt het autootje het snelst? Omcirkel die.', 'Van bijna plat naar heel steil: schrijf 1, 2, 3 en 4.', 'Raad eerst en probeer het uit. Kleur wat je ziet. Teken de snelste baan.'],
  'Hellingen vergelijken en uitproberen wanneer een autootje sneller rijdt.',
  {
    letop: 'Laat niemand onder of vlak voor de helling zitten als er iets naar beneden rolt.',
    lv: [
      { zo: 'Bouw eerst twee hellingen met planken en boeken, de ene steiler dan de andere. Laat twee gelijke autootjes tegelijk los. Op het blad kijkt het kind welke plank het steilst staat: daar gaat het autootje het snelst naar beneden.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 150, free: true, dubbel: 3, namen: false, bank: [[4, 1, 2], [3, 0, 1], [4, 2, 0], [2, 0, 1], [4, 3, 1], [3, 1, 2]].map(([r, ...x]) => ({ say: 'Op welke helling rijdt het autootje het snelst naar beneden?', g: 'h' + r + x, r: ['de steilste helling', 'x:helling#' + r], x: x.map((q) => ['een minder steile helling', 'x:helling#' + q]) })) })], praat: 'Waar op het schoolplein is een helling? Waarom is die er?' },
      { zo: 'Kijk goed hoe schuin elke plank staat. Bijna plat is nummer 1.',
        b: [orde({ cols: 2, h: 690, rijen: [[0, 1, 2, 4], [0, 2, 3, 4], [0, 1, 3, 4], [0, 1, 2, 3]].map((l) => l.map((n, i) => ({ w: ['bijna plat', 'een beetje schuin', 'schuin', 'heel steil'][i], p: 'x:helling#' + n }))) })], praat: 'Is een glijbaan steiler dan de oprit voor een rolstoel? Waarom?' },
      { zo: 'Leg op drie even schuine planken iets anders: niets, een handdoek, schuurpapier of ribbelkarton. Het kind kleurt eerst wat het denkt: rijdt het autootje snel of langzaam? Laat het autootje los zonder te duwen en kleur wat je ziet.',
        b: [proef({ n: 3, h: 480, headH: 90, leadW: 150, kop: [['snel', 'x:snel'], ['langzaam', 'x:langzaam']], bank: [['een gladde plank', 'x:baan#glad'], ['een plank met een handdoek', 'x:baan#handdoek'], ['een plank met ribbelkarton', 'x:baan#ribbel'], ['een plank met een stuk tapijt', 'x:baan#tapijt'], ['een plank met schuurpapier', 'x:baan#schuur']] }), teken({ h: 200 })], key: 'De proef geeft het antwoord. In het vak tekent het kind de baan waarop het autootje het snelst ging.', praat: 'Was het eerlijk? Hetzelfde autootje, even hoog, en niet geduwd?' },
    ],
  });

const PLAKT = ['spijker', 'paperclip', 'schroef', 'moer'], NIET = ['houtblok', 'kurk', 'plastiekLiniaal', 'kraal', 'elastiek', 'papier', 'gum', 'wol'];
p('K-897', 'magneet', 'Magneten: wat blijft hangen?',
  ['Trekt de magneet dit aan? Kleur het rondje.', 'Wat blijft er aan de magneet hangen? Omcirkel vier dingen.', 'Trekken ze elkaar aan of duwen ze weg? Omcirkel. Test en teken vier dingen.'],
  'Onderzoeken wat een magneet aantrekt en wat hij laat liggen.',
  {
    letop: 'Gebruik grote, hele magneten. Losse kleine magneetjes zijn levensgevaarlijk als je ze inslikt. Houd magneten weg van telefoons en bankpassen, en van mensen met een pacemaker.',
    weten: 'Een magneet trekt ijzer en de meeste soorten staal aan. Hout, plastic, papier, koper en aluminium niet. Niet alles van metaal blijft dus hangen: test het altijd zelf.',
    lv: [
      { zo: 'Leg een bak met spullen klaar en onderzoek eerst echt. Op het blad noemt u het ding; het kind kleurt: blijft het hangen of niet?',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, kop: [['ja', 'blijft hangen', 'o:aimant'], ['nee', 'blijft liggen', 'x:magneetleeg']], bak: [PLAKT.concat([['een ijzeren sleutel', 'o:clefer']]), NIET.map((t) => (t === 'elastiek' ? { t, key: 'blijven liggen' } : t))] })], praat: 'Waar in de klas zitten magneten verstopt? Denk aan het bord en aan de kastdeur.' },
      { zo: 'De magneet gaat vissen in de bak. Het kind omcirkelt de vier dingen die eraan blijven hangen.',
        b: [alle({ need: 4, n: 9, cols: 3, h: 690, picMax: 146, say: 'Wat blijft er aan de magneet hangen?', ja: PLAKT.concat([['een ijzeren sleutel', 'o:clefer'], ['een ijzeren kogel', 'o:billeacier']]), nee: NIET.concat(['veer', 'schelp']) })], praat: 'Al die dingen zijn van ijzer. Hoe voelt ijzer? Koud, hard, zwaar?' },
      { zo: 'Een magneet heeft twee kanten; hier is de ene rood en de andere blauw. Probeer het met twee treintjes of staafmagneten: rood bij blauw trekt, twee dezelfde kleuren duwen elkaar weg. Test daarna vier dingen uit de klas: eerst raden, dan proberen.',
        b: [kies({ n: 2, k: 2, h: 270, leadW: 230, picMax: 110, free: true, namen: false, bank: [['rb', 1], ['rr', 0], ['br', 1], ['bb', 0], ['rbv', 1], ['rrv', 0], ['brv', 1], ['bbv', 0]].map(([k, ok]) => ({ g: ok, say: 'Wat doen deze twee magneten?', lead: 'x:magneten#' + k, r: ok ? ['ze trekken elkaar aan', 'x:magdoet#aan'] : ['ze duwen elkaar weg', 'x:magdoet#weg'], x: [ok ? ['ze duwen elkaar weg', 'x:magdoet#weg'] : ['ze trekken elkaar aan', 'x:magdoet#aan']] })) }), vrij(() => ({ html: `<div style="display:flex;gap:12px;width:${V}px">${[0, 1, 2, 3].map(() => `<div style="flex:1 1 0;display:flex;flex-direction:column;gap:8px"><div class="vk-draw" data-dk-box data-vk-draw="1" style="position:relative;height:290px"></div>${cell(`<div style="display:flex;gap:16px;align-items:center">${['o:aimant', 'x:magneetleeg'].map((q) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${pic(q, 52, 52, K.again)}${K.RING(K.T.ink)}</div>`).join('')}</div>`, 'height:104px;padding:4px')}</div>`).join('')}</div>` }))], key: 'De vier vakken: het kind tekent wat het testte en kleurt het rondje van wat het zag.', praat: 'Lukt het om een paperclip te bewegen door een vel papier heen?' },
    ],
  });
add({ schelp: ['een schelp', 'beach/seashell'] });

/* ================================================================ 11. bouwen, repareren en uitvinden */
const STEVIG = [['x:toren#breed', true, 'Een toren met een brede onderkant.'], ['x:toren#recht', true, 'Een toren van drie blokken, netjes op elkaar.'], ['x:toren#brug', true, 'Een brug op twee dikke pijlers.'], ['x:toren#huis', true, 'Een huis met een brede bodem en een dak.'], ['x:toren#punt', false, 'Een groot blok op de punt van een dakje.'], ['x:toren#scheef', false, 'Elk blok steekt ver uit over het blok eronder.'], ['x:toren#brugkort', false, 'De plank ligt maar op één pijler.'], ['x:toren#bal', false, 'De toren staat op een bal.']];
p('K-749', 'torens', 'Torens en bruggen: blijft het staan?',
  ['Blijft dit bouwwerk staan? Omcirkel een duim.', 'Welke doos past bij dit bouwwerk? Tel de blokken en omcirkel.', 'Teken je plan en bouw het. Teken wat er staat. Bleef het staan? Omcirkel een duim.'],
  'Uitzoeken waardoor een toren of een brug blijft staan.',
  {
    letop: 'Bouw niet hoger dan je eigen neus, en niet op de looproute. Omgooien doet alleen de bouwer zelf.',
    lv: [
      { zo: 'Vertel samen hoe het gebouwd is. Wat denkt het kind: blijft het staan of valt het om? Bouw het daarna na en kijk of het klopt.',
        b: [oordeel({ n: 6, cols: 3, h: 690, bank: STEVIG.map(([q, ok, say]) => ({ p: q, ok, say })) })], praat: 'Wat moet je veranderen om de wiebelige toren stevig te maken?' },
      { zo: 'Het kind telt de blokken van het bouwwerk en zoekt de doos waar precies die blokken in zitten.',
        b: [kies({ n: 4, k: 3, h: 690, picMax: 140, leadW: 170, free: true, namen: false, bank: [['breed', 6], ['recht', 3], ['huis', 5], ['poort', 4], ['trap', 7], ['muur', 8]].map(([b, n]) => ({ say: 'Tel de blokken. Welke doos heeft er precies genoeg?', lead: 'x:bouw#' + b, r: [`de doos met ${n} blokken`, 'x:doos#' + n], x: [n - 1, n + 1, n + 2, n - 2].filter((q) => q > 1 && q < 10).map((q) => [`de doos met ${q} blokken`, 'x:doos#' + q]) })) })], praat: 'Wat kun je met dezelfde blokken nog meer bouwen?' },
      { zo: (v) => `Vertel de opdracht: “${BOUWT[(v - 1) % 5][0]}” Bij het potlood tekent het kind zijn plan. Bij de blokken tekent het wat er staat. Onderaan omcirkelt het een duim: bleef het staan?`,
        b: [strook((v) => [BOUWT[(v - 1) % 5][1]], 170), teken({ n: 2, h: 400, bij: ['x:plan', 'x:klaar'] }), vrij(() => ({ html: `<div style="display:flex;justify-content:center;gap:30px;width:${V}px;height:90px">${[true, false].map((u) => cell(K.duim(u, 66), 'width:130px;height:88px;padding:4px')).join('')}</div>` }))], key: 'Er is geen vast antwoord: het bouwwerk zelf laat het zien.', praat: 'Wat heb je tijdens het bouwen veranderd? Waarom?' },
    ],
  });

const BOUWT = [['Bouw een brug waar een speelgoedauto onderdoor kan.', 'o:defi-pont'], ['Bouw een toren die hoger is dan een stoel.', 'o:defi-tour'], ['Bouw een garage waar je auto in past.', 'x:opdracht#garage'], ['Bouw een muur die een rollende bal tegenhoudt.', 'x:opdracht#muur'], ['Bouw een huis met een dak waar de beer in kan zitten.', 'x:opdracht#huis']];
const stap = (n, m, f) => `x:stap#${n}-${m}${f ? '-' + f : ''}`;
p('K-153', 'stappenplan', 'Bouwen met een stappenplan',
  ['Bouw het na. Kleur na elke stap het rondje.', 'Bouw het na, stap voor stap. Omcirkel het plaatje met de fout.', 'Welke stap komt hierna? Omcirkel hem. Bouw het daarna na.'],
  'Een bouwwerk namaken door de plaatjes stap voor stap te volgen.',
  {
    weten: 'Elke set houten blokken is goed. In het stappenplan is het nieuwe blok steeds oranje.',
    lv: [
      { zo: 'Leg vier blokken klaar. Wijs plaatje 1 aan: wat is het nieuwe blok? Het kind legt het neer, kijkt nog eens en kleurt dan het rondje.',
        b: [vrij((env) => { const m = (nr(env) - 1) % 5 + 1; return { html: stappen(m, 4, 2, 690), say: [], words: [stap(4, m)] }; })], key: 'Klaar? Vergelijk het bouwwerk met het laatste plaatje.', praat: 'Welke stap was het lastigst? Hoe heb je dat opgelost?' },
      { zo: 'Het kind bouwt in vier stappen en kleurt steeds een rondje. Bekijk daarna de rij eronder: het zijn vier plaatjes van hetzelfde bouwwerk, maar één is fout. Dat omcirkelt het kind.',
        b: [vrij((env) => { const m = (nr(env) - 1) % 5 + 1; return { html: stappen(m, 4, 4, 300), words: ['model ' + m] }; }), vrij((env) => foutplaatje(env, 330))], praat: 'Hoe zag je dat het plaatje niet klopte?' },
      { zo: 'Bij elke rij ziet het kind links hoe ver we zijn. Welk plaatje is de volgende stap: er komt precies één blok bij en alle andere blokken blijven liggen? Bouw daarna het grootste bouwwerk na.',
        b: [vrij((env) => volgende(env, 690))], praat: 'Maak zelf een stappenplan: bouw iets en maak na elk blok een foto.' },
    ],
  });
function stappen(m, n, cols, h) { const r = Math.ceil(n / cols), cw = Math.floor((V - (cols - 1) * 12) / cols), ch = Math.floor((h - (r - 1) * 12) / r); return `<div style="display:grid;grid-template-columns:repeat(${cols},${cw}px);grid-auto-rows:${ch}px;gap:12px;width:${V}px;flex-shrink:0">${Array.from({ length: n }, (_, i) => cell(`<div style="display:flex;align-items:center;justify-content:space-between;width:${cw - 20}px">${K.num(i + 1)}${K.RING(K.T.ink)}</div>${pic(stap(i + 1, m), Math.min(cw - 24, ch - 56))}`, 'flex-direction:column;gap:6px;padding:6px', 'data-vk-look="1"')).join('')}</div>`; }
function rijK(env, i, opts, h, w0) { return `<div class="vk-row" data-vk-row="${env.first + i}" data-vk-need="1" style="display:flex;gap:10px;height:${h}px;flex:1 1 0;min-width:0">${opts.map((o, j) => K.optCell(pic(o.p, Math.min(h - 14, w0 - 14), Math.min(h - 14, w0 - 14), K.again), j, { w: o.w, right: o.ok })).join('')}</div>`; }
function foutplaatje(env, h) { const m = (nr(env) - 1) % 5 + 1, at = [2, 0, 3, 1, 2][(m - 1) % 5], rh = 190; return { rows: 1, html: `<div style="display:flex;flex-direction:column;justify-content:center;width:${V}px;height:${h}px">${rijK(env, 0, [0, 1, 2, 3].map((j) => ({ p: j === at ? stap(4, m, 'fout') : stap(4, m), w: j === at ? 'het plaatje met de fout' : 'het goede bouwwerk', ok: j === at })), rh, Math.floor((V - 30) / 4))}</div>`, say: ['Drie plaatjes zijn hetzelfde. Welk plaatje is fout?'], key: [`het ${['eerste', 'tweede', 'derde', 'vierde'][at]} plaatje`], words: ['fout ' + m + at] }; }
function volgende(env, h) {
  const v = nr(env), pos = K.spots(3, 3, env.ctx, env.tag), rh = Math.floor((h - 24) / 3), key = [], html = [0, 1, 2].map((i) => { const m = (v + i - 1) % 5 + 1, s = 3 + i, r = { p: stap(s + 1, m), w: 'stap ' + (s + 1), ok: true }, x = [{ p: stap(s + 1, m, 'weg'), w: 'er is een ander blok weg', ok: false }, { p: stap(s + 2, m), w: 'twee blokken erbij, een stap te ver', ok: false }], o = env.rng.shuffle(x); o.splice(pos[i], 0, r); key.push(`het ${['eerste', 'tweede', 'derde'][pos[i]]} plaatje`); return `<div style="display:flex;align-items:center;gap:10px;width:${V}px;height:${rh}px">${K.num(i + 1)}${cell(pic(stap(s, m), Math.min(rh - 40, 156)), `width:170px;height:${rh}px;padding:4px;background:${K.T.tealSoft};border-color:${K.T.tealSoft};flex-shrink:0`)}<span class="vk-word" data-dk-box style="font-size:30px;flex-shrink:0">→</span>${rijK(env, i, o, Math.min(rh, 150), Math.floor((V - 36 - 170 - 40 - 30 - 20) / 3))}</div>`; }).join('');
  return { rows: 3, html: `<div style="display:flex;flex-direction:column;gap:12px;width:${V}px">${html}</div>`, say: ['Welke stap komt hierna?', 'Er komt precies één blok bij. Op welk plaatje?', 'En hier: wat is de volgende stap?'], key, words: ['volgende ' + v] };
}

add({ dDeur: ['een deur', 'around the house/door'], dLaptop: ['een laptop', 'w:laptop'], dKast: ['een kastdeurtje', 'around the house/cabinet'], dBril: ['een bril', 'o:lunettes'], dKoffer: ['een koffer', 'x:koffer'], dHek: ['een tuinhek', 'around the house/gate'] });
p('K-026', 'kraan', 'Hijskraan en deurtje: wat kan er draaien?',
  ['Test je hijskraan. Kleur wat er gebeurt. Omcirkel wat open en dicht gaat als een deur.', 'Test je hijskraan. Wat heeft een scharnier? Omcirkel drie dingen.', 'Welke kraan kan hijsen? Wat heeft een scharnier? Teken jouw kraan.'],
  'Uitproberen hoe een touw om een klosje hijst en hoe een scharnier draait.',
  {
    letop: 'Een touw hoort nooit om een hals. Een volwassene prikt de gaatjes.',
    weten: 'Hijskraan: een garenklosje op een satéstokje zonder punt in een open doos, een touwtje om het klosje en een haakje van een paperclip eraan. Deurtje: een stuk karton met één strook tape langs de rand. De tape is het scharnier.',
    lv: [
      { zo: 'Bouw samen de hijskraan. Draai het klosje rond: wat doet het haakje? Het kind kleurt bij het oog wat het ziet: omhoog of omlaag. Draai daarna de andere kant op en kleur weer.',
        b: [vrij(() => ({ html: kraantest(450) })), alle({ need: 1, n: 3, cols: 3, h: 250, picMax: 170, say: 'Een deur gaat open en dicht met een scharnier. Wat gaat ook zo open en dicht?', ja: ['dLaptop', 'dKast', 'dKoffer', 'dHek'], nee: ['beker', 'bal', 'potlood', 'kussen', 'bord', 'kom'] })], key: 'Bij de kraan: het haakje gaat omhoog als het touw om het klosje draait, en omlaag als het eraf draait.', praat: 'Waar heb jij een echte hijskraan gezien? Wat tilde hij op?' },
      { zo: 'Test eerst de kraan. Het kind kleurt wat het ziet. Bekijk dan een echt scharnier aan een deur. Het kind omcirkelt de drie dingen die ook met een scharnier open en dicht gaan.',
        b: [vrij(() => ({ html: kraantest(300) })), alle({ need: 3, n: 6, cols: 3, h: 370, picMax: 150, say: 'Welke dingen draaien open met een scharnier?', ja: ['dDeur', 'dLaptop', 'dKast', 'dBril', 'dKoffer', 'dHek'], nee: ['beker', 'bal', 'potlood', 'kussen', 'bord', 'lepel', 'boek2'] })], praat: 'Zoek in de klas nog drie scharnieren.' },
      { zo: 'Bekijk de drie kranen: bij welke zit het touw om het klosje én hangt er een haak aan? Het kind omcirkelt de kraan die kan hijsen, zoekt de scharnieren en tekent zijn eigen kraan.',
        b: [vrij((env) => kies({ n: 1, k: 3, h: 200, picMax: 180, namen: false, bank: [0, 1, 2].map((i) => ({ say: 'Welke kraan kan iets optillen?', r: ['de kraan met touw en haak', 'x:kraan#goed' + i], x: [['de kraan zonder haak', 'x:kraan#zonderhaak' + i], ['de kraan met een los touw', 'x:kraan#los' + i]] })) })(env)), alle({ need: 4, n: 8, cols: 4, h: 230, picMax: 100, say: 'Welke dingen draaien open met een scharnier?', ja: ['dDeur', 'dLaptop', 'dKast', 'dBril', 'dKoffer', 'dHek'], nee: ['beker', 'bal', 'potlood', 'kussen', 'bord', 'lepel', 'kom'] }), teken({ h: 220 })], praat: 'Hoe kun je jouw kraan nog sterker maken?' },
    ],
  });
add({ boek2: ['een vel papier', 'classroom/paper~1'] });
function kraantest(h) { const rh = Math.floor((h - 12) / 2); return `<div style="display:flex;flex-direction:column;gap:12px;width:${V}px">${['x:kraandraai#1', 'x:kraandraai#2'].map((q) => `<div style="display:flex;align-items:center;gap:14px;width:${V}px;height:${rh}px">${cell(pic(q, Math.min(rh - 10, 230)), `width:250px;height:${rh}px;padding:4px`)}${pic('x:kijk', 60, 60, K.again)}${['x:haak#op', 'x:haak#neer'].map((o) => cell(pic(o, Math.min(rh - 50, 110), Math.min(rh - 50, 110), K.again) + K.RING(K.T.ink), `flex:1 1 0;height:${rh}px;flex-direction:column;gap:6px;padding:4px`)).join('')}</div>`).join('')}</div>`; }

const WERK = [['schaar', 'Je knipt een strook papier af.', ['hamer', 'lepel', 'bezem']], ['sleutel', 'Je doet de voordeur op slot.', ['kam', 'vork', 'lijm']], ['paraplu', 'Je blijft droog in de regen.', ['kussen', 'garde', 'ladder']], ['zaklamp', 'Je zoekt iets in het donker.', ['gum', 'schep', 'lepel']], ['hamer', 'Je slaat met een volwassene een spijker in het hout.', ['kam', 'kwast', 'gieter']], ['bezem', 'Je veegt de kruimels van de vloer.', ['schaar', 'liniaal', 'sleutel']], ['gieter', 'Je geeft de plantjes water.', ['bezem', 'hamer', 'garde']], ['garde', 'Je klopt slagroom op.', ['sleutel', 'schroevendraaier', 'potlood']], ['ladder', 'Een volwassene pakt iets heel hoog van de kast.', ['emmer', 'schaar', 'gum']], ['lijm', 'Je maakt twee stukken papier aan elkaar vast.', ['gieter', 'vork', 'zaklamp']]];
p('K-748', 'waarvoor', 'Waar is dat voor? Dingen van elke dag',
  ['Wat heb je nodig? Omcirkel het.', 'Wat hoort bij elkaar? Trek een lijn.', 'Het goede ding is weg! Wat kun je pakken? Omcirkel het. Teken een uitvinding.'],
  'Vertellen waar dingen voor zijn en een slimme oplossing bedenken.',
  {
    letop: 'Scherp gereedschap gebruikt een kind alleen met een volwassene ernaast.',
    lv: [
      { zo: 'Leg een paar echte dingen in de kring. Lees wat je wilt doen en noem de drie dingen; het kind omcirkelt wat je dan pakt.',
        b: [kies({ n: 4, h: 690, picMax: 138, free: true, bank: WERK.map(([r, say, x]) => ({ say, r, x })) })], praat: 'Wat hebben we in de klas waarvan jij niet weet waar het voor is?' },
      { zo: 'Noem links en rechts alle plaatjes. Welke twee gebruik je samen? Het kind trekt de lijn.',
        b: [lijn({ n: 5, h: 700, picMax: 120, noem: true, paren: [{ l: 'tandenborstel', r: 'tandpasta' }, { l: 'hamer', r: 'spijker' }, { l: ['een slot', 'o:clefer~1'], r: 'sleutel' }, { l: 'potlood', r: 'papier' }, { l: 'gieter', r: ['een plantje', 'o:surplante'] }, { l: 'zeep', r: 'handdoek' }, { l: 'afstandsbediening', r: ['een televisie', 'around the house/television'] }, { l: 'pan', r: ['een fornuis', 'around the house/stove'] }, { l: 'pleister', r: ['een geschaafde knie', 's:genou'] }, { l: 'helm', r: 'fiets' }].filter((q) => !(Array.isArray(q.l) && q.l[0] === 'een slot')).concat([{ l: ['een hangslot', 'w:losenord'], r: 'sleutel' }]) })], praat: 'Welk ding werkt ook zonder dat andere?' },
      { zo: 'Lees het probleem. Het ding dat je anders gebruikt, is er niet. Welk ander ding kan bijna hetzelfde? Laat het kind uitleggen waarom.',
        b: [kies({ n: 4, k: 3, h: 480, picMax: 108, leadW: 130, free: true, bank: [{ say: 'Er is geen schepje in de zandbak. Waarmee kun je ook scheppen?', lead: 'o:c-sable', r: 'beker', x: ['kam', 'touw', 'potlood'] }, { say: 'De bal is weg. Wat kun je ook gooien en vangen?', lead: 'a:mTunna', r: ['een bol wol', 'w:garn'], x: ['glas', 'schaar', 'ladder'] }, { say: 'Er is geen liniaal. Waarmee kun je ook een rechte lijn trekken?', lead: 'x:rechtelijn', r: 'doos', x: ['appel', 'touw', 'bal'] }, { say: 'De gieter is stuk. Waarmee kun je ook water geven?', lead: 'o:surplante', r: 'beker', x: ['vork', 'bezem', 'papier'] }, { say: 'We willen trommelen, maar er is geen trommel. Waarop kan het ook?', lead: 'x:trommelkind', r: 'pan', x: ['kussen', 'papier', 'sjaal'] }, { say: 'Er is geen deegroller. Waarmee kun je het deeg ook platrollen?', lead: 'a:p1', r: ['een lege fles', 'o:bouteillefermee'], x: ['vork', 'kam', 'schaar'] }] }), teken({ h: 200 })], key: 'In het vak tekent het kind een ding dat het zelf zou willen uitvinden.', praat: 'Bedenk samen nog een oplossing. Er zijn er vaak meer dan één.' },
    ],
  });

add({ iTrommel: ['een trommel', 'a:burktrumma'], iGitaar: ['een gitaar van een doosje', 'a:gummilada'], iSchud: ['een schudbeker', 'a:skallra'], iStok: ['claves', 'a:klangpinnar'], iBel: ['een regenstok', 'x:regenkoker'], blik: ['een leeg blik', 'a:burktom'], ballonvel: ['een stuk ballon', 'a:ballongskinn'], doosje: ['een open doosje', 'a:lada'], stokken: ['twee stokjes', 'a:pinnar2'], rijstkorrels: ['rijst', 'a:ris'], bekerDop: ['een beker met een deksel', 'm:kopplokk'], koker: ['een lange kartonnen koker', 'x:koker'] });
p('K-784', 'instrument', 'Zelf een instrument maken',
  ['Wat heb je nodig om dit te maken? Omcirkel het.', 'Wat hoort bij welk instrument? Trek een lijn.', 'Hoe maakt dit instrument geluid? Omcirkel. Teken jouw instrument.'],
  'Een instrument maken van gewone spullen en ontdekken hoe het klinkt.',
  {
    letop: 'Stukjes ballon en losse korrels zijn gevaarlijk in de mond: een volwassene ruimt ze meteen op. Plak de deksel van een schudbeker goed dicht.',
    lv: [
      { zo: 'Laat eerst een zelfgemaakt instrument horen. Kijk samen: wat zit eraan? Noem de drie dingen; het kind omcirkelt wat je echt nodig hebt.',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 160, bank: [{ say: 'Een trommel. Wat span je over het blik?', lead: 'a:burktrumma', r: 'ballonvel', x: ['steentje', 'boek', 'paperclip'] }, { say: 'Een gitaar van een doosje. Wat span je eromheen?', lead: 'a:gummilada', r: 'elastiek', x: ['papier', 'eikel', 'spons'] }, { say: 'Een schudbeker. Wat doe je erin?', lead: 'a:skallra', r: 'rijstkorrels', x: ['wol', 'water', 'papier'] }, { say: 'Dit zijn claves. Wat tik je tegen elkaar?', lead: 'a:klangpinnar', r: 'stokken', x: ['wol', 'spons', 'sok2'] }, { say: 'Een regenstok. Waar laat je de rijst doorheen vallen?', lead: 'x:regenkoker', r: 'koker', x: ['kussen', 'gum', 'appel'] }] })], praat: 'Klinkt een grote trommel anders dan een kleine?' },
      { zo: 'Noem links de instrumenten en rechts de spullen. Het kind trekt de lijnen.',
        b: [lijn({ n: 4, h: 690, picMax: 140, noem: true, paren: [{ l: 'iTrommel', r: 'ballonvel' }, { l: 'iGitaar', r: 'elastiek' }, { l: 'iSchud', r: 'rijstkorrels' }, { l: 'iStok', r: 'stokken' }, { l: 'iBel', r: 'koker' }], niet: (x, o) => ['iSchud', 'iBel'].includes(x.l) && ['iSchud', 'iBel'].includes(o.l) })], praat: 'Welk instrument kun je zacht én hard laten klinken? Probeer het.' },
      { zo: 'Doe de vier bewegingen samen voor: slaan, tokkelen, blazen, schudden. Noem het instrument; het kind omcirkelt hoe je het laat klinken en tekent daarna het instrument dat het zelf gaat maken.',
        b: [kies({ n: 4, k: 3, h: 470, picMax: 104, leadW: 140, free: true, namen: 'x', bank: [['trommel', 'slaan'], ['gitaar', 'tokkelen'], ['fluit', 'blazen'], ['trompet', 'blazen'], ['iSchud', 'schudden'], ['xylofoon', 'slaan'], ['iGitaar', 'tokkelen'], [['sambaballen', 'x:sambabal'], 'schudden']].map(([d, r]) => { const G = { slaan: 'o:g-frappe', tokkelen: 'o:g-pince', blazen: 'o:g-souffle', schudden: 'o:g-secoue' }; return { say: `Hoe laat je ${d === 'iSchud' ? 'de beker met rijst' : wOf(d)} klinken?`, lead: K.pOf(d), g: r, r: [r, G[r]], x: Object.keys(G).filter((q) => q !== r).map((q) => [q, G[q]]) }; }) }), teken({ h: 210 })], praat: 'Speel samen een liedje: wie begint, en wie geeft de maat aan?' },
    ],
  });

const KAPOT = [['de sok met een gat', 'o:chaussettetrou', 'naald', 'Er zit een gat in de sok.'], ['het gescheurde boek', 'o:livredechire', 'plakband', 'Er is een bladzijde gescheurd.'], ['de jas zonder knoop', 'o:manteaubouton', 'naald', 'De knoop is van de jas.'], ['de stoel met een losse schroef', 'o:chaisevis', 'schroevendraaier', 'De stoel wiebelt. Er zit een schroef los.'], ['de zachte bal', 'o:air#football.0', 'fietspomp', 'De bal is zacht. Hij is niet kapot.'], ['de beker zonder oor', 'o:tassecarton', 'lijm', 'Het oor is van de mok af.'], ['de robot die het niet doet', 'o:robotpile', 'batterijen', 'De robot doet niets meer. De stroom is op.'], ['het vogelhuisje', 'o:nichoircasse', 'hamer', 'Het dakje van het vogelhuisje is los.']];
add({ naald: ['naald en draad', 'o:aiguillefil'], fietspomp: ['een pomp', 'a:pump'], batterijen: ['nieuwe batterijen', 'a:batteri'] });
p('K-976', 'maken', 'Kapot? Eerst maken, dan pas weggooien',
  ['Waarmee kun je dit maken? Omcirkel het.', 'Wat hoort bij elkaar? Trek een lijn van kapot naar gemaakt.', 'Luister. Is dat slim? Omcirkel een duim. Teken iets nieuws.'],
  'Bedenken hoe je kapotte dingen kunt maken of opnieuw kunt gebruiken.',
  {
    letop: 'Naald, hamer en lijm gebruikt een kind met een volwassene ernaast. Alleen een volwassene vervangt batterijen.',
    weten: 'In veel plaatsen is een Repair Café: daar maken vrijwilligers kapotte spullen samen met jou.',
    lv: [
      { zo: 'Vraag thuis en in de klas: wat is er kapot? Kijk hier per rij wat er aan de hand is. Waarmee kun je het maken?',
        b: [kies({ n: 4, h: 690, picMax: 138, leadW: 170, free: true, bank: KAPOT.map(([, lead, r, say], i) => ({ say: say + ' Wat pak je?', lead, r, g: r, x: ['naald', 'plakband', 'schroevendraaier', 'fietspomp', 'lijm', 'batterijen', 'hamer', 'gieter', 'lepel', 'kam'].filter((q) => q !== r && !(r === 'lijm' && q === 'plakband') && !(r === 'plakband' && q === 'lijm') && !(r === 'hamer' && /lijm|schroe/.test(q))).slice(i % 3, i % 3 + 4) })) })], praat: 'Wie kan bij jullie thuis goed dingen maken?' },
      { zo: 'Links is het kapot, rechts is het gemaakt. Het kind zoekt wat bij elkaar hoort.',
        b: [lijn({ n: 5, h: 700, picMax: 122, paren: [{ l: ['een sok met een gat', 'o:chaussettetrou'], r: ['de gestopte sok', 'x:heel#sok'] }, { l: ['een gescheurd boek', 'o:livredechire'], r: ['het geplakte boek', 'x:heel#boek'] }, { l: ['een wiebelstoel', 'o:chaisevis'], r: ['de stevige stoel', 'x:heel#stoel'] }, { l: ['een zachte bal', 'o:air#football.0'], r: ['de opgepompte bal', 'o:air#football.1'] }, { l: ['een mok zonder oor', 'o:tassecarton'], r: ['de gelijmde mok', 'x:heel#mok'] }, { l: ['een botte, gebroken potloodpunt', 'o:crayoncasse'], r: ['het geslepen potlood', 'x:heel#potlood'] }] })], praat: 'Wat kost meer werk: maken of nieuw kopen? En wat is beter voor de aarde?' },
      { zo: 'Lees de zin. Is het slim en zuinig? Dan de duim omhoog. Daarna tekent het kind wat je van een lege doos of een leeg blik kunt maken.',
        b: [klopt({ n: 4, h: 440, bank: [{ t: 'De jas is te klein. Ik geef hem aan mijn neefje.', ok: true }, { t: 'De achterkant van dit papier is leeg. Daar teken ik op.', ok: true }, { t: 'De puzzel is saai geworden. We ruilen hem met de buren.', ok: true }, { t: 'De fietsband is lek. We plakken hem.', ok: true }, { t: 'Van de lege doos maak ik een garage.', ok: true }, { t: 'Er mist één stift. Ik gooi de hele doos weg.', ok: false }, { t: 'Mijn broek heeft een vlek. Hij kan in de vuilnisbak.', ok: false }, { t: 'Het boek is gescheurd. Dan scheur ik het nog verder.', ok: false }, { t: 'De batterij is leeg. Weg met dat speelgoed!', ok: false }, { t: 'De stoel wiebelt. We gooien hem buiten op de stoep.', ok: false }] }), teken({ h: 230, bij: null })], praat: 'Wat uit onze klas kunnen wij zelf maken?' },
    ],
  });

add({ tPakje: ['een pakje', 'post office/package'], tWater: ['water uit de kraan', 'o:robinet'], tLicht: ['licht uit de lamp', 'w:taklampa'], tAppels: ['appels voor de winkel', 'x:appelkist'], tOma: ['oma komt logeren', 'x:omakoffer'], tBeeld: ['videobellen', 'a:fjarr'], vBusje: ['een bestelbusje', 'x:busje'], vLeiding: ['een waterleiding onder de grond', 'x:leiding#water'], vKabel: ['een elektriciteitskabel', 'x:leiding#stroom'], vWagen: ['een vrachtwagen', 'x:fruitwagen'], vTrein: ['de trein', 'vehicles/train'], vWifi: ['het internet, met een wifikastje', 'x:wifi'] });
const REIST = [{ l: 'tPakje', r: 'vBusje', say: 'Er is iets besteld. Hoe komt het pakje bij de deur?' }, { l: 'tWater', r: 'vLeiding', say: 'Je draait de kraan open. Hoe komt het water in huis?' }, { l: 'tLicht', r: 'vKabel', say: 'Je drukt op de knop. Hoe komt de stroom bij de lamp?' }, { l: 'tAppels', r: 'vWagen', say: 'De winkel krijgt vier kisten appels. Hoe komen die daar?' }, { l: 'tOma', r: 'vTrein', say: 'Oma woont ver weg en heeft geen auto. Hoe komt ze hier?' }, { l: 'tBeeld', r: 'vWifi', say: 'Je ziet opa op het scherm. Hoe komt het beeld bij jou?' }];
p('K-217', 'onderweg', 'Hoe komt het bij ons thuis? Pakjes, water, stroom',
  ['Hoe komt dit bij ons? Trek een lijn van stip naar stip.', 'Hoe komen mensen en spullen bij ons? Trek een lijn.', 'Kleur de waterleiding blauw en de kabel rood. Trek de lijnen.'],
  'Vertellen hoe pakjes, mensen, water, stroom en berichten naar ons toe komen.',
  {
    letop: 'Aan stopcontacten, snoeren en putdeksels komen kinderen nooit.',
    lv: [
      { zo: 'Kijk eerst rond in de school: waar komt het water uit de muur, en waar zit het licht aan vast? Lees de vraag; het kind trekt de lijn.',
        b: [lijn({ n: 4, h: 690, picMax: 140, paren: REIST })], praat: 'Wat is er vandaag allemaal onze school binnengekomen?' },
      { zo: 'Lees elke vraag rustig voor en laat het kind eerst zelf bedenken hoe het zou gaan.',
        b: [lijn({ n: 6, h: 710, picMax: 104, vast: true, paren: REIST })], praat: 'Wat reist er door een buis en wat door een draad? En wat over de weg?' },
      { zo: 'Bekijk het huis: onder de straat ligt een buis met water en een kabel met stroom. Het kind volgt ze met zijn vinger en kleurt ze: water blauw, stroom rood. Daarna trekt het de lijnen.',
        b: [vrij((env) => ({ html: `<div style="display:flex;justify-content:center;width:${V}px;height:330px">${cell(`<div style="line-height:0">${K.MY.big.huisleiding(nr(env), 650, 316)}</div>`, `width:${V}px;height:330px;padding:4px`)}</div>`, words: ['huis ' + ((nr(env) - 1) % 4)] })), lijn({ n: 3, h: 350, picMax: 100, paren: REIST.filter((q) => !['tWater', 'tLicht'].includes(q.l)) })], key: 'In het huis: de waterleiding loopt naar de kraan, de kabel naar de lamp.', praat: 'Wat doe je als er even geen stroom is? En geen water?' },
    ],
  }, { slug: 'how-things-reach-us', name: 'How Does It Reach Us? Parcels, Water and Electricity' });

/* ================================================================ 12. zon, zand, water en onze aarde */
const ZS = [['de steen', 'stensol', 'stenskugga'], ['de bank', 'banksol', 'bankskugga'], ['de zandbak', 'sandsol', 'sandskugga']];
p('K-703', 'zonschaduw', 'In de zon of in de schaduw: waar is het warmer?',
  ['Waar is het warmer? Omcirkel dat plaatje.', 'Zon of schaduw? Kleur het rondje.', 'Warm of koel? Kleur wat je denkt en wat je voelt. Teken de warmste plek.'],
  'Voelen en vertellen dat de zon stenen, zand en banken warm maakt.',
  {
    letop: 'Voel eerst zelf: een glijbaan, metaal of tegels in de zomerzon kunnen gloeiend heet zijn. Smeer in, zet een hoed op en kijk nooit recht in de zon.',
    lv: [
      { zo: 'Ga op een zonnige dag naar buiten en voel met je hand aan een steen in de zon en aan een steen in de schaduw. Op het blad zoekt het kind de warme plek.',
        b: [kies({ n: 3, k: 2, h: 690, picMax: 200, namen: false, bank: ZS.map(([w, a, b]) => ({ say: `Kijk naar ${w}. Waar is die warmer?`, r: [`${w} in de zon`, 'a:' + a], x: [[`${w} in de schaduw`, 'a:' + b]] })).concat([{ say: 'Waar smelt het ijsblokje het snelst?', r: ['het ijsblokje in de zon', 's:g-soleil'], x: [['het ijsblokje in de schaduw', 's:g-ombre']] }, { say: 'Je zit op het strand. Waar is het zand warmer?', r: ['het zand in de zon', 'x:strandzon#1'], x: [['het zand onder de parasol', 'x:strandzon#0']] }]) })], praat: 'Waar zou jij gaan zitten als het heel warm is?' },
      { zo: 'Vertel wat er op het plaatje staat. Schijnt de zon er recht op, of zit het in de schaduw? Het kind kleurt een rondje en zegt erbij: warmer of koeler.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, leadW: 170, kop: [['zon', 'in de zon', 'o:soleil'], ['schaduw', 'in de schaduw', 'x:schaduwplek']], bak: [ZS.map(([w, a]) => ({ t: [`${w} in de zon`, 'a:' + a], say: `Kijk naar ${w}.`, key: 'zon, warmer' })).concat([{ t: ['het zand in de zon', 'x:strandzon#1'], say: 'Kijk naar het zand.', key: 'zon, warmer' }, { t: ['het ijsblokje in de zon', 's:g-soleil'], say: 'Kijk naar het ijsblokje.', key: 'zon, warmer' }]), ZS.map(([w, , b]) => ({ t: [`${w} in de schaduw`, 'a:' + b], say: `Kijk naar ${w}.`, key: 'schaduw, koeler' })).concat([{ t: ['het zand onder de parasol', 'x:strandzon#0'], say: 'Kijk naar het zand.', key: 'schaduw, koeler' }, { t: ['het ijsblokje onder de boom', 's:g-ombre'], say: 'Kijk naar het ijsblokje.', key: 'schaduw, koeler' }])] })], praat: 'Is de schaduw vanmiddag nog op dezelfde plek? Zet er een krijtstreep omheen en ga kijken.' },
      { zo: 'Kies buiten vier plekken. Het kind kleurt eerst wat het denkt: warm of koel? Dan voelt het met de achterkant van zijn hand en kleurt bij de hand wat het voelt.',
        b: [proef({ n: 4, h: 500, headH: 84, leadW: 130, keer: ['x:denk', 'x:hand'], kop: [['warm', 'a:termvarm'], ['koel', 'a:termkall']], bank: [['een steen', 'a:ensten'], ['de muur van de school', 'x:voel#muur'], ['het gras', 'spring/grass'], ['de tegels van het plein', 'x:voel#tegels'], ['een boomstam', 'x:voel#stam'], ['het zand in de zandbak', 'x:voel#zand'], ['een houten bank', 'n:bankje'], ['een plek onder een boom', 'x:schaduwplek']] }), teken({ h: 180 })], key: 'Voelen geeft het antwoord. In het vak tekent het kind de warmste plek.', praat: 'Welke plek was het warmst? Hoe komt dat, denk je?' },
    ],
  });

const DAK = [['s:om-arbre', true, 'Het ijsblokje ligt onder de boom.'], ['s:om-parasol', true, 'Het ijsblokje ligt onder de parasol.'], ['s:om-carton', true, 'Het ijsblokje ligt achter de doos.'], ['s:om-maison', true, 'Het ijsblokje ligt achter het huisje.'], ['s:om-arbre-n', false, 'Het ijsblokje ligt naast de boom.'], ['s:om-parasol-n', false, 'Het ijsblokje ligt naast de parasol.'], ['s:om-verre-n', false, 'Er staat een glas over het ijsblokje.'], ['s:om-grillage-n', false, 'Het ijsblokje ligt achter een hek.']];
p('K-704', 'schaduwdak', 'Een dakje voor het ijsblokje',
  ['Ligt het ijsblokje in de schaduw? Omcirkel een duim.', 'Welk dakje houdt de zon tegen? Omcirkel het beste.', 'Bouw vier dakjes. Raad, test en kleur. Teken het beste dakje.'],
  'Een dakje bedenken, bouwen en testen dat de zon tegenhoudt.',
  {
    letop: 'Kijk bij het testen niet in de zon. Een glazen pot kan breken: gebruik plastic.',
    lv: [
      { zo: 'Wijs eerst de zon aan en daarna de schaduw. Lees de zin. Ligt het ijsblokje goed in de schaduw? Dan de duim omhoog.',
        b: [oordeel({ n: 4, h: 690, bank: DAK.map(([q, ok, say]) => ({ p: q, ok, say })) })], praat: 'De zon schuift op. Ligt het blokje over een uur nog in de schaduw?' },
      { zo: 'Houd de materialen eerst tegen het licht: zie je erdoorheen? Dan komt de zon er ook doorheen. Het kind omcirkelt het dakje dat het meeste schaduw geeft.',
        b: [kies({ n: 4, h: 690, picMax: 146, free: true, bank: [{ r: ['een dak van karton', 'x:dak#karton'], x: [['een dak van plasticfolie', 'x:dak#folie'], ['een dak van gaas', 'x:dak#gaas'], ['een glasplaat', 'x:dak#glas']] }, { r: ['een dak van een dikke handdoek', 'x:dak#doek'], x: [['een dak van gaas', 'x:dak#gaas'], ['een glasplaat', 'x:dak#glas'], ['een dak van plasticfolie', 'x:dak#folie']] }, { r: ['een dak van bladeren', 'x:dak#blad'], x: [['een dak van plasticfolie', 'x:dak#folie'], ['een glasplaat', 'x:dak#glas'], ['een dak van gaas', 'x:dak#gaas']] }, { r: ['een dak van hout', 'x:dak#hout'], x: [['een glasplaat', 'x:dak#glas'], ['een dak van gaas', 'x:dak#gaas'], ['een dak van plasticfolie', 'x:dak#folie']] }].map((q) => ({ say: 'Welk dakje geeft de meeste schaduw?', ...q })) })], praat: 'Waarom hebben ramen soms een zonnescherm?' },
      { zo: 'Leg vijf even grote ijsblokjes in de zon: vier onder een dakje en één zonder dak, om te vergelijken. Het kind kleurt vooraf wat het denkt. Kijk na een halfuur: nog bijna heel, of bijna weg?',
        b: [proef({ n: 4, h: 500, headH: 78, leadW: 130, kop: [['nog bijna heel', 'x:ijsblok'], ['bijna weg', 'o:fonte#3']], bank: [['een dak van karton', 'x:dak#karton'], ['een dak van een handdoek', 'x:dak#doek'], ['een dak van bladeren', 'x:dak#blad'], ['een dak van plasticfolie', 'x:dak#folie'], ['een dak van gaas', 'x:dak#gaas'], ['een dak van hout', 'x:dak#hout']] }), teken({ h: 180 })], key: 'De proef geeft het antwoord. In het vak tekent het kind het beste dakje.', praat: 'Waarom ligt er één blokje zonder dak?' },
    ],
  });

add({ gGlas: ['iets te drinken', 'o:verreeau'], gBad: ['een bad', 'w:badkar'], gBoot: ['een boot op de rivier', 'n:rivier'], gGieter: ['planten water geven', 'spring/watering_can'], gZwembad: ['het zwembad', 'n:zwembad'], gMuur: ['een bakstenen muur', 'x:voel#muur'], gStraat: ['de straatstenen', 'x:voel#tegels'], gHunebed: ['een hunebed', 'x:hunebed'], gToren: ['een kerktoren', 'n:kerktoren'], gZandbak: ['de zandbak', 'o:rep-sable'], gMoes: ['de moestuin', 'a:o3'], gPot: ['een plant in een pot', 'a:planta'], gKasteel: ['een zandkasteel', 'o:chateausable'], gKlei: ['een kleipot', 'w:krukan'], gAkker: ['een akker met graan', 'a:falt'] });
p('K-850', 'aardewater', 'Steen, zand en water: waar gebruiken we het voor?',
  ['Heb je hier water voor nodig? Kleur het rondje.', 'Steen, zand of aarde, of water? Kleur het rondje.', 'Hoe zijn we zuinig op de aarde? Omcirkel het nummer. Teken wat jij gebruikt.'],
  'Vertellen waar we steen, zand, aarde en water elke dag voor gebruiken.',
  {
    letop: 'Bij water spelen kinderen alleen met een volwassene die kijkt.',
    lv: [
      { zo: 'Wijs in de school aan waar water, steen en zand te vinden zijn. Noem het plaatje: kan dit zonder water? Het kind kleurt een rondje.',
        b: [tabel({ n: 6, h: 690, headH: 124, colPx: 90, leadW: 140, kop: [['water', 'met water', 'o:gouttes'], ['zonder', 'zonder water', 'x:geenwater']], bak: [['gGlas', 'gBad', 'gBoot', 'gGieter', 'gZwembad', ['handen wassen', 'o:rg-mains']], ['boek', 'bal', 'stoel', 'schaar', 'gitaar', 'puzzel']] })], praat: 'Waar heb je vandaag al water voor gebruikt?' },
      { zo: 'Lees de zin en laat het kind hem afmaken: steen, zand of aarde, of water? Voel erbij: een baksteen, een handvol zand, een beker water.',
        b: [tabel({ n: 6, h: 690, headH: 118, colPx: 78, leadW: 140, kop: [['steen', 'steen', 'x:stenen'], ['zand', 'zand of aarde', 'a:jordhog'], ['water', 'water', 'o:gouttes']], bak: [[['gMuur', 'De muur is van …'], ['gStraat', 'De straat is van …'], ['gHunebed', 'Het hunebed is van …'], ['gToren', 'De kerktoren is van …']], [['gZandbak', 'De zandbak zit vol …'], ['gMoes', 'De groente groeit in …'], ['gPot', 'De plant groeit in …'], ['gKasteel', 'Dit kasteel bouw je van …'], ['gAkker', 'Het graan groeit in …']], [['gGlas', 'In het glas zit …'], ['gBad', 'Het bad zit vol …'], ['gBoot', 'De boot vaart op …'], ['gZwembad', 'Het zwembad zit vol …']]].map((l) => l.map(([t, say]) => ({ t, say }))) })], weten: 'Een baksteen is gebakken klei: dat is ook aarde, maar dan heel hard geworden. In Drenthe en Groningen liggen hunebedden: grote stenen die mensen heel lang geleden op elkaar legden.', praat: 'Waar is ons schoolgebouw van gemaakt?' },
      { zo: 'Lees de vraag en de drie antwoorden, bij elk antwoord een vinger. Het kind omcirkelt het nummer en tekent daarna waar het zelf water, zand of steen voor gebruikt.',
        b: [hoor({ n: 4, h: 480, leadW: 130, bank: [{ lead: 'o:robinet', v: 'Je poetst je tanden. Wat doe je met de kraan?', r: 'dicht, zolang ik poets', x: ['de hele tijd open laten lopen', 'zo hard mogelijk open'] }, { lead: 'su/muell-am-bach', v: 'Er ligt afval bij de sloot. Wat is slim?', r: 'het een volwassene vertellen en samen opruimen', x: ['het in het water gooien', 'erbij gaan liggen'] }, { lead: 'spring/watering_can', v: 'Waarmee kun je zuinig de planten water geven?', r: 'met regenwater uit de ton', x: ['met de tuinslang, een uur lang', 'met limonade'] }, { lead: 'x:tegeltuin', v: 'De hele tuin ligt vol tegels. Wat kan de regen dan niet?', r: 'in de grond zakken', x: ['naar beneden vallen uit de wolken', 'nat zijn'] }, { lead: 'su/dusche', v: 'Hoe douche je zuinig?', r: 'kort, en dan de kraan dicht', x: ['heel lang, met alle ramen open', 'met de kraan altijd aan'] }, { lead: 'a:jordhog', v: 'Waarom is goede aarde belangrijk?', r: 'daar groeit ons eten in', x: ['anders kunnen we geen kuilen graven op het strand', 'die ruikt lekker'] }, { lead: 'o:gouttes', v: 'Wat doen we als er een kraan drupt?', r: 'het vertellen, dan wordt hij gemaakt', x: ['er een emmer naast zetten en die nooit legen', 'niets'] }] }), teken({ h: 190 })], praat: 'Wat zouden wij missen als er een dag geen water uit de kraan kwam?' },
    ],
  });

add({ fHoog: ['hoog water bij de dijk', 'x:aarde#dijk'], fHoos: ['een windhoos boven een veld', 'x:aarde#hoos'], fBeving: ['een scheur in de grond', 'x:aarde#scheur'] });
const NATUUR = [{ l: 'fHoog', r: ['zandzakken op de dijk', 'x:hulp#zandzak'], say: 'Het heeft lang geregend. Het water in de rivier staat hoog tegen de dijk. Wat helpt?' }, { l: 'fHoos', r: ['naar binnen gaan', 'x:hulp#binnen'], say: 'De wind draait hard rond, als een slurf uit de wolk. Dat is een windhoos. Wat helpt?' }, { l: 'fBeving', r: ['onder een stevige tafel schuilen', 'x:hulp#tafel'], say: 'De aarde trilt en schudt even. Dat is een aardbeving. Wat helpt?' }];
p('K-218', 'aardetrilt', 'Hoog water, harde wind, een trillende aarde',
  ['Luister. Welk plaatje hoort erbij? Omcirkel het.', 'Wat helpt hier? Trek een lijn van stip naar stip.', 'Klopt het? Luister en kleur een duim. Teken je eigen sterke dijk.'],
  'In gewone woorden vertellen wat hoog water, een windhoos en een beving zijn.',
  {
    letop: 'Houd het rustig en kort. Zeg erbij: er zijn mensen die opletten en helpen, en in Nederland komt dit weinig voor. Heeft een kind zelf een ramp of een aardbeving meegemaakt, sla het blad dan over of bereid het voor met thuis.',
    weten: 'In Groningen trilt de grond soms door de gaswinning van vroeger. Dijken en gemalen houden ons land droog; het waterschap controleert ze.',
    lv: [
      { zo: 'Doe eerst de proef in de watertafel: bouw een dijkje van zand en een van klei. Welk houdt het water langer tegen? Lees dan de zin; het kind omcirkelt het plaatje.',
        b: [kies({ n: 3, k: 3, h: 690, picMax: 170, free: true, namen: false, bank: [{ g: 1, say: 'Het water in de rivier staat heel hoog. De dijk houdt het tegen.', r: 'fHoog', x: ['fHoos', 'fBeving', ['een zonnig weiland', 'x:plek#weiland']] }, { g: 2, say: 'De wind draait hard rond. Het lijkt wel een slurf uit de wolken.', r: 'fHoos', x: ['fHoog', 'fBeving', ['een zonnig weiland', 'x:plek#weiland']] }, { g: 3, say: 'De aarde trilde even. Nu zit er een scheur in de grond.', r: 'fBeving', x: ['fHoog', 'fHoos', ['een zonnig weiland', 'x:plek#weiland']] }] })], praat: 'Wie let er op het water in ons land?' },
      { zo: 'Lees rustig wat er gebeurt. Het kind zoekt wat dan helpt en trekt een lijn.',
        b: [lijn({ n: 3, h: 690, rw: 250, vast: true, paren: NATUUR })], praat: 'Bij wie ga jij schuilen als het hard onweert?' },
      { zo: 'Lees de zin voor. Klopt het, dan gaat de duim omhoog. Daarna tekent het kind een dijk die sterk genoeg is. Vraag: waar is jouw dijk van gemaakt? Wat groeit erop?',
        b: [klopt({ n: 5, h: 440, bank: [{ t: 'Een dijk houdt het water tegen.', ok: true }, { t: 'Bij een windhoos ga ik snel naar binnen.', ok: true }, { t: 'Trilt de aarde? Dan schuil ik onder een stevige tafel.', ok: true }, { t: 'Met zandzakken wordt een dijk hoger.', ok: true }, { t: 'Er zijn mensen die elke dag op het water letten.', ok: true }, { t: 'Bij een windhoos ga ik buiten beter kijken.', ok: false }, { t: 'Trilt de aarde? Dan ga ik vlak naast een hoge kast staan.', ok: false }, { t: 'Een dijk van papier houdt al het water tegen.', ok: false }, { t: 'Staat het water heel hoog? Dan ga ik eraan spelen.', ok: false }] }), teken({ h: 236 })], key: 'Elke dijk is goed. Echte dijken zijn vaak van zand met klei eromheen en gras erop.', praat: 'Wat zou je doen als er een gaatje in jouw dijk kwam?' },
    ],
  }, { slug: 'when-the-earth-moves', name: 'High Water, a Whirlwind and an Earthquake: What Helps?' });

p('K-778', 'morgen', 'Goed voor later: zuinig zijn op de aarde',
  ['Is dat goed voor de aarde? Omcirkel een duim.', 'Wat is de slimme keuze? Omcirkel dat plaatje.', 'Welke dag deed jij iets goeds? Kleur en teken jullie plan.'],
  'Kiezen wat goed is voor de aarde: opruimen, zuinig zijn en hergebruiken.',
  {
    letop: 'Kinderen zijn niet schuldig aan wat er met de aarde gebeurt. Houd het bij wat zij zelf kunnen doen, en vier wat lukt.',
    weten: 'Afval scheiden gaat in elke gemeente anders. Kijk samen welke bakken er bij jullie school staan, en vraag de conciërge of kijk op de website van uw gemeente.',
    lv: [
      { zo: 'Vertel wat er op het plaatje gebeurt. Helpt dat de aarde? Dan de duim omhoog.',
        b: [oordeel({ n: 4, h: 690, bank: [{ p: 's:ferme-robinet#1', ok: true, say: 'Het kind draait de kraan goed dicht.' }, { p: 's:eteint#5', ok: true, say: 'Het kind doet het licht uit als iedereen weggaat.' }, { p: 's:deuxcotes#2', ok: true, say: 'Het kind tekent ook op de achterkant van het papier.' }, { p: 'a:sorterar#4', ok: true, say: 'De kinderen sorteren het afval.' }, { p: 's:jette#3', ok: true, say: 'Het kind gooit het papiertje in de prullenbak.' }, { p: 's:lumiereseule', ok: false, say: 'Er is niemand in de kamer. De lamp brandt.' }, { p: 's:dechetparc#*', ok: false, say: 'Het kind laat het lege pakje op de grond liggen.' }, { p: 's:feuilleajetee#*', ok: false, say: 'Er staat één streepje op het papier. Het kind gooit het weg.' }, { p: 's:fenetrechauffe', ok: false, say: 'De verwarming staat aan en het raam staat wijd open.' }, { p: 'a:kranrinner#*', ok: false, say: 'Het kind loopt weg. De kraan loopt nog.' }] })], praat: 'Wat kunnen wij vandaag in de klas doen?' },
      { zo: 'Noem de twee plaatjes van de rij. Wat is het beste voor de aarde? Het kind omcirkelt het en vertelt waarom.',
        b: [kies({ n: 5, k: 2, h: 690, picMax: 116, namen: true, bank: [{ say: 'Je neemt drinken mee naar school. Waarin?', r: ['een beker die je weer vult', 'su/trinkflasche'], x: [['een pakje dat je weggooit', 'n:chocomel']] }, { say: 'De winkel is dichtbij. Hoe ga je?', r: 'fiets', x: [['een auto', 'vehicles/car']] }, { say: 'We doen boodschappen. Waar doen we alles in?', r: ['een stoffen tas', 'o:sactissu'], x: [['een nieuwe plastic tas', 'w:kasse']] }, { say: 'Je bent je handen aan het afdrogen. Waarmee?', r: 'handdoek', x: [['een heel stuk keukenpapier', 'o:essuietout']] }, { say: 'Je wilt een ander boek. Wat is slim?', r: ['er een lenen bij de bieb', 'n:bieb'], x: [['er elke week een nieuw kopen', 'n:supermarkt']] }, { say: 'Je brood is op. Waar zat het in?', r: ['een broodtrommel', 'su/brotdose'], x: [['een plastic zakje', 'o:sachet']] }, { say: 'De planten hebben dorst. Welk water geef je?', r: ['regenwater uit de ton', 'su/regentonne'], x: [['water uit de kraan', 'o:robinet']] }, { say: 'Je hebt speelgoed waar je niet meer mee speelt. Wat doe je?', r: ['het weggeven', 'o:ico-donne'], x: [['het weggooien', 'around the house/trash_can']] }, { say: 'Het is avond en er is niemand meer in de kamer. De lamp gaat …', r: ['uit', 'o:ampoule#0'], x: [['aan', 'o:ampoule#1']] }] })], praat: 'Soms lukt de slimme keuze niet, bijvoorbeeld omdat het te ver fietsen is. Wat dan?' },
      { zo: 'Kies met de groep één goed plan voor deze week, bijvoorbeeld: elke dag samen vijf minuten het plein opruimen. Het kind kleurt elke schooldag een rondje als het gelukt is. In het grote vak tekent het hoe jullie helpen.',
        b: [vrij((env) => { const l = [['s:jette#1', 'a:sorterar#2', 's:ferme-robinet#3'], ['s:deuxcotes#4', 's:eteint#6', 'a:sorterar#5'], ['s:ferme-robinet#2', 's:jette#5', 's:deuxcotes#0'], ['a:sorterar#7', 's:eteint#1', 's:jette#4'], ['s:eteint#3', 's:deuxcotes#5', 's:ferme-robinet#6']][(nr(env) - 1) % 5]; return { html: `<div style="display:flex;flex-direction:column;gap:12px;width:${V}px">${l.map((q) => `<div style="display:flex;align-items:center;gap:12px;height:116px;width:${V}px">${cell(pic(q, 144, 106), 'width:156px;height:116px;padding:3px', 'data-vk-look="1"')}${[0, 1, 2, 3, 4].map((i) => cell(pic('x:weekdag#' + i, 44, 44, K.again) + K.RING(K.T.ink), 'flex:1 1 0;height:116px;flex-direction:column;gap:8px;padding:4px')).join('')}</div>`).join('')}</div>`, words: l }; }), teken({ h: 306 })], key: 'Een dag overslaan mag: morgen is er weer een dag.', praat: 'Wat ging er deze week goed? Wat gaan we volgende week proberen?' },
    ],
  });
module.exports = LIST;

/**
 * _nl-world-k-mens-a.js: the Dutch groep 2 pages of batch nl-world-k, mens en maatschappij, part a: samen in groep 2, wat voel
 * ik, dit ben ik. The same form as _nl-world-k-nat-a.js. Feelings: a child is never told what it should feel.
 */
'use strict';
const K = require('./_nl-world-k-kit.js'), Z = require('./_nl-world-k-blok.js');
const { kies, tabel, oordeel, klopt, hoor, orde, alle, lijn, eigen, proef, teken, vrij, wissel, plaat, add, wOf, pic } = K;
const LIST = [], { D } = require('../../../data/sach/nl-world-k.js');
add(D);
const p = (id, mode, title, lv, doel, spec, nieuw) => LIST.push({ id, mode, title, lv, doel, spec: { doel, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ================================================================ 1. samen in groep 2 */
const DOEN = [['bouwen', 'a:bygga'], ['schilderen', 'a:malar'], ['voetballen', 'a:fotboll'], ['een boek kijken', 'a:lashorna'], ['fietsen', 'a:cyklar'], ['zingen', 'a:sjunger'], ['in de zandbak spelen', 'a:sandlada'], ['dansen', 'a:dansar'], ['schommelen', 's:balancoire']];
p('K-157', 'namen', 'Namen in onze groep: hoe heet jij?',
  ['Vraag twee kinderen: hoe heet jij? Wat doe je graag? Teken en kleur.', 'Vraag vier kinderen: hoe heet jij? Wat doe je graag? Teken en kleur.', 'Vraag vier kinderen. Teken hun gezicht. Kleur het hart als zij hetzelfde kiezen.'],
  'De kinderen van de groep bij naam kennen en vragen wat zij graag doen.',
  {
    weten: 'Begin in de kring: rol een bal naar een kind en zeg zijn of haar naam. Spreek de naam uit zoals het kind en de familie dat doen; vraag het als u twijfelt.',
    lv: [
      { zo: 'Het kind loopt met het blad naar twee kinderen. Het vraagt: “Hoe heet jij? Wat doe je graag?” Het tekent het gezicht, het andere kind schrijft of stempelt de eigen naam op de lijn en het rondje onder het plaatje wordt gekleurd. Meer rondjes mag ook.',
        b: [Z.groep({ n: 2, k: 3, h: 690, acts: DOEN })], praat: 'Van wie weet je nu iets nieuws?' },
      { zo: 'Het kind vraagt aan vier kinderen: “Hoe heet jij? Wat doe je graag?” Het tekent het gezicht, het andere kind zet de naam op de lijn en het rondje onder het plaatje wordt gekleurd.',
        b: [Z.groep({ n: 4, k: 4, h: 690, acts: DOEN })], praat: 'Met wie zou je eens willen spelen? Wat gaan jullie dan doen?' },
      { zo: 'Het kind vertelt eerst zelf wat het het liefst doet. Dan vraagt het vier kinderen. Kiest iemand hetzelfde, dan kleurt het ook het rondje onder het hart.',
        b: [Z.groep({ n: 4, k: 3, h: 690, hart: true, acts: DOEN })], key: 'Er is geen goed of fout: het blad laat zien wat de kinderen vertelden.', praat: 'Wie kiest hetzelfde als jij? Wie kiest iets heel anders?' },
    ],
  });

const ZO_WEL = [
  { ok: true, p: 's:couloir', say: 'Kijk naar de gang.', key: 'rustig lopen' }, { ok: true, p: 's:doigtleve', say: 'Kijk wie er iets wil zeggen.', key: 'een vinger opsteken' }, { ok: true, p: 's:range-caisse', say: 'Het spelen is klaar. Kijk naar de blokken.', key: 'opruimen' },
  { ok: true, p: 'a:tvatta#*', say: 'Kijk naar de handen, vlak voor het eten.', key: 'handen wassen' }, { ok: true, p: 's:balancoire2', say: 'Kijk naar de schommel.', key: 'op je beurt wachten' }, { ok: true, p: 'a:trostar#*', say: 'Kijk naar het kind dat huilt.', key: 'troosten' }, { ok: true, p: 's:histoirelue', say: 'De juf leest voor. Kijk naar de kinderen.', key: 'luisteren' },
];
const ZO_NIET = [
  { ok: false, p: 's:couloircourt#*', say: 'Kijk naar de gang. Wat gebeurt daar?', key: 'rennen op de gang' }, { ok: false, p: 's:parlenttous', say: 'De groep zit in de kring. Kijk wie er iets wil zeggen.', key: 'door elkaar praten' }, { ok: false, p: 's:feutresparterre#*', say: 'Het tekenen is klaar. Kijk naar de stiften.', key: 'niet opruimen' },
  { ok: false, p: 's:doublefile', say: 'Kijk naar de rij.', key: 'voordringen' }, { ok: false, p: 'a:tarallt#*', say: 'Kijk naar de stiften op tafel.', key: 'niet delen' }, { ok: false, p: 'a:knuffar#*', say: 'Kijk naar deze twee kinderen.', key: 'duwen' },
];
p('K-960', 'afspraken', 'Afspraken in onze groep: hoe doen wij dat?',
  ['Luister naar de afspraak. Welk plaatje hoort erbij? Omcirkel het.', 'Doen ze wat we hebben afgesproken? Kleur een duim.', 'Waarom hebben we deze afspraak? Trek een lijn. Teken zelf een afspraak.'],
  'Weten welke afspraken er in de groep zijn en waarom die er zijn.',
  {
    weten: 'Afspraken werken het best als de kinderen ze zelf mee hebben bedacht. Drie tot vijf is genoeg; maak er samen foto’s bij.',
    lv: [
      { zo: 'Lees de afspraak voor. Het kind zoekt het plaatje waarop de kinderen precies dat doen.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 190, bank: [
          { say: 'Op de gang lopen we rustig.', r: ['rustig lopen', 's:couloir'], x: [['rennen', 's:couloircourt#3']] }, { say: 'Wie iets wil zeggen, steekt een vinger op.', r: ['een vinger opsteken', 's:doigtleve'], x: [['door elkaar praten', 's:parlenttous']] },
          { say: 'Na het spelen ruimen we op.', r: ['opruimen', 's:range-caisse'], x: [['de stiften laten liggen', 's:feutresparterre#5']] }, { say: 'We delen wat van ons samen is.', r: ['de stiften delen', 'a:delar'], x: [['alles zelf houden', 'a:tarallt#2']] },
          { say: 'We wachten op onze beurt.', r: ['wachten bij de schommel', 's:balancoire2'], x: [['voordringen', 's:doublefile']] }, { say: 'Is iemand verdrietig, dan troosten we.', r: ['troosten', 'a:trostar#5'], x: [['uitlachen', 'a:skrattar#1']] },
        ] })], praat: 'Welke afspraak hebben wij ook? Hoe laten we die zien?' },
      { zo: 'Bekijk samen elk plaatje. Vraag eerst: wat gebeurt hier? Doet het kind wat we hebben afgesproken, dan kleurt uw leerling de duim omhoog; anders de duim omlaag.',
        b: [oordeel({ n: 6, h: 690, bank: ZO_WEL.concat(ZO_NIET) })], praat: 'Wat kan het kind bij een duim omlaag anders doen? Speel het eens na.' },
      { zo: 'Vraag bij elke afspraak: wat gebeurt er als we ons er niet aan houden? Daarna tekent het kind een afspraak die het zelf belangrijk vindt.',
        b: [lijn({ n: 4, h: 480, vast: true, paren: [{ say: 'We lopen rustig op de gang, want …', l: ['rustig lopen', 's:couloir'], r: ['anders heb je straks een zere knie', 's:genou'] }, { say: 'We wassen onze handen, want …', l: ['handen wassen', 'a:tvatta#1'], r: ['anders worden we sneller ziek', 'a:hemmasjuk'] }, { say: 'We praten om de beurt, want …', l: ['een vinger opsteken', 's:doigtleve'], r: ['anders is het te druk om iets te horen', 's:af-bruit'] }, { say: 'We ruimen de blokken op, want …', l: ['opruimen', 's:range-caisse'], r: ['anders raken er blokken kwijt', 'x:zoekblok'] }] }), teken({ h: 196 })],
        key: 'In het vak: een eigen afspraak. Laat het kind erover vertellen.', praat: 'Welke afspraak is soms lastig? Wat helpt dan?' },
    ],
  });

const HOEK = [['de bouwhoek', 'o:klosslada'], ['de tekentafel', 'o:kritburk'], ['de leeshoek', 'o:livres'], ['de zandtafel', 'toys/sandbox'], ['de huishoek', 'kitchen tools/saucepan'], ['de puzzeltafel', 'n:puzzel'], ['de muziekhoek', 'music/xylophone'], ['de verfhoek', 'o:potspeinture']];
const HOEGING = [['het ging goed', 'w:hallermed'], ['het was soms lastig', 'w:hallerinte'], ['het was nieuw voor mij', 'w:vetinte']];
p('K-769', 'plan', 'Mijn plan: kiezen, doen en terugkijken',
  ['Wat ga je doen? Kleur een rondje. Teken daarna wat je hebt gedaan.', 'Kies wat je gaat doen en wat je nodig hebt. Teken en kijk terug.', 'Eerst een plan, dan doen, dan vertellen: schrijf 1, 2 en 3. Teken jouw plan.'],
  'Een plan voor de speelwerktijd maken, uitvoeren en erover vertellen.',
  {
    lv: [
      { zo: 'Bespreek voor het spelen: wat ga je doen? Het kind kleurt één rondje. Na het spelen tekent het in het grote vak wat het heeft gedaan en kleurt het hoe het ging.',
        b: [eigen({ rijen: [{ lead: 'o:ico-pense', say: 'Wat ga je doen?', o: HOEK }], k: 4, h: 150 }), teken({ h: 390 }), eigen({ rijen: [{ lead: 'x:kijk', say: 'Hoe ging het?', o: HOEGING }], k: 3, h: 130 })], key: 'Elk plan is goed. Vraag door: “Was het zoals je had bedacht?”', praat: 'Wat zou je de volgende keer weer zo doen?' },
      { zo: 'Voor het spelen: het kind kiest een plek en kleurt wat het nodig heeft. Na het spelen: tekenen wat er is gemaakt en terugkijken.',
        b: [eigen({ rijen: [{ lead: 'o:ico-pense', say: 'Waar ga je spelen of werken?', o: HOEK }, { lead: 'o:ico-outils2', say: 'Wat heb je nodig?', o: [['een schaar', 'classroom/scissors'], ['lijm', 'classroom/glue'], ['papier', 'classroom/paper'], ['potloden', 'o:crayons'], ['blokken', 'toys/blocks'], ['verf en een kwast', 'o:pinceaupot'], ['doosjes', 'o:cartonboite'], ['plakband', 'classroom/tape']] }], k: 4, h: 290 }), teken({ h: 250 }), eigen({ rijen: [{ lead: 'x:kijk', say: 'Hoe ging het?', o: HOEGING }], k: 3, h: 120 })], key: 'Elk plan is goed. Heeft het kind meer nodig dan er staat, dan tekent het dat erbij.', praat: 'Wat had je nog meer nodig? Wie hielp jou?' },
      { zo: 'Bekijk eerst het plaatjesverhaal: een kind bedenkt iets, maakt het en laat het zien. Het kind schrijft 1, 2 en 3. Daarna tekent het links het eigen plan en rechts wat het echt werd.',
        b: [orde({ cols: 3, h: 250, nr: false, rijen: [0, 1, 2, 0, 1].map((w, i) => [1, 2, 3].map((n) => ({ w: ['bedenken', 'maken', 'laten zien'][n - 1], p: `x:werkplan#${w}${n}${(i * 3 + 1) % 8}` }))) }), teken({ n: 2, h: 420, bij: ['o:ico-pense', 'x:kijk'] })], key: 'Links het plan, rechts het resultaat. Die mogen van elkaar verschillen.', praat: 'Wat werd anders dan je had bedacht? Was dat erg?' },
    ],
  });

const DEEL_WEL = [{ ok: true, p: 'a:delar', say: 'Twee kinderen tekenen. Kijk naar de stiften.', key: 'samen delen' }, { ok: true, p: 's:velotour', say: 'Kijk naar de driewieler.', key: 'om de beurt' }, { ok: true, p: 'a:delarbil', say: 'Kijk naar de auto.', key: 'om de beurt rijden' }, { ok: true, p: 'a:hinkdela', say: 'Kijk wie de emmer draagt.', key: 'samen dragen' }, { ok: true, p: 's:sol-ensemble', say: 'Twee kinderen willen fietsen. Kijk wat ze doen.', key: 'samen op de driewieler' }, { ok: true, p: 'a:turnalle', say: 'Kijk naar de beer.', key: 'samen spelen' }];
const DEEL_NIET = [{ ok: false, p: 'a:tarallt#*', say: 'Er liggen stiften op tafel. Kijk wie ze heeft.', key: 'alles zelf houden' }, { ok: false, p: 'a:drarbil#*', say: 'Twee kinderen willen de auto. Kijk wat ze doen.', key: 'trekken' }, { ok: false, p: 's:arrache#*', say: 'Kijk naar het speelgoed.', key: 'afpakken' }, { ok: false, p: 'a:hinktar#*', say: 'Kijk wie de emmer vasthoudt.', key: 'de emmer niet delen' }, { ok: false, p: 's:doublefile', say: 'Kijk naar de rij.', key: 'voordringen' }];
const KOP7 = { 0: 'o:tete-noe', 1: 'o:tete-ines', 2: 'o:tete-jeanne', 3: 'o:tete-awa', 4: 'o:tete-lea', 5: 'o:tete-karim', 6: 'o:tete-malo' };
add({ kop0: ['het kind met het groene shirt en het blonde haar', KOP7[0]], kop1: ['het kind met de zwarte krullen', KOP7[1]], kop2: ['het kind met de bruine staart', KOP7[2]], kop3: ['het kind met de twee knotjes', KOP7[3]], kop4: ['het kind met het lange rode haar', KOP7[4]], kop5: ['het kind met het blauwe shirt', KOP7[5]], kop6: ['het kind met het korte zwarte haar', KOP7[6]] });
const BEURT = [['0101', 0], ['23232', 3], ['4545', 4], ['061061', 0], ['3153153', 1], ['2462462', 4], ['16161', 6], ['524524', 5]];
p('K-713', 'delen', 'Om de beurt en samen delen',
  ['Delen ze of wachten ze op hun beurt? Kleur een duim.', 'Hoe kan het ook? Trek een lijn van de ruzie naar de oplossing.', 'Wie is er nu aan de beurt? Kijk goed naar de rij en omcirkel.'],
  'Speelgoed delen, op je beurt wachten en weten wie er aan de beurt is.',
  {
    lv: [
      { zo: 'Vraag bij elk plaatje: kunnen ze zo allebei fijn spelen? Zo ja, dan de duim omhoog.', b: [oordeel({ n: 4, h: 690, bank: DEEL_WEL.concat(DEEL_NIET) })], praat: 'Wat deel jij graag? Wat vind je moeilijk om te delen?' },
      { zo: 'Links hebben twee kinderen ruzie om iets. Rechts hebben ze het opgelost. Zoek hetzelfde speelgoed en trek een lijn.',
        b: [lijn({ n: 4, h: 690, paren: [{ say: 'Ze willen allebei de auto.', l: ['trekken aan de auto', 'a:drarbil'], r: ['samen met de auto rijden', 'a:delarbil'] }, { say: 'Ze willen allebei de beer.', l: ['de beer niet afgeven', 'a:tarnalle'], r: ['samen spelen met de beer', 'a:turnalle'] }, { say: 'Eén kind heeft alle stiften.', l: ['alle stiften houden', 'a:tarallt'], r: ['de stiften in het midden', 'a:delar'] }, { say: 'Ze willen allebei op de driewieler.', l: ['trekken aan de driewieler', 's:sol-tire'], r: ['samen op de driewieler', 's:sol-ensemble'] }, { say: 'Ze willen allebei op de schommel.', l: ['ruzie bij de schommel', 'a:b1'], r: ['het ene kind duwt het andere', 'a:b6'] }] })], praat: 'Bedenk nog een andere oplossing. Er is er bijna altijd meer dan één.' },
      { zo: 'Vertel: “Deze kinderen gaan om de beurt op de schommel. Als iedereen is geweest, beginnen ze weer vooraan.” Het kind leest de rij van links naar rechts en zoekt wie er op de plek van het vraagteken hoort.',
        b: [kies({ n: 4, k: 3, h: 690, leadW: 372, picMax: 84, free: true, bank: BEURT.map(([s, r]) => ({ say: 'Wie is nu aan de beurt?', lead: `x:${s.length > 5 ? 'rijl' : 'rij'}#${s}?`, r: 'kop' + r, x: ['kop' + ((r + 2) % 7), ...[...new Set([...s])].filter((q) => Number(q) !== r).map((q) => 'kop' + q), 'kop' + ((r + 4) % 7)].filter((q, i, a) => a.indexOf(q) === i) })) })],
        weten: 'Soms wisselen twee kinderen elkaar af, soms zijn het er drie. Zeg de rij hardop: “eerst, dan, dan, en nu weer …”.', praat: 'Hoe spreken wij af wie er begint? Denk aan een aftelversje.' },
    ],
  });

const BAKKEN = [[['een blok', 'x:losblok'], 'blokken', 'blokken'], [['een auto', 'vehicles/car'], 'autos', 'auto’s'], [['een potlood', 'classroom/pencil'], 'potloden', 'potloden en krijtjes'], [['een boek', 'classroom/book'], 'boeken', 'boeken'], [['een pop', 'toys/baby'], 'poppen', 'poppen'], [['een paard', 'farm animals/horse'], 'dieren', 'dieren'], [['een locomotief', 'o:loco'], 'trein', 'de trein'], [['een trompet', 'music/trumpet'], 'muziek', 'muziekinstrumenten'], [['een broek', 'clothing/pants'], 'kleren', 'verkleedkleren'], [['een beker', 'kitchen tools/cup'], 'keuken', 'keukenspullen']];
const bak = (k, w) => [`de bak voor ${w}`, 'x:bak#' + k];
const HORT = { blokken: ['toys/blocks', ['een blok', 'x:losblok'], ['een houten blok', 'o:cubebois'], ['een hoge toren', 'x:toren3'], ['een dakblok', 'x:dakblok']], potloden: [0, ['een potlood', 'classroom/pencil'], ['een gum', 'classroom/eraser'], ['krijtjes', 'toys/crayons'], ['een stift', 'o:feutre']], keuken: [0, ['een beker', 'kitchen tools/cup'], ['een lepel', 'kitchen tools/spoon'], ['een bord', 'kitchen tools/plate'], ['een vergiet', 'kitchen tools/colander']], dieren: [0, ['een paard', 'farm animals/horse'], ['een schaap', 'farm animals/sheep'], ['een varken', 'farm animals/pig'], ['een kip', 'farm animals/hen']], muziek: [0, ['een trompet', 'music/trumpet'], ['een fluit', 'music/flute'], ['een xylofoon', 'music/xylophone'], ['een triangel', 'm:triangel']], kleren: [0, ['een broek', 'clothing/pants'], ['een jurk', 'clothing/dress'], ['een vest', 'clothing/cardigan'], ['een hoed', 'clothing/hat']], autos: [0, ['een brandweerauto', 'vehicles/fire_truck'], ['een taxi', 'vehicles/taxi'], ['een raceauto', 'vehicles/race_car'], ['een vrachtwagen', 'vehicles/truck']] };
const BW = { blokken: 'blokken', potloden: 'tekenspullen', keuken: 'keukenspullen', dieren: 'dieren', muziek: 'muziekinstrumenten', kleren: 'verkleedkleren', autos: 'auto’s' };
p('K-782', 'opruimen', 'Opruimen met plaatjes: waar hoort het?',
  ['Waar hoort het? Trek een lijn naar de goede bak.', 'Bouwen, tekenen of koken? Kleur het rondje onder de goede bak.', 'Wat ligt in de verkeerde bak? Omcirkel het.'],
  'Met de plaatjes op de bakken zien waar iets hoort en zelf opruimen.',
  {
    weten: 'Plak op elke bak en plank een foto of tekening. Dan kan ieder kind zelf opruimen, ook een kind dat nog weinig Nederlands spreekt.',
    lv: [
      { zo: 'Bekijk eerst de plaatjes op de bakken: wat zit erin? Dan zoekt het kind bij elk ding de goede bak.', b: [lijn({ n: 4, h: 690, paren: BAKKEN.map(([l, k, w]) => ({ l, r: bak(k, w) })) })], praat: 'Welke bak hebben wij? Waar staat die?' },
      { zo: 'In een bak liggen dingen die bij elkaar horen, ook als ze er anders uitzien. Vraag: waarvoor gebruik je dit?', b: [tabel({ n: 6, h: 690, headH: 128, colPx: 92, kop: [['bouwen', 'blokken', 'x:bak#blokken'], ['tekenen', 'tekenspullen', 'x:bak#potloden'], ['koken', 'keukenspullen', 'x:bak#keuken']], bak: ['blokken', 'potloden', 'keuken'].map((k) => HORT[k].slice(1)) })], praat: 'Wat is bij ons lastig om op te ruimen? Hoe maken we het makkelijker?' },
      { zo: 'Links staat de bak. Rechts ligt wat iemand erin heeft gedaan. Eén ding hoort er niet bij.',
        b: [kies({ n: 4, k: 4, h: 690, leadW: 140, picMax: 100, free: true, bank: Object.keys(HORT).filter((k) => k !== 'blokken').flatMap((k, i, a) => [1, 3].map((q) => { const o = a[(i + q) % a.length]; return { say: `Dit is de bak voor ${BW[k]}. Wat hoort hier niet?`, lead: 'x:bak#' + k, g: k, r: HORT[o][1 + ((i + q) % 4)], x: HORT[k].slice(1) }; })) })], praat: 'In welke bak hoort het dan wel?' },
    ],
  });

const HELPT = [
  { say: 'De lamp in de klas is kapot.', lead: 'x:kapot#lamp', r: ['de conciërge met gereedschap', 'x:concierge'] }, { say: 'De stoel wiebelt.', lead: 'x:kapot#stoel', r: ['de conciërge met gereedschap', 'x:concierge'] },
  { say: 'De prullenbakken op school zijn vol.', lead: 'x:kapot#bak', r: ['de schoonmaker', 's:qui-entretien'] }, { say: 'Ik wil leren klimmen in het wandrek.', lead: 'w:klattra', r: ['de gymleraar', 'n:trainer'] },
  { say: 'We moeten de straat oversteken.', lead: 's:tv-attend', r: ['de verkeersouder', 'n:klaarover'] }, { say: 'Ik zoek een boek over dieren.', lead: 'o:livres', r: ['de hulp in de schoolbibliotheek', 'a:bibliotek'] },
  { say: 'Ik mag laten zien hoe goed ik kan zien en horen.', lead: 'x:oogtest', r: ['de jeugdverpleegkundige', 's:qui-infirmiere'] }, { say: 'Er belt iemand naar school.', lead: 'o:telbureau', r: ['iemand van de administratie', 's:qui-directeur'] }, { say: 'Ik snap niet hoe het moet.', lead: 's:h-ecole2', r: ['de juf of de meester', 's:qui-maitresse'] },
];
// only helpers who really do not do this in groep 2: the own teacher also gives gym, crosses the street with the group and finds a book
const ANDERHULP = { 'x:concierge': ['s:qui-infirmiere', 'n:klaarover', 'a:bibliotek'], 's:qui-entretien': ['s:qui-infirmiere', 'n:klaarover', 'a:bibliotek'], 'n:trainer': ['s:qui-directeur', 's:qui-entretien', 'a:bibliotek'], 'n:klaarover': ['s:qui-infirmiere', 's:qui-entretien'], 'a:bibliotek': ['n:klaarover', 's:qui-entretien', 's:qui-infirmiere'], 's:qui-infirmiere': ['n:klaarover', 's:qui-entretien', 'n:trainer'], 's:qui-directeur': ['n:trainer', 's:qui-entretien', 'n:klaarover'], 's:qui-maitresse': ['n:klaarover', 's:qui-entretien', 's:qui-infirmiere'] };
{ const wie = Object.fromEntries(HELPT.map((q) => [q.r[1], q.r])); HELPT.forEach((q) => { q.x = ANDERHULP[q.r[1]].map((k) => wie[k]); }); }
p('K-961', 'helpers', 'Wie helpt ons op school?',
  ['Wie kan hier helpen? Omcirkel die persoon.', 'Wie roepen we erbij? Kies uit drie en omcirkel.', 'Kan ik dat zelf of heb ik hulp nodig? Kleur het rondje. Teken wie iemand hielp.'],
  'Vertellen wie er op school werken en bij wie je waarvoor terechtkunt.',
  {
    weten: 'Niet elke school heeft dezelfde helpers. Loop een rondje door de school, maak foto’s en noem de mensen bij hun naam.',
    lv: [
      { zo: 'Vertel wat er links gebeurt. Het kind bekijkt de twee mensen: wat doen zij? Wie kan hier helpen?', b: [kies({ n: 4, k: 2, h: 690, picMax: 170, leadW: 180, free: true, bank: HELPT })], praat: 'Hoe heten de helpers bij ons op school?' },
      { zo: 'Vertel wat er links gebeurt. Laat het kind eerst zelf bedenken wie er kan helpen en dan pas zoeken.', b: [kies({ n: 4, k: 3, h: 690, picMax: 150, leadW: 150, free: true, bank: HELPT })], praat: 'Wat zeg je als iemand je heeft geholpen?' },
      { zo: 'Vraag bij elk plaatje: kun je dat al zelf, of doet een volwassene dat met je? Het kind kleurt een rondje onder “zelf” of onder “samen”. Onderaan tekent het wie vandaag iemand hielp.',
        b: [tabel({ n: 4, h: 470, headH: 110, colPx: 80, leadW: 170, kop: [['zelf', 'zelf', 'o:ico-seul'], ['samen', 'met een volwassene', 'o:ico-avec']], bak: [[['mijn jas ophangen', 'o:manteaupat'], ['de blokken opruimen', 'o:rg-range'], ['de plantjes water geven', 'around the house/watering_can'], ['mijn handen wassen', 'o:rg-mains'], ['een puzzel terugleggen', 'n:puzzel']], [['een lamp vervangen', 'o:ampoule'], ['een kapotte stoel maken', 'o:chaisevis'], ['op een ladder klimmen', 'tools/ladder'], ['een pan met heet eten dragen', 'o:h-compote3'], ['een kapot glas opruimen', 'o:verrecasse']]] }), teken({ h: 206 })], praat: 'Wanneer help jij iemand anders?' },
    ],
  });

const RUIMTE = { k: ['ons lokaal', 'o:ps-classe', 's:salle-classe'], g: ['de speelzaal', 'o:ps-motricite', 's:salle-motricite'], w: ['de wc', 'o:ps-toilettes', 's:salle-toilettes'], b: ['de bibliotheek', 'o:ps-biblio', 's:salle-biblio'], d: ['het kantoor', 'o:ps-bureau', 's:salle-bureau'], e: ['de overblijfruimte', 'o:ps-cantine', 's:salle-cantine'] };
const PLATS = ['kgwbde', 'gbkewd', 'wkedgb', 'bekgdw', 'dwbekg'], tegen = (i) => (i + 3) % 6, ruimte = (c) => RUIMTE[c].slice(0, 2);
const platvraag = (L) => [{ say: `Wat ligt recht tegenover ${RUIMTE[L[0]][0]}?`, r: L[3] }, { say: `Wat ligt tussen ${RUIMTE[L[3]][0]} en ${RUIMTE[L[5]][0]}?`, r: L[4] }, { say: `Wat ligt recht tegenover ${RUIMTE[L[5]][0]}?`, r: L[2] }];
p('K-981', 'plattegrond', 'Onze school van boven: de plattegrond',
  ['Welk plaatje hoort bij deze ruimte? Trek een lijn.', 'Kijk op de plattegrond. Welke ruimte is het? Omcirkel hem.', 'Loop met je vinger over de pijl. Waar kom je uit? Teken de weg naar buiten.'],
  'Begrijpen dat een plattegrond laat zien waar iets is en erop de weg vinden.',
  {
    weten: 'Bouw eerst samen het lokaal na met blokken in een doosdeksel en kijk er van boven op. Dan snapt een kleuter wat een plattegrond is.',
    lv: [
      { zo: 'Links ziet het kind een ruimte op school, rechts het teken dat op de plattegrond staat.', b: [lijn({ n: 4, h: 690, paren: Object.values(RUIMTE).map(([w, s, sc]) => ({ l: [w, sc], r: ['het teken voor ' + w, s] })) })], praat: 'Welke ruimtes hebben wij? Welk teken zou jij erbij maken?' },
      { zo: 'Bekijk samen de plattegrond. In het midden loopt de gang. Zoek eerst de ruimte die je noemt, zet er een vinger op en zoek dan het antwoord.',
        b: [vrij((env) => { const L = PLATS[(Z.nr(env) - 1) % 5]; return { html: plaat({ p: 'x:plat#' + L, h: 330 })(env).html, words: [L] }; }), vrij((env) => kies({ n: 3, k: 3, h: 340, picMax: 88, free: true, bank: platvraag(PLATS[(Z.nr(env) - 1) % 5]).map((q) => ({ say: q.say, r: ruimte(q.r), x: Object.keys(RUIMTE).filter((c) => c !== q.r && !q.say.includes(RUIMTE[c][0])).map(ruimte) })) })(env))], praat: 'Wat ligt er bij ons tegenover ons lokaal?' },
      { zo: 'Het gezichtje staat bij de ingang. Het kind volgt de pijl met een vinger en zoekt in welke ruimte je uitkomt. Onderaan tekent het hoe je van ons lokaal naar buiten loopt.',
        b: [kies({ n: 3, k: 3, h: 500, picMax: 100, leadW: 220, free: true, bank: [[0, 5], [1, 2], [2, 4], [3, 6], [4, 3], [0, 1], [2, 6], [3, 2]].map(([i, w]) => ({ say: 'Waar kom je uit?', lead: `x:plat#${PLATS[i]}-${w}`, g: PLATS[i][w - 1], r: ruimte(PLATS[i][w - 1]), x: [...PLATS[i]].filter((c) => c !== PLATS[i][w - 1]).map(ruimte) })) }), teken({ h: 180 })], praat: 'Welke weg loop jij het vaakst op school?' },
    ],
  });

/* ================================================================ 2. wat voel ik, wat voel jij? */
const GEZ = { blij: ['blij', 'emotions/happy'], boos: ['boos', 'emotions/angry'], bang: ['bang', 'emotions/scared'], verdrietig: ['verdrietig', 'emotions/sad'] };
const V4 = Object.values(GEZ);
const GEBEURT = [
  { lead: 'su/geburtstagstorte', say: 'Vandaag ben je jarig.' }, { lead: 'x:ijsval', say: 'Je ijsje valt op de grond.' }, { lead: 'weather/thunderstorm', say: 'Het onweert hard.' }, { lead: 'x:beerstuk', say: 'De arm van je knuffel is gescheurd.' }, { lead: 'christmas/present', say: 'Je krijgt een cadeautje.' }, { lead: 'x:hondblaft', say: 'Een grote hond blaft tegen je.' }, { lead: 'x:torenom', say: 'Iemand gooit je toren om.' }, { lead: 'n:station', say: 'Oma komt logeren. Je haalt haar op.' },
];
p('K-113', 'waardoor', 'Hoe voel jij je dan?',
  ['Hoe zou jij je voelen? Kleur het rondje onder het gezicht.', 'Hoe zou jij je voelen? Kies uit vier gezichten. Het mogen er twee zijn.', 'Hoe zou jij je voelen? Teken daarna iets wat jij hebt meegemaakt.'],
  'Vertellen wat er gebeurde, hoe je je toen voelde en waardoor dat kwam.',
  {
    letop: 'Er is geen goed of fout. Het ene kind schrikt van onweer, het andere vindt het mooi. Vraag: “Wat voel je? Waar voel je dat in je lijf?”',
    lv: [
      { zo: 'Lees voor wat er gebeurt. Laat het kind het gevoel eerst met het eigen gezicht voordoen en dan het rondje kleuren.', b: [eigen({ rijen: GEBEURT, n: 3, k: 3, h: 690, leadW: 170, picMax: 140 })], praat: 'Wie kleurde iets anders? Hoe kan dat?' },
      { zo: 'Lees voor wat er gebeurt. Je kunt twee dingen tegelijk voelen: dan kleurt het kind twee rondjes. Laat het vertellen waarom.', b: [eigen({ rijen: GEBEURT, n: 4, k: 4, h: 690, leadW: 140, picMax: 112 })], praat: 'Wat deed je toen je dat voelde?' },
      { zo: 'Bovenaan kiest het kind weer een gezicht. Daaronder tekent het links iets wat het zelf heeft meegemaakt en rechts het gezicht dat het toen had.', b: [eigen({ rijen: GEBEURT, n: 2, k: 4, h: 300, leadW: 140, picMax: 100 }), teken({ n: 2, h: 372 })], praat: 'Was het een klein gevoel of een groot gevoel? Laat het met je handen zien.' },
    ],
  });
[GEZ.blij, GEZ.verdrietig, GEZ.bang, GEZ.verdrietig, GEZ.blij, GEZ.bang, GEZ.boos, GEZ.blij].forEach((q, i) => { GEBEURT[i].o = V4; GEBEURT[i].m = q; });

const GEBAAR = [[['zwaaien', 'o:bj-main'], 'Welk gebaar zegt: dag!'], [['een vinger voor de mond', 'x:stil'], 'Welk gebaar zegt: sst, stil!'], [['de duim omhoog', 'm:tommel'], 'Welk gebaar zegt: goed zo!'], [['twee handen vooruit', 'o:bj-stop'], 'Welk gebaar zegt: stop!'], [['een vinger opsteken', 'o:rg-doigt'], 'Welk gebaar zegt: ik wil iets zeggen?'], [['een hand achter het oor', 'o:rg-ecoute'], 'Welk gebaar zegt: ik luister?'], [['in de handen klappen', 'o:tp-clap'], 'Welk gebaar zegt: bravo?'], [['de schouders ophalen', 'o:ph-savoir'], 'Welk gebaar zegt: ik weet het niet?']];
const STEM = { blij: 'vrolijk', boos: 'boos', bang: 'bang', verdrietig: 'verdrietig' };
const praat = (k, v) => [STEM[k], `x:praat#${k}${v}`];
const ZIN = [['Kom je mee spelen?', 'blij', 0], ['Dat is van mij! Geef terug!', 'boos', 3], ['Is die hond wel aan de lijn?', 'bang', 4], ['Mijn knuffel is weg …', 'verdrietig', 5], ['Kijk eens wat ik heb gemaakt!', 'blij', 7], ['Hou op! Ik vind het niet leuk!', 'boos', 6], ['Wat was dat voor geluid?', 'bang', 2], ['Ik mis mijn opa.', 'verdrietig', 1]];
p('K-874', 'stem', 'Zo zeg ik het: met mijn gezicht, stem en handen',
  ['Welk gebaar is het? Omcirkel het.', 'Luister naar de stem. Hoe klinkt het? Omcirkel het kind.', 'Past het gezicht bij de woorden? Kleur een duim. Teken jouw gezicht.'],
  'Merken dat gezicht, stem en handen ook iets zeggen, net als woorden.',
  {
    lv: [
      { zo: 'Doe elk gebaar eerst samen voor. Een hand in de lucht kan ook iets anders betekenen: kijk naar het hele plaatje.', b: [kies({ n: 4, h: 690, picMax: 142, free: true, bank: GEBAAR.map(([r, say], i, a) => ({ say, r, x: a.map(([q]) => q).filter((q) => q !== r && !(/duim|klappen/.test(q[0]) && /duim|klappen/.test(r[0]))) })) })], praat: 'Welke gebaren gebruiken wij in de klas?' },
      { zo: 'Lees de zin met de stem die tussen haakjes staat. Overdrijf een beetje. Het kind zoekt het kind dat zo praat.', b: [kies({ n: 4, h: 690, picMax: 150, free: true, namen: false, bank: ZIN.map(([z, k, v]) => ({ say: `(${STEM[k]}) “${z}”`, g: k, r: praat(k, v), x: Object.keys(STEM).filter((q) => q !== k).map((q, i) => praat(q, (v + 2 + i) % 8)) })) })], praat: 'Zeg eens “Mag ik erbij?” met een blije, een boze en een verlegen stem. Bij welke stem zou jij ja zeggen?' },
      { zo: 'Lees de zin rustig en gewoon voor. Klopt het gezicht erbij? Onderaan tekent het kind het gezicht waarmee het iemand vraagt om mee te spelen.',
        b: [oordeel({ n: 4, h: 480, bank: [['blij', 0, 'Wat fijn dat je er bent!'], ['boos', 4, 'Ik wil niet dat je dat afpakt!'], ['verdrietig', 5, 'Mijn vriend is verhuisd.'], ['bang', 2, 'Ik durf daar niet langs.'], ['blij', 6, 'Hoera, we gaan naar het strand!']].map(([k, v, z]) => ({ ok: true, p: `x:praat#${k}${v}`, say: `“${z}”` })).concat([['boos', 1, 'Wat fijn dat je er bent!'], ['verdrietig', 3, 'Hoera, we gaan naar het strand!'], ['blij', 7, 'Ik vind dit heel eng.'], ['boos', 0, 'Dank je wel, wat aardig van je.'], ['blij', 2, 'Au! Mijn knie doet pijn!']].map(([k, v, z]) => ({ ok: false, p: `x:praat#${k}${v}`, say: `“${z}”`, key: `het gezicht is ${STEM[k]}` }))) }), teken({ h: 196 })], praat: 'Hoe weet je wat iemand voelt als hij niets zegt?' },
    ],
  });

const DUOS = [['hond', 'bang', 'De hond komt dichterbij. Het ene kind juicht.'], ['spin', 'bang', 'Er hangt een spin. Het ene kind wijst ernaar.'], ['onweer', 'bang', 'Het bliksemt buiten. Het ene kind kijkt rustig.'], ['beker', 'verdrietig', 'Het ene kind heeft gewonnen.'], ['ijs', 'verdrietig', 'Het ene kind eet een ijsje. Het andere ijsje ligt op de grond.'], ['krijt', 'boos', 'Er is maar één rood krijtje. Het ene kind tekent ermee.'], ['schommel', 'boos', 'Het ene kind zit al heel lang op de schommel.'], ['cadeau', 'blij', 'Er is een cadeautje. Het ene kind krijgt niets.'], ['trommel', 'blij', 'Er klinkt een trommel. Het ene kind doet de handen op de oren.']];
const HULPBIJ = { nee: [['uitlachen', 'a:skrattar#0'], ['duwen', 'a:knuffar#4'], ['buitensluiten', 'a:stangerute#6'], ['aan het haar trekken', 'x:haartrek#5'], ['iets afpakken', 's:arrache#3']], ja: [['troosten', 'a:trostar'], ['een knuffel geven als dat mag', 'a:kramas'], ['een volwassene halen', 'a:berattar'], ['samen iets anders doen', 'a:bygger'], ['vragen of iemand meedoet', 'a:bjuder']] };
p('K-872', 'tweegevoel', 'Hetzelfde gebeurt, maar jij voelt iets anders',
  ['Hoe voelt het kind onder de pijl zich? Omcirkel het gezicht.', 'Iemand is verdrietig of bang. Wat helpt? Omcirkel alles wat helpt.', 'Wat voel jij erbij? En je vriend? Kleur allebei een rondje.'],
  'Zien dat twee kinderen bij hetzelfde iets anders kunnen voelen.',
  {
    letop: 'Zeg nooit dat een gevoel “niet hoeft”. Zeg liever: “Jij schrikt ervan. Ik blijf bij je.”',
    lv: [
      { zo: 'Vertel wat er gebeurt en wijs het kind onder de oranje pijl aan. Kijk samen naar de mond, de ogen en de armen.', b: [kies({ n: 4, k: 3, h: 690, picMax: 104, leadW: 220, free: true, dubbel: 2, namen: false, bank: DUOS.map(([k, g, s], i) => ({ say: s + ' Hoe voelt het andere kind zich?', g: k, lead: `x:samen#${k}${i % 8}`, r: GEZ[g], x: V4.filter((q) => q !== GEZ[g]) })) })], praat: 'Hoe zou jij je voelen?' },
      { zo: 'Vertel: “Een kind in onze groep is verdrietig. Wat kun jij doen?” Het kind omcirkelt alles wat kan helpen. Vraag altijd eerst of iemand een knuffel wil.', b: [alle({ need: 3, n: 6, cols: 2, h: 690, say: 'Welke kinderen helpen?', ja: HULPBIJ.ja, nee: HULPBIJ.nee })], praat: 'Wat helpt jou als je verdrietig bent? En als je bang bent?' },
      { zo: 'Het kind vraagt een vriend of vriendin mee te doen. Lees voor. Ieder kleurt een rondje: het linker voor het kind zelf, het oranje voor de ander.', b: [eigen({ rijen: [{ lead: 'weather/thunderstorm', say: 'Het onweert.' }, { lead: 'pets/dog', say: 'Er komt een hond op je af.' }, { lead: 'insects and bugs/spider', say: 'Er zit een spin op de muur.' }, { lead: 'n:zwembad', say: 'Je gaat naar zwemles.' }, { lead: 'o:rep-toboggan', say: 'Je staat boven op een hoge glijbaan.' }, { lead: 'o:lune', say: 'Het licht gaat uit.' }].map((q) => ({ ...q, o: V4 })), n: 4, k: 4, h: 690, leadW: 120, picMax: 96, twee: true })], praat: 'Bij welke rij kleurden jullie iets anders? Kun je dan toch samen spelen?' },
    ],
  });

const RUST_JA = [['diep ademhalen', 'a:andas'], ['langzaam tellen', 'a:rakna'], ['een boek kijken', 'a:lashorna'], ['bij iemand die je lief vindt', 'a:kram'], ['een glas water drinken', 'a:vatten'], ['een rondje lopen', 'a:gaut'], ['een rustige plek zoeken', 'n:rustplek']], RUST_NEE = [['slaan', 'a:slar#*'], ['met spullen gooien', 'a:kastar#*'], ['duwen', 'a:knuffar#*'], ['de toren omgooien', 'a:river#*']].map(([w, q], i) => [w, q.replace('*', String([0, 5, 2, 4][i]))]);
const BOOSV = [4, 1, 5, 7, 2];
p('K-708', 'rustig', 'Rustig worden: wat helpt mij?',
  ['Je bent heel boos. Wat helpt? Omcirkel alles wat helpt.', 'Eerst boos, dan weer rustig: schrijf 1, 2, 3 en 4.', 'Probeer het uit. Wat helpt jou? Kleur het rondje. Teken jouw rustige plek.'],
  'Een manier kennen en oefenen om rustig te worden als je boos bent.',
  {
    letop: 'Oefen dit op een rustig moment. Een kind dat middenin een driftbui zit, kan nog niet luisteren: blijf erbij en houd het veilig.',
    lv: [
      { zo: 'Boos zijn mag. Iemand pijn doen of iets stukmaken mag niet. Het kind omcirkelt wat helpt om weer rustig te worden.', b: [alle({ need: 4, n: 8, cols: 2, h: 700, ja: RUST_JA, nee: RUST_NEE })], praat: 'Waar in je lijf voel je dat je boos bent?' },
      { zo: 'Vertel bij de plaatjes: het kind is boos, zegt “stop” tegen zichzelf, blaast langzaam uit en vertelt dan wat er was. Het kind zet de nummers erbij.', b: [orde({ cols: 2, h: 690, rijen: BOOSV.map((v) => ['boos zijn', 'stoppen', 'rustig ademen', 'vertellen wat er is'].map((w, i) => ({ w, p: `s:colere${i + 1}#${v}` }))) })], praat: 'Blaas samen vijf keer uit alsof je soep laat afkoelen. Wat merk je?' },
      { zo: 'Doe elk plaatje samen: één minuut is genoeg. Daarna kleurt het kind of het hielp. In het vak tekent het de eigen rustige plek.', b: [proef({ n: 4, h: 490, headH: 84, leadW: 190, keer: ['x:kijk'], kop: [['het helpt mij', 'w:hallermed'], ['een beetje', 'w:hallerinte'], ['het helpt mij niet', 'x:nietvoormij']], bank: RUST_JA }), teken({ h: 190 })], key: 'Voor ieder kind is dit anders. Bewaar het blad bij de rustige plek.', praat: 'Wat kunnen wij in de klas neerzetten om rustig te worden?' },
    ],
  });

const NADENK = [
  { say: 'Iemand pakt je autootje af.', lead: 's:arrache', r: ['zeggen dat je dat niet wilt', 'a:sagerstopp'], x: [['slaan', 'a:slar']] },
  { say: 'De schommel is bezet.', lead: 's:balancoire2', r: ['tellen terwijl je wacht', 'a:rakna'], x: [['duwen', 'a:knuffar']] },
  { say: 'Je toren is omgevallen.', lead: 'a:t2', r: ['opnieuw bouwen', 'a:t3'], x: [['met een blok gooien', 'a:kastar']] },
  { say: 'Je jas gaat niet aan.', lead: 's:manchecoincee', r: ['een volwassene om hulp vragen', 'o:ph-aide'], x: [['de jas weggooien', 'x:jasweg']] },
  { say: 'De taart is voor straks.', lead: 'x:nogniet#1', r: ['iets anders gaan doen', 'a:lashorna'], x: [['alvast een hap nemen', 'x:snoept']] },
  { say: 'Twee kinderen spelen met de auto. Jij wilt ook.', lead: 'a:delarbil', r: ['vragen of je mee mag doen', 'a:fraga'], x: [['de auto uit hun handen trekken', 'a:drarbil#5']] },
];
p('K-219', 'stopdenkdoe', 'Stop, denk, doe: eerst nadenken',
  ['Stop en denk na. Wat doe je dan? Omcirkel het.', 'Stop, denk, doe: schrijf 1, 2 en 3. Wat doe je dan? Omcirkel het.', 'Wat doe jij als je moet wachten? Kleur het. Teken jouw eigen idee.'],
  'Eerst stoppen en nadenken en dan pas iets doen, ook als je moet wachten.',
  {
    weten: 'Maak samen een groot stoplicht voor de klas: rood is stop, oranje is denk, groen is doe. Wijs ernaar zonder iets te zeggen.',
    lv: [
      { zo: 'Lees voor wat er gebeurt. Zeg samen: “Stop. Denk. Doe.” Wat past bij iemand die eerst heeft nagedacht?', b: [kies({ n: 4, k: 2, h: 690, picMax: 170, leadW: 180, bank: NADENK })], praat: 'Wat kan er gebeuren als je niet eerst nadenkt?' },
      { zo: 'Boven: het kind zet stop, denk en doe in de goede volgorde. Kijk naar het stoplicht in de hoek. Daaronder: wat doe je als je hebt nagedacht?', b: [orde({ cols: 3, h: 230, nr: true, rijen: [0, 3, 5, 7, 2].map((v) => ['stop', 'denk', 'doe'].map((w, i) => ({ w, p: `x:sdd#${i + 1}${v}` }))) }), kies({ n: 3, k: 2, h: 440, picMax: 130, leadW: 170, bank: NADENK })], praat: 'Wanneer lukt het jou om eerst na te denken?' },
      { zo: 'Vertel: “Je moet wachten. De limonade is bijna klaar.” Het kind kleurt wat het zelf kan doen tijdens het wachten; meer dan één mag. Daarna tekent het een eigen idee.', b: [eigen({ rijen: [{ lead: 'o:sablier', say: 'Ik wacht op mijn beurt. Ik kan …', o: [['zachtjes tellen', 'a:rakna'], ['een liedje neuriën', 'm:nynne'], ['een boek kijken', 'a:lashorna'], ['rustig ademen', 'a:andas']] }, { lead: 'su/geburtstagstorte', say: 'De taart is voor straks. Ik kan …', o: [['de tafel dekken', 's:metlatable'], ['een tekening maken', 's:du-dessin'], ['buiten spelen', 'a:leker'], ['een puzzel maken', 'n:puzzel']] }, { lead: 'n:bushalte', say: 'De bus is er nog niet. Ik kan …', o: [['samen een spelletje bedenken', 's:coupeparole'], ['om me heen kijken', 'x:kijk'], ['klappen en stampen', 'a:klappar'], ['voorlezen', 'a:saga']] }], k: 3, h: 450, leadW: 120 }), teken({ h: 222 })], key: 'Alle ideeën zijn goed zolang je er niemand mee stoort of pijn doet.', praat: 'Wat vind je lastig aan wachten?' },
    ],
  }, { slug: 'stop-think-do', name: 'Stop, Think, Do' });

const DAGK = { kring: 'de kring', buiten: 'buiten spelen', gym: 'gymmen', eten: 'eten en drinken', lezen: 'voorlezen', muziek: 'muziek maken', tekenen: 'tekenen', huis: 'naar huis' };
p('K-763', 'anders', 'Vandaag gaat het anders dan anders',
  ['Het gaat vandaag anders. Wat doen we nu? Trek een lijn.', 'Boven staat gisteren, onder staat vandaag. Omcirkel de kaart die anders is.', 'Twee kaarten zijn anders. Omcirkel ze. Teken twee kaarten voor morgen.'],
  'Weten wat je kunt doen als de dag plotseling anders loopt dan je dacht.',
  {
    weten: 'Vertel een verandering zo vroeg mogelijk, laat haar zien op het dagritme en zeg ook wat wél hetzelfde blijft.',
    lv: [
      { zo: 'Lees voor wat er vandaag anders is. Zoek samen wat we dan doen. Vraag ook: wat blijft gewoon hetzelfde?', b: [lijn({ n: 4, h: 690, paren: [{ say: 'De speelzaal is dicht, maar we willen toch bewegen. We gaan …', l: ['de speelzaal is dicht', 'a:inlast'], r: ['buiten rennen', 'a:mTunna'] }, { say: 'Het regent te hard voor het bos, maar we willen toch een plekje om in te kruipen. We gaan …', l: ['regen', 'w:regnet'], r: ['binnen een hut bouwen', 'a:kojan'] }, { say: 'De juf is ziek. Er komt …', l: ['de juf is ziek', 'x:zieke'], r: ['een andere juf in de kring', 's:histoirelue'] }, { say: 'Er is een nieuw kind in de groep. We gaan …', l: ['een nieuw kind', 's:h-ecole4'], r: ['vragen hoe het heet', 'a:hej'] }, { say: 'De verf is op, maar we willen toch een plaatje maken. We gaan …', l: ['lege verfpotten', 'x:verfop'], r: ['tekenen', 's:du-dessin'] }] })], praat: 'Wat helpt jou als iets anders gaat? Vragen, op het dagritme kijken, bij een vriend zitten?' },
      { zo: 'In elke rij staat boven de dag van gisteren en onder de dag van vandaag. Het kind vergelijkt kaart voor kaart en omcirkelt onderaan de kaart die anders is.', b: [Z.dagen({ n: 3, k: 4, h: 690, wat: DAGK })], praat: 'Wat vond je leuker: gisteren of vandaag?' },
      { zo: 'Boven staat gisteren, onder staat vandaag. Er zijn twee kaarten anders. Daarna tekent het kind links en rechts een kaart met iets wat het morgen graag wil doen.', b: [Z.dagen({ n: 2, k: 5, h: 430, wat: DAGK, anders: 2 }), teken({ n: 2, h: 240 })], praat: 'Hoe vertel je aan een nieuw kind wat we vandaag gaan doen?' },
    ],
  });

/* ================================================================ 3. dit ben ik, dit kan ik */
const LIEF = { dier: [['een hond', 'pets/dog'], ['een kat', 'pets/cat'], ['een konijn', 'farm animals/rabbit'], ['een paard', 'farm animals/horse'], ['een goudvis', 'pets/goldfish'], ['een schildpad', 'pets/tortoise']], eten: [['pannenkoeken', 'o:pannkakor'], ['soep', 'o:soupe'], ['rijst', 'At the Supermarket/rice'], ['pasta', 'At the Supermarket/pasta'], ['fruit', 'o:frukt'], ['friet', 'At the Supermarket/french_fries']], spel: [['voetballen', 'a:fotboll'], ['bouwen', 'a:bygga'], ['tekenen', 's:du-dessin'], ['fietsen', 'a:cyklar'], ['dansen', 'a:dansar'], ['met poppen spelen', 'a:docka']], plek: [['het strand', 's:plage'], ['het bos', 'a:skogen'], ['de speeltuin', 'a:parken'], ['de bibliotheek', 's:salle-biblio'], ['het zwembad', 'n:zwembad'], ['mijn bed', 'around the house/bed']] };
const LIEFRIJ = [{ lead: 'o:ico-coeurvite', say: 'Welk dier vind jij het leukst?', o: LIEF.dier }, { lead: 'o:couvert', say: 'Wat eet jij graag?', o: LIEF.eten }, { lead: 'toys/ball', say: 'Wat doe jij graag?', o: LIEF.spel }, { lead: 'o:rep-arbre', say: 'Waar ben jij graag?', o: LIEF.plek }];
p('K-750', 'ditbenik', 'Dit ben ik: wat ik leuk vind',
  ['Teken jezelf. Kleur wat jij leuk vindt.', 'Wat vind jij leuk? Kleur het rondje of teken het erbij.', 'Teken jezelf en iemand die bij jou hoort. Zet je naam erbij.'],
  'Over jezelf vertellen: hoe je eruitziet, wat je leuk vindt en bij wie je hoort.',
  {
    lv: [
      { zo: 'Geef het kind een spiegel. Kijk samen: welke kleur hebben je ogen, hoe is je haar? Daarna tekent het zichzelf en kleurt het in elke rij wat het leuk vindt.', b: [teken({ h: 370 }), eigen({ rijen: LIEFRIJ.slice(0, 2), k: 4, h: 310 })], key: 'Alles is goed. Schrijf op de achterkant wat het kind erover vertelt.', praat: 'Wat weet nog niemand over jou?' },
      { zo: 'Lees de vraag voor. Het kind kleurt een rondje. Staat het er niet bij, dan tekent het in het lege vak iets anders.', b: [eigen({ rijen: LIEFRIJ, k: 3, h: 690, leeg: true, leadW: 104 })], key: 'Alles is goed. Vraag door: “Waarom vind je dat leuk?”', praat: 'Wie in de groep houdt van hetzelfde als jij?' },
      { zo: 'Het kind schrijft of stempelt de eigen naam op de lijn. Links tekent het zichzelf, rechts iemand die belangrijk is: thuis, in de familie of een vriend. Vraag daarna bij welke plek dat hoort.', b: [Z.naam({ h: 96, p: 'o:ico-moi' }), teken({ n: 2, h: 380 }), eigen({ rijen: LIEFRIJ.slice(3), k: 4, h: 180 })], key: 'Alles is goed. Laat het kind vertellen wie er op de tekening staat.', praat: 'Wat doe je graag samen met deze persoon?' },
    ],
  });

const PAARS = [['cheveuxp', 1, 'het haar', 'Kijk naar het haar.'], ['cheveuxd', 0, 'het haar', 'Kijk naar het haar.'], ['tshirtp', 1, 'het shirt', 'Kijk naar het shirt.'], ['tshirtd', 0, 'het shirt', 'Kijk naar het shirt.'], ['schoenp', 1, 'de schoenen', 'Kijk naar hun schoenen.'], ['schoend', 0, 'de schoenen', 'Kijk naar hun schoenen.'], ['longd', 0, 'kort en lang haar', 'Kijk hoe lang hun haar is.'], ['mainsp', 1, 'hun armen', 'Kijk naar hun armen.']];
p('K-887', 'netalsik', 'Net als ik, of juist anders?',
  ['Hetzelfde of anders? Kleur het goede teken.', 'Vraag het aan een vriend. Kleur allebei wat jullie kiezen.', 'Wat is bij jullie hetzelfde? Wat is anders? Teken het.'],
  'Ontdekken wat bij jou en een ander kind hetzelfde is en wat anders is.',
  {
    letop: 'Vergelijk nooit huidskleur, gewicht of wat iemand niet kan. Laat kinderen zelf kiezen wat ze over zichzelf willen vertellen.',
    lv: [
      { zo: 'Lees voor waar het kind op moet letten. Is dát bij de twee kinderen hetzelfde, dan kleurt het de twee groene rondjes. Is het anders, dan groen en oranje.', b: [oordeel({ n: 4, h: 690, tekens: [['hetzelfde', (px) => pic('o:ico-pareil2', px, px, K.again)], ['anders', (px) => pic('o:ico-diff', px, px, K.again)]], bank: PAARS.map(([q, ok, key, say]) => ({ ok: !!ok, p: /schoen/.test(q) ? 'x:schoenpaar#' + q : 's:paire-' + q, say, key })) })], praat: 'Wat is bij jou en je buurman of buurvrouw in de kring hetzelfde?' },
      { zo: 'Het kind werkt met een ander kind. Het kleurt zelf het linker rondje, de ander kleurt het oranje rondje. Kijk daarna: waar staan twee gekleurde rondjes bij elkaar?', b: [eigen({ rijen: [{ lead: 'o:couvert', say: 'Wat lust jij het liefst?', o: LIEF.eten }, { lead: 'toys/ball', say: 'Wat doe je het liefst?', o: LIEF.spel }, { lead: 'o:ico-coeurvite', say: 'Welk dier vind je het mooist?', o: LIEF.dier }, { lead: 'weather/sunny', say: 'Welk weer vind je fijn?', o: [['zon', 'weather/sunny'], ['sneeuw', 'winter/snowman'], ['regen', 'weather/rainy'], ['wind', 'n:wind'], ['mist en wolken', 'weather/cloudy'], ['een regenboog', 'weather/rainbow']].slice(1) }], k: 4, h: 690, twee: true, leadW: 104 })], key: 'Alles is goed. Het gaat om het gesprek: waar kiezen jullie hetzelfde, waar niet?', praat: 'Is het erg als je iets anders kiest dan je vriend?' },
      { zo: 'Twee kinderen gaan tegenover elkaar zitten en kijken goed naar elkaar. In het linker vak tekenen ze samen iets wat bij hen hetzelfde is, in het rechter vak iets wat anders is.', b: [teken({ n: 2, h: 420, bij: ['o:ico-pareil2', 'o:ico-diff'] }), eigen({ rijen: [{ lead: 'o:ico-pense', say: 'Wat kunnen jullie goed samen doen?', o: LIEF.spel }], k: 4, h: 250, twee: true, leadW: 104 })], key: 'Alles is goed. Help met een vraag als ze niets vinden: “Hebben jullie allebei een broer of zus? Houden jullie van dansen?”', praat: 'Wat zou er gebeuren als iedereen precies hetzelfde was?' },
    ],
  });

const KUNDE = [['zelf mijn jas aantrekken', 'a:kladerpa'], ['met een schaar knippen', 's:act-coupe'], ['fietsen', 'a:cyklar'], ['mijn tanden poetsen', 'a:borsta'], ['drinken inschenken', 'a:haller'], ['opruimen', 's:range-caisse'], ['touwtjespringen', 'a:mRep'], ['zwemmen', 'm:svommehall'], ['de tafel dekken', 's:metlatable'], ['een toren bouwen', 'a:bygga'], ['over een balk lopen', 'w:balansera'], ['een bal vangen', 'w:fanga']];
p('K-705', 'kanikal', 'Dat kan ik al! En dat leer ik nog',
  ['Kun je dat al? Kleur het goede rondje.', 'Kan ik al, met hulp, of leer ik nog? Kleur het rondje.', 'Wat kan ik nu dat ik vorig jaar nog niet kon? Teken het.'],
  'Trots vertellen wat je al kunt en noemen wat je nog wilt leren.',
  {
    letop: 'Dit is geen toets. Ieder kind leert in zijn eigen tempo. Vergelijk een kind alleen met zichzelf: “Weet je nog hoe het vorige maand ging?”',
    lv: [
      { zo: 'Bespreek elk plaatje. Onder het blije gezicht: dat kan ik al. Onder het plantje: dat groeit nog, dat leer ik.', b: [proef({ n: 4, h: 690, headH: 104, leadW: 220, keer: ['x:kijk'], kop: [['dat kan ik al', 'w:hallermed'], ['dat leer ik nog', 'o:planta']], bank: KUNDE })], praat: 'Wie heeft jou dat geleerd?' },
      { zo: 'Er zijn drie rondjes: het blije gezicht is “dat kan ik al”, het plaatje met de volwassene is “met hulp” en het plantje is “dat leer ik nog”.', b: [proef({ n: 5, h: 690, headH: 96, leadW: 190, keer: ['x:kijk'], kop: [['dat kan ik al', 'w:hallermed'], ['met hulp', 'o:ico-avec'], ['dat leer ik nog', 'o:planta']], bank: KUNDE })], praat: 'Wat wil je deze maand leren? Wie kan je helpen?' },
      { zo: 'Vraag thuis of kijk oude foto’s: wat kon het kind vorig jaar nog niet? Links tekent het zichzelf toen, rechts nu. Onderaan kiest het wat het nog wil leren.', b: [teken({ n: 2, h: 440 }), eigen({ rijen: [{ lead: 'o:planta', say: 'Wat wil je nog leren?', o: KUNDE }], k: 4, h: 230 })], key: 'Links: vorig jaar. Rechts: nu. Alles is goed.', praat: 'Hoe voelt het als iets voor het eerst lukt?' },
    ],
  });

const KL = { onderbroek: 'een onderbroek', broek: 'een broek', sokken: 'sokken', schoenen: 'schoenen', tshirt: 'een T-shirt', trui: 'een trui', winterjas: 'een winterjas', wanten: 'wanten', rugzak: 'een rugzak', regenlaarzen: 'laarzen' };
const VAN = (l) => l.map((k) => ({ w: KL[k], p: D[k][1] }));
p('K-991', 'aankleden', 'Aankleden: wat doe je eerst aan?',
  ['Wat doe je het eerst aan? Omcirkel het.', 'Wat gaat er eerst aan en wat daarna? Schrijf de nummers.', 'Buiten ligt sneeuw. Wat is dit kind vergeten? Omcirkel het. Teken jezelf.'],
  'De kleren in een handige volgorde aandoen en zelf aan alles denken.',
  {
    weten: 'Leg de kleren in de goede volgorde op een rij op de grond, van links naar rechts. Dan kan een kind het zelf.',
    lv: [
      { zo: 'Vraag: wat zit eronder en wat zit eroverheen? Het kind omcirkelt wat het eerst aangaat. Speel het na met echte kleren.',
        b: [kies({ n: 4, k: 2, h: 690, picMax: 150, free: true, bank: [['sokken', 'schoenen'], ['onderbroek', 'broek'], ['tshirt', 'trui'], ['trui', 'winterjas'], ['sokken', 'regenlaarzen'], ['winterjas', 'rugzak'], ['broek', 'schoenen'], ['winterjas', 'wanten']].map(([r, x], i) => { const [a, b] = i % 2 ? [x, r] : [r, x]; return { say: `${K.cap(KL[a])} en ${KL[b]}: wat doe je het eerst?`, g: r + x, r, x: [x] }; }) })], praat: 'Wat doe jij ’s ochtends het eerst: aankleden of eten?' },
      { zo: 'Er staan twee rijen. Het kind schrijft 1 bij wat het eerst aangaat, dan 2 en 3.',
        b: [orde({ cols: 3, h: 330, nr: true, vol: true, rijen: [['onderbroek', 'broek', 'schoenen'], ['tshirt', 'trui', 'winterjas'], ['trui', 'winterjas', 'rugzak'], ['onderbroek', 'broek', 'regenlaarzen'], ['tshirt', 'winterjas', 'rugzak']].map(VAN) }), orde({ cols: 3, h: 330, nr: true, vol: true, rijen: [['trui', 'winterjas', 'wanten'], ['onderbroek', 'broek', 'regenlaarzen'], ['onderbroek', 'broek', 'schoenen'], ['tshirt', 'trui', 'winterjas'], ['onderbroek', 'broek', 'schoenen']].map(VAN) })], praat: 'Wat gebeurt er als je de schoenen eerst aandoet en dan de broek?' },
      { zo: 'Het sneeuwt en het kind heeft het koud. Kijk van boven naar beneden: wat ontbreekt er? Onderaan tekent het kind zichzelf, aangekleed voor het weer van vandaag.',
        b: [kies({ n: 3, k: 3, h: 480, picMax: 118, leadW: 200, free: true, bank: [['muts', 1], ['wanten', 0], ['jas', 2], ['muts', 4], ['wanten', 5], ['jas', 7]].map(([k, v]) => ({ say: 'Wat is dit kind vergeten?', lead: `x:vergeten#${k}${v}`, g: k, r: k === 'jas' ? 'winterjas' : k, x: ['muts', 'wanten', 'winterjas'].filter((q) => q !== (k === 'jas' ? 'winterjas' : k)) })) }), teken({ h: 200 })], praat: 'Wat trek jij aan als het regent? En als het heel warm is?' },
    ],
  });

const VOLHOUD = [['a:t1', 'a:t2', 'a:t3', 'a:t4', ['bouwen', 'de toren valt om', 'een idee krijgen', 'een nieuwe toren']], ['a:l1', 'a:l2', 'a:l3', 'a:l4', ['over de balk lopen', 'eraf vallen', 'hulp krijgen', 'het lukt']]];
const PROBEER = [{ ok: true, p: 'a:t3#*', say: 'De toren viel om. Dit kind denkt na: hoe kan het anders?' }, { ok: true, p: 'a:l3#*', say: 'Lopen over de balk lukt nog niet. Een ander helpt mee.' }, { ok: true, p: 's:sol-adulte#*', say: 'Dit kind vraagt een volwassene om hulp.' }, { ok: true, p: 's:du-dessin#*', say: 'Dit kind tekent rustig verder.' }, { ok: true, p: 'a:mRep#*', say: 'Touwtjespringen is moeilijk. Dit kind oefent elke dag.' }, { ok: false, p: 'a:kastar#*', say: 'De puzzel lukt niet. Dit kind gooit met een stukje.', key: 'gooien helpt niet' }, { ok: false, p: 'x:scheurt#*', say: 'De tekening is niet mooi genoeg. Dit kind maakt hem stuk.', key: 'stukmaken helpt niet' }, { ok: false, p: 'a:river#*', say: 'Het bouwwerk lukt niet. Dit kind gooit de toren van een ander om.', key: 'dan heb je er allebei niets aan' }];
p('K-870', 'volhouden', 'Nog een keer proberen: het lukt nóg niet',
  ['Helpt dit als iets niet lukt? Kleur een duim.', 'Van proberen naar gelukt: schrijf 1, 2, 3 en 4. Teken wat jij nog leert.', 'Wat zeg je tegen jezelf als iets niet lukt? Kleur een duim. Teken wat jij oefent.'],
  'Volhouden als iets niet meteen lukt en bedenken wat je anders kunt doen.',
  {
    lv: [
      { zo: 'Lees voor wat er gebeurt. Vraag: helpt het als je dit doet? Het kind kleurt een duim.', b: [oordeel({ n: 4, h: 690, bank: PROBEER })], praat: 'Wat lukte jou eerst niet en nu wel?' },
      { zo: 'Er staan twee verhalen, elk op een eigen rij. Het kind zet in elke rij de nummers 1 tot en met 4 bij de plaatjes.', b: [orde({ cols: 4, h: 220, nr: true, rijen: [3, 5, 0, 7, 2].map((v) => VOLHOUD[0].slice(0, 4).map((q, i) => ({ w: VOLHOUD[0][4][i], p: `${q}#${v}` }))) }), orde({ cols: 4, h: 220, nr: true, rijen: [1, 0, 6, 4, 5].map((v) => VOLHOUD[1].slice(0, 4).map((q, i) => ({ w: VOLHOUD[1][4][i], p: `${q}#${v}` }))) }), teken({ h: 220 })], key: 'In het vak: iets wat het kind nog aan het leren is.', praat: 'Wat deed het kind anders toen het de tweede keer probeerde?' },
      { zo: 'Lees de zin voor. Helpt het als je dit tegen jezelf zegt? Onderaan tekent het kind iets wat het nog aan het oefenen is.', b: [klopt({ n: 5, h: 480, bank: [{ t: 'Het lukt nóg niet. Ik probeer het nog een keer.', ok: true }, { t: 'Ik vraag of iemand het wil voordoen.', ok: true }, { t: 'Van een fout kan ik leren.', ok: true }, { t: 'Ik neem even pauze en ga daarna verder.', ok: true }, { t: 'Ik doe het in kleine stapjes.', ok: true }, { t: 'Ik kan dit nooit leren.', ok: false }, { t: 'Iedereen kan dit, alleen ik niet.', ok: false }, { t: 'Als het moeilijk is, stop ik er voor altijd mee.', ok: false }, { t: 'Ik doe het niet meer, want het moet in één keer goed.', ok: false }] }), teken({ h: 196 })], praat: 'Wat zeg jij tegen een vriend bij wie iets niet lukt?' },
    ],
  });

const WEG = { tel: ['tellen', 'x:weet#tel'], proef: ['uitproberen', 'x:weet#proef'], boek: ['opzoeken in een boek', 'x:weet#boek'], vraag: ['aan iemand vragen', 'x:weet#vraag'] };
const vr = (k, i) => { const q = { tel: [['Hoeveel stoelen staan er in de kring?', 'classroom/chair'], ['Hoeveel fietsen staan er in het rek?', 'vehicles/bicycle'], ['Hoeveel jassen hangen er aan de kapstok?', 'o:manteaupat']], proef: [['Blijft deze kurk drijven?', 'o:bouchon'], ['Trekt de magneet deze paperclip aan?', 'su/bueroklammer'], ['Past dit blok door het gat?', 'o:cubebois']], boek: [['Wat eet een ijsbeer?', 'winter/polar_bear'], ['Hoe zag een dinosaurus eruit?', 'toys/dinosaur'], ['Hoe groot wordt een walvis?', 'animals/whale']], vraag: [['Wat vindt je vriend het lekkerst?', 'o:couvert'], ['Waar speelde oma vroeger mee?', 'n:hoepel'], ['Hoe heet het nieuwe kind?', 's:h-ecole4']] }[k][i]; return { t: [q[0], q[1]], say: q[0], key: WEG[k][0] }; };
p('K-890', 'ontdekt', 'Hoe kom je dat te weten?',
  ['Uitproberen of opzoeken? Kleur het goede rondje.', 'Tellen, uitproberen of opzoeken? Kleur het rondje.', 'Zo zoeken we iets uit: schrijf 1 tot en met 4. Teken jouw vraag en wat je ontdekt.'],
  'Bedenken hoe je iets te weten komt: tellen, uitproberen, opzoeken of vragen.',
  {
    weten: 'Bewaar vragen van kinderen op een groot vel. Kies er elke week één die u samen echt uitzoekt.',
    lv: [
      { zo: 'Lees de vraag voor. Kun je het zelf uitproberen, of zoek je het op in een boek of met een volwassene op internet?', b: [tabel({ n: 5, h: 690, headH: 124, colPx: 90, leadW: 170, kop: [['proef', 'uitproberen', 'x:weet#proef'], ['boek', 'opzoeken', 'x:weet#boek']], bak: [[0, 1, 2].map((i) => vr('proef', i)).concat([{ t: ['Rolt een ei rechtdoor?', 'At the Supermarket/egg'], say: 'Rolt een gekookt ei rechtdoor?', key: 'uitproberen' }]), [0, 1, 2].map((i) => vr('boek', i)).concat([{ t: ['Waar woont een kangoeroe?', 'zoo animals/kangaroo'], say: 'In welk land leven kangoeroes in het wild?', key: 'opzoeken' }])] })], praat: 'Welke vraag heb jij?' },
      { zo: 'Lees de vraag voor. Eerst bedenkt het kind zelf wat het zou doen. Daarna kleurt het een rondje.', b: [tabel({ n: 6, h: 690, headH: 124, colPx: 86, leadW: 150, kop: [['tel', 'tellen', 'x:weet#tel'], ['proef', 'uitproberen', 'x:weet#proef'], ['boek', 'opzoeken', 'x:weet#boek']], bak: ['tel', 'proef', 'boek'].map((k) => [0, 1, 2].map((i) => vr(k, i))) })], praat: 'Welke van deze vragen gaan we vandaag echt uitzoeken?' },
      { zo: 'Vertel het verhaal bij de plaatjes: eerst een vraag, dan uitproberen, dan goed kijken, dan vertellen. Het kind schrijft de nummers. Onderaan tekent het links de eigen vraag en rechts wat het heeft ontdekt.', b: [orde({ cols: 4, h: 230, nr: false, rijen: [0, 1, 3, 5, 7].map((v) => ['een vraag', 'uitproberen', 'goed kijken', 'vertellen'].map((w, i) => ({ w, p: `x:zoekuit#${i + 1}${v}` }))) }), teken({ n: 2, h: 440, bij: ['o:ico-pense', 'x:kijk'] })], praat: 'Wat verraste jou?' },
    ],
  });

const ANDERS = [{ lead: 'x:boterham', say: 'Hoe eet jij je boterham?', o: [['dubbelgeklapt', 'x:eet#dubbel'], ['in stukjes', 'x:eet#stukjes'], ['met mes en vork', 'x:eet#vork'], ['met hagelslag', 'x:eet#hagelslag']] }, { lead: 'n:school', say: 'Hoe kom jij naar school?', o: [['lopend', 'n:lopen'], ['op de fiets', 'a:cyklar'], ['achterop', 'n:achterop'], ['met de auto', 's:eq-rehausseur'], ['met de bus', 'n:halte']] }, { lead: 'around the house/bed', say: 'Wat doe jij als je moe bent?', o: [['op de bank zitten', 'a:saga'], ['naar bed gaan', 'a:sover'], ['met een boek zitten', 'a:lashorna'], ['bij iemand op schoot', 'a:kram']] }, { lead: 'o:bj-main', say: 'Hoe zeg jij dag?', o: [['zwaaien', 'm:hilse'], ['een high five', 'a:high'], ['een knuffel', 'a:kramas'], ['een boks', 'a:knyt']] }, { lead: 'o:ps-cour', say: 'Wat doe jij op het plein?', o: [['voetballen', 'a:fotboll'], ['schommelen', 's:balancoire'], ['rustig zitten', 's:j-gouter'], ['in de zandbak', 'a:sandlada'], ['dansen', 'a:dansar']] }];
p('K-103', 'iederanders', 'Iedereen doet het anders. Hoe doe jij het?',
  ['Hoe doe jij het? Kleur het rondje.', 'Hoe doe jij het? En je vriend? Kleur allebei een rondje.', 'Is dat aardig gezegd? Kleur een duim. Teken jezelf.'],
  'Merken dat mensen dingen op hun eigen manier doen en dat dat goed is.',
  {
    letop: 'Er bestaan geen jongensdingen en meisjesdingen. Zeg dat ook als een kind erover begint: “Iedereen kiest zelf.”',
    lv: [
      { zo: 'Lees de vraag voor. Het kind kleurt het rondje onder wat het zelf doet. Doet het iets anders, dan vertelt het dat.', b: [eigen({ rijen: ANDERS, n: 3, k: 3, h: 690, leadW: 130, picMax: 150 })], praat: 'Wie doet het net zo als jij?' },
      { zo: 'Het kind werkt met een ander kind. Zelf kleurt het links, de ander kleurt het oranje rondje.', b: [eigen({ rijen: ANDERS, n: 4, k: 3, h: 690, leadW: 110, twee: true })], praat: 'Wat wil je eens doen zoals je vriend het doet?' },
      { zo: 'Lees voor wat het kind zegt. Kan iedereen hier blij mee zijn? Onderaan tekent het kind iets wat het op zijn eigen manier doet.', b: [klopt({ n: 5, h: 480, bank: [{ t: 'Jij houdt van dansen en ik van bouwen. Dat kan allebei.', ok: true }, { t: 'Ik eet met mijn handen, jij met stokjes. Het smaakt allebei.', ok: true }, { t: 'Ik wil liever zwaaien dan knuffelen. Dat mag.', ok: true }, { t: 'Je mag roze mooi vinden, wie je ook bent.', ok: true }, { t: 'Vertel eens, hoe doen jullie dat thuis?', ok: true }, { t: 'Je doet het anders dan ik, dus je doet het fout.', ok: false }, { t: 'Je mag alleen meespelen als je hetzelfde shirt hebt.', ok: false }, { t: 'Wat raar dat jij dat eet. Bah!', ok: false }, { t: 'Voetballen is alleen voor jongens.', ok: false }] }), teken({ h: 196 })], praat: 'Wat doen jullie thuis op een eigen manier?' },
    ],
  });

const COMPL = [
  { v: 'Een kind heeft een ander overeind geholpen na een val.', lead: 'a:hjalpupp', r: 'Wat lief dat je meteen ging helpen!', x: ['Ik ben ook weleens hard gevallen.', 'Zullen we straks buiten gaan spelen?', 'Jij hebt vandaag een blauwe broek aan.'] },
  { v: 'Een kind heeft lang aan een toren gebouwd.', lead: 'a:t4', r: 'Je bleef het proberen. Knap!', x: ['Ik wil nu met die blokken spelen.', 'Blokken horen in de blauwe bak.', 'De mijne is veel hoger dan die van jou.'] },
  { v: 'Een kind heeft de stiften met een ander gedeeld.', lead: 'a:delar', r: 'Fijn dat je met iedereen deelt.', x: ['Waar is het rode stiftje gebleven?', 'Stiften kun je in de winkel kopen.', 'Nu wil ik alle stiften hebben.'] },
  { v: 'Een kind heeft een ander kind getroost.', lead: 'a:trostar', r: 'Door jou voelde zij zich weer beter.', x: ['Zij moet ook altijd huilen.', 'Ik heb gisteren niet gehuild.', 'Het is bijna tijd om te eten.'] },
  { v: 'Een kind heeft de tafel gedekt.', lead: 's:metlatable', r: 'Dank je, je hebt aan alles gedacht!', x: ['Je bent een bekertje vergeten, hoor.', 'Wat eten we eigenlijk vanavond?', 'Wij hebben thuis een grotere tafel.'] },
  { v: 'Een kind heeft een lied gezongen voor de groep.', lead: 'a:sjunger', r: 'Wat zong je mooi!', x: ['Ik kende dat lied al lang.', 'Liedjes duren soms best lang.', 'Nu ben ik aan de beurt.'] },
];
p('K-081', 'compliment', 'Een compliment geven en krijgen',
  ['Is dit een compliment? Kleur een duim. Teken de medaille.', 'Welk compliment past erbij? Omcirkel nummer 1, 2 of 3.', 'Wat kan je vriend goed? Teken het in de medaille. Teken ook iemand thuis.'],
  'Tegen iemand zeggen wat hij of zij goed doet, en een compliment aannemen.',
  {
    weten: 'Een goed compliment gaat over wat iemand doet of probeert, niet over kleren of uiterlijk. Oefen ook het antwoord: “Dank je wel!”',
    lv: [
      { zo: 'Lees de zin voor. Word je er blij van en gaat het over iets wat je goed deed, dan is het een compliment. In de medaille tekent het kind iets wat een ander goed kan.', b: [klopt({ n: 4, h: 400, bank: [{ t: 'Wat heb jij goed opgeruimd!', ok: true }, { t: 'Je hebt mij fijn geholpen.', ok: true }, { t: 'Je bleef oefenen. Knap hoor!', ok: true }, { t: 'Wat kun jij goed luisteren.', ok: true }, { t: 'Leuk dat je mij liet meedoen.', ok: true }, { t: 'Ik wil ook!', ok: false }, { t: 'Schiet eens op.', ok: false }, { t: 'Dat kan ik veel beter dan jij.', ok: false }, { t: 'Geef hier, ik doe het wel.', ok: false }] }), Z.medaille({ h: 276 })], praat: 'Welk compliment kreeg jij weleens?' },
      { zo: 'Vertel wat het kind op het plaatje deed. Lees daarna de drie zinnen voor. Welke zin is een compliment?', b: [hoor({ n: 4, h: 690, leadW: 190, bank: COMPL })], praat: 'Zeg het compliment tegen elkaar en antwoord: “Dank je wel!”' },
      { zo: 'Trek namen, zodat ieder kind een medaille krijgt. Het kind kleurt een rondje bij wat de ander goed kan, of bedenkt iets anders, en tekent dat in de medaille. Bij het geven zegt het wat het heeft gezien.', b: [Z.medaille({ h: 440, k: 4, o: [['helpen', 'a:hjalpupp'], ['bouwen', 'a:t4'], ['zingen', 'a:sjunger'], ['troosten', 'a:trostar'], ['hard rennen', 'w:springa'], ['tekenen', 's:du-dessin'], ['luisteren', 's:histoirelue'], ['delen', 'a:delar']] }), teken({ h: 236 })], key: 'In het onderste vak tekent het kind iemand thuis die ook een compliment verdient.', praat: 'Hoe keek de ander toen je de medaille gaf?' },
    ],
  });

const HULPM = [{ say: 'Dit kind zit in een rolstoel. Bij de deur is een trapje.', l: ['een rolstoel bij een stoep', 's:af-marche'], r: ['een helling', 'o:af-rampe'] }, { say: 'Dit kind hoort niet goed.', l: ['iets niet goed horen', 's:af-entend'], r: ['een gehoorapparaat', 'o:af-appareil'] }, { say: 'Dit kind heeft last van lawaai.', l: ['last hebben van lawaai', 's:af-bruit'], r: ['een koptelefoon', 'o:af-casque'] }, { say: 'Dit kind ziet alles wazig.', l: ['wazig zien', 's:af-voit'], r: ['een bril', 'o:lunettes'] }, { say: 'Dit kind praat niet met woorden, maar wijst aan.', l: ['wijzen in plaats van praten', 's:af-parle'], r: ['kaarten met plaatjes', 'x:praatkaart'] }];
p('K-852', 'eigenmanier', 'Iedereen leert op een eigen manier',
  ['Wat helpt dit kind? Trek een lijn.', 'Is dit aardig? Kleur een duim omhoog of omlaag.', 'Er zijn veel manieren. Omcirkel alle manieren die kunnen. Teken wat jou helpt.'],
  'Weten dat iedereen op een eigen manier leert en aardig zijn voor elkaar.',
  {
    letop: 'Praat over wat iemand helpt, niet over wat iemand “mankeert”. Zit er een kind in de groep met een hulpmiddel, vraag dan eerst aan dat kind en de ouders of het erover wil vertellen.',
    lv: [
      { zo: 'Lees voor en kijk samen wat het kind helpt om mee te doen.', b: [lijn({ n: 4, h: 690, picMax: 140, paren: HULPM })], praat: 'Wat helpt jou bij het leren?' },
      { zo: 'Lees voor wat een kind doet of zegt. Is dat aardig voor de ander?', b: [klopt({ n: 6, h: 690, bank: [{ t: 'Ik vraag: zal ik je helpen, of wil je het zelf doen?', ok: true }, { t: 'Ik wacht rustig, want jij hebt wat meer tijd nodig.', ok: true }, { t: 'We maken het spel zo dat jij ook mee kunt doen.', ok: true }, { t: 'Ik praat duidelijk en kijk je aan, zodat je me kunt verstaan.', ok: true }, { t: 'Ik vraag waar je koptelefoon voor is.', ok: true }, { t: 'Ik duw je rolstoel zonder iets te vragen.', ok: false }, { t: 'Ik doe na hoe jij praat, om te lachen.', ok: false }, { t: 'Ik zeg: jij kunt niet meedoen, want jij bent te langzaam.', ok: false }, { t: 'Ik pak je bril af om hem zelf op te zetten.', ok: false }, { t: 'Ik praat tegen je alsof je een baby bent.', ok: false }] })], praat: 'Hoe vraag je iemand of hij hulp wil?' },
      { zo: 'Lees de vraag voor. Er is meer dan één goede manier. Omcirkel ze allemaal.', b: [alle({ need: 3, n: 5, cols: 5, h: 200, picMax: 104, say: 'Hoe kun je een verhaal leren kennen?', ja: [['ernaar luisteren', 'w:ljudbok'], ['de plaatjes bekijken', 'classroom/book'], ['iemand leest voor', 'a:saga'], ['met je vingers voelen', 'x:braille']], nee: [['een bezem', 'around the house/broom'], ['een pan', 'kitchen tools/saucepan'], ['een bal', 'toys/ball'], ['een paraplu', 'accessories/umbrella']] }), alle({ need: 3, n: 5, cols: 5, h: 200, picMax: 104, say: 'Hoe kun je iets aan een ander vertellen?', ja: [['met je stem', 's:hej'], ['met gebaren', 'o:af-signes'], ['met een plaatjeskaart', 'x:praatkaart'], ['met een tekening', 'o:ac-peinture']], nee: [['schoenen', 'x:schoenen'], ['een banaan', 'fruits/banana'], ['een spons', 'kitchen tools/sponge'], ['een stoel', 'classroom/chair']] }), teken({ h: 250 })], key: 'In het vak tekent het kind wat hem of haar helpt bij het leren.', praat: 'Hoe leer jij het liefst iets nieuws: kijken, luisteren of zelf doen?' },
    ],
  });

module.exports = LIST;

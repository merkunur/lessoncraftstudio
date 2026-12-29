/**
 * _da-world-k-byen.js: the Danish pages of the børnehaveklasse for the town, jobs and the shop: work where we live, a map of the neighbourhood, in town or
 * in the country, we play bakers (Danish coins), when I grow up (a type of its own).
 */
'use strict';
const K = require('./_da-world-k-kit.js'), Z = require('./_da-world-k-blok.js');
const { SV, kies, tabel, lijn, orde, eigen, teken, wissel, add } = K;
add(require('../../../data/sach/da-world-k.js').D);
const LIST = [];
const p = (id, mode, title, lv, full, short, spec, nieuw) => LIST.push({ id, mode, title, lv, doel: short, full, short, spec: { doel: full, ...spec }, ...(nieuw ? { nieuw } : {}) });

/* ================================================================ G2-687 */
const JOB = {
  bus: ['buschaufføren', 'g:job#bus'], syge: ['sygeplejersken', 'su/sygeplejerske'], land: ['landmanden', 'occupations/farmer'], toem: ['tømreren', 'g:job#toemrer'], bibl: ['bibliotekaren', 'occupations/librarian'], havn: ['havnearbejderen', 'g:job#havn'], paed: ['pædagogen', 'g:job#paedagog'], butik: ['butiksassistenten', 'occupations/cashier'], skrald: ['skraldemanden', 'occupations/sanitation_worker'], sosu: ['sosu-assistenten', 'g:job#sosu'], brand: ['brandmanden', 'occupations/firefighter'], post: ['pakkebuddet', 'occupations/mail_carrier'],
}, J = Object.keys(JOB);
const TOOL = [['syge', ['termometeret', 'hospital/thermometer']], ['land', ['traktoren', 'vehicles/tractor']], ['toem', ['hammeren', 'tools/hammer']], ['bibl', ['bøgerne', 'x:bokstabel']], ['bus', ['busstoppestedet', 'su/da-busstoppested']], ['paed', ['klodserne', 'toys/blocks']], ['skrald', ['skraldespanden', 'around the house/trash_can']], ['brand', ['brandbilen', 'su/brannbil']], ['post', ['varebilen', 'vehicles/van']]];
const HV = [['bus', 'Jeg åbner dørene ved hvert stoppested.'], ['syge', 'Jeg passer på dem, der er syge.'], ['land', 'Jeg dyrker korn og passer dyr.'], ['toem', 'Jeg bygger huse af træ.'], ['bibl', 'Hos mig kan man låne historier.'], ['havn', 'Jeg hjælper med at losse skibene.'], ['paed', 'Jeg leger med børn og trøster dem.'], ['butik', 'Hos mig betaler man for sine varer.'], ['skrald', 'Jeg henter det, som folk har smidt ud.'], ['sosu', 'Jeg hjælper gamle mennesker i hverdagen.'], ['brand', 'Jeg rykker ud, når et hus brænder.'], ['post', 'Jeg ringer på døren og afleverer pakker.']];
const HX = { syge: ['sosu', 'paed'], sosu: ['syge', 'paed', 'butik'], paed: ['sosu', 'syge', 'bibl'], bibl: ['paed', 'butik'], butik: ['bibl', 'post'], post: ['butik', 'havn', 'bus'], havn: ['post', 'bus'], bus: ['post', 'havn'], toem: ['skrald', 'havn'], skrald: ['toem'], land: [], brand: [] };
const UDEN = [['skrald', 'Hvad sker der, hvis han ikke kommer? Så bliver affaldet liggende.'], ['bus', 'Hvad sker der, hvis hun bliver væk? Så venter folk ved stoppestedet.'], ['land', 'Hvad sker der, hvis han holder op? Så mangler der korn til brød.'], ['post', 'Hvad sker der, hvis han bliver væk? Så kommer pakken ikke frem.'], ['toem', 'Hvad sker der, hvis hun ikke kommer? Så bliver taget på huset ikke færdigt.'], ['brand', 'Hvad sker der, hvis han ikke rykker ud? Så bliver ilden ved med at brænde.'], ['bibl', 'Hvad sker der, hvis han bliver hjemme? Så kan ingen få hjælp til at finde en bog.'], ['havn', 'Hvad sker der, hvis han bliver væk? Så ligger skibet og venter med alle varerne.'], ['paed', 'Hvad sker der, hvis han bliver væk? Så er der ingen til at trøste børnene.']];
p('G2-687', 'arbejde', 'Arbejde, hvor vi bor',
  ['Hvad bruger de på arbejdet? Tegn en streg fra hver person til den rigtige ting.', 'Lyt til gåden. Hvem er det? Sæt ring om den rigtige.', 'Lyt. Hvem mangler? Sæt ring om den rigtige. Tegn en, der arbejder, hvor du bor.'],
  'Barnet kender nogle af de mennesker, der arbejder i byen, ved, hvad de laver, og hvorfor de andre har brug for dem.', 'Jeg ved, hvem der arbejder her, og hvad de laver.',
  {
    weten: 'Alle job er for både kvinder og mænd. Hvad folk arbejder med, hænger tit sammen med stedet: havnen ved kysten, gårdene på landet og kontorerne i de store byer. En sosu-assistent hjælper og plejer ældre og syge mennesker.',
    letop: 'Spørg ikke et barn, hvad forældrene arbejder med. Ikke alle voksne har et arbejde lige nu. Inviter hellere en voksen fra byen, og bed om at se en ting, han eller hun bruger på arbejdet.',
    lv: [
      { zo: 'Sæt først navn på personerne til venstre. Læs så spørgsmålene. Barnet tegner stregerne.', b: [lijn({ n: 4, h: 690, picMax: 140, noem: true, paren: TOOL.map(([k, r]) => ({ l: JOB[k], r, say: k === 'bus' ? 'Hvor stopper buschaufføren?' : `Hvad bruger ${JOB[k][0]}?` })) })], praat: ['Hvem har du mødt på arbejde i dag?', 'Hvilken af tingene ville du gerne prøve?', 'Hvem arbejder her på skolen?'] },
      { zo: 'Læs gåden, som om det var dig, der talte. Barnet finder den, der siger sådan.', b: [kies({ n: 5, k: 3, h: 690, picMax: 116, free: true, bank: HV.map(([k, s]) => ({ g: k, say: `»${s}« Hvem er jeg?`, r: JOB[k], x: J.filter((q) => q !== k && !HX[k].includes(q)).map((q) => JOB[q]) })) })], praat: ['Hvem arbejder ude, og hvem arbejder inde?', 'Hvem arbejder om natten, mens du sover?', 'Kan du selv finde på en gåde om et arbejde?'] },
      { zo: 'Læs, hvad der sker, når nogen ikke kommer på arbejde. Hvem er det, der mangler? I feltet tegner barnet en, der arbejder der, hvor det bor. Skriv navnet på arbejdet under tegningen.', b: [kies({ n: 4, k: 4, h: 460, picMax: 96, free: true, bank: UDEN.map(([k, s]) => ({ g: k, say: s, r: JOB[k], x: J.filter((q) => q !== k && !HX[k].includes(q)).map((q) => JOB[q]) })) }), teken({ h: 216 })], key: 'I feltet er en, der arbejder i nærheden.', praat: ['Hvem ville du selv savne mest, hvis de ikke kom?', 'Hvad kan man sige til en, der gør et godt stykke arbejde?', 'Hvem hjælper hvem, når der er brand?'] },
    ],
  });

/* ================================================================ K-723 */
const BY = { skole: ['skolen', 'g:skole'], butik: ['butikken', 'w:affar'], bib: ['biblioteket', 'su/buecherei'], kirke: ['kirken', 'g:kirke'], bager: ['bageren', 'g:bageri'], hoej: ['højhuset', 'g:hoejhus'], bane: ['fodboldbanen', 'm:idrettsplass'], brand: ['brandstationen', 'k:paloasema'], leg: ['legepladsen', 'o:ville-parc'], stop: ['busstoppestedet', 'su/da-busstoppested'] }, BK = Object.keys(BY), bn = (k) => BY[k][0];
const mellem = (r, i) => ({ say: `Hvad ligger mellem ${bn(r[i - 1])} og ${bn(r[i + 1])}?`, r: r[i], x: BK.filter((q) => q !== r[i - 1] && q !== r[i + 1]) });
const gaa = (r, i, n) => ({ say: `Sæt fingeren på ${bn(r[i])}. Gå ${n === 1 ? 'ét sted' : n === 2 ? 'to steder' : 'tre steder'} videre med pilen. Hvor er du nu?`, r: r[i + n], x: BK.filter((q) => q !== r[i]) });
p('K-723', 'kvarteret', 'Find vej i kvarteret',
  ['Se på vejen, og lyt. Hvad ligger mellem de to steder? Sæt ring om det.', 'Gå med fingeren hen ad vejen. Hvor er du nu? Sæt ring om stedet.', 'Gå med fingeren hen ad vejen. Sæt ring om stedet. Tegn så et kort over din egen vej.'],
  'Barnet finder vej i et kvarter, siger, hvad der ligger mellem to steder, og tegner et kort over en vej, det kender.', 'Jeg kan finde vej i kvarteret og tegne mit eget kort.',
  {
    weten: 'Gå først en tur i nærheden, og byg så vejen af æsker og klodser. Så kender børnene stederne på arket. På landet kan der være en mark, en skov og en sø ved vejen, og mange steder er der en cykelsti.',
    letop: 'Man kan bo på mange måder. Ingen skal sige sin adresse højt. Et barn kan også tegne skolegården i stedet for sin egen vej.',
    lv: [
      { zo: 'Se på vejen sammen, og sæt ord på stederne. Barnet lægger en finger på hvert af de to steder, du nævner. Hvad ligger der imellem?', b: [Z.straat({ geb: BY, k: 5, n: 3, h: 690, hs: 190, vragen: (r, rng) => rng.shuffle([1, 2, 3]).map((i) => mellem(r, i)) })], praat: ['Hvad ligger ved siden af vores skole?', 'Hvilke huse så du i dag?', 'Hvilket sted går alle i klassen tit forbi?'] },
      { zo: 'Pilen viser, hvilken vej vi går. Barnet lægger fingeren på det sted, du nævner, og tæller højt: Hvert sted er ét skridt.', b: [Z.straat({ geb: BY, k: 6, n: 4, h: 700, hs: 170, vragen: (r, rng) => rng.shuffle([gaa(r, 0, 2), gaa(r, 1, 3), gaa(r, 2, 1), gaa(r, 3, 2)]) })], praat: ['Hvilken vej går vi, når vi skal på tur?', 'Hvordan forklarer man en anden, hvor noget ligger?', 'Hvilke skilte er der ved vores skole?'] },
      { zo: 'Øverst går barnet med fingeren hen ad vejen. Hvert sted er ét skridt. Det lille kort i hjørnet viser en vej, som en fugl ser den. I feltet tegner barnet sin egen vej eller skolegården, og hvad der er der: huse, træer, vand, dyr.', b: [Z.straat({ geb: BY, k: 6, n: 2, h: 400, hs: 150, vragen: (r, rng) => rng.shuffle([rng.shuffle([gaa(r, 0, 3), gaa(r, 2, 3), gaa(r, 1, 2)])[0], mellem(r, 4)]) }), teken({ h: 276, bij: ['g:minikort'] })], key: 'I feltet er barnets eget kort.', praat: ['Hvad ville du gerne bygge på vores vej?', 'Hvordan kan man kende netop din vej?', 'Hvem kunne bruge dit kort?'] },
    ],
  });

/* ================================================================ K-777 */
const BYT = [['boligblokkene', 'x:blokker'], ['metroen', 'k:metro'], ['krydset med mange lyssignaler', 'x:lyskryss'], ['parkeringshuset', 'x:parkeergarage'], ['højhuset', 'o:hab-tour'], ['letbanen', 'su/strassenbahn']], LANDT = [['mejetærskeren', 'k:puimuri'], ['koen', 'farm animals/cow'], ['fåreflokken', 'x:saueflokk'], ['kornmarken', 'x:graanveld'], ['halmballerne på marken', 'k:paalit'], ['traktoren', 'vehicles/tractor']], BEGGE = [['cyklen', 'vehicles/bicycle'], ['træet', 'o:rep-arbre'], ['hunden', 'pets/dog'], ['skolen', 'g:skole'], ['bilen', 'vehicles/car'], ['busstoppestedet', 'su/da-busstoppested'], ['cykelstien', 'g:cykelsti'], ['kirken', 'g:kirke'], ['legepladsen', 'o:ville-parc']];
const BKOP = [['by', 'i byen', 'o:hab-ville'], ['land', 'på landet', 's:pays-campagne']];
const BO = (v) => ({ lead: ['g:hus#roed', 'g:hus#gul', 'g:hus#hvid', 'g:hus#blaa', 'g:hus#groen'][v], say: 'Hvor ville du gerne bo?', o: [['i et højhus', 'o:hab-tour'], ['på en gård', 'o:hab-ferme'], ['i et hus med stråtag', 'g:bindhus'], ['ved vandet', 's:plage'], ['ved en skov', 'a:skogen'], ['midt i byen', 'x:blokker']] }), SER = { lead: 'x:kijk', say: 'Hvad ville du gerne se fra vinduet?', o: [['toget', 'su/regionaltog'], ['fårene', 'x:saueflokk'], ['en butik', 'w:affar'], ['en mark', 'x:graanveld'], ['børn, der leger', 'a:leker'], ['skibe', 'g:faerge']] }, HOERE = { lead: 'o:rg-ecoute', say: 'Hvad ville du gerne høre?', o: [['fugle', K.D.solsort[1]], ['en bus', 'g:nybus'], ['en traktor', 'vehicles/tractor'], ['musik', 'music/accordion'], ['en ko', 'farm animals/cow'], ['havet', 'g:havet']] };
p('K-777', 'byellerland', 'I byen eller på landet?',
  ['Hvor ser man det mest? Farv ringen under byen eller landet.', 'Ser man det mest i byen, mest på landet eller begge steder? Farv den rigtige ring.', 'Hvor ville du gerne bo? Farv én ring i hver række. Tegn stedet.'],
  'Barnet fortæller, hvad der er forskelligt i en by og på landet, og hvad der er ens, og sammenligner med det sted, det kender.', 'Jeg ved, hvad der er i byen, og hvad der er på landet.',
  {
    weten: 'Mange børn i Danmark bor midt imellem: Der er butik og skole, og marken begynder lige bag husene. Der kører metro i København, på Frederiksberg og i Tårnby, og der er blandt andet letbane i Aarhus og Odense.',
    lv: [
      { zo: 'Se på de to billeder øverst: til venstre byen, hvor husene står tæt, til højre landet, hvor der er langt mellem dem. Hvor ser man det mest?', b: [tabel({ n: 6, h: 690, headH: 128, colPx: 100, leadW: 160, kop: BKOP, bak: [BYT, LANDT] })], praat: ['Hvordan er der, hvor vi bor?', 'Hvordan kommer man rundt i en by? Og på landet?', 'Hvad har du set på en mark?'] },
      { zo: 'Billedet til højre viser både by og land. Det er til de ting, der er lige almindelige begge steder. Lad barnet fortælle, hvor det har set dem.', b: [tabel({ n: 6, h: 690, headH: 128, colPx: 92, leadW: 140, kop: [...BKOP, ['begge', 'begge steder', 'x:beide']], bak: [BYT, LANDT, BEGGE] })], praat: ['Hvilke lyde er der i en by? Og på landet?', 'Hvad har man brug for, lige meget hvor man bor?', 'Hvordan kommer mælken fra koen hen til butikken?'] },
      { zo: 'Læs spørgsmålene. Barnet farver én ring i hver række. I feltet tegner barnet det sted, hvor det helst ville bo. Det må også være et sted, der ikke findes.', b: [wissel(...[[0, 1], [0, 2], [0, 1], [0, 2], [0, 1]].map((c, v) => eigen({ rijen: c.map((i) => [v === 2 ? { ...BO(v), o: ['midt i byen', 'ved vandet', 'på en gård', 'ved en skov'].map((w) => BO(v).o.find((q) => q[0] === w)) } : BO(v), SER, HOERE][i]), n: 2, k: 4, h: 340, leadW: 110 }))), teken({ h: 336 })], key: 'Alle svar er rigtige. Spørg: Hvorfor netop der?', praat: ['Hvad er rart ved at bo i en by? Og på landet?', 'Hvem ville du gerne have til nabo?', 'Hvad skulle der være i den bedste by i verden?'] },
    ],
  });

/* ================================================================ K-888 */
const N5 = { 2: 'to', 3: 'tre', 4: 'fire', 5: 'fem' }, VARE = { rund: 'rundstykker', snegl: 'kanelsnegle', boller: 'boller' }, EN = { rund: 'et rundstykke', snegl: 'en kanelsnegl', boller: 'en bolle', rug: 'et rugbrød', droem: 'et stykke drømmekage' }, ANDEN = { rund: 'snegl', snegl: 'boller', boller: 'snegl' };
const pl = (k, n) => [`${N5[n]} ${VARE[k]}`, `g:plade#${k}-${n}`], kr = (s) => { const L = s.split('-').map(Number); return [(L.length > 1 ? L.join(' + ') + ' = ' : '') + L.reduce((a, b) => a + b, 0) + ' kr.', 'g:moenter#' + s]; };
const koeb = (k, n, r, x) => ({ g: k + n, say: `Hvad betaler man for ${EN[k]}? Prisen står på skiltet.`, lead: `g:pris#${k}-${n}`, r: kr(r), x: x.map(kr) });
const PRISER = [
  [koeb('boller', 3, '2-1', ['2-2', '1-1']), koeb('rund', 5, '5', ['10', '5-1']), koeb('snegl', 7, '5-2', ['5-1', '5-2-1']), koeb('rug', 10, '10', ['5', '10-1'])],
  [koeb('rund', 4, '2-2', ['2-1', '2-2-1']), koeb('snegl', 6, '5-1', ['5-2', '5']), koeb('droem', 8, '5-2-1', ['5-2', '5-2-2']), koeb('rug', 12, '10-2', ['10-1', '10-5'])],
  [koeb('boller', 2, '1-1', ['1', '2-1']), koeb('rund', 5, '2-2-1', ['2-2', '2-2-2']), koeb('droem', 9, '5-2-2', ['5-2-1', '10-2']), koeb('rug', 11, '10-1', ['10', '10-2'])],
  [koeb('boller', 3, '1-1-1', ['1-1', '2-2']), koeb('snegl', 7, '5-1-1', ['5-1', '5-2-1']), koeb('droem', 10, '5-5', ['5-2-2', '10-5']), koeb('rug', 15, '10-5', ['10-2', '10-10'])],
  [koeb('boller', 4, '2-1-1', ['2-1', '2-2-1']), koeb('rund', 6, '2-2-2', ['2-2-1', '5-2']), koeb('snegl', 8, '5-2-1', ['5-2', '5-2-2']), koeb('rug', 12, '5-5-2', ['5-5', '10-5'])]];
const SAM = [[['boller', 2, 'rund', 3, '5', ['2-2', '5-1']], ['snegl', 5, 'rug', 10, '10-5', ['10-2', '5-5-2']]], [['boller', 3, 'rund', 4, '5-2', ['5-1', '5-2-1']], ['snegl', 6, 'droem', 5, '10-1', ['10', '10-2']]], [['rund', 4, 'boller', 2, '5-1', ['5', '5-2']], ['rug', 10, 'snegl', 2, '10-2', ['10-1', '10-5']]], [['boller', 4, 'snegl', 4, '5-2-1', ['5-2', '5-2-2']], ['droem', 5, 'rund', 5, '10', ['5-2-2', '10-1']]], [['rund', 3, 'boller', 3, '2-2-2', ['2-2-1', '5-2']], ['rug', 10, 'snegl', 3, '10-2-1', ['10-2', '10-1']]]];
const TRIN = ['de siger goddag', 'barnet siger, hvad det vil have', 'barnet betaler', 'barnet går hjem med posen'];
p('K-888', 'bagerleg', 'Vi leger bager',
  ['Hvad vil kunden have? Lyt, og sæt ring om den rigtige plade.', 'Hvad koster det? Se på prisen, og sæt ring om de rigtige mønter.', 'Hvad sker der hos bageren? Skriv 1, 2, 3 og 4. Sæt så ring om de rigtige mønter.'],
  'Barnet leger butik: Det spørger, hvad kunden vil have, tæller det rigtige antal, betaler med kroner og siger tak.', 'Jeg leger bager: Jeg sælger, tæller og siger tak.',
  {
    weten: 'Lav en bagerbutik af et bord og et forklæde, og form brødet af modellervoks eller trylledej. Priserne er legepriser. 1-, 2- og 5-kronen er lyse med hul i midten, 10-kronen er gul uden hul, og 5-kronen er størst.',
    letop: 'Alle skal prøve at være både bager og kunde, og alle får lige mange legepenge. Giv ikke rigtige små mønter til børn, der stadig putter ting i munden. Smager I på rigtigt brød, så husk børn med allergi over for mælk, æg eller hvede.',
    lv: [
      { zo: 'Du er kunden og læser sætningen. Barnet er bageren og finder den rigtige plade. Det skal høre efter, både hvad du vil have, og hvor mange der skal være.', b: [kies({ n: 4, k: 3, h: 690, picMax: 150, free: true, namen: false, bank: [['rund', 3], ['snegl', 2], ['boller', 5], ['rund', 4], ['snegl', 5], ['boller', 2], ['rund', 2], ['snegl', 4], ['boller', 3], ['rund', 5]].map(([k, n]) => ({ g: k + n, say: `»Goddag! Jeg vil gerne have ${pl(k, n)[0]}.«`, r: pl(k, n), x: [pl(k, n === 5 ? 4 : n + 1), pl(ANDEN[k], n)] })) })], praat: ['Hvad siger bageren, når der kommer en kunde? »Goddag, hvad skulle det være?«', 'Hvad kan man ellers købe hos en bager?', 'Hvilket brød kan du bedst lide?'] },
      { zo: 'På skiltet står prisen i kroner. Barnet tæller mønterne sammen og finder det billede, hvor der er lige præcis så mange penge. Prøv det med legepenge.', b: [wissel(...PRISER.map((bank) => kies({ n: 4, k: 3, h: 690, leadW: 150, picMax: 130, free: true, dubbel: 2, namen: false, bank })))], praat: ['Hvad er det dyreste i vores bagerbutik?', 'Hvordan kan man betale uden mønter?', 'Hvad gør man, når pengene ikke slår til?'] },
      { zo: 'Se på de fire billeder: Hvad sker der først i butikken? Barnet skriver tallene. Nederst køber man to ting på én gang. Barnet lægger priserne sammen og finder de rigtige mønter.', b: [orde({ cols: 2, h: 400, nr: true, rijen: [0, 2, 5, 6, 4].map((v) => [1, 2, 3, 4].map((i) => ({ w: TRIN[i - 1], p: `g:bager#${i}${v}` }))) }), wissel(...SAM.map((L) => kies({ n: 2, k: 3, h: 280, leadW: 210, picMax: 104, free: true, dubbel: 2, namen: false, bank: L.map(([a, n, b, m, r, x], i) => ({ g: i, say: `Hvad koster ${EN[a]} og ${EN[b]} tilsammen?`, lead: `g:priser#${a}-${n}-${b}-${m}`, r: kr(r), x: x.map(kr) })) })))], praat: ['Hvad siger bageren, når der ikke er mere brød?', 'Hvordan taler man venligt i en butik? »Værsgo« og »tak« er gode ord.', 'Hvem skal være bager næste gang?'] },
    ],
  });

/* ================================================================ K-177 (new) */
const DR = [['pædagog', 'g:job#paedagog'], ['smed', 'g:job#smed'], ['sosu-assistent', 'g:job#sosu'], ['forsker', 'g:job#forsker'], ['kok', 'occupations/cook'], ['landmand', 'occupations/farmer'], ['buschauffør', 'g:job#bus'], ['tømrer', 'g:job#toemrer'], ['dyrlæge', 'occupations/veterinarian'], ['havnearbejder', 'g:job#havn'], ['frisør', 'occupations/barber'], ['bibliotekar', 'occupations/librarian']];
p('K-177', 'naarjegbliverstor', 'Når jeg bliver stor',
  ['Hvad vil du gerne prøve at være? Farv én ring. Tegn dig selv på arbejde.', 'Hvilke job kan du lide? Farv alle de ringe, du vil. Tegn dig selv på arbejde, og fortæl.', 'Farv alle de ringe, du vil. Tegn dig selv på arbejde, og skriv navnet på dit job.'],
  'Barnet vælger job, det synes er spændende, tegner sig selv på arbejde og siger, hvad det gerne vil være og hvorfor.', 'Jeg fortæller, hvad jeg gerne vil være og hvorfor.',
  {
    weten: 'Alle job er for alle: En mand kan være pædagog, og en kvinde kan være smed. En sosu-assistent hjælper og plejer ældre og syge mennesker. En forsker finder svar på noget, ingen ved endnu.',
    letop: 'Et barn må godt ønske sig et job, der ikke er på billederne, eller slet ikke vide det endnu. Spørg ikke, hvad forældrene arbejder med.',
    lv: [
      { zo: 'Sæt ord på billederne: Hvad laver de? Barnet farver ringen under det job, det helst vil prøve. I feltet tegner det sig selv på arbejde.', b: [Z.bingo({ n: 4, cols: 2, pool: DR, h: 400, picMax: 150 }), teken({ h: 280 })], key: 'Alle valg er rigtige.', praat: ['Hvad skal man kunne i det job?', 'Hvilken ting ville du bruge på dit arbejde?', 'Hvem kunne du hjælpe?'] },
      { zo: 'Nu er der seks job. Barnet farver så mange ringe, det vil. Det tegner sig selv på arbejde og siger: »Når jeg bliver stor, vil jeg gerne være …, fordi …« Skriv sætningen ned.', b: [Z.bingo({ n: 6, cols: 3, pool: DR, h: 380, picMax: 130 }), teken({ h: 300 })], key: 'Alle valg er rigtige.', praat: ['Hvilke af de seks arbejder sammen med andre mennesker?', 'Hvad er mon svært i det job?', 'Hvad kan du allerede nu, som man bruger i det job?'] },
      { zo: 'Barnet farver så mange ringe, det vil, og tegner sig selv på arbejde. På linjen skriver det navnet på sit job. Skriv ordet for på en lap papir, hvis barnet vil skrive efter.', b: [Z.bingo({ n: 6, cols: 6, pool: DR, h: 170, picMax: 92 }), teken({ h: 400 }), Z.regels({ rijen: ['classroom/pencil'], h: 92 })], key: 'Alle valg er rigtige. På linjen står navnet på barnets job.', praat: ['Hvorfor vil du gerne være det?', 'Hvad skal man lære for at blive det?', 'Kan man skifte job, når man er voksen?'] },
    ],
  }, { slug: 'when-i-grow-up', name: 'When I Grow Up', exerciseType: 'all-about-me' });
module.exports = LIST;

/**
 * it.units-math-k-checks.js (it-units-math-k, 2026-12-31): the cards of the observations in the 13 units of the 5-year-olds, numeri, forme e misure and «Guardo, confronto, ragiono», and of the three observations of the year. The insegnante reads
 * every question, the child circles a picture and reads nothing. Until January amounts are dots, never figures. The first picture of a card is the right one, the engine sets the places; the first half of a list is form A, the second form B.
 * The wrong pictures are the beliefs named in the notes: the longer row has more, the number said last, the removed ones are what is left, the first in the queue is the one next to the end. The part the insegnante watches: WRITE below and drafts/rubrics.build.js.
 */
'use strict';
const engine = require('./_unit-checks-engine.js'), F = require('./_it-units-math-k-checks-figs.js');
const T = { gatto: ['animals/cat', 'il gatto'], cane: ['animals/dog', 'il cane'], coniglio: ['animals/rabbit', 'il coniglio'], anatra: ['animals/duck', 'l’anatra'], maiale: ['animals/pig', 'il maiale'], pecora: ['animals/sheep', 'la pecora'], volpe: ['animals/fox', 'la volpe'], gufo: ['animals/owl', 'il gufo'], pesce: ['animals/fish', 'il pesce'], mucca: ['farm animals/cow', 'la mucca'], cavallo: ['farm animals/horse', 'il cavallo'], gallina: ['farm animals/chicken', 'la gallina'], pappagallo: ['birds/parrot', 'il pappagallo'],
  palla: ['toys/ball', 'la palla'], macchinina: ['toys/car', 'la macchinina'], orsetto: ['toys/teddy_bear', 'l’orsetto'], bambola: ['toys/doll', 'la bambola'], aquilone: ['toys/kite', 'l’aquilone'], palloncino: ['toys/balloon', 'il palloncino'], dado: ['toys/dice', 'il dado'], trenino: ['toys/train', 'il trenino'], robot: ['toys/robot', 'il robot'],
  mela: ['fruits/apple', 'la mela'], banana: ['fruits/banana', 'la banana'], pera: ['fruits/pear', 'la pera'], fragola: ['fruits/strawberry', 'la fragola'], limone: ['fruits/lemon', 'il limone'], arancia: ['fruits/orange', 'l’arancia'], carota: ['vegetables/carrot', 'la carota'], pomodoro: ['vegetables/tomato', 'il pomodoro'], cipolla: ['vegetables/onion', 'la cipolla'], patata: ['vegetables/potato', 'la patata'],
  tulipano: ['flowers/tulip', 'il tulipano'], girasole: ['flowers/sunflower', 'il girasole'], rosa: ['flowers/rose', 'la rosa'], libro: ['classroom/book', 'il libro'], tazza: ['kitchen tools/mug', 'la tazza'], piatto: ['kitchen tools/plate', 'il piatto'], padella: ['kitchen tools/frying_pan', 'la padella'], teiera: ['kitchen tools/teapot', 'la teiera'], biscotto: ['bakery/cookie', 'il biscotto'],
  scarpa: ['clothing/shoe', 'la scarpa'], camicia: ['clothing/shirt', 'la camicia'], cappello: ['clothing/hat', 'il cappello'], guanto: ['clothing/glove', 'il guanto'], berretto: ['accessories/beanie', 'il berretto'], autobus: ['vehicles/bus', 'l’autobus'], bici: ['vehicles/bicycle', 'la bicicletta'], barca: ['vehicles/boat', 'la barca'], foglia: ['miscellaneous/leaf', 'la foglia'], pigna: ['miscellaneous/pinecone', 'la pigna'], ghianda: ['miscellaneous/acorn', 'la ghianda'],
  tamburo: ['music/drum', 'il tamburo'], chitarra: ['music/guitar', 'la chitarra'], tromba: ['music/trumpet', 'la tromba'], violino: ['music/violin', 'il violino'], porta: ['around the house/door', 'la porta'], orologio: ['around the house/clock', 'l’orologio'] };
const s = (k) => { if (!T[k]) throw new Error('no picture ' + k); return T[k][0]; }, o = (k, px = 48) => [() => F.P(s(k), px), T[k][1]];
/** question, figure, [drawing, name] right first */
const C = (q, fig, ...l) => ({ q, fig, o: l.map(([h, c]) => ({ h, c })) });
/** the same with pictures named by their key */
const V = (q, fig, ks) => C(q, fig, ...ks.split(' ').map((k) => o(k)));
/** numbers to choose from (from January) */
const N = (q, fig, right, ...w) => ({ q, fig, words: 1, o: [right, ...w].map((x) => ({ t: String(x), c: String(x) })) });
/** amounts to choose from, drawn as dots in a frame of ten */
const A = (q, fig, right, ...w) => C(q, fig, ...[right, ...w].map((n) => [() => F.punti(n), n === 1 ? '1 puntino' : n + ' puntini']));
const DOVE = { sopra: ['paalla', 'sopra'], sotto: ['alla', 'sotto'], accanto: ['vieressa', 'accanto'], dentro: ['sisalla', 'dentro'] }, COSA = { tavolo: 'poyta', sedia: 'tuoli', scatola: 'laatikko' };
const dove = (q, k, cosa, ...d) => C(`In quale figura ${T[k][1]} è ${q}?`, null, ...d.map((x) => [() => F.place(COSA[cosa], s(k), DOVE[x][0]), DOVE[x][1]]));
const taglia = (q, k, r) => { const Z = { grande: 60, media: 42, piccola: 25 }; return C(q, null, ...[r, ...Object.keys(Z).filter((x) => x !== r)].map((z) => [() => F.P(s(k), Z[z]), { grande: 'il disegno grande', media: 'quello di mezzo', piccola: 'il disegno piccolo' }[z]])); };
const torre = (q, r, ...w) => C(q, null, ...[r, ...w].map((n) => [() => F.tower(n), `torre di ${n}`]));
/** how many at a glance: on a dice, or loose in a circle (four at most) */
const PAROLA = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei'], vedo = (dove, ...l) => C(`In quale ${dove} ci sono ${PAROLA[l[0]]} puntini?`, null, ...l.map((n) => [() => (dove === 'dado' ? F.die(n) : F.dots(n)), n + ' puntini'])), presto = (dove, ...l) => C(`Dove ci sono ${PAROLA[l[0]]} puntini?`, null, ...l.map((n) => [() => (dove === 'dado' ? F.die(n) : F.dots(n)), n + ' puntini']));
const lungo = (k, w) => () => F.long(k, w), G = (k, n, px = 34, per = 5) => () => F.many(s(k), n, px, per), sparsi = (k, n, px = 32) => () => F.loose(s(k), n, px, 184);
/** two amounts: the right one first; `st` = drawn close together and small, so that the longer row deceives */
const dovePiu = (q, k, nome, r, w, rSmall) => C(q, null, ...[[r, rSmall], [w, !rSmall]].map(([n, small]) => [small ? () => F.many(s(k), n, 21, 4, 2) : () => F.loose(s(k), n, 30, 118, 84), `${n} ${nome}`]));
const fig = (k, c) => [() => F.shape(k), c], SH = { tri: fig('kolmio', 'il triangolo storto'), tri2: fig('kolmio2', 'il triangolo'), qua: fig('nelio', 'il quadrato'), qua2: fig('nelio2', 'il quadrato'), qua3: fig('nelio3', 'il quadrato'), ret: fig('suorakulmio', 'il rettangolo'), ret2: fig('suorakulmio2', 'il rettangolo'), cer: fig('ympyra', 'il cerchio'), cer2: [() => F.shape('ympyra', 40), 'il cerchio piccolo'], ova: fig('soikio', 'l’ovale'), cin: fig('viisi', 'la figura con cinque lati'), sei: fig('kuusi', 'la figura con sei lati') };
const H = (q, ks) => C(q, null, ...ks.split(' ').map((k) => SH[k])), lati = (q, k, r, ...w) => A(q, () => F.shape(k, 78), r, ...w);
/** a row 'a b a b a _': letters → pictures, _ = the empty place */
const riga = (p, a, b, px = 30) => () => F.row([...p].map((c) => (c === '_' ? null : s(c === 'a' ? a : b))), px);
const fila = (ks) => () => F.queue(ks.split(' ').map(s)), num = (...l) => () => F.numRow(l);
const mix = (a, b) => [() => F.mix(a, b), `${a} e ${b}`], due = (k, a, b) => () => F.flex([F.frame(F.many(s(k), a, 28, a > 4 ? 3 : 2)), F.frame(F.many(s(k), b, 28, b > 4 ? 3 : 2))], 12);
const via = (k, n, x) => () => F.crossed(s(k), n, x), casse = (n) => () => F.ten(n), venti = (n) => [() => F.twoTens(n), `${n} palline`];
const pesa = (q, a, b, aGiu, r) => V(q, () => F.scale(s(a), s(b), aGiu), r === a ? `${a} ${b}` : `${b} ${a}`);
const REC = { secchio: 'sanko', bottiglia: 'pullo', bicchiere: 'lasi', vaso: 'maljakko', ciotola: 'vati', brocca: 'kannu' }, rec = (q, ...l) => C(q, null, ...l.map(([k, n]) => [() => F.vessel(REC[k], n), `${k}, ${n} ${n === 1 ? 'tazza' : 'tazze'}`]));
/** one recipient keeps its measure on every card */
const TAZZE = { bicchiere: 1, vaso: 3, bottiglia: 4, brocca: 6, secchio: 7, ciotola: 8 }, piena = (q, ...l) => rec(`Dove ci sta ${q} acqua?`, ...l.map((k) => [k, TAZZE[k]]));
const cielo = (q, r) => C(q, null, ...[r, ...['morning', 'afternoon', 'night'].filter((x) => x !== r)].map((k) => [() => F.sky(k), { morning: 'mattina', afternoon: 'pomeriggio', night: 'notte' }[k]]));
const mucchi = (q, l, r) => V(q, () => F.stacks(l.map(([k, n]) => [s(k), n])), [r, ...l.map((x) => x[0]).filter((k) => k !== r)].join(' '));
const coppie = (q, k, nome, ...l) => C(q, null, ...l.map((n) => [() => F.pairs(s(k), n), `${n} ${nome}`]));
const euro = (k, n, ...l) => C(`${T[k][1][0].toUpperCase() + T[k][1].slice(1)} costa ${['', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci'][n]} euro. Dove ci sono proprio ${['', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci'][n]} euro?`, () => F.priced(s(k), n), ...l.map((m) => [() => F.soldi(m.map((x) => x * 100)), m.map((x) => x + ' €').join(' e ')]));
const ombra = (k, ks) => V('Di chi è quest’ombra?', () => F.shadow(s(k)), ks);
const diverso = (q, how, i0, same, other) => C(q, null, [() => how(1), other], ...[1, 2, 3].map((i) => [() => how(0), `${same} (${i})`]));
const FIG = 'Ascolta. Cerchia la figura giusta.', NUM = 'Ascolta. Cerchia il numero giusto.', PUN = 'Conta. Cerchia i puntini giusti.';

const units = {
  'itk-mat-dove-sono': {
    'K-064': [FIG, dove('sotto la sedia', 'gatto', 'sedia', 'sotto', 'sopra', 'accanto'), dove('sopra il tavolo', 'palla', 'tavolo', 'sopra', 'sotto', 'accanto'), dove('accanto al tavolo', 'orsetto', 'tavolo', 'accanto', 'sopra', 'sotto'),
      dove('sotto il tavolo', 'coniglio', 'tavolo', 'sotto', 'accanto', 'sopra'), dove('sopra la sedia', 'cane', 'sedia', 'sopra', 'accanto', 'sotto'), dove('accanto alla sedia', 'macchinina', 'sedia', 'accanto', 'sotto', 'sopra')],
    'K-032': ['Guarda bene. ' + FIG.slice(9), taglia('Quale palla è la più grande?', 'palla', 'grande'), taglia('Quale mela è la più piccola?', 'mela', 'piccola'), taglia('Quale pesce è il più grande?', 'pesce', 'grande'),
      taglia('Quale orsetto è il più grande?', 'orsetto', 'grande'), taglia('Quale tamburo è il più piccolo?', 'tamburo', 'piccola'), taglia('Quale foglia è la più grande?', 'foglia', 'grande')] },
  'itk-mat-quanti-sono': {
    'K-002': [PUN, A('Quanti sono i pappagalli?', sparsi('pappagallo', 7), 7, 6, 8), A('Quante sono le mele?', sparsi('mela', 5), 5, 4, 6), A('Quanti sono i tulipani?', G('tulipano', 9, 28, 4), 9, 8, 10),
      A('Quanti sono i pesci?', sparsi('pesce', 6), 6, 5, 7), A('Quante sono le macchinine?', sparsi('macchinina', 5), 5, 6, 4), A('Quanti sono i biscotti?', G('biscotto', 9, 28, 4), 9, 10, 8)],
    'K-018': ['Guarda in fretta, senza contare. ' + FIG.slice(9), vedo('dado', 4, 3, 5), vedo('dado', 6, 5, 4), vedo('cerchio', 3, 4, 5),
      vedo('dado', 3, 2, 4), vedo('dado', 5, 4, 6), vedo('cerchio', 4, 3, 5)] },
  'itk-mat-piu-meno': {
    'K-008': ['Guarda i due disegni. Cerchia quello giusto.', dovePiu('Dove ci sono più tulipani?', 'tulipano', 'tulipani', 7, 5, 1), dovePiu('Dove ci sono meno mele?', 'mela', 'mele', 4, 6, 0), dovePiu('Dove ci sono più palle?', 'palla', 'palle', 8, 6, 0),
      dovePiu('Dove ci sono più conigli?', 'coniglio', 'conigli', 6, 4, 1), dovePiu('Dove ci sono meno biscotti?', 'biscotto', 'biscotti', 5, 7, 0), dovePiu('Dove ci sono più pesci?', 'pesce', 'pesci', 8, 5, 0)],
    'K-443': ['Ascolta la storia. Cerchia i puntini giusti.', A('Ci sono cinque anatre. Ne arriva un’altra. Quante sono adesso?', G('anatra', 5), 6, 5, 4), A('Ci sono otto biscotti. Uno lo mangia il topo. Quanti sono adesso?', G('biscotto', 8, 30, 4), 7, 8, 9), A('Ci sono sette palloncini. Ne arriva un altro. Quanti sono adesso?', G('palloncino', 7, 30, 4), 8, 7, 6),
      A('Ci sono quattro gatti. Ne arriva un altro. Quanti sono adesso?', G('gatto', 4), 5, 4, 3), A('Ci sono sette fragole. Una la mangia la lumaca. Quante sono adesso?', G('fragola', 7, 30, 4), 6, 7, 8), A('Ci sono nove pecore. Ne arriva un’altra. Quante sono adesso?', G('pecora', 9, 28), 10, 9, 8)] },
  'itk-mat-forme': {
    'K-368': [FIG, H('Quale di queste figure è il triangolo?', 'tri2 qua cin'), H('Quale di queste figure è il cerchio?', 'cer ova sei'), H('Quale di queste figure è il quadrato?', 'qua3 tri cer'),
      H('Quale di queste figure è il rettangolo?', 'ret2 tri2 ova'), H('Quale di queste figure è il cerchio?', 'cer2 ova cin'), H('Quale di queste figure è il triangolo?', 'tri ret sei')],
    'K-075': ['Passa il dito sul bordo e conta i lati. Cerchia i puntini giusti.', lati('Quanti lati ha questa figura?', 'kolmio2', 3, 4, 2), lati('Quanti lati ha la casetta?', 'talo', 5, 4, 6), lati('Quanti lati ha la figura che sta su una punta?', 'nelio2', 4, 5, 3),
      lati('Quanti lati ha la figura lunga?', 'suorakulmio2', 4, 3, 2), lati('Quanti lati ha questa figura?', 'viisi', 5, 6, 4), A('Quanti lati ha questa figura?', () => F.rombo(), 4, 3, 5)] },
  'itk-mat-ritmi': {
    'K-046': ['Leggi la riga ad alta voce. Che cosa viene dopo? ' + FIG.slice(9), V('Mela, pera, mela, pera, mela… Che cosa viene dopo?', riga('ababa_', 'mela', 'pera', 32), 'pera mela banana'), V('Che cosa viene dopo nella fila dei fiori?', riga('aabaab_', 'tulipano', 'girasole'), 'tulipano girasole rosa'), V('Chi viene dopo nella fila degli animali?', riga('abbab_', 'gufo', 'anatra', 32), 'anatra gufo gallina'),
      V('Palla, dado, palla, dado, palla… Che cosa viene dopo?', riga('ababa_', 'palla', 'dado', 32), 'dado palla bambola'), V('Che cosa viene dopo nella fila della frutta?', riga('aabaab_', 'limone', 'fragola'), 'limone fragola arancia'), V('Chi viene dopo nella fila degli animali?', riga('abbab_', 'mucca', 'gallina', 32), 'gallina mucca cavallo')],
    'K-048': ['Leggi la riga ad alta voce. Che cosa manca? ' + FIG.slice(9), V('Che cosa manca nella fila dei vestiti?', riga('ab_bab', 'cappello', 'scarpa', 32), 'cappello scarpa camicia'), V('Chi manca nella fila degli animali?', riga('aaba_b', 'maiale', 'pecora', 32), 'maiale pecora coniglio'), V('Che cosa manca nella fila degli ortaggi?', riga('ab_abb', 'carota', 'cipolla', 32), 'cipolla carota pomodoro'),
      V('Che cosa manca nella fila dei veicoli?', riga('ab_bab', 'autobus', 'bici', 32), 'autobus bici barca'), V('Chi manca nella fila degli animali?', riga('aaba_b', 'volpe', 'mucca', 32), 'volpe mucca cane'), V('Che cosa manca nella fila della cucina?', riga('ab_abb', 'tazza', 'piatto', 32), 'piatto tazza teiera')] },
  'itk-mat-numeri': {
    'K-019': ['Leggi la fila con l’insegnante. Quale numero manca? Cerchialo.', N('La fila comincia dal quattro.', num(4, 5, null, 7, 8), 6, 9, 3), N('La fila comincia dall’uno.', num(1, 2, null, 4, 5), 3, 6, 0), N('La fila comincia dal sei.', num(6, 7, 8, null, 10), 9, 5, 4),
      N('La fila comincia dal tre.', num(3, 4, null, 6, 7), 5, 8, 2), N('La fila comincia dallo zero.', num(0, 1, null, 3, 4), 2, 5, 6), N('La fila comincia dal cinque.', num(5, 6, 7, null, 9), 8, 10, 4)],
    'K-030': ['La fila comincia dalla casetta. Chi è? ' + FIG.slice(9), V('Chi è il quarto?', fila('gatto maiale cane pecora anatra'), 'pecora maiale anatra'), V('Chi è il secondo?', fila('coniglio cavallo gallina volpe gufo'), 'cavallo volpe coniglio'), V('Chi è il quinto?', fila('mucca anatra gatto coniglio cane'), 'cane mucca coniglio'),
      V('Chi è il terzo?', fila('volpe pecora gufo gatto cavallo'), 'gufo pecora volpe'), V('Chi è il quinto?', fila('cane coniglio mucca maiale gallina'), 'gallina cane maiale'), V('Chi è il secondo?', fila('anatra gufo cavallo cane pecora'), 'gufo cane anatra')] },
  'itk-mat-numeri-nascosti': {
    'K-454': ['Conta le palline scure e quelle chiare, tutte insieme. ' + FIG.slice(9), C('Dove ci sono in tutto cinque palline?', null, mix(3, 2), mix(4, 2), mix(3, 1)), C('Dove ci sono in tutto sette palline?', null, mix(4, 3), mix(4, 2), mix(5, 3)), C('Dove ci sono in tutto sei palline?', null, mix(5, 1), mix(4, 1), mix(5, 2)),
      C('Dove ci sono in tutto sei palline?', null, mix(4, 2), mix(3, 2), mix(4, 3)), C('Dove ci sono in tutto otto palline?', null, mix(5, 3), mix(5, 2), mix(6, 3)), C('Dove ci sono in tutto cinque palline?', null, mix(4, 1), mix(3, 3), mix(2, 2))],
    'K-457': ['La scatola ha dieci posti. ' + NUM.slice(9), N('Nove posti sono pieni. Quanti sono vuoti?', casse(9), 1, 9, 2), N('Sette posti sono pieni. Quanti sono vuoti?', casse(7), 3, 7, 4), N('Cinque posti sono pieni. Quanti sono vuoti?', casse(5), 5, 6, 10),
      N('Otto posti sono pieni. Quanti sono vuoti?', casse(8), 2, 8, 3), N('Sei posti sono pieni. Quanti sono vuoti?', casse(6), 4, 6, 5), N('Quattro posti sono pieni. Quanti sono vuoti?', casse(4), 6, 4, 10)] },
  'itk-mat-aggiungo-tolgo': {
    'K-028': ['Metti insieme e conta. Cerchia il numero giusto.', N('Quante mele sono in tutto?', due('mela', 3, 2), 5, 3, 4), N('Quanti libri sono in tutto?', due('libro', 5, 3), 8, 5, 7), N('Quante carote sono in tutto?', due('carota', 2, 2), 4, 2, 3),
      N('Quante pere sono in tutto?', due('pera', 4, 2), 6, 4, 5), N('Quanti tulipani sono in tutto?', due('tulipano', 3, 4), 7, 4, 6), N('Quante palle sono in tutto?', due('palla', 1, 4), 5, 4, 3)],
    'K-451': ['Ascolta la storia. Quanti ne restano? ' + NUM.slice(9), N('Sei pappagalli stanno sul ramo. Due volano via. Quanti ne restano?', via('pappagallo', 6, 2), 4, 2, 6), N('Otto biscotti sono nel piatto. Tre li mangiamo. Quanti ne restano?', via('biscotto', 8, 3), 5, 3, 8), N('Nove palle sono in cortile. Due le portiamo dentro. Quante ne restano?', via('palla', 9, 2), 7, 2, 9),
      N('Cinque anatre nuotano nello stagno. Due escono dall’acqua. Quante ne restano?', via('anatra', 5, 2), 3, 2, 5), N('Nove fragole sono nel cestino. Tre le mangiamo. Quante ne restano?', via('fragola', 9, 3), 6, 3, 9), N('Dieci palloncini sono legati alla sedia. Due volano via. Quanti ne restano?', via('palloncino', 10, 2), 8, 2, 10)] },
  'itk-mat-misuro': {
    'K-135': ['Guarda la bilancia. ' + FIG.slice(9), pesa('Che cosa pesa di più, la mela o la tazza?', 'mela', 'tazza', false, 'tazza'), pesa('Che cosa pesa di meno, il libro o la palla?', 'libro', 'palla', true, 'palla'), pesa('Che cosa pesa di più, la patata o la carota?', 'patata', 'carota', true, 'patata'),
      pesa('Che cosa pesa di più, la scarpa o la pera?', 'scarpa', 'pera', true, 'scarpa'), pesa('Che cosa pesa di meno, la padella o il berretto?', 'padella', 'berretto', true, 'berretto'), pesa('Che cosa pesa di più, la fragola o il limone?', 'fragola', 'limone', false, 'limone')],
    'K-885': ['Le tazze mostrano quanta acqua ci sta. Contale. ' + FIG.slice(9), piena('più', 'secchio', 'bottiglia', 'bicchiere'), piena('meno', 'vaso', 'ciotola', 'brocca'), piena('più', 'brocca', 'vaso', 'bottiglia'),
      piena('più', 'ciotola', 'bottiglia', 'brocca'), piena('meno', 'bicchiere', 'secchio', 'vaso'), piena('più', 'bottiglia', 'bicchiere', 'vaso')] },
  'itk-mat-tempo-dati': {
    'K-886': ['Ascolta. È mattina, è pomeriggio o è notte? ' + FIG.slice(9), cielo('Il sole è appena spuntato. Noemi si stiracchia e fa colazione.', 'morning'), cielo('La luna è alta. Nella casa dormono tutti, anche il gatto.', 'night'), cielo('Abbiamo già pranzato. Fuori c’è ancora tanto sole e facciamo merenda.', 'afternoon'),
      cielo('Le stelle brillano. Il gufo vola e i bambini sognano.', 'night'), cielo('Il gallo canta. Samir si lava la faccia e si veste per andare a scuola.', 'morning'), cielo('Dopo pranzo il sole scalda il cortile. Tra poco si torna a casa da scuola.', 'afternoon')],
    'K-823': ['Conta le file. ' + FIG.slice(9), mucchi('Che cosa abbiamo raccolto di più?', [['foglia', 3], ['pigna', 5], ['ghianda', 2]], 'pigna'), mucchi('Che cosa abbiamo contato di meno in cortile?', [['macchinina', 5], ['palla', 6], ['aquilone', 1]], 'aquilone'), mucchi('Quale frutto abbiamo mangiato di più?', [['mela', 4], ['banana', 3], ['pera', 6]], 'pera'),
      mucchi('Che cosa abbiamo raccolto di più?', [['girasole', 2], ['tulipano', 4], ['rosa', 6]], 'rosa'), mucchi('Quale strumento abbiamo suonato di meno?', [['tamburo', 5], ['chitarra', 2], ['tromba', 4]], 'chitarra'), mucchi('Quale animale abbiamo visto di più?', [['gatto', 5], ['gufo', 1], ['anatra', 3]], 'gatto')] },
  'itk-mat-oltre-dieci': {
    'K-640': ['Conta con calma. ' + NUM.slice(9), N('Quanti sono i tulipani?', G('tulipano', 12, 27), 12, 11, 13), N('Quanti sono i pesci?', G('pesce', 14, 27), 14, 13, 15), N('Quante sono le mele?', G('mela', 15, 27), 15, 14, 16),
      N('Quante sono le macchinine?', G('macchinina', 11, 27), 11, 10, 12), N('Quanti sono i gatti?', G('gatto', 13, 27), 13, 12, 14), N('Quante sono le fragole?', G('fragola', 15, 27), 15, 14, 16)],
    'K-627': ['La scatola di sopra è piena: dieci palline. ' + FIG.slice(9), C('Dove ci sono quattordici palline?', null, venti(14), venti(13), venti(16)), C('Dove ci sono undici palline?', null, venti(11), venti(12), venti(10)), C('Dove ci sono diciassette palline?', null, venti(17), venti(15), venti(18)),
      C('Dove ci sono tredici palline?', null, venti(13), venti(14), venti(11)), C('Dove ci sono dodici palline?', null, venti(12), venti(10), venti(13)), C('Dove ci sono sedici palline?', null, venti(16), venti(14), venti(17))] },
  'itk-mat-giochi-bottega': {
    'K-016': ['Metti insieme a due a due con gli occhi. ' + FIG.slice(9), coppie('In quale figura tutte le anatre hanno una compagna?', 'anatra', 'anatre', 6, 5, 7), coppie('In quale figura una scarpa resta senza compagna?', 'scarpa', 'scarpe', 5, 4, 6), coppie('In quale figura tutti i gatti hanno un compagno?', 'gatto', 'gatti', 8, 7, 9),
      coppie('In quale figura tutti i conigli hanno un compagno?', 'coniglio', 'conigli', 4, 3, 5), coppie('In quale figura un guanto resta senza compagno?', 'guanto', 'guanti', 7, 6, 8), coppie('In quale figura tutte le mucche hanno una compagna?', 'mucca', 'mucche', 8, 9, 7)],
    'K-139': ['Guarda il cartellino. Dove ci sono i soldi giusti? Cerchiali.', euro('palla', 3, [2, 1], [2, 2], [1, 1]), euro('libro', 7, [5, 2], [5, 1], [5, 2, 1]), euro('trenino', 5, [2, 2, 1], [2, 2], [2, 1, 1]),
      euro('barca', 4, [2, 2], [2, 1], [2, 2, 1]), euro('bambola', 6, [5, 1], [5, 2], [2, 2, 1]), euro('robot', 8, [5, 2, 1], [5, 2], [5, 2, 2])] },
  'itk-rag-guarda-pensa': {
    'K-039': ['Tre sono uguali. ' + 'Cerchia quello diverso.', diverso('Quale pesce è diverso?', (x) => F.turned(s('pesce'), 44, x), 0, 'pesce uguale', 'il pesce girato'), diverso('Quale casetta è diversa?', (x) => F.cottage(x ? 'piippu' : '', 46), 0, 'casetta uguale', 'la casetta senza camino'), diverso('Quale cane è diverso?', (x) => F.turned(s('cane'), 44, x), 0, 'cane uguale', 'il cane girato'),
      diverso('Quale macchinina è diversa?', (x) => F.turned(s('macchinina'), 44, x), 0, 'macchinina uguale', 'la macchinina girata'), diverso('Quale fiore è diverso?', (x) => F.daisy(x ? 'lehti' : '', 46), 0, 'fiore uguale', 'il fiore con una foglia sola'), diverso('Quale gallina è diversa?', (x) => F.turned(s('gallina'), 44, x), 0, 'gallina uguale', 'la gallina girata')],
    'K-057': ['Guarda l’ombra. ' + FIG.slice(9), ombra('coniglio', 'coniglio gatto volpe'), ombra('chitarra', 'chitarra tromba tamburo'), ombra('teiera', 'teiera tazza padella'),
      ombra('cavallo', 'cavallo mucca pecora'), ombra('tromba', 'tromba chitarra tamburo'), ombra('orsetto', 'orsetto bambola robot')] },
};
/** the observations of the year: cards of their own; two for each form, four in all */
const year = {
  'year-k-math-beginning': {
    'K-064': [FIG, dove('dentro la scatola', 'cane', 'scatola', 'dentro', 'accanto'), dove('sopra il tavolo', 'gatto', 'tavolo', 'sopra', 'sotto'), dove('accanto alla scatola', 'gatto', 'scatola', 'accanto', 'dentro'), dove('sotto la sedia', 'palla', 'sedia', 'sotto', 'sopra')],
    'K-032': ['Guarda bene. ' + FIG.slice(9), torre('Quale torre è la più alta?', 5, 2, 3), torre('Quale torre è la più bassa?', 2, 4, 6), torre('Quale torre è la più alta?', 6, 3, 4), torre('Quale torre è la più bassa?', 1, 5, 4)],
    'K-002': ['Conta. ' + FIG.slice(9), ...[['Dove ci sono tre mele?', 'mela', 'mele', 3, 5, 2], ['Dove ci sono cinque palle?', 'palla', 'palle', 5, 4, 3], ['Dove ci sono quattro pesci?', 'pesce', 'pesci', 4, 5, 3], ['Dove ci sono cinque tulipani?', 'tulipano', 'tulipani', 5, 4, 6]].map(([q, k, w, ...l]) => C(q, null, ...l.map((n) => [G(k, n, 26, n > 4 ? 3 : 2), `${n} ${w}`])))],
    'K-008': ['Guarda i due disegni. Cerchia quello giusto.', C('In quale piatto ci sono più biscotti?', null, [() => F.inThing('lautanen', s('biscotto'), 4, 17), '4 biscotti'], [() => F.inThing('lautanen', s('biscotto'), 2), '2 biscotti']), C('In quale cestino ci sono meno mele?', null, [() => F.inThing('kori', s('mela'), 1), '1 mela'], [() => F.inThing('kori', s('mela'), 3), '3 mele']),
      C('In quale scatola ci sono più palle?', null, [() => F.inThing('laatikko', s('palla'), 4, 14), '4 palle'], [() => F.inThing('laatikko', s('palla'), 3), '3 palle']), C('In quale piatto ci sono meno fragole?', null, [() => F.inThing('lautanen', s('fragola'), 2), '2 fragole'], [() => F.inThing('lautanen', s('fragola'), 4, 17), '4 fragole'])] },
  'year-k-math-middle': {
    'K-002': [PUN, A('Quanti sono i gufi?', sparsi('gufo', 8), 8, 7, 9), A('Quante sono le pere?', sparsi('pera', 6), 6, 7, 5), A('Quanti sono i gatti?', sparsi('gatto', 7), 7, 6, 8), A('Quante sono le mucche?', sparsi('mucca', 5), 5, 6, 4)],
    'K-075': ['Passa il dito sul bordo e conta i lati. Cerchia i puntini giusti.', lati('Quanti lati ha la vela?', 'kolmio', 3, 4, 2), lati('Quanti lati ha la gonna?', 'nelja', 4, 3, 5), A('Quanti lati ha la bandierina?', () => F.bandierina(), 3, 2, 4), lati('Quanti lati ha il tappeto?', 'suorakulmio', 4, 5, 3)],
    'K-018': ['Guarda in fretta, senza contare. ' + FIG.slice(9), presto('cerchio', 4, 3, 5), presto('dado', 5, 4, 6), presto('cerchio', 3, 2, 4), presto('dado', 6, 5, 4)],
    'K-443': ['Ascolta la storia. Cerchia i puntini giusti.', A('Ci sono sette aquiloni. Ne arriva un altro. Quanti sono adesso?', G('aquilone', 7, 30, 4), 8, 7, 6), A('Ci sono sei fragole. Una la mangiamo. Quante sono adesso?', G('fragola', 6, 32, 3), 5, 6, 7), A('Ci sono otto pecore. Ne arriva un’altra. Quante sono adesso?', G('pecora', 8, 32, 4), 9, 8, 7), A('Ci sono cinque libri. Uno lo prestiamo. Quanti sono adesso?', G('libro', 5), 4, 5, 6)],
    'K-368': [FIG, C('Che cosa ha la forma di un cerchio?', null, o('piatto'), o('libro'), o('aquilone')), C('Che cosa ha la forma di un rettangolo?', null, o('porta'), o('palla'), o('orologio')), C('Che cosa ha la forma di un cerchio?', null, o('orologio'), o('porta'), o('scarpa')), C('Che cosa ha la forma di un rettangolo?', null, o('libro'), o('piatto'), o('pera'))],
    'K-046': ['Leggi la riga ad alta voce. Che cosa viene dopo? ' + FIG.slice(9), V('Chi viene dopo nella fila degli animali?', riga('ababa_', 'cavallo', 'pecora', 32), 'pecora cavallo maiale'), V('Che cosa viene dopo nella fila degli strumenti?', riga('aabaab_', 'tamburo', 'chitarra'), 'tamburo chitarra tromba'), V('Che cosa viene dopo nella fila dei vestiti?', riga('ababa_', 'camicia', 'guanto', 32), 'guanto camicia cappello'), V('Che cosa viene dopo nella fila dei giochi?', riga('aabaab_', 'bambola', 'macchinina'), 'bambola macchinina palla')] },
  'year-k-math-end': {
    'K-454': ['Conta le palline scure e quelle chiare, tutte insieme. ' + FIG.slice(9), C('Dove ci sono in tutto sette palline?', null, mix(5, 2), mix(3, 3), mix(6, 2)), C('Dove ci sono in tutto nove palline?', null, mix(6, 3), mix(5, 3), mix(6, 4)), C('Dove ci sono in tutto otto palline?', null, mix(6, 2), mix(4, 3), mix(5, 4)), C('Dove ci sono in tutto dieci palline?', null, mix(6, 4), mix(6, 3), mix(5, 3))],
    'K-451': ['Ascolta la storia. Quanti ne restano? ' + NUM.slice(9), N('Sette anatre nuotano nello stagno. Tre escono dall’acqua. Quante ne restano?', via('anatra', 7, 3), 4, 3, 7), N('Otto pecore sono nel prato. Due tornano nella stalla. Quante ne restano?', via('pecora', 8, 2), 6, 2, 8), N('Sei fragole sono nel piatto. Una la mangiamo. Quante ne restano?', via('fragola', 6, 1), 5, 1, 6), N('Nove macchinine sono sullo scaffale. Due le prendiamo. Quante ne restano?', via('macchinina', 9, 2), 7, 2, 9)],
    'K-135': ['Guarda la bilancia. ' + FIG.slice(9), pesa('Che cosa pesa di più, la macchinina o la banana?', 'macchinina', 'banana', false, 'banana'), pesa('Che cosa pesa di meno, la teiera o il limone?', 'teiera', 'limone', true, 'limone'), pesa('Che cosa pesa di più, la carota o la cipolla?', 'carota', 'cipolla', false, 'cipolla'), pesa('Che cosa pesa di meno, il guanto o il libro?', 'guanto', 'libro', false, 'guanto')],
    'K-823': ['Conta le file. ' + FIG.slice(9), mucchi('Quale strumento abbiamo suonato di più?', [['tamburo', 4], ['chitarra', 2], ['tromba', 3]], 'tamburo'), mucchi('Quale animale abbiamo visto di meno?', [['cane', 3], ['gatto', 5], ['coniglio', 2]], 'coniglio'), mucchi('Quale ortaggio abbiamo raccolto di più?', [['pomodoro', 4], ['carota', 6], ['cipolla', 1]], 'carota'), mucchi('Quale frutto abbiamo mangiato di meno?', [['mela', 5], ['banana', 3], ['pera', 4]], 'banana')],
    'K-139': ['Guarda il cartellino. Dove ci sono i soldi giusti? Cerchiali.', euro('aquilone', 6, [2, 2, 2], [2, 2, 1], [5, 2]), euro('macchinina', 3, [1, 1, 1], [1, 1], [2, 1, 1]), euro('orsetto', 7, [5, 1, 1], [5, 1], [5, 2, 1]), euro('dado', 2, [1, 1], [2, 1], [1, 1, 1])] },
};
/** the last part of every observation: what the child does while the insegnante watches (form A, form B) */
const write = {
  'K-013': [['sassi-pigne', 'Metti insieme i sassi e le pigne e dimmi dove li hai messi.'], ['mattoncini-cucchiai', 'Metti insieme i mattoncini e i cucchiai e dimmi dove li hai messi.']],
  'K-011': [['otto', 'Dammi proprio otto mattoncini dal cesto.'], ['sette', 'Dammi proprio sette pigne dal cesto.']],
  'K-641': [['orsetti', 'C’è una tazza per ogni orsetto? Scoprilo.'], ['bambole', 'C’è un cucchiaio per ogni bambola? Scoprilo.']],
  'K-358': [['casa', 'Costruisci una casa con i pezzi del tangram.'], ['barca', 'Costruisci una barca con i pezzi del tangram.']],
  'K-154': [['pigne', 'Inventa una fila che si ripete, con pigne e sassi.'], ['mattoncini', 'Inventa una fila che si ripete, con mattoncini e cucchiai.']],
  'K-955': [['stanza', 'Cerca tre numeri nella stanza e raccontami che cosa dicono.'], ['scatola', 'Cerca tre numeri nella scatola e raccontami che cosa dicono.']],
  'K-635': [['sei', 'Giochiamo a nascondere sei sassi: prima nascondi tu, poi io.'], ['sette', 'Giochiamo a nascondere sette sassi: prima nascondi tu, poi io.']],
  'K-639': [['orsetti', 'Dividi otto pigne tra due orsetti, tante a uno quante all’altro.'], ['bambole', 'Dividi sei mattoncini tra due bambole, tanti a una quanti all’altra.']],
  'K-180': [['tappeto', 'Quanti piedi è lungo il tappeto? Indovina, poi misura.'], ['panca', 'Quante mani è lunga la panca? Indovina, poi misura.']],
  'K-321': [['oggi', 'Che giorno è oggi? Dimmi quali giorni vengono dopo.'], ['ieri', 'Che giorno era ieri? Dimmi quali giorni vengono dopo.']],
  'K-444': [['scatola', 'Nella scatola ci sono otto palline. Aggiungine tre e dimmi quante sono.'], ['sacchetto', 'Nel sacchetto ci sono nove palline. Aggiungine due e dimmi quante sono.']],
  'K-160': [['percorso-a', 'Gioca con me su un piccolo percorso. Due caselle hanno una sorpresa.'], ['percorso-b', 'Gioca con me su un altro percorso. Le sorprese sono in altri posti.']],
  'K-768': [['quattro', 'Guarda quattro cose. Che cosa è sparito sotto il panno?'], ['altre', 'Guarda altre quattro cose. Che cosa è sparito sotto il panno?']],
};
module.exports = engine({ loc: 'it', name: 'units-math-k', units, year, write });
/** one card moved by hand: without it four of the six right pictures of form B stood in the first place (places.js) */
{ const it = module.exports.SETS['itk-mat-oltre-dieci']['K-627'].B[1]; it.o.push(...it.o.splice(0, 1)); it.r = 2; }

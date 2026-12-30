/**
 * _it-mat-2-misure.js (batch it-mat-2, classe seconda): G2-637 metro and centimetro, estimate and measure · G2-632 the chilogrammo · G2-160 centimetri, metri o chilometri.
 * One thing has one weight in the whole batch: zaino 6 kg, zucca 4, cane 15, bicicletta 12, coniglio 3, tenda 7, sedia 5, lampada 3, gatto 4.
 */
'use strict';
const P2 = require('./_it-mat-2-parti.js');
const { K, th, mid, voce, prob, conta, tavola } = P2;
const { T, W, D, part, lab, card, cols, col, row, text, read, fact, box, eq, choice, lines, note, page, pic, seat } = K;
const VA = (v, max, o) => require('./_da-math-23-art.js').kelloVaaka(v, max, o);
const PAGES = {}, V0 = () => page().v - 1, CM = D.CM;
const O3 = (right, wrong, i = 0) => seat(right, wrong, [0, 2, 1, 2, 0, 1, 1, 0][(V0() + i * 3) % 8]);
/** a ribbon from a to b above a ruler of n cm, at real size */
const sulRighello = (a, b, n, i = 0) => `<div data-im-nastro="${a},${b}"${fact({ t: 'nastro', a, b, n })} style="width:${Math.ceil(n * CM + 16)}px;line-height:0;flex-shrink:0"><div style="padding-left:${Math.round((6 + a * CM) * 10) / 10}px">${D.strip((b - a) * 10, { h: 15, f: ['#F2C14E', '#7DB878', '#E2857B'][i % 3], c: '#6B5A2A' })}</div>${D.ruler(n).replace(new RegExp(`(<text[^>]*? x=")([\\d.]+)("[^>]*>${n}</text>)`), (_, a, x, b) => a + (x - 2.5) + b)}</div>`;
const conv = (L, n = 2, o = {}) => cols(L.map((s, i) => voce(i, () => mid(eq(s, { fs: 20, fact: { t: 'misura' } }), 'flex:1'), { h: o.h || 58 })), n);

/* ------------------------------------------------------------------ G2-637 */
const PM = [
  [['vehicles/truck', 'il camion', 1], ['classroom/ruler', 'il righello', 0], ['classroom/scissors', 'le forbici', 0], ['sachunterricht/it-ambulanza', 'l’ambulanza', 1], ['fruits/banana', 'la banana', 0], ['furniture/bed', 'il letto', 1]],
  [['kitchen tools/spoon', 'il cucchiaio', 0], ['vehicles/bus', 'l’autobus', 1], ['tree/oak', 'l’albero', 1], ['around the house/key', 'la chiave', 0], ['vehicles/sailboat', 'la barca a vela', 1], ['around the house/toothbrush', 'lo spazzolino', 0]],
  [['around the house/refrigerator', 'il frigorifero', 1], ['classroom/eraser', 'la gomma', 0], ['animals/horse', 'il cavallo', 1], ['classroom/pencil', 'la matita', 0], ['At the Supermarket/potato', 'la patata', 0], ['around the house/door', 'la porta', 1]],
  [['ocean life/whale', 'la balena', 1], ['furniture/sofa', 'il divano', 1], ['classroom/book', 'il libro', 0], ['tools/hammer', 'il martello', 0], ['farm animals/cow', 'la mucca', 1], ['fruits/strawberry', 'la fragola', 0]],
  [['kitchen tools/mug', 'la tazza', 0], ['camping/tent', 'la tenda', 1], ['sachunterricht/it-scuola', 'la scuola', 1], ['fruits/apple', 'la mela', 0], ['vehicles/bicycle', 'la bicicletta', 1], ['classroom/crayon', 'il pastello', 0]],
];
const RR = [[12, 8], [9, 13], [7, 11], [10, 6], [13, 5]];
const MC = [
  [['La larghezza del mignolo: 1', 'cm'], ['L’altezza della porta: 2', 'm'], ['L’altezza del banco: 70', 'cm'], ['L’altezza del palo della bandiera: 10', 'm']],
  [['La lunghezza dell’aula: 8', 'm'], ['La lunghezza di una penna: 14', 'cm'], ['L’altezza di una sedia: 80', 'cm'], ['La lunghezza di un autobus: 12', 'm']],
  [['L’altezza di un bicchiere: 10', 'cm'], ['L’altezza di una casa: 9', 'm'], ['La lunghezza di una piscina: 25', 'm'], ['La lunghezza di un piede: 20', 'cm']],
  [['La lunghezza di un’auto: 4', 'm'], ['La larghezza di una strada: 6', 'm'], ['La lunghezza di un cucchiaio: 18', 'cm'], ['La larghezza di un quaderno: 20', 'cm']],
  [['L’altezza di una bottiglia: 30', 'cm'], ['L’altezza di un albero: 15', 'm'], ['La lunghezza di uno spazzolino: 17', 'cm'], ['La lunghezza di un campo da basket: 28', 'm']],
];
const CV = [
  ['1 m 5 cm = [105] cm', '4 m = [400] cm', '265 cm = [2] m [65] cm', '1 m 30 cm = [130] cm'], ['3 m = [300] cm', '1 m 8 cm = [108] cm', '1 m 45 cm = [145] cm', '320 cm = [3] m [20] cm'],
  ['2 m 10 cm = [210] cm', '175 cm = [1] m [75] cm', '5 m = [500] cm', '1 m 2 cm = [102] cm'], ['1 m 60 cm = [160] cm', '2 m = [200] cm', '1 m 9 cm = [109] cm', '430 cm = [4] m [30] cm'], ['6 m = [600] cm', '2 m 25 cm = [225] cm', '150 cm = [1] m [50] cm', '3 m 5 cm = [305] cm'],
];
const NA = [8, 11, 6, 13, 9];
const CF = [['2 m 5 cm [<] 250 cm', '3 m 90 cm [<] 420 cm', '130 cm [=] 1 m 30 cm', '3 m [>] 285 cm'], ['1 m 70 cm [>] 107 cm', '205 cm [=] 2 m 5 cm', '4 m [<] 440 cm', '2 m 60 cm [>] 206 cm'], ['3 m 2 cm [=] 302 cm', '2 m 40 cm [>] 204 cm', '1 m 99 cm [<] 200 cm', '510 cm [>] 5 m 1 cm'], ['500 cm [=] 5 m', '1 m 6 cm [<] 160 cm', '3 m 15 cm [>] 305 cm', '4 m 9 cm [<] 490 cm'], ['2 m 80 cm [<] 300 cm', '410 cm [>] 4 m 1 cm', '1 m 20 cm [=] 120 cm', '6 m [>] 599 cm']];
const ER = [[2, 9, 'Giulia'], [3, 11, 'Omar'], [1, 7, 'Emma'], [4, 12, 'Chen'], [2, 12, 'Blessing']];
const OG = [['la porta: larghezza', 'il tuo passo: lunghezza', 'il tuo zaino: altezza'], ['la lavagna: altezza', 'la tua sedia: altezza', 'il tuo quaderno: larghezza'], ['il banco: lunghezza', 'la finestra: larghezza', 'il tuo astuccio: lunghezza'], ['il cestino: altezza', 'la cattedra: lunghezza', 'il tuo piede: lunghezza'], ['l’armadio: larghezza', 'il banco: altezza', 'il tuo libro: larghezza']];
PAGES['G2-637'] = {
  mode: 'metro', title: 'Metro e centimetro: stimo, poi misuro, classe seconda',
  how: {
    1: 'Apri le braccia o srotola il metro: ecco 1 metro. Il bambino pensa alla cosa vera, non al disegno, e decide: è lunga (o alta) più di 1 metro o meno di 1 metro? Poi legge il righello.',
    2: 'Il bambino immagina la cosa e sceglie metri o centimetri. Poi cambia le misure: in 1 metro ci sono 100 centimetri. Alla fine stima il nastro e lo misura con il suo righello.',
    3: 'Per confrontare due misure conviene scriverle tutte e due in centimetri. Nel secondo esercizio il righello è vero, ma il nastro non comincia dallo zero.',
  },
  need: { 1: 'Un metro da srotolare, se c’è.', 2: 'Un righello.', 3: 'Un righello e un metro.' },
  know: { 1: 'Le figure del foglio sono rimpicciolite: conta la grandezza vera.', 2: 'Il foglio va stampato al 100 %: così il nastro ha la lunghezza giusta. La stima è libera, la misura no.', 3: 'Una misura giusta comincia dallo 0. Se comincia da un altro numero, si contano i centimetri tra l’inizio e la fine.' },
  talk: { 1: 'Quale cosa dell’aula è lunga circa 1 metro?', 2: 'Di quanto era lontana la tua stima?', 3: 'Come si misura con un righello rotto, che comincia dal 3?' },
  fn(lv) {
    if (lv === 1) return { html: [
      part('Nella realtà misura più di 1 metro o meno di 1 metro? Cerchia.', () => cols(th(PM).map(([p, n, y], i) => voce(i, () => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;flex:1;margin-left:-22px">${pic(p, 82)}${text(n, { fs: 17 })}${choice(['più', 'meno'], y ? 'più' : 'meno', { nw: 1, gap: 8, fs: 17, minW: 64, fact: { t: 'metro', n } })}</div>`, { h: 178, top: 1 })), 3)),
      part('Quanto è lungo il nastro? Leggi il righello.', () => col(th(RR).map((b, i) => voce(i, () => sulRighello(0, b, 13, i) + (note(`${b} cm`), row([box(String(b), { w: 48, h: 38, fact: { t: 'nastro', a: 0, b } }), text('cm')], 5)), { h: 84, st: 'gap:8px' })), 9))] };
    if (lv === 2) { const n = th(NA); return { html: [
      part('Metri o centimetri? Cerchia.', () => col(th(MC).map(([s, u], i) => voce(i, () => `<div style="flex:1 1 auto">${text(s, { w: 420 })}</div>` + choice(['m', 'cm'], u, { nw: 1, minW: 56, fact: { t: 'unita', s } }), { h: 52 })), 8)),
      part('Cambia le misure. 1 m = 100 cm.', () => conv(th(CV), 2, { h: 62 })),
      part('Stima la lunghezza del nastro. Poi misura con il righello.', () => { note(`misura: ${n} cm; la stima è libera`); return card(col([`<div data-im-nastro="0,${n}"${fact({ t: 'nastro', a: 0, b: n, solo: 1 })} style="line-height:0">${D.strip(n * 10, { h: 18 })}</div>`, row([text('Stimo'), box(null, { w: 58, h: 38 }), text('cm', { st: 'margin-right:30px' }), text('Misuro'), box(String(n), { w: 58, h: 38, fact: { t: 'nastro', a: 0, b: n } }), text('cm')], 8)], 14), { h: 104 }); })] }; }
    const [a, b, who] = th(ER);
    return { html: [
      part('Confronta. Scrivi <, > oppure =.', () => cols(th(CF).map((s, i) => voce(i, () => mid(eq(s, { fs: 18, plain: 1, w: 40, fact: { t: 'confronto' } }), 'flex:1'), { h: 64, st: 'padding:8px 4px;gap:0' })), 2)),
      part(`${who} dice: «Il nastro è lungo ${b} cm.» Che cosa non va? Cerchia.`, () => [card(mid(sulRighello(a, b, 14), 'width:100%'), { h: 84 }), row([choice(O3('il nastro non parte da 0', ['il righello è troppo corto', 'mancano dei numeri']), 'il nastro non parte da 0', { stack: 1, fs: 17, fact: { t: 'errore', a, b } }), row([text('Il nastro è lungo'), conta(b - a, 'cm', { fact: { t: 'nastro', a, b } })], 8)], 46)]),
      part('Adesso misura tu. Prima stima, poi usa il metro.', () => { note('misure proprie; la stima e la misura possono essere diverse'); return mid(tavola([['', 'stimo', 'misuro'], ...th(OG).map((x) => [x, '[?]', '[?]'])], { w: [270, 170, 170], h: 42, h0: 32, fs: 18, left: 1 })); })] };
  },
};

/* ------------------------------------------------------------------ G2-632 */
const F = { mela: ['fruits/apple', 'la mela'], piuma: ['easter/feather', 'la piuma'], gatto: ['animals/cat', 'il gatto'], cane: ['animals/dog', 'il cane'], bambola: ['toys/doll', 'la bambola'], gomma: ['classroom/eraser', 'la gomma'], matita: ['classroom/pencil', 'la matita'], libro: ['classroom/book', 'il libro'], zucca: ['vegetables/pumpkin', 'la zucca'], fragola: ['fruits/strawberry', 'la fragola'], palla: ['toys/ball', 'la palla'], tamburo: ['music/drum', 'il tamburo'], patata: ['At the Supermarket/potato', 'la patata'], trenino: ['toys/train', 'il trenino'], pane: ['At the Supermarket/bread', 'il pane'], coniglio: ['animals/rabbit', 'il coniglio'], chiave: ['around the house/key', 'la chiave'], martello: ['tools/hammer', 'il martello'], arancia: ['fruits/orange', 'l’arancia'], zaino: ['classroom/backpack', 'lo zaino'], quaderno: ['classroom/notebook', 'il quaderno'], spazzolino: ['around the house/toothbrush', 'lo spazzolino'], tazza: ['kitchen tools/mug', 'la tazza'], bicicletta: ['vehicles/bicycle', 'la bicicletta'], tenda: ['camping/tent', 'la tenda'], sedia: ['classroom/chair', 'la sedia'], lampada: ['around the house/lamp', 'la lampada'] };
// left, right, which side goes down
const BI = [[['mela', 'piuma', 0], ['gatto', 'cane', 1], ['bambola', 'gomma', 0]], [['matita', 'libro', 1], ['zucca', 'fragola', 0], ['palla', 'tamburo', 1]], [['patata', 'fragola', 0], ['trenino', 'matita', 0], ['gomma', 'libro', 1]], [['mela', 'zucca', 1], ['coniglio', 'cane', 1], ['martello', 'chiave', 0]], [['arancia', 'fragola', 0], ['quaderno', 'zaino', 1], ['spazzolino', 'tazza', 1]]];
const SC = [[6, 2, 7], [3, 8, 6], [9, 4, 2], [2, 7, 4], [8, 3, 6]];
const CK = [['Un litro di latte pesa', 'circa 1 kg'], ['Una bicicletta pesa', 'più di 5 kg'], ['Un pacco di zucchero pesa', 'circa 1 kg'], ['Una mela pesa', 'meno di 1 kg'], ['Una bambina di sette anni pesa', 'più di 5 kg']];
const PE = [[['zaino', [5, 1]], ['cane', [10, 5]], ['zucca', [2, 2]]], [['bicicletta', [10, 2]], ['coniglio', [2, 1]], ['tenda', [5, 2]]], [['gatto', [2, 2]], ['zaino', [5, 1]], ['lampada', [2, 1]]], [['gatto', [2, 2]], ['tenda', [5, 2]], ['bicicletta', [10, 2]]], [['cane', [10, 5]], ['gatto', [2, 2]], ['coniglio', [2, 1]]]];
const CA = [['8 kg + 7 kg = [15] kg', '35 kg − 11 kg = [24] kg'], ['26 kg − 9 kg = [17] kg', '14 kg + 30 kg = [44] kg'], ['30 kg + 25 kg = [55] kg', '60 kg − 18 kg = [42] kg'], ['60 kg − 20 kg = [40] kg', '17 kg + 9 kg = [26] kg'], ['12 kg + 19 kg = [31] kg', '50 kg − 6 kg = [44] kg']];
const PP = [['Una pecora pesa 45 kg. Il suo agnello pesa 8 kg. Quanto pesano insieme?', '45 + 8 = 53'], ['Una cassetta piena di mele pesa 18 kg. La cassetta vuota pesa 2 kg. Quanto pesano le mele?', '18 − 2 = 16'], ['Il giardiniere compra 2 sacchi di terra. Ogni sacco pesa 20 kg. Quanto pesano insieme?', '20 + 20 = 40'], ['Un sacco di farina pesa 25 kg. Il fornaio ne usa 11 kg. Quanti chilogrammi restano?', '25 − 11 = 14'], ['Un vaso con la pianta e la terra pesa 14 kg. Il vaso vuoto pesa 5 kg. Quanto pesano la pianta e la terra?', '14 − 5 = 9']];
const FA = [[9, 4, 19, 16], [13, 8, 18, 4], [8, 14, 6, 17], [12, 9, 20, 11], [17, 3, 14, 8]];
const TR = [
  ['Il gatto pesa 4 kg. Il cagnolino pesa 2 kg in più del gatto. Il coniglio pesa 1 kg in meno del gatto.', [['il cagnolino', 6], ['il coniglio', 3], ['tutti e tre insieme', 13]]],
  ['Lo zaino pesa 6 kg. La tenda pesa 1 kg in più dello zaino. La lampada pesa 3 kg in meno dello zaino.', [['la tenda', 7], ['la lampada', 3], ['tutte e tre le cose insieme', 16]]],
  ['La sedia pesa 5 kg. La bicicletta pesa 7 kg in più della sedia. La lampada pesa 2 kg in meno della sedia.', [['la bicicletta', 12], ['la lampada', 3], ['tutte e tre le cose insieme', 20]]],
  ['La zucca pesa 4 kg. L’anguria pesa 3 kg in più della zucca. Il melone pesa 2 kg in meno della zucca.', [['l’anguria', 7], ['il melone', 2], ['tutti e tre insieme', 13]]],
  ['La tenda pesa 7 kg. La borsa pesa 2 kg in più della tenda. Il sacco a pelo pesa 5 kg in meno della tenda.', [['la borsa', 9], ['il sacco a pelo', 2], ['tutte e tre le cose insieme', 18]]],
];
const UG = [['1 kg di piume', '1 kg di mele'], ['1 kg di chiodi', '1 kg di paglia'], ['1 kg di pane', '1 kg di sassi'], ['1 kg di ferro', '1 kg di cotone'], ['1 kg di foglie', '1 kg di patate']];
/** the weights of the class: a brass weight with its number */
const peso = (kg, h = 58) => K.svg(56, 60, `<path d="M20 12 a8 8 0 1 1 16 0 L36 18 H20 Z" fill="#E7C262" stroke="#8A6A1E" stroke-width="2"/><path d="M12 18 H44 L50 57 H6 Z" fill="#E7C262" stroke="#8A6A1E" stroke-width="2.2" stroke-linejoin="round"/>` + K.tx(28, 45, String(kg), 19) + K.tx(28, 55, 'kg', 10), { px: h * 56 / 60 });
/** which weights make n: all ways with 10, 5, 2, 2, 1 */
const modi = (n) => { const Wt = [10, 5, 2, 2, 1], out = new Set(); for (let m = 1; m < 32; m++) { const s = Wt.filter((_, i) => m >> i & 1); if (s.reduce((a, b) => a + b, 0) === n) out.add(s.join(' + ')); } return [...out]; };
PAGES['G2-632'] = {
  mode: 'chilo', title: 'Il chilogrammo: peso e confronto, classe seconda',
  how: {
    1: 'Prendi in mano un litro di latte: pesa circa 1 chilogrammo. Sulla bilancia a due piatti la cosa più pesante va giù. Poi il bambino legge dove si ferma la lancetta.',
    2: 'Se i due piatti sono alla stessa altezza, la bilancia è in equilibrio: la cosa pesa quanto i pesi. Il bambino somma i pesi.',
    3: 'Il bambino sceglie i pesi per arrivare al numero giusto. Ogni peso si può usare una volta sola. Poi legge il problema e scrive un peso alla volta.',
  },
  need: { 1: 'Un litro di latte o un pacco di zucchero da tenere in mano, se c’è.' },
  know: { 1: 'Grande non vuol dire pesante: una cosa grande può essere leggera.', 2: 'Chilogrammo si scrive in breve kg, senza punto.', 3: 'Un chilogrammo è sempre un chilogrammo: di piume o di mele il peso è lo stesso, cambia lo spazio che occupa.' },
  talk: { 1: 'Che cosa pesa circa 1 chilogrammo a casa vostra?', 2: 'Come facciamo a pesare qualcosa che sta dentro una cassetta?', 3: 'Perché un sacco con 1 kg di piume è così grande?' },
  fn(lv) {
    if (lv === 1) { const [s, k] = th(CK); return { html: [
      part('Che cosa pesa di più? Guarda la bilancia e cerchia.', () => cols(th(BI).map(([a, b, d], i) => { const l = lab(i), O = [F[a][1], F[b][1]]; return card(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%"><div style="align-self:flex-start;height:20px">${l}</div>${D.roberval(F[a][0], F[b][0], d ? 1 : -1, K.src, { w: 200, h: 146, pic: 62 })}${choice(O, O[d], { stack: 1, fs: 17, fact: { t: 'bilancia', d: d ? 'r' : 'l' } })}</div>`, { h: 292 }); }), 3)),
      part('Quanti chilogrammi? Leggi la bilancia.', () => cols(th(SC).map((v, i) => voce(i, () => `<div style="line-height:0">${VA(v, 10, { w: 112 })}</div>` + (note(`${v} kg`), row([box(String(v), { w: 42, fact: { t: 'lancetta', v } }), text('kg', { fs: 17 })], 4)), { h: 160, st: 'gap:3px;padding:6px 5px' })), 3)),
      part(`Quanto pesa? ${s} …`, () => row([choice(['meno di 1 kg', 'circa 1 kg', 'più di 5 kg'], k, { gap: 14, fact: { t: 'circa', s } })], 0, 'padding-left:36px'))] }; }
    if (lv === 2) { const [t, o] = th(PP); return { html: [
      part('La bilancia è in equilibrio. Quanto pesa?', () => cols(th(PE).map(([k, w], i) => { const l = lab(i), s = w.reduce((a, b) => a + b, 0); note(`${F[k][1]}: ${w.join(' + ')} = ${s} kg`); return card(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%"><div style="align-self:flex-start;height:20px">${l}</div>${D.roberval(F[k][0], w.map((kg) => ({ kg, s: w.length > 2 ? 24 : 29 })), 0, K.src, { w: 208, h: 152, pic: 68 })}${text(F[k][1], { fs: 17 })}${row([box(String(s), { w: 54, fact: { t: 'pesi', w } }), text('kg')], 6)}</div>`, { h: 286 }); }), 3)),
      part('Calcola.', () => conv(th(CA), 2, { h: 66 })),
      part('Leggi, scrivi l’operazione e rispondi.', () => prob(null, t, () => [row([eq(o.replace(/^(\d+) (.) (\d+) = (\d+)$/, '[$1] [$2] [$3] = [$4]')), conta(o.split(' = ')[1], 'kg', { pre: 'Risposta:', fact: { t: 'testo' } })], 34)], { h: 146, gap: 18 }))] }; }
    const [t, R] = th(TR), [u, w] = th(UG);
    return { html: [
      part('Quali pesi metti sulla bilancia? Usa ogni peso una volta sola. Scrivi l’addizione.', () => [card(row([10, 5, 2, 2, 1].map((x) => peso(x)), 26, 'justify-content:center;width:100%'), { h: 76, attr: 'data-im-pesi="10,5,2,2,1"' }), cols(th(FA).map((n, i) => voce(i, () => { const m = modi(n); note(`${n} kg = ${m.join(' oppure ')}`); return row([text(`${n} kg =`, { w: 66 }), `<div data-im-write="1"${fact({ t: 'fai', n })} style="width:200px;border-bottom:2px solid ${T.inkSoft};height:32px"></div>`], 6); }, { h: 56 })), 2)]),
      part('Leggi e calcola.', () => prob(null, t, () => { const uno = ([n, k]) => row([text(`${n}:`), box(String(k), { w: 50, fact: { t: 'testo' } }), text('kg')], 6); note(R.map(([n, k]) => `${n} ${k} kg`).join(', ')); return [row(R.slice(0, 2).map(uno), 40), uno(R[2])]; }, { h: 158, gap: 10 })),
      part(`Che cosa pesa di più: ${u} o ${w}?`, () => { const O = [u, w, 'hanno lo stesso peso']; return [row([choice(V0() % 2 ? [O[2], O[0], O[1]] : O, 'hanno lo stesso peso', { gap: 12, fact: { t: 'uguale' } })], 0, 'padding-left:36px'), lines(1, 'Perché', 'perché: pesano tutti e due 1 kg', W, 38)]; }),
      part('Scrivi tre cose della classe, dalla più leggera alla più pesante.', () => { note('libera, per esempio: gomma, libro, banco'); return row([0, 1, 2].map(() => `<div data-im-free="1" data-im-write="1" style="width:205px;border-bottom:2px solid ${T.inkSoft};height:36px"></div>`), 30); })] };
  },
};

/* ------------------------------------------------------------------ G2-160 */
const UN = [
  [['La lunghezza di una matita', 'cm'], ['L’altezza di un albero', 'm'], ['La distanza da una città all’altra', 'km'], ['La larghezza di un quaderno', 'cm'], ['La lunghezza di un campo da calcio', 'm']],
  [['La lunghezza di un fiume', 'km'], ['La lunghezza di un cucchiaio', 'cm'], ['La lunghezza della palestra', 'm'], ['L’altezza di una casa', 'm'], ['La larghezza di una mano', 'cm']],
  [['L’altezza di un bicchiere', 'cm'], ['La lunghezza di un’autostrada', 'km'], ['La lunghezza di un treno', 'm'], ['La lunghezza di uno spazzolino', 'cm'], ['La larghezza di una strada', 'm']],
  [['La lunghezza di una nave', 'm'], ['La lunghezza di un piede', 'cm'], ['La larghezza di un libro', 'cm'], ['La distanza dalla Terra alla Luna', 'km'], ['L’altezza di un campanile', 'm']],
  [['La distanza da Milano a Roma', 'km'], ['L’altezza di una tazza', 'cm'], ['La lunghezza di una piscina', 'm'], ['La lunghezza di una gomma', 'cm'], ['La lunghezza di un camion', 'm']],
];
const U1 = [['2 m = [200] cm', '1 m 50 cm = [150] cm'], ['3 m = [300] cm', '1 m 20 cm = [120] cm'], ['5 m = [500] cm', '1 m 80 cm = [180] cm'], ['4 m = [400] cm', '1 m 10 cm = [110] cm'], ['6 m = [600] cm', '1 m 40 cm = [140] cm']];
const U2 = [
  ['1 m 46 cm = [146] cm', '3 m 8 cm = [308] cm', '2 m 70 cm = [270] cm', '235 cm = [2] m [35] cm', '190 cm = [1] m [90] cm', '406 cm = [4] m [6] cm'], ['2 m 13 cm = [213] cm', '1 m 4 cm = [104] cm', '5 m 50 cm = [550] cm', '168 cm = [1] m [68] cm', '340 cm = [3] m [40] cm', '209 cm = [2] m [9] cm'],
  ['1 m 77 cm = [177] cm', '4 m 5 cm = [405] cm', '3 m 60 cm = [360] cm', '224 cm = [2] m [24] cm', '580 cm = [5] m [80] cm', '103 cm = [1] m [3] cm'], ['3 m 29 cm = [329] cm', '2 m 7 cm = [207] cm', '1 m 90 cm = [190] cm', '152 cm = [1] m [52] cm', '420 cm = [4] m [20] cm', '301 cm = [3] m [1] cm'],
  ['2 m 48 cm = [248] cm', '1 m 2 cm = [102] cm', '4 m 10 cm = [410] cm', '316 cm = [3] m [16] cm', '270 cm = [2] m [70] cm', '508 cm = [5] m [8] cm'],
];
const KM = [['2 km = [2.000] m', '3.000 m = [3] km'], ['4 km = [4.000] m', '2.000 m = [2] km'], ['3 km = [3.000] m', '5.000 m = [5] km'], ['5 km = [5.000] m', '4.000 m = [4] km'], ['6 km = [6.000] m', '2.000 m = [2] km']];
const U3 = [['2 m 90 cm [=] 290 cm', '5 m 44 cm [<] 634 cm', '1 m 75 cm [<] 265 cm', '3 m 5 cm [>] 300 cm'], ['1 m 8 cm [<] 180 cm', '4 m 30 cm [>] 403 cm', '270 cm [=] 2 m 70 cm', '6 m [>] 595 cm'], ['340 cm [>] 3 m 4 cm', '2 m 15 cm [=] 215 cm', '1 m 99 cm [<] 210 cm', '5 m 6 cm [<] 560 cm'], ['1 m 50 cm [>] 105 cm', '402 cm [=] 4 m 2 cm', '3 m 80 cm [<] 400 cm', '2 m 11 cm [>] 201 cm'], ['5 m [<] 505 cm', '1 m 25 cm [=] 125 cm', '260 cm [>] 2 m 6 cm', '3 m 45 cm [<] 354 cm']];
const Q1 = [['Un nastro è lungo 2 m. Ne taglio 60 cm. Quanto resta?', 140], ['Una corda è lunga 3 m. Ne taglio 50 cm. Quanto resta?', 250], ['Un tubo è lungo 2 m. Il giardiniere ne taglia 30 cm. Quanto resta?', 170], ['Una fila di mattoncini è lunga 1 m. Emma aggiunge 45 cm. Quanto è lunga adesso?', 145], ['Un’asse di legno è lunga 3 m. Il falegname ne taglia 80 cm. Quanto resta?', 220]];
const Q2 = [['Per andare a scuola faccio 1 km, e 1 km per tornare. Quanti metri sono?', '2.000', '1 km + 1 km = 2 km'], ['La mamma di Chen corre 3 giri del parco. Ogni giro è lungo 1 km. Quanti metri corre?', '3.000', '3 giri da 1 km = 3 km'], ['Leonardo fa 2 km in bicicletta e 1 km a piedi. Quanti metri fa in tutto?', '3.000', '2 km + 1 km = 3 km'], ['Il sentiero fino al rifugio è lungo 5 km. Ne abbiamo già fatti 3. Quanti metri mancano?', '2.000', '5 km − 3 km = 2 km'], ['Dal paese al lago ci sono 2 km. Andiamo e torniamo a piedi. Quanti metri sono?', '4.000', '2 km + 2 km = 4 km']];
PAGES['G2-160'] = {
  mode: 'unita', title: 'Centimetri, metri o chilometri? Scelgo la misura',
  how: {
    1: 'Per le cose piccole usiamo i centimetri, per la stanza e il cortile i metri, per i viaggi i chilometri. Il bambino immagina la cosa vera e cerchia la misura.',
    2: 'In 1 metro ci sono 100 centimetri. In 235 centimetri ci sono 2 metri interi e restano 35 centimetri. In 1 chilometro ci sono 1.000 metri.',
    3: 'Prima il bambino scrive le due misure in centimetri, poi le confronta. Nei problemi disegna la strada o il nastro: aiuta a capire che cosa si toglie e che cosa si aggiunge.',
  },
  need: { 1: 'Un metro da srotolare, se c’è.' },
  know: { 1: 'Tutte e tre sono misure di lunghezza: cambia la grandezza dell’unità di misura.', 2: '3 m 8 cm sono 308 cm: lo zero tiene il posto delle decine.', 3: 'Il resto si può scrivere in due modi, per esempio 140 cm oppure 1 m 40 cm.' },
  talk: { 1: 'Quale strada conoscete che è lunga circa 1 chilometro?', 2: 'Perché non misuriamo l’aula in chilometri?', 3: 'Perché 3 m 5 cm non è uguale a 350 cm?' },
  fn(lv) {
    if (lv === 1) return { html: [
      part('Centimetri, metri o chilometri? Cerchia la misura giusta.', () => col(th(UN).map(([s, u], i) => voce(i, () => `<div style="flex:1 1 auto">${text(s, { w: 340 })}</div>` + choice(['cm', 'm', 'km'], u, { nw: 1, minW: 62, gap: 14, fact: { t: 'unita', s } }), { h: 82 })), 12)),
      part('Quanti centimetri? 1 m = 100 cm.', () => conv(th(U1), 2, { h: 82 }))] };
    if (lv === 2) return { html: [
      part('Quanti centimetri sono? 1 m = 100 cm.', () => conv(th(U2).slice(0, 3), 1, { h: 65 })),
      part('Quanti metri e quanti centimetri?', () => cols(th(U2).slice(3).map((s, i) => voce(i, () => mid(eq(s, { fs: 20, fact: { t: 'misura' } }), 'flex:1'), { h: 65 })), 1)),
      part('Metri e chilometri. 1 km = 1.000 m.', () => conv(th(KM), 2, { h: 66 }))] };
    const [t, c] = th(Q1), [t2, m, w] = th(Q2);
    return { html: [
      part('Confronta. Scrivi <, > oppure =.', () => cols(th(U3).map((s, i) => voce(i, () => mid(eq(s, { fs: 20, plain: 1, w: 42, fact: { t: 'confronto' } }), 'flex:1'), { h: 64 })), 2)),
      part('Leggi e rispondi.', () => [prob(0, t, () => { note(`${c} cm = ${Math.floor(c / 100)} m ${c % 100} cm`); return [row([box(String(Math.floor(c / 100)), { w: 54, fact: { t: 'testo' } }), text('m'), box(String(c % 100), { w: 58, fact: { t: 'testo' } }), text('cm')], 8)]; }, { h: 154, gap: 16 }), prob(1, t2, () => { note(`${w} = ${m} m`); return [row([box(m, { w: 96, fact: { t: 'testo' } }), text('metri')], 8)]; }, { h: 154, gap: 16 })]),
      part('Che cosa puoi misurare in chilometri? Scrivi due esempi.', () => lines(1, '', 'per esempio: una strada, un viaggio in treno, un fiume', W, 38))] };
  },
};
module.exports = { PAGES, sulRighello, modi, F };
void read;

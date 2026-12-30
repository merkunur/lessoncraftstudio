/**
 * _it-mat-2-calcolo.js (batch it-mat-2, classe seconda): G2-168 the addition table both ways · G1-440 amici del 100 · G2-635 my strategy and yours ·
 * G1-923 the riporto · G2-973 names of the numbers of an operation · G2-145 mixed tables.
 */
'use strict';
const P2 = require('./_it-mat-2-parti.js');
const { K, INK, th, mid, voce, griglia, nome, riga, prob, conta, siNo, vf, colonna, tavola, dice, op, letta } = P2;
const { T, W, part, lab, card, cols, col, row, text, read, fact, box, eq, choice, lines, svg, tx, deal, spots, pick, mix, note, page } = K;
const PAGES = {};

/* ------------------------------------------------------------------ G2-168 */
const DOPPI = [[9, 2], [8, 3], [7, 4], [6, 5], [9, 3], [8, 4], [7, 5], [9, 4], [8, 5], [7, 6], [9, 5], [8, 6], [9, 6], [8, 7], [9, 7], [9, 8]];
const TAV = [[6, 9, 16, 9], [7, 8, 16, 7], [5, 8, 15, 8], [9, 7, 12, 7], [6, 8, 16, 9]];   // sum to read (a + b), then s − b
const L3T = [
  { r: [6, 7, 8], c: [5, 7, 9], miss: ['0,1', '1,0', '1,2', '2,1'], hid: 'r1', n: 14, dice: ['9 + 6 = 15', '15 − 9', 1] },
  { r: [5, 6, 9], c: [4, 6, 8], miss: ['0,2', '1,1', '2,0', '2,2'], hid: 'c1', n: 13, dice: ['8 + 7 = 15', '8 − 7', 0] },
  { r: [4, 7, 9], c: [3, 8, 9], miss: ['0,0', '0,2', '1,1', '2,1'], hid: 'r0', n: 15, dice: ['9 + 6 = 15', '15 − 6', 1] },
  { r: [3, 5, 8], c: [6, 7, 9], miss: ['0,1', '1,1', '2,0', '2,2'], hid: 'c2', n: 12, dice: ['9 + 4 = 13', '13 + 4', 0] },
  { r: [6, 8, 9], c: [4, 5, 8], miss: ['0,0', '1,1', '1,2', '2,0'], hid: 'r2', n: 16, dice: ['9 + 3 = 12', '12 − 3', 1] },
];
const NOMI5 = ['Giulia', 'Amir', 'Sofia', 'Leonardo', 'Aisha'];
PAGES['G2-168'] = {
  mode: 'avanti', title: 'La tabella dell’addizione avanti e indietro',
  how: {
    1: 'Prima leggiamo insieme la somma. Con gli stessi tre numeri il bambino completa le due sottrazioni. Nella tabella mette un dito sulla riga e uno sulla colonna: dove si incontrano c’è la somma. Per la sottrazione parte dal numero dentro la tabella e torna al bordo.',
    2: 'Il bambino cerca il numero che manca pensando alla somma. Se è in difficoltà, usa la tabella dell’addizione della classe. Nell’esercizio 2 gli stessi tre numeri danno due addizioni e due sottrazioni.',
    3: 'Nella tabella manca anche un numero sul bordo: si trova con un numero già scritto nella stessa riga o nella stessa colonna. Le uguaglianze dell’esercizio 2 si possono controllare a coppie.',
  },
  need: 'La tabella dell’addizione della classe, se c’è.',
  know: 'Addizione e sottrazione sono operazioni inverse: chi conosce 8 + 6 = 14 conosce anche 14 − 6 e 14 − 8.',
  talk: { 1: 'Come si trova una sottrazione nella tabella dell’addizione?', 2: 'Quale numero hai trovato più in fretta? Come hai fatto?', 3: 'Quali numeri della tabella sono uguali? Perché?' },
  fn(lv) {
    if (lv === 1) {
      const [a, b, s, x] = th(TAV), R = [5, 6, 7, 8, 9], x1 = x + 1 > 9 ? x - 1 : x + 1, due = [[a, b], [b - 2, a], [x, s - x], [x1, s + 1 - x1]].map((q) => [...q].sort().join());
      // a sum that stands printed in exercise 1 is never asked in exercise 2
      const L = deal([...DOPPI, [6, 3], [7, 3], [6, 4], [5, 4]].filter((q) => !due.includes([...q].sort().join())), 4, 'tre');
      return { html: [part('Guarda la somma. Completa le due sottrazioni con gli stessi numeri.', () => griglia(L, ([p, q]) => col([op(`${p} + ${q} = ${p + q}`), eq(`${p + q} − ${p} = [${q}]`), eq(`${p + q} − ${q} = [${p}]`)], 7), 2, { h: 150, st: 'padding-left:22px;gap:26px' })),
        part('Cerca nella tabella e completa.', () => row([tavola([['+', ...R], ...R.map((r) => [r, ...R.map((c) => r + c)])], { w: [52], h: 40, fact: { t: 'tab', r: R, c: R } }), col([[a, b], [b - 2, a], [s, x], [s + 1, x1]].map(([p, q], i) => row([lab(i), eq(i < 2 ? `${p} + ${q} = [${p + q}]` : `${p} − ${q} = [${p - q}]`)], 8)), 15)], 44))] };
    }
    if (lv === 2) {
      const L = deal(DOPPI, 11, 'manca'), G = [([a, b]) => `${a} + [${b}] = ${a + b}`, ([a, b]) => `[${b}] + ${a} = ${a + b}`, ([a, b]) => `${a + b} = ${b} + [${a}]`, ([a, b]) => `${b} + [${a}] = ${a + b}`, ([a, b]) => `[${a}] + ${b} = ${a + b}`, ([a, b]) => `${a + b} = [${b}] + ${a}`, ([a, b]) => `${a} + [${b}] = ${a + b}`, ([a, b]) => `[${a}] + ${b} = ${a + b}`, ([a, b]) => `${a + b} = ${a} + [${b}]`, ([a, b]) => `[${b}] + ${a} = ${a + b}`], O = deal([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 10, 'forme'), [p, q] = L[10], s = p + q;
      return { html: [part('Scrivi il numero che manca.', () => griglia(L.slice(0, 10), (x, i) => mid(eq(G[O[i]](x), { fs: 22 }), 'flex:1'), 2, { h: 72 })),
        part(`Scrivi due addizioni e due sottrazioni con i numeri ${q}, ${p} e ${s}.`, () => cols([`[${p}] [+] [${q}] = [${s}]`, `[${q}] [+] [${p}] = [${s}]`, `[${s}] [−] [${p}] = [${q}]`, `[${s}] [−] [${q}] = [${p}]`].map((x) => card(mid(eq(x), 'flex:1'), { h: 72 })), 2))], key: 'L’ordine delle quattro operazioni può cambiare.' };
    }
    const d = th(L3T), [side, k] = [d.hid[0], +d.hid[1]], cell = (i, j) => (d.miss.includes(`${i},${j}`) ? `[${d.r[i] + d.c[j]}]` : d.r[i] + d.c[j]), H = (s, i, x) => (side === s && k === i ? `[${x}]` : x), n = d.n;
    // four different pairs for each number
    const [y1, y2] = { 12: [9, 7], 13: [9, 7], 14: [9, 11], 15: [11, 12], 16: [9, 11] }[n], S6 = [`10 + [${n - 10}] = ${n}`, `[${n - y1}] + ${y1} = ${n}`, `8 + [${n - 8}] = ${n}`, `[${n - y2}] + ${y2} = ${n}`, `20 − [${20 - n}] = ${n}`, `19 − [${19 - n}] = ${n}`], nm = th(NOMI5), [so, al, yes] = d.dice;
    return { html: [part('Completa la tabella. Un numero manca anche sul bordo.', () => { const h = tavola([['+', ...d.c.map((c, j) => H('c', j, c))], ...d.r.map((r, i) => [H('r', i, r), ...d.c.map((_, j) => cell(i, j))])], { w: [92], h: 60, fs: 22, fact: { t: 'tab', r: d.r, c: d.c, gap: d.miss, hid: d.hid } }); note(`numero sul bordo: ${side === 'r' ? d.r[k] : d.c[k]}`); d.r.forEach((r, i) => note(`riga ${r === 8 ? 'dell’' : 'del '}${r}: ${d.c.map((c) => r + c).join(', ')}`)); return mid(h); }),
      part(`Fai sempre ${n}: trova il numero che manca.`, () => griglia(S6, (x) => mid(eq(x, { fs: 22 }), 'flex:1'), 2, { h: 68 })),
      part(`${nm} dice: «So che ${so}. Allora so subito anche ${al}.» Ha ragione?`, () => row([siNo(yes, { key: yes ? 'sì' : 'no', fact: { t: 'inversa', so, al } }), lines(1, 'Perché', yes ? 'perché: con gli stessi tre numeri si fanno due addizioni e due sottrazioni' : `perché: ${al} è un’altra operazione, con un altro risultato; la somma aiuta con ${so.split(' = ')[1]} − ${so.split(' ')[0]} e ${so.split(' = ')[1]} − ${so.split(' ')[2]}`, 500)], 18))] };
  },
};

/* ------------------------------------------------------------------ G1-440: number bonds, the missing number in a dashed circle */
/** 100 above, two numbers below; miss = 0 left, 1 right */
const legame = (a, miss, px = 150) => { const b = miss ? [a, 100 - a] : [100 - a, a], C = [[36, 104], [124, 104]]; return svg(160, 142, `<path d="M80 34 L36 104 M80 34 L124 104" stroke="${T.inkSoft}" stroke-width="3"/><circle cx="80" cy="34" r="31" fill="${T.tealSoft}" stroke="${T.teal}" stroke-width="2.4"/>${tx(80, 42, '100', 23)}` + C.map(([x, y], i) => (i === miss ? `<circle cx="${x}" cy="${y}" r="32" fill="#FFFFFF" stroke="${T.coral}" stroke-width="3" stroke-dasharray="7 5" data-im-key="${b[i]}"/>` : `<circle cx="${x}" cy="${y}" r="31" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>${tx(x, y + 8, String(b[i]), 24)}`)).join(''), { px, attr: ` data-im-bond="${b[1 - miss]}"`, fact: { t: 'amico', a: b[1 - miss] } }); };
/** ten tens, k of them coloured */
const barra = (k, w = 190) => svg(202, 30, Array.from({ length: 10 }, (_, i) => `<rect x="${1 + i * 20}" y="2" width="20" height="26" fill="${i < k ? '#7FA8C9' : '#FFFFFF'}" stroke="${INK}" stroke-width="1.8"/>`).join(''), { px: w, attr: ` data-im-tens="${k}"` });
const A1 = [[10, 80, 30, 60, 50], [90, 20, 70, 40, 50], [30, 60, 10, 50, 20], [70, 80, 40, 10, 50], [20, 90, 60, 50, 70]];
const COPPIE = [[[20, 50, 80, 60], [90, 30, 10, 40], [70, 50, 20, 30]], [[60, 10, 70, 40], [50, 20, 90, 80], [30, 70, 60, 10]], [[40, 90, 20, 10], [80, 30, 50, 70], [60, 40, 80, 30]], [[30, 60, 50, 70], [20, 10, 80, 40], [90, 40, 30, 60]], [[80, 70, 40, 20], [60, 90, 30, 10], [50, 60, 20, 40]]];
// the ten pairs of friends that end in 0 or 5: eight in exercise 1, the other two in the problems, so nothing can be copied
const A2 = [[5, 85, 35, 70, 45, 75, 20, 50], [15, 55, 75, 40, 5, 65, 90, 50], [95, 25, 45, 10, 85, 35, 60, 50], [65, 15, 5, 80, 55, 75, 30, 50], [35, 95, 20, 50, 15, 70, 45, 10]];
const PG = [
  ['Un libro ha 100 pagine. Aisha è arrivata a pagina 90. Quante pagine deve ancora leggere?', 10, 'pagine', 'In un cinema ci sono 100 posti. 60 posti sono occupati. Quanti posti sono liberi?', 40, 'posti'],
  ['Un puzzle ha 100 pezzi. Mattia ne ha già messi 70. Quanti pezzi mancano?', 30, 'pezzi', 'Una corda è lunga 100 cm. Ne taglio 20 cm. Quanti centimetri restano?', 80, 'cm'],
  ['La maestra ha 100 fogli. Ne usa 80. Quanti fogli restano?', 20, 'fogli', 'Un album ha 100 figurine. Omar ne ha già 70. Quante gliene mancano?', 30, 'figurine'],
  ['Il treno ha 100 posti. Ci sono 60 persone. Quanti posti sono liberi?', 40, 'posti', 'Emma vuole fare 100 salti con la corda. Ne ha fatti 10. Quanti ne mancano?', 90, 'salti'],
  ['Una scatola contiene 100 graffette. Ne prendo 25. Quante graffette restano?', 75, 'graffette', 'La gita è lunga 100 km. Il pullman ha già fatto 60 km. Quanti chilometri mancano?', 40, 'km'],
];
// exercise 2: the claim, then the number asked: after a false claim the right friend, after a true one the friend of the next number
const A3 = [[[47, 12, 32, 63], [38, 72, 38], [25, 35, 40]], [[53, 29, 81, 16], [64, 36, 65], [15, 45, 40]], [[34, 67, 82, 49], [57, 53, 57], [30, 25, 45]], [[76, 28, 53, 41], [26, 74, 27], [55, 15, 30]], [[28, 84, 37, 43], [83, 27, 83], [20, 65, 15]]];
PAGES['G1-440'] = {
  mode: 'cento', title: 'Amici del 100',
  how: {
    1: 'La barra ha 10 pezzi: ogni pezzo è una decina. Il bambino conta le decine bianche e scrive il numero nel cerchio tratteggiato. Poi cerca nelle file le due decine che insieme fanno 100.',
    2: 'Il bambino arriva prima alla decina intera e poi al 100: da 35 a 40 mancano 5, da 40 a 100 mancano 60. L’amico di 35 è 65.',
    3: 'Il bambino fa due salti: fino alla decina e poi fino al 100. Scrive i due salti, li mette insieme e trova l’amico.',
  },
  need: { 1: 'Dieci bastoncini da 10 oppure dieci monete da 10 centesimi, se servono.', 2: 'La linea dei numeri fino a 100, se serve.', 3: 'La linea dei numeri fino a 100, se serve.' },
  know: { 1: 'Chi conosce gli amici del 10 conosce anche le decine amiche del 100: 3 + 7 = 10, quindi 30 + 70 = 100.', 2: 'Se un numero finisce con 5, anche il suo amico del 100 finisce con 5.', 3: 'Errore frequente: per 38 scrivere 72, perché 30 + 70 = 100 e 8 + 2 = 10. Così però si arriva a 110.' },
  talk: { 1: 'Come ti aiutano gli amici del 10?', 2: 'Perché l’amico di un numero che finisce con 5 finisce sempre con 5?', 3: 'Come controlli se due numeri sono davvero amici del 100?' },
  fn(lv) {
    const s = page().v % 2;
    if (lv === 1) return { html: [part('Conta le decine bianche. Scrivi il numero nel cerchio tratteggiato.', () => row(th(A1).map((a, i) => { const h = lab(i); note(`${a} e ${100 - a}`); return card(col([h, mid(legame(a, (i + s) % 2, 108)), mid(barra(a / 10, 104))], 7, 'width:100%'), { h: 196, st: 'flex:1 1 0;padding:8px 6px' }); }), 7)),
      part('In ogni fila due decine fanno 100. Cerchiale.', () => col(th(COPPIE).map((L, i) => voce(i, () => { const R = L.filter((x) => L.includes(100 - x) && x !== 50); return choice(L.map(String), R.map(String), { key: R.join(' e '), minW: 92, gap: 26, fs: 22, fact: { t: 'coppia100', L } }); }, { h: 82, st: 'gap:30px' })), 10)),
      part('Completa.', () => cols([`100 = ${[20, 10, 40, 30, 60][(page().v - 1) % 5]} + [${100 - [20, 10, 40, 30, 60][(page().v - 1) % 5]}]`, `100 − ${[70, 60, 90, 80, 10][(page().v - 1) % 5]} = [${100 - [70, 60, 90, 80, 10][(page().v - 1) % 5]}]`].map((x, i) => voce(i, () => mid(eq(x, { fs: 22 }), 'flex:1'), { h: 72 })), 2))] };
    if (lv === 2) { const p = th(PG); return { html: [part('Scrivi il numero che manca nel cerchio tratteggiato.', () => cols(th(A2).map((a, i) => { const h = lab(i); note(`${a} e ${100 - a}`); return card(col([h, mid(legame(a, (i + s + (i > 3 ? 1 : 0)) % 2, 134))], 0, 'width:100%'), { h: 166, st: 'padding:6px 8px' }); }), 4)),
      part('Leggi e calcola.', () => col([0, 1].map((i) => prob(i, p[i * 3], () => [conta(p[i * 3 + 1], p[i * 3 + 2], { fact: { t: 'testo', n: 1 } })], { h: 106 })), 9))] }; }
    const [L, [x, y, z], [p, q, r]] = th(A3), nm = th(['Omar', 'Emma', 'Chen', 'Ginevra', 'Lorenzo']), ok = x + y === 100;
    return { html: [part('Vai prima alla decina, poi al 100. Scrivi l’amico nel cerchio tratteggiato.', () => cols(L.map((a, i) => { const h = lab(i), d = Math.ceil(a / 10) * 10; return card(row([mid(legame(a, (i + s) % 2, 134)), col([eq(`${a} + [${d - a}] = ${d}`), eq(`${d} + [${100 - d}] = 100`), ''], 14), (note(`l’amico di ${a} è ${100 - a}`), '')], 12), { h: 200, st: 'padding:6px 8px;position:relative' }).replace('>', `><span style="position:absolute;left:10px;top:6px">${h}</span>`); }), 2)),
      part(`${nm} dice: «${x} e ${y} sono amici del 100.» Ha ragione?`, () => card(row([siNo(ok, { fact: { t: 'amici', x, y } }), row([text(`L’amico di ${z} è`), box(String(100 - z), { w: 60, h: 40, fact: { t: 'amico', a: z } }), (note(`l’amico di ${z} è ${100 - z}`), '')], 9)], 60, 'padding-left:22px'), { h: 76 })),
      part('Tre numeri fanno 100. Quale manca?', () => cols([`${p} + ${q} + [${r}] = 100`, `${q} + [${100 - q - 10}] + 10 = 100`].map((e, i) => voce(i, () => mid(eq(e, { fs: 22 }), 'flex:1'), { h: 74 })), 2))] };
  },
};

/* ------------------------------------------------------------------ G2-635: three ways; no way is called the right one */
const DEC = (n) => Math.floor(n / 10) * 10, U = (n) => n % 10;
/** the steps of a way: 0 the tens first, 1 tens with tens and ones with ones, 2 to the next decina and back */
const PASSI = [(a, b) => [[a, '+', DEC(b)], [a + DEC(b), '+', U(b)]], (a, b) => [[DEC(a), '+', DEC(b)], [U(a), '+', U(b)], [DEC(a) + DEC(b), '+', U(a) + U(b)]], (a, b) => [[a, '+', DEC(b) + 10], [a + DEC(b) + 10, '−', 10 - U(b)]]];
const fa = ([x, s, y]) => (s === '+' ? x + y : x - y);
const MODI = ['Aggiungo prima le decine, poi le unità.', 'Sommo le decine, sommo le unità, poi metto insieme.', 'Aggiungo la decina intera più vicina e tolgo quello che ho aggiunto in più.'];
/** a way as calculations; gap = [step, part] hides one number of it; a sum that is used again in the next line is hidden there too */
const conti = (m, a, b, gap, o = {}) => PASSI[m](a, b).map((p, i) => { const L = [p[0], p[2], fa(p)].map((x, j) => (gap === 'all' ? (j === 2 || (i > 0 && j === 0) || i === 2 ? `[${x}]` : x) : gap && ((gap[0] === i && gap[1] === j) || (m === 1 && gap[1] === 2 && i === 2 && j === gap[0])) ? `[${x}]` : x)); return eq(`${L[0]} ${p[1]} ${L[1]} = ${L[2]}`, { fs: o.fs || 20, nokey: o.nokey }); });
const S1 = [[47, 28, [1, 0, 2], [[0, 1], [1, 2], [1, 1]], [35, 28]], [36, 27, [4, 6, 7], [[1, 1], [0, 2], [0, 1]], [44, 38]], [54, 29, [2, 1, 6], [[0, 1], [1, 2], [1, 1]], [27, 49]], [38, 47, [3, 5, 4], [[1, 1], [1, 2], [0, 1]], [56, 18]], [65, 18, [7, 2, 3], [[0, 1], [0, 2], [1, 1]], [36, 37]]];
const S2 = [[[36, 27], [45, 38], 4, 1], [[58, 24], [37, 46], 2, 5], [[29, 46], [54, 37], 6, 3], [[47, 35], [28, 56], 0, 7], [[66, 27], [39, 45], 1, 2]];
const ES = [[47, 28], [25, 46], [58, 25], [26, 39], [57, 24]];
// [child, a, b, the steps as written, the wrong step, what it should be, the next sum]
const S3 = [
  [0, 47, 28, ['40 + 20 = 60', '7 + 8 = 15', '60 + 5 = 65'], 3, '60 + 15 = 75', [54, 29]],
  [5, 36, 49, ['36 + 50 = 86', '86 + 1 = 87'], 2, '86 − 1 = 85', [48, 34]],
  [3, 58, 26, ['50 + 20 = 70', '8 + 6 = 13', '70 + 13 = 83'], 2, '8 + 6 = 14', [35, 57]],
  [7, 45, 37, ['45 + 30 = 85', '85 + 7 = 92'], 1, '45 + 30 = 75', [67, 28]],
  [6, 29, 54, ['20 + 50 = 70', '9 + 4 = 13', '70 + 3 = 73'], 3, '70 + 13 = 83', [46, 39]],
];
const FINE = { 0: '75', 1: '85', 2: '84', 3: '82', 4: '83' };
PAGES['G2-635'] = {
  mode: 'strategie', title: 'La mia strategia e la tua: calcolo a mente, classe seconda',
  how: {
    1: 'Leggiamo insieme come ragiona ogni bambino. In ogni strategia manca un numero; nella seconda lo stesso numero manca due volte. Alla fine il bambino sceglie una strategia e la usa per un’altra addizione. Nessuna strategia è quella giusta: contano i passaggi chiari.',
    2: 'Il bambino guarda l’esempio, poi calcola le stesse addizioni in tutti e due i modi. La somma deve venire uguale: così si controlla da solo.',
    3: 'Il bambino controlla un passaggio alla volta, cerchia quello sbagliato e lo riscrive in modo corretto. Poi calcola a modo suo e spiega come ha cominciato.',
  },
  need: 'Nessun materiale. Chi vuole può usare la linea dei numeri o i blocchi.',
  know: { 1: 'Le tre strategie arrivano alla stessa somma. La terza è comoda quando il secondo numero finisce con 7, 8 o 9.', 2: 'I passaggi si scrivono uno sotto l’altro. Una fila come 47 + 20 = 67 + 8 = 75 non è corretta, perché 47 + 20 non è uguale a 75.', 3: 'Un errore frequente è perdere la decina: 7 + 8 fa 15, non 5.' },
  talk: { 1: 'Quale strategia ti sembra più veloce con questi numeri? Perché?', 2: 'Quando usi la prima strategia? Quando la seconda?', 3: 'Come puoi spiegare l’errore senza dire soltanto «è sbagliato»?' },
  fn(lv) {
    if (lv === 1) { const [a, b, who, gaps, [c, d]] = th(S1); return { html: [part(`Tre bambini calcolano ${a} + ${b}. Completa i passaggi.`, () => col(who.map((k, m) => { const h = lab(m); return row([h, dice(k, `<div style="width:206px;flex-shrink:0">${text(MODI[m], { fs: 17 })}</div>` + col(conti(m, a, b, gaps[m]), 5), { h: 120 })], 6); }), 9)),
      part('Quale strategia vuoi provare? Cerchia il nome.', () => (note('a tua scelta'), `<div data-im-free="1" style="display:flex;gap:22px;padding-left:36px">${who.map((k) => `<span class="im-p" data-im-box style="font-size:19px;line-height:25px;min-width:110px">${K.KIDS[k]}</span>`).join('')}</div>`)),
      part('Adesso calcola tu con quella strategia. Scrivi i passaggi.', () => row([eq(`${c} + ${d} = [${c + d}]`, { fs: 24 }), lines(2, '', '', 420, 38)], 30))], key: 'I passaggi dell’esercizio 3 dipendono dalla strategia scelta.' }; }
    if (lv === 2) { const [x, y, k1, k2] = th(S2), [p, q] = th(ES), un = (m, k, w) => col([dice(k, `<div style="width:252px;flex-shrink:0">${text(MODI[m], { fs: 17 })}</div>` + col(conti(m, p, q, null, { fs: 19, nokey: 1 }), 1), { h: 74 }), cols([x, y].map(([a, b], i) => { const h = lab(i); return card(col([row([h, text(`${a} + ${b}`, { fs: 20 })], 8), col(conti(m, a, b, 'all'), 6, 'padding-left:28px')], 7), { h: w }); }), 2)], 9);
      return { html: [part(`Calcola come ${K.KIDS[k1]}.`, () => un(0, k1, 126)), part(`Calcola le stesse addizioni come ${K.KIDS[k2]}.`, () => un(1, k2, 172)), part(`Quale strategia vuoi usare per ${[[52, 19], [46, 25], [63, 28], [37, 14], [48, 33]][(page().v - 1) % 5].join(' + ')}? Perché?`, () => lines(1, '', 'a tua scelta, con un perché', W, 36))], key: 'Le somme degli esercizi 1 e 2 sono uguali: se una è diversa, c’è un errore da cercare.' }; }
    const [k, a, b, st, w, good, [c, d]] = th(S3), n = K.KIDS[k]; void FINE;
    return { html: [part(`${n} calcola ${a} + ${b}. Cerchia il passaggio sbagliato.`, () => dice(k, choice(st, st[w - 1], { stack: 1, fs: 20, key: `il passaggio ${w}: ${st[w - 1]}`, fact: { t: 'passaggi', a, b, st } }), { h: 130 })),
      part('Riscrivi il passaggio in modo corretto. Poi scrivi la somma giusta.', () => row([lines(1, '', `passaggio giusto: ${good}`, 330, 42), eq(`${a} + ${b} = [${a + b}]`, { fs: 22 })], 36)),
      part(`Adesso tocca a te: calcola ${c} + ${d} a modo tuo. Scrivi tutti i passaggi.`, () => col([lines(3, '', '', W, 44), row([eq(`${c} + ${d} = [${c + d}]`, { fs: 22 })])], 12)),
      part('Racconta la tua strategia.', () => lines(2, 'Ho cominciato da', `per esempio: Ho cominciato da ${c} e ho aggiunto ${DEC(d)}, poi ${U(d)}.`, W, 42))] };
  },
};

/* ------------------------------------------------------------------ G1-923 */
const C1 = [[[45, 37], [28, 34], [56, 27]], [[38, 46], [57, 25], [19, 34]], [[64, 27], [36, 48], [25, 47]], [[49, 23], [58, 35], [17, 66]], [[37, 57], [26, 39], [48, 13]]];
const C2 = [[[27, 33], [42, 35], [76, 6], [56, 37], [63, 24], [46, 25]], [[51, 38], [48, 24], [35, 45], [67, 9], [22, 56], [39, 53]], [[68, 15], [73, 8], [34, 44], [29, 51], [45, 28], [61, 27]], [[54, 28], [33, 46], [18, 62], [72, 17], [85, 7], [36, 47]], [[26, 63], [59, 32], [47, 43], [64, 19], [52, 36], [88, 5]]];
const C3 = [
  { t: [[14, 8, 32], [13, 16, 26], [15, 27, 33]], vf: [[48, 35, 73], [39, 26, 65], [57, 9, 66]] },
  { t: [[21, 34, 17], [9, 43, 26], [18, 25, 36]], vf: [[27, 46, 73], [38, 34, 62], [69, 5, 74]] },
  { t: [[35, 12, 24], [28, 7, 41], [16, 33, 29]], vf: [[56, 29, 85], [19, 45, 64], [47, 37, 74]] },
  { t: [[42, 13, 26], [6, 52, 18], [24, 32, 19]], vf: [[65, 29, 84], [74, 8, 82], [36, 36, 72]] },
  { t: [[17, 41, 25], [36, 8, 23], [12, 37, 44]], vf: [[58, 14, 72], [43, 49, 82], [25, 69, 94]] },
];
PAGES['G1-923'] = {
  mode: 'riporto', title: 'Addizioni in colonna con il riporto, classe seconda',
  how: {
    1: 'Si comincia sempre dalle unità (u). Il bambino dice i passaggi ad alta voce, scrive le unità sotto la u e mette il piccolo 1 nel cerchio tratteggiato sopra le decine (da). Poi somma le decine, anche quella riportata.',
    2: 'Il bambino calcola in colonna, una cifra in ogni quadretto. Se le unità sono 10 o più, scrive 1 nel cerchio tratteggiato; se non serve, il cerchio resta vuoto.',
    3: 'Con tre addendi il bambino somma le unità una dopo l’altra, scrive le unità e riporta la decina. Poi controlla tre addizioni già fatte: quando la somma è sbagliata, scrive quella giusta.',
  },
  need: { 1: 'I blocchi delle decine e delle unità, se servono.', 2: 'I blocchi delle decine e delle unità, se servono.', 3: 'Nessun materiale.' },
  know: { 1: 'Il riporto è una decina intera: per questo si scrive nella colonna delle decine.', 2: 'Il piccolo 1 si scrive sopra la colonna delle decine e si somma per primo, così non si dimentica.', 3: 'Nell’addizione sbagliata è stato dimenticato il riporto: la somma ha una decina in meno.' },
  talk: { 1: 'Che cosa vale il piccolo 1 sopra la colonna delle decine?', 2: 'Puoi capire se serve il riporto prima di calcolare? Come?', 3: 'Come ti accorgi che manca una decina?' },
  fn(lv) {
    if (lv === 1) return { html: [part('Segui i passi e completa.', () => col(th(C1).map(([a, b], i) => voce(i, () => { const u = a % 10 + b % 10, d = Math.floor((a + b) / 10), P = (h) => row(h, 7); note(`${a} + ${b} = ${a + b}`);
      return colonna([a, b], { rip: 1, nokey: 1 }) + col([P([nome('UNITÀ', 88), eq(`${a % 10} + ${b % 10} = [${u}]`, { nokey: 1 }), text('u')]), P([nome('', 88), text('Scrivo'), box(String(u % 10), { h: 34 }), text('e riporto'), box('1', { h: 34 }), text('decina.')]), P([nome('DECINE', 88), eq(`[1] + ${Math.floor(a / 10)} + ${Math.floor(b / 10)} = [${d}]`, { nokey: 1 }), text('da')]), P([nome('SOMMA', 88), eq(`${a} + ${b} = [${a + b}]`, { nokey: 1 })])], 8); }, { h: 206, st: 'gap:34px' })), 10))] };
    if (lv === 2) { const L = th(C2), at = spots(1, 3, 'quando')[0], O = K.seat('le unità insieme sono 10 o più', ['le decine insieme sono 10 o più', 'le unità insieme sono meno di 10'], at); return { html: [part('Calcola in colonna. Serve il riporto? Cerchia sì o no.', () => cols(L.map((n, i) => voce(i, () => col([mid(colonna(n, { rip: 1 })), siNo(n[0] % 10 + n[1] % 10 > 9, { nokey: 1, fact: { t: 'serve', n } })], 9, 'align-items:center;flex:1'), { h: 254, top: 1, st: 'padding:7px 8px;gap:0' })), 3)),
      part('Quando scrivo il riporto? Cerchia la frase giusta.', () => choice(O, 'le unità insieme sono 10 o più', { stack: 1, fact: { t: 'quando' } }))] }; }
    const d = th(C3);
    return { html: [part('Somma i tre numeri in colonna.', () => cols(d.t.map((n, i) => voce(i, () => mid(colonna(n, { rip: 1 }), 'flex:1'), { h: 224, top: 1, st: 'padding:7px 8px;gap:0' })), 3)),
      part('Vero o falso? Cerchia V o F. Se è falso, scrivi la somma giusta.', () => cols(d.vf.map(([a, b, s], i) => voce(i, () => { const ok = a + b === s; note(ok ? 'V' : `F, ${a + b}`); return col([mid(colonna([a, b], { sum: s, nokey: 1 })), mid(vf(ok, { nokey: 1, fact: { t: 'vero', n: [a, b], s } })), row([text('Giusta:'), ok ? `<span class="im-b" data-im-box data-im-key="" data-im-vuota="1" style="width:58px;height:36px"></span>` : box(String(a + b), { w: 58 })], 8)], 8, 'align-items:center;flex:1'); }, { h: 254, top: 1, st: 'padding:7px 8px;gap:0' })), 3)),
      part('Che cosa ha dimenticato chi ha sbagliato?', () => lines(1, 'Ha dimenticato', 'Ha dimenticato il riporto (una decina).', W, 38))] };
  },
};

/* ------------------------------------------------------------------ G2-973 */
const RIS = { '+': 'somma', '−': 'differenza', '×': 'prodotto' };
const T1 = [
  [['3 × 10 = 30', '13 + 4 = 17', '18 − 7 = 11', '2 × 5 = 10', '10 + 6 = 16'], [['La differenza è 3.', ['3 × 1', '11 − 8', '14 + 7'], 1], ['Il prodotto è 12.', ['3 × 4', '7 + 5', '19 − 4'], 0]]],
  [['14 − 6 = 8', '4 × 5 = 20', '9 + 8 = 17', '20 − 5 = 15', '3 × 3 = 9'], [['La somma è 15.', ['5 × 3', '20 − 5', '8 + 7'], 2], ['La differenza è 6.', ['3 + 3', '15 − 9', '2 × 3'], 1]]],
  [['12 + 7 = 19', '2 × 8 = 16', '5 × 5 = 25', '17 − 9 = 8', '6 + 14 = 20'], [['Il prodotto è 20.', ['12 + 8', '4 × 5', '30 − 10'], 1], ['La somma è 11.', ['4 + 7', '16 − 5', '2 × 5'], 0]]],
  [['19 − 12 = 7', '15 + 3 = 18', '6 × 2 = 12', '8 + 5 = 13', '16 − 4 = 12'], [['La differenza è 10.', ['5 × 2', '4 + 6', '18 − 8'], 2], ['Il prodotto è 16.', ['20 − 4', '9 + 7', '4 × 4'], 2]]],
  [['4 × 10 = 40', '20 − 11 = 9', '3 × 6 = 18', '11 + 9 = 20', '5 + 9 = 14'], [['La somma è 18.', ['9 + 9', '2 × 9', '20 − 2'], 0], ['La differenza è 5.', ['5 × 1', '12 − 7', '2 + 3'], 1]]],
];
const T2 = [['4 × 5 = 20', '18 − 7 = 11', '11 + 8 = 19', '3 × 2 = 6'], ['16 − 9 = 7', '6 + 12 = 18', '2 × 9 = 18', '20 − 6 = 14'], ['7 + 13 = 20', '3 × 8 = 24', '15 − 4 = 11', '5 × 4 = 20'], ['10 × 3 = 30', '14 + 5 = 19', '17 − 8 = 9', '9 + 4 = 13'], ['13 − 5 = 8', '4 × 6 = 24', '8 + 9 = 17', '19 − 7 = 12']];
// level 3: factors, minuend + subtrahend, addend + sum, difference + subtrahend, sum & product (two pairs)
const T3 = [[[4, 5], [19, 7], [8, 15], [6, 8], [4, 6], [3, 5]], [[3, 7], [20, 9], [6, 17], [5, 9], [2, 7], [3, 4]], [[5, 6], [18, 11], [9, 16], [4, 12], [3, 6], [2, 5]], [[2, 9], [17, 5], [7, 20], [8, 6], [4, 5], [2, 6]], [[3, 9], [16, 7], [5, 19], [7, 10], [3, 8], [2, 4]]];
const TERM = { '+': ['addendo', 'addendo', 'somma'], '−': ['minuendo', 'sottraendo', 'differenza'], '×': ['fattore', 'fattore', 'prodotto'] };
PAGES['G2-973'] = {
  mode: 'termini', title: 'I termini delle operazioni: addendi, somma, fattori, prodotto',
  how: {
    1: 'Il bambino guarda prima il segno, poi cerchia il nome del risultato. Nell’esercizio 2 il numero non basta: conta anche il nome, perché dice quale operazione è.',
    2: 'Il bambino copia ogni numero nella casella sotto il suo nome. Prima guarda il segno.',
    3: 'Il bambino traduce ogni indizio in un’operazione. Per gli ultimi due prova coppie di numeri: la somma è giusta? E il prodotto?',
  },
  need: 'Il cartellone con i nomi dei termini, se c’è.',
  know: { 1: 'La somma si chiama anche totale; la differenza si chiama anche resto.', 2: 'Nella sottrazione i due numeri hanno nomi diversi, perché non si possono scambiare. Nell’addizione e nella moltiplicazione si possono scambiare e hanno lo stesso nome.', 3: 'Per trovare il minuendo si sommano la differenza e il sottraendo.' },
  talk: { 1: 'Come si chiama il risultato della moltiplicazione? A che cosa serve un nome?', 2: 'Perché i due numeri della sottrazione hanno due nomi diversi?', 3: 'Come hai trovato i due fattori? Che cosa hai provato?' },
  fn(lv) {
    if (lv === 1) { const [L, M] = th(T1), O = spots(5, 3, 'nomi'); return { html: [part('Come si chiama il risultato? Cerchia il nome.', () => col(L.map((s, i) => voce(i, () => { const g = / ([+−×]) /.exec(s)[1], r = RIS[g]; return `<div style="width:170px">${letta(s, 23)}</div>` + choice(K.seat(r, mix(Object.values(RIS).filter((x) => x !== r)), O[i]), r, { minW: 122, gap: 14, fact: { t: 'nome', s } }); }, { h: 72, st: 'gap:16px' })), 9)),
      part('Quale operazione è? Cerchiala.', () => col(M.map(([f, o, k], i) => voce(i, () => `<div style="width:190px">${text(f)}</div>` + choice(o, o[k], { minW: 112, gap: 16, fs: 20, fact: { t: 'risultato', f, o } }), { h: 84, st: 'gap:14px' })), 9))] }; }
    if (lv === 2) return { html: [part('Scrivi ogni numero sotto il suo nome.', () => col(th(T2).map((s, i) => { const m = /^(\d+) ([+−×]) (\d+) = (\d+)$/.exec(s), n = [m[1], m[3], m[4]], t = TERM[m[2]]; return voce(i, () => { note(t.map((x, j) => `${x} ${n[j]}`).join(', ')); return `<div style="width:186px">${letta(s, 26)}</div>` + `<div${fact({ t: 'termini', s })} style="display:flex;gap:16px">${t.map((x, j) => col([`<div data-im-box style="width:128px;text-align:center;font-weight:800;font-size:17px;line-height:21px;color:${T.teal}">${x}</div>`, mid(box(n[j], { w: 84, h: 48 }))], 6)).join('')}</div>`; }, { h: 116, st: 'gap:20px' }); }), 10)),
      part('Completa la frase.', () => (note('gli addendi e i fattori'), read('Si possono scambiare di posto senza cambiare il risultato:') + `<div style="height:8px"></div>` + lines(1, 'gli', '', W, 40)))], key: null };
    const [f, m, a, d, x, y] = th(T3), R = [[`I fattori sono ${f[0]} e ${f[1]}.`, 'Il prodotto è', f[0] * f[1]], [`Il minuendo è ${m[0]}, il sottraendo è ${m[1]}.`, 'La differenza è', m[0] - m[1]], [`Un addendo è ${a[0]}, la somma è ${a[1]}.`, 'L’altro addendo è', a[1] - a[0]], [`La differenza è ${d[0]}, il sottraendo è ${d[1]}.`, 'Il minuendo è', d[0] + d[1]]];
    return { html: [part('Leggi gli indizi. Scrivi il numero.', () => col(R.map(([p, q, k], i) => voce(i, () => { note(String(k)); return `<div style="width:352px">${text(p)}</div>` + row([text(q), box(String(k), { w: 62, h: 42, fact: { t: 'indizio', p, q } })], 9); }, { h: 72 })), 9)),
      part('Quali sono i due numeri? Prova e controlla.', () => cols([x, y].map(([p, q], i) => voce(i, () => { note(`${p} e ${q}`); return col([text(`La loro somma è ${p + q}.\nIl loro prodotto è ${p * q}.`), row([box(String(p), { w: 62, h: 42, fact: { t: 'coppia', s: p + q, p: p * q } }), text('e'), box(String(q), { w: 62, h: 42 })], 12)], 12); }, { h: 134, top: 1 })), 2)),
      part('Spiega come hai trovato i due numeri dell’esercizio 2 a).', () => lines(1, '', `per esempio: Ho provato le coppie con la somma ${x[0] + x[1]} e ho controllato il prodotto.`, W, 42))], key: 'Nell’esercizio 2 l’ordine dei due numeri può cambiare.' };
  },
};

/* ------------------------------------------------------------------ G2-145 */
const TB = [[2, 5], [3, 10], [4, 5], [2, 3], [4, 10]];
const X1 = [[[8, 5], [9, 2], [7, 2], [5, 5], [6, 2], [4, 5], [3, 2], [9, 5]], [[6, 3], [4, 10], [9, 3], [8, 3], [7, 10], [2, 3], [5, 10], [7, 3]], [[3, 4], [7, 5], [6, 4], [8, 4], [2, 5], [9, 4], [6, 5], [7, 4]], [[8, 2], [4, 3], [5, 3], [5, 2], [9, 3], [6, 3], [4, 2], [7, 3]], [[5, 4], [9, 10], [8, 4], [3, 10], [4, 4], [6, 10], [9, 4], [2, 4]]];
const PT1 = [[[3, 6], [4, 10]], [[4, 7], [5, 5]], [[3, 8], [2, 9]], [[4, 6], [5, 8]], [[3, 9], [5, 7]]];
const X2 = [[[6, 10], [2, 3], [7, 3], [0, 3], [9, 4], [8, 1], [7, 5], [6, 2], [8, 4], [5, 10]], [[8, 3], [4, 5], [1, 10], [9, 2], [6, 4], [3, 3], [5, 0], [7, 4], [9, 5], [7, 10]], [[6, 5], [0, 4], [9, 3], [7, 2], [4, 4], [8, 10], [5, 3], [1, 5], [8, 2], [7, 4]], [[9, 10], [8, 5], [4, 3], [6, 1], [7, 4], [5, 5], [6, 3], [2, 0], [9, 4], [5, 2]], [[4, 10], [6, 4], [1, 3], [8, 2], [9, 5], [7, 3], [0, 10], [3, 4], [3, 5], [8, 3]]];
const Q2 = [
  ['Omar compra 4 sacchetti di mele. In ogni sacchetto ci sono 4 mele. Quante mele ha comprato?', '4 × 4 = 16', 'mele', 'In palestra i bambini fanno 3 file da 5. Quanti bambini ci sono?', '3 × 5 = 15', 'bambini'],
  ['Un tavolo ha 4 gambe. Quante gambe hanno 3 tavoli?', '3 × 4 = 12', 'gambe', 'Ioana mette 5 biscotti in ogni piatto. I piatti sono 6. Quanti biscotti usa?', '6 × 5 = 30', 'biscotti'],
  ['In un vaso ci sono 3 tulipani. I vasi sono 6. Quanti tulipani ci sono?', '6 × 3 = 18', 'tulipani', 'Una scatola contiene 10 pastelli. Ho 3 scatole. Quanti pastelli ho?', '3 × 10 = 30', 'pastelli'],
  ['Un’automobile ha 4 ruote. Quante ruote hanno 5 automobili?', '5 × 4 = 20', 'ruote', 'Lorenzo legge 2 pagine ogni sera. Quante pagine legge in 7 sere?', '7 × 2 = 14', 'pagine'],
  ['Una mano ha 5 dita. Quante dita hanno 4 mani?', '4 × 5 = 20', 'dita', 'Sullo scaffale ci sono 3 file di libri. In ogni fila ci sono 9 libri. Quanti libri ci sono?', '3 × 9 = 27', 'libri'],
];
const X3 = [
  { m: ['2 × [10] = 20', '[7] × 4 = 28', '3 × [2] = 6', '9 × [4] = 36', '[8] × 5 = 40', '3 × [9] = 27'], c: [[5, 3, 7, 2], [8, 2, 6, 3], [4, 5, 5, 4]], e: ['Mattia', 8, 3, 27] },
  { m: ['[6] × 3 = 18', '5 × [5] = 25', '[9] × 2 = 18', '4 × [8] = 32', '10 × [7] = 70', '[4] × 4 = 16'], c: [[6, 2, 3, 4], [8, 3, 9, 3], [7, 5, 4, 9]], e: ['Giulia', 7, 4, 24] },
  { m: ['4 × [6] = 24', '[3] × 10 = 30', '5 × [9] = 45', '[7] × 3 = 21', '2 × [8] = 16', '[5] × 4 = 20'], c: [[9, 3, 6, 5], [4, 10, 8, 5], [8, 2, 3, 5]], e: ['Amir', 8, 4, 28] },
  { m: ['[8] × 3 = 24', '10 × [5] = 50', '4 × [9] = 36', '[6] × 5 = 30', '3 × [4] = 12', '[7] × 2 = 14'], c: [[7, 3, 5, 4], [4, 4, 8, 2], [9, 5, 4, 10]], e: ['Aurora', 9, 3, 30] },
  { m: ['5 × [7] = 35', '[2] × 10 = 20', '3 × [6] = 18', '[8] × 4 = 32', '4 × [3] = 12', '[9] × 5 = 45'], c: [[6, 4, 8, 3], [5, 5, 7, 4], [9, 4, 10, 3]], e: ['Leonardo', 8, 5, 45] },
];
const punti = (r, c) => svg(c * 22 + 8, r * 22 + 8, Array.from({ length: r * c }, (_, i) => `<circle cx="${15 + (i % c) * 22}" cy="${15 + Math.floor(i / c) * 22}" r="8" fill="#7FA8C9" stroke="${INK}" stroke-width="1.6"/>`).join(''), { attr: ` data-im-dots="${r},${c}"` });
PAGES['G2-145'] = {
  mode: 'tabelline', title: 'Tabelline mescolate: 2, 3, 4, 5 e 10, classe seconda',
  how: {
    1: 'In alto ci sono due tabelline. Il bambino cerca il risultato contando i salti con il dito. Negli schieramenti conta le file e quanti punti ci sono in ogni fila.',
    2: 'Le tabelline sono mescolate: il bambino calcola a memoria o con un trucco, per esempio il doppio del doppio per il 4. Poi risolve i due problemi con una moltiplicazione.',
    3: 'Il bambino pensa: quante volte? Poi confronta due moltiplicazioni e spiega come si scopre un risultato sbagliato.',
  },
  need: { 1: 'Nessun materiale.', 2: 'Cartoncini con le tabelline per ripassare a coppie, se ci sono.', 3: 'Nessun materiale.' },
  know: { 1: '3 × 5 vuol dire 3 volte 5: tre file da 5.', 2: 'Un numero per 0 fa 0; un numero per 1 resta uguale. Girare i fattori aiuta: 3 × 9 è uguale a 9 × 3.', 3: 'Trovare il fattore che manca prepara alla divisione.' },
  talk: { 1: 'Quali numeri ci sono in tutte e due le tabelline? Perché?', 2: 'Quale tabellina sai meglio? Quale devi ripassare?', 3: 'Come convinci un compagno che il suo risultato è sbagliato?' },
  fn(lv) {
    if (lv === 1) { const t = th(TB); return { html: [part(`Le tabelline del ${t[0]} e del ${t[1]} ti aiutano. Calcola.`, () => col([col(t.map((n) => `<div data-im-box${fact({ t: 'fila', n })} style="display:flex;border:2px solid ${T.creamDeep};border-radius:10px;background:${T.cream};width:${W}px;box-sizing:border-box;height:44px;align-items:center">${Array.from({ length: 10 }, (_, i) => `<span style="flex:1 1 0;text-align:center;font-weight:800;font-size:20px;line-height:26px">${n * (i + 1)}</span>`).join('')}</div>`), 7), griglia(th(X1), ([a, b]) => mid(eq(`${a} × ${b} = [${a * b}]`, { fs: 22 }), 'flex:1'), 2, { h: 58 })], 11)),
      part('Quante file? Quanti punti in ogni fila? Scrivi la moltiplicazione.', () => cols(th(PT1).map(([r, c], i) => voce(i, () => col([mid(punti(r, c)), mid(eq(`[${r}] × [${c}] = [${r * c}]`))], 9, 'flex:1;align-items:center'), { h: 186, top: 1, st: 'gap:2px' })), 2))] }; }
    if (lv === 2) { const q = th(Q2); return { html: [part('Calcola a memoria.', () => griglia(th(X2), ([a, b]) => mid(eq(`${a} × ${b} = [${a * b}]`, { fs: 22 }), 'flex:1'), 2, { h: 56 })),
      part('Leggi, scrivi la moltiplicazione e rispondi.', () => col([0, 1].map((i) => prob(i, q[i * 3], () => { const [a, b, r] = q[i * 3 + 1].match(/\d+/g); return [row([eq(`[${a}] × [${b}] = [${r}]`), conta(r, q[i * 3 + 2], { fact: { t: 'testo', n: 1 }, key: `${r} ${q[i * 3 + 2]}` })], 40)]; }, { h: 128 })), 9))], key: 'Nei problemi va bene anche la moltiplicazione con i fattori scambiati.' }; }
    const d = th(X3), [nm, a, b, w] = d.e, s = a * b;
    return { html: [part('Trova il fattore che manca.', () => griglia(d.m, (x) => mid(eq(x, { fs: 22 }), 'flex:1'), 2, { h: 68 })),
      part('Confronta. Scrivi <, > oppure =.', () => griglia(d.c, ([p, q, r, t], i) => { void i; const g = p * q < r * t ? '<' : p * q > r * t ? '>' : '='; return mid(eq(`${p} × ${q} [${g}] ${r} × ${t}`, { fs: 19, w: 40 }), 'flex:1'); }, 3, { h: 72, st: 'padding:8px 6px;gap:3px' })),
      part(`${nm} scrive: ${a} × ${b} = ${w}. Come gli mostri che è sbagliato?`.replace('gli', ['Giulia', 'Aurora'].includes(nm) ? 'le' : 'gli'), () => col([K.draw(W, 118), lines(1, '', `con uno schieramento di ${a} file da ${b} o contando per ${b}: ${Array.from({ length: a }, (_, i) => (i + 1) * b).join(', ')}`, W, 40), row([eq(`${a} × ${b} = [${s}]`, { fs: 22 })])], 11))] };
  },
};
module.exports = { PAGES };
void pick; void vf; void read; void riga; void deal;

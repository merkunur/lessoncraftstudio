/**
 * _it-mat-3-ragiono.js (batch it-mat-3, classe terza): G3-006 four strategies for problems · G3-007 always, sometimes, never · G3-471 sudoku 6 × 6 with
 * figures · G3-472 cage puzzles 4 × 4 (the puzzles come from lib/logic-sudoku.js and lib/logic-cages.js: exactly one solution).
 */
'use strict';
const P3 = require('./_it-mat-3-parti.js');
const { K, V, th, mid, voce, nome, segna, prob, tavola, dice } = P3;
const { T, W, part, cols, col, row, text, read, box, choice, lines, draw, note, card, svg, fact, esc } = K;
const SUDOKU = require('../../../lib/logic-sudoku.js'), CAGES = require('../../../lib/logic-cages.js');
const PAGES = {}, INK = T.ink;

/* ------------------------------------------------------------------ G3-006 */
const STRAT = { D: 'faccio un disegno', P: 'provo e correggo', T: 'faccio una tabella', F: 'parto dalla fine' };
const legenda = () => row(Object.entries(STRAT).map(([k, w]) => `<span class="im-p" data-im-box style="display:inline-flex;gap:8px;align-items:center;background:${T.cream};font-size:16px;line-height:21px;padding:4px 11px"><b style="color:${T.teal}">${k}</b>${text(w, { fs: 16 })}</span>`), 8, 'justify-content:space-between');
const risp = (k, u, o = {}) => row([nome('Risposta', 74), box(String(k), { w: 62, fact: o.fact }), text(u)], 8);
PAGES['G3-006'] = {
  mode: 'strategie', title: 'Problem solving: quale strategia scelgo?',
  how: { 1: 'La strategia è già scelta: il bambino la prova fino in fondo.', 2: 'Il bambino legge, sceglie una strategia e scrive la sua lettera. È giusta ogni strategia che porta alla risposta.', 3: 'Lo stesso problema si risolve in due modi: se i risultati sono uguali, è un buon controllo.' },
  know: 'Quattro strategie: disegno, prove e correzioni, tabella, partire dalla fine.', talk: { 1: 'Quale strategia ti è piaciuta di più?', 2: 'Chi ha scelto un’altra strategia? Mostratela.', 3: 'Quale dei due modi è stato più veloce?' },
  fn(lv) {
    if (lv === 1) {
      const [D, Tb, F] = th([
        [[7, 2, 'Lungo il viale ci sono 7 alberi in fila. Tra un albero e l’altro ci sono 2 m. Quanti metri ci sono dal primo all’ultimo albero?'], [2, 3, 'ninfee', 'Nello stagno ci sono 2 ninfee. Ogni settimana raddoppiano. Dopo quante settimane sono 16?', 'settimana'], [[8, 6, 5], 'Ginevra compra un pallone da 8 € e un libro da 6 €. Le restano 5 €. Quanti euro aveva prima?']],
        [[6, 3, 'In giardino ci sono 6 lampioni in fila. Tra un lampione e l’altro ci sono 3 m. Quanti metri ci sono dal primo all’ultimo lampione?'], [3, 3, 'piante', 'Nell’orto ci sono 3 piante di fragole. Ogni anno raddoppiano. Dopo quanti anni sono 24?', 'anno'], [[9, 7, 4], 'Omar compra un gioco da 9 € e un astuccio da 7 €. Gli restano 4 €. Quanti euro aveva prima?']],
        [[5, 5, 'Sulla strada ci sono 5 panchine in fila. Tra una panchina e l’altra ci sono 5 m. Quanti metri ci sono dalla prima all’ultima panchina?'], [1, 4, 'bambini', 'Oggi 1 bambino conosce il gioco. Ogni giorno i bambini che lo conoscono raddoppiano. Dopo quanti giorni sono 16?', 'giorno'], [[12, 5, 8], 'Emma compra una maglietta da 12 € e un berretto da 5 €. Le restano 8 €. Quanti euro aveva prima?']],
        [[9, 2, 'Sul prato ci sono 9 paletti in fila. Tra un paletto e l’altro ci sono 2 m. Quanti metri ci sono dal primo all’ultimo paletto?'], [5, 3, 'conigli', 'Nel recinto ci sono 5 conigli. Ogni anno raddoppiano. Dopo quanti anni sono 40?', 'anno'], [[6, 11, 3], 'Chen compra un libro da 6 € e un puzzle da 11 €. Gli restano 3 €. Quanti euro aveva prima?']],
        [[8, 3, 'Lungo il canale ci sono 8 pioppi in fila. Tra un pioppo e l’altro ci sono 3 m. Quanti metri ci sono dal primo all’ultimo pioppo?'], [2, 4, 'amici', 'All’inizio 2 amici fanno la catena. A ogni giro quelli della catena raddoppiano. Dopo quanti giri sono 32?', 'giro'], [[15, 4, 7], 'Ioana compra uno zaino da 15 € e un album da 4 €. Le restano 7 €. Quanti euro aveva prima?']]]);
      const seq = Array.from({ length: 5 }, (_, i) => Tb[0] * 2 ** i), un = { settimana: ['settimane', 'settimana'], anno: ['anni', 'anno'], giorno: ['giorni', 'giorno'], giro: ['giri', 'giro'] }[Tb[4]];
      return { html: [legenda(),
        part('Strategia D: fai un disegno.', () => card(col([text(D[2], { w: 640 }), row([draw(440, 66), (note(`${D[0] - 1} spazi: ${D[0] - 1} × ${D[1]} = ${(D[0] - 1) * D[1]} m`), risp((D[0] - 1) * D[1], 'm', { fact: { t: 'pali', n: D[0], d: D[1] } }))], 18)], 8), { st: 'padding:10px 14px' })),
        part('Strategia T: completa la tabella.', () => card(col([text(Tb[3], { w: 640 }), row([tavola([[Tb[4], '0', '1', '2', '3', '4'], [Tb[2], String(seq[0]), ...seq.slice(1).map((x) => (String(x) === String(seq[Tb[1]]) ? `[!${x}]` : `[${x}]`))]], { w: [96, 54], h: 34, fs: 18, hfs: 16, nohead: 1, fact: { t: 'doppio', a: Tb[0] } }), (note(`${seq.join(', ')}: dopo ${Tb[1]} ${un[0]}`), risp(Tb[1], un[0], { fact: { t: 'raddoppi', a: Tb[0], b: seq[Tb[1]] } }))], 18)], 8), { st: 'padding:10px 14px' })),
        part('Strategia F: parti dalla fine.', () => card(col([text(F[1], { w: 640 }), row([draw(440, 60), (note(`${F[0][2]} + ${F[0][1]} + ${F[0][0]} = ${F[0][0] + F[0][1] + F[0][2]} €`), risp(F[0][0] + F[0][1] + F[0][2], '€', { fact: { t: 'sommad', D: F[0] } }))], 18)], 8), { st: 'padding:10px 14px' }))] };
    }
    if (lv === 2) {
      const [D, M, N] = th([
        [[5, 3, 'Una fila di 5 alberi: tra un albero e l’altro ci sono 3 m. Quanto è lunga la fila?'], [6, 24], [7, '+', 'Penso un numero, aggiungo 7 e poi raddoppio. Ottengo 30. Quale numero ho pensato?', 8, '30 : 2 = 15; 15 − 7 = 8']],
        [[4, 6, 'Una fila di 4 lampioni: tra un lampione e l’altro ci sono 6 m. Quanto è lunga la fila?'], [8, 25], [5, '+', 'Penso un numero, aggiungo 5 e poi raddoppio. Ottengo 26. Quale numero ho pensato?', 8, '26 : 2 = 13; 13 − 5 = 8']],
        [[7, 5, 'Una fila di 7 bandierine: tra una bandierina e l’altra ci sono 5 m. Quanto è lunga la fila?'], [7, 26], [3, '-', 'Penso un numero, tolgo 3 e poi raddoppio. Ottengo 22. Quale numero ho pensato?', 14, '22 : 2 = 11; 11 + 3 = 14']],
        [[9, 4, 'Una fila di 9 ombrelloni: tra un ombrellone e l’altro ci sono 4 m. Quanto è lunga la fila?'], [5, 19], [5, 'x', 'Penso un numero, lo raddoppio e poi aggiungo 5. Ottengo 27. Quale numero ho pensato?', 11, '27 − 5 = 22; 22 : 2 = 11']],
        [[6, 7, 'Una fila di 6 cespugli: tra un cespuglio e l’altro ci sono 7 m. Quanto è lunga la fila?'], [9, 27], [6, '+', 'Penso un numero, aggiungo 6 e poi raddoppio. Ottengo 34. Quale numero ho pensato?', 11, '34 : 2 = 17; 17 − 6 = 11']]]);
      const n5 = (M[1] - 2 * M[0]) / 3, kid = th(['Blessing', 'Edoardo', 'Giulia', 'Amir', 'Aurora']);
      const P = [() => [D[2], () => [`per esempio D: ${D[0] - 1} spazi, ${D[0] - 1} × ${D[1]} = ${(D[0] - 1) * D[1]} m`, (D[0] - 1) * D[1], 'm', { t: 'pali', n: D[0], d: D[1] }]], () => [`${kid} paga ${M[1]} € con ${M[0]} pezzi: monete da 2 € e banconote da 5 €. Quante banconote usa?`, () => [`per esempio P o T: ${n5} × 5 + ${M[0] - n5} × 2 = ${M[1]}`, n5, n5 === 1 ? 'banconota' : 'banconote', { t: 'pezzi', n: M[0], tot: M[1] }]], () => [N[2], () => [`per esempio F: ${N[4]}`, N[3], '', { t: 'penso', op: N[1], n: N[0], end: +/Ottengo (\d+)/.exec(N[2])[1] }]]], O = th([[0, 1, 2], [2, 0, 1], [1, 2, 0], [0, 2, 1], [2, 1, 0]]);
      return { html: [legenda(), part('Quale strategia scegli? Scrivi la lettera e risolvi.', () => O.map((k, i) => { const [s, f] = P[k](); return prob(i, s, () => { const [ky, r, u, fc] = f(); note(ky); return [row([nome('Strategia', 74), box(null, { w: 44 }), draw(222, 92), risp(r, u, { fact: fc })], 9)]; }, { gap: 8 }); }), { gap: 9 }),
        part('Quale strategia ti è piaciuta di più? Perché?', () => { note('risposta libera, con un motivo'); return lines(1); })] };
    }
    const [S, O, n] = th([[45, [7, 3, 'pali'], 6], [63, [8, 2, 'paletti'], 4], [37, [6, 5, 'lampioni'], 0], [51, [9, 3, 'alberi'], 5], [29, [5, 4, 'cespugli'], 7]]), a = (S - 1) / 2, m = (O[0] - 1) * O[1];
    return { html: [legenda(),
      part(`La somma di due numeri consecutivi (uno viene subito dopo l’altro) è ${S}. Quali sono i due numeri? Usa due strategie.`, () => { note(`${a} e ${a + 1}; per esempio P: provo ${a - 2} + ${a - 1} = ${2 * a - 3}, è poco, correggo; F: ${S} − 1 = ${S - 1}, ${S - 1} : 2 = ${a}`); return [cols([['prima strategia', 1], ['seconda strategia', 2]].map(([w]) => card(col([row([text(w, { fs: 17 }), box(null, { w: 44 })], 10), P3.quadretti(12, 5, 25)], 8), { h: 176, st: 'justify-content:center' })), 2), row([text('I numeri sono'), box(String(a), { w: 58, fact: { t: 'vicini', S, k: 0 } }), text('e'), box(String(a + 1), { w: 58, fact: { t: 'vicini', S, k: 1 } })], 10)]; }),
      part(`${O[0]} ${O[2]} in fila, ${O[1]} m tra uno e l’altro. Quanto è lunga la fila?`, () => { note(`gli spazi sono ${O[0] - 1}, non ${O[0]}: ${O[0] - 1} × ${O[1]} = ${m} m`); return [dice(n, text(`«${O[0]} × ${O[1]} = ${O[0] * O[1]}, quindi è lunga ${O[0] * O[1]} m.»`)), row([text('Che cosa ha sbagliato?'), segna(470)], 10), row([text('La fila è lunga'), box(String(m), { w: 60, fact: { t: 'pali', n: O[0], d: O[1] } }), text('m.')], 10)]; }, { gap: 9 }),
      part('Inventa un problema per la strategia T.', () => { note('risposta libera'); return lines(2); })] };
  },
};

/* ------------------------------------------------------------------ G3-007 */
const FR = {
  s1: ['Un numero intero moltiplicato per 10 finisce con 0.', 'sempre'], s2: ['I risultati della tabellina del 4 sono pari.', 'sempre'], s3: ['La somma di due numeri pari è un numero pari.', 'sempre'], s4: ['Un quadrato ha quattro angoli retti.', 'sempre'], s5: ['Se scambio i due addendi, la somma resta uguale.', 'sempre'], s6: ['Il doppio di un numero intero è pari.', 'sempre'],
  v1: ['Un quadrilatero ha quattro angoli retti.', 'a volte'], v2: ['La somma di due numeri è maggiore di 100.', 'a volte'], v3: ['Un numero pari è nella tabellina del 4.', 'a volte'], v4: ['Un triangolo ha un angolo retto.', 'a volte'], v5: ['Un numero di due cifre ha due cifre uguali.', 'a volte'], v6: ['La differenza tra due numeri è 1.', 'a volte'],
  m1: ['Un numero di due cifre è maggiore di 100.', 'mai'], m2: ['Tolgo 1 a un numero e ottengo un numero maggiore di prima.', 'mai'], m3: ['Un triangolo ha quattro lati.', 'mai'], m4: ['Moltiplico un numero per 0 e ottengo 1.', 'mai'], m5: ['Un mese ha 32 giorni.', 'mai'], m6: ['La somma di due numeri pari è un numero dispari.', 'mai'] };
PAGES['G3-007'] = {
  mode: 'sempre-mai', title: 'Sempre, a volte o mai? Frasi di matematica',
  how: { 1: 'Il bambino prova con due o tre esempi prima di cerchiare.', 2: 'Un esempio va bene se la frase è vera per quel numero. Se un esempio non esiste, il bambino fa un trattino.', 3: 'Basta un solo esempio contrario per dire che una frase non è sempre vera.' },
  know: 'Molti esempi giusti non bastano per dire «sempre»: serve una ragione.', talk: { 1: 'Quale frase vi ha fatto discutere?', 2: 'Perché alcune caselle restano con il trattino?', 3: 'Come cambi una frase falsa per farla diventare sempre vera?' },
  fn(lv) {
    if (lv === 1) {
      const L = th([['m1', 's1', 'v1', 'm2', 's2'], ['v2', 'm3', 's3', 'v3', 'm4'], ['s4', 'v4', 'm5', 's5', 'v5'], ['v6', 's6', 'm6', 'v1', 's1'], ['s2', 'm1', 'v4', 'm4', 'v2']]);
      return { html: [part('Prova con qualche esempio. La frase è vera sempre, a volte o mai? Cerchia.', () => L.map((k, i) => voce(i, () => { note(FR[k][1]); return `<div style="flex:1 1 auto">${text(FR[k][0], { w: 350 })}</div>` + choice(['sempre', 'a volte', 'mai'], FR[k][1], { nokey: 1, nw: 1, gap: 7, fs: 17, fact: { t: 'frase', k } }); }, { h: 66 }))), part('Scegli una frase e scrivi il tuo esempio.', () => { note('risposta libera'); return lines(3); })] };
    }
    if (lv === 2) {
      const L = th([
        [['Un numero dispari più 1 fa un numero pari.', 'sempre', '5 + 1 = 6', '–'], ['Un numero della tabellina del 5 finisce con 0.', 'a volte', '20', '15'], ['Un numero moltiplicato per 0 fa 1.', 'mai', '–', '7 × 0 = 0'], ['Un numero pari ha due cifre.', 'a volte', '14', '6']],
        [['Un numero di tre cifre è maggiore di 500.', 'a volte', '620', '340'], ['Un numero moltiplicato per 1 resta uguale.', 'sempre', '9 × 1 = 9', '–'], ['Un numero della tabellina del 3 è pari.', 'a volte', '12', '15'], ['La somma di due numeri dispari è dispari.', 'mai', '–', '3 + 5 = 8']],
        [['Un numero della tabellina del 6 è maggiore di 30.', 'a volte', '42', '18'], ['La somma di due numeri di una cifra è 20.', 'mai', '–', '9 + 9 = 18'], ['Un numero che finisce con 0 è pari.', 'sempre', '40', '–'], ['Un numero dispari è nella tabellina del 7.', 'a volte', '21', '9']],
        [['Un numero della tabellina del 2 finisce con 5.', 'mai', '–', '14'], ['Un numero di due cifre è minore di 50.', 'a volte', '32', '71'], ['Un numero diviso per 1 resta uguale.', 'sempre', '8 : 1 = 8', '–'], ['La differenza tra due numeri è pari.', 'a volte', '9 − 5 = 4', '9 − 4 = 5']],
        [['Un numero della tabellina del 4 finisce con 0.', 'a volte', '20', '12'], ['Un numero della tabellina del 9 è dispari.', 'a volte', '27', '36'], ['Un numero che finisce con 1 è pari.', 'mai', '–', '21'], ['Un numero più 0 resta uguale.', 'sempre', '6 + 0 = 6', '–']]]);
      return { html: [part('Cerca un esempio che va bene e uno che non va bene. Se non esiste, fai un trattino. Poi cerchia.', () => L.map(([s, r, a, b], i) => voce(i, () => { note(`${r}; va bene: ${a}; non va bene: ${b}`); return `<div style="display:flex;flex-direction:column;gap:9px;width:100%">${row([`<div style="flex:1 1 auto">${text(s, { w: 366 })}</div>`, choice(['sempre', 'a volte', 'mai'], r, { nokey: 1, nw: 1, gap: 6, fs: 16, fact: { t: 'esempi', s, a, b } })], 6)}${row([text('va bene:', { fs: 17 }), box(null, { w: 180 }), text('non va bene:', { fs: 17 }), box(null, { w: 180 })], 10)}</div>`; }, { h: 108 }))), part('Scrivi tu una frase vera a volte.', () => { note('per esempio: Un numero di due cifre è pari.'); return lines(1); })] };
    }
    const [A, B, C] = th([
      [['I numeri dispari finiscono con 1 o con 3.', ['21', '91', '47', '33'], '47'], ['I numeri della tabellina del 4 sono maggiori di 10.', ['8', '32', '12', '20'], '8'], ['Un mese ha 31 giorni.', 'Gennaio ha 31 giorni.']],
      [['I numeri della tabellina del 6 finiscono con 2, 4, 6 o 8.', ['12', '30', '36', '48'], '30'], ['I numeri di due cifre hanno due cifre diverse.', ['17', '90', '62', '44'], '44'], ['Un quadrilatero ha quattro lati uguali.', 'Un quadrato ha quattro lati uguali.']],
      [['I numeri pari sono nella tabellina del 4.', ['8', '24', '36', '14'], '14'], ['I numeri della tabellina del 9 sono dispari.', ['27', '36', '45', '63'], '36'], ['La somma di due numeri è pari.', 'La somma di due numeri pari è pari.']],
      [['I numeri della tabellina del 3 sono minori di 28.', ['30', '27', '12', '9'], '30'], ['I numeri di tre cifre sono maggiori di 100.', ['101', '350', '100', '999'], '100'], ['Un triangolo ha un angolo retto.', 'Un triangolo rettangolo ha un angolo retto.']],
      [['I numeri che finiscono con 5 sono minori di 90.', ['15', '45', '95', '85'], '95'], ['I numeri della tabellina del 5 finiscono con 5.', ['25', '35', '15', '40'], '40'], ['Un numero finisce con 0.', 'Un numero intero moltiplicato per 10 finisce con 0.']]]);
    return { html: [part('Quale numero dimostra che la frase non è sempre vera? Cerchia.', () => [A, B].map(([s, o, r], i) => voce(i, () => { note(r); return `<div style="flex:1 1 auto">${text(s, { w: 300 })}</div>` + choice(o, r, { nokey: 1, nw: 1, fs: 20, gap: 10, fact: { t: 'contro', s } }); }, { h: 66 }))),
      part('Cambia la frase: deve diventare sempre vera.', () => { note(`per esempio: ${C[1]}`); return [read(C[0]), lines(2)]; }),
      part('Scrivi una frase di ogni tipo. Un compagno o una compagna cerca gli esempi.', () => { note('risposta libera'); return ['sempre', 'a volte', 'mai'].map((w) => row([nome(w, 70), segna(590, 48)], 10)); }, { gap: 4 })] };
  },
};

/* ------------------------------------------------------------------ G3-471: figures that a child can draw */
const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`;
const FIG = [['cerchio', `<circle cx="50" cy="50" r="36" fill="#8FC4E8" ${st}/>`], ['quadrato', `<rect x="17" y="17" width="66" height="66" fill="#F2A25C" ${st}/>`], ['triangolo', `<path d="M50 14 L88 82 H12 Z" fill="#A7CE9B" ${st}/>`], ['stella', `<path d="M50 8 L62 38 L94 40 L69 60 L77 92 L50 74 L23 92 L31 60 L6 40 L38 38 Z" fill="#F2D27A" ${st}/>`], ['cuore', `<path d="M50 88 C10 56 6 34 20 21 C32 11 46 18 50 32 C54 18 68 11 80 21 C94 34 90 56 50 88 Z" fill="#E88A87" ${st}/>`], ['luna', `<path d="M64 10 A41 41 0 1 0 90 66 A34 34 0 0 1 64 10 Z" fill="#C9B3DD" ${st}/>`]];
const fig = (k, px) => svg(100, 100, FIG[k][1], { px, attr: ` data-im-fig="${k}"` });
const griglia6 = (g, n, br, bc, s, cell) => `<div${fact({ t: 'sudoku', n, g })} data-im-box style="display:grid;grid-template-columns:repeat(${n},${s}px);flex-shrink:0">${g.map((v, i) => { const r = Math.floor(i / n), c = i % n, k = `3.4px solid ${T.teal}`, t = `1.5px solid ${T.inkSoft}`, b = `border-top:${r % br ? t : k};border-left:${c % bc ? t : k};${r === n - 1 ? `border-bottom:${k};` : ''}${c === n - 1 ? `border-right:${k};` : ''}`; return cell(v, i, `width:${s}px;height:${s}px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;${b}`); }).join('')}</div>`;
PAGES['G3-471'] = {
  mode: 'sudoku', title: 'Sudoku con le figure 6 × 6', replaces: true,
  how: { 1: 'Si comincia dalla riga, dalla colonna o dal riquadro in cui manca una figura sola.', 2: 'Il bambino sceglie una figura e guarda in quali righe e colonne c’è già.', 3: 'Se una riga non basta, il bambino controlla insieme riga, colonna e riquadro.' },
  know: 'Un riquadro è formato da 2 righe e 3 colonne. Il sudoku ha una sola soluzione.', need: { 1: 'Matita e gomma.', 2: 'Matita e gomma.', 3: 'Matita e gomma.' }, talk: { 1: 'Da quale casella hai cominciato?', 2: 'Come sei sicuro o sicura che la figura va proprio lì?', 3: 'Quale casella è stata la più difficile?' },
  fn(lv) {
    const z = SUDOKU.generate({ n: 6, level: lv, rng: K.page().rng });
    return { html: [part('Disegna le figure che mancano o scrivi la loro lettera.', () => { for (let r = 0; r < 6; r++) { const R = z.solution.slice(6 * r, 6 * r + 6); note(`riga ${r + 1}: ${R.map((v) => 'ABCDEF'[v]).join(' ')} (${R.map((v) => FIG[v][0]).join(' ')})`); }; return [text('In ogni riga, in ogni colonna e in ogni riquadro ogni figura sta una volta sola.', { st: 'text-align:center' }), row(FIG.map(([w], k) => `<div class="im-p" data-im-box style="display:flex;align-items:center;gap:8px;background:${T.cream};padding:4px 12px">${fig(k, 34)}${text('ABCDEF'[k], { fs: 20, st: `color:${T.teal}` })}</div>`), 14, 'justify-content:center'), mid(griglia6(z.grid, 6, 2, 3, 86, (v, i, b) => (v >= 0 ? `<div style="${b}background:${T.cream}">${fig(v, 60)}</div>` : `<div style="${b}background:#FFFFFF" data-im-box data-im-key="${'ABCDEF'[z.solution[i]]}" data-im-sud="${i}"></div>`)))]; }, { gap: 14 }), part('Quale figura hai trovato per prima? Perché proprio quella?', () => { note('risposta libera'); return lines(1); })] };
  },
};

/* ------------------------------------------------------------------ G3-472 */
const gabbie = (z, s) => { const own = []; z.cages.forEach((c, i) => c.cells.forEach((x) => { own[x] = i; })); return `<div${fact({ t: 'gabbie', n: 4, C: z.cages.map((c) => ({ cells: c.cells, op: c.op, target: c.target })) })} data-im-box style="display:grid;grid-template-columns:repeat(4,${s}px);flex-shrink:0">${z.solution.map((v, i) => { const r = Math.floor(i / 4), c = i % 4, k = `3.4px solid ${T.teal}`, t = `1.4px dashed #B9B2A5`, cg = z.cages[own[i]], one = cg.cells.length === 1, first = !one && cg.cells[0] === i; const b = `border-top:${!r || own[i - 4] !== own[i] ? k : t};border-left:${!c || own[i - 1] !== own[i] ? k : t};${r === 3 ? `border-bottom:${k};` : ''}${c === 3 ? `border-right:${k};` : ''}`, L = first ? `${cg.target}${cg.op === 'x' ? ' ×' : ''}` : ''; if (first) K.page().printed.push(L); return `<div style="position:relative;width:${s}px;height:${s}px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:28px;line-height:34px;${b}background:${one ? T.cream : '#FFFFFF'}" data-im-box${one ? '' : ` data-im-key="${v}" data-im-sud="${i}"`}>${one ? v : ''}${first ? `<span style="position:absolute;left:5px;top:2px;font-weight:800;font-size:15px;line-height:19px;color:${T.teal}">${esc(L)}</span>` : ''}</div>`; }).join('')}</div>`; };
const duo = (sum, n, op = '+') => { const o = []; const f = (from, L) => { if (L.length === n) { if (L.reduce((a, b) => (op === '+' ? a + b : a * b)) === sum) o.push(L.slice()); return; } for (let i = from; i <= 4; i++) f(i + 1, [...L, i]); }; f(1, []); return o; };
PAGES['G3-472'] = {
  mode: 'gabbie', title: 'Rompicapi a gabbie 4 × 4', replaces: true,
  how: { 1: 'Le caselle color crema hanno già il numero. Poi si cercano le gabbie con una sola possibilità.', 2: 'Il bambino scrive a matita i numeri possibili in una gabbia e poi controlla riga e colonna.', 3: 'Nella gabbia con il segno × i numeri si moltiplicano.' },
  know: 'Una gabbia è un gruppo di caselle con il bordo spesso. Ogni rompicapo ha una sola soluzione.', need: { 1: 'Matita e gomma.', 2: 'Matita e gomma.', 3: 'Matita e gomma.' }, talk: { 1: 'Quale gabbia hai completato per prima?', 2: 'Quale gabbia ha più possibilità?', 3: 'La gabbia con il segno × aiuta di più o di meno?' },
  fn(lv) {
    const z = [0, 1].map(() => CAGES.generate({ n: 4, level: lv, rng: K.page().rng })), G = lv === 1 ? th([[[3, 2], [7, 2], [6, 3]], [[4, 2], [6, 2], [9, 3]], [[7, 2], [3, 2], [8, 3]], [[6, 2], [4, 2], [7, 3]], [[3, 2], [7, 2], [9, 3]]]) : lv === 2 ? th([[[4, 2], [6, 2], [7, 3]], [[7, 2], [3, 2], [8, 3]], [[6, 2], [7, 2], [6, 3]], [[3, 2], [4, 2], [9, 3]], [[3, 2], [7, 2], [7, 3]]]) : th([[[12, 2, 'x'], [6, 2, 'x'], [8, 3]], [[8, 2, 'x'], [3, 2, 'x'], [9, 3]], [[6, 2, 'x'], [8, 2, 'x'], [7, 3]], [[4, 2, 'x'], [12, 2, 'x'], [6, 3]], [[3, 2, 'x'], [12, 2, 'x'], [7, 3]]]);
    return { html: [
      read(`In ogni riga e in ogni colonna i numeri 1, 2, 3 e 4 stanno una volta sola. Il numero nell’angolo della gabbia è la somma dei suoi numeri.${lv === 3 ? ' Con il segno × è il prodotto.' : ''}`),
      part('Una gabbia tutta nella stessa riga: quali numeri ci sono?', () => `<div style="display:grid;grid-template-columns:1fr 1fr 1.24fr;gap:9px;width:${K.W}px">${G.map(([s, n, op], i) => voce(i, () => { const w = duo(s, n, op || '+'); if (w.length !== 1) throw new Error('it-mat-3 gabbia ' + s); note(`${w[0].join(', ')} (in qualsiasi ordine)`); return text(`${n} caselle, ${op ? 'prodotto' : 'somma'} ${s}:`, { fs: op ? 15 : 16, w: op ? 92 : 76 }) + w[0].map((x) => box(String(x), { w: 31, h: 36, fact: { t: 'gabbia', s, n, op: op || '+' } })).join(''); }, { h: 62, st: 'padding:7px 7px;gap:5px' })).join('')}</div>`),
      part('Completa i due rompicapi.', () => cols(z.map((q, i) => voce(i, () => { note([0, 1, 2, 3].map((r) => q.solution.slice(4 * r, 4 * r + 4).join(' ')).join(' / ')); return gabbie(q, 68); }, { h: 292, st: 'justify-content:center;gap:12px;padding:8px' })), 2)),
      part('Quale casella hai trovato per prima? Come hai fatto?', () => { note('risposta libera'); return lines(2); })] };
  },
};
module.exports = { PAGES, FR, STRAT, FIG, duo };

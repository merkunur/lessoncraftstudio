/** _it-mat-1-g1-c.js: Italian matematica for classe prima, part c (batch it-mat-1), February to June: strategies, difference, the equals sign, two-step problems, equal groups, the hours, euro. The child reads alone now. */
'use strict';
const K = require('./_it-mat-1-kit.js'), G = require('./_it-mat-1-disegni.js');
const { T, W, NB, A, D, SP, part, lab, card, cols, row, text, read, fact, box, eq, choice, pics, lines, draw, svg, tx, flex, colm, pic, kid, KIDS, THING, piu, spots, mix, seat, tag, soldo, eur, note, say, page, up } = K;
const INK = T.ink, CO = T.coral, { omino } = require('./_it-mat-1-g1-a.js');
const PAGES = {}, V = () => (page().v - 1) % 5 + 1, th = (L) => L[V() - 1];
const mid = (html, st = '') => `<div style="display:flex;align-items:center;justify-content:center;line-height:0;${st}">${html}</div>`;
const sub = (s) => { page().printed.push(s); return `<div style="font-weight:800;font-size:16px;line-height:20px;color:${T.teal}">${s}</div>`; };
const big = (s, fs = 22) => { page().printed.push(s); return `<span data-im-box style="font-weight:800;font-size:${fs}px;line-height:${fs + 6}px;white-space:nowrap">${K.esc(K.tie(s))}</span>`; };

/* ------------------------------------------------------------------ G1-674 */
/** two frames of ten: the first a red counters, then b blue ones */
const frames = (a, b, s = 25) => svg(5 * s * 2 + 22, 2 * s + 6, [0, 1].map((f) => Array.from({ length: 10 }, (_, i) => { const x = 3 + f * (5 * s + 14) + (i % 5) * s, y = 3 + Math.floor(i / 5) * s, n = f * 10 + i + 1; return `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#FFFFFF" stroke="${INK}" stroke-width="1.6"/>` + (n <= a + b ? `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s * 0.37}" fill="${n <= a ? '#D9483B' : '#7FB2DE'}" stroke="${INK}" stroke-width="1.6"/>` : ''); }).join('')).join(''), { attr: ` data-im-frames="${a},${b}"` });
/** jumps of one on the line of numbers; hide = only the first number is printed */
const salti = (a, b, w) => { const s = a + b, lo = a - 1, hi = s + 1, st = (w - 40) / (hi - lo), X = (n) => 20 + (n - lo) * st; return svg(w, 62, `<path d="M8 40 H${w - 8}" stroke="${INK}" stroke-width="2.4"/>` + Array.from({ length: hi - lo + 1 }, (_, i) => { const n = lo + i; return `<path d="M${X(n)} 35 V45" stroke="${INK}" stroke-width="1.8"/>` + (n > a ? '' : tx(X(n), 60, n, 14)); }).join('') + Array.from({ length: b }, (_, i) => `<path d="M${X(a + i)} 33 Q${X(a + i + 0.5)} 6 ${X(a + i + 1)} 32" fill="none" stroke="${CO}" stroke-width="2.6"/>`).join('') + `<circle cx="${X(a)}" cy="40" r="5" fill="${CO}"/>`, { attr: ` data-im-hops="${a},${b}"` }); };
const dieci = (a, b) => [`${a} + [${10 - a}] = 10`, `10 + [${b - 10 + a}] = [${a + b}]`], doppio = (a, b) => { const m = Math.min(a, b), d = a + b - 2 * m; return [`${m} + ${m} = [${2 * m}]`, `${2 * m} + [${d}] = [${a + b}]`]; };
const ST1 = [[[[8, 6], [7, 5]], [[8, 7], [9, 8]], [[11, 4], [15, 2]]], [[[9, 4], [8, 5]], [[7, 6], [6, 5]], [[12, 3], [16, 3]]], [[[9, 6], [7, 4]], [[8, 9], [5, 6]], [[13, 4], [14, 2]]], [[[8, 4], [9, 7]], [[7, 8], [6, 7]], [[11, 3], [17, 2]]], [[[9, 5], [8, 3]], [[5, 6], [9, 8]], [[12, 5], [15, 3]]]];
const ST2 = [[[[9, 8], [7, 6]], [[15, 1], [9, 5], [6, 7]]], [[[8, 7], [6, 5]], [[16, 2], [8, 5], [8, 9]]], [[[6, 7], [8, 9]], [[14, 2], [9, 4], [7, 8]]], [[[9, 8], [5, 6]], [[17, 1], [8, 4], [7, 6]]], [[[7, 8], [6, 5]], [[13, 3], [9, 6], [6, 7]]]];
const MODO = ['fino al 10', 'con il doppio', 'conto in avanti'];
/** level 3: the sum, [child, what it says, right?], the slip, the own sum */
const ST3 = [
  [[7, 6], [['Leonardo', '7 + 3 = 10, poi 10 + 3 = 13', 1], ['Giulia', '6 + 6 = 12, poi 12 − 1 = 11', 0], ['Amir', 'da 7 conto 6 passi: 8, 9, 10, 11, 12, 13', 1]], '6 + 6 è 12; manca ancora 1: 12 + 1 = 13', [9, 6]],
  [[9, 8], [['Sofia', '9 + 1 = 10, poi 10 + 8 = 18', 0], ['Mattia', '8 + 8 = 16, poi 16 + 1 = 17', 1], ['Aisha', 'da 9 conto 8 passi: 10, 11, 12, 13, 14, 15, 16, 17', 1]], 'ha già usato 1 per arrivare a 10; di 8 resta 7: 10 + 7 = 17', [8, 5]],
  [[6, 7], [['Aurora', '6 + 6 = 12, poi 12 + 1 = 13', 1], ['Leonardo', '6 + 4 = 10, poi 10 + 3 = 13', 1], ['Tommaso', 'da 6 conto 7 passi: 6, 7, 8, 9, 10, 11, 12', 0]], 'il primo passo va da 6 a 7: 7, 8, 9, 10, 11, 12, 13', [9, 4]],
  [[8, 7], [['Amir', '7 + 7 = 14, poi 14 − 1 = 13', 0], ['Sofia', '8 + 2 = 10, poi 10 + 5 = 15', 1], ['Giulia', 'da 8 conto 7 passi: 9, 10, 11, 12, 13, 14, 15', 1]], '7 + 7 è 14; manca ancora 1: 14 + 1 = 15', [7, 5]],
  [[8, 9], [['Mattia', '8 + 8 = 16, poi 16 + 1 = 17', 1], ['Aisha', '8 + 2 = 10, poi 10 + 9 = 19', 0], ['Tommaso', 'da 9 conto 8 passi: 10, 11, 12, 13, 14, 15, 16, 17', 1]], 'ha già usato 2 per arrivare a 10; di 9 resta 7: 10 + 7 = 17', [8, 6]]];
const tre = () => `<div class="im-r" data-im-box style="width:${W}px;display:flex;justify-content:space-between">${MODO.map((m, i) => { page().printed.push(m); return `<span><b style="color:${T.teal}">${m}</b> ${['7 + 3 + 5', '7 + 7 + 1', '7 → 8 → 9 …'][i]}</span>`; }).join('')}</div>`;
PAGES['G1-674'] = {
  mode: 'strategie-addizione', title: 'Come calcoli 7 + 8? Confronto le strategie',
  how: {
    1: 'Prima ognuno calcola 7 + 8 come vuole e racconta. Poi proviamo tre strategie: fino al 10, con il doppio, conto in avanti. I gettoni nelle griglie fanno vedere che cosa succede.',
    2: 'Il bambino calcola la stessa addizione in due modi e controlla: il risultato è uguale. Poi sceglie la strategia più comoda per ogni operazione e dice perché.',
    3: 'Il bambino legge come hanno calcolato tre bambini e scopre chi ha sbagliato. Poi scrive l’operazione corretta e mostra il suo modo per un’altra addizione.',
  },
  need: 'Due griglie del dieci e venti gettoni di due colori.',
  know: { 1: 'Il doppio di 7 è 7 + 7. Le tre strategie danno sempre lo stesso risultato.', 2: 'Il doppio di 7 è 7 + 7. Conto in avanti è comodo quando si aggiunge poco; fino al 10 quando un numero è vicino a 10; con il doppio quando i due numeri sono vicini.', 3: 'Non c’è una strategia migliore per tutti: va bene quella che il bambino sa spiegare.' },
  talk: { 1: 'Quale strategia ti piace di più?', 2: 'Quando è comodo contare in avanti?', 3: 'Che cosa diresti al bambino che ha sbagliato?' },
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const [Te, Do, Av] = ST1[v - 1], c2 = (L, f, h) => cols(L.map(([a, b], i) => { const l = lab(i); return card(f(l, a, b), { h }); }), 2);
      return { html: [
        part('Arrivo fino al 10.', () => c2(Te, (l, a, b) => `<div style="display:flex;flex-direction:column;gap:9px"><div style="display:flex;gap:8px;align-items:center">${l}${big(`${a} + ${b}`)}</div>${frames(a, b, 26)}${eq(dieci(a, b)[0])}${eq(dieci(a, b)[1])}</div>`, 216)),
        part('Uso il doppio.', () => c2(Do, (l, a, b) => `<div style="display:flex;flex-direction:column;gap:9px"><div style="display:flex;gap:8px;align-items:center">${l}${big(`${a} + ${b}`)}</div>${eq(doppio(a, b)[0])}${eq(doppio(a, b)[1])}</div>`, 150)),
        part('Conto in avanti sulla linea dei numeri.', () => c2(Av, (l, a, b) => `<div style="display:flex;flex-direction:column;gap:8px">${row([l, eq(`${a} + ${b} = [${a + b}]`)], 8)}${salti(a, b, 300)}</div>`, 130)),
      ] };
    }
    if (lv === 2) {
      const [B, Q] = ST2[v - 1];
      return { html: [
        part('Calcola in due modi. Il risultato è uguale?', () => cols(B.map(([a, b], i) => { const l = lab(i); return card(`<div style="display:flex;flex-direction:column;gap:9px;width:100%"><div style="display:flex;gap:8px;align-items:center">${l}${big(`${a} + ${b}`)}</div>${sub(MODO[0])}${eq(dieci(a, b)[0])}${eq(dieci(a, b)[1])}${sub(MODO[1])}${eq(doppio(a, b)[0])}${eq(doppio(a, b)[1])}</div>`, { h: 276 }); }), 2)),
        part('Scegli una strategia e cerchiala. Poi scrivi il risultato.', () => Q.map(([a, b], i) => { const l = lab(i); note(`${a} + ${b} = ${a + b}; ${a > 10 ? `qui è comodo contare in avanti: ${a} è già oltre il 10` : 'ogni strategia va bene'}`); return card(`${l}<div style="width:172px">${eq(`${a} + ${b} = [${a + b}]`, { nokey: 1, fs: 24, w: 56, h: 50 })}</div><div style="flex:1;display:flex;justify-content:flex-end">${choice(MODO, MODO, { nokey: 1, gap: 8, nw: 1, fs: 17, fact: { t: 'free3' } })}</div>`, { h: 84 }); })),
      ] };
    }
    const [[a, b], C, err, [x, y]] = ST3[v - 1], s = a + b, wrong = C.find((c) => !c[2]);
    return { html: [
      part(`Tre bambini hanno calcolato ${a} + ${b}. Chi ha sbagliato? Cerchia il nome.`, () => { note(`${wrong[0]}: ${err}`); return `<div data-im-item="q" data-im-need="1"${fact({ t: 'who', a, b, says: C.map((c) => c.slice(0, 2)) })} style="display:flex;flex-direction:column;gap:9px">${C.map(([n, t, ok]) => { page().printed.push(n); return card(`${kid(KIDS.indexOf(n), 72)}<span class="im-p" data-im-opt="${n}" data-im-right="${ok ? 0 : 1}" data-im-box style="font-size:18px;line-height:24px;min-width:88px">${n}</span>${text(`«${up(t)}»`, { w: 420, fs: 19 })}`, { h: 98 }); }).join('')}</div>`; }),
      part('Scrivi l’operazione giusta.', () => eq(`${a} + ${b} = [${s}]`, { fs: 26, w: 68, h: 54 })),
      part(`Come calcoli tu ${x} + ${y}? Disegna o scrivi.`, () => { note(`${x + y}, il modo del bambino`); return row([draw(566, 200), box(String(x + y), { w: 86, h: 66, fact: { t: 'sum', a: x, b: y } })], 18); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-677 */
const linea = (lo, hi, w, o = {}) => { const st = (w - 44) / (hi - lo), X = (n) => 22 + (n - lo) * st, y = 40; return svg(w, 66, `<path d="M8 ${y} H${w - 6}" stroke="${INK}" stroke-width="2.4"/>` + Array.from({ length: hi - lo + 1 }, (_, i) => `<path d="M${X(lo + i)} ${y - 6} V${y + 6}" stroke="${INK}" stroke-width="1.8"/>` + tx(X(lo + i), y + 23, lo + i, 15)).join('') + (o.marks || []).map((m) => `<circle cx="${X(m)}" cy="${y}" r="6" fill="${CO}" stroke="${INK}" stroke-width="1.2"/>`).join('') + (o.hops || []).map(([a, b]) => `<path d="M${X(a)} ${y - 8} Q${(X(a) + X(b)) / 2} ${y - 8 - Math.min(44, 22 + (b - a) * 5)} ${X(b)} ${y - 8}" fill="none" stroke="${CO}" stroke-width="2.8"/>`).join(''), { attr: ` data-im-line20="${lo}-${hi}|${(o.marks || []).join()}|${(o.hops || []).map((x) => x.join('-')).join()}"` }); };
const DI1 = [[[14, 16], [10, 14], [7, 10], [8, 12]], [[13, 15], [9, 12], [6, 10], [11, 16]], [[15, 18], [8, 10], [9, 13], [12, 17]], [[16, 18], [11, 14], [5, 9], [13, 18]], [[12, 14], [7, 11], [14, 17], [6, 11]]];
const DI2 = [[[13, 9], [16, 8], [12, 6], [15, 6], [14, 7]], [[12, 9], [14, 8], [15, 7], [11, 6], [17, 9]], [[13, 8], [15, 9], [12, 7], [16, 7], [14, 6]], [[11, 8], [17, 8], [13, 6], [14, 9], [15, 8]], [[12, 8], [16, 9], [13, 7], [11, 5], [18, 9]]];
const DI3 = [[[14, 2], [15, 12], [17, 16], [17, 2]], [[18, 16], [13, 2], [19, 3], [16, 13]], [[15, 1], [14, 11], [20, 18], [18, 3]], [[19, 17], [16, 2], [13, 11], [15, 3]], [[17, 3], [12, 10], [20, 2], [18, 15]]];
const DI3S = [['Sul pulmino ci sono 13 posti. 7 persone sono sedute. Quanti posti sono liberi?', 13, 7, 'posti'], ['Nel parcheggio ci sono 14 posti. 8 sono occupati. Quanti posti sono liberi?', 14, 8, 'posti'], ['Intorno al tavolo ci sono 12 sedie. 7 bambini sono seduti, uno su ogni sedia. Quante sedie sono libere?', 12, 7, 'sedie'], ['Nell’album di Omar una pagina ha posto per 16 figurine. Omar ne ha già attaccate 11. Quante ne mancano?', 16, 11, 'figurine'], ['Un libro ha 18 pagine. Ioana ne ha già lette 12. Quante pagine le restano?', 18, 12, 'pagine']];
PAGES['G1-677'] = {
  mode: 'differenza-avanti', title: 'La differenza: conto in avanti da 8 a 12',
  how: {
    1: 'La differenza dice quanto manca da un numero all’altro. Il bambino comincia dal numero più piccolo, conta i salti fino al più grande e completa la sottrazione.',
    2: 'Adesso i salti sono due: prima fino al 10, poi il resto. Il bambino scrive i due salti e li mette insieme.',
    3: 'Il bambino guarda i due numeri: se tolgo poco, tolgo; se i numeri sono vicini, conto in avanti. Cerchia il modo più veloce e calcola. Poi risolve il problema con un disegno.',
  },
  need: 'Una matita e la linea dei numeri fino a 20.',
  know: '12 − 8 si può fare in due modi: tolgo 8 da 12, oppure mi chiedo quanto manca da 8 per arrivare a 12. Il risultato è lo stesso.',
  talk: { 1: 'Da quale numero parti? Perché?', 2: 'Perché ci fermiamo proprio al 10?', 3: 'Come hai capito quale modo è più veloce?' },
  fn(lv) {
    const v = V();
    if (lv === 1) {
      return { html: [part('Conta i salti e scrivi la differenza.', () => DI1[v - 1].map(([b, a], i) => { const l = lab(i), lo = Math.max(0, Math.min(b - 3, 9)), n = a - b; note(`${n} salti`); return card(`<div style="display:flex;flex-direction:column;gap:8px;width:100%"><div style="display:flex;align-items:center;gap:9px">${l}${text(`Da ${b} a ${a} ci sono`)}${box(String(n), { w: 52, h: 44, fact: { t: 'hops', b, a } })}${text('salti.')}<span style="flex:1"></span>${eq(`${a} − ${b} = [${n}]`, { fs: 23, w: 52, h: 44 })}</div>${linea(lo, lo + 11, 640, { marks: [b, a], hops: Array.from({ length: n }, (_, j) => [b + j, b + j + 1]) })}</div>`, { h: 150 }); }))] };
    }
    if (lv === 2) {
      const L = DI2[v - 1];
      return { html: [
        part('Prima fino al 10, poi avanti.', () => L.slice(0, 3).map(([a, b], i) => card(`<div style="display:flex;flex-direction:column;gap:8px;width:100%">${linea(5, 18, 640, { marks: [b, a], hops: [[b, 10], [10, a]] })}<div style="display:flex;align-items:center;gap:28px">${lab(i)}${eq(`[${10 - b}] + [${a - 10}] = [${a - b}]`)}${eq(`${a} − ${b} = [${a - b}]`)}</div></div>`, { h: 138 }))),
        part('Adesso senza linea.', () => cols(L.slice(3).map(([a, b], i) => card(`<div style="display:flex;flex-direction:column;gap:9px">${row([lab(i), eq(`${a} − ${b} = [${a - b}]`, { fs: 23, w: 54, h: 46 })], 8)}${eq(`${b} + [${10 - b}] = 10`)}${eq(`10 + [${a - 10}] = ${a}`)}</div>`, { h: 158 })), 2)),
      ] };
    }
    const [s, a, b, w] = DI3S[v - 1], M = ['tolgo', 'conto in avanti'];
    return { html: [
      part('Quale modo è più veloce? Cerchialo, poi calcola.', () => DI3[v - 1].map(([x, y], i) => { const l = lab(i), r = y <= 3 ? M[0] : M[1]; note(`${r}, ${x} − ${y} = ${x - y}`); return card(`${l}<div style="width:180px">${eq(`${x} − ${y} = [${x - y}]`, { nokey: 1, fs: 23, w: 54, h: 46 })}</div><div style="flex:1;display:flex;justify-content:flex-end">${choice(M, r, { nokey: 1, gap: 14, nw: 1, fact: { t: 'quick', a: x, b: y } })}</div>`, { h: 78 }); })),
      part('Leggi, disegna e rispondi.', () => { note(`${a} − ${b} = ${a - b}; ${a - b} ${w}`); return card(`<div style="display:flex;flex-direction:column;gap:12px;width:100%">${text(s, { fs: 19 })}${draw(646, 128)}<div style="display:flex;align-items:center;gap:24px">${eq(`[${a}] − [${b}] = [${a - b}]`, { nokey: 1, fs: 24, w: 56, h: 48, fact: { t: 'story' } })}<span style="flex:1"></span>${text('Risposta:')}${box(String(a - b), { w: 56, h: 48 })}${text(w)}</div></div>`, { h: 274 }); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-453 */
const calc = (s) => s.split(/ (?=[+−])/).reduce((t, x) => { const n = Number(x.replace(/[^\d]/g, '')); return x.includes('−') ? t - n : t + n; }, 0), segno = (a, b) => (calc(a) < calc(b) ? '<' : calc(a) > calc(b) ? '>' : '=');
const UG1 = [[[5, 5], [7, 4]], [[6, 8], [6, 6]], [[8, 3], [7, 7]], [[4, 4], [5, 9]], [[8, 8], [9, 6]]];
const UG1B = [['5 + 2|7', '4 + 4|9', '8 − 3|4', '6 + 3|9', '10 − 2|6', '7 − 1|8'], ['3 + 3|5', '9 − 2|7', '2 + 6|9', '8 − 4|3', '5 + 5|10', '6 + 1|8'], ['9 − 4|3', '6 − 2|5', '7 + 1|8', '8 − 1|10', '3 + 7|9', '4 + 5|9'], ['6 + 4|9', '9 − 1|10', '5 + 1|7', '10 − 5|5', '2 + 5|6', '7 − 3|4'], ['8 + 2|10', '6 − 3|2', '7 + 2|9', '4 + 3|8', '10 − 4|7', '5 + 4|8']];
const UG2 = [['5 + 3|4 + 4', '9 + 2|10 + 2', '15 − 5|5 + 5', '6 + 6|13 − 2', '7 + 5|6 + 5', '12 − 4|3 + 6'], ['8 + 3|7 + 3', '6 + 4|5 + 5', '14 − 4|9 + 2', '9 + 9|20 − 3', '11 − 2|4 + 6', '7 + 7|8 + 6'], ['13 − 3|12 − 1', '8 + 8|10 + 6', '10 + 5|9 + 5', '7 + 2|3 + 6', '6 + 7|7 + 7', '16 − 6|4 + 5'], ['15 − 10|2 + 4', '9 + 4|10 + 2', '8 + 4|6 + 6', '5 + 8|9 + 5', '18 − 6|5 + 6', '17 − 7|3 + 7'], ['19 − 9|6 + 3', '6 + 5|13 − 1', '4 + 7|5 + 5', '9 + 3|7 + 5', '14 − 5|5 + 6', '8 + 5|10 + 3']];
const UG3 = [['8 + [3] = 5 + 6', '[9] + 1 = 7 + 3', '14 − 4 = 6 + [4]', '12 = 8 + [4]'], ['6 + [6] = 7 + 5', '[8] + 2 = 5 + 5', '13 − 3 = 8 + [2]', '15 = 9 + [6]'], ['9 + [2] = 8 + 3', '[7] + 7 = 10 + 4', '16 − 6 = 3 + [7]', '11 = 6 + [5]'], ['7 + [6] = 9 + 4', '[4] + 8 = 6 + 6', '18 − 8 = 5 + [5]', '14 = 9 + [5]'], ['5 + [7] = 8 + 4', '[6] + 9 = 10 + 5', '20 − 10 = 9 + [1]', '13 = 7 + [6]']];
const UG3V = [['6 = 4 + 2', '5 + 3 = 8 + 1', '9 = 9', '4 + 5 = 5 + 4'], ['3 + 4 = 7 + 2', '8 = 10 − 2', '6 + 2 = 2 + 6', '10 = 5'], ['7 + 3 = 3 + 7', '12 = 12', '6 + 3 = 9 + 1', '5 = 9 − 4'], ['8 + 1 = 9 + 1', '7 = 3 + 4', '15 = 5 + 1', '10 − 3 = 8 − 1'], ['10 = 6 + 4', '2 + 9 = 9 + 2', '4 + 4 = 8 + 4', '7 − 7 = 5 − 5']];
PAGES['G1-453'] = {
  mode: 'segno-uguale', title: 'Confronta le operazioni',
  how: {
    1: 'Prima mettiamo cubetti uguali sui due piatti di una bilancia: quando sta in equilibrio, scriviamo =. Il bambino conta i cubetti, scrive i numeri e mette il segno. Poi calcola e confronta.',
    2: 'Il bambino calcola le due operazioni, scrive i risultati nei quadrati piccoli e poi mette <, > oppure = nel tondo.',
    3: 'Il bambino trova il numero che manca, così le due parti hanno lo stesso valore. Poi decide se le scritture sono vere o false.',
  },
  need: { 1: 'Una bilancia a due piatti e venti cubetti uguali.', 2: 'Una matita e i cubetti per controllare.', 3: 'Una matita e i cubetti per controllare.' },
  know: 'Il segno = non vuol dire «adesso scrivi il risultato». Vuol dire che quello che sta a sinistra vale tanto quanto quello che sta a destra. Nei segni < e > la punta guarda il numero più piccolo.',
  talk: { 1: 'Che cosa devi fare per rimettere in equilibrio la bilancia?', 2: 'Hai trovato due operazioni diverse che hanno lo stesso valore? Quali?', 3: 'Perché si può scrivere anche 6 = 4 + 2?' },
  fn(lv) {
    const v = V(), seg = (k, f) => box(k, { w: 50, h: 50, round: 1, fact: f });
    if (lv === 1) return { html: [
      part('Conta i cubetti. Scrivi i numeri e il segno: <, > oppure =.', () => cols(UG1[v - 1].map(([a, b], i) => { const l = lab(i), s = a < b ? '<' : a > b ? '>' : '='; note(`${a} ${s} ${b}`); return card(`<div style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%"><div style="width:100%;display:flex">${l}${mid(A.weeg({ cubes: a }, { cubes: b }, Math.sign(b - a), { w: 288, h: 186, cube: 22 }), 'flex:1')}</div><div${fact({ t: 'bal', a, b })} style="display:flex;gap:12px;align-items:center">${box(String(a), { w: 56, h: 52 })}${seg(s)}${box(String(b), { w: 56, h: 52 })}</div></div>`, { h: 288 }); }), 2)),
      part('Calcola e scrivi il segno.', () => cols(UG1B[v - 1].map((x, i) => { const [a, b] = x.split('|'), l = lab(i), s = segno(a, b); note(`${a} ${s} ${b}${/[+−]/.test(a) ? ` (${calc(a)} e ${b})` : ''}`); return card(`${l}<div style="flex:1;display:flex;align-items:center;justify-content:center;gap:14px"><span style="width:84px;text-align:right">${big(a, 24)}</span>${seg(s, { t: 'cmp', a, b })}<span style="width:40px">${big(b, 24)}</span></div>`, { h: 86 }); }), 2)),
    ] };
    if (lv === 2) return { html: [part('Calcola le due parti. Scrivi <, > oppure =.', () => UG2[v - 1].map((x, i) => { const [a, b] = x.split('|'), l = lab(i), s = segno(a, b); note(`${a} ${s} ${b} (${calc(a)} e ${calc(b)})`); const side = (t) => `<div style="display:flex;align-items:center;gap:14px;width:220px;justify-content:center">${big(t, 25)}${box(String(calc(t)), { w: 54, h: 46, fact: { t: 'val', e: t } })}</div>`; return card(`${l}${side(a)}${seg(s, { t: 'cmp', a, b })}${side(b)}`, { h: 97, st: 'justify-content:space-around' }); }))] };
    return { html: [
      part('Scrivi il numero che manca: le due parti hanno lo stesso valore.', () => cols(UG3[v - 1].map((x, i) => card(lab(i) + eq(x, { fs: 24, w: 56, h: 50 }), { h: 88 })), 2)),
      part('È vero o falso? Cerchia V o F.', () => UG3V[v - 1].map((x, i) => { const [a, b] = x.split(' = '), l = lab(i), t = calc(a) === calc(b); note(`${x}: ${t ? 'V' : `F (${calc(a)} e ${calc(b)})`}`); return card(`${l}<div style="flex:1">${big(x, 24)}</div>${choice(['V', 'F'], t ? 'V' : 'F', { nokey: 1, gap: 14, nw: 1, minW: 56, fact: { t: 'eq', a, b } })}`, { h: 70 }); })),
      part('Scrivi tu due parti che hanno lo stesso valore.', () => { note(`per esempio ${th(['6 + 3 = 4 + 5', '7 + 2 = 10 − 1', '5 + 6 = 9 + 2', '8 + 4 = 6 + 6', '9 + 1 = 12 − 2'])}`); return `<div data-im-own="1">${card(lines(1, '', '', 280, 46) + big('=', 28) + lines(1, '', '', 280, 46), { h: 78, st: 'justify-content:space-around' })}</div>`; }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-908: [text, first, second, what the answer counts, how the answer begins] */
const op = (s) => { const [a, o, b] = s.split(' '); return [s, o === '+' ? +a + +b : +a - +b]; };
const PR1 = [
  [['In un vaso ci sono 8 tulipani e 9 margherite. 5 fiori sono appassiti e li tolgo. Quanti fiori restano?', '8 + 9', '17 − 5', 'fiori'], ['Un trenino ha 12 vagoni. Ne stacco 3 e poi ne attacco 4. Quanti vagoni ha adesso?', '12 − 3', '9 + 4', 'vagoni']],
  [['Nel cesto ci sono 7 mele rosse e 6 mele verdi. Ne mangiamo 4. Quante mele restano?', '7 + 6', '13 − 4', 'mele'], ['Sull’autobus ci sono 14 persone. Alla fermata ne scendono 5 e ne salgono 8. Quante persone ci sono adesso?', '14 − 5', '9 + 8', 'persone']],
  [['Al parco giocano 8 bambine e 9 bambini. 6 vanno a casa. Quanti restano al parco?', '8 + 9', '17 − 6', 'bambini e bambine'], ['Nel parcheggio ci sono 15 automobili. Ne partono 6 e ne arrivano 3. Quante automobili ci sono adesso?', '15 − 6', '9 + 3', 'automobili']],
  [['Youssef ha 12 biglie blu e 5 biglie gialle. Ne regala 3 a un amico. Quante biglie gli restano?', '12 + 5', '17 − 3', 'biglie'], ['Nella libreria della classe ci sono 16 libri. Ne prestiamo 7. Poi ne arrivano 4 nuovi. Quanti libri ci sono adesso?', '16 − 7', '9 + 4', 'libri']],
  [['La nonna prepara 10 frittelle e poi altre 8. Ne mangiamo 9. Quante frittelle restano?', '10 + 8', '18 − 9', 'frittelle'], ['Nello stagno ci sono 11 anatre. 4 volano via e poi ne arrivano 6. Quante anatre ci sono adesso?', '11 − 4', '7 + 6', 'anatre']]];
const PR2 = [
  [['Sofia ha 14 figurine. Suo fratello gliene regala 6. Poi Sofia ne dà 4 a Chen. Quante figurine ha adesso Sofia?', '14 + 6', '20 − 4', 'figurine'], ['Nella ciotola del gatto ci sono 10 croccantini. Omar ne aggiunge 6 e poi ancora 3. Quanti croccantini ci sono adesso?', '10 + 6', '16 + 3', 'croccantini']],
  [['Aurora ha 13 euro nel salvadanaio. Lo zio gliene regala 5. Poi Aurora compra un libro da 8 euro. Quanti euro le restano?', '13 + 5', '18 − 8', 'euro'], ['Il gelataio vende 9 gelati al cioccolato, 6 al limone e 4 alla fragola. Quanti gelati vende in tutto?', '9 + 6', '15 + 4', 'gelati']],
  [['Nella scatola ci sono 20 pastelli. Omar ne prende 6 ed Emma ne prende 3. Quanti pastelli restano nella scatola?', '20 − 6', '14 − 3', 'pastelli'], ['Blessing raccoglie 12 conchiglie e il papà gliene dà altre 7. Poi lascia sulla spiaggia 9 conchiglie rotte. Quante ne porta a casa?', '12 + 7', '19 − 9', 'conchiglie']],
  [['In cortile ci sono 8 bambini. Ne arrivano 7 e dopo ne arrivano ancora 5. Quanti bambini ci sono adesso?', '8 + 7', '15 + 5', 'bambini'], ['Un libro ha 20 pagine. Lorenzo ne legge 8 lunedì e 5 martedì. Quante pagine gli restano?', '20 − 8', '12 − 5', 'pagine']],
  [['La pasticcera ha 19 paste. Ne vende 6 al mattino e 4 al pomeriggio. Quante paste restano?', '19 − 6', '13 − 4', 'paste'], ['Chen ha 11 adesivi. La sorella gliene dà 8. Poi lui ne regala 5 ad Amir. Quanti adesivi ha adesso Chen?', '11 + 8', '19 − 5', 'adesivi']]];
/** level 3: [text, first operations offered, the right ones, the two operations, what] */
const PR3 = [
  [['In classe ci sono 10 bambini e 13 bambine. Oggi mancano in 3. Quanti sono presenti?', ['10 + 13', '13 − 10', '13 + 3'], ['10 + 13'], ['10 + 13', '23 − 3'], 'presenti'], ['La maestra ha 20 pennarelli. Ne dà 5 al gruppo rosso e 6 al gruppo blu. Quanti gliene restano?', ['20 + 5', '5 + 6', '20 − 5'], ['5 + 6', '20 − 5'], ['20 − 5', '15 − 6'], 'pennarelli']],
  [['Al cinema ci sono 12 adulti e 14 bambini. 6 persone escono prima della fine. Quante persone restano?', ['14 − 12', '12 + 14', '14 + 6'], ['12 + 14'], ['12 + 14', '26 − 6'], 'persone'], ['Ginevra ha 18 perline. Ne usa 7 per un braccialetto e 4 per un anello. Quante gliene restano?', ['7 + 4', '18 − 7', '18 + 7'], ['7 + 4', '18 − 7'], ['18 − 7', '11 − 4'], 'perline']],
  [['In palestra ci sono 11 palle rosse e 9 palle blu. 5 palle sono sgonfie. Quante sono gonfie?', ['11 + 9', '11 − 9', '9 + 5'], ['11 + 9'], ['11 + 9', '20 − 5'], 'palle'], ['Il nonno ha 15 uova. Ne usa 3 per la frittata e 6 per la torta. Quante uova restano?', ['15 + 3', '15 − 3', '3 + 6'], ['15 − 3', '3 + 6'], ['15 − 3', '12 − 6'], 'uova']],
  [['Un contadino ha 16 pecore e 8 capre. 4 animali sono nella stalla, gli altri sono sul prato. Quanti animali sono sul prato?', ['8 + 4', '16 − 8', '16 + 8'], ['16 + 8'], ['16 + 8', '24 − 4'], 'animali'], ['Tommaso ha 20 figurine. Ne regala 8 a Mattia e 2 ad Aisha. Quante figurine gli restano?', ['20 − 8', '20 + 8', '8 + 2'], ['20 − 8', '8 + 2'], ['20 − 8', '12 − 2'], 'figurine']],
  [['In biblioteca ci sono 13 libri di animali e 12 libri di fiabe. 5 libri sono in prestito. Quanti libri sono sullo scaffale?', ['13 − 12', '12 + 5', '13 + 12'], ['13 + 12'], ['13 + 12', '25 − 5'], 'libri'], ['Sul vassoio ci sono 17 pizzette. I bambini ne mangiano 6 e i genitori ne mangiano 5. Quante pizzette restano?', ['6 + 5', '17 + 6', '17 − 6'], ['6 + 5', '17 − 6'], ['17 − 6', '11 − 5'], 'pizzette']]];
PAGES['G1-908'] = {
  mode: 'due-operazioni', title: 'Due domande, due operazioni',
  how: {
    1: 'Leggiamo il problema due volte. Il bambino sottolinea i numeri e la domanda. Prima trova quanti sono dopo il primo fatto, poi quanti sono alla fine. I segni ci sono già.',
    2: 'Il bambino scrive i dati, poi le due operazioni con il segno e la risposta. Se serve, disegna la storia sul quaderno.',
    3: 'Il bambino cerchia ogni operazione con cui si può cominciare: a volte una sola, a volte due. Poi scrive le sue due operazioni e la risposta.',
  },
  need: 'Una matita e gettoni fino a 30.',
  know: { 1: 'Il risultato della prima operazione è il primo numero della seconda.', 2: 'Nei DATI scriviamo i numeri con il loro nome: 14 figurine, 6 figurine in regalo.', 3: 'Quando si toglie due volte, si può togliere una volta alla volta oppure sommare prima le due parti: il risultato è lo stesso.' },
  talk: { 1: 'Che cosa succede prima? E dopo?', 2: 'Quale domanda è nascosta nel problema?', 3: 'Chi ha cominciato con un’altra operazione? Il risultato è uguale?' },
  fn(lv) {
    const v = V(), H = (s) => `<div style="font-weight:800;font-size:15px;line-height:19px;color:${T.teal};width:178px">${s}</div>`;
    const testa = (l, s) => `<div style="display:flex;gap:6px">${l}${text(s, { w: 606, fs: 19 })}</div>`;
    const riga = (h, x) => { page().printed.push(h); return `<div style="display:flex;align-items:center;gap:10px">${H(h)}${x}</div>`; };
    /** the same result in another order: take the two parts together first, best shown with a problem that takes away twice */
    const altro = () => { const Q = PR2[v - 1].map(([, a, b]) => [a.split(' '), b.split(' ')]), t = Q.find(([a, b]) => a[1] === '−' && b[1] === '−') || Q.find(([a, b]) => a[1] === '+' && b[1] === '+'), [a, b] = t, s = +a[2] + +b[2]; return `Va bene anche un altro ordine, se il risultato è lo stesso: per esempio ${a[2]} + ${b[2]} = ${s} e ${a[0]} ${a[1]} ${s} = ${a[1] === '−' ? +a[0] - s : +a[0] + s}.`; };
    if (lv < 3) return { ...(lv === 2 ? { key: altro() } : {}), html: [part(lv === 1 ? 'Leggi il problema. Completa le due operazioni e la risposta.' : 'Leggi il problema. Scrivi i dati, le operazioni e la risposta.', () => (lv === 1 ? PR1 : PR2)[v - 1].map(([s, a, b, w], i) => {
      const l = lab(i), [A1, r1] = op(a), [B1, r2] = op(b), f = (e, r, k) => { const [x, o, y] = e.split(' '); return lv === 1 ? (k ? `[${x}] ${o} [${y}] = [${r}]` : `${x} ${o} ${y} = [${r}]`) : `[${x}] [${o}] [${y}] = [${r}]`; };
      note(`${a} = ${r1}`); note(`${b} = ${r2}`); note(`${r2} ${w}`); void A1; void B1;
      return card(`<div data-im-story="1" style="display:flex;flex-direction:column;gap:${lv === 1 ? 14 : 9}px;width:100%">${testa(l, s)}${lv === 2 ? riga('DATI', lines(1, '', '', 440, 38)) : ''}${riga('PRIMA OPERAZIONE', eq(f(a, r1, 0), { nokey: 1, fs: 24, w: 56, h: 48, fact: { t: 'step', e: a } }))}${riga('SECONDA OPERAZIONE', eq(f(b, r2, 1), { nokey: 1, fs: 24, w: 56, h: 48, fact: { t: 'step', e: b } }))}${riga('RISPOSTA', box(String(r2), { w: 58, h: 46, fact: { t: 'answer', a, b } }) + text(w))}</div>`, { h: lv === 1 ? 300 : 316 });
    }))] };
    return { html: [part('Cerchia ogni operazione con cui puoi cominciare. Poi risolvi.', () => PR3[v - 1].map(([s, O, R, [a, b], w], i) => {
      const l = lab(i), r1 = op(a)[1], r2 = op(b)[1]; note(`si può cominciare con ${R.join(' oppure con ')}`); note(R.length > 1 ? `${a} = ${r1}, ${b} = ${r2}; oppure ${R.find((x) => x !== a)} = ${op(R.find((x) => x !== a))[1]}, ${a.split(' ')[0]} − ${op(R.find((x) => x !== a))[1]} = ${r2}` : `${a} = ${r1}, ${b} = ${r2}`); note(`${r2} ${w}`);
      return card(`<div data-im-story="1" style="display:flex;flex-direction:column;gap:13px;width:100%">${testa(l, s)}<div style="padding-left:30px">${choice(O, R, { nokey: 1, gap: 18, nw: 1, fs: 20, minW: 96, fact: { t: 'first', s, a, b } })}</div>${[['PRIMA OPERAZIONE', a, r1], ['SECONDA OPERAZIONE', b, r2]].map(([h, e, r]) => { const [x, o, y] = e.split(' '); return riga(h, R.length > 1 ? `<span data-im-own="1" style="display:flex;align-items:center;gap:6px">${box(null, { w: 56, h: 46 })}${box(null, { w: 36, h: 36, round: 1 })}${box(null, { w: 56, h: 46 })}${big('=', 24)}${box(null, { w: 56, h: 46 })}</span>` : eq(`[${x}] [${o}] [${y}] = [${r}]`, { nokey: 1, fs: 24, w: 56, h: 46, fact: { t: 'step', e } })); }).join('')}${riga('RISPOSTA', box(String(r2), { w: 58, h: 46, fact: { t: 'answer', a, b } }) + text(w))}</div>`, { h: 322 });
    }))] };
  },
};

/* ------------------------------------------------------------------ G1-922 */
/** one group: n things in a bag, a box, a basket */
const gruppo = (k, n, w, h) => { const per = n > 6 ? 5 : n > 4 ? 3 : 2, R = Math.ceil(n / per), s = Math.min(Math.floor((w - 22) / per), Math.floor((h - 18) / R), 38); return `<div data-im-n="${n}" style="box-sizing:border-box;width:${w}px;height:${h}px;border:2.6px solid #9A6A3E;border-radius:12px;background:#FBF3E4;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;line-height:0;padding:3px"><div style="display:flex;flex-wrap:wrap;justify-content:center;width:${per * s}px">${Array.from({ length: n }, () => pic(THING[k][0], s)).join('')}</div></div>`; };
/** level 1: [groups, in each, thing, container] */
const GR1 = [[[2, 4, 'biscotto', 'sacchetti'], [4, 5, 'ghianda', 'cestini'], [3, 6, 'pastello', 'scatole']], [[3, 4, 'mela', 'cestini'], [2, 7, 'matita', 'astucci'], [5, 3, 'fiore', 'vasi']], [[4, 3, 'uovo', 'scatole'], [2, 8, 'conchiglia', 'secchielli'], [3, 5, 'fragola', 'piatti']], [[5, 4, 'castagna', 'cestini'], [2, 6, 'arancia', 'sacchetti'], [3, 3, 'palla', 'ceste']], [[4, 4, 'carota', 'mazzi'], [2, 9, 'gomma', 'scatole'], [5, 2, 'pesce', 'acquari']]];
const GR2 = [[['Lorenzo ha 3 mazzi di carte. In ogni mazzo ci sono 10 carte. Quante carte ha in tutto?', 3, 10, 'carte'], ['Ogni bicicletta ha 2 ruote. Quante ruote hanno 6 biciclette?', 6, 2, 'ruote'], ['Ci sono 5 tavoli. Su ogni tavolo ci sono 4 bicchieri. Quanti bicchieri ci sono?', 5, 4, 'bicchieri']],
  [['La nonna compra 2 scatole di uova. In ogni scatola ci sono 6 uova. Quante uova ha comprato?', 2, 6, 'uova'], ['Ogni mano ha 5 dita. Quante dita hanno 4 mani?', 4, 5, 'dita'], ['Nella libreria ci sono 3 ripiani. Su ogni ripiano ci sono 8 libri. Quanti libri ci sono?', 3, 8, 'libri']],
  [['Un triciclo ha 3 ruote. Quante ruote hanno 5 tricicli?', 5, 3, 'ruote'], ['Amir ha 4 pacchetti di figurine. In ogni pacchetto ci sono 6 figurine. Quante figurine ha?', 4, 6, 'figurine'], ['Alla festa ci sono 2 vassoi. Su ogni vassoio ci sono 10 pizzette. Quante pizzette ci sono?', 2, 10, 'pizzette']],
  [['Un gatto ha 4 zampe. Quante zampe hanno 3 gatti?', 3, 4, 'zampe'], ['Emma infila 5 braccialetti. Per ogni braccialetto usa 6 perline. Quante perline usa?', 5, 6, 'perline'], ['Nel pulmino ci sono 4 file di sedili. In ogni fila ci sono 3 posti. Quanti posti ci sono?', 4, 3, 'posti']],
  [['La maestra ha 3 astucci. In ogni astuccio ci sono 9 pennarelli. Quanti pennarelli ci sono?', 3, 9, 'pennarelli'], ['In un paio di calze ci sono 2 calze. Quante calze ci sono in 7 paia?', 7, 2, 'calze'], ['Il papà prepara 4 piatti. Su ogni piatto mette 5 ravioli. Quanti ravioli prepara?', 4, 5, 'ravioli']]];
const GR3 = [[['Il contadino pianta 4 file di insalate. In ogni fila ci sono 5 insalate.', 4, 5, 'insalate'], ['Ci sono 12 ruote di biciclette. Quante biciclette sono?', 12, 2, 'biciclette']], [['Nel teatrino ci sono 3 file di sedie. In ogni fila ci sono 6 sedie.', 3, 6, 'sedie'], ['Nell’armadietto ci sono 10 scarpe. Quante paia di scarpe sono?', 10, 2, 'paia']], [['Il fornaio mette nella teglia 5 file di panini. In ogni fila ci sono 4 panini.', 5, 4, 'panini'], ['I bambini alzano 20 dita, tutte e 5 le dita di ogni mano. Quante mani sono?', 20, 5, 'mani']], [['Sul foglio ci sono 3 file di adesivi. In ogni fila ci sono 7 adesivi.', 3, 7, 'adesivi'], ['Sotto il tavolo si vedono 16 zampe di gatto. Quanti gatti sono?', 16, 4, 'gatti']], [['Nel frutteto ci sono 5 file di alberi. In ogni fila ci sono 3 alberi.', 5, 3, 'alberi'], ['Nel cassetto ci sono 14 calze. Quante paia di calze sono?', 14, 2, 'paia']]];
const somma = (n, k) => Array(n).fill(k).join(' + ');
PAGES['G1-922'] = {
  mode: 'gruppi-uguali', title: 'Tanti gruppi uguali: quanti in tutto?',
  how: {
    1: 'Il bambino guarda i gruppi: sono tutti uguali? Scrive il numero di ogni gruppo e calcola l’addizione.',
    2: 'Il bambino legge, disegna i gruppi e scrive l’addizione: lo stesso numero, tante volte quanti sono i gruppi.',
    3: 'Il bambino sceglie l’addizione che va bene per la storia. Poi fa il contrario: conosce il totale e trova quanti sono i gruppi.',
  },
  need: 'Una matita e 30 gettoni da mettere in gruppi.',
  know: 'Qui basta l’addizione: 5 + 5 + 5 + 5. Il segno della moltiplicazione arriva in classe seconda.',
  talk: { 1: 'Che cosa cambia se in un gruppo c’è una cosa in più?', 2: 'Come conti più in fretta: uno alla volta o a gruppi?', 3: 'Come hai trovato quanti gruppi sono?' },
  fn(lv) {
    const v = V();
    if (lv === 1) return { html: [part('Quanti in ogni gruppo? Quanti in tutto? Completa.', () => GR1[v - 1].map(([n, k, t, c], i) => { const l = lab(i), gw = Math.min(150, Math.floor((600 - (n - 1) * 10) / n)); note(`${somma(n, k)} = ${n * k} ${piu(t)}`); return card(`<div style="display:flex;flex-direction:column;gap:12px;width:100%"><div style="display:flex;align-items:center;gap:8px">${l}${text(`${n} ${c} con ${k} ${piu(t)} ${/e$/.test(c) ? 'ciascuna' : 'ciascuno'}`)}</div>${mid(`<div style="display:flex;gap:10px">${Array.from({ length: n }, () => gruppo(t, k, gw, 92)).join('')}</div>`)}<div style="display:flex;justify-content:center;align-items:center;gap:10px">${eq(`${Array(n).fill(`[${k}]`).join(' + ')} = [${n * k}]`, { nokey: 1, fs: 24, w: 54, h: 48, fact: { t: 'groups', n, k } })}${text(piu(t))}</div></div>`, { h: 220 }); }))] };
    if (lv === 2) return { html: [part('Disegna i gruppi. Scrivi l’addizione e il risultato.', () => GR2[v - 1].map(([s, n, k, w], i) => { const l = lab(i); note(`${somma(n, k)} = ${n * k}; ${n * k} ${w}`); return card(`<div style="display:flex;flex-direction:column;gap:9px;width:100%"><div style="display:flex;gap:6px">${l}${text(s, { w: 610 })}</div>${draw(646, 78)}<div style="display:flex;align-items:center;gap:10px"><div data-im-key="${somma(n, k)}" data-im-write="1"${fact({ t: 'sumOf', n, k })}>${lines(1, '', '', 400, 40).replace('data-im-write="1" ', '')}</div>${big('=', 24)}${box(String(n * k), { w: 60, h: 48, fact: { t: 'total', n, k } })}${text(w)}</div></div>`, { h: 218 }); }))] };
    const [[s, n, k, w], [s2, tot, e, w2]] = GR3[v - 1], r = somma(n, k), O = seat(r, mix([`${n} + ${k}`, somma(2, k)]), spots(1, 3)[0]);
    return { html: [
      part('Quale addizione va bene per la storia? Cerchiala e calcola.', () => { note(`${r} = ${n * k}; ${n * k} ${w}`); return card(`<div style="display:flex;flex-direction:column;gap:14px;width:100%">${text(s, { fs: 19 })}<div style="display:flex;align-items:center;justify-content:space-between">${choice(O, r, { nokey: 1, gap: 12, nw: 1, fs: 19, fact: { t: 'sumfit', n, k } })}</div><div style="display:flex;align-items:center;gap:10px">${text('In tutto:')}${box(String(n * k), { w: 60, h: 48, fact: { t: 'total', n, k } })}${text(w)}</div></div>`, { h: 176 }); }),
      part('E adesso? Disegna i gruppi e rispondi.', () => { note(`${tot / e} ${w2}: ${somma(tot / e, e)} = ${tot}`); return card(`<div style="display:flex;flex-direction:column;gap:12px;width:100%">${text(s2, { fs: 19 })}${draw(646, 132)}<div style="display:flex;align-items:center;gap:10px">${text('Sono')}${box(String(tot / e), { w: 60, h: 48, fact: { t: 'howmany', tot, e } })}${text(w2)}</div></div>`, { h: 256 }); }),
      part(`Inventa una storia per ${th(['3 + 3 + 3', '4 + 4 + 4', '2 + 2 + 2 + 2', '5 + 5 + 5', '6 + 6 + 6'])}.`, () => lines(2, '', 'la storia del bambino', W, 44)),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-913 */
const ORE = ['', 'l’una', 'le due', 'le tre', 'le quattro', 'le cinque', 'le sei', 'le sette', 'le otto', 'le nove', 'le dieci', 'le undici', 'le dodici'], MOM = { mattina: 'del mattino', pomeriggio: 'del pomeriggio', sera: 'di sera', '': '' };
const dire = ([h, m]) => { const x = h > 12 ? h - 12 : h; return ORE[x].replace(/^(le |l’)/, '') + (m ? ' e mezza' : ''); }, alle = (t) => { const x = t[0] > 12 ? t[0] - 12 : t[0]; return (x === 1 ? 'all’una' : 'alle ' + ORE[x].slice(3)) + (t[1] ? ' e mezza' : ''); }, cif = ([h, m]) => `${h > 12 ? h - 12 : h}:${m ? '30' : '00'}`;
const FSC = (id, w, h, v) => G.FS(id, w, h, v), SPC = (id, w, h, v) => SP.scene(id, w, h, v);
/** the school yard with two children at play: the drawing of the school yard, the sign in Italian */
const cortileScuola = (w, h) => FSC('salle-cour', w, h, 1).replace('ÉCOLE', 'SCUOLA').replace('font-size="11"', 'font-size="10"').replace('fill="#2F55A4"', 'fill="#2E8B57"').replace('</svg></div>', `${omino(1, 14, 66, 50, 'rope')}${omino(2, 96, 72, 46, 'ball')}</svg></div>`);
const EVE = {
  sveglia: ['mi sveglio', 'Mi sveglio', [7, 0], (w, h, v) => FSC('j-reveil', w, h, v), 'mattina'], colazione: ['faccio colazione', 'Faccio colazione', [7, 30], (w, h, v) => FSC('j-ptitdej', w, h, v), 'mattina'], scuola: ['comincia la scuola', 'Comincia la scuola', [8, 30], (w, h, v) => FSC('qui-maitresse', w, h, v), 'mattina'],
  ricreazione: ['faccio ricreazione', 'Faccio ricreazione', [10, 30], (w, h) => cortileScuola(w, h), 'mattina'], pranzo: ['pranzo', 'Pranzo', [12, 30], (w, h, v) => SPC('lunch', w, h, v), ''], esco: ['esco da scuola', 'Esco da scuola', [16, 30], (w, h, v) => SPC('hamtning', w, h, v), 'pomeriggio'],
  cena: ['ceno', 'Ceno', [19, 30], (w, h, v) => FSC('avantmanger', w, h, v), 'sera'], storia: ['ascolto una storia a letto', 'Ascolto una storia a letto', [20, 30], (w, h, v) => G.FA.evening(FSC('j-histoire', w, h, v)), 'sera'], notte: ['dormo', 'Dormo', [23, 0], (w, h, v) => FSC('j-nuit', w, h, v), ''],
};
/** a clock whose hands leave the numbers free */
const orol = ([hh, m], px) => { const h = hh > 12 ? hh - 12 : hh, a = (deg, r) => `${(60 + r * Math.sin(deg * Math.PI / 180)).toFixed(1)} ${(60 - r * Math.cos(deg * Math.PI / 180)).toFixed(1)}`; return svg(120, 120, `<circle cx="60" cy="60" r="57" fill="#FFFFFF" stroke="${T.teal}" stroke-width="4"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${a(i * 30, 54)} L${a(i * 30, 49.5)}" stroke="${INK}" stroke-width="2"/>`).join('') + Array.from({ length: 12 }, (_, i) => { const [x, y] = a((i + 1) * 30, 41).split(' '); return tx(+x, +y + 5, i + 1, 14); }).join('') + `<path d="M60 60 L${a(h * 30 + m / 2, 21)}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M60 60 L${a(m * 6, 32)}" stroke="${CO}" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="60" r="4.4" fill="${INK}"/>`, { px, attr: ` data-im-hands="${h}:${m}"` }); };
const evp = (k, w, v = 1) => EVE[k][3](w, Math.round(w * 0.75), v);
const OR1 = [['sveglia', 'scuola', 'pranzo', 'cena'], ['colazione', 'ricreazione', 'esco', 'storia'], ['sveglia', 'ricreazione', 'pranzo', 'storia'], ['scuola', 'pranzo', 'esco', 'cena'], ['colazione', 'scuola', 'ricreazione', 'esco']], OR1O = [[2, 0, 3, 1], [1, 3, 0, 2], [3, 2, 0, 1], [2, 3, 1, 0], [1, 0, 3, 2]];
/** level 2: [event, a wrong hour] */
const OR2 = [[['ricreazione', [3, 0]], ['esco', [9, 30]], ['notte', [7, 30]]], [['sveglia', [2, 0]], ['cena', [3, 0]], ['scuola', [5, 30]]], [['pranzo', [9, 30]], ['storia', [3, 30]], ['ricreazione', [7, 0]]], [['colazione', [1, 30]], ['pranzo', [6, 0]], ['notte', [7, 30]]], [['scuola', [4, 0]], ['cena', [2, 30]], ['sveglia', [11, 0]]]];
const OR3 = [['sveglia', 'scuola', 'ricreazione', 'pranzo', 'cena'], ['colazione', 'scuola', 'pranzo', 'esco', 'storia'], ['sveglia', 'colazione', 'ricreazione', 'esco', 'cena'], ['scuola', 'ricreazione', 'pranzo', 'esco', 'cena'], ['sveglia', 'colazione', 'scuola', 'pranzo', 'storia']], OR3O = [[3, 0, 4, 2, 1], [1, 4, 0, 3, 2], [4, 1, 3, 0, 2], [2, 4, 1, 0, 3], [0, 3, 2, 4, 1]];
const MANCA = [['ricreazione', [9, 30], 'alla ricreazione', [10, 30]], ['pranzo', [11, 30], 'al pranzo', [12, 30]], ['cena', [17, 30], 'alla cena', [19, 30]], ['pranzo', [10, 30], 'al pranzo', [12, 30]], ['storia', [19, 30], 'alla storia', [20, 30]]];
PAGES['G1-913'] = {
  mode: 'che-ora-e', title: 'Che ora è quando…?',
  how: {
    1: 'Muoviamo le lancette di un orologio vero: la lancetta corta dice l’ora, quella lunga sul 12 dice l’ora in punto, sul 6 dice «e mezza». Il bambino unisce ogni figura al suo orologio.',
    2: 'Il bambino legge che cosa succede, guarda i due orologi e cerchia quello giusto. Diciamo l’ora ad alta voce.',
    3: 'Il bambino numera le figure dal mattino alla sera e scrive l’ora di ogni orologio. Poi risponde alla domanda.',
  },
  need: 'Una matita e un orologio con le lancette.',
  know: 'Questi sono gli orari di una scuola: in altre scuole sono diversi. Quando sono le otto e mezza, la lancetta corta sta a metà tra l’8 e il 9. Le lancette passano due volte al giorno dallo stesso punto: alle sette del mattino e alle sette di sera.',
  talk: { 1: 'A che ora ti svegli tu?', 2: 'Che cosa fai alle quattro e mezza?', 3: 'Dove sta la lancetta corta, quando sono le dieci e mezza?' },
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const L = OR1[v - 1], O = OR1O[v - 1];
      return { html: [part('Che ora è? Unisci ogni figura al suo orologio.', () => { L.forEach((k) => note(`${EVE[k][0]}: ${dire(EVE[k][2])}`)); const h = 152; return `<div data-im-task="1"${fact({ t: 'ore', L, O })} style="display:flex;justify-content:space-between;width:${W}px"><div style="display:flex;flex-direction:column;gap:13px">${L.map((k) => `<div class="im-c" style="width:286px;height:${h}px;justify-content:space-between">${evp(k, 136)}<div style="width:104px">${text(`${EVE[k][1]} ${alle(EVE[k][2])}${EVE[k][4] ? ' ' + MOM[EVE[k][4]] : ''}.`, { fs: 16 })}</div><span style="width:9px;height:9px;border-radius:50%;background:${INK};flex-shrink:0"></span></div>`).join('')}</div><div style="display:flex;flex-direction:column;gap:13px">${O.map((j) => `<div class="im-c" data-im-clock="${EVE[L[j]][2].join(':')}" style="width:190px;height:${h}px;justify-content:space-between"><span style="width:9px;height:9px;border-radius:50%;background:${INK};flex-shrink:0"></span>${mid(orol(EVE[L[j]][2], 130), 'flex:1')}</div>`).join('')}</div></div>`; })] };
    }
    if (lv === 2) {
      const at = spots(3, 2);
      return { html: [part('Quale orologio è giusto? Cerchialo.', () => OR2[v - 1].map(([k, bad], i) => { const l = lab(i), t = EVE[k][2], [r, x] = [t, bad]; return card(`${l}<div style="width:206px;display:flex;flex-direction:column;align-items:center;gap:8px">${evp(k, 176)}${text(k === 'notte' ? 'Dormo e fuori è notte' : EVE[k][1], { st: 'text-align:center' })}</div>${pics(seat(r, [x], at[i]).map((y) => ({ w: dire(y), right: y === r, html: colm([orol(y, 124), `<span style="font-weight:700;font-size:17px;line-height:22px">${(page().printed.push(dire(y)), dire(y))}</span>`], 6) })), { h: 182, gap: 14, st: 'flex:1', key: `${EVE[k][0]}: ${dire(t)}`, fact: { t: 'fits', k, o: seat(r, [x], at[i]) } })}`, { h: 208 }); }))] };
    }
    const L = OR3[v - 1], O = OR3O[v - 1], [mk, now, what, then] = MANCA[v - 1], dh = then[0] - now[0];
    const tardi = L.map((k) => EVE[k][2]).filter(([h]) => h > 12).map(([h, m]) => `${h}:${m ? '30' : '00'}`);
    return { key: `Per il pomeriggio e la sera ${tardi.length > 1 ? 'vanno' : 'va'} bene anche ${tardi.join(', ')}.`, html: [
      part('Metti in ordine da 1 a 5, dal mattino alla sera. Scrivi l’ora.', () => { note(L.map((k, i) => `${i + 1} ${EVE[k][0]} (${cif(EVE[k][2])})`).join(', ')); return `<div data-im-task="1"${fact({ t: 'ordine', L, O })} style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;width:${W}px">${O.map((j) => { const k = L[j]; return `<div class="im-c" style="width:218px;height:236px;flex-direction:column;gap:8px;justify-content:center"><div style="display:flex;gap:10px;align-items:center">${evp(k, 132)}${box(String(j + 1), { w: 50, h: 50 })}</div>${text(EVE[k][0], { fs: 16 })}<div style="display:flex;gap:12px;align-items:center">${orol(EVE[k][2], 74)}${box(cif(EVE[k][2]), { w: 92, h: 44, fact: { t: 'hour', k } })}</div></div>`; }).join('')}</div>`; }),
      part(`Sono le ${dire(now)} ${now[0] < 12 ? 'del mattino' : now[0] < 18 ? 'del pomeriggio' : 'di sera'}. Quanto manca ${what}?`, () => { const r = dh === 1 ? 'un’ora' : 'due ore'; void mk; return card(orol(now, 78) + `<span style="flex:1"></span>` + choice(['mezz’ora', 'un’ora', 'due ore'], r, { gap: 14, nw: 1, fs: 20, fact: { t: 'manca', now, then } }), { h: 98 }); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-912, G1-921, G1-671: whole euros */
const borsa = (L, s = 1, max = 0) => `<div data-im-purse="${L.join()}" style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;line-height:0;${max ? `max-width:${max}px` : ''}">${L.map((x) => soldo(x * 100, s)).join('')}</div>`, TOT = (L) => L.reduce((a, b) => a + b, 0), piuL = (L) => L.join(' + ');
const TAGLI = [20, 10, 5, 2, 1], meno = (v) => { const o = []; for (const m of TAGLI) while (v >= m) { o.push(m); v -= m; } return o; };
const MB = [[2, 5, 20, 1], [10, 1, 5, 2], [1, 20, 2, 10], [5, 2, 1, 50], [20, 1, 10, 2]], MB2 = [[[5, 2], [10, 5, 1], [20, 10, 2]], [[5, 1, 1], [10, 2, 2], [20, 5, 1]], [[10, 2], [5, 5, 2], [20, 10, 5]], [[5, 2, 2], [10, 10, 1], [20, 2, 2]], [[10, 1, 1], [20, 5], [10, 5, 2, 2]]];
const MB3 = [[8, 14, 26, 19], [7, 13, 22, 18], [6, 17, 25, 9], [9, 12, 27, 16], [4, 15, 28, 11]], MB4 = [[[17, 20], [8, 10], [12, 20], [45, 50]], [[4, 5], [16, 20], [7, 10], [44, 50]], [[18, 20], [6, 10], [13, 20], [47, 50]], [[9, 10], [15, 20], [3, 5], [42, 50]], [[14, 20], [5, 10], [19, 20], [46, 50]]];
PAGES['G1-912'] = {
  mode: 'monete-banconote', title: 'Monete e banconote: pago in modi diversi',
  how: {
    1: 'Prima tocchiamo soldi veri o finti: le monete sono di metallo, le banconote sono di carta. Il bambino cerchia il nome giusto, poi conta gli euro cominciando dal valore più grande.',
    2: 'Il bambino disegna i soldi per pagare: un rettangolo per le banconote, un tondo per le monete, con il numero dentro. Cerca di usare meno pezzi che può.',
    3: 'Il resto è quello che manca dal prezzo ai soldi dati. Il bambino conta in avanti dal prezzo e scrive il resto.',
  },
  need: { 1: 'Monete e banconote finte.', 2: 'Monete e banconote finte da 1, 2, 5, 10 e 20 euro.', 3: 'Monete e banconote finte per giocare al negozio.' },
  know: { 1: 'Usiamo le monete da 1 e 2 euro e le banconote da 5, 10, 20 e 50 euro.', 2: 'Per usare pochi pezzi si comincia dal valore più grande che non supera il prezzo.', 3: 'Per dare il resto contiamo in avanti: 17, 18, 19, 20. Il resto è 3 euro.' },
  talk: { 1: 'Che cosa si può comprare con 2 euro?', 2: 'In quale altro modo si può pagare lo stesso prezzo?', 3: 'Che cosa controlli quando ricevi il resto?' },
  fn(lv) {
    const v = V();
    if (lv === 1) return { html: [
      part('È una moneta o una banconota? Cerchia.', () => cols(MB[v - 1].map((x, i) => { const l = lab(i), r = x < 5 ? 'moneta' : 'banconota'; note(`${x} €: ${r}`); return card(`<div style="display:flex;flex-direction:column;gap:12px;width:100%;align-items:center"><div style="display:flex;width:100%;align-items:center">${l}${mid(borsa([x], 1.15), 'flex:1;height:74px')}</div>${choice(i % 2 ? ['banconota', 'moneta'] : ['moneta', 'banconota'], r, { nokey: 1, gap: 14, nw: 1, fact: { t: 'kind', x } })}</div>`, { h: 144 }); }), 2)),
      part('Quanti euro sono? Scrivi il numero.', () => MB2[v - 1].map((L, i) => { const l = lab(i); note(`${piuL(L)} = ${TOT(L)}; ${TOT(L)} €`); return card(`${l}${mid(borsa(L, 1.1), 'flex:1')}<span style="display:flex;align-items:center;gap:8px">${big('=', 24)}${box(String(TOT(L)), { w: 68, h: 58, fact: { t: 'purse', L } })}${big('€', 24)}</span>`, { h: 92 }); })),
    ] };
    if (lv === 2) return { html: [part('Paga con meno pezzi possibile. Disegna le monete e le banconote.', () => [read('Hai banconote da 20 €, 10 € e 5 € e monete da 2 € e 1 €.'), cols(MB3[v - 1].map((x, i) => { const l = lab(i), m = meno(x); note(`${x} € = ${piuL(m)} (${m.length} pezzi)`); return card(`<div style="display:flex;flex-direction:column;gap:10px;width:100%"><div style="display:flex;align-items:center;gap:12px">${l}${tag(x * 100, 104)}</div><div${fact({ t: 'least', x, m })}>${draw(306, 152)}</div><div style="display:flex;align-items:center;gap:8px">${text('Ho usato')}${box(String(m.length), { w: 50, h: 44 })}${text('pezzi.')}</div></div>`, { h: 280 }); }), 2)])] };
    return { html: [part('Quanto ricevi di resto? Conta in avanti dal prezzo.', () => MB4[v - 1].map(([p, g], i) => { const l = lab(i); note(`da ${p} a ${g}: ${g - p} €`); return card(`${l}${colm([text('Costa', { fs: 16 }), tag(p * 100, 110)], 6)}<span style="flex:1"></span>${colm([text('Pago con', { fs: 16 }), borsa([g], 1.05)], 6)}<span style="flex:1"></span>${colm([text('Resto', { fs: 16 }), `<span style="display:flex;align-items:center;gap:8px">${box(String(g - p), { w: 70, h: 56, fact: { t: 'change', p, g } })}${big('€', 24)}</span>`], 6)}`, { h: 116 }); })),
      part('Controlla: prezzo + resto = soldi dati.', () => cols(MB4[v - 1].slice(0, 2).map(([p, g], i) => card(lab(i) + eq(`${p} + [${g - p}] = ${g}`, { fs: 24, w: 58, h: 48 }), { h: 74 })), 2))] };
  },
};
const PF1 = [[[1, 10], [2, 5], [10, 2]], [[1, 5], [5, 4], [2, 10]], [[2, 5], [10, 2], [1, 5]], [[5, 2], [1, 10], [10, 2]], [[1, 5], [5, 2], [2, 10]]];
const PF2 = [[[[5, 2, 2], [10]], [[20], [10, 5, 2, 1]], [[2, 2, 2, 2], [5, 5]]], [[[5, 1, 1], [2, 2, 2, 2]], [[10], [5, 2, 2]], [[10, 10], [20, 1]]], [[[2, 2, 2], [5]], [[10, 2, 2], [5, 5, 5]], [[20], [10, 5, 2, 2]]], [[[10, 1], [5, 5, 2]], [[5], [1, 1, 1, 1]], [[10, 5, 1], [20]]], [[[5, 2, 1], [2, 2, 2]], [[20, 2], [10, 10, 5]], [[10], [2, 2, 2, 2, 1]]]];
const PF3 = [[12, 25], [15, 22], [11, 30], [14, 26], [16, 21]], MODI = { 12: '10 + 2; 5 + 5 + 2', 25: '20 + 5; 10 + 10 + 5', 15: '10 + 5; 5 + 5 + 5', 22: '20 + 2; 10 + 10 + 2', 11: '10 + 1; 5 + 5 + 1', 30: '20 + 10; 10 + 10 + 10', 14: '10 + 2 + 2; 5 + 5 + 2 + 2', 26: '20 + 5 + 1; 10 + 10 + 5 + 1', 16: '10 + 5 + 1; 5 + 5 + 5 + 1', 21: '20 + 1; 10 + 10 + 1' };
const pfo = (L) => `<div style="box-sizing:border-box;width:276px;height:122px;border:3px solid #8A5A34;border-radius:14px;background:#F7E9D7;display:flex;align-items:center;justify-content:center">${borsa(L, L.length > 3 ? 0.76 : L.length > 2 ? 0.8 : 1, 262)}</div>`;
PAGES['G1-921'] = {
  mode: 'portafoglio', title: 'Quale portafoglio vale di più?',
  how: {
    1: 'Il bambino conta gli euro delle monete o delle banconote e trova la banconota che ha lo stesso valore.',
    2: 'Il bambino conta gli euro dei due portafogli, scrive i due numeri e cerchia il portafoglio che vale di più. Tanti pezzi non vuol dire tanti soldi.',
    3: 'Il bambino trova due modi per fare lo stesso prezzo e li disegna. Poi guarda con quale modo usa meno pezzi.',
  },
  need: 'Monete e banconote finte da 1, 2, 5, 10 e 20 euro.',
  know: 'Conta il valore, non il numero dei pezzi: una banconota da 10 euro vale tanto quanto dieci monete da 1 euro.',
  talk: { 1: 'Preferisci dieci monete da 1 euro o una banconota da 10? Perché?', 2: 'Perché il portafoglio con più pezzi può valere di meno?', 3: 'Chi ha trovato un altro modo ancora?' },
  fn(lv) {
    const v = V();
    if (lv === 1) { const at = spots(3, 3); return { html: [part('Quale banconota ha lo stesso valore? Cerchiala.', () => PF1[v - 1].map(([x, n], i) => { const l = lab(i), t = x * n, o = seat(t, [5, 10, 20].filter((y) => y !== t && y !== x).concat([50]).slice(0, 2), at[i]); note(`${n} ${x < 5 ? 'monete' : 'banconote'} da ${x} € = ${t} €`); return card(`<div style="display:flex;flex-direction:column;gap:14px;width:100%"><div style="display:flex;align-items:center;gap:8px">${l}${text(`${n} ${x < 5 ? 'monete' : 'banconote'} da ${x} €`)}</div>${mid(borsa(Array(n).fill(x), n > 5 ? 0.92 : 1, 640))}${pics(o.map((y) => ({ w: `${y} €`, right: y === t, html: borsa([y], 0.95) })), { nokey: 1, h: 76, gap: 12, fact: { t: 'worth', x, n } })}</div>`, { h: 218 }); }))] }; }
    if (lv === 2) return { html: [part('Conta gli euro. Cerchia il portafoglio che vale di più.', () => PF2[v - 1].map(([a, b], i) => { const l = lab(i), A2 = TOT(a), B2 = TOT(b); note(`${A2} € e ${B2} €; vale di più ${A2 > B2 ? 'il primo' : 'il secondo'}`); return card(`${l}<div data-im-item="q" data-im-need="1"${fact({ t: 'richer', a, b })} style="display:flex;gap:18px;flex:1;justify-content:center">${[a, b].map((x) => `<div style="display:flex;flex-direction:column;align-items:center;gap:9px"><div data-im-opt="${TOT(x)} €" data-im-right="${TOT(x) === Math.max(A2, B2) ? 1 : 0}" style="line-height:0">${pfo(x)}</div><span style="display:flex;gap:8px;align-items:center">${box(String(TOT(x)), { w: 64, h: 50, fact: { t: 'purse', L: x } })}${big('€', 22)}</span></div>`).join('')}</div>`, { h: 208 }); }))] };
    return { html: [...PF3[v - 1].map((x) => part(`Fai ${x} € in due modi. Disegna i soldi.`, () => { note(`per esempio ${MODI[x]}`); return `<div${fact({ t: 'two', x, m: MODI[x] })} style="display:flex;gap:12px">${[0, 1].map((i) => `<div style="display:flex;flex-direction:column;gap:7px">${lab(i)}${draw(331, 192)}</div>`).join('')}</div>`; })), part('Cerchia i disegni con meno pezzi. Il valore cambia? Spiega.', () => { note('i disegni con meno pezzi'); return lines(1, '', 'il valore non cambia: cambiano solo i pezzi', W, 44); })] };
  },
};
const MERC = { forbici: ['classroom/scissors', 4, 'le forbici'], barca: ['toys/boat', 8, 'la barca'], macchinina: ['toys/car', 7, 'la macchinina'], libro: ['classroom/book', 6, 'il libro'], quaderno: ['classroom/notebook', 2, 'il quaderno'], aquilone: ['toys/kite', 9, 'l’aquilone'], dado: ['toys/dice', 1, 'il dado'], costruzioni: ['toys/blocks', 12, 'le costruzioni'], tazza: ['kitchen tools/mug', 5, 'la tazza'], secchiello: ['toys/bucket', 3, 'il secchiello'], robot: ['toys/robot', 14, 'il robot'], palla: ['toys/ball', 6, 'la palla'], orsetto: ['toys/teddy_bear', 11, 'l’orsetto'], bambola: ['toys/doll', 13, 'la bambola'], berretto: ['winter/hat', 5, 'il berretto'], treno: ['toys/train', 15, 'il treno'], dinosauro: ['toys/dinosaur', 8, 'il dinosauro'] };
const ME1 = [[['forbici', 5], ['barca', 20], ['macchinina', 10], ['libro', 10]], [['quaderno', 5], ['aquilone', 10], ['orsetto', 20], ['tazza', 20]], [['secchiello', 5], ['palla', 10], ['bambola', 20], ['dado', 10]], [['dado', 5], ['dinosauro', 10], ['costruzioni', 20], ['aquilone', 20]], [['berretto', 10], ['treno', 20], ['forbici', 10], ['macchinina', 20]]];
const ME2 = [[['quaderno', 'aquilone'], ['dado', 'costruzioni'], ['tazza', 'secchiello']], [['forbici', 'barca'], ['libro', 'orsetto'], ['palla', 'macchinina']], [['robot', 'secchiello'], ['berretto', 'dinosauro'], ['quaderno', 'libro']], [['bambola', 'tazza'], ['aquilone', 'secchiello'], ['dado', 'macchinina']], [['treno', 'quaderno'], ['forbici', 'palla'], ['orsetto', 'berretto']]];
/** level 3: [thing, paid, change given]; then four things of which two are bought with 20 euro */
const ME3 = [[['dado', 10, [5, 2, 2]], ['robot', 20, [5, 1, 1]], ['macchinina', 10, [2, 1]]], [['barca', 10, [2]], ['orsetto', 20, [5, 2, 1]], ['forbici', 20, [10, 5, 1]]], [['bambola', 20, [5, 2]], ['quaderno', 10, [5, 2]], ['aquilone', 20, [10, 1]]], [['tazza', 20, [10, 2, 2, 1]], ['costruzioni', 20, [5, 2]], ['secchiello', 5, [1, 1]]], [['palla', 20, [10, 2]], ['treno', 20, [5]], ['dinosauro', 20, [10, 1]]]], ME3B = [['robot', 'aquilone', 'costruzioni', 'macchinina'], ['treno', 'orsetto', 'barca', 'costruzioni'], ['bambola', 'macchinina', 'aquilone', 'costruzioni'], ['robot', 'dinosauro', 'orsetto', 'costruzioni'], ['treno', 'bambola', 'macchinina', 'aquilone']];
const coppie = (L) => { const o = []; L.forEach((a, i) => L.slice(i + 1).forEach((b) => { if (MERC[a][1] + MERC[b][1] <= 20) o.push([a, b]); })); return o; };
const merce = (k, px = 70) => colm([pic(MERC[k][0], px), tag(MERC[k][1] * 100, 84)], 5);
PAGES['G1-671'] = {
  mode: 'mercatino', title: 'Al mercatino: compro e calcolo il resto',
  how: {
    1: 'Apriamo il mercatino dei giochi usati con i cartellini dei prezzi e i soldi finti. Il bambino guarda il prezzo e la banconota e conta in avanti per trovare il resto.',
    2: 'Il bambino calcola quanto costano insieme le due cose. Poi paga con 20 euro e calcola il resto.',
    3: 'Il bambino controlla il resto: conta i soldi ricevuti e li confronta con quello che manca. Poi sceglie due cose che si possono comprare con 20 euro.',
  },
  need: 'Soldi finti e alcune cose con il cartellino del prezzo.',
  know: { 1: 'Resto = soldi dati meno prezzo. Si può anche contare in avanti dal prezzo.', 2: 'Prima il costo totale, poi il resto: due operazioni.', 3: 'V vuol dire vero, F vuol dire falso. Con 20 euro il totale può essere al massimo 20.' },
  talk: { 1: 'Che cosa dici quando compri e quando ricevi il resto?', 2: 'Che cosa puoi ancora comprare con il resto?', 3: 'Che cosa fai, se il resto non è giusto?' },
  fn(lv) {
    const v = V();
    if (lv === 1) return { html: [part('Quanto ricevi di resto? Scrivi il numero.', () => cols(ME1[v - 1].map(([k, g], i) => { const l = lab(i), p = MERC[k][1]; note(`${g} − ${p} = ${g - p}; ${g - p} €`); return card(`<div style="display:flex;flex-direction:column;gap:14px;width:100%"><div style="display:flex;align-items:center;gap:4px">${l}${mid(merce(k, 92), 'flex:1')}${colm([text('Pago con', { fs: 16 }), borsa([g], 0.95)], 8)}</div><div style="display:flex;align-items:center;justify-content:center;gap:9px">${eq(`${g} − [${p}] = [${g - p}]`, { nokey: 1, fs: 24, w: 56, h: 48, fact: { t: 'pay', k, g } })}</div><div style="display:flex;align-items:center;justify-content:center;gap:9px">${text('Resto:')}${box(String(g - p), { w: 60, h: 48, fact: { t: 'change', p, g } })}${big('€', 22)}</div></div>`, { h: 300 }); }), 2, 12))] };
    if (lv === 2) return { html: [part('Quanto costano insieme? Paghi con 20 €: quanto ricevi di resto?', () => ME2[v - 1].map(([a, b], i) => { const l = lab(i), x = MERC[a][1], y = MERC[b][1], s = x + y; note(`${x} + ${y} = ${s}; 20 − ${s} = ${20 - s}; resto ${20 - s} €`); return card(`${l}${merce(a)}${merce(b)}<div style="flex:1;display:flex;flex-direction:column;gap:12px;align-items:flex-end"><div style="display:flex;align-items:center;gap:10px">${text('Insieme:')}${eq(`[${x}] + [${y}] = [${s}]`, { nokey: 1, fs: 23, w: 52, h: 46, fact: { t: 'both', a, b } })}${big('€', 21)}</div><div style="display:flex;align-items:center;gap:10px">${text('Resto:')}${eq(`20 − [${s}] = [${20 - s}]`, { nokey: 1, fs: 23, w: 52, h: 46, fact: { t: 'rest2', a, b } })}${big('€', 21)}</div></div>`, { h: 200 }); }))] };
    const L = ME3B[v - 1], C = coppie(L);
    return { html: [
      part('Il resto è giusto? Cerchia V o F.', () => ME3[v - 1].map(([k, g, r], i) => { const l = lab(i), p = MERC[k][1], ok = TOT(r) === g - p; note(`${k} ${p} €, pago con ${g} €: il resto è ${g - p} €; ricevo ${TOT(r)} €: ${ok ? 'V' : 'F'}`); return card(`${l}${merce(k, 58)}${colm([text('Pago con', { fs: 15 }), borsa([g], 0.85)], 6)}<div style="flex:1">${colm([text('Ricevo', { fs: 15 }), borsa(r, 0.85, 250)], 6)}</div>${choice(['V', 'F'], ok ? 'V' : 'F', { nokey: 1, gap: 9, nw: 1, minW: 50, fact: { t: 'chk', k, g, r } })}`, { h: 116 }); })),
      part('Hai 20 €. Quali due cose puoi comprare? Scrivi i nomi e il totale.', () => { note(C.map(([a, b]) => `${a} e ${b}: ${MERC[a][1] + MERC[b][1]} €`).join('; oppure ')); return [card(L.map((k) => colm([pic(MERC[k][0], 62), tag(MERC[k][1] * 100, 84), text(k, { fs: 16 })], 4)).join(''), { h: 138, st: 'justify-content:space-around' }), `<div data-im-own="1"${fact({ t: 'pairs', L, C })} style="display:flex;align-items:flex-end;gap:10px">${lines(1, '', '', 230, 46)}${text('e')}${lines(1, '', '', 230, 46)}${text('=')}${box(null, { w: 60, h: 46 })}${big('€', 21)}</div>`]; }),
    ] };
  },
};
const STR = {
  'G1-674': ['6-8', ['Calcola in tre modi: fino al 10, con il doppio, contando in avanti.', 'Calcola in due modi. Poi scegli la strategia che preferisci.', 'Chi ha sbagliato? Cerchia il nome. Poi mostra il tuo modo.'], 'Usare e confrontare strategie diverse per l’addizione fino a 20.'],
  'G1-677': ['6-8', ['Conta i salti in avanti e scrivi la differenza.', 'Salta prima fino al 10, poi avanti. Scrivi la differenza.', 'Tolgo o conto in avanti? Scegli il modo più veloce e calcola.'], 'Trovare la differenza contando in avanti sulla linea dei numeri.'],
  'G1-453': ['6-8', ['Conta e calcola. Scrivi il segno: <, > oppure =.', 'Calcola le due parti e mettile a confronto con <, > oppure =.', 'Trova il numero che manca. Poi cerchia V o F.'], 'Capire che il segno = dice che due parti hanno lo stesso valore.'],
  'G1-908': ['6-8', ['Leggi il problema e completa le due operazioni.', 'Leggi il problema. Scrivi dati, operazioni e risposta.', 'Con quale operazione puoi cominciare? Cerchia, poi risolvi.'], 'Risolvere un problema con due operazioni, una dopo l’altra.'],
  'G1-922': ['6-8', ['Quanti in ogni gruppo? Completa l’addizione.', 'Disegna i gruppi uguali. Scrivi l’addizione e il risultato.', 'Scegli l’addizione della storia. Poi trova quanti gruppi sono.'], 'Contare gruppi uguali con un’addizione che si ripete.'],
  'G1-913': ['6-8', ['Unisci ogni momento della giornata al suo orologio.', 'Leggi che cosa succede. Cerchia l’orologio giusto.', 'Metti in ordine la giornata e scrivi l’ora.'], 'Leggere le ore intere e le mezze ore nella giornata.'],
  'G1-912': ['6-8', ['Moneta o banconota? Poi conta gli euro.', 'Disegna i soldi per pagare con meno pezzi possibile.', 'Conta in avanti dal prezzo e scrivi il resto.'], 'Riconoscere monete e banconote in euro e pagare in modi diversi.'],
  'G1-921': ['6-8', ['Quale banconota ha lo stesso valore? Cerchiala.', 'Conta gli euro dei due portafogli. Quale vale di più?', 'Fai lo stesso prezzo in due modi. Disegna i soldi.'], 'Confrontare il valore di monete e banconote, non il numero dei pezzi.'],
  'G1-671': ['6-8', ['Guarda il prezzo e la banconota. Quanto è il resto?', 'Compra due cose. Calcola il totale e il resto di 20 €.', 'Controlla il resto. Poi scegli due cose da comprare con 20 €.'], 'Comprare con gli euro: calcolare il totale e il resto fino a 20.'],
};
module.exports = { PAGES, STR, calc, segno, PR1, PR2, PR3, op, GR3, EVE, MERC, coppie, meno, TOT, DI3 };

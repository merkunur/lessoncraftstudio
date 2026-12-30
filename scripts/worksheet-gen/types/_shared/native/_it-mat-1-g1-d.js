/** _it-mat-1-g1-d.js: Italian matematica for classe prima, part d (batch it-mat-1), April to June: G1-904, G1-906, G1-907 and the workshop pages G1-482, G1-471, G1-540, G1-542. */
'use strict';
const K = require('./_it-mat-1-kit.js');
const { T, W, NB, part, lab, card, cols, row, text, read, fact, box, eq, choice, pics, lines, draw, svg, tx, flex, colm, pic, spots, ri, pick, mix, seat, until, many, note, say, page, up } = K;
const INK = T.ink, CO = T.coral;
const PAGES = {}, V = () => (page().v - 1) % 5 + 1, th = (L) => L[V() - 1];
const mid = (html, st = '') => `<div style="display:flex;align-items:center;justify-content:center;line-height:0;${st}">${html}</div>`;
const big = (s, fs = 22) => { page().printed.push(s); return `<span data-im-box style="font-weight:800;font-size:${fs}px;line-height:${fs + 6}px;white-space:nowrap">${K.esc(K.tie(s))}</span>`; };

/* ---- bundles of ten sticks and single sticks ---- */
const STICK = '#E3B26A';
const bast = (x, y, h) => `<rect x="${x}" y="${y}" width="5" height="${h}" rx="2.2" fill="${STICK}" stroke="#7A5328" stroke-width="1.1"/>`;
const fascio = (x, y, h) => Array.from({ length: 10 }, (_, i) => bast(x + i * 4.6, y + (i % 2) * 3, h)).join('') + `<rect x="${x - 2}" y="${y + h / 2 - 4}" width="51" height="10" rx="3" fill="#D9584F" stroke="${INK}" stroke-width="1.4"/>`;
/** d bundles and u single sticks; loose = the singles stand in fives */
const paglia = (d, u, o = {}) => { const h = o.h || 58, bw = 60, uw = u ? u * 11 + Math.floor((u - 1) / 5) * 9 + 6 : 0, w = Math.max(20, d * bw + uw + (d && u ? 8 : 0)); return svg(w, h + 8, Array.from({ length: d }, (_, i) => fascio(4 + i * bw, 3, h - 2)).join('') + Array.from({ length: u }, (_, i) => bast(d * bw + (d ? 10 : 4) + i * 11 + Math.floor(i / 5) * 9, 4, h)).join(''), { attr: ` data-im-sticks="${d},${u}"`, ...(o.px ? { px: o.px } : {}) }); };

/* ------------------------------------------------------------------ G1-904 */
/** n pencils lying in rows of ten */
const mucchio = (n) => { const s = 18, R = Math.ceil(n / 10); return svg(10 * s + 4, 3 * 40 + 2, Array.from({ length: n }, (_, i) => { const x = 2 + (i % 10) * s + 4, y = 2 + (2 - (R - 1)) * 20 + Math.floor(i / 10) * 40; return `<g transform="translate(${x} ${y})"><path d="M0.5 10 L5 0 L9.5 10 Z" fill="#F3DDB6" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/><path d="M3.3 4 L5 0 L6.7 4 Z" fill="${INK}"/><path d="M0.5 10 H9.5 V31 H0.5 Z" fill="${['#F2C94C', '#7FB2DE', '#7DBB73'][Math.floor(i / 10)]}" stroke="${INK}" stroke-width="1.2"/><path d="M3.5 10 V31 M6.5 10 V31" stroke="${INK}" stroke-opacity="0.35" stroke-width="0.9"/><rect x="0.5" y="31" width="9" height="5" rx="1.6" fill="#E88C9A" stroke="${INK}" stroke-width="1.2"/></g>`; }).join(''), { attr: ` data-im-heap="${n}"` }); };
const PK1 = [[[6, 16, 26], [3, 13, 23], [15, 25, 24]], [[4, 14, 24], [7, 17, 27], [12, 22, 21]], [[8, 18, 28], [5, 15, 25], [13, 23, 20]], [[9, 19, 29], [2, 12, 22], [16, 26, 30]], [[7, 17, 27], [4, 14, 24], [18, 28, 29]]], PK1R = [[16, 13, 25], [24, 17, 12], [18, 25, 23], [29, 12, 26], [17, 14, 28]];
const PK2 = [[44, 65, 68, 56, 42, 73, 80], [35, 52, 47, 61, 76, 28, 90], [53, 38, 64, 71, 46, 85, 60], [27, 66, 49, 75, 32, 58, 70], [41, 57, 36, 82, 63, 29, 50]];
const PK3 = [[[48, 50], [26, 33], [44, 55]], [[37, 40], [18, 25], [33, 46]], [[56, 60], [28, 34], [52, 64]], [[65, 70], [47, 53], [21, 33]], [[79, 80], [35, 42], [43, 56]]], PK3M = [34, 42, 35, 53, 46];
const modi = (n) => Array.from({ length: Math.floor(n / 10) }, (_, i) => Math.floor(n / 10) - 1 - i).filter((d) => d >= 1).map((d) => [d, n - 10 * d]);
PAGES['G1-904'] = {
  mode: 'pacchetti', title: 'Conto per decine: 10, 20, 30',
  how: {
    1: 'Prima contiamo cannucce o matite vere e facciamo pacchetti da 10 con un elastico. Sul foglio in ogni fila ci sono 10 matite: il bambino conta le decine, poi le altre.',
    2: 'Il bambino conta le decine, cioè i pacchetti, e le unità, cioè i bastoncini singoli, e scrive il numero. Poi fa il contrario: dal numero alle decine e alle unità.',
    3: 'Il bambino conta in avanti fino al numero che vuole: prima arriva alla decina, poi continua. Per l’ultima domanda può aprire un pacchetto.',
  },
  need: 'Cannucce o bastoncini ed elastici.',
  know: 'Un pacchetto da 10 è una decina. I bastoncini singoli sono le unità. Se apro un pacchetto, ho una decina in meno e 10 unità in più: il numero resta uguale.',
  talk: { 1: 'Perché contiamo più in fretta con le file da 10?', 2: 'Quanti pacchetti servono per 100?', 3: 'Come sei arrivato alla decina?' },
  fn(lv) {
    const v = V(), cosa = (d, u) => `${d} ${d === 1 ? 'decina' : 'decine'} e ${u} unità`;
    if (lv === 1) return { html: [part('Ogni fila piena ha 10 matite. Quale mucchio è giusto? Cerchialo.', () => PK1[v - 1].map((L, i) => { const l = lab(i), r = PK1R[v - 1][i], o = seat(r, mix(L.filter((x) => x !== r)), (v + i * 2) % 3); return card(`<div style="display:flex;flex-direction:column;gap:9px;width:100%"><div style="display:flex;align-items:center;gap:8px">${l}${text(`${r} matite`, { fs: 21 })}</div>${pics(o.map((x) => ({ w: `${x} matite`, right: x === r, html: mucchio(x) })), { h: 146, gap: 10, key: `il mucchio di ${r} matite`, fact: { t: 'heap', r } })}</div>`, { h: 208 }); }))] };
    if (lv === 2) { const L = PK2[v - 1]; return { html: [
      part('Quanti sono? Conta le decine (pacchetti da 10) e le unità.', () => L.slice(0, 4).map((n, i) => { const l = lab(i), d = Math.floor(n / 10), u = n % 10; note(`${cosa(d, u)}: ${n}`); return card(`${l}<div style="flex:1;display:flex;align-items:center">${paglia(d, u, { h: 60 })}</div>${box(String(n), { w: 68, h: 56, fact: { t: 'tens', d, u } })}`, { h: 86 }); })),
      part('Quante decine e quante unità? Completa.', () => cols([...L.slice(4), page().v % 2 ? 37 : 74].map((n, i) => { const l = lab(i), d = Math.floor(n / 10), u = n % 10; note(`${n}: ${cosa(d, u)}`); return card(`<div style="display:flex;flex-direction:column;gap:9px;width:100%"><div style="display:flex;gap:10px;align-items:center">${l}${big(String(n), 27)}</div><div${fact({ t: 'split', n })} style="display:flex;gap:8px;align-items:center">${box(String(d), { w: 50, h: 46 })}${text('decine e', { fs: 17 })}${box(String(u), { w: 50, h: 46 })}${text('unità', { fs: 17 })}</div></div>`, { h: 112 }); }), 2)),
    ] }; }
    const m = PK3M[v - 1], M = modi(m), d = Math.floor(m / 10);
    return { html: [
      part('Quanti bastoncini mancano? Conta in avanti e scrivi.', () => PK3[v - 1].map(([a, b], i) => { const l = lab(i), t = Math.ceil(a / 10) * 10; note(`${b - a}${t < b ? ` (${t - a} fino a ${t}, poi ${b - t})` : ''}`); return card(`<div style="display:flex;flex-direction:column;gap:7px;width:100%"><div style="display:flex;align-items:center;gap:8px">${l}${text(`Ho ${a} bastoncini. Ne voglio ${b}.`)}</div><div style="display:flex;align-items:center;justify-content:space-between">${paglia(Math.floor(a / 10), a % 10, a > 70 ? { h: 58, px: 468 } : { h: 58 })}${eq(`${a} + [${b - a}] = ${b}`, { nokey: 1, fs: 23, w: 56, h: 48, fact: { t: 'upto', a, b } })}</div></div>`, { h: 122 }); })),
      part(`${m} è ${d} decine e ${m % 10} unità. Trova un altro modo e disegnalo.`, () => { note(M.map(([x, y]) => cosa(x, y)).join('; oppure ')); return [draw(W, 128), `<div data-im-own="1"${fact({ t: 'other', m, M })} style="display:flex;gap:10px;align-items:center;justify-content:center">${big(`${m} =`, 24)}${box(null, { w: 58, h: 48 })}${text('decine e')}${box(null, { w: 58, h: 48 })}${text('unità')}</div>`]; }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-906 */
const NV1 = [[24, 35, 52, 18], [32, 46, 63, 27], [23, 54, 41, 16], [45, 33, 62, 28], [26, 51, 34, 17]], NV2 = [[13, 46, 71, 27, 64, 88], [15, 37, 62, 24, 53, 86], [22, 48, 73, 16, 65, 81], [14, 57, 31, 28, 76, 85], [25, 43, 68, 12, 74, 87]], NV3 = [[47, 29, 56, 24, 53], [36, 45, 78, 32, 61], [28, 67, 44, 35, 72], [58, 34, 63, 21, 46], [39, 55, 76, 43, 28]];
/** a line without numbers: ten forward and one back */
const salto = (n) => { const X = (k) => 24 + k * 27; return svg(324, 74, `<path d="M8 50 H316" stroke="${INK}" stroke-width="2.4"/>` + Array.from({ length: 11 }, (_, i) => `<path d="M${X(i)} 45 V55" stroke="${INK}" stroke-width="1.8"/>`).join('') + tx(X(0), 72, n, 15) + `<path d="M${X(0)} 42 Q${X(5)} -8 ${X(10)} 40" fill="none" stroke="${CO}" stroke-width="2.8"/><path d="M${X(10)} 58 Q${X(9.5)} 72 ${X(9)} 59" fill="none" stroke="#2F6FA3" stroke-width="2.8"/>` + tx(X(5), 34, '+ 10', 15, { fill: CO }) + tx(X(9.5) + 26, 72, '− 1', 15, { fill: '#2F6FA3' }), { attr: ` data-im-jump="${n}"` }); };
const regola = (html) => `<div class="im-r" data-im-box style="width:${W}px;text-align:center;font-size:20px;line-height:27px">${html}</div>`;
PAGES['G1-906'] = {
  mode: 'aggiungo-9', title: 'Aggiungo 9: più 10, meno 1',
  how: {
    1: 'Sulla linea dei numeri o sulla tabella del 100 saltiamo avanti di 10 e poi torniamo indietro di 1. Il bambino scrive il numero dopo il salto lungo e poi il risultato.',
    2: 'Il bambino calcola a mente con la regola del riquadro. Chi vuole scrive il passaggio nel quadrato piccolo.',
    3: 'Il bambino trova il numero che manca e controlla con la regola. Poi scopre come si aggiunge 11.',
  },
  need: 'La tabella dei numeri fino a 100.',
  know: '9 è uno in meno di 10. Aggiungere 10 è facile: cambia solo la cifra delle decine. Poi tolgo 1, perché ho aggiunto 1 di troppo.',
  talk: { 1: 'Perché alla fine torniamo indietro di 1?', 2: 'Che cosa succede alla cifra delle unità?', 3: 'Come aggiungeresti 19?' },
  fn(lv) {
    const v = V();
    if (lv === 1) return { html: [part('Salta avanti di 10, poi torna indietro di 1.', () => [regola('Per aggiungere 9 aggiungo 10 e tolgo 1.')].concat(NV1[v - 1].map((n, i) => card(`<div style="width:324px;display:flex;flex-direction:column;gap:6px"><div style="display:flex;gap:8px;align-items:center">${lab(i)}${big(`${n} + 9`, 23)}</div>${salto(n)}</div><span style="flex:1"></span><div style="display:flex;flex-direction:column;gap:9px;align-items:flex-end">${(note(`${n} + 10 = ${n + 10}, ${n + 10} − 1 = ${n + 9}`), eq(`${n} + 10 = [${n + 10}]`, { w: 58, h: 42, nokey: 1 }))}${eq(`${n + 10} − 1 = [${n + 9}]`.replace(`${n + 10} −`, `[${n + 10}] −`), { w: 58, h: 42, nokey: 1, fact: { t: 'back', n } })}</div>`, { h: 154 }))))] };
    if (lv === 2) return { html: [part('Calcola a mente. Nel quadrato piccolo puoi scrivere il numero dopo + 10.', () => [regola('Per aggiungere 9 aggiungo 10 e tolgo 1.')].concat(NV2[v - 1].map((n, i) => { const l = lab(i); note(`${n} + 9 = ${n + 9} (${n + 10}, poi ${n + 9})`); return card(`${l}<span style="flex:1"></span>${big(`${n} + 9 =`, 27)}${box(String(n + 9), { w: 78, h: 58, fact: { t: 'nine', n } })}<span style="flex:1"></span><span style="color:${CO}">${big('+ 10:', 19)}</span>${box(String(n + 10), { w: 54, h: 40, fact: { t: 'ten', n } })}`, { h: 99 }); })))] };
    const [a, b, c, d, e] = NV3[v - 1];
    return { html: [
      part('Scrivi il numero che manca.', () => [[`[${a}] + 9 = ${a + 9}`], [`${b} + [9] = ${b + 9}`], [`[${c}] + 9 = ${c + 9}`]].map(([x], i) => card(lab(i) + `<span style="flex:1;display:flex;justify-content:center">${eq(x, { fs: 27, w: 74, h: 56 })}</span>`, { h: 82 }))),
      part('E se aggiungo 11? Completa la regola e calcola.', () => { note('Per aggiungere 11 aggiungo 10 e aggiungo ancora 1.'); return [card(`<span data-im-key="1" style="display:flex;gap:9px;align-items:center;margin:0 auto">${text('Per aggiungere 11 aggiungo 10 e poi', { fs: 19 })}${box('+', { w: 44, h: 44, round: 1, fact: { t: 'rule11' } })}${big('1', 24)}</span>`, { h: 72 }), cols([d, e].map((n, i) => card(lab(i) + eq(`${n} + 11 = [${n + 11}]`, { fs: 24, w: 66, h: 50 }), { h: 80 })), 2)]; }),
      part('Spiega a un compagno come aggiungi 9. Scrivi un esempio tuo.', () => lines(2, '', 'l’esempio del bambino', W, 42)),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-907 */
const DZ1 = [[[2, 5, 6, 8], [[20, 3], [30, 5]]], [[3, 4, 7, 9], [[20, 6], [30, 2]]], [[1, 6, 8, 5], [[20, 4], [30, 7]]], [[4, 2, 9, 7], [[20, 8], [30, 3]]], [[7, 3, 5, 6], [[20, 1], [30, 8]]]], DZ2 = [[[60, 4], [80, 7], [50, 6], [40, 9], [90, 2], [70, 8]], [[50, 3], [70, 6], [40, 8], [90, 5], [80, 1], [60, 9]], [[80, 5], [40, 2], [70, 9], [60, 6], [50, 7], [90, 4]], [[70, 3], [90, 8], [60, 5], [50, 9], [40, 6], [80, 4]], [[40, 5], [60, 2], [90, 7], [80, 9], [70, 4], [50, 8]]], DZB = [[60, 7], [50, 4], [40, 3], [80, 6], [70, 2]], DZ3 = [[['l', 30, 5], ['m', 70, 3], ['l', 90, 6], ['m', 40, 3]], [['l', 50, 8], ['m', 80, 5], ['l', 40, 2], ['m', 60, 9]], [['l', 70, 4], ['m', 30, 6], ['l', 60, 7], ['m', 90, 2]], [['l', 40, 9], ['m', 50, 2], ['l', 80, 3], ['m', 70, 8]], [['l', 60, 6], ['m', 90, 4], ['l', 20, 7], ['m', 50, 5]]];
const DZS = [['Nel barattolo ci sono 50 biglie. Edoardo ne regala 8. Quante biglie restano?', 50, 8, 'biglie'], ['Sofia ha 40 perline. Ne usa 6 per un braccialetto. Quante perline restano?', 40, 6, 'perline'], ['In biblioteca ci sono 80 libri di animali. Oggi i bambini ne prendono 9. Quanti libri restano?', 80, 9, 'libri'], ['Nel cinema ci sono 60 posti. 5 posti sono liberi. Quanti posti sono occupati?', 60, 5, 'posti'], ['Il libro di Amir ha 70 pagine. Gliene mancano 4 per finire. Quante pagine ha già letto?', 70, 4, 'pagine']];
PAGES['G1-907'] = {
  mode: 'tolgo-decina', title: 'Tolgo da una decina intera: 50 − 6',
  how: {
    1: 'Ripassiamo gli amici del 10 con le dita. Poi prendiamo due o tre pacchetti da 10: per togliere 3 dobbiamo aprire un pacchetto. Gli altri pacchetti restano interi.',
    2: 'Leggiamo insieme l’esempio nel riquadro. Poi il bambino calcola a mente: una decina in meno, e per le unità pensa all’amico del 10.',
    3: 'Il bambino trova il numero che manca. Poi risolve il problema e controlla con un’addizione.',
  },
  need: 'Cannucce o bastoncini in pacchetti da 10.',
  know: 'Quando tolgo un numero da 1 a 9 da una decina intera, resta una decina in meno e le unità sono l’amico del 10: 50 − 6 = 44, perché 10 − 6 = 4.',
  talk: { 1: 'Quanti pacchetti restano interi?', 2: 'Quale amico del 10 ti aiuta?', 3: 'Con quale addizione controlli?' },
  fn(lv) {
    const v = V();
    if (lv === 1) { const [L, D2] = DZ1[v - 1]; return { html: [
      part('Calcola con gli amici del 10.', () => cols(L.map((n, i) => card(lab(i) + eq(`10 − ${n} = [${10 - n}]`, { fs: 24, w: 58, h: 50 }), { h: 80 })), 2)),
      part('Apri un pacchetto. Cancella i bastoncini che togli e calcola.', () => D2.map(([a, b], i) => card(`<div style="display:flex;flex-direction:column;gap:12px;width:100%"><div style="display:flex;gap:10px;align-items:center">${lab(i)}${big(`${a} − ${b}`, 25)}</div><div style="display:flex;align-items:center;justify-content:space-between;padding:0 14px">${paglia(a / 10 - 1, 10, { h: 74 })}${eq(`${a} − ${b} = [${a - b}]`, { fs: 25, w: 66, h: 54 })}</div></div>`, { h: 178 }))),
    ] }; }
    if (lv === 2) { const [a, b] = DZB[v - 1]; return { html: [part('Leggi l’esempio. Calcola allo stesso modo.', () => [
      regola(`${K.esc(K.tie(`${a} − ${b}: apro una decina. ${a} è ${a - 10} e 10.`))}<br>${K.esc(K.tie(`10 − ${b} = ${10 - b}. Allora ${a} − ${b} = ${a - b}.`))}`),
      ...DZ2[v - 1].map(([x, y], i) => { const l = lab(i); note(`${x} − ${y} = ${x - y} (10 − ${y} = ${10 - y})`); return card(`${l}<span style="flex:1"></span>${eq(`10 − ${y} = [${10 - y}]`, { nokey: 1, w: 52, h: 42 })}<span style="width:54px"></span>${eq(`${x} − ${y} = [${x - y}]`, { nokey: 1, fs: 26, w: 72, h: 54 })}<span style="flex:1"></span>`, { h: 83 }); })])] }; }
    const [s, a, b, w] = DZS[v - 1];
    return { html: [
      part('Scrivi il numero che manca.', () => cols(DZ3[v - 1].map(([k, x, y], i) => card(lab(i) + eq(k === 'l' ? `[${x}] − ${y} = ${x - y}` : `${x} − [${y}] = ${x - y}`, { fs: 25, w: 64, h: 54 }), { h: 92 })), 2)),
      part('Leggi e risolvi. Poi controlla con un’addizione.', () => { note(`${a} − ${b} = ${a - b}; ${a - b} ${w}; controllo: ${a - b} + ${b} = ${a}`); return card(`<div style="display:flex;flex-direction:column;gap:14px;width:100%">${text(s, { fs: 19 })}${draw(646, 118)}<div style="display:flex;align-items:center;justify-content:space-between">${eq(`[${a}] − [${b}] = [${a - b}]`, { nokey: 1, fs: 24, w: 60, h: 48, fact: { t: 'story' } })}${eq(`[${a - b}] + [${b}] = [${a}]`, { nokey: 1, fs: 24, w: 60, h: 48, fact: { t: 'proof' } })}</div><div style="display:flex;align-items:center;gap:10px">${text('Risposta:')}${box(String(a - b), { w: 60, h: 48 })}${text(w)}</div></div>`, { h: 346 }); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-482 */
const birillo = (s) => `<g transform="scale(${s / 60})"><path d="M30 4 C22 4 21 13 25 19 C27 23 19 32 19 43 C19 51 23 56 24 57 H36 C37 56 41 51 41 43 C41 32 33 23 35 19 C39 13 38 4 30 4 Z" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/><path d="M24.6 20 H35.4 M25.6 24 H34.4" stroke="#D9584F" stroke-width="2.6"/></g>`;
const corda = (s) => `<g transform="scale(${s / 60})"><path d="M10 20 C2 66 58 66 50 20" fill="none" stroke="#8A5A34" stroke-width="3.6" stroke-linecap="round"/><rect x="6" y="5" width="9" height="17" rx="4" fill="#3F6FB5" stroke="${INK}" stroke-width="2"/><rect x="45" y="5" width="9" height="17" rx="4" fill="#3F6FB5" stroke="${INK}" stroke-width="2"/></g>`;
const cerchio = (s) => `<g transform="scale(${s / 60})"><circle cx="30" cy="30" r="23" fill="none" stroke="${INK}" stroke-width="8.4"/><circle cx="30" cy="30" r="23" fill="none" stroke="#5FA35A" stroke-width="5"/></g>`;
const pallina = (s) => `<image href="${K.src('toys/ball')}" width="${s}" height="${s}"/>`;
const COR = { palla: [pallina, 'palle', 'f'], corda: [corda, 'corde', 'f'], birillo: [birillo, 'birilli', 'm'], cerchio: [cerchio, 'cerchi', 'm'] }, CK = Object.keys(COR);
const icona = (k, px) => svg(60, 60, COR[k][0](60), { px, attr: ` data-im-pic="${k}"` });
/** the yard: every thing once in a cell of a loose grid */
const cortile = (N, w, h) => { const all = mix(Object.entries(N).flatMap(([k, n]) => Array(n).fill(k))), c = all.length > 20 ? 6 : all.length > 12 ? 5 : 4, r = Math.ceil(all.length / c), cw = (w - 24) / c, ch = (h - 20) / r, s = Math.min(66, ch - 6, cw - 8); let i = 0; return svg(w, h, `<rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="12" fill="#EDE6D8" stroke="${INK}" stroke-width="2"/>` + all.map((k) => { const x = 12 + (i % c) * cw + ri(0, Math.max(0, Math.floor(cw - s))), y = 10 + Math.floor(i / c) * ch + ri(0, Math.max(0, Math.floor(ch - s))); i++; return `<g transform="translate(${x} ${y})">${COR[k][0](s)}</g>`; }).join(''), { attr: ` data-im-yard='${JSON.stringify(N)}'` }); };
/** the graph: one column a thing, a square a thing; full = already coloured */
const grafico = (ks, max, o = {}) => { const s = o.s || 26, cw = Math.max(64, s + 30), w = 40 + ks.length * cw, h = max * s + 14; return `<div data-im-graph="${ks.join()}"${o.full ? ` data-im-full="${o.full.join()}"` : ''} style="display:flex;flex-direction:column;gap:4px"><div data-im-write="1">${svg(w, h, Array.from({ length: max }, (_, i) => tx(20, h - 7 - i * s - s / 2 + 5, i + 1, 14)).join('') + ks.map((k, j) => Array.from({ length: max }, (_, i) => `<rect x="${40 + j * cw + (cw - s - 12) / 2}" y="${h - 4 - (i + 1) * s}" width="${s + 12}" height="${s}" fill="${o.full && i < o.full[j] ? '#8FB7DE' : '#FFFFFF'}" stroke="${INK}" stroke-width="1.5"/>`).join('')).join('') + `<path d="M36 ${h - 4} H${w}" stroke="${INK}" stroke-width="2.6"/>`)}</div><div style="display:flex;padding-left:40px">${ks.map((k) => `<span style="width:${cw}px;display:flex;flex-direction:column;align-items:center;line-height:0;gap:2px">${icona(k, 36)}<span style="font-weight:700;font-size:14px;line-height:17px">${(page().printed.push(COR[k][1]), COR[k][1])}</span></span>`).join('')}</div></div>`; };
const CG1 = [[4, 2, 5], [3, 5, 2], [5, 3, 4], [2, 4, 5], [4, 5, 1]], CG2 = [[5, 3, 7, 4], [6, 4, 3, 5], [4, 6, 5, 2], [7, 3, 4, 6], [3, 5, 6, 4]], CG3 = [[6, 4, 8, 3], [5, 7, 2, 4], [8, 3, 6, 5], [4, 6, 3, 7], [7, 5, 4, 2]];
const quanti = (k) => (COR[k][2] === 'f' ? 'Quante' : 'Quanti'), GG = ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì'];
PAGES['G1-482'] = {
  mode: 'grafico-cortile', title: 'Conta e completa il grafico',
  how: {
    1: 'Il bambino segna ogni cosa che ha già contato, poi colora un quadretto del grafico per ognuna, partendo dal basso. Guardando le colonne risponde senza contare di nuovo.',
    2: 'Adesso le cose sono quattro. Il bambino completa il grafico e lo usa per confrontare: quante in più, quante in tutto.',
    3: 'Il bambino legge i dati e disegna il grafico. Poi calcola con i numeri del grafico e inventa una domanda per un compagno.',
  },
  need: { 1: 'Una matita e un colore.', 2: 'Una matita e un colore.', 3: 'Una matita e un colore. In palestra possiamo contare anche gli attrezzi veri.' },
  know: 'Un quadretto vale una cosa. La colonna più alta dice di che cosa ce n’è di più. Per sapere quanti in più confrontiamo due colonne e contiamo i quadretti che avanzano.',
  talk: { 1: 'Che cosa vedi subito, guardando il grafico?', 2: 'A quale domanda puoi rispondere guardando solo il grafico?', 3: 'Quale domanda hai inventato? Chi sa rispondere?' },
  fn(lv) {
    const v = V(), ks = lv === 1 ? ['palla', 'corda', 'birillo'] : CK, n = (lv === 1 ? CG1 : lv === 2 ? CG2 : CG3)[v - 1], N = Object.fromEntries(ks.map((k, i) => [k, n[i]])), so = ks.slice().sort((a, b) => N[b] - N[a]);
    const dom = (i, s, a, f) => { const l = lab(i); note(String(a)); return card(l + `<div style="flex:1">${text(s, { w: lv === 1 ? 460 : 208, fs: 17 })}</div>` + box(String(a), { w: 58, h: 50, fact: f }), { h: lv === 1 ? 70 : 78 }); };
    const conta = () => part(lv === 1 ? 'Conta le cose del cortile. Colora un quadretto per ognuna.' : 'Conta le cose del cortile e colora il grafico.', () => { note(ks.map((k) => `${N[k]} ${N[k] === 1 ? { palla: 'palla', corda: 'corda', birillo: 'birillo', cerchio: 'cerchio' }[k] : COR[k][1]}`).join(', ')); return `<div data-im-task="1"${fact({ t: 'yard', N })} style="display:flex;gap:16px;align-items:center;justify-content:space-between;width:${W}px">${cortile(N, lv === 1 ? 400 : 358, lv === 1 ? 370 : 380)}${grafico(ks, lv === 1 ? 6 : 8, { s: lv === 1 ? 40 : 34 })}</div>`; });
    if (lv === 1) return { html: [conta(), part('Guarda il grafico e rispondi.', () => { const l = lab(0); const a = card(l + `<div style="flex:1">${text('Di che cosa ce n’è di più?')}</div>` + pics(ks.map((k) => ({ w: COR[k][1], right: k === so[0], html: icona(k, 54) })), { w: 88, h: 66, fact: { t: 'most', N } }), { h: 84 }); return [a, dom(1, `${quanti(so[1])} ${COR[so[1]][1]} ci sono?`, N[so[1]], { t: 'count', k: so[1], N }), dom(2, `Quanti quadretti ha in più la colonna più alta rispetto alla colonna ${{ palla: 'delle palle', corda: 'delle corde', birillo: 'dei birilli' }[so[2]]}?`, N[so[0]] - N[so[2]], { t: 'top', b: so[2], N })]; })] };
    const [a, b, c, d] = so, pr = { palla: 'alle palle', corda: 'alle corde', birillo: 'ai birilli', cerchio: 'ai cerchi' };
    const Q = [[`${quanti(a)} ${COR[a][1]} in più rispetto ${pr[d]}?`, N[a] - N[d], { t: 'diff', a, b: d, N }], ['Quante sono in tutto le palle e le corde?', N.palla + N.corda, { t: 'sum', a: 'palla', b: 'corda', N }], ['Quanti sono in tutto i birilli e i cerchi?', N.birillo + N.cerchio, { t: 'sum', a: 'birillo', b: 'cerchio', N }], [`${quanti(b)} ${COR[b][1]} in più rispetto ${pr[c]}?`, N[b] - N[c], { t: 'diff', a: b, b: c, N }]];
    if (lv === 2) return { html: [conta(), part('Guarda il grafico e rispondi.', () => { const x = Q.slice(0, 3), t = ks.reduce((s, k) => s + N[k], 0); return cols([...x, [`Quante cose ci sono in tutto nel cortile?`, t, { t: 'all', N }]].map(([s, r, f], i) => dom(i, s, r, f)), 2); })] };
    return { html: [
      part('Leggi i dati e colora il grafico.', () => { note(ks.map((k) => `${N[k]} ${N[k] === 1 ? { palla: 'palla', corda: 'corda', birillo: 'birillo', cerchio: 'cerchio' }[k] : COR[k][1]}`).join(', ')); return `<div data-im-task="1"${fact({ t: 'data', N })} style="display:flex;gap:24px;align-items:center;width:${W}px"><div class="im-c" style="width:290px;height:220px;flex-direction:column;align-items:flex-start;gap:8px;justify-content:center;padding-left:18px">${text(`${GG[v - 1]} in cortile abbiamo contato:`, { fs: 18 })}${ks.map((k) => text(`${N[k]} ${COR[k][1]}`, { fs: 21 })).join('')}</div>${grafico(ks, 9, { s: 25 })}</div>`; }),
      part('Calcola con i numeri del grafico.', () => { const t = ks.reduce((s, k) => s + N[k], 0); return cols([Q[0], Q[1], Q[3], ['Quante cose ci sono in tutto?', t, { t: 'all', N }]].map(([s, r, f], i) => dom(i, s, r, f)), 2); }),
      part('Inventa una domanda per il grafico.', () => lines(1, '', 'la domanda del bambino', W, 46)),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-471 */
const ZOO = [[['pets/cat', 'gatto'], ['pets/dog', 'cane'], ['farm animals/cow', 'mucca'], ['farm animals/pig', 'maiale']], [['zoo animals/lion', 'leone'], ['zoo animals/elephant', 'elefante'], ['zoo animals/giraffe', 'giraffa'], ['zoo animals/monkey', 'scimmia']], [['farm animals/sheep', 'pecora'], ['farm animals/horse', 'cavallo'], ['pets/rabbit', 'coniglio'], ['pets/fish', 'pesce']], [['zoo animals/zebra', 'zebra'], ['zoo animals/bear', 'orso'], ['zoo animals/panda', 'panda'], ['forest creatures/hedgehog', 'riccio']], [['forest creatures/squirrel', 'scoiattolo'], ['animals/fox', 'volpe'], ['spring/butterfly', 'farfalla'], ['forest creatures/frog', 'rana']]];
const PEER = Array.from({ length: 16 }, (_, i) => Array.from({ length: 16 }, (_, j) => j).filter((j) => j !== i && (i % 4 === j % 4 || i >> 2 === j >> 2 || ((i % 4) >> 1 === (j % 4) >> 1 && i >> 3 === j >> 3))));
const soluzioni = (g, max = 2) => { let i = -1, bc = null; for (let k = 0; k < 16; k++) if (!g[k]) { const c = [1, 2, 3, 4].filter((n) => !PEER[k].some((j) => g[j] === n)); if (!bc || c.length < bc.length) { i = k; bc = c; } } if (i < 0) return [g.slice()]; const o = []; for (const n of bc) { g[i] = n; o.push(...soluzioni(g, max - o.length)); g[i] = 0; if (o.length >= max) break; } return o; };
const piena = () => { const g = Array(16).fill(0); mix([1, 2, 3, 4]).forEach((n, i) => { g[i] = n; }); const S = soluzioni(g, 12); return pick(S); };
const buchi = (n, key) => until(() => { const s = piena(), g = s.slice(); let k = 0; for (const i of mix([...s.keys()])) { if (k === n) break; const o = g[i]; g[i] = 0; if (soluzioni(g.slice()).length > 1) g[i] = o; else k++; } return k === n ? { s, g } : null; }, key);
const griglia4 = (A4, q, c, o = {}) => `<div${o.f ? fact(o.f) : ''} data-im-write="1" data-im-grid4="${q.g.join('')}|${q.s.join('')}" style="width:${4 * c + 8}px;height:${4 * c + 8}px;display:grid;grid-template-columns:repeat(4,${c}px);border:3px solid ${INK};border-radius:4px;box-sizing:content-box;width:${4 * c}px;height:${4 * c}px;flex-shrink:0;background:#fff">${q.g.map((n, i) => `<span${o.bad === undefined ? '' : ` data-im-opt="riga ${(i >> 2) + 1}, casella ${i % 4 + 1}" data-im-right="${i === o.bad ? 1 : 0}"`} style="box-sizing:border-box;width:${c}px;height:${c}px;display:flex;align-items:center;justify-content:center;line-height:0;border-right:${i % 4 === 1 ? 3 : i % 4 === 3 ? 0 : 1.4}px solid ${INK};border-bottom:${i >> 2 === 1 ? 3 : i >> 2 === 3 ? 0 : 1.4}px solid ${INK}">${n ? pic(A4[n - 1][0], c - 14) : box(String(q.s[i]), { w: c - 18, h: c - 20, nokey: 1 })}</span>`).join('')}</div>`;
const legenda = (A4) => card(A4.map(([p, w], i) => `<span style="display:flex;align-items:center;gap:9px"><span style="font-weight:800;font-size:25px">${(page().printed.push(String(i + 1)), i + 1)}</span>${pic(p, 58)}${text(w, { fs: 18 })}</span>`).join(''), { h: 82, st: 'justify-content:space-around' });
const righe4 = (q) => [0, 1, 2, 3].map((r) => q.s.slice(r * 4, r * 4 + 4).join(' ')).join(' | ');
PAGES['G1-471'] = {
  mode: 'sudoku-figure', title: 'Sudoku con le figure',
  how: {
    1: 'Prima il bambino guarda una fila sola: quale dei quattro animali non c’è? Poi passa alla griglia intera e comincia dove manca un solo animale.',
    2: 'Il bambino cerca una riga, una colonna o un riquadro dove manca un solo animale e scrive il suo numero. Poi continua da lì.',
    3: 'Adesso mancano molti animali. Il bambino guarda insieme la riga, la colonna e il riquadro. Alla fine cerca l’errore in una griglia già piena.',
  },
  need: 'Una matita e una gomma.',
  know: 'In ogni riga, in ogni colonna e in ogni riquadro da quattro ci sono tutti e quattro gli animali, una volta sola. Il bambino scrive il numero dell’animale, così non deve disegnarlo.',
  talk: { 1: 'Come hai capito quale animale manca?', 2: 'Da quale casella hai cominciato? Perché?', 3: 'Come controlli che la griglia è giusta?' },
  fn(lv) {
    const v = V(), A4 = ZOO[v - 1], nome = (n) => A4[n - 1][1];
    if (lv === 1) {
      const at = spots(3, 4); return { html: [part('Quale animale manca nella fila? Cerchialo.', () => [legenda(A4)].concat(at.map((m, i) => { const l = lab(i), L = mix([1, 2, 3, 4].filter((x) => x !== m + 1)); return card(`${l}<div style="display:flex;gap:8px;flex:1">${L.map((x) => pic(A4[x - 1][0], 62)).join('')}</div>${pics([1, 2, 3, 4].map((x) => ({ w: nome(x), right: x === m + 1, html: pic(A4[x - 1][0], 50) })), { w: 76, h: 64, gap: 7, fact: { t: 'lack', L } })}`, { h: 80 }); })), { gap: 8 }),
        part('Scrivi il numero degli animali che mancano.', () => text('In ogni riga, colonna e riquadro ogni animale c’è una volta sola.', { w: W, fs: 17 }) + `<div style="display:flex;justify-content:space-between;width:${W}px">${[4, 5].map((n, i) => { const l = lab(i), q = buchi(n, 'g' + i); note(righe4(q)); return `<div style="display:flex;gap:4px">${l}${griglia4(A4, q, 64, { f: { t: 'grid', n } })}</div>`; }).join('')}</div>`)] };
    }
    if (lv === 2) return { html: [part('Scrivi il numero degli animali che mancano.', () => { const L = [6, 7, 8, 8].map((n, i) => { const l = lab(i), q = buchi(n, 'g' + i); note(righe4(q)); return `<div style="display:flex;gap:4px">${l}${griglia4(A4, q, 66, { f: { t: 'grid', n } })}</div>`; }); return [legenda(A4), text('In ogni riga, colonna e riquadro ogni animale c’è una volta sola.', { w: W, fs: 17 })].concat([0, 2].map((i) => `<div style="display:flex;justify-content:space-between;width:${W}px">${L[i]}${L[i + 1]}</div>`)); }, { gap: 14 })] };
    const e = until(() => { const s = piena(), i = ri(0, 15), n = pick([1, 2, 3, 4].filter((x) => x !== s[i])), g = s.slice(); g[i] = n; return { s, g, i, n }; }, 'err');
    return { html: [part('Scrivi il numero degli animali che mancano.', () => legenda(A4) + text('In ogni riga, colonna e riquadro ogni animale c’è una volta sola.', { w: W, fs: 17 }) + `<div style="display:flex;justify-content:space-between;width:${W}px">${[9, 10].map((n, i) => { const l = lab(i), q = buchi(n, 'g' + i); note(righe4(q)); return `<div style="display:flex;gap:4px">${l}${griglia4(A4, q, 68, { f: { t: 'grid', n } })}</div>`; }).join('')}</div>`),
      part('Un animale è al posto sbagliato. Cerchialo.', () => { note(`riga ${(e.i >> 2) + 1}, casella ${e.i % 4 + 1}: ${nome(e.n)}; ci vuole ${nome(e.s[e.i])}`); return `<div style="display:flex;gap:26px;align-items:center;width:${W}px"><div data-im-item="q" data-im-need="1">${griglia4(A4, { s: e.s, g: e.g }, 58, { bad: e.i, f: { t: 'wrong', i: e.i } })}</div><div style="flex:1;display:flex;flex-direction:column;gap:10px">${text('Quale numero ci vuole al suo posto?')}${box(String(e.s[e.i]), { w: 66, h: 56, fact: { t: 'fix', g: e.g.join('') } })}</div></div>`; }),
    ] };
  },
};

/* ------------------------------------------------------------------ the secret code: the Italian alphabet of 21 letters */
const ALF = 'ABCDEFGHILMNOPQRSTUVZ'.split(''), EXTRA = 'JKWXY'.split(''), nr = (c) => (ALF.includes(c) ? ALF.indexOf(c) + 1 : 22 + EXTRA.indexOf(c));
/** words whose picture says one word only: from the pictures of these pages, letters of the key of 21, no accent */
const PW = { SOLE: 'spring/sun', LUNA: 'space/moon', NEVE: null, MARE: null, CASA: 'miscellaneous/house', PANE: null, MELA: 'fruits/apple', PERA: 'fruits/pear', GATTO: 'pets/cat', CANE: 'pets/dog', MUCCA: 'farm animals/cow', TRENO: 'vehicles/train', LIBRO: 'classroom/book', PALLA: 'toys/ball', DADO: 'toys/dice', ROBOT: 'toys/robot', PESCE: 'pets/fish', FIORE: 'spring/flower', RANA: 'forest creatures/frog', TAZZA: 'kitchen tools/mug', BARCA: 'toys/boat', LEONE: 'zoo animals/lion', ORSO: 'zoo animals/bear', UOVO: 'im:uovo', SEDIA: 'around the house/chair', GOMMA: 'classroom/eraser' };
const cella = (c, inner, o) => `<span data-im-cell="${c}" style="box-sizing:border-box;display:flex;flex-direction:column;align-items:center;border:1.6px solid ${INK};margin-right:-1.6px;background:#FFFFFF"><b style="display:block;width:100%;text-align:center;background:${T.tealSoft || '#E3F1EE'};font-size:21px;line-height:27px;font-weight:800">${(page().printed.push(c), c)}</b><span style="display:flex;align-items:center;justify-content:center;height:${o.h || 30}px;font-weight:700;font-size:18px">${inner}</span></span>`;
/** the key: [letter, number, shown?] */
const chiave = (L, o = {}) => { const n = o.n || 11, w = o.w || 60; return `<div data-im-chiave style="display:grid;grid-template-columns:repeat(${n},${w}px);width:${n * w + 2}px;margin:0 auto;row-gap:${o.gap || 8}px;flex-shrink:0">${L.map(([c, x, show]) => cella(c, show ? (page().printed.push(String(x)), String(x)) : box(x === null ? null : String(x), { w: w - 12, h: (o.h || 30) - 5, nokey: 1, ...(x === null ? {} : { fact: { t: 'keycell', c } }) }), o)).join('')}</div>`; };
const TUTTA = () => chiave(ALF.map((c, i) => [c, i + 1, 1]));
const sotto = (s, w, fs = 19) => { page().printed.push(String(s)); return `<span style="display:block;width:${w}px;text-align:center;font-weight:700;font-size:${fs}px;line-height:24px;white-space:nowrap">${K.esc(String(s))}</span>`; };
/** a word in code: an empty box for every letter, the number under it */
const incodice = (w, o = {}) => { const bw = o.w || 40, num = o.nr || nr; if (!o.nokey) note(w); return `<div data-im-code="${w}"${fact({ t: 'decode', w, n: w.split('').map((c) => (c === ' ' ? 0 : num(c))), ...(o.k ? { k: o.k } : {}) })} style="display:flex;gap:${o.gap || 6}px;flex-shrink:0">${w.split('').map((c) => (c === ' ' ? '<span style="width:20px"></span>' : `<span style="display:flex;flex-direction:column;align-items:center;gap:3px">${box(c, { w: 38, h: 40, nokey: 1 })}${sotto((o.how || String)(num(c), c), bw, o.fs)}</span>`)).join('')}</div>`; };
/** a word to write in code */
const alcodice = (w, num = nr) => { const q = w.length > 4 ? 37 : 42; note(`${w}: ${w.split('').map(num).join(' ')}`); return `<div${fact({ t: 'encode', w, n: w.split('').map(num) })} style="display:flex;gap:${w.length > 4 ? 5 : 7}px;flex-shrink:0">${w.split('').map((c) => `<span style="display:flex;flex-direction:column;align-items:center;gap:3px">${sotto(c, q, 23)}${box(String(num(c)), { w: q, h: 38, nokey: 1 })}</span>`).join('')}</div>`; };
/** the child's own word: a line for every letter, a box for its number */
const mio = (n, w = 46) => `<div data-im-own="1" style="display:flex;gap:7px;align-items:flex-end"><span style="display:flex;flex-direction:column;gap:9px;font-weight:700;font-size:16px;line-height:36px;width:62px"><span>parola</span><span>numeri</span></span>${Array.from({ length: n }, () => `<span style="display:flex;flex-direction:column;align-items:center;gap:9px"><span style="width:${w}px;height:34px;border-bottom:2.4px solid ${INK}"></span>${box(null, { w, h: 36 })}</span>`).join('')}</div>`;
const KP = (w, px = 60) => pic(PW[w], px);
const C1 = [['SOLE', 'MARE', 'LUNA', 'NEVE', 'PANE', 'CASA'], ['LUNA', 'PANE', 'MANO', 'SALE', 'VASO', 'TELA'], ['CASA', 'NEVE', 'ROSA', 'FILO', 'LANA', 'DITO'], ['MARE', 'SOLE', 'RAMO', 'NIDO', 'LATTE', 'TOPO'], ['PANE', 'CASA', 'VELA', 'MURO', 'NASO', 'SERA']], C1P = [[['MELA', 'PERA', 'PALLA'], ['CANE', 'GATTO', 'LEONE']], [['TRENO', 'BARCA', 'DADO'], ['RANA', 'ORSO', 'PESCE']], [['LIBRO', 'GOMMA', 'SEDIA'], ['MUCCA', 'CANE', 'RANA']], [['FIORE', 'MELA', 'UOVO'], ['ROBOT', 'DADO', 'PALLA']], [['LEONE', 'ORSO', 'GATTO'], ['TAZZA', 'LIBRO', 'SEDIA']]];
const C2 = [['GATTO', 'FIORE', 'TRENO', 'LIBRO'], ['MUCCA', 'PALLA', 'SEDIA', 'BARCA'], ['LEONE', 'TAZZA', 'ROBOT', 'PESCE'], ['TRENO', 'GOMMA', 'GATTO', 'LEONE'], ['PALLA', 'LIBRO', 'MUCCA', 'FIORE']], C2E = [['MELA', 'DADO'], ['ORSO', 'RANA'], ['CANE', 'PERA'], ['UOVO', 'MELA'], ['DADO', 'CANE']], C2F = ['BEL LAVORO', 'OGGI PIOVE', 'VIENI QUI', 'TI ASPETTO', 'GIOCA CON ME'];
const C3 = ['HAI VINTO', 'APRI LA PORTA', 'OGGI SI CANTA', 'IL MARE BLU', 'LA LUNA RIDE'], C3S = [[1, 'Adesso ogni numero ha 1 in più. Togli 1, poi cerca la lettera.', ['PANE', 'NEVE']], [2, 'Adesso ogni numero ha 2 in più. Togli 2, poi cerca la lettera.', ['LUNA', 'SOLE']], [-1, 'Adesso a ogni numero manca 1. Aggiungi 1, poi cerca la lettera.', ['PESO', 'CESTO']], [3, 'Adesso ogni numero ha 3 in più. Togli 3, poi cerca la lettera.', ['CASA', 'NAVE']], [-2, 'Adesso a ogni numero mancano 2. Aggiungi 2, poi cerca la lettera.', ['SOLE', 'PINO']]];
/** n as a small sum or difference up to 21 */
const conto = (n) => { if (n > 20) return '20 + 1'; if (n > 10) return page().rng.int(0, 1) ? `10 + ${n - 10}` : `${n - 3} + 3`; const b = ri(1, 4); return page().rng.int(0, 1) || n === 1 ? `${n + b} − ${b}` : `${n - 1} + 1`; };
PAGES['G1-540'] = {
  mode: 'messaggio-segreto', title: 'Messaggio segreto con i numeri',
  how: {
    1: 'Troviamo insieme la prima lettera: il numero dice il suo posto nell’alfabeto. Quando tutte le lettere sono scritte, il bambino legge la parola.',
    2: 'Il bambino scrive le lettere una dopo l’altra e legge. Con le figure fa il contrario: dalla lettera al numero. Due bambini possono leggere insieme il messaggio.',
    3: 'Prima il calcolo, poi la lettera. Nell’esercizio 2 il codice è cambiato: il bambino scrive il numero giusto vicino a quello vecchio. Alla fine scrive il suo nome con la chiave completa.',
  },
  need: 'Una matita.',
  know: { 1: 'L’alfabeto italiano ha 21 lettere: la A è 1 e la Z è 21. J, K, W, X e Y non ci sono in questa chiave.', 2: 'L’alfabeto italiano ha 21 lettere: la A è 1 e la Z è 21. J, K, W, X e Y non ci sono in questa chiave.', 3: 'Nella chiave completa anche J, K, W, X e Y hanno un numero, da 22 a 26: così ogni bambino può scrivere il suo nome. Gli accenti e gli apostrofi non si scrivono in codice.' },
  talk: { 1: 'Quale lettera hai trovato più in fretta?', 2: 'Che cosa serve al tuo amico per leggere il messaggio?', 3: 'Quale numero ha la prima lettera del tuo nome?' },
  fn(lv) {
    const v = V();
    if (lv === 1) return { html: [TUTTA(),
      part('Ogni numero è una lettera. Scrivi le parole.', () => cols(C1[v - 1].map((w, i) => card(lab(i) + mid(incodice(w), 'flex:1'), { h: 88 })), 2)),
      part('Leggi la parola in codice. Quale figura è? Cerchiala.', () => cols(C1P[v - 1].map((L, i) => { const l = lab(i), w = L[0], o = seat(w, L.slice(1), (v + i) % 3); return card(`<div style="display:flex;flex-direction:column;gap:10px;width:100%"><div style="display:flex;gap:8px">${l}${incodice(w, { nokey: 1 })}</div>${pics(o.map((x) => ({ w: x, right: x === w, html: KP(x, 58) })), { h: 72, gap: 8, fact: { t: 'codepic', w } })}</div>`, { h: 168 }); }), 2)),
    ] };
    if (lv === 2) return { html: [TUTTA(),
      part('Ogni numero è una lettera. Scrivi le parole.', () => cols(C2[v - 1].map((w, i) => card(lab(i) + mid(incodice(w), 'flex:1'), { h: 88 })), 2)),
      part('Scrivi la parola in codice.', () => cols(C2E[v - 1].map((w, i) => card(lab(i) + KP(w, 60) + mid(alcodice(w), 'flex:1'), { h: 92 })), 2)),
      part('È arrivato un messaggio segreto. Che cosa dice?', () => card(mid(incodice(C2F[v - 1], { gap: 7, w: 42 }), 'width:100%'), { h: 96 })),
    ] };
    const [d, s, L] = C3S[v - 1];
    return { html: [chiave([...ALF, ...EXTRA].map((c) => [c, nr(c), 1]), { n: 13, w: 51, gap: 6 }),
      part('Calcola e trova le lettere. Che cosa dice il messaggio?', () => card(mid(incodice(C3[v - 1], { w: C3[v - 1].length > 11 ? 49 : 58, gap: 0, fs: C3[v - 1].length > 11 ? 14 : 16, how: (n) => conto(n), k: 'sum' }), 'width:100%'), { h: 92, st: 'padding:6px' })),
      part(s, () => cols(L.map((w, i) => card(lab(i) + mid(incodice(w, { nr: (c) => nr(c) + d, k: 'shift' + d }), 'flex:1'), { h: 88 })), 2)),
      part('Scrivi il tuo nome in codice.', () => { note('il nome del bambino'); return card(mid(mio(10, 48), 'width:100%'), { h: 112 }); }),
      part('Scrivi un messaggio in codice per un amico o un’amica. Usa solo i numeri.', () => lines(1, '', 'il messaggio del bambino', W, 42)),
    ] };
  },
};
const E1 = [5, 3, 10, 2, 8], E1W = [['SOLE', 'GATTO'], ['CANE', 'PALLA'], ['PERA', 'LIBRO'], ['RANA', 'TRENO'], ['DADO', 'MUCCA']];
const E2 = [['ACELNOPRST', 2, 2, ['CANE', 'PERA', 'TRENO', 'ORSO'], ['RETE', 'NASO']], ['ABDEILNORS', 5, 5, ['LIBRO', 'DADO', 'SEDIA', 'SOLE'], ['NIDO', 'ERBA']], ['ACELMNPRTU', 10, 10, ['MELA', 'CANE', 'LUNA', 'PERA'], ['CARTA', 'RANA']], ['ABCEFILNOR', 1, 2, ['FIORE', 'BARCA', 'LEONE', 'CANE'], ['FILO', 'NOCE']], ['ADEGLMNOTU', 3, 3, ['GATTO', 'MELA', 'LUNA', 'DADO'], ['LATTE', 'NODO']]];
const E3 = [['ACEILMNORSTV', 'SOLE', ['MARE', 'PARE']], ['ADEGILMNOPRT', 'NOTE', ['PERA', 'SERA']], ['ABCEFILNORST', 'FILO', ['LANA', 'RANA']], ['ACDEGLMNOPRT', 'PERA', ['PANE', 'CANE']], ['ABEILMNORSTU', 'LUNA', ['MELA', 'TELA']]], WHO = ['Leonardo', 'Aisha', 'Tommaso', 'Giulia', 'Chen'];
PAGES['G1-542'] = {
  mode: 'codice-mio', title: 'Inventa il tuo codice segreto',
  how: {
    1: 'Contiamo da un numero all’altro e scriviamo i numeri che mancano nella chiave. Poi il bambino scrive le parole in codice. Alla fine scrive una parola sua e la fa leggere a un amico che ha la stessa chiave.',
    2: 'Il bambino scopre di quanto crescono i numeri e completa la chiave. Poi scrive e legge parole in codice.',
    3: 'Il bambino sceglie da solo i numeri della sua chiave. Poi guarda un codice che non funziona e scopre perché.',
  },
  need: 'Una matita.',
  know: 'Un codice ha una chiave: dice quale numero ha ogni lettera. Ogni lettera ha un numero suo, diverso dagli altri. Chi legge il messaggio deve avere la stessa chiave.',
  talk: { 1: 'Perché il tuo amico ha bisogno della chiave?', 2: 'Come hai trovato la regola?', 3: 'Che cosa succede, se due lettere hanno lo stesso numero?' },
  fn(lv) {
    const v = V(), RE = ['il nome di un animale', 'il nome di una cosa della classe', 'il tuo nome', 'il nome di una cosa da mangiare', 'il nome di un colore'][v - 1];
    if (lv === 1) {
      const s = E1[v - 1], num = (c) => nr(c) + s - 1, gone = many(8, () => ri(2, 19), (i) => ['i' + i]).sort((a, b) => a - b);
      return { html: [
        part('Scrivi i numeri che mancano nella chiave.', () => { note(gone.map((i) => `${ALF[i]}: ${num(ALF[i])}`).join(', ')); return `<div${fact({ t: 'keystep', s, d: 1 })}>${chiave(ALF.map((c, i) => [c, num(c), !gone.includes(i)]), { h: 46, gap: 12 })}</div>`; }),
        part('Scrivi le parole in codice.', () => cols(E1W[v - 1].map((w, i) => card(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%"><div style="display:flex;width:100%">${lab(i)}${mid(KP(w, 96), 'flex:1')}</div>${alcodice(w, num)}</div>`, { h: 206 })), 2)),
        part(`Scrivi ${RE} in codice. Un amico o un’amica lo legge.`, () => { note('la parola del bambino con i numeri della chiave'); return card(mid(mio(10, 48), 'width:100%'), { h: 116 }); }),
      ] };
    }
    if (lv === 2) {
      const [L, a, d, ws, rd] = E2[v - 1], num = (c) => a + L.indexOf(c) * d, show = [0, 1, 2, 5];
      for (const w of [...ws, ...rd]) for (const c of w) if (!L.includes(c)) throw new Error('G1-542 ' + v + ' ' + w);
      return { html: [
        part('Trova la regola e completa la chiave.', () => { note(L.split('').filter((_, i) => !show.includes(i)).map((c) => `${c}: ${num(c)}`).join(', ') + ` (sempre ${d} in più)`); return `<div${fact({ t: 'keystep', s: a, d })}>${chiave(L.split('').map((c, i) => [c, num(c), show.includes(i)]), { n: 10, w: 64, h: 44 })}</div>`; }),
        part('Scrivi le parole in codice.', () => cols(ws.map((w, i) => card(lab(i) + KP(w, 56) + mid(alcodice(w, num), 'flex:1'), { h: 94 })), 2)),
        part('Leggi. Quali parole sono?', () => cols(rd.map((w, i) => card(lab(i) + mid(incodice(w, { nr: num, k: 'own' }), 'flex:1'), { h: 88 })), 2)),
        part('Forma una parola con le lettere della chiave. Scrivila in codice.', () => { note('la parola del bambino'); return card(mid(mio(7, 48), 'width:100%'), { h: 112 }); }),
      ] };
    }
    const [L, w0, [p, q]] = E3[v - 1], R = p.slice(1), D0 = [...new Set((p[0] + q[0] + R).split(''))].sort(), base = many(new Set(R.split('')).size + 1, () => ri(1, 9), (x) => 't' + x), un = [...new Set(R.split(''))], nm = Object.fromEntries([[p[0], base[0]], [q[0], base[0]], ...un.map((c, i) => [c, base[i + 1]])]);
    if (un.includes(p[0]) || un.includes(q[0])) throw new Error('G1-542 L3 ' + v);
    return { html: [
      part('Inventa la tua chiave: un numero diverso sotto ogni lettera.', () => { note('la chiave del bambino: dodici numeri tutti diversi'); return `<div data-im-own="1">${chiave(L.split('').map((c) => [c, null, 0]), { n: 12, w: 55, h: 58 })}</div>`; }),
      part('Usa la tua chiave. Scrivi in codice la parola data e una parola tua.', () => { note(`${w0}: quattro numeri della chiave del bambino`); return cols([card(mid(`<div data-im-own="1" style="display:flex;gap:7px">${w0.split('').map((c) => `<span style="display:flex;flex-direction:column;align-items:center;gap:3px">${sotto(c, 46, 23)}${box(null, { w: 46, h: 40 })}</span>`).join('')}</div>`, 'width:100%'), { h: 112 }), card(mid(mio(5, 40), 'width:100%'), { h: 112 })], 2); }),
      part(`Ecco la chiave di ${WHO[v - 1]}. Il messaggio è ${p.split('').map((c) => nm[c]).join(NB)}. Le parole possibili sono due: quali?`, () => [`<div${fact({ t: 'two', p, q, nm })}>${chiave(D0.map((c) => [c, nm[c], 1]), { n: D0.length, w: 66, h: 34 })}</div>`, cols([p, q].map((w, i) => { const l = lab(i); note(w); return card(l + mid(`<div style="display:flex;gap:7px">${w.split('').map((c) => box(c, { w: 46, h: 44, nokey: 1 })).join('')}</div>`, 'flex:1'), { h: 66 }); }), 2)]),
      part('Perché questo codice non funziona?', () => lines(2, '', `per esempio: ${p[0]} e ${q[0]} hanno lo stesso numero`, W, 42)),
    ] };
  },
};
const STR = {
  'G1-904': ['6-8', ['Conta le decine e le altre matite. Quale mucchio è giusto?', 'Conta le decine (pacchetti da 10) e le unità. Scrivi il numero.', 'Quanti ne mancano? Poi trova un altro modo per fare il numero.'], 'Contare a decine e dividere un numero in decine e unità.'],
  'G1-906': ['6-8', ['Aggiungi 9: salta avanti di 10 e torna indietro di 1.', 'Aggiungi 9 a mente: più 10, meno 1.', 'Trova il numero che manca. Poi scopri come si aggiunge 11.'], 'Aggiungere 9 a mente fino a 100 con la regola più 10, meno 1.'],
  'G1-907': ['6-8', ['Usa gli amici del 10 e togli da una decina intera.', 'Apri una decina e togli: calcola a mente.', 'Trova il numero che manca. Poi risolvi il problema.'], 'Togliere un numero da una decina intera con gli amici del 10.'],
  'G1-482': ['6-8', ['Conta e colora il grafico. Poi rispondi.', 'Conta quattro cose, colora il grafico e confronta le colonne.', 'Leggi i dati, colora il grafico e calcola. Poi fai una domanda.'], 'Contare le cose di una figura e rappresentarle in un grafico.'],
  'G1-471': ['6-8', ['Quale animale manca? Cerchia e scrivi il suo numero.', 'Ogni animale una volta sola: scrivi i numeri che mancano.', 'Completa le griglie. Poi trova l’animale al posto sbagliato.'], 'Ragionare su righe, colonne e riquadri per trovare chi manca.'],
  'G1-540': ['6-8', ['Usa la chiave: ogni numero è una lettera. Scrivi le parole.', 'Leggi e scrivi parole in codice. Scopri il messaggio.', 'Calcola, trova le lettere e leggi il messaggio segreto.'], 'Leggere e scrivere parole in codice: ogni numero è una lettera.'],
  'G1-542': ['6-8', ['Completa la chiave e scrivi le parole in codice.', 'Trova la regola della chiave. Poi scrivi e leggi in codice.', 'Inventa una chiave tua. Poi scopri perché un codice non funziona.'], 'Costruire la chiave di un codice e scrivere parole con i numeri.'],
};
module.exports = { PAGES, STR, paglia, modi, soluzioni, PEER, ALF, EXTRA, nr, PW, C3, E3 };

'use strict';
/**
 * Cards written by hand for the Italian placement checks in matematica (classi prima, seconda e terza), 2 January 2027: contare e capire i numeri, addizioni e sottrazioni,
 * decine e unità, tabelline. Each step has three tasks in form A and three equally hard ones in form B (the same kinds in the same order), one right answer to each. The drawings are those of the
 * unit checks, every calculation is worked out again here. Key: »placement-path|unit|lesson«; read by authored/it.js. Model: da-math.js.
 */
const path = require('path');
const NAT = path.join(__dirname, '..', '..', 'worksheet-gen', 'types', '_shared', 'native');
const M = require(path.join(NAT, 'da.units-math-t23-checks.js')), { H } = require(path.join(NAT, '_unit-checks-engine.js')), F = require(path.join(NAT, '_it-units-math-2-checks-figs.js')), DF = require(path.join(NAT, '_da-units-math-23-checks-figs.js'));
const { E, W, FAST } = H;
const die = (m) => { throw new Error('authored/it-math.js: ' + m); };
/** numbers of four digits with the point of the Italian schoolbook */
const it4 = (n) => (n > 999 ? String(n).replace(/(\d)(\d{3})$/, '$1.$2') : String(n));
/** the right answer (written first) to place r */
const at = (r, it) => { const [o] = it.o.splice(0, 1); it.o.splice(r, 0, o); it.r = r; return it; };
const val = (s) => { const t = s.replace(/−/g, '-').replace(/×/g, '*').replace(/:/g, '/').replace(/\s/g, ''); if (!/^[\d+*/-]+$/.test(t)) die('not a calculation: ' + s); return Function('return ' + t)(); };
const eq = (s, a) => { const l = s.split('='), v = l.map((x) => val(x.replace('_', a))); if (l.length !== 2 || v[0] !== v[1]) die('wrong: ' + s + ' with ' + a); const [b, c] = s.split('_'); return E(c.trim() ? 'Quale numero manca?' : 'Quanto fa?', b.trim(), a, c.trim()); };
const Q = (l) => l.map(([s, a]) => eq(s, a));
const op = (a, b, o) => E(`Quanto fa ${a} ${o} ${b}?`, '', o === '+' ? a + b : a - b, '', { fig: () => F.under([a, b], o) });
const { S, st, T, OR } = DF;
/** a short number line (it fits a third of the page): the ends and the middle have numbers */
const lin = (a, b, n) => E('Quale numero indica la freccia?', '', n, '', { fig: () => { const w = 196, u = (w - 28) / (b - a), x = (k) => +(14 + (k - a) * u).toFixed(1); let g = `<path d="M4 30 H${w - 4}" ${st(2)}/>`;
  for (let k = a; k <= b; k++) g += `<path d="M${x(k)} ${(k - a) % 5 ? 25 : 21} V${(k - a) % 5 ? 35 : 39}" ${st((k - a) % 5 ? 1.4 : 2.2)}/>`;
  g += `<g data-tc-badge="">${[a, (a + b) / 2, b].map((k) => T(x(k), 54, k, 14)).join('')}</g><path d="M${x(n)} 2 V17 M${x(n) - 4} 11 L${x(n)} 18 L${x(n) + 4} 11" fill="none" stroke="${OR}" stroke-width="2.6" stroke-linecap="round"/>`; return S(w, 60, g); } });
const BL = 'Quale numero mostrano i blocchi?';
const base = (t, e) => E(BL, '', 10 * t + e, '', { fig: () => DF.skala(F.base(t, e), 0.8) });
const b3 = (h, t, e) => E(BL, '', 100 * h + 10 * t + e, '', { fig: () => F.base3(h, t, e) });
const sta = (a, b) => E(`Quale numero sta tra ${a} e ${b}?`, '', (a + b) / 2);
const SG = ['>', '<', '='];
const segno = (a, b) => { const s = a > b ? '>' : a < b ? '<' : '=', it = FAST('Quale segno va bene?', { s: `${a}  __  ${b}`, big: 1 }, s, SG); it.r = SG.indexOf(s); return it; };
const salto = (a, d) => E('Quale numero viene dopo?', [a, a + d, a + 2 * d].join(', ') + ',', a + 3 * d);
const tavola = (l, a) => E('Quale numero va nella casella gialla?', '', a, '', { fig: () => F.finestra(l) });
const dim = (q, a) => E(q, '', typeof a === 'number' ? it4(a) : a);
const num = (q, r, ...o) => at(r, W(q, {}, ...o));
const posto = (it) => (it.o ? it.r : 'x');

const P = {};
function passo(strada, unit, lezione, instr, A, B) {
  if (A.length !== 3 || B.length !== 3) die(strada + ' ' + lezione + ': three tasks in each form');
  if (A[0].o && !A[0].fast && A.map(posto).join() === B.map(posto).join()) die(unit + ' ' + lezione + ': the right answers stand in the same places in A and B');
  const css = M.CSS + `[data-dec] .fkm-e{font-size:20px;gap:6px}[data-dec] .fkm-s.big{font-size:22px;padding:5px 9px}[data-dec] .dec-card{padding:8px 2px 4px}`;
  const k = 'placement-' + strada + '|' + unit + '|' + lezione; if (P[k]) die('twice: ' + k);
  P[k] = { cols: 3, instr, css, A: A.map((x) => () => M.cardHtml(x)), B: B.map((x) => () => M.cardHtml(x)) };
}

/* ================================================= contare e capire i numeri */
const CN = 'counting-number-sense';
passo(CN, 'it1-mat-numeri-0-10', '1:number-line-placement', 'Pensa alla linea dei numeri. Scrivi il numero.', [lin(0, 10, 4), lin(0, 10, 8), sta(6, 8)], [lin(0, 10, 1), lin(0, 10, 9), sta(4, 6)]);
passo(CN, 'it1-mat-numeri-0-10', '1:compare-order-two-digit', 'Confronta i due numeri. Cerchia il segno giusto.', [segno(4, 9), segno(8, 3), segno(5, 5)], [segno(1, 6), segno(10, 5), segno(9, 9)]);
passo(CN, 'it1-mat-numeri-100', '1:hundreds-chart', 'Ecco un pezzetto della tavola del cento. Scrivi il numero che va nella casella gialla.', [tavola([23, 24, 25, '', null, '', '', '', ''], 34), tavola(['', null, '', 56, 57, 58, '', '', ''], 47), tavola([41, 42, 43, '', '', '', null, '', ''], 61)], [tavola([72, 73, 74, '', null, '', '', '', ''], 83), tavola(['', null, '', 47, 48, 49, '', '', ''], 38), tavola([34, 35, 36, '', '', '', null, '', ''], 54)]);
passo(CN, 'it1-mat-numeri-100', '1:skip-counting', 'Conta a salti. Scrivi il numero che viene dopo.', [salto(34, 2), salto(35, 5), salto(56, 2)], [salto(42, 2), salto(55, 5), salto(74, 2)]);
const mag = (r, ...o) => num('Qual è il numero maggiore?', r, ...o), min = (r, ...o) => num('Qual è il numero minore?', r, ...o);
passo(CN, 'it1-mat-numeri-100', '1:compare-order-two-digit#qual-e-il-numero-maggiore', 'Confronta i tre numeri. Cerchia quello giusto.', [mag(1, 71, 17, 70), min(0, 39, 93, 90), mag(2, 85, 58, 55)], [mag(0, 72, 27, 70), min(2, 48, 84, 80), mag(1, 96, 69, 66)]);
passo(CN, 'it2-mat-ripartiamo', '2:number-line-not-from-zero', 'Questa linea dei numeri non parte da zero. Scrivi il numero che la freccia indica.', [lin(40, 50, 43), lin(60, 70, 68), lin(80, 90, 84)], [lin(50, 60, 57), lin(70, 80, 72), lin(30, 40, 36)]);
passo(CN, 'it2-mat-oltre-100', '2:compare-order-3-digit', 'Confronta i due numeri. Cerchia il segno giusto.', [segno(327, 372), segno(510, 501), segno(688, 868)], [segno(429, 492), segno(740, 704), segno(599, 959)]);
const piu = (n, k) => E(`Quanto fa ${k} in più?`, `${n} →`, n + k), meno = (n, k) => E(`Quanto fa ${k} in meno?`, `${n} →`, n - k);
passo(CN, 'it2-mat-oltre-100', '2:hundred-more-less', '100 in più o 100 in meno? Scrivi il numero.', [piu(238, 100), meno(560, 100), piu(305, 100)], [piu(427, 100), meno(680, 100), piu(609, 100)]);
const dopo = (n) => dim(`Quale numero viene subito dopo ${it4(n)}?`, n + 1), prima = (n) => dim(`Quale numero viene subito prima di ${it4(n)}?`, n - 1), tra = (a, b, r, ...o) => num(`Quale numero è compreso tra ${it4(a)} e ${it4(b)}?`, r, ...o.map(it4));
const col = (it) => { it.col = 1; return it; };
passo(CN, 'it3-mat-migliaia', '3:compare-order-to-10000', 'Leggi bene ogni domanda. Scrivi o cerchia il numero.', [dopo(3499), prima(6000), col(tra(2300, 2400, 1, 2350, 2530, 2250))], [dopo(4799), prima(8000), col(tra(5600, 5700, 2, 5680, 5860, 5560))]);

/* ================================================= addizioni e sottrazioni */
const AS = 'addition-subtraction-facts', MODO = 'Calcola come preferisci. Scrivi il risultato.', COL = 'Calcola in colonna. Scrivi il risultato.';
passo(AS, 'it1-mat-amici-del-10', '1:make-10', 'Scrivi il numero che manca per arrivare a 10.', Q([['2 + _ = 10', 8], ['6 + _ = 10', 4], ['7 + _ = 10', 3]]), Q([['1 + _ = 10', 9], ['4 + _ = 10', 6], ['8 + _ = 10', 2]]));
passo(AS, 'it1-mat-piu-meno-10', '1:fluency-within-20', 'Calcola a mente. Puoi usare le dita.', Q([['2 + 5 = _', 7], ['10 − 3 = _', 7], ['8 − 6 = _', 2]]), Q([['2 + 7 = _', 9], ['10 − 6 = _', 4], ['7 − 5 = _', 2]]));
passo(AS, 'it1-mat-addizioni-20', '1:fluency-within-20#prima-arrivo-a-10-poi-vado', MODO, Q([['9 + 8 = _', 17], ['7 + 6 = _', 13], ['4 + 8 = _', 12]]), Q([['9 + 5 = _', 14], ['8 + 7 = _', 15], ['6 + 5 = _', 11]]));
passo(AS, 'it1-mat-sottrazioni-20', '1:fluency-within-20#tolgo-passando-dal-10', MODO, Q([['12 − 4 = _', 8], ['14 − 9 = _', 5], ['16 − 8 = _', 8]]), Q([['11 − 4 = _', 7], ['13 − 8 = _', 5], ['18 − 9 = _', 9]]));
passo(AS, 'it1-mat-calcolo-100', '1:mental-math-to-100', 'Aggiungi o togli le decine. Scrivi il risultato.', Q([['34 + 20 = _', 54], ['76 − 30 = _', 46], ['45 + 40 = _', 85]]), Q([['52 + 30 = _', 82], ['87 − 40 = _', 47], ['26 + 50 = _', 76]]));
passo(AS, 'it2-mat-calcolo-mentale', '1:mental-math-to-100#passo-la-decina-38-5', MODO, Q([['47 + 6 = _', 53], ['58 + 7 = _', 65], ['36 + 8 = _', 44]]), Q([['38 + 6 = _', 44], ['69 + 4 = _', 73], ['27 + 8 = _', 35]]));
passo(AS, 'it2-mat-colonna', '3:column-regrouping#addizioni-in-colonna-con-il-riporto', COL, [op(38, 27, '+'), op(46, 36, '+'), op(59, 24, '+')], [op(47, 28, '+'), op(35, 56, '+'), op(69, 13, '+')]);
passo(AS, 'it2-mat-colonna', '3:column-regrouping#sottrazioni-in-colonna-prestito-entro-il-100', COL, [op(62, 35, '−'), op(81, 47, '−'), op(74, 28, '−')], [op(53, 26, '−'), op(92, 64, '−'), op(85, 39, '−')]);
passo(AS, 'it3-mat-colonna-1000', '3:column-regrouping#addizioni-in-colonna-fino-a-1-000', COL, [op(256, 327, '+'), op(372, 456, '+'), op(435, 149, '+')], [op(418, 253, '+'), op(294, 365, '+'), op(526, 138, '+')]);
passo(AS, 'it3-mat-colonna-1000', '3:column-regrouping#sottrazioni-con-lo-zero-500-236', COL, [op(500, 236, '−'), op(704, 358, '−'), op(800, 427, '−')], [op(600, 354, '−'), op(905, 467, '−'), op(700, 218, '−')]);

/* ================================================= decine, unità, centinaia, migliaia */
const DU = 'place-value', GUARDA = 'Guarda i blocchi e scrivi il numero.';
const dieci = (n) => E('Quale numero manca?', `${n} = 10 +`, n - 10);
passo(DU, 'it1-mat-decina-20', '1:tens-and-ones', 'Una decina e quante unità? Scrivi il numero.', [base(1, 3), dieci(18), base(1, 6)], [base(1, 5), dieci(17), base(1, 2)]);
passo(DU, 'it1-mat-numeri-100', '1:tens-and-ones#decine-e-unita', GUARDA, [base(5, 2), base(3, 6), base(6, 7)], [base(4, 7), base(2, 5), base(6, 3)]);
passo(DU, 'it1-mat-numeri-100', '1:one-ten-more-less', '1 in più o 10 in più? Scrivi il numero.', [piu(57, 10), piu(39, 1), piu(24, 10)], [piu(48, 10), piu(69, 1), piu(33, 10)]);
const fascio = (t, e) => dim(`Che numero è: ${t} decine e ${e} unità?`, 10 * t + e);
passo(DU, 'it2-mat-ripartiamo', '2:bundle-ten-ones', 'Con dieci unità formi una decina. Scrivi il numero.', [fascio(4, 11), fascio(2, 16), fascio(6, 15)], [fascio(3, 14), fascio(5, 17), fascio(7, 11)]);
passo(DU, 'it2-mat-oltre-100', '2:read-build-3-digit', GUARDA, [b3(2, 4, 3), b3(3, 0, 7), b3(1, 6, 0)], [b3(3, 2, 4), b3(5, 0, 2), b3(2, 3, 0)]);
const vale = (d, n, r) => { const i = String(n).indexOf(d), v = d * 10 ** (2 - i), all = [d, 10 * d, 100 * d]; return num(`Quanto vale il ${d} in ${n}?`, r, v, ...all.filter((x) => x !== v)); };
passo(DU, 'it2-mat-oltre-100', '2:expanded-form-digit-value', 'Quanto vale la cifra? Cerchia il valore giusto.', [vale(5, 357, 1), vale(9, 928, 0), vale(2, 602, 2)], [vale(3, 138, 0), vale(4, 475, 2), vale(6, 506, 1)]);
passo(DU, 'it3-mat-numeri-1000', '3:thousand-bundled', 'Ricorda: 10 unità fanno una decina, 10 decine fanno un centinaio. Scrivi il numero.', [dim('Quale numero formano 30 decine?', 300), dim('Quante decine formano 600?', 60), dim('Quante centinaia formano 700?', 7)], [dim('Quale numero formano 50 decine?', 500), dim('Quante decine formano 800?', 80), dim('Quante centinaia formano 900?', 9)]);
const arr = (n) => dim(`Arrotonda ${n}. Quale centinaio è?`, Math.round(n / 100) * 100);
passo(DU, 'it3-mat-numeri-1000', '3:rounding', 'Arrotonda al centinaio più vicino. Scrivi il numero.', [arr(460), arr(730), arr(290)], [arr(880), arr(640), arr(170)]);
const quattro = (d, n, r) => { const i = String(n).indexOf(d), v = d * 10 ** (3 - i), all = [10 * d, 100 * d, 1000 * d]; return col(num(`Quanto vale il ${d} in ${it4(n)}?`, r, it4(v), ...all.filter((x) => x !== v).map(it4))); };
passo(DU, 'it3-mat-migliaia', '3:thousand-bundled#migliaia-centinaia-decine-unita', 'Quanto vale la cifra? Cerchia il valore giusto.', [quattro(4, 4215, 2), quattro(3, 6380, 0), quattro(7, 2071, 1)], [quattro(6, 6129, 0), quattro(8, 3845, 2), quattro(9, 5094, 1)]);

/* ================================================= tabelline */
const TB = 'multiplication-facts', MENTE = 'Calcola a mente. Scrivi il risultato.';
/** «7 volte 8»: the facts of the unit checks stand there as 7 × 8; a placement check asks them in the words of the classroom */
const V = (l) => l.map(([n, k]) => E(`Quanto fa ${n} volte ${k}?`, '', n * k));
const gg = (n, k, r) => { const it = at(r, W(`Quale moltiplicazione è uguale a ${Array(n).fill(k).join(' + ')}?`, {}, `${n} × ${k}`, `${k} × ${k}`, `${n} + ${k}`)); it.col = 1; return it; };
passo(TB, 'it2-mat-moltiplicazione', '2:equal-groups-times#dall-addizione-alla-moltiplicazione-il-segno', 'Dall’addizione alla moltiplicazione: cerchia quella giusta.', [gg(4, 3, 1), gg(2, 6, 0), gg(5, 4, 2)], [gg(3, 5, 2), gg(2, 7, 1), gg(5, 3, 0)]);
passo(TB, 'it2-mat-tabelline', '3:times-tables#la-tabellina-del-2', MENTE, V([[6, 2], [9, 2], [5, 2]]), V([[7, 2], [8, 2], [4, 2]]));
passo(TB, 'it2-mat-tabelline', '3:times-tables#la-tabellina-del-10-e-quella', MENTE, V([[7, 5], [8, 10], [5, 5]]), V([[6, 5], [7, 10], [9, 5]]));
passo(TB, 'it2-mat-tabelline', '3:times-tables#la-tabellina-del-3', MENTE, V([[6, 3], [9, 3], [4, 3]]), V([[7, 3], [8, 3], [5, 3]]));
passo(TB, 'it2-mat-tabelline', '3:times-tables#la-tabellina-del-4', MENTE, V([[7, 4], [4, 4], [9, 4]]), V([[6, 4], [3, 4], [8, 4]]));
passo(TB, 'it3-mat-tabelline', '3:times-tables#la-tabellina-del-6-e-quella', MENTE, V([[6, 6], [8, 6], [4, 7]]), V([[7, 6], [9, 6], [5, 7]]));
passo(TB, 'it3-mat-tabelline', '3:times-tables#la-tabellina-dell-8', MENTE, V([[7, 8], [4, 8], [9, 8]]), V([[6, 8], [3, 8], [8, 8]]));
passo(TB, 'it3-mat-tabelline', '3:times-tables#la-tabellina-del-9', MENTE, V([[6, 9], [9, 9], [4, 9]]), V([[7, 9], [8, 9], [5, 9]]));
passo(TB, 'it3-mat-divisione', '3:mult-div-relationship', 'Scrivi il numero che manca.', Q([['_ × 6 = 30', 5], ['7 × _ = 42', 6], ['_ × 9 = 27', 3]]), Q([['_ × 6 = 24', 4], ['8 × _ = 56', 7], ['_ × 7 = 21', 3]]));

module.exports = { P };

/**
 * _it-mat-3-misure.js (batch it-mat-3, classe terza): G3-638 millimetres · G3-176 m dm cm mm · G3-639 kilometres · G3-475 the time line · G3-850 the bus timetable ·
 * G3-196 temperatures below zero. Segments are drawn at real size (print at 100 %).
 */
'use strict';
const P3 = require('./_it-mat-3-parti.js'), X = require('./_it-mat-3-disegni.js');
const { K, INK, V, th, mid, voce, griglia, conti, fra, nome, segna, opera, prob, vf, siNo, scelta, giro, tavola, letta, confronta, ordine } = P3;
const { T, W, part, cols, col, row, text, read, box, eq, choice, lines, note, ri, pick, mix, many, until, nf, lab, card, svg, tx, fact, draw } = K;
const { CM, line: L } = X, f1 = (x) => Math.round(x * 10) / 10, STAMPA = 'Si stampa al 100 %, senza «adatta alla pagina»: solo così le misure sono giuste.';
const PAGES = {};
/** items «thing ___» with the units to circle */
const unita = (L0, U, o = {}) => griglia(L0, ([w, u, n]) => (note(`${n ? n + ' ' : ''}${u}`), `<div style="flex:1 1 auto">${text(w, { fs: 17, ...(o.tw ? { w: o.tw } : {}) })}</div>` + (n ? text(n, { fs: 19 }) : '') + choice(U, u, { nokey: 1, nw: 1, gap: 6, minW: 38, fs: 17, fact: { t: 'unita', w } })), o.n || 1, { h: o.h || 52, st: o.st || 'padding:6px 12px' });
/** compare signs with units in them */
const segni = (L0, n = 3) => cols(L0.map(([a, s, b], i) => voce(i, () => confronta(a, b, s, { fs: 19 }), { h: 56, st: 'padding:6px 8px;gap:4px' })), n);

/* ------------------------------------------------------------------ G3-638 */
PAGES['G3-638'] = {
  mode: 'millimetri', title: 'I millimetri: misuro e disegno con precisione',
  how: { 1: 'Sul righello i trattini piccoli sono i millimetri: 10 in ogni centimetro. Il bambino parte da 0 e conta prima i centimetri, poi i millimetri.', 2: 'Il bambino segna un punto a 0 e uno alla misura giusta, poi unisce con il righello.', 3: 'Per confrontare le misure conviene scriverle tutte in millimetri.' },
  need: `Righello e matita appuntita. ${STAMPA}`, know: '1 cm = 10 mm.',
  talk: { 1: 'Che cosa in classe è spesso circa un millimetro?', 2: 'Quando serve essere così precisi?', 3: 'Come fate a trasformare i centimetri in millimetri?' },
  fn(lv) {
    if (lv === 1) {
      const [A, S, H] = th([[[3, 8, 50], [45, 62, 28], [6, 4]], [[4, 9, 70], [53, 36, 84], [2, 5]], [[2, 7, 60], [34, 75, 48], [9, 3]], [[5, 9, 30], [66, 27, 74], [8, 2]], [[6, 4, 80], [57, 38, 72], [7, 9]]]);
      return { html: [
        part('Quanti millimetri? Quanti centimetri?', () => conti([`${A[0]} cm = [${A[0] * 10}] mm`, `${A[1]} cm = [${A[1] * 10}] mm`, `${A[2]} mm = [${A[2] / 10}] cm`, `${H[0]} cm e mezzo = [${H[0] * 10 + 5}] mm`], 2, { h: 56, fs: 20 })),
        part('Misura i segmenti. Scrivi i centimetri e i millimetri, poi tutto in millimetri.', () => S.map((mm, i) => voce(i, () => { note(`${Math.floor(mm / 10)} cm ${mm % 10} mm = ${mm} mm`); return `<div style="width:372px">${X.segmento(mm, 'ACE'[i], 'BDF'[i])}</div>` + row([box(String(Math.floor(mm / 10)), { w: 40, fact: { t: 'cmint', mm } }), text('cm', { fs: 17 }), box(String(mm % 10), { w: 40, fact: { t: 'mmint', mm } }), text('mm\u00a0=', { fs: 17 }), box(String(mm), { w: 52, fact: { t: 'mm', mm } }), text('mm', { fs: 17 })], 5); }, { h: 76, st: 'padding:6px 9px;gap:4px' }))),
        part(`Disegna un segmento di ${H[1]} cm e mezzo.`, () => { note(`un segmento di ${H[1] * 10 + 5} mm`); return card(`<div data-im-write="1" data-im-draw="1"${fact({ t: 'disegnamm', mm: H[1] * 10 + 5, s: 'mezzo' })} style="flex:1 1 auto;height:44px"></div>`, { h: 64 }); })] };
    }
    if (lv === 2) {
      const D3 = th([[38, 75, [5, 4]], [46, 83, [6, 7]], [29, 91, [7, 3]], [57, 34, [8, 6]], [64, 42, [9, 8]]]), IT = [['spessore di una moneta', 'mm', '2'], ['lunghezza di una penna', 'cm', '14'], ['lunghezza di una formica', 'mm', '5'], ['altezza di una tazza', 'cm', '9'], ['spessore di un quaderno', 'mm', '6'], ['lunghezza di un cucchiaio', 'cm', '18'], ['larghezza di un’unghia', 'mm', '9'], ['larghezza di un libro', 'cm', '20']], U4 = th([[0, 1, 2, 3], [5, 4, 7, 6], [5, 4, 0, 1], [6, 7, 3, 2], [3, 0, 6, 5]]).map((i) => IT[i]);
      return { html: [
        part('Disegna i segmenti con il righello.', () => D3.map((x, i) => voce(i, () => { const mm = Array.isArray(x) ? x[0] * 10 + x[1] : x, t = Array.isArray(x) ? `${x[0]} cm ${x[1]} mm` : `${x} mm`; note(`un segmento di ${mm} mm`); return text(t, { w: 104, fs: 19 }) + `<div data-im-write="1" data-im-draw="1"${fact({ t: 'disegnamm', mm, s: t })} style="flex:1 1 auto;height:44px"></div>`; }, { h: 68 }))),
        part('Millimetri o centimetri? Cerchia.', () => unita(U4, ['mm', 'cm'], { n: 2, tw: 116, h: 62, st: 'padding:6px 8px;gap:6px' })),
        part('Trova in classe due cose: una da misurare in millimetri, una in centimetri. Misura.', () => (note('per esempio: gomma, spessore 8 mm; astuccio, lunghezza 21 cm'), [row([text('in millimetri:', { w: 130 }), segna(500)], 8), row([text('in centimetri:', { w: 130 }), segna(500)], 8)]))] };
    }
    const [A, O, C] = th([[[83, 107], ['6 cm', '54 mm', '5 cm 9 mm', '61 mm'], [90, 24]], [[74, 112], ['8 cm', '78 mm', '8 cm 3 mm', '73 mm'], [80, 26]], [[96, 115], ['4 cm', '43 mm', '3 cm 8 mm', '49 mm'], [100, 37]], [[68, 121], ['7 cm', '67 mm', '7 cm 5 mm', '57 mm'], [110, 45]], [[59, 103], ['9 cm', '94 mm', '8 cm 6 mm', '88 mm'], [70, 18]]]), mm = (s) => { const m = /^(?:(\d+) cm)? ?(?:(\d+) mm)?$/.exec(s); return +(m[1] || 0) * 10 + +(m[2] || 0); };
    return { html: [
      part('Scrivi in centimetri e millimetri.', () => conti(A.map((x) => `${x} mm = [${Math.floor(x / 10)}] cm [${x % 10}] mm`), 2, { h: 60, fs: 19 })),
      part('Metti in ordine dal più corto al più lungo.', () => card(ordine(O, O.slice().sort((a, b) => mm(a) - mm(b)), { bw: 124 }), { h: 124 })),
      part(`Questo segmento è lungo ${C[0] / 10} cm. Togli ${C[1]} mm. Quanto resta?`, () => card(row([X.segmento(C[0], 'A', 'B'), (note(`${C[0]} mm − ${C[1]} mm = ${C[0] - C[1]} mm`), row([box(String(C[0] - C[1]), { w: 56, fact: { t: 'giusto', s: `${C[0]} − ${C[1]}` } }), text('mm')], 6))], 12, 'width:100%;justify-content:space-between'), { h: 84 })),
      part(`Disegna un segmento lungo il doppio di ${C[1]} mm. Quanti millimetri misura?`, () => { note(`2 × ${C[1]} = ${2 * C[1]} mm`); return card(row([`<div data-im-write="1" data-im-draw="1"${fact({ t: 'disegnamm', mm: 2 * C[1], s: 'doppio' })} style="flex:1 1 auto;height:44px"></div>`, box(String(2 * C[1]), { w: 56, fact: { t: 'giusto', s: `2 × ${C[1]}` } }), text('mm')], 8, 'width:100%'), { h: 72 }); })] };
  },
};

/* ------------------------------------------------------------------ G3-176 */
const LUN = [['larghezza di un libro', 'cm'], ['lunghezza di una formica', 'mm'], ['lunghezza di un treno', 'm'], ['spessore di un’unghia', 'mm'], ['altezza di una sedia', 'cm'], ['altezza di un palazzo', 'm'], ['spessore di una moneta', 'mm'], ['lunghezza di un cucchiaio', 'cm'], ['lunghezza di una piscina', 'm']];
PAGES['G3-176'] = {
  mode: 'equivalenze', title: 'Equivalenze di lunghezza: m, dm, cm, mm',
  how: { 1: 'Da una misura alla sua vicina più piccola si moltiplica per 10: da m a dm, da dm a cm, da cm a mm.', 2: 'Nella tabella ogni cifra ha il suo posto. L’ultima cifra del numero sta nella colonna dell’unità scritta.', 3: 'Prima di confrontare o sommare, le misure devono avere la stessa unità.' },
  know: '1 m = 10 dm = 100 cm = 1.000 mm.', need: { 1: 'Un metro da sarta o un metro pieghevole da guardare insieme.' },
  talk: { 1: 'Quale parte del corpo è lunga circa un decimetro?', 2: 'Perché non possiamo confrontare subito i metri con i decimetri?', 3: 'Come avete controllato il risultato?' },
  fn(lv) {
    if (lv === 1) {
      const [U, C] = th([[[0, 1, 2, 3], ['50 dm = [5] m', '9 cm = [90] mm', '8 dm = [80] cm', '600 cm = [6] m']], [[5, 4, 6, 7], ['70 dm = [7] m', '4 cm = [40] mm', '3 dm = [30] cm', '200 cm = [2] m']], [[6, 8, 7, 0], ['30 dm = [3] m', '6 cm = [60] mm', '9 dm = [90] cm', '800 cm = [8] m']], [[4, 3, 5, 1], ['90 dm = [9] m', '7 cm = [70] mm', '2 dm = [20] cm', '500 cm = [5] m']], [[2, 0, 1, 8], ['40 dm = [4] m', '3 cm = [30] mm', '6 dm = [60] cm', '700 cm = [7] m']]]);
      return { html: [
        part('Quale unità va bene? Cerchia.', () => unita(U.map((i) => LUN[i]), ['mm', 'cm', 'm'], { h: 50 })),
        part('Completa.', () => card(eq('1 m = [10] dm = [100] cm = [1.000] mm', { fs: 21 }), { h: 58, st: 'justify-content:center' })),
        part('Trasforma le misure.', () => conti(C, 2, { h: 56, fs: 20 }))] };
    }
    if (lv === 2) {
      const [TB, F, S, P] = th([[[43, 'cm', 'dm', 'cm'], ['3 m 55 cm = [355] cm', '116 mm = [11] cm [6] mm'], [['4 cm', '<', '46 mm'], ['6 m', '<', '68 dm'], ['6 dm', '=', '60 cm'], ['5 dm', '>', '45 cm'], ['2 m', '=', '200 cm'], ['30 mm', '<', '4 cm']], ['4 scatole larghe 33 cm stanno una accanto all’altra. Quanto è lunga la fila?', 4, 33]], [[72, 'cm', 'dm', 'cm'], ['2 m 48 cm = [248] cm', '135 mm = [13] cm [5] mm'], [['7 cm', '>', '65 mm'], ['3 m', '=', '30 dm'], ['4 dm', '<', '45 cm'], ['9 dm', '=', '90 cm'], ['5 m', '>', '480 cm'], ['70 mm', '<', '8 cm']], ['3 tavoli larghi 65 cm stanno uno accanto all’altro. Quanto è lunga la fila?', 3, 65]], [[86, 'cm', 'dm', 'cm'], ['4 m 27 cm = [427] cm', '109 mm = [10] cm [9] mm'], [['8 cm', '=', '80 mm'], ['5 m', '<', '52 dm'], ['9 dm', '>', '85 cm'], ['3 dm', '<', '33 cm'], ['6 m', '=', '600 cm'], ['50 mm', '>', '4 cm']], ['5 quadri larghi 24 cm stanno uno accanto all’altro. Quanto è lunga la fila?', 5, 24]], [[59, 'cm', 'dm', 'cm'], ['1 m 64 cm = [164] cm', '127 mm = [12] cm [7] mm'], [['3 cm', '<', '33 mm'], ['8 m', '>', '78 dm'], ['2 dm', '=', '20 cm'], ['7 dm', '<', '75 cm'], ['4 m', '>', '390 cm'], ['60 mm', '=', '6 cm']], ['6 vasi larghi 18 cm stanno uno accanto all’altro. Quanto è lunga la fila?', 6, 18]], [[38, 'cm', 'dm', 'cm'], ['5 m 19 cm = [519] cm', '143 mm = [14] cm [3] mm'], [['9 cm', '>', '88 mm'], ['7 m', '=', '70 dm'], ['5 dm', '<', '54 cm'], ['8 dm', '>', '78 cm'], ['1 m', '=', '100 cm'], ['20 mm', '<', '3 cm']], ['7 mattonelle larghe 15 cm stanno una accanto all’altra. Quanto è lunga la fila?', 7, 15]]]);
      const [c3, c4] = [F[0], F[1]].map((s) => s), t3 = +/\[(\d+)\]/.exec(c3)[1], t4 = +/^(\d+)/.exec(c4)[1];
      return { html: [
        part('Scrivi le misure nella tabella. Poi completa.', () => { note(`${TB[0]} cm: dm ${Math.floor(TB[0] / 10)}, cm ${TB[0] % 10}, cioè ${Math.floor(TB[0] / 10)} dm ${TB[0] % 10} cm; ${c3.split(' = ')[0]}: m ${Math.floor(t3 / 100)}, dm ${Math.floor(t3 / 10) % 10}, cm ${t3 % 10}, cioè ${t3} cm; ${t4} mm: dm 1, cm ${Math.floor(t4 / 10) % 10}, mm ${t4 % 10}, cioè ${Math.floor(t4 / 10)} cm ${t4 % 10} mm`); const R = [[`${TB[0]} cm`, '', `[${Math.floor(TB[0] / 10)}]`, `[${TB[0] % 10}]`, ''], [c3.split(' = ')[0], `[${Math.floor(t3 / 100)}]`, `[${Math.floor(t3 / 10) % 10}]`, `[${t3 % 10}]`, ''], [`${t4} mm`, '', '[1]', `[${Math.floor(t4 / 10) % 10}]`, `[${t4 % 10}]`]]; return card(row([tavola([['', 'm', 'dm', 'cm', 'mm'], ...R], { w: [108, 44, 44, 44, 44], h: 46, h0: 36, fs: 18, fact: { t: 'equitab' } }), col([eq(`${TB[0]} cm = [${Math.floor(TB[0] / 10)}] dm [${TB[0] % 10}] cm`, { nokey: 1, fs: 18 }), eq(c3, { nokey: 1, fs: 18 }), eq(c4, { nokey: 1, fs: 18 })], 18)], 14, 'width:100%;justify-content:space-between'), { h: 196, st: 'padding:8px 10px' }); }),
        part('Confronta. Scrivi <, > oppure =.', () => segni(S)),
        part('Risolvi il problema.', () => prob(null, P[0], () => [opera(`${P[1]} × ${P[2]}`, P[1] * P[2], 'cm')], { gap: 11 }))] };
    }
    const [O, A, B, N, F] = th([[['120 mm', '26 cm', '2 dm', '9 cm'], '2 m 30 cm + 3 dm = [260] cm', '4 m − 5 dm = [35] dm', ['nastro', 6, 4, 'dm', 15], ['2 dm sono 20 mm.', 0, '200 mm']], [['150 mm', '8 cm', '3 dm', '18 cm'], '1 m 40 cm + 5 dm = [190] cm', '3 m − 4 dm = [26] dm', ['filo', 8, 4, 'dm', 20], ['5 cm sono 50 mm.', 1]], [['4 dm', '45 cm', '300 mm', '7 cm'], '3 m 10 cm + 6 dm = [370] cm', '5 m − 8 dm = [42] dm', ['listello', 9, 3, 'dm', 30], ['4 dm sono 40 mm.', 0, '400 mm']], [['90 mm', '1 dm', '12 cm', '6 cm'], '2 m 50 cm + 4 dm = [290] cm', '2 m − 3 dm = [17] dm', ['tubo', 8, 2, 'dm', 40], ['7 dm sono 70 cm.', 1]], [['5 dm', '55 cm', '490 mm', '5 cm'], '1 m 70 cm + 2 dm = [190] cm', '6 m − 7 dm = [53] dm', ['cordone', 7, 2, 'dm', 35], ['4 m sono 40 cm.', 0, '400 cm']]]), MM = { mm: 1, cm: 10, dm: 100, m: 1000 }, v = (s) => { const [n, u] = s.split(' '); return +n * MM[u]; };
    return { html: [
      part('Metti in ordine dalla misura più corta alla più lunga.', () => card(ordine(O, O.slice().sort((a, b) => v(a) - v(b)), { bw: 104 }), { h: 122 })),
      part('Calcola. Attenzione alle unità.', () => conti([A, B], 1, { h: 58, fs: 20 })),
      part('Risolvi il problema.', () => prob(null, `Un ${N[0]} di ${N[1]} dm si taglia in ${N[2]} parti uguali. Quanto è lunga una parte, in centimetri?`, () => [opera(`${N[1] * 10} : ${N[2]}`, N[4], 'cm', { key: `${N[1]} dm = ${N[1] * 10} cm, ${N[1] * 10} : ${N[2]} = ${N[4]} cm${N[1] % N[2] ? '' : ` (oppure ${N[1]} : ${N[2]} = ${N[1] / N[2]} dm, cioè ${N[4]} cm)`}` })], { gap: 11 })),
      part('Vero o falso? Cerchia. Se è falso, scrivi la frase giusta.', () => { note(F[1] ? 'V' : `F: ${F[0].replace(/\d+ [a-z]+\.$/, F[2])}`); return [row([text(F[0], { fs: 20 }), vf(F[1], { nokey: 1, fact: { t: 'frase', s: F[0] } })], 30, 'padding-left:36px'), lines(1)]; })] };
  },
};

/* ------------------------------------------------------------------ G3-639 */
const LUOGHI = [['Borgo Pino', 'Ponte Alto', 'Valfiorita', 'Borgo Olmo'], ['Valfiorita', 'Borgo Olmo', 'Borgo Pino', 'Ponte Alto'], ['Ponte Alto', 'Borgo Pino', 'Borgo Olmo', 'Valfiorita'], ['Borgo Olmo', 'Valfiorita', 'Ponte Alto', 'Borgo Pino'], ['Borgo Pino', 'Borgo Olmo', 'Ponte Alto', 'Valfiorita']];
function percorso(N, D, txt) { const tot = D.reduce((a, b) => a + b, 0), x0 = 58, w = 660, u = (w - 116) / tot; let x = x0, b = ''; const y = (i) => (i % 2 ? 58 : 44); N.forEach((n, i) => { if (i < N.length - 1) { const x2 = x + D[i] * u; b += `<path d="M${f1(x)} ${y(i)} Q${f1((x + x2) / 2)} ${y(i) + (i % 2 ? 16 : -16)} ${f1(x2)} ${y(i + 1)}" fill="none" stroke="#B98A4E" stroke-width="7" stroke-linecap="round"/><path d="M${f1(x)} ${y(i)} Q${f1((x + x2) / 2)} ${y(i) + (i % 2 ? 16 : -16)} ${f1(x2)} ${y(i + 1)}" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="7 6"/>` + tx(f1((x + x2) / 2), i % 2 ? 98 : 16, txt[i], 16, { c: X.RED }); K.page().printed.push(txt[i]); } x += (D[i] || 0) * u; }); x = x0; N.forEach((n, i) => { b += `<circle cx="${f1(x)}" cy="${y(i)}" r="8" fill="${X.BLU}" stroke="${INK}" stroke-width="2"/>` + tx(f1(x), y(i) === 58 ? 34 : 74, n, 15); K.page().printed.push(n); x += (D[i] || 0) * u; }); return svg(w, 104, b, { fact: { t: 'percorso', N, D } }); }
PAGES['G3-639'] = {
  mode: 'chilometri', title: 'Chilometri e metri: equivalenze e percorsi',
  how: { 1: '1 km sono 1.000 m: la cifra delle migliaia dice quanti chilometri interi ci sono.', 2: '3.050 m sono 3 km e 50 m, non 3 km e 500 m: il bambino guarda il posto dello 0.', 3: 'Sul disegno il bambino segue la strada con il dito e somma un tratto alla volta, tutti in metri.' },
  know: 'A piedi, un bambino percorre 1 km in circa 15 minuti. I luoghi del giro in bicicletta sono inventati.',
  talk: { 1: 'Quale posto è a circa 1 km dalla scuola?', 2: 'Quando usiamo i chilometri e quando i metri?', 3: 'Come si fa a leggere le distanze su un cartello?' },
  fn(lv) {
    if (lv === 1) {
      const [C, S, Q] = th([[['3 km = [3.000] m', '7.000 m = [7] km', '5 km 750 m = [5.750] m', '2 km 400 m = [2.400] m'], [900, 1000, 1200], [['10 giri di pista da 100 m', 1], ['la lunghezza di un corridoio', 0], ['la lunghezza di un cortile', 0]]], [['4 km = [4.000] m', '8.000 m = [8] km', '2 km 350 m = [2.350] m', '6 km 100 m = [6.100] m'], [1300, 850, 1000], [['l’altezza di un campanile', 0], ['5 giri di pista da 200 m', 1], ['la lunghezza di un autobus', 0]]], [['6 km = [6.000] m', '2.000 m = [2] km', '3 km 480 m = [3.480] m', '7 km 900 m = [7.900] m'], [1000, 1050, 700], [['la lunghezza di una palestra', 0], ['la larghezza di una strada', 0], ['20 vasche da 50 m', 1]]], [['8 km = [8.000] m', '5.000 m = [5] km', '4 km 620 m = [4.620] m', '9 km 300 m = [9.300] m'], [600, 1400, 1000], [['2 giri di parco da 500 m', 1], ['l’altezza di un palazzo', 0], ['la lunghezza di un treno', 0]]], [['9 km = [9.000] m', '4.000 m = [4] km', '6 km 270 m = [6.270] m', '3 km 800 m = [3.800] m'], [1000, 950, 1100], [['la lunghezza di un’aula', 0], ['10 giri di campo da 100 m', 1], ['l’altezza di un albero', 0]]]]);
      return { html: [
        part('Trasforma in metri o in chilometri.', () => conti(C, 2, { h: 62, fs: 20 })),
        part('Confronta con 1 km. Scrivi <, > oppure =.', () => segni(S.map((x) => [`${nf(x)} m`, x < 1000 ? '<' : x > 1000 ? '>' : '=', '1 km']))),
        part('Quanti metri mancano per arrivare a 1 km?', () => { const Z = th([[300, 650], [400, 750], [200, 850], [100, 550], [600, 450]]); return conti(Z.map((z) => `${z} m + [${1000 - z}] m = 1 km`), 2, { h: 58, fs: 19 }); }),
        part('Che cosa è lungo 1 km? Cerchia.', () => choice(Q.map((q) => q[0]), Q.find((q) => q[1])[0], { stack: 1, fs: 18, fact: { t: 'unokm' } }))] };
    }
    if (lv === 2) {
      const [A, B, O, p] = th([[[5800, 3050, 1400], [2, 80], ['2 km', '1.950 m', '2 km 80 m', '2.008 m'], ['Giulia', 1000, 350, 'a scuola']], [[4600, 2070, 7300], [3, 60], ['3 km', '3 km 60 m', '2.970 m', '3.006 m'], ['Amir', 1000, 420, 'in piscina']], [[6200, 5040, 2900], [4, 90], ['4.009 m', '4 km', '4 km 90 m', '3.980 m'], ['Sofia', 1000, 280, 'in biblioteca']], [[8500, 1030, 4700], [5, 40], ['5 km 40 m', '4.960 m', '5.004 m', '5 km'], ['Leonardo', 1000, 640, 'al parco']], [[3100, 7060, 9400], [1, 70], ['1 km', '1.007 m', '990 m', '1 km 70 m'], ['Aisha', 1000, 530, 'in palestra']]]), val = (s) => { const m = /^(?:(\d+) km)? ?(?:([\d.]+) m)?$/.exec(s); return +(m[1] || 0) * 1000 + +(m[2] || '0').replace('.', ''); }; void B;
      return { html: [
        part('Scrivi in chilometri e metri.', () => A.map((x, i) => voce(i, () => eq(`${nf(x)} m = [${Math.floor(x / 1000)}] km [${x % 1000}] m`), { h: 58 }))),
        part('Metti in ordine dalla distanza più corta alla più lunga.', () => card(ordine(O, O.slice().sort((a, b) => val(a) - val(b)), { bw: 126 }), { h: 124 })),
        part('Risolvi il problema.', () => prob(null, `${p[0]} deve percorrere 1 km per arrivare ${p[3]}. Ha già fatto ${p[2]} m. Quanti metri mancano?`, () => [opera(`${nf(p[1])} − ${p[2]}`, p[1] - p[2], 'm')], { gap: 11 }))] };
    }
    const N = LUOGHI[V() - 1], D = th([[1900, 3300, 1200], [2400, 1700, 3200], [3100, 1400, 2300], [1600, 2500, 2700], [2800, 1500, 1900]]), S = [D[0] + D[1], D[0] + D[1] + D[2]], kT = (m) => `${Math.floor(m / 1000)} km${m % 1000 ? ' ' + m % 1000 + ' m' : ''}`;
    return { html: [
      part('Un giro in bicicletta. Guarda il percorso.', () => card(percorso(N, D, [`${nf(D[0])} m`, kT(D[1]), `${nf(D[2])} m`]), { h: 118, st: 'justify-content:center;padding:6px 4px' })),
      part('Quanti metri sono? Calcola.', () => [voce(0, () => { note(`${nf(D[0])} + ${nf(D[1])} = ${nf(S[0])} m`); return `<div style="flex:1 1 auto">${text(`da ${N[0]} a ${N[2]}`)}</div>` + row([box(nf(S[0]), { w: 84, fact: { t: 'giusto', s: `${nf(D[0])} + ${nf(D[1])}` } }), text('m')], 7); }, { h: 60 }), voce(1, () => { note(`${nf(S[1])} m = ${kT(S[1])}`); return `<div style="flex:1 1 auto">${text(`da ${N[0]} a ${N[3]}`)}</div>` + row([box(nf(S[1]), { w: 84, fact: { t: 'giusto', s: `${nf(D[0])} + ${nf(D[1])} + ${nf(D[2])}` } }), text('m ='), box(String(Math.floor(S[1] / 1000)), { w: 44, fact: { t: 'kmint', m: S[1] } }), text('km'), box(String(S[1] % 1000), { w: 60, fact: { t: 'mint', m: S[1] } }), text('m')], 7); }, { h: 60 })]),
      part(`Quanto è lungo il percorso da ${N[0]} a ${N[3]}, andata e ritorno?`, () => { const mm = S[1] % 1000; note(`2 × ${kT(S[1])} = ${kT(2 * S[1])}${2 * mm > 999 ? ` (${mm} m + ${mm} m = ${kT(2 * mm)})` : ''}`); return row([box(String(Math.floor(2 * S[1] / 1000)), { w: 54, fact: { t: 'kmint', m: 2 * S[1] } }), text('km'), box(String(2 * S[1] % 1000), { w: 64, fact: { t: 'mint', m: 2 * S[1] } }), text('m')], 8, 'padding-left:36px'); }),
      part(`Scrivi tu una domanda sul percorso. Poi rispondi.`, () => { const d = Math.abs(D[1] - D[0]); note(`per esempio: quanti metri in più ci sono tra ${N[1]} e ${N[2]} che tra ${N[0]} e ${N[1]}? ${nf(d)} m`.replace(/quanti metri in più ci sono/, D[1] > D[0] ? 'quanti metri in più ci sono' : 'quanti metri in meno ci sono')); return lines(3); })] };
  },
};

/* ------------------------------------------------------------------ G3-475: jumps on a time line; pts [[minute, shown text or null]], jumps [[from, to, key parts]] */
const ora = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`, dur = (m) => `${Math.floor(m / 60) ? Math.floor(m / 60) + ' h' : ''}${Math.floor(m / 60) && m % 60 ? ' ' : ''}${m % 60 ? m % 60 + ' min' : ''}`;
/** marks at every point; the places are the times to scale, but no two marks nearer than 62 px */
function linea(pts, o = {}) {
  const w = 640, x0 = 40, n = pts.length, tot = pts[n - 1][0] - pts[0][0], gap = o.gap || 84; let X0 = pts.map(([m]) => x0 + (m - pts[0][0]) / tot * (w - 2 * x0)); if (!o.scala) { const fre = w - 2 * x0 - (n - 1) * gap; let x = x0; X0 = pts.map(([m], i) => { if (i) x += gap + fre * (m - pts[i - 1][0]) / tot; return x; }); }
  let b = L(8, 56, w - 8, 56, 3) + `<path d="M${w - 15} 50 L${w - 7} 56 L${w - 15} 62" fill="none" stroke="${INK}" stroke-width="2.4"/>`; const tick = o.tick || [];
  if (o.scala) for (let m = pts[0][0]; m <= pts[n - 1][0]; m += o.scala) { const x = x0 + (m - pts[0][0]) / tot * (w - 2 * x0), big = m % 60 === 0; b += L(x, 56 - (big ? 9 : 5), x, 56 + (big ? 9 : 5), big ? 2.2 : 1.3); if (big && (o.ore || []).includes(m)) { b += tx(f1(x), 82, ora(m), 15); K.page().printed.push(ora(m)); } }
  pts.forEach(([, t], i) => { if (!o.scala) b += L(X0[i], 47, X0[i], 65, 2.4); if (o.punti) b += `<circle cx="${f1(X0[i])}" cy="56" r="6" fill="${X.RED}"/>` + tx(f1(X0[i]), 26, o.punti[i], 15, { c: X.RED }); if (t && !o.scala) { b += tx(f1(X0[i]), 86, t, 16); K.page().printed.push(t); } });
  if (!o.punti) pts.forEach((p, i) => { if (i) b += `<path d="M${f1(X0[i - 1] + 3)} 44 Q${f1((X0[i] + X0[i - 1]) / 2)} 12 ${f1(X0[i] - 3)} 44" fill="none" stroke="${X.BLU}" stroke-width="2.4"/><path d="M${f1(X0[i] - 10)} 41 L${f1(X0[i] - 3)} 45 L${f1(X0[i] - 3)} 36" fill="none" stroke="${X.BLU}" stroke-width="2.4"/>`; }); void tick;
  const s = svg(w, 94, b, { fact: { t: 'linea', P: pts.map((p) => p[0]), sh: pts.map((p) => p[1] || ''), scala: o.scala || 0 } });
  const up = o.punti ? '' : `<div style="position:relative;width:${w}px;height:36px">${(o.salti || []).map((k, i) => { const c = (X0[i] + X0[i + 1]) / 2; return `<span style="position:absolute;left:${f1(c - 42)}px;top:0;width:84px;display:flex;justify-content:center;align-items:center;gap:4px">${k === null ? '' : box(String(k[0]), { w: 42, h: 32, fact: { t: 'salto', a: pts[i][0], b: pts[i + 1][0], u: k[1] } }) + text(k[1], { fs: 15 })}</span>`; }).join('')}</div>`;
  return `<div style="width:${w}px;flex-shrink:0">${up}<div style="line-height:0;${o.punti ? '' : 'margin-top:-8px'}">${s}</div></div>`;
}
const durata = (a, b) => row([text('durata:'), box(String(Math.floor((b - a) / 60)), { w: 44, fact: { t: 'durore', a, b } }), text('h'), box(String((b - a) % 60), { w: 52, fact: { t: 'durmin', a, b } }), text('min')], 7);
PAGES['G3-475'] = {
  mode: 'linea-tempo', title: 'Il tempo trascorso sulla linea del tempo', replaces: true,
  how: { 1: 'Il bambino trova l’inizio e la fine, poi conta le ore intere e le mezze ore. Ogni trattino vale mezz’ora.', 2: 'Prima un salto piccolo fino all’ora intera, poi le ore intere, poi i minuti che restano.', 3: 'Se conosciamo la durata, possiamo saltare in avanti per trovare la fine, o indietro per trovare l’inizio.' },
  know: 'Un’ora ha 60 minuti: 45 minuti e 30 minuti fanno 1 ora e 15 minuti.',
  talk: { 1: 'Quale attività dura più di due ore?', 2: 'Perché ci fermiamo all’ora intera?', 3: 'Come si calcola a che ora uscire di casa?' },
  fn(lv) {
    if (lv === 1) {
      const A = th([[['La gita', 9, 12.5], ['Il film', 15.5, 17.5], ['La festa', 16, 19]], [['Il torneo', 10, 13.5], ['La visita al museo', 14.5, 16.5], ['La cena', 19, 21.5]], [['Il viaggio', 8.5, 11.5], ['Il laboratorio', 14, 15.5], ['La partita', 17, 19.5]], [['La lezione di nuoto', 9.5, 10.5], ['Il pranzo', 12, 13.5], ['La passeggiata', 15, 18.5]], [['Il mercato', 8, 12.5], ['Il corso di musica', 16.5, 18.5], ['Lo spettacolo', 20, 21.5]]]);
      return { html: [part('Ogni trattino vale mezz’ora. Quanto dura?', () => A.map(([n, a, b], i) => voce(i, () => { const s = a * 60, e = b * 60, h0 = Math.floor(a) - 1, h1 = Math.ceil(b) + 1; note(`dalle ${ora(s)} alle ${ora(e)}: ${Math.floor((e - s) / 60)} h ${(e - s) % 60} min`); const w = 626, x0 = 26, U = (w - 2 * x0) / ((h1 - h0) * 60), XX = (m) => x0 + (m - h0 * 60) * U; let g = L(6, 50, w - 6, 50, 3); for (let m = h0 * 60; m <= h1 * 60; m += 30) { const big = m % 60 === 0; g += L(XX(m), 50 - (big ? 9 : 5), XX(m), 50 + (big ? 9 : 5), big ? 2.4 : 1.4); if (big) { g += tx(f1(XX(m)), 77, ora(m), 15); K.page().printed.push(ora(m)); } } g += L(XX(s), 50, XX(e), 50, 6, X.BLU) + [[s, 'inizio'], [e, 'fine']].map(([m, t]) => `<circle cx="${f1(XX(m))}" cy="50" r="6.5" fill="${X.RED}" stroke="${INK}" stroke-width="1.6"/>` + tx(f1(XX(m)), 30, t, 15, { c: X.RED })).join(''); return `<div style="display:flex;flex-direction:column;gap:7px;width:100%">${row([text(n), `<div style="margin-left:auto">${durata(s, e)}</div>`], 8, 'width:100%')}<div style="line-height:0;margin-left:-26px">${svg(w, 84, g, { fact: { t: 'tratto', a: s, b: e, lo: h0 * 60, hi: h1 * 60 } })}</div></div>`; }, { h: 156, top: 1, st: 'padding:9px 12px' }))),
        part('Che cosa dura di più? Cerchia.', () => { const m = A.slice().sort((x, y) => (y[2] - y[1]) - (x[2] - x[1]))[0][0]; return choice(th([[0, 1, 2], [1, 0, 2], [0, 1, 2], [0, 1, 2], [1, 0, 2]]).map((i) => A[i][0]), m, { gap: 16, fact: { t: 'dipiu', A } }); })] };
    }
    if (lv === 2) {
      const A = th([[['Il treno parte alle 8:40 e arriva alle 11:15.', 520, 675], ['La gara comincia alle 14:50 e finisce alle 17:20.', 890, 1040]], [['Il pullman parte alle 7:35 e arriva alle 10:20.', 455, 620], ['La recita comincia alle 16:45 e finisce alle 18:10.', 1005, 1090]], [['Il concerto comincia alle 20:40 e finisce alle 22:15.', 1240, 1335], ['La nave parte alle 9:25 e arriva alle 13:10.', 565, 790]], [['Il treno parte alle 10:50 e arriva alle 14:25.', 650, 865], ['Il corso comincia alle 15:35 e finisce alle 17:05.', 935, 1025]], [['La visita comincia alle 10:20 e finisce alle 12:15.', 620, 735], ['L’aereo parte alle 6:55 e arriva alle 9:30.', 415, 570]]]);
      return { html: [part('Salta fino all’ora intera, poi conta le ore, poi i minuti. Quanto tempo passa?', () => A.map(([t, a, b], i) => voce(i, () => { const p = Math.ceil(a / 60) * 60, q = Math.floor(b / 60) * 60; note(`${p - a} min + ${(q - p) / 60} h + ${b - q} min = ${dur(b - a)}`); return `<div style="display:flex;flex-direction:column;gap:9px;width:100%">${text(t)}<div style="margin-left:-28px">${linea([[a, ora(a)], [p, ora(p)], [q, ora(q)], [b, ora(b)]], { salti: [[p - a, 'min'], [(q - p) / 60, 'h'], [b - q, 'min']] })}</div>${durata(a, b)}</div>`; }, { h: 230, top: 1, st: 'padding:9px 12px' }))),
        part('Quale dei due dura di più? Quanto di più?', () => { const d = A.map((x) => x[2] - x[1]), i = d[0] > d[1] ? 0 : 1; note(`${'ab'[i]}), ${dur(Math.abs(d[0] - d[1]))} in più`); return lines(1); })] };
    }
    const [A, B, C] = th([[['Il film comincia alle 16:20 e dura 1 h 50 min. A che ora finisce?', 980, 110], ['Il treno arriva alle 12:10. Il viaggio dura 2 h 30 min. A che ora parte?', 730, 150], ['Omar gioca dalle 15:40 alle 16:25. Emma gioca dalle 15:15 alle 16:10. Chi gioca più a lungo?', 'Omar', 'Emma', 45, 55]], [['La partita comincia alle 17:35 e dura 1 h 45 min. A che ora finisce?', 1055, 105], ['L’autobus arriva alle 9:15. Il viaggio dura 1 h 40 min. A che ora parte?', 555, 100], ['Chen legge dalle 17:15 alle 18:05. Ioana legge dalle 17:50 alle 18:25. Chi legge più a lungo?', 'Chen', 'Ioana', 50, 35]], [['Lo spettacolo comincia alle 20:45 e dura 1 h 35 min. A che ora finisce?', 1245, 95], ['La nave arriva alle 15:05. Il viaggio dura 3 h 20 min. A che ora parte?', 905, 200], ['Andrei nuota dalle 16:35 alle 17:15. Ginevra nuota dalle 16:50 alle 17:40. Chi nuota più a lungo?', 'Andrei', 'Ginevra', 40, 50]], [['Il laboratorio comincia alle 14:25 e dura 2 h 10 min. A che ora finisce?', 865, 130], ['Il treno arriva alle 10:20. Il viaggio dura 1 h 55 min. A che ora parte?', 620, 115], ['Lorenzo suona dalle 18:10 alle 19:15. Blessing suona dalle 17:45 alle 18:35. Chi suona più a lungo?', 'Lorenzo', 'Blessing', 65, 50]], [['La gita comincia alle 8:50 e dura 4 h 30 min. A che ora finisce?', 530, 270], ['L’aereo arriva alle 13:25. Il viaggio dura 2 h 35 min. A che ora parte?', 805, 155], ['Emma dipinge dalle 10:35 alle 11:20. Edoardo dipinge dalle 10:20 alle 11:25. Chi dipinge più a lungo?', 'Emma', 'Edoardo', 45, 65]]]);
    const vuota = () => { const g = L(8, 26, 602, 26, 3) + `<path d="M595 20 L603 26 L595 32" fill="none" stroke="${INK}" stroke-width="2.4"/>`; return svg(612, 52, g, { attr: ' data-im-write="1"' }); };
    return { html: [part('Disegna i salti sulla linea. Poi rispondi.', () => [[A, 1], [B, -1]].map(([[t, m, d], s], i) => voce(i, () => { note(`${ora(m)} ${s > 0 ? '+' : '−'} ${dur(d)} = ${ora(m + s * d)}`); return `<div style="display:flex;flex-direction:column;gap:8px;width:100%">${text(t, { w: 610 })}<div style="margin-left:-26px;line-height:0">${vuota()}</div>${row([text('alle'), box(ora(m + s * d), { w: 80, fact: { t: 'orafin', m, d, s } })], 8)}</div>`; }, { h: 164, top: 1, st: 'padding:9px 12px' }))),
      part('Leggi e calcola.', () => prob(null, C[0], () => { note([1, 2].map((i) => `${C[i]} ${C[i + 2]} min${C[i + 2] > 60 ? ` (${dur(C[i + 2])})` : ''}`).join(', ') + `: ${C[3] > C[4] ? C[1] : C[2]}`); return [row([text(C[1] + ':'), box(String(C[3]), { w: 52, fact: { t: 'durtot', n: 0, s: C[0] } }), text('min'), text(C[2] + ':'), box(String(C[4]), { w: 52, fact: { t: 'durtot', n: 1, s: C[0] } }), text('min'), choice([C[1], C[2]], C[3] > C[4] ? C[1] : C[2], { nokey: 1, nw: 1, fact: { t: 'chipiu', s: C[0] } })], 10)]; }, { gap: 11 })),
      part('Scrivi un problema con due orari. Poi risolvilo.', () => { note('risposta libera'); return lines(2); })] };
  },
};

/* ------------------------------------------------------------------ G3-850 */
const FERM = ['Piscina', 'Ospedale', 'Scuola', 'Biblioteca', 'Porto'];
PAGES['G3-850'] = {
  mode: 'orario-autobus', title: 'L’orario dell’autobus: leggo la tabella',
  how: { 1: 'Il bambino segue con un dito la riga della fermata e con l’altro la colonna dell’autobus: l’ora sta dove si incontrano.', 2: 'Per sapere quanto dura il viaggio si confrontano due ore della stessa colonna.', 3: 'Tutti gli autobus impiegano lo stesso tempo tra due fermate: basta calcolarlo una volta.' },
  know: 'Le fermate sono inventate. In un orario vero ci sono spesso segni diversi per i giorni feriali e per i festivi.',
  talk: { 1: 'Dove avete visto un orario così?', 2: 'Conviene arrivare alla fermata un po’ prima? Perché?', 3: 'Che cosa succede se perdiamo l’autobus?' },
  fn(lv) {
    const tab = (S, H, M, o = {}) => mid(tavola([['fermata', ...H.map((x) => `autobus ${x}`)], ...S.map((s, i) => [s, ...M.map((c, j) => (o.vuoti && o.vuoti.includes(`${i}:${j}`) ? `[${ora(c[i])}]` : ora(c[i])))])], { w: [170, 128, 128, 128], h: o.th || 34, fs: 18, fact: { t: 'orario', S, M, vuoti: o.vuoti || [] } })), q = (i, t, key, m, s, o = {}) => voce(i, () => { note(key + (o.k || '')); return `<div style="flex:1 1 auto">${text(t, { w: 470 })}</div>` + row([box(key, { w: o.w || 80, dato: o.calc ? 0 : 1, fact: { t: 'orariod', q: t } }), o.u ? text(o.u) : ''], 6); }, { h: o.h || 58 });
    const S = th([[0, 1, 2, 3, 4], [4, 2, 0, 3, 1], [1, 3, 4, 0, 2], [3, 0, 1, 4, 2], [2, 4, 3, 1, 0]]).map((i) => FERM[i]);
    if (lv === 1) {
      const [t0, gap, st] = th([[905, 35, [0, 4, 8, 19, 27]], [490, 30, [0, 6, 11, 17, 26]], [980, 40, [0, 5, 14, 18, 29]], [445, 25, [0, 3, 9, 16, 22]], [830, 45, [0, 7, 12, 21, 28]]]), M = [0, 1, 2].map((j) => st.map((x) => t0 + j * gap + x)), [a, b, c] = th([[[0, 1], [3, 2], [2, 0]], [[4, 0], [1, 1], [3, 2]], [[2, 2], [0, 0], [4, 1]], [[3, 1], [4, 2], [1, 1]], [[1, 0], [2, 1], [0, 2]]]);
      return { html: [
        part('Leggi l’orario.', () => tab(S, [1, 2, 3], M)),
        part('Rispondi alle domande.', () => [q(0, `A che ora passa l’autobus ${a[1] + 1} alla fermata ${S[a[0]]}?`, ora(M[a[1]][a[0]])), q(1, `A che ora passa l’autobus ${b[1] + 1} alla fermata ${S[b[0]]}?`, ora(M[b[1]][b[0]])), voce(2, () => { note(`autobus ${c[1] + 1}`); return `<div style="flex:1 1 auto">${text(`Quale autobus passa alla fermata ${S[c[0]]} alle ${ora(M[c[1]][c[0]])}?`, { w: 430 })}</div>` + choice(['1', '2', '3'], String(c[1] + 1), { nokey: 1, minW: 38, gap: 8, nw: 1, fact: { t: 'qualebus', f: S[c[0]], m: M[c[1]][c[0]] } }); }, { h: 58 }), voce(3, () => { note(`${S[4]}, ${ora(M[2][4])}`); return `<div style="flex:1 1 auto">${text('Qual è l’ultima fermata? A che ora arriva l’ultimo autobus?', { w: 330 })}</div>` + segna(130) + box(ora(M[2][4]), { w: 78, dato: 1 }); }, { h: 66 })])] };
    }
    if (lv === 2) {
      const [t0, gap, st, w1, k] = th([[790, 35, [0, 6, 13, 24], 20, 1], [480, 30, [0, 8, 15, 27], 12, 2], [915, 40, [0, 7, 16, 29], 25, 1], [1005, 25, [0, 5, 14, 23], 9, 2], [430, 45, [0, 9, 17, 28], 30, 1]]), F4 = S.slice(0, 4), M = [0, 1, 2].map((j) => st.map((x) => t0 + j * gap + x)), arr = M[k][0] - (gap - w1);
      return { html: [
        part('Leggi l’orario.', () => tab(F4, [1, 2, 3], M, { th: 38 })),
        part('Quanti minuti dura il viaggio?', () => cols([[0, 2], [1, 3], [0, 3], [1, 2]].map(([x, y], i) => voce(i, () => { note(`${st[y] - st[x]} minuti`); return `<div style="flex:1 1 auto">${text(`da ${F4[x]} a ${F4[y]}`, { fs: 17, w: 146 })}</div>` + row([box(String(st[y] - st[x]), { w: 52, fact: { t: 'viaggio', a: F4[x], b: F4[y] } }), text('min', { fs: 17 })], 5); }, { h: 72 })), 2)),
        part(`Arrivi alla fermata ${F4[0]} alle ${ora(arr)}.`, () => [q(0, 'A che ora passa il prossimo autobus?', ora(M[k][0]), 0, 0), q(1, 'Quanti minuti aspetti?', String(M[k][0] - arr), 0, 0, { w: 56, u: 'min', calc: 1 })])] };
    }
    const [t0, gap, st, dl] = th([[920, 25, [0, 11, 29], 6], [510, 30, [0, 9, 26], 8], [1025, 35, [0, 14, 31], 9], [690, 20, [0, 8, 22], 5], [860, 40, [0, 12, 33], 7]]), F3 = S.slice(1, 4), M = [0, 1, 2].map((j) => st.map((x) => t0 + j * gap + x)), k = th([1, 2, 1, 2, 1]), want = M[k][2] + dl;
    return { html: [
      part('Tutti gli autobus impiegano lo stesso tempo. Completa l’orario.', () => { note(`${F3[0]} – ${F3[1]} ${st[1]} minuti, ${F3[1]} – ${F3[2]} ${st[2] - st[1]} minuti; mancano: ${ora(M[1][2])} e ${ora(M[2][1])}`); return tab(F3, [1, 2, 3], M, { vuoti: ['2:1', '1:2'] }); }),
      part('Quanti minuti dura il viaggio?', () => cols([[0, 1], [1, 2]].map(([x, y], i) => voce(i, () => { note(`${st[y] - st[x]} minuti`); return `<div style="flex:1 1 auto">${text(`da ${F3[x]} a ${F3[y]}`, { fs: 17, w: 146 })}</div>` + row([box(String(st[y] - st[x]), { w: 52, fact: { t: 'viaggio', a: F3[x], b: F3[y] } }), text('min', { fs: 17 })], 5); }, { h: 72 })), 2)),
      part(`Vuoi arrivare alla fermata ${F3[2]} entro le ${ora(want)}.`, () => [q(0, `A che ora passa alla fermata ${F3[0]} l’ultimo autobus che va bene?`, ora(M[k][0]), 0, 0, { k: ` (arriva alle ${ora(M[k][2])})`, h: 62 }), q(1, `Quanti minuti prima delle ${ora(want)} arrivi?`, String(dl), 0, 0, { w: 56, u: 'min', calc: 1 })]),
      part('Che cosa succede se arrivi alla fermata un minuto dopo? Spiega.', () => (note(`perdo l’autobus e aspetto il prossimo, ${gap - 1} minuti dopo${k === 2 ? ' (se c’è)' : ''}`), lines(1)))] };
  },
};

/* ------------------------------------------------------------------ G3-196 */
const gradi = (t) => (t < 0 ? `−${-t}` : String(t));
PAGES['G3-196'] = {
  mode: 'sotto-zero', title: 'Le temperature sotto zero: leggo il termometro',
  how: { 1: 'Ogni trattino vale un grado. Sopra lo 0 si conta verso l’alto, sotto lo 0 si conta verso il basso.', 2: 'Sotto zero fa più freddo dove il numero dopo il segno meno è più grande: −11 °C è più freddo di −4 °C. Il termometro aiuta a vederlo.', 3: 'Quando la temperatura sale da sotto zero a sopra zero, il bambino conta prima fino a 0 e poi continua.' },
  know: '−5 °C si legge «meno cinque gradi» oppure «cinque gradi sotto zero». A 0 °C l’acqua diventa ghiaccio.',
  talk: { 1: 'In quale stagione il termometro scende sotto zero da voi?', 2: 'Quale numero sta più in basso sul termometro?', 3: 'Dove si leggono le previsioni del tempo?' },
  fn(lv) {
    if (lv === 1) {
      const [A, B] = th([[[-15, 10, -5, 15], [12, -8]], [[5, -10, 15, -4], [-12, 7]], [[-6, 15, -15, 8], [14, -3]], [[10, -9, 6, -16], [-7, 11]], [[-10, 12, 5, -14], [8, -11]]]);
      return { html: [
        part('Quanti gradi segna il termometro? Scrivi. Poi cerchia.', () => row(A.map((t, i) => card(`<div style="display:flex;flex-direction:column;align-items:center;gap:7px;width:100%"><div style="align-self:flex-start">${lab(i)}</div><div style="margin-top:-24px;line-height:0">${X.termometro(t, { h: 212 })}</div>${(note(`${gradi(t)} °C, ${t < 0 ? 'sotto' : 'sopra'} zero`), row([box(gradi(t), { w: 58, dato: 1, fact: { t: 'gradi', v: t } }), text('°C')], 5))}${choice(['sopra zero', 'sotto zero'], t < 0 ? 'sotto zero' : 'sopra zero', { nokey: 1, stack: 1, fs: 16, fact: { t: 'sopra', v: t } })}</div>`, { w: 160, h: 350, st: 'padding:7px 6px' })), 10)),
        part('Colora il termometro.', () => cols(B.map((t, i) => voce(i, () => { note(`il colore arriva a ${gradi(t)} °C`); return text(`${gradi(t)} °C`, { fs: 21, w: 74 }) + `<div style="line-height:0;margin-left:30px" data-im-write="1"${fact({ t: 'colora', v: t })}>${X.termometro(null, { h: 204 })}</div>`; }, { h: 222, st: 'padding:7px 12px' })), 2))] };
    }
    if (lv === 2) {
      const [A, O, Q] = th([[[[-11, -4], [-9, 11], [-14, -17], [0, -2]], [0, 2, -5, -15], [-3, 0]], [[[-6, -13], [7, -7], [-19, -12], [-1, 0]], [-8, 3, 0, -12], [-6, -2]], [[[-8, -15], [-10, 10], [-3, -5], [2, -1]], [-1, -10, 6, 0], [-7, -4], 1], [[[-12, -5], [-16, -18], [13, -13], [0, -6]], [4, -9, -4, 0], [-10, -5]], [[[-2, -7], [-20, -11], [-8, 8], [1, -3]], [-6, 5, -16, 0], [-9, -3]]]);
      const gi = V() % 2 === 0, gg = th([['Lunedì', 'martedì'], ['Mercoledì', 'giovedì'], ['Sabato', 'domenica'], ['Venerdì', 'sabato'], ['Giovedì', 'venerdì']]);
      return { html: [
        part('Quale temperatura è più fredda? Cerchia.', () => cols(A.map(([a, b], i) => voce(i, () => choice([`${gradi(a)} °C`, `${gradi(b)} °C`], `${gradi(Math.min(a, b))} °C`, { minW: 92, gap: 26, fs: 20, fact: { t: 'freddo' } }), { h: 66 })), 2)),
        part('Metti in ordine dalla temperatura più fredda alla più calda.', () => card(ordine(O.map((x) => `${gradi(x)} °C`), O.slice().sort((a, b) => a - b).map((x) => `${gradi(x)} °C`), { bw: 94 }), { h: 128 })),
        part(`${gg[0]} ci sono ${gradi(Q[gi ? 1 : 0])} °C, ${gg[1]} ${gradi(Q[gi ? 0 : 1])} °C. Quando è più freddo? Quanti gradi in meno?`, () => { note(`${gg[gi ? 1 : 0]}, ${Q[1] - Q[0]} gradi in meno`.replace(/^L/, 'l')); return row([choice([gg[0].toLowerCase(), gg[1]], gg[gi ? 1 : 0].toLowerCase(), { nokey: 1, fact: { t: 'nottegiorno', a: Q[0], b: Q[1] } }), box(String(Q[1] - Q[0]), { w: 52, fact: { t: 'diffgr', a: Q[0], b: Q[1] } }), text('gradi')], 14, 'padding-left:36px'); }),
        (() => { const [g, w] = th([[6, 'sei'], [8, 'otto'], [3, 'tre'], [7, 'sette'], [10, 'dieci']]); return part(`Come si legge −${g} °C? Scrivi in due modi.`, () => (note(`meno ${w} gradi, ${w} gradi sotto zero`), lines(2))); })()] };
    }
    const G = ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì'], [M, a, b] = th([[[2, -5, -11, -14, -6], [-4, 9], [6, 9]], [[-3, -8, 1, -12, -7], [-6, 10], [4, 9]], [[-9, -4, -13, 3, -1], [-2, 9], [5, 12]], [[-7, -16, -10, -2, 4], [-5, 12], [3, 10]], [[-12, 0, -6, -15, -4], [-3, 12], [7, 12]]]), mn = M.indexOf(Math.min(...M)), mx = M.indexOf(Math.max(...M)), [p, q] = th([[3, 4], [1, 2], [0, 1], [1, 2], [3, 4]]);
    return { html: [
      part('Le temperature del mattino a Borgo Olmo.', () => card(row(M.map((t, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px;width:122px">${text(G[i], { fs: 16 })}<div style="line-height:0;margin-left:-26px">${X.termometro(t, { h: 206 })}</div></div>`), 4, 'width:100%;justify-content:space-between'), { h: 246, st: 'padding:7px 6px' })),
      part('Leggi i termometri. Rispondi.', () => [...[['Quale mattina è la più fredda?', mn], ['Quale mattina è la meno fredda?', mx]].map(([t, k], i) => voce(i, () => { note(`${G[k]} (${gradi(M[k])} °C)`); return `<div style="flex:1 1 auto">${text(t)}</div>` + segna(120) + box(gradi(M[k]), { w: 58, dato: 1, fact: { t: 'gradi', v: M[k] } }) + text('°C'); }, { h: 54 })), voce(2, () => { note(`da ${gradi(M[p])} °C a ${gradi(M[q])} °C: ${M[q] - M[p]} gradi`); return `<div style="flex:1 1 auto">${text(`Di quanti gradi sale la temperatura da ${G[p]} a ${G[q]}?`)}</div>` + box(String(M[q] - M[p]), { w: 52, fact: { t: 'diffgr', a: M[p], b: M[q] } }) + text('gradi'); }, { h: 54 })]),
      part('Conta i gradi. Aiutati con un termometro.', () => cols([[a, 1], [b, -1]].map(([[s, d], z], i) => voce(i, () => { note(`${gradi(s)} °C, ${d} gradi in ${z > 0 ? 'più' : 'meno'}: ${gradi(s + z * d)} °C`); return text(`${gradi(s)} °C, poi ${d} gradi in ${z > 0 ? 'più' : 'meno'}:`, { fs: 17, w: 160 }) + box(gradi(s + z * d), { w: 56, fact: { t: 'cambiagr', s, d: z * d } }) + text('°C', { fs: 17 }); }, { h: 66, st: 'padding:7px 9px;gap:6px' })), 2))] };
  },
};
module.exports = { PAGES };
void read; void fra; void prob; void vf; void siNo; void scelta; void giro; void letta; void ri; void pick; void mix; void many; void until; void draw; void nome; void col; void W; void CM; void T;

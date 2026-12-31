/**
 * _it-mat-3-colonna.js (batch it-mat-3, classe terza): G3-291 the written addition step by step · G3-292 the check with the inverse operation · G3-989 the
 * multiplication in colonna · G3-637 dividing piece by piece · G3-254 the division in colonna (new type) · G3-297 names of the terms · G3-175 problems with bars.
 */
'use strict';
const P3 = require('./_it-mat-3-parti.js'), X = require('./_it-mat-3-disegni.js');
const { K, V, th, mid, voce, griglia, conti, fra, nome, segna, opera, prob, vf, scelta, giro, tavola, dice, letta, colonna, quadretti, divisione, passiDiv } = P3;
const { T, W, part, cols, col, row, text, read, box, eq, choice, lines, note, ri, pick, mix, many, until, nf, lab, card, draw } = K;
const PAGES = {};
const passo = (t, s) => row([nome(t, 86), s], 6, 'min-height:36px');
const riporti = (a, b) => [a % 10 + b % 10 > 9, Math.floor(a / 10) % 10 + Math.floor(b / 10) % 10 + (a % 10 + b % 10 > 9 ? 1 : 0) > 9];
const somma = (rip, hi = 899) => until(() => { const a = ri(118, 560), b = ri(112, 480), [u, d] = riporti(a, b); return a % 10 && b % 10 && a > b && u === !!rip[0] && d === !!rip[1] && a + b < hi ? [a, b] : null; });

PAGES['G3-291'] = {
  mode: 'somma-passi', title: 'Addizioni in colonna: spiego i passi e trovo l’errore',
  how: { 1: 'Il bambino dice i passi a voce mentre scrive: unità, riporto, decine, centinaia. I tondini tratteggiati sono il posto del riporto; se non c’è riporto restano vuoti.', 2: 'Il bambino rifà il calcolo sul quaderno, poi decide. Se il risultato è sbagliato, scrive quello giusto.', 3: 'La cifra che manca si trova partendo dalle unità. Attenzione al riporto: cambia la colonna delle decine.' },
  know: 'Le unità stanno sotto le unità, le decine sotto le decine, le centinaia sotto le centinaia.',
  talk: { 1: 'Perché si comincia dalle unità?', 2: 'Quale errore capita più spesso?', 3: 'Come spieghi il riporto a chi non lo conosce?' },
  fn(lv) {
    if (lv === 1) {
      const P = [somma([1, 0]), somma([1, 0])], S = [somma([1, 0]), somma([0, 0]), somma([1, 0])], E = mix(S);
      const c = (n) => String(n).split('').map(Number);
      return { html: [
        part('Completa i passi.', () => P.map(([a, b], i) => voce(i, () => { const A = c(a), B = c(b), u = A[2] + B[2], d = A[1] + B[1] + 1, h = A[0] + B[0]; note(`${a} + ${b} = ${a + b}: ${A[2]} + ${B[2]} = ${u}, scrivo ${u % 10} e riporto 1; ${A[1]} + ${B[1]} + 1 = ${d}; ${A[0]} + ${B[0]} = ${h}`); return colonna('+', [a, b], { rip: 1, nomi: 1, nokey: 1 }) + `<div style="padding-left:22px">${col([passo('unità', eq(`${A[2]} + ${B[2]} = [${u}]`, { nokey: 1, fs: 19 }) + text('scrivo', { fs: 17 }) + box(String(u % 10), { w: 38 }) + text('riporto', { fs: 17 }) + box('1', { w: 38 })), passo('decine', text(`${A[1]} + ${B[1]} + il riporto =`, { fs: 19 }) + box(String(d), { w: 44, fact: { t: 'dariporto', a: A[1], b: B[1] } })), passo('centinaia', eq(`${A[0]} + ${B[0]} = [${h}]`, { nokey: 1, fs: 19 }))], 6)}</div>`; }, { h: 182, st: 'padding:6px 12px' }))),
        part('Ora calcola da solo o da sola. Il riporto non c’è sempre.', () => cols(E.map((p, i) => voce(i, () => colonna('+', p, { rip: 1, nomi: 1 }), { h: 182, top: 1, st: 'padding:6px 10px;gap:14px' })), 3))] };
    }
    if (lv === 2) {
      const ok = V() % 3, P = [0, 1, 2].map((i) => { const [a, b] = somma([1, 0]); return { a, b, s: i === ok ? a + b : a + b - 10 }; }), extra = P[(ok + 1) % 3]; if (V() % 2) extra.s = extra.a + extra.b;
      const [x, y] = until(() => { const a = ri(2, 6) * 100 + ri(1, 5) * 10 + ri(1, 5), b = ri(1, 4) * 11 + ri(-1, 1); const s = a + b * 10; return b > 10 && b < 45 && s < 990 && a % 10 + b % 10 < 10 && Math.floor(a / 10) % 10 + Math.floor(b / 10) < 10 && Math.floor(a / 10) % 10 + b % 10 < 10 ? [a, b] : null; });
      const ER = ['non ha incolonnato bene', 'ha dimenticato il riporto', 'ha sommato male le unità'], er = th([0, 1, 0, 2, 1]), R = ER[er], [ex, ey] = er ? somma([1, 0]) : [x, y], es = er === 0 ? x + y * 10 : er === 1 ? ex + ey - 10 : ex + ey + (ex % 10 + ey % 10 < 18 ? 1 : -1);
      return { html: [
        part('Giusto o sbagliato? Cerchia V o F. Correggi le addizioni sbagliate.', () => cols(P.map(({ a, b, s }, i) => voce(i, () => { const g = s === a + b; note(g ? 'V' : `F: ${a + b}`); return col([colonna('+', [a, b], { sum: s, nomi: 1, nokey: 1 }), vf(g, { nokey: 1, fact: { t: 'somma', a, b, s } }), row([text('correggo:', { fs: 16 }), g ? box(null, { w: 72 }) : box(String(a + b), { w: 72, fact: { t: 'giusta', a, b } })], 6)], 12); }, { h: 262, top: 1, st: 'padding:8px 8px' })), 3)),
        part('Che cosa non va in questa addizione? Cerchia. Poi calcola bene.', () => { note(`${R}; ${ex} + ${ey} = ${ex + ey}`); return card(row([colonna('+', [ex, ey], { sum: es, ...(er ? {} : { storto: 1 }), nomi: 1, nokey: 1 }), choice(giro(R, ER.filter((z) => z !== R)), R, { nokey: 1, stack: 1, fs: 17, fact: { t: 'storto', a: ex, b: ey, s: es, er } }), colonna('+', [ex, ey], { nomi: 1, nokey: 1 })], 26), { h: 172 }); }),
        part('Scrivi una regola per incolonnare bene.', () => (note('per esempio: scrivo le unità sotto le unità e comincio da destra'), lines(1)))] };
    }
    const G = until(() => { const L = [somma([1, 0]), somma([1, 1]), somma([0, 1])]; return L.some(([x, y]) => [473, 484, 695, 483, 783].includes(x + y)) ? null : L; }), vv = [['0:1', '1:0'], ['0:0', '1:1'], ['0:0', '1:2']];
    const [ch, a, b] = th([['Omar', 319, 154], ['Blessing', 248, 236], ['Chen', 427, 268], ['Ioana', 156, 327], ['Edoardo', 535, 248]]);
    return { html: [
      part('Quali cifre mancano?', () => cols(G.map((p, i) => voce(i, () => { const [x, y] = p, s = String(x).split(''), z = String(y).split(''); note(`${x} + ${y} = ${x + y}`); void s; void z; return colonna('+', p, { vuoti: vv[(i + V()) % 3], nomi: 1, nokey: 1 }); }, { h: 168, top: 1, st: 'padding:10px 10px;gap:16px' })), 3)),
      part(`${ch} ha sbagliato. Spiega l’errore a parole tue. Poi calcola bene.`, () => { note(`ha dimenticato il riporto: 1 decina; ${a} + ${b} = ${a + b}`); return card(row([colonna('+', [a, b], { sum: a + b - 10, nomi: 1, nokey: 1 }), `<div style="width:270px">${lines(3, '', '', 270)}</div>`, colonna('+', [a, b], { nomi: 1, rip: 1, nokey: 1 })], 30), { h: 188 }); }),
      part('Inventa un’addizione con due riporti. Calcola sui quadretti.', () => (note('per esempio 278 + 345 = 623'), mid(quadretti(27, 5, 24))))] };
  },
};

PAGES['G3-292'] = {
  mode: 'prova', title: 'La prova delle operazioni: controllo il risultato',
  how: { 1: 'La prova torna indietro: se tolgo e poi aggiungo lo stesso numero, ritrovo il numero di partenza.', 2: 'Il bambino fa la prova prima di cerchiare V o F. Se la prova non torna, il risultato è sbagliato.', 3: 'Per trovare il numero che manca si usa l’operazione inversa.' },
  know: 'La sottrazione si controlla con l’addizione. L’addizione si controlla con la sottrazione. La divisione si controlla con la moltiplicazione.',
  talk: { 1: 'Che cosa vuol dire «tornare indietro» con i numeri?', 2: 'Se la prova torna, di che cosa possiamo essere sicuri?', 3: 'In quali momenti della giornata controlliamo due volte una cosa?' },
  fn(lv) {
    const dec = (lo, hi) => ri(lo / 10, hi / 10) * 10;
    if (lv === 1) {
      const S = many(4, () => { const a = dec(410, 890), b = dec(120, 480); return a - b > 100 && a % 100 >= b % 100 && a !== 2 * b ? [a, b] : null; }, (x) => ['a' + x[0], 'b' + x[1], 'c' + (x[0] - x[1])]), C = many(2, () => { const a = dec(210, 580), b = dec(120, 380); return a > b && a - b > 50 && a + b < 990 ? [a, b, a + b] : null; }, (x) => x[2]);
      return { html: [
        part('Calcola. Poi fai la prova: devi ritrovare il primo numero.', () => S.map(([a, b], i) => voce(i, () => { note(`${a} − ${b} = ${a - b}, prova ${a - b} + ${b} = ${a}`); return `<div style="flex:1 1 auto">${eq(`${a} − ${b} = [${a - b}]`, { nokey: 1 })}</div>${nome('prova', 48)}` + eq(`[${a - b}] + ${b} = [${a}]`, { nokey: 1, dato: 1 }); }, { h: 66 }))),
        part('Qual è la prova giusta? Cerchia.', () => C.map(([a, b, s], i) => voce(i, () => { const R = `${s} − ${b} = ${a}`; note(R); return col([letta(`${a} + ${b} = ${s}`, 20), scelta(R, [`${a} − ${b} = ${a - b}`, `${s} + ${b} = ${nf(s + b)}`], i, { nokey: 1, fs: 18, gap: 10, fact: { t: 'prova', a, b, s } })], 7); }, { h: 92 }))),
        part('Scrivi tu un’addizione e la sua prova.', () => (note('per esempio 230 + 150 = 380, prova 380 − 150 = 230'), row([segna(270), nome('prova', 48), segna(270)], 14, 'padding-left:24px')))] };
    }
    if (lv === 2) {
      const ok = th([[1], [0, 1], [2], [0], [1, 2]]), kinds = [['+', 0], ['−', 1], ['+', 0]], L = kinds.map(([s, m], i) => until(() => { const a = ri(m ? 520 : 140, m ? 890 : 480), b = ri(130, 390); if (m ? (a % 10 >= b % 10 || a - b < 150) : (a % 10 + b % 10 < 10 || a % 10 === 0)) return null; const r = m ? a - b : a + b; return { s, a, b, r, w: ok.includes(i) ? r : m ? r + 10 : r - 10 }; })), D = many(3, () => { const b = pick([3, 4, 5, 6, 7, 8, 9]), q = ri(3, 9); return b !== q ? [b * q, b, q] : null; }, (x) => ['d' + x[0], 'b' + x[1]]);
      return { html: [
        part('Fai la prova. Poi cerchia V o F e correggi.', () => L.map((x, i) => voce(i, () => { const g = x.w === x.r, pv = x.s === '+' ? [x.w, '−', x.b, x.w - x.b] : [x.w, '+', x.b, x.w + x.b]; note(`${g ? 'V' : 'F'}: ${pv.slice(0, 3).join(' ')} = ${pv[3]}${g ? '' : `, non ${x.a}; giusto ${x.r}`}`); return col([row([`<div style="width:200px">${letta(`${x.a} ${x.s} ${x.b} = ${x.w}`)}</div>`, vf(g, { nokey: 1, fact: { t: 'uguale', s: `${x.a} ${x.s} ${x.b} = ${x.w}` } })], 14), row([nome('prova', 48), eq(`${x.w} ${pv[1]} ${x.b} = [${pv[3]}]`, { nokey: 1, fs: 20, dato: g ? 1 : 0 }), text('correggo:', { fs: 16 }), g ? box(null, { w: 84 }) : box(String(x.r), { w: 84, fact: { t: 'giusto', s: `${x.a} ${x.s} ${x.b}` } })], 12)], 9); }, { h: 106 }))),
        part('Dividi. Poi fai la prova con la moltiplicazione.', () => D.map(([a, b, q], i) => voce(i, () => { note(`${a} : ${b} = ${q}, prova ${q} × ${b} = ${a}`); return `<div style="width:250px">${eq(`${a} : ${b} = [${q}]`, { nokey: 1 })}</div>${nome('prova', 48)}` + eq(`[${q}] × ${b} = [${a}]`, { nokey: 1, dato: 1 }); }, { h: 58 })))] };
    }
    const Q = until(() => { const a = ri(212, 480), b = ri(121, 390), c = ri(420, 880), d = ri(119, 390), e = ri(130, 480), f = ri(210, 440); return [a, b, c, d, e, f].every((x) => x % 10) && new Set([a, b, c, d, e, f]).size === 6 && c - d > 100 && ![a, b, e, f, d].includes(c - d) ? [`[${a}] + ${b} = ${a + b}`, `${d} + [${c - d}] = ${c}`, `[${e + f}] − ${f} = ${e}`, th(['[8] × 6 = 48', '[9] × 7 = 63', '[7] × 4 = 28', '[8] × 7 = 56', '[9] × 5 = 45'])] : null; });
    const [ch, cosa, n, d, w] = th([['Andrei', 'figurine', 72, 9, 7], ['Emma', 'cartoline', 48, 6, 8], ['Omar', 'castagne', 56, 7, 9], ['Ginevra', 'biglie', 54, 9, 7], ['Lorenzo', 'conchiglie', 63, 7, 9]]);
    return { html: [
      part('Quale numero manca? Usa l’operazione inversa.', () => conti(Q, 2, { h: 58 })),
      part('Il calcolo è giusto? Controlla con la prova.', () => prob(null, `${ch} divide ${n} ${cosa} in parti uguali tra ${d} amici e scrive: «${w} per ognuno».`, () => { const g = w * d === n; note(g ? `sì, prova ${w} × ${d} = ${n}; ${n} : ${d} = ${w}` : `no, prova ${w} × ${d} = ${w * d}, non ${n}; ${n} : ${d} = ${n / d}`); return [row([nome('prova', 48), eq(`${w} × ${d} = [${w * d}]`, { nokey: 1, dato: g ? 1 : 0 }), text('È giusto?'), scelta(g ? 'sì' : 'no', [g ? 'no' : 'sì'], 1, { nokey: 1, minW: 50, fact: { t: 'divide', n, d, w } })], 12), row([text(`Quante ${cosa} riceve ogni amico?`), box(String(n / d), { w: 58, dato: g ? 1 : 0, fact: { t: 'quoto', n, d } })], 10)]; }, { gap: 14 })),
      part('Perché l’addizione controlla la sottrazione? Spiega con un esempio.', () => (note('perché aggiungo di nuovo quello che ho tolto e ritrovo il numero di partenza, per esempio 350 − 120 = 230 e 230 + 120 = 350'), lines(3))),
      part('Fai la prova di una tua divisione.', () => (note('per esempio 35 : 5 = 7, prova 7 × 5 = 35'), row([segna(270), nome('prova', 48), segna(270)], 14, 'padding-left:24px')))] };
  },
};

PAGES['G3-989'] = {
  mode: 'per-colonna', title: 'Moltiplicazioni in colonna, classe terza',
  how: { 1: 'Si comincia dalle unità. Il riporto si scrive piccolo nel tondino, oppure si tiene a mente; si aggiunge dopo aver moltiplicato le decine.', 2: 'Il bambino stima prima: 188 × 3 è un po’ meno di 200 × 3. Così si accorge se il risultato non può andare bene.', 3: 'Negli errori controlliamo il riporto. L’ultimo esercizio prepara alla classe quarta: si moltiplica prima per le unità, poi per la decina, e si somma.' },
  talk: { 1: 'Che cosa succede se aggiungo il riporto prima di moltiplicare?', 2: 'Quando il risultato ha una cifra in più?', 3: 'Perché si può moltiplicare prima per le unità e poi per la decina?' },
  fn(lv) {
    const per = (lo, hi, f, ok) => until(() => { const a = ri(lo, hi), b = pick(f); return a % 10 > 1 && ok(a, b) && a * b < 1000 ? [a, b] : null; }), senza = (a, b) => String(a).split('').every((c) => +c * b < 10), conU = (a, b) => a % 10 * b > 9;
    if (lv === 1) {
      const [a, b] = until(() => { const p = per(23, 79, [3, 4, 6, 7, 8], conU), d = Math.floor(p[0] / 10); return d > 1 && d * p[1] % 10 + Math.floor(p[0] % 10 * p[1] / 10) < 20 && p[0] % 10 !== d ? p : null; }), [d, u] = [Math.floor(a / 10), a % 10], r = Math.floor(u * b / 10), s = d * b + r;
      const N = many(3, (i) => per(i ? 112 : 21, i ? 332 : 43, [2, 3], (x, y) => senza(x, y) && x % 10 < 5), (x) => ['a' + x[0]]), C = many(3, () => per(17, 78, [4, 5, 6, 8], (x, y) => conU(x, y) && x !== a), (x) => ['a' + x[0], 'b' + x[1]]);
      return { html: [
        part('Completa i passi.', () => { note(`${a} × ${b} = ${a * b}: ${b} × ${u} = ${u * b}, scrivo ${u * b % 10} e riporto ${r}; ${b} × ${d} = ${b * d}, + ${r} = ${s}`); return card(row([colonna('×', [a, b], { rip: 1, nomi: 1, nokey: 1 }), col([passo('unità', eq(`${b} × ${u} = [${u * b}]`, { nokey: 1, fs: 19 }) + text('scrivo', { fs: 17 }) + box(String(u * b % 10), { w: 38 }) + text('riporto', { fs: 17 }) + box(String(r), { w: 38 })), passo('decine', text(`${b} × ${d} + il riporto =`, { fs: 19 }) + box(String(s), { w: 52, fact: { t: 'perriporto', a: b, b: d, r } }))], 12)], 34), { h: 176 }); }),
        part('Senza riporto.', () => cols(N.map((p, i) => voce(i, () => colonna('×', p), { h: 118, top: 1, st: 'padding:7px 10px;gap:16px' })), 3)),
        part('Con il riporto.', () => cols(C.map((p, i) => voce(i, () => colonna('×', p, { rip: 1 }), { h: 148, top: 1, st: 'padding:7px 10px;gap:16px' })), 3))] };
    }
    if (lv === 2) {
      const L = many(6, (i) => per(113, 329, [2, 3, 4, 5, 6, 7], (x, y) => conU(x, y) && x * y > 300 && (i < 2 ? Math.floor(x / 10) % 10 * y + Math.floor(x % 10 * y / 10) < 10 : true)), (x) => ['a' + x[0], 'r' + x[0] * x[1]]);
      const [t, a, b, w] = th([['In palestra ci sono 3 tribune con 49 posti ciascuna. Quanti posti ci sono in tutto?', 49, 3, 'posti'], ['Un treno ha 6 carrozze con 72 posti ciascuna. Quanti posti ci sono in tutto?', 72, 6, 'posti'], ['Una scatola contiene 48 pennarelli. La scuola compra 7 scatole. Quanti pennarelli compra?', 48, 7, 'pennarelli'], ['In una cassetta ci sono 36 arance. Il camion porta 8 cassette. Quante arance porta?', 36, 8, 'arance'], ['Un libro ha 94 pagine. Elena ne ha letti 4 uguali. Quante pagine ha letto?', 94, 4, 'pagine']]);
      const P = V() === 5 ? ['Un quaderno ha 84 pagine. La maestra compra 4 quaderni. Quante pagine sono in tutto?', 84, 4, 'pagine'] : [t, a, b, w];
      return { html: [
        part('Calcola in colonna.', () => cols(L.map((p, i) => voce(i, () => colonna('×', p, { rip: 1, nomi: i < 3 }), { h: 160, top: 1, st: 'padding:7px 10px;gap:16px' })), 3)),
        part('Risolvi il problema. Calcola sui quadretti.', () => prob(null, P[0], () => [opera(`${P[1]} × ${P[2]}`, P[1] * P[2], P[3]), mid(quadretti(24, 4, 24))]))] };
    }
    const [e1, e2] = th([[98, 4], [198, 3], [97, 6], [49, 8], [102, 7]]), [g, h] = th([[23, 12], [31, 14], [42, 13], [24, 15], [35, 12]]), ok = th([[1], [2, 0], [0], [1, 2], [2]]), F = [0, 1, 2].map((i) => until(() => { const [a, b] = per(16, 78, [3, 4, 6, 7], conU), r = Math.floor(a % 10 * b / 10); return { a, b, s: ok.includes(i) ? a * b : a * b - r * 10 }; })), liberi = (p) => p !== e1 * e2 && p !== g * h && !F.some((q) => q.a * q.b === p || q.s === p), M = [until(() => { const [a, b] = per(23, 68, [3, 4, 6], conU); return liberi(a * b) ? [a, b, ['0:0']] : null; }), until(() => { const [a, b] = per(23, 89, [3, 7, 9], conU); return a % 10 * b % 10 !== 5 && liberi(a * b) ? [a, b, ['0:' + 0]] : null; })]; M[0][2] = ['0:1'];
    const st = Math.round(e1 / (e1 > 60 ? 100 : 10)) * (e1 > 60 ? 100 : 10);
    return { html: [
      part('Giusto o sbagliato? Cerchia V o F. Correggi se serve.', () => cols(F.map(({ a, b, s }, i) => voce(i, () => { const q = s === a * b; note(q ? 'V' : `F: ${a * b}`); return col([colonna('×', [a, b], { sum: s, nokey: 1 }), row([vf(q, { nokey: 1, gap: 6, minW: 40, fact: { t: 'uguale', s: `${a} × ${b} = ${s}` } }), q ? box(null, { w: 68 }) : box(String(a * b), { w: 68, fact: { t: 'giusto', s: `${a} × ${b}` } })], 8)], 9); }, { h: 166, top: 1, st: 'padding:7px 5px;gap:4px' })), 3)),
      part('Quale cifra manca? In c) prima stima, poi calcola.', () => cols([...M.map(([a, b, v], i) => voce(i, () => colonna('×', [a, b], { vuoti: v }), { h: 118, top: 1, st: 'padding:7px 12px;gap:18px' })), voce(2, () => { note(`stima ${st * e2}, risultato ${e1 * e2}`); return col([text(`${e1} × ${e2}`, { fs: 20 }), row([text('stimo', { w: 62, fs: 17 }), box(String(st * e2), { w: 72, fact: { t: 'stima', a: e1, b: e2 } })], 6), row([text('calcolo', { w: 62, fs: 17 }), box(String(e1 * e2), { w: 72, fact: { t: 'giusto', s: `${e1} × ${e2}` } })], 6)], 5); }, { h: 118, top: 1 })], 3)),
      part(`Una sfida: ${g} × ${h}. Prima le unità, poi la decina, alla fine sommi.`, () => { note(`${g} × ${h % 10} = ${g * (h % 10)}, ${g} × 10 = ${g * 10}, in tutto ${g * h}`); return card(row([col([eq(`${g} × ${h % 10} = [${g * (h % 10)}]`, { nokey: 1 }), eq(`${g} × 10 = [${g * 10}]`, { nokey: 1 }), row([text('in tutto'), box(String(g * h), { w: 78, fact: { t: 'giusto', s: `${g} × ${h}` } })], 10)], 12), quadretti(14, 6, 24)], 60, 'width:100%;justify-content:center'), { h: 164 }); })] };
  },
};

/** two-digit numbers where the decine and the unità can both be divided, quotient 12 to 43 */
const TONDE = [2, 3, 4].flatMap((b) => K.grid2(1, Math.floor(9 / b), 1, Math.floor(9 / b), (x, y) => x !== y && x * b > 3).map(([x, y]) => [(x * 10 + y) * b, b]));
/** four of them for this copy: neighbours share at most one, and no answer of ok() is printed */
function quattro(ok) {
  const v = K.page().v, g = Math.floor((v - 1) / 5), R = K.makeRng(`im|tonde|${K.page().mode}|${g}`), Q = [];
  for (let i = 0; i <= (v - 1) % 5; i++) for (let k = 0; k < 20000; k++) { const L = R.shuffle(TONDE.slice()).slice(0, 4), N = L.map((x) => x[0]); if (new Set(N).size === 4 && !Q.some((q) => q.filter((x) => N.includes(x[0])).length > 1) && ok(L, i)) { Q.push(L); break; } }
  return Q[(v - 1) % 5];
}
const PROB637 = [['Ci sono 66 biglie. Tre amici le dividono in parti uguali. Quante biglie riceve ognuno?', 66, 3, 'biglie'], ['Ci sono 82 fogli. Due classi li dividono in parti uguali. Quanti fogli riceve ogni classe?', 82, 2, 'fogli'], ['Ci sono 88 piantine. Le mettiamo in 4 aiuole in parti uguali. Quante piantine vanno in ogni aiuola?', 88, 4, 'piantine'], ['Ci sono 63 libri. Li mettiamo su 3 scaffali in parti uguali. Quanti libri vanno su ogni scaffale?', 63, 3, 'libri'], ['Ci sono 64 sedie. Le mettiamo in 2 stanze in parti uguali. Quante sedie vanno in ogni stanza?', 64, 2, 'sedie']];
PAGES['G3-637'] = {
  mode: 'a-pezzi', title: 'Divisioni a mente: divido un pezzo alla volta',
  how: { 1: 'Si dividono prima le decine, poi le unità. I blocchi aiutano: si distribuiscono prima le barre, poi i cubetti.', 2: 'Il primo pezzo è un numero facile della tabellina: 10 volte il divisore. Quello che resta si divide dopo.', 3: 'Un pezzo va bene solo se si può dividere senza resto. Il bambino controlla tutti e due i pezzi.' },
  know: 'Per dividere un numero possiamo scomporlo in due pezzi, dividere ogni pezzo e sommare i due risultati.',
  talk: { 1: 'Perché possiamo dividere prima le decine?', 2: 'Quale pezzo avete scelto per primo? Perché?', 3: 'Ci sono altri modi di spezzare lo stesso numero?' },
  fn(lv) {
    if (lv === 1) {
      const L = quattro((L, i) => { const [, n, b] = PROB637[i], st = new Set([n, ...L.flatMap(([m, d]) => [m, Math.floor(m / 10) * 10])]); return !L.some((x) => x[0] === n) && !st.has(n / b) && !L.some(([m, d]) => st.has(m / d) || st.has(Math.floor(m / d / 10) * 10)); }).map(([n, b]) => [n, b, Math.floor(n / b / 10) * 10, n / b % 10]);
      return { html: [
        part('Dividi prima le barre da 10, poi i cubetti.', () => L.map(([n, b, d, u], i) => voce(i, () => { note(`${n} : ${b} = ${d} + ${u} = ${d + u}`); return `<div style="width:158px">${X.blocchi(n, 4.4)}</div>` + col([text(`${n} : ${b}`, { fs: 20 }), eq(`${d * b} : ${b} = [${d}]`, { nokey: 1, fs: 20 })], 8) + col([`<div style="height:26px"></div>`, eq(`${u * b} : ${b} = [${u}]`, { nokey: 1, fs: 20 })], 8, 'padding-left:14px') + col([text('in tutto', { fs: 16 }), box(String(d + u), { w: 64, fact: { t: 'giusto', s: `${n} : ${b}` } })], 5, 'margin-left:auto'); }, { h: 92 }))),
        part('Ora risolvi il problema.', () => { const [q, n, b, w] = th(PROB637); return prob(null, q, () => [opera(`${n} : ${b}`, n / b, w)], { gap: 12 }); })] };
    }
    if (lv === 2) {
      const L = many(4, () => { const b = pick([3, 4, 5, 6, 7]), q = ri(12, 18), n = b * q; return n < 100 && (q - 10) * b > 9 && n % 10 && Math.floor(n / 10) % b ? [n, b, q] : null; }, (x) => ['n' + x[0], 'b' + x[1] + (x[1] > 5 ? '' : ''), 'q' + x[2]]);
      return { html: [
        part('Dividi i due pezzi. Poi somma.', () => L.slice(0, 2).map(([n, b, q], i) => voce(i, () => { const r = (q - 10) * b; note(`${n} : ${b} = 10 + ${q - 10} = ${q}`); return `<div style="width:92px">${text(`${n} : ${b}`, { fs: 21 })}</div>` + row([eq(`${b * 10} : ${b} = [10]`, { nokey: 1 }), eq(`${r} : ${b} = [${q - 10}]`, { nokey: 1 })], 34) + `<div style="margin-left:auto">${row([text('in tutto', { fs: 16 }), box(String(q), { w: 58, fact: { t: 'giusto', s: `${n} : ${b}` } })], 7)}</div>`; }, { h: 78 }))),
        part('Scegli tu i due pezzi.', () => L.slice(2).map(([n, b, q], i) => voce(i, () => { const r = (q - 10) * b; note(`per esempio ${b * 10} e ${r}: 10 + ${q - 10} = ${q}`); return `<div style="width:92px">${text(`${n} : ${b}`, { fs: 21 })}</div>` + row([text('pezzi:', { fs: 17 }), box(null, { w: 64, fact: { t: 'pezzo', n, b } }), text('e'), box(null, { w: 64 })], 8) + `<div style="margin-left:auto">${row([text('risultato', { fs: 17 }), box(String(q), { w: 58, fact: { t: 'giusto', s: `${n} : ${b}` } })], 7)}</div>`; }, { h: 78 }))),
        part('Fai la prova di tutte e quattro le divisioni.', () => griglia(L, ([n, b, q]) => (note(`${q} × ${b} = ${n}`), eq(`[${q}] × ${b} = [${n}]`, { nokey: 1, dato: 1 })), 2, { h: 62 }))] };
    }
    const E = many(2, () => { const d = pick([6, 7, 8, 9]), q = ri(12, 18); return d * q > 101 ? [d * q, d] : null; }, (x) => ['d' + x[1], 'q' + x[0] / x[1]]);
    const C = th([[68, 4, ['40 + 28', '60 + 8'], '34 + 34'], [96, 6, ['60 + 36', '48 + 48'], '50 + 46'], [84, 7, ['70 + 14', '63 + 21'], '60 + 24'], [91, 7, ['70 + 21', '49 + 42'], '50 + 41'], [76, 4, ['40 + 36', '60 + 16'], '38 + 38']]);
    const [t, n, d, w] = th([['Il nonno divide 78 noci in parti uguali tra 3 nipoti. Quante noci riceve ogni nipote?', 78, 3, 'noci'], ['La zia divide 85 semi in parti uguali in 5 vasi. Quanti semi vanno in ogni vaso?', 85, 5, 'semi'], ['Il fioraio divide 72 rose in parti uguali in 6 mazzi. Quante rose vanno in ogni mazzo?', 72, 6, 'rose'], ['Il bibliotecario divide 64 libri in parti uguali su 4 scaffali. Quanti libri vanno su ogni scaffale?', 64, 4, 'libri'], ['La maestra divide 98 fogli in parti uguali tra 7 gruppi. Quanti fogli riceve ogni gruppo?', 98, 7, 'fogli']]);
    return { html: [
      part('Dividi un numero più grande.', () => E.map(([a, b], i) => voce(i, () => { const r = a - b * 10; note(`${a} : ${b} = 10 + ${r / b} = ${a / b}`); return `<div style="width:84px">${text(`${a} : ${b}`, { fs: 21 })}</div>` + row([eq(`${b * 10} : ${b} = [10]`, { nokey: 1 }), eq(`${r} : ${b} = [${r / b}]`, { nokey: 1 })], 40) + `<div style="margin-left:auto">${row([text('in tutto', { fs: 16 }), box(String(a / b), { w: 58, fact: { t: 'giusto', s: `${a} : ${b}` } })], 7)}</div>`; }, { h: 62 }))),
      part(`Quali pezzi non aiutano per ${C[0]} : ${C[1]}? Cerchia. Poi scrivi il perché.`, () => { const m = C[3].split(' + ')[0]; note(`${C[3]}, perché ${m} non si divide per ${C[1]} senza resto`); return [scelta(C[3], C[2], 1, { nokey: 1, gap: 30, fs: 20, fact: { t: 'pezzi', n: C[0], b: C[1] } }), lines(2, 'Perché '), row([eq(`${C[0]} : ${C[1]} = [${C[0] / C[1]}]`)], 8)]; }, { gap: 13 }),
      part('Risolvi il problema. Scrivi i pezzi che usi.', () => prob(null, t, () => [opera(`${n} : ${d}`, n / d, w), row([nome('Pezzi'), segna(400)], 8)], { gap: 14 }))] };
  },
};

PAGES['G3-254'] = {
  mode: 'diviso-colonna', title: 'Divisioni in colonna, classe terza: i passi',
  how: { 1: 'A sinistra sta il dividendo, a destra il divisore, sotto il divisore il quoziente. Il bambino dice i passi a voce: quante volte sta, scrivo, moltiplico, sottraggo, abbasso.', 2: 'Dalle decine avanza qualcosa: si abbassa la cifra delle unità accanto al resto. Alla fine si fa la prova.', 3: 'Se la prima cifra è più piccola del divisore, si prendono due cifre. Se il divisore non sta nel numero abbassato, si scrive 0 nel quoziente.' },
  know: 'La prova: quoziente × divisore + resto = dividendo. Il resto è sempre più piccolo del divisore.',
  talk: { 1: 'Perché si comincia dalle decine e non dalle unità?', 2: 'Che cosa vuol dire «abbasso»?', 3: 'Quando bisogna scrivere 0 nel quoziente?' },
  fn(lv) {
    if (lv === 1) {
      const L = quattro((L) => !L.some(([m, d]) => L.some((x) => x[0] === m / d))), [a, b] = L[0], S = passiDiv(a, b), vv = (n) => (n === 1 ? 'volta' : 'volte');
      return { html: [
        part('Completa i passi. Poi scrivili nella divisione.', () => { note(`${a} : ${b} = ${a / b} (${S.map((s) => `il ${b} nel ${s.cur} sta ${s.q} ${vv(s.q)}, ${s.q} × ${b} = ${s.m}, ${s.cur} − ${s.m} = 0`).join('; ')})`); return card(row([divisione(a, b, { guida: 1, nokey: 1 }), col([
          fra(`1. Quante volte sta il ${b} nel ${S[0].cur}? [${S[0].q}] Lo scrivo nel quoziente.`, { fs: 16, lh: 36, bh: 31, bw: 32, w: 470, nokey: 1 }), fra(`2. [${S[0].q}] × ${b} = [${S[0].m}]. Poi ${S[0].cur} − [${S[0].m}] = [0].`, { fs: 17, lh: 36, bh: 31, nokey: 1 }), text(`3. Abbasso il ${a % 10}.`, { fs: 17 }), fra(`4. Quante volte sta il ${b} nel ${S[1].cur}? [${S[1].q}] Lo scrivo nel quoziente.`, { fs: 16, lh: 36, bh: 31, bw: 32, w: 470, nokey: 1 }), fra(`5. [${S[1].q}] × ${b} = [${S[1].m}]. Poi ${S[1].cur} − [${S[1].m}] = [0].`, { fs: 17, lh: 36, bh: 31, nokey: 1 })], 5)], 26), { h: 212 }); }),
        part('Ora calcola da solo o da sola.', () => cols(L.slice(1).map(([p, q], i) => voce(i, () => divisione(p, q, { guida: 1 }), { h: 196, top: 1, st: 'padding:10px 10px' })), 3)),
        part('Fai la prova: il quoziente × il divisore dà il dividendo.', () => cols(L.slice(1).map(([p, q], i) => voce(i, () => (note(`${p / q} × ${q} = ${p}`), eq(`[${p / q}] × ${q} = [${p}]`, { nokey: 1, dato: 1, fs: 20 })), { h: 56 })), 3))] };
    }
    if (lv === 2) {
      const L = many(4, (i) => { const b = pick([3, 4, 5, 6, 7]), q = ri(12, 28), r = th([[1, 3], [0, 3], [1, 2], [0, 2], [2, 3]]).includes(i) ? ri(1, b - 1) : 0, n = b * q + r, d = Math.floor(n / 10); return n < 100 && d % b && d >= b && n % 10 ? [n, b, q, r] : null; }, (x) => ['n' + x[0], 'b' + x[1] + (x[1] === 4 ? 'x' : ''), 'q' + x[2]]);
      return { html: [
        part('Calcola in colonna. A volte c’è un resto.', () => cols(L.map(([n, b, q, r], i) => voce(i, () => divisione(n, b, { resto: 1 }) + col([text('resto', { fs: 17 }), box(String(r), { w: 48, fact: { t: 'resto', n, b } })], 5, 'margin-left:8px'), { h: 190, top: 1, st: 'padding:10px 14px;gap:18px' })), 2)),
        part('Fai la prova di tutte e quattro: quoziente × divisore + resto.', () => griglia(L, ([n, b, q, r]) => (note(`${q} × ${b} + ${r} = ${n}`), eq(`[${q}] × ${b} + [${r}] = [${n}]`, { nokey: 1, fs: 20, dato: 1 })), 2, { h: 58 }))] };
    }
    const L = [until(() => { const b = pick([4, 6, 7, 8]), q = ri(23, 68), n = b * q; return n > 100 && n < 100 * b && n % 10 && q % 10 && Math.floor(n / 10) % b ? [n, b] : null; }), until(() => { const b = pick([3, 4]), q = ri(124, 248), n = b * q; return n < 1000 && Math.floor(n / 100) % b && q % 10 && Math.floor(q / 10) % 10 ? [n, b] : null; })];
    const [a, b] = th([[618, 3], [824, 4], [535, 5], [624, 6], [812, 4]]), z = String(a / b).replace('0', ''), [t, n, d, w] = th([['Ci sono 138 uova. Le mettiamo in scatole da 6. Quante scatole riempiamo?', 138, 6, 'scatole'], ['Ci sono 156 bulbi. Ne piantiamo 4 in ogni vaso. Quanti vasi servono?', 156, 4, 'vasi'], ['Ci sono 175 bottiglie. Le mettiamo in casse da 5. Quante casse riempiamo?', 175, 5, 'casse'], ['Ci sono 192 pennarelli. Li mettiamo in astucci da 8. Quanti astucci riempiamo?', 192, 8, 'astucci'], ['Ci sono 126 sedie. Le mettiamo in file da 9. Quante file facciamo?', 126, 9, 'file']]);
    return { html: [
      part('Calcola in colonna.', () => cols(L.map(([p, q], i) => voce(i, () => divisione(p, q), { h: i ? 262 : 262, top: 1, st: 'padding:10px 14px' })), 2)),
      part('C’è un errore. Quale? Poi correggi.', () => { note(`manca lo 0 nel quoziente: il ${b} nel ${String(a)[1]} non sta nemmeno una volta; ${a} : ${b} = ${a / b}`); return card(row([letta(`${a} : ${b} = ${z}`), `<div style="width:270px">${lines(1, '', '', 270)}</div>`, text('giusto:', { fs: 17 }), box(String(a / b), { w: 74, fact: { t: 'giusto', s: `${a} : ${b}` } })], 14), { h: 64 }); }),
      part('Risolvi il problema.', () => prob(null, t, () => [row([opera(`${n} : ${d}`, n / d, w)], 8), mid(quadretti(24, 5, 22))]))] };
  },
};

PAGES['G3-297'] = {
  mode: 'nomi-divisione', title: 'Dividendo, divisore, quoziente e resto, classe terza',
  how: { 1: 'Il bambino guarda il segno e dice il nome del risultato: + somma, − differenza, × prodotto, : quoziente.', 2: 'Ogni numero va sotto il suo nome. Il bambino dice la frase intera: «36 è il dividendo».', 3: 'Il nome dice quale operazione fare. Per l’ultimo indizio si usa la prova: quoziente × divisore + resto.' },
  know: 'dividendo : divisore = quoziente. Quando il resto è 0, il quoziente si chiama anche «quoto».',
  talk: { 1: 'Quali nomi conoscevate già?', 2: 'Quale numero è sempre più grande: il divisore o il resto?', 3: 'Inventate un indizio per un’altra coppia di numeri.' },
  fn(lv) {
    const N4 = ['somma', 'differenza', 'prodotto', 'quoziente'];
    if (lv === 1) {
      const E = mix([() => { const q = ri(3, 9), b = ri(3, 9); return [`${q * b} : ${b} = ${q}`, 'quoziente']; }, () => { const a = ri(41, 88), b = ri(12, 35); return [`${a} − ${b} = ${a - b}`, 'differenza']; }, () => { const a = ri(3, 9), b = ri(4, 9); return [`${a} × ${b} = ${a * b}`, 'prodotto']; }, () => { const a = ri(24, 58), b = ri(13, 39); return [`${a} + ${b} = ${a + b}`, 'somma']; }]).map((f) => f()), O = th([[['La differenza è 67.', '88 − 21', ['7 × 8', '45 : 5']], ['Il prodotto è 54.', '9 × 6', ['27 : 3', '30 + 27']], ['Il quoziente è 9.', '54 : 6', ['59 + 16', '62 − 24']]], [['La somma è 83.', '56 + 27', ['8 × 9', '64 : 8']], ['Il quoziente è 7.', '42 : 6', ['15 − 6', '7 × 7']], ['La differenza è 35.', '61 − 26', ['5 × 9', '20 + 13']]], [['Il prodotto è 48.', '6 × 8', ['32 : 4', '24 + 26']], ['La differenza è 29.', '75 − 46', ['4 × 7', '81 : 9']], ['La somma è 72.', '38 + 34', ['9 × 9', '90 − 13']]], [['Il quoziente è 8.', '72 : 9', ['4 × 4', '26 − 19']], ['La somma è 91.', '47 + 44', ['9 × 10', '99 − 9']], ['Il prodotto è 63.', '7 × 9', ['36 : 6', '80 − 16']]], [['La differenza è 46.', '92 − 46', ['5 × 8', '28 : 4']], ['Il prodotto è 56.', '8 × 7', ['40 + 15', '49 : 7']], ['Il quoziente è 6.', '48 : 8', ['23 − 16', '2 × 4']]]]);
      return { html: [
        part('Come si chiama il risultato? Cerchia.', () => E.map(([s, r], i) => voce(i, () => `<div style="flex:1 1 auto">${letta(s)}</div>` + choice(N4, r, { nw: 1, gap: 7, fs: 17, fact: { t: 'nome', s } }), { h: 60 }))),
        part('Di quale operazione parla la frase? Calcola e cerchia.', () => O.map(([s, r, x], i) => voce(i, () => `<div style="flex:1 1 auto">${text(s)}</div>` + scelta(r, x, i, { gap: 16, fact: { t: 'quale', s } }), { h: 62 }))),
        part('Scrivi una divisione. Poi cerchia il quoziente.', () => (note('per esempio 20 : 4 = 5: si cerchia il 5'), row([segna(320)], 8, 'padding-left:36px')))] };
    }
    if (lv === 2) {
      const a = ri(41, 90), b = ri(12, 38), q = ri(4, 9), d = until(() => { const x = ri(3, 9); return x !== q ? x : null; }), [d2, q2, r2] = until(() => { const x = ri(4, 9), y = ri(4, 9), z = ri(1, x - 1); return new Set([x, y, z, d, q]).size === 5 ? [x, y, z] : null; }), f = ri(4, 9), g = until(() => { const x = ri(6, 9); return x !== f ? x : null; });
      const tb = (names, vals) => tavola([names, vals.map((x) => `[${x}]`)], { nohead: 1, w: names.map(() => (names.length > 3 ? 116 : 132)), h: 46, h0: 32, hfs: 16, fact: { t: 'nomi', names, vals } });
      const L = [[`${a} − ${b} = ${a - b}`, ['minuendo', 'sottraendo', 'differenza'], [a, b, a - b]], [`${q * d} : ${d} = ${q}`, ['divisore', 'quoziente', 'dividendo'], [d, q, q * d]], [`${d2 * q2 + r2} : ${d2} = ${q2}, resto ${r2}`, ['quoziente', 'resto', 'dividendo', 'divisore'], [q2, r2, d2 * q2 + r2, d2]], [`${f} × ${g} = ${f * g}`, ['fattore', 'fattore', 'prodotto'], [f, g, f * g]]];
      return { html: [
        part('Scrivi ogni numero sotto il suo nome.', () => L.map(([s, n, v], i) => voce(i, () => { note(n.map((x, j) => `${x} ${v[j]}`).join(', ')); return `<div style="flex:1 1 auto">${letta(s, 19)}</div>` + tb(n, v).replace(/data-im-key/g, 'data-im-dato="1" data-im-key'); }, { h: 104, st: 'padding:8px 10px' }))),
        part(`Guarda la divisione c). Perché il resto non può essere ${d2 + 1}?`, () => (note(`perché il resto è sempre più piccolo del divisore, che qui è ${d2}`), lines(2)))] };
    }
    const Q = until(() => { const d = ri(4, 9), q = ri(4, 9), f = ri(6, 9), g = ri(6, 9), m = ri(41, 90), s = ri(15, 38), dv = ri(4, 9), qq = ri(4, 9), r = ri(1, 3); return m - s > 9 && d !== dv && f !== g && new Set([d * q, f * g, m, s, dv * qq + r]).size === 5 ? [[`Dividendo ${d * q}, divisore ${d}. Quoziente:`, q, 'quoziente'], [`Fattori ${f} e ${g}. Prodotto:`, f * g, 'prodotto'], [`Minuendo ${m}, sottraendo ${s}. Differenza:`, m - s, 'differenza'], [`Quoziente ${qq}, divisore ${dv}, resto ${r}. Dividendo:`, qq * dv + r, 'dividendo']] : null; });
    const [x, y] = th([[5, 6], [4, 9], [3, 8], [7, 8], [6, 9]]), [x2, y2] = th([[2, 12], [4, 6], [5, 9], [3, 7], [4, 7]]);
    return { html: [
      part('Leggi i nomi e trova il numero.', () => Q.map(([t, k, n], i) => voce(i, () => (note(`${n} ${k}`), `<div style="flex:1 1 auto">${text(t)}</div>` + box(String(k), { w: 70, fact: { t: 'trova', s: t } })), { h: 60 }))),
      part('Trova i due numeri.', () => [[`La somma è ${x + y}, il prodotto è ${x * y}.`, x, y], [`La differenza è ${y2 - x2}, il prodotto è ${x2 * y2}.`, x2, y2]].map(([t, a, b], i) => voce(i, () => (note(`${a} e ${b}`), `<div style="flex:1 1 auto">${text(t)}</div>` + box(String(a), { w: 58, fact: { t: 'coppia', s: t, a, b } }) + text('e') + box(String(b), { w: 58 })), { h: 62 }))),
      part('Scrivi tu un indizio con le parole divisore e resto. Scrivi anche la soluzione.', () => (note('per esempio: dividendo 17, divisore 5; quoziente 3, resto 2'), lines(2)))] };
  },
};

PAGES['G3-175'] = {
  mode: 'numeri-grandi', title: 'Problemi con i numeri grandi e lo schema a barre',
  how: { 1: 'Lo schema fa vedere il problema: due parti e il totale, oppure una barra più lunga e una più corta. Il bambino cerca prima il punto di domanda.', 2: 'Il bambino disegna due barre, una sotto l’altra, e scrive i numeri che conosce. Il punto di domanda va dove manca un numero.', 3: 'La parola «meno» non vuol dire sempre sottrazione: il bambino si chiede chi ha di più. In un problema c’è un dato che non serve.' },
  know: { 3: 'Un dato che non serve per rispondere si chiama dato superfluo.' },
  talk: { 1: 'Che cosa mostra la parte tratteggiata?', 2: 'Come avete deciso quale barra è più lunga?', 3: 'Quale parola del testo può ingannare?' },
  fn(lv) {
    if (lv === 1) {
      const A = th([['Una cooperativa ha raccolto 3.090 kg di mele e 1.340 kg di pere. Quanti chilogrammi di frutta ha raccolto in tutto?', 'mele', 'pere', 3090, 1340, 'kg'], ['Un acquedotto porta 2.450 litri di acqua al mattino e 1.820 litri alla sera. Quanti litri porta in tutto?', 'mattino', 'sera', 2450, 1820, 'litri'], ['Una libreria ha 4.160 libri per adulti e 1.250 libri per bambini. Quanti libri ha in tutto?', 'adulti', 'bambini', 4160, 1250, 'libri'], ['Al frantoio arrivano 2.780 kg di olive verdi e 1.410 kg di olive nere. Quanti chilogrammi di olive arrivano in tutto?', 'verdi', 'nere', 2780, 1410, 'kg'], ['Un vivaio ha 1.930 tulipani e 1.240 viole. Quanti fiori ha in tutto?', 'tulipani', 'viole', 1930, 1240, 'fiori']]);
      const B = th([['Il monte Olmo è alto 1.600 m. Il monte Pino è 380 m più basso. Quanto è alto il monte Pino?', 'Olmo', 'Pino', 1600, 380, 'm'], ['La torre di Valfiorita ha 1.250 mattoni sul lato nord. Il lato sud ne ha 330 in meno. Quanti mattoni ha il lato sud?', 'nord', 'sud', 1250, 330, 'mattoni'], ['Una strada è lunga 2.700 m. Un sentiero è 850 m più corto. Quanto è lungo il sentiero?', 'strada', 'sentiero', 2700, 850, 'm'], ['Il primo film ha avuto 3.500 spettatori. Il secondo film ne ha avuti 940 in meno. Quanti spettatori ha avuto il secondo film?', 'primo', 'secondo', 3500, 940, 'spettatori'], ['Un camion pesa 7.200 kg. Un furgone pesa 4.600 kg in meno. Quanto pesa il furgone?', 'camion', 'furgone', 7200, 4600, 'kg']]);
      const sw = th([0, 1, 1, 0, 1]);
      return { html: [
        part('Guarda lo schema. Che cosa cerchiamo? Calcola.', () => [
          () => prob(sw, A[0], () => [X.barre([[A[1], A[3], nf(A[3])], [A[2], A[4], nf(A[4])]], { tot: '?', w: 600 }), opera(`${nf(A[3])} + ${nf(A[4])}`, nf(A[3] + A[4]), A[5])], { h: 236, gap: 12 }),
          () => prob(1 - sw, B[0], () => [X.barre([[B[1], B[3], nf(B[3])], [B[2], B[3] - B[4], '?']], { diff: `${nf(B[4])}`, w: 600 }), opera(`${nf(B[3])} − ${nf(B[4])}`, nf(B[3] - B[4]), B[5])], { h: 236, gap: 12 })][sw ? 'reverse' : 'slice']().map((f) => f()), { gap: 12 }),
        part('In quale problema cerchiamo il totale? Cerchia.', () => (note(`problema ${sw ? 'b)' : 'a)'}`), choice(['a)', 'b)'], sw ? 'b)' : 'a)', { nokey: 1, minW: 60, gap: 18, fact: { t: 'parte' } })))] };
    }
    if (lv === 2) {
      const A = th([['Una bicicletta costa 520 €: costa 60 € in più di un monopattino. Quanto costa il monopattino?', 'bicicletta', 'monopattino', 520, 60, '−', '€'], ['Un armadio pesa 145 kg: pesa 70 kg in più di un tavolo. Quanto pesa il tavolo?', 'armadio', 'tavolo', 145, 70, '−', 'kg'], ['Un treno porta 830 persone: 250 persone in più di un traghetto. Quante persone porta il traghetto?', 'treno', 'traghetto', 830, 250, '−', 'persone'], ['Un museo ha 1.460 quadri: 380 in più di una galleria. Quanti quadri ha la galleria?', 'museo', 'galleria', 1460, 380, '−', 'quadri'], ['Una giostra per il parco costa 2.900 €: costa 700 € in più di uno scivolo. Quanto costa lo scivolo?', 'giostra', 'scivolo', 2900, 700, '−', '€']]);
      const B = th([['Borgo Pino ha 1.480 abitanti, Borgo Olmo ne ha 1.230. Quanti abitanti in più ha Borgo Pino?', 1480, 1230, 'abitanti'], ['La biblioteca di Valfiorita ha 3.750 libri, quella di Ponte Alto ne ha 2.300. Quanti libri in più ha Valfiorita?', 3750, 2300, 'libri'], ['Il lago blu è lungo 2.640 m, il lago verde è lungo 1.520 m. Di quanti metri è più lungo il lago blu?', 2640, 1520, 'm'], ['Sabato la fiera ha 4.380 visitatori, domenica ne ha 5.690. Quanti visitatori in più ci sono domenica?', 5690, 4380, 'visitatori'], ['Il primo campo dà 1.970 kg di grano, il secondo ne dà 1.340. Quanti chilogrammi in più dà il primo campo?', 1970, 1340, 'kg']]);
      return { html: [part('Disegna lo schema a barre. Poi calcola.', () => [
        prob(0, A[0], () => { note(`schema: ${A[1]} ${nf(A[3])}, ${A[2]} …, differenza ${nf(A[4])}`); return [draw(600, 116, '', { st: 'border-radius:8px' }), opera(`${nf(A[3])} − ${nf(A[4])}`, nf(A[3] - A[4]), A[6])]; }, { h: 262, gap: 12 }),
        prob(1, B[0], () => { note(`schema: due barre, ${nf(B[1])} e ${nf(B[2])}; la parte che manca è la differenza`); return [draw(600, 116, '', { st: 'border-radius:8px' }), opera(`${nf(B[1])} − ${nf(B[2])}`, nf(B[1] - B[2]), B[3])]; }, { h: 262, gap: 12 })], { gap: 12 }),
      part('Quale parola ti ha aiutato a disegnare? Racconta.', () => (note('per esempio «in più di»: la prima barra è più lunga; «in più»: cerco la differenza'), lines(2)))] };
    }
    const A = th([['Sabato il museo ha avuto 3.890 visitatori, domenica 290 in più. Quanti visitatori ha avuto domenica?', '+', 3890, 290, 'visitatori'], ['Una pista è lunga 1.750 m. Un’altra pista è 480 m più lunga. Quanto è lunga la seconda pista?', '+', 1750, 480, 'm'], ['In inverno il rifugio ha avuto 960 ospiti, in estate 1.370 in più. Quanti ospiti ha avuto in estate?', '+', 1370, 960, 'ospiti'], ['Una fabbrica ha fatto 2.640 piatti lunedì e 180 in più martedì. Quanti piatti ha fatto martedì?', '+', 2640, 180, 'piatti'], ['Nel 2024 il paese aveva 5.280 alberi. Oggi ne ha 640 in più. Quanti alberi ha oggi?', '+', 5280, 640, 'alberi']]);
    const B = th([['Stasera ci sono 4.930 spettatori: sono 700 in meno della settimana scorsa. Quanti erano la settimana scorsa?', 4930, 700, 'spettatori'], ['Un camion porta 3.250 kg di sabbia: sono 900 kg in meno di ieri. Quanti chilogrammi ha portato ieri?', 3250, 900, 'kg'], ['Oggi il porto ha 1.420 container: sono 350 in meno di ieri. Quanti erano ieri?', 1420, 350, 'container'], ['Quest’anno la cantina ha 2.780 bottiglie: sono 460 in meno dell’anno scorso. Quante erano l’anno scorso?', 2780, 460, 'bottiglie'], ['Il sentiero nuovo è lungo 1.850 m: è 270 m più corto del sentiero vecchio. Quanto è lungo il sentiero vecchio?', 1850, 270, 'm']]);
    const C = th([['Alla corsa partono 1.250 persone. La corsa è lunga 10 km. Arrivano in 1.180. Quante persone si fermano prima?', 1250, 1180, 'persone', 'la corsa è lunga 10 km'], ['Un teatro ha 1.460 posti e 12 porte. Stasera sono occupati 1.320 posti. Quanti posti sono liberi?', 1460, 1320, 'posti', '12 porte'], ['Una nave porta 2.350 persone. Viaggia per 6 giorni. Al primo porto scendono 1.200 persone. Quante restano sulla nave?', 2350, 1200, 'persone', '6 giorni'], ['Un fornaio ha 1.500 g di farina e 4 uova. Usa 850 g di farina. Quanti grammi di farina restano?', 1500, 850, 'g', '4 uova'], ['Una scuola ha 1.680 matite e 25 classi. Usa 940 matite. Quante matite restano?', 1680, 940, 'matite', '25 classi']]);
    const [i1, i2] = th([[1250, 400], [2600, 800], [3400, 1500], [1900, 600], [4500, 1200]]);
    return { html: [
      part('Più o meno? Pensa, poi scrivi l’operazione.', () => [prob(0, A[0], () => [opera(`${nf(A[2])} + ${nf(A[3])}`, nf(A[2] + A[3]), A[4])], { gap: 9 }), prob(1, B[0], () => [opera(`${nf(B[1])} + ${nf(B[2])}`, nf(B[1] + B[2]), B[3])], { gap: 9 })]),
      part('Un dato non serve. Sottolinealo. Poi risolvi.', () => prob(null, C[0], () => { note(`non serve: ${C[4]}`); return [opera(`${nf(C[1])} − ${nf(C[2])}`, nf(C[1] - C[2]), C[3])]; }, { gap: 9 })),
      part(`Inventa un problema per ${nf(i1)} − ${nf(i2)}. Poi rispondi.`, () => { note(`per esempio: un camion porta ${nf(i1)} kg di mele, ne scarica ${nf(i2)} kg; quanti ne restano? ${nf(i1 - i2)}`); return [lines(3), row([text('Risposta'), box(nf(i1 - i2), { w: 90, fact: { t: 'giusto', s: `${nf(i1)} − ${nf(i2)}` } })], 10)]; })] };
  },
};
module.exports = { PAGES };
void read; void lab; void eq; void K; void T; void W; void cols;

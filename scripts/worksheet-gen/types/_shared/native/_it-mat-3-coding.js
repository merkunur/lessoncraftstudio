/**
 * _it-mat-3-coding.js (batch it-mat-3, classe terza): G3-998 points of view on the plan of a square · G3-210 write and mend a program for the robot ·
 * G3-197 the loop «ripeti … volte». Columns and rows of the grid are counted from 0, row 0 stands on top.
 */
'use strict';
const P3 = require('./_it-mat-3-parti.js'), X = require('./_it-mat-3-disegni.js');
const { K, V, th, mid, voce, nome, segna, vf, giro } = P3;
const { T, W, part, cols, col, row, text, box, choice, note, card, svg, tx, fact, lines, until, ri, pick } = K;
const PAGES = {}, INK = T.ink, { corri, dentro, comando } = X;

/* ------------------------------------------------------------------ G3-998: buildings on N, E, S, O; the four children stand between them and the fountain */
const POS = ['N', 'E', 'S', 'O'], LATO = { destra: { N: 'O', E: 'N', S: 'E', O: 'S' }, sinistra: { N: 'E', E: 'S', S: 'O', O: 'N' }, dietro: { N: 'S', E: 'O', S: 'N', O: 'E' }, spalle: { N: 'N', E: 'E', S: 'S', O: 'O' } };
/** a = a building seen from a place: what stands on the right of the child who stands at p and looks at the fountain */
const vede = (E, p, side) => E[LATO[side][p]];
const TETTO = { scuola: '#F2A25C', municipio: '#8FB7DE', biblioteca: '#C9B3DD', parco: '#A7CE9B', museo: '#F2D27A', teatro: '#F2B8CC' };
function piazza(E, C, o = {}) {
  const w = 430, h = 332, R = (x, y, ww, hh, n) => `<rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="6" fill="${TETTO[n]}" stroke="${INK}" stroke-width="2.2"/>` + (n === 'parco' ? [0.16, 0.84].map((k) => (ww > hh ? `<circle cx="${x + ww * k}" cy="${y + hh / 2}" r="11" fill="#5E9A54" stroke="${INK}" stroke-width="1.6"/>` : `<circle cx="${x + ww / 2}" cy="${y + hh * k}" r="11" fill="#5E9A54" stroke="${INK}" stroke-width="1.6"/>`)).join('') : '') + (ww > hh ? tx(x + ww / 2, y + hh / 2 + 6, n, 17) : `<g transform="rotate(-90 ${x + ww / 2} ${y + hh / 2})">${tx(x + ww / 2, y + hh / 2 + 6, n, 17)}</g>`);
  const P = { N: [215, 92], E: [306, 166], S: [215, 240], O: [124, 166] }, A = { N: 180, E: 270, S: 0, O: 90 };
  let b = `<rect x="58" y="50" width="314" height="232" fill="#F6F1E7" stroke="#CFC6B6" stroke-width="1.6"/>` + R(132, 6, 166, 40, E.N) + R(376, 86, 40, 160, E.E) + R(132, 286, 166, 40, E.S) + R(14, 86, 40, 160, E.O);
  b += `<circle cx="215" cy="166" r="30" fill="#BFE1F2" stroke="#4A86B5" stroke-width="3"/><circle cx="215" cy="166" r="11" fill="#FFFFFF" stroke="#4A86B5" stroke-width="2.4"/>` + tx(215, 214, 'fontana', 15);
  for (const p of POS) if (C[p]) { const [x, y] = P[p]; b += `<g transform="rotate(${A[p]} ${x} ${y})"><path d="M${x} ${y - 21} l7 11 h-14 Z" fill="${X.RED}"/></g><circle cx="${x}" cy="${y}" r="11" fill="#FFF3C4" stroke="${INK}" stroke-width="2"/>` + tx(p === 'N' ? x + 18 : x, y + (p === 'N' ? 5 : p === 'S' ? 28 : 28), C[p], 16, p === 'N' ? { a: 'start' } : {}); K.page().printed.push(C[p]); }
  return svg(w, h, b, { fact: { t: 'piazza', E, C }, px: o.px || 400 });
}
const PZ = [[{ N: 'scuola', E: 'biblioteca', S: 'municipio', O: 'parco' }, { N: 'Amir', E: 'Emma', S: 'Sofia', O: 'Chen' }], [{ N: 'museo', E: 'parco', S: 'scuola', O: 'teatro' }, { N: 'Giulia', E: 'Omar', S: 'Lorenzo', O: 'Aisha' }], [{ N: 'municipio', E: 'teatro', S: 'parco', O: 'scuola' }, { N: 'Ioana', E: 'Mattia', S: 'Aurora', O: 'Edoardo' }], [{ N: 'biblioteca', E: 'scuola', S: 'museo', O: 'municipio' }, { N: 'Tommaso', E: 'Blessing', S: 'Leonardo', O: 'Emma' }], [{ N: 'parco', E: 'municipio', S: 'teatro', O: 'biblioteca' }, { N: 'Sofia', E: 'Andrei', S: 'Ginevra', O: 'Amir' }]];
const dalla = (n) => K.pre('davanti a', n === 'parco' || n === 'municipio' || n === 'museo' || n === 'teatro' ? 'il ' + n : 'la ' + n).replace('davanti a', 'davanti a');
const con = (n) => (/^(parco|municipio|museo|teatro)$/.test(n) ? 'il ' : 'la ') + n;
PAGES['G3-998'] = {
  mode: 'vista', title: 'Da dove guardi? Punti di vista sulla piazza',
  how: { 1: 'La punta rossa mostra dove guarda il bambino: tutti guardano la fontana.', 2: 'Il bambino gira il foglio finché la persona del disegno guarda in avanti come lui. Poi alza la mano destra.', 3: 'Prima il bambino risponde senza girare il foglio, poi lo gira per controllare.' },
  know: 'La destra e la sinistra dipendono da chi guarda: chi sta di fronte a te ha la sua destra dalla parte della tua sinistra.', talk: { 1: 'Chi vede la fontana e dietro la fontana un altro bambino?', 2: 'Per chi la destra è dalla stessa parte della tua?', 3: 'Come spieghi la strada a qualcuno che ti sta di fronte?' },
  fn(lv) {
    const [E, C] = th(PZ), B = POS.map((p) => E[p]), who = (p) => C[p], q = (i, s, r, o = {}) => voce(i, () => { note(r); return `<div style="flex:1 1 auto">${text(s, { w: 250 })}</div>` + choice(o.opts || giro(r, B.filter((x) => x !== r && x !== o.no), i === 3 ? 0 : (i + V()) % 4), r, { nokey: 1, nw: 1, gap: 8, fs: 17, fact: o.fact }); }, { h: 58 });
    const map = card(mid(piazza(E, C, { px: lv === 1 ? 392 : 380 }), 'width:100%'), { st: 'padding:8px' });
    const ask = (p, side, i) => { const r = vede(E, p, side), s = side === 'dietro' ? `Che cosa vede ${who(p)} dietro la fontana?` : `Che cosa c’è alla ${side} di ${who(p)}?`; return q(i, s, r, { no: E[p], fact: { t: 'vista', p, side } }); };
    if (lv === 1) {
      const L = th([[['S', 'dietro'], ['N', 'dietro'], ['O', 'dietro'], ['S', 'destra']], [['O', 'dietro'], ['S', 'dietro'], ['N', 'dietro'], ['S', 'sinistra']], [['E', 'dietro'], ['N', 'dietro'], ['S', 'dietro'], ['S', 'destra']], [['N', 'dietro'], ['E', 'dietro'], ['S', 'dietro'], ['S', 'sinistra']], [['S', 'dietro'], ['O', 'dietro'], ['E', 'dietro'], ['S', 'destra']]]);
      return { html: [part('Quattro bambini guardano la fontana. Osserva la piazza dall’alto.', () => map), part('Rispondi: cerchia.', () => L.map(([p, s], i) => ask(p, s, i)), { gap: 8 })] };
    }
    if (lv === 2) {
      const L = th([[['N', 'destra'], ['O', 'sinistra'], ['E', 'destra']], [['O', 'destra'], ['N', 'sinistra'], ['E', 'sinistra']], [['E', 'sinistra'], ['N', 'destra'], ['O', 'destra']], [['N', 'sinistra'], ['E', 'destra'], ['O', 'sinistra']], [['O', 'destra'], ['E', 'sinistra'], ['N', 'destra']]]), chi = th([['N', 'sinistra'], ['S', 'destra'], ['S', 'sinistra'], ['O', 'destra'], ['S', 'destra']]), cosa = vede(E, chi[0], chi[1]);
      return { html: [part('Tutti guardano la fontana. Mettiti al posto di ogni bambino.', () => map), part('Rispondi: cerchia.', () => [...L.map(([p, s], i) => ask(p, s, i)), voce(3, () => { note(who(chi[0])); return `<div style="flex:1 1 auto">${text(`Chi ha ${con(cosa)} alla sua ${chi[1]}?`, { w: 250 })}</div>` + choice(giro(who(chi[0]), POS.filter((p) => p !== chi[0]).map(who).slice(0, 2), 0), who(chi[0]), { nokey: 1, nw: 1, gap: 8, fs: 17, fact: { t: 'chi', cosa, side: chi[1] } }); }, { h: 58 })], { gap: 8 })] };
    }
    const F = th([[['destra', 'S', 'N', 'x'], ['E', 'destra', 'N'], ['O', 'destra', 'N']], [['sinistra', 'E', 'O', 'x'], ['N', 'destra', 'E'], ['S', 'sinistra', 'O']], [['E', 'destra', 'S'], ['destra', 'N', 'S', 'x'], ['O', 'sinistra', 'N']], [['S', 'destra', 'O'], ['O', 'destra', 'S'], ['destra', 'O', 'E', 'x']], [['sinistra', 'S', 'N', 'x'], ['N', 'sinistra', 'O'], ['E', 'sinistra', 'S']]]);
    const [da, gira] = th([['S', 'sinistra'], ['N', 'destra'], ['O', 'sinistra'], ['E', 'destra'], ['N', 'sinistra']]), meta = vede(E, da, gira);
    return { html: [part('Tutti guardano la fontana. Osserva la piazza.', () => map), part('Vero o falso? Poi gira il foglio e controlla.', () => F.map((f, i) => voce(i, () => {
      let s, yes; if (f[3]) { yes = V() % 2 === 1; const op = (f[0] === 'destra') === yes ? 'sinistra' : 'destra'; s = `Quello che è a ${f[0]} per ${who(f[1])} è a ${op} per ${who(f[2])}.`; } else { s = `${E[f[2]] === 'parco' || con(E[f[2]])[0] === 'i' ? 'Il' : 'La'} ${E[f[2]]} è alla ${f[1]} di ${who(f[0])}.`; yes = vede(E, f[0], f[1]) === E[f[2]]; }
      return `<div style="flex:1 1 auto">${text(s, { fs: 17 })}</div>` + vf(yes, { fact: f[3] ? { t: 'opposti', a: f[1], b: f[2] } : { t: 'vfv', p: f[0], side: f[1], cosa: E[f[2]] } }); }, { h: 50 })), { gap: 8 }),
    part(`${who(da)} vuole andare ${K.pre('a', con(meta))}. Completa.`, () => { note(`gira a ${gira}`); return card(row([text('Va avanti fino alla fontana, gira a'), choice(th([1, 1, 0, 0, 0]) ? ['sinistra', 'destra'] : ['destra', 'sinistra'], gira, { nokey: 1, nw: 1, gap: 8, fact: { t: 'gira', da, meta } }), text('e poi va avanti.')], 10), { h: 56 }); })] };
  },
};
void dalla;

/* ------------------------------------------------------------------ the robot: programs, runs, repairs */
const NASO = { N: 'in su', E: 'a destra', S: 'in giù', O: 'a sinistra' }, dire = (P) => P.map(comando).join(', ');
const partenza = ([c, r, d]) => `colonna ${c}, riga ${r}, naso ${NASO[d]}`;
/** the end of a program: boxes for column and row */
const arrivo = (e, f) => { note(`colonna ${e.c}, riga ${e.r}`); return row([text('Arriva: colonna'), box(String(e.c), { w: 46, fact: { t: 'arriva', ...f, w: 'c' } }), text('riga'), box(String(e.r), { w: 46, fact: { t: 'arriva', ...f, w: 'r' } })], 8); };
const corsa = (i, C, R, s, st, P, o = {}) => voce(i, () => { const e = corri(st, P); if (!dentro(e.via, C, R)) throw new Error('it-mat-3 robot outside ' + JSON.stringify([st, P])); return `<div style="display:flex;flex-direction:column;gap:8px;flex:1 1 auto"><div style="display:flex;gap:22px;align-items:center">${X.robot(C, R, s, { robot: st, dato: { st } })}${o.blocchi || X.programma(P, 168)}</div>${arrivo(e, { C, R, st, P })}</div>`; }, { h: o.h || 220, top: 1 });
/** one program for a target: fewest commands (breadth first over the cells, with walls) */
function via(st, end, C, R, walls) { const bad = (c, r) => c < 0 || r < 0 || c >= C || r >= R || walls.some((w) => w[0] === c && w[1] === r); let Q0 = [[st, []]]; const seen = new Set([st.join()]); while (Q0.length) { const N = []; for (const [[c, r, d], P] of Q0) { if (c === end[0] && r === end[1]) return P; const add = (s, p) => { if (!seen.has(s.join())) { seen.add(s.join()); N.push([s, [...P, p]]); } }; if (typeof P[P.length - 1] !== 'number') { let [x, y] = [c, r]; for (let n = 1; ; n++) { x += { N: 0, E: 1, S: 0, O: -1 }[d]; y += { N: -1, E: 0, S: 1, O: 0 }[d]; if (bad(x, y)) break; add([x, y, d], n); } } if (![P[P.length - 1], P[P.length - 2]].every((q) => q === 'D' || q === 'G')) { const o = 'NESO', k = o.indexOf(d); add([c, r, o[(k + 1) % 4]], 'D'); add([c, r, o[(k + 3) % 4]], 'G'); } } Q0 = N; } return null; }
const passa = (P, st, C, R, walls, end) => { const e = corri(st, P); return dentro(e.via, C, R) && !e.via.some(([c, r]) => walls.some((w) => w[0] === c && w[1] === r)) && e.c === end[0] && e.r === end[1]; };
const righe = (n, w = 176) => col(Array.from({ length: n }, (_, i) => row([text(`${i + 1}`, { w: 16, fs: 16 }), segna(w - 22, 30)], 6)), 3);
const META = [['toys/ball', 'la palla'], ['fruits/apple', 'la mela'], ['toys/kite', 'l’aquilone'], ['classroom/book', 'il libro'], ['classroom/backpack', 'lo zaino']];
/** repairs: every single change of one command that brings the robot to the target */
const ripara = (P, st, C, R, end) => { const out = []; P.forEach((p, i) => { const A = typeof p === 'number' ? [1, 2, 3, 4, 5, 6].filter((x) => x !== p) : [p === 'D' ? 'G' : 'D']; for (const x of A) { const Q = P.slice(); Q[i] = x; if (passa(Q, st, C, R, [], end)) out.push([i, x]); } }); return out; };
PAGES['G3-210'] = {
  mode: 'programma', title: 'Coding classe terza: programmo e correggo il robot',
  how: { 1: 'Colonne e righe si contano da 0, dall’angolo in alto a sinistra. «Gira» cambia solo la direzione: il robot resta nella stessa casella.', 2: 'Il robot non passa sulle caselle grigie. È giusto ogni programma che porta alla meta.', 3: 'Il bambino segue il programma con un dito, un comando alla volta, finché trova l’errore.' },
  know: 'Destra e sinistra sono quelle del robot. La punta rossa è il suo naso.', need: { 1: 'Un gettone o una gomma da muovere sulla griglia.' }, talk: { 1: 'In quale direzione guarda il robot alla fine?', 2: 'Il tuo programma è più corto o più lungo di quello di un’altra coppia?', 3: 'Come hai trovato il comando sbagliato?' },
  fn(lv) {
    if (lv === 1) {
      const L = th([[[[5, 1, 'O'], [3, 'G', 1, 'D', 2]], [[1, 1, 'E'], [4, 'D', 1, 'D', 2]]], [[[0, 3, 'E'], [2, 'G', 3, 'D', 3]], [[6, 0, 'S'], [2, 'D', 4, 'G', 2]]], [[[2, 4, 'N'], [3, 'D', 4, 'D', 2]], [[6, 3, 'O'], [5, 'D', 2, 'D', 1]]], [[[6, 4, 'N'], [2, 'G', 3, 'G', 1]], [[1, 0, 'S'], [3, 'G', 4, 'G', 1]]], [[[4, 0, 'S'], [4, 'D', 2, 'D', 3]], [[0, 2, 'E'], [5, 'G', 2, 'G', 4]]]]);
      return { html: [part('Segui il programma con il dito. In quale casella arriva il robot?', () => L.map(([st, P], i) => corsa(i, 7, 5, 32, st, P, { h: 226 }))), part('Guarda il robot b): da che parte guarda alla fine? Cerchia.', () => { const e = corri(...L[1]); note(NASO[e.d]); return choice(['in su', 'in giù', 'a destra', 'a sinistra'], NASO[e.d], { nokey: 1, gap: 16, fact: { t: 'nasofine', st: L[1][0], P: L[1][1] } }); }), part('Quante caselle avanti va in tutto ogni robot?', () => cols(L.map(([, P], i) => voce(i, () => { const N = P.filter((x) => typeof x === 'number'), k = N.reduce((x, y) => x + y, 0); note(`${N.join(' + ')} = ${k}`); return text(`robot ${'ab'[i]})`) + box(String(k), { w: 52, fact: { t: 'passi', P } }) + text('caselle'); }, { h: 54 })), 2))] };
    }
    if (lv === 2) {
      const [st, end, walls, m] = th([[[1, 2, 'E'], [6, 5], [[1, 5], [6, 4], [2, 1], [6, 0], [2, 3], [5, 2]], 0], [[0, 0, 'S'], [7, 3], [[0, 4], [3, 3], [5, 1], [7, 1], [2, 0], [4, 5]], 1], [[6, 5, 'N'], [1, 1], [[6, 1], [3, 5], [2, 3], [4, 2], [1, 3], [3, 0]], 2], [[7, 1, 'O'], [2, 5], [[2, 1], [5, 4], [3, 3], [7, 4], [1, 4], [4, 0]], 3], [[1, 5, 'E'], [6, 1], [[6, 5], [2, 3], [5, 2], [1, 1], [3, 0], [7, 3]], 4]]), P = via(st, end, 8, 6, walls), [pic, nm] = META[m];
      const [s2, e2, m2] = th([[[4, 0, 'O'], [1, 3], 3], [[0, 3, 'N'], [3, 0], 0], [[5, 3, 'N'], [2, 1], 4], [[1, 0, 'E'], [4, 3], 1], [[3, 3, 'O'], [0, 1], 2]]), P2 = via(s2, e2, 6, 4, []);
      return { html: [part(`Scrivi il programma: il robot va ${K.pre('a', nm)}. Le caselle grigie sono chiuse.`, () => { note(`per esempio: ${dire(P)}; è giusto ogni programma che arriva alla meta`); return card(row([X.robot(8, 6, 43, { robot: st, walls, pics: [[...end, pic]], dato: { st, end, walls } }), righe(7, 224)], 24), { h: 304, st: 'padding:10px 14px' }); }), part(`Adesso il robot va ${K.pre('a', META[m2][1])}. Qual è il programma più corto che trovi?`, () => { note(`per esempio: ${dire(P2)}`); return card(row([X.robot(6, 4, 43, { robot: s2, pics: [[...e2, META[m2][0]]], dato: { st: s2, end: e2, walls: [] } }), righe(4, 300)], 28), { h: 214, st: 'padding:10px 14px' }); })] };
    }
    const [st, A, B, a, b] = th([[[3, 4, 'O'], [0, 3], [3, 2], 2, 1], [[0, 0, 'E'], [4, 1], [2, 3], 0, 3], [[6, 0, 'S'], [5, 3], [2, 2], 4, 0], [[1, 4, 'N'], [2, 1], [5, 2], 1, 2], [[6, 4, 'O'], [2, 3], [4, 0], 3, 4]]), P1 = via(st, A, 7, 5, []), e1 = corri(st, P1), P2 = via([e1.c, e1.r, e1.d], B, 7, 5, []);
    const E = until(() => { const s = [ri(0, 6), ri(0, 4), pick(['N', 'E', 'S', 'O'])], Q = [ri(1, 4), pick(['D', 'G']), ri(1, 3), pick(['D', 'G']), ri(1, 4)], e = corri(s, Q); if (!dentro(e.via, 7, 5) || (e.c === s[0] && e.r === s[1])) return null; const i = [1, 2, 3, 4, 0][V() - 1], wrong = Q.slice(); wrong[i] = typeof Q[i] === 'number' ? pick([1, 2, 3, 4, 5].filter((x) => x !== Q[i])) : Q[i] === 'D' ? 'G' : 'D'; const w = corri(s, wrong); if (!dentro(w.via, 7, 5) || (w.c === e.c && w.r === e.r)) return null; const fix = ripara(wrong, s, 7, 5, [e.c, e.r]); return fix.length === 1 && Math.abs(e.c - s[0]) + Math.abs(e.r - s[1]) > 2 ? { s, Q, wrong, i, end: [e.c, e.r] } : null; }, 'errore'), m = th([1, 4, 0, 2, 3]);
    return { html: [part(`Scrivi un solo programma: prima ${K.pre('a', META[a][1])}, poi ${K.pre('a', META[b][1])}.`, () => { note(`per esempio: ${dire([...P1, ...P2])}`); return card(row([X.robot(7, 5, 42, { robot: st, pics: [[...A, META[a][0]], [...B, META[b][0]]], dato: { st, tappe: [A, B] } }), col([righe(8, 280)])], 26), { h: 286, st: 'padding:8px 14px' }); }),
      part(`Un comando è sbagliato: il robot non arriva ${K.pre('a', META[m][1])}. Trovalo e correggi.`, () => { note(`comando ${E.i + 1}: ${comando(E.wrong[E.i])} → ${comando(E.Q[E.i])}`); return card(row([X.robot(7, 5, 34, { robot: E.s, pics: [[...E.end, META[m][0]]], dato: { st: E.s, end: E.end, wrong: E.wrong, Q: E.Q } }), X.programma(E.wrong, 158), col([text('Comando sbagliato:', { fs: 17 }), row([text('numero'), box(String(E.i + 1), { w: 46, fact: { t: 'errore', st: E.s, P: E.wrong, end: E.end } })], 8), text('Comando giusto:', { fs: 17 }), segna(140)], 9)], 18), { h: 226, st: 'padding:8px 12px' }); })] };
  },
};

/* ------------------------------------------------------------------ G3-197 */
const srotola = (n, B) => Array.from({ length: n }, () => B).flat();
/** the line that the robot leaves; for the choice between drawings */
const traccia = (P, o = {}) => { const e = corri([0, 0, o.d || 'E'], P), xs = e.via.map((p) => p[0]), ys = e.via.map((p) => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), s = o.s || 17, w = (Math.max(...xs) - x0) * s + 16, h = (Math.max(...ys) - y0) * s + 16; return svg(w, h, `<polyline points="${e.via.map(([x, y]) => `${8 + (x - x0) * s},${8 + (y - y0) * s}`).join(' ')}" fill="none" stroke="${X.RED}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>` + e.via.map(([x, y]) => `<circle cx="${8 + (x - x0) * s}" cy="${8 + (y - y0) * s}" r="2.4" fill="${INK}"/>`).join('')); };
PAGES['G3-197'] = {
  mode: 'ciclo', title: 'Coding: il ciclo «ripeti» con il robot',
  how: { 1: 'Il bambino cerca il pezzo che torna sempre uguale e conta quante volte torna.', 2: '«Ripeti» fa ripetere tutti i comandi scritti dentro il blocco, nello stesso ordine.', 3: 'Per contare i blocchi: «ripeti» conta come un blocco, e ogni comando dentro conta come un blocco.' },
  know: 'Un ciclo rende il programma più corto: il robot fa le stesse mosse.', talk: { 1: 'Quali azioni ripeti ogni mattina?', 2: 'Che cosa succede se scrivi «ripeti 2 volte»?', 3: 'Quando conviene usare «ripeti»? Quando non serve?' },
  fn(lv) {
    if (lv === 1) {
      const L = th([[[[5, 1, 'O'], [3, 'G', 3]], [[2, 4, 'E'], [2, 'G', 3]]], [[[0, 3, 'N'], [2, 'D', 4]], [[4, 0, 'S'], [3, 'D', 2]]], [[[1, 0, 'E'], [3, 'D', 4]], [[5, 4, 'O'], [5, 'D', 2]]], [[[4, 4, 'N'], [3, 'G', 2]], [[0, 0, 'S'], [3, 'G', 4]]], [[[1, 2, 'E'], [4, 'G', 1]], [[3, 0, 'S'], [4, 'D', 2]]]]);
      const S = th([[[3, [1, 'D']], [2, [4, 'G']], [4, [2]]], [[4, [2, 'G']], [3, [1]], [2, [3, 'D']]], [[2, [5, 'D']], [4, [1, 'G']], [3, [3]]], [[3, [2, 'D']], [4, [3]], [2, [1, 'G']]], [[4, [1, 'D']], [2, [3, 'G']], [3, [2]]]]);
      return { html: [part('Segui il programma. In quale casella arriva il robot?', () => cols(L.map(([st, P], i) => voce(i, () => { const e = corri(st, P); if (!dentro(e.via, 6, 5)) throw new Error('it-mat-3 G3-197 outside'); return `<div style="display:flex;flex-direction:column;gap:7px;align-items:center;flex:1 1 auto">${X.robot(6, 5, 29, { robot: st, dato: { st } })}${X.programma(P, 168)}${arrivo(e, { C: 6, R: 5, st, P })}</div>`; }, { h: 346, top: 1, st: 'padding:8px 6px;gap:0' })), 2)),
        part('Lo stesso programma, più corto. Quante volte?', () => S.map(([n, B], i) => voce(i, () => { note(`ripeti ${n} volte: ${dire(B)}`); return `<div style="flex:1 1 auto">${text(dire(srotola(n, B)), { fs: 17, w: 310 })}</div>` + row([text('ripeti', { fs: 17 }), box(String(n), { w: 42, h: 32, fact: { t: 'volte', L: srotola(n, B), B } }), text(`volte: ${dire(B)}`, { fs: 17, w: 205 })], 6); }, { h: 54 })), { gap: 7 })] };
    }
    if (lv === 2) {
      const [n0, B0, bad, nm] = th([[4, [4, 'D'], [[4, 'D', 4], [5, 'D', 3, 'D', 5, 'D', 3]], ['quadrato con il lato di 4 caselle']], [4, [3, 'G'], [[4, 'G', 2, 'G', 4, 'G', 2], [3, 'G', 3]], ['']], [2, [5, 'D', 2, 'D'], [[4, 'D', 4, 'D', 4, 'D', 4], [5, 'D', 2]], ['']], [4, [5, 'D'], [[5, 'D', 3, 'D', 5, 'D', 3], [5, 'D', 5]], ['']], [2, [3, 'G', 4, 'G'], [[3, 'G', 3, 'G', 3, 'G', 3], [3, 'G', 4]], ['']]]); void nm;
      const [n1, B1, x1] = th([[4, [2, 'D', 0], 2], [4, [0, 3, 'G'], 0], [3, [2, 0, 'D'], 1], [2, [0, 4, 'G'], 0], [4, [1, 'D', 0], 2]]);
      const [s2, n2, B2] = th([[[0, 4, 'N'], 3, [1, 'D', 2, 'G']], [[5, 0, 'O'], 2, [2, 'G', 2, 'D']], [[0, 0, 'E'], 2, [3, 'D', 2, 'G']], [[6, 4, 'O'], 3, [2, 'D', 1, 'G']], [[1, 0, 'S'], 4, [1, 'G', 1, 'D']]]), e2 = corri(s2, srotola(n2, B2)); if (!dentro(e2.via, 7, 5)) throw new Error('it-mat-3 G3-197 L2 outside ' + V());
      return { html: [part('Il robot lascia una linea rossa. Quale linea disegna? Cerchia.', () => { const F = [[srotola(n0, B0), true], ...bad.map((b) => [b, false])], O = th([[1, 0, 2], [2, 1, 0], [0, 2, 1], [1, 2, 0], [2, 0, 1]]); return card(row([X.ripeti(n0, B0, 150), K.pics(O.map((k, j) => ({ w: 'ABC'[j], right: F[k][1], html: K.colm([text('ABC'[j], { fs: 17 }), traccia(F[k][0], { s: 14 })], 4) })), { h: 116, gap: 8, st: 'flex:1 1 auto', fact: { t: 'linea', n: n0, B: B0, L: O.map((k) => F[k][0]) } })], 16, 'width:100%'), { h: 140 }); }),
        part('Un comando dentro il ciclo non serve. Quale?', () => { note(comando(B1[x1])); return card(row([X.ripeti(n1, B1, 150), text('Non serve:'), segna(190)], 24), { h: 146, st: 'padding-left:16px' }); }),
        part('In quale casella arriva il robot?', () => card(row([X.robot(7, 5, 34, { robot: s2, dato: { st: s2 } }), col([X.ripeti(n2, B2, 150), arrivo(e2, { C: 7, R: 5, st: s2, P: srotola(n2, B2) })], 12)], 26), { h: 228, st: 'padding:8px 14px' }))] };
    }
    const [a, b, d, q] = th([[4, 2, 'D', 3], [3, 1, 'G', 2], [5, 3, 'D', 4], [2, 6, 'G', 5], [6, 4, 'D', 1]]), B = [a, d, b, d], F = [a, d, b, d, a, d, b, d];
    return { html: [part(`Il robot disegna un rettangolo lungo ${Math.max(a, b)} e largo ${Math.min(a, b)}. Quante volte si ripete?`, () => { note(`ripeti 2 volte: ${dire(B)}`); return card(row([X.ripeti('[2]', B, 170), traccia(F, { s: 22 }), ''], 56), { h: 196, st: 'padding-left:20px', attr: '' }); }),
      part('Quanti blocchi servono? Conta.', () => cols([voce(0, () => { note('8'); return text('senza «ripeti»', { fs: 17 }) + box('8', { w: 46, fact: { t: 'blocchi', B: F } }); }, { h: 58 }), voce(1, () => { note('5'); return text('con «ripeti»', { fs: 17 }) + box('5', { w: 46, fact: { t: 'blocchir', B } }); }, { h: 58 }), voce(2, () => { note('3'); return text('risparmiati', { fs: 17 }) + box('3', { w: 46, fact: { t: 'risparmio', a: 8, b: 5 } }); }, { h: 58 })], 3)),
      part(`Scrivi il ciclo per un quadrato con il lato di ${q}.`, () => { note(`ripeti 4 volte: avanti ${q}, gira a destra (oppure sempre a sinistra)`); return card(col([row([text('ripeti'), box('4', { w: 46 }), text('volte:'), segna(210)], 10), row([`<div style="width:172px"></div>`, segna(210)], 10)], 8), { h: 108, st: 'padding-left:18px' }); }),
      part('Inventa un ciclo e disegna la linea del robot.', () => { note('risposta libera'); return row([col([segna(250, 30), segna(250, 30), segna(250, 30)], 4), P3.quadretti(15, 5, 25)], 32); })] };
  },
};
void nome; void lines; void W; void fact;
module.exports = { PAGES, vede, LATO, via, ripara, traccia, srotola };

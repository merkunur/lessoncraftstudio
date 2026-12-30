/**
 * _it-mat-2-percorsi.js (batch it-mat-2, classe seconda): G2-962 the way on the map, follow it and tell it · G2-167 a program for the robot.
 * Cells: column 0 on the left, row 0 at the top; N looks up, E right, S down, O left. Programs: a number = forward, 'D' right turn, 'G' left turn.
 */
'use strict';
const P2 = require('./_it-mat-2-parti.js');
const { K, INK, mid } = P2;
const { T, W, D, part, lab, card, cols, col, row, text, fact, box, choice, svg, tx, note, page, pic, src, seat, until, ri, pick } = K;
const PAGES = {}, V0 = () => page().v - 1;
const LU = { scuola: ['la scuola', 'sachunterricht/it-scuola'], panificio: ['il panificio', 'sachunterricht/it-panificio'], farmacia: ['la farmacia', 'sachunterricht/it-farmacia'], municipio: ['il municipio', 'sachunterricht/it-municipio'], piscina: ['la piscina', 'summer/pool'], parco: ['il parco giochi', 'activities/playground'], fontana: ['la fontana', 'miscellaneous/fountain'] };
const RED = '#D9483B', BLU = '#3F78C8', DV = { N: [0, -1], E: [1, 0], S: [0, 1], O: [-1, 0] }, O4 = 'NESO', giro = (d, t) => O4[(O4.indexOf(d) + (t === 'D' ? 1 : 3)) % 4];
/** where a program ends: every cell it steps on */
function corri(start, prog) { let [c, r, d] = start; const via = [[c, r]]; for (const p of prog) { if (p === 'D' || p === 'G') d = giro(d, p); else for (let i = 0; i < p; i++) { c += DV[d][0]; r += DV[d][1]; via.push([c, r]); } } return { c, r, d, via }; }
const dentro = (via, C, R) => via.every(([c, r]) => c >= 0 && r >= 0 && c < C && r < R), stessa = (a, b) => a[0] === b[0] && a[1] === b[1], ha = (L, p) => L.some((q) => stessa(q, p));
const quadretti = (n) => `${n} ${n === 1 ? 'quadretto' : 'quadretti'}`, passo = (p) => (p === 'D' ? 'Gira a destra.' : p === 'G' ? 'Gira a sinistra.' : `Vai avanti di ${quadretti(p)}.`), detto = (P) => P.map(passo).join(' ');
/** the map: paving squares, places as pictures, arrows where somebody starts and looks */
function mappa(C, R, s, o) {
  let b = ''; const M = (c, r) => [3 + (c + 0.5) * s, 3 + (r + 0.5) * s];
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) b += `<rect x="${3 + c * s}" y="${3 + r * s}" width="${s}" height="${s}" fill="${(c + r) % 2 ? '#F7F1E3' : '#FFFFFF'}" stroke="#A9A196" stroke-width="1.3"/>`;
  for (const [L, k] of o.vie || []) b += `<polyline points="${L.map(([c, r]) => M(c, r).join(',')).join(' ')}" fill="none" stroke="${k}" stroke-width="5" stroke-dasharray="9 6" stroke-linejoin="round"/>`;
  for (const [c, r, k] of o.luoghi || []) { const [x, y] = M(c, r), z = s * 0.9; b += `<image href="${src(LU[k][1])}" x="${x - z / 2}" y="${y - z / 2}" width="${z}" height="${z}" data-im-luogo="${k}"/>`; }
  for (const [c, r, d, k, l] of o.via || []) { const [x, y] = M(c, r), q = s * 0.33, a = { N: 0, E: 90, S: 180, O: 270 }[d]; b += `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 ${-q} L${q * 0.8} ${q * 0.1} H${q * 0.32} V${q} H${-q * 0.32} V${q * 0.1} H${-q * 0.8} Z" fill="${k}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/></g>`; if (l) b += tx(x + s * 0.36, y - s * 0.24, l, 15); }
  return svg(C * s + 6, R * s + 6, b, { attr: ` data-im-mappa="${C}x${R}"`, fact: { t: 'mappa', C, R, luoghi: o.luoghi, via: (o.via || []).map((x) => x.slice(0, 3)), vie: (o.vie || []).map((x) => x[0]) } });
}
const legenda = (L, dir = 'column', px = 44) => `<div style="display:flex;flex-direction:${dir};gap:${dir === 'column' ? 9 : 22}px">${L.map((k) => row([`<div style="line-height:0">${pic(LU[k][1], px)}</div>`, text(LU[k][0], { fs: 16 })], 7)).join('')}</div>`;
const freccina = (d, k) => svg(20, 20, `<g transform="translate(10 10) rotate(${{ N: 0, E: 90, S: 180, O: 270 }[d]})"><path d="M0 -9 L7 1 H3 V9 H-3 V1 H-7 Z" fill="${k}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/></g>`);
/** a line to write one step on */
const passi = (n, w, h = 38) => col(Array.from({ length: n }, (_, i) => row([text(`${i + 1}.`, { w: 26 }), `<div data-im-write="1" style="width:${w}px;border-bottom:2px solid ${T.inkSoft};height:${h}px"></div>`], 6)), 4);
const CH = Object.keys(LU);

/* ------------------------------------------------------------------ G2-962 */
/** two ways to follow on one map 5 × 5 */
const mk1 = () => until(() => {
  const one = (d) => { const s = [ri(0, 4), ri(0, 4), d], p = [ri(1, 3), pick(['D', 'G']), ri(1, 3)], e = corri(s, p), q = corri(s, [p[0], p[1] === 'D' ? 'G' : 'D', p[2]]); return dentro(e.via, 5, 5) ? { s, p, e, q: dentro(q.via, 5, 5) ? q : null } : null; };
  const a = one('N'), b = one(pick(['E', 'O'])); if (!a || !b || a.p.join() === b.p.join() || a.p[1] === b.p[1]) return null;
  const E1 = [a.e.c, a.e.r], E2 = [b.e.c, b.e.r], S = [a.s, b.s]; if (stessa(E1, E2) || stessa(a.s, b.s)) return null;
  const via = [...a.e.via, ...b.e.via], free = (p) => !ha([E1, E2, ...S, ...a.e.via.slice(0, -1), ...b.e.via.slice(0, -1)], p); if (!((L) => !ha(a.e.via.slice(0, -1), E2) && !ha(b.e.via.slice(0, -1), E1) && L)(via)) return null;
  const L = [E1, E2]; for (const x of [a.q, b.q]) if (x && free([x.c, x.r]) && !ha(L, [x.c, x.r])) L.push([x.c, x.r]);
  if (L.length < 3) return null; while (L.length < 5) { const p = [ri(0, 4), ri(0, 4)]; if (!free(p)) continue; if (!ha(L, p)) L.push(p); }
  const names = K.mix(CH).slice(0, 5), luoghi = L.slice(0, 5).map((p, i) => [...p, names[i]]);
  const opz = (e, q) => { const r = luoghi.find((x) => stessa(x, [e.c, e.r]))[2], m = q && luoghi.find((x) => stessa(x, [q.c, q.r])), w = names.filter((n) => n !== r && !(m && n === m[2])); return [r, m && m[2] !== r ? [m[2], w[0]] : w.slice(0, 2)]; };
  return { a, b, luoghi, names, oa: opz(a.e, a.q), ob: opz(b.e, b.q) };
}, 'mappa 1');
const mk2 = (d, turns) => until(() => { const s = [ri(0, 4), ri(0, 4), d], t = pick(['D', 'G']), p = turns === 1 ? [ri(2, 4), t, ri(2, 4)] : [ri(2, 3), t, ri(2, 3), pick(['D', 'G']), 2], e = corri(s, p); if (!dentro(e.via, 5, 5) || new Set(e.via.map(String)).size !== e.via.length || (turns === 1 && p[0] === p[2])) return null; const L = [[e.c, e.r]]; let k = 0; while (L.length < 3 && k++ < 60) { const x = [ri(0, 4), ri(0, 4)]; if (!ha(e.via, x) && !ha(L, x)) L.push(x); } return L.length === 3 ? { s, p, e, L } : null; }, 'mappa 2');
const mk3 = () => until(() => { const d = ['S', 'S', 'S', 'O', 'S'][V0() % 5], s = [ri(0, 6), ri(0, 4), d], p = [ri(2, 4), pick(['D', 'G']), ri(2, 5)], e = corri(s, p); if (!dentro(e.via, 7, 5) || p[0] === p[2]) return null; const L = [[e.c, e.r]]; let k = 0; const lato = corri(s, [p[1], p[2]]); while (L.length < 4 && k++ < 80) { const x = [ri(0, 6), ri(0, 4)]; if (!ha(e.via, x) && !ha(lato.via, x) && !ha(L, x)) L.push(x); } return L.length === 4 ? { s, p, e, L } : null; }, 'mappa 3');
const opposto = (d) => giro(giro(d, 'D'), 'D');
PAGES['G2-962'] = {
  mode: 'mappa', title: 'Percorsi sulla mappa: seguo la strada e la racconto',
  how: {
    1: 'La freccia dice da dove parti e da che parte guardi. Il bambino mette un dito, o una pedina con il naso, sulla freccia e segue un’istruzione alla volta. «Gira» vuol dire: resta nel quadretto e cambia direzione.',
    2: 'La strada è già disegnata. Il bambino conta i quadretti, senza contare quello di partenza, e sceglie destra o sinistra. Aiuta girare il foglio nella direzione della freccia.',
    3: 'Il bambino scrive tutta la strada, un passo per riga. Attenzione: chi guarda verso il basso ha la destra dalla parte sinistra del foglio. Provate prima con il corpo, in corridoio.',
  },
  need: 'Una pedina, se serve.',
  know: { 1: 'Il quadretto di partenza non si conta: «avanti di 1» vuol dire andare nel quadretto vicino.', 2: 'Destra e sinistra sono quelle di chi cammina, non quelle di chi guarda il foglio.', 3: 'Per tornare indietro ci si gira dall’altra parte: la strada è la stessa, ma al contrario, e la curva cambia verso.' },
  talk: { 1: 'Dove arrivi se giri dall’altra parte?', 2: 'Come spieghi a un compagno la strada per la scuola?', 3: 'Perché al ritorno «destra» diventa «sinistra»?' },
  fn(lv) {
    if (lv === 1) { const { a, b, luoghi, names, oa, ob } = mk1(); return { html: [
      part('Guarda la mappa. La freccia dice dove parti e da che parte guardi.', () => row([mappa(5, 5, 60, { luoghi, via: [[...a.s, RED, 'A'], [...b.s, BLU, 'B']] }), legenda(names)], 34, 'justify-content:center')),
      part('Segui le istruzioni. Dove arrivi? Cerchia.', () => col([[a, oa, RED, 'A'], [b, ob, BLU, 'B']].map(([x, [r, w], k, l], i) => { const h = lab(i); note(`${LU[r][0]} (${detto(x.p)})`); return card(`${h}<div style="flex:1 1 auto">${col([row([text(`Parti dalla freccia ${l}`), freccina(x.s[2], k)], 8), ...x.p.map((q, j) => text(`${j + 1}. ${passo(q)}`))], 2)}</div>` + choice(seat(r, w, [1, 0, 2, 2, 0, 1][(V0() + i * 2) % 6]).map((n) => LU[n][0]), LU[r][0], { nokey: 1, stack: 1, minW: 150, fact: { t: 'arrivo', s: x.s, p: x.p } }), { h: 128 }); }), 9))] }; }
    if (lv === 2) { const X = [mk2('N', 1), mk2(pick(['E', 'O']), 2)], n6 = K.mix(CH).slice(0, 6); return { html: [
      part('Guarda la strada disegnata. Completa le istruzioni.', () => cols(X.map((x, i) => { const h = lab(i), nm = n6.slice(i * 3, i * 3 + 3), luoghi = x.L.map((p, j) => [...p, nm[j]]), col0 = i ? BLU : RED; note(`${detto(x.p)} Arrivo: ${LU[nm[0]][0]}.`);
        const st = x.p.map((q, j) => row([text(`${j + 1}.`, { w: 22 }), ...(typeof q === 'number' ? [text('Vai avanti di'), box(String(q), { w: 46, h: 34, fact: { t: 'passo', j } }), text('quadretti.')] : [text('Gira a'), choice(['destra', 'sinistra'], q === 'D' ? 'destra' : 'sinistra', { nokey: 1, nw: 1, gap: 7, fs: 17, fact: { t: 'giro', j } })])], 6, 'height:40px'));
        return card(`<div${fact({ t: 'strada', s: x.s, p: x.p })} style="display:flex;flex-direction:column;gap:9px;width:100%"><div style="display:flex">${h}</div><div style="display:flex;justify-content:center;line-height:0">${mappa(5, 5, 57, { luoghi, via: [[...x.s, col0]], vie: [[x.e.via, col0]] })}</div>${st.join('')}</div>`, { h: 588, st: 'align-items:flex-start;padding:8px 10px' }); }), 2)),
      part('Dove arrivi?', () => cols(X.map((x, i) => { const nm = n6.slice(i * 3, i * 3 + 3).map((k) => LU[k][0]); return P2.voce(i, () => choice(seat(nm[0], nm.slice(1), [2, 0, 1, 1, 2, 0][(V0() + i * 2) % 6]), nm[0], { fs: 14, gap: 4, nw: 1, fact: { t: 'arrivo2', i } }).replace(/style="font-size:14px/g, 'style="padding:4px 7px;font-size:14px'), { h: 48, st: 'padding:5px 8px;gap:4px' }); }), 2))] }; }
    const x = mk3(), names = K.mix(CH).slice(0, 4), g = names[0], back = [x.p[2], x.p[1] === 'D' ? 'G' : 'D', x.p[0]], tot = x.p[0] + x.p[2];
    return { html: [
      part(`Vai dalla freccia rossa ${K.pre('a', LU[g][0])}. Gira una volta sola. Scrivi la strada.`, () => { note(detto(x.p)); const alt = [x.p[1], x.p[2], x.p[1] === 'D' ? 'G' : 'D', x.p[0]]; void alt; return [row([mappa(7, 5, 57, { luoghi: x.L.map((p, i) => [...p, names[i]]), via: [[...x.s, RED]] }), legenda(names, 'column', 50)], 26, 'justify-content:center'), `<div${fact({ t: 'andata', s: x.s, p: x.p, g })}>${passi(3, 600, 34)}</div>`]; }),
      part('Di quanti quadretti è la strada più corta?', () => row([(note(quadretti(tot)), box(String(tot), { w: 58, fact: { t: 'corta', s: x.s, e: [x.e.c, x.e.r] } })), text('quadretti')], 8, 'padding-left:36px')),
      part('Adesso torna alla freccia rossa per la stessa strada. Scrivi le istruzioni.', () => { note(`${detto(back)} (prima ti giri dall’altra parte)`); return [text(`Parti ${K.pre('da', LU[g][0])}. Ti sei già girato o girata verso la strada.`, { fs: 16 }), `<div${fact({ t: 'ritorno', s: [x.e.c, x.e.r, opposto(x.e.d)], p: back, e: x.s.slice(0, 2) })}>${passi(3, 600, 34)}</div>`]; })] };
  },
};

/* ------------------------------------------------------------------ G2-167 */
const OGG = { libro: ['il libro', 'classroom/book'], aquilone: ['l’aquilone', 'toys/kite'], palla: ['la palla', 'toys/ball'], ombrello: ['l’ombrello', 'accessories/umbrella'], orsetto: ['l’orsetto', 'toys/teddy_bear'], tamburo: ['il tamburo', 'music/drum'], chiave: ['la chiave', 'around the house/key'], zaino: ['lo zaino', 'classroom/backpack'], berretto: ['il berretto', 'winter/hat'], mela: ['la mela', 'fruits/apple'] };
const OB = [['libro', 'aquilone'], ['palla', 'ombrello'], ['chiave', 'orsetto'], ['zaino', 'tamburo'], ['berretto', 'mela']];
const comando = (p) => (p === 'D' ? 'gira a destra' : p === 'G' ? 'gira a sinistra' : `avanti ${p}`);
const griglia = (C, R, s, o) => `<div${fact({ t: 'robot', C, R, ...o.dato })} style="line-height:0;flex-shrink:0">${D.robotGrid(C, R, s, o, src)}</div>`;
/** the commands one below the other, like blocks; null = the empty place */
const blocchi = (P, w = 190) => col(P.map((p, i) => row([text(`${i + 1}`, { w: 16, fs: 16 }), `<div data-im-box style="box-sizing:border-box;width:${w}px;height:32px;border-radius:8px;display:flex;align-items:center;padding-left:12px;font-weight:700;font-size:17px;line-height:22px;${p === null ? `background:#FFFFFF;border:2.4px dashed ${T.coral}` : `background:${typeof p === 'number' ? '#DCE8F5' : '#FBE7C2'};border:2px solid ${typeof p === 'number' ? '#6C9BD2' : '#D9A441'}`}">${p === null ? '?' : (page().printed.push(comando(p)), comando(p))}</div>`], 6)), 5);
const mkR = (C, R, d, max, ok = () => true) => until(() => { const s = [ri(0, C - 1), ri(0, R - 1), d], p = [ri(1, max), pick(['D', 'G']), ri(1, max)], e = corri(s, p), q = corri(s, [p[0], p[1] === 'D' ? 'G' : 'D', p[2]]); return dentro(e.via, C, R) && ok(p, s, q) ? { s, p, e, q } : null; }, 'robot');
const righe = (n, w, h = 36) => col(Array.from({ length: n }, (_, i) => row([text(String(i + 1), { w: 20, fs: 16 }), `<div data-im-write="1" style="width:${w}px;border-bottom:2px solid ${T.inkSoft};height:${h}px"></div>`], 5)), 3);
PAGES['G2-167'] = {
  mode: 'robot', title: 'Coding sui quadretti: scrivo un programma per il robot',
  how: {
    1: 'La punta rossa è il naso del robot: dice da che parte guarda. Il robot esegue un comando alla volta. «Gira» lo fa girare sul posto, senza cambiare quadretto.',
    2: 'Il bambino scrive il programma, un comando per riga. Poi lo prova con una pedina: il robot arriva sull’oggetto?',
    3: 'Il programma ha un errore. Il bambino lo esegue un comando alla volta e si ferma quando il robot va dalla parte sbagliata. Nel secondo esercizio il quadretto grigio è un ostacolo.',
  },
  need: 'Una pedina o un piccolo robot, se c’è.',
  know: { 1: '«avanti 2» vuol dire: vai avanti di 2 quadretti.', 2: 'Ci sono altri programmi giusti. Se il robot arriva sull’oggetto senza uscire dalla griglia, il programma va bene.', 3: 'Cercare e correggere un errore nel programma si chiama in inglese «debugging».' },
  talk: { 1: 'Che cosa cambia se togliamo il comando «gira»?', 2: 'Chi ha scritto un programma più corto?', 3: 'Come avete trovato l’errore?' },
  fn(lv) {
    if (lv === 1) {
      const A = mkR(6, 5, 'N', 3), B = mkR(6, 5, pick(['E', 'O']), 3, (p) => p[1] !== A.p[1] || p[0] !== A.p[0]), M = mkR(6, 5, pick(['E', 'O']), 3, (p, s, q) => dentro(q.via, 6, 5)), ob = OB[V0() % 5][0];
      const lettere = (x, i) => { const E = [x.e.c, x.e.r], L = [E]; if (dentro(x.q.via, 6, 5) && !ha(x.e.via, [x.q.c, x.q.r])) L.push([x.q.c, x.q.r]); const fine = corri(x.s, [x.p[0]]); void fine; let k = 0; while (L.length < 3 && k++ < 200) { const p = [ri(0, 5), ri(0, 4)]; if (!ha(x.e.via, p) && !ha(L, p)) L.push(p); } const at = [0, 2, 1, 2, 1, 0, 1][(V0() + i * 2) % 7], O = L.slice(1); O.splice(at, 0, E); return [O.map((p, j) => [...p, 'ABC'[j]]), 'ABC'[at]]; };
      return { html: [
        part('Segui il programma. In quale quadretto arriva il robot? Cerchia la lettera.', () => cols([A, B].map((x, i) => { const l = lab(i), [L, r] = lettere(x, i); note(`${r} (${x.p.map(comando).join(', ')})`); return card(`<div style="display:flex;flex-direction:column;gap:10px;width:100%"><div style="display:flex;gap:6px">${l}${griglia(6, 5, 44, { robot: x.s, letters: L, dato: { s: x.s, L } })}</div><div style="display:flex;gap:16px;padding-left:28px;align-items:center">${blocchi(x.p, 166)}${choice(['A', 'B', 'C'], r, { nokey: 1, stack: 1, minW: 56, fact: { t: 'fine', s: x.s, p: x.p } })}</div></div>`, { h: 372, st: 'padding:8px 8px' }); }), 2)),
        part(`Il robot vuole prendere ${OGG[ob][0]}. Quale comando manca? Cerchia.`, () => { note(comando(M.p[1])); return card(row([griglia(6, 5, 38, { robot: M.s, pics: [[M.e.c, M.e.r, OGG[ob][1]]], dato: { s: M.s, e: [M.e.c, M.e.r] } }), blocchi([M.p[0], null, M.p[2]], 150), choice(['gira a destra', 'gira a sinistra'], comando(M.p[1]), { nokey: 1, stack: 1, fs: 17, fact: { t: 'manca', s: M.s, p: [M.p[0], null, M.p[2]], e: [M.e.c, M.e.r] } })], 16), { h: 214, st: 'padding:8px 8px' }); })] };
    }
    if (lv === 2) { const X = [mkR(6, 5, 'N', 4, (p) => p[0] + p[2] > 4), mkR(6, 5, pick(['O', 'E', 'S']), 4, (p) => p[0] + p[2] > 3)], ob = OB[V0() % 5]; return { html: [
      part('Scrivi un programma: il robot prende l’oggetto. Un comando per riga.', () => [text('Comandi: avanti 1, 2, 3 …; gira a destra; gira a sinistra.', { fs: 17 }), ...X.map((x, i) => { const l = lab(i); note(`${OGG[ob[i]][0]}: ${x.p.map(comando).join(', ')}; vanno bene anche altri programmi giusti`); return card(row([l, griglia(6, 5, 52, { robot: x.s, pics: [[x.e.c, x.e.r, OGG[ob[i]][1]]], dato: { s: x.s, e: [x.e.c, x.e.r] } }), `<div${fact({ t: 'programma', s: x.s, p: x.p, e: [x.e.c, x.e.r] })}>${righe(5, 232, 40)}</div>`], 16), { h: 288, st: 'padding:8px 10px' }); })], { gap: 11 })] }; }
    // the wrong command: a turn (copies 1, 3, 5) or a number (2, 4)
    const N = V0() % 2, B = mkR(6, 5, pick(['E', 'O']), 4, (p, s, q) => dentro(q.via, 6, 5) && p[0] > 1 && p[0] !== p[2]), bad = until(() => { const w = B.p.slice(); if (!N) w[1] = w[1] === 'D' ? 'G' : 'D'; else { const j = pick([0, 2]); w[j] += pick([-1, 1]); } return w.every((x) => x !== 0) && dentro(corri(B.s, w).via, 6, 5) ? w : null; }, 'errore'), j = bad.findIndex((x, i) => x !== B.p[i]), ob = OB[(V0() + 2) % 5];
    const [os, ow, oe] = [[[0, 2, 'E'], [2, 2], [4, 2]], [[5, 1, 'O'], [3, 1], [1, 1]], [[1, 3, 'E'], [3, 3], [5, 3]], [[4, 2, 'O'], [2, 2], [0, 2]], [[2, 4, 'N'], [2, 2], [2, 0]]][V0() % 5], up1 = os[1] === 3 ? 'G' : os[2] === 'O' ? 'D' : 'G', dn = up1 === 'G' ? 'D' : 'G', jiro = [up1, 1, dn, 4, dn, 1];
    return { html: [
      part(`Il robot deve arrivare ${K.pre('a', OGG[ob[0]][0])}, ma un comando è sbagliato. Quale?`, () => { note(`comando ${j + 1}: «${comando(bad[j])}» diventa «${comando(B.p[j])}»`); return card(row([griglia(6, 5, 48, { robot: B.s, pics: [[B.e.c, B.e.r, OGG[ob[0]][1]]], dato: { s: B.s, e: [B.e.c, B.e.r] } }), `<div style="display:flex;flex-direction:column;gap:13px">${blocchi(bad, 196)}${row([text('Cerchia:', { fs: 17 }), choice(['1', '2', '3'], String(j + 1), { nokey: 1, nw: 1, minW: 46, gap: 8, fact: { t: 'sbagliato', s: B.s, p: bad, e: [B.e.c, B.e.r] } })], 8)}${row([text('Giusto:', { fs: 17 }), `<div data-im-write="1" style="width:200px;border-bottom:2px solid ${T.inkSoft};height:34px"></div>`], 8)}</div>`], 22), { h: 266, st: 'padding:8px 12px' }); }),
      part(`Prendi ${OGG[ob[1]][0]}. Il quadretto grigio è un ostacolo.`, () => { note(`per esempio: ${jiro.map(comando).join(', ')}; vanno bene anche altri programmi giusti`); return card(row([griglia(6, 5, 48, { robot: os, walls: [ow], pics: [[...oe, OGG[ob[1]][1]]], dato: { s: os, e: oe, muro: ow } }), `<div${fact({ t: 'ostacolo', s: os, p: jiro, e: oe, muro: ow })}>${righe(8, 210, 26)}</div>`], 22), { h: 268, st: 'padding:8px 12px' }); }),
      part('Prova il tuo programma con una pedina. Funziona? Che cosa hai cambiato?', () => K.lines(1, '', 'libera', W, 34))] };
  },
};
module.exports = { PAGES, corri, LU };
void mid;

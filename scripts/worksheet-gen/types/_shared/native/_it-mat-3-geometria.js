/**
 * _it-mat-3-geometria.js (batch it-mat-3, classe terza): G2-165 segment, midpoint, angle · G3-299 parallel and perpendicular lines · G2-166 drawing with riga,
 * squadra and compasso · G3-994 the net of the cube · G3-179 perimeter. What the child measures or draws after is at real size (1 cm = 37.8 px, print at 100 %).
 */
'use strict';
const P3 = require('./_it-mat-3-parti.js'), X = require('./_it-mat-3-disegni.js');
const { K, INK, V, th, mid, voce, griglia, fra, nome, segna, opera, prob, vf, siNo, scelta, giro, tavola } = P3;
const { T, W, part, cols, col, row, text, read, box, eq, choice, lines, note, ri, pick, mix, many, until, lab, card, svg, tx, fact, D } = K;
const { CM, rect: R, line: L } = X, f1 = (x) => Math.round(x * 10) / 10, STAMPA = 'Si stampa al 100 %, senza «adatta alla pagina»: solo così le misure sono giuste.';
const PAGES = {};
/** a polygon with a text on the outside of each side; marks: right [i], eq [[side, n]] */
function poligono(P, labels, s, o = {}) {
  const n = P.length, cx = P.reduce((a, p) => a + p[0], 0) / n, cy = P.reduce((a, p) => a + p[1], 0) / n, px = o.px === undefined ? 58 : o.px, py = o.py === undefined ? 24 : o.py, x0 = Math.min(...P.map((p) => p[0])), y0 = Math.min(...P.map((p) => p[1])), w = (Math.max(...P.map((p) => p[0])) - x0) * s + 2 * px, h = (Math.max(...P.map((p) => p[1])) - y0) * s + 2 * py, Z = P.map(([x, y]) => [(x - x0) * s + px, (y - y0) * s + py]); let b = `<polygon points="${Z.map((p) => p.map(f1).join(',')).join(' ')}" fill="${o.f || '#EAF3F1'}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  Z.forEach((p, i) => { const q = Z[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], l = Math.hypot(q[0] - p[0], q[1] - p[1]); let nx = (q[1] - p[1]) / l, ny = -(q[0] - p[0]) / l; if ((m[0] - ((cx - x0) * s + px)) * nx + (m[1] - ((cy - y0) * s + py)) * ny < 0) { nx = -nx; ny = -ny; } const t = (labels || [])[i]; const g = ((o.eq || []).some((z) => z[0] === i) ? 6 : 0) + (Math.abs(nx) > 0.2 && Math.abs(ny) > 0.2 ? 5 : 0); if (t) { b += tx(f1(m[0] + nx * (12 + g + Math.abs(nx) * t.length * 3.6)), f1(m[1] + ny * (14 + g) + 5), t, 15); K.page().printed.push(t); } });
  for (const i of o.right || []) { const a = Z[(i + n - 1) % n], q = Z[i], c = Z[(i + 1) % n], u = (z) => { const l = Math.hypot(z[0] - q[0], z[1] - q[1]); return [(z[0] - q[0]) / l * 12, (z[1] - q[1]) / l * 12]; }, [e, g] = [u(a), u(c)]; b += `<path d="M${f1(q[0] + e[0])} ${f1(q[1] + e[1])} L${f1(q[0] + e[0] + g[0])} ${f1(q[1] + e[1] + g[1])} L${f1(q[0] + g[0])} ${f1(q[1] + g[1])}" fill="none" stroke="${X.RED}" stroke-width="2"/>`; }
  for (const [i, k] of o.eq || []) b += D.ticks(Z[i], Z[(i + 1) % n], k);
  return svg(Math.ceil(w), Math.ceil(h), b, { fact: { t: 'poligono', P, labels, s: f1(s), right: o.right || [], eq: o.eq || [] } });
}
const foglio = (w, h, inner = '', f, o = {}) => `<div class="im-draw" data-im-box data-im-draw="1"${fact(f)} style="border:2px solid ${T.grid};border-radius:8px;width:${w}px;height:${h}px;align-items:${o.a || 'center'};justify-content:${o.j || 'center'}">${inner}</div>`;

/* ------------------------------------------------------------------ G2-165 */
const AFF = [['Un triangolo rettangolo ha un angolo retto.', 1], ['Il quadrato ha quattro lati uguali.', 1], ['Un triangolo può avere due angoli retti.', 0, 'Un triangolo può avere un solo angolo retto.'], ['Nel rettangolo i lati opposti sono uguali.', 1], ['Il punto medio divide un segmento in due parti uguali.', 1], ['Se allungo i lati, l’angolo diventa più ampio.', 0, 'Se allungo i lati, l’angolo resta uguale.'], ['Un segmento ha due estremi.', 1], ['Il rettangolo ha solo due angoli retti.', 0, 'Il rettangolo ha quattro angoli retti.'], ['Un angolo ha un vertice.', 1], ['Un segmento non si può misurare.', 0, 'Un segmento si può misurare con il righello.']];
PAGES['G2-165'] = {
  mode: 'segmento-angolo', title: 'Segmento, punto medio, angolo: classe terza',
  how: { 1: 'Il righello parte da 0, non dal bordo. Per l’angolo conta quanto si aprono i lati, non quanto sono lunghi.', 2: 'Il quadratino segna un angolo retto. I trattini uguali segnano lati uguali. Il bambino legge i segni prima di scegliere il nome.', 3: 'Il bambino prova con un disegno prima di dire vero o falso.' },
  need: { 1: `Righello. ${STAMPA}`, 2: `Righello e un foglio piegato due volte: il suo angolo è un angolo retto. ${STAMPA}`, 3: 'Righello e squadra.' },
  know: { 1: 'AB è il segmento che va da A a B. Il punto medio M sta a metà.', 2: 'Il rombo ha quattro lati uguali. Se anche gli angoli sono tutti retti, il nome più preciso è quadrato.' },
  talk: { 1: 'Dove vediamo degli angoli in classe?', 2: 'Quali figure hanno quattro angoli retti?', 3: 'Come si può essere sicuri che un angolo è retto?' },
  fn(lv) {
    if (lv === 1) {
      const [c, S, g] = th([[8, [6, 9, 5], [35, 80]], [10, [7, 4, 11], [40, 95]], [6, [8, 5, 10], [30, 70]], [12, [9, 7, 4], [45, 105]], [8, [11, 6, 7], [38, 75]]]), at = V() % 2, A2 = [[g[0], 104, 8], [g[1], 58, 20]], O = at ? A2 : A2.slice().reverse(), B = [[g[1] - 14, 52, 14], [g[1] + 12, 84, 5]], O2 = at ? B.slice().reverse() : B;
      const ang = (L2, i) => voce(i, () => { const r = L2[0][0] > L2[1][0] ? 0 : 1; note(`angolo ${'AB'[r]}`); return K.pics(L2.map(([q, l, rot], j) => ({ w: 'AB'[j], right: j === r, html: `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><span style="font-weight:800;font-size:16px;line-height:20px">${'AB'[j]}</span>${X.angolo(q, l, rot)}</div>` })), { nokey: 1, h: 156, st: 'flex:1 1 auto', fact: { t: 'ampio' } }); }, { h: 172, st: 'padding:6px 8px' });
      return { html: [
        part('M è il punto medio del segmento AB. Misura.', () => card(row([X.segmento(c * 10, 'A', 'B', { m: 'M' }), (note(`AB = ${c} cm, AM = ${c / 2} cm`), col([row([text('AB ='), box(String(c), { w: 50, fact: { t: 'cm', mm: c * 10 } }), text('cm')], 6), row([text('AM ='), box(String(c / 2), { w: 50, fact: { t: 'cm', mm: c * 5 } }), text('cm')], 6)], 6))], 18, 'width:100%;justify-content:space-between'), { h: 96, st: 'padding:6px 8px' })),
        part('Misura i segmenti.', () => S.map((q, i) => voce(i, () => (note(`${q} cm`), X.segmento(q * 10, 'CEG'[i], 'DFH'[i]) + `<div style="margin-left:auto">${row([box(String(q), { w: 50, fact: { t: 'cm', mm: q * 10 } }), text('cm')], 6)}</div>`), { h: 56 }))),
        part('Quale angolo è più ampio? Cerchia A o B.', () => cols([ang(O, 0), ang(O2, 1)], 2))] };
    }
    if (lv === 2) {
      const Z = V() % 2, U4 = [[0, 1], [1, 1], [2, 1], [3, 1]], F = [['quadrato', Z ? [[0, 0], [3, 0], [3, 3], [0, 3]] : [[0, 0], [2.6, 0], [2.6, 2.6], [0, 2.6]], [0, 1, 2, 3], U4], ['rettangolo', Z ? [[0, 0], [4.6, 0], [4.6, 2.5], [0, 2.5]] : [[0, 0], [2.2, 0], [2.2, 3.2], [0, 3.2]], [0, 1, 2, 3], [[0, 1], [1, 2], [2, 1], [3, 2]]], ['triangolo rettangolo', Z ? [[0, 0], [0, 3], [4, 3]] : [[0, 2.8], [4.4, 2.8], [4.4, 0]], [1], []], ['triangolo equilatero', Z ? [[1.75, 0], [3.5, 3.03], [0, 3.03]] : [[0, 0], [3.5, 0], [1.75, 3.03]], [], [[0, 1], [1, 1], [2, 1]]], ['rombo', Z ? [[2.1, 0], [4.2, 1.4], [2.1, 2.8], [0, 1.4]] : [[1.3, 0], [2.6, 1.6], [1.3, 3.2], [0, 1.6]], [], U4]], ord = th([[2, 0, 3, 1], [1, 3, 4, 2], [4, 2, 1, 0], [0, 4, 2, 3], [1, 4, 3, 0]]), bank = th([[3, 1, 4, 0, 2], [4, 2, 0, 3, 1], [0, 4, 3, 2, 1], [2, 3, 1, 4, 0], [1, 0, 2, 4, 3]]).map((i) => F[i][0]), s = th([8, 10, 6, 12, 14]), G = th([[90, 52, 128], [48, 90, 118], [125, 40, 90], [90, 135, 58], [60, 90, 112]]), rt = th([[10, 20, 0], [0, 30, 15], [5, 40, 35], [25, 0, 50], [12, 8, 0]]), RN = (g) => (g < 90 ? 'più piccolo' : g > 90 ? 'più grande' : 'retto');
      return { html: [
        part('Leggi i segni sulle figure. Scrivi il nome più preciso. Un nome non serve.', () => [row(bank.map((x) => { K.page().printed.push(x); return `<span data-im-box style="font-weight:700;font-size:16px;line-height:21px;padding:3px 10px;border-radius:8px;background:${T.tealSoft}">${x}</span>`; }), 8, 'justify-content:center'), cols(ord.map((j, i) => voce(i, () => { note(F[j][0]); const [n, P, r, e] = F[j]; return `<div style="width:170px">${mid(poligono(P, [], 30, { px: 10, py: 8, right: r, eq: e, f: '#FBF3E4' }))}</div><div data-im-write="1"${fact({ t: 'nomefig', n, right: r.length, lati: P.length, uguali: e.length && e.every((x) => x[1] === 1) ? 1 : 0 })} style="width:112px;border-bottom:2px solid ${T.inkSoft};height:36px"></div>`; }, { h: 122 })), 2)]),
        part('L’angolo è retto, più piccolo o più grande di un angolo retto? Cerchia.', () => cols(G.map((g, i) => voce(i, () => { note(RN(g)); return `<div style="display:flex;flex-direction:column;gap:6px;align-items:center;flex:1 1 auto">${mid(X.angolo(g, 62, rt[i], { arc: false }), 'height:88px')}${choice(['più piccolo', 'retto', 'più grande'], RN(g), { nokey: 1, stack: 1, fs: 15, fact: { t: 'retto', g } }).replace('align-items:flex-start;gap:6px', 'align-items:center;gap:4px')}</div>`; }, { h: 204, st: 'padding:6px 8px;gap:2px;align-items:flex-start' })), 3)),
        part(`Disegna un segmento CD di ${s} cm. Segna il punto medio M.`, () => (note(`CD è lungo ${s} cm, M sta a ${s / 2} cm da C e da D`), foglio(W, 66, '', { t: 'disegna', cm: s })))] };
    }
    const S = (() => { const v = K.page().v, R = K.makeRng(`im|aff|${Math.floor((v - 1) / 5)}`), Q = []; for (let i = 0; i <= (v - 1) % 5; i++) for (let k = 0; k < 20000; k++) { const m = R.shuffle(AFF.slice()).slice(0, 4), f = m.filter((x) => !x[1]).length; if ((f === 1 || f === 2) && !Q.some((q) => q.filter((x) => m.includes(x)).length > (k < 10000 ? 1 : 2))) { Q.push(m); break; } } const q = Q[(v - 1) % 5], no = q.filter((x) => !x[1]), si = q.filter((x) => x[1]), at = (v * 3 + Math.floor(v / 5)) % 4; return [0, 1, 2, 3].map((i) => (i === at ? no[0] : no[1] && i === (at + 2) % 4 ? no[1] : si.pop())); })(), s = th([10, 8, 12, 6, 14]);
    return { html: [
      part('Vero o falso? Cerchia V o F.', () => S.map(([t, y], i) => voce(i, () => { note(y ? 'V' : 'F'); return `<div style="flex:1 1 auto">${text(t)}</div>` + vf(y, { nokey: 1, fact: { t: 'frase', s: t } }); }, { h: 56 }))),
      part('Correggi le frasi false.', () => { S.forEach((x) => { if (!x[1]) note(x[2]); }); return lines(3); }),
      part(`Disegna un segmento AB di ${s} cm. Segna il punto medio M. Poi disegna un angolo retto con il vertice in M.`, () => (note(`AB è lungo ${s} cm, AM ${s / 2} cm; un lato dell’angolo retto sta su AB, l’altro è perpendicolare`), foglio(W, 214, '', { t: 'disegna', cm: s })))] };
  },
};

/* ------------------------------------------------------------------ G3-299 */
const LETT = { L: [[[0, 0], [0, 4]], [[0, 4], [2.6, 4]]], T: [[[0, 0], [3, 0]], [[1.5, 0], [1.5, 4]]], F: [[[0, 0], [0, 4]], [[0, 0], [2.6, 0]], [[0, 2], [2, 2]]], E: [[[0, 0], [0, 4]], [[0, 0], [2.6, 0]], [[0, 2], [2, 2]], [[0, 4], [2.6, 4]]], H: [[[0, 0], [0, 4]], [[2.8, 0], [2.8, 4]], [[0, 2], [2.8, 2]]], V: [[[0, 0], [1.4, 4]], [[1.4, 4], [2.8, 0]]], A: [[[0, 4], [1.4, 0]], [[1.4, 0], [2.8, 4]], [[0.6, 2.5], [2.2, 2.5]]], N: [[[0, 4], [0, 0]], [[0, 0], [2.6, 4]], [[2.6, 4], [2.6, 0]]], X: [[[0.2, 0], [2.6, 4]], [[2.6, 0], [0.2, 4]]] }, RETTI = { L: 1, T: 2, F: 3, E: 4, H: 4, V: 0, A: 0, N: 0, X: 0 };
const lettera = (k, s = 22) => svg(3 * s + 12, 4 * s + 12, LETT[k].map(([a, b]) => L(6 + a[0] * s, 6 + a[1] * s, 6 + b[0] * s, 6 + b[1] * s, 5)).join(''), { fact: { t: 'lettera', k } });
const RETTE = { parallele: ['i binari del treno', 'le righe del quaderno', 'i lati lunghi del righello', 'i lati opposti della porta'], perpendicolari: ['due lati vicini del libro', 'le lancette alle tre', 'il pavimento e il muro', 'la croce della farmacia'], incidenti: ['le lame aperte delle forbici', 'le lancette alle due', 'le stecche del ventaglio', 'i lati di un tetto a punta'] };
PAGES['G3-299'] = {
  mode: 'parallele', title: 'Rette parallele, incidenti e perpendicolari',
  how: { 1: 'Il bambino immagina di allungare le due linee: si incontrano o no? Se si incontrano, controlla con l’angolo di un foglio piegato.', 2: 'Un lato dell’angolo retto della squadra sta sulla retta, la riga sta ferma accanto. Per la parallela la squadra scorre lungo la riga.', 3: 'Il bambino prova l’angolo del foglio in ogni punto dove due linee si toccano.' },
  need: { 1: 'Un foglio piegato due volte: il suo angolo è un angolo retto.', 2: `Riga e squadra, matita appuntita. ${STAMPA}`, 3: 'Un foglio piegato due volte, riga e squadra.' },
  know: { 1: 'Le rette perpendicolari sono anche incidenti: si incontrano e formano 4 angoli retti. Per questo cerchiamo il nome più preciso.', 3: 'Due rette parallele sono sempre alla stessa distanza.' },
  talk: { 1: 'Quali linee parallele vedi in classe?', 2: 'Come controlli che la distanza sia uguale dappertutto?', 3: 'Quali lettere non hanno angoli retti?' },
  fn(lv) {
    const N = ['parallele', 'incidenti', 'perpendicolari'];
    if (lv === 1) {
      const k = V() - 1, I = mix([['parallele', RETTE.parallele[k % 4], 0, [0, 90, 20, 70, 0][k]], ['parallele', RETTE.parallele[(k + 1) % 4], 0, [35, 0, 90, 0, 65][k]], ['perpendicolari', RETTE.perpendicolari[k % 4], 90, 0], ['perpendicolari', RETTE.perpendicolari[(k + 2) % 4], 90, [20, 35, 15, 28, 40][k]], ['incidenti', RETTE.incidenti[k % 4], [50, 60, 40, 130, 55][k], [10, 0, 25, 5, 15][k]], ['incidenti', RETTE.incidenti[(k + 1) % 4], [60, 40, 130, 55, 50][k], [20, 15, 0, 30, 0][k]]].map((x) => x));
      return { html: [
        part('Come stanno le due rette? Cerchia il nome più preciso.', () => cols(I.map(([r, w, g, rot], i) => voce(i, () => { note(r); return `<div style="flex:1 1 auto">${mid(X.rette(g, rot, { w: 132, h: 100 }))}</div>` + choice(N, r, { nokey: 1, stack: 1, fs: 16, fact: { t: 'rette', g } }); void w; }, { h: 128, st: 'padding:7px 10px' })), 2)),
        part('Prova con l’angolo di un foglio piegato: quali disegni hanno angoli retti?', () => { const r = I.map((x, i) => (x[0] === 'perpendicolari' ? 'abcdef'[i] : '')).filter(Boolean); note(r.join(' e ')); return choice('abcdef'.split(''), r, { nokey: 1, minW: 46, gap: 14, fact: { t: 'angretti' } }); }),
        part('Cerca intorno a te.', () => { note(`per esempio, parallele: ${RETTE.parallele[k % 4]}; perpendicolari: ${RETTE.perpendicolari[k % 2]}`); return [row([text('due linee parallele:', { w: 220 }), segna(410)], 8), row([text('due linee perpendicolari:', { w: 220 }), segna(410)], 8)]; })] };
    }
    if (lv === 2) {
      const d = th([3, 2, 4, 3, 2]), [px, up1] = th([[150, 1], [460, 0], [320, 1], [520, 1], [220, 0]]), sl = th([[3, 1], [2, 1], [3, -1], [4, 1], [2, -1]]), GC = 17, GR = 6, x0 = 1, y0 = sl[1] > 0 ? 4 : 1, st = Math.floor(6 / sl[0]) * sl[0];
      const pg = svg(GC * CM + 6, GR * CM + 6, (() => { let b = ''; for (let i = 0; i <= GC; i++) b += L(3 + i * CM, 3, 3 + i * CM, 3 + GR * CM, 1, '#A9CBD6'); for (let j = 0; j <= GR; j++) b += L(3, 3 + j * CM, 3 + GC * CM, 3 + j * CM, 1, '#A9CBD6'); const [ax, ay, bx, by] = [x0, y0, x0 + st, y0 - st / sl[0] * sl[1]]; return b + L(3 + ax * CM, 3 + ay * CM, 3 + bx * CM, 3 + by * CM, 3, X.BLU) + tx(f1(3 + bx * CM + 12), f1(3 + by * CM + 5), 's', 17, { c: X.BLU }); })(), { fact: { t: 'pendenza', sl }, attr: ' data-im-write="1"' });
      return { html: [
        part('Disegna la retta perpendicolare a r che passa per P.', () => (note('la retta passa per P e forma angoli retti con r'), foglio(W, 172, svg(660, 160, L(12, 80, 632, 80, 2.6, X.BLU) + tx(646, 85, 'r', 17, { c: X.BLU }) + L(px - 5, (up1 ? 28 : 132) - 5, px + 5, (up1 ? 28 : 132) + 5, 2.4, X.RED) + L(px - 5, (up1 ? 28 : 132) + 5, px + 5, (up1 ? 28 : 132) - 5, 2.4, X.RED) + tx(px + 16, up1 ? 28 : 138, 'P', 17), { fact: { t: 'perp', px } })))),
        part(`Disegna una retta parallela a r. La distanza è di ${d} cm.`, () => (note(`ogni punto della nuova retta è a ${d} cm da r`), foglio(W, 186, svg(660, 176, L(12, 158, 632, 158, 2.6, X.BLU) + tx(646, 163, 'r', 17, { c: X.BLU }), { fact: { t: 'dist', cm: d } }), undefined, { a: 'flex-end' }))),
        part('Conta i quadretti e disegna una retta parallela a s.', () => { note(`per ogni passo: ${sl[0]} quadretti a destra e 1 ${sl[1] > 0 ? 'in su' : 'in giù'}`); return mid(pg); })] };
    }
    const Q = th([['F', 'L', 'E', 'T', 'V'], ['T', 'H', 'A', 'N', 'F'], ['X', 'E', 'L', 'H', 'A'], ['N', 'H', 'F', 'V', 'L'], ['T', 'X', 'E', 'A', 'V']]), S = th([[0, 1, 2], [2, 3, 0], [4, 1, 5], [5, 1, 3], [0, 5, 3]]).map((i) => [['Due rette parallele non si incontrano mai.', 1], ['Due rette perpendicolari formano 4 angoli retti.', 1], ['Due rette incidenti sono sempre perpendicolari.', 0, 'Due rette incidenti si incontrano, ma non sempre formano angoli retti.'], ['Due rette parallele sono sempre alla stessa distanza.', 1], ['Due rette perpendicolari sono anche parallele.', 0, 'Due rette perpendicolari si incontrano, quindi non sono parallele.'], ['Due rette parallele si incontrano in un punto lontano.', 0, 'Due rette parallele non si incontrano mai.']][i]);
    return { html: [
      part('Quanti angoli retti ha ogni lettera?', () => row(Q.map((k, i) => { const l = lab(i); note(`${k}: ${RETTI[k]}`); return card(`<div style="display:flex;flex-direction:column;align-items:center;gap:9px;width:100%"><div style="align-self:flex-start">${l}</div>${lettera(k)}${box(String(RETTI[k]), { w: 46, fact: { t: 'retti', k } })}</div>`, { w: 127, h: 192, st: 'padding:6px 8px' }); }), 10)),
      part('Vero o falso? Cerchia V o F.', () => S.map(([t, y], i) => voce(i, () => { note(y ? 'V' : 'F'); return `<div style="flex:1 1 auto">${text(t)}</div>` + vf(y, { nokey: 1, fact: { t: 'frase', s: t } }); }, { h: 56 }))),
      part(S.filter((x) => !x[1]).length > 1 ? 'Correggi le frasi false.' : 'Correggi la frase falsa.', () => { S.forEach((x) => { if (!x[1]) note(x[2]); }); return lines(2); })] };
  },
};

/* ------------------------------------------------------------------ G2-166 */
PAGES['G2-166'] = {
  mode: 'riga-compasso', title: 'Disegnare con riga, squadra e compasso',
  how: { 1: 'Il bambino misura i lati già disegnati, poi usa la squadra per l’angolo retto. Il righello parte da 0.', 2: 'Per il cerchio si apre il compasso sul righello, si punta al centro e si gira senza cambiare l’apertura.', 3: 'Prima la figura con i lati, poi il punto medio, poi il cerchio. Il bambino misura l’originale prima di disegnare.' },
  need: { 1: `Righello e squadra. ${STAMPA}`, 2: `Righello, squadra e compasso. ${STAMPA}`, 3: `Righello, squadra e compasso. ${STAMPA}` },
  know: { 2: 'Il centro è il punto dove punta il compasso. Il raggio va dal centro alla circonferenza, la linea che disegni.' },
  talk: { 1: 'Come avete controllato gli angoli?', 2: 'Che cosa succede se il compasso si apre mentre gira?', 3: 'Il compagno ha disegnato la stessa figura? Che cosa mancava nella descrizione?' },
  fn(lv) {
    if (lv === 1) {
      const [q, [a, b], fl] = th([[4, [7, 4], 0], [3, [8, 3], 1], [5, [6, 4], 0], [4, [7, 3], 1], [3, [8, 4], 0]]), h = Math.max(q, b) * CM + 70, ang2 = (w, hh) => svg(w * CM + 24, hh * CM + 24, fl ? L(12 + w * CM, 12, 12 + w * CM, 12 + hh * CM, 2.8) + L(12, 12 + hh * CM, 12 + w * CM, 12 + hh * CM, 2.8) : L(12, 12, 12, 12 + hh * CM, 2.8) + L(12, 12 + hh * CM, 12 + w * CM, 12 + hh * CM, 2.8), { fact: { t: 'duelati', w, h: hh } });
      const tw = fl ? 3 : 4, tht = fl ? 4 : 3;
      return { html: [
        part('Ecco due lati. Finisci la figura con la squadra e il righello.', () => { note(`quadrato con il lato di ${q} cm; rettangolo di ${a} cm per ${b} cm`); return row([col([text(`a) un quadrato: il lato è di ${q} cm`, { fs: 16, w: 262 }), foglio(262, h, ang2(q, q))], 6), col([text(`b) un rettangolo: ${a} cm e ${b} cm`, { fs: 16 }), foglio(401, h, ang2(a, b))], 6)], 12); }),
        part('Finisci il triangolo rettangolo. Poi misura il terzo lato.', () => { note('il terzo lato misura 5 cm'); return card(row([foglio(330, 4 * CM + 50, ang2(tw, tht)), col([text(`Lati dell’angolo retto: ${tw} cm e ${tht} cm.`, { fs: 17, w: 280 }), row([text('Terzo lato:'), box('5', { w: 50, fact: { t: 'terzo', a: tw, b: tht } }), text('cm')], 8)], 16)], 20), { h: 220 }); }),
        part('Controlla con la squadra. Quanti angoli retti hanno?', () => { note('quadrato 4, rettangolo 4, triangolo rettangolo 1'); return row([['quadrato', 4], ['rettangolo', 4], ['triangolo', 1]].map(([w, k]) => row([text(w + ':'), box(String(k), { w: 46, fact: { t: 'angolir', w } })], 7)), 40, 'padding-left:36px'); })] };
    }
    if (lv === 2) {
      const [q, [a, b], r] = th([[3, [8, 4], 3], [4, [7, 3], 2], [2, [9, 4], 3], [4, [8, 3], 2], [3, [7, 4], 3]]), h = Math.max(q, b) * CM + 16, [ta, tb] = th([[5, 3], [6, 3], [7, 2], [5, 2], [8, 3]]);
      return { html: [
        part('Disegna con la squadra e il righello.', () => { note(`quadrato: quattro lati di ${q} cm; rettangolo: ${a} cm e ${b} cm; tutti gli angoli sono retti`); return row([col([text(`a) un quadrato: il lato è di ${q} cm`, { fs: 16, w: 262 }), foglio(262, h, '', { t: 'disegna', cm: q })], 6), col([text(`b) un rettangolo: ${a} cm e ${b} cm`, { fs: 16 }), foglio(401, h, '', { t: 'disegna', cm: a })], 6)], 12); }),
        part(`Disegna un triangolo rettangolo. I lati dell’angolo retto sono di ${ta} cm e ${tb} cm.`, () => (note(`un angolo retto con i lati di ${ta} cm e ${tb} cm, poi il terzo lato`), foglio(W, Math.max(tb, 2.6) * CM + 16, '', { t: 'disegna', cm: ta }))),
        part(`Disegna un cerchio con il compasso. Il raggio è di ${r} cm.`, () => { note(`dal centro C a ogni punto della circonferenza ci sono ${r} cm; da una parte all’altra ci sono ${2 * r} cm`); return [row([foglio(400, 2 * r * CM + 20, svg(34, 30, L(4, 10, 14, 20, 2.4, X.RED) + L(4, 20, 14, 10, 2.4, X.RED) + tx(24, 21, 'C', 16)), { t: 'disegna', cm: 2 * r }), col([text('C è il centro.', { fs: 17 }), text('Disegna anche un raggio.', { fs: 17 }), text('Misura da una parte all’altra del cerchio, passando per C:', { fs: 17, w: 240 }), row([box(String(2 * r), { w: 52, fact: { t: 'giusto', s: `2 × ${r}` } }), text('cm')], 8)], 14)], 20)]; })] };
    }
    const [q, r, w] = th([[4, 2, 'N'], [4, 1, 'E'], [5, 2, 'S'], [4, 2, 'O'], [4, 1, 'N']]), pos = { N: ['superiore', 0, -1], S: ['inferiore', 0, 1], E: ['destro', 1, 0], O: ['sinistro', -1, 0] }[w], H = 6.6 * CM + 20, bw = 332, cx = bw / 2 - pos[1] * r * CM / 2, cy = H / 2 - pos[2] * r * CM / 2, s2 = q * CM / 2, mx = cx + pos[1] * s2, my = cy + pos[2] * s2;
    const orig = svg(bw - 6, Math.round(H), `<g transform="translate(-3 0)">` + `<rect x="${f1(cx - s2)}" y="${f1(cy - s2)}" width="${f1(2 * s2)}" height="${f1(2 * s2)}" fill="none" stroke="${INK}" stroke-width="2.6"/><circle cx="${f1(mx)}" cy="${f1(my)}" r="${f1(r * CM)}" fill="none" stroke="${X.BLU}" stroke-width="2.6"/><circle cx="${f1(mx)}" cy="${f1(my)}" r="3" fill="${X.RED}"/></g>`, { fact: { t: 'originale', q, r, w } });
    return { html: [
      part('Misura la figura. Poi disegnala uguale, a destra, con le stesse misure.', () => { note(`quadrato con il lato di ${q} cm; il centro del cerchio è il punto medio del lato ${pos[0]}, il raggio è di ${r} cm`); return row([foglio(bw, H + 4, orig), foglio(bw, H + 4)], 11); }),
      part('Completa la descrizione.', () => { note(`lato ${q} cm, raggio ${r} cm`); return fra(`Il lato del quadrato è di [${q}] cm. Il raggio del cerchio è di [${r}] cm. Il centro del cerchio è il punto medio di un lato.`, { nokey: 1, fact: { t: 'descrive', q, r }, w: W }); }),
      part('Inventa una figura. Descrivila: un compagno o una compagna la disegna senza vederla.', () => (note('descrizione libera, con le misure e i nomi: lato, centro, raggio, punto medio'), lines(4)))] };
  },
};

/* ------------------------------------------------------------------ G3-994 */
/** fold the squares of Q round a cube: the face of every square (0-5) or null when two squares meet or it is not connected */
function piega(Q) {
  const at = new Map(Q.map((q, i) => [q.join(), i])), F = [], M = [[0, -1], [1, 0], [0, 1], [-1, 0]]; const go = (i, o) => { F[i] = o; M.forEach(([dx, dy], d) => { const j = at.get([Q[i][0] + dx, Q[i][1] + dy].join()); if (j === undefined || F[j]) return; const [b, n, e, s, w, t] = o; go(j, d === 0 ? [n, t, e, b, w, s] : d === 1 ? [e, n, t, s, b, w] : d === 2 ? [s, b, e, t, w, n] : [w, n, b, s, t, e]); }); };
  go(0, [0, 1, 2, 3, 4, 5]); const f = Q.map((_, i) => (F[i] ? F[i][0] : -1)); return f.includes(-1) || new Set(f).size !== Q.length ? null : f;
}
const OPP = { 0: 5, 5: 0, 1: 3, 3: 1, 2: 4, 4: 2 };
const NETS = [[[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]], [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [2, 2]], [[2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]]];
const NO = [[[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]], [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2], [1, 1]], [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3], [3, 1]]];
const reteB = (Q, u, cell, f) => { const w = (Math.max(...Q.map((q) => q[0])) + 1) * u, h = (Math.max(...Q.map((q) => q[1])) + 1) * u; return `<div${fact({ t: 'reteb', Q, ...f })} style="position:relative;width:${w + 3}px;height:${h + 3}px;flex-shrink:0">${Q.map(([c, r], i) => `<div style="position:absolute;left:${c * u}px;top:${r * u}px;width:${u + 2}px;height:${u + 2}px;box-sizing:border-box;border:2.2px solid ${INK};background:#FBF3E4;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:19px;line-height:24px">${cell(i)}</div>`).join('')}</div>`; };
/** where the missing square of a net may stand, said in words: four places in one line beside the four squares of the net */
const DOVE4 = (J, all) => { const u = (i, d) => all.length === 4 && new Set(all.map((z) => z[i])).size === 1 && all.every((z) => J.some((q) => q[i] === z[i] + d && q[1 - i] === z[1 - i])), w = u(1, 1) ? 'sopra uno dei 4 quadrati in fila' : u(1, -1) ? 'sotto uno dei 4 quadrati in fila' : u(0, 1) ? 'a sinistra di uno dei 4 quadrati in colonna' : u(0, -1) ? 'a destra di uno dei 4 quadrati in colonna' : ''; if (!w) throw new Error('it-mat-3: DOVE4 ' + JSON.stringify([J, all])); return `vanno bene 4 posti: ${w}`; };
PAGES['G3-994'] = {
  mode: 'sviluppo-cubo', title: 'Lo sviluppo del cubo, classe terza',
  how: { 1: 'Prima si contano i quadrati: un cubo ha 6 facce. Poi il bambino immagina di piegare il foglio. Se non è sicuro, copia, ritaglia e prova.', 2: 'In una fila, la faccia opposta è sempre due quadrati più in là.', 3: 'Nel dado i punti di due facce opposte fanno sempre 7. Il bambino cerca prima le facce opposte.' },
  need: { 1: 'Carta a quadretti e forbici per provare.', 2: 'Carta a quadretti e forbici per provare.', 3: 'Un dado, carta a quadretti e forbici.' },
  know: 'Lo sviluppo è la figura piana che viene quando apriamo il cubo.',
  talk: { 1: 'Perché non bastano 6 quadrati qualunque?', 2: 'Quante facce si vedono quando il cubo è sul tavolo?', 3: 'Quanti sviluppi diversi ha trovato la classe?' },
  fn(lv) {
    if (lv === 1) {
      const y = th([[0, 1, 3], [2, 6, 1], [4, 0, 2], [3, 5, 0], [6, 4, 5]]), n = th([[0, 1, 2], [4, 3, 6], [2, 5, 1], [6, 0, 4], [3, 6, 0]]), I = mix([...y.map((j) => [NETS[j], 1]), ...n.map((j) => [NO[j], 0])]);
      return { html: [
        part('Conta i quadrati. Poi immagina di piegare: diventa un cubo? Cerchia sì o no.', () => cols(I.map(([Q, r], i) => voce(i, () => { note(`${r ? 'sì' : 'no'}${Q.length !== 6 ? ` (${Q.length} quadrati)` : r ? '' : ' (due facce vanno una sull’altra)'}`); return `<div style="flex:1 1 auto">${mid(X.rete(Q, 34))}</div>` + choice(['sì', 'no'], r ? 'sì' : 'no', { nokey: 1, stack: 1, minW: 48, fact: { t: 'cubo', Q } }); }, { h: 164, st: 'padding:7px 12px' })), 2)),
        part('Un cubo ha facce, spigoli e vertici. Completa.', () => (note('6 facce, 12 spigoli, 8 vertici'), row([box('6', { w: 50, fact: { t: 'cuboha', k: 'facce' } }), text('facce'), box('12', { w: 50, fact: { t: 'cuboha', k: 'spigoli' } }), text('spigoli'), box('8', { w: 50, fact: { t: 'cuboha', k: 'vertici' } }), text('vertici')], 10, 'padding-left:36px')))] };
    }
    if (lv === 2) {
      const [i1, i2] = th([[0, 3], [3, 5], [5, 6], [6, 1], [0, 2]]), LT = 'ABCDEF', q = [NETS[i1], NETS[i2]].map((Q, i) => { const f = piega(Q), a = th([[0, 4], [1, 2], [3, 5], [2, 0], [5, 3]])[i], o = f.indexOf(OPP[f[a]]), b = Q.findIndex((_, j) => j !== a && j !== o), o2 = f.indexOf(OPP[f[b]]); return [Q, a, o, b, o2]; });
      const M = NETS[th([0, 3, 6, 5, 2])], miss = th([1, 5, 0, 4, 0]), J = M.filter((_, i) => i !== miss), all = []; for (let c = -1; c < 6; c++) for (let r = -1; r < 6; r++) if (!J.some((z) => z[0] === c && z[1] === r) && J.some((z) => Math.abs(z[0] - c) + Math.abs(z[1] - r) === 1) && piega([...J, [c, r]])) all.push([c, r]);
      return { html: [
        part('Ogni quadrato è una faccia. Quale faccia sta di fronte, quando chiudi il cubo?', () => cols(q.map(([Q, a, o, b, o2], i) => voce(i, () => { note(`di fronte ad ${LT[a]} c’è ${LT[o]}, di fronte a ${LT[b]} c’è ${LT[o2]}`.replace(/ad ([^AE])/, 'a $1').replace(/fronte a ([AE])/g, 'fronte ad $1')); const pr = (x) => (/[AE]/.test(x) ? 'ad ' : 'a ') + x; return `<div style="display:flex;flex-direction:column;gap:12px;width:100%;align-items:center">${mid(reteB(Q, 46, (j) => LT[j], { l: 1 }), 'height:196px')}${[[a, o], [b, o2]].map(([x, z]) => row([text(`di fronte ${pr(LT[x])}:`), box(LT[z], { w: 46, fact: { t: 'opposta', Q, a: x } })], 8)).join('')}</div>`; }, { h: 316, st: 'align-items:flex-start;padding:8px 8px' })), 2)),
        part('Manca un quadrato. Disegnalo: deve diventare un cubo.', () => { note(`${DOVE4(J, all)}; per provare: copia, ritaglia e piega`); return mid(X.rete(J.map(([c, r]) => [c + 2, r + 1]), 37, { g: [11, 6] }).replace(/data-im-fact="[^"]*"/, fact({ t: 'manca', J, all }).trim())); })] };
    }
    const Q = [NETS[th([0, 3, 5, 6, 2])], NETS[th([3, 6, 0, 1, 5])]], D2 = Q.map((q, i) => { const f = piega(q), base = K.makeRng(`im|dado|${V()}|${i}`), p = base.shuffle([1, 2, 3]), v = {}; [[0, 5], [1, 3], [2, 4]].forEach(([x, y], j) => { const s = base.int(0, 1); v[x] = s ? p[j] : 7 - p[j]; v[y] = 7 - v[x]; }); const n = f.map((x) => v[x]), show = base.shuffle([[0, 5], [1, 3], [2, 4]].map(([x, y]) => (base.int(0, 1) ? x : y))); return [q, n, f.map((x) => show.includes(x))]; });
    return { html: [
      part('Nel dado le facce opposte fanno 7. Quali numeri mancano?', () => cols(D2.map(([q, n, s], i) => voce(i, () => { note('dall’alto in basso, da sinistra a destra: ' + q.map((z, j) => [z, n[j], s[j]]).sort((a, b) => a[0][1] - b[0][1] || a[0][0] - b[0][0]).filter((z) => !z[2]).map((z) => z[1]).join(', ')); return mid(reteB(q, 48, (j) => (s[j] ? (K.page().printed.push(String(n[j])), n[j]) : box(String(n[j]), { w: 36, h: 36 })), { n, s: s.map(Number) }), 'flex:1 1 auto'); }, { h: 214 })), 2)),
      part('Completa.', () => { const A = th([[1, 2, 3], [6, 5, 4], [1, 4, 5], [2, 6, 3], [5, 1, 3]]); note(A.map((a) => `di fronte a ${a} c’è ${7 - a}`).join(', ')); return row(A.map((a) => row([text(`di fronte a ${a} c’è`), (box(String(7 - a), { w: 44, fact: { t: 'sette', a } }))], 8)), 34, 'padding-left:36px'); }),
      part('Disegna uno sviluppo del cubo diverso da questi due. Poi copialo, ritaglia e piega.', () => { note('ci sono 11 sviluppi diversi del cubo; la prova è piegare'); return mid(svg(18 * 32 + 4, 7 * 32 + 4, (() => { let b = ''; for (let i = 0; i <= 18; i++) b += L(2 + i * 32, 2, 2 + i * 32, 2 + 7 * 32, 1, '#A9CBD6'); for (let j = 0; j <= 7; j++) b += L(2, 2 + j * 32, 2 + 18 * 32, 2 + j * 32, 1, '#A9CBD6'); return b; })(), { attr: ' data-im-write="1"' })); })] };
  },
};

/* ------------------------------------------------------------------ G3-179 */
const PENTA = (a) => a, rettg = (a, b) => [[0, 0], [a, 0], [a, b], [0, b]], tri = (a, b, c) => { const x = (a * a + b * b - c * c) / (2 * a), y = Math.sqrt(b * b - x * x); return [[x, 0], [a, y], [0, y]]; };
/** a pentagon like a house: walls a, roof b, floor c */
const casa = (a, b, c) => { const h = Math.sqrt(b * b - c * c / 4); return [[c / 2, 0], [c, h], [c, h + a], [0, h + a], [0, h]]; };
PAGES['G3-179'] = {
  mode: 'perimetro', title: 'Il perimetro: misuro i lati e calcolo, classe terza',
  how: { 1: 'Il bambino percorre il contorno con il dito e somma un lato alla volta. Segna i lati già contati.', 2: 'Prima si misurano tutti i lati, poi si somma. Il righello parte da 0.', 3: 'Nel quadrato basta conoscere un lato, nel rettangolo due. I trattini segnano i lati uguali.' },
  need: { 1: '', 2: `Righello. ${STAMPA}`, 3: 'Righello.' },
  know: 'Il perimetro è la misura di tutto il contorno: la somma dei lati.',
  talk: { 1: 'Quando serve sapere il perimetro, nella vita di ogni giorno?', 2: 'Due figure diverse possono avere lo stesso perimetro?', 3: 'Quale calcolo è più veloce per il quadrato?' },
  fn(lv) {
    if (lv === 1) {
      const [t, r, q, p, a4] = th([[[5, 4, 3], [6, 2], 5, [2, 3, 4], [4, 3]], [[6, 5, 4], [7, 3], 4, [3, 3, 4], [5, 2]], [[7, 5, 5], [5, 4], 6, [2, 4, 5], [6, 3]], [[8, 6, 5], [9, 4], 7, [3, 4, 6], [7, 5]], [[6, 4, 4], [8, 5], 3, [4, 3, 4], [5, 4]]]);
      const F = [['triangolo', tri(...t), [`${t[2]} cm`, `${t[0]} cm`, `${t[1]} cm`], t.reduce((x, y) => x + y)], ['rettangolo', rettg(...r), [`${r[0]} cm`, `${r[1]} cm`, `${r[0]} cm`, `${r[1]} cm`], 2 * (r[0] + r[1])], ['quadrato', rettg(q, q), [0, 0, 0, 0].map(() => `${q} cm`), 4 * q], ['pentagono', casa(...p), [p[1], p[0], p[2], p[0], p[1]].map((x) => `${x} cm`), 2 * p[0] + 2 * p[1] + p[2]]], ord = th([[0, 1, 2, 3], [2, 0, 3, 1], [3, 1, 0, 2], [1, 3, 2, 0], [0, 2, 1, 3]]);
      return { html: [
        part('Le figure non sono a grandezza naturale. Somma i lati e scrivi il perimetro.', () => cols(ord.map((j, i) => voce(i, () => { const [n, P, l, k] = F[j]; note(`${l.map((x) => x.replace(' cm', '')).join(' + ')} = ${k} cm`); const mw = Math.max(...P.map((z) => z[0])), mh = Math.max(...P.map((z) => z[1])), s = Math.min(170 / mw, 90 / mh); return `<div style="display:flex;flex-direction:column;align-items:center;gap:10px;flex:1 1 auto">${text(n, { fs: 16 })}${mid(poligono(P, l, s), 'height:132px')}${row([text('perimetro:'), box(String(k), { w: 58, fact: { t: 'perim', l } }), text('cm')], 8)}</div>`; }, { h: 220, top: 1, st: 'padding:7px 8px' })), 2)),
        part('Per il quadrato c’è un’operazione più corta. Scrivila.', () => (note(`4 × ${q} = ${4 * q}`), segna(300))),
        part('Calcola il perimetro senza disegno.', () => { const [z, [a, b]] = th([[8, [10, 3]], [9, [12, 5]], [10, [9, 2]], [11, [8, 7]], [13, [11, 4]]]); return cols([[`quadrato, lato ${z} cm:`, 4 * z, [z, z, z, z]], [`rettangolo, ${a} cm e ${b} cm:`, 2 * (a + b), [a, b, a, b]]].map(([w, k, l], i) => voce(i, () => { note(`${k} cm`); return `<div style="flex:1 1 auto">${text(w, { fs: 17, w: 176 })}</div>` + box(String(k), { w: 52, fact: { t: 'perim', l: l.map((x) => `${x} cm`) } }) + text('cm'); }, { h: 60 })), 2); })] };
    }
    if (lv === 2) {
      const [r, t, q] = th([[[5, 3], [6, 5, 5], 4], [[6, 2], [7, 4, 5], 4], [[4, 2], [5, 4, 3], 3], [[6, 3], [7, 5, 6], 4], [[7, 1], [7, 5, 4], 4]]), q2 = q % 1 ? 4 : q, F = [[rettg(...r), 2 * (r[0] + r[1]), `${r[0]} + ${r[1]} + ${r[0]} + ${r[1]}`, [r[0], r[1], r[0], r[1]], 0], [tri(...t), t[0] + t[1] + t[2], t.join(' + '), [t[2], t[0], t[1]], 1], [rettg(q2, q2), 4 * q2, [q2, q2, q2, q2].join(' + '), [q2, q2, q2, q2], 2]];
      const alto = (P) => Math.max(...P.map((z) => z[1])), agg = Math.max(0, Math.round((11 - F.reduce((a, f) => a + alto(f[0]), 0)) * CM / 3));
      const same = new Set(F.map((x) => x[1])).size === 1 ? 'tutte e tre le figure hanno lo stesso perimetro' : F[1][1] === F[2][1] ? 'il triangolo e il quadrato hanno lo stesso perimetro' : F[0][1] === F[2][1] ? 'il rettangolo e il quadrato hanno lo stesso perimetro' : F[0][1] === F[1][1] ? 'il rettangolo e il triangolo hanno lo stesso perimetro' : 'le figure hanno perimetri diversi';
      return { html: [
        part('Misura i lati con il righello. Poi calcola il perimetro.', () => F.map(([P, k, s, l], i) => voce(i, () => { note(`${s} = ${k} cm`); return `<div style="width:300px">${mid(poligono(P, [], CM, { px: 6, py: 5 }))}</div>` + col([row([nome('Lati', 40), segna(210)], 8), row([text('perimetro:'), box(String(k), { w: 58, fact: { t: 'perimreale', l } }), text('cm')], 8)], 12); }, { h: alto(P) * CM + 22 + agg }))),
        part('Confronta i tre perimetri. Che cosa noti?', () => (note(same), lines(2)))] };
    }
    const [q, r, p, o, u] = th([[7, [8, 5], 12, ['Un orto rettangolare è lungo 9 m e largo 4 m. Quanti metri di rete servono per tutto il contorno?', 9, 4], 0], [9, [7, 4], 14, ['Una cornice rettangolare è lunga 30 cm e larga 20 cm. Quanti centimetri di nastro servono per tutto il contorno?', 30, 20], 1], [6, [9, 6], 16, ['Un campo da gioco rettangolare è lungo 25 m e largo 12 m. Quanti metri fai con un giro completo?', 25, 12], 0], [8, [6, 5], 18, ['Un tappeto rettangolare è lungo 3 m e largo 2 m. Quanti metri di frangia servono per tutto il contorno?', 3, 2], 0], [11, [8, 3], 12, ['Una piscina rettangolare è lunga 15 m e larga 8 m. Quanti metri di corda servono per tutto il contorno?', 15, 8], 0]]), sol = []; for (let b = 1; b <= p / 4; b++) sol.push(`${p / 2 - b} cm e ${b} cm`);
    return { html: [
      part('Le figure non sono a grandezza naturale. I trattini segnano i lati uguali. Calcola il perimetro.', () => cols([[rettg(q, q), [`${q} cm`], [[0, 1], [1, 1], [2, 1], [3, 1]], 4 * q, `4 × ${q}`, [q, q, q, q]], [rettg(...r), [`${r[0]} cm`, `${r[1]} cm`], [[0, 1], [1, 2], [2, 1], [3, 2]], 2 * (r[0] + r[1]), `2 × ${r[0]} + 2 × ${r[1]}`, [...r, ...r]]].map(([P, l, e, k, s, al], i) => voce(i, () => { note(`${s} = ${k} cm`); return mid(poligono(P, l, Math.min(82 / P[1][0], 80 / P[2][1]), { eq: e, px: 56, py: 30 })) + col([text('perimetro:', { fs: 16 }), row([box(String(k), { w: 56, fact: { t: 'perim', l: al.map((x) => `${x} cm`) } }), text('cm')], 6)], 5); }, { h: 152, st: 'padding:7px 6px;gap:4px' })), 2)),
      part(`Disegna due rettangoli diversi con il perimetro di ${p} cm. Il lato di un quadretto è 1 cm.`, () => { note(`per esempio ${sol.slice(0, 3).join('; ')}`); return mid(X.carta(17, 5, { attrs: fact({ t: 'dueret', p }).trim() })); }),
      part('Risolvi il problema.', () => prob(null, o[0], () => [opera(`2 × ${o[1]} + 2 × ${o[2]}`, 2 * (o[1] + o[2]), u ? 'cm' : 'm', { key: `2 × ${o[1]} + 2 × ${o[2]} = ${2 * (o[1] + o[2])} ${u ? 'cm' : 'm'}, oppure ${o[1]} + ${o[2]} + ${o[1]} + ${o[2]}` })], { gap: 11 }))] };
  },
};
module.exports = { PAGES, piega, OPP, poligono, foglio };
void read; void eq; void siNo; void griglia; void scelta; void giro; void tavola; void R; void PENTA; void many; void pick; void ri;

/**
 * _it-mat-2-geometria.js (batch it-mat-2, classe seconda): G2-963 punto, retta, semiretta, segmento · G2-964 figures on squared paper · G2-967 the
 * pianta of a building. What the child measures is drawn at its real size (1 cm = 37.8 px, print at 100 %).
 */
'use strict';
const P2 = require('./_it-mat-2-parti.js');
const { K, INK, th, mid, voce, siNo, vf } = P2;
const { T, W, D, part, lab, card, cols, col, row, text, read, fact, box, eq, choice, lines, svg, tx, seat, spots, note, page, many, ri, look } = K;
const PAGES = {}, CM = D.CM, R1 = (x) => Math.round(x * 10) / 10, BL = '#2C5A99';
const V0 = () => page().v - 1;

/* ------------------------------------------------------------------ G2-963: lines on a small sheet */
const dot = (x, y, s, dx = 0, dy = -13) => `<circle cx="${R1(x)}" cy="${R1(y)}" r="5" fill="${INK}"/>` + (s ? tx(x + dx, y + dy, s, 19) : '');
const str = (a, b, dash) => `<line x1="${R1(a[0])}" y1="${R1(a[1])}" x2="${R1(b[0])}" y2="${R1(b[1])}" stroke="${BL}" stroke-width="3"${dash ? ' stroke-dasharray="5 6"' : ''} stroke-linecap="${dash ? 'butt' : 'round'}"/>`;
/** kind: punto | segmento | retta | semiretta; the line goes through the middle at the angle ang; a dashed end = it goes on */
function linea(kind, names, ang, o = {}) {
  const w = o.w || 190, h = o.h || 96, a = ang * Math.PI / 180, c = [w / 2, h / 2 + 5], L = Math.min((w / 2 - 17) / Math.max(0.01, Math.abs(Math.cos(a))), (h / 2 - 15) / Math.max(0.01, Math.abs(Math.sin(a)))), at = (t) => [c[0] + Math.cos(a) * t, c[1] - Math.sin(a) * t], v = Math.abs(ang) > 60, off = v ? [17, 5] : [0, -13];
  let b = '';
  if (kind === 'punto') b = dot(c[0], c[1], names[0]);
  else if (kind === 'segmento') { const p = at(-L * (ang && !v ? 0.52 : 0.8)), q = at(L * (ang && !v ? 0.52 : 0.8)); b = str(p, q) + dot(...p, names[0], ...off) + dot(...q, names[1], ...off); }
  else if (kind === 'retta') { b = str(at(-L * 0.68), at(L * 0.68)) + str(at(-L), at(-L * 0.7), 1) + str(at(L * 0.7), at(L), 1) + tx(at(L * 0.45)[0] + (v ? 14 : 0), at(L * 0.45)[1] - (v ? 0 : 11), names[0], 19, { c: BL }); }
  else { const p = at(-L * 0.85); b = str(p, at(L * 0.62)) + str(at(L * 0.64), at(L), 1) + dot(...p, names[0], ...off); }
  return svg(w, h, b, { attr: ` data-im-linea="${kind}" data-im-ang="${ang}"`, fact: { t: 'linea', kind } });
}
const SE = 'segmento', RE = 'retta', PU = 'punto', SR = 'semiretta';
const LN1 = [
  [[SE, 'AB', 0], [RE, 'r', 24], [PU, 'P', 0], [RE, 's', 0], [SE, 'CD', -24], [PU, 'K', 0]],
  [[RE, 'r', 0], [PU, 'M', 0], [SE, 'EF', 24], [SE, 'GH', 0], [PU, 'T', 0], [RE, 's', -24]],
  [[PU, 'Q', 0], [SE, 'LM', 24], [RE, 'r', 24], [PU, 'Z', 0], [RE, 's', 0], [SE, 'NP', 0]],
  [[SE, 'RS', -24], [PU, 'B', 0], [RE, 'r', 0], [SE, 'TV', 0], [RE, 's', 24], [PU, 'H', 0]],
  [[RE, 'r', -24], [SE, 'PQ', 0], [SE, 'VZ', 24], [PU, 'D', 0], [PU, 'L', 0], [RE, 's', 0]],
];
// points to join: name, x, y on a sheet of 640 x 170; the two segments
const PUNTI = [
  [[['D', 60, 50], ['H', 300, 118], ['E', 380, 40], ['A', 590, 128]], ['DH', 'EA']], [[['B', 70, 128], ['F', 270, 44], ['L', 400, 60], ['N', 580, 60]], ['BF', 'LN']],
  [[['C', 90, 40], ['G', 90, 134], ['M', 210, 126], ['R', 560, 48]], ['CG', 'MR']], [[['A', 60, 86], ['P', 330, 86], ['S', 410, 132], ['T', 570, 38]], ['AP', 'ST']], [[['E', 80, 134], ['O', 250, 40], ['B', 420, 36], ['D', 420, 136]], ['EO', 'BD']],
];
const VF1 = [[['Il segmento ha due estremi.', 1], ['La retta ha un inizio.', 0]], [['La retta continua da tutte e due le parti.', 1], ['Il segmento non finisce mai.', 0]], [['La retta ha due estremi.', 0], ['Il segmento si può misurare.', 1]], [['Il segmento ha un inizio e una fine.', 1], ['La retta si può misurare con il righello.', 0]], [['Il segmento continua da tutte e due le parti.', 0], ['La retta non ha una fine.', 1]]];
const MI = [[['PR', 7], ['MN', 4], ['CD', 9], ['EF', 5]], [['AB', 6], ['GH', 10], ['LM', 3], ['ST', 8]], [['TV', 5], ['RS', 9], ['AC', 11], ['BD', 6]], [['NP', 8], ['EF', 4], ['PQ', 7], ['HL', 10]], [['VZ', 11], ['BC', 3], ['MR', 8], ['DE', 6]]];
const OVO = [['orizzontale', 'obliqua', 'verticale'], ['verticale', 'orizzontale', 'obliqua'], ['obliqua', 'verticale', 'orizzontale'], ['orizzontale', 'verticale', 'obliqua'], ['verticale', 'obliqua', 'orizzontale']], ANG = { orizzontale: 0, verticale: 90, obliqua: 38 };
const DIS = [[6, 'AB'], [7, 'CD'], [4, 'EF'], [5, 'GH'], [9, 'LM']];
const LN3 = [[[SR, 'A', 0], [SE, 'BC', 0], [RE, 'r', 0]], [[RE, 'r', 0], [SR, 'D', 0], [SE, 'EF', 0]], [[SE, 'GH', 0], [RE, 'r', 0], [SR, 'M', 0]], [[SR, 'P', 0], [RE, 'r', 0], [SE, 'NP', 0]], [[SE, 'TV', 0], [SR, 'O', 0], [RE, 'r', 0]]];
const QU = [['D', 'E', 'F', 'G'], ['E', 'F', 'G', 'H'], ['L', 'M', 'N', 'P'], ['P', 'Q', 'R', 'S'], ['M', 'P', 'T', 'V']];
const AC = [[8, 3, 12, 5], [6, 4, 13, 8], [7, 5, 14, 6], [9, 4, 15, 8], [5, 6, 12, 8]];
const seg = (n, cm) => svg(cm * CM + 44, 46, str([22, 32], [22 + cm * CM, 32]) + dot(22, 32, n[0]) + dot(22 + cm * CM, 32, n[1]), { attr: ` data-im-cm="${cm}"` });
PAGES['G2-963'] = {
  mode: 'linee', title: 'Punto, retta, semiretta e segmento, classe seconda',
  how: {
    1: 'Le parti tratteggiate dicono che la linea continua, anche se il foglio finisce. I pallini neri sono gli estremi. Nell’esercizio 2 il bambino appoggia il righello ai due punti e traccia una linea sola, senza fretta.',
    2: 'Il bambino mette lo zero del righello sul primo punto e legge il numero sul secondo. Poi guarda come sono messe le linee e disegna un segmento da solo.',
    3: 'La semiretta comincia da un punto e continua da una parte sola. Per trovare tutti i segmenti conviene un ordine: prima quelli che cominciano dal primo punto, poi quelli che cominciano dal secondo.',
  },
  need: { 1: 'Righello e matita.', 2: 'Righello e matita. Stampare al 100 %: così i segmenti hanno la lunghezza vera.', 3: 'Righello e matita.' },
  know: { 1: 'I punti si indicano con lettere maiuscole, le rette con lettere minuscole, il segmento con le lettere dei suoi estremi.', 2: 'È orizzontale la linea come il pavimento, è verticale quella come un filo a piombo; tutte le altre sono oblique.', 3: 'Con 4 punti su una retta si formano 6 segmenti: 3 dal primo punto, 2 dal secondo, 1 dal terzo. AB e BA sono lo stesso segmento.' },
  talk: { 1: 'Dove vedi un segmento in classe? Una retta si può disegnare tutta?', 2: 'Che cosa succede se non parti dallo zero del righello?', 3: 'Come fai a essere sicuro di averli trovati tutti?' },
  fn(lv) {
    if (lv === 1) { const [pt, sg] = th(PUNTI); return { html: [part('Che cosa vedi? Cerchia il nome.', () => cols(th(LN1).map(([k, n, a], i) => voce(i, () => col([mid(linea(k, n, a, { w: 176, h: 78 })), choice([PU, RE, SE], k, { fs: 15, gap: 3, nw: 1 }).replace(/style="font-size:15px/g, 'style="padding:4px 7px;font-size:15px')], 4, 'align-items:center;flex:1'), { h: 142, top: 1, st: 'padding:6px 5px;gap:0;flex-direction:column;align-items:stretch' })), 3)),
      part(`Usa il righello. Disegna il segmento ${sg[0]} e il segmento ${sg[1]}.`, () => (note(`una linea da ${sg[0][0]} a ${sg[0][1]} e una da ${sg[1][0]} a ${sg[1][1]}`), look(svg(640, 166, pt.map(([n, x, y]) => dot(x, y, n)).join(''), { attr: ` data-im-punti="${pt.map((p) => p.join()).join(';')}"` }), 180))),
      part('Vero o falso? Cerchia V o F.', () => cols(th(VF1).map(([s, y], i) => voce(i, () => `<div style="width:186px">${text(s, { fs: 17 })}</div>` + vf(!!y, { fact: { t: 'detto', s } }), { h: 64, st: 'justify-content:space-between' })), 2))] }; }
    if (lv === 2) { const [n, nm] = th(DIS); return { html: [part('Misura i segmenti con il righello.', () => col(th(MI).map(([s, c], i) => voce(i, () => { note(`${s} ${c} cm`); return `<div style="width:466px">${seg(s, c)}</div>` + row([text(`${s} =`), box(String(c), { w: 52, fact: { t: 'misura', c } }), text('cm')], 8); }, { h: 60, st: 'padding:3px 12px;gap:0' })), 8)),
      part('Come è messa la linea? Cerchia la parola.', () => cols(th(OVO).map((o, i) => voce(i, () => col([mid(linea(SE, '  ', ANG[o], { w: 160, h: 110 })), choice(['orizzontale', 'verticale', 'obliqua'], o, { stack: 1, fs: 16, fact: { t: 'messa', a: ANG[o] } })], 6, 'align-items:center;flex:1'), { h: 236, top: 1, st: 'padding:7px 6px;gap:0' })), 3)),
      part(`Disegna il segmento ${nm}: è lungo ${n} cm. Parti dal punto ${nm[0]}.`, () => (note(`un segmento di ${n} cm, con ${nm[1]} alla fine`), look(svg(640, 74, dot(60, 50, nm[0]), {}), 86)))] }; }
    const q = th(QU), [ab, bc, ac, x] = th(AC), S6 = [0, 1, 2].flatMap((i) => [1, 2, 3].filter((j) => j > i).map((j) => q[i] + q[j]));
    return { html: [part('La semiretta comincia in un punto e poi non finisce. Cerchia i nomi.', () => cols(th(LN3).map(([k, n, a], i) => voce(i, () => col([mid(linea(k, n, a, { w: 176, h: 72 })), choice([RE, SR, SE], k, { stack: 1, fs: 16 })], 6, 'align-items:center;flex:1'), { h: 200, top: 1, st: 'padding:7px 6px;gap:0' })), 3)),
      part('Quattro punti sulla stessa retta: scrivi tutti i segmenti. Il primo c’è già.', () => { note(S6.join(', ') + ' (l’ordine può cambiare)'); return look(col([svg(620, 58, str([40, 38], [580, 38]) + str([8, 38], [36, 38], 1) + str([584, 38], [612, 38], 1) + [70, 220, 390, 540].map((p, i) => dot(p, 38, q[i])).join(''), { attr: ` data-im-quattro="${q.join('')}"` }), row([text(S6[0], { fs: 22, w: 70, st: 'text-align:center' }), ...S6.slice(1).map((s) => box(s, { w: 82, h: 46 }))], 14)], 14, 'align-items:center'), 160, { fact: { t: 'segmenti', q } }); }),
      part('Il punto B sta sul segmento AC. Calcola e scrivi i centimetri.', () => cols([[ab, bc, ab + bc, 'AC'], [ac, x, ac - x, 'BC']].map(([a, b, r, s], i) => voce(i, () => { note(`${s} = ${r} cm`); return col([mid(svg(240, 50, str([22, 34], [218, 34]) + dot(22, 34, 'A') + dot(R1(22 + 196 * (i ? b / a : a / (a + b))), 34, 'B') + dot(218, 34, 'C'))), text(i ? `AC = ${a} cm, AB = ${b} cm` : `AB = ${a} cm, BC = ${b} cm`), row([text(`${s} =`), box(String(r), { w: 58, fact: { t: 'parti', a, b, op: i ? '-' : '+' } }), text('cm')], 8)], 9); }, { h: 152, top: 1 })), 2))], key: 'I disegni dell’esercizio 3 sono rimpiccioliti: non si misura, si calcola.' };
  },
};

/* ------------------------------------------------------------------ G2-964: squares of 1 cm */
const carta = (c, r, o = {}) => D.paper(c, r, o.s || CM, { m: 2, ...o }).replace('<svg ', `<svg data-im-carta="${c}x${r}" `);
const rett = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], tri = (x, y, w, h) => [[x, y], [x, y + h], [x + w, y + h]];
// level 1: triangle legs [across, up], rectangle, square; then two figures to name
const F1 = [
  { c: [['t', 4, 3], ['r', 7, 2], ['r', 4, 4]], n: [['r', 5, 3], ['t', 5, 3]] }, { c: [['r', 6, 3], ['t', 3, 3], ['r', 3, 3]], n: [['r', 3, 3], ['r', 6, 3]] },
  { c: [['r', 3, 3], ['r', 7, 3], ['t', 5, 3]], n: [['t', 4, 3], ['r', 3, 3]] }, { c: [['t', 6, 3], ['r', 4, 4], ['r', 5, 2]], n: [['r', 6, 2], ['r', 3, 3]] }, { c: [['r', 7, 3], ['t', 4, 4], ['r', 2, 2]], n: [['r', 3, 3], ['t', 6, 3]] },
];
const nomeF = ([k, w, h]) => (k === 't' ? 'triangolo' : w === h ? 'quadrato' : 'rettangolo'), fig = ([k, w, h], x, y) => (k === 't' ? tri : rett)(x, y, w, h);
const F2 = [[[8, 3], [4, 6], 5, [6, 3], 4], [[9, 2], [5, 4], 4, [7, 4], 3], [[7, 4], [3, 6], 4, [5, 2], 4], [[8, 4], [5, 3], 3, [7, 3], 4], [[9, 3], [4, 5], 5, [6, 4], 3]];
const F3 = [[18, '9 per 2, 6 per 3 (oppure 18 per 1)', [5, 3], 0], [12, '12 per 1, 6 per 2, 4 per 3', [6, 2], 1], [16, '16 per 1, 8 per 2, 4 per 4', [4, 3], 0], [20, '10 per 2, 5 per 4 (oppure 20 per 1)', [6, 3], 1], [24, '12 per 2, 8 per 3, 6 per 4 (oppure 24 per 1)', [6, 4], 0]];
const DICE = [['Emma dice: «Ogni rettangolo è un quadrato.» Ha ragione?', 0, 'perché: non tutti i rettangoli hanno i lati uguali'], ['Omar dice: «Ogni quadrato è anche un rettangolo.» Ha ragione?', 1, 'perché: anche il quadrato ha quattro angoli retti'], ['Chen dice: «Tutti i triangoli hanno un angolo retto.» Ha ragione?', 0, 'perché: ci sono triangoli senza angolo retto'], ['Ioana dice: «Il rettangolo ha i lati opposti uguali.» Ha ragione?', 1, 'perché: i due lati lunghi sono uguali e i due lati corti sono uguali'], ['Edoardo dice: «Un quadrato ha due lati più lunghi degli altri.» Ha ragione?', 0, 'perché: il quadrato ha tutti i lati uguali']];
PAGES['G2-964'] = {
  mode: 'quadretti', title: 'Disegno figure geometriche sul quaderno a quadretti',
  how: {
    1: 'Il bambino parte dal pallino e conta i quadretti della figura: quanti in larghezza? Quanti in altezza? Segna i vertici con un punto, poi li unisce con il righello.',
    2: 'Il bambino disegna le figure partendo dai pallini. Prima conta e segna i vertici, poi traccia i lati con il righello. Nell’esercizio 2 disegna solo il lato che manca e scrive il nome.',
    3: 'Il bambino cerca due rettangoli diversi con lo stesso numero di quadretti dentro. Poi trova il vertice che manca e conta i lati dei quadretti lungo il bordo.',
  },
  need: 'Righello e matita ben temperata. Al 100 % ogni quadretto misura 1 cm.',
  know: { 1: 'Un quadrato è un rettangolo con tutti i lati uguali: per questo il suo nome più preciso è quadrato.', 2: 'Un triangolo con un angolo retto si chiama triangolo rettangolo.', 3: 'Due rettangoli girati (9 per 2 e 2 per 9) hanno la stessa forma: conviene cercarne uno davvero diverso.' },
  talk: { 1: 'Perché conviene segnare prima i vertici?', 2: 'Come sai quanto deve essere lungo il lato che manca?', 3: 'Due figure con gli stessi quadretti dentro hanno anche lo stesso bordo?' },
  fn(lv) {
    if (lv === 1) { const d = th(F1), H = d.c.map((f) => f[2]), y = [1, 2 + H[0], 3 + H[0] + H[1]], rows = y[2] + H[2] + 1; return { html: [part('Copia le figure. Parti dal pallino e usa il righello.', () => (note(d.c.map((f) => `${nomeF(f)} ${f[1]} per ${f[2]}`).join(', ')), mid(carta(17, rows, { figs: d.c.map((f, i) => [fig(f, 1, y[i]), { c: BL }]), attrs: `data-im-fact='${JSON.stringify({ t: 'copia', L: d.c })}'` }).replace('</svg>', y.map((q, i) => `<circle cx="${R1(2 + 9 * CM)}" cy="${R1(2 + q * CM)}" r="6" fill="${T.coral}" data-im-via="${i}"/>`).join('') + '</svg>')))),
      part('Quale nome è il più preciso? Cerchialo.', () => cols(d.n.map((f, i) => voce(i, () => row([mid(carta(f[1] + 2, f[2] + 2, { s: 19, figs: [[fig(f, 1, 1), { c: BL }]] }), 'width:158px'), choice(['quadrato', 'rettangolo', 'triangolo'], nomeF(f), { stack: 1, fs: 16, fact: { t: 'figura', f } })], 12), { h: 124 })), 2))] }; }
    if (lv === 2) { const [[a, b], [c, e], s, [m, n], q] = th(F2), M = (x, y, k) => `<circle cx="${R1(2 + x * CM)}" cy="${R1(2 + y * CM)}" r="6" fill="${T.coral}"/>` + tx(2 + x * CM - 15, 2 + y * CM + 6, k, 18, { c: T.teal, f: "'Baloo 2'" }), g = Math.max(b, s), rows = 1 + g + 1 + e + 1; void g;
      return { html: [part('Disegna le figure con il righello. Parti dai pallini.', () => { note(`a) rettangolo ${a} per ${b}`); note(`b) triangolo con i lati di ${c} e ${e} quadretti vicino all’angolo retto`); note(`c) quadrato con il lato di ${s} quadretti`); return col([text(`a) un rettangolo lungo ${a} quadretti e alto ${b}`), text(`b) un triangolo con un angolo retto: i due lati vicini sono lunghi ${c} e ${e} quadretti`), text(`c) un quadrato con il lato di ${s} quadretti`), mid(carta(17, Math.min(11, rows), { attrs: `data-im-fact='${JSON.stringify({ t: 'disegna', a, b, c, e, s })}'` }).replace('</svg>', M(1, 1, 'a') + M(1, 2 + Math.max(b, 3), 'b') + M(11, 1, 'c') + '</svg>'))], 5); }),
        part('Disegna il lato che manca. Scrivi il nome della figura.', () => cols((V0() % 2 ? [['r', q, q], ['r', m, n]] : [['r', m, n], ['r', q, q]]).map((f, i) => voce(i, () => { const z = rett(1, 1, f[1], f[2]); return row([mid(carta(9, f[2] + 2, { s: 17, figs: [[i ? [z[1], z[0], z[3], z[2]] : [z[0], z[1], z[2], z[3]], { open: 1, c: BL }]] })), P2.K.box(nomeF(f), { w: 104, h: 40, fact: { t: 'figura', f } })], 9) + (note(nomeF(f)), ''); }, { h: 134 })), 2))] }; }
    const [k, sol, [p, r], miss] = th(F3), [d, yes, why] = th(DICE), z = rett(1, 1, p, r), Z = z.filter((_, i) => i !== [2, 0, 1, 3, 2][V0() % 5]);
    void miss; return { html: [part(`Disegna due rettangoli diversi con ${k} quadretti dentro.`, () => (note(sol), mid(carta(17, 9, { attrs: `data-im-fact='${JSON.stringify({ t: 'dentro', k })}'` })))),
      part('Ecco tre vertici di un rettangolo. Trova il quarto e disegna i lati.', () => (note(`il bordo è lungo ${2 * (p + r)} lati di quadretto`), row([carta(p + 2, r + 2, { s: CM * 0.75 }).replace('</svg>', Z.map(([x, y]) => `<circle cx="${R1(2 + x * CM * 0.75)}" cy="${R1(2 + y * CM * 0.75)}" r="6" fill="${INK}"/>`).join('') + '</svg>'), col([text('Quanto è lungo tutto il bordo?\nConta i lati dei quadretti.'), row([box(String(2 * (p + r)), { w: 66, h: 42, fact: { t: 'bordo', p, r } }), text('lati')], 9)], 14)], 34))),
      part(d, () => row([siNo(!!yes, { fact: { t: 'detto', s: d } }), lines(1, 'Perché', why, 500, 38)], 18))] };
  },
};

/* ------------------------------------------------------------------ G2-967 */
const cubi = (H) => H.flat().reduce((a, b) => a + b, 0), chiave = (H) => H.map((r) => r.join('')).join('/');
/** every tower can be seen, and no empty square hides behind a tower */
const siVede = (H) => { for (let r = 0; r < H.length - 1; r++) for (let c = 0; c < H[0].length; c++) if ((H[r][c] && H[r][c] <= Math.max(0, H[r + 1][c])) || (!H[r][c] && H[r + 1][c] > 1)) return false; return true; };
function casa(r, c, top, lo, hi, no = []) {
  return K.until(() => { const H = Array.from({ length: r }, () => Array.from({ length: c }, () => ri(0, top))), n = cubi(H); if (n < lo || n > hi || no.includes(n) || !siVede(H) || Math.max(...H.flat()) < 2 || H.some((q) => q.every((x) => !x)) || H[0].map((_, i) => H.some((q) => q[i])).includes(false)) return null; const L = []; H.forEach((q, i) => q.forEach((x, j) => x && L.push(i + ',' + j))); const seen = new Set([L[0]]); let g = true; while (g) { g = false; for (const z of L) if (!seen.has(z)) { const [i, j] = z.split(',').map(Number); if ([[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]].some((q) => seen.has(q.join()))) { seen.add(z); g = true; } } } return seen.size === L.length ? H : null; }, 'casa');
}
/** the building on its floor: the squares of the pianta are seen in grey, an arrow shows the front */
const edificio = (H, s = 24) => {
  const R = H.length, C = H[0].length, d = s * 0.4, P = (x, y, z) => [x * s + y * d, -z * s - y * d], B = D.building(H, s), b0 = [Infinity, Infinity];
  H.forEach((L, r) => L.forEach((h, c) => { if (h) for (const [x, y, z] of [[c, R - 1 - r, 0], [c, R - r, h]]) { const q = P(x, y, z); b0[0] = Math.min(b0[0], q[0]); b0[1] = Math.min(b0[1], q[1]); } }));
  const x0 = Math.min(0, b0[0] - 3) - 2, y0 = Math.min(P(0, R, 0)[1] - 2, b0[1] - 3), w = Math.max(C * s + R * d + 4, b0[0] - 3 + B.w) - x0, h = 28 - y0, ln = (a, b) => `<line x1="${R1(a[0] - x0)}" y1="${R1(a[1] - y0)}" x2="${R1(b[0] - x0)}" y2="${R1(b[1] - y0)}" stroke="#B9B2A6" stroke-width="1.3"/>`;
  let g = `<polygon points="${[P(0, 0, 0), P(C, 0, 0), P(C, R, 0), P(0, R, 0)].map((q) => `${R1(q[0] - x0)},${R1(q[1] - y0)}`).join(' ')}" fill="#F1EFEA"/>`;
  for (let i = 0; i <= C; i++) g += ln(P(i, 0, 0), P(i, R, 0));
  for (let j = 0; j <= R; j++) g += ln(P(0, j, 0), P(C, j, 0));
  const m = (C * s) / 2 - x0, y = -y0; g += B.svg.replace('<svg ', `<svg x="${R1(b0[0] - 3 - x0)}" y="${R1(b0[1] - 3 - y0)}" `) + `<polygon points="${R1(m)},${R1(y + 4)} ${R1(m - 6)},${R1(y + 12)} ${R1(m + 6)},${R1(y + 12)}" fill="${T.teal}"/>` + tx(R1(m), R1(y + 25), 'davanti', 14);
  return svg(Math.ceil(w), Math.ceil(h), g, { attr: ` data-im-edificio="${chiave(H)}"` });
};
const pianta = (H, how, s = 38) => col([`<div data-im-box data-im-pianta="${chiave(H)}"${how ? fact({ t: how, H }) : ''} style="display:grid;grid-template-columns:repeat(${H[0].length},${s}px);width:${H[0].length * s + 2}px;border:1px solid ${INK}">${H.flat().map((x) => `<span ${how === 'pianta' ? `data-im-key="${x}"` : ''} style="box-sizing:border-box;width:${s}px;height:${s}px;border:1px solid ${INK};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:19px;line-height:24px;background:#fff">${how === 'pianta' || how === 'libera' ? '' : x}</span>`).join('')}</div>`, text('davanti', { fs: 14, st: 'text-align:center' })], 2, 'align-items:center');
const righe = (H) => H.map((r, i) => `${i ? 'fila davanti' : 'fila dietro'} ${r.join(' ')}`).join(', ');
const inTutto = (n) => row([text('In tutto:'), box(String(n), { w: 54, fact: { t: 'cubi' } }), text('cubetti')], 8);
const D67 = [['Due costruzioni con gli stessi cubetti hanno sempre la stessa pianta.', 0, 'perché: gli stessi cubetti si possono mettere in tanti modi'], ['Guardando la pianta so quanto è alta ogni torre.', 1, 'perché: il numero dice quanti cubetti ci sono uno sull’altro'], ['La pianta ha 6 quadretti, quindi ci sono 6 cubetti.', 0, 'perché: in un quadretto ci possono essere più cubetti oppure nessuno'], ['Da davanti posso non vedere tutti i cubetti.', 1, 'perché: una torre alta può nascondere quella dietro'], ['Uno 0 nella pianta vuol dire che lì non ci sono cubetti.', 1, 'perché: il numero dice quanti cubetti ci sono in quel quadretto']];
PAGES['G2-967'] = {
  mode: 'pianta', title: 'Costruzioni con i cubetti: la pianta vista dall’alto',
  how: {
    1: 'Costruiamo prima con i cubetti veri e guardiamo dall’alto. Il numero nella pianta dice quanti cubetti stanno uno sull’altro. La fila in basso è quella davanti.',
    2: 'Il bambino guarda la costruzione, una fila alla volta, e scrive in ogni quadretto quanti cubetti ci sono. In un quadretto vuoto scrive 0. Alla fine controlla sommando tutti i numeri.',
    3: 'Chi guarda da davanti vede solo la torre più alta di ogni colonna. Il bambino può costruire con i cubetti e abbassarsi per guardare.',
  },
  need: { 1: 'Dieci cubetti per ogni bambino o per ogni coppia.', 2: 'Dodici cubetti per ogni bambino o per ogni coppia.', 3: 'Quindici cubetti per ogni bambino o per ogni coppia.' },
  know: { 1: 'Pianta è la parola che usano gli architetti per il disegno di una casa vista dall’alto.', 2: 'La somma dei numeri della pianta è il numero di tutti i cubetti.', 3: 'Due piante diverse possono avere la stessa vista da davanti.' },
  talk: { 1: 'Che cosa non si vede guardando la costruzione dall’alto?', 2: 'Come controlli che la tua pianta sia giusta?', 3: 'Quante piante diverse avete trovato in classe con gli stessi cubetti?' },
  fn(lv) {
    if (lv === 1) {
      const used = [], B = [0, 1, 2, 3].map(() => { const H = casa(2, ri(2, 3), 3, 5, 9, used); used.push(cubi(H)); return H; }), P = casa(2, 3, 3, 5, 9), bad = many(2, () => { const H = casa(2, 3, 3, 5, 9); return chiave(H) === chiave(P) ? null : H; }, chiave), at = spots(1, 3, 'pianta')[0], O = seat(P, bad, at);
      return { html: [part('Il numero dice quanti cubetti ci sono uno sull’altro. Quanti cubetti in tutto?', () => cols(B.map((H, i) => voce(i, () => { note(`${H.flat().join(' + ')} = ${cubi(H)}`); return col([row([mid(pianta(H, 'cubi')), mid(edificio(H, 26))], 18), inTutto(cubi(H))], 10, 'align-items:center;flex:1'); }, { h: 194, top: 1, st: 'gap:0' })), 2)),
        part('Quale pianta va bene per questa costruzione? Cerchia la lettera.', () => card(row([mid(edificio(P, 28), 'width:170px'), ...O.map((H, i) => col([text('ABC'[i], { st: 'text-align:center;font-weight:800' }), pianta(H, '', 32)], 2, 'align-items:center')), choice(['A', 'B', 'C'], 'ABC'[at], { stack: 1, minW: 48, fact: { t: 'qualepianta', P, O } })], 22, 'justify-content:space-between;width:100%'), { h: 164 }))] };
    }
    if (lv === 2) {
      const used = [], B = [0, 1, 2, 3].map(() => { const H = casa(2, 3, 3, 5, 12, used); used.push(cubi(H)); return H; }), H = casa(2, 3, 3, 6, 11, used), back = H[0].reduce((a, b) => a + b, 0), fr = cubi(H) - back, nm = th(['Aisha', 'Omar', 'Emma', 'Chen', 'Ginevra']), av = V0() % 2;
      return { html: [part('Scrivi la pianta. Metti 0 dove non ci sono cubetti.', () => cols(B.map((q, i) => voce(i, () => { note(`${righe(q)}, in tutto ${cubi(q)}`); return col([row([mid(edificio(q, 27)), mid(pianta(q, 'pianta', 40))], 14), inTutto(cubi(q))], 10, 'align-items:center;flex:1'); }, { h: 204, top: 1, st: 'gap:0;padding:8px 8px' })), 2)),
        part('Leggi la pianta e calcola.', () => card(row([mid(pianta(H, '')), col([row([text('Quanti cubetti ci sono?', { w: 356 }), box(String(cubi(H)), { w: 56, fact: { t: 'somma', L: H.flat() } })], 10), row([text(`${nm} toglie tutta la fila ${av ? 'davanti' : 'dietro'}. Quanti cubetti restano?`, { w: 356 }), box(String(av ? back : fr), { w: 56, fact: { t: 'somma', L: H[av ? 0 : 1] } })], 10)], 12)], 28), { h: 128 }) + (note(`${cubi(H)} cubetti, ne restano ${av ? back : fr}`), ''))] };
    }
    const H = casa(3, 3, 3, 8, 13), f = [0, 1, 2].map((c) => Math.max(...H.map((r) => r[c]))), N = th([8, 7, 9, 10, 6]), [d, yes, why] = th(D67), at = spots(1, 3, 'davanti')[0];
    const bad = many(2, () => { const q = f.slice(), i = ri(0, 2); q[i] = Math.max(1, Math.min(3, q[i] + K.pick([-1, 1]))); return q.join() === f.join() ? null : q; }, (x) => x.join()), O = seat(f, bad, at), front = (h) => svg(82, 82, h.map((k, c) => Array.from({ length: k }, (_, z) => D.rect(2 + c * 26, 80 - (z + 1) * 26, 26, 26, { f: '#E3A85C', w: 1.8 })).join('')).join(''), { attr: ` data-im-davanti="${h.join('')}"` });
    return { html: [part('Che cosa vedi da davanti? Cerchia la lettera.', () => card(row([mid(pianta(H, '', 40)), ...O.map((h, i) => col([text('ABC'[i], { st: 'text-align:center;font-weight:800' }), mid(front(h))], 6, 'align-items:center')), choice(['A', 'B', 'C'], 'ABC'[at], { stack: 1, minW: 48, fact: { t: 'davanti', H, O } })], 22, 'justify-content:space-between;width:100%'), { h: 184 })),
      part(`Inventa due piante diverse con ${N} cubetti.`, () => (note(`la somma dei numeri è ${N}, per esempio ${N - 5} 2 0 nella fila dietro e 1 1 1 in quella davanti`), cols([0, 1].map((i) => voce(i, () => mid(`<div${fact({ t: 'inventa', N })} data-im-free="1">${pianta([[0, 0, 0], [0, 0, 0]], 'libera', 62)}</div>`, 'flex:1'), { h: 184 })), 2))),
      part('Costruisci una delle tue piante. Quanto è alta la torre più alta?', () => (note('dipende dalla pianta: è il numero più grande'), row([box(null, { w: 60, h: 42 }), text('cubetti')], 9, 'padding-left:36px'))),
      part(`Vero o falso? «${d}»`, () => row([vf(!!yes, { fact: { t: 'detto', s: d } }), lines(1, 'Perché', why, 510, 38)], 18))] };
  },
};
module.exports = { PAGES };
void read; void eq; void lab;

/** _it-mat-1-g1-a.js: Italian matematica for classe prima, part a (batch it-mat-1): G1-988, K-168, G1-987, G1-673, G1-960. Until January the insegnante reads every task; the words the child reads itself stand in capitals. */
'use strict';
const K = require('./_it-mat-1-kit.js'), G = require('./_it-mat-1-disegni.js');
const { T, W, NB, A, D, part, lab, card, cols, col, row, text, fact, box, eq, choice, pics, lines, draw, svg, tx, flex, colm, rows, look, num, pic, nOpt, spots, near, numOpts, deal, walk, grid2, ri, pick, mix, seat, until, many, uno, piu, il, quanti, NUMS, word, list, note, say, page, up, kid, KIDS, THING } = K;
const INK = T.ink, CO = T.coral, GR = '#8FB3C9', CM = 37.8;
const PAGES = {}, V = () => (page().v - 1) % 5 + 1, th = (L) => L[V() - 1], CAP = (s) => s.toUpperCase();
const mid = (html, st = '') => `<div style="display:flex;align-items:center;justify-content:center;line-height:0;${st}">${html}</div>`;
const im = (p, x, y, s, h = s) => `<image href="${K.src(p)}" x="${x}" y="${y}" width="${s}" height="${h}"/>`;

/* ------------------------------------------------------------------ the exercise book with squares of 1 cm */
const dgl = () => { const { FORMS, BOX } = require('../../../data/tracing/digit-strokes.js'); return { F: FORMS.continental, B: BOX }; };
/** the strokes of a digit in a square with its corner at x, y; how: ok | mirror | big | small */
const glyph = (d, x, y, s, o = {}) => {
  const { F, B } = dgl(), how = o.how || 'ok', k = (how === 'big' ? 1.72 : how === 'small' ? 0.42 : 0.86) * s / B.h, w = B.w * k, h = B.h * k, ox = x + (s - w) / 2, oy = how === 'small' ? y + s * 0.06 : y + (s - h) / 2;
  const tr = how === 'mirror' ? `translate(${(ox + w).toFixed(2)} ${oy.toFixed(2)}) scale(${(-k).toFixed(4)} ${k.toFixed(4)})` : `translate(${ox.toFixed(2)} ${oy.toFixed(2)}) scale(${k.toFixed(4)})`;
  return `<g transform="${tr}" fill="none" stroke="${o.c || INK}" stroke-width="${(o.sw || 3.4) / k}" stroke-linecap="round" stroke-linejoin="round">${F[d].map((q) => `<path d="${q.d}"/>`).join('')}</g>` + (o.dot ? (() => { const m = /M ([\d.]+) ([\d.]+)/.exec(F[d][0].d); return `<circle cx="${(ox + m[1] * k).toFixed(1)}" cy="${(oy + m[2] * k).toFixed(1)}" r="3.4" fill="${CO}"/>`; })() : '');
};
const signIn = (c, x, y, s) => { const m = x + s / 2, n = y + s / 2, r = s * 0.24, L = (a, b, e, f) => `<path d="M${a} ${b} L${e} ${f}" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`; return c === '+' ? L(m - r, n, m + r, n) + L(m, n - r, m, n + r) : c === '−' ? L(m - r, n, m + r, n) : L(m - r, n - r * 0.45, m + r, n - r * 0.45) + L(m - r, n + r * 0.45, m + r, n + r * 0.45); };
const sq = (x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#FFFFFF" stroke="${GR}" stroke-width="1.6"/>`;
const strip = (n, s, cells = [], o = {}) => svg(+(n * s + 4).toFixed(1), +(s + 4).toFixed(1), Array.from({ length: n }, (_, i) => sq(+(2 + i * s).toFixed(1), 2, s)).join('') + cells.map((c, i) => (c === null || c === undefined ? '' : typeof c === 'object' ? glyph(c.d, 2 + i * s, 2, s, c) : /\d/.test(c) ? glyph(c, 2 + i * s, 2, s) : signIn(c, 2 + i * s, 2, s))).join(''), { attr: o.attr || '' });
const inBook = (d, how, s = CM) => svg(+(2 * s).toFixed(1), +(s * 1.8).toFixed(1), [-0.5, 0.5, 1.5].map((i) => sq(i * s, s * 0.4, s)).join('') + glyph(d, 0.5 * s, s * 0.4, s, { how }), { attr: ` data-im-digit="${d}" data-im-how="${how}"` });
const wr = (n, s, key, f) => `<div data-im-write="1" data-im-key="${key}"${fact(f)} style="line-height:0">${strip(n, s)}</div>`;
const HOW = { ok: 'scritta bene', mirror: 'al contrario', big: 'esce dal quadretto', small: 'troppo piccola' };
const CIFRE = { 1: [1, 4, 7, 6, 9], 2: [3, 8, 1, 0, 2], 3: [5, 9, 4, 7, 6], 4: [2, 3, 0, 8, 5], 5: [7, 1, 9, 4, 3] }, BENE = { 1: [3, 5, 2, 7], 2: [4, 6, 9, 3], 3: [2, 7, 5, 6], 4: [9, 3, 4, 7], 5: [6, 2, 9, 5] };
const FILE = { 1: [[2, 4], [7, 5]], 2: [[3, 6], [6, 2]], 3: [[1, 5, 7], [8, 4]], 4: [[4, 8], [5, 3, 1]], 5: [[2, 6, 9], [7, 4, 2]] };
const COPIO = { 1: [[9, '−', 5], [2, '+', 7], [4, '−', 2], [1, '+', 1]], 2: [[3, '+', 5], [8, '−', 1], [6, '+', 3], [7, '−', 4]], 3: [[5, '+', 4], [9, '−', 6], [2, '+', 4], [8, '−', 6]], 4: [[7, '−', 2], [4, '+', 3], [6, '−', 5], [3, '+', 3]], 5: [[1, '+', 7], [9, '−', 2], [5, '+', 1], [8, '−', 5]] };
const CONTO = { 1: [['matita', 6], ['foglia', 8], ['gomma', 3], ['castagna', 7]], 2: [['pigna', 4], ['mela', 9], ['ghianda', 5], ['quaderno', 2]], 3: [['conchiglia', 7], ['libro', 3], ['pera', 6], ['fiore', 8]], 4: [['palla', 5], ['foglia', 9], ['limone', 4], ['matita', 7]], 5: [['sasso', 8], ['gomma', 6], ['macchinina', 2], ['carota', 9]] };
/** [the sum, the square with the slip (from 0), the kind of slip] */
const SBAGLI = { 1: [[[3, '+', 4], 4, 'mirror'], [[6, '−', 2], 0, 'two'], [[5, '+', 1], 0, 'mirror']], 2: [[[7, '+', 2], 2, 'mirror'], [[8, '−', 3], 0, 'big'], [[4, '+', 5], 2, 'two']], 3: [[[9, '−', 4], 4, 'mirror'], [[2, '+', 6], 0, 'small'], [[7, '−', 1], 0, 'two']], 4: [[[3, '+', 6], 0, 'mirror'], [[9, '−', 7], 2, 'big'], [[1, '+', 4], 2, 'two']], 5: [[[6, '+', 3], 4, 'mirror'], [[8, '−', 6], 0, 'two'], [[5, '+', 2], 4, 'small']] };
const DETTO = { 1: [7, 2, 5, 0, 9, 4, 3, 6], 2: [1, 8, 3, 6, 0, 5, 9, 2], 3: [4, 9, 0, 7, 2, 8, 5, 1], 4: [6, 3, 1, 9, 5, 0, 7, 4], 5: [8, 5, 2, 4, 7, 1, 0, 3] };
const val = ([a, o, b]) => (o === '+' ? a + b : a - b);
PAGES['G1-988'] = {
  mode: 'cifre-quadretti', title: 'Scrivo le cifre da 0 a 9 nei quadretti',
  how: {
    1: 'Prima scriviamo le cifre in grande, nell’aria e alla lavagna. Il bambino cerchia la cifra scritta bene nel suo quadretto. Poi scrive le cifre: il punto arancione dice dove comincia la matita. Qui ci sono cinque cifre; le altre cinque si scrivono sul quaderno nello stesso modo.',
    2: 'Il bambino completa le file e copia le operazioni: una cifra o un segno in ogni quadretto. I quadretti sono più di quelli che servono.',
    3: 'In ogni operazione c’è un quadretto da rifare. Il bambino lo cerchia e copia l’operazione in ordine nei quadretti vuoti. Alla fine dettiamo otto cifre.',
  },
  need: 'Una matita e il quaderno a quadretti da 1 cm.',
  know: 'I quadretti misurano 1 cm: stampiamo la pagina al 100 %. Una cifra sta in un quadretto e anche ogni segno ha il suo. Nel modello il 7 ha la lineetta in mezzo; anche il 7 senza lineetta è giusto.',
  talk: { 1: 'Quale cifra è più difficile per te? Da dove comincia?', 2: 'Perché si legge meglio, quando ogni cifra ha il suo quadretto?', 3: 'Quale errore era più difficile da vedere?' },
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const at = spots(4, 3), W0 = [['mirror', 'big'], ['small', 'mirror'], ['big', 'mirror'], ['mirror', 'small']];
      return { html: [
        part('Quale cifra è scritta bene? Cerchiala.', () => cols(th(Object.values(BENE)).map((d, i) => card(lab(i) + pics(seat('ok', W0[(i + v) % 4], at[i]).map((h) => ({ w: HOW[h], right: h === 'ok', html: inBook(d, h, 36) })), { h: 74, gap: 7, w: 84, st: 'flex:1;justify-content:center', key: `${d}: ${['la prima', 'quella in mezzo', 'l’ultima'][at[i]]}`, fact: { t: 'digit' } }), { h: 88 })), 2, 9)),
        part('Riempi la fila: una cifra in ogni quadretto.', () => { note('la scrittura del bambino: una cifra in ogni quadretto'); return col(CIFRE[v].map((d) => `<div data-im-task="1" data-im-model="${d}" style="line-height:0">${strip(17, CM, [{ d, dot: 1 }, { d, c: '#B9C6D2', dot: 1 }, { d, c: '#B9C6D2', dot: 1 }])}<div style="margin-top:-2.4px">${strip(17, CM)}</div></div>`), 11); }, { gap: 9 }),
      ] };
    }
    if (lv === 2) {
      const seq = (f, op) => Array.from({ length: 10 }, (_, i) => (op.includes(f(i)) ? null : f(i))), [op, dn] = FILE[v];
      return { html: [
        part('Completa le file dei numeri: in avanti e all’indietro.', () => [[seq((i) => i, op), op], [seq((i) => 9 - i, dn), dn]].map(([s, k], i) => { const l = lab(i); note(k.join(', ')); return row([l, `<div data-im-write="1" data-im-key="${k.join()}"${fact({ t: 'seq', s })} style="line-height:0">${strip(10, CM * 1.5, s)}</div>`], 14); })),
        part('Copia le operazioni nei quadretti.', () => cols(COPIO[v].map((c, i) => card(`${lab(i)}<div style="display:flex;flex-direction:column;gap:9px">${eq(`${c.join(' ')} = ${val(c)}`)}${wr(7, CM, c.join('') + '=' + val(c), { t: 'copy', c })}</div>`, { h: 104 })), 2)),
        part('Conta le cose e scrivi il numero nel quadretto.', () => cols(CONTO[v].map(([k, n], i) => { const l = lab(i); note(`${n} ${piu(k)}`); return card(l + mid(`<div data-im-n="${n}" style="display:grid;grid-template-columns:repeat(5,40px);gap:3px 4px;line-height:0">${Array.from({ length: n }, () => pic(THING[k][0], 40)).join('')}</div>`, 'flex:1') + wr(1, CM * 1.3, n, { t: 'n', n }), { h: 104 }); }), 2)),
      ] };
    }
    const nm = ['Mattia', 'Aurora', 'Omar', 'Ioana', 'Edoardo'][v - 1];
    const quad = (c, b, kind) => { const L = [...c, '=', val(c)], g = []; L.forEach((x, j) => { if (kind === 'two' && j === b + 1) return; g.push([x, kind === 'two' && j === b ? L[j + 1] : null, j]); }); const s = 50, ch = (x, X, ss, y, how) => (typeof x === 'number' ? glyph(x, X, y, ss, { how, sw: 3.2 }) : signIn(x, X, y, ss)); return `<div data-im-item="q" data-im-need="1"${fact({ t: 'book' })} style="display:flex;line-height:0">${g.map(([x, x2, j], n) => `<span data-im-opt="quadretto ${n + 1}" data-im-right="${j === b ? 1 : 0}" data-im-how="${j === b ? kind : 'ok'}" style="display:inline-block;width:${s}px;height:${s + 30}px;overflow:visible">${svg(s, s + 30, `<g transform="translate(0 13)">${sq(0.8, 2, s)}</g><g transform="translate(0 13)">${x2 ? ch(x, -3, s * 0.72, 9) + ch(x2, s * 0.42, s * 0.6, 12) : ch(x, 0, s, 2, j === b ? kind : 'ok')}</g>`)}</span>`).join('')}<span style="width:1.6px;height:50px;margin-top:15px;background:${GR}"></span></div>`; };
    const MSG = { mirror: (x) => `il ${x} è al contrario`, big: (x) => `il ${x} esce dal quadretto`, small: (x) => `il ${x} è troppo piccolo`, two: () => 'una cifra e un segno sono nello stesso quadretto' }, art = (s) => s.replace('il 8', 'l’8');
    return { html: [
      part(`Cerchia gli errori nel quaderno di ${nm}. Poi copia bene.`, () => SBAGLI[v].map(([c, b, kind], i) => { const l = lab(i), L = [...c, '=', val(c)], n = b + 1; note(`quadretto ${n}: ${art(MSG[kind](L[b]))}`); return card(`${l}${quad(c, b, kind)}<span style="flex:1"></span>${wr(7, CM, c.join('') + '=' + val(c), { t: 'copy', c })}`, { h: 104 }); })),
      part('Scrivi le cifre che senti.', () => { say('Dettiamo le cifre una alla volta: ' + DETTO[v].map((x) => NUMS[x]).join(', ') + '.'); note(DETTO[v].join(', ')); return `<div data-im-write="1" data-im-key="${DETTO[v].join()}" style="line-height:0">${strip(8, CM * 2)}</div>`; }),
      part(v % 2 ? 'Scrivi due operazioni tue nei quadretti.' : 'Scrivi due operazioni con lo stesso risultato.', () => { note(v % 2 ? 'le operazioni del bambino' : 'le operazioni del bambino, per esempio 3 + 2 = 5 e 6 − 1 = 5'); return cols([0, 1].map(() => `<div data-im-own="1" style="line-height:0">${strip(8, CM)}<div style="height:9px"></div>${strip(8, CM)}</div>`), 2); }),
    ] };
  },
};

/* ------------------------------------------------------------------ K-168 */
const petali = (n, c) => (w, h) => { const px = Math.min(w, h), r = n > 6 ? 12 : 15; return svg(100, 100, `<path d="M50 60 V98" stroke="#4F8A4A" stroke-width="4"/>` + `<g transform="translate(0 -6)">${Array.from({ length: n }, (_, i) => `<ellipse cx="50" cy="26" rx="${r}" ry="19" fill="${c}" stroke="${INK}" stroke-width="2" transform="rotate(${(360 / n * i).toFixed(1)} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="12" fill="#F2C14E" stroke="${INK}" stroke-width="2"/></g>`, { px, attr: ` data-im-petals="${n}"` }); };
/** a small animal seen from above with n legs (8 ragno, 6 formica) */
const zampe = (n, px) => svg(110, 100, `${Array.from({ length: n / 2 }, (_, i) => { const y = 34 + i * (n > 6 ? 11 : 15), k = (i - (n / 2 - 1) / 2) * 13; return [1, -1].map((s) => `<path d="M${55 + s * 10} ${y} L${55 + s * 32} ${y + k * 0.7 - 6} L${55 + s * 47} ${y + k * 1.5 + 6}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`).join(''); }).join('')}${n === 8 ? `<ellipse cx="55" cy="62" rx="20" ry="22" fill="#8A5A3C" stroke="${INK}" stroke-width="2.4"/><circle cx="55" cy="32" r="14" fill="#A9744F" stroke="${INK}" stroke-width="2.4"/>` : `<ellipse cx="55" cy="76" rx="15" ry="19" fill="#B4472F" stroke="${INK}" stroke-width="2.4"/><circle cx="55" cy="48" r="12" fill="#C9583D" stroke="${INK}" stroke-width="2.4"/><circle cx="55" cy="27" r="12" fill="#C9583D" stroke="${INK}" stroke-width="2.4"/><path d="M50 16 Q44 6 36 6 M60 16 Q66 6 74 6" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`}<circle cx="50" cy="${n === 8 ? 29 : 25}" r="2.4" fill="${INK}"/><circle cx="60" cy="${n === 8 ? 29 : 25}" r="2.4" fill="${INK}"/>`, { px, attr: ` data-im-legs="${n}"` });
const NOTE7 = ['DO', 'RE', 'MI', 'FA', 'SOL', 'LA', 'SI'], NC = ['#D9584F', '#E8923A', '#F2C94C', '#5FA35A', '#6FB3C9', '#3F6FB5', '#8E6CC5'];
const xilo = (n, px) => svg(240, 112, `<path d="M10 24 L230 40 M10 88 L230 72" stroke="#9A6A3E" stroke-width="7" stroke-linecap="round"/>` + NOTE7.slice(0, n).map((x, i) => { const w = 27, X = 12 + i * 31, h = 98 - i * 7; return `<rect x="${X}" y="${56 - h / 2}" width="${w}" height="${h}" rx="6" fill="${NC[i]}" stroke="${INK}" stroke-width="2"/>` + tx(X + w / 2, 61, x, 13, { c: i === 2 ? INK : '#FFFFFF' }); }).join(''), { px, attr: ` data-im-bars="${n}"` });
const facce = (n, px) => svg(100, 100, `<rect x="8" y="8" width="84" height="84" rx="16" fill="#FFFFFF" stroke="${INK}" stroke-width="3.4"/>` + { 1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]] }[n].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${INK}"/>`).join(''), { px, attr: ` data-im-die="${n}"` });
const fila = (p, n, px) => `<div data-im-n="${n}" style="display:flex;gap:4px;line-height:0;flex-wrap:wrap;justify-content:center">${Array.from({ length: n }, () => pic(p, px)).join('')}</div>`;
const FIABE = [['In una storia questi porcellini scappano dal lupo. Quanti sono?', 'farm animals/pig', 3], ['In una storia il lupo cerca questi capretti. Quanti sono?', 'farm animals/goat', 7], ['Nella storia di Riccioli d’oro, quanti orsi vedi?', 'forest creatures/bear', 3], ['Il brutto anatroccolo ha dei fratelli. Quanti anatroccoli vedi nella figura?', 'farm animals/duck', 5], ['In una storia questi porcellini scappano dal lupo. Quanti sono?', 'farm animals/pig', 3]];
const FCOL = ['#F2A7C3', '#F5F1E8', '#B79AD6', '#F0B75C', '#9CC7E8'];
/** words to clap: [picture, word, claps] */
const BATTO = [['pets/cat', 'gatto', 2], ['spring/butterfly', 'farfalla', 3], ['zoo animals/elephant', 'elefante', 4], ['fruits/apple', 'mela', 2], ['fruits/banana', 'banana', 3], ['vegetables/tomato', 'pomodoro', 4], ['pets/dog', 'cane', 2], ['fruits/lemon', 'limone', 3], ['pets/turtle', 'tartaruga', 4], ['toys/ball', 'palla', 2], ['vegetables/carrot', 'carota', 3], ['farm animals/cow', 'mucca', 2], ['fruits/strawberry', 'fragola', 3], ['clothing/dress', 'vestito', 3]];
const DUE = [['Quante dita vedi su due mani?', 'mani', 10], ['Quante ruote hanno due biciclette?', 'bici2', 4]];
const manina = (px, flip) => `<span style="display:inline-block;line-height:0;${flip ? 'transform:scaleX(-1)' : ''}">${pic('body parts/hand', px)}</span>`;
const bici = (px) => pic('vehicles/bicycle', px);
const rintocchi = (a, b, px) => svg((a + b) * 40 + 30, 44, [...Array(a).fill(0), ...Array(b).fill(1)].map((g, i) => { const x = 4 + i * 40 + g * 24; return `<path d="M${x + 4} 34 Q${x + 9} 28 ${x + 9} 18 Q${x + 9} 6 ${x + 17} 6 Q${x + 25} 6 ${x + 25} 18 Q${x + 25} 28 ${x + 30} 34 Z" fill="#F2C14E" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="${x + 17}" cy="38" r="3.6" fill="${INK}"/><path d="M${x + 17} 6 V2" stroke="${INK}" stroke-width="2.4"/>`; }).join(''), { px: Math.min(px, ((a + b) * 40 + 30) * 1.15), attr: ` data-im-bells="${a},${b}"` });
PAGES['K-168'] = {
  mode: 'numeri-vedo-sento', title: 'Numeri che si vedono e numeri che si sentono',
  how: {
    1: 'Leggiamo la domanda. Il bambino conta nella figura e cerchia il numero. Le note le cantiamo insieme: do, re, mi, fa, sol, la, si.',
    2: 'Diciamo la parola piano, a pezzi, e battiamo le mani una volta per ogni pezzo: gat-to. Il bambino conta i battiti e scrive il numero.',
    3: 'Suoniamo il campanello, o battiamo sul banco, e facciamo una pausa in mezzo. Il bambino ascolta a occhi chiusi, poi guarda i campanelli disegnati e scrive quanti suoni erano in tutto.',
  },
  need: { 1: 'Una matita.', 2: 'Una matita e le nostre mani.', 3: 'Un campanello o un tamburello, matita e colori.' },
  know: { 1: 'Alcuni numeri si vedono, altri si sentono: i passi, i battiti, i suoni.', 2: 'Contiamo i pezzi della parola: gat-to, far-fal-la, e-le-fan-te.', 3: 'Chi conta a voce bassa mentre ascolta non sbaglia: uno, due, tre, pausa, quattro, cinque, sei.' },
  talk: { 1: 'Dove hai visto dei numeri oggi?', 2: 'Quanti battiti ha il tuo nome?', 3: 'Quale numero hai trovato in classe? Che cosa dice?' },
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const F = FIABE[v - 1], die = th([5, 6, 4, 3, 2]), pet = th([6, 8, 5, 7, 4]), leg = th([8, 6, 8, 6, 8]), at = spots(5, 3);
      const Q = [
        { say: F[0], n: F[2], lead: (w, h) => fila(F[1], F[2], F[2] > 5 ? 56 : F[2] > 3 ? 60 : 78), f: { t: 'n', n: F[2] } },
        { say: 'Che numero è uscito con il dado?', n: die, lead: (w, h) => facce(die, Math.min(h, 100)), f: { t: 'die', n: die } },
        { say: 'Cantiamo le note: do, re, mi, fa, sol, la, si. Quante sono?', n: 7, lead: () => xilo(7, 236), f: { t: 'bars' } },
        { say: 'Quanti petali ha il fiore?', n: pet, lead: petali(pet, FCOL[v - 1]), f: { t: 'petals' } },
        { say: leg === 8 ? 'Quante zampe ha il ragno?' : 'Quante zampe ha la formica?', n: leg, lead: (w, h) => zampe(leg, Math.min(h * 1.1, 128)), f: { t: 'legs' } }];
      const O = th([[0, 1, 2, 3, 4], [3, 2, 0, 4, 1], [1, 4, 3, 0, 2], [4, 0, 1, 2, 3], [2, 3, 4, 1, 0]]);
      return { html: [rows(O.map((j, i) => ({ say: Q[j].say, key: String(Q[j].n), fact: Q[j].f, lead: Q[j].lead, leadW: 256, opts: numOpts(Q[j].n, 3, at[i], 1, 10) })), { avail: 706 })] };
    }
    const bw = (x) => box(String(x), { w: 86, h: 76 });
    if (lv === 2) {
      const B = th([[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 2], [11, 12, 5]]).map((j) => BATTO[j]), O = th([[0, 1, 2], [2, 0, 1], [1, 2, 0], [0, 2, 1], [2, 1, 0]]), m1 = th([10, 5, 10, 5, 10]), nb = th([2, 3, 4, 3, 2]);
      const Q = [...O.map((j) => ({ say: `Di’ la parola «${B[j][1]}» e batti le mani. Quanti battiti senti?`, n: B[j][2], f: { t: 'syl', w: B[j][1] }, lead: (w, h) => pic(B[j][0], Math.min(h, 112)) })),
        { say: m1 === 10 ? 'Quante dita ci sono su due mani?' : 'Quante dita ci sono su una mano?', n: m1, f: { t: 'const', n: m1 }, lead: (w, h) => flex(m1 === 10 ? [manina(100, 1), manina(100)] : [manina(104)], 10) },
        { say: `Quante ruote hanno ${NUMS[nb]} biciclette?`, n: nb * 2, f: { t: 'wheels', n: nb }, lead: () => fila('vehicles/bicycle', nb, nb > 3 ? 68 : nb > 2 ? 86 : 108) }];
      return { html: [rows(Q.map((q) => ({ say: q.say, key: String(q.n), fact: q.f, lead: q.lead, leadW: 330, tail: () => flex([draw(120, 76), bw(q.n)], 16) })), { avail: 706 })] };
    }
    const S = th([[[3, 3], [4, 4], [5, 2]], [[2, 4], [5, 3], [6, 1]], [[4, 3], [2, 2], [5, 4]], [[3, 5], [6, 2], [1, 4]], [[5, 5], [3, 2], [4, 5]]]);
    const r = rows(S.map(([a, b]) => ({ say: `Il campanello suona ${a === 1 ? 'una volta' : NUMS[a] + ' volte'}, pausa, poi ${b === 1 ? 'una volta' : NUMS[b] + ' volte'}. Quanti suoni in tutto?`, key: String(a + b), fact: { t: 'bells', a, b }, lead: (w, h) => rintocchi(a, b, w), leadW: 420, tail: () => bw(a + b) })), { avail: 396 });
    page().lab = 'In basso'; say(th(['Cerca un numero in classe. Disegna dove lo hai trovato e scrivilo nel quadrato.', 'Pensa a un numero di casa tua. Disegna dove si trova e scrivilo nel quadrato.', 'Che cosa si può contare in cortile? Disegnalo e scrivi quante cose sono.', 'Pensa a un gioco con i numeri. Disegnalo e scrivi un numero del gioco.', 'Pensa a una canzone o a una storia con un numero. Disegnala e scrivi il numero.'])); note('il disegno e il numero del bambino'); page().lab = '';
    return { html: [r, `<div data-im-own="1" style="display:flex;gap:14px;align-items:flex-end;width:${W}px">${draw(560, 318)}${box(null, { w: 100, h: 100 })}</div>`] };
  },
};

/* ------------------------------------------------------------------ G1-987 */
/** the frame of ten: a red, b blue, the rest empty; three = two groups of three with a gap */
const griglia = (a, b, s = 40) => svg(5 * s + 6, 2 * s + 6, Array.from({ length: 10 }, (_, i) => { const x = 3 + (i % 5) * s, y = 3 + Math.floor(i / 5) * s; return `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#FFFFFF" stroke="${INK}" stroke-width="2"/>` + (i < a + b ? `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s * 0.36}" fill="${i < a ? '#D9483B' : '#7FB2DE'}" stroke="${INK}" stroke-width="2"/>` : ''); }).join(''), { attr: ` data-im-frame="${a},${b}"` });
/** two rows of three, one red and one blue: 6 seen as 3 e 3 */
const treTre = (n, s = 40) => svg(n * s + 6, 2 * s + 6, [0, 1].map((r) => Array.from({ length: n }, (_, i) => `<circle cx="${3 + (i + 0.5) * s}" cy="${3 + (r + 0.5) * s}" r="${s * 0.36}" fill="${r ? '#7FB2DE' : '#D9483B'}" stroke="${INK}" stroke-width="2"/>`).join('')).join(''), { attr: ` data-im-twice="${n}"` });
const mod = (a, b) => `${a} E ${b}`, men = (n) => `10 MENO ${10 - n}`;
PAGES['G1-987'] = {
  mode: 'colpo-occhio', title: 'A colpo d’occhio: quanti gettoni hai visto?',
  how: {
    1: 'Copriamo la griglia con un foglio, la mostriamo per tre secondi e la copriamo di nuovo. Il bambino dice quanti gettoni ha visto, scrive il numero e cerchia come l’ha visto. Poi scopriamo e controlliamo.',
    2: 'Mostriamo la griglia per tre secondi. Il bambino scrive il numero e cerchia il suo modo di vedere: tutti e due i modi sono giusti.',
    3: 'Il bambino scrive come ha visto il numero, con due numeri a sua scelta. Poi disegna i gettoni in modo che un compagno li conti a colpo d’occhio.',
  },
  need: 'Una matita, matite rosse e blu, un foglio per coprire.',
  know: 'La griglia del dieci ha due file da cinque. Chi vede una fila piena sa già che sono cinque e non conta uno per uno.',
  talk: { 1: 'Come fai a sapere che sono sette senza contarli tutti?', 2: 'Chi ha visto il numero in un altro modo?', 3: 'Perché si contano meglio i gettoni in ordine?' },
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const N = th([[5, 6, 7, 10], [8, 5, 9, 6], [10, 7, 8, 6], [9, 6, 5, 8], [7, 10, 6, 9]]), at = spots(4, 3);
      return { html: [part('Quanti gettoni hai visto? Scrivi il numero. Come lo hai visto? Cerchia.', () => cols(N.map((n, i) => {
        const l = lab(i), b = n - 5, r = n === 5 ? '5 E 0' : mod(5, b), bad = n === 5 ? ['4 E 0', '5 E 1'] : mix([...new Set([mod(5, b === 5 ? 4 : b + 1), mod(5, b - 1), mod(4, b)].filter((x, k) => !(b === 1 && k === 1)))]).slice(0, 2);
        note(`${n}, ${r.toLowerCase()}`);
        return card(`<div style="display:flex;flex-direction:column;align-items:center;gap:24px;width:100%"><div style="display:flex;align-items:center;gap:14px;width:100%">${l}${mid(griglia(5, b, 44), 'flex:1')}</div><div style="display:flex;align-items:center;gap:14px">${box(String(n), { w: 72, h: 66, fact: { t: 'frame', n } })}</div>${choice(seat(r, bad, at[i]), r, { nokey: 1, gap: 8, nw: 1, fs: 18, fact: { t: 'ways', n } })}</div>`, { h: 326 });
      }), 2, 12))] };
    }
    if (lv === 2) {
      const N = th([[8, 9, 6, 7], [7, 8, 9, 6], [9, 7, 6, 8], [6, 8, 7, 9], [8, 6, 9, 7]]), L3 = th([2, 3, 2, 3, 0]);
      return { html: [part('Quanti gettoni hai visto? Scrivi il numero. Cerchia il tuo modo di vedere.', () => N.map((n, i) => {
        const l = lab(i), three = n === 6 || (n === 8 && L3 === 2), w = three ? [mod(n / 2, n / 2), mod(5, n - 5)] : [mod(5, n - 5), men(n)], O = (i + v) % 2 ? w : w.slice().reverse();
        note(`${n}; vanno bene tutti e due i modi`);
        return card(`${l}${mid(three ? treTre(n / 2, 46) : griglia(5, n - 5, 46), 'width:246px')}<div style="flex:1;display:flex;justify-content:center">${box(String(n), { w: 76, h: 70, fact: { t: 'frame', n } })}</div><div style="width:250px;display:flex;justify-content:center">${choice(O, O, { nokey: 1, stack: 1, fs: 20, minW: 170, fact: { t: 'both', n } })}</div>`, { h: 158 });
      }))] };
    }
    const N = th([[7, 8, 6], [9, 6, 8], [8, 10, 7], [6, 9, 10], [10, 7, 9]]), dn = th([9, 8, 10, 7, 6]);
    return { html: [
      part('Come li hai visti? Scrivi due numeri.', () => N.map((n, i) => { const l = lab(i), due = n === 8 && i % 2; note(`per esempio ${n} = ${due ? '4 e 4, 5 e 3' : `5 e ${n - 5}, ${n === 6 ? '3 e 3' : `${n - 1} e 1`}`}`); return card(`${l}${mid(due ? treTre(4, 44) : griglia(5, n - 5, 44), 'width:236px')}<div data-im-own="1"${fact({ t: 'pair', n })} style="flex:1;display:flex;align-items:center;justify-content:center;gap:12px;font-weight:800;font-size:26px;line-height:32px"><span>${n} =</span>${box(null, { w: 66, h: 60 })}<span>E</span>${box(null, { w: 66, h: 60 })}</div>`, { h: 116 }); })),
      part(`Disegna ${dn} gettoni: un compagno li deve contare a colpo d’occhio.`, () => { note(`per esempio una fila piena di 5 e ancora ${dn - 5}, oppure 10 meno ${10 - dn}`.replace(', oppure 10 meno 0', '')); return `<div data-im-draw="1"${fact({ t: 'draw', n: dn })}>${mid(griglia(0, 0, 88))}</div>`; }),
      part('Scrivi come li hai messi.', () => { note('i due numeri del bambino'); return `<div data-im-own="1" style="display:flex;align-items:center;justify-content:center;gap:12px;font-weight:800;font-size:26px;line-height:32px"><span>${dn} =</span>${box(null, { w: 66, h: 54 })}<span>E</span>${box(null, { w: 66, h: 54 })}</div>`; }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-673 */
const piattino = (k, n, px) => A.plate(THING[k][0], n, px).replace('<svg', `<svg data-im-n="${n}"`);
/** a things in a row, the last b crossed out */
const tolti = (k, a, b, s = 36) => svg(a * (s + 6) + 4, s + 8, Array.from({ length: a }, (_, i) => `${im(THING[k][0], 3 + i * (s + 6), 4, s)}${i >= a - b ? [['#FFFFFF', 4.2], [INK, 3]].map(([c, w]) => `<path d="M${5 + i * (s + 6)} 6 l${s - 4} ${s - 4} m0 ${4 - s} l${4 - s} ${s - 4}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join('') : ''}`).join(''), { attr: ` data-im-n="${a}" data-im-off="${b}"` });
const Z1 = { 1: [[0, '+', 6], [4, '−', 4], [5, '−', 0], [2, '+', 0]], 2: [[3, '−', 3], [5, '+', 0], [0, '+', 4], [6, '−', 0]], 3: [[6, '+', 0], [2, '−', 0], [5, '−', 5], [0, '+', 3]], 4: [[4, '−', 0], [0, '+', 2], [3, '+', 0], [6, '−', 6]], 5: [[0, '+', 5], [2, '−', 2], [4, '+', 0], [3, '−', 0]] };
const Z2 = { 1: [[0, '+', 3], [8, '−', 1], [9, '−', 7], [5, '−', 4], [8, '−', 0], [8, '−', 8]], 2: [[7, '−', 7], [0, '+', 9], [6, '−', 5], [4, '+', 3], [9, '−', 0], [2, '+', 5]], 3: [[9, '−', 9], [7, '+', 0], [8, '−', 6], [3, '+', 5], [0, '+', 1], [7, '−', 0]], 4: [[1, '−', 1], [0, '+', 8], [7, '−', 4], [2, '+', 6], [5, '−', 0], [9, '+', 0]], 5: [[8, '+', 0], [6, '−', 6], [9, '−', 5], [0, '+', 7], [1, '−', 0], [4, '+', 4]] };
/** missing numbers: 8 + _ = 8 … as [a, op, b, which is missing] */
const Z3 = { 1: ['8 + [0] = 8', '4 − [4] = 0', '[0] + 6 = 6', '6 − [0] = 6', '[6] − 6 = 0'], 2: ['5 + [0] = 5', '[9] − 9 = 0', '7 − [0] = 7', '[0] + 3 = 3', '8 − [8] = 0'], 3: ['[0] + 9 = 9', '2 − [2] = 0', '[5] − 0 = 5', '7 + [0] = 7', '3 − [0] = 3'], 4: ['9 − [9] = 0', '[4] + 0 = 4', '1 + [0] = 1', '8 − [0] = 8', '[7] − 7 = 0'], 5: ['[0] + 5 = 5', '9 − [0] = 9', '[3] − 3 = 0', '2 + [0] = 2', '6 − [6] = 0'] };
const STORIE = { 1: [['mela', 6, '−n', 'Nel cesto ci sono 6 mele. I bambini le mangiano tutte.'], ['biscotto', 7, '−0', 'Nella scatola ci sono 7 biscotti. Nessuno ne prende.']], 2: [['palloncino', 5, '−n', 'Aisha ha 5 palloncini. Volano via tutti.'], ['uovo', 8, '−0', 'Nel frigo ci sono 8 uova. Nessuno ne usa.']], 3: [['fiore', 4, '0+', 'Il vaso è vuoto. Tommaso ci mette 4 fiori.'], ['pera', 6, '−n', 'Nel piatto ci sono 6 pere. Le mangiano tutte.']], 4: [['matita', 9, '+0', 'Nell’astuccio ci sono 9 matite. Non se ne aggiungono altre.'], ['macchinina', 7, '−n', 'Sul tappeto ci sono 7 macchinine. Omar le mette via tutte.']], 5: [['castagna', 8, '0+', 'Il cestino è vuoto. Ioana ci mette 8 castagne.'], ['fragola', 5, '−0', 'Nella ciotola ci sono 5 fragole. Nessuno ne mangia.']] };
const VF = { 1: [['0 è maggiore di 1.', 0], ['6 − 6 e 9 − 9 danno lo stesso risultato.', 1], ['Se tolgo 0, il numero resta uguale.', 1], ['Se aggiungo 0, viene sempre 0.', 0]], 2: [['5 + 0 e 0 + 5 danno lo stesso risultato.', 1], ['Se tolgo 0 da 7, resta 0.', 0], ['0 è minore di 3.', 1], ['4 − 4 fa 4.', 0]], 3: [['Se tolgo un numero da se stesso, resta 0.', 1], ['8 − 0 e 8 − 8 danno lo stesso risultato.', 0], ['Se aggiungo 0, il numero resta uguale.', 1], ['0 + 0 fa 0.', 1]], 4: [['0 + 9 fa 0.', 0], ['Se nel piatto ci sono 0 mele, il piatto è vuoto.', 1], ['Se aggiungo 0, il numero cresce di 1.', 0], ['3 − 0 e 3 + 0 danno lo stesso risultato.', 1]], 5: [['2 − 2 e 7 − 7 danno lo stesso risultato.', 1], ['Se tolgo 0, il numero diventa più piccolo.', 0], ['0 viene prima di 1 sulla linea dei numeri.', 1], ['6 + 0 fa 60.', 0]] };
const Z4 = { 1: ['2 − 2 + 1 = [1]', '4 + 0 + 5 = [9]', '3 + 4 − 7 = [0]', '8 − 0 − 8 = [0]'], 2: ['5 − 5 + 3 = [3]', '6 + 0 − 2 = [4]', '2 + 6 − 8 = [0]', '0 + 7 + 0 = [7]'], 3: ['9 − 9 + 4 = [4]', '1 + 0 + 6 = [7]', '5 + 4 − 9 = [0]', '7 − 0 − 3 = [4]'], 4: ['6 − 6 + 8 = [8]', '3 + 0 + 3 = [6]', '4 + 2 − 6 = [0]', '9 − 5 − 0 = [4]'], 5: ['7 − 7 + 2 = [2]', '0 + 8 − 1 = [7]', '1 + 9 − 10 = [0]', '5 − 0 + 4 = [9]'] };
PAGES['G1-673'] = {
  mode: 'zero-operazioni', title: 'Lo zero nelle operazioni',
  how: {
    1: 'Prima lo facciamo con i gettoni: sul banco ce ne sono 5, li togliamo tutti, ne restano 0. Poi il bambino guarda le figure e completa. Le cose segnate con la croce non ci sono più.',
    2: 'Il bambino scrive il numero che manca. Poi leggiamo le storie e lui cerchia l’operazione giusta. Chiediamo: che cosa ci dice lo zero in questa storia?',
    3: 'Leggiamo le frasi insieme. Il bambino cerchia V se la frase è vera, F se è falsa, e la prova con i gettoni. Poi calcola un passo alla volta.',
  },
  need: 'Una matita e dieci gettoni.',
  know: { 1: 'Zero vuol dire che non ce n’è nemmeno uno.', 2: 'Se aggiungo o tolgo 0, il numero non cambia. Se tolgo tutto, resta 0.', 3: 'V vuol dire vero, F vuol dire falso. Se aggiungo o tolgo 0, il numero non cambia; se tolgo un numero da se stesso, resta 0.' },
  talk: { 1: 'Che cosa vuol dire zero mele?', 2: 'Racconta una storia per 6 − 0.', 3: 'Come spieghi lo zero a un bambino più piccolo?' },
  fn(lv) {
    const v = V(), res = ([a, o, b]) => (o === '+' ? a + b : a - b);
    if (lv === 1) {
      const F = th([['mela', 'biscotto', 'pera', 'fragola'], ['banana', 'carota', 'mela', 'limone'], ['pera', 'biscotto', 'pomodoro', 'arancia'], ['fragola', 'mela', 'carota', 'biscotto'], ['limone', 'pera', 'arancia', 'banana']]);
      return { html: [
        part('Guarda la figura e completa.', () => cols(Z1[v].map((x, i) => { const [a, o, b] = x, l = lab(i), k = F[i]; return card(`${l}<div style="display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:10px;flex:1;height:158px">${o === '+' ? flex([piattino(k, a, 118), `<span style="font-weight:800;font-size:26px;line-height:30px">+</span>`, piattino(k, b, 118)], 6) : `<div style="line-height:0;margin-top:34px">${tolti(k, a, b, a > 5 ? 34 : 40)}</div>`}${eq(`${a} ${o} ${b} = [${res(x)}]`, { fs: 24, w: 54, h: 46, fact: { t: 'pic' } })}</div>`, { h: 208 }); }), 2)),
        part('Calcola.', () => cols(Z2[v].map((x, i) => card(lab(i) + eq(`${x.join(' ')} = [${res(x)}]`, { fs: 23, w: 52, h: 44 }), { h: 64 })), 2)),
      ] };
    }
    if (lv === 2) {
      const at = spots(2, 3);
      return { html: [
        part('Scrivi il numero che manca.', () => { const L = Z3[v].map((m, i) => card(lab(i) + eq(m, { fs: 24, w: 54, h: 50 }), { h: 74 })); return cols(L, 2); }),
        part('Cerchia l’operazione della storia. Quanti sono alla fine?', () => STORIE[v].map(([k, n, m, s], i) => {
          const l = lab(i), r = { '−0': `${n} − 0`, '−n': `${n} − ${n}`, '0+': `0 + ${n}`, '+0': `${n} + 0` }[m], bad = { '−0': [`${n} − ${n}`, `${n} − 1`], '−n': [`${n} − 0`, `${n} − 1`], '0+': [`${n} − ${n}`, `${n} + 1`], '+0': [`${n} − ${n}`, `${n} + 1`] }[m], z = m === '−n' ? 0 : n;
          say(s); return card(`<div style="display:flex;flex-direction:column;gap:14px;width:100%"><div style="display:flex;align-items:center;gap:12px">${l}${pic(THING[k][0], 74)}${text(s, { w: 480, fs: 19 })}</div><div style="display:flex;align-items:center;justify-content:space-between;padding-left:34px">${choice(seat(r, bad, at[i]), r, { nw: 1, fs: 20, fact: { t: 'zero', m, n } })}<span style="display:flex;align-items:center;gap:8px;font-weight:800;font-size:19px;line-height:24px">ALLA FINE ${(note(String(z)), box(String(z), { w: 54, h: 48 }))}</span></div></div>`, { h: 184 });
        })),
      ] };
    }
    return { html: [
      part('Vero o falso? Cerchia V o F.', () => VF[v].map(([s, t], i) => { const l = lab(i); say(s); return card(l + text(s, { w: 450 }) + choice(['V', 'F'], t ? 'V' : 'F', { gap: 14, nw: 1, minW: 54, fact: { t: 'claim', s } }), { h: 74, st: 'justify-content:space-between' }); })),
      part('Calcola un passo alla volta.', () => cols(Z4[v].map((x, i) => card(lab(i) + eq(x, { fs: 23, w: 54, h: 50 }), { h: 76 })), 2)),
      part('Il risultato è 0. Scrivi due operazioni.', () => { const n = th([6, 9, 5, 8, 10]); note(`per esempio ${n} − ${n} = 0`); return cols([0, 1].map(() => `<div data-im-own="1">${card(eq('[?] − [?] = 0', { plain: 1, nokey: 1, w: 56, h: 50, fs: 24 }), { h: 80, st: 'justify-content:center' })}</div>`), 2); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-960 */
/** a child that plays: s = its height; prop ball | rope */
const omino = (i, x, y, s, prop) => { const k = s / 100, c = ['#D9584F', '#3F6FB5', '#5FA35A', '#F2C94C', '#8E6CC5', '#E8923A', '#6FB3C9'][i % 7], h = ['#4A3426', '#2B2420', '#B98A4A', '#7A4A2C'][i % 4], sk = ['#F3CBA5', '#C98F62', '#8A5A3C', '#EBB98E'][(i * 3) % 4]; return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M38 66 L34 96 M54 66 L58 96" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M38 66 L34 94 M54 66 L58 94" stroke="#4A5A78" stroke-width="5.4" stroke-linecap="round"/><path d="${prop === 'rope' ? 'M32 46 L16 56 M60 46 L76 56' : 'M32 46 L20 60 M60 46 L74 34'}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="${prop === 'rope' ? 'M32 46 L16 56 M60 46 L76 56' : 'M32 46 L20 60 M60 46 L74 34'}" stroke="${sk}" stroke-width="4.6" stroke-linecap="round"/><path d="M32 40 H60 L62 72 H30 Z" fill="${c}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>${i % 2 ? `<path d="M33 14 Q22 24 25 44 Q30 47 35 43 Q30 32 36 20 Z M59 14 Q70 24 67 44 Q62 47 57 43 Q62 32 56 20 Z" fill="${h}" stroke="${INK}" stroke-width="1.8"/>` : ""}<circle cx="46" cy="23" r="16" fill="${sk}" stroke="${INK}" stroke-width="2.4"/><path d="M30 22 Q30 5 46 5 Q62 5 62 22 Q54 13 46 14 Q37 13 30 22 Z" fill="${h}" stroke="${INK}" stroke-width="1.8"/><circle cx="41" cy="25" r="1.8" fill="${INK}"/><circle cx="51" cy="25" r="1.8" fill="${INK}"/><path d="M41 31 Q46 35 51 31" fill="none" stroke="${INK}" stroke-width="1.8"/>${prop === 'rope' ? `<path d="M16 56 Q-6 100 46 104 Q98 100 76 56" fill="none" stroke="#B4472F" stroke-width="3"/>` : `<circle cx="84" cy="26" r="10" fill="#F2F2F2" stroke="${INK}" stroke-width="2.2"/>`}</g>`; };
/** things in rows inside a field w x h: [picture, x of the field, how many, per row, size] */
const campo = (x0, w, h, p, n, per, s, dy = 0) => { const R = Math.ceil(n / per), gy = (h - R * s) / (R + 1); return Array.from({ length: n }, (_, i) => { const r = Math.floor(i / per), inR = Math.min(per, n - r * per), g2 = (w - inR * s) / (inR + 1); return im(p, +(x0 + g2 + (i - r * per) * (s + g2)).toFixed(1), +(dy + gy + r * (s + gy)).toFixed(1), s); }).join(''); };
const SW2 = 300, SH2 = 150;
const zona = (L) => `${L.map(([x, w, c]) => `<rect x="${x}" y="0" width="${w}" height="${SH2}" fill="${c}"/>`).join('')}`, cornice = `<rect x="1.2" y="1.2" width="${SW2 - 2.4}" height="${SH2 - 2.4}" rx="12" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
const quadro = (id, inner, a, b, px) => svg(SW2, SH2, `<clipPath id="im-q-${id}"><rect width="${SW2}" height="${SH2}" rx="12"/></clipPath><g clip-path="url(#im-q-${id})">${inner}</g>${cornice}`, { px, attr: ` data-im-scene="${a},${b}"` });
const guscio = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s / 100})">${im('spring/chick', 14, 4, 72)}<path d="M14 58 L26 68 L38 56 L50 68 L62 56 L74 68 L86 58 Q88 96 50 96 Q12 96 14 58 Z" fill="#FFFDF5" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>`;
const uovo = (x, y, s) => `<ellipse cx="${x + s / 2}" cy="${y + s * 0.54}" rx="${s * 0.34}" ry="${s * 0.44}" fill="#FFFDF5" stroke="${INK}" stroke-width="2.2"/>`;
const PRATO = '#DDEFC8', ACQUA = '#CFE8F5', SABBIA = '#F7EBCB', LEGNO = '#F1DFC4', CIELO = '#E6F3FA', CORTILE = '#EFE6D6';
/** [id, story, a, op, b, picture, question that can be worked out, question that cannot, the answer] */
const SCENE = {
  stagno: ['Nello stagno nuotano 5 anatre. Altre 3 sono sull’erba.', 5, '+', 3, () => zona([[0, 176, ACQUA], [176, 124, PRATO]]) + campo(4, 168, 150, 'farm animals/duck', 5, 3, 48) + campo(180, 116, 150, 'farm animals/duck', 3, 2, 48), 'Quante anatre ci sono in tutto?', 'Come si chiama l’anatra più grande?', 'anatre'],
  merenda: ['Nel cesto ci sono 7 mele. 2 bambini ne prendono una ciascuno.', 7, '−', 2, () => zona([[0, 300, LEGNO]]) + `<path d="M56 88 H244 L226 140 H74 Z" fill="#C9904F" stroke="${INK}" stroke-width="2.6"/><path d="M62 104 H238 M68 122 H232" stroke="#9A6A3E" stroke-width="3"/>` + [0, 1, 2, 3].map((i) => im('fruits/apple', 66 + i * 44, 48, 42)).join('') + [0, 1, 2].map((i) => im('fruits/apple', 88 + i * 44, 12, 42)).join(''), 'Quante mele restano nel cesto?', 'Quanto costano le mele?', 'mele'],
  cortile: ['In cortile 4 bambini giocano a palla e 6 saltano la corda.', 4, '+', 6, () => zona([[0, 300, CORTILE]]) + [0, 1, 2, 3].map((i) => omino(i, 6 + i * 74, 4, 62, 'ball')).join('') + [0, 1, 2, 3, 4, 5].map((i) => omino(i + 4, 2 + i * 49.6, 86, 54, 'rope')).join(''), 'Quanti bambini ci sono in tutto?', 'Chi corre più forte tra tutti i bambini?', 'bambini'],
  nido: ['Nel nido della gallina ci sono 9 uova. 4 si sono già aperte.', 9, '−', 4, () => zona([[0, 300, '#F6E7C4']]) + `<path d="M8 96 Q150 170 292 96 Q290 148 150 148 Q10 148 8 96 Z" fill="#C79A5B" stroke="${INK}" stroke-width="2.4"/><path d="M24 116 L70 134 M90 122 L140 142 M170 138 L226 124 M240 128 L280 112" stroke="#8A6435" stroke-width="3"/>` + [0, 1, 2, 3].map((i) => guscio(20 + i * 66, 2, 56)).join('') + [0, 1, 2, 3, 4].map((i) => uovo(24 + i * 52, 56, 52)).join(''), 'Quante uova sono ancora chiuse?', 'Quando arriva la gallina?', 'uova'],
  libri: ['Sul tavolo ci sono 6 libri. Giulia ne mette 2 nello zaino.', 6, '−', 2, () => zona([[0, 300, LEGNO]]) + campo(0, 214, 150, 'classroom/book', 6, 3, 56) + im('classroom/backpack', 214, 40, 78), 'Quanti libri restano sul tavolo?', 'Chi ha scritto i libri di Giulia?', 'libri'],
  spiaggia: ['Sulla spiaggia Amir trova 4 conchiglie. Poi ne trova altre 5.', 4, '+', 5, () => zona([[0, 130, '#F3E0B0'], [130, 170, SABBIA]]) + campo(2, 126, 150, 'beach/seashell', 4, 2, 46) + campo(132, 166, 150, 'beach/seashell', 5, 3, 46), 'Quante conchiglie ha trovato in tutto?', 'Quanto è lontano il mare da casa sua?', 'conchiglie'],
  vaso: ['Nel vaso ci sono 8 fiori. 3 sono secchi e la maestra li toglie.', 8, '−', 3, () => zona([[0, 300, CIELO]]) + `<path d="M108 86 H192 L182 146 H118 Z" fill="#7FA8C9" stroke="${INK}" stroke-width="2.6"/>` + [[34, 40], [72, 12], [84, 52], [116, 26], [152, 20], [178, 52], [196, 10], [226, 40]].map(([x, y], i) => im('spring/flower', x, y, 44)).join(''), 'Quanti fiori restano nel vaso?', 'Quanto è alto il vaso con i fiori?', 'fiori'],
  frutta: ['Sul tavolo ci sono 3 pere e 5 mele.', 3, '+', 5, () => zona([[0, 300, LEGNO]]) + campo(2, 116, 150, 'fruits/pear', 3, 2, 50) + campo(122, 176, 150, 'fruits/apple', 5, 3, 48), 'Quanti frutti ci sono in tutto?', 'Chi ha comprato la frutta stamattina?', 'frutti'],
  palloncini: ['Blessing ha 10 palloncini. 3 volano via.', 10, '−', 3, () => zona([[0, 300, CIELO]]) + campo(0, 300, 150, 'toys/balloon', 10, 5, 58), 'Quanti palloncini restano?', 'Dove vanno i palloncini?', 'palloncini'],
  ramo: ['Sul ramo ci sono 4 uccellini. Ne arrivano altri 3.', 4, '+', 3, () => zona([[0, 300, CIELO]]) + `<path d="M0 116 Q90 104 190 112" fill="none" stroke="${INK}" stroke-width="13"/><path d="M0 116 Q90 104 190 112" fill="none" stroke="#9A6A3E" stroke-width="8.6"/>` + [0, 1, 2, 3].map((i) => im('birds 2/robin', 4 + i * 45, 62, 46)).join('') + [[196, 10], [244, 40], [204, 66]].map(([x, y]) => im('birds 2/robin', x, y, 46)).join(''), 'Quanti uccellini ci sono adesso?', 'Che cosa mangiano gli uccellini?', 'uccellini'],
  pesci: ['Nell’acquario ci sono 5 pesci. La maestra ne mette altri 4.', 5, '+', 4, () => zona([[0, 300, ACQUA]]) + campo(2, 160, 150, 'pets/fish', 5, 3, 46) + campo(166, 130, 150, 'pets/fish', 4, 2, 46), 'Quanti pesci ci sono adesso?', 'Quanti anni hanno i pesci?', 'pesci'],
  biscotti: ['Nella scatola ci sono 9 biscotti. Omar ne mangia 2.', 9, '−', 2, () => zona([[0, 300, LEGNO]]) + `<rect x="22" y="10" width="256" height="130" rx="8" fill="#DDA568" stroke="${INK}" stroke-width="2.6"/><rect x="32" y="20" width="236" height="110" fill="#FBF3E4" stroke="${INK}" stroke-width="1.6"/>` + campo(32, 236, 150, 'At the Supermarket/cookie', 9, 5, 42), 'Quanti biscotti restano?', 'Chi ha fatto i biscotti?', 'biscotti'],
};
const L1S = [['stagno', 'merenda'], ['spiaggia', 'libri'], ['vaso', 'frutta'], ['palloncini', 'ramo'], ['pesci', 'biscotti']], L2S = [['cortile', 'nido'], ['frutta', 'palloncini'], ['biscotti', 'ramo'], ['libri', 'pesci'], ['spiaggia', 'vaso']];
const zonaL = (p, a, b, s) => { const W3 = 640, H3 = 214; return svg(W3, H3, `<rect width="${W3}" height="${H3}" rx="12" fill="#E6F3FA"/><path d="M0 150 H${W3} V${H3 - 12} Q${W3} ${H3} ${W3 - 12} ${H3} H12 Q0 ${H3} 0 ${H3 - 12} Z" fill="#CFE6B4"/><rect x="20" y="${22 + s - 8}" width="600" height="${138 - s}" fill="#D9A58A" stroke="${INK}" stroke-width="2.4"/>${[0, 1, 2].map((r) => `<path d="M20 ${22 + s + 14 + r * 24} H620" stroke="#A8705A" stroke-width="2"/>`).slice(0, Math.floor((138 - s) / 24)).join('')}` + Array.from({ length: a }, (_, i) => im(p, 40 + i * (560 / a), 16, s)).join('') + Array.from({ length: b }, (_, i) => im(p, 70 + i * (540 / b), H3 - s - 4, s)).join('') + `<rect x="1.2" y="1.2" width="${W3 - 2.4}" height="${H3 - 2.4}" rx="12" fill="none" stroke="${INK}" stroke-width="2.4"/>`, { attr: ` data-im-scene="${a},${b}"` }); };
const L3S = [['pets/cat', 6, 2, 'gatti', 'sul muretto', 'per terra'], ['birds 2/robin', 5, 4, 'uccellini', 'sul muretto', 'per terra'], ['toys/ball', 3, 4, 'palle', 'sul muretto', 'per terra'], ['forest creatures/squirrel', 4, 3, 'scoiattoli', 'sul muretto', 'per terra'], ['farm animals/duck', 7, 3, 'anatre', 'sul muretto', 'per terra']];
PAGES['G1-960'] = {
  mode: 'quale-domanda', title: 'Quale domanda posso risolvere?',
  how: {
    1: 'Leggiamo la storia e le due domande. A una domanda si può rispondere con un’operazione, all’altra no: la storia non lo dice. Il bambino cerchia la domanda giusta e completa l’operazione.',
    2: 'Leggiamo la storia e le due domande. Il bambino cerchia la domanda che si può risolvere, scrive l’operazione e la risposta.',
    3: 'Il bambino guarda la figura e inventa una domanda che si può risolvere con i numeri che vede. La dice a voce o la scrive con il nostro aiuto. Poi scrive l’operazione e la risposta.',
  },
  need: 'Una matita e dieci gettoni per provare.',
  know: 'Una domanda si può risolvere quando la storia o la figura danno i numeri che servono. Se i numeri non ci sono, possiamo solo immaginare.',
  talk: { 1: 'Perché non possiamo rispondere all’altra domanda?', 2: 'Che cosa dovremmo sapere, per rispondere all’altra domanda?', 3: 'Chi ha trovato una domanda diversa dalla tua?' },
  fn(lv) {
    const v = V();
    if (lv < 3) {
      const at = spots(2, 2);
      return { html: [part(lv === 1 ? 'Cerchia la domanda che puoi risolvere. Completa l’operazione.' : 'Cerchia la domanda che puoi risolvere. Scrivi l’operazione e la risposta.', () => (lv === 1 ? L1S : L2S)[v - 1].map((id, i) => {
        const [s, a, op, b, art, q, q2, nn] = SCENE[id], l = lab(i), r = op === '+' ? a + b : a - b; say(s + ' ' + seat(q, [q2], at[i]).join(' '));
        note(q); note(`${a} ${op} ${b} = ${r}`);
        return card(`<div style="display:flex;flex-direction:column;gap:${lv === 1 ? 12 : 9}px;width:100%"><div style="display:flex;gap:14px;align-items:center">${l}${quadro(id, art(), a, b, lv === 1 ? 260 : 232)}${text(s, { w: 320, fs: 19 })}</div>${choice(seat(q, [q2], at[i]), q, { nokey: 1, stack: 1, fs: 18, minW: 400, fact: { t: 'ask', id } })}<div style="display:flex;align-items:center;justify-content:center;gap:12px">${eq(lv === 1 ? `${a} ${op} [${b}] = [${r}]` : `[${a}] ${op === '+' ? '[+]' : '[−]'} [${b}] = [${r}]`, { nokey: 1, fs: 24, w: 56, h: 50, fact: { t: 'scene', id } })}${lv === 1 ? `<span class="im-t">${nn}</span>` : ''}</div>${lv === 2 ? `<div style="display:flex;align-items:center;gap:10px"><span class="im-t">Risposta:</span>${box(String(r), { w: 56, h: 46 })}<span class="im-t">${nn}</span></div>` : ''}</div>`, { h: lv === 1 ? 324 : 300 });
      }))] };
    }
    const [p, a, b, nn] = L3S[v - 1];
    return { html: [
      part('Guarda la figura. Inventa una domanda che puoi risolvere.', () => { note(`per esempio: ${nn === 'palle' || nn === 'anatre' ? 'Quante' : 'Quanti'} ${nn} ci sono in tutto? ${a} + ${b} = ${a + b}. Oppure: Quanti in più sono sul muretto?`.replace('Quanti in più sono sul muretto?', a > b ? `${nn === 'anatre' ? 'Quante' : 'Quanti'} in più sono sul muretto? ${a} − ${b} = ${a - b}` : `Quante in più sono per terra? ${b} − ${a} = ${b - a}`)); return mid(zonaL(p, a, b, 62)); }),
      part('La mia domanda', () => lines(2, '', '', W, 46)),
      part('La mia operazione e la mia risposta', () => `<div data-im-own="1" style="display:flex;align-items:center;gap:26px"><span style="display:flex;align-items:center;gap:8px;font-weight:800;font-size:24px;line-height:30px">${box(null, { w: 58, h: 52 })}${box(null, { w: 40, h: 40, round: 1 })}${box(null, { w: 58, h: 52 })}<span>=</span>${box(null, { w: 58, h: 52 })}</span><span style="flex:1;border-bottom:2px solid ${T.inkSoft};height:44px"></span></div>`),
      part('Adesso inventa una domanda che non si può risolvere.', () => { note(`per esempio: ${{ 'gatti': 'Come si chiamano i gatti?', uccellini: 'Dove dormono gli uccellini?', palle: 'Di chi sono le palle?', scoiattoli: 'Quanti anni hanno gli scoiattoli?', anatre: 'Dove vanno le anatre?' }[nn]}`); return lines(2, '', '', W, 40); }),
    ] };
  },
};
const STR = {
  'G1-988': ['6-8', ['Cerchia la cifra scritta bene. Poi scrivi le cifre nei quadretti.', 'Completa le file, copia le operazioni e conta. Una cifra in ogni quadretto.', 'Trova il quadretto con l’errore. Poi scrivi bene le cifre.'], 'Scrivere le cifre da 0 a 9, una in ogni quadretto.', ['Scrivo le cifre da 0 a 9', 'nei quadretti']],
  'K-168': ['6-8', ['Guarda, ascolta e conta. Cerchia il numero giusto.', 'Di’ la parola e batti le mani, oppure conta. Scrivi il numero.', 'Ascolta i suoni e scrivi quanti sono. Poi trova un numero tuo.'], 'Contare le cose che si vedono e i suoni che si sentono.', ['Numeri che si vedono', 'e numeri che si sentono']],
  'G1-987': ['6-8', ['Quanti gettoni hai visto? Scrivi il numero e cerchia come lo hai visto.', 'Scrivi il numero e cerchia il tuo modo di vedere.', 'Scrivi come hai visto il numero. Poi disegna i gettoni.'], 'Riconoscere una quantità a colpo d’occhio e dire come.'],
  'G1-673': ['6-8', ['Guarda le figure e completa. Poi calcola.', 'Trova il numero che manca e l’operazione della storia.', 'Vero o falso? Poi calcola e scrivi due operazioni che fanno 0.'], 'Capire che cosa succede quando si aggiunge o si toglie zero.'],
  'G1-960': ['6-8', ['Leggi la storia. Cerchia la domanda che puoi risolvere e completa.', 'Cerchia la domanda che puoi risolvere. Scrivi operazione e risposta.', 'Inventa una domanda per la figura. Poi scrivi l’operazione.'], 'Distinguere una domanda che si può risolvere da una che non si può.'],
};
module.exports = { PAGES, STR, glyph, strip, signIn, sq, griglia, omino, campo, facce, val, SCENE, BATTO, VF, inBook };

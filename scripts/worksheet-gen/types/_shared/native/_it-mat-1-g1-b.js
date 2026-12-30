/** _it-mat-1-g1-b.js: Italian matematica for classe prima, part b (batch it-mat-1), place and figures: G1-989, G1-919, G1-920, G1-905, G1-918, G1-914, G1-916. */
'use strict';
const K = require('./_it-mat-1-kit.js'), G = require('./_it-mat-1-disegni.js');
const { T, W, A, D, part, lab, card, cols, col, row, text, fact, box, choice, pics, lines, draw, svg, tx, flex, colm, look, pic, spots, ri, pick, mix, seat, until, many, pre, note, say, page, up } = K;
const INK = T.ink, CO = T.coral, CM = 37.8, GR = '#8FB3C9';
const PAGES = {}, V = () => (page().v - 1) % 5 + 1, th = (L) => L[V() - 1], CAP = (s) => s.toUpperCase();
const mid = (html, st = '') => `<div style="display:flex;align-items:center;justify-content:center;line-height:0;${st}">${html}</div>`;
const im = (p, x, y, s) => `<image href="${K.src(p)}" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const AD = (n) => (n[0] === 'A' ? 'ad ' : 'a ') + n;
const FEM = new Set(['Sofia', 'Giulia', 'Aurora', 'Ginevra', 'Emma', 'Aisha', 'Ioana', 'Blessing']);
const pos3 = ['la prima', 'quella in mezzo', 'l’ultima'];

/* ------------------------------------------------------------------ G1-989 */
const COSA = { palla: ['toys/ball', 'la palla'], macchinina: ['toys/car', 'la macchinina'], orsetto: ['toys/teddy_bear', 'l’orsetto'], libro: ['classroom/book', 'il libro'], treno: ['toys/train', 'il treno'], tazza: ['kitchen tools/mug', 'la tazza'], robot: ['toys/robot', 'il robot'], bambola: ['toys/doll', 'la bambola'], gatto: ['pets/cat', 'il gatto'], mela: ['fruits/apple', 'la mela'], barca: ['toys/boat', 'la barca'], berretto: ['winter/hat', 'il berretto'], secchiello: ['toys/bucket', 'il secchiello'] };
const FU = new Proxy({}, { get: (_, k) => require('./_da-math-k1-g1-a.js').FURN[k] }), MOB = { tavolo: 'bord', scatola: 'kasse', armadio: 'skab' }, DK = { sopra: 'oven på', sotto: 'under', 'accanto a': 'ved siden af', dietro: 'bag', 'davanti a': 'foran' }, MA = { tavolo: 'il tavolo', scatola: 'la scatola', armadio: 'l’armadio' };
const frase = (w, f) => (/ a$/.test(w) ? w.slice(0, -1) + pre('a', MA[f]) : w + ' ' + MA[f]);
/** empty space under the thing in its picture (of 50), so that it stands on the table or on the floor */
const LOW = { macchinina: 8, libro: 10.5, treno: 6 };
const posto = (f, w, c, px) => { const [, base, P] = FU[MOB[f]], q = P[DK[w]], i = im(COSA[c][0], q[0], q[1] + (f === 'scatola' && w === 'sopra' ? 9 : 0) + (q[2] ? 0 : LOW[c] || 0), 50); return svg(236, 140, (q[2] ? i + base : base + i) + `<path d="M4 129 H232" stroke="#C9BFAE" stroke-width="3"/>`, { px, attr: ` data-im-place="${f}|${w}|${c}"` }); };
/** copies: [furniture, where, thing, the wrong word] */
const DOVE = [
  [['armadio', 'accanto a', 'mela', 'davanti a'], ['scatola', 'dietro', 'barca', 'davanti a'], ['scatola', 'davanti a', 'treno', 'dietro'], ['armadio', 'dietro', 'orsetto', 'davanti a'], ['tavolo', 'sopra', 'macchinina', 'sotto'], ['tavolo', 'sotto', 'palla', 'accanto a']],
  [['tavolo', 'accanto a', 'secchiello', 'sotto'], ['armadio', 'davanti a', 'robot', 'dietro'], ['scatola', 'sopra', 'tazza', 'davanti a'], ['armadio', 'dietro', 'palla', 'accanto a'], ['tavolo', 'sotto', 'orsetto', 'sopra'], ['scatola', 'accanto a', 'libro', 'dietro']],
  [['scatola', 'davanti a', 'macchinina', 'sopra'], ['tavolo', 'sopra', 'berretto', 'sotto'], ['armadio', 'accanto a', 'bambola', 'dietro'], ['scatola', 'dietro', 'robot', 'davanti a'], ['armadio', 'davanti a', 'treno', 'accanto a'], ['tavolo', 'sotto', 'barca', 'accanto a']],
  [['armadio', 'dietro', 'secchiello', 'davanti a'], ['tavolo', 'sotto', 'libro', 'sopra'], ['scatola', 'accanto a', 'orsetto', 'davanti a'], ['tavolo', 'sopra', 'mela', 'accanto a'], ['armadio', 'davanti a', 'palla', 'dietro'], ['scatola', 'sopra', 'barca', 'accanto a']],
  [['scatola', 'sopra', 'robot', 'accanto a'], ['armadio', 'accanto a', 'berretto', 'davanti a'], ['tavolo', 'accanto a', 'treno', 'sotto'], ['scatola', 'dietro', 'bambola', 'davanti a'], ['tavolo', 'sopra', 'tazza', 'sotto'], ['armadio', 'davanti a', 'macchinina', 'dietro']]];
const SCAFF = [[['gatto', 'barca', 'berretto'], ['robot', 'treno', 'bambola']], [['mela', 'orsetto', 'palla'], ['tazza', 'libro', 'secchiello']], [['treno', 'gatto', 'robot'], ['palla', 'berretto', 'barca']], [['bambola', 'macchinina', 'tazza'], ['orsetto', 'mela', 'treno']], [['secchiello', 'robot', 'libro'], ['gatto', 'macchinina', 'mela']]];
/** what is asked about the shelf: [thing, relation to, thing] as [row, column] */
const DOMSC = [[[1, 0], 'sotto', [0, 0]], [[0, 1], 'a destra di', [0, 0]], [[1, 1], 'a sinistra di', [1, 2]], [[0, 2], 'sopra', [1, 2]]], DOMSC2 = [[[0, 0], 'a sinistra di', [0, 1]], [[1, 2], 'sotto', [0, 2]], [[1, 1], 'a destra di', [1, 0]], [[0, 1], 'sopra', [1, 1]]];
const OPP = { sopra: 'sotto', sotto: 'sopra', 'a destra di': 'a sinistra di', 'a sinistra di': 'a destra di' }, rel = (w, a) => (/ di$/.test(w) ? w.slice(0, -2) + pre('di', a) : w + ' ' + a);
const vero = { sopra: (a, b) => a[1] === b[1] && a[0] === b[0] - 1, sotto: (a, b) => a[1] === b[1] && a[0] === b[0] + 1, 'a destra di': (a, b) => a[0] === b[0] && a[1] > b[1], 'a sinistra di': (a, b) => a[0] === b[0] && a[1] < b[1] };
const scaff = (g, s) => svg(3 * s + 12, 2 * (s + 8) + 12, `<rect x="2" y="2" width="${3 * s + 8}" height="${2 * (s + 8) + 6}" rx="6" fill="#FBF3E4" stroke="${INK}" stroke-width="2.6"/>` + g.map((r, i) => `<rect x="4" y="${s + 4 + i * (s + 8)}" width="${3 * s + 4}" height="7" fill="#B07A4E"/>` + r.map((t, j) => im(COSA[t][0], 11 + j * s, 9 + i * (s + 8), s - 10)).join('')).join(''), { attr: ` data-im-shelf="${g.map((r) => r.join()).join('/')}"` });
/** level 3: [above 3, below 2, clues [thing, relation, thing]; the first clue names a corner] */
const INDIZI = [
  [['robot', 'barca', 'tazza'], ['treno', 'palla'], [['treno', 'angolo'], ['robot', 'sopra', 'treno'], ['palla', 'a destra di', 'treno'], ['barca', 'sopra', 'palla'], ['tazza', 'a destra di', 'barca']]],
  [['mela', 'libro', 'gatto'], ['orsetto', 'barca'], [['orsetto', 'angolo'], ['barca', 'a destra di', 'orsetto'], ['libro', 'sopra', 'barca'], ['gatto', 'a destra di', 'libro'], ['mela', 'sopra', 'orsetto']]],
  [['bambola', 'secchiello', 'treno'], ['tazza', 'robot'], [['tazza', 'angolo'], ['bambola', 'sopra', 'tazza'], ['secchiello', 'a destra di', 'bambola'], ['robot', 'sotto', 'secchiello'], ['treno', 'a destra di', 'secchiello']]],
  [['palla', 'berretto', 'mela'], ['macchinina', 'libro'], [['macchinina', 'angolo'], ['libro', 'a destra di', 'macchinina'], ['palla', 'sopra', 'macchinina'], ['berretto', 'sopra', 'libro'], ['mela', 'a destra di', 'berretto']]],
  [['tazza', 'gatto', 'barca'], ['secchiello', 'orsetto'], [['secchiello', 'angolo'], ['tazza', 'sopra', 'secchiello'], ['orsetto', 'a destra di', 'secchiello'], ['gatto', 'sopra', 'orsetto'], ['barca', 'a destra di', 'gatto']]]];
const STANZA = [[['una palla', 'sotto'], ['un fiore', 'sopra'], ['una sedia', 'a destra di']], [['un gatto', 'sotto'], ['una mela', 'sopra'], ['un albero', 'a sinistra di']], [['una tazza', 'sopra'], ['una scatola', 'sotto'], ['una lampada', 'a destra di']], [['un libro', 'sopra'], ['una palla', 'a sinistra di'], ['un gatto', 'sotto']], [['un palloncino', 'a destra di'], ['una torta', 'sopra'], ['un tappeto', 'sotto']]];
PAGES['G1-989'] = {
  mode: 'dove-si-trova', title: 'Davanti, dietro, a destra, a sinistra',
  how: {
    1: 'Prima proviamo con una palla e una sedia: sopra, sotto, accanto, davanti e dietro. Diciamo ogni volta dov’è la palla. Poi leggiamo le due possibilità e il bambino cerchia quella giusta.',
    2: 'Alziamo la mano destra, poi la sinistra. Leggiamo le frasi. Destra e sinistra sono quelle del bambino che guarda la pagina.',
    3: 'Leggiamo gli indizi uno alla volta, più volte se serve. Il bambino scrive il numero della cosa al suo posto. Un indizio che non si può ancora usare aspetta il suo turno.',
  },
  need: { 1: 'Una matita, una palla e una sedia.', 2: 'Una matita.', 3: 'Una matita e i colori.' },
  know: { 1: 'Davanti vuol dire dalla parte di chi guarda; dietro vuol dire dall’altra parte.', 2: 'Per chi sta di fronte a noi, destra e sinistra sono scambiate. Qui contano la destra e la sinistra di chi guarda.', 3: 'Se una cosa è subito sotto un’altra, sta nella stessa colonna; se è a destra o a sinistra, sta nella stessa fila.' },
  talk: { 1: 'Dov’è adesso il tuo zaino?', 2: 'Che cosa c’è alla tua destra? E alla destra di chi siede di fronte a te?', 3: 'Quale indizio ti ha aiutato di più?' },
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const at = spots(6, 2);
      return { html: [part('Dove si trova? Cerchia le parole giuste.', () => cols(DOVE[v - 1].map(([f, w, c, bad], i) => { const l = lab(i), a = CAP(frase(w, f)), b = CAP(frase(bad, f)); say(`Dov’è ${COSA[c][1]}?`); return card(`<div style="display:flex;flex-direction:column;gap:9px;align-items:center;width:100%"><div style="display:flex;gap:6px;width:100%">${l}${mid(posto(f, w, c, 190), 'flex:1')}</div>${choice(seat(a, [b], at[i]), a, { stack: 1, fs: 17, minW: 262, fact: { t: 'place', f, w, c } })}</div>`, { h: 214 }); }), 2))] };
    }
    if (lv === 2) {
      const g = SCAFF[v - 1], at = spots(4, 2), Q = v % 2 ? DOMSC : DOMSC2, t = (p) => g[p[0]][p[1]], fila = v % 2 ? 0 : 1, m = g[fila][1];
      return { html: [
        look(scaff(g, 102), 246, { fact: { t: 'shelf', g } }),
        part('Cerchia le parole giuste.', () => Q.map(([a, w, b], i) => { const l = lab(i), r = CAP(w.replace(/ di$/, '')), x = CAP(OPP[w].replace(/ di$/, '')), A1 = COSA[t(a)][1], fine = / di$/.test(w) ? pre('di', COSA[t(b)][1]) : COSA[t(b)][1]; say(`${up(A1)} è ${rel(w, COSA[t(b)][1])} o ${rel(OPP[w], COSA[t(b)][1])}?`); return card(l + text(`${CAP(A1)} È`, { w: 172 }) + choice(seat(r, [x], at[i]), r, { gap: 10, nw: 1, minW: 118, fs: 17, fact: { t: 'rel', a: t(a), b: t(b) } }) + text(CAP(fine), { w: 178 }), { h: 52, st: 'justify-content:space-between' }); }), { gap: 7 }),
        part(`Che cosa c’è tra ${COSA[g[fila][0]][1]} e ${COSA[g[fila][2]][1]}? Cerchia.`, () => { const o = seat(m, mix([g[1 - fila][1], g[1 - fila][0]]), spots(1, 3)[0]); return pics(o.map((x) => ({ w: COSA[x][1], right: x === m, html: pic(COSA[x][0], 66) })), { h: 82, fact: { t: 'between', r: fila } }); }),
      ] };
    }
    const [su, giu, cl] = INDIZI[v - 1], nm = mix([...su, ...giu]), n = (x) => nm.indexOf(x) + 1;
    const cella = (x) => `<div style="width:92px;height:84px;display:flex;align-items:center;justify-content:center">${box(String(n(x)), { w: 62, h: 60, fact: { t: 'slot', x } })}</div>`, ripiano = (L, more = '') => `<div style="display:flex;border-bottom:9px solid #B07A4E">${L.map(cella).join('')}${more}</div>`;
    return { html: [
      part('Leggi gli indizi. Scrivi al posto giusto il numero di ogni cosa.', () => { note(`ripiano in alto: ${su.map((x) => `${n(x)} ${x}`).join(', ')}; ripiano in basso: ${giu.map((x) => `${n(x)} ${x}`).join(', ')}`); const S = cl.map(([a, w, b]) => (w === 'angolo' ? `${up(COSA[a][1])} è in basso a sinistra.` : `${up(COSA[a][1])} è ${rel(w, COSA[b][1])}.`)); S.forEach((s, i) => { lab(i); say(s); }); page().lab = '';
        return [card(nm.map((x, i) => colm([pic(COSA[x][0], 72), `<span style="font-weight:800;font-size:22px;line-height:26px">${i + 1}</span>`], 4)).join(''), { h: 124, st: 'justify-content:space-around' }), card(`<div style="flex:1;display:flex;flex-direction:column;gap:9px">${S.map((s, i) => row([lab(i), text(CAP(s), { fs: 16, w: 292 })], 4)).join('')}</div><div data-im-task="1"${fact({ t: 'clues', cl, su, giu, nm })} style="border:3px solid ${INK};border-radius:8px;background:#FBF3E4;line-height:0">${ripiano(su)}${ripiano(giu, `<div style="width:92px;height:84px;box-sizing:border-box;border:2px solid ${INK};background:#D9B48A"></div>`)}</div>`, { h: 218 })]; }),
      part(`Disegna: ${STANZA[v - 1].map(([x, w]) => `${x} ${rel(w, 'il tavolo')}`).join(', ')}.`, () => { note('il disegno del bambino: ogni cosa al suo posto'); say(`Disegna ${STANZA[v - 1].map(([x, w]) => `${x} ${rel(w, 'il tavolo')}`).join(', ')}.`); return draw(W, 226, svg(300, 190, `<rect x="40" y="70" width="220" height="16" rx="4" fill="#C98F55" stroke="${INK}" stroke-width="2.6"/><path d="M58 86 V184 M242 86 V184" stroke="${INK}" stroke-width="14"/><path d="M58 86 V183 M242 86 V183" stroke="#C98F55" stroke-width="8.6"/>`)); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-919 */
const NOMI = [['Sofia', 'Amir', 'Giulia', 'Leonardo', 'Aisha', 'Tommaso', 'Chen', 'Emma', 'Mattia', 'Ioana', 'Omar', 'Aurora'], ['Youssef', 'Emma', 'Lorenzo', 'Blessing', 'Giulia', 'Andrei', 'Sofia', 'Omar', 'Aurora', 'Edoardo', 'Aisha', 'Tommaso'], ['Chen', 'Aurora', 'Mattia', 'Ioana', 'Omar', 'Ginevra', 'Youssef', 'Sofia', 'Leonardo', 'Amir', 'Emma', 'Giulia'], ['Ioana', 'Tommaso', 'Aisha', 'Edoardo', 'Emma', 'Mattia', 'Amir', 'Aurora', 'Blessing', 'Giulia', 'Andrei', 'Sofia'], ['Lorenzo', 'Giulia', 'Omar', 'Aisha', 'Chen', 'Leonardo', 'Ginevra', 'Youssef', 'Tommaso', 'Sofia', 'Amir', 'Ioana']];
const DX = [118, 238, 358, 478], DY = [94, 166, 238], DW = 104, DH = 44;
/** the plan seen from above: 3 rows of 4 desks; hide = desks without a name: { index: number } */
const pianta = (N, o = {}) => svg(W, 336, `<rect x="6" y="6" width="${W - 12}" height="324" fill="#FFFDF6" stroke="${INK}" stroke-width="5"/>
<rect x="250" y="3" width="200" height="13" fill="#3F6B52" stroke="${INK}" stroke-width="2"/>${tx(500, 32, 'LAVAGNA', 14)}<rect x="290" y="30" width="120" height="38" rx="5" fill="#D9B48A" stroke="${INK}" stroke-width="2.2"/>${tx(350, 54, 'CATTEDRA', 14)}
<rect x="1" y="50" width="11" height="70" fill="#FFFFFF"/><path d="M6 50 H70 A64 64 0 0 1 6 118" fill="none" stroke="${INK}" stroke-width="2.4" stroke-dasharray="5 4"/><path d="M6 50 H70" stroke="#B07A4E" stroke-width="6"/>${tx(44, 140, 'PORTA', 14)}
<rect x="${W - 12}" y="90" width="11" height="180" fill="#BFE0F2" stroke="${INK}" stroke-width="2"/>${`<g transform="translate(${W - 26} 180) rotate(90)">${tx(0, 0, 'FINESTRA', 14)}</g>`}
<rect x="236" y="294" width="230" height="30" rx="8" fill="#CFE3D2" stroke="${INK}" stroke-width="2"/>${tx(351, 314, 'ANGOLO LETTURA', 14)}
${N.map((n, i) => { const x = DX[i % 4], y = DY[Math.floor(i / 4)], h = o.hide && o.hide[i]; return `<rect x="${x}" y="${y}" width="${DW}" height="${DH}" rx="5" fill="${h ? '#FFFFFF' : '#F3E3C8'}" stroke="${INK}" stroke-width="2.2"${h ? ' stroke-dasharray="6 4"' : ''}/>${h ? '' : tx(x + DW / 2, y + 28, CAP(n), 15)}`; }).join('')}`, { attr: ` data-im-plan="${N.join()}"` });
const vicino = { dietro: 4, davanti: -4, destra: 1, sinistra: -1 };
/** level 1: [kind, index of the child asked about] ; level 2: [index of the empty desks]; level 3: statements */
const PQ1 = [[['dietro', 1], ['destra', 2], ['porta', 0]], [['davanti', 9], ['sinistra', 6], ['finestra', 0]], [['dietro', 6], ['sinistra', 3], ['porta', 2]], [['davanti', 7], ['destra', 8], ['finestra', 2]], [['dietro', 0], ['destra', 5], ['porta', 1]]], PQ1B = [['sinistra', 11], ['dietro', 2], ['davanti', 8], ['sinistra', 5], ['davanti', 11]];
const FILE3 = ['nella prima fila', 'nella seconda fila', 'nella terza fila'];
const PQ2 = [[[9, 2, 4], ['Youssef', 'Lorenzo', 'Ginevra']], [[5, 3, 8], ['Leonardo', 'Ioana', 'Chen']], [[1, 6, 11], ['Aisha', 'Andrei', 'Blessing']], [[10, 0, 7], ['Omar', 'Chen', 'Lorenzo']], [[6, 1, 8], ['Emma', 'Edoardo', 'Mattia']]];
PAGES['G1-919'] = {
  mode: 'pianta-aula', title: 'La pianta della nostra aula',
  how: {
    1: 'La pianta mostra l’aula dall’alto. La cattedra è davanti, l’angolo lettura è in fondo. Leggiamo le domande; il bambino mette il dito sul primo nome e trova la risposta.',
    2: 'Leggiamo chi manca e dove siede. Il bambino scrive nel banco vuoto il numero del bambino. Poi conta sulla pianta.',
    3: 'Leggiamo le frasi. Il bambino controlla sulla pianta e cerchia V per vero, F per falso. Poi disegna la strada con un colore.',
  },
  need: { 1: 'Una matita.', 2: 'Una matita.', 3: 'Una matita e un colore.' },
  know: 'Davanti e dietro si dicono guardando verso la cattedra. Destra e sinistra sono quelle di chi guarda la pianta con la cattedra in alto.',
  talk: { 1: 'Dove sarebbe il tuo banco su una pianta della nostra aula?', 2: 'Da che cosa hai capito qual è la prima fila?', 3: 'Come spieghi a un compagno la strada dalla porta al tuo posto?' },
  fn(lv) {
    const v = V(), N = NOMI[v - 1], nm = (i) => CAP(N[i]);
    const chiedi = ([k, i]) => { const j = i + (vicino[k] || 0), R = i * 4, r = k === 'porta' ? R : k === 'finestra' ? R + 3 : j; const s = k === 'porta' ? `${up(FILE3[i])}, chi è più vicino alla porta?` : k === 'finestra' ? `${up(FILE3[i])}, chi è più vicino alla finestra?` : k === 'dietro' ? `Chi siede subito dietro ${N[i]}?` : k === 'davanti' ? `Chi siede subito davanti ${AD(N[i])}?` : `Sulla pianta, chi è subito a ${k} di ${N[i]}?`; const near4 = (k === 'porta' || k === 'finestra' ? [R + 1, R + 2, (R + 4) % 12] : [i + 1, i - 1, i + 4, i - 4]).filter((x) => x >= 0 && x < 12 && x !== r && (k === 'porta' || k === 'finestra' || Math.abs(x - i) === 4 || Math.floor(x / 4) === Math.floor(i / 4))); return { s, r, bad: mix(near4).slice(0, 2), f: { t: 'seat', k, i } }; };
    if (lv === 1) {
      const at = spots(4, 3), Q = [...PQ1[v - 1], PQ1B[v - 1]].map(chiedi);
      return { html: [pianta(N), part('Guarda la pianta. Cerchia il nome giusto.', () => Q.map((q, i) => { const l = lab(i); say(q.s); return card(l + `<div style="flex:1">${text(q.s, { w: 268, fs: 17 })}</div>` + choice(seat(nm(q.r), q.bad.map(nm), at[i]), nm(q.r), { gap: 7, nw: 1, fs: 16, fact: q.f }), { h: 68, st: 'justify-content:space-between' }); }), { gap: 8 })] };
    }
    if (lv === 2) {
      const [E, X] = PQ2[v - 1], hide = {}; E.forEach((e, i) => { hide[e] = i + 1; });
      const clue = (e, i) => { const c = e % 4, r = Math.floor(e / 4), free = (j) => !E.includes(j); if (c > 0 && c < 3 && free(e - 1) && free(e + 1)) return `${X[i]} siede tra ${N[e - 1]} e ${N[e + 1]}.`; if (r > 0 && free(e - 4)) return `${X[i]} siede subito dietro ${N[e - 4]}.`; if (free(e + 4)) return `${X[i]} siede subito davanti ${AD(N[e + 4])}.`; throw new Error('G1-919 clue'); };
      const xy = (e) => [DX[e % 4] + DW / 2 - 20, DY[Math.floor(e / 4)] + 3], q2 = th([['Quanti bambini siedono nella seconda fila?', 4, 'row'], ['Quante file di banchi ci sono?', 3, 'rows'], ['Quanti banchi ci sono in tutto?', 12, 'all'], ['Quanti bambini siedono nella prima fila?', 4, 'row'], ['Quanti banchi ci sono in tutto?', 12, 'all']]), q3 = th([['Quante file di banchi ci sono?', 3, 'rows'], ['Quanti banchi ci sono in tutto?', 12, 'all'], ['Quanti bambini siedono nella terza fila?', 4, 'row'], ['Quante file di banchi ci sono?', 3, 'rows'], ['Quanti bambini siedono nella seconda fila?', 4, 'row']]);
      return { html: [`<div data-im-task="1" style="position:relative;line-height:0"${fact({ t: 'empty', E, X, clues: E.map(clue) })}>${pianta(N, { hide })}${E.map((e, i) => `<div style="position:absolute;left:${xy(e)[0]}px;top:${xy(e)[1]}px">${box(String(i + 1), { w: 40, h: 38 })}</div>`).join('')}</div>`,
        part('Chi siede nei banchi vuoti? Scrivi il numero al posto giusto.', () => E.map((e, i) => { page().lab = `Numero ${i + 1}`; const s = clue(e, i); say(s); note(`${X[i]}, ${FILE3[Math.floor(e / 4)]}, ${['primo', 'secondo', 'terzo', 'quarto'][e % 4]} banco da sinistra`); page().lab = ''; return card(`<span style="font-weight:800;font-size:22px;line-height:26px;width:26px">${i + 1}</span>` + text(CAP(s), { fs: 17 }), { h: 50 }); }), { gap: 7 }),
        part('Conta sulla pianta quando tutti i bambini sono al loro posto.', () => cols([q2, q3].map(([s, n, k], i) => { const l = lab(i); say(s); note(String(n)); return card(l + text(s, { fs: 17, w: 206 }) + box(String(n), { w: 52, h: 48, fact: { t: 'planCount', k } }), { h: 70, st: 'justify-content:space-between' }); }), 2))] };
    }
    const S = [[['v', 7, 4], ['d', 5, 9, 1], ['f', 6, 2, 0]], [['v', 1, 2], ['d', 0, 5, 0], ['f', 4, 1, 1]], [['v', 11, 9], ['d', 3, 7, 1], ['f', 10, 0, 0]], [['v', 5, 6], ['d', 2, 6, 1], ['f', 9, 2, 1]], [['v', 3, 0], ['d', 6, 10, 1], ['f', 8, 1, 0]]][v - 1];
    const fr = ([k, a, b, ok]) => (k === 'v' ? [`Il banco di ${N[a]} è più vicino alla finestra rispetto a quello di ${N[b]}.`, a % 4 > b % 4] : k === 'd' ? [`${N[a]} siede subito davanti ${AD(N[b])}.`, a + 4 === b] : [`${N[a]} siede ${['nella prima fila', 'nella seconda fila', 'nell’ultima fila'][b]}.`, Math.floor(a / 4) === b]);
    if (S.some((x, i) => i && x[0] !== 'v' && fr(x)[1] !== !!x[3])) throw new Error('G1-919 V/F ' + v); const z = th([10, 7, 8, 11, 9]);
    return { html: [pianta(N), part('Vero o falso? Controlla sulla pianta e cerchia.', () => S.map((x, i) => { const [s, t] = fr(x), l = lab(i); say(s); return card(l + text(s, { w: 440 }) + choice(['V', 'F'], t ? 'V' : 'F', { gap: 14, nw: 1, minW: 54, fact: { t: 'plan', k: x[0], a: x[1], b: x[2] } }), { h: 60, st: 'justify-content:space-between' }); }), { gap: 8 }),
      part(`Disegna sulla pianta una strada dalla porta al posto di ${N[z]}, senza passare sopra i banchi.`, () => { note('ogni strada che gira intorno ai banchi va bene'); return ''; }), part('Scrivi una frase vera sulla pianta.', () => lines(1, '', 'la frase del bambino', W, 42))] };
  },
};

/* ------------------------------------------------------------------ G1-920 */
const FRE = new Proxy({}, { get: (_, k) => ({ D: 'gira a destra', S: 'gira a sinistra' })[k] || `avanti ${k}` });
const COM = { D: 'D', S: 'G' }, corri = (st, p) => D.run(st, p.map((x) => COM[x] || x));
const cmdArt = (p, px = 26) => svg(40, 40, p === 'D' || p === 'S' ? `<g transform="${p === 'S' ? 'translate(40 0) scale(-1 1)' : ''}"><path d="M9 36 V20 Q9 11 18 11 H27" fill="none" stroke="${INK}" stroke-width="5"/><path d="M25 3 L38 11 L25 19 Z" fill="${CO}" stroke="${INK}" stroke-width="1.6"/></g>` : `<path d="M20 38 V16" stroke="${INK}" stroke-width="5"/><path d="M11 18 L20 3 L29 18 Z" fill="#5FA35A" stroke="${INK}" stroke-width="1.6"/>`, { px });
const cmd = (p) => { page().printed.push(FRE[p]); return `<span data-im-cmd="${p}" style="display:flex;align-items:center;gap:7px;height:32px;line-height:0">${cmdArt(p)}<span style="font-weight:800;font-size:16px;line-height:20px;white-space:nowrap">${CAP(FRE[p])}</span></span>`; };
const griglia = (s, o) => D.robotGrid(5, 5, s, o, K.src).replace('<svg', '<svg data-im-box');
const META = [['fruits/apple', 'la mela'], ['classroom/book', 'il libro'], ['toys/ball', 'la palla'], ['toys/car', 'la macchinina'], ['spring/flower', 'il fiore'], ['toys/teddy_bear', 'l’orsetto']];
const dentro = (e) => e.path.every(([x, y]) => x >= 0 && y >= 0 && x < 5 && y < 5) && new Set(e.path.map(String)).size === e.path.length;
const giro = (p) => p.map((x) => (x === 'D' ? 'S' : x === 'S' ? 'D' : x));
/** programmes: [start column, row, direction (N E S O)], list */
const PRG1 = [
  [[[1, 3, 'N'], ['2', 'D', '2']], [[2, 4, 'N'], ['3', 'S', '1']], [[0, 1, 'E'], ['2', 'D', '3']]],
  [[[3, 4, 'N'], ['2', 'S', '2']], [[1, 2, 'E'], ['2', 'D', '2']], [[2, 3, 'N'], ['1', 'D', '2']]],
  [[[0, 2, 'E'], ['3', 'S', '1']], [[4, 3, 'O'], ['2', 'D', '2']], [[2, 4, 'N'], ['2', 'D', '1']]],
  [[[2, 1, 'S'], ['2', 'S', '2']], [[0, 3, 'E'], ['1', 'S', '3']], [[3, 3, 'N'], ['1', 'S', '2']]],
  [[[4, 2, 'O'], ['3', 'S', '1']], [[2, 0, 'S'], ['3', 'D', '2']], [[1, 4, 'N'], ['1', 'D', '3']]]];
const PRG2 = [
  [[[3, 4, 'N'], ['3', 'S', '2'], ['3', 'D', '2']], [[0, 2, 'E'], ['2', 'D', '1'], ['2', 'S', '1']], [[1, 4, 'N'], ['1', 'D', '3'], ['3', 'D', '1']]],
  [[[1, 3, 'N'], ['2', 'D', '3'], ['3', 'D', '2']], [[4, 2, 'O'], ['3', 'D', '1'], ['3', 'S', '1']], [[2, 1, 'S'], ['2', 'S', '1'], ['2', 'D', '1']]],
  [[[0, 3, 'E'], ['3', 'S', '3'], ['3', 'D', '3']], [[3, 0, 'S'], ['2', 'D', '3'], ['2', 'S', '3']], [[2, 3, 'N'], ['1', 'S', '2'], ['2', 'S', '1']]],
  [[[4, 1, 'O'], ['2', 'S', '3'], ['2', 'D', '3']], [[1, 4, 'N'], ['3', 'D', '1'], ['1', 'D', '3']], [[0, 1, 'E'], ['2', 'D', '2'], ['2', 'S', '2']]],
  [[[2, 4, 'N'], ['2', 'D', '2'], ['2', 'S', '2']], [[1, 1, 'E'], ['3', 'D', '2'], ['2', 'D', '3']], [[3, 3, 'O'], ['2', 'D', '1'], ['2', 'S', '1']]]];
const PRG3 = [
  [[[0, 3, 'E'], ['3', 'S', '2', 'D', '1']], [[4, 4, 'N'], ['2', 'S', '3']]],
  [[[1, 4, 'N'], ['2', 'D', '2', 'S', '1']], [[0, 1, 'E'], ['3', 'D', '2']]],
  [[[4, 3, 'O'], ['2', 'D', '2', 'S', '1']], [[2, 0, 'S'], ['3', 'S', '2']]],
  [[[3, 4, 'N'], ['1', 'S', '2', 'D', '3']], [[1, 1, 'E'], ['2', 'D', '3']]],
  [[[0, 0, 'S'], ['2', 'S', '3', 'D', '1']], [[4, 2, 'O'], ['3', 'D', '2']]]];
const LEG = () => `<div style="display:flex;gap:26px;justify-content:center;width:${W}px">${['1', 'D', 'S'].map((p) => { const t = p === '1' ? 'AVANTI' : CAP(FRE[p]) + ` = ${p}`; page().printed.push(t); return `<span style="display:flex;align-items:center;gap:7px;line-height:0">${cmdArt(p, 28)}<span class="im-t">${t}</span></span>`; }).join('')}</div>`;
PAGES['G1-920'] = {
  mode: 'robot', title: 'Il robot: avanti, gira a destra, gira a sinistra',
  how: {
    1: 'Prima giochiamo in palestra o in corridoio: un bambino fa il robot, un altro dà i comandi. Poi il bambino esegue il programma con il dito, un comando alla volta, e cerchia la cosa che il robot raggiunge.',
    2: 'Il robot ha già seguito la strada rossa. Il bambino prova i due programmi con il dito e cerchia quello che segue proprio la strada.',
    3: 'Il bambino scrive il programma per la strada rossa: un numero per i passi, D o S per i giri. Poi inventa una strada e il suo programma.',
  },
  need: 'Una matita e un segnalino con una freccia, per girarlo come il robot.',
  know: '«Avanti 2» vuol dire due caselle nel verso della freccia. Quando gira, il robot resta nella sua casella. Destra e sinistra sono quelle del robot.',
  talk: { 1: 'Che cosa succede se scambi destra e sinistra?', 2: 'Da quale comando hai capito che l’altro programma è sbagliato?', 3: 'Il tuo compagno arriva nel posto giusto con il tuo programma?' },
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const at = spots(3, 3), GG = K.deal(META, 6, 'mete');
      return { html: [part('Dove arriva il robot? Segui il programma e cerchia.', () => PRG1[v - 1].map(([st, p], i) => {
        const l = lab(i), e = corri(st, p), key = (x) => x.join(), P0 = e.path.map(key), bad = until(() => { const cand = []; const e2 = corri(st, giro(p)); if (dentro(e2)) cand.push([e2.c, e2.r]); for (let k = 0; k < 14; k++) cand.push([ri(0, 4), ri(0, 4)]); const o = []; for (const c of cand) if (!P0.includes(key(c)) && !o.some((x) => key(x) === key(c)) && Math.abs(c[0] - e.c) + Math.abs(c[1] - e.r) > 1 && o.length < 2) o.push(c); return o.length === 2 ? o : null; }), g = [GG[i * 2 % 6], GG[(i * 2 + 1) % 6], GG[(i * 2 + 3) % 6]];
        if (!dentro(e)) throw new Error('G1-920 L1 ' + v + ' ' + i); const cells = [[e.c, e.r], ...bad]; note(g[0][1]);
        return card(`${l}${griglia(37, { robot: st, pics: cells.map((c, k) => [...c, g[k][0]]) })}<div data-im-prog="${p.join()}" style="display:flex;flex-direction:column;gap:9px;flex:1;padding-left:14px">${p.map(cmd).join('')}</div>${pics(seat(0, [1, 2], at[i]).map((k) => ({ w: g[k][1], right: k === 0, html: pic(g[k][0], 58) })), { nokey: 1, w: 76, h: 76, gap: 8, fact: { t: 'robot', st, p, cells: cells.map((c, k) => [...c, g[k][1]]) } })}`, { h: 212 });
      }))] };
    }
    if (lv === 2) {
      const at = spots(3, 2);
      return { html: [part('Quale programma segue la strada rossa? Cerchialo.', () => PRG2[v - 1].map(([st, p, q], i) => {
        const l = lab(i), e = corri(st, p); if (!dentro(e) || String(corri(st, q).path) === String(e.path)) throw new Error('G1-920 L2'); note(p.map((x) => FRE[x]).join(', ')); const o = seat(p, [q], at[i]);
        return card(`${l}${griglia(37, { robot: st, path: e.path })}<div data-im-item="q" data-im-need="1"${fact({ t: 'way', st, path: e.path })} style="display:flex;gap:14px;flex:1;justify-content:center">${o.map((x) => `<div class="im-o" data-im-opt="${x.map((y) => FRE[y]).join(', ')}" data-im-right="${x === p ? 1 : 0}" data-im-prog="${x.join()}" style="width:198px;height:158px;flex-direction:column;align-items:flex-start;padding-left:9px;gap:12px">${x.map(cmd).join('')}</div>`).join('')}</div>`, { h: 212 });
      }))] };
    }
    const righe = (p) => `<div style="display:flex;flex-direction:column;gap:8px">${p.map((x) => { const g = x === 'D' || x === 'S'; return `<div style="display:flex;align-items:center;gap:9px">${text(g ? 'GIRA' : 'AVANTI', { w: 74 })}${box(x, { w: 50, h: 34 })}</div>`; }).join('')}</div>`;
    return { html: [LEG(), part('Scrivi il programma per la strada rossa.', () => cols(PRG3[v - 1].map(([st, p], i) => { const l = lab(i), e = corri(st, p); if (!dentro(e)) throw new Error('G1-920 L3 ' + v + ' ' + i); note(p.map((x) => FRE[x]).join(', ')); return card(`<div style="display:flex;flex-direction:column;gap:6px;width:100%"><div style="display:flex;gap:4px">${l}</div><div data-im-write="1"${fact({ t: 'write', st, p, path: e.path })} style="display:flex;align-items:center;justify-content:space-between;min-height:204px">${griglia(32, { robot: st, path: e.path })}${righe(p)}</div></div>`, { h: 262 }); }), 2)),
      part('Disegna una strada per il robot fino alla mela e scrivi il programma.', () => { const st = th([[0, 4, 'N'], [4, 4, 'O'], [0, 0, 'E'], [4, 0, 'S'], [2, 4, 'N']]), m = th([[3, 1], [1, 2], [3, 3], [1, 3], [4, 0]]); note('la strada e il programma del bambino; un compagno li prova'); return card(`<div data-im-own="1"${fact({ t: 'free', st, m })} style="display:flex;align-items:center;justify-content:space-around;width:100%">${griglia(40, { robot: st, pics: [[...m, 'fruits/apple']] })}<div style="width:330px">${lines(5, '', '', 330, 42)}</div></div>`, { h: 236 }); })] };
  },
};

/* ------------------------------------------------------------------ G1-905 */
const ZOO = { orso: ['zoo animals/bear', 'l’orso'], elefante: ['zoo animals/elephant', 'l’elefante'], coniglio: ['pets/rabbit', 'il coniglio'], panda: ['zoo animals/panda', 'il panda'], zebra: ['zoo animals/zebra', 'la zebra'], maiale: ['farm animals/pig', 'il maiale'], pecora: ['farm animals/sheep', 'la pecora'], gatto: ['pets/cat', 'il gatto'], cane: ['pets/dog', 'il cane'], leone: ['zoo animals/lion', 'il leone'], giraffa: ['zoo animals/giraffe', 'la giraffa'], scimmia: ['zoo animals/monkey', 'la scimmia'], mucca: ['farm animals/cow', 'la mucca'], volpe: ['forest creatures/fox', 'la volpe'], riccio: ['forest creatures/hedgehog', 'il riccio'] };
const FILA = [['orso', 'elefante', 'coniglio', 'panda', 'zebra', 'maiale', 'pecora', 'gatto', 'cane'], ['leone', 'mucca', 'volpe', 'gatto', 'elefante', 'riccio', 'scimmia', 'cane', 'panda'], ['giraffa', 'pecora', 'orso', 'coniglio', 'scimmia', 'zebra', 'mucca', 'riccio', 'maiale'], ['cane', 'panda', 'maiale', 'leone', 'gatto', 'giraffa', 'elefante', 'volpe', 'coniglio'], ['mucca', 'riccio', 'zebra', 'scimmia', 'orso', 'pecora', 'panda', 'leone', 'gatto']];
/** level 1: places asked: [three "che posto", three "quanti davanti", one "quanti dietro"] from 1 */
const FQ = [[[3, 6, 8], [3, 6, 9], 7], [[2, 5, 7], [4, 8, 6], 8], [[4, 7, 9], [2, 5, 8], 6], [[3, 5, 8], [7, 4, 9], 5], [[2, 6, 9], [5, 3, 7], 6]];
const fem = (k) => /^la /.test(ZOO[k][1]) || k === 'volpe';
/** level 2: [kind, number]; pos = place known, dav = how many before known, tra */
const LQ2 = [[['pos', 6], ['pos', 10], ['dav', 7], ['dav', 11]], [['dav', 4], ['pos', 8], ['pos', 13], ['dav', 9]], [['pos', 5], ['dav', 6], ['dav', 12], ['pos', 11]], [['dav', 8], ['pos', 7], ['dav', 13], ['pos', 12]], [['pos', 9], ['dav', 5], ['pos', 14], ['dav', 10]]];
const CHI = ['Sofia', 'Amir', 'Emma', 'Youssef', 'Giulia', 'Chen', 'Blessing', 'Mattia'], TRA = [[3, 7], [2, 6], [4, 9], [5, 8], [6, 10]];
const PCOL = { rosso: '#D9483B', blu: '#3F78C8', giallo: '#F2C230', verde: '#5FA35A', bianco: '#FFFFFF', viola: '#8E6CC5' };
const PERLE = [[['rosso', 'blu'], [12, 17, 20]], [['giallo', 'viola'], [11, 14, 19]], [['verde', 'bianco'], [13, 16, 18]], [['blu', 'giallo'], [11, 15, 20]], [['viola', 'verde'], [12, 15, 18]]], PERLE3 = [[['giallo', 'verde', 'verde'], [7, 9, 13]], [['rosso', 'rosso', 'blu'], [9, 11, 15]], [['blu', 'giallo', 'giallo'], [10, 12, 14]], [['verde', 'viola', 'viola'], [7, 12, 16]], [['bianco', 'rosso', 'rosso'], [8, 10, 15]]];
const perle = (u, n) => svg(n * 40 + 60, 46, `<path d="M4 23 H${n * 40 + 56}" stroke="#8A7B66" stroke-width="3"/>` + Array.from({ length: n }, (_, i) => `<circle cx="${26 + i * 40}" cy="23" r="17" fill="${PCOL[u[i % u.length]]}" stroke="${INK}" stroke-width="2.4"/>`).join('') + [0, 1, 2].map((i) => `<circle cx="${n * 40 + 24 + i * 11}" cy="23" r="3" fill="${INK}"/>`).join(''), { attr: ` data-im-beads="${Array.from({ length: n }, (_, i) => u[i % u.length]).join()}"` });
const F1 = { rosso: 'rossa', blu: 'blu', giallo: 'gialla', verde: 'verde', bianco: 'bianca', viola: 'viola' };
PAGES['G1-905'] = {
  mode: 'in-fila', title: 'In fila: quanti sono davanti a me?',
  how: {
    1: 'Gli animali aspettano di bere. Il primo è quello più vicino all’acqua. Il bambino conta con il dito e scrive il posto; poi conta quelli davanti. Mettiamoci anche noi in fila e proviamo.',
    2: 'Leggiamo che cosa dice ogni bambino. Chi vuole disegna la fila con dei puntini e controlla.',
    3: 'La collana continua sempre nello stesso modo. Il bambino trova il pezzo che ritorna, poi va avanti con il dito o disegna le perle che mancano.',
  },
  need: { 1: 'Una matita.', 2: 'Una matita e i gettoni.', 3: 'Matite colorate.' },
  know: { 1: '3º si legge terzo, 3ª si legge terza. Il numero del posto conta anche l’animale stesso; quelli davanti sono uno di meno.', 2: 'Chi è sesto ha davanti cinque bambini: il suo posto non conta tra quelli davanti.', 3: 'Se la collana ha due colori che si alternano, i posti pari hanno tutti lo stesso colore.' },
  talk: { 1: 'Che posto hai tu nella fila per uscire?', 2: 'Perché non sono sei i bambini davanti al sesto?', 3: 'Come hai trovato il colore senza disegnare tutte le perle?' },
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const L = FILA[v - 1], [A1, B1, z] = FQ[v - 1], o = (k) => (fem(k) ? 'ª' : 'º');
      return { html: [
        look(`${K.scena('g:p-balje', 74, 74)}${L.map((k) => pic(ZOO[k][0], 58)).join('')}`, 96, { gap: 5, fact: { t: 'queue', L } }),
        part('Che posto ha nella fila? Scrivi il numero.', () => cols(A1.map((p, i) => { const l = lab(i), k = L[p - 1]; say(`Che posto ha ${ZOO[k][1]}?`); note(`${ZOO[k][1]}: ${p}${o(k)}`); return card(`${l}${pic(ZOO[k][0], 76)}${box(String(p), { w: 60, h: 56, fact: { t: 'place1', k } })}<span style="font-weight:800;font-size:26px;line-height:30px">${o(k)}</span>`, { h: 104, st: 'justify-content:space-between' }); }), 3)),
        part('Quanti animali ha davanti? Scrivi il numero.', () => cols(B1.map((p, i) => { const l = lab(i), k = L[p - 1]; say(`Quanti animali ci sono davanti ${pre('a', ZOO[k][1])}?`); note(`davanti ${pre('a', ZOO[k][1])}: ${p - 1}`); return card(`${l}${pic(ZOO[k][0], 76)}${box(String(p - 1), { w: 60, h: 56, fact: { t: 'before', k } })}`, { h: 104, st: 'justify-content:space-between' }); }), 3)),
        part('Rispondi.', () => { const k = L[z - 1], u = [`Quanti animali ci sono dietro ${ZOO[k][1]}?`, 9 - z, { t: 'behind', k }], w = [`Chi è subito dietro ${ZOO[L[z - 4]][1]}?`, z - 4]; const l = lab(0); say(u[0]); note(String(u[1])); const a = card(l + `<div style="flex:1">${text(u[0], { w: 470 })}</div>` + box(String(u[1]), { w: 60, h: 54, fact: u[2] }), { h: 82, st: 'justify-content:space-between' }), l2 = lab(1), r = L[w[1] + 1]; say(w[0]); return [a, card(l2 + `<div style="flex:1">${text(w[0], { w: 300 })}</div>` + pics(seat(r, [L[w[1] - 1], L[w[1] + 2]], spots(1, 3)[0]).map((x) => ({ w: ZOO[x][1], right: x === r, html: pic(ZOO[x][0], 58) })), { w: 92, h: 68, fact: { t: 'next', k: L[w[1]] } }), { h: 84, st: 'justify-content:space-between' })]; }),
      ] };
    }
    if (lv === 2) {
      const [a, b] = TRA[v - 1], g = page().v, who = [0, 1, 2, 3].map((i) => CHI[(g + i * 2) % 8]), F = (n) => FEM.has(n);
      return { html: [
        part('Leggi e scrivi il numero.', () => LQ2[v - 1].map(([k, n], i) => { const l = lab(i), w = who[i], q = F(w) ? 'ª' : 'º'; const s = k === 'pos' ? [`${w} dice: «Sono ${n === 8 || n === 11 ? 'l’' : F(w) ? 'la ' : 'il '}${n}${q} della fila».`, 'Quanti bambini ha davanti?', n - 1] : [`${w} dice: «Davanti a me ci sono ${n} bambini».`, 'Che posto ha?', n + 1]; say(s[0] + ' ' + s[1]); note(k === 'pos' ? `${s[2]} bambini davanti` : `${s[2]}${q}`); return card(`${l}<div style="display:flex;flex-direction:column;gap:3px;flex:1">${text(s[0], { fs: 19 })}${text(s[1], { fs: 19 })}</div>${box(String(s[2]), { w: 66, h: 58, fact: { t: 'q2', k, n } })}${k === 'dav' ? `<span style="font-weight:800;font-size:26px;line-height:30px;width:18px">${q}</span>` : '<span style="width:18px"></span>'}`, { h: 98 }); })),
        part(`In una fila Tommaso è il ${a}º e Aurora è ${b === 8 ? 'l’' : 'la '}${b}ª. Quanti bambini ci sono tra loro?`, () => { say(`In una fila Tommaso è il ${a}º e Aurora è ${b === 8 ? 'l’' : 'la '}${b}ª. Quanti bambini ci sono tra loro?`); note(`${b - a - 1}`); return `<div style="display:flex;gap:14px;align-items:center">${draw(560, 134)}${box(String(b - a - 1), { w: 76, h: 70, fact: { t: 'tra', a, b } })}</div>`; }),
      ] };
    }
    const blocco = ([u, N], sh, t0) => part(t0, () => [card(mid(perle(u, sh), 'width:100%')), cols(N.map((n, i) => { const l = lab(i), r = u[(n - 1) % u.length], O = [...new Set(u)], P = page().v % 2 ? O : O.slice().reverse(); say(`Di che colore è ${n === 8 || n === 11 ? 'l’' : 'la '}${n}ª perla?`); note(`${n}ª: ${F1[r]}`); return card(`<div style="display:flex;flex-direction:column;gap:8px;align-items:center;width:100%"><div style="display:flex;gap:10px;width:100%">${l}<span style="font-weight:800;font-size:24px;line-height:28px">${n}ª</span></div>${choice(P.map((x) => CAP(F1[x])), CAP(F1[r]), { nokey: 1, gap: 8, nw: 1, fs: 16, fact: { t: 'bead', u, n } })}</div>`, { h: 100 }); }), 3)]);
    return { html: [
      blocco(PERLE[v - 1], 8, 'La collana continua così. Di che colore è la perla? Cerchia.'),
      blocco(PERLE3[v - 1], 8, 'E in questa collana? Cerchia il colore.'),
      part('Colora una collana tua con un pezzo che ritorna. Poi completa.', () => { note('la collana del bambino; la 12ª perla segue il suo ritmo'); return [`<div data-im-own="1">${card(mid(svg(620, 56, `<path d="M4 28 H616" stroke="#8A7B66" stroke-width="3"/>` + Array.from({ length: 12 }, (_, i) => `<circle cx="${32 + i * 50.5}" cy="28" r="21" fill="#FFFFFF" stroke="${INK}" stroke-width="2.4"/>`).join('')), 'width:100%'), { h: 96 })}</div>`, lines(1, 'La 12ª perla è', '', W, 42)]; }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-918 */
/** squares of 1 cm: figs = [points in squares, closed?, colour]; dots = start points */
const quad = (c, r, figs = [], dots = [], attr = '') => { const X = (n) => +(1 + n * CM).toFixed(2); return svg(+(c * CM + 2).toFixed(1), +(r * CM + 2).toFixed(1), `<path d="${Array.from({ length: c + 1 }, (_, i) => `M${X(i)} 1 V${X(r)}`).join(' ')} ${Array.from({ length: r + 1 }, (_, i) => `M1 ${X(i)} H${X(c)}`).join(' ')}" stroke="${GR}" stroke-width="1.3" fill="none"/>` + figs.map(([p, closed, f]) => `<path d="M${p.map(([a, b]) => `${X(a)} ${X(b)}`).join(' L')}${closed ? ' Z' : ''}" fill="${f || 'none'}" fill-opacity="0.35" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>`).join('') + dots.map(([a, b]) => `<circle cx="${X(a)}" cy="${X(b)}" r="5" fill="${CO}"/>`).join(''), { attr: attr + ' overflow="visible"' }); };
const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], tri = (x, y, b, h, s) => (s ? [[x, y + h], [x + b, y + h], [x + b, y]] : [[x, y], [x, y + h], [x + b, y + h]]);
const DIS1 = [[4, [6, 3], [4, 3]], [3, [5, 2], [3, 4]], [2, [6, 4], [4, 4]], [4, [5, 3], [5, 3]], [3, [7, 2], [2, 4]]];
const DIS2 = [[5, [7, 4], [6, 4]], [4, [6, 3], [5, 5]], [3, [8, 4], [4, 5]], [5, [6, 2], [6, 3]], [4, [7, 3], [3, 5]]];
/** [side of the house, height of the roof, door [x, w, h], window [x, y (from the top of the wall)], the given rectangle [w, h], times] */
const CASA = [[4, 2, [0, 1, 2], [2, 1], [4, 4]], [4, 3, [2, 1, 2], [0, 1], [3, 4]], [6, 3, [1, 2, 3], [4, 1], [4, 3]], [4, 1, [3, 1, 3], [1, 1], [3, 3]], [6, 2, [4, 1, 2], [1, 2], [4, 2]]];
PAGES['G1-918'] = {
  mode: 'figure-quadretti', title: 'Disegno figure con il righello sui quadretti',
  how: {
    1: 'Il bambino conta i quadretti di ogni lato, comincia dal punto arancione e disegna la stessa figura con il righello. Ogni angolo sta dove due righe si incrociano.',
    2: 'Due lati ci sono già. Il bambino conta i quadretti e completa la figura con il righello. Poi scrive quanti quadretti sono lunghi i lati.',
    3: 'Il bambino copia la casetta accanto al modello: prima le pareti, poi il tetto, alla fine la porta e la finestra. Sotto disegna il rettangolo nuovo.',
  },
  need: { 1: 'Una matita e un righello.', 2: 'Una matita e un righello.', 3: 'Matita, righello e colori.' },
  know: 'I quadretti misurano 1 cm: stampiamo la pagina al 100 %. Il punto arancione è l’angolo in alto a sinistra della figura.',
  talk: { 1: 'Come tieni fermo il righello mentre tracci la linea?', 2: 'Da che cosa riconosci un quadrato?', 3: 'Quale parte della casetta hai disegnato per prima? Perché?' },
  fn(lv) {
    const v = V(), F = ['#BFD8F2', '#F6D9A8', '#CDE5C3'];
    if (lv === 1) {
      const [q, [a, b], [c, d]] = DIS1[v - 1], R = [[rect(1, 0, q, q), q, [10, 0]], [rect(1, 0, a, b), b, [10, 0]], [tri(1, 0, c, d), d, [10, 0]]], nm = ['un quadrato con il lato di ' + q, `un rettangolo di ${a} per ${b}`, `un triangolo con due lati di ${c} e ${d}`], ex = 14 - (q + b + d);
      const pad = [2, 2, 2]; void ex;
      return { html: [part('Copia ogni figura accanto. Comincia dal punto arancione.', () => R.map(([p, h, dot], i) => { const l = lab(i), H = h + pad[i] + (i === 0 && ex > 4 ? 1 : 0); note(`${nm[i]} quadretti`); return `<div style="display:flex;gap:4px;align-items:flex-start">${l}<div data-im-draw="1"${fact({ t: 'copy', p })} style="line-height:0">${quad(17, H, [[p.map(([x, y]) => [x, y + 0.0]).map(([x, y]) => [x, y + (H > h + 1 ? 1 : 0)]), 1, F[i]]], [[dot[0], H > h + 1 ? 1 : 0]])}</div></div>`; }), { gap: 12 })] };
    }
    if (lv === 2) {
      const [q, [a, b], [c, d]] = DIS2[v - 1], H = Math.max(q, d) + 2;
      const Q = [[q, q], [a, b], [c, d]], M = ['quadrato', 'rettangolo', 'triangolo'];
      const g1 = quad(17, H, [[[[1, 1 + q], [1, 1], [1 + q, 1]], 0], [[[9, 1], [9, 1 + d], [9 + c, 1 + d]], 0]]), g2 = quad(17, b + 2, [[[[4, 1], [4, 1 + b], [4 + a, 1 + b]], 0]]);
      return { html: [
        part('Completa il quadrato e il triangolo.', () => { note(`il quadrato ha i lati di ${q} quadretti; nel triangolo si uniscono le due punte`); return `<div data-im-draw="1"${fact({ t: 'finish', q, c, d })} style="line-height:0">${g1}</div>`; }),
        part('Completa il rettangolo.', () => { note(`il rettangolo è di ${a} per ${b} quadretti`); return `<div data-im-draw="1"${fact({ t: 'finishR', a, b })} style="line-height:0">${g2}</div>`; }),
        part('Quanti quadretti sono lunghi i lati? Conta e scrivi.', () => cols([[`Quadrato: ogni lato`, [q]], ['Rettangolo: lato lungo e lato corto', [a, b]]].map(([s, L], i) => { const l = lab(i); note(L.join(' e ')); return card(l + `<div style="flex:1">${text(s, { w: L.length > 1 ? 156 : 160, fs: 17 })}</div>` + L.map((x) => box(String(x), { w: 48, h: 46, fact: { t: 'side', x } })).join(''), { h: 66, st: 'justify-content:space-between' }); }), 2)),
      ] };
    }
    const [s, h, [dx, dw, dh], [wx, wy], [a, b]] = CASA[v - 1], H = s + h + 1, casa = [[rect(1, h, s, s), 1, F[1]], [[[1, h], [1 + s / 2, 0], [1 + s, h]], 1, '#E7A99B'], [rect(1 + dx, h + s - dh, dw, dh), 1, '#B98A5E'], [rect(1 + wx, h + wy, 1, 1), 1, F[0]]];
    if (wx + 1 > dx && wx < dx + dw && wy + 1 > s - dh) throw new Error('G1-918 casa ' + v); const y0 = H + b + 2 > 14 ? 0 : 1, R2 = b + y0 + Math.max(H + b + y0 < 14 ? 1 : 0, 14 - H - b - y0);
    return { html: [
      part('Copia la casetta. Comincia dal punto arancione.', () => { note(`pareti ${s} per ${s} quadretti; tetto largo ${s} e alto ${h}; porta ${dw} per ${dh}; finestra 1 per 1`); return `<div data-im-draw="1"${fact({ t: 'casa', s, h, d: [dx, dw, dh], w: [wx, wy] })} style="line-height:0">${quad(17, H, casa, [[10, h]])}</div>`; }),
      part('Disegna un rettangolo della stessa altezza, ma lungo il doppio.', () => { note(`lungo ${2 * a} e alto ${b} quadretti`); return `<div data-im-draw="1"${fact({ t: 'doppio', a, b })} style="line-height:0">${quad(17, R2, [[rect(1, y0, a, b), 1, F[2]]], [[1 + a + 3, y0]])}</div>`; }),
      part('Quanti quadretti è lungo il tuo rettangolo?', () => { note(String(2 * a)); return row([box(String(2 * a), { w: 60, h: 46, fact: { t: 'twice', a } }), text('quadretti')], 10); }),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-914 */
const SOL = { wuerfel: ['cubo', 'il cubo'], quader: ['parallelepipedo', 'il parallelepipedo'], kugel: ['sfera', 'la sfera'], zylinder: ['cilindro', 'il cilindro'], kegel: ['cono', 'il cono'] }, S5 = Object.keys(SOL);
const pacco = (px) => svg(130, 80, `<path d="M6 28 L30 8 H124 L100 28 Z" fill="#F2C9A0" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M100 28 L124 8 V54 L100 74 Z" fill="#B97F48" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><rect x="6" y="28" width="94" height="46" fill="#DDA568" stroke="${INK}" stroke-width="2.6"/><path d="M46 28 V74 M60 28 V74" stroke="#C8553D" stroke-width="3"/>`, { px });
const REALI = { dado: ['wuerfel', (px) => pic('toys/dice', px)], palla: ['kugel', (px) => pic('toys/ball', px)], pacco: ['quader', (px) => pacco(px)], barattolo: ['zylinder', (px) => pic('At the Supermarket/can', px)], arancia: ['kugel', (px) => pic('fruits/orange', px)], tamburo: ['zylinder', (px) => pic('music/drum', px)], mattone: ['quader', (px) => G.brick(px)], 'cappellino da festa': ['kegel', (px) => pic('accessories/party_hat', px)] };
const ORD1 = [['wuerfel', 'zylinder', 'kugel', 'quader', 'kegel'], ['kegel', 'quader', 'wuerfel', 'kugel', 'zylinder'], ['kugel', 'kegel', 'zylinder', 'wuerfel', 'quader'], ['quader', 'kugel', 'kegel', 'zylinder', 'wuerfel'], ['zylinder', 'wuerfel', 'quader', 'kegel', 'kugel']], BAD1 = { wuerfel: ['sfera', 'cono'], quader: ['cilindro', 'sfera'], kugel: ['cubo', 'cono'], zylinder: ['cono', 'cubo'], kegel: ['cilindro', 'sfera'] };
const COPPIE = [['dado', 'palla', 'pacco', 'barattolo'], ['cappellino da festa', 'pacco', 'arancia', 'dado'], ['tamburo', 'dado', 'palla', 'mattone'], ['mattone', 'arancia', 'barattolo', 'cappellino da festa'], ['palla', 'cappellino da festa', 'dado', 'tamburo']];
const INDO = [['Ho 6 facce, tutte quadrate.', 'wuerfel'], ['Ho due basi rotonde.', 'zylinder'], ['Ho una punta e una base rotonda.', 'kegel'], ['Rotolo in tutte le direzioni. Non ho facce piatte.', 'kugel'], ['La scatola dei cereali mi somiglia.', 'quader'], ['Ho 6 facce, ma non sono tutte quadrate.', 'quader'], ['Mi somiglia il dado.', 'wuerfel'], ['Mi somiglia il cappellino da festa.', 'kegel'], ['Mi somiglia il barattolo.', 'zylinder'], ['Mi somiglia la palla.', 'kugel']];
const IND = [[0, 1, 2, 3, 4], [5, 7, 3, 0, 1], [2, 9, 6, 5, 8], [8, 4, 0, 7, 3], [1, 6, 9, 2, 5]];
const ROTOLA = { kugel: 1, zylinder: 1, kegel: 1, wuerfel: 0, quader: 0 }, R3 = [['barattolo', 'pacco', 'arancia', 'dado'], ['mattone', 'palla', 'tamburo', 'dado'], ['pacco', 'arancia', 'dado', 'barattolo'], ['tamburo', 'mattone', 'dado', 'palla'], ['dado', 'barattolo', 'pacco', 'arancia']];
PAGES['G1-914'] = {
  mode: 'figure-solide', title: 'Cubo, parallelepipedo, sfera, cilindro, cono',
  how: {
    1: 'Mettiamo sul tavolo cinque cose vere, una per ogni solido, e diciamo i nomi insieme. Il bambino guarda il disegno e cerchia il nome giusto.',
    2: 'Leggiamo i nomi. Il bambino trova il solido a cui somiglia la cosa, poi conta le facce di un cubo vero e prova che cosa rotola.',
    3: 'Leggiamo un indovinello alla volta. Il bambino cerchia il solido e controlla con una cosa vera in mano.',
  },
  need: 'Un dado, una palla, un pacco, un barattolo e un cappellino da festa.',
  know: { 1: 'Il parallelepipedo ha la forma di una scatola. Il cubo ha sei facce quadrate tutte uguali: è un parallelepipedo speciale.', 2: 'Una faccia è una parte piatta del solido. Il cilindro e il cono rotolano se sono sdraiati.', 3: 'Il cilindro ha due basi rotonde, il cono ne ha una e finisce con una punta.' },
  talk: { 1: 'Dove vedi un cilindro in classe?', 2: 'Perché non si può costruire una torre sopra una palla?', 3: 'In che cosa sono diversi un cubo e un parallelepipedo?' },
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const at = spots(5, 2), at2 = spots(2, 3);
      return { html: [
        part('Come si chiama? Cerchia il nome.', () => ORD1[v - 1].map((k, i) => { const l = lab(i), r = CAP(SOL[k][0]), b = CAP(BAD1[k][(v + i) % 2]); return card(`${l}${mid(G.solid(k, 74), 'width:170px')}<div style="flex:1;display:flex;justify-content:center">${choice(seat(r, [b], at[i]), r, { gap: 18, nw: 1, fs: 18, minW: 130, fact: { t: 'solid', k } })}</div>`, { h: 92 }); })),
        part('Trova il solido e cerchialo.', () => cols([0, 1].map((i) => { const k = ORD1[v - 1][(i * 2 + 1) % 5], l = lab(i); say(`Cerchia ${SOL[k][1]}.`); return card(l + `<div style="display:flex;flex-direction:column;gap:6px;flex:1">${text(CAP(SOL[k][0]), { fs: 17 })}${pics(seat(k, mix(S5.filter((x) => x !== k && !(k === 'quader' && x === 'wuerfel') && !(k === 'wuerfel' && x === 'quader'))).slice(0, 2), at2[i]).map((x) => ({ w: SOL[x][1], right: x === k, html: G.solid(x, 48) })), { h: 66, gap: 7, fact: { t: 'find', k } })}</div>`, { h: 118 }); }), 2)),
      ] };
    }
    if (lv === 2) {
      const at = spots(4, 3), cu = v % 2;
      return { html: [
        part('A quale solido somiglia? Cerchialo.', () => cols(COPPIE[v - 1].map((c, i) => { const [k, f] = REALI[c], l = lab(i); say(`A quale solido somiglia ${{ dado: 'il dado', palla: 'la palla', pacco: 'il pacco', barattolo: 'il barattolo', arancia: 'l’arancia', tamburo: 'il tamburo', mattone: 'il mattone', 'cappellino da festa': 'il cappellino da festa' }[c]}?`); return card(`<div style="display:flex;flex-direction:column;gap:8px;width:100%"><div style="display:flex">${l}${mid(f(92), 'flex:1;height:96px')}</div>${pics(seat(k, mix(S5.filter((x) => x !== k && !(k === 'wuerfel' && x === 'quader') && !(k === 'quader' && x === 'wuerfel'))).slice(0, 2), at[i]).map((x) => ({ w: SOL[x][1], right: x === k, html: G.solid(x, 54) })), { h: 74, gap: 7, key: `${c}: ${SOL[k][1]}`, fact: { t: 'like', c } })}</div>`, { h: 200 }); }), 2)),
        part('Prendi un cubo vero e conta le facce. Che forma hanno? Cerchia.', () => { note('6 facce'); return card(mid(G.solid('wuerfel', 76), 'width:120px') + text('Facce:') + box('6', { w: 58, h: 52, fact: { t: 'faces', k: 'wuerfel' } }) + choice(cu ? ['QUADRATE', 'ROTONDE'] : ['TRIANGOLARI', 'QUADRATE'], 'QUADRATE', { gap: 9, nw: 1, fs: 16 }), { h: 96, st: 'justify-content:space-between' }); }),
        part('Quali solidi rotolano? Cerchiali tutti.', () => pics(mix(S5).map((k) => ({ w: SOL[k][1], right: !!ROTOLA[k], html: G.solid(k, 66) })), { h: 88, fact: { t: 'roll' } })),
      ] };
    }
    const at = spots(5, 3);
    return { html: [
      part('Chi sono? Leggi l’indovinello e cerchia il solido.', () => IND[v - 1].map((q, i) => { const [s, k] = INDO[q], l = lab(i); say(s + ' Chi sono?'); return card(l + text(s, { w: 326, fs: 19 }) + pics(seat(k, mix(S5.filter((x) => x !== k && !(q === 4 && x === 'wuerfel') && !(q === 6 && x === 'quader'))).slice(0, 2), at[i]).map((x) => ({ w: SOL[x][1], right: x === k, html: G.solid(x, 56) })), { w: 82, h: 72, gap: 8, fact: { t: 'riddle', q: s } }), { h: 88, st: 'justify-content:space-between' }); }), { gap: 7 }),
      part('Rotola? Cerchia SÌ o NO.', () => cols(R3[v - 1].map((c, i) => { const [k, f] = REALI[c], l = lab(i); note(`${c}: ${ROTOLA[k] ? 'sì' : 'no'}`); return card(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%"><div style="display:flex;width:100%">${l}${mid(f(66), 'flex:1;height:68px')}</div>${choice(['SÌ', 'NO'], ROTOLA[k] ? 'SÌ' : 'NO', { nokey: 1, gap: 8, nw: 1, fs: 17, fact: { t: 'rollsYes', c } })}</div>`, { h: 134 }); }), 4)),
    ] };
  },
};

/* ------------------------------------------------------------------ G1-916 */
const bld = (H, s) => D.building(H, s).svg, sumH = (H) => H.flat().reduce((a, b) => a + b, 0), eqH = (a, b) => JSON.stringify(a) === JSON.stringify(b);
/** every column behind stands higher than the one in front of it: the top cube of each column shows; the hidden cubes stand under a cube that shows */
const clear = (H) => H.every((r, i) => !i || r.every((x, c) => !x || H[i - 1][c] >= x + 1));
const mkB = (c, r, n, mx) => until(() => { const H = Array.from({ length: r }, () => Array.from({ length: c }, () => ri(0, mx))); if (sumH(H) !== n || !clear(H) || H.flat().filter(Boolean).length < 2) return null; if (H[0].some((x) => !x)) return null; return H; }, 'edificio' + n);
const spec = (H) => H.map((r) => r.slice().reverse()), oneMore = (H) => { const L = []; H.forEach((r, i) => r.forEach((x, j) => { const Q = H.map((z) => z.slice()); Q[i][j]++; if (Q[i][j] <= 4 && clear(Q)) L.push(Q); })); return L; };
/** a tower of solids: names from below */
const PZ = { cubo: 56, parallelepipedo: 42, cilindro: 58, cono: 62, sfera: 54 }, ARTT = { cubo: 'il cubo', parallelepipedo: 'il parallelepipedo', cilindro: 'il cilindro', cono: 'il cono', sfera: 'la sfera' };
const torre = (L, px) => { const X = 80, d = 9, H = L.reduce((a, k) => a + PZ[k], 0) + 26; let y = H - 6, b = ''; const S = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`; for (const k of L) { const h = PZ[k]; if (k === 'cubo' || k === 'parallelepipedo') { const w = k === 'cubo' ? 28 : 50, c = k === 'cubo' ? ['#F2C94C', '#F9E3A0', '#D9AE30'] : ['#8FB7DE', '#BFD8F2', '#6E9BC7'], e = 14; b += `<path d="M${X - w} ${y - h} l${e} -${d} h${2 * w} l-${e} ${d} Z" fill="${c[1]}" ${S}/><path d="M${X + w} ${y - h} l${e} -${d} v${h} l-${e} ${d} Z" fill="${c[2]}" ${S}/><rect x="${X - w}" y="${y - h}" width="${2 * w}" height="${h}" fill="${c[0]}" ${S}/>`; } else if (k === 'cilindro') b += `<path d="M${X - 26 + 5} ${y - h} V${y - 5} A26 8 0 0 0 ${X + 26 + 5} ${y - 5} V${y - h} Z" fill="#8CC48C" ${S}/><ellipse cx="${X + 5}" cy="${y - h}" rx="26" ry="8" fill="#BFE0BC" ${S}/>`; else if (k === 'cono') b += `<path d="M${X + 5} ${y - h} L${X - 21} ${y - 5} A26 8 0 0 0 ${X + 31} ${y - 5} Z" fill="#EE9C8C" ${S}/>`; else b += `<circle cx="${X + 5}" cy="${y - 27 - 3}" r="26" fill="#C9A9DE" ${S}/><path d="M${X - 6} ${y - 44} q8 -7 17 -4" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/>`; y -= h; } return svg(160, H, b, { px, attr: ` data-im-tower="${L.join()}"` }); };
const TORRI = [[['parallelepipedo', 'cubo', 'cono'], ['cubo', 'cubo', 'sfera'], ['cilindro', 'cubo', 'cono']], [['cubo', 'cilindro', 'sfera'], ['parallelepipedo', 'cilindro', 'cono'], ['cubo', 'parallelepipedo', 'cubo']], [['cilindro', 'parallelepipedo', 'sfera'], ['cubo', 'cubo', 'cono'], ['parallelepipedo', 'cubo', 'cilindro']], [['cubo', 'parallelepipedo', 'cono'], ['cilindro', 'cilindro', 'sfera'], ['parallelepipedo', 'cubo', 'cubo']], [['parallelepipedo', 'parallelepipedo', 'cono'], ['cubo', 'cilindro', 'cubo'], ['cilindro', 'cubo', 'sfera']]];
PAGES['G1-916'] = {
  mode: 'cubetti-modello', title: 'Costruisco con i cubetti guardando il modello',
  how: {
    1: 'Il bambino costruisce il modello con i cubetti e lo confronta con le tre figure. Una sola è uguale: stessa altezza, stesso verso, stesso numero di cubetti.',
    2: 'Il bambino conta i cubetti nella figura, poi costruisce e controlla. Anche i cubetti coperti si contano: sotto ogni cubetto in alto ce ne sono altri.',
    3: 'Il bambino guarda la torre e dice i nomi dal basso verso l’alto. Scrive il numero di ogni pezzo, poi costruisce una torre sua e la disegna.',
  },
  need: { 1: 'Dieci cubetti tutti uguali.', 2: 'Dodici cubetti tutti uguali.', 3: 'Blocchi di legno: cubi, parallelepipedi, cilindri, coni e una palla.' },
  know: { 1: 'Qui cerchiamo la costruzione girata nello stesso verso del modello. Se è girata in un altro modo o rovesciata, non è quella giusta, anche se il numero dei cubetti è lo stesso.', 2: 'Le costruzioni non hanno buchi: un cubetto in alto poggia sempre su altri cubetti.', 3: 'Sopra una punta o sopra una sfera non si può appoggiare niente.' },
  talk: { 1: 'Che cosa cambia nelle altre due figure?', 2: 'Come conti, per non dimenticare i cubetti coperti?', 3: 'Perché il cono sta in cima?' },
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const N = th([[4, 5, 6], [5, 4, 7], [6, 5, 4], [4, 6, 5], [5, 7, 6]]), at = spots(3, 3);
      return { html: [part('Costruisci il modello. Quale figura è uguale? Cerchiala.', () => N.map((n, i) => {
        const l = lab(i), H = until(() => { const h = mkB(3, i === 1 ? 1 : 2, n, 3); return !eqH(spec(h), h) && oneMore(h).length ? h : null; }, 'uguale' + i), O = seat(H, mix([spec(H), pick(oneMore(H))]), at[i]);
        return card(`${l}<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:170px">${text(CAP('modello'), { fs: 15 })}${mid(bld(H, 30), 'height:142px')}</div><span style="width:3px;height:150px;background:${T.creamDeep}"></span>${pics(O.map((x) => ({ w: x.map((r) => r.join('')).join('/'), right: x === H, html: bld(x, 26) })), { h: 166, gap: 9, st: 'flex:1', key: pos3[at[i]], fact: { t: 'same', H } })}`, { h: 210 });
      }))] };
    }
    if (lv === 2) {
      const N = th([[4, 6, 5, 8, 7, 10], [5, 7, 4, 6, 10, 9], [6, 4, 8, 5, 9, 7], [7, 5, 6, 9, 4, 8], [4, 8, 7, 6, 9, 10]]), Dd = th([[5, 8], [6, 10], [4, 7], [7, 9], [5, 9]]);
      return { html: [
        part('Quanti cubetti ci sono? Conta anche quelli coperti. Scrivi il numero.', () => cols(N.map((n, i) => { const l = lab(i), H = mkB(3, 2, n, n > 8 ? 4 : 3); note(`${n} cubetti`); return card(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;width:100%"><div style="display:flex;width:100%">${l}${mid(bld(H, n > 8 ? 24 : 28), 'flex:1;height:132px')}</div>${box(String(n), { w: 60, h: 52, fact: { t: 'cubes', H } })}</div>`, { h: 214 }); }), 3)),
        part('Quanti cubetti in più ha la costruzione grande?', () => { const [a, b] = Dd, H1 = mkB(3, 2, a, 3), H2 = mkB(3, 2, b, 4); note(`${b - a} cubetti in più (${b} e ${a})`); return card(`${mid(bld(H1, 22), 'flex:1')}${mid(bld(H2, 22), 'flex:1')}${box(String(b - a), { w: 66, h: 60, fact: { t: 'more', a: H1, b: H2 } })}`, { h: 140 }); }),
      ] };
    }
    const E = ['cubo', 'parallelepipedo', 'cilindro', 'cono', 'sfera'], n = (k) => E.indexOf(k) + 1;
    return { html: [
      card(E.map((k, i) => { page().printed.push(`${i + 1} ${k}`); return colm([mid(torre([k], 70), 'height:62px'), `<span style="display:flex;gap:6px;align-items:center;font-weight:800;font-size:14px;line-height:19px"><span style="box-sizing:border-box;width:25px;height:25px;border:2px solid ${INK};border-radius:6px;text-align:center;line-height:21px;font-size:16px">${i + 1}</span>${CAP(k)}</span>`], 3); }).join(''), { h: 104, st: 'justify-content:space-between' }),
      part('Guarda le torri. Scrivi i numeri dei pezzi, dal basso verso l’alto.', () => cols(TORRI[v - 1].map((L, i) => { const l = lab(i); note(`dal basso: ${L.map((k) => `${n(k)} ${k}`).join(', ')}`); return card(`<div style="display:flex;align-items:center;width:100%;gap:0">${`<div style="align-self:flex-start;margin-right:-22px">${l}</div>`}${mid(torre(L, 112), 'flex:1;min-width:0;height:178px')}<div${fact({ t: 'tower', L })} style="display:flex;flex-direction:column-reverse;gap:7px">${L.map((k) => box(String(n(k)), { w: 44, h: 50 })).join('')}</div></div>`, { h: 208 }); }), 3)),
      part('Costruisci una torre con quattro pezzi. Disegnala e scrivi i numeri.', () => { note('la torre del bambino; la punta e la sfera stanno in cima'); return `<div data-im-own="1" style="display:flex;gap:14px;align-items:center">${draw(560, 232)}<div style="display:flex;flex-direction:column;gap:9px;flex:1;align-items:center">${[0, 1, 2, 3].map(() => box(null, { w: 52, h: 50 })).join('')}</div></div>`; }),
    ] };
  },
};
const STR = {
  'G1-989': ['6-8', ['Dove si trova la cosa? Cerchia le parole giuste.', 'Guarda lo scaffale. Cerchia le parole giuste.', 'Leggi gli indizi e metti ogni cosa al suo posto. Poi disegna.'], 'Dire dove si trova una cosa: sopra, sotto, davanti, dietro, a destra, a sinistra.', ['Davanti, dietro,', 'a destra, a sinistra']],
  'G1-919': ['6-8', ['Guarda la pianta dell’aula. Cerchia il nome giusto.', 'Trova il posto dei bambini che mancano. Poi conta.', 'Vero o falso? Controlla sulla pianta. Poi disegna la strada.'], 'Leggere la pianta di un’aula e trovare un posto.'],
  'G1-920': ['6-8', ['Segui il programma. Dove arriva il robot? Cerchia.', 'Cerchia il programma che segue la strada rossa.', 'Scrivi il programma del robot. Poi inventane uno tu.'], 'Leggere e scrivere un programma con avanti, gira a destra e gira a sinistra.', ['Il robot: avanti,', 'gira a destra, gira a sinistra']],
  'G1-905': ['6-8', ['Guarda la fila. Scrivi il posto e quanti sono davanti.', 'Leggi e scrivi il numero. Puoi disegnare la fila.', 'Trova il colore della perla. Poi colora una collana tua.'], 'Usare i numeri ordinali e capire quanti sono davanti e dietro.'],
  'G1-918': ['6-8', ['Copia le figure con il righello. Conta i quadretti.', 'Completa le figure con il righello. Poi conta i quadretti.', 'Copia la casetta. Poi disegna un rettangolo lungo il doppio.'], 'Disegnare figure con il righello sulla carta a quadretti da 1 cm.', ['Disegno figure', 'con il righello sui quadretti']],
  'G1-914': ['6-8', ['Cerchia il nome del solido. Poi trova il solido.', 'Trova il solido, conta le facce e prova che cosa rotola.', 'Risolvi gli indovinelli. Poi cerchia SÌ o NO.'], 'Riconoscere e nominare cubo, parallelepipedo, sfera, cilindro e cono.'],
  'G1-916': ['6-8', ['Costruisci il modello. Cerchia la figura uguale.', 'Conta i cubetti, anche quelli coperti. Scrivi il numero.', 'Scrivi i pezzi delle torri. Poi costruisci e disegna la tua.'], 'Costruire con i cubetti seguendo un modello e contare i pezzi.'],
};
module.exports = { PAGES, STR, COSA, INDIZI, vero, SCAFF, NOMI, REALI, SOL, INDO, clear, sumH, torre, quad, corri, PCOL };

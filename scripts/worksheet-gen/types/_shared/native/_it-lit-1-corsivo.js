/**
 * _it-lit-1-corsivo.js: handwriting of Italian classe prima (Batch it-lit-1, 2026-12-30): K-115 one word in three dresses, G1-731 the riga di
 * prima and where a letter starts, K-116 the corsivo letters by gesture (four units), K-117 the letters that join at the top, G1-054 copying
 * without mistakes. Corsivo = the joined Italian school hand (face it-trad) on the righe di prima.
 */
'use strict';
const P = require('./_it-lit-1-parti.js');
const { X, W, T, sec, C } = P;
const CORAL = '#F2784B', U = P.UNIT, w = (s) => s.split(' ');
const M = P.SR.metricsFor(U);
/** where the pen starts, in em from the letter's own zero and from the base line, and which way it goes (degrees, 0 = right, 90 = down) */
const START = { a: [0.40, 0.50, 200], c: [0.47, 0.42, 225], d: [0.38, 0.47, 200], g: [0.38, 0.48, 200], q: [0.38, 0.48, 200], o: [0.30, 0.53, 180], i: [0.14, 0.50, 90], u: [0.14, 0.50, 90], t: [0.155, 0.71, 90], s: [-0.06, 0.02, 315], r: [-0.06, 0.02, 315], e: [-0.055, 0.02, 330], l: [-0.06, 0.02, 315], b: [-0.06, 0.02, 315], h: [-0.06, 0.02, 315], f: [-0.06, 0.02, 315], m: [-0.01, 0.36, 290], n: [-0.01, 0.36, 290], v: [-0.01, 0.36, 290], p: [0.14, 0.48, 90], z: [0.09, 0.46, 0] };
const arrow = (x, y, deg, len = 17) => { const a = deg * Math.PI / 180, ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len, h = (d) => `${(ex + Math.cos(a + d) * 6).toFixed(1)} ${(ey + Math.sin(a + d) * 6).toFixed(1)}`; return `<path d="M${x.toFixed(1)} ${y.toFixed(1)} L${ex.toFixed(1)} ${ey.toFixed(1)} M${h(2.5)} L${ex.toFixed(1)} ${ey.toFixed(1)} L${h(-2.5)}" fill="none" stroke="${CORAL}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`; };
/** a big corsivo letter between its lines, with the starting point and the first move */
function grande(ch, bw = 104, bh = 116) {
  const fs = 62, yB = 74, left = bw / 2 - (P.wordW(ch, M.xHeight * fs, true)) / 2, s = START[ch], sx = left + s[0] * fs, sy = yB - s[1] * fs, xh = M.xHeight * fs;
  const off = s[2] === 90 ? [-9, 0] : s[2] > 270 ? [-7, -7] : s[2] === 0 ? [0, -9] : [3, -8];
  return `<div data-dk-box data-lc-open="1" data-dump="lettera corsiva ${ch}" style="position:relative;width:${bw}px;height:${bh}px;background:#FFFFFF;box-shadow:inset 0 0 0 2px ${T.grid};border-radius:12px;overflow:hidden"><svg xmlns="http://www.w3.org/2000/svg" width="${bw}" height="${bh}" style="position:absolute;left:0;top:0"><path d="M6 ${yB} H${bw - 10} M6 ${yB - xh} H${bw - 10}" stroke="${T.grid}" stroke-width="1.2"/></svg>${P.CW.cwText({ unit: U, text: ch, fs, yB, left, role: 'model' })}<svg xmlns="http://www.w3.org/2000/svg" width="${bw}" height="${bh}" style="position:absolute;left:0;top:0"><circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="4.6" fill="${CORAL}"/>${arrow(sx + off[0], sy + off[1], s[2])}</svg></div>`;
}
const curT = (s, fs = 26) => `<span data-it-cur="1" style="display:block;font-family:'LCS Cursive ${U}';font-weight:400;font-size:${fs}px;line-height:${Math.round(fs * 1.35)}px;white-space:nowrap;word-spacing:.22em;color:${T.ink}">${P.esc(s)}</span>`;
const curO = (s, fs) => ({ html: curT(s, fs), text: `corsivo ${s}` });
const curW = (s, fs = 28, o = {}) => { X.page().printed.push(s); return `<span data-dk-box data-it-cur="1"${o.read === false ? '' : ' data-no-read="1"'} style="display:block;font-family:'LCS Cursive ${U}';font-weight:400;font-size:${fs}px;line-height:${Math.round(fs * 1.4)}px;white-space:nowrap;word-spacing:.22em;color:${T.ink}">${P.esc(s)}</span>`; };
const cpick = (rng, right, wrongs, pos, o = {}) => { const q = X.place(rng, right, wrongs, pos); return X.pick(q.opts.map((s) => curO(s, o.fs || 25)), q.right, { h: o.h || 44, minW: o.minW || 88, pad: 12, gap: 8, calc: o.calc, keyText: right }); };
const face = (h) => P.curFace() + h;

/* ------------------------------------------------------------------ K-116, K-117 */
const G = {
  'i-u-t-r-s': { short: 'i, u, t, r, s', L: w('i u t r s'), gesto: '', regola: ['i, u, t', 'scendo e risalgo.', 'r, s', 'salgo e scendo.'], nota: 'Con i, u e t la mano scende dal punto e risale; con r e s sale dalla riga e poi scende.', look: { i: 'e l t u r', u: 'a i n v o', t: 'l i f b d', r: 's i n v e', s: 'r a e z i' }, pairs: w('ti tu si su ri ru is us'), words: w('tu ti si su usi tiri siti risi'), pic: w('riso rosa uva tenda topo sole fiore riga'.replace('riso ', '').replace(' riga', ' serpente')), diff: { risi: ['riso', 'visi'], usi: ['uso', 'usai'], tiri: ['tiro', 'tira'], siti: ['sito', 'seti'], su: ['si', 'sa'], ti: ['tu', 'te'] } },
  'c-a-o-d-g-q': { short: 'c, a, o, d, g, q', L: w('c a o d g q'), gesto: 'Faccio la curva e torno indietro.', look: { c: 'e o a i s', a: 'o d c e q', o: 'a c e d q', d: 'a b l q o', g: 'q a d o p', q: 'g a p d o' }, pairs: w('ca co da do ga go gu ac'), words: w('oca dado coda cosa gita dito riga gatto'), pic: w('oca dado casa cane gatto dito gufo aquilone'.replace(' gatto', ' lago').replace(' aquilone', ' quaderno')), diff: { oca: ['ora', 'oche'], dado: ['dato', 'dada'], coda: ['cosa', 'cade'], cosa: ['casa', 'coda'], gita: ['gira', 'dita'], dito: ['dita', 'dico'], riga: ['riva', 'rigo'] } },
  'e-l-b-h-f': { short: 'e, l, b, h, f', L: w('e l b h f'), gesto: 'Faccio l’occhiello.', look: { e: 'l c i a o', l: 'e b t i h', b: 'l h f d o', h: 'b l t n f', f: 'l b h t s' }, pairs: w('el le be fe che ghe li fo'), words: w('le bel fili felice oche sole libero bue'), pic: w('sole foca bue farfalla elefante lago balena luna'.replace('farfalla ', 'fiore ').replace('bue ', '').replace(' lago', ' fuoco')), diff: { sole: ['sale', 'solo'], fili: ['file', 'filo'], oche: ['oca', 'ore'], felice: ['felici', 'fece'], bue: ['due', 'blu'] } },
  'm-n-v-z-p': { short: 'm, n, v, z, p', L: w('m n v z p'), gesto: 'Faccio i ponti; la z va a zig zag.', look: { m: 'n u v a r', n: 'm u v r a', v: 'u o r n b', z: 's r e c a', p: 'n q d g a' }, pairs: w('mi no va zi pa me pu un'), words: w('mano viso pane zii nave zaino uomini pino'), pic: w('mano pane nave zaino panda vaso limone pino'.replace(' pino', ' mela')), diff: { mano: ['nano', 'mani'], viso: ['riso', 'visi'], pane: ['pena', 'cane'], nave: ['neve', 'navi'], zii: ['zio', 'zia'], pino: ['pini', 'pane'] } },
};
const JOIN = { short: 'o, b, v, r', L: w('o b v r'), look: { o: 'a c e d q', b: 'l h f d o', v: 'u o r n b', r: 's i n v e' }, pairs: w('on oc br be ve vi ro re bo oro'), words: w('nave viso bere amore uova orso bravo vero rovo'), pic: w('orso uova nave vaso rosa robot violino barca'.replace(' robot', ' fiore')), diff: { nave: ['neve', 'navi'], bere: ['bene', 'vere'], amore: ['amare', 'amori'], uova: ['uovo', 'nuova'], orso: ['orsi', 'ora'], vero: ['vera', 'nero'] },
  segni: w('tiri vite note titoli minuti ritiri amici dita utile'), frasi: ['Un orso beve al fiume.', 'La nave va in porto.', 'Il vaso è pieno di rose.', 'Dove dorme la rana?', 'Il nonno beve il vino.'.replace('Il nonno beve il vino.', 'La balena vive in mare.')] };

const lanes = (l, o = {}) => X.col(l.map((q) => P.rigaDi(q, { cur: true, X: 17, trace: 2, space: 24, ...o })).join(''), 3);
/** find the corsivo letter in a row */
const trovaCur = (rng, rows) => X.col(rows.map(([g, looks, k], i) => { const n = 10, num = X.num(i), cells = X.unpat(rng, Array(k).fill(0).map(() => ({ ...curO(g, 26), right: true })).concat(rng.shuffle(looks.concat(looks)).slice(0, n - k).map((x) => ({ ...curO(x, 26), right: false }))), (c) => c.right); return X.row(num + curW(g, 30, { read: false }) + `<div style="width:8px"></div><div style="flex:1 1 auto">${X.multi(cells, { h: 42, minW: 44, wrap: false, keyText: `${k} volte ${g}` })}</div>`, 8, `width:${W}px`); }).join(''), 6);
const readPic = (rng, l, pool, v) => { const pos = X.positions(rng, l.length, 3); return X.col(l.map((q, i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${curW(q, 30)}</div>` + P.ppick(rng, q, X.vuoro(pool.filter((z) => z !== q), 2, v + i, 'z' + q), pos[i], { sz: 44, calc: 'leggi:' + q }), 58)).join(''), 6); };
const toCur = (l) => X.col(l.map((q, i) => P.rowOf(i, () => X.t(q, 23, { style: 'width:120px' }) + P.riga([], { w: 500, X: 17, write: q }), 62)).join(''), 6);
const same = (rng, l, diff) => { const pos = X.positions(rng, l.length, 3); return X.col(l.map((q, i) => P.rowOf(i, () => `<div style="width:120px">${X.t(q, 23)}</div>` + cpick(rng, q, diff[q], pos[i], { calc: 'stessa:' + q, minW: 110 }), 58)).join(''), 6); };

function lettere(D, join, { level, v }, rng) {
  let h = '';
  if (level === 1) {
    h += sec(join ? 'Queste lettere finiscono in alto. Parti dal punto arancione.' : `${D.gesto} Parti dal punto arancione e segui la freccia.`.trim(), () => (D.regola ? P.regola(`${P.b(D.regola[0])}: ${D.regola[1]} ${P.b(D.regola[2])}: ${D.regola[3]}`, 42) + '<div style="height:7px"></div>' : '') + X.row(D.L.map((c) => grande(c, Math.min(120, Math.floor((W - (D.L.length - 1) * 8) / D.L.length)))).join(''), 8, 'justify-content:space-between;width:100%'));
    h += sec('Ripassa e continua sulla riga.', () => lanes(X.vuoro(D.L, 4, v, 'l'), { trace: 5, space: 18, X: 18 }));
    h += sec('Cerca nella riga la lettera uguale alla prima e cerchiala tutte le volte.', () => trovaCur(rng, X.vuoro(D.L, 3, v, 't').map((g, i) => [g, w(D.look[g]), 3 + ((v + i) % 3)])));
    if (D.nota) X.note(D.nota);
    X.note('Mostriamo il gesto alla lavagna, lo facciamo in aria e poi con il dito sul banco. Chi scrive con la sinistra piega il foglio dall’altra parte.');
    return h;
  }
  if (level === 2) {
    h += sec('Unisci le lettere senza alzare la matita.', () => lanes(X.vuoro(D.pairs, 3, v, 'p')));
    if (join) {
      h += sec('Il punto della i e il taglio della t si mettono alla fine. Quanti segni aggiungi?', () => { const l = X.vuoro(D.segni, 4, v, 'sg'); return X.grid(l.map((q, i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${curW(q, 28)}</div>` + X.ans(String([...q].filter((c) => 'it'.includes(c)).length), { w: 46, h: 40, calc: 'segni:' + q }), 56, P.H2)), 2, 6); });
      h += sec('Leggi il corsivo e cerchia la figura giusta.', () => readPic(rng, X.vuoro(D.pic, 2, v, 'c'), D.pic, v));
    } else h += sec('Leggi il corsivo e cerchia la figura giusta.', () => readPic(rng, X.vuoro(D.pic, 3, v, 'c'), D.pic, v));
    h += sec('Ripassa e scrivi le parole in corsivo.', () => lanes(X.vuoro(D.words, join ? 2 : 3, v, 'w'), { trace: 1 }));
    return h;
  }
  const df = X.vuoro(Object.keys(D.diff), 3, v, 'd');
  h += sec('Leggi la parola. Quale corsivo dice la stessa parola? Cerchialo.', () => same(rng, df, D.diff));
  h += sec('Leggi la parola e scrivila in corsivo.', () => toCur(P.libere(D.words, 3, v, 'tc', df.concat(df.flatMap((q) => D.diff[q])))));
  if (join) h += sec('Leggi la frase e copiala in corsivo.', () => X.col(X.cream(X.t(X.nth(D.frasi, v), 23), W, 50, 'padding:0 18px;') + P.righe(2, { X: 17, write: X.nth(D.frasi, v) }), 6));
  else h += sec('Scrivi in corsivo una parola che ti piace.', () => P.righe(2, { X: 17 }));
  X.note('L’ultimo rigo è libero: va bene ogni parola che si legge.'.replace('L’ultimo rigo è libero: va bene ogni parola che si legge.', join ? 'La maiuscola si scrive in stampato o in corsivo, come fa la classe.' : 'L’ultimo esercizio è libero: va bene ogni parola che si legge.'));
  return h;
}

/* ------------------------------------------------------------------ K-115 */
const VESTI = { mela: ['mele', 'vela', 'melo'], luna: ['lana', 'lupa', 'duna'], sole: ['sale', 'solo', 'sola'], topo: ['tipo', 'topi', 'dopo'], nave: ['neve', 'navi', 'nove'], dado: ['dato', 'dadi', 'lato'], fiore: ['fiori', 'fuori', 'fiume'], banana: ['banane', 'balena', 'badava'], rana: ['rane', 'lana', 'tana'], pera: ['pere', 'vera', 'però'], dito: ['dita', 'vito', 'dico'], naso: ['nasi', 'vaso', 'nano'], pane: ['pena', 'rane', 'pani'], rosa: ['rose', 'risa', 'cosa'] };
VESTI.pera[2] = 'nera'; VESTI.banana[2] = 'panna'; VESTI.dito[1] = 'dato'; VESTI.dito[2] = 'nido'; VESTI.rosa[2] = 'posa'; VESTI.dado[2] = 'nodo';
const VK = Object.keys(VESTI);
const CAPN = { m: 'stampato maiuscolo', s: 'stampato minuscolo', c: 'corsivo' };
function vesti({ level, v }, rng) {
  let h = X.row([['m', X.t('MELA', 23, { read: false })], ['s', X.t('mela', 23, { read: false })], ['c', curW('mela', 27, { read: false })]].map(([k, q]) => X.cream(X.col(q + `<span class="no-t" data-dk-box style="font-size:15px;line-height:20px;color:${T.teal}">${CAPN[k]}</span>`, 1, 'align-items:center;width:100%'), 218, 66, '')).join(''), 10);
  const pool = VK.filter((q) => q !== 'mela');
  if (level === 1) {
    const l = X.vuoro(pool, 4, v, 'a'), pos = X.positions(rng, 4, 3);
    h += sec('Stampato maiuscolo e minuscolo: cerchia la stessa parola.', () => X.col(l.map((q, i) => P.rowOf(i, () => `<div style="width:130px">${X.t(q.toUpperCase(), 23)}</div>` + P.wpick(rng, q, VESTI[q].slice(0, 2), pos[i], { fs: 22, h: 40, minW: 110, calc: 'stessa:' + q }), 56)).join(''), 6));
    h += sec('Leggi in stampato maiuscolo e scrivi in stampato minuscolo.', () => X.col(P.libere(pool, 3, v, 'b', l.concat(l.flatMap((q) => VESTI[q]))).map((q, i) => P.rowOf(i, () => `<div style="width:130px">${X.t(q.toUpperCase(), 23)}</div>` + P.riga([], { w: 490, write: q }), 60)).join(''), 6));
    return h;
  }
  if (level === 2) {
    const l = X.vuoro(pool, 4, v, 'c'), pos = X.positions(rng, 4, 3);
    h += sec('Stampato minuscolo e corsivo: cerchia la stessa parola.', () => X.col(l.map((q, i) => P.rowOf(i, () => `<div style="width:130px">${X.t(q, 23)}</div>` + cpick(rng, q, VESTI[q].slice(0, 2), pos[i], { calc: 'stessa:' + q, minW: 118 }), 58)).join(''), 6));
    const r = P.libere(pool, 3, v, 'd', l), pics = pool.filter((q) => P.isPic(q));
    h += sec('Leggi il corsivo e cerchia la figura giusta.', () => readPic(rng, r, pics, v));
    X.note('Il corsivo qui si legge soltanto: si scrive più avanti.');
    return h;
  }
  const l = X.vuoro(pool, 4, v, 'e'), pos = X.positions(rng, 4, 4), how = X.rot(['sc', 'cs', 'sc', 'cs'], v);
  h += sec('Attenzione, le parole si somigliano! Cerchia la stessa parola.', () => X.col(l.map((q, i) => P.rowOf(i, () => `<div style="width:112px">${how[i] === 'sc' ? X.t(q.toUpperCase(), 22) : curW(q, 27)}</div>` + (how[i] === 'sc' ? cpick(rng, q, VESTI[q], pos[i], { calc: 'stessa:' + q, minW: 96, fs: 23 }) : P.wpick(rng, q.toUpperCase(), VESTI[q].map((z) => z.toUpperCase()), pos[i], { fs: 19, h: 40, minW: 96, calc: 'stessa:' + q })), 58)).join(''), 6));
  const ww = P.libere(pool, 3, v, 'f', l);
  h += sec('Come si chiama questa scrittura? Cerchia.', () => { const kk = X.rot(['m', 'c', 's', 'c', 'm'], v).slice(0, 3), names = ['stampato maiuscolo', 'stampato minuscolo', 'corsivo']; return X.col(ww.map((q, i) => P.rowOf(i, () => `<div style="width:118px">${kk[i] === 'c' ? curW(q, 28) : X.t(kk[i] === 'm' ? q.toUpperCase() : q, 23)}</div>` + X.pick(names, 'msc'.indexOf(kk[i]), { h: 36, minW: 92, fs: 17, gap: 8, calc: 'nome:' + kk[i] }), 54)).join(''), 6); });
  h += sec('Leggi in corsivo e scrivi in stampato minuscolo.', () => X.col(P.libere(pool, 1, v + 2, 'g', l.concat(ww, l.flatMap((q) => VESTI[q]))).map((q, i) => P.rowOf(i, () => `<div style="width:150px">${curW(q, 28)}</div>` + P.riga([], { w: 470, write: q }), 60)).join(''), 6));
  return h;
}

/* ------------------------------------------------------------------ G1-731 */
const ZONE = { cielo: w('l t b d h k'), erba: w('a c e m n o r s u v z'), terra: w('g p q') };
const zonePic = () => { const w1 = 300, y = [10, 36, 58, 84], lab = [['cielo', 'b sale nel cielo'], ['erba', 'a resta nell’erba'], ['terra', 'g scende nella terra']]; return P.X.row(`<div data-dk-box data-lc-open="1" data-dump="tre zone: cielo, erba, terra, con le lettere b a g" style="width:${w1}px;height:96px;overflow:hidden;line-height:0"><svg xmlns="http://www.w3.org/2000/svg" width="${w1}" height="96" viewBox="0 0 ${w1} 96">${[0, 1, 2].map((i) => `<rect x="0" y="${y[i]}" width="${w1}" height="${y[i + 1] - y[i]}" fill="${[T.white, T.tealSoft, T.creamDeep][i]}"/>`).join('')}${y.map((q) => `<path d="M0 ${q} H${w1}" stroke="${T.grid}" stroke-width="1.4"/>`).join('')}${['b', 'a', 'g'].map((c, i) => P.strokes(c, 40 + i * 90, 58, 22 / 40, 'ink', 3.4).html).join('')}</svg></div>` + X.col(lab.map(([z, s]) => `<span class="no-t" data-dk-box style="font-size:18px;line-height:25px">${P.b(z)}: ${s}</span>`).join(''), 0), 18); };
/** a pattern of the hand on the riga: dashed, with its starting point */
const PATT = { onde: (n, s) => 'M10 44 ' + Array.from({ length: n }, (_, i) => `q${s / 4} -34 ${s / 2} -17 t${s / 2} 17`).join(' '), ponti: (n, s) => 'M10 46 ' + Array.from({ length: n }, () => `v-10 a${s / 2 - 3} 14 0 0 1 ${s - 6} 0 v10 h6`).join(' '), coppe: (n, s) => 'M10 22 ' + Array.from({ length: n }, () => `v10 a${s / 2 - 3} 14 0 0 0 ${s - 6} 0 v-10 h6`).join(' '), occhielli: (n, s) => 'M10 46 ' + Array.from({ length: n }, () => `c${s * 0.9} -6 ${s * 0.95} -36 ${s * 0.5} -36 c-${s * 0.45} 0 -${s * 0.4} 30 ${s * 0.5} 36`).join(' '), denti: (n, s) => 'M10 46 ' + Array.from({ length: n }, () => `l${s / 2} -26 l${s / 2} 26`).join(' ') };
const NOMEP = { onde: 'le onde', ponti: 'i ponti', coppe: 'le coppe', occhielli: 'gli occhielli', denti: 'i denti della sega' };
const pattern = (k) => { const s = 34, n = 18, d = PATT[k](n, s), sy = /^M10 (\d+)/.exec(d)[1], few = PATT[k](3, s); return `<div data-dk-box data-lc-open="1" data-dump="ripasso: ${NOMEP[k]}" data-no-stroke="${k}" style="width:${W}px;height:56px;overflow:hidden;line-height:0"><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="56" viewBox="0 0 ${W} 56"><path d="M0 46 H${W} M0 20 H${W}" stroke="${T.grid}" stroke-width="1.2"/><path d="${d}" fill="none" stroke="${T.inkSoft}" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="0.2 5"/><path d="${few}" fill="none" stroke="${T.ink}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="${sy}" r="4.6" fill="${CORAL}"/></svg></div>`; };
/** a printed small letter with three numbered points; one is where the pen starts */
function punti(ch, order) {
  const it = X.glyphs(ch).items[0], pts = it.strokes.map((s) => { const n = s.d.match(/-?\d+(\.\d+)?/g).map(Number); return [[n[0], n[1]], [n[n.length - 2], n[n.length - 1]]]; }), S0 = pts[0][0], cand = pts.flat().slice(1).filter((p, i, a) => Math.hypot(p[0] - S0[0], p[1] - S0[1]) > 26 && a.findIndex((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 22) === i);
  if (cand.length < 1) throw new Error('punti: ' + ch); const L = [S0, ...cand.slice(0, 2)]; if (L.length < 3) L.push([(S0[0] + cand[0][0]) / 2 + 0, (S0[1] + cand[0][1]) / 2]);
  const sh = order.map((i) => L[i]), k = 0.92, ox = 14, oy = 4;
  return { right: order.indexOf(0), html: `<div data-dk-box data-lc-open="1" data-dump="lettera ${ch} con tre punti" style="width:104px;height:124px;line-height:0;overflow:hidden"><svg xmlns="http://www.w3.org/2000/svg" width="104" height="124" viewBox="0 0 104 124"><path d="M0 ${oy + 84 * k} H104" stroke="${T.grid}" stroke-width="1.2"/>${it.strokes.map((s) => `<path d="${s.d}" transform="translate(${ox} ${oy}) scale(${k})" fill="none" stroke="${T.grid}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}${sh.map((p, i) => `<circle cx="${(ox + p[0] * k).toFixed(1)}" cy="${(oy + p[1] * k).toFixed(1)}" r="9.5" fill="#FFFFFF" stroke="${CORAL}" stroke-width="2.2"/><text x="${(ox + p[0] * k).toFixed(1)}" y="${(oy + p[1] * k + 4.6).toFixed(1)}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="${T.ink}">${i + 1}</text>`).join('')}</svg></div>` };
}
const PUNTI = w('l b h k p n m r u i'.replace(' i', ''));
function riga1({ level, v }, rng) {
  let h = '';
  const zona = (n, salt) => { const l = P.stanzeOrder(rng, [0, 1, 2].flatMap((z) => X.vuoro(ZONE[['cielo', 'erba', 'terra'][z]], n / 3, v, salt + z).map((c) => [c, z])), 3); return X.grid(l.map(([c, z], i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${X.snd(c, 30)}</div>` + X.pick(['cielo', 'erba', 'terra'], z, { h: 34, minW: 56, fs: 17, pad: 7, gap: 5, calc: 'zona:' + c, keyText: `${c}: ${['cielo', 'erba', 'terra'][z]}` }), 52, P.H2)), 2, 6); };
  if (level === 1) {
    h += sec('La riga ha tre zone: il cielo, l’erba e la terra.', () => X.cream(zonePic(), W, 112, 'padding:0 16px;'));
    h += sec('Dove va la lettera? Cerchia: cielo, erba o terra.', () => zona(6, 'z'));
    h += sec('Parti dal punto e segui la riga.', () => X.col(X.vuoro(Object.keys(PATT), 4, v, 'pt').map(pattern).join(''), 4));
    X.note('Il cielo è lo spazio in alto, l’erba è lo spazio tra le due righe vicine, la terra è lo spazio in basso.');
    return h;
  }
  if (level === 2) {
    h += sec('Da dove parte la matita? Cerchia il numero del punto giusto.', () => { const l = X.vuoro(PUNTI, 4, v, 'pu'), pos = X.positions(rng, 4, 3); return X.row(l.map((c, i) => { const n = X.num(i), o = pos[i], rest = rng.shuffle([1, 2]), ord = [0, 1, 2].map((j) => (j === o ? 0 : rest.pop())), q = punti(c, ord); return X.card(X.col(X.row(n + q.html, 4) + X.pick(['1', '2', '3'], q.right, { h: 34, minW: 38, fs: 18, pad: 6, gap: 6, calc: 'punto:' + c, keyText: `${c}: punto ${q.right + 1}` }), 6, 'align-items:center;width:100%'), (W - 30) / 4, 186); }).join(''), 10); });
    h += sec('Scrivi le lettere: parti dal numero 1.', () => X.col(X.vuoro(w('l b h n m p g d a u'), 4, v, 'sc').map((c) => P.rigaLetter(c)).join(''), 4));
    h += sec('Parti dal punto e segui la riga.', () => X.col(X.vuoro(Object.keys(PATT), 2, v, 'p2').map(pattern).join(''), 4));
    X.note('L’asta si traccia sempre dall’alto in basso. Le lettere a, d, g e q cominciano dalla parte rotonda.');
    return h;
  }
  const down = w('gufo pane pera lago topo riga lupo pino'), flat = w('luna mela nave sole vaso rana dado tubo rosa');
  h += sec('Quali parole hanno una lettera che scende nella terra? Cerchiale.', () => { const k = 3 + (v % 2), all = X.unpat(rng, X.vuoro(down, k, v, 'dw').map((q) => ({ text: q, right: true })).concat(X.vuoro(flat, 8 - k, v, 'fl').map((q) => ({ text: q, right: false }))), (c) => c.right); return X.multi(all, { h: 40, minW: 150, fs: 21, justify: 'space-between', gap: 8, calc: 'scende' }); });
  h += sec('Quante lettere salgono nel cielo? Il punto della i non conta.', () => { const l = X.vuoro(w('tubo dado bello letto palla notte lama libro bimbo balena'.replace(' bello', '').replace(' letto', '').replace(' palla', '').replace(' notte', '').replace(' libro', '')).concat(w('dito tenda onda volpe tana')), 4, v, 'co'); return X.grid(l.map((q, i) => P.rowOf(i, () => `<div style="flex:1 1 auto">${X.t(q, 24)}</div>` + X.ans(String([...q].filter((c) => ZONE.cielo.includes(c)).length), { w: 46, h: 40, calc: 'salgono:' + q }), 58, P.H2)), 2, 6); });
  h += sec('Copia le parole: ogni lettera nella sua zona.', () => X.col(X.vuoro(w('gufo lago pala topo dado balena tubo pagina'.replace(' pagina', '')), 3, v, 'cp').map((q) => P.rigaDi(q, { trace: 1 })).join(''), 3));
  h += sec('Inventa una fila di segni e continuala fino in fondo.', () => P.righe(1));
  X.note('Salgono nel cielo: b, d, f, h, k, l, t. Il punto della i non conta.');
  return h;
}

/* ------------------------------------------------------------------ G1-054 */
const FR = [['La lumaca va piano.', ['La lumca va piano.', 'La lumaca va paino.'], ['La lumaca', 'va piano.']], ['Il gufo vola di sera.', ['Il gufo vola di srea.', 'Il gfo vola di sera.'], ['Il gufo', 'vola di sera.']], ['Dove sono le oche?', ['Dove sono le oce?', 'Dvoe sono le oche?'], ['Dove sono', 'le oche?']], ['Il cane dorme al sole.', ['Il cane dorme al soel.', 'Il cane dome al sole.'], ['Il cane dorme', 'al sole.']], ['Una rana salta in acqua.', null, null], ['Il gelato è finito.', ['Il gelato è fintio.', 'Il gelto è finito.'], ['Il gelato', 'è finito.']], ['La volpe beve al fiume.', ['La vople beve al fiume.', 'La volpe beve al fime.'], ['La volpe', 'beve al fiume.']], ['Marco ha due cani.', null, null], ['La luna è alta nel cielo.', ['La luna è alat nel cielo.', 'La luna è alta nel cilo.'], ['La luna è alta', 'nel cielo.']], ['Il pulcino cerca il cibo.', ['Il pulcino crea il cibo.'.replace('crea', 'cecra'), 'Il pulcno cerca il cibo.'], ['Il pulcino', 'cerca il cibo.']], ['Le barche sono sul lago.', ['Le barhce sono sul lago.', 'Le barche sono sl lago.'], ['Le barche', 'sono sul lago.']], ['Dove dorme il ghiro?', ['Dove dorem il ghiro?', 'Dove dorme il giro?'], ['Dove dorme', 'il ghiro?']], ['Il topo mangia una noce.', ['Il topo managi una noce.', 'Il topo mangia una noe.'], ['Il topo', 'mangia una noce.']]].filter((q) => q[1]);
function copio({ level, v }, rng) {
  let h = '';
  if (level === 1) {
    const l = X.vuoro(FR, 3, v, 'a'), pos = X.positions(rng, 3, 3);
    h += sec('Leggi il modello. Cerchia la copia senza errori.', () => X.col(l.map((q, i) => { const n = X.num(i), o = X.place(rng, q[0], q[1], pos[i]); return X.card(X.col(X.row(n + X.t(q[0], 22), 10) + `<div style="padding-left:30px">${X.pick(o.opts.map((s) => ({ html: curT(s, 23), text: `corsivo ${s}` })), o.right, { h: 40, minW: 300, pad: 14, gap: 5, vertical: true, calc: 'copia:' + q[0], keyText: ['prima', 'seconda', 'terza'][o.right] + ' copia' })}</div>`, 3), W, 176, 'padding:0 12px;'); }).join(''), 7));
    h += sec('Leggi, copri con la mano e scrivi in corsivo.', () => X.col([X.vuoro(FR.filter((q) => !l.includes(q)), 1, v, 'b')[0]].map((q) => X.row(X.t(q[2][0], 22, { style: 'width:160px' }) + P.riga([], { w: 500, X: 17, write: q[2][0] }), 10)).join(''), 4));
    return h;
  }
  const passi = X.row(['Leggo', 'Copro', 'Scrivo', 'Controllo'].map((s, i) => X.cream(X.row(`<span class="no-t" data-dk-box style="font-size:19px;line-height:24px;color:${T.teal}">${i + 1}</span>` + X.t(s, 18, { read: false }), 8, 'justify-content:center;width:100%'), (W - 30) / 4, 44)).join(''), 10);
  if (level === 2) {
    const l = X.vuoro(FR, 2, v, 'c');
    h += passi + sec('Copia le frasi in corsivo, un pezzo alla volta.', () => X.col(l.flatMap((q) => q[2]).map((s, i) => P.rowOf(i, () => X.t(s, 21, { style: 'width:190px' }) + P.riga([], { w: 420, X: 17, write: s }), 62)).join(''), 6));
    h += sec('Ora scrivi una delle due frasi tutta intera.', () => P.righe(2, { X: 17, write: l[0][0] }));
    h += sec('Controlla con il modello: colora il cerchio.', () => P.controllo(['Le lettere ci sono tutte.', 'Gli spazi sono giusti.', 'C’è il segno alla fine.']));
    return h;
  }
  const QU = FR.filter((q) => /\?$/.test(q[0])), a = v % 5 === 3 ? X.nth(QU, Math.ceil(v / 5)) : v % 5 === 1 ? [X.nth(['Che caldo!', 'Che luce!', 'Viva il mare!'], Math.ceil(v / 5))] : X.vuoro(FR.filter((q) => !QU.includes(q)), 1, v, 'e')[0], c = X.vuoro(FR.filter((q) => q !== a && q[1]), 1, v, 'e2')[0], e = X.nth([0, 1], v), nw = a[0].replace(/[.?!]/, '').split(' ').length;
  h += passi + sec('Leggi il corsivo e rispondi.', () => X.cream(curW(a[0], 30), W, 62, 'padding:0 18px;') + `<div style="height:6px"></div>` + X.row(P.rowOf(0, () => X.t('Quante parole ci sono?', 18, { read: false }) + X.ans(String(nw), { w: 44, h: 38, calc: 'parole:' + a[0] }), 54, P.H2) + P.rowOf(1, () => X.t('Come finisce?', 18, { read: false }) + X.pick(['.', '?', '!'], /\?/.test(a[0]) ? 1 : /!/.test(a[0]) ? 2 : 0, { h: 36, minW: 44, fs: 22, calc: 'fine:' + a[0] }), 54, P.H2), 10));
  h += sec('Questa copia ha un errore. Scrivi giusta la parola sbagliata.', () => { const bad = c[1][e], i = bad.split(' ').findIndex((z, j) => z !== c[0].split(' ')[j]), r = c[0].split(' ')[i].replace(/[.?!]/, ''); return X.col(X.cream(curW(bad, 28, { read: false }), W, 58, 'padding:0 18px;') + X.row(X.ans(r, { w: 230, h: 46, calc: 'errore:' + bad, write: r }), 10), 8); });
  h += sec('Copia la prima frase in stampato minuscolo.', () => P.righe(1, { write: a[0] }));
  h += sec('Scrivi in corsivo una frase tua.', () => P.righe(2, { X: 17 }));
  X.note('L’ultima frase è libera. Guardiamo insieme: la maiuscola all’inizio, gli spazi, il punto.');
  return h;
}

const F = (f) => (a, rng) => face(f(a, rng));
const PAGES = {
  'K-115': { stage: 8, lisa: w('panna cosa maiuscolo minuscolo corsivo stampato'), short: 'maiuscolo, minuscolo e corsivo', fn: F(vesti), aim: ['Riconosce la stessa parola in stampato maiuscolo e in stampato minuscolo.', 'Riconosce la stessa parola in stampato minuscolo e in corsivo.', 'Distingue parole che si somigliano e dice il nome delle tre scritture.'], hint: ['Cerchiamo in aula parole scritte in maiuscolo e in minuscolo.', 'Guardiamo il corsivo dell’insegnante alla lavagna e lo leggiamo insieme.', 'Ognuno porta un foglio di casa e ne riconosce le scritture.'.replace('di casa', 'stampato')] },
  'G1-731': { stage: 10, lisa: ['terra', 'letto', 'palla', 'notte'], short: 'la riga e il punto di partenza', fn: riga1, aim: ['Conosce le tre zone della riga e segue la riga con la matita.', 'Trova il punto da cui parte la lettera e la scrive nel verso giusto.', 'Vede quali lettere salgono e quali scendono e le scrive nella loro zona.'], hint: ['Con il corpo: braccia in alto per il cielo, mani ai fianchi per l’erba, giù per la terra.', 'Tracciamo la lettera in aria e diciamo dove si parte.', 'Chi scrive con la sinistra tiene la mano sotto la riga e piega il foglio verso destra.'] },
  'K-117': { stage: 10, lisa: w('bravo minuti titoli ritiri'), short: 'unire o, b, v, r in corsivo', fn: F((a, r) => lettere(JOIN, true, a, r)), aim: ['Traccia le lettere corsive che finiscono in alto: o, b, v, r.', 'Unisce le lettere e aggiunge i punti e i tagli alla fine della parola.', 'Passa dallo stampato al corsivo in parole e in una frase.'], hint: ['Diciamo il gesto a voce: «esco dall’alto».', 'Scriviamo la parola tutta intera, poi mettiamo i punti e i tagli.', 'Appendiamo le frasi scritte in corsivo.'] },
  'G1-054:corsivo': { stage: 10, short: 'copio in corsivo', fn: F(copio), aim: ['Confronta una copia con il modello e trova quella senza errori.', 'Copia una frase a pezzi: legge, copre, scrive e controlla.', 'Legge il corsivo, corregge una copia e scrive una frase sua.'], hint: ['Chi trova l’errore lo spiega: manca una lettera o due lettere sono scambiate.', 'Copriamo davvero il modello: così la parola resta in mente.', 'Ci scambiamo i fogli e leggiamo la frase dell’altro.'] },
};
for (const k of Object.keys(G)) PAGES['K-116:' + k] = { stage: 10, lisa: w('gatto quaderno'), short: 'corsivo, ' + G[k].short, fn: F((a, r) => lettere(G[k], false, a, r)), aim: [`Traccia in corsivo le lettere ${G[k].short}.`, 'Unisce le lettere in corsivo e legge brevi parole.', 'Passa dallo stampato minuscolo al corsivo.'], hint: ['Un gesto alla volta: prima grande in aria, poi piccolo sulla riga.', 'Diciamo piano la sillaba mentre la mano la scrive.', 'Scegliamo la parola meglio riuscita e la cerchiamo nel libretto.'] };
module.exports = { PAGES, build: P.builder(PAGES), START, ZONE, FR, PATT, pattern };

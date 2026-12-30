/** _it-mat-1-k-c.js: Italian matematica for the last year of the scuola dell'infanzia, part c (batch it-mat-1): K-886, K-137, K-138, K-823, K-160, K-181, K-139, K-768, K-182, K-090. The insegnante reads every task aloud. */
'use strict';
const K = require('./_it-mat-1-kit.js'), G = require('./_it-mat-1-disegni.js');
const { T, W, A, SK, SP, D, rows, num, pic, pOpt, dOpt, spots, yesNo, numOpts, near, deal, ri, pick, mix, seat, many, until, THING, NUMS, piu, uno, quanti, fin, pre, up, list, n1, eur, tag, soldo, box, draw, flex, colm, svg, tx, note, say, page, look, scena } = K;
const { FA, FS, sky, sc43, pawn, dirArrow, board, tally, PLADS, TOTAL, makeUp, shelf, dots, RITMI, HEXC, NOMC, bordo, perla, LUOGHI } = G, INK = T.ink;
const PAGES = {}, V = () => (page().v - 1) % 5 + 1;

/* ------------------------------------------------------------------ K-886 */
const DAY = [
  ['reveil', 'mattina', 'si sveglia e il sole sorge', 'mi sveglio'], ['ptitdej', 'mattina', 'fa colazione prima della scuola', 'faccio colazione'], ['samling', 'mattina', 'è a scuola: tutti in cerchio per l’appello', 'l’appello in cerchio'], ['lunch', '', '', 'il pranzo a scuola'],
  ['mellanmal', 'pomeriggio', 'fa merenda dopo il riposo e i giochi', 'la merenda'], ['hamtning', 'pomeriggio', 'Dopo la merenda # esce da scuola e torna a casa', 'si torna a casa'], ['avantmanger', 'sera', 'cena a casa; fuori il sole è appena andato giù', 'la cena'], ['pyjama', 'sera', 'si è mess@ il pigiama e tra poco va a letto', 'il pigiama'], ['histoire', 'sera', 'è a letto e ascolta una storia', 'la storia a letto'], ['nuit', 'notte', 'dorme e fuori c’è la luna', 'dormo'],
];
const dayPic = (d, w, h, v) => { const f = Math.min(w, h * 4 / 3), a = Math.floor(f), b = Math.floor(f * 0.75), id = d[0]; return ['samling', 'mellanmal', 'hamtning', 'lunch'].includes(id) ? SP.scene(id, a, b, v) : id === 'avantmanger' ? FS(id, a, b, v) : /pyjama|histoire/.test(id) ? FA.evening(FS(id === 'pyjama' ? 'pyjama' : 'j-' + id, a, b, v)) : FS('j-' + id, a, b, v); };
/** in winter it is dark at bedtime and small children sleep in the evening: these two never stand side by side */
const NONCON = { pyjama: 'notte', histoire: 'notte', nuit: 'sera' };
const PARTI = { mattina: 'morgen', pomeriggio: 'middag', sera: 'aften', notte: 'nat' };
PAGES['K-886'] = {
  mode: 'mattina-notte', title: 'Mattina, pomeriggio, sera e notte: la mia giornata',
  how: {
    1: 'Prima guardiamo i disegni del cielo: la mattina il sole sale, il pomeriggio è alto, la sera scende, la notte c’è la luna. Poi leggiamo la frase. Il bambino cerchia il momento giusto della giornata.',
    2: 'In ogni riga le figure sono mescolate. Il bambino racconta che cosa succede prima e scrive 1, 2 e 3, oppure disegna altrettante stanghette.',
    3: 'Le cinque figure sono mescolate. Il bambino le mette in ordine, dalla mattina alla notte, e scrive i numeri da 1 a 5. In basso disegna che cosa fa la mattina e che cosa fa dopo cena.',
  },
  need: { 1: 'Una matita. Giochiamo la giornata: mi alzo, mangio, vado a scuola, torno, vado a letto.', 2: 'Una matita e, se le abbiamo, le foto della nostra giornata a scuola.', 3: 'Una matita e matite colorate.' },
  talk: { 1: 'Che cosa fai per prima cosa la mattina? E per ultima la sera?', 2: 'Che cosa facciamo a scuola la mattina? E il pomeriggio?', 3: 'La domenica è come un giorno di scuola? Che cosa cambia?' },
  know: 'Le giornate non sono tutte uguali: c’è chi pranza a casa e chi a scuola, chi cena presto e chi tardi. Ascoltiamo anche la giornata degli altri.',
  fn(lv) {
    const v = V(), w0 = ri(0, 7), Q = Object.keys(PARTI);
    if (lv === 1) {
      const NM = [['Amir', 5], ['Aisha', 1], ['Tommaso', 0], ['Blessing', 3], ['Giulia', 4]][v - 1], L = [[1, 4, 7, 9], [4, 0, 9, 8], [6, 9, 2, 5], [9, 7, 4, 1], [0, 5, 9, 6]][v - 1].map((i) => DAY[i]), at = spots(4, 3);
      return { html: [rows(L.map((d, i) => ({ say: `${d[2].includes('#') ? d[2].replace('#', NM[0]) : `${NM[0]} ${d[2].replace('@', /^(Amir|Tommaso)$/.test(NM[0]) ? 'o' : 'a')}`}. In quale momento della giornata siamo?`, key: d[1], fact: { t: 'part', id: d[0] }, lead: (w, h) => dayPic(d, w, h, NM[1]), opts: seat(d[1], mix(Q.filter((x) => x !== d[1] && x !== NONCON[d[0]])).slice(0, 2), at[i]).map((k) => dOpt(k, k === d[1], (w, h) => sky(PARTI[k], w, h))) })), { avail: 704, leadW: 200 })] };
    }
    if (lv === 2) {
      const tr = [[[1, 3, 6], [0, 5, 7], [2, 4, 8]], [[0, 3, 9], [1, 4, 6], [2, 5, 7]], [[2, 3, 5], [1, 6, 9], [0, 4, 8]], [[1, 5, 8], [0, 2, 4], [3, 6, 7]], [[0, 1, 3], [4, 6, 8], [2, 5, 9]]][v - 1], O = many(3, () => { const o = mix([0, 1, 2]); return o.join() === '0,1,2' ? null : o; }, (x) => x.join());
      return { html: [rows(tr.map((t, i) => ({ say: 'Comincia dalla mattina. Che cosa succede prima? E poi? E alla fine? Scrivi 1, 2 e 3.', key: t.map((x, j) => `${j + 1} ${DAY[x][3]}`).join(', '), fact: { t: 'dayorder', ids: O[i].map((j) => DAY[t[j]][0]) }, tail: () => flex(O[i].map((j) => colm([dayPic(DAY[t[j]], 186, 138, w0 + i), box(String(j + 1), { w: 52, h: 52 })], 8)), 8) })), { avail: 704 })] };
    }
    const S = [[0, 1, 3, 5, 6], [1, 2, 3, 5, 8], [0, 2, 4, 6, 9], [1, 3, 5, 7, 9], [0, 1, 4, 7, 8]][v - 1], O = [[2, 0, 4, 1, 3], [3, 1, 0, 4, 2], [1, 4, 2, 0, 3], [4, 2, 0, 3, 1], [2, 4, 1, 3, 0]][v - 1];
    say('Metti in ordine la giornata, dalla mattina fino alla sera. Scrivi i numeri da 1 a 5.'); note(S.map((x, j) => `${j + 1} ${DAY[x][3]}`).join(', '));
    const cell = (j) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${dayPic(DAY[S[j]], 208, 156, w0)}${box(String(j + 1), { w: 54, h: 48 })}</div>`;
    const top = `<div data-im-task="1" data-im-fact='${JSON.stringify({ t: 'dayorder', ids: O.map((j) => DAY[S[j]][0]) })}' style="display:flex;flex-wrap:wrap;gap:10px 16px;justify-content:center;width:${W}px;line-height:0">${O.map(cell).join('')}</div>`;
    say('Disegna che cosa fai la mattina e che cosa fai dopo cena.'); note('I disegni in basso sono liberi.');
    return { html: [top, `<div style="display:flex;gap:12px;width:${W}px">${['morgen', 'aften'].map((k) => `<div class="im-draw" data-im-draw="1" style="width:331px;height:246px;align-items:flex-start;justify-content:flex-start;padding:6px">${sky(k, 78, 58)}</div>`).join('')}</div>`] };
  },
};

/* ------------------------------------------------------------------ K-137 */
const WD = ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'], WDN = ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica'], ilG = (i) => (i === 6 ? 'la ' : 'il ') + WDN[i];
const dayTag = (i, w, h, inner = '', o = {}) => `<div data-im-day="${i}" style="box-sizing:border-box;width:${w}px;height:${h}px;border:2px solid ${o.on ? T.coral : T.teal};${o.on ? `background:${T.coralSoft};border-width:4px;` : `background:${i > 4 ? '#FFF3D6' : '#FFFFFF'};`}border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:${inner ? 'space-between' : 'center'};padding:4px 0;font-weight:800;font-size:${o.fs || 21}px;line-height:26px">${WD[i]}${inner}</div>`;
const EV = { piscina: ['activities/swimming', 'andiamo in piscina', 'il giorno della piscina', 'della piscina'], gita: ['classroom/backpack', 'andiamo in gita', 'il giorno della gita', 'della gita'], compleanno: ['im:torta', 'è il compleanno di Giulia', 'il compleanno di Giulia', 'del compleanno'], teatro: ['activities/theater', 'andiamo a teatro', 'il giorno del teatro', 'del teatro'], pizza: ['im:pizza', 'facciamo la pizza', 'il giorno della pizza', 'della pizza'], orsetti: ['toys/teddy_bear', 'c’è la festa degli orsetti', 'la festa degli orsetti', 'della festa degli orsetti'] };
const volte = (n) => `${n} ${n === 1 ? 'volta' : 'volte'}`;
PAGES['K-137'] = {
  mode: 'calendario', title: 'Quante volte dormo prima della festa?',
  how: {
    1: 'La settimana comincia con il lunedì. Il giorno di oggi ha il bordo arancione. Il bambino trova il giorno che viene dopo, domani, oppure quello che viene prima, ieri, e lo cerchia. Diciamo insieme i sette giorni e li indichiamo.',
    2: 'Il bordo arancione segna oggi, la figura segna il giorno che aspettiamo. Il bambino salta con il dito da un giorno all’altro: ogni salto è una notte in cui dormiamo.',
    3: 'Ecco un mese intero. Il bambino trova i giorni, salta con il dito da uno all’altro e cerchia la risposta.',
  },
  need: 'Il calendario della nostra sezione e una matita.',
  talk: { 1: 'Che giorno è oggi? Che cosa facciamo domani?', 2: 'Perché contiamo le notti e non tutti i giorni?', 3: 'Che cosa aspetti tu? Quante volte devi ancora dormire?' },
  know: 'Un salto, una notte: il giorno di oggi non si conta. Dopo la domenica viene di nuovo il lunedì.',
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const S = [[[0, 1], [4, 1], [6, 1], [2, -1]], [[1, 1], [5, -1], [3, 1], [0, -1]], [[2, 1], [6, -1], [5, 1], [3, -1]], [[4, -1], [0, 1], [6, 1], [1, -1]], [[3, 1], [5, 1], [0, -1], [4, -1]]][v - 1], at = spots(4, 3);
      return { html: [rows(S.map(([d, k], i) => { const r = (d + k + 7) % 7, w = [(d - k + 7) % 7, (d + (k > 0 ? 2 : 5)) % 7].filter((x) => x !== r); return { say: `Oggi è ${WDN[d]}. ${k > 0 ? 'Che giorno sarà domani?' : 'Che giorno era ieri?'}`, key: WDN[r], fact: { t: 'wday', d, k }, lead: () => `<div style="display:flex;gap:3px">${WD.map((_, j) => dayTag(j, 45, 78, '', { on: j === d, fs: 19 })).join('')}</div>`, opts: seat(r, mix(w), at[i]).map((x) => dOpt(WD[x], x === r, () => dayTag(x, 58, 74, '', { fs: 24 }))) }; }), { avail: 704, leadW: 340, optH: 118 })] };
    }
    if (lv === 2) {
      const S = [[[0, 4, 'piscina'], [1, 5, 'gita'], [2, 4, 'compleanno'], [0, 2, 'teatro']], [[1, 3, 'pizza'], [0, 5, 'compleanno'], [3, 4, 'teatro'], [0, 3, 'orsetti']], [[2, 6, 'gita'], [0, 1, 'piscina'], [1, 4, 'orsetti'], [0, 5, 'pizza']], [[3, 5, 'teatro'], [0, 4, 'gita'], [1, 6, 'compleanno'], [3, 6, 'pizza']], [[0, 6, 'gita'], [2, 3, 'orsetti'], [1, 4, 'piscina'], [2, 6, 'compleanno']]][v - 1], at = spots(4, 3);
      return { html: [rows(S.map(([a, b, e], i) => ({ say: `Oggi è ${WDN[a]}. ${up(WDN[b])} ${EV[e][1]}. Quante volte dormiamo ancora?`, key: volte(b - a), fact: { t: 'nights', a, b }, lead: () => `<div style="display:flex;gap:3px">${WD.map((_, j) => dayTag(j, 56, 104, j === b ? pic(EV[e][0], 46) : ' ', { on: j === a })).join('')}</div>`, opts: numOpts(b - a, 3, at[i], 1, 7) })), { avail: 704, leadW: 412 })] };
    }
    const [len, st, a, b, c, e1, e2] = [[30, 0, 4, 9, 16, 'teatro', 'pizza'], [31, 2, 3, 10, 20, 'gita', 'compleanno'], [30, 5, 6, 12, 22, 'piscina', 'orsetti'], [31, 4, 2, 11, 19, 'orsetti', 'gita'], [30, 1, 5, 13, 24, 'pizza', 'teatro']][v - 1], wd = (d) => (st + d - 1) % 7, ch = 50;
    const weeks = Math.ceil((st + len) / 7), cells = Array.from({ length: weeks * 7 }, (_, i) => { const d = i - st + 1; return d < 1 || d > len ? `<div style="height:${ch}px"></div>` : `<div data-im-date="${d}" style="box-sizing:border-box;height:${ch}px;border:${d === a ? `4px solid ${T.coral};background:${T.coralSoft}` : `1.6px solid ${T.grid};background:${i % 7 > 4 ? '#FFF3D6' : '#FFFFFF'}`};border-radius:7px;display:flex;align-items:center;justify-content:center;gap:3px;font-weight:800;font-size:18px;line-height:20px">${d}${d === b ? pic(EV[e1][0], 28) : d === c ? pic(EV[e2][0], 28) : ''}</div>`; }).join('');
    const cal = `<div data-im-box data-im-cal="${st},${len}" style="width:${W}px;display:grid;grid-template-columns:repeat(7,90px);gap:4px;justify-content:center">${WD.map((w) => `<div style="height:26px;border-radius:7px;background:${T.teal};color:#FFFFFF;font-weight:800;font-size:17px;line-height:26px;text-align:center">${w}</div>`).join('')}${cells}</div>`, at = spots(3, 3), rw = wd(c);
    return { html: [cal, rows([
      { say: `Il bordo arancione segna oggi. Quante volte dormiamo prima ${EV[e1][3]}?`, key: volte(b - a), fact: { t: 'nights', a, b }, leadW: 70, lead: () => pic(EV[e1][0], 60), opts: numOpts(b - a, 3, at[0], 2, 14) },
      { say: `Che giorno della settimana è ${EV[e2][2]}?`, key: WDN[rw], fact: { t: 'date', d: c, st }, leadW: 70, lead: () => pic(EV[e2][0], 60), opts: seat(rw, mix([(rw + 1) % 7, (rw + 6) % 7, (rw + 3) % 7]).slice(0, 2), at[1]).map((x) => dOpt(WD[x], x === rw, (w, h) => dayTag(x, 74, Math.min(h, 62), '', { fs: 24 }))) },
      { say: `Quante volte dormiamo tra ${EV[e1][2]} e ${EV[e2][2]}?`, key: volte(c - b), fact: { t: 'nights', a: b, b: c }, leadW: 110, lead: () => flex([pic(EV[e1][0], 48), pic(EV[e2][0], 48)], 6), opts: numOpts(c - b, 3, at[2], 3, 14) },
    ], { avail: Math.min(360, 690 - 30 - weeks * (ch + 4)) })] };
  },
};

/* ------------------------------------------------------------------ K-138: [name, minutes (about), drawing (w, h)] */
const DUR = {
  mani: ['lavarsi le mani', 0.7, (w, h) => SP.obj('tval', Math.min(w, h, 116))], denti: ['lavarsi i denti', 3, (w, h) => pic('around the house/toothbrush', Math.min(w, h, 116))], berretto: ['mettersi il berretto', 0.1, (w, h) => pic('winter/hat', Math.min(w, h, 116))], scarpa: ['allacciare una scarpa', 1, sc43((a, b, v) => FS('lacet', a, b, v))],
  lancio: ['lanciare la palla una volta', 0.05, sc43((a, b, v) => SP.scene('kasta', a, b, v))], pranzo: ['pranzare a scuola', 30, sc43((a, b, v) => SP.scene('lunch', a, b, v))], notte: ['dormire tutta la notte', 600, sc43((a, b, v) => FS('j-nuit', a, b, v))], gita: ['fare una lunga gita a piedi', 240, (w, h) => pic('activities/hiking', Math.min(w, h, 126))],
  piscina: ['andare in piscina e tornare', 120, (w, h) => pic('activities/swimming', Math.min(w, h, 126))], puzzle: ['fare un puzzle grande', 90, (w, h) => FA.jigsaw(Math.min(w, h * 1.3, 140))], quadro: ['dipingere un quadro', 20, sc43((a, b, v) => SP.scene('malar', a, b, v))],
};
PAGES['K-138'] = {
  mode: 'dura-di-piu', title: 'Che cosa dura di più?',
  how: {
    1: 'Diciamo prima che cosa fanno i bambini nelle figure. Il bambino pensa che cosa dura di più e lo cerchia. In qualche riga chiediamo che cosa dura di meno.',
    2: 'Adesso le figure sono tre in ogni riga. Il bambino cerchia quello che dura di più oppure quello che dura di meno.',
    3: 'Battiamo le mani a ritmo regolare e contiamo ad alta voce mentre un bambino fa la prova. Il bambino scrive prima quanto pensa e poi quanti battiti sono serviti. In basso guardiamo una gara già finita.',
  },
  need: { 1: 'Una matita. Proviamo: riesci a metterti il berretto prima che il tuo amico si sia lavato le mani?', 2: 'Una matita e, se c’è, una clessidra.', 3: 'Una matita.' },
  talk: { 1: 'Che cosa puoi fare mentre ti lavi i denti?', 2: 'Quando si aspetta, il tempo sembra lungo? Che cosa passa in un attimo?', 3: 'Perché dobbiamo battere le mani sempre allo stesso ritmo?' },
  know: 'Un attimo, un momento, tanto tempo: queste parole si imparano facendo. Confrontiamo solo cose molto diverse, così nessuno può avere un’altra risposta giusta.',
  fn(lv) {
    const v = V(), w0 = ri(0, 7);
    if (lv === 1) {
      const S = [[['notte', 'berretto', 1], ['gita', 'mani', 1], ['puzzle', 'lancio', 0], ['pranzo', 'scarpa', 1]], [['puzzle', 'denti', 0], ['notte', 'mani', 1], ['quadro', 'berretto', 0], ['piscina', 'lancio', 1]], [['gita', 'scarpa', 1], ['pranzo', 'lancio', 0], ['notte', 'denti', 0], ['puzzle', 'mani', 1]], [['quadro', 'mani', 1], ['piscina', 'berretto', 0], ['gita', 'denti', 1], ['notte', 'scarpa', 0]], [['pranzo', 'berretto', 0], ['notte', 'lancio', 1], ['piscina', 'scarpa', 0], ['quadro', 'lancio', 1]]][v - 1], at = spots(4, 2);
      return { html: [rows(S.map(([a, b, q], i) => { const r = q ? a : b, o = seat(r, [r === a ? b : a], at[i]); return { say: `Che cosa dura di ${q ? 'più' : 'meno'}: ${DUR[o[0]][0]} o ${DUR[o[1]][0]}?`, key: DUR[r][0], fact: { t: 'time', q: q ? 'max' : 'min' }, opts: o.map((k) => dOpt(DUR[k][0], k === r, (w, h) => DUR[k][2](Math.min(w, 200), h, w0 + i))) }; }), { avail: 704 })] };
    }
    if (lv === 2) {
      const S = [[['denti', 'pranzo', 'notte', 1], ['berretto', 'pranzo', 'gita', 0], ['lancio', 'scarpa', 'puzzle', 1], ['mani', 'quadro', 'notte', 0]], [['scarpa', 'quadro', 'gita', 1], ['lancio', 'denti', 'piscina', 0], ['mani', 'pranzo', 'notte', 1], ['berretto', 'denti', 'puzzle', 0]], [['lancio', 'mani', 'pranzo', 0], ['denti', 'puzzle', 'notte', 1], ['berretto', 'quadro', 'piscina', 0], ['scarpa', 'pranzo', 'gita', 1]], [['mani', 'puzzle', 'notte', 1], ['berretto', 'scarpa', 'quadro', 0], ['denti', 'piscina', 'notte', 0], ['lancio', 'pranzo', 'gita', 1]], [['berretto', 'denti', 'gita', 0], ['scarpa', 'quadro', 'notte', 1], ['mani', 'pranzo', 'piscina', 1], ['lancio', 'scarpa', 'quadro', 0]]][v - 1], at = spots(4, 3);
      return { html: [rows(S.map(([a, b, c, q], i) => { const r = q ? c : a, o = seat(r, mix([a, b, c].filter((x) => x !== r)), at[i]); return { say: `Che cosa dura di ${q ? 'più' : 'meno'}: ${DUR[o[0]][0]}, ${DUR[o[1]][0]} o ${DUR[o[2]][0]}?`, key: DUR[r][0], fact: { t: 'time', q: q ? 'max' : 'min' }, opts: o.map((k) => dOpt(DUR[k][0], k === r, (w, h) => DUR[k][2](w, h, w0 + i))) }; }), { avail: 704 })] };
    }
    const PR = [['Mettiti il berretto e poi toglilo.', (h) => pic('winter/hat', h), 'un berretto'], ['Costruisci una torre di sei blocchi.', (h) => A.bouw(Array.from({ length: 6 }, (_, i) => ['k', 0, i]), Math.floor((h - 14) / 6.2), {}), 'sei blocchi'], ['Disegna un fiore.', (h) => pic(THING.fiore[0], h), 'un foglio'], ['Lancia tre volte la palla nel cesto.', (h) => SP.scene('kasta', Math.floor(h * 1.33), h, w0), 'una palla', 'un cesto'], ['Cammina piano fino al muro di fronte.', (h) => FA.gaa(Math.floor(h * 1.33), h, w0)], ['Salta dieci volte.', (h) => FA.bevaeg('hoppa', Math.floor(h * 1.33), h, w0)], ['Piega le ginocchia cinque volte.', (h) => FA.bevaeg('boj', Math.floor(h * 1.33), h, w0)], ['Prendi un libro e rimettilo a posto.', (h) => pic('classroom/book', h), 'un libro']];
    const TRY = [[0, 1, 2], [3, 4, 7], [5, 0, 6], [2, 1, 4], [6, 7, 3]][v - 1].map((i) => PR[i]), cl = `<span style="line-height:0">${A.klap(38)}</span>`, hd = (x) => `<span style="font-weight:800;font-size:16px;line-height:20px">${x}</span>`;
    const top = rows(TRY.map(([s, f]) => ({ say: `${s} Quanti battiti di mani ci vogliono? Prima pensa, poi prova.`, key: 'i numeri del bambino', fact: { t: 'own' }, lead: (w, h) => f(Math.min(h, 104)), tail: () => flex([colm([hd('Penso'), box(null, { w: 92, h: 70 })], 4), cl, colm([hd('Provo'), box(null, { w: 92, h: 70 })], 4)], 22) })), { avail: 400, leadW: 170 });
    const N = [[5, 9, 14], [6, 8, 13], [4, 10, 12], [7, 11, 15], [6, 9, 12]][v - 1], P3 = deal([['toys/car', 'la macchinina', 'a'], ['toys/train', 'il trenino', 'o'], ['toys/ball', 'la palla', 'a'], ['toys/robot', 'il robot', 'o']], 3, 'pavimento'), O = [[1, 0, 2], [2, 0, 1], [0, 2, 1], [1, 2, 0], [2, 1, 0]][v - 1], slow = v % 2 === 1, rj = slow ? 2 : 0;
    const clapN = (n) => svg(176, 58, Array.from({ length: n }, (_, i) => `<g transform="translate(${3 + (i % 8) * 21.5} ${3 + Math.floor(i / 8) * 28})"><path d="M10 1 L12.6 7.4 L19 8 L14 12.4 L15.6 19 L10 15.4 L4.4 19 L6 12.4 L1 8 L7.4 7.4 Z" fill="#F2A03D" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/></g>`).join(''), { attr: ` data-im-claps="${n}"` });
    const low = rows([{ say: `Una stella è un battito di mani. Abbiamo battuto le mani mentre tre giochi attraversavano la stanza. Quale ci ha messo ${slow ? 'più' : 'meno'} tempo?`, key: `${P3[rj][1]}, ${N[rj]} battiti`, fact: { t: 'claps', q: slow ? 'max' : 'min' }, opts: O.map((j) => dOpt(P3[j][1], j === rj, () => colm([pic(P3[j][0], 92), clapN(N[j])], 8))) }], { avail: 226 });
    return { html: [top, low], need: up(list(['una matita', ...TRY.flatMap((x) => x.slice(2))])) + '.' };
  },
};

/* ------------------------------------------------------------------ K-823 */
const im = (p) => (x, y, s) => `<image href="${K.src(p)}" x="${x}" y="${y}" width="${s}" height="${s}"/>`, nest = (f) => (x, y, s) => f(100).replace(/^<svg([^>]*?) width="[\d.]+(?:px)?" height="[\d.]+(?:px)?"/, `<svg$1 x="${x}" y="${y}" width="${s}" height="${s}"`);
const FIND = { foglia: im(THING.foglia[0]), ghianda: im(THING.ghianda[0]), pigna: im(THING.pigna[0]), sasso: nest((p) => pic('im:sasso', p)), castagna: nest((p) => pic('im:castagna', p)), mare: nest(LUOGHI.mare), montagna: nest(LUOGHI.montagna), lago: nest(LUOGHI.lago), palla: im('toys/ball'), macchinina: im('toys/car'), orsetto: im('toys/teddy_bear'), mela: im('fruits/apple'), banana: im('fruits/banana'), fragola: im('fruits/strawberry'), torta: nest((p) => pic('im:torta', p)), gatto: im('animals/cat'), cane: im('animals/dog'), coniglio: im('animals/rabbit') };
const chart = (ks, v, max, cw, ch, fill) => { const H = max * ch, w = 40 + ks.length * (cw + 16); let b = ''; for (let i = 1; i <= max; i++) b += tx(18, 6 + H - (i - 0.5) * ch + 6, i, 17); ks.forEach((k, i) => { const x = 40 + i * (cw + 16); for (let j = 0; j < max; j++) { const y = 6 + H - (j + 1) * ch; b += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="#FFFFFF" stroke="${fill ? '#6E675C' : T.grid}" stroke-width="1.6"/>`; if (!fill && j < v[i]) b += FIND[k](x + (cw - ch + 4) / 2, y + 2, ch - 4); } b += FIND[k](x + (cw - 46) / 2, H + 13, 46); }); return svg(w, H + 62, b + `<path d="M36 6 V${H + 6} H${w}" fill="none" stroke="${INK}" stroke-width="3"/>`, { attr: fill ? ` data-im-tofill="${v ? v.join() : 'own'}"` : ` data-im-chart="${v.join()}"` }); };
const fPic = (k, px) => svg(100, 100, FIND[k](4, 4, 92), { px }), fOpt = (k, r) => dOpt(k, r, (w, h) => fPic(k, Math.min(w, h, 92)));
PAGES['K-823'] = {
  mode: 'raccolta', title: 'Che cosa abbiamo raccolto di più? Il primo grafico',
  how: {
    1: 'I bambini hanno raccolto cose durante una passeggiata e le hanno messe in colonna. Una figura vuol dire una cosa. Il bambino guarda quale colonna è la più alta e quale la più bassa e cerchia la risposta.',
    2: 'Il bambino conta le cose in alto, un tipo alla volta, e colora altrettante caselle, dal basso verso l’alto. Poi risponde guardando il grafico.',
    3: 'Il bambino legge il grafico già fatto. Poi facciamo la nostra indagine: ogni bambino sceglie una delle tre figure e si colora una casella per ogni scelta.',
  },
  need: { 1: 'Cose raccolte da noi: facciamo lo stesso grafico sul pavimento.', 2: 'Una matita colorata. Prima si mettono insieme pigne, foglie e sassi veri.', 3: 'Una matita colorata. Chiediamo al massimo a sette bambini.' },
  talk: { 1: 'Che cosa vedi subito, senza contare?', 2: 'Quante cose ci sono in tutto?', 3: 'Che cosa abbiamo scoperto? Che cosa vogliamo chiedere la prossima volta?' },
  know: 'Le colonne partono tutte dalla stessa linea e le caselle sono uguali: solo così si vede subito dove sono di più.',
  fn(lv) {
    const v = V(), [k3, N] = { 1: [[['foglia', 'ghianda', 'sasso'], [6, 4, 2]], [['pigna', 'castagna', 'foglia'], [3, 5, 1]], [['sasso', 'pigna', 'ghianda'], [4, 1, 6]], [['castagna', 'foglia', 'sasso'], [2, 6, 5]], [['ghianda', 'sasso', 'pigna'], [5, 3, 6]]], 2: [[['pigna', 'ghianda', 'foglia'], [3, 5, 4]], [['sasso', 'foglia', 'castagna'], [6, 2, 4]], [['ghianda', 'pigna', 'sasso'], [1, 4, 6]], [['foglia', 'castagna', 'pigna'], [5, 6, 2]], [['castagna', 'sasso', 'ghianda'], [4, 3, 6]]], 3: [[['foglia', 'castagna', 'pigna'], [5, 3, 4]], [['ghianda', 'sasso', 'foglia', 'pigna'], [6, 3, 7, 1]], [['castagna', 'pigna', 'sasso', 'foglia'], [2, 5, 7, 4]], [['pigna', 'foglia', 'ghianda', 'castagna'], [7, 4, 2, 6]], [['sasso', 'castagna', 'foglia', 'ghianda'], [3, 7, 5, 1]]] }[lv][v - 1];
    const hi = N.indexOf(Math.max(...N)), lo = N.indexOf(Math.min(...N)), at = spots(3, 3), idx = N.map((_, i) => i), cap = (i) => piu(k3[i]);
    const most = (big, i) => { const r = big ? hi : lo; return { say: big ? 'Di che cosa ce n’è di più?' : 'Di che cosa ce n’è di meno?', key: `${cap(r)}, ${N[r]}`, fact: { t: 'chart', q: big ? 'max' : 'min', k: k3 }, opts: seat(r, mix(idx.filter((x) => x !== r)).slice(0, 2), at[i]).map((x) => fOpt(k3[x], x === r)) }; };
    const cnt = (i, j) => ({ say: `${up(quanti(k3[j]))} ci sono?`, key: String(N[j]), fact: { t: 'chart', q: 'n', j, k: k3 }, leadW: 100, lead: () => fPic(k3[j], 80), opts: numOpts(N[j], 3, at[i], 1, 8) });
    const diff = (i, [a, b]) => { const d = N[a] - N[b], f = v % 2 ? [a, b] : [b, a]; return { say: `Sono di più ${K.i(k3[f[0]])} o ${K.i(k3[f[1]])}? Di quanto? Cerchia il numero.`, key: `${n1(k3[a], d)} in più`, fact: { t: 'chart', q: 'diff', a, b, k: k3 }, leadW: 150, lead: () => flex(f.map((x) => fPic(k3[x], 68)), 6), opts: numOpts(d, 3, at[i], 1, 6) }; };
    const pair = { 2: [[1, 0], [0, 2], [2, 1], [1, 2], [0, 1]], 3: [[0, 2], [0, 1], [2, 1], [3, 1], [2, 0]] }[lv];
    if (lv === 1) return { html: [look(chart(k3, N, 6, 96, 42), 334), rows([most(true, 0), most(false, 1), cnt(2, [1, 0, 0, 2, 0][v - 1])], { avail: 352 })] };
    if (lv === 2) {
      const all = mix(k3.flatMap((k, i) => Array(N[i]).fill(k))), per = Math.ceil(all.length / 2), s = Math.min(48, Math.floor(630 / per));
      say('Conta le cose di ogni tipo. Colora altrettante caselle.'); note(k3.map((k, i) => n1(k, N[i])).join(', '));
      return { html: [look(svg(per * s + 6, 2 * s + 6, all.map((k, j) => FIND[k](3 + (j % per) * s, 3 + Math.floor(j / per) * s, s - 5)).join(''), { attr: ` data-im-pile="${N.join()}"` }), 120), flex([chart(k3, N, 6, 96, 38, true)], 0, `width:${W}px`), rows([most(v % 2 === 1, 0), v === 1 ? cnt(1, 0) : diff(1, pair[v - 1])], { avail: 250 })] };
    }
    const [own, ask] = [[['mare', 'montagna', 'lago'], 'Dove vai più volentieri: al mare, in montagna o al lago?'], [['palla', 'macchinina', 'orsetto'], 'Con che cosa giochi più volentieri: con la palla, la macchinina o l’orsetto?'], [['mela', 'banana', 'fragola'], 'Quale frutto ti piace di più: la mela, la banana o la fragola?'], [['gatto', 'cane', 'coniglio'], 'Quale animale ti piace di più: il gatto, il cane o il coniglio?'], [['mare', 'montagna', 'lago'], 'Dove vai più volentieri: al mare, in montagna o al lago?']][v - 1];
    const top = look(chart(k3, N, 7, 96, 28), 266), low = rows([most(v % 2 === 0, 0), diff(1, pair[v - 1])], { avail: 204 });
    say(`Adesso chiedi ai tuoi amici: «${ask}» Colora una casella per ogni risposta.`); note('Nel grafico in basso: le risposte dei vostri amici.');
    return { html: [top, low, flex([chart(own, null, 7, 96, 21, true)], 0, `width:${W}px`)] };
  },
};

/* ------------------------------------------------------------------ K-160 */
const TOK = [['#3F78C8', '#C9DAF0'], ['#D9483B', '#F5CFCA'], ['#5FA35A', '#D2E6CF'], ['#F2C14E', '#FBECC6'], ['#8E6CC5', '#DDD1F0']], pas = (n) => (n === 1 ? 'una casella' : `${NUMS[n]} caselle`);
PAGES['K-160'] = {
  mode: 'gioco-oca', title: 'Il gioco dell’oca: avanti e indietro',
  how: {
    1: 'La pedina va avanti di tante caselle quanti sono i puntini del dado. La casella in cui si trova non si conta. Il bambino cerchia la casella dove arriva la pedina.',
    2: 'La freccia verde vuol dire avanti, la freccia rossa vuol dire indietro. Il bambino muove la pedina e cerchia la casella dove arriva. Dopo il 10 si va all’11, nella fila sotto.',
    3: 'La pedina chiara segna la partenza, la pedina scura l’arrivo. Il bambino cerchia il numero del dado. Poi giochiamo in basso: chi arriva su un’oca va avanti di altre due caselle. Vince chi arriva per primo alla casella 20, anche se il dado conta di più.',
  },
  need: { 1: 'Una matita e un bottone come pedina.', 2: 'Una matita e un bottone come pedina.', 3: 'Un dado e una pedina per ognuno, di colori diversi.' },
  talk: { 1: 'La pedina è sulla casella 7. Quale numero deve uscire per arrivare alla 10?', 2: 'Come cambia il numero quando la pedina torna indietro?', 3: 'Qual è il tiro più bello per te adesso? Perché?' },
  know: 'Parole del gioco: tira il dado, vai avanti, torna indietro, tocca a te, sei arrivato. Perdere si impara giocando accanto a noi.',
  fn(lv) {
    const v = V(), C = deal(TOK, 3, 'pedine');
    if (lv < 3) {
      const S = lv === 1 ? [[[1, 3], [5, 3], [4, 6], [2, 5], [7, 2]], [[1, 2], [3, 1], [4, 3], [6, 2], [2, 3]], [[2, 6], [6, 4], [3, 2], [1, 5], [8, 1]], [[5, 4], [1, 6], [3, 5], [7, 3], [2, 2]], [[4, 5], [2, 1], [6, 2], [1, 4], [7, 3]]][v - 1] : [[[6, 3], [18, -4], [10, -2], [13, 5]], [[9, 4], [15, -6], [7, 5], [20, -3]], [[12, -5], [8, 3], [16, 4], [11, -2]], [[5, 6], [17, -3], [14, 2], [12, -6]], [[19, -5], [10, 6], [13, -4], [6, 5]]][v - 1], top = lv === 1 ? 10 : 20;
      return { html: [`<div style="display:flex;flex-direction:column;gap:11px">${S.map(([a, d], i) => { const n = Math.abs(d), e = a + d; return rows([{ say: `La pedina è sulla casella ${a}. ${d > 0 ? 'Vai avanti' : 'Torna indietro'} di ${pas(n)}. Dove arrivi?`, key: `casella ${e}`, fact: { t: 'move', a, d }, leadW: 118, lead: () => flex([D.die(n, 56), dirArrow(d > 0, 52)], 8), tail: () => `<div data-im-item="q" data-im-need="1">${board(top, 10, 41, { tokens: [[a, C[i % 3][0]]], right: e, h: lv === 1 ? 84 : 64, pw: lv === 1 ? 24 : 18 })}</div>` }], { avail: lv === 1 ? 126 : 166 }); }).join('')}</div>`] };
    }
    const S = [[[7, 9], [8, 14], [15, 19]], [[4, 9], [12, 9], [16, 18]], [[3, 7], [18, 13], [9, 12]], [[11, 17], [6, 8], [20, 16]], [[2, 7], [13, 19], [10, 7]]][v - 1], at = spots(3, 3), oche = [5, 10, 15];
    const game = `<div data-im-task="1" data-im-game="1" style="display:grid;grid-template-columns:repeat(10,63px);gap:5px;width:${W}px">${Array.from({ length: 20 }, (_, i) => { const r = Math.floor(i / 10), k = r ? 30 - i : i + 1, o = oche.includes(k); return `<div data-im-square="${k}" style="box-sizing:border-box;height:78px;border:2.4px solid ${INK};border-radius:9px;background:${k === 20 ? '#FFF0B8' : o ? '#D2E6CF' : '#FFFFFF'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;line-height:0"><span style="font-weight:800;font-size:21px;line-height:24px">${k}</span>${o ? pic('farm animals/goose', 40) : k === 20 ? SK.rowSign('stjarna', 28) : ''}</div>`; }).join('')}</div>`;
    const r = `<div style="display:flex;flex-direction:column;gap:11px">${S.map(([a, e], i) => { const d = Math.abs(e - a); return rows([{ say: `La pedina è ${e > a ? 'andata avanti' : 'tornata indietro'}. Era sulla casella ${a}, adesso è sulla casella ${e}. Che numero è uscito con il dado?`, key: `${d} (dalla casella ${a} alla casella ${e})`, fact: { t: 'dieof', a, e }, leadW: 392, lead: () => board(20, 10, 36, { tokens: [[a, C[i % 3][1]], [e, C[i % 3][0]]], h: 58, pw: 16, fs: 16 }), opts: seat(d, near(d, 2, 1, 6), at[i]).map((x) => dOpt(String(x), x === d, () => D.die(x, 46))) }], { avail: 146 }); }).join('')}</div>`;
    say('Giochiamo in basso. Nella fila sopra si va verso destra, nella fila sotto verso sinistra. Sull’oca vai avanti di due.');
    return { html: [r, game] };
  },
};

/* ------------------------------------------------------------------ K-181 */
PAGES['K-181'] = {
  mode: 'dado-stanghette', title: 'Il dado e le stanghette: quale numero esce di più?',
  how: {
    1: 'Ogni stanghetta è un tiro del dado; la quinta sta di traverso sopra le altre quattro. Il bambino guarda le stanghette e cerchia il dado che è uscito più volte, o meno volte.',
    2: 'In alto ci sono tutti i tiri. Il bambino fa una stanghetta per ogni tiro accanto al dado giusto; la quinta sta di traverso. Poi risponde alla domanda.',
    3: 'Il bambino tira il dado venti volte e fa una stanghetta per ogni tiro. Alla fine cerchia il numero che è uscito più volte. Se due numeri sono usciti lo stesso numero di volte, li cerchia tutti e due.',
  },
  need: { 1: 'Una matita e bastoncini per fare le stesse stanghette sul tavolo.', 2: 'Una matita. Una crocetta sul tiro già segnato aiuta a non perdersi.', 3: 'Un dado grande e una matita.' },
  talk: { 1: 'Perché la quinta stanghetta sta di traverso?', 2: 'Quanti sono i tiri in tutto?', 3: 'Si può sapere prima quale numero uscirà più volte? È andata così anche al tuo amico?' },
  know: 'Una stanghetta per ogni tiro: chi segna subito, dopo può rispondere senza ricordare tutto a memoria.',
  fn(lv) {
    const v = V(), cell = (d, n) => () => colm([D.die(d, 52), tally(n)], 12);
    if (lv === 1) {
      const S = [[[[2, 3], [5, 7], [6, 4]], [[1, 6], [3, 2], [4, 5]], [[2, 4], [3, 8], [6, 1]], [[1, 5], [4, 3], [5, 9]]], [[[1, 4], [2, 6], [6, 5]], [[3, 7], [4, 3], [5, 5]], [[2, 2], [4, 8], [6, 6]], [[1, 5], [3, 1], [5, 4]]], [[[3, 5], [4, 8], [6, 7]], [[1, 2], [2, 6], [5, 3]], [[2, 9], [3, 6], [4, 7]], [[4, 5], [5, 1], [6, 4]]], [[[1, 7], [4, 2], [6, 5]], [[2, 5], [3, 4], [5, 8]], [[1, 6], [2, 3], [6, 1]], [[3, 4], [4, 9], [5, 6]]], [[[2, 8], [5, 5], [6, 6]], [[1, 3], [4, 5], [5, 7]], [[3, 6], [5, 4], [6, 9]], [[1, 1], [2, 5], [4, 2]]]][v - 1], Q = [[1, 0, 1, 0], [1, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1], [0, 1, 0, 1]][v - 1];
      const at = PLADS[(v * 5 + 2) % PLADS.length];
      return { html: [rows(S.map((q, i) => { const s = q.slice().sort((a, b) => (Q[i] ? b[1] - a[1] : a[1] - b[1])), o = seat(s[0], mix(s.slice(1)), at[i]); return { say: `Quale numero è uscito ${Q[i] ? 'più' : 'meno'} volte?`, key: `${s[0][0]} (${volte(s[0][1])})`, fact: { t: 'tally', q: Q[i] ? 'max' : 'min' }, opts: o.map(([d, n]) => dOpt(String(d), d === s[0][0], cell(d, n))) }; }), { avail: 704 })] };
    }
    if (lv === 2) {
      const [all, big] = [[[4, 2, 4, 6, 4, 1, 2, 4, 6, 2], 1], [[3, 5, 3, 1, 5, 5, 3, 5, 1, 5, 3, 5], 0], [[6, 2, 6, 4, 6, 2, 6, 4, 6, 2, 6], 1], [[1, 3, 3, 5, 1, 3, 3, 6, 5, 3], 0], [[2, 6, 4, 2, 2, 4, 6, 2, 2, 4, 2, 6, 4], 1]][v - 1], F = [...new Set(all)].sort(), N = F.map((d) => all.filter((x) => x === d).length), r = N.indexOf(big ? Math.max(...N) : Math.min(...N));
      const n4 = F.length > 3, big3 = 108, tab = `<div data-im-task="1" style="display:flex;flex-direction:column;gap:9px;width:${W}px">${F.map((d, i) => `<div class="im-c" style="padding:7px 14px;gap:18px;height:${n4 ? 80 : big3}px">${D.die(d, 58)}${draw(530, n4 ? 60 : 88).replace('data-im-draw="1"', `data-im-draw="1" data-im-key="${N[i]}" data-im-of="${d}"`)}</div>`).join('')}</div>`;
      say('Fai una stanghetta per ogni tiro accanto al dado giusto.'); note(F.map((d, i) => `${d}: ${N[i]} ${N[i] === 1 ? 'stanghetta' : 'stanghette'}`).join('; '));
      const sh = F.length > 3 && !big ? F.map((_, j) => j) : seat(r, mix(N.map((_, j) => j).filter((j) => j !== r)).slice(0, 2), spots(1, 3)[0]);
      return { html: [look(`<div data-im-throws="${all.join()}" style="display:grid;grid-template-columns:repeat(7,64px);gap:9px 14px">${all.map((d) => D.die(d, 52)).join('')}</div>`, 144), tab, rows([{ say: `Quale numero è uscito ${big ? 'più' : 'meno'} volte?`, key: `${F[r]} (${volte(N[r])})`, fact: { t: 'throws', q: big ? 'max' : 'min', all }, opts: sh.map((j) => dOpt(String(F[j]), j === r, () => D.die(F[j], 62))) }], { avail: 130 })] };
    }
    const [F, N] = [[[1, 3, 6], [4, 7, 2]], [[2, 4, 5], [8, 5, 3]], [[1, 2, 5], [3, 6, 8]], [[3, 4, 6], [7, 2, 6]], [[2, 5, 6], [4, 3, 8]]][v - 1], s = N.slice().sort((a, b) => b - a), a = N.indexOf(s[0]), b = N.indexOf(s[1]);
    const t = rows([{ say: `Un’amica ha già tirato il dado. Guarda ${F[a] === 1 ? 'l’1' : 'il ' + F[a]} e ${F[b] === 1 ? 'l’1' : 'il ' + F[b]}. Quante stanghette in più ha ${F[a] === 1 ? 'l’1' : 'il ' + F[a]}? Scrivi il numero.`, key: String(s[0] - s[1]), fact: { t: 'more', a: s[0], b: s[1] }, tail: () => flex([...F.map((d, j) => cell(d, N[j])()), box(String(s[0] - s[1]), { w: 74, h: 74 })], 30) }], { avail: 150 });
    say('Tira il dado venti volte. Fai una stanghetta per ogni tiro. Cerchia il numero che è uscito più volte.'); note('In basso: i tiri del bambino, venti stanghette in tutto.');
    return { html: [t, `<div data-im-task="1" style="display:flex;flex-direction:column;gap:8px;width:${W}px">${[1, 2, 3, 4, 5, 6].map((d) => `<div class="im-c" style="padding:6px 14px;gap:18px;height:82px">${D.die(d, 60)}${draw(530, 62)}</div>`).join('')}</div>`] };
  },
};

/* ------------------------------------------------------------------ K-139: whole euros, the prices of the shop of the class */
const BOT = { pane: ['At the Supermarket/bread', 'il pane', 2], mela: ['fruits/apple', 'la mela', 1], palla: ['toys/ball', 'la palla', 6], macchinina: ['toys/car', 'la macchinina', 7], libro: ['classroom/book', 'il libro', 9], orsetto: ['toys/teddy_bear', 'l’orsetto', 10], quaderno: ['classroom/notebook', 'il quaderno', 3], tazza: ['kitchen tools/mug', 'la tazza', 5], pastello: ['classroom/crayon', 'il pastello', 1], biscotto: ['At the Supermarket/cookie', 'il biscotto', 2], berretto: ['winter/hat', 'il berretto', 8], aquilone: ['toys/kite', 'l’aquilone', 8], pastelli: ['im:pastelli', 'la scatola di pastelli', 4], palloncino: ['toys/balloon', 'il palloncino', 3], trenino: ['toys/train', 'il trenino', 9], robot: ['toys/robot', 'il robot', 7] };
const purse = (L, s, w) => `<div data-im-purse="${L.join()}" style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;justify-content:center;width:${w}px">${L.map((x) => soldo(x * 100, s)).join('')}</div>`, E1 = (n) => `${n} euro`, sumE = (m) => m.map((x) => `${x} €`).join(' + ');
const PAGA = {
  1: [[['pane', [1, 1], [1, 1, 1], [1]], ['palla', [2, 2, 2], [2, 1, 1, 1], [2, 2]], ['quaderno', [2, 1], [2, 2, 1], [1, 1, 1, 1]], ['pastelli', [2, 2], [2, 1], [2, 2, 1]]], [['biscotto', [2], [1], [2, 1]], ['tazza', [2, 2, 1], [2, 2], [2, 1, 1]], ['pastelli', [2, 1, 1], [2, 1], [2, 2, 2]], ['palloncino', [1, 1, 1], [1, 1], [2, 2]]], [['palloncino', [2, 1], [1, 1], [2, 2]], ['pane', [2], [1], [1, 1, 1]], ['tazza', [2, 1, 1, 1], [2, 1, 1], [2, 2, 2]], ['palla', [2, 2, 1, 1], [2, 2, 1], [2, 2, 2, 1]]], [['pastelli', [1, 1, 1, 1], [1, 1, 1], [2, 2, 1]], ['quaderno', [1, 1, 1], [2, 2], [1, 1]], ['palla', [2, 2, 2], [2, 2, 1], [2, 2, 2, 2]], ['biscotto', [1, 1], [2, 1], [1]]], [['tazza', [2, 2, 1], [2, 2, 2], [1, 1, 2]], ['pane', [1, 1], [1], [2, 1]], ['palloncino', [2, 1], [2], [2, 2]], ['pastelli', [2, 2], [1, 1, 1], [2, 2, 1]]]],
  2: [[['macchinina', [5, 2], [5, 2, 1], [5, 2, 2]], ['libro', [5, 2, 2], [5, 5], [5, 2, 1]], ['orsetto', [5, 5], [5, 2, 2], [5, 5, 1]], ['palla', [5, 1], [5, 2], [2, 2, 1]]], [['berretto', [5, 2, 1], [5, 2], [5, 2, 2]], ['tazza', [2, 2, 1], [2, 2], [5, 1]], ['trenino', [5, 2, 1, 1], [5, 2, 1], [5, 5]], ['robot', [5, 1, 1], [5, 1], [5, 2, 1]]], [['palla', [2, 2, 2], [5, 2], [2, 2, 1]], ['aquilone', [5, 2, 1], [5, 1, 1], [5, 2, 2]], ['macchinina', [5, 2], [5, 1], [5, 2, 1]], ['orsetto', [5, 2, 2, 1], [5, 2, 2], [5, 5, 1]]], [['libro', [5, 2, 2], [5, 2, 1], [5, 5]], ['tazza', [5], [2, 2], [5, 1]], ['robot', [5, 2], [5, 2, 1], [5, 1]], ['berretto', [2, 2, 2, 2], [2, 2, 2], [5, 2, 2]]], [['orsetto', [5, 5], [5, 5, 2], [5, 2, 1]], ['palla', [5, 1], [5], [5, 2]], ['trenino', [5, 2, 2], [5, 5, 1], [5, 2, 1]], ['aquilone', [5, 1, 1, 1], [5, 1, 1], [5, 2, 2]]]],
  3: [[['mela', 'libro', [5, 5], [5, 2, 2]], ['pane', 'palla', [5, 2, 1], [5, 2, 2]], ['quaderno', 'pastelli', [5, 2], [5, 1]]], [['biscotto', 'macchinina', [5, 2, 2], [5, 2, 1]], ['pastello', 'berretto', [5, 2, 1, 1], [5, 5]], ['pane', 'quaderno', [5], [2, 2, 2]]], [['tazza', 'quaderno', [5, 2, 1], [5, 1, 1]], ['pane', 'aquilone', [10], [5, 2, 2]], ['pastello', 'palla', [5, 2], [5, 2, 1]]], [['mela', 'tazza', [5, 1], [5, 2]], ['palloncino', 'robot', [5, 5], [5, 5, 1]], ['pastello', 'aquilone', [5, 2, 2], [5, 1, 1]]], [['pastelli', 'palla', [10], [5, 2, 2]], ['biscotto', 'tazza', [5, 2], [5, 2, 1]], ['mela', 'macchinina', [5, 2, 1], [5, 1, 1]]]],
};
PAGES['K-139'] = {
  mode: 'bottega', title: 'La bottega: pago con gli euro',
  how: {
    1: 'Il bambino guarda il prezzo e cerca le monete giuste, né troppe né poche. Attenzione: una moneta da 2 euro vale due euro, anche se è una moneta sola.',
    2: 'Adesso c’è anche la banconota da 5 euro. Il bambino conta i soldi e cerchia quelli che fanno proprio il prezzo.',
    3: 'Il bambino compra due cose, mette insieme i prezzi e scrive quanto spende. Poi cerchia i soldi giusti.',
  },
  need: { 1: 'Monete finte da 1 e da 2 euro, cose e cartellini per la nostra bottega.', 2: 'Monete finte da 1 e da 2 euro e banconote finte da 5 euro, cose e cartellini per la bottega.', 3: 'Monete finte da 1 e da 2 euro, banconote finte da 5 e da 10 euro, cose e cartellini per la bottega.' },
  talk: { 1: 'Si può pagare lo stesso prezzo in un altro modo?', 2: 'Vale di più una banconota da 5 euro o due monete da 2 euro?', 3: 'Che cosa succede nella bottega, se dai troppi soldi?' },
  know: 'I prezzi sono inventati. Prima della bottega con gli euro si gioca al baratto: che cosa mi dai in cambio? Nessuno deve raccontare quanti soldi ci sono a casa.',
  fn(lv) {
    const S = PAGA[lv][V() - 1];
    if (lv < 3) {
      const at = spots(4, 3);
      return { html: [rows(S.map(([k, r, w1, w2], i) => { const [p, n, e] = BOT[k]; return { say: `${up(n)} costa ${E1(e)}. Quali soldi fanno proprio questo prezzo? Cerchiali.`, key: `${sumE(r)}`, fact: { t: 'price', p: e }, lead: () => colm([pic(p, 84), tag(e * 100, 84)], 4), opts: seat(r, mix([w1, w2]), at[i]).map((m) => dOpt(`${TOTAL(m)} € (${m.join('+')})`, m === r, (w) => purse(m, 0.8, w))) }; }), { avail: 704, leadW: 112 })] };
    }
    const at = spots(3, 2);
    return { html: [rows(S.map(([a, b, r, w], i) => { const [p, n, e] = BOT[a], [p2, n2, e2] = BOT[b], s = e + e2; return { say: `${up(n)} costa ${E1(e)} e ${n2} costa ${E1(e2)}. Quanto spendi in tutto? Scrivi il numero. Quali soldi vanno bene? Cerchiali.`, key: `${s} € in tutto; ${sumE(r)}`, fact: { t: 'two', a: e, b: e2 }, lead: () => flex([colm([pic(p, 74), tag(e * 100, 74)], 4), colm([pic(p2, 74), tag(e2 * 100, 74)], 4), box(String(s), { w: 60, h: 66 })], 8), opts: seat(r, [w], at[i]).map((m) => dOpt(`${TOTAL(m)} € (${m.join('+')})`, m === r, (w1) => purse(m, 0.92, w1))) }; }), { avail: 704, leadW: 244 })] };
  },
};

/* ------------------------------------------------------------------ K-768 */
const COSE = { mela: ['fruits/apple', 'la mela'], tazza: ['kitchen tools/mug', 'la tazza'], cucchiaio: ['kitchen tools/spoon', 'il cucchiaio'], uovo: ['im:uovo', 'l’uovo'], farina: ['im:farina', 'la farina'], latte: ['At the Supermarket/milk', 'il latte'], ciotola: ['kitchen tools/bowl', 'la ciotola'], mattarello: ['kitchen tools/rolling_pin', 'il mattarello'], pera: ['fruits/pear', 'la pera'], fragola: ['fruits/strawberry', 'la fragola'], banana: ['fruits/banana', 'la banana'], limone: ['fruits/lemon', 'il limone'], ciliegia: ['im:ciliegia', 'la ciliegia'], arancia: ['fruits/orange', 'l’arancia'], palla: ['toys/ball', 'la palla'], macchinina: ['toys/car', 'la macchinina'], orsetto: ['toys/teddy_bear', 'l’orsetto'], libro: ['classroom/book', 'il libro'], berretto: ['winter/hat', 'il berretto'], forbici: ['classroom/scissors', 'le forbici'], secchiello: ['toys/bucket', 'il secchiello'], martello: ['tools/hammer', 'il martello'], barca: ['toys/boat', 'la barca'], robot: ['toys/robot', 'il robot'], bicchiere: ['kitchen tools/glass', 'il bicchiere'], piatto: ['kitchen tools/plate', 'il piatto'], pentola: ['kitchen tools/pot', 'la pentola'], carota: ['vegetables/carrot', 'la carota'], pomodoro: ['vegetables/tomato', 'il pomodoro'], foglia: ['spring/leaf', 'la foglia'], sasso: ['im:sasso', 'il sasso'] };
/** [what stands there first (the missing ones are named after the bar), other choices] */
const PANNO = {
  1: [['mela tazza cucchiaio uovo|cucchiaio|forbici', 'palla libro orsetto|orsetto|macchinina'], ['banana berretto palla|berretto|tazza', 'libro uovo barca|libro|pera'], ['robot mela secchiello|mela|limone', 'tazza foglia forbici|forbici|martello'], ['pera macchinina cucchiaio|macchinina|robot', 'orsetto sasso carota|sasso|foglia'], ['barca limone bicchiere|bicchiere|piatto', 'martello pomodoro palla|pomodoro|mela']],
  2: [['farina uovo latte ciotola mattarello|latte|cucchiaio bicchiere', 'mela pera banana limone arancia|limone|fragola ciliegia'], ['palla libro robot tazza barca|robot|macchinina orsetto', 'piatto bicchiere pentola cucchiaio ciotola|pentola|mattarello tazza'], ['carota pomodoro uovo pera latte|uovo|limone banana', 'berretto forbici martello secchiello libro|martello|palla barca'], ['foglia sasso orsetto mela tazza|mela|carota arancia', 'macchinina barca palla robot berretto|berretto|libro secchiello'], ['banana cucchiaio libro limone sasso|cucchiaio|forbici piatto', 'orsetto tazza foglia pera martello|foglia|mela uovo']],
  3: [['mela pera fragola banana limone ciliegia|pera limone|arancia carota'], ['palla robot barca libro tazza berretto|barca berretto|macchinina orsetto'], ['farina uovo latte ciotola mattarello cucchiaio|uovo mattarello|bicchiere piatto'], ['foglia sasso martello forbici secchiello mela|sasso forbici|palla libro'], ['pentola piatto bicchiere carota pomodoro banana|piatto banana|tazza limone']],
};
PAGES['K-768'] = {
  mode: 'panno', title: 'Che cosa manca? Il gioco di Kim',
  how: {
    1: 'Copriamo con un foglio la mensola di sotto. Diciamo insieme che cosa c’è sulla mensola di sopra. Poi spostiamo il foglio in alto: adesso manca una cosa. Quale? Il bambino la cerchia. Alla fine guardiamo di nuovo la mensola di sopra e controlliamo.',
    2: 'Copriamo con un foglio la mensola di sotto, diciamo che cosa c’è su quella di sopra e poi spostiamo il foglio in alto. Attenzione: le cose hanno cambiato posto. Il bambino cerchia quella che manca.',
    3: 'Copriamo con un foglio la mensola di sotto, diciamo che cosa c’è su quella di sopra e poi spostiamo il foglio in alto. Adesso mancano due cose. Il bambino le cerchia tutte e due.',
  },
  need: 'Un foglio per coprire la mensola e una matita. Prima si gioca con cose vere sotto un panno.',
  talk: { 1: 'Come hai fatto a ricordare le cose?', 2: 'Dire i nomi ad alta voce ti ha aiutato?', 3: 'Inventiamo una storia con tutte le cose: adesso è più facile ricordarle?' },
  know: 'È un gioco, non una prova: chi non si ricorda guarda ancora una volta. Poche cose e nomi sicuri vanno meglio di tante.',
  fn(lv) {
    const html = [], at = lv < 3 ? spots(2, lv + 1) : [0], C = (k) => COSE[k];
    PANNO[lv][V() - 1].forEach((s, b) => { const [A0, out, extra] = s.split('|').map((x) => x.split(' ')), hs = lv === 3 ? 170 : 116, px = lv === 3 ? 98 : A0.length > 4 ? 92 : 96, B1 = lv === 1 ? A0.map((x) => (out.includes(x) ? null : x)) : mix([...A0.filter((x) => !out.includes(x)), ...out.map(() => null)]);
      html.push(shelf(A0.map(C), 0, px, hs), shelf(B1.map((x) => x && C(x)), 0, px, hs), rows([{ say: out.length === 1 ? 'Che cosa manca?' : 'Quali due cose mancano?', key: out.map((k) => C(k)[1]).join(' e '), fact: { t: 'gone', b }, opts: (lv < 3 ? seat(out[0], extra, at[b]) : mix([...out, ...extra])).map((k) => pOpt(C(k)[0], C(k)[1], out.includes(k), 110)) }], { avail: lv === 3 ? 170 : 104 })); });
    if (lv === 3) { say('Disegna due cose. Un amico le guarda e chiude gli occhi. Copri una delle due: che cosa manca?'); html.push(`<div style="display:flex;gap:12px;width:${W}px">${draw(331, 130)}${draw(331, 130)}</div>`); }
    return { html };
  },
};

/* ------------------------------------------------------------------ K-182 */
const TJ = (s) => (px) => scena('g:p-toj#' + s, px, px), P0 = (p) => (px) => pic(p, px), RIT = {
  piastrelle: ['le piastrelle', RITMI.piastrelle, 1], ringhiera: ['la ringhiera', RITMI.ringhiera, 1], strisce: ['le strisce pedonali', RITMI.strisce, 1], tovaglia: ['la tovaglia a quadri', RITMI.tovaglia, 1], collana: ['la collana', RITMI.collana, 1], maglia: ['la maglia a righe', TJ('troje.r.str'), 1], calzino: ['la calza a righe', TJ('sok.b.str'), 1], cuscino: ['il cuscino a righe', TJ('pude.g.str'), 1], tazza: ['la tazza a pallini', TJ('kop.r.prik'), 1], borsa: ['la borsa a quadri', TJ('taske.gr.tern'), 1],
  nuvola: ['la nuvola', RITMI.nuvola, 0], sassi: ['il mucchio di sassi', RITMI.sassi, 0], mela: ['la mela', P0('fruits/apple'), 0], foglia: ['la foglia', P0('spring/leaf'), 0], libro: ['il libro', P0('classroom/book'), 0], calzebianca: ['la calza bianca', TJ('sok.h.'), 0], uovo: ['l’uovo', P0('im:uovo'), 0], pera: ['la pera', P0('fruits/pear'), 0] };
PAGES['K-182'] = {
  mode: 'ritmi-intorno', title: 'Righe, piastrelle, collane: i ritmi intorno a me',
  how: {
    1: 'Guardiamo insieme le figure. In alcune c’è qualcosa che ritorna sempre: una riga, un quadretto, una perla. Il bambino cerchia le figure con un ritmo. Poi andiamo a caccia di ritmi nella sezione e sui nostri vestiti.',
    2: 'Diciamo i colori del bordo ad alta voce, da sinistra a destra. Il bambino trova il pezzo che ritorna e colora le mattonelle vuote.',
    3: 'In ogni collana una perla è al posto sbagliato. Il bambino dice i colori a tempo, sente dove il ritmo si rompe e cerchia la perla. In basso colora una collana inventata da lui.',
  },
  need: { 1: 'Una matita.', 2: 'Matite colorate.', 3: 'Matite colorate e, se le abbiamo, perle vere da infilare.' },
  talk: { 1: 'Chi oggi ha le righe o i pallini sui vestiti?', 2: 'Come suona questo bordo con le mani e con i piedi?', 3: 'Quale colore ci voleva al posto di quella perla?' },
  know: 'Un ritmo è un pezzo che ritorna sempre uguale. Con i più piccoli basta toccare e dire: riga, spazio, riga, spazio.',
  fn(lv) {
    const v = V();
    if (lv === 1) {
      const L = [['piastrelle', 'nuvola', 'ringhiera', 'sassi', 'maglia'], ['calzino', 'mela', 'tovaglia', 'calzebianca', 'strisce', 'libro'], ['collana', 'foglia', 'sassi', 'cuscino', 'uovo', 'tazza'], ['pera', 'borsa', 'strisce', 'nuvola', 'piastrelle', 'maglia'], ['ringhiera', 'calzebianca', 'collana', 'tovaglia', 'libro', 'calzino']][v - 1].map((k) => RIT[k]), c = 3, w = 215, right = L.filter((x) => x[2]);
      say('Dove vedi qualcosa che ritorna sempre uguale? Cerchia le figure con un ritmo.'); note(`${right.length} figure: ` + right.map((x) => x[0]).join(', '));
      return { html: [`<div data-im-item="q" data-im-need="${right.length}" data-im-fact='{"t":"ritmi"}' style="display:flex;flex-wrap:wrap;gap:15px;justify-content:center;width:${W}px">${L.map((x) => `<div class="im-o" data-im-opt="${x[0]}" data-im-right="${x[2]}" style="width:${w}px;height:330px">${x[1](172)}</div>`).join('')}</div>`] }; void c;
    }
    if (lv === 2) {
      const U = [['rbb', 'by', 'gv'], ['bbg', 'ra', 'vvg'], ['gav', 'lb', 'rrb'], ['all', 'vr', 'gbb'], ['vgr', 'ag', 'lla']][v - 1].map((u) => u.replace('y', 'g'));
      return { html: [rows(U.map((u) => { const n = u.length === 2 ? 10 : 11, open = u.length === 2 ? 5 : 5, s = Array.from({ length: n }, (_, j) => u[j % u.length]), nm = (x) => x.map((c) => NOMC[c]).join(', '); return { say: `${up(nm(s.slice(0, n - open)))} … Continua tu.`, key: `poi ${nm(s.slice(n - open))}`, fact: { t: 'bordo', u }, tail: (w, h) => bordo(s, open, Math.min(120, h - 40)).replace(/width:\d+px/, `width:${w - 6}px`) }; }), { avail: 700 })] };
    }
    const Q = [[['rg', 8, 5], ['bbv', 9, 4]], [['vl', 8, 4], ['raa', 9, 7]], [['ab', 9, 3], ['ggr', 9, 5]], [['gv', 8, 6], ['lbb', 9, 4]], [['br', 9, 5], ['vva', 9, 7]]][v - 1];
    const r = rows(Q.map(([u, n, bad]) => { const s = Array.from({ length: n }, (_, j) => u[j % u.length]), ok = s[bad - 1], no = [...new Set(u)].find((c) => c !== ok), t = s.map((c, j) => (j === bad - 1 ? no : c)); return { say: `${up(t.map((c) => NOMC[c]).join(', '))}. Quale perla è al posto sbagliato? Cerchiala.`, key: `la perla numero ${bad}: ci vuole ${NOMC[ok]}`, fact: { t: 'perle', u, s: t.join('') }, tail: () => `<div data-im-item="q" data-im-need="1" style="display:flex;gap:0">${t.map((c, j) => `<span data-im-opt="${j + 1} ${NOMC[c]}" data-im-right="${j === bad - 1 ? 1 : 0}" style="line-height:0;padding:24px 0">${perla(c, Math.floor(580 / n))}</span>`).join('')}</div>` }; }), { avail: 420 });
    say('Colora la tua collana con un ritmo inventato da te.'); note('La collana inventata è giusta quando lo stesso pezzo torna almeno due volte.');
    return { html: [r, look(`<div data-im-draw="1" style="display:flex;line-height:0">${Array.from({ length: 10 }, () => perla(null, 64)).join('')}</div>`, 200)] };
  },
};

/* ------------------------------------------------------------------ K-090 */
const STAZ = { panca: ['cammino sulla panca', 's:pm-banc', 'la panca'], barra: ['striscio sotto la barra', 's:pm-barre', 'la barra'], cerchio: ['salto dentro il cerchio', 's:pm-cerceaux', 'il cerchio'], birillo: ['giro intorno al birillo', 's:pm-plots', 'il birillo'], panchetta: ['salto oltre la panchetta', 's:pm-haie', 'la panchetta'], tunnel: ['passo attraverso il tunnel', 's:pm-tunnel', 'il tunnel'], materassino: ['rotolo sul materassino', 's:pm-tapis', 'il materassino'] };
const PC = [['panca', 'barra', 'cerchio', 'birillo', 'panchetta'], ['tunnel', 'panca', 'birillo', 'materassino', 'cerchio'], ['barra', 'birillo', 'panchetta', 'tunnel', 'materassino'], ['cerchio', 'materassino', 'panca', 'panchetta', 'tunnel'], ['birillo', 'tunnel', 'barra', 'cerchio', 'panca']], sP = (k, w, h) => { const a = Math.floor(Math.min(w, h * 4 / 3)); return scena(STAZ[k][1], a, Math.floor(a * 0.75)); };
const racconto = (L) => L.map((k, i) => `${i === 0 ? 'Prima ' : i === L.length - 1 ? 'alla fine ' : 'poi '}${STAZ[k][0]}`).join(', ') + '.';
PAGES['K-090'] = {
  mode: 'mio-percorso', title: 'Il nostro percorso: lo faccio e lo racconto',
  how: {
    1: 'Prima facciamo il percorso in palestra e lo raccontiamo. Poi leggiamo piano il percorso di ogni riga. Il bambino cerchia la figura che risponde alla domanda.',
    2: 'Leggiamo il percorso due volte. Il bambino cerca le cinque figure e scrive i numeri da 1 a 5, oppure disegna altrettante stanghette.',
    3: 'In alto il percorso è in ordine, da sinistra a destra. Il bambino lo racconta anche all’indietro e risponde alle domande. In basso disegna un’altra prova e la racconta.',
  },
  need: { 1: 'Una panca bassa, una barra o un tavolo, cerchi, birilli, un materassino. Una matita.', 2: 'Le stesse cose in palestra o in cortile. Una matita.', 3: 'Matite colorate.' },
  talk: { 1: 'Da dove siamo partiti noi oggi?', 2: 'Quale parola dice dove sei: sopra, sotto, dentro, intorno, oltre?', 3: 'Com’è fare il percorso al contrario? Che cosa cambia?' },
  know: 'Per ogni prova c’è anche una strada più facile: accanto alla panca, intorno al tunnel, un passo invece di un salto. Così il percorso è di tutti.',
  fn(lv) {
    const v = V(), L5 = PC[v - 1];
    if (lv === 1) {
      const S = [[L5[0], L5[1], L5[2]], [L5[3], L5[0], L5[4]], [L5[2], L5[4], L5[1]]], Q = [[0, 2, 1], [0, 1, 2], [2, 0, 1], [0, 2, 1], [1, 0, 2]][v - 1], at = spots(3, 3), dom = ['Che cosa faccio per prima cosa?', 'Che cosa faccio in mezzo, tra la prima e l’ultima?', 'Che cosa faccio alla fine?'];
      return { html: [rows(S.map((L, i) => ({ say: `${racconto(L)} ${dom[Q[i]]}`, key: STAZ[L[Q[i]]][0], fact: { t: 'tappa', L, q: Q[i] }, opts: seat(L[Q[i]], mix(L.filter((_, j) => j !== Q[i])), at[i]).map((k) => dOpt(STAZ[k][0], k === L[Q[i]], (w, h) => sP(k, w, h))) })), { avail: 700 })] };
    }
    if (lv === 2) {
      const O = [[3, 0, 4, 2, 1], [1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [2, 0, 3, 4, 1], [3, 1, 4, 0, 2]][v - 1]; say(`${racconto(L5)} In che ordine vanno le figure? Scrivi i numeri da 1 a 5.`); note(L5.map((k, i) => `${i + 1} ${STAZ[k][2]}`).join(', '));
      return { html: [`<div data-im-task="1" data-im-fact='${JSON.stringify({ t: 'percorso', L: L5, O })}' style="display:flex;flex-wrap:wrap;gap:16px 12px;justify-content:center;width:${W}px;line-height:0">${O.map((j) => `<div class="im-c" style="width:215px;height:334px;flex-direction:column;gap:22px;justify-content:center">${sP(L5[j], 200, 150)}${box(String(j + 1), { w: 78, h: 74 })}</div>`).join('')}</div>`] };
    }
    const at = spots(2, 3), [b, a] = [[3, 3], [2, 1], [4, 2], [1, 3], [3, 1]][v - 1], S = (r, i, L) => seat(r, mix(L5.filter((k) => k !== r && !L.includes(k))).slice(0, 2), at[i]).map((k) => dOpt(STAZ[k][0], k === r, (w, h) => sP(k, w, h)));
    say(racconto(L5));
    const top = look(L5.map((k) => sP(k, 124, 93)).join(''), 116, { gap: 5 }), r = rows([{ say: `Che cosa abbiamo fatto subito prima ${pre('di', STAZ[L5[b]][2])}?`, key: STAZ[L5[b - 1]][2], fact: { t: 'vicino', L: L5, i: b, d: -1 }, leadW: 130, lead: (w, h) => sP(L5[b], w, h), opts: S(L5[b - 1], 0, [L5[b]]) }, { say: `E che cosa abbiamo fatto subito dopo ${STAZ[L5[a]][2]}?`, key: STAZ[L5[a + 1]][2], fact: { t: 'vicino', L: L5, i: a, d: 1 }, leadW: 130, lead: (w, h) => sP(L5[a], w, h), opts: S(L5[a + 1], 1, [L5[a]]) }], { avail: 292 });
    say('Inventa un’altra prova per il percorso. Disegnala e raccontala.'); note('La prova inventata è libera.');
    return { html: [top, r, draw(W, 262)] };
  },
};
module.exports = { PAGES, DAY, DUR, BOT, RIT, tally, purse, sumE };
